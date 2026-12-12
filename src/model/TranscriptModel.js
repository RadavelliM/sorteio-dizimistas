const { openDb } = require("../database/database");

class TranscriptModel {
    constructor(body) {
        this.body = body;
        this.errors = [];
    }

    validate(isRegister) {
        const present = [0, 1];

        if (isRegister) if (!this.body.id) this.errors.push("Código inválido");
        if (!present.includes(Number(this.body.titherPresent)))
            this.errors.push("Resposta inválida");
    }

    static async getMonthlyTitherById(id) {
        try {
            const db = await openDb();
            return await db.all(
                `
                    SELECT * FROM DIZIMISTAS_MENSAIS WHERE dizimista_do_mes_id = ?
                `,
                [id],
            );
        } catch (e) {
            console.error(e);
            return false;
        }
    }

    async register() {
        this.validate(true);
        if (this.errors.length > 0) return;
        const date = new Date().toLocaleString("pt-BR");
        try {
            const db = await openDb();
            await db.run(
                `
                    INSERT INTO DIZIMISTAS_SORTEADOS (dizimista_sorteado, dizimista_data, dizimista_presente)
                    VALUES (?, ?, ?);
                `,
                [this.body.id, date, this.body.titherPresent],
            );
            return true;
        } catch (e) {
            console.error(e);
            return false;
        }
    }

    static async getAll() {
        try {
            const db = await openDb();
            return await db.all(
                `
                    SELECT * FROM DIZIMISTAS_SORTEADOS DS 
                    INNER JOIN DIZIMISTAS_TOTAIS DT 
                    ON DT.dizimista_id = DS.dizimista_sorteado
                    INNER JOIN CATEGORIAS CT
                    ON CT.categoria_id = DT.dizimista_categoria
                    ORDER BY dizimista_date DESC
                `,
            );
        } catch (e) {
            console.error(e);
            return [];
        }
    }

    static async getRaffleEntryById(id) {
        try {
            const db = await openDb();
            return await db.all(
                `
                    SELECT * FROM DIZIMISTAS_SORTEADOS WHERE dizimista_sorteado_id = ?
                `,
                [id],
            );
        } catch (e) {
            console.error(e);
            return [];
        }
    }

    static async getRaffleEntryForEdit(id) {
        try {
            const db = await openDb();
            return await db.all(
                `
                    SELECT * FROM DIZIMISTAS_SORTEADOS DS 
                    INNER JOIN DIZIMISTAS_TOTAIS DT 
                    ON DT.dizimista_id = DS.dizimista_sorteado 
                    WHERE DS.dizimista_sorteado_id = ?
                `,
                [id],
            );
        } catch (e) {
            console.error(e);
            return [];
        }
    }

    async update(id) {
        this.validate(false);
        if (this.errors.length > 0) return;
        try {
            const db = await openDb();
            return await db.all(
                `
                    UPDATE DIZIMISTAS_SORTEADOS SET dizimista_presente = ?
                    WHERE dizimista_sorteado_id = ?
                `,
                [this.body.titherPresent, id],
            );
        } catch (e) {
            console.error(e);
            return [];
        }
    }
}

module.exports = TranscriptModel;
