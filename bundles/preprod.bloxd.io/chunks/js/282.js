export const id = 282;
export const ids = [282];
export const modules = {
  39564: (II, RI, sI) => {
    sI.d(RI, {
      settleGuestBackupConflict: () => zI
    });
    var WI = sI(1458),
      QI = sI(2376),
      TI = sI(1611),
      eI = sI(2313),
      gI = sI(30),
      MI = sI(2730),
      OI = sI(1475),
      lI = sI(921),
      AI = sI(1394),
      cI = sI(2751);
    async function zI() {
      try {
        await eI.b;
        const RI = await AI.userContextManager.getCurrentUserContext(),
          sI = lI.e.heldConflict();
        if (null === sI) return;
        if (!JI(RI, sI)) return void qI("GO", sI);
        let WI;
        try {
          WI = await (0, AI.postJsonWithMetricsCookiesAndJsonResponse)(`${OI.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: sI.backup.token,
            unread: sI.unread
          }, {
            retries: 2
          }, RI.getMetricsCookies())
        } catch (II) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", II), void qI("GO", sI)
        }
        await async function(II, RI) {
          if ("reason" in RI) {
            var sI;
            return "hasProgress" === RI.reason && (null === (sI = lI.e.heldConflict()) || void 0 === sI ? void 0 : sI.pageAccountId) !== II.pageAccountId ? void qI("GO", II) : (await lI.e.settle(), void qI("hasProgress" === RI.reason ? "gA" : RI.reason, II))
          }
          if (!JI(await AI.userContextManager.getCurrentUserContext(), II)) return void qI("GO", II);
          const {
            backup: WI
          } = II;
          qI("yielded", II);
          const {
            gameAccountReleased: QI
          } = RI, TI = await (0, cI.g)(WI, {
            leftKeepsGameAccount: !QI,
            gameAccountReleased: QI
          });
          if (TI !== WI.accountId) return void console.error(`The app's guest backup gave the device ${WI.accountId}, but it signed in as ${TI}`);
          (0, MI.d)(await AI.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(sI, WI)
      } catch (II) {
        console.error("Failed to settle the app's guest backup's conflict:", II)
      }
    }

    function JI(II, RI) {
      let {
        whamm: sI,
        type: TI
      } = II;
      return sI === RI.pageAccountId && null !== TI && (TI === WI.c.ANONYMOUS || (0, QI.d)(TI)) && !(0, gI.d)(gI.b.get("gameState"))
    }

    function qI(II, RI) {
      let {
        unread: sI,
        pageAccountId: WI,
        backup: QI
      } = RI;
      (0, TI.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: II,
        unread: sI ? "1" : "0",
        page: WI,
        backup: QI.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);