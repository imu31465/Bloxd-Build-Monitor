export const id = 186;
export const ids = [186];
export const modules = {
  9160: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      i: () => YT
    });
    var dT = NT(120);
    const yT = "AW-16469618203",
      rT = !(0, dT.isMobileApp)();

    function xT() {
      rT && window.gtag("config", yT)
    }

    function YT() {
      rT && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${yT}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9153: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      BloxdFirebaseSdk: () => WT
    });
    var dT = NT(1180),
      yT = NT(5512),
      rT = NT(9160),
      xT = NT(129),
      YT = NT(120),
      GT = NT(2164),
      oT = NT(2670);
    const VT = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var hT = NT(2279),
      mT = NT(2203);
    class WT {
      constructor() {}
      static async setup() {
        try {
          return await WT.setupInternal()
        } catch (TT) {
          return console.error("Failed to setup Firebase SDK:", TT), null
        }
      }
      static async setupInternal() {
        const TT = await Promise.all([NT.e(318), NT.e(317)]).then((() => NT(41775))),
          wT = await Promise.all([NT.e(318), NT.e(319)]).then((() => NT(41805))),
          BT = await Promise.all([NT.e(318), NT.e(320)]).then((() => NT(41813))),
          FT = TT.initializeApp({
            ...VT,
            measurementId: yT.bloxdGa4MeasurementId
          });
        (0, yT.setUpGtag)(), window.gtag("config", yT.bloxdGa4MeasurementId), (0, yT.markBloxdGa4Configured)(), (0, rT.e)();
        const RT = wT.getAnalytics(FT),
          ST = {
            portal: xT.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        wT.setUserProperties(RT, ST);
        const AT = BT.initializeAuth(FT, {
          persistence: [BT.indexedDBLocalPersistence, BT.browserLocalPersistence, BT.browserSessionPersistence],
          popupRedirectResolver: (0, YT.isMobileApp)() ? void 0 : BT.browserPopupRedirectResolver
        });
        BT.useDeviceLanguage(AT);
        const DT = new BT.GoogleAuthProvider;
        DT.setCustomParameters({
          prompt: "select_account"
        });
        const MT = new BT.OAuthProvider(dT.n[dT.d.APPLE]),
          uT = new BT.OAuthProvider(dT.n[dT.d.MICROSOFT]);
        uT.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const fT = {
          [dT.d.GOOGLE]: DT,
          [dT.d.APPLE]: MT,
          [dT.d.MICROSOFT]: uT
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((TT => {
          const wT = BT.onIdTokenChanged(AT, (NT => {
            wT(), TT()
          }))
        }));
        const kT = async TT => {
          const wT = AT.currentUser;
          return null !== wT && (await wT.getIdTokenResult(!1)).signInProvider === dT.n[TT] ? wT : null
        }, XT = async TT => {
          var wT;
          const NT = await kT(TT);
          if (null === NT) return null;
          const yT = NT.providerData.find((wT => wT.providerId === dT.n[TT]));
          return null !== (wT = null === yT || void 0 === yT ? void 0 : yT.email) && void 0 !== wT ? wT : NT.email
        };
        class UT extends WT {
          setUserProperties(TT) {
            wT.setUserProperties(RT, TT)
          }
          onIdTokenChanged(TT) {
            BT.onIdTokenChanged(AT, TT)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(TT) {
            var wT;
            const NT = await BT.signInWithPopup(AT, fT[TT]);
            return null !== (wT = null === NT || void 0 === NT ? void 0 : NT.user) && void 0 !== wT ? wT : null
          }
          async getCurrentUser(TT) {
            return await kT(TT)
          }
          async getCurrentUserEmail(TT) {
            return await XT(TT)
          }
          async signOut(TT) {
            null !== await this.getCurrentUser(TT) && await BT.signOut(AT)
          }
        }
        async function lT(TT, wT) {
          const NT = await GT.appBridge.request(`${TT}.${wT}`, {});
          if (null === NT) return null;
          const dT = "google" === TT ? BT.GoogleAuthProvider.credential(NT.idToken) : MT.credential({
            idToken: NT.idToken
          });
          return (await BT.signInWithCredential(AT, dT)).user
        }
        class bT extends WT {
          setUserProperties(TT) {
            wT.setUserProperties(RT, TT)
          }
          onIdTokenChanged(TT) {
            BT.onIdTokenChanged(AT, TT)
          }
          canSignIn(TT) {
            return null !== (0, oT.c)(TT)
          }
          async signInWithPopup(TT) {
            const wT = (0, oT.c)(TT);
            if (null === wT) return console.warn(`The app can't sign in with ${TT}; check canSignIn first`), null;
            try {
              return await lT(wT, "signIn")
            } catch (NT) {
              if (NT instanceof mT.d && "timeout" === NT.code) return null;
              throw (0, hT.reportClientError)("login_failed", NT, `app_${wT}`), NT
            }
          }
          async getCurrentUser(TT) {
            const wT = await kT(TT);
            if (null !== wT) return wT;
            const NT = (0, oT.c)(TT);
            if (null === NT) return null;
            try {
              return await lT(NT, "getCurrentUser")
            } catch (dT) {
              return console.error(`Failed to get the current ${TT} user from the app:`, dT), null
            }
          }
          async getCurrentUserEmail(TT) {
            return await XT(TT)
          }
          async signOut(TT) {
            const wT = (0, oT.c)(TT);
            null !== wT && GT.appBridge.request(`${wT}.signOut`, {}).catch((wT => {
              console.error(`Failed to sign out of ${TT} in the app:`, wT)
            })), null !== await kT(TT) && await BT.signOut(AT)
          }
        }
        return (0, YT.isMobileApp)() ? (await GT.appBridge.ready, new bT) : new UT
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);