export const id = 686;
export const ids = [686];
export const modules = {
  65176: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      A: () => vC,
      B: () => cC,
      C: () => bC,
      X: () => hC
    });
    var oC = lC(54572),
      aC = (CC, DC) => CC.order - DC.order;

    function PC(CC, DC, lC) {
      CC.pendingDisposers.set(DC, lC)
    }

    function AC(CC, DC, lC) {
      lC && CC.pendingDisposers.get(DC) === lC && CC.pendingDisposers.delete(DC)
    }
    var KC = null,
      LC = null;

    function vC(CC, DC, lC, oC) {
      if (!DC || lC.material !== DC) return oC ?? Promise.resolve();
      const aC = cC(CC, DC._buildGroup, lC);
      return oC ? Promise.all([oC, aC]).then((() => {})) : aC
    }

    function bC(CC, DC, lC) {
      let oC = lC;
      for (const aC of DC) {
        const DC = Array.isArray(aC),
          lC = DC ? aC[0] : aC;
        oC = vC(CC, DC ? aC[1] : lC.material, lC, oC)
      }
      return (oC ?? Promise.resolve()).catch((DC => {
        CC._runtimeBuilds?._x(DC)
      }))
    }

    function cC(CC, DC, oC) {
      if (CC._z || !CC.meshes.includes(oC)) return CC._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(CC, DC, lC) {
          for (const [aC, PC] of CC._groups)
            if (aC !== DC) {
              const CC = PC.indexOf(lC);
              CC >= 0 && PC.splice(CC, 1)
            } let oC = CC._groups.get(DC);
          oC || (oC = [], CC._groups.set(DC, oC));
          oC.includes(lC) || oC.push(lC)
        }(CC, DC, oC), "pbr" === DC._materialFamily && (CC._built || CC._groups.get(DC)?.r)) {
        const DC = CC._runtimeBuilds ?? kC(CC),
          oC = lC.e(716).then((() => lC(65669))).then((DC => {
            let {
              rebuildScenePbrPipelines: lC
            } = DC;
            return CC._z ? void 0 : lC(CC, !0)
          })).catch((DC => {
            CC._runtimeBuilds?._x(DC)
          }));
        return DC.track(oC)
      }
      return (CC._runtimeBuilds ?? kC(CC)).queue(DC, oC).catch((() => {}))
    }

    function hC(CC, DC, lC) {
      return CC._z ? Promise.resolve(void 0) : (CC._runtimeBuilds ?? kC(CC)).exclusive(DC, lC)
    }

    function kC(CC) {
      const DC = {
          uQ: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        lC = CC,
        vC = {
          queue: (lC, bC) => {
            const cC = (DC.generations.get(bC) ?? 0) + 1,
              hC = bC.material;
            DC.generations.set(bC, cC);
            const kC = DC.chains.get(bC),
              QC = [DC.tail, KC?.get(lC)].filter((CC => !!CC));
            let rC = () => {};
            const RC = new Promise((CC => {
              rC = CC
            }));
            DC.tail = RC, (KC ??= new WeakMap).set(lC, RC);
            const EC = (kC ? kC.catch((() => {})) : Promise.resolve()).then((() => Promise.all(QC))).then((() => async function(CC, DC, lC, KC, vC, bC) {
              if (!yC(CC, DC, lC, KC, vC, bC)) return;
              const cC = CC._meshDisposables.get(KC);
              cC && (CC._meshDisposables.delete(KC), PC(DC, KC, cC));
              const hC = lC._rebuildSingle,
                kC = LC?.get(lC)?.oDC.get(CC) ?? CC._groups.get(lC)?.r,
                QC = !!CC._groups.get(lC)?.r,
                rC = CC._disposables.length,
                RC = CC,
                EC = RC._pbrGeomContext;
              let xC, nC;
              try {
                nC = await lC(CC, [KC]), xC = RC._pbrGeomContext
              } catch (jC) {
                if (iC(CC, DC, KC, cC), XC(CC, DC), !yC(CC, DC, lC, KC, vC, bC)) return;
                throw jC
              } finally {
                lC._rebuildSingle = hC, "pbr" === lC._materialFamily && QC && (RC._pbrGeomContext = EC)
              }
              if (!yC(CC, DC, lC, KC, vC, bC)) return iC(CC, DC, KC, cC), void XC(CC, DC);
              for (let oC = CC._renderables.length - 1; oC >= 0; oC--) CC._renderables[oC].mesh === KC && CC._renderables.splice(oC, 1);
              if (cC) {
                for (const DC of cC) {
                  const lC = CC._disposables.indexOf(DC);
                  lC >= 0 && CC._disposables.splice(lC, 1);
                  const oC = DC.p;
                  if (oC) {
                    oC._disposed = !0;
                    const CC = oC._owner;
                    if (CC) {
                      const DC = CC.indexOf(oC);
                      DC >= 0 && CC.splice(DC, 1), oC._owner = void 0, 0 === CC.length && oC._onOwnerEmpty?.()
                    } else oC._onOwnerEmpty?.();
                    oC._onOwnerEmpty && (oC._onOwnerEmpty = void 0)
                  }
                }(0, oC.f)(CC.surface.engine, (() => {
                  for (const CC of cC) CC()
                }))
              }
              AC(DC, KC, cC), CC._renderables.push(...nC.renderables);
              const wC = CC._groups.get(lC);
              wC && (wC.o = [...(wC.o ?? []).filter((CC => CC.mesh !== KC)), ...nC.renderables]);
              nC.updater && CC._uniformUpdaters.push(nC.updater);
              QC && function(CC, DC) {
                const lC = new Set(CC._disposables.slice(0, DC));
                for (let oC = CC._disposables.length - 1; oC >= DC; oC--) lC.has(CC._disposables[oC]) && CC._disposables.splice(oC, 1)
              }(CC, rC);
              "pbr" === lC._materialFamily && QC && xC && (RC._pbrMeshGeomContexts ??= new WeakMap).set(KC, xC);
              (function(CC, DC, lC, oC, aC, PC) {
                let AC = LC?.get(lC);
                if (!AC) {
                  const CC = new WeakMap,
                    DC = new WeakMap,
                    oC = (oC, aC, PC, AC) => {
                      const KC = CC.get(oC)?.get(aC);
                      if (KC) return KC(oC, aC, PC, AC);
                      const LC = DC.get(oC) ?? oC._groups.get(lC)?.r;
                      if (LC) return LC(oC, aC, PC, AC);
                      throw new Error("Material group has not completed its initial build")
                    };
                  AC = {
                    oDC: DC,
                    dispatch: oC,
                    scenes: CC
                  }, (LC ??= new WeakMap).set(lC, AC)
                }
                let KC = AC.scenes.get(CC);
                KC || (KC = new WeakMap, AC.scenes.set(CC, KC));
                KC.set(oC, aC), AC.oDC.has(CC) || AC.oDC.set(CC, PC ?? aC);
                const vC = CC._groups.get(lC);
                vC && (vC.r = AC.dispatch);
                let bC = DC.installed.get(oC);
                bC || (bC = new Set, DC.installed.set(oC, bC));
                bC.add(lC), DC.installedMeshes.add(oC)
              })(CC, DC, lC, KC, nC.rebuildSingle, QC ? kC : nC.rebuildSingle), KC.material._csmGen = (KC.material._csmGen ?? 0) + 1;
              const uC = CC._groups.get(lC);
              uC && !QC && (uC.r = nC.rebuildSingle);
              CC._renderables.sort(aC), CC._renderableVersion++, CC._materialEpoch++
            }(CC, DC, lC, bC, hC, cC))).catch((oC => {
              throw yC(CC, DC, lC, bC, hC, cC) && (DC.error = oC instanceof Error ? oC : new Error("Runtime mesh build failed", {
                cause: oC
              })), oC
            })).finally((() => {
              rC(), DC.tail === RC && (DC.tail = null), KC?.get(lC) === RC && KC.delete(lC)
            })).finally((() => {
              DC.chains.get(bC) === EC && DC.chains.delete(bC)
            }));
            return DC.chains.set(bC, EC), vC.track(EC)
          },
          all: () => Promise.all(DC.active).then((() => {})),
          track: CC => {
            const lC = CC.finally((() => DC.active.delete(lC)));
            return DC.active.add(lC), Promise.all(DC.active).then((() => {}))
          },
          base: (DC, lC) => {
            const oC = LC?.get(DC);
            return oC && oC.oDC.set(CC, lC), oC?.dispatch ?? lC
          },
          get w() {
            return !!DC.tail
          },
          pendingDisposers: CC => DC.pendingDisposers.get(CC),
          holdPendingDisposers: (CC, lC) => PC(DC, CC, lC),
          releasePendingDisposers: (CC, lC) => AC(DC, CC, lC),
          reset: oC => {
            rC(CC, DC, oC), lC._pbrMeshGeomContexts?.delete(oC)
          },
          remove: oC => {
            DC.generations.set(oC, (DC.generations.get(oC) ?? 0) + 1), DC.chains.delete(oC), QC(CC, DC, oC), lC._pbrMeshGeomContexts?.delete(oC)
          },
          dropBase: DC => {
            const lC = LC?.get(DC);
            lC && (lC.oDC.delete(CC), lC.scenes.delete(CC))
          },
          wait: async CC => {
            const lC = new Set;
            for (const oC of CC) {
              const CC = DC.chains.get(oC);
              CC && lC.add(CC)
            }
            await Promise.all(lC)
          },
          _e: function() {
            let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (DC.error) {
              const lC = DC.error;
              throw CC && (DC.error = null), lC
            }
          },
          _x: CC => {
            DC.error = CC instanceof Error ? CC : new Error("Runtime mesh build failed", {
              cause: CC
            })
          },
          _d: () => DC.uQ,
          exclusive: (CC, lC) => {
            const oC = [];
            DC.tail && oC.push(DC.tail);
            const aC = KC?.get(CC);
            aC && oC.push(aC);
            const PC = Promise.all(oC).then(lC),
              AC = PC.then((() => {}), (() => {}));
            return DC.tail = AC, (KC ??= new WeakMap).set(CC, AC), AC.then((() => {
              DC.tail === AC && (DC.tail = null), KC?.get(CC) === AC && KC.delete(CC)
            })), PC
          }
        };
      return CC._runtimeBuilds = vC, (CC._beforeRender ??= []).push((() => {
        vC._e()
      })), CC._disposables.push((() => {
        DC.uQ = !0, DC.active.clear();
        for (const lC of DC.installedMeshes) rC(CC, DC, lC);
        for (const DC of CC._groups.keys()) LC?.get(DC)?.oDC.delete(CC);
        CC._runtimeBuilds = void 0, lC._pbrMeshGeomContexts = void 0
      })), vC
    }

    function QC(CC, DC, lC) {
      const oC = DC.installed.get(lC);
      if (oC) {
        for (const DC of oC) LC?.get(DC)?.scenes.get(CC)?.delete(lC);
        DC.installed.delete(lC), DC.installedMeshes.delete(lC)
      }
    }

    function rC(CC, DC, lC) {
      QC(CC, DC, lC)
    }

    function yC(CC, DC, lC, oC, aC, PC) {
      return !DC.uQ && DC.generations.get(oC) === PC && CC.meshes.includes(oC) && oC.material === aC && aC._buildGroup === lC
    }

    function iC(CC, DC, lC, aC) {
      const PC = CC._meshDisposables.get(lC);
      if (PC && PC !== aC) {
        CC._meshDisposables.delete(lC);
        for (const CC of PC) CC()
      }
      if (aC)
        if (CC.meshes.includes(lC)) CC._meshDisposables.set(lC, aC);
        else if (DC.uQ)
        for (const oC of aC) oC();
      else(0, oC.f)(CC.surface.engine, (() => {
        for (const CC of aC) CC()
      }));
      AC(DC, lC, aC)
    }

    function XC(CC, DC) {
      if (!DC.uQ) return;
      const lC = CC._disposables.splice(0);
      for (const oC of lC) oC()
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);