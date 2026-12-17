export const id = 329;
export const ids = [329];
export const modules = {
  41778: (OO, DO, MO) => {
    MO.d(DO, {
      settleGuestBackupConflict: () => zO
    });
    var TO = MO(1150),
      SO = MO(2528),
      HO = MO(1627),
      IO = MO(2468),
      uO = MO(13),
      kO = MO(2924),
      aO = MO(1501),
      QO = MO(1080),
      LO = MO(1415),
      gO = MO(2940);
    async function zO() {
      try {
        await IO.b;
        const DO = await LO.userContextManager.getCurrentUserContext(),
          MO = QO.d.heldConflict();
        if (null === MO) return;
        if (!EO(DO, MO)) return void PO("held", MO);
        let TO;
        try {
          TO = await (0, LO.postJsonWithMetricsCookiesAndJsonResponse)(`${aO.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: MO.backup.token,
            unread: MO.unread
          }, {
            retries: 2
          }, DO.getMetricsCookies())
        } catch (OO) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", OO), void PO("held", MO)
        }
        await async function(OO, DO) {
          if ("reason" in DO) {
            var MO;
            return "hasProgress" === DO.reason && (null === (MO = QO.d.heldConflict()) || void 0 === MO ? void 0 : MO.pageAccountId) !== OO.pageAccountId ? void PO("held", OO) : (await QO.d.settle(), void PO("hasProgress" === DO.reason ? "LL" : DO.reason, OO))
          }
          if (!EO(await LO.userContextManager.getCurrentUserContext(), OO)) return void PO("held", OO);
          const {
            backup: TO
          } = OO;
          PO("yielded", OO);
          const {
            gameAccountReleased: SO
          } = DO, HO = await (0, gO.f)(TO, {
            leftKeepsGameAccount: !SO,
            gameAccountReleased: SO
          });
          if (HO !== TO.accountId) return void console.error(`The app's guest backup gave the device ${TO.accountId}, but it signed in as ${HO}`);
          (0, kO.h)(await LO.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(MO, TO)
      } catch (OO) {
        console.error("Failed to settle the app's guest backup's conflict:", OO)
      }
    }

    function EO(OO, DO) {
      let {
        whamm: MO,
        type: HO
      } = OO;
      return MO === DO.pageAccountId && null !== HO && (HO === TO.c.ANONYMOUS || (0, SO.e)(HO)) && !(0, uO.g)(uO.e.get("gameState"))
    }

    function PO(OO, DO) {
      let {
        unread: MO,
        pageAccountId: TO,
        backup: SO
      } = DO;
      (0, HO.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: OO,
        unread: MO ? "1" : "0",
        page: TO,
        backup: SO.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);