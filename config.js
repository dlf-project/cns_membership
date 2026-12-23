/* ============================================================
   CNS MEMBERSHIP — ONE place to set the backend endpoint.
   Paste your LIVE Google Apps Script Web App /exec URL below.
   (Apps Script editor -> Deploy -> Manage deployments -> copy the
    Web app URL that ends in /exec. Use "Edit -> Deploy" to update
    the SAME deployment so this URL never changes.)
   This is NOT a secret — it is only the public web-app address.
   No Paystack key or password ever goes in this file.
   ============================================================ */
window.CNS_APPS_SCRIPT_EXEC = "https://script.google.com/macros/s/AKfycbxDFCcwZY3Yhh6ao4qGEF8AQobJDNYs5BPzFYrsRVCxa9J4THvxkrEgNVY1jYLhquj_xA/exec";

/* Wire it into both member pages. A ?post= value in a link still wins,
   so the engine's e-mailed acknowledgement links keep working as-is. */
window.ACK = Object.assign({ postUrl: window.CNS_APPS_SCRIPT_EXEC }, window.ACK || {});
window.NOM = Object.assign({ postUrl: window.CNS_APPS_SCRIPT_EXEC }, window.NOM || {});
