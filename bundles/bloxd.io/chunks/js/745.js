export const id = 745;
export const ids = [745];
export const modules = {
  67670: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      rebuildScenePbrPipelines: () => iF,
      rebuildSceneRenderables: () => bF
    });
    var KF = IF(56551),
      sF = (FF, cF) => FF.order - cF.order,
      AF = 8,
      uF = FF => bF(FF);
    async function iF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await oF(FF, "pbr", cF)
    }
    async function bF(FF) {
      await oF(FF, void 0, !1)
    }
    async function oF(FF, cF, iF) {
      const bF = FF;
      if (!bF._built && !iF) return;
      const oF = bF._lightListVersion ?? 0,
        rF = bF.surface.engine,
        GF = FF => {
          bF._z ? FF.forEach((FF => FF())) : (0, KF.h)(rF, (() => FF.forEach((FF => FF()))))
        };
      let kF = !1,
        QF = !1,
        YF = !1,
        zF = !1;
      try {
        for (let FF = 1;; FF++) {
          if (void 0 !== cF) {
            await BF();
            break
          }
          if (SF(bF), await BF(), !JF(bF)) break;
          if (FF >= AF) {
            bF._rebuildHook = uF, zF = !0, QF = !0;
            break
          }
        }
        YF = !0
      } finally {
        if (kF && (bF._renderables.sort(sF), bF._renderableVersion++, bF._materialEpoch++, bF._built && bF._frameGraph.build()), void 0 === cF && YF && !QF && (bF._lightListVersion ?? 0) === oF) {
          const FF = bF._pendingTopologyRetirements?.splice(0);
          FF?.length && GF(FF), zF || (bF._rebuildHook = void 0)
        }
      }
      async function BF() {
        for (const [FF, KF] of bF._groups) {
          if (void 0 !== cF && FF._materialFamily !== cF) continue;
          if (0 === KF.length) {
            (KF.o || KF.r) && (VF(FF, KF), kF = !0);
            continue
          }
          const sF = bF._runtimeBuilds;
          await (sF?.wait(KF));
          let AF = !1;
          const iF = async () => {
            const cF = bF._runtimeBuilds,
              IF = [...KF].filter((cF => bF.meshes.includes(cF) && cF.material?._buildGroup === FF));
            if (0 === IF.length) return void VF(FF, KF);
            const uF = !!KF.r,
              iF = bF._disposables.length,
              oF = new Map,
              rF = new Map(IF.map((FF => [FF, FF.material])));
            for (const FF of IF) {
              const IF = bF._meshDisposables.get(FF);
              IF && (oF.set(FF, IF), bF._meshDisposables.delete(FF), cF?.holdPendingDisposers(FF, IF))
            }
            let kF, QF;
            bF._p = FF => (QF = FF, !0);
            try {
              kF = await FF(bF, IF)
            } catch (pF) {
              QF?.[1]();
              for (const sF of IF) {
                const IF = oF.get(sF),
                  AF = bF._meshDisposables.get(sF);
                if (AF && AF !== IF)
                  for (const FF of AF) FF();
                const uF = bF.meshes.includes(sF) && sF.material === rF.get(sF) && sF.material?._buildGroup === FF && KF.includes(sF);
                IF && uF ? bF._meshDisposables.set(sF, IF) : (bF._meshDisposables.delete(sF), IF && GF(IF)), IF && cF?.releasePendingDisposers(sF, IF)
              }
              throw pF
            } finally {
              delete bF._p
            }
            if (bF._z || sF?._d()) {
              QF?.[1]();
              for (const cF of IF) {
                const FF = bF._meshDisposables.get(cF),
                  IF = oF.get(cF);
                if (FF && FF !== IF)
                  for (const cF of FF) cF();
                bF._meshDisposables.delete(cF)
              }
              for (const cF of bF._disposables.splice(0)) cF();
              const FF = [...oF.values()].flat();
              GF(FF);
              for (const [IF, KF] of oF) cF?.releasePendingDisposers(IF, KF);
              return
            }
            QF?.[0](), FF._rebuildSingle = kF.rebuildSingle, KF.r = bF._runtimeBuilds?.base(FF, kF.rebuildSingle) ?? kF.rebuildSingle, "pbr" === FF._materialFamily && kF._G && (KF._w = null), uF && tF(bF, iF);
            const YF = new Set(IF.filter((cF => bF.meshes.includes(cF) && cF.material === rF.get(cF) && cF.material?._buildGroup === FF && KF.includes(cF))));
            if (YF.size !== IF.length && kF.renderables.some((FF => !FF.mesh))) {
              for (const FF of IF) {
                const IF = bF._meshDisposables.get(FF),
                  KF = oF.get(FF);
                if (IF && IF !== KF)
                  for (const FF of IF) FF();
                KF && bF.meshes.includes(FF) ? bF._meshDisposables.set(FF, KF) : (bF._meshDisposables.delete(FF), KF && GF(KF)), KF && cF?.releasePendingDisposers(FF, KF)
              }
              return void(AF = !0)
            }
            const zF = new Set;
            for (const FF of IF)
              if (YF.has(FF)) zF.add(FF.material), bF._runtimeBuilds?.reset(FF);
              else {
                const IF = oF.get(FF),
                  KF = bF._meshDisposables.get(FF);
                if (KF && KF !== IF)
                  for (const FF of KF) FF();
                IF && bF.meshes.includes(FF) ? (bF._meshDisposables.set(FF, IF), oF.delete(FF), cF?.releasePendingDisposers(FF, IF)) : bF._meshDisposables.delete(FF)
              } for (const FF of zF) FF._csmGen = (FF._csmGen ?? 0) + 1;
            const BF = KF.o,
              JF = BF?.length ? new Set(BF) : null;
            for (let FF = bF._renderables.length - 1; FF >= 0; FF--) {
              const cF = bF._renderables[FF];
              (YF.has(cF.mesh) || JF?.has(cF)) && bF._renderables.splice(FF, 1)
            }
            const SF = kF.renderables.filter((FF => !FF.mesh || YF.has(FF.mesh)));
            bF._renderables.push(...SF), KF.o = SF;
            const RF = [...oF.values()].flat();
            GF(RF);
            for (const [FF, KF] of oF) cF?.releasePendingDisposers(FF, KF)
          }, {
            X: oF
          } = await Promise.resolve().then((() => IF(67167))), rF = 3;
          for (let cF = 1;; cF++) {
            if (AF = !1, await oF(bF, FF, iF), bF._z || sF?._d()) return void(QF = !0);
            if (!AF) break;
            if (cF >= rF) {
              VF(FF, KF), bF._rebuildHook = uF, zF = !0, QF = !0;
              break
            }
          }
          AF ? kF = !0 : kF = !0
        }
      }

      function JF(FF) {
        for (const cF of FF.meshes) {
          const IF = cF.material?._buildGroup;
          if (IF && !FF._groups.get(IF)?.includes(cF)) return !0
        }
        return !1
      }

      function SF(FF) {
        const cF = new Map;
        for (const IF of FF.meshes) {
          const FF = IF.material?._buildGroup;
          if (!FF) continue;
          const KF = cF.get(FF);
          KF ? KF.push(IF) : cF.set(FF, [IF])
        }
        for (const [IF, KF] of FF._groups) {
          const FF = cF.get(IF) ?? [];
          (KF.length !== FF.length || FF.some(((FF, cF) => KF[cF] !== FF))) && (KF.length = 0, KF.push(...FF)), cF.delete(IF)
        }
        for (const [IF, KF] of cF) {
          const cF = KF;
          FF._groups.set(IF, cF)
        }
      }

      function VF(FF, cF) {
        const IF = cF.o;
        if (IF?.length) {
          const FF = new Set(IF);
          for (let cF = bF._renderables.length - 1; cF >= 0; cF--) FF.has(bF._renderables[cF]) && bF._renderables.splice(cF, 1)
        }
        cF.o = void 0, cF.r = void 0, bF._runtimeBuilds?.dropBase(FF), bF._rebuildHook = uF, zF = !0
      }

      function tF(FF, cF) {
        const IF = new Set(FF._disposables.slice(0, cF));
        for (let KF = FF._disposables.length - 1; KF >= cF; KF--) IF.has(FF._disposables[KF]) && FF._disposables.splice(KF, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);