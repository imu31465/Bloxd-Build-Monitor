export const id = 186;
export const ids = [186];
export const modules = {
  9160: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      f: () => ox
    });
    var Kx = Hx(113);
    const rx = "AW-16469618203",
      vx = !(0, Kx.isMobileApp)();

    function Bx() {
      vx && window.gtag("config", rx)
    }

    function ox() {
      vx && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${rx}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9157: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BloxdFirebaseSdk: () => Px
    });
    var Kx = Hx(1382),
      rx = Hx(5417),
      vx = Hx(9160),
      Bx = Hx(127),
      ox = Hx(113),
      fx = Hx(2125),
      cx = Hx(2608);
    const Tx = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var px = Hx(2225),
      hx = Hx(2157);
    class Px {
      constructor() {}
      static async setup() {
        try {
          return await Px.setupInternal()
        } catch (xx) {
          return console.error("Failed to setup Firebase SDK:", xx), null
        }
      }
      static async setupInternal() {
        const xx = await Promise.all([Hx.e(310), Hx.e(309)]).then((() => Hx(42013))),
          Ex = await Promise.all([Hx.e(310), Hx.e(311)]).then((() => Hx(42043))),
          Zx = await Promise.all([Hx.e(310), Hx.e(312)]).then((() => Hx(42051))),
          jx = xx.initializeApp({
            ...Tx,
            measurementId: rx.bloxdGa4MeasurementId
          });
        (0, rx.setUpGtag)(), window.gtag("config", rx.bloxdGa4MeasurementId), (0, rx.markBloxdGa4Configured)(), (0, vx.b)();
        const Yx = Ex.getAnalytics(jx),
          Sx = {
            portal: Bx.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Ex.setUserProperties(Yx, Sx);
        const dx = Zx.initializeAuth(jx, {
          persistence: [Zx.indexedDBLocalPersistence, Zx.browserLocalPersistence, Zx.browserSessionPersistence],
          popupRedirectResolver: (0, ox.isMobileApp)() ? void 0 : Zx.browserPopupRedirectResolver
        });
        Zx.useDeviceLanguage(dx);
        const Gx = new Zx.GoogleAuthProvider;
        Gx.setCustomParameters({
          prompt: "select_account"
        });
        const ux = new Zx.OAuthProvider(Kx.m[Kx.d.APPLE]),
          ax = new Zx.OAuthProvider(Kx.m[Kx.d.MICROSOFT]);
        ax.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Rx = {
          [Kx.d.GOOGLE]: Gx,
          [Kx.d.APPLE]: ux,
          [Kx.d.MICROSOFT]: ax
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((xx => {
          const Ex = Zx.onIdTokenChanged(dx, (Hx => {
            Ex(), xx()
          }))
        }));
        class tx extends Px {
          setUserProperties(xx) {
            Ex.setUserProperties(Yx, xx)
          }
          onIdTokenChanged(xx) {
            Zx.onIdTokenChanged(dx, xx)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(xx) {
            var Ex;
            const Hx = await Zx.signInWithPopup(dx, Rx[xx]);
            return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.user) && void 0 !== Ex ? Ex : null
          }
          async getCurrentUser(xx) {
            const Ex = dx.currentUser;
            if (!Ex) return null;
            const {
              signInProvider: Hx
            } = await Ex.getIdTokenResult(!1);
            return Hx === Kx.m[xx] ? Ex : null
          }
          async signOut(xx) {
            null !== await this.getCurrentUser(xx) && await Zx.signOut(dx)
          }
        }
        async function Ax(xx, Ex) {
          const Hx = await fx.appBridge.request(`${xx}.${Ex}`, {});
          if (null === Hx) return null;
          const Kx = "google" === xx ? Zx.GoogleAuthProvider.credential(Hx.idToken) : ux.credential({
            idToken: Hx.idToken
          });
          return (await Zx.signInWithCredential(dx, Kx)).user
        }
        class bx extends Px {
          setUserProperties(xx) {
            Ex.setUserProperties(Yx, xx)
          }
          onIdTokenChanged(xx) {
            Zx.onIdTokenChanged(dx, xx)
          }
          canSignIn(xx) {
            return null !== (0, cx.d)(xx)
          }
          async signInWithPopup(xx) {
            const Ex = (0, cx.d)(xx);
            if (null === Ex) return console.warn(`The app can't sign in with ${xx}; check canSignIn first`), null;
            try {
              return await Ax(Ex, "signIn")
            } catch (Hx) {
              if (Hx instanceof hx.b && "timeout" === Hx.code) return null;
              throw (0, px.reportClientError)("login_failed", Hx, `app_${Ex}`), Hx
            }
          }
          async getCurrentUser(xx) {
            const Ex = dx.currentUser;
            if (Ex) {
              const {
                signInProvider: Hx
              } = await Ex.getIdTokenResult(!1);
              if (Hx === Kx.m[xx]) return Ex
            }
            const Hx = (0, cx.d)(xx);
            if (null === Hx) return null;
            try {
              return await Ax(Hx, "getCurrentUser")
            } catch (rx) {
              return console.error(`Failed to get the current ${xx} user from the app:`, rx), null
            }
          }
          async signOut(xx) {
            const Ex = (0, cx.d)(xx);
            null !== Ex && fx.appBridge.request(`${Ex}.signOut`, {}).catch((Ex => {
              console.error(`Failed to sign out of ${xx} in the app:`, Ex)
            }));
            const Hx = dx.currentUser;
            if (Hx) {
              const {
                signInProvider: Ex
              } = await Hx.getIdTokenResult(!1);
              Ex === Kx.m[xx] && await Zx.signOut(dx)
            }
          }
        }
        return (0, ox.isMobileApp)() ? (await fx.appBridge.ready, new bx) : new tx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);