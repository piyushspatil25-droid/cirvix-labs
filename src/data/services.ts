export type ServiceDiagramKey =
  | "pcb"
  | "embedded"
  | "prototyping"
  | "manufacturing"
  | "electronics"
  | "validation";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  featuredOnHome: boolean;
  diagram: ServiceDiagramKey;
  homeSummary: string;
  overview: string;
  capabilities: string[];
  technicalScope: string[];
  deliverables: string[];
  developmentProcess: string[];
  relatedTechnologies: string[];
}

/**
 * Data-driven services catalog.
 * To add a new service, append an entry to this array; the Services page,
 * navigation index, contact form dropdown, and footer update automatically.
 */
export const servicesData: ServiceItem[] = [
  {
    id: "pcb-design-development",
    number: "01",
    title: "PCB Design & Development",
    shortTitle: "PCB Design",
    featuredOnHome: true,
    diagram: "pcb",
    homeSummary:
      "Schematic design, multilayer PCB layout, component selection, routing, design validation and PCB development.",
    overview:
      "We engineer production-ready printed circuit boards built around signal integrity, thermal management, EMI/EMC awareness, and manufacturability. Every schematic and multilayer layout is structured for clean bring-up and reliable fabrication.",
    capabilities: [
      "System-level schematic capture and hierarchical architecture",
      "Multilayer rigid, flex, and rigid-flex PCB layout",
      "High-speed impedance-controlled and differential pair routing",
      "Mixed-signal, power distribution, and analog front-end layout",
      "Component selection, lifecycle verification, and BOM optimization",
      "DFM, DFA, and DFT review prior to fabrication release",
    ],
    technicalScope: [
      "2-layer to high-density multilayer stack-ups (HDI, blind/buried vias)",
      "DDR, USB, Ethernet, CAN, RS-485, MIPI, and RF trace routing",
      "Power electronics clearance, creepage, and thermal copper pours",
      "Library management with verified IPC-7351 footprints and 3D STEP models",
    ],
    deliverables: [
      "Native schematic and PCB layout design files",
      "Gerber X2 / ODB++ fabrication packages and drill drawings",
      "Structured BOM with MPNs, alternates, and assembly drawings",
      "Pick-and-place centroid files and 3D STEP board assembly",
    ],
    developmentProcess: [
      "Electrical specification and component architecture review",
      "Schematic capture, ERC, and peer design review",
      "Stack-up definition, placement, and constrained PCB routing",
      "DRC verification, DFM audit, and manufacturing output release",
    ],
    relatedTechnologies: [
      "Altium Designer",
      "KiCad",
      "IPC-2221 / IPC-7351",
      "Impedance Control",
      "Mixed-Signal Design",
      "3D ECAD-MCAD",
    ],
  },
  {
    id: "embedded-systems-development",
    number: "02",
    title: "Embedded Systems Development",
    shortTitle: "Embedded Systems",
    featuredOnHome: true,
    diagram: "embedded",
    homeSummary:
      "Microcontroller-based systems, firmware development, hardware integration and embedded electronics.",
    overview:
      "We architect embedded hardware and low-level firmware that bridges silicon and physical systems cleanly. From bare-metal real-time control to RTOS-based connected devices, our embedded stack is engineered for determinism, stability, and maintainability.",
    capabilities: [
      "Microcontroller and SoC architecture selection and bring-up",
      "Bare-metal and RTOS firmware architecture (C / C++)",
      "Peripheral driver development (SPI, I2C, UART, CAN, ADC/DAC, PWM)",
      "Low-power sleep budgeting and battery-operated firmware design",
      "Bootloaders, OTA update mechanisms, and diagnostics interfaces",
      "Sensor fusion, closed-loop control, and industrial communications",
    ],
    technicalScope: [
      "ARM Cortex-M (STM32, nRF52/53, NXP), ESP32, RP2040, TI C2000 & MSP families",
      "FreeRTOS / Zephyr RTOS task scheduling and IPC design",
      "Wired & wireless protocols: CAN/CAN-FD, Modbus, BLE, Wi-Fi, LoRa, Sub-GHz",
      "Hardware abstraction layers designed for long-term code portability",
    ],
    deliverables: [
      "Clean, version-controlled C/C++ firmware repository and build scripts",
      "Board Support Package (BSP) and hardware bring-up test suite",
      "Communication protocol specification and memory map documentation",
      "Flashing procedures and production firmware binaries",
    ],
    developmentProcess: [
      "Firmware architecture, pin-muxing, and memory budget planning",
      "Hardware bring-up and peripheral driver verification",
      "Application logic, state machines, and communications integration",
      "Stress testing, power profiling, and release packaging",
    ],
    relatedTechnologies: [
      "STM32 / ARM Cortex-M",
      "ESP32",
      "FreeRTOS",
      "Zephyr RTOS",
      "Embedded C / C++",
      "CAN-FD / Modbus / BLE",
    ],
  },
  {
    id: "hardware-prototyping",
    number: "03",
    title: "Hardware Prototyping",
    shortTitle: "Hardware Prototyping",
    featuredOnHome: true,
    diagram: "prototyping",
    homeSummary:
      "Proof of concept development, functional prototypes, electronics integration, testing and validation.",
    overview:
      "Turning a technical concept into working physical hardware requires disciplined iteration. We build proof-of-concept rigs, integrated EVT/DVT prototypes, and enclosed functional hardware so you can validate performance early and de-risk production.",
    capabilities: [
      "Rapid proof-of-concept (PoC) electronics builds and feasibility validation",
      "Functional engineering prototype (EVT / DVT) assembly and integration",
      "Electromechanical enclosure integration and wiring harness definition",
      "Initial board bring-up, debugging, and rework validation",
      "Iterative design refinement based on bench and field measurements",
    ],
    technicalScope: [
      "Bench-level subsystem evaluation and custom test carriers",
      "CNC, 3D-printed, and sheet-metal prototype enclosure fit-checks",
      "Sensor, actuator, display, and power-pack system integration",
      "Thermal, mechanical clearance, and serviceability assessments",
    ],
    deliverables: [
      "Assembled and verified functional hardware prototype units",
      "Bring-up checklist, bench test observations, and issue log",
      "Design revision recommendations for next-stage hardware",
      "Integration documentation and interconnect diagrams",
    ],
    developmentProcess: [
      "Subsystem feasibility and risk-reduction proof of concept",
      "Prototype PCB fabrication, PCBA assembly, and mechanical fit-up",
      "Power-on bring-up, firmware flashing, and subsystem checkout",
      "Integrated functional testing and revision planning",
    ],
    relatedTechnologies: [
      "EVT / DVT Builds",
      "Board Bring-Up",
      "Enclosure Integration",
      "Harness Design",
      "Rapid Iteration",
    ],
  },
  {
    id: "manufacturing-support",
    number: "04",
    title: "Manufacturing Support",
    shortTitle: "Manufacturing Support",
    featuredOnHome: true,
    diagram: "manufacturing",
    homeSummary:
      "PCB fabrication coordination, component sourcing, assembly support and manufacturing readiness.",
    overview:
      "Great designs only succeed when they manufacture cleanly at repeatable yield. We bridge engineering and the factory floor—preparing complete manufacturing documentation, vetting component supply chains, coordinating fabrication and PCBA, and resolving production queries.",
    capabilities: [
      "Design for Manufacturing (DFM) and Design for Assembly (DFA) audits",
      "BOM scrubbing, alternate part qualification, and lifecycle checks",
      "PCB fabrication and turnkey PCBA vendor coordination",
      "Panelization, stencil, and assembly documentation preparation",
      "First-article inspection (FAI) and pilot-run engineering support",
    ],
    technicalScope: [
      "Prototype batch, low-volume pilot runs, and production handoff packages",
      "Component sourcing risk mitigation for long-lead or NRND parts",
      "Production programming and functional test fixture guidance",
      "Engineering Change Order (ECO) tracking across board revisions",
    ],
    deliverables: [
      "Factory-ready fabrication and assembly release package",
      "Approved Vendor List (AVL) and verified alternate BOM",
      "First-article review report and assembly clarifications log",
      "Production test and programming procedure documentation",
    ],
    developmentProcess: [
      "Pre-release DFM/DFA review and BOM supply-chain verification",
      "Fabrication and assembly data handoff with vendor EQ resolution",
      "First-article inspection and pilot batch verification",
      "Production documentation freeze and scaling support",
    ],
    relatedTechnologies: [
      "DFM / DFA",
      "PCBA Coordination",
      "BOM Scrubbing",
      "First-Article Inspection",
      "ECO Management",
    ],
  },
  {
    id: "electronics-engineering",
    number: "05",
    title: "Electronics Engineering",
    shortTitle: "Electronics Engineering",
    featuredOnHome: false,
    diagram: "electronics",
    homeSummary:
      "End-to-end analog, digital, and power circuit architecture engineered from first principles.",
    overview:
      "We solve foundational circuit engineering challenges across power conversion, precision analog sensing, motor control, and ruggedized industrial interfaces. Every circuit is backed by worst-case analysis, component derating, and protection design.",
    capabilities: [
      "Analog front-end (AFE) conditioning for low-level sensors and transducers",
      "DC-DC switching, LDO, battery charging, and power-path management",
      "Motor drive stages, gate drivers, and high-current switching circuits",
      "ESD, surge, reverse-polarity, and over-current protection design",
      "Circuit simulation, tolerance stack-up, and thermal derating analysis",
    ],
    technicalScope: [
      "Low-noise instrumentation amplifiers and high-resolution ADC interfaces",
      "Isolated power and signal interfaces for industrial environments",
      "EMI filtering and EMC-conscious circuit topology selection",
      "SPICE simulation and worst-case component stress calculations",
    ],
    deliverables: [
      "Hardware architecture specification and block diagrams",
      "Circuit simulation models and component derating sheets",
      "Reviewed schematic designs with protection and test points",
      "Power budget and thermal dissipation estimates",
    ],
    developmentProcess: [
      "System requirements decomposition and architecture trade-offs",
      "Circuit topology selection and SPICE verification",
      "Component selection, derating, and protection design",
      "Design review and integration into schematic capture",
    ],
    relatedTechnologies: [
      "Analog Front-Ends",
      "Power Electronics",
      "SPICE Simulation",
      "EMC / ESD Protection",
      "Galvanic Isolation",
    ],
  },
  {
    id: "hardware-testing-validation",
    number: "06",
    title: "Hardware Testing & Validation",
    shortTitle: "Testing & Validation",
    featuredOnHome: false,
    diagram: "validation",
    homeSummary:
      "Structured bench characterization, debugging, reliability checks, and pre-compliance verification.",
    overview:
      "Reliable products are verified under real electrical, thermal, and operational stress before they ship. We design structured test plans, instrument prototype hardware, characterize signal and power integrity, and isolate root causes quickly.",
    capabilities: [
      "Structured Design Verification Testing (DVT) plans and execution",
      "Power rail ripple, load-transient, and efficiency characterization",
      "Signal integrity probing, bus decoding, and timing verification",
      "Thermal profiling under sustained worst-case operating loads",
      "Fault injection, boundary condition testing, and root-cause failure analysis",
      "Pre-compliance EMC/EMI readiness review and debugging",
    ],
    technicalScope: [
      "Oscilloscope, logic analyzer, spectrum analyzer, and thermal imaging verification",
      "Automated or semi-automated bench test fixtures and test scripts",
      "Long-duration soak testing and brownout / power-cycling resilience",
      "Detailed compliance preparation checklists",
    ],
    deliverables: [
      "Hardware Verification Test (HVT/DVT) plan and test matrix",
      "Captured waveform plots, thermal profiles, and measurement logs",
      "Defect tracking report with root-cause and corrective actions",
      "Sign-off summary for engineering or pilot release",
    ],
    developmentProcess: [
      "Test matrix definition mapped directly to product requirements",
      "Bench setup, instrumentation, and baseline measurement capture",
      "Boundary, stress, and long-duration verification runs",
      "Analysis, corrective action verification, and final test report",
    ],
    relatedTechnologies: [
      "Signal Integrity",
      "Power Integrity",
      "Thermal Profiling",
      "DVT Planning",
      "Pre-Compliance EMC",
    ],
  },
];
