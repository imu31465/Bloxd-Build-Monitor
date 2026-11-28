export const id = 281;
export const ids = [281];
export const modules = {
  43015: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      h: () => WJ
    });
    var eJ = cJ(2094);
    let sJ = !1;

    function nJ() {
      sJ = !0
    }

    function WJ() {
      sJ && (sJ = !1, (0, eJ.d)())
    }
  },
  42865: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => XJ,
      F: () => MJ,
      I: () => zJ,
      L: () => dJ,
      M: () => vJ,
      O: () => DJ,
      R: () => yJ,
      V: () => VJ,
      d: () => BJ,
      f: () => uJ,
      i: () => HJ,
      k: () => rJ,
      l: () => aJ,
      p: () => EJ,
      r: () => YJ,
      u: () => QJ,
      x: () => kJ,
      y: () => GJ
    });
    var eJ = cJ(1471),
      sJ = cJ(18),
      nJ = cJ(1325),
      WJ = cJ(3445),
      PJ = cJ(5695),
      xJ = cJ(5671);
    let FJ, iJ = !1,
      hJ = !1,
      SJ = !1,
      RJ = !1;
    const CJ = 1300,
      tJ = 3e3;
    let gJ = 0,
      pJ = !1,
      qJ = !1,
      jJ = 0;
    const IJ = 2;
    let wJ = !1,
      LJ = !1;
    const AJ = new Set,
      bJ = new Set;

    function EJ() {
      return iJ
    }

    function HJ() {
      return qJ
    }

    function aJ() {
      return LJ
    }

    function vJ() {
      return (0, nJ.w)() && !LJ
    }

    function zJ(JJ) {
      let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (JJ !== LJ) {
        LJ = JJ;
        for (const JJ of [...bJ]) JJ(LJ);
        ZJ && yJ()
      }
    }

    function QJ(JJ) {
      return bJ.add(JJ), () => {
        bJ.delete(JJ)
      }
    }

    function VJ() {
      (0, PJ.h)(WJ.z.Menu, (0, nJ.w)() ? 0 : WJ.z.Menu)
    }

    function GJ() {
      qJ = !1, jJ = 0, VJ(), yJ()
    }

    function kJ(JJ) {
      return AJ.add(JJ), () => {
        AJ.delete(JJ)
      }
    }

    function dJ(JJ) {
      hJ = !1, JJ !== iJ && (iJ = JJ, RJ = !1, clearTimeout(FJ), SJ = !iJ && wJ, iJ ? (pJ = !1, qJ = !1, jJ = 0) : vJ() && !wJ && (qJ = !0), wJ = !1, iJ && !vJ() && fJ(), UJ(), SJ && yJ())
    }

    function MJ(JJ) {
      JJ !== pJ && (pJ = JJ, JJ || yJ())
    }

    function YJ() {
      hJ = !1, RJ || !0 !== lJ() || (RJ = !0, clearTimeout(FJ), FJ = setTimeout(OJ, CJ))
    }

    function uJ() {
      return (!hJ || performance.now() - gJ > tJ) && (hJ = (0, xJ.I)().lockPointer(), gJ = performance.now()), hJ
    }

    function OJ() {
      KJ() && NJ() && uJ()
    }

    function KJ() {
      return vJ() && !iJ && !pJ && !(0, eJ.h)()
    }

    function lJ() {
      var JJ;
      return "undefined" === typeof navigator || null === (JJ = navigator.userActivation) || void 0 === JJ ? void 0 : JJ.isActive
    }

    function NJ() {
      return SJ && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || !1 !== lJ()
    }

    function yJ() {
      vJ() ? KJ() && !qJ && NJ() && uJ() : iJ && !wJ && fJ()
    }

    function DJ() {
      qJ ? navigator.vendor.startsWith("Apple") ? mJ() : jJ = IJ : yJ()
    }

    function BJ() {
      jJ > 0 && 0 === --jJ && mJ()
    }

    function rJ() {
      jJ = 0
    }

    function mJ() {
      KJ() && !0 === lJ() && uJ()
    }

    function fJ() {
      wJ = !0, (0, xJ.I)().unlockPointer()
    }

    function XJ() {
      hJ = !1, SJ = !1, RJ = !1, clearTimeout(FJ), pJ = !1, qJ = !1, jJ = 0, wJ = !1;
      const JJ = iJ;
      iJ = !1, JJ && UJ()
    }

    function UJ() {
      for (const JJ of [...AJ]) JJ(iJ);
      sJ.j.ph("pointerLockUpdate", iJ)
    }
  },
  42847: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ,
      f: () => PJ,
      j: () => hJ,
      k: () => FJ,
      o: () => WJ,
      s: () => iJ,
      v: () => xJ
    });
    let eJ = null,
      sJ = null,
      nJ = null;

    function WJ(JJ) {
      eJ = JJ
    }

    function PJ() {
      return eJ
    }

    function xJ(JJ) {
      sJ = JJ
    }

    function FJ() {
      return sJ
    }

    function iJ(JJ) {
      nJ = JJ
    }

    function hJ() {
      return nJ
    }

    function SJ() {
      var JJ, ZJ;
      return !0 === (null === (JJ = sJ) || void 0 === JJ || null === (ZJ = JJ.currentViewer) || void 0 === ZJ ? void 0 : ZJ.inPlayback)
    }
  },
  43006: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      h: () => nJ,
      i: () => PJ
    });
    var eJ = cJ(42561),
      sJ = cJ(42576);

    function nJ(JJ) {
      if (JJ.queries.drawCensus() < eJ.Qb.BYTES) return null;
      const ZJ = JJ.memoryData(JJ.scratch(), eJ.Qb.BYTES, 4, "the draw census");
      return null === ZJ ? null : {
        terrainOpaque: eJ.Qb.terrainOpaque(ZJ, 0),
        terrainTransparent: eJ.Qb.terrainTransparent(ZJ, 0),
        terrainPack: eJ.Qb.terrainPack(ZJ, 0),
        earthSky: eJ.Qb.earthSky(ZJ, 0),
        skyMeshes: eJ.Qb.skyMeshes(ZJ, 0),
        regular: eJ.Qb.regular(ZJ, 0),
        thin: eJ.Qb.thin(ZJ, 0),
        line: eJ.Qb.line(ZJ, 0),
        text: eJ.Qb.text(ZJ, 0),
        particles: eJ.Qb.particles(ZJ, 0),
        terrainParts: eJ.Qb.terrainParts(ZJ, 0),
        terrainCompiling: eJ.Qb.terrainCompiling(ZJ, 0),
        ringCopiesMax: eJ.Qb.ringCopiesMax(ZJ, 0),
        ringBusyWrites: eJ.Qb.ringBusyWrites(ZJ, 0)
      }
    }

    function WJ(JJ) {
      const {
        terrainOpaque: ZJ,
        terrainTransparent: cJ,
        earthSky: eJ,
        skyMeshes: sJ,
        regular: nJ,
        thin: WJ,
        line: PJ,
        text: xJ,
        particles: FJ
      } = JJ;
      return ZJ + cJ + eJ + sJ + nJ + WJ + PJ + xJ + FJ
    }

    function PJ() {
      const JJ = (0, sJ.f)();
      return !0 === (null === JJ || void 0 === JJ ? void 0 : JJ.isCoreRunning) ? function(JJ) {
        const ZJ = nJ(JJ);
        if (null === ZJ) return [];
        const {
          terrainOpaque: cJ,
          terrainTransparent: eJ,
          terrainPack: sJ,
          earthSky: PJ,
          skyMeshes: xJ,
          regular: FJ,
          thin: iJ,
          line: hJ,
          text: SJ,
          particles: RJ
        } = ZJ;
        return [{
          label: "Drawn",
          value: `${WJ(ZJ)}`
        }, {
          label: "Terrain",
          value: `${cJ} opaque / ${eJ} transparent (${sJ} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${FJ} / ${iJ}`
        }, {
          label: "Text / Lines",
          value: `${SJ} / ${hJ}`
        }, {
          label: "Sky / Particles",
          value: `${PJ+xJ} / ${RJ}`
        }]
      }(JJ.api) : []
    }
  },
  42993: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => CJ,
      g: () => SJ,
      k: () => RJ
    });
    var eJ = cJ(2102),
      sJ = cJ(1329),
      nJ = cJ(42576),
      WJ = cJ(42596),
      PJ = cJ(42598),
      xJ = cJ(42617);
    const FJ = new sJ.b;
    let iJ = !1;

    function hJ(JJ) {
      const ZJ = (0, nJ.f)();
      return null !== ZJ && +JJ === ZJ.api.localId
    }

    function SJ() {
      iJ || (iJ = !0, (0, xJ.l)(WJ.q, (JJ => {
        var ZJ, cJ;
        const eJ = (0, PJ.g)(WJ.q, JJ);
        if (!(0, PJ.c)(eJ)) return;
        const sJ = eJ;
        hJ(sJ.RW) && RJ(sJ.tW, {
          icon: sJ.pW,
          level: sJ.jW,
          displayName: null !== (ZJ = sJ.gW) && void 0 !== ZJ ? ZJ : null,
          durationMs: null !== (cJ = sJ.qW) && void 0 !== cJ ? cJ : null
        })
      })), (0, xJ.l)(WJ.R, (JJ => {
        const ZJ = (0, PJ.g)(WJ.R, JJ);
        if (!(0, PJ.c)(ZJ)) return;
        const cJ = ZJ;
        hJ(cJ.RW) && eJ.c.remove(cJ.tW)
      })), (0, xJ.f)((() => {
        eJ.c.clear()
      })))
    }

    function RJ(JJ, ZJ) {
      eJ.c.update(JJ, ZJ), FJ.forEach((ZJ => {
        ZJ(JJ)
      }))
    }
    const CJ = {
      localEffectUpdated: {
        watch: JJ => FJ.add(JJ)
      }
    }
  },
  42996: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => iJ
    });
    var eJ = cJ(5685),
      sJ = cJ(5680),
      nJ = cJ(42606),
      WJ = cJ(42617);
    const PJ = new Set(eJ.M),
      xJ = eJ.M.map((JJ => (new TextEncoder).encode(JJ))),
      FJ = new Map;

    function iJ(JJ, ZJ) {
      var cJ;
      return null === (cJ = FJ.get(JJ)) || void 0 === cJ ? void 0 : cJ[ZJ]
    }(0, WJ.l)(eJ.yc.NewOtherEntitySettings, (JJ => {
      JJ.payloadKind === sJ.mc.Msgpack && xJ.some((ZJ => function(JJ, ZJ) {
        const cJ = ZJ[0];
        for (let eJ = JJ.indexOf(cJ); - 1 !== eJ && eJ + ZJ.length <= JJ.length; eJ = JJ.indexOf(cJ, eJ + 1)) {
          let cJ = 1;
          for (; cJ < ZJ.length && JJ[eJ + cJ] === ZJ[cJ];) cJ++;
          if (cJ === ZJ.length) return !0
        }
        return !1
      }(JJ.payload, ZJ))) && function(JJ) {
        if (null === JJ || "object" !== typeof JJ || null === JJ.settings || "object" !== typeof JJ.settings) return;
        const ZJ = String(JJ.eId),
          cJ = JJ.settings;
        let eJ = FJ.get(ZJ);
        for (const sJ in cJ) {
          if (!PJ.has(sJ)) continue;
          const JJ = cJ[sJ];
          null === JJ || void 0 === JJ ? eJ && delete eJ[sJ] : (eJ ??= {}, eJ[sJ] = JJ)
        }
        eJ && FJ.set(ZJ, eJ)
      }((0, nJ.e)(JJ.payload))
    })), (0, WJ.f)((() => {
      FJ.clear()
    }))
  },
  42989: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => RJ,
      f: () => FJ,
      g: () => hJ
    });
    var eJ = cJ(40576),
      sJ = cJ(2092),
      nJ = cJ(1329),
      WJ = cJ(42596),
      PJ = cJ(42598),
      xJ = cJ(42617);
    const FJ = new eJ.c;
    let iJ = {};

    function hJ(JJ) {
      return iJ[JJ]
    }
    const SJ = new nJ.b;

    function RJ(JJ) {
      return SJ.add(JJ)
    }

    function CJ(JJ) {
      SJ.callEach(JJ, "a roster listener")
    }(0, xJ.l)(WJ.ab, (JJ => {
      const ZJ = (0, PJ.g)(WJ.ab, JJ);
      if (void 0 === ZJ) return;
      const cJ = ZJ.Qs.some((JJ => {
          let {
            Vs: ZJ,
            Gs: cJ
          } = JJ;
          return null !== cJ && FJ.has(ZJ) && FJ.getName(ZJ) !== cJ
        })),
        {
          added: eJ,
          removed: nJ,
          settingChanges: xJ
        } = FJ.apply(ZJ),
        iJ = new Set;
      for (const sJ of xJ)
        for (const JJ in sJ.settings) iJ.add(JJ);
      const hJ = cJ || eJ.length > 0 || nJ.length > 0;
      (hJ || iJ.has("hideNameSeed")) && function() {
        const JJ = new Map;
        for (const ZJ of FJ.ids()) {
          const cJ = FJ.getName(ZJ),
            eJ = FJ.getSetting(ZJ, "hideNameSeed");
          void 0 !== cJ && void 0 !== eJ && null !== eJ && JJ.set(cJ, eJ)
        }
        sJ.d.replaceAll(JJ)
      }(), CJ({
        kind: "roster",
        members: hJ,
        settings: iJ
      })
    })), (0, xJ.l)(WJ.N, (JJ => {
      const ZJ = (0, PJ.g)(WJ.N, JJ);
      if (void 0 !== ZJ) {
        for (const {
            Ps: JJ,
            xs: cJ,
            Fs: eJ
          }
          of ZJ) iJ[JJ] = {
          ...iJ[JJ],
          [cJ]: eJ
        };
        CJ({
          kind: "cosmetics",
          updates: ZJ
        })
      }
    })), (0, xJ.f)((() => {
      FJ.clear(), iJ = {}, sJ.d.clear(), CJ({
        kind: "reset"
      })
    })), (0, xJ.j)((() => {
      FJ.clear(), CJ({
        kind: "reset"
      })
    }))
  },
  42999: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => aJ,
      h: () => gJ,
      j: () => VJ,
      l: () => GJ
    });
    var eJ = cJ(1297),
      sJ = cJ(636),
      nJ = cJ(80),
      WJ = cJ(5685),
      PJ = cJ(42561),
      xJ = cJ(42593),
      FJ = cJ(42576),
      iJ = cJ(42996),
      hJ = cJ(42989),
      SJ = cJ(42598),
      RJ = cJ(42617);

    function CJ(JJ) {
      let {
        deadEId: ZJ,
        killerEId: cJ,
        killerLifeformType: eJ,
        withItem: sJ,
        killstreak: nJ
      } = JJ;
      return {
        killer: IJ({
          eId: cJ,
          lifeformType: eJ
        }),
        victim: IJ({
          eId: ZJ
        }),
        withItem: sJ,
        killstreak: nJ
      }
    }

    function tJ(JJ) {
      let {
        killer: ZJ,
        victim: cJ,
        withItem: eJ
      } = JJ;
      return {
        killer: IJ(ZJ),
        victim: IJ(cJ),
        withItem: eJ,
        killstreak: 0
      }
    }

    function gJ(JJ) {
      bJ && HJ((() => "killed" === JJ.kind ? CJ(JJ.body) : tJ(JJ.body)))
    }
    const pJ = "#2727f1",
      qJ = "#912c2c";

    function jJ(JJ, ZJ) {
      var cJ;
      return hJ.f.has(JJ) ? null === (cJ = hJ.f.getSettings(JJ)) || void 0 === cJ ? void 0 : cJ[ZJ] : (0, iJ.e)(JJ, ZJ)
    }

    function IJ(JJ) {
      var ZJ, cJ, WJ, PJ, iJ;
      let {
        eId: SJ,
        name: RJ,
        colour: CJ,
        lifeformType: tJ
      } = JJ;
      if (void 0 === SJ || null === SJ || "" === SJ) {
        const JJ = RJ || null;
        return {
          id: null,
          shownName: JJ,
          lifeformType: null === JJ && null !== tJ && void 0 !== tJ ? tJ : null,
          colour: CJ || null,
          local: !1,
          realName: null
        }
      }
      const gJ = String(SJ),
        IJ = null === (ZJ = (0, FJ.f)()) || void 0 === ZJ ? void 0 : ZJ.api,
        wJ = void 0 !== IJ && String(IJ.localId) === gJ,
        LJ = null !== (cJ = hJ.f.getName(gJ)) && void 0 !== cJ ? cJ : null,
        AJ = null !== (WJ = jJ(gJ, "hideNameSeed")) && void 0 !== WJ ? WJ : null;
      let bJ = null === LJ ? null : (0, eJ.e)(LJ, !nJ.featureFlags.canSeeRealPlayerNames, AJ) || null,
        EJ = null;
      if (null === bJ && void 0 !== IJ) {
        const JJ = IJ.getEntityType(gJ);
        "Player" !== JJ && (bJ = (0, xJ.h)(IJ, +gJ) || null), EJ = sJ.i.includes(JJ) ? JJ : null
      }
      return {
        id: gJ,
        shownName: bJ,
        lifeformType: null === bJ && null !== (PJ = null !== (iJ = EJ) && void 0 !== iJ ? iJ : tJ) && void 0 !== PJ ? PJ : null,
        colour: CJ || jJ(gJ, "killfeedColour") || (wJ ? pJ : qJ),
        local: wJ,
        realName: LJ
      }
    }
    const wJ = 32;
    let LJ = [],
      AJ = null,
      bJ = !1,
      EJ = !1;

    function HJ(JJ) {
      null === AJ ? (LJ.length === wJ && LJ.shift(), LJ.push(JJ)) : AJ(JJ())
    }

    function aJ() {
      EJ || (EJ = !0, (0, RJ.l)(WJ.yc.PlayerKilled, (JJ => {
        const ZJ = (0, SJ.i)(JJ);
        (0, SJ.c)(ZJ) && HJ((() => CJ(ZJ)))
      })), (0, RJ.l)(WJ.yc.CustomKillfeed, (JJ => {
        const ZJ = (0, SJ.i)(JJ);
        (0, SJ.c)(ZJ) && (0, SJ.c)(ZJ.killer) && (0, SJ.c)(ZJ.victim) && HJ((() => tJ(ZJ)))
      })), (0, RJ.f)((() => {
        LJ = []
      })))
    }
    const vJ = Object.freeze([0, 0, 0]),
      zJ = [0, 0, 0],
      QJ = [0, 0, 0],
      VJ = {
        kill: {
          watch(JJ) {
            if (bJ = !0, 0 === LJ.length) return AJ = JJ, () => {
              bJ = !1, AJ = null
            };
            const ZJ = setTimeout((() => {
              const ZJ = LJ;
              LJ = [], AJ = JJ;
              for (const eJ of ZJ) try {
                JJ(eJ())
              } catch (cJ) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", cJ)
              }
            }), 0);
            return () => {
              clearTimeout(ZJ), bJ = !1, AJ = null
            }
          }
        }
      },
      GJ = {
        localPos() {
          const JJ = (0, FJ.f)();
          if (null === JJ) return vJ;
          const ZJ = JJ.api.apiView;
          for (let cJ = 0; cJ < 3; cJ++) zJ[cJ] = PJ.z.localPos(ZJ, 0, cJ);
          return zJ
        },
        targetedBlockPos() {
          const JJ = (0, FJ.f)();
          if (null === JJ || PJ.z.targetBlockId(JJ.api.apiView, 0) === PJ.xd) return null;
          for (let ZJ = 0; ZJ < 3; ZJ++) QJ[ZJ] = PJ.z.targetBlock(JJ.api.apiView, 0, ZJ);
          return QJ
        }
      }
  },
  40576: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ
    });
    class eJ {
      constructor() {
        this.members = new Map
      }
      apply(JJ) {
        const ZJ = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const eJ of JJ.Qs) {
          let JJ = this.members.get(eJ.Vs);
          if (JJ || (JJ = {
              name: null,
              settings: {}
            }, this.members.set(eJ.Vs, JJ), ZJ.added.push(eJ.Vs)), null !== eJ.Gs && (JJ.name = eJ.Gs), null !== eJ.ks || eJ.ds.length > 0) {
            const cJ = null === eJ.ks ? {} : JSON.parse(eJ.ks);
            Object.assign(JJ.settings, cJ);
            for (const ZJ of eJ.ds) delete JJ.settings[ZJ], cJ[ZJ] = void 0;
            ZJ.settingChanges.push({
              playerId: eJ.Vs,
              settings: cJ
            })
          }
        }
        for (const eJ of JJ.Ms) {
          const JJ = this.members.get(eJ);
          var cJ;
          if (JJ) this.members.delete(eJ), ZJ.removed.push({
            playerId: eJ,
            name: null !== (cJ = JJ.name) && void 0 !== cJ ? cJ : void 0
          })
        }
        return ZJ
      }
      has(JJ) {
        return this.members.has(JJ)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(JJ) {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = this.members.get(JJ)) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : void 0
      }
      getSettings(JJ) {
        var ZJ;
        return null === (ZJ = this.members.get(JJ)) || void 0 === ZJ ? void 0 : ZJ.settings
      }
      getSetting(JJ, ZJ) {
        var cJ;
        return null === (cJ = this.members.get(JJ)) || void 0 === cJ ? void 0 : cJ.settings[ZJ]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);