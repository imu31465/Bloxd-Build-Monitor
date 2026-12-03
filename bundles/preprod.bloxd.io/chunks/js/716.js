export const id = 716;
export const ids = [716];
export const modules = {
  67209: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      A: () => OI,
      B: () => AI,
      C: () => lI,
      X: () => cI
    });
    var WI = sI(56615),
      QI = (II, RI) => II.order - RI.order;

    function TI(II, RI, sI) {
      II.pendingDisposers.set(RI, sI)
    }

    function eI(II, RI, sI) {
      sI && II.pendingDisposers.get(RI) === sI && II.pendingDisposers.delete(RI)
    }
    var gI = null,
      MI = null;

    function OI(II, RI, sI, WI) {
      if (!RI || sI.material !== RI) return WI ?? Promise.resolve();
      const QI = AI(II, RI._buildGroup, sI);
      return WI ? Promise.all([WI, QI]).then((() => {})) : QI
    }

    function lI(II, RI, sI) {
      let WI = sI;
      for (const QI of RI) {
        const RI = Array.isArray(QI),
          sI = RI ? QI[0] : QI;
        WI = OI(II, RI ? QI[1] : sI.material, sI, WI)
      }
      return (WI ?? Promise.resolve()).catch((RI => {
        II._runtimeBuilds?._x(RI)
      }))
    }

    function AI(II, RI, WI) {
      if (II._z || !II.meshes.includes(WI)) return II._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(II, RI, sI) {
          for (const [QI, TI] of II._groups)
            if (QI !== RI) {
              const II = TI.indexOf(sI);
              II >= 0 && TI.splice(II, 1)
            } let WI = II._groups.get(RI);
          WI || (WI = [], II._groups.set(RI, WI));
          WI.includes(sI) || WI.push(sI)
        }(II, RI, WI), "pbr" === RI._materialFamily && (II._built || II._groups.get(RI)?.r)) {
        const RI = II._runtimeBuilds ?? zI(II),
          WI = sI.e(746).then((() => sI(67765))).then((RI => {
            let {
              rebuildScenePbrPipelines: sI
            } = RI;
            return II._z ? void 0 : sI(II, !0)
          })).catch((RI => {
            II._runtimeBuilds?._x(RI)
          }));
        return RI.track(WI)
      }
      return (II._runtimeBuilds ?? zI(II)).queue(RI, WI).catch((() => {}))
    }

    function cI(II, RI, sI) {
      return II._z ? Promise.resolve(void 0) : (II._runtimeBuilds ?? zI(II)).exclusive(RI, sI)
    }

    function zI(II) {
      const RI = {
          pJ: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        sI = II,
        OI = {
          queue: (sI, lI) => {
            const AI = (RI.generations.get(lI) ?? 0) + 1,
              cI = lI.material;
            RI.generations.set(lI, AI);
            const zI = RI.chains.get(lI),
              JI = [RI.tail, gI?.get(sI)].filter((II => !!II));
            let qI = () => {};
            const kI = new Promise((II => {
              qI = II
            }));
            RI.tail = kI, (gI ??= new WeakMap).set(sI, kI);
            const bI = (zI ? zI.catch((() => {})) : Promise.resolve()).then((() => Promise.all(JI))).then((() => async function(II, RI, sI, gI, OI, lI) {
              if (!XI(II, RI, sI, gI, OI, lI)) return;
              const AI = II._meshDisposables.get(gI);
              AI && (II._meshDisposables.delete(gI), TI(RI, gI, AI));
              const cI = sI._rebuildSingle,
                zI = MI?.get(sI)?.ksI.get(II) ?? II._groups.get(sI)?.r,
                JI = !!II._groups.get(sI)?.r,
                qI = II._disposables.length,
                kI = II,
                bI = kI._pbrGeomContext;
              let xI, SI;
              try {
                SI = await sI(II, [gI]), xI = kI._pbrGeomContext
              } catch (vI) {
                if (wI(II, RI, gI, AI), EI(II, RI), !XI(II, RI, sI, gI, OI, lI)) return;
                throw vI
              } finally {
                sI._rebuildSingle = cI, "pbr" === sI._materialFamily && JI && (kI._pbrGeomContext = bI)
              }
              if (!XI(II, RI, sI, gI, OI, lI)) return wI(II, RI, gI, AI), void EI(II, RI);
              for (let WI = II._renderables.length - 1; WI >= 0; WI--) II._renderables[WI].mesh === gI && II._renderables.splice(WI, 1);
              if (AI) {
                for (const RI of AI) {
                  const sI = II._disposables.indexOf(RI);
                  sI >= 0 && II._disposables.splice(sI, 1);
                  const WI = RI.p;
                  if (WI) {
                    WI._disposed = !0;
                    const II = WI._owner;
                    if (II) {
                      const RI = II.indexOf(WI);
                      RI >= 0 && II.splice(RI, 1), WI._owner = void 0, 0 === II.length && WI._onOwnerEmpty?.()
                    } else WI._onOwnerEmpty?.();
                    WI._onOwnerEmpty && (WI._onOwnerEmpty = void 0)
                  }
                }(0, WI.h)(II.surface.engine, (() => {
                  for (const II of AI) II()
                }))
              }
              eI(RI, gI, AI), II._renderables.push(...SI.renderables);
              const HI = II._groups.get(sI);
              HI && (HI.o = [...(HI.o ?? []).filter((II => II.mesh !== gI)), ...SI.renderables]);
              SI.updater && II._uniformUpdaters.push(SI.updater);
              JI && function(II, RI) {
                const sI = new Set(II._disposables.slice(0, RI));
                for (let WI = II._disposables.length - 1; WI >= RI; WI--) sI.has(II._disposables[WI]) && II._disposables.splice(WI, 1)
              }(II, qI);
              "pbr" === sI._materialFamily && JI && xI && (kI._pbrMeshGeomContexts ??= new WeakMap).set(gI, xI);
              (function(II, RI, sI, WI, QI, TI) {
                let eI = MI?.get(sI);
                if (!eI) {
                  const II = new WeakMap,
                    RI = new WeakMap,
                    WI = (WI, QI, TI, eI) => {
                      const gI = II.get(WI)?.get(QI);
                      if (gI) return gI(WI, QI, TI, eI);
                      const MI = RI.get(WI) ?? WI._groups.get(sI)?.r;
                      if (MI) return MI(WI, QI, TI, eI);
                      throw new Error("Material group has not completed its initial build")
                    };
                  eI = {
                    ksI: RI,
                    dispatch: WI,
                    scenes: II
                  }, (MI ??= new WeakMap).set(sI, eI)
                }
                let gI = eI.scenes.get(II);
                gI || (gI = new WeakMap, eI.scenes.set(II, gI));
                gI.set(WI, QI), eI.ksI.has(II) || eI.ksI.set(II, TI ?? QI);
                const OI = II._groups.get(sI);
                OI && (OI.r = eI.dispatch);
                let lI = RI.installed.get(WI);
                lI || (lI = new Set, RI.installed.set(WI, lI));
                lI.add(sI), RI.installedMeshes.add(WI)
              })(II, RI, sI, gI, SI.rebuildSingle, JI ? zI : SI.rebuildSingle), gI.material._csmGen = (gI.material._csmGen ?? 0) + 1;
              const pI = II._groups.get(sI);
              pI && !JI && (pI.r = SI.rebuildSingle);
              II._renderables.sort(QI), II._renderableVersion++, II._materialEpoch++
            }(II, RI, sI, lI, cI, AI))).catch((WI => {
              throw XI(II, RI, sI, lI, cI, AI) && (RI.error = WI instanceof Error ? WI : new Error("Runtime mesh build failed", {
                cause: WI
              })), WI
            })).finally((() => {
              qI(), RI.tail === kI && (RI.tail = null), gI?.get(sI) === kI && gI.delete(sI)
            })).finally((() => {
              RI.chains.get(lI) === bI && RI.chains.delete(lI)
            }));
            return RI.chains.set(lI, bI), OI.track(bI)
          },
          all: () => Promise.all(RI.active).then((() => {})),
          track: II => {
            const sI = II.finally((() => RI.active.delete(sI)));
            return RI.active.add(sI), Promise.all(RI.active).then((() => {}))
          },
          base: (RI, sI) => {
            const WI = MI?.get(RI);
            return WI && WI.ksI.set(II, sI), WI?.dispatch ?? sI
          },
          get w() {
            return !!RI.tail
          },
          pendingDisposers: II => RI.pendingDisposers.get(II),
          holdPendingDisposers: (II, sI) => TI(RI, II, sI),
          releasePendingDisposers: (II, sI) => eI(RI, II, sI),
          reset: WI => {
            qI(II, RI, WI), sI._pbrMeshGeomContexts?.delete(WI)
          },
          remove: WI => {
            RI.generations.set(WI, (RI.generations.get(WI) ?? 0) + 1), RI.chains.delete(WI), JI(II, RI, WI), sI._pbrMeshGeomContexts?.delete(WI)
          },
          dropBase: RI => {
            const sI = MI?.get(RI);
            sI && (sI.ksI.delete(II), sI.scenes.delete(II))
          },
          wait: async II => {
            const sI = new Set;
            for (const WI of II) {
              const II = RI.chains.get(WI);
              II && sI.add(II)
            }
            await Promise.all(sI)
          },
          _e: function() {
            let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (RI.error) {
              const sI = RI.error;
              throw II && (RI.error = null), sI
            }
          },
          _x: II => {
            RI.error = II instanceof Error ? II : new Error("Runtime mesh build failed", {
              cause: II
            })
          },
          _d: () => RI.pJ,
          exclusive: (II, sI) => {
            const WI = [];
            RI.tail && WI.push(RI.tail);
            const QI = gI?.get(II);
            QI && WI.push(QI);
            const TI = Promise.all(WI).then(sI),
              eI = TI.then((() => {}), (() => {}));
            return RI.tail = eI, (gI ??= new WeakMap).set(II, eI), eI.then((() => {
              RI.tail === eI && (RI.tail = null), gI?.get(II) === eI && gI.delete(II)
            })), TI
          }
        };
      return II._runtimeBuilds = OI, (II._beforeRender ??= []).push((() => {
        OI._e()
      })), II._disposables.push((() => {
        RI.pJ = !0, RI.active.clear();
        for (const sI of RI.installedMeshes) qI(II, RI, sI);
        for (const RI of II._groups.keys()) MI?.get(RI)?.ksI.delete(II);
        II._runtimeBuilds = void 0, sI._pbrMeshGeomContexts = void 0
      })), OI
    }

    function JI(II, RI, sI) {
      const WI = RI.installed.get(sI);
      if (WI) {
        for (const RI of WI) MI?.get(RI)?.scenes.get(II)?.delete(sI);
        RI.installed.delete(sI), RI.installedMeshes.delete(sI)
      }
    }

    function qI(II, RI, sI) {
      JI(II, RI, sI)
    }

    function XI(II, RI, sI, WI, QI, TI) {
      return !RI.pJ && RI.generations.get(WI) === TI && II.meshes.includes(WI) && WI.material === QI && QI._buildGroup === sI
    }

    function wI(II, RI, sI, QI) {
      const TI = II._meshDisposables.get(sI);
      if (TI && TI !== QI) {
        II._meshDisposables.delete(sI);
        for (const II of TI) II()
      }
      if (QI)
        if (II.meshes.includes(sI)) II._meshDisposables.set(sI, QI);
        else if (RI.pJ)
        for (const WI of QI) WI();
      else(0, WI.h)(II.surface.engine, (() => {
        for (const II of QI) II()
      }));
      eI(RI, sI, QI)
    }

    function EI(II, RI) {
      if (!RI.pJ) return;
      const sI = II._disposables.splice(0);
      for (const WI of sI) WI()
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);