export const id = 729;
export const ids = [729];
export const modules = {
  68550: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      A: () => et,
      B: () => mt,
      C: () => kt,
      X: () => Tt
    });
    var Lt = ht(57889),
      Rt = (tt, pt) => tt.order - pt.order;

    function At(tt, pt, ht) {
      tt.pendingDisposers.set(pt, ht)
    }

    function bt(tt, pt, ht) {
      ht && tt.pendingDisposers.get(pt) === ht && tt.pendingDisposers.delete(pt)
    }
    var Ut = null,
      Gt = null;

    function et(tt, pt, ht, Lt) {
      if (!pt || ht.material !== pt) return Lt ?? Promise.resolve();
      const Rt = mt(tt, pt._buildGroup, ht);
      return Lt ? Promise.all([Lt, Rt]).then((() => {})) : Rt
    }

    function kt(tt, pt, ht) {
      let Lt = ht;
      for (const Rt of pt) {
        const pt = Array.isArray(Rt),
          ht = pt ? Rt[0] : Rt;
        Lt = et(tt, pt ? Rt[1] : ht.material, ht, Lt)
      }
      return (Lt ?? Promise.resolve()).catch((pt => {
        tt._runtimeBuilds?._x(pt)
      }))
    }

    function mt(tt, pt, Lt) {
      if (tt._z || !tt.meshes.includes(Lt)) return tt._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(tt, pt, ht) {
          for (const [Rt, At] of tt._groups)
            if (Rt !== pt) {
              const tt = At.indexOf(ht);
              tt >= 0 && At.splice(tt, 1)
            } let Lt = tt._groups.get(pt);
          Lt || (Lt = [], tt._groups.set(pt, Lt));
          Lt.includes(ht) || Lt.push(ht)
        }(tt, pt, Lt), "pbr" === pt._materialFamily && (tt._built || tt._groups.get(pt)?.r)) {
        const pt = tt._runtimeBuilds ?? Ot(tt),
          Lt = ht.e(759).then((() => ht(69057))).then((pt => {
            let {
              rebuildScenePbrPipelines: ht
            } = pt;
            return tt._z ? void 0 : ht(tt, !0)
          })).catch((pt => {
            tt._runtimeBuilds?._x(pt)
          }));
        return pt.track(Lt)
      }
      return (tt._runtimeBuilds ?? Ot(tt)).queue(pt, Lt).catch((() => {}))
    }

    function Tt(tt, pt, ht) {
      return tt._z ? Promise.resolve(void 0) : (tt._runtimeBuilds ?? Ot(tt)).exclusive(pt, ht)
    }

    function Ot(tt) {
      const pt = {
          Wr: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        ht = tt,
        et = {
          queue: (ht, kt) => {
            const mt = (pt.generations.get(kt) ?? 0) + 1,
              Tt = kt.material;
            pt.generations.set(kt, mt);
            const Ot = pt.chains.get(kt),
              rt = [pt.tail, Ut?.get(ht)].filter((tt => !!tt));
            let ft = () => {};
            const ot = new Promise((tt => {
              ft = tt
            }));
            pt.tail = ot, (Ut ??= new WeakMap).set(ht, ot);
            const It = (Ot ? Ot.catch((() => {})) : Promise.resolve()).then((() => Promise.all(rt))).then((() => async function(tt, pt, ht, Ut, et, kt) {
              if (!Kt(tt, pt, ht, Ut, et, kt)) return;
              const mt = tt._meshDisposables.get(Ut);
              mt && (tt._meshDisposables.delete(Ut), At(pt, Ut, mt));
              const Tt = ht._rebuildSingle,
                Ot = Gt?.get(ht)?.ZH.get(tt) ?? tt._groups.get(ht)?.r,
                rt = !!tt._groups.get(ht)?.r,
                ft = tt._disposables.length,
                ot = tt,
                It = ot._pbrGeomContext;
              let Qt, Yt;
              try {
                Yt = await ht(tt, [Ut]), Qt = ot._pbrGeomContext
              } catch (Mt) {
                if (it(tt, pt, Ut, mt), qt(tt, pt), !Kt(tt, pt, ht, Ut, et, kt)) return;
                throw Mt
              } finally {
                ht._rebuildSingle = Tt, "pbr" === ht._materialFamily && rt && (ot._pbrGeomContext = It)
              }
              if (!Kt(tt, pt, ht, Ut, et, kt)) return it(tt, pt, Ut, mt), void qt(tt, pt);
              for (let Lt = tt._renderables.length - 1; Lt >= 0; Lt--) tt._renderables[Lt].mesh === Ut && tt._renderables.splice(Lt, 1);
              if (mt) {
                for (const pt of mt) {
                  const ht = tt._disposables.indexOf(pt);
                  ht >= 0 && tt._disposables.splice(ht, 1);
                  const Lt = pt.p;
                  if (Lt) {
                    Lt._disposed = !0;
                    const tt = Lt._owner;
                    if (tt) {
                      const pt = tt.indexOf(Lt);
                      pt >= 0 && tt.splice(pt, 1), Lt._owner = void 0, 0 === tt.length && Lt._onOwnerEmpty?.()
                    } else Lt._onOwnerEmpty?.();
                    Lt._onOwnerEmpty && (Lt._onOwnerEmpty = void 0)
                  }
                }(0, Lt.f)(tt.surface.engine, (() => {
                  for (const tt of mt) tt()
                }))
              }
              bt(pt, Ut, mt), tt._renderables.push(...Yt.renderables);
              const Bt = tt._groups.get(ht);
              Bt && (Bt.o = [...(Bt.o ?? []).filter((tt => tt.mesh !== Ut)), ...Yt.renderables]);
              Yt.updater && tt._uniformUpdaters.push(Yt.updater);
              rt && function(tt, pt) {
                const ht = new Set(tt._disposables.slice(0, pt));
                for (let Lt = tt._disposables.length - 1; Lt >= pt; Lt--) ht.has(tt._disposables[Lt]) && tt._disposables.splice(Lt, 1)
              }(tt, ft);
              "pbr" === ht._materialFamily && rt && Qt && (ot._pbrMeshGeomContexts ??= new WeakMap).set(Ut, Qt);
              (function(tt, pt, ht, Lt, Rt, At) {
                let bt = Gt?.get(ht);
                if (!bt) {
                  const tt = new WeakMap,
                    pt = new WeakMap,
                    Lt = (Lt, Rt, At, bt) => {
                      const Ut = tt.get(Lt)?.get(Rt);
                      if (Ut) return Ut(Lt, Rt, At, bt);
                      const Gt = pt.get(Lt) ?? Lt._groups.get(ht)?.r;
                      if (Gt) return Gt(Lt, Rt, At, bt);
                      throw new Error("Material group has not completed its initial build")
                    };
                  bt = {
                    ZH: pt,
                    dispatch: Lt,
                    scenes: tt
                  }, (Gt ??= new WeakMap).set(ht, bt)
                }
                let Ut = bt.scenes.get(tt);
                Ut || (Ut = new WeakMap, bt.scenes.set(tt, Ut));
                Ut.set(Lt, Rt), bt.ZH.has(tt) || bt.ZH.set(tt, At ?? Rt);
                const et = tt._groups.get(ht);
                et && (et.r = bt.dispatch);
                let kt = pt.installed.get(Lt);
                kt || (kt = new Set, pt.installed.set(Lt, kt));
                kt.add(ht), pt.installedMeshes.add(Lt)
              })(tt, pt, ht, Ut, Yt.rebuildSingle, rt ? Ot : Yt.rebuildSingle), Ut.material._csmGen = (Ut.material._csmGen ?? 0) + 1;
              const Dt = tt._groups.get(ht);
              Dt && !rt && (Dt.r = Yt.rebuildSingle);
              tt._renderables.sort(Rt), tt._renderableVersion++, tt._materialEpoch++
            }(tt, pt, ht, kt, Tt, mt))).catch((Lt => {
              throw Kt(tt, pt, ht, kt, Tt, mt) && (pt.error = Lt instanceof Error ? Lt : new Error("Runtime mesh build failed", {
                cause: Lt
              })), Lt
            })).finally((() => {
              ft(), pt.tail === ot && (pt.tail = null), Ut?.get(ht) === ot && Ut.delete(ht)
            })).finally((() => {
              pt.chains.get(kt) === It && pt.chains.delete(kt)
            }));
            return pt.chains.set(kt, It), et.track(It)
          },
          all: () => Promise.all(pt.active).then((() => {})),
          track: tt => {
            const ht = tt.finally((() => pt.active.delete(ht)));
            return pt.active.add(ht), Promise.all(pt.active).then((() => {}))
          },
          base: (pt, ht) => {
            const Lt = Gt?.get(pt);
            return Lt && Lt.ZH.set(tt, ht), Lt?.dispatch ?? ht
          },
          get w() {
            return !!pt.tail
          },
          pendingDisposers: tt => pt.pendingDisposers.get(tt),
          holdPendingDisposers: (tt, ht) => At(pt, tt, ht),
          releasePendingDisposers: (tt, ht) => bt(pt, tt, ht),
          reset: Lt => {
            ft(tt, pt, Lt), ht._pbrMeshGeomContexts?.delete(Lt)
          },
          remove: Lt => {
            pt.generations.set(Lt, (pt.generations.get(Lt) ?? 0) + 1), pt.chains.delete(Lt), rt(tt, pt, Lt), ht._pbrMeshGeomContexts?.delete(Lt)
          },
          dropBase: pt => {
            const ht = Gt?.get(pt);
            ht && (ht.ZH.delete(tt), ht.scenes.delete(tt))
          },
          wait: async tt => {
            const ht = new Set;
            for (const Lt of tt) {
              const tt = pt.chains.get(Lt);
              tt && ht.add(tt)
            }
            await Promise.all(ht)
          },
          _e: function() {
            let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (pt.error) {
              const ht = pt.error;
              throw tt && (pt.error = null), ht
            }
          },
          _x: tt => {
            pt.error = tt instanceof Error ? tt : new Error("Runtime mesh build failed", {
              cause: tt
            })
          },
          _d: () => pt.Wr,
          exclusive: (tt, ht) => {
            const Lt = [];
            pt.tail && Lt.push(pt.tail);
            const Rt = Ut?.get(tt);
            Rt && Lt.push(Rt);
            const At = Promise.all(Lt).then(ht),
              bt = At.then((() => {}), (() => {}));
            return pt.tail = bt, (Ut ??= new WeakMap).set(tt, bt), bt.then((() => {
              pt.tail === bt && (pt.tail = null), Ut?.get(tt) === bt && Ut.delete(tt)
            })), At
          }
        };
      return tt._runtimeBuilds = et, (tt._beforeRender ??= []).push((() => {
        et._e()
      })), tt._disposables.push((() => {
        pt.Wr = !0, pt.active.clear();
        for (const ht of pt.installedMeshes) ft(tt, pt, ht);
        for (const pt of tt._groups.keys()) Gt?.get(pt)?.ZH.delete(tt);
        tt._runtimeBuilds = void 0, ht._pbrMeshGeomContexts = void 0
      })), et
    }

    function rt(tt, pt, ht) {
      const Lt = pt.installed.get(ht);
      if (Lt) {
        for (const pt of Lt) Gt?.get(pt)?.scenes.get(tt)?.delete(ht);
        pt.installed.delete(ht), pt.installedMeshes.delete(ht)
      }
    }

    function ft(tt, pt, ht) {
      rt(tt, pt, ht)
    }

    function Kt(tt, pt, ht, Lt, Rt, At) {
      return !pt.Wr && pt.generations.get(Lt) === At && tt.meshes.includes(Lt) && Lt.material === Rt && Rt._buildGroup === ht
    }

    function it(tt, pt, ht, Rt) {
      const At = tt._meshDisposables.get(ht);
      if (At && At !== Rt) {
        tt._meshDisposables.delete(ht);
        for (const tt of At) tt()
      }
      if (Rt)
        if (tt.meshes.includes(ht)) tt._meshDisposables.set(ht, Rt);
        else if (pt.Wr)
        for (const Lt of Rt) Lt();
      else(0, Lt.f)(tt.surface.engine, (() => {
        for (const tt of Rt) tt()
      }));
      bt(pt, ht, Rt)
    }

    function qt(tt, pt) {
      if (!pt.Wr) return;
      const ht = tt._disposables.splice(0);
      for (const Lt of ht) Lt()
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);