export const id = 201;
export const ids = [201];
export const modules = {
  9767: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      f: () => pw
    });
    var Fw = Uw(127);
    const Dw = "AW-16469618203",
      uw = !(0, Fw.isMobileApp)();

    function jw() {
      uw && window.gtag("config", Dw)
    }

    function pw() {
      uw && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Dw}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  9759: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      BloxdFirebaseSdk: () => Qw
    });
    var Fw = Uw(1209),
      Dw = Uw(5843),
      uw = Uw(9767),
      jw = Uw(142),
      pw = Uw(127),
      ow = Uw(2308),
      Lw = Uw(2842);
    const Kw = {
      apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
      authDomain: "bloxd-ee1aa.firebaseapp.com",
      projectId: "bloxd-ee1aa",
      storageBucket: "bloxd-ee1aa.appspot.com",
      messagingSenderId: "758847442742",
      appId: "1:758847442742:web:7bb74eb261641e30f02d97"
    };
    var tw = Uw(2414),
      ew = Uw(2331);
    class Qw {
      constructor() {}
      static async setup() {
        try {
          return await Qw.setupInternal()
        } catch (ww) {
          return console.error("Failed to setup Firebase SDK:", ww), null
        }
      }
      static async setupInternal() {
        const ww = await Promise.all([Uw.e(345), Uw.e(344)]).then((() => Uw(43614))),
          Pw = await Promise.all([Uw.e(345), Uw.e(346)]).then((() => Uw(43641))),
          hw = await Promise.all([Uw.e(345), Uw.e(347)]).then((() => Uw(43647))),
          Ew = ww.initializeApp({
            ...Kw,
            measurementId: Dw.bloxdGa4MeasurementId
          });
        (0, Dw.setUpGtag)(), window.gtag("config", Dw.bloxdGa4MeasurementId), (0, Dw.markBloxdGa4Configured)(), (0, uw.d)();
        const Zw = Pw.getAnalytics(Ew),
          gw = {
            portal: jw.currentUrl.getSearchParam("portal") || "root",
            loggedIn: !1
          };
        Pw.setUserProperties(Zw, gw);
        const Ww = hw.initializeAuth(Ew, {
          persistence: [hw.indexedDBLocalPersistence, hw.browserLocalPersistence, hw.browserSessionPersistence],
          popupRedirectResolver: (0, pw.isMobileApp)() ? void 0 : hw.browserPopupRedirectResolver
        });
        hw.useDeviceLanguage(Ww);
        const nw = new hw.GoogleAuthProvider;
        nw.setCustomParameters({
          prompt: "select_account"
        });
        const sw = new hw.OAuthProvider(Fw.j[Fw.d.APPLE]),
          aw = new hw.OAuthProvider(Fw.j[Fw.d.MICROSOFT]);
        aw.setCustomParameters({
          prompt: "select_account",
          tenant: "consumers"
        });
        const Aw = {
          [Fw.d.GOOGLE]: nw,
          [Fw.d.APPLE]: sw,
          [Fw.d.MICROSOFT]: aw
        };
        window.gtag("set", {
          cookie_flags: "SameSite=None;Secure"
        }), await new Promise((ww => {
          const Pw = hw.onIdTokenChanged(Ww, (Uw => {
            Pw(), ww()
          }))
        }));
        const lw = async ww => {
          const Pw = Ww.currentUser;
          return null !== Pw && (await Pw.getIdTokenResult(!1)).signInProvider === Fw.j[ww] ? Pw : null
        }, dw = async ww => {
          var Pw;
          const Uw = await lw(ww);
          if (null === Uw) return null;
          const Dw = Uw.providerData.find((Pw => Pw.providerId === Fw.j[ww]));
          return null !== (Pw = null === Dw || void 0 === Dw ? void 0 : Dw.email) && void 0 !== Pw ? Pw : Uw.email
        };
        class Hw extends Qw {
          setUserProperties(ww) {
            Pw.setUserProperties(Zw, ww)
          }
          onIdTokenChanged(ww) {
            hw.onIdTokenChanged(Ww, ww)
          }
          canSignIn() {
            return !0
          }
          async signInWithPopup(ww) {
            var Pw;
            const Uw = await hw.signInWithPopup(Ww, Aw[ww]);
            return null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.user) && void 0 !== Pw ? Pw : null
          }
          async getCurrentUser(ww) {
            return await lw(ww)
          }
          async getCurrentUserEmail(ww) {
            return await dw(ww)
          }
          async signOut(ww) {
            null !== await this.getCurrentUser(ww) && await hw.signOut(Ww)
          }
        }
        async function qw(ww, Pw) {
          const Uw = await ow.appBridge.request(`${ww}.${Pw}`, {});
          if (null === Uw) return null;
          const Fw = "google" === ww ? hw.GoogleAuthProvider.credential(Uw.idToken) : sw.credential({
            idToken: Uw.idToken
          });
          return (await hw.signInWithCredential(Ww, Fw)).user
        }
        class Mw extends Qw {
          setUserProperties(ww) {
            Pw.setUserProperties(Zw, ww)
          }
          onIdTokenChanged(ww) {
            hw.onIdTokenChanged(Ww, ww)
          }
          canSignIn(ww) {
            return null !== (0, Lw.b)(ww)
          }
          async signInWithPopup(ww) {
            const Pw = (0, Lw.b)(ww);
            if (null === Pw) return console.warn(`The app can't sign in with ${ww}; check canSignIn first`), null;
            try {
              return await qw(Pw, "signIn")
            } catch (Uw) {
              if (Uw instanceof ew.d && "timeout" === Uw.code) return null;
              throw (0, tw.reportClientError)("login_failed", Uw, `app_${Pw}`), Uw
            }
          }
          async getCurrentUser(ww) {
            const Pw = await lw(ww);
            if (null !== Pw) return Pw;
            const Uw = (0, Lw.b)(ww);
            if (null === Uw) return null;
            try {
              return await qw(Uw, "getCurrentUser")
            } catch (Fw) {
              return console.error(`Failed to get the current ${ww} user from the app:`, Fw), null
            }
          }
          async getCurrentUserEmail(ww) {
            return await dw(ww)
          }
          async signOut(ww) {
            const Pw = (0, Lw.b)(ww);
            null !== Pw && ow.appBridge.request(`${Pw}.signOut`, {}).catch((Pw => {
              console.error(`Failed to sign out of ${ww} in the app:`, Pw)
            })), null !== await lw(ww) && await hw.signOut(Ww)
          }
        }
        return (0, pw.isMobileApp)() ? (await ow.appBridge.ready, new Mw) : new Hw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);