export const id = 355;
export const ids = [355];
export const modules = {
  44090: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      g: () => Qk
    });
    let rk = Number.NEGATIVE_INFINITY;

    function Yk() {
      rk = performance.now()
    }

    function Qk(kk, Rk) {
      return Rk - rk <= kk
    }
  },
  44075: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    const rk = {
      stop: () => rk,
      fade: () => rk,
      rate: () => rk,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => rk,
      setPannerAttr: () => rk,
      setPosition: () => rk,
      setMuffle: () => rk
    }
  },
  44097: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Uk,
      g: () => yk,
      i: () => ck
    });
    var rk = jk(7802),
      Yk = jk(4281),
      Qk = jk(7683);
    let wk = !1,
      Tk = !1;

    function ck(kk) {
      wk = !0;
      try {
        kk()
      } finally {
        wk = !1
      }
    }

    function yk(kk, Rk) {
      if (wk) return !1;
      switch (kk) {
        case rk.M.MouseDown:
        case rk.M.MouseUp:
        case rk.M.TouchStart:
        case rk.M.TouchEnd:
        case rk.M.TouchCancel:
        case rk.M.TouchButton:
          return !0;
        case rk.M.KeyDown:
        case rk.M.KeyUp:
          return 0 === (Rk & Yk.f.Repeat) && !(0, Qk.d)(document.activeElement);
        default:
          return !1
      }
    }

    function Uk(kk) {
      Tk || (Tk = !0, queueMicrotask((() => {
        Tk = !1, kk()
      })))
    }
  },
  44193: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    const rk = 2e3
  },
  44208: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      f: () => Qk,
      i: () => Yk
    });
    let rk = null;

    function Yk(kk) {
      rk = kk
    }

    function Qk(kk) {
      rk === kk && (rk = null)
    }

    function wk() {
      var kk;
      null === (kk = rk) || void 0 === kk || kk()
    }
  },
  44077: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      if (!Object.prototype.hasOwnProperty.call(kk, Rk)) throw new TypeError("attempted to use private field on non-instance");
      return kk
    }
    jk.d(Rk, {
      c: () => rk
    })
  },
  44081: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = 0;

    function Yk(kk) {
      return "__private_" + rk++ + "_" + kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);