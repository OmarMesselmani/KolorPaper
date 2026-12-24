import { Metadata } from "next";
import Link from "next/link";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Leia a política de privacidade do KolorPaper. Saiba como coletamos, usamos e protegemos suas informações.",
  alternates: buildAlternates('/privacy-policy', 'pt'),
  openGraph: {
    locale: 'pt_BR',
    title: 'Política de privacidade',
    description: 'Leia a política de privacidade do KolorPaper. Saiba como coletamos, usamos e protegemos suas informações.',
    url: `${siteUrl}/pt/privacy-policy`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Política de privacidade',
    description: 'Leia a política de privacidade do KolorPaper. Saiba como coletamos, usamos e protegemos suas informações.',
  },
};

export default function PortuguesePrivacyPolicy() {
  return (
    <div className="max-w-[800px] mx-auto px-6 py-20 min-h-[60vh]">
      <h1 className="text-4xl font-black text-[#0F0728] dark:text-gray-100 mb-8">Política de privacidade</h1>
      <div className="prose prose-purple max-w-none text-gray-700 dark:text-gray-300 space-y-6">
        <p>Última atualização: 14/07/2026</p>
        <p>O KolorPaper respeita sua privacidade e está comprometido em proteger informações pessoais e ser transparente sobre como os dados podem ser coletados, usados e processados quando você visita ou utiliza nosso site.</p>
        <p>Esta Política de privacidade explica os tipos de informações que podemos coletar, como podemos usá-las e protegê-las, as circunstâncias em que podem ser processadas por provedores de serviços terceirizados e as opções e direitos disponíveis aos usuários.</p>
        <p>Ao acessar ou usar o KolorPaper, você reconhece que leu e compreendeu esta Política de privacidade.</p>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">1. Informações fornecidas voluntariamente</h2>
          <p>Você pode fornecer informações pessoais voluntariamente quando:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Entra em contato conosco por meio de um formulário de contato.</li>
            <li>Envia feedback, perguntas, solicitações, denúncias ou consultas.</li>
            <li>Envia uma solicitação de direitos autorais, propriedade intelectual, privacidade ou outra questão legal.</li>
            <li>Se comunica com o KolorPaper pelos canais de contato disponíveis.</li>
          </ul>
          <p>As informações fornecidas podem incluir:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Seu nome.</li>
            <li>Seu endereço de e-mail.</li>
            <li>O conteúdo da sua mensagem.</li>
            <li>Quaisquer documentos, links, informações ou outros materiais que você decidir fornecer.</li>
          </ul>
          <p>Por favor, não envie informações pessoais desnecessárias para o propósito da sua solicitação.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">2. Informações coletadas automaticamente</h2>
          <p>Quando você acessa, navega ou usa o KolorPaper, certas informações técnicas e de uso podem ser coletadas ou processadas automaticamente pelo site ou por provedores de serviços que apoiam sua operação.</p>
          <p>Essas informações podem incluir:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Endereço de Protocolo da Internet (IP).</li>
            <li>Tipo e versão do navegador.</li>
            <li>Tipo de dispositivo.</li>
            <li>Sistema operacional.</li>
            <li>Idioma e configurações gerais do navegador.</li>
            <li>Páginas visualizadas ou visitadas.</li>
            <li>Páginas, sites ou mecanismos de busca de referência.</li>
            <li>Data, hora e duração aproximada das visitas.</li>
            <li>Informações geográficas gerais derivadas de um endereço IP, como país, região ou cidade.</li>
            <li>Interações no site e atividade de navegação.</li>
            <li>Solicitações de download e atividade geral de downloads.</li>
            <li>Informações de solicitações, tráfego, desempenho e diagnóstico.</li>
            <li>Relatórios de erros e registros técnicos.</li>
            <li>Identificadores de cookies ou identificadores técnicos semelhantes.</li>
            <li>Sinais de segurança, prevenção a fraudes, antibots e detecção de abusos.</li>
          </ul>
          <p>Essas informações geralmente nos ajudam a operar, manter, proteger, analisar e melhorar o site. Informações técnicas não identificam você diretamente.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">3. Como usamos as informações</h2>
          <p>Podemos usar as informações coletadas ou processadas para:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Operar, manter e disponibilizar o KolorPaper.</li>
            <li>Entregar páginas, imagens, materiais para download e outros conteúdos.</li>
            <li>Melhorar a funcionalidade, desempenho, acessibilidade e experiência do usuário.</li>
            <li>Compreender como os visitantes usam e interagem com o site.</li>
            <li>Analisar tráfego, padrões de uso, conteúdo popular e desempenho técnico.</li>
            <li>Responder perguntas, comentários, pedidos de suporte e outras comunicações.</li>
            <li>Processar solicitações de direitos autorais, propriedade intelectual, privacidade ou questões legais.</li>
            <li>Diagnosticar problemas técnicos e corrigir erros.</li>
            <li>Manter a segurança e disponibilidade do site.</li>
            <li>Detectar bots, atividade automatizada, tráfego malicioso, comportamento suspeito e acesso não autorizado.</li>
            <li>Prevenir scraping automatizado, downloads excessivos, extração não autorizada de conteúdo, spam, fraude, abuso e uso indevido.</li>
            <li>Aplicar limites razoáveis de download, limites de taxa, restrições de acesso e outras medidas técnicas de proteção.</li>
            <li>Proteger o conteúdo, serviços, usuários, infraestrutura e direitos legais do KolorPaper.</li>
            <li>Fazer cumprir nossos Termos de uso.</li>
            <li>Cumprir leis, regulamentos, obrigações legais ou solicitações legítimas aplicáveis.</li>
          </ul>
          <p>Podemos usar informações agregadas ou anonimizadas para fins estatísticos, analíticos, de segurança, pesquisa e melhoria do site, conforme permitido por lei.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">4. Cookies e tecnologias semelhantes</h2>
          <p>O KolorPaper pode usar cookies e tecnologias semelhantes para operar o site, lembrar certas preferências, entender o uso do site, melhorar o desempenho, oferecer recursos relevantes, manter a segurança e oferecer suporte a serviços de análise ou publicidade.</p>
          <p>Cookies são pequenos arquivos ou fragmentos de informação armazenados ou associados ao seu navegador ou dispositivo.</p>
          <p>Os cookies e tecnologias semelhantes usados no KolorPaper podem incluir:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li><strong>Cookies essenciais:</strong> Usados para funcionalidade do site, segurança, gestão de tráfego, prevenção a fraudes, prevenção a abusos e outros fins técnicos necessários.</li>
            <li><strong>Cookies de preferências:</strong> Usados para lembrar configurações ou escolhas quando esses recursos estão disponíveis.</li>
            <li><strong>Cookies de análise:</strong> Usados para compreender tráfego, interações de visitantes, desempenho de conteúdo e uso do site.</li>
            <li><strong>Cookies de publicidade:</strong> Usados por parceiros publicitários, quando aplicável, para exibir, medir, limitar ou personalizar anúncios, sujeito à lei aplicável e às escolhas do usuário.</li>
          </ul>
          <p>Alguns cookies podem ser colocados ou processados por provedores de serviços terceirizados.</p>
          <p>Quando exigido pela lei aplicável, o KolorPaper poderá solicitar consentimento antes de usar cookies não essenciais ou tecnologias semelhantes.</p>
          <p>Você pode gerenciar preferências de cookies por meio de uma ferramenta de consentimento disponível ou pelas configurações do seu navegador. Bloquear ou excluir certos cookies pode afetar alguns recursos ou funcionalidades do site.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">5. Análise (Analytics)</h2>
          <p>O KolorPaper pode usar serviços de análise de terceiros para compreender melhor como os visitantes interagem com o site e medir tráfego, desempenho, engajamento e uso de conteúdo.</p>
          <p>Os serviços de análise podem coletar ou processar informações como:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Páginas visitadas.</li>
            <li>Localização aproximada.</li>
            <li>Informações de dispositivo e navegador.</li>
            <li>Sites ou mecanismos de busca de referência.</li>
            <li>Interações no site.</li>
            <li>Duração da visita.</li>
            <li>Identificadores técnicos.</li>
            <li>Dados de cookies ou tecnologias semelhantes.</li>
          </ul>
          <p>As informações analíticas podem ser usadas para melhorar conteúdo, organização, desempenho, acessibilidade e experiência do usuário.</p>
          <p>Quando exigido por lei, tecnologias de análise que não sejam estritamente necessárias serão usadas somente após obtenção do consentimento adequado.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">6. Publicidade</h2>
          <p>O KolorPaper pode exibir anúncios fornecidos por parceiros publicitários terceirizados.</p>
          <p>Os parceiros publicitários podem usar cookies, tecnologias semelhantes, informações de dispositivo, identificadores técnicos, localização aproximada ou dados de interações no site para:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Exibir anúncios.</li>
            <li>Medir o desempenho dos anúncios.</li>
            <li>Limitar a frequência de exibição de anúncios.</li>
            <li>Detectar atividade publicitária inválida, fraudulenta ou abusiva.</li>
            <li>Oferecer anúncios personalizados ou não personalizados, conforme permitido pela lei aplicável e pelas escolhas do usuário.</li>
          </ul>
          <p>Quando exigido, os usuários podem receber opções para aceitar, rejeitar ou gerenciar determinadas tecnologias publicitárias.</p>
          <p>O KolorPaper não controla diretamente todos os cookies, tecnologias ou práticas de processamento de dados usados por provedores publicitários externos. Esses provedores podem processar informações de acordo com suas próprias políticas de privacidade e obrigações legais.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">7. Provedores de serviços terceirizados</h2>
          <p>O KolorPaper pode usar provedores de serviços terceirizados confiáveis para apoiar a operação e a disponibilidade do site.</p>
          <p>Esses provedores podem auxiliar em serviços como:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Hospedagem web e infraestrutura técnica.</li>
            <li>Armazenamento de dados e serviços de banco de dados.</li>
            <li>Armazenamento e entrega de conteúdo.</li>
            <li>Desempenho e otimização do site.</li>
            <li>Segurança e gerenciamento de tráfego.</li>
            <li>Detecção de bots e prevenção de abusos.</li>
            <li>Análise e medição do site.</li>
            <li>Serviços de publicidade.</li>
            <li>Processamento de formulários de contato.</li>
            <li>Monitoramento de erros e suporte técnico.</li>
          </ul>
          <p>Esses provedores podem processar informações limitadas conforme razoavelmente necessário para prestar serviços em nosso nome, manter a segurança, cumprir obrigações legais ou fornecer seus próprios serviços quando aplicável.</p>
          <p>Incentivamos os usuários a revisar as políticas e controles de privacidade dos serviços terceirizados relevantes quando apropriado.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">8. Como as informações podem ser compartilhadas</h2>
          <p>O KolorPaper não vende informações pessoais.</p>
          <p>Podemos compartilhar ou permitir o processamento de informações apenas quando razoavelmente necessário para fins como:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Operar, hospedar, manter, proteger e melhorar o site.</li>
            <li>Fornecer funcionalidades e serviços técnicos do site.</li>
            <li>Entregar conteúdo e processar solicitações do site.</li>
            <li>Fornecer serviços de análise ou publicidade.</li>
            <li>Prevenir fraudes, spam, scraping, abuso automatizado, ameaças de segurança ou atividades não autorizadas.</li>
            <li>Fazer cumprir nossos Termos de uso e proteger nossos direitos.</li>
            <li>Responder a solicitações legais, processos judiciais, ordens judiciais ou obrigações regulatórias.</li>
            <li>Proteger a segurança, direitos, propriedade, serviços ou proteção do KolorPaper, de seus usuários ou de terceiros.</li>
            <li>Concluir uma transferência comercial, fusão, aquisição, reestruturação ou transferência de ativos do site, conforme permitido por lei.</li>
          </ul>
          <p>Provedores de serviços terceirizados podem processar informações sob seus próprios termos, políticas de privacidade, obrigações legais ou contratos com o KolorPaper.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">9. Retenção de dados</h2>
          <p>O KolorPaper retém informações pessoais apenas pelo tempo razoavelmente necessário para cumprir as finalidades descritas nesta Política de privacidade, prestar serviços solicitados, responder comunicações, manter a segurança, resolver disputas, fazer cumprir contratos e cumprir obrigações legais aplicáveis.</p>
          <p>Os períodos de retenção podem variar de acordo com:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>O tipo de informação.</li>
            <li>A finalidade para a qual foi coletada.</li>
            <li>A natureza da solicitação ou comunicação.</li>
            <li>Requisitos de segurança e prevenção de abusos.</li>
            <li>Necessidades técnicas e operacionais.</li>
            <li>Requisitos legais ou regulatórios aplicáveis.</li>
          </ul>
          <p>Registros técnicos, dados de segurança, dados analíticos, registros de download e dados de prevenção a abusos podem ser retidos por períodos limitados conforme necessário para operação, análise, segurança, prevenção a fraudes e conformidade.</p>
          <p>As informações podem ser excluídas, anonimizadas ou agregadas quando não forem mais razoavelmente necessárias, sujeito à lei aplicável e às necessidades operacionais legítimas.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">10. Segurança dos dados</h2>
          <p>O KolorPaper adota medidas técnicas, administrativas e organizacionais razoáveis projetadas para proteger informações contra acesso não autorizado, uso indevido, perda, alteração, divulgação, destruição ou outra atividade não autorizada.</p>
          <p>Essas medidas podem incluir controles de acesso, monitoramento de tráfego, sistemas automatizados de segurança, proteção antibots, ferramentas de prevenção a abusos, limites de taxa, limites de download e outras salvaguardas técnicas.</p>
          <p>No entanto, nenhum site, transmissão pela internet, sistema de armazenamento eletrônico ou método de segurança pode ser garantido como completamente seguro.</p>
          <p>Portanto, o KolorPaper não pode garantir segurança absoluta para informações transmitidas, processadas ou armazenadas em conexão com o site.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">11. Privacidade infantil</h2>
          <p>O KolorPaper oferece desenhos para colorir e materiais criativos para usuários de diversas idades, incluindo crianças, famílias, professores, educadores e adultos. Parte do conteúdo destina-se principalmente a crianças, enquanto outros materiais podem ser adequados para adolescentes, adultos ou usuários que buscam atividades mais detalhadas e avançadas.</p>
          <p>Quando crianças utilizam o site, incentivamos pais, responsáveis legais, professores, cuidadores ou outros adultos responsáveis a oferecer supervisão adequada.</p>
          <p>O KolorPaper não solicita nem coleta conscientemente informações pessoais diretamente de crianças menores de 13 anos, ou de qualquer idade mínima superior exigida pela legislação local aplicável, sem autorização ou consentimento apropriado quando legalmente exigido.</p>
          <p>Os usuários não precisam criar uma conta nem fornecer dados pessoais para navegar, visualizar, baixar ou imprimir desenhos para colorir.</p>
          <p>Crianças não devem enviar informações pessoais por meio de formulários de contato, e-mail ou outros meios de comunicação sem o envolvimento, supervisão ou permissão de um pai ou responsável legal.</p>
          <p>Pais, responsáveis, professores e outros adultos devem supervisionar o uso do site pelas crianças e ajudá-las a evitar o compartilhamento de dados pessoais online.</p>
          <p>Se tomarmos conhecimento de que informações pessoais foram coletadas de uma criança de forma incompatível com a lei aplicável, tomaremos medidas razoáveis para excluir ou tratar adequadamente essas informações.</p>
          <p>Se você é pai ou responsável legal e acredita que uma criança forneceu informações pessoais através do KolorPaper, entre em contato conosco pela página de contato para que possamos revisar e tomar as medidas apropriadas.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">12. Seus direitos e escolhas de privacidade</h2>
          <p>Dependendo da sua localização e da lei aplicável, você pode ter determinados direitos em relação às suas informações pessoais.</p>
          <p>Esses direitos podem incluir a possibilidade de:</p>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Solicitar acesso às informações pessoais associadas a você.</li>
            <li>Solicitar a correção de informações pessoais imprecisas ou incompletas.</li>
            <li>Solicitar a exclusão de determinadas informações pessoais.</li>
            <li>Solicitar a restrição de certas atividades de processamento.</li>
            <li>Opor-se a certos usos de informações pessoais.</li>
            <li>Retirar o consentimento quando o processamento for baseado em consentimento.</li>
            <li>Solicitar informações sobre como os dados pessoais são usados ou compartilhados.</li>
            <li>Gerenciar determinadas preferências de cookies, análise ou publicidade.</li>
            <li>Apresentar uma reclamação a uma autoridade de proteção de dados competente, quando aplicável.</li>
          </ul>
          <p>Esses direitos podem estar sujeitos a exceções legais, requisitos de verificação e limitações previstas em lei.</p>
          <p>Para enviar uma solicitação relacionada à privacidade, entre em contato conosco pela página de contato fornecendo informações suficientes para identificar e processar seu pedido.</p>
          <p>Podemos solicitar informações razoáveis para verificar o pedido e proteger os usuários contra acesso não autorizado ou solicitações fraudulentas.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">13. Processamento e transferências internacionais de dados</h2>
          <p>O KolorPaper está disponível para usuários em diferentes países.</p>
          <p>As informações podem ser processadas, armazenadas ou transferidas para países diferentes daquele em que você reside, pois provedores de serviços e infraestrutura técnica podem operar internacionalmente.</p>
          <p>As leis de proteção de dados podem variar entre países.</p>
          <p>Quando exigido por lei, medidas razoáveis podem ser adotadas para oferecer proteção adequada às informações pessoais transferidas ou processadas internacionalmente.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">14. Links externos</h2>
          <p>O KolorPaper pode conter links para sites externos, serviços, aplicativos ou recursos de terceiros.</p>
          <p>Não somos responsáveis pelo conteúdo, disponibilidade, segurança, práticas de privacidade, cookies ou atividades de processamento de dados de sites ou serviços de terceiros.</p>
          <p>Visitar um site externo está sujeito aos termos e à política de privacidade próprios daquele site.</p>
          <p>Incentivamos os usuários a lerem as políticas de privacidade de sites de terceiros antes de fornecer informações pessoais.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">15. Alterações nesta Política de privacidade</h2>
          <p>O KolorPaper pode revisar, modificar, atualizar ou substituir esta Política de privacidade periodicamente para refletir mudanças nos recursos do site, tecnologias, serviços, requisitos legais ou práticas de privacidade.</p>
          <p>Quaisquer alterações serão publicadas nesta página com uma data de &ldquo;Última atualização&rdquo; revisada.</p>
          <p>As alterações entram em vigor quando a Política de privacidade revisada é publicada, salvo indicação ou exigência legal em contrário.</p>
          <p>Incentivamos os usuários a revisar esta Política de privacidade periodicamente.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">16. Fale conosco</h2>
          <p>Se você tiver dúvidas sobre esta Política de privacidade, desejar exercer direitos de privacidade previstos na lei aplicável, acreditar que dados pessoais foram tratados indevidamente ou quiser enviar uma solicitação de privacidade, entre em contato através da <Link href="/pt/contact" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">página de contato</Link> disponível no site KolorPaper ou por e-mail em <a href="mailto:info@kolorpaper.com" className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 underline">info@kolorpaper.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
