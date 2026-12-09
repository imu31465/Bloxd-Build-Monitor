export const id = 348;
export const ids = [348];
export const modules = {
  45595: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At
    });
    let Lt = Number.NEGATIVE_INFINITY;

    function Rt() {
      Lt = performance.now()
    }

    function At(tt, pt) {
      return pt - Lt <= tt
    }
  },
  45560: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = {
      stop: () => Lt,
      fade: () => Lt,
      rate: () => Lt,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Lt,
      setPannerAttr: () => Lt,
      setPosition: () => Lt,
      setMuffle: () => Lt
    }
  },
  45604: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => kt,
      h: () => et,
      i: () => Gt
    });
    var Lt = ht(7145),
      Rt = ht(3914),
      At = ht(7160);
    let bt = !1,
      Ut = !1;

    function Gt(tt) {
      bt = !0;
      try {
        tt()
      } finally {
        bt = !1
      }
    }

    function et(tt, pt) {
      if (bt) return !1;
      switch (tt) {
        case Lt.N.MouseDown:
        case Lt.N.MouseUp:
        case Lt.N.TouchStart:
        case Lt.N.TouchEnd:
        case Lt.N.TouchCancel:
        case Lt.N.TouchButton:
          return !0;
        case Lt.N.KeyDown:
        case Lt.N.KeyUp:
          return 0 === (pt & Rt.e.Repeat) && !(0, At.f)(document.activeElement);
        default:
          return !1
      }
    }

    function kt(tt) {
      Ut || (Ut = !0, queueMicrotask((() => {
        Ut = !1, tt()
      })))
    }
  },
  45653: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    const Lt = 2e3
  },
  45655: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      d: () => At,
      e: () => Rt
    });
    let Lt = null;

    function Rt(tt) {
      Lt = tt
    }

    function At(tt) {
      Lt === tt && (Lt = null)
    }

    function bt() {
      var tt;
      null === (tt = Lt) || void 0 === tt || tt()
    }
  },
  45568: (tt, pt, ht) => {
    function Lt(tt, pt) {
      if (!Object.prototype.hasOwnProperty.call(tt, pt)) throw new TypeError("attempted to use private field on non-instance");
      return tt
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  45576: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = 0;

    function Rt(tt) {
      return "__private_" + Lt++ + "_" + tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);