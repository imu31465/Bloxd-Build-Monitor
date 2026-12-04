export const id = 716;
export const ids = [716];
export const modules = {
  67296: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      A: () => Es,
      B: () => Ns,
      C: () => qs,
      X: () => Ks
    });
    var fs = xs(56637),
      Bs = (ss, ds) => ss.order - ds.order;

    function Gs(ss, ds, xs) {
      ss.pendingDisposers.set(ds, xs)
    }

    function Ys(ss, ds, xs) {
      xs && ss.pendingDisposers.get(ds) === xs && ss.pendingDisposers.delete(ds)
    }
    var Xs = null,
      rs = null;

    function Es(ss, ds, xs, fs) {
      if (!ds || xs.material !== ds) return fs ?? Promise.resolve();
      const Bs = Ns(ss, ds._buildGroup, xs);
      return fs ? Promise.all([fs, Bs]).then((() => {})) : Bs
    }

    function qs(ss, ds, xs) {
      let fs = xs;
      for (const Bs of ds) {
        const ds = Array.isArray(Bs),
          xs = ds ? Bs[0] : Bs;
        fs = Es(ss, ds ? Bs[1] : xs.material, xs, fs)
      }
      return (fs ?? Promise.resolve()).catch((ds => {
        ss._runtimeBuilds?._x(ds)
      }))
    }

    function Ns(ss, ds, fs) {
      if (ss._z || !ss.meshes.includes(fs)) return ss._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(ss, ds, xs) {
          for (const [Bs, Gs] of ss._groups)
            if (Bs !== ds) {
              const ss = Gs.indexOf(xs);
              ss >= 0 && Gs.splice(ss, 1)
            } let fs = ss._groups.get(ds);
          fs || (fs = [], ss._groups.set(ds, fs));
          fs.includes(xs) || fs.push(xs)
        }(ss, ds, fs), "pbr" === ds._materialFamily && (ss._built || ss._groups.get(ds)?.r)) {
        const ds = ss._runtimeBuilds ?? ws(ss),
          fs = xs.e(746).then((() => xs(67761))).then((ds => {
            let {
              rebuildScenePbrPipelines: xs
            } = ds;
            return ss._z ? void 0 : xs(ss, !0)
          })).catch((ds => {
            ss._runtimeBuilds?._x(ds)
          }));
        return ds.track(fs)
      }
      return (ss._runtimeBuilds ?? ws(ss)).queue(ds, fs).catch((() => {}))
    }

    function Ks(ss, ds, xs) {
      return ss._z ? Promise.resolve(void 0) : (ss._runtimeBuilds ?? ws(ss)).exclusive(ds, xs)
    }

    function ws(ss) {
      const ds = {
          UK: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        xs = ss,
        Es = {
          queue: (xs, qs) => {
            const Ns = (ds.generations.get(qs) ?? 0) + 1,
              Ks = qs.material;
            ds.generations.set(qs, Ns);
            const ws = ds.chains.get(qs),
              Ls = [ds.tail, Xs?.get(xs)].filter((ss => !!ss));
            let Vs = () => {};
            const ps = new Promise((ss => {
              Vs = ss
            }));
            ds.tail = ps, (Xs ??= new WeakMap).set(xs, ps);
            const us = (ws ? ws.catch((() => {})) : Promise.resolve()).then((() => Promise.all(Ls))).then((() => async function(ss, ds, xs, Xs, Es, qs) {
              if (!Fs(ss, ds, xs, Xs, Es, qs)) return;
              const Ns = ss._meshDisposables.get(Xs);
              Ns && (ss._meshDisposables.delete(Xs), Gs(ds, Xs, Ns));
              const Ks = xs._rebuildSingle,
                ws = rs?.get(xs)?.pM.get(ss) ?? ss._groups.get(xs)?.r,
                Ls = !!ss._groups.get(xs)?.r,
                Vs = ss._disposables.length,
                ps = ss,
                us = ps._pbrGeomContext;
              let gs, es;
              try {
                es = await xs(ss, [Xs]), gs = ps._pbrGeomContext
              } catch (bs) {
                if (is(ss, ds, Xs, Ns), Os(ss, ds), !Fs(ss, ds, xs, Xs, Es, qs)) return;
                throw bs
              } finally {
                xs._rebuildSingle = Ks, "pbr" === xs._materialFamily && Ls && (ps._pbrGeomContext = us)
              }
              if (!Fs(ss, ds, xs, Xs, Es, qs)) return is(ss, ds, Xs, Ns), void Os(ss, ds);
              for (let fs = ss._renderables.length - 1; fs >= 0; fs--) ss._renderables[fs].mesh === Xs && ss._renderables.splice(fs, 1);
              if (Ns) {
                for (const ds of Ns) {
                  const xs = ss._disposables.indexOf(ds);
                  xs >= 0 && ss._disposables.splice(xs, 1);
                  const fs = ds.p;
                  if (fs) {
                    fs._disposed = !0;
                    const ss = fs._owner;
                    if (ss) {
                      const ds = ss.indexOf(fs);
                      ds >= 0 && ss.splice(ds, 1), fs._owner = void 0, 0 === ss.length && fs._onOwnerEmpty?.()
                    } else fs._onOwnerEmpty?.();
                    fs._onOwnerEmpty && (fs._onOwnerEmpty = void 0)
                  }
                }(0, fs.f)(ss.surface.engine, (() => {
                  for (const ss of Ns) ss()
                }))
              }
              Ys(ds, Xs, Ns), ss._renderables.push(...es.renderables);
              const Rs = ss._groups.get(xs);
              Rs && (Rs.o = [...(Rs.o ?? []).filter((ss => ss.mesh !== Xs)), ...es.renderables]);
              es.updater && ss._uniformUpdaters.push(es.updater);
              Ls && function(ss, ds) {
                const xs = new Set(ss._disposables.slice(0, ds));
                for (let fs = ss._disposables.length - 1; fs >= ds; fs--) xs.has(ss._disposables[fs]) && ss._disposables.splice(fs, 1)
              }(ss, Vs);
              "pbr" === xs._materialFamily && Ls && gs && (ps._pbrMeshGeomContexts ??= new WeakMap).set(Xs, gs);
              (function(ss, ds, xs, fs, Bs, Gs) {
                let Ys = rs?.get(xs);
                if (!Ys) {
                  const ss = new WeakMap,
                    ds = new WeakMap,
                    fs = (fs, Bs, Gs, Ys) => {
                      const Xs = ss.get(fs)?.get(Bs);
                      if (Xs) return Xs(fs, Bs, Gs, Ys);
                      const rs = ds.get(fs) ?? fs._groups.get(xs)?.r;
                      if (rs) return rs(fs, Bs, Gs, Ys);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Ys = {
                    pM: ds,
                    dispatch: fs,
                    scenes: ss
                  }, (rs ??= new WeakMap).set(xs, Ys)
                }
                let Xs = Ys.scenes.get(ss);
                Xs || (Xs = new WeakMap, Ys.scenes.set(ss, Xs));
                Xs.set(fs, Bs), Ys.pM.has(ss) || Ys.pM.set(ss, Gs ?? Bs);
                const Es = ss._groups.get(xs);
                Es && (Es.r = Ys.dispatch);
                let qs = ds.installed.get(fs);
                qs || (qs = new Set, ds.installed.set(fs, qs));
                qs.add(xs), ds.installedMeshes.add(fs)
              })(ss, ds, xs, Xs, es.rebuildSingle, Ls ? ws : es.rebuildSingle), Xs.material._csmGen = (Xs.material._csmGen ?? 0) + 1;
              const Ss = ss._groups.get(xs);
              Ss && !Ls && (Ss.r = es.rebuildSingle);
              ss._renderables.sort(Bs), ss._renderableVersion++, ss._materialEpoch++
            }(ss, ds, xs, qs, Ks, Ns))).catch((fs => {
              throw Fs(ss, ds, xs, qs, Ks, Ns) && (ds.error = fs instanceof Error ? fs : new Error("Runtime mesh build failed", {
                cause: fs
              })), fs
            })).finally((() => {
              Vs(), ds.tail === ps && (ds.tail = null), Xs?.get(xs) === ps && Xs.delete(xs)
            })).finally((() => {
              ds.chains.get(qs) === us && ds.chains.delete(qs)
            }));
            return ds.chains.set(qs, us), Es.track(us)
          },
          all: () => Promise.all(ds.active).then((() => {})),
          track: ss => {
            const xs = ss.finally((() => ds.active.delete(xs)));
            return ds.active.add(xs), Promise.all(ds.active).then((() => {}))
          },
          base: (ds, xs) => {
            const fs = rs?.get(ds);
            return fs && fs.pM.set(ss, xs), fs?.dispatch ?? xs
          },
          get w() {
            return !!ds.tail
          },
          pendingDisposers: ss => ds.pendingDisposers.get(ss),
          holdPendingDisposers: (ss, xs) => Gs(ds, ss, xs),
          releasePendingDisposers: (ss, xs) => Ys(ds, ss, xs),
          reset: fs => {
            Vs(ss, ds, fs), xs._pbrMeshGeomContexts?.delete(fs)
          },
          remove: fs => {
            ds.generations.set(fs, (ds.generations.get(fs) ?? 0) + 1), ds.chains.delete(fs), Ls(ss, ds, fs), xs._pbrMeshGeomContexts?.delete(fs)
          },
          dropBase: ds => {
            const xs = rs?.get(ds);
            xs && (xs.pM.delete(ss), xs.scenes.delete(ss))
          },
          wait: async ss => {
            const xs = new Set;
            for (const fs of ss) {
              const ss = ds.chains.get(fs);
              ss && xs.add(ss)
            }
            await Promise.all(xs)
          },
          _e: function() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (ds.error) {
              const xs = ds.error;
              throw ss && (ds.error = null), xs
            }
          },
          _x: ss => {
            ds.error = ss instanceof Error ? ss : new Error("Runtime mesh build failed", {
              cause: ss
            })
          },
          _d: () => ds.UK,
          exclusive: (ss, xs) => {
            const fs = [];
            ds.tail && fs.push(ds.tail);
            const Bs = Xs?.get(ss);
            Bs && fs.push(Bs);
            const Gs = Promise.all(fs).then(xs),
              Ys = Gs.then((() => {}), (() => {}));
            return ds.tail = Ys, (Xs ??= new WeakMap).set(ss, Ys), Ys.then((() => {
              ds.tail === Ys && (ds.tail = null), Xs?.get(ss) === Ys && Xs.delete(ss)
            })), Gs
          }
        };
      return ss._runtimeBuilds = Es, (ss._beforeRender ??= []).push((() => {
        Es._e()
      })), ss._disposables.push((() => {
        ds.UK = !0, ds.active.clear();
        for (const xs of ds.installedMeshes) Vs(ss, ds, xs);
        for (const ds of ss._groups.keys()) rs?.get(ds)?.pM.delete(ss);
        ss._runtimeBuilds = void 0, xs._pbrMeshGeomContexts = void 0
      })), Es
    }

    function Ls(ss, ds, xs) {
      const fs = ds.installed.get(xs);
      if (fs) {
        for (const ds of fs) rs?.get(ds)?.scenes.get(ss)?.delete(xs);
        ds.installed.delete(xs), ds.installedMeshes.delete(xs)
      }
    }

    function Vs(ss, ds, xs) {
      Ls(ss, ds, xs)
    }

    function Fs(ss, ds, xs, fs, Bs, Gs) {
      return !ds.UK && ds.generations.get(fs) === Gs && ss.meshes.includes(fs) && fs.material === Bs && Bs._buildGroup === xs
    }

    function is(ss, ds, xs, Bs) {
      const Gs = ss._meshDisposables.get(xs);
      if (Gs && Gs !== Bs) {
        ss._meshDisposables.delete(xs);
        for (const ss of Gs) ss()
      }
      if (Bs)
        if (ss.meshes.includes(xs)) ss._meshDisposables.set(xs, Bs);
        else if (ds.UK)
        for (const fs of Bs) fs();
      else(0, fs.f)(ss.surface.engine, (() => {
        for (const ss of Bs) ss()
      }));
      Ys(ds, xs, Bs)
    }

    function Os(ss, ds) {
      if (!ds.UK) return;
      const xs = ss._disposables.splice(0);
      for (const fs of xs) fs()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);