importer configmanager depuis "../utils/configmanager.js"
importer fs depuis 'fs/promises'
importer le groupe depuis '../commands/group.js'
importer le bloc depuis '../commands/block.js'
import viewonce from '../commands/viewonce.js'
//importer kill depuis '../commands/kill.js'
importer tiktok depuis '../commands/tiktok.js'
importer play depuis '../commands/play.js'
importer sudo depuis '../commands/sudo.js'
importer tag depuis '../commands/tag.js'
import take from '../commands/take.js'
importer sticker depuis '../commands/sticker.js'
importer img depuis '../commands/img.js'
importer url depuis '../commands/url.js'
importer sender depuis '../commands/sender.js'
import fuck from '../commands/fuck.js'
importer bug depuis '../commands/bug.js'
importer dlt depuis '../commands/dlt.js'
importer save depuis '../commands/save.js'
importer pp depuis '../commands/pp.js'
importer les primes depuis '../commands/premiums.js'
importer les réactions depuis '../commands/reactions.js'
importer les médias depuis '../commands/media.js'
importer set depuis '../commands/set.js'
import fancy from '../commands/fancy.js'
import react from "../utils/react.js"
importer les informations depuis "../commands/menu.js"
import { pingTest } from "../commands/ping.js"
importer auto depuis '../commands/auto.js'
importer uptime depuis '../commands/uptime.js'

fonction asynchrone handleIncomingMessage(client, événement) {
    let lid = client?.user?.lid.split(':')[0] + '@lid'
    const nombre = client.user.id.split(':')[0]
    const messages = event.messages
    const publicMode = configmanager.config.users[number].publicMode
    const prefix = configmanager.config.users[number].prefix

    pour (const message de messages) {
        const messageBody = (message.message?.extendedTextMessage?.text ||
                           message.message?.conversation || '').toLowerCase()
        const remoteJid = message.key.remoteJid
        const approvedUsers = configmanager.config.users[number].sudoList

        si (!messageBody || !remoteJid) continuer

        console.log('📨 Message:', messageBody.substring(0, 50))
        
        auto.autotype(client, message)
        auto.autorecord(client, message)
        tag.respond(client, message)

        reactions.auto(
            client,
            message,
            configmanager.config.users[number].autoreact,
            configmanager.config.users[number].emoji
        )

        si (messageBody.startsWith(prefix) &&
            (publicMode ||
             message.key.fromMe ||
             approvedUsers.includes(message.key.participant || message.key.remoteJid) ||
             lid.includes(message.key.participant || message.key.remoteJid))) {

            const commandAndArgs = messageBody.slice(prefix.length).trim()
            const parts = commandAndArgs.split(/\s+/)
            const commande = parties[0]

            switch (commande) {
                cas 'uptime': // @cat: utilitaires
                    await react(client, message)
                    attendre uptime(client, message)
                    pause

                cas 'ping': // @cat: utilitaires
                    await react(client, message)
                    await pingTest(client, message)
                    pause

                cas 'menu': // @cat: utilitaires
                    await react(client, message)
                    attendre info(client, message)
                    pause

                cas 'fancy': // @cat: utilitaires
                    await react(client, message)
                    await fancy(client, message)
                    pause

                cas 'setpp': // @cat: utilitaires
                    await react(client, message)
                    await pp.setpp(client, message)
                    pause

                cas 'getpp': // @cat: utilitaires
                    await react(client, message)
                    await pp.getpp(client, message)
                    pause

                cas 'sudo': // @cat: propriétaire
                    await react(client, message)
                    attendre sudo.sudo(client, message, utilisateurs approuvés)
                    configmanager.save()
                    pause

                cas 'delsudo': // @cat: propriétaire
                    await react(client, message)
                    attendre sudo.delsudo(client, message, utilisateurs approuvés)
                    configmanager.save()
                    pause

                cas 'public': // @cat: paramètres
                    await react(client, message)
                    await set.isPublic(message, client)
                    pause

                cas 'setprefix': // @cat: paramètres
                    await react(client, message)
                    await set.setprefix(message, client)
                    pause

                cas 'autotype': // @cat: paramètres
                    await react(client, message)
                    await set.setautotype(message, client)
                    pause

                cas 'autorecord': // @cat: paramètres
                    await react(client, message)
                    await set.setautorecord(message, client)
                    pause

                cas 'bienvenue': // @cat: paramètres
                    await react(client, message)
                    await set.setwelcome(message, client)
                    pause

                cas 'photo': // @cat: média
                    await react(client, message)
                    await media.photo(client, message)
                    pause

                cas 'toaudio': // @cat: média
                    await react(client, message)
                    await media.tomp3(client, message)
                    pause

                cas 'autocollant': // @cat: média
                    await react(client, message)
                    attendre sticker(client, message)
                    pause

                cas 'play': // @cat: média
                    await react(client, message)
                    await play(message, client)
                    pause

                cas 'img': // @cat: média
                    await react(client, message)
                    await img(message, client)
                    pause

                cas 'vv': // @cat: média
                    await react(client, message)
                    await viewonce(client, message)
                    pause

                cas 'save': // @cat: média
                    await react(client, message)
                    await save(client, message)
                    pause

                cas 'tiktok': // @cat: média
                    await react(client, message)
                    await tiktok(client, message)
                    pause

                cas 'url': // @cat: média
                    await react(client, message)
                    await url(client, message)
                    pause

                cas 'tag': // @cat: groupe
                    await react(client, message)
                    await tag.tag(client, message)
                    pause

                cas 'tagall': // @cat: groupe
                    await react(client, message)
                    await tag.tagall(client, message)
                    pause

                cas 'tagadmin': // @cat: groupe
                    await react(client, message)
                    await tag.tagadmin(client, message)
                    pause

                cas 'kick': // @cat: groupe
                    await react(client, message)
                    await group.kick(client, message)
                    pause

                cas 'kickall': // @cat: groupe
                    await react(client, message)
                    await group.kickall(client, message)
                    pause

                cas 'kickall2': // @cat: groupe
                    await react(client, message)
                    await group.kickall2(client, message)
                    pause

                cas 'promouvoir': // @cat: groupe
                    await react(client, message)
                    await group.promote(client, message)
                    pause

                cas 'démote': // @cat: groupe
                    await react(client, message)
                    await group.demote(client, message)
                    pause

                cas 'promoteall': // @cat: groupe
                    await react(client, message)
                    await group.pall(client, message)
                    pause

                cas 'demoteall': // @cat: groupe
                    await react(client, message)
                    await group.dall(client, message)
                    pause

                cas 'mute': // @cat: groupe
                    await react(client, message)
                    await group.mute(client, message)
                    pause

                cas 'unmute': // @cat: groupe
                    await react(client, message)
                    await group.unmute(client, message)
                    pause

                cas 'gclink': // @cat: groupe
                    await react(client, message)
                    await group.gclink(client, message)
                    pause

                cas 'antilink': // @cat: groupe
                    await react(client, message)
                    await group.antilink(client, message)
                    pause

                cas 'bye': // @cat: groupe
                    await react(client, message)
                    await group.bye(client, message)
                    pause

                cas 'block': // @cat: modération
                    await react(client, message)
                    await block.block(client, message)
                    pause

                cas 'débloquer': // @cat: modération
                    await react(client, message)
                    await block.unblock(client, message)
                    pause

                cas 'close': // @cat: bug
                    await react(client, message)
                    await hell(client, message)
                    pause

               // cas 'kill': // @cat: bug
                  // attendre react(client, message)
                  // attendre kill(client, message)
                  // break

                cas 'fuck': // @cat: bug
                    await react(client, message)
                    await fuck(client, message)
                    pause

                cas 'addprem': // @cat: premium
    await react(client, message);
    await premiums.addprem(client, message);
    configmanager.saveP();
    pause;

cas 'delprem': // @cat: premium
    await react(client, message);
    await premiums.delprem(client, message);
    configmanager.saveP();
    pause;

                cas 'test': // @cat: créateur
                    await react(client, message)
                    pause

                cas 'join': // @cat: groupe
                    await react(client, message)
                    await group.setJoin(client, message)
                    pause

                cas 'auto-promote': // @cat: premium
                    await react(client, message)
                    si (premium.includes(number + "@s.whatsapp.net")) {
                        await group.autoPromote(client, message)
                    } else {
                        await bug(client, message, "commande réservée aux utilisateurs premium.", 3)
                    }
                    pause

                cas 'auto-démolition': // @cat: premium
                    await react(client, message)
                    si (premium.includes(number + "@s.whatsapp.net")) {
                        await group.autoDemote(client, message)
                    } else {
                        await bug(client, message, "commande réservée aux utilisateurs premium.", 3)
                    }
                    pause

                cas 'auto-gauche': // @cat: premium
                    await react(client, message)
                    si (premium.includes(number + "@s.whatsapp.net")) {
                        await group.autoLeft(client, message)
                    } else {
                        await bug(client, message, "commande réservée aux utilisateurs premium.", 3)
                    }
                    pause
            }
        }

        await group.linkDetection(client, message)
    }
}

export default handleIncomingMessage