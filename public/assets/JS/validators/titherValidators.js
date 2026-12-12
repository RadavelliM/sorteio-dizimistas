const code = document.querySelector(".Code");
const nameField = document.querySelector(".Name");
const surname = document.querySelector(".Surname");
const neighborhood = document.querySelector(".Neighborhood");
const street = document.querySelector(".Street");
const housenumber = document.querySelector(".HouseNumber");
const phone = document.querySelector(".Phone");
const category = document.querySelector(".Category");

const formSubmit = document.querySelector(".FormSubmit");
const submit = document.querySelector(".Submit");

class Validator {
    constructor() {
        this.code = code.value;
        this.name = nameField.value;
        this.surname = surname.value;
        this.neighborhood = neighborhood.value;
        this.street = street.value;
        this.housenumber = housenumber.value;
        this.phone = phone.value;
        this.category = category.value;

        this.errors = 0;
        this.categories = [1, 2, 3];
        this.regexNumber = /^\d+$/;
        this.regexPhone = /^\(\d{2}\) 9 \d{4}-\d{4}$/;
    }

    validate() {
        if (!this.code) {
            this.createFieldErrorMessage(code, "O código é obrigatório!");
        } else if (!this.regexNumber.test(this.code) || Number(this.code) < 1) {
            this.createFieldErrorMessage(
                code,
                "O código deve ser um número inteiro maior que zero!",
            );
        } else if (this.code > 100000)
            this.createFieldErrorMessage(
                code,
                "O código não deve ser maior que 100.000",
            );

        if (!this.name) this.createFieldErrorMessage(nameField, "Nome Inválido!");

        if (!this.surname)
            this.createFieldErrorMessage(surname, "Sobrenome Inválido!");

        if (!this.neighborhood)
            this.createFieldErrorMessage(neighborhood, "Bairro Inválido!");

        if (!this.street) this.createFieldErrorMessage(street, "Rua Inválida!");

        if (!this.housenumber) {
            this.createFieldErrorMessage(
                housenumber,
                "O número é obrigatório!",
            );
        } else if (
            !this.regexNumber.test(this.housenumber) ||
            Number(this.housenumber) < 1
        ) {
            this.createFieldErrorMessage(
                housenumber,
                "O número da casa deve ser um número inteiro maior que zero!",
            );
        }

        if (!this.phone) {
            this.createFieldErrorMessage(phone, "O telefone é obrigatório!");
        } else if (!this.regexPhone.test(this.phone)) {
            this.createFieldErrorMessage(
                phone,
                "Telefone inválido! Use o formato (11) 9 1234-5678.",
            );
        }

        if (!this.category) {
            this.createFieldErrorMessage(
                category,
                "A categoria é obrigatória!",
            );
        } else if (!this.categories.includes(Number(this.category))) {
            this.createFieldErrorMessage(
                category,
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

    clearPreviousBackendMessages() {
        const successMessage = document
            .querySelectorAll(".SuccessMessage")
            .forEach((entries) => {
                entries.remove();
            });

        const errorMessages = document
            .querySelectorAll(".ErrorMessage")
            .forEach((entries) => {
                entries.remove();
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
    validator.clearPreviousBackendMessages();
    validator.validate();
    validator.submit();
});
