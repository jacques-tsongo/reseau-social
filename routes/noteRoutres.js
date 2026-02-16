const express = require('express');
const router = express.Router();

// la connection a la base de donnees e trecuperation des donnees
router.get('/', async (req,res) =>{        
       await req.getConnection((erreur,connection) =>{
            if (erreur) {
                console.log(erreur);
                res.status(500).render('erreur',{erreur});
            }
            else{
                connection.query('SELECT * FROM note', [], (erreur, resultats) =>{
                    if (erreur) {
                        console.log(erreur);
                        res.status(500).render('erreur',{erreur});
                    } 
                    else {
                        const resultat = resultats.reverse();                     
                        res.status(200).render("index", { resultat });
                    }
                })
            }
        })
    })

router.post("/note", (req,res) =>{
let id = req.body.id == "" ? null : req.body.id;
let titre = req.body.titre;
let description = req.body.description;
// la condition ternere  sur un meme boutton qui insere et modifie selon la condition
// on modifie le contenu
let reqsql = id ==null ? 'INSERT INTO note( id, titre, descr) VALUES(?, ?, ?)' 
    : 'UPDATE note SET titre = ?, descr = ? WHERE id = ?';

    let donnes = id == null ? [null, titre, description] : [titre, description, id]
 
 req.getConnection((erreur,connection) =>{
        if (erreur) {
            console.log(erreur);
            res.status(500).render('erreur',{erreur});
        }
        else{
            connection.query(reqsql, donnes, (erreur, resultat) =>{
                if (erreur) {
                    console.log(erreur);
                    res.status(500).render('erreur',{erreur});
                } else {
                    res.status(300).redirect("/")
                }
            })
        }
    })

})
// la suppression
router.delete("/note/:id", (req,res) => {
    let id = req.params.id;
    req.getConnection((erreur, connection) =>{
        if(erreur){
            console.log(erreur);
            res.status(500).render('erreur',{erreur});
        }
        else{
            connection.query(`DELETE FROM note WHERE id = ${[id]}`, (erreur, resultat) =>{
                if (erreur) {
                    console.log(erreur);
                } else {
                    res.status(200).json({routeRacine : "/"});
                }
            })
        }
    })
})


module.exports = router;