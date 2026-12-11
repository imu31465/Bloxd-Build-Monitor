export const id = 315;
export const ids = [315];
export const modules = {
  42286: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      f: () => vx
    });
    let Kx = Number.NEGATIVE_INFINITY;

    function rx() {
      Kx = performance.now()
    }

    function vx(xx, Ex) {
      return Ex - Kx <= xx
    }
  },
  42256: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = {
      stop: () => Kx,
      fade: () => Kx,
      rate: () => Kx,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Kx,
      setPannerAttr: () => Kx,
      setPosition: () => Kx,
      setMuffle: () => Kx
    }
  },
  42290: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      f: () => cx,
      j: () => fx
    });
    var Kx = Hx(7158),
      rx = Hx(3998),
      vx = Hx(7166);
    let Bx = !1,
      ox = !1;

    function fx(xx) {
      Bx = !0;
      try {
        xx()
      } finally {
        Bx = !1
      }
    }

    function cx(xx, Ex) {
      if (Bx) return !1;
      switch (xx) {
        case Kx.L.MouseDown:
        case Kx.L.MouseUp:
        case Kx.L.TouchStart:
        case Kx.L.TouchEnd:
        case Kx.L.TouchCancel:
        case Kx.L.TouchButton:
          return !0;
        case Kx.L.KeyDown:
        case Kx.L.KeyUp:
          return 0 === (Ex & rx.f.Repeat) && !(0, vx.e)(document.activeElement);
        default:
          return !1
      }
    }

    function Tx(xx) {
      ox || (ox = !0, queueMicrotask((() => {
        ox = !1, xx()
      })))
    }
  },
  42376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx
    });
    const Kx = 2e3
  },
  42386: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      d: () => vx,
      g: () => rx
    });
    let Kx = null;

    function rx(xx) {
      Kx = xx
    }

    function vx(xx) {
      Kx === xx && (Kx = null)
    }

    function Bx() {
      var xx;
      null === (xx = Kx) || void 0 === xx || xx()
    }
  },
  42263: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      if (!Object.prototype.hasOwnProperty.call(xx, Ex)) throw new TypeError("attempted to use private field on non-instance");
      return xx
    }
    Hx.d(Ex, {
      c: () => Kx
    })
  },
  42265: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    var Kx = 0;

    function rx(xx) {
      return "__private_" + Kx++ + "_" + xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);