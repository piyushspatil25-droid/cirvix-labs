export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  details: string[];
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    phase: "DISCOVER",
    title: "Discover",
    description:
      "Understand the idea, requirements and technical challenges.",
    details: [
      "Requirements & constraints analysis",
      "Feasibility & architecture scoping",
      "Risk & component availability review",
    ],
  },
  {
    number: "02",
    phase: "DESIGN",
    title: "Design",
    description:
      "Develop schematics, PCB layouts, architecture and engineering solutions.",
    details: [
      "Schematic capture & circuit simulation",
      "Multilayer PCB layout & signal integrity",
      "Embedded system & firmware architecture",
    ],
  },
  {
    number: "03",
    phase: "PROTOTYPE",
    title: "Prototype",
    description:
      "Build, integrate, test and validate hardware.",
    details: [
      "Fabrication, PCBA & board bring-up",
      "Firmware integration & bench testing",
      "Thermal, functional & iterative validation",
    ],
  },
  {
    number: "04",
    phase: "REALISE",
    title: "Realise",
    description:
      "Support manufacturing readiness and product development.",
    details: [
      "DFM / DFA optimization & BOM hardening",
      "Fabrication & assembly coordination",
      "Pilot run support & production handoff",
    ],
  },
];
