export const id = 293;
export const ids = [293];
export const modules = {
  40502: (NN, nN, eN) => {
    eN.d(nN, {
      settleGuestBackupConflict: () => LN
    });
    var tN = eN(1425),
      ON = eN(2350),
      VN = eN(1546),
      uN = eN(2276),
      KN = eN(21),
      HN = eN(2735),
      FN = eN(1448),
      fN = eN(1208),
      rN = eN(1375),
      dN = eN(2749);
    async function LN() {
      try {
        await uN.c;
        const nN = await rN.userContextManager.getCurrentUserContext(),
          eN = fN.d.heldConflict();
        if (null === eN) return;
        if (!BN(nN, eN)) return void jN("held", eN);
        let tN;
        try {
          tN = await (0, rN.postJsonWithMetricsCookiesAndJsonResponse)(`${FN.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: eN.backup.token,
            unread: eN.unread
          }, {
            retries: 2
          }, nN.getMetricsCookies())
        } catch (NN) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", NN), void jN("held", eN)
        }
        await async function(NN, nN) {
          if ("reason" in nN) {
            var eN;
            return "hasProgress" === nN.reason && (null === (eN = fN.d.heldConflict()) || void 0 === eN ? void 0 : eN.pageAccountId) !== NN.pageAccountId ? void jN("held", NN) : (await fN.d.settle(), void jN("hasProgress" === nN.reason ? "jr" : nN.reason, NN))
          }
          if (!BN(await rN.userContextManager.getCurrentUserContext(), NN)) return void jN("held", NN);
          const {
            backup: tN
          } = NN;
          jN("yielded", NN);
          const {
            gameAccountReleased: ON
          } = nN, VN = await (0, dN.l)(tN, {
            leftKeepsGameAccount: !ON,
            gameAccountReleased: ON
          });
          if (VN !== tN.accountId) return void console.error(`The app's guest backup gave the device ${tN.accountId}, but it signed in as ${VN}`);
          (0, HN.f)(await rN.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(eN, tN)
      } catch (NN) {
        console.error("Failed to settle the app's guest backup's conflict:", NN)
      }
    }

    function BN(NN, nN) {
      let {
        whamm: eN,
        type: VN
      } = NN;
      return eN === nN.pageAccountId && null !== VN && (VN === tN.e.ANONYMOUS || (0, ON.e)(VN)) && !(0, KN.h)(KN.d.get("gameState"))
    }

    function jN(NN, nN) {
      let {
        unread: eN,
        pageAccountId: tN,
        backup: ON
      } = nN;
      (0, VN.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: NN,
        unread: eN ? "1" : "0",
        page: tN,
        backup: ON.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);