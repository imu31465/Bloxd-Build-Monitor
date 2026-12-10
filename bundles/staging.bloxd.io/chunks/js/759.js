export const id = 759;
export const ids = [759];
export const modules = {
  69181: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      rebuildScenePbrPipelines: () => KN,
      rebuildSceneRenderables: () => HN
    });
    var tN = eN(57972),
      ON = (NN, nN) => NN.order - nN.order,
      VN = 8,
      uN = NN => HN(NN);
    async function KN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await FN(NN, "pbr", nN)
    }
    async function HN(NN) {
      await FN(NN, void 0, !1)
    }
    async function FN(NN, nN, KN) {
      const HN = NN;
      if (!HN._built && !KN) return;
      const FN = HN._lightListVersion ?? 0,
        fN = HN.surface.engine,
        rN = NN => {
          HN._z ? NN.forEach((NN => NN())) : (0, tN.c)(fN, (() => NN.forEach((NN => NN()))))
        };
      let dN = !1,
        LN = !1,
        BN = !1,
        jN = !1;
      try {
        for (let NN = 1;; NN++) {
          if (void 0 !== nN) {
            await TN();
            break
          }
          if (RN(HN), await TN(), !hN(HN)) break;
          if (NN >= VN) {
            HN._rebuildHook = uN, jN = !0, LN = !0;
            break
          }
        }
        BN = !0
      } finally {
        if (dN && (HN._renderables.sort(ON), HN._renderableVersion++, HN._materialEpoch++, HN._built && HN._frameGraph.build()), void 0 === nN && BN && !LN && (HN._lightListVersion ?? 0) === FN) {
          const NN = HN._pendingTopologyRetirements?.splice(0);
          NN?.length && rN(NN), jN || (HN._rebuildHook = void 0)
        }
      }
      async function TN() {
        for (const [NN, tN] of HN._groups) {
          if (void 0 !== nN && NN._materialFamily !== nN) continue;
          if (0 === tN.length) {
            (tN.o || tN.r) && (XN(NN, tN), dN = !0);
            continue
          }
          const ON = HN._runtimeBuilds;
          await (ON?.wait(tN));
          let VN = !1;
          const KN = async () => {
            const nN = HN._runtimeBuilds,
              eN = [...tN].filter((nN => HN.meshes.includes(nN) && nN.material?._buildGroup === NN));
            if (0 === eN.length) return void XN(NN, tN);
            const uN = !!tN.r,
              KN = HN._disposables.length,
              FN = new Map,
              fN = new Map(eN.map((NN => [NN, NN.material])));
            for (const NN of eN) {
              const eN = HN._meshDisposables.get(NN);
              eN && (FN.set(NN, eN), HN._meshDisposables.delete(NN), nN?.holdPendingDisposers(NN, eN))
            }
            let dN, LN;
            HN._p = NN => (LN = NN, !0);
            try {
              dN = await NN(HN, eN)
            } catch (JN) {
              LN?.[1]();
              for (const ON of eN) {
                const eN = FN.get(ON),
                  VN = HN._meshDisposables.get(ON);
                if (VN && VN !== eN)
                  for (const NN of VN) NN();
                const uN = HN.meshes.includes(ON) && ON.material === fN.get(ON) && ON.material?._buildGroup === NN && tN.includes(ON);
                eN && uN ? HN._meshDisposables.set(ON, eN) : (HN._meshDisposables.delete(ON), eN && rN(eN)), eN && nN?.releasePendingDisposers(ON, eN)
              }
              throw JN
            } finally {
              delete HN._p
            }
            if (HN._z || ON?._d()) {
              LN?.[1]();
              for (const nN of eN) {
                const NN = HN._meshDisposables.get(nN),
                  eN = FN.get(nN);
                if (NN && NN !== eN)
                  for (const nN of NN) nN();
                HN._meshDisposables.delete(nN)
              }
              for (const nN of HN._disposables.splice(0)) nN();
              const NN = [...FN.values()].flat();
              rN(NN);
              for (const [eN, tN] of FN) nN?.releasePendingDisposers(eN, tN);
              return
            }
            LN?.[0](), NN._rebuildSingle = dN.rebuildSingle, tN.r = HN._runtimeBuilds?.base(NN, dN.rebuildSingle) ?? dN.rebuildSingle, "pbr" === NN._materialFamily && dN._G && (tN._w = null), uN && YN(HN, KN);
            const BN = new Set(eN.filter((nN => HN.meshes.includes(nN) && nN.material === fN.get(nN) && nN.material?._buildGroup === NN && tN.includes(nN))));
            if (BN.size !== eN.length && dN.renderables.some((NN => !NN.mesh))) {
              for (const NN of eN) {
                const eN = HN._meshDisposables.get(NN),
                  tN = FN.get(NN);
                if (eN && eN !== tN)
                  for (const NN of eN) NN();
                tN && HN.meshes.includes(NN) ? HN._meshDisposables.set(NN, tN) : (HN._meshDisposables.delete(NN), tN && rN(tN)), tN && nN?.releasePendingDisposers(NN, tN)
              }
              return void(VN = !0)
            }
            const jN = new Set;
            for (const NN of eN)
              if (BN.has(NN)) jN.add(NN.material), HN._runtimeBuilds?.reset(NN);
              else {
                const eN = FN.get(NN),
                  tN = HN._meshDisposables.get(NN);
                if (tN && tN !== eN)
                  for (const NN of tN) NN();
                eN && HN.meshes.includes(NN) ? (HN._meshDisposables.set(NN, eN), FN.delete(NN), nN?.releasePendingDisposers(NN, eN)) : HN._meshDisposables.delete(NN)
              } for (const NN of jN) NN._csmGen = (NN._csmGen ?? 0) + 1;
            const TN = tN.o,
              hN = TN?.length ? new Set(TN) : null;
            for (let NN = HN._renderables.length - 1; NN >= 0; NN--) {
              const nN = HN._renderables[NN];
              (BN.has(nN.mesh) || hN?.has(nN)) && HN._renderables.splice(NN, 1)
            }
            const RN = dN.renderables.filter((NN => !NN.mesh || BN.has(NN.mesh)));
            HN._renderables.push(...RN), tN.o = RN;
            const gN = [...FN.values()].flat();
            rN(gN);
            for (const [NN, tN] of FN) nN?.releasePendingDisposers(NN, tN)
          }, {
            X: FN
          } = await Promise.resolve().then((() => eN(68676))), fN = 3;
          for (let nN = 1;; nN++) {
            if (VN = !1, await FN(HN, NN, KN), HN._z || ON?._d()) return void(LN = !0);
            if (!VN) break;
            if (nN >= fN) {
              XN(NN, tN), HN._rebuildHook = uN, jN = !0, LN = !0;
              break
            }
          }
          VN ? dN = !0 : dN = !0
        }
      }

      function hN(NN) {
        for (const nN of NN.meshes) {
          const eN = nN.material?._buildGroup;
          if (eN && !NN._groups.get(eN)?.includes(nN)) return !0
        }
        return !1
      }

      function RN(NN) {
        const nN = new Map;
        for (const eN of NN.meshes) {
          const NN = eN.material?._buildGroup;
          if (!NN) continue;
          const tN = nN.get(NN);
          tN ? tN.push(eN) : nN.set(NN, [eN])
        }
        for (const [eN, tN] of NN._groups) {
          const NN = nN.get(eN) ?? [];
          (tN.length !== NN.length || NN.some(((NN, nN) => tN[nN] !== NN))) && (tN.length = 0, tN.push(...NN)), nN.delete(eN)
        }
        for (const [eN, tN] of nN) {
          const nN = tN;
          NN._groups.set(eN, nN)
        }
      }

      function XN(NN, nN) {
        const eN = nN.o;
        if (eN?.length) {
          const NN = new Set(eN);
          for (let nN = HN._renderables.length - 1; nN >= 0; nN--) NN.has(HN._renderables[nN]) && HN._renderables.splice(nN, 1)
        }
        nN.o = void 0, nN.r = void 0, HN._runtimeBuilds?.dropBase(NN), HN._rebuildHook = uN, jN = !0
      }

      function YN(NN, nN) {
        const eN = new Set(NN._disposables.slice(0, nN));
        for (let tN = NN._disposables.length - 1; tN >= nN; tN--) eN.has(NN._disposables[tN]) && NN._disposables.splice(tN, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);