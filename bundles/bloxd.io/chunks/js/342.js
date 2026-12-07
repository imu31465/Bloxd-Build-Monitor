export const id = 342;
export const ids = [342];
export const modules = {
  44916: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      e: () => Hb
    });
    let Yb = Number.NEGATIVE_INFINITY;

    function Vb() {
      Yb = performance.now()
    }

    function Hb(bb, Lb) {
      return Lb - Yb <= bb
    }
  },
  44894: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb
    });
    const Yb = {
      stop: () => Yb,
      fade: () => Yb,
      rate: () => Yb,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Yb,
      setPannerAttr: () => Yb,
      setPosition: () => Yb,
      setMuffle: () => Yb
    }
  },
  44921: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => mb,
      g: () => fb
    });
    var Yb = Qb(6817),
      Vb = Qb(3789),
      Hb = Qb(6832);
    let Sb = !1,
      rb = !1;

    function fb(bb) {
      Sb = !0;
      try {
        bb()
      } finally {
        Sb = !1
      }
    }

    function mb(bb, Lb) {
      if (Sb) return !1;
      switch (bb) {
        case Yb.J.MouseDown:
        case Yb.J.MouseUp:
        case Yb.J.TouchStart:
        case Yb.J.TouchEnd:
        case Yb.J.TouchCancel:
        case Yb.J.TouchButton:
          return !0;
        case Yb.J.KeyDown:
        case Yb.J.KeyUp:
          return 0 === (Lb & Vb.d.Repeat) && !(0, Hb.e)(document.activeElement);
        default:
          return !1
      }
    }

    function Ab(bb) {
      rb || (rb = !0, queueMicrotask((() => {
        rb = !1, bb()
      })))
    }
  },
  44965: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    const Yb = 2e3
  },
  44972: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => Hb,
      i: () => Vb
    });
    let Yb = null;

    function Vb(bb) {
      Yb = bb
    }

    function Hb(bb) {
      Yb === bb && (Yb = null)
    }

    function Sb() {
      var bb;
      null === (bb = Yb) || void 0 === bb || bb()
    }
  },
  44896: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      if (!Object.prototype.hasOwnProperty.call(bb, Lb)) throw new TypeError("attempted to use private field on non-instance");
      return bb
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  44903: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = 0;

    function Vb(bb) {
      return "__private_" + Yb++ + "_" + bb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);