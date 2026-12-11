const { openDb } = require("../database/database");

class MonthlyTither {
    constructor(body) {
        this.body = body;
        this.errors = [];
    }

    valida() {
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

    validaArray() {
        const regex = /^\d+$/;

        for (const number of this.body) {
            if (!number || isNaN(number)) {
                this.errors.push(
                    `O código deve ser um valor numérico válido. - ${number}`,
                );
            }
            if (!String(number).match(regex) || number < 1) {
                this.errors.push(
                    `Esse formato de número de código é inválido - ${number}`,
                );
            }
        }
    }

    static async Consultar(id) {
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

    static async ConsultarMes(id) {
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

    async Cadastrar() {
        this.valida();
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

    async CadastrarVarios() {
        this.validaArray();
        if (this.errors.length > 0) return;

        const TAMANHO_LOTE = 500;
        let db;

        try {
            db = await openDb();
            await db.run("BEGIN");

            for (let i = 0; i < this.body.length; i += TAMANHO_LOTE) {
                const lote = this.body.slice(i, i + TAMANHO_LOTE);
                const placeholders = lote.map(() => "(?)").join(",");

                await db.run(
                    `INSERT INTO DIZIMISTAS_MENSAIS (dizimista_do_mes_id) VALUES ${placeholders}`,
                    lote,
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

    static async GetAll() {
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

    static async GetId(id) {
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

    static async Delete(id) {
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

    static async DeleteChain(id) {
        try {
            const db = await openDb();

            const placeholders = id.map(() => "?").join(",");

            await db.run(
                `DELETE FROM DIZIMISTAS_MENSAIS WHERE dizimista_do_mes_id IN (${placeholders})`,
                id,
            );
            return true;
        } catch (e) {
            console.error(e);
            return false;
        }
    }
}

module.exports = MonthlyTither;
