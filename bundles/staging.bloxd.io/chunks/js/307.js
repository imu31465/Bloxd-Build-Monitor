export const id = 307;
export const ids = [307];
export const modules = {
  44679: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      h: () => pU
    });
    var tU = FU(2408);
    let aU = !1;

    function gU() {
      aU = !0
    }

    function pU() {
      aU && (aU = !1, (0, tU.e)())
    }
  },
  44674: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      f: () => gU,
      j: () => nU
    });
    var tU = FU(44372),
      aU = FU(39375);

    function gU(UU) {
      if (UU.queries.drawCensus() < tU.Gb.BYTES) return null;
      const uU = UU.memoryData(UU.scratch(), tU.Gb.BYTES, 4, "the draw census");
      return null === uU ? null : {
        terrainOpaque: tU.Gb.terrainOpaque(uU, 0),
        terrainTransparent: tU.Gb.terrainTransparent(uU, 0),
        terrainPack: tU.Gb.terrainPack(uU, 0),
        earthSky: tU.Gb.earthSky(uU, 0),
        skyMeshes: tU.Gb.skyMeshes(uU, 0),
        regular: tU.Gb.regular(uU, 0),
        thin: tU.Gb.thin(uU, 0),
        line: tU.Gb.line(uU, 0),
        text: tU.Gb.text(uU, 0),
        particles: tU.Gb.particles(uU, 0),
        terrainParts: tU.Gb.terrainParts(uU, 0),
        terrainCompiling: tU.Gb.terrainCompiling(uU, 0),
        ringCopiesMax: tU.Gb.ringCopiesMax(uU, 0),
        ringBusyWrites: tU.Gb.ringBusyWrites(uU, 0),
        glCalls: tU.Gb.glCalls(uU, 0),
        glDraws: tU.Gb.glDraws(uU, 0),
        glBufferBinds: tU.Gb.glBufferBinds(uU, 0),
        glRangeBinds: tU.Gb.glRangeBinds(uU, 0),
        glAttributes: tU.Gb.glAttributes(uU, 0),
        glUniforms: tU.Gb.glUniforms(uU, 0),
        glBufferWrites: tU.Gb.glBufferWrites(uU, 0),
        glBufferBytes: tU.Gb.glBufferBytes(uU, 0),
        glTextureUploads: tU.Gb.glTextureUploads(uU, 0),
        glTextureBytes: tU.Gb.glTextureBytes(uU, 0),
        glPrograms: tU.Gb.glPrograms(uU, 0),
        glTextureBinds: tU.Gb.glTextureBinds(uU, 0)
      }
    }

    function pU(UU) {
      const {
        terrainOpaque: uU,
        terrainTransparent: FU,
        earthSky: tU,
        skyMeshes: aU,
        regular: gU,
        thin: pU,
        line: nU,
        text: NU,
        particles: dU
      } = UU;
      return uU + FU + tU + aU + gU + pU + nU + NU + dU
    }

    function nU() {
      const UU = (0, aU.l)();
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? function(UU) {
        const uU = gU(UU);
        if (null === uU) return [];
        const {
          terrainOpaque: FU,
          terrainTransparent: tU,
          terrainPack: aU,
          earthSky: nU,
          skyMeshes: NU,
          regular: dU,
          thin: AU,
          line: oU,
          text: WU,
          particles: KU
        } = uU;
        return [{
          label: "Drawn",
          value: `${pU(uU)}`
        }, {
          label: "Terrain",
          value: `${FU} opaque / ${tU} transparent (${aU} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${dU} / ${AU}`
        }, {
          label: "Text / Lines",
          value: `${WU} / ${oU}`
        }, {
          label: "Sky / Particles",
          value: `${nU+NU} / ${KU}`
        }]
      }(UU.api) : []
    }
  },
  44664: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => xU,
      g: () => WU,
      j: () => KU
    });
    var tU = FU(2416),
      aU = FU(1567),
      gU = FU(39375),
      pU = FU(44406),
      nU = FU(44411),
      NU = FU(44438);
    const dU = new aU.d;
    let AU = !1;

    function oU(UU) {
      const uU = (0, gU.l)();
      return null !== uU && +UU === uU.api.localId
    }

    function WU() {
      AU || (AU = !0, (0, NU.m)(pU.l, (UU => {
        var uU, FU;
        const tU = (0, nU.f)(pU.l, UU);
        if (!(0, nU.d)(tU)) return;
        const aU = tU;
        oU(aU.Xu) && KU(aU.Ru, {
          icon: aU.lu,
          level: aU.Tu,
          displayName: null !== (uU = aU.fu) && void 0 !== uU ? uU : null,
          durationMs: null !== (FU = aU.Ou) && void 0 !== FU ? FU : null
        })
      })), (0, NU.m)(pU.K, (UU => {
        const uU = (0, nU.f)(pU.K, UU);
        if (!(0, nU.d)(uU)) return;
        const FU = uU;
        oU(FU.Xu) && tU.c.remove(FU.Ru)
      })), (0, NU.h)((() => {
        tU.c.clear()
      })))
    }

    function KU(UU, uU) {
      tU.c.update(UU, uU), dU.forEach((uU => {
        uU(UU)
      }))
    }
    const xU = {
      localEffectUpdated: {
        watch: UU => dU.add(UU)
      }
    }
  },
  44668: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU
    });
    var tU = FU(6434),
      aU = FU(6432),
      gU = FU(44420),
      pU = FU(44438);
    const nU = new Set(tU.P),
      NU = tU.P.map((UU => (new TextEncoder).encode(UU))),
      dU = new Map;

    function AU(UU, uU) {
      var FU;
      return null === (FU = dU.get(UU)) || void 0 === FU ? void 0 : FU[uU]
    }(0, pU.m)(tU.nc.NewOtherEntitySettings, (UU => {
      UU.payloadKind === aU.mc.Msgpack && NU.some((uU => function(UU, uU) {
        const FU = uU[0];
        for (let tU = UU.indexOf(FU); - 1 !== tU && tU + uU.length <= UU.length; tU = UU.indexOf(FU, tU + 1)) {
          let FU = 1;
          for (; FU < uU.length && UU[tU + FU] === uU[FU];) FU++;
          if (FU === uU.length) return !0
        }
        return !1
      }(UU.payload, uU))) && function(UU) {
        if (null === UU || "object" !== typeof UU || null === UU.settings || "object" !== typeof UU.settings) return;
        const uU = String(UU.eId),
          FU = UU.settings;
        let tU = dU.get(uU);
        for (const aU in FU) {
          if (!nU.has(aU)) continue;
          const UU = FU[aU];
          null === UU || void 0 === UU ? tU && delete tU[aU] : (tU ??= {}, tU[aU] = UU)
        }
        tU && dU.set(uU, tU)
      }((0, gU.d)(UU.payload))
    })), (0, pU.h)((() => {
      dU.clear()
    }))
  },
  44658: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => KU,
      g: () => dU,
      j: () => oU
    });
    var tU = FU(42374),
      aU = FU(2406),
      gU = FU(1567),
      pU = FU(44406),
      nU = FU(44411),
      NU = FU(44438);
    const dU = new tU.b;
    let AU = {};

    function oU(UU) {
      return AU[UU]
    }
    const WU = new gU.d;

    function KU(UU) {
      return WU.add(UU)
    }

    function xU(UU) {
      WU.callEach(UU, "a roster listener")
    }(0, NU.m)(pU.R, (UU => {
      const uU = (0, nU.f)(pU.R, UU);
      if (void 0 === uU) return;
      const FU = uU.Lt.some((UU => {
          let {
            et: uU,
            bt: FU
          } = UU;
          return null !== FU && dU.has(uU) && dU.getName(uU) !== FU
        })),
        {
          added: tU,
          removed: gU,
          settingChanges: NU
        } = dU.apply(uU),
        AU = new Set;
      for (const aU of NU)
        for (const UU in aU.settings) AU.add(UU);
      const oU = FU || tU.length > 0 || gU.length > 0;
      (oU || AU.has("hideNameSeed")) && function() {
        const UU = new Map;
        for (const uU of dU.ids()) {
          const FU = dU.getName(uU),
            tU = dU.getSetting(uU, "hideNameSeed");
          void 0 !== FU && void 0 !== tU && null !== tU && UU.set(FU, tU)
        }
        aU.b.replaceAll(UU)
      }(), xU({
        kind: "roster",
        members: oU,
        settings: AU
      })
    })), (0, NU.m)(pU.G, (UU => {
      const uU = (0, nU.f)(pU.G, UU);
      if (void 0 !== uU) {
        for (const {
            PU: UU,
            hU: FU,
            EU: tU
          }
          of uU) AU[UU] = {
          ...AU[UU],
          [FU]: tU
        };
        xU({
          kind: "cosmetics",
          updates: uU
        })
      }
    })), (0, NU.h)((() => {
      dU.clear(), AU = {}, aU.b.clear(), xU({
        kind: "reset",
        resume: !1
      })
    })), (0, NU.l)((() => {
      dU.clear(), xU({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44671: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => yU,
      f: () => eU,
      j: () => SU,
      k: () => ZU
    });
    var tU = FU(1518),
      aU = FU(708),
      gU = FU(101),
      pU = FU(6434),
      nU = FU(44372),
      NU = FU(44398),
      dU = FU(39375),
      AU = FU(44668),
      oU = FU(44658),
      WU = FU(44411),
      KU = FU(44438);

    function xU(UU) {
      let {
        deadEId: uU,
        killerEId: FU,
        killerLifeformType: tU,
        withItem: aU,
        killstreak: gU
      } = UU;
      return {
        killer: vU({
          eId: FU,
          lifeformType: tU
        }),
        victim: vU({
          eId: uU
        }),
        withItem: aU,
        killstreak: gU
      }
    }

    function LU(UU) {
      let {
        killer: uU,
        victim: FU,
        withItem: tU
      } = UU;
      return {
        killer: vU(uU),
        victim: vU(FU),
        withItem: tU,
        killstreak: 0
      }
    }

    function eU(UU) {
      PU && EU((() => "killed" === UU.kind ? xU(UU.body) : LU(UU.body)))
    }
    const bU = "#2727f1",
      qU = "#912c2c";

    function CU(UU, uU) {
      var FU;
      return oU.g.has(UU) ? null === (FU = oU.g.getSettings(UU)) || void 0 === FU ? void 0 : FU[uU] : (0, AU.c)(UU, uU)
    }

    function vU(UU) {
      var uU, FU, pU, nU, AU;
      let {
        eId: WU,
        name: KU,
        colour: xU,
        lifeformType: LU
      } = UU;
      if (void 0 === WU || null === WU || "" === WU) {
        const UU = KU || null;
        return {
          id: null,
          shownName: UU,
          lifeformType: null === UU && null !== LU && void 0 !== LU ? LU : null,
          colour: xU || null,
          local: !1,
          realName: null
        }
      }
      const eU = String(WU),
        vU = null === (uU = (0, dU.l)()) || void 0 === uU ? void 0 : uU.api,
        iU = void 0 !== vU && String(vU.localId) === eU,
        sU = null !== (FU = oU.g.getName(eU)) && void 0 !== FU ? FU : null,
        GU = null !== (pU = CU(eU, "hideNameSeed")) && void 0 !== pU ? pU : null;
      let PU = null === sU ? null : (0, tU.b)(sU, !gU.featureFlags.canSeeRealPlayerNames, GU) || null,
        hU = null;
      if (null === PU && void 0 !== vU) {
        const UU = vU.getEntityType(eU);
        "Player" !== UU && (PU = (0, NU.f)(vU, +eU) || null), hU = aU.n.includes(UU) ? UU : null
      }
      return {
        id: eU,
        shownName: PU,
        lifeformType: null === PU && null !== (nU = null !== (AU = hU) && void 0 !== AU ? AU : LU) && void 0 !== nU ? nU : null,
        colour: xU || CU(eU, "killfeedColour") || (iU ? bU : qU),
        local: iU,
        realName: sU
      }
    }
    const iU = 32;
    let sU = [],
      GU = null,
      PU = !1,
      hU = !1;

    function EU(UU) {
      null === GU ? (sU.length === iU && sU.shift(), sU.push(UU)) : GU(UU())
    }

    function yU() {
      hU || (hU = !0, (0, KU.m)(pU.nc.PlayerKilled, (UU => {
        const uU = (0, WU.j)(UU);
        (0, WU.d)(uU) && EU((() => xU(uU)))
      })), (0, KU.m)(pU.nc.CustomKillfeed, (UU => {
        const uU = (0, WU.j)(UU);
        (0, WU.d)(uU) && (0, WU.d)(uU.killer) && (0, WU.d)(uU.victim) && EU((() => LU(uU)))
      })), (0, KU.h)((() => {
        sU = []
      })))
    }
    const cU = Object.freeze([0, 0, 0]),
      zU = [0, 0, 0],
      JU = [0, 0, 0],
      SU = {
        kill: {
          watch(UU) {
            if (PU = !0, 0 === sU.length) return GU = UU, () => {
              PU = !1, GU = null
            };
            const uU = setTimeout((() => {
              const uU = sU;
              sU = [], GU = UU;
              for (const tU of uU) try {
                UU(tU())
              } catch (FU) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", FU)
              }
            }), 0);
            return () => {
              clearTimeout(uU), PU = !1, GU = null
            }
          }
        }
      },
      ZU = {
        localPos() {
          const UU = (0, dU.l)();
          if (null === UU) return cU;
          const uU = UU.api.apiView;
          for (let FU = 0; FU < 3; FU++) zU[FU] = nU.x.localPos(uU, 0, FU);
          return zU
        },
        targetedBlockPos() {
          const UU = (0, dU.l)();
          if (null === UU || nU.x.targetBlockId(UU.api.apiView, 0) === nU.cd) return null;
          for (let uU = 0; uU < 3; uU++) JU[uU] = nU.x.targetBlock(UU.api.apiView, 0, uU);
          return JU
        }
      }
  },
  42374: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const uU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const tU of UU.Lt) {
          let UU = this.members.get(tU.et);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(tU.et, UU), uU.added.push(tU.et)), null !== tU.bt && (UU.name = tU.bt), null !== tU.Ct || tU.vt.length > 0) {
            const FU = null === tU.Ct ? {} : JSON.parse(tU.Ct);
            Object.assign(UU.settings, FU);
            for (const uU of tU.vt) delete UU.settings[uU], FU[uU] = void 0;
            uU.settingChanges.push({
              playerId: tU.et,
              settings: FU
            })
          }
        }
        for (const tU of UU.st) {
          const UU = this.members.get(tU);
          var FU;
          if (UU) this.members.delete(tU), uU.removed.push({
            playerId: tU,
            name: null !== (FU = UU.name) && void 0 !== FU ? FU : void 0
          })
        }
        return uU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var uU, FU;
        return null !== (uU = null === (FU = this.members.get(UU)) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : void 0
      }
      getSettings(UU) {
        var uU;
        return null === (uU = this.members.get(UU)) || void 0 === uU ? void 0 : uU.settings
      }
      getSetting(UU, uU) {
        var FU;
        return null === (FU = this.members.get(UU)) || void 0 === FU ? void 0 : FU.settings[uU]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);