export const id = 329;
export const ids = [329];
export const modules = {
  42174: (UU, jU, eU) => {
    eU.d(jU, {
      settleGuestBackupConflict: () => lU
    });
    var nU = eU(1215),
      FU = eU(2613),
      OU = eU(1686),
      pU = eU(2564),
      KU = eU(15),
      TU = eU(3050),
      wU = eU(1538),
      qU = eU(1154),
      uU = eU(1475),
      AU = eU(3061);
    async function lU() {
      try {
        await pU.d;
        const jU = await uU.userContextManager.getCurrentUserContext(),
          eU = qU.d.heldConflict();
        if (null === eU) return;
        if (!JU(jU, eU)) return void WU("held", eU);
        let nU;
        try {
          nU = await (0, uU.postJsonWithMetricsCookiesAndJsonResponse)(`${wU.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: eU.backup.token,
            unread: eU.unread
          }, {
            retries: 2
          }, jU.getMetricsCookies())
        } catch (UU) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", UU), void WU("held", eU)
        }
        await async function(UU, jU) {
          if ("reason" in jU) {
            var eU;
            return "hasProgress" === jU.reason && (null === (eU = qU.d.heldConflict()) || void 0 === eU ? void 0 : eU.pageAccountId) !== UU.pageAccountId ? void WU("held", UU) : (await qU.d.settle(), void WU("hasProgress" === jU.reason ? "Wu" : jU.reason, UU))
          }
          if (!JU(await uU.userContextManager.getCurrentUserContext(), UU)) return void WU("held", UU);
          const {
            backup: nU
          } = UU;
          WU("yielded", UU);
          const {
            gameAccountReleased: FU
          } = jU, OU = await (0, AU.i)(nU, {
            leftKeepsGameAccount: !FU,
            gameAccountReleased: FU
          });
          if (OU !== nU.accountId) return void console.error(`The app's guest backup gave the device ${nU.accountId}, but it signed in as ${OU}`);
          (0, TU.f)(await uU.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(eU, nU)
      } catch (UU) {
        console.error("Failed to settle the app's guest backup's conflict:", UU)
      }
    }

    function JU(UU, jU) {
      let {
        whamm: eU,
        type: OU
      } = UU;
      return eU === jU.pageAccountId && null !== OU && (OU === nU.d.ANONYMOUS || (0, FU.d)(OU)) && !(0, KU.h)(KU.e.get("gameState"))
    }

    function WU(UU, jU) {
      let {
        unread: eU,
        pageAccountId: nU,
        backup: FU
      } = jU;
      (0, OU.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: UU,
        unread: eU ? "1" : "0",
        page: nU,
        backup: FU.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);