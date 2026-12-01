export const id = 166;
export const ids = [166];
export const modules = {
  7981: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      f: () => br
    });
    var pr = tr(107);
    const sr = "AW-16469618203",
      Kr = !(0, pr.isMobileApp)();

    function Cr() {
      Kr && window.gtag("config", sr)
    }

    function br() {
      Kr && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${sr}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  7974: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BloxdFirebaseSdk: () => qr
    });
    var pr = tr(1303),
      sr = tr(4314),
      Kr = tr(7981),
      Cr = tr(120),
      br = tr(107),
      kr = tr(1928),
      Sr = tr(2398);
    const Rr = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Nr = tr(2039),
      yr = tr(1968);
    class qr {
      constructor() {}
      static async setup() {
        try {
          return await qr.setupInternal()
        } catch (rr) {
          return console.error("Failed to setup Firebase SDK:", rr), null
        }
      }
      static async setupInternal() {
        const rr = await Promise.all([tr.e(317), tr.e(316)]).then((() => tr(43279))),
          Lr = await Promise.all([tr.e(317), tr.e(318)]).then((() => tr(43300))),
          Br = await Promise.all([tr.e(317), tr.e(319)]).then((() => tr(43306))),
          ar = rr.initializeApp({
            ...Rr,
            measurementId: sr.bloxdGa4MeasurementId
          });
        (0, sr.setUpGtag)(), window.gtag("config", sr.bloxdGa4MeasurementId), (0, sr.markBloxdGa4Configured)(), (0, Kr.e)();
        const er = Lr.getAnalytics(ar),
          Zr = {
            portal: Cr.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Lr.setUserProperties(er, Zr);
        const vr = Br.initializeAuth(ar, {
          persistence: [Br.indexedDBLocalPersistence, Br.browserLocalPersistence, Br.browserSessionPersistence],
          popupRedirectResolver: (0, br.isMobileApp)() ? void 0 : Br.browserPopupRedirectResolver
        });
        Br.useDeviceLanguage(vr);
        const wr = new Br.GoogleAuthProvider;
        wr.setCustomParameters({
          prompt: "select_account"
        });
        const xr = new Br.OAuthProvider(pr.g[pr.b.APPLE]),
          jr = new Br.OAuthProvider(pr.g[pr.b.MICROSOFT]);
        jr.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const gr = {
          [pr.b.GOOGLE]: wr,
          [pr.b.APPLE]: xr,
          [pr.b.MICROSOFT]: jr
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((rr => {
          const Lr = Br.onIdTokenChanged(vr, (tr => {
            Lr(), rr()
          }))
        }));
        class cr extends qr {
          setUserProperties(rr) {
            Lr.setUserProperties(er, rr)
          }
          onIdTokenChanged(rr) {
            Br.onIdTokenChanged(vr, rr)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(rr) {
            var Lr;
            const tr = await Br.signInWithPopup(vr, gr[rr]);
            return null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.user) && void 0 !== Lr ? Lr : null
          }
          async getCurrentUser(rr) {
            const Lr = vr.currentUser;
            if (!Lr) return null;
            const {
              signInProvider: tr
            } = await Lr.getIdTokenResult(!1);
            return tr === pr.g[rr] ? Lr : null
          }
          async signOut(rr) {
            null !== await this.getCurrentUser(rr) && await Br.signOut(vr)
          }
        }
        async function lr(rr, Lr) {
          const tr = await kr.b.request(`${rr}.${Lr}`, {});
          if (null === tr) return null;
          const pr = "google" === rr ? Br.GoogleAuthProvider.credential(tr.idToken) : xr.credential({
            idToken: tr.idToken
          });
          return (await Br.signInWithCredential(vr, pr)).user
        }
        class fr extends qr {
          setUserProperties(rr) {
            Lr.setUserProperties(er, rr)
          }
          onIdTokenChanged(rr) {
            Br.onIdTokenChanged(vr, rr)
          }
          canSignIn(rr) {
            return null !== (0, Sr.d)(rr)
          }
          async signInWithPopup(rr) {
            const Lr = (0, Sr.d)(rr);
            if (null === Lr) return console.warn(`The app can't sign in with ${rr}; check canSignIn first`), null;
            try {
              return await lr(Lr, "signIn")
            } catch (tr) {
              if (tr instanceof yr.b && "timeout" === tr.code) return null;
              throw (0, Nr.reportClientError)("login_failed", tr, `app_${Lr}`), tr
            }
          }
          async getCurrentUser(rr) {
            const Lr = vr.currentUser;
            if (Lr) {
              const {
                signInProvider: tr
              } = await Lr.getIdTokenResult(!1);
              if (tr === pr.g[rr]) return Lr
            }
            const tr = (0, Sr.d)(rr);
            if (null === tr) return null;
            try {
              return await lr(tr, "getCurrentUser")
            } catch (sr) {
              return console.error(`Failed to get the current ${rr} user from the app:`, sr), null
            }
          }
          async signOut(rr) {
            const Lr = (0, Sr.d)(rr);
            null !== Lr && kr.b.request(`${Lr}.signOut`, {}).catch((Lr => {
              console.error(`Failed to sign out of ${rr} in the app:`, Lr)
            }));
            const tr = vr.currentUser;
            if (tr) {
              const {
                signInProvider: Lr
              } = await tr.getIdTokenResult(!1);
              Lr === pr.g[rr] && await Br.signOut(vr)
            }
          }
        }
        return (0, br.isMobileApp)() ? (await kr.b.ready, new fr) : new cr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);