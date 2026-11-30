export type ProjectCategory =
  | "PCB Design"
  | "Embedded Systems"
  | "Hardware Prototyping"
  | "Power Electronics";

export interface ProjectEntry {
  slug: string;
  isPlaceholder: boolean;
  title: string;
  category: ProjectCategory;
  industry: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  year: string;
  statusNote: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
}

/**
 * ============================================================================
 * PROJECT PORTFOLIO DATA — REPLACE WITH REAL PROJECTS BEFORE LAUNCH
 * ============================================================================
 * How to replace these placeholder entries:
 * 1. Delete or overwrite the placeholder items below with genuine, client-approved
 *    or internal Cirvix Labs hardware projects.
 * 2. Set `isPlaceholder: false` on every genuine published project.
 * 3. Place real hardware photos in `/public/images/projects/<slug>.jpg` and
 *    update the `image` and `imageAlt` fields.
 * 4. To display the built-in empty state while preparing real case studies,
 *    set `projectsData = []`.
 * ============================================================================
 */
export const projectsData: ProjectEntry[] = [
  {
    slug: "placeholder-industrial-edge-controller",
    isPlaceholder: true,
    title: "Project Title 01 — Placeholder (Industrial Edge Controller)",
    category: "PCB Design",
    industry: "Industrial Automation",
    shortDescription:
      "[PLACEHOLDER ENTRY] Example template showing how a multilayer industrial controller PCB and embedded architecture case study will be presented.",
    image: "/images/project-controller.jpg",
    imageAlt:
      "Placeholder dark studio image of an industrial multilayer embedded controller PCB",
    technologies: [
      "Multilayer PCB",
      "ARM Cortex-M",
      "Isolated CAN-FD",
      "DFM Ready",
    ],
    year: "[TO BE CONFIRMED]",
    statusNote: "Placeholder Case Study — Replace With Verified Project",
    challenge:
      "[PLACEHOLDER] Replace this section with the actual engineering requirements, environmental constraints, and technical bottlenecks solved for this project. Do not publish placeholder text live.",
    approach:
      "[PLACEHOLDER] Document the hardware architecture decisions, schematic design, multilayer stack-up strategy, firmware bring-up, and bench validation methodology used by Cirvix Labs.",
    outcome:
      "[PLACEHOLDER] Summarize verified deliverables, prototype milestones, or manufacturing readiness achieved—using only factual, client-approved outcomes.",
    deliverables: [
      "[PLACEHOLDER] Schematic & Multilayer PCB Design Files",
      "[PLACEHOLDER] Functional EVT Prototype Hardware",
      "[PLACEHOLDER] Board Support Package & Bring-Up Verification",
      "[PLACEHOLDER] Manufacturing & Assembly Release Package",
    ],
  },
  {
    slug: "placeholder-wireless-telemetry-node",
    isPlaceholder: true,
    title: "Project Title 02 — Placeholder (Low-Power Telemetry Hardware)",
    category: "Embedded Systems",
    industry: "IoT & Connected Devices",
    shortDescription:
      "[PLACEHOLDER ENTRY] Example template demonstrating a compact wireless telemetry node with embedded firmware and enclosure integration.",
    image: "/images/project-telemetry.jpg",
    imageAlt:
      "Placeholder dark studio image of a ruggedized wireless telemetry PCB prototype",
    technologies: [
      "Low-Power Embedded",
      "RF Layout",
      "RTOS Firmware",
      "Sensor Integration",
    ],
    year: "[TO BE CONFIRMED]",
    statusNote: "Placeholder Case Study — Replace With Verified Project",
    challenge:
      "[PLACEHOLDER] Describe the power budget, wireless range, mechanical footprint, or sensor accuracy challenge addressed in the actual engagement.",
    approach:
      "[PLACEHOLDER] Outline the microcontroller selection, RF trace routing, power-path architecture, sleep-state firmware design, and iterative prototype testing.",
    outcome:
      "[PLACEHOLDER] Record verified hardware performance observations, delivery milestones, and transition readiness for pilot manufacturing.",
    deliverables: [
      "[PLACEHOLDER] Compact RF-Conscious PCB Layout",
      "[PLACEHOLDER] Low-Power Embedded Firmware",
      "[PLACEHOLDER] Bench Characterization & Power Profile Report",
    ],
  },
  {
    slug: "placeholder-precision-motor-power-stage",
    isPlaceholder: true,
    title: "Project Title 03 — Placeholder (Compact Motor & Power Stage)",
    category: "Hardware Prototyping",
    industry: "Robotics & Autonomous Systems",
    shortDescription:
      "[PLACEHOLDER ENTRY] Example template demonstrating a high-density power electronics and functional hardware prototyping case study.",
    image: "/images/project-power.jpg",
    imageAlt:
      "Placeholder dark studio image of a compact motor drive and power stage PCB",
    technologies: [
      "Power Electronics",
      "Heavy Copper PCB",
      "Thermal Design",
      "Bench Validation",
    ],
    year: "[TO BE CONFIRMED]",
    statusNote: "Placeholder Case Study — Replace With Verified Project",
    challenge:
      "[PLACEHOLDER] Detail the real-world current, thermal dissipation, switching noise, and form-factor constraints of the hardware platform.",
    approach:
      "[PLACEHOLDER] Explain the power-stage topology, heavy-copper layout rules, protection circuitry, and thermal/load validation performed on the prototype.",
    outcome:
      "[PLACEHOLDER] Highlight factual validation milestones and readiness for integration into the target robotic or electromechanical system.",
    deliverables: [
      "[PLACEHOLDER] Power Stage & Gate Driver Hardware",
      "[PLACEHOLDER] Thermal & Load-Transient Validation Data",
      "[PLACEHOLDER] Assembly & Pilot Production Documentation",
    ],
  },
];

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "PCB Design",
  "Embedded Systems",
  "Hardware Prototyping",
  "Power Electronics",
];
