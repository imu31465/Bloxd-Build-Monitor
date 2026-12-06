export const id = 22;
export const ids = [22];
export const modules = {
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  36715: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => zs,
      f: () => hs,
      j: () => ps,
      l: () => Hs
    });
    var ks = ts(49),
      os = ts(5037),
      Es = ts(3959),
      Ps = ts(14);
    const Os = 8,
      zs = "InGameHeaderContainer",
      hs = "TopRightElements";

    function ps(ss) {
      const [Cs] = (0, os.b)(), [ts, Es] = (0, ks.useState)(!1);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const Cs = document.querySelector(`.${zs}`),
          ts = document.querySelector(`.${hs}`),
          ks = () => {
            const ks = ss.getBoundingClientRect(),
              os = Cs ? Cs.getBoundingClientRect().right : 0,
              Ps = ts ? ts.getBoundingClientRect().left : window.innerWidth,
              zs = ks.left < os + Os,
              hs = ks.right > Ps - Os;
            Es(zs || hs)
          };
        ks();
        const os = new ResizeObserver(ks);
        return os.observe(ss), Cs && os.observe(Cs), ts && os.observe(ts), () => {
          os.disconnect()
        }
      }), [ss, Cs]), ts
    }
    const xs = `.InGameUi .${zs}`,
      Ds = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      qs = 1e3,
      fs = {
        top: null,
        bottom: null
      };

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [os, zs] = (0, ks.useState)(fs), hs = (0, ks.useRef)(null);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const ks = new ResizeObserver((() => {
          fs()
        }));
        ks.observe(ss), Cs && Cs !== ss && ks.observe(Cs);
        let os = [];

        function ps(ss, Cs) {
          zs((ts => ts.top === ss && ts.bottom === Cs ? ts : {
            top: ss,
            bottom: Cs
          }))
        }

        function fs() {
          var Es, Ps, zs;
          const hs = ss.getBoundingClientRect(),
            qs = Math.ceil(hs.bottom),
            fs = function() {
              const ss = Ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Cs of ss) os.includes(Cs) || ks.observe(Cs);
              for (const Cs of os) ss.includes(Cs) || ks.unobserve(Cs);
              return os = ss, ss
            }(),
            Hs = fs.filter((ss => {
              const Cs = ss.getBoundingClientRect();
              return Cs.width > 0 && Cs.height > 0 && hs.left < Cs.right + Os && hs.right > Cs.left - Os
            }));
          if (0 === Hs.length && !ts) return void ps(null, qs);
          const Ts = fs.find((ss => ss.matches(xs))),
            Ms = Math.max(null !== (Es = null === Ts || void 0 === Ts ? void 0 : Ts.getBoundingClientRect().bottom) && void 0 !== Es ? Es : 0, ...Hs.map((ss => ss.getBoundingClientRect().bottom))),
            ws = null !== (Ps = null === Cs || void 0 === Cs || null === (zs = Cs.offsetParent) || void 0 === zs ? void 0 : zs.getBoundingClientRect().top) && void 0 !== Ps ? Ps : 0;
          ps(Math.ceil(Ms + Os / 2) - Math.round(ws), qs)
        }
        hs.current = fs;
        const Hs = setInterval(fs, qs);
        fs(), window.addEventListener("resize", fs);
        const Ts = (0, Ps.l)(Es.g, fs);
        return () => {
          hs.current = null, ks.disconnect(), clearInterval(Hs), window.removeEventListener("resize", fs), Ts()
        }
      }), [ss, Cs, ts]), (0, ks.useLayoutEffect)((() => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.call(hs)
      }), [os.top]), os
    }
  },
  39738: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      i: () => os,
      l: () => Es
    });
    var ks = ts(49);

    function os(ss) {
      return Os(ss, zs)
    }

    function Es(ss) {
      return Os(ss, hs)
    }

    function Ps(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Os(ss, Cs) {
      const [, ts] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        if (0 === ss) return;
        const ks = window.setInterval((() => {
          const ks = Cs(ss);
          ts((Cs => (null === Cs || void 0 === Cs ? void 0 : Cs.endsAt) === ss && Cs.value === ks ? Cs : {
            endsAt: ss,
            value: ks
          }))
        }), 250);
        return () => {
          window.clearInterval(ks)
        }
      }), [ss, Cs]), Cs(ss)
    }

    function zs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function hs(ss) {
      return Math.max(0, Math.ceil(zs(ss)))
    }
  },
  39780: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    const ks = [{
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

    function os(ss, Cs, ts) {
      const os = Math.abs(ss - Cs),
        Es = Date.now() - ts;
      for (const Ps of ks)
        if (ss < Ps.maxDist) return os >= Ps.hardUpdateDist || Es > Ps.timeBetweenSoftChecks && os >= Ps.softUpdateDist;
      return !1
    }
  },
  41655: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      d: () => Ps,
      h: () => Os,
      k: () => hs,
      m: () => xs,
      q: () => Ds,
      r: () => ps
    });
    const ks = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      os = [0, 1, 2, 0, 2, 3],
      Es = [4, 5];

    function Ps(ss, Cs, ts, ks, os) {
      for (let Ps = 0; Ps < 6; Ps++) Es.includes(Ps) === os && qs(ss, Cs, ts, ks, Ps)
    }

    function Os(ss, Cs, ts, ks) {
      for (let os = 0; os < 6; os++) qs(ss, Cs, ts, ks, os)
    }

    function zs(ss, Cs, ts, ks, os) {
      for (let Es = 0; Es < 3; Es++) {
        const [Ps, zs] = [(Es + 1) % 3, (Es + 2) % 3];
        for (const hs of [-1, 1])
          for (const ps of [-1, 1]) {
            const xs = [ts[0], ts[1], ts[2]];
            xs[Ps] += hs * ks[Ps] / 2, xs[zs] += ps * ks[zs] / 2;
            const Ds = [os, os, os];
            Ds[Es] = ks[Es] + os, Os(ss, Cs, xs, Ds)
          }
      }
    }

    function hs(ss, Cs, ts, Es, Ps) {
      for (let Os = 0; Os < 6; Os++)
        for (const zs of [0, 1]) {
          const [hs, ps, xs] = [zs + 2, zs + 1, (zs + 3) % 4], Ds = ss.length / 3;
          for (const [Cs, os] of [
              [zs, ps],
              [hs, ps],
              [hs, xs],
              [zs, xs]
            ])
            for (let zs = 0; zs < 3; zs++) {
              const hs = ks[3 * (4 * Os + Cs) + zs],
                ps = ks[3 * (4 * Os + os) + zs];
              ss.push((hs + (ps - hs) * Ps) * Es / 2 + ts[zs])
            }
          for (const ss of os) Cs.push(Ds + ss)
        }
    }

    function ps(ss, Cs, ts) {
      const ks = [Cs[0] - ss[0], Cs[1] - ss[1], Cs[2] - ss[2]],
        os = [(ss[0] + Cs[0]) / 2, (ss[1] + Cs[1]) / 2, (ss[2] + Cs[2]) / 2],
        Es = [];
      for (let Ps = 0; Ps < 3; Ps++) {
        const Os = (Ps + 1) % 3,
          zs = (Ps + 2) % 3;
        for (const hs of [ss[Os], Cs[Os]])
          for (const ps of [ss[zs], Cs[zs]]) {
            const ss = [0, 0, 0],
              Cs = [ts, ts, ts];
            ss[Ps] = os[Ps], Cs[Ps] = ks[Ps] + ts, ss[Os] = hs, ss[zs] = ps, Es.push([ss, Cs])
          }
      }
      return Es
    }

    function xs(ss, Cs, ts) {
      const ks = Cs[0][0],
        os = [],
        Es = [];
      for (const [Ps, zs] of Cs) Os(os, Es, [Ps[0] - ks[0], Ps[1] - ks[1], Ps[2] - ks[2]], zs);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function Ds(ss, Cs, ts, ks) {
      const os = [],
        Es = [];
      for (const [Ps, zs, hs, ps, xs, Ds] of Cs) Os(os, Es, [ps + .5, xs + .5, Ds + .5], [Ps, zs, hs]);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function qs(ss, Cs, ts, Es, Ps) {
      let [Os, zs, hs] = ts, [ps, xs, Ds] = Es;
      const qs = ss.length / 3;
      for (let os = 4 * Ps; os < 4 * Ps + 4; os++) ss.push(ks[3 * os] * ps / 2 + Os, ks[3 * os + 1] * xs / 2 + zs, ks[3 * os + 2] * Ds / 2 + hs);
      for (const ks of os) Cs.push(qs + ks)
    }
  },
  41617: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      h: () => Os
    });
    var ks = ts(404),
      os = ts(36541),
      Es = ts(5215);

    function Ps(ss) {
      const Cs = (0, Es.b)(ss);
      return (0, ks.qc)(ss, void 0 === Cs ? void 0 : (0, os.displayNameOf)(Cs))
    }

    function Os(ss, Cs) {
      return ss(Ps(Cs))
    }
  },
  41621: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => Os,
      g: () => Ps
    });
    var ks = ts(1186);
    const os = "(max-height: 420px), (max-width: 650px)";

    function Es() {
      return (0, ks.b)(os)
    }

    function Ps(ss) {
      return (0, ks.d)(os, ss)
    }

    function Os() {
      return (0, ks.c)(os)
    }
  },
  41629: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss) {
      let Cs = ks.get(ss);
      return Cs || (Cs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, ks.set(ss, Cs)), Cs
    }

    function Es(ss, Cs) {
      const ts = os(ss);
      ts.hidden !== Cs && (ts.hidden = Cs, ss.hidden = Cs)
    }

    function Ps(ss, Cs, ts) {
      const ks = os(ss);
      ks.x === Cs && ks.y === ts || (ks.x = Cs, ks.y = ts, ss.style.translate = `${Cs}vw ${ts}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);