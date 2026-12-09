export const id = 287;
export const ids = [287];
export const modules = {
  40127: (ee, Qe, je) => {
    je.d(Qe, {
      settleGuestBackupConflict: () => Ae
    });
    var le = je(1395),
      Me = je(2283),
      ae = je(1539),
      Re = je(2228),
      ne = je(20),
      Ye = je(2676),
      re = je(1426),
      oe = je(1160),
      Ke = je(1336),
      ie = je(2692);
    async function Ae() {
      try {
        await Re.d;
        const Qe = await Ke.userContextManager.getCurrentUserContext(),
          je = oe.c.heldConflict();
        if (null === je) return;
        if (!we(Qe, je)) return void fe("held", je);
        let le;
        try {
          le = await (0, Ke.postJsonWithMetricsCookiesAndJsonResponse)(`${re.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: je.backup.token,
            unread: je.unread
          }, {
            retries: 2
          }, Qe.getMetricsCookies())
        } catch (ee) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ee), void fe("held", je)
        }
        await async function(ee, Qe) {
          if ("reason" in Qe) {
            var je;
            return "hasProgress" === Qe.reason && (null === (je = oe.c.heldConflict()) || void 0 === je ? void 0 : je.pageAccountId) !== ee.pageAccountId ? void fe("held", ee) : (await oe.c.settle(), void fe("hasProgress" === Qe.reason ? "fK" : Qe.reason, ee))
          }
          if (!we(await Ke.userContextManager.getCurrentUserContext(), ee)) return void fe("held", ee);
          const {
            backup: le
          } = ee;
          fe("yielded", ee);
          const {
            gameAccountReleased: Me
          } = Qe, ae = await (0, ie.g)(le, {
            leftKeepsGameAccount: !Me,
            gameAccountReleased: Me
          });
          if (ae !== le.accountId) return void console.error(`The app's guest backup gave the device ${le.accountId}, but it signed in as ${ae}`);
          (0, Ye.g)(await Ke.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(je, le)
      } catch (ee) {
        console.error("Failed to settle the app's guest backup's conflict:", ee)
      }
    }

    function we(ee, Qe) {
      let {
        whamm: je,
        type: ae
      } = ee;
      return je === Qe.pageAccountId && null !== ae && (ae === le.c.ANONYMOUS || (0, Me.c)(ae)) && !(0, ne.f)(ne.d.get("gameState"))
    }

    function fe(ee, Qe) {
      let {
        unread: je,
        pageAccountId: le,
        backup: Me
      } = Qe;
      (0, ae.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ee,
        unread: je ? "1" : "0",
        page: le,
        backup: Me.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);