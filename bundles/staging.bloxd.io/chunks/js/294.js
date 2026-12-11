export const id = 294;
export const ids = [294];
export const modules = {
  40424: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      settleGuestBackupConflict: () => Px
    });
    var Kx = Hx(1382),
      rx = Hx(2367),
      vx = Hx(1524),
      Bx = Hx(2300),
      ox = Hx(25),
      fx = Hx(2736),
      cx = Hx(1404),
      Tx = Hx(1102),
      px = Hx(1331),
      hx = Hx(2747);
    async function Px() {
      try {
        await Bx.c;
        const Ex = await px.userContextManager.getCurrentUserContext(),
          Hx = Tx.c.heldConflict();
        if (null === Hx) return;
        if (!Zx(Ex, Hx)) return void jx("held", Hx);
        let Kx;
        try {
          Kx = await (0, px.postJsonWithMetricsCookiesAndJsonResponse)(`${cx.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Hx.backup.token,
            unread: Hx.unread
          }, {
            retries: 2
          }, Ex.getMetricsCookies())
        } catch (xx) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", xx), void jx("held", Hx)
        }
        await async function(xx, Ex) {
          if ("reason" in Ex) {
            var Hx;
            return "hasProgress" === Ex.reason && (null === (Hx = Tx.c.heldConflict()) || void 0 === Hx ? void 0 : Hx.pageAccountId) !== xx.pageAccountId ? void jx("held", xx) : (await Tx.c.settle(), void jx("hasProgress" === Ex.reason ? "Ap" : Ex.reason, xx))
          }
          if (!Zx(await px.userContextManager.getCurrentUserContext(), xx)) return void jx("held", xx);
          const {
            backup: Kx
          } = xx;
          jx("yielded", xx);
          const {
            gameAccountReleased: rx
          } = Ex, vx = await (0, hx.g)(Kx, {
            leftKeepsGameAccount: !rx,
            gameAccountReleased: rx
          });
          if (vx !== Kx.accountId) return void console.error(`The app's guest backup gave the device ${Kx.accountId}, but it signed in as ${vx}`);
          (0, fx.e)(await px.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Hx, Kx)
      } catch (xx) {
        console.error("Failed to settle the app's guest backup's conflict:", xx)
      }
    }

    function Zx(xx, Ex) {
      let {
        whamm: Hx,
        type: vx
      } = xx;
      return Hx === Ex.pageAccountId && null !== vx && (vx === Kx.d.ANONYMOUS || (0, rx.d)(vx)) && !(0, ox.g)(ox.d.get("gameState"))
    }

    function jx(xx, Ex) {
      let {
        unread: Hx,
        pageAccountId: Kx,
        backup: rx
      } = Ex;
      (0, vx.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: xx,
        unread: Hx ? "1" : "0",
        page: Kx,
        backup: rx.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);