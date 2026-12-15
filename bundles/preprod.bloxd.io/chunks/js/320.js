export const id = 320;
export const ids = [320];
export const modules = {
  41824: (DD, JD, FD) => {
    FD.d(JD, {
      settleGuestBackupConflict: () => eD
    });
    var kD = FD(1158),
      sD = FD(2649),
      UD = FD(1585),
      xD = FD(2273),
      dD = FD(18),
      uD = FD(2994),
      pD = FD(1455),
      zD = FD(1092),
      jD = FD(1393),
      tD = FD(3007);
    async function eD() {
      try {
        await xD.d;
        const JD = await jD.userContextManager.getCurrentUserContext(),
          FD = zD.e.heldConflict();
        if (null === FD) return;
        if (!yD(JD, FD)) return void hD("held", FD);
        let kD;
        try {
          kD = await (0, jD.postJsonWithMetricsCookiesAndJsonResponse)(`${pD.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: FD.backup.token,
            unread: FD.unread
          }, {
            retries: 2
          }, JD.getMetricsCookies())
        } catch (DD) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", DD), void hD("held", FD)
        }
        await async function(DD, JD) {
          if ("reason" in JD) {
            var FD;
            return "hasProgress" === JD.reason && (null === (FD = zD.e.heldConflict()) || void 0 === FD ? void 0 : FD.pageAccountId) !== DD.pageAccountId ? void hD("held", DD) : (await zD.e.settle(), void hD("hasProgress" === JD.reason ? "ej" : JD.reason, DD))
          }
          if (!yD(await jD.userContextManager.getCurrentUserContext(), DD)) return void hD("held", DD);
          const {
            backup: kD
          } = DD;
          hD("yielded", DD);
          const {
            gameAccountReleased: sD
          } = JD, UD = await (0, tD.g)(kD, {
            leftKeepsGameAccount: !sD,
            gameAccountReleased: sD
          });
          if (UD !== kD.accountId) return void console.error(`The app's guest backup gave the device ${kD.accountId}, but it signed in as ${UD}`);
          (0, uD.g)(await jD.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(FD, kD)
      } catch (DD) {
        console.error("Failed to settle the app's guest backup's conflict:", DD)
      }
    }

    function yD(DD, JD) {
      let {
        whamm: FD,
        type: UD
      } = DD;
      return FD === JD.pageAccountId && null !== UD && (UD === kD.b.ANONYMOUS || (0, sD.c)(UD)) && !(0, dD.i)(dD.e.get("gameState"))
    }

    function hD(DD, JD) {
      let {
        unread: FD,
        pageAccountId: kD,
        backup: sD
      } = JD;
      (0, UD.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: DD,
        unread: FD ? "1" : "0",
        page: kD,
        backup: sD.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);