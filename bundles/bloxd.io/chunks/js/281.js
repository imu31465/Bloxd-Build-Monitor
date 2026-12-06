export const id = 281;
export const ids = [281];
export const modules = {
  39520: (ss, Cs, ts) => {
    ts.d(Cs, {
      settleGuestBackupConflict: () => qs
    });
    var ks = ts(1419),
      os = ts(2272),
      Es = ts(1544),
      Ps = ts(2196),
      Os = ts(12),
      zs = ts(2663),
      hs = ts(1438),
      ps = ts(1164),
      xs = ts(1350),
      Ds = ts(2682);
    async function qs() {
      try {
        await Ps.c;
        const Cs = await xs.userContextManager.getCurrentUserContext(),
          ts = ps.e.heldConflict();
        if (null === ts) return;
        if (!fs(Cs, ts)) return void Hs("hO", ts);
        let ks;
        try {
          ks = await (0, xs.postJsonWithMetricsCookiesAndJsonResponse)(`${hs.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: ts.backup.token,
            unread: ts.unread
          }, {
            retries: 2
          }, Cs.getMetricsCookies())
        } catch (ss) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ss), void Hs("hO", ts)
        }
        await async function(ss, Cs) {
          if ("reason" in Cs) {
            var ts;
            return "hasProgress" === Cs.reason && (null === (ts = ps.e.heldConflict()) || void 0 === ts ? void 0 : ts.pageAccountId) !== ss.pageAccountId ? void Hs("hO", ss) : (await ps.e.settle(), void Hs("hasProgress" === Cs.reason ? "Gx" : Cs.reason, ss))
          }
          if (!fs(await xs.userContextManager.getCurrentUserContext(), ss)) return void Hs("hO", ss);
          const {
            backup: ks
          } = ss;
          Hs("yielded", ss);
          const {
            gameAccountReleased: os
          } = Cs, Es = await (0, Ds.j)(ks, {
            leftKeepsGameAccount: !os,
            gameAccountReleased: os
          });
          if (Es !== ks.accountId) return void console.error(`The app's guest backup gave the device ${ks.accountId}, but it signed in as ${Es}`);
          (0, zs.f)(await xs.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(ts, ks)
      } catch (ss) {
        console.error("Failed to settle the app's guest backup's conflict:", ss)
      }
    }

    function fs(ss, Cs) {
      let {
        whamm: ts,
        type: Es
      } = ss;
      return ts === Cs.pageAccountId && null !== Es && (Es === ks.d.ANONYMOUS || (0, os.b)(Es)) && !(0, Os.d)(Os.c.get("gameState"))
    }

    function Hs(ss, Cs) {
      let {
        unread: ts,
        pageAccountId: ks,
        backup: os
      } = Cs;
      (0, Es.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ss,
        unread: ts ? "1" : "0",
        page: ks,
        backup: os.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);