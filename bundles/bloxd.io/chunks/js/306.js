export const id = 306;
export const ids = [306];
export const modules = {
  44438: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      f: () => Ps
    });
    var ks = ts(2360);
    let os = !1;

    function Es() {
      os = !0
    }

    function Ps() {
      os && (os = !1, (0, ks.d)())
    }
  },
  44430: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      f: () => Es,
      g: () => Os
    });
    var ks = ts(44137),
      os = ts(39159);

    function Es(ss) {
      if (ss.queries.drawCensus() < ks.Bb.BYTES) return null;
      const Cs = ss.memoryData(ss.scratch(), ks.Bb.BYTES, 4, "the draw census");
      return null === Cs ? null : {
        terrainOpaque: ks.Bb.terrainOpaque(Cs, 0),
        terrainTransparent: ks.Bb.terrainTransparent(Cs, 0),
        terrainPack: ks.Bb.terrainPack(Cs, 0),
        earthSky: ks.Bb.earthSky(Cs, 0),
        skyMeshes: ks.Bb.skyMeshes(Cs, 0),
        regular: ks.Bb.regular(Cs, 0),
        thin: ks.Bb.thin(Cs, 0),
        line: ks.Bb.line(Cs, 0),
        text: ks.Bb.text(Cs, 0),
        particles: ks.Bb.particles(Cs, 0),
        terrainParts: ks.Bb.terrainParts(Cs, 0),
        terrainCompiling: ks.Bb.terrainCompiling(Cs, 0),
        ringCopiesMax: ks.Bb.ringCopiesMax(Cs, 0),
        ringBusyWrites: ks.Bb.ringBusyWrites(Cs, 0),
        glCalls: ks.Bb.glCalls(Cs, 0),
        glDraws: ks.Bb.glDraws(Cs, 0),
        glBufferBinds: ks.Bb.glBufferBinds(Cs, 0),
        glRangeBinds: ks.Bb.glRangeBinds(Cs, 0),
        glAttributes: ks.Bb.glAttributes(Cs, 0),
        glUniforms: ks.Bb.glUniforms(Cs, 0),
        glBufferWrites: ks.Bb.glBufferWrites(Cs, 0),
        glBufferBytes: ks.Bb.glBufferBytes(Cs, 0),
        glTextureUploads: ks.Bb.glTextureUploads(Cs, 0),
        glTextureBytes: ks.Bb.glTextureBytes(Cs, 0),
        glPrograms: ks.Bb.glPrograms(Cs, 0),
        glTextureBinds: ks.Bb.glTextureBinds(Cs, 0)
      }
    }

    function Ps(ss) {
      const {
        terrainOpaque: Cs,
        terrainTransparent: ts,
        earthSky: ks,
        skyMeshes: os,
        regular: Es,
        thin: Ps,
        line: Os,
        text: zs,
        particles: hs
      } = ss;
      return Cs + ts + ks + os + Es + Ps + Os + zs + hs
    }

    function Os() {
      const ss = (0, os.h)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const Cs = Es(ss);
        if (null === Cs) return [];
        const {
          terrainOpaque: ts,
          terrainTransparent: ks,
          terrainPack: os,
          earthSky: Os,
          skyMeshes: zs,
          regular: hs,
          thin: ps,
          line: xs,
          text: Ds,
          particles: qs
        } = Cs;
        return [{
          label: "Drawn",
          value: `${Ps(Cs)}`
        }, {
          label: "Terrain",
          value: `${ts} opaque / ${ks} transparent (${os} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${hs} / ${ps}`
        }, {
          label: "Text / Lines",
          value: `${Ds} / ${xs}`
        }, {
          label: "Sky / Particles",
          value: `${Os+zs} / ${qs}`
        }]
      }(ss.api) : []
    }
  },
  44410: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => fs,
      h: () => Ds,
      l: () => qs
    });
    var ks = ts(2366),
      os = ts(1531),
      Es = ts(39159),
      Ps = ts(44166),
      Os = ts(44172),
      zs = ts(44191);
    const hs = new os.b;
    let ps = !1;

    function xs(ss) {
      const Cs = (0, Es.h)();
      return null !== Cs && +ss === Cs.api.localId
    }

    function Ds() {
      ps || (ps = !0, (0, zs.j)(Ps.j, (ss => {
        var Cs, ts;
        const ks = (0, Os.e)(Ps.j, ss);
        if (!(0, Os.b)(ks)) return;
        const os = ks;
        xs(os.Ks) && qs(os.Rs, {
          icon: os.ZE,
          level: os.JE,
          displayName: null !== (Cs = os.Ls) && void 0 !== Cs ? Cs : null,
          durationMs: null !== (ts = os.QE) && void 0 !== ts ? ts : null
        })
      })), (0, zs.j)(Ps.K, (ss => {
        const Cs = (0, Os.e)(Ps.K, ss);
        if (!(0, Os.b)(Cs)) return;
        const ts = Cs;
        xs(ts.Ks) && ks.b.remove(ts.Rs)
      })), (0, zs.f)((() => {
        ks.b.clear()
      })))
    }

    function qs(ss, Cs) {
      ks.b.update(ss, Cs), hs.forEach((Cs => {
        Cs(ss)
      }))
    }
    const fs = {
      localEffectUpdated: {
        watch: ss => hs.add(ss)
      }
    }
  },
  44416: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps
    });
    var ks = ts(6665),
      os = ts(6656),
      Es = ts(44181),
      Ps = ts(44191);
    const Os = new Set(ks.K),
      zs = ks.K.map((ss => (new TextEncoder).encode(ss))),
      hs = new Map;

    function ps(ss, Cs) {
      var ts;
      return null === (ts = hs.get(ss)) || void 0 === ts ? void 0 : ts[Cs]
    }(0, Ps.j)(ks.lc.NewOtherEntitySettings, (ss => {
      ss.payloadKind === os.wc.Msgpack && zs.some((Cs => function(ss, Cs) {
        const ts = Cs[0];
        for (let ks = ss.indexOf(ts); - 1 !== ks && ks + Cs.length <= ss.length; ks = ss.indexOf(ts, ks + 1)) {
          let ts = 1;
          for (; ts < Cs.length && ss[ks + ts] === Cs[ts];) ts++;
          if (ts === Cs.length) return !0
        }
        return !1
      }(ss.payload, Cs))) && function(ss) {
        if (null === ss || "object" !== typeof ss || null === ss.settings || "object" !== typeof ss.settings) return;
        const Cs = String(ss.eId),
          ts = ss.settings;
        let ks = hs.get(Cs);
        for (const os in ts) {
          if (!Os.has(os)) continue;
          const ss = ts[os];
          null === ss || void 0 === ss ? ks && delete ks[os] : (ks ??= {}, ks[os] = ss)
        }
        ks && hs.set(Cs, ks)
      }((0, Es.b)(ss.payload))
    })), (0, Ps.f)((() => {
      hs.clear()
    }))
  },
  44405: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => qs,
      f: () => hs,
      j: () => xs
    });
    var ks = ts(42179),
      os = ts(2354),
      Es = ts(1531),
      Ps = ts(44166),
      Os = ts(44172),
      zs = ts(44191);
    const hs = new ks.d;
    let ps = {};

    function xs(ss) {
      return ps[ss]
    }
    const Ds = new Es.b;

    function qs(ss) {
      return Ds.add(ss)
    }

    function fs(ss) {
      Ds.callEach(ss, "a roster listener")
    }(0, zs.j)(Ps.S, (ss => {
      const Cs = (0, Os.e)(Ps.S, ss);
      if (void 0 === Cs) return;
      const ts = Cs.VC.some((ss => {
          let {
            aC: Cs,
            FC: ts
          } = ss;
          return null !== ts && hs.has(Cs) && hs.getName(Cs) !== ts
        })),
        {
          added: ks,
          removed: Es,
          settingChanges: zs
        } = hs.apply(Cs),
        ps = new Set;
      for (const os of zs)
        for (const ss in os.settings) ps.add(ss);
      const xs = ts || ks.length > 0 || Es.length > 0;
      (xs || ps.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const Cs of hs.ids()) {
          const ts = hs.getName(Cs),
            ks = hs.getSetting(Cs, "hideNameSeed");
          void 0 !== ts && void 0 !== ks && null !== ks && ss.set(ts, ks)
        }
        os.c.replaceAll(ss)
      }(), fs({
        kind: "roster",
        members: xs,
        settings: ps
      })
    })), (0, zs.j)(Ps.I, (ss => {
      const Cs = (0, Os.e)(Ps.I, ss);
      if (void 0 !== Cs) {
        for (const {
            jt: ss,
            sk: ts,
            Ck: ks
          }
          of Cs) ps[ss] = {
          ...ps[ss],
          [ts]: ks
        };
        fs({
          kind: "cosmetics",
          updates: Cs
        })
      }
    })), (0, zs.f)((() => {
      hs.clear(), ps = {}, os.c.clear(), fs({
        kind: "reset",
        resume: !1
      })
    })), (0, zs.g)((() => {
      hs.clear(), fs({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44425: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Gs,
      f: () => Ts,
      i: () => bs,
      m: () => cs
    });
    var ks = ts(1478),
      os = ts(698),
      Es = ts(91),
      Ps = ts(6665),
      Os = ts(44137),
      zs = ts(44158),
      hs = ts(39159),
      ps = ts(44416),
      xs = ts(44405),
      Ds = ts(44172),
      qs = ts(44191);

    function fs(ss) {
      let {
        deadEId: Cs,
        killerEId: ts,
        killerLifeformType: ks,
        withItem: os,
        killstreak: Es
      } = ss;
      return {
        killer: As({
          eId: ts,
          lifeformType: ks
        }),
        victim: As({
          eId: Cs
        }),
        withItem: os,
        killstreak: Es
      }
    }

    function Hs(ss) {
      let {
        killer: Cs,
        victim: ts,
        withItem: ks
      } = ss;
      return {
        killer: As(Cs),
        victim: As(ts),
        withItem: ks,
        killstreak: 0
      }
    }

    function Ts(ss) {
      vs && Vs((() => "killed" === ss.kind ? fs(ss.body) : Hs(ss.body)))
    }
    const Ms = "#2727f1",
      ws = "#912c2c";

    function Xs(ss, Cs) {
      var ts;
      return xs.f.has(ss) ? null === (ts = xs.f.getSettings(ss)) || void 0 === ts ? void 0 : ts[Cs] : (0, ps.e)(ss, Cs)
    }

    function As(ss) {
      var Cs, ts, Ps, Os, ps;
      let {
        eId: Ds,
        name: qs,
        colour: fs,
        lifeformType: Hs
      } = ss;
      if (void 0 === Ds || null === Ds || "" === Ds) {
        const ss = qs || null;
        return {
          id: null,
          shownName: ss,
          lifeformType: null === ss && null !== Hs && void 0 !== Hs ? Hs : null,
          colour: fs || null,
          local: !1,
          realName: null
        }
      }
      const Ts = String(Ds),
        As = null === (Cs = (0, hs.h)()) || void 0 === Cs ? void 0 : Cs.api,
        Ss = void 0 !== As && String(As.localId) === Ts,
        us = null !== (ts = xs.f.getName(Ts)) && void 0 !== ts ? ts : null,
        ns = null !== (Ps = Xs(Ts, "hideNameSeed")) && void 0 !== Ps ? Ps : null;
      let vs = null === us ? null : (0, ks.d)(us, !Es.featureFlags.canSeeRealPlayerNames, ns) || null,
        ls = null;
      if (null === vs && void 0 !== As) {
        const ss = As.getEntityType(Ts);
        "Player" !== ss && (vs = (0, zs.j)(As, +Ts) || null), ls = os.i.includes(ss) ? ss : null
      }
      return {
        id: Ts,
        shownName: vs,
        lifeformType: null === vs && null !== (Os = null !== (ps = ls) && void 0 !== ps ? ps : Hs) && void 0 !== Os ? Os : null,
        colour: fs || Xs(Ts, "killfeedColour") || (Ss ? Ms : ws),
        local: Ss,
        realName: us
      }
    }
    const Ss = 32;
    let us = [],
      ns = null,
      vs = !1,
      ls = !1;

    function Vs(ss) {
      null === ns ? (us.length === Ss && us.shift(), us.push(ss)) : ns(ss())
    }

    function Gs() {
      ls || (ls = !0, (0, qs.j)(Ps.lc.PlayerKilled, (ss => {
        const Cs = (0, Ds.i)(ss);
        (0, Ds.b)(Cs) && Vs((() => fs(Cs)))
      })), (0, qs.j)(Ps.lc.CustomKillfeed, (ss => {
        const Cs = (0, Ds.i)(ss);
        (0, Ds.b)(Cs) && (0, Ds.b)(Cs.killer) && (0, Ds.b)(Cs.victim) && Vs((() => Hs(Cs)))
      })), (0, qs.f)((() => {
        us = []
      })))
    }
    const as = Object.freeze([0, 0, 0]),
      Fs = [0, 0, 0],
      Bs = [0, 0, 0],
      bs = {
        kill: {
          watch(ss) {
            if (vs = !0, 0 === us.length) return ns = ss, () => {
              vs = !1, ns = null
            };
            const Cs = setTimeout((() => {
              const Cs = us;
              us = [], ns = ss;
              for (const ks of Cs) try {
                ss(ks())
              } catch (ts) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", ts)
              }
            }), 0);
            return () => {
              clearTimeout(Cs), vs = !1, ns = null
            }
          }
        }
      },
      cs = {
        localPos() {
          const ss = (0, hs.h)();
          if (null === ss) return as;
          const Cs = ss.api.apiView;
          for (let ts = 0; ts < 3; ts++) Fs[ts] = Os.z.localPos(Cs, 0, ts);
          return Fs
        },
        targetedBlockPos() {
          const ss = (0, hs.h)();
          if (null === ss || Os.z.targetBlockId(ss.api.apiView, 0) === Os.Uc) return null;
          for (let Cs = 0; Cs < 3; Cs++) Bs[Cs] = Os.z.targetBlock(ss.api.apiView, 0, Cs);
          return Bs
        }
      }
  },
  42179: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const Cs = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const ks of ss.VC) {
          let ss = this.members.get(ks.aC);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(ks.aC, ss), Cs.added.push(ks.aC)), null !== ks.FC && (ss.name = ks.FC), null !== ks.BC || ks.bC.length > 0) {
            const ts = null === ks.BC ? {} : JSON.parse(ks.BC);
            Object.assign(ss.settings, ts);
            for (const Cs of ks.bC) delete ss.settings[Cs], ts[Cs] = void 0;
            Cs.settingChanges.push({
              playerId: ks.aC,
              settings: ts
            })
          }
        }
        for (const ks of ss.cC) {
          const ss = this.members.get(ks);
          var ts;
          if (ss) this.members.delete(ks), Cs.removed.push({
            playerId: ks,
            name: null !== (ts = ss.name) && void 0 !== ts ? ts : void 0
          })
        }
        return Cs
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var Cs, ts;
        return null !== (Cs = null === (ts = this.members.get(ss)) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : void 0
      }
      getSettings(ss) {
        var Cs;
        return null === (Cs = this.members.get(ss)) || void 0 === Cs ? void 0 : Cs.settings
      }
      getSetting(ss, Cs) {
        var ts;
        return null === (ts = this.members.get(ss)) || void 0 === ts ? void 0 : ts.settings[Cs]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);