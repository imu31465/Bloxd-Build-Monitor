export const id = 753;
export const ids = [753];
export const modules = {
  68685: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      rebuildScenePbrPipelines: () => rb,
      rebuildSceneRenderables: () => fb
    });
    var Yb = Qb(57347),
      Vb = (bb, Lb) => bb.order - Lb.order,
      Hb = 8,
      Sb = bb => fb(bb);
    async function rb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await mb(bb, "pbr", Lb)
    }
    async function fb(bb) {
      await mb(bb, void 0, !1)
    }
    async function mb(bb, Lb, rb) {
      const fb = bb;
      if (!fb._built && !rb) return;
      const mb = fb._lightListVersion ?? 0,
        Ab = fb.surface.engine,
        Fb = bb => {
          fb._z ? bb.forEach((bb => bb())) : (0, Yb.f)(Ab, (() => bb.forEach((bb => bb()))))
        };
      let wb = !1,
        Xb = !1,
        Gb = !1,
        Tb = !1;
      try {
        for (let bb = 1;; bb++) {
          if (void 0 !== Lb) {
            await kb();
            break
          }
          if (ab(fb), await kb(), !ib(fb)) break;
          if (bb >= Hb) {
            fb._rebuildHook = Sb, Tb = !0, Xb = !0;
            break
          }
        }
        Gb = !0
      } finally {
        if (wb && (fb._renderables.sort(Vb), fb._renderableVersion++, fb._materialEpoch++, fb._built && fb._frameGraph.build()), void 0 === Lb && Gb && !Xb && (fb._lightListVersion ?? 0) === mb) {
          const bb = fb._pendingTopologyRetirements?.splice(0);
          bb?.length && Fb(bb), Tb || (fb._rebuildHook = void 0)
        }
      }
      async function kb() {
        for (const [bb, Yb] of fb._groups) {
          if (void 0 !== Lb && bb._materialFamily !== Lb) continue;
          if (0 === Yb.length) {
            (Yb.o || Yb.r) && (lb(bb, Yb), wb = !0);
            continue
          }
          const Vb = fb._runtimeBuilds;
          await (Vb?.wait(Yb));
          let Hb = !1;
          const rb = async () => {
            const Lb = fb._runtimeBuilds,
              Qb = [...Yb].filter((Lb => fb.meshes.includes(Lb) && Lb.material?._buildGroup === bb));
            if (0 === Qb.length) return void lb(bb, Yb);
            const Sb = !!Yb.r,
              rb = fb._disposables.length,
              mb = new Map,
              Ab = new Map(Qb.map((bb => [bb, bb.material])));
            for (const bb of Qb) {
              const Qb = fb._meshDisposables.get(bb);
              Qb && (mb.set(bb, Qb), fb._meshDisposables.delete(bb), Lb?.holdPendingDisposers(bb, Qb))
            }
            let wb, Xb;
            fb._p = bb => (Xb = bb, !0);
            try {
              wb = await bb(fb, Qb)
            } catch (xb) {
              Xb?.[1]();
              for (const Vb of Qb) {
                const Qb = mb.get(Vb),
                  Hb = fb._meshDisposables.get(Vb);
                if (Hb && Hb !== Qb)
                  for (const bb of Hb) bb();
                const Sb = fb.meshes.includes(Vb) && Vb.material === Ab.get(Vb) && Vb.material?._buildGroup === bb && Yb.includes(Vb);
                Qb && Sb ? fb._meshDisposables.set(Vb, Qb) : (fb._meshDisposables.delete(Vb), Qb && Fb(Qb)), Qb && Lb?.releasePendingDisposers(Vb, Qb)
              }
              throw xb
            } finally {
              delete fb._p
            }
            if (fb._z || Vb?._d()) {
              Xb?.[1]();
              for (const Lb of Qb) {
                const bb = fb._meshDisposables.get(Lb),
                  Qb = mb.get(Lb);
                if (bb && bb !== Qb)
                  for (const Lb of bb) Lb();
                fb._meshDisposables.delete(Lb)
              }
              for (const Lb of fb._disposables.splice(0)) Lb();
              const bb = [...mb.values()].flat();
              Fb(bb);
              for (const [Qb, Yb] of mb) Lb?.releasePendingDisposers(Qb, Yb);
              return
            }
            Xb?.[0](), bb._rebuildSingle = wb.rebuildSingle, Yb.r = fb._runtimeBuilds?.base(bb, wb.rebuildSingle) ?? wb.rebuildSingle, "pbr" === bb._materialFamily && wb._G && (Yb._w = null), Sb && Nb(fb, rb);
            const Gb = new Set(Qb.filter((Lb => fb.meshes.includes(Lb) && Lb.material === Ab.get(Lb) && Lb.material?._buildGroup === bb && Yb.includes(Lb))));
            if (Gb.size !== Qb.length && wb.renderables.some((bb => !bb.mesh))) {
              for (const bb of Qb) {
                const Qb = fb._meshDisposables.get(bb),
                  Yb = mb.get(bb);
                if (Qb && Qb !== Yb)
                  for (const bb of Qb) bb();
                Yb && fb.meshes.includes(bb) ? fb._meshDisposables.set(bb, Yb) : (fb._meshDisposables.delete(bb), Yb && Fb(Yb)), Yb && Lb?.releasePendingDisposers(bb, Yb)
              }
              return void(Hb = !0)
            }
            const Tb = new Set;
            for (const bb of Qb)
              if (Gb.has(bb)) Tb.add(bb.material), fb._runtimeBuilds?.reset(bb);
              else {
                const Qb = mb.get(bb),
                  Yb = fb._meshDisposables.get(bb);
                if (Yb && Yb !== Qb)
                  for (const bb of Yb) bb();
                Qb && fb.meshes.includes(bb) ? (fb._meshDisposables.set(bb, Qb), mb.delete(bb), Lb?.releasePendingDisposers(bb, Qb)) : fb._meshDisposables.delete(bb)
              } for (const bb of Tb) bb._csmGen = (bb._csmGen ?? 0) + 1;
            const kb = Yb.o,
              ib = kb?.length ? new Set(kb) : null;
            for (let bb = fb._renderables.length - 1; bb >= 0; bb--) {
              const Lb = fb._renderables[bb];
              (Gb.has(Lb.mesh) || ib?.has(Lb)) && fb._renderables.splice(bb, 1)
            }
            const ab = wb.renderables.filter((bb => !bb.mesh || Gb.has(bb.mesh)));
            fb._renderables.push(...ab), Yb.o = ab;
            const sb = [...mb.values()].flat();
            Fb(sb);
            for (const [bb, Yb] of mb) Lb?.releasePendingDisposers(bb, Yb)
          }, {
            X: mb
          } = await Promise.resolve().then((() => Qb(68167))), Ab = 3;
          for (let Lb = 1;; Lb++) {
            if (Hb = !1, await mb(fb, bb, rb), fb._z || Vb?._d()) return void(Xb = !0);
            if (!Hb) break;
            if (Lb >= Ab) {
              lb(bb, Yb), fb._rebuildHook = Sb, Tb = !0, Xb = !0;
              break
            }
          }
          Hb ? wb = !0 : wb = !0
        }
      }

      function ib(bb) {
        for (const Lb of bb.meshes) {
          const Qb = Lb.material?._buildGroup;
          if (Qb && !bb._groups.get(Qb)?.includes(Lb)) return !0
        }
        return !1
      }

      function ab(bb) {
        const Lb = new Map;
        for (const Qb of bb.meshes) {
          const bb = Qb.material?._buildGroup;
          if (!bb) continue;
          const Yb = Lb.get(bb);
          Yb ? Yb.push(Qb) : Lb.set(bb, [Qb])
        }
        for (const [Qb, Yb] of bb._groups) {
          const bb = Lb.get(Qb) ?? [];
          (Yb.length !== bb.length || bb.some(((bb, Lb) => Yb[Lb] !== bb))) && (Yb.length = 0, Yb.push(...bb)), Lb.delete(Qb)
        }
        for (const [Qb, Yb] of Lb) {
          const Lb = Yb;
          bb._groups.set(Qb, Lb)
        }
      }

      function lb(bb, Lb) {
        const Qb = Lb.o;
        if (Qb?.length) {
          const bb = new Set(Qb);
          for (let Lb = fb._renderables.length - 1; Lb >= 0; Lb--) bb.has(fb._renderables[Lb]) && fb._renderables.splice(Lb, 1)
        }
        Lb.o = void 0, Lb.r = void 0, fb._runtimeBuilds?.dropBase(bb), fb._rebuildHook = Sb, Tb = !0
      }

      function Nb(bb, Lb) {
        const Qb = new Set(bb._disposables.slice(0, Lb));
        for (let Yb = bb._disposables.length - 1; Yb >= Lb; Yb--) Qb.has(bb._disposables[Yb]) && bb._disposables.splice(Yb, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);