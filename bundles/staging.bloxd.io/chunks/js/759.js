export const id = 759;
export const ids = [759];
export const modules = {
  68859: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      rebuildScenePbrPipelines: () => Ks,
      rebuildSceneRenderables: () => bs
    });
    var us = Gs(57612),
      ns = (ss, ws) => ss.order - ws.order,
      cs = 8,
      Es = ss => bs(ss);
    async function Ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await os(ss, "pbr", ws)
    }
    async function bs(ss) {
      await os(ss, void 0, !1)
    }
    async function os(ss, ws, Ks) {
      const bs = ss;
      if (!bs._built && !Ks) return;
      const os = bs._lightListVersion ?? 0,
        Zs = bs.surface.engine,
        Us = ss => {
          bs._z ? ss.forEach((ss => ss())) : (0, us.e)(Zs, (() => ss.forEach((ss => ss()))))
        };
      let Ps = !1,
        xs = !1,
        qs = !1,
        ks = !1;
      try {
        for (let ss = 1;; ss++) {
          if (void 0 !== ws) {
            await Qs();
            break
          }
          if (ls(bs), await Qs(), !Ms(bs)) break;
          if (ss >= cs) {
            bs._rebuildHook = Es, ks = !0, xs = !0;
            break
          }
        }
        qs = !0
      } finally {
        if (Ps && (bs._renderables.sort(ns), bs._renderableVersion++, bs._materialEpoch++, bs._built && bs._frameGraph.build()), void 0 === ws && qs && !xs && (bs._lightListVersion ?? 0) === os) {
          const ss = bs._pendingTopologyRetirements?.splice(0);
          ss?.length && Us(ss), ks || (bs._rebuildHook = void 0)
        }
      }
      async function Qs() {
        for (const [ss, us] of bs._groups) {
          if (void 0 !== ws && ss._materialFamily !== ws) continue;
          if (0 === us.length) {
            (us.o || us.r) && (Cs(ss, us), Ps = !0);
            continue
          }
          const ns = bs._runtimeBuilds;
          await (ns?.wait(us));
          let cs = !1;
          const Ks = async () => {
            const ws = bs._runtimeBuilds,
              Gs = [...us].filter((ws => bs.meshes.includes(ws) && ws.material?._buildGroup === ss));
            if (0 === Gs.length) return void Cs(ss, us);
            const Es = !!us.r,
              Ks = bs._disposables.length,
              os = new Map,
              Zs = new Map(Gs.map((ss => [ss, ss.material])));
            for (const ss of Gs) {
              const Gs = bs._meshDisposables.get(ss);
              Gs && (os.set(ss, Gs), bs._meshDisposables.delete(ss), ws?.holdPendingDisposers(ss, Gs))
            }
            let Ps, xs;
            bs._p = ss => (xs = ss, !0);
            try {
              Ps = await ss(bs, Gs)
            } catch (rs) {
              xs?.[1]();
              for (const ns of Gs) {
                const Gs = os.get(ns),
                  cs = bs._meshDisposables.get(ns);
                if (cs && cs !== Gs)
                  for (const ss of cs) ss();
                const Es = bs.meshes.includes(ns) && ns.material === Zs.get(ns) && ns.material?._buildGroup === ss && us.includes(ns);
                Gs && Es ? bs._meshDisposables.set(ns, Gs) : (bs._meshDisposables.delete(ns), Gs && Us(Gs)), Gs && ws?.releasePendingDisposers(ns, Gs)
              }
              throw rs
            } finally {
              delete bs._p
            }
            if (bs._z || ns?._d()) {
              xs?.[1]();
              for (const ws of Gs) {
                const ss = bs._meshDisposables.get(ws),
                  Gs = os.get(ws);
                if (ss && ss !== Gs)
                  for (const ws of ss) ws();
                bs._meshDisposables.delete(ws)
              }
              for (const ws of bs._disposables.splice(0)) ws();
              const ss = [...os.values()].flat();
              Us(ss);
              for (const [Gs, us] of os) ws?.releasePendingDisposers(Gs, us);
              return
            }
            xs?.[0](), ss._rebuildSingle = Ps.rebuildSingle, us.r = bs._runtimeBuilds?.base(ss, Ps.rebuildSingle) ?? Ps.rebuildSingle, "pbr" === ss._materialFamily && Ps._G && (us._w = null), Es && ms(bs, Ks);
            const qs = new Set(Gs.filter((ws => bs.meshes.includes(ws) && ws.material === Zs.get(ws) && ws.material?._buildGroup === ss && us.includes(ws))));
            if (qs.size !== Gs.length && Ps.renderables.some((ss => !ss.mesh))) {
              for (const ss of Gs) {
                const Gs = bs._meshDisposables.get(ss),
                  us = os.get(ss);
                if (Gs && Gs !== us)
                  for (const ss of Gs) ss();
                us && bs.meshes.includes(ss) ? bs._meshDisposables.set(ss, us) : (bs._meshDisposables.delete(ss), us && Us(us)), us && ws?.releasePendingDisposers(ss, us)
              }
              return void(cs = !0)
            }
            const ks = new Set;
            for (const ss of Gs)
              if (qs.has(ss)) ks.add(ss.material), bs._runtimeBuilds?.reset(ss);
              else {
                const Gs = os.get(ss),
                  us = bs._meshDisposables.get(ss);
                if (us && us !== Gs)
                  for (const ss of us) ss();
                Gs && bs.meshes.includes(ss) ? (bs._meshDisposables.set(ss, Gs), os.delete(ss), ws?.releasePendingDisposers(ss, Gs)) : bs._meshDisposables.delete(ss)
              } for (const ss of ks) ss._csmGen = (ss._csmGen ?? 0) + 1;
            const Qs = us.o,
              Ms = Qs?.length ? new Set(Qs) : null;
            for (let ss = bs._renderables.length - 1; ss >= 0; ss--) {
              const ws = bs._renderables[ss];
              (qs.has(ws.mesh) || Ms?.has(ws)) && bs._renderables.splice(ss, 1)
            }
            const ls = Ps.renderables.filter((ss => !ss.mesh || qs.has(ss.mesh)));
            bs._renderables.push(...ls), us.o = ls;
            const gs = [...os.values()].flat();
            Us(gs);
            for (const [ss, us] of os) ws?.releasePendingDisposers(ss, us)
          }, {
            X: os
          } = await Promise.resolve().then((() => Gs(68356))), Zs = 3;
          for (let ws = 1;; ws++) {
            if (cs = !1, await os(bs, ss, Ks), bs._z || ns?._d()) return void(xs = !0);
            if (!cs) break;
            if (ws >= Zs) {
              Cs(ss, us), bs._rebuildHook = Es, ks = !0, xs = !0;
              break
            }
          }
          cs ? Ps = !0 : Ps = !0
        }
      }

      function Ms(ss) {
        for (const ws of ss.meshes) {
          const Gs = ws.material?._buildGroup;
          if (Gs && !ss._groups.get(Gs)?.includes(ws)) return !0
        }
        return !1
      }

      function ls(ss) {
        const ws = new Map;
        for (const Gs of ss.meshes) {
          const ss = Gs.material?._buildGroup;
          if (!ss) continue;
          const us = ws.get(ss);
          us ? us.push(Gs) : ws.set(ss, [Gs])
        }
        for (const [Gs, us] of ss._groups) {
          const ss = ws.get(Gs) ?? [];
          (us.length !== ss.length || ss.some(((ss, ws) => us[ws] !== ss))) && (us.length = 0, us.push(...ss)), ws.delete(Gs)
        }
        for (const [Gs, us] of ws) {
          const ws = us;
          ss._groups.set(Gs, ws)
        }
      }

      function Cs(ss, ws) {
        const Gs = ws.o;
        if (Gs?.length) {
          const ss = new Set(Gs);
          for (let ws = bs._renderables.length - 1; ws >= 0; ws--) ss.has(bs._renderables[ws]) && bs._renderables.splice(ws, 1)
        }
        ws.o = void 0, ws.r = void 0, bs._runtimeBuilds?.dropBase(ss), bs._rebuildHook = Es, ks = !0
      }

      function ms(ss, ws) {
        const Gs = new Set(ss._disposables.slice(0, ws));
        for (let us = ss._disposables.length - 1; us >= ws; us--) Gs.has(ss._disposables[us]) && ss._disposables.splice(us, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);