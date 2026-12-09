/** Data de nascimento (ano, mês 1-12, dia). A idade é calculada a partir dela, nunca digitada. */
export const birthDate = { year: 2004, month: 10, day: 25 } as const;

export function calculateAge(today: Date = new Date()): number {
  const { year, month, day } = birthDate;
  const hadBirthday = today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day);
  return today.getFullYear() - year - (hadBirthday ? 0 : 1);
}

export const personal = {
  name:     "Felipe Vilela Freire",
  age:      calculateAge(),
  email:    "felipe.vilela.freire@gmail.com",
  linkedin: "https://linkedin.com/in/felipevilelafreire786721336",
  github:   "https://github.com/FelipeVilelaFreire",
  photo:    "/fotos/felipevilelafreire.jfif",
} as const;

export const companies = {
  hka:          "Hochschule Karlsruhe (HKA)",
  prognum:      "Prognum",
  uff:          "Universidade Federal Fluminense (UFF)",
  santo_inacio: "Colégio Santo Inácio",
  escola:       "Colégio São Bento",
} as const;

export const toefl = {
  name:    "TOEFL iBT",
  issuer:  "ETS · Educational Testing Service",
  score:   "78 / 120",
  pdfPath: "/pdf/TOEFL Candidate Details.pdf",
} as const;

export const hobbyTags = {
  sport:     ["Futebol", "Surf", "Vôlei", "Futevôlei"],
  music:     ["Cavaquinho", "Violão"],
  volunteer: ["EJC – Encontro de Jovens com Cristo"],
} as const;

export const volunteerOrg = "Jovens da Paz" as const;

export const timelineItems: { key: keyof typeof companies; current: boolean }[] = [
  { key: "hka",          current: true  },
  { key: "prognum",      current: false },
  { key: "uff",          current: true  },
  { key: "santo_inacio", current: false },
  { key: "escola",       current: false },
];
