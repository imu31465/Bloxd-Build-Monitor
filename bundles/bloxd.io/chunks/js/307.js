export const id = 307;
export const ids = [307];
export const modules = {
  44633: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      h: () => Ys
    });
    var fs = xs(2379);
    let Bs = !1;

    function Gs() {
      Bs = !0
    }

    function Ys() {
      Bs && (Bs = !1, (0, fs.b)())
    }
  },
  44629: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      f: () => Gs,
      i: () => Xs
    });
    var fs = xs(44340),
      Bs = xs(39226);

    function Gs(ss) {
      if (ss.queries.drawCensus() < fs.xb.BYTES) return null;
      const ds = ss.memoryData(ss.scratch(), fs.xb.BYTES, 4, "the draw census");
      return null === ds ? null : {
        terrainOpaque: fs.xb.terrainOpaque(ds, 0),
        terrainTransparent: fs.xb.terrainTransparent(ds, 0),
        terrainPack: fs.xb.terrainPack(ds, 0),
        earthSky: fs.xb.earthSky(ds, 0),
        skyMeshes: fs.xb.skyMeshes(ds, 0),
        regular: fs.xb.regular(ds, 0),
        thin: fs.xb.thin(ds, 0),
        line: fs.xb.line(ds, 0),
        text: fs.xb.text(ds, 0),
        particles: fs.xb.particles(ds, 0),
        terrainParts: fs.xb.terrainParts(ds, 0),
        terrainCompiling: fs.xb.terrainCompiling(ds, 0),
        ringCopiesMax: fs.xb.ringCopiesMax(ds, 0),
        ringBusyWrites: fs.xb.ringBusyWrites(ds, 0),
        glCalls: fs.xb.glCalls(ds, 0),
        glDraws: fs.xb.glDraws(ds, 0),
        glBufferBinds: fs.xb.glBufferBinds(ds, 0),
        glRangeBinds: fs.xb.glRangeBinds(ds, 0),
        glAttributes: fs.xb.glAttributes(ds, 0),
        glUniforms: fs.xb.glUniforms(ds, 0),
        glBufferWrites: fs.xb.glBufferWrites(ds, 0),
        glBufferBytes: fs.xb.glBufferBytes(ds, 0),
        glTextureUploads: fs.xb.glTextureUploads(ds, 0),
        glTextureBytes: fs.xb.glTextureBytes(ds, 0),
        glPrograms: fs.xb.glPrograms(ds, 0),
        glTextureBinds: fs.xb.glTextureBinds(ds, 0)
      }
    }

    function Ys(ss) {
      const {
        terrainOpaque: ds,
        terrainTransparent: xs,
        earthSky: fs,
        skyMeshes: Bs,
        regular: Gs,
        thin: Ys,
        line: Xs,
        text: rs,
        particles: Es
      } = ss;
      return ds + xs + fs + Bs + Gs + Ys + Xs + rs + Es
    }

    function Xs() {
      const ss = (0, Bs.g)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const ds = Gs(ss);
        if (null === ds) return [];
        const {
          terrainOpaque: xs,
          terrainTransparent: fs,
          terrainPack: Bs,
          earthSky: Xs,
          skyMeshes: rs,
          regular: Es,
          thin: qs,
          line: Ns,
          text: Ks,
          particles: ws
        } = ds;
        return [{
          label: "Drawn",
          value: `${Ys(ds)}`
        }, {
          label: "Terrain",
          value: `${xs} opaque / ${fs} transparent (${Bs} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Es} / ${qs}`
        }, {
          label: "Text / Lines",
          value: `${Ks} / ${Ns}`
        }, {
          label: "Sky / Particles",
          value: `${Xs+rs} / ${ws}`
        }]
      }(ss.api) : []
    }
  },
  44617: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ls,
      e: () => Ks,
      g: () => ws
    });
    var fs = xs(2381),
      Bs = xs(1533),
      Gs = xs(39226),
      Ys = xs(44367),
      Xs = xs(44376),
      rs = xs(44394);
    const Es = new Bs.e;
    let qs = !1;

    function Ns(ss) {
      const ds = (0, Gs.g)();
      return null !== ds && +ss === ds.api.localId
    }

    function Ks() {
      qs || (qs = !0, (0, rs.m)(Ys.j, (ss => {
        var ds, xs;
        const fs = (0, Xs.f)(Ys.j, ss);
        if (!(0, Xs.d)(fs)) return;
        const Bs = fs;
        Ns(Bs.Kj) && ws(Bs.wj, {
          icon: Bs.Vj,
          level: Bs.ij,
          displayName: null !== (ds = Bs.Lj) && void 0 !== ds ? ds : null,
          durationMs: null !== (xs = Bs.Fj) && void 0 !== xs ? xs : null
        })
      })), (0, rs.m)(Ys.L, (ss => {
        const ds = (0, Xs.f)(Ys.L, ss);
        if (!(0, Xs.d)(ds)) return;
        const xs = ds;
        Ns(xs.Kj) && fs.c.remove(xs.wj)
      })), (0, rs.g)((() => {
        fs.c.clear()
      })))
    }

    function ws(ss, ds) {
      fs.c.update(ss, ds), Es.forEach((ds => {
        ds(ss)
      }))
    }
    const Ls = {
      localEffectUpdated: {
        watch: ss => Es.add(ss)
      }
    }
  },
  44622: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => qs
    });
    var fs = xs(6612),
      Bs = xs(6603),
      Gs = xs(44383),
      Ys = xs(44394);
    const Xs = new Set(fs.T),
      rs = fs.T.map((ss => (new TextEncoder).encode(ss))),
      Es = new Map;

    function qs(ss, ds) {
      var xs;
      return null === (xs = Es.get(ss)) || void 0 === xs ? void 0 : xs[ds]
    }(0, Ys.m)(fs.dc.NewOtherEntitySettings, (ss => {
      ss.payloadKind === Bs.pc.Msgpack && rs.some((ds => function(ss, ds) {
        const xs = ds[0];
        for (let fs = ss.indexOf(xs); - 1 !== fs && fs + ds.length <= ss.length; fs = ss.indexOf(xs, fs + 1)) {
          let xs = 1;
          for (; xs < ds.length && ss[fs + xs] === ds[xs];) xs++;
          if (xs === ds.length) return !0
        }
        return !1
      }(ss.payload, ds))) && function(ss) {
        if (null === ss || "object" !== typeof ss || null === ss.settings || "object" !== typeof ss.settings) return;
        const ds = String(ss.eId),
          xs = ss.settings;
        let fs = Es.get(ds);
        for (const Bs in xs) {
          if (!Xs.has(Bs)) continue;
          const ss = xs[Bs];
          null === ss || void 0 === ss ? fs && delete fs[Bs] : (fs ??= {}, fs[Bs] = ss)
        }
        fs && Es.set(ds, fs)
      }((0, Gs.c)(ss.payload))
    })), (0, Ys.g)((() => {
      Es.clear()
    }))
  },
  44615: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ws,
      d: () => Es,
      h: () => Ns
    });
    var fs = xs(42338),
      Bs = xs(2371),
      Gs = xs(1533),
      Ys = xs(44367),
      Xs = xs(44376),
      rs = xs(44394);
    const Es = new fs.b;
    let qs = {};

    function Ns(ss) {
      return qs[ss]
    }
    const Ks = new Gs.e;

    function ws(ss) {
      return Ks.add(ss)
    }

    function Ls(ss) {
      Ks.callEach(ss, "a roster listener")
    }(0, rs.m)(Ys.X, (ss => {
      const ds = (0, Xs.f)(Ys.X, ss);
      if (void 0 === ds) return;
      const xs = ds.XJ.some((ss => {
          let {
            rJ: ds,
            EJ: xs
          } = ss;
          return null !== xs && Es.has(ds) && Es.getName(ds) !== xs
        })),
        {
          added: fs,
          removed: Gs,
          settingChanges: rs
        } = Es.apply(ds),
        qs = new Set;
      for (const Bs of rs)
        for (const ss in Bs.settings) qs.add(ss);
      const Ns = xs || fs.length > 0 || Gs.length > 0;
      (Ns || qs.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const ds of Es.ids()) {
          const xs = Es.getName(ds),
            fs = Es.getSetting(ds, "hideNameSeed");
          void 0 !== xs && void 0 !== fs && null !== fs && ss.set(xs, fs)
        }
        Bs.e.replaceAll(ss)
      }(), Ls({
        kind: "roster",
        members: Ns,
        settings: qs
      })
    })), (0, rs.m)(Ys.J, (ss => {
      const ds = (0, Xs.f)(Ys.J, ss);
      if (void 0 !== ds) {
        for (const {
            Oj: ss,
            pj: xs,
            uj: fs
          }
          of ds) qs[ss] = {
          ...qs[ss],
          [xs]: fs
        };
        Ls({
          kind: "cosmetics",
          updates: ds
        })
      }
    })), (0, rs.g)((() => {
      Es.clear(), qs = {}, Bs.e.clear(), Ls({
        kind: "reset",
        resume: !1
      })
    })), (0, rs.k)((() => {
      Es.clear(), Ls({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44625: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => cs,
      h: () => Fs,
      i: () => Ts,
      j: () => ys
    });
    var fs = xs(1495),
      Bs = xs(726),
      Gs = xs(117),
      Ys = xs(6612),
      Xs = xs(44340),
      rs = xs(44361),
      Es = xs(39226),
      qs = xs(44622),
      Ns = xs(44615),
      Ks = xs(44376),
      ws = xs(44394);

    function Ls(ss) {
      let {
        deadEId: ds,
        killerEId: xs,
        killerLifeformType: fs,
        withItem: Bs,
        killstreak: Gs
      } = ss;
      return {
        killer: us({
          eId: xs,
          lifeformType: fs
        }),
        victim: us({
          eId: ds
        }),
        withItem: Bs,
        killstreak: Gs
      }
    }

    function Vs(ss) {
      let {
        killer: ds,
        victim: xs,
        withItem: fs
      } = ss;
      return {
        killer: us(ds),
        victim: us(xs),
        withItem: fs,
        killstreak: 0
      }
    }

    function Fs(ss) {
      Ss && Ws((() => "killed" === ss.kind ? Ls(ss.body) : Vs(ss.body)))
    }
    const is = "#2727f1",
      Os = "#912c2c";

    function ps(ss, ds) {
      var xs;
      return Ns.d.has(ss) ? null === (xs = Ns.d.getSettings(ss)) || void 0 === xs ? void 0 : xs[ds] : (0, qs.e)(ss, ds)
    }

    function us(ss) {
      var ds, xs, Ys, Xs, qs;
      let {
        eId: Ks,
        name: ws,
        colour: Ls,
        lifeformType: Vs
      } = ss;
      if (void 0 === Ks || null === Ks || "" === Ks) {
        const ss = ws || null;
        return {
          id: null,
          shownName: ss,
          lifeformType: null === ss && null !== Vs && void 0 !== Vs ? Vs : null,
          colour: Ls || null,
          local: !1,
          realName: null
        }
      }
      const Fs = String(Ks),
        us = null === (ds = (0, Es.g)()) || void 0 === ds ? void 0 : ds.api,
        gs = void 0 !== us && String(us.localId) === Fs,
        es = null !== (xs = Ns.d.getName(Fs)) && void 0 !== xs ? xs : null,
        Rs = null !== (Ys = ps(Fs, "hideNameSeed")) && void 0 !== Ys ? Ys : null;
      let Ss = null === es ? null : (0, fs.c)(es, !Gs.featureFlags.canSeeRealPlayerNames, Rs) || null,
        bs = null;
      if (null === Ss && void 0 !== us) {
        const ss = us.getEntityType(Fs);
        "Player" !== ss && (Ss = (0, rs.g)(us, +Fs) || null), bs = Bs.l.includes(ss) ? ss : null
      }
      return {
        id: Fs,
        shownName: Ss,
        lifeformType: null === Ss && null !== (Xs = null !== (qs = bs) && void 0 !== qs ? qs : Vs) && void 0 !== Xs ? Xs : null,
        colour: Ls || ps(Fs, "killfeedColour") || (gs ? is : Os),
        local: gs,
        realName: es
      }
    }
    const gs = 32;
    let es = [],
      Rs = null,
      Ss = !1,
      bs = !1;

    function Ws(ss) {
      null === Rs ? (es.length === gs && es.shift(), es.push(ss)) : Rs(ss())
    }

    function cs() {
      bs || (bs = !0, (0, ws.m)(Ys.dc.PlayerKilled, (ss => {
        const ds = (0, Ks.g)(ss);
        (0, Ks.d)(ds) && Ws((() => Ls(ds)))
      })), (0, ws.m)(Ys.dc.CustomKillfeed, (ss => {
        const ds = (0, Ks.g)(ss);
        (0, Ks.d)(ds) && (0, Ks.d)(ds.killer) && (0, Ks.d)(ds.victim) && Ws((() => Vs(ds)))
      })), (0, ws.g)((() => {
        es = []
      })))
    }
    const Hs = Object.freeze([0, 0, 0]),
      vs = [0, 0, 0],
      Us = [0, 0, 0],
      Ts = {
        kill: {
          watch(ss) {
            if (Ss = !0, 0 === es.length) return Rs = ss, () => {
              Ss = !1, Rs = null
            };
            const ds = setTimeout((() => {
              const ds = es;
              es = [], Rs = ss;
              for (const fs of ds) try {
                ss(fs())
              } catch (xs) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", xs)
              }
            }), 0);
            return () => {
              clearTimeout(ds), Ss = !1, Rs = null
            }
          }
        }
      },
      ys = {
        localPos() {
          const ss = (0, Es.g)();
          if (null === ss) return Hs;
          const ds = ss.api.apiView;
          for (let xs = 0; xs < 3; xs++) vs[xs] = Xs.s.localPos(ds, 0, xs);
          return vs
        },
        targetedBlockPos() {
          const ss = (0, Es.g)();
          if (null === ss || Xs.s.targetBlockId(ss.api.apiView, 0) === Xs._c) return null;
          for (let ds = 0; ds < 3; ds++) Us[ds] = Xs.s.targetBlock(ss.api.apiView, 0, ds);
          return Us
        }
      }
  },
  42338: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    class fs {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const ds = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const fs of ss.XJ) {
          let ss = this.members.get(fs.rJ);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(fs.rJ, ss), ds.added.push(fs.rJ)), null !== fs.EJ && (ss.name = fs.EJ), null !== fs.qJ || fs.NJ.length > 0) {
            const xs = null === fs.qJ ? {} : JSON.parse(fs.qJ);
            Object.assign(ss.settings, xs);
            for (const ds of fs.NJ) delete ss.settings[ds], xs[ds] = void 0;
            ds.settingChanges.push({
              playerId: fs.rJ,
              settings: xs
            })
          }
        }
        for (const fs of ss.KJ) {
          const ss = this.members.get(fs);
          var xs;
          if (ss) this.members.delete(fs), ds.removed.push({
            playerId: fs,
            name: null !== (xs = ss.name) && void 0 !== xs ? xs : void 0
          })
        }
        return ds
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var ds, xs;
        return null !== (ds = null === (xs = this.members.get(ss)) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : void 0
      }
      getSettings(ss) {
        var ds;
        return null === (ds = this.members.get(ss)) || void 0 === ds ? void 0 : ds.settings
      }
      getSetting(ss, ds) {
        var xs;
        return null === (xs = this.members.get(ss)) || void 0 === xs ? void 0 : xs.settings[ds]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);