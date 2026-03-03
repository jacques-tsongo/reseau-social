const express = require('express');
const mysql = require('mysql');
const myconnection = require('express-myconnection');
const notesRoutes = require('./routes/noteRoutres');

const optiondb = {
    host : 'localhost',
    user : 'root',
    password : '',
    port : 3306,
    database : 'notes_db',
    charset : 'utf8mb4'
};

const app = express();

//extraction des donnes du formulaire
app.use(express.urlencoded({extended : true}));

//definir le middleware pour la connection a la base de donnees
app.use(myconnection(mysql,optiondb,'pool'));

//definir le moteur d'affichage
app.set('view engine', 'ejs');
app.set('views', 'IHM');

//definition des routes pour les notes
app.use(notesRoutes);



// app.get('/', (req,res) =>{

//     req.getConnection((erreur,connection) =>{
//         if (erreur) {
//             console.log(erreur);
//         }
//         else{
//             connection.query('SELECT * FROM note', [], (erreur, resultat) =>{
//                 if (erreur) {
//                     console.log(erreur);
//                 } else {
//                     res.status(200).render("index", { resultat });
//                 }
//             })
//         }
//     })
// })

// app.post("/note", (req,res) =>{
// let id = req.body.id == "" ? null : req.body.id;
// let titre = req.body.titre;
// let description = req.body.description;

// let reqsql = id ==null ? 'INSERT INTO note( id, titre, descr) VALUES(?, ?, ?)' 
//     : 'UPDATE note SET titre = ?, descr = ? WHERE id = ?';

//     let donnes = id == null ? [null, titre, description] : [titre, description, id]
 
//  req.getConnection((erreur,connection) =>{
//         if (erreur) {
//             console.log(erreur);
//         }
//         else{
//             connection.query(reqsql, donnes, (erreur, resultat) =>{
//                 if (erreur) {
//                     console.log(erreur);
//                 } else {
//                     res.status(300).redirect("/")
//                 }
//             })
//         }
//     })

// })

// app.delete("/note/:id", (req,res) => {
//     let id = req.params.id;
//     req.getConnection((erreur, connection) =>{
//         if(erreur){
//             console.log(erreur);
//         }
//         else{
//             connection.query("DELETE FROM note WHERE id = ?", [id], (erreur, resultat) =>{
//                 if (erreur) {
//                     console.log(erreur);
//                 } else {
//                     res.status(200).json({routeRacine : "/"});
//                 }
//             })
//         }
//     })
// })

//la connection à la page admin
// app.get('/admin', (req, res) => {
//     res.status(200).render('admin')
// })
//la connection à la page a proopos


app.get('/', (req, res) => {
    res.status(200).render('login')
})

 app.get('/apropos', (req,res) =>{
     res.status(200).render('apropos')
 })
//dans le cas où la page n'a pas été trouvée on envoie celle-ci
app.use((req,res) =>{
    res.status(404).render('pageIntrouvable')
})

app.listen(2001)
console.log('Attente des requettes au port 2001');