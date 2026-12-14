export const id = 302;
export const ids = [302];
export const modules = {
  40192: (TT, wT, NT) => {
    NT.d(wT, {
      settleGuestBackupConflict: () => WT
    });
    var dT = NT(1180),
      yT = NT(2422),
      rT = NT(1561),
      xT = NT(2372),
      YT = NT(26),
      GT = NT(2793),
      oT = NT(1424),
      VT = NT(1103),
      hT = NT(1345),
      mT = NT(2809);
    async function WT() {
      try {
        await xT.c;
        const wT = await hT.userContextManager.getCurrentUserContext(),
          NT = VT.b.heldConflict();
        if (null === NT) return;
        if (!BT(wT, NT)) return void FT("held", NT);
        let dT;
        try {
          dT = await (0, hT.postJsonWithMetricsCookiesAndJsonResponse)(`${oT.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: NT.backup.token,
            unread: NT.unread
          }, {
            retries: 2
          }, wT.getMetricsCookies())
        } catch (TT) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", TT), void FT("held", NT)
        }
        await async function(TT, wT) {
          if ("reason" in wT) {
            var NT;
            return "hasProgress" === wT.reason && (null === (NT = VT.b.heldConflict()) || void 0 === NT ? void 0 : NT.pageAccountId) !== TT.pageAccountId ? void FT("held", TT) : (await VT.b.settle(), void FT("hasProgress" === wT.reason ? "gh" : wT.reason, TT))
          }
          if (!BT(await hT.userContextManager.getCurrentUserContext(), TT)) return void FT("held", TT);
          const {
            backup: dT
          } = TT;
          FT("yielded", TT);
          const {
            gameAccountReleased: yT
          } = wT, rT = await (0, mT.j)(dT, {
            leftKeepsGameAccount: !yT,
            gameAccountReleased: yT
          });
          if (rT !== dT.accountId) return void console.error(`The app's guest backup gave the device ${dT.accountId}, but it signed in as ${rT}`);
          (0, GT.f)(await hT.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(NT, dT)
      } catch (TT) {
        console.error("Failed to settle the app's guest backup's conflict:", TT)
      }
    }

    function BT(TT, wT) {
      let {
        whamm: NT,
        type: rT
      } = TT;
      return NT === wT.pageAccountId && null !== rT && (rT === dT.d.ANONYMOUS || (0, yT.b)(rT)) && !(0, YT.d)(YT.b.get("gameState"))
    }

    function FT(TT, wT) {
      let {
        unread: NT,
        pageAccountId: dT,
        backup: yT
      } = wT;
      (0, rT.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: TT,
        unread: NT ? "1" : "0",
        page: dT,
        backup: yT.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);