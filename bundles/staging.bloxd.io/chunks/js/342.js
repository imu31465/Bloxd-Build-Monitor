export const id = 342;
export const ids = [342];
export const modules = {
  44853: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    let Zx = Number.NEGATIVE_INFINITY;

    function Px() {
      Zx = performance.now()
    }

    function Ux(xx, px) {
      return px - Zx <= xx
    }
  },
  44820: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    const Zx = {
      stop: () => Zx,
      fade: () => Zx,
      rate: () => Zx,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Zx,
      setPannerAttr: () => Zx,
      setPosition: () => Zx,
      setMuffle: () => Zx
    }
  },
  44862: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      h: () => zx,
      i: () => fx
    });
    var Zx = gx(6830),
      Px = gx(3846),
      Ux = gx(6843);
    let bx = !1,
      Fx = !1;

    function fx(xx) {
      bx = !0;
      try {
        xx()
      } finally {
        bx = !1
      }
    }

    function zx(xx, px) {
      if (bx) return !1;
      switch (xx) {
        case Zx.J.MouseDown:
        case Zx.J.MouseUp:
        case Zx.J.TouchStart:
        case Zx.J.TouchEnd:
        case Zx.J.TouchCancel:
        case Zx.J.TouchButton:
          return !0;
        case Zx.J.KeyDown:
        case Zx.J.KeyUp:
          return 0 === (px & Px.g.Repeat) && !(0, Ux.f)(document.activeElement);
        default:
          return !1
      }
    }

    function kx(xx) {
      Fx || (Fx = !0, queueMicrotask((() => {
        Fx = !1, xx()
      })))
    }
  },
  44924: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    const Zx = 2e3
  },
  44929: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => Ux,
      h: () => Px
    });
    let Zx = null;

    function Px(xx) {
      Zx = xx
    }

    function Ux(xx) {
      Zx === xx && (Zx = null)
    }

    function bx() {
      var xx;
      null === (xx = Zx) || void 0 === xx || xx()
    }
  },
  44826: (xx, px, gx) => {
    function Zx(xx, px) {
      if (!Object.prototype.hasOwnProperty.call(xx, px)) throw new TypeError("attempted to use private field on non-instance");
      return xx
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  44828: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = 0;

    function Px(xx) {
      return "__private_" + Zx++ + "_" + xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);