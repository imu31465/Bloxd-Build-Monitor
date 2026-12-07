export const id = 723;
export const ids = [723];
export const modules = {
  67730: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      A: () => zx,
      B: () => sx,
      C: () => kx,
      X: () => ax
    });
    var Zx = gx(57146),
      Px = (xx, px) => xx.order - px.order;

    function Ux(xx, px, gx) {
      xx.pendingDisposers.set(px, gx)
    }

    function bx(xx, px, gx) {
      gx && xx.pendingDisposers.get(px) === gx && xx.pendingDisposers.delete(px)
    }
    var Fx = null,
      fx = null;

    function zx(xx, px, gx, Zx) {
      if (!px || gx.material !== px) return Zx ?? Promise.resolve();
      const Px = sx(xx, px._buildGroup, gx);
      return Zx ? Promise.all([Zx, Px]).then((() => {})) : Px
    }

    function kx(xx, px, gx) {
      let Zx = gx;
      for (const Px of px) {
        const px = Array.isArray(Px),
          gx = px ? Px[0] : Px;
        Zx = zx(xx, px ? Px[1] : gx.material, gx, Zx)
      }
      return (Zx ?? Promise.resolve()).catch((px => {
        xx._runtimeBuilds?._x(px)
      }))
    }

    function sx(xx, px, Zx) {
      if (xx._z || !xx.meshes.includes(Zx)) return xx._runtimeBuilds?.all().catch((() => {})) ?? Promise.resolve();
      if (function(xx, px, gx) {
          for (const [Px, Ux] of xx._groups)
            if (Px !== px) {
              const xx = Ux.indexOf(gx);
              xx >= 0 && Ux.splice(xx, 1)
            } let Zx = xx._groups.get(px);
          Zx || (Zx = [], xx._groups.set(px, Zx));
          Zx.includes(gx) || Zx.push(gx)
        }(xx, px, Zx), "pbr" === px._materialFamily && (xx._built || xx._groups.get(px)?.r)) {
        const px = xx._runtimeBuilds ?? wx(xx),
          Zx = gx.e(753).then((() => gx(68253))).then((px => {
            let {
              rebuildScenePbrPipelines: gx
            } = px;
            return xx._z ? void 0 : gx(xx, !0)
          })).catch((px => {
            xx._runtimeBuilds?._x(px)
          }));
        return px.track(Zx)
      }
      return (xx._runtimeBuilds ?? wx(xx)).queue(px, Zx).catch((() => {}))
    }

    function ax(xx, px, gx) {
      return xx._z ? Promise.resolve(void 0) : (xx._runtimeBuilds ?? wx(xx)).exclusive(px, gx)
    }

    function wx(xx) {
      const px = {
          DN: !1,
          error: null,
          active: new Set,
          chains: new WeakMap,
          generations: new WeakMap,
          installed: new WeakMap,
          installedMeshes: new Set,
          pendingDisposers: new WeakMap,
          tail: null
        },
        gx = xx,
        zx = {
          queue: (gx, kx) => {
            const sx = (px.generations.get(kx) ?? 0) + 1,
              ax = kx.material;
            px.generations.set(kx, sx);
            const wx = px.chains.get(kx),
              Nx = [px.tail, Fx?.get(gx)].filter((xx => !!xx));
            let lx = () => {};
            const dx = new Promise((xx => {
              lx = xx
            }));
            px.tail = dx, (Fx ??= new WeakMap).set(gx, dx);
            const Yx = (wx ? wx.catch((() => {})) : Promise.resolve()).then((() => Promise.all(Nx))).then((() => async function(xx, px, gx, Fx, zx, kx) {
              if (!Ix(xx, px, gx, Fx, zx, kx)) return;
              const sx = xx._meshDisposables.get(Fx);
              sx && (xx._meshDisposables.delete(Fx), Ux(px, Fx, sx));
              const ax = gx._rebuildSingle,
                wx = fx?.get(gx)?.UW.get(xx) ?? xx._groups.get(gx)?.r,
                Nx = !!xx._groups.get(gx)?.r,
                lx = xx._disposables.length,
                dx = xx,
                Yx = dx._pbrGeomContext;
              let qx, hx;
              try {
                hx = await gx(xx, [Fx]), qx = dx._pbrGeomContext
              } catch (Lx) {
                if (cx(xx, px, Fx, sx), vx(xx, px), !Ix(xx, px, gx, Fx, zx, kx)) return;
                throw Lx
              } finally {
                gx._rebuildSingle = ax, "pbr" === gx._materialFamily && Nx && (dx._pbrGeomContext = Yx)
              }
              if (!Ix(xx, px, gx, Fx, zx, kx)) return cx(xx, px, Fx, sx), void vx(xx, px);
              for (let Zx = xx._renderables.length - 1; Zx >= 0; Zx--) xx._renderables[Zx].mesh === Fx && xx._renderables.splice(Zx, 1);
              if (sx) {
                for (const px of sx) {
                  const gx = xx._disposables.indexOf(px);
                  gx >= 0 && xx._disposables.splice(gx, 1);
                  const Zx = px.p;
                  if (Zx) {
                    Zx._disposed = !0;
                    const xx = Zx._owner;
                    if (xx) {
                      const px = xx.indexOf(Zx);
                      px >= 0 && xx.splice(px, 1), Zx._owner = void 0, 0 === xx.length && Zx._onOwnerEmpty?.()
                    } else Zx._onOwnerEmpty?.();
                    Zx._onOwnerEmpty && (Zx._onOwnerEmpty = void 0)
                  }
                }(0, Zx.f)(xx.surface.engine, (() => {
                  for (const xx of sx) xx()
                }))
              }
              bx(px, Fx, sx), xx._renderables.push(...hx.renderables);
              const nx = xx._groups.get(gx);
              nx && (nx.o = [...(nx.o ?? []).filter((xx => xx.mesh !== Fx)), ...hx.renderables]);
              hx.updater && xx._uniformUpdaters.push(hx.updater);
              Nx && function(xx, px) {
                const gx = new Set(xx._disposables.slice(0, px));
                for (let Zx = xx._disposables.length - 1; Zx >= px; Zx--) gx.has(xx._disposables[Zx]) && xx._disposables.splice(Zx, 1)
              }(xx, lx);
              "pbr" === gx._materialFamily && Nx && qx && (dx._pbrMeshGeomContexts ??= new WeakMap).set(Fx, qx);
              (function(xx, px, gx, Zx, Px, Ux) {
                let bx = fx?.get(gx);
                if (!bx) {
                  const xx = new WeakMap,
                    px = new WeakMap,
                    Zx = (Zx, Px, Ux, bx) => {
                      const Fx = xx.get(Zx)?.get(Px);
                      if (Fx) return Fx(Zx, Px, Ux, bx);
                      const fx = px.get(Zx) ?? Zx._groups.get(gx)?.r;
                      if (fx) return fx(Zx, Px, Ux, bx);
                      throw new Error("Material group has not completed its initial build")
                    };
                  bx = {
                    UW: px,
                    dispatch: Zx,
                    scenes: xx
                  }, (fx ??= new WeakMap).set(gx, bx)
                }
                let Fx = bx.scenes.get(xx);
                Fx || (Fx = new WeakMap, bx.scenes.set(xx, Fx));
                Fx.set(Zx, Px), bx.UW.has(xx) || bx.UW.set(xx, Ux ?? Px);
                const zx = xx._groups.get(gx);
                zx && (zx.r = bx.dispatch);
                let kx = px.installed.get(Zx);
                kx || (kx = new Set, px.installed.set(Zx, kx));
                kx.add(gx), px.installedMeshes.add(Zx)
              })(xx, px, gx, Fx, hx.rebuildSingle, Nx ? wx : hx.rebuildSingle), Fx.material._csmGen = (Fx.material._csmGen ?? 0) + 1;
              const ox = xx._groups.get(gx);
              ox && !Nx && (ox.r = hx.rebuildSingle);
              xx._renderables.sort(Px), xx._renderableVersion++, xx._materialEpoch++
            }(xx, px, gx, kx, ax, sx))).catch((Zx => {
              throw Ix(xx, px, gx, kx, ax, sx) && (px.error = Zx instanceof Error ? Zx : new Error("Runtime mesh build failed", {
                cause: Zx
              })), Zx
            })).finally((() => {
              lx(), px.tail === dx && (px.tail = null), Fx?.get(gx) === dx && Fx.delete(gx)
            })).finally((() => {
              px.chains.get(kx) === Yx && px.chains.delete(kx)
            }));
            return px.chains.set(kx, Yx), zx.track(Yx)
          },
          all: () => Promise.all(px.active).then((() => {})),
          track: xx => {
            const gx = xx.finally((() => px.active.delete(gx)));
            return px.active.add(gx), Promise.all(px.active).then((() => {}))
          },
          base: (px, gx) => {
            const Zx = fx?.get(px);
            return Zx && Zx.UW.set(xx, gx), Zx?.dispatch ?? gx
          },
          get w() {
            return !!px.tail
          },
          pendingDisposers: xx => px.pendingDisposers.get(xx),
          holdPendingDisposers: (xx, gx) => Ux(px, xx, gx),
          releasePendingDisposers: (xx, gx) => bx(px, xx, gx),
          reset: Zx => {
            lx(xx, px, Zx), gx._pbrMeshGeomContexts?.delete(Zx)
          },
          remove: Zx => {
            px.generations.set(Zx, (px.generations.get(Zx) ?? 0) + 1), px.chains.delete(Zx), Nx(xx, px, Zx), gx._pbrMeshGeomContexts?.delete(Zx)
          },
          dropBase: px => {
            const gx = fx?.get(px);
            gx && (gx.UW.delete(xx), gx.scenes.delete(xx))
          },
          wait: async xx => {
            const gx = new Set;
            for (const Zx of xx) {
              const xx = px.chains.get(Zx);
              xx && gx.add(xx)
            }
            await Promise.all(gx)
          },
          _e: function() {
            let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
            if (px.error) {
              const gx = px.error;
              throw xx && (px.error = null), gx
            }
          },
          _x: xx => {
            px.error = xx instanceof Error ? xx : new Error("Runtime mesh build failed", {
              cause: xx
            })
          },
          _d: () => px.DN,
          exclusive: (xx, gx) => {
            const Zx = [];
            px.tail && Zx.push(px.tail);
            const Px = Fx?.get(xx);
            Px && Zx.push(Px);
            const Ux = Promise.all(Zx).then(gx),
              bx = Ux.then((() => {}), (() => {}));
            return px.tail = bx, (Fx ??= new WeakMap).set(xx, bx), bx.then((() => {
              px.tail === bx && (px.tail = null), Fx?.get(xx) === bx && Fx.delete(xx)
            })), Ux
          }
        };
      return xx._runtimeBuilds = zx, (xx._beforeRender ??= []).push((() => {
        zx._e()
      })), xx._disposables.push((() => {
        px.DN = !0, px.active.clear();
        for (const gx of px.installedMeshes) lx(xx, px, gx);
        for (const px of xx._groups.keys()) fx?.get(px)?.UW.delete(xx);
        xx._runtimeBuilds = void 0, gx._pbrMeshGeomContexts = void 0
      })), zx
    }

    function Nx(xx, px, gx) {
      const Zx = px.installed.get(gx);
      if (Zx) {
        for (const px of Zx) fx?.get(px)?.scenes.get(xx)?.delete(gx);
        px.installed.delete(gx), px.installedMeshes.delete(gx)
      }
    }

    function lx(xx, px, gx) {
      Nx(xx, px, gx)
    }

    function Ix(xx, px, gx, Zx, Px, Ux) {
      return !px.DN && px.generations.get(Zx) === Ux && xx.meshes.includes(Zx) && Zx.material === Px && Px._buildGroup === gx
    }

    function cx(xx, px, gx, Px) {
      const Ux = xx._meshDisposables.get(gx);
      if (Ux && Ux !== Px) {
        xx._meshDisposables.delete(gx);
        for (const xx of Ux) xx()
      }
      if (Px)
        if (xx.meshes.includes(gx)) xx._meshDisposables.set(gx, Px);
        else if (px.DN)
        for (const Zx of Px) Zx();
      else(0, Zx.f)(xx.surface.engine, (() => {
        for (const xx of Px) xx()
      }));
      bx(px, gx, Px)
    }

    function vx(xx, px) {
      if (!px.DN) return;
      const gx = xx._disposables.splice(0);
      for (const Zx of gx) Zx()
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);