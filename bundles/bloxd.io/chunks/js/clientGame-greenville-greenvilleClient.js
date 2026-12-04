export const id = 22;
export const ids = [22];
export const modules = {
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  39838: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Bs,
      f: () => Gs
    });
    var fs = xs(66);

    function Bs(ss) {
      return Xs(ss, rs)
    }

    function Gs(ss) {
      return Xs(ss, Es)
    }

    function Ys(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Xs(ss, ds) {
      const [, xs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (0 === ss) return;
        const fs = window.setInterval((() => {
          const fs = ds(ss);
          xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
            endsAt: ss,
            value: fs
          }))
        }), 250);
        return () => {
          window.clearInterval(fs)
        }
      }), [ss, ds]), ds(ss)
    }

    function rs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Es(ss) {
      return Math.max(0, Math.ceil(rs(ss)))
    }
  },
  39872: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    const fs = [{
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

    function Bs(ss, ds, xs) {
      const Bs = Math.abs(ss - ds),
        Gs = Date.now() - xs;
      for (const Ys of fs)
        if (ss < Ys.maxDist) return Bs >= Ys.hardUpdateDist || Gs > Ys.timeBetweenSoftChecks && Bs >= Ys.softUpdateDist;
      return !1
    }
  },
  41798: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Ys,
      h: () => Xs,
      l: () => Es,
      n: () => Ns,
      o: () => Ks,
      q: () => qs
    });
    const fs = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Bs = [0, 1, 2, 0, 2, 3],
      Gs = [4, 5];

    function Ys(ss, ds, xs, fs, Bs) {
      for (let Ys = 0; Ys < 6; Ys++) Gs.includes(Ys) === Bs && ws(ss, ds, xs, fs, Ys)
    }

    function Xs(ss, ds, xs, fs) {
      for (let Bs = 0; Bs < 6; Bs++) ws(ss, ds, xs, fs, Bs)
    }

    function rs(ss, ds, xs, fs, Bs) {
      for (let Gs = 0; Gs < 3; Gs++) {
        const [Ys, rs] = [(Gs + 1) % 3, (Gs + 2) % 3];
        for (const Es of [-1, 1])
          for (const qs of [-1, 1]) {
            const Ns = [xs[0], xs[1], xs[2]];
            Ns[Ys] += Es * fs[Ys] / 2, Ns[rs] += qs * fs[rs] / 2;
            const Ks = [Bs, Bs, Bs];
            Ks[Gs] = fs[Gs] + Bs, Xs(ss, ds, Ns, Ks)
          }
      }
    }

    function Es(ss, ds, xs, Gs, Ys) {
      for (let Xs = 0; Xs < 6; Xs++)
        for (const rs of [0, 1]) {
          const [Es, qs, Ns] = [rs + 2, rs + 1, (rs + 3) % 4], Ks = ss.length / 3;
          for (const [ds, Bs] of [
              [rs, qs],
              [Es, qs],
              [Es, Ns],
              [rs, Ns]
            ])
            for (let rs = 0; rs < 3; rs++) {
              const Es = fs[3 * (4 * Xs + ds) + rs],
                qs = fs[3 * (4 * Xs + Bs) + rs];
              ss.push((Es + (qs - Es) * Ys) * Gs / 2 + xs[rs])
            }
          for (const ss of Bs) ds.push(Ks + ss)
        }
    }

    function qs(ss, ds, xs) {
      const fs = [ds[0] - ss[0], ds[1] - ss[1], ds[2] - ss[2]],
        Bs = [(ss[0] + ds[0]) / 2, (ss[1] + ds[1]) / 2, (ss[2] + ds[2]) / 2],
        Gs = [];
      for (let Ys = 0; Ys < 3; Ys++) {
        const Xs = (Ys + 1) % 3,
          rs = (Ys + 2) % 3;
        for (const Es of [ss[Xs], ds[Xs]])
          for (const qs of [ss[rs], ds[rs]]) {
            const ss = [0, 0, 0],
              ds = [xs, xs, xs];
            ss[Ys] = Bs[Ys], ds[Ys] = fs[Ys] + xs, ss[Xs] = Es, ss[rs] = qs, Gs.push([ss, ds])
          }
      }
      return Gs
    }

    function Ns(ss, ds, xs) {
      const fs = ds[0][0],
        Bs = [],
        Gs = [];
      for (const [Ys, rs] of ds) Xs(Bs, Gs, [Ys[0] - fs[0], Ys[1] - fs[1], Ys[2] - fs[2]], rs);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function Ks(ss, ds, xs, fs) {
      const Bs = [],
        Gs = [];
      for (const [Ys, rs, Es, qs, Ns, Ks] of ds) Xs(Bs, Gs, [qs + .5, Ns + .5, Ks + .5], [Ys, rs, Es]);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function ws(ss, ds, xs, Gs, Ys) {
      let [Xs, rs, Es] = xs, [qs, Ns, Ks] = Gs;
      const ws = ss.length / 3;
      for (let Bs = 4 * Ys; Bs < 4 * Ys + 4; Bs++) ss.push(fs[3 * Bs] * qs / 2 + Xs, fs[3 * Bs + 1] * Ns / 2 + rs, fs[3 * Bs + 2] * Ks / 2 + Es);
      for (const fs of Bs) ds.push(ws + fs)
    }
  },
  41754: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Xs
    });
    var fs = xs(456),
      Bs = xs(36692),
      Gs = xs(5161);

    function Ys(ss) {
      const ds = (0, Gs.b)(ss);
      return (0, fs.vc)(ss, void 0 === ds ? void 0 : (0, Bs.displayNameOf)(ds))
    }

    function Xs(ss, ds) {
      return ss(Ys(ds))
    }
  },
  41760: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => Xs,
      f: () => Ys
    });
    var fs = xs(1201);
    const Bs = "(max-height: 420px), (max-width: 650px)";

    function Gs() {
      return (0, fs.e)(Bs)
    }

    function Ys(ss) {
      return (0, fs.h)(Bs, ss)
    }

    function Xs() {
      return (0, fs.g)(Bs)
    }
  },
  41767: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss) {
      let ds = fs.get(ss);
      return ds || (ds = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, fs.set(ss, ds)), ds
    }

    function Gs(ss, ds) {
      const xs = Bs(ss);
      xs.hidden !== ds && (xs.hidden = ds, ss.hidden = ds)
    }

    function Ys(ss, ds, xs) {
      const fs = Bs(ss);
      fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);