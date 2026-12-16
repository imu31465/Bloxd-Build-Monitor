export const id = 351;
export const ids = [351];
export const modules = {
  43891: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      c: () => uw
    });
    let Fw = Number.NEGATIVE_INFINITY;

    function Dw() {
      Fw = performance.now()
    }

    function uw(ww, Pw) {
      return Pw - Fw <= ww
    }
  },
  43858: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw
    });
    const Fw = {
      stop: () => Fw,
      fade: () => Fw,
      rate: () => Fw,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Fw,
      setPannerAttr: () => Fw,
      setPosition: () => Fw,
      setMuffle: () => Fw
    }
  },
  43897: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw,
      g: () => Lw,
      k: () => ow
    });
    var Fw = Uw(7782),
      Dw = Uw(4302),
      uw = Uw(7651);
    let jw = !1,
      pw = !1;

    function ow(ww) {
      jw = !0;
      try {
        ww()
      } finally {
        jw = !1
      }
    }

    function Lw(ww, Pw) {
      if (jw) return !1;
      switch (ww) {
        case Fw.M.MouseDown:
        case Fw.M.MouseUp:
        case Fw.M.TouchStart:
        case Fw.M.TouchEnd:
        case Fw.M.TouchCancel:
        case Fw.M.TouchButton:
          return !0;
        case Fw.M.KeyDown:
        case Fw.M.KeyUp:
          return 0 === (Pw & Dw.h.Repeat) && !(0, uw.c)(document.activeElement);
        default:
          return !1
      }
    }

    function Kw(ww) {
      pw || (pw = !0, queueMicrotask((() => {
        pw = !1, ww()
      })))
    }
  },
  43996: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw
    });
    const Fw = 2e3
  },
  44009: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => uw,
      f: () => Dw
    });
    let Fw = null;

    function Dw(ww) {
      Fw = ww
    }

    function uw(ww) {
      Fw === ww && (Fw = null)
    }

    function jw() {
      var ww;
      null === (ww = Fw) || void 0 === ww || ww()
    }
  },
  43864: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      if (!Object.prototype.hasOwnProperty.call(ww, Pw)) throw new TypeError("attempted to use private field on non-instance");
      return ww
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  },
  43868: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = 0;

    function Dw(ww) {
      return "__private_" + Fw++ + "_" + ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);