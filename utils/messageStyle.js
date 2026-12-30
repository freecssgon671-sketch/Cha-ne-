importer fs depuis "fs"
importer stylizedChar depuis "./fancy.js"

export default function stylizedCardMessage(texte) {
  retourner {
    texte : stylizedChar(texte),
    contextInfo: {
      externalAdReply: {
        titre : "Cha-ne-",
        corps : "Cha-ne-",
        miniature : fs.readFileSync("./database/DigiX.jpg"),
        sourceUrl: "https://whatsapp.com",
        mediaType: 1,
        renderLargerThumbnail: false
      }
    }
  }
}