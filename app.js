/*-------------------------------- Constants --------------------------------*/
const MAX_DEC_PLACES = 8; // limit for decimal results

/*-------------------------------- Variables --------------------------------*/

// Calculator state
let currentInput = '';
let previousInput = '';
let operator = '';
let shouldResetDisplay = false;

/*------------------------ Cached Element References ------------------------*/

const display = document.querySelector('.display');
const numberButtons = document.querySelectorAll('.button.number');
const operatorButtons = document.querySelectorAll('.button.operator');
const equalsButton = document.querySelector('.button.equals');

/*----------------------------- Event Listeners -----------------------------*/

// Initialize display
updateDisplay('0');

// Number buttons
numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    handleNumberInput(button.textContent);
  });
});

// Operator buttons (includes Clear)
operatorButtons.forEach(button => {
  button.addEventListener('click', () => {
    const op = button.textContent;
    if (op === 'C') {
      handleClear();
    } else {
      handleOperatorInput(op);
    }
  });
});

// Equals button
equalsButton.addEventListener('click', handleEquals);

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    handleNumberInput(e.key);
  } else if (['+', '-', '*', '/'].includes(e.key)) {
    handleOperatorInput(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    handleEquals();
  } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
    handleClear();
  }
});

/*-------------------------------- Functions --------------------------------*/

function updateDisplay(value) {
  display.textContent = value;
}

// Handle number input
function handleNumberInput(num) {
  if (shouldResetDisplay) {
    currentInput = '';
    shouldResetDisplay = false;
  }

  if (currentInput === '0') {
    currentInput = num;
  } else {
    currentInput += num;
  }

  updateDisplay(currentInput);
}

// Handle operator input
function handleOperatorInput(op) {
  if (currentInput === '') return;

  if (previousInput !== '' && operator !== '' && !shouldResetDisplay) {
    calculate();
  }

  operator = op;
  previousInput = currentInput;
  shouldResetDisplay = true;
}

// Handle equals input
function handleEquals() {
  if (currentInput === '' || previousInput === '' || operator === '') return;

  calculate();
  operator = '';
  previousInput = '';
  shouldResetDisplay = true;
}

// Handle clear input
function handleClear() {
  currentInput = '';
  previousInput = '';
  operator = '';
  shouldResetDisplay = false;
  updateDisplay('0');
}

// Handle calculation
function calculate() {
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      if (current === 0) {
        alert('Cannot divide by zero!');
        handleClear();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }

  // Handle decimal results
  if (result % 1 !== 0) {
    result = parseFloat((result).toFixed(MAX_DEC_PLACES));
  }

  currentInput = result.toString();
  updateDisplay(currentInput);
}
