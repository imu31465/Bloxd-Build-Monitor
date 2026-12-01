export const id = 726;
export const ids = [726];
export const modules = {
  66340: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      rebuildScenePbrPipelines: () => tF,
      rebuildSceneRenderables: () => KF
    });
    var HF = pF(55133),
      oF = (FF, jF) => FF.order - jF.order,
      vF = 8,
      WF = FF => KF(FF);
    async function tF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await zF(FF, "pbr", jF)
    }
    async function KF(FF) {
      await zF(FF, void 0, !1)
    }
    async function zF(FF, jF, tF) {
      const KF = FF;
      if (!KF._built && !tF) return;
      const zF = KF._lightListVersion ?? 0,
        CF = KF.surface.engine,
        qF = FF => {
          KF._z ? FF.forEach((FF => FF())) : (0, HF.g)(CF, (() => FF.forEach((FF => FF()))))
        };
      let gF = !1,
        iF = !1,
        lF = !1,
        sF = !1;
      try {
        for (let FF = 1;; FF++) {
          if (void 0 !== jF) {
            await ZF();
            break
          }
          if (JF(KF), await ZF(), !yF(KF)) break;
          if (FF >= vF) {
            KF._rebuildHook = WF, sF = !0, iF = !0;
            break
          }
        }
        lF = !0
      } finally {
        if (gF && (KF._renderables.sort(oF), KF._renderableVersion++, KF._materialEpoch++, KF._built && KF._frameGraph.build()), void 0 === jF && lF && !iF && (KF._lightListVersion ?? 0) === zF) {
          const FF = KF._pendingTopologyRetirements?.splice(0);
          FF?.length && qF(FF), sF || (KF._rebuildHook = void 0)
        }
      }
      async function ZF() {
        for (const [FF, HF] of KF._groups) {
          if (void 0 !== jF && FF._materialFamily !== jF) continue;
          if (0 === HF.length) {
            (HF.o || HF.r) && (RF(FF, HF), gF = !0);
            continue
          }
          const oF = KF._runtimeBuilds;
          await (oF?.wait(HF));
          let vF = !1;
          const tF = async () => {
            const jF = KF._runtimeBuilds,
              pF = [...HF].filter((jF => KF.meshes.includes(jF) && jF.material?._buildGroup === FF));
            if (0 === pF.length) return void RF(FF, HF);
            const WF = !!HF.r,
              tF = KF._disposables.length,
              zF = new Map,
              CF = new Map(pF.map((FF => [FF, FF.material])));
            for (const FF of pF) {
              const pF = KF._meshDisposables.get(FF);
              pF && (zF.set(FF, pF), KF._meshDisposables.delete(FF), jF?.holdPendingDisposers(FF, pF))
            }
            let gF, iF;
            KF._p = FF => (iF = FF, !0);
            try {
              gF = await FF(KF, pF)
            } catch (bF) {
              iF?.[1]();
              for (const oF of pF) {
                const pF = zF.get(oF),
                  vF = KF._meshDisposables.get(oF);
                if (vF && vF !== pF)
                  for (const FF of vF) FF();
                const WF = KF.meshes.includes(oF) && oF.material === CF.get(oF) && oF.material?._buildGroup === FF && HF.includes(oF);
                pF && WF ? KF._meshDisposables.set(oF, pF) : (KF._meshDisposables.delete(oF), pF && qF(pF)), pF && jF?.releasePendingDisposers(oF, pF)
              }
              throw bF
            } finally {
              delete KF._p
            }
            if (KF._z || oF?._d()) {
              iF?.[1]();
              for (const jF of pF) {
                const FF = KF._meshDisposables.get(jF),
                  pF = zF.get(jF);
                if (FF && FF !== pF)
                  for (const jF of FF) jF();
                KF._meshDisposables.delete(jF)
              }
              for (const jF of KF._disposables.splice(0)) jF();
              const FF = [...zF.values()].flat();
              qF(FF);
              for (const [pF, HF] of zF) jF?.releasePendingDisposers(pF, HF);
              return
            }
            iF?.[0](), FF._rebuildSingle = gF.rebuildSingle, HF.r = KF._runtimeBuilds?.base(FF, gF.rebuildSingle) ?? gF.rebuildSingle, "pbr" === FF._materialFamily && gF._G && (HF._w = null), WF && DF(KF, tF);
            const lF = new Set(pF.filter((jF => KF.meshes.includes(jF) && jF.material === CF.get(jF) && jF.material?._buildGroup === FF && HF.includes(jF))));
            if (lF.size !== pF.length && gF.renderables.some((FF => !FF.mesh))) {
              for (const FF of pF) {
                const pF = KF._meshDisposables.get(FF),
                  HF = zF.get(FF);
                if (pF && pF !== HF)
                  for (const FF of pF) FF();
                HF && KF.meshes.includes(FF) ? KF._meshDisposables.set(FF, HF) : (KF._meshDisposables.delete(FF), HF && qF(HF)), HF && jF?.releasePendingDisposers(FF, HF)
              }
              return void(vF = !0)
            }
            const sF = new Set;
            for (const FF of pF)
              if (lF.has(FF)) sF.add(FF.material), KF._runtimeBuilds?.reset(FF);
              else {
                const pF = zF.get(FF),
                  HF = KF._meshDisposables.get(FF);
                if (HF && HF !== pF)
                  for (const FF of HF) FF();
                pF && KF.meshes.includes(FF) ? (KF._meshDisposables.set(FF, pF), zF.delete(FF), jF?.releasePendingDisposers(FF, pF)) : KF._meshDisposables.delete(FF)
              } for (const FF of sF) FF._csmGen = (FF._csmGen ?? 0) + 1;
            const ZF = HF.o,
              yF = ZF?.length ? new Set(ZF) : null;
            for (let FF = KF._renderables.length - 1; FF >= 0; FF--) {
              const jF = KF._renderables[FF];
              (lF.has(jF.mesh) || yF?.has(jF)) && KF._renderables.splice(FF, 1)
            }
            const JF = gF.renderables.filter((FF => !FF.mesh || lF.has(FF.mesh)));
            KF._renderables.push(...JF), HF.o = JF;
            const hF = [...zF.values()].flat();
            qF(hF);
            for (const [FF, HF] of zF) jF?.releasePendingDisposers(FF, HF)
          }, {
            X: zF
          } = await Promise.resolve().then((() => pF(65836))), CF = 3;
          for (let jF = 1;; jF++) {
            if (vF = !1, await zF(KF, FF, tF), KF._z || oF?._d()) return void(iF = !0);
            if (!vF) break;
            if (jF >= CF) {
              RF(FF, HF), KF._rebuildHook = WF, sF = !0, iF = !0;
              break
            }
          }
          vF ? gF = !0 : gF = !0
        }
      }

      function yF(FF) {
        for (const jF of FF.meshes) {
          const pF = jF.material?._buildGroup;
          if (pF && !FF._groups.get(pF)?.includes(jF)) return !0
        }
        return !1
      }

      function JF(FF) {
        const jF = new Map;
        for (const pF of FF.meshes) {
          const FF = pF.material?._buildGroup;
          if (!FF) continue;
          const HF = jF.get(FF);
          HF ? HF.push(pF) : jF.set(FF, [pF])
        }
        for (const [pF, HF] of FF._groups) {
          const FF = jF.get(pF) ?? [];
          (HF.length !== FF.length || FF.some(((FF, jF) => HF[jF] !== FF))) && (HF.length = 0, HF.push(...FF)), jF.delete(pF)
        }
        for (const [pF, HF] of jF) {
          const jF = HF;
          FF._groups.set(pF, jF)
        }
      }

      function RF(FF, jF) {
        const pF = jF.o;
        if (pF?.length) {
          const FF = new Set(pF);
          for (let jF = KF._renderables.length - 1; jF >= 0; jF--) FF.has(KF._renderables[jF]) && KF._renderables.splice(jF, 1)
        }
        jF.o = void 0, jF.r = void 0, KF._runtimeBuilds?.dropBase(FF), KF._rebuildHook = WF, sF = !0
      }

      function DF(FF, jF) {
        const pF = new Set(FF._disposables.slice(0, jF));
        for (let HF = FF._disposables.length - 1; HF >= jF; HF--) pF.has(FF._disposables[HF]) && FF._disposables.splice(HF, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);