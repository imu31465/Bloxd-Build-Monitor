export const id = 314;
export const ids = [314];
export const modules = {
  44190: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      e: () => IO
    });
    var TO = MO(2612);
    let SO = !1;

    function HO() {
      SO = !0
    }

    function IO() {
      SO && (SO = !1, (0, TO.b)())
    }
  },
  41819: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      h: () => IO,
      i: () => uO
    });
    let TO = !1;
    const SO = [];

    function HO() {
      return TO
    }

    function IO(OO) {
      if (TO === OO) return !1;
      TO = OO;
      for (const DO of SO) DO();
      return !0
    }

    function uO(OO) {
      SO.push(OO)
    }
  },
  44181: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO,
      j: () => uO
    });
    var TO = MO(43782),
      SO = MO(41535);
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

    function HO(OO) {
      if (OO.queries.drawCensus() < TO.vb.BYTES) return null;
      const DO = OO.memoryData(OO.scratch(), TO.vb.BYTES, 4, "the draw census");
      return null === DO ? null : {
        terrainOpaque: TO.vb.terrainOpaque(DO, 0),
        terrainTransparent: TO.vb.terrainTransparent(DO, 0),
        terrainPack: TO.vb.terrainPack(DO, 0),
        earthSky: TO.vb.earthSky(DO, 0),
        skyMeshes: TO.vb.skyMeshes(DO, 0),
        regular: TO.vb.regular(DO, 0),
        thin: TO.vb.thin(DO, 0),
        line: TO.vb.line(DO, 0),
        text: TO.vb.text(DO, 0),
        particles: TO.vb.particles(DO, 0),
        terrainParts: TO.vb.terrainParts(DO, 0),
        terrainCompiling: TO.vb.terrainCompiling(DO, 0),
        ringCopiesMax: TO.vb.ringCopiesMax(DO, 0),
        ringBusyWrites: TO.vb.ringBusyWrites(DO, 0),
        glCalls: TO.vb.glCalls(DO, 0),
        glDraws: TO.vb.glDraws(DO, 0),
        glBufferBinds: TO.vb.glBufferBinds(DO, 0),
        glRangeBinds: TO.vb.glRangeBinds(DO, 0),
        glAttributes: TO.vb.glAttributes(DO, 0),
        glUniforms: TO.vb.glUniforms(DO, 0),
        glBufferWrites: TO.vb.glBufferWrites(DO, 0),
        glBufferBytes: TO.vb.glBufferBytes(DO, 0),
        glTextureUploads: TO.vb.glTextureUploads(DO, 0),
        glTextureBytes: TO.vb.glTextureBytes(DO, 0),
        glPrograms: TO.vb.glPrograms(DO, 0),
        glTextureBinds: TO.vb.glTextureBinds(DO, 0)
      }
    }

    function IO(OO) {
      const {
        terrainOpaque: DO,
        terrainTransparent: MO,
        earthSky: TO,
        skyMeshes: SO,
        regular: HO,
        thin: IO,
        line: uO,
        text: kO,
        particles: aO
      } = OO;
      return DO + MO + TO + SO + HO + IO + uO + kO + aO
    }

    function uO() {
      const OO = (0, SO.l)();
      return !0 === (null === OO || void 0 === OO ? void 0 : OO.isCoreRunning) ? function(OO) {
        const DO = HO(OO);
        if (null === DO) return [];
        const {
          terrainOpaque: MO,
          terrainTransparent: TO,
          terrainPack: SO,
          earthSky: uO,
          skyMeshes: kO,
          regular: aO,
          thin: QO,
          line: LO,
          text: gO,
          particles: zO
        } = DO;
        return [{
          label: "Drawn",
          value: `${IO(DO)}`
        }, {
          label: "Terrain",
          value: `${MO} opaque / ${TO} transparent (${SO} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${aO} / ${QO}`
        }, {
          label: "Text / Lines",
          value: `${gO} / ${LO}`
        }, {
          label: "Sky / Particles",
          value: `${uO+kO} / ${zO}`
        }]
      }(OO.api) : []
    }
  },
  44142: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => PO,
      h: () => zO,
      k: () => EO
    });
    var TO = MO(2614),
      SO = MO(12559),
      HO = MO(1615),
      IO = MO(41535),
      uO = MO(43807),
      kO = MO(43813),
      aO = MO(43830);
    const QO = new HO.e;
    let LO = !1;

    function gO(OO) {
      const DO = (0, IO.l)();
      return null !== DO && +OO === DO.api.localId
    }

    function zO() {
      LO || (LO = !0, (0, aO.n)(uO.m, (OO => {
        var DO, MO;
        const TO = (0, kO.d)(uO.m, OO);
        if (!(0, kO.c)(TO)) return;
        const HO = TO;
        (0, SO.c)(HO.pO, gO) && EO(HO.wO, {
          icon: HO.ZO,
          level: HO.UO,
          displayName: null !== (DO = HO.CO) && void 0 !== DO ? DO : null,
          durationMs: null !== (MO = HO.KO) && void 0 !== MO ? MO : null
        })
      })), (0, aO.n)(uO.L, (OO => {
        const DO = (0, kO.d)(uO.L, OO);
        if (!(0, kO.c)(DO)) return;
        const MO = DO;
        (0, SO.c)(MO.pO, gO) && TO.c.remove(MO.wO)
      })), (0, aO.i)((() => {
        TO.c.clear()
      })), (0, SO.k)((() => {
        TO.c.clear()
      })))
    }

    function EO(OO, DO) {
      TO.c.update(OO, DO), QO.forEach((DO => {
        DO(OO)
      }))
    }
    const PO = {
      localEffectUpdated: {
        watch: OO => QO.add(OO)
      }
    }
  },
  44157: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO
    });
    var TO = MO(7740),
      SO = MO(7734),
      HO = MO(43816),
      IO = MO(43830);
    const uO = new Set(TO.M),
      kO = TO.M.map((OO => (new TextEncoder).encode(OO))),
      aO = new Map;

    function QO(OO, DO) {
      var MO;
      return null === (MO = aO.get(OO)) || void 0 === MO ? void 0 : MO[DO]
    }(0, IO.n)(TO.ic.NewOtherEntitySettings, (OO => {
      OO.payloadKind === SO.hc.Msgpack && kO.some((DO => function(OO, DO) {
        const MO = DO[0];
        for (let TO = OO.indexOf(MO); - 1 !== TO && TO + DO.length <= OO.length; TO = OO.indexOf(MO, TO + 1)) {
          let MO = 1;
          for (; MO < DO.length && OO[TO + MO] === DO[MO];) MO++;
          if (MO === DO.length) return !0
        }
        return !1
      }(OO.payload, DO))) && function(OO) {
        if (null === OO || "object" !== typeof OO || null === OO.settings || "object" !== typeof OO.settings) return;
        const DO = String(OO.eId),
          MO = OO.settings;
        let TO = aO.get(DO);
        for (const SO in MO) {
          if (!uO.has(SO)) continue;
          const OO = MO[SO];
          null === OO || void 0 === OO ? TO && delete TO[SO] : (TO ??= {}, TO[SO] = OO)
        }
        TO && aO.set(DO, TO)
      }((0, HO.d)(OO.payload))
    })), (0, IO.i)((() => {
      aO.clear()
    }))
  },
  44133: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      g: () => kO,
      j: () => QO
    });
    var TO = MO(2605),
      SO = MO(1615),
      HO = MO(43807),
      IO = MO(43813),
      uO = MO(43830);
    const kO = new class {
      constructor() {
        this.members = new Map
      }
      apply(OO) {
        const DO = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const TO of OO.FH) {
          let OO = this.members.get(TO.tH);
          if (OO || (OO = {
              name: null,
              settings: {}
            }, this.members.set(TO.tH, OO), DO.added.push(TO.tH)), null !== TO.oH && (OO.name = TO.oH), null !== TO.vH || TO.VH.length > 0) {
            const MO = null === TO.vH ? {} : JSON.parse(TO.vH);
            Object.assign(OO.settings, MO);
            for (const DO of TO.VH) delete OO.settings[DO], MO[DO] = void 0;
            DO.settingChanges.push({
              playerId: TO.tH,
              settings: MO
            })
          }
        }
        for (const TO of OO.bH) {
          const OO = this.members.get(TO);
          var MO;
          if (OO) this.members.delete(TO), DO.removed.push({
            playerId: TO,
            name: null !== (MO = OO.name) && void 0 !== MO ? MO : void 0
          })
        }
        return DO
      }
      has(OO) {
        return this.members.has(OO)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(OO) {
        var DO, MO;
        return null !== (DO = null === (MO = this.members.get(OO)) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : void 0
      }
      getSettings(OO) {
        var DO;
        return null === (DO = this.members.get(OO)) || void 0 === DO ? void 0 : DO.settings
      }
      getSetting(OO, DO) {
        var MO;
        return null === (MO = this.members.get(OO)) || void 0 === MO ? void 0 : MO.settings[DO]
      }
      clear() {
        this.members.clear()
      }
    };
    let aO = {};

    function QO(OO) {
      return aO[OO]
    }
    const LO = new SO.e;

    function gO(OO) {
      return LO.add(OO)
    }

    function zO(OO) {
      LO.callEach(OO, "a roster listener")
    }(0, uO.n)(HO.T, (OO => {
      const DO = (0, IO.d)(HO.T, OO);
      if (void 0 === DO) return;
      const MO = DO.FH.some((OO => {
          let {
            tH: DO,
            oH: MO
          } = OO;
          return null !== MO && kO.has(DO) && kO.getName(DO) !== MO
        })),
        {
          added: SO,
          removed: uO,
          settingChanges: aO
        } = kO.apply(DO),
        QO = new Set;
      for (const TO of aO)
        for (const OO in TO.settings) QO.add(OO);
      const LO = MO || SO.length > 0 || uO.length > 0;
      (LO || QO.has("hideNameSeed")) && function() {
        const OO = new Map;
        for (const DO of kO.ids()) {
          const MO = kO.getName(DO),
            TO = kO.getSetting(DO, "hideNameSeed");
          void 0 !== MO && void 0 !== TO && null !== TO && OO.set(MO, TO)
        }
        TO.d.replaceAll(OO)
      }(), zO({
        kind: "roster",
        members: LO,
        settings: QO
      })
    })), (0, uO.n)(HO.I, (OO => {
      const DO = (0, IO.d)(HO.I, OO);
      if (void 0 !== DO) {
        for (const {
            ND: OO,
            lD: MO,
            dD: TO
          }
          of DO) aO[OO] = {
          ...aO[OO],
          [MO]: TO
        };
        zO({
          kind: "cosmetics",
          updates: DO
        })
      }
    })), (0, uO.i)((() => {
      kO.clear(), aO = {}, TO.d.clear(), zO({
        kind: "reset",
        resume: !1
      })
    })), (0, uO.l)((() => {
      kO.clear(), zO({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44169: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => jO,
      g: () => xO,
      k: () => YO,
      m: () => WO
    });
    var TO = MO(1552),
      SO = MO(664),
      HO = MO(96),
      IO = MO(7740),
      uO = MO(43782),
      kO = MO(43800),
      aO = MO(41535),
      QO = MO(44157),
      LO = MO(44133),
      gO = MO(43813),
      zO = MO(43830);

    function EO(OO) {
      let {
        deadEId: DO,
        killerEId: MO,
        killerLifeformType: TO,
        withItem: SO,
        killstreak: HO
      } = OO;
      return {
        killer: CO({
          eId: MO,
          lifeformType: TO
        }),
        victim: CO({
          eId: DO
        }),
        withItem: SO,
        killstreak: HO
      }
    }

    function PO(OO) {
      let {
        killer: DO,
        victim: MO,
        withItem: TO
      } = OO;
      return {
        killer: CO(DO),
        victim: CO(MO),
        withItem: TO,
        killstreak: 0
      }
    }

    function xO(OO) {
      sO && RO((() => "killed" === OO.kind ? EO(OO.body) : PO(OO.body)))
    }
    const XO = "#2727f1",
      pO = "#912c2c";

    function wO(OO, DO) {
      var MO;
      return LO.g.has(OO) ? null === (MO = LO.g.getSettings(OO)) || void 0 === MO ? void 0 : MO[DO] : (0, QO.c)(OO, DO)
    }

    function CO(OO) {
      var DO, MO, IO, uO, QO;
      let {
        eId: gO,
        name: zO,
        colour: EO,
        lifeformType: PO
      } = OO;
      if (void 0 === gO || null === gO || "" === gO) {
        const OO = zO || null;
        return {
          id: null,
          shownName: OO,
          lifeformType: null === OO && null !== PO && void 0 !== PO ? PO : null,
          colour: EO || null,
          local: !1,
          realName: null
        }
      }
      const xO = String(gO),
        CO = null === (DO = (0, aO.l)()) || void 0 === DO ? void 0 : DO.api,
        ZO = void 0 !== CO && String(CO.localId) === xO,
        KO = null !== (MO = LO.g.getName(xO)) && void 0 !== MO ? MO : null,
        UO = null !== (IO = wO(xO, "hideNameSeed")) && void 0 !== IO ? IO : null;
      let sO = null === KO ? null : (0, TO.c)(KO, !HO.featureFlags.canSeeRealPlayerNames, UO) || null,
        AO = null;
      if (null === sO && void 0 !== CO) {
        const OO = CO.getEntityType(xO);
        "Player" !== OO && (sO = (0, kO.i)(CO, +xO) || null), AO = SO.j.includes(OO) ? OO : null
      }
      return {
        id: xO,
        shownName: sO,
        lifeformType: null === sO && null !== (uO = null !== (QO = AO) && void 0 !== QO ? QO : PO) && void 0 !== uO ? uO : null,
        colour: EO || wO(xO, "killfeedColour") || (ZO ? XO : pO),
        local: ZO,
        realName: KO
      }
    }
    const ZO = 32;
    let KO = [],
      UO = null,
      sO = !1,
      AO = !1;

    function RO(OO) {
      null === UO ? (KO.length === ZO && KO.shift(), KO.push(OO)) : UO(OO())
    }

    function jO() {
      AO || (AO = !0, (0, zO.n)(IO.ic.PlayerKilled, (OO => {
        const DO = (0, gO.e)(OO);
        (0, gO.c)(DO) && RO((() => EO(DO)))
      })), (0, zO.n)(IO.ic.CustomKillfeed, (OO => {
        const DO = (0, gO.e)(OO);
        (0, gO.c)(DO) && (0, gO.c)(DO.killer) && (0, gO.c)(DO.victim) && RO((() => PO(DO)))
      })), (0, zO.i)((() => {
        KO = []
      })))
    }
    const eO = Object.freeze([0, 0, 0]),
      yO = [0, 0, 0],
      iO = [0, 0, 0],
      YO = {
        kill: {
          watch(OO) {
            if (sO = !0, 0 === KO.length) return UO = OO, () => {
              sO = !1, UO = null
            };
            const DO = setTimeout((() => {
              const DO = KO;
              KO = [], UO = OO;
              for (const TO of DO) try {
                OO(TO())
              } catch (MO) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", MO)
              }
            }), 0);
            return () => {
              clearTimeout(DO), sO = !1, UO = null
            }
          }
        }
      },
      WO = {
        localPos() {
          const OO = (0, aO.l)();
          if (null === OO) return eO;
          const DO = OO.api.apiView;
          for (let MO = 0; MO < 3; MO++) yO[MO] = uO.q.localPos(DO, 0, MO);
          return yO
        },
        targetedBlockPos() {
          const OO = (0, aO.l)();
          if (null === OO || uO.q.targetBlockId(OO.api.apiView, 0) === uO.Uc) return null;
          for (let DO = 0; DO < 3; DO++) iO[DO] = uO.q.targetBlock(OO.api.apiView, 0, DO);
          return iO
        }
      }
  },
  41160: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => SO,
      f: () => HO
    });
    const TO = 1024,
      SO = 1024 * TO;

    function HO(OO) {
      return (OO / SO).toFixed(1)
    }
  },
  44160: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => SO,
      i: () => IO
    });
    var TO = MO(43962);
    const SO = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let HO = 0;

    function IO() {
      HO++
    }
    class uO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => HO;
        this.menus = OO, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = OO()
      }
      blurred(OO) {
        this.blurAtMs = OO
      }
      focused(OO) {
        this.focusAtMs = OO
      }
      lockChanged(OO, DO, MO) {
        this.lockLostAtMs = !OO && DO ? MO : -1, OO && (this.menusSeen = this.menus())
      }
      shown(OO) {
        this.lastShowMs = OO, this.menusSeen = this.menus()
      }
      causeAt(OO) {
        const DO = DO => DO >= 0 && DO >= this.lastShowMs && OO - DO <= 3e3 ? OO - DO : NaN,
          MO = this.focusAtMs > this.blurAtMs && this.focusAtMs <= OO ? NaN : DO(this.blurAtMs),
          TO = DO(this.lockLostAtMs);
        let SO = "none";
        return Number.isNaN(TO) || this.menus() === this.menusSeen ? !Number.isNaN(TO) && (Number.isNaN(MO) || this.lockLostAtMs <= this.blurAtMs) ? SO = "lock_loss_first" : Number.isNaN(MO) || (SO = "blur") : SO = "lock_loss_menu", {
          reason: SO,
          blurToHideMs: MO,
          lockLossToHideMs: TO
        }
      }
      listen() {
        const OO = OO => {
            this.blurred(OO.timeStamp)
          },
          DO = OO => {
            this.focused(OO.timeStamp)
          };
        window.addEventListener("blur", OO), window.addEventListener("focus", DO);
        const MO = (0, TO.I)(((OO, DO) => {
          this.lockChanged(OO, (0, TO.l)(), DO)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", OO), window.removeEventListener("focus", DO), MO()
        }
      }
      stop() {
        var OO;
        null === (OO = this.unlisten) || void 0 === OO || OO.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);