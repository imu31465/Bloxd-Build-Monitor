export const id = 326;
export const ids = [326];
export const modules = {
  41723: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      settleGuestBackupConflict: () => Qw
    });
    var Fw = Uw(1209),
      Dw = Uw(2560),
      uw = Uw(1647),
      jw = Uw(2497),
      pw = Uw(18),
      ow = Uw(2972),
      Lw = Uw(1538),
      Kw = Uw(1148),
      tw = Uw(1462),
      ew = Uw(2988);
    async function Qw() {
      try {
        await jw.e;
        const Pw = await tw.userContextManager.getCurrentUserContext(),
          Uw = Kw.e.heldConflict();
        if (null === Uw) return;
        if (!hw(Pw, Uw)) return void Ew("held", Uw);
        let Fw;
        try {
          Fw = await (0, tw.postJsonWithMetricsCookiesAndJsonResponse)(`${Lw.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Uw.backup.token,
            unread: Uw.unread
          }, {
            retries: 2
          }, Pw.getMetricsCookies())
        } catch (ww) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ww), void Ew("held", Uw)
        }
        await async function(ww, Pw) {
          if ("reason" in Pw) {
            var Uw;
            return "hasProgress" === Pw.reason && (null === (Uw = Kw.e.heldConflict()) || void 0 === Uw ? void 0 : Uw.pageAccountId) !== ww.pageAccountId ? void Ew("held", ww) : (await Kw.e.settle(), void Ew("hasProgress" === Pw.reason ? "Qt" : Pw.reason, ww))
          }
          if (!hw(await tw.userContextManager.getCurrentUserContext(), ww)) return void Ew("held", ww);
          const {
            backup: Fw
          } = ww;
          Ew("yielded", ww);
          const {
            gameAccountReleased: Dw
          } = Pw, uw = await (0, ew.h)(Fw, {
            leftKeepsGameAccount: !Dw,
            gameAccountReleased: Dw
          });
          if (uw !== Fw.accountId) return void console.error(`The app's guest backup gave the device ${Fw.accountId}, but it signed in as ${uw}`);
          (0, ow.f)(await tw.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Uw, Fw)
      } catch (ww) {
        console.error("Failed to settle the app's guest backup's conflict:", ww)
      }
    }

    function hw(ww, Pw) {
      let {
        whamm: Uw,
        type: uw
      } = ww;
      return Uw === Pw.pageAccountId && null !== uw && (uw === Fw.d.ANONYMOUS || (0, Dw.b)(uw)) && !(0, pw.g)(pw.d.get("gameState"))
    }

    function Ew(ww, Pw) {
      let {
        unread: Uw,
        pageAccountId: Fw,
        backup: Dw
      } = Pw;
      (0, uw.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ww,
        unread: Uw ? "1" : "0",
        page: Fw,
        backup: Dw.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);