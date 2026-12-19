function multiplySums() {
  let sum = 1n, product = 1n;
  for (let n = 2n; n <= 50n; n++) {
    sum += n;
    product *= sum;
  }
  return product;
}

function betweenPi(values) {
  let first = -1, last = -1;
  for (let i = 0; i < values.length; i++) {
    if (Math.abs(values[i] - Math.PI) <= 1e-5) {
      if (first === -1) first = i;
      last = i;
    }
  }
  if (first === last) return "Нужно хотя бы два элемента, близких к π.";
  if (last === first + 1) return "Между границами нет элементов.";
  let product = 1;
  for (let i = first + 1; i < last; i++) {
    if (values[i] === 0) return 0;
    product *= values[i];
  }
  return Number.isFinite(product) && product !== 0 ? product : "Результат вне диапазона Number.";
}

function equalSums(token) {
  // Берём цифры до разделителя, пока округление Number не изменило целую часть.
  const integer = token.replace(/^[+-]/, "").split(/[.,]/)[0] || "0";
  const digits = integer.split("").reverse();
  return digits.reduce((diff,d,i) => diff + (i % 2 ? -Number(d) : Number(d)), 0) === 0;
}

function letters(word) {
  return [...word.toLowerCase()].sort().join("");
}

document.querySelector("#calculate").onclick = () => {
  document.querySelector("#product").textContent = String(multiplySums());
};

document.querySelector("#numbers").onsubmit = event => {
  event.preventDefault();
  const form = event.currentTarget;
  const output = form.querySelector("output");
  const raw = form.querySelector("textarea").value.trim().replaceAll("−","-");
  const parts = raw.split(/\s*;\s*|\s+/);
  const values = [];
  for (let i = 0; i < parts.length; i++) {
    const number = Number(parts[i].replace(",","."));
    if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(parts[i]) ||
        !Number.isSafeInteger(Math.trunc(number))) {
      output.textContent = "Проверьте число № " + (i+1) + ". Введите число с точкой или запятой в допустимом диапазоне.";
      return;
    }
    values[i] = number;
  }
  const a = betweenPi(values);
  const kept = parts.filter(token => !equalSums(token));
  output.textContent = "А. " + a + "\nБ. Остались: " + (kept.join("; ") || "массив пуст");
};

document.querySelector("#words").onsubmit = event => {
  event.preventDefault();
  const form = event.currentTarget;
  const [a,b] = [...form.querySelectorAll("input")].map(input => input.value.trim().normalize());
  const word = /^\p{L}+$/u;
  form.querySelector("output").textContent = !word.test(a) || !word.test(b)
    ? "Введите по одному слову без цифр, пробелов и знаков."
    : letters(a) === letters(b) ? "Да, это анаграммы." : "Нет, состав букв различается.";
};
