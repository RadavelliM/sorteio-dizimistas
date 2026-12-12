const { openDb, setupDatabase } = require("../database/database");

const MonthlyTitherRegisterModel = require("../model/MonthlyTitherRegisterModel");

exports.monthlyRegister = (req, res) => {
  res.render("monthlyRegister", {
    messages: {
      success: req.flash("success"),
      error: req.flash("error"),
    },
  });
};

exports.register = async (req, res) => {
  try {
    const { titherId } = req.body;
    const id = Number(titherId);
    const tither = await MonthlyTitherRegisterModel.findById(id);
    const monthlyRegistration =
      await MonthlyTitherRegisterModel.findMonthlyById(id);

    if (tither.length < 1) {
      req.flash("error", "Nenhum dizimista com esse número foi encontrado");
      return res.redirect("/cadastro-mensal");
    }

    if (monthlyRegistration.length > 0) {
      req.flash("error", "Esse dizimista já está participando do sorteio");
      return res.redirect("/cadastro-mensal");
    }

    const monthlyTither = new MonthlyTitherRegisterModel(req.body);
    await monthlyTither.register();

    if (monthlyTither.errors.length > 0) {
      req.flash("error", monthlyTither.errors);
      return res.redirect("/cadastro-mensal");
    }

    req.flash("success", "Dizimista cadastrado com sucesso!");
    return res.redirect("/cadastro-mensal");
  } catch (e) {
    console.log(`Erro interno: ${e}`);
  }
};

exports.registerMany = async (req, res) => {
  try {
    const { id } = req.params;

    const ids = id.split(",");

    for (const titherId of ids) {
      const tither = await MonthlyTitherRegisterModel.findById(titherId);
      const monthlyRegistration =
        await MonthlyTitherRegisterModel.findMonthlyById(titherId);

      if (tither.length < 1) {
        req.flash(
          "error",
          `Nenhum dizimista com o id ${titherId} foi encontrado`,
        );
        return res.redirect("/cadastro-geral/editar/");
      }

      if (monthlyRegistration.length > 0) {
        req.flash(
          "error",
          `O dizimista ${titherId} já está participando do sorteio`,
        );
        return res.redirect("/cadastro-geral/editar/");
      }
    }

    const monthlyTithers = new MonthlyTitherRegisterModel(ids);
    await monthlyTithers.registerMany();

    if (monthlyTithers.errors.length > 0) {
      req.flash("error", monthlyTithers.errors);
      return res.redirect("/cadastro-mensal");
    }

    req.flash("success", "Participantes adicionados com sucesso!");
    return res.redirect("/cadastro-geral/editar/");
  } catch (e) {
    console.log(`Erro interno: ${e}`);
  }
};

exports.getAll = async (req, res) => {
  try {
    const tithers = await MonthlyTitherRegisterModel.getAll();
    return res.render("ListAllMonthlyTithers", {
      tithers,
      messages: {
        success: req.flash("success"),
        error: req.flash("error"),
      },
    });
  } catch (e) {
    console.log(e);
  }
};

exports.isMonthlyTitherMissing = async (id) => {
  try {
    const tithers = await MonthlyTitherRegisterModel.getById(id);
    if (tithers.length > 0) return false;
    return true;
  } catch (e) {
    console.log(e);
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const isMissing = await this.isMonthlyTitherMissing(id);

    if (isMissing) {
      req.flash("error", "Nenhum dizimista com este código foi encontrado");
      return res.redirect("/cadastro-mensal/editar/");
    }

    const wasDeleted = await MonthlyTitherRegisterModel.delete(id);
    if (wasDeleted) {
      req.flash("success", "Dizimista excluído com sucesso!");
      return res.redirect("/cadastro-mensal/editar");
    }

    req.flash("error", "Erro ao tentar excluir dizimista");
    return res.redirect("/cadastro-mensal/editar");
  } catch (e) {
    console.log(e);
  }
};

exports.deleteMany = async (req, res) => {
  try {
    const { id } = req.params;

    const ids = id.split(",");

    for (const titherId of ids) {
      const isMissing = await this.isMonthlyTitherMissing(titherId);
      if (isMissing) {
        req.flash(
          "error",
          `Nenhum dizimista com o código ${titherId} foi encontrado`,
        );
        return res.redirect("/cadastro-mensal/editar/");
      }
    }

    const wasDeleted = await MonthlyTitherRegisterModel.deleteMany(ids);
    if (wasDeleted) {
      req.flash("success", "Participantes excluídos com sucesso!");
      return res.redirect("/cadastro-mensal/editar");
    }

    req.flash("error", "Erro ao tentar excluir dizimistas");
    return res.redirect("/cadastro-mensal/editar");
  } catch (e) {
    console.log(e);
  }
};
