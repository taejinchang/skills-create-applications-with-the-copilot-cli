const { calculate } = require('../calculator');

describe('Calculator Functions', () => {
    // Basic Arithmetic Operations Tests
    describe('Basic Arithmetic Operations', () => {
        it('Addition (+): Should correctly add two positive integers', () => {
            expect(calculate(2, 3, '+')).toBe(5);
        });

        it('Subtraction (-): Should correctly subtract a smaller number from a larger one', () => {
            expect(calculate(10, 4, '-')).toBe(6);
        });

        it('Multiplication (*): Should correctly multiply two integers', () => {
            expect(calculate(45, 2, '*')).toBe(90);
        });

        it('Division (/): Should correctly divide two numbers', () => {
            expect(calculate(20, 5, '/')).toBe(4);
        });

        // Advanced operations and floating point tests
        it('Negative Addition: Should add a negative and a positive number correctly', () => {
            expect(calculate(-10, 5, '+')).toBe(-5);
        });

        it('Floating Point Division: Should return the correct floating-point result', () => {
            // 5 / 2 = 2.5
            expect(calculate(5, 2, '/')).toBe(2.5);
        });

        // Advanced operations tests: Modulo, Power, Square Root
        it('Modulo Operation (%): Modulo Test. 5 divided by 2 should have a remainder of 1.', () => {
            expect(calculate(5, 2, '%')).toBe(1);
        });

        it('Power Operation (**): Power Test. 2 to the power of 3 should be 8.', () => {
            expect(calculate(2, 3, '**')).toBe(8);
        });

        it('Square Root (sqrt): Squareroot Test. The square root of 16 should be 4.', () => {
            expect(calculate(16, null, 'sqrt')).toBe(4);
        });
    });

    // Edge Cases Tests
    describe('Edge Case Handling', () => {
        it('Division by Zero: Dividing by zero should return an error message', () => {
            expect(calculate(10, 0, '/')).toBe('오류: 0으로 나눌 수 없습니다.');
        });

        it('Zero Multiplier: 0 * X should be 0', () => {
            expect(calculate(0, 5, '*')).toBe(0);
        });

        it('Zero Division: 0 / 0 should return an error message', () => {
            // 0/0 is undefined, testing the logic's division error handling.
            expect(calculate(0, 0, '/')).toBe('오류: 0으로 나눌 수 없습니다.');
        });
        
        it('Square Root of Negative Number: Calculating the square root of a negative number (-4) should return an error message.', () => {
            expect(calculate(-4, null, 'sqrt')).toBe('오류: 음수의 제곱근은 실수로 존재하지 않습니다.');
        });
    });

    // Unsupported Operator Test
    describe('Unsupported Operator Test', () => {
        it('Unsupported operator should return an error message', () => {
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