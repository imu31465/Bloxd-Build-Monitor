export const id = 331;
export const ids = [331];
export const modules = {
  43097: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp,
      f: () => zp
    });
    let Zp = Number.NEGATIVE_INFINITY;

    function Tp() {
      Zp = performance.now()
    }

    function zp(pp, op) {
      return op - Zp <= pp
    }
  },
  43077: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = {
      stop: () => Zp,
      fade: () => Zp,
      rate: () => Zp,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Zp,
      setPannerAttr: () => Zp,
      setPosition: () => Zp,
      setMuffle: () => Zp
    }
  },
  43105: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      h: () => Bp,
      k: () => ap
    });
    var Zp = gp(7419),
      Tp = gp(4213),
      zp = gp(7443);
    let Op = !1,
      Dp = !1;

    function ap(pp) {
      Op = !0;
      try {
        pp()
      } finally {
        Op = !1
      }
    }

    function Bp(pp, op) {
      if (Op) return !1;
      switch (pp) {
        case Zp.M.MouseDown:
        case Zp.M.MouseUp:
        case Zp.M.TouchStart:
        case Zp.M.TouchEnd:
        case Zp.M.TouchCancel:
        case Zp.M.TouchButton:
          return !0;
        case Zp.M.KeyDown:
        case Zp.M.KeyUp:
          return 0 === (op & Tp.d.Repeat) && !(0, zp.g)(document.activeElement);
        default:
          return !1
      }
    }

    function Ip(pp) {
      Dp || (Dp = !0, queueMicrotask((() => {
        Dp = !1, pp()
      })))
    }
  },
  43193: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    const Zp = 2e3
  },
  43202: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      f: () => zp,
      i: () => Tp
    });
    let Zp = null;

    function Tp(pp) {
      Zp = pp
    }

    function zp(pp) {
      Zp === pp && (Zp = null)
    }

    function Op() {
      var pp;
      null === (pp = Zp) || void 0 === pp || pp()
    }
  },
  43080: (pp, op, gp) => {
    function Zp(pp, op) {
      if (!Object.prototype.hasOwnProperty.call(pp, op)) throw new TypeError("attempted to use private field on non-instance");
      return pp
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  43084: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    var Zp = 0;

    function Tp(pp) {
      return "__private_" + Zp++ + "_" + pp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);