export const id = 327;
export const ids = [327];
export const modules = {
  42880: (kk, ek, Ck) => {
    Ck.d(ek, {
      settleGuestBackupConflict: () => Kk
    });
    var Xk = Ck(1205),
      Sk = Ck(2681),
      Tk = Ck(1644),
      wk = Ck(2447),
      ik = Ck(21),
      Gk = Ck(3139),
      Vk = Ck(1522),
      Yk = Ck(1141),
      dk = Ck(1420),
      uk = Ck(3153);
    async function Kk() {
      try {
        await wk.d;
        const ek = await dk.userContextManager.getCurrentUserContext(),
          Ck = Yk.d.heldConflict();
        if (null === Ck) return;
        if (!Qk(ek, Ck)) return void Jk("held", Ck);
        let Xk;
        try {
          Xk = await (0, dk.postJsonWithMetricsCookiesAndJsonResponse)(`${Vk.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: Ck.backup.token,
            unread: Ck.unread
          }, {
            retries: 2
          }, ek.getMetricsCookies())
        } catch (kk) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", kk), void Jk("held", Ck)
        }
        await async function(kk, ek) {
          if ("reason" in ek) {
            var Ck;
            return "hasProgress" === ek.reason && (null === (Ck = Yk.d.heldConflict()) || void 0 === Ck ? void 0 : Ck.pageAccountId) !== kk.pageAccountId ? void Jk("held", kk) : (await Yk.d.settle(), void Jk("hasProgress" === ek.reason ? "od" : ek.reason, kk))
          }
          if (!Qk(await dk.userContextManager.getCurrentUserContext(), kk)) return void Jk("held", kk);
          const {
            backup: Xk
          } = kk;
          Jk("yielded", kk);
          const {
            gameAccountReleased: Sk
          } = ek, Tk = await (0, uk.g)(Xk, {
            leftKeepsGameAccount: !Sk,
            gameAccountReleased: Sk
          });
          if (Tk !== Xk.accountId) return void console.error(`The app's guest backup gave the device ${Xk.accountId}, but it signed in as ${Tk}`);
          (0, Gk.h)(await dk.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(Ck, Xk)
      } catch (kk) {
        console.error("Failed to settle the app's guest backup's conflict:", kk)
      }
    }

    function Qk(kk, ek) {
      let {
        whamm: Ck,
        type: Tk
      } = kk;
      return Ck === ek.pageAccountId && null !== Tk && (Tk === Xk.e.ANONYMOUS || (0, Sk.e)(Tk)) && !(0, ik.f)(ik.b.get("gameState"))
    }

    function Jk(kk, ek) {
      let {
        unread: Ck,
        pageAccountId: Xk,
        backup: Sk
      } = ek;
      (0, Tk.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: kk,
        unread: Ck ? "1" : "0",
        page: Xk,
        backup: Sk.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);