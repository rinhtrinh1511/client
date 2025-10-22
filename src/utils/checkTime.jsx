function checkAndClearExpiredSession() {
  const expiresAt = localStorage.getItem("sessionExpiresAt");

  if (expiresAt && Date.now() > parseInt(expiresAt)) {
    localStorage.clear();

    window.location.href = "/login";
  }
}
export default checkAndClearExpiredSession;
