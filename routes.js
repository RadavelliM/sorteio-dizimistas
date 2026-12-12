const express = require("express");
const router = express.Router();

const HomeController = require("./src/controller/HomeController");
const RegisterController = require("./src/controller/RegisterController");
const MonthlyTitherRegisterController = require("./src/controller/MonthlyTitherRegisterController");
const RaffleGeneral = require("./src/controller/RaffleGeneralRoulleteController");
const RaffleTither = require("./src/controller/RaffleTitherRoulleteController");
const TranscriptController = require("./src/controller/TranscriptController");
const NotFound = require("./src/controller/404NotFoundController");

router.get("/", HomeController.Home);

router.get("/pagina-indisponivel", NotFound.NotFound);

router.get("/cadastro-geral", RegisterController.Register);
router.post("/cadastro-geral", RegisterController.Cadastrar);
router.get("/cadastro-geral/editar", RegisterController.GetAll);
router.get("/cadastro-geral/editar/excluir/:id", RegisterController.Delete);
router.get(
    "/cadastro-geral/editar/excluirvarios/:id",
    RegisterController.DeleteChain,
);
router.get("/cadastro-geral/editar/infos", RegisterController.Edit);
router.post("/cadastro-geral/editar/infos", RegisterController.Update);

router.get("/cadastro-mensal", MonthlyTitherRegisterController.MonthlyRegister);
router.post("/cadastro-mensal", MonthlyTitherRegisterController.Cadastrar);
router.get(
    "/cadastro-mensal/cadastrarvarios/:id",
    MonthlyTitherRegisterController.CadastrarVarios,
);
router.get("/cadastro-mensal/editar", MonthlyTitherRegisterController.GetAll);
router.get(
    "/cadastro-mensal/editar/excluir/:id",
    MonthlyTitherRegisterController.MonthlyDelete,
);
router.get(
    "/cadastro-mensal/editar/excluirvarios/:id",
    MonthlyTitherRegisterController.DeleteChain,
);

router.get("/sorteio-geral", RaffleGeneral.RaffleGeneral);

router.get("/sorteio-dizimista", RaffleTither.RaffleTither);
router.post("/sorteio-dizimista", RaffleTither.GetTithers);

router.get("/dizimistas-sorteados/", TranscriptController.Transcript);
router.post("/dizimistas-sorteados/", TranscriptController.Register);
router.get("/dizimista-sorteado/editar/:id", TranscriptController.Edit);
router.post("/dizimista-sorteado/editar/:id", TranscriptController.Update);

module.exports = router;
