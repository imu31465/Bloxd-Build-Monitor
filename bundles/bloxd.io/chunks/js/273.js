export const id = 273;
export const ids = [273];
export const modules = {
  39558: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      g: () => Be,
      i: () => fe
    });
    const Be = 1 / 2.2,
      fe = 2.2;
    Math.sqrt(5);
    let Ee = .001
  },
  39582: (ee, Me, Pe) => {
    function Be(ee) {
      return parseInt(ee.toString().replace(/\W/g, ""))
    }

    function fe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ee - Me) <= Pe
    }

    function Ee(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ee < Me - Be || ee > Pe + Be
    }

    function Ne(ee, Me) {
      return ee === Me ? ee : Math.random() * (Me - ee) + ee
    }

    function Qe(ee, Me, Pe) {
      return ee + (Me - ee) * Pe
    }

    function Fe(ee, Me, Pe) {
      let Be = Oe(Me - ee, 360);
      return Be > 180 && (Be -= 360), ee + Be * ke(Pe)
    }

    function ge(ee, Me, Pe) {
      let Be;
      return Be = ee != Me ? ke((Pe - ee) / (Me - ee)) : 0, Be
    }

    function Ue(ee, Me, Pe, Be, fe) {
      const Ee = fe * fe,
        Ne = fe * Ee;
      return ee * (2 * Ne - 3 * Ee + 1) + Pe * (-2 * Ne + 3 * Ee) + Me * (Ne - 2 * Ee + fe) + Be * (Ne - Ee)
    }

    function Ke(ee, Me, Pe, Be, fe) {
      const Ee = fe * fe;
      return 6 * (Ee - fe) * ee + (3 * Ee - 4 * fe + 1) * Me + 6 * (-Ee + fe) * Pe + (3 * Ee - 2 * fe) * Be
    }

    function ke(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(Pe, Math.max(Me, ee))
    }

    function ie(ee) {
      return ee -= 2 * Math.PI * Math.floor((ee + Math.PI) / (2 * Math.PI))
    }

    function de(ee) {
      const Me = ee.toString(16);
      return ee <= 15 ? ("0" + Me).toUpperCase() : Me.toUpperCase()
    }

    function me(ee) {
      if (Math.log2) return Math.floor(Math.log2(ee));
      if (ee < 0) return NaN;
      if (0 === ee) return -1 / 0;
      let Me = 0;
      if (ee < 1) {
        for (; ee < 1;) Me++, ee *= 2;
        Me = -Me
      } else if (ee > 1)
        for (; ee > 1;) Me++, ee = Math.floor(ee / 2);
      return Me
    }

    function Oe(ee, Me) {
      return ee - Math.floor(ee / Me) * Me
    }

    function Re(ee, Me, Pe) {
      return (ee - Me) / (Pe - Me)
    }

    function ue(ee, Me, Pe) {
      return ee * (Pe - Me) + Me
    }

    function Ze(ee, Me) {
      let Pe = Oe(Me - ee, 360);
      return Pe > 180 && (Pe -= 360), Pe
    }

    function Se(ee, Me) {
      const Pe = Oe(ee, 2 * Me);
      return Me - Math.abs(Pe - Me)
    }

    function re(ee, Me, Pe) {
      let Be = ke(Pe);
      return Be = -2 * Be * Be * Be + 3 * Be * Be, Me * Be + ee * (1 - Be)
    }

    function Ie(ee, Me, Pe) {
      let Be;
      return Be = Math.abs(Me - ee) <= Pe ? Me : ee + Math.sign(Me - ee) * Pe, Be
    }

    function De(ee, Me, Pe) {
      const Be = Ze(ee, Me);
      let fe;
      return fe = -Pe < Be && Be < Pe ? Me : Ie(ee, Me = ee + Be, Pe), fe
    }

    function be(ee, Me, Pe) {
      return (ee - Me) / (Pe - Me)
    }

    function ve(ee, Me, Pe) {
      return (Pe - Me) * ee + Me
    }

    function ne(ee, Me) {
      const Pe = ee % Me;
      return 0 === Pe ? Me : ne(Me, Pe)
    }
    Pe.r(Me), Pe.d(Me, {
      Clamp: () => ke,
      DeltaAngle: () => Ze,
      Denormalize: () => ue,
      ExtractAsInt: () => Be,
      Hermite: () => Ue,
      Hermite1stDerivative: () => Ke,
      HighestCommonFactor: () => ne,
      ILog2: () => me,
      InverseLerp: () => ge,
      Lerp: () => Qe,
      LerpAngle: () => Fe,
      MoveTowards: () => Ie,
      MoveTowardsAngle: () => De,
      Normalize: () => Re,
      NormalizeRadians: () => ie,
      OutsideRange: () => Ee,
      PercentToRange: () => ve,
      PingPong: () => Se,
      RandomRange: () => Ne,
      RangeToPercent: () => be,
      Repeat: () => Oe,
      SmoothStep: () => re,
      ToHex: () => de,
      WithinEpsilon: () => fe
    })
  },
  39545: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Matrix: () => Be.e,
      Quaternion: () => Be.g,
      RegisterMathVector: () => Be.k,
      TmpVectors: () => Be.o,
      Vector2: () => Be.s,
      qd: () => Be.v,
      Vector4: () => Be.x
    });
    var Be = Pe(39549);
    (0, Be.k)()
  },
  39564: (ee, Me, Pe) => {
    function Be(ee, Me) {
      const Pe = [];
      for (let Be = 0; Be < ee; ++Be) Pe.push(Me());
      return Pe
    }

    function fe(ee, Me) {
      return Be(ee, Me)
    }
    Pe.d(Me, {
      c: () => Be,
      d: () => fe,
      f: () => Ne
    });
    const Ee = ["push", "splice", "pop", "shift", "unshift"];

    function Ne(ee, Me) {
      const Pe = Ee.map((Pe => function(ee, Me, Pe) {
        const Be = ee[Me];
        if ("function" !== typeof Be) return null;
        const fe = function() {
          const Be = ee.length,
            Ee = fe.previous.apply(ee, arguments);
          return Pe(Me, Be), Ee
        };
        return Be.next = fe, fe.previous = Be, ee[Me] = fe, () => {
          const Pe = fe.previous;
          if (!Pe) return;
          const Be = fe.next;
          Be ? (Pe.next = Be, Be.previous = Pe) : (Pe.next = void 0, ee[Me] = Pe), fe.next = void 0, fe.previous = void 0
        }
      }(ee, Pe, Me)));
      return () => {
        for (const ee of Pe) ee?.()
      }
    }
  },
  39593: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => fe
    });
    const Be = {};

    function fe(ee, Me) {
      Be[ee] = Me
    }

    function Ee(ee) {
      return Be[ee]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);