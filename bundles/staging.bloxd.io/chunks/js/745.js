export const id = 745;
export const ids = [745];
export const modules = {
  67911: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      rebuildScenePbrPipelines: () => gs,
      rebuildSceneRenderables: () => vs
    });
    var Ps = qs(56642),
      as = (ss, Ms) => ss.order - Ms.order,
      Ys = 8,
      bs = ss => vs(ss);
    async function gs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await Fs(ss, "pbr", Ms)
    }
    async function vs(ss) {
      await Fs(ss, void 0, !1)
    }
    async function Fs(ss, Ms, gs) {
      const vs = ss;
      if (!vs._built && !gs) return;
      const Fs = vs._lightListVersion ?? 0,
        zs = vs.surface.engine,
        Xs = ss => {
          vs._z ? ss.forEach((ss => ss())) : (0, Ps.g)(zs, (() => ss.forEach((ss => ss()))))
        };
      let ds = !1,
        os = !1,
        Bs = !1,
        Os = !1;
      try {
        for (let ss = 1;; ss++) {
          if (void 0 !== Ms) {
            await is();
            break
          }
          if (ts(vs), await is(), !Ds(vs)) break;
          if (ss >= Ys) {
            vs._rebuildHook = bs, Os = !0, os = !0;
            break
          }
        }
        Bs = !0
      } finally {
        if (ds && (vs._renderables.sort(as), vs._renderableVersion++, vs._materialEpoch++, vs._built && vs._frameGraph.build()), void 0 === Ms && Bs && !os && (vs._lightListVersion ?? 0) === Fs) {
          const ss = vs._pendingTopologyRetirements?.splice(0);
          ss?.length && Xs(ss), Os || (vs._rebuildHook = void 0)
        }
      }
      async function is() {
        for (const [ss, Ps] of vs._groups) {
          if (void 0 !== Ms && ss._materialFamily !== Ms) continue;
          if (0 === Ps.length) {
            (Ps.o || Ps.r) && (Gs(ss, Ps), ds = !0);
            continue
          }
          const as = vs._runtimeBuilds;
          await (as?.wait(Ps));
          let Ys = !1;
          const gs = async () => {
            const Ms = vs._runtimeBuilds,
              qs = [...Ps].filter((Ms => vs.meshes.includes(Ms) && Ms.material?._buildGroup === ss));
            if (0 === qs.length) return void Gs(ss, Ps);
            const bs = !!Ps.r,
              gs = vs._disposables.length,
              Fs = new Map,
              zs = new Map(qs.map((ss => [ss, ss.material])));
            for (const ss of qs) {
              const qs = vs._meshDisposables.get(ss);
              qs && (Fs.set(ss, qs), vs._meshDisposables.delete(ss), Ms?.holdPendingDisposers(ss, qs))
            }
            let ds, os;
            vs._p = ss => (os = ss, !0);
            try {
              ds = await ss(vs, qs)
            } catch (Qs) {
              os?.[1]();
              for (const as of qs) {
                const qs = Fs.get(as),
                  Ys = vs._meshDisposables.get(as);
                if (Ys && Ys !== qs)
                  for (const ss of Ys) ss();
                const bs = vs.meshes.includes(as) && as.material === zs.get(as) && as.material?._buildGroup === ss && Ps.includes(as);
                qs && bs ? vs._meshDisposables.set(as, qs) : (vs._meshDisposables.delete(as), qs && Xs(qs)), qs && Ms?.releasePendingDisposers(as, qs)
              }
              throw Qs
            } finally {
              delete vs._p
            }
            if (vs._z || as?._d()) {
              os?.[1]();
              for (const Ms of qs) {
                const ss = vs._meshDisposables.get(Ms),
                  qs = Fs.get(Ms);
                if (ss && ss !== qs)
                  for (const Ms of ss) Ms();
                vs._meshDisposables.delete(Ms)
              }
              for (const Ms of vs._disposables.splice(0)) Ms();
              const ss = [...Fs.values()].flat();
              Xs(ss);
              for (const [qs, Ps] of Fs) Ms?.releasePendingDisposers(qs, Ps);
              return
            }
            os?.[0](), ss._rebuildSingle = ds.rebuildSingle, Ps.r = vs._runtimeBuilds?.base(ss, ds.rebuildSingle) ?? ds.rebuildSingle, "pbr" === ss._materialFamily && ds._G && (Ps._w = null), bs && Zs(vs, gs);
            const Bs = new Set(qs.filter((Ms => vs.meshes.includes(Ms) && Ms.material === zs.get(Ms) && Ms.material?._buildGroup === ss && Ps.includes(Ms))));
            if (Bs.size !== qs.length && ds.renderables.some((ss => !ss.mesh))) {
              for (const ss of qs) {
                const qs = vs._meshDisposables.get(ss),
                  Ps = Fs.get(ss);
                if (qs && qs !== Ps)
                  for (const ss of qs) ss();
                Ps && vs.meshes.includes(ss) ? vs._meshDisposables.set(ss, Ps) : (vs._meshDisposables.delete(ss), Ps && Xs(Ps)), Ps && Ms?.releasePendingDisposers(ss, Ps)
              }
              return void(Ys = !0)
            }
            const Os = new Set;
            for (const ss of qs)
              if (Bs.has(ss)) Os.add(ss.material), vs._runtimeBuilds?.reset(ss);
              else {
                const qs = Fs.get(ss),
                  Ps = vs._meshDisposables.get(ss);
                if (Ps && Ps !== qs)
                  for (const ss of Ps) ss();
                qs && vs.meshes.includes(ss) ? (vs._meshDisposables.set(ss, qs), Fs.delete(ss), Ms?.releasePendingDisposers(ss, qs)) : vs._meshDisposables.delete(ss)
              } for (const ss of Os) ss._csmGen = (ss._csmGen ?? 0) + 1;
            const is = Ps.o,
              Ds = is?.length ? new Set(is) : null;
            for (let ss = vs._renderables.length - 1; ss >= 0; ss--) {
              const Ms = vs._renderables[ss];
              (Bs.has(Ms.mesh) || Ds?.has(Ms)) && vs._renderables.splice(ss, 1)
            }
            const ts = ds.renderables.filter((ss => !ss.mesh || Bs.has(ss.mesh)));
            vs._renderables.push(...ts), Ps.o = ts;
            const Us = [...Fs.values()].flat();
            Xs(Us);
            for (const [ss, Ps] of Fs) Ms?.releasePendingDisposers(ss, Ps)
          }, {
            X: Fs
          } = await Promise.resolve().then((() => qs(67414))), zs = 3;
          for (let Ms = 1;; Ms++) {
            if (Ys = !1, await Fs(vs, ss, gs), vs._z || as?._d()) return void(os = !0);
            if (!Ys) break;
            if (Ms >= zs) {
              Gs(ss, Ps), vs._rebuildHook = bs, Os = !0, os = !0;
              break
            }
          }
          Ys ? ds = !0 : ds = !0
        }
      }

      function Ds(ss) {
        for (const Ms of ss.meshes) {
          const qs = Ms.material?._buildGroup;
          if (qs && !ss._groups.get(qs)?.includes(Ms)) return !0
        }
        return !1
      }

      function ts(ss) {
        const Ms = new Map;
        for (const qs of ss.meshes) {
          const ss = qs.material?._buildGroup;
          if (!ss) continue;
          const Ps = Ms.get(ss);
          Ps ? Ps.push(qs) : Ms.set(ss, [qs])
        }
        for (const [qs, Ps] of ss._groups) {
          const ss = Ms.get(qs) ?? [];
          (Ps.length !== ss.length || ss.some(((ss, Ms) => Ps[Ms] !== ss))) && (Ps.length = 0, Ps.push(...ss)), Ms.delete(qs)
        }
        for (const [qs, Ps] of Ms) {
          const Ms = Ps;
          ss._groups.set(qs, Ms)
        }
      }

      function Gs(ss, Ms) {
        const qs = Ms.o;
        if (qs?.length) {
          const ss = new Set(qs);
          for (let Ms = vs._renderables.length - 1; Ms >= 0; Ms--) ss.has(vs._renderables[Ms]) && vs._renderables.splice(Ms, 1)
        }
        Ms.o = void 0, Ms.r = void 0, vs._runtimeBuilds?.dropBase(ss), vs._rebuildHook = bs, Os = !0
      }

      function Zs(ss, Ms) {
        const qs = new Set(ss._disposables.slice(0, Ms));
        for (let Ps = ss._disposables.length - 1; Ps >= Ms; Ps--) qs.has(ss._disposables[Ps]) && ss._disposables.splice(Ps, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);