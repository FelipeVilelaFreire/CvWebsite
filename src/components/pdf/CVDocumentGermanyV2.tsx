"use client";
import React from "react";
import {
  Document, Page, Text, View, Image, Link, StyleSheet,
} from "@react-pdf/renderer";
import { personal, toefl } from "@/data/personal";

const C = {
  ink: "#111827",
  text: "#27272a",
  muted: "#52525b",
  line: "#a1a1aa",
  soft: "#f4f4f5",
  navy: "#1f2937",
};

const s = StyleSheet.create({
  page: {
    paddingHorizontal: 33,
    paddingTop: 25,
    paddingBottom: 20,
    fontFamily: "Helvetica",
    color: C.text,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderTopWidth: 3,
    borderTopColor: C.navy,
    borderBottomWidth: 0.8,
    borderBottomColor: C.line,
    paddingTop: 9,
    paddingBottom: 10,
    marginBottom: 10,
  },
  photo: {
    width: 64,
    height: 64,
    borderRadius: 4,
    marginRight: 16,
    objectFit: "cover",
  },
  hNameBlock: {
    flex: 1,
  },
  name: {
    fontSize: 19.8,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.3,
    color: C.ink,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  role: {
    fontSize: 9.8,
    color: C.navy,
    textTransform: "uppercase",
    letterSpacing: 0.9,
    marginBottom: 6,
  },
  hContact: {
    marginTop: 1,
  },
  contactLine: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 2,
  },
  contact: {
    fontSize: 7.4,
    color: C.muted,
    lineHeight: 1.25,
    marginRight: 8,
    marginBottom: 2,
  },
  contactLink: {
    fontSize: 7.4,
    color: C.muted,
    lineHeight: 1.25,
    marginRight: 8,
    marginBottom: 2,
    textDecoration: "none",
  },
  section: {
    marginBottom: 6.8,
  },
  sectionHead: {
    borderBottomWidth: 0.7,
    borderBottomColor: C.line,
    paddingBottom: 2,
    marginBottom: 4.2,
  },
  sectionTitle: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1.3,
    color: C.ink,
    textAlign: "left",
    textTransform: "uppercase",
  },
  summaryText: {
    fontSize: 9,
    lineHeight: 1.33,
    color: C.text,
  },
  row: {
    marginBottom: 5.3,
  },
  itemHead: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 1.5,
  },
  itemTitle: {
    fontSize: 9.7,
    fontFamily: "Helvetica-Bold",
    color: C.ink,
  },
  itemMeta: {
    fontSize: 8,
    color: C.ink,
    marginLeft: 4,
  },
  itemSub: {
    fontSize: 8.4,
    color: C.muted,
    marginBottom: 2,
  },
  bullet: {
    flexDirection: "row",
    marginBottom: 1.35,
  },
  bulletMark: {
    width: 8,
    fontSize: 8.15,
    color: C.ink,
  },
  bulletText: {
    flex: 1,
    fontSize: 8.05,
    lineHeight: 1.28,
    color: C.text,
  },
  compactBullets: {
    marginTop: 4,
  },
  skillLine: {
    fontSize: 8.15,
    lineHeight: 1.32,
    marginBottom: 1.7,
    color: C.text,
  },
  skillLabel: {
    fontFamily: "Helvetica-Bold",
    color: C.ink,
  },
  project: {
    marginBottom: 4.3,
  },
  projectHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 1.2,
  },
  projectName: {
    fontSize: 9.3,
    fontFamily: "Helvetica-Bold",
    color: C.ink,
  },
  languageLine: {
    fontSize: 8.2,
    color: C.text,
    lineHeight: 1.35,
  },
});

function Bullet({ children }: { children: string }) {
  return (
    <View style={s.bullet}>
      <Text style={s.bulletMark}>-</Text>
      <Text style={s.bulletText}>{children}</Text>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section}>
      <View style={s.sectionHead}>
        <Text style={s.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function SkillLine({ label, value }: { label: string; value: string }) {
  return (
    <Text style={s.skillLine}>
      <Text style={s.skillLabel}>{label}: </Text>
      {value}
    </Text>
  );
}

interface Props {
  photoUrl: string;
}

export default function CVDocumentGermanyV2({ photoUrl }: Props) {
  return (
    <Document>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <Image src={photoUrl} style={s.photo} />
          <View style={s.hNameBlock}>
            <Text style={s.name}>Felipe Vilela Freire</Text>
            <Text style={s.role}>Software Developer | Information Systems Student</Text>
            <View style={s.hContact}>
              <View style={s.contactLine}>
                <Text style={s.contact}>Karlsruhe, Germany</Text>
                <Text style={s.contact}>{personal.email}</Text>
                <Text style={s.contact}>EU citizen</Text>
              </View>
              <View style={s.contactLine}>
                <Link src={personal.linkedin} style={s.contactLink}>LinkedIn: linkedin.com/in/felipevilelafreire786721336</Link>
                <Link src={personal.github} style={s.contactLink}>GitHub: github.com/FelipeVilelaFreire</Link>
                <Link src="https://felipefreire-cv.vercel.app/" style={s.contactLink}>CV Web: felipefreire-cv.vercel.app</Link>
              </View>
            </View>
          </View>
        </View>

        <Section title="Professional Summary">
          <Text style={s.summaryText}>
            Product-minded Software Developer and Information Systems student based in Karlsruhe, building complete
            software flows across web, mobile, admin, backend and data. Professional experience with React, TypeScript,
            internal APIs and Python data-processing scripts, plus advanced personal products using Next.js, React Native,
            Django/DRF, PostgreSQL/PostGIS and shared TypeScript application logic.
          </Text>
          <View style={s.compactBullets}>
            <Bullet>Works from backend contracts to API clients, typed UI flows, hooks, mappers, dashboards and operational tooling.</Bullet>
            <Bullet>Main strength: connecting real product requirements, users, data and engineering layers into maintainable software.</Bullet>
          </View>
        </Section>

        <Section title="Technical Skills">
          <SkillLine label="Frontend" value="React, TypeScript, Next.js, React Native, Vite" />
          <SkillLine label="Product surfaces" value="Web apps, mobile apps, admin dashboards, client portals and internal tools" />
          <SkillLine label="Backend and APIs" value="Python, Django, Django REST Framework, FastAPI, REST APIs" />
          <SkillLine label="Data" value="PostgreSQL, PostGIS, Supabase, data extraction and processing scripts" />
          <SkillLine label="AI coding" value="Codex, Claude Code, Antigravity" />
          <SkillLine label="Tools and platforms" value="Git, GitHub, Docker, AWS S3, Vercel, Render, Figma" />
        </Section>

        <Section title="Professional Experience">
          <View style={s.row}>
            <View style={s.itemHead}>
              <Text style={s.itemTitle}>Prognum - Frontend Developer Intern</Text>
              <Text style={s.itemMeta}>| Aug 2025 - Aug 2026</Text>
            </View>
            <Text style={s.itemSub}>Enterprise financial software</Text>
            <Bullet>Developed frontend features with React and TypeScript for internal financial software interfaces.</Bullet>
            <Bullet>Consumed internal APIs and supported UI flows connected to operational business data.</Bullet>
            <Bullet>Created Python scripts for data extraction and processing tasks used in internal workflows.</Bullet>
            <Bullet>Worked in a professional software environment with requirements, internal users, and production-oriented delivery constraints.</Bullet>
            <Bullet>Balanced frontend implementation with API behavior, data-processing needs, and maintainable user-facing flows.</Bullet>
          </View>
        </Section>

        <Section title="Education">
          <View style={s.row}>
            <View style={s.itemHead}>
              <Text style={s.itemTitle}>Hochschule Karlsruhe (HKA)</Text>
              <Text style={s.itemMeta}>| Sep 2026 - Present</Text>
            </View>
            <Text style={s.itemSub}>Exchange Student - Information Systems - Karlsruhe, Germany</Text>
          </View>
          <View style={s.row}>
            <View style={s.itemHead}>
              <Text style={s.itemTitle}>Universidade Federal Fluminense (UFF)</Text>
              <Text style={s.itemMeta}>| 2023 - Expected 2027</Text>
            </View>
            <Text style={s.itemSub}>B.Sc. Information Systems (in progress) - Brazil | UFF academic performance index (CR): 7.8/10</Text>
          </View>
        </Section>

        <Section title="Selected Projects">
          <View style={s.project}>
            <View style={s.projectHead}>
              <Text style={s.projectName}>HobbyMap - Main project, multi-surface activity platform</Text>
            </View>
            <Bullet>Built the main product foundation across Next.js web, Expo/React Native mobile, React admin and Django backend.</Bullet>
            <Bullet>Implemented activity discovery, provider management shell, provider profiles, protected routes, account/settings flows and location-aware UX.</Bullet>
            <Bullet>Designed shared-core client logic with API services, contracts, hooks, types, i18n strings, validation, mappers and reusable view models.</Bullet>
            <Bullet>Worked backend-first with Django REST, PostgreSQL/PostGIS, JWT and AWS S3 so product rules and data stay outside render-only screens.</Bullet>
            <Bullet>Product scope connects users, instructors and venues: discovery, team/agenda/profile routes, operational settings and future provider modules.</Bullet>
          </View>

          <View style={s.project}>
            <View style={s.projectHead}>
              <Text style={s.projectName}>RoyalPrime - Commerce and operations platform</Text>
            </View>
            <Bullet>Built product, catalog, checkout, subscription, order, delivery, inventory, client and admin flows for an operational commerce platform.</Bullet>
            <Bullet>Structured shared TypeScript contracts, API clients, hooks, mappers, view-models and runtime logic across web/mobile/admin surfaces.</Bullet>
            <Bullet>Applied a backend-first architecture where Django owns data, authorization and business rules while screens stay render-only.</Bullet>
          </View>

          <View style={s.project}>
            <View style={s.projectHead}>
              <Text style={s.projectName}>Syrax - B2B revenue recovery workflow platform</Text>
            </View>
            <Bullet>Built around webhook-driven lead recovery: checkout/payment events become prioritized operational queues and follow-up tasks.</Bullet>
            <Bullet>Worked with Django/DRF, PostgreSQL, dashboards, API integrations, WhatsApp/e-mail automation foundations and auditable AI-assistant concepts.</Bullet>
            <Bullet>Separated backend product truth from shared contracts, permissions, strings, mappers and view models consumed by web/admin/mobile surfaces.</Bullet>
          </View>

          <View style={s.project}>
            <View style={s.projectHead}>
              <Text style={s.projectName}>Sonho dos Pes - Offline-first retail PWA</Text>
            </View>
            <Bullet>Built a mobile-first internal sales tool with instant search, QR-code scanning, offline storage, and Google Sheets synchronization.</Bullet>
          </View>
        </Section>

        <Section title="Additional Information">
          <Text style={s.languageLine}>
            <Text style={s.skillLabel}>Languages: </Text>
            Portuguese (native); English (B2, TOEFL iBT {toefl.score}); German (A1.2, studying toward A2); Spanish (A1).
          </Text>
        </Section>
      </Page>
    </Document>
  );
}
