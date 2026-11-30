export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  overview: string;
  applications: string[];
  engineeringFocus: string[];
}

/**
 * Data-driven industries catalog.
 * Replace image files in /public/images/industry-*.jpg with your own photography when ready.
 */
export const industriesData: IndustryItem[] = [
  {
    id: "industrial-automation",
    number: "01",
    title: "Industrial Automation",
    shortDescription:
      "Ruggedized control electronics, PLC modules, isolated I/O, and deterministic fieldbus hardware built for demanding environments.",
    image: "/images/industry-automation.jpg",
    imageAlt:
      "Industrial DIN-rail automation controller hardware in dark anodized chassis",
    overview:
      "Industrial environments demand hardware that withstands electrical noise, wide temperature swings, and continuous 24/7 operation. We design ruggedized control boards, sensor interfaces, and field-bus communication nodes built around long-term reliability.",
    applications: [
      "DIN-rail industrial controllers and remote I/O expansion modules",
      "Isolated RS-485, Modbus, CAN, and Industrial Ethernet gateways",
      "Condition monitoring and predictive maintenance sensor nodes",
      "Machine safety interlocks, HMI boards, and actuator control units",
    ],
    engineeringFocus: [
      "Galvanic isolation & surge/ESD protection",
      "Wide-input industrial power stages (12V–48V DC)",
      "Long-lifecycle component selection",
    ],
  },
  {
    id: "robotics-autonomous-systems",
    number: "02",
    title: "Robotics & Autonomous Systems",
    shortDescription:
      "High-density compute carriers, motor control electronics, sensor fusion boards, and compact power distribution for autonomous platforms.",
    image: "/images/industry-robotics.jpg",
    imageAlt:
      "Precision dark robotic actuator joint with integrated encoder electronics",
    overview:
      "Autonomous platforms combine tight space, weight, and power budgets with real-time actuation and sensing. We develop custom carrier boards, closed-loop motor controllers, and power distribution units engineered for reliability under motion and vibration.",
    applications: [
      "BLDC / servo motor controllers and high-resolution encoder interfaces",
      "Custom carrier boards for edge compute modules and LiDAR/IMU integration",
      "Smart power distribution boards (PDBs) with telemetry and e-fuse protection",
      "Real-time low-level safety and motion control microcontrollers",
    ],
    engineeringFocus: [
      "Compact high-density multilayer PCB layout",
      "Deterministic CAN-FD and real-time control loops",
      "Vibration-tolerant connectors & thermal path design",
    ],
  },
  {
    id: "electric-mobility",
    number: "03",
    title: "Electric Mobility",
    shortDescription:
      "Battery management electronics, vehicle control units, charging interfaces, and power-stage engineering for EV systems.",
    image: "/images/industry-emobility.jpg",
    imageAlt:
      "Electric mobility battery management PCB with heavy copper busbars",
    overview:
      "Electric mobility platforms rely on precise energy sensing, safe high-current switching, and resilient automotive-grade communications. We engineer modular electronics supporting battery management, powertrain auxiliary systems, and smart charging hardware.",
    applications: [
      "Battery Management System (BMS) slave/master electronics and cell balancing",
      "Vehicle Control Units (VCUs) and instrument cluster electronics",
      "On-board and off-board smart EV charger control boards",
      "High-current sensing, contactor drivers, and pre-charge circuits",
    ],
    engineeringFocus: [
      "Heavy-copper layout & creepage/clearance discipline",
      "CAN bus diagnostics and fault-safe state handling",
      "Thermal management and current-path optimization",
    ],
  },
  {
    id: "energy-power-electronics",
    number: "04",
    title: "Energy & Power Electronics",
    shortDescription:
      "Power conversion stages, smart metering, energy storage controllers, and high-efficiency switching hardware.",
    image: "/images/industry-energy.jpg",
    imageAlt:
      "High-power electronics board with copper inductors and matte black heatsinks",
    overview:
      "Efficient power conversion and accurate energy monitoring require careful magnetic, thermal, and layout engineering. We design control boards, power stages, and monitoring hardware for distributed energy, storage, and power-management systems.",
    applications: [
      "DC-DC converters, MPPT controllers, and inverter control boards",
      "Smart energy meters and precision current/voltage telemetry modules",
      "Energy storage system (ESS) management and protection electronics",
      "Automated transfer switches and load-management controllers",
    ],
    engineeringFocus: [
      "Low-inductance switching loops & EMI suppression",
      "High-voltage isolation barriers and safety spacing",
      "Thermal simulation and derating verification",
    ],
  },
  {
    id: "iot-connected-devices",
    number: "05",
    title: "IoT & Connected Devices",
    shortDescription:
      "Ultra-low-power wireless sensor nodes, RF-conscious PCB layouts, edge gateways, and connected product electronics.",
    image: "/images/industry-iot.jpg",
    imageAlt:
      "Compact matte-black wireless IoT sensor PCB with gold RF antenna trace",
    overview:
      "Connected hardware succeeds when RF performance, battery longevity, enclosure aesthetics, and unit cost align. We engineer compact connected products from schematic and antenna matching through firmware and manufacturing transfer.",
    applications: [
      "Battery-powered BLE, Wi-Fi, Thread, LoRa, and cellular IoT nodes",
      "Multi-protocol edge gateways and smart asset trackers",
      "Wearable and compact handheld sensing instruments",
      "OTA-capable embedded firmware with secure device provisioning",
    ],
    engineeringFocus: [
      "Microamp sleep optimization & power-path design",
      "RF layout, antenna keep-outs, and impedance matching",
      "DFM optimization for scalable consumer/commercial runs",
    ],
  },
  {
    id: "research-deep-tech",
    number: "06",
    title: "Research & Deep-Tech Innovation",
    shortDescription:
      "Custom scientific instrumentation, precision data acquisition hardware, and first-of-a-kind engineering prototypes.",
    image: "/images/industry-research.jpg",
    imageAlt:
      "Custom scientific instrumentation hardware prototype on dark optical bench",
    overview:
      "Research teams, labs, and deep-tech founders often need bespoke hardware that cannot be bought off the shelf. We collaborate closely with scientists and innovators to translate experimental concepts into accurate, repeatable physical hardware.",
    applications: [
      "Precision low-noise analog data acquisition (DAQ) boards",
      "Custom laboratory automation, timing, and sensor test rigs",
      "Novel deep-tech proof-of-concept hardware and demonstrator units",
      "Transitioning lab-bench setups into compact, field-deployable electronics",
    ],
    engineeringFocus: [
      "Ultra-low-noise analog design & shielding",
      "Rapid prototyping with measurable characterization",
      "Collaborative, transparent engineering documentation",
    ],
  },
];
