export const id = 728;
export const ids = [728];
export const modules = {
  66477: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      rebuildScenePbrPipelines: () => SV,
      rebuildSceneRenderables: () => gV
    });
    var tV = PV(55492),
      pV = (VV, XV) => VV.order - XV.order,
      fV = 8,
      IV = VV => gV(VV);
    async function SV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await jV(VV, "pbr", XV)
    }
    async function gV(VV) {
      await jV(VV, void 0, !1)
    }
    async function jV(VV, XV, SV) {
      const gV = VV;
      if (!gV._built && !SV) return;
      const jV = gV._lightListVersion ?? 0,
        ZV = gV.surface.engine,
        cV = VV => {
          gV._z ? VV.forEach((VV => VV())) : (0, tV.f)(ZV, (() => VV.forEach((VV => VV()))))
        };
      let bV = !1,
        kV = !1,
        LV = !1,
        TV = !1;
      try {
        for (let VV = 1;; VV++) {
          if (void 0 !== XV) {
            await wV();
            break
          }
          if (eV(gV), await wV(), !nV(gV)) break;
          if (VV >= fV) {
            gV._rebuildHook = IV, TV = !0, kV = !0;
            break
          }
        }
        LV = !0
      } finally {
        if (bV && (gV._renderables.sort(pV), gV._renderableVersion++, gV._materialEpoch++, gV._built && gV._frameGraph.build()), void 0 === XV && LV && !kV && (gV._lightListVersion ?? 0) === jV) {
          const VV = gV._pendingTopologyRetirements?.splice(0);
          VV?.length && cV(VV), TV || (gV._rebuildHook = void 0)
        }
      }
      async function wV() {
        for (const [VV, tV] of gV._groups) {
          if (void 0 !== XV && VV._materialFamily !== XV) continue;
          if (0 === tV.length) {
            (tV.o || tV.r) && (sV(VV, tV), bV = !0);
            continue
          }
          const pV = gV._runtimeBuilds;
          await (pV?.wait(tV));
          let fV = !1;
          const SV = async () => {
            const XV = gV._runtimeBuilds,
              PV = [...tV].filter((XV => gV.meshes.includes(XV) && XV.material?._buildGroup === VV));
            if (0 === PV.length) return void sV(VV, tV);
            const IV = !!tV.r,
              SV = gV._disposables.length,
              jV = new Map,
              ZV = new Map(PV.map((VV => [VV, VV.material])));
            for (const VV of PV) {
              const PV = gV._meshDisposables.get(VV);
              PV && (jV.set(VV, PV), gV._meshDisposables.delete(VV), XV?.holdPendingDisposers(VV, PV))
            }
            let bV, kV;
            gV._p = VV => (kV = VV, !0);
            try {
              bV = await VV(gV, PV)
            } catch (CV) {
              kV?.[1]();
              for (const pV of PV) {
                const PV = jV.get(pV),
                  fV = gV._meshDisposables.get(pV);
                if (fV && fV !== PV)
                  for (const VV of fV) VV();
                const IV = gV.meshes.includes(pV) && pV.material === ZV.get(pV) && pV.material?._buildGroup === VV && tV.includes(pV);
                PV && IV ? gV._meshDisposables.set(pV, PV) : (gV._meshDisposables.delete(pV), PV && cV(PV)), PV && XV?.releasePendingDisposers(pV, PV)
              }
              throw CV
            } finally {
              delete gV._p
            }
            if (gV._z || pV?._d()) {
              kV?.[1]();
              for (const XV of PV) {
                const VV = gV._meshDisposables.get(XV),
                  PV = jV.get(XV);
                if (VV && VV !== PV)
                  for (const XV of VV) XV();
                gV._meshDisposables.delete(XV)
              }
              for (const XV of gV._disposables.splice(0)) XV();
              const VV = [...jV.values()].flat();
              cV(VV);
              for (const [PV, tV] of jV) XV?.releasePendingDisposers(PV, tV);
              return
            }
            kV?.[0](), VV._rebuildSingle = bV.rebuildSingle, tV.r = gV._runtimeBuilds?.base(VV, bV.rebuildSingle) ?? bV.rebuildSingle, "pbr" === VV._materialFamily && bV._G && (tV._w = null), IV && YV(gV, SV);
            const LV = new Set(PV.filter((XV => gV.meshes.includes(XV) && XV.material === ZV.get(XV) && XV.material?._buildGroup === VV && tV.includes(XV))));
            if (LV.size !== PV.length && bV.renderables.some((VV => !VV.mesh))) {
              for (const VV of PV) {
                const PV = gV._meshDisposables.get(VV),
                  tV = jV.get(VV);
                if (PV && PV !== tV)
                  for (const VV of PV) VV();
                tV && gV.meshes.includes(VV) ? gV._meshDisposables.set(VV, tV) : (gV._meshDisposables.delete(VV), tV && cV(tV)), tV && XV?.releasePendingDisposers(VV, tV)
              }
              return void(fV = !0)
            }
            const TV = new Set;
            for (const VV of PV)
              if (LV.has(VV)) TV.add(VV.material), gV._runtimeBuilds?.reset(VV);
              else {
                const PV = jV.get(VV),
                  tV = gV._meshDisposables.get(VV);
                if (tV && tV !== PV)
                  for (const VV of tV) VV();
                PV && gV.meshes.includes(VV) ? (gV._meshDisposables.set(VV, PV), jV.delete(VV), XV?.releasePendingDisposers(VV, PV)) : gV._meshDisposables.delete(VV)
              } for (const VV of TV) VV._csmGen = (VV._csmGen ?? 0) + 1;
            const wV = tV.o,
              nV = wV?.length ? new Set(wV) : null;
            for (let VV = gV._renderables.length - 1; VV >= 0; VV--) {
              const XV = gV._renderables[VV];
              (LV.has(XV.mesh) || nV?.has(XV)) && gV._renderables.splice(VV, 1)
            }
            const eV = bV.renderables.filter((VV => !VV.mesh || LV.has(VV.mesh)));
            gV._renderables.push(...eV), tV.o = eV;
            const UV = [...jV.values()].flat();
            cV(UV);
            for (const [VV, tV] of jV) XV?.releasePendingDisposers(VV, tV)
          }, {
            X: jV
          } = await Promise.resolve().then((() => PV(65991))), ZV = 3;
          for (let XV = 1;; XV++) {
            if (fV = !1, await jV(gV, VV, SV), gV._z || pV?._d()) return void(kV = !0);
            if (!fV) break;
            if (XV >= ZV) {
              sV(VV, tV), gV._rebuildHook = IV, TV = !0, kV = !0;
              break
            }
          }
          fV ? bV = !0 : bV = !0
        }
      }

      function nV(VV) {
        for (const XV of VV.meshes) {
          const PV = XV.material?._buildGroup;
          if (PV && !VV._groups.get(PV)?.includes(XV)) return !0
        }
        return !1
      }

      function eV(VV) {
        const XV = new Map;
        for (const PV of VV.meshes) {
          const VV = PV.material?._buildGroup;
          if (!VV) continue;
          const tV = XV.get(VV);
          tV ? tV.push(PV) : XV.set(VV, [PV])
        }
        for (const [PV, tV] of VV._groups) {
          const VV = XV.get(PV) ?? [];
          (tV.length !== VV.length || VV.some(((VV, XV) => tV[XV] !== VV))) && (tV.length = 0, tV.push(...VV)), XV.delete(PV)
        }
        for (const [PV, tV] of XV) {
          const XV = tV;
          VV._groups.set(PV, XV)
        }
      }

      function sV(VV, XV) {
        const PV = XV.o;
        if (PV?.length) {
          const VV = new Set(PV);
          for (let XV = gV._renderables.length - 1; XV >= 0; XV--) VV.has(gV._renderables[XV]) && gV._renderables.splice(XV, 1)
        }
        XV.o = void 0, XV.r = void 0, gV._runtimeBuilds?.dropBase(VV), gV._rebuildHook = IV, TV = !0
      }

      function YV(VV, XV) {
        const PV = new Set(VV._disposables.slice(0, XV));
        for (let tV = VV._disposables.length - 1; tV >= XV; tV--) PV.has(VV._disposables[tV]) && VV._disposables.splice(tV, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);