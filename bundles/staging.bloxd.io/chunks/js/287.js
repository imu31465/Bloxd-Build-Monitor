export const id = 287;
export const ids = [287];
export const modules = {
  40140: (PP, JP, RP) => {
    RP.d(JP, {
      settleGuestBackupConflict: () => vP
    });
    var AP = RP(1426),
      fP = RP(2323),
      sP = RP(1556),
      SP = RP(2274),
      GP = RP(16),
      lP = RP(2726),
      wP = RP(1453),
      IP = RP(1199),
      gP = RP(1364),
      jP = RP(2743);
    async function vP() {
      try {
        await SP.b;
        const JP = await gP.userContextManager.getCurrentUserContext(),
          RP = IP.c.heldConflict();
        if (null === RP) return;
        if (!yP(JP, RP)) return void zP("held", RP);
        let AP;
        try {
          AP = await (0, gP.postJsonWithMetricsCookiesAndJsonResponse)(`${wP.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: RP.backup.token,
            unread: RP.unread
          }, {
            retries: 2
          }, JP.getMetricsCookies())
        } catch (PP) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", PP), void zP("held", RP)
        }
        await async function(PP, JP) {
          if ("reason" in JP) {
            var RP;
            return "hasProgress" === JP.reason && (null === (RP = IP.c.heldConflict()) || void 0 === RP ? void 0 : RP.pageAccountId) !== PP.pageAccountId ? void zP("held", PP) : (await IP.c.settle(), void zP("hasProgress" === JP.reason ? "jg" : JP.reason, PP))
          }
          if (!yP(await gP.userContextManager.getCurrentUserContext(), PP)) return void zP("held", PP);
          const {
            backup: AP
          } = PP;
          zP("yielded", PP);
          const {
            gameAccountReleased: fP
          } = JP, sP = await (0, jP.j)(AP, {
            leftKeepsGameAccount: !fP,
            gameAccountReleased: fP
          });
          if (sP !== AP.accountId) return void console.error(`The app's guest backup gave the device ${AP.accountId}, but it signed in as ${sP}`);
          (0, lP.e)(await gP.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(RP, AP)
      } catch (PP) {
        console.error("Failed to settle the app's guest backup's conflict:", PP)
      }
    }

    function yP(PP, JP) {
      let {
        whamm: RP,
        type: sP
      } = PP;
      return RP === JP.pageAccountId && null !== sP && (sP === AP.d.ANONYMOUS || (0, fP.e)(sP)) && !(0, GP.i)(GP.e.get("gameState"))
    }

    function zP(PP, JP) {
      let {
        unread: RP,
        pageAccountId: AP,
        backup: fP
      } = JP;
      (0, sP.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: PP,
        unread: RP ? "1" : "0",
        page: AP,
        backup: fP.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);