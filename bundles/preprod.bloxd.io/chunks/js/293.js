export const id = 293;
export const ids = [293];
export const modules = {
  40476: (tt, pt, ht) => {
    ht.d(pt, {
      settleGuestBackupConflict: () => Ot
    });
    var Lt = ht(1410),
      Rt = ht(2311),
      At = ht(1532),
      bt = ht(2266),
      Ut = ht(22),
      Gt = ht(2646),
      et = ht(1429),
      kt = ht(1159),
      mt = ht(1348),
      Tt = ht(2667);
    async function Ot() {
      try {
        await bt.d;
        const pt = await mt.userContextManager.getCurrentUserContext(),
          ht = kt.e.heldConflict();
        if (null === ht) return;
        if (!rt(pt, ht)) return void ft("held", ht);
        let Lt;
        try {
          Lt = await (0, mt.postJsonWithMetricsCookiesAndJsonResponse)(`${et.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: ht.backup.token,
            unread: ht.unread
          }, {
            retries: 2
          }, pt.getMetricsCookies())
        } catch (tt) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", tt), void ft("held", ht)
        }
        await async function(tt, pt) {
          if ("reason" in pt) {
            var ht;
            return "hasProgress" === pt.reason && (null === (ht = kt.e.heldConflict()) || void 0 === ht ? void 0 : ht.pageAccountId) !== tt.pageAccountId ? void ft("held", tt) : (await kt.e.settle(), void ft("hasProgress" === pt.reason ? "km" : pt.reason, tt))
          }
          if (!rt(await mt.userContextManager.getCurrentUserContext(), tt)) return void ft("held", tt);
          const {
            backup: Lt
          } = tt;
          ft("yielded", tt);
          const {
            gameAccountReleased: Rt
          } = pt, At = await (0, Tt.l)(Lt, {
            leftKeepsGameAccount: !Rt,
            gameAccountReleased: Rt
          });
          if (At !== Lt.accountId) return void console.error(`The app's guest backup gave the device ${Lt.accountId}, but it signed in as ${At}`);
          (0, Gt.f)(await mt.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(ht, Lt)
      } catch (tt) {
        console.error("Failed to settle the app's guest backup's conflict:", tt)
      }
    }

    function rt(tt, pt) {
      let {
        whamm: ht,
        type: At
      } = tt;
      return ht === pt.pageAccountId && null !== At && (At === Lt.d.ANONYMOUS || (0, Rt.d)(At)) && !(0, Ut.d)(Ut.b.get("gameState"))
    }

    function ft(tt, pt) {
      let {
        unread: ht,
        pageAccountId: Lt,
        backup: Rt
      } = pt;
      (0, At.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: tt,
        unread: ht ? "1" : "0",
        page: Lt,
        backup: Rt.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);