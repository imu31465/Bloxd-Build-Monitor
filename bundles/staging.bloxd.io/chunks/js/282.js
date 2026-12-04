export const id = 282;
export const ids = [282];
export const modules = {
  39596: (ss, ds, xs) => {
    xs.d(ds, {
      settleGuestBackupConflict: () => ws
    });
    var fs = xs(1412),
      Bs = xs(2284),
      Gs = xs(1538),
      Ys = xs(2218),
      Xs = xs(16),
      rs = xs(2675),
      Es = xs(1429),
      qs = xs(1168),
      Ns = xs(1339),
      Ks = xs(2693);
    async function ws() {
      try {
        await Ys.b;
        const ds = await Ns.userContextManager.getCurrentUserContext(),
          xs = qs.d.heldConflict();
        if (null === xs) return;
        if (!Ls(ds, xs)) return void Vs("er", xs);
        let fs;
        try {
          fs = await (0, Ns.postJsonWithMetricsCookiesAndJsonResponse)(`${Es.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: xs.backup.token,
            unread: xs.unread
          }, {
            retries: 2
          }, ds.getMetricsCookies())
        } catch (ss) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ss), void Vs("er", xs)
        }
        await async function(ss, ds) {
          if ("reason" in ds) {
            var xs;
            return "hasProgress" === ds.reason && (null === (xs = qs.d.heldConflict()) || void 0 === xs ? void 0 : xs.pageAccountId) !== ss.pageAccountId ? void Vs("er", ss) : (await qs.d.settle(), void Vs("hasProgress" === ds.reason ? "KE" : ds.reason, ss))
          }
          if (!Ls(await Ns.userContextManager.getCurrentUserContext(), ss)) return void Vs("er", ss);
          const {
            backup: fs
          } = ss;
          Vs("yielded", ss);
          const {
            gameAccountReleased: Bs
          } = ds, Gs = await (0, Ks.h)(fs, {
            leftKeepsGameAccount: !Bs,
            gameAccountReleased: Bs
          });
          if (Gs !== fs.accountId) return void console.error(`The app's guest backup gave the device ${fs.accountId}, but it signed in as ${Gs}`);
          (0, rs.g)(await Ns.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(xs, fs)
      } catch (ss) {
        console.error("Failed to settle the app's guest backup's conflict:", ss)
      }
    }

    function Ls(ss, ds) {
      let {
        whamm: xs,
        type: Gs
      } = ss;
      return xs === ds.pageAccountId && null !== Gs && (Gs === fs.c.ANONYMOUS || (0, Bs.e)(Gs)) && !(0, Xs.f)(Xs.c.get("gameState"))
    }

    function Vs(ss, ds) {
      let {
        unread: xs,
        pageAccountId: fs,
        backup: Bs
      } = ds;
      (0, Gs.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ss,
        unread: xs ? "1" : "0",
        page: fs,
        backup: Bs.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);