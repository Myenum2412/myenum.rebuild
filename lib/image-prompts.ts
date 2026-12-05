/* Images for the "contrasting pairs" layout, generated with Open-Higgsfield
   (https://github.com/TechBeme/open-higgsfield). Each file goes to public/images/<slug>.webp;
   a slot shows its UI mock until the file exists (components/site/Pair.tsx).
   Rules for every prompt: MyEnum's own subjects only, no people or faces, no readable text,
   no brand logos, one look across the set. */

const LOOK =
  "Editorial product photograph, soft window daylight, deep teal-black and warm cream palette with one teal accent, " +
  "shallow depth of field, calm and uncluttered, no people, no faces, no hands, no readable text, no logos, no watermark.";

export type ImagePrompt = { slug: string; page: string; aspect: "4:5" | "1:1" | "3:4"; prompt: string };

export const IMAGE_PROMPTS: ImagePrompt[] = [
  // home
  { slug: "home-hero", page: "/", aspect: "4:5", prompt: `A software studio desk in India: an open laptop with abstract app screens, a smartphone showing a mobile app, paper wireframe sketches and a coffee cup. ${LOOK}` },
  { slug: "home-doctor-pro", page: "/", aspect: "4:5", prompt: `A small Indian clinic reception desk with a monitor showing an abstract appointment calendar, a stethoscope and a prescription pad beside the keyboard. ${LOOK}` },
  { slug: "home-software", page: "/", aspect: "4:5", prompt: `A wide monitor with abstract dashboard charts for a factory stock system, beside rolls of handloom fabric and a barcode scanner. ${LOOK}` },
  { slug: "home-apps", page: "/", aspect: "4:5", prompt: `Two smartphones on a cream surface showing abstract shopping-app screens, next to a wrapped delivery parcel and a card reader. ${LOOK}` },
  { slug: "home-questions", page: "/", aspect: "4:5", prompt: `A notebook with a hand-drawn project timeline, a smartphone and a laptop on a meeting table, ready for a first project call. ${LOOK}` },
  // services
  { slug: "services-hero", page: "/services", aspect: "4:5", prompt: `A developer's workstation: two monitors with abstract code and app layouts, a mechanical keyboard and a test phone on a stand. ${LOOK}` },
  { slug: "services-process", page: "/services", aspect: "4:5", prompt: `A planning wall of sticky notes and printed wireframes in three columns, plan, build, launch, in a bright office. ${LOOK}` },
  // about
  { slug: "about-hero", page: "/about", aspect: "4:5", prompt: `An empty modern software office in South India at morning: rows of desks with laptops, plants and a whiteboard of diagrams. ${LOOK}` },
  { slug: "about-work", page: "/about", aspect: "4:5", prompt: `A whiteboard with a sprint board of cards and arrows, markers on the ledge, a laptop on a table in front. ${LOOK}` },
  // careers
  { slug: "careers-hero", page: "/careers", aspect: "4:5", prompt: `A welcome desk for a new developer: a laptop, a notebook, a headset and a lanyard, in a bright office. ${LOOK}` },
  { slug: "careers-benefits", page: "/careers", aspect: "4:5", prompt: `A home workspace by a window: a laptop on a wooden desk, a plant and a book on programming, for hybrid work. ${LOOK}` },
  // contact
  { slug: "contact-hero", page: "/contact", aspect: "4:5", prompt: `A smartphone showing an abstract chat screen and a laptop with an open email, on a desk with a notebook, ready to reply. ${LOOK}` },
  // freshworks
  { slug: "partnership-hero", page: "/partnership", aspect: "4:5", prompt: `A customer support desk with a headset and a monitor showing an abstract ticket queue in columns. ${LOOK}` },
  { slug: "partnership-work", page: "/partnership", aspect: "4:5", prompt: `A laptop showing abstract data moving between two databases, with external drives and cables on a desk, for a data migration. ${LOOK}` },
  // the doctor pro
  { slug: "product-hero", page: "/product", aspect: "4:5", prompt: `A doctor's consulting desk in an Indian clinic: a laptop with an abstract patient record screen, a stethoscope and a blood pressure cuff. ${LOOK}` },
  { slug: "product-schedule", page: "/product", aspect: "4:5", prompt: `A tablet on a clinic counter showing an abstract monthly calendar, beside an appointment card holder. ${LOOK}` },
  // uk and germany
  { slug: "uk-hero", page: "/uk", aspect: "4:5", prompt: `Two clocks on a wall showing London and India time, above a desk with a laptop on a video call screen with no faces. ${LOOK}` },
  { slug: "germany-hero", page: "/germany", aspect: "4:5", prompt: `A precise engineering workspace: a laptop with an abstract industrial software dashboard, calipers and a technical drawing. ${LOOK}` },
];
