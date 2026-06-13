const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
const projectModal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalTech = document.querySelector("#modal-tech");
const modalSummary = document.querySelector("#modal-summary");
const modalBuilt = document.querySelector("#modal-built");
const modalImpact = document.querySelector("#modal-impact");
const modalClose = document.querySelector(".modal-close");
let lastFocusedProject = null;

const projects = {
  furrensics: {
    title: "Furrensics - Agentic RAG Diagnostics Assistant",
    tech: "Co-author / Python / LangChain / ChromaDB / Flask / MCP / Azure AD",
    summary:
      "A production-grade agentic RAG system that automates diagnosis of telecom customer and billing issues by combining AI reasoning, tool execution, enterprise authentication, and reusable diagnostic patterns.",
    built: [
      "Architected a multi-tool AI agent runtime capable of dynamically selecting and executing database queries, semantic document retrieval, and remote log mining via SSH.",
      "Engineered a full RAG pipeline covering document ingestion, recursive chunking, embedding generation, and ChromaDB vector search.",
      "Implemented a custom agent execution loop with iterative reasoning and tool invocation to improve decision accuracy.",
      "Built a Reasoning Store, or meta-RAG layer, that embeds past successful query patterns and retrieves top-K similar solutions for reuse.",
      "Developed structured reasoning extraction that generates JSON traces of decision steps for analysis and debugging.",
      "Integrated secure enterprise authentication with Azure AD and internal AI framework APIs."
    ],
    impact: [
      "Improved diagnostic efficiency for telecom support engineers.",
      "Reduced manual debugging effort across customer and billing issue workflows.",
      "Added feedback and analytics for tool usage, success rates, response latency, and pattern effectiveness.",
      "Demonstrates system design, AI infrastructure, distributed thinking, and platform engineering mindset."
    ]
  },
  softkitty: {
    title: "SoftKitty - Test Data Automation Platform",
    tech: "Co-author / Java / Spring Boot / REST APIs / SQL",
    summary:
      "A telecom test data automation platform that creates complex customer lifecycle scenarios through API orchestration and real-time database validation.",
    built: [
      "Built workflows to automate creation of complex telecom test data scenarios through API orchestration.",
      "Designed flows that simulate real customer lifecycle operations including activation, billing, and updates.",
      "Integrated database-level validation and debugging tools to inspect system state in real time.",
      "Enabled engineers to trigger, validate, and troubleshoot telecom flows from a single interface."
    ],
    impact: [
      "Reduced test setup time from multiple days to a few hours.",
      "Improved test reliability and repeatability across environments.",
      "Made large telecom validation workflows easier for engineers to operate and debug."
    ]
  },
  logtriage: {
    title: "Customer Log Backup & Triage Utility",
    tech: "Personal / Production Use / Python / Unix / Linux",
    summary:
      "A production-use log mining and automation utility that retrieves customer-specific logs across distributed systems without manual SSH and grep workflows.",
    built: [
      "Automated log discovery, customer ID filtering, and structured backup across distributed Unix/Linux environments.",
      "Implemented fault-tolerant file processing so a single corrupted log does not break execution.",
      "Added environment-aware detection to differentiate missing logs from logging-disabled scenarios.",
      "Designed a collision-safe backup system with metadata preservation."
    ],
    impact: [
      "Reduced log retrieval time from 15-20 minutes to seconds.",
      "Improved debugging efficiency during customer issue triage.",
      "Removed repetitive manual SSH and grep workflows from production support."
    ]
  },
  alfred: {
    title: "ALFRED - Algorithmic Trading Platform",
    tech: "Personal / Python / FastAPI / SQLite / Alpaca API",
    summary:
      "A modular algorithmic trading platform structured as a pipeline from data collection to signal generation, decisioning, execution simulation, and tracking.",
    built: [
      "Combined social sentiment analysis, technical indicators, and portfolio ranking into a modular signal pipeline.",
      "Implemented buy, sell, and hold decision logic with position sizing, risk controls, capital allocation, and rotation rules.",
      "Integrated Alpaca paper trading APIs for execution simulation.",
      "Designed a SQLite persistence layer for signals, orders, positions, and P&L tracking.",
      "Developed a FastAPI dashboard for real-time monitoring and system observability."
    ],
    impact: [
      "Created a clear data -> signals -> decisions -> execution -> tracking pipeline.",
      "Made strategy behavior observable through a real-time dashboard.",
      "Separated risk controls, decisioning, and execution to keep the system modular."
    ]
  }
};

function renderList(target, items) {
  target.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    target.appendChild(li);
  });
}

function openProjectModal(projectKey, trigger) {
  const project = projects[projectKey];

  if (!project || !projectModal) {
    return;
  }

  lastFocusedProject = trigger;
  modalTitle.textContent = project.title;
  modalTech.textContent = project.tech;
  modalSummary.textContent = project.summary;
  renderList(modalBuilt, project.built);
  renderList(modalImpact, project.impact);
  projectModal.hidden = false;
  document.body.classList.add("modal-open");
  modalClose?.focus();
}

function closeProjectModal() {
  if (!projectModal) {
    return;
  }

  projectModal.hidden = true;
  document.body.classList.remove("modal-open");
  lastFocusedProject?.focus();
}

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", () => {
    openProjectModal(card.dataset.project, card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectModal(card.dataset.project, card);
    }
  });
});

projectModal?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLElement && event.target.hasAttribute("data-close-modal")) {
    closeProjectModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectModal && !projectModal.hidden) {
    closeProjectModal();
  }
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

  window.location.href = `mailto:kundanbommadevara@gmail.com?subject=${subject}&body=${body}`;

  if (formNote) {
    formNote.textContent = "Your email app should open with the message prepared.";
  }
});
