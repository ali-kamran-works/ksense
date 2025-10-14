// Types for patient data and risk scoring

export interface Patient {
    patient_id: string;
    name?: string;
    age?: number | string | null;
    gender?: string;
    blood_pressure?: string | null;
    temperature?: number | string | null;
    visit_date?: string;
    diagnosis?: string;
    medications?: string;
}

export interface Pagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
}

export interface PatientApiResponse {
    data: Patient[];
    pagination: Pagination;
    metadata?: any;
}