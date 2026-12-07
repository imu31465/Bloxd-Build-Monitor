export const id = 170;
export const ids = [170];
export const modules = {
  8732: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      d: () => rb
    });
    var Yb = Qb(111);
    const Vb = "AW-16469618203",
      Hb = !(0, Yb.isMobileApp)();

    function Sb() {
      Hb && window.gtag("config", Vb)
    }

    function rb() {
      Hb && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Vb}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8727: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BloxdFirebaseSdk: () => Xb
    });
    var Yb = Qb(1464),
      Vb = Qb(5003),
      Hb = Qb(8732),
      Sb = Qb(116),
      rb = Qb(111),
      fb = Qb(2113),
      mb = Qb(2588);
    const Ab = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Fb = Qb(2219),
      wb = Qb(2151);
    class Xb {
      constructor() {}
      static async setup() {
        try {
          return await Xb.setupInternal()
        } catch (bb) {
          return console.error("Failed to setup Firebase SDK:", bb), null
        }
      }
      static async setupInternal() {
        const bb = await Promise.all([Qb.e(337), Qb.e(336)]).then((() => Qb(44693))),
          Lb = await Promise.all([Qb.e(337), Qb.e(338)]).then((() => Qb(44720))),
          Gb = await Promise.all([Qb.e(337), Qb.e(339)]).then((() => Qb(44728))),
          Tb = bb.initializeApp({
            ...Ab,
            measurementId: Vb.bloxdGa4MeasurementId
          });
        (0, Vb.setUpGtag)(), window.gtag("config", Vb.bloxdGa4MeasurementId), (0, Vb.markBloxdGa4Configured)(), (0, Hb.c)();
        const kb = Lb.getAnalytics(Tb),
          ib = {
            portal: Sb.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Lb.setUserProperties(kb, ib);
        const ab = Gb.initializeAuth(Tb, {
          persistence: [Gb.indexedDBLocalPersistence, Gb.browserLocalPersistence, Gb.browserSessionPersistence],
          popupRedirectResolver: (0, rb.isMobileApp)() ? void 0 : Gb.browserPopupRedirectResolver
        });
        Gb.useDeviceLanguage(ab);
        const lb = new Gb.GoogleAuthProvider;
        lb.setCustomParameters({
          prompt: "select_account"
        });
        const Nb = new Gb.OAuthProvider(Yb.l[Yb.e.APPLE]),
          sb = new Gb.OAuthProvider(Yb.l[Yb.e.MICROSOFT]);
        sb.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const xb = {
          [Yb.e.GOOGLE]: lb,
          [Yb.e.APPLE]: Nb,
          [Yb.e.MICROSOFT]: sb
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((bb => {
          const Lb = Gb.onIdTokenChanged(ab, (Qb => {
            Lb(), bb()
          }))
        }));
        class zb extends Xb {
          setUserProperties(bb) {
            Lb.setUserProperties(kb, bb)
          }
          onIdTokenChanged(bb) {
            Gb.onIdTokenChanged(ab, bb)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(bb) {
            var Lb;
            const Qb = await Gb.signInWithPopup(ab, xb[bb]);
            return null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.user) && void 0 !== Lb ? Lb : null
          }
          async getCurrentUser(bb) {
            const Lb = ab.currentUser;
            if (!Lb) return null;
            const {
              signInProvider: Qb
            } = await Lb.getIdTokenResult(!1);
            return Qb === Yb.l[bb] ? Lb : null
          }
          async signOut(bb) {
            null !== await this.getCurrentUser(bb) && await Gb.signOut(ab)
          }
        }
        async function Pb(bb, Lb) {
          const Qb = await fb.appBridge.request(`${bb}.${Lb}`, {});
          if (null === Qb) return null;
          const Yb = "google" === bb ? Gb.GoogleAuthProvider.credential(Qb.idToken) : Nb.credential({
            idToken: Qb.idToken
          });
          return (await Gb.signInWithCredential(ab, Yb)).user
        }
        class gb extends Xb {
          setUserProperties(bb) {
            Lb.setUserProperties(kb, bb)
          }
          onIdTokenChanged(bb) {
            Gb.onIdTokenChanged(ab, bb)
          }
          canSignIn(bb) {
            return null !== (0, mb.d)(bb)
          }
          async signInWithPopup(bb) {
            const Lb = (0, mb.d)(bb);
            if (null === Lb) return console.warn(`The app can't sign in with ${bb}; check canSignIn first`), null;
            try {
              return await Pb(Lb, "signIn")
            } catch (Qb) {
              if (Qb instanceof wb.b && "timeout" === Qb.code) return null;
              throw (0, Fb.reportClientError)("login_failed", Qb, `app_${Lb}`), Qb
            }
          }
          async getCurrentUser(bb) {
            const Lb = ab.currentUser;
            if (Lb) {
              const {
                signInProvider: Qb
              } = await Lb.getIdTokenResult(!1);
              if (Qb === Yb.l[bb]) return Lb
            }
            const Qb = (0, mb.d)(bb);
            if (null === Qb) return null;
            try {
              return await Pb(Qb, "getCurrentUser")
            } catch (Vb) {
              return console.error(`Failed to get the current ${bb} user from the app:`, Vb), null
            }
          }
          async signOut(bb) {
            const Lb = (0, mb.d)(bb);
            null !== Lb && fb.appBridge.request(`${Lb}.signOut`, {}).catch((Lb => {
              console.error(`Failed to sign out of ${bb} in the app:`, Lb)
            }));
            const Qb = ab.currentUser;
            if (Qb) {
              const {
                signInProvider: Lb
              } = await Qb.getIdTokenResult(!1);
              Lb === Yb.l[bb] && await Gb.signOut(ab)
            }
          }
        }
        return (0, rb.isMobileApp)() ? (await fb.appBridge.ready, new gb) : new zb
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);