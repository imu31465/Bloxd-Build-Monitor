export const id = 281;
export const ids = [281];
export const modules = {
  39395: (ss, Ms, qs) => {
    qs.d(Ms, {
      settleGuestBackupConflict: () => os
    });
    var Ps = qs(1459),
      as = qs(2308),
      Ys = qs(1578),
      bs = qs(2236),
      gs = qs(25),
      vs = qs(2647),
      Fs = qs(1480),
      zs = qs(1186),
      Xs = qs(1377),
      ds = qs(2666);
    async function os() {
      try {
        await bs.b;
        const Ms = await Xs.userContextManager.getCurrentUserContext(),
          qs = zs.d.heldConflict();
        if (null === qs) return;
        if (!Bs(Ms, qs)) return void Os("fb", qs);
        let Ps;
        try {
          Ps = await (0, Xs.postJsonWithMetricsCookiesAndJsonResponse)(`${Fs.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: qs.backup.token,
            unread: qs.unread
          }, {
            retries: 2
          }, Ms.getMetricsCookies())
        } catch (ss) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ss), void Os("fb", qs)
        }
        await async function(ss, Ms) {
          if ("reason" in Ms) {
            var qs;
            return "hasProgress" === Ms.reason && (null === (qs = zs.d.heldConflict()) || void 0 === qs ? void 0 : qs.pageAccountId) !== ss.pageAccountId ? void Os("fb", ss) : (await zs.d.settle(), void Os("hasProgress" === Ms.reason ? "uz" : Ms.reason, ss))
          }
          if (!Bs(await Xs.userContextManager.getCurrentUserContext(), ss)) return void Os("fb", ss);
          const {
            backup: Ps
          } = ss;
          Os("yielded", ss);
          const {
            gameAccountReleased: as
          } = Ms, Ys = await (0, ds.h)(Ps, {
            leftKeepsGameAccount: !as,
            gameAccountReleased: as
          });
          if (Ys !== Ps.accountId) return void console.error(`The app's guest backup gave the device ${Ps.accountId}, but it signed in as ${Ys}`);
          (0, vs.f)(await Xs.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(qs, Ps)
      } catch (ss) {
        console.error("Failed to settle the app's guest backup's conflict:", ss)
      }
    }

    function Bs(ss, Ms) {
      let {
        whamm: qs,
        type: Ys
      } = ss;
      return qs === Ms.pageAccountId && null !== Ys && (Ys === Ps.b.ANONYMOUS || (0, as.e)(Ys)) && !(0, gs.g)(gs.d.get("gameState"))
    }

    function Os(ss, Ms) {
      let {
        unread: qs,
        pageAccountId: Ps,
        backup: as
      } = Ms;
      (0, Ys.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ss,
        unread: qs ? "1" : "0",
        page: Ps,
        backup: as.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);