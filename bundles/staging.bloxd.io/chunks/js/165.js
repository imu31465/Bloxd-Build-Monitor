export const id = 165;
export const ids = [165];
export const modules = {
  8501: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      g: () => iF
    });
    var KF = IF(120);
    const sF = "AW-16469618203",
      AF = !(0, KF.isMobileApp)();

    function uF() {
      AF && window.gtag("config", sF)
    }

    function iF() {
      AF && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${sF}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8496: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      BloxdFirebaseSdk: () => QF
    });
    var KF = IF(1384),
      sF = IF(4580),
      AF = IF(8501),
      uF = IF(128),
      iF = IF(120),
      bF = IF(1967),
      oF = IF(2482);
    const rF = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var GF = IF(2065),
      kF = IF(2004);
    class QF {
      constructor() {}
      static async setup() {
        try {
          return await QF.setupInternal()
        } catch (FF) {
          return console.error("Failed to setup Firebase SDK:", FF), null
        }
      }
      static async setupInternal() {
        const FF = await Promise.all([IF.e(330), IF.e(329)]).then((() => IF(43960))),
          cF = await Promise.all([IF.e(330), IF.e(331)]).then((() => IF(43994))),
          YF = await Promise.all([IF.e(330), IF.e(332)]).then((() => IF(43997))),
          zF = FF.initializeApp({
            ...rF,
            measurementId: sF.bloxdGa4MeasurementId
          });
        (0, sF.setUpGtag)(), window.gtag("config", sF.bloxdGa4MeasurementId), (0, sF.markBloxdGa4Configured)(), (0, AF.c)();
        const BF = cF.getAnalytics(zF),
          JF = {
            portal: uF.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        cF.setUserProperties(BF, JF);
        const SF = YF.initializeAuth(zF, {
          persistence: [YF.indexedDBLocalPersistence, YF.browserLocalPersistence, YF.browserSessionPersistence],
          popupRedirectResolver: (0, iF.isMobileApp)() ? void 0 : YF.browserPopupRedirectResolver
        });
        YF.useDeviceLanguage(SF);
        const VF = new YF.GoogleAuthProvider;
        VF.setCustomParameters({
          prompt: "select_account"
        });
        const tF = new YF.OAuthProvider(KF.j[KF.d.APPLE]),
          RF = new YF.OAuthProvider(KF.j[KF.d.MICROSOFT]);
        RF.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const pF = {
          [KF.d.GOOGLE]: VF,
          [KF.d.APPLE]: tF,
          [KF.d.MICROSOFT]: RF
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((FF => {
          const cF = YF.onIdTokenChanged(SF, (IF => {
            cF(), FF()
          }))
        }));
        class fF extends QF {
          setUserProperties(FF) {
            cF.setUserProperties(BF, FF)
          }
          onIdTokenChanged(FF) {
            YF.onIdTokenChanged(SF, FF)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(FF) {
            var cF;
            const IF = await YF.signInWithPopup(SF, pF[FF]);
            return null !== (cF = null === IF || void 0 === IF ? void 0 : IF.user) && void 0 !== cF ? cF : null
          }
          async getCurrentUser(FF) {
            const cF = SF.currentUser;
            if (!cF) return null;
            const {
              signInProvider: IF
            } = await cF.getIdTokenResult(!1);
            return IF === KF.j[FF] ? cF : null
          }
          async signOut(FF) {
            null !== await this.getCurrentUser(FF) && await YF.signOut(SF)
          }
        }
        async function MF(FF, cF) {
          const IF = await bF.appBridge.request(`${FF}.${cF}`, {});
          if (null === IF) return null;
          const KF = "google" === FF ? YF.GoogleAuthProvider.credential(IF.idToken) : tF.credential({
            idToken: IF.idToken
          });
          return (await YF.signInWithCredential(SF, KF)).user
        }
        class eF extends QF {
          setUserProperties(FF) {
            cF.setUserProperties(BF, FF)
          }
          onIdTokenChanged(FF) {
            YF.onIdTokenChanged(SF, FF)
          }
          canSignIn(FF) {
            return null !== (0, oF.e)(FF)
          }
          async signInWithPopup(FF) {
            const cF = (0, oF.e)(FF);
            if (null === cF) return console.warn(`The app can't sign in with ${FF}; check canSignIn first`), null;
            try {
              return await MF(cF, "signIn")
            } catch (IF) {
              if (IF instanceof kF.d && "timeout" === IF.code) return null;
              throw (0, GF.reportClientError)("login_failed", IF, `app_${cF}`), IF
            }
          }
          async getCurrentUser(FF) {
            const cF = SF.currentUser;
            if (cF) {
              const {
                signInProvider: IF
              } = await cF.getIdTokenResult(!1);
              if (IF === KF.j[FF]) return cF
            }
            const IF = (0, oF.e)(FF);
            if (null === IF) return null;
            try {
              return await MF(IF, "getCurrentUser")
            } catch (sF) {
              return console.error(`Failed to get the current ${FF} user from the app:`, sF), null
            }
          }
          async signOut(FF) {
            const cF = (0, oF.e)(FF);
            null !== cF && bF.appBridge.request(`${cF}.signOut`, {}).catch((cF => {
              console.error(`Failed to sign out of ${FF} in the app:`, cF)
            }));
            const IF = SF.currentUser;
            if (IF) {
              const {
                signInProvider: cF
              } = await IF.getIdTokenResult(!1);
              cF === KF.j[FF] && await YF.signOut(SF)
            }
          }
        }
        return (0, iF.isMobileApp)() ? (await bF.appBridge.ready, new eF) : new fF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);