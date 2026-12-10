export const id = 232;
export const ids = [232];
export const modules = {
  45611: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      d: () => uN
    });
    var tN = eN(2442);
    let ON = !1;

    function VN() {
      ON = !0
    }

    function uN() {
      ON && (ON = !1, (0, tN.e)())
    }
  },
  45463: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => WN,
      F: () => vN,
      I: () => oN,
      M: () => pN,
      O: () => cN,
      Q: () => xN,
      T: () => lN,
      W: () => CN,
      e: () => aN,
      f: () => SN,
      g: () => GN,
      h: () => PN,
      k: () => sN,
      o: () => bN,
      s: () => IN,
      u: () => yN,
      y: () => DN,
      z: () => MN
    });
    var tN = eN(1729),
      ON = eN(27),
      VN = eN(1531),
      uN = eN(3970),
      KN = eN(7235),
      HN = eN(7204),
      FN = eN(5923);
    let fN, rN = !1,
      dN = !1,
      LN = !1,
      BN = !1;
    const jN = 1300,
      TN = 3e3;
    let hN = 0,
      RN = !1,
      XN = !1,
      YN = 0;
    const gN = 2;
    let JN = !1,
      iN = !1;
    const wN = new Set,
      ZN = new Set;

    function bN() {
      return rN
    }

    function GN() {
      return XN
    }

    function sN() {
      return iN
    }

    function cN() {
      return (0, VN.A)() && !iN
    }

    function oN(NN) {
      let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (NN !== iN) {
        iN = NN;
        for (const NN of [...ZN]) NN(iN);
        nN && lN()
      }
    }

    function yN(NN) {
      return ZN.add(NN), () => {
        ZN.delete(NN)
      }
    }

    function CN() {
      (0, KN.h)(uN.v.Menu, (0, VN.A)() ? 0 : uN.v.Menu)
    }

    function MN() {
      XN = !1, YN = 0, CN(), lN()
    }

    function DN(NN) {
      return wN.add(NN), () => {
        wN.delete(NN)
      }
    }

    function pN(NN) {
      dN = !1, NN !== rN && (rN = NN, BN = !1, clearTimeout(fN), LN = !rN && JN, rN ? (RN = !1, XN = !1, YN = 0) : cN() && !JN && (XN = !0), JN = !1, rN && !cN() && mN(), zN(), LN && lN())
    }

    function vN(NN) {
      NN !== RN && (RN = NN, NN || lN())
    }

    function IN() {
      dN = !1, BN || !0 !== (0, FN.h)() || (BN = !0, clearTimeout(fN), fN = setTimeout(kN, jN))
    }

    function SN() {
      return (!dN || performance.now() - hN > TN) && (dN = (0, HN.K)().lockPointer(), hN = performance.now()), dN
    }

    function kN() {
      UN() && QN() && SN()
    }

    function UN() {
      return cN() && !rN && !RN && !(0, tN.g)()
    }

    function QN() {
      return LN && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, FN.b)()
    }

    function lN() {
      cN() ? UN() && !XN && QN() && SN() : rN && !JN && mN()
    }

    function xN() {
      XN ? (0, FN.f)() ? EN() : YN = gN : lN()
    }

    function aN() {
      YN > 0 && 0 === --YN && EN()
    }

    function PN() {
      YN = 0
    }

    function EN() {
      UN() && !0 === (0, FN.h)() && SN()
    }

    function mN() {
      JN = !0, (0, HN.K)().unlockPointer()
    }

    function WN() {
      dN = !1, LN = !1, BN = !1, clearTimeout(fN), RN = !1, XN = !1, YN = 0, JN = !1;
      const NN = rN;
      rN = !1, NN && zN()
    }

    function zN() {
      for (const NN of [...wN]) NN(rN);
      ON.k.dr("pointerLockUpdate", rN)
    }
  },
  44303: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      f: () => KN,
      g: () => rN,
      h: () => FN,
      j: () => uN,
      k: () => fN,
      l: () => HN
    });
    let tN = null,
      ON = null,
      VN = null;

    function uN(NN) {
      tN = NN
    }

    function KN() {
      return tN
    }

    function HN(NN) {
      ON = NN
    }

    function FN() {
      return ON
    }

    function fN(NN) {
      VN = NN
    }

    function rN() {
      return VN
    }

    function dN() {
      var NN, nN;
      return !0 === (null === (NN = ON) || void 0 === NN || null === (nN = NN.currentViewer) || void 0 === nN ? void 0 : nN.inPlayback)
    }
  },
  45607: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      f: () => VN,
      j: () => KN
    });
    var tN = eN(45324),
      ON = eN(40084);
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

    function VN(NN) {
      if (NN.queries.drawCensus() < tN.Bb.BYTES) return null;
      const nN = NN.memoryData(NN.scratch(), tN.Bb.BYTES, 4, "the draw census");
      return null === nN ? null : {
        terrainOpaque: tN.Bb.terrainOpaque(nN, 0),
        terrainTransparent: tN.Bb.terrainTransparent(nN, 0),
        terrainPack: tN.Bb.terrainPack(nN, 0),
        earthSky: tN.Bb.earthSky(nN, 0),
        skyMeshes: tN.Bb.skyMeshes(nN, 0),
        regular: tN.Bb.regular(nN, 0),
        thin: tN.Bb.thin(nN, 0),
        line: tN.Bb.line(nN, 0),
        text: tN.Bb.text(nN, 0),
        particles: tN.Bb.particles(nN, 0),
        terrainParts: tN.Bb.terrainParts(nN, 0),
        terrainCompiling: tN.Bb.terrainCompiling(nN, 0),
        ringCopiesMax: tN.Bb.ringCopiesMax(nN, 0),
        ringBusyWrites: tN.Bb.ringBusyWrites(nN, 0),
        glCalls: tN.Bb.glCalls(nN, 0),
        glDraws: tN.Bb.glDraws(nN, 0),
        glBufferBinds: tN.Bb.glBufferBinds(nN, 0),
        glRangeBinds: tN.Bb.glRangeBinds(nN, 0),
        glAttributes: tN.Bb.glAttributes(nN, 0),
        glUniforms: tN.Bb.glUniforms(nN, 0),
        glBufferWrites: tN.Bb.glBufferWrites(nN, 0),
        glBufferBytes: tN.Bb.glBufferBytes(nN, 0),
        glTextureUploads: tN.Bb.glTextureUploads(nN, 0),
        glTextureBytes: tN.Bb.glTextureBytes(nN, 0),
        glPrograms: tN.Bb.glPrograms(nN, 0),
        glTextureBinds: tN.Bb.glTextureBinds(nN, 0)
      }
    }

    function uN(NN) {
      const {
        terrainOpaque: nN,
        terrainTransparent: eN,
        earthSky: tN,
        skyMeshes: ON,
        regular: VN,
        thin: uN,
        line: KN,
        text: HN,
        particles: FN
      } = NN;
      return nN + eN + tN + ON + VN + uN + KN + HN + FN
    }

    function KN() {
      const NN = (0, ON.i)();
      return !0 === (null === NN || void 0 === NN ? void 0 : NN.isCoreRunning) ? function(NN) {
        const nN = VN(NN);
        if (null === nN) return [];
        const {
          terrainOpaque: eN,
          terrainTransparent: tN,
          terrainPack: ON,
          earthSky: KN,
          skyMeshes: HN,
          regular: FN,
          thin: fN,
          line: rN,
          text: dN,
          particles: LN
        } = nN;
        return [{
          label: "Drawn",
          value: `${uN(nN)}`
        }, {
          label: "Terrain",
          value: `${eN} opaque / ${tN} transparent (${ON} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${FN} / ${fN}`
        }, {
          label: "Text / Lines",
          value: `${dN} / ${rN}`
        }, {
          label: "Sky / Particles",
          value: `${KN+HN} / ${LN}`
        }]
      }(NN.api) : []
    }
  },
  45590: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => jN,
      d: () => LN,
      h: () => BN
    });
    var tN = eN(2450),
      ON = eN(11511),
      VN = eN(1534),
      uN = eN(40084),
      KN = eN(45358),
      HN = eN(45365),
      FN = eN(45381);
    const fN = new VN.d;
    let rN = !1;

    function dN(NN) {
      const nN = (0, uN.i)();
      return null !== nN && +NN === nN.api.localId
    }

    function LN() {
      rN || (rN = !0, (0, FN.l)(KN.o, (NN => {
        var nN, eN;
        const tN = (0, HN.e)(KN.o, NN);
        if (!(0, HN.c)(tN)) return;
        const VN = tN;
        (0, ON.b)(VN.Ge, dN) && BN(VN.se, {
          icon: VN.oe,
          level: VN.Ce,
          displayName: null !== (nN = VN.ce) && void 0 !== nN ? nN : null,
          durationMs: null !== (eN = VN.ye) && void 0 !== eN ? eN : null
        })
      })), (0, FN.l)(KN.S, (NN => {
        const nN = (0, HN.e)(KN.S, NN);
        if (!(0, HN.c)(nN)) return;
        const eN = nN;
        (0, ON.b)(eN.Ge, dN) && tN.d.remove(eN.se)
      })), (0, FN.f)((() => {
        tN.d.clear()
      })), (0, ON.h)((() => {
        tN.d.clear()
      })))
    }

    function BN(NN, nN) {
      tN.d.update(NN, nN), fN.forEach((nN => {
        nN(NN)
      }))
    }
    const jN = {
      localEffectUpdated: {
        watch: NN => fN.add(NN)
      }
    }
  },
  45595: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN
    });
    var tN = eN(7217),
      ON = eN(7215),
      VN = eN(45371),
      uN = eN(45381);
    const KN = new Set(tN.K),
      HN = tN.K.map((NN => (new TextEncoder).encode(NN))),
      FN = new Map;

    function fN(NN, nN) {
      var eN;
      return null === (eN = FN.get(NN)) || void 0 === eN ? void 0 : eN[nN]
    }(0, uN.l)(tN.uc.NewOtherEntitySettings, (NN => {
      NN.payloadKind === ON.kc.Msgpack && HN.some((nN => function(NN, nN) {
        const eN = nN[0];
        for (let tN = NN.indexOf(eN); - 1 !== tN && tN + nN.length <= NN.length; tN = NN.indexOf(eN, tN + 1)) {
          let eN = 1;
          for (; eN < nN.length && NN[tN + eN] === nN[eN];) eN++;
          if (eN === nN.length) return !0
        }
        return !1
      }(NN.payload, nN))) && function(NN) {
        if (null === NN || "object" !== typeof NN || null === NN.settings || "object" !== typeof NN.settings) return;
        const nN = String(NN.eId),
          eN = NN.settings;
        let tN = FN.get(nN);
        for (const ON in eN) {
          if (!KN.has(ON)) continue;
          const NN = eN[ON];
          null === NN || void 0 === NN ? tN && delete tN[ON] : (tN ??= {}, tN[ON] = NN)
        }
        tN && FN.set(nN, tN)
      }((0, VN.c)(NN.payload))
    })), (0, uN.f)((() => {
      FN.clear()
    }))
  },
  45584: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => LN,
      f: () => FN,
      i: () => rN
    });
    var tN = eN(43352),
      ON = eN(2435),
      VN = eN(1534),
      uN = eN(45358),
      KN = eN(45365),
      HN = eN(45381);
    const FN = new tN.e;
    let fN = {};

    function rN(NN) {
      return fN[NN]
    }
    const dN = new VN.d;

    function LN(NN) {
      return dN.add(NN)
    }

    function BN(NN) {
      dN.callEach(NN, "a roster listener")
    }(0, HN.l)(uN.W, (NN => {
      const nN = (0, KN.e)(uN.W, NN);
      if (void 0 === nN) return;
      const eN = nN.WV.some((NN => {
          let {
            zV: nN,
            qV: eN
          } = NN;
          return null !== eN && FN.has(nN) && FN.getName(nN) !== eN
        })),
        {
          added: tN,
          removed: VN,
          settingChanges: HN
        } = FN.apply(nN),
        fN = new Set;
      for (const ON of HN)
        for (const NN in ON.settings) fN.add(NN);
      const rN = eN || tN.length > 0 || VN.length > 0;
      (rN || fN.has("hideNameSeed")) && function() {
        const NN = new Map;
        for (const nN of FN.ids()) {
          const eN = FN.getName(nN),
            tN = FN.getSetting(nN, "hideNameSeed");
          void 0 !== eN && void 0 !== tN && null !== tN && NN.set(eN, tN)
        }
        ON.d.replaceAll(NN)
      }(), BN({
        kind: "roster",
        members: rN,
        settings: fN
      })
    })), (0, HN.l)(uN.P, (NN => {
      const nN = (0, KN.e)(uN.P, NN);
      if (void 0 !== nN) {
        for (const {
            nO: NN,
            eO: eN,
            tO: tN
          }
          of nN) fN[NN] = {
          ...fN[NN],
          [eN]: tN
        };
        BN({
          kind: "cosmetics",
          updates: nN
        })
      }
    })), (0, HN.f)((() => {
      FN.clear(), fN = {}, ON.d.clear(), BN({
        kind: "reset",
        resume: !1
      })
    })), (0, HN.h)((() => {
      FN.clear(), BN({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45599: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => GN,
      d: () => TN,
      f: () => yN,
      h: () => CN
    });
    var tN = eN(1496),
      ON = eN(738),
      VN = eN(125),
      uN = eN(7217),
      KN = eN(45324),
      HN = eN(45351),
      FN = eN(40084),
      fN = eN(45595),
      rN = eN(45584),
      dN = eN(45365),
      LN = eN(45381);

    function BN(NN) {
      let {
        deadEId: nN,
        killerEId: eN,
        killerLifeformType: tN,
        withItem: ON,
        killstreak: VN
      } = NN;
      return {
        killer: YN({
          eId: eN,
          lifeformType: tN
        }),
        victim: YN({
          eId: nN
        }),
        withItem: ON,
        killstreak: VN
      }
    }

    function jN(NN) {
      let {
        killer: nN,
        victim: eN,
        withItem: tN
      } = NN;
      return {
        killer: YN(nN),
        victim: YN(eN),
        withItem: tN,
        killstreak: 0
      }
    }

    function TN(NN) {
      wN && bN((() => "killed" === NN.kind ? BN(NN.body) : jN(NN.body)))
    }
    const hN = "#2727f1",
      RN = "#912c2c";

    function XN(NN, nN) {
      var eN;
      return rN.f.has(NN) ? null === (eN = rN.f.getSettings(NN)) || void 0 === eN ? void 0 : eN[nN] : (0, fN.c)(NN, nN)
    }

    function YN(NN) {
      var nN, eN, uN, KN, fN;
      let {
        eId: dN,
        name: LN,
        colour: BN,
        lifeformType: jN
      } = NN;
      if (void 0 === dN || null === dN || "" === dN) {
        const NN = LN || null;
        return {
          id: null,
          shownName: NN,
          lifeformType: null === NN && null !== jN && void 0 !== jN ? jN : null,
          colour: BN || null,
          local: !1,
          realName: null
        }
      }
      const TN = String(dN),
        YN = null === (nN = (0, FN.i)()) || void 0 === nN ? void 0 : nN.api,
        gN = void 0 !== YN && String(YN.localId) === TN,
        JN = null !== (eN = rN.f.getName(TN)) && void 0 !== eN ? eN : null,
        iN = null !== (uN = XN(TN, "hideNameSeed")) && void 0 !== uN ? uN : null;
      let wN = null === JN ? null : (0, tN.b)(JN, !VN.featureFlags.canSeeRealPlayerNames, iN) || null,
        ZN = null;
      if (null === wN && void 0 !== YN) {
        const NN = YN.getEntityType(TN);
        "Player" !== NN && (wN = (0, HN.j)(YN, +TN) || null), ZN = ON.l.includes(NN) ? NN : null
      }
      return {
        id: TN,
        shownName: wN,
        lifeformType: null === wN && null !== (KN = null !== (fN = ZN) && void 0 !== fN ? fN : jN) && void 0 !== KN ? KN : null,
        colour: BN || XN(TN, "killfeedColour") || (gN ? hN : RN),
        local: gN,
        realName: JN
      }
    }
    const gN = 32;
    let JN = [],
      iN = null,
      wN = !1,
      ZN = !1;

    function bN(NN) {
      null === iN ? (JN.length === gN && JN.shift(), JN.push(NN)) : iN(NN())
    }

    function GN() {
      ZN || (ZN = !0, (0, LN.l)(uN.uc.PlayerKilled, (NN => {
        const nN = (0, dN.g)(NN);
        (0, dN.c)(nN) && bN((() => BN(nN)))
      })), (0, LN.l)(uN.uc.CustomKillfeed, (NN => {
        const nN = (0, dN.g)(NN);
        (0, dN.c)(nN) && (0, dN.c)(nN.killer) && (0, dN.c)(nN.victim) && bN((() => jN(nN)))
      })), (0, LN.f)((() => {
        JN = []
      })))
    }
    const sN = Object.freeze([0, 0, 0]),
      cN = [0, 0, 0],
      oN = [0, 0, 0],
      yN = {
        kill: {
          watch(NN) {
            if (wN = !0, 0 === JN.length) return iN = NN, () => {
              wN = !1, iN = null
            };
            const nN = setTimeout((() => {
              const nN = JN;
              JN = [], iN = NN;
              for (const tN of nN) try {
                NN(tN())
              } catch (eN) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", eN)
              }
            }), 0);
            return () => {
              clearTimeout(nN), wN = !1, iN = null
            }
          }
        }
      },
      CN = {
        localPos() {
          const NN = (0, FN.i)();
          if (null === NN) return sN;
          const nN = NN.api.apiView;
          for (let eN = 0; eN < 3; eN++) cN[eN] = KN.v.localPos(nN, 0, eN);
          return cN
        },
        targetedBlockPos() {
          const NN = (0, FN.i)();
          if (null === NN || KN.v.targetBlockId(NN.api.apiView, 0) === KN.hd) return null;
          for (let nN = 0; nN < 3; nN++) oN[nN] = KN.v.targetBlock(NN.api.apiView, 0, nN);
          return oN
        }
      }
  },
  45351: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      f: () => HN,
      j: () => KN
    });
    var tN = eN(1496),
      ON = eN(45324);
    const VN = new TextDecoder,
      uN = new TextEncoder;

    function KN(NN, nN) {
      const eN = NN.queries.entityName(nN);
      if (eN === ON.Lc) return;
      const uN = NN.memoryData(NN.scratch(), 4 + eN, 4, "entity_name's answer");
      if (!uN) return;
      const KN = uN.getUint32(0, !0),
        HN = VN.decode(new Uint8Array(uN.buffer, uN.byteOffset + 4, eN));
      return (0, tN.b)(HN, !1, KN === ON.de ? null : KN)
    }

    function HN(NN, nN, eN) {
      const tN = uN.encode(eN);
      if (tN.length > ON.Fb) return !1;
      const VN = NN.memoryView(Uint8Array, NN.scratch(), tN.length, "has_effect's name");
      return !!VN && (VN.set(tN), 1 === NN.queries.hasEffect(nN, tN.length))
    }

    function FN(NN, nN, eN, tN) {
      const uN = NN.queries.blockData(nN, eN, tN);
      if (uN === ON.Lc) return;
      const KN = NN.memoryView(Uint8Array, NN.scratch(), uN, "block_data's answer");
      return KN ? JSON.parse(VN.decode(KN)) : void 0
    }
  },
  45335: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => GN,
      B: () => ZN,
      D: () => iN,
      E: () => cN,
      I: () => YN,
      L: () => gN,
      M: () => TN,
      Q: () => bN,
      U: () => yN,
      Y: () => BN,
      ab: () => pN,
      bb: () => RN,
      c: () => ON,
      f: () => MN,
      fb: () => hN,
      g: () => CN,
      h: () => oN,
      ib: () => XN,
      l: () => LN,
      mb: () => JN,
      p: () => jN,
      t: () => sN,
      w: () => wN,
      x: () => DN
    });
    var tN = eN(3702);
    const ON = {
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

    function VN(NN, nN) {
      return !ArrayBuffer.isView(NN) || NN instanceof DataView ? Array.isArray(NN) ? NN.map((NN => nN(NN))) : NN : Array.from(NN, (NN => nN(NN)))
    }

    function uN(NN) {
      if ("string" !== typeof NN) return NN;
      for (let nN = 0; nN < NN.length; nN++) {
        const eN = NN.charCodeAt(nN);
        if (eN >= 55296 && eN <= 57343) return HN.decode(KN.encode(NN))
      }
      return NN
    }
    const KN = new TextEncoder,
      HN = new TextDecoder;

    function FN(NN) {
      return NN
    }
    let fN;

    function rN(NN) {
      return null === NN || "object" !== typeof NN ? NN : [uN(NN.policy), uN(NN.nf)]
    }

    function dN(NN) {
      return null === NN || "object" !== typeof NN ? NN : [VN(NN.rO, FN), VN(NN.gF, FN)]
    }

    function LN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [uN(nN.tr), uN(nN.Vr)];
      var nN
    }

    function BN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [nN.id, nN.dF];
      var nN
    }

    function jN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [nN.RO, uN(nN.XO), nN.YO, uN(nN.iO), nN.GO, nN.sO, nN.Zu, uN(nN.bu), uN(nN.Gu)];
      var nN
    }

    function TN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [VN(nN.Wf, FN), nN.zf];
      var nN
    }

    function hN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [VN(nN.su, (NN => uN(NN))), uN(nN.cu), nN.ou];
      var nN
    }

    function RN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [VN(nN.JF, FN), uN(nN.iF), uN(nN.wF), nN.ZF];
      var nN
    }

    function XN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [uN(nN.eO), uN(nN.tO)];
      var nN
    }

    function YN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [uN(nN.Nr)];
      var nN
    }

    function gN(NN) {
      return uN(NN)
    }

    function JN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [uN(nN.Qf), uN(nN.lf), uN(nN.policy), uN(nN.nf), VN(nN.af, (NN => uN(NN)))];
      var nN
    }

    function iN(NN) {
      return rN(NN)
    }

    function wN(NN) {
      return rN(NN)
    }

    function ZN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [uN(nN.Ff)];
      var nN
    }

    function bN(NN) {
      return NN
    }

    function GN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [uN(nN.Rf), uN(nN.Xf)];
      var nN
    }

    function sN(NN) {
      return uN(NN)
    }

    function cN(NN) {
      return dN(NN)
    }

    function oN(NN) {
      return dN(NN)
    }

    function yN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [uN(nN.Uf)];
      var nN
    }

    function CN(NN) {
      return (fN ??= (0, tN.e)().map((NN => NN.name)), fN).map((nN => {
        return "string" === typeof(eN = NN[nN]) ? uN(eN) : VN(eN, FN);
        var eN
      }))
    }

    function MN(NN) {
      return uN(NN)
    }

    function DN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [uN(nN.KF), uN(nN.HF)];
      var nN
    }

    function pN(NN) {
      return null === (nN = NN) || "object" !== typeof nN ? nN : [nN.bf, nN.Gf, nN.sf];
      var nN
    }
  },
  12255: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    var tN = eN(12191);
    const ON = "Air",
      VN = Object.freeze(new tN.h(ON, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43352: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    class tN {
      constructor() {
        this.members = new Map
      }
      apply(NN) {
        const nN = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const tN of NN.WV) {
          let NN = this.members.get(tN.zV);
          if (NN || (NN = {
              name: null,
              settings: {}
            }, this.members.set(tN.zV, NN), nN.added.push(tN.zV)), null !== tN.qV && (NN.name = tN.qV), null !== tN.AV || tN.nu.length > 0) {
            const eN = null === tN.AV ? {} : JSON.parse(tN.AV);
            Object.assign(NN.settings, eN);
            for (const nN of tN.nu) delete NN.settings[nN], eN[nN] = void 0;
            nN.settingChanges.push({
              playerId: tN.zV,
              settings: eN
            })
          }
        }
        for (const tN of NN.eu) {
          const NN = this.members.get(tN);
          var eN;
          if (NN) this.members.delete(tN), nN.removed.push({
            playerId: tN,
            name: null !== (eN = NN.name) && void 0 !== eN ? eN : void 0
          })
        }
        return nN
      }
      has(NN) {
        return this.members.has(NN)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(NN) {
        var nN, eN;
        return null !== (nN = null === (eN = this.members.get(NN)) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : void 0
      }
      getSettings(NN) {
        var nN;
        return null === (nN = this.members.get(NN)) || void 0 === nN ? void 0 : nN.settings
      }
      getSetting(NN, nN) {
        var eN;
        return null === (eN = this.members.get(NN)) || void 0 === eN ? void 0 : eN.settings[nN]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);