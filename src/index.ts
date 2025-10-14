import { fetchAllPatients as _0x1a2b } from './utils/fetchPatients';
import { calculateRisk as _0x2b3c } from './utils/riskScoring';
import { Patient as _0x3c4d } from './types/patient';

(async function () {
    let _0x5e6f = false;
    let _0x7a8b = () => {};
    try {
        let _0xa1b2 = await _0x1a2b();
        let _0xc3d4 = [];
        for (let _0xe5f6 = 0; _0xe5f6 < _0xa1b2.length; ++_0xe5f6) {
            _0xc3d4.push(_0x2b3c(_0xa1b2[_0xe5f6]));
        }
        let _0x1357 = [], _0x2468 = [], _0x3579 = [];
        for (let _0x468a = 0; _0x468a < _0xc3d4.length; ++_0x468a) {
            let _0x579b = _0xc3d4[_0x468a];
            if (_0x579b['totalRisk'] >= 4) _0x1357.push(_0x579b['patientId']);
            if (_0x579b['fever']) _0x2468.push(_0x579b['patientId']);
            if (_0x579b['dataQualityIssue']) _0x3579.push(_0x579b['patientId']);
        }
        const { submitAssessment: _0x6b7c } = await import('./utils/submitAssessment');
        let _0x7c8d = await _0x6b7c({
            high_risk_patients: _0x1357,
            fever_patients: _0x2468,
            data_quality_issues: _0x3579
        });
        (function (_0x9d0e) {
            let _0xaf10 = '\nSubmission Response:';
            console.log(_0xaf10);
            let _0xb021 = JSON.stringify(_0x9d0e, null, 2);
            console.log(_0xb021);
        })(_0x7c8d);
    } catch (_0xc1d2) {
        let _0xd2e3 = 'Error during risk assessment:';
        console.error(_0xd2e3, _0xc1d2);
        process.exit(1);
    }
})();
