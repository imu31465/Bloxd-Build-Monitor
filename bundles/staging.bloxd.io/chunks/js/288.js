export const id = 288;
export const ids = [288];
export const modules = {
  40228: (rr, Wr, or) => {
    or.d(Wr, {
      settleGuestBackupConflict: () => Er
    });
    var mr = or(1323),
      xr = or(2245),
      Vr = or(1452),
      Zr = or(2206),
      dr = or(20),
      Rr = or(2599),
      gr = or(1343),
      Xr = or(1070),
      nr = or(1270),
      Sr = or(2621);
    async function Er() {
      try {
        await Zr.c;
        const Wr = await nr.userContextManager.getCurrentUserContext(),
          or = Xr.e.heldConflict();
        if (null === or) return;
        if (!Br(Wr, or)) return void Nr("held", or);
        let mr;
        try {
          mr = await (0, nr.postJsonWithMetricsCookiesAndJsonResponse)(`${gr.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: or.backup.token,
            unread: or.unread
          }, {
            retries: 2
          }, Wr.getMetricsCookies())
        } catch (rr) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", rr), void Nr("held", or)
        }
        await async function(rr, Wr) {
          if ("reason" in Wr) {
            var or;
            return "hasProgress" === Wr.reason && (null === (or = Xr.e.heldConflict()) || void 0 === or ? void 0 : or.pageAccountId) !== rr.pageAccountId ? void Nr("held", rr) : (await Xr.e.settle(), void Nr("hasProgress" === Wr.reason ? "pn" : Wr.reason, rr))
          }
          if (!Br(await nr.userContextManager.getCurrentUserContext(), rr)) return void Nr("held", rr);
          const {
            backup: mr
          } = rr;
          Nr("yielded", rr);
          const {
            gameAccountReleased: xr
          } = Wr, Vr = await (0, Sr.g)(mr, {
            leftKeepsGameAccount: !xr,
            gameAccountReleased: xr
          });
          if (Vr !== mr.accountId) return void console.error(`The app's guest backup gave the device ${mr.accountId}, but it signed in as ${Vr}`);
          (0, Rr.f)(await nr.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(or, mr)
      } catch (rr) {
        console.error("Failed to settle the app's guest backup's conflict:", rr)
      }
    }

    function Br(rr, Wr) {
      let {
        whamm: or,
        type: Vr
      } = rr;
      return or === Wr.pageAccountId && null !== Vr && (Vr === mr.c.ANONYMOUS || (0, xr.c)(Vr)) && !(0, dr.h)(dr.d.get("gameState"))
    }

    function Nr(rr, Wr) {
      let {
        unread: or,
        pageAccountId: mr,
        backup: xr
      } = Wr;
      (0, Vr.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: rr,
        unread: or ? "1" : "0",
        page: mr,
        backup: xr.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);