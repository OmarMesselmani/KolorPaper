import { NextRequest, NextResponse } from "next/server";
import { AwsClient } from "aws4fetch";
import { getCloudflareContext } from "@opennextjs/cloudflare";

function verifyMagicBytes(buffer: Uint8Array): string | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xFF && buffer[1] === 0xD8 && buffer[2] === 0xFF) {
    return 'image/jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4E && buffer[3] === 0x47) {
    return 'image/png';
  }

  // GIF: GIF8 (47 49 46 38)
  if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x38) {
    return 'image/gif';
  }

  // WEBP: RIFF....WEBP
  if (buffer[0] === 0x52 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x46 &&
      buffer[8] === 0x57 && buffer[9] === 0x45 && buffer[10] === 0x42 && buffer[11] === 0x50) {
    return 'image/webp';
  }

  // PDF: %PDF (25 50 44 46)
  if (buffer[0] === 0x25 && buffer[1] === 0x50 && buffer[2] === 0x44 && buffer[3] === 0x46) {
    return 'application/pdf';
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    let cfEnv: any = {};
    try {
      cfEnv = getCloudflareContext()?.env || {};
    } catch (e) {
      // In local development or if context is missing, fallback to process.env
    }

    const R2_ENDPOINT = cfEnv.R2_ENDPOINT || process.env.R2_ENDPOINT || "";
    const R2_ACCESS_KEY_ID = cfEnv.R2_ACCESS_KEY_ID || process.env.R2_ACCESS_KEY_ID || "";
    const R2_SECRET_ACCESS_KEY = cfEnv.R2_SECRET_ACCESS_KEY || process.env.R2_SECRET_ACCESS_KEY || "";
    const R2_BUCKET_NAME = cfEnv.R2_BUCKET_NAME || process.env.R2_BUCKET_NAME || "";
    const R2_PUBLIC_URL = cfEnv.R2_PUBLIC_URL || process.env.R2_PUBLIC_URL || "";

    if (!R2_ENDPOINT || !R2_BUCKET_NAME || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) {
      return NextResponse.json({ 
        error: "R2 Storage is not configured properly",
        debug: {
          has_endpoint: !!R2_ENDPOINT,
          has_bucket: !!R2_BUCKET_NAME,
          has_access_key: !!R2_ACCESS_KEY_ID,
          has_secret_key: !!R2_SECRET_ACCESS_KEY,
          has_public_url: !!R2_PUBLIC_URL,
          cfEnvKeys: Object.keys(cfEnv).filter(k => k.startsWith('R2_') || k.includes('SECRET') || k.includes('URL')),
          processEnvKeys: Object.keys(process.env).filter(k => k.startsWith('R2_'))
        }
      }, { status: 500 });
    }

    const aws = new AwsClient({
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY,
      service: "s3",
      region: "auto",
    });

    const { fileName, fileType, base64Data, thumbBase64Data } = await req.json();

    if (!fileName || !base64Data) {
      return NextResponse.json({ error: "fileName and base64Data are required" }, { status: 400 });
    }

    const base64Image = base64Data.split(";base64,").pop();
    if (!base64Image) {
      return NextResponse.json({ error: "Invalid base64 data format" }, { status: 400 });
    }

    // Decoding base64 to Uint8Array for Edge compatibility
    const binaryString = atob(base64Image);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    const buffer = bytes;

    const isPdf = fileType === "pdf";
    const isDirectThumbnail = fileType === "thumbnail";
    const isImage = !isPdf;
    const targetDir = isPdf ? "pdf" : isDirectThumbnail ? "thumbnails" : "images";

    // Basic filename parsing for edge (no path module)
    const cleanFileName = fileName.split('/').pop()?.split('\\').pop() || "upload";
    const ext = cleanFileName.includes('.') ? `.${cleanFileName.split('.').pop()?.toLowerCase()}` : "";

    const allowedImageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
    const allowedPdfExtensions = [".pdf"];
    const allowed = fileType === "pdf" ? allowedPdfExtensions : allowedImageExtensions;

    if (!allowed.includes(ext)) {
      return NextResponse.json({ error: `Invalid file extension. Allowed: ${allowed.join(", ")}` }, { status: 400 });
    }

    // Verify magic bytes (actual file content)
    const detectedMimeType = verifyMagicBytes(buffer);
    if (!detectedMimeType) {
      return NextResponse.json({ error: "Invalid or corrupted file content. Magic bytes verification failed." }, { status: 400 });
    }

    // Ensure the detected content matches the expected fileType category
    if (fileType === "pdf" && detectedMimeType !== "application/pdf") {
      return NextResponse.json({ error: "File content does not match a valid PDF format." }, { status: 400 });
    }
    if (fileType !== "pdf" && !detectedMimeType.startsWith("image/")) {
      return NextResponse.json({ error: "File content does not match a valid image format." }, { status: 400 });
    }

    const maxSize = fileType === "pdf" ? 10 * 1024 * 1024 : 5 * 1024 * 1024;
    if (buffer.length > maxSize) {
      return NextResponse.json({ error: `File size exceeds the limit of ${maxSize / (1024 * 1024)}MB` }, { status: 400 });
    }

    const nameWithoutExt = cleanFileName.replace(ext, "")
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
    const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
    const actualExt =
      detectedMimeType === "application/pdf" ? ".pdf" :
      detectedMimeType === "image/webp" ? ".webp" :
      detectedMimeType === "image/jpeg" ? ".jpg" :
      detectedMimeType === "image/png" ? ".png" :
      detectedMimeType === "image/gif" ? ".gif" :
      ext;
    const baseSafeFileName = `${nameWithoutExt}-${uniqueSuffix}${actualExt}`;
    const safeFileName = isDirectThumbnail && !baseSafeFileName.startsWith("thumb-")
      ? `thumb-${baseSafeFileName}`
      : baseSafeFileName;
    
    const s3Key = `uploads/${targetDir}/${safeFileName}`;

    const contentType = detectedMimeType;

    // Format the URL as: https://<endpoint>/<bucket>/<key>
    const baseUrl = R2_ENDPOINT.replace(/\/$/, "");
    const uploadUrl = `${baseUrl}/${R2_BUCKET_NAME}/${s3Key}`;

    const res = await aws.fetch(uploadUrl, {
      method: "PUT",
      headers: {
        "Content-Type": contentType,
        "Content-Length": buffer.length.toString(),
        // Filenames are unique & never overwritten -> safe to cache long at the Cloudflare edge
        "Cache-Control": "public, max-age=31536000, immutable",
      },
      body: buffer,
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("R2 upload failed:", res.status, errText);
      throw new Error("Failed to upload to R2");
    }

    // Generate public URL based on the R2 Public URL endpoint
    const absoluteUrl = `${R2_PUBLIC_URL.replace(/\/$/, '')}/${s3Key}`;

    if (isDirectThumbnail) {
      return NextResponse.json({ url: absoluteUrl, thumbnailUrl: absoluteUrl });
    }

    if (isImage) {
      let thumbnailUrl = absoluteUrl;

      // If a pre-compressed thumbnail was sent from the client
      if (thumbBase64Data) {
        const thumbBase64Image = thumbBase64Data.split(";base64,").pop();
        if (thumbBase64Image) {
          const tBinaryString = atob(thumbBase64Image);
          const tBytes = new Uint8Array(tBinaryString.length);
          for (let i = 0; i < tBinaryString.length; i++) {
              tBytes[i] = tBinaryString.charCodeAt(i);
          }
          const tBuffer = tBytes;

          const tDetectedMimeType = verifyMagicBytes(tBuffer);
          if (!tDetectedMimeType || !tDetectedMimeType.startsWith("image/")) {
            return NextResponse.json({ error: "Invalid thumbnail content." }, { status: 400 });
          }
          
          const thumbExt = tDetectedMimeType === "image/webp" ? ".webp" : (tDetectedMimeType === "image/jpeg" ? ".jpg" : (tDetectedMimeType === "image/png" ? ".png" : ext));
          const thumbFileName = safeFileName.includes('.') ? safeFileName.substring(0, safeFileName.lastIndexOf('.')) + thumbExt : safeFileName + thumbExt;
          const tS3Key = `uploads/thumbnails/thumb-${thumbFileName}`;
          const tUploadUrl = `${baseUrl}/${R2_BUCKET_NAME}/${tS3Key}`;
          
          const tRes = await aws.fetch(tUploadUrl, {
            method: "PUT",
            headers: {
              "Content-Type": tDetectedMimeType || contentType,
              "Content-Length": tBuffer.length.toString(),
              "Cache-Control": "public, max-age=31536000, immutable",
            },
            body: tBuffer,
          });

          if (tRes.ok) {
            thumbnailUrl = `${R2_PUBLIC_URL.replace(/\/$/, '')}/${tS3Key}`;
          } else {
            console.error("Thumbnail upload failed:", await tRes.text());
          }
        }
      } else {
        // Fallback: Cloudflare Image Resizing URL if no thumb sent
        const protocol = req.headers.get("x-forwarded-proto") || "https";
        const host = req.headers.get("host") || "";
        if (host) {
          thumbnailUrl = `${protocol}://${host}/cdn-cgi/image/width=400,quality=75/${s3Key}`;
        }
      }

      return NextResponse.json({ url: absoluteUrl, thumbnailUrl });
    }

    return NextResponse.json({ url: absoluteUrl });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload file due to an internal error." }, { status: 500 });
  }
}

