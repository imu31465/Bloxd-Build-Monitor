export const id = 170;
export const ids = [170];
export const modules = {
  9182: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      d: () => KN
    });
    var tN = eN(125);
    const ON = "AW-16469618203",
      VN = !(0, tN.isMobileApp)();

    function uN() {
      VN && window.gtag("config", ON)
    }

    function KN() {
      VN && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${ON}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9180: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BloxdFirebaseSdk: () => LN
    });
    var tN = eN(1425),
      ON = eN(5428),
      VN = eN(9182),
      uN = eN(133),
      KN = eN(125),
      HN = eN(2103),
      FN = eN(2614);
    const fN = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var rN = eN(2196),
      dN = eN(2130);
    class LN {
      constructor() {}
      static async setup() {
        try {
          return await LN.setupInternal()
        } catch (NN) {
          return console.error("Failed to setup Firebase SDK:", NN), null
        }
      }
      static async setupInternal() {
        const NN = await Promise.all([eN.e(343), eN.e(342)]).then((() => eN(45259))),
          nN = await Promise.all([eN.e(343), eN.e(344)]).then((() => eN(45282))),
          BN = await Promise.all([eN.e(343), eN.e(345)]).then((() => eN(45289))),
          jN = NN.initializeApp({
            ...fN,
            measurementId: ON.bloxdGa4MeasurementId
          });
        (0, ON.setUpGtag)(), window.gtag("config", ON.bloxdGa4MeasurementId), (0, ON.markBloxdGa4Configured)(), (0, VN.b)();
        const TN = nN.getAnalytics(jN),
          hN = {
            portal: uN.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        nN.setUserProperties(TN, hN);
        const RN = BN.initializeAuth(jN, {
          persistence: [BN.indexedDBLocalPersistence, BN.browserLocalPersistence, BN.browserSessionPersistence],
          popupRedirectResolver: (0, KN.isMobileApp)() ? void 0 : BN.browserPopupRedirectResolver
        });
        BN.useDeviceLanguage(RN);
        const XN = new BN.GoogleAuthProvider;
        XN.setCustomParameters({
          prompt: "select_account"
        });
        const YN = new BN.OAuthProvider(tN.n[tN.e.APPLE]),
          gN = new BN.OAuthProvider(tN.n[tN.e.MICROSOFT]);
        gN.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const JN = {
          [tN.e.GOOGLE]: XN,
          [tN.e.APPLE]: YN,
          [tN.e.MICROSOFT]: gN
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((NN => {
          const nN = BN.onIdTokenChanged(RN, (eN => {
            nN(), NN()
          }))
        }));
        class iN extends LN {
          setUserProperties(NN) {
            nN.setUserProperties(TN, NN)
          }
          onIdTokenChanged(NN) {
            BN.onIdTokenChanged(RN, NN)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(NN) {
            var nN;
            const eN = await BN.signInWithPopup(RN, JN[NN]);
            return null !== (nN = null === eN || void 0 === eN ? void 0 : eN.user) && void 0 !== nN ? nN : null
          }
          async getCurrentUser(NN) {
            const nN = RN.currentUser;
            if (!nN) return null;
            const {
              signInProvider: eN
            } = await nN.getIdTokenResult(!1);
            return eN === tN.n[NN] ? nN : null
          }
          async signOut(NN) {
            null !== await this.getCurrentUser(NN) && await BN.signOut(RN)
          }
        }
        async function wN(NN, nN) {
          const eN = await HN.appBridge.request(`${NN}.${nN}`, {});
          if (null === eN) return null;
          const tN = "google" === NN ? BN.GoogleAuthProvider.credential(eN.idToken) : YN.credential({
            idToken: eN.idToken
          });
          return (await BN.signInWithCredential(RN, tN)).user
        }
        class ZN extends LN {
          setUserProperties(NN) {
            nN.setUserProperties(TN, NN)
          }
          onIdTokenChanged(NN) {
            BN.onIdTokenChanged(RN, NN)
          }
          canSignIn(NN) {
            return null !== (0, FN.b)(NN)
          }
          async signInWithPopup(NN) {
            const nN = (0, FN.b)(NN);
            if (null === nN) return console.warn(`The app can't sign in with ${NN}; check canSignIn first`), null;
            try {
              return await wN(nN, "signIn")
            } catch (eN) {
              if (eN instanceof dN.c && "timeout" === eN.code) return null;
              throw (0, rN.reportClientError)("login_failed", eN, `app_${nN}`), eN
            }
          }
          async getCurrentUser(NN) {
            const nN = RN.currentUser;
            if (nN) {
              const {
                signInProvider: eN
              } = await nN.getIdTokenResult(!1);
              if (eN === tN.n[NN]) return nN
            }
            const eN = (0, FN.b)(NN);
            if (null === eN) return null;
            try {
              return await wN(eN, "getCurrentUser")
            } catch (ON) {
              return console.error(`Failed to get the current ${NN} user from the app:`, ON), null
            }
          }
          async signOut(NN) {
            const nN = (0, FN.b)(NN);
            null !== nN && HN.appBridge.request(`${nN}.signOut`, {}).catch((nN => {
              console.error(`Failed to sign out of ${NN} in the app:`, nN)
            }));
            const eN = RN.currentUser;
            if (eN) {
              const {
                signInProvider: nN
              } = await eN.getIdTokenResult(!1);
              nN === tN.n[NN] && await BN.signOut(RN)
            }
          }
        }
        return (0, KN.isMobileApp)() ? (await HN.appBridge.ready, new ZN) : new iN
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);