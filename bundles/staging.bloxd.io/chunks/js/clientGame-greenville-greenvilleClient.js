export const id = 22;
export const ids = [22];
export const modules = {
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  36604: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      g: () => Fs,
      k: () => zs,
      o: () => Os
    });
    var Ps = qs(60),
      as = qs(4921),
      Ys = qs(3933),
      bs = qs(28);
    const gs = 8,
      vs = "InGameHeaderContainer",
      Fs = "TopRightElements";

    function zs(ss) {
      const [Ms] = (0, as.d)(), [qs, Ys] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ms = document.querySelector(`.${vs}`),
          qs = document.querySelector(`.${Fs}`),
          Ps = () => {
            const Ps = ss.getBoundingClientRect(),
              as = Ms ? Ms.getBoundingClientRect().right : 0,
              bs = qs ? qs.getBoundingClientRect().left : window.innerWidth,
              vs = Ps.left < as + gs,
              Fs = Ps.right > bs - gs;
            Ys(vs || Fs)
          };
        Ps();
        const as = new ResizeObserver(Ps);
        return as.observe(ss), Ms && as.observe(Ms), qs && as.observe(qs), () => {
          as.disconnect()
        }
      }), [ss, Ms]), qs
    }
    const Xs = `.InGameUi .${vs}`,
      ds = [Xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      os = 1e3,
      Bs = {
        top: null,
        bottom: null
      };

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [as, vs] = (0, Ps.useState)(Bs), Fs = (0, Ps.useRef)(null);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ps = new ResizeObserver((() => {
          Bs()
        }));
        Ps.observe(ss), Ms && Ms !== ss && Ps.observe(Ms);
        let as = [];

        function zs(ss, Ms) {
          vs((qs => qs.top === ss && qs.bottom === Ms ? qs : {
            top: ss,
            bottom: Ms
          }))
        }

        function Bs() {
          var Ys, bs, vs;
          const Fs = ss.getBoundingClientRect(),
            os = Math.ceil(Fs.bottom),
            Bs = function() {
              const ss = ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Ms of ss) as.includes(Ms) || Ps.observe(Ms);
              for (const Ms of as) ss.includes(Ms) || Ps.unobserve(Ms);
              return as = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Ms = ss.getBoundingClientRect();
              return Ms.width > 0 && Ms.height > 0 && Fs.left < Ms.right + gs && Fs.right > Ms.left - gs
            }));
          if (0 === Os.length && !qs) return void zs(null, os);
          const is = Bs.find((ss => ss.matches(Xs))),
            Ds = Math.max(null !== (Ys = null === is || void 0 === is ? void 0 : is.getBoundingClientRect().bottom) && void 0 !== Ys ? Ys : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ts = null !== (bs = null === Ms || void 0 === Ms || null === (vs = Ms.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== bs ? bs : 0;
          zs(Math.ceil(Ds + gs / 2) - Math.round(ts), os)
        }
        Fs.current = Bs;
        const Os = setInterval(Bs, os);
        Bs(), window.addEventListener("resize", Bs);
        const is = (0, bs.o)(Ys.c, Bs);
        return () => {
          Fs.current = null, Ps.disconnect(), clearInterval(Os), window.removeEventListener("resize", Bs), is()
        }
      }), [ss, Ms, qs]), (0, Ps.useLayoutEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.call(Fs)
      }), [as.top]), as
    }
  },
  39622: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => as,
      l: () => Ys
    });
    var Ps = qs(60);

    function as(ss) {
      return gs(ss, vs)
    }

    function Ys(ss) {
      return gs(ss, Fs)
    }

    function bs(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function gs(ss, Ms) {
      const [, qs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (0 === ss) return;
        const Ps = window.setInterval((() => {
          const Ps = Ms(ss);
          qs((Ms => (null === Ms || void 0 === Ms ? void 0 : Ms.endsAt) === ss && Ms.value === Ps ? Ms : {
            endsAt: ss,
            value: Ps
          }))
        }), 250);
        return () => {
          window.clearInterval(Ps)
        }
      }), [ss, Ms]), Ms(ss)
    }

    function vs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Fs(ss) {
      return Math.max(0, Math.ceil(vs(ss)))
    }
  },
  39669: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    const Ps = [{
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

    function as(ss, Ms, qs) {
      const as = Math.abs(ss - Ms),
        Ys = Date.now() - qs;
      for (const bs of Ps)
        if (ss < bs.maxDist) return as >= bs.hardUpdateDist || Ys > bs.timeBetweenSoftChecks && as >= bs.softUpdateDist;
      return !1
    }
  },
  41571: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs,
      f: () => bs,
      i: () => gs,
      k: () => Fs,
      l: () => Xs,
      o: () => ds,
      q: () => zs
    });
    const Ps = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      as = [0, 1, 2, 0, 2, 3],
      Ys = [4, 5];

    function bs(ss, Ms, qs, Ps, as) {
      for (let bs = 0; bs < 6; bs++) Ys.includes(bs) === as && os(ss, Ms, qs, Ps, bs)
    }

    function gs(ss, Ms, qs, Ps) {
      for (let as = 0; as < 6; as++) os(ss, Ms, qs, Ps, as)
    }

    function vs(ss, Ms, qs, Ps, as) {
      for (let Ys = 0; Ys < 3; Ys++) {
        const [bs, vs] = [(Ys + 1) % 3, (Ys + 2) % 3];
        for (const Fs of [-1, 1])
          for (const zs of [-1, 1]) {
            const Xs = [qs[0], qs[1], qs[2]];
            Xs[bs] += Fs * Ps[bs] / 2, Xs[vs] += zs * Ps[vs] / 2;
            const ds = [as, as, as];
            ds[Ys] = Ps[Ys] + as, gs(ss, Ms, Xs, ds)
          }
      }
    }

    function Fs(ss, Ms, qs, Ys, bs) {
      for (let gs = 0; gs < 6; gs++)
        for (const vs of [0, 1]) {
          const [Fs, zs, Xs] = [vs + 2, vs + 1, (vs + 3) % 4], ds = ss.length / 3;
          for (const [Ms, as] of [
              [vs, zs],
              [Fs, zs],
              [Fs, Xs],
              [vs, Xs]
            ])
            for (let vs = 0; vs < 3; vs++) {
              const Fs = Ps[3 * (4 * gs + Ms) + vs],
                zs = Ps[3 * (4 * gs + as) + vs];
              ss.push((Fs + (zs - Fs) * bs) * Ys / 2 + qs[vs])
            }
          for (const ss of as) Ms.push(ds + ss)
        }
    }

    function zs(ss, Ms, qs) {
      const Ps = [Ms[0] - ss[0], Ms[1] - ss[1], Ms[2] - ss[2]],
        as = [(ss[0] + Ms[0]) / 2, (ss[1] + Ms[1]) / 2, (ss[2] + Ms[2]) / 2],
        Ys = [];
      for (let bs = 0; bs < 3; bs++) {
        const gs = (bs + 1) % 3,
          vs = (bs + 2) % 3;
        for (const Fs of [ss[gs], Ms[gs]])
          for (const zs of [ss[vs], Ms[vs]]) {
            const ss = [0, 0, 0],
              Ms = [qs, qs, qs];
            ss[bs] = as[bs], Ms[bs] = Ps[bs] + qs, ss[gs] = Fs, ss[vs] = zs, Ys.push([ss, Ms])
          }
      }
      return Ys
    }

    function Xs(ss, Ms, qs) {
      const Ps = Ms[0][0],
        as = [],
        Ys = [];
      for (const [bs, vs] of Ms) gs(as, Ys, [bs[0] - Ps[0], bs[1] - Ps[1], bs[2] - Ps[2]], vs);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function ds(ss, Ms, qs, Ps) {
      const as = [],
        Ys = [];
      for (const [bs, vs, Fs, zs, Xs, ds] of Ms) gs(as, Ys, [zs + .5, Xs + .5, ds + .5], [bs, vs, Fs]);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function os(ss, Ms, qs, Ys, bs) {
      let [gs, vs, Fs] = qs, [zs, Xs, ds] = Ys;
      const os = ss.length / 3;
      for (let as = 4 * bs; as < 4 * bs + 4; as++) ss.push(Ps[3 * as] * zs / 2 + gs, Ps[3 * as + 1] * Xs / 2 + vs, Ps[3 * as + 2] * ds / 2 + Fs);
      for (const Ps of as) Ms.push(os + Ps)
    }
  },
  41543: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => gs
    });
    var Ps = qs(450),
      as = qs(36453),
      Ys = qs(5124);

    function bs(ss) {
      const Ms = (0, Ys.e)(ss);
      return (0, Ps.qc)(ss, void 0 === Ms ? void 0 : (0, as.displayNameOf)(Ms))
    }

    function gs(ss, Ms) {
      return ss(bs(Ms))
    }
  },
  41548: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => gs,
      h: () => bs
    });
    var Ps = qs(1214);
    const as = "(max-height: 420px), (max-width: 650px)";

    function Ys() {
      return (0, Ps.b)(as)
    }

    function bs(ss) {
      return (0, Ps.h)(as, ss)
    }

    function gs() {
      return (0, Ps.f)(as)
    }
  },
  41551: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss) {
      let Ms = Ps.get(ss);
      return Ms || (Ms = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ps.set(ss, Ms)), Ms
    }

    function Ys(ss, Ms) {
      const qs = as(ss);
      qs.hidden !== Ms && (qs.hidden = Ms, ss.hidden = Ms)
    }

    function bs(ss, Ms, qs) {
      const Ps = as(ss);
      Ps.x === Ms && Ps.y === qs || (Ps.x = Ms, Ps.y = qs, ss.style.translate = `${Ms}vw ${qs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);