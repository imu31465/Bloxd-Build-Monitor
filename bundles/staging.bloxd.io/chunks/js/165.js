export const id = 165;
export const ids = [165];
export const modules = {
  8363: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      c: () => nU
    });
    var tU = FU(101);
    const aU = "AW-16469618203",
      gU = !(0, tU.isMobileApp)();

    function pU() {
      gU && window.gtag("config", aU)
    }

    function nU() {
      gU && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${aU}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8354: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      BloxdFirebaseSdk: () => KU
    });
    var tU = FU(1409),
      aU = FU(4753),
      gU = FU(8363),
      pU = FU(112),
      nU = FU(101),
      NU = FU(2085),
      dU = FU(2575);
    const AU = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var oU = FU(2204),
      WU = FU(2123);
    class KU {
      constructor() {}
      static async setup() {
        try {
          return await KU.setupInternal()
        } catch (UU) {
          return console.error("Failed to setup Firebase SDK:", UU), null
        }
      }
      static async setupInternal() {
        const UU = await Promise.all([FU.e(331), FU.e(330)]).then((() => FU(44286))),
          uU = await Promise.all([FU.e(331), FU.e(332)]).then((() => FU(44315))),
          xU = await Promise.all([FU.e(331), FU.e(333)]).then((() => FU(44323))),
          LU = UU.initializeApp({
            ...AU,
            measurementId: aU.bloxdGa4MeasurementId
          });
        (0, aU.setUpGtag)(), window.gtag("config", aU.bloxdGa4MeasurementId), (0, aU.markBloxdGa4Configured)(), (0, gU.b)();
        const eU = uU.getAnalytics(LU),
          bU = {
            portal: pU.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        uU.setUserProperties(eU, bU);
        const qU = xU.initializeAuth(LU, {
          persistence: [xU.indexedDBLocalPersistence, xU.browserLocalPersistence, xU.browserSessionPersistence],
          popupRedirectResolver: (0, nU.isMobileApp)() ? void 0 : xU.browserPopupRedirectResolver
        });
        xU.useDeviceLanguage(qU);
        const CU = new xU.GoogleAuthProvider;
        CU.setCustomParameters({
          prompt: "select_account"
        });
        const vU = new xU.OAuthProvider(tU.i[tU.d.APPLE]),
          iU = new xU.OAuthProvider(tU.i[tU.d.MICROSOFT]);
        iU.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const sU = {
          [tU.d.GOOGLE]: CU,
          [tU.d.APPLE]: vU,
          [tU.d.MICROSOFT]: iU
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((UU => {
          const uU = xU.onIdTokenChanged(qU, (FU => {
            uU(), UU()
          }))
        }));
        class GU extends KU {
          setUserProperties(UU) {
            uU.setUserProperties(eU, UU)
          }
          onIdTokenChanged(UU) {
            xU.onIdTokenChanged(qU, UU)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(UU) {
            var uU;
            const FU = await xU.signInWithPopup(qU, sU[UU]);
            return null !== (uU = null === FU || void 0 === FU ? void 0 : FU.user) && void 0 !== uU ? uU : null
          }
          async getCurrentUser(UU) {
            const uU = qU.currentUser;
            if (!uU) return null;
            const {
              signInProvider: FU
            } = await uU.getIdTokenResult(!1);
            return FU === tU.i[UU] ? uU : null
          }
          async signOut(UU) {
            null !== await this.getCurrentUser(UU) && await xU.signOut(qU)
          }
        }
        async function PU(UU, uU) {
          const FU = await NU.appBridge.request(`${UU}.${uU}`, {});
          if (null === FU) return null;
          const tU = "google" === UU ? xU.GoogleAuthProvider.credential(FU.idToken) : vU.credential({
            idToken: FU.idToken
          });
          return (await xU.signInWithCredential(qU, tU)).user
        }
        class hU extends KU {
          setUserProperties(UU) {
            uU.setUserProperties(eU, UU)
          }
          onIdTokenChanged(UU) {
            xU.onIdTokenChanged(qU, UU)
          }
          canSignIn(UU) {
            return null !== (0, dU.d)(UU)
          }
          async signInWithPopup(UU) {
            const uU = (0, dU.d)(UU);
            if (null === uU) return console.warn(`The app can't sign in with ${UU}; check canSignIn first`), null;
            try {
              return await PU(uU, "signIn")
            } catch (FU) {
              if (FU instanceof WU.e && "timeout" === FU.code) return null;
              throw (0, oU.reportClientError)("login_failed", FU, `app_${uU}`), FU
            }
          }
          async getCurrentUser(UU) {
            const uU = qU.currentUser;
            if (uU) {
              const {
                signInProvider: FU
              } = await uU.getIdTokenResult(!1);
              if (FU === tU.i[UU]) return uU
            }
            const FU = (0, dU.d)(UU);
            if (null === FU) return null;
            try {
              return await PU(FU, "getCurrentUser")
            } catch (aU) {
              return console.error(`Failed to get the current ${UU} user from the app:`, aU), null
            }
          }
          async signOut(UU) {
            const uU = (0, dU.d)(UU);
            null !== uU && NU.appBridge.request(`${uU}.signOut`, {}).catch((uU => {
              console.error(`Failed to sign out of ${UU} in the app:`, uU)
            }));
            const FU = qU.currentUser;
            if (FU) {
              const {
                signInProvider: uU
              } = await FU.getIdTokenResult(!1);
              uU === tU.i[UU] && await xU.signOut(qU)
            }
          }
        }
        return (0, nU.isMobileApp)() ? (await NU.appBridge.ready, new hU) : new GU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);