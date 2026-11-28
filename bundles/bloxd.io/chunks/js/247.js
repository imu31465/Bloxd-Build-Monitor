export const id = 247;
export const ids = [247];
export const modules = {
  40661: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      d: () => WJ
    });
    var eJ = cJ(18);
    let sJ = !1;

    function nJ() {
      return sJ
    }

    function WJ(JJ) {
      sJ !== JJ && (sJ = JJ, eJ.j.ph("replayViewer|videoExportChanged"))
    }
  },
  38026: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      i: () => iJ,
      l: () => RJ,
      p: () => hJ
    });
    var eJ = cJ(378),
      sJ = cJ(685),
      nJ = cJ(693),
      WJ = cJ(31);
    const PJ = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      xJ = "playSessionGameNameWithVariation",
      FJ = "wasMatchmakePlayer";

    function iJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m;
      (0, nJ.f)(JJ, PJ)
    }

    function hJ() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m).setItem(FJ, !0)
    }

    function SJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m;
      return (0, nJ.c)(JJ, PJ)
    }

    function RJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WJ.m;
      const cJ = (0, nJ.c)(ZJ, PJ),
        iJ = function(JJ) {
          const ZJ = JJ.getItem(xJ);
          return "string" !== typeof ZJ ? null : ZJ
        }(ZJ),
        hJ = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m).getItem(FJ)
        }(ZJ);
      let SJ;
      return SJ = null !== cJ && null !== iJ && (0, nJ.d)(ZJ, PJ) && function(JJ, ZJ, cJ) {
          const sJ = (0, eJ.cc)(JJ),
            nJ = (0, eJ.cc)(ZJ),
            WJ = (0, eJ._b)(JJ),
            PJ = (0, eJ._b)(ZJ);
          return !(sJ !== nJ || !cJ) || sJ === nJ && WJ === PJ
        }(iJ, JJ, hJ) ? cJ : (0, sJ.f)(), (0, nJ.h)(ZJ, PJ, SJ), ZJ.setItem(xJ, JJ),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : WJ.m).removeItem(FJ)
        }(ZJ), SJ
    }
  },
  42894: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => iJ,
      f: () => WJ,
      i: () => xJ,
      l: () => nJ,
      m: () => PJ,
      q: () => FJ
    });
    let eJ = null,
      sJ = null;

    function nJ(JJ, ZJ) {
      return eJ = JJ, sJ = null, PJ(ZJ), () => {
        eJ === JJ && (eJ = null, sJ = null)
      }
    }

    function WJ() {
      return null === sJ ? null : {
        ...sJ
      }
    }

    function PJ(JJ) {
      var ZJ;
      null !== (ZJ = eJ) && void 0 !== ZJ && ZJ(JJ) && (sJ = {
        ...JJ
      })
    }

    function xJ() {
      return "undefined" === typeof location ? null : function(JJ) {
        const ZJ = new URLSearchParams(JJ).get("renderDistanceMax");
        if (null === ZJ || !/^\d{1,2}$/.test(ZJ)) return null;
        const cJ = Number(ZJ);
        return cJ >= 1 && cJ <= 64 ? cJ : null
      }(location.search)
    }

    function FJ(JJ, ZJ) {
      return null === ZJ ? JJ : {
        horizontal: Math.min(JJ.horizontal, ZJ),
        vertical: JJ.vertical
      }
    }

    function iJ(JJ, ZJ) {
      return null === ZJ ? JJ : FJ(null !== JJ && void 0 !== JJ ? JJ : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ZJ)
    }
  },
  42905: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      h: () => nJ
    });
    let eJ = null;

    function sJ(JJ, ZJ) {
      eJ = {
        conn: JJ,
        reason: ZJ
      }
    }

    function nJ(JJ) {
      var ZJ;
      const cJ = (null === (ZJ = eJ) || void 0 === ZJ ? void 0 : ZJ.conn) === JJ ? eJ.reason : null;
      return eJ = null, cJ
    }
  },
  37761: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      e: () => xJ,
      i: () => PJ,
      l: () => FJ
    });
    var eJ = cJ(2094);
    let sJ = null,
      nJ = 0;
    const WJ = new Set;

    function PJ() {
      return sJ
    }

    function xJ() {
      return nJ
    }

    function FJ(JJ) {
      sJ = JJ, nJ++, (0, eJ.d)();
      for (const ZJ of WJ) ZJ()
    }

    function iJ(JJ) {
      WJ.add(JJ)
    }
  },
  42960: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      f: () => sJ
    });
    let eJ = {
      fire: () => {},
      close: () => {}
    };

    function sJ(JJ) {
      eJ = JJ
    }

    function nJ() {
      return eJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);