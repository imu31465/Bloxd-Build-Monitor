export const id = 729;
export const ids = [729];
export const modules = {
  68676: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      A: () => FN,
      B: () => rN,
      C: () => fN,
      X: () => dN
    });
    var tN = eN(57972),
      ON = (NN, nN) => NN.order - nN.order;

    function VN(NN, nN, eN) {
      NN.pendingDisposers.set(nN, eN)
    }

    function uN(NN, nN, eN) {
      eN && NN.pendingDisposers.get(nN) === eN && NN.pendingDisposers.delete(nN)
    }
    var KN = null,
      HN = null;

    function FN(NN, nN, eN, tN) {
      if (!nN || eN.material !== nN) return tN ?? Promise.resolve();
      const ON = rN(NN, nN._buildGroup, eN);
      return tN ? Promise.all([tN, ON]).then((() => {})) : ON
    }

    function fN(NN, nN, eN) {
      let tN = eN;
      for (const ON of nN) {
        const nN = Array.isArray(ON),
          eN = nN ? ON[0] : ON;
        tN = FN(NN, nN ? ON[1] : eN.material, eN, tN)
      }
      return (tN ?? Promise.resolve()).catch((nN => {
        NN._runtimeBuilds?._x(nN)
      }))
    }

    function rN(NN, nN, tN) {
      if (NN._z || !NN.meshes.includes(tN)) return NN._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(NN, nN, eN) {
          for (const [ON, VN] of NN._groups)
            if (ON !== nN) {
              const NN = VN.indexOf(eN);
              NN >= 0 && VN.splice(NN, 1)
            } let tN = NN._groups.get(nN);
          tN || (tN = [], NN._groups.set(nN, tN));
          tN.includes(eN) || tN.push(eN)
        }(NN, nN, tN), "pbr" === nN._materialFamily && (NN._built || NN._groups.get(nN)?.r)) {
        const nN = NN._runtimeBuilds ?? LN(NN),
          tN = eN.e(759).then((() => eN(69181))).then((nN => {
            let {
              rebuildScenePbrPipelines: eN
            } = nN;
            return NN._z ? void 0 : eN(NN, !0)
          })).catch((nN => {
            NN._runtimeBuilds?._x(nN)
          }));
        return nN.track(tN)
      }
      return (NN._runtimeBuilds ?? LN(NN)).queue(nN, tN).catch((() => {}))
    }

    function dN(NN, nN, eN) {
      return NN._z ? Promise.resolve(void 0) : (NN._runtimeBuilds ?? LN(NN)).exclusive(nN, eN)
    }

    function LN(NN) {
      const nN = {
          SB: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        eN = NN,
        FN = {
          queue: (eN, fN) => {
            const rN = (nN.generations.get(fN) ?? 0) + 1,
              dN = fN.material;
            nN.generations.set(fN, rN);
            const LN = nN.chains.get(fN),
              BN = [nN.tail, KN?.get(eN)].filter((NN => !!NN));
            let jN = () => {};
            const XN = new Promise((NN => {
              jN = NN
            }));
            nN.tail = XN, (KN ??= new WeakMap).set(eN, XN);
            const YN = (LN ? LN.catch((() => {})) : Promise.resolve()).then((() => Promise.all(BN))).then((() => async function(NN, nN, eN, KN, FN, fN) {
              if (!TN(NN, nN, eN, KN, FN, fN)) return;
              const rN = NN._meshDisposables.get(KN);
              rN && (NN._meshDisposables.delete(KN), VN(nN, KN, rN));
              const dN = eN._rebuildSingle,
                LN = HN?.get(eN)?.PU.get(NN) ?? NN._groups.get(eN)?.r,
                BN = !!NN._groups.get(eN)?.r,
                jN = NN._disposables.length,
                XN = NN,
                YN = XN._pbrGeomContext;
              let gN, JN;
              try {
                JN = await eN(NN, [KN]), gN = XN._pbrGeomContext
              } catch (ZN) {
                if (hN(NN, nN, KN, rN), RN(NN, nN), !TN(NN, nN, eN, KN, FN, fN)) return;
                throw ZN
              } finally {
                eN._rebuildSingle = dN, "pbr" === eN._materialFamily && BN && (XN._pbrGeomContext = YN)
              }
              if (!TN(NN, nN, eN, KN, FN, fN)) return hN(NN, nN, KN, rN), void RN(NN, nN);
              for (let tN = NN._renderables.length - 1; tN >= 0; tN--) NN._renderables[tN].mesh === KN && NN._renderables.splice(tN, 1);
              if (rN) {
                for (const nN of rN) {
                  const eN = NN._disposables.indexOf(nN);
                  eN >= 0 && NN._disposables.splice(eN, 1);
                  const tN = nN.p;
                  if (tN) {
                    tN._disposed = !0;
                    const NN = tN._owner;
                    if (NN) {
                      const nN = NN.indexOf(tN);
                      nN >= 0 && NN.splice(nN, 1), tN._owner = void 0, 0 === NN.length && tN._onOwnerEmpty?.()
                    } else tN._onOwnerEmpty?.();
                    tN._onOwnerEmpty && (tN._onOwnerEmpty = void 0)
                  }
                }(0, tN.c)(NN.surface.engine, (() => {
                  for (const NN of rN) NN()
                }))
              }
              uN(nN, KN, rN), NN._renderables.push(...JN.renderables);
              const iN = NN._groups.get(eN);
              iN && (iN.o = [...(iN.o ?? []).filter((NN => NN.mesh !== KN)), ...JN.renderables]);
              JN.updater && NN._uniformUpdaters.push(JN.updater);
              BN && function(NN, nN) {
                const eN = new Set(NN._disposables.slice(0, nN));
                for (let tN = NN._disposables.length - 1; tN >= nN; tN--) eN.has(NN._disposables[tN]) && NN._disposables.splice(tN, 1)
              }(NN, jN);
              "pbr" === eN._materialFamily && BN && gN && (XN._pbrMeshGeomContexts ??= new WeakMap).set(KN, gN);
              (function(NN, nN, eN, tN, ON, VN) {
                let uN = HN?.get(eN);
                if (!uN) {
                  const NN = new WeakMap,
                    nN = new WeakMap,
                    tN = (tN, ON, VN, uN) => {
                      const KN = NN.get(tN)?.get(ON);
                      if (KN) return KN(tN, ON, VN, uN);
                      const HN = nN.get(tN) ?? tN._groups.get(eN)?.r;
                      if (HN) return HN(tN, ON, VN, uN);
                      throw new Error("Material group has not completed its initial build")
                    };
                  uN = {
                    PU: nN,
                    dispatch: tN,
                    scenes: NN
                  }, (HN ??= new WeakMap).set(eN, uN)
                }
                let KN = uN.scenes.get(NN);
                KN || (KN = new WeakMap, uN.scenes.set(NN, KN));
                KN.set(tN, ON), uN.PU.has(NN) || uN.PU.set(NN, VN ?? ON);
                const FN = NN._groups.get(eN);
                FN && (FN.r = uN.dispatch);
                let fN = nN.installed.get(tN);
                fN || (fN = new Set, nN.installed.set(tN, fN));
                fN.add(eN), nN.installedMeshes.add(tN)
              })(NN, nN, eN, KN, JN.rebuildSingle, BN ? LN : JN.rebuildSingle), KN.material._csmGen = (KN.material._csmGen ?? 0) + 1;
              const wN = NN._groups.get(eN);
              wN && !BN && (wN.r = JN.rebuildSingle);
              NN._renderables.sort(ON), NN._renderableVersion++, NN._materialEpoch++
            }(NN, nN, eN, fN, dN, rN))).catch((tN => {
              throw TN(NN, nN, eN, fN, dN, rN) && (nN.error = tN instanceof Error ? tN : new Error("Runtime mesh build failed", {
                cause: tN
              })), tN
            })).finally((() => {
              jN(), nN.tail === XN && (nN.tail = null), KN?.get(eN) === XN && KN.delete(eN)
            })).finally((() => {
              nN.chains.get(fN) === YN && nN.chains.delete(fN)
            }));
            return nN.chains.set(fN, YN), FN.track(YN)
          },
          all: () => Promise.all(nN.active).then((() => {})),
          track: NN => {
            const eN = NN.finally((() => nN.active.delete(eN)));
            return nN.active.add(eN), Promise.all(nN.active).then((() => {}))
          },
          base: (nN, eN) => {
            const tN = HN?.get(nN);
            return tN && tN.PU.set(NN, eN), tN?.dispatch ?? eN
          },
          get w() {
            return !!nN.tail
          },
          pendingDisposers: NN => nN.pendingDisposers.get(NN),
          holdPendingDisposers: (NN, eN) => VN(nN, NN, eN),
          releasePendingDisposers: (NN, eN) => uN(nN, NN, eN),
          reset: tN => {
            jN(NN, nN, tN), eN._pbrMeshGeomContexts?.delete(tN)
          },
          remove: tN => {
            nN.generations.set(tN, (nN.generations.get(tN) ?? 0) + 1), nN.chains.delete(tN), BN(NN, nN, tN), eN._pbrMeshGeomContexts?.delete(tN)
          },
          dropBase: nN => {
            const eN = HN?.get(nN);
            eN && (eN.PU.delete(NN), eN.scenes.delete(NN))
          },
          wait: async NN => {
            const eN = new Set;
            for (const tN of NN) {
              const NN = nN.chains.get(tN);
              NN && eN.add(NN)
            }
            await Promise.all(eN)
          },
          _e: function() {
            let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (nN.error) {
              const eN = nN.error;
              throw NN && (nN.error = null), eN
            }
          },
          _x: NN => {
            nN.error = NN instanceof Error ? NN : new Error("Runtime mesh build failed", {
              cause: NN
            })
          },
          _d: () => nN.SB,
          exclusive: (NN, eN) => {
            const tN = [];
            nN.tail && tN.push(nN.tail);
            const ON = KN?.get(NN);
            ON && tN.push(ON);
            const VN = Promise.all(tN).then(eN),
              uN = VN.then((() => {}), (() => {}));
            return nN.tail = uN, (KN ??= new WeakMap).set(NN, uN), uN.then((() => {
              nN.tail === uN && (nN.tail = null), KN?.get(NN) === uN && KN.delete(NN)
            })), VN
          }
        };
      return NN._runtimeBuilds = FN, (NN._beforeRender ??= []).push((() => {
        FN._e()
      })), NN._disposables.push((() => {
        nN.SB = !0, nN.active.clear();
        for (const eN of nN.installedMeshes) jN(NN, nN, eN);
        for (const nN of NN._groups.keys()) HN?.get(nN)?.PU.delete(NN);
        NN._runtimeBuilds = void 0, eN._pbrMeshGeomContexts = void 0
      })), FN
    }

    function BN(NN, nN, eN) {
      const tN = nN.installed.get(eN);
      if (tN) {
        for (const nN of tN) HN?.get(nN)?.scenes.get(NN)?.delete(eN);
        nN.installed.delete(eN), nN.installedMeshes.delete(eN)
      }
    }

    function jN(NN, nN, eN) {
      BN(NN, nN, eN)
    }

    function TN(NN, nN, eN, tN, ON, VN) {
      return !nN.SB && nN.generations.get(tN) === VN && NN.meshes.includes(tN) && tN.material === ON && ON._buildGroup === eN
    }

    function hN(NN, nN, eN, ON) {
      const VN = NN._meshDisposables.get(eN);
      if (VN && VN !== ON) {
        NN._meshDisposables.delete(eN);
        for (const NN of VN) NN()
      }
      if (ON)
        if (NN.meshes.includes(eN)) NN._meshDisposables.set(eN, ON);
        else if (nN.SB)
        for (const tN of ON) tN();
      else(0, tN.c)(NN.surface.engine, (() => {
        for (const NN of ON) NN()
      }));
      uN(nN, eN, ON)
    }

    function RN(NN, nN) {
      if (!nN.SB) return;
      const eN = NN._disposables.splice(0);
      for (const tN of eN) tN()
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);