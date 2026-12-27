// Career, education and recognition. Edit this file to update the CV page.
// Keep each role to one line, and only list work she has done herself.
export const email = 'drshivania07@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/shivani-arun/';
export const orcid = 'https://orcid.org/0009-0004-1078-6307';

export interface Role {
  title: string;
  org: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, leave out for a current role
  place: string;
  track: 'Public health' | 'Clinical';
  summary: string;
}

export const roles: Role[] = [
  { title: 'Senior Project Associate', org: 'Isaac Centre for Public Health, Indian Institute of Science (IISc)', start: '2026-06', place: 'Bengaluru', track: 'Public health', summary: '' },
  { title: 'Project Coordinator', org: 'NIMHANS', start: '2025-12', end: '2026-05', place: 'Bengaluru', track: 'Public health', summary: 'Coordinated a mental health promotion programme at district level with government departments, counsellors and partner organisations.' },
  { title: 'Research Consultant', org: 'Institute of Public Health, Bengaluru', start: '2025-10', end: '2025-12', place: 'Bengaluru', track: 'Public health', summary: 'Worked on an online oral health course for frontline health workers, from needs assessment to content.' },
  { title: 'Research Intern', org: 'Institute of Public Health, Bengaluru', start: '2025-06', end: '2025-08', place: 'Bengaluru', track: 'Public health', summary: 'Mapped more than 1,000 health survey responses in QGIS and helped evaluate a public health policy project.' },
  { title: 'Research Fellow', org: 'Grassroots Research And Advocacy Movement (GRAAM)', start: '2024-06', end: '2024-11', place: 'Mysuru', track: 'Public health', summary: 'Carried out field assessments and ran focus groups with more than 30 community members.' },
  { title: 'Research Intern', org: 'DrMudhiwalla', start: '2024-04', end: '2024-05', place: 'India', track: 'Public health', summary: 'Reviewed and summarised scientific papers.' },
  { title: 'Intern', org: 'National Human Rights Commission of India', start: '2024-02', end: '2024-02', place: 'Remote', track: 'Public health', summary: 'Contributed to a study on mental disability rights during a 15-day internship.' },
  { title: 'Health Counselor', org: 'LiveAltlife', start: '2023-05', end: '2023-08', place: 'Bengaluru', track: 'Clinical', summary: 'Counselled more than 100 people on diabetes and lifestyle change.' },
  { title: 'Freelance Dentist', org: 'Dent-O', start: '2022-11', end: '2023-03', place: 'Bengaluru', track: 'Clinical', summary: 'Screened and taught oral care at school dental camps that reached more than 200 children.' },
  { title: 'Senior Associate', org: 'OnPoint Healthcare Partners', start: '2022-01', end: '2022-08', place: 'Bengaluru', track: 'Clinical', summary: 'Managed medical documentation for US healthcare providers.' },
  { title: 'Dental Intern', org: 'Rajarajeswari Dental College and Hospital', start: '2020-12', end: '2021-12', place: 'Bengaluru', track: 'Clinical', summary: '' },
];

export const education = [
  { degree: 'Master of Public Health (MPH)', org: 'JSS Academy of Higher Education & Research, Mysuru', start: '2023-10', end: '2025-10', note: 'University gold medalist' },
  { degree: 'Post Graduate Diploma in Clinical Research & Data Management', org: 'Icbio', start: '2023-04', end: '2023-09', note: '' },
  { degree: 'Bachelor of Dental Surgery (BDS)', org: 'Rajiv Gandhi University of Health Sciences', start: '2016-10', end: '2021-12', note: 'College topper and gold medalist' },
];

export const awards: { year: string; name: string; detail: string; href?: string }[] = [
  { year: '2026', name: 'Third place, poster presentation', detail: 'TREAT-DM International Conference, IISc', href: '/research/diabetes-prevention-attitudes' },
  { year: '2026', name: 'Winning team, One Health concept note challenge', detail: 'Isaac Centre for Public Health, IISc' },
  { year: '2025', name: 'University Gold Medal, MPH', detail: 'JSS Academy of Higher Education & Research' },
  { year: '2021', name: 'College Topper and Gold Medal, BDS', detail: 'Rajiv Gandhi University of Health Sciences' },
  { year: '2021', name: 'Dr C L Sathish Babu Award', detail: 'Indian Prosthodontic Society, for the highest marks in Prosthodontics' },
];

// Shown on the home page. Keep to work she did herself.
export const projects = [
  { year: '2025', name: 'Online oral health course for frontline health workers', org: 'Institute of Public Health, Bengaluru', detail: 'Reviewed the evidence, assessed training needs and helped write modules for a course (MOOC) meant to reach more than 500 health workers.' },
  { year: '2025', name: 'Mapping disease from community survey data', org: 'Institute of Public Health, Bengaluru', detail: 'Used QGIS to map disease incidence from more than 1,000 survey responses.' },
  { year: '2024', name: 'Community participation in local development', org: 'GRAAM, Mysuru', detail: 'Ran focus groups with more than 30 residents to identify their main social and environmental concerns.' },
  { year: '2024', name: 'Mental disability rights and social justice', org: 'National Human Rights Commission of India', detail: 'Contributed to the study “Empowering Inclusion”, with visits to police stations and homes supporting children with special needs.' },
];

export const credentials = [
  { date: 'Jul 2026', name: 'Lifetime member', org: 'One Health Network of India' },
  { date: 'Dec 2023', name: 'Licensed Dental Practitioner', org: 'Karnataka State Dental Council' },
];

export const software = 'SPSS, R, QGIS, NVivo, ERDAS Imagine';

const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (ym: string) => `${M[+ym.slice(5) - 1]} ${ym.slice(0, 4)}`;
export const span = (start: string, end?: string) =>
  !end ? `${fmt(start)} – present` : start === end ? fmt(start) : start.slice(0, 4) === end.slice(0, 4) ? `${fmt(start).slice(0, 3)} – ${fmt(end)}` : `${fmt(start)} – ${fmt(end)}`;
