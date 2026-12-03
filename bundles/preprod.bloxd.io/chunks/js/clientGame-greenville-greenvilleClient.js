export const id = 22;
export const ids = [22];
export const modules = {
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  39796: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => QI,
      k: () => TI
    });
    var WI = sI(73);

    function QI(II) {
      return gI(II, MI)
    }

    function TI(II) {
      return gI(II, OI)
    }

    function eI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, RI) {
      const [, sI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (0 === II) return;
        const WI = window.setInterval((() => {
          const WI = RI(II);
          sI((RI => (null === RI || void 0 === RI ? void 0 : RI.endsAt) === II && RI.value === WI ? RI : {
            endsAt: II,
            value: WI
          }))
        }), 250);
        return () => {
          window.clearInterval(WI)
        }
      }), [II, RI]), RI(II)
    }

    function MI(II) {
      return (II - performance.now()) / 1e3
    }

    function OI(II) {
      return Math.max(0, Math.ceil(MI(II)))
    }
  },
  39841: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    const WI = [{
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

    function QI(II, RI, sI) {
      const QI = Math.abs(II - RI),
        TI = Date.now() - sI;
      for (const eI of WI)
        if (II < eI.maxDist) return QI >= eI.hardUpdateDist || TI > eI.timeBetweenSoftChecks && QI >= eI.softUpdateDist;
      return !1
    }
  },
  41718: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      g: () => eI,
      i: () => gI,
      m: () => OI,
      o: () => AI,
      q: () => cI,
      s: () => lI
    });
    const WI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      QI = [0, 1, 2, 0, 2, 3],
      TI = [4, 5];

    function eI(II, RI, sI, WI, QI) {
      for (let eI = 0; eI < 6; eI++) TI.includes(eI) === QI && zI(II, RI, sI, WI, eI)
    }

    function gI(II, RI, sI, WI) {
      for (let QI = 0; QI < 6; QI++) zI(II, RI, sI, WI, QI)
    }

    function MI(II, RI, sI, WI, QI) {
      for (let TI = 0; TI < 3; TI++) {
        const [eI, MI] = [(TI + 1) % 3, (TI + 2) % 3];
        for (const OI of [-1, 1])
          for (const lI of [-1, 1]) {
            const AI = [sI[0], sI[1], sI[2]];
            AI[eI] += OI * WI[eI] / 2, AI[MI] += lI * WI[MI] / 2;
            const cI = [QI, QI, QI];
            cI[TI] = WI[TI] + QI, gI(II, RI, AI, cI)
          }
      }
    }

    function OI(II, RI, sI, TI, eI) {
      for (let gI = 0; gI < 6; gI++)
        for (const MI of [0, 1]) {
          const [OI, lI, AI] = [MI + 2, MI + 1, (MI + 3) % 4], cI = II.length / 3;
          for (const [RI, QI] of [
              [MI, lI],
              [OI, lI],
              [OI, AI],
              [MI, AI]
            ])
            for (let MI = 0; MI < 3; MI++) {
              const OI = WI[3 * (4 * gI + RI) + MI],
                lI = WI[3 * (4 * gI + QI) + MI];
              II.push((OI + (lI - OI) * eI) * TI / 2 + sI[MI])
            }
          for (const II of QI) RI.push(cI + II)
        }
    }

    function lI(II, RI, sI) {
      const WI = [RI[0] - II[0], RI[1] - II[1], RI[2] - II[2]],
        QI = [(II[0] + RI[0]) / 2, (II[1] + RI[1]) / 2, (II[2] + RI[2]) / 2],
        TI = [];
      for (let eI = 0; eI < 3; eI++) {
        const gI = (eI + 1) % 3,
          MI = (eI + 2) % 3;
        for (const OI of [II[gI], RI[gI]])
          for (const lI of [II[MI], RI[MI]]) {
            const II = [0, 0, 0],
              RI = [sI, sI, sI];
            II[eI] = QI[eI], RI[eI] = WI[eI] + sI, II[gI] = OI, II[MI] = lI, TI.push([II, RI])
          }
      }
      return TI
    }

    function AI(II, RI, sI) {
      const WI = RI[0][0],
        QI = [],
        TI = [];
      for (const [eI, MI] of RI) gI(QI, TI, [eI[0] - WI[0], eI[1] - WI[1], eI[2] - WI[2]], MI);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function cI(II, RI, sI, WI) {
      const QI = [],
        TI = [];
      for (const [eI, MI, OI, lI, AI, cI] of RI) gI(QI, TI, [lI + .5, AI + .5, cI + .5], [eI, MI, OI]);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function zI(II, RI, sI, TI, eI) {
      let [gI, MI, OI] = sI, [lI, AI, cI] = TI;
      const zI = II.length / 3;
      for (let QI = 4 * eI; QI < 4 * eI + 4; QI++) II.push(WI[3 * QI] * lI / 2 + gI, WI[3 * QI + 1] * AI / 2 + MI, WI[3 * QI + 2] * cI / 2 + OI);
      for (const WI of QI) RI.push(zI + WI)
    }
  },
  41677: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      i: () => gI
    });
    var WI = sI(421),
      QI = sI(36625),
      TI = sI(5214);

    function eI(II) {
      const RI = (0, TI.d)(II);
      return (0, WI.ic)(II, void 0 === RI ? void 0 : (0, QI.displayNameOf)(RI))
    }

    function gI(II, RI) {
      return II(eI(RI))
    }
  },
  41679: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      g: () => gI,
      h: () => eI
    });
    var WI = sI(950);
    const QI = "(max-height: 420px), (max-width: 650px)";

    function TI() {
      return (0, WI.b)(QI)
    }

    function eI(II) {
      return (0, WI.g)(QI, II)
    }

    function gI() {
      return (0, WI.f)(QI)
    }
  },
  41687: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI
    });
    const WI = new WeakMap;

    function QI(II) {
      let RI = WI.get(II);
      return RI || (RI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, WI.set(II, RI)), RI
    }

    function TI(II, RI) {
      const sI = QI(II);
      sI.hidden !== RI && (sI.hidden = RI, II.hidden = RI)
    }

    function eI(II, RI, sI) {
      const WI = QI(II);
      WI.x === RI && WI.y === sI || (WI.x = RI, WI.y = sI, II.style.translate = `${RI}vw ${sI}vh`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);