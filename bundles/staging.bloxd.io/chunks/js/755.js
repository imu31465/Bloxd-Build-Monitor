export const id = 755;
export const ids = [755];
export const modules = {
  68865: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      rebuildScenePbrPipelines: () => GP,
      rebuildSceneRenderables: () => lP
    });
    var AP = RP(57775),
      fP = (PP, JP) => PP.order - JP.order,
      sP = 8,
      SP = PP => lP(PP);
    async function GP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await wP(PP, "pbr", JP)
    }
    async function lP(PP) {
      await wP(PP, void 0, !1)
    }
    async function wP(PP, JP, GP) {
      const lP = PP;
      if (!lP._built && !GP) return;
      const wP = lP._lightListVersion ?? 0,
        IP = lP.surface.engine,
        gP = PP => {
          lP._z ? PP.forEach((PP => PP())) : (0, AP.i)(IP, (() => PP.forEach((PP => PP()))))
        };
      let jP = !1,
        vP = !1,
        yP = !1,
        zP = !1;
      try {
        for (let PP = 1;; PP++) {
          if (void 0 !== JP) {
            await pP();
            break
          }
          if (LP(lP), await pP(), !xP(lP)) break;
          if (PP >= sP) {
            lP._rebuildHook = SP, zP = !0, vP = !0;
            break
          }
        }
        yP = !0
      } finally {
        if (jP && (lP._renderables.sort(fP), lP._renderableVersion++, lP._materialEpoch++, lP._built && lP._frameGraph.build()), void 0 === JP && yP && !vP && (lP._lightListVersion ?? 0) === wP) {
          const PP = lP._pendingTopologyRetirements?.splice(0);
          PP?.length && gP(PP), zP || (lP._rebuildHook = void 0)
        }
      }
      async function pP() {
        for (const [PP, AP] of lP._groups) {
          if (void 0 !== JP && PP._materialFamily !== JP) continue;
          if (0 === AP.length) {
            (AP.o || AP.r) && (HP(PP, AP), jP = !0);
            continue
          }
          const fP = lP._runtimeBuilds;
          await (fP?.wait(AP));
          let sP = !1;
          const GP = async () => {
            const JP = lP._runtimeBuilds,
              RP = [...AP].filter((JP => lP.meshes.includes(JP) && JP.material?._buildGroup === PP));
            if (0 === RP.length) return void HP(PP, AP);
            const SP = !!AP.r,
              GP = lP._disposables.length,
              wP = new Map,
              IP = new Map(RP.map((PP => [PP, PP.material])));
            for (const PP of RP) {
              const RP = lP._meshDisposables.get(PP);
              RP && (wP.set(PP, RP), lP._meshDisposables.delete(PP), JP?.holdPendingDisposers(PP, RP))
            }
            let jP, vP;
            lP._p = PP => (vP = PP, !0);
            try {
              jP = await PP(lP, RP)
            } catch (DP) {
              vP?.[1]();
              for (const fP of RP) {
                const RP = wP.get(fP),
                  sP = lP._meshDisposables.get(fP);
                if (sP && sP !== RP)
                  for (const PP of sP) PP();
                const SP = lP.meshes.includes(fP) && fP.material === IP.get(fP) && fP.material?._buildGroup === PP && AP.includes(fP);
                RP && SP ? lP._meshDisposables.set(fP, RP) : (lP._meshDisposables.delete(fP), RP && gP(RP)), RP && JP?.releasePendingDisposers(fP, RP)
              }
              throw DP
            } finally {
              delete lP._p
            }
            if (lP._z || fP?._d()) {
              vP?.[1]();
              for (const JP of RP) {
                const PP = lP._meshDisposables.get(JP),
                  RP = wP.get(JP);
                if (PP && PP !== RP)
                  for (const JP of PP) JP();
                lP._meshDisposables.delete(JP)
              }
              for (const JP of lP._disposables.splice(0)) JP();
              const PP = [...wP.values()].flat();
              gP(PP);
              for (const [RP, AP] of wP) JP?.releasePendingDisposers(RP, AP);
              return
            }
            vP?.[0](), PP._rebuildSingle = jP.rebuildSingle, AP.r = lP._runtimeBuilds?.base(PP, jP.rebuildSingle) ?? jP.rebuildSingle, "pbr" === PP._materialFamily && jP._G && (AP._w = null), SP && ZP(lP, GP);
            const yP = new Set(RP.filter((JP => lP.meshes.includes(JP) && JP.material === IP.get(JP) && JP.material?._buildGroup === PP && AP.includes(JP))));
            if (yP.size !== RP.length && jP.renderables.some((PP => !PP.mesh))) {
              for (const PP of RP) {
                const RP = lP._meshDisposables.get(PP),
                  AP = wP.get(PP);
                if (RP && RP !== AP)
                  for (const PP of RP) PP();
                AP && lP.meshes.includes(PP) ? lP._meshDisposables.set(PP, AP) : (lP._meshDisposables.delete(PP), AP && gP(AP)), AP && JP?.releasePendingDisposers(PP, AP)
              }
              return void(sP = !0)
            }
            const zP = new Set;
            for (const PP of RP)
              if (yP.has(PP)) zP.add(PP.material), lP._runtimeBuilds?.reset(PP);
              else {
                const RP = wP.get(PP),
                  AP = lP._meshDisposables.get(PP);
                if (AP && AP !== RP)
                  for (const PP of AP) PP();
                RP && lP.meshes.includes(PP) ? (lP._meshDisposables.set(PP, RP), wP.delete(PP), JP?.releasePendingDisposers(PP, RP)) : lP._meshDisposables.delete(PP)
              } for (const PP of zP) PP._csmGen = (PP._csmGen ?? 0) + 1;
            const pP = AP.o,
              xP = pP?.length ? new Set(pP) : null;
            for (let PP = lP._renderables.length - 1; PP >= 0; PP--) {
              const JP = lP._renderables[PP];
              (yP.has(JP.mesh) || xP?.has(JP)) && lP._renderables.splice(PP, 1)
            }
            const LP = jP.renderables.filter((PP => !PP.mesh || yP.has(PP.mesh)));
            lP._renderables.push(...LP), AP.o = LP;
            const nP = [...wP.values()].flat();
            gP(nP);
            for (const [PP, AP] of wP) JP?.releasePendingDisposers(PP, AP)
          }, {
            X: wP
          } = await Promise.resolve().then((() => RP(68360))), IP = 3;
          for (let JP = 1;; JP++) {
            if (sP = !1, await wP(lP, PP, GP), lP._z || fP?._d()) return void(vP = !0);
            if (!sP) break;
            if (JP >= IP) {
              HP(PP, AP), lP._rebuildHook = SP, zP = !0, vP = !0;
              break
            }
          }
          sP ? jP = !0 : jP = !0
        }
      }

      function xP(PP) {
        for (const JP of PP.meshes) {
          const RP = JP.material?._buildGroup;
          if (RP && !PP._groups.get(RP)?.includes(JP)) return !0
        }
        return !1
      }

      function LP(PP) {
        const JP = new Map;
        for (const RP of PP.meshes) {
          const PP = RP.material?._buildGroup;
          if (!PP) continue;
          const AP = JP.get(PP);
          AP ? AP.push(RP) : JP.set(PP, [RP])
        }
        for (const [RP, AP] of PP._groups) {
          const PP = JP.get(RP) ?? [];
          (AP.length !== PP.length || PP.some(((PP, JP) => AP[JP] !== PP))) && (AP.length = 0, AP.push(...PP)), JP.delete(RP)
        }
        for (const [RP, AP] of JP) {
          const JP = AP;
          PP._groups.set(RP, JP)
        }
      }

      function HP(PP, JP) {
        const RP = JP.o;
        if (RP?.length) {
          const PP = new Set(RP);
          for (let JP = lP._renderables.length - 1; JP >= 0; JP--) PP.has(lP._renderables[JP]) && lP._renderables.splice(JP, 1)
        }
        JP.o = void 0, JP.r = void 0, lP._runtimeBuilds?.dropBase(PP), lP._rebuildHook = SP, zP = !0
      }

      function ZP(PP, JP) {
        const RP = new Set(PP._disposables.slice(0, JP));
        for (let AP = PP._disposables.length - 1; AP >= JP; AP--) RP.has(PP._disposables[AP]) && PP._disposables.splice(AP, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);