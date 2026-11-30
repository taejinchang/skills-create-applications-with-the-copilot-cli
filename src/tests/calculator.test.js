const { calculate } = require('../calculator');

describe('Calculator Functions', () => {
    // 기본 산술 연산 테스트
    describe('Basic Arithmetic Operations', () => {
        test('덧셈 (+): 두 양의 정수를 올바르게 더해야 합니다', () => {
            expect(calculate(2, 3, '+')).toBe(5);
        });

        test('뺄셈 (-): 큰 수에서 작은 수를 올바르게 빼야 합니다', () => {
            expect(calculate(10, 4, '-')).toBe(6);
        });

        test('곱셈 (*): 두 정수를 올바르게 곱해야 합니다', () => {
            expect(calculate(45, 2, '*')).toBe(90);
        });

        test('나머지 연산 (%): 5를 2로 나눈 나머지가 1이어야 합니다', () => {
            expect(calculate(5, 2, '%')).toBe(1);
        });

        test('거듭제곱 (**): 2의 3승이 8이어야 합니다', () => {
            expect(calculate(2, 3, '**')).toBe(8);
        });

        test('제곱근 (sqrt): 16의 제곱근은 4이어야 합니다', () => {
            expect(calculate(16, null, 'sqrt')).toBe(4);
        });

        // 엣지 케이스 테스트
        test('제곱근 (sqrt): 음수(-4)의 제곱근을 계산하면 오류 메시지가 반환되어야 합니다', () => {
            expect(calculate(-4, null, 'sqrt')).toBe('오류: 음수의 제곱근은 실수로 존재하지 않습니다.');
        });
    });

    // 지원하지 않는 연산자 테스트
    describe('Unsupported Operator Test', () => {
        test('지원하지 않는 연산자는 오류 메시지를 반환해야 합니다', () => {
            expect(calculate(5, 5, '%')).toBe('오류: 지원하지 않는 연산자입니다.');
        });
    });
});

    // 지원하지 않는 연산자 테스트
    describe('Unsupported Operator Test', () => {
        test('지원하지 않는 연산자는 오류 메시지를 반환해야 합니다', () => {
            expect(calculate(5, 5, '%')).toBe('오류: 지원하지 않는 연산자입니다.');
        });
    });
});