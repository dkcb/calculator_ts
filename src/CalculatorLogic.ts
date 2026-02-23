export class CalculatorLogic {
    private currentResult: number = 0;

    add(a: number, b: number): number {
        return a + b;
    }

    subtract(a: number, b: number): number {
        return a - b;
    }

    multiply(a: number, b: number): number {
        return a * b;
    }

    divide(a: number, b: number): number {
        if (b === 0) {
            throw new Error("Division by zero");
        }
        return a / b;
    }

    convertToEur(usdAmount: number): number {
        const exchangeRate = 0.92; // Approx USD to EUR rate
        return parseFloat((usdAmount * exchangeRate).toFixed(2));
    }
}