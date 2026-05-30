export interface Grupo {
  id: number;
  nome: string;
  integrantes: string[];
}

export interface Questao {
  id: number;
  titulo: string;
  descricao: string;
}

export const grupos: Grupo[] = [
  { id: 1, nome: "Grupo 1", integrantes: ["Mizael", "Rayssa", "Dafne", "Ariel"] },
  { id: 2, nome: "Grupo 2", integrantes: ["Rivaldo", "Flávio", "Gabriel", "Carlos Emanuel", "Renan"] },
  { id: 3, nome: "Grupo 3", integrantes: ["Débora Hevelly", "Amanda Ellen", "Maria Ângela", "Francisca Raylane", "Tamires"] },
  { id: 4, nome: "Grupo 4", integrantes: ["José Renan", "Francisco de Sousa", "Isadora", "Mylly"] },
  { id: 5, nome: "Grupo 5", integrantes: ["João Lucas", "Daniel", "Marcos Vinícius", "Geanderson"] },
  { id: 6, nome: "Grupo 6", integrantes: ["João Pedro", "Israel", "Keyvson", "Luís Guilherme"] },
  { id: 7, nome: "Grupo 7", integrantes: ["Sâmia", "Maria Eduarda", "Maria Lays", "Marcos Antonio"] },
  { id: 8, nome: "Grupo 8", integrantes: ["Elissandro", "Débora Juliana", "Emanuelly", "João Gabriel"] },
  { id: 9, nome: "Grupo 9", integrantes: ["Sayurih", "Sofia", "Maria Cecília", "Giovanna"] },
  { id: 10, nome: "Grupo 10", integrantes: ["Luís Augusto", "Antonio Rodrigo", "José Eduardo", "Francisco Eduardo"] },
];

export const questoes: Questao[] = [
  {
    id: 1,
    titulo: "Simulador de Aprovação de Empréstimo",
    descricao: "Leia salário bruto, valor da parcela e quantidade de parcelas. Aprova o empréstimo se a parcela ≤ 30% do salário E parcelas ≤ 48.",
  },
  {
    id: 2,
    titulo: "Calculadora de Descontos de Combustível",
    descricao: "Leia o tipo (Álcool/Gasolina) e litros. Calcule o valor com desconto progressivo por faixa de volume.",
  },
  {
    id: 3,
    titulo: "Sistema de Login e Níveis de Acesso",
    descricao: "Valide usuário, senha e perfil (Admin, Usuário Comum, Convidado). Exiba mensagem personalizada ou 'Acesso Negado'.",
  },
  {
    id: 4,
    titulo: "Sistema de Cadastro para Academia",
    descricao: "Matricule aluno se tiver ≥ 16 anos, atestado médico e mensalidade paga. Caso contrário, informe o motivo.",
  },
  {
    id: 5,
    titulo: "Controle de Temperatura de Servidor",
    descricao: "Leia temperatura e status da refrigeração. Classifique entre 'Perigo Crítico', 'Alta mas Controlada' ou 'Normal'.",
  },
  {
    id: 6,
    titulo: "Sistema de Aprovação Escolar",
    descricao: "Aprove aluno com média ≥ 7 e frequência ≥ 75%. Informe se reprovado por nota, frequência ou ambos.",
  },
  {
    id: 7,
    titulo: "Verificação de Acesso ao Laboratório",
    descricao: "Permita acesso se ≥ 18 anos OU (autorização E acompanhado de professor). Informe o motivo em caso de negativa.",
  },
  {
    id: 8,
    titulo: "Controle de Entrada em Evento VIP",
    descricao: "Permita entrada se maior de 18 anos, com ingresso VIP e pulseira. Informe o motivo em caso de negativa.",
  },
  {
    id: 9,
    titulo: "Sistema de Bônus para Funcionários",
    descricao: "Calcule bônus de 20% (>5 anos, <3 faltas), 10% (>2 anos, <6 faltas) ou nenhum. Mostre o salário final.",
  },
  {
    id: 10,
    titulo: "Elegibilidade para Concurso Público",
    descricao: "Candidato apto se ≥ 18 anos, ensino superior completo e sem antecedentes. Informe o motivo de inaptidão.",
  },
];
