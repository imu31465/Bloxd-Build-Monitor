export const id = 304;
export const ids = [304];
export const modules = {
  42223: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => xT
    });
    var dT = NT(2502);
    let yT = !1;

    function rT() {
      yT = !0
    }

    function xT() {
      yT && (yT = !1, (0, dT.e)())
    }
  },
  40239: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      e: () => xT,
      h: () => YT
    });
    let dT = !1;
    const yT = [];

    function rT() {
      return dT
    }

    function xT(TT) {
      if (dT === TT) return !1;
      dT = TT;
      for (const wT of yT) wT();
      return !0
    }

    function YT(TT) {
      yT.push(TT)
    }
  },
  42018: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => cT,
      E: () => IT,
      F: () => PT,
      G: () => LT,
      H: () => jT,
      J: () => eT,
      L: () => vT,
      N: () => nT,
      P: () => iT,
      c: () => JT,
      g: () => zT,
      j: () => bT,
      n: () => OT,
      o: () => gT,
      s: () => lT,
      v: () => qT,
      x: () => ET,
      z: () => KT
    });
    var dT = NT(1777),
      yT = NT(32),
      rT = NT(1538),
      xT = NT(4046),
      YT = NT(7264),
      GT = NT(7235),
      oT = NT(5967);
    let VT, hT = !1,
      mT = !1,
      WT = !1,
      BT = !1;
    const FT = 1300,
      RT = 3e3;
    let ST = 0,
      AT = !1,
      DT = !1,
      MT = 0;
    const uT = 2;
    let fT = !1,
      kT = !1;
    const XT = new Set,
      UT = new Set;

    function lT() {
      return hT
    }

    function bT() {
      return DT
    }

    function gT() {
      return kT
    }

    function eT() {
      return (0, rT.r)() && !kT
    }

    function LT(TT) {
      let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (TT !== kT) {
        kT = TT;
        for (const TT of [...UT]) TT(kT);
        wT && nT()
      }
    }

    function ET(TT) {
      return UT.add(TT), () => {
        UT.delete(TT)
      }
    }

    function iT() {
      (0, YT.i)(xT.t.Menu, (0, rT.r)() ? 0 : xT.t.Menu)
    }

    function cT() {
      DT = !1, MT = 0, iT(), nT()
    }

    function KT(TT) {
      return XT.add(TT), () => {
        XT.delete(TT)
      }
    }

    function jT(TT) {
      mT = !1, TT !== hT && (hT = TT, BT = !1, clearTimeout(VT), WT = !hT && fT, hT ? (AT = !1, DT = !1, MT = 0) : eT() && !fT && (DT = !0), fT = !1, hT && !eT() && ZT(), tT(), WT && nT())
    }

    function PT(TT) {
      TT !== AT && (AT = TT, TT || nT())
    }

    function qT() {
      mT = !1, BT || !0 !== (0, oT.g)() || (BT = !0, clearTimeout(VT), VT = setTimeout(sT, FT))
    }

    function zT() {
      return (!mT || performance.now() - ST > RT) && (mT = (0, GT.K)().lockPointer(), ST = performance.now()), mT
    }

    function sT() {
      aT() && pT() && zT()
    }

    function aT() {
      return eT() && !hT && !AT && !(0, dT.j)()
    }

    function pT() {
      return WT && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, oT.b)()
    }

    function nT() {
      eT() ? aT() && !DT && pT() && zT() : hT && !fT && ZT()
    }

    function vT() {
      DT ? (0, oT.e)() ? CT() : MT = uT : nT()
    }

    function JT() {
      MT > 0 && 0 === --MT && CT()
    }

    function OT() {
      MT = 0
    }

    function CT() {
      aT() && !0 === (0, oT.g)() && zT()
    }

    function ZT() {
      fT = !0, (0, GT.K)().unlockPointer()
    }

    function IT() {
      mT = !1, WT = !1, BT = !1, clearTimeout(VT), AT = !1, DT = !1, MT = 0, fT = !1;
      const TT = hT;
      hT = !1, TT && tT()
    }

    function tT() {
      for (const TT of [...XT]) TT(hT);
      yT.h.Xh("pointerLockUpdate", hT)
    }
  },
  40894: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT,
      i: () => YT,
      k: () => hT,
      n: () => oT,
      o: () => xT,
      p: () => VT,
      r: () => GT
    });
    let dT = null,
      yT = null,
      rT = null;

    function xT(TT) {
      dT = TT
    }

    function YT() {
      return dT
    }

    function GT(TT) {
      yT = TT
    }

    function oT() {
      return yT
    }

    function VT(TT) {
      rT = TT
    }

    function hT() {
      return rT
    }

    function mT() {
      var TT, wT;
      return !0 === (null === (TT = yT) || void 0 === TT || null === (wT = TT.currentViewer) || void 0 === wT ? void 0 : wT.inPlayback)
    }
  },
  42208: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      g: () => rT,
      j: () => YT
    });
    var dT = NT(41830),
      yT = NT(39907);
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

    function rT(TT) {
      if (TT.queries.drawCensus() < dT.yb.BYTES) return null;
      const wT = TT.memoryData(TT.scratch(), dT.yb.BYTES, 4, "the draw census");
      return null === wT ? null : {
        terrainOpaque: dT.yb.terrainOpaque(wT, 0),
        terrainTransparent: dT.yb.terrainTransparent(wT, 0),
        terrainPack: dT.yb.terrainPack(wT, 0),
        earthSky: dT.yb.earthSky(wT, 0),
        skyMeshes: dT.yb.skyMeshes(wT, 0),
        regular: dT.yb.regular(wT, 0),
        thin: dT.yb.thin(wT, 0),
        line: dT.yb.line(wT, 0),
        text: dT.yb.text(wT, 0),
        particles: dT.yb.particles(wT, 0),
        terrainParts: dT.yb.terrainParts(wT, 0),
        terrainCompiling: dT.yb.terrainCompiling(wT, 0),
        ringCopiesMax: dT.yb.ringCopiesMax(wT, 0),
        ringBusyWrites: dT.yb.ringBusyWrites(wT, 0),
        glCalls: dT.yb.glCalls(wT, 0),
        glDraws: dT.yb.glDraws(wT, 0),
        glBufferBinds: dT.yb.glBufferBinds(wT, 0),
        glRangeBinds: dT.yb.glRangeBinds(wT, 0),
        glAttributes: dT.yb.glAttributes(wT, 0),
        glUniforms: dT.yb.glUniforms(wT, 0),
        glBufferWrites: dT.yb.glBufferWrites(wT, 0),
        glBufferBytes: dT.yb.glBufferBytes(wT, 0),
        glTextureUploads: dT.yb.glTextureUploads(wT, 0),
        glTextureBytes: dT.yb.glTextureBytes(wT, 0),
        glPrograms: dT.yb.glPrograms(wT, 0),
        glTextureBinds: dT.yb.glTextureBinds(wT, 0)
      }
    }

    function xT(TT) {
      const {
        terrainOpaque: wT,
        terrainTransparent: NT,
        earthSky: dT,
        skyMeshes: yT,
        regular: rT,
        thin: xT,
        line: YT,
        text: GT,
        particles: oT
      } = TT;
      return wT + NT + dT + yT + rT + xT + YT + GT + oT
    }

    function YT() {
      const TT = (0, yT.k)();
      return !0 === (null === TT || void 0 === TT ? void 0 : TT.isCoreRunning) ? function(TT) {
        const wT = rT(TT);
        if (null === wT) return [];
        const {
          terrainOpaque: NT,
          terrainTransparent: dT,
          terrainPack: yT,
          earthSky: YT,
          skyMeshes: GT,
          regular: oT,
          thin: VT,
          line: hT,
          text: mT,
          particles: WT
        } = wT;
        return [{
          label: "Drawn",
          value: `${xT(wT)}`
        }, {
          label: "Terrain",
          value: `${NT} opaque / ${dT} transparent (${yT} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${oT} / ${VT}`
        }, {
          label: "Text / Lines",
          value: `${mT} / ${hT}`
        }, {
          label: "Sky / Particles",
          value: `${YT+GT} / ${WT}`
        }]
      }(TT.api) : []
    }
  },
  42181: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      i: () => WT,
      j: () => BT
    });
    var dT = NT(2508),
      yT = NT(11405),
      rT = NT(1544),
      xT = NT(39907),
      YT = NT(41860),
      GT = NT(41867),
      oT = NT(41879);
    const VT = new rT.b;
    let hT = !1;

    function mT(TT) {
      const wT = (0, xT.k)();
      return null !== wT && +TT === wT.api.localId
    }

    function WT() {
      hT || (hT = !0, (0, oT.l)(YT.o, (TT => {
        var wT, NT;
        const dT = (0, GT.d)(YT.o, TT);
        if (!(0, GT.c)(dT)) return;
        const rT = dT;
        (0, yT.b)(rT.uw, mT) && BT(rT.fw, {
          icon: rT.Xw,
          level: rT.lw,
          displayName: null !== (wT = rT.kw) && void 0 !== wT ? wT : null,
          durationMs: null !== (NT = rT.Uw) && void 0 !== NT ? NT : null
        })
      })), (0, oT.l)(YT.M, (TT => {
        const wT = (0, GT.d)(YT.M, TT);
        if (!(0, GT.c)(wT)) return;
        const NT = wT;
        (0, yT.b)(NT.uw, mT) && dT.b.remove(NT.fw)
      })), (0, oT.g)((() => {
        dT.b.clear()
      })), (0, yT.l)((() => {
        dT.b.clear()
      })))
    }

    function BT(TT, wT) {
      dT.b.update(TT, wT), VT.forEach((wT => {
        wT(TT)
      }))
    }
    const FT = {
      localEffectUpdated: {
        watch: TT => VT.add(TT)
      }
    }
  },
  42189: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT
    });
    var dT = NT(7252),
      yT = NT(7249),
      rT = NT(41871),
      xT = NT(41879);
    const YT = new Set(dT.T),
      GT = dT.T.map((TT => (new TextEncoder).encode(TT))),
      oT = new Map;

    function VT(TT, wT) {
      var NT;
      return null === (NT = oT.get(TT)) || void 0 === NT ? void 0 : NT[wT]
    }(0, xT.l)(dT.rc.NewOtherEntitySettings, (TT => {
      TT.payloadKind === yT.tc.Msgpack && GT.some((wT => function(TT, wT) {
        const NT = wT[0];
        for (let dT = TT.indexOf(NT); - 1 !== dT && dT + wT.length <= TT.length; dT = TT.indexOf(NT, dT + 1)) {
          let NT = 1;
          for (; NT < wT.length && TT[dT + NT] === wT[NT];) NT++;
          if (NT === wT.length) return !0
        }
        return !1
      }(TT.payload, wT))) && function(TT) {
        if (null === TT || "object" !== typeof TT || null === TT.settings || "object" !== typeof TT.settings) return;
        const wT = String(TT.eId),
          NT = TT.settings;
        let dT = oT.get(wT);
        for (const yT in NT) {
          if (!YT.has(yT)) continue;
          const TT = NT[yT];
          null === TT || void 0 === TT ? dT && delete dT[yT] : (dT ??= {}, dT[yT] = TT)
        }
        dT && oT.set(wT, dT)
      }((0, rT.b)(TT.payload))
    })), (0, xT.g)((() => {
      oT.clear()
    }))
  },
  42177: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT,
      g: () => GT,
      j: () => VT
    });
    var dT = NT(2499),
      yT = NT(1544),
      rT = NT(41860),
      xT = NT(41867),
      YT = NT(41879);
    const GT = new class {
      constructor() {
        this.members = new Map
      }
      apply(TT) {
        const wT = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const dT of TT.Zw) {
          let TT = this.members.get(dT.Iw);
          if (TT || (TT = {
              name: null,
              settings: {}
            }, this.members.set(dT.Iw, TT), wT.added.push(dT.Iw)), null !== dT.tw && (TT.name = dT.tw), null !== dT.Qw || dT.Hw.length > 0) {
            const NT = null === dT.Qw ? {} : JSON.parse(dT.Qw);
            Object.assign(TT.settings, NT);
            for (const wT of dT.Hw) delete TT.settings[wT], NT[wT] = void 0;
            wT.settingChanges.push({
              playerId: dT.Iw,
              settings: NT
            })
          }
        }
        for (const dT of TT.TN) {
          const TT = this.members.get(dT);
          var NT;
          if (TT) this.members.delete(dT), wT.removed.push({
            playerId: dT,
            name: null !== (NT = TT.name) && void 0 !== NT ? NT : void 0
          })
        }
        return wT
      }
      has(TT) {
        return this.members.has(TT)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(TT) {
        var wT, NT;
        return null !== (wT = null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : void 0
      }
      getSettings(TT) {
        var wT;
        return null === (wT = this.members.get(TT)) || void 0 === wT ? void 0 : wT.settings
      }
      getSetting(TT, wT) {
        var NT;
        return null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.settings[wT]
      }
      clear() {
        this.members.clear()
      }
    };
    let oT = {};

    function VT(TT) {
      return oT[TT]
    }
    const hT = new yT.b;

    function mT(TT) {
      return hT.add(TT)
    }

    function WT(TT) {
      hT.callEach(TT, "a roster listener")
    }(0, YT.l)(rT.X, (TT => {
      const wT = (0, xT.d)(rT.X, TT);
      if (void 0 === wT) return;
      const NT = wT.Zw.some((TT => {
          let {
            Iw: wT,
            tw: NT
          } = TT;
          return null !== NT && GT.has(wT) && GT.getName(wT) !== NT
        })),
        {
          added: yT,
          removed: YT,
          settingChanges: oT
        } = GT.apply(wT),
        VT = new Set;
      for (const dT of oT)
        for (const TT in dT.settings) VT.add(TT);
      const hT = NT || yT.length > 0 || YT.length > 0;
      (hT || VT.has("hideNameSeed")) && function() {
        const TT = new Map;
        for (const wT of GT.ids()) {
          const NT = GT.getName(wT),
            dT = GT.getSetting(wT, "hideNameSeed");
          void 0 !== NT && void 0 !== dT && null !== dT && TT.set(NT, dT)
        }
        dT.c.replaceAll(TT)
      }(), WT({
        kind: "roster",
        members: hT,
        settings: VT
      })
    })), (0, YT.l)(rT.K, (TT => {
      const wT = (0, xT.d)(rT.K, TT);
      if (void 0 !== wT) {
        for (const {
            MN: TT,
            uN: NT,
            fN: dT
          }
          of wT) oT[TT] = {
          ...oT[TT],
          [NT]: dT
        };
        WT({
          kind: "cosmetics",
          updates: wT
        })
      }
    })), (0, YT.g)((() => {
      GT.clear(), oT = {}, dT.c.clear(), WT({
        kind: "reset",
        resume: !1
      })
    })), (0, YT.h)((() => {
      GT.clear(), WT({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42197: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => bT,
      g: () => RT,
      h: () => ET,
      j: () => iT
    });
    var dT = NT(1492),
      yT = NT(716),
      rT = NT(120),
      xT = NT(7252),
      YT = NT(41830),
      GT = NT(41852),
      oT = NT(39907),
      VT = NT(42189),
      hT = NT(42177),
      mT = NT(41867),
      WT = NT(41879);

    function BT(TT) {
      let {
        deadEId: wT,
        killerEId: NT,
        killerLifeformType: dT,
        withItem: yT,
        killstreak: rT
      } = TT;
      return {
        killer: MT({
          eId: NT,
          lifeformType: dT
        }),
        victim: MT({
          eId: wT
        }),
        withItem: yT,
        killstreak: rT
      }
    }

    function FT(TT) {
      let {
        killer: wT,
        victim: NT,
        withItem: dT
      } = TT;
      return {
        killer: MT(wT),
        victim: MT(NT),
        withItem: dT,
        killstreak: 0
      }
    }

    function RT(TT) {
      XT && lT((() => "killed" === TT.kind ? BT(TT.body) : FT(TT.body)))
    }
    const ST = "#2727f1",
      AT = "#912c2c";

    function DT(TT, wT) {
      var NT;
      return hT.g.has(TT) ? null === (NT = hT.g.getSettings(TT)) || void 0 === NT ? void 0 : NT[wT] : (0, VT.e)(TT, wT)
    }

    function MT(TT) {
      var wT, NT, xT, YT, VT;
      let {
        eId: mT,
        name: WT,
        colour: BT,
        lifeformType: FT
      } = TT;
      if (void 0 === mT || null === mT || "" === mT) {
        const TT = WT || null;
        return {
          id: null,
          shownName: TT,
          lifeformType: null === TT && null !== FT && void 0 !== FT ? FT : null,
          colour: BT || null,
          local: !1,
          realName: null
        }
      }
      const RT = String(mT),
        MT = null === (wT = (0, oT.k)()) || void 0 === wT ? void 0 : wT.api,
        uT = void 0 !== MT && String(MT.localId) === RT,
        fT = null !== (NT = hT.g.getName(RT)) && void 0 !== NT ? NT : null,
        kT = null !== (xT = DT(RT, "hideNameSeed")) && void 0 !== xT ? xT : null;
      let XT = null === fT ? null : (0, dT.e)(fT, !rT.featureFlags.canSeeRealPlayerNames, kT) || null,
        UT = null;
      if (null === XT && void 0 !== MT) {
        const TT = MT.getEntityType(RT);
        "Player" !== TT && (XT = (0, GT.j)(MT, +RT) || null), UT = yT.g.includes(TT) ? TT : null
      }
      return {
        id: RT,
        shownName: XT,
        lifeformType: null === XT && null !== (YT = null !== (VT = UT) && void 0 !== VT ? VT : FT) && void 0 !== YT ? YT : null,
        colour: BT || DT(RT, "killfeedColour") || (uT ? ST : AT),
        local: uT,
        realName: fT
      }
    }
    const uT = 32;
    let fT = [],
      kT = null,
      XT = !1,
      UT = !1;

    function lT(TT) {
      null === kT ? (fT.length === uT && fT.shift(), fT.push(TT)) : kT(TT())
    }

    function bT() {
      UT || (UT = !0, (0, WT.l)(xT.rc.PlayerKilled, (TT => {
        const wT = (0, mT.g)(TT);
        (0, mT.c)(wT) && lT((() => BT(wT)))
      })), (0, WT.l)(xT.rc.CustomKillfeed, (TT => {
        const wT = (0, mT.g)(TT);
        (0, mT.c)(wT) && (0, mT.c)(wT.killer) && (0, mT.c)(wT.victim) && lT((() => FT(wT)))
      })), (0, WT.g)((() => {
        fT = []
      })))
    }
    const gT = Object.freeze([0, 0, 0]),
      eT = [0, 0, 0],
      LT = [0, 0, 0],
      ET = {
        kill: {
          watch(TT) {
            if (XT = !0, 0 === fT.length) return kT = TT, () => {
              XT = !1, kT = null
            };
            const wT = setTimeout((() => {
              const wT = fT;
              fT = [], kT = TT;
              for (const dT of wT) try {
                TT(dT())
              } catch (NT) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", NT)
              }
            }), 0);
            return () => {
              clearTimeout(wT), XT = !1, kT = null
            }
          }
        }
      },
      iT = {
        localPos() {
          const TT = (0, oT.k)();
          if (null === TT) return gT;
          const wT = TT.api.apiView;
          for (let NT = 0; NT < 3; NT++) eT[NT] = YT.r.localPos(wT, 0, NT);
          return eT
        },
        targetedBlockPos() {
          const TT = (0, oT.k)();
          if (null === TT || YT.r.targetBlockId(TT.api.apiView, 0) === YT.Xc) return null;
          for (let wT = 0; wT < 3; wT++) LT[wT] = YT.r.targetBlock(TT.api.apiView, 0, wT);
          return LT
        }
      }
  },
  41852: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      f: () => GT,
      j: () => YT
    });
    var dT = NT(1492),
      yT = NT(41830);
    const rT = new TextDecoder,
      xT = new TextEncoder;

    function YT(TT, wT) {
      const NT = TT.queries.entityName(wT);
      if (NT === yT.xc) return;
      const xT = TT.memoryData(TT.scratch(), 4 + NT, 4, "entity_name's answer");
      if (!xT) return;
      const YT = xT.getUint32(0, !0),
        GT = rT.decode(new Uint8Array(xT.buffer, xT.byteOffset + 4, NT));
      return (0, dT.e)(GT, !1, YT === yT.Wd ? null : YT)
    }

    function GT(TT, wT, NT) {
      const dT = xT.encode(NT);
      if (dT.length > yT.Ab) return !1;
      const rT = TT.memoryView(Uint8Array, TT.scratch(), dT.length, "has_effect's name");
      return !!rT && (rT.set(dT), 1 === TT.queries.hasEffect(wT, dT.length))
    }

    function oT(TT, wT, NT, dT) {
      const xT = TT.queries.blockData(wT, NT, dT);
      if (xT === yT.xc) return;
      const YT = TT.memoryView(Uint8Array, TT.scratch(), xT, "block_data's answer");
      return YT ? JSON.parse(rT.decode(YT)) : void 0
    }
  },
  41843: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => KT,
      C: () => bT,
      D: () => UT,
      E: () => kT,
      G: () => eT,
      J: () => MT,
      L: () => uT,
      P: () => RT,
      Q: () => lT,
      U: () => ET,
      W: () => BT,
      _: () => jT,
      ab: () => AT,
      bb: () => ST,
      cb: () => DT,
      d: () => yT,
      eb: () => fT,
      h: () => cT,
      k: () => iT,
      o: () => LT,
      r: () => WT,
      t: () => FT,
      u: () => gT,
      y: () => XT
    });
    var dT = NT(3753);
    const yT = {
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

    function rT(TT, wT) {
      return !ArrayBuffer.isView(TT) || TT instanceof DataView ? Array.isArray(TT) ? TT.map((TT => wT(TT))) : TT : Array.from(TT, (TT => wT(TT)))
    }

    function xT(TT) {
      if ("string" !== typeof TT) return TT;
      for (let wT = 0; wT < TT.length; wT++) {
        const NT = TT.charCodeAt(wT);
        if (NT >= 55296 && NT <= 57343) return GT.decode(YT.encode(TT))
      }
      return TT
    }
    const YT = new TextEncoder,
      GT = new TextDecoder;

    function oT(TT) {
      return TT
    }
    let VT;

    function hT(TT) {
      return null === TT || "object" !== typeof TT ? TT : [xT(TT.policy), xT(TT.zx)]
    }

    function mT(TT) {
      return null === TT || "object" !== typeof TT ? TT : [rT(TT.yN, oT), rT(TT.RV, oT)]
    }

    function WT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.BV), xT(wT.FV)];
      var wT
    }

    function BT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.id, wT.WY];
      var wT
    }

    function FT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.CT, xT(wT.ZT), wT.IT, xT(wT.HT), wT.dw, wT.yw, wT.OY, xT(wT.CY), xT(wT.ZY)];
      var wT
    }

    function RT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.hV, oT), wT.mV];
      var wT
    }

    function ST(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.xY, (TT => xT(TT))), xT(wT.YY), wT.GY];
      var wT
    }

    function AT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [rT(wT.Th, oT), xT(wT.wh), xT(wT.Nh), wT.dh];
      var wT
    }

    function DT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.uN), xT(wT.fN)];
      var wT
    }

    function MT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.wY)];
      var wT
    }

    function uT(TT) {
      return xT(TT)
    }

    function fT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.Px), xT(wT.qx), xT(wT.policy), xT(wT.zx), rT(wT.nx, (TT => xT(TT)))];
      var wT
    }

    function kT(TT) {
      return hT(TT)
    }

    function XT(TT) {
      return hT(TT)
    }

    function UT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.LY)];
      var wT
    }

    function lT(TT) {
      return TT
    }

    function bT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.vY), xT(wT.JY)];
      var wT
    }

    function gT(TT) {
      return xT(TT)
    }

    function eT(TT) {
      return mT(TT)
    }

    function LT(TT) {
      return mT(TT)
    }

    function ET(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.PY)];
      var wT
    }

    function iT(TT) {
      return (VT ??= (0, dT.f)().map((TT => TT.name)), VT).map((wT => {
        return "string" === typeof(NT = TT[wT]) ? xT(NT) : rT(NT, oT);
        var NT
      }))
    }

    function cT(TT) {
      return xT(TT)
    }

    function KT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [xT(wT.yY), xT(wT.rY)];
      var wT
    }

    function jT(TT) {
      return null === (wT = TT) || "object" !== typeof wT ? wT : [wT.SV, wT.AV, wT.DV];
      var wT
    }
  },
  41909: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      f: () => YT
    });
    var dT = NT(433),
      yT = NT(12145);
    const rT = new Set(yT.i),
      xT = new Map;

    function YT(TT, wT) {
      let NT = xT.get(wT);
      void 0 === NT && (NT = new Map, xT.set(wT, NT));
      let yT = NT.get(TT);
      return void 0 === yT && (yT = `${TT}${(0,dT.t)(wT)}`, NT.set(TT, yT)), yT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);