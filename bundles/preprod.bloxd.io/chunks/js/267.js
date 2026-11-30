export const id = 267;
export const ids = [267];
export const modules = {
  39147: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      e: () => oC,
      i: () => aC
    });
    const oC = 1 / 2.2,
      aC = 2.2;
    Math.sqrt(5);
    let PC = .001
  },
  39177: (CC, DC, lC) => {
    function oC(CC) {
      return parseInt(CC.toString().replace(/\W/g, ""))
    }

    function aC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(CC - DC) <= lC
    }

    function PC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return CC < DC - oC || CC > lC + oC
    }

    function AC(CC, DC) {
      return CC === DC ? CC : Math.random() * (DC - CC) + CC
    }

    function KC(CC, DC, lC) {
      return CC + (DC - CC) * lC
    }

    function LC(CC, DC, lC) {
      let oC = yC(DC - CC, 360);
      return oC > 180 && (oC -= 360), CC + oC * hC(lC)
    }

    function vC(CC, DC, lC) {
      let oC;
      return oC = CC != DC ? hC((lC - CC) / (DC - CC)) : 0, oC
    }

    function bC(CC, DC, lC, oC, aC) {
      const PC = aC * aC,
        AC = aC * PC;
      return CC * (2 * AC - 3 * PC + 1) + lC * (-2 * AC + 3 * PC) + DC * (AC - 2 * PC + aC) + oC * (AC - PC)
    }

    function cC(CC, DC, lC, oC, aC) {
      const PC = aC * aC;
      return 6 * (PC - aC) * CC + (3 * PC - 4 * aC + 1) * DC + 6 * (-PC + aC) * lC + (3 * PC - 2 * aC) * oC
    }

    function hC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(lC, Math.max(DC, CC))
    }

    function kC(CC) {
      return CC -= 2 * Math.PI * Math.floor((CC + Math.PI) / (2 * Math.PI))
    }

    function QC(CC) {
      const DC = CC.toString(16);
      return CC <= 15 ? ("0" + DC).toUpperCase() : DC.toUpperCase()
    }

    function rC(CC) {
      if (Math.log2) return Math.floor(Math.log2(CC));
      if (CC < 0) return NaN;
      if (0 === CC) return -1 / 0;
      let DC = 0;
      if (CC < 1) {
        for (; CC < 1;) DC++, CC *= 2;
        DC = -DC
      } else if (CC > 1)
        for (; CC > 1;) DC++, CC = Math.floor(CC / 2);
      return DC
    }

    function yC(CC, DC) {
      return CC - Math.floor(CC / DC) * DC
    }

    function iC(CC, DC, lC) {
      return (CC - DC) / (lC - DC)
    }

    function XC(CC, DC, lC) {
      return CC * (lC - DC) + DC
    }

    function RC(CC, DC) {
      let lC = yC(DC - CC, 360);
      return lC > 180 && (lC -= 360), lC
    }

    function EC(CC, DC) {
      const lC = yC(CC, 2 * DC);
      return DC - Math.abs(lC - DC)
    }

    function xC(CC, DC, lC) {
      let oC = hC(lC);
      return oC = -2 * oC * oC * oC + 3 * oC * oC, DC * oC + CC * (1 - oC)
    }

    function nC(CC, DC, lC) {
      let oC;
      return oC = Math.abs(DC - CC) <= lC ? DC : CC + Math.sign(DC - CC) * lC, oC
    }

    function wC(CC, DC, lC) {
      const oC = RC(CC, DC);
      let aC;
      return aC = -lC < oC && oC < lC ? DC : nC(CC, DC = CC + oC, lC), aC
    }

    function uC(CC, DC, lC) {
      return (CC - DC) / (lC - DC)
    }

    function jC(CC, DC, lC) {
      return (lC - DC) * CC + DC
    }

    function SC(CC, DC) {
      const lC = CC % DC;
      return 0 === lC ? DC : SC(DC, lC)
    }
    lC.r(DC), lC.d(DC, {
      Clamp: () => hC,
      DeltaAngle: () => RC,
      Denormalize: () => XC,
      ExtractAsInt: () => oC,
      Hermite: () => bC,
      Hermite1stDerivative: () => cC,
      HighestCommonFactor: () => SC,
      ILog2: () => rC,
      InverseLerp: () => vC,
      Lerp: () => KC,
      LerpAngle: () => LC,
      MoveTowards: () => nC,
      MoveTowardsAngle: () => wC,
      Normalize: () => iC,
      NormalizeRadians: () => kC,
      OutsideRange: () => PC,
      PercentToRange: () => jC,
      PingPong: () => EC,
      RandomRange: () => AC,
      RangeToPercent: () => uC,
      Repeat: () => yC,
      SmoothStep: () => xC,
      ToHex: () => QC,
      WithinEpsilon: () => aC
    })
  },
  39136: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Matrix: () => oC.d,
      Quaternion: () => oC.e,
      RegisterMathVector: () => oC.f,
      TmpVectors: () => oC.g,
      Vector2: () => oC.i,
      tQ: () => oC.k,
      Vector4: () => oC.l
    });
    var oC = lC(39144);
    (0, oC.f)()
  },
  39150: (CC, DC, lC) => {
    function oC(CC, DC) {
      const lC = [];
      for (let oC = 0; oC < CC; ++oC) lC.push(DC());
      return lC
    }

    function aC(CC, DC) {
      return oC(CC, DC)
    }
    lC.d(DC, {
      d: () => oC,
      h: () => aC,
      i: () => AC
    });
    const PC = ["push", "splice", "pop", "shift", "unshift"];

    function AC(CC, DC) {
      const lC = PC.map((lC => function(CC, DC, lC) {
        const oC = CC[DC];
        if ("function" !== typeof oC) return null;
        const aC = function() {
          const oC = CC.length,
            PC = aC.previous.apply(CC, arguments);
          return lC(DC, oC), PC
        };
        return oC.next = aC, aC.previous = oC, CC[DC] = aC, () => {
          const lC = aC.previous;
          if (!lC) return;
          const oC = aC.next;
          oC ? (lC.next = oC, oC.previous = lC) : (lC.next = void 0, CC[DC] = lC), aC.next = void 0, aC.previous = void 0
        }
      }(CC, lC, DC)));
      return () => {
        for (const CC of lC) CC?.()
      }
    }
  },
  39182: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => aC
    });
    const oC = {};

    function aC(CC, DC) {
      oC[CC] = DC
    }

    function PC(CC) {
      return oC[CC]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);