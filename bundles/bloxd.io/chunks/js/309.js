export const id = 309;
export const ids = [309];
export const modules = {
  41107: (OO, yO, EO) => {
    EO.d(yO, {
      settleGuestBackupConflict: () => tO
    });
    var kO = EO(1118),
      LO = EO(2357),
      zO = EO(1484),
      nO = EO(2300),
      dO = EO(21),
      BO = EO(2743),
      HO = EO(1363),
      QO = EO(1042),
      hO = EO(1286),
      VO = EO(2753);
    async function tO() {
      try {
        await nO.c;
        const yO = await hO.userContextManager.getCurrentUserContext(),
          EO = QO.c.heldConflict();
        if (null === EO) return;
        if (!gO(yO, EO)) return void wO("held", EO);
        let kO;
        try {
          kO = await (0, hO.postJsonWithMetricsCookiesAndJsonResponse)(`${HO.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: EO.backup.token,
            unread: EO.unread
          }, {
            retries: 2
          }, yO.getMetricsCookies())
        } catch (OO) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", OO), void wO("held", EO)
        }
        await async function(OO, yO) {
          if ("reason" in yO) {
            var EO;
            return "hasProgress" === yO.reason && (null === (EO = QO.c.heldConflict()) || void 0 === EO ? void 0 : EO.pageAccountId) !== OO.pageAccountId ? void wO("held", OO) : (await QO.c.settle(), void wO("hasProgress" === yO.reason ? "hh" : yO.reason, OO))
          }
          if (!gO(await hO.userContextManager.getCurrentUserContext(), OO)) return void wO("held", OO);
          const {
            backup: kO
          } = OO;
          wO("yielded", OO);
          const {
            gameAccountReleased: LO
          } = yO, zO = await (0, VO.h)(kO, {
            leftKeepsGameAccount: !LO,
            gameAccountReleased: LO
          });
          if (zO !== kO.accountId) return void console.error(`The app's guest backup gave the device ${kO.accountId}, but it signed in as ${zO}`);
          (0, BO.f)(await hO.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(EO, kO)
      } catch (OO) {
        console.error("Failed to settle the app's guest backup's conflict:", OO)
      }
    }

    function gO(OO, yO) {
      let {
        whamm: EO,
        type: zO
      } = OO;
      return EO === yO.pageAccountId && null !== zO && (zO === kO.e.ANONYMOUS || (0, LO.b)(zO)) && !(0, dO.h)(dO.e.get("gameState"))
    }

    function wO(OO, yO) {
      let {
        unread: EO,
        pageAccountId: kO,
        backup: LO
      } = yO;
      (0, zO.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: OO,
        unread: EO ? "1" : "0",
        page: kO,
        backup: LO.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);