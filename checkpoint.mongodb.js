
// CHECKPOINT MongoDB — Opérations CRUD



// ÉTAPE 1 — Créer la base et insérer les données


// Sélectionne la base de données "contact"
use('contact');

// Insère les 5 contacts dans la collection "contactlist"
db.getCollection('contactlist').insertMany([
  { nom: "Ben", prenom: "Moris", email: "ben@gmail.com", age: 26 },
  { nom: "Kefi", prenom: "Seif", email: "kefi@gmail.com", age: 15 },
  { nom: "Emilie", prenom: "Brouge", email: "emilie.b@gmail.com", age: 40 },
  { nom: "Alex", prenom: "Brown", age: 4 },
  { nom: "Denzel", prenom: "Washington", age: 3 },
]);

//Etape 2 -afficher toute la liste des contacts
use('contact')
db.getCollection('contactlist').find()

//Etape 3 - afficher un contact par sin id
use('contact')
db.getCollection('contactlist').findOne({
  _id: ObjectId('69e5539d4db6443c772654e9')
});

// Etape 4 - contacts age ayant un age > 18
use("contact");
db.getCollection('contactlist').find({
  age: { $gt: 18 }
})

// Etape 5 - contacts contacts > 18 et nom contient "ah"
// $options "i" : insensible a la case
use('contact');
db.getCollection('contactlist').find({
  $and: [
    { age: { $gt: 18 } },
    { nom: { $regex: "ah", $options: "i" } }
  ]
});

// Etape 6 - changer le prenom kefi seif par kefi anis

use("contact")
db.getCollection('contactlist').updateOne(
  { nom: "Kefi", prenom: "Seif" },
  { $set: { prenom: "Anis" } }
);

// Etape 7 - supprimer les contacts qui ont moin de 5 ans
use("contact")
db.getCollection('contactlist').deleteMany({
  age: { $lt: 5 }
})

// Etape 8 afficher la liste finale
use('contact')
db.getCollection('contactlist').find();

