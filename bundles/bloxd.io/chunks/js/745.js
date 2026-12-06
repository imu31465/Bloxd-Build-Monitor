export const id = 745;
export const ids = [745];
export const modules = {
  67783: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      rebuildScenePbrPipelines: () => Os,
      rebuildSceneRenderables: () => zs
    });
    var ks = ts(56626),
      os = (ss, Cs) => ss.order - Cs.order,
      Es = 8,
      Ps = ss => zs(ss);
    async function Os(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await hs(ss, "pbr", Cs)
    }
    async function zs(ss) {
      await hs(ss, void 0, !1)
    }
    async function hs(ss, Cs, Os) {
      const zs = ss;
      if (!zs._built && !Os) return;
      const hs = zs._lightListVersion ?? 0,
        ps = zs.surface.engine,
        xs = ss => {
          zs._z ? ss.forEach((ss => ss())) : (0, ks.f)(ps, (() => ss.forEach((ss => ss()))))
        };
      let Ds = !1,
        qs = !1,
        fs = !1,
        Hs = !1;
      try {
        for (let ss = 1;; ss++) {
          if (void 0 !== Cs) {
            await Ts();
            break
          }
          if (ws(zs), await Ts(), !Ms(zs)) break;
          if (ss >= Es) {
            zs._rebuildHook = Ps, Hs = !0, qs = !0;
            break
          }
        }
        fs = !0
      } finally {
        if (Ds && (zs._renderables.sort(os), zs._renderableVersion++, zs._materialEpoch++, zs._built && zs._frameGraph.build()), void 0 === Cs && fs && !qs && (zs._lightListVersion ?? 0) === hs) {
          const ss = zs._pendingTopologyRetirements?.splice(0);
          ss?.length && xs(ss), Hs || (zs._rebuildHook = void 0)
        }
      }
      async function Ts() {
        for (const [ss, ks] of zs._groups) {
          if (void 0 !== Cs && ss._materialFamily !== Cs) continue;
          if (0 === ks.length) {
            (ks.o || ks.r) && (Xs(ss, ks), Ds = !0);
            continue
          }
          const os = zs._runtimeBuilds;
          await (os?.wait(ks));
          let Es = !1;
          const Os = async () => {
            const Cs = zs._runtimeBuilds,
              ts = [...ks].filter((Cs => zs.meshes.includes(Cs) && Cs.material?._buildGroup === ss));
            if (0 === ts.length) return void Xs(ss, ks);
            const Ps = !!ks.r,
              Os = zs._disposables.length,
              hs = new Map,
              ps = new Map(ts.map((ss => [ss, ss.material])));
            for (const ss of ts) {
              const ts = zs._meshDisposables.get(ss);
              ts && (hs.set(ss, ts), zs._meshDisposables.delete(ss), Cs?.holdPendingDisposers(ss, ts))
            }
            let Ds, qs;
            zs._p = ss => (qs = ss, !0);
            try {
              Ds = await ss(zs, ts)
            } catch (us) {
              qs?.[1]();
              for (const os of ts) {
                const ts = hs.get(os),
                  Es = zs._meshDisposables.get(os);
                if (Es && Es !== ts)
                  for (const ss of Es) ss();
                const Ps = zs.meshes.includes(os) && os.material === ps.get(os) && os.material?._buildGroup === ss && ks.includes(os);
                ts && Ps ? zs._meshDisposables.set(os, ts) : (zs._meshDisposables.delete(os), ts && xs(ts)), ts && Cs?.releasePendingDisposers(os, ts)
              }
              throw us
            } finally {
              delete zs._p
            }
            if (zs._z || os?._d()) {
              qs?.[1]();
              for (const Cs of ts) {
                const ss = zs._meshDisposables.get(Cs),
                  ts = hs.get(Cs);
                if (ss && ss !== ts)
                  for (const Cs of ss) Cs();
                zs._meshDisposables.delete(Cs)
              }
              for (const Cs of zs._disposables.splice(0)) Cs();
              const ss = [...hs.values()].flat();
              xs(ss);
              for (const [ts, ks] of hs) Cs?.releasePendingDisposers(ts, ks);
              return
            }
            qs?.[0](), ss._rebuildSingle = Ds.rebuildSingle, ks.r = zs._runtimeBuilds?.base(ss, Ds.rebuildSingle) ?? Ds.rebuildSingle, "pbr" === ss._materialFamily && Ds._G && (ks._w = null), Ps && As(zs, Os);
            const fs = new Set(ts.filter((Cs => zs.meshes.includes(Cs) && Cs.material === ps.get(Cs) && Cs.material?._buildGroup === ss && ks.includes(Cs))));
            if (fs.size !== ts.length && Ds.renderables.some((ss => !ss.mesh))) {
              for (const ss of ts) {
                const ts = zs._meshDisposables.get(ss),
                  ks = hs.get(ss);
                if (ts && ts !== ks)
                  for (const ss of ts) ss();
                ks && zs.meshes.includes(ss) ? zs._meshDisposables.set(ss, ks) : (zs._meshDisposables.delete(ss), ks && xs(ks)), ks && Cs?.releasePendingDisposers(ss, ks)
              }
              return void(Es = !0)
            }
            const Hs = new Set;
            for (const ss of ts)
              if (fs.has(ss)) Hs.add(ss.material), zs._runtimeBuilds?.reset(ss);
              else {
                const ts = hs.get(ss),
                  ks = zs._meshDisposables.get(ss);
                if (ks && ks !== ts)
                  for (const ss of ks) ss();
                ts && zs.meshes.includes(ss) ? (zs._meshDisposables.set(ss, ts), hs.delete(ss), Cs?.releasePendingDisposers(ss, ts)) : zs._meshDisposables.delete(ss)
              } for (const ss of Hs) ss._csmGen = (ss._csmGen ?? 0) + 1;
            const Ts = ks.o,
              Ms = Ts?.length ? new Set(Ts) : null;
            for (let ss = zs._renderables.length - 1; ss >= 0; ss--) {
              const Cs = zs._renderables[ss];
              (fs.has(Cs.mesh) || Ms?.has(Cs)) && zs._renderables.splice(ss, 1)
            }
            const ws = Ds.renderables.filter((ss => !ss.mesh || fs.has(ss.mesh)));
            zs._renderables.push(...ws), ks.o = ws;
            const Ss = [...hs.values()].flat();
            xs(Ss);
            for (const [ss, ks] of hs) Cs?.releasePendingDisposers(ss, ks)
          }, {
            X: hs
          } = await Promise.resolve().then((() => ts(67290))), ps = 3;
          for (let Cs = 1;; Cs++) {
            if (Es = !1, await hs(zs, ss, Os), zs._z || os?._d()) return void(qs = !0);
            if (!Es) break;
            if (Cs >= ps) {
              Xs(ss, ks), zs._rebuildHook = Ps, Hs = !0, qs = !0;
              break
            }
          }
          Es ? Ds = !0 : Ds = !0
        }
      }

      function Ms(ss) {
        for (const Cs of ss.meshes) {
          const ts = Cs.material?._buildGroup;
          if (ts && !ss._groups.get(ts)?.includes(Cs)) return !0
        }
        return !1
      }

      function ws(ss) {
        const Cs = new Map;
        for (const ts of ss.meshes) {
          const ss = ts.material?._buildGroup;
          if (!ss) continue;
          const ks = Cs.get(ss);
          ks ? ks.push(ts) : Cs.set(ss, [ts])
        }
        for (const [ts, ks] of ss._groups) {
          const ss = Cs.get(ts) ?? [];
          (ks.length !== ss.length || ss.some(((ss, Cs) => ks[Cs] !== ss))) && (ks.length = 0, ks.push(...ss)), Cs.delete(ts)
        }
        for (const [ts, ks] of Cs) {
          const Cs = ks;
          ss._groups.set(ts, Cs)
        }
      }

      function Xs(ss, Cs) {
        const ts = Cs.o;
        if (ts?.length) {
          const ss = new Set(ts);
          for (let Cs = zs._renderables.length - 1; Cs >= 0; Cs--) ss.has(zs._renderables[Cs]) && zs._renderables.splice(Cs, 1)
        }
        Cs.o = void 0, Cs.r = void 0, zs._runtimeBuilds?.dropBase(ss), zs._rebuildHook = Ps, Hs = !0
      }

      function As(ss, Cs) {
        const ts = new Set(ss._disposables.slice(0, Cs));
        for (let ks = ss._disposables.length - 1; ks >= Cs; ks--) ts.has(ss._disposables[ks]) && ss._disposables.splice(ks, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);