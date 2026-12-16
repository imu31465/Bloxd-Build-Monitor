export const id = 351;
export const ids = [351];
export const modules = {
  44405: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      d: () => mI
    });
    let pI = Number.NEGATIVE_INFINITY;

    function rI() {
      pI = performance.now()
    }

    function mI(II, JI) {
      return JI - pI <= II
    }
  },
  44385: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI
    });
    const pI = {
      stop: () => pI,
      fade: () => pI,
      rate: () => pI,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => pI,
      setPannerAttr: () => pI,
      setPosition: () => pI,
      setMuffle: () => pI
    }
  },
  44411: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      i: () => MI,
      m: () => wI
    });
    var pI = iI(7864),
      rI = iI(4343),
      mI = iI(7724);
    let EI = !1,
      gI = !1;

    function wI(II) {
      EI = !0;
      try {
        II()
      } finally {
        EI = !1
      }
    }

    function MI(II, JI) {
      if (EI) return !1;
      switch (II) {
        case pI.L.MouseDown:
        case pI.L.MouseUp:
        case pI.L.TouchStart:
        case pI.L.TouchEnd:
        case pI.L.TouchCancel:
        case pI.L.TouchButton:
          return !0;
        case pI.L.KeyDown:
        case pI.L.KeyUp:
          return 0 === (JI & rI.e.Repeat) && !(0, mI.e)(document.activeElement);
        default:
          return !1
      }
    }

    function uI(II) {
      gI || (gI = !0, queueMicrotask((() => {
        gI = !1, II()
      })))
    }
  },
  44494: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI
    });
    const pI = 2e3
  },
  44501: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      c: () => mI,
      g: () => rI
    });
    let pI = null;

    function rI(II) {
      pI = II
    }

    function mI(II) {
      pI === II && (pI = null)
    }

    function EI() {
      var II;
      null === (II = pI) || void 0 === II || II()
    }
  },
  44388: (II, JI, iI) => {
    function pI(II, JI) {
      if (!Object.prototype.hasOwnProperty.call(II, JI)) throw new TypeError("attempted to use private field on non-instance");
      return II
    }
    iI.d(JI, {
      e: () => pI
    })
  },
  44390: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = 0;

    function rI(II) {
      return "__private_" + pI++ + "_" + II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);