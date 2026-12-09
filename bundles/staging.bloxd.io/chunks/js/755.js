export const id = 755;
export const ids = [755];
export const modules = {
  68787: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      rebuildScenePbrPipelines: () => ne,
      rebuildSceneRenderables: () => Ye
    });
    var le = je(57545),
      Me = (ee, Qe) => ee.order - Qe.order,
      ae = 8,
      Re = ee => Ye(ee);
    async function ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await re(ee, "pbr", Qe)
    }
    async function Ye(ee) {
      await re(ee, void 0, !1)
    }
    async function re(ee, Qe, ne) {
      const Ye = ee;
      if (!Ye._built && !ne) return;
      const re = Ye._lightListVersion ?? 0,
        oe = Ye.surface.engine,
        Ke = ee => {
          Ye._z ? ee.forEach((ee => ee())) : (0, le.i)(oe, (() => ee.forEach((ee => ee()))))
        };
      let ie = !1,
        Ae = !1,
        we = !1,
        fe = !1;
      try {
        for (let ee = 1;; ee++) {
          if (void 0 !== Qe) {
            await Ne();
            break
          }
          if (me(Ye), await Ne(), !Pe(Ye)) break;
          if (ee >= ae) {
            Ye._rebuildHook = Re, fe = !0, Ae = !0;
            break
          }
        }
        we = !0
      } finally {
        if (ie && (Ye._renderables.sort(Me), Ye._renderableVersion++, Ye._materialEpoch++, Ye._built && Ye._frameGraph.build()), void 0 === Qe && we && !Ae && (Ye._lightListVersion ?? 0) === re) {
          const ee = Ye._pendingTopologyRetirements?.splice(0);
          ee?.length && Ke(ee), fe || (Ye._rebuildHook = void 0)
        }
      }
      async function Ne() {
        for (const [ee, le] of Ye._groups) {
          if (void 0 !== Qe && ee._materialFamily !== Qe) continue;
          if (0 === le.length) {
            (le.o || le.r) && (pe(ee, le), ie = !0);
            continue
          }
          const Me = Ye._runtimeBuilds;
          await (Me?.wait(le));
          let ae = !1;
          const ne = async () => {
            const Qe = Ye._runtimeBuilds,
              je = [...le].filter((Qe => Ye.meshes.includes(Qe) && Qe.material?._buildGroup === ee));
            if (0 === je.length) return void pe(ee, le);
            const Re = !!le.r,
              ne = Ye._disposables.length,
              re = new Map,
              oe = new Map(je.map((ee => [ee, ee.material])));
            for (const ee of je) {
              const je = Ye._meshDisposables.get(ee);
              je && (re.set(ee, je), Ye._meshDisposables.delete(ee), Qe?.holdPendingDisposers(ee, je))
            }
            let ie, Ae;
            Ye._p = ee => (Ae = ee, !0);
            try {
              ie = await ee(Ye, je)
            } catch (Se) {
              Ae?.[1]();
              for (const Me of je) {
                const je = re.get(Me),
                  ae = Ye._meshDisposables.get(Me);
                if (ae && ae !== je)
                  for (const ee of ae) ee();
                const Re = Ye.meshes.includes(Me) && Me.material === oe.get(Me) && Me.material?._buildGroup === ee && le.includes(Me);
                je && Re ? Ye._meshDisposables.set(Me, je) : (Ye._meshDisposables.delete(Me), je && Ke(je)), je && Qe?.releasePendingDisposers(Me, je)
              }
              throw Se
            } finally {
              delete Ye._p
            }
            if (Ye._z || Me?._d()) {
              Ae?.[1]();
              for (const Qe of je) {
                const ee = Ye._meshDisposables.get(Qe),
                  je = re.get(Qe);
                if (ee && ee !== je)
                  for (const Qe of ee) Qe();
                Ye._meshDisposables.delete(Qe)
              }
              for (const Qe of Ye._disposables.splice(0)) Qe();
              const ee = [...re.values()].flat();
              Ke(ee);
              for (const [je, le] of re) Qe?.releasePendingDisposers(je, le);
              return
            }
            Ae?.[0](), ee._rebuildSingle = ie.rebuildSingle, le.r = Ye._runtimeBuilds?.base(ee, ie.rebuildSingle) ?? ie.rebuildSingle, "pbr" === ee._materialFamily && ie._G && (le._w = null), Re && ce(Ye, ne);
            const we = new Set(je.filter((Qe => Ye.meshes.includes(Qe) && Qe.material === oe.get(Qe) && Qe.material?._buildGroup === ee && le.includes(Qe))));
            if (we.size !== je.length && ie.renderables.some((ee => !ee.mesh))) {
              for (const ee of je) {
                const je = Ye._meshDisposables.get(ee),
                  le = re.get(ee);
                if (je && je !== le)
                  for (const ee of je) ee();
                le && Ye.meshes.includes(ee) ? Ye._meshDisposables.set(ee, le) : (Ye._meshDisposables.delete(ee), le && Ke(le)), le && Qe?.releasePendingDisposers(ee, le)
              }
              return void(ae = !0)
            }
            const fe = new Set;
            for (const ee of je)
              if (we.has(ee)) fe.add(ee.material), Ye._runtimeBuilds?.reset(ee);
              else {
                const je = re.get(ee),
                  le = Ye._meshDisposables.get(ee);
                if (le && le !== je)
                  for (const ee of le) ee();
                je && Ye.meshes.includes(ee) ? (Ye._meshDisposables.set(ee, je), re.delete(ee), Qe?.releasePendingDisposers(ee, je)) : Ye._meshDisposables.delete(ee)
              } for (const ee of fe) ee._csmGen = (ee._csmGen ?? 0) + 1;
            const Ne = le.o,
              Pe = Ne?.length ? new Set(Ne) : null;
            for (let ee = Ye._renderables.length - 1; ee >= 0; ee--) {
              const Qe = Ye._renderables[ee];
              (we.has(Qe.mesh) || Pe?.has(Qe)) && Ye._renderables.splice(ee, 1)
            }
            const me = ie.renderables.filter((ee => !ee.mesh || we.has(ee.mesh)));
            Ye._renderables.push(...me), le.o = me;
            const ve = [...re.values()].flat();
            Ke(ve);
            for (const [ee, le] of re) Qe?.releasePendingDisposers(ee, le)
          }, {
            X: re
          } = await Promise.resolve().then((() => je(68298))), oe = 3;
          for (let Qe = 1;; Qe++) {
            if (ae = !1, await re(Ye, ee, ne), Ye._z || Me?._d()) return void(Ae = !0);
            if (!ae) break;
            if (Qe >= oe) {
              pe(ee, le), Ye._rebuildHook = Re, fe = !0, Ae = !0;
              break
            }
          }
          ae ? ie = !0 : ie = !0
        }
      }

      function Pe(ee) {
        for (const Qe of ee.meshes) {
          const je = Qe.material?._buildGroup;
          if (je && !ee._groups.get(je)?.includes(Qe)) return !0
        }
        return !1
      }

      function me(ee) {
        const Qe = new Map;
        for (const je of ee.meshes) {
          const ee = je.material?._buildGroup;
          if (!ee) continue;
          const le = Qe.get(ee);
          le ? le.push(je) : Qe.set(ee, [je])
        }
        for (const [je, le] of ee._groups) {
          const ee = Qe.get(je) ?? [];
          (le.length !== ee.length || ee.some(((ee, Qe) => le[Qe] !== ee))) && (le.length = 0, le.push(...ee)), Qe.delete(je)
        }
        for (const [je, le] of Qe) {
          const Qe = le;
          ee._groups.set(je, Qe)
        }
      }

      function pe(ee, Qe) {
        const je = Qe.o;
        if (je?.length) {
          const ee = new Set(je);
          for (let Qe = Ye._renderables.length - 1; Qe >= 0; Qe--) ee.has(Ye._renderables[Qe]) && Ye._renderables.splice(Qe, 1)
        }
        Qe.o = void 0, Qe.r = void 0, Ye._runtimeBuilds?.dropBase(ee), Ye._rebuildHook = Re, fe = !0
      }

      function ce(ee, Qe) {
        const je = new Set(ee._disposables.slice(0, Qe));
        for (let le = ee._disposables.length - 1; le >= Qe; le--) je.has(ee._disposables[le]) && ee._disposables.splice(le, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);