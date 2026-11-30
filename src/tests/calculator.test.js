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

        test('나눗셈 (/): 두 수를 올바르게 나누어야 합니다', () => {
            expect(calculate(20, 5, '/')).toBe(4);
        });

        // 음수 및 부동 소수점 테스트 (확장)
        test('음수 덧셈: 음수와 양수를 더해야 합니다', () => {
            expect(calculate(-10, 5, '+')).toBe(-5);
        });

        test('부동 소수점 나눗셈: 부동 소수점 결과를 정확히 반환해야 합니다', () => {
            // 5 / 2 = 2.5
            expect(calculate(5, 2, '/')).toBe(2.5);
        });
    });

    // 엣지 케이스 (Edge Cases) 테스트
    describe('Edge Case Handling', () => {
        test('0으로 나누는 경우: 0으로 나누려고 하면 오류 메시지가 반환되어야 합니다', () => {
            expect(calculate(10, 0, '/')).toBe('오류: 0으로 나눌 수 없습니다.');
        });

        test('절댓값 0인 경우: 0 * X는 0이어야 합니다', () => {
            expect(calculate(0, 5, '*')).toBe(0);
        });

        test('두 숫자가 모두 0인 경우: 0 / 0은 오류 메시지를 반환해야 합니다', () => {
            // 0/0은 수학적으로 부정형이지만, 로직에 따라 나눗셈 오류 처리 로직을 테스트합니다.
            expect(calculate(0, 0, '/')).toBe('오류: 0으로 나눌 수 없습니다.');
        });
    });

    // 지원하지 않는 연산자 테스트
    describe('Unsupported Operator Test', () => {
        test('지원하지 않는 연산자는 오류 메시지를 반환해야 합니다', () => {
            expect(calculate(5, 5, '%')).toBe('오류: 지원하지 않는 연산자입니다.');
        });
    });
});