export const id = 729;
export const ids = [729];
export const modules = {
  68356: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      A: () => os,
      B: () => Us,
      C: () => Zs,
      X: () => Ps
    });
    var us = Gs(57612),
      ns = (ss, ws) => ss.order - ws.order;

    function cs(ss, ws, Gs) {
      ss.pendingDisposers.set(ws, Gs)
    }

    function Es(ss, ws, Gs) {
      Gs && ss.pendingDisposers.get(ws) === Gs && ss.pendingDisposers.delete(ws)
    }
    var Ks = null,
      bs = null;

    function os(ss, ws, Gs, us) {
      if (!ws || Gs.material !== ws) return us ?? Promise.resolve();
      const ns = Us(ss, ws._buildGroup, Gs);
      return us ? Promise.all([us, ns]).then((() => {})) : ns
    }

    function Zs(ss, ws, Gs) {
      let us = Gs;
      for (const ns of ws) {
        const ws = Array.isArray(ns),
          Gs = ws ? ns[0] : ns;
        us = os(ss, ws ? ns[1] : Gs.material, Gs, us)
      }
      return (us ?? Promise.resolve()).catch((ws => {
        ss._runtimeBuilds?._x(ws)
      }))
    }

    function Us(ss, ws, us) {
      if (ss._z || !ss.meshes.includes(us)) return ss._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(ss, ws, Gs) {
          for (const [ns, cs] of ss._groups)
            if (ns !== ws) {
              const ss = cs.indexOf(Gs);
              ss >= 0 && cs.splice(ss, 1)
            } let us = ss._groups.get(ws);
          us || (us = [], ss._groups.set(ws, us));
          us.includes(Gs) || us.push(Gs)
        }(ss, ws, us), "pbr" === ws._materialFamily && (ss._built || ss._groups.get(ws)?.r)) {
        const ws = ss._runtimeBuilds ?? xs(ss),
          us = Gs.e(759).then((() => Gs(68859))).then((ws => {
            let {
              rebuildScenePbrPipelines: Gs
            } = ws;
            return ss._z ? void 0 : Gs(ss, !0)
          })).catch((ws => {
            ss._runtimeBuilds?._x(ws)
          }));
        return ws.track(us)
      }
      return (ss._runtimeBuilds ?? xs(ss)).queue(ws, us).catch((() => {}))
    }

    function Ps(ss, ws, Gs) {
      return ss._z ? Promise.resolve(void 0) : (ss._runtimeBuilds ?? xs(ss)).exclusive(ws, Gs)
    }

    function xs(ss) {
      const ws = {
          SP: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        Gs = ss,
        os = {
          queue: (Gs, Zs) => {
            const Us = (ws.generations.get(Zs) ?? 0) + 1,
              Ps = Zs.material;
            ws.generations.set(Zs, Us);
            const xs = ws.chains.get(Zs),
              qs = [ws.tail, Ks?.get(Gs)].filter((ss => !!ss));
            let ks = () => {};
            const Cs = new Promise((ss => {
              ks = ss
            }));
            ws.tail = Cs, (Ks ??= new WeakMap).set(Gs, Cs);
            const ms = (xs ? xs.catch((() => {})) : Promise.resolve()).then((() => Promise.all(qs))).then((() => async function(ss, ws, Gs, Ks, os, Zs) {
              if (!Qs(ss, ws, Gs, Ks, os, Zs)) return;
              const Us = ss._meshDisposables.get(Ks);
              Us && (ss._meshDisposables.delete(Ks), cs(ws, Ks, Us));
              const Ps = Gs._rebuildSingle,
                xs = bs?.get(Gs)?.YV.get(ss) ?? ss._groups.get(Gs)?.r,
                qs = !!ss._groups.get(Gs)?.r,
                ks = ss._disposables.length,
                Cs = ss,
                ms = Cs._pbrGeomContext;
              let gs, rs;
              try {
                rs = await Gs(ss, [Ks]), gs = Cs._pbrGeomContext
              } catch (Fs) {
                if (Ms(ss, ws, Ks, Us), ls(ss, ws), !Qs(ss, ws, Gs, Ks, os, Zs)) return;
                throw Fs
              } finally {
                Gs._rebuildSingle = Ps, "pbr" === Gs._materialFamily && qs && (Cs._pbrGeomContext = ms)
              }
              if (!Qs(ss, ws, Gs, Ks, os, Zs)) return Ms(ss, ws, Ks, Us), void ls(ss, ws);
              for (let us = ss._renderables.length - 1; us >= 0; us--) ss._renderables[us].mesh === Ks && ss._renderables.splice(us, 1);
              if (Us) {
                for (const ws of Us) {
                  const Gs = ss._disposables.indexOf(ws);
                  Gs >= 0 && ss._disposables.splice(Gs, 1);
                  const us = ws.p;
                  if (us) {
                    us._disposed = !0;
                    const ss = us._owner;
                    if (ss) {
                      const ws = ss.indexOf(us);
                      ws >= 0 && ss.splice(ws, 1), us._owner = void 0, 0 === ss.length && us._onOwnerEmpty?.()
                    } else us._onOwnerEmpty?.();
                    us._onOwnerEmpty && (us._onOwnerEmpty = void 0)
                  }
                }(0, us.e)(ss.surface.engine, (() => {
                  for (const ss of Us) ss()
                }))
              }
              Es(ws, Ks, Us), ss._renderables.push(...rs.renderables);
              const Ds = ss._groups.get(Gs);
              Ds && (Ds.o = [...(Ds.o ?? []).filter((ss => ss.mesh !== Ks)), ...rs.renderables]);
              rs.updater && ss._uniformUpdaters.push(rs.updater);
              qs && function(ss, ws) {
                const Gs = new Set(ss._disposables.slice(0, ws));
                for (let us = ss._disposables.length - 1; us >= ws; us--) Gs.has(ss._disposables[us]) && ss._disposables.splice(us, 1)
              }(ss, ks);
              "pbr" === Gs._materialFamily && qs && gs && (Cs._pbrMeshGeomContexts ??= new WeakMap).set(Ks, gs);
              (function(ss, ws, Gs, us, ns, cs) {
                let Es = bs?.get(Gs);
                if (!Es) {
                  const ss = new WeakMap,
                    ws = new WeakMap,
                    us = (us, ns, cs, Es) => {
                      const Ks = ss.get(us)?.get(ns);
                      if (Ks) return Ks(us, ns, cs, Es);
                      const bs = ws.get(us) ?? us._groups.get(Gs)?.r;
                      if (bs) return bs(us, ns, cs, Es);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Es = {
                    YV: ws,
                    dispatch: us,
                    scenes: ss
                  }, (bs ??= new WeakMap).set(Gs, Es)
                }
                let Ks = Es.scenes.get(ss);
                Ks || (Ks = new WeakMap, Es.scenes.set(ss, Ks));
                Ks.set(us, ns), Es.YV.has(ss) || Es.YV.set(ss, cs ?? ns);
                const os = ss._groups.get(Gs);
                os && (os.r = Es.dispatch);
                let Zs = ws.installed.get(us);
                Zs || (Zs = new Set, ws.installed.set(us, Zs));
                Zs.add(Gs), ws.installedMeshes.add(us)
              })(ss, ws, Gs, Ks, rs.rebuildSingle, qs ? xs : rs.rebuildSingle), Ks.material._csmGen = (Ks.material._csmGen ?? 0) + 1;
              const ys = ss._groups.get(Gs);
              ys && !qs && (ys.r = rs.rebuildSingle);
              ss._renderables.sort(ns), ss._renderableVersion++, ss._materialEpoch++
            }(ss, ws, Gs, Zs, Ps, Us))).catch((us => {
              throw Qs(ss, ws, Gs, Zs, Ps, Us) && (ws.error = us instanceof Error ? us : new Error("Runtime mesh build failed", {
                cause: us
              })), us
            })).finally((() => {
              ks(), ws.tail === Cs && (ws.tail = null), Ks?.get(Gs) === Cs && Ks.delete(Gs)
            })).finally((() => {
              ws.chains.get(Zs) === ms && ws.chains.delete(Zs)
            }));
            return ws.chains.set(Zs, ms), os.track(ms)
          },
          all: () => Promise.all(ws.active).then((() => {})),
          track: ss => {
            const Gs = ss.finally((() => ws.active.delete(Gs)));
            return ws.active.add(Gs), Promise.all(ws.active).then((() => {}))
          },
          base: (ws, Gs) => {
            const us = bs?.get(ws);
            return us && us.YV.set(ss, Gs), us?.dispatch ?? Gs
          },
          get w() {
            return !!ws.tail
          },
          pendingDisposers: ss => ws.pendingDisposers.get(ss),
          holdPendingDisposers: (ss, Gs) => cs(ws, ss, Gs),
          releasePendingDisposers: (ss, Gs) => Es(ws, ss, Gs),
          reset: us => {
            ks(ss, ws, us), Gs._pbrMeshGeomContexts?.delete(us)
          },
          remove: us => {
            ws.generations.set(us, (ws.generations.get(us) ?? 0) + 1), ws.chains.delete(us), qs(ss, ws, us), Gs._pbrMeshGeomContexts?.delete(us)
          },
          dropBase: ws => {
            const Gs = bs?.get(ws);
            Gs && (Gs.YV.delete(ss), Gs.scenes.delete(ss))
          },
          wait: async ss => {
            const Gs = new Set;
            for (const us of ss) {
              const ss = ws.chains.get(us);
              ss && Gs.add(ss)
            }
            await Promise.all(Gs)
          },
          _e: function() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (ws.error) {
              const Gs = ws.error;
              throw ss && (ws.error = null), Gs
            }
          },
          _x: ss => {
            ws.error = ss instanceof Error ? ss : new Error("Runtime mesh build failed", {
              cause: ss
            })
          },
          _d: () => ws.SP,
          exclusive: (ss, Gs) => {
            const us = [];
            ws.tail && us.push(ws.tail);
            const ns = Ks?.get(ss);
            ns && us.push(ns);
            const cs = Promise.all(us).then(Gs),
              Es = cs.then((() => {}), (() => {}));
            return ws.tail = Es, (Ks ??= new WeakMap).set(ss, Es), Es.then((() => {
              ws.tail === Es && (ws.tail = null), Ks?.get(ss) === Es && Ks.delete(ss)
            })), cs
          }
        };
      return ss._runtimeBuilds = os, (ss._beforeRender ??= []).push((() => {
        os._e()
      })), ss._disposables.push((() => {
        ws.SP = !0, ws.active.clear();
        for (const Gs of ws.installedMeshes) ks(ss, ws, Gs);
        for (const ws of ss._groups.keys()) bs?.get(ws)?.YV.delete(ss);
        ss._runtimeBuilds = void 0, Gs._pbrMeshGeomContexts = void 0
      })), os
    }

    function qs(ss, ws, Gs) {
      const us = ws.installed.get(Gs);
      if (us) {
        for (const ws of us) bs?.get(ws)?.scenes.get(ss)?.delete(Gs);
        ws.installed.delete(Gs), ws.installedMeshes.delete(Gs)
      }
    }

    function ks(ss, ws, Gs) {
      qs(ss, ws, Gs)
    }

    function Qs(ss, ws, Gs, us, ns, cs) {
      return !ws.SP && ws.generations.get(us) === cs && ss.meshes.includes(us) && us.material === ns && ns._buildGroup === Gs
    }

    function Ms(ss, ws, Gs, ns) {
      const cs = ss._meshDisposables.get(Gs);
      if (cs && cs !== ns) {
        ss._meshDisposables.delete(Gs);
        for (const ss of cs) ss()
      }
      if (ns)
        if (ss.meshes.includes(Gs)) ss._meshDisposables.set(Gs, ns);
        else if (ws.SP)
        for (const us of ns) us();
      else(0, us.e)(ss.surface.engine, (() => {
        for (const ss of ns) ss()
      }));
      Es(ws, Gs, ns)
    }

    function ls(ss, ws) {
      if (!ws.SP) return;
      const Gs = ss._disposables.splice(0);
      for (const us of Gs) us()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);