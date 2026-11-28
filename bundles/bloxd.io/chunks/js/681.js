export const id = 681;
export const ids = [681];
export const modules = {
  64995: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      A: () => FJ,
      B: () => hJ,
      C: () => iJ,
      X: () => SJ
    });
    var eJ = cJ(54298),
      sJ = (JJ, ZJ) => JJ.order - ZJ.order;

    function nJ(JJ, ZJ, cJ) {
      JJ.pendingDisposers.set(ZJ, cJ)
    }

    function WJ(JJ, ZJ, cJ) {
      cJ && JJ.pendingDisposers.get(ZJ) === cJ && JJ.pendingDisposers.delete(ZJ)
    }
    var PJ = null,
      xJ = null;

    function FJ(JJ, ZJ, cJ, eJ) {
      if (!ZJ || cJ.material !== ZJ) return eJ ?? Promise.resolve();
      const sJ = hJ(JJ, ZJ._buildGroup, cJ);
      return eJ ? Promise.all([eJ, sJ]).then((() => {})) : sJ
    }

    function iJ(JJ, ZJ, cJ) {
      let eJ = cJ;
      for (const sJ of ZJ) {
        const ZJ = Array.isArray(sJ),
          cJ = ZJ ? sJ[0] : sJ;
        eJ = FJ(JJ, ZJ ? sJ[1] : cJ.material, cJ, eJ)
      }
      return (eJ ?? Promise.resolve()).catch((ZJ => {
        JJ._runtimeBuilds?._x(ZJ)
      }))
    }

    function hJ(JJ, ZJ, eJ) {
      if (JJ._z || !JJ.meshes.includes(eJ)) return JJ._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(JJ, ZJ, cJ) {
          for (const [sJ, nJ] of JJ._groups)
            if (sJ !== ZJ) {
              const JJ = nJ.indexOf(cJ);
              JJ >= 0 && nJ.splice(JJ, 1)
            } let eJ = JJ._groups.get(ZJ);
          eJ || (eJ = [], JJ._groups.set(ZJ, eJ));
          eJ.includes(cJ) || eJ.push(cJ)
        }(JJ, ZJ, eJ), "pbr" === ZJ._materialFamily && (JJ._built || JJ._groups.get(ZJ)?.r)) {
        const ZJ = JJ._runtimeBuilds ?? RJ(JJ),
          eJ = cJ.e(711).then((() => cJ(65508))).then((ZJ => {
            let {
              rebuildScenePbrPipelines: cJ
            } = ZJ;
            return JJ._z ? void 0 : cJ(JJ, !0)
          })).catch((ZJ => {
            JJ._runtimeBuilds?._x(ZJ)
          }));
        return ZJ.track(eJ)
      }
      return (JJ._runtimeBuilds ?? RJ(JJ)).queue(ZJ, eJ).catch((() => {}))
    }

    function SJ(JJ, ZJ, cJ) {
      return JJ._z ? Promise.resolve(void 0) : (JJ._runtimeBuilds ?? RJ(JJ)).exclusive(ZJ, cJ)
    }

    function RJ(JJ) {
      const ZJ = {
          KC: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        cJ = JJ,
        FJ = {
          queue: (cJ, iJ) => {
            const hJ = (ZJ.generations.get(iJ) ?? 0) + 1,
              SJ = iJ.material;
            ZJ.generations.set(iJ, hJ);
            const RJ = ZJ.chains.get(iJ),
              CJ = [ZJ.tail, PJ?.get(cJ)].filter((JJ => !!JJ));
            let tJ = () => {};
            const jJ = new Promise((JJ => {
              tJ = JJ
            }));
            ZJ.tail = jJ, (PJ ??= new WeakMap).set(cJ, jJ);
            const IJ = (RJ ? RJ.catch((() => {})) : Promise.resolve()).then((() => Promise.all(CJ))).then((() => async function(JJ, ZJ, cJ, PJ, FJ, iJ) {
              if (!gJ(JJ, ZJ, cJ, PJ, FJ, iJ)) return;
              const hJ = JJ._meshDisposables.get(PJ);
              hJ && (JJ._meshDisposables.delete(PJ), nJ(ZJ, PJ, hJ));
              const SJ = cJ._rebuildSingle,
                RJ = xJ?.get(cJ)?.PJJ.get(JJ) ?? JJ._groups.get(cJ)?.r,
                CJ = !!JJ._groups.get(cJ)?.r,
                tJ = JJ._disposables.length,
                jJ = JJ,
                IJ = jJ._pbrGeomContext;
              let wJ, LJ;
              try {
                LJ = await cJ(JJ, [PJ]), wJ = jJ._pbrGeomContext
              } catch (EJ) {
                if (pJ(JJ, ZJ, PJ, hJ), qJ(JJ, ZJ), !gJ(JJ, ZJ, cJ, PJ, FJ, iJ)) return;
                throw EJ
              } finally {
                cJ._rebuildSingle = SJ, "pbr" === cJ._materialFamily && CJ && (jJ._pbrGeomContext = IJ)
              }
              if (!gJ(JJ, ZJ, cJ, PJ, FJ, iJ)) return pJ(JJ, ZJ, PJ, hJ), void qJ(JJ, ZJ);
              for (let eJ = JJ._renderables.length - 1; eJ >= 0; eJ--) JJ._renderables[eJ].mesh === PJ && JJ._renderables.splice(eJ, 1);
              if (hJ) {
                for (const ZJ of hJ) {
                  const cJ = JJ._disposables.indexOf(ZJ);
                  cJ >= 0 && JJ._disposables.splice(cJ, 1);
                  const eJ = ZJ.p;
                  if (eJ) {
                    eJ._disposed = !0;
                    const JJ = eJ._owner;
                    if (JJ) {
                      const ZJ = JJ.indexOf(eJ);
                      ZJ >= 0 && JJ.splice(ZJ, 1), eJ._owner = void 0, 0 === JJ.length && eJ._onOwnerEmpty?.()
                    } else eJ._onOwnerEmpty?.();
                    eJ._onOwnerEmpty && (eJ._onOwnerEmpty = void 0)
                  }
                }(0, eJ.c)(JJ.surface.engine, (() => {
                  for (const JJ of hJ) JJ()
                }))
              }
              WJ(ZJ, PJ, hJ), JJ._renderables.push(...LJ.renderables);
              const AJ = JJ._groups.get(cJ);
              AJ && (AJ.o = [...(AJ.o ?? []).filter((JJ => JJ.mesh !== PJ)), ...LJ.renderables]);
              LJ.updater && JJ._uniformUpdaters.push(LJ.updater);
              CJ && function(JJ, ZJ) {
                const cJ = new Set(JJ._disposables.slice(0, ZJ));
                for (let eJ = JJ._disposables.length - 1; eJ >= ZJ; eJ--) cJ.has(JJ._disposables[eJ]) && JJ._disposables.splice(eJ, 1)
              }(JJ, tJ);
              "pbr" === cJ._materialFamily && CJ && wJ && (jJ._pbrMeshGeomContexts ??= new WeakMap).set(PJ, wJ);
              (function(JJ, ZJ, cJ, eJ, sJ, nJ) {
                let WJ = xJ?.get(cJ);
                if (!WJ) {
                  const JJ = new WeakMap,
                    ZJ = new WeakMap,
                    eJ = (eJ, sJ, nJ, WJ) => {
                      const PJ = JJ.get(eJ)?.get(sJ);
                      if (PJ) return PJ(eJ, sJ, nJ, WJ);
                      const xJ = ZJ.get(eJ) ?? eJ._groups.get(cJ)?.r;
                      if (xJ) return xJ(eJ, sJ, nJ, WJ);
                      throw new Error("Material group has not completed its initial build")
                    };
                  WJ = {
                    PJJ: ZJ,
                    dispatch: eJ,
                    scenes: JJ
                  }, (xJ ??= new WeakMap).set(cJ, WJ)
                }
                let PJ = WJ.scenes.get(JJ);
                PJ || (PJ = new WeakMap, WJ.scenes.set(JJ, PJ));
                PJ.set(eJ, sJ), WJ.PJJ.has(JJ) || WJ.PJJ.set(JJ, nJ ?? sJ);
                const FJ = JJ._groups.get(cJ);
                FJ && (FJ.r = WJ.dispatch);
                let iJ = ZJ.installed.get(eJ);
                iJ || (iJ = new Set, ZJ.installed.set(eJ, iJ));
                iJ.add(cJ), ZJ.installedMeshes.add(eJ)
              })(JJ, ZJ, cJ, PJ, LJ.rebuildSingle, CJ ? RJ : LJ.rebuildSingle), PJ.material._csmGen = (PJ.material._csmGen ?? 0) + 1;
              const bJ = JJ._groups.get(cJ);
              bJ && !CJ && (bJ.r = LJ.rebuildSingle);
              JJ._renderables.sort(sJ), JJ._renderableVersion++, JJ._materialEpoch++
            }(JJ, ZJ, cJ, iJ, SJ, hJ))).catch((eJ => {
              throw gJ(JJ, ZJ, cJ, iJ, SJ, hJ) && (ZJ.error = eJ instanceof Error ? eJ : new Error("Runtime mesh build failed", {
                cause: eJ
              })), eJ
            })).finally((() => {
              tJ(), ZJ.tail === jJ && (ZJ.tail = null), PJ?.get(cJ) === jJ && PJ.delete(cJ)
            })).finally((() => {
              ZJ.chains.get(iJ) === IJ && ZJ.chains.delete(iJ)
            }));
            return ZJ.chains.set(iJ, IJ), FJ.track(IJ)
          },
          all: () => Promise.all(ZJ.active).then((() => {})),
          track: JJ => {
            const cJ = JJ.finally((() => ZJ.active.delete(cJ)));
            return ZJ.active.add(cJ), Promise.all(ZJ.active).then((() => {}))
          },
          base: (ZJ, cJ) => {
            const eJ = xJ?.get(ZJ);
            return eJ && eJ.PJJ.set(JJ, cJ), eJ?.dispatch ?? cJ
          },
          get w() {
            return !!ZJ.tail
          },
          pendingDisposers: JJ => ZJ.pendingDisposers.get(JJ),
          holdPendingDisposers: (JJ, cJ) => nJ(ZJ, JJ, cJ),
          releasePendingDisposers: (JJ, cJ) => WJ(ZJ, JJ, cJ),
          reset: eJ => {
            tJ(JJ, ZJ, eJ), cJ._pbrMeshGeomContexts?.delete(eJ)
          },
          remove: eJ => {
            ZJ.generations.set(eJ, (ZJ.generations.get(eJ) ?? 0) + 1), ZJ.chains.delete(eJ), CJ(JJ, ZJ, eJ), cJ._pbrMeshGeomContexts?.delete(eJ)
          },
          dropBase: ZJ => {
            const cJ = xJ?.get(ZJ);
            cJ && (cJ.PJJ.delete(JJ), cJ.scenes.delete(JJ))
          },
          wait: async JJ => {
            const cJ = new Set;
            for (const eJ of JJ) {
              const JJ = ZJ.chains.get(eJ);
              JJ && cJ.add(JJ)
            }
            await Promise.all(cJ)
          },
          _e: function() {
            let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (ZJ.error) {
              const cJ = ZJ.error;
              throw JJ && (ZJ.error = null), cJ
            }
          },
          _x: JJ => {
            ZJ.error = JJ instanceof Error ? JJ : new Error("Runtime mesh build failed", {
              cause: JJ
            })
          },
          _d: () => ZJ.KC,
          exclusive: (JJ, cJ) => {
            const eJ = [];
            ZJ.tail && eJ.push(ZJ.tail);
            const sJ = PJ?.get(JJ);
            sJ && eJ.push(sJ);
            const nJ = Promise.all(eJ).then(cJ),
              WJ = nJ.then((() => {}), (() => {}));
            return ZJ.tail = WJ, (PJ ??= new WeakMap).set(JJ, WJ), WJ.then((() => {
              ZJ.tail === WJ && (ZJ.tail = null), PJ?.get(JJ) === WJ && PJ.delete(JJ)
            })), nJ
          }
        };
      return JJ._runtimeBuilds = FJ, (JJ._beforeRender ??= []).push((() => {
        FJ._e()
      })), JJ._disposables.push((() => {
        ZJ.KC = !0, ZJ.active.clear();
        for (const cJ of ZJ.installedMeshes) tJ(JJ, ZJ, cJ);
        for (const ZJ of JJ._groups.keys()) xJ?.get(ZJ)?.PJJ.delete(JJ);
        JJ._runtimeBuilds = void 0, cJ._pbrMeshGeomContexts = void 0
      })), FJ
    }

    function CJ(JJ, ZJ, cJ) {
      const eJ = ZJ.installed.get(cJ);
      if (eJ) {
        for (const ZJ of eJ) xJ?.get(ZJ)?.scenes.get(JJ)?.delete(cJ);
        ZJ.installed.delete(cJ), ZJ.installedMeshes.delete(cJ)
      }
    }

    function tJ(JJ, ZJ, cJ) {
      CJ(JJ, ZJ, cJ)
    }

    function gJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      return !ZJ.KC && ZJ.generations.get(eJ) === nJ && JJ.meshes.includes(eJ) && eJ.material === sJ && sJ._buildGroup === cJ
    }

    function pJ(JJ, ZJ, cJ, sJ) {
      const nJ = JJ._meshDisposables.get(cJ);
      if (nJ && nJ !== sJ) {
        JJ._meshDisposables.delete(cJ);
        for (const JJ of nJ) JJ()
      }
      if (sJ)
        if (JJ.meshes.includes(cJ)) JJ._meshDisposables.set(cJ, sJ);
        else if (ZJ.KC)
        for (const eJ of sJ) eJ();
      else(0, eJ.c)(JJ.surface.engine, (() => {
        for (const JJ of sJ) JJ()
      }));
      WJ(ZJ, cJ, sJ)
    }

    function qJ(JJ, ZJ) {
      if (!ZJ.KC) return;
      const cJ = JJ._disposables.splice(0);
      for (const eJ of cJ) eJ()
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);