const TitherModel = require("../model/RegisterModel");

exports.Register = async (req, res) => {
    res.render("register", {
        messages: {
            success: req.flash("success"),
            error: req.flash("error"),
        },
    });
};

exports.GetId = async (id) => {
    try {
        const dizimistas = await TitherModel.getByID(id);
        if (dizimistas.length > 0) return false;
        return true;
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.CheckId = async (id) => {
    try {
        const dizimistas = await TitherModel.getByID(id);
        return dizimistas;
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.CheckCellphone = async (cellphone) => {
    try {
        const dizimistas = await TitherModel.getByCellPhone(cellphone);
        return dizimistas;
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.Edit = async (req, res) => {
    try {
        const { id, cellphone } = req.query;

        const dizimistas = await TitherModel.getByIdAndCellphone(id, cellphone);
        res.render("updateTither", {
            dizimistas,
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

exports.Cadastrar = async (req, res) => {
    try {
        const { code } = req.body;
        const call = await this.GetId(code);

        if (!call) {
            req.flash(
                "error",
                "Já existe um dizimista com esse código cadastrado",
            );
            return res.redirect("/cadastro-geral");
        }

        const callCellphone = await this.CheckCellphone(req.body.phone);

        if (callCellphone.length > 0) {
            req.flash(
                "error",
                "Um dizimista com este telefone já está cadastrado.",
            );
            return res.redirect("/cadastro-geral/");
        }

        const dizimista = new TitherModel(req.body);
        await dizimista.cadastrar();

        if (dizimista.errors.length > 0) {
            req.flash("error", dizimista.errors);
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

exports.GetAll = async (req, res) => {
    try {
        const dizimistas = await TitherModel.buscarTodos();
        return res.render("listAll", {
            dizimistas,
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

exports.Update = async (req, res) => {
    try {
        const { id, cellphone } = req.query;
        const { code, phone } = req.body;

        const callId = await this.GetId(id);
        if (callId) {
            req.flash("error", "Nenhum dizimista com este id foi encontrado");
            return res.redirect("/cadastro-geral/editar/");
        }

        const checkId = await this.CheckId(code);
        if (checkId.length > 0) {
            if (checkId[0].dizimista_telefone == cellphone) {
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

        const callCellphone = await this.CheckCellphone(phone);

        if (callCellphone.length > 0) {
            if (callCellphone[0].dizimista_id == id) {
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

        const dizimista = new TitherModel(req.body);
        await dizimista.Update(id);
        if (dizimista.errors.length > 0) {
            req.flash("error", dizimista.errors);
            return res.redirect(`/cadastro-geral/editar/${id}`);
        }

        req.flash("success", "Dizimista atualizado com sucesso!");
        res.redirect("/cadastro-geral/editar/");
    } catch (e) {
        console.log(e);
        res.status(500).send("Erro ao carregar lista.");
    }
};

exports.Delete = async (req, res) => {
    try {
        const { id } = req.params;

        const call = await this.GetId(id);
        if (call) {
            req.flash("error", "Nenhum dizimista com este id foi encontrado");
            return res.redirect("/cadastro-geral/editar/");
        }

        const sucesso = await TitherModel.deletar(id);
        if (!sucesso) {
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

exports.DeleteChain = async (req, res) => {
    try {
        const { id } = req.params;

        const arrayid = id.split(",");

        for (const number of arrayid) {
            const call = await this.GetId(number);
            if (call) {
                req.flash("error", `O id ${number} não foi encontrado`);
                return res.redirect("/cadastro-geral/editar/");
            }
        }

        const sucesso = await TitherModel.deleteChain(arrayid);
        if (!sucesso) {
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
