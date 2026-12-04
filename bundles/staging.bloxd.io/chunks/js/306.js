export const id = 306;
export const ids = [306];
export const modules = {
  44390: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => bs
    });
    var Ps = qs(2389);
    let as = !1;

    function Ys() {
      as = !0
    }

    function bs() {
      as && (as = !1, (0, Ps.c)())
    }
  },
  44381: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => Ys,
      j: () => gs
    });
    var Ps = qs(44116),
      as = qs(38999);

    function Ys(ss) {
      if (ss.queries.drawCensus() < Ps.wb.BYTES) return null;
      const Ms = ss.memoryData(ss.scratch(), Ps.wb.BYTES, 4, "the draw census");
      return null === Ms ? null : {
        terrainOpaque: Ps.wb.terrainOpaque(Ms, 0),
        terrainTransparent: Ps.wb.terrainTransparent(Ms, 0),
        terrainPack: Ps.wb.terrainPack(Ms, 0),
        earthSky: Ps.wb.earthSky(Ms, 0),
        skyMeshes: Ps.wb.skyMeshes(Ms, 0),
        regular: Ps.wb.regular(Ms, 0),
        thin: Ps.wb.thin(Ms, 0),
        line: Ps.wb.line(Ms, 0),
        text: Ps.wb.text(Ms, 0),
        particles: Ps.wb.particles(Ms, 0),
        terrainParts: Ps.wb.terrainParts(Ms, 0),
        terrainCompiling: Ps.wb.terrainCompiling(Ms, 0),
        ringCopiesMax: Ps.wb.ringCopiesMax(Ms, 0),
        ringBusyWrites: Ps.wb.ringBusyWrites(Ms, 0),
        glCalls: Ps.wb.glCalls(Ms, 0),
        glDraws: Ps.wb.glDraws(Ms, 0),
        glBufferBinds: Ps.wb.glBufferBinds(Ms, 0),
        glRangeBinds: Ps.wb.glRangeBinds(Ms, 0),
        glAttributes: Ps.wb.glAttributes(Ms, 0),
        glUniforms: Ps.wb.glUniforms(Ms, 0),
        glBufferWrites: Ps.wb.glBufferWrites(Ms, 0),
        glBufferBytes: Ps.wb.glBufferBytes(Ms, 0),
        glTextureUploads: Ps.wb.glTextureUploads(Ms, 0),
        glTextureBytes: Ps.wb.glTextureBytes(Ms, 0),
        glPrograms: Ps.wb.glPrograms(Ms, 0),
        glTextureBinds: Ps.wb.glTextureBinds(Ms, 0)
      }
    }

    function bs(ss) {
      const {
        terrainOpaque: Ms,
        terrainTransparent: qs,
        earthSky: Ps,
        skyMeshes: as,
        regular: Ys,
        thin: bs,
        line: gs,
        text: vs,
        particles: Fs
      } = ss;
      return Ms + qs + Ps + as + Ys + bs + gs + vs + Fs
    }

    function gs() {
      const ss = (0, as.k)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const Ms = Ys(ss);
        if (null === Ms) return [];
        const {
          terrainOpaque: qs,
          terrainTransparent: Ps,
          terrainPack: as,
          earthSky: gs,
          skyMeshes: vs,
          regular: Fs,
          thin: zs,
          line: Xs,
          text: ds,
          particles: os
        } = Ms;
        return [{
          label: "Drawn",
          value: `${bs(Ms)}`
        }, {
          label: "Terrain",
          value: `${qs} opaque / ${Ps} transparent (${as} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Fs} / ${zs}`
        }, {
          label: "Text / Lines",
          value: `${ds} / ${Xs}`
        }, {
          label: "Sky / Particles",
          value: `${gs+vs} / ${os}`
        }]
      }(ss.api) : []
    }
  },
  44363: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      g: () => ds,
      h: () => os
    });
    var Ps = qs(2395),
      as = qs(1572),
      Ys = qs(38999),
      bs = qs(44153),
      gs = qs(44156),
      vs = qs(44171);
    const Fs = new as.c;
    let zs = !1;

    function Xs(ss) {
      const Ms = (0, Ys.k)();
      return null !== Ms && +ss === Ms.api.localId
    }

    function ds() {
      zs || (zs = !0, (0, vs.j)(bs.o, (ss => {
        var Ms, qs;
        const Ps = (0, gs.f)(bs.o, ss);
        if (!(0, gs.d)(Ps)) return;
        const as = Ps;
        Xs(as.Is) && os(as.ks, {
          icon: as.tY,
          level: as.ZY,
          displayName: null !== (Ms = as.xs) && void 0 !== Ms ? Ms : null,
          durationMs: null !== (qs = as.GY) && void 0 !== qs ? qs : null
        })
      })), (0, vs.j)(bs.R, (ss => {
        const Ms = (0, gs.f)(bs.R, ss);
        if (!(0, gs.d)(Ms)) return;
        const qs = Ms;
        Xs(qs.Is) && Ps.e.remove(qs.ks)
      })), (0, vs.e)((() => {
        Ps.e.clear()
      })))
    }

    function os(ss, Ms) {
      Ps.e.update(ss, Ms), Fs.forEach((Ms => {
        Ms(ss)
      }))
    }
    const Bs = {
      localEffectUpdated: {
        watch: ss => Fs.add(ss)
      }
    }
  },
  44365: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs
    });
    var Ps = qs(6512),
      as = qs(6510),
      Ys = qs(44160),
      bs = qs(44171);
    const gs = new Set(Ps.J),
      vs = Ps.J.map((ss => (new TextEncoder).encode(ss))),
      Fs = new Map;

    function zs(ss, Ms) {
      var qs;
      return null === (qs = Fs.get(ss)) || void 0 === qs ? void 0 : qs[Ms]
    }(0, bs.j)(Ps.$b.NewOtherEntitySettings, (ss => {
      ss.payloadKind === as.Bc.Msgpack && vs.some((Ms => function(ss, Ms) {
        const qs = Ms[0];
        for (let Ps = ss.indexOf(qs); - 1 !== Ps && Ps + Ms.length <= ss.length; Ps = ss.indexOf(qs, Ps + 1)) {
          let qs = 1;
          for (; qs < Ms.length && ss[Ps + qs] === Ms[qs];) qs++;
          if (qs === Ms.length) return !0
        }
        return !1
      }(ss.payload, Ms))) && function(ss) {
        if (null === ss || "object" !== typeof ss || null === ss.settings || "object" !== typeof ss.settings) return;
        const Ms = String(ss.eId),
          qs = ss.settings;
        let Ps = Fs.get(Ms);
        for (const as in qs) {
          if (!gs.has(as)) continue;
          const ss = qs[as];
          null === ss || void 0 === ss ? Ps && delete Ps[as] : (Ps ??= {}, Ps[as] = ss)
        }
        Ps && Fs.set(Ms, Ps)
      }((0, Ys.e)(ss.payload))
    })), (0, bs.e)((() => {
      Fs.clear()
    }))
  },
  44354: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => os,
      g: () => Fs,
      i: () => Xs
    });
    var Ps = qs(42112),
      as = qs(2380),
      Ys = qs(1572),
      bs = qs(44153),
      gs = qs(44156),
      vs = qs(44171);
    const Fs = new Ps.e;
    let zs = {};

    function Xs(ss) {
      return zs[ss]
    }
    const ds = new Ys.c;

    function os(ss) {
      return ds.add(ss)
    }

    function Bs(ss) {
      ds.callEach(ss, "a roster listener")
    }(0, vs.j)(bs.Z, (ss => {
      const Ms = (0, gs.f)(bs.Z, ss);
      if (void 0 === Ms) return;
      const qs = Ms.WM.some((ss => {
          let {
            EM: Ms,
            cM: qs
          } = ss;
          return null !== qs && Fs.has(Ms) && Fs.getName(Ms) !== qs
        })),
        {
          added: Ps,
          removed: Ys,
          settingChanges: vs
        } = Fs.apply(Ms),
        zs = new Set;
      for (const as of vs)
        for (const ss in as.settings) zs.add(ss);
      const Xs = qs || Ps.length > 0 || Ys.length > 0;
      (Xs || zs.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const Ms of Fs.ids()) {
          const qs = Fs.getName(Ms),
            Ps = Fs.getSetting(Ms, "hideNameSeed");
          void 0 !== qs && void 0 !== Ps && null !== Ps && ss.set(qs, Ps)
        }
        as.c.replaceAll(ss)
      }(), Bs({
        kind: "roster",
        members: Xs,
        settings: zs
      })
    })), (0, vs.j)(bs.O, (ss => {
      const Ms = (0, gs.f)(bs.O, ss);
      if (void 0 !== Ms) {
        for (const {
            yq: ss,
            Cq: qs,
            eq: Ps
          }
          of Ms) zs[ss] = {
          ...zs[ss],
          [qs]: Ps
        };
        Bs({
          kind: "cosmetics",
          updates: Ms
        })
      }
    })), (0, vs.e)((() => {
      Fs.clear(), zs = {}, as.c.clear(), Bs({
        kind: "reset",
        resume: !1
      })
    })), (0, vs.h)((() => {
      Fs.clear(), Bs({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44374: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => ps,
      h: () => is,
      i: () => Is,
      k: () => ks
    });
    var Ps = qs(1528),
      as = qs(758),
      Ys = qs(90),
      bs = qs(6512),
      gs = qs(44116),
      vs = qs(44144),
      Fs = qs(38999),
      zs = qs(44365),
      Xs = qs(44354),
      ds = qs(44156),
      os = qs(44171);

    function Bs(ss) {
      let {
        deadEId: Ms,
        killerEId: qs,
        killerLifeformType: Ps,
        withItem: as,
        killstreak: Ys
      } = ss;
      return {
        killer: Zs({
          eId: qs,
          lifeformType: Ps
        }),
        victim: Zs({
          eId: Ms
        }),
        withItem: as,
        killstreak: Ys
      }
    }

    function Os(ss) {
      let {
        killer: Ms,
        victim: qs,
        withItem: Ps
      } = ss;
      return {
        killer: Zs(Ms),
        victim: Zs(qs),
        withItem: Ps,
        killstreak: 0
      }
    }

    function is(ss) {
      Es && Ss((() => "killed" === ss.kind ? Bs(ss.body) : Os(ss.body)))
    }
    const Ds = "#2727f1",
      ts = "#912c2c";

    function Gs(ss, Ms) {
      var qs;
      return Xs.g.has(ss) ? null === (qs = Xs.g.getSettings(ss)) || void 0 === qs ? void 0 : qs[Ms] : (0, zs.c)(ss, Ms)
    }

    function Zs(ss) {
      var Ms, qs, bs, gs, zs;
      let {
        eId: ds,
        name: os,
        colour: Bs,
        lifeformType: Os
      } = ss;
      if (void 0 === ds || null === ds || "" === ds) {
        const ss = os || null;
        return {
          id: null,
          shownName: ss,
          lifeformType: null === ss && null !== Os && void 0 !== Os ? Os : null,
          colour: Bs || null,
          local: !1,
          realName: null
        }
      }
      const is = String(ds),
        Zs = null === (Ms = (0, Fs.k)()) || void 0 === Ms ? void 0 : Ms.api,
        Us = void 0 !== Zs && String(Zs.localId) === is,
        Qs = null !== (qs = Xs.g.getName(is)) && void 0 !== qs ? qs : null,
        Ws = null !== (bs = Gs(is, "hideNameSeed")) && void 0 !== bs ? bs : null;
      let Es = null === Qs ? null : (0, Ps.e)(Qs, !Ys.featureFlags.canSeeRealPlayerNames, Ws) || null,
        cs = null;
      if (null === Es && void 0 !== Zs) {
        const ss = Zs.getEntityType(is);
        "Player" !== ss && (Es = (0, vs.f)(Zs, +is) || null), cs = as.o.includes(ss) ? ss : null
      }
      return {
        id: is,
        shownName: Es,
        lifeformType: null === Es && null !== (gs = null !== (zs = cs) && void 0 !== zs ? zs : Os) && void 0 !== gs ? gs : null,
        colour: Bs || Gs(is, "killfeedColour") || (Us ? Ds : ts),
        local: Us,
        realName: Qs
      }
    }
    const Us = 32;
    let Qs = [],
      Ws = null,
      Es = !1,
      cs = !1;

    function Ss(ss) {
      null === Ws ? (Qs.length === Us && Qs.shift(), Qs.push(ss)) : Ws(ss())
    }

    function ps() {
      cs || (cs = !0, (0, os.j)(bs.$b.PlayerKilled, (ss => {
        const Ms = (0, ds.g)(ss);
        (0, ds.d)(Ms) && Ss((() => Bs(Ms)))
      })), (0, os.j)(bs.$b.CustomKillfeed, (ss => {
        const Ms = (0, ds.g)(ss);
        (0, ds.d)(Ms) && (0, ds.d)(Ms.killer) && (0, ds.d)(Ms.victim) && Ss((() => Os(Ms)))
      })), (0, os.e)((() => {
        Qs = []
      })))
    }
    const Hs = Object.freeze([0, 0, 0]),
      Ks = [0, 0, 0],
      ns = [0, 0, 0],
      Is = {
        kill: {
          watch(ss) {
            if (Es = !0, 0 === Qs.length) return Ws = ss, () => {
              Es = !1, Ws = null
            };
            const Ms = setTimeout((() => {
              const Ms = Qs;
              Qs = [], Ws = ss;
              for (const Ps of Ms) try {
                ss(Ps())
              } catch (qs) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", qs)
              }
            }), 0);
            return () => {
              clearTimeout(Ms), Es = !1, Ws = null
            }
          }
        }
      },
      ks = {
        localPos() {
          const ss = (0, Fs.k)();
          if (null === ss) return Hs;
          const Ms = ss.api.apiView;
          for (let qs = 0; qs < 3; qs++) Ks[qs] = gs.u.localPos(Ms, 0, qs);
          return Ks
        },
        targetedBlockPos() {
          const ss = (0, Fs.k)();
          if (null === ss || gs.u.targetBlockId(ss.api.apiView, 0) === gs.Qc) return null;
          for (let Ms = 0; Ms < 3; Ms++) ns[Ms] = gs.u.targetBlock(ss.api.apiView, 0, Ms);
          return ns
        }
      }
  },
  42112: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const Ms = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Ps of ss.WM) {
          let ss = this.members.get(Ps.EM);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(Ps.EM, ss), Ms.added.push(Ps.EM)), null !== Ps.cM && (ss.name = Ps.cM), null !== Ps.SM || Ps.pM.length > 0) {
            const qs = null === Ps.SM ? {} : JSON.parse(Ps.SM);
            Object.assign(ss.settings, qs);
            for (const Ms of Ps.pM) delete ss.settings[Ms], qs[Ms] = void 0;
            Ms.settingChanges.push({
              playerId: Ps.EM,
              settings: qs
            })
          }
        }
        for (const Ps of ss.HM) {
          const ss = this.members.get(Ps);
          var qs;
          if (ss) this.members.delete(Ps), Ms.removed.push({
            playerId: Ps,
            name: null !== (qs = ss.name) && void 0 !== qs ? qs : void 0
          })
        }
        return Ms
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var Ms, qs;
        return null !== (Ms = null === (qs = this.members.get(ss)) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : void 0
      }
      getSettings(ss) {
        var Ms;
        return null === (Ms = this.members.get(ss)) || void 0 === Ms ? void 0 : Ms.settings
      }
      getSetting(ss, Ms) {
        var qs;
        return null === (qs = this.members.get(ss)) || void 0 === qs ? void 0 : qs.settings[Ms]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);