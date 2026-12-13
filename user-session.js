(function (global) {
  const profilesKey = "refurnishProfiles";
  const sessionKey = "refurnishCurrentUser";

  function getProfiles() {
    const storedProfiles = global.localStorage.getItem(profilesKey);

    if (storedProfiles === null) {
      return [];
    }

    const profiles = JSON.parse(storedProfiles);

    if (!Array.isArray(profiles)) {
      throw new Error("Saved user profiles are not in the expected format.");
    }

    return profiles;
  }

  function getCurrentUser() {
    let storedUser = global.localStorage.getItem(sessionKey);

    if (storedUser === null) {
      storedUser = global.sessionStorage.getItem(sessionKey);

      if (storedUser !== null) {
        global.localStorage.setItem(sessionKey, storedUser);
      }
    }

    if (storedUser === null) {
      return null;
    }

    const user = JSON.parse(storedUser);
    return user && typeof user.name === "string" ? user : null;
  }

  function startSession(profile) {
    const user = {
      name: profile.name,
      email: profile.email,
      role: profile.role,
    };

    global.localStorage.setItem(sessionKey, JSON.stringify(user));
    global.sessionStorage.removeItem(sessionKey);
    return user;
  }

  function register(profile) {
    const profiles = getProfiles();
    const email = profile.email.toLocaleLowerCase();
    const existingIndex = profiles.findIndex(
      (savedProfile) => savedProfile.email.toLocaleLowerCase() === email,
    );
    const savedProfile = { ...profile, email };

    if (existingIndex === -1) {
      profiles.push(savedProfile);
    } else {
      profiles[existingIndex] = savedProfile;
    }

    global.localStorage.setItem(profilesKey, JSON.stringify(profiles));
    return startSession(savedProfile);
  }

  function signIn(identifier) {
    const normalizedIdentifier = identifier.trim().toLocaleLowerCase();
    const profile = getProfiles().find(
      (savedProfile) =>
        savedProfile.email.toLocaleLowerCase() === normalizedIdentifier ||
        savedProfile.name.toLocaleLowerCase() === normalizedIdentifier,
    );

    return profile ? startSession(profile) : null;
  }

  function signOut() {
    global.localStorage.removeItem(sessionKey);
    global.sessionStorage.removeItem(sessionKey);
  }

  global.RefurnishUserSession = Object.freeze({
    getCurrentUser,
    register,
    signIn,
    signOut,
  });
})(window);
