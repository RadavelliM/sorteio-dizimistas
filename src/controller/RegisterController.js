const TitherModel = require("../model/RegisterModel");

exports.register = async (req, res) => {
    res.render("register", {
        messages: {
            success: req.flash("success"),
            error: req.flash("error"),
        },
    });
};

exports.isIdMissing = async (id) => {
    try {
        const tithers = await TitherModel.getById(id);
        if (tithers.length > 0) return false;
        return true;
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.findById = async (id) => {
    try {
        const tithers = await TitherModel.getById(id);
        return tithers;
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.findByPhone = async (phone) => {
    try {
        const tithers = await TitherModel.getByPhone(phone);
        return tithers;
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.edit = async (req, res) => {
    try {
        const { id, cellphone } = req.query;

        const tithers = await TitherModel.getByIdAndPhone(id, cellphone);
        res.render("updateTither", {
            tithers,
            messages: {
                success: req.flash("success"),
                error: req.flash("error"),
            },
        });
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

// CRUD

exports.create = async (req, res) => {
    try {
        const { code } = req.body;
        const isMissing = await this.isIdMissing(code);

        if (!isMissing) {
            req.flash(
                "error",
                "Já existe um dizimista com esse código cadastrado",
            );
            return res.redirect("/cadastro-geral");
        }

        const existingTithers = await this.findByPhone(req.body.phone);

        if (existingTithers.length > 0) {
            req.flash(
                "error",
                "Um dizimista com este telefone já está cadastrado.",
            );
            return res.redirect("/cadastro-geral/");
        }

        const tither = new TitherModel(req.body);
        await tither.register();

        if (tither.errors.length > 0) {
            req.flash("error", tither.errors);
            return res.redirect("/cadastro-geral");
        }

        req.flash("success", "Dizimista cadastrado com sucesso!");
        return res.redirect("/cadastro-geral");
    } catch (e) {
        console.error(e);
        req.flash("error", "Ocorreu um erro inesperado ao cadastrar.");
        return res.redirect("/cadastro-geral");
    }
};

exports.getAll = async (req, res) => {
    try {
        const tithers = await TitherModel.findAll();
        return res.render("listAll", {
            tithers,
            messages: {
                success: req.flash("success"),
                error: req.flash("error"),
            },
        });
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.update = async (req, res) => {
    try {
        const { id, cellphone } = req.query;
        const { code, phone } = req.body;

        const isMissing = await this.isIdMissing(id);
        if (isMissing) {
            req.flash("error", "Nenhum dizimista com este id foi encontrado");
            return res.redirect("/cadastro-geral/editar/");
        }

        const matchingTithers = await this.findById(code);
        if (matchingTithers.length > 0) {
            if (matchingTithers[0].dizimista_telefone == cellphone) {
            } else {
                req.flash(
                    "error",
                    "Um dizimista com este código já está cadastrado.",
                );
                return res.redirect(
                    `/cadastro-geral/editar/infos?id=${id}&cellphone=${cellphone}`,
                );
            }
        }

        const matchingPhones = await this.findByPhone(phone);

        if (matchingPhones.length > 0) {
            if (matchingPhones[0].dizimista_id == id) {
            } else {
                req.flash(
                    "error",
                    "Um dizimista com este telefone já está cadastrado.",
                );
                return res.redirect(
                    `/cadastro-geral/editar/infos?id=${id}&cellphone=${cellphone}`,
                );
            }
        }

        const tither = new TitherModel(req.body);
        await tither.update(id);
        if (tither.errors.length > 0) {
            req.flash("error", tither.errors);
            return res.redirect(`/cadastro-geral/editar/${id}`);
        }

        req.flash("success", "Dizimista atualizado com sucesso!");
        res.redirect("/cadastro-geral/editar/");
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.delete = async (req, res) => {
    try {
        const { id } = req.params;

        const isMissing = await this.isIdMissing(id);
        if (isMissing) {
            req.flash("error", "Nenhum dizimista com este id foi encontrado");
            return res.redirect("/cadastro-geral/editar/");
        }

        const wasDeleted = await TitherModel.delete(id);
        if (!wasDeleted) {
            req.flash("error", "Não foi possível excluir o registro.");
            return res.redirect("/cadastro-geral/editar/");
        }

        req.flash("success", "Dizimista excluído com sucesso!");
        return res.redirect("/cadastro-geral/editar/");
    } catch (e) {
        console.log(e);
        req.flash("error", "Erro interno ao excluir.");
        res.redirect("/cadastro-geral/editar");
    }
};

exports.deleteMany = async (req, res) => {
    try {
        const { id } = req.params;

        const ids = id.split(",");

        for (const currentId of ids) {
            const isMissing = await this.isIdMissing(currentId);
            if (isMissing) {
                req.flash("error", `O id ${currentId} não foi encontrado`);
                return res.redirect("/cadastro-geral/editar/");
            }
        }

        const wasDeleted = await TitherModel.deleteMany(ids);
        if (!wasDeleted) {
            req.flash("error", "Não foi possível excluir o registro.");
            return res.redirect("/cadastro-geral/editar/");
        }

        req.flash("success", "Dizimistas excluídos com sucesso!");
        return res.redirect("/cadastro-geral/editar/");
    } catch (e) {
        console.log(e);
        req.flash("error", "Erro interno ao excluir.");
        res.redirect("/cadastro-geral/editar");
    }
};
