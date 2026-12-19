// En local, le site utilise l'API sur la machine. Ailleurs, il utilise l'API publique.
const isLocalSite = ["localhost", "127.0.0.1"].includes(window.location.hostname);

window.P0_CONFIG = {
  // Remplacer par l'URL HTTPS de l'API déployée avant de publier le site.
  API_BASE: isLocalSite ? "http://localhost:3001" : "https://xyolir.github.io/Bot_Sakura/",
  // Client ID de l'application Discord du bot
  BOT_CLIENT_ID: "1460310869320663040",
  // Permissions requises par le bot; evite de lui accorder Administrator.
  BOT_PERMISSIONS: "1374658194518",
};
