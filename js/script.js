// ==================== PROJECT DETAILS DATA ====================
// Edit or add projects here to update the interactive "View Details" modal.
const PROJECT_DETAILS = {
  recon: {
    domain: "Reconnaissance & Hardening",
    title: "Passive vs. Active Reconnaissance & Security Hardening",
    challenge:
      "Understand how external observers gather information about a target domain without direct interaction versus when actively probing services, and translate those exposures into concrete defensive steps.",
    environment:
      "Kali Linux virtual machine running reconnaissance utilities alongside structured Markdown reporting on GitHub.",
    built: [
      "Conducted passive OSINT lookups to identify publicly exposed metadata, DNS records, and technology footprints without touching target infrastructure.",
      "Performed controlled active enumeration against authorized lab/example scope to compare visibility and detection footprints.",
      "Authored recon-report.md documenting findings and hardening-checklist.md outlining remediation steps."
    ],
    concepts: [
      "Passive OSINT vs. Active Scanning",
      "Attack Surface Discovery",
      "DNS & Web Fingerprinting",
      "Defensive Hardening & Information Exposure Reduction"
    ],
    learned:
      "Learned how much actionable intelligence is available purely from public sources before a single packet reaches a target server, and why structured documentation is essential for communicating risk clearly.",
    githubUrl: "https://github.com/aogojoshua/example-recon-"
  },
  network: {
    domain: "Network Security — Home Lab",
    title: "Network Enumeration & Packet Analysis Lab",
    challenge:
      "Bridge theoretical networking knowledge (ports, protocols, TCP handshakes) with practical observation of how scanning tools interact with hosts on a local virtual network.",
    environment:
      "Kali Linux virtual machine inside Oracle VM VirtualBox on a local host-only/NAT lab network.",
    built: [
      "Executed Nmap host discovery and service/version scans against local lab targets to identify open ports and running services.",
      "Captured live traffic in Wireshark during scans to inspect TCP SYN/ACK handshakes, RST packets, and protocol headers."
    ],
    concepts: [
      "TCP/IP Three-Way Handshake",
      "Port States (Open, Closed, Filtered)",
      "Service & Banner Enumeration",
      "Packet-Level Traffic Inspection"
    ],
    learned:
      "Seeing scan traffic inside Wireshark clarified how noisy default scans are and how defenders spot reconnaissance patterns in network logs.",
    githubUrl: ""
  },
  webapp: {
    domain: "Web Application Security — Guided Lab",
    title: "Web Enumeration & HTTP Request Inspection",
    challenge:
      "Understand how web applications expose directory structures, headers, and client-server parameters during initial security assessments.",
    environment:
      "Kali Linux with FoxyProxy, Burp Suite, DirBuster, and OWASP ZAP connected to TryHackMe training rooms.",
    built: [
      "Configured browser traffic routing through Burp Suite to intercept, read, and analyze raw HTTP GET and POST requests and server responses.",
      "Used DirBuster and web enumeration tools to identify unlinked directories and inspect response status codes."
    ],
    concepts: [
      "HTTP Request/Response Structure",
      "Proxy Interception",
      "Directory & Content Discovery",
      "Server Header & Technology Identification"
    ],
    learned:
      "Developed familiarity with reading raw HTTP traffic and understanding how misconfigured directories or verbose server headers increase web attack surface.",
    githubUrl: ""
  }
};

// ==================== MOBILE NAVIGATION ====================
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("open");
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("open");
    });
  });
}

// ==================== COPY EMAIL BUTTON ====================
const copyEmailBtn = document.querySelector("#copy-email-btn");
const copyFeedback = document.querySelector("#copy-feedback");

if (copyEmailBtn && copyFeedback) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("aogojoshua@gmail.com");
      copyFeedback.textContent = "Copied aogojoshua@gmail.com to clipboard.";
    } catch {
      copyFeedback.textContent = "Email: aogojoshua@gmail.com";
    }
  });
}

// ==================== PROJECT MODAL LOGIC ====================
const modal = document.querySelector("#project-modal");
const modalDomain = document.querySelector("#modal-domain");
const modalTitle = document.querySelector("#modal-title");
const modalBody = document.querySelector("#modal-body");
const modalFooter = document.querySelector("#modal-footer");
let lastFocusedElement = null;

function openProjectModal(projectKey) {
  const data = PROJECT_DETAILS[projectKey];
  if (!data || !modal) return;

  lastFocusedElement = document.activeElement;
  modalDomain.textContent = data.domain;
  modalTitle.textContent = data.title;

  const builtItems = data.built.map((item) => `<li>${item}</li>`).join("");
  const conceptItems = data.concepts.map((item) => `<li>${item}</li>`).join("");

  modalBody.innerHTML = `
    <h4>Challenge / Objective</h4>
    <p>${data.challenge}</p>
    <h4>Environment</h4>
    <p>${data.environment}</p>
    <h4>What I Built &amp; Tested</h4>
    <ul>${builtItems}</ul>
    <h4>Security Concepts Demonstrated</h4>
    <ul>${conceptItems}</ul>
    <h4>What I Learned</h4>
    <p>${data.learned}</p>
  `;

  modalFooter.innerHTML = "";
  if (data.githubUrl) {
    const repoLink = document.createElement("a");
    repoLink.href = data.githubUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.className = "btn btn-primary btn-sm";
    repoLink.textContent = "View GitHub Repository";
    modalFooter.appendChild(repoLink);
  }

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn btn-secondary btn-sm";
  closeBtn.textContent = "Close";
  closeBtn.addEventListener("click", closeProjectModal);
  modalFooter.appendChild(closeBtn);

  modal.hidden = false;
  modal.querySelector(".modal-close").focus();
}

function closeProjectModal() {
  if (!modal) return;
  modal.hidden = true;
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll(".view-project-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openProjectModal(btn.dataset.project);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeProjectModal();
  }
});
