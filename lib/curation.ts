import type { ProjectItem } from "@/data/types";

const selectedOrder = [
  "seville-artik-asti-fashion-cgi",
  "axiom-brand-film",
  "iceman-teaser-drake-concept-work",
  "gridos-platform-film",
  "prism-energy-ident",
  "helio-product-loop",
  "vanta-cgi-opener",
  "aurora-launch-system",
];

const homeOrder = [
  "gorilla-glue-lil-nakur-waka-flocka-flame-mas",
  "seville-artik-asti-fashion-cgi",
  "juicy-couture-racer-worldwide",
  "axiom-brand-film",
  "aarne-villian-pretendent-na-ubiystvo",
  "prism-energy-ident",
];

function projectsInOrder(projects: ProjectItem[], slugs: string[]) {
  return slugs.flatMap((slug) => {
    const project = projects.find((item) => item.slug === slug);
    return project ? [project] : [];
  });
}

export function getHomeFeaturedProjects(projects: ProjectItem[]) {
  return projectsInOrder(projects, homeOrder);
}

export function curateProjects(projects: ProjectItem[]) {
  return [
    ...projectsInOrder(projects, selectedOrder),
    ...projects.filter((item) => !selectedOrder.includes(item.slug)),
  ];
}
