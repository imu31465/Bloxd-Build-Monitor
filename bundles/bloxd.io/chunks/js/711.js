export const id = 711;
export const ids = [711];
export const modules = {
  65508: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      rebuildScenePbrPipelines: () => PJ,
      rebuildSceneRenderables: () => xJ
    });
    var eJ = cJ(54298),
      sJ = (JJ, ZJ) => JJ.order - ZJ.order,
      nJ = 8,
      WJ = JJ => xJ(JJ);
    async function PJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await FJ(JJ, "pbr", ZJ)
    }
    async function xJ(JJ) {
      await FJ(JJ, void 0, !1)
    }
    async function FJ(JJ, ZJ, PJ) {
      const xJ = JJ;
      if (!xJ._built && !PJ) return;
      const FJ = xJ._lightListVersion ?? 0,
        iJ = xJ.surface.engine,
        hJ = JJ => {
          xJ._z ? JJ.forEach((JJ => JJ())) : (0, eJ.c)(iJ, (() => JJ.forEach((JJ => JJ()))))
        };
      let SJ = !1,
        RJ = !1,
        CJ = !1,
        tJ = !1;
      try {
        for (let JJ = 1;; JJ++) {
          if (void 0 !== ZJ) {
            await gJ();
            break
          }
          if (qJ(xJ), await gJ(), !pJ(xJ)) break;
          if (JJ >= nJ) {
            xJ._rebuildHook = WJ, tJ = !0, RJ = !0;
            break
          }
        }
        CJ = !0
      } finally {
        if (SJ && (xJ._renderables.sort(sJ), xJ._renderableVersion++, xJ._materialEpoch++, xJ._built && xJ._frameGraph.build()), void 0 === ZJ && CJ && !RJ && (xJ._lightListVersion ?? 0) === FJ) {
          const JJ = xJ._pendingTopologyRetirements?.splice(0);
          JJ?.length && hJ(JJ), tJ || (xJ._rebuildHook = void 0)
        }
      }
      async function gJ() {
        for (const [JJ, eJ] of xJ._groups) {
          if (void 0 !== ZJ && JJ._materialFamily !== ZJ) continue;
          if (0 === eJ.length) {
            (eJ.o || eJ.r) && (jJ(JJ, eJ), SJ = !0);
            continue
          }
          const sJ = xJ._runtimeBuilds;
          await (sJ?.wait(eJ));
          let nJ = !1;
          const PJ = async () => {
            const ZJ = xJ._runtimeBuilds,
              cJ = [...eJ].filter((ZJ => xJ.meshes.includes(ZJ) && ZJ.material?._buildGroup === JJ));
            if (0 === cJ.length) return void jJ(JJ, eJ);
            const WJ = !!eJ.r,
              PJ = xJ._disposables.length,
              FJ = new Map,
              iJ = new Map(cJ.map((JJ => [JJ, JJ.material])));
            for (const JJ of cJ) {
              const cJ = xJ._meshDisposables.get(JJ);
              cJ && (FJ.set(JJ, cJ), xJ._meshDisposables.delete(JJ), ZJ?.holdPendingDisposers(JJ, cJ))
            }
            let SJ, RJ;
            xJ._p = JJ => (RJ = JJ, !0);
            try {
              SJ = await JJ(xJ, cJ)
            } catch (LJ) {
              RJ?.[1]();
              for (const sJ of cJ) {
                const cJ = FJ.get(sJ),
                  nJ = xJ._meshDisposables.get(sJ);
                if (nJ && nJ !== cJ)
                  for (const JJ of nJ) JJ();
                const WJ = xJ.meshes.includes(sJ) && sJ.material === iJ.get(sJ) && sJ.material?._buildGroup === JJ && eJ.includes(sJ);
                cJ && WJ ? xJ._meshDisposables.set(sJ, cJ) : (xJ._meshDisposables.delete(sJ), cJ && hJ(cJ)), cJ && ZJ?.releasePendingDisposers(sJ, cJ)
              }
              throw LJ
            } finally {
              delete xJ._p
            }
            if (xJ._z || sJ?._d()) {
              RJ?.[1]();
              for (const ZJ of cJ) {
                const JJ = xJ._meshDisposables.get(ZJ),
                  cJ = FJ.get(ZJ);
                if (JJ && JJ !== cJ)
                  for (const ZJ of JJ) ZJ();
                xJ._meshDisposables.delete(ZJ)
              }
              for (const ZJ of xJ._disposables.splice(0)) ZJ();
              const JJ = [...FJ.values()].flat();
              hJ(JJ);
              for (const [cJ, eJ] of FJ) ZJ?.releasePendingDisposers(cJ, eJ);
              return
            }
            RJ?.[0](), JJ._rebuildSingle = SJ.rebuildSingle, eJ.r = xJ._runtimeBuilds?.base(JJ, SJ.rebuildSingle) ?? SJ.rebuildSingle, "pbr" === JJ._materialFamily && SJ._G && (eJ._w = null), WJ && IJ(xJ, PJ);
            const CJ = new Set(cJ.filter((ZJ => xJ.meshes.includes(ZJ) && ZJ.material === iJ.get(ZJ) && ZJ.material?._buildGroup === JJ && eJ.includes(ZJ))));
            if (CJ.size !== cJ.length && SJ.renderables.some((JJ => !JJ.mesh))) {
              for (const JJ of cJ) {
                const cJ = xJ._meshDisposables.get(JJ),
                  eJ = FJ.get(JJ);
                if (cJ && cJ !== eJ)
                  for (const JJ of cJ) JJ();
                eJ && xJ.meshes.includes(JJ) ? xJ._meshDisposables.set(JJ, eJ) : (xJ._meshDisposables.delete(JJ), eJ && hJ(eJ)), eJ && ZJ?.releasePendingDisposers(JJ, eJ)
              }
              return void(nJ = !0)
            }
            const tJ = new Set;
            for (const JJ of cJ)
              if (CJ.has(JJ)) tJ.add(JJ.material), xJ._runtimeBuilds?.reset(JJ);
              else {
                const cJ = FJ.get(JJ),
                  eJ = xJ._meshDisposables.get(JJ);
                if (eJ && eJ !== cJ)
                  for (const JJ of eJ) JJ();
                cJ && xJ.meshes.includes(JJ) ? (xJ._meshDisposables.set(JJ, cJ), FJ.delete(JJ), ZJ?.releasePendingDisposers(JJ, cJ)) : xJ._meshDisposables.delete(JJ)
              } for (const JJ of tJ) JJ._csmGen = (JJ._csmGen ?? 0) + 1;
            const gJ = eJ.o,
              pJ = gJ?.length ? new Set(gJ) : null;
            for (let JJ = xJ._renderables.length - 1; JJ >= 0; JJ--) {
              const ZJ = xJ._renderables[JJ];
              (CJ.has(ZJ.mesh) || pJ?.has(ZJ)) && xJ._renderables.splice(JJ, 1)
            }
            const qJ = SJ.renderables.filter((JJ => !JJ.mesh || CJ.has(JJ.mesh)));
            xJ._renderables.push(...qJ), eJ.o = qJ;
            const wJ = [...FJ.values()].flat();
            hJ(wJ);
            for (const [JJ, eJ] of FJ) ZJ?.releasePendingDisposers(JJ, eJ)
          }, {
            X: FJ
          } = await Promise.resolve().then((() => cJ(64995))), iJ = 3;
          for (let ZJ = 1;; ZJ++) {
            if (nJ = !1, await FJ(xJ, JJ, PJ), xJ._z || sJ?._d()) return void(RJ = !0);
            if (!nJ) break;
            if (ZJ >= iJ) {
              jJ(JJ, eJ), xJ._rebuildHook = WJ, tJ = !0, RJ = !0;
              break
            }
          }
          nJ ? SJ = !0 : SJ = !0
        }
      }

      function pJ(JJ) {
        for (const ZJ of JJ.meshes) {
          const cJ = ZJ.material?._buildGroup;
          if (cJ && !JJ._groups.get(cJ)?.includes(ZJ)) return !0
        }
        return !1
      }

      function qJ(JJ) {
        const ZJ = new Map;
        for (const cJ of JJ.meshes) {
          const JJ = cJ.material?._buildGroup;
          if (!JJ) continue;
          const eJ = ZJ.get(JJ);
          eJ ? eJ.push(cJ) : ZJ.set(JJ, [cJ])
        }
        for (const [cJ, eJ] of JJ._groups) {
          const JJ = ZJ.get(cJ) ?? [];
          (eJ.length !== JJ.length || JJ.some(((JJ, ZJ) => eJ[ZJ] !== JJ))) && (eJ.length = 0, eJ.push(...JJ)), ZJ.delete(cJ)
        }
        for (const [cJ, eJ] of ZJ) {
          const ZJ = eJ;
          JJ._groups.set(cJ, ZJ)
        }
      }

      function jJ(JJ, ZJ) {
        const cJ = ZJ.o;
        if (cJ?.length) {
          const JJ = new Set(cJ);
          for (let ZJ = xJ._renderables.length - 1; ZJ >= 0; ZJ--) JJ.has(xJ._renderables[ZJ]) && xJ._renderables.splice(ZJ, 1)
        }
        ZJ.o = void 0, ZJ.r = void 0, xJ._runtimeBuilds?.dropBase(JJ), xJ._rebuildHook = WJ, tJ = !0
      }

      function IJ(JJ, ZJ) {
        const cJ = new Set(JJ._disposables.slice(0, ZJ));
        for (let eJ = JJ._disposables.length - 1; eJ >= ZJ; eJ--) cJ.has(JJ._disposables[eJ]) && JJ._disposables.splice(eJ, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);