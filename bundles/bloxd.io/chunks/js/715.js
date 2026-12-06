export const id = 715;
export const ids = [715];
export const modules = {
  67290: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      A: () => hs,
      B: () => xs,
      C: () => ps,
      X: () => Ds
    });
    var ks = ts(56626),
      os = (ss, Cs) => ss.order - Cs.order;

    function Es(ss, Cs, ts) {
      ss.pendingDisposers.set(Cs, ts)
    }

    function Ps(ss, Cs, ts) {
      ts && ss.pendingDisposers.get(Cs) === ts && ss.pendingDisposers.delete(Cs)
    }
    var Os = null,
      zs = null;

    function hs(ss, Cs, ts, ks) {
      if (!Cs || ts.material !== Cs) return ks ?? Promise.resolve();
      const os = xs(ss, Cs._buildGroup, ts);
      return ks ? Promise.all([ks, os]).then((() => {})) : os
    }

    function ps(ss, Cs, ts) {
      let ks = ts;
      for (const os of Cs) {
        const Cs = Array.isArray(os),
          ts = Cs ? os[0] : os;
        ks = hs(ss, Cs ? os[1] : ts.material, ts, ks)
      }
      return (ks ?? Promise.resolve()).catch((Cs => {
        ss._runtimeBuilds?._x(Cs)
      }))
    }

    function xs(ss, Cs, ks) {
      if (ss._z || !ss.meshes.includes(ks)) return ss._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(ss, Cs, ts) {
          for (const [os, Es] of ss._groups)
            if (os !== Cs) {
              const ss = Es.indexOf(ts);
              ss >= 0 && Es.splice(ss, 1)
            } let ks = ss._groups.get(Cs);
          ks || (ks = [], ss._groups.set(Cs, ks));
          ks.includes(ts) || ks.push(ts)
        }(ss, Cs, ks), "pbr" === Cs._materialFamily && (ss._built || ss._groups.get(Cs)?.r)) {
        const Cs = ss._runtimeBuilds ?? qs(ss),
          ks = ts.e(745).then((() => ts(67783))).then((Cs => {
            let {
              rebuildScenePbrPipelines: ts
            } = Cs;
            return ss._z ? void 0 : ts(ss, !0)
          })).catch((Cs => {
            ss._runtimeBuilds?._x(Cs)
          }));
        return Cs.track(ks)
      }
      return (ss._runtimeBuilds ?? qs(ss)).queue(Cs, ks).catch((() => {}))
    }

    function Ds(ss, Cs, ts) {
      return ss._z ? Promise.resolve(void 0) : (ss._runtimeBuilds ?? qs(ss)).exclusive(Cs, ts)
    }

    function qs(ss) {
      const Cs = {
          Nf: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        ts = ss,
        hs = {
          queue: (ts, ps) => {
            const xs = (Cs.generations.get(ps) ?? 0) + 1,
              Ds = ps.material;
            Cs.generations.set(ps, xs);
            const qs = Cs.chains.get(ps),
              fs = [Cs.tail, Os?.get(ts)].filter((ss => !!ss));
            let Hs = () => {};
            const Xs = new Promise((ss => {
              Hs = ss
            }));
            Cs.tail = Xs, (Os ??= new WeakMap).set(ts, Xs);
            const As = (qs ? qs.catch((() => {})) : Promise.resolve()).then((() => Promise.all(fs))).then((() => async function(ss, Cs, ts, Os, hs, ps) {
              if (!Ts(ss, Cs, ts, Os, hs, ps)) return;
              const xs = ss._meshDisposables.get(Os);
              xs && (ss._meshDisposables.delete(Os), Es(Cs, Os, xs));
              const Ds = ts._rebuildSingle,
                qs = zs?.get(ts)?.HJ.get(ss) ?? ss._groups.get(ts)?.r,
                fs = !!ss._groups.get(ts)?.r,
                Hs = ss._disposables.length,
                Xs = ss,
                As = Xs._pbrGeomContext;
              let Ss, us;
              try {
                us = await ts(ss, [Os]), Ss = Xs._pbrGeomContext
              } catch (ls) {
                if (Ms(ss, Cs, Os, xs), ws(ss, Cs), !Ts(ss, Cs, ts, Os, hs, ps)) return;
                throw ls
              } finally {
                ts._rebuildSingle = Ds, "pbr" === ts._materialFamily && fs && (Xs._pbrGeomContext = As)
              }
              if (!Ts(ss, Cs, ts, Os, hs, ps)) return Ms(ss, Cs, Os, xs), void ws(ss, Cs);
              for (let ks = ss._renderables.length - 1; ks >= 0; ks--) ss._renderables[ks].mesh === Os && ss._renderables.splice(ks, 1);
              if (xs) {
                for (const Cs of xs) {
                  const ts = ss._disposables.indexOf(Cs);
                  ts >= 0 && ss._disposables.splice(ts, 1);
                  const ks = Cs.p;
                  if (ks) {
                    ks._disposed = !0;
                    const ss = ks._owner;
                    if (ss) {
                      const Cs = ss.indexOf(ks);
                      Cs >= 0 && ss.splice(Cs, 1), ks._owner = void 0, 0 === ss.length && ks._onOwnerEmpty?.()
                    } else ks._onOwnerEmpty?.();
                    ks._onOwnerEmpty && (ks._onOwnerEmpty = void 0)
                  }
                }(0, ks.f)(ss.surface.engine, (() => {
                  for (const ss of xs) ss()
                }))
              }
              Ps(Cs, Os, xs), ss._renderables.push(...us.renderables);
              const ns = ss._groups.get(ts);
              ns && (ns.o = [...(ns.o ?? []).filter((ss => ss.mesh !== Os)), ...us.renderables]);
              us.updater && ss._uniformUpdaters.push(us.updater);
              fs && function(ss, Cs) {
                const ts = new Set(ss._disposables.slice(0, Cs));
                for (let ks = ss._disposables.length - 1; ks >= Cs; ks--) ts.has(ss._disposables[ks]) && ss._disposables.splice(ks, 1)
              }(ss, Hs);
              "pbr" === ts._materialFamily && fs && Ss && (Xs._pbrMeshGeomContexts ??= new WeakMap).set(Os, Ss);
              (function(ss, Cs, ts, ks, os, Es) {
                let Ps = zs?.get(ts);
                if (!Ps) {
                  const ss = new WeakMap,
                    Cs = new WeakMap,
                    ks = (ks, os, Es, Ps) => {
                      const Os = ss.get(ks)?.get(os);
                      if (Os) return Os(ks, os, Es, Ps);
                      const zs = Cs.get(ks) ?? ks._groups.get(ts)?.r;
                      if (zs) return zs(ks, os, Es, Ps);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Ps = {
                    HJ: Cs,
                    dispatch: ks,
                    scenes: ss
                  }, (zs ??= new WeakMap).set(ts, Ps)
                }
                let Os = Ps.scenes.get(ss);
                Os || (Os = new WeakMap, Ps.scenes.set(ss, Os));
                Os.set(ks, os), Ps.HJ.has(ss) || Ps.HJ.set(ss, Es ?? os);
                const hs = ss._groups.get(ts);
                hs && (hs.r = Ps.dispatch);
                let ps = Cs.installed.get(ks);
                ps || (ps = new Set, Cs.installed.set(ks, ps));
                ps.add(ts), Cs.installedMeshes.add(ks)
              })(ss, Cs, ts, Os, us.rebuildSingle, fs ? qs : us.rebuildSingle), Os.material._csmGen = (Os.material._csmGen ?? 0) + 1;
              const vs = ss._groups.get(ts);
              vs && !fs && (vs.r = us.rebuildSingle);
              ss._renderables.sort(os), ss._renderableVersion++, ss._materialEpoch++
            }(ss, Cs, ts, ps, Ds, xs))).catch((ks => {
              throw Ts(ss, Cs, ts, ps, Ds, xs) && (Cs.error = ks instanceof Error ? ks : new Error("Runtime mesh build failed", {
                cause: ks
              })), ks
            })).finally((() => {
              Hs(), Cs.tail === Xs && (Cs.tail = null), Os?.get(ts) === Xs && Os.delete(ts)
            })).finally((() => {
              Cs.chains.get(ps) === As && Cs.chains.delete(ps)
            }));
            return Cs.chains.set(ps, As), hs.track(As)
          },
          all: () => Promise.all(Cs.active).then((() => {})),
          track: ss => {
            const ts = ss.finally((() => Cs.active.delete(ts)));
            return Cs.active.add(ts), Promise.all(Cs.active).then((() => {}))
          },
          base: (Cs, ts) => {
            const ks = zs?.get(Cs);
            return ks && ks.HJ.set(ss, ts), ks?.dispatch ?? ts
          },
          get w() {
            return !!Cs.tail
          },
          pendingDisposers: ss => Cs.pendingDisposers.get(ss),
          holdPendingDisposers: (ss, ts) => Es(Cs, ss, ts),
          releasePendingDisposers: (ss, ts) => Ps(Cs, ss, ts),
          reset: ks => {
            Hs(ss, Cs, ks), ts._pbrMeshGeomContexts?.delete(ks)
          },
          remove: ks => {
            Cs.generations.set(ks, (Cs.generations.get(ks) ?? 0) + 1), Cs.chains.delete(ks), fs(ss, Cs, ks), ts._pbrMeshGeomContexts?.delete(ks)
          },
          dropBase: Cs => {
            const ts = zs?.get(Cs);
            ts && (ts.HJ.delete(ss), ts.scenes.delete(ss))
          },
          wait: async ss => {
            const ts = new Set;
            for (const ks of ss) {
              const ss = Cs.chains.get(ks);
              ss && ts.add(ss)
            }
            await Promise.all(ts)
          },
          _e: function() {
            let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (Cs.error) {
              const ts = Cs.error;
              throw ss && (Cs.error = null), ts
            }
          },
          _x: ss => {
            Cs.error = ss instanceof Error ? ss : new Error("Runtime mesh build failed", {
              cause: ss
            })
          },
          _d: () => Cs.Nf,
          exclusive: (ss, ts) => {
            const ks = [];
            Cs.tail && ks.push(Cs.tail);
            const os = Os?.get(ss);
            os && ks.push(os);
            const Es = Promise.all(ks).then(ts),
              Ps = Es.then((() => {}), (() => {}));
            return Cs.tail = Ps, (Os ??= new WeakMap).set(ss, Ps), Ps.then((() => {
              Cs.tail === Ps && (Cs.tail = null), Os?.get(ss) === Ps && Os.delete(ss)
            })), Es
          }
        };
      return ss._runtimeBuilds = hs, (ss._beforeRender ??= []).push((() => {
        hs._e()
      })), ss._disposables.push((() => {
        Cs.Nf = !0, Cs.active.clear();
        for (const ts of Cs.installedMeshes) Hs(ss, Cs, ts);
        for (const Cs of ss._groups.keys()) zs?.get(Cs)?.HJ.delete(ss);
        ss._runtimeBuilds = void 0, ts._pbrMeshGeomContexts = void 0
      })), hs
    }

    function fs(ss, Cs, ts) {
      const ks = Cs.installed.get(ts);
      if (ks) {
        for (const Cs of ks) zs?.get(Cs)?.scenes.get(ss)?.delete(ts);
        Cs.installed.delete(ts), Cs.installedMeshes.delete(ts)
      }
    }

    function Hs(ss, Cs, ts) {
      fs(ss, Cs, ts)
    }

    function Ts(ss, Cs, ts, ks, os, Es) {
      return !Cs.Nf && Cs.generations.get(ks) === Es && ss.meshes.includes(ks) && ks.material === os && os._buildGroup === ts
    }

    function Ms(ss, Cs, ts, os) {
      const Es = ss._meshDisposables.get(ts);
      if (Es && Es !== os) {
        ss._meshDisposables.delete(ts);
        for (const ss of Es) ss()
      }
      if (os)
        if (ss.meshes.includes(ts)) ss._meshDisposables.set(ts, os);
        else if (Cs.Nf)
        for (const ks of os) ks();
      else(0, ks.f)(ss.surface.engine, (() => {
        for (const ss of os) ss()
      }));
      Ps(Cs, ts, os)
    }

    function ws(ss, Cs) {
      if (!Cs.Nf) return;
      const ts = ss._disposables.splice(0);
      for (const ks of ts) ks()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);