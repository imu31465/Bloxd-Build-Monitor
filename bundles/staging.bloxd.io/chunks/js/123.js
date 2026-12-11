export const id = 123;
export const ids = [123];
export const modules = {
  42217: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      h: () => Bx
    });
    var Kx = Hx(30);
    let rx = !1;

    function vx() {
      return rx
    }

    function Bx(xx) {
      rx !== xx && (rx = xx, Kx.l.ap("replayViewer|videoExportChanged"))
    }
  },
  37661: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      c: () => vx,
      f: () => rx
    });
    let Kx = "/";

    function rx(xx) {
      Kx = xx
    }

    function vx() {
      return Kx
    }
    let Bx = !1;
    async function ox(xx, Ex) {
      if (!Bx) {
        Bx = !0;
        try {
          const [{
            reloadBloxd: Kx
          }, {
            NotificationProvider: rx
          }] = await Promise.all([Promise.resolve().then((() => Hx(2185))), Promise.resolve().then((() => Hx(1662)))]);
          if (!xx || !0 === await rx.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Kx(Ex)
        } catch (Kx) {
          console.error("Leaving the replay failed", Kx)
        }
        Bx = !1
      }
    }
  },
  40441: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      g: () => Tx,
      j: () => Px,
      n: () => px
    });
    var Kx = Hx(468),
      rx = Hx(1105),
      vx = Hx(1176),
      Bx = Hx(42);
    const ox = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fx = "playSessionGameNameWithVariation",
      cx = "wasMatchmakePlayer";

    function Tx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
      (0, vx.h)(xx, ox)
    }

    function px() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
    }

    function hx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
      return (0, vx.e)(xx, ox)
    }

    function Px(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx.m;
      const Hx = (0, vx.e)(Ex, ox),
        Tx = function(xx) {
          const Ex = xx.getItem(fx);
          return "string" !== typeof Ex ? null : Ex
        }(Ex),
        px = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).getItem(cx)
        }(Ex);
      let hx;
      return hx = null !== Hx && null !== Tx && (0, vx.g)(Ex, ox) && function(xx, Ex, Hx) {
          const rx = (0, Kx.Vb)(xx),
            vx = (0, Kx.Vb)(Ex),
            Bx = (0, Kx.Qb)(xx),
            ox = (0, Kx.Qb)(Ex);
          return !(rx !== vx || !Hx) || rx === vx && Bx === ox
        }(Tx, xx, px) ? Hx : (0, rx.g)(), (0, vx.l)(Ex, ox, hx), Ex.setItem(fx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).removeItem(cx)
        }(Ex), hx
    }
  },
  42278: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => hx,
      f: () => ox,
      i: () => Tx,
      k: () => Bx,
      o: () => fx,
      q: () => px
    });
    var Kx = Hx(5356);
    let rx = null,
      vx = null;

    function Bx(xx, Ex) {
      return rx = xx, vx = null, fx(Ex), () => {
        rx === xx && (rx = null, vx = null)
      }
    }

    function ox() {
      return null === vx ? null : {
        ...vx
      }
    }

    function fx(xx) {
      var Ex;
      null !== (Ex = rx) && void 0 !== Ex && Ex(xx) && (vx = {
        ...xx
      })
    }
    const cx = 1;

    function Tx() {
      return function(xx, Ex) {
        return null === xx ? Ex : null === Ex ? xx : Math.min(xx, Ex)
      }("undefined" === typeof location ? null : function(xx) {
        const Ex = new URLSearchParams(xx).get("renderDistanceMax");
        if (null === Ex || !/^\d{1,2}$/.test(Ex)) return null;
        const Hx = Number(Ex);
        return Hx >= 1 && Hx <= 64 ? Hx : null
      }(location.search), (0, Kx.k)() ? cx : null)
    }

    function px(xx, Ex) {
      return null === Ex ? xx : {
        horizontal: Math.min(xx.horizontal, Ex),
        vertical: xx.vertical
      }
    }

    function hx(xx, Ex) {
      return null === Ex ? xx : px(null !== xx && void 0 !== xx ? xx : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Ex)
    }
  },
  7160: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      d: () => vx,
      f: () => ox
    });
    var Kx = Hx(3998),
      rx = Hx(7162);

    function vx(xx) {
      let {
        action: Ex,
        flags: Hx
      } = xx;
      return "mid-fire" === Ex && 0 !== (Hx & Kx.d.AltLeftClick)
    }
    const Bx = new Set;

    function ox(xx) {
      return Bx.add(xx), () => {
        Bx.delete(xx)
      }
    }

    function fx(xx) {
      const Ex = rx.e[255 & xx];
      if (void 0 === Ex) return;
      const Hx = xx >>> 8 & 255,
        vx = {
          action: Ex,
          down: 0 !== (Hx & Kx.d.Down),
          flags: Hx,
          press: xx >>> 16
        };
      for (const Kx of Bx) Kx(vx)
    }
  },
  42294: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      f: () => vx
    });
    let Kx = null;

    function rx(xx, Ex) {
      Kx = {
        conn: xx,
        reason: Ex
      }
    }

    function vx(xx) {
      var Ex;
      const Hx = (null === (Ex = Kx) || void 0 === Ex ? void 0 : Ex.conn) === xx ? Kx.reason : null;
      return Kx = null, Hx
    }
  },
  39900: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Tx,
      g: () => fx,
      k: () => ox,
      l: () => cx
    });
    var Kx = Hx(2442);
    let rx = null,
      vx = 0;
    const Bx = new Set;

    function ox() {
      return rx
    }

    function fx() {
      return vx
    }

    function cx(xx) {
      rx = xx, vx++, (0, Kx.b)();
      for (const Ex of Bx) Ex()
    }

    function Tx(xx) {
      Bx.add(xx)
    }
  },
  42370: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      e: () => rx
    });
    let Kx = {
      fire: () => {},
      close: () => {}
    };

    function rx(xx) {
      Kx = xx
    }

    function vx() {
      return Kx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);