import { Eye, Target, TrafficCone, FileText, ExternalLink, Trash2, Waves, HeartPulse } from "lucide-react";

export const CRUMBS = [
  { label: "MMDA Citizen Portal", to: "/" },
  { label: "About MMDA" },
];

export const SECTION_LINKS = [
  { label: "Agency overview", href: "#overview" },
  { label: "Vision & mission", href: "#vision" },
  { label: "Frontline offices", href: "#offices" },
  { label: "Performance pledge", href: "#pledge" },
  { label: "Service areas", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Organization & documents", href: "#organization" },
];

export const INTRO = {
  tag: "AGENCY OVERVIEW",
  title: "Statement of policy",
  paragraphs: [
    "Metropolitan Manila as a special development and administrative region shall delineate and consider basic services affecting or involving Metropolitan Manila.",
    "The Authority shall plan, supervise, regulate, monitor, coordinate or implement policies, programs and projects where appropriate, in conformity with the national government policies without prejudice to the autonomy of metro local government units.",
  ],
  source: "Source: MMDA Citizen’s Charter",
};

export const STATEMENTS = [
  {
    icon: Eye,
    label: "Our vision",
    lead: "“Towards a humane, world-class metropolis”",
    text: "As a humane metropolis, Metropolitan Manila will become a livable and workable physical environment for all.",
  },
  {
    icon: Target,
    label: "Our mission",
    lead: "As a global-oriented metropolis, Metropolitan Manila will evolve into a major business and transaction center in the Asia-Pacific region.",
    text: "As a center of a growth polygon for Luzon Island, Metropolitan Manila will influence the creation of socio-economic opportunities in the areas beyond its political and administrative boundaries.",
  },
];

export const FRONTLINE_OFFICES = [
  {
    icon: TrafficCone,
    q: "Traffic Discipline Office",
    a: "To provide better management services resulting from a balanced integration of traffic education, engineering and enforcement services.",
  },
  {
    icon: Trash2,
    q: "Solid Waste Management Office",
    a: "To promote door to door garbage collection in all LGUs of Metro Manila as a means to achieve litter-free, garbage-free streets, sidewalks, vacant lots and waterways and as a tool in advancing proper collection of recyclable materials thereby reducing the amount of solid waste that would require land filling to the final disposal facilities that MMDA assures to provide.",
  },
  {
    icon: Waves,
    q: "Flood Control and Sewerage Management Office",
    a: "To prevent flooding in Metro Manila and to make all roads flood-free and passable to all types of vehicles and pedestrians at all times.",
  },
  {
    icon: HeartPulse,
    q: "Health, Public Safety and Environmental Protection Office",
    a: "To safeguard the health and sanitation of the region, enhance ecological balance and prevent, control and abate environmental pollution. To continuously implement programs, policies and procedures to achieve public safety, especially disaster preparedness for preventive or rescue operations during times of calamities and disasters.",
  },
];

export const PLEDGE = {
  tag: "PERFORMANCE PLEDGE",
  lead: "We, the officers and employees of the Metropolitan Manila Development Authority, commit to:",
  items: [
    "Serve the public efficiently with sincerity and utmost courtesy, Mondays to Fridays, 8:00 a.m. to 5:00 p.m., and if necessary, extend our services beyond office hours to immediately respond to the needs of the public.",
    "Promptly provide and deliver efficient and effective metro-wide services that are responsive to the needs of Metro Manilans pursuant to the mandates of MMDA under RA 7924.",
    "Ensure strict compliance with service standards, with written explanation for any delays in frontline services.",
    "Empower the public through 24/7 access to information on policies, activities, programs and projects through the website (www.mmda.gov.ph) and through hotline 136.",
  ],
  closing: "All these we pledge because YOU deserve the BEST.",
};

/* Image files live in public/images/services/ and public/images/projects/ (see public/images/README.md).
   `image` is the path WITHOUT the extension: .jpg, .png, .webp or .jpeg are all picked up automatically. */
export const SERVICE_AREAS = [
  {
    title: "Development Planning",
    image: "images/services/service-1",
    paragraphs: ["Includes the preparation of medium and long term development plans; the development evaluation and packaging of projects; investment programming and coordination as well as the monitoring of plans, program, project implementation."],
  },
  {
    title: "Transport and Traffic Management",
    image: "images/services/service-2",
    paragraphs: ["Includes the formulation, coordination and monitoring of policies, standards, programs and projects to rationalize the existing transport operations, infrastructure requirements, the use of thoroughfares; and promotion of safe and convenient movement of persons, goods; provision for the mass transport system and the institution of a system to regulate road users; administration and implementation of all traffic enforcement operations, traffic engineering services and traffic education programs, including the institution of a single ticketing system."],
  },
  {
    title: "Solid Waste Disposal and Management",
    image: "images/services/service-3",
    paragraphs: ["Includes formulation and implementation of policies, standards, programs and projects for proper and sanitary waste disposal. It will also involve the establishment and operation of sanitary landfill and related facilities and the implementation of other alternative programs intended to reduce, reuse, and recycle solid waste."],
  },
  {
    title: "Flood Control and Sewerage Management",
    image: "images/services/service-4",
    paragraphs: ["Includes the formulation and implementation of policies, standards, rules and regulations, programs and projects for an integrated flood control, drainage and sewerage system."],
  },
  {
    title: "Urban Renewal, Zoning and Land Use Planning and Shelter Services",
    image: "images/services/service-5",
    paragraphs: ["Includes the formulation, adoption and implementation of policies, standards, rules and regulations, programs and projects to rationalize and optimize urban land use and provide direction to urban growth and expansion, the rehabilitation and development of slum and blighted areas, the development of shelter and housing facilities and the provision of necessary social services."],
  },
  {
    title: "Health and Sanitation, Urban Protection and Pollution Control",
    image: "images/services/service-6",
    paragraphs: ["Includes the formulation and implementation of policies, rules and regulations, standards, programs and projects for the promotion and safeguarding of the health and sanitation of the region and for the enhancement of ecological balance and the prevention, control and abatement of environmental pollution."],
  },
  {
    title: "Public Safety",
    image: "images/services/service-7",
    paragraphs: ["Includes the formulation and implementation of programs and policies and procedures to achieve public safety, especially the preparedness for preventive or rescue operations during times of calamities and disasters such as conflagrations, earthquake, flood and tidal waves; and coordination and mobilization of resources and the implementation for rehabilitation and relief operations in coordination with national agencies concerned."],
  },
];

/* Optional per project: caption (shown on the photo) and link: { label, href } */
export const PROJECTS = [
  {
    title: "Metro Manila Intelligent Transportation Systems Project",
    image: "images/projects/project-1",
    // link: { label: "Visit the official project webpage", href: "" },
    paragraphs: [
      "A major collaboration between the Philippines and Japan aims to tackle Metro Manila’s severe urban traffic gridlock. Implemented jointly by the Metropolitan Manila Development Authority (MMDA) and the Japan International Cooperation Agency (JICA), the three-year technical cooperation project views traffic congestion not merely as a daily inconvenience but as a critical bottleneck to regional logistics, economic productivity, and daily mobility.",
      "To solve this challenge, the initiative shifts away from traditional reactive traffic management approaches to technology-based, data-centric systems to help optimize traffic flow and improve overall network performance.",
      "The project is currently launching pilot programs to test potential ITS solutions. Planned measures include deploying roadside smart poles with AI sensors and developing apps to create a coordinated, smart transit ecosystem that adapts to the region’s rapid growth.",
    ],
  },
  {
    title: "Environmental and Social Commitment Plan (ESCP)",
    image: "images/projects/project-2",
    paragraphs: [
      "Clean Metro Manila will serve as the first phase in the overall program called “Clean Philippines” Multiphase Programmatic Approach that builds on the Metro Manila 25-year Solid Waste Management Master Plan and the 10-year Road to Zero Waste (RZW) Framework. It aligns with the MMDA’s solid waste management mandate and aims to improve waste management in the 17 LGUs of Metro Manila. The project continues interventions from the Metro Manila Flood Management Project (MMFMP), which is supported by the World Bank and AIIB, to reduce waste in waterways. Clean Metro Manila will support the MMDA’s flagship initiative, “Road to Zero Waste” Program, as the MMDA plans to share and expand developed models and solutions, and incorporate them into regional programming, starting with the Metro Manila RZW Program, and eventually into national programming. Building on lessons learned, RZW seeks to facilitate the strengthening of linkages amongst national government agencies, private partners, communities, and other partners, as well as the harnessing of direct investments for solid waste management.",
    ],
  },
  {
    title: "Metro Manila Flood Management Project Phase 1 (MMFMP-P1)",
    image: "images/projects/project-3",
    paragraphs: [
      "The Metro Manila Flood Management Project is Phase 1 of the implementation of the Metro Manila Flood Management Master Plan (PHP 350 billion), approved by the government in 2012. The Master plan aims to reduce vulnerability to and to strengthen resilience against floods.",
      "It specifically addresses the structural measures to improve urban drainage in Metro Manila. It will be achieved through an integrated set of interventions to modernize existing pumping stations and make improvements to appurtenant infrastructure; construct new pumping stations to accommodate urban expansion; increase short-term water retention capacity in the drainage areas; reduce the volume of indiscriminately dumped solid waste into waterways; and support community-driven resettlement of Informal Settler Families (ISF) encroaching in easements for drains and waterways linked to the project pumping stations to safer in-city locations.",
    ],
  },
  {
    title: "MMDA–Sesame Street Partnership",
    image: "images/projects/project-4",
    paragraphs: [
      "The Metropolitan Manila Development Authority (MMDA) and Sesame Workshop, the nonprofit educational organization behind the iconic television series, have signed a three-year partnership to teach children about road safety, waste management, and public safety. The event was graced by Sesame Street characters Elmo and Cookie Monster.",
      "Children all over Metro Manila may now learn about road safety, waste management, and public safety in a fun manner with Sesame Street’s Elmo, Cookie Monster, Big Bird, and their friends, as the Metropolitan Manila Development Authority (MMDA) partners with Sesame Workshop, the nonprofit educational organization behind the iconic television series, for a three-year educational campaign for children. The partnership launch will take place at the Children’s Road Safety Park in Malate, Manila on March 18, 2019.",
      "The collaboration aims to teach kids the values of discipline and responsibility in the context of MMDA’s functions. MMDA believes Sesame Street is the ideal partner for this endeavor since the show pioneered the educational program format for kids.",
    ],
  },
  {
    title: "Development Planning: The MRT 7 Extension Project",
    image: "images/projects/project-5",
    paragraphs: [
      "The MRT Line 7 will shorten travel time (from the 3.5 hours to 1 hour), accommodate 350,000 passengers per day and be completed by 2020.",
      "The MRT 7 Extension project was endorsed by the Regional Development Council for National Capital Region (RDC-NCR) Infrastructure Committee to the RDC-NCR Proper.",
      "The Project is assigned to the Department of Transportation and Communication (DOTC) in coordination with the MMDA, concerned local government units and the RDC-NCR.",
      "It will benefit thousands of Metro Manila commuters who traverse across the boundaries of Quezon City and North Luzon and is estimated to take 3 years to complete.",
      "The project consists of a 22-kilometer, six-lane asphalt road that will connect the North Luzon Expressway to Tala, San Jose del Monte, Bulacan. It will run in a northeast direction traversing Quezon City and part of Caloocan City and ending at San Jose del Monte, Bulacan. It will have 14 stations.",
      "MRT 7 will be operated by the Universal LRT Corporation (ULC) under a Build-Gradual Transfer-Operate-and-Maintain Scheme.",
    ],
  },
  {
    title: "Pahayagan ng Bayan",
    image: "images/projects/project-6",
    caption: "Personnel of PAS-PIO installing tarpaulins in MMDA Pahayagan ng Bayan along Metro Manila.",
    paragraphs: [
      "The Pahayagan ng Bayan is a public service announcement tool of the Agency where advertising collaterals of events, projects and activities of various national and local government units in Metro Manila as well as non-government or civic organizations are posted.",
      "These are steel pylons, measuring 20 ft. high and 6 ft. wide, strategically-placed on different areas in Metro Manila.",
      "The advertisement of the events, printed on tarpaulins, are posted on the pylons for a maximum of three months.",
      "As of Dec. 1, 2016, there are 114 Pahayagan ng Bayan pylons on the stretch of EDSA, C-5, Roxas Blvd., NAIA Road, Ortigas, Marcos Highway, Magsaysay Blvd. and Quezon Avenue.",
      "The maintenance and supervision of the use of the Pahayagan ng Bayan is under the Public Information Office of the MMDA.",
    ],
  },
];

export const ORG_ROWS = ["Agency leadership", "Offices & service units", "Organizational chart"];

export const ORG_DOCS = [
  { icon: FileText, title: "Agency profile & mandate", desc: "Draft document entry • Official source to be added" },
  { icon: FileText, title: "Organizational chart", desc: "Draft document entry • Approved chart to be added" },
  { icon: FileText, title: "MMDA Citizen’s Charter (2024)", desc: "Reference title retained from Services & Resources" },
  { icon: ExternalLink, title: "Transparency & Freedom of Information", desc: "Proposed link • Verify destination before publication" },
];
