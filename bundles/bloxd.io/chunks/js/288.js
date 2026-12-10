export const id = 288;
export const ids = [288];
export const modules = {
  40247: (ff, tf, If) => {
    If.d(tf, {
      settleGuestBackupConflict: () => uf
    });
    var bf = If(1364),
      ef = If(2346),
      Lf = If(1494),
      nf = If(2291),
      Ef = If(22),
      af = If(2701),
      df = If(1387),
      sf = If(1112),
      Df = If(1303),
      zf = If(2716);
    async function uf() {
      try {
        await nf.b;
        const tf = await Df.userContextManager.getCurrentUserContext(),
          If = sf.d.heldConflict();
        if (null === If) return;
        if (!Xf(tf, If)) return void of ("held", If);
        let bf;
        try {
          bf = await (0, Df.postJsonWithMetricsCookiesAndJsonResponse)(`${df.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
            token: If.backup.token,
            unread: If.unread
          }, {
            retries: 2
          }, tf.getMetricsCookies())
        } catch (ff) {
          return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ff), void of ("held", If)
        }
        await async function(ff, tf) {
          if ("reason" in tf) {
            var If;
            return "hasProgress" === tf.reason && (null === (If = sf.d.heldConflict()) || void 0 === If ? void 0 : If.pageAccountId) !== ff.pageAccountId ? void of ("held", ff) : (await sf.d.settle(), void of ("hasProgress" === tf.reason ? "ls" : tf.reason, ff))
          }
          if (!Xf(await Df.userContextManager.getCurrentUserContext(), ff)) return void of ("held", ff);
          const {
            backup: bf
          } = ff;
          of("yielded", ff);
          const {
            gameAccountReleased: ef
          } = tf, Lf = await (0, zf.k)(bf, {
            leftKeepsGameAccount: !ef,
            gameAccountReleased: ef
          });
          if (Lf !== bf.accountId) return void console.error(`The app's guest backup gave the device ${bf.accountId}, but it signed in as ${Lf}`);
          (0, af.h)(await Df.userContextManager.getCurrentUserContext(), "welcomeBack")
        }(If, bf)
      } catch (ff) {
        console.error("Failed to settle the app's guest backup's conflict:", ff)
      }
    }

    function Xf(ff, tf) {
      let {
        whamm: If,
        type: Lf
      } = ff;
      return If === tf.pageAccountId && null !== Lf && (Lf === bf.e.ANONYMOUS || (0, ef.b)(Lf)) && !(0, Ef.d)(Ef.c.get("gameState"))
    }

    function of(ff, tf) {
      let {
        unread: If,
        pageAccountId: bf,
        backup: ef
      } = tf;
      (0, Lf.logClientLineFromEveryPage)("guest_backup_conflict", {
        outcome: ff,
        unread: If ? "1" : "0",
        page: bf,
        backup: ef.accountId
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);