export const id = 353;
export const ids = [353];
export const modules = {
  44006: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO,
      h: () => HO
    });
    let TO = Number.NEGATIVE_INFINITY;

    function SO() {
      TO = performance.now()
    }

    function HO(OO, DO) {
      return DO - TO <= OO
    }
  },
  43978: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
      stop: () => TO,
      fade: () => TO,
      rate: () => TO,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => TO,
      setPannerAttr: () => TO,
      setPosition: () => TO,
      setMuffle: () => TO
    }
  },
  44009: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      f: () => aO,
      g: () => kO
    });
    var TO = MO(7740),
      SO = MO(4205),
      HO = MO(7615);
    let IO = !1,
      uO = !1;

    function kO(OO) {
      IO = !0;
      try {
        OO()
      } finally {
        IO = !1
      }
    }

    function aO(OO, DO) {
      if (IO) return !1;
      switch (OO) {
        case TO.L.MouseDown:
        case TO.L.MouseUp:
        case TO.L.TouchStart:
        case TO.L.TouchEnd:
        case TO.L.TouchCancel:
        case TO.L.TouchButton:
          return !0;
        case TO.L.KeyDown:
        case TO.L.KeyUp:
          return 0 === (DO & SO.f.Repeat) && !(0, HO.h)(document.activeElement);
        default:
          return !1
      }
    }

    function QO(OO) {
      uO || (uO = !0, queueMicrotask((() => {
        uO = !1, OO()
      })))
    }
  },
  44103: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = 2e3
  },
  44111: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      e: () => HO,
      i: () => SO
    });
    let TO = null;

    function SO(OO) {
      TO = OO
    }

    function HO(OO) {
      TO === OO && (TO = null)
    }

    function IO() {
      var OO;
      null === (OO = TO) || void 0 === OO || OO()
    }
  },
  43985: (OO, DO, MO) => {
    function TO(OO, DO) {
      if (!Object.prototype.hasOwnProperty.call(OO, DO)) throw new TypeError("attempted to use private field on non-instance");
      return OO
    }
    MO.d(DO, {
      b: () => TO
    })
  },
  43989: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = 0;

    function SO(OO) {
      return "__private_" + TO++ + "_" + OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);