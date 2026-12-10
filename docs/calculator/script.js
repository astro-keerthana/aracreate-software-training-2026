const display = document.getElementById('display');

let currentValue = '0';
let previousValue = null;
let operator = null;
let startNewNumber = false;

function updateDisplay() {
    display.textContent = currentValue;
}

function inputDigit(digit) {
    if (startNewNumber) {
        currentValue = digit;
        startNewNumber = false;
    } else {
        currentValue = currentValue === '0' ? digit : currentValue + digit;
    }
}

function inputDecimal() {
    if (startNewNumber) {
        currentValue = '0.';
        startNewNumber = false;
        return;
    }
    if (!currentValue.includes('.')){
        currentValue += '.';
    }
}

function clearAll() {
    currentValue = '0';
    previousValue = null;
    operator = null;
    startNewNumber = false;
}

function deleteLast() {
    if (startNewNumber || currentValue === 'Error') return;
    currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0'; 
}

function percent() {
    if (currentValue === 'Error') return;
    currentValue = formatResult(parseFloat(currentValue) / 100);
}

function calculate(a, b, op) {
    switch (op) {
        case '+': return a+b;
        case '-': return a-b;
        case '*': return a*b;
        case '/': return b === 0 ? 'Error' : a/b;
    }
}

function formatResult(result) {
    if (result === 'Error') return 'Error';
    return String(parseFloat(result.toFixed(10)));
}

function chooseOperator(nextOperator) {
    if (currentValue === 'Error') clearAll();
    if (operator && !startNewNumber) {
      const result = calculate(parseFloat(previousValue), parseFloat(currentValue), operator);
      currentValue = formatResult(result);
      if (currentValue === 'Error') {
        operator = null;
        previousValue = null;
        startNewNumber = true;
        return;
      }
    }
  
    previousValue = currentValue;
    operator = nextOperator;
    startNewNumber = true;
  }

  function equals() {
    if (operator === null || startNewNumber) return;
  
    const result = calculate(parseFloat(previousValue), parseFloat(currentValue), operator);
    currentValue = formatResult(result);
    previousValue = null;
    operator = null;
    startNewNumber = true;
  }

document.querySelector('.buttons').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
  
    const action = button.dataset.action;
    const value = button.dataset.value;
  
    if (action === 'digit') inputDigit(value);
    if (action === 'decimal') inputDecimal();
    if (action === 'operator') chooseOperator(value);
    if (action === 'equals') equals();
    if (action === 'clear') clearAll();
    if (action === 'delete') deleteLast();
    if (action === 'percent') percent();
  
    updateDisplay();
  });
  
document.addEventListener('keydown', (event) => {
    const key = event.key;
  
    if (key >= '0' && key <= '9') inputDigit(key);
    else if (key === '.') inputDecimal();
    else if (['+', '-', '*', '/'].includes(key)) chooseOperator(key);
    else if (key === 'Enter' || key === '=') { event.preventDefault(); equals(); }
    else if (key === 'Backspace') deleteLast();
    else if (key === 'Escape') clearAll();
    else if (key === '%') percent();
    else return;
  
    updateDisplay();
  });
