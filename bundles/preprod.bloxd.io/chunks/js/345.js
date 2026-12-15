export const id = 345;
export const ids = [345];
export const modules = {
  44033: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD,
      d: () => UD
    });
    let kD = Number.NEGATIVE_INFINITY;

    function sD() {
      kD = performance.now()
    }

    function UD(DD, JD) {
      return JD - kD <= DD
    }
  },
  44009: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    const kD = {
      stop: () => kD,
      fade: () => kD,
      rate: () => kD,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => kD,
      setPannerAttr: () => kD,
      setPosition: () => kD,
      setMuffle: () => kD
    }
  },
  44037: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      e: () => pD,
      i: () => uD
    });
    var kD = FD(7546),
      sD = FD(4121),
      UD = FD(7563);
    let xD = !1,
      dD = !1;

    function uD(DD) {
      xD = !0;
      try {
        DD()
      } finally {
        xD = !1
      }
    }

    function pD(DD, JD) {
      if (xD) return !1;
      switch (DD) {
        case kD.Q.MouseDown:
        case kD.Q.MouseUp:
        case kD.Q.TouchStart:
        case kD.Q.TouchEnd:
        case kD.Q.TouchCancel:
        case kD.Q.TouchButton:
          return !0;
        case kD.Q.KeyDown:
        case kD.Q.KeyUp:
          return 0 === (JD & sD.f.Repeat) && !(0, UD.d)(document.activeElement);
        default:
          return !1
      }
    }

    function zD(DD) {
      dD || (dD = !0, queueMicrotask((() => {
        dD = !1, DD()
      })))
    }
  },
  44120: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    const kD = 2e3
  },
  44131: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      d: () => UD,
      g: () => sD
    });
    let kD = null;

    function sD(DD) {
      kD = DD
    }

    function UD(DD) {
      kD === DD && (kD = null)
    }

    function xD() {
      var DD;
      null === (DD = kD) || void 0 === DD || DD()
    }
  },
  44015: (DD, JD, FD) => {
    function kD(DD, JD) {
      if (!Object.prototype.hasOwnProperty.call(DD, JD)) throw new TypeError("attempted to use private field on non-instance");
      return DD
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  44018: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = 0;

    function sD(DD) {
      return "__private_" + kD++ + "_" + DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);