export const id = 293;
export const ids = [293];
export const modules = {
  40339: (ss, ws, Gs) => {
    Gs.d(ws, {
      settleGuestBackupConflict: () => xs
    });
    var us = Gs(1375),
      ns = Gs(2242),
      cs = Gs(1510),
      Es = Gs(2187),
      Ks = Gs(22),
      bs = Gs(2619),
      os = Gs(1396),
      Zs = Gs(1140),
      Us = Gs(1315),
      Ps = Gs(2633);
    async function xs() {
      try {
        await Es.b;
        const ws = await Us.userContextManager.getCurrentUserContext(),
          Gs = Zs.e.heldConflict();
        if (null === Gs) return;
        if (!qs(ws, Gs)) return void ks("held", Gs);
        let us;
        try {
          us = await (0, Us.postJsonWithMetricsCookiesAndJsonResponse)(`${os.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Gs.backup.token,
            unread: Gs.unread
          }, {
            retries: 2
          }, ws.getMetricsCookies())
        } catch (ss) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ss), void ks("held", Gs)
        }
        await async function(ss, ws) {
          if ("reason" in ws) {
            var Gs;
            return "hasProgress" === ws.reason && (null === (Gs = Zs.e.heldConflict()) || void 0 === Gs ? void 0 : Gs.pageAccountId) !== ss.pageAccountId ? void ks("held", ss) : (await Zs.e.settle(), void ks("hasProgress" === ws.reason ? "Uo" : ws.reason, ss))
          }
          if (!qs(await Us.userContextManager.getCurrentUserContext(), ss)) return void ks("held", ss);
          const {
            backup: us
          } = ss;
          ks("yielded", ss);
          const {
            gameAccountReleased: ns
          } = ws, cs = await (0, Ps.j)(us, {
            leftKeepsGameAccount: !ns,
            gameAccountReleased: ns
          });
          if (cs !== us.accountId) return void console.error(`The app's guest backup gave the device ${us.accountId}, but it signed in as ${cs}`);
          (0, bs.d)(await Us.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Gs, us)
      } catch (ss) {
        console.error("Failed to settle the app's guest backup's conflict:", ss)
      }
    }

    function qs(ss, ws) {
      let {
        whamm: Gs,
        type: cs
      } = ss;
      return Gs === ws.pageAccountId && null !== cs && (cs === us.b.ANONYMOUS || (0, ns.e)(cs)) && !(0, Ks.i)(Ks.e.get("gameState"))
    }

    function ks(ss, ws) {
      let {
        unread: Gs,
        pageAccountId: us,
        backup: ns
      } = ws;
      (0, cs.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ss,
        unread: Gs ? "1" : "0",
        page: us,
        backup: ns.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);