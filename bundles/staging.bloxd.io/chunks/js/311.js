export const id = 311;
export const ids = [311];
export const modules = {
  43217: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      f: () => nO
    });
    var kO = EO(2445);
    let LO = !1;

    function zO() {
      LO = !0
    }

    function nO() {
      LO && (LO = !1, (0, kO.b)())
    }
  },
  41137: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => nO,
      j: () => dO
    });
    let kO = !1;
    const LO = [];

    function zO() {
      return kO
    }

    function nO(OO) {
      if (kO === OO) return !1;
      kO = OO;
      for (const yO of LO) yO();
      return !0
    }

    function dO(OO) {
      LO.push(OO)
    }
  },
  42994: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => TO,
      B: () => mO,
      C: () => aO,
      F: () => XO,
      J: () => oO,
      b: () => CO,
      d: () => xO,
      f: () => JO,
      h: () => PO,
      j: () => pO,
      k: () => vO,
      m: () => qO,
      n: () => sO,
      r: () => lO,
      u: () => iO,
      w: () => AO,
      y: () => uO,
      z: () => jO
    });
    var kO = EO(1693),
      LO = EO(24),
      zO = EO(1468),
      nO = EO(4041),
      dO = EO(7286),
      BO = EO(7253),
      HO = EO(5959);
    let QO, hO = !1,
      VO = !1,
      tO = !1,
      gO = !1;
    const wO = 1300,
      bO = 3e3;
    let DO = 0,
      UO = !1,
      RO = !1,
      KO = 0;
    const cO = 2;
    let FO = !1,
      fO = !1;
    const GO = new Set,
      ZO = new Set;

    function vO() {
      return hO
    }

    function JO() {
      return RO
    }

    function pO() {
      return fO
    }

    function mO() {
      return (0, zO.F)() && !fO
    }

    function jO(OO) {
      let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (OO !== fO) {
        fO = OO;
        for (const OO of [...ZO]) OO(fO);
        yO && XO()
      }
    }

    function sO(OO) {
      return ZO.add(OO), () => {
        ZO.delete(OO)
      }
    }

    function oO() {
      (0, dO.f)(nO.z.Menu, (0, zO.F)() ? 0 : nO.z.Menu)
    }

    function iO() {
      RO = !1, KO = 0, oO(), XO()
    }

    function lO(OO) {
      return GO.add(OO), () => {
        GO.delete(OO)
      }
    }

    function TO(OO) {
      VO = !1, OO !== hO && (hO = OO, gO = !1, clearTimeout(QO), tO = !hO && FO, hO ? (UO = !1, RO = !1, KO = 0) : mO() && !FO && (RO = !0), FO = !1, hO && !mO() && WO(), eO(), tO && XO())
    }

    function uO(OO) {
      OO !== UO && (UO = OO, OO || XO())
    }

    function qO() {
      VO = !1, gO || !0 !== (0, HO.f)() || (gO = !0, clearTimeout(QO), QO = setTimeout(NO, wO))
    }

    function xO() {
      return (!VO || performance.now() - DO > bO) && (VO = (0, BO.O)().lockPointer(), DO = performance.now()), VO
    }

    function NO() {
      IO() && YO() && xO()
    }

    function IO() {
      return mO() && !hO && !UO && !(0, kO.k)()
    }

    function YO() {
      return tO && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, HO.b)()
    }

    function XO() {
      mO() ? IO() && !RO && YO() && xO() : hO && !FO && WO()
    }

    function aO() {
      RO ? (0, HO.e)() ? rO() : KO = cO : XO()
    }

    function CO() {
      KO > 0 && 0 === --KO && rO()
    }

    function PO() {
      KO = 0
    }

    function rO() {
      IO() && !0 === (0, HO.f)() && xO()
    }

    function WO() {
      FO = !0, (0, BO.O)().unlockPointer()
    }

    function AO() {
      VO = !1, tO = !1, gO = !1, clearTimeout(QO), UO = !1, RO = !1, KO = 0, FO = !1;
      const OO = hO;
      hO = !1, OO && eO()
    }

    function eO() {
      for (const OO of [...GO]) OO(hO);
      LO.l.Bh("pointerLockUpdate", hO)
    }
  },
  41804: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      d: () => dO,
      g: () => hO,
      h: () => HO,
      k: () => nO,
      o: () => QO,
      r: () => BO
    });
    let kO = null,
      LO = null,
      zO = null;

    function nO(OO) {
      kO = OO
    }

    function dO() {
      return kO
    }

    function BO(OO) {
      LO = OO
    }

    function HO() {
      return LO
    }

    function QO(OO) {
      zO = OO
    }

    function hO() {
      return zO
    }

    function VO() {
      var OO, yO;
      return !0 === (null === (OO = LO) || void 0 === OO || null === (yO = OO.currentViewer) || void 0 === yO ? void 0 : yO.inPlayback)
    }
  },
  43206: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => zO,
      h: () => dO
    });
    var kO = EO(42791),
      LO = EO(40807);
    new Set(Object.keys({
      glCalls: !0,
      glDraws: !0,
      glBufferBinds: !0,
      glRangeBinds: !0,
      glAttributes: !0,
      glUniforms: !0,
      glBufferWrites: !0,
      glBufferBytes: !0,
      glTextureUploads: !0,
      glTextureBytes: !0,
      glPrograms: !0,
      glTextureBinds: !0
    }));

    function zO(OO) {
      if (OO.queries.drawCensus() < kO.wb.BYTES) return null;
      const yO = OO.memoryData(OO.scratch(), kO.wb.BYTES, 4, "the draw census");
      return null === yO ? null : {
        terrainOpaque: kO.wb.terrainOpaque(yO, 0),
        terrainTransparent: kO.wb.terrainTransparent(yO, 0),
        terrainPack: kO.wb.terrainPack(yO, 0),
        earthSky: kO.wb.earthSky(yO, 0),
        skyMeshes: kO.wb.skyMeshes(yO, 0),
        regular: kO.wb.regular(yO, 0),
        thin: kO.wb.thin(yO, 0),
        line: kO.wb.line(yO, 0),
        text: kO.wb.text(yO, 0),
        particles: kO.wb.particles(yO, 0),
        terrainParts: kO.wb.terrainParts(yO, 0),
        terrainCompiling: kO.wb.terrainCompiling(yO, 0),
        ringCopiesMax: kO.wb.ringCopiesMax(yO, 0),
        ringBusyWrites: kO.wb.ringBusyWrites(yO, 0),
        glCalls: kO.wb.glCalls(yO, 0),
        glDraws: kO.wb.glDraws(yO, 0),
        glBufferBinds: kO.wb.glBufferBinds(yO, 0),
        glRangeBinds: kO.wb.glRangeBinds(yO, 0),
        glAttributes: kO.wb.glAttributes(yO, 0),
        glUniforms: kO.wb.glUniforms(yO, 0),
        glBufferWrites: kO.wb.glBufferWrites(yO, 0),
        glBufferBytes: kO.wb.glBufferBytes(yO, 0),
        glTextureUploads: kO.wb.glTextureUploads(yO, 0),
        glTextureBytes: kO.wb.glTextureBytes(yO, 0),
        glPrograms: kO.wb.glPrograms(yO, 0),
        glTextureBinds: kO.wb.glTextureBinds(yO, 0)
      }
    }

    function nO(OO) {
      const {
        terrainOpaque: yO,
        terrainTransparent: EO,
        earthSky: kO,
        skyMeshes: LO,
        regular: zO,
        thin: nO,
        line: dO,
        text: BO,
        particles: HO
      } = OO;
      return yO + EO + kO + LO + zO + nO + dO + BO + HO
    }

    function dO() {
      const OO = (0, LO.i)();
      return !0 === (null === OO || void 0 === OO ? void 0 : OO.isCoreRunning) ? function(OO) {
        const yO = zO(OO);
        if (null === yO) return [];
        const {
          terrainOpaque: EO,
          terrainTransparent: kO,
          terrainPack: LO,
          earthSky: dO,
          skyMeshes: BO,
          regular: HO,
          thin: QO,
          line: hO,
          text: VO,
          particles: tO
        } = yO;
        return [{
          label: "Drawn",
          value: `${nO(yO)}`
        }, {
          label: "Terrain",
          value: `${EO} opaque / ${kO} transparent (${LO} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${HO} / ${QO}`
        }, {
          label: "Text / Lines",
          value: `${VO} / ${hO}`
        }, {
          label: "Sky / Particles",
          value: `${dO+BO} / ${tO}`
        }]
      }(OO.api) : []
    }
  },
  43176: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => wO,
      c: () => tO,
      d: () => gO
    });
    var kO = EO(2454),
      LO = EO(11602),
      zO = EO(1475),
      nO = EO(40807),
      dO = EO(42822),
      BO = EO(42824),
      HO = EO(42847);
    const QO = new zO.d;
    let hO = !1;

    function VO(OO) {
      const yO = (0, nO.i)();
      return null !== yO && +OO === yO.api.localId
    }

    function tO() {
      hO || (hO = !0, (0, HO.j)(dO.l, (OO => {
        var yO, EO;
        const kO = (0, BO.f)(dO.l, OO);
        if (!(0, BO.e)(kO)) return;
        const zO = kO;
        (0, LO.b)(zO.Lz, VO) && gO(zO.zz, {
          icon: zO.pz,
          level: zO.jz,
          displayName: null !== (yO = zO.nz) && void 0 !== yO ? yO : null,
          durationMs: null !== (EO = zO.mz) && void 0 !== EO ? EO : null
        })
      })), (0, HO.j)(dO.U, (OO => {
        const yO = (0, BO.f)(dO.U, OO);
        if (!(0, BO.e)(yO)) return;
        const EO = yO;
        (0, LO.b)(EO.Lz, VO) && kO.e.remove(EO.zz)
      })), (0, HO.g)((() => {
        kO.e.clear()
      })), (0, LO.k)((() => {
        kO.e.clear()
      })))
    }

    function gO(OO, yO) {
      kO.e.update(OO, yO), QO.forEach((yO => {
        yO(OO)
      }))
    }
    const wO = {
      localEffectUpdated: {
        watch: OO => QO.add(OO)
      }
    }
  },
  43191: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO
    });
    var kO = EO(7271),
      LO = EO(7266),
      zO = EO(42833),
      nO = EO(42847);
    const dO = new Set(kO.O),
      BO = kO.O.map((OO => (new TextEncoder).encode(OO))),
      HO = new Map;

    function QO(OO, yO) {
      var EO;
      return null === (EO = HO.get(OO)) || void 0 === EO ? void 0 : EO[yO]
    }(0, nO.j)(kO.vc.NewOtherEntitySettings, (OO => {
      OO.payloadKind === LO.sc.Msgpack && BO.some((yO => function(OO, yO) {
        const EO = yO[0];
        for (let kO = OO.indexOf(EO); - 1 !== kO && kO + yO.length <= OO.length; kO = OO.indexOf(EO, kO + 1)) {
          let EO = 1;
          for (; EO < yO.length && OO[kO + EO] === yO[EO];) EO++;
          if (EO === yO.length) return !0
        }
        return !1
      }(OO.payload, yO))) && function(OO) {
        if (null === OO || "object" !== typeof OO || null === OO.settings || "object" !== typeof OO.settings) return;
        const yO = String(OO.eId),
          EO = OO.settings;
        let kO = HO.get(yO);
        for (const LO in EO) {
          if (!dO.has(LO)) continue;
          const OO = EO[LO];
          null === OO || void 0 === OO ? kO && delete kO[LO] : (kO ??= {}, kO[LO] = OO)
        }
        kO && HO.set(yO, kO)
      }((0, zO.b)(OO.payload))
    })), (0, nO.g)((() => {
      HO.clear()
    }))
  },
  43171: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      f: () => BO,
      g: () => QO
    });
    var kO = EO(2441),
      LO = EO(1475),
      zO = EO(42822),
      nO = EO(42824),
      dO = EO(42847);
    const BO = new class {
      constructor() {
        this.members = new Map
      }
      apply(OO) {
        const yO = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kO of OO.UO) {
          let OO = this.members.get(kO.RO);
          if (OO || (OO = {
              name: null,
              settings: {}
            }, this.members.set(kO.RO, OO), yO.added.push(kO.RO)), null !== kO.KO && (OO.name = kO.KO), null !== kO.cO || kO.FO.length > 0) {
            const EO = null === kO.cO ? {} : JSON.parse(kO.cO);
            Object.assign(OO.settings, EO);
            for (const yO of kO.FO) delete OO.settings[yO], EO[yO] = void 0;
            yO.settingChanges.push({
              playerId: kO.RO,
              settings: EO
            })
          }
        }
        for (const kO of OO.fO) {
          const OO = this.members.get(kO);
          var EO;
          if (OO) this.members.delete(kO), yO.removed.push({
            playerId: kO,
            name: null !== (EO = OO.name) && void 0 !== EO ? EO : void 0
          })
        }
        return yO
      }
      has(OO) {
        return this.members.has(OO)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(OO) {
        var yO, EO;
        return null !== (yO = null === (EO = this.members.get(OO)) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : void 0
      }
      getSettings(OO) {
        var yO;
        return null === (yO = this.members.get(OO)) || void 0 === yO ? void 0 : yO.settings
      }
      getSetting(OO, yO) {
        var EO;
        return null === (EO = this.members.get(OO)) || void 0 === EO ? void 0 : EO.settings[yO]
      }
      clear() {
        this.members.clear()
      }
    };
    let HO = {};

    function QO(OO) {
      return HO[OO]
    }
    const hO = new LO.d;

    function VO(OO) {
      return hO.add(OO)
    }

    function tO(OO) {
      hO.callEach(OO, "a roster listener")
    }(0, dO.j)(zO.$, (OO => {
      const yO = (0, nO.f)(zO.$, OO);
      if (void 0 === yO) return;
      const EO = yO.UO.some((OO => {
          let {
            RO: yO,
            KO: EO
          } = OO;
          return null !== EO && BO.has(yO) && BO.getName(yO) !== EO
        })),
        {
          added: LO,
          removed: dO,
          settingChanges: HO
        } = BO.apply(yO),
        QO = new Set;
      for (const kO of HO)
        for (const OO in kO.settings) QO.add(OO);
      const hO = EO || LO.length > 0 || dO.length > 0;
      (hO || QO.has("hideNameSeed")) && function() {
        const OO = new Map;
        for (const yO of BO.ids()) {
          const EO = BO.getName(yO),
            kO = BO.getSetting(yO, "hideNameSeed");
          void 0 !== EO && void 0 !== kO && null !== kO && OO.set(EO, kO)
        }
        kO.c.replaceAll(OO)
      }(), tO({
        kind: "roster",
        members: hO,
        settings: QO
      })
    })), (0, dO.j)(zO.T, (OO => {
      const yO = (0, nO.f)(zO.T, OO);
      if (void 0 !== yO) {
        for (const {
            zk: OO,
            nk: EO,
            dk: kO
          }
          of yO) HO[OO] = {
          ...HO[OO],
          [EO]: kO
        };
        tO({
          kind: "cosmetics",
          updates: yO
        })
      }
    })), (0, dO.g)((() => {
      BO.clear(), HO = {}, kO.c.clear(), tO({
        kind: "reset",
        resume: !1
      })
    })), (0, dO.i)((() => {
      BO.clear(), tO({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43194: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => JO,
      f: () => bO,
      h: () => sO,
      j: () => oO
    });
    var kO = EO(1418),
      LO = EO(687),
      zO = EO(92),
      nO = EO(7271),
      dO = EO(42791),
      BO = EO(42816),
      HO = EO(40807),
      QO = EO(43191),
      hO = EO(43171),
      VO = EO(42824),
      tO = EO(42847);

    function gO(OO) {
      let {
        deadEId: yO,
        killerEId: EO,
        killerLifeformType: kO,
        withItem: LO,
        killstreak: zO
      } = OO;
      return {
        killer: KO({
          eId: EO,
          lifeformType: kO
        }),
        victim: KO({
          eId: yO
        }),
        withItem: LO,
        killstreak: zO
      }
    }

    function wO(OO) {
      let {
        killer: yO,
        victim: EO,
        withItem: kO
      } = OO;
      return {
        killer: KO(yO),
        victim: KO(EO),
        withItem: kO,
        killstreak: 0
      }
    }

    function bO(OO) {
      GO && vO((() => "killed" === OO.kind ? gO(OO.body) : wO(OO.body)))
    }
    const DO = "#2727f1",
      UO = "#912c2c";

    function RO(OO, yO) {
      var EO;
      return hO.f.has(OO) ? null === (EO = hO.f.getSettings(OO)) || void 0 === EO ? void 0 : EO[yO] : (0, QO.e)(OO, yO)
    }

    function KO(OO) {
      var yO, EO, nO, dO, QO;
      let {
        eId: VO,
        name: tO,
        colour: gO,
        lifeformType: wO
      } = OO;
      if (void 0 === VO || null === VO || "" === VO) {
        const OO = tO || null;
        return {
          id: null,
          shownName: OO,
          lifeformType: null === OO && null !== wO && void 0 !== wO ? wO : null,
          colour: gO || null,
          local: !1,
          realName: null
        }
      }
      const bO = String(VO),
        KO = null === (yO = (0, HO.i)()) || void 0 === yO ? void 0 : yO.api,
        cO = void 0 !== KO && String(KO.localId) === bO,
        FO = null !== (EO = hO.f.getName(bO)) && void 0 !== EO ? EO : null,
        fO = null !== (nO = RO(bO, "hideNameSeed")) && void 0 !== nO ? nO : null;
      let GO = null === FO ? null : (0, kO.c)(FO, !zO.featureFlags.canSeeRealPlayerNames, fO) || null,
        ZO = null;
      if (null === GO && void 0 !== KO) {
        const OO = KO.getEntityType(bO);
        "Player" !== OO && (GO = (0, BO.i)(KO, +bO) || null), ZO = LO.j.includes(OO) ? OO : null
      }
      return {
        id: bO,
        shownName: GO,
        lifeformType: null === GO && null !== (dO = null !== (QO = ZO) && void 0 !== QO ? QO : wO) && void 0 !== dO ? dO : null,
        colour: gO || RO(bO, "killfeedColour") || (cO ? DO : UO),
        local: cO,
        realName: FO
      }
    }
    const cO = 32;
    let FO = [],
      fO = null,
      GO = !1,
      ZO = !1;

    function vO(OO) {
      null === fO ? (FO.length === cO && FO.shift(), FO.push(OO)) : fO(OO())
    }

    function JO() {
      ZO || (ZO = !0, (0, tO.j)(nO.vc.PlayerKilled, (OO => {
        const yO = (0, VO.i)(OO);
        (0, VO.e)(yO) && vO((() => gO(yO)))
      })), (0, tO.j)(nO.vc.CustomKillfeed, (OO => {
        const yO = (0, VO.i)(OO);
        (0, VO.e)(yO) && (0, VO.e)(yO.killer) && (0, VO.e)(yO.victim) && vO((() => wO(yO)))
      })), (0, tO.g)((() => {
        FO = []
      })))
    }
    const pO = Object.freeze([0, 0, 0]),
      mO = [0, 0, 0],
      jO = [0, 0, 0],
      sO = {
        kill: {
          watch(OO) {
            if (GO = !0, 0 === FO.length) return fO = OO, () => {
              GO = !1, fO = null
            };
            const yO = setTimeout((() => {
              const yO = FO;
              FO = [], fO = OO;
              for (const kO of yO) try {
                OO(kO())
              } catch (EO) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", EO)
              }
            }), 0);
            return () => {
              clearTimeout(yO), GO = !1, fO = null
            }
          }
        }
      },
      oO = {
        localPos() {
          const OO = (0, HO.i)();
          if (null === OO) return pO;
          const yO = OO.api.apiView;
          for (let EO = 0; EO < 3; EO++) mO[EO] = dO.r.localPos(yO, 0, EO);
          return mO
        },
        targetedBlockPos() {
          const OO = (0, HO.i)();
          if (null === OO || dO.r.targetBlockId(OO.api.apiView, 0) === dO.Sc) return null;
          for (let yO = 0; yO < 3; yO++) jO[yO] = dO.r.targetBlock(OO.api.apiView, 0, yO);
          return jO
        }
      }
  },
  42816: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => HO,
      g: () => BO,
      i: () => dO
    });
    var kO = EO(1418),
      LO = EO(42791);
    const zO = new TextDecoder,
      nO = new TextEncoder;

    function dO(OO, yO) {
      const EO = OO.queries.entityName(yO);
      if (EO === LO.zc) return;
      const nO = OO.memoryData(OO.scratch(), 4 + EO, 4, "entity_name's answer");
      if (!nO) return;
      const dO = nO.getUint32(0, !0),
        BO = zO.decode(new Uint8Array(nO.buffer, nO.byteOffset + 4, EO));
      return (0, kO.c)(BO, !1, dO === LO.Nd ? null : dO)
    }

    function BO(OO, yO, EO) {
      const kO = nO.encode(EO);
      if (kO.length > LO.yb) return !1;
      const zO = OO.memoryView(Uint8Array, OO.scratch(), kO.length, "has_effect's name");
      return !!zO && (zO.set(kO), 1 === OO.queries.hasEffect(yO, kO.length))
    }

    function HO(OO, yO, EO, kO) {
      const nO = OO.queries.blockData(yO, EO, kO);
      if (nO === LO.zc) return;
      const dO = OO.memoryView(Uint8Array, OO.scratch(), nO, "block_data's answer");
      return dO ? JSON.parse(zO.decode(dO)) : void 0
    }
  },
  42804: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => JO,
      E: () => ZO,
      F: () => fO,
      I: () => mO,
      L: () => KO,
      N: () => cO,
      O: () => bO,
      S: () => vO,
      W: () => sO,
      _: () => gO,
      bb: () => TO,
      e: () => LO,
      eb: () => UO,
      g: () => iO,
      ib: () => DO,
      jb: () => RO,
      k: () => oO,
      n: () => jO,
      nb: () => FO,
      p: () => tO,
      r: () => wO,
      s: () => pO,
      w: () => GO,
      x: () => lO
    });
    var kO = EO(3745);
    const LO = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function zO(OO, yO) {
      return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => yO(OO))) : OO : Array.from(OO, (OO => yO(OO)))
    }

    function nO(OO) {
      if ("string" !== typeof OO) return OO;
      for (let yO = 0; yO < OO.length; yO++) {
        const EO = OO.charCodeAt(yO);
        if (EO >= 55296 && EO <= 57343) return BO.decode(dO.encode(OO))
      }
      return OO
    }
    const dO = new TextEncoder,
      BO = new TextDecoder;

    function HO(OO) {
      return OO
    }
    let QO;

    function hO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [nO(OO.policy), nO(OO.Md)]
    }

    function VO(OO) {
      return null === OO || "object" !== typeof OO ? OO : [zO(OO.KE, HO), zO(OO.NB, HO)]
    }

    function tO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Rd), nO(yO.Kd)];
      var yO
    }

    function gO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.id, yO.eB];
      var yO
    }

    function wO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.gz, nO(yO.wz), yO.bz, nO(yO.Rz), yO.fz, yO.Gz, yO.Ln, nO(yO.zn), nO(yO.nn)];
      var yO
    }

    function bO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.wn, HO), yO.bn];
      var yO
    }

    function DO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.zH, (OO => nO(OO))), nO(yO.nH), yO.dH];
      var yO
    }

    function UO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.sd, HO), nO(yO.od), nO(yO.ld), yO.Td];
      var yO
    }

    function RO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nk), nO(yO.dk)];
      var yO
    }

    function KO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Fd)];
      var yO
    }

    function cO(OO) {
      return nO(OO)
    }

    function FO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.ed), nO(yO.Sd), nO(yO.policy), nO(yO.Md), zO(yO.OB, (OO => nO(OO)))];
      var yO
    }

    function fO(OO) {
      return hO(OO)
    }

    function GO(OO) {
      return hO(OO)
    }

    function ZO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.zd)];
      var yO
    }

    function vO(OO) {
      return OO
    }

    function JO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Dn), nO(yO.Un)];
      var yO
    }

    function pO(OO) {
      return nO(OO)
    }

    function mO(OO) {
      return VO(OO)
    }

    function jO(OO) {
      return VO(OO)
    }

    function sO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nd)];
      var yO
    }

    function oO(OO) {
      return (QO ??= (0, kO.c)().map((OO => OO.name)), QO).map((yO => {
        return "string" === typeof(EO = OO[yO]) ? nO(EO) : zO(EO, HO);
        var EO
      }))
    }

    function iO(OO) {
      return nO(OO)
    }

    function lO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.WB), nO(yO.AB)];
      var yO
    }

    function TO(OO) {
      return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.kB, yO.LB, yO.zB];
      var yO
    }
  },
  42875: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      i: () => dO
    });
    var kO = EO(404),
      LO = EO(12386);
    const zO = new Set(LO.m),
      nO = new Map;

    function dO(OO, yO) {
      let EO = nO.get(yO);
      void 0 === EO && (EO = new Map, nO.set(yO, EO));
      let LO = EO.get(OO);
      return void 0 === LO && (LO = `${OO}${(0,kO.t)(yO)}`, EO.set(OO, LO)), LO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);