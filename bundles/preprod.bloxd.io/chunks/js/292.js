export const id = 292;
export const ids = [292];
export const modules = {
  43657: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      g: () => WF
    });
    var HF = pF(2233);
    let oF = !1;

    function vF() {
      oF = !0
    }

    function WF() {
      oF && (oF = !1, (0, HF.b)())
    }
  },
  43496: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => rF,
      B: () => EF,
      C: () => TF,
      F: () => VF,
      I: () => MF,
      J: () => GF,
      M: () => eF,
      P: () => xF,
      d: () => SF,
      f: () => nF,
      i: () => mF,
      l: () => wF,
      n: () => IF,
      q: () => QF,
      s: () => dF,
      w: () => LF,
      x: () => aF,
      y: () => fF
    });
    var HF = pF(1603),
      oF = pF(23),
      vF = pF(1433),
      WF = pF(3518),
      tF = pF(6085),
      KF = pF(6058),
      zF = pF(5039);
    let CF, qF = !1,
      gF = !1,
      iF = !1,
      lF = !1;
    const sF = 1300,
      ZF = 3e3;
    let yF = 0,
      JF = !1,
      RF = !1,
      DF = 0;
    const hF = 2;
    let bF = !1,
      OF = !1;
    const YF = new Set,
      XF = new Set;

    function QF() {
      return qF
    }

    function mF() {
      return RF
    }

    function IF() {
      return OF
    }

    function MF() {
      return (0, vF.o)() && !OF
    }

    function TF(FF) {
      let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (FF !== OF) {
        OF = FF;
        for (const FF of [...XF]) FF(OF);
        jF && eF()
      }
    }

    function LF(FF) {
      return XF.add(FF), () => {
        XF.delete(FF)
      }
    }

    function xF() {
      (0, tF.j)(WF.u.Menu, (0, vF.o)() ? 0 : WF.u.Menu)
    }

    function fF() {
      RF = !1, DF = 0, xF(), eF()
    }

    function aF(FF) {
      return YF.add(FF), () => {
        YF.delete(FF)
      }
    }

    function VF(FF) {
      gF = !1, FF !== qF && (qF = FF, lF = !1, clearTimeout(CF), iF = !qF && bF, qF ? (JF = !1, RF = !1, DF = 0) : MF() && !bF && (RF = !0), bF = !1, qF && !MF() && uF(), kF(), iF && eF())
    }

    function EF(FF) {
      FF !== JF && (JF = FF, FF || eF())
    }

    function dF() {
      gF = !1, lF || !0 !== (0, zF.h)() || (lF = !0, clearTimeout(CF), CF = setTimeout(BF, sF))
    }

    function nF() {
      return (!gF || performance.now() - yF > ZF) && (gF = (0, KF.H)().lockPointer(), yF = performance.now()), gF
    }

    function BF() {
      AF() && UF() && nF()
    }

    function AF() {
      return MF() && !qF && !JF && !(0, HF.o)()
    }

    function UF() {
      return iF && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, zF.e)()
    }

    function eF() {
      MF() ? AF() && !RF && UF() && nF() : qF && !bF && uF()
    }

    function GF() {
      RF ? (0, zF.g)() ? cF() : DF = hF : eF()
    }

    function SF() {
      DF > 0 && 0 === --DF && cF()
    }

    function wF() {
      DF = 0
    }

    function cF() {
      AF() && !0 === (0, zF.h)() && nF()
    }

    function uF() {
      bF = !0, (0, KF.H)().unlockPointer()
    }

    function rF() {
      gF = !1, iF = !1, lF = !1, clearTimeout(CF), JF = !1, RF = !1, DF = 0, bF = !1;
      const FF = qF;
      qF = !1, FF && kF()
    }

    function kF() {
      for (const FF of [...YF]) FF(qF);
      oF.l.Hq("pointerLockUpdate", qF)
    }
  },
  43475: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF,
      f: () => tF,
      j: () => qF,
      n: () => zF,
      p: () => WF,
      q: () => CF,
      s: () => KF
    });
    let HF = null,
      oF = null,
      vF = null;

    function WF(FF) {
      HF = FF
    }

    function tF() {
      return HF
    }

    function KF(FF) {
      oF = FF
    }

    function zF() {
      return oF
    }

    function CF(FF) {
      vF = FF
    }

    function qF() {
      return vF
    }

    function gF() {
      var FF, jF;
      return !0 === (null === (FF = oF) || void 0 === FF || null === (jF = FF.currentViewer) || void 0 === jF ? void 0 : jF.inPlayback)
    }
  },
  43648: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => vF,
      h: () => tF
    });
    var HF = pF(43346),
      oF = pF(38593);

    function vF(FF) {
      if (FF.queries.drawCensus() < HF.Jb.BYTES) return null;
      const jF = FF.memoryData(FF.scratch(), HF.Jb.BYTES, 4, "the draw census");
      return null === jF ? null : {
        terrainOpaque: HF.Jb.terrainOpaque(jF, 0),
        terrainTransparent: HF.Jb.terrainTransparent(jF, 0),
        terrainPack: HF.Jb.terrainPack(jF, 0),
        earthSky: HF.Jb.earthSky(jF, 0),
        skyMeshes: HF.Jb.skyMeshes(jF, 0),
        regular: HF.Jb.regular(jF, 0),
        thin: HF.Jb.thin(jF, 0),
        line: HF.Jb.line(jF, 0),
        text: HF.Jb.text(jF, 0),
        particles: HF.Jb.particles(jF, 0),
        terrainParts: HF.Jb.terrainParts(jF, 0),
        terrainCompiling: HF.Jb.terrainCompiling(jF, 0),
        ringCopiesMax: HF.Jb.ringCopiesMax(jF, 0),
        ringBusyWrites: HF.Jb.ringBusyWrites(jF, 0),
        glCalls: HF.Jb.glCalls(jF, 0),
        glDraws: HF.Jb.glDraws(jF, 0),
        glBufferBinds: HF.Jb.glBufferBinds(jF, 0),
        glRangeBinds: HF.Jb.glRangeBinds(jF, 0),
        glAttributes: HF.Jb.glAttributes(jF, 0),
        glUniforms: HF.Jb.glUniforms(jF, 0),
        glBufferWrites: HF.Jb.glBufferWrites(jF, 0),
        glBufferBytes: HF.Jb.glBufferBytes(jF, 0),
        glTextureUploads: HF.Jb.glTextureUploads(jF, 0),
        glTextureBytes: HF.Jb.glTextureBytes(jF, 0),
        glPrograms: HF.Jb.glPrograms(jF, 0),
        glTextureBinds: HF.Jb.glTextureBinds(jF, 0)
      }
    }

    function WF(FF) {
      const {
        terrainOpaque: jF,
        terrainTransparent: pF,
        earthSky: HF,
        skyMeshes: oF,
        regular: vF,
        thin: WF,
        line: tF,
        text: KF,
        particles: zF
      } = FF;
      return jF + pF + HF + oF + vF + WF + tF + KF + zF
    }

    function tF() {
      const FF = (0, oF.i)();
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isCoreRunning) ? function(FF) {
        const jF = vF(FF);
        if (null === jF) return [];
        const {
          terrainOpaque: pF,
          terrainTransparent: HF,
          terrainPack: oF,
          earthSky: tF,
          skyMeshes: KF,
          regular: zF,
          thin: CF,
          line: qF,
          text: gF,
          particles: iF
        } = jF;
        return [{
          label: "Drawn",
          value: `${WF(jF)}`
        }, {
          label: "Terrain",
          value: `${pF} opaque / ${HF} transparent (${oF} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${zF} / ${CF}`
        }, {
          label: "Text / Lines",
          value: `${gF} / ${qF}`
        }, {
          label: "Sky / Particles",
          value: `${tF+KF} / ${iF}`
        }]
      }(FF.api) : []
    }
  },
  43636: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      h: () => gF,
      i: () => iF
    });
    var HF = pF(2238),
      oF = pF(1441),
      vF = pF(38593),
      WF = pF(43381),
      tF = pF(43383),
      KF = pF(43407);
    const zF = new oF.b;
    let CF = !1;

    function qF(FF) {
      const jF = (0, vF.i)();
      return null !== jF && +FF === jF.api.localId
    }

    function gF() {
      CF || (CF = !0, (0, KF.m)(WF.k, (FF => {
        var jF, pF;
        const HF = (0, tF.f)(WF.k, FF);
        if (!(0, tF.b)(HF)) return;
        const oF = HF;
        qF(oF.CF) && iF(oF.qF, {
          icon: oF.iF,
          level: oF.sF,
          displayName: null !== (jF = oF.gF) && void 0 !== jF ? jF : null,
          durationMs: null !== (pF = oF.lF) && void 0 !== pF ? pF : null
        })
      })), (0, KF.m)(WF.P, (FF => {
        const jF = (0, tF.f)(WF.P, FF);
        if (!(0, tF.b)(jF)) return;
        const pF = jF;
        qF(pF.CF) && HF.e.remove(pF.qF)
      })), (0, KF.e)((() => {
        HF.e.clear()
      })))
    }

    function iF(FF, jF) {
      HF.e.update(FF, jF), zF.forEach((jF => {
        jF(FF)
      }))
    }
    const lF = {
      localEffectUpdated: {
        watch: FF => zF.add(FF)
      }
    }
  },
  43640: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF
    });
    var HF = pF(6070),
      oF = pF(6064),
      vF = pF(43390),
      WF = pF(43407);
    const tF = new Set(HF.R),
      KF = HF.R.map((FF => (new TextEncoder).encode(FF))),
      zF = new Map;

    function CF(FF, jF) {
      var pF;
      return null === (pF = zF.get(FF)) || void 0 === pF ? void 0 : pF[jF]
    }(0, WF.m)(HF.mc.NewOtherEntitySettings, (FF => {
      FF.payloadKind === oF.oc.Msgpack && KF.some((jF => function(FF, jF) {
        const pF = jF[0];
        for (let HF = FF.indexOf(pF); - 1 !== HF && HF + jF.length <= FF.length; HF = FF.indexOf(pF, HF + 1)) {
          let pF = 1;
          for (; pF < jF.length && FF[HF + pF] === jF[pF];) pF++;
          if (pF === jF.length) return !0
        }
        return !1
      }(FF.payload, jF))) && function(FF) {
        if (null === FF || "object" !== typeof FF || null === FF.settings || "object" !== typeof FF.settings) return;
        const jF = String(FF.eId),
          pF = FF.settings;
        let HF = zF.get(jF);
        for (const oF in pF) {
          if (!tF.has(oF)) continue;
          const FF = pF[oF];
          null === FF || void 0 === FF ? HF && delete HF[oF] : (HF ??= {}, HF[oF] = FF)
        }
        HF && zF.set(jF, HF)
      }((0, vF.d)(FF.payload))
    })), (0, WF.e)((() => {
      zF.clear()
    }))
  },
  43631: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => iF,
      d: () => zF,
      e: () => qF
    });
    var HF = pF(41401),
      oF = pF(2226),
      vF = pF(1441),
      WF = pF(43381),
      tF = pF(43383),
      KF = pF(43407);
    const zF = new HF.d;
    let CF = {};

    function qF(FF) {
      return CF[FF]
    }
    const gF = new vF.b;

    function iF(FF) {
      return gF.add(FF)
    }

    function lF(FF) {
      gF.callEach(FF, "a roster listener")
    }(0, KF.m)(WF.V, (FF => {
      const jF = (0, tF.f)(WF.V, FF);
      if (void 0 === jF) return;
      const pF = jF.JF.some((FF => {
          let {
            RF: jF,
            DF: pF
          } = FF;
          return null !== pF && zF.has(jF) && zF.getName(jF) !== pF
        })),
        {
          added: HF,
          removed: vF,
          settingChanges: KF
        } = zF.apply(jF),
        CF = new Set;
      for (const oF of KF)
        for (const FF in oF.settings) CF.add(FF);
      const qF = pF || HF.length > 0 || vF.length > 0;
      (qF || CF.has("hideNameSeed")) && function() {
        const FF = new Map;
        for (const jF of zF.ids()) {
          const pF = zF.getName(jF),
            HF = zF.getSetting(jF, "hideNameSeed");
          void 0 !== pF && void 0 !== HF && null !== HF && FF.set(pF, HF)
        }
        oF.e.replaceAll(FF)
      }(), lF({
        kind: "roster",
        members: qF,
        settings: CF
      })
    })), (0, KF.m)(WF.O, (FF => {
      const jF = (0, tF.f)(WF.O, FF);
      if (void 0 !== jF) {
        for (const {
            av: FF,
            Vv: pF,
            Ev: HF
          }
          of jF) CF[FF] = {
          ...CF[FF],
          [pF]: HF
        };
        lF({
          kind: "cosmetics",
          updates: jF
        })
      }
    })), (0, KF.e)((() => {
      zF.clear(), CF = {}, oF.e.clear(), lF({
        kind: "reset"
      })
    })), (0, KF.i)((() => {
      zF.clear(), lF({
        kind: "reset"
      })
    }))
  },
  43643: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => mF,
      d: () => ZF,
      e: () => LF,
      h: () => xF
    });
    var HF = pF(1404),
      oF = pF(640),
      vF = pF(84),
      WF = pF(6070),
      tF = pF(43346),
      KF = pF(43375),
      zF = pF(38593),
      CF = pF(43640),
      qF = pF(43631),
      gF = pF(43383),
      iF = pF(43407);

    function lF(FF) {
      let {
        deadEId: jF,
        killerEId: pF,
        killerLifeformType: HF,
        withItem: oF,
        killstreak: vF
      } = FF;
      return {
        killer: DF({
          eId: pF,
          lifeformType: HF
        }),
        victim: DF({
          eId: jF
        }),
        withItem: oF,
        killstreak: vF
      }
    }

    function sF(FF) {
      let {
        killer: jF,
        victim: pF,
        withItem: HF
      } = FF;
      return {
        killer: DF(jF),
        victim: DF(pF),
        withItem: HF,
        killstreak: 0
      }
    }

    function ZF(FF) {
      YF && QF((() => "killed" === FF.kind ? lF(FF.body) : sF(FF.body)))
    }
    const yF = "#2727f1",
      JF = "#912c2c";

    function RF(FF, jF) {
      var pF;
      return qF.d.has(FF) ? null === (pF = qF.d.getSettings(FF)) || void 0 === pF ? void 0 : pF[jF] : (0, CF.d)(FF, jF)
    }

    function DF(FF) {
      var jF, pF, WF, tF, CF;
      let {
        eId: gF,
        name: iF,
        colour: lF,
        lifeformType: sF
      } = FF;
      if (void 0 === gF || null === gF || "" === gF) {
        const FF = iF || null;
        return {
          id: null,
          shownName: FF,
          lifeformType: null === FF && null !== sF && void 0 !== sF ? sF : null,
          colour: lF || null,
          local: !1,
          realName: null
        }
      }
      const ZF = String(gF),
        DF = null === (jF = (0, zF.i)()) || void 0 === jF ? void 0 : jF.api,
        hF = void 0 !== DF && String(DF.localId) === ZF,
        bF = null !== (pF = qF.d.getName(ZF)) && void 0 !== pF ? pF : null,
        OF = null !== (WF = RF(ZF, "hideNameSeed")) && void 0 !== WF ? WF : null;
      let YF = null === bF ? null : (0, HF.b)(bF, !vF.featureFlags.canSeeRealPlayerNames, OF) || null,
        XF = null;
      if (null === YF && void 0 !== DF) {
        const FF = DF.getEntityType(ZF);
        "Player" !== FF && (YF = (0, KF.i)(DF, +ZF) || null), XF = oF.h.includes(FF) ? FF : null
      }
      return {
        id: ZF,
        shownName: YF,
        lifeformType: null === YF && null !== (tF = null !== (CF = XF) && void 0 !== CF ? CF : sF) && void 0 !== tF ? tF : null,
        colour: lF || RF(ZF, "killfeedColour") || (hF ? yF : JF),
        local: hF,
        realName: bF
      }
    }
    const hF = 32;
    let bF = [],
      OF = null,
      YF = !1,
      XF = !1;

    function QF(FF) {
      null === OF ? (bF.length === hF && bF.shift(), bF.push(FF)) : OF(FF())
    }

    function mF() {
      XF || (XF = !0, (0, iF.m)(WF.mc.PlayerKilled, (FF => {
        const jF = (0, gF.i)(FF);
        (0, gF.b)(jF) && QF((() => lF(jF)))
      })), (0, iF.m)(WF.mc.CustomKillfeed, (FF => {
        const jF = (0, gF.i)(FF);
        (0, gF.b)(jF) && (0, gF.b)(jF.killer) && (0, gF.b)(jF.victim) && QF((() => sF(jF)))
      })), (0, iF.e)((() => {
        bF = []
      })))
    }
    const IF = Object.freeze([0, 0, 0]),
      MF = [0, 0, 0],
      TF = [0, 0, 0],
      LF = {
        kill: {
          watch(FF) {
            if (YF = !0, 0 === bF.length) return OF = FF, () => {
              YF = !1, OF = null
            };
            const jF = setTimeout((() => {
              const jF = bF;
              bF = [], OF = FF;
              for (const HF of jF) try {
                FF(HF())
              } catch (pF) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", pF)
              }
            }), 0);
            return () => {
              clearTimeout(jF), YF = !1, OF = null
            }
          }
        }
      },
      xF = {
        localPos() {
          const FF = (0, zF.i)();
          if (null === FF) return IF;
          const jF = FF.api.apiView;
          for (let pF = 0; pF < 3; pF++) MF[pF] = tF.v.localPos(jF, 0, pF);
          return MF
        },
        targetedBlockPos() {
          const FF = (0, zF.i)();
          if (null === FF || tF.v.targetBlockId(FF.api.apiView, 0) === tF.nd) return null;
          for (let jF = 0; jF < 3; jF++) TF[jF] = tF.v.targetBlock(FF.api.apiView, 0, jF);
          return TF
        }
      }
  },
  41401: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      constructor() {
        this.members = new Map
      }
      apply(FF) {
        const jF = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const HF of FF.JF) {
          let FF = this.members.get(HF.RF);
          if (FF || (FF = {
              name: null,
              settings: {}
            }, this.members.set(HF.RF, FF), jF.added.push(HF.RF)), null !== HF.DF && (FF.name = HF.DF), null !== HF.hF || HF.bF.length > 0) {
            const pF = null === HF.hF ? {} : JSON.parse(HF.hF);
            Object.assign(FF.settings, pF);
            for (const jF of HF.bF) delete FF.settings[jF], pF[jF] = void 0;
            jF.settingChanges.push({
              playerId: HF.RF,
              settings: pF
            })
          }
        }
        for (const HF of FF.YF) {
          const FF = this.members.get(HF);
          var pF;
          if (FF) this.members.delete(HF), jF.removed.push({
            playerId: HF,
            name: null !== (pF = FF.name) && void 0 !== pF ? pF : void 0
          })
        }
        return jF
      }
      has(FF) {
        return this.members.has(FF)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(FF) {
        var jF, pF;
        return null !== (jF = null === (pF = this.members.get(FF)) || void 0 === pF ? void 0 : pF.name) && void 0 !== jF ? jF : void 0
      }
      getSettings(FF) {
        var jF;
        return null === (jF = this.members.get(FF)) || void 0 === jF ? void 0 : jF.settings
      }
      getSetting(FF, jF) {
        var pF;
        return null === (pF = this.members.get(FF)) || void 0 === pF ? void 0 : pF.settings[jF]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);