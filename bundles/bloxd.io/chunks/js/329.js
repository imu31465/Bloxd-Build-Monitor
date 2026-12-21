export const id = 329;
export const ids = [329];
export const modules = {
  41961: (kk, Rk, jk) => {
    jk.d(Rk, {
      settleGuestBackupConflict: () => Ek
    });
    var rk = jk(1220),
      Yk = jk(2550),
      Qk = jk(1671),
      wk = jk(2495),
      Tk = jk(21),
      ck = jk(2986),
      yk = jk(1543),
      Uk = jk(1150),
      Ak = jk(1463),
      Ck = jk(3002);
    async function Ek() {
      try {
        await wk.d;
        const Rk = await Ak.userContextManager.getCurrentUserContext(),
          jk = Uk.e.heldConflict();
        if (null === jk) return;
        if (!Gk(Rk, jk)) return void Lk("held", jk);
        let rk;
        try {
          rk = await (0, Ak.postJsonWithMetricsCookiesAndJsonResponse)(`${yk.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: jk.backup.token,
            unread: jk.unread
          }, {
            retries: 2
          }, Rk.getMetricsCookies())
        } catch (kk) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", kk), void Lk("held", jk)
        }
        await async function(kk, Rk) {
          if ("reason" in Rk) {
            var jk;
            return "hasProgress" === Rk.reason && (null === (jk = Uk.e.heldConflict()) || void 0 === jk ? void 0 : jk.pageAccountId) !== kk.pageAccountId ? void Lk("held", kk) : (await Uk.e.settle(), void Lk("hasProgress" === Rk.reason ? "DA" : Rk.reason, kk))
          }
          if (!Gk(await Ak.userContextManager.getCurrentUserContext(), kk)) return void Lk("held", kk);
          const {
            backup: rk
          } = kk;
          Lk("yielded", kk);
          const {
            gameAccountReleased: Yk
          } = Rk, Qk = await (0, Ck.j)(rk, {
            leftKeepsGameAccount: !Yk,
            gameAccountReleased: Yk
          });
          if (Qk !== rk.accountId) return void console.error(`The app's guest backup gave the device ${rk.accountId}, but it signed in as ${Qk}`);
          (0, ck.d)(await Ak.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(jk, rk)
      } catch (kk) {
        console.error("Failed to settle the app's guest backup's conflict:", kk)
      }
    }

    function Gk(kk, Rk) {
      let {
        whamm: jk,
        type: Qk
      } = kk;
      return jk === Rk.pageAccountId && null !== Qk && (Qk === rk.d.ANONYMOUS || (0, Yk.b)(Qk)) && !(0, Tk.f)(Tk.c.get("gameState"))
    }

    function Lk(kk, Rk) {
      let {
        unread: jk,
        pageAccountId: rk,
        backup: Yk
      } = Rk;
      (0, Qk.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: kk,
        unread: jk ? "1" : "0",
        page: rk,
        backup: Yk.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);