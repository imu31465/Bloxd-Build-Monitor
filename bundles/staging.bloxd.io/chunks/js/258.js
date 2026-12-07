export const id = 258;
export const ids = [258];
export const modules = {
  36990: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      g: () => Hb,
      j: () => Vb
    });
    let Yb = "/";

    function Vb(bb) {
      Yb = bb
    }

    function Hb() {
      return Yb
    }
    let Sb = !1;
    async function rb(bb, Lb) {
      if (!Sb) {
        Sb = !0;
        try {
          const [{
            reloadBloxd: Yb
          }, {
            NotificationProvider: Vb
          }] = await Promise.all([Promise.resolve().then((() => Qb(2169))), Promise.resolve().then((() => Qb(1694)))]);
          if (!bb || !0 === await Vb.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Yb(Lb)
        } catch (Yb) {
          console.error("Leaving the replay failed", Yb)
        }
        Sb = !1
      }
    }
  },
  44911: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      h: () => Sb,
      j: () => fb,
      n: () => Hb,
      p: () => rb,
      q: () => mb
    });
    let Yb = null,
      Vb = null;

    function Hb(bb, Lb) {
      return Yb = bb, Vb = null, rb(Lb), () => {
        Yb === bb && (Yb = null, Vb = null)
      }
    }

    function Sb() {
      return null === Vb ? null : {
        ...Vb
      }
    }

    function rb(bb) {
      var Lb;
      null !== (Lb = Yb) && void 0 !== Lb && Lb(bb) && (Vb = {
        ...bb
      })
    }

    function fb() {
      return "undefined" === typeof location ? null : function(bb) {
        const Lb = new URLSearchParams(bb).get("renderDistanceMax");
        if (null === Lb || !/^\d{1,2}$/.test(Lb)) return null;
        const Qb = Number(Lb);
        return Qb >= 1 && Qb <= 64 ? Qb : null
      }(location.search)
    }

    function mb(bb, Lb) {
      return null === Lb ? bb : {
        horizontal: Math.min(bb.horizontal, Lb),
        vertical: bb.vertical
      }
    }

    function Ab(bb, Lb) {
      return null === Lb ? bb : mb(null !== bb && void 0 !== bb ? bb : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Lb)
    }
  },
  44923: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      g: () => Hb
    });
    let Yb = null;

    function Vb(bb, Lb) {
      Yb = {
        conn: bb,
        reason: Lb
      }
    }

    function Hb(bb) {
      var Lb;
      const Qb = (null === (Lb = Yb) || void 0 === Lb ? void 0 : Lb.conn) === bb ? Yb.reason : null;
      return Yb = null, Qb
    }
  },
  39298: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      f: () => fb,
      j: () => rb,
      l: () => mb
    });
    var Yb = Qb(2429);
    let Vb = null,
      Hb = 0;
    const Sb = new Set;

    function rb() {
      return Vb
    }

    function fb() {
      return Hb
    }

    function mb(bb) {
      Vb = bb, Hb++, (0, Yb.c)();
      for (const Lb of Sb) Lb()
    }

    function Ab(bb) {
      Sb.add(bb)
    }
  },
  44963: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      h: () => Vb
    });
    let Yb = {
      fire: () => {},
      close: () => {}
    };

    function Vb(bb) {
      Yb = bb
    }

    function Hb() {
      return Yb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);