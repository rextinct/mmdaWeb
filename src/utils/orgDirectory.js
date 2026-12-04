/* Directory data for the About page card "MM Council and Link Agencies".

   HOW TO ADD OR CHANGE SOMEONE
   1. Put the photo in the matching folder, named exactly as the row's `file`:
        public/images/mmCouncil/member1.jpg      (council)
        public/images/linkAgencies/agency1.jpg   (agencies / LGU logos)
      .jpg, .png, .webp and .jpeg all work.
   2. Add or edit the row below. `file` is the photo name WITHOUT the extension.
   Static folders cannot be scanned by the browser, so this list is the manifest.
   Verify names, positions and phone numbers against the official MMDA source before publishing. */

const TRUNK = "(632) 8931-50-01";
const build = (prefix, start, list, map) => list.map((row, i) => ({ file: `${prefix}${start + i}`, ...map(row) }));

const mayor = ([name, area, ...contact]) => ({ name, role: "Mayor", area, contact });
const official = ([name, role, area]) => ({ name, role, area, contact: [] });
const rep = ([name, area, local, direct, extra]) => ({
  name, role: "Representative", area,
  contact: extra || [local && `${TRUNK} loc. ${local}`, direct && `Direct ${direct}`].filter(Boolean),
});
const agency = ([name, role]) => ({ name, role, contact: [] });

/* ---------- MM Council: images in public/images/mmCouncil/ ---------- */
const MAYORS = build("member", 1, [
  ["Carmelita A. Abalos", "Mandaluyong City", "(632) 8532-23-32", "citymayor@mandaluyong.gov.ph", "https://www.mandaluyong.gov.ph"],
  ["April T. Aguilar", "Las Piñas City", "(632) 8871-43-43"],
  ["Francisco Moreno – Domagoso", "City of Manila", "(632) 8527-49-20 / 8527-49-91"],
  ["Josefina G. Belmonte", "Quezon City", "(632) 8988-42-42 loc. 8300", "mayorbelmonte@gmail.com"],
  ["Maria Lourdes Binay – Angeles", "Makati City", "(632) 8870-10-00", "makati.gov.ph"],
  ["Gerald S. German III", "Municipality of Pateros", "(632) 8641-10-90 / 8641-07-18", "8642-33-90 / 8640-11-65", "isangpateros@gmail.com"],
  ["Weslie Gatchalian", "Valenzuela City", "(632) 8291-30-69"],
  ["Francisco Javier M. Zamora", "San Juan City", "(632) 8477-00-64", "mayorfranciszamora.sanjuancity@gmail.com"],
  ["Victor Maria Regis N. Sotto", "Pasig City", "(632) 8643-11-11", "https://www.pasigcity.gov.ph/"],
  ["Rozzano Rufino Biazon", "Muntinlupa City", "(632) 8862-64-64 loc. 135", "8862-64-36 / 8862-2525"],
  ["Marjorie Ann A. Teodoro", "Marikina City", "(632) 8646-52-77", "mayorsofficemarikina@yahoo.com"],
  ["Dale R. Malapitan", "Caloocan City", "(632) 8288-88-10"],
  ["Edwin De Leon Olivarez", "Parañaque City", "(632) 8826-00-11"],
  ["John Reynald M. Tiangco", "City of Navotas"],
  ["Maria Laarni Cayetano", "Taguig City", "(632) 8555-7800", "https://www.taguig.gov.ph"],
  ["Imelda G. Calixto-Rubiano", "Pasay City", "(632) 8551-1974"],
  ["Jeannie Sandoval", "Malabon City", "(632) 8281-49-99"],
], mayor);

const OFFICIALS = build("member", 18, [
  ["Angelo E. Agcaoili", "President, Vice Mayors League"],
  ["Carolyn C. Cunanan", "President, Councilors League"],
  ["Giovanni Lopez", "Acting Secretary", "Department of Transportation"],
  ["Vivencio “VINCE” Dizon", "Secretary", "Department of Public Works and Highways"],
  ["Maria Esperanza Christina Garcia Frasco", "Secretary", "Department of Tourism"],
  ["Kim Robert C. De Leon", "Acting Secretary", "Department of Budget and Management"],
  ["Engr. Jose Ramon “Ping” P. Aliling", "Secretary", "Department of Human Settlements and Urban Development (DHSUD)"],
  ["Anthony Abellada Aberin", "PMGen.", "National Capital Region Police Office"],
], official);

const REPS = build("member", 26, [
  ["Oscar G. Malapitan", "Caloocan City, 1st District", "7407", "8931-59-11"],
  ["Edgar R. Erice", "Caloocan City, 2nd District", "7326", "8931-52-49"],
  ["Dean Asistio", "Caloocan City, 3rd District", "7326", "8931-52-49"],
  ["", "Makati City, 1st District", "7333", "8931-65-61"], // name not shown in the source screenshot
  ["Dennis Almario", "Makati City, 2nd District", "7323", "8931-51-93"],
  ["Ernesto M. Dionisio Jr.", "Manila City, 1st District", "7051", "8951-89-74"],
  ["Rolando M. Valeriano", "Manila City, 2nd District", "7012", "8951-89-48"],
  ["Joel R. Chua", "Manila City, 3rd District", "7408", "8931-55-01"],
  ["Giselle Mary L. Maceda", "Manila City, 4th District", "7408", "8931-55-01"],
  ["William Irwin Tieng", "Manila City, 5th District", "7039", "8951-09-18"],
  ["Bienvenido M. Abante Jr.", "Manila City, 6th District", "7960", "8442-38-93"],
  ["Marcelino Teodoro", "Marikina City, 1st District", "7213", "8931-58-13"],
  ["Miro Quimbo", "Marikina City, 2nd District", "7348", "8931-54-22"],
  ["Alexandria “Queenie” Gonzales", "Mandaluyong City, Lone District", null, null, ["(632) 8534-26-01 / 8532-02-62", "congressman@mandaluyong.gov.ph"]],
  ["Mark Anthony G. Santos", "Las Piñas City, Lone District", "7206", "8931-63-11"],
  ["Jaime R. Fresnedi", "Muntinlupa City, Lone District", "7996", "8442-42-05"],
  ["Antolin “Lenlen” Oreta III", "Malabon City, Lone District", "7264", "8931-57-12"],
  ["Antonino G. Calixto", "Pasay City, Lone District", null, null, ["(632) 8556-2560 / 8932-0299"]],
  ["Roman T. Romulo", "Pasig City, Lone District", "7057", "8951-86-69"],
  ["Ysabel Maria J. Zamora", "San Juan City, Lone District", "7972", "844-24-032"],
  ["Tobias Reynald M. Tiangco", "Navotas City, Lone District", "7970", "8442-40-29"],
  ["Eric L. Olivarez", "Parañaque City, 1st District", null, "8931-63-69"],
  ["Brian Raymund S. Yamsuan", "Parañaque City, 2nd District", "7098", "8952-62-64"],
  ["Juan Carlos Atayde", "Quezon City, 1st District", "7988", "8442-41-54"],
  ["Ralph Wendell Tulfo Jr.", "Quezon City, 2nd District", "7320", "8931-51-16"],
  ["Franz Pumaren", "Quezon City, 3rd District", "7268", "8931-51-82"],
  ["Marvin C. Rillo", "Quezon City, 4th District", "7932", "8442-43-99"],
  ["Patrick Michael Vargas", "Quezon City, 5th District", "7033", "8951-08-92"],
  ["Mar. Victoria Co-Pilar", "Quezon City, 6th District", "7234", "8931-63-17"],
  ["Kenneth Gatchalian", "Valenzuela City, 1st District", "79360", "8442-39-83"],
  ["Gerald Galang", "Valenzuela City, 2nd District", "7270", "8931-73-27"],
  ["Ricardo S. Cruz Jr.", "Taguig City – Pateros, 1st District", "7248", "8931-56-91"],
  ["Jorge Daniel Bocobo", "Taguig City, 2nd District", "7011", "8951-88-91"],
], rep);

export const COUNCIL = {
  key: "council",
  title: "MM Council",
  subtitle: "Metro Manila mayors, league presidents, national officials, and congressional representatives",
  folder: "images/mmCouncil",
  groups: [
    { label: "Mayors", fit: "cover", members: MAYORS },
    { label: "Other members", fit: "cover", members: OFFICIALS },
    { label: "Congressmen", fit: "cover", members: REPS },
  ],
};

/* ---------- Link Agencies: images in public/images/linkAgencies/ ---------- */
const LGUS = build("agency", 1, [
  ["Caloocan City", "City government"], ["Valenzuela City", "City government"], ["Malabon City", "City government"],
  ["Navotas City", "City government"], ["Quezon City", "City government"], ["Marikina City", "City government"],
  ["Manila City", "City government"], ["San Juan City", "City government"], ["Mandaluyong City", "City government"],
  ["Pasig City", "City government"], ["Makati City", "City government"], ["Municipality of Pateros", "Municipal government"],
  ["Taguig City", "City government"], ["Pasay City", "City government"], ["Parañaque City", "City government"],
  ["Las Piñas City", "City government"], ["Muntinlupa City", "City government"],
], agency);

const NATIONAL = build("agency", 18, [
  ["Office of the President"],
  ["Official Gazette"],
  ["LTFRB", "Land Transportation Franchising and Regulatory Board"],
  ["LTO", "Land Transportation Office"],
  ["DENR", "Department of Environment and Natural Resources"],
  ["Department of National Defense"],
  ["DOH", "Department of Health"],
  ["DOST", "Department of Science and Technology"],
  ["DOTr", "Department of Transportation"],
  ["DPWH", "Department of Public Works and Highways"],
  ["DSWD", "Department of Social Welfare and Development"],
  ["HUDCC", "Housing and Urban Development Coordinating Council"],
  ["ANMC21", "Asian Network of Major Cities 21"],
], agency);

export const AGENCIES = {
  key: "agencies",
  title: "Link Agencies",
  subtitle: "Local government units and national agencies that work with MMDA",
  folder: "images/linkAgencies",
  groups: [
    { label: "Local government units", fit: "contain", members: LGUS },
    { label: "Government agencies", fit: "contain", members: NATIONAL },
  ],
};
