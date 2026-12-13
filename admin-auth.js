(function (global) {
  const adminEmail = "admin@refurnish.local";
  const adminPassword = "DemoOnly-Admin-2026";
  const sessionKey = "refurnishAdminAuthenticated";

  function signIn(email, password) {
    if (
      email.trim().toLocaleLowerCase() !== adminEmail ||
      password !== adminPassword
    ) {
      return false;
    }

    global.sessionStorage.setItem(sessionKey, "true");
    return true;
  }

  function isAuthenticated() {
    return global.sessionStorage.getItem(sessionKey) === "true";
  }

  function signOut() {
    global.sessionStorage.removeItem(sessionKey);
  }

  global.RefurnishAdminAuth = Object.freeze({
    signIn,
    isAuthenticated,
    signOut,
  });
})(window);
