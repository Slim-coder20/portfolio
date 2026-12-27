// Textes de la page d'accueil « prestataire ».
// Modifiez-les ici : ils ne sont pas lus depuis MongoDB.
export const HERO = {
  badge: "Développeur web indépendant",
  title: "Des outils web qui vous font",
  highlight: "gagner du temps",
  paragraph:
    "Je conçois des sites, des applications SaaS, des assistants IA et des automatisations, pour les indépendants, associations, entreprises et startups.",
};

export interface Service {
  icon: "AppWindow" | "Bot" | "Workflow";
  name: string;
  title: string;
  text: string;
  items: string[];
  example?: string;
  link?: { label: string; href: string };
}

export const SERVICES: Service[] = [
  {
    icon: "AppWindow",
    name: "Sites et applications SaaS",
    title: "De votre idée à une application en ligne",
    text: "Site vitrine, espace d'administration ou application par abonnement : je conçois une solution adaptée à votre activité.",
    items: [
      "Conception et maquettes",
      "Développement et mise en ligne",
      "Espace pour modifier vos contenus vous-même",
    ],
  },
  {
    icon: "Bot",
    name: "Intégration IA",
    title: "Un assistant qui connaît votre activité",
    text: "J'intègre à votre site ou à vos outils un assistant qui répond à partir de vos propres contenus.",
    items: [
      "Préparation de vos contenus",
      "Intégration du chatbot",
      "Tests des réponses avant la mise en ligne",
    ],
    link: {
      label: "Essayer le chatbot sur slimabida.fr",
      href: "https://www.slimabida.fr",
    },
  },
  {
    icon: "Workflow",
    name: "Automatisation",
    title: "Moins de tâches répétitives",
    text: "Je relie vos outils pour automatiser les actions que vous refaites chaque semaine, avec votre validation quand c'est nécessaire.",
    items: [
      "Repérage des tâches à automatiser",
      "Mise en place et tests",
      "Explication du fonctionnement",
    ],
    example:
      "Exemple d'usage : une demande reçue par formulaire est enregistrée, puis un brouillon de réponse vous est proposé.",
  },
];

export const STEPS = [
  { title: "Échanger", text: "Nous parlons de votre besoin." },
  { title: "Proposer", text: "Je vous présente une solution et un devis." },
  { title: "Construire", text: "J'avance par étapes, avec vos retours." },
  { title: "Livrer", text: "Je vous montre comment utiliser l'outil." },
];
