export const id = 331;
export const ids = [331];
export const modules = {
  43343: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      e: () => vY
    });
    let lY = Number.NEGATIVE_INFINITY;

    function HY() {
      lY = performance.now()
    }

    function vY(YY, QY) {
      return QY - lY <= YY
    }
  },
  43310: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY
    });
    const lY = {
      stop: () => lY,
      fade: () => lY,
      rate: () => lY,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => lY,
      setPannerAttr: () => lY,
      setPosition: () => lY,
      setMuffle: () => lY
    }
  },
  43352: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY,
      f: () => yY,
      i: () => VY
    });
    var lY = bY(7463),
      HY = bY(4127),
      vY = bY(7484);
    let qY = !1,
      BY = !1;

    function VY(YY) {
      qY = !0;
      try {
        YY()
      } finally {
        qY = !1
      }
    }

    function yY(YY, QY) {
      if (qY) return !1;
      switch (YY) {
        case lY.J.MouseDown:
        case lY.J.MouseUp:
        case lY.J.TouchStart:
        case lY.J.TouchEnd:
        case lY.J.TouchCancel:
        case lY.J.TouchButton:
          return !0;
        case lY.J.KeyDown:
        case lY.J.KeyUp:
          return 0 === (QY & HY.e.Repeat) && !(0, vY.d)(document.activeElement);
        default:
          return !1
      }
    }

    function pY(YY) {
      BY || (BY = !0, queueMicrotask((() => {
        BY = !1, YY()
      })))
    }
  },
  43447: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = 2e3
  },
  43458: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      g: () => vY,
      h: () => HY
    });
    let lY = null;

    function HY(YY) {
      lY = YY
    }

    function vY(YY) {
      lY === YY && (lY = null)
    }

    function qY() {
      var YY;
      null === (YY = lY) || void 0 === YY || YY()
    }
  },
  43319: (YY, QY, bY) => {
    function lY(YY, QY) {
      if (!Object.prototype.hasOwnProperty.call(YY, QY)) throw new TypeError("attempted to use private field on non-instance");
      return YY
    }
    bY.d(QY, {
      e: () => lY
    })
  },
  43327: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    var lY = 0;

    function HY(YY) {
      return "__private_" + lY++ + "_" + YY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);