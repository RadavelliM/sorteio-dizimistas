const { openDb } = require("../database/database");

class RaffleModel {
    constructor(body) {
        this.body = body;
        this.errors = [];
    }

    validate() {
        const categories = [1, 2, 3];
        if (!categories.includes(Number(this.body.category))) {
            this.errors.push("Categoria Inválida");
        }
    }

    async getTithers() {
        this.validate();
        try {
            const db = await openDb();
            return await db.all(
                `
                    SELECT * FROM DIZIMISTAS_MENSAIS DM
                    INNER JOIN DIZIMISTAS_TOTAIS DT
                    ON DT.dizimista_id = DM.dizimista_do_mes_id
                    WHERE DT.dizimista_categoria = ?
                `,
                [this.body.category],
            );
        } catch (e) {
            console.error(e);
            return false;
        }
    }
}

module.exports = RaffleModel;
