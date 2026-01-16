const display = document.getElementById(`display`);
document.addEventListener(`keydown`, (e) => {
  const key = e.key;

  if (
    (key >= 0 && key <= 9) ||
    key === `-` ||
    key === `*` ||
    key === `/` ||
    key === `+`
  ) {
    appendToDisplay(key);
  } else if (key === `Enter` || key === `=`) {
    calculate();
  } else if (key === `Backspace`) {
    display.value = display.value.slice(0, -1);
    adjustFontSize();
  } else if (key.toLowerCase() === `c`) {
    clearDisplay();
  }
});

const appendToDisplay = (input) => {
  display.value += input;
  adjustFontSize();
};

const clearDisplay = () => {
  display.value = ``;
  display.style.fontSize = `3rem`;
  display.offsetHeight;
  display.style.fontSize = `5rem`;
};

const calculate = () => {
  try {
    const result = eval(display.value);
    display.value = result % 1 === 0 ? result : parseFloat(result.toFixed(7));
  } catch (error) {
    display.value = `Error`;
  }
  adjustFontSize();
};

const adjustFontSize = () => {
  if (display.value.length >= 9) {
    display.style.fontSize = `3rem`;
  } else {
    display.style.fontSize = `5rem`;
  }
};
