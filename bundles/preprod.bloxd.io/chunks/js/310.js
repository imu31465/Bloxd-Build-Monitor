export const id = 310;
export const ids = [310];
export const modules = {
  42124: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      e: () => Vr
    });
    let mr = Number.NEGATIVE_INFINITY;

    function xr() {
      mr = performance.now()
    }

    function Vr(rr, Wr) {
      return Wr - mr <= rr
    }
  },
  42097: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = {
      stop: () => mr,
      fade: () => mr,
      rate: () => mr,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => mr,
      setPannerAttr: () => mr,
      setPosition: () => mr,
      setMuffle: () => mr
    }
  },
  42130: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Xr,
      g: () => gr,
      k: () => Rr
    });
    var mr = or(7003),
      xr = or(3903),
      Vr = or(7020);
    let Zr = !1,
      dr = !1;

    function Rr(rr) {
      Zr = !0;
      try {
        rr()
      } finally {
        Zr = !1
      }
    }

    function gr(rr, Wr) {
      if (Zr) return !1;
      switch (rr) {
        case mr.I.MouseDown:
        case mr.I.MouseUp:
        case mr.I.TouchStart:
        case mr.I.TouchEnd:
        case mr.I.TouchCancel:
        case mr.I.TouchButton:
          return !0;
        case mr.I.KeyDown:
        case mr.I.KeyUp:
          return 0 === (Wr & xr.e.Repeat) && !(0, Vr.g)(document.activeElement);
        default:
          return !1
      }
    }

    function Xr(rr) {
      dr || (dr = !0, queueMicrotask((() => {
        dr = !1, rr()
      })))
    }
  },
  42208: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr
    });
    const mr = 2e3
  },
  42223: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      f: () => Vr,
      i: () => xr
    });
    let mr = null;

    function xr(rr) {
      mr = rr
    }

    function Vr(rr) {
      mr === rr && (mr = null)
    }

    function Zr() {
      var rr;
      null === (rr = mr) || void 0 === rr || rr()
    }
  },
  42100: (rr, Wr, or) => {
    function mr(rr, Wr) {
      if (!Object.prototype.hasOwnProperty.call(rr, Wr)) throw new TypeError("attempted to use private field on non-instance");
      return rr
    }
    or.d(Wr, {
      d: () => mr
    })
  },
  42109: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    var mr = 0;

    function xr(rr) {
      return "__private_" + mr++ + "_" + rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);