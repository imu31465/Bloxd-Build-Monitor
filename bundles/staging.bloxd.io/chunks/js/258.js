export const id = 258;
export const ids = [258];
export const modules = {
  37102: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      e: () => Ux,
      f: () => Px
    });
    let Zx = "/";

    function Px(xx) {
      Zx = xx
    }

    function Ux() {
      return Zx
    }
    let bx = !1;
    async function Fx(xx, px) {
      if (!bx) {
        bx = !0;
        try {
          const [{
            reloadBloxd: Zx
          }, {
            NotificationProvider: Px
          }] = await Promise.all([Promise.resolve().then((() => gx(2157))), Promise.resolve().then((() => gx(1648)))]);
          if (!xx || !0 === await Px.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Zx(px)
        } catch (Zx) {
          console.error("Leaving the replay failed", Zx)
        }
        bx = !1
      }
    }
  },
  44844: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      h: () => bx,
      j: () => fx,
      m: () => Ux,
      o: () => Fx,
      s: () => zx
    });
    let Zx = null,
      Px = null;

    function Ux(xx, px) {
      return Zx = xx, Px = null, Fx(px), () => {
        Zx === xx && (Zx = null, Px = null)
      }
    }

    function bx() {
      return null === Px ? null : {
        ...Px
      }
    }

    function Fx(xx) {
      var px;
      null !== (px = Zx) && void 0 !== px && px(xx) && (Px = {
        ...xx
      })
    }

    function fx() {
      return "undefined" === typeof location ? null : function(xx) {
        const px = new URLSearchParams(xx).get("renderDistanceMax");
        if (null === px || !/^\d{1,2}$/.test(px)) return null;
        const gx = Number(px);
        return gx >= 1 && gx <= 64 ? gx : null
      }(location.search)
    }

    function zx(xx, px) {
      return null === px ? xx : {
        horizontal: Math.min(xx.horizontal, px),
        vertical: xx.vertical
      }
    }

    function kx(xx, px) {
      return null === px ? xx : zx(null !== xx && void 0 !== xx ? xx : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, px)
    }
  },
  44865: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      f: () => Ux
    });
    let Zx = null;

    function Px(xx, px) {
      Zx = {
        conn: xx,
        reason: px
      }
    }

    function Ux(xx) {
      var px;
      const gx = (null === (px = Zx) || void 0 === px ? void 0 : px.conn) === xx ? Zx.reason : null;
      return Zx = null, gx
    }
  },
  39396: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      f: () => fx,
      h: () => Fx,
      k: () => zx
    });
    var Zx = gx(2414);
    let Px = null,
      Ux = 0;
    const bx = new Set;

    function Fx() {
      return Px
    }

    function fx() {
      return Ux
    }

    function zx(xx) {
      Px = xx, Ux++, (0, Zx.b)();
      for (const px of bx) px()
    }

    function kx(xx) {
      bx.add(xx)
    }
  },
  44917: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = {
      fire: () => {},
      close: () => {}
    };

    function Px(xx) {
      Zx = xx
    }

    function Ux() {
      return Zx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);