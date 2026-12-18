export const id = 355;
export const ids = [355];
export const modules = {
  43930: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      h: () => ye
    });
    let Me = Number.NEGATIVE_INFINITY;

    function qe() {
      Me = performance.now()
    }

    function ye(ee, Pe) {
      return Pe - Me <= ee
    }
  },
  43897: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = {
      stop: () => Me,
      fade: () => Me,
      rate: () => Me,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Me,
      setPannerAttr: () => Me,
      setPosition: () => Me,
      setMuffle: () => Me
    }
  },
  43936: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Qe,
      d: () => se,
      f: () => le
    });
    var Me = Ne(7850),
      qe = Ne(4223),
      ye = Ne(7721);
    let Ye = !1,
      te = !1;

    function le(ee) {
      Ye = !0;
      try {
        ee()
      } finally {
        Ye = !1
      }
    }

    function se(ee, Pe) {
      if (Ye) return !1;
      switch (ee) {
        case Me.M.MouseDown:
        case Me.M.MouseUp:
        case Me.M.TouchStart:
        case Me.M.TouchEnd:
        case Me.M.TouchCancel:
        case Me.M.TouchButton:
          return !0;
        case Me.M.KeyDown:
        case Me.M.KeyUp:
          return 0 === (Pe & qe.d.Repeat) && !(0, ye.g)(document.activeElement);
        default:
          return !1
      }
    }

    function Qe(ee) {
      te || (te = !0, queueMicrotask((() => {
        te = !1, ee()
      })))
    }
  },
  44022: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me
    });
    const Me = 2e3
  },
  44032: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      f: () => ye,
      g: () => qe
    });
    let Me = null;

    function qe(ee) {
      Me = ee
    }

    function ye(ee) {
      Me === ee && (Me = null)
    }

    function Ye() {
      var ee;
      null === (ee = Me) || void 0 === ee || ee()
    }
  },
  43904: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      if (!Object.prototype.hasOwnProperty.call(ee, Pe)) throw new TypeError("attempted to use private field on non-instance");
      return ee
    }
    Ne.d(Pe, {
      c: () => Me
    })
  },
  43913: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = 0;

    function qe(ee) {
      return "__private_" + Me++ + "_" + ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);