export const id = 681;
export const ids = [681];
export const modules = {
  64895: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      A: () => LX,
      B: () => dX,
      C: () => cX,
      X: () => hX
    });
    var fX = CX(54105),
      aX = (XX, RX) => XX.order - RX.order;

    function nX(XX, RX, CX) {
      XX.pendingDisposers.set(RX, CX)
    }

    function AX(XX, RX, CX) {
      CX && XX.pendingDisposers.get(RX) === CX && XX.pendingDisposers.delete(RX)
    }
    var oX = null,
      iX = null;

    function LX(XX, RX, CX, fX) {
      if (!RX || CX.material !== RX) return fX ?? Promise.resolve();
      const aX = dX(XX, RX._buildGroup, CX);
      return fX ? Promise.all([fX, aX]).then((() => {})) : aX
    }

    function cX(XX, RX, CX) {
      let fX = CX;
      for (const aX of RX) {
        const RX = Array.isArray(aX),
          CX = RX ? aX[0] : aX;
        fX = LX(XX, RX ? aX[1] : CX.material, CX, fX)
      }
      return (fX ?? Promise.resolve()).catch((RX => {
        XX._runtimeBuilds?._x(RX)
      }))
    }

    function dX(XX, RX, fX) {
      if (XX._z || !XX.meshes.includes(fX)) return XX._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(XX, RX, CX) {
          for (const [aX, nX] of XX._groups)
            if (aX !== RX) {
              const XX = nX.indexOf(CX);
              XX >= 0 && nX.splice(XX, 1)
            } let fX = XX._groups.get(RX);
          fX || (fX = [], XX._groups.set(RX, fX));
          fX.includes(CX) || fX.push(CX)
        }(XX, RX, fX), "pbr" === RX._materialFamily && (XX._built || XX._groups.get(RX)?.r)) {
        const RX = XX._runtimeBuilds ?? PX(XX),
          fX = CX.e(711).then((() => CX(65420))).then((RX => {
            let {
              rebuildScenePbrPipelines: CX
            } = RX;
            return XX._z ? void 0 : CX(XX, !0)
          })).catch((RX => {
            XX._runtimeBuilds?._x(RX)
          }));
        return RX.track(fX)
      }
      return (XX._runtimeBuilds ?? PX(XX)).queue(RX, fX).catch((() => {}))
    }

    function hX(XX, RX, CX) {
      return XX._z ? Promise.resolve(void 0) : (XX._runtimeBuilds ?? PX(XX)).exclusive(RX, CX)
    }

    function PX(XX) {
      const RX = {
          vG: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        CX = XX,
        LX = {
          queue: (CX, cX) => {
            const dX = (RX.generations.get(cX) ?? 0) + 1,
              hX = cX.material;
            RX.generations.set(cX, dX);
            const PX = RX.chains.get(cX),
              GX = [RX.tail, oX?.get(CX)].filter((XX => !!XX));
            let NX = () => {};
            const TX = new Promise((XX => {
              NX = XX
            }));
            RX.tail = TX, (oX ??= new WeakMap).set(CX, TX);
            const uX = (PX ? PX.catch((() => {})) : Promise.resolve()).then((() => Promise.all(GX))).then((() => async function(XX, RX, CX, oX, LX, cX) {
              if (!eX(XX, RX, CX, oX, LX, cX)) return;
              const dX = XX._meshDisposables.get(oX);
              dX && (XX._meshDisposables.delete(oX), nX(RX, oX, dX));
              const hX = CX._rebuildSingle,
                PX = iX?.get(CX)?.E_.get(XX) ?? XX._groups.get(CX)?.r,
                GX = !!XX._groups.get(CX)?.r,
                NX = XX._disposables.length,
                TX = XX,
                uX = TX._pbrGeomContext;
              let jX, SX;
              try {
                SX = await CX(XX, [oX]), jX = TX._pbrGeomContext
              } catch (ZX) {
                if (bX(XX, RX, oX, dX), QX(XX, RX), !eX(XX, RX, CX, oX, LX, cX)) return;
                throw ZX
              } finally {
                CX._rebuildSingle = hX, "pbr" === CX._materialFamily && GX && (TX._pbrGeomContext = uX)
              }
              if (!eX(XX, RX, CX, oX, LX, cX)) return bX(XX, RX, oX, dX), void QX(XX, RX);
              for (let fX = XX._renderables.length - 1; fX >= 0; fX--) XX._renderables[fX].mesh === oX && XX._renderables.splice(fX, 1);
              if (dX) {
                for (const RX of dX) {
                  const CX = XX._disposables.indexOf(RX);
                  CX >= 0 && XX._disposables.splice(CX, 1);
                  const fX = RX.p;
                  if (fX) {
                    fX._disposed = !0;
                    const XX = fX._owner;
                    if (XX) {
                      const RX = XX.indexOf(fX);
                      RX >= 0 && XX.splice(RX, 1), fX._owner = void 0, 0 === XX.length && fX._onOwnerEmpty?.()
                    } else fX._onOwnerEmpty?.();
                    fX._onOwnerEmpty && (fX._onOwnerEmpty = void 0)
                  }
                }(0, fX.d)(XX.surface.engine, (() => {
                  for (const XX of dX) XX()
                }))
              }
              AX(RX, oX, dX), XX._renderables.push(...SX.renderables);
              const zX = XX._groups.get(CX);
              zX && (zX.o = [...(zX.o ?? []).filter((XX => XX.mesh !== oX)), ...SX.renderables]);
              SX.updater && XX._uniformUpdaters.push(SX.updater);
              GX && function(XX, RX) {
                const CX = new Set(XX._disposables.slice(0, RX));
                for (let fX = XX._disposables.length - 1; fX >= RX; fX--) CX.has(XX._disposables[fX]) && XX._disposables.splice(fX, 1)
              }(XX, NX);
              "pbr" === CX._materialFamily && GX && jX && (TX._pbrMeshGeomContexts ??= new WeakMap).set(oX, jX);
              (function(XX, RX, CX, fX, aX, nX) {
                let AX = iX?.get(CX);
                if (!AX) {
                  const XX = new WeakMap,
                    RX = new WeakMap,
                    fX = (fX, aX, nX, AX) => {
                      const oX = XX.get(fX)?.get(aX);
                      if (oX) return oX(fX, aX, nX, AX);
                      const iX = RX.get(fX) ?? fX._groups.get(CX)?.r;
                      if (iX) return iX(fX, aX, nX, AX);
                      throw new Error("Material group has not completed its initial build")
                    };
                  AX = {
                    E_: RX,
                    dispatch: fX,
                    scenes: XX
                  }, (iX ??= new WeakMap).set(CX, AX)
                }
                let oX = AX.scenes.get(XX);
                oX || (oX = new WeakMap, AX.scenes.set(XX, oX));
                oX.set(fX, aX), AX.E_.has(XX) || AX.E_.set(XX, nX ?? aX);
                const LX = XX._groups.get(CX);
                LX && (LX.r = AX.dispatch);
                let cX = RX.installed.get(fX);
                cX || (cX = new Set, RX.installed.set(fX, cX));
                cX.add(CX), RX.installedMeshes.add(fX)
              })(XX, RX, CX, oX, SX.rebuildSingle, GX ? PX : SX.rebuildSingle), oX.material._csmGen = (oX.material._csmGen ?? 0) + 1;
              const WX = XX._groups.get(CX);
              WX && !GX && (WX.r = SX.rebuildSingle);
              XX._renderables.sort(aX), XX._renderableVersion++, XX._materialEpoch++
            }(XX, RX, CX, cX, hX, dX))).catch((fX => {
              throw eX(XX, RX, CX, cX, hX, dX) && (RX.error = fX instanceof Error ? fX : new Error("Runtime mesh build failed", {
                cause: fX
              })), fX
            })).finally((() => {
              NX(), RX.tail === TX && (RX.tail = null), oX?.get(CX) === TX && oX.delete(CX)
            })).finally((() => {
              RX.chains.get(cX) === uX && RX.chains.delete(cX)
            }));
            return RX.chains.set(cX, uX), LX.track(uX)
          },
          all: () => Promise.all(RX.active).then((() => {})),
          track: XX => {
            const CX = XX.finally((() => RX.active.delete(CX)));
            return RX.active.add(CX), Promise.all(RX.active).then((() => {}))
          },
          base: (RX, CX) => {
            const fX = iX?.get(RX);
            return fX && fX.E_.set(XX, CX), fX?.dispatch ?? CX
          },
          get w() {
            return !!RX.tail
          },
          pendingDisposers: XX => RX.pendingDisposers.get(XX),
          holdPendingDisposers: (XX, CX) => nX(RX, XX, CX),
          releasePendingDisposers: (XX, CX) => AX(RX, XX, CX),
          reset: fX => {
            NX(XX, RX, fX), CX._pbrMeshGeomContexts?.delete(fX)
          },
          remove: fX => {
            RX.generations.set(fX, (RX.generations.get(fX) ?? 0) + 1), RX.chains.delete(fX), GX(XX, RX, fX), CX._pbrMeshGeomContexts?.delete(fX)
          },
          dropBase: RX => {
            const CX = iX?.get(RX);
            CX && (CX.E_.delete(XX), CX.scenes.delete(XX))
          },
          wait: async XX => {
            const CX = new Set;
            for (const fX of XX) {
              const XX = RX.chains.get(fX);
              XX && CX.add(XX)
            }
            await Promise.all(CX)
          },
          _e: function() {
            let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (RX.error) {
              const CX = RX.error;
              throw XX && (RX.error = null), CX
            }
          },
          _x: XX => {
            RX.error = XX instanceof Error ? XX : new Error("Runtime mesh build failed", {
              cause: XX
            })
          },
          _d: () => RX.vG,
          exclusive: (XX, CX) => {
            const fX = [];
            RX.tail && fX.push(RX.tail);
            const aX = oX?.get(XX);
            aX && fX.push(aX);
            const nX = Promise.all(fX).then(CX),
              AX = nX.then((() => {}), (() => {}));
            return RX.tail = AX, (oX ??= new WeakMap).set(XX, AX), AX.then((() => {
              RX.tail === AX && (RX.tail = null), oX?.get(XX) === AX && oX.delete(XX)
            })), nX
          }
        };
      return XX._runtimeBuilds = LX, (XX._beforeRender ??= []).push((() => {
        LX._e()
      })), XX._disposables.push((() => {
        RX.vG = !0, RX.active.clear();
        for (const CX of RX.installedMeshes) NX(XX, RX, CX);
        for (const RX of XX._groups.keys()) iX?.get(RX)?.E_.delete(XX);
        XX._runtimeBuilds = void 0, CX._pbrMeshGeomContexts = void 0
      })), LX
    }

    function GX(XX, RX, CX) {
      const fX = RX.installed.get(CX);
      if (fX) {
        for (const RX of fX) iX?.get(RX)?.scenes.get(XX)?.delete(CX);
        RX.installed.delete(CX), RX.installedMeshes.delete(CX)
      }
    }

    function NX(XX, RX, CX) {
      GX(XX, RX, CX)
    }

    function eX(XX, RX, CX, fX, aX, nX) {
      return !RX.vG && RX.generations.get(fX) === nX && XX.meshes.includes(fX) && fX.material === aX && aX._buildGroup === CX
    }

    function bX(XX, RX, CX, aX) {
      const nX = XX._meshDisposables.get(CX);
      if (nX && nX !== aX) {
        XX._meshDisposables.delete(CX);
        for (const XX of nX) XX()
      }
      if (aX)
        if (XX.meshes.includes(CX)) XX._meshDisposables.set(CX, aX);
        else if (RX.vG)
        for (const fX of aX) fX();
      else(0, fX.d)(XX.surface.engine, (() => {
        for (const XX of aX) XX()
      }));
      AX(RX, CX, aX)
    }

    function QX(XX, RX) {
      if (!RX.vG) return;
      const CX = XX._disposables.splice(0);
      for (const fX of CX) fX()
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);