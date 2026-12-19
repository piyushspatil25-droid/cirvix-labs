export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  image: string;
  imageAlt: string;
  overview: string;
  challenges: string[];
  cirvixCapabilities: string[];
  applications: string[];
  relatedServices: Array<{ label: string; href: string }>;
  note?: string;
}

/**
 * Six focus industries served by Cirvix Labs.
 * Accurate, technically grounded copy without unverified automotive or aerospace certification claims.
 */
export const industriesData: IndustryItem[] = [
  {
    id: "industrial-automation",
    number: "01",
    title: "Industrial Automation",
    shortTag: "Controllers, isolated I/O & monitoring",
    image: "/images/industry-automation.jpg",
    imageAlt:
      "Industrial controller electronics in a matte dark anodized enclosure",
    overview:
      "Industrial equipment requires dependable control electronics capable of operating reliably amid electrical noise, continuous duty cycles, and varied field wiring conditions.",
    challenges: [
      "Protecting sensitive digital logic from electrical transients, surges, and ground loops",
      "Maintaining dependable field communication across noisy industrial environments",
      "Selecting long-lifecycle components suitable for multi-year industrial deployment",
    ],
    cirvixCapabilities: [
      "Custom industrial controller PCB design and power protection",
      "Isolated I/O and robust field communication interfaces",
      "Deterministic embedded firmware and hardware-software bring-up",
    ],
    applications: [
      "Machine controllers",
      "Industrial sensor interfaces",
      "Communication gateways",
      "Isolated I/O",
      "Monitoring electronics",
    ],
    relatedServices: [
      {
        label: "Electronics & Control Systems",
        href: "/services#electronics-control-systems",
      },
      {
        label: "PCB Design & Engineering",
        href: "/services#pcb-design-engineering",
      },
    ],
  },
  {
    id: "robotics-autonomous-systems",
    number: "02",
    title: "Robotics & Autonomous Systems",
    shortTag: "Actuation, sensing & power distribution",
    image: "/images/industry-robotics.jpg",
    imageAlt:
      "Precision dark robotic actuator joint with integrated control electronics",
    overview:
      "Robotic platforms integrate tight spatial envelopes, dynamic motor loads, real-time sensor feedback, and structured power distribution across moving mechanical assemblies.",
    challenges: [
      "Packaging mixed-signal control and power paths into compact footprints",
      "Managing switching noise from motor drivers alongside sensitive sensor interfaces",
      "Coordinating mechanical fitment, connectors, and embedded real-time control",
    ],
    cirvixCapabilities: [
      "Compact multilayer controller and sensor carrier PCB engineering",
      "Motor driver, actuator control, and power distribution electronics",
      "Embedded control firmware and prototype system integration",
    ],
    applications: [
      "Robot controller electronics",
      "Motor drivers",
      "Sensor interfaces",
      "Power distribution",
      "Embedded control",
    ],
    relatedServices: [
      {
        label: "Embedded Systems Development",
        href: "/services#embedded-systems-development",
      },
      {
        label: "Product Development & Integration",
        href: "/services#product-development-integration",
      },
    ],
  },
  {
    id: "energy-storage-power-electronics",
    number: "03",
    title: "Energy Storage & Power Electronics",
    shortTag: "Monitoring, battery interfaces & power control",
    image: "/images/industry-energy.jpg",
    imageAlt:
      "Power electronics hardware with copper inductors and matte-black heatsinks",
    overview:
      "Energy storage and power-conversion systems depend on accurate electrical monitoring, safe spacing, clean power routing, and resilient control electronics.",
    challenges: [
      "Managing thermal dissipation, current paths, and clearance requirements",
      "Ensuring clean analog voltage/current measurement near switching stages",
      "Integrating reliable monitoring and system communication interfaces",
    ],
    cirvixCapabilities: [
      "Power electronics and power-management PCB design",
      "Monitoring, sensing, and battery-related interface electronics",
      "Prototype bring-up, electrical measurements, and system integration",
    ],
    applications: [
      "Monitoring and control electronics",
      "Communication interfaces",
      "Battery-related monitoring interfaces",
      "Power-management electronics",
      "System integration",
    ],
    relatedServices: [
      {
        label: "PCB Design & Engineering",
        href: "/services#pcb-design-engineering",
      },
      {
        label: "Prototyping, Testing & Validation",
        href: "/services#prototyping-testing-validation",
      },
    ],
  },
  {
    id: "electric-mobility",
    number: "04",
    title: "Electric Mobility",
    shortTag: "Vehicle subsystems & motor-control electronics",
    image: "/images/industry-emobility.jpg",
    imageAlt:
      "Electric mobility power electronics board with heavy copper pathways",
    overview:
      "Electric mobility platforms rely on cohesive electronic subsystems for monitoring, motor control, and embedded communication across compact vehicle architectures.",
    challenges: [
      "Engineering reliable power and signal interfaces under variable load conditions",
      "Achieving clean mechanical and harness integration within vehicle enclosures",
      "Validating functional stability during early prototype and development stages",
    ],
    cirvixCapabilities: [
      "Custom electronic subsystems and embedded control modules",
      "Monitoring interfaces and motor-control electronics engineering",
      "Functional prototyping, bring-up, and manufacturing handover support",
    ],
    applications: [
      "Vehicle electronic subsystems",
      "Monitoring interfaces",
      "Motor-control electronics",
      "Embedded modules",
    ],
    relatedServices: [
      {
        label: "Electronics & Control Systems",
        href: "/services#electronics-control-systems",
      },
      {
        label: "Manufacturing Solutions",
        href: "/services#manufacturing-solutions",
      },
    ],
    note: "Engineering support focuses on subsystem design, embedded development, and functional prototyping. Automotive regulatory or functional-safety certifications are outside standard scope unless explicitly qualified through accredited partners.",
  },
  {
    id: "iot-connected-devices",
    number: "05",
    title: "IoT & Connected Devices",
    shortTag: "Sensor nodes, gateways & edge telemetry",
    image: "/images/industry-iot.jpg",
    imageAlt:
      "Compact wireless IoT sensor node circuit board with RF antenna trace",
    overview:
      "Connected electronic products require tight coordination between compact PCB layout, low-power embedded firmware, wireless connectivity, and manufacturable enclosure design.",
    challenges: [
      "Balancing power consumption, battery life, and reliable wireless connectivity",
      "Designing compact, cost-conscious hardware ready for repeatable assembly",
      "Unifying sensor interfaces, embedded firmware, and gateway telemetry",
    ],
    cirvixCapabilities: [
      "Compact mixed-signal PCB design and power management",
      "Microcontroller firmware, wireless integration, and edge device drivers",
      "End-to-end prototype builds and low-volume manufacturing preparation",
    ],
    applications: [
      "Sensor nodes",
      "Connected devices",
      "Gateways",
      "Telemetry electronics",
      "Wireless connectivity",
      "Edge electronics",
    ],
    relatedServices: [
      {
        label: "Embedded Systems Development",
        href: "/services#embedded-systems-development",
      },
      {
        label: "Product Development & Integration",
        href: "/services#product-development-integration",
      },
    ],
  },
  {
    id: "aerospace-research-electronics",
    number: "06",
    title: "Aerospace & Research Electronics",
    shortTag: "Custom instrumentation & engineering prototypes",
    image: "/images/industry-research.jpg",
    imageAlt:
      "Custom instrumentation and research electronics prototype on optical bench",
    overview:
      "Research teams, laboratories, and deep-tech engineering groups frequently require custom instrumentation, data acquisition boards, and bespoke prototypes tailored to specialized experiments.",
    challenges: [
      "Translating experimental specifications into clean, repeatable custom hardware",
      "Designing accurate low-noise analog sensing and data acquisition front-ends",
      "Delivering well-documented prototypes that engineering teams can iterate on",
    ],
    cirvixCapabilities: [
      "Custom instrumentation and data acquisition PCB engineering",
      "Embedded acquisition firmware and hardware-software bring-up",
      "Functional prototyping, electrical measurements, and documentation",
    ],
    applications: [
      "Custom instrumentation",
      "Data acquisition",
      "Research electronics",
      "Engineering prototypes",
    ],
    relatedServices: [
      {
        label: "Prototyping, Testing & Validation",
        href: "/services#prototyping-testing-validation",
      },
      {
        label: "PCB Design & Engineering",
        href: "/services#pcb-design-engineering",
      },
    ],
    note: "Capabilities focus on research electronics, ground instrumentation, and engineering prototypes. Cirvix Labs does not claim aerospace manufacturing certification or flight-qualified hardware production.",
  },
];
