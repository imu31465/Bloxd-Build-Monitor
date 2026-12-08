export const id = 344;
export const ids = [344];
export const modules = {
  45283: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      h: () => sP
    });
    let AP = Number.NEGATIVE_INFINITY;

    function fP() {
      AP = performance.now()
    }

    function sP(PP, JP) {
      return JP - AP <= PP
    }
  },
  45260: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    const AP = {
      stop: () => AP,
      fade: () => AP,
      rate: () => AP,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => AP,
      setPannerAttr: () => AP,
      setPosition: () => AP,
      setMuffle: () => AP
    }
  },
  45288: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP,
      c: () => wP,
      d: () => lP
    });
    var AP = RP(6854),
      fP = RP(3827),
      sP = RP(6872);
    let SP = !1,
      GP = !1;

    function lP(PP) {
      SP = !0;
      try {
        PP()
      } finally {
        SP = !1
      }
    }

    function wP(PP, JP) {
      if (SP) return !1;
      switch (PP) {
        case AP.N.MouseDown:
        case AP.N.MouseUp:
        case AP.N.TouchStart:
        case AP.N.TouchEnd:
        case AP.N.TouchCancel:
        case AP.N.TouchButton:
          return !0;
        case AP.N.KeyDown:
        case AP.N.KeyUp:
          return 0 === (JP & fP.e.Repeat) && !(0, sP.c)(document.activeElement);
        default:
          return !1
      }
    }

    function IP(PP) {
      GP || (GP = !0, queueMicrotask((() => {
        GP = !1, PP()
      })))
    }
  },
  45365: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    const AP = 2e3
  },
  45374: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      h: () => sP,
      k: () => fP
    });
    let AP = null;

    function fP(PP) {
      AP = PP
    }

    function sP(PP) {
      AP === PP && (AP = null)
    }

    function SP() {
      var PP;
      null === (PP = AP) || void 0 === PP || PP()
    }
  },
  45267: (PP, JP, RP) => {
    function AP(PP, JP) {
      if (!Object.prototype.hasOwnProperty.call(PP, JP)) throw new TypeError("attempted to use private field on non-instance");
      return PP
    }
    RP.d(JP, {
      c: () => AP
    })
  },
  45271: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = 0;

    function fP(PP) {
      return "__private_" + AP++ + "_" + PP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);