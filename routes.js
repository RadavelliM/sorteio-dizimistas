const express = require("express");
const router = express.Router();

const homeController = require("./src/controller/HomeController");
const registerController = require("./src/controller/RegisterController");
const monthlyTitherRegisterController = require("./src/controller/MonthlyTitherRegisterController");
const raffleGeneralController = require("./src/controller/RaffleGeneralRoulleteController");
const raffleTitherController = require("./src/controller/RaffleTitherRoulleteController");
const transcriptController = require("./src/controller/TranscriptController");
const notFoundController = require("./src/controller/404NotFoundController");

router.get("/", homeController.home);

router.get("/pagina-indisponivel", notFoundController.notFound);

router.get("/cadastro-geral", registerController.register);
router.post("/cadastro-geral", registerController.create);
router.get("/cadastro-geral/editar", registerController.getAll);
router.get("/cadastro-geral/editar/excluir/:id", registerController.delete);
router.get(
    "/cadastro-geral/editar/excluirvarios/:id",
    registerController.deleteMany,
);
router.get("/cadastro-geral/editar/infos", registerController.edit);
router.post("/cadastro-geral/editar/infos", registerController.update);

router.get("/cadastro-mensal", monthlyTitherRegisterController.monthlyRegister);
router.post("/cadastro-mensal", monthlyTitherRegisterController.register);
router.get(
    "/cadastro-mensal/cadastrarvarios/:id",
    monthlyTitherRegisterController.registerMany,
);
router.get("/cadastro-mensal/editar", monthlyTitherRegisterController.getAll);
router.get(
    "/cadastro-mensal/editar/excluir/:id",
    monthlyTitherRegisterController.delete,
);
router.get(
    "/cadastro-mensal/editar/excluirvarios/:id",
    monthlyTitherRegisterController.deleteMany,
);

router.get("/sorteio-geral", raffleGeneralController.raffleGeneral);

router.get("/sorteio-dizimista", raffleTitherController.raffleTither);
router.post("/sorteio-dizimista", raffleTitherController.getTithers);

router.get("/dizimistas-sorteados/", transcriptController.getAll);
router.post("/dizimistas-sorteados/", transcriptController.register);
router.get("/dizimista-sorteado/editar/:id", transcriptController.edit);
router.post("/dizimista-sorteado/editar/:id", transcriptController.update);

module.exports = router;
