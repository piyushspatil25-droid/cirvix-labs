export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  enquiryOption: string;
  overview: string;
  capabilities: string[];
  deliverables: string[];
  scopeNote?: string;
}

/**
 * Six core Cirvix Labs engineering & manufacturing solution categories.
 * Strictly aligned with verified capabilities — no invented lab certifications,
 * high-speed interface claims, or unverified facility claims.
 */
export const servicesData: ServiceItem[] = [
  {
    id: "pcb-design-engineering",
    number: "01",
    title: "PCB Design & Engineering",
    shortTitle: "PCB Design & Engineering",
    enquiryOption: "PCB Design",
    overview:
      "Application-specific electronic hardware engineering from schematic architecture through multilayer PCB layout, component engineering, and fabrication-ready documentation.",
    capabilities: [
      "Schematic design and electrical architecture",
      "PCB layout and multilayer PCB design",
      "Component selection and BOM engineering",
      "Power electronics and mixed-signal layout",
      "Hardware design reviews and ERC/DRC checks",
      "Design for Manufacturability (DFM) support",
      "Complete fabrication and assembly documentation",
    ],
    deliverables: [
      "Native schematic and PCB layout design files",
      "Gerber / ODB++ fabrication outputs and drill files",
      "Structured Bill of Materials (BOM) and assembly drawings",
      "Pick-and-place centroid data and 3D board models",
    ],
  },
  {
    id: "embedded-systems-development",
    number: "02",
    title: "Embedded Systems Development",
    shortTitle: "Embedded Systems",
    enquiryOption: "Embedded Systems",
    overview:
      "Embedded hardware and software engineering built for dependable operation—spanning microcontroller platforms, device drivers, communication interfaces, and full board bring-up.",
    capabilities: [
      "Microcontroller-based hardware and firmware development",
      "MCU and SoC platform architecture",
      "Embedded firmware development (bare-metal and RTOS)",
      "Low-level peripheral and device drivers",
      "Embedded Linux development where applicable",
      "Wired and wireless communication interfaces",
      "Hardware-software integration, debugging, and system bring-up",
    ],
    deliverables: [
      "Version-controlled firmware source repository",
      "Board Support Package (BSP) and hardware bring-up utilities",
      "Interface and protocol integration documentation",
      "Production programming binaries and flashing guide",
    ],
  },
  {
    id: "electronics-control-systems",
    number: "03",
    title: "Electronics & Control Systems",
    shortTitle: "Electronics & Control Systems",
    enquiryOption: "Electronics & Control Systems",
    overview:
      "Custom industrial and application-specific control electronics designed for stable sensing, actuation, isolation, and power management in real operating environments.",
    capabilities: [
      "Industrial controller board development",
      "Analog and digital sensor interfaces",
      "Isolated I/O and protected industrial front-ends",
      "Industrial communication interfaces",
      "Data acquisition electronics",
      "Motor and actuator control electronics",
      "Power management and custom electronic circuits",
    ],
    deliverables: [
      "System block diagrams and electrical specifications",
      "Circuit design, protection architecture, and schematic review",
      "Integrated controller PCB and interface test plans",
      "Interconnect and wiring documentation",
    ],
  },
  {
    id: "product-development-integration",
    number: "04",
    title: "Product Development & Integration",
    shortTitle: "Product Development",
    enquiryOption: "Product Development",
    overview:
      "End-to-end engineering coordination uniting electronics architecture, embedded firmware, enclosure fitment, and technical documentation into a cohesive physical product.",
    capabilities: [
      "Technical requirements analysis and feasibility scoping",
      "System architecture and hardware architecture definition",
      "Electronics and embedded firmware integration",
      "Functional prototype development and iteration",
      "Mechanical and electrical (ECAD–MCAD) integration",
      "Structured engineering documentation and revision control",
    ],
    deliverables: [
      "Product requirements and system architecture specification",
      "Integrated hardware-firmware prototype builds",
      "Enclosure clearance and electromechanical integration package",
      "Engineering handover documentation",
    ],
  },
  {
    id: "prototyping-testing-validation",
    number: "05",
    title: "Prototyping, Testing & Validation",
    shortTitle: "Prototyping & Testing",
    enquiryOption: "Prototyping & Testing",
    overview:
      "Disciplined prototype bring-up, electrical characterization, debugging, and functional design verification to catch issues early and validate hardware performance before production.",
    capabilities: [
      "Functional prototype development and assembly bring-up",
      "Power-on sequencing and subsystem functional testing",
      "Electrical measurements and waveform verification",
      "Root-cause hardware debugging and rework validation",
      "Thermal checks where equipment and capability are available",
      "Design verification testing and structured test documentation",
    ],
    deliverables: [
      "Assembled and verified engineering prototype units",
      "Bring-up checklist and electrical measurement logs",
      "Design verification findings and revision recommendations",
      "Structured test documentation",
    ],
    scopeNote:
      "Testing covers engineering bench verification and functional validation. Accredited regulatory or certified compliance lab testing is coordinated separately when required.",
  },
  {
    id: "manufacturing-solutions",
    number: "06",
    title: "Manufacturing Solutions",
    shortTitle: "Manufacturing Solutions",
    enquiryOption: "Manufacturing Solutions",
    overview:
      "Practical transition from engineering prototype to buildable hardware—covering BOM management, sourcing coordination, assembly support, inspection, and production handover.",
    capabilities: [
      "PCB fabrication coordination and DFM file preparation",
      "Component sourcing and BOM management",
      "SMT and through-hole assembly support",
      "PCBA inspection and assembly verification",
      "Enclosure integration support",
      "Low-volume production and structured production handover",
    ],
    deliverables: [
      "Manufacturing-ready Gerber, BOM, and assembly release package",
      "BOM verification and sourcing readiness review",
      "Assembled pilot / low-volume boards per confirmed scope",
      "Production handover and assembly documentation",
    ],
    scopeNote:
      "Exact fabrication, SMT/through-hole assembly, inspection, and low-volume execution scope is confirmed per project based on current operational capabilities and technical requirements.",
  },
];
