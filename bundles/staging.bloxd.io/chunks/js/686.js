export const id = 686;
export const ids = [686];
export const modules = {
  65265: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      A: () => vs,
      B: () => Hs,
      C: () => Us,
      X: () => as
    });
    var Ts = fs(54558),
      ws = (ss, Qs) => ss.order - Qs.order;

    function Ds(ss, Qs, fs) {
      ss.pendingDisposers.set(Qs, fs)
    }

    function Ks(ss, Qs, fs) {
      fs && ss.pendingDisposers.get(Qs) === fs && ss.pendingDisposers.delete(Qs)
    }
    var ls = null,
      Fs = null;

    function vs(ss, Qs, fs, Ts) {
      if (!Qs || fs.material !== Qs) return Ts ?? Promise.resolve();
      const ws = Hs(ss, Qs._buildGroup, fs);
      return Ts ? Promise.all([Ts, ws]).then((() => {})) : ws
    }

    function Us(ss, Qs, fs) {
      let Ts = fs;
      for (const ws of Qs) {
        const Qs = Array.isArray(ws),
          fs = Qs ? ws[0] : ws;
        Ts = vs(ss, Qs ? ws[1] : fs.material, fs, Ts)
      }
      return (Ts ?? Promise.resolve()).catch((Qs => {
        ss._runtimeBuilds?._x(Qs)
      }))
    }

    function Hs(ss, Qs, Ts) {
      if (ss._z || !ss.meshes.includes(Ts)) return ss._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(ss, Qs, fs) {
          for (const [ws, Ds] of ss._groups)
            if (ws !== Qs) {
              const ss = Ds.indexOf(fs);
              ss >= 0 && Ds.splice(ss, 1)
            } let Ts = ss._groups.get(Qs);
          Ts || (Ts = [], ss._groups.set(Qs, Ts));
          Ts.includes(fs) || Ts.push(fs)
        }(ss, Qs, Ts), "pbr" === Qs._materialFamily && (ss._built || ss._groups.get(Qs)?.r)) {
        const Qs = ss._runtimeBuilds ?? Bs(ss),
          Ts = fs.e(716).then((() => fs(65724))).then((Qs => {
            let {
              rebuildScenePbrPipelines: fs
            } = Qs;
            return ss._z ? void 0 : fs(ss, !0)
          })).catch((Qs => {
            ss._runtimeBuilds?._x(Qs)
          }));
        return Qs.track(Ts)
      }
      return (ss._runtimeBuilds ?? Bs(ss)).queue(Qs, Ts).catch((() => {}))
    }

    function as(ss, Qs, fs) {
      return ss._z ? Promise.resolve(void 0) : (ss._runtimeBuilds ?? Bs(ss)).exclusive(Qs, fs)
    }

    function Bs(ss) {
      const Qs = {
          nO: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        fs = ss,
        vs = {
          queue: (fs, Us) => {
            const Hs = (Qs.generations.get(Us) ?? 0) + 1,
              as = Us.material;
            Qs.generations.set(Us, Hs);
            const Bs = Qs.chains.get(Us),
              Os = [Qs.tail, ls?.get(fs)].filter((ss => !!ss));
            let As = () => {};
            const ns = new Promise((ss => {
              As = ss
            }));
            Qs.tail = ns, (ls ??= new WeakMap).set(fs, ns);
            const Ns = (Bs ? Bs.catch((() => {})) : Promise.resolve()).then((() => Promise.all(Os))).then((() => async function(ss, Qs, fs, ls, vs, Us) {
              if (!Ms(ss, Qs, fs, ls, vs, Us)) return;
              const Hs = ss._meshDisposables.get(ls);
              Hs && (ss._meshDisposables.delete(ls), Ds(Qs, ls, Hs));
              const as = fs._rebuildSingle,
                Bs = Fs?.get(fs)?.cQs.get(ss) ?? ss._groups.get(fs)?.r,
                Os = !!ss._groups.get(fs)?.r,
                As = ss._disposables.length,
                ns = ss,
                Ns = ns._pbrGeomContext;
              let cs, Gs;
              try {
                Gs = await fs(ss, [ls]), cs = ns._pbrGeomContext
              } catch (hs) {
                if (ys(ss, Qs, ls, Hs), es(ss, Qs), !Ms(ss, Qs, fs, ls, vs, Us)) return;
                throw hs
              } finally {
                fs._rebuildSingle = as, "pbr" === fs._materialFamily && Os && (ns._pbrGeomContext = Ns)
              }
              if (!Ms(ss, Qs, fs, ls, vs, Us)) return ys(ss, Qs, ls, Hs), void es(ss, Qs);
              for (let Ts = ss._renderables.length - 1; Ts >= 0; Ts--) ss._renderables[Ts].mesh === ls && ss._renderables.splice(Ts, 1);
              if (Hs) {
                for (const Qs of Hs) {
                  const fs = ss._disposables.indexOf(Qs);
                  fs >= 0 && ss._disposables.splice(fs, 1);
                  const Ts = Qs.p;
                  if (Ts) {
                    Ts._disposed = !0;
                    const ss = Ts._owner;
                    if (ss) {
                      const Qs = ss.indexOf(Ts);
                      Qs >= 0 && ss.splice(Qs, 1), Ts._owner = void 0, 0 === ss.length && Ts._onOwnerEmpty?.()
                    } else Ts._onOwnerEmpty?.();
                    Ts._onOwnerEmpty && (Ts._onOwnerEmpty = void 0)
                  }
                }(0, Ts.e)(ss.surface.engine, (() => {
                  for (const ss of Hs) ss()
                }))
              }
              Ks(Qs, ls, Hs), ss._renderables.push(...Gs.renderables);
              const Cs = ss._groups.get(fs);
              Cs && (Cs.o = [...(Cs.o ?? []).filter((ss => ss.mesh !== ls)), ...Gs.renderables]);
              Gs.updater && ss._uniformUpdaters.push(Gs.updater);
              Os && function(ss, Qs) {
                const fs = new Set(ss._disposables.slice(0, Qs));
                for (let Ts = ss._disposables.length - 1; Ts >= Qs; Ts--) fs.has(ss._disposables[Ts]) && ss._disposables.splice(Ts, 1)
              }(ss, As);
              "pbr" === fs._materialFamily && Os && cs && (ns._pbrMeshGeomContexts ??= new WeakMap).set(ls, cs);
              (function(ss, Qs, fs, Ts, ws, Ds) {
                let Ks = Fs?.get(fs);
                if (!Ks) {
                  const ss = new WeakMap,
                    Qs = new WeakMap,
                    Ts = (Ts, ws, Ds, Ks) => {
                      const ls = ss.get(Ts)?.get(ws);
                      if (ls) return ls(Ts, ws, Ds, Ks);
                      const Fs = Qs.get(Ts) ?? Ts._groups.get(fs)?.r;
                      if (Fs) return Fs(Ts, ws, Ds, Ks);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Ks = {
                    cQs: Qs,
                    dispatch: Ts,
                    scenes: ss
                  }, (Fs ??= new WeakMap).set(fs, Ks)
                }
                let ls = Ks.scenes.get(ss);
                ls || (ls = new WeakMap, Ks.scenes.set(ss, ls));
                ls.set(Ts, ws), Ks.cQs.has(ss) || Ks.cQs.set(ss, Ds ?? ws);
                const vs = ss._groups.get(fs);
                vs && (vs.r = Ks.dispatch);
                let Us = Qs.installed.get(Ts);
                Us || (Us = new Set, Qs.installed.set(Ts, Us));
                Us.add(fs), Qs.installedMeshes.add(Ts)
              })(ss, Qs, fs, ls, Gs.rebuildSingle, Os ? Bs : Gs.rebuildSingle), ls.material._csmGen = (ls.material._csmGen ?? 0) + 1;
              const ks = ss._groups.get(fs);
              ks && !Os && (ks.r = Gs.rebuildSingle);
              ss._renderables.sort(ws), ss._renderableVersion++, ss._materialEpoch++
            }(ss, Qs, fs, Us, as, Hs))).catch((Ts => {
              throw Ms(ss, Qs, fs, Us, as, Hs) && (Qs.error = Ts instanceof Error ? Ts : new Error("Runtime mesh build failed", {
                cause: Ts
              })), Ts
            })).finally((() => {
              As(), Qs.tail === ns && (Qs.tail = null), ls?.get(fs) === ns && ls.delete(fs)
            })).finally((() => {
              Qs.chains.get(Us) === Ns && Qs.chains.delete(Us)
            }));
            return Qs.chains.set(Us, Ns), vs.track(Ns)
          },
          all: () => Promise.all(Qs.active).then((() => {})),
          track: ss => {
            const fs = ss.finally((() => Qs.active.delete(fs)));
            return Qs.active.add(fs), Promise.all(Qs.active).then((() => {}))
          },
          base: (Qs, fs) => {
            const Ts = Fs?.get(Qs);
            return Ts && Ts.cQs.set(ss, fs), Ts?.dispatch ?? fs
          },
          get w() {
            return !!Qs.tail
          },
          pendingDisposers: ss => Qs.pendingDisposers.get(ss),
          holdPendingDisposers: (ss, fs) => Ds(Qs, ss, fs),
          releasePendingDisposers: (ss, fs) => Ks(Qs, ss, fs),
          reset: Ts => {
            As(ss, Qs, Ts), fs._pbrMeshGeomContexts?.delete(Ts)
          },
          remove: Ts => {
            Qs.generations.set(Ts, (Qs.generations.get(Ts) ?? 0) + 1), Qs.chains.delete(Ts), Os(ss, Qs, Ts), fs._pbrMeshGeomContexts?.delete(Ts)
          },
          dropBase: Qs => {
            const fs = Fs?.get(Qs);
            fs && (fs.cQs.delete(ss), fs.scenes.delete(ss))
          },
          wait: async ss => {
            const fs = new Set;
            for (const Ts of ss) {
              const ss = Qs.chains.get(Ts);
              ss && fs.add(ss)
            }
            await Promise.all(fs)
          },
          _e: function() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (Qs.error) {
              const fs = Qs.error;
              throw ss && (Qs.error = null), fs
            }
          },
          _x: ss => {
            Qs.error = ss instanceof Error ? ss : new Error("Runtime mesh build failed", {
              cause: ss
            })
          },
          _d: () => Qs.nO,
          exclusive: (ss, fs) => {
            const Ts = [];
            Qs.tail && Ts.push(Qs.tail);
            const ws = ls?.get(ss);
            ws && Ts.push(ws);
            const Ds = Promise.all(Ts).then(fs),
              Ks = Ds.then((() => {}), (() => {}));
            return Qs.tail = Ks, (ls ??= new WeakMap).set(ss, Ks), Ks.then((() => {
              Qs.tail === Ks && (Qs.tail = null), ls?.get(ss) === Ks && ls.delete(ss)
            })), Ds
          }
        };
      return ss._runtimeBuilds = vs, (ss._beforeRender ??= []).push((() => {
        vs._e()
      })), ss._disposables.push((() => {
        Qs.nO = !0, Qs.active.clear();
        for (const fs of Qs.installedMeshes) As(ss, Qs, fs);
        for (const Qs of ss._groups.keys()) Fs?.get(Qs)?.cQs.delete(ss);
        ss._runtimeBuilds = void 0, fs._pbrMeshGeomContexts = void 0
      })), vs
    }

    function Os(ss, Qs, fs) {
      const Ts = Qs.installed.get(fs);
      if (Ts) {
        for (const Qs of Ts) Fs?.get(Qs)?.scenes.get(ss)?.delete(fs);
        Qs.installed.delete(fs), Qs.installedMeshes.delete(fs)
      }
    }

    function As(ss, Qs, fs) {
      Os(ss, Qs, fs)
    }

    function Ms(ss, Qs, fs, Ts, ws, Ds) {
      return !Qs.nO && Qs.generations.get(Ts) === Ds && ss.meshes.includes(Ts) && Ts.material === ws && ws._buildGroup === fs
    }

    function ys(ss, Qs, fs, ws) {
      const Ds = ss._meshDisposables.get(fs);
      if (Ds && Ds !== ws) {
        ss._meshDisposables.delete(fs);
        for (const ss of Ds) ss()
      }
      if (ws)
        if (ss.meshes.includes(fs)) ss._meshDisposables.set(fs, ws);
        else if (Qs.nO)
        for (const Ts of ws) Ts();
      else(0, Ts.e)(ss.surface.engine, (() => {
        for (const ss of ws) ss()
      }));
      Ks(Qs, fs, ws)
    }

    function es(ss, Qs) {
      if (!Qs.nO) return;
      const fs = ss._disposables.splice(0);
      for (const Ts of fs) Ts()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);