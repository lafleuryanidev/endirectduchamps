require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Endpoint pour recevoir les données et envoyer le mail
app.post("/send-producteur-mail", async (req, res) => {
  try {
    console.log("Entrée dans le POST /send-producteur-mail");

    const formData = req.body;

    // Configuration Gmail avec mot de passe d'application
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // ton Gmail
        pass: process.env.EMAIL_PASS, // mot de passe d'application Gmail
      },
    });

    // Envoi du mail
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "lafleuryani@gmail.com",
      subject: "Nouvelle demande d'inscription producteur",
      text: JSON.stringify(formData, null, 2), // le formulaire en texte brut
    });

    console.log("Mail envoyé avec succès !");
    res.status(200).json({ message: "Mail envoyé avec succès !" });
  } catch (err) {
    console.error("Erreur lors de l'envoi du mail :", err);
    res.status(500).json({ message: "Impossible d'envoyer le mail" });
  }
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
