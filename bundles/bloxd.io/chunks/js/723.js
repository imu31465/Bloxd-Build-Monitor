export const id = 723;
export const ids = [723];
export const modules = {
  68167: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      A: () => mb,
      B: () => Fb,
      C: () => Ab,
      X: () => wb
    });
    var Yb = Qb(57347),
      Vb = (bb, Lb) => bb.order - Lb.order;

    function Hb(bb, Lb, Qb) {
      bb.pendingDisposers.set(Lb, Qb)
    }

    function Sb(bb, Lb, Qb) {
      Qb && bb.pendingDisposers.get(Lb) === Qb && bb.pendingDisposers.delete(Lb)
    }
    var rb = null,
      fb = null;

    function mb(bb, Lb, Qb, Yb) {
      if (!Lb || Qb.material !== Lb) return Yb ?? Promise.resolve();
      const Vb = Fb(bb, Lb._buildGroup, Qb);
      return Yb ? Promise.all([Yb, Vb]).then((() => {})) : Vb
    }

    function Ab(bb, Lb, Qb) {
      let Yb = Qb;
      for (const Vb of Lb) {
        const Lb = Array.isArray(Vb),
          Qb = Lb ? Vb[0] : Vb;
        Yb = mb(bb, Lb ? Vb[1] : Qb.material, Qb, Yb)
      }
      return (Yb ?? Promise.resolve()).catch((Lb => {
        bb._runtimeBuilds?._x(Lb)
      }))
    }

    function Fb(bb, Lb, Yb) {
      if (bb._z || !bb.meshes.includes(Yb)) return bb._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(bb, Lb, Qb) {
          for (const [Vb, Hb] of bb._groups)
            if (Vb !== Lb) {
              const bb = Hb.indexOf(Qb);
              bb >= 0 && Hb.splice(bb, 1)
            } let Yb = bb._groups.get(Lb);
          Yb || (Yb = [], bb._groups.set(Lb, Yb));
          Yb.includes(Qb) || Yb.push(Qb)
        }(bb, Lb, Yb), "pbr" === Lb._materialFamily && (bb._built || bb._groups.get(Lb)?.r)) {
        const Lb = bb._runtimeBuilds ?? Xb(bb),
          Yb = Qb.e(753).then((() => Qb(68685))).then((Lb => {
            let {
              rebuildScenePbrPipelines: Qb
            } = Lb;
            return bb._z ? void 0 : Qb(bb, !0)
          })).catch((Lb => {
            bb._runtimeBuilds?._x(Lb)
          }));
        return Lb.track(Yb)
      }
      return (bb._runtimeBuilds ?? Xb(bb)).queue(Lb, Yb).catch((() => {}))
    }

    function wb(bb, Lb, Qb) {
      return bb._z ? Promise.resolve(void 0) : (bb._runtimeBuilds ?? Xb(bb)).exclusive(Lb, Qb)
    }

    function Xb(bb) {
      const Lb = {
          lG: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        Qb = bb,
        mb = {
          queue: (Qb, Ab) => {
            const Fb = (Lb.generations.get(Ab) ?? 0) + 1,
              wb = Ab.material;
            Lb.generations.set(Ab, Fb);
            const Xb = Lb.chains.get(Ab),
              Gb = [Lb.tail, rb?.get(Qb)].filter((bb => !!bb));
            let Tb = () => {};
            const lb = new Promise((bb => {
              Tb = bb
            }));
            Lb.tail = lb, (rb ??= new WeakMap).set(Qb, lb);
            const Nb = (Xb ? Xb.catch((() => {})) : Promise.resolve()).then((() => Promise.all(Gb))).then((() => async function(bb, Lb, Qb, rb, mb, Ab) {
              if (!kb(bb, Lb, Qb, rb, mb, Ab)) return;
              const Fb = bb._meshDisposables.get(rb);
              Fb && (bb._meshDisposables.delete(rb), Hb(Lb, rb, Fb));
              const wb = Qb._rebuildSingle,
                Xb = fb?.get(Qb)?.sZ.get(bb) ?? bb._groups.get(Qb)?.r,
                Gb = !!bb._groups.get(Qb)?.r,
                Tb = bb._disposables.length,
                lb = bb,
                Nb = lb._pbrGeomContext;
              let sb, xb;
              try {
                xb = await Qb(bb, [rb]), sb = lb._pbrGeomContext
              } catch (gb) {
                if (ib(bb, Lb, rb, Fb), ab(bb, Lb), !kb(bb, Lb, Qb, rb, mb, Ab)) return;
                throw gb
              } finally {
                Qb._rebuildSingle = wb, "pbr" === Qb._materialFamily && Gb && (lb._pbrGeomContext = Nb)
              }
              if (!kb(bb, Lb, Qb, rb, mb, Ab)) return ib(bb, Lb, rb, Fb), void ab(bb, Lb);
              for (let Yb = bb._renderables.length - 1; Yb >= 0; Yb--) bb._renderables[Yb].mesh === rb && bb._renderables.splice(Yb, 1);
              if (Fb) {
                for (const Lb of Fb) {
                  const Qb = bb._disposables.indexOf(Lb);
                  Qb >= 0 && bb._disposables.splice(Qb, 1);
                  const Yb = Lb.p;
                  if (Yb) {
                    Yb._disposed = !0;
                    const bb = Yb._owner;
                    if (bb) {
                      const Lb = bb.indexOf(Yb);
                      Lb >= 0 && bb.splice(Lb, 1), Yb._owner = void 0, 0 === bb.length && Yb._onOwnerEmpty?.()
                    } else Yb._onOwnerEmpty?.();
                    Yb._onOwnerEmpty && (Yb._onOwnerEmpty = void 0)
                  }
                }(0, Yb.f)(bb.surface.engine, (() => {
                  for (const bb of Fb) bb()
                }))
              }
              Sb(Lb, rb, Fb), bb._renderables.push(...xb.renderables);
              const zb = bb._groups.get(Qb);
              zb && (zb.o = [...(zb.o ?? []).filter((bb => bb.mesh !== rb)), ...xb.renderables]);
              xb.updater && bb._uniformUpdaters.push(xb.updater);
              Gb && function(bb, Lb) {
                const Qb = new Set(bb._disposables.slice(0, Lb));
                for (let Yb = bb._disposables.length - 1; Yb >= Lb; Yb--) Qb.has(bb._disposables[Yb]) && bb._disposables.splice(Yb, 1)
              }(bb, Tb);
              "pbr" === Qb._materialFamily && Gb && sb && (lb._pbrMeshGeomContexts ??= new WeakMap).set(rb, sb);
              (function(bb, Lb, Qb, Yb, Vb, Hb) {
                let Sb = fb?.get(Qb);
                if (!Sb) {
                  const bb = new WeakMap,
                    Lb = new WeakMap,
                    Yb = (Yb, Vb, Hb, Sb) => {
                      const rb = bb.get(Yb)?.get(Vb);
                      if (rb) return rb(Yb, Vb, Hb, Sb);
                      const fb = Lb.get(Yb) ?? Yb._groups.get(Qb)?.r;
                      if (fb) return fb(Yb, Vb, Hb, Sb);
                      throw new Error("Material group has not completed its initial build")
                    };
                  Sb = {
                    sZ: Lb,
                    dispatch: Yb,
                    scenes: bb
                  }, (fb ??= new WeakMap).set(Qb, Sb)
                }
                let rb = Sb.scenes.get(bb);
                rb || (rb = new WeakMap, Sb.scenes.set(bb, rb));
                rb.set(Yb, Vb), Sb.sZ.has(bb) || Sb.sZ.set(bb, Hb ?? Vb);
                const mb = bb._groups.get(Qb);
                mb && (mb.r = Sb.dispatch);
                let Ab = Lb.installed.get(Yb);
                Ab || (Ab = new Set, Lb.installed.set(Yb, Ab));
                Ab.add(Qb), Lb.installedMeshes.add(Yb)
              })(bb, Lb, Qb, rb, xb.rebuildSingle, Gb ? Xb : xb.rebuildSingle), rb.material._csmGen = (rb.material._csmGen ?? 0) + 1;
              const Pb = bb._groups.get(Qb);
              Pb && !Gb && (Pb.r = xb.rebuildSingle);
              bb._renderables.sort(Vb), bb._renderableVersion++, bb._materialEpoch++
            }(bb, Lb, Qb, Ab, wb, Fb))).catch((Yb => {
              throw kb(bb, Lb, Qb, Ab, wb, Fb) && (Lb.error = Yb instanceof Error ? Yb : new Error("Runtime mesh build failed", {
                cause: Yb
              })), Yb
            })).finally((() => {
              Tb(), Lb.tail === lb && (Lb.tail = null), rb?.get(Qb) === lb && rb.delete(Qb)
            })).finally((() => {
              Lb.chains.get(Ab) === Nb && Lb.chains.delete(Ab)
            }));
            return Lb.chains.set(Ab, Nb), mb.track(Nb)
          },
          all: () => Promise.all(Lb.active).then((() => {})),
          track: bb => {
            const Qb = bb.finally((() => Lb.active.delete(Qb)));
            return Lb.active.add(Qb), Promise.all(Lb.active).then((() => {}))
          },
          base: (Lb, Qb) => {
            const Yb = fb?.get(Lb);
            return Yb && Yb.sZ.set(bb, Qb), Yb?.dispatch ?? Qb
          },
          get w() {
            return !!Lb.tail
          },
          pendingDisposers: bb => Lb.pendingDisposers.get(bb),
          holdPendingDisposers: (bb, Qb) => Hb(Lb, bb, Qb),
          releasePendingDisposers: (bb, Qb) => Sb(Lb, bb, Qb),
          reset: Yb => {
            Tb(bb, Lb, Yb), Qb._pbrMeshGeomContexts?.delete(Yb)
          },
          remove: Yb => {
            Lb.generations.set(Yb, (Lb.generations.get(Yb) ?? 0) + 1), Lb.chains.delete(Yb), Gb(bb, Lb, Yb), Qb._pbrMeshGeomContexts?.delete(Yb)
          },
          dropBase: Lb => {
            const Qb = fb?.get(Lb);
            Qb && (Qb.sZ.delete(bb), Qb.scenes.delete(bb))
          },
          wait: async bb => {
            const Qb = new Set;
            for (const Yb of bb) {
              const bb = Lb.chains.get(Yb);
              bb && Qb.add(bb)
            }
            await Promise.all(Qb)
          },
          _e: function() {
            let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (Lb.error) {
              const Qb = Lb.error;
              throw bb && (Lb.error = null), Qb
            }
          },
          _x: bb => {
            Lb.error = bb instanceof Error ? bb : new Error("Runtime mesh build failed", {
              cause: bb
            })
          },
          _d: () => Lb.lG,
          exclusive: (bb, Qb) => {
            const Yb = [];
            Lb.tail && Yb.push(Lb.tail);
            const Vb = rb?.get(bb);
            Vb && Yb.push(Vb);
            const Hb = Promise.all(Yb).then(Qb),
              Sb = Hb.then((() => {}), (() => {}));
            return Lb.tail = Sb, (rb ??= new WeakMap).set(bb, Sb), Sb.then((() => {
              Lb.tail === Sb && (Lb.tail = null), rb?.get(bb) === Sb && rb.delete(bb)
            })), Hb
          }
        };
      return bb._runtimeBuilds = mb, (bb._beforeRender ??= []).push((() => {
        mb._e()
      })), bb._disposables.push((() => {
        Lb.lG = !0, Lb.active.clear();
        for (const Qb of Lb.installedMeshes) Tb(bb, Lb, Qb);
        for (const Lb of bb._groups.keys()) fb?.get(Lb)?.sZ.delete(bb);
        bb._runtimeBuilds = void 0, Qb._pbrMeshGeomContexts = void 0
      })), mb
    }

    function Gb(bb, Lb, Qb) {
      const Yb = Lb.installed.get(Qb);
      if (Yb) {
        for (const Lb of Yb) fb?.get(Lb)?.scenes.get(bb)?.delete(Qb);
        Lb.installed.delete(Qb), Lb.installedMeshes.delete(Qb)
      }
    }

    function Tb(bb, Lb, Qb) {
      Gb(bb, Lb, Qb)
    }

    function kb(bb, Lb, Qb, Yb, Vb, Hb) {
      return !Lb.lG && Lb.generations.get(Yb) === Hb && bb.meshes.includes(Yb) && Yb.material === Vb && Vb._buildGroup === Qb
    }

    function ib(bb, Lb, Qb, Vb) {
      const Hb = bb._meshDisposables.get(Qb);
      if (Hb && Hb !== Vb) {
        bb._meshDisposables.delete(Qb);
        for (const bb of Hb) bb()
      }
      if (Vb)
        if (bb.meshes.includes(Qb)) bb._meshDisposables.set(Qb, Vb);
        else if (Lb.lG)
        for (const Yb of Vb) Yb();
      else(0, Yb.f)(bb.surface.engine, (() => {
        for (const bb of Vb) bb()
      }));
      Sb(Lb, Qb, Vb)
    }

    function ab(bb, Lb) {
      if (!Lb.lG) return;
      const Qb = bb._disposables.splice(0);
      for (const Yb of Qb) Yb()
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);