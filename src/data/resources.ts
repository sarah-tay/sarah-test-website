import { Resource, Section, Newsletter } from '../types';

const violetResources: Resource[] = [
  // Product overviews and scientific abstracts
  {
    id: 'violet-intro',
    title: 'Introduction to Violet',
    description: 'A comprehensive overview of VIOLET, its purpose, and clinical applications',
    type: 'Guide',
    section: 'Product overviews and scientific abstracts',
    product: 'VIOLET',
  },
  {
    id: 'violet-research-use-cases',
    title: 'Research & Product Use Cases',
    description: 'Scientific evidence and research applications for VIOLET',
    type: 'Guide',
    section: 'Product overviews and scientific abstracts',
    product: 'VIOLET',
  },
  {
    id: 'violet-videos-dan',
    title: 'Videos of Dan',
    description: 'Recorded presentations and educational videos featuring Dan',
    type: 'Video',
    section: 'Product overviews and scientific abstracts',
    product: 'VIOLET',
  },
  // Clinical use cases and sample reports
  {
    id: 'violet-clinical-use-cases',
    title: 'Clinical Use Cases',
    description: 'Real-world scenarios demonstrating when and how to use VIOLET in practice',
    type: 'Guide',
    section: 'Clinical use cases and sample reports',
    product: 'VIOLET',
  },
  {
    id: 'violet-sample-report',
    title: 'Sample Violet Report',
    description: 'Example VIOLET report to help interpret outputs and results',
    type: 'PDF',
    section: 'Clinical use cases and sample reports',
    product: 'VIOLET',
  },
  // Key talking points and patient FAQs
  {
    id: 'violet-key-messages',
    title: 'Key Messages for Talking to Patients',
    description: 'Essential talking points for patient consultations',
    type: 'Guide',
    section: 'Key talking points and patient FAQs',
    product: 'VIOLET',
  },
  {
    id: 'violet-patient-faqs',
    title: 'Violet FAQs',
    description: 'Frequently asked questions about VIOLET with clear, patient-friendly answers',
    type: 'PDF',
    section: 'Key talking points and patient FAQs',
    product: 'VIOLET',
  },
  // Patient education and onboarding materials
  {
    id: 'violet-intro-brochure-patient',
    title: 'Introduction to Violet (digital brochure)',
    description: 'Digital brochure for patients to review before or after their appointment',
    type: 'PDF',
    section: 'Patient education and onboarding materials',
    product: 'VIOLET',
  },
  {
    id: 'violet-trifold-brochure',
    title: 'Trifold Brochures',
    description: 'Printable trifold brochure for in-clinic use',
    type: 'PDF',
    section: 'Patient education and onboarding materials',
    product: 'VIOLET',
  },
  {
    id: 'violet-patient-education-videos',
    title: 'Patient Education Videos',
    description: 'Videos explaining the product and its value to patients',
    type: 'Video',
    section: 'Patient education and onboarding materials',
    product: 'VIOLET',
  },
  {
    id: 'violet-other-mothers-video',
    title: 'The Other Mothers Video',
    description: 'Awareness-focused video for patients exploring fertility options',
    type: 'Video',
    section: 'Patient education and onboarding materials',
    product: 'VIOLET',
  },
  {
    id: 'violet-sample-reports-patient',
    title: 'Sample Reports',
    description: 'Visual examples of reports to support patient understanding',
    type: 'PDF',
    section: 'Patient education and onboarding materials',
    product: 'VIOLET',
  },
  // Product marketing materials
  {
    id: 'violet-social-templates',
    title: 'Social Media Templates',
    description: 'Ready-to-use templates for clinic social media marketing',
    type: 'Template',
    section: 'Product marketing materials',
    product: 'VIOLET',
  },
  {
    id: 'violet-trifold-brochure-marketing',
    title: 'Trifold Brochures',
    description: 'Print-ready promotional brochures for marketing use',
    type: 'PDF',
    section: 'Product marketing materials',
    product: 'VIOLET',
  },
  {
    id: 'violet-waiting-room',
    title: 'Waiting Room TV Promo Screen',
    description: 'Visual content optimised for in-clinic waiting room displays',
    type: 'Template',
    section: 'Product marketing materials',
    product: 'VIOLET',
  },
  {
    id: 'violet-whatsapp-images',
    title: 'WhatsApp Promotional Images',
    description: 'Ready-to-share images for patient outreach via WhatsApp',
    type: 'Template',
    section: 'Product marketing materials',
    product: 'VIOLET',
  },
];

const magentaResources: Resource[] = [
  // Product overviews and scientific abstracts
  {
    id: 'magenta-intro',
    title: 'Introduction to Magenta',
    description: 'A comprehensive overview of MAGENTA, its purpose, and clinical applications',
    type: 'Guide',
    section: 'Product overviews and scientific abstracts',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-research-use-cases',
    title: 'Research & Product Use Cases',
    description: 'Scientific evidence and research applications for MAGENTA',
    type: 'Guide',
    section: 'Product overviews and scientific abstracts',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-videos-dan',
    title: 'Videos of Dan',
    description: 'Recorded presentations and educational videos featuring Dan',
    type: 'Video',
    section: 'Product overviews and scientific abstracts',
    product: 'MAGENTA',
  },
  // Clinical use cases and sample reports
  {
    id: 'magenta-clinical-use-cases',
    title: 'Clinical Use Cases',
    description: 'Guidance on when and how to use MAGENTA in complex clinical scenarios',
    type: 'Guide',
    section: 'Clinical use cases and sample reports',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-sample-violet-report',
    title: 'Sample Violet Report',
    description: 'Example VIOLET report for cross-product clinical reference',
    type: 'PDF',
    section: 'Clinical use cases and sample reports',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-sample-report',
    title: 'Sample Magenta Report',
    description: 'Example MAGENTA report to help interpret outputs and results',
    type: 'PDF',
    section: 'Clinical use cases and sample reports',
    product: 'MAGENTA',
  },
  // Key talking points and patient FAQs
  {
    id: 'magenta-key-messages',
    title: 'Key Messages for Talking to Patients',
    description: 'Essential talking points for patient consultations about MAGENTA',
    type: 'Guide',
    section: 'Key talking points and patient FAQs',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-violet-faqs',
    title: 'Violet FAQs',
    description: 'Frequently asked questions about VIOLET for cross-product reference',
    type: 'PDF',
    section: 'Key talking points and patient FAQs',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-patient-faqs',
    title: 'Magenta FAQs',
    description: 'Frequently asked questions about MAGENTA with clear, patient-friendly answers',
    type: 'PDF',
    section: 'Key talking points and patient FAQs',
    product: 'MAGENTA',
  },
  // Patient education and onboarding materials
  {
    id: 'magenta-intro-brochure-patient',
    title: 'Introduction to Magenta (digital brochure)',
    description: 'Digital brochure for patients to review before or after their appointment',
    type: 'PDF',
    section: 'Patient education and onboarding materials',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-trifold-brochure',
    title: 'Trifold Brochures',
    description: 'Printable trifold brochure for in-clinic use',
    type: 'PDF',
    section: 'Patient education and onboarding materials',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-patient-education-videos',
    title: 'Patient Education Videos',
    description: 'Videos explaining the product and its value to patients',
    type: 'Video',
    section: 'Patient education and onboarding materials',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-other-mothers-video',
    title: 'The Other Mothers Video',
    description: 'Awareness-focused video for patients exploring fertility options',
    type: 'Video',
    section: 'Patient education and onboarding materials',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-sample-reports-patient',
    title: 'Sample Reports',
    description: 'Visual examples of reports to support patient understanding',
    type: 'PDF',
    section: 'Patient education and onboarding materials',
    product: 'MAGENTA',
  },
  // Product marketing materials
  {
    id: 'magenta-social-templates',
    title: 'Social Media Templates',
    description: 'Ready-to-use templates for clinic social media marketing',
    type: 'Template',
    section: 'Product marketing materials',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-trifold-brochure-marketing',
    title: 'Trifold Brochures',
    description: 'Print-ready promotional brochures for marketing use',
    type: 'PDF',
    section: 'Product marketing materials',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-waiting-room',
    title: 'Waiting Room TV Promo Screen',
    description: 'Visual content optimised for in-clinic waiting room displays',
    type: 'Template',
    section: 'Product marketing materials',
    product: 'MAGENTA',
  },
  {
    id: 'magenta-whatsapp-images',
    title: 'WhatsApp Promotional Images',
    description: 'Ready-to-share images for patient outreach via WhatsApp',
    type: 'Template',
    section: 'Product marketing materials',
    product: 'MAGENTA',
  },
];

export const allResources = [...violetResources, ...magentaResources];

const sectionDefinitions = [
  {
    id: 'product-overviews-scientific-abstracts',
    title: 'Product overviews and scientific abstracts',
    description: 'Foundational product knowledge including introductions, research evidence, and expert presentations.',
  },
  {
    id: 'clinical-use-cases-sample-reports',
    title: 'Clinical use cases and sample reports',
    description: 'Practical clinical guidance with real-world scenarios and example reports for interpretation.',
  },
  {
    id: 'key-talking-points-patient-faqs',
    title: 'Key talking points and patient FAQs',
    description: 'Resources to help your team communicate effectively and answer common patient questions.',
  },
  {
    id: 'patient-education-onboarding-materials',
    title: 'Patient education and onboarding materials',
    description: 'Materials to educate and onboard patients — from brochures and videos to sample reports.',
  },
  {
    id: 'product-marketing-materials',
    title: 'Product marketing materials',
    description: 'Promote products within your clinic and across patient channels.',
  },
];

export const getResourcesByProduct = (productId: 'VIOLET' | 'MAGENTA'): Section[] => {
  const resources = allResources.filter(r => r.product === productId);

  return sectionDefinitions.map(section => ({
    ...section,
    resources: resources.filter(r => r.section === section.title),
  }));
};

export const getPopularResources = (): Resource[] => {
  return [
    allResources.find(r => r.id === 'violet-key-messages')!,
    allResources.find(r => r.id === 'magenta-clinical-use-cases')!,
    allResources.find(r => r.id === 'violet-patient-faqs')!,
  ];
};

export const newsletters: Newsletter[] = [
  {
    id: 'newsletter-march-2025',
    title: 'March 2025 Newsletter',
    date: 'March 2025',
    description: 'Product updates, clinical insights, and upcoming events from Future Fertility.',
  },
  {
    id: 'newsletter-february-2025',
    title: 'February 2025 Newsletter',
    date: 'February 2025',
    description: 'Highlights from our latest research, clinic success stories, and new resources.',
  },
  {
    id: 'newsletter-january-2025',
    title: 'January 2025 Newsletter',
    date: 'January 2025',
    description: 'New year updates, product announcements, and clinical education materials.',
  },
  {
    id: 'newsletter-december-2024',
    title: 'December 2024 Newsletter',
    date: 'December 2024',
    description: 'Year-end roundup, key milestones, and a look ahead to 2025.',
  },
  {
    id: 'newsletter-november-2024',
    title: 'November 2024 Newsletter',
    date: 'November 2024',
    description: 'Clinic adoption highlights, patient communication tips, and training resources.',
  },
  {
    id: 'newsletter-october-2024',
    title: 'October 2024 Newsletter',
    date: 'October 2024',
    description: 'Product feature spotlight, conference coverage, and team updates.',
  },
];
