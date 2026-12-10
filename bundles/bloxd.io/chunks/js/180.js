export const id = 180;
export const ids = [180];
export const modules = {
  8870: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      c: () => Ef
    });
    var bf = If(99);
    const ef = "AW-16469618203",
      Lf = !(0, bf.isMobileApp)();

    function nf() {
      Lf && window.gtag("config", ef)
    }

    function Ef() {
      Lf && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${ef}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8867: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      BloxdFirebaseSdk: () => uf
    });
    var bf = If(1364),
      ef = If(5273),
      Lf = If(8870),
      nf = If(109),
      Ef = If(99),
      af = If(2078),
      df = If(2577);
    const sf = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Df = If(2200),
      zf = If(2115);
    class uf {
      constructor() {}
      static async setup() {
        try {
          return await uf.setupInternal()
        } catch (ff) {
          return console.error("Failed to setup Firebase SDK:", ff), null
        }
      }
      static async setupInternal() {
        const ff = await Promise.all([If.e(305), If.e(304)]).then((() => If(41817))),
          tf = await Promise.all([If.e(305), If.e(306)]).then((() => If(41850))),
          Xf = await Promise.all([If.e(305), If.e(307)]).then((() => If(41853))),
          of = ff.initializeApp({
            ...sf,
            measurementId: ef.bloxdGa4MeasurementId
          });
        (0, ef.setUpGtag)(), window.gtag("config", ef.bloxdGa4MeasurementId), (0, ef.markBloxdGa4Configured)(), (0, Lf.b)();
        const Cf = tf.getAnalytics(of),
          wf = {
            portal: nf.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        tf.setUserProperties(Cf, wf);
        const Uf = Xf.initializeAuth(of, {
          persistence: [Xf.indexedDBLocalPersistence, Xf.browserLocalPersistence, Xf.browserSessionPersistence],
          popupRedirectResolver: (0, Ef.isMobileApp)() ? void 0 : Xf.browserPopupRedirectResolver
        });
        Xf.useDeviceLanguage(Uf);
        const Jf = new Xf.GoogleAuthProvider;
        Jf.setCustomParameters({
          prompt: "select_account"
        });
        const rf = new Xf.OAuthProvider(bf.n[bf.e.APPLE]),
          Tf = new Xf.OAuthProvider(bf.n[bf.e.MICROSOFT]);
        Tf.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Of = {
          [bf.e.GOOGLE]: Jf,
          [bf.e.APPLE]: rf,
          [bf.e.MICROSOFT]: Tf
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ff => {
          const tf = Xf.onIdTokenChanged(Uf, (If => {
            tf(), ff()
          }))
        }));
        class kf extends uf {
          setUserProperties(ff) {
            tf.setUserProperties(Cf, ff)
          }
          onIdTokenChanged(ff) {
            Xf.onIdTokenChanged(Uf, ff)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ff) {
            var tf;
            const If = await Xf.signInWithPopup(Uf, Of[ff]);
            return null !== (tf = null === If || void 0 === If ? void 0 : If.user) && void 0 !== tf ? tf : null
          }
          async getCurrentUser(ff) {
            const tf = Uf.currentUser;
            if (!tf) return null;
            const {
              signInProvider: If
            } = await tf.getIdTokenResult(!1);
            return If === bf.n[ff] ? tf : null
          }
          async signOut(ff) {
            null !== await this.getCurrentUser(ff) && await Xf.signOut(Uf)
          }
        }
        async function Kf(ff, tf) {
          const If = await af.appBridge.request(`${ff}.${tf}`, {});
          if (null === If) return null;
          const bf = "google" === ff ? Xf.GoogleAuthProvider.credential(If.idToken) : rf.credential({
            idToken: If.idToken
          });
          return (await Xf.signInWithCredential(Uf, bf)).user
        }
        class lf extends uf {
          setUserProperties(ff) {
            tf.setUserProperties(Cf, ff)
          }
          onIdTokenChanged(ff) {
            Xf.onIdTokenChanged(Uf, ff)
          }
          canSignIn(ff) {
            return null !== (0, df.b)(ff)
          }
          async signInWithPopup(ff) {
            const tf = (0, df.b)(ff);
            if (null === tf) return console.warn(`The app can't sign in with ${ff}; check canSignIn first`), null;
            try {
              return await Kf(tf, "signIn")
            } catch (If) {
              if (If instanceof zf.d && "timeout" === If.code) return null;
              throw (0, Df.reportClientError)("login_failed", If, `app_${tf}`), If
            }
          }
          async getCurrentUser(ff) {
            const tf = Uf.currentUser;
            if (tf) {
              const {
                signInProvider: If
              } = await tf.getIdTokenResult(!1);
              if (If === bf.n[ff]) return tf
            }
            const If = (0, df.b)(ff);
            if (null === If) return null;
            try {
              return await Kf(If, "getCurrentUser")
            } catch (ef) {
              return console.error(`Failed to get the current ${ff} user from the app:`, ef), null
            }
          }
          async signOut(ff) {
            const tf = (0, df.b)(ff);
            null !== tf && af.appBridge.request(`${tf}.signOut`, {}).catch((tf => {
              console.error(`Failed to sign out of ${ff} in the app:`, tf)
            }));
            const If = Uf.currentUser;
            if (If) {
              const {
                signInProvider: tf
              } = await If.getIdTokenResult(!1);
              tf === bf.n[ff] && await Xf.signOut(Uf)
            }
          }
        }
        return (0, Ef.isMobileApp)() ? (await af.appBridge.ready, new lf) : new kf
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);