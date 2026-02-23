"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalculatorLogic = void 0;
class CalculatorLogic {
    currentResult = 0;
    add(a, b) {
        return a + b;
    }
    subtract(a, b) {
        return a - b;
    }
    multiply(a, b) {
        return a * b;
    }
    divide(a, b) {
        if (b === 0) {
            throw new Error("Division by zero");
        }
        return a / b;
    }
    convertToEur(usdAmount) {
        const exchangeRate = 0.92; // Approx USD to EUR rate
        return parseFloat((usdAmount * exchangeRate).toFixed(2));
    }
}
exports.CalculatorLogic = CalculatorLogic;
