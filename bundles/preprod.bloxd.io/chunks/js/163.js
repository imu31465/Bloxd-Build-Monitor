export const id = 163;
export const ids = [163];
export const modules = {
  8171: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      f: () => SV
    });
    var tV = PV(112);
    const pV = "AW-16469618203",
      fV = !(0, tV.isMobileApp)();

    function IV() {
      fV && window.gtag("config", pV)
    }

    function SV() {
      fV && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${pV}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8166: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      BloxdFirebaseSdk: () => kV
    });
    var tV = PV(1326),
      pV = PV(4548),
      fV = PV(8171),
      IV = PV(121),
      SV = PV(112),
      gV = PV(1999),
      jV = PV(2469);
    const ZV = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var cV = PV(2114),
      bV = PV(2036);
    class kV {
      constructor() {}
      static async setup() {
        try {
          return await kV.setupInternal()
        } catch (VV) {
          return console.error("Failed to setup Firebase SDK:", VV), null
        }
      }
      static async setupInternal() {
        const VV = await Promise.all([PV.e(319), PV.e(318)]).then((() => PV(43815))),
          XV = await Promise.all([PV.e(319), PV.e(320)]).then((() => PV(43844))),
          LV = await Promise.all([PV.e(319), PV.e(321)]).then((() => PV(43846))),
          TV = VV.initializeApp({
            ...ZV,
            measurementId: pV.bloxdGa4MeasurementId
          });
        (0, pV.setUpGtag)(), window.gtag("config", pV.bloxdGa4MeasurementId), (0, pV.markBloxdGa4Configured)(), (0, fV.e)();
        const wV = XV.getAnalytics(TV),
          nV = {
            portal: IV.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        XV.setUserProperties(wV, nV);
        const eV = LV.initializeAuth(TV, {
          persistence: [LV.indexedDBLocalPersistence, LV.browserLocalPersistence, LV.browserSessionPersistence],
          popupRedirectResolver: (0, SV.isMobileApp)() ? void 0 : LV.browserPopupRedirectResolver
        });
        LV.useDeviceLanguage(eV);
        const sV = new LV.GoogleAuthProvider;
        sV.setCustomParameters({
          prompt: "select_account"
        });
        const YV = new LV.OAuthProvider(tV.k[tV.d.APPLE]),
          UV = new LV.OAuthProvider(tV.k[tV.d.MICROSOFT]);
        UV.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const CV = {
          [tV.d.GOOGLE]: sV,
          [tV.d.APPLE]: YV,
          [tV.d.MICROSOFT]: UV
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((VV => {
          const XV = LV.onIdTokenChanged(eV, (PV => {
            XV(), VV()
          }))
        }));
        class lV extends kV {
          setUserProperties(VV) {
            XV.setUserProperties(wV, VV)
          }
          onIdTokenChanged(VV) {
            LV.onIdTokenChanged(eV, VV)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(VV) {
            var XV;
            const PV = await LV.signInWithPopup(eV, CV[VV]);
            return null !== (XV = null === PV || void 0 === PV ? void 0 : PV.user) && void 0 !== XV ? XV : null
          }
          async getCurrentUser(VV) {
            const XV = eV.currentUser;
            if (!XV) return null;
            const {
              signInProvider: PV
            } = await XV.getIdTokenResult(!1);
            return PV === tV.k[VV] ? XV : null
          }
          async signOut(VV) {
            null !== await this.getCurrentUser(VV) && await LV.signOut(eV)
          }
        }
        async function EV(VV, XV) {
          const PV = await gV.appBridge.request(`${VV}.${XV}`, {});
          if (null === PV) return null;
          const tV = "google" === VV ? LV.GoogleAuthProvider.credential(PV.idToken) : YV.credential({
            idToken: PV.idToken
          });
          return (await LV.signInWithCredential(eV, tV)).user
        }
        class OV extends kV {
          setUserProperties(VV) {
            XV.setUserProperties(wV, VV)
          }
          onIdTokenChanged(VV) {
            LV.onIdTokenChanged(eV, VV)
          }
          canSignIn(VV) {
            return null !== (0, jV.c)(VV)
          }
          async signInWithPopup(VV) {
            const XV = (0, jV.c)(VV);
            if (null === XV) return console.warn(`The app can't sign in with ${VV}; check canSignIn first`), null;
            try {
              return await EV(XV, "signIn")
            } catch (PV) {
              if (PV instanceof bV.b && "timeout" === PV.code) return null;
              throw (0, cV.reportClientError)("login_failed", PV, `app_${XV}`), PV
            }
          }
          async getCurrentUser(VV) {
            const XV = eV.currentUser;
            if (XV) {
              const {
                signInProvider: PV
              } = await XV.getIdTokenResult(!1);
              if (PV === tV.k[VV]) return XV
            }
            const PV = (0, jV.c)(VV);
            if (null === PV) return null;
            try {
              return await EV(PV, "getCurrentUser")
            } catch (pV) {
              return console.error(`Failed to get the current ${VV} user from the app:`, pV), null
            }
          }
          async signOut(VV) {
            const XV = (0, jV.c)(VV);
            null !== XV && gV.appBridge.request(`${XV}.signOut`, {}).catch((XV => {
              console.error(`Failed to sign out of ${VV} in the app:`, XV)
            }));
            const PV = eV.currentUser;
            if (PV) {
              const {
                signInProvider: XV
              } = await PV.getIdTokenResult(!1);
              XV === tV.k[VV] && await LV.signOut(eV)
            }
          }
        }
        return (0, SV.isMobileApp)() ? (await gV.appBridge.ready, new OV) : new lV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);