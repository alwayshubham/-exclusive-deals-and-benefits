export interface Deal {
    _id: string;
    title: string;
    description: string;
    partnerName: string;
    category: 'Cloud' | 'Marketing' | 'Analytics' | 'Productivity' | 'Design' | 'Other';
    accessLevel: 'public' | 'locked';
    logoUrl: string;
    benefitDetails: string;
    eligibility: string;
    createdAt?: string;
    updatedAt?: string;
}
