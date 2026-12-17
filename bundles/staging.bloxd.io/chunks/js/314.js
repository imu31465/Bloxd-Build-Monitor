export const id = 314;
export const ids = [314];
export const modules = {
  44504: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      f: () => pU
    });
    var nU = eU(2700);
    let FU = !1;

    function OU() {
      FU = !0
    }

    function pU() {
      FU && (FU = !1, (0, nU.e)())
    }
  },
  42220: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      e: () => pU,
      i: () => KU
    });
    let nU = !1;
    const FU = [];

    function OU() {
      return nU
    }

    function pU(UU) {
      if (nU === UU) return !1;
      nU = UU;
      for (const jU of FU) jU();
      return !0
    }

    function KU(UU) {
      FU.push(UU)
    }
  },
  44491: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => OU,
      l: () => KU
    });
    var nU = eU(44134),
      FU = eU(41950);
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

    function OU(UU) {
      if (UU.queries.drawCensus() < nU.Ab.BYTES) return null;
      const jU = UU.memoryData(UU.scratch(), nU.Ab.BYTES, 4, "the draw census");
      return null === jU ? null : {
        terrainOpaque: nU.Ab.terrainOpaque(jU, 0),
        terrainTransparent: nU.Ab.terrainTransparent(jU, 0),
        terrainPack: nU.Ab.terrainPack(jU, 0),
        earthSky: nU.Ab.earthSky(jU, 0),
        skyMeshes: nU.Ab.skyMeshes(jU, 0),
        regular: nU.Ab.regular(jU, 0),
        thin: nU.Ab.thin(jU, 0),
        line: nU.Ab.line(jU, 0),
        text: nU.Ab.text(jU, 0),
        particles: nU.Ab.particles(jU, 0),
        terrainParts: nU.Ab.terrainParts(jU, 0),
        terrainCompiling: nU.Ab.terrainCompiling(jU, 0),
        ringCopiesMax: nU.Ab.ringCopiesMax(jU, 0),
        ringBusyWrites: nU.Ab.ringBusyWrites(jU, 0),
        glCalls: nU.Ab.glCalls(jU, 0),
        glDraws: nU.Ab.glDraws(jU, 0),
        glBufferBinds: nU.Ab.glBufferBinds(jU, 0),
        glRangeBinds: nU.Ab.glRangeBinds(jU, 0),
        glAttributes: nU.Ab.glAttributes(jU, 0),
        glUniforms: nU.Ab.glUniforms(jU, 0),
        glBufferWrites: nU.Ab.glBufferWrites(jU, 0),
        glBufferBytes: nU.Ab.glBufferBytes(jU, 0),
        glTextureUploads: nU.Ab.glTextureUploads(jU, 0),
        glTextureBytes: nU.Ab.glTextureBytes(jU, 0),
        glPrograms: nU.Ab.glPrograms(jU, 0),
        glTextureBinds: nU.Ab.glTextureBinds(jU, 0)
      }
    }

    function pU(UU) {
      const {
        terrainOpaque: jU,
        terrainTransparent: eU,
        earthSky: nU,
        skyMeshes: FU,
        regular: OU,
        thin: pU,
        line: KU,
        text: TU,
        particles: wU
      } = UU;
      return jU + eU + nU + FU + OU + pU + KU + TU + wU
    }

    function KU() {
      const UU = (0, FU.i)();
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? function(UU) {
        const jU = OU(UU);
        if (null === jU) return [];
        const {
          terrainOpaque: eU,
          terrainTransparent: nU,
          terrainPack: FU,
          earthSky: KU,
          skyMeshes: TU,
          regular: wU,
          thin: qU,
          line: uU,
          text: AU,
          particles: lU
        } = jU;
        return [{
          label: "Drawn",
          value: `${pU(jU)}`
        }, {
          label: "Terrain",
          value: `${eU} opaque / ${nU} transparent (${FU} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${wU} / ${qU}`
        }, {
          label: "Text / Lines",
          value: `${AU} / ${uU}`
        }, {
          label: "Sky / Particles",
          value: `${KU+TU} / ${lU}`
        }]
      }(UU.api) : []
    }
  },
  44469: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => WU,
      e: () => lU,
      f: () => JU
    });
    var nU = eU(2704),
      FU = eU(12896),
      OU = eU(1670),
      pU = eU(41950),
      KU = eU(44153),
      TU = eU(44155),
      wU = eU(44174);
    const qU = new OU.e;
    let uU = !1;

    function AU(UU) {
      const jU = (0, pU.i)();
      return null !== jU && +UU === jU.api.localId
    }

    function lU() {
      uU || (uU = !0, (0, wU.k)(KU.m, (UU => {
        var jU, eU;
        const nU = (0, TU.f)(KU.m, UU);
        if (!(0, TU.c)(nU)) return;
        const OU = nU;
        (0, FU.e)(OU.zU, AU) && JU(OU.fU, {
          icon: OU.HU,
          level: OU.RU,
          displayName: null !== (jU = OU.tU) && void 0 !== jU ? jU : null,
          durationMs: null !== (eU = OU.DU) && void 0 !== eU ? eU : null
        })
      })), (0, wU.k)(KU.J, (UU => {
        const jU = (0, TU.f)(KU.J, UU);
        if (!(0, TU.c)(jU)) return;
        const eU = jU;
        (0, FU.e)(eU.zU, AU) && nU.e.remove(eU.fU)
      })), (0, wU.f)((() => {
        nU.e.clear()
      })), (0, FU.k)((() => {
        nU.e.clear()
      })))
    }

    function JU(UU, jU) {
      nU.e.update(UU, jU), qU.forEach((jU => {
        jU(UU)
      }))
    }
    const WU = {
      localEffectUpdated: {
        watch: UU => qU.add(UU)
      }
    }
  },
  44473: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU
    });
    var nU = eU(7970),
      FU = eU(7964),
      OU = eU(44159),
      pU = eU(44174);
    const KU = new Set(nU.P),
      TU = nU.P.map((UU => (new TextEncoder).encode(UU))),
      wU = new Map;

    function qU(UU, jU) {
      var eU;
      return null === (eU = wU.get(UU)) || void 0 === eU ? void 0 : eU[jU]
    }(0, pU.k)(nU.oc.NewOtherEntitySettings, (UU => {
      UU.payloadKind === FU.Bc.Msgpack && TU.some((jU => function(UU, jU) {
        const eU = jU[0];
        for (let nU = UU.indexOf(eU); - 1 !== nU && nU + jU.length <= UU.length; nU = UU.indexOf(eU, nU + 1)) {
          let eU = 1;
          for (; eU < jU.length && UU[nU + eU] === jU[eU];) eU++;
          if (eU === jU.length) return !0
        }
        return !1
      }(UU.payload, jU))) && function(UU) {
        if (null === UU || "object" !== typeof UU || null === UU.settings || "object" !== typeof UU.settings) return;
        const jU = String(UU.eId),
          eU = UU.settings;
        let nU = wU.get(jU);
        for (const FU in eU) {
          if (!KU.has(FU)) continue;
          const UU = eU[FU];
          null === UU || void 0 === UU ? nU && delete nU[FU] : (nU ??= {}, nU[FU] = UU)
        }
        nU && wU.set(jU, nU)
      }((0, OU.c)(UU.payload))
    })), (0, pU.f)((() => {
      wU.clear()
    }))
  },
  44465: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => AU,
      f: () => TU,
      g: () => qU
    });
    var nU = eU(2698),
      FU = eU(1670),
      OU = eU(44153),
      pU = eU(44155),
      KU = eU(44174);
    const TU = new class {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const jU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const nU of UU.bO) {
          let UU = this.members.get(nU.MO);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(nU.MO, UU), jU.added.push(nU.MO)), null !== nU.xO && (UU.name = nU.xO), null !== nU.vO || nU.PO.length > 0) {
            const eU = null === nU.vO ? {} : JSON.parse(nU.vO);
            Object.assign(UU.settings, eU);
            for (const jU of nU.PO) delete UU.settings[jU], eU[jU] = void 0;
            jU.settingChanges.push({
              playerId: nU.MO,
              settings: eU
            })
          }
        }
        for (const nU of UU.dO) {
          const UU = this.members.get(nU);
          var eU;
          if (UU) this.members.delete(nU), jU.removed.push({
            playerId: nU,
            name: null !== (eU = UU.name) && void 0 !== eU ? eU : void 0
          })
        }
        return jU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var jU, eU;
        return null !== (jU = null === (eU = this.members.get(UU)) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : void 0
      }
      getSettings(UU) {
        var jU;
        return null === (jU = this.members.get(UU)) || void 0 === jU ? void 0 : jU.settings
      }
      getSetting(UU, jU) {
        var eU;
        return null === (eU = this.members.get(UU)) || void 0 === eU ? void 0 : eU.settings[jU]
      }
      clear() {
        this.members.clear()
      }
    };
    let wU = {};

    function qU(UU) {
      return wU[UU]
    }
    const uU = new FU.e;

    function AU(UU) {
      return uU.add(UU)
    }

    function lU(UU) {
      uU.callEach(UU, "a roster listener")
    }(0, KU.k)(OU.V, (UU => {
      const jU = (0, pU.f)(OU.V, UU);
      if (void 0 === jU) return;
      const eU = jU.bO.some((UU => {
          let {
            MO: jU,
            xO: eU
          } = UU;
          return null !== eU && TU.has(jU) && TU.getName(jU) !== eU
        })),
        {
          added: FU,
          removed: KU,
          settingChanges: wU
        } = TU.apply(jU),
        qU = new Set;
      for (const nU of wU)
        for (const UU in nU.settings) qU.add(UU);
      const uU = eU || FU.length > 0 || KU.length > 0;
      (uU || qU.has("hideNameSeed")) && function() {
        const UU = new Map;
        for (const jU of TU.ids()) {
          const eU = TU.getName(jU),
            nU = TU.getSetting(jU, "hideNameSeed");
          void 0 !== eU && void 0 !== nU && null !== nU && UU.set(eU, nU)
        }
        nU.e.replaceAll(UU)
      }(), lU({
        kind: "roster",
        members: uU,
        settings: qU
      })
    })), (0, KU.k)(OU.I, (UU => {
      const jU = (0, pU.f)(OU.I, UU);
      if (void 0 !== jU) {
        for (const {
            Bj: UU,
            Zj: eU,
            rj: nU
          }
          of jU) wU[UU] = {
          ...wU[UU],
          [eU]: nU
        };
        lU({
          kind: "cosmetics",
          updates: jU
        })
      }
    })), (0, KU.f)((() => {
      TU.clear(), wU = {}, nU.e.clear(), lU({
        kind: "reset",
        resume: !1
      })
    })), (0, KU.h)((() => {
      TU.clear(), lU({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44483: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => XU,
      e: () => aU,
      h: () => ZU,
      l: () => rU
    });
    var nU = eU(1609),
      FU = eU(773),
      OU = eU(113),
      pU = eU(7970),
      KU = eU(44134),
      TU = eU(44149),
      wU = eU(41950),
      qU = eU(44473),
      uU = eU(44465),
      AU = eU(44155),
      lU = eU(44174);

    function JU(UU) {
      let {
        deadEId: jU,
        killerEId: eU,
        killerLifeformType: nU,
        withItem: FU,
        killstreak: OU
      } = UU;
      return {
        killer: HU({
          eId: eU,
          lifeformType: nU
        }),
        victim: HU({
          eId: jU
        }),
        withItem: FU,
        killstreak: OU
      }
    }

    function WU(UU) {
      let {
        killer: jU,
        victim: eU,
        withItem: nU
      } = UU;
      return {
        killer: HU(jU),
        victim: HU(eU),
        withItem: nU,
        killstreak: 0
      }
    }

    function aU(UU) {
      SU && NU((() => "killed" === UU.kind ? JU(UU.body) : WU(UU.body)))
    }
    const zU = "#2727f1",
      fU = "#912c2c";

    function tU(UU, jU) {
      var eU;
      return uU.f.has(UU) ? null === (eU = uU.f.getSettings(UU)) || void 0 === eU ? void 0 : eU[jU] : (0, qU.b)(UU, jU)
    }

    function HU(UU) {
      var jU, eU, pU, KU, qU;
      let {
        eId: AU,
        name: lU,
        colour: JU,
        lifeformType: WU
      } = UU;
      if (void 0 === AU || null === AU || "" === AU) {
        const UU = lU || null;
        return {
          id: null,
          shownName: UU,
          lifeformType: null === UU && null !== WU && void 0 !== WU ? WU : null,
          colour: JU || null,
          local: !1,
          realName: null
        }
      }
      const aU = String(AU),
        HU = null === (jU = (0, wU.i)()) || void 0 === jU ? void 0 : jU.api,
        DU = void 0 !== HU && String(HU.localId) === aU,
        RU = null !== (eU = uU.f.getName(aU)) && void 0 !== eU ? eU : null,
        LU = null !== (pU = tU(aU, "hideNameSeed")) && void 0 !== pU ? pU : null;
      let SU = null === RU ? null : (0, nU.d)(RU, !OU.featureFlags.canSeeRealPlayerNames, LU) || null,
        cU = null;
      if (null === SU && void 0 !== HU) {
        const UU = HU.getEntityType(aU);
        "Player" !== UU && (SU = (0, TU.f)(HU, +aU) || null), cU = FU.i.includes(UU) ? UU : null
      }
      return {
        id: aU,
        shownName: SU,
        lifeformType: null === SU && null !== (KU = null !== (qU = cU) && void 0 !== qU ? qU : WU) && void 0 !== KU ? KU : null,
        colour: JU || tU(aU, "killfeedColour") || (DU ? zU : fU),
        local: DU,
        realName: RU
      }
    }
    const DU = 32;
    let RU = [],
      LU = null,
      SU = !1,
      cU = !1;

    function NU(UU) {
      null === LU ? (RU.length === DU && RU.shift(), RU.push(UU)) : LU(UU())
    }

    function XU() {
      cU || (cU = !0, (0, lU.k)(pU.oc.PlayerKilled, (UU => {
        const jU = (0, AU.g)(UU);
        (0, AU.c)(jU) && NU((() => JU(jU)))
      })), (0, lU.k)(pU.oc.CustomKillfeed, (UU => {
        const jU = (0, AU.g)(UU);
        (0, AU.c)(jU) && (0, AU.c)(jU.killer) && (0, AU.c)(jU.victim) && NU((() => WU(jU)))
      })), (0, lU.f)((() => {
        RU = []
      })))
    }
    const oU = Object.freeze([0, 0, 0]),
      EU = [0, 0, 0],
      BU = [0, 0, 0],
      ZU = {
        kill: {
          watch(UU) {
            if (SU = !0, 0 === RU.length) return LU = UU, () => {
              SU = !1, LU = null
            };
            const jU = setTimeout((() => {
              const jU = RU;
              RU = [], LU = UU;
              for (const nU of jU) try {
                UU(nU())
              } catch (eU) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", eU)
              }
            }), 0);
            return () => {
              clearTimeout(jU), SU = !1, LU = null
            }
          }
        }
      },
      rU = {
        localPos() {
          const UU = (0, wU.i)();
          if (null === UU) return oU;
          const jU = UU.api.apiView;
          for (let eU = 0; eU < 3; eU++) EU[eU] = KU.u.localPos(jU, 0, eU);
          return EU
        },
        targetedBlockPos() {
          const UU = (0, wU.i)();
          if (null === UU || KU.u.targetBlockId(UU.api.apiView, 0) === KU.fd) return null;
          for (let jU = 0; jU < 3; jU++) BU[jU] = KU.u.targetBlock(UU.api.apiView, 0, jU);
          return BU
        }
      }
  },
  41587: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      g: () => FU,
      i: () => OU
    });
    const nU = 1024,
      FU = 1024 * nU;

    function OU(UU) {
      return (UU / FU).toFixed(1)
    }
  },
  44476: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      d: () => FU,
      h: () => pU
    });
    var nU = eU(44302);
    const FU = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let OU = 0;

    function pU() {
      OU++
    }
    class KU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => OU;
        this.menus = UU, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = UU()
      }
      blurred(UU) {
        this.blurAtMs = UU
      }
      focused(UU) {
        this.focusAtMs = UU
      }
      lockChanged(UU, jU, eU) {
        this.lockLostAtMs = !UU && jU ? eU : -1, UU && (this.menusSeen = this.menus())
      }
      shown(UU) {
        this.lastShowMs = UU, this.menusSeen = this.menus()
      }
      causeAt(UU) {
        const jU = jU => jU >= 0 && jU >= this.lastShowMs && UU - jU <= 3e3 ? UU - jU : NaN,
          eU = this.focusAtMs > this.blurAtMs && this.focusAtMs <= UU ? NaN : jU(this.blurAtMs),
          nU = jU(this.lockLostAtMs);
        let FU = "none";
        return Number.isNaN(nU) || this.menus() === this.menusSeen ? !Number.isNaN(nU) && (Number.isNaN(eU) || this.lockLostAtMs <= this.blurAtMs) ? FU = "lock_loss_first" : Number.isNaN(eU) || (FU = "blur") : FU = "lock_loss_menu", {
          reason: FU,
          blurToHideMs: eU,
          lockLossToHideMs: nU
        }
      }
      listen() {
        const UU = UU => {
            this.blurred(UU.timeStamp)
          },
          jU = UU => {
            this.focused(UU.timeStamp)
          };
        window.addEventListener("blur", UU), window.addEventListener("focus", jU);
        const eU = (0, nU.x)(((UU, jU) => {
          this.lockChanged(UU, (0, nU.j)(), jU)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", UU), window.removeEventListener("focus", jU), eU()
        }
      }
      stop() {
        var UU;
        null === (UU = this.unlisten) || void 0 === UU || UU.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);