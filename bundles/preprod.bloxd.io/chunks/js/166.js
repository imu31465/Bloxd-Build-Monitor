export const id = 166;
export const ids = [166];
export const modules = {
  8041: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      i: () => tF
    });
    var HF = pF(84);
    const oF = "AW-16469618203",
      vF = !(0, HF.isMobileApp)();

    function WF() {
      vF && window.gtag("config", oF)
    }

    function tF() {
      vF && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${oF}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8035: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      BloxdFirebaseSdk: () => iF
    });
    var HF = pF(1307),
      oF = pF(4240),
      vF = pF(8041),
      WF = pF(95),
      tF = pF(84),
      KF = pF(1937),
      zF = pF(2317);
    const CF = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var qF = pF(2038),
      gF = pF(1985);
    class iF {
      constructor() {}
      static async setup() {
        try {
          return await iF.setupInternal()
        } catch (FF) {
          return console.error("Failed to setup Firebase SDK:", FF), null
        }
      }
      static async setupInternal() {
        const FF = await Promise.all([pF.e(316), pF.e(315)]).then((() => pF(43279))),
          jF = await Promise.all([pF.e(316), pF.e(317)]).then((() => pF(43308))),
          lF = await Promise.all([pF.e(316), pF.e(318)]).then((() => pF(43310))),
          sF = FF.initializeApp({
            ...CF,
            measurementId: oF.bloxdGa4MeasurementId
          });
        (0, oF.setUpGtag)(), window.gtag("config", oF.bloxdGa4MeasurementId), (0, oF.markBloxdGa4Configured)(), (0, vF.e)();
        const ZF = jF.getAnalytics(sF),
          yF = {
            portal: WF.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        jF.setUserProperties(ZF, yF);
        const JF = lF.initializeAuth(sF, {
          persistence: [lF.indexedDBLocalPersistence, lF.browserLocalPersistence, lF.browserSessionPersistence],
          popupRedirectResolver: (0, tF.isMobileApp)() ? void 0 : lF.browserPopupRedirectResolver
        });
        lF.useDeviceLanguage(JF);
        const RF = new lF.GoogleAuthProvider;
        RF.setCustomParameters({
          prompt: "select_account"
        });
        const DF = new lF.OAuthProvider(HF.h[HF.c.APPLE]),
          hF = new lF.OAuthProvider(HF.h[HF.c.MICROSOFT]);
        hF.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const bF = {
          [HF.c.GOOGLE]: RF,
          [HF.c.APPLE]: DF,
          [HF.c.MICROSOFT]: hF
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((FF => {
          const jF = lF.onIdTokenChanged(JF, (pF => {
            jF(), FF()
          }))
        }));
        class OF extends iF {
          setUserProperties(FF) {
            jF.setUserProperties(ZF, FF)
          }
          onIdTokenChanged(FF) {
            lF.onIdTokenChanged(JF, FF)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(FF) {
            var jF;
            const pF = await lF.signInWithPopup(JF, bF[FF]);
            return null !== (jF = null === pF || void 0 === pF ? void 0 : pF.user) && void 0 !== jF ? jF : null
          }
          async getCurrentUser(FF) {
            const jF = JF.currentUser;
            if (!jF) return null;
            const {
              signInProvider: pF
            } = await jF.getIdTokenResult(!1);
            return pF === HF.h[FF] ? jF : null
          }
          async signOut(FF) {
            null !== await this.getCurrentUser(FF) && await lF.signOut(JF)
          }
        }
        async function YF(FF, jF) {
          const pF = await KF.c.request(`${FF}.${jF}`, {});
          if (null === pF) return null;
          const HF = "google" === FF ? lF.GoogleAuthProvider.credential(pF.idToken) : DF.credential({
            idToken: pF.idToken
          });
          return (await lF.signInWithCredential(JF, HF)).user
        }
        class XF extends iF {
          setUserProperties(FF) {
            jF.setUserProperties(ZF, FF)
          }
          onIdTokenChanged(FF) {
            lF.onIdTokenChanged(JF, FF)
          }
          canSignIn(FF) {
            return null !== (0, zF.d)(FF)
          }
          async signInWithPopup(FF) {
            const jF = (0, zF.d)(FF);
            if (null === jF) return console.warn(`The app can't sign in with ${FF}; check canSignIn first`), null;
            try {
              return await YF(jF, "signIn")
            } catch (pF) {
              if (pF instanceof gF.e && "timeout" === pF.code) return null;
              throw (0, qF.reportClientError)("login_failed", pF, `app_${jF}`), pF
            }
          }
          async getCurrentUser(FF) {
            const jF = JF.currentUser;
            if (jF) {
              const {
                signInProvider: pF
              } = await jF.getIdTokenResult(!1);
              if (pF === HF.h[FF]) return jF
            }
            const pF = (0, zF.d)(FF);
            if (null === pF) return null;
            try {
              return await YF(pF, "getCurrentUser")
            } catch (oF) {
              return console.error(`Failed to get the current ${FF} user from the app:`, oF), null
            }
          }
          async signOut(FF) {
            const jF = (0, zF.d)(FF);
            null !== jF && KF.c.request(`${jF}.signOut`, {}).catch((jF => {
              console.error(`Failed to sign out of ${FF} in the app:`, jF)
            }));
            const pF = JF.currentUser;
            if (pF) {
              const {
                signInProvider: jF
              } = await pF.getIdTokenResult(!1);
              jF === HF.h[FF] && await lF.signOut(JF)
            }
          }
        }
        return (0, tF.isMobileApp)() ? (await KF.c.ready, new XF) : new OF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);