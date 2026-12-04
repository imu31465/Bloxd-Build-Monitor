export const id = 255;
export const ids = [255];
export const modules = {
  36859: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      e: () => Gs,
      h: () => Bs
    });
    let fs = "/";

    function Bs(ss) {
      fs = ss
    }

    function Gs() {
      return fs
    }
    let Ys = !1;
    async function Xs(ss, ds) {
      if (!Ys) {
        Ys = !0;
        try {
          const [{
            reloadBloxd: fs
          }, {
            NotificationProvider: Bs
          }] = await Promise.all([Promise.resolve().then((() => xs(2102))), Promise.resolve().then((() => xs(1636)))]);
          if (!ss || !0 === await Bs.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void fs(ds)
        } catch (fs) {
          console.error("Leaving the replay failed", fs)
        }
        Ys = !1
      }
    }
  },
  44532: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      e: () => Ys,
      h: () => rs,
      l: () => Gs,
      m: () => Xs,
      n: () => Es
    });
    let fs = null,
      Bs = null;

    function Gs(ss, ds) {
      return fs = ss, Bs = null, Xs(ds), () => {
        fs === ss && (fs = null, Bs = null)
      }
    }

    function Ys() {
      return null === Bs ? null : {
        ...Bs
      }
    }

    function Xs(ss) {
      var ds;
      null !== (ds = fs) && void 0 !== ds && ds(ss) && (Bs = {
        ...ss
      })
    }

    function rs() {
      return "undefined" === typeof location ? null : function(ss) {
        const ds = new URLSearchParams(ss).get("renderDistanceMax");
        if (null === ds || !/^\d{1,2}$/.test(ds)) return null;
        const xs = Number(ds);
        return xs >= 1 && xs <= 64 ? xs : null
      }(location.search)
    }

    function Es(ss, ds) {
      return null === ds ? ss : {
        horizontal: Math.min(ss.horizontal, ds),
        vertical: ss.vertical
      }
    }

    function qs(ss, ds) {
      return null === ds ? ss : Es(null !== ss && void 0 !== ss ? ss : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ds)
    }
  },
  44543: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => Gs
    });
    let fs = null;

    function Bs(ss, ds) {
      fs = {
        conn: ss,
        reason: ds
      }
    }

    function Gs(ss) {
      var ds;
      const xs = (null === (ds = fs) || void 0 === ds ? void 0 : ds.conn) === ss ? fs.reason : null;
      return fs = null, xs
    }
  },
  39062: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      f: () => rs,
      g: () => Xs,
      h: () => Es
    });
    var fs = xs(2379);
    let Bs = null,
      Gs = 0;
    const Ys = new Set;

    function Xs() {
      return Bs
    }

    function rs() {
      return Gs
    }

    function Es(ss) {
      Bs = ss, Gs++, (0, fs.b)();
      for (const ds of Ys) ds()
    }

    function qs(ss) {
      Ys.add(ss)
    }
  },
  44588: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => Bs
    });
    let fs = {
      fire: () => {},
      close: () => {}
    };

    function Bs(ss) {
      fs = ss
    }

    function Gs() {
      return fs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);