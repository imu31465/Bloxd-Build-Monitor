export const id = 329;
export const ids = [329];
export const modules = {
  41746: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      settleGuestBackupConflict: () => Le
    });
    var Me = Ne(1199),
      qe = Ne(2576),
      ye = Ne(1670),
      Ye = Ne(2522),
      te = Ne(23),
      le = Ne(3022),
      se = Ne(1541),
      Qe = Ne(1128),
      xe = Ne(1464),
      Re = Ne(3028);
    async function Le() {
      try {
        await Ye.d;
        const Pe = await xe.userContextManager.getCurrentUserContext(),
          Ne = Qe.b.heldConflict();
        if (null === Ne) return;
        if (!me(Pe, Ne)) return void he("held", Ne);
        let Me;
        try {
          Me = await (0, xe.postJsonWithMetricsCookiesAndJsonResponse)(`${se.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Ne.backup.token,
            unread: Ne.unread
          }, {
            retries: 2
          }, Pe.getMetricsCookies())
        } catch (ee) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ee), void he("held", Ne)
        }
        await async function(ee, Pe) {
          if ("reason" in Pe) {
            var Ne;
            return "hasProgress" === Pe.reason && (null === (Ne = Qe.b.heldConflict()) || void 0 === Ne ? void 0 : Ne.pageAccountId) !== ee.pageAccountId ? void he("held", ee) : (await Qe.b.settle(), void he("hasProgress" === Pe.reason ? "Ax" : Pe.reason, ee))
          }
          if (!me(await xe.userContextManager.getCurrentUserContext(), ee)) return void he("held", ee);
          const {
            backup: Me
          } = ee;
          he("yielded", ee);
          const {
            gameAccountReleased: qe
          } = Pe, ye = await (0, Re.i)(Me, {
            leftKeepsGameAccount: !qe,
            gameAccountReleased: qe
          });
          if (ye !== Me.accountId) return void console.error(`The app's guest backup gave the device ${Me.accountId}, but it signed in as ${ye}`);
          (0, le.e)(await xe.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Ne, Me)
      } catch (ee) {
        console.error("Failed to settle the app's guest backup's conflict:", ee)
      }
    }

    function me(ee, Pe) {
      let {
        whamm: Ne,
        type: ye
      } = ee;
      return Ne === Pe.pageAccountId && null !== ye && (ye === Me.d.ANONYMOUS || (0, qe.b)(ye)) && !(0, te.h)(te.d.get("gameState"))
    }

    function he(ee, Pe) {
      let {
        unread: Ne,
        pageAccountId: Me,
        backup: qe
      } = Pe;
      (0, ye.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ee,
        unread: Ne ? "1" : "0",
        page: Me,
        backup: qe.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);