export const id = 255;
export const ids = [255];
export const modules = {
  36704: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      d: () => Es,
      e: () => os
    });
    let ks = "/";

    function os(ss) {
      ks = ss
    }

    function Es() {
      return ks
    }
    let Ps = !1;
    async function Os(ss, Cs) {
      if (!Ps) {
        Ps = !0;
        try {
          const [{
            reloadBloxd: ks
          }, {
            NotificationProvider: os
          }] = await Promise.all([Promise.resolve().then((() => ts(2083))), Promise.resolve().then((() => ts(1636)))]);
          if (!ss || !0 === await os.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void ks(Cs)
        } catch (ks) {
          console.error("Leaving the replay failed", ks)
        }
        Ps = !1
      }
    }
  },
  44312: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      e: () => Ps,
      h: () => zs,
      k: () => Es,
      m: () => Os,
      o: () => hs
    });
    let ks = null,
      os = null;

    function Es(ss, Cs) {
      return ks = ss, os = null, Os(Cs), () => {
        ks === ss && (ks = null, os = null)
      }
    }

    function Ps() {
      return null === os ? null : {
        ...os
      }
    }

    function Os(ss) {
      var Cs;
      null !== (Cs = ks) && void 0 !== Cs && Cs(ss) && (os = {
        ...ss
      })
    }

    function zs() {
      return "undefined" === typeof location ? null : function(ss) {
        const Cs = new URLSearchParams(ss).get("renderDistanceMax");
        if (null === Cs || !/^\d{1,2}$/.test(Cs)) return null;
        const ts = Number(Cs);
        return ts >= 1 && ts <= 64 ? ts : null
      }(location.search)
    }

    function hs(ss, Cs) {
      return null === Cs ? ss : {
        horizontal: Math.min(ss.horizontal, Cs),
        vertical: ss.vertical
      }
    }

    function ps(ss, Cs) {
      return null === Cs ? ss : hs(null !== ss && void 0 !== ss ? ss : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Cs)
    }
  },
  44321: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Es
    });
    let ks = null;

    function os(ss, Cs) {
      ks = {
        conn: ss,
        reason: Cs
      }
    }

    function Es(ss) {
      var Cs;
      const ts = (null === (Cs = ks) || void 0 === Cs ? void 0 : Cs.conn) === ss ? ks.reason : null;
      return ks = null, ts
    }
  },
  39006: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      g: () => zs,
      j: () => Os,
      n: () => hs
    });
    var ks = ts(2360);
    let os = null,
      Es = 0;
    const Ps = new Set;

    function Os() {
      return os
    }

    function zs() {
      return Es
    }

    function hs(ss) {
      os = ss, Es++, (0, ks.d)();
      for (const Cs of Ps) Cs()
    }

    function ps(ss) {
      Ps.add(ss)
    }
  },
  44385: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      f: () => os
    });
    let ks = {
      fire: () => {},
      close: () => {}
    };

    function os(ss) {
      ks = ss
    }

    function Es() {
      return ks
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);