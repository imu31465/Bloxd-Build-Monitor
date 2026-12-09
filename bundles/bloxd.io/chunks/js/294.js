export const id = 294;
export const ids = [294];
export const modules = {
  40920: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      f: () => le,
      g: () => Me
    });
    const le = 1 / 2.2,
      Me = 2.2;
    Math.sqrt(5);
    let ae = .001
  },
  40951: (ee, Qe, je) => {
    function le(ee) {
      return parseInt(ee.toString().replace(/\W/g, ""))
    }

    function Me(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ee - Qe) <= je
    }

    function ae(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ee < Qe - le || ee > je + le
    }

    function Re(ee, Qe) {
      return ee === Qe ? ee : Math.random() * (Qe - ee) + ee
    }

    function ne(ee, Qe, je) {
      return ee + (Qe - ee) * je
    }

    function Ye(ee, Qe, je) {
      let le = Ne(Qe - ee, 360);
      return le > 180 && (le -= 360), ee + le * ie(je)
    }

    function re(ee, Qe, je) {
      let le;
      return le = ee != Qe ? ie((je - ee) / (Qe - ee)) : 0, le
    }

    function oe(ee, Qe, je, le, Me) {
      const ae = Me * Me,
        Re = Me * ae;
      return ee * (2 * Re - 3 * ae + 1) + je * (-2 * Re + 3 * ae) + Qe * (Re - 2 * ae + Me) + le * (Re - ae)
    }

    function Ke(ee, Qe, je, le, Me) {
      const ae = Me * Me;
      return 6 * (ae - Me) * ee + (3 * ae - 4 * Me + 1) * Qe + 6 * (-ae + Me) * je + (3 * ae - 2 * Me) * le
    }

    function ie(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(je, Math.max(Qe, ee))
    }

    function Ae(ee) {
      return ee -= 2 * Math.PI * Math.floor((ee + Math.PI) / (2 * Math.PI))
    }

    function we(ee) {
      const Qe = ee.toString(16);
      return ee <= 15 ? ("0" + Qe).toUpperCase() : Qe.toUpperCase()
    }

    function fe(ee) {
      if (Math.log2) return Math.floor(Math.log2(ee));
      if (ee < 0) return NaN;
      if (0 === ee) return -1 / 0;
      let Qe = 0;
      if (ee < 1) {
        for (; ee < 1;) Qe++, ee *= 2;
        Qe = -Qe
      } else if (ee > 1)
        for (; ee > 1;) Qe++, ee = Math.floor(ee / 2);
      return Qe
    }

    function Ne(ee, Qe) {
      return ee - Math.floor(ee / Qe) * Qe
    }

    function Pe(ee, Qe, je) {
      return (ee - Qe) / (je - Qe)
    }

    function me(ee, Qe, je) {
      return ee * (je - Qe) + Qe
    }

    function pe(ee, Qe) {
      let je = Ne(Qe - ee, 360);
      return je > 180 && (je -= 360), je
    }

    function ce(ee, Qe) {
      const je = Ne(ee, 2 * Qe);
      return Qe - Math.abs(je - Qe)
    }

    function ve(ee, Qe, je) {
      let le = ie(je);
      return le = -2 * le * le * le + 3 * le * le, Qe * le + ee * (1 - le)
    }

    function Se(ee, Qe, je) {
      let le;
      return le = Math.abs(Qe - ee) <= je ? Qe : ee + Math.sign(Qe - ee) * je, le
    }

    function he(ee, Qe, je) {
      const le = pe(ee, Qe);
      let Me;
      return Me = -je < le && le < je ? Qe : Se(ee, Qe = ee + le, je), Me
    }

    function Ge(ee, Qe, je) {
      return (ee - Qe) / (je - Qe)
    }

    function Fe(ee, Qe, je) {
      return (je - Qe) * ee + Qe
    }

    function ge(ee, Qe) {
      const je = ee % Qe;
      return 0 === je ? Qe : ge(Qe, je)
    }
    je.r(Qe), je.d(Qe, {
      Clamp: () => ie,
      DeltaAngle: () => pe,
      Denormalize: () => me,
      ExtractAsInt: () => le,
      Hermite: () => oe,
      Hermite1stDerivative: () => Ke,
      HighestCommonFactor: () => ge,
      ILog2: () => fe,
      InverseLerp: () => re,
      Lerp: () => ne,
      LerpAngle: () => Ye,
      MoveTowards: () => Se,
      MoveTowardsAngle: () => he,
      Normalize: () => Pe,
      NormalizeRadians: () => Ae,
      OutsideRange: () => ae,
      PercentToRange: () => Fe,
      PingPong: () => ce,
      RandomRange: () => Re,
      RangeToPercent: () => Ge,
      Repeat: () => Ne,
      SmoothStep: () => ve,
      ToHex: () => we,
      WithinEpsilon: () => Me
    })
  },
  40907: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Matrix: () => le.b,
      Quaternion: () => le.f,
      RegisterMathVector: () => le.j,
      TmpVectors: () => le.m,
      Vector2: () => le.o,
      Qf: () => le.q,
      Vector4: () => le.u
    });
    var le = je(40916);
    (0, le.j)()
  },
  40924: (ee, Qe, je) => {
    function le(ee, Qe) {
      const je = [];
      for (let le = 0; le < ee; ++le) je.push(Qe());
      return je
    }

    function Me(ee, Qe) {
      return le(ee, Qe)
    }
    je.d(Qe, {
      b: () => le,
      e: () => Me,
      g: () => Re
    });
    const ae = ["push", "splice", "pop", "shift", "unshift"];

    function Re(ee, Qe) {
      const je = ae.map((je => function(ee, Qe, je) {
        const le = ee[Qe];
        if ("function" !== typeof le) return null;
        const Me = function() {
          const le = ee.length,
            ae = Me.previous.apply(ee, arguments);
          return je(Qe, le), ae
        };
        return le.next = Me, Me.previous = le, ee[Qe] = Me, () => {
          const je = Me.previous;
          if (!je) return;
          const le = Me.next;
          le ? (je.next = le, le.previous = je) : (je.next = void 0, ee[Qe] = je), Me.next = void 0, Me.previous = void 0
        }
      }(ee, je, Qe)));
      return () => {
        for (const ee of je) ee?.()
      }
    }
  },
  40959: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      e: () => Me
    });
    const le = {};

    function Me(ee, Qe) {
      le[ee] = Qe
    }

    function ae(ee) {
      return le[ee]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);