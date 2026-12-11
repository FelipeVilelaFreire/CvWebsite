"use client";
import React from "react";
import { Document, Page, Text, View, Image, Link, StyleSheet } from "@react-pdf/renderer";
import { personal, toefl } from "@/data/personal";

const C = {
  ink: "#17212b",
  text: "#2f3740",
  muted: "#5f6872",
  line: "#cbd2d8",
  navy: "#315a78",
  soft: "#f2f5f7",
  white: "#ffffff",
};

const s = StyleSheet.create({
  page: { paddingHorizontal: 29, paddingTop: 19, paddingBottom: 14, fontFamily: "Helvetica", color: C.text, backgroundColor: C.white },
  header: { flexDirection: "row", alignItems: "flex-start", borderTopWidth: 3, borderTopColor: C.navy, borderBottomWidth: 0.8, borderBottomColor: C.line, paddingTop: 7, paddingBottom: 7, marginBottom: 7 },
  photo: { width: 58, height: 58, borderRadius: 4, marginRight: 14, objectFit: "cover" },
  nameBlock: { flex: 1 },
  name: { fontSize: 19, fontFamily: "Helvetica-Bold", letterSpacing: 1.2, color: C.ink, textTransform: "uppercase", marginBottom: 3 },
  role: { fontSize: 9.1, color: C.navy, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 },
  contactLine: { flexDirection: "row", flexWrap: "wrap", marginBottom: 1 },
  contact: { fontSize: 6.9, color: C.muted, lineHeight: 1.2, marginRight: 7, marginBottom: 1 },
  link: { fontSize: 6.9, color: C.muted, lineHeight: 1.2, marginRight: 7, marginBottom: 1, textDecoration: "none" },
  section: { marginBottom: 5.4 },
  sectionHead: { borderBottomWidth: 0.7, borderBottomColor: C.line, paddingBottom: 1.5, marginBottom: 3 },
  sectionTitle: { fontSize: 8.8, fontFamily: "Helvetica-Bold", letterSpacing: 1.2, color: C.ink, textTransform: "uppercase" },
  summary: { fontSize: 8.25, lineHeight: 1.25, color: C.text },
  row: { marginBottom: 4.2 },
  itemHead: { flexDirection: "row", alignItems: "baseline", marginBottom: 1 },
  itemTitle: { fontSize: 8.9, fontFamily: "Helvetica-Bold", color: C.ink },
  itemMeta: { fontSize: 7.2, color: C.ink, marginLeft: 3 },
  itemSub: { fontSize: 7.5, color: C.muted, marginBottom: 1.2 },
  bullet: { flexDirection: "row", marginBottom: 0.8 },
  bulletMark: { width: 7, fontSize: 7.6, color: C.ink },
  bulletText: { flex: 1, fontSize: 7.5, lineHeight: 1.2, color: C.text },
  compact: { marginTop: 3 },
  skillLine: { fontSize: 7.6, lineHeight: 1.22, marginBottom: 1.1, color: C.text },
  skillLabel: { fontFamily: "Helvetica-Bold", color: C.ink },
  project: { marginBottom: 3.4 },
  projectHead: { flexDirection: "row", alignItems: "baseline", marginBottom: 0.8 },
  projectName: { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.ink },
  projectLink: { fontSize: 6.8, color: C.navy, marginLeft: 5, textDecoration: "none" },
  additional: { fontSize: 7.6, color: C.text, lineHeight: 1.24 },
});

function Bullet({ children }: { children: string }) {
  return <View style={s.bullet}><Text style={s.bulletMark}>-</Text><Text style={s.bulletText}>{children}</Text></View>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <View style={s.section}><View style={s.sectionHead}><Text style={s.sectionTitle}>{title}</Text></View>{children}</View>;
}

function SkillLine({ label, value }: { label: string; value: string }) {
  return <Text style={s.skillLine}><Text style={s.skillLabel}>{label}: </Text>{value}</Text>;
}

export default function CVDocumentPTBR({ photoUrl }: { photoUrl: string }) {
  return (
    <Document>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <Image src={photoUrl} style={s.photo} />
          <View style={s.nameBlock}>
            <Text style={s.name}>Felipe Vilela Freire</Text>
            <Text style={s.role}>Desenvolvedor de Software | Estudante de Sistemas de Informação</Text>
            <View style={s.contactLine}>
              <Text style={s.contact}>Karlsruhe, Alemanha</Text>
              <Text style={s.contact}>{personal.email}</Text>
              <Text style={s.contact}>Cidadão da União Europeia</Text>
            </View>
            <View style={s.contactLine}>
              <Link src={personal.linkedin} style={s.link}>LinkedIn: linkedin.com/in/felipevilelafreire786721336</Link>
              <Link src={personal.github} style={s.link}>GitHub: github.com/FelipeVilelaFreire</Link>
              <Link src="https://felipefreire-cv.vercel.app/" style={s.link}>CV online: felipefreire-cv.vercel.app</Link>
            </View>
          </View>
        </View>

        <Section title="Perfil profissional">
          <Text style={s.summary}>Desenvolvedor de Software e estudante de Sistemas de Informação, baseado em Karlsruhe, com foco em construir fluxos completos de produto entre web, mobile, painéis administrativos, backend e dados. Tenho experiência profissional com React, TypeScript, APIs internas e scripts Python para processamento de dados, além de projetos próprios com Next.js, React Native, Django/DRF, PostgreSQL/PostGIS e lógica compartilhada em TypeScript.</Text>
          <View style={s.compact}>
            <Bullet>Trabalho desde contratos de backend, clientes de API e validações até interfaces tipadas, hooks, mapeadores, dashboards e ferramentas operacionais.</Bullet>
            <Bullet>Meu principal diferencial é conectar requisitos reais, usuários, dados e camadas de engenharia em software organizado e sustentável.</Bullet>
            <Bullet>Tenho experiência pensando em mais de uma superfície do mesmo produto, mantendo comportamento consistente entre web, mobile e administração.</Bullet>
          </View>
        </Section>

        <Section title="Competências técnicas">
          <SkillLine label="Frontend" value="React, TypeScript, Next.js, React Native, Vite, interfaces responsivas" />
          <SkillLine label="Superfícies de produto" value="Aplicações web, mobile, painéis administrativos, portais de cliente e ferramentas internas" />
          <SkillLine label="Backend e APIs" value="Python, Django, Django REST Framework, FastAPI e APIs REST" />
          <SkillLine label="Dados" value="PostgreSQL, PostGIS, Supabase, extração e processamento de dados" />
          <SkillLine label="Infraestrutura e ferramentas" value="Git, GitHub, Docker, AWS S3, Vercel, Render e Figma" />
          <SkillLine label="Práticas" value="Contratos tipados, validação, i18n, view models, arquitetura backend-first, webhooks e aplicações offline-first" />
        </Section>

        <Section title="Experiência profissional">
          <View style={s.row}>
            <View style={s.itemHead}><Text style={s.itemTitle}>Prognum - Estagiário de Desenvolvimento Frontend</Text><Text style={s.itemMeta}>| ago. 2025 - ago. 2026</Text></View>
            <Text style={s.itemSub}>Software financeiro empresarial</Text>
            <Bullet>Desenvolvimento de funcionalidades frontend com React e TypeScript para interfaces de software financeiro interno.</Bullet>
            <Bullet>Consumo de APIs internas e apoio a fluxos de interface conectados a dados operacionais do negócio.</Bullet>
            <Bullet>Criação de scripts Python para extração, tratamento e processamento de dados usados em rotinas internas.</Bullet>
            <Bullet>Atuação em ambiente profissional com requisitos, usuários internos e restrições de entrega orientadas a produção.</Bullet>
            <Bullet>Integração entre implementação frontend, comportamento de APIs, necessidades de dados e manutenção dos fluxos de usuário.</Bullet>
            <Bullet>Aprimoramento de interfaces de simulação e consulta de propostas de crédito e apoio a dashboards internos de métricas do pipeline.</Bullet>
          </View>
        </Section>

        <Section title="Formação acadêmica">
          <View style={s.row}>
            <View style={s.itemHead}><Text style={s.itemTitle}>Hochschule Karlsruhe (HKA)</Text><Text style={s.itemMeta}>| set. 2026 - atual</Text></View>
            <Text style={s.itemSub}>Mobilidade acadêmica - Sistemas de Informação - Karlsruhe, Alemanha</Text>
          </View>
          <View style={s.row}>
            <View style={s.itemHead}><Text style={s.itemTitle}>Universidade Federal Fluminense (UFF)</Text><Text style={s.itemMeta}>| 2023 - previsão 2027</Text></View>
            <Text style={s.itemSub}>Bacharelado em Sistemas de Informação (em andamento) - CR: 7,8/10</Text>
            <Text style={s.itemSub}>Formação relevante: engenharia de software, desenvolvimento web, estruturas de dados, bancos de dados e visualização de dados.</Text>
            <Text style={s.itemSub}>Destaques acadêmicos: Redes de Computadores (9,9), Bancos de Dados Não Convencionais (9,1), Gerenciamento de Projetos (9,0) e Introdução ao Desenvolvimento Web (8,4).</Text>
          </View>
          <View style={s.row}>
            <View style={s.itemHead}><Text style={s.itemTitle}>Colégio Santo Inácio</Text><Text style={s.itemMeta}>| 2017 - 2022</Text></View>
            <Text style={s.itemSub}>Ensino Fundamental II e Ensino Médio</Text>
          </View>
        </Section>

        <Section title="Projetos selecionados">
          <View style={s.project}>
            <View style={s.projectHead}>
              <Text style={s.projectName}>HobbyMap - Plataforma de atividades em múltiplas superfícies</Text>
              <Link src="https://hobbymap.com.br" style={s.projectLink}>hobbymap.com.br</Link>
            </View>
            <Bullet>Construção da base do produto em Next.js para web, Expo/React Native para mobile, React para administração e Django para o backend.</Bullet>
            <Bullet>Implementação de descoberta de atividades, perfis de instrutores, gestão de estabelecimentos, rotas protegidas, configurações de conta e experiências orientadas por localização.</Bullet>
            <Bullet>Estruturação de lógica compartilhada com serviços de API, contratos, hooks, tipos, strings de i18n, validação, mapeadores e view models reutilizáveis.</Bullet>
            <Bullet>Arquitetura orientada pelo backend com Django REST, PostgreSQL/PostGIS, JWT e AWS S3, mantendo regras de produto e dados fora das telas de apresentação.</Bullet>
            <Bullet>Organização das bases para perfis públicos, agenda, rotas protegidas, configurações de conta e paridade de comportamento entre web e mobile.</Bullet>
          </View>
          <View style={s.project}>
            <View style={s.projectHead}>
              <Text style={s.projectName}>RoyalPrime - Plataforma de comércio e operações</Text>
              <Link src="https://github.com/FelipeVilelaFreire/Royal-Carnes" style={s.projectLink}>GitHub</Link>
            </View>
            <Bullet>Construção de fluxos de catálogo, checkout, assinaturas, pedidos, entregas, estoque, cliente e administração para uma plataforma operacional de comércio.</Bullet>
            <Bullet>Organização de contratos TypeScript, clientes de API, hooks, mapeadores, view models e lógica de runtime compartilhada entre web, mobile e admin.</Bullet>
            <Bullet>Aplicação de arquitetura backend-first, com o Django como dono de dados, autorização e regras de negócio.</Bullet>
            <Bullet>Trabalho com catálogo, assinaturas, checkout, estoque, pedidos, entrega e operações administrativas como partes de um mesmo ciclo comercial.</Bullet>
          </View>
          <View style={s.project}>
            <View style={s.projectHead}>
              <Text style={s.projectName}>Syrax - Plataforma B2B de recuperação de receita</Text>
              <Link src="https://www.syraxautomation.com/" style={s.projectLink}>syraxautomation.com</Link>
            </View>
            <Bullet>Eventos de checkout e pagamento são transformados em filas operacionais priorizadas e tarefas de acompanhamento por meio de webhooks.</Bullet>
            <Bullet>Trabalho com Django/DRF, PostgreSQL, dashboards, integrações de API, fundamentos de automação via WhatsApp e conceitos de assistência por IA auditável.</Bullet>
            <Bullet>Estruturação de fluxos de ciclo de vida de leads, priorização, tentativas de contato, métricas e histórico operacional.</Bullet>
          </View>
          <View style={s.project}>
            <View style={s.projectHead}>
              <Text style={s.projectName}>Sonho dos Pés - PWA operacional para varejo</Text>
              <Link src="https://github.com/FelipeVilelaFreire/SonhodosPes" style={s.projectLink}>GitHub</Link>
            </View>
            <Bullet>Ferramenta mobile-first para uso interno em loja, com busca instantânea, leitura de QR Code, armazenamento offline e sincronização com Google Sheets.</Bullet>
            <Bullet>Uso de IndexedDB, Service Worker e funções serverless para manter dados essenciais disponíveis mesmo com conectividade instável.</Bullet>
          </View>
        </Section>

        <Section title="Informações adicionais">
          <Text style={s.additional}><Text style={s.skillLabel}>Idiomas: </Text>Português nativo; inglês B2 (TOEFL iBT {toefl.score}); alemão A1.2, estudando para A2; espanhol A1.</Text>
          <Text style={s.additional}><Text style={s.skillLabel}>Foco profissional: </Text>Desenvolvimento de Software, Frontend/Fullstack, Engenharia de Produto e funções de software ou dados para estudantes.</Text>
        </Section>
      </Page>
    </Document>
  );
}
