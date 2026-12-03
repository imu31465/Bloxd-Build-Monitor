export const id = 282;
export const ids = [282];
export const modules = {
  39762: (UU, uU, FU) => {
    FU.d(uU, {
      settleGuestBackupConflict: () => KU
    });
    var tU = FU(1409),
      aU = FU(2325),
      gU = FU(1583),
      pU = FU(2264),
      nU = FU(22),
      NU = FU(2697),
      dU = FU(1437),
      AU = FU(884),
      oU = FU(1345),
      WU = FU(2718);
    async function KU() {
      try {
        await pU.b;
        const uU = await oU.userContextManager.getCurrentUserContext(),
          FU = AU.c.heldConflict();
        if (null === FU) return;
        if (!xU(uU, FU)) return void LU("ld", FU);
        let tU;
        try {
          tU = await (0, oU.postJsonWithMetricsCookiesAndJsonResponse)(`${dU.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: FU.backup.token,
            unread: FU.unread
          }, {
            retries: 2
          }, uU.getMetricsCookies())
        } catch (UU) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", UU), void LU("ld", FU)
        }
        await async function(UU, uU) {
          if ("reason" in uU) {
            var FU;
            return "hasProgress" === uU.reason && (null === (FU = AU.c.heldConflict()) || void 0 === FU ? void 0 : FU.pageAccountId) !== UU.pageAccountId ? void LU("ld", UU) : (await AU.c.settle(), void LU("hasProgress" === uU.reason ? "oo" : uU.reason, UU))
          }
          if (!xU(await oU.userContextManager.getCurrentUserContext(), UU)) return void LU("ld", UU);
          const {
            backup: tU
          } = UU;
          LU("yielded", UU);
          const {
            gameAccountReleased: aU
          } = uU, gU = await (0, WU.f)(tU, {
            leftKeepsGameAccount: !aU,
            gameAccountReleased: aU
          });
          if (gU !== tU.accountId) return void console.error(`The app's guest backup gave the device ${tU.accountId}, but it signed in as ${gU}`);
          (0, NU.i)(await oU.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(FU, tU)
      } catch (UU) {
        console.error("Failed to settle the app's guest backup's conflict:", UU)
      }
    }

    function xU(UU, uU) {
      let {
        whamm: FU,
        type: gU
      } = UU;
      return FU === uU.pageAccountId && null !== gU && (gU === tU.d.ANONYMOUS || (0, aU.e)(gU)) && !(0, nU.e)(nU.d.get("gameState"))
    }

    function LU(UU, uU) {
      let {
        unread: FU,
        pageAccountId: tU,
        backup: aU
      } = uU;
      (0, gU.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: UU,
        unread: FU ? "1" : "0",
        page: tU,
        backup: aU.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);