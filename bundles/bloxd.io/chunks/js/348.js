export const id = 348;
export const ids = [348];
export const modules = {
  45500: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      i: () => VN
    });
    let tN = Number.NEGATIVE_INFINITY;

    function ON() {
      tN = performance.now()
    }

    function VN(NN, nN) {
      return nN - tN <= NN
    }
  },
  45468: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
      stop: () => tN,
      fade: () => tN,
      rate: () => tN,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => tN,
      setPannerAttr: () => tN,
      setPosition: () => tN,
      setMuffle: () => tN
    }
  },
  45502: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      e: () => FN,
      h: () => HN
    });
    var tN = eN(7217),
      ON = eN(3970),
      VN = eN(7235);
    let uN = !1,
      KN = !1;

    function HN(NN) {
      uN = !0;
      try {
        NN()
      } finally {
        uN = !1
      }
    }

    function FN(NN, nN) {
      if (uN) return !1;
      switch (NN) {
        case tN.I.MouseDown:
        case tN.I.MouseUp:
        case tN.I.TouchStart:
        case tN.I.TouchEnd:
        case tN.I.TouchCancel:
        case tN.I.TouchButton:
          return !0;
        case tN.I.KeyDown:
        case tN.I.KeyUp:
          return 0 === (nN & ON.i.Repeat) && !(0, VN.d)(document.activeElement);
        default:
          return !1
      }
    }

    function fN(NN) {
      KN || (KN = !0, queueMicrotask((() => {
        KN = !1, NN()
      })))
    }
  },
  45567: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    const tN = 2e3
  },
  45570: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      c: () => VN,
      d: () => ON
    });
    let tN = null;

    function ON(NN) {
      tN = NN
    }

    function VN(NN) {
      tN === NN && (tN = null)
    }

    function uN() {
      var NN;
      null === (NN = tN) || void 0 === NN || NN()
    }
  },
  45473: (NN, nN, eN) => {
    function tN(NN, nN) {
      if (!Object.prototype.hasOwnProperty.call(NN, nN)) throw new TypeError("attempted to use private field on non-instance");
      return NN
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  45477: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    var tN = 0;

    function ON(NN) {
      return "__private_" + tN++ + "_" + NN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);