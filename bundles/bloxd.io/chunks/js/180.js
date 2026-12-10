export const id = 180;
export const ids = [180];
export const modules = {
  8954: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      f: () => dr
    });
    var mr = or(103);
    const xr = "AW-16469618203",
      Vr = !(0, mr.isMobileApp)();

    function Zr() {
      Vr && window.gtag("config", xr)
    }

    function dr() {
      Vr && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${xr}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8948: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BloxdFirebaseSdk: () => Er
    });
    var mr = or(1323),
      xr = or(5303),
      Vr = or(8954),
      Zr = or(113),
      dr = or(103),
      Rr = or(2031),
      gr = or(2489);
    const Xr = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var nr = or(2136),
      Sr = or(2058);
    class Er {
      constructor() {}
      static async setup() {
        try {
          return await Er.setupInternal()
        } catch (rr) {
          return console.error("Failed to setup Firebase SDK:", rr), null
        }
      }
      static async setupInternal() {
        const rr = await Promise.all([or.e(305), or.e(304)]).then((() => or(41873))),
          Wr = await Promise.all([or.e(305), or.e(306)]).then((() => or(41896))),
          Br = await Promise.all([or.e(305), or.e(307)]).then((() => or(41900))),
          Nr = rr.initializeApp({
            ...Xr,
            measurementId: xr.bloxdGa4MeasurementId
          });
        (0, xr.setUpGtag)(), window.gtag("config", xr.bloxdGa4MeasurementId), (0, xr.markBloxdGa4Configured)(), (0, Vr.d)();
        const Ur = Wr.getAnalytics(Nr),
          zr = {
            portal: Zr.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Wr.setUserProperties(Ur, zr);
        const Dr = Br.initializeAuth(Nr, {
          persistence: [Br.indexedDBLocalPersistence, Br.browserLocalPersistence, Br.browserSessionPersistence],
          popupRedirectResolver: (0, dr.isMobileApp)() ? void 0 : Br.browserPopupRedirectResolver
        });
        Br.useDeviceLanguage(Dr);
        const pr = new Br.GoogleAuthProvider;
        pr.setCustomParameters({
          prompt: "select_account"
        });
        const Kr = new Br.OAuthProvider(mr.m[mr.c.APPLE]),
          Lr = new Br.OAuthProvider(mr.m[mr.c.MICROSOFT]);
        Lr.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const lr = {
          [mr.c.GOOGLE]: pr,
          [mr.c.APPLE]: Kr,
          [mr.c.MICROSOFT]: Lr
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((rr => {
          const Wr = Br.onIdTokenChanged(Dr, (or => {
            Wr(), rr()
          }))
        }));
        class Qr extends Er {
          setUserProperties(rr) {
            Wr.setUserProperties(Ur, rr)
          }
          onIdTokenChanged(rr) {
            Br.onIdTokenChanged(Dr, rr)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(rr) {
            var Wr;
            const or = await Br.signInWithPopup(Dr, lr[rr]);
            return null !== (Wr = null === or || void 0 === or ? void 0 : or.user) && void 0 !== Wr ? Wr : null
          }
          async getCurrentUser(rr) {
            const Wr = Dr.currentUser;
            if (!Wr) return null;
            const {
              signInProvider: or
            } = await Wr.getIdTokenResult(!1);
            return or === mr.m[rr] ? Wr : null
          }
          async signOut(rr) {
            null !== await this.getCurrentUser(rr) && await Br.signOut(Dr)
          }
        }
        async function Fr(rr, Wr) {
          const or = await Rr.appBridge.request(`${rr}.${Wr}`, {});
          if (null === or) return null;
          const mr = "google" === rr ? Br.GoogleAuthProvider.credential(or.idToken) : Kr.credential({
            idToken: or.idToken
          });
          return (await Br.signInWithCredential(Dr, mr)).user
        }
        class ar extends Er {
          setUserProperties(rr) {
            Wr.setUserProperties(Ur, rr)
          }
          onIdTokenChanged(rr) {
            Br.onIdTokenChanged(Dr, rr)
          }
          canSignIn(rr) {
            return null !== (0, gr.d)(rr)
          }
          async signInWithPopup(rr) {
            const Wr = (0, gr.d)(rr);
            if (null === Wr) return console.warn(`The app can't sign in with ${rr}; check canSignIn first`), null;
            try {
              return await Fr(Wr, "signIn")
            } catch (or) {
              if (or instanceof Sr.e && "timeout" === or.code) return null;
              throw (0, nr.reportClientError)("login_failed", or, `app_${Wr}`), or
            }
          }
          async getCurrentUser(rr) {
            const Wr = Dr.currentUser;
            if (Wr) {
              const {
                signInProvider: or
              } = await Wr.getIdTokenResult(!1);
              if (or === mr.m[rr]) return Wr
            }
            const or = (0, gr.d)(rr);
            if (null === or) return null;
            try {
              return await Fr(or, "getCurrentUser")
            } catch (xr) {
              return console.error(`Failed to get the current ${rr} user from the app:`, xr), null
            }
          }
          async signOut(rr) {
            const Wr = (0, gr.d)(rr);
            null !== Wr && Rr.appBridge.request(`${Wr}.signOut`, {}).catch((Wr => {
              console.error(`Failed to sign out of ${rr} in the app:`, Wr)
            }));
            const or = Dr.currentUser;
            if (or) {
              const {
                signInProvider: Wr
              } = await or.getIdTokenResult(!1);
              Wr === mr.m[rr] && await Br.signOut(Dr)
            }
          }
        }
        return (0, dr.isMobileApp)() ? (await Rr.appBridge.ready, new ar) : new Qr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);