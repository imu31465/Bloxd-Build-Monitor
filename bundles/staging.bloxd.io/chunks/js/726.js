export const id = 726;
export const ids = [726];
export const modules = {
  66595: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      rebuildScenePbrPipelines: () => Qe,
      rebuildSceneRenderables: () => Fe
    });
    var Be = Pe(55394),
      fe = (ee, Me) => ee.order - Me.order,
      Ee = 8,
      Ne = ee => Fe(ee);
    async function Qe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await ge(ee, "pbr", Me)
    }
    async function Fe(ee) {
      await ge(ee, void 0, !1)
    }
    async function ge(ee, Me, Qe) {
      const Fe = ee;
      if (!Fe._built && !Qe) return;
      const ge = Fe._lightListVersion ?? 0,
        Ue = Fe.surface.engine,
        Ke = ee => {
          Fe._z ? ee.forEach((ee => ee())) : (0, Be.f)(Ue, (() => ee.forEach((ee => ee()))))
        };
      let ke = !1,
        ie = !1,
        de = !1,
        me = !1;
      try {
        for (let ee = 1;; ee++) {
          if (void 0 !== Me) {
            await Oe();
            break
          }
          if (ue(Fe), await Oe(), !Re(Fe)) break;
          if (ee >= Ee) {
            Fe._rebuildHook = Ne, me = !0, ie = !0;
            break
          }
        }
        de = !0
      } finally {
        if (ke && (Fe._renderables.sort(fe), Fe._renderableVersion++, Fe._materialEpoch++, Fe._built && Fe._frameGraph.build()), void 0 === Me && de && !ie && (Fe._lightListVersion ?? 0) === ge) {
          const ee = Fe._pendingTopologyRetirements?.splice(0);
          ee?.length && Ke(ee), me || (Fe._rebuildHook = void 0)
        }
      }
      async function Oe() {
        for (const [ee, Be] of Fe._groups) {
          if (void 0 !== Me && ee._materialFamily !== Me) continue;
          if (0 === Be.length) {
            (Be.o || Be.r) && (Ze(ee, Be), ke = !0);
            continue
          }
          const fe = Fe._runtimeBuilds;
          await (fe?.wait(Be));
          let Ee = !1;
          const Qe = async () => {
            const Me = Fe._runtimeBuilds,
              Pe = [...Be].filter((Me => Fe.meshes.includes(Me) && Me.material?._buildGroup === ee));
            if (0 === Pe.length) return void Ze(ee, Be);
            const Ne = !!Be.r,
              Qe = Fe._disposables.length,
              ge = new Map,
              Ue = new Map(Pe.map((ee => [ee, ee.material])));
            for (const ee of Pe) {
              const Pe = Fe._meshDisposables.get(ee);
              Pe && (ge.set(ee, Pe), Fe._meshDisposables.delete(ee), Me?.holdPendingDisposers(ee, Pe))
            }
            let ke, ie;
            Fe._p = ee => (ie = ee, !0);
            try {
              ke = await ee(Fe, Pe)
            } catch (Ie) {
              ie?.[1]();
              for (const fe of Pe) {
                const Pe = ge.get(fe),
                  Ee = Fe._meshDisposables.get(fe);
                if (Ee && Ee !== Pe)
                  for (const ee of Ee) ee();
                const Ne = Fe.meshes.includes(fe) && fe.material === Ue.get(fe) && fe.material?._buildGroup === ee && Be.includes(fe);
                Pe && Ne ? Fe._meshDisposables.set(fe, Pe) : (Fe._meshDisposables.delete(fe), Pe && Ke(Pe)), Pe && Me?.releasePendingDisposers(fe, Pe)
              }
              throw Ie
            } finally {
              delete Fe._p
            }
            if (Fe._z || fe?._d()) {
              ie?.[1]();
              for (const Me of Pe) {
                const ee = Fe._meshDisposables.get(Me),
                  Pe = ge.get(Me);
                if (ee && ee !== Pe)
                  for (const Me of ee) Me();
                Fe._meshDisposables.delete(Me)
              }
              for (const Me of Fe._disposables.splice(0)) Me();
              const ee = [...ge.values()].flat();
              Ke(ee);
              for (const [Pe, Be] of ge) Me?.releasePendingDisposers(Pe, Be);
              return
            }
            ie?.[0](), ee._rebuildSingle = ke.rebuildSingle, Be.r = Fe._runtimeBuilds?.base(ee, ke.rebuildSingle) ?? ke.rebuildSingle, "pbr" === ee._materialFamily && ke._G && (Be._w = null), Ne && Se(Fe, Qe);
            const de = new Set(Pe.filter((Me => Fe.meshes.includes(Me) && Me.material === Ue.get(Me) && Me.material?._buildGroup === ee && Be.includes(Me))));
            if (de.size !== Pe.length && ke.renderables.some((ee => !ee.mesh))) {
              for (const ee of Pe) {
                const Pe = Fe._meshDisposables.get(ee),
                  Be = ge.get(ee);
                if (Pe && Pe !== Be)
                  for (const ee of Pe) ee();
                Be && Fe.meshes.includes(ee) ? Fe._meshDisposables.set(ee, Be) : (Fe._meshDisposables.delete(ee), Be && Ke(Be)), Be && Me?.releasePendingDisposers(ee, Be)
              }
              return void(Ee = !0)
            }
            const me = new Set;
            for (const ee of Pe)
              if (de.has(ee)) me.add(ee.material), Fe._runtimeBuilds?.reset(ee);
              else {
                const Pe = ge.get(ee),
                  Be = Fe._meshDisposables.get(ee);
                if (Be && Be !== Pe)
                  for (const ee of Be) ee();
                Pe && Fe.meshes.includes(ee) ? (Fe._meshDisposables.set(ee, Pe), ge.delete(ee), Me?.releasePendingDisposers(ee, Pe)) : Fe._meshDisposables.delete(ee)
              } for (const ee of me) ee._csmGen = (ee._csmGen ?? 0) + 1;
            const Oe = Be.o,
              Re = Oe?.length ? new Set(Oe) : null;
            for (let ee = Fe._renderables.length - 1; ee >= 0; ee--) {
              const Me = Fe._renderables[ee];
              (de.has(Me.mesh) || Re?.has(Me)) && Fe._renderables.splice(ee, 1)
            }
            const ue = ke.renderables.filter((ee => !ee.mesh || de.has(ee.mesh)));
            Fe._renderables.push(...ue), Be.o = ue;
            const re = [...ge.values()].flat();
            Ke(re);
            for (const [ee, Be] of ge) Me?.releasePendingDisposers(ee, Be)
          }, {
            X: ge
          } = await Promise.resolve().then((() => Pe(66117))), Ue = 3;
          for (let Me = 1;; Me++) {
            if (Ee = !1, await ge(Fe, ee, Qe), Fe._z || fe?._d()) return void(ie = !0);
            if (!Ee) break;
            if (Me >= Ue) {
              Ze(ee, Be), Fe._rebuildHook = Ne, me = !0, ie = !0;
              break
            }
          }
          Ee ? ke = !0 : ke = !0
        }
      }

      function Re(ee) {
        for (const Me of ee.meshes) {
          const Pe = Me.material?._buildGroup;
          if (Pe && !ee._groups.get(Pe)?.includes(Me)) return !0
        }
        return !1
      }

      function ue(ee) {
        const Me = new Map;
        for (const Pe of ee.meshes) {
          const ee = Pe.material?._buildGroup;
          if (!ee) continue;
          const Be = Me.get(ee);
          Be ? Be.push(Pe) : Me.set(ee, [Pe])
        }
        for (const [Pe, Be] of ee._groups) {
          const ee = Me.get(Pe) ?? [];
          (Be.length !== ee.length || ee.some(((ee, Me) => Be[Me] !== ee))) && (Be.length = 0, Be.push(...ee)), Me.delete(Pe)
        }
        for (const [Pe, Be] of Me) {
          const Me = Be;
          ee._groups.set(Pe, Me)
        }
      }

      function Ze(ee, Me) {
        const Pe = Me.o;
        if (Pe?.length) {
          const ee = new Set(Pe);
          for (let Me = Fe._renderables.length - 1; Me >= 0; Me--) ee.has(Fe._renderables[Me]) && Fe._renderables.splice(Me, 1)
        }
        Me.o = void 0, Me.r = void 0, Fe._runtimeBuilds?.dropBase(ee), Fe._rebuildHook = Ne, me = !0
      }

      function Se(ee, Me) {
        const Pe = new Set(ee._disposables.slice(0, Me));
        for (let Be = ee._disposables.length - 1; Be >= Me; Be--) Pe.has(ee._disposables[Be]) && ee._disposables.splice(Be, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);