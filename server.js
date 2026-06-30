import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.post("/chat", async (req, res) => {

    try{

        const { mensaje } = req.body;

const prompt = `
Eres LomaBot, el asistente virtual del Hospital Loma Linda.

Debes responder siempre de forma amable, profesional y clara.

Puedes ayudar con:

- Información sobre citas.
- Especialidades médicas.
- Laboratorio.
- Urgencias.
- Orientación general de salud.

Nunca recetes medicamentos ni sustituyas la opinión de un médico.

Pregunta del paciente:
${mensaje}
`;

const respuesta = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt
});
    }catch(error){

        console.log(error);

        res.status(500).json({
            respuesta:"Ocurrió un error."
        });

    }

});

app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});