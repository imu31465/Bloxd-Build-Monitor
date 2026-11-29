export const id = 20;
export const ids = [20];
export const modules = {
  38142: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => aX,
      i: () => nX
    });
    var fX = CX(58);

    function aX(XX) {
      return oX(XX, iX)
    }

    function nX(XX) {
      return oX(XX, LX)
    }

    function AX(XX) {
      return `${Math.floor(XX/60)}:${String(XX%60).padStart(2,"0")}`
    }

    function oX(XX, RX) {
      const [, CX] = (0, fX.useState)(null);
      return (0, fX.useEffect)((() => {
        if (0 === XX) return;
        const fX = window.setInterval((() => {
          const fX = RX(XX);
          CX((RX => (null === RX || void 0 === RX ? void 0 : RX.endsAt) === XX && RX.value === fX ? RX : {
            endsAt: XX,
            value: fX
          }))
        }), 250);
        return () => {
          window.clearInterval(fX)
        }
      }), [XX, RX]), RX(XX)
    }

    function iX(XX) {
      return (XX - performance.now()) / 1e3
    }

    function LX(XX) {
      return Math.max(0, Math.ceil(iX(XX)))
    }
  },
  38190: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    const fX = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function aX(XX, RX, CX) {
      const aX = Math.abs(XX - RX),
        nX = Date.now() - CX;
      for (const AX of fX)
        if (XX < AX.maxDist) return aX >= AX.hardUpdateDist || nX > AX.timeBetweenSoftChecks && aX >= AX.softUpdateDist;
      return !1
    }
  },
  40007: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      g: () => oX
    });
    var fX = CX(395),
      aX = CX(35503),
      nX = CX(4511);

    function AX(XX) {
      const RX = (0, nX.e)(XX);
      return (0, fX.kc)(XX, void 0 === RX ? void 0 : (0, aX.displayNameOf)(RX))
    }

    function oX(XX, RX) {
      return XX(AX(RX))
    }
  },
  40016: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => oX,
      j: () => AX
    });
    var fX = CX(3568);
    const aX = "(max-height: 420px), (max-width: 650px)";

    function nX() {
      return (0, fX.b)(aX)
    }

    function AX(XX) {
      return (0, fX.i)(aX, XX)
    }

    function oX() {
      return (0, fX.f)(aX)
    }
  },
  40023: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      f: () => nX
    });
    const fX = new WeakMap;

    function aX(XX) {
      let RX = fX.get(XX);
      return RX || (RX = {
        hidden: XX.hidden,
        x: NaN,
        y: NaN
      }, fX.set(XX, RX)), RX
    }

    function nX(XX, RX) {
      const CX = aX(XX);
      CX.hidden !== RX && (CX.hidden = RX, XX.hidden = RX)
    }

    function AX(XX, RX, CX) {
      const fX = aX(XX);
      fX.x === RX && fX.y === CX || (fX.x = RX, fX.y = CX, XX.style.translate = `${RX}vw ${CX}vh`)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);