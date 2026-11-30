/**
 * Sai Phani Chandra - DevOps & SRE Portfolio Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initSkillFilters();
  initProjectModals();
  initResumeModal();
  initContactForm();
  initScrollAnimations();
});

/* -------------------------------------------------------------
   1. Theme Management (Dark / Light Mode)
------------------------------------------------------------- */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('theme-phani') || 'dark';
  
  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeIcon(storedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme-phani', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  if (theme === 'light') {
    themeToggle.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>`;
    themeToggle.setAttribute('title', 'Switch to Dark Mode');
  } else {
    themeToggle.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>`;
    themeToggle.setAttribute('title', 'Switch to Light Mode');
  }
}

/* -------------------------------------------------------------
   2. Navbar Scroll, Active Highlighting, & Mobile Drawer
------------------------------------------------------------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
      });
    });
  }
}

/* -------------------------------------------------------------
   3. Skill Category Filtering
------------------------------------------------------------- */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* -------------------------------------------------------------
   4. Project & Case Studies Modals
------------------------------------------------------------- */
const caseStudies = {
  penske: {
    title: "Penske AWS Cloud Infrastructure & Amazon EKS GitOps Platform",
    role: "DevOps Engineer | VSM Infotech Pvt Ltd",
    period: "04/2024 – 11/2026",
    client: "Penske",
    stack: ["AWS (EC2, VPC, EKS, IAM, S3, CloudWatch)", "Terraform", "Docker", "Kubernetes", "Helm", "Argo CD", "Ingress", "HPA", "ServiceNow"],
    summary: "Complete cloud infrastructure provisioning, containerization, and GitOps application delivery for Penske enterprise microservices on AWS.",
    architecture: [
      "Containerized 3 mission-critical microservices into Docker images and deployed them across Amazon EKS clusters.",
      "Packaged Kubernetes manifests into modular Helm charts, implementing NGINX Ingress controllers and Horizontal Pod Autoscaling (HPA).",
      "Wrote reusable, version-controlled Terraform modules for VPC networking, subnets, EKS node groups, and IAM security, slashing environment setup time by ~40%.",
      "Configured Argo CD with declarative GitOps repositories, enabling auto-sync, automated health checks, rolling updates, and instant rollbacks."
    ],
    impact: [
      "Achieved zero-downtime rolling releases for client microservices.",
      "Reduced infrastructure environment spin-up and teardown time by 40% using Terraform.",
      "Served as primary production support engineer in a 4-member DevOps squad managing incident response through ServiceNow."
    ]
  },
  devsecops: {
    title: "Automated DevSecOps Pipeline & Vulnerability Remediation",
    role: "DevOps Engineer | VSM Infotech Pvt Ltd",
    period: "04/2024 – 11/2026",
    client: "Penske",
    stack: ["Jenkins", "GitHub Actions", "SonarQube", "Trivy", "Nexus", "AWS Secrets Manager", "Kubernetes RBAC", "Ansible", "Python", "Bash"],
    summary: "End-to-end continuous integration and deployment automation with integrated static code analysis and container vulnerability scanning.",
    architecture: [
      "Engineered automated Jenkins multi-branch pipelines and GitHub Actions workflows spanning Dev, Test, and Production environments.",
      "Embedded SonarQube quality gates directly into the build pipeline to catch code smells, bugs, and security weaknesses before artifact publishing.",
      "Integrated Trivy container image scanning into CI stages to scan Docker images before pushing to registries, identifying CVEs and vulnerable packages.",
      "Governed AWS IAM policies, Security Groups, AWS Secrets Manager, and Kubernetes RBAC across three isolated environments."
    ],
    impact: [
      "Detected and remediated approximately 30 high and medium security vulnerabilities before production deployment.",
      "Automated Linux server administration, patch management, and health checks using Ansible playbooks, Python, and Bash.",
      "Maintained rapid, auditable, and resilient release lifecycles across engineering teams."
    ]
  },
  observability: {
    title: "Enterprise Observability & 99.9% SRE Monitoring Stack",
    role: "Senior System Engineer | Infosys Pvt Ltd",
    period: "06/2022 – 01/2024",
    client: "DTCC | Zoetis",
    stack: ["Prometheus", "Grafana", "Alertmanager", "AWS CloudWatch", "Linux (RHEL, Ubuntu)", "Shell Scripting", "GitHub Actions", "Nexus"],
    summary: "Production-grade metrics scraping, alerting infrastructure, and dashboarding to support 99.9% SLA availability across critical financial and healthcare systems.",
    architecture: [
      "Implemented Prometheus node-exporters, kube-state-metrics, and custom application scrapers.",
      "Constructed Grafana executive and engineering dashboards visualizing CPU/Memory saturation, pod restart counts, network throughput, and database connections.",
      "Configured Alertmanager routing with severity-based escalation policies, integrating with incident management workflows.",
      "Combined AWS CloudWatch alarms and metrics for underlying EC2 instances and network endpoints."
    ],
    impact: [
      "Supported 99.9% uptime SLA across high-volume transaction environments for DTCC and Zoetis.",
      "Shortened Mean Time to Detect (MTTD) and Root Cause Analysis (RCA) turnaround through unified telemetry.",
      "Participated actively in 24x7 production incident handling, change management, and runbook updates."
    ]
  },
  database_sre: {
    title: "Mission-Critical High-Availability Database Infrastructure",
    role: "Oracle Database Administrator | IBM India Pvt Ltd",
    period: "06/2020 – 05/2022",
    client: "UPS",
    stack: ["Oracle 11g–19c", "Oracle RAC", "Oracle Data Guard", "Oracle GoldenGate", "ASM", "RMAN", "OEM", "Linux/Unix", "Shell Scripting"],
    summary: "Production administration and disaster recovery operations for enterprise logistics databases handling massive daily shipping volume.",
    architecture: [
      "Administered high-availability multi-node Oracle Real Application Clusters (RAC) and Automatic Storage Management (ASM).",
      "Managed real-time Oracle Data Guard physical standby replication and GoldenGate data synchronization for business continuity.",
      "Orchestrated robust RMAN backup, recovery, and periodic disaster recovery drill executions.",
      "Developed custom Shell and Bash scripts for proactive database health checks, tablespace monitoring, and log rotation."
    ],
    impact: [
      "Reduced routine manual database reporting and maintenance effort by 50% via automated shell scripts.",
      "Guaranteed zero data loss during scheduled maintenance failovers and disaster recovery testing.",
      "Maintained meticulous operational runbooks, standard operating procedures (SOPs), and performance tuning benchmarks."
    ]
  }
};

function initProjectModals() {
  const modalOverlay = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const detailBtns = document.querySelectorAll('.view-case-study');

  if (!modalOverlay || !modalContent) return;

  detailBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const studyId = btn.getAttribute('data-study');
      const data = caseStudies[studyId];
      if (!data) return;

      modalContent.innerHTML = `
        <div style="margin-bottom: 20px;">
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent-primary); text-transform: uppercase;">${data.period}</span>
          <h2 style="font-size: 1.6rem; font-weight: 800; margin: 6px 0 12px; color: var(--text-primary);">${data.title}</h2>
          <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 16px;">
            <span style="background: rgba(56, 189, 248, 0.12); color: var(--accent-primary); font-size: 0.8rem; font-weight: 600; padding: 4px 10px; border-radius: 9999px;">💼 ${data.role}</span>
            <span style="background: rgba(16, 185, 129, 0.12); color: var(--accent-emerald); font-size: 0.8rem; font-weight: 600; padding: 4px 10px; border-radius: 9999px;">🏢 Client: ${data.client}</span>
          </div>
          <p style="color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">${data.summary}</p>
        </div>

        <div style="margin-bottom: 24px;">
          <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 12px; color: var(--text-primary);">Infrastructure & Engineering Implementation:</h4>
          <ul style="list-style: none; padding-left: 0;">
            ${data.architecture.map(item => `
              <li style="position: relative; padding-left: 22px; margin-bottom: 8px; color: var(--text-secondary); font-size: 0.925rem;">
                <span style="position: absolute; left: 0; color: var(--accent-primary); font-weight: bold;">▹</span>
                ${item}
              </li>
            `).join('')}
          </ul>
        </div>

        <div style="margin-bottom: 24px;">
          <h4 style="font-size: 1.05rem; font-weight: 700; margin-bottom: 12px; color: var(--text-primary);">Measurable Impact & SRE Outcomes:</h4>
          <ul style="list-style: none; padding-left: 0;">
            ${data.impact.map(item => `
              <li style="position: relative; padding-left: 22px; margin-bottom: 8px; color: var(--text-secondary); font-size: 0.925rem;">
                <span style="position: absolute; left: 0; color: var(--accent-emerald); font-weight: bold;">✓</span>
                ${item}
              </li>
            `).join('')}
          </ul>
        </div>

        <div>
          <h4 style="font-size: 0.9rem; font-weight: 700; margin-bottom: 10px; color: var(--text-muted); text-transform: uppercase;">Technologies & Tooling:</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${data.stack.map(t => `<span style="background: var(--bg-tertiary); color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.75rem; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border-color);">${t}</span>`).join('')}
          </div>
        </div>
      `;

      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (modalClose) modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeModal();
  });
}

/* -------------------------------------------------------------
   5. Resume Preview Modal
------------------------------------------------------------- */
function initResumeModal() {
  const resumeModal = document.getElementById('resume-modal');
  const resumeClose = document.getElementById('resume-modal-close');
  const openBtns = document.querySelectorAll('.open-resume-modal');

  if (!resumeModal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      resumeModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeResumeModal = () => {
    resumeModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (resumeClose) resumeClose.addEventListener('click', closeResumeModal);
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });
}

/* -------------------------------------------------------------
   6. Contact Form & Clipboard Notification
------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('mssphanichandra@gmail.com').then(() => {
        showToast('Email address copied: mssphanichandra@gmail.com');
      });
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const message = document.getElementById('form-message').value;

      const mailtoUrl = `mailto:mssphanichandra@gmail.com?subject=DevOps Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nSender Email: ' + email)}`;
      window.location.href = mailtoUrl;

      showToast(`Thank you, ${name}! Your email client is opening.`);
      form.reset();
    });
  }
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

/* -------------------------------------------------------------
   7. Scroll Animations
------------------------------------------------------------- */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.skill-category-card, .project-card, .pillar-item, .timeline-item').forEach(el => {
    observer.observe(el);
  });
}
