export const id = 171;
export const ids = [171];
export const modules = {
  8801: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      f: () => GP
    });
    var AP = RP(115);
    const fP = "AW-16469618203",
      sP = !(0, AP.isMobileApp)();

    function SP() {
      sP && window.gtag("config", fP)
    }

    function GP() {
      sP && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${fP}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8796: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      BloxdFirebaseSdk: () => vP
    });
    var AP = RP(1426),
      fP = RP(5129),
      sP = RP(8801),
      SP = RP(127),
      GP = RP(115),
      lP = RP(2084),
      wP = RP(2589);
    const IP = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var gP = RP(2216),
      jP = RP(2129);
    class vP {
      constructor() {}
      static async setup() {
        try {
          return await vP.setupInternal()
        } catch (PP) {
          return console.error("Failed to setup Firebase SDK:", PP), null
        }
      }
      static async setupInternal() {
        const PP = await Promise.all([RP.e(339), RP.e(338)]).then((() => RP(45046))),
          JP = await Promise.all([RP.e(339), RP.e(340)]).then((() => RP(45075))),
          yP = await Promise.all([RP.e(339), RP.e(341)]).then((() => RP(45080))),
          zP = PP.initializeApp({
            ...IP,
            measurementId: fP.bloxdGa4MeasurementId
          });
        (0, fP.setUpGtag)(), window.gtag("config", fP.bloxdGa4MeasurementId), (0, fP.markBloxdGa4Configured)(), (0, sP.d)();
        const pP = JP.getAnalytics(zP),
          xP = {
            portal: SP.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        JP.setUserProperties(pP, xP);
        const LP = yP.initializeAuth(zP, {
          persistence: [yP.indexedDBLocalPersistence, yP.browserLocalPersistence, yP.browserSessionPersistence],
          popupRedirectResolver: (0, GP.isMobileApp)() ? void 0 : yP.browserPopupRedirectResolver
        });
        yP.useDeviceLanguage(LP);
        const HP = new yP.GoogleAuthProvider;
        HP.setCustomParameters({
          prompt: "select_account"
        });
        const ZP = new yP.OAuthProvider(AP.l[AP.d.APPLE]),
          nP = new yP.OAuthProvider(AP.l[AP.d.MICROSOFT]);
        nP.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const DP = {
          [AP.d.GOOGLE]: HP,
          [AP.d.APPLE]: ZP,
          [AP.d.MICROSOFT]: nP
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((PP => {
          const JP = yP.onIdTokenChanged(LP, (RP => {
            JP(), PP()
          }))
        }));
        class TP extends vP {
          setUserProperties(PP) {
            JP.setUserProperties(pP, PP)
          }
          onIdTokenChanged(PP) {
            yP.onIdTokenChanged(LP, PP)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(PP) {
            var JP;
            const RP = await yP.signInWithPopup(LP, DP[PP]);
            return null !== (JP = null === RP || void 0 === RP ? void 0 : RP.user) && void 0 !== JP ? JP : null
          }
          async getCurrentUser(PP) {
            const JP = LP.currentUser;
            if (!JP) return null;
            const {
              signInProvider: RP
            } = await JP.getIdTokenResult(!1);
            return RP === AP.l[PP] ? JP : null
          }
          async signOut(PP) {
            null !== await this.getCurrentUser(PP) && await yP.signOut(LP)
          }
        }
        async function hP(PP, JP) {
          const RP = await lP.appBridge.request(`${PP}.${JP}`, {});
          if (null === RP) return null;
          const AP = "google" === PP ? yP.GoogleAuthProvider.credential(RP.idToken) : ZP.credential({
            idToken: RP.idToken
          });
          return (await yP.signInWithCredential(LP, AP)).user
        }
        class aP extends vP {
          setUserProperties(PP) {
            JP.setUserProperties(pP, PP)
          }
          onIdTokenChanged(PP) {
            yP.onIdTokenChanged(LP, PP)
          }
          canSignIn(PP) {
            return null !== (0, wP.d)(PP)
          }
          async signInWithPopup(PP) {
            const JP = (0, wP.d)(PP);
            if (null === JP) return console.warn(`The app can't sign in with ${PP}; check canSignIn first`), null;
            try {
              return await hP(JP, "signIn")
            } catch (RP) {
              if (RP instanceof jP.b && "timeout" === RP.code) return null;
              throw (0, gP.reportClientError)("login_failed", RP, `app_${JP}`), RP
            }
          }
          async getCurrentUser(PP) {
            const JP = LP.currentUser;
            if (JP) {
              const {
                signInProvider: RP
              } = await JP.getIdTokenResult(!1);
              if (RP === AP.l[PP]) return JP
            }
            const RP = (0, wP.d)(PP);
            if (null === RP) return null;
            try {
              return await hP(RP, "getCurrentUser")
            } catch (fP) {
              return console.error(`Failed to get the current ${PP} user from the app:`, fP), null
            }
          }
          async signOut(PP) {
            const JP = (0, wP.d)(PP);
            null !== JP && lP.appBridge.request(`${JP}.signOut`, {}).catch((JP => {
              console.error(`Failed to sign out of ${PP} in the app:`, JP)
            }));
            const RP = LP.currentUser;
            if (RP) {
              const {
                signInProvider: JP
              } = await RP.getIdTokenResult(!1);
              JP === AP.l[PP] && await yP.signOut(LP)
            }
          }
        }
        return (0, GP.isMobileApp)() ? (await lP.appBridge.ready, new aP) : new TP
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);