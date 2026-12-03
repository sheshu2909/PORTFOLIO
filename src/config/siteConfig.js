/**
 * ─────────────────────────────────────────────────────────────
 *  CENTRAL SITE CONFIGURATION
 *  Update your personal information, links and content here.
 *  Everything on the site reads from this single file.
 * ─────────────────────────────────────────────────────────────
 */

import securityOperations from "../assets/showcase/security-operations.webp";
import networkTopology from "../assets/showcase/network-topology.webp";
import commandLine from "../assets/showcase/command-line.webp";
import encryptionPipeline from "../assets/showcase/encryption-pipeline.webp";
import systemInternals from "../assets/showcase/system-internals.webp";
import identityAccess from "../assets/showcase/identity-access.webp";
import campusComplaintTracker from "../assets/projects/campus-complaint-tracker.webp";
import e2eEncryption from "../assets/projects/e2e-encryption.webp";
import rfidSheets from "../assets/projects/rfid-sheets.jpg";

export const profile = {
  name: "SHESHURAAJ D",
  brandName: "SHESHU",
  shortName: "SHESH",
  role: "Cybersecurity Student & Technology Enthusiast",
  tagline: "HI, I'M SHESHURAAJ",
  description:
    "Cybersecurity student passionate about technology, programming, computer networks, and operating systems. Exploring cybersecurity concepts and developing practical technical skills.",
  about:
    "I'm SHESHURAAJ D, a cybersecurity student with an interest in computer technology and information security. I have basic knowledge of computer networking and some knowledge of operating systems. I enjoy learning programming, exploring cybersecurity concepts, and understanding how computer systems work. I am continuously developing my technical knowledge through academic learning and practical projects. My goal is to grow in the cybersecurity field and build useful technology solutions",
  email: "sheshu2909@gmail.com",
  phoneDisplay: "+91 9003331392",
  phone: "+919003331392",
};

// The mail, phone and WhatsApp links are derived from `profile`, so changing the
// email or phone above updates every link on the site at once.
const phoneDigits = profile.phone.replace(/\D/g, "");

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/sheshuraaj/",
  github: "https://github.com/sheshu2909",
  instagram: "https://www.instagram.com/sheshh.iam",
  whatsapp: `https://wa.me/${phoneDigits}`,
  mailto: `mailto:${profile.email}`,
  tel: `tel:+${phoneDigits}`,
};

// Human-readable form of a profile URL, e.g. "github.com/sheshu2909".
const handle = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");

export const navLinks = [
  { label: "Showcase", href: "#showcase" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Interests", href: "#interests" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    id: "programming",
    title: "Programming",
    icon: "code",
    items: [
      { label: "C Programming", level: "Beginner" },
      { label: "Python", level: "Beginner" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Fundamentals",
    icon: "shield",
    items: [
      { label: "Basic Computer Networking", level: "Fundamentals" },
      { label: "Basic Network Concepts", level: "Fundamentals" },
      { label: "Information Security Fundamentals", level: "Fundamentals" },
      { label: "Encryption Concepts", level: "Concepts" },
    ],
  },
  {
    id: "os",
    title: "Operating Systems",
    icon: "monitor",
    items: [
      { label: "Basic Operating System Concepts", level: "Fundamentals" },
      { label: "Process Management Fundamentals", level: "Fundamentals" },
      { label: "Memory Management Fundamentals", level: "Fundamentals" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    icon: "toolbox",
    items: [
      { label: "Git", level: "Learning" },
      { label: "GitHub", level: "Learning" },
      { label: "VS Code", level: "Learning" },
      { label: "Cisco Packet Tracer", level: "Learning" },
    ],
  },
];

export const interests = [
  {
    number: "01",
    title: "Cybersecurity",
    description:
      "Learning cybersecurity principles, information security, and digital protection concepts.",
  },
  {
    number: "02",
    title: "Computer Networking",
    description:
      "Understanding fundamental networking concepts, network communication, and connectivity.",
  },
  {
    number: "03",
    title: "Operating Systems",
    description:
      "Exploring operating system fundamentals, process management, memory management, and system operations.",
  },
  {
    number: "04",
    title: "Programming",
    description:
      "Practicing programming fundamentals using C and Python.",
  },
  {
    number: "05",
    title: "Technology Projects",
    description:
      "Building academic and personal projects to improve technical knowledge and practical problem-solving skills.",
  },
];

export const projects = [
  {
    id: "01",
    title: "Campus Complaint Tracker",
    category: "Academic Project",
    description:
      "A campus complaint management platform designed to help students submit complaints and allow administrators to track, manage, and resolve them.",
    features: [
      "Student complaint submission",
      "Complaint status tracking",
      "Admin dashboard",
      "Complaint management",
      "Resolution updates",
    ],
    image: campusComplaintTracker,
    alt: "Laptop screen showing a colourful analytics dashboard with charts and session metrics",
  },
  {
    id: "02",
    title: "End-to-End Encryption Solution",
    category: "Cybersecurity Project",
    description:
      "An adaptive encryption framework exploring hybrid security concepts, context-aware encryption, and quantum-resilient security approaches.",
    features: [
      "Adaptive security concepts",
      "Encryption lifecycle",
      "Key management concepts",
      "Hybrid security architecture",
      "Quantum-resilient security research",
    ],
    image: e2eEncryption,
    alt: "Brass padlock resting on a backlit laptop keyboard with red and green lighting",
  },
  {
    id: "03",
    title: "RFID in Google Sheets",
    category: "Technology & Automation Project",
    description:
      "A project exploring RFID-based identification and integration with Google Sheets for organized data management.",
    features: [
      "RFID-based identification",
      "Data collection",
      "Google Sheets integration",
      "Automated record management",
    ],
    image: rfidSheets,
    alt: "Man tapping an RFID access card against a wall-mounted reader",
  },
];

export const showcaseItems = [
  {
    variant: "dashboard",
    image: securityOperations,
    alt: "Server racks with network cabling in a data center",
    title: "Security Operations",
    tag: "Monitoring",
    description:
      "Signals, alerts and dashboards — how security teams keep watch.",
  },
  {
    variant: "network",
    image: networkTopology,
    alt: "Ethernet cables plugged into a numbered network patch panel",
    title: "Network Topology",
    tag: "Networking",
    description:
      "Mapping hosts, routes and the links that connect them.",
  },
  {
    variant: "terminal",
    image: commandLine,
    alt: "Laptop screen showing source code in an editor",
    title: "Command Line",
    tag: "Workflow",
    description:
      "Where the real learning happens — one command at a time.",
  },
  {
    variant: "encryption",
    image: encryptionPipeline,
    alt: "Padlock resting on illuminated mechanical keyboard keys",
    title: "Encryption Pipeline",
    tag: "Cryptography",
    description:
      "Following data as it is locked, transmitted and unlocked.",
  },
  {
    variant: "os",
    image: systemInternals,
    alt: "Close-up of a computer motherboard and its components",
    title: "System Internals",
    tag: "Operating Systems",
    description:
      "Processes, memory and the machinery beneath the desktop.",
  },
  {
    variant: "lock",
    image: identityAccess,
    alt: "Person holding a bank card while using a laptop",
    title: "Identity & Access",
    tag: "Security",
    description:
      "The concepts behind authentication, permissions and trust.",
  },
];

export const contactCards = [
  {
    id: "email",
    label: "Email",
    value: profile.email,
    href: socialLinks.mailto,
    icon: "mail",
    prominent: true,
  },
  {
    id: "phone",
    label: "Phone",
    value: profile.phoneDisplay,
    href: socialLinks.tel,
    icon: "phone",
    prominent: false,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: profile.phoneDisplay,
    href: socialLinks.whatsapp,
    icon: "whatsapp",
    prominent: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: handle(socialLinks.linkedin),
    href: socialLinks.linkedin,
    icon: "linkedin",
    prominent: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: handle(socialLinks.github),
    href: socialLinks.github,
    icon: "github",
    prominent: false,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: handle(socialLinks.instagram),
    href: socialLinks.instagram,
    icon: "instagram",
    prominent: false,
  },
];
