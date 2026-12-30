// Content model of the configurator landing pages (/services/3d-configurators/<slug>):
// one page per product type, nine sections, one content file per product.
//
// Rule for every author: only facts we can prove. `facts` and `caseStudy` are
// optional for that reason. Leave them out rather than invent a result, a
// percentage or a client quote; note the source in a comment next to the copy.
//
// Never copy a page and swap the product: every title, question and image is the page's
// own, and so is the demo. uniqueness.ts checks it in the tests (SEO and GEO, Tom, December 2026).

/** What goes wrong today and what the configurator does about it. */
export type Pain = { title: string; today: string; solution: string };

/** A document the configurator exports: a readable cut in 3:2 and, when there is more, the full page. */
export type ExportDoc = { name: string; src: string; alt: string; full?: string; /** Shows the whole page small in the frame instead of the cut: for a quote. */ wholePage?: boolean };

/** With an image the card takes two of the three columns. A device needs room: its photo keeps the 7:5 it was cut to. */
export type Feature = { title: string; text: string; image?: { src: string; alt: string; device?: boolean; /** A screenshot with a light edge: set in a tinted panel, so it never runs into the white card. */ framed?: boolean }; /** Exported documents in place of the image, also two columns. */ docs?: ExportDoc[] };

export type ProductPageCopy = {
  /** Hero picture and video with the texts of this language in it; without it those of the page. */
  media?: { video: string; poster: string };
  metaTitle: string;
  metaDescription: string;
  /** Name in the breadcrumb and in the structured data. */
  serviceName: string;
  /** 1. Hero */
  h1: string;
  heroSub: string;
  heroImageAlt: string;
  /** 2. Figures, only when they can be proven */
  facts?: { title: string; items: { value: string; label: string }[]; /** What each figure is based on, with a link to it. */ notes: { text: string; label: string; href: string }[] };
  /** 3. Live demo: the text says what can be changed, since a crawler cannot read the 3D */
  demo: { title: string; text: string; button: string; /** Tooltip of the button */ openLink: string };
  /** 4. Pain points of this trade */
  painTitle: string;
  pains: Pain[];
  /** 5. Features */
  featuresTitle: string;
  featuresText: string;
  features: Feature[];
  /** Under the features: we build what is not in the list as well. */
  custom: { title: string; text: string; cta: string };
  /** What the workshop receives, as wide documents. Only documents of our own demo, in the language of the page. */
  documents?: { title: string; text: string; items: ExportDoc[] };
  /** 6. Integrations and ownership */
  integrationTitle: string;
  integrationText: string;
  integrationSystems: string[];
  ownerTitle: string;
  ownerText: string;
  /**
   * 7. What the configurator brings the company, shown with the demo on this page, for as long
   * as there is no client of this trade to show. The text says it is an example of ours. No
   * figures that we cannot prove.
   */
  ownCase?: {
    title: string;
    text: string;
    before: { title: string; quote: string; rows: string[]; result: string };
    /** entered: how many of the first rows the customer filled in (default 1). */
    after: { title: string; entered?: number; rows: { name: string; value: string }[]; result: string };
    steps: { title: string; text: string; image: { src: string; alt: string } }[];
    link: string;
    href: string;
  };
  /** 7. Case, only a real one: takes the place of ownCase. */
  caseStudy?: { title: string; text: string; quote?: { text: string; author: string; role: string }; link: string; href: string };
  /** 8. Questions about this product only */
  faqTitle: string;
  faq: { q: string; a: string }[];
  /** 9. Closing card */
  finalTitle: string;
  finalText: string;
  finalSecondary: string;
  /** Tile in the product grid of the general configurator page. */
  tile: { title: string; text: string };
  /** The group tile this product leaves: its present title and the text without this product. */
  leavesGroup?: { title: string; text: string };
  /** Name in the footer column. */
  footerName: string;
};

export type ProductPage = {
  slug: string;
  /**
   * Set to true once Tom has approved the copy. Until then the page exists on
   * staging only: on production it answers 404 and stays out of every list.
   */
  approved: boolean;
  /** Planned date (YYYY-MM-DD) of an approved page: live from the first deploy on or after that day. */
  liveFrom?: string;
  media: { video: string; poster: string };
  /**
   * Live configurator, opened in its own tab. Demos live in
   * semanu-ops/www/<folder> (built there with a domain lock and shared files with
   * a hash) and the web server passes them through on acc and live. Never put a
   * local build without a lock here. Without a demo the section and its button stay away.
   * `[locale]` in the address stands for the language of the page (a demo of this site itself).
   */
  demo?: { src: string; posters: { wide: string; phone: string } };
  /** A language is published once its copy is here. */
  copy: Partial<Record<string, ProductPageCopy>>;
};
