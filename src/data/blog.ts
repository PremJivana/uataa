// Catégories et liste des articles du blog « Pour aller plus loin ».
// Les articles gardent une adresse courte (/blog/nom-de-l-article/), sans la catégorie :
// on peut ainsi changer un article de catégorie sans casser son lien.
// Une page par catégorie sera créée quand chacune aura 2 ou 3 articles.
export const categories = {
  decouvrir: 'Découvrir le yoga',
  kundalini: 'Le Kundalini Yoga',
  meditation: 'Méditation et souffle',
} as const;

export type Categorie = keyof typeof categories;

export const articles: {
  slug: string;
  titre: string;
  resume: string;
  categorie: Categorie;
  date: string;
}[] = [
  {
    slug: 'quel-yoga-choisir',
    titre: 'Quel yoga est fait pour vous ?',
    resume: 'Kundalini, Hatha, Vinyasa, Ashtanga ou Yin : les différences, et pour qui est chacun.',
    categorie: 'decouvrir',
    date: '2026-11-26',
  },
];
