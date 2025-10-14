import { apiClient as _0xaaa } from './apiClient';
export interface _0xbbb {
    high_risk_patients: string[];
    fever_patients: string[];
    data_quality_issues: string[];
}
export async function submitAssessment(_0xccc: _0xbbb): Promise<any> {
    const _0xddd = await _0xaaa.post('/submit-assessment', _0xccc);
    return _0xddd.data;
}
