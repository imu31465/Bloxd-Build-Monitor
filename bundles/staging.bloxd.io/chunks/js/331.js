export const id = 331;
export const ids = [331];
export const modules = {
  43038: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => zO
    });
    let kO = Number.NEGATIVE_INFINITY;

    function LO() {
      kO = performance.now()
    }

    function zO(OO, yO) {
      return yO - kO <= OO
    }
  },
  43009: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO
    });
    const kO = {
      stop: () => kO,
      fade: () => kO,
      rate: () => kO,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => kO,
      setPannerAttr: () => kO,
      setPosition: () => kO,
      setMuffle: () => kO
    }
  },
  43046: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      g: () => HO,
      i: () => BO
    });
    var kO = EO(7271),
      LO = EO(4041),
      zO = EO(7286);
    let nO = !1,
      dO = !1;

    function BO(OO) {
      nO = !0;
      try {
        OO()
      } finally {
        nO = !1
      }
    }

    function HO(OO, yO) {
      if (nO) return !1;
      switch (OO) {
        case kO.M.MouseDown:
        case kO.M.MouseUp:
        case kO.M.TouchStart:
        case kO.M.TouchEnd:
        case kO.M.TouchCancel:
        case kO.M.TouchButton:
          return !0;
        case kO.M.KeyDown:
        case kO.M.KeyUp:
          return 0 === (yO & LO.g.Repeat) && !(0, zO.e)(document.activeElement);
        default:
          return !1
      }
    }

    function QO(OO) {
      dO || (dO = !0, queueMicrotask((() => {
        dO = !1, OO()
      })))
    }
  },
  43138: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO
    });
    const kO = 2e3
  },
  43152: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      d: () => zO,
      h: () => LO
    });
    let kO = null;

    function LO(OO) {
      kO = OO
    }

    function zO(OO) {
      kO === OO && (kO = null)
    }

    function nO() {
      var OO;
      null === (OO = kO) || void 0 === OO || OO()
    }
  },
  43015: (OO, yO, EO) => {
    function kO(OO, yO) {
      if (!Object.prototype.hasOwnProperty.call(OO, yO)) throw new TypeError("attempted to use private field on non-instance");
      return OO
    }
    EO.d(yO, {
      e: () => kO
    })
  },
  43021: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = 0;

    function LO(OO) {
      return "__private_" + kO++ + "_" + OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);