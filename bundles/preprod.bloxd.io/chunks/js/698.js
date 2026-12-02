export const id = 698;
export const ids = [698];
export const modules = {
  65991: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      A: () => jV,
      B: () => cV,
      C: () => ZV,
      X: () => bV
    });
    var tV = PV(55492),
      pV = (VV, XV) => VV.order - XV.order;

    function fV(VV, XV, PV) {
      VV.pendingDisposers.set(XV, PV)
    }

    function IV(VV, XV, PV) {
      PV && VV.pendingDisposers.get(XV) === PV && VV.pendingDisposers.delete(XV)
    }
    var SV = null,
      gV = null;

    function jV(VV, XV, PV, tV) {
      if (!XV || PV.material !== XV) return tV ?? Promise.resolve();
      const pV = cV(VV, XV._buildGroup, PV);
      return tV ? Promise.all([tV, pV]).then((() => {})) : pV
    }

    function ZV(VV, XV, PV) {
      let tV = PV;
      for (const pV of XV) {
        const XV = Array.isArray(pV),
          PV = XV ? pV[0] : pV;
        tV = jV(VV, XV ? pV[1] : PV.material, PV, tV)
      }
      return (tV ?? Promise.resolve()).catch((XV => {
        VV._runtimeBuilds?._x(XV)
      }))
    }

    function cV(VV, XV, tV) {
      if (VV._z || !VV.meshes.includes(tV)) return VV._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(VV, XV, PV) {
          for (const [pV, fV] of VV._groups)
            if (pV !== XV) {
              const VV = fV.indexOf(PV);
              VV >= 0 && fV.splice(VV, 1)
            } let tV = VV._groups.get(XV);
          tV || (tV = [], VV._groups.set(XV, tV));
          tV.includes(PV) || tV.push(PV)
        }(VV, XV, tV), "pbr" === XV._materialFamily && (VV._built || VV._groups.get(XV)?.r)) {
        const XV = VV._runtimeBuilds ?? kV(VV),
          tV = PV.e(728).then((() => PV(66477))).then((XV => {
            let {
              rebuildScenePbrPipelines: PV
            } = XV;
            return VV._z ? void 0 : PV(VV, !0)
          })).catch((XV => {
            VV._runtimeBuilds?._x(XV)
          }));
        return XV.track(tV)
      }
      return (VV._runtimeBuilds ?? kV(VV)).queue(XV, tV).catch((() => {}))
    }

    function bV(VV, XV, PV) {
      return VV._z ? Promise.resolve(void 0) : (VV._runtimeBuilds ?? kV(VV)).exclusive(XV, PV)
    }

    function kV(VV) {
      const XV = {
          KL: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        PV = VV,
        jV = {
          queue: (PV, ZV) => {
            const cV = (XV.generations.get(ZV) ?? 0) + 1,
              bV = ZV.material;
            XV.generations.set(ZV, cV);
            const kV = XV.chains.get(ZV),
              LV = [XV.tail, SV?.get(PV)].filter((VV => !!VV));
            let TV = () => {};
            const sV = new Promise((VV => {
              TV = VV
            }));
            XV.tail = sV, (SV ??= new WeakMap).set(PV, sV);
            const YV = (kV ? kV.catch((() => {})) : Promise.resolve()).then((() => Promise.all(LV))).then((() => async function(VV, XV, PV, SV, jV, ZV) {
              if (!wV(VV, XV, PV, SV, jV, ZV)) return;
              const cV = VV._meshDisposables.get(SV);
              cV && (VV._meshDisposables.delete(SV), fV(XV, SV, cV));
              const bV = PV._rebuildSingle,
                kV = gV?.get(PV)?.aXV.get(VV) ?? VV._groups.get(PV)?.r,
                LV = !!VV._groups.get(PV)?.r,
                TV = VV._disposables.length,
                sV = VV,
                YV = sV._pbrGeomContext;
              let UV, CV;
              try {
                CV = await PV(VV, [SV]), UV = sV._pbrGeomContext
              } catch (OV) {
                if (nV(VV, XV, SV, cV), eV(VV, XV), !wV(VV, XV, PV, SV, jV, ZV)) return;
                throw OV
              } finally {
                PV._rebuildSingle = bV, "pbr" === PV._materialFamily && LV && (sV._pbrGeomContext = YV)
              }
              if (!wV(VV, XV, PV, SV, jV, ZV)) return nV(VV, XV, SV, cV), void eV(VV, XV);
              for (let tV = VV._renderables.length - 1; tV >= 0; tV--) VV._renderables[tV].mesh === SV && VV._renderables.splice(tV, 1);
              if (cV) {
                for (const XV of cV) {
                  const PV = VV._disposables.indexOf(XV);
                  PV >= 0 && VV._disposables.splice(PV, 1);
                  const tV = XV.p;
                  if (tV) {
                    tV._disposed = !0;
                    const VV = tV._owner;
                    if (VV) {
                      const XV = VV.indexOf(tV);
                      XV >= 0 && VV.splice(XV, 1), tV._owner = void 0, 0 === VV.length && tV._onOwnerEmpty?.()
                    } else tV._onOwnerEmpty?.();
                    tV._onOwnerEmpty && (tV._onOwnerEmpty = void 0)
                  }
                }(0, tV.f)(VV.surface.engine, (() => {
                  for (const VV of cV) VV()
                }))
              }
              IV(XV, SV, cV), VV._renderables.push(...CV.renderables);
              const lV = VV._groups.get(PV);
              lV && (lV.o = [...(lV.o ?? []).filter((VV => VV.mesh !== SV)), ...CV.renderables]);
              CV.updater && VV._uniformUpdaters.push(CV.updater);
              LV && function(VV, XV) {
                const PV = new Set(VV._disposables.slice(0, XV));
                for (let tV = VV._disposables.length - 1; tV >= XV; tV--) PV.has(VV._disposables[tV]) && VV._disposables.splice(tV, 1)
              }(VV, TV);
              "pbr" === PV._materialFamily && LV && UV && (sV._pbrMeshGeomContexts ??= new WeakMap).set(SV, UV);
              (function(VV, XV, PV, tV, pV, fV) {
                let IV = gV?.get(PV);
                if (!IV) {
                  const VV = new WeakMap,
                    XV = new WeakMap,
                    tV = (tV, pV, fV, IV) => {
                      const SV = VV.get(tV)?.get(pV);
                      if (SV) return SV(tV, pV, fV, IV);
                      const gV = XV.get(tV) ?? tV._groups.get(PV)?.r;
                      if (gV) return gV(tV, pV, fV, IV);
                      throw new Error("Material group has not completed its initial build")
                    };
                  IV = {
                    aXV: XV,
                    dispatch: tV,
                    scenes: VV
                  }, (gV ??= new WeakMap).set(PV, IV)
                }
                let SV = IV.scenes.get(VV);
                SV || (SV = new WeakMap, IV.scenes.set(VV, SV));
                SV.set(tV, pV), IV.aXV.has(VV) || IV.aXV.set(VV, fV ?? pV);
                const jV = VV._groups.get(PV);
                jV && (jV.r = IV.dispatch);
                let ZV = XV.installed.get(tV);
                ZV || (ZV = new Set, XV.installed.set(tV, ZV));
                ZV.add(PV), XV.installedMeshes.add(tV)
              })(VV, XV, PV, SV, CV.rebuildSingle, LV ? kV : CV.rebuildSingle), SV.material._csmGen = (SV.material._csmGen ?? 0) + 1;
              const EV = VV._groups.get(PV);
              EV && !LV && (EV.r = CV.rebuildSingle);
              VV._renderables.sort(pV), VV._renderableVersion++, VV._materialEpoch++
            }(VV, XV, PV, ZV, bV, cV))).catch((tV => {
              throw wV(VV, XV, PV, ZV, bV, cV) && (XV.error = tV instanceof Error ? tV : new Error("Runtime mesh build failed", {
                cause: tV
              })), tV
            })).finally((() => {
              TV(), XV.tail === sV && (XV.tail = null), SV?.get(PV) === sV && SV.delete(PV)
            })).finally((() => {
              XV.chains.get(ZV) === YV && XV.chains.delete(ZV)
            }));
            return XV.chains.set(ZV, YV), jV.track(YV)
          },
          all: () => Promise.all(XV.active).then((() => {})),
          track: VV => {
            const PV = VV.finally((() => XV.active.delete(PV)));
            return XV.active.add(PV), Promise.all(XV.active).then((() => {}))
          },
          base: (XV, PV) => {
            const tV = gV?.get(XV);
            return tV && tV.aXV.set(VV, PV), tV?.dispatch ?? PV
          },
          get w() {
            return !!XV.tail
          },
          pendingDisposers: VV => XV.pendingDisposers.get(VV),
          holdPendingDisposers: (VV, PV) => fV(XV, VV, PV),
          releasePendingDisposers: (VV, PV) => IV(XV, VV, PV),
          reset: tV => {
            TV(VV, XV, tV), PV._pbrMeshGeomContexts?.delete(tV)
          },
          remove: tV => {
            XV.generations.set(tV, (XV.generations.get(tV) ?? 0) + 1), XV.chains.delete(tV), LV(VV, XV, tV), PV._pbrMeshGeomContexts?.delete(tV)
          },
          dropBase: XV => {
            const PV = gV?.get(XV);
            PV && (PV.aXV.delete(VV), PV.scenes.delete(VV))
          },
          wait: async VV => {
            const PV = new Set;
            for (const tV of VV) {
              const VV = XV.chains.get(tV);
              VV && PV.add(VV)
            }
            await Promise.all(PV)
          },
          _e: function() {
            let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (XV.error) {
              const PV = XV.error;
              throw VV && (XV.error = null), PV
            }
          },
          _x: VV => {
            XV.error = VV instanceof Error ? VV : new Error("Runtime mesh build failed", {
              cause: VV
            })
          },
          _d: () => XV.KL,
          exclusive: (VV, PV) => {
            const tV = [];
            XV.tail && tV.push(XV.tail);
            const pV = SV?.get(VV);
            pV && tV.push(pV);
            const fV = Promise.all(tV).then(PV),
              IV = fV.then((() => {}), (() => {}));
            return XV.tail = IV, (SV ??= new WeakMap).set(VV, IV), IV.then((() => {
              XV.tail === IV && (XV.tail = null), SV?.get(VV) === IV && SV.delete(VV)
            })), fV
          }
        };
      return VV._runtimeBuilds = jV, (VV._beforeRender ??= []).push((() => {
        jV._e()
      })), VV._disposables.push((() => {
        XV.KL = !0, XV.active.clear();
        for (const PV of XV.installedMeshes) TV(VV, XV, PV);
        for (const XV of VV._groups.keys()) gV?.get(XV)?.aXV.delete(VV);
        VV._runtimeBuilds = void 0, PV._pbrMeshGeomContexts = void 0
      })), jV
    }

    function LV(VV, XV, PV) {
      const tV = XV.installed.get(PV);
      if (tV) {
        for (const XV of tV) gV?.get(XV)?.scenes.get(VV)?.delete(PV);
        XV.installed.delete(PV), XV.installedMeshes.delete(PV)
      }
    }

    function TV(VV, XV, PV) {
      LV(VV, XV, PV)
    }

    function wV(VV, XV, PV, tV, pV, fV) {
      return !XV.KL && XV.generations.get(tV) === fV && VV.meshes.includes(tV) && tV.material === pV && pV._buildGroup === PV
    }

    function nV(VV, XV, PV, pV) {
      const fV = VV._meshDisposables.get(PV);
      if (fV && fV !== pV) {
        VV._meshDisposables.delete(PV);
        for (const VV of fV) VV()
      }
      if (pV)
        if (VV.meshes.includes(PV)) VV._meshDisposables.set(PV, pV);
        else if (XV.KL)
        for (const tV of pV) tV();
      else(0, tV.f)(VV.surface.engine, (() => {
        for (const VV of pV) VV()
      }));
      IV(XV, PV, pV)
    }

    function eV(VV, XV) {
      if (!XV.KL) return;
      const PV = VV._disposables.splice(0);
      for (const tV of PV) tV()
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);