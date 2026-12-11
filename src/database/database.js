const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

async function openDb() {
    return open({
        filename: "./database.sqlite",
        driver: sqlite3.Database,
    });
}

async function setupDatabase() {
    const db = await openDb();

    await db.exec(`

    PRAGMA foreign_keys = ON;
     
    CREATE TABLE IF NOT EXISTS CATEGORIAS (
        categoria_id INTEGER PRIMARY KEY,
        categoria_nome VARCHAR(100)
    );
    
    CREATE TABLE IF NOT EXISTS DIZIMISTAS_TOTAIS (
        dizimista_id INTEGER PRIMARY KEY,
        dizimista_nome VARCHAR(100),
        dizimista_sobrenome VARCHAR(100),
        dizimista_bairro VARCHAR(100),
        dizimista_rua VARCHAR(100),
        dizimista_numero_casa INTEGER,
        dizimista_telefone VARCHAR(100),
        dizimista_categoria INTEGER,
        dizimista_date DATETIME,
        FOREIGN KEY (dizimista_categoria)
            REFERENCES CATEGORIAS(categoria_id)
            ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS DIZIMISTAS_MENSAIS (
        dizimista_do_mes_id INTEGER,
        FOREIGN KEY (dizimista_do_mes_id)
        REFERENCES DIZIMISTAS_TOTAIS(dizimista_id)
            ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS DIZIMISTAS_SORTEADOS (
      dizimista_sorteado_id INTEGER PRIMARY KEY AUTOINCREMENT,
      dizimista_sorteado INTEGER,
      dizimista_data DATETIME,
      dizimista_presente INTEGER,
      FOREIGN KEY (dizimista_sorteado)
            REFERENCES DIZIMISTAS_TOTAIS(dizimista_id)
            ON DELETE CASCADE
    );

    INSERT INTO CATEGORIAS (categoria_nome) VALUES ('Masculino');
    INSERT INTO CATEGORIAS (categoria_nome) VALUES ('Feminino');
    INSERT INTO CATEGORIAS (categoria_nome) VALUES ('Infantil');

  `);

    return db;
}

module.exports = { openDb, setupDatabase };
