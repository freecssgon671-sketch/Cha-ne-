fonction asynchrone bug(message, client, textes, num) {
    essayer {
        const remoteJid = message.key?.remoteJid;
        await client.sendMessage(remoteJid, {
            image: { url: `database/${num}.jpg` },
            légende : `> ${texts}`,
            contextInfo: {
                externalAdReply: {
                    titre : « Rejoignez notre chaîne WhatsApp »,
                    corps : " 𓆩 𝐃𝐢𝐠𝐢𝐭𝐚𝐥 𝐂𝐫𝐞𝐰 𝟐𝟒𝟑 𓆪 ",
                    mediaType: 1,
                    thumbnailUrl : `https://whatsapp.com/channel/0029VbBT7FdLCoX1TDyQQb1B`,
                    renderLargerThumbnail: false,
                    mediaUrl: `${num}.jpg`,
                    sourceUrl: `${num}.jpg`
                }
            }
        });
    } attraper (e) {
        console.log(e);
    }
}

bug par défaut d'exportation ;