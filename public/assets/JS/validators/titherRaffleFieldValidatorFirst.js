const category = document.querySelector(".Category");

const formFirst = document.querySelector(".FormFirst");
const submit = document.querySelector(".Submit");

class Validator {
    constructor() {
        this.category = category.value;
        this.errors = 0;
        this.categories = [1, 2, 3];
    }

    validate() {
        if (!this.category) {
            this.createFieldErrorMessage(submit, "A categoria é obrigatória!");
        } else if (!this.categories.includes(Number(this.category))) {
            this.createFieldErrorMessage(
                submit,
                "A categoria informada não é aceita!",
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
        formFirst.submit();
    }
}

submit.addEventListener("click", (e) => {
    e.preventDefault();
    const validator = new Validator();
    validator.clearPreviousErrorMessages();
    validator.validate();
    validator.submit();
});
