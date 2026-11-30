export const id = 716;
export const ids = [716];
export const modules = {
  65724: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      rebuildScenePbrPipelines: () => ls,
      rebuildSceneRenderables: () => Fs
    });
    var Ts = fs(54558),
      ws = (ss, Qs) => ss.order - Qs.order,
      Ds = 8,
      Ks = ss => Fs(ss);
    async function ls(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await vs(ss, "pbr", Qs)
    }
    async function Fs(ss) {
      await vs(ss, void 0, !1)
    }
    async function vs(ss, Qs, ls) {
      const Fs = ss;
      if (!Fs._built && !ls) return;
      const vs = Fs._lightListVersion ?? 0,
        Us = Fs.surface.engine,
        Hs = ss => {
          Fs._z ? ss.forEach((ss => ss())) : (0, Ts.e)(Us, (() => ss.forEach((ss => ss()))))
        };
      let as = !1,
        Bs = !1,
        Os = !1,
        As = !1;
      try {
        for (let ss = 1;; ss++) {
          if (void 0 !== Qs) {
            await Ms();
            break
          }
          if (es(Fs), await Ms(), !ys(Fs)) break;
          if (ss >= Ds) {
            Fs._rebuildHook = Ks, As = !0, Bs = !0;
            break
          }
        }
        Os = !0
      } finally {
        if (as && (Fs._renderables.sort(ws), Fs._renderableVersion++, Fs._materialEpoch++, Fs._built && Fs._frameGraph.build()), void 0 === Qs && Os && !Bs && (Fs._lightListVersion ?? 0) === vs) {
          const ss = Fs._pendingTopologyRetirements?.splice(0);
          ss?.length && Hs(ss), As || (Fs._rebuildHook = void 0)
        }
      }
      async function Ms() {
        for (const [ss, Ts] of Fs._groups) {
          if (void 0 !== Qs && ss._materialFamily !== Qs) continue;
          if (0 === Ts.length) {
            (Ts.o || Ts.r) && (ns(ss, Ts), as = !0);
            continue
          }
          const ws = Fs._runtimeBuilds;
          await (ws?.wait(Ts));
          let Ds = !1;
          const ls = async () => {
            const Qs = Fs._runtimeBuilds,
              fs = [...Ts].filter((Qs => Fs.meshes.includes(Qs) && Qs.material?._buildGroup === ss));
            if (0 === fs.length) return void ns(ss, Ts);
            const Ks = !!Ts.r,
              ls = Fs._disposables.length,
              vs = new Map,
              Us = new Map(fs.map((ss => [ss, ss.material])));
            for (const ss of fs) {
              const fs = Fs._meshDisposables.get(ss);
              fs && (vs.set(ss, fs), Fs._meshDisposables.delete(ss), Qs?.holdPendingDisposers(ss, fs))
            }
            let as, Bs;
            Fs._p = ss => (Bs = ss, !0);
            try {
              as = await ss(Fs, fs)
            } catch (Gs) {
              Bs?.[1]();
              for (const ws of fs) {
                const fs = vs.get(ws),
                  Ds = Fs._meshDisposables.get(ws);
                if (Ds && Ds !== fs)
                  for (const ss of Ds) ss();
                const Ks = Fs.meshes.includes(ws) && ws.material === Us.get(ws) && ws.material?._buildGroup === ss && Ts.includes(ws);
                fs && Ks ? Fs._meshDisposables.set(ws, fs) : (Fs._meshDisposables.delete(ws), fs && Hs(fs)), fs && Qs?.releasePendingDisposers(ws, fs)
              }
              throw Gs
            } finally {
              delete Fs._p
            }
            if (Fs._z || ws?._d()) {
              Bs?.[1]();
              for (const Qs of fs) {
                const ss = Fs._meshDisposables.get(Qs),
                  fs = vs.get(Qs);
                if (ss && ss !== fs)
                  for (const Qs of ss) Qs();
                Fs._meshDisposables.delete(Qs)
              }
              for (const Qs of Fs._disposables.splice(0)) Qs();
              const ss = [...vs.values()].flat();
              Hs(ss);
              for (const [fs, Ts] of vs) Qs?.releasePendingDisposers(fs, Ts);
              return
            }
            Bs?.[0](), ss._rebuildSingle = as.rebuildSingle, Ts.r = Fs._runtimeBuilds?.base(ss, as.rebuildSingle) ?? as.rebuildSingle, "pbr" === ss._materialFamily && as._G && (Ts._w = null), Ks && Ns(Fs, ls);
            const Os = new Set(fs.filter((Qs => Fs.meshes.includes(Qs) && Qs.material === Us.get(Qs) && Qs.material?._buildGroup === ss && Ts.includes(Qs))));
            if (Os.size !== fs.length && as.renderables.some((ss => !ss.mesh))) {
              for (const ss of fs) {
                const fs = Fs._meshDisposables.get(ss),
                  Ts = vs.get(ss);
                if (fs && fs !== Ts)
                  for (const ss of fs) ss();
                Ts && Fs.meshes.includes(ss) ? Fs._meshDisposables.set(ss, Ts) : (Fs._meshDisposables.delete(ss), Ts && Hs(Ts)), Ts && Qs?.releasePendingDisposers(ss, Ts)
              }
              return void(Ds = !0)
            }
            const As = new Set;
            for (const ss of fs)
              if (Os.has(ss)) As.add(ss.material), Fs._runtimeBuilds?.reset(ss);
              else {
                const fs = vs.get(ss),
                  Ts = Fs._meshDisposables.get(ss);
                if (Ts && Ts !== fs)
                  for (const ss of Ts) ss();
                fs && Fs.meshes.includes(ss) ? (Fs._meshDisposables.set(ss, fs), vs.delete(ss), Qs?.releasePendingDisposers(ss, fs)) : Fs._meshDisposables.delete(ss)
              } for (const ss of As) ss._csmGen = (ss._csmGen ?? 0) + 1;
            const Ms = Ts.o,
              ys = Ms?.length ? new Set(Ms) : null;
            for (let ss = Fs._renderables.length - 1; ss >= 0; ss--) {
              const Qs = Fs._renderables[ss];
              (Os.has(Qs.mesh) || ys?.has(Qs)) && Fs._renderables.splice(ss, 1)
            }
            const es = as.renderables.filter((ss => !ss.mesh || Os.has(ss.mesh)));
            Fs._renderables.push(...es), Ts.o = es;
            const cs = [...vs.values()].flat();
            Hs(cs);
            for (const [ss, Ts] of vs) Qs?.releasePendingDisposers(ss, Ts)
          }, {
            X: vs
          } = await Promise.resolve().then((() => fs(65265))), Us = 3;
          for (let Qs = 1;; Qs++) {
            if (Ds = !1, await vs(Fs, ss, ls), Fs._z || ws?._d()) return void(Bs = !0);
            if (!Ds) break;
            if (Qs >= Us) {
              ns(ss, Ts), Fs._rebuildHook = Ks, As = !0, Bs = !0;
              break
            }
          }
          Ds ? as = !0 : as = !0
        }
      }

      function ys(ss) {
        for (const Qs of ss.meshes) {
          const fs = Qs.material?._buildGroup;
          if (fs && !ss._groups.get(fs)?.includes(Qs)) return !0
        }
        return !1
      }

      function es(ss) {
        const Qs = new Map;
        for (const fs of ss.meshes) {
          const ss = fs.material?._buildGroup;
          if (!ss) continue;
          const Ts = Qs.get(ss);
          Ts ? Ts.push(fs) : Qs.set(ss, [fs])
        }
        for (const [fs, Ts] of ss._groups) {
          const ss = Qs.get(fs) ?? [];
          (Ts.length !== ss.length || ss.some(((ss, Qs) => Ts[Qs] !== ss))) && (Ts.length = 0, Ts.push(...ss)), Qs.delete(fs)
        }
        for (const [fs, Ts] of Qs) {
          const Qs = Ts;
          ss._groups.set(fs, Qs)
        }
      }

      function ns(ss, Qs) {
        const fs = Qs.o;
        if (fs?.length) {
          const ss = new Set(fs);
          for (let Qs = Fs._renderables.length - 1; Qs >= 0; Qs--) ss.has(Fs._renderables[Qs]) && Fs._renderables.splice(Qs, 1)
        }
        Qs.o = void 0, Qs.r = void 0, Fs._runtimeBuilds?.dropBase(ss), Fs._rebuildHook = Ks, As = !0
      }

      function Ns(ss, Qs) {
        const fs = new Set(ss._disposables.slice(0, Qs));
        for (let Ts = ss._disposables.length - 1; Ts >= Qs; Ts--) fs.has(ss._disposables[Ts]) && ss._disposables.splice(Ts, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);