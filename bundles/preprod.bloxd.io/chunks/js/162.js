export const id = 162;
export const ids = [162];
export const modules = {
  7945: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BloxdFirebaseSdk: () => hC
    });
    var oC = lC(1301),
      aC = lC(4178),
      PC = lC(137),
      AC = lC(125),
      KC = lC(1941),
      LC = lC(2350);
    const vC = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var bC = lC(2033),
      cC = lC(1974);
    class hC {
      constructor() {}
      static async setup() {
        try {
          return await hC.setupInternal()
        } catch (CC) {
          return console.error("Failed to setup Firebase SDK:", CC), null
        }
      }
      static async setupInternal() {
        const CC = await Promise.all([lC.e(310), lC.e(309)]).then((() => lC(43029))),
          DC = await Promise.all([lC.e(310), lC.e(311)]).then((() => lC(43054))),
          kC = await Promise.all([lC.e(310), lC.e(312)]).then((() => lC(43056))),
          QC = CC.initializeApp({
            ...vC,
            measurementId: aC.bloxdGa4MeasurementId
          });
        (0, aC.setUpGtag)(), window.gtag("config", aC.bloxdGa4MeasurementId), (0, aC.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
        const rC = DC.getAnalytics(QC),
          yC = {
            portal: PC.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        DC.setUserProperties(rC, yC);
        const iC = kC.initializeAuth(QC, {
          persistence: [kC.indexedDBLocalPersistence, kC.browserLocalPersistence, kC.browserSessionPersistence],
          popupRedirectResolver: (0, AC.isMobileApp)() ? void 0 : kC.browserPopupRedirectResolver
        });
        kC.useDeviceLanguage(iC);
        const XC = new kC.GoogleAuthProvider;
        XC.setCustomParameters({
          prompt: "select_account"
        });
        const RC = new kC.OAuthProvider(oC.i[oC.c.APPLE]),
          EC = new kC.OAuthProvider(oC.i[oC.c.MICROSOFT]);
        EC.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const xC = {
          [oC.c.GOOGLE]: XC,
          [oC.c.APPLE]: RC,
          [oC.c.MICROSOFT]: EC
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((CC => {
          const DC = kC.onIdTokenChanged(iC, (lC => {
            DC(), CC()
          }))
        }));
        class nC extends hC {
          setUserProperties(CC) {
            DC.setUserProperties(rC, CC)
          }
          onIdTokenChanged(CC) {
            kC.onIdTokenChanged(iC, CC)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(CC) {
            var DC;
            const lC = await kC.signInWithPopup(iC, xC[CC]);
            return null !== (DC = null === lC || void 0 === lC ? void 0 : lC.user) && void 0 !== DC ? DC : null
          }
          async getCurrentUser(CC) {
            const DC = iC.currentUser;
            if (!DC) return null;
            const {
              signInProvider: lC
            } = await DC.getIdTokenResult(!1);
            return lC === oC.i[CC] ? DC : null
          }
          async signOut(CC) {
            null !== await this.getCurrentUser(CC) && await kC.signOut(iC)
          }
        }
        async function wC(CC, DC) {
          const lC = await KC.d.request(`${CC}.${DC}`, {});
          if (null === lC) return null;
          const oC = "google" === CC ? kC.GoogleAuthProvider.credential(lC.idToken) : RC.credential({
            idToken: lC.idToken
          });
          return (await kC.signInWithCredential(iC, oC)).user
        }
        class uC extends hC {
          setUserProperties(CC) {
            DC.setUserProperties(rC, CC)
          }
          onIdTokenChanged(CC) {
            kC.onIdTokenChanged(iC, CC)
          }
          canSignIn(CC) {
            return null !== (0, LC.e)(CC)
          }
          async signInWithPopup(CC) {
            const DC = (0, LC.e)(CC);
            if (null === DC) return console.warn(`The app can't sign in with ${CC}; check canSignIn first`), null;
            try {
              return await wC(DC, "signIn")
            } catch (lC) {
              if (lC instanceof cC.e && "timeout" === lC.code) return null;
              throw (0, bC.reportClientError)("login_failed", lC, `app_${DC}`), lC
            }
          }
          async getCurrentUser(CC) {
            const DC = iC.currentUser;
            if (DC) {
              const {
                signInProvider: lC
              } = await DC.getIdTokenResult(!1);
              if (lC === oC.i[CC]) return DC
            }
            const lC = (0, LC.e)(CC);
            if (null === lC) return null;
            try {
              return await wC(lC, "getCurrentUser")
            } catch (aC) {
              return console.error(`Failed to get the current ${CC} user from the app:`, aC), null
            }
          }
          async signOut(CC) {
            const DC = (0, LC.e)(CC);
            null !== DC && KC.d.request(`${DC}.signOut`, {}).catch((DC => {
              console.error(`Failed to sign out of ${CC} in the app:`, DC)
            }));
            const lC = iC.currentUser;
            if (lC) {
              const {
                signInProvider: DC
              } = await lC.getIdTokenResult(!1);
              DC === oC.i[CC] && await kC.signOut(iC)
            }
          }
        }
        return (0, AC.isMobileApp)() ? (await KC.d.ready, new uC) : new nC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);