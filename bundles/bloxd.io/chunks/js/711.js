export const id = 711;
export const ids = [711];
export const modules = {
  65420: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      rebuildScenePbrPipelines: () => oX,
      rebuildSceneRenderables: () => iX
    });
    var fX = CX(54105),
      aX = (XX, RX) => XX.order - RX.order,
      nX = 8,
      AX = XX => iX(XX);
    async function oX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await LX(XX, "pbr", RX)
    }
    async function iX(XX) {
      await LX(XX, void 0, !1)
    }
    async function LX(XX, RX, oX) {
      const iX = XX;
      if (!iX._built && !oX) return;
      const LX = iX._lightListVersion ?? 0,
        cX = iX.surface.engine,
        dX = XX => {
          iX._z ? XX.forEach((XX => XX())) : (0, fX.d)(cX, (() => XX.forEach((XX => XX()))))
        };
      let hX = !1,
        PX = !1,
        GX = !1,
        NX = !1;
      try {
        for (let XX = 1;; XX++) {
          if (void 0 !== RX) {
            await eX();
            break
          }
          if (QX(iX), await eX(), !bX(iX)) break;
          if (XX >= nX) {
            iX._rebuildHook = AX, NX = !0, PX = !0;
            break
          }
        }
        GX = !0
      } finally {
        if (hX && (iX._renderables.sort(aX), iX._renderableVersion++, iX._materialEpoch++, iX._built && iX._frameGraph.build()), void 0 === RX && GX && !PX && (iX._lightListVersion ?? 0) === LX) {
          const XX = iX._pendingTopologyRetirements?.splice(0);
          XX?.length && dX(XX), NX || (iX._rebuildHook = void 0)
        }
      }
      async function eX() {
        for (const [XX, fX] of iX._groups) {
          if (void 0 !== RX && XX._materialFamily !== RX) continue;
          if (0 === fX.length) {
            (fX.o || fX.r) && (TX(XX, fX), hX = !0);
            continue
          }
          const aX = iX._runtimeBuilds;
          await (aX?.wait(fX));
          let nX = !1;
          const oX = async () => {
            const RX = iX._runtimeBuilds,
              CX = [...fX].filter((RX => iX.meshes.includes(RX) && RX.material?._buildGroup === XX));
            if (0 === CX.length) return void TX(XX, fX);
            const AX = !!fX.r,
              oX = iX._disposables.length,
              LX = new Map,
              cX = new Map(CX.map((XX => [XX, XX.material])));
            for (const XX of CX) {
              const CX = iX._meshDisposables.get(XX);
              CX && (LX.set(XX, CX), iX._meshDisposables.delete(XX), RX?.holdPendingDisposers(XX, CX))
            }
            let hX, PX;
            iX._p = XX => (PX = XX, !0);
            try {
              hX = await XX(iX, CX)
            } catch (SX) {
              PX?.[1]();
              for (const aX of CX) {
                const CX = LX.get(aX),
                  nX = iX._meshDisposables.get(aX);
                if (nX && nX !== CX)
                  for (const XX of nX) XX();
                const AX = iX.meshes.includes(aX) && aX.material === cX.get(aX) && aX.material?._buildGroup === XX && fX.includes(aX);
                CX && AX ? iX._meshDisposables.set(aX, CX) : (iX._meshDisposables.delete(aX), CX && dX(CX)), CX && RX?.releasePendingDisposers(aX, CX)
              }
              throw SX
            } finally {
              delete iX._p
            }
            if (iX._z || aX?._d()) {
              PX?.[1]();
              for (const RX of CX) {
                const XX = iX._meshDisposables.get(RX),
                  CX = LX.get(RX);
                if (XX && XX !== CX)
                  for (const RX of XX) RX();
                iX._meshDisposables.delete(RX)
              }
              for (const RX of iX._disposables.splice(0)) RX();
              const XX = [...LX.values()].flat();
              dX(XX);
              for (const [CX, fX] of LX) RX?.releasePendingDisposers(CX, fX);
              return
            }
            PX?.[0](), XX._rebuildSingle = hX.rebuildSingle, fX.r = iX._runtimeBuilds?.base(XX, hX.rebuildSingle) ?? hX.rebuildSingle, "pbr" === XX._materialFamily && hX._G && (fX._w = null), AX && uX(iX, oX);
            const GX = new Set(CX.filter((RX => iX.meshes.includes(RX) && RX.material === cX.get(RX) && RX.material?._buildGroup === XX && fX.includes(RX))));
            if (GX.size !== CX.length && hX.renderables.some((XX => !XX.mesh))) {
              for (const XX of CX) {
                const CX = iX._meshDisposables.get(XX),
                  fX = LX.get(XX);
                if (CX && CX !== fX)
                  for (const XX of CX) XX();
                fX && iX.meshes.includes(XX) ? iX._meshDisposables.set(XX, fX) : (iX._meshDisposables.delete(XX), fX && dX(fX)), fX && RX?.releasePendingDisposers(XX, fX)
              }
              return void(nX = !0)
            }
            const NX = new Set;
            for (const XX of CX)
              if (GX.has(XX)) NX.add(XX.material), iX._runtimeBuilds?.reset(XX);
              else {
                const CX = LX.get(XX),
                  fX = iX._meshDisposables.get(XX);
                if (fX && fX !== CX)
                  for (const XX of fX) XX();
                CX && iX.meshes.includes(XX) ? (iX._meshDisposables.set(XX, CX), LX.delete(XX), RX?.releasePendingDisposers(XX, CX)) : iX._meshDisposables.delete(XX)
              } for (const XX of NX) XX._csmGen = (XX._csmGen ?? 0) + 1;
            const eX = fX.o,
              bX = eX?.length ? new Set(eX) : null;
            for (let XX = iX._renderables.length - 1; XX >= 0; XX--) {
              const RX = iX._renderables[XX];
              (GX.has(RX.mesh) || bX?.has(RX)) && iX._renderables.splice(XX, 1)
            }
            const QX = hX.renderables.filter((XX => !XX.mesh || GX.has(XX.mesh)));
            iX._renderables.push(...QX), fX.o = QX;
            const jX = [...LX.values()].flat();
            dX(jX);
            for (const [XX, fX] of LX) RX?.releasePendingDisposers(XX, fX)
          }, {
            X: LX
          } = await Promise.resolve().then((() => CX(64895))), cX = 3;
          for (let RX = 1;; RX++) {
            if (nX = !1, await LX(iX, XX, oX), iX._z || aX?._d()) return void(PX = !0);
            if (!nX) break;
            if (RX >= cX) {
              TX(XX, fX), iX._rebuildHook = AX, NX = !0, PX = !0;
              break
            }
          }
          nX ? hX = !0 : hX = !0
        }
      }

      function bX(XX) {
        for (const RX of XX.meshes) {
          const CX = RX.material?._buildGroup;
          if (CX && !XX._groups.get(CX)?.includes(RX)) return !0
        }
        return !1
      }

      function QX(XX) {
        const RX = new Map;
        for (const CX of XX.meshes) {
          const XX = CX.material?._buildGroup;
          if (!XX) continue;
          const fX = RX.get(XX);
          fX ? fX.push(CX) : RX.set(XX, [CX])
        }
        for (const [CX, fX] of XX._groups) {
          const XX = RX.get(CX) ?? [];
          (fX.length !== XX.length || XX.some(((XX, RX) => fX[RX] !== XX))) && (fX.length = 0, fX.push(...XX)), RX.delete(CX)
        }
        for (const [CX, fX] of RX) {
          const RX = fX;
          XX._groups.set(CX, RX)
        }
      }

      function TX(XX, RX) {
        const CX = RX.o;
        if (CX?.length) {
          const XX = new Set(CX);
          for (let RX = iX._renderables.length - 1; RX >= 0; RX--) XX.has(iX._renderables[RX]) && iX._renderables.splice(RX, 1)
        }
        RX.o = void 0, RX.r = void 0, iX._runtimeBuilds?.dropBase(XX), iX._rebuildHook = AX, NX = !0
      }

      function uX(XX, RX) {
        const CX = new Set(XX._disposables.slice(0, RX));
        for (let fX = XX._disposables.length - 1; fX >= RX; fX--) CX.has(XX._disposables[fX]) && XX._disposables.splice(fX, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);