export const id = 681;
export const ids = [681];
export const modules = {
  64768: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      A: () => Ct,
      B: () => Vt,
      C: () => Jt,
      X: () => pt
    });
    var dt = bt(54083),
      qt = (tt, jt) => tt.order - jt.order;

    function Kt(tt, jt, bt) {
      tt.pendingDisposers.set(jt, bt)
    }

    function Wt(tt, jt, bt) {
      bt && tt.pendingDisposers.get(jt) === bt && tt.pendingDisposers.delete(jt)
    }
    var Dt = null,
      Qt = null;

    function Ct(tt, jt, bt, dt) {
      if (!jt || bt.material !== jt) return dt ?? Promise.resolve();
      const qt = Vt(tt, jt._buildGroup, bt);
      return dt ? Promise.all([dt, qt]).then((() => {})) : qt
    }

    function Jt(tt, jt, bt) {
      let dt = bt;
      for (const qt of jt) {
        const jt = Array.isArray(qt),
          bt = jt ? qt[0] : qt;
        dt = Ct(tt, jt ? qt[1] : bt.material, bt, dt)
      }
      return (dt ?? Promise.resolve()).catch((jt => {
        tt._runtimeBuilds?._x(jt)
      }))
    }

    function Vt(tt, jt, dt) {
      if (tt._z || !tt.meshes.includes(dt)) return tt._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(tt, jt, bt) {
          for (const [qt, Kt] of tt._groups)
            if (qt !== jt) {
              const tt = Kt.indexOf(bt);
              tt >= 0 && Kt.splice(tt, 1)
            } let dt = tt._groups.get(jt);
          dt || (dt = [], tt._groups.set(jt, dt));
          dt.includes(bt) || dt.push(bt)
        }(tt, jt, dt), "pbr" === jt._materialFamily && (tt._built || tt._groups.get(jt)?.r)) {
        const jt = tt._runtimeBuilds ?? It(tt),
          dt = bt.e(711).then((() => bt(65294))).then((jt => {
            let {
              rebuildScenePbrPipelines: bt
            } = jt;
            return tt._z ? void 0 : bt(tt, !0)
          })).catch((jt => {
            tt._runtimeBuilds?._x(jt)
          }));
        return jt.track(dt)
      }
      return (tt._runtimeBuilds ?? It(tt)).queue(jt, dt).catch((() => {}))
    }

    function pt(tt, jt, bt) {
      return tt._z ? Promise.resolve(void 0) : (tt._runtimeBuilds ?? It(tt)).exclusive(jt, bt)
    }

    function It(tt) {
      const jt = {
          iI: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        bt = tt,
        Ct = {
          queue: (bt, Jt) => {
            const Vt = (jt.generations.get(Jt) ?? 0) + 1,
              pt = Jt.material;
            jt.generations.set(Jt, Vt);
            const It = jt.chains.get(Jt),
              Tt = [jt.tail, Dt?.get(bt)].filter((tt => !!tt));
            let nt = () => {};
            const Rt = new Promise((tt => {
              nt = tt
            }));
            jt.tail = Rt, (Dt ??= new WeakMap).set(bt, Rt);
            const zt = (It ? It.catch((() => {})) : Promise.resolve()).then((() => Promise.all(Tt))).then((() => async function(tt, jt, bt, Dt, Ct, Jt) {
              if (!ot(tt, jt, bt, Dt, Ct, Jt)) return;
              const Vt = tt._meshDisposables.get(Dt);
              Vt && (tt._meshDisposables.delete(Dt), Kt(jt, Dt, Vt));
              const pt = bt._rebuildSingle,
                It = Qt?.get(bt)?.ftt.get(tt) ?? tt._groups.get(bt)?.r,
                Tt = !!tt._groups.get(bt)?.r,
                nt = tt._disposables.length,
                Rt = tt,
                zt = Rt._pbrGeomContext;
              let lt, Bt;
              try {
                Bt = await bt(tt, [Dt]), lt = Rt._pbrGeomContext
              } catch (vt) {
                if (rt(tt, jt, Dt, Vt), it(tt, jt), !ot(tt, jt, bt, Dt, Ct, Jt)) return;
                throw vt
              } finally {
                bt._rebuildSingle = pt, "pbr" === bt._materialFamily && Tt && (Rt._pbrGeomContext = zt)
              }
              if (!ot(tt, jt, bt, Dt, Ct, Jt)) return rt(tt, jt, Dt, Vt), void it(tt, jt);
              for (let dt = tt._renderables.length - 1; dt >= 0; dt--) tt._renderables[dt].mesh === Dt && tt._renderables.splice(dt, 1);
              if (Vt) {
                for (const jt of Vt) {
                  const bt = tt._disposables.indexOf(jt);
                  bt >= 0 && tt._disposables.splice(bt, 1);
                  const dt = jt.p;
                  if (dt) {
                    dt._disposed = !0;
                    const tt = dt._owner;
                    if (tt) {
                      const jt = tt.indexOf(dt);
                      jt >= 0 && tt.splice(jt, 1), dt._owner = void 0, 0 === tt.length && dt._onOwnerEmpty?.()
                    } else dt._onOwnerEmpty?.();
                    dt._onOwnerEmpty && (dt._onOwnerEmpty = void 0)
                  }
                }(0, dt.i)(tt.surface.engine, (() => {
                  for (const tt of Vt) tt()
                }))
              }
              Wt(jt, Dt, Vt), tt._renderables.push(...Bt.renderables);
              const Yt = tt._groups.get(bt);
              Yt && (Yt.o = [...(Yt.o ?? []).filter((tt => tt.mesh !== Dt)), ...Bt.renderables]);
              Bt.updater && tt._uniformUpdaters.push(Bt.updater);
              Tt && function(tt, jt) {
                const bt = new Set(tt._disposables.slice(0, jt));
                for (let dt = tt._disposables.length - 1; dt >= jt; dt--) bt.has(tt._disposables[dt]) && tt._disposables.splice(dt, 1)
              }(tt, nt);
              "pbr" === bt._materialFamily && Tt && lt && (Rt._pbrMeshGeomContexts ??= new WeakMap).set(Dt, lt);
              (function(tt, jt, bt, dt, qt, Kt) {
                let Wt = Qt?.get(bt);
                if (!Wt) {
                  const tt = new WeakMap,
                    jt = new WeakMap,
                    dt = (dt, qt, Kt, Wt) => {
                      const Dt = tt.get(dt)?.get(qt);
                      if (Dt) return Dt(dt, qt, Kt, Wt);
                      const Qt = jt.get(dt) ?? dt._groups.get(bt)?.r;
                      if (Qt) return Qt(dt, qt, Kt, Wt);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Wt = {
                    ftt: jt,
                    dispatch: dt,
                    scenes: tt
                  }, (Qt ??= new WeakMap).set(bt, Wt)
                }
                let Dt = Wt.scenes.get(tt);
                Dt || (Dt = new WeakMap, Wt.scenes.set(tt, Dt));
                Dt.set(dt, qt), Wt.ftt.has(tt) || Wt.ftt.set(tt, Kt ?? qt);
                const Ct = tt._groups.get(bt);
                Ct && (Ct.r = Wt.dispatch);
                let Jt = jt.installed.get(dt);
                Jt || (Jt = new Set, jt.installed.set(dt, Jt));
                Jt.add(bt), jt.installedMeshes.add(dt)
              })(tt, jt, bt, Dt, Bt.rebuildSingle, Tt ? It : Bt.rebuildSingle), Dt.material._csmGen = (Dt.material._csmGen ?? 0) + 1;
              const Nt = tt._groups.get(bt);
              Nt && !Tt && (Nt.r = Bt.rebuildSingle);
              tt._renderables.sort(qt), tt._renderableVersion++, tt._materialEpoch++
            }(tt, jt, bt, Jt, pt, Vt))).catch((dt => {
              throw ot(tt, jt, bt, Jt, pt, Vt) && (jt.error = dt instanceof Error ? dt : new Error("Runtime mesh build failed", {
                cause: dt
              })), dt
            })).finally((() => {
              nt(), jt.tail === Rt && (jt.tail = null), Dt?.get(bt) === Rt && Dt.delete(bt)
            })).finally((() => {
              jt.chains.get(Jt) === zt && jt.chains.delete(Jt)
            }));
            return jt.chains.set(Jt, zt), Ct.track(zt)
          },
          all: () => Promise.all(jt.active).then((() => {})),
          track: tt => {
            const bt = tt.finally((() => jt.active.delete(bt)));
            return jt.active.add(bt), Promise.all(jt.active).then((() => {}))
          },
          base: (jt, bt) => {
            const dt = Qt?.get(jt);
            return dt && dt.ftt.set(tt, bt), dt?.dispatch ?? bt
          },
          get w() {
            return !!jt.tail
          },
          pendingDisposers: tt => jt.pendingDisposers.get(tt),
          holdPendingDisposers: (tt, bt) => Kt(jt, tt, bt),
          releasePendingDisposers: (tt, bt) => Wt(jt, tt, bt),
          reset: dt => {
            nt(tt, jt, dt), bt._pbrMeshGeomContexts?.delete(dt)
          },
          remove: dt => {
            jt.generations.set(dt, (jt.generations.get(dt) ?? 0) + 1), jt.chains.delete(dt), Tt(tt, jt, dt), bt._pbrMeshGeomContexts?.delete(dt)
          },
          dropBase: jt => {
            const bt = Qt?.get(jt);
            bt && (bt.ftt.delete(tt), bt.scenes.delete(tt))
          },
          wait: async tt => {
            const bt = new Set;
            for (const dt of tt) {
              const tt = jt.chains.get(dt);
              tt && bt.add(tt)
            }
            await Promise.all(bt)
          },
          _e: function() {
            let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (jt.error) {
              const bt = jt.error;
              throw tt && (jt.error = null), bt
            }
          },
          _x: tt => {
            jt.error = tt instanceof Error ? tt : new Error("Runtime mesh build failed", {
              cause: tt
            })
          },
          _d: () => jt.iI,
          exclusive: (tt, bt) => {
            const dt = [];
            jt.tail && dt.push(jt.tail);
            const qt = Dt?.get(tt);
            qt && dt.push(qt);
            const Kt = Promise.all(dt).then(bt),
              Wt = Kt.then((() => {}), (() => {}));
            return jt.tail = Wt, (Dt ??= new WeakMap).set(tt, Wt), Wt.then((() => {
              jt.tail === Wt && (jt.tail = null), Dt?.get(tt) === Wt && Dt.delete(tt)
            })), Kt
          }
        };
      return tt._runtimeBuilds = Ct, (tt._beforeRender ??= []).push((() => {
        Ct._e()
      })), tt._disposables.push((() => {
        jt.iI = !0, jt.active.clear();
        for (const bt of jt.installedMeshes) nt(tt, jt, bt);
        for (const jt of tt._groups.keys()) Qt?.get(jt)?.ftt.delete(tt);
        tt._runtimeBuilds = void 0, bt._pbrMeshGeomContexts = void 0
      })), Ct
    }

    function Tt(tt, jt, bt) {
      const dt = jt.installed.get(bt);
      if (dt) {
        for (const jt of dt) Qt?.get(jt)?.scenes.get(tt)?.delete(bt);
        jt.installed.delete(bt), jt.installedMeshes.delete(bt)
      }
    }

    function nt(tt, jt, bt) {
      Tt(tt, jt, bt)
    }

    function ot(tt, jt, bt, dt, qt, Kt) {
      return !jt.iI && jt.generations.get(dt) === Kt && tt.meshes.includes(dt) && dt.material === qt && qt._buildGroup === bt
    }

    function rt(tt, jt, bt, qt) {
      const Kt = tt._meshDisposables.get(bt);
      if (Kt && Kt !== qt) {
        tt._meshDisposables.delete(bt);
        for (const tt of Kt) tt()
      }
      if (qt)
        if (tt.meshes.includes(bt)) tt._meshDisposables.set(bt, qt);
        else if (jt.iI)
        for (const dt of qt) dt();
      else(0, dt.i)(tt.surface.engine, (() => {
        for (const tt of qt) tt()
      }));
      Wt(jt, bt, qt)
    }

    function it(tt, jt) {
      if (!jt.iI) return;
      const bt = tt._disposables.splice(0);
      for (const dt of bt) dt()
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);