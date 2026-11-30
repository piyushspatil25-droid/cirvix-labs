export interface DifferentiatorItem {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const differentiatorsData: DifferentiatorItem[] = [
  {
    number: "01",
    title: "Engineering-First Approach",
    description:
      "Solutions developed around technical requirements and practical engineering considerations.",
    detail: "First-principles architecture, clean documentation, zero shortcuts.",
  },
  {
    number: "02",
    title: "Integrated Hardware Development",
    description:
      "Bringing electronics, embedded systems and hardware development together.",
    detail: "Cohesive schematic, PCB, firmware, and enclosure alignment.",
  },
  {
    number: "03",
    title: "Prototype-to-Production Mindset",
    description:
      "Considering manufacturability, testing and scalability throughout development.",
    detail: "DFM, supply-chain resilience, and testability baked in from day one.",
  },
  {
    number: "04",
    title: "Collaborative Innovation",
    description:
      "Working with startups, businesses, researchers and innovators.",
    detail: "Direct communication with engineers at every stage of the build.",
  },
];
