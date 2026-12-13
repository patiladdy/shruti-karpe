/* =========================================================
   SHRUTI KARPE — portfolio content
   Edit text here. Images live in assets/img/ as name.webp (large) + name-s.webp (small).
   type: "dwg" = drawing (turns into a blueprint in Night mode), "photo" = built photo, "render" = 3D view
   ========================================================= */
window.PROFILE = {
  name: "Shruti Karpe",
  role: "Architect",
  city: "Solapur, Maharashtra",
  since: "2022-07-01", // first role (Moco Design Studio) — used to calculate years of practice
  email: "shruti.s.karpe@gmail.com",
  phone: "+918993712058",
  phoneDisplay: "+91 89937 12058",
  linkedin: "https://www.linkedin.com/in/shruti-karpe-55028426b/",
  languages: ["English", "Hindi", "Marathi", "Kannada"],
  software: ["AutoCAD", "SketchUp", "Enscape", "V-Ray", "Photoshop"],
  skills: ["Time & team management", "Creative problem solving", "Communication"],
};

window.EDUCATION = [
  { lvl: "+3", years: "2018 – 2023", title: "Bachelor of Architecture", place: "S.S.S.M's College of Architecture, Solapur" },
  { lvl: "+2", years: "2016 – 2018", title: "Higher Secondary", place: "Walchand Junior College, Solapur" },
  { lvl: "+1", years: "2005 – 2016", title: "School", place: "St. Joseph High School, Solapur" },
];

window.EXPERIENCE = [
  {
    lvl: "03", years: "Aug 2023 — Present", firm: "MMA Architects", city: "Solapur", role: "Architect",
    points: [
      "Residential, commercial, institutional and hospital projects.",
      "Detailed working drawings, coordinated with RCC and MEP consultants.",
      "Site supervision, client meetings and design coordination.",
      "Hands-on construction detailing and material knowledge.",
    ],
  },
  {
    lvl: "02", years: "Dec 2022 — May 2023", firm: "Shree's Construction", city: "Solapur", role: "Freelance Architect",
    points: [
      "Residential concept planning and design development for clients.",
      "3D visualisations of exteriors and interiors.",
      "Ran projects independently, from brief to client sign-off.",
    ],
  },
  {
    lvl: "01", years: "Jul 2022 — Dec 2022", firm: "Moco Design Studio", city: "Pune", role: "Architecture Intern",
    points: [
      "Commercial projects, from first concept to design development.",
      "Feasibility drawings, working drawings and documentation.",
      "Presentation drawings and visual documentation.",
    ],
  },
];

window.PROJECTS = [
  {
    id: "kirtishree", no: "P-01",
    title: "Kirtishree Kabra Vidyalaya",
    kind: "Institutional · School campus",
    status: "Completed",
    cover: "kk-built",
    lede: "A school and sports campus planned as a cluster around a common heart: linked academic blocks and a sports complex gathered around one courtyard and amphitheatre.",
    body: [
      "The campus brings a primary school, a high school and a sports complex together on one site. A simple structural grid keeps circulation clear, keeps construction straightforward and lets the plan adapt.",
      "Three interconnected academic blocks are zoned for their users but stay close to each other. At the centre, the courtyard and amphitheatre host assemblies, performances, outdoor classes and everyday meeting.",
      "Blocks wrap around open-to-sky courts, so classrooms get daylight and cross-ventilation. The result is a campus that is connected, naturally lit and socially alive, while the grid keeps it efficient to build.",
    ],
    spec: [["Location", "Solapur, Maharashtra"], ["Site area", "14,164 sq.m"], ["Built-up area", "14,387 sq.m"], ["Type", "School + sports complex"], ["Status", "Completed"]],
    compare: [
      { title: "Kindergarten arch windows", a: "kk-arch-dwg", b: "kk-arch-built" },
      { title: "The round window", a: "kk-window-dwg", b: "kk-window-built" },
      { title: "Main entrance", a: "kk-entrance-dwg", b: "kk-entrance-3d", bl: "3D view" },
      { title: "Courtyard & amphitheatre flooring", a: "kk-floor-dwg", b: "kk-amphi-built" },
    ],
    groups: [
      { code: "A-100", name: "Built", note: "The finished campus on site, from the main block to the arches and round window that were detailed in AutoCAD.", items: [
        ["kk-built", "photo", "Main academic block, as built"],
        ["kk-arch-built", "photo", "Aluminium-glazed arch windows"],
        ["kk-window-built", "photo", "The round window in the red façade"],
        ["kk-kg-built", "photo", "Kindergarten block with its row of arches"],
        ["kk-amphi-built", "photo", "Courtyard and amphitheatre steps"],
        ["kk-amphi-built-2", "photo", "Amphitheatre seating in Red Agra and Kota stone"],
      ]},
      { code: "A-101", name: "Plans", note: "Several planning options for the high school (Std. III to XII, stilt + 4 floors), then full working drawings: brickwork plans, wall layouts, dimensions and construction details.", items: [
        ["kk-plans", "dwg", "Stilt, ground, first and second floor plans"],
      ]},
      { code: "A-201", name: "Sections & elevations", note: "Sections and elevations drawn from the 3D model, so the 2D drawings and the visualisation match exactly.", items: [
        ["kk-sections", "dwg", "Sections AA, BB and CC"],
        ["kk-elevations", "dwg", "Front and back elevations"],
        ["kk-site-sections", "dwg", "Site sections A-A to D-D showing site levels"],
      ]},
      { code: "A-501", name: "Details", note: "Construction details for the kindergarten façade, the main entrance and the seating terrace above the porch.", items: [
        ["kk-arch-dwg", "dwg", "Kindergarten exterior arch detail"],
        ["kk-window-dwg", "dwg", "Round window: elevation, plan and sections"],
        ["kk-entrance-dwg", "dwg", "Main entrance: plan, elevation and sections"],
        ["kk-porch-dwg", "dwg", "Porch terrace seating and rainwater plan"],
      ]},
      { code: "A-601", name: "Flooring", note: "Flooring pattern options for corridors, passages, kindergarten seating, the amphitheatre, the courtyard and landscape, finalised with execution drawings.", items: [
        ["kk-floor-dwg", "dwg", "Courtyard and amphitheatre flooring, Red Agra and Kota"],
        ["kk-corridor-dwg", "dwg", "Classroom corridor flooring"],
        ["kk-steps-dwg", "dwg", "Kindergarten step-seating pattern"],
        ["kk-kg-seating-3d", "render", "Kindergarten step seating, 3D view"],
      ]},
      { code: "V-001", name: "3D views", note: "Renders produced from the 2D drawings for client presentations, covering the site plan and key spaces.", items: [
        ["kk-aerial-2", "render", "Aerial view of the campus"],
        ["kk-aerial", "render", "Campus with the sports track"],
        ["kk-court-3d", "render", "The central courtyard"],
        ["kk-court-3d-2", "render", "Courtyard with landscaped ramp"],
        ["kk-amphi-3d", "render", "Amphitheatre stepped seating"],
        ["kk-seating-3d", "render", "Shaded seating pavilions"],
        ["kk-render-front", "render", "Front elevation view"],
        ["kk-render-corner", "render", "Corner view"],
        ["kk-render-court", "render", "View into the courtyard"],
        ["kk-entrance-3d", "render", "Entrance gate"],
        ["kk-porch-3d", "render", "Porch terrace seating"],
      ]},
    ],
  },
  {
    id: "residence", no: "P-02",
    title: "Stilt + 3 Residence",
    kind: "Residential · Multi-family",
    status: "Design & working drawings",
    cover: "res-elev-2",
    lede: "A four-level corner residence taken from client brief to a complete drawing set: plans, setting-out, structure, electrical, plumbing and four façade options.",
    body: [
      "Several floor plan options were developed from the client's needs and the site dimensions, then refined through revisions into the final layout: stilt parking with an office, and family floors above.",
      "The project was handled from start to finish: site demarcation and the centre-line plan, slab and beam grid details, electrical layouts based on the furniture plan, and toilet and plumbing drawings coordinated across every floor.",
      "Four elevation options were explored in 3D before the final façade was chosen.",
    ],
    spec: [["Plot", "50' × 75'-11\""], ["Roads", "Corner plot, 12 m and 9 m roads"], ["Floors", "Stilt + 3"], ["Type", "Residential"], ["Scope", "Concept to working drawings"]],
    compare: [],
    groups: [
      { code: "V-001", name: "Elevation options", note: "Four façade options, from which the final elevation was chosen.", items: [
        ["res-elev-1", "render", "Option 1: brick and stone with deep white frames"],
        ["res-elev-2", "render", "Option 2: timber soffit and vertical fins"],
        ["res-elev-3", "render", "Option 3: corner view"],
        ["res-elev-4", "render", "Option 4: layered corner frames"],
      ]},
      { code: "A-101", name: "Floor plans", note: "Plan options developed from the brief and the site, then finalised after revisions.", items: [
        ["res-stilt", "dwg", "Stilt floor plan: parking, office and lift"],
        ["res-first", "dwg", "First floor plan: two apartments"],
        ["res-second", "dwg", "Second floor plan"],
        ["res-third", "dwg", "Third floor plan with the hall and terraces"],
      ]},
      { code: "A-001", name: "Setting out", note: "Site demarcation and the centre-line plan used to set out columns on site.", items: [
        ["res-key", "dwg", "Key plan and site demarcation"],
        ["res-centre", "dwg", "Centre-line plan with the column schedule"],
      ]},
      { code: "S-101", name: "Slab & electrical", note: "Structural beam grid details for each slab, plus electrical layouts planned around the furniture.", items: [
        ["res-slab-elec", "dwg", "First to fourth slab plans and floor electrical plans"],
      ]},
      { code: "P-101", name: "Plumbing", note: "Toilet and plumbing drawings: layouts, fixtures and services coordination, down to the water tank level.", items: [
        ["res-plumbing", "dwg", "Plumbing plans and service elevations"],
      ]},
    ],
  },
  {
    id: "university", no: "P-03",
    title: "University Building",
    kind: "Institutional · Higher education",
    status: "Proposal",
    cover: "uni-front",
    lede: "A proposal for a compact university building: a glazed front between terracotta-clad frames, around a top-lit courtyard at its heart.",
    body: [
      "The deliverables were the exterior and interior design, the floor plans and a set of presentation views.",
      "The plan places learning spaces, labs and workstations around a central court. A skylit atrium brings daylight down to the reception and lift lobby.",
    ],
    spec: [["Footprint", "25 m × 25 m"], ["Type", "University building"], ["Status", "Proposal"], ["Deliverables", "Plans, exterior & interior views"]],
    compare: [],
    groups: [
      { code: "V-001", name: "Exterior", note: "The front and the two corner views.", items: [
        ["uni-front", "render", "Front view"],
        ["uni-nw", "render", "View from the north-west"],
        ["uni-sw", "render", "View from the south-west"],
      ]},
      { code: "A-101", name: "Plans", note: "Ground and first floor plans arranged around the central court.", items: [
        ["uni-gf-plan", "dwg", "Ground floor plan"],
        ["uni-ff-plan", "dwg", "First floor plan"],
      ]},
      { code: "V-101", name: "Interiors", note: "Skylit courtyard, reception and the view down from the first floor.", items: [
        ["uni-court", "render", "View of the courtyard"],
        ["uni-reception", "render", "Reception and lift lobby"],
        ["uni-interior", "render", "Interior view from the first floor"],
      ]},
    ],
  },
];

/* Placeholder row in the drawing register — replace with real personal work (thesis, sketches, competitions) */
window.PERSONAL = { no: "P-04", title: "Personal work", kind: "Thesis · sketches · studies", status: "Coming soon" };

/* The site walk on the home page (Kirtishree campus). Each stop can flip between views. */
window.WALK = [
  { name: "Entrance", cell: 0, views: [["kk-entrance-3d", "3D view"], ["kk-entrance-dwg", "Drawing"]], cap: "The gate and entrance block, the first thing families see." },
  { name: "Main block", cell: 1, views: [["kk-built", "Built"], ["kk-elevations", "Drawing"]], cap: "Classroom wings on a regular grid, finished in red." },
  { name: "Arch windows", cell: 2, views: [["kk-arch-built", "Built"], ["kk-arch-dwg", "Drawing"]], cap: "Kindergarten arches, detailed in aluminium and glass." },
  { name: "Round window", cell: 3, views: [["kk-window-built", "Built"], ["kk-window-dwg", "Drawing"]], cap: "A circle cut into the façade to frame the sky." },
  { name: "Courtyard", cell: 4, views: [["kk-amphi-built", "Built"], ["kk-floor-dwg", "Drawing"]], cap: "The common heart that every block faces." },
  { name: "Amphitheatre", cell: 5, views: [["kk-amphi-built-2", "Built"], ["kk-amphi-3d", "3D view"]], cap: "Stepped seating for assemblies and performances." },
  { name: "Porch terrace", cell: 6, views: [["kk-porch-3d", "3D view"], ["kk-porch-dwg", "Drawing"]], cap: "A seating terrace on top of the entrance porch." },
  { name: "Sports ground", cell: 7, views: [["kk-aerial", "3D view"], ["kk-site-sections", "Drawing"]], cap: "Track and courts, set into the site levels." },
];
