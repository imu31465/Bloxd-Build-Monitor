export const id = 166;
export const ids = [166];
export const modules = {
  7900: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      d: () => Qe
    });
    var Be = Pe(105);
    const fe = "AW-16469618203",
      Ee = !(0, Be.isMobileApp)();

    function Ne() {
      Ee && window.gtag("config", fe)
    }

    function Qe() {
      Ee && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${fe}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  7898: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BloxdFirebaseSdk: () => ie
    });
    var Be = Pe(1342),
      fe = Pe(4178),
      Ee = Pe(7900),
      Ne = Pe(121),
      Qe = Pe(105),
      Fe = Pe(1962),
      ge = Pe(2407);
    const Ue = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var Ke = Pe(2070),
      ke = Pe(1995);
    class ie {
      constructor() {}
      static async setup() {
        try {
          return await ie.setupInternal()
        } catch (ee) {
          return console.error("Failed to setup Firebase SDK:", ee), null
        }
      }
      static async setupInternal() {
        const ee = await Promise.all([Pe.e(316), Pe.e(315)]).then((() => Pe(43513))),
          Me = await Promise.all([Pe.e(316), Pe.e(317)]).then((() => Pe(43538))),
          de = await Promise.all([Pe.e(316), Pe.e(318)]).then((() => Pe(43545))),
          me = ee.initializeApp({
            ...Ue,
            measurementId: fe.bloxdGa4MeasurementId
          });
        (0, fe.setUpGtag)(), window.gtag("config", fe.bloxdGa4MeasurementId), (0, fe.markBloxdGa4Configured)(), (0, Ee.c)();
        const Oe = Me.getAnalytics(me),
          Re = {
            portal: Ne.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Me.setUserProperties(Oe, Re);
        const ue = de.initializeAuth(me, {
          persistence: [de.indexedDBLocalPersistence, de.browserLocalPersistence, de.browserSessionPersistence],
          popupRedirectResolver: (0, Qe.isMobileApp)() ? void 0 : de.browserPopupRedirectResolver
        });
        de.useDeviceLanguage(ue);
        const Ze = new de.GoogleAuthProvider;
        Ze.setCustomParameters({
          prompt: "select_account"
        });
        const Se = new de.OAuthProvider(Be.j[Be.d.APPLE]),
          re = new de.OAuthProvider(Be.j[Be.d.MICROSOFT]);
        re.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Ie = {
          [Be.d.GOOGLE]: Ze,
          [Be.d.APPLE]: Se,
          [Be.d.MICROSOFT]: re
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ee => {
          const Me = de.onIdTokenChanged(ue, (Pe => {
            Me(), ee()
          }))
        }));
        class De extends ie {
          setUserProperties(ee) {
            Me.setUserProperties(Oe, ee)
          }
          onIdTokenChanged(ee) {
            de.onIdTokenChanged(ue, ee)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ee) {
            var Me;
            const Pe = await de.signInWithPopup(ue, Ie[ee]);
            return null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.user) && void 0 !== Me ? Me : null
          }
          async getCurrentUser(ee) {
            const Me = ue.currentUser;
            if (!Me) return null;
            const {
              signInProvider: Pe
            } = await Me.getIdTokenResult(!1);
            return Pe === Be.j[ee] ? Me : null
          }
          async signOut(ee) {
            null !== await this.getCurrentUser(ee) && await de.signOut(ue)
          }
        }
        async function be(ee, Me) {
          const Pe = await Fe.e.request(`${ee}.${Me}`, {});
          if (null === Pe) return null;
          const Be = "google" === ee ? de.GoogleAuthProvider.credential(Pe.idToken) : Se.credential({
            idToken: Pe.idToken
          });
          return (await de.signInWithCredential(ue, Be)).user
        }
        class ve extends ie {
          setUserProperties(ee) {
            Me.setUserProperties(Oe, ee)
          }
          onIdTokenChanged(ee) {
            de.onIdTokenChanged(ue, ee)
          }
          canSignIn(ee) {
            return null !== (0, ge.d)(ee)
          }
          async signInWithPopup(ee) {
            const Me = (0, ge.d)(ee);
            if (null === Me) return console.warn(`The app can't sign in with ${ee}; check canSignIn first`), null;
            try {
              return await be(Me, "signIn")
            } catch (Pe) {
              if (Pe instanceof ke.c && "timeout" === Pe.code) return null;
              throw (0, Ke.reportClientError)("login_failed", Pe, `app_${Me}`), Pe
            }
          }
          async getCurrentUser(ee) {
            const Me = ue.currentUser;
            if (Me) {
              const {
                signInProvider: Pe
              } = await Me.getIdTokenResult(!1);
              if (Pe === Be.j[ee]) return Me
            }
            const Pe = (0, ge.d)(ee);
            if (null === Pe) return null;
            try {
              return await be(Pe, "getCurrentUser")
            } catch (fe) {
              return console.error(`Failed to get the current ${ee} user from the app:`, fe), null
            }
          }
          async signOut(ee) {
            const Me = (0, ge.d)(ee);
            null !== Me && Fe.e.request(`${Me}.signOut`, {}).catch((Me => {
              console.error(`Failed to sign out of ${ee} in the app:`, Me)
            }));
            const Pe = ue.currentUser;
            if (Pe) {
              const {
                signInProvider: Me
              } = await Pe.getIdTokenResult(!1);
              Me === Be.j[ee] && await de.signOut(ue)
            }
          }
        }
        return (0, Qe.isMobileApp)() ? (await Fe.e.ready, new ve) : new De
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);