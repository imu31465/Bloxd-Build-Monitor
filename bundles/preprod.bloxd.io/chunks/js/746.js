export const id = 746;
export const ids = [746];
export const modules = {
  67765: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      rebuildScenePbrPipelines: () => gI,
      rebuildSceneRenderables: () => MI
    });
    var WI = sI(56615),
      QI = (II, RI) => II.order - RI.order,
      TI = 8,
      eI = II => MI(II);
    async function gI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await OI(II, "pbr", RI)
    }
    async function MI(II) {
      await OI(II, void 0, !1)
    }
    async function OI(II, RI, gI) {
      const MI = II;
      if (!MI._built && !gI) return;
      const OI = MI._lightListVersion ?? 0,
        lI = MI.surface.engine,
        AI = II => {
          MI._z ? II.forEach((II => II())) : (0, WI.h)(lI, (() => II.forEach((II => II()))))
        };
      let cI = !1,
        zI = !1,
        JI = !1,
        qI = !1;
      try {
        for (let II = 1;; II++) {
          if (void 0 !== RI) {
            await XI();
            break
          }
          if (EI(MI), await XI(), !wI(MI)) break;
          if (II >= TI) {
            MI._rebuildHook = eI, qI = !0, zI = !0;
            break
          }
        }
        JI = !0
      } finally {
        if (cI && (MI._renderables.sort(QI), MI._renderableVersion++, MI._materialEpoch++, MI._built && MI._frameGraph.build()), void 0 === RI && JI && !zI && (MI._lightListVersion ?? 0) === OI) {
          const II = MI._pendingTopologyRetirements?.splice(0);
          II?.length && AI(II), qI || (MI._rebuildHook = void 0)
        }
      }
      async function XI() {
        for (const [II, WI] of MI._groups) {
          if (void 0 !== RI && II._materialFamily !== RI) continue;
          if (0 === WI.length) {
            (WI.o || WI.r) && (kI(II, WI), cI = !0);
            continue
          }
          const QI = MI._runtimeBuilds;
          await (QI?.wait(WI));
          let TI = !1;
          const gI = async () => {
            const RI = MI._runtimeBuilds,
              sI = [...WI].filter((RI => MI.meshes.includes(RI) && RI.material?._buildGroup === II));
            if (0 === sI.length) return void kI(II, WI);
            const eI = !!WI.r,
              gI = MI._disposables.length,
              OI = new Map,
              lI = new Map(sI.map((II => [II, II.material])));
            for (const II of sI) {
              const sI = MI._meshDisposables.get(II);
              sI && (OI.set(II, sI), MI._meshDisposables.delete(II), RI?.holdPendingDisposers(II, sI))
            }
            let cI, zI;
            MI._p = II => (zI = II, !0);
            try {
              cI = await II(MI, sI)
            } catch (SI) {
              zI?.[1]();
              for (const QI of sI) {
                const sI = OI.get(QI),
                  TI = MI._meshDisposables.get(QI);
                if (TI && TI !== sI)
                  for (const II of TI) II();
                const eI = MI.meshes.includes(QI) && QI.material === lI.get(QI) && QI.material?._buildGroup === II && WI.includes(QI);
                sI && eI ? MI._meshDisposables.set(QI, sI) : (MI._meshDisposables.delete(QI), sI && AI(sI)), sI && RI?.releasePendingDisposers(QI, sI)
              }
              throw SI
            } finally {
              delete MI._p
            }
            if (MI._z || QI?._d()) {
              zI?.[1]();
              for (const RI of sI) {
                const II = MI._meshDisposables.get(RI),
                  sI = OI.get(RI);
                if (II && II !== sI)
                  for (const RI of II) RI();
                MI._meshDisposables.delete(RI)
              }
              for (const RI of MI._disposables.splice(0)) RI();
              const II = [...OI.values()].flat();
              AI(II);
              for (const [sI, WI] of OI) RI?.releasePendingDisposers(sI, WI);
              return
            }
            zI?.[0](), II._rebuildSingle = cI.rebuildSingle, WI.r = MI._runtimeBuilds?.base(II, cI.rebuildSingle) ?? cI.rebuildSingle, "pbr" === II._materialFamily && cI._G && (WI._w = null), eI && bI(MI, gI);
            const JI = new Set(sI.filter((RI => MI.meshes.includes(RI) && RI.material === lI.get(RI) && RI.material?._buildGroup === II && WI.includes(RI))));
            if (JI.size !== sI.length && cI.renderables.some((II => !II.mesh))) {
              for (const II of sI) {
                const sI = MI._meshDisposables.get(II),
                  WI = OI.get(II);
                if (sI && sI !== WI)
                  for (const II of sI) II();
                WI && MI.meshes.includes(II) ? MI._meshDisposables.set(II, WI) : (MI._meshDisposables.delete(II), WI && AI(WI)), WI && RI?.releasePendingDisposers(II, WI)
              }
              return void(TI = !0)
            }
            const qI = new Set;
            for (const II of sI)
              if (JI.has(II)) qI.add(II.material), MI._runtimeBuilds?.reset(II);
              else {
                const sI = OI.get(II),
                  WI = MI._meshDisposables.get(II);
                if (WI && WI !== sI)
                  for (const II of WI) II();
                sI && MI.meshes.includes(II) ? (MI._meshDisposables.set(II, sI), OI.delete(II), RI?.releasePendingDisposers(II, sI)) : MI._meshDisposables.delete(II)
              } for (const II of qI) II._csmGen = (II._csmGen ?? 0) + 1;
            const XI = WI.o,
              wI = XI?.length ? new Set(XI) : null;
            for (let II = MI._renderables.length - 1; II >= 0; II--) {
              const RI = MI._renderables[II];
              (JI.has(RI.mesh) || wI?.has(RI)) && MI._renderables.splice(II, 1)
            }
            const EI = cI.renderables.filter((II => !II.mesh || JI.has(II.mesh)));
            MI._renderables.push(...EI), WI.o = EI;
            const xI = [...OI.values()].flat();
            AI(xI);
            for (const [II, WI] of OI) RI?.releasePendingDisposers(II, WI)
          }, {
            X: OI
          } = await Promise.resolve().then((() => sI(67209))), lI = 3;
          for (let RI = 1;; RI++) {
            if (TI = !1, await OI(MI, II, gI), MI._z || QI?._d()) return void(zI = !0);
            if (!TI) break;
            if (RI >= lI) {
              kI(II, WI), MI._rebuildHook = eI, qI = !0, zI = !0;
              break
            }
          }
          TI ? cI = !0 : cI = !0
        }
      }

      function wI(II) {
        for (const RI of II.meshes) {
          const sI = RI.material?._buildGroup;
          if (sI && !II._groups.get(sI)?.includes(RI)) return !0
        }
        return !1
      }

      function EI(II) {
        const RI = new Map;
        for (const sI of II.meshes) {
          const II = sI.material?._buildGroup;
          if (!II) continue;
          const WI = RI.get(II);
          WI ? WI.push(sI) : RI.set(II, [sI])
        }
        for (const [sI, WI] of II._groups) {
          const II = RI.get(sI) ?? [];
          (WI.length !== II.length || II.some(((II, RI) => WI[RI] !== II))) && (WI.length = 0, WI.push(...II)), RI.delete(sI)
        }
        for (const [sI, WI] of RI) {
          const RI = WI;
          II._groups.set(sI, RI)
        }
      }

      function kI(II, RI) {
        const sI = RI.o;
        if (sI?.length) {
          const II = new Set(sI);
          for (let RI = MI._renderables.length - 1; RI >= 0; RI--) II.has(MI._renderables[RI]) && MI._renderables.splice(RI, 1)
        }
        RI.o = void 0, RI.r = void 0, MI._runtimeBuilds?.dropBase(II), MI._rebuildHook = eI, qI = !0
      }

      function bI(II, RI) {
        const sI = new Set(II._disposables.slice(0, RI));
        for (let WI = II._disposables.length - 1; WI >= RI; WI--) sI.has(II._disposables[WI]) && II._disposables.splice(WI, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);