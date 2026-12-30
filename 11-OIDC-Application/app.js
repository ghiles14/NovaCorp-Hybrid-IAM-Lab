
import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig, loginRequest } from "./authConfig.js";

const msalInstance = new PublicClientApplication(msalConfig);

await msalInstance.initialize();
const redirectResponse = await msalInstance.handleRedirectPromise();

const result = document.getElementById("result");
const status = document.getElementById("status");

let account = redirectResponse?.account
    || msalInstance.getAllAccounts()[0]
    || null;

if (account) {
    msalInstance.setActiveAccount(account);
}

function updateStatus() {
    status.textContent = account
        ? `Connecté : ${account.name}`
        : "Non connecté";

    const roles = account?.idTokenClaims?.roles || [];

    document.getElementById("role").textContent =
        roles.join(", ") || "Aucun";

    const isReader = roles.includes("Reader");
    const isManager = roles.includes("Manager");
    const isAdmin = roles.includes("Admin");

    document.getElementById("read").hidden =
        !(isReader || isManager || isAdmin);

    document.getElementById("edit").hidden =
        !(isManager || isAdmin);

    document.getElementById("admin").hidden =
        !isAdmin;
}

updateStatus();

// Authentification OIDC
document.getElementById("login").onclick = async () => {
    try {
        await msalInstance.loginRedirect(loginRequest);
    } catch (error) {
        result.textContent = error.message;
    }
};

// Affichage des claims de l'ID Token
document.getElementById("claims").onclick = () => {
    if (!account) {
        result.textContent = "Connectez-vous d'abord.";
        return;
    }

    result.textContent = JSON.stringify(
        account.idTokenClaims, null, 2
    );
};

// Appel Microsoft Graph
document.getElementById("graph").onclick = async () => {
    if (!account) {
        result.textContent = "Connectez-vous d'abord.";
        return;
    }

    try {
        const tokenResponse = await msalInstance.acquireTokenSilent({
            scopes: ["User.Read"],
            account: account
        });

        const response = await fetch(
            "https://graph.microsoft.com/v1.0/me",
            {
                headers: {
                    Authorization: `Bearer ${tokenResponse.accessToken}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Erreur Graph : ${response.status}`);
        }

        const data = await response.json();

        result.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        result.textContent = error.message;
    }
};

// Déconnexion
// Déconnexion
document.getElementById("logout").onclick = async () => {
    if (!account) return;

    await msalInstance.logoutRedirect({
        account: account,
        postLogoutRedirectUri: "http://localhost:3000"
    });
};

document.getElementById("read").onclick = () => {
    result.textContent = "Consultation autorisée.";
};

document.getElementById("edit").onclick = () => {
    result.textContent = "Modification autorisée.";
};

document.getElementById("admin").onclick = () => {
    result.textContent = "Administration autorisée.";
};
