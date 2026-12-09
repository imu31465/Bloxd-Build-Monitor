export const id = 725;
export const ids = [725];
export const modules = {
  68298: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      A: () => re,
      B: () => Ke,
      C: () => oe,
      X: () => ie
    });
    var le = je(57545),
      Me = (ee, Qe) => ee.order - Qe.order;

    function ae(ee, Qe, je) {
      ee.pendingDisposers.set(Qe, je)
    }

    function Re(ee, Qe, je) {
      je && ee.pendingDisposers.get(Qe) === je && ee.pendingDisposers.delete(Qe)
    }
    var ne = null,
      Ye = null;

    function re(ee, Qe, je, le) {
      if (!Qe || je.material !== Qe) return le ?? Promise.resolve();
      const Me = Ke(ee, Qe._buildGroup, je);
      return le ? Promise.all([le, Me]).then((() => {})) : Me
    }

    function oe(ee, Qe, je) {
      let le = je;
      for (const Me of Qe) {
        const Qe = Array.isArray(Me),
          je = Qe ? Me[0] : Me;
        le = re(ee, Qe ? Me[1] : je.material, je, le)
      }
      return (le ?? Promise.resolve()).catch((Qe => {
        ee._runtimeBuilds?._x(Qe)
      }))
    }

    function Ke(ee, Qe, le) {
      if (ee._z || !ee.meshes.includes(le)) return ee._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(ee, Qe, je) {
          for (const [Me, ae] of ee._groups)
            if (Me !== Qe) {
              const ee = ae.indexOf(je);
              ee >= 0 && ae.splice(ee, 1)
            } let le = ee._groups.get(Qe);
          le || (le = [], ee._groups.set(Qe, le));
          le.includes(je) || le.push(je)
        }(ee, Qe, le), "pbr" === Qe._materialFamily && (ee._built || ee._groups.get(Qe)?.r)) {
        const Qe = ee._runtimeBuilds ?? Ae(ee),
          le = je.e(755).then((() => je(68787))).then((Qe => {
            let {
              rebuildScenePbrPipelines: je
            } = Qe;
            return ee._z ? void 0 : je(ee, !0)
          })).catch((Qe => {
            ee._runtimeBuilds?._x(Qe)
          }));
        return Qe.track(le)
      }
      return (ee._runtimeBuilds ?? Ae(ee)).queue(Qe, le).catch((() => {}))
    }

    function ie(ee, Qe, je) {
      return ee._z ? Promise.resolve(void 0) : (ee._runtimeBuilds ?? Ae(ee)).exclusive(Qe, je)
    }

    function Ae(ee) {
      const Qe = {
          sw: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        je = ee,
        re = {
          queue: (je, oe) => {
            const Ke = (Qe.generations.get(oe) ?? 0) + 1,
              ie = oe.material;
            Qe.generations.set(oe, Ke);
            const Ae = Qe.chains.get(oe),
              we = [Qe.tail, ne?.get(je)].filter((ee => !!ee));
            let fe = () => {};
            const pe = new Promise((ee => {
              fe = ee
            }));
            Qe.tail = pe, (ne ??= new WeakMap).set(je, pe);
            const ce = (Ae ? Ae.catch((() => {})) : Promise.resolve()).then((() => Promise.all(we))).then((() => async function(ee, Qe, je, ne, re, oe) {
              if (!Ne(ee, Qe, je, ne, re, oe)) return;
              const Ke = ee._meshDisposables.get(ne);
              Ke && (ee._meshDisposables.delete(ne), ae(Qe, ne, Ke));
              const ie = je._rebuildSingle,
                Ae = Ye?.get(je)?.mI.get(ee) ?? ee._groups.get(je)?.r,
                we = !!ee._groups.get(je)?.r,
                fe = ee._disposables.length,
                pe = ee,
                ce = pe._pbrGeomContext;
              let ve, Se;
              try {
                Se = await je(ee, [ne]), ve = pe._pbrGeomContext
              } catch (Fe) {
                if (Pe(ee, Qe, ne, Ke), me(ee, Qe), !Ne(ee, Qe, je, ne, re, oe)) return;
                throw Fe
              } finally {
                je._rebuildSingle = ie, "pbr" === je._materialFamily && we && (pe._pbrGeomContext = ce)
              }
              if (!Ne(ee, Qe, je, ne, re, oe)) return Pe(ee, Qe, ne, Ke), void me(ee, Qe);
              for (let le = ee._renderables.length - 1; le >= 0; le--) ee._renderables[le].mesh === ne && ee._renderables.splice(le, 1);
              if (Ke) {
                for (const Qe of Ke) {
                  const je = ee._disposables.indexOf(Qe);
                  je >= 0 && ee._disposables.splice(je, 1);
                  const le = Qe.p;
                  if (le) {
                    le._disposed = !0;
                    const ee = le._owner;
                    if (ee) {
                      const Qe = ee.indexOf(le);
                      Qe >= 0 && ee.splice(Qe, 1), le._owner = void 0, 0 === ee.length && le._onOwnerEmpty?.()
                    } else le._onOwnerEmpty?.();
                    le._onOwnerEmpty && (le._onOwnerEmpty = void 0)
                  }
                }(0, le.i)(ee.surface.engine, (() => {
                  for (const ee of Ke) ee()
                }))
              }
              Re(Qe, ne, Ke), ee._renderables.push(...Se.renderables);
              const he = ee._groups.get(je);
              he && (he.o = [...(he.o ?? []).filter((ee => ee.mesh !== ne)), ...Se.renderables]);
              Se.updater && ee._uniformUpdaters.push(Se.updater);
              we && function(ee, Qe) {
                const je = new Set(ee._disposables.slice(0, Qe));
                for (let le = ee._disposables.length - 1; le >= Qe; le--) je.has(ee._disposables[le]) && ee._disposables.splice(le, 1)
              }(ee, fe);
              "pbr" === je._materialFamily && we && ve && (pe._pbrMeshGeomContexts ??= new WeakMap).set(ne, ve);
              (function(ee, Qe, je, le, Me, ae) {
                let Re = Ye?.get(je);
                if (!Re) {
                  const ee = new WeakMap,
                    Qe = new WeakMap,
                    le = (le, Me, ae, Re) => {
                      const ne = ee.get(le)?.get(Me);
                      if (ne) return ne(le, Me, ae, Re);
                      const Ye = Qe.get(le) ?? le._groups.get(je)?.r;
                      if (Ye) return Ye(le, Me, ae, Re);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Re = {
                    mI: Qe,
                    dispatch: le,
                    scenes: ee
                  }, (Ye ??= new WeakMap).set(je, Re)
                }
                let ne = Re.scenes.get(ee);
                ne || (ne = new WeakMap, Re.scenes.set(ee, ne));
                ne.set(le, Me), Re.mI.has(ee) || Re.mI.set(ee, ae ?? Me);
                const re = ee._groups.get(je);
                re && (re.r = Re.dispatch);
                let oe = Qe.installed.get(le);
                oe || (oe = new Set, Qe.installed.set(le, oe));
                oe.add(je), Qe.installedMeshes.add(le)
              })(ee, Qe, je, ne, Se.rebuildSingle, we ? Ae : Se.rebuildSingle), ne.material._csmGen = (ne.material._csmGen ?? 0) + 1;
              const Ge = ee._groups.get(je);
              Ge && !we && (Ge.r = Se.rebuildSingle);
              ee._renderables.sort(Me), ee._renderableVersion++, ee._materialEpoch++
            }(ee, Qe, je, oe, ie, Ke))).catch((le => {
              throw Ne(ee, Qe, je, oe, ie, Ke) && (Qe.error = le instanceof Error ? le : new Error("Runtime mesh build failed", {
                cause: le
              })), le
            })).finally((() => {
              fe(), Qe.tail === pe && (Qe.tail = null), ne?.get(je) === pe && ne.delete(je)
            })).finally((() => {
              Qe.chains.get(oe) === ce && Qe.chains.delete(oe)
            }));
            return Qe.chains.set(oe, ce), re.track(ce)
          },
          all: () => Promise.all(Qe.active).then((() => {})),
          track: ee => {
            const je = ee.finally((() => Qe.active.delete(je)));
            return Qe.active.add(je), Promise.all(Qe.active).then((() => {}))
          },
          base: (Qe, je) => {
            const le = Ye?.get(Qe);
            return le && le.mI.set(ee, je), le?.dispatch ?? je
          },
          get w() {
            return !!Qe.tail
          },
          pendingDisposers: ee => Qe.pendingDisposers.get(ee),
          holdPendingDisposers: (ee, je) => ae(Qe, ee, je),
          releasePendingDisposers: (ee, je) => Re(Qe, ee, je),
          reset: le => {
            fe(ee, Qe, le), je._pbrMeshGeomContexts?.delete(le)
          },
          remove: le => {
            Qe.generations.set(le, (Qe.generations.get(le) ?? 0) + 1), Qe.chains.delete(le), we(ee, Qe, le), je._pbrMeshGeomContexts?.delete(le)
          },
          dropBase: Qe => {
            const je = Ye?.get(Qe);
            je && (je.mI.delete(ee), je.scenes.delete(ee))
          },
          wait: async ee => {
            const je = new Set;
            for (const le of ee) {
              const ee = Qe.chains.get(le);
              ee && je.add(ee)
            }
            await Promise.all(je)
          },
          _e: function() {
            let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (Qe.error) {
              const je = Qe.error;
              throw ee && (Qe.error = null), je
            }
          },
          _x: ee => {
            Qe.error = ee instanceof Error ? ee : new Error("Runtime mesh build failed", {
              cause: ee
            })
          },
          _d: () => Qe.sw,
          exclusive: (ee, je) => {
            const le = [];
            Qe.tail && le.push(Qe.tail);
            const Me = ne?.get(ee);
            Me && le.push(Me);
            const ae = Promise.all(le).then(je),
              Re = ae.then((() => {}), (() => {}));
            return Qe.tail = Re, (ne ??= new WeakMap).set(ee, Re), Re.then((() => {
              Qe.tail === Re && (Qe.tail = null), ne?.get(ee) === Re && ne.delete(ee)
            })), ae
          }
        };
      return ee._runtimeBuilds = re, (ee._beforeRender ??= []).push((() => {
        re._e()
      })), ee._disposables.push((() => {
        Qe.sw = !0, Qe.active.clear();
        for (const je of Qe.installedMeshes) fe(ee, Qe, je);
        for (const Qe of ee._groups.keys()) Ye?.get(Qe)?.mI.delete(ee);
        ee._runtimeBuilds = void 0, je._pbrMeshGeomContexts = void 0
      })), re
    }

    function we(ee, Qe, je) {
      const le = Qe.installed.get(je);
      if (le) {
        for (const Qe of le) Ye?.get(Qe)?.scenes.get(ee)?.delete(je);
        Qe.installed.delete(je), Qe.installedMeshes.delete(je)
      }
    }

    function fe(ee, Qe, je) {
      we(ee, Qe, je)
    }

    function Ne(ee, Qe, je, le, Me, ae) {
      return !Qe.sw && Qe.generations.get(le) === ae && ee.meshes.includes(le) && le.material === Me && Me._buildGroup === je
    }

    function Pe(ee, Qe, je, Me) {
      const ae = ee._meshDisposables.get(je);
      if (ae && ae !== Me) {
        ee._meshDisposables.delete(je);
        for (const ee of ae) ee()
      }
      if (Me)
        if (ee.meshes.includes(je)) ee._meshDisposables.set(je, Me);
        else if (Qe.sw)
        for (const le of Me) le();
      else(0, le.i)(ee.surface.engine, (() => {
        for (const ee of Me) ee()
      }));
      Re(Qe, je, Me)
    }

    function me(ee, Qe) {
      if (!Qe.sw) return;
      const je = ee._disposables.splice(0);
      for (const le of je) le()
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);