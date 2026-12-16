/* ==========================================================================
   CSI Nepal — site content
   --------------------------------------------------------------------------
   To add a new assignment: copy one object in ASSIGNMENTS, give it a new
   unique `id`, and fill in the fields. It appears automatically on the home
   page and gets its own page at  assignment.html?id=<id>
   status:      "ongoing" | "completed" | "upcoming"
   phase.state: "done" | "active" | "planned"
   ========================================================================== */

window.CSI = {
  company: {
    name: "Creative Solutions For Impact Pvt. Ltd.",
    nameNp: "क्रिएटिभ सोलुसन्स फर इम्प्याक्ट प्रा. लि.",
    short: "CSI Nepal",
    email: "csinepal2025@gmail.com",
    phone: "+977 9848396325",
    address: "Ward No. 14, Nakhipot, Lalitpur Metropolitan City, Lalitpur, Nepal",
    regNo: "359756/081/082",
    pan: "621290888",
    incorporated: "23 January 2025 (10 Magh 2081 BS)"
  },

  ASSIGNMENTS: [
    {
      id: "wsmis",
      status: "ongoing",
      short: "WSMIS",
      title: "Water Scheme Management Information System (WSMIS)",
      client: "Helvetas Nepal — Integrated Water Resource Management Programme (IWRMP)",
      clientShort: "Helvetas Nepal / IWRMP",
      location: "Karnali and Sudurpaschim Provinces (office: Birendranagar, Surkhet)",
      sector: ["WASH", "Information Technology", "Governance"],
      duration: "30 calendar days build + 6 months post-deployment support",
      year: "2026–27",
      role: "Design, development, deployment and handover",
      summary:
        "A centralised, secure, role-based web system that brings every drinking-water and sanitation scheme record — from registration and beneficiaries to structures, WUSCs, budgets, water quality, public audit and follow-up — into one place, replacing scattered Excel workbooks, Google Sheets and KoboToolbox forms.",
      problem:
        "Programme data on scheme specifications, WUSC governance, beneficiary disaggregation, finances, public audits, water-quality testing and functionality surveys sat in separate Excel files, Google Sheets and KoboToolbox servers. That meant duplicate data entry, no real-time view for programme leadership, and slow consolidated reporting to municipalities, provinces and donors.",
      approach: [
        ["Centralise scheme lifecycle data", "All operational modules integrated into one normalised database."],
        ["Scoped governance", "Four-level role-based access so data is entered at the right level and aggregated upward."],
        ["Data integrity", "Fast web forms plus bulk Excel import with preview and row-level validation."],
        ["Geographic view", "Interactive GIS map of Water Point List locations and water-quality status."],
        ["Audit and oversight", "Printable one-to-two page scheme reports, dashboards and a full activity log."]
      ],
      modules: [
        "Scheme Information", "Donor & Partner Registry", "Beneficiaries Information",
        "Structure Information", "WUSC Information", "Budget, Subsidy & Cost Estimates",
        "Household Sanitation", "Capacity Building & Training", "Water Point List & Water Quality",
        "GPS & Photo Bank", "Public Audit", "Partner/NGO Reporting",
        "Reports & Dashboards", "Bulk Upload", "System Settings & Data Lock"
      ],
      roles: [
        ["Admin", "Full access to all districts, modules, users and settings."],
        ["District / Partner / NGO", "Data entry, update and reporting for their own working area."],
        ["Municipality (M/RM)", "Scheme and beneficiary data within their municipality."],
        ["Report Viewer", "Read-only dashboards, maps and report exports."]
      ],
      stack: ["Laravel 13", "PHP 8.3", "MySQL 8", "AdminLTE / Bootstrap 5", "Spatie RBAC", "Leaflet.js GIS", "Chart.js", "Laravel Excel", "DomPDF (Devanagari)", "Ubuntu VPS + SSL"],
      phases: [
        { name: "Inception & architecture", days: "Days 1–5", state: "active",
          detail: "Review existing templates with the MIS Specialist; finalise requirements, database schema and ERD; set up staging." },
        { name: "Core engineering & access control", days: "Days 6–15", state: "planned",
          detail: "Authentication, four-level RBAC, activity logging, and core modules 1–5." },
        { name: "Remaining modules & reporting", days: "Days 16–24", state: "planned",
          detail: "Modules 6–15, GIS map, dashboards, bulk Excel import, PDF and SQL exports; beta demonstration." },
        { name: "Testing, deployment & handover", days: "Days 25–30", state: "planned",
          detail: "UAT, production deployment with SSL and backups, manuals, staff training, source-code handover." },
        { name: "Post-deployment support", days: "6 months", state: "planned",
          detail: "Bug fixing, troubleshooting, minor corrective updates and an issue-tracking log." }
      ],
      deliverables: [
        "Finalised database design and ERD",
        "Fully functional Laravel-based WSMIS",
        "Production hosting with SSL and automated backups",
        "End-user, database, source-code and deployment manuals",
        "Hands-on training for programme staff",
        "Full handover: source code, database and credentials",
        "Six months of technical support"
      ],
      team: [
        ["Chhatra Kumar Chaudhary", "Lead WASH MIS Expert & Project Focal Person"],
        ["Manoj Kumar Joshi", "Full-Stack Laravel Developer"]
      ]
    }
  ]
};
