export const id = 201;
export const ids = [201];
export const modules = {
  10003: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      f: () => gI
    });
    var pI = iI(114);
    const rI = "AW-16469618203",
      mI = !(0, pI.isMobileApp)();

    function EI() {
      mI && window.gtag("config", rI)
    }

    function gI() {
      mI && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${rI}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  1e4: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      BloxdFirebaseSdk: () => eI
    });
    var pI = iI(1222),
      rI = iI(5944),
      mI = iI(10003),
      EI = iI(121),
      gI = iI(114),
      wI = iI(2358),
      MI = iI(2870);
    const uI = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var xI = iI(2462),
      kI = iI(2387);
    class eI {
      constructor() {}
      static async setup() {
        try {
          return await eI.setupInternal()
        } catch (II) {
          return console.error("Failed to setup Firebase SDK:", II), null
        }
      }
      static async setupInternal() {
        const II = await Promise.all([iI.e(345), iI.e(344)]).then((() => iI(44125))),
          JI = await Promise.all([iI.e(345), iI.e(346)]).then((() => iI(44159))),
          PI = await Promise.all([iI.e(345), iI.e(347)]).then((() => iI(44161))),
          DI = II.initializeApp({
            ...uI,
            measurementId: rI.bloxdGa4MeasurementId
          });
        (0, rI.setUpGtag)(), window.gtag("config", rI.bloxdGa4MeasurementId), (0, rI.markBloxdGa4Configured)(), (0, mI.e)();
        const LI = JI.getAnalytics(DI),
          XI = {
            portal: EI.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        JI.setUserProperties(LI, XI);
        const HI = PI.initializeAuth(DI, {
          persistence: [PI.indexedDBLocalPersistence, PI.browserLocalPersistence, PI.browserSessionPersistence],
          popupRedirectResolver: (0, gI.isMobileApp)() ? void 0 : PI.browserPopupRedirectResolver
        });
        PI.useDeviceLanguage(HI);
        const qI = new PI.GoogleAuthProvider;
        qI.setCustomParameters({
          prompt: "select_account"
        });
        const hI = new PI.OAuthProvider(pI.i[pI.c.APPLE]),
          ZI = new PI.OAuthProvider(pI.i[pI.c.MICROSOFT]);
        ZI.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const KI = {
          [pI.c.GOOGLE]: qI,
          [pI.c.APPLE]: hI,
          [pI.c.MICROSOFT]: ZI
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((II => {
          const JI = PI.onIdTokenChanged(HI, (iI => {
            JI(), II()
          }))
        }));
        const yI = async II => {
          const JI = HI.currentUser;
          return null !== JI && (await JI.getIdTokenResult(!1)).signInProvider === pI.i[II] ? JI : null
        }, cI = async II => {
          var JI;
          const iI = await yI(II);
          if (null === iI) return null;
          const rI = iI.providerData.find((JI => JI.providerId === pI.i[II]));
          return null !== (JI = null === rI || void 0 === rI ? void 0 : rI.email) && void 0 !== JI ? JI : iI.email
        };
        class nI extends eI {
          setUserProperties(II) {
            JI.setUserProperties(LI, II)
          }
          onIdTokenChanged(II) {
            PI.onIdTokenChanged(HI, II)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(II) {
            var JI;
            const iI = await PI.signInWithPopup(HI, KI[II]);
            return null !== (JI = null === iI || void 0 === iI ? void 0 : iI.user) && void 0 !== JI ? JI : null
          }
          async getCurrentUser(II) {
            return await yI(II)
          }
          async getCurrentUserEmail(II) {
            return await cI(II)
          }
          async signOut(II) {
            null !== await this.getCurrentUser(II) && await PI.signOut(HI)
          }
        }
        async function CI(II, JI) {
          const iI = await wI.appBridge.request(`${II}.${JI}`, {});
          if (null === iI) return null;
          const pI = "google" === II ? PI.GoogleAuthProvider.credential(iI.idToken) : hI.credential({
            idToken: iI.idToken
          });
          return (await PI.signInWithCredential(HI, pI)).user
        }
        class FI extends eI {
          setUserProperties(II) {
            JI.setUserProperties(LI, II)
          }
          onIdTokenChanged(II) {
            PI.onIdTokenChanged(HI, II)
          }
          canSignIn(II) {
            return null !== (0, MI.d)(II)
          }
          async signInWithPopup(II) {
            const JI = (0, MI.d)(II);
            if (null === JI) return console.warn(`The app can't sign in with ${II}; check canSignIn first`), null;
            try {
              return await CI(JI, "signIn")
            } catch (iI) {
              if (iI instanceof kI.b && "timeout" === iI.code) return null;
              throw (0, xI.reportClientError)("login_failed", iI, `app_${JI}`), iI
            }
          }
          async getCurrentUser(II) {
            const JI = await yI(II);
            if (null !== JI) return JI;
            const iI = (0, MI.d)(II);
            if (null === iI) return null;
            try {
              return await CI(iI, "getCurrentUser")
            } catch (pI) {
              return console.error(`Failed to get the current ${II} user from the app:`, pI), null
            }
          }
          async getCurrentUserEmail(II) {
            return await cI(II)
          }
          async signOut(II) {
            const JI = (0, MI.d)(II);
            null !== JI && wI.appBridge.request(`${JI}.signOut`, {}).catch((JI => {
              console.error(`Failed to sign out of ${II} in the app:`, JI)
            })), null !== await yI(II) && await PI.signOut(HI)
          }
        }
        return (0, gI.isMobileApp)() ? (await wI.appBridge.ready, new FI) : new nI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);