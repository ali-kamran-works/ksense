import { apiClient as _0xabc1 } from './apiClient';
import { Patient as _0xdef2, PatientApiResponse as _0xghi3 } from '../types/patient';

const _0xjkl4 = 20, _0xlmn5 = 4, _0xopq6 = 800;
const _0xzzz = (q: number) => new Promise(_0xaaa => setTimeout(_0xaaa, q));

async function _0xbbb(page: number): Promise<_0xdef2[]> {
    let _0xccc = 0;
    while (_0xccc <= _0xlmn5) {
        try {
            const _0xddd = await _0xabc1.get<_0xghi3>(`/patients?page=${page}&limit=${_0xjkl4}`);
            if (_0xddd.data && Array.isArray(_0xddd.data.data)) {
                return _0xddd.data.data;
            }
            throw new Error('X1');
        } catch (_0xeee: any) {
            if (_0xeee.response && (_0xeee.response.status === 429 || _0xeee.response.status === 500 || _0xeee.response.status === 503)) {
                _0xccc++;
                await _0xzzz(_0xopq6 * _0xccc);
            } else {
                throw _0xeee;
            }
        }
    }
    throw new Error('X2' + page + 'Y' + _0xlmn5);
}

export async function fetchAllPatients(): Promise<_0xdef2[]> {
    let _0xfff: _0xdef2[] = [];
    let _0xggg = 1, _0xhhh = true;
    while (_0xhhh) {
        const _0xiii = await _0xbbb(_0xggg);
        _0xfff = _0xfff.concat(_0xiii);
        _0xhhh = _0xiii.length === _0xjkl4;
        _0xggg++;
    }
    return _0xfff;
}
