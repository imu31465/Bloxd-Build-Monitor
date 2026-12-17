export const id = 209;
export const ids = [209];
export const modules = {
  10192: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      h: () => uO
    });
    var TO = MO(96);
    const SO = "AW-16469618203",
      HO = !(0, TO.isMobileApp)();

    function IO() {
      HO && window.gtag("config", SO)
    }

    function uO() {
      HO && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${SO}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  10186: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      BloxdFirebaseSdk: () => zO
    });
    var TO = MO(1150),
      SO = MO(5791),
      HO = MO(10192),
      IO = MO(102),
      uO = MO(96),
      kO = MO(2256),
      aO = MO(2802);
    const QO = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var LO = MO(2386),
      gO = MO(2301);
    class zO {
      constructor() {}
      static async setup() {
        try {
          return await zO.setupInternal()
        } catch (OO) {
          return console.error("Failed to setup Firebase SDK:", OO), null
        }
      }
      static async setupInternal() {
        const OO = await Promise.all([MO.e(346), MO.e(345)]).then((() => MO(43722))),
          DO = await Promise.all([MO.e(346), MO.e(347)]).then((() => MO(43754))),
          EO = await Promise.all([MO.e(346), MO.e(348)]).then((() => MO(43759))),
          PO = OO.initializeApp({
            ...QO,
            measurementId: SO.bloxdGa4MeasurementId
          });
        (0, SO.setUpGtag)(), window.gtag("config", SO.bloxdGa4MeasurementId), (0, SO.markBloxdGa4Configured)(), (0, HO.d)();
        const xO = DO.getAnalytics(PO),
          XO = {
            portal: IO.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        DO.setUserProperties(xO, XO);
        const pO = EO.initializeAuth(PO, {
          persistence: [EO.indexedDBLocalPersistence, EO.browserLocalPersistence, EO.browserSessionPersistence],
          popupRedirectResolver: (0, uO.isMobileApp)() ? void 0 : EO.browserPopupRedirectResolver
        });
        EO.useDeviceLanguage(pO);
        const wO = new EO.GoogleAuthProvider;
        wO.setCustomParameters({
          prompt: "select_account"
        });
        const CO = new EO.OAuthProvider(TO.j[TO.c.APPLE]),
          ZO = new EO.OAuthProvider(TO.j[TO.c.MICROSOFT]);
        ZO.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const KO = {
          [TO.c.GOOGLE]: wO,
          [TO.c.APPLE]: CO,
          [TO.c.MICROSOFT]: ZO
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((OO => {
          const DO = EO.onIdTokenChanged(pO, (MO => {
            DO(), OO()
          }))
        }));
        const UO = async OO => {
          const DO = pO.currentUser;
          return null !== DO && (await DO.getIdTokenResult(!1)).signInProvider === TO.j[OO] ? DO : null
        }, sO = async OO => {
          var DO;
          const MO = await UO(OO);
          if (null === MO) return null;
          const SO = MO.providerData.find((DO => DO.providerId === TO.j[OO]));
          return null !== (DO = null === SO || void 0 === SO ? void 0 : SO.email) && void 0 !== DO ? DO : MO.email
        };
        class AO extends zO {
          setUserProperties(OO) {
            DO.setUserProperties(xO, OO)
          }
          onIdTokenChanged(OO) {
            EO.onIdTokenChanged(pO, OO)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(OO) {
            var DO;
            const MO = await EO.signInWithPopup(pO, KO[OO]);
            return null !== (DO = null === MO || void 0 === MO ? void 0 : MO.user) && void 0 !== DO ? DO : null
          }
          async getCurrentUser(OO) {
            return await UO(OO)
          }
          async getCurrentUserEmail(OO) {
            return await sO(OO)
          }
          async signOut(OO) {
            null !== await this.getCurrentUser(OO) && await EO.signOut(pO)
          }
        }
        async function RO(OO, DO) {
          const MO = await kO.appBridge.request(`${OO}.${DO}`, {});
          if (null === MO) return null;
          const TO = "google" === OO ? EO.GoogleAuthProvider.credential(MO.idToken) : CO.credential({
            idToken: MO.idToken
          });
          return (await EO.signInWithCredential(pO, TO)).user
        }
        class jO extends zO {
          setUserProperties(OO) {
            DO.setUserProperties(xO, OO)
          }
          onIdTokenChanged(OO) {
            EO.onIdTokenChanged(pO, OO)
          }
          canSignIn(OO) {
            return null !== (0, aO.d)(OO)
          }
          async signInWithPopup(OO) {
            const DO = (0, aO.d)(OO);
            if (null === DO) return console.warn(`The app can't sign in with ${OO}; check canSignIn first`), null;
            try {
              return await RO(DO, "signIn")
            } catch (MO) {
              if (MO instanceof gO.e && "timeout" === MO.code) return null;
              throw (0, LO.reportClientError)("login_failed", MO, `app_${DO}`), MO
            }
          }
          async getCurrentUser(OO) {
            const DO = await UO(OO);
            if (null !== DO) return DO;
            const MO = (0, aO.d)(OO);
            if (null === MO) return null;
            try {
              return await RO(MO, "getCurrentUser")
            } catch (TO) {
              return console.error(`Failed to get the current ${OO} user from the app:`, TO), null
            }
          }
          async getCurrentUserEmail(OO) {
            return await sO(OO)
          }
          async signOut(OO) {
            const DO = (0, aO.d)(OO);
            null !== DO && kO.appBridge.request(`${DO}.signOut`, {}).catch((DO => {
              console.error(`Failed to sign out of ${OO} in the app:`, DO)
            })), null !== await UO(OO) && await EO.signOut(pO)
          }
        }
        return (0, uO.isMobileApp)() ? (await kO.appBridge.ready, new jO) : new AO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);