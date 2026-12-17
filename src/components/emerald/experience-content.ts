export type CompanyKind = 'health' | 'systems';
export const layers = ['core', 'connect', 'scale'] as const;
export type Layer = typeof layers[number];
export function resolveLayer(value?: string): Layer { return layers.find(layer => layer === value) ?? 'core'; }
export const experienceContent = {
  en: {
    explore: 'EXPLORE THE ENVIRONMENT', drag: 'Drag to orbit · Scroll to zoom', reset: 'Reset view', full: 'Enter fullscreen', exit: 'Exit fullscreen', loading: 'Initializing environment', illustrative: 'Conceptual visualization · No live or patient data', selected: 'SELECTED LAYER', previous: 'Previous layer', next: 'Next layer',
    health: {
      name: 'THE CONNECTED CARE UNIVERSE', message: 'Technology that transforms healthcare management and processes.',
      titles: ['Healthcare institutions', 'Clinical management', 'Information & intelligence'],
      descriptions: ['A connected digital foundation for institutions, professionals and patients. Explore how technology brings the healthcare ecosystem together.', 'Clinical information connected across the care journey. Digital solutions designed to support organized workflows and healthcare management.', 'Healthcare information systems that turn fragmented information into a connected perspective. A foundation for data intelligence applied to health.'],
      tags: [['Institutions', 'Professionals', 'Patients'], ['Care journeys', 'Electronic records', 'Clinical workflows'], ['Information systems', 'Data intelligence', 'Connected processes']],
    },
    systems: {
      name: 'THE ENGINEERED DIGITAL UNIVERSE', message: 'Custom software for medium- and high-complexity business challenges.',
      titles: ['Enterprise architecture', 'Platforms & integrations', 'Infrastructure & scale'],
      descriptions: ['Explore a modular architecture built around complex business needs. Connected systems and software engineering form the foundation of enduring digital solutions.', 'Platforms that work together. Discover connections, communication networks and data flows that support integrated operations and process automation.', 'Structures designed to evolve with a business. Explore the role of infrastructure, scalability and engineering in expanding digital operations.'],
      tags: [['Modular systems', 'Software engineering', 'Business complexity'], ['Data flows', 'Platform integration', 'Process automation'], ['Infrastructure', 'Scalability', 'Business expansion']],
    },
  },
  pt: {
    explore: 'EXPLORE O AMBIENTE', drag: 'Arraste para girar · Role para aproximar', reset: 'Redefinir visão', full: 'Entrar em tela cheia', exit: 'Sair da tela cheia', loading: 'Inicializando ambiente', illustrative: 'Visualização conceitual · Sem dados reais ou de pacientes', selected: 'CAMADA SELECIONADA', previous: 'Camada anterior', next: 'Próxima camada',
    health: {
      name: 'O UNIVERSO DO CUIDADO CONECTADO', message: 'Tecnologia que transforma a gestão e os processos de saúde.',
      titles: ['Instituições de saúde', 'Gestão clínica', 'Informação e inteligência'],
      descriptions: ['Uma base digital conectada para instituições, profissionais e pacientes. Explore como a tecnologia integra o ecossistema de saúde.', 'Informações clínicas conectadas ao longo da jornada de cuidado. Soluções digitais voltadas à organização de fluxos e à gestão da saúde.', 'Sistemas de informação em saúde que conectam informações fragmentadas em uma visão integrada. Uma base para inteligência de dados aplicada à saúde.'],
      tags: [['Instituições', 'Profissionais', 'Pacientes'], ['Jornadas de cuidado', 'Prontuários eletrônicos', 'Fluxos clínicos'], ['Sistemas de informação', 'Inteligência de dados', 'Processos conectados']],
    },
    systems: {
      name: 'O UNIVERSO DA ENGENHARIA DIGITAL', message: 'Software personalizado para desafios empresariais de média e alta complexidade.',
      titles: ['Arquitetura empresarial', 'Plataformas e integrações', 'Infraestrutura e escala'],
      descriptions: ['Explore uma arquitetura modular voltada às necessidades complexas de negócios. Sistemas conectados e engenharia de software formam a base de soluções digitais duradouras.', 'Plataformas que trabalham juntas. Descubra conexões, redes de comunicação e fluxos de dados que apoiam operações integradas e automação de processos.', 'Estruturas projetadas para evoluir com o negócio. Explore o papel da infraestrutura, escalabilidade e engenharia na expansão das operações digitais.'],
      tags: [['Sistemas modulares', 'Engenharia de software', 'Complexidade de negócios'], ['Fluxos de dados', 'Integração de plataformas', 'Automação de processos'], ['Infraestrutura', 'Escalabilidade', 'Expansão de negócios']],
    },
  },
};
