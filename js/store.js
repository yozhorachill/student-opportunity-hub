/*
 * Profile and consent storage, shared by all screens.
 *
 * Rules:
 *  - The profile from the onboarding screen is only a draft (sessionStorage)
 *    until the user makes a choice on the consent screen.
 *  - If personalization is off, no profile is kept at all.
 *  - If personalization is on, the profile is kept in sessionStorage
 *    (cleared when the tab is closed), or in localStorage only if the
 *    user also turned on "Remember my profile on this device".
 *  - Nothing is sent to a server.
 *
 * For screens 4–6: use SOH.getConsent() and SOH.getProfile().
 * getProfile() returns null when the user has not allowed personalization.
 */
const SOH = (() => {
  const KEYS = {
    draft: "soh.draftProfile",
    profile: "soh.profile",
    consent: "soh.consent",
  };

  function read(storage, key) {
    try {
      return JSON.parse(storage.getItem(key));
    } catch (e) {
      return null;
    }
  }

  function write(storage, key, value) {
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* storage blocked — the prototype still works, just without saving */
    }
  }

  function removeEverywhere(key) {
    try {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    } catch (e) {}
  }

  function isEmptyProfile(profile) {
    if (!profile) return true;
    return Object.values(profile).every((v) =>
      Array.isArray(v) ? v.length === 0 : v === "" || v == null
    );
  }

  return {
    saveDraft(profile) {
      if (isEmptyProfile(profile)) {
        removeEverywhere(KEYS.draft);
      } else {
        write(sessionStorage, KEYS.draft, profile);
      }
    },

    getDraft() {
      return read(sessionStorage, KEYS.draft);
    },

    clearDraft() {
      removeEverywhere(KEYS.draft);
    },

    getConsent() {
      return (
        read(localStorage, KEYS.consent) || {
          personalization: false,
          remember: false,
          updatedAt: null,
        }
      );
    },

    getProfile() {
      if (!this.getConsent().personalization) return null;
      return read(localStorage, KEYS.profile) || read(sessionStorage, KEYS.profile);
    },

    /* Profile to show on the consent screen: a fresh draft first, otherwise the saved one */
    getProfileForReview() {
      return this.getDraft() || this.getProfile();
    },

    saveChoices({ personalization, remember }, profile) {
      const consent = {
        personalization: Boolean(personalization),
        remember: Boolean(personalization && remember),
        updatedAt: new Date().toISOString(),
      };

      removeEverywhere(KEYS.profile);
      write(localStorage, KEYS.consent, consent);

      if (consent.personalization && !isEmptyProfile(profile)) {
        write(consent.remember ? localStorage : sessionStorage, KEYS.profile, profile);
      }

      this.clearDraft();
      return consent;
    },

    hasStoredData() {
      return Object.values(KEYS).some((key) => {
        try {
          return localStorage.getItem(key) !== null || sessionStorage.getItem(key) !== null;
        } catch (e) {
          return false;
        }
      });
    },

    deleteAll() {
      Object.values(KEYS).forEach(removeEverywhere);
    },

    isEmptyProfile,
  };
})();
