export const id = 287;
export const ids = [287];
export const modules = {
  43386: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      c: () => AC
    });
    var oC = lC(2223);
    let aC = !1;

    function PC() {
      aC = !0
    }

    function AC() {
      aC && (aC = !1, (0, oC.d)())
    }
  },
  43234: (CC, DC, lC) => {
    lC.d(DC, {
      C: () => zC,
      D: () => qC,
      H: () => UC,
      J: () => eC,
      M: () => ZC,
      O: () => WC,
      P: () => HC,
      T: () => dC,
      d: () => mC,
      h: () => FC,
      k: () => BC,
      l: () => fC,
      o: () => sC,
      p: () => SC,
      t: () => tC,
      u: () => TC,
      y: () => IC,
      z: () => MC
    });
    var oC = lC(1642),
      aC = lC(29),
      PC = lC(1438),
      AC = lC(3533),
      KC = lC(5949),
      LC = lC(5912),
      vC = lC(4939);
    let bC, cC = !1,
      hC = !1,
      kC = !1,
      QC = !1;
    const rC = 1300,
      yC = 3e3;
    let iC = 0,
      XC = !1,
      RC = !1,
      EC = 0;
    const xC = 2;
    let nC = !1,
      wC = !1;
    const uC = new Set,
      jC = new Set;

    function SC() {
      return cC
    }

    function BC() {
      return RC
    }

    function sC() {
      return wC
    }

    function ZC() {
      return (0, PC.z)() && !wC
    }

    function UC(CC) {
      let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (CC !== wC) {
        wC = CC;
        for (const CC of [...jC]) CC(wC);
        DC && HC()
      }
    }

    function TC(CC) {
      return jC.add(CC), () => {
        jC.delete(CC)
      }
    }

    function dC() {
      (0, KC.h)(AC.v.Menu, (0, PC.z)() ? 0 : AC.v.Menu)
    }

    function MC() {
      RC = !1, EC = 0, dC(), HC()
    }

    function IC(CC) {
      return uC.add(CC), () => {
        uC.delete(CC)
      }
    }

    function eC(CC) {
      hC = !1, CC !== cC && (cC = CC, QC = !1, clearTimeout(bC), kC = !cC && nC, cC ? (XC = !1, RC = !1, EC = 0) : ZC() && !nC && (RC = !0), nC = !1, cC && !ZC() && gC(), YC(), kC && HC())
    }

    function qC(CC) {
      CC !== XC && (XC = CC, CC || HC())
    }

    function tC() {
      hC = !1, QC || !0 !== (0, vC.l)() || (QC = !0, clearTimeout(bC), bC = setTimeout(JC, rC))
    }

    function FC() {
      return (!hC || performance.now() - iC > yC) && (hC = (0, LC.F)().lockPointer(), iC = performance.now()), hC
    }

    function JC() {
      OC() && VC() && FC()
    }

    function OC() {
      return ZC() && !cC && !XC && !(0, oC.i)()
    }

    function VC() {
      return kC && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, vC.d)()
    }

    function HC() {
      ZC() ? OC() && !RC && VC() && FC() : cC && !nC && gC()
    }

    function WC() {
      RC ? (0, vC.h)() ? GC() : EC = xC : HC()
    }

    function mC() {
      EC > 0 && 0 === --EC && GC()
    }

    function fC() {
      EC = 0
    }

    function GC() {
      OC() && !0 === (0, vC.l)() && FC()
    }

    function gC() {
      nC = !0, (0, LC.F)().unlockPointer()
    }

    function zC() {
      hC = !1, kC = !1, QC = !1, clearTimeout(bC), XC = !1, RC = !1, EC = 0, nC = !1;
      const CC = cC;
      cC = !1, CC && YC()
    }

    function YC() {
      for (const CC of [...uC]) CC(cC);
      aC.h.zb("pointerLockUpdate", cC)
    }
  },
  43212: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => hC,
      g: () => KC,
      h: () => cC,
      l: () => vC,
      o: () => AC,
      s: () => bC,
      v: () => LC
    });
    let oC = null,
      aC = null,
      PC = null;

    function AC(CC) {
      oC = CC
    }

    function KC() {
      return oC
    }

    function LC(CC) {
      aC = CC
    }

    function vC() {
      return aC
    }

    function bC(CC) {
      PC = CC
    }

    function cC() {
      return PC
    }

    function hC() {
      var CC, DC;
      return !0 === (null === (CC = aC) || void 0 === CC || null === (DC = CC.currentViewer) || void 0 === DC ? void 0 : DC.inPlayback)
    }
  },
  43380: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      f: () => PC,
      i: () => KC
    });
    var oC = lC(43104),
      aC = lC(38313);

    function PC(CC) {
      if (CC.queries.drawCensus() < oC.sb.BYTES) return null;
      const DC = CC.memoryData(CC.scratch(), oC.sb.BYTES, 4, "the draw census");
      return null === DC ? null : {
        terrainOpaque: oC.sb.terrainOpaque(DC, 0),
        terrainTransparent: oC.sb.terrainTransparent(DC, 0),
        terrainPack: oC.sb.terrainPack(DC, 0),
        earthSky: oC.sb.earthSky(DC, 0),
        skyMeshes: oC.sb.skyMeshes(DC, 0),
        regular: oC.sb.regular(DC, 0),
        thin: oC.sb.thin(DC, 0),
        line: oC.sb.line(DC, 0),
        text: oC.sb.text(DC, 0),
        particles: oC.sb.particles(DC, 0),
        terrainParts: oC.sb.terrainParts(DC, 0),
        terrainCompiling: oC.sb.terrainCompiling(DC, 0),
        ringCopiesMax: oC.sb.ringCopiesMax(DC, 0),
        ringBusyWrites: oC.sb.ringBusyWrites(DC, 0),
        glCalls: oC.sb.glCalls(DC, 0),
        glDraws: oC.sb.glDraws(DC, 0),
        glBufferBinds: oC.sb.glBufferBinds(DC, 0),
        glRangeBinds: oC.sb.glRangeBinds(DC, 0),
        glAttributes: oC.sb.glAttributes(DC, 0),
        glUniforms: oC.sb.glUniforms(DC, 0),
        glBufferWrites: oC.sb.glBufferWrites(DC, 0),
        glBufferBytes: oC.sb.glBufferBytes(DC, 0),
        glTextureUploads: oC.sb.glTextureUploads(DC, 0),
        glTextureBytes: oC.sb.glTextureBytes(DC, 0),
        glPrograms: oC.sb.glPrograms(DC, 0),
        glTextureBinds: oC.sb.glTextureBinds(DC, 0)
      }
    }

    function AC(CC) {
      const {
        terrainOpaque: DC,
        terrainTransparent: lC,
        earthSky: oC,
        skyMeshes: aC,
        regular: PC,
        thin: AC,
        line: KC,
        text: LC,
        particles: vC
      } = CC;
      return DC + lC + oC + aC + PC + AC + KC + LC + vC
    }

    function KC() {
      const CC = (0, aC.h)();
      return !0 === (null === CC || void 0 === CC ? void 0 : CC.isCoreRunning) ? function(CC) {
        const DC = PC(CC);
        if (null === DC) return [];
        const {
          terrainOpaque: lC,
          terrainTransparent: oC,
          terrainPack: aC,
          earthSky: KC,
          skyMeshes: LC,
          regular: vC,
          thin: bC,
          line: cC,
          text: hC,
          particles: kC
        } = DC;
        return [{
          label: "Drawn",
          value: `${AC(DC)}`
        }, {
          label: "Terrain",
          value: `${lC} opaque / ${oC} transparent (${aC} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${vC} / ${bC}`
        }, {
          label: "Text / Lines",
          value: `${hC} / ${cC}`
        }, {
          label: "Sky / Particles",
          value: `${KC+LC} / ${kC}`
        }]
      }(CC.api) : []
    }
  },
  43355: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      d: () => hC,
      f: () => kC
    });
    var oC = lC(2226),
      aC = lC(1442),
      PC = lC(38313),
      AC = lC(43129),
      KC = lC(43137),
      LC = lC(43154);
    const vC = new aC.b;
    let bC = !1;

    function cC(CC) {
      const DC = (0, PC.h)();
      return null !== DC && +CC === DC.api.localId
    }

    function hC() {
      bC || (bC = !0, (0, LC.m)(AC.j, (CC => {
        var DC, lC;
        const oC = (0, KC.e)(AC.j, CC);
        if (!(0, KC.b)(oC)) return;
        const aC = oC;
        cC(aC.CC) && kC(aC.DC, {
          icon: aC.oC,
          level: aC.PC,
          displayName: null !== (DC = aC.lC) && void 0 !== DC ? DC : null,
          durationMs: null !== (lC = aC.aC) && void 0 !== lC ? lC : null
        })
      })), (0, LC.m)(AC.H, (CC => {
        const DC = (0, KC.e)(AC.H, CC);
        if (!(0, KC.b)(DC)) return;
        const lC = DC;
        cC(lC.CC) && oC.e.remove(lC.DC)
      })), (0, LC.i)((() => {
        oC.e.clear()
      })))
    }

    function kC(CC, DC) {
      oC.e.update(CC, DC), vC.forEach((DC => {
        DC(CC)
      }))
    }
    const QC = {
      localEffectUpdated: {
        watch: CC => vC.add(CC)
      }
    }
  },
  43364: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC
    });
    var oC = lC(5932),
      aC = lC(5928),
      PC = lC(43141),
      AC = lC(43154);
    const KC = new Set(oC.O),
      LC = oC.O.map((CC => (new TextEncoder).encode(CC))),
      vC = new Map;

    function bC(CC, DC) {
      var lC;
      return null === (lC = vC.get(CC)) || void 0 === lC ? void 0 : lC[DC]
    }(0, AC.m)(oC.kc.NewOtherEntitySettings, (CC => {
      CC.payloadKind === aC.hc.Msgpack && LC.some((DC => function(CC, DC) {
        const lC = DC[0];
        for (let oC = CC.indexOf(lC); - 1 !== oC && oC + DC.length <= CC.length; oC = CC.indexOf(lC, oC + 1)) {
          let lC = 1;
          for (; lC < DC.length && CC[oC + lC] === DC[lC];) lC++;
          if (lC === DC.length) return !0
        }
        return !1
      }(CC.payload, DC))) && function(CC) {
        if (null === CC || "object" !== typeof CC || null === CC.settings || "object" !== typeof CC.settings) return;
        const DC = String(CC.eId),
          lC = CC.settings;
        let oC = vC.get(DC);
        for (const aC in lC) {
          if (!KC.has(aC)) continue;
          const CC = lC[aC];
          null === CC || void 0 === CC ? oC && delete oC[aC] : (oC ??= {}, oC[aC] = CC)
        }
        oC && vC.set(DC, oC)
      }((0, PC.d)(CC.payload))
    })), (0, AC.i)((() => {
      vC.clear()
    }))
  },
  43348: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => kC,
      c: () => vC,
      g: () => cC
    });
    var oC = lC(41112),
      aC = lC(2220),
      PC = lC(1442),
      AC = lC(43129),
      KC = lC(43137),
      LC = lC(43154);
    const vC = new oC.d;
    let bC = {};

    function cC(CC) {
      return bC[CC]
    }
    const hC = new PC.b;

    function kC(CC) {
      return hC.add(CC)
    }

    function QC(CC) {
      hC.callEach(CC, "a roster listener")
    }(0, LC.m)(AC.Q, (CC => {
      const DC = (0, KC.e)(AC.Q, CC);
      if (void 0 === DC) return;
      const lC = DC.Go.some((CC => {
          let {
            zo: DC,
            Yo: lC
          } = CC;
          return null !== lC && vC.has(DC) && vC.getName(DC) !== lC
        })),
        {
          added: oC,
          removed: PC,
          settingChanges: LC
        } = vC.apply(DC),
        bC = new Set;
      for (const aC of LC)
        for (const CC in aC.settings) bC.add(CC);
      const cC = lC || oC.length > 0 || PC.length > 0;
      (cC || bC.has("hideNameSeed")) && function() {
        const CC = new Map;
        for (const DC of vC.ids()) {
          const lC = vC.getName(DC),
            oC = vC.getSetting(DC, "hideNameSeed");
          void 0 !== lC && void 0 !== oC && null !== oC && CC.set(lC, oC)
        }
        aC.e.replaceAll(CC)
      }(), QC({
        kind: "roster",
        members: cC,
        settings: bC
      })
    })), (0, LC.m)(AC.F, (CC => {
      const DC = (0, KC.e)(AC.F, CC);
      if (void 0 !== DC) {
        for (const {
            SD: CC,
            BD: lC,
            sD: oC
          }
          of DC) bC[CC] = {
          ...bC[CC],
          [lC]: oC
        };
        QC({
          kind: "cosmetics",
          updates: DC
        })
      }
    })), (0, LC.i)((() => {
      vC.clear(), bC = {}, aC.e.clear(), QC({
        kind: "reset"
      })
    })), (0, LC.l)((() => {
      vC.clear(), QC({
        kind: "reset"
      })
    }))
  },
  43373: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => BC,
      d: () => yC,
      e: () => TC,
      h: () => dC
    });
    var oC = lC(1404),
      aC = lC(684),
      PC = lC(125),
      AC = lC(5932),
      KC = lC(43104),
      LC = lC(43122),
      vC = lC(38313),
      bC = lC(43364),
      cC = lC(43348),
      hC = lC(43137),
      kC = lC(43154);

    function QC(CC) {
      let {
        deadEId: DC,
        killerEId: lC,
        killerLifeformType: oC,
        withItem: aC,
        killstreak: PC
      } = CC;
      return {
        killer: EC({
          eId: lC,
          lifeformType: oC
        }),
        victim: EC({
          eId: DC
        }),
        withItem: aC,
        killstreak: PC
      }
    }

    function rC(CC) {
      let {
        killer: DC,
        victim: lC,
        withItem: oC
      } = CC;
      return {
        killer: EC(DC),
        victim: EC(lC),
        withItem: oC,
        killstreak: 0
      }
    }

    function yC(CC) {
      uC && SC((() => "killed" === CC.kind ? QC(CC.body) : rC(CC.body)))
    }
    const iC = "#2727f1",
      XC = "#912c2c";

    function RC(CC, DC) {
      var lC;
      return cC.c.has(CC) ? null === (lC = cC.c.getSettings(CC)) || void 0 === lC ? void 0 : lC[DC] : (0, bC.c)(CC, DC)
    }

    function EC(CC) {
      var DC, lC, AC, KC, bC;
      let {
        eId: hC,
        name: kC,
        colour: QC,
        lifeformType: rC
      } = CC;
      if (void 0 === hC || null === hC || "" === hC) {
        const CC = kC || null;
        return {
          id: null,
          shownName: CC,
          lifeformType: null === CC && null !== rC && void 0 !== rC ? rC : null,
          colour: QC || null,
          local: !1,
          realName: null
        }
      }
      const yC = String(hC),
        EC = null === (DC = (0, vC.h)()) || void 0 === DC ? void 0 : DC.api,
        xC = void 0 !== EC && String(EC.localId) === yC,
        nC = null !== (lC = cC.c.getName(yC)) && void 0 !== lC ? lC : null,
        wC = null !== (AC = RC(yC, "hideNameSeed")) && void 0 !== AC ? AC : null;
      let uC = null === nC ? null : (0, oC.d)(nC, !PC.featureFlags.canSeeRealPlayerNames, wC) || null,
        jC = null;
      if (null === uC && void 0 !== EC) {
        const CC = EC.getEntityType(yC);
        "Player" !== CC && (uC = (0, LC.i)(EC, +yC) || null), jC = aC.k.includes(CC) ? CC : null
      }
      return {
        id: yC,
        shownName: uC,
        lifeformType: null === uC && null !== (KC = null !== (bC = jC) && void 0 !== bC ? bC : rC) && void 0 !== KC ? KC : null,
        colour: QC || RC(yC, "killfeedColour") || (xC ? iC : XC),
        local: xC,
        realName: nC
      }
    }
    const xC = 32;
    let nC = [],
      wC = null,
      uC = !1,
      jC = !1;

    function SC(CC) {
      null === wC ? (nC.length === xC && nC.shift(), nC.push(CC)) : wC(CC())
    }

    function BC() {
      jC || (jC = !0, (0, kC.m)(AC.kc.PlayerKilled, (CC => {
        const DC = (0, hC.f)(CC);
        (0, hC.b)(DC) && SC((() => QC(DC)))
      })), (0, kC.m)(AC.kc.CustomKillfeed, (CC => {
        const DC = (0, hC.f)(CC);
        (0, hC.b)(DC) && (0, hC.b)(DC.killer) && (0, hC.b)(DC.victim) && SC((() => rC(DC)))
      })), (0, kC.i)((() => {
        nC = []
      })))
    }
    const sC = Object.freeze([0, 0, 0]),
      ZC = [0, 0, 0],
      UC = [0, 0, 0],
      TC = {
        kill: {
          watch(CC) {
            if (uC = !0, 0 === nC.length) return wC = CC, () => {
              uC = !1, wC = null
            };
            const DC = setTimeout((() => {
              const DC = nC;
              nC = [], wC = CC;
              for (const oC of DC) try {
                CC(oC())
              } catch (lC) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", lC)
              }
            }), 0);
            return () => {
              clearTimeout(DC), uC = !1, wC = null
            }
          }
        }
      },
      dC = {
        localPos() {
          const CC = (0, vC.h)();
          if (null === CC) return sC;
          const DC = CC.api.apiView;
          for (let lC = 0; lC < 3; lC++) ZC[lC] = KC.v.localPos(DC, 0, lC);
          return ZC
        },
        targetedBlockPos() {
          const CC = (0, vC.h)();
          if (null === CC || KC.v.targetBlockId(CC.api.apiView, 0) === KC.Xc) return null;
          for (let DC = 0; DC < 3; DC++) UC[DC] = KC.v.targetBlock(CC.api.apiView, 0, DC);
          return UC
        }
      }
  },
  41112: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor() {
        this.members = new Map
      }
      apply(CC) {
        const DC = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const oC of CC.Go) {
          let CC = this.members.get(oC.zo);
          if (CC || (CC = {
              name: null,
              settings: {}
            }, this.members.set(oC.zo, CC), DC.added.push(oC.zo)), null !== oC.Yo && (CC.name = oC.Yo), null !== oC.po || oC.Ca.length > 0) {
            const lC = null === oC.po ? {} : JSON.parse(oC.po);
            Object.assign(CC.settings, lC);
            for (const DC of oC.Ca) delete CC.settings[DC], lC[DC] = void 0;
            DC.settingChanges.push({
              playerId: oC.zo,
              settings: lC
            })
          }
        }
        for (const oC of CC.Da) {
          const CC = this.members.get(oC);
          var lC;
          if (CC) this.members.delete(oC), DC.removed.push({
            playerId: oC,
            name: null !== (lC = CC.name) && void 0 !== lC ? lC : void 0
          })
        }
        return DC
      }
      has(CC) {
        return this.members.has(CC)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(CC) {
        var DC, lC;
        return null !== (DC = null === (lC = this.members.get(CC)) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : void 0
      }
      getSettings(CC) {
        var DC;
        return null === (DC = this.members.get(CC)) || void 0 === DC ? void 0 : DC.settings
      }
      getSetting(CC, DC) {
        var lC;
        return null === (lC = this.members.get(CC)) || void 0 === lC ? void 0 : lC.settings[DC]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);