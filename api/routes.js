const express = require('express');
const router = express.Router();


const {
    addition,
    soustraction,
    multiplication,
    division,        
    puissance
} = require("./calculatrice");
 
  router.post('/addition', (req, res) => {
    const { num1, num2 } = req.body;

    return res.status(200).json({ result: addition(num1, num2) });
    });

    router.post('/soustraction', (req, res) => {
        const { num1, num2 } = req.body;

        return res.status(200).json({ result: soustraction(num1, num2) });
    });
    router.post('/multiplication', (req, res) => {
        const { num1, num2 } = req.body;    
        return res.status(200).json({ result: multiplication(num1, num2) });
    });
    router.post('/division', (req, res) => {
        const { num1, num2 } = req.body;    
        if (num2 === 0) {
            return res.status(400).json({ error: "Division par zéro n'est pas permise ya l'hmar." });
        }
        return res.status(200).json({ result: division(num1, num2) });
    });
    router.post('/puissance', (req, res) => {
        const { num1, num2 } = req.body;

        return res.status(200).json({ result: puissance(num1, num2) });
    });

    module.exports = router;

