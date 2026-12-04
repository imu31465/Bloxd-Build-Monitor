export const id = 306;
export const ids = [306];
export const modules = {
  44282: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      c: () => uF
    });
    var KF = IF(2313);
    let sF = !1;

    function AF() {
      sF = !0
    }

    function uF() {
      sF && (sF = !1, (0, KF.b)())
    }
  },
  44278: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      h: () => AF,
      l: () => iF
    });
    var KF = IF(44027),
      sF = IF(39086);

    function AF(FF) {
      if (FF.queries.drawCensus() < KF.Eb.BYTES) return null;
      const cF = FF.memoryData(FF.scratch(), KF.Eb.BYTES, 4, "the draw census");
      return null === cF ? null : {
        terrainOpaque: KF.Eb.terrainOpaque(cF, 0),
        terrainTransparent: KF.Eb.terrainTransparent(cF, 0),
        terrainPack: KF.Eb.terrainPack(cF, 0),
        earthSky: KF.Eb.earthSky(cF, 0),
        skyMeshes: KF.Eb.skyMeshes(cF, 0),
        regular: KF.Eb.regular(cF, 0),
        thin: KF.Eb.thin(cF, 0),
        line: KF.Eb.line(cF, 0),
        text: KF.Eb.text(cF, 0),
        particles: KF.Eb.particles(cF, 0),
        terrainParts: KF.Eb.terrainParts(cF, 0),
        terrainCompiling: KF.Eb.terrainCompiling(cF, 0),
        ringCopiesMax: KF.Eb.ringCopiesMax(cF, 0),
        ringBusyWrites: KF.Eb.ringBusyWrites(cF, 0),
        glCalls: KF.Eb.glCalls(cF, 0),
        glDraws: KF.Eb.glDraws(cF, 0),
        glBufferBinds: KF.Eb.glBufferBinds(cF, 0),
        glRangeBinds: KF.Eb.glRangeBinds(cF, 0),
        glAttributes: KF.Eb.glAttributes(cF, 0),
        glUniforms: KF.Eb.glUniforms(cF, 0),
        glBufferWrites: KF.Eb.glBufferWrites(cF, 0),
        glBufferBytes: KF.Eb.glBufferBytes(cF, 0),
        glTextureUploads: KF.Eb.glTextureUploads(cF, 0),
        glTextureBytes: KF.Eb.glTextureBytes(cF, 0),
        glPrograms: KF.Eb.glPrograms(cF, 0),
        glTextureBinds: KF.Eb.glTextureBinds(cF, 0)
      }
    }

    function uF(FF) {
      const {
        terrainOpaque: cF,
        terrainTransparent: IF,
        earthSky: KF,
        skyMeshes: sF,
        regular: AF,
        thin: uF,
        line: iF,
        text: bF,
        particles: oF
      } = FF;
      return cF + IF + KF + sF + AF + uF + iF + bF + oF
    }

    function iF() {
      const FF = (0, sF.k)();
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isCoreRunning) ? function(FF) {
        const cF = AF(FF);
        if (null === cF) return [];
        const {
          terrainOpaque: IF,
          terrainTransparent: KF,
          terrainPack: sF,
          earthSky: iF,
          skyMeshes: bF,
          regular: oF,
          thin: rF,
          line: GF,
          text: kF,
          particles: QF
        } = cF;
        return [{
          label: "Drawn",
          value: `${uF(cF)}`
        }, {
          label: "Terrain",
          value: `${IF} opaque / ${KF} transparent (${sF} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${oF} / ${rF}`
        }, {
          label: "Text / Lines",
          value: `${kF} / ${GF}`
        }, {
          label: "Sky / Particles",
          value: `${iF+bF} / ${QF}`
        }]
      }(FF.api) : []
    }
  },
  44264: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => YF,
      i: () => kF,
      l: () => QF
    });
    var KF = IF(2320),
      sF = IF(1502),
      AF = IF(39086),
      uF = IF(44055),
      iF = IF(44058),
      bF = IF(44073);
    const oF = new sF.b;
    let rF = !1;

    function GF(FF) {
      const cF = (0, AF.k)();
      return null !== cF && +FF === cF.api.localId
    }

    function kF() {
      rF || (rF = !0, (0, bF.l)(uF.m, (FF => {
        var cF, IF;
        const KF = (0, iF.f)(uF.m, FF);
        if (!(0, iF.d)(KF)) return;
        const sF = KF;
        GF(sF.LF) && QF(sF.CF, {
          icon: sF.eA,
          level: sF.LA,
          displayName: null !== (cF = sF.xF) && void 0 !== cF ? cF : null,
          durationMs: null !== (IF = sF.DA) && void 0 !== IF ? IF : null
        })
      })), (0, bF.l)(uF.P, (FF => {
        const cF = (0, iF.f)(uF.P, FF);
        if (!(0, iF.d)(cF)) return;
        const IF = cF;
        GF(IF.LF) && KF.c.remove(IF.CF)
      })), (0, bF.g)((() => {
        KF.c.clear()
      })))
    }

    function QF(FF, cF) {
      KF.c.update(FF, cF), oF.forEach((cF => {
        cF(FF)
      }))
    }
    const YF = {
      localEffectUpdated: {
        watch: FF => oF.add(FF)
      }
    }
  },
  44269: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => rF
    });
    var KF = IF(6512),
      sF = IF(6506),
      AF = IF(44060),
      uF = IF(44073);
    const iF = new Set(KF.S),
      bF = KF.S.map((FF => (new TextEncoder).encode(FF))),
      oF = new Map;

    function rF(FF, cF) {
      var IF;
      return null === (IF = oF.get(FF)) || void 0 === IF ? void 0 : IF[cF]
    }(0, uF.l)(KF.sc.NewOtherEntitySettings, (FF => {
      FF.payloadKind === sF.bc.Msgpack && bF.some((cF => function(FF, cF) {
        const IF = cF[0];
        for (let KF = FF.indexOf(IF); - 1 !== KF && KF + cF.length <= FF.length; KF = FF.indexOf(IF, KF + 1)) {
          let IF = 1;
          for (; IF < cF.length && FF[KF + IF] === cF[IF];) IF++;
          if (IF === cF.length) return !0
        }
        return !1
      }(FF.payload, cF))) && function(FF) {
        if (null === FF || "object" !== typeof FF || null === FF.settings || "object" !== typeof FF.settings) return;
        const cF = String(FF.eId),
          IF = FF.settings;
        let KF = oF.get(cF);
        for (const sF in IF) {
          if (!iF.has(sF)) continue;
          const FF = IF[sF];
          null === FF || void 0 === FF ? KF && delete KF[sF] : (KF ??= {}, KF[sF] = FF)
        }
        KF && oF.set(cF, KF)
      }((0, AF.e)(FF.payload))
    })), (0, uF.g)((() => {
      oF.clear()
    }))
  },
  44257: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => QF,
      f: () => oF,
      g: () => GF
    });
    var KF = IF(42025),
      sF = IF(2306),
      AF = IF(1502),
      uF = IF(44055),
      iF = IF(44058),
      bF = IF(44073);
    const oF = new KF.b;
    let rF = {};

    function GF(FF) {
      return rF[FF]
    }
    const kF = new AF.b;

    function QF(FF) {
      return kF.add(FF)
    }

    function YF(FF) {
      kF.callEach(FF, "a roster listener")
    }(0, bF.l)(uF.U, (FF => {
      const cF = (0, iF.f)(uF.U, FF);
      if (void 0 === cF) return;
      const IF = cF.Jc.some((FF => {
          let {
            Sc: cF,
            Vc: IF
          } = FF;
          return null !== IF && oF.has(cF) && oF.getName(cF) !== IF
        })),
        {
          added: KF,
          removed: AF,
          settingChanges: bF
        } = oF.apply(cF),
        rF = new Set;
      for (const sF of bF)
        for (const FF in sF.settings) rF.add(FF);
      const GF = IF || KF.length > 0 || AF.length > 0;
      (GF || rF.has("hideNameSeed")) && function() {
        const FF = new Map;
        for (const cF of oF.ids()) {
          const IF = oF.getName(cF),
            KF = oF.getSetting(cF, "hideNameSeed");
          void 0 !== IF && void 0 !== KF && null !== KF && FF.set(IF, KF)
        }
        sF.c.replaceAll(FF)
      }(), YF({
        kind: "roster",
        members: GF,
        settings: rF
      })
    })), (0, bF.l)(uF.O, (FF => {
      const cF = (0, iF.f)(uF.O, FF);
      if (void 0 !== cF) {
        for (const {
            lI: FF,
            HI: IF,
            OI: KF
          }
          of cF) rF[FF] = {
          ...rF[FF],
          [IF]: KF
        };
        YF({
          kind: "cosmetics",
          updates: cF
        })
      }
    })), (0, bF.g)((() => {
      oF.clear(), rF = {}, sF.c.clear(), YF({
        kind: "reset",
        resume: !1
      })
    })), (0, bF.h)((() => {
      oF.clear(), YF({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44271: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => LF,
      i: () => BF,
      j: () => qF,
      n: () => PF
    });
    var KF = IF(1467),
      sF = IF(730),
      AF = IF(120),
      uF = IF(6512),
      iF = IF(44027),
      bF = IF(44050),
      oF = IF(39086),
      rF = IF(44269),
      GF = IF(44257),
      kF = IF(44058),
      QF = IF(44073);

    function YF(FF) {
      let {
        deadEId: cF,
        killerEId: IF,
        killerLifeformType: KF,
        withItem: sF,
        killstreak: AF
      } = FF;
      return {
        killer: tF({
          eId: IF,
          lifeformType: KF
        }),
        victim: tF({
          eId: cF
        }),
        withItem: sF,
        killstreak: AF
      }
    }

    function zF(FF) {
      let {
        killer: cF,
        victim: IF,
        withItem: KF
      } = FF;
      return {
        killer: tF(cF),
        victim: tF(IF),
        withItem: KF,
        killstreak: 0
      }
    }

    function BF(FF) {
      MF && DF((() => "killed" === FF.kind ? YF(FF.body) : zF(FF.body)))
    }
    const JF = "#2727f1",
      SF = "#912c2c";

    function VF(FF, cF) {
      var IF;
      return GF.f.has(FF) ? null === (IF = GF.f.getSettings(FF)) || void 0 === IF ? void 0 : IF[cF] : (0, rF.b)(FF, cF)
    }

    function tF(FF) {
      var cF, IF, uF, iF, rF;
      let {
        eId: kF,
        name: QF,
        colour: YF,
        lifeformType: zF
      } = FF;
      if (void 0 === kF || null === kF || "" === kF) {
        const FF = QF || null;
        return {
          id: null,
          shownName: FF,
          lifeformType: null === FF && null !== zF && void 0 !== zF ? zF : null,
          colour: YF || null,
          local: !1,
          realName: null
        }
      }
      const BF = String(kF),
        tF = null === (cF = (0, oF.k)()) || void 0 === cF ? void 0 : cF.api,
        RF = void 0 !== tF && String(tF.localId) === BF,
        pF = null !== (IF = GF.f.getName(BF)) && void 0 !== IF ? IF : null,
        fF = null !== (uF = VF(BF, "hideNameSeed")) && void 0 !== uF ? uF : null;
      let MF = null === pF ? null : (0, KF.d)(pF, !AF.featureFlags.canSeeRealPlayerNames, fF) || null,
        eF = null;
      if (null === MF && void 0 !== tF) {
        const FF = tF.getEntityType(BF);
        "Player" !== FF && (MF = (0, bF.h)(tF, +BF) || null), eF = sF.l.includes(FF) ? FF : null
      }
      return {
        id: BF,
        shownName: MF,
        lifeformType: null === MF && null !== (iF = null !== (rF = eF) && void 0 !== rF ? rF : zF) && void 0 !== iF ? iF : null,
        colour: YF || VF(BF, "killfeedColour") || (RF ? JF : SF),
        local: RF,
        realName: pF
      }
    }
    const RF = 32;
    let pF = [],
      fF = null,
      MF = !1,
      eF = !1;

    function DF(FF) {
      null === fF ? (pF.length === RF && pF.shift(), pF.push(FF)) : fF(FF())
    }

    function LF() {
      eF || (eF = !0, (0, QF.l)(uF.sc.PlayerKilled, (FF => {
        const cF = (0, kF.i)(FF);
        (0, kF.d)(cF) && DF((() => YF(cF)))
      })), (0, QF.l)(uF.sc.CustomKillfeed, (FF => {
        const cF = (0, kF.i)(FF);
        (0, kF.d)(cF) && (0, kF.d)(cF.killer) && (0, kF.d)(cF.victim) && DF((() => zF(cF)))
      })), (0, QF.g)((() => {
        pF = []
      })))
    }
    const CF = Object.freeze([0, 0, 0]),
      xF = [0, 0, 0],
      aF = [0, 0, 0],
      qF = {
        kill: {
          watch(FF) {
            if (MF = !0, 0 === pF.length) return fF = FF, () => {
              MF = !1, fF = null
            };
            const cF = setTimeout((() => {
              const cF = pF;
              pF = [], fF = FF;
              for (const KF of cF) try {
                FF(KF())
              } catch (IF) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", IF)
              }
            }), 0);
            return () => {
              clearTimeout(cF), MF = !1, fF = null
            }
          }
        }
      },
      PF = {
        localPos() {
          const FF = (0, oF.k)();
          if (null === FF) return CF;
          const cF = FF.api.apiView;
          for (let IF = 0; IF < 3; IF++) xF[IF] = iF.C.localPos(cF, 0, IF);
          return xF
        },
        targetedBlockPos() {
          const FF = (0, oF.k)();
          if (null === FF || iF.C.targetBlockId(FF.api.apiView, 0) === iF.gd) return null;
          for (let cF = 0; cF < 3; cF++) aF[cF] = iF.C.targetBlock(FF.api.apiView, 0, cF);
          return aF
        }
      }
  },
  42025: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      constructor() {
        this.members = new Map
      }
      apply(FF) {
        const cF = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const KF of FF.Jc) {
          let FF = this.members.get(KF.Sc);
          if (FF || (FF = {
              name: null,
              settings: {}
            }, this.members.set(KF.Sc, FF), cF.added.push(KF.Sc)), null !== KF.Vc && (FF.name = KF.Vc), null !== KF.tc || KF.Rc.length > 0) {
            const IF = null === KF.tc ? {} : JSON.parse(KF.tc);
            Object.assign(FF.settings, IF);
            for (const cF of KF.Rc) delete FF.settings[cF], IF[cF] = void 0;
            cF.settingChanges.push({
              playerId: KF.Sc,
              settings: IF
            })
          }
        }
        for (const KF of FF.fc) {
          const FF = this.members.get(KF);
          var IF;
          if (FF) this.members.delete(KF), cF.removed.push({
            playerId: KF,
            name: null !== (IF = FF.name) && void 0 !== IF ? IF : void 0
          })
        }
        return cF
      }
      has(FF) {
        return this.members.has(FF)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(FF) {
        var cF, IF;
        return null !== (cF = null === (IF = this.members.get(FF)) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : void 0
      }
      getSettings(FF) {
        var cF;
        return null === (cF = this.members.get(FF)) || void 0 === cF ? void 0 : cF.settings
      }
      getSetting(FF, cF) {
        var IF;
        return null === (IF = this.members.get(FF)) || void 0 === IF ? void 0 : IF.settings[cF]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);