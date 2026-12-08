const { openDb, setupDatabase } = require("../database/database");

const MonthlyTitherRegisterModel = require("../model/MonthlyTitherRegisterModel");

exports.MonthlyRegister = (req, res) => {
  res.render("monthlyRegister", {
    messages: {
      success: req.flash("success"),
      error: req.flash("error"),
    },
  });
};

exports.Cadastrar = async (req, res) => {
  try {
    const { titherId } = req.body;
    const id = Number(titherId);
    const consultation = await MonthlyTitherRegisterModel.Consultar(id);
    const monthlyConsultation =
      await MonthlyTitherRegisterModel.ConsultarMes(id);

    if (consultation.length < 1) {
      req.flash("error", "Nenhum dizimista com esse número foi encontrado");
      return res.redirect("/cadastro-mensal");
    }

    if (monthlyConsultation.length > 0) {
      req.flash("error", "Esse dizimista já está participando do sorteio");
      return res.redirect("/cadastro-mensal");
    }

    const Register = new MonthlyTitherRegisterModel(req.body);
    await Register.Cadastrar();

    if (Register.errors.length > 0) {
      req.flash("error", Register.errors);
      return res.redirect("/cadastro-mensal");
    }

    req.flash("success", "Dizimista cadastrado com sucesso!");
    return res.redirect("/cadastro-mensal");
  } catch (e) {
    console.log(`Erro interno: ${e}`);
  }
};

exports.CadastrarVarios = async (req, res) => {
  try {
    const { id } = req.params;

    const arrayid = id.split(",");

    for (const number of arrayid) {
      const consultation = await MonthlyTitherRegisterModel.Consultar(number);
      const monthlyConsultation =
        await MonthlyTitherRegisterModel.ConsultarMes(number);

      if (consultation.length < 1) {
        req.flash(
          "error",
          `Nenhum dizimista com o id ${number} foi encontrado`,
        );
        return res.redirect("/cadastro-geral/editar/");
      }

      if (monthlyConsultation.length > 0) {
        req.flash(
          "error",
          `O dizimista ${number} já está participando do sorteio`,
        );
        return res.redirect("/cadastro-geral/editar/");
      }
    }

    const Register = new MonthlyTitherRegisterModel(arrayid);
    await Register.CadastrarVarios();

    if (Register.errors.length > 0) {
      req.flash("error", Register.errors);
      return res.redirect("/cadastro-mensal");
    }

    req.flash("success", "Participantes adicionados com sucesso!");
    return res.redirect("/cadastro-geral/editar/");
  } catch (e) {
    console.log(`Erro interno: ${e}`);
  }
};

exports.GetAll = async (req, res) => {
  try {
    const dizimistas = await MonthlyTitherRegisterModel.GetAll();
    return res.render("ListAllMonthlyTithers", {
      dizimistas,
      messages: {
        success: req.flash("success"),
        error: req.flash("error"),
      },
    });
  } catch (e) {
    console.log(e);
  }
};

exports.MonthlyGetById = async (id) => {
  try {
    const dizimistas = await MonthlyTitherRegisterModel.GetId(id);
    if (dizimistas.length > 0) return false;
    return true;
  } catch (e) {
    console.log(e);
  }
};

exports.MonthlyDelete = async (req, res) => {
  try {
    const { id } = req.params;
    const call = await this.MonthlyGetById(id);

    if (call) {
      req.flash("error", "Nenhum dizimista com este código foi encontrado");
      return res.redirect("/cadastro-mensal/editar/");
    }

    const dizimista = await MonthlyTitherRegisterModel.Delete(id);
    if (dizimista) {
      req.flash("success", "Dizimista excluído com sucesso!");
      return res.redirect("/cadastro-mensal/editar");
    }

    req.flash("error", "Erro ao tentar excluir dizimista");
    return res.redirect("/cadastro-mensal/editar");
  } catch (e) {
    console.log(e);
  }
};

exports.DeleteChain = async (req, res) => {
  try {
    const { id } = req.params;

    const arrayid = id.split(",");

    for (const number of arrayid) {
      const call = await this.MonthlyGetById(number);
      if (call) {
        req.flash(
          "error",
          `Nenhum dizimista com o código ${number} foi encontrado`,
        );
        return res.redirect("/cadastro-mensal/editar/");
      }
    }

    const dizimista = await MonthlyTitherRegisterModel.DeleteChain(arrayid);
    if (dizimista) {
      req.flash("success", "Participantes excluídos com sucesso!");
      return res.redirect("/cadastro-mensal/editar");
    }

    req.flash("error", "Erro ao tentar excluir dizimistas");
    return res.redirect("/cadastro-mensal/editar");
  } catch (e) {
    console.log(e);
  }
};
