import { typeset } from "@/lib/typography";

export const oMne = typeset({
  meta: {
    title: "O mně | Tomáš Vlasák, vývojář webů z Čelákovic",
    description:
      "Student střední průmyslové školy na Proseku, vývojář webů z Čelákovic. Odborná praxe, týmový projekt.",
  },
  heading: "O mně",
  paragraphs: [
    "Jsem Tomáš Vlasák, student střední průmyslové školy na Proseku. Pocházím z Čelákovic.",
    "Programování mě baví hlavně tam, kde pomáhá lidem v běžné práci.",
  ],
  // TODO(owner): photo. While null, the page shows no picture at all.
  photo: null as null | { src: string; width: number; height: number; alt: string },
});
