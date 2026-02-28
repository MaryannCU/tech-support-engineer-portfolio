const express = require("express");
const app = express();
app.use(express.json());

app.post("/charge", (req, res) => {
    const { amount, card_number } = req.body;

    if (card_number === "4000") {
        return res.status(402).json({
            status: "failed",
            error: "card_declined"
        });
    }

    if (card_number === "5000") {
        return res.status(500).json({
            status: "error",
            error: "payment_service_down"
        });
    }

    if (card_number === "timeout") {
        return setTimeout(() => {
            res.status(504).json({
                status: "error",
                error: "gateway_timeout"
            });
        }, 10000);
    }

    return res.status(200).json({
        status: "success",
        transaction_id: "txn_" + Math.random().toString(36).substring(7)
    });
});

// app.listen(3000, () => {
//     console.log("Mock Payment API running on port 3000");
// });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Mock Payment API running on port ${PORT}`);
});
