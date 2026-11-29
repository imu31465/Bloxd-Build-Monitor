export const id = 247;
export const ids = [247];
export const modules = {
  40694: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      e: () => AX
    });
    var fX = CX(27);
    let aX = !1;

    function nX() {
      return aX
    }

    function AX(XX) {
      aX !== XX && (aX = XX, fX.j.ed("replayViewer|videoExportChanged"))
    }
  },
  37989: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => hX,
      f: () => cX,
      h: () => PX,
      j: () => dX
    });
    var fX = CX(395),
      aX = CX(720),
      nX = CX(729),
      AX = CX(34);
    const oX = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      iX = "playSessionGameNameWithVariation",
      LX = "wasMatchmakePlayer";

    function cX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m;
      (0, nX.h)(XX, oX)
    }

    function dX() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m).setItem(LX, !0)
    }

    function hX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m;
      return (0, nX.c)(XX, oX)
    }

    function PX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AX.m;
      const CX = (0, nX.c)(RX, oX),
        cX = function(XX) {
          const RX = XX.getItem(iX);
          return "string" !== typeof RX ? null : RX
        }(RX),
        dX = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m).getItem(LX)
        }(RX);
      let hX;
      return hX = null !== CX && null !== cX && (0, nX.f)(RX, oX) && function(XX, RX, CX) {
          const aX = (0, fX.jc)(XX),
            nX = (0, fX.jc)(RX),
            AX = (0, fX.hc)(XX),
            oX = (0, fX.hc)(RX);
          return !(aX !== nX || !CX) || aX === nX && AX === oX
        }(cX, XX, dX) ? CX : (0, aX.f)(), (0, nX.j)(RX, oX, hX), RX.setItem(iX, XX),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AX.m).removeItem(LX)
        }(RX), hX
    }
  },
  42947: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      e: () => AX,
      h: () => iX,
      k: () => nX,
      m: () => oX,
      n: () => LX
    });
    let fX = null,
      aX = null;

    function nX(XX, RX) {
      return fX = XX, aX = null, oX(RX), () => {
        fX === XX && (fX = null, aX = null)
      }
    }

    function AX() {
      return null === aX ? null : {
        ...aX
      }
    }

    function oX(XX) {
      var RX;
      null !== (RX = fX) && void 0 !== RX && RX(XX) && (aX = {
        ...XX
      })
    }

    function iX() {
      return "undefined" === typeof location ? null : function(XX) {
        const RX = new URLSearchParams(XX).get("renderDistanceMax");
        if (null === RX || !/^\d{1,2}$/.test(RX)) return null;
        const CX = Number(RX);
        return CX >= 1 && CX <= 64 ? CX : null
      }(location.search)
    }

    function LX(XX, RX) {
      return null === RX ? XX : {
        horizontal: Math.min(XX.horizontal, RX),
        vertical: XX.vertical
      }
    }

    function cX(XX, RX) {
      return null === RX ? XX : LX(null !== XX && void 0 !== XX ? XX : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, RX)
    }
  },
  42953: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      f: () => nX
    });
    let fX = null;

    function aX(XX, RX) {
      fX = {
        conn: XX,
        reason: RX
      }
    }

    function nX(XX) {
      var RX;
      const CX = (null === (RX = fX) || void 0 === RX ? void 0 : RX.conn) === XX ? fX.reason : null;
      return fX = null, CX
    }
  },
  37730: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      g: () => iX,
      h: () => oX,
      l: () => LX
    });
    var fX = CX(2150);
    let aX = null,
      nX = 0;
    const AX = new Set;

    function oX() {
      return aX
    }

    function iX() {
      return nX
    }

    function LX(XX) {
      aX = XX, nX++, (0, fX.e)();
      for (const RX of AX) RX()
    }

    function cX(XX) {
      AX.add(XX)
    }
  },
  42998: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      d: () => aX
    });
    let fX = {
      fire: () => {},
      close: () => {}
    };

    function aX(XX) {
      fX = XX
    }

    function nX() {
      return fX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);