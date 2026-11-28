export const id = 166;
export const ids = [166];
export const modules = {
  7777: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      BloxdFirebaseSdk: () => SJ
    });
    var eJ = cJ(1986),
      sJ = cJ(4097),
      nJ = cJ(90),
      WJ = cJ(80),
      PJ = cJ(1813),
      xJ = cJ(2213);
    const FJ = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var iJ = cJ(1911),
      hJ = cJ(1849);
    class SJ {
      constructor() {}
      static async setup() {
        try {
          return await SJ.setupInternal()
        } catch (JJ) {
          return console.error("Failed to setup Firebase SDK:", JJ), null
        }
      }
      static async setupInternal() {
        const JJ = await Promise.all([cJ.e(304), cJ.e(303)]).then((() => cJ(42478))),
          ZJ = await Promise.all([cJ.e(304), cJ.e(305)]).then((() => cJ(42505))),
          RJ = await Promise.all([cJ.e(304), cJ.e(306)]).then((() => cJ(42511))),
          CJ = JJ.initializeApp({
            ...FJ,
            measurementId: sJ.bloxdGa4MeasurementId
          });
        (0, sJ.setUpGtag)(), window.gtag("config", sJ.bloxdGa4MeasurementId), (0, sJ.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
        const tJ = ZJ.getAnalytics(CJ),
          gJ = {
            portal: nJ.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        ZJ.setUserProperties(tJ, gJ);
        const pJ = RJ.initializeAuth(CJ, {
          persistence: [RJ.indexedDBLocalPersistence, RJ.browserLocalPersistence, RJ.browserSessionPersistence],
          popupRedirectResolver: (0, WJ.isMobileApp)() ? void 0 : RJ.browserPopupRedirectResolver
        });
        RJ.useDeviceLanguage(pJ);
        const qJ = new RJ.GoogleAuthProvider;
        qJ.setCustomParameters({
          prompt: "select_account"
        });
        const jJ = new RJ.OAuthProvider(eJ.h[eJ.c.APPLE]),
          IJ = new RJ.OAuthProvider(eJ.h[eJ.c.MICROSOFT]);
        IJ.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const wJ = {
          [eJ.c.GOOGLE]: qJ,
          [eJ.c.APPLE]: jJ,
          [eJ.c.MICROSOFT]: IJ
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((JJ => {
          const ZJ = RJ.onIdTokenChanged(pJ, (cJ => {
            ZJ(), JJ()
          }))
        }));
        class LJ extends SJ {
          setUserProperties(JJ) {
            ZJ.setUserProperties(tJ, JJ)
          }
          onIdTokenChanged(JJ) {
            RJ.onIdTokenChanged(pJ, JJ)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(JJ) {
            var ZJ;
            const cJ = await RJ.signInWithPopup(pJ, wJ[JJ]);
            return null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.user) && void 0 !== ZJ ? ZJ : null
          }
          async getCurrentUser(JJ) {
            const ZJ = pJ.currentUser;
            if (!ZJ) return null;
            const {
              signInProvider: cJ
            } = await ZJ.getIdTokenResult(!1);
            return cJ === eJ.h[JJ] ? ZJ : null
          }
          async signOut(JJ) {
            null !== await this.getCurrentUser(JJ) && await RJ.signOut(pJ)
          }
        }
        async function AJ(JJ, ZJ) {
          const cJ = await PJ.e.request(`${JJ}.${ZJ}`, {});
          if (null === cJ) return null;
          const eJ = "google" === JJ ? RJ.GoogleAuthProvider.credential(cJ.idToken) : jJ.credential({
            idToken: cJ.idToken
          });
          return (await RJ.signInWithCredential(pJ, eJ)).user
        }
        class bJ extends SJ {
          setUserProperties(JJ) {
            ZJ.setUserProperties(tJ, JJ)
          }
          onIdTokenChanged(JJ) {
            RJ.onIdTokenChanged(pJ, JJ)
          }
          canSignIn(JJ) {
            return null !== (0, xJ.b)(JJ)
          }
          async signInWithPopup(JJ) {
            const ZJ = (0, xJ.b)(JJ);
            if (null === ZJ) return console.warn(`The app can't sign in with ${JJ}; check canSignIn first`), null;
            try {
              return await AJ(ZJ, "signIn")
            } catch (cJ) {
              if (cJ instanceof hJ.d && "timeout" === cJ.code) return null;
              throw (0, iJ.reportClientError)("login_failed", cJ, `app_${ZJ}`), cJ
            }
          }
          async getCurrentUser(JJ) {
            const ZJ = pJ.currentUser;
            if (ZJ) {
              const {
                signInProvider: cJ
              } = await ZJ.getIdTokenResult(!1);
              if (cJ === eJ.h[JJ]) return ZJ
            }
            const cJ = (0, xJ.b)(JJ);
            if (null === cJ) return null;
            try {
              return await AJ(cJ, "getCurrentUser")
            } catch (sJ) {
              return console.error(`Failed to get the current ${JJ} user from the app:`, sJ), null
            }
          }
          async signOut(JJ) {
            const ZJ = (0, xJ.b)(JJ);
            null !== ZJ && PJ.e.request(`${ZJ}.signOut`, {}).catch((ZJ => {
              console.error(`Failed to sign out of ${JJ} in the app:`, ZJ)
            }));
            const cJ = pJ.currentUser;
            if (cJ) {
              const {
                signInProvider: ZJ
              } = await cJ.getIdTokenResult(!1);
              ZJ === eJ.h[JJ] && await RJ.signOut(pJ)
            }
          }
        }
        return (0, WJ.isMobileApp)() ? (await PJ.e.ready, new bJ) : new LJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);