export const id = 715;
export const ids = [715];
export const modules = {
  67414: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      A: () => Fs,
      B: () => Xs,
      C: () => zs,
      X: () => ds
    });
    var Ps = qs(56642),
      as = (ss, Ms) => ss.order - Ms.order;

    function Ys(ss, Ms, qs) {
      ss.pendingDisposers.set(Ms, qs)
    }

    function bs(ss, Ms, qs) {
      qs && ss.pendingDisposers.get(Ms) === qs && ss.pendingDisposers.delete(Ms)
    }
    var gs = null,
      vs = null;

    function Fs(ss, Ms, qs, Ps) {
      if (!Ms || qs.material !== Ms) return Ps ?? Promise.resolve();
      const as = Xs(ss, Ms._buildGroup, qs);
      return Ps ? Promise.all([Ps, as]).then((() => {})) : as
    }

    function zs(ss, Ms, qs) {
      let Ps = qs;
      for (const as of Ms) {
        const Ms = Array.isArray(as),
          qs = Ms ? as[0] : as;
        Ps = Fs(ss, Ms ? as[1] : qs.material, qs, Ps)
      }
      return (Ps ?? Promise.resolve()).catch((Ms => {
        ss._runtimeBuilds?._x(Ms)
      }))
    }

    function Xs(ss, Ms, Ps) {
      if (ss._z || !ss.meshes.includes(Ps)) return ss._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(ss, Ms, qs) {
          for (const [as, Ys] of ss._groups)
            if (as !== Ms) {
              const ss = Ys.indexOf(qs);
              ss >= 0 && Ys.splice(ss, 1)
            } let Ps = ss._groups.get(Ms);
          Ps || (Ps = [], ss._groups.set(Ms, Ps));
          Ps.includes(qs) || Ps.push(qs)
        }(ss, Ms, Ps), "pbr" === Ms._materialFamily && (ss._built || ss._groups.get(Ms)?.r)) {
        const Ms = ss._runtimeBuilds ?? os(ss),
          Ps = qs.e(745).then((() => qs(67911))).then((Ms => {
            let {
              rebuildScenePbrPipelines: qs
            } = Ms;
            return ss._z ? void 0 : qs(ss, !0)
          })).catch((Ms => {
            ss._runtimeBuilds?._x(Ms)
          }));
        return Ms.track(Ps)
      }
      return (ss._runtimeBuilds ?? os(ss)).queue(Ms, Ps).catch((() => {}))
    }

    function ds(ss, Ms, qs) {
      return ss._z ? Promise.resolve(void 0) : (ss._runtimeBuilds ?? os(ss)).exclusive(Ms, qs)
    }

    function os(ss) {
      const Ms = {
          kB: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        qs = ss,
        Fs = {
          queue: (qs, zs) => {
            const Xs = (Ms.generations.get(zs) ?? 0) + 1,
              ds = zs.material;
            Ms.generations.set(zs, Xs);
            const os = Ms.chains.get(zs),
              Bs = [Ms.tail, gs?.get(qs)].filter((ss => !!ss));
            let Os = () => {};
            const Gs = new Promise((ss => {
              Os = ss
            }));
            Ms.tail = Gs, (gs ??= new WeakMap).set(qs, Gs);
            const Zs = (os ? os.catch((() => {})) : Promise.resolve()).then((() => Promise.all(Bs))).then((() => async function(ss, Ms, qs, gs, Fs, zs) {
              if (!is(ss, Ms, qs, gs, Fs, zs)) return;
              const Xs = ss._meshDisposables.get(gs);
              Xs && (ss._meshDisposables.delete(gs), Ys(Ms, gs, Xs));
              const ds = qs._rebuildSingle,
                os = vs?.get(qs)?.vy.get(ss) ?? ss._groups.get(qs)?.r,
                Bs = !!ss._groups.get(qs)?.r,
                Os = ss._disposables.length,
                Gs = ss,
                Zs = Gs._pbrGeomContext;
              let Us, Qs;
              try {
                Qs = await qs(ss, [gs]), Us = Gs._pbrGeomContext
              } catch (cs) {
                if (Ds(ss, Ms, gs, Xs), ts(ss, Ms), !is(ss, Ms, qs, gs, Fs, zs)) return;
                throw cs
              } finally {
                qs._rebuildSingle = ds, "pbr" === qs._materialFamily && Bs && (Gs._pbrGeomContext = Zs)
              }
              if (!is(ss, Ms, qs, gs, Fs, zs)) return Ds(ss, Ms, gs, Xs), void ts(ss, Ms);
              for (let Ps = ss._renderables.length - 1; Ps >= 0; Ps--) ss._renderables[Ps].mesh === gs && ss._renderables.splice(Ps, 1);
              if (Xs) {
                for (const Ms of Xs) {
                  const qs = ss._disposables.indexOf(Ms);
                  qs >= 0 && ss._disposables.splice(qs, 1);
                  const Ps = Ms.p;
                  if (Ps) {
                    Ps._disposed = !0;
                    const ss = Ps._owner;
                    if (ss) {
                      const Ms = ss.indexOf(Ps);
                      Ms >= 0 && ss.splice(Ms, 1), Ps._owner = void 0, 0 === ss.length && Ps._onOwnerEmpty?.()
                    } else Ps._onOwnerEmpty?.();
                    Ps._onOwnerEmpty && (Ps._onOwnerEmpty = void 0)
                  }
                }(0, Ps.g)(ss.surface.engine, (() => {
                  for (const ss of Xs) ss()
                }))
              }
              bs(Ms, gs, Xs), ss._renderables.push(...Qs.renderables);
              const Ws = ss._groups.get(qs);
              Ws && (Ws.o = [...(Ws.o ?? []).filter((ss => ss.mesh !== gs)), ...Qs.renderables]);
              Qs.updater && ss._uniformUpdaters.push(Qs.updater);
              Bs && function(ss, Ms) {
                const qs = new Set(ss._disposables.slice(0, Ms));
                for (let Ps = ss._disposables.length - 1; Ps >= Ms; Ps--) qs.has(ss._disposables[Ps]) && ss._disposables.splice(Ps, 1)
              }(ss, Os);
              "pbr" === qs._materialFamily && Bs && Us && (Gs._pbrMeshGeomContexts ??= new WeakMap).set(gs, Us);
              (function(ss, Ms, qs, Ps, as, Ys) {
                let bs = vs?.get(qs);
                if (!bs) {
                  const ss = new WeakMap,
                    Ms = new WeakMap,
                    Ps = (Ps, as, Ys, bs) => {
                      const gs = ss.get(Ps)?.get(as);
                      if (gs) return gs(Ps, as, Ys, bs);
                      const vs = Ms.get(Ps) ?? Ps._groups.get(qs)?.r;
                      if (vs) return vs(Ps, as, Ys, bs);
                      throw new Error("Material group has not completed its initial build")
                    };
                  bs = {
                    vy: Ms,
                    dispatch: Ps,
                    scenes: ss
                  }, (vs ??= new WeakMap).set(qs, bs)
                }
                let gs = bs.scenes.get(ss);
                gs || (gs = new WeakMap, bs.scenes.set(ss, gs));
                gs.set(Ps, as), bs.vy.has(ss) || bs.vy.set(ss, Ys ?? as);
                const Fs = ss._groups.get(qs);
                Fs && (Fs.r = bs.dispatch);
                let zs = Ms.installed.get(Ps);
                zs || (zs = new Set, Ms.installed.set(Ps, zs));
                zs.add(qs), Ms.installedMeshes.add(Ps)
              })(ss, Ms, qs, gs, Qs.rebuildSingle, Bs ? os : Qs.rebuildSingle), gs.material._csmGen = (gs.material._csmGen ?? 0) + 1;
              const Es = ss._groups.get(qs);
              Es && !Bs && (Es.r = Qs.rebuildSingle);
              ss._renderables.sort(as), ss._renderableVersion++, ss._materialEpoch++
            }(ss, Ms, qs, zs, ds, Xs))).catch((Ps => {
              throw is(ss, Ms, qs, zs, ds, Xs) && (Ms.error = Ps instanceof Error ? Ps : new Error("Runtime mesh build failed", {
                cause: Ps
              })), Ps
            })).finally((() => {
              Os(), Ms.tail === Gs && (Ms.tail = null), gs?.get(qs) === Gs && gs.delete(qs)
            })).finally((() => {
              Ms.chains.get(zs) === Zs && Ms.chains.delete(zs)
            }));
            return Ms.chains.set(zs, Zs), Fs.track(Zs)
          },
          all: () => Promise.all(Ms.active).then((() => {})),
          track: ss => {
            const qs = ss.finally((() => Ms.active.delete(qs)));
            return Ms.active.add(qs), Promise.all(Ms.active).then((() => {}))
          },
          base: (Ms, qs) => {
            const Ps = vs?.get(Ms);
            return Ps && Ps.vy.set(ss, qs), Ps?.dispatch ?? qs
          },
          get w() {
            return !!Ms.tail
          },
          pendingDisposers: ss => Ms.pendingDisposers.get(ss),
          holdPendingDisposers: (ss, qs) => Ys(Ms, ss, qs),
          releasePendingDisposers: (ss, qs) => bs(Ms, ss, qs),
          reset: Ps => {
            Os(ss, Ms, Ps), qs._pbrMeshGeomContexts?.delete(Ps)
          },
          remove: Ps => {
            Ms.generations.set(Ps, (Ms.generations.get(Ps) ?? 0) + 1), Ms.chains.delete(Ps), Bs(ss, Ms, Ps), qs._pbrMeshGeomContexts?.delete(Ps)
          },
          dropBase: Ms => {
            const qs = vs?.get(Ms);
            qs && (qs.vy.delete(ss), qs.scenes.delete(ss))
          },
          wait: async ss => {
            const qs = new Set;
            for (const Ps of ss) {
              const ss = Ms.chains.get(Ps);
              ss && qs.add(ss)
            }
            await Promise.all(qs)
          },
          _e: function() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (Ms.error) {
              const qs = Ms.error;
              throw ss && (Ms.error = null), qs
            }
          },
          _x: ss => {
            Ms.error = ss instanceof Error ? ss : new Error("Runtime mesh build failed", {
              cause: ss
            })
          },
          _d: () => Ms.kB,
          exclusive: (ss, qs) => {
            const Ps = [];
            Ms.tail && Ps.push(Ms.tail);
            const as = gs?.get(ss);
            as && Ps.push(as);
            const Ys = Promise.all(Ps).then(qs),
              bs = Ys.then((() => {}), (() => {}));
            return Ms.tail = bs, (gs ??= new WeakMap).set(ss, bs), bs.then((() => {
              Ms.tail === bs && (Ms.tail = null), gs?.get(ss) === bs && gs.delete(ss)
            })), Ys
          }
        };
      return ss._runtimeBuilds = Fs, (ss._beforeRender ??= []).push((() => {
        Fs._e()
      })), ss._disposables.push((() => {
        Ms.kB = !0, Ms.active.clear();
        for (const qs of Ms.installedMeshes) Os(ss, Ms, qs);
        for (const Ms of ss._groups.keys()) vs?.get(Ms)?.vy.delete(ss);
        ss._runtimeBuilds = void 0, qs._pbrMeshGeomContexts = void 0
      })), Fs
    }

    function Bs(ss, Ms, qs) {
      const Ps = Ms.installed.get(qs);
      if (Ps) {
        for (const Ms of Ps) vs?.get(Ms)?.scenes.get(ss)?.delete(qs);
        Ms.installed.delete(qs), Ms.installedMeshes.delete(qs)
      }
    }

    function Os(ss, Ms, qs) {
      Bs(ss, Ms, qs)
    }

    function is(ss, Ms, qs, Ps, as, Ys) {
      return !Ms.kB && Ms.generations.get(Ps) === Ys && ss.meshes.includes(Ps) && Ps.material === as && as._buildGroup === qs
    }

    function Ds(ss, Ms, qs, as) {
      const Ys = ss._meshDisposables.get(qs);
      if (Ys && Ys !== as) {
        ss._meshDisposables.delete(qs);
        for (const ss of Ys) ss()
      }
      if (as)
        if (ss.meshes.includes(qs)) ss._meshDisposables.set(qs, as);
        else if (Ms.kB)
        for (const Ps of as) Ps();
      else(0, Ps.g)(ss.surface.engine, (() => {
        for (const ss of as) ss()
      }));
      bs(Ms, qs, as)
    }

    function ts(ss, Ms) {
      if (!Ms.kB) return;
      const qs = ss._disposables.splice(0);
      for (const Ps of qs) Ps()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);