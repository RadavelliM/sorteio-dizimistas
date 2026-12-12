const code = document.querySelector(".Code");

const formSubmit = document.querySelector(".FormSubmit");
const submit = document.querySelector(".Submit");

class Validator {
  constructor() {
    this.code = code.value;

    this.errors = 0;
    this.regexNumber = /^\d+$/;
  }

  validate() {
    if (!this.code) {
      this.createFieldErrorMessage(code, "O código é obrigatório!");
    } else if (!this.regexNumber.test(this.code) || Number(this.code) < 1) {
      this.createFieldErrorMessage(
        code,
        "O código deve ser um número inteiro maior que zero!",
      );
    }
  }

  createFieldErrorMessage(field, message) {
    const element = document.createElement("p");
    element.innerHTML = message;
    element.setAttribute("class", "ErrorMessageFrontendValidator");
    field.insertAdjacentElement("afterend", element);

    this.errors++;
  }

  clearPreviousErrorMessages() {
    const element = document.querySelectorAll(".ErrorMessageFrontendValidator");
    element.forEach((entry) => {
      entry.remove();
    });
  }

  submit() {
    if (this.errors !== 0) return;
    formSubmit.submit();
  }
}

submit.addEventListener("click", (e) => {
  e.preventDefault();
  const validator = new Validator();
  validator.clearPreviousErrorMessages();
  validator.validate();
  validator.submit();
});
