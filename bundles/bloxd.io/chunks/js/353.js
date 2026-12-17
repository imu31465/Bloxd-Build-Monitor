export const id = 353;
export const ids = [353];
export const modules = {
  44345: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      d: () => OU
    });
    let nU = Number.NEGATIVE_INFINITY;

    function FU() {
      nU = performance.now()
    }

    function OU(UU, jU) {
      return jU - nU <= UU
    }
  },
  44317: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU
    });
    const nU = {
      stop: () => nU,
      fade: () => nU,
      rate: () => nU,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => nU,
      setPannerAttr: () => nU,
      setPosition: () => nU,
      setMuffle: () => nU
    }
  },
  44347: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      f: () => wU,
      g: () => TU
    });
    var nU = eU(7970),
      FU = eU(4301),
      OU = eU(7849);
    let pU = !1,
      KU = !1;

    function TU(UU) {
      pU = !0;
      try {
        UU()
      } finally {
        pU = !1
      }
    }

    function wU(UU, jU) {
      if (pU) return !1;
      switch (UU) {
        case nU.O.MouseDown:
        case nU.O.MouseUp:
        case nU.O.TouchStart:
        case nU.O.TouchEnd:
        case nU.O.TouchCancel:
        case nU.O.TouchButton:
          return !0;
        case nU.O.KeyDown:
        case nU.O.KeyUp:
          return 0 === (jU & FU.h.Repeat) && !(0, OU.f)(document.activeElement);
        default:
          return !1
      }
    }

    function qU(UU) {
      KU || (KU = !0, queueMicrotask((() => {
        KU = !1, UU()
      })))
    }
  },
  44434: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = 2e3
  },
  44447: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      h: () => OU,
      k: () => FU
    });
    let nU = null;

    function FU(UU) {
      nU = UU
    }

    function OU(UU) {
      nU === UU && (nU = null)
    }

    function pU() {
      var UU;
      null === (UU = nU) || void 0 === UU || UU()
    }
  },
  44326: (UU, jU, eU) => {
    function nU(UU, jU) {
      if (!Object.prototype.hasOwnProperty.call(UU, jU)) throw new TypeError("attempted to use private field on non-instance");
      return UU
    }
    eU.d(jU, {
      d: () => nU
    })
  },
  44330: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = 0;

    function FU(UU) {
      return "__private_" + nU++ + "_" + UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);