export const id = 725;
export const ids = [725];
export const modules = {
  68360: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      A: () => wP,
      B: () => gP,
      C: () => IP,
      X: () => jP
    });
    var AP = RP(57775),
      fP = (PP, JP) => PP.order - JP.order;

    function sP(PP, JP, RP) {
      PP.pendingDisposers.set(JP, RP)
    }

    function SP(PP, JP, RP) {
      RP && PP.pendingDisposers.get(JP) === RP && PP.pendingDisposers.delete(JP)
    }
    var GP = null,
      lP = null;

    function wP(PP, JP, RP, AP) {
      if (!JP || RP.material !== JP) return AP ?? Promise.resolve();
      const fP = gP(PP, JP._buildGroup, RP);
      return AP ? Promise.all([AP, fP]).then((() => {})) : fP
    }

    function IP(PP, JP, RP) {
      let AP = RP;
      for (const fP of JP) {
        const JP = Array.isArray(fP),
          RP = JP ? fP[0] : fP;
        AP = wP(PP, JP ? fP[1] : RP.material, RP, AP)
      }
      return (AP ?? Promise.resolve()).catch((JP => {
        PP._runtimeBuilds?._x(JP)
      }))
    }

    function gP(PP, JP, AP) {
      if (PP._z || !PP.meshes.includes(AP)) return PP._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(PP, JP, RP) {
          for (const [fP, sP] of PP._groups)
            if (fP !== JP) {
              const PP = sP.indexOf(RP);
              PP >= 0 && sP.splice(PP, 1)
            } let AP = PP._groups.get(JP);
          AP || (AP = [], PP._groups.set(JP, AP));
          AP.includes(RP) || AP.push(RP)
        }(PP, JP, AP), "pbr" === JP._materialFamily && (PP._built || PP._groups.get(JP)?.r)) {
        const JP = PP._runtimeBuilds ?? vP(PP),
          AP = RP.e(755).then((() => RP(68865))).then((JP => {
            let {
              rebuildScenePbrPipelines: RP
            } = JP;
            return PP._z ? void 0 : RP(PP, !0)
          })).catch((JP => {
            PP._runtimeBuilds?._x(JP)
          }));
        return JP.track(AP)
      }
      return (PP._runtimeBuilds ?? vP(PP)).queue(JP, AP).catch((() => {}))
    }

    function jP(PP, JP, RP) {
      return PP._z ? Promise.resolve(void 0) : (PP._runtimeBuilds ?? vP(PP)).exclusive(JP, RP)
    }

    function vP(PP) {
      const JP = {
          Yy: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        RP = PP,
        wP = {
          queue: (RP, IP) => {
            const gP = (JP.generations.get(IP) ?? 0) + 1,
              jP = IP.material;
            JP.generations.set(IP, gP);
            const vP = JP.chains.get(IP),
              yP = [JP.tail, GP?.get(RP)].filter((PP => !!PP));
            let zP = () => {};
            const HP = new Promise((PP => {
              zP = PP
            }));
            JP.tail = HP, (GP ??= new WeakMap).set(RP, HP);
            const ZP = (vP ? vP.catch((() => {})) : Promise.resolve()).then((() => Promise.all(yP))).then((() => async function(PP, JP, RP, GP, wP, IP) {
              if (!pP(PP, JP, RP, GP, wP, IP)) return;
              const gP = PP._meshDisposables.get(GP);
              gP && (PP._meshDisposables.delete(GP), sP(JP, GP, gP));
              const jP = RP._rebuildSingle,
                vP = lP?.get(RP)?.hK.get(PP) ?? PP._groups.get(RP)?.r,
                yP = !!PP._groups.get(RP)?.r,
                zP = PP._disposables.length,
                HP = PP,
                ZP = HP._pbrGeomContext;
              let nP, DP;
              try {
                DP = await RP(PP, [GP]), nP = HP._pbrGeomContext
              } catch (aP) {
                if (xP(PP, JP, GP, gP), LP(PP, JP), !pP(PP, JP, RP, GP, wP, IP)) return;
                throw aP
              } finally {
                RP._rebuildSingle = jP, "pbr" === RP._materialFamily && yP && (HP._pbrGeomContext = ZP)
              }
              if (!pP(PP, JP, RP, GP, wP, IP)) return xP(PP, JP, GP, gP), void LP(PP, JP);
              for (let AP = PP._renderables.length - 1; AP >= 0; AP--) PP._renderables[AP].mesh === GP && PP._renderables.splice(AP, 1);
              if (gP) {
                for (const JP of gP) {
                  const RP = PP._disposables.indexOf(JP);
                  RP >= 0 && PP._disposables.splice(RP, 1);
                  const AP = JP.p;
                  if (AP) {
                    AP._disposed = !0;
                    const PP = AP._owner;
                    if (PP) {
                      const JP = PP.indexOf(AP);
                      JP >= 0 && PP.splice(JP, 1), AP._owner = void 0, 0 === PP.length && AP._onOwnerEmpty?.()
                    } else AP._onOwnerEmpty?.();
                    AP._onOwnerEmpty && (AP._onOwnerEmpty = void 0)
                  }
                }(0, AP.i)(PP.surface.engine, (() => {
                  for (const PP of gP) PP()
                }))
              }
              SP(JP, GP, gP), PP._renderables.push(...DP.renderables);
              const TP = PP._groups.get(RP);
              TP && (TP.o = [...(TP.o ?? []).filter((PP => PP.mesh !== GP)), ...DP.renderables]);
              DP.updater && PP._uniformUpdaters.push(DP.updater);
              yP && function(PP, JP) {
                const RP = new Set(PP._disposables.slice(0, JP));
                for (let AP = PP._disposables.length - 1; AP >= JP; AP--) RP.has(PP._disposables[AP]) && PP._disposables.splice(AP, 1)
              }(PP, zP);
              "pbr" === RP._materialFamily && yP && nP && (HP._pbrMeshGeomContexts ??= new WeakMap).set(GP, nP);
              (function(PP, JP, RP, AP, fP, sP) {
                let SP = lP?.get(RP);
                if (!SP) {
                  const PP = new WeakMap,
                    JP = new WeakMap,
                    AP = (AP, fP, sP, SP) => {
                      const GP = PP.get(AP)?.get(fP);
                      if (GP) return GP(AP, fP, sP, SP);
                      const lP = JP.get(AP) ?? AP._groups.get(RP)?.r;
                      if (lP) return lP(AP, fP, sP, SP);
                      throw new Error("Material group has not completed its initial build")
                    };
                  SP = {
                    hK: JP,
                    dispatch: AP,
                    scenes: PP
                  }, (lP ??= new WeakMap).set(RP, SP)
                }
                let GP = SP.scenes.get(PP);
                GP || (GP = new WeakMap, SP.scenes.set(PP, GP));
                GP.set(AP, fP), SP.hK.has(PP) || SP.hK.set(PP, sP ?? fP);
                const wP = PP._groups.get(RP);
                wP && (wP.r = SP.dispatch);
                let IP = JP.installed.get(AP);
                IP || (IP = new Set, JP.installed.set(AP, IP));
                IP.add(RP), JP.installedMeshes.add(AP)
              })(PP, JP, RP, GP, DP.rebuildSingle, yP ? vP : DP.rebuildSingle), GP.material._csmGen = (GP.material._csmGen ?? 0) + 1;
              const hP = PP._groups.get(RP);
              hP && !yP && (hP.r = DP.rebuildSingle);
              PP._renderables.sort(fP), PP._renderableVersion++, PP._materialEpoch++
            }(PP, JP, RP, IP, jP, gP))).catch((AP => {
              throw pP(PP, JP, RP, IP, jP, gP) && (JP.error = AP instanceof Error ? AP : new Error("Runtime mesh build failed", {
                cause: AP
              })), AP
            })).finally((() => {
              zP(), JP.tail === HP && (JP.tail = null), GP?.get(RP) === HP && GP.delete(RP)
            })).finally((() => {
              JP.chains.get(IP) === ZP && JP.chains.delete(IP)
            }));
            return JP.chains.set(IP, ZP), wP.track(ZP)
          },
          all: () => Promise.all(JP.active).then((() => {})),
          track: PP => {
            const RP = PP.finally((() => JP.active.delete(RP)));
            return JP.active.add(RP), Promise.all(JP.active).then((() => {}))
          },
          base: (JP, RP) => {
            const AP = lP?.get(JP);
            return AP && AP.hK.set(PP, RP), AP?.dispatch ?? RP
          },
          get w() {
            return !!JP.tail
          },
          pendingDisposers: PP => JP.pendingDisposers.get(PP),
          holdPendingDisposers: (PP, RP) => sP(JP, PP, RP),
          releasePendingDisposers: (PP, RP) => SP(JP, PP, RP),
          reset: AP => {
            zP(PP, JP, AP), RP._pbrMeshGeomContexts?.delete(AP)
          },
          remove: AP => {
            JP.generations.set(AP, (JP.generations.get(AP) ?? 0) + 1), JP.chains.delete(AP), yP(PP, JP, AP), RP._pbrMeshGeomContexts?.delete(AP)
          },
          dropBase: JP => {
            const RP = lP?.get(JP);
            RP && (RP.hK.delete(PP), RP.scenes.delete(PP))
          },
          wait: async PP => {
            const RP = new Set;
            for (const AP of PP) {
              const PP = JP.chains.get(AP);
              PP && RP.add(PP)
            }
            await Promise.all(RP)
          },
          _e: function() {
            let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (JP.error) {
              const RP = JP.error;
              throw PP && (JP.error = null), RP
            }
          },
          _x: PP => {
            JP.error = PP instanceof Error ? PP : new Error("Runtime mesh build failed", {
              cause: PP
            })
          },
          _d: () => JP.Yy,
          exclusive: (PP, RP) => {
            const AP = [];
            JP.tail && AP.push(JP.tail);
            const fP = GP?.get(PP);
            fP && AP.push(fP);
            const sP = Promise.all(AP).then(RP),
              SP = sP.then((() => {}), (() => {}));
            return JP.tail = SP, (GP ??= new WeakMap).set(PP, SP), SP.then((() => {
              JP.tail === SP && (JP.tail = null), GP?.get(PP) === SP && GP.delete(PP)
            })), sP
          }
        };
      return PP._runtimeBuilds = wP, (PP._beforeRender ??= []).push((() => {
        wP._e()
      })), PP._disposables.push((() => {
        JP.Yy = !0, JP.active.clear();
        for (const RP of JP.installedMeshes) zP(PP, JP, RP);
        for (const JP of PP._groups.keys()) lP?.get(JP)?.hK.delete(PP);
        PP._runtimeBuilds = void 0, RP._pbrMeshGeomContexts = void 0
      })), wP
    }

    function yP(PP, JP, RP) {
      const AP = JP.installed.get(RP);
      if (AP) {
        for (const JP of AP) lP?.get(JP)?.scenes.get(PP)?.delete(RP);
        JP.installed.delete(RP), JP.installedMeshes.delete(RP)
      }
    }

    function zP(PP, JP, RP) {
      yP(PP, JP, RP)
    }

    function pP(PP, JP, RP, AP, fP, sP) {
      return !JP.Yy && JP.generations.get(AP) === sP && PP.meshes.includes(AP) && AP.material === fP && fP._buildGroup === RP
    }

    function xP(PP, JP, RP, fP) {
      const sP = PP._meshDisposables.get(RP);
      if (sP && sP !== fP) {
        PP._meshDisposables.delete(RP);
        for (const PP of sP) PP()
      }
      if (fP)
        if (PP.meshes.includes(RP)) PP._meshDisposables.set(RP, fP);
        else if (JP.Yy)
        for (const AP of fP) AP();
      else(0, AP.i)(PP.surface.engine, (() => {
        for (const PP of fP) PP()
      }));
      SP(JP, RP, fP)
    }

    function LP(PP, JP) {
      if (!JP.Yy) return;
      const RP = PP._disposables.splice(0);
      for (const AP of RP) AP()
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);