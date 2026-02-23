"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CalculatorLogic_1 = require("../src/CalculatorLogic");
describe('CalculatorLogic - Arithmetic Operations', () => {
    let calculator;
    beforeEach(() => {
        calculator = new CalculatorLogic_1.CalculatorLogic();
    });
    it('should correctly add two numbers', () => {
        expect(calculator.add(5, 3)).toBe(8);
    });
    it('should correctly subtract two numbers', () => {
        expect(calculator.subtract(10, 4)).toBe(6);
    });
    it('should correctly multiply two numbers', () => {
        expect(calculator.multiply(6, 7)).toBe(42);
    });
    it('should correctly divide two numbers', () => {
        expect(calculator.divide(100, 5)).toBe(20);
    });
    it('should throw an error when dividing by zero', () => {
        expect(() => calculator.divide(10, 0)).toThrow("Division by zero");
    });
});
describe('CalculatorLogic - Currency Conversion (USD to EUR)', () => {
    let calculator;
    beforeEach(() => {
        calculator = new CalculatorLogic_1.CalculatorLogic();
    });
    it('should correctly convert 100 USD to EUR (expected rate 0.92)', () => {
        // This test passes because the implementation uses 0.92.
        // We write it here to define the required behavior for step 3, which is where we were blocked before the test setup.
        const expectedEur = 92.00; // 100 * 0.92
        expect(calculator.convertToEur(100)).toBe(expectedEur);
    });
});
