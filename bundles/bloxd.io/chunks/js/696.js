export const id = 696;
export const ids = [696];
export const modules = {
  66117: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      A: () => ge,
      B: () => Ke,
      C: () => Ue,
      X: () => ke
    });
    var Be = Pe(55394),
      fe = (ee, Me) => ee.order - Me.order;

    function Ee(ee, Me, Pe) {
      ee.pendingDisposers.set(Me, Pe)
    }

    function Ne(ee, Me, Pe) {
      Pe && ee.pendingDisposers.get(Me) === Pe && ee.pendingDisposers.delete(Me)
    }
    var Qe = null,
      Fe = null;

    function ge(ee, Me, Pe, Be) {
      if (!Me || Pe.material !== Me) return Be ?? Promise.resolve();
      const fe = Ke(ee, Me._buildGroup, Pe);
      return Be ? Promise.all([Be, fe]).then((() => {})) : fe
    }

    function Ue(ee, Me, Pe) {
      let Be = Pe;
      for (const fe of Me) {
        const Me = Array.isArray(fe),
          Pe = Me ? fe[0] : fe;
        Be = ge(ee, Me ? fe[1] : Pe.material, Pe, Be)
      }
      return (Be ?? Promise.resolve()).catch((Me => {
        ee._runtimeBuilds?._x(Me)
      }))
    }

    function Ke(ee, Me, Be) {
      if (ee._z || !ee.meshes.includes(Be)) return ee._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(ee, Me, Pe) {
          for (const [fe, Ee] of ee._groups)
            if (fe !== Me) {
              const ee = Ee.indexOf(Pe);
              ee >= 0 && Ee.splice(ee, 1)
            } let Be = ee._groups.get(Me);
          Be || (Be = [], ee._groups.set(Me, Be));
          Be.includes(Pe) || Be.push(Pe)
        }(ee, Me, Be), "pbr" === Me._materialFamily && (ee._built || ee._groups.get(Me)?.r)) {
        const Me = ee._runtimeBuilds ?? ie(ee),
          Be = Pe.e(726).then((() => Pe(66595))).then((Me => {
            let {
              rebuildScenePbrPipelines: Pe
            } = Me;
            return ee._z ? void 0 : Pe(ee, !0)
          })).catch((Me => {
            ee._runtimeBuilds?._x(Me)
          }));
        return Me.track(Be)
      }
      return (ee._runtimeBuilds ?? ie(ee)).queue(Me, Be).catch((() => {}))
    }

    function ke(ee, Me, Pe) {
      return ee._z ? Promise.resolve(void 0) : (ee._runtimeBuilds ?? ie(ee)).exclusive(Me, Pe)
    }

    function ie(ee) {
      const Me = {
          Jd: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        Pe = ee,
        ge = {
          queue: (Pe, Ue) => {
            const Ke = (Me.generations.get(Ue) ?? 0) + 1,
              ke = Ue.material;
            Me.generations.set(Ue, Ke);
            const ie = Me.chains.get(Ue),
              de = [Me.tail, Qe?.get(Pe)].filter((ee => !!ee));
            let me = () => {};
            const Ze = new Promise((ee => {
              me = ee
            }));
            Me.tail = Ze, (Qe ??= new WeakMap).set(Pe, Ze);
            const Se = (ie ? ie.catch((() => {})) : Promise.resolve()).then((() => Promise.all(de))).then((() => async function(ee, Me, Pe, Qe, ge, Ue) {
              if (!Oe(ee, Me, Pe, Qe, ge, Ue)) return;
              const Ke = ee._meshDisposables.get(Qe);
              Ke && (ee._meshDisposables.delete(Qe), Ee(Me, Qe, Ke));
              const ke = Pe._rebuildSingle,
                ie = Fe?.get(Pe)?.yMe.get(ee) ?? ee._groups.get(Pe)?.r,
                de = !!ee._groups.get(Pe)?.r,
                me = ee._disposables.length,
                Ze = ee,
                Se = Ze._pbrGeomContext;
              let re, Ie;
              try {
                Ie = await Pe(ee, [Qe]), re = Ze._pbrGeomContext
              } catch (ve) {
                if (Re(ee, Me, Qe, Ke), ue(ee, Me), !Oe(ee, Me, Pe, Qe, ge, Ue)) return;
                throw ve
              } finally {
                Pe._rebuildSingle = ke, "pbr" === Pe._materialFamily && de && (Ze._pbrGeomContext = Se)
              }
              if (!Oe(ee, Me, Pe, Qe, ge, Ue)) return Re(ee, Me, Qe, Ke), void ue(ee, Me);
              for (let Be = ee._renderables.length - 1; Be >= 0; Be--) ee._renderables[Be].mesh === Qe && ee._renderables.splice(Be, 1);
              if (Ke) {
                for (const Me of Ke) {
                  const Pe = ee._disposables.indexOf(Me);
                  Pe >= 0 && ee._disposables.splice(Pe, 1);
                  const Be = Me.p;
                  if (Be) {
                    Be._disposed = !0;
                    const ee = Be._owner;
                    if (ee) {
                      const Me = ee.indexOf(Be);
                      Me >= 0 && ee.splice(Me, 1), Be._owner = void 0, 0 === ee.length && Be._onOwnerEmpty?.()
                    } else Be._onOwnerEmpty?.();
                    Be._onOwnerEmpty && (Be._onOwnerEmpty = void 0)
                  }
                }(0, Be.f)(ee.surface.engine, (() => {
                  for (const ee of Ke) ee()
                }))
              }
              Ne(Me, Qe, Ke), ee._renderables.push(...Ie.renderables);
              const De = ee._groups.get(Pe);
              De && (De.o = [...(De.o ?? []).filter((ee => ee.mesh !== Qe)), ...Ie.renderables]);
              Ie.updater && ee._uniformUpdaters.push(Ie.updater);
              de && function(ee, Me) {
                const Pe = new Set(ee._disposables.slice(0, Me));
                for (let Be = ee._disposables.length - 1; Be >= Me; Be--) Pe.has(ee._disposables[Be]) && ee._disposables.splice(Be, 1)
              }(ee, me);
              "pbr" === Pe._materialFamily && de && re && (Ze._pbrMeshGeomContexts ??= new WeakMap).set(Qe, re);
              (function(ee, Me, Pe, Be, fe, Ee) {
                let Ne = Fe?.get(Pe);
                if (!Ne) {
                  const ee = new WeakMap,
                    Me = new WeakMap,
                    Be = (Be, fe, Ee, Ne) => {
                      const Qe = ee.get(Be)?.get(fe);
                      if (Qe) return Qe(Be, fe, Ee, Ne);
                      const Fe = Me.get(Be) ?? Be._groups.get(Pe)?.r;
                      if (Fe) return Fe(Be, fe, Ee, Ne);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Ne = {
                    yMe: Me,
                    dispatch: Be,
                    scenes: ee
                  }, (Fe ??= new WeakMap).set(Pe, Ne)
                }
                let Qe = Ne.scenes.get(ee);
                Qe || (Qe = new WeakMap, Ne.scenes.set(ee, Qe));
                Qe.set(Be, fe), Ne.yMe.has(ee) || Ne.yMe.set(ee, Ee ?? fe);
                const ge = ee._groups.get(Pe);
                ge && (ge.r = Ne.dispatch);
                let Ue = Me.installed.get(Be);
                Ue || (Ue = new Set, Me.installed.set(Be, Ue));
                Ue.add(Pe), Me.installedMeshes.add(Be)
              })(ee, Me, Pe, Qe, Ie.rebuildSingle, de ? ie : Ie.rebuildSingle), Qe.material._csmGen = (Qe.material._csmGen ?? 0) + 1;
              const be = ee._groups.get(Pe);
              be && !de && (be.r = Ie.rebuildSingle);
              ee._renderables.sort(fe), ee._renderableVersion++, ee._materialEpoch++
            }(ee, Me, Pe, Ue, ke, Ke))).catch((Be => {
              throw Oe(ee, Me, Pe, Ue, ke, Ke) && (Me.error = Be instanceof Error ? Be : new Error("Runtime mesh build failed", {
                cause: Be
              })), Be
            })).finally((() => {
              me(), Me.tail === Ze && (Me.tail = null), Qe?.get(Pe) === Ze && Qe.delete(Pe)
            })).finally((() => {
              Me.chains.get(Ue) === Se && Me.chains.delete(Ue)
            }));
            return Me.chains.set(Ue, Se), ge.track(Se)
          },
          all: () => Promise.all(Me.active).then((() => {})),
          track: ee => {
            const Pe = ee.finally((() => Me.active.delete(Pe)));
            return Me.active.add(Pe), Promise.all(Me.active).then((() => {}))
          },
          base: (Me, Pe) => {
            const Be = Fe?.get(Me);
            return Be && Be.yMe.set(ee, Pe), Be?.dispatch ?? Pe
          },
          get w() {
            return !!Me.tail
          },
          pendingDisposers: ee => Me.pendingDisposers.get(ee),
          holdPendingDisposers: (ee, Pe) => Ee(Me, ee, Pe),
          releasePendingDisposers: (ee, Pe) => Ne(Me, ee, Pe),
          reset: Be => {
            me(ee, Me, Be), Pe._pbrMeshGeomContexts?.delete(Be)
          },
          remove: Be => {
            Me.generations.set(Be, (Me.generations.get(Be) ?? 0) + 1), Me.chains.delete(Be), de(ee, Me, Be), Pe._pbrMeshGeomContexts?.delete(Be)
          },
          dropBase: Me => {
            const Pe = Fe?.get(Me);
            Pe && (Pe.yMe.delete(ee), Pe.scenes.delete(ee))
          },
          wait: async ee => {
            const Pe = new Set;
            for (const Be of ee) {
              const ee = Me.chains.get(Be);
              ee && Pe.add(ee)
            }
            await Promise.all(Pe)
          },
          _e: function() {
            let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (Me.error) {
              const Pe = Me.error;
              throw ee && (Me.error = null), Pe
            }
          },
          _x: ee => {
            Me.error = ee instanceof Error ? ee : new Error("Runtime mesh build failed", {
              cause: ee
            })
          },
          _d: () => Me.Jd,
          exclusive: (ee, Pe) => {
            const Be = [];
            Me.tail && Be.push(Me.tail);
            const fe = Qe?.get(ee);
            fe && Be.push(fe);
            const Ee = Promise.all(Be).then(Pe),
              Ne = Ee.then((() => {}), (() => {}));
            return Me.tail = Ne, (Qe ??= new WeakMap).set(ee, Ne), Ne.then((() => {
              Me.tail === Ne && (Me.tail = null), Qe?.get(ee) === Ne && Qe.delete(ee)
            })), Ee
          }
        };
      return ee._runtimeBuilds = ge, (ee._beforeRender ??= []).push((() => {
        ge._e()
      })), ee._disposables.push((() => {
        Me.Jd = !0, Me.active.clear();
        for (const Pe of Me.installedMeshes) me(ee, Me, Pe);
        for (const Me of ee._groups.keys()) Fe?.get(Me)?.yMe.delete(ee);
        ee._runtimeBuilds = void 0, Pe._pbrMeshGeomContexts = void 0
      })), ge
    }

    function de(ee, Me, Pe) {
      const Be = Me.installed.get(Pe);
      if (Be) {
        for (const Me of Be) Fe?.get(Me)?.scenes.get(ee)?.delete(Pe);
        Me.installed.delete(Pe), Me.installedMeshes.delete(Pe)
      }
    }

    function me(ee, Me, Pe) {
      de(ee, Me, Pe)
    }

    function Oe(ee, Me, Pe, Be, fe, Ee) {
      return !Me.Jd && Me.generations.get(Be) === Ee && ee.meshes.includes(Be) && Be.material === fe && fe._buildGroup === Pe
    }

    function Re(ee, Me, Pe, fe) {
      const Ee = ee._meshDisposables.get(Pe);
      if (Ee && Ee !== fe) {
        ee._meshDisposables.delete(Pe);
        for (const ee of Ee) ee()
      }
      if (fe)
        if (ee.meshes.includes(Pe)) ee._meshDisposables.set(Pe, fe);
        else if (Me.Jd)
        for (const Be of fe) Be();
      else(0, Be.f)(ee.surface.engine, (() => {
        for (const ee of fe) ee()
      }));
      Ne(Me, Pe, fe)
    }

    function ue(ee, Me) {
      if (!Me.Jd) return;
      const Pe = ee._disposables.splice(0);
      for (const Be of Pe) Be()
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);