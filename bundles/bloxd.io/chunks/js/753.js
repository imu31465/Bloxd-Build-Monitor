export const id = 753;
export const ids = [753];
export const modules = {
  68253: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      rebuildScenePbrPipelines: () => Fx,
      rebuildSceneRenderables: () => fx
    });
    var Zx = gx(57146),
      Px = (xx, px) => xx.order - px.order,
      Ux = 8,
      bx = xx => fx(xx);
    async function Fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await zx(xx, "pbr", px)
    }
    async function fx(xx) {
      await zx(xx, void 0, !1)
    }
    async function zx(xx, px, Fx) {
      const fx = xx;
      if (!fx._built && !Fx) return;
      const zx = fx._lightListVersion ?? 0,
        kx = fx.surface.engine,
        sx = xx => {
          fx._z ? xx.forEach((xx => xx())) : (0, Zx.f)(kx, (() => xx.forEach((xx => xx()))))
        };
      let ax = !1,
        wx = !1,
        Nx = !1,
        lx = !1;
      try {
        for (let xx = 1;; xx++) {
          if (void 0 !== px) {
            await Ix();
            break
          }
          if (vx(fx), await Ix(), !cx(fx)) break;
          if (xx >= Ux) {
            fx._rebuildHook = bx, lx = !0, wx = !0;
            break
          }
        }
        Nx = !0
      } finally {
        if (ax && (fx._renderables.sort(Px), fx._renderableVersion++, fx._materialEpoch++, fx._built && fx._frameGraph.build()), void 0 === px && Nx && !wx && (fx._lightListVersion ?? 0) === zx) {
          const xx = fx._pendingTopologyRetirements?.splice(0);
          xx?.length && sx(xx), lx || (fx._rebuildHook = void 0)
        }
      }
      async function Ix() {
        for (const [xx, Zx] of fx._groups) {
          if (void 0 !== px && xx._materialFamily !== px) continue;
          if (0 === Zx.length) {
            (Zx.o || Zx.r) && (dx(xx, Zx), ax = !0);
            continue
          }
          const Px = fx._runtimeBuilds;
          await (Px?.wait(Zx));
          let Ux = !1;
          const Fx = async () => {
            const px = fx._runtimeBuilds,
              gx = [...Zx].filter((px => fx.meshes.includes(px) && px.material?._buildGroup === xx));
            if (0 === gx.length) return void dx(xx, Zx);
            const bx = !!Zx.r,
              Fx = fx._disposables.length,
              zx = new Map,
              kx = new Map(gx.map((xx => [xx, xx.material])));
            for (const xx of gx) {
              const gx = fx._meshDisposables.get(xx);
              gx && (zx.set(xx, gx), fx._meshDisposables.delete(xx), px?.holdPendingDisposers(xx, gx))
            }
            let ax, wx;
            fx._p = xx => (wx = xx, !0);
            try {
              ax = await xx(fx, gx)
            } catch (hx) {
              wx?.[1]();
              for (const Px of gx) {
                const gx = zx.get(Px),
                  Ux = fx._meshDisposables.get(Px);
                if (Ux && Ux !== gx)
                  for (const xx of Ux) xx();
                const bx = fx.meshes.includes(Px) && Px.material === kx.get(Px) && Px.material?._buildGroup === xx && Zx.includes(Px);
                gx && bx ? fx._meshDisposables.set(Px, gx) : (fx._meshDisposables.delete(Px), gx && sx(gx)), gx && px?.releasePendingDisposers(Px, gx)
              }
              throw hx
            } finally {
              delete fx._p
            }
            if (fx._z || Px?._d()) {
              wx?.[1]();
              for (const px of gx) {
                const xx = fx._meshDisposables.get(px),
                  gx = zx.get(px);
                if (xx && xx !== gx)
                  for (const px of xx) px();
                fx._meshDisposables.delete(px)
              }
              for (const px of fx._disposables.splice(0)) px();
              const xx = [...zx.values()].flat();
              sx(xx);
              for (const [gx, Zx] of zx) px?.releasePendingDisposers(gx, Zx);
              return
            }
            wx?.[0](), xx._rebuildSingle = ax.rebuildSingle, Zx.r = fx._runtimeBuilds?.base(xx, ax.rebuildSingle) ?? ax.rebuildSingle, "pbr" === xx._materialFamily && ax._G && (Zx._w = null), bx && Yx(fx, Fx);
            const Nx = new Set(gx.filter((px => fx.meshes.includes(px) && px.material === kx.get(px) && px.material?._buildGroup === xx && Zx.includes(px))));
            if (Nx.size !== gx.length && ax.renderables.some((xx => !xx.mesh))) {
              for (const xx of gx) {
                const gx = fx._meshDisposables.get(xx),
                  Zx = zx.get(xx);
                if (gx && gx !== Zx)
                  for (const xx of gx) xx();
                Zx && fx.meshes.includes(xx) ? fx._meshDisposables.set(xx, Zx) : (fx._meshDisposables.delete(xx), Zx && sx(Zx)), Zx && px?.releasePendingDisposers(xx, Zx)
              }
              return void(Ux = !0)
            }
            const lx = new Set;
            for (const xx of gx)
              if (Nx.has(xx)) lx.add(xx.material), fx._runtimeBuilds?.reset(xx);
              else {
                const gx = zx.get(xx),
                  Zx = fx._meshDisposables.get(xx);
                if (Zx && Zx !== gx)
                  for (const xx of Zx) xx();
                gx && fx.meshes.includes(xx) ? (fx._meshDisposables.set(xx, gx), zx.delete(xx), px?.releasePendingDisposers(xx, gx)) : fx._meshDisposables.delete(xx)
              } for (const xx of lx) xx._csmGen = (xx._csmGen ?? 0) + 1;
            const Ix = Zx.o,
              cx = Ix?.length ? new Set(Ix) : null;
            for (let xx = fx._renderables.length - 1; xx >= 0; xx--) {
              const px = fx._renderables[xx];
              (Nx.has(px.mesh) || cx?.has(px)) && fx._renderables.splice(xx, 1)
            }
            const vx = ax.renderables.filter((xx => !xx.mesh || Nx.has(xx.mesh)));
            fx._renderables.push(...vx), Zx.o = vx;
            const qx = [...zx.values()].flat();
            sx(qx);
            for (const [xx, Zx] of zx) px?.releasePendingDisposers(xx, Zx)
          }, {
            X: zx
          } = await Promise.resolve().then((() => gx(67730))), kx = 3;
          for (let px = 1;; px++) {
            if (Ux = !1, await zx(fx, xx, Fx), fx._z || Px?._d()) return void(wx = !0);
            if (!Ux) break;
            if (px >= kx) {
              dx(xx, Zx), fx._rebuildHook = bx, lx = !0, wx = !0;
              break
            }
          }
          Ux ? ax = !0 : ax = !0
        }
      }

      function cx(xx) {
        for (const px of xx.meshes) {
          const gx = px.material?._buildGroup;
          if (gx && !xx._groups.get(gx)?.includes(px)) return !0
        }
        return !1
      }

      function vx(xx) {
        const px = new Map;
        for (const gx of xx.meshes) {
          const xx = gx.material?._buildGroup;
          if (!xx) continue;
          const Zx = px.get(xx);
          Zx ? Zx.push(gx) : px.set(xx, [gx])
        }
        for (const [gx, Zx] of xx._groups) {
          const xx = px.get(gx) ?? [];
          (Zx.length !== xx.length || xx.some(((xx, px) => Zx[px] !== xx))) && (Zx.length = 0, Zx.push(...xx)), px.delete(gx)
        }
        for (const [gx, Zx] of px) {
          const px = Zx;
          xx._groups.set(gx, px)
        }
      }

      function dx(xx, px) {
        const gx = px.o;
        if (gx?.length) {
          const xx = new Set(gx);
          for (let px = fx._renderables.length - 1; px >= 0; px--) xx.has(fx._renderables[px]) && fx._renderables.splice(px, 1)
        }
        px.o = void 0, px.r = void 0, fx._runtimeBuilds?.dropBase(xx), fx._rebuildHook = bx, lx = !0
      }

      function Yx(xx, px) {
        const gx = new Set(xx._disposables.slice(0, px));
        for (let Zx = xx._disposables.length - 1; Zx >= px; Zx--) gx.has(xx._disposables[Zx]) && xx._disposables.splice(Zx, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);