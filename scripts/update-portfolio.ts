// Remplace les projets du portfolio et vide la collection "content".
// Simulation :  node --env-file=.env scripts/update-portfolio.ts
// Exécution  :  node --env-file=.env scripts/update-portfolio.ts --confirm
import { mkdirSync, writeFileSync } from "node:fs";
import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;
const dbName = process.env.MONGO_DB_NAME || "portfolio";

if (!uri) {
  console.error("MONGO_URI manquant dans l'environnement (.env)");
  process.exit(1);
}

const projects = [
  {
    title: "Indigo Production",
    description:
      "Site d'une maison de production musicale, avec un espace administrateur qui permet au client de mettre à jour son contenu.",
    image: "",
    tags: ["Next.js", "Supabase", "Vercel", "Espace admin"],
    link: "https://www.indigoprod.fr",
    github: "",
  },
  {
    title: "LineOut Records",
    description: "Site du label LineOut Records.",
    image: "",
    tags: ["Next.js"],
    link: "https://www.line-outrecords.com",
    github: "",
  },
  {
    title: "slimabida.fr : site d'artiste et chatbot IA",
    description:
      "Mon site d'artiste, avec un chatbot qui répond à partir du contenu du site (RAG). Vous pouvez l'essayer en ligne.",
    image: "/projects/project4.png",
    tags: ["Next.js", "TypeScript", "RAG", "API Claude", "Voyage AI"],
    link: "https://www.slimabida.fr",
    github: "",
  },
  {
    title: "Application de booking artistique (SaaS)",
    description:
      "En cours de développement : une application de démarchage et de prospection pour les artistes et les bookers.",
    image: "",
    tags: ["SaaS", "PostgreSQL", "Docker", "En développement"],
    link: "",
    github: "",
  },
].map((project, i) => ({ ...project, order: i + 1 }));

const confirmed = process.argv.includes("--confirm");
const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db(dbName);
  const projectsCol = db.collection("projects");
  const contentCol = db.collection("content");

  const oldProjects = await projectsCol.find().toArray();
  const content = await contentCol.find().toArray();

  console.log(`Base "${dbName}"`);
  console.log("Projets retirés :", oldProjects.map((p) => p.title).join(", "));
  console.log("Projets ajoutés :", projects.map((p) => p.title).join(", "));
  console.log("Documents de content supprimés :", content.map((d) => String(d._id)).join(", "));

  if (oldProjects.some((p) => p.title === projects[0].title)) {
    console.log("La mise à jour a déjà été faite : rien n'est modifié.");
  } else if (!confirmed) {
    console.log("Simulation : rien n'est modifié. Ajoutez --confirm pour exécuter.");
  } else {
    mkdirSync("backups", { recursive: true });
    const file = `backups/${dbName}-${Date.now()}.json`;
    writeFileSync(file, JSON.stringify({ projects: oldProjects, content }, null, 2));
    console.log("Sauvegarde :", file);

    // On ajoute avant de supprimer, pour ne jamais laisser le portfolio vide.
    await projectsCol.insertMany(projects);
    await projectsCol.deleteMany({ _id: { $in: oldProjects.map((p) => p._id) } });
    await contentCol.deleteMany({});
    console.log("Terminé.");
  }
} finally {
  await client.close();
}
