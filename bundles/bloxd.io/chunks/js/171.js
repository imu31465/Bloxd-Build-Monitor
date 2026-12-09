export const id = 171;
export const ids = [171];
export const modules = {
  8738: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      e: () => ne
    });
    var le = je(117);
    const Me = "AW-16469618203",
      ae = !(0, le.isMobileApp)();

    function Re() {
      ae && window.gtag("config", Me)
    }

    function ne() {
      ae && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Me}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  8734: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BloxdFirebaseSdk: () => Ae
    });
    var le = je(1395),
      Me = je(5121),
      ae = je(8738),
      Re = je(127),
      ne = je(117),
      Ye = je(2060),
      re = je(2557);
    const oe = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Ke = je(2174),
      ie = je(2086);
    class Ae {
      constructor() {}
      static async setup() {
        try {
          return await Ae.setupInternal()
        } catch (ee) {
          return console.error("Failed to setup Firebase SDK:", ee), null
        }
      }
      static async setupInternal() {
        const ee = await Promise.all([je.e(339), je.e(338)]).then((() => je(44946))),
          Qe = await Promise.all([je.e(339), je.e(340)]).then((() => je(44970))),
          we = await Promise.all([je.e(339), je.e(341)]).then((() => je(44973))),
          fe = ee.initializeApp({
            ...oe,
            measurementId: Me.bloxdGa4MeasurementId
          });
        (0, Me.setUpGtag)(), window.gtag("config", Me.bloxdGa4MeasurementId), (0, Me.markBloxdGa4Configured)(), (0, ae.c)();
        const Ne = Qe.getAnalytics(fe),
          Pe = {
            portal: Re.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Qe.setUserProperties(Ne, Pe);
        const me = we.initializeAuth(fe, {
          persistence: [we.indexedDBLocalPersistence, we.browserLocalPersistence, we.browserSessionPersistence],
          popupRedirectResolver: (0, ne.isMobileApp)() ? void 0 : we.browserPopupRedirectResolver
        });
        we.useDeviceLanguage(me);
        const pe = new we.GoogleAuthProvider;
        pe.setCustomParameters({
          prompt: "select_account"
        });
        const ce = new we.OAuthProvider(le.l[le.c.APPLE]),
          ve = new we.OAuthProvider(le.l[le.c.MICROSOFT]);
        ve.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Se = {
          [le.c.GOOGLE]: pe,
          [le.c.APPLE]: ce,
          [le.c.MICROSOFT]: ve
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ee => {
          const Qe = we.onIdTokenChanged(me, (je => {
            Qe(), ee()
          }))
        }));
        class he extends Ae {
          setUserProperties(ee) {
            Qe.setUserProperties(Ne, ee)
          }
          onIdTokenChanged(ee) {
            we.onIdTokenChanged(me, ee)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ee) {
            var Qe;
            const je = await we.signInWithPopup(me, Se[ee]);
            return null !== (Qe = null === je || void 0 === je ? void 0 : je.user) && void 0 !== Qe ? Qe : null
          }
          async getCurrentUser(ee) {
            const Qe = me.currentUser;
            if (!Qe) return null;
            const {
              signInProvider: je
            } = await Qe.getIdTokenResult(!1);
            return je === le.l[ee] ? Qe : null
          }
          async signOut(ee) {
            null !== await this.getCurrentUser(ee) && await we.signOut(me)
          }
        }
        async function Ge(ee, Qe) {
          const je = await Ye.appBridge.request(`${ee}.${Qe}`, {});
          if (null === je) return null;
          const le = "google" === ee ? we.GoogleAuthProvider.credential(je.idToken) : ce.credential({
            idToken: je.idToken
          });
          return (await we.signInWithCredential(me, le)).user
        }
        class Fe extends Ae {
          setUserProperties(ee) {
            Qe.setUserProperties(Ne, ee)
          }
          onIdTokenChanged(ee) {
            we.onIdTokenChanged(me, ee)
          }
          canSignIn(ee) {
            return null !== (0, re.c)(ee)
          }
          async signInWithPopup(ee) {
            const Qe = (0, re.c)(ee);
            if (null === Qe) return console.warn(`The app can't sign in with ${ee}; check canSignIn first`), null;
            try {
              return await Ge(Qe, "signIn")
            } catch (je) {
              if (je instanceof ie.e && "timeout" === je.code) return null;
              throw (0, Ke.reportClientError)("login_failed", je, `app_${Qe}`), je
            }
          }
          async getCurrentUser(ee) {
            const Qe = me.currentUser;
            if (Qe) {
              const {
                signInProvider: je
              } = await Qe.getIdTokenResult(!1);
              if (je === le.l[ee]) return Qe
            }
            const je = (0, re.c)(ee);
            if (null === je) return null;
            try {
              return await Ge(je, "getCurrentUser")
            } catch (Me) {
              return console.error(`Failed to get the current ${ee} user from the app:`, Me), null
            }
          }
          async signOut(ee) {
            const Qe = (0, re.c)(ee);
            null !== Qe && Ye.appBridge.request(`${Qe}.signOut`, {}).catch((Qe => {
              console.error(`Failed to sign out of ${ee} in the app:`, Qe)
            }));
            const je = me.currentUser;
            if (je) {
              const {
                signInProvider: Qe
              } = await je.getIdTokenResult(!1);
              Qe === le.l[ee] && await we.signOut(me)
            }
          }
        }
        return (0, ne.isMobileApp)() ? (await Ye.appBridge.ready, new Fe) : new he
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);