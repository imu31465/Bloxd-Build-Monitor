export const id = 715;
export const ids = [715];
export const modules = {
  67167: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      A: () => oF,
      B: () => GF,
      C: () => rF,
      X: () => kF
    });
    var KF = IF(56551),
      sF = (FF, cF) => FF.order - cF.order;

    function AF(FF, cF, IF) {
      FF.pendingDisposers.set(cF, IF)
    }

    function uF(FF, cF, IF) {
      IF && FF.pendingDisposers.get(cF) === IF && FF.pendingDisposers.delete(cF)
    }
    var iF = null,
      bF = null;

    function oF(FF, cF, IF, KF) {
      if (!cF || IF.material !== cF) return KF ?? Promise.resolve();
      const sF = GF(FF, cF._buildGroup, IF);
      return KF ? Promise.all([KF, sF]).then((() => {})) : sF
    }

    function rF(FF, cF, IF) {
      let KF = IF;
      for (const sF of cF) {
        const cF = Array.isArray(sF),
          IF = cF ? sF[0] : sF;
        KF = oF(FF, cF ? sF[1] : IF.material, IF, KF)
      }
      return (KF ?? Promise.resolve()).catch((cF => {
        FF._runtimeBuilds?._x(cF)
      }))
    }

    function GF(FF, cF, KF) {
      if (FF._z || !FF.meshes.includes(KF)) return FF._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(FF, cF, IF) {
          for (const [sF, AF] of FF._groups)
            if (sF !== cF) {
              const FF = AF.indexOf(IF);
              FF >= 0 && AF.splice(FF, 1)
            } let KF = FF._groups.get(cF);
          KF || (KF = [], FF._groups.set(cF, KF));
          KF.includes(IF) || KF.push(IF)
        }(FF, cF, KF), "pbr" === cF._materialFamily && (FF._built || FF._groups.get(cF)?.r)) {
        const cF = FF._runtimeBuilds ?? QF(FF),
          KF = IF.e(745).then((() => IF(67670))).then((cF => {
            let {
              rebuildScenePbrPipelines: IF
            } = cF;
            return FF._z ? void 0 : IF(FF, !0)
          })).catch((cF => {
            FF._runtimeBuilds?._x(cF)
          }));
        return cF.track(KF)
      }
      return (FF._runtimeBuilds ?? QF(FF)).queue(cF, KF).catch((() => {}))
    }

    function kF(FF, cF, IF) {
      return FF._z ? Promise.resolve(void 0) : (FF._runtimeBuilds ?? QF(FF)).exclusive(cF, IF)
    }

    function QF(FF) {
      const cF = {
          lY: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        IF = FF,
        oF = {
          queue: (IF, rF) => {
            const GF = (cF.generations.get(rF) ?? 0) + 1,
              kF = rF.material;
            cF.generations.set(rF, GF);
            const QF = cF.chains.get(rF),
              YF = [cF.tail, iF?.get(IF)].filter((FF => !!FF));
            let zF = () => {};
            const VF = new Promise((FF => {
              zF = FF
            }));
            cF.tail = VF, (iF ??= new WeakMap).set(IF, VF);
            const tF = (QF ? QF.catch((() => {})) : Promise.resolve()).then((() => Promise.all(YF))).then((() => async function(FF, cF, IF, iF, oF, rF) {
              if (!BF(FF, cF, IF, iF, oF, rF)) return;
              const GF = FF._meshDisposables.get(iF);
              GF && (FF._meshDisposables.delete(iF), AF(cF, iF, GF));
              const kF = IF._rebuildSingle,
                QF = bF?.get(IF)?.PU.get(FF) ?? FF._groups.get(IF)?.r,
                YF = !!FF._groups.get(IF)?.r,
                zF = FF._disposables.length,
                VF = FF,
                tF = VF._pbrGeomContext;
              let RF, pF;
              try {
                pF = await IF(FF, [iF]), RF = VF._pbrGeomContext
              } catch (eF) {
                if (JF(FF, cF, iF, GF), SF(FF, cF), !BF(FF, cF, IF, iF, oF, rF)) return;
                throw eF
              } finally {
                IF._rebuildSingle = kF, "pbr" === IF._materialFamily && YF && (VF._pbrGeomContext = tF)
              }
              if (!BF(FF, cF, IF, iF, oF, rF)) return JF(FF, cF, iF, GF), void SF(FF, cF);
              for (let KF = FF._renderables.length - 1; KF >= 0; KF--) FF._renderables[KF].mesh === iF && FF._renderables.splice(KF, 1);
              if (GF) {
                for (const cF of GF) {
                  const IF = FF._disposables.indexOf(cF);
                  IF >= 0 && FF._disposables.splice(IF, 1);
                  const KF = cF.p;
                  if (KF) {
                    KF._disposed = !0;
                    const FF = KF._owner;
                    if (FF) {
                      const cF = FF.indexOf(KF);
                      cF >= 0 && FF.splice(cF, 1), KF._owner = void 0, 0 === FF.length && KF._onOwnerEmpty?.()
                    } else KF._onOwnerEmpty?.();
                    KF._onOwnerEmpty && (KF._onOwnerEmpty = void 0)
                  }
                }(0, KF.h)(FF.surface.engine, (() => {
                  for (const FF of GF) FF()
                }))
              }
              uF(cF, iF, GF), FF._renderables.push(...pF.renderables);
              const fF = FF._groups.get(IF);
              fF && (fF.o = [...(fF.o ?? []).filter((FF => FF.mesh !== iF)), ...pF.renderables]);
              pF.updater && FF._uniformUpdaters.push(pF.updater);
              YF && function(FF, cF) {
                const IF = new Set(FF._disposables.slice(0, cF));
                for (let KF = FF._disposables.length - 1; KF >= cF; KF--) IF.has(FF._disposables[KF]) && FF._disposables.splice(KF, 1)
              }(FF, zF);
              "pbr" === IF._materialFamily && YF && RF && (VF._pbrMeshGeomContexts ??= new WeakMap).set(iF, RF);
              (function(FF, cF, IF, KF, sF, AF) {
                let uF = bF?.get(IF);
                if (!uF) {
                  const FF = new WeakMap,
                    cF = new WeakMap,
                    KF = (KF, sF, AF, uF) => {
                      const iF = FF.get(KF)?.get(sF);
                      if (iF) return iF(KF, sF, AF, uF);
                      const bF = cF.get(KF) ?? KF._groups.get(IF)?.r;
                      if (bF) return bF(KF, sF, AF, uF);
                      throw new Error("Material group has not completed its initial build")
                    };
                  uF = {
                    PU: cF,
                    dispatch: KF,
                    scenes: FF
                  }, (bF ??= new WeakMap).set(IF, uF)
                }
                let iF = uF.scenes.get(FF);
                iF || (iF = new WeakMap, uF.scenes.set(FF, iF));
                iF.set(KF, sF), uF.PU.has(FF) || uF.PU.set(FF, AF ?? sF);
                const oF = FF._groups.get(IF);
                oF && (oF.r = uF.dispatch);
                let rF = cF.installed.get(KF);
                rF || (rF = new Set, cF.installed.set(KF, rF));
                rF.add(IF), cF.installedMeshes.add(KF)
              })(FF, cF, IF, iF, pF.rebuildSingle, YF ? QF : pF.rebuildSingle), iF.material._csmGen = (iF.material._csmGen ?? 0) + 1;
              const MF = FF._groups.get(IF);
              MF && !YF && (MF.r = pF.rebuildSingle);
              FF._renderables.sort(sF), FF._renderableVersion++, FF._materialEpoch++
            }(FF, cF, IF, rF, kF, GF))).catch((KF => {
              throw BF(FF, cF, IF, rF, kF, GF) && (cF.error = KF instanceof Error ? KF : new Error("Runtime mesh build failed", {
                cause: KF
              })), KF
            })).finally((() => {
              zF(), cF.tail === VF && (cF.tail = null), iF?.get(IF) === VF && iF.delete(IF)
            })).finally((() => {
              cF.chains.get(rF) === tF && cF.chains.delete(rF)
            }));
            return cF.chains.set(rF, tF), oF.track(tF)
          },
          all: () => Promise.all(cF.active).then((() => {})),
          track: FF => {
            const IF = FF.finally((() => cF.active.delete(IF)));
            return cF.active.add(IF), Promise.all(cF.active).then((() => {}))
          },
          base: (cF, IF) => {
            const KF = bF?.get(cF);
            return KF && KF.PU.set(FF, IF), KF?.dispatch ?? IF
          },
          get w() {
            return !!cF.tail
          },
          pendingDisposers: FF => cF.pendingDisposers.get(FF),
          holdPendingDisposers: (FF, IF) => AF(cF, FF, IF),
          releasePendingDisposers: (FF, IF) => uF(cF, FF, IF),
          reset: KF => {
            zF(FF, cF, KF), IF._pbrMeshGeomContexts?.delete(KF)
          },
          remove: KF => {
            cF.generations.set(KF, (cF.generations.get(KF) ?? 0) + 1), cF.chains.delete(KF), YF(FF, cF, KF), IF._pbrMeshGeomContexts?.delete(KF)
          },
          dropBase: cF => {
            const IF = bF?.get(cF);
            IF && (IF.PU.delete(FF), IF.scenes.delete(FF))
          },
          wait: async FF => {
            const IF = new Set;
            for (const KF of FF) {
              const FF = cF.chains.get(KF);
              FF && IF.add(FF)
            }
            await Promise.all(IF)
          },
          _e: function() {
            let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (cF.error) {
              const IF = cF.error;
              throw FF && (cF.error = null), IF
            }
          },
          _x: FF => {
            cF.error = FF instanceof Error ? FF : new Error("Runtime mesh build failed", {
              cause: FF
            })
          },
          _d: () => cF.lY,
          exclusive: (FF, IF) => {
            const KF = [];
            cF.tail && KF.push(cF.tail);
            const sF = iF?.get(FF);
            sF && KF.push(sF);
            const AF = Promise.all(KF).then(IF),
              uF = AF.then((() => {}), (() => {}));
            return cF.tail = uF, (iF ??= new WeakMap).set(FF, uF), uF.then((() => {
              cF.tail === uF && (cF.tail = null), iF?.get(FF) === uF && iF.delete(FF)
            })), AF
          }
        };
      return FF._runtimeBuilds = oF, (FF._beforeRender ??= []).push((() => {
        oF._e()
      })), FF._disposables.push((() => {
        cF.lY = !0, cF.active.clear();
        for (const IF of cF.installedMeshes) zF(FF, cF, IF);
        for (const cF of FF._groups.keys()) bF?.get(cF)?.PU.delete(FF);
        FF._runtimeBuilds = void 0, IF._pbrMeshGeomContexts = void 0
      })), oF
    }

    function YF(FF, cF, IF) {
      const KF = cF.installed.get(IF);
      if (KF) {
        for (const cF of KF) bF?.get(cF)?.scenes.get(FF)?.delete(IF);
        cF.installed.delete(IF), cF.installedMeshes.delete(IF)
      }
    }

    function zF(FF, cF, IF) {
      YF(FF, cF, IF)
    }

    function BF(FF, cF, IF, KF, sF, AF) {
      return !cF.lY && cF.generations.get(KF) === AF && FF.meshes.includes(KF) && KF.material === sF && sF._buildGroup === IF
    }

    function JF(FF, cF, IF, sF) {
      const AF = FF._meshDisposables.get(IF);
      if (AF && AF !== sF) {
        FF._meshDisposables.delete(IF);
        for (const FF of AF) FF()
      }
      if (sF)
        if (FF.meshes.includes(IF)) FF._meshDisposables.set(IF, sF);
        else if (cF.lY)
        for (const KF of sF) KF();
      else(0, KF.h)(FF.surface.engine, (() => {
        for (const FF of sF) FF()
      }));
      uF(cF, IF, sF)
    }

    function SF(FF, cF) {
      if (!cF.lY) return;
      const IF = FF._disposables.splice(0);
      for (const KF of IF) KF()
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);