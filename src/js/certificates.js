// Certificate list for certificates.html (rendered into static HTML at build time).
// `file` is relative to src/public/ and must never be renamed: these URLs are shared directly.
const infosec = 'Infosec IQ';
const awsTc = 'AWS Training & Certification';

export default [
  {
    group: 'Cloud & AI',
    items: [
      { file: 'img/certificates/aws-certified-developer-associate_2026-11-12.jpg', title: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services', date: '2026-11-12' },
      { file: 'img/certificates/aws-partnercast-sagemaker-unified-platform_2026-11-12.jpg', title: 'PartnerCast: SageMaker Unified Platform Deep Dive', issuer: awsTc, date: '2026-11-12' },
      { file: 'img/certificates/aws-transform-learning-plan-partner_2026-10-13.jpg', title: 'AWS Transform Learning Plan (Partner)', issuer: awsTc, date: '2026-10-13' },
      { file: 'img/certificates/aws-agentic-ai-foundational-learning-plan_2026-10-09.jpg', title: 'Agentic AI Foundational Learning Plan – Technical Professionals', issuer: awsTc, date: '2026-10-09' },
      { file: 'img/certificates/claude-certified-developer-foundations_2026-09-30.jpg', title: 'Claude Certified Developer – Foundations', issuer: 'Anthropic', date: '2026-09-30' },
      { file: 'img/certificates/aws-partner-accreditation-technical_2025-11-06.jpg', title: 'AWS Partner: Accreditation (Technical)', issuer: awsTc, date: '2025-11-06' },
      { file: 'img/certificates/aws-certified-cloud-practitioner_2025-05-08.jpg', title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', date: '2025-05-08' },
    ],
  },
  {
    group: 'Development',
    items: [
      { file: 'img/certificates/udemy-ultimate-aws-developer-associate_2026-11-23.jpg', title: 'Ultimate AWS Certified Developer Associate (DVA-C02)', issuer: 'Udemy · Stephane Maarek', date: '2026-11-23' },
      { file: 'img/certificates/udemy-ultimate-aws-cloud-practitioner_2025-02-27.jpg', title: 'Ultimate AWS Certified Cloud Practitioner (CLF-C02)', issuer: 'Udemy · Stephane Maarek', date: '2025-02-27' },
      { file: 'img/certificates/udemy-nextjs-openai-2024_2024-08-22.jpg', title: 'Next.js & OpenAI – 2024 Edition', issuer: 'Udemy · John Smilga', date: '2024-08-22' },
      { file: 'img/certificates/nextjs14_udemy.jpeg', title: 'Next.js 14 & React – The Complete Guide', issuer: 'Udemy', date: '2024-06-18' },
      { file: 'img/certificates/Coursera-Learning-how-to-learn.jpg', title: 'Learning How to Learn', issuer: 'Coursera · Deep Teaching Solutions', date: '2023-05-21' },
    ],
  },
  {
    group: 'Security: OWASP Top 10',
    items: [
      { file: 'img/certificates/OWASP_Top10_Insufficient_Logging_and_Monitoring_09.11.23.jpg', title: 'Insufficient Logging and Monitoring', issuer: infosec, date: '2023-11-09' },
      { file: 'img/certificates/OWASP_Top10_Insecure Deserialization_05.09.23.jpg', title: 'Insecure Deserialization', issuer: infosec, date: '2023-09-05' },
      { file: 'img/certificates/OWASP_Top10_Cross_Site_Scripting_(XSS).jpg', title: 'Cross-Site Scripting (XSS)', issuer: infosec, date: '2023-08-01' },
      { file: 'img/certificates/OWASP_Top10_Security_Misconfiguration_03.07.23.jpg', title: 'Security Misconfiguration', issuer: infosec, date: '2023-07-03' },
      { file: 'img/certificates/OWASP_Top10_Broken_Access_Control_01.06.23.jpg', title: 'Broken Access Control', issuer: infosec, date: '2023-06-01' },
      { file: 'img/certificates/course_completion_certificate_02.05.23.jpg', title: 'XML External Entities (XXE)', issuer: infosec, date: '2023-05-02' },
      { file: 'img/certificates/course_completion_certificate1_03.04.23.jpg', title: 'Sensitive Data Exposure', issuer: infosec, date: '2023-04-03' },
      { file: 'img/certificates/course_completion_certificate_03.03.23.jpg', title: 'Broken Authentication', issuer: infosec, date: '2023-03-03' },
      { file: 'img/certificates/course_completion_certificate2_06.02.23.jpg', title: 'Injection', issuer: infosec, date: '2023-02-06' },
    ],
  },
  {
    group: 'Security awareness',
    items: [
      { file: 'img/certificates/course_completion_certificate_03.04.23.jpg', title: 'Safe Web Browsing: Identity Theft', issuer: infosec, date: '2023-04-03' },
      { file: 'img/certificates/course_completion_certificate2_03.03.23.jpg', title: 'Travel Security', issuer: infosec, date: '2023-03-03' },
      { file: 'img/certificates/course_completion_certificate_06.02.23.jpg', title: 'Phishing (2022)', issuer: infosec, date: '2023-02-06' },
      { file: 'img/certificates/course_completion_certificate_04.01.23.jpg', title: 'Insider Threats', issuer: infosec, date: '2023-01-04' },
      { file: 'img/certificates/course_completion_certificate_05.12.22.jpg', title: 'Safe Web Browsing', issuer: infosec, date: '2022-12-05' },
      { file: 'img/certificates/course_completion_certificate_18.11.22.jpg', title: 'Security Awareness Training: OWASP', issuer: infosec, date: '2022-11-18' },
      { file: 'img/certificates/course_completion_certificate_07.11.22.jpg', title: 'Incident Response', issuer: infosec, date: '2022-11-07' },
      { file: 'img/certificates/course_completion_certificate_14.10.22.jpg', title: 'Underprotected APIs', issuer: infosec, date: '2022-10-14' },
      { file: 'img/certificates/course_completion_certificate_04.10.22.jpg', title: 'Phishing Reinforcement', issuer: infosec, date: '2022-10-04' },
      { file: 'img/certificates/course_completion_certificate2_04.10.22.jpg', title: 'Removable Media', issuer: infosec, date: '2022-10-04' },
      { file: 'img/certificates/course_completion_certificate_15.09.22.jpg', title: 'Sensitive Data Exposure', issuer: infosec, date: '2022-09-15' },
      { file: 'img/certificates/course_completion_certificate_05_09_22.jpg', title: 'Working Remotely', issuer: infosec, date: '2022-09-05' },
      { file: 'img/certificates/course_completion_certificate_15.08.22.jpg', title: 'Physical Security', issuer: infosec, date: '2022-08-15' },
      { file: 'img/certificates/course_completion_certificate_08.08.22.jpg', title: 'Insufficient Attack Protection', issuer: infosec, date: '2022-08-08' },
      { file: 'img/certificates/CSRF_12.07.22.jpg', title: 'Cross-Site Request Forgery (CSRF)', issuer: infosec, date: '2022-07-12' },
      { file: 'img/certificates/course_completion_certificate_08.06.22.jpg', title: 'Privacy by Design', issuer: infosec, date: '2022-06-08' },
      { file: 'img/certificates/course_completion_certificate_13.04.22.jpg', title: 'Security Misconfiguration', issuer: infosec, date: '2022-04-13' },
    ],
  },
  {
    group: 'Languages',
    items: [
      { file: 'img/eng_certificates/ENGin_Certificate_1_year.jpg', title: 'One year of conversation practice', issuer: 'ENGin', date: '2024-06-27' },
      { file: 'img/certificates/yedyni-ukrainian-grammar_2024-03-11.jpg', title: 'Ukrainian grammar course (60 hours)', issuer: 'Yedyni · Ukrainian Humanitarian Platform', date: '2024-03-11' },
      { file: 'img/eng_certificates/englishdom_upper_intermediate_18.11.23.jpg', title: 'Upper-Intermediate', issuer: 'Englishdom', date: '2023-11-18' },
      { file: 'img/certificates/Certificate-AEC_Oleksandr_Morozov.jpg', title: 'Advanced level (168 hours)', issuer: 'American English Center', date: '2023-02-15' },
    ],
  },
];
