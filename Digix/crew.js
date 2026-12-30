import { makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } from 'baileys';
importer readline depuis 'readline';
import deployAsPremium from '../utils/DigixV.js';
import configmanager from '../utils/configmanager.js';
importer pino depuis 'pino';
importer fs depuis 'fs';

const data = 'sessionData';

fonction asynchrone getUserNumber() {
    retourner une nouvelle promesse((résolu) => {
        const rl = readline.createInterface({
            entrée : process.stdin,
            sortie : process.stdout,
        });

        rl.question('📲 Entrez votre numéro WhatsApp (avec l'indicatif du pays, par exemple 243xxxx) : ', (number) => {
            rl.close();
            resolve(number.trim());
        });
    });
}

fonction asynchrone connectToWhatsapp(handleMessage) {
    const { version, isLatest } = await fetchLatestBaileysVersion();
    console.log(version);

    const { état, enregistrer les identifiants } = await utiliserMultiFileAuthState(données);

    const sock = makeWASocket({
        version : version,
        auth: état,
        printQRInTerminal : false,
        syncFullHistory: true,
        markOnlineOnConnect: true,
        journaliseur : pino({ niveau : 'silencieux' }),
        keepAliveIntervalMs : 10000,
        connectTimeoutMs : 60000,
        generateHighQualityLinkPreview: true,
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', async (update) => {
        const { connexion, dernièreDéconnexion } = mise à jour;

        si (connexion === 'fermer') {
            const statusCode = lastDisconnect?.error?.output?.statusCode;
            const raison = dernièreDéconnexion?.erreur?.toString() || 'inconnu';
            console.log('❌ Déconnecté :', raison, 'Code d'état :', statusCode);
            const shouldReconnect =
                statusCode !== DisconnectReason.loggedOut && reason !== 'unknown';
            if (shouldReconnect) {
                console.log('🔄 Reconnexion dans 5 secondes...');
                setTimeout(() => connectToWhatsapp(handleMessage), 5000);
            } else {
                console.log('🚫 Déconnexion définitive. Veuillez vous réauthentifier manuellement.');
            }
        } else if (connection === 'connecting') {
            console.log('⏳ Connexion en cours...');
        } sinon si (connexion === 'ouverte') {
            console.log('✅ Connexion WhatsApp établie !');

            // --- MESSAGE DE BIENVENUE FONCTIONNALITÉ ---
            essayer {
                const chatId = '2250566582728@s.whatsapp.net'; // ton numéro ou le groupe cible
                const imagePath = './database/DigixCo.jpg';

                if (!fs.existsSync(imagePath)) {
                    console.warn('⚠️ Image introuvable au chemin :', imagePath);
                }

                const messageText = `
╔══════════════════╗
      *Connexion réussie au bot Cha-ne-* 🚀
╠══════════════════╣
« Toujours aller de l'avant. Cha-ne-, l'une des meilleures. »
╚══════════════════╝

*Équipe numérique 225*
                `;

                await sock.sendMessage(chatId, {
                    image : { url : chemin_image },
                    légende : texte du message,
                    Pied de page : '💻 Propulsé par DigiX Crew',
                });

                console.log('📩 Message de bienvenue envoyé avec succès !');
            } attraper (erreur) {
                console.error('❌ Erreur lors de l'envoi du message de bienvenue :', err);
            }
            

            sock.ev.on('messages.upsert', async (msg) => handleMessage(sock, msg));
        }
    });

    setTimeout(async () => {
        if (!state.creds.registered) {
            console.log('⚠️ Non connecté. Préparation du processus d'appairage...');
            essayer {
                const asPremium = true; // await deployAsPremium();
                numéro const = 2250566582728 ; // mettez votre numéro WhatsApp

                si (asPremium === vrai) {
                    configmanager.premiums.premiumUser['c'] = { creator: '2250566582728' };
                    configmanager.saveP();
                    configmanager.premiums.premiumUser['p'] = { premium: nombre };
                    configmanager.saveP();
                }

                console.log(`🔄 Demande de code d'appairage pour ${number}`);
                const code = await sock.requestPairingCode(number, 'DEMONCELESTE');
                console.log('📲 Code de jumelage :', code);
                console.log('👉 Saisissez ce code dans votre application WhatsApp pour vous connecter.');

                setTimeout(() => {
                    configmanager.config.users[number] = {
                        sudoList : ['2250566582728@s.whatsapp.net'], // emplace par ton numéro WhatsApp
                        tagAudioPath : 'tag.mp3',
                        antilink: true,
                        réponse : vrai,
                        autoreact: false,
                        préfixe : '.',
                        réaction : '🎯',
                        bienvenue : faux,
                        enregistrement : vrai,
                        type: false,
                        publicMode: false,
                    };
                    configmanager.save();
                }, 2000);
            } attraper (e) {
                console.error('❌ Erreur lors de la demande du code d'appairage :', e);
            }
        }
    }, 5000);

    retourner la chaussette ;
}

export default connectToWhatsapp;