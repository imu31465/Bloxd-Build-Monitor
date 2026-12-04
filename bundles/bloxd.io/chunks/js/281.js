export const id = 281;
export const ids = [281];
export const modules = {
  39461: (FF, cF, IF) => {
    IF.d(cF, {
      settleGuestBackupConflict: () => QF
    });
    var KF = IF(1384),
      sF = IF(2213),
      AF = IF(1516),
      uF = IF(2132),
      iF = IF(26),
      bF = IF(2588),
      oF = IF(1400),
      rF = IF(1177),
      GF = IF(1322),
      kF = IF(2603);
    async function QF() {
      try {
        await uF.c;
        const cF = await GF.userContextManager.getCurrentUserContext(),
          IF = rF.d.heldConflict();
        if (null === IF) return;
        if (!YF(cF, IF)) return void zF("nu", IF);
        let KF;
        try {
          KF = await (0, GF.postJsonWithMetricsCookiesAndJsonResponse)(`${oF.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: IF.backup.token,
            unread: IF.unread
          }, {
            retries: 2
          }, cF.getMetricsCookies())
        } catch (FF) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", FF), void zF("nu", IF)
        }
        await async function(FF, cF) {
          if ("reason" in cF) {
            var IF;
            return "hasProgress" === cF.reason && (null === (IF = rF.d.heldConflict()) || void 0 === IF ? void 0 : IF.pageAccountId) !== FF.pageAccountId ? void zF("nu", FF) : (await rF.d.settle(), void zF("hasProgress" === cF.reason ? "SG" : cF.reason, FF))
          }
          if (!YF(await GF.userContextManager.getCurrentUserContext(), FF)) return void zF("nu", FF);
          const {
            backup: KF
          } = FF;
          zF("yielded", FF);
          const {
            gameAccountReleased: sF
          } = cF, AF = await (0, kF.h)(KF, {
            leftKeepsGameAccount: !sF,
            gameAccountReleased: sF
          });
          if (AF !== KF.accountId) return void console.error(`The app's guest backup gave the device ${KF.accountId}, but it signed in as ${AF}`);
          (0, bF.e)(await GF.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(IF, KF)
      } catch (FF) {
        console.error("Failed to settle the app's guest backup's conflict:", FF)
      }
    }

    function YF(FF, cF) {
      let {
        whamm: IF,
        type: AF
      } = FF;
      return IF === cF.pageAccountId && null !== AF && (AF === KF.d.ANONYMOUS || (0, sF.e)(AF)) && !(0, iF.d)(iF.c.get("gameState"))
    }

    function zF(FF, cF) {
      let {
        unread: IF,
        pageAccountId: KF,
        backup: sF
      } = cF;
      (0, AF.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: FF,
        unread: IF ? "1" : "0",
        page: KF,
        backup: sF.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);