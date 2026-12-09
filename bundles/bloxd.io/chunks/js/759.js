export const id = 759;
export const ids = [759];
export const modules = {
  69057: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      rebuildScenePbrPipelines: () => Ut,
      rebuildSceneRenderables: () => Gt
    });
    var Lt = ht(57889),
      Rt = (tt, pt) => tt.order - pt.order,
      At = 8,
      bt = tt => Gt(tt);
    async function Ut(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await et(tt, "pbr", pt)
    }
    async function Gt(tt) {
      await et(tt, void 0, !1)
    }
    async function et(tt, pt, Ut) {
      const Gt = tt;
      if (!Gt._built && !Ut) return;
      const et = Gt._lightListVersion ?? 0,
        kt = Gt.surface.engine,
        mt = tt => {
          Gt._z ? tt.forEach((tt => tt())) : (0, Lt.f)(kt, (() => tt.forEach((tt => tt()))))
        };
      let Tt = !1,
        Ot = !1,
        rt = !1,
        ft = !1;
      try {
        for (let tt = 1;; tt++) {
          if (void 0 !== pt) {
            await Kt();
            break
          }
          if (qt(Gt), await Kt(), !it(Gt)) break;
          if (tt >= At) {
            Gt._rebuildHook = bt, ft = !0, Ot = !0;
            break
          }
        }
        rt = !0
      } finally {
        if (Tt && (Gt._renderables.sort(Rt), Gt._renderableVersion++, Gt._materialEpoch++, Gt._built && Gt._frameGraph.build()), void 0 === pt && rt && !Ot && (Gt._lightListVersion ?? 0) === et) {
          const tt = Gt._pendingTopologyRetirements?.splice(0);
          tt?.length && mt(tt), ft || (Gt._rebuildHook = void 0)
        }
      }
      async function Kt() {
        for (const [tt, Lt] of Gt._groups) {
          if (void 0 !== pt && tt._materialFamily !== pt) continue;
          if (0 === Lt.length) {
            (Lt.o || Lt.r) && (ot(tt, Lt), Tt = !0);
            continue
          }
          const Rt = Gt._runtimeBuilds;
          await (Rt?.wait(Lt));
          let At = !1;
          const Ut = async () => {
            const pt = Gt._runtimeBuilds,
              ht = [...Lt].filter((pt => Gt.meshes.includes(pt) && pt.material?._buildGroup === tt));
            if (0 === ht.length) return void ot(tt, Lt);
            const bt = !!Lt.r,
              Ut = Gt._disposables.length,
              et = new Map,
              kt = new Map(ht.map((tt => [tt, tt.material])));
            for (const tt of ht) {
              const ht = Gt._meshDisposables.get(tt);
              ht && (et.set(tt, ht), Gt._meshDisposables.delete(tt), pt?.holdPendingDisposers(tt, ht))
            }
            let Tt, Ot;
            Gt._p = tt => (Ot = tt, !0);
            try {
              Tt = await tt(Gt, ht)
            } catch (Yt) {
              Ot?.[1]();
              for (const Rt of ht) {
                const ht = et.get(Rt),
                  At = Gt._meshDisposables.get(Rt);
                if (At && At !== ht)
                  for (const tt of At) tt();
                const bt = Gt.meshes.includes(Rt) && Rt.material === kt.get(Rt) && Rt.material?._buildGroup === tt && Lt.includes(Rt);
                ht && bt ? Gt._meshDisposables.set(Rt, ht) : (Gt._meshDisposables.delete(Rt), ht && mt(ht)), ht && pt?.releasePendingDisposers(Rt, ht)
              }
              throw Yt
            } finally {
              delete Gt._p
            }
            if (Gt._z || Rt?._d()) {
              Ot?.[1]();
              for (const pt of ht) {
                const tt = Gt._meshDisposables.get(pt),
                  ht = et.get(pt);
                if (tt && tt !== ht)
                  for (const pt of tt) pt();
                Gt._meshDisposables.delete(pt)
              }
              for (const pt of Gt._disposables.splice(0)) pt();
              const tt = [...et.values()].flat();
              mt(tt);
              for (const [ht, Lt] of et) pt?.releasePendingDisposers(ht, Lt);
              return
            }
            Ot?.[0](), tt._rebuildSingle = Tt.rebuildSingle, Lt.r = Gt._runtimeBuilds?.base(tt, Tt.rebuildSingle) ?? Tt.rebuildSingle, "pbr" === tt._materialFamily && Tt._G && (Lt._w = null), bt && It(Gt, Ut);
            const rt = new Set(ht.filter((pt => Gt.meshes.includes(pt) && pt.material === kt.get(pt) && pt.material?._buildGroup === tt && Lt.includes(pt))));
            if (rt.size !== ht.length && Tt.renderables.some((tt => !tt.mesh))) {
              for (const tt of ht) {
                const ht = Gt._meshDisposables.get(tt),
                  Lt = et.get(tt);
                if (ht && ht !== Lt)
                  for (const tt of ht) tt();
                Lt && Gt.meshes.includes(tt) ? Gt._meshDisposables.set(tt, Lt) : (Gt._meshDisposables.delete(tt), Lt && mt(Lt)), Lt && pt?.releasePendingDisposers(tt, Lt)
              }
              return void(At = !0)
            }
            const ft = new Set;
            for (const tt of ht)
              if (rt.has(tt)) ft.add(tt.material), Gt._runtimeBuilds?.reset(tt);
              else {
                const ht = et.get(tt),
                  Lt = Gt._meshDisposables.get(tt);
                if (Lt && Lt !== ht)
                  for (const tt of Lt) tt();
                ht && Gt.meshes.includes(tt) ? (Gt._meshDisposables.set(tt, ht), et.delete(tt), pt?.releasePendingDisposers(tt, ht)) : Gt._meshDisposables.delete(tt)
              } for (const tt of ft) tt._csmGen = (tt._csmGen ?? 0) + 1;
            const Kt = Lt.o,
              it = Kt?.length ? new Set(Kt) : null;
            for (let tt = Gt._renderables.length - 1; tt >= 0; tt--) {
              const pt = Gt._renderables[tt];
              (rt.has(pt.mesh) || it?.has(pt)) && Gt._renderables.splice(tt, 1)
            }
            const qt = Tt.renderables.filter((tt => !tt.mesh || rt.has(tt.mesh)));
            Gt._renderables.push(...qt), Lt.o = qt;
            const Qt = [...et.values()].flat();
            mt(Qt);
            for (const [tt, Lt] of et) pt?.releasePendingDisposers(tt, Lt)
          }, {
            X: et
          } = await Promise.resolve().then((() => ht(68550))), kt = 3;
          for (let pt = 1;; pt++) {
            if (At = !1, await et(Gt, tt, Ut), Gt._z || Rt?._d()) return void(Ot = !0);
            if (!At) break;
            if (pt >= kt) {
              ot(tt, Lt), Gt._rebuildHook = bt, ft = !0, Ot = !0;
              break
            }
          }
          At ? Tt = !0 : Tt = !0
        }
      }

      function it(tt) {
        for (const pt of tt.meshes) {
          const ht = pt.material?._buildGroup;
          if (ht && !tt._groups.get(ht)?.includes(pt)) return !0
        }
        return !1
      }

      function qt(tt) {
        const pt = new Map;
        for (const ht of tt.meshes) {
          const tt = ht.material?._buildGroup;
          if (!tt) continue;
          const Lt = pt.get(tt);
          Lt ? Lt.push(ht) : pt.set(tt, [ht])
        }
        for (const [ht, Lt] of tt._groups) {
          const tt = pt.get(ht) ?? [];
          (Lt.length !== tt.length || tt.some(((tt, pt) => Lt[pt] !== tt))) && (Lt.length = 0, Lt.push(...tt)), pt.delete(ht)
        }
        for (const [ht, Lt] of pt) {
          const pt = Lt;
          tt._groups.set(ht, pt)
        }
      }

      function ot(tt, pt) {
        const ht = pt.o;
        if (ht?.length) {
          const tt = new Set(ht);
          for (let pt = Gt._renderables.length - 1; pt >= 0; pt--) tt.has(Gt._renderables[pt]) && Gt._renderables.splice(pt, 1)
        }
        pt.o = void 0, pt.r = void 0, Gt._runtimeBuilds?.dropBase(tt), Gt._rebuildHook = bt, ft = !0
      }

      function It(tt, pt) {
        const ht = new Set(tt._disposables.slice(0, pt));
        for (let Lt = tt._disposables.length - 1; Lt >= pt; Lt--) ht.has(tt._disposables[Lt]) && tt._disposables.splice(Lt, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);