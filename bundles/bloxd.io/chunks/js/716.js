export const id = 716;
export const ids = [716];
export const modules = {
  67449: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      A: () => dU,
      B: () => oU,
      C: () => AU,
      X: () => WU
    });
    var tU = FU(56798),
      aU = (UU, uU) => UU.order - uU.order;

    function gU(UU, uU, FU) {
      UU.pendingDisposers.set(uU, FU)
    }

    function pU(UU, uU, FU) {
      FU && UU.pendingDisposers.get(uU) === FU && UU.pendingDisposers.delete(uU)
    }
    var nU = null,
      NU = null;

    function dU(UU, uU, FU, tU) {
      if (!uU || FU.material !== uU) return tU ?? Promise.resolve();
      const aU = oU(UU, uU._buildGroup, FU);
      return tU ? Promise.all([tU, aU]).then((() => {})) : aU
    }

    function AU(UU, uU, FU) {
      let tU = FU;
      for (const aU of uU) {
        const uU = Array.isArray(aU),
          FU = uU ? aU[0] : aU;
        tU = dU(UU, uU ? aU[1] : FU.material, FU, tU)
      }
      return (tU ?? Promise.resolve()).catch((uU => {
        UU._runtimeBuilds?._x(uU)
      }))
    }

    function oU(UU, uU, tU) {
      if (UU._z || !UU.meshes.includes(tU)) return UU._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(UU, uU, FU) {
          for (const [aU, gU] of UU._groups)
            if (aU !== uU) {
              const UU = gU.indexOf(FU);
              UU >= 0 && gU.splice(UU, 1)
            } let tU = UU._groups.get(uU);
          tU || (tU = [], UU._groups.set(uU, tU));
          tU.includes(FU) || tU.push(FU)
        }(UU, uU, tU), "pbr" === uU._materialFamily && (UU._built || UU._groups.get(uU)?.r)) {
        const uU = UU._runtimeBuilds ?? KU(UU),
          tU = FU.e(746).then((() => FU(67938))).then((uU => {
            let {
              rebuildScenePbrPipelines: FU
            } = uU;
            return UU._z ? void 0 : FU(UU, !0)
          })).catch((uU => {
            UU._runtimeBuilds?._x(uU)
          }));
        return uU.track(tU)
      }
      return (UU._runtimeBuilds ?? KU(UU)).queue(uU, tU).catch((() => {}))
    }

    function WU(UU, uU, FU) {
      return UU._z ? Promise.resolve(void 0) : (UU._runtimeBuilds ?? KU(UU)).exclusive(uU, FU)
    }

    function KU(UU) {
      const uU = {
          Rx: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        FU = UU,
        dU = {
          queue: (FU, AU) => {
            const oU = (uU.generations.get(AU) ?? 0) + 1,
              WU = AU.material;
            uU.generations.set(AU, oU);
            const KU = uU.chains.get(AU),
              xU = [uU.tail, nU?.get(FU)].filter((UU => !!UU));
            let LU = () => {};
            const CU = new Promise((UU => {
              LU = UU
            }));
            uU.tail = CU, (nU ??= new WeakMap).set(FU, CU);
            const vU = (KU ? KU.catch((() => {})) : Promise.resolve()).then((() => Promise.all(xU))).then((() => async function(UU, uU, FU, nU, dU, AU) {
              if (!eU(UU, uU, FU, nU, dU, AU)) return;
              const oU = UU._meshDisposables.get(nU);
              oU && (UU._meshDisposables.delete(nU), gU(uU, nU, oU));
              const WU = FU._rebuildSingle,
                KU = NU?.get(FU)?.qFU.get(UU) ?? UU._groups.get(FU)?.r,
                xU = !!UU._groups.get(FU)?.r,
                LU = UU._disposables.length,
                CU = UU,
                vU = CU._pbrGeomContext;
              let iU, sU;
              try {
                sU = await FU(UU, [nU]), iU = CU._pbrGeomContext
              } catch (hU) {
                if (bU(UU, uU, nU, oU), qU(UU, uU), !eU(UU, uU, FU, nU, dU, AU)) return;
                throw hU
              } finally {
                FU._rebuildSingle = WU, "pbr" === FU._materialFamily && xU && (CU._pbrGeomContext = vU)
              }
              if (!eU(UU, uU, FU, nU, dU, AU)) return bU(UU, uU, nU, oU), void qU(UU, uU);
              for (let tU = UU._renderables.length - 1; tU >= 0; tU--) UU._renderables[tU].mesh === nU && UU._renderables.splice(tU, 1);
              if (oU) {
                for (const uU of oU) {
                  const FU = UU._disposables.indexOf(uU);
                  FU >= 0 && UU._disposables.splice(FU, 1);
                  const tU = uU.p;
                  if (tU) {
                    tU._disposed = !0;
                    const UU = tU._owner;
                    if (UU) {
                      const uU = UU.indexOf(tU);
                      uU >= 0 && UU.splice(uU, 1), tU._owner = void 0, 0 === UU.length && tU._onOwnerEmpty?.()
                    } else tU._onOwnerEmpty?.();
                    tU._onOwnerEmpty && (tU._onOwnerEmpty = void 0)
                  }
                }(0, tU.e)(UU.surface.engine, (() => {
                  for (const UU of oU) UU()
                }))
              }
              pU(uU, nU, oU), UU._renderables.push(...sU.renderables);
              const GU = UU._groups.get(FU);
              GU && (GU.o = [...(GU.o ?? []).filter((UU => UU.mesh !== nU)), ...sU.renderables]);
              sU.updater && UU._uniformUpdaters.push(sU.updater);
              xU && function(UU, uU) {
                const FU = new Set(UU._disposables.slice(0, uU));
                for (let tU = UU._disposables.length - 1; tU >= uU; tU--) FU.has(UU._disposables[tU]) && UU._disposables.splice(tU, 1)
              }(UU, LU);
              "pbr" === FU._materialFamily && xU && iU && (CU._pbrMeshGeomContexts ??= new WeakMap).set(nU, iU);
              (function(UU, uU, FU, tU, aU, gU) {
                let pU = NU?.get(FU);
                if (!pU) {
                  const UU = new WeakMap,
                    uU = new WeakMap,
                    tU = (tU, aU, gU, pU) => {
                      const nU = UU.get(tU)?.get(aU);
                      if (nU) return nU(tU, aU, gU, pU);
                      const NU = uU.get(tU) ?? tU._groups.get(FU)?.r;
                      if (NU) return NU(tU, aU, gU, pU);
                      throw new Error("Material group has not completed its initial build")
                    };
                  pU = {
                    qFU: uU,
                    dispatch: tU,
                    scenes: UU
                  }, (NU ??= new WeakMap).set(FU, pU)
                }
                let nU = pU.scenes.get(UU);
                nU || (nU = new WeakMap, pU.scenes.set(UU, nU));
                nU.set(tU, aU), pU.qFU.has(UU) || pU.qFU.set(UU, gU ?? aU);
                const dU = UU._groups.get(FU);
                dU && (dU.r = pU.dispatch);
                let AU = uU.installed.get(tU);
                AU || (AU = new Set, uU.installed.set(tU, AU));
                AU.add(FU), uU.installedMeshes.add(tU)
              })(UU, uU, FU, nU, sU.rebuildSingle, xU ? KU : sU.rebuildSingle), nU.material._csmGen = (nU.material._csmGen ?? 0) + 1;
              const PU = UU._groups.get(FU);
              PU && !xU && (PU.r = sU.rebuildSingle);
              UU._renderables.sort(aU), UU._renderableVersion++, UU._materialEpoch++
            }(UU, uU, FU, AU, WU, oU))).catch((tU => {
              throw eU(UU, uU, FU, AU, WU, oU) && (uU.error = tU instanceof Error ? tU : new Error("Runtime mesh build failed", {
                cause: tU
              })), tU
            })).finally((() => {
              LU(), uU.tail === CU && (uU.tail = null), nU?.get(FU) === CU && nU.delete(FU)
            })).finally((() => {
              uU.chains.get(AU) === vU && uU.chains.delete(AU)
            }));
            return uU.chains.set(AU, vU), dU.track(vU)
          },
          all: () => Promise.all(uU.active).then((() => {})),
          track: UU => {
            const FU = UU.finally((() => uU.active.delete(FU)));
            return uU.active.add(FU), Promise.all(uU.active).then((() => {}))
          },
          base: (uU, FU) => {
            const tU = NU?.get(uU);
            return tU && tU.qFU.set(UU, FU), tU?.dispatch ?? FU
          },
          get w() {
            return !!uU.tail
          },
          pendingDisposers: UU => uU.pendingDisposers.get(UU),
          holdPendingDisposers: (UU, FU) => gU(uU, UU, FU),
          releasePendingDisposers: (UU, FU) => pU(uU, UU, FU),
          reset: tU => {
            LU(UU, uU, tU), FU._pbrMeshGeomContexts?.delete(tU)
          },
          remove: tU => {
            uU.generations.set(tU, (uU.generations.get(tU) ?? 0) + 1), uU.chains.delete(tU), xU(UU, uU, tU), FU._pbrMeshGeomContexts?.delete(tU)
          },
          dropBase: uU => {
            const FU = NU?.get(uU);
            FU && (FU.qFU.delete(UU), FU.scenes.delete(UU))
          },
          wait: async UU => {
            const FU = new Set;
            for (const tU of UU) {
              const UU = uU.chains.get(tU);
              UU && FU.add(UU)
            }
            await Promise.all(FU)
          },
          _e: function() {
            let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (uU.error) {
              const FU = uU.error;
              throw UU && (uU.error = null), FU
            }
          },
          _x: UU => {
            uU.error = UU instanceof Error ? UU : new Error("Runtime mesh build failed", {
              cause: UU
            })
          },
          _d: () => uU.Rx,
          exclusive: (UU, FU) => {
            const tU = [];
            uU.tail && tU.push(uU.tail);
            const aU = nU?.get(UU);
            aU && tU.push(aU);
            const gU = Promise.all(tU).then(FU),
              pU = gU.then((() => {}), (() => {}));
            return uU.tail = pU, (nU ??= new WeakMap).set(UU, pU), pU.then((() => {
              uU.tail === pU && (uU.tail = null), nU?.get(UU) === pU && nU.delete(UU)
            })), gU
          }
        };
      return UU._runtimeBuilds = dU, (UU._beforeRender ??= []).push((() => {
        dU._e()
      })), UU._disposables.push((() => {
        uU.Rx = !0, uU.active.clear();
        for (const FU of uU.installedMeshes) LU(UU, uU, FU);
        for (const uU of UU._groups.keys()) NU?.get(uU)?.qFU.delete(UU);
        UU._runtimeBuilds = void 0, FU._pbrMeshGeomContexts = void 0
      })), dU
    }

    function xU(UU, uU, FU) {
      const tU = uU.installed.get(FU);
      if (tU) {
        for (const uU of tU) NU?.get(uU)?.scenes.get(UU)?.delete(FU);
        uU.installed.delete(FU), uU.installedMeshes.delete(FU)
      }
    }

    function LU(UU, uU, FU) {
      xU(UU, uU, FU)
    }

    function eU(UU, uU, FU, tU, aU, gU) {
      return !uU.Rx && uU.generations.get(tU) === gU && UU.meshes.includes(tU) && tU.material === aU && aU._buildGroup === FU
    }

    function bU(UU, uU, FU, aU) {
      const gU = UU._meshDisposables.get(FU);
      if (gU && gU !== aU) {
        UU._meshDisposables.delete(FU);
        for (const UU of gU) UU()
      }
      if (aU)
        if (UU.meshes.includes(FU)) UU._meshDisposables.set(FU, aU);
        else if (uU.Rx)
        for (const tU of aU) tU();
      else(0, tU.e)(UU.surface.engine, (() => {
        for (const UU of aU) UU()
      }));
      pU(uU, FU, aU)
    }

    function qU(UU, uU) {
      if (!uU.Rx) return;
      const FU = UU._disposables.splice(0);
      for (const tU of FU) tU()
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);