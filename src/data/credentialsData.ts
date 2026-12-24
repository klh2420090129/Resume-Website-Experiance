import { assetUrl } from '../utils/assetUrl';
export type CredentialCategory =
  | 'Professional Certification'
  | 'Certificate of Competency'
  | 'Specialization Certificate'
  | 'Course Certificate';

export type CredentialFilterKey = 'all' | 'certifications' | 'competency-training';

export interface CredentialIdField {
  label: string;
  value: string;
}

export interface CredentialPageImage {
  pageNumber: number;
  src: string;
  alt: string;
  width: number;
  height: number;
  note?: string;
}

export interface VerifiedCredential {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  issuer: string;
  platform?: string;
  category: CredentialCategory;
  categoryGroup: Exclude<CredentialFilterKey, 'all'>;
  tier: 'primary' | 'secondary' | 'foundational';
  /** Concise date label used on the two-page A4 Resume sheet. */
  resumeDate: string;
  /** Secondary expiration line used on the A4 Resume sheet when applicable. */
  resumeExpires?: string;
  /** Detailed issue / earned / completion date text printed on the certificate. */
  issueDate: string;
  expiresDate?: string;
  status: string;
  statusTone: 'active' | 'neutral';
  credentialIds: CredentialIdField[];
  verificationUrl: string;
  verificationLabel: string;
  verificationNote?: string;
  description: string;
  modules?: string[];
  instructors?: string[];
  disclosureNote?: string;
  format: 'pdf' | 'image';
  originalFileUrl: string;
  originalFileName: string;
  originalSizeBytes: number;
  pageCount: number;
  pages: CredentialPageImage[];
}

export const CREDENTIAL_PRIVACY_NOTE =
  'Secondary school transcripts, transfer certificates, and bonafide identity records are intentionally excluded from the public archive because they contain private personal identifiers.';

export const VERIFIED_CREDENTIALS: VerifiedCredential[] = [
  {
    id: 'aws-certified-cloud-practitioner',
    index: '01',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    category: 'Professional Certification',
    categoryGroup: 'certifications',
    tier: 'primary',
    resumeDate: 'Issued September 26, 2026',
    resumeExpires: 'Expires September 26, 2029',
    issueDate: 'September 26, 2026',
    expiresDate: 'September 26, 2029',
    status: 'Active',
    statusTone: 'active',
    credentialIds: [
      { label: 'Validation Number', value: '9c4b35122ec44bef8df366502993bac9' },
    ],
    verificationUrl: 'https://aws.amazon.com/verification',
    verificationLabel: 'Verify on AWS',
    verificationNote:
      'Enter the validation number printed on the certificate in the official AWS Certification Verification portal.',
    description:
      'Foundational Amazon Web Services certification validating overall understanding of AWS Cloud concepts, core compute/storage/networking services, security and compliance fundamentals, and cloud billing and economics.',
    format: 'pdf',
    originalFileUrl: assetUrl('assets/certificates/aws-certified-cloud-practitioner.pdf'),
    originalFileName: 'aws-certified-cloud-practitioner.pdf',
    originalSizeBytes: 30984,
    pageCount: 1,
    pages: [
      {
        pageNumber: 1,
        src: assetUrl('assets/certificates/pages/aws-certified-cloud-practitioner-p1.webp'),
        alt: 'AWS Certified Cloud Practitioner certificate awarded to Ruchit Dwara on September 26, 2026, expiring September 26, 2029',
        width: 1801,
        height: 1391,
      },
    ],
  },
  {
    id: 'microsoft-azure-ai-fundamentals',
    index: '02',
    title: 'Microsoft Certified: Azure AI Fundamentals',
    subtitle: 'Microsoft Learn Credential Record',
    issuer: 'Microsoft',
    category: 'Professional Certification',
    categoryGroup: 'certifications',
    tier: 'primary',
    resumeDate: 'Earned February 13, 2026',
    issueDate: 'February 13, 2026',
    status: 'No Expiration Printed',
    statusTone: 'active',
    credentialIds: [
      { label: 'Credential ID', value: 'F50C9C1563FB42CA' },
      { label: 'Certification Number', value: 'FD8D4C-AB4FCB' },
    ],
    verificationUrl:
      'https://learn.microsoft.com/en-us/users/ruchitdwara-0945/credentials/certification/azure-ai-fundamentals?tab=credentials-tab',
    verificationLabel: 'Verify on Microsoft Learn',
    verificationNote: 'Online verifiable directly on the official Microsoft Learn credentials page.',
    description:
      'Microsoft Fundamentals certification verifying foundational knowledge of artificial intelligence workloads and considerations, core machine learning principles, and Azure AI capabilities.',
    disclosureNote:
      'Source PDF is a printed snapshot of the Microsoft Learn credentials record (captured February 14, 2026). The exact printed title is "Microsoft Certified: Azure AI Fundamentals"; the associated exam code (AI-900) is not printed inside the PDF.',
    format: 'pdf',
    originalFileUrl: assetUrl('assets/certificates/microsoft-azure-ai-fundamentals.pdf'),
    originalFileName: 'microsoft-azure-ai-fundamentals.pdf',
    originalSizeBytes: 595612,
    pageCount: 1,
    pages: [
      {
        pageNumber: 1,
        src: assetUrl('assets/certificates/pages/microsoft-azure-ai-fundamentals-p1.webp'),
        alt: 'Microsoft Certified: Azure AI Fundamentals certificate earned by Ruchit Dwara on February 13, 2026',
        width: 1800,
        height: 1273,
      },
    ],
  },
  {
    id: 'nvidia-accelerated-data-science',
    index: '03',
    title: 'Fundamentals of Accelerated Data Science',
    subtitle: 'Certificate of Competency',
    issuer: 'NVIDIA',
    platform: 'My Learning | NVIDIA',
    category: 'Certificate of Competency',
    categoryGroup: 'competency-training',
    tier: 'secondary',
    resumeDate: 'Issued February 19, 2026',
    issueDate: 'February 19, 2026',
    status: 'No Expiration Printed',
    statusTone: 'neutral',
    credentialIds: [
      { label: 'Certification ID', value: 'xH9KOZUFReykJ-pZU9XFfQ' },
    ],
    verificationUrl: 'https://learn.nvidia.com/certificates?id=xH9KOZUFReykJ-pZU9XFfQ',
    verificationLabel: 'Verify on NVIDIA',
    verificationNote: 'Opens the official NVIDIA certificate verification record for this Certification ID.',
    description:
      'NVIDIA Certificate of Competency awarded for demonstrating competence in the completion of Fundamentals of Accelerated Data Science.',
    disclosureNote:
      '2-page source PDF printed from My Learning | NVIDIA. Page 1 presents the Certificate of Competency signed by Will Ramey (Senior Director, Developer Programs); Page 2 carries the Certification ID line.',
    format: 'pdf',
    originalFileUrl: assetUrl('assets/certificates/nvidia-accelerated-data-science.pdf'),
    originalFileName: 'nvidia-accelerated-data-science.pdf',
    originalSizeBytes: 218963,
    pageCount: 2,
    pages: [
      {
        pageNumber: 1,
        src: assetUrl('assets/certificates/pages/nvidia-accelerated-data-science-p1.webp'),
        alt: 'NVIDIA Certificate of Competency for Fundamentals of Accelerated Data Science, page 1 of 2, awarded to Ruchit Dwara on February 19, 2026',
        width: 1800,
        height: 1273,
        note: 'Certificate artwork, recipient, title, signatory, and issue date.',
      },
      {
        pageNumber: 2,
        src: assetUrl('assets/certificates/pages/nvidia-accelerated-data-science-p2.webp'),
        alt: 'NVIDIA Certificate of Competency for Fundamentals of Accelerated Data Science, page 2 of 2, listing Certification ID xH9KOZUFReykJ-pZU9XFfQ',
        width: 1800,
        height: 1273,
        note: 'Overflow print page carrying the official Certification ID: xH9KOZUFReykJ-pZU9XFfQ.',
      },
    ],
  },
  {
    id: 'google-ai-essentials',
    index: '04',
    title: 'Google AI Essentials',
    subtitle: '5-Course Non-Credit Specialization',
    issuer: 'Google',
    platform: 'Coursera',
    category: 'Specialization Certificate',
    categoryGroup: 'competency-training',
    tier: 'foundational',
    resumeDate: 'Completed August 12, 2025',
    issueDate: 'August 12, 2025',
    status: 'Completion Record',
    statusTone: 'neutral',
    credentialIds: [
      { label: 'Coursera Credential ID', value: 'EGDY9RAJMPVS' },
    ],
    verificationUrl: 'https://coursera.org/verify/specialization/EGDY9RAJMPVS',
    verificationLabel: 'Verify on Coursera',
    verificationNote: 'Direct Coursera Specialization verification link.',
    description:
      'Five-course, hands-on specialization developed by Google covering practical AI tool workflows, prompting, responsible AI usage, and productivity applications.',
    modules: [
      'Introduction to AI',
      'Maximize Productivity With AI Tools',
      'Discover the Art of Prompting',
      'Use AI Responsibly',
      'Stay Ahead of the AI Curve',
    ],
    disclosureNote:
      'Online non-credit specialization certificate, distinct from a proctored industry certification exam. Certificate fine print states it does not confer university credit or a degree and does not verify learner identity.',
    format: 'pdf',
    originalFileUrl: assetUrl('assets/certificates/google-ai-essentials.pdf'),
    originalFileName: 'google-ai-essentials.pdf',
    originalSizeBytes: 330841,
    pageCount: 1,
    pages: [
      {
        pageNumber: 1,
        src: assetUrl('assets/certificates/pages/google-ai-essentials-p1.webp'),
        alt: 'Google AI Essentials Coursera specialization certificate awarded to Ruchit Dwara on August 12, 2025',
        width: 1801,
        height: 1391,
      },
    ],
  },
  {
    id: 'ibm-git-and-github',
    index: '05',
    title: 'Getting Started with Git and GitHub',
    subtitle: 'Non-Credit Online Course',
    issuer: 'IBM',
    platform: 'Coursera',
    category: 'Course Certificate',
    categoryGroup: 'competency-training',
    tier: 'foundational',
    resumeDate: 'Completed August 19, 2025',
    issueDate: 'August 19, 2025',
    status: 'Identity Confirmed',
    statusTone: 'neutral',
    credentialIds: [
      { label: 'Coursera Credential ID', value: '8X30FTFINATI' },
    ],
    verificationUrl: 'https://coursera.org/verify/8X30FTFINATI',
    verificationLabel: 'Verify on Coursera',
    verificationNote: 'Direct Coursera Course Certificate verification link.',
    description:
      'Online non-credit course authorized by IBM and offered through Coursera introducing Git version control and GitHub collaborative repository workflows.',
    instructors: ['Upkar Lidder', 'Rav Ahuja', 'Lavanya Thiruvali Sunderarajan'],
    disclosureNote:
      'Course-completion certificate (distinct from a proctored vendor certification exam). Coursera states it confirmed the identity of this individual and their participation in the course.',
    format: 'pdf',
    originalFileUrl: assetUrl('assets/certificates/ibm-git-and-github.pdf'),
    originalFileName: 'ibm-git-and-github.pdf',
    originalSizeBytes: 353747,
    pageCount: 1,
    pages: [
      {
        pageNumber: 1,
        src: assetUrl('assets/certificates/pages/ibm-git-and-github-p1.webp'),
        alt: 'IBM Getting Started with Git and GitHub Coursera course certificate awarded to Ruchit Dwara on August 19, 2025',
        width: 1801,
        height: 1391,
      },
    ],
  },
];

export const CREDENTIAL_COUNTS = {
  total: VERIFIED_CREDENTIALS.length,
  certifications: VERIFIED_CREDENTIALS.filter((c) => c.categoryGroup === 'certifications').length,
  competencyAndTraining: VERIFIED_CREDENTIALS.filter(
    (c) => c.categoryGroup === 'competency-training',
  ).length,
  expired: 0,
} as const;
