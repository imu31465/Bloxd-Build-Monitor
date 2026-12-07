export const id = 286;
export const ids = [286];
export const modules = {
  39901: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      settleGuestBackupConflict: () => Xb
    });
    var Yb = Qb(1464),
      Vb = Qb(2335),
      Hb = Qb(1594),
      Sb = Qb(2282),
      rb = Qb(23),
      fb = Qb(2684),
      mb = Qb(1484),
      Ab = Qb(1228),
      Fb = Qb(1403),
      wb = Qb(2699);
    async function Xb() {
      try {
        await Sb.d;
        const Lb = await Fb.userContextManager.getCurrentUserContext(),
          Qb = Ab.b.heldConflict();
        if (null === Qb) return;
        if (!Gb(Lb, Qb)) return void Tb("zA", Qb);
        let Yb;
        try {
          Yb = await (0, Fb.postJsonWithMetricsCookiesAndJsonResponse)(`${mb.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Qb.backup.token,
            unread: Qb.unread
          }, {
            retries: 2
          }, Lb.getMetricsCookies())
        } catch (bb) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", bb), void Tb("zA", Qb)
        }
        await async function(bb, Lb) {
          if ("reason" in Lb) {
            var Qb;
            return "hasProgress" === Lb.reason && (null === (Qb = Ab.b.heldConflict()) || void 0 === Qb ? void 0 : Qb.pageAccountId) !== bb.pageAccountId ? void Tb("zA", bb) : (await Ab.b.settle(), void Tb("hasProgress" === Lb.reason ? "SF" : Lb.reason, bb))
          }
          if (!Gb(await Fb.userContextManager.getCurrentUserContext(), bb)) return void Tb("zA", bb);
          const {
            backup: Yb
          } = bb;
          Tb("yielded", bb);
          const {
            gameAccountReleased: Vb
          } = Lb, Hb = await (0, wb.j)(Yb, {
            leftKeepsGameAccount: !Vb,
            gameAccountReleased: Vb
          });
          if (Hb !== Yb.accountId) return void console.error(`The app's guest backup gave the device ${Yb.accountId}, but it signed in as ${Hb}`);
          (0, fb.h)(await Fb.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Qb, Yb)
      } catch (bb) {
        console.error("Failed to settle the app's guest backup's conflict:", bb)
      }
    }

    function Gb(bb, Lb) {
      let {
        whamm: Qb,
        type: Hb
      } = bb;
      return Qb === Lb.pageAccountId && null !== Hb && (Hb === Yb.e.ANONYMOUS || (0, Vb.d)(Hb)) && !(0, rb.e)(rb.c.get("gameState"))
    }

    function Tb(bb, Lb) {
      let {
        unread: Qb,
        pageAccountId: Yb,
        backup: Vb
      } = Lb;
      (0, Hb.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: bb,
        unread: Qb ? "1" : "0",
        page: Yb,
        backup: Vb.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);