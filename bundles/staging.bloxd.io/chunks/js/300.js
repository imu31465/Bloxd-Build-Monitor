export const id = 300;
export const ids = [300];
export const modules = {
  41096: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => us,
      j: () => ns
    });
    const us = 1 / 2.2,
      ns = 2.2;
    Math.sqrt(5);
    let cs = .001
  },
  41124: (ss, ws, Gs) => {
    function us(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function ns(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - ws) <= Gs
    }

    function cs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < ws - us || ss > Gs + us
    }

    function Es(ss, ws) {
      return ss === ws ? ss : Math.random() * (ws - ss) + ss
    }

    function Ks(ss, ws, Gs) {
      return ss + (ws - ss) * Gs
    }

    function bs(ss, ws, Gs) {
      let us = Qs(ws - ss, 360);
      return us > 180 && (us -= 360), ss + us * Ps(Gs)
    }

    function os(ss, ws, Gs) {
      let us;
      return us = ss != ws ? Ps((Gs - ss) / (ws - ss)) : 0, us
    }

    function Zs(ss, ws, Gs, us, ns) {
      const cs = ns * ns,
        Es = ns * cs;
      return ss * (2 * Es - 3 * cs + 1) + Gs * (-2 * Es + 3 * cs) + ws * (Es - 2 * cs + ns) + us * (Es - cs)
    }

    function Us(ss, ws, Gs, us, ns) {
      const cs = ns * ns;
      return 6 * (cs - ns) * ss + (3 * cs - 4 * ns + 1) * ws + 6 * (-cs + ns) * Gs + (3 * cs - 2 * ns) * us
    }

    function Ps(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(Gs, Math.max(ws, ss))
    }

    function xs(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function qs(ss) {
      const ws = ss.toString(16);
      return ss <= 15 ? ("0" + ws).toUpperCase() : ws.toUpperCase()
    }

    function ks(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let ws = 0;
      if (ss < 1) {
        for (; ss < 1;) ws++, ss *= 2;
        ws = -ws
      } else if (ss > 1)
        for (; ss > 1;) ws++, ss = Math.floor(ss / 2);
      return ws
    }

    function Qs(ss, ws) {
      return ss - Math.floor(ss / ws) * ws
    }

    function Ms(ss, ws, Gs) {
      return (ss - ws) / (Gs - ws)
    }

    function ls(ss, ws, Gs) {
      return ss * (Gs - ws) + ws
    }

    function Cs(ss, ws) {
      let Gs = Qs(ws - ss, 360);
      return Gs > 180 && (Gs -= 360), Gs
    }

    function ms(ss, ws) {
      const Gs = Qs(ss, 2 * ws);
      return ws - Math.abs(Gs - ws)
    }

    function gs(ss, ws, Gs) {
      let us = Ps(Gs);
      return us = -2 * us * us * us + 3 * us * us, ws * us + ss * (1 - us)
    }

    function rs(ss, ws, Gs) {
      let us;
      return us = Math.abs(ws - ss) <= Gs ? ws : ss + Math.sign(ws - ss) * Gs, us
    }

    function Ds(ss, ws, Gs) {
      const us = Cs(ss, ws);
      let ns;
      return ns = -Gs < us && us < Gs ? ws : rs(ss, ws = ss + us, Gs), ns
    }

    function ys(ss, ws, Gs) {
      return (ss - ws) / (Gs - ws)
    }

    function Fs(ss, ws, Gs) {
      return (Gs - ws) * ss + ws
    }

    function zs(ss, ws) {
      const Gs = ss % ws;
      return 0 === Gs ? ws : zs(ws, Gs)
    }
    Gs.r(ws), Gs.d(ws, {
      Clamp: () => Ps,
      DeltaAngle: () => Cs,
      Denormalize: () => ls,
      ExtractAsInt: () => us,
      Hermite: () => Zs,
      Hermite1stDerivative: () => Us,
      HighestCommonFactor: () => zs,
      ILog2: () => ks,
      InverseLerp: () => os,
      Lerp: () => Ks,
      LerpAngle: () => bs,
      MoveTowards: () => rs,
      MoveTowardsAngle: () => Ds,
      Normalize: () => Ms,
      NormalizeRadians: () => xs,
      OutsideRange: () => cs,
      PercentToRange: () => Fs,
      PingPong: () => ms,
      RandomRange: () => Es,
      RangeToPercent: () => ys,
      Repeat: () => Qs,
      SmoothStep: () => gs,
      ToHex: () => qs,
      WithinEpsilon: () => ns
    })
  },
  41090: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Matrix: () => us.d,
      Quaternion: () => us.g,
      RegisterMathVector: () => us.j,
      TmpVectors: () => us.l,
      Vector2: () => us.m,
      AP: () => us.o,
      Vector4: () => us.s
    });
    var us = Gs(41092);
    (0, us.j)()
  },
  41101: (ss, ws, Gs) => {
    function us(ss, ws) {
      const Gs = [];
      for (let us = 0; us < ss; ++us) Gs.push(ws());
      return Gs
    }

    function ns(ss, ws) {
      return us(ss, ws)
    }
    Gs.d(ws, {
      b: () => us,
      f: () => ns,
      h: () => Es
    });
    const cs = ["push", "splice", "pop", "shift", "unshift"];

    function Es(ss, ws) {
      const Gs = cs.map((Gs => function(ss, ws, Gs) {
        const us = ss[ws];
        if ("function" !== typeof us) return null;
        const ns = function() {
          const us = ss.length,
            cs = ns.previous.apply(ss, arguments);
          return Gs(ws, us), cs
        };
        return us.next = ns, ns.previous = us, ss[ws] = ns, () => {
          const Gs = ns.previous;
          if (!Gs) return;
          const us = ns.next;
          us ? (Gs.next = us, us.previous = Gs) : (Gs.next = void 0, ss[ws] = Gs), ns.next = void 0, ns.previous = void 0
        }
      }(ss, Gs, ws)));
      return () => {
        for (const ss of Gs) ss?.()
      }
    }
  },
  41135: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    const us = {};

    function ns(ss, ws) {
      us[ss] = ws
    }

    function cs(ss) {
      return us[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);