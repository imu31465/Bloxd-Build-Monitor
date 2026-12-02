export const id = 269;
export const ids = [269];
export const modules = {
  39331: (VV, XV, PV) => {
    PV.d(XV, {
      settleGuestBackupConflict: () => kV
    });
    var tV = PV(1326),
      pV = PV(2234),
      fV = PV(1475),
      IV = PV(2178),
      SV = PV(24),
      gV = PV(2575),
      jV = PV(1351),
      ZV = PV(871),
      cV = PV(1272),
      bV = PV(2594);
    async function kV() {
      try {
        await IV.b;
        const XV = await cV.userContextManager.getCurrentUserContext(),
          PV = ZV.c.heldConflict();
        if (null === PV) return;
        if (!LV(XV, PV)) return void TV("Zg", PV);
        let tV;
        try {
          tV = await (0, cV.postJsonWithMetricsCookiesAndJsonResponse)(`${jV.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: PV.backup.token,
            unread: PV.unread
          }, {
            retries: 2
          }, XV.getMetricsCookies())
        } catch (VV) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", VV), void TV("Zg", PV)
        }
        await async function(VV, XV) {
          if ("reason" in XV) {
            var PV;
            return "hasProgress" === XV.reason && (null === (PV = ZV.c.heldConflict()) || void 0 === PV ? void 0 : PV.pageAccountId) !== VV.pageAccountId ? void TV("Zg", VV) : (await ZV.c.settle(), void TV("hasProgress" === XV.reason ? "Pc" : XV.reason, VV))
          }
          if (!LV(await cV.userContextManager.getCurrentUserContext(), VV)) return void TV("Zg", VV);
          const {
            backup: tV
          } = VV;
          TV("yielded", VV);
          const {
            gameAccountReleased: pV
          } = XV, fV = await (0, bV.h)(tV, {
            leftKeepsGameAccount: !pV,
            gameAccountReleased: pV
          });
          if (fV !== tV.accountId) return void console.error(`The app's guest backup gave the device ${tV.accountId}, but it signed in as ${fV}`);
          (0, gV.d)(await cV.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(PV, tV)
      } catch (VV) {
        console.error("Failed to settle the app's guest backup's conflict:", VV)
      }
    }

    function LV(VV, XV) {
      let {
        whamm: PV,
        type: fV
      } = VV;
      return PV === XV.pageAccountId && null !== fV && (fV === tV.d.ANONYMOUS || (0, pV.c)(fV)) && !(0, SV.e)(SV.b.get("gameState"))
    }

    function TV(VV, XV) {
      let {
        unread: PV,
        pageAccountId: tV,
        backup: pV
      } = XV;
      (0, fV.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: VV,
        unread: PV ? "1" : "0",
        page: tV,
        backup: pV.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);