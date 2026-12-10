export const id = 264;
export const ids = [264];
export const modules = {
  37508: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      f: () => cs,
      h: () => ns
    });
    let us = "/";

    function ns(ss) {
      us = ss
    }

    function cs() {
      return us
    }
    let Es = !1;
    async function Ks(ss, ws) {
      if (!Es) {
        Es = !0;
        try {
          const [{
            reloadBloxd: us
          }, {
            NotificationProvider: ns
          }] = await Promise.all([Promise.resolve().then((() => Gs(2090))), Promise.resolve().then((() => Gs(1618)))]);
          if (!ss || !0 === await ns.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void us(ws)
        } catch (us) {
          console.error("Leaving the replay failed", us)
        }
        Es = !1
      }
    }
  },
  45223: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      g: () => Es,
      k: () => bs,
      m: () => cs,
      q: () => Ks,
      u: () => os
    });
    let us = null,
      ns = null;

    function cs(ss, ws) {
      return us = ss, ns = null, Ks(ws), () => {
        us === ss && (us = null, ns = null)
      }
    }

    function Es() {
      return null === ns ? null : {
        ...ns
      }
    }

    function Ks(ss) {
      var ws;
      null !== (ws = us) && void 0 !== ws && ws(ss) && (ns = {
        ...ss
      })
    }

    function bs() {
      return "undefined" === typeof location ? null : function(ss) {
        const ws = new URLSearchParams(ss).get("renderDistanceMax");
        if (null === ws || !/^\d{1,2}$/.test(ws)) return null;
        const Gs = Number(ws);
        return Gs >= 1 && Gs <= 64 ? Gs : null
      }(location.search)
    }

    function os(ss, ws) {
      return null === ws ? ss : {
        horizontal: Math.min(ss.horizontal, ws),
        vertical: ss.vertical
      }
    }

    function Zs(ss, ws) {
      return null === ws ? ss : os(null !== ss && void 0 !== ss ? ss : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ws)
    }
  },
  45236: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    let us = null;

    function ns(ss, ws) {
      us = {
        conn: ss,
        reason: ws
      }
    }

    function cs(ss) {
      var ws;
      const Gs = (null === (ws = us) || void 0 === ws ? void 0 : ws.conn) === ss ? us.reason : null;
      return us = null, Gs
    }
  },
  39744: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      g: () => bs,
      k: () => Ks,
      l: () => os
    });
    var us = Gs(2319);
    let ns = null,
      cs = 0;
    const Es = new Set;

    function Ks() {
      return ns
    }

    function bs() {
      return cs
    }

    function os(ss) {
      ns = ss, cs++, (0, us.e)();
      for (const ws of Es) ws()
    }

    function Zs(ss) {
      Es.add(ss)
    }
  },
  45279: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      i: () => ns
    });
    let us = {
      fire: () => {},
      close: () => {}
    };

    function ns(ss) {
      us = ss
    }

    function cs() {
      return us
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);