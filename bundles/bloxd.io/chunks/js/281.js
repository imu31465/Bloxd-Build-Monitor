export const id = 281;
export const ids = [281];
export const modules = {
  43047: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => AX
    });
    var fX = CX(2150);
    let aX = !1;

    function nX() {
      aX = !0
    }

    function AX() {
      aX && (aX = !1, (0, fX.e)())
    }
  },
  42897: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => xX,
      D: () => FX,
      F: () => gX,
      H: () => kX,
      L: () => VX,
      M: () => yX,
      O: () => BX,
      P: () => IX,
      R: () => DX,
      V: () => UX,
      b: () => wX,
      d: () => vX,
      h: () => JX,
      j: () => HX,
      n: () => pX,
      r: () => ZX,
      v: () => mX,
      y: () => MX
    });
    var fX = CX(1539),
      aX = CX(27),
      nX = CX(1385),
      AX = CX(3440),
      oX = CX(5555),
      iX = CX(5525);
    let LX, cX = !1,
      dX = !1,
      hX = !1,
      PX = !1;
    const GX = 1300,
      NX = 3e3;
    let eX = 0,
      bX = !1,
      QX = !1,
      TX = 0;
    const uX = 2;
    let jX = !1,
      SX = !1;
    const zX = new Set,
      WX = new Set;

    function ZX() {
      return cX
    }

    function JX() {
      return QX
    }

    function pX() {
      return SX
    }

    function BX() {
      return (0, nX.r)() && !SX
    }

    function VX(XX) {
      let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (XX !== SX) {
        SX = XX;
        for (const XX of [...WX]) XX(SX);
        RX && DX()
      }
    }

    function MX(XX) {
      return WX.add(XX), () => {
        WX.delete(XX)
      }
    }

    function UX() {
      (0, oX.l)(AX.v.Menu, (0, nX.r)() ? 0 : AX.v.Menu)
    }

    function FX() {
      QX = !1, TX = 0, UX(), DX()
    }

    function xX(XX) {
      return zX.add(XX), () => {
        zX.delete(XX)
      }
    }

    function yX(XX) {
      dX = !1, XX !== cX && (cX = XX, PX = !1, clearTimeout(LX), hX = !cX && jX, cX ? (bX = !1, QX = !1, TX = 0) : BX() && !jX && (QX = !0), jX = !1, cX && !BX() && OX(), EX(), hX && DX())
    }

    function kX(XX) {
      XX !== bX && (bX = XX, XX || DX())
    }

    function mX() {
      dX = !1, PX || !0 !== lX() || (PX = !0, clearTimeout(LX), LX = setTimeout(KX, GX))
    }

    function vX() {
      return (!dX || performance.now() - eX > NX) && (dX = (0, iX.D)().lockPointer(), eX = performance.now()), dX
    }

    function KX() {
      qX() && YX() && vX()
    }

    function qX() {
      return BX() && !cX && !bX && !(0, fX.m)()
    }

    function lX() {
      var XX;
      return "undefined" === typeof navigator || null === (XX = navigator.userActivation) || void 0 === XX ? void 0 : XX.isActive
    }

    function YX() {
      return hX && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || !1 !== lX()
    }

    function DX() {
      BX() ? qX() && !QX && YX() && vX() : cX && !jX && OX()
    }

    function IX() {
      QX ? navigator.vendor.startsWith("Apple") ? sX() : TX = uX : DX()
    }

    function wX() {
      TX > 0 && 0 === --TX && sX()
    }

    function HX() {
      TX = 0
    }

    function sX() {
      qX() && !0 === lX() && vX()
    }

    function OX() {
      jX = !0, (0, iX.D)().unlockPointer()
    }

    function gX() {
      dX = !1, hX = !1, PX = !1, clearTimeout(LX), bX = !1, QX = !1, TX = 0, jX = !1;
      const XX = cX;
      cX = !1, XX && EX()
    }

    function EX() {
      for (const XX of [...zX]) XX(cX);
      aX.j.ed("pointerLockUpdate", cX)
    }
  },
  42870: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => hX,
      h: () => oX,
      j: () => dX,
      l: () => LX,
      m: () => AX,
      p: () => cX,
      r: () => iX
    });
    let fX = null,
      aX = null,
      nX = null;

    function AX(XX) {
      fX = XX
    }

    function oX() {
      return fX
    }

    function iX(XX) {
      aX = XX
    }

    function LX() {
      return aX
    }

    function cX(XX) {
      nX = XX
    }

    function dX() {
      return nX
    }

    function hX() {
      var XX, RX;
      return !0 === (null === (XX = aX) || void 0 === XX || null === (RX = XX.currentViewer) || void 0 === RX ? void 0 : RX.inPlayback)
    }
  },
  43041: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX,
      c: () => nX,
      d: () => oX
    });
    var fX = CX(42555),
      aX = CX(42566);

    function nX(XX) {
      if (XX.queries.drawCensus() < fX.Db.BYTES) return null;
      const RX = XX.memoryData(XX.scratch(), fX.Db.BYTES, 4, "the draw census");
      return null === RX ? null : {
        terrainOpaque: fX.Db.terrainOpaque(RX, 0),
        terrainTransparent: fX.Db.terrainTransparent(RX, 0),
        terrainPack: fX.Db.terrainPack(RX, 0),
        earthSky: fX.Db.earthSky(RX, 0),
        skyMeshes: fX.Db.skyMeshes(RX, 0),
        regular: fX.Db.regular(RX, 0),
        thin: fX.Db.thin(RX, 0),
        line: fX.Db.line(RX, 0),
        text: fX.Db.text(RX, 0),
        particles: fX.Db.particles(RX, 0),
        terrainParts: fX.Db.terrainParts(RX, 0),
        terrainCompiling: fX.Db.terrainCompiling(RX, 0),
        ringCopiesMax: fX.Db.ringCopiesMax(RX, 0),
        ringBusyWrites: fX.Db.ringBusyWrites(RX, 0)
      }
    }

    function AX(XX) {
      const {
        terrainOpaque: RX,
        terrainTransparent: CX,
        earthSky: fX,
        skyMeshes: aX,
        regular: nX,
        thin: AX,
        line: oX,
        text: iX,
        particles: LX
      } = XX;
      return RX + CX + fX + aX + nX + AX + oX + iX + LX
    }

    function oX() {
      const XX = (0, aX.h)();
      return !0 === (null === XX || void 0 === XX ? void 0 : XX.isCoreRunning) ? function(XX) {
        const RX = nX(XX);
        if (null === RX) return [];
        const {
          terrainOpaque: CX,
          terrainTransparent: fX,
          terrainPack: aX,
          earthSky: oX,
          skyMeshes: iX,
          regular: LX,
          thin: cX,
          line: dX,
          text: hX,
          particles: PX
        } = RX;
        return [{
          label: "Drawn",
          value: `${AX(RX)}`
        }, {
          label: "Terrain",
          value: `${CX} opaque / ${fX} transparent (${aX} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${LX} / ${cX}`
        }, {
          label: "Text / Lines",
          value: `${hX} / ${dX}`
        }, {
          label: "Sky / Particles",
          value: `${oX+iX} / ${PX}`
        }]
      }(XX.api) : []
    }
  },
  43024: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => GX,
      h: () => hX,
      j: () => PX
    });
    var fX = CX(2152),
      aX = CX(1393),
      nX = CX(42566),
      AX = CX(42596),
      oX = CX(42601),
      iX = CX(42611);
    const LX = new aX.b;
    let cX = !1;

    function dX(XX) {
      const RX = (0, nX.h)();
      return null !== RX && +XX === RX.api.localId
    }

    function hX() {
      cX || (cX = !0, (0, iX.n)(AX.k, (XX => {
        var RX, CX;
        const fX = (0, oX.f)(AX.k, XX);
        if (!(0, oX.b)(fX)) return;
        const aX = fX;
        dX(aX.nA) && PX(aX.AA, {
          icon: aX.iA,
          level: aX.cA,
          displayName: null !== (RX = aX.oA) && void 0 !== RX ? RX : null,
          durationMs: null !== (CX = aX.LA) && void 0 !== CX ? CX : null
        })
      })), (0, iX.n)(AX.O, (XX => {
        const RX = (0, oX.f)(AX.O, XX);
        if (!(0, oX.b)(RX)) return;
        const CX = RX;
        dX(CX.nA) && fX.b.remove(CX.AA)
      })), (0, iX.h)((() => {
        fX.b.clear()
      })))
    }

    function PX(XX, RX) {
      fX.b.update(XX, RX), LX.forEach((RX => {
        RX(XX)
      }))
    }
    const GX = {
      localEffectUpdated: {
        watch: XX => LX.add(XX)
      }
    }
  },
  43033: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX
    });
    var fX = CX(5538),
      aX = CX(5536),
      nX = CX(42603),
      AX = CX(42611);
    const oX = new Set(fX.Q),
      iX = fX.Q.map((XX => (new TextEncoder).encode(XX))),
      LX = new Map;

    function cX(XX, RX) {
      var CX;
      return null === (CX = LX.get(XX)) || void 0 === CX ? void 0 : CX[RX]
    }(0, AX.n)(fX.sc.NewOtherEntitySettings, (XX => {
      XX.payloadKind === aX.fc.Msgpack && iX.some((RX => function(XX, RX) {
        const CX = RX[0];
        for (let fX = XX.indexOf(CX); - 1 !== fX && fX + RX.length <= XX.length; fX = XX.indexOf(CX, fX + 1)) {
          let CX = 1;
          for (; CX < RX.length && XX[fX + CX] === RX[CX];) CX++;
          if (CX === RX.length) return !0
        }
        return !1
      }(XX.payload, RX))) && function(XX) {
        if (null === XX || "object" !== typeof XX || null === XX.settings || "object" !== typeof XX.settings) return;
        const RX = String(XX.eId),
          CX = XX.settings;
        let fX = LX.get(RX);
        for (const aX in CX) {
          if (!oX.has(aX)) continue;
          const XX = CX[aX];
          null === XX || void 0 === XX ? fX && delete fX[aX] : (fX ??= {}, fX[aX] = XX)
        }
        fX && LX.set(RX, fX)
      }((0, nX.e)(XX.payload))
    })), (0, AX.h)((() => {
      LX.clear()
    }))
  },
  43020: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => PX,
      g: () => LX,
      j: () => dX
    });
    var fX = CX(40605),
      aX = CX(2148),
      nX = CX(1393),
      AX = CX(42596),
      oX = CX(42601),
      iX = CX(42611);
    const LX = new fX.c;
    let cX = {};

    function dX(XX) {
      return cX[XX]
    }
    const hX = new nX.b;

    function PX(XX) {
      return hX.add(XX)
    }

    function GX(XX) {
      hX.callEach(XX, "a roster listener")
    }(0, iX.n)(AX.cb, (XX => {
      const RX = (0, oX.f)(AX.cb, XX);
      if (void 0 === RX) return;
      const CX = RX.za.some((XX => {
          let {
            Wa: RX,
            Ja: CX
          } = XX;
          return null !== CX && LX.has(RX) && LX.getName(RX) !== CX
        })),
        {
          added: fX,
          removed: nX,
          settingChanges: iX
        } = LX.apply(RX),
        cX = new Set;
      for (const aX of iX)
        for (const XX in aX.settings) cX.add(XX);
      const dX = CX || fX.length > 0 || nX.length > 0;
      (dX || cX.has("hideNameSeed")) && function() {
        const XX = new Map;
        for (const RX of LX.ids()) {
          const CX = LX.getName(RX),
            fX = LX.getSetting(RX, "hideNameSeed");
          void 0 !== CX && void 0 !== fX && null !== fX && XX.set(CX, fX)
        }
        aX.d.replaceAll(XX)
      }(), GX({
        kind: "roster",
        members: dX,
        settings: cX
      })
    })), (0, iX.n)(AX.L, (XX => {
      const RX = (0, oX.f)(AX.L, XX);
      if (void 0 !== RX) {
        for (const {
            na: XX,
            Aa: CX,
            oa: fX
          }
          of RX) cX[XX] = {
          ...cX[XX],
          [CX]: fX
        };
        GX({
          kind: "cosmetics",
          updates: RX
        })
      }
    })), (0, iX.h)((() => {
      LX.clear(), cX = {}, aX.d.clear(), GX({
        kind: "reset"
      })
    })), (0, iX.l)((() => {
      LX.clear(), GX({
        kind: "reset"
      })
    }))
  },
  43036: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => pX,
      f: () => eX,
      g: () => UX,
      h: () => FX
    });
    var fX = CX(1348),
      aX = CX(671),
      nX = CX(104),
      AX = CX(5538),
      oX = CX(42555),
      iX = CX(42590),
      LX = CX(42566),
      cX = CX(43033),
      dX = CX(43020),
      hX = CX(42601),
      PX = CX(42611);

    function GX(XX) {
      let {
        deadEId: RX,
        killerEId: CX,
        killerLifeformType: fX,
        withItem: aX,
        killstreak: nX
      } = XX;
      return {
        killer: uX({
          eId: CX,
          lifeformType: fX
        }),
        victim: uX({
          eId: RX
        }),
        withItem: aX,
        killstreak: nX
      }
    }

    function NX(XX) {
      let {
        killer: RX,
        victim: CX,
        withItem: fX
      } = XX;
      return {
        killer: uX(RX),
        victim: uX(CX),
        withItem: fX,
        killstreak: 0
      }
    }

    function eX(XX) {
      WX && JX((() => "killed" === XX.kind ? GX(XX.body) : NX(XX.body)))
    }
    const bX = "#2727f1",
      QX = "#912c2c";

    function TX(XX, RX) {
      var CX;
      return dX.g.has(XX) ? null === (CX = dX.g.getSettings(XX)) || void 0 === CX ? void 0 : CX[RX] : (0, cX.e)(XX, RX)
    }

    function uX(XX) {
      var RX, CX, AX, oX, cX;
      let {
        eId: hX,
        name: PX,
        colour: GX,
        lifeformType: NX
      } = XX;
      if (void 0 === hX || null === hX || "" === hX) {
        const XX = PX || null;
        return {
          id: null,
          shownName: XX,
          lifeformType: null === XX && null !== NX && void 0 !== NX ? NX : null,
          colour: GX || null,
          local: !1,
          realName: null
        }
      }
      const eX = String(hX),
        uX = null === (RX = (0, LX.h)()) || void 0 === RX ? void 0 : RX.api,
        jX = void 0 !== uX && String(uX.localId) === eX,
        SX = null !== (CX = dX.g.getName(eX)) && void 0 !== CX ? CX : null,
        zX = null !== (AX = TX(eX, "hideNameSeed")) && void 0 !== AX ? AX : null;
      let WX = null === SX ? null : (0, fX.d)(SX, !nX.featureFlags.canSeeRealPlayerNames, zX) || null,
        ZX = null;
      if (null === WX && void 0 !== uX) {
        const XX = uX.getEntityType(eX);
        "Player" !== XX && (WX = (0, iX.j)(uX, +eX) || null), ZX = aX.l.includes(XX) ? XX : null
      }
      return {
        id: eX,
        shownName: WX,
        lifeformType: null === WX && null !== (oX = null !== (cX = ZX) && void 0 !== cX ? cX : NX) && void 0 !== oX ? oX : null,
        colour: GX || TX(eX, "killfeedColour") || (jX ? bX : QX),
        local: jX,
        realName: SX
      }
    }
    const jX = 32;
    let SX = [],
      zX = null,
      WX = !1,
      ZX = !1;

    function JX(XX) {
      null === zX ? (SX.length === jX && SX.shift(), SX.push(XX)) : zX(XX())
    }

    function pX() {
      ZX || (ZX = !0, (0, PX.n)(AX.sc.PlayerKilled, (XX => {
        const RX = (0, hX.i)(XX);
        (0, hX.b)(RX) && JX((() => GX(RX)))
      })), (0, PX.n)(AX.sc.CustomKillfeed, (XX => {
        const RX = (0, hX.i)(XX);
        (0, hX.b)(RX) && (0, hX.b)(RX.killer) && (0, hX.b)(RX.victim) && JX((() => NX(RX)))
      })), (0, PX.h)((() => {
        SX = []
      })))
    }
    const BX = Object.freeze([0, 0, 0]),
      VX = [0, 0, 0],
      MX = [0, 0, 0],
      UX = {
        kill: {
          watch(XX) {
            if (WX = !0, 0 === SX.length) return zX = XX, () => {
              WX = !1, zX = null
            };
            const RX = setTimeout((() => {
              const RX = SX;
              SX = [], zX = XX;
              for (const fX of RX) try {
                XX(fX())
              } catch (CX) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", CX)
              }
            }), 0);
            return () => {
              clearTimeout(RX), WX = !1, zX = null
            }
          }
        }
      },
      FX = {
        localPos() {
          const XX = (0, LX.h)();
          if (null === XX) return BX;
          const RX = XX.api.apiView;
          for (let CX = 0; CX < 3; CX++) VX[CX] = oX.v.localPos(RX, 0, CX);
          return VX
        },
        targetedBlockPos() {
          const XX = (0, LX.h)();
          if (null === XX || oX.v.targetBlockId(XX.api.apiView, 0) === oX.$c) return null;
          for (let RX = 0; RX < 3; RX++) MX[RX] = oX.v.targetBlock(XX.api.apiView, 0, RX);
          return MX
        }
      }
  },
  40605: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    class fX {
      constructor() {
        this.members = new Map
      }
      apply(XX) {
        const RX = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const fX of XX.za) {
          let XX = this.members.get(fX.Wa);
          if (XX || (XX = {
              name: null,
              settings: {}
            }, this.members.set(fX.Wa, XX), RX.added.push(fX.Wa)), null !== fX.Ja && (XX.name = fX.Ja), null !== fX.pa || fX.Ba.length > 0) {
            const CX = null === fX.pa ? {} : JSON.parse(fX.pa);
            Object.assign(XX.settings, CX);
            for (const RX of fX.Ba) delete XX.settings[RX], CX[RX] = void 0;
            RX.settingChanges.push({
              playerId: fX.Wa,
              settings: CX
            })
          }
        }
        for (const fX of XX.Va) {
          const XX = this.members.get(fX);
          var CX;
          if (XX) this.members.delete(fX), RX.removed.push({
            playerId: fX,
            name: null !== (CX = XX.name) && void 0 !== CX ? CX : void 0
          })
        }
        return RX
      }
      has(XX) {
        return this.members.has(XX)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(XX) {
        var RX, CX;
        return null !== (RX = null === (CX = this.members.get(XX)) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : void 0
      }
      getSettings(XX) {
        var RX;
        return null === (RX = this.members.get(XX)) || void 0 === RX ? void 0 : RX.settings
      }
      getSetting(XX, RX) {
        var CX;
        return null === (CX = this.members.get(XX)) || void 0 === CX ? void 0 : CX.settings[RX]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);