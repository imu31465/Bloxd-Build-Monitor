export const id = 711;
export const ids = [711];
export const modules = {
  65294: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      rebuildScenePbrPipelines: () => Dt,
      rebuildSceneRenderables: () => Qt
    });
    var dt = bt(54083),
      qt = (tt, jt) => tt.order - jt.order,
      Kt = 8,
      Wt = tt => Qt(tt);
    async function Dt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await Ct(tt, "pbr", jt)
    }
    async function Qt(tt) {
      await Ct(tt, void 0, !1)
    }
    async function Ct(tt, jt, Dt) {
      const Qt = tt;
      if (!Qt._built && !Dt) return;
      const Ct = Qt._lightListVersion ?? 0,
        Jt = Qt.surface.engine,
        Vt = tt => {
          Qt._z ? tt.forEach((tt => tt())) : (0, dt.i)(Jt, (() => tt.forEach((tt => tt()))))
        };
      let pt = !1,
        It = !1,
        Tt = !1,
        nt = !1;
      try {
        for (let tt = 1;; tt++) {
          if (void 0 !== jt) {
            await ot();
            break
          }
          if (it(Qt), await ot(), !rt(Qt)) break;
          if (tt >= Kt) {
            Qt._rebuildHook = Wt, nt = !0, It = !0;
            break
          }
        }
        Tt = !0
      } finally {
        if (pt && (Qt._renderables.sort(qt), Qt._renderableVersion++, Qt._materialEpoch++, Qt._built && Qt._frameGraph.build()), void 0 === jt && Tt && !It && (Qt._lightListVersion ?? 0) === Ct) {
          const tt = Qt._pendingTopologyRetirements?.splice(0);
          tt?.length && Vt(tt), nt || (Qt._rebuildHook = void 0)
        }
      }
      async function ot() {
        for (const [tt, dt] of Qt._groups) {
          if (void 0 !== jt && tt._materialFamily !== jt) continue;
          if (0 === dt.length) {
            (dt.o || dt.r) && (Rt(tt, dt), pt = !0);
            continue
          }
          const qt = Qt._runtimeBuilds;
          await (qt?.wait(dt));
          let Kt = !1;
          const Dt = async () => {
            const jt = Qt._runtimeBuilds,
              bt = [...dt].filter((jt => Qt.meshes.includes(jt) && jt.material?._buildGroup === tt));
            if (0 === bt.length) return void Rt(tt, dt);
            const Wt = !!dt.r,
              Dt = Qt._disposables.length,
              Ct = new Map,
              Jt = new Map(bt.map((tt => [tt, tt.material])));
            for (const tt of bt) {
              const bt = Qt._meshDisposables.get(tt);
              bt && (Ct.set(tt, bt), Qt._meshDisposables.delete(tt), jt?.holdPendingDisposers(tt, bt))
            }
            let pt, It;
            Qt._p = tt => (It = tt, !0);
            try {
              pt = await tt(Qt, bt)
            } catch (Bt) {
              It?.[1]();
              for (const qt of bt) {
                const bt = Ct.get(qt),
                  Kt = Qt._meshDisposables.get(qt);
                if (Kt && Kt !== bt)
                  for (const tt of Kt) tt();
                const Wt = Qt.meshes.includes(qt) && qt.material === Jt.get(qt) && qt.material?._buildGroup === tt && dt.includes(qt);
                bt && Wt ? Qt._meshDisposables.set(qt, bt) : (Qt._meshDisposables.delete(qt), bt && Vt(bt)), bt && jt?.releasePendingDisposers(qt, bt)
              }
              throw Bt
            } finally {
              delete Qt._p
            }
            if (Qt._z || qt?._d()) {
              It?.[1]();
              for (const jt of bt) {
                const tt = Qt._meshDisposables.get(jt),
                  bt = Ct.get(jt);
                if (tt && tt !== bt)
                  for (const jt of tt) jt();
                Qt._meshDisposables.delete(jt)
              }
              for (const jt of Qt._disposables.splice(0)) jt();
              const tt = [...Ct.values()].flat();
              Vt(tt);
              for (const [bt, dt] of Ct) jt?.releasePendingDisposers(bt, dt);
              return
            }
            It?.[0](), tt._rebuildSingle = pt.rebuildSingle, dt.r = Qt._runtimeBuilds?.base(tt, pt.rebuildSingle) ?? pt.rebuildSingle, "pbr" === tt._materialFamily && pt._G && (dt._w = null), Wt && zt(Qt, Dt);
            const Tt = new Set(bt.filter((jt => Qt.meshes.includes(jt) && jt.material === Jt.get(jt) && jt.material?._buildGroup === tt && dt.includes(jt))));
            if (Tt.size !== bt.length && pt.renderables.some((tt => !tt.mesh))) {
              for (const tt of bt) {
                const bt = Qt._meshDisposables.get(tt),
                  dt = Ct.get(tt);
                if (bt && bt !== dt)
                  for (const tt of bt) tt();
                dt && Qt.meshes.includes(tt) ? Qt._meshDisposables.set(tt, dt) : (Qt._meshDisposables.delete(tt), dt && Vt(dt)), dt && jt?.releasePendingDisposers(tt, dt)
              }
              return void(Kt = !0)
            }
            const nt = new Set;
            for (const tt of bt)
              if (Tt.has(tt)) nt.add(tt.material), Qt._runtimeBuilds?.reset(tt);
              else {
                const bt = Ct.get(tt),
                  dt = Qt._meshDisposables.get(tt);
                if (dt && dt !== bt)
                  for (const tt of dt) tt();
                bt && Qt.meshes.includes(tt) ? (Qt._meshDisposables.set(tt, bt), Ct.delete(tt), jt?.releasePendingDisposers(tt, bt)) : Qt._meshDisposables.delete(tt)
              } for (const tt of nt) tt._csmGen = (tt._csmGen ?? 0) + 1;
            const ot = dt.o,
              rt = ot?.length ? new Set(ot) : null;
            for (let tt = Qt._renderables.length - 1; tt >= 0; tt--) {
              const jt = Qt._renderables[tt];
              (Tt.has(jt.mesh) || rt?.has(jt)) && Qt._renderables.splice(tt, 1)
            }
            const it = pt.renderables.filter((tt => !tt.mesh || Tt.has(tt.mesh)));
            Qt._renderables.push(...it), dt.o = it;
            const lt = [...Ct.values()].flat();
            Vt(lt);
            for (const [tt, dt] of Ct) jt?.releasePendingDisposers(tt, dt)
          }, {
            X: Ct
          } = await Promise.resolve().then((() => bt(64768))), Jt = 3;
          for (let jt = 1;; jt++) {
            if (Kt = !1, await Ct(Qt, tt, Dt), Qt._z || qt?._d()) return void(It = !0);
            if (!Kt) break;
            if (jt >= Jt) {
              Rt(tt, dt), Qt._rebuildHook = Wt, nt = !0, It = !0;
              break
            }
          }
          Kt ? pt = !0 : pt = !0
        }
      }

      function rt(tt) {
        for (const jt of tt.meshes) {
          const bt = jt.material?._buildGroup;
          if (bt && !tt._groups.get(bt)?.includes(jt)) return !0
        }
        return !1
      }

      function it(tt) {
        const jt = new Map;
        for (const bt of tt.meshes) {
          const tt = bt.material?._buildGroup;
          if (!tt) continue;
          const dt = jt.get(tt);
          dt ? dt.push(bt) : jt.set(tt, [bt])
        }
        for (const [bt, dt] of tt._groups) {
          const tt = jt.get(bt) ?? [];
          (dt.length !== tt.length || tt.some(((tt, jt) => dt[jt] !== tt))) && (dt.length = 0, dt.push(...tt)), jt.delete(bt)
        }
        for (const [bt, dt] of jt) {
          const jt = dt;
          tt._groups.set(bt, jt)
        }
      }

      function Rt(tt, jt) {
        const bt = jt.o;
        if (bt?.length) {
          const tt = new Set(bt);
          for (let jt = Qt._renderables.length - 1; jt >= 0; jt--) tt.has(Qt._renderables[jt]) && Qt._renderables.splice(jt, 1)
        }
        jt.o = void 0, jt.r = void 0, Qt._runtimeBuilds?.dropBase(tt), Qt._rebuildHook = Wt, nt = !0
      }

      function zt(tt, jt) {
        const bt = new Set(tt._disposables.slice(0, jt));
        for (let dt = tt._disposables.length - 1; dt >= jt; dt--) bt.has(tt._disposables[dt]) && tt._disposables.splice(dt, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);