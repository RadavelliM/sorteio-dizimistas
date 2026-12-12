const RaffleModel = require("../model/RaffleModel");

exports.raffleTither = (req, res) => {
    const tithers = [];
    res.render("raffleTither", {
        tithers,
        messages: {
            success: req.flash("success"),
            error: req.flash("error"),
        },
    });
};

exports.getTithers = async (req, res) => {
    try {
        const raffle = new RaffleModel(req.body);
        const tithers = await raffle.getTithers();

        if (raffle.errors.length > 0) {
            req.flash("error", raffle.errors);
            return res.redirect("/sorteio-dizimista");
        }

        return res.render("raffleTither", {
            tithers,
            messages: {
                success: req.flash("success"),
                error: req.flash("error"),
            },
        });
    } catch (e) {
        console.log(e);
        res.redirect("/sorteio-dizimista");
    }
};
