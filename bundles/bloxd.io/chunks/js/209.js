export const id = 209;
export const ids = [209];
export const modules = {
  10523: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      f: () => KU
    });
    var nU = eU(113);
    const FU = "AW-16469618203",
      OU = !(0, nU.isMobileApp)();

    function pU() {
      OU && window.gtag("config", FU)
    }

    function KU() {
      OU && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${FU}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10517: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      BloxdFirebaseSdk: () => lU
    });
    var nU = eU(1215),
      FU = eU(5985),
      OU = eU(10523),
      pU = eU(123),
      KU = eU(113),
      TU = eU(2367),
      wU = eU(2907);
    const qU = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var uU = eU(2471),
      AU = eU(2401);
    class lU {
      constructor() {}
      static async setup() {
        try {
          return await lU.setupInternal()
        } catch (UU) {
          return console.error("Failed to setup Firebase SDK:", UU), null
        }
      }
      static async setupInternal() {
        const UU = await Promise.all([eU.e(346), eU.e(345)]).then((() => eU(44083))),
          jU = await Promise.all([eU.e(346), eU.e(347)]).then((() => eU(44109))),
          JU = await Promise.all([eU.e(346), eU.e(348)]).then((() => eU(44117))),
          WU = UU.initializeApp({
            ...qU,
            measurementId: FU.bloxdGa4MeasurementId
          });
        (0, FU.setUpGtag)(), window.gtag("config", FU.bloxdGa4MeasurementId), (0, FU.markBloxdGa4Configured)(), (0, OU.d)();
        const aU = jU.getAnalytics(WU),
          zU = {
            portal: pU.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        jU.setUserProperties(aU, zU);
        const fU = JU.initializeAuth(WU, {
          persistence: [JU.indexedDBLocalPersistence, JU.browserLocalPersistence, JU.browserSessionPersistence],
          popupRedirectResolver: (0, KU.isMobileApp)() ? void 0 : JU.browserPopupRedirectResolver
        });
        JU.useDeviceLanguage(fU);
        const tU = new JU.GoogleAuthProvider;
        tU.setCustomParameters({
          prompt: "select_account"
        });
        const HU = new JU.OAuthProvider(nU.k[nU.d.APPLE]),
          DU = new JU.OAuthProvider(nU.k[nU.d.MICROSOFT]);
        DU.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const RU = {
          [nU.d.GOOGLE]: tU,
          [nU.d.APPLE]: HU,
          [nU.d.MICROSOFT]: DU
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((UU => {
          const jU = JU.onIdTokenChanged(fU, (eU => {
            jU(), UU()
          }))
        }));
        const LU = async UU => {
          const jU = fU.currentUser;
          return null !== jU && (await jU.getIdTokenResult(!1)).signInProvider === nU.k[UU] ? jU : null
        }, SU = async UU => {
          var jU;
          const eU = await LU(UU);
          if (null === eU) return null;
          const FU = eU.providerData.find((jU => jU.providerId === nU.k[UU]));
          return null !== (jU = null === FU || void 0 === FU ? void 0 : FU.email) && void 0 !== jU ? jU : eU.email
        };
        class cU extends lU {
          setUserProperties(UU) {
            jU.setUserProperties(aU, UU)
          }
          onIdTokenChanged(UU) {
            JU.onIdTokenChanged(fU, UU)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(UU) {
            var jU;
            const eU = await JU.signInWithPopup(fU, RU[UU]);
            return null !== (jU = null === eU || void 0 === eU ? void 0 : eU.user) && void 0 !== jU ? jU : null
          }
          async getCurrentUser(UU) {
            return await LU(UU)
          }
          async getCurrentUserEmail(UU) {
            return await SU(UU)
          }
          async signOut(UU) {
            null !== await this.getCurrentUser(UU) && await JU.signOut(fU)
          }
        }
        async function NU(UU, jU) {
          const eU = await TU.appBridge.request(`${UU}.${jU}`, {});
          if (null === eU) return null;
          const nU = "google" === UU ? JU.GoogleAuthProvider.credential(eU.idToken) : HU.credential({
            idToken: eU.idToken
          });
          return (await JU.signInWithCredential(fU, nU)).user
        }
        class XU extends lU {
          setUserProperties(UU) {
            jU.setUserProperties(aU, UU)
          }
          onIdTokenChanged(UU) {
            JU.onIdTokenChanged(fU, UU)
          }
          canSignIn(UU) {
            return null !== (0, wU.d)(UU)
          }
          async signInWithPopup(UU) {
            const jU = (0, wU.d)(UU);
            if (null === jU) return console.warn(`The app can't sign in with ${UU}; check canSignIn first`), null;
            try {
              return await NU(jU, "signIn")
            } catch (eU) {
              if (eU instanceof AU.d && "timeout" === eU.code) return null;
              throw (0, uU.reportClientError)("login_failed", eU, `app_${jU}`), eU
            }
          }
          async getCurrentUser(UU) {
            const jU = await LU(UU);
            if (null !== jU) return jU;
            const eU = (0, wU.d)(UU);
            if (null === eU) return null;
            try {
              return await NU(eU, "getCurrentUser")
            } catch (nU) {
              return console.error(`Failed to get the current ${UU} user from the app:`, nU), null
            }
          }
          async getCurrentUserEmail(UU) {
            return await SU(UU)
          }
          async signOut(UU) {
            const jU = (0, wU.d)(UU);
            null !== jU && TU.appBridge.request(`${jU}.signOut`, {}).catch((jU => {
              console.error(`Failed to sign out of ${UU} in the app:`, jU)
            })), null !== await LU(UU) && await JU.signOut(fU)
          }
        }
        return (0, KU.isMobileApp)() ? (await TU.appBridge.ready, new XU) : new cU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);