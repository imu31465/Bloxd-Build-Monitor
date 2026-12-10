export const id = 348;
export const ids = [348];
export const modules = {
  45225: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      g: () => cs
    });
    let us = Number.NEGATIVE_INFINITY;

    function ns() {
      us = performance.now()
    }

    function cs(ss, ws) {
      return ws - us <= ss
    }
  },
  45197: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
      stop: () => us,
      fade: () => us,
      rate: () => us,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => us,
      setPannerAttr: () => us,
      setPosition: () => us,
      setMuffle: () => us
    }
  },
  45227: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      f: () => os,
      j: () => bs
    });
    var us = Gs(7080),
      ns = Gs(3853),
      cs = Gs(7093);
    let Es = !1,
      Ks = !1;

    function bs(ss) {
      Es = !0;
      try {
        ss()
      } finally {
        Es = !1
      }
    }

    function os(ss, ws) {
      if (Es) return !1;
      switch (ss) {
        case us.N.MouseDown:
        case us.N.MouseUp:
        case us.N.TouchStart:
        case us.N.TouchEnd:
        case us.N.TouchCancel:
        case us.N.TouchButton:
          return !0;
        case us.N.KeyDown:
        case us.N.KeyUp:
          return 0 === (ws & ns.h.Repeat) && !(0, cs.e)(document.activeElement);
        default:
          return !1
      }
    }

    function Zs(ss) {
      Ks || (Ks = !0, queueMicrotask((() => {
        Ks = !1, ss()
      })))
    }
  },
  45284: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = 2e3
  },
  45286: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => cs,
      f: () => ns
    });
    let us = null;

    function ns(ss) {
      us = ss
    }

    function cs(ss) {
      us === ss && (us = null)
    }

    function Es() {
      var ss;
      null === (ss = us) || void 0 === ss || ss()
    }
  },
  45201: (ss, ws, Gs) => {
    function us(ss, ws) {
      if (!Object.prototype.hasOwnProperty.call(ss, ws)) throw new TypeError("attempted to use private field on non-instance");
      return ss
    }
    Gs.d(ws, {
      d: () => us
    })
  },
  45210: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = 0;

    function ns(ss) {
      return "__private_" + us++ + "_" + ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);