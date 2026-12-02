import { typeset } from "@/lib/typography";

export const home = typeset({
  meta: {
    title: "Tomáš Vlasák, Čelákovice – student a vývojář webů",
    description:
      "Osobní stránky Tomáše Vlasáka, studenta a vývojáře z Čelákovic: projekty a životopis.",
  },
  hero: {
    heading: "Tomáš Vlasák",
    tagline: "Programuji weby, které lidem ušetří práci.",
    text: "Jsem student a vývojář z Čelákovic. Zajímají mě weby a aplikace, které se dobře používají.",
    buttons: [
      { label: "Životopis", href: "/cv/" },
      { label: "Moje projekty", href: "/projekty/" },
    ],
  },
  projects: {
    heading: "Projekty",
  },
  about: {
    heading: "O mně",
    text: "Jsem student střední průmyslové školy na Proseku. Programování mě baví hlavně tam, kde pomáhá lidem v běžné práci.",
    link: { label: "Víc o mně", href: "/o-mne/" },
  },
  contact: {
    heading: "Napište mi",
    text: "Napište mi e-mail.",
  },
});
