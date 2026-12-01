export const id = 246;
export const ids = [246];
export const modules = {
  36086: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br,
      c: () => Kr,
      f: () => sr
    });
    let pr = "/";

    function sr(rr) {
      pr = rr
    }

    function Kr() {
      return pr
    }
    let Cr = !1;
    async function br(rr, Lr) {
      if (!Cr) {
        Cr = !0;
        try {
          const [{
            reloadBloxd: pr
          }, {
            NotificationProvider: sr
          }] = await Promise.all([Promise.resolve().then((() => tr(1995))), Promise.resolve().then((() => tr(1583)))]);
          if (!rr || !0 === await sr.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void pr(Lr)
        } catch (pr) {
          console.error("Leaving the replay failed", pr)
        }
        Cr = !1
      }
    }
  },
  43523: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr,
      g: () => Cr,
      h: () => kr,
      k: () => Kr,
      l: () => br,
      o: () => Sr
    });
    let pr = null,
      sr = null;

    function Kr(rr, Lr) {
      return pr = rr, sr = null, br(Lr), () => {
        pr === rr && (pr = null, sr = null)
      }
    }

    function Cr() {
      return null === sr ? null : {
        ...sr
      }
    }

    function br(rr) {
      var Lr;
      null !== (Lr = pr) && void 0 !== Lr && Lr(rr) && (sr = {
        ...rr
      })
    }

    function kr() {
      return "undefined" === typeof location ? null : function(rr) {
        const Lr = new URLSearchParams(rr).get("renderDistanceMax");
        if (null === Lr || !/^\d{1,2}$/.test(Lr)) return null;
        const tr = Number(Lr);
        return tr >= 1 && tr <= 64 ? tr : null
      }(location.search)
    }

    function Sr(rr, Lr) {
      return null === Lr ? rr : {
        horizontal: Math.min(rr.horizontal, Lr),
        vertical: rr.vertical
      }
    }

    function Rr(rr, Lr) {
      return null === Lr ? rr : Sr(null !== rr && void 0 !== rr ? rr : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Lr)
    }
  },
  43534: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      e: () => Kr
    });
    let pr = null;

    function sr(rr, Lr) {
      pr = {
        conn: rr,
        reason: Lr
      }
    }

    function Kr(rr) {
      var Lr;
      const tr = (null === (Lr = pr) || void 0 === Lr ? void 0 : Lr.conn) === rr ? pr.reason : null;
      return pr = null, tr
    }
  },
  38235: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => kr,
      h: () => br,
      k: () => Sr
    });
    var pr = tr(2252);
    let sr = null,
      Kr = 0;
    const Cr = new Set;

    function br() {
      return sr
    }

    function kr() {
      return Kr
    }

    function Sr(rr) {
      sr = rr, Kr++, (0, pr.e)();
      for (const Lr of Cr) Lr()
    }

    function Rr(rr) {
      Cr.add(rr)
    }
  },
  43588: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      d: () => sr
    });
    let pr = {
      fire: () => {},
      close: () => {}
    };

    function sr(rr) {
      pr = rr
    }

    function Kr() {
      return pr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);