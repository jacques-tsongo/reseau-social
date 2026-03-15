const express = require('express');
const router = express.Router();

//  la route vers la page de connexion au site



// la connection a la base de donnees e trecuperation des donnees
router.get('/news', async (req, res) => {
    await req.getConnection((erreur, connection) => {
        if (erreur) {
            console.log(erreur);
            res.status(500).render('erreur', { erreur });
        }
        else {
            connection.query('SELECT * FROM note', [], (erreur, resultats) => {
                if (erreur) {
                    console.log(erreur);
                    res.status(500).render('erreur', { erreur });
                }
                else {
                    const resultat = resultats.reverse();
                    res.status(200).render("index", { resultat });
                }
            })
        }
    })
})


//confiuration de la route d'jout des utilisateurs

router.post('/', async (req, res) => {
    let { nom, password } = req.body;
    await req.getConnection((erreur,connection) => {
        if(erreur){
            console.log(erreur);
            res.status(300).render('erreur', { erreur });
        }
        else{
            connection.query('select * from users where nom = ? and motdepass = ? ',[nom,password],(erreur,result) => {
                if(erreur){
                    console.log(erreur);
                    res.status(300).render('erreur', { erreur });
                }
                else{
                    if(result.length != 1){
                        req.getConnection((erreur, connection) => {
                            if (erreur) {
                                console.log(erreur);
                                res.status(500).render('erreur', { erreur });
                            }
                            else {
                                connection.query('insert into users(nom,motdepass) values(?,?)', [nom, password], (erreur, result) => {
                                    if (erreur) {
                                        console.log(erreur);
                                        res.status(500).render('erreur', { erreur })
                                    }
                                    else {
                                        console.log(nom);
                                        
                                        res.status(300).redirect('/news'); // envoi de la page et nom de user a la d'accueil apres la creation du compte 
                                    }
                                })
                            }
                        })
                    }
                    else{
                        console.log(erreur);
                        // si le nom d'utilisateur existe deja on affiche un message d'erreur
                        res.status(200).render('login', { message : "Ce nom d'utilisateur existe déjà, essayez un autre nom d'utilisateur" })   
                    }
                }
            })
        }
    })
})
// la route pour la connexion a l'application
router.post('/sign', async (req,res) => {
    let { nom, password } = req.body;
    console.log(nom,password)
    await req.getConnection((erreur,connection) => {
        if(erreur){
            res.status(400).render('erreur', { erreur })
        }
        else{
            connection.query('select * from users where nom = ? and motdepass = ? ',[nom,password],(erreur,data) =>{
                if(erreur){
                    res.status(400).render('erreur', { erreur })
                }
                else{
                    if(data.length < 1){
                        console.log("le nom n'existe pas");
                        console.log(data);
                        res.status(400).render('connection', { message : 'Le compte n\'est pas retrouvé, vérifier bien les identifiants' });
                    }
                    else{
                        res.status(300).redirect('/news');
                        console.log(nom)
                    }
                }
            })
        }
    })
})


router.post("/notes", (req, res) => {
    let id = req.body.id == "" ? null : req.body.id;
    let titre = req.body.titre;
    let description = req.body.description;
    // la condition ternere  sur un meme boutton qui insere et modifie selon la condition
    // on modifie le contenu
    let reqsql = id == null ? 'INSERT INTO note( id, titre, descr) VALUES(?, ?, ?)'
        : 'UPDATE note SET titre = ?, descr = ? WHERE id = ?';

    let donnes = id == null ? [null, titre, description] : [titre, description, id]

    req.getConnection((erreur, connection) => {
        if (erreur) {
            console.log(erreur);
            res.status(500).render('erreur', { erreur });
        }
        else {
            connection.query(reqsql, donnes, (erreur, resultat) => {
                if (erreur) {
                    console.log(erreur);
                    res.status(500).render('erreur', { erreur });
                } else {
                    res.status(300).redirect("/news")
                }
            })
        }
    })

})
// la suppression
router.delete("/note/:id", (req, res) => {
    let id = req.params.id;
    req.getConnection((erreur, connection) => {
        if (erreur) {
            console.log(erreur);
            res.status(500).render('erreur', { erreur });
        }
        else {
            connection.query(`DELETE FROM note WHERE id = ${[id]}`, (erreur, resultat) => {
                if (erreur) {
                    console.log(erreur);
                } else {
                    res.status(200).json({ routeRacine: "/" });
                }
            })
        }
    })
})


module.exports = router;