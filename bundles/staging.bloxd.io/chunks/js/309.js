export const id = 309;
export const ids = [309];
export const modules = {
  41219: (pp, op, gp) => {
    gp.d(op, {
      settleGuestBackupConflict: () => jp
    });
    var Zp = gp(1235),
      Tp = gp(2527),
      zp = gp(1682),
      Op = gp(2474),
      Dp = gp(18),
      ap = gp(2924),
      Bp = gp(1531),
      Ip = gp(1178),
      lp = gp(1446),
      bp = gp(2948);
    async function jp() {
      try {
        await Op.e;
        const op = await lp.userContextManager.getCurrentUserContext(),
          gp = Ip.e.heldConflict();
        if (null === gp) return;
        if (!qp(op, gp)) return void Cp("held", gp);
        let Zp;
        try {
          Zp = await (0, lp.postJsonWithMetricsCookiesAndJsonResponse)(`${Bp.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: gp.backup.token,
            unread: gp.unread
          }, {
            retries: 2
          }, op.getMetricsCookies())
        } catch (pp) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", pp), void Cp("held", gp)
        }
        await async function(pp, op) {
          if ("reason" in op) {
            var gp;
            return "hasProgress" === op.reason && (null === (gp = Ip.e.heldConflict()) || void 0 === gp ? void 0 : gp.pageAccountId) !== pp.pageAccountId ? void Cp("held", pp) : (await Ip.e.settle(), void Cp("hasProgress" === op.reason ? "Ol" : op.reason, pp))
          }
          if (!qp(await lp.userContextManager.getCurrentUserContext(), pp)) return void Cp("held", pp);
          const {
            backup: Zp
          } = pp;
          Cp("yielded", pp);
          const {
            gameAccountReleased: Tp
          } = op, zp = await (0, bp.i)(Zp, {
            leftKeepsGameAccount: !Tp,
            gameAccountReleased: Tp
          });
          if (zp !== Zp.accountId) return void console.error(`The app's guest backup gave the device ${Zp.accountId}, but it signed in as ${zp}`);
          (0, ap.e)(await lp.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(gp, Zp)
      } catch (pp) {
        console.error("Failed to settle the app's guest backup's conflict:", pp)
      }
    }

    function qp(pp, op) {
      let {
        whamm: gp,
        type: zp
      } = pp;
      return gp === op.pageAccountId && null !== zp && (zp === Zp.d.ANONYMOUS || (0, Tp.b)(zp)) && !(0, Dp.f)(Dp.b.get("gameState"))
    }

    function Cp(pp, op) {
      let {
        unread: gp,
        pageAccountId: Zp,
        backup: Tp
      } = op;
      (0, zp.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: pp,
        unread: gp ? "1" : "0",
        page: Zp,
        backup: Tp.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);