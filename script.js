// 🦁 Importe cette fonction
import { prompt } from "./helper.js";

console.log("NODE-MAILER ™️");

// 🦁 Récupère le mail, l'objet et le message
const mail_user = await prompt("Enter your mail adress.\n");
const mail_object = await prompt("Enter the mail object.\n");

if (mail_user.length === 0 || mail_object.length === 0) {
  console.error("[Error] - Mail user or mail object is empty.");
  process.exit(1);
}

const mail_message = await prompt("Enter mail message.\n");

// 🦁 Affiche un log
// - Indiquant que le mail est en train d'être envoyé
// - Le mail du destinataire
// - L'objet du mail
// - Le message du mail
const mail = `
The mail is sending...
To User : ${mail_user}
Object : ${mail_object}
${mail_message}
`;

console.log(mail);
