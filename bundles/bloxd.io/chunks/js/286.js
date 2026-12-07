export const id = 286;
export const ids = [286];
export const modules = {
  39891: (xx, px, gx) => {
    gx.d(px, {
      settleGuestBackupConflict: () => wx
    });
    var Zx = gx(1423),
      Px = gx(2332),
      Ux = gx(1551),
      bx = gx(2277),
      Fx = gx(24),
      fx = gx(2696),
      zx = gx(1444),
      kx = gx(1225),
      sx = gx(1376),
      ax = gx(2718);
    async function wx() {
      try {
        await bx.c;
        const px = await sx.userContextManager.getCurrentUserContext(),
          gx = kx.d.heldConflict();
        if (null === gx) return;
        if (!Nx(px, gx)) return void lx("vk", gx);
        let Zx;
        try {
          Zx = await (0, sx.postJsonWithMetricsCookiesAndJsonResponse)(`${zx.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: gx.backup.token,
            unread: gx.unread
          }, {
            retries: 2
          }, px.getMetricsCookies())
        } catch (xx) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", xx), void lx("vk", gx)
        }
        await async function(xx, px) {
          if ("reason" in px) {
            var gx;
            return "hasProgress" === px.reason && (null === (gx = kx.d.heldConflict()) || void 0 === gx ? void 0 : gx.pageAccountId) !== xx.pageAccountId ? void lx("vk", xx) : (await kx.d.settle(), void lx("hasProgress" === px.reason ? "gs" : px.reason, xx))
          }
          if (!Nx(await sx.userContextManager.getCurrentUserContext(), xx)) return void lx("vk", xx);
          const {
            backup: Zx
          } = xx;
          lx("yielded", xx);
          const {
            gameAccountReleased: Px
          } = px, Ux = await (0, ax.f)(Zx, {
            leftKeepsGameAccount: !Px,
            gameAccountReleased: Px
          });
          if (Ux !== Zx.accountId) return void console.error(`The app's guest backup gave the device ${Zx.accountId}, but it signed in as ${Ux}`);
          (0, fx.g)(await sx.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(gx, Zx)
      } catch (xx) {
        console.error("Failed to settle the app's guest backup's conflict:", xx)
      }
    }

    function Nx(xx, px) {
      let {
        whamm: gx,
        type: Ux
      } = xx;
      return gx === px.pageAccountId && null !== Ux && (Ux === Zx.d.ANONYMOUS || (0, Px.b)(Ux)) && !(0, Fx.g)(Fx.e.get("gameState"))
    }

    function lx(xx, px) {
      let {
        unread: gx,
        pageAccountId: Zx,
        backup: Px
      } = px;
      (0, Ux.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: xx,
        unread: gx ? "1" : "0",
        page: Zx,
        backup: Px.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);