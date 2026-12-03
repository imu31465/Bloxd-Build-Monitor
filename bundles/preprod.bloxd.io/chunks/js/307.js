export const id = 307;
export const ids = [307];
export const modules = {
  44485: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      g: () => eI
    });
    var WI = sI(2461);
    let QI = !1;

    function TI() {
      QI = !0
    }

    function eI() {
      QI && (QI = !1, (0, WI.e)())
    }
  },
  44483: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      f: () => TI,
      h: () => gI
    });
    var WI = sI(44198),
      QI = sI(39247);

    function TI(II) {
      if (II.queries.drawCensus() < WI.mb.BYTES) return null;
      const RI = II.memoryData(II.scratch(), WI.mb.BYTES, 4, "the draw census");
      return null === RI ? null : {
        terrainOpaque: WI.mb.terrainOpaque(RI, 0),
        terrainTransparent: WI.mb.terrainTransparent(RI, 0),
        terrainPack: WI.mb.terrainPack(RI, 0),
        earthSky: WI.mb.earthSky(RI, 0),
        skyMeshes: WI.mb.skyMeshes(RI, 0),
        regular: WI.mb.regular(RI, 0),
        thin: WI.mb.thin(RI, 0),
        line: WI.mb.line(RI, 0),
        text: WI.mb.text(RI, 0),
        particles: WI.mb.particles(RI, 0),
        terrainParts: WI.mb.terrainParts(RI, 0),
        terrainCompiling: WI.mb.terrainCompiling(RI, 0),
        ringCopiesMax: WI.mb.ringCopiesMax(RI, 0),
        ringBusyWrites: WI.mb.ringBusyWrites(RI, 0),
        glCalls: WI.mb.glCalls(RI, 0),
        glDraws: WI.mb.glDraws(RI, 0),
        glBufferBinds: WI.mb.glBufferBinds(RI, 0),
        glRangeBinds: WI.mb.glRangeBinds(RI, 0),
        glAttributes: WI.mb.glAttributes(RI, 0),
        glUniforms: WI.mb.glUniforms(RI, 0),
        glBufferWrites: WI.mb.glBufferWrites(RI, 0),
        glBufferBytes: WI.mb.glBufferBytes(RI, 0),
        glTextureUploads: WI.mb.glTextureUploads(RI, 0),
        glTextureBytes: WI.mb.glTextureBytes(RI, 0),
        glPrograms: WI.mb.glPrograms(RI, 0),
        glTextureBinds: WI.mb.glTextureBinds(RI, 0)
      }
    }

    function eI(II) {
      const {
        terrainOpaque: RI,
        terrainTransparent: sI,
        earthSky: WI,
        skyMeshes: QI,
        regular: TI,
        thin: eI,
        line: gI,
        text: MI,
        particles: OI
      } = II;
      return RI + sI + WI + QI + TI + eI + gI + MI + OI
    }

    function gI() {
      const II = (0, QI.k)();
      return !0 === (null === II || void 0 === II ? void 0 : II.isCoreRunning) ? function(II) {
        const RI = TI(II);
        if (null === RI) return [];
        const {
          terrainOpaque: sI,
          terrainTransparent: WI,
          terrainPack: QI,
          earthSky: gI,
          skyMeshes: MI,
          regular: OI,
          thin: lI,
          line: AI,
          text: cI,
          particles: zI
        } = RI;
        return [{
          label: "Drawn",
          value: `${eI(RI)}`
        }, {
          label: "Terrain",
          value: `${sI} opaque / ${WI} transparent (${QI} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${OI} / ${lI}`
        }, {
          label: "Text / Lines",
          value: `${cI} / ${AI}`
        }, {
          label: "Sky / Particles",
          value: `${gI+MI} / ${zI}`
        }]
      }(II.api) : []
    }
  },
  44467: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JI,
      e: () => cI,
      i: () => zI
    });
    var WI = sI(2464),
      QI = sI(1596),
      TI = sI(39247),
      eI = sI(44234),
      gI = sI(44239),
      MI = sI(44254);
    const OI = new QI.d;
    let lI = !1;

    function AI(II) {
      const RI = (0, TI.k)();
      return null !== RI && +II === RI.api.localId
    }

    function cI() {
      lI || (lI = !0, (0, MI.j)(eI.m, (II => {
        var RI, sI;
        const WI = (0, gI.d)(eI.m, II);
        if (!(0, gI.b)(WI)) return;
        const QI = WI;
        AI(QI.UR) && zI(QI.GR, {
          icon: QI.NR,
          level: QI.oR,
          displayName: null !== (RI = QI.uR) && void 0 !== RI ? RI : null,
          durationMs: null !== (sI = QI.aR) && void 0 !== sI ? sI : null
        })
      })), (0, MI.j)(eI.R, (II => {
        const RI = (0, gI.d)(eI.R, II);
        if (!(0, gI.b)(RI)) return;
        const sI = RI;
        AI(sI.UR) && WI.b.remove(sI.GR)
      })), (0, MI.f)((() => {
        WI.b.clear()
      })))
    }

    function zI(II, RI) {
      WI.b.update(II, RI), OI.forEach((RI => {
        RI(II)
      }))
    }
    const JI = {
      localEffectUpdated: {
        watch: II => OI.add(II)
      }
    }
  },
  44475: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI
    });
    var WI = sI(6453),
      QI = sI(6446),
      TI = sI(44241),
      eI = sI(44254);
    const gI = new Set(WI.O),
      MI = WI.O.map((II => (new TextEncoder).encode(II))),
      OI = new Map;

    function lI(II, RI) {
      var sI;
      return null === (sI = OI.get(II)) || void 0 === sI ? void 0 : sI[RI]
    }(0, eI.j)(WI.kc.NewOtherEntitySettings, (II => {
      II.payloadKind === QI.Ac.Msgpack && MI.some((RI => function(II, RI) {
        const sI = RI[0];
        for (let WI = II.indexOf(sI); - 1 !== WI && WI + RI.length <= II.length; WI = II.indexOf(sI, WI + 1)) {
          let sI = 1;
          for (; sI < RI.length && II[WI + sI] === RI[sI];) sI++;
          if (sI === RI.length) return !0
        }
        return !1
      }(II.payload, RI))) && function(II) {
        if (null === II || "object" !== typeof II || null === II.settings || "object" !== typeof II.settings) return;
        const RI = String(II.eId),
          sI = II.settings;
        let WI = OI.get(RI);
        for (const QI in sI) {
          if (!gI.has(QI)) continue;
          const II = sI[QI];
          null === II || void 0 === II ? WI && delete WI[QI] : (WI ??= {}, WI[QI] = II)
        }
        WI && OI.set(RI, WI)
      }((0, TI.d)(II.payload))
    })), (0, eI.f)((() => {
      OI.clear()
    }))
  },
  44463: (II, RI, sI) => {
    sI.d(RI, {
      e: () => zI,
      i: () => OI,
      m: () => AI
    });
    var WI = sI(42231),
      QI = sI(2456),
      TI = sI(1596),
      eI = sI(44234),
      gI = sI(44239),
      MI = sI(44254);
    const OI = new WI.b;
    let lI = {};

    function AI(II) {
      return lI[II]
    }
    const cI = new TI.d;

    function zI(II) {
      return cI.add(II)
    }

    function JI(II) {
      cI.callEach(II, "a roster listener")
    }(0, MI.j)(eI.cb, (II => {
      const RI = (0, gI.d)(eI.cb, II);
      if (void 0 === RI) return;
      const sI = RI.pW.some((II => {
          let {
            vW: RI,
            KW: sI
          } = II;
          return null !== sI && OI.has(RI) && OI.getName(RI) !== sI
        })),
        {
          added: WI,
          removed: TI,
          settingChanges: MI
        } = OI.apply(RI),
        lI = new Set;
      for (const QI of MI)
        for (const II in QI.settings) lI.add(II);
      const AI = sI || WI.length > 0 || TI.length > 0;
      (AI || lI.has("hideNameSeed")) && function() {
        const II = new Map;
        for (const RI of OI.ids()) {
          const sI = OI.getName(RI),
            WI = OI.getSetting(RI, "hideNameSeed");
          void 0 !== sI && void 0 !== WI && null !== WI && II.set(sI, WI)
        }
        QI.e.replaceAll(II)
      }(), JI({
        kind: "roster",
        members: AI,
        settings: lI
      })
    })), (0, MI.j)(eI.P, (II => {
      const RI = (0, gI.d)(eI.P, II);
      if (void 0 !== RI) {
        for (const {
            pI: II,
            vI: sI,
            KI: WI
          }
          of RI) lI[II] = {
          ...lI[II],
          [sI]: WI
        };
        JI({
          kind: "cosmetics",
          updates: RI
        })
      }
    })), (0, MI.f)((() => {
      OI.clear(), lI = {}, QI.e.clear(), JI({
        kind: "reset",
        resume: !1
      })
    })), (0, MI.h)((() => {
      OI.clear(), JI({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44481: (II, RI, sI) => {
    sI.d(RI, {
      b: () => rI,
      d: () => XI,
      f: () => ZI,
      j: () => LI
    });
    var WI = sI(1541),
      QI = sI(727),
      TI = sI(117),
      eI = sI(6453),
      gI = sI(44198),
      MI = sI(44225),
      OI = sI(39247),
      lI = sI(44475),
      AI = sI(44463),
      cI = sI(44239),
      zI = sI(44254);

    function JI(II) {
      let {
        deadEId: RI,
        killerEId: sI,
        killerLifeformType: WI,
        withItem: QI,
        killstreak: TI
      } = II;
      return {
        killer: bI({
          eId: sI,
          lifeformType: WI
        }),
        victim: bI({
          eId: RI
        }),
        withItem: QI,
        killstreak: TI
      }
    }

    function qI(II) {
      let {
        killer: RI,
        victim: sI,
        withItem: WI
      } = II;
      return {
        killer: bI(RI),
        victim: bI(sI),
        withItem: WI,
        killstreak: 0
      }
    }

    function XI(II) {
      pI && KI((() => "killed" === II.kind ? JI(II.body) : qI(II.body)))
    }
    const wI = "#2727f1",
      EI = "#912c2c";

    function kI(II, RI) {
      var sI;
      return AI.i.has(II) ? null === (sI = AI.i.getSettings(II)) || void 0 === sI ? void 0 : sI[RI] : (0, lI.e)(II, RI)
    }

    function bI(II) {
      var RI, sI, eI, gI, lI;
      let {
        eId: cI,
        name: zI,
        colour: JI,
        lifeformType: qI
      } = II;
      if (void 0 === cI || null === cI || "" === cI) {
        const II = zI || null;
        return {
          id: null,
          shownName: II,
          lifeformType: null === II && null !== qI && void 0 !== qI ? qI : null,
          colour: JI || null,
          local: !1,
          realName: null
        }
      }
      const XI = String(cI),
        bI = null === (RI = (0, OI.k)()) || void 0 === RI ? void 0 : RI.api,
        xI = void 0 !== bI && String(bI.localId) === XI,
        SI = null !== (sI = AI.i.getName(XI)) && void 0 !== sI ? sI : null,
        HI = null !== (eI = kI(XI, "hideNameSeed")) && void 0 !== eI ? eI : null;
      let pI = null === SI ? null : (0, WI.b)(SI, !TI.featureFlags.canSeeRealPlayerNames, HI) || null,
        vI = null;
      if (null === pI && void 0 !== bI) {
        const II = bI.getEntityType(XI);
        "Player" !== II && (pI = (0, MI.e)(bI, +XI) || null), vI = QI.m.includes(II) ? II : null
      }
      return {
        id: XI,
        shownName: pI,
        lifeformType: null === pI && null !== (gI = null !== (lI = vI) && void 0 !== lI ? lI : qI) && void 0 !== gI ? gI : null,
        colour: JI || kI(XI, "killfeedColour") || (xI ? wI : EI),
        local: xI,
        realName: SI
      }
    }
    const xI = 32;
    let SI = [],
      HI = null,
      pI = !1,
      vI = !1;

    function KI(II) {
      null === HI ? (SI.length === xI && SI.shift(), SI.push(II)) : HI(II())
    }

    function rI() {
      vI || (vI = !0, (0, zI.j)(eI.kc.PlayerKilled, (II => {
        const RI = (0, cI.f)(II);
        (0, cI.b)(RI) && KI((() => JI(RI)))
      })), (0, zI.j)(eI.kc.CustomKillfeed, (II => {
        const RI = (0, cI.f)(II);
        (0, cI.b)(RI) && (0, cI.b)(RI.killer) && (0, cI.b)(RI.victim) && KI((() => qI(RI)))
      })), (0, zI.f)((() => {
        SI = []
      })))
    }
    const dI = Object.freeze([0, 0, 0]),
      jI = [0, 0, 0],
      nI = [0, 0, 0],
      ZI = {
        kill: {
          watch(II) {
            if (pI = !0, 0 === SI.length) return HI = II, () => {
              pI = !1, HI = null
            };
            const RI = setTimeout((() => {
              const RI = SI;
              SI = [], HI = II;
              for (const WI of RI) try {
                II(WI())
              } catch (sI) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", sI)
              }
            }), 0);
            return () => {
              clearTimeout(RI), pI = !1, HI = null
            }
          }
        }
      },
      LI = {
        localPos() {
          const II = (0, OI.k)();
          if (null === II) return dI;
          const RI = II.api.apiView;
          for (let sI = 0; sI < 3; sI++) jI[sI] = gI.p.localPos(RI, 0, sI);
          return jI
        },
        targetedBlockPos() {
          const II = (0, OI.k)();
          if (null === II || gI.p.targetBlockId(II.api.apiView, 0) === gI.Hc) return null;
          for (let RI = 0; RI < 3; RI++) nI[RI] = gI.p.targetBlock(II.api.apiView, 0, RI);
          return nI
        }
      }
  },
  42231: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor() {
        this.members = new Map
      }
      apply(II) {
        const RI = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const WI of II.pW) {
          let II = this.members.get(WI.vW);
          if (II || (II = {
              name: null,
              settings: {}
            }, this.members.set(WI.vW, II), RI.added.push(WI.vW)), null !== WI.KW && (II.name = WI.KW), null !== WI.rW || WI.dW.length > 0) {
            const sI = null === WI.rW ? {} : JSON.parse(WI.rW);
            Object.assign(II.settings, sI);
            for (const RI of WI.dW) delete II.settings[RI], sI[RI] = void 0;
            RI.settingChanges.push({
              playerId: WI.vW,
              settings: sI
            })
          }
        }
        for (const WI of II.jW) {
          const II = this.members.get(WI);
          var sI;
          if (II) this.members.delete(WI), RI.removed.push({
            playerId: WI,
            name: null !== (sI = II.name) && void 0 !== sI ? sI : void 0
          })
        }
        return RI
      }
      has(II) {
        return this.members.has(II)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(II) {
        var RI, sI;
        return null !== (RI = null === (sI = this.members.get(II)) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : void 0
      }
      getSettings(II) {
        var RI;
        return null === (RI = this.members.get(II)) || void 0 === RI ? void 0 : RI.settings
      }
      getSetting(II, RI) {
        var sI;
        return null === (sI = this.members.get(II)) || void 0 === sI ? void 0 : sI.settings[RI]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);