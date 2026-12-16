export const id = 326;
export const ids = [326];
export const modules = {
  42173: (II, JI, iI) => {
    iI.d(JI, {
      settleGuestBackupConflict: () => eI
    });
    var pI = iI(1222),
      rI = iI(2603),
      mI = iI(1696),
      EI = iI(2542),
      gI = iI(12),
      wI = iI(3e3),
      MI = iI(1574),
      uI = iI(1161),
      xI = iI(1488),
      kI = iI(3019);
    async function eI() {
      try {
        await EI.b;
        const JI = await xI.userContextManager.getCurrentUserContext(),
          iI = uI.e.heldConflict();
        if (null === iI) return;
        if (!PI(JI, iI)) return void DI("held", iI);
        let pI;
        try {
          pI = await (0, xI.postJsonWithMetricsCookiesAndJsonResponse)(`${MI.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: iI.backup.token,
            unread: iI.unread
          }, {
            retries: 2
          }, JI.getMetricsCookies())
        } catch (II) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", II), void DI("held", iI)
        }
        await async function(II, JI) {
          if ("reason" in JI) {
            var iI;
            return "hasProgress" === JI.reason && (null === (iI = uI.e.heldConflict()) || void 0 === iI ? void 0 : iI.pageAccountId) !== II.pageAccountId ? void DI("held", II) : (await uI.e.settle(), void DI("hasProgress" === JI.reason ? "Px" : JI.reason, II))
          }
          if (!PI(await xI.userContextManager.getCurrentUserContext(), II)) return void DI("held", II);
          const {
            backup: pI
          } = II;
          DI("yielded", II);
          const {
            gameAccountReleased: rI
          } = JI, mI = await (0, kI.h)(pI, {
            leftKeepsGameAccount: !rI,
            gameAccountReleased: rI
          });
          if (mI !== pI.accountId) return void console.error(`The app's guest backup gave the device ${pI.accountId}, but it signed in as ${mI}`);
          (0, wI.f)(await xI.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(iI, pI)
      } catch (II) {
        console.error("Failed to settle the app's guest backup's conflict:", II)
      }
    }

    function PI(II, JI) {
      let {
        whamm: iI,
        type: mI
      } = II;
      return iI === JI.pageAccountId && null !== mI && (mI === pI.c.ANONYMOUS || (0, rI.d)(mI)) && !(0, gI.e)(gI.d.get("gameState"))
    }

    function DI(II, JI) {
      let {
        unread: iI,
        pageAccountId: pI,
        backup: rI
      } = JI;
      (0, mI.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: II,
        unread: iI ? "1" : "0",
        page: pI,
        backup: rI.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);