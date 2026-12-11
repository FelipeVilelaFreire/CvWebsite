"use client";
import React from "react";
import {
  Document, Page, Text, View, Image, Link, StyleSheet,
} from "@react-pdf/renderer";
import { type Locale, type Messages } from "@/lib/LanguageContext";
import { personal, companies, toefl } from "@/data/personal";
import { hobbymap, royalprime, sonho, synrax } from "@/data/projects";

const C = {
  cyan:      "#315a78",
  cyanLight: "#eef3f6",
  dark:      "#18181b",
  muted:     "#71717a",
  border:    "#e4e4e7",
  bg:        "#f4f4f5",
  white:     "#ffffff",
  green:     "#16a34a",
  greenBg:   "#f0fdf4",
  orange:    "#ea580c",
  orangeBg:  "#fff7ed",
};

const s = StyleSheet.create({
  page: {
    backgroundColor: C.white,
    fontFamily: "Helvetica",
    color: C.dark,
  },

  // ─────────────────────────────────────────────────────────────────────
  // HEADER
  // ─────────────────────────────────────────────────────────────────────
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: C.border,
  },
  photo:    { width: 68, height: 68, borderRadius: 34, marginRight: 18, marginTop: 2 },
  hRight:   { flex: 1 },
  name:     { fontSize: 21, fontFamily: "Helvetica-Bold", color: C.dark, marginBottom: 2 },
  subtitle: { fontSize: 8, color: C.muted, marginBottom: 6 },
  webCvRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  webCvLabel: { fontSize: 6.5, color: C.muted, marginRight: 5 },
  webCvLink: {
    fontSize: 7.5, fontFamily: "Helvetica-Bold", color: C.cyan,
    backgroundColor: C.cyanLight, borderRadius: 3,
    paddingHorizontal: 6, paddingVertical: 2,
  },
  contactRow: { flexDirection: "row", marginBottom: 6 },
  cText: { fontSize: 7, color: C.muted, marginRight: 14 },
  cLink: { fontSize: 7, color: C.cyan,  marginRight: 14 },
  badgeRow: { flexDirection: "row", marginBottom: 9 },
  badge: {
    fontSize: 6.5, fontFamily: "Helvetica-Bold", color: C.muted,
    backgroundColor: C.bg, borderRadius: 3,
    paddingHorizontal: 6, paddingVertical: 2, marginRight: 6,
  },
  langStrip: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 0.3,
    borderTopColor: C.border,
    paddingTop: 7,
  },
  langStripLabel: {
    fontSize: 5.5, fontFamily: "Helvetica-Bold",
    color: C.cyan, letterSpacing: 1.2, marginRight: 10,
  },
  langCell:  { flexDirection: "row", alignItems: "center" },
  langPipe:  { width: 0.5, height: 9, backgroundColor: C.border, marginHorizontal: 8 },
  langName:  { fontSize: 7.5, fontFamily: "Helvetica-Bold", color: C.dark },
  langLevel: { fontSize: 7, color: C.muted, marginLeft: 3 },
  langNote: {
    fontSize: 6, color: C.cyan, backgroundColor: C.cyanLight,
    paddingHorizontal: 3, paddingVertical: 1, borderRadius: 2, marginLeft: 5,
  },
  profileBox: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 0.3,
    borderTopColor: C.border,
  },
  profileTitle: {
    fontSize: 5.8,
    fontFamily: "Helvetica-Bold",
    color: C.cyan,
    letterSpacing: 1.2,
    marginBottom: 3,
  },
  profileText: {
    fontSize: 7,
    color: C.dark,
    lineHeight: 1.35,
  },

  // ─────────────────────────────────────────────────────────────────────
  // BODY 1 — Experience (60%) | Skills + Certs + Hobbies (40%)
  // ─────────────────────────────────────────────────────────────────────
  body1: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: C.border,
    flexShrink: 0,
  },

  colExp: {
    width: "60%",
    paddingLeft: 28,
    paddingRight: 18,
    paddingVertical: 18,
    borderRightWidth: 0.5,
    borderRightColor: C.border,
  },
  colSide: {
    flex: 1,
    paddingLeft: 16,
    paddingRight: 28,
    paddingVertical: 18,
  },

  // Section titles
  secTitle: {
    fontSize: 6, fontFamily: "Helvetica-Bold", color: C.cyan,
    letterSpacing: 1.5, marginBottom: 9, marginTop: 14,
  },
  secFirst: { marginTop: 0 },

  // Timeline
  tlItem:   { marginBottom: 12 },
  tlItemCompact: { marginBottom: 8 },
  tlTop:    { flexDirection: "row", alignItems: "flex-start" },
  tlLogoBox: {
    width: 64, height: 28,
    marginRight: 10, marginTop: 3,
    alignItems: "center", justifyContent: "center",
  },
  tlBody:    { flex: 1 },
  tlHeadRow: {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 2,
  },
  tlCompany: { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.dark },
  tlPeriod:  { fontSize: 6.5, color: C.muted },
  tlRole:    { fontSize: 7.5, color: C.cyan, marginBottom: 3 },
  tlDesc:    { fontSize: 7, color: C.muted, lineHeight: 1.45 },

  // Skills
  skillGroup: { marginBottom: 6 },
  skillLabel: { fontSize: 7, fontFamily: "Helvetica-Bold", color: C.dark, marginBottom: 2 },
  skillList:  { fontSize: 7, color: C.muted, lineHeight: 1.4 },

  // Certifications
  certRow:    { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  certName:   { fontSize: 8, fontFamily: "Helvetica-Bold", color: C.dark },
  certIssuer: { fontSize: 6.5, color: C.muted, marginTop: 1 },
  certScore: {
    fontSize: 7.5, fontFamily: "Helvetica-Bold", color: C.cyan,
    backgroundColor: C.cyanLight, borderRadius: 3,
    paddingHorizontal: 5, paddingVertical: 2,
  },

  // Hiring focus
  focusItem:   { marginBottom: 6 },
  focusLabel:  { fontSize: 7.5, fontFamily: "Helvetica-Bold", color: C.dark, marginBottom: 2 },
  focusDetail: { fontSize: 7, color: C.muted, lineHeight: 1.4 },
  focusMeta: { fontSize: 6.8, color: C.muted, lineHeight: 1.35 },

  // ─────────────────────────────────────────────────────────────────────
  // BODY 2 — Projects (full width, 2×2 grid)
  // ─────────────────────────────────────────────────────────────────────
  body2: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 16,
    paddingBottom: 18,
  },

  projGrid: {
    flexDirection: "row",
    marginTop: 2,
  },
  projColLeft: {
    flex: 1,
    paddingRight: 18,
    borderRightWidth: 0.5,
    borderRightColor: C.border,
  },
  projColRight: {
    flex: 1,
    paddingLeft: 18,
  },

  projItem:   { marginBottom: 14 },
  projTop:    {
    flexDirection: "row", justifyContent: "space-between",
    alignItems: "center", marginBottom: 2,
  },
  projName:   { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.dark },
  projBadges: { flexDirection: "row" },
  projBadge: {
    fontSize: 6, fontFamily: "Helvetica-Bold",
    paddingHorizontal: 5, paddingVertical: 2,
    borderRadius: 3, marginLeft: 4,
  },
  projStack: { fontSize: 7, color: C.muted, marginBottom: 3 },
  projDesc:  { fontSize: 7, color: C.muted, lineHeight: 1.45 },
});

const trunc = (str: string, max: number) =>
  str.length > max ? str.slice(0, max).trimEnd() + "…" : str;

const PDF_SKILLS = [
  { label: "Frontend", skills: "React, TypeScript, Next.js, React Native" },
  { label: "Backend & APIs", skills: "Python, Django, FastAPI, REST APIs" },
  { label: "Data", skills: "PostgreSQL, PostGIS, data processing scripts" },
  { label: "Tools", skills: "Git, GitHub, Docker, Figma, Vercel" },
];

const PROFILE_SUMMARY =
  "Software Developer and Information Systems student based in Karlsruhe, with professional experience building React and TypeScript interfaces and hands-on work across Python, APIs, data processing, and fullstack products. I connect product requirements, users, data, and engineering layers to deliver maintainable digital solutions.";

const TECH_FOCUS = [
  {
    label: "Professional profile",
    detail: "Frontend engineering, fullstack product development, APIs, data workflows, and digital products.",
  },
  {
    label: "Work eligibility",
    detail: "EU citizen based in Karlsruhe, Germany.",
  },
];

const PT_BR_COPY = {
  webCvLabel: "CV online",
  location: "Karlsruhe, Alemanha",
  citizenship: "Cidadão da União Europeia",
  portfolio: "Portfólio disponível online",
  profileTitle: "PERFIL PROFISSIONAL",
  experience: "EXPERIÊNCIA PROFISSIONAL",
  education: "FORMAÇÃO ACADÊMICA",
  hiringFocus: "FOCO PROFISSIONAL",
  targetRoles: "Perfil profissional",
  targetRolesDetail: "Engenharia front-end, desenvolvimento de produtos fullstack, APIs, fluxos de dados e produtos digitais.",
  workEligibility: "Disponibilidade",
  workEligibilityDetail: "Cidadão da União Europeia, atualmente baseado em Karlsruhe, Alemanha.",
  skills: [
    { label: "Front-end", skills: "React, TypeScript, Next.js, React Native" },
    { label: "Back-end e APIs", skills: "Python, Django, FastAPI, APIs REST" },
    { label: "Dados", skills: "PostgreSQL, PostGIS, scripts de processamento de dados" },
    { label: "Ferramentas", skills: "Git, GitHub, Docker, Figma, Vercel" },
  ],
  summary: "Desenvolvedor de Software e estudante de Sistemas de Informação, baseado em Karlsruhe, com experiência profissional em React e TypeScript e prática em Python, APIs, processamento de dados e produtos fullstack. Conecto requisitos de produto, usuários, dados e camadas de engenharia para construir soluções digitais organizadas e sustentáveis.",
  experienceDetail: "Desenvolvimento front-end em React e TypeScript para software financeiro empresarial, com consumo de APIs internas, construção de interfaces para fluxos de negócio e apoio a dashboards operacionais. Também desenvolvi scripts em Python para extração, tratamento e processamento de dados, trabalhando com requisitos reais e usuários internos.",
  projectLabels: {
    hobbymap: "Plataforma baseada em localização",
    royalprime: "Plataforma de comércio",
    synrax: "Fluxos SaaS / B2B",
    sonho: "PWA com funcionamento offline",
  },
  projectDetails: {
    hobbymap: "Construção das interfaces web, mobile e administrativa, lógica compartilhada entre clientes, fluxos para instrutores, rotas protegidas, recursos de mapa e localização e integração de armazenamento de mídia.",
    royalprime: "Construção de catálogo, checkout, pedidos, entregas, estoque, administração e fluxos de clientes, com regras orientadas pelo backend e contratos tipados para a interface.",
    synrax: "Desenvolvimento de dashboards, fluxos de negócio, integrações de API e webhooks, dados em PostgreSQL e fundamentos de automação por WhatsApp.",
    sonho: "Construção de uma ferramenta interna de vendas mobile-first, com busca instantânea, leitura de QR Code, armazenamento offline e sincronização com Google Sheets.",
  },
  live: "Online",
} as const;

const PDF_EDUCATION = ["hka", "uff"] as const;

const PROJECT_EVIDENCE = {
  hobbymap: {
    label: "Location-based platform",
    stack: hobbymap.stack.join(" · "),
    detail: "Built web/mobile/admin surfaces, shared client logic, provider flows, protected routes, map/location features, and media storage integration.",
  },
  royalprime: {
    label: "Commerce platform",
    stack: royalprime.stack.join(" · "),
    detail: "Built catalog, checkout, order, delivery, inventory, admin, and client flows with backend-aware rules and typed UI contracts.",
  },
  synrax: {
    label: "SaaS / B2B workflows",
    stack: synrax.stack.join(" · "),
    detail: "Worked on dashboards, business workflows, API/webhook integrations, PostgreSQL-backed data flows, and WhatsApp automation foundations.",
  },
  sonho: {
    label: "Offline-first PWA",
    stack: sonho.stack.join(" · "),
    detail: "Built a mobile-first internal sales tool with instant search, QR-code scanning, offline storage, and Google Sheets synchronization.",
  },
};

// Real pixel dimensions of each logo (w × h)
const LOGO_ASPECT: Record<string, number> = {
  hka:          220 / 80,
  prognum:      249 / 56,   // 4.45 — wide wordmark
  uff:          289 / 296,  // 0.98 — roughly square
  santo_inacio: 200 / 200,  // 1.00 — square
  escola:       506 / 277,  // 1.83 — landscape
};

const BOX_W = 64;
const BOX_H = 28;

function logoSize(key: string): { width: number; height: number } {
  const a = LOGO_ASPECT[key] ?? 1;
  const hFromW = BOX_W / a;
  if (hFromW <= BOX_H) return { width: BOX_W, height: hFromW };
  return { width: BOX_H * a, height: BOX_H };
}

interface Props { t: Messages; photoUrl: string; baseUrl: string; locale?: Locale }

export default function CVDocument({ t, photoUrl, baseUrl, locale = "en" }: Props) {
  const copy = locale === "pt" ? PT_BR_COPY : null;
  const pdfSkills = copy?.skills ?? PDF_SKILLS;
  const profileSummary = copy?.summary ?? PROFILE_SUMMARY;
  const techFocus = copy
    ? [
        { label: copy.targetRoles, detail: copy.targetRolesDetail },
        { label: copy.workEligibility, detail: copy.workEligibilityDetail },
      ]
    : TECH_FOCUS;
  const logos: Record<string, string> = {
    hka:          `${baseUrl}/logos/hka.svg`,
    prognum:      `${baseUrl}/logos/Prognum.png`,
    uff:          `${baseUrl}/logos/uff.png`,
    santo_inacio: `${baseUrl}/logos/santoinacio.png`,
    escola:       `${baseUrl}/logos/saobento.png`,
  };

  return (
    <Document>
      <Page size="A4" style={s.page}>

        {/* ══════════════════════════ HEADER ══════════════════════════ */}
        <View style={s.header}>
          <Image src={photoUrl} style={s.photo} />
          <View style={s.hRight}>
            <Text style={s.name}>{personal.name}</Text>
            <Text style={s.subtitle}>{t.hero.subtitle}</Text>
            <View style={s.webCvRow}>
              <Text style={s.webCvLabel}>{copy?.webCvLabel ?? "CV Web"}</Text>
              <Link src="https://felipefreire-cv.vercel.app/" style={s.webCvLink}>
                felipefreire-cv.vercel.app
              </Link>
            </View>
            <View style={s.contactRow}>
              <Text style={s.cText}>{personal.email}</Text>
              <Link src={personal.linkedin} style={s.cLink}>LinkedIn</Link>
              <Link src={personal.github}   style={s.cLink}>GitHub</Link>
            </View>
            <View style={s.badgeRow}>
              <Text style={s.badge}>{copy?.location ?? "Karlsruhe, Germany"}</Text>
              <Text style={s.badge}>{copy?.citizenship ?? "EU citizen"}</Text>
              <Text style={s.badge}>{copy?.portfolio ?? "Portfolio available online"}</Text>
            </View>
            <View style={s.langStrip}>
              <Text style={s.langStripLabel}>{t.sections.languages.toUpperCase()}</Text>
              {(["portuguese", "english", "spanish", "german"] as const).map((key, idx) => {
                const lang = t.langs[key];
                return (
                  <View key={key} style={s.langCell}>
                    {idx > 0 && <View style={s.langPipe} />}
                    <Text style={s.langName}>{lang.name}</Text>
                    <Text style={s.langLevel}> · {lang.level}</Text>
                    {lang.note ? <Text style={s.langNote}>{lang.note}</Text> : null}
                  </View>
                );
              })}
            </View>
            <View style={s.profileBox}>
              <Text style={s.profileTitle}>{copy?.profileTitle ?? "PROFESSIONAL PROFILE"}</Text>
              <Text style={s.profileText}>{profileSummary}</Text>
            </View>
          </View>
        </View>

        {/* ══════════ BODY 1 — Experience (60%) | Side (40%) ══════════ */}
        <View style={s.body1}>

          {/* Left 60% — Experience & Education */}
          <View style={s.colExp}>
            <Text style={[s.secTitle, s.secFirst]}>{copy?.experience ?? "PROFESSIONAL EXPERIENCE"}</Text>
            {(["prognum"] as const).map(key => {
              const item = t.timeline.items[key];
              const sz   = logoSize(key);
              return (
                <View key={key} style={s.tlItem} wrap={false}>
                  <View style={s.tlTop}>
                    <View style={s.tlLogoBox}>
                      <Image src={logos[key]} style={sz} />
                    </View>
                    <View style={s.tlBody}>
                      <View style={s.tlHeadRow}>
                        <Text style={s.tlCompany}>{companies[key]}</Text>
                        <Text style={s.tlPeriod}>{item.period}</Text>
                      </View>
                      <Text style={s.tlRole}>{item.role}</Text>
                      <Text style={s.tlDesc}>{trunc(copy?.experienceDetail ?? item.description, copy ? 360 : 200)}</Text>
                    </View>
                  </View>
                </View>
              );
            })}

            <Text style={s.secTitle}>{copy?.education ?? "EDUCATION"}</Text>
            {PDF_EDUCATION.map(key => {
              const item = t.timeline.items[key];
              const sz   = logoSize(key);
              return (
                <View key={key} style={s.tlItem} wrap={false}>
                  <View style={s.tlTop}>
                    <View style={s.tlLogoBox}>
                      <Image src={logos[key]} style={sz} />
                    </View>
                    <View style={s.tlBody}>
                      <View style={s.tlHeadRow}>
                        <Text style={s.tlCompany}>{companies[key]}</Text>
                        <Text style={s.tlPeriod}>{item.period}</Text>
                      </View>
                      <Text style={s.tlRole}>{item.role}</Text>
                      <Text style={s.tlDesc}>{trunc(item.description, 190)}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Right 40% — Skills + Certifications + Hobbies */}
          <View style={s.colSide}>

            <Text style={[s.secTitle, s.secFirst]}>{t.sections.skills.toUpperCase()}</Text>
            {pdfSkills.map(group => (
              <View key={group.label} style={s.skillGroup}>
                <Text style={s.skillLabel}>{group.label}</Text>
                <Text style={s.skillList}>{group.skills}</Text>
              </View>
            ))}

            <Text style={s.secTitle}>{t.sections.certifications.toUpperCase()}</Text>
            <View style={s.certRow}>
              <View>
                <Text style={s.certName}>{toefl.name}</Text>
                <Text style={s.certIssuer}>{toefl.issuer}</Text>
              </View>
              <Text style={s.certScore}>{toefl.score}</Text>
            </View>

            <Text style={s.secTitle}>{copy?.hiringFocus ?? "HIRING FOCUS"}</Text>
            {techFocus.map(item => (
              <View key={item.label} style={s.focusItem}>
                <Text style={s.focusLabel}>{item.label}</Text>
                <Text style={s.focusDetail}>{item.detail}</Text>
              </View>
            ))}
            <Text style={s.focusMeta}>TOEFL iBT: {toefl.score}</Text>

          </View>
        </View>

        {/* ══════════════════ BODY 2 — Projects (full width) ══════════ */}
        <View style={s.body2}>
          <Text style={[s.secTitle, s.secFirst]}>{t.sections.projects.toUpperCase()}</Text>

          <View style={s.projGrid}>

            {/* Projects left column */}
            <View style={s.projColLeft}>

              {/* HobbyMap */}
              <View style={s.projItem} wrap={false}>
                <View style={s.projTop}>
                  <Text style={s.projName}>HobbyMap</Text>
                  <View style={s.projBadges}>
                    <Link
                      src={hobbymap.url}
                      style={[s.projBadge, { color: C.cyan, backgroundColor: C.cyanLight }]}
                    >
                      hobbymap.com.br
                    </Link>
                  <Text style={[s.projBadge, { color: C.green,  backgroundColor: C.greenBg  }]}>{copy?.live ?? "Live"}</Text>
                  </View>
                </View>
                <Text style={s.projStack}>{PROJECT_EVIDENCE.hobbymap.stack}</Text>
                <Text style={s.projDesc}>{copy?.projectDetails.hobbymap ?? PROJECT_EVIDENCE.hobbymap.detail}</Text>
              </View>

              {/* RoyalPrime */}
              <View style={s.projItem} wrap={false}>
                <View style={s.projTop}>
                  <Link src={royalprime.github || ""} style={s.projName}>RoyalPrime</Link>
                  <View style={s.projBadges}>
                    <Text style={[s.projBadge, { color: C.orange, backgroundColor: C.orangeBg }]}>{copy?.projectLabels.royalprime ?? PROJECT_EVIDENCE.royalprime.label}</Text>
                  </View>
                </View>
                <Text style={s.projStack}>{PROJECT_EVIDENCE.royalprime.stack}</Text>
                <Text style={s.projDesc}>{copy?.projectDetails.royalprime ?? PROJECT_EVIDENCE.royalprime.detail}</Text>
              </View>

            </View>

            {/* Projects right column */}
            <View style={s.projColRight}>

              {/* Synrax */}
              <View style={s.projItem} wrap={false}>
                <View style={s.projTop}>
                  <Link src={synrax.url || synrax.github || ""} style={s.projName}>Synrax</Link>
                  <View style={s.projBadges}>
                    <Text style={[s.projBadge, { color: C.orange, backgroundColor: C.orangeBg }]}>{copy?.projectLabels.synrax ?? PROJECT_EVIDENCE.synrax.label}</Text>
                  </View>
                </View>
                <Text style={s.projStack}>{PROJECT_EVIDENCE.synrax.stack}</Text>
                <Text style={s.projDesc}>{copy?.projectDetails.synrax ?? PROJECT_EVIDENCE.synrax.detail}</Text>
              </View>

              {/* Sonho dos Pés */}
              <View style={s.projItem} wrap={false}>
                <View style={s.projTop}>
                  <Text style={s.projName}>Sonho dos Pés</Text>
                  <Text style={[s.projBadge, { color: C.muted, backgroundColor: C.bg }]}>
                    {copy?.projectLabels.sonho ?? PROJECT_EVIDENCE.sonho.label}
                  </Text>
                </View>
                <Text style={s.projStack}>{PROJECT_EVIDENCE.sonho.stack}</Text>
                <Text style={s.projDesc}>{copy?.projectDetails.sonho ?? PROJECT_EVIDENCE.sonho.detail}</Text>
              </View>

            </View>
          </View>
        </View>

      </Page>
    </Document>
  );
}
