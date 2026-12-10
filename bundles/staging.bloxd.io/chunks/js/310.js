export const id = 310;
export const ids = [310];
export const modules = {
  42098: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      f: () => Lf
    });
    let bf = Number.NEGATIVE_INFINITY;

    function ef() {
      bf = performance.now()
    }

    function Lf(ff, tf) {
      return tf - bf <= ff
    }
  },
  42065: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = {
      stop: () => bf,
      fade: () => bf,
      rate: () => bf,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => bf,
      setPannerAttr: () => bf,
      setPosition: () => bf,
      setMuffle: () => bf
    }
  },
  42102: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      d: () => df,
      h: () => af
    });
    var bf = If(6964),
      ef = If(3924),
      Lf = If(6974);
    let nf = !1,
      Ef = !1;

    function af(ff) {
      nf = !0;
      try {
        ff()
      } finally {
        nf = !1
      }
    }

    function df(ff, tf) {
      if (nf) return !1;
      switch (ff) {
        case bf.N.MouseDown:
        case bf.N.MouseUp:
        case bf.N.TouchStart:
        case bf.N.TouchEnd:
        case bf.N.TouchCancel:
        case bf.N.TouchButton:
          return !0;
        case bf.N.KeyDown:
        case bf.N.KeyUp:
          return 0 === (tf & ef.h.Repeat) && !(0, Lf.g)(document.activeElement);
        default:
          return !1
      }
    }

    function sf(ff) {
      Ef || (Ef = !0, queueMicrotask((() => {
        Ef = !1, ff()
      })))
    }
  },
  42179: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    const bf = 2e3
  },
  42194: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      i: () => Lf,
      k: () => ef
    });
    let bf = null;

    function ef(ff) {
      bf = ff
    }

    function Lf(ff) {
      bf === ff && (bf = null)
    }

    function nf() {
      var ff;
      null === (ff = bf) || void 0 === ff || ff()
    }
  },
  42071: (ff, tf, If) => {
    function bf(ff, tf) {
      if (!Object.prototype.hasOwnProperty.call(ff, tf)) throw new TypeError("attempted to use private field on non-instance");
      return ff
    }
    If.d(tf, {
      d: () => bf
    })
  },
  42078: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef
    });
    var bf = 0;

    function ef(ff) {
      return "__private_" + bf++ + "_" + ff
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);