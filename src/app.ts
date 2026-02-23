// Calculator Logic (Source of truth is src/CalculatorLogic.ts)
class CalculatorLogic {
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

class CalculatorApp {
    logic: CalculatorLogic;
    previousOperandElement: HTMLElement;
    currentOperandElement: HTMLElement;
    allClearButton: HTMLElement;
    deleteButton: HTMLElement;
    currencyConvertButton: HTMLElement;
    numberButtons: NodeListOf<HTMLElement>;
    operationButtons: NodeListOf<HTMLElement>;
    currentOperand: string = '0';
    previousOperand: string = '';
    operation: string | undefined;

    constructor(logic: CalculatorLogic) {
        this.logic = logic;
        this.previousOperandElement = document.querySelector('[data-previous-operand]') as HTMLElement;
        this.currentOperandElement = document.querySelector('[data-current-operand]') as HTMLElement;
        
        this.allClearButton = document.querySelector('[data-all-clear]') as HTMLElement;
        this.deleteButton = document.querySelector('[data-delete]') as HTMLElement;
        this.currencyConvertButton = document.querySelector('[data-currency-convert]') as HTMLElement;
        
        this.numberButtons = document.querySelectorAll('[data-number]');
        this.operationButtons = document.querySelectorAll('[data-operation]');
        
        this.clear();
        this.setupEventListeners();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        if (this.currentOperand === 'Error' || this.currentOperand.length === 0) {
            this.currentOperand = '0';
        } else if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
        }
        this.updateDisplay();
    }

    appendNumber(number: string) {
        if (this.currentOperand === 'Error') {
            this.currentOperand = number.toString();
        } else if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else if (number === '.') {
            if (!this.currentOperand.includes('.')) {
                this.currentOperand = this.currentOperand.toString() + number.toString();
            }
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
        this.updateDisplay();
    }

    chooseOperation(operation: string) {
        if (this.currentOperand === 'Error') return;
        if (operation === '=') {
            this.compute();
            return;
        }
        if (this.currentOperand === '' && this.previousOperand === '') return;

        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }
    
    convertToCurrency() {
        if (this.currentOperand === 'Error') return;
        const val = parseFloat(this.currentOperand);
        if (isNaN(val)) return;
        
        try {
            this.currentOperand = this.logic.convertToEur(val).toString();
            this.operation = undefined;
            this.previousOperand = '';
        } catch (e) {
            this.currentOperand = 'Error';
        }
        this.updateDisplay();
    }

    compute() {
        let result: number;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return;

        try {
            switch (this.operation) {
                case '+':
                    result = this.logic.add(prev, current);
                    break;
                case '-':
                    result = this.logic.subtract(prev, current);
                    break;
                case '×':
                    result = this.logic.multiply(prev, current);
                    break;
                case '÷':
                    result = this.logic.divide(prev, current);
                    break;
                default:
                    return;
            }
            
            this.currentOperand = result.toString();
            this.operation = undefined;
            this.previousOperand = '';
        } catch (e) {
            this.currentOperand = 'Error';
            this.operation = undefined;
            this.previousOperand = '';
        }
        
        this.updateDisplay();
    }

    getDisplayNumber(number: string): string {
        if (number === 'Error') return 'Error';
        const stringNumber = number.toString();
        if (stringNumber === '') return '';
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay: string;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }

        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            this.previousOperandElement.innerText = `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = this.getDisplayNumber(this.previousOperand);
        }
    }

    setupEventListeners() {
        this.allClearButton.addEventListener('click', () => this.clear());
        this.deleteButton.addEventListener('click', () => this.delete());
        this.currencyConvertButton.addEventListener('click', () => this.convertToCurrency());

        this.numberButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.appendNumber(button.innerText);
            });
        });

        this.operationButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.chooseOperation(button.innerText);
            });
        });

        document.addEventListener('keydown', (e: KeyboardEvent) => {
            if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
                this.appendNumber(e.key);
            } else if (e.key === '+') {
                this.chooseOperation('+');
            } else if (e.key === '-') {
                this.chooseOperation('-');
            } else if (e.key === '*') {
                this.chooseOperation('×');
            } else if (e.key === '/') {
                e.preventDefault();
                this.chooseOperation('÷');
            } else if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                this.compute();
            } else if (e.key === 'Backspace') {
                this.delete();
            } else if (e.key === 'Escape') {
                this.clear();
            }
        });
    }
}

const logic = new CalculatorLogic();
const app = new CalculatorApp(logic);