export const id = 324;
export const ids = [324];
export const modules = {
  42051: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      g: () => rT
    });
    let dT = Number.NEGATIVE_INFINITY;

    function yT() {
      dT = performance.now()
    }

    function rT(TT, wT) {
      return wT - dT <= TT
    }
  },
  42029: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    const dT = {
      stop: () => dT,
      fade: () => dT,
      rate: () => dT,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => dT,
      setPannerAttr: () => dT,
      setPosition: () => dT,
      setMuffle: () => dT
    }
  },
  42054: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      h: () => oT,
      l: () => GT
    });
    var dT = NT(7252),
      yT = NT(4046),
      rT = NT(7264);
    let xT = !1,
      YT = !1;

    function GT(TT) {
      xT = !0;
      try {
        TT()
      } finally {
        xT = !1
      }
    }

    function oT(TT, wT) {
      if (xT) return !1;
      switch (TT) {
        case dT.Q.MouseDown:
        case dT.Q.MouseUp:
        case dT.Q.TouchStart:
        case dT.Q.TouchEnd:
        case dT.Q.TouchCancel:
        case dT.Q.TouchButton:
          return !0;
        case dT.Q.KeyDown:
        case dT.Q.KeyUp:
          return 0 === (wT & yT.d.Repeat) && !(0, rT.f)(document.activeElement);
        default:
          return !1
      }
    }

    function VT(TT) {
      YT || (YT = !0, queueMicrotask((() => {
        YT = !1, TT()
      })))
    }
  },
  42141: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = 2e3
  },
  42149: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      d: () => rT,
      e: () => yT
    });
    let dT = null;

    function yT(TT) {
      dT = TT
    }

    function rT(TT) {
      dT === TT && (dT = null)
    }

    function xT() {
      var TT;
      null === (TT = dT) || void 0 === TT || TT()
    }
  },
  42031: (TT, wT, NT) => {
    function dT(TT, wT) {
      if (!Object.prototype.hasOwnProperty.call(TT, wT)) throw new TypeError("attempted to use private field on non-instance");
      return TT
    }
    NT.d(wT, {
      c: () => dT
    })
  },
  42038: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT
    });
    var dT = 0;

    function yT(TT) {
      return "__private_" + dT++ + "_" + TT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);