// src/calculator.js
/**
 * @fileoverview Node.js CLI Calculator Application
 * @description 이 파일은 간단한 CLI 계산기 기능을 제공합니다.
 * 지원하는 연산: 덧셈 (+), 뺄셈 (-), 곱셈 (*), 나눗셈 (/)
 */

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function addition(num1, num2) {
    return num1 + num2; // 덧셈 연산 수행
}

function subtraction(num1, num2) {
    return num1 - num2; // 뺄셈 연산 수행
}

function multiplication(num1, num2) {
    return num1 * num2; // 곱셈 연산 수행
}

function division(num1, num2) {
    if (num2 === 0) {
        return "오류: 0으로 나눌 수 없습니다."; // 나눗셈 시 0으로 나누는 경우 처리
    }
    return num1 / num2; // 나눗셈 연산 수행
}

/**
 * 두 숫자에 대해 지정된 연산을 수행하는 함수
 * @param {number} num1 첫 번째 숫자
 * @param {number} num2 두 번째 숫자
 * @param {string} operator 연산자 (+, -, *, /)
 * @returns {number|string} 계산 결과 또는 오류 메시지
 */
function calculate(num1, num2, operator) {
    switch (operator) {
        case '+':
            return addition(num1, num2);
        case '-':
            return subtraction(num1, num2);
        case '*':
            return multiplication(num1, num2);
        case '/':
            return division(num1, num2);
        default:
            return "오류: 지원하지 않는 연산자입니다.";
    }
}

/**
 * CLI 인터페이스를 위한 메인 루프
 */
function startCalculator() {
    console.log("=== Node.js CLI 계산기 ===");
    console.log("지원되는 연산: +, -, *, /");
    console.log("종료하려면 'exit'를 입력하세요.");

    rl.question('첫 번째 숫자를 입력하세요: ', (input1) => {
        const num1 = parseFloat(input1);
        if (isNaN(num1)) {
            console.log("오류: 유효한 숫자를 입력해야 합니다.");
            rl.close();
            return;
        }

        rl.question('연산자 (+, -, *, /)를 입력하세요: ', (operator) => {
            if (!['+', '-', '*', '/'].includes(operator)) {
                console.log("오류: 유효한 연산자가 아닙니다.");
                rl.close();
                return;
            }

            rl.question('두 번째 숫자를 입력하세요: ', (input2) => {
                const num2 = parseFloat(input2);
                if (isNaN(num2)) {
                    console.log("오류: 유효한 숫자를 입력해야 합니다.");
                    rl.close();
                    return;
                }

                const result = calculate(num1, num2, operator);

                if (typeof result === 'number') {
                    console.log(`결과: ${num1} ${operator} ${num2} = ${result}`);
                } else {
                    console.log(result); // 오류 메시지 출력
                }

                // 루프를 다시 시작하거나 종료할지 묻기
                rl.question('\n계속하시겠습니까? (y/n) 또는 종료(exit): ', (choice) => {
                    if (choice.toLowerCase() === 'exit') {
                        rl.close();
                        return;
                    }
                    startCalculator(); // 재귀적으로 재시작
                });
            });
        });
    });
}

    module.exports = { calculate };
startCalculator();