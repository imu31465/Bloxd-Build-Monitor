export const id = 696;
export const ids = [696];
export const modules = {
  65836: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      A: () => zF,
      B: () => qF,
      C: () => CF,
      X: () => gF
    });
    var HF = pF(55133),
      oF = (FF, jF) => FF.order - jF.order;

    function vF(FF, jF, pF) {
      FF.pendingDisposers.set(jF, pF)
    }

    function WF(FF, jF, pF) {
      pF && FF.pendingDisposers.get(jF) === pF && FF.pendingDisposers.delete(jF)
    }
    var tF = null,
      KF = null;

    function zF(FF, jF, pF, HF) {
      if (!jF || pF.material !== jF) return HF ?? Promise.resolve();
      const oF = qF(FF, jF._buildGroup, pF);
      return HF ? Promise.all([HF, oF]).then((() => {})) : oF
    }

    function CF(FF, jF, pF) {
      let HF = pF;
      for (const oF of jF) {
        const jF = Array.isArray(oF),
          pF = jF ? oF[0] : oF;
        HF = zF(FF, jF ? oF[1] : pF.material, pF, HF)
      }
      return (HF ?? Promise.resolve()).catch((jF => {
        FF._runtimeBuilds?._x(jF)
      }))
    }

    function qF(FF, jF, HF) {
      if (FF._z || !FF.meshes.includes(HF)) return FF._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(FF, jF, pF) {
          for (const [oF, vF] of FF._groups)
            if (oF !== jF) {
              const FF = vF.indexOf(pF);
              FF >= 0 && vF.splice(FF, 1)
            } let HF = FF._groups.get(jF);
          HF || (HF = [], FF._groups.set(jF, HF));
          HF.includes(pF) || HF.push(pF)
        }(FF, jF, HF), "pbr" === jF._materialFamily && (FF._built || FF._groups.get(jF)?.r)) {
        const jF = FF._runtimeBuilds ?? iF(FF),
          HF = pF.e(726).then((() => pF(66340))).then((jF => {
            let {
              rebuildScenePbrPipelines: pF
            } = jF;
            return FF._z ? void 0 : pF(FF, !0)
          })).catch((jF => {
            FF._runtimeBuilds?._x(jF)
          }));
        return jF.track(HF)
      }
      return (FF._runtimeBuilds ?? iF(FF)).queue(jF, HF).catch((() => {}))
    }

    function gF(FF, jF, pF) {
      return FF._z ? Promise.resolve(void 0) : (FF._runtimeBuilds ?? iF(FF)).exclusive(jF, pF)
    }

    function iF(FF) {
      const jF = {
          xl: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        pF = FF,
        zF = {
          queue: (pF, CF) => {
            const qF = (jF.generations.get(CF) ?? 0) + 1,
              gF = CF.material;
            jF.generations.set(CF, qF);
            const iF = jF.chains.get(CF),
              lF = [jF.tail, tF?.get(pF)].filter((FF => !!FF));
            let sF = () => {};
            const RF = new Promise((FF => {
              sF = FF
            }));
            jF.tail = RF, (tF ??= new WeakMap).set(pF, RF);
            const DF = (iF ? iF.catch((() => {})) : Promise.resolve()).then((() => Promise.all(lF))).then((() => async function(FF, jF, pF, tF, zF, CF) {
              if (!ZF(FF, jF, pF, tF, zF, CF)) return;
              const qF = FF._meshDisposables.get(tF);
              qF && (FF._meshDisposables.delete(tF), vF(jF, tF, qF));
              const gF = pF._rebuildSingle,
                iF = KF?.get(pF)?.mjF.get(FF) ?? FF._groups.get(pF)?.r,
                lF = !!FF._groups.get(pF)?.r,
                sF = FF._disposables.length,
                RF = FF,
                DF = RF._pbrGeomContext;
              let hF, bF;
              try {
                bF = await pF(FF, [tF]), hF = RF._pbrGeomContext
              } catch (XF) {
                if (yF(FF, jF, tF, qF), JF(FF, jF), !ZF(FF, jF, pF, tF, zF, CF)) return;
                throw XF
              } finally {
                pF._rebuildSingle = gF, "pbr" === pF._materialFamily && lF && (RF._pbrGeomContext = DF)
              }
              if (!ZF(FF, jF, pF, tF, zF, CF)) return yF(FF, jF, tF, qF), void JF(FF, jF);
              for (let HF = FF._renderables.length - 1; HF >= 0; HF--) FF._renderables[HF].mesh === tF && FF._renderables.splice(HF, 1);
              if (qF) {
                for (const jF of qF) {
                  const pF = FF._disposables.indexOf(jF);
                  pF >= 0 && FF._disposables.splice(pF, 1);
                  const HF = jF.p;
                  if (HF) {
                    HF._disposed = !0;
                    const FF = HF._owner;
                    if (FF) {
                      const jF = FF.indexOf(HF);
                      jF >= 0 && FF.splice(jF, 1), HF._owner = void 0, 0 === FF.length && HF._onOwnerEmpty?.()
                    } else HF._onOwnerEmpty?.();
                    HF._onOwnerEmpty && (HF._onOwnerEmpty = void 0)
                  }
                }(0, HF.g)(FF.surface.engine, (() => {
                  for (const FF of qF) FF()
                }))
              }
              WF(jF, tF, qF), FF._renderables.push(...bF.renderables);
              const OF = FF._groups.get(pF);
              OF && (OF.o = [...(OF.o ?? []).filter((FF => FF.mesh !== tF)), ...bF.renderables]);
              bF.updater && FF._uniformUpdaters.push(bF.updater);
              lF && function(FF, jF) {
                const pF = new Set(FF._disposables.slice(0, jF));
                for (let HF = FF._disposables.length - 1; HF >= jF; HF--) pF.has(FF._disposables[HF]) && FF._disposables.splice(HF, 1)
              }(FF, sF);
              "pbr" === pF._materialFamily && lF && hF && (RF._pbrMeshGeomContexts ??= new WeakMap).set(tF, hF);
              (function(FF, jF, pF, HF, oF, vF) {
                let WF = KF?.get(pF);
                if (!WF) {
                  const FF = new WeakMap,
                    jF = new WeakMap,
                    HF = (HF, oF, vF, WF) => {
                      const tF = FF.get(HF)?.get(oF);
                      if (tF) return tF(HF, oF, vF, WF);
                      const KF = jF.get(HF) ?? HF._groups.get(pF)?.r;
                      if (KF) return KF(HF, oF, vF, WF);
                      throw new Error("Material group has not completed its initial build")
                    };
                  WF = {
                    mjF: jF,
                    dispatch: HF,
                    scenes: FF
                  }, (KF ??= new WeakMap).set(pF, WF)
                }
                let tF = WF.scenes.get(FF);
                tF || (tF = new WeakMap, WF.scenes.set(FF, tF));
                tF.set(HF, oF), WF.mjF.has(FF) || WF.mjF.set(FF, vF ?? oF);
                const zF = FF._groups.get(pF);
                zF && (zF.r = WF.dispatch);
                let CF = jF.installed.get(HF);
                CF || (CF = new Set, jF.installed.set(HF, CF));
                CF.add(pF), jF.installedMeshes.add(HF)
              })(FF, jF, pF, tF, bF.rebuildSingle, lF ? iF : bF.rebuildSingle), tF.material._csmGen = (tF.material._csmGen ?? 0) + 1;
              const YF = FF._groups.get(pF);
              YF && !lF && (YF.r = bF.rebuildSingle);
              FF._renderables.sort(oF), FF._renderableVersion++, FF._materialEpoch++
            }(FF, jF, pF, CF, gF, qF))).catch((HF => {
              throw ZF(FF, jF, pF, CF, gF, qF) && (jF.error = HF instanceof Error ? HF : new Error("Runtime mesh build failed", {
                cause: HF
              })), HF
            })).finally((() => {
              sF(), jF.tail === RF && (jF.tail = null), tF?.get(pF) === RF && tF.delete(pF)
            })).finally((() => {
              jF.chains.get(CF) === DF && jF.chains.delete(CF)
            }));
            return jF.chains.set(CF, DF), zF.track(DF)
          },
          all: () => Promise.all(jF.active).then((() => {})),
          track: FF => {
            const pF = FF.finally((() => jF.active.delete(pF)));
            return jF.active.add(pF), Promise.all(jF.active).then((() => {}))
          },
          base: (jF, pF) => {
            const HF = KF?.get(jF);
            return HF && HF.mjF.set(FF, pF), HF?.dispatch ?? pF
          },
          get w() {
            return !!jF.tail
          },
          pendingDisposers: FF => jF.pendingDisposers.get(FF),
          holdPendingDisposers: (FF, pF) => vF(jF, FF, pF),
          releasePendingDisposers: (FF, pF) => WF(jF, FF, pF),
          reset: HF => {
            sF(FF, jF, HF), pF._pbrMeshGeomContexts?.delete(HF)
          },
          remove: HF => {
            jF.generations.set(HF, (jF.generations.get(HF) ?? 0) + 1), jF.chains.delete(HF), lF(FF, jF, HF), pF._pbrMeshGeomContexts?.delete(HF)
          },
          dropBase: jF => {
            const pF = KF?.get(jF);
            pF && (pF.mjF.delete(FF), pF.scenes.delete(FF))
          },
          wait: async FF => {
            const pF = new Set;
            for (const HF of FF) {
              const FF = jF.chains.get(HF);
              FF && pF.add(FF)
            }
            await Promise.all(pF)
          },
          _e: function() {
            let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (jF.error) {
              const pF = jF.error;
              throw FF && (jF.error = null), pF
            }
          },
          _x: FF => {
            jF.error = FF instanceof Error ? FF : new Error("Runtime mesh build failed", {
              cause: FF
            })
          },
          _d: () => jF.xl,
          exclusive: (FF, pF) => {
            const HF = [];
            jF.tail && HF.push(jF.tail);
            const oF = tF?.get(FF);
            oF && HF.push(oF);
            const vF = Promise.all(HF).then(pF),
              WF = vF.then((() => {}), (() => {}));
            return jF.tail = WF, (tF ??= new WeakMap).set(FF, WF), WF.then((() => {
              jF.tail === WF && (jF.tail = null), tF?.get(FF) === WF && tF.delete(FF)
            })), vF
          }
        };
      return FF._runtimeBuilds = zF, (FF._beforeRender ??= []).push((() => {
        zF._e()
      })), FF._disposables.push((() => {
        jF.xl = !0, jF.active.clear();
        for (const pF of jF.installedMeshes) sF(FF, jF, pF);
        for (const jF of FF._groups.keys()) KF?.get(jF)?.mjF.delete(FF);
        FF._runtimeBuilds = void 0, pF._pbrMeshGeomContexts = void 0
      })), zF
    }

    function lF(FF, jF, pF) {
      const HF = jF.installed.get(pF);
      if (HF) {
        for (const jF of HF) KF?.get(jF)?.scenes.get(FF)?.delete(pF);
        jF.installed.delete(pF), jF.installedMeshes.delete(pF)
      }
    }

    function sF(FF, jF, pF) {
      lF(FF, jF, pF)
    }

    function ZF(FF, jF, pF, HF, oF, vF) {
      return !jF.xl && jF.generations.get(HF) === vF && FF.meshes.includes(HF) && HF.material === oF && oF._buildGroup === pF
    }

    function yF(FF, jF, pF, oF) {
      const vF = FF._meshDisposables.get(pF);
      if (vF && vF !== oF) {
        FF._meshDisposables.delete(pF);
        for (const FF of vF) FF()
      }
      if (oF)
        if (FF.meshes.includes(pF)) FF._meshDisposables.set(pF, oF);
        else if (jF.xl)
        for (const HF of oF) HF();
      else(0, HF.g)(FF.surface.engine, (() => {
        for (const FF of oF) FF()
      }));
      WF(jF, pF, oF)
    }

    function JF(FF, jF) {
      if (!jF.xl) return;
      const pF = FF._disposables.splice(0);
      for (const HF of pF) HF()
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);