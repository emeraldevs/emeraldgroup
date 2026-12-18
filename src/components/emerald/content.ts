export type Language = 'en' | 'pt';
export function readLanguage(cookie: string): Language {
  const match = cookie.split(';').map(v => v.trim()).find(v => v.startsWith('emerald_language='));
  return match?.split('=')[1] === 'pt' ? 'pt' : 'en';
}
export function hasLanguagePreference(cookie: string): boolean {
  return /(?:^|;\s*)emerald_language=(en|pt)(?:;|$)/.test(cookie);
}
export const content = {
  en: {
    group: 'The group', ecosystem: 'Our ecosystem', vision: 'Our vision', contact: 'Get in touch', language: 'Select language',
    identity: 'VENTURE BUILDING GROUP', eyebrow: 'INDEPENDENT THINKING. COLLECTIVE AMBITION.',
    headline: ['Building Businesses.', 'Engineering Technology.'],
    description: 'A technology group dedicated to building, developing and advancing technology-driven businesses.',
    experience: 'Professionals with more than 10 years of experience in technology.',
    explore: 'Explore our ecosystem', discover: 'Discover the group', scroll: 'SCROLL TO DISCOVER',
    welcome: 'WELCOME TO EMERALD GROUP', select: 'Select your preferred language.', enter: 'Enter experience',
    ecosystemTag: 'ONE GROUP. CONNECTED POSSIBILITIES.', ecosystemTitle: 'Distinct expertise. Shared ambition.',
    ecosystemDescription: 'Specialized businesses. One collective vision. Discover the companies shaping our technology ecosystem.',
    healthLabel: 'HEALTH TECHNOLOGY', systemsLabel: 'SOFTWARE ENGINEERING',
    healthClientCount: 'More than 5 clients · More than 300 users',
    healthDescription: 'A technology company focused on developing digital solutions for healthcare institutions, clinical management and healthcare information systems.',
    systemsDescription: 'A technology company focused on software engineering, enterprise systems, digital platforms and custom technology solutions.',
    enterHealth: 'Explore Emerald Health', enterSystems: 'Explore Emerald Systems',
    visionTag: 'BUILT FOR WHAT COMES NEXT', visionTitle: 'We build businesses.\nNot just technology.',
    visionDescription: 'From an initial idea to an enduring enterprise, we bring business vision and engineering expertise together to create, structure and expand technology-driven ventures.',
    pillars: ['Venture building', 'Business development', 'Software engineering', 'Digital innovation'],
    contactTitle: 'The next possibility\nstarts with a conversation.', contactDescription: 'Connect with Emerald Group to explore new businesses, technology and partnerships.', contactPending: 'Our contact channel will be available soon.',
    rights: 'All rights reserved.', back: 'Back to the group', part: 'PART OF THE EMERALD GROUP ECOSYSTEM',
    healthHeadline: ['Better technology.', 'Better healthcare.'], systemsHeadline: ['Complex challenges.', 'Engineered solutions.'],
    healthFocus: ['Healthcare institutions', 'Clinical management', 'Healthcare information systems'],
    systemsFocus: ['Enterprise systems', 'Digital platforms', 'Custom technology solutions'],
    focusTitle: 'Focused expertise. Meaningful impact.', focusTag: 'OUR FOCUS', next: 'Discover our other company',
    pause: 'Pause animation', resume: 'Resume animation', menu: 'Toggle navigation',
  },
  pt: {
    group: 'O grupo', ecosystem: 'Nosso ecossistema', vision: 'Nossa visão', contact: 'Entre em contato', language: 'Selecionar idioma',
    identity: 'GRUPO DE INCORPORAÇÃO DE EMPRESAS', eyebrow: 'PENSAMENTO INDEPENDENTE. AMBIÇÃO COLETIVA.',
    headline: ['Construindo negócios.', 'Desenvolvendo tecnologia.'],
    description: 'Um grupo de tecnologia dedicado à criação, desenvolvimento e expansão de negócios tecnológicos.',
    experience: 'Somos profissionais com mais de 10 anos de experiência na área de tecnologia.',
    explore: 'Explore nosso ecossistema', discover: 'Conheça o grupo', scroll: 'ROLE PARA DESCOBRIR',
    welcome: 'BOAS-VINDAS À EMERALD GROUP', select: 'Selecione seu idioma preferido.', enter: 'Entrar na experiência',
    ecosystemTag: 'UM GRUPO. POSSIBILIDADES CONECTADAS.', ecosystemTitle: 'Competências distintas. Ambição compartilhada.',
    ecosystemDescription: 'Empresas especializadas. Uma visão coletiva. Conheça as empresas que formam nosso ecossistema de tecnologia.',
    healthLabel: 'TECNOLOGIA EM SAÚDE', systemsLabel: 'ENGENHARIA DE SOFTWARE',
    healthClientCount: 'Mais de 5 clientes · Mais de 300 usuários',
    healthDescription: 'Uma empresa de tecnologia focada no desenvolvimento de soluções digitais para instituições de saúde, gestão clínica e sistemas de informação em saúde.',
    systemsDescription: 'Uma empresa de tecnologia focada em engenharia de software, sistemas empresariais, plataformas digitais e soluções tecnológicas personalizadas.',
    enterHealth: 'Explore a Emerald Health', enterSystems: 'Explore a Emerald Systems',
    visionTag: 'PREPARADOS PARA O QUE VEM A SEGUIR', visionTitle: 'Construímos negócios.\nNão apenas tecnologia.',
    visionDescription: 'Da ideia inicial a uma empresa duradoura, conectamos visão de negócios e conhecimento de engenharia para criar, estruturar e expandir empreendimentos tecnológicos.',
    pillars: ['Incorporação de empresas', 'Desenvolvimento de negócios', 'Engenharia de software', 'Inovação digital'],
    contactTitle: 'A próxima possibilidade\ncomeça com uma conversa.', contactDescription: 'Conecte-se à Emerald Group para explorar novos negócios, tecnologia e parcerias.', contactPending: 'Nosso canal de contato estará disponível em breve.',
    rights: 'Todos os direitos reservados.', back: 'Voltar ao grupo', part: 'PARTE DO ECOSSISTEMA EMERALD GROUP',
    healthHeadline: ['Melhor tecnologia.', 'Melhor saúde.'], systemsHeadline: ['Desafios complexos.', 'Soluções de engenharia.'],
    healthFocus: ['Instituições de saúde', 'Gestão clínica', 'Sistemas de informação em saúde'],
    systemsFocus: ['Sistemas empresariais', 'Plataformas digitais', 'Soluções tecnológicas personalizadas'],
    focusTitle: 'Conhecimento especializado. Impacto significativo.', focusTag: 'NOSSO FOCO', next: 'Conheça nossa outra empresa',
    pause: 'Pausar animação', resume: 'Retomar animação', menu: 'Alternar navegação',
  },
};
