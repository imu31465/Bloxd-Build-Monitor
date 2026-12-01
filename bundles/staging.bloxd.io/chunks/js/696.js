export const id = 696;
export const ids = [696];
export const modules = {
  65609: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      A: () => Sr,
      B: () => Nr,
      C: () => Rr,
      X: () => yr
    });
    var pr = tr(54999),
      sr = (rr, Lr) => rr.order - Lr.order;

    function Kr(rr, Lr, tr) {
      rr.pendingDisposers.set(Lr, tr)
    }

    function Cr(rr, Lr, tr) {
      tr && rr.pendingDisposers.get(Lr) === tr && rr.pendingDisposers.delete(Lr)
    }
    var br = null,
      kr = null;

    function Sr(rr, Lr, tr, pr) {
      if (!Lr || tr.material !== Lr) return pr ?? Promise.resolve();
      const sr = Nr(rr, Lr._buildGroup, tr);
      return pr ? Promise.all([pr, sr]).then((() => {})) : sr
    }

    function Rr(rr, Lr, tr) {
      let pr = tr;
      for (const sr of Lr) {
        const Lr = Array.isArray(sr),
          tr = Lr ? sr[0] : sr;
        pr = Sr(rr, Lr ? sr[1] : tr.material, tr, pr)
      }
      return (pr ?? Promise.resolve()).catch((Lr => {
        rr._runtimeBuilds?._x(Lr)
      }))
    }

    function Nr(rr, Lr, pr) {
      if (rr._z || !rr.meshes.includes(pr)) return rr._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(rr, Lr, tr) {
          for (const [sr, Kr] of rr._groups)
            if (sr !== Lr) {
              const rr = Kr.indexOf(tr);
              rr >= 0 && Kr.splice(rr, 1)
            } let pr = rr._groups.get(Lr);
          pr || (pr = [], rr._groups.set(Lr, pr));
          pr.includes(tr) || pr.push(tr)
        }(rr, Lr, pr), "pbr" === Lr._materialFamily && (rr._built || rr._groups.get(Lr)?.r)) {
        const Lr = rr._runtimeBuilds ?? qr(rr),
          pr = tr.e(726).then((() => tr(66114))).then((Lr => {
            let {
              rebuildScenePbrPipelines: tr
            } = Lr;
            return rr._z ? void 0 : tr(rr, !0)
          })).catch((Lr => {
            rr._runtimeBuilds?._x(Lr)
          }));
        return Lr.track(pr)
      }
      return (rr._runtimeBuilds ?? qr(rr)).queue(Lr, pr).catch((() => {}))
    }

    function yr(rr, Lr, tr) {
      return rr._z ? Promise.resolve(void 0) : (rr._runtimeBuilds ?? qr(rr)).exclusive(Lr, tr)
    }

    function qr(rr) {
      const Lr = {
          oB: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        tr = rr,
        Sr = {
          queue: (tr, Rr) => {
            const Nr = (Lr.generations.get(Rr) ?? 0) + 1,
              yr = Rr.material;
            Lr.generations.set(Rr, Nr);
            const qr = Lr.chains.get(Rr),
              Br = [Lr.tail, br?.get(tr)].filter((rr => !!rr));
            let ar = () => {};
            const wr = new Promise((rr => {
              ar = rr
            }));
            Lr.tail = wr, (br ??= new WeakMap).set(tr, wr);
            const xr = (qr ? qr.catch((() => {})) : Promise.resolve()).then((() => Promise.all(Br))).then((() => async function(rr, Lr, tr, br, Sr, Rr) {
              if (!er(rr, Lr, tr, br, Sr, Rr)) return;
              const Nr = rr._meshDisposables.get(br);
              Nr && (rr._meshDisposables.delete(br), Kr(Lr, br, Nr));
              const yr = tr._rebuildSingle,
                qr = kr?.get(tr)?.mLr.get(rr) ?? rr._groups.get(tr)?.r,
                Br = !!rr._groups.get(tr)?.r,
                ar = rr._disposables.length,
                wr = rr,
                xr = wr._pbrGeomContext;
              let jr, gr;
              try {
                gr = await tr(rr, [br]), jr = wr._pbrGeomContext
              } catch (fr) {
                if (Zr(rr, Lr, br, Nr), vr(rr, Lr), !er(rr, Lr, tr, br, Sr, Rr)) return;
                throw fr
              } finally {
                tr._rebuildSingle = yr, "pbr" === tr._materialFamily && Br && (wr._pbrGeomContext = xr)
              }
              if (!er(rr, Lr, tr, br, Sr, Rr)) return Zr(rr, Lr, br, Nr), void vr(rr, Lr);
              for (let pr = rr._renderables.length - 1; pr >= 0; pr--) rr._renderables[pr].mesh === br && rr._renderables.splice(pr, 1);
              if (Nr) {
                for (const Lr of Nr) {
                  const tr = rr._disposables.indexOf(Lr);
                  tr >= 0 && rr._disposables.splice(tr, 1);
                  const pr = Lr.p;
                  if (pr) {
                    pr._disposed = !0;
                    const rr = pr._owner;
                    if (rr) {
                      const Lr = rr.indexOf(pr);
                      Lr >= 0 && rr.splice(Lr, 1), pr._owner = void 0, 0 === rr.length && pr._onOwnerEmpty?.()
                    } else pr._onOwnerEmpty?.();
                    pr._onOwnerEmpty && (pr._onOwnerEmpty = void 0)
                  }
                }(0, pr.f)(rr.surface.engine, (() => {
                  for (const rr of Nr) rr()
                }))
              }
              Cr(Lr, br, Nr), rr._renderables.push(...gr.renderables);
              const cr = rr._groups.get(tr);
              cr && (cr.o = [...(cr.o ?? []).filter((rr => rr.mesh !== br)), ...gr.renderables]);
              gr.updater && rr._uniformUpdaters.push(gr.updater);
              Br && function(rr, Lr) {
                const tr = new Set(rr._disposables.slice(0, Lr));
                for (let pr = rr._disposables.length - 1; pr >= Lr; pr--) tr.has(rr._disposables[pr]) && rr._disposables.splice(pr, 1)
              }(rr, ar);
              "pbr" === tr._materialFamily && Br && jr && (wr._pbrMeshGeomContexts ??= new WeakMap).set(br, jr);
              (function(rr, Lr, tr, pr, sr, Kr) {
                let Cr = kr?.get(tr);
                if (!Cr) {
                  const rr = new WeakMap,
                    Lr = new WeakMap,
                    pr = (pr, sr, Kr, Cr) => {
                      const br = rr.get(pr)?.get(sr);
                      if (br) return br(pr, sr, Kr, Cr);
                      const kr = Lr.get(pr) ?? pr._groups.get(tr)?.r;
                      if (kr) return kr(pr, sr, Kr, Cr);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Cr = {
                    mLr: Lr,
                    dispatch: pr,
                    scenes: rr
                  }, (kr ??= new WeakMap).set(tr, Cr)
                }
                let br = Cr.scenes.get(rr);
                br || (br = new WeakMap, Cr.scenes.set(rr, br));
                br.set(pr, sr), Cr.mLr.has(rr) || Cr.mLr.set(rr, Kr ?? sr);
                const Sr = rr._groups.get(tr);
                Sr && (Sr.r = Cr.dispatch);
                let Rr = Lr.installed.get(pr);
                Rr || (Rr = new Set, Lr.installed.set(pr, Rr));
                Rr.add(tr), Lr.installedMeshes.add(pr)
              })(rr, Lr, tr, br, gr.rebuildSingle, Br ? qr : gr.rebuildSingle), br.material._csmGen = (br.material._csmGen ?? 0) + 1;
              const lr = rr._groups.get(tr);
              lr && !Br && (lr.r = gr.rebuildSingle);
              rr._renderables.sort(sr), rr._renderableVersion++, rr._materialEpoch++
            }(rr, Lr, tr, Rr, yr, Nr))).catch((pr => {
              throw er(rr, Lr, tr, Rr, yr, Nr) && (Lr.error = pr instanceof Error ? pr : new Error("Runtime mesh build failed", {
                cause: pr
              })), pr
            })).finally((() => {
              ar(), Lr.tail === wr && (Lr.tail = null), br?.get(tr) === wr && br.delete(tr)
            })).finally((() => {
              Lr.chains.get(Rr) === xr && Lr.chains.delete(Rr)
            }));
            return Lr.chains.set(Rr, xr), Sr.track(xr)
          },
          all: () => Promise.all(Lr.active).then((() => {})),
          track: rr => {
            const tr = rr.finally((() => Lr.active.delete(tr)));
            return Lr.active.add(tr), Promise.all(Lr.active).then((() => {}))
          },
          base: (Lr, tr) => {
            const pr = kr?.get(Lr);
            return pr && pr.mLr.set(rr, tr), pr?.dispatch ?? tr
          },
          get w() {
            return !!Lr.tail
          },
          pendingDisposers: rr => Lr.pendingDisposers.get(rr),
          holdPendingDisposers: (rr, tr) => Kr(Lr, rr, tr),
          releasePendingDisposers: (rr, tr) => Cr(Lr, rr, tr),
          reset: pr => {
            ar(rr, Lr, pr), tr._pbrMeshGeomContexts?.delete(pr)
          },
          remove: pr => {
            Lr.generations.set(pr, (Lr.generations.get(pr) ?? 0) + 1), Lr.chains.delete(pr), Br(rr, Lr, pr), tr._pbrMeshGeomContexts?.delete(pr)
          },
          dropBase: Lr => {
            const tr = kr?.get(Lr);
            tr && (tr.mLr.delete(rr), tr.scenes.delete(rr))
          },
          wait: async rr => {
            const tr = new Set;
            for (const pr of rr) {
              const rr = Lr.chains.get(pr);
              rr && tr.add(rr)
            }
            await Promise.all(tr)
          },
          _e: function() {
            let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (Lr.error) {
              const tr = Lr.error;
              throw rr && (Lr.error = null), tr
            }
          },
          _x: rr => {
            Lr.error = rr instanceof Error ? rr : new Error("Runtime mesh build failed", {
              cause: rr
            })
          },
          _d: () => Lr.oB,
          exclusive: (rr, tr) => {
            const pr = [];
            Lr.tail && pr.push(Lr.tail);
            const sr = br?.get(rr);
            sr && pr.push(sr);
            const Kr = Promise.all(pr).then(tr),
              Cr = Kr.then((() => {}), (() => {}));
            return Lr.tail = Cr, (br ??= new WeakMap).set(rr, Cr), Cr.then((() => {
              Lr.tail === Cr && (Lr.tail = null), br?.get(rr) === Cr && br.delete(rr)
            })), Kr
          }
        };
      return rr._runtimeBuilds = Sr, (rr._beforeRender ??= []).push((() => {
        Sr._e()
      })), rr._disposables.push((() => {
        Lr.oB = !0, Lr.active.clear();
        for (const tr of Lr.installedMeshes) ar(rr, Lr, tr);
        for (const Lr of rr._groups.keys()) kr?.get(Lr)?.mLr.delete(rr);
        rr._runtimeBuilds = void 0, tr._pbrMeshGeomContexts = void 0
      })), Sr
    }

    function Br(rr, Lr, tr) {
      const pr = Lr.installed.get(tr);
      if (pr) {
        for (const Lr of pr) kr?.get(Lr)?.scenes.get(rr)?.delete(tr);
        Lr.installed.delete(tr), Lr.installedMeshes.delete(tr)
      }
    }

    function ar(rr, Lr, tr) {
      Br(rr, Lr, tr)
    }

    function er(rr, Lr, tr, pr, sr, Kr) {
      return !Lr.oB && Lr.generations.get(pr) === Kr && rr.meshes.includes(pr) && pr.material === sr && sr._buildGroup === tr
    }

    function Zr(rr, Lr, tr, sr) {
      const Kr = rr._meshDisposables.get(tr);
      if (Kr && Kr !== sr) {
        rr._meshDisposables.delete(tr);
        for (const rr of Kr) rr()
      }
      if (sr)
        if (rr.meshes.includes(tr)) rr._meshDisposables.set(tr, sr);
        else if (Lr.oB)
        for (const pr of sr) pr();
      else(0, pr.f)(rr.surface.engine, (() => {
        for (const rr of sr) rr()
      }));
      Cr(Lr, tr, sr)
    }

    function vr(rr, Lr) {
      if (!Lr.oB) return;
      const tr = rr._disposables.splice(0);
      for (const pr of tr) pr()
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);