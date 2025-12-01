async function displayAdvice() {
  const url = "https://api.adviceslip.com/advice";
  const elem = document.querySelector("#advice-container");

  try {
    const response = await fetch(url);

    if (response.ok && response.status === 200) {
      const result = await response.json();

      elem.textContent = result.slip.advice;
    }
  }
  catch (error) {
    elem.textContent = error.message;
  }
}

displayAdvice();
