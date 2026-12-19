export interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
}

/**
 * Approved four-stage Cirvix Labs engineering process:
 * DESIGN -> DEVELOP -> VALIDATE -> PRODUCE
 */
export const processSteps: ProcessStep[] = [
  {
    number: "01",
    phase: "DESIGN",
    title: "Design",
    description:
      "Understand requirements and develop the electronic and system architecture.",
  },
  {
    number: "02",
    phase: "DEVELOP",
    title: "Develop",
    description: "Engineer the hardware, PCB and embedded software.",
  },
  {
    number: "03",
    phase: "VALIDATE",
    title: "Validate",
    description:
      "Test functionality, debug systems and verify engineering performance.",
  },
  {
    number: "04",
    phase: "PRODUCE",
    title: "Produce",
    description:
      "Prepare manufacturing documentation and coordinate production according to the confirmed project scope.",
  },
];
