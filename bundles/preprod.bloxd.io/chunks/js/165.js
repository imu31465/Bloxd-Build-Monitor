export const id = 165;
export const ids = [165];
export const modules = {
  8467: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      d: () => gI
    });
    var WI = sI(117);
    const QI = "AW-16469618203",
      TI = !(0, WI.isMobileApp)();

    function eI() {
      TI && window.gtag("config", QI)
    }

    function gI() {
      TI && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${QI}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8461: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      BloxdFirebaseSdk: () => zI
    });
    var WI = sI(1458),
      QI = sI(4653),
      TI = sI(8467),
      eI = sI(133),
      gI = sI(117),
      MI = sI(2134),
      OI = sI(2612);
    const lI = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var AI = sI(2254),
      cI = sI(2169);
    class zI {
      constructor() {}
      static async setup() {
        try {
          return await zI.setupInternal()
        } catch (II) {
          return console.error("Failed to setup Firebase SDK:", II), null
        }
      }
      static async setupInternal() {
        const II = await Promise.all([sI.e(331), sI.e(330)]).then((() => sI(44145))),
          RI = await Promise.all([sI.e(331), sI.e(332)]).then((() => sI(44167))),
          JI = await Promise.all([sI.e(331), sI.e(333)]).then((() => sI(44171))),
          qI = II.initializeApp({
            ...lI,
            measurementId: QI.bloxdGa4MeasurementId
          });
        (0, QI.setUpGtag)(), window.gtag("config", QI.bloxdGa4MeasurementId), (0, QI.markBloxdGa4Configured)(), (0, TI.b)();
        const XI = RI.getAnalytics(qI),
          wI = {
            portal: eI.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        RI.setUserProperties(XI, wI);
        const EI = JI.initializeAuth(qI, {
          persistence: [JI.indexedDBLocalPersistence, JI.browserLocalPersistence, JI.browserSessionPersistence],
          popupRedirectResolver: (0, gI.isMobileApp)() ? void 0 : JI.browserPopupRedirectResolver
        });
        JI.useDeviceLanguage(EI);
        const kI = new JI.GoogleAuthProvider;
        kI.setCustomParameters({
          prompt: "select_account"
        });
        const bI = new JI.OAuthProvider(WI.i[WI.c.APPLE]),
          xI = new JI.OAuthProvider(WI.i[WI.c.MICROSOFT]);
        xI.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const SI = {
          [WI.c.GOOGLE]: kI,
          [WI.c.APPLE]: bI,
          [WI.c.MICROSOFT]: xI
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((II => {
          const RI = JI.onIdTokenChanged(EI, (sI => {
            RI(), II()
          }))
        }));
        class HI extends zI {
          setUserProperties(II) {
            RI.setUserProperties(XI, II)
          }
          onIdTokenChanged(II) {
            JI.onIdTokenChanged(EI, II)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(II) {
            var RI;
            const sI = await JI.signInWithPopup(EI, SI[II]);
            return null !== (RI = null === sI || void 0 === sI ? void 0 : sI.user) && void 0 !== RI ? RI : null
          }
          async getCurrentUser(II) {
            const RI = EI.currentUser;
            if (!RI) return null;
            const {
              signInProvider: sI
            } = await RI.getIdTokenResult(!1);
            return sI === WI.i[II] ? RI : null
          }
          async signOut(II) {
            null !== await this.getCurrentUser(II) && await JI.signOut(EI)
          }
        }
        async function pI(II, RI) {
          const sI = await MI.appBridge.request(`${II}.${RI}`, {});
          if (null === sI) return null;
          const WI = "google" === II ? JI.GoogleAuthProvider.credential(sI.idToken) : bI.credential({
            idToken: sI.idToken
          });
          return (await JI.signInWithCredential(EI, WI)).user
        }
        class vI extends zI {
          setUserProperties(II) {
            RI.setUserProperties(XI, II)
          }
          onIdTokenChanged(II) {
            JI.onIdTokenChanged(EI, II)
          }
          canSignIn(II) {
            return null !== (0, OI.e)(II)
          }
          async signInWithPopup(II) {
            const RI = (0, OI.e)(II);
            if (null === RI) return console.warn(`The app can't sign in with ${II}; check canSignIn first`), null;
            try {
              return await pI(RI, "signIn")
            } catch (sI) {
              if (sI instanceof cI.e && "timeout" === sI.code) return null;
              throw (0, AI.reportClientError)("login_failed", sI, `app_${RI}`), sI
            }
          }
          async getCurrentUser(II) {
            const RI = EI.currentUser;
            if (RI) {
              const {
                signInProvider: sI
              } = await RI.getIdTokenResult(!1);
              if (sI === WI.i[II]) return RI
            }
            const sI = (0, OI.e)(II);
            if (null === sI) return null;
            try {
              return await pI(sI, "getCurrentUser")
            } catch (QI) {
              return console.error(`Failed to get the current ${II} user from the app:`, QI), null
            }
          }
          async signOut(II) {
            const RI = (0, OI.e)(II);
            null !== RI && MI.appBridge.request(`${RI}.signOut`, {}).catch((RI => {
              console.error(`Failed to sign out of ${II} in the app:`, RI)
            }));
            const sI = EI.currentUser;
            if (sI) {
              const {
                signInProvider: RI
              } = await sI.getIdTokenResult(!1);
              RI === WI.i[II] && await JI.signOut(EI)
            }
          }
        }
        return (0, gI.isMobileApp)() ? (await MI.appBridge.ready, new vI) : new HI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);