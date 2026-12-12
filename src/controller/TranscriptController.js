const TranscriptModel = require("../model/TranscriptModel");

exports.getAll = async (req, res) => {
  try {
    const tithers = await TranscriptModel.getAll();
    res.render("transcript", {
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

exports.isTitherMissing = async (id) => {
  try {
    const tithers = await TranscriptModel.getMonthlyTitherById(id);

    if (tithers.length > 0) return false;
    return true;
  } catch (e) {
    console.log(e);
  }
};

exports.register = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      req.flash("error", "Código inválido");
      return res.redirect("/sorteio-dizimista");
    }

    const isMissing = await this.isTitherMissing(id);

    if (isMissing) {
      req.flash(
        "error",
        "Não existe nenhum dizimista cadastrado neste mês com esse código",
      );
      return res.redirect("/sorteio-dizimista");
    }

    const transcript = new TranscriptModel(req.body);
    await transcript.register();

    if (transcript.errors.length > 0) {
      req.flash("error", transcript.errors);
      return res.redirect("/sorteio-dizimista");
    }

    req.flash("success", "Dizimista salvo no historico!");
    return res.redirect("/sorteio-dizimista");
  } catch (e) {
    console.log(e);
  }
};

exports.isRaffleEntryMissing = async (id) => {
  try {
    const tithers = await TranscriptModel.getRaffleEntryById(id);
    if (tithers.length > 0) return false;
    return true;
  } catch (e) {
    console.log(e);
  }
};

exports.edit = async (req, res) => {
  try {
    const { id } = req.params;
    const tithers = await TranscriptModel.getRaffleEntryForEdit(id);
    res.render("updateTranscript", { tithers });
  } catch (e) {
    console.log(e);
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;

    const isMissing = await this.isRaffleEntryMissing(id);

    if (isMissing) {
      req.flash(
        "error",
        "Não existe nenhum dizimista cadastrado neste mês com esse código",
      );
      return res.redirect("/dizimistas-sorteados");
    }

    const transcript = new TranscriptModel(req.body);
    await transcript.update(id);

    if (transcript.errors.length > 0) {
      req.flash("error", transcript.errors);
      return res.redirect("/dizimistas-sorteados");
    }

    req.flash("success", "Dizimista atualizado com sucesso!");
    res.redirect("/dizimistas-sorteados");
  } catch (e) {
    console.log(e);
  }
};
