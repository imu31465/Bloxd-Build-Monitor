export const id = 746;
export const ids = [746];
export const modules = {
  67761: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      rebuildScenePbrPipelines: () => Xs,
      rebuildSceneRenderables: () => rs
    });
    var fs = xs(56637),
      Bs = (ss, ds) => ss.order - ds.order,
      Gs = 8,
      Ys = ss => rs(ss);
    async function Xs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      await Es(ss, "pbr", ds)
    }
    async function rs(ss) {
      await Es(ss, void 0, !1)
    }
    async function Es(ss, ds, Xs) {
      const rs = ss;
      if (!rs._built && !Xs) return;
      const Es = rs._lightListVersion ?? 0,
        qs = rs.surface.engine,
        Ns = ss => {
          rs._z ? ss.forEach((ss => ss())) : (0, fs.f)(qs, (() => ss.forEach((ss => ss()))))
        };
      let Ks = !1,
        ws = !1,
        Ls = !1,
        Vs = !1;
      try {
        for (let ss = 1;; ss++) {
          if (void 0 !== ds) {
            await Fs();
            break
          }
          if (Os(rs), await Fs(), !is(rs)) break;
          if (ss >= Gs) {
            rs._rebuildHook = Ys, Vs = !0, ws = !0;
            break
          }
        }
        Ls = !0
      } finally {
        if (Ks && (rs._renderables.sort(Bs), rs._renderableVersion++, rs._materialEpoch++, rs._built && rs._frameGraph.build()), void 0 === ds && Ls && !ws && (rs._lightListVersion ?? 0) === Es) {
          const ss = rs._pendingTopologyRetirements?.splice(0);
          ss?.length && Ns(ss), Vs || (rs._rebuildHook = void 0)
        }
      }
      async function Fs() {
        for (const [ss, fs] of rs._groups) {
          if (void 0 !== ds && ss._materialFamily !== ds) continue;
          if (0 === fs.length) {
            (fs.o || fs.r) && (ps(ss, fs), Ks = !0);
            continue
          }
          const Bs = rs._runtimeBuilds;
          await (Bs?.wait(fs));
          let Gs = !1;
          const Xs = async () => {
            const ds = rs._runtimeBuilds,
              xs = [...fs].filter((ds => rs.meshes.includes(ds) && ds.material?._buildGroup === ss));
            if (0 === xs.length) return void ps(ss, fs);
            const Ys = !!fs.r,
              Xs = rs._disposables.length,
              Es = new Map,
              qs = new Map(xs.map((ss => [ss, ss.material])));
            for (const ss of xs) {
              const xs = rs._meshDisposables.get(ss);
              xs && (Es.set(ss, xs), rs._meshDisposables.delete(ss), ds?.holdPendingDisposers(ss, xs))
            }
            let Ks, ws;
            rs._p = ss => (ws = ss, !0);
            try {
              Ks = await ss(rs, xs)
            } catch (es) {
              ws?.[1]();
              for (const Bs of xs) {
                const xs = Es.get(Bs),
                  Gs = rs._meshDisposables.get(Bs);
                if (Gs && Gs !== xs)
                  for (const ss of Gs) ss();
                const Ys = rs.meshes.includes(Bs) && Bs.material === qs.get(Bs) && Bs.material?._buildGroup === ss && fs.includes(Bs);
                xs && Ys ? rs._meshDisposables.set(Bs, xs) : (rs._meshDisposables.delete(Bs), xs && Ns(xs)), xs && ds?.releasePendingDisposers(Bs, xs)
              }
              throw es
            } finally {
              delete rs._p
            }
            if (rs._z || Bs?._d()) {
              ws?.[1]();
              for (const ds of xs) {
                const ss = rs._meshDisposables.get(ds),
                  xs = Es.get(ds);
                if (ss && ss !== xs)
                  for (const ds of ss) ds();
                rs._meshDisposables.delete(ds)
              }
              for (const ds of rs._disposables.splice(0)) ds();
              const ss = [...Es.values()].flat();
              Ns(ss);
              for (const [xs, fs] of Es) ds?.releasePendingDisposers(xs, fs);
              return
            }
            ws?.[0](), ss._rebuildSingle = Ks.rebuildSingle, fs.r = rs._runtimeBuilds?.base(ss, Ks.rebuildSingle) ?? Ks.rebuildSingle, "pbr" === ss._materialFamily && Ks._G && (fs._w = null), Ys && us(rs, Xs);
            const Ls = new Set(xs.filter((ds => rs.meshes.includes(ds) && ds.material === qs.get(ds) && ds.material?._buildGroup === ss && fs.includes(ds))));
            if (Ls.size !== xs.length && Ks.renderables.some((ss => !ss.mesh))) {
              for (const ss of xs) {
                const xs = rs._meshDisposables.get(ss),
                  fs = Es.get(ss);
                if (xs && xs !== fs)
                  for (const ss of xs) ss();
                fs && rs.meshes.includes(ss) ? rs._meshDisposables.set(ss, fs) : (rs._meshDisposables.delete(ss), fs && Ns(fs)), fs && ds?.releasePendingDisposers(ss, fs)
              }
              return void(Gs = !0)
            }
            const Vs = new Set;
            for (const ss of xs)
              if (Ls.has(ss)) Vs.add(ss.material), rs._runtimeBuilds?.reset(ss);
              else {
                const xs = Es.get(ss),
                  fs = rs._meshDisposables.get(ss);
                if (fs && fs !== xs)
                  for (const ss of fs) ss();
                xs && rs.meshes.includes(ss) ? (rs._meshDisposables.set(ss, xs), Es.delete(ss), ds?.releasePendingDisposers(ss, xs)) : rs._meshDisposables.delete(ss)
              } for (const ss of Vs) ss._csmGen = (ss._csmGen ?? 0) + 1;
            const Fs = fs.o,
              is = Fs?.length ? new Set(Fs) : null;
            for (let ss = rs._renderables.length - 1; ss >= 0; ss--) {
              const ds = rs._renderables[ss];
              (Ls.has(ds.mesh) || is?.has(ds)) && rs._renderables.splice(ss, 1)
            }
            const Os = Ks.renderables.filter((ss => !ss.mesh || Ls.has(ss.mesh)));
            rs._renderables.push(...Os), fs.o = Os;
            const gs = [...Es.values()].flat();
            Ns(gs);
            for (const [ss, fs] of Es) ds?.releasePendingDisposers(ss, fs)
          }, {
            X: Es
          } = await Promise.resolve().then((() => xs(67296))), qs = 3;
          for (let ds = 1;; ds++) {
            if (Gs = !1, await Es(rs, ss, Xs), rs._z || Bs?._d()) return void(ws = !0);
            if (!Gs) break;
            if (ds >= qs) {
              ps(ss, fs), rs._rebuildHook = Ys, Vs = !0, ws = !0;
              break
            }
          }
          Gs ? Ks = !0 : Ks = !0
        }
      }

      function is(ss) {
        for (const ds of ss.meshes) {
          const xs = ds.material?._buildGroup;
          if (xs && !ss._groups.get(xs)?.includes(ds)) return !0
        }
        return !1
      }

      function Os(ss) {
        const ds = new Map;
        for (const xs of ss.meshes) {
          const ss = xs.material?._buildGroup;
          if (!ss) continue;
          const fs = ds.get(ss);
          fs ? fs.push(xs) : ds.set(ss, [xs])
        }
        for (const [xs, fs] of ss._groups) {
          const ss = ds.get(xs) ?? [];
          (fs.length !== ss.length || ss.some(((ss, ds) => fs[ds] !== ss))) && (fs.length = 0, fs.push(...ss)), ds.delete(xs)
        }
        for (const [xs, fs] of ds) {
          const ds = fs;
          ss._groups.set(xs, ds)
        }
      }

      function ps(ss, ds) {
        const xs = ds.o;
        if (xs?.length) {
          const ss = new Set(xs);
          for (let ds = rs._renderables.length - 1; ds >= 0; ds--) ss.has(rs._renderables[ds]) && rs._renderables.splice(ds, 1)
        }
        ds.o = void 0, ds.r = void 0, rs._runtimeBuilds?.dropBase(ss), rs._rebuildHook = Ys, Vs = !0
      }

      function us(ss, ds) {
        const xs = new Set(ss._disposables.slice(0, ds));
        for (let fs = ss._disposables.length - 1; fs >= ds; fs--) xs.has(ss._disposables[fs]) && ss._disposables.splice(fs, 1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);