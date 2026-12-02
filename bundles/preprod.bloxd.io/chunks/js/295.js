export const id = 295;
export const ids = [295];
export const modules = {
  44146: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      c: () => IV
    });
    var tV = PV(2312);
    let pV = !1;

    function fV() {
      pV = !0
    }

    function IV() {
      pV && (pV = !1, (0, tV.d)())
    }
  },
  44018: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => vV,
      E: () => WV,
      H: () => JV,
      J: () => GV,
      M: () => iV,
      c: () => NV,
      g: () => QV,
      h: () => KV,
      i: () => RV,
      k: () => rV,
      m: () => FV,
      q: () => BV,
      r: () => aV,
      s: () => uV,
      v: () => zV,
      w: () => yV,
      y: () => DV,
      z: () => dV
    });
    var tV = PV(1669),
      pV = PV(32),
      fV = PV(1458),
      IV = PV(3698),
      SV = PV(6255),
      gV = PV(6217),
      jV = PV(5258);
    let ZV, cV = !1,
      bV = !1,
      kV = !1,
      LV = !1;
    const TV = 1300,
      wV = 3e3;
    let nV = 0,
      eV = !1,
      sV = !1,
      YV = 0;
    const UV = 2;
    let CV = !1,
      lV = !1;
    const EV = new Set,
      OV = new Set;

    function FV() {
      return cV
    }

    function KV() {
      return sV
    }

    function rV() {
      return lV
    }

    function WV() {
      return (0, fV.v)() && !lV
    }

    function dV(VV) {
      let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (VV !== lV) {
        lV = VV;
        for (const VV of [...OV]) VV(lV);
        XV && GV()
      }
    }

    function aV(VV) {
      return OV.add(VV), () => {
        OV.delete(VV)
      }
    }

    function iV() {
      (0, SV.i)(IV.u.Menu, (0, fV.v)() ? 0 : IV.u.Menu)
    }

    function zV() {
      sV = !1, YV = 0, iV(), GV()
    }

    function uV(VV) {
      return EV.add(VV), () => {
        EV.delete(VV)
      }
    }

    function vV(VV) {
      bV = !1, VV !== cV && (cV = VV, LV = !1, clearTimeout(ZV), kV = !cV && CV, cV ? (eV = !1, sV = !1, YV = 0) : WV() && !CV && (sV = !0), CV = !1, cV && !WV() && AV(), xV(), kV && GV())
    }

    function DV(VV) {
      VV !== eV && (eV = VV, VV || GV())
    }

    function BV() {
      bV = !1, LV || !0 !== (0, jV.m)() || (LV = !0, clearTimeout(ZV), ZV = setTimeout(oV, TV))
    }

    function QV() {
      return (!bV || performance.now() - nV > wV) && (bV = (0, gV.I)().lockPointer(), nV = performance.now()), bV
    }

    function oV() {
      hV() && qV() && QV()
    }

    function hV() {
      return WV() && !cV && !eV && !(0, tV.i)()
    }

    function qV() {
      return kV && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, jV.e)()
    }

    function GV() {
      WV() ? hV() && !sV && qV() && QV() : cV && !CV && AV()
    }

    function JV() {
      sV ? (0, jV.i)() ? MV() : YV = UV : GV()
    }

    function NV() {
      YV > 0 && 0 === --YV && MV()
    }

    function RV() {
      YV = 0
    }

    function MV() {
      hV() && !0 === (0, jV.m)() && QV()
    }

    function AV() {
      CV = !0, (0, gV.I)().unlockPointer()
    }

    function yV() {
      bV = !1, kV = !1, LV = !1, clearTimeout(ZV), eV = !1, sV = !1, YV = 0, CV = !1;
      const VV = cV;
      cV = !1, VV && xV()
    }

    function xV() {
      for (const VV of [...EV]) VV(cV);
      pV.j.mZ("pointerLockUpdate", cV)
    }
  },
  43995: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      i: () => SV,
      k: () => cV,
      n: () => jV,
      q: () => IV,
      t: () => ZV,
      u: () => gV
    });
    let tV = null,
      pV = null,
      fV = null;

    function IV(VV) {
      tV = VV
    }

    function SV() {
      return tV
    }

    function gV(VV) {
      pV = VV
    }

    function jV() {
      return pV
    }

    function ZV(VV) {
      fV = VV
    }

    function cV() {
      return fV
    }

    function bV() {
      var VV, XV;
      return !0 === (null === (VV = pV) || void 0 === VV || null === (XV = VV.currentViewer) || void 0 === XV ? void 0 : XV.inPlayback)
    }
  },
  44142: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      f: () => fV,
      g: () => SV
    });
    var tV = PV(43896),
      pV = PV(39051);

    function fV(VV) {
      if (VV.queries.drawCensus() < tV.Db.BYTES) return null;
      const XV = VV.memoryData(VV.scratch(), tV.Db.BYTES, 4, "the draw census");
      return null === XV ? null : {
        terrainOpaque: tV.Db.terrainOpaque(XV, 0),
        terrainTransparent: tV.Db.terrainTransparent(XV, 0),
        terrainPack: tV.Db.terrainPack(XV, 0),
        earthSky: tV.Db.earthSky(XV, 0),
        skyMeshes: tV.Db.skyMeshes(XV, 0),
        regular: tV.Db.regular(XV, 0),
        thin: tV.Db.thin(XV, 0),
        line: tV.Db.line(XV, 0),
        text: tV.Db.text(XV, 0),
        particles: tV.Db.particles(XV, 0),
        terrainParts: tV.Db.terrainParts(XV, 0),
        terrainCompiling: tV.Db.terrainCompiling(XV, 0),
        ringCopiesMax: tV.Db.ringCopiesMax(XV, 0),
        ringBusyWrites: tV.Db.ringBusyWrites(XV, 0),
        glCalls: tV.Db.glCalls(XV, 0),
        glDraws: tV.Db.glDraws(XV, 0),
        glBufferBinds: tV.Db.glBufferBinds(XV, 0),
        glRangeBinds: tV.Db.glRangeBinds(XV, 0),
        glAttributes: tV.Db.glAttributes(XV, 0),
        glUniforms: tV.Db.glUniforms(XV, 0),
        glBufferWrites: tV.Db.glBufferWrites(XV, 0),
        glBufferBytes: tV.Db.glBufferBytes(XV, 0),
        glTextureUploads: tV.Db.glTextureUploads(XV, 0),
        glTextureBytes: tV.Db.glTextureBytes(XV, 0),
        glPrograms: tV.Db.glPrograms(XV, 0),
        glTextureBinds: tV.Db.glTextureBinds(XV, 0)
      }
    }

    function IV(VV) {
      const {
        terrainOpaque: XV,
        terrainTransparent: PV,
        earthSky: tV,
        skyMeshes: pV,
        regular: fV,
        thin: IV,
        line: SV,
        text: gV,
        particles: jV
      } = VV;
      return XV + PV + tV + pV + fV + IV + SV + gV + jV
    }

    function SV() {
      const VV = (0, pV.g)();
      return !0 === (null === VV || void 0 === VV ? void 0 : VV.isCoreRunning) ? function(VV) {
        const XV = fV(VV);
        if (null === XV) return [];
        const {
          terrainOpaque: PV,
          terrainTransparent: tV,
          terrainPack: pV,
          earthSky: SV,
          skyMeshes: gV,
          regular: jV,
          thin: ZV,
          line: cV,
          text: bV,
          particles: kV
        } = XV;
        return [{
          label: "Drawn",
          value: `${IV(XV)}`
        }, {
          label: "Terrain",
          value: `${PV} opaque / ${tV} transparent (${pV} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${jV} / ${ZV}`
        }, {
          label: "Text / Lines",
          value: `${bV} / ${cV}`
        }, {
          label: "Sky / Particles",
          value: `${SV+gV} / ${kV}`
        }]
      }(VV.api) : []
    }
  },
  44125: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV,
      c: () => bV,
      f: () => kV
    });
    var tV = PV(2318),
      pV = PV(1462),
      fV = PV(39051),
      IV = PV(43923),
      SV = PV(43928),
      gV = PV(43942);
    const jV = new pV.e;
    let ZV = !1;

    function cV(VV) {
      const XV = (0, fV.g)();
      return null !== XV && +VV === XV.api.localId
    }

    function bV() {
      ZV || (ZV = !0, (0, gV.k)(IV.g, (VV => {
        var XV, PV;
        const tV = (0, SV.f)(IV.g, VV);
        if (!(0, SV.c)(tV)) return;
        const pV = tV;
        cV(pV.ZV) && kV(pV.cV, {
          icon: pV.kV,
          level: pV.TV,
          displayName: null !== (XV = pV.bV) && void 0 !== XV ? XV : null,
          durationMs: null !== (PV = pV.LV) && void 0 !== PV ? PV : null
        })
      })), (0, gV.k)(IV.H, (VV => {
        const XV = (0, SV.f)(IV.H, VV);
        if (!(0, SV.c)(XV)) return;
        const PV = XV;
        cV(PV.ZV) && tV.c.remove(PV.cV)
      })), (0, gV.g)((() => {
        tV.c.clear()
      })))
    }

    function kV(VV, XV) {
      tV.c.update(VV, XV), jV.forEach((XV => {
        XV(VV)
      }))
    }
    const LV = {
      localEffectUpdated: {
        watch: VV => jV.add(VV)
      }
    }
  },
  44133: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV
    });
    var tV = PV(6234),
      pV = PV(6229),
      fV = PV(43931),
      IV = PV(43942);
    const SV = new Set(tV.S),
      gV = tV.S.map((VV => (new TextEncoder).encode(VV))),
      jV = new Map;

    function ZV(VV, XV) {
      var PV;
      return null === (PV = jV.get(VV)) || void 0 === PV ? void 0 : PV[XV]
    }(0, IV.k)(tV.wc.NewOtherEntitySettings, (VV => {
      VV.payloadKind === pV.yc.Msgpack && gV.some((XV => function(VV, XV) {
        const PV = XV[0];
        for (let tV = VV.indexOf(PV); - 1 !== tV && tV + XV.length <= VV.length; tV = VV.indexOf(PV, tV + 1)) {
          let PV = 1;
          for (; PV < XV.length && VV[tV + PV] === XV[PV];) PV++;
          if (PV === XV.length) return !0
        }
        return !1
      }(VV.payload, XV))) && function(VV) {
        if (null === VV || "object" !== typeof VV || null === VV.settings || "object" !== typeof VV.settings) return;
        const XV = String(VV.eId),
          PV = VV.settings;
        let tV = jV.get(XV);
        for (const pV in PV) {
          if (!SV.has(pV)) continue;
          const VV = PV[pV];
          null === VV || void 0 === VV ? tV && delete tV[pV] : (tV ??= {}, tV[pV] = VV)
        }
        tV && jV.set(XV, tV)
      }((0, fV.e)(VV.payload))
    })), (0, IV.g)((() => {
      jV.clear()
    }))
  },
  44118: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => kV,
      e: () => jV,
      i: () => cV
    });
    var tV = PV(41963),
      pV = PV(2305),
      fV = PV(1462),
      IV = PV(43923),
      SV = PV(43928),
      gV = PV(43942);
    const jV = new tV.e;
    let ZV = {};

    function cV(VV) {
      return ZV[VV]
    }
    const bV = new fV.e;

    function kV(VV) {
      return bV.add(VV)
    }

    function LV(VV) {
      bV.callEach(VV, "a roster listener")
    }(0, gV.k)(IV.U, (VV => {
      const XV = (0, SV.f)(IV.U, VV);
      if (void 0 === XV) return;
      const PV = XV.eV.some((VV => {
          let {
            sV: XV,
            YV: PV
          } = VV;
          return null !== PV && jV.has(XV) && jV.getName(XV) !== PV
        })),
        {
          added: tV,
          removed: fV,
          settingChanges: gV
        } = jV.apply(XV),
        ZV = new Set;
      for (const pV of gV)
        for (const VV in pV.settings) ZV.add(VV);
      const cV = PV || tV.length > 0 || fV.length > 0;
      (cV || ZV.has("hideNameSeed")) && function() {
        const VV = new Map;
        for (const XV of jV.ids()) {
          const PV = jV.getName(XV),
            tV = jV.getSetting(XV, "hideNameSeed");
          void 0 !== PV && void 0 !== tV && null !== tV && VV.set(PV, tV)
        }
        pV.d.replaceAll(VV)
      }(), LV({
        kind: "roster",
        members: cV,
        settings: ZV
      })
    })), (0, gV.k)(IV.F, (VV => {
      const XV = (0, SV.f)(IV.F, VV);
      if (void 0 !== XV) {
        for (const {
            df: VV,
            af: PV,
            zf: tV
          }
          of XV) ZV[VV] = {
          ...ZV[VV],
          [PV]: tV
        };
        LV({
          kind: "cosmetics",
          updates: XV
        })
      }
    })), (0, gV.g)((() => {
      jV.clear(), ZV = {}, pV.d.clear(), LV({
        kind: "reset"
      })
    })), (0, gV.h)((() => {
      jV.clear(), LV({
        kind: "reset"
      })
    }))
  },
  44140: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => KV,
      f: () => wV,
      j: () => aV,
      k: () => iV
    });
    var tV = PV(1427),
      pV = PV(670),
      fV = PV(112),
      IV = PV(6234),
      SV = PV(43896),
      gV = PV(43918),
      jV = PV(39051),
      ZV = PV(44133),
      cV = PV(44118),
      bV = PV(43928),
      kV = PV(43942);

    function LV(VV) {
      let {
        deadEId: XV,
        killerEId: PV,
        killerLifeformType: tV,
        withItem: pV,
        killstreak: fV
      } = VV;
      return {
        killer: YV({
          eId: PV,
          lifeformType: tV
        }),
        victim: YV({
          eId: XV
        }),
        withItem: pV,
        killstreak: fV
      }
    }

    function TV(VV) {
      let {
        killer: XV,
        victim: PV,
        withItem: tV
      } = VV;
      return {
        killer: YV(XV),
        victim: YV(PV),
        withItem: tV,
        killstreak: 0
      }
    }

    function wV(VV) {
      EV && FV((() => "killed" === VV.kind ? LV(VV.body) : TV(VV.body)))
    }
    const nV = "#2727f1",
      eV = "#912c2c";

    function sV(VV, XV) {
      var PV;
      return cV.e.has(VV) ? null === (PV = cV.e.getSettings(VV)) || void 0 === PV ? void 0 : PV[XV] : (0, ZV.e)(VV, XV)
    }

    function YV(VV) {
      var XV, PV, IV, SV, ZV;
      let {
        eId: bV,
        name: kV,
        colour: LV,
        lifeformType: TV
      } = VV;
      if (void 0 === bV || null === bV || "" === bV) {
        const VV = kV || null;
        return {
          id: null,
          shownName: VV,
          lifeformType: null === VV && null !== TV && void 0 !== TV ? TV : null,
          colour: LV || null,
          local: !1,
          realName: null
        }
      }
      const wV = String(bV),
        YV = null === (XV = (0, jV.g)()) || void 0 === XV ? void 0 : XV.api,
        UV = void 0 !== YV && String(YV.localId) === wV,
        CV = null !== (PV = cV.e.getName(wV)) && void 0 !== PV ? PV : null,
        lV = null !== (IV = sV(wV, "hideNameSeed")) && void 0 !== IV ? IV : null;
      let EV = null === CV ? null : (0, tV.c)(CV, !fV.featureFlags.canSeeRealPlayerNames, lV) || null,
        OV = null;
      if (null === EV && void 0 !== YV) {
        const VV = YV.getEntityType(wV);
        "Player" !== VV && (EV = (0, gV.k)(YV, +wV) || null), OV = pV.o.includes(VV) ? VV : null
      }
      return {
        id: wV,
        shownName: EV,
        lifeformType: null === EV && null !== (SV = null !== (ZV = OV) && void 0 !== ZV ? ZV : TV) && void 0 !== SV ? SV : null,
        colour: LV || sV(wV, "killfeedColour") || (UV ? nV : eV),
        local: UV,
        realName: CV
      }
    }
    const UV = 32;
    let CV = [],
      lV = null,
      EV = !1,
      OV = !1;

    function FV(VV) {
      null === lV ? (CV.length === UV && CV.shift(), CV.push(VV)) : lV(VV())
    }

    function KV() {
      OV || (OV = !0, (0, kV.k)(IV.wc.PlayerKilled, (VV => {
        const XV = (0, bV.j)(VV);
        (0, bV.c)(XV) && FV((() => LV(XV)))
      })), (0, kV.k)(IV.wc.CustomKillfeed, (VV => {
        const XV = (0, bV.j)(VV);
        (0, bV.c)(XV) && (0, bV.c)(XV.killer) && (0, bV.c)(XV.victim) && FV((() => TV(XV)))
      })), (0, kV.g)((() => {
        CV = []
      })))
    }
    const rV = Object.freeze([0, 0, 0]),
      WV = [0, 0, 0],
      dV = [0, 0, 0],
      aV = {
        kill: {
          watch(VV) {
            if (EV = !0, 0 === CV.length) return lV = VV, () => {
              EV = !1, lV = null
            };
            const XV = setTimeout((() => {
              const XV = CV;
              CV = [], lV = VV;
              for (const tV of XV) try {
                VV(tV())
              } catch (PV) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", PV)
              }
            }), 0);
            return () => {
              clearTimeout(XV), EV = !1, lV = null
            }
          }
        }
      },
      iV = {
        localPos() {
          const VV = (0, jV.g)();
          if (null === VV) return rV;
          const XV = VV.api.apiView;
          for (let PV = 0; PV < 3; PV++) WV[PV] = SV.x.localPos(XV, 0, PV);
          return WV
        },
        targetedBlockPos() {
          const VV = (0, jV.g)();
          if (null === VV || SV.x.targetBlockId(VV.api.apiView, 0) === SV.$c) return null;
          for (let XV = 0; XV < 3; XV++) dV[XV] = SV.x.targetBlock(VV.api.apiView, 0, XV);
          return dV
        }
      }
  },
  41963: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    class tV {
      constructor() {
        this.members = new Map
      }
      apply(VV) {
        const XV = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const tV of VV.eV) {
          let VV = this.members.get(tV.sV);
          if (VV || (VV = {
              name: null,
              settings: {}
            }, this.members.set(tV.sV, VV), XV.added.push(tV.sV)), null !== tV.YV && (VV.name = tV.YV), null !== tV.CV || tV.lV.length > 0) {
            const PV = null === tV.CV ? {} : JSON.parse(tV.CV);
            Object.assign(VV.settings, PV);
            for (const XV of tV.lV) delete VV.settings[XV], PV[XV] = void 0;
            XV.settingChanges.push({
              playerId: tV.sV,
              settings: PV
            })
          }
        }
        for (const tV of VV.EV) {
          const VV = this.members.get(tV);
          var PV;
          if (VV) this.members.delete(tV), XV.removed.push({
            playerId: tV,
            name: null !== (PV = VV.name) && void 0 !== PV ? PV : void 0
          })
        }
        return XV
      }
      has(VV) {
        return this.members.has(VV)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(VV) {
        var XV, PV;
        return null !== (XV = null === (PV = this.members.get(VV)) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : void 0
      }
      getSettings(VV) {
        var XV;
        return null === (XV = this.members.get(VV)) || void 0 === XV ? void 0 : XV.settings
      }
      getSetting(VV, XV) {
        var PV;
        return null === (PV = this.members.get(VV)) || void 0 === PV ? void 0 : PV.settings[XV]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);