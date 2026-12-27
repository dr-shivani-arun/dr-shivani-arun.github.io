// Career, education and recognition. Edit this file to update the About and Experience pages.
export const email = 'drshivania07@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/shivani-arun/';
export const orcid = 'https://orcid.org/0009-0004-1078-6307';

export type Track = 'Research and programmes' | 'Clinic and care';
export interface Role {
  title: string;
  org: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, leave out for a current role
  place: string;
  type: string;
  track: Track;
  bullets: string[];
}

export const roles: Role[] = [
  {
    title: 'Senior Project Associate',
    org: 'Isaac Centre for Public Health, Indian Institute of Science (IISc)',
    start: '2026-06',
    place: 'Bengaluru',
    type: 'Full-time',
    track: 'Research and programmes',
    bullets: ['Leads public health research projects and contributes to multidisciplinary public health initiatives at IISc.'],
  },
  {
    title: 'Project Coordinator',
    org: 'NIMHANS',
    start: '2025-12',
    end: '2026-05',
    place: 'Bengaluru',
    type: 'Full-time',
    track: 'Research and programmes',
    bullets: [
      'Coordinated district-level planning, delivery and monitoring of a mental health promotion programme.',
      'Liaised with government departments, district officials, counsellors and implementation partners.',
      'Supported training, supervision, reporting and documentation.',
      'Used programme data and periodic reviews to find gaps and improve implementation.',
    ],
  },
  {
    title: 'Research Consultant',
    org: 'Institute of Public Health, Bengaluru',
    start: '2025-10',
    end: '2025-12',
    place: 'Bengaluru',
    type: 'Full-time',
    track: 'Research and programmes',
    bullets: [
      'Drove development of an oral health MOOC designed to upskill 500+ frontline health workers across multiple regions.',
      'Conducted needs assessments, literature reviews and evidence synthesis to shape a curriculum aligned with WHO guidelines and NCD prevention strategies.',
      'Worked with public health experts, educators and technologists to create interactive e-learning content.',
      'Used learner data and stakeholder feedback to refine the content.',
    ],
  },
  {
    title: 'Research Intern',
    org: 'Institute of Public Health, Bengaluru',
    start: '2025-06',
    end: '2025-08',
    place: 'Bengaluru',
    type: 'Internship',
    track: 'Research and programmes',
    bullets: [
      'Helped design and evaluate a public health policy project, presenting recommendations to stakeholders for 3+ community initiatives.',
      'Contributed to 5+ e-learning modules for frontline health workers, extending training outreach across 5 regions.',
      'Mapped disease incidence in QGIS from more than 1,000 survey responses.',
    ],
  },
  {
    title: 'Research Fellow',
    org: 'Grassroots Research And Advocacy Movement (GRAAM)',
    start: '2024-06',
    end: '2024-11',
    place: 'Mysuru',
    type: 'Part-time, hybrid',
    track: 'Research and programmes',
    bullets: [
      'Conducted field assessments and facilitated focus group discussions with 30+ community members.',
      'Supported data collection, analysis and reporting for governance and sustainable development projects.',
      'Worked with multidisciplinary teams on recommendations for policy dialogues.',
    ],
  },
  {
    title: 'Research Intern',
    org: 'DrMudhiwalla',
    start: '2024-04',
    end: '2024-05',
    place: 'India',
    type: 'Internship',
    track: 'Research and programmes',
    bullets: ['Reviewed scientific papers and wrote clear summaries to support evidence-based decisions and community health advocacy.'],
  },
  {
    title: 'Intern',
    org: 'National Human Rights Commission of India',
    start: '2024-02',
    end: '2024-02',
    place: 'Remote',
    type: '15-day internship',
    track: 'Research and programmes',
    bullets: [
      'Contributed to “Empowering Inclusion: A Study on Mental Disability Rights and Social Justice”.',
      'Made field visits to police stations and homes supporting children with special needs.',
    ],
  },
  {
    title: 'Health Counselor',
    org: 'LiveAltlife',
    start: '2023-05',
    end: '2023-08',
    place: 'Bengaluru',
    type: 'Full-time',
    track: 'Clinic and care',
    bullets: [
      'Counselled 100+ people on diabetes awareness, management and lifestyle change.',
      'Developed and delivered culturally sensitive sessions on diabetes prevention.',
    ],
  },
  {
    title: 'Freelance Dentist',
    org: 'Dent-O',
    start: '2022-11',
    end: '2023-03',
    place: 'Bengaluru',
    type: 'Freelance',
    track: 'Clinic and care',
    bullets: [
      'Delivered oral health education and preventive care at school dental camps reaching 200+ children.',
      'Conducted screenings and developed oral health materials for children and families.',
    ],
  },
  {
    title: 'Senior Associate',
    org: 'OnPoint Healthcare Partners',
    start: '2022-01',
    end: '2022-08',
    place: 'Bengaluru',
    type: 'Full-time',
    track: 'Clinic and care',
    bullets: ['Managed medical documentation and clinical data supporting US healthcare operations.'],
  },
  {
    title: 'Dental Intern',
    org: 'Rajarajeswari Dental College and Hospital',
    start: '2020-12',
    end: '2021-12',
    place: 'Bengaluru',
    type: 'Internship',
    track: 'Clinic and care',
    bullets: ['Completed a clinical internship in dentistry with hands-on patient care.'],
  },
];

export const education = [
  { short: 'Master of Public Health', degree: 'Master of Public Health (MPH)', org: 'JSS Academy of Higher Education & Research, Mysuru', start: '2023-10', end: '2025-10', note: 'University gold medalist' },
  { short: 'Social Entrepreneurship Program', degree: 'Joint Social Entrepreneurship Program', org: 'University of Arkansas', start: '2025-02', end: '2025-05', note: '' },
  { short: 'Data analysis programme', degree: 'STC Program on Data Analysis', org: 'Science Tech Institute, Lucknow', start: '2024-06', end: '2024-07', note: '' },
  { short: 'PG Diploma, Clinical Research', degree: 'Post Graduate Diploma in Clinical Research & Data Management', org: 'Icbio', start: '2023-04', end: '2023-09', note: '' },
  { short: 'Bachelor of Dental Surgery', degree: 'Bachelor of Dental Surgery (BDS)', org: 'Rajiv Gandhi University of Health Sciences', start: '2016-10', end: '2021-12', note: 'College topper and gold medalist. Editor of the college annual magazine.' },
];

export const awards: { year: string; name: string; detail: string; href?: string }[] = [
  { year: '2026', name: 'Third place, poster presentation', detail: 'TREAT-DM International Conference, held at IISc by Diacon CURE Trust and Longevity India', href: '/research/diabetes-prevention-attitudes' },
  { year: '2026', name: 'Winning team, One Health concept note challenge', detail: 'Isaac Centre for Public Health, Indian Institute of Science' },
  { year: '2025', name: 'University Gold Medal, MPH', detail: 'JSS Academy of Higher Education & Research' },
  { year: '2021', name: 'College Topper and Gold Medal, BDS', detail: 'Rajiv Gandhi University of Health Sciences' },
  { year: '2021', name: 'Dr C L Sathish Babu Award', detail: 'Indian Prosthodontic Society, for the highest marks in Prosthodontics in the final year of BDS' },
  { year: '2017–20', name: 'University topper in three subjects', detail: 'Prosthodontics (2020), General Surgery (2018) and Pharmacology (2017)' },
];

export const certifications = [
  { date: 'Jul 2026', name: 'Lifetime member, One Health Network of India', org: 'Public Health Foundation of India' },
  { date: 'Apr 2026', name: 'Systematic Review and Meta-Analysis', org: 'JSS Academy of Higher Education & Research' },
  { date: 'Jul 2025', name: 'NVivo for Qualitative Study', org: 'Udemy' },
  { date: 'Jun 2025', name: 'Lifestyle Medicine and Food as Medicine Essentials', org: 'American College of Lifestyle Medicine' },
  { date: 'Sep 2024', name: 'Palliative Care and Support', org: 'NIMHANS' },
  { date: 'Jun 2024', name: 'Research Methodology; ERDAS Imagine', org: 'JSS Academy of Higher Education & Research' },
  { date: 'Feb 2024', name: 'Research Methodology', org: 'Indian Council of Social Science Research' },
  { date: 'Dec 2023', name: 'Licensed Dental Practitioner', org: 'Karnataka State Dental Council' },
  { date: 'Oct 2023', name: 'Research Methods in Health Promotion', org: 'NPTEL' },
  { date: 'Oct 2023', name: 'Basics of Health Promotion and Educational Intervention', org: 'IIT Kharagpur' },
];

export const skills = [
  { group: 'Research', items: 'Systematic reviews, meta-analysis, policy analysis, programme evaluation, qualitative research' },
  { group: 'Tools', items: 'SPSS, R, QGIS, ERDAS Imagine, NVivo, MS Office' },
  { group: 'Programmes', items: 'MOOC development, curriculum design, community health, capacity building' },
  { group: 'Communication', items: 'Scientific writing, data visualisation, stakeholder engagement, training' },
];

export const interests = [
  { title: 'AI in mental health', text: 'Safe, evidence-based use of AI in mental health care, with attention to Indian languages, frontline workers and crisis referral.' },
  { title: 'Oral health and systemic disease', text: 'The two-way link between oral health and non-communicable diseases, with a focus on community oral health promotion.' },
  { title: 'Digital health education', text: 'Evidence-based online learning for frontline health workers across diverse regions.' },
  { title: 'Spatial epidemiology', text: 'Mapping disease incidence with QGIS to inform targeted public health interventions.' },
  { title: 'Health equity', text: 'Participatory research and policy engagement with vulnerable and underserved populations.' },
  { title: 'Mental health and social justice', text: 'Mental disability rights, social inclusion and youth-centred programme implementation.' },
];

const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = (ym: string) => `${M[+ym.slice(5) - 1]} ${ym.slice(0, 4)}`;
export const span = (start: string, end?: string) =>
  !end ? `${fmt(start)} – present` : start === end ? fmt(start) : start.slice(0, 4) === end.slice(0, 4) ? `${fmt(start).slice(0, 3)} – ${fmt(end)}` : `${fmt(start)} – ${fmt(end)}`;
