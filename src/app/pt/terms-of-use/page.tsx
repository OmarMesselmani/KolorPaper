import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Leia os termos de uso do KolorPaper. Entenda as regras e diretrizes para usar nossos desenhos para colorir grátis para imprimir.",
  alternates: buildAlternates('/terms-of-use', 'pt'),
  openGraph: {
    locale: 'pt_BR',
    title: 'Termos de uso',
    description: 'Leia os termos de uso do KolorPaper. Entenda as regras e diretrizes para usar nossos desenhos para colorir grátis para imprimir.',
    url: `${siteUrl}/pt/terms-of-use`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Termos de uso',
    description: 'Leia os termos de uso do KolorPaper. Entenda as regras e diretrizes para usar nossos desenhos para colorir grátis para imprimir.',
  },
};

export default function PortugueseTermsOfUse() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Termos de uso</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Última atualização: 14/07/2026</p>
        <p>Bem-vindo ao KolorPaper. Estes Termos de uso regem seu acesso e uso do site KolorPaper, incluindo seus desenhos para colorir, ilustrações, imagens, materiais para download, conteúdo escrito e outros recursos.</p>
        <p>Ao acessar ou utilizar o KolorPaper, você concorda em cumprir estes Termos de uso.</p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Aceitação dos termos</h2>
          <p>Ao acessar, navegar, usar, baixar ou imprimir materiais do KolorPaper, você reconhece que leu, compreendeu e concordou em se vincular a estes Termos de uso e a todas as leis e regulamentos aplicáveis.</p>
          <p>Se você não concordar com estes Termos, não deve usar o site nem baixar seus materiais.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Licença de uso pessoal e educacional</h2>
          <p>O KolorPaper concede aos usuários uma licença limitada, não exclusiva, intransferível e revogável para acessar, baixar e imprimir desenhos para colorir para uso pessoal, familiar, em sala de aula e educacional não comercial.</p>
          <p>Pais, professores, educadores, cuidadores e organizações educacionais sem fins lucrativos podem imprimir várias cópias quando razoavelmente necessário para uso de seus filhos, alunos, participantes de sala de aula ou grupos educacionais, desde que os materiais não sejam vendidos, redistribuídos, republicados ou usados para fins comerciais.</p>
          <p>Os usos permitidos podem incluir:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Imprimir desenhos para colorir para uso pessoal ou familiar.</li>
            <li>Usar desenhos impressos em salas de aula ou atividades educacionais não comerciais.</li>
            <li>Imprimir quantidades razoáveis para alunos, crianças ou participantes de atividades educacionais sem fins lucrativos.</li>
            <li>Compartilhar links para páginas do site KolorPaper.</li>
          </ul>
          <p>Baixar ou imprimir materiais não transfere a propriedade dos mesmos e não concede aos usuários o direito de redistribuir, republicar, vender, licenciar ou explorar comercialmente o conteúdo digital ou impresso.</p>
          <p>Todos os direitos não expressamente concedidos nestes Termos são reservados ao KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Usos proibidos</h2>
          <p>Salvo permissão prévia por escrito do KolorPaper, os usuários não podem:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Vender, licenciar, alugar, sublicenciar, distribuir ou explorar comercialmente materiais do KolorPaper.</li>
            <li>Copiar, reproduzir, republicar, enviar, hospedar, redistribuir ou disponibilizar arquivos de imagem ou materiais baixáveis do KolorPaper em outro site, aplicativo, plataforma, serviço público de armazenamento em nuvem, conta de rede social, coleção digital ou serviço de compartilhamento de arquivos.</li>
            <li>Incluir materiais do KolorPaper em produtos colocados à venda, incluindo livros de colorir, pacotes imprimíveis, downloads digitais, livros de atividades, produtos educacionais, mercadorias ou produtos de impressão sob demanda.</li>
            <li>Usar materiais do KolorPaper para criar, alimentar, apoiar ou expandir um site, aplicativo, biblioteca digital, coleção de imagens ou serviço comercial concorrente de desenhos para colorir.</li>
            <li>Remover, recortar, ocultar, apagar, modificar, cobrir ou substituir o nome, logotipo, marca d&rsquo;água, aviso de direitos autorais ou outras marcas de propriedade do KolorPaper.</li>
            <li>Adicionar nome, logotipo, marca d&rsquo;água ou identidade visual de outra pessoa, site, empresa ou organização aos materiais do KolorPaper de forma que sugira falsamente propriedade ou autoria.</li>
            <li>Reivindicar propriedade ou autoria de materiais do KolorPaper ou apresentá-los como obras originais criadas por outra pessoa, site, empresa ou organização.</li>
            <li>Modificar, adaptar, recolorir, traçar, converter ou alterar de qualquer outra forma materiais do KolorPaper para fins de redistribuição, republicação, revenda ou exploração comercial.</li>
            <li>Usar os materiais em atividades ilegais, enganosas, fraudulentas, prejudiciais ou não autorizadas.</li>
            <li>Usar materiais do KolorPaper de maneira que implique falsamente endosso, patrocínio, parceria ou afiliação com o KolorPaper.</li>
          </ul>
          <p>Atribuição, crédito ou link para o KolorPaper não concede por si só permissão para reproduzir, enviar, redistribuir ou republicar materiais do KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Download em massa, scraping e extração de conteúdo</h2>
          <p>Os usuários não podem copiar, baixar, extrair, coletar, raspar (scraping), rastrear, reproduzir, arquivar ou obter sistematicamente todo ou parte substancial do conteúdo do KolorPaper sem permissão prévia por escrito.</p>
          <p>Esta restrição aplica-se, entre outros, a:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Desenhos para colorir.</li>
            <li>Ilustrações coloridas.</li>
            <li>Imagens de arte linear.</li>
            <li>Arquivos de imagem para download.</li>
            <li>Ilustrações editadas ou adaptadas.</li>
            <li>Coleções de imagens.</li>
            <li>Títulos e descrições escritas.</li>
            <li>Tags, categorias e metadados.</li>
            <li>Conteúdo de páginas e organização do site.</li>
            <li>Coleções, classificações e arranjos de conteúdo.</li>
          </ul>
          <p>É proibido o uso de bots, scripts, navegadores automatizados, softwares de scraping, gerenciadores de download, agentes de inteligência artificial, sistemas automatizados de extração ou ferramentas semelhantes para coletar, reproduzir, arquivar, republicar, redistribuir ou criar uma coleção concorrente a partir do conteúdo do KolorPaper sem permissão prévia por escrito.</p>
          <p>A cópia repetida ou cumulativa de partes menores do site também pode ser considerada proibida quando resultar na extração, reconstrução, duplicação, republicação ou reutilização de parte substancial da biblioteca de conteúdo do KolorPaper.</p>
          <p>O KolorPaper reserva-se o direito de restringir ou bloquear o acesso, limitar downloads, bloquear atividade automatizada, suspender o acesso ou tomar outras medidas técnicas ou legais apropriadas em resposta a scraping não autorizado, downloads em massa, extração ou republicação de conteúdo.</p>
          <p>Nada nesta seção tem a intenção de impedir a indexação comum realizada por mecanismos de busca legítimos para exibir e vincular páginas do KolorPaper nos resultados de pesquisa.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Propriedade intelectual e direitos de conteúdo</h2>
          <p>Salvo indicação em contrário, o KolorPaper detém todos os direitos e interesses disponíveis nos termos da lei aplicável sobre seu site, marca, logotipos, design, layouts de página, conteúdo escrito, ilustrações editadas, adaptações de desenhos para colorir, preparação de arte linear, modificações criadas por humanos, arranjos de imagens, títulos, descrições, categorias, tags, coleções curadas e a seleção, organização, coordenação e apresentação de sua biblioteca de conteúdo.</p>
          <p>Alguns materiais visuais podem ser criados ou desenvolvidos com o auxílio de ferramentas de inteligência artificial e posteriormente selecionados, editados, modificados, refinados, organizados, convertidos em arte linear, combinados com outros elementos ou incorporados a designs de página pelo KolorPaper.</p>
          <p>O KolorPaper reivindica direitos sobre seu conteúdo e contribuições criativas apenas na medida permitida pela lei aplicável e não reivindica direitos exclusivos sobre material que não seja legalmente elegível para proteção.</p>
          <p>A edição, seleção, organização, categorização, apresentação e coleção coordenada de materiais publicados no KolorPaper representam esforço criativo, editorial, técnico e organizacional substancial.</p>
          <p>Copiar, extrair, reproduzir, reconstruir, redistribuir ou republicar toda ou parte substancial desta coleção é proibido, salvo quando expressamente permitido por estes Termos, autorizado por escrito pelo KolorPaper ou permitido por lei.</p>
          <p>A disponibilidade do conteúdo para visualização, download ou impressão gratuita não o coloca em domínio público e não concede permissão para redistribuição, republicação, revenda, exploração comercial ou reivindicação de propriedade.</p>
          <p>Determinados nomes, personagens, marcas comerciais, logotipos ou outra propriedade intelectual de terceiros mencionados ou retratados no site podem pertencer aos seus respectivos proprietários.</p>
          <p>O KolorPaper não reivindica propriedade sobre propriedade intelectual de terceiros, permanecendo tal conteúdo sujeito aos direitos de seus respectivos titulares.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Republicação, compartilhamento e atribuição</h2>
          <p>Os usuários são bem-vindos para compartilhar links que direcionem visitantes para páginas do site KolorPaper.</p>
          <p>No entanto, salvo permissão prévia por escrito, os usuários não podem copiar, enviar, hospedar, incorporar, redistribuir, republicar ou disponibilizar os arquivos de imagem originais ou materiais para download em outro site, aplicativo, plataforma, rede social, coleção pública ou arquivo para download.</p>
          <p>A presença do nome, logotipo, marca d&rsquo;água ou marca do KolorPaper em uma imagem ou arquivo não concede permissão para republicar, redistribuir, vender ou usar comercialmente esse material.</p>
          <p>Fornecer atribuição, mencionar o KolorPaper como fonte ou incluir um link para o site não substitui a exigência de obter permissão quando esta for necessária nos termos destes Termos.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Inteligência artificial e uso de conjuntos de dados</h2>
          <p>Salvo autorização expressa por escrito do KolorPaper, o conteúdo do site não pode ser sistematicamente copiado, baixado, raspado, extraído, coletado ou compilado para criar, treinar, ajustar (fine-tuning), testar, avaliar, validar, melhorar ou enriquecer:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Modelos de inteligência artificial.</li>
            <li>Sistemas de aprendizado de máquina (machine learning).</li>
            <li>Modelos de geração de imagens.</li>
            <li>Sistemas de visão computacional.</li>
            <li>Conjuntos de dados de treinamento.</li>
            <li>Conjuntos de dados de imagens ou arquivos digitais.</li>
            <li>Sistemas automatizados de geração de conteúdo.</li>
            <li>Tecnologias, bancos de dados ou serviços semelhantes.</li>
          </ul>
          <p>Esta restrição não se aplica à indexação comum realizada por mecanismos de busca legítimos para exibir, classificar e vincular páginas do KolorPaper nos resultados de pesquisa.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Reclamações de direitos autorais e propriedade intelectual</h2>
          <p>O KolorPaper respeita os direitos de propriedade intelectual de terceiros.</p>
          <p>Se você é titular de direitos autorais, titular de marca registrada, representante autorizado ou outro detentor de direitos e acredita que algum conteúdo no KolorPaper viola seus direitos, entre em contato informando:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Seu nome completo e informações de contato.</li>
            <li>Identificação da obra protegida por direitos autorais, marca comercial ou outra propriedade intelectual envolvida.</li>
            <li>Comprovante de propriedade ou autorização para agir em nome do titular dos direitos.</li>
            <li>A URL ou URLs exatas do conteúdo supostamente infrator.</li>
            <li>Uma explicação clara da suposta violação.</li>
            <li>Qualquer informação adicional razoavelmente necessária para analisar a solicitação.</li>
          </ul>
          <p>O KolorPaper analisará reclamações devidamente enviadas e poderá remover, restringir, modificar ou desabilitar o acesso ao conteúdo quando apropriado.</p>
          <p>Enviar reclamações falsas, enganosas ou abusivas de propriedade intelectual pode resultar na rejeição do pedido e ter consequências legais sob a legislação aplicável.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">9. Isenção de responsabilidade</h2>
          <p>Os materiais e serviços disponíveis no KolorPaper são fornecidos &ldquo;como estão&rdquo; e &ldquo;conforme disponibilidade&rdquo;.</p>
          <p>Na extensão máxima permitida pela lei aplicável, o KolorPaper não oferece garantias, expressas ou implícitas, quanto a:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Precisão, integridade, confiabilidade ou disponibilidade do conteúdo do site.</li>
            <li>Comerciabilidade.</li>
            <li>Adequação a um propósito específico.</li>
            <li>Não violação.</li>
            <li>Operação contínua, ininterrupta, segura ou livre de erros do site.</li>
            <li>Disponibilidade de qualquer desenho para colorir, imagem, arquivo, recurso ou serviço específico.</li>
          </ul>
          <p>O KolorPaper não garante que o site estará sempre disponível ou livre de erros, interrupções, problemas técnicos, componentes prejudiciais, perda de dados ou interrupções temporárias de serviço.</p>
          <p>O conteúdo do site pode ser modificado, atualizado, substituído, restringido ou removido a qualquer momento sem aviso prévio.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">10. Limitação de responsabilidade</h2>
          <p>Na extensão máxima permitida pela lei aplicável, o KolorPaper e seus proprietários, operadores, colaboradores ou representantes não serão responsáveis por quaisquer danos diretos, indiretos, incidentais, especiais, consequenciais ou outros decorrentes de:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Acesso ou uso do site.</li>
            <li>Incapacidade de acessar ou usar o site.</li>
            <li>Download, impressão ou uso de materiais do site.</li>
            <li>Confiança no conteúdo do site.</li>
            <li>Indisponibilidade temporária do site.</li>
            <li>Perda de dados, arquivos, lucros, oportunidades ou outros danos resultantes do uso do site.</li>
          </ul>
          <p>Algumas jurisdições podem não permitir determinadas limitações ou exclusões de responsabilidade. Nesses casos, tais limitações aplicam-se apenas na extensão máxima permitida pela lei aplicável.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">11. Cumprimento e encerramento de acesso</h2>
          <p>O KolorPaper reserva-se o direito de restringir, limitar, suspender, bloquear ou encerrar o acesso ao site, seus serviços ou materiais quando houver evidência razoável de:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Download em massa não autorizado.</li>
            <li>Download excessivo, anormal ou automatizado.</li>
            <li>Scraping, rastreamento ou extração automatizada de conteúdo.</li>
            <li>Violações repetidas destes Termos.</li>
            <li>Redistribuição ou republicação não autorizada.</li>
            <li>Exploração comercial de materiais do site.</li>
            <li>Tentativas de contornar, desativar, evadir, interferir ou burlar restrições técnicas ou medidas de segurança.</li>
            <li>Atividades que possam prejudicar o KolorPaper, seus usuários, serviços, infraestrutura ou biblioteca de conteúdo.</li>
          </ul>
          <p>O KolorPaper pode aplicar limites razoáveis de download, limites de taxa, restrições de acesso, sistemas automatizados de prevenção a abusos, proteções antibots, controles de tráfego ou outras medidas técnicas para proteger o site, manter a disponibilidade do serviço, garantir acesso justo e prevenir downloads excessivos, automatizados, abusivos ou não autorizados.</p>
          <p>Os limites de download e outras restrições técnicas podem variar ou ser ajustados ao longo do tempo com base no uso do site, requisitos de segurança, disponibilidade do serviço, considerações técnicas ou suspeita de abuso.</p>
          <p>Os usuários não podem contornar, desativar, evadir, interferir, burlar ou tentar superar limites de download, limites de taxa, controles de acesso, sistemas antibots, sistemas automatizados de prevenção a abusos, recursos de segurança ou outras medidas técnicas de proteção implementadas pelo KolorPaper.</p>
          <p>Os usuários não podem usar bots, scripts, navegadores automatizados, ferramentas de automação de downloads, redes proxy, rotação de contas ou outros métodos para evitar restrições de download, ocultar atividade automatizada ou obter conteúdo além dos limites ou permissões fornecidos pelo KolorPaper.</p>
          <p>O KolorPaper pode utilizar medidas técnicas, administrativas ou legais razoáveis para proteger seu site, serviços, conteúdo, infraestrutura e direitos.</p>
          <p>Qualquer restrição, suspensão ou bloqueio de acesso pode ser temporário ou permanente, dependendo da natureza, frequência e gravidade da atividade.</p>
          <p>Nada nesta seção tem a intenção de restringir a navegação comum do site, o uso pessoal ou educacional permitido, ou a indexação legítima por mecanismos de busca para exibir e vincular páginas do KolorPaper nos resultados de pesquisa.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">12. Revisões e alterações</h2>
          <p>O KolorPaper pode revisar, modificar, atualizar ou substituir estes Termos de uso a qualquer momento.</p>
          <p>Quaisquer alterações entrarão em vigor quando os Termos atualizados forem publicados nesta página, salvo indicação em contrário.</p>
          <p>A data de &ldquo;Última atualização&rdquo; no topo desta página indica quando os Termos foram revisados pela última vez.</p>
          <p>Ao continuar acessando ou usando o KolorPaper após a publicação das alterações, você concorda em ficar vinculado à versão atual destes Termos.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">13. Lei aplicável</h2>
          <p>Estes Termos serão regidos e interpretados de acordo com as leis aplicáveis da Tunísia, sem considerar princípios de conflito de leis.</p>
          <p>Qualquer disputa relacionada a estes Termos, ao uso do KolorPaper ou aos materiais do site será tratada de acordo com a lei aplicável.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">14. Independência das cláusulas</h2>
          <p>Se qualquer disposição destes Termos for considerada inválida, ilegal ou inexequível, essa disposição será limitada ou removida apenas na medida mínima necessária.</p>
          <p>As demais disposições continuarão válidas e aplicáveis.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">15. Contato</h2>
          <p>Se você tiver dúvidas sobre estes Termos de uso, quiser solicitar permissão para um uso não expressamente permitido ou desejar enviar uma reclamação de propriedade intelectual, entre em contato através da <Link href="/pt/contact" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">página de contato</Link> disponível no site KolorPaper, ou por e-mail em <a href="mailto:info@kolorpaper.com" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">info@kolorpaper.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
