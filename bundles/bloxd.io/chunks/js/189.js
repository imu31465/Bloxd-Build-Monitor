export const id = 189;
export const ids = [189];
export const modules = {
  9408: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      f: () => Dp
    });
    var Zp = gp(106);
    const Tp = "AW-16469618203",
      zp = !(0, Zp.isMobileApp)();

    function Op() {
      zp && window.gtag("config", Tp)
    }

    function Dp() {
      zp && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Tp}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9406: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      BloxdFirebaseSdk: () => jp
    });
    var Zp = gp(1235),
      Tp = gp(5724),
      zp = gp(9408),
      Op = gp(120),
      Dp = gp(106),
      ap = gp(2287),
      Bp = gp(2799);
    const Ip = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var lp = gp(2397),
      bp = gp(2310);
    class jp {
      constructor() {}
      static async setup() {
        try {
          return await jp.setupInternal()
        } catch (pp) {
          return console.error("Failed to setup Firebase SDK:", pp), null
        }
      }
      static async setupInternal() {
        const pp = await Promise.all([gp.e(325), gp.e(324)]).then((() => gp(42833))),
          op = await Promise.all([gp.e(325), gp.e(326)]).then((() => gp(42857))),
          qp = await Promise.all([gp.e(325), gp.e(327)]).then((() => gp(42859))),
          Cp = pp.initializeApp({
            ...Ip,
            measurementId: Tp.bloxdGa4MeasurementId
          });
        (0, Tp.setUpGtag)(), window.gtag("config", Tp.bloxdGa4MeasurementId), (0, Tp.markBloxdGa4Configured)(), (0, zp.c)();
        const ip = op.getAnalytics(Cp),
          Up = {
            portal: Op.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        op.setUserProperties(ip, Up);
        const rp = qp.initializeAuth(Cp, {
          persistence: [qp.indexedDBLocalPersistence, qp.browserLocalPersistence, qp.browserSessionPersistence],
          popupRedirectResolver: (0, Dp.isMobileApp)() ? void 0 : qp.browserPopupRedirectResolver
        });
        qp.useDeviceLanguage(rp);
        const dp = new qp.GoogleAuthProvider;
        dp.setCustomParameters({
          prompt: "select_account"
        });
        const Vp = new qp.OAuthProvider(Zp.k[Zp.d.APPLE]),
          vp = new qp.OAuthProvider(Zp.k[Zp.d.MICROSOFT]);
        vp.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Sp = {
          [Zp.d.GOOGLE]: dp,
          [Zp.d.APPLE]: Vp,
          [Zp.d.MICROSOFT]: vp
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((pp => {
          const op = qp.onIdTokenChanged(rp, (gp => {
            op(), pp()
          }))
        }));
        const Rp = async pp => {
          const op = rp.currentUser;
          return null !== op && (await op.getIdTokenResult(!1)).signInProvider === Zp.k[pp] ? op : null
        }, Fp = async pp => {
          var op;
          const gp = await Rp(pp);
          if (null === gp) return null;
          const Tp = gp.providerData.find((op => op.providerId === Zp.k[pp]));
          return null !== (op = null === Tp || void 0 === Tp ? void 0 : Tp.email) && void 0 !== op ? op : gp.email
        };
        class Ap extends jp {
          setUserProperties(pp) {
            op.setUserProperties(ip, pp)
          }
          onIdTokenChanged(pp) {
            qp.onIdTokenChanged(rp, pp)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(pp) {
            var op;
            const gp = await qp.signInWithPopup(rp, Sp[pp]);
            return null !== (op = null === gp || void 0 === gp ? void 0 : gp.user) && void 0 !== op ? op : null
          }
          async getCurrentUser(pp) {
            return await Rp(pp)
          }
          async getCurrentUserEmail(pp) {
            return await Fp(pp)
          }
          async signOut(pp) {
            null !== await this.getCurrentUser(pp) && await qp.signOut(rp)
          }
        }
        async function yp(pp, op) {
          const gp = await ap.appBridge.request(`${pp}.${op}`, {});
          if (null === gp) return null;
          const Zp = "google" === pp ? qp.GoogleAuthProvider.credential(gp.idToken) : Vp.credential({
            idToken: gp.idToken
          });
          return (await qp.signInWithCredential(rp, Zp)).user
        }
        class sp extends jp {
          setUserProperties(pp) {
            op.setUserProperties(ip, pp)
          }
          onIdTokenChanged(pp) {
            qp.onIdTokenChanged(rp, pp)
          }
          canSignIn(pp) {
            return null !== (0, Bp.c)(pp)
          }
          async signInWithPopup(pp) {
            const op = (0, Bp.c)(pp);
            if (null === op) return console.warn(`The app can't sign in with ${pp}; check canSignIn first`), null;
            try {
              return await yp(op, "signIn")
            } catch (gp) {
              if (gp instanceof bp.d && "timeout" === gp.code) return null;
              throw (0, lp.reportClientError)("login_failed", gp, `app_${op}`), gp
            }
          }
          async getCurrentUser(pp) {
            const op = await Rp(pp);
            if (null !== op) return op;
            const gp = (0, Bp.c)(pp);
            if (null === gp) return null;
            try {
              return await yp(gp, "getCurrentUser")
            } catch (Zp) {
              return console.error(`Failed to get the current ${pp} user from the app:`, Zp), null
            }
          }
          async getCurrentUserEmail(pp) {
            return await Fp(pp)
          }
          async signOut(pp) {
            const op = (0, Bp.c)(pp);
            null !== op && ap.appBridge.request(`${op}.signOut`, {}).catch((op => {
              console.error(`Failed to sign out of ${pp} in the app:`, op)
            })), null !== await Rp(pp) && await qp.signOut(rp)
          }
        }
        return (0, Dp.isMobileApp)() ? (await ap.appBridge.ready, new sp) : new Ap
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);