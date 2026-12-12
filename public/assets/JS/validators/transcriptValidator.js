const present = document.querySelector("#Present");

const formSubmit = document.querySelector(".FormSubmit");
const submit = document.querySelector(".Submit");

class Validator {
    constructor() {
        this.present = present.value;

        this.errors = 0;
        this.categories = [0, 1];
    }

    validate() {
        if (!this.present) {
            this.createFieldErrorMessage(submit, "A presença é obrigatória!");
        } else if (!this.categories.includes(Number(this.present))) {
            this.createFieldErrorMessage(
                submit,
                "A presença informada não é aceita!",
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
        const element = document.querySelectorAll(
            ".ErrorMessageFrontendValidator",
        );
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
