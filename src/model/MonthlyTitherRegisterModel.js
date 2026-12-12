const { openDb } = require("../database/database");

class MonthlyTither {
    constructor(body) {
        this.body = body;
        this.errors = [];
    }

    validate() {
        const regex = /^\d+$/;

        if (!this.body.titherId || isNaN(this.body.titherId)) {
            this.errors.push("O código deve ser um valor numérico válido.");
        }
        if (
            !String(this.body.titherId).match(regex) ||
            this.body.titherId < 1
        ) {
            this.errors.push("Esse formato de número de código é inválido");
        }
    }

    validateMany() {
        const regex = /^\d+$/;

        for (const titherId of this.body) {
            if (!titherId || isNaN(titherId)) {
                this.errors.push(
                    `O código deve ser um valor numérico válido. - ${titherId}`,
                );
            }
            if (!String(titherId).match(regex) || titherId < 1) {
                this.errors.push(
                    `Esse formato de número de código é inválido - ${titherId}`,
                );
            }
        }
    }

    static async findById(id) {
        try {
            const db = await openDb();
            return await db.all(
                "SELECT * FROM DIZIMISTAS_TOTAIS WHERE dizimista_id = ?",
                [id],
            );
        } catch (e) {
            console.error(e);
            return false;
        }
    }

    static async findMonthlyById(id) {
        try {
            const db = await openDb();
            return await db.all(
                "SELECT * FROM DIZIMISTAS_MENSAIS WHERE dizimista_do_mes_id = ?",
                [id],
            );
        } catch (e) {
            console.error(e);
            return false;
        }
    }

    async register() {
        this.validate();
        if (this.errors.length > 0) return;
        try {
            const db = await openDb();
            return await db.run(
                "INSERT INTO DIZIMISTAS_MENSAIS (dizimista_do_mes_id) VALUES (?)",
                [this.body.titherId],
            );
        } catch (e) {
            console.error(e);
            return false;
        }
    }

    async registerMany() {
        this.validateMany();
        if (this.errors.length > 0) return;

        const batchSize = 500;
        let db;

        try {
            db = await openDb();
            await db.run("BEGIN");

            for (let i = 0; i < this.body.length; i += batchSize) {
                const batch = this.body.slice(i, i + batchSize);
                const placeholders = batch.map(() => "(?)").join(",");

                await db.run(
                    `INSERT INTO DIZIMISTAS_MENSAIS (dizimista_do_mes_id) VALUES ${placeholders}`,
                    batch,
                );
            }

            await db.run("COMMIT");
            return true;
        } catch (e) {
            console.error(e);
            if (db) {
                try {
                    await db.run("ROLLBACK");
                } catch (_) {}
            }
            return false;
        }
    }

    static async getAll() {
        try {
            const db = await openDb();
            return await db.all(
                `
                    SELECT * FROM DIZIMISTAS_MENSAIS DM 
                    INNER JOIN DIZIMISTAS_TOTAIS DT 
                    ON DM.dizimista_do_mes_id = dizimista_id
                    INNER JOIN CATEGORIAS CT
                    ON CT.categoria_id = DT.dizimista_categoria
                    ORDER BY dizimista_date DESC
                `,
            );
        } catch (e) {
            console.error(e);
            return false;
        }
    }

    static async getById(id) {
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

    static async delete(id) {
        try {
            const db = await openDb();
            await db.run(
                `
          DELETE FROM DIZIMISTAS_MENSAIS WHERE dizimista_do_mes_id = ?
        `,
                [id],
            );
            return true;
        } catch (e) {
            console.error(e);
            return false;
        }
    }

    static async deleteMany(ids) {
        try {
            const db = await openDb();

            const placeholders = ids.map(() => "?").join(",");

            await db.run(
                `DELETE FROM DIZIMISTAS_MENSAIS WHERE dizimista_do_mes_id IN (${placeholders})`,
                ids,
            );
            return true;
        } catch (e) {
            console.error(e);
            return false;
        }
    }
}

module.exports = MonthlyTither;
