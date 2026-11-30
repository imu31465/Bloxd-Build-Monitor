export const id = 716;
export const ids = [716];
export const modules = {
  65669: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      rebuildScenePbrPipelines: () => KC,
      rebuildSceneRenderables: () => LC
    });
    var oC = lC(54572),
      aC = (CC, DC) => CC.order - DC.order,
      PC = 8,
      AC = CC => LC(CC);
    async function KC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await vC(CC, "pbr", DC)
    }
    async function LC(CC) {
      await vC(CC, void 0, !1)
    }
    async function vC(CC, DC, KC) {
      const LC = CC;
      if (!LC._built && !KC) return;
      const vC = LC._lightListVersion ?? 0,
        bC = LC.surface.engine,
        cC = CC => {
          LC._z ? CC.forEach((CC => CC())) : (0, oC.f)(bC, (() => CC.forEach((CC => CC()))))
        };
      let hC = !1,
        kC = !1,
        QC = !1,
        rC = !1;
      try {
        for (let CC = 1;; CC++) {
          if (void 0 !== DC) {
            await yC();
            break
          }
          if (XC(LC), await yC(), !iC(LC)) break;
          if (CC >= PC) {
            LC._rebuildHook = AC, rC = !0, kC = !0;
            break
          }
        }
        QC = !0
      } finally {
        if (hC && (LC._renderables.sort(aC), LC._renderableVersion++, LC._materialEpoch++, LC._built && LC._frameGraph.build()), void 0 === DC && QC && !kC && (LC._lightListVersion ?? 0) === vC) {
          const CC = LC._pendingTopologyRetirements?.splice(0);
          CC?.length && cC(CC), rC || (LC._rebuildHook = void 0)
        }
      }
      async function yC() {
        for (const [CC, oC] of LC._groups) {
          if (void 0 !== DC && CC._materialFamily !== DC) continue;
          if (0 === oC.length) {
            (oC.o || oC.r) && (RC(CC, oC), hC = !0);
            continue
          }
          const aC = LC._runtimeBuilds;
          await (aC?.wait(oC));
          let PC = !1;
          const KC = async () => {
            const DC = LC._runtimeBuilds,
              lC = [...oC].filter((DC => LC.meshes.includes(DC) && DC.material?._buildGroup === CC));
            if (0 === lC.length) return void RC(CC, oC);
            const AC = !!oC.r,
              KC = LC._disposables.length,
              vC = new Map,
              bC = new Map(lC.map((CC => [CC, CC.material])));
            for (const CC of lC) {
              const lC = LC._meshDisposables.get(CC);
              lC && (vC.set(CC, lC), LC._meshDisposables.delete(CC), DC?.holdPendingDisposers(CC, lC))
            }
            let hC, kC;
            LC._p = CC => (kC = CC, !0);
            try {
              hC = await CC(LC, lC)
            } catch (nC) {
              kC?.[1]();
              for (const aC of lC) {
                const lC = vC.get(aC),
                  PC = LC._meshDisposables.get(aC);
                if (PC && PC !== lC)
                  for (const CC of PC) CC();
                const AC = LC.meshes.includes(aC) && aC.material === bC.get(aC) && aC.material?._buildGroup === CC && oC.includes(aC);
                lC && AC ? LC._meshDisposables.set(aC, lC) : (LC._meshDisposables.delete(aC), lC && cC(lC)), lC && DC?.releasePendingDisposers(aC, lC)
              }
              throw nC
            } finally {
              delete LC._p
            }
            if (LC._z || aC?._d()) {
              kC?.[1]();
              for (const DC of lC) {
                const CC = LC._meshDisposables.get(DC),
                  lC = vC.get(DC);
                if (CC && CC !== lC)
                  for (const DC of CC) DC();
                LC._meshDisposables.delete(DC)
              }
              for (const DC of LC._disposables.splice(0)) DC();
              const CC = [...vC.values()].flat();
              cC(CC);
              for (const [lC, oC] of vC) DC?.releasePendingDisposers(lC, oC);
              return
            }
            kC?.[0](), CC._rebuildSingle = hC.rebuildSingle, oC.r = LC._runtimeBuilds?.base(CC, hC.rebuildSingle) ?? hC.rebuildSingle, "pbr" === CC._materialFamily && hC._G && (oC._w = null), AC && EC(LC, KC);
            const QC = new Set(lC.filter((DC => LC.meshes.includes(DC) && DC.material === bC.get(DC) && DC.material?._buildGroup === CC && oC.includes(DC))));
            if (QC.size !== lC.length && hC.renderables.some((CC => !CC.mesh))) {
              for (const CC of lC) {
                const lC = LC._meshDisposables.get(CC),
                  oC = vC.get(CC);
                if (lC && lC !== oC)
                  for (const CC of lC) CC();
                oC && LC.meshes.includes(CC) ? LC._meshDisposables.set(CC, oC) : (LC._meshDisposables.delete(CC), oC && cC(oC)), oC && DC?.releasePendingDisposers(CC, oC)
              }
              return void(PC = !0)
            }
            const rC = new Set;
            for (const CC of lC)
              if (QC.has(CC)) rC.add(CC.material), LC._runtimeBuilds?.reset(CC);
              else {
                const lC = vC.get(CC),
                  oC = LC._meshDisposables.get(CC);
                if (oC && oC !== lC)
                  for (const CC of oC) CC();
                lC && LC.meshes.includes(CC) ? (LC._meshDisposables.set(CC, lC), vC.delete(CC), DC?.releasePendingDisposers(CC, lC)) : LC._meshDisposables.delete(CC)
              } for (const CC of rC) CC._csmGen = (CC._csmGen ?? 0) + 1;
            const yC = oC.o,
              iC = yC?.length ? new Set(yC) : null;
            for (let CC = LC._renderables.length - 1; CC >= 0; CC--) {
              const DC = LC._renderables[CC];
              (QC.has(DC.mesh) || iC?.has(DC)) && LC._renderables.splice(CC, 1)
            }
            const XC = hC.renderables.filter((CC => !CC.mesh || QC.has(CC.mesh)));
            LC._renderables.push(...XC), oC.o = XC;
            const xC = [...vC.values()].flat();
            cC(xC);
            for (const [CC, oC] of vC) DC?.releasePendingDisposers(CC, oC)
          }, {
            X: vC
          } = await Promise.resolve().then((() => lC(65176))), bC = 3;
          for (let DC = 1;; DC++) {
            if (PC = !1, await vC(LC, CC, KC), LC._z || aC?._d()) return void(kC = !0);
            if (!PC) break;
            if (DC >= bC) {
              RC(CC, oC), LC._rebuildHook = AC, rC = !0, kC = !0;
              break
            }
          }
          PC ? hC = !0 : hC = !0
        }
      }

      function iC(CC) {
        for (const DC of CC.meshes) {
          const lC = DC.material?._buildGroup;
          if (lC && !CC._groups.get(lC)?.includes(DC)) return !0
        }
        return !1
      }

      function XC(CC) {
        const DC = new Map;
        for (const lC of CC.meshes) {
          const CC = lC.material?._buildGroup;
          if (!CC) continue;
          const oC = DC.get(CC);
          oC ? oC.push(lC) : DC.set(CC, [lC])
        }
        for (const [lC, oC] of CC._groups) {
          const CC = DC.get(lC) ?? [];
          (oC.length !== CC.length || CC.some(((CC, DC) => oC[DC] !== CC))) && (oC.length = 0, oC.push(...CC)), DC.delete(lC)
        }
        for (const [lC, oC] of DC) {
          const DC = oC;
          CC._groups.set(lC, DC)
        }
      }

      function RC(CC, DC) {
        const lC = DC.o;
        if (lC?.length) {
          const CC = new Set(lC);
          for (let DC = LC._renderables.length - 1; DC >= 0; DC--) CC.has(LC._renderables[DC]) && LC._renderables.splice(DC, 1)
        }
        DC.o = void 0, DC.r = void 0, LC._runtimeBuilds?.dropBase(CC), LC._rebuildHook = AC, rC = !0
      }

      function EC(CC, DC) {
        const lC = new Set(CC._disposables.slice(0, DC));
        for (let oC = CC._disposables.length - 1; oC >= DC; oC--) lC.has(CC._disposables[oC]) && CC._disposables.splice(oC, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);