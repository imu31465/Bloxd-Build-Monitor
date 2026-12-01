export const id = 726;
export const ids = [726];
export const modules = {
  66114: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      rebuildScenePbrPipelines: () => br,
      rebuildSceneRenderables: () => kr
    });
    var pr = tr(54999),
      sr = (rr, Lr) => rr.order - Lr.order,
      Kr = 8,
      Cr = rr => kr(rr);
    async function br(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await Sr(rr, "pbr", Lr)
    }
    async function kr(rr) {
      await Sr(rr, void 0, !1)
    }
    async function Sr(rr, Lr, br) {
      const kr = rr;
      if (!kr._built && !br) return;
      const Sr = kr._lightListVersion ?? 0,
        Rr = kr.surface.engine,
        Nr = rr => {
          kr._z ? rr.forEach((rr => rr())) : (0, pr.f)(Rr, (() => rr.forEach((rr => rr()))))
        };
      let yr = !1,
        qr = !1,
        Br = !1,
        ar = !1;
      try {
        for (let rr = 1;; rr++) {
          if (void 0 !== Lr) {
            await er();
            break
          }
          if (vr(kr), await er(), !Zr(kr)) break;
          if (rr >= Kr) {
            kr._rebuildHook = Cr, ar = !0, qr = !0;
            break
          }
        }
        Br = !0
      } finally {
        if (yr && (kr._renderables.sort(sr), kr._renderableVersion++, kr._materialEpoch++, kr._built && kr._frameGraph.build()), void 0 === Lr && Br && !qr && (kr._lightListVersion ?? 0) === Sr) {
          const rr = kr._pendingTopologyRetirements?.splice(0);
          rr?.length && Nr(rr), ar || (kr._rebuildHook = void 0)
        }
      }
      async function er() {
        for (const [rr, pr] of kr._groups) {
          if (void 0 !== Lr && rr._materialFamily !== Lr) continue;
          if (0 === pr.length) {
            (pr.o || pr.r) && (wr(rr, pr), yr = !0);
            continue
          }
          const sr = kr._runtimeBuilds;
          await (sr?.wait(pr));
          let Kr = !1;
          const br = async () => {
            const Lr = kr._runtimeBuilds,
              tr = [...pr].filter((Lr => kr.meshes.includes(Lr) && Lr.material?._buildGroup === rr));
            if (0 === tr.length) return void wr(rr, pr);
            const Cr = !!pr.r,
              br = kr._disposables.length,
              Sr = new Map,
              Rr = new Map(tr.map((rr => [rr, rr.material])));
            for (const rr of tr) {
              const tr = kr._meshDisposables.get(rr);
              tr && (Sr.set(rr, tr), kr._meshDisposables.delete(rr), Lr?.holdPendingDisposers(rr, tr))
            }
            let yr, qr;
            kr._p = rr => (qr = rr, !0);
            try {
              yr = await rr(kr, tr)
            } catch (gr) {
              qr?.[1]();
              for (const sr of tr) {
                const tr = Sr.get(sr),
                  Kr = kr._meshDisposables.get(sr);
                if (Kr && Kr !== tr)
                  for (const rr of Kr) rr();
                const Cr = kr.meshes.includes(sr) && sr.material === Rr.get(sr) && sr.material?._buildGroup === rr && pr.includes(sr);
                tr && Cr ? kr._meshDisposables.set(sr, tr) : (kr._meshDisposables.delete(sr), tr && Nr(tr)), tr && Lr?.releasePendingDisposers(sr, tr)
              }
              throw gr
            } finally {
              delete kr._p
            }
            if (kr._z || sr?._d()) {
              qr?.[1]();
              for (const Lr of tr) {
                const rr = kr._meshDisposables.get(Lr),
                  tr = Sr.get(Lr);
                if (rr && rr !== tr)
                  for (const Lr of rr) Lr();
                kr._meshDisposables.delete(Lr)
              }
              for (const Lr of kr._disposables.splice(0)) Lr();
              const rr = [...Sr.values()].flat();
              Nr(rr);
              for (const [tr, pr] of Sr) Lr?.releasePendingDisposers(tr, pr);
              return
            }
            qr?.[0](), rr._rebuildSingle = yr.rebuildSingle, pr.r = kr._runtimeBuilds?.base(rr, yr.rebuildSingle) ?? yr.rebuildSingle, "pbr" === rr._materialFamily && yr._G && (pr._w = null), Cr && xr(kr, br);
            const Br = new Set(tr.filter((Lr => kr.meshes.includes(Lr) && Lr.material === Rr.get(Lr) && Lr.material?._buildGroup === rr && pr.includes(Lr))));
            if (Br.size !== tr.length && yr.renderables.some((rr => !rr.mesh))) {
              for (const rr of tr) {
                const tr = kr._meshDisposables.get(rr),
                  pr = Sr.get(rr);
                if (tr && tr !== pr)
                  for (const rr of tr) rr();
                pr && kr.meshes.includes(rr) ? kr._meshDisposables.set(rr, pr) : (kr._meshDisposables.delete(rr), pr && Nr(pr)), pr && Lr?.releasePendingDisposers(rr, pr)
              }
              return void(Kr = !0)
            }
            const ar = new Set;
            for (const rr of tr)
              if (Br.has(rr)) ar.add(rr.material), kr._runtimeBuilds?.reset(rr);
              else {
                const tr = Sr.get(rr),
                  pr = kr._meshDisposables.get(rr);
                if (pr && pr !== tr)
                  for (const rr of pr) rr();
                tr && kr.meshes.includes(rr) ? (kr._meshDisposables.set(rr, tr), Sr.delete(rr), Lr?.releasePendingDisposers(rr, tr)) : kr._meshDisposables.delete(rr)
              } for (const rr of ar) rr._csmGen = (rr._csmGen ?? 0) + 1;
            const er = pr.o,
              Zr = er?.length ? new Set(er) : null;
            for (let rr = kr._renderables.length - 1; rr >= 0; rr--) {
              const Lr = kr._renderables[rr];
              (Br.has(Lr.mesh) || Zr?.has(Lr)) && kr._renderables.splice(rr, 1)
            }
            const vr = yr.renderables.filter((rr => !rr.mesh || Br.has(rr.mesh)));
            kr._renderables.push(...vr), pr.o = vr;
            const jr = [...Sr.values()].flat();
            Nr(jr);
            for (const [rr, pr] of Sr) Lr?.releasePendingDisposers(rr, pr)
          }, {
            X: Sr
          } = await Promise.resolve().then((() => tr(65609))), Rr = 3;
          for (let Lr = 1;; Lr++) {
            if (Kr = !1, await Sr(kr, rr, br), kr._z || sr?._d()) return void(qr = !0);
            if (!Kr) break;
            if (Lr >= Rr) {
              wr(rr, pr), kr._rebuildHook = Cr, ar = !0, qr = !0;
              break
            }
          }
          Kr ? yr = !0 : yr = !0
        }
      }

      function Zr(rr) {
        for (const Lr of rr.meshes) {
          const tr = Lr.material?._buildGroup;
          if (tr && !rr._groups.get(tr)?.includes(Lr)) return !0
        }
        return !1
      }

      function vr(rr) {
        const Lr = new Map;
        for (const tr of rr.meshes) {
          const rr = tr.material?._buildGroup;
          if (!rr) continue;
          const pr = Lr.get(rr);
          pr ? pr.push(tr) : Lr.set(rr, [tr])
        }
        for (const [tr, pr] of rr._groups) {
          const rr = Lr.get(tr) ?? [];
          (pr.length !== rr.length || rr.some(((rr, Lr) => pr[Lr] !== rr))) && (pr.length = 0, pr.push(...rr)), Lr.delete(tr)
        }
        for (const [tr, pr] of Lr) {
          const Lr = pr;
          rr._groups.set(tr, Lr)
        }
      }

      function wr(rr, Lr) {
        const tr = Lr.o;
        if (tr?.length) {
          const rr = new Set(tr);
          for (let Lr = kr._renderables.length - 1; Lr >= 0; Lr--) rr.has(kr._renderables[Lr]) && kr._renderables.splice(Lr, 1)
        }
        Lr.o = void 0, Lr.r = void 0, kr._runtimeBuilds?.dropBase(rr), kr._rebuildHook = Cr, ar = !0
      }

      function xr(rr, Lr) {
        const tr = new Set(rr._disposables.slice(0, Lr));
        for (let pr = rr._disposables.length - 1; pr >= Lr; pr--) tr.has(rr._disposables[pr]) && rr._disposables.splice(pr, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);