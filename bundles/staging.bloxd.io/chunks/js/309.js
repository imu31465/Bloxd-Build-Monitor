export const id = 309;
export const ids = [309];
export const modules = {
  41423: (YY, QY, bY) => {
    bY.d(QY, {
      settleGuestBackupConflict: () => CY
    });
    var lY = bY(1233),
      HY = bY(2472),
      vY = bY(1644),
      qY = bY(2418),
      BY = bY(16),
      VY = bY(2834),
      yY = bY(1521),
      pY = bY(1163),
      ZY = bY(1447),
      fY = bY(2850);
    async function CY() {
      try {
        await qY.d;
        const QY = await ZY.userContextManager.getCurrentUserContext(),
          bY = pY.e.heldConflict();
        if (null === bY) return;
        if (!oY(QY, bY)) return void FY("held", bY);
        let lY;
        try {
          lY = await (0, ZY.postJsonWithMetricsCookiesAndJsonResponse)(`${yY.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: bY.backup.token,
            unread: bY.unread
          }, {
            retries: 2
          }, QY.getMetricsCookies())
        } catch (YY) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", YY), void FY("held", bY)
        }
        await async function(YY, QY) {
          if ("reason" in QY) {
            var bY;
            return "hasProgress" === QY.reason && (null === (bY = pY.e.heldConflict()) || void 0 === bY ? void 0 : bY.pageAccountId) !== YY.pageAccountId ? void FY("held", YY) : (await pY.e.settle(), void FY("hasProgress" === QY.reason ? "kp" : QY.reason, YY))
          }
          if (!oY(await ZY.userContextManager.getCurrentUserContext(), YY)) return void FY("held", YY);
          const {
            backup: lY
          } = YY;
          FY("yielded", YY);
          const {
            gameAccountReleased: HY
          } = QY, vY = await (0, fY.g)(lY, {
            leftKeepsGameAccount: !HY,
            gameAccountReleased: HY
          });
          if (vY !== lY.accountId) return void console.error(`The app's guest backup gave the device ${lY.accountId}, but it signed in as ${vY}`);
          (0, VY.g)(await ZY.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(bY, lY)
      } catch (YY) {
        console.error("Failed to settle the app's guest backup's conflict:", YY)
      }
    }

    function oY(YY, QY) {
      let {
        whamm: bY,
        type: vY
      } = YY;
      return bY === QY.pageAccountId && null !== vY && (vY === lY.b.ANONYMOUS || (0, HY.e)(vY)) && !(0, BY.f)(BY.d.get("gameState"))
    }

    function FY(YY, QY) {
      let {
        unread: bY,
        pageAccountId: lY,
        backup: HY
      } = QY;
      (0, vY.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: YY,
        unread: bY ? "1" : "0",
        page: lY,
        backup: HY.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);