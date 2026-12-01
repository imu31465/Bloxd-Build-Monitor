export const id = 716;
export const ids = [716];
export const modules = {
  66117: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      rebuildScenePbrPipelines: () => Jx,
      rebuildSceneRenderables: () => tx
    });
    var rx = Ox(55085),
      Kx = (xx, Hx) => xx.order - Hx.order,
      hx = 8,
      cx = xx => tx(xx);
    async function Jx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await Sx(xx, "pbr", Hx)
    }
    async function tx(xx) {
      await Sx(xx, void 0, !1)
    }
    async function Sx(xx, Hx, Jx) {
      const tx = xx;
      if (!tx._built && !Jx) return;
      const Sx = tx._lightListVersion ?? 0,
        Dx = tx.surface.engine,
        ox = xx => {
          tx._z ? xx.forEach((xx => xx())) : (0, rx.f)(Dx, (() => xx.forEach((xx => xx()))))
        };
      let ix = !1,
        Xx = !1,
        Ix = !1,
        jx = !1;
      try {
        for (let xx = 1;; xx++) {
          if (void 0 !== Hx) {
            await Nx();
            break
          }
          if (fx(tx), await Nx(), !Ax(tx)) break;
          if (xx >= hx) {
            tx._rebuildHook = cx, jx = !0, Xx = !0;
            break
          }
        }
        Ix = !0
      } finally {
        if (ix && (tx._renderables.sort(Kx), tx._renderableVersion++, tx._materialEpoch++, tx._built && tx._frameGraph.build()), void 0 === Hx && Ix && !Xx && (tx._lightListVersion ?? 0) === Sx) {
          const xx = tx._pendingTopologyRetirements?.splice(0);
          xx?.length && ox(xx), jx || (tx._rebuildHook = void 0)
        }
      }
      async function Nx() {
        for (const [xx, rx] of tx._groups) {
          if (void 0 !== Hx && xx._materialFamily !== Hx) continue;
          if (0 === rx.length) {
            (rx.o || rx.r) && (Tx(xx, rx), ix = !0);
            continue
          }
          const Kx = tx._runtimeBuilds;
          await (Kx?.wait(rx));
          let hx = !1;
          const Jx = async () => {
            const Hx = tx._runtimeBuilds,
              Ox = [...rx].filter((Hx => tx.meshes.includes(Hx) && Hx.material?._buildGroup === xx));
            if (0 === Ox.length) return void Tx(xx, rx);
            const cx = !!rx.r,
              Jx = tx._disposables.length,
              Sx = new Map,
              Dx = new Map(Ox.map((xx => [xx, xx.material])));
            for (const xx of Ox) {
              const Ox = tx._meshDisposables.get(xx);
              Ox && (Sx.set(xx, Ox), tx._meshDisposables.delete(xx), Hx?.holdPendingDisposers(xx, Ox))
            }
            let ix, Xx;
            tx._p = xx => (Xx = xx, !0);
            try {
              ix = await xx(tx, Ox)
            } catch (zx) {
              Xx?.[1]();
              for (const Kx of Ox) {
                const Ox = Sx.get(Kx),
                  hx = tx._meshDisposables.get(Kx);
                if (hx && hx !== Ox)
                  for (const xx of hx) xx();
                const cx = tx.meshes.includes(Kx) && Kx.material === Dx.get(Kx) && Kx.material?._buildGroup === xx && rx.includes(Kx);
                Ox && cx ? tx._meshDisposables.set(Kx, Ox) : (tx._meshDisposables.delete(Kx), Ox && ox(Ox)), Ox && Hx?.releasePendingDisposers(Kx, Ox)
              }
              throw zx
            } finally {
              delete tx._p
            }
            if (tx._z || Kx?._d()) {
              Xx?.[1]();
              for (const Hx of Ox) {
                const xx = tx._meshDisposables.get(Hx),
                  Ox = Sx.get(Hx);
                if (xx && xx !== Ox)
                  for (const Hx of xx) Hx();
                tx._meshDisposables.delete(Hx)
              }
              for (const Hx of tx._disposables.splice(0)) Hx();
              const xx = [...Sx.values()].flat();
              ox(xx);
              for (const [Ox, rx] of Sx) Hx?.releasePendingDisposers(Ox, rx);
              return
            }
            Xx?.[0](), xx._rebuildSingle = ix.rebuildSingle, rx.r = tx._runtimeBuilds?.base(xx, ix.rebuildSingle) ?? ix.rebuildSingle, "pbr" === xx._materialFamily && ix._G && (rx._w = null), cx && ax(tx, Jx);
            const Ix = new Set(Ox.filter((Hx => tx.meshes.includes(Hx) && Hx.material === Dx.get(Hx) && Hx.material?._buildGroup === xx && rx.includes(Hx))));
            if (Ix.size !== Ox.length && ix.renderables.some((xx => !xx.mesh))) {
              for (const xx of Ox) {
                const Ox = tx._meshDisposables.get(xx),
                  rx = Sx.get(xx);
                if (Ox && Ox !== rx)
                  for (const xx of Ox) xx();
                rx && tx.meshes.includes(xx) ? tx._meshDisposables.set(xx, rx) : (tx._meshDisposables.delete(xx), rx && ox(rx)), rx && Hx?.releasePendingDisposers(xx, rx)
              }
              return void(hx = !0)
            }
            const jx = new Set;
            for (const xx of Ox)
              if (Ix.has(xx)) jx.add(xx.material), tx._runtimeBuilds?.reset(xx);
              else {
                const Ox = Sx.get(xx),
                  rx = tx._meshDisposables.get(xx);
                if (rx && rx !== Ox)
                  for (const xx of rx) xx();
                Ox && tx.meshes.includes(xx) ? (tx._meshDisposables.set(xx, Ox), Sx.delete(xx), Hx?.releasePendingDisposers(xx, Ox)) : tx._meshDisposables.delete(xx)
              } for (const xx of jx) xx._csmGen = (xx._csmGen ?? 0) + 1;
            const Nx = rx.o,
              Ax = Nx?.length ? new Set(Nx) : null;
            for (let xx = tx._renderables.length - 1; xx >= 0; xx--) {
              const Hx = tx._renderables[xx];
              (Ix.has(Hx.mesh) || Ax?.has(Hx)) && tx._renderables.splice(xx, 1)
            }
            const fx = ix.renderables.filter((xx => !xx.mesh || Ix.has(xx.mesh)));
            tx._renderables.push(...fx), rx.o = fx;
            const Px = [...Sx.values()].flat();
            ox(Px);
            for (const [xx, rx] of Sx) Hx?.releasePendingDisposers(xx, rx)
          }, {
            X: Sx
          } = await Promise.resolve().then((() => Ox(65600))), Dx = 3;
          for (let Hx = 1;; Hx++) {
            if (hx = !1, await Sx(tx, xx, Jx), tx._z || Kx?._d()) return void(Xx = !0);
            if (!hx) break;
            if (Hx >= Dx) {
              Tx(xx, rx), tx._rebuildHook = cx, jx = !0, Xx = !0;
              break
            }
          }
          hx ? ix = !0 : ix = !0
        }
      }

      function Ax(xx) {
        for (const Hx of xx.meshes) {
          const Ox = Hx.material?._buildGroup;
          if (Ox && !xx._groups.get(Ox)?.includes(Hx)) return !0
        }
        return !1
      }

      function fx(xx) {
        const Hx = new Map;
        for (const Ox of xx.meshes) {
          const xx = Ox.material?._buildGroup;
          if (!xx) continue;
          const rx = Hx.get(xx);
          rx ? rx.push(Ox) : Hx.set(xx, [Ox])
        }
        for (const [Ox, rx] of xx._groups) {
          const xx = Hx.get(Ox) ?? [];
          (rx.length !== xx.length || xx.some(((xx, Hx) => rx[Hx] !== xx))) && (rx.length = 0, rx.push(...xx)), Hx.delete(Ox)
        }
        for (const [Ox, rx] of Hx) {
          const Hx = rx;
          xx._groups.set(Ox, Hx)
        }
      }

      function Tx(xx, Hx) {
        const Ox = Hx.o;
        if (Ox?.length) {
          const xx = new Set(Ox);
          for (let Hx = tx._renderables.length - 1; Hx >= 0; Hx--) xx.has(tx._renderables[Hx]) && tx._renderables.splice(Hx, 1)
        }
        Hx.o = void 0, Hx.r = void 0, tx._runtimeBuilds?.dropBase(xx), tx._rebuildHook = cx, jx = !0
      }

      function ax(xx, Hx) {
        const Ox = new Set(xx._disposables.slice(0, Hx));
        for (let rx = xx._disposables.length - 1; rx >= Hx; rx--) Ox.has(xx._disposables[rx]) && xx._disposables.splice(rx, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);