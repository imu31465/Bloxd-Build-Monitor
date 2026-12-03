export const id = 746;
export const ids = [746];
export const modules = {
  67938: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      rebuildScenePbrPipelines: () => nU,
      rebuildSceneRenderables: () => NU
    });
    var tU = FU(56798),
      aU = (UU, uU) => UU.order - uU.order,
      gU = 8,
      pU = UU => NU(UU);
    async function nU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await dU(UU, "pbr", uU)
    }
    async function NU(UU) {
      await dU(UU, void 0, !1)
    }
    async function dU(UU, uU, nU) {
      const NU = UU;
      if (!NU._built && !nU) return;
      const dU = NU._lightListVersion ?? 0,
        AU = NU.surface.engine,
        oU = UU => {
          NU._z ? UU.forEach((UU => UU())) : (0, tU.e)(AU, (() => UU.forEach((UU => UU()))))
        };
      let WU = !1,
        KU = !1,
        xU = !1,
        LU = !1;
      try {
        for (let UU = 1;; UU++) {
          if (void 0 !== uU) {
            await eU();
            break
          }
          if (qU(NU), await eU(), !bU(NU)) break;
          if (UU >= gU) {
            NU._rebuildHook = pU, LU = !0, KU = !0;
            break
          }
        }
        xU = !0
      } finally {
        if (WU && (NU._renderables.sort(aU), NU._renderableVersion++, NU._materialEpoch++, NU._built && NU._frameGraph.build()), void 0 === uU && xU && !KU && (NU._lightListVersion ?? 0) === dU) {
          const UU = NU._pendingTopologyRetirements?.splice(0);
          UU?.length && oU(UU), LU || (NU._rebuildHook = void 0)
        }
      }
      async function eU() {
        for (const [UU, tU] of NU._groups) {
          if (void 0 !== uU && UU._materialFamily !== uU) continue;
          if (0 === tU.length) {
            (tU.o || tU.r) && (CU(UU, tU), WU = !0);
            continue
          }
          const aU = NU._runtimeBuilds;
          await (aU?.wait(tU));
          let gU = !1;
          const nU = async () => {
            const uU = NU._runtimeBuilds,
              FU = [...tU].filter((uU => NU.meshes.includes(uU) && uU.material?._buildGroup === UU));
            if (0 === FU.length) return void CU(UU, tU);
            const pU = !!tU.r,
              nU = NU._disposables.length,
              dU = new Map,
              AU = new Map(FU.map((UU => [UU, UU.material])));
            for (const UU of FU) {
              const FU = NU._meshDisposables.get(UU);
              FU && (dU.set(UU, FU), NU._meshDisposables.delete(UU), uU?.holdPendingDisposers(UU, FU))
            }
            let WU, KU;
            NU._p = UU => (KU = UU, !0);
            try {
              WU = await UU(NU, FU)
            } catch (sU) {
              KU?.[1]();
              for (const aU of FU) {
                const FU = dU.get(aU),
                  gU = NU._meshDisposables.get(aU);
                if (gU && gU !== FU)
                  for (const UU of gU) UU();
                const pU = NU.meshes.includes(aU) && aU.material === AU.get(aU) && aU.material?._buildGroup === UU && tU.includes(aU);
                FU && pU ? NU._meshDisposables.set(aU, FU) : (NU._meshDisposables.delete(aU), FU && oU(FU)), FU && uU?.releasePendingDisposers(aU, FU)
              }
              throw sU
            } finally {
              delete NU._p
            }
            if (NU._z || aU?._d()) {
              KU?.[1]();
              for (const uU of FU) {
                const UU = NU._meshDisposables.get(uU),
                  FU = dU.get(uU);
                if (UU && UU !== FU)
                  for (const uU of UU) uU();
                NU._meshDisposables.delete(uU)
              }
              for (const uU of NU._disposables.splice(0)) uU();
              const UU = [...dU.values()].flat();
              oU(UU);
              for (const [FU, tU] of dU) uU?.releasePendingDisposers(FU, tU);
              return
            }
            KU?.[0](), UU._rebuildSingle = WU.rebuildSingle, tU.r = NU._runtimeBuilds?.base(UU, WU.rebuildSingle) ?? WU.rebuildSingle, "pbr" === UU._materialFamily && WU._G && (tU._w = null), pU && vU(NU, nU);
            const xU = new Set(FU.filter((uU => NU.meshes.includes(uU) && uU.material === AU.get(uU) && uU.material?._buildGroup === UU && tU.includes(uU))));
            if (xU.size !== FU.length && WU.renderables.some((UU => !UU.mesh))) {
              for (const UU of FU) {
                const FU = NU._meshDisposables.get(UU),
                  tU = dU.get(UU);
                if (FU && FU !== tU)
                  for (const UU of FU) UU();
                tU && NU.meshes.includes(UU) ? NU._meshDisposables.set(UU, tU) : (NU._meshDisposables.delete(UU), tU && oU(tU)), tU && uU?.releasePendingDisposers(UU, tU)
              }
              return void(gU = !0)
            }
            const LU = new Set;
            for (const UU of FU)
              if (xU.has(UU)) LU.add(UU.material), NU._runtimeBuilds?.reset(UU);
              else {
                const FU = dU.get(UU),
                  tU = NU._meshDisposables.get(UU);
                if (tU && tU !== FU)
                  for (const UU of tU) UU();
                FU && NU.meshes.includes(UU) ? (NU._meshDisposables.set(UU, FU), dU.delete(UU), uU?.releasePendingDisposers(UU, FU)) : NU._meshDisposables.delete(UU)
              } for (const UU of LU) UU._csmGen = (UU._csmGen ?? 0) + 1;
            const eU = tU.o,
              bU = eU?.length ? new Set(eU) : null;
            for (let UU = NU._renderables.length - 1; UU >= 0; UU--) {
              const uU = NU._renderables[UU];
              (xU.has(uU.mesh) || bU?.has(uU)) && NU._renderables.splice(UU, 1)
            }
            const qU = WU.renderables.filter((UU => !UU.mesh || xU.has(UU.mesh)));
            NU._renderables.push(...qU), tU.o = qU;
            const iU = [...dU.values()].flat();
            oU(iU);
            for (const [UU, tU] of dU) uU?.releasePendingDisposers(UU, tU)
          }, {
            X: dU
          } = await Promise.resolve().then((() => FU(67449))), AU = 3;
          for (let uU = 1;; uU++) {
            if (gU = !1, await dU(NU, UU, nU), NU._z || aU?._d()) return void(KU = !0);
            if (!gU) break;
            if (uU >= AU) {
              CU(UU, tU), NU._rebuildHook = pU, LU = !0, KU = !0;
              break
            }
          }
          gU ? WU = !0 : WU = !0
        }
      }

      function bU(UU) {
        for (const uU of UU.meshes) {
          const FU = uU.material?._buildGroup;
          if (FU && !UU._groups.get(FU)?.includes(uU)) return !0
        }
        return !1
      }

      function qU(UU) {
        const uU = new Map;
        for (const FU of UU.meshes) {
          const UU = FU.material?._buildGroup;
          if (!UU) continue;
          const tU = uU.get(UU);
          tU ? tU.push(FU) : uU.set(UU, [FU])
        }
        for (const [FU, tU] of UU._groups) {
          const UU = uU.get(FU) ?? [];
          (tU.length !== UU.length || UU.some(((UU, uU) => tU[uU] !== UU))) && (tU.length = 0, tU.push(...UU)), uU.delete(FU)
        }
        for (const [FU, tU] of uU) {
          const uU = tU;
          UU._groups.set(FU, uU)
        }
      }

      function CU(UU, uU) {
        const FU = uU.o;
        if (FU?.length) {
          const UU = new Set(FU);
          for (let uU = NU._renderables.length - 1; uU >= 0; uU--) UU.has(NU._renderables[uU]) && NU._renderables.splice(uU, 1)
        }
        uU.o = void 0, uU.r = void 0, NU._runtimeBuilds?.dropBase(UU), NU._rebuildHook = pU, LU = !0
      }

      function vU(UU, uU) {
        const FU = new Set(UU._disposables.slice(0, uU));
        for (let tU = UU._disposables.length - 1; tU >= uU; tU--) FU.has(UU._disposables[tU]) && UU._disposables.splice(tU, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);