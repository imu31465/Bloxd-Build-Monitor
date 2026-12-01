export const id = 686;
export const ids = [686];
export const modules = {
  65600: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      A: () => Sx,
      B: () => ox,
      C: () => Dx,
      X: () => ix
    });
    var rx = Ox(55085),
      Kx = (xx, Hx) => xx.order - Hx.order;

    function hx(xx, Hx, Ox) {
      xx.pendingDisposers.set(Hx, Ox)
    }

    function cx(xx, Hx, Ox) {
      Ox && xx.pendingDisposers.get(Hx) === Ox && xx.pendingDisposers.delete(Hx)
    }
    var Jx = null,
      tx = null;

    function Sx(xx, Hx, Ox, rx) {
      if (!Hx || Ox.material !== Hx) return rx ?? Promise.resolve();
      const Kx = ox(xx, Hx._buildGroup, Ox);
      return rx ? Promise.all([rx, Kx]).then((() => {})) : Kx
    }

    function Dx(xx, Hx, Ox) {
      let rx = Ox;
      for (const Kx of Hx) {
        const Hx = Array.isArray(Kx),
          Ox = Hx ? Kx[0] : Kx;
        rx = Sx(xx, Hx ? Kx[1] : Ox.material, Ox, rx)
      }
      return (rx ?? Promise.resolve()).catch((Hx => {
        xx._runtimeBuilds?._x(Hx)
      }))
    }

    function ox(xx, Hx, rx) {
      if (xx._z || !xx.meshes.includes(rx)) return xx._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(xx, Hx, Ox) {
          for (const [Kx, hx] of xx._groups)
            if (Kx !== Hx) {
              const xx = hx.indexOf(Ox);
              xx >= 0 && hx.splice(xx, 1)
            } let rx = xx._groups.get(Hx);
          rx || (rx = [], xx._groups.set(Hx, rx));
          rx.includes(Ox) || rx.push(Ox)
        }(xx, Hx, rx), "pbr" === Hx._materialFamily && (xx._built || xx._groups.get(Hx)?.r)) {
        const Hx = xx._runtimeBuilds ?? Xx(xx),
          rx = Ox.e(716).then((() => Ox(66117))).then((Hx => {
            let {
              rebuildScenePbrPipelines: Ox
            } = Hx;
            return xx._z ? void 0 : Ox(xx, !0)
          })).catch((Hx => {
            xx._runtimeBuilds?._x(Hx)
          }));
        return Hx.track(rx)
      }
      return (xx._runtimeBuilds ?? Xx(xx)).queue(Hx, rx).catch((() => {}))
    }

    function ix(xx, Hx, Ox) {
      return xx._z ? Promise.resolve(void 0) : (xx._runtimeBuilds ?? Xx(xx)).exclusive(Hx, Ox)
    }

    function Xx(xx) {
      const Hx = {
          wI: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        Ox = xx,
        Sx = {
          queue: (Ox, Dx) => {
            const ox = (Hx.generations.get(Dx) ?? 0) + 1,
              ix = Dx.material;
            Hx.generations.set(Dx, ox);
            const Xx = Hx.chains.get(Dx),
              Ix = [Hx.tail, Jx?.get(Ox)].filter((xx => !!xx));
            let jx = () => {};
            const Tx = new Promise((xx => {
              jx = xx
            }));
            Hx.tail = Tx, (Jx ??= new WeakMap).set(Ox, Tx);
            const ax = (Xx ? Xx.catch((() => {})) : Promise.resolve()).then((() => Promise.all(Ix))).then((() => async function(xx, Hx, Ox, Jx, Sx, Dx) {
              if (!Nx(xx, Hx, Ox, Jx, Sx, Dx)) return;
              const ox = xx._meshDisposables.get(Jx);
              ox && (xx._meshDisposables.delete(Jx), hx(Hx, Jx, ox));
              const ix = Ox._rebuildSingle,
                Xx = tx?.get(Ox)?.aHx.get(xx) ?? xx._groups.get(Ox)?.r,
                Ix = !!xx._groups.get(Ox)?.r,
                jx = xx._disposables.length,
                Tx = xx,
                ax = Tx._pbrGeomContext;
              let Px, zx;
              try {
                zx = await Ox(xx, [Jx]), Px = Tx._pbrGeomContext
              } catch (Fx) {
                if (Ax(xx, Hx, Jx, ox), fx(xx, Hx), !Nx(xx, Hx, Ox, Jx, Sx, Dx)) return;
                throw Fx
              } finally {
                Ox._rebuildSingle = ix, "pbr" === Ox._materialFamily && Ix && (Tx._pbrGeomContext = ax)
              }
              if (!Nx(xx, Hx, Ox, Jx, Sx, Dx)) return Ax(xx, Hx, Jx, ox), void fx(xx, Hx);
              for (let rx = xx._renderables.length - 1; rx >= 0; rx--) xx._renderables[rx].mesh === Jx && xx._renderables.splice(rx, 1);
              if (ox) {
                for (const Hx of ox) {
                  const Ox = xx._disposables.indexOf(Hx);
                  Ox >= 0 && xx._disposables.splice(Ox, 1);
                  const rx = Hx.p;
                  if (rx) {
                    rx._disposed = !0;
                    const xx = rx._owner;
                    if (xx) {
                      const Hx = xx.indexOf(rx);
                      Hx >= 0 && xx.splice(Hx, 1), rx._owner = void 0, 0 === xx.length && rx._onOwnerEmpty?.()
                    } else rx._onOwnerEmpty?.();
                    rx._onOwnerEmpty && (rx._onOwnerEmpty = void 0)
                  }
                }(0, rx.f)(xx.surface.engine, (() => {
                  for (const xx of ox) xx()
                }))
              }
              cx(Hx, Jx, ox), xx._renderables.push(...zx.renderables);
              const Wx = xx._groups.get(Ox);
              Wx && (Wx.o = [...(Wx.o ?? []).filter((xx => xx.mesh !== Jx)), ...zx.renderables]);
              zx.updater && xx._uniformUpdaters.push(zx.updater);
              Ix && function(xx, Hx) {
                const Ox = new Set(xx._disposables.slice(0, Hx));
                for (let rx = xx._disposables.length - 1; rx >= Hx; rx--) Ox.has(xx._disposables[rx]) && xx._disposables.splice(rx, 1)
              }(xx, jx);
              "pbr" === Ox._materialFamily && Ix && Px && (Tx._pbrMeshGeomContexts ??= new WeakMap).set(Jx, Px);
              (function(xx, Hx, Ox, rx, Kx, hx) {
                let cx = tx?.get(Ox);
                if (!cx) {
                  const xx = new WeakMap,
                    Hx = new WeakMap,
                    rx = (rx, Kx, hx, cx) => {
                      const Jx = xx.get(rx)?.get(Kx);
                      if (Jx) return Jx(rx, Kx, hx, cx);
                      const tx = Hx.get(rx) ?? rx._groups.get(Ox)?.r;
                      if (tx) return tx(rx, Kx, hx, cx);
                      throw new Error("Material group has not completed its initial build")
                    };
                  cx = {
                    aHx: Hx,
                    dispatch: rx,
                    scenes: xx
                  }, (tx ??= new WeakMap).set(Ox, cx)
                }
                let Jx = cx.scenes.get(xx);
                Jx || (Jx = new WeakMap, cx.scenes.set(xx, Jx));
                Jx.set(rx, Kx), cx.aHx.has(xx) || cx.aHx.set(xx, hx ?? Kx);
                const Sx = xx._groups.get(Ox);
                Sx && (Sx.r = cx.dispatch);
                let Dx = Hx.installed.get(rx);
                Dx || (Dx = new Set, Hx.installed.set(rx, Dx));
                Dx.add(Ox), Hx.installedMeshes.add(rx)
              })(xx, Hx, Ox, Jx, zx.rebuildSingle, Ix ? Xx : zx.rebuildSingle), Jx.material._csmGen = (Jx.material._csmGen ?? 0) + 1;
              const Yx = xx._groups.get(Ox);
              Yx && !Ix && (Yx.r = zx.rebuildSingle);
              xx._renderables.sort(Kx), xx._renderableVersion++, xx._materialEpoch++
            }(xx, Hx, Ox, Dx, ix, ox))).catch((rx => {
              throw Nx(xx, Hx, Ox, Dx, ix, ox) && (Hx.error = rx instanceof Error ? rx : new Error("Runtime mesh build failed", {
                cause: rx
              })), rx
            })).finally((() => {
              jx(), Hx.tail === Tx && (Hx.tail = null), Jx?.get(Ox) === Tx && Jx.delete(Ox)
            })).finally((() => {
              Hx.chains.get(Dx) === ax && Hx.chains.delete(Dx)
            }));
            return Hx.chains.set(Dx, ax), Sx.track(ax)
          },
          all: () => Promise.all(Hx.active).then((() => {})),
          track: xx => {
            const Ox = xx.finally((() => Hx.active.delete(Ox)));
            return Hx.active.add(Ox), Promise.all(Hx.active).then((() => {}))
          },
          base: (Hx, Ox) => {
            const rx = tx?.get(Hx);
            return rx && rx.aHx.set(xx, Ox), rx?.dispatch ?? Ox
          },
          get w() {
            return !!Hx.tail
          },
          pendingDisposers: xx => Hx.pendingDisposers.get(xx),
          holdPendingDisposers: (xx, Ox) => hx(Hx, xx, Ox),
          releasePendingDisposers: (xx, Ox) => cx(Hx, xx, Ox),
          reset: rx => {
            jx(xx, Hx, rx), Ox._pbrMeshGeomContexts?.delete(rx)
          },
          remove: rx => {
            Hx.generations.set(rx, (Hx.generations.get(rx) ?? 0) + 1), Hx.chains.delete(rx), Ix(xx, Hx, rx), Ox._pbrMeshGeomContexts?.delete(rx)
          },
          dropBase: Hx => {
            const Ox = tx?.get(Hx);
            Ox && (Ox.aHx.delete(xx), Ox.scenes.delete(xx))
          },
          wait: async xx => {
            const Ox = new Set;
            for (const rx of xx) {
              const xx = Hx.chains.get(rx);
              xx && Ox.add(xx)
            }
            await Promise.all(Ox)
          },
          _e: function() {
            let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (Hx.error) {
              const Ox = Hx.error;
              throw xx && (Hx.error = null), Ox
            }
          },
          _x: xx => {
            Hx.error = xx instanceof Error ? xx : new Error("Runtime mesh build failed", {
              cause: xx
            })
          },
          _d: () => Hx.wI,
          exclusive: (xx, Ox) => {
            const rx = [];
            Hx.tail && rx.push(Hx.tail);
            const Kx = Jx?.get(xx);
            Kx && rx.push(Kx);
            const hx = Promise.all(rx).then(Ox),
              cx = hx.then((() => {}), (() => {}));
            return Hx.tail = cx, (Jx ??= new WeakMap).set(xx, cx), cx.then((() => {
              Hx.tail === cx && (Hx.tail = null), Jx?.get(xx) === cx && Jx.delete(xx)
            })), hx
          }
        };
      return xx._runtimeBuilds = Sx, (xx._beforeRender ??= []).push((() => {
        Sx._e()
      })), xx._disposables.push((() => {
        Hx.wI = !0, Hx.active.clear();
        for (const Ox of Hx.installedMeshes) jx(xx, Hx, Ox);
        for (const Hx of xx._groups.keys()) tx?.get(Hx)?.aHx.delete(xx);
        xx._runtimeBuilds = void 0, Ox._pbrMeshGeomContexts = void 0
      })), Sx
    }

    function Ix(xx, Hx, Ox) {
      const rx = Hx.installed.get(Ox);
      if (rx) {
        for (const Hx of rx) tx?.get(Hx)?.scenes.get(xx)?.delete(Ox);
        Hx.installed.delete(Ox), Hx.installedMeshes.delete(Ox)
      }
    }

    function jx(xx, Hx, Ox) {
      Ix(xx, Hx, Ox)
    }

    function Nx(xx, Hx, Ox, rx, Kx, hx) {
      return !Hx.wI && Hx.generations.get(rx) === hx && xx.meshes.includes(rx) && rx.material === Kx && Kx._buildGroup === Ox
    }

    function Ax(xx, Hx, Ox, Kx) {
      const hx = xx._meshDisposables.get(Ox);
      if (hx && hx !== Kx) {
        xx._meshDisposables.delete(Ox);
        for (const xx of hx) xx()
      }
      if (Kx)
        if (xx.meshes.includes(Ox)) xx._meshDisposables.set(Ox, Kx);
        else if (Hx.wI)
        for (const rx of Kx) rx();
      else(0, rx.f)(xx.surface.engine, (() => {
        for (const xx of Kx) xx()
      }));
      cx(Hx, Ox, Kx)
    }

    function fx(xx, Hx) {
      if (!Hx.wI) return;
      const Ox = xx._disposables.splice(0);
      for (const rx of Ox) rx()
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);