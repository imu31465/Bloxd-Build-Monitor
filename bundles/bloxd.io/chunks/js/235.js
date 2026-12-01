export const id = 235;
export const ids = [235];
export const modules = {
  36111: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      d: () => hx,
      g: () => Kx
    });
    let rx = "/";

    function Kx(xx) {
      rx = xx
    }

    function hx() {
      return rx
    }
    let cx = !1;
    async function Jx(xx, Hx) {
      if (!cx) {
        cx = !0;
        try {
          const [{
            reloadBloxd: rx
          }, {
            NotificationProvider: Kx
          }] = await Promise.all([Promise.resolve().then((() => Ox(2082))), Promise.resolve().then((() => Ox(1662)))]);
          if (!xx || !0 === await Kx.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void rx(Hx)
        } catch (rx) {
          console.error("Leaving the replay failed", rx)
        }
        cx = !1
      }
    }
  },
  43506: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx,
      c: () => cx,
      d: () => tx,
      h: () => hx,
      l: () => Jx,
      p: () => Sx
    });
    let rx = null,
      Kx = null;

    function hx(xx, Hx) {
      return rx = xx, Kx = null, Jx(Hx), () => {
        rx === xx && (rx = null, Kx = null)
      }
    }

    function cx() {
      return null === Kx ? null : {
        ...Kx
      }
    }

    function Jx(xx) {
      var Hx;
      null !== (Hx = rx) && void 0 !== Hx && Hx(xx) && (Kx = {
        ...xx
      })
    }

    function tx() {
      return "undefined" === typeof location ? null : function(xx) {
        const Hx = new URLSearchParams(xx).get("renderDistanceMax");
        if (null === Hx || !/^\d{1,2}$/.test(Hx)) return null;
        const Ox = Number(Hx);
        return Ox >= 1 && Ox <= 64 ? Ox : null
      }(location.search)
    }

    function Sx(xx, Hx) {
      return null === Hx ? xx : {
        horizontal: Math.min(xx.horizontal, Hx),
        vertical: xx.vertical
      }
    }

    function Dx(xx, Hx) {
      return null === Hx ? xx : Sx(null !== xx && void 0 !== xx ? xx : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Hx)
    }
  },
  43527: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      d: () => hx
    });
    let rx = null;

    function Kx(xx, Hx) {
      rx = {
        conn: xx,
        reason: Hx
      }
    }

    function hx(xx) {
      var Hx;
      const Ox = (null === (Hx = rx) || void 0 === Hx ? void 0 : Hx.conn) === xx ? rx.reason : null;
      return rx = null, Ox
    }
  },
  38403: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx,
      d: () => tx,
      h: () => Jx,
      l: () => Sx
    });
    var rx = Ox(2322);
    let Kx = null,
      hx = 0;
    const cx = new Set;

    function Jx() {
      return Kx
    }

    function tx() {
      return hx
    }

    function Sx(xx) {
      Kx = xx, hx++, (0, rx.e)();
      for (const Hx of cx) Hx()
    }

    function Dx(xx) {
      cx.add(xx)
    }
  },
  43586: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Kx
    });
    let rx = {
      fire: () => {},
      close: () => {}
    };

    function Kx(xx) {
      rx = xx
    }

    function hx() {
      return rx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);