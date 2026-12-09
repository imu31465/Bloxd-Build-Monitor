export const id = 344;
export const ids = [344];
export const modules = {
  45206: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      e: () => ae
    });
    let le = Number.NEGATIVE_INFINITY;

    function Me() {
      le = performance.now()
    }

    function ae(ee, Qe) {
      return Qe - le <= ee
    }
  },
  45183: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    const le = {
      stop: () => le,
      fade: () => le,
      rate: () => le,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => le,
      setPannerAttr: () => le,
      setPosition: () => le,
      setMuffle: () => le
    }
  },
  45212: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe,
      f: () => re,
      j: () => Ye
    });
    var le = je(6839),
      Me = je(3845),
      ae = je(6856);
    let Re = !1,
      ne = !1;

    function Ye(ee) {
      Re = !0;
      try {
        ee()
      } finally {
        Re = !1
      }
    }

    function re(ee, Qe) {
      if (Re) return !1;
      switch (ee) {
        case le.F.MouseDown:
        case le.F.MouseUp:
        case le.F.TouchStart:
        case le.F.TouchEnd:
        case le.F.TouchCancel:
        case le.F.TouchButton:
          return !0;
        case le.F.KeyDown:
        case le.F.KeyUp:
          return 0 === (Qe & Me.g.Repeat) && !(0, ae.g)(document.activeElement);
        default:
          return !1
      }
    }

    function oe(ee) {
      ne || (ne = !0, queueMicrotask((() => {
        ne = !1, ee()
      })))
    }
  },
  45266: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = 2e3
  },
  45273: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      g: () => ae,
      h: () => Me
    });
    let le = null;

    function Me(ee) {
      le = ee
    }

    function ae(ee) {
      le === ee && (le = null)
    }

    function Re() {
      var ee;
      null === (ee = le) || void 0 === ee || ee()
    }
  },
  45192: (ee, Qe, je) => {
    function le(ee, Qe) {
      if (!Object.prototype.hasOwnProperty.call(ee, Qe)) throw new TypeError("attempted to use private field on non-instance");
      return ee
    }
    je.d(Qe, {
      e: () => le
    })
  },
  45197: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = 0;

    function Me(ee) {
      return "__private_" + le++ + "_" + ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);