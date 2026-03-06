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


// la route principale pour la creation du compte
app.get('/', (req, res) => {
    res.status(200).render('login', { message : null });
})

// la route pour la connexion
app.get('/sign', (req,res) => {
    res.status(200).render('connection');
})

// la route pour la page apropos
 app.get('/apropos', (req,res) =>{
    res.status(200).render('apropos')
 })

 // la route pour la page apropos
//   app.get('/news', (req,res) =>{
//      res.status(200).render('index', { message : null})
//   })

 //dans le cas où la page n'a pas été trouvée on envoie celle-ci
app.use((req,res) =>{
    res.status(404).render('pageIntrouvable')
})

app.listen(2001)
console.log('Attente des requettes au port 2001');