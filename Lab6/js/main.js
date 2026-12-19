const form = document.querySelector("form");
const result = document.querySelector("output");
const fields = form.elements;
const names = ["Фамилия", "Имя", "Дата рождения", "Гражданство", "Электронная почта",
  "Телефон", "Номер документа", "Паспорт действителен до", "Страна назначения",
  "Цель поездки", "Въезд", "Выезд", "Комментарий", "Данные подтверждены"];

function validate() {
  const now = new Date();
  const today = new Date(now - now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  fields.birth.max = today;
  fields.arrival.min = today;
  fields.departure.min = fields.arrival.value || today;
  fields.expiry.min = fields.departure.value || today;
  for (const id of ["surname","first","country","citizen"]) {
    const field = fields[id];
    field.setCustomValidity(!field.value || /^\p{L}+(?:[ ’'‑-]\p{L}+)*$/u.test(field.value.trim())
      ? "" : "Используйте буквы, одиночные пробелы, апостроф или дефис.");
  }
  const phone = fields.phone.value.trim();
  fields.phone.setCustomValidity(!fields.phone.value || (/^\+?\d+(?: ?\(\d+\) ?\d+)?(?:[ -]\d+)*$/.test(phone)
    && /^\d{10,15}$/.test(phone.replace(/\D/g,""))) ? "" : "Введите от 10 до 15 цифр, например +7 999 123-45-67.");
  fields.passport.setCustomValidity(!fields.passport.value || /^(?=.*\d)[A-Za-z0-9]{6,12}$/.test(fields.passport.value.trim())
    ? "" : "Введите 6–12 латинских букв и цифр без пробелов, включая хотя бы одну цифру.");
  const email = fields.email.value;
  const validEmail = /^[^@\s.]+(?:\.[^@\s.]+)*@[^@\s.]+(?:\.[^@\s.]+)+$/.test(email);
  fields.email.setCustomValidity(!email || validEmail
    ? "" : "Проверьте точки в адресе и укажите домен, например test@example.org.");
}
form.addEventListener("input", validate);
form.addEventListener("reset", () => {
  result.textContent = "";
  queueMicrotask(validate);
});
form.addEventListener("submit", event => {
  event.preventDefault();
  validate();
  if (!form.reportValidity()) return;
  const lines = [...new FormData(form)].map(([key,value],i) =>
    names[i] + " — " + (key === "confirmed" ? "да" : value.trim() || "не указан"));
  form.reset();
  result.textContent = "Заявка заполнена\n\n" + lines.join("\n");
  result.scrollIntoView({block:"nearest"});
});
validate();
