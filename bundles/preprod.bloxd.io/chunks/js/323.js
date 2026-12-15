export const id = 323;
export const ids = [323];
export const modules = {
  44211: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      g: () => xD
    });
    var kD = FD(2724);
    let sD = !1;

    function UD() {
      sD = !0
    }

    function xD() {
      sD && (sD = !1, (0, kD.d)())
    }
  },
  41869: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      e: () => xD,
      i: () => dD
    });
    let kD = !1;
    const sD = [];

    function UD() {
      return kD
    }

    function xD(DD) {
      if (kD === DD) return !1;
      kD = DD;
      for (const JD of sD) JD();
      return !0
    }

    function dD(DD) {
      sD.push(DD)
    }
  },
  44195: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => UD,
      i: () => dD
    });
    var kD = FD(43822),
      sD = FD(41551);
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

    function UD(DD) {
      if (DD.queries.drawCensus() < kD.Ib.BYTES) return null;
      const JD = DD.memoryData(DD.scratch(), kD.Ib.BYTES, 4, "the draw census");
      return null === JD ? null : {
        terrainOpaque: kD.Ib.terrainOpaque(JD, 0),
        terrainTransparent: kD.Ib.terrainTransparent(JD, 0),
        terrainPack: kD.Ib.terrainPack(JD, 0),
        earthSky: kD.Ib.earthSky(JD, 0),
        skyMeshes: kD.Ib.skyMeshes(JD, 0),
        regular: kD.Ib.regular(JD, 0),
        thin: kD.Ib.thin(JD, 0),
        line: kD.Ib.line(JD, 0),
        text: kD.Ib.text(JD, 0),
        particles: kD.Ib.particles(JD, 0),
        terrainParts: kD.Ib.terrainParts(JD, 0),
        terrainCompiling: kD.Ib.terrainCompiling(JD, 0),
        ringCopiesMax: kD.Ib.ringCopiesMax(JD, 0),
        ringBusyWrites: kD.Ib.ringBusyWrites(JD, 0),
        glCalls: kD.Ib.glCalls(JD, 0),
        glDraws: kD.Ib.glDraws(JD, 0),
        glBufferBinds: kD.Ib.glBufferBinds(JD, 0),
        glRangeBinds: kD.Ib.glRangeBinds(JD, 0),
        glAttributes: kD.Ib.glAttributes(JD, 0),
        glUniforms: kD.Ib.glUniforms(JD, 0),
        glBufferWrites: kD.Ib.glBufferWrites(JD, 0),
        glBufferBytes: kD.Ib.glBufferBytes(JD, 0),
        glTextureUploads: kD.Ib.glTextureUploads(JD, 0),
        glTextureBytes: kD.Ib.glTextureBytes(JD, 0),
        glPrograms: kD.Ib.glPrograms(JD, 0),
        glTextureBinds: kD.Ib.glTextureBinds(JD, 0)
      }
    }

    function xD(DD) {
      const {
        terrainOpaque: JD,
        terrainTransparent: FD,
        earthSky: kD,
        skyMeshes: sD,
        regular: UD,
        thin: xD,
        line: dD,
        text: uD,
        particles: pD
      } = DD;
      return JD + FD + kD + sD + UD + xD + dD + uD + pD
    }

    function dD() {
      const DD = (0, sD.h)();
      return !0 === (null === DD || void 0 === DD ? void 0 : DD.isCoreRunning) ? function(DD) {
        const JD = UD(DD);
        if (null === JD) return [];
        const {
          terrainOpaque: FD,
          terrainTransparent: kD,
          terrainPack: sD,
          earthSky: dD,
          skyMeshes: uD,
          regular: pD,
          thin: zD,
          line: jD,
          text: tD,
          particles: eD
        } = JD;
        return [{
          label: "Drawn",
          value: `${xD(JD)}`
        }, {
          label: "Terrain",
          value: `${FD} opaque / ${kD} transparent (${sD} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${pD} / ${zD}`
        }, {
          label: "Text / Lines",
          value: `${tD} / ${jD}`
        }, {
          label: "Sky / Particles",
          value: `${dD+uD} / ${eD}`
        }]
      }(DD.api) : []
    }
  },
  44161: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => hD,
      f: () => eD,
      g: () => yD
    });
    var kD = FD(2727),
      sD = FD(11944),
      UD = FD(1573),
      xD = FD(41551),
      dD = FD(43852),
      uD = FD(43855),
      pD = FD(43873);
    const zD = new UD.c;
    let jD = !1;

    function tD(DD) {
      const JD = (0, xD.h)();
      return null !== JD && +DD === JD.api.localId
    }

    function eD() {
      jD || (jD = !0, (0, pD.l)(dD.k, (DD => {
        var JD, FD;
        const kD = (0, uD.d)(dD.k, DD);
        if (!(0, uD.b)(kD)) return;
        const UD = kD;
        (0, sD.e)(UD.kk, tD) && yD(UD.sk, {
          icon: UD.xk,
          level: UD.uk,
          displayName: null !== (JD = UD.Uk) && void 0 !== JD ? JD : null,
          durationMs: null !== (FD = UD.dk) && void 0 !== FD ? FD : null
        })
      })), (0, pD.l)(dD.R, (DD => {
        const JD = (0, uD.d)(dD.R, DD);
        if (!(0, uD.b)(JD)) return;
        const FD = JD;
        (0, sD.e)(FD.kk, tD) && kD.e.remove(FD.sk)
      })), (0, pD.f)((() => {
        kD.e.clear()
      })), (0, sD.n)((() => {
        kD.e.clear()
      })))
    }

    function yD(DD, JD) {
      kD.e.update(DD, JD), zD.forEach((JD => {
        JD(DD)
      }))
    }
    const hD = {
      localEffectUpdated: {
        watch: DD => zD.add(DD)
      }
    }
  },
  44175: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => zD
    });
    var kD = FD(7546),
      sD = FD(7543),
      UD = FD(43861),
      xD = FD(43873);
    const dD = new Set(kD.U),
      uD = kD.U.map((DD => (new TextEncoder).encode(DD))),
      pD = new Map;

    function zD(DD, JD) {
      var FD;
      return null === (FD = pD.get(DD)) || void 0 === FD ? void 0 : FD[JD]
    }(0, xD.l)(kD.tc.NewOtherEntitySettings, (DD => {
      DD.payloadKind === sD.xc.Msgpack && uD.some((JD => function(DD, JD) {
        const FD = JD[0];
        for (let kD = DD.indexOf(FD); - 1 !== kD && kD + JD.length <= DD.length; kD = DD.indexOf(FD, kD + 1)) {
          let FD = 1;
          for (; FD < JD.length && DD[kD + FD] === JD[FD];) FD++;
          if (FD === JD.length) return !0
        }
        return !1
      }(DD.payload, JD))) && function(DD) {
        if (null === DD || "object" !== typeof DD || null === DD.settings || "object" !== typeof DD.settings) return;
        const JD = String(DD.eId),
          FD = DD.settings;
        let kD = pD.get(JD);
        for (const sD in FD) {
          if (!dD.has(sD)) continue;
          const DD = FD[sD];
          null === DD || void 0 === DD ? kD && delete kD[sD] : (kD ??= {}, kD[sD] = DD)
        }
        kD && pD.set(JD, kD)
      }((0, UD.e)(DD.payload))
    })), (0, xD.f)((() => {
      pD.clear()
    }))
  },
  44158: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      h: () => uD,
      l: () => zD
    });
    var kD = FD(2719),
      sD = FD(1573),
      UD = FD(43852),
      xD = FD(43855),
      dD = FD(43873);
    const uD = new class {
      constructor() {
        this.members = new Map
      }
      apply(DD) {
        const JD = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kD of DD.kF) {
          let DD = this.members.get(kD.sF);
          if (DD || (DD = {
              name: null,
              settings: {}
            }, this.members.set(kD.sF, DD), JD.added.push(kD.sF)), null !== kD.UF && (DD.name = kD.UF), null !== kD.xF || kD.dF.length > 0) {
            const FD = null === kD.xF ? {} : JSON.parse(kD.xF);
            Object.assign(DD.settings, FD);
            for (const JD of kD.dF) delete DD.settings[JD], FD[JD] = void 0;
            JD.settingChanges.push({
              playerId: kD.sF,
              settings: FD
            })
          }
        }
        for (const kD of DD.uF) {
          const DD = this.members.get(kD);
          var FD;
          if (DD) this.members.delete(kD), JD.removed.push({
            playerId: kD,
            name: null !== (FD = DD.name) && void 0 !== FD ? FD : void 0
          })
        }
        return JD
      }
      has(DD) {
        return this.members.has(DD)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(DD) {
        var JD, FD;
        return null !== (JD = null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : void 0
      }
      getSettings(DD) {
        var JD;
        return null === (JD = this.members.get(DD)) || void 0 === JD ? void 0 : JD.settings
      }
      getSetting(DD, JD) {
        var FD;
        return null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.settings[JD]
      }
      clear() {
        this.members.clear()
      }
    };
    let pD = {};

    function zD(DD) {
      return pD[DD]
    }
    const jD = new sD.c;

    function tD(DD) {
      return jD.add(DD)
    }

    function eD(DD) {
      jD.callEach(DD, "a roster listener")
    }(0, dD.l)(UD.bb, (DD => {
      const JD = (0, xD.d)(UD.bb, DD);
      if (void 0 === JD) return;
      const FD = JD.kF.some((DD => {
          let {
            sF: JD,
            UF: FD
          } = DD;
          return null !== FD && uD.has(JD) && uD.getName(JD) !== FD
        })),
        {
          added: sD,
          removed: dD,
          settingChanges: pD
        } = uD.apply(JD),
        zD = new Set;
      for (const kD of pD)
        for (const DD in kD.settings) zD.add(DD);
      const jD = FD || sD.length > 0 || dD.length > 0;
      (jD || zD.has("hideNameSeed")) && function() {
        const DD = new Map;
        for (const JD of uD.ids()) {
          const FD = uD.getName(JD),
            kD = uD.getSetting(JD, "hideNameSeed");
          void 0 !== FD && void 0 !== kD && null !== kD && DD.set(FD, kD)
        }
        kD.b.replaceAll(DD)
      }(), eD({
        kind: "roster",
        members: jD,
        settings: zD
      })
    })), (0, dD.l)(UD.Q, (DD => {
      const JD = (0, xD.d)(UD.Q, DD);
      if (void 0 !== JD) {
        for (const {
            GD: DD,
            BD: FD,
            LD: kD
          }
          of JD) pD[DD] = {
          ...pD[DD],
          [FD]: kD
        };
        eD({
          kind: "cosmetics",
          updates: JD
        })
      }
    })), (0, dD.f)((() => {
      uD.clear(), pD = {}, kD.b.clear(), eD({
        kind: "reset",
        resume: !1
      })
    })), (0, dD.i)((() => {
      uD.clear(), eD({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44184: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => ZD,
      f: () => rD,
      h: () => iD,
      i: () => mD
    });
    var kD = FD(1517),
      sD = FD(715),
      UD = FD(105),
      xD = FD(7546),
      dD = FD(43822),
      uD = FD(43848),
      pD = FD(41551),
      zD = FD(44175),
      jD = FD(44158),
      tD = FD(43855),
      eD = FD(43873);

    function yD(DD) {
      let {
        deadEId: JD,
        killerEId: FD,
        killerLifeformType: kD,
        withItem: sD,
        killstreak: UD
      } = DD;
      return {
        killer: SD({
          eId: FD,
          lifeformType: kD
        }),
        victim: SD({
          eId: JD
        }),
        withItem: sD,
        killstreak: UD
      }
    }

    function hD(DD) {
      let {
        killer: JD,
        victim: FD,
        withItem: kD
      } = DD;
      return {
        killer: SD(JD),
        victim: SD(FD),
        withItem: kD,
        killstreak: 0
      }
    }

    function rD(DD) {
      ID && CD((() => "killed" === DD.kind ? yD(DD.body) : hD(DD.body)))
    }
    const GD = "#2727f1",
      BD = "#912c2c";

    function LD(DD, JD) {
      var FD;
      return jD.h.has(DD) ? null === (FD = jD.h.getSettings(DD)) || void 0 === FD ? void 0 : FD[JD] : (0, zD.c)(DD, JD)
    }

    function SD(DD) {
      var JD, FD, xD, dD, zD;
      let {
        eId: tD,
        name: eD,
        colour: yD,
        lifeformType: hD
      } = DD;
      if (void 0 === tD || null === tD || "" === tD) {
        const DD = eD || null;
        return {
          id: null,
          shownName: DD,
          lifeformType: null === DD && null !== hD && void 0 !== hD ? hD : null,
          colour: yD || null,
          local: !1,
          realName: null
        }
      }
      const rD = String(tD),
        SD = null === (JD = (0, pD.h)()) || void 0 === JD ? void 0 : JD.api,
        fD = void 0 !== SD && String(SD.localId) === rD,
        nD = null !== (FD = jD.h.getName(rD)) && void 0 !== FD ? FD : null,
        qD = null !== (xD = LD(rD, "hideNameSeed")) && void 0 !== xD ? xD : null;
      let ID = null === nD ? null : (0, kD.d)(nD, !UD.featureFlags.canSeeRealPlayerNames, qD) || null,
        cD = null;
      if (null === ID && void 0 !== SD) {
        const DD = SD.getEntityType(rD);
        "Player" !== DD && (ID = (0, uD.e)(SD, +rD) || null), cD = sD.f.includes(DD) ? DD : null
      }
      return {
        id: rD,
        shownName: ID,
        lifeformType: null === ID && null !== (dD = null !== (zD = cD) && void 0 !== zD ? zD : hD) && void 0 !== dD ? dD : null,
        colour: yD || LD(rD, "killfeedColour") || (fD ? GD : BD),
        local: fD,
        realName: nD
      }
    }
    const fD = 32;
    let nD = [],
      qD = null,
      ID = !1,
      cD = !1;

    function CD(DD) {
      null === qD ? (nD.length === fD && nD.shift(), nD.push(DD)) : qD(DD())
    }

    function ZD() {
      cD || (cD = !0, (0, eD.l)(xD.tc.PlayerKilled, (DD => {
        const JD = (0, tD.e)(DD);
        (0, tD.b)(JD) && CD((() => yD(JD)))
      })), (0, eD.l)(xD.tc.CustomKillfeed, (DD => {
        const JD = (0, tD.e)(DD);
        (0, tD.b)(JD) && (0, tD.b)(JD.killer) && (0, tD.b)(JD.victim) && CD((() => hD(JD)))
      })), (0, eD.f)((() => {
        nD = []
      })))
    }
    const VD = Object.freeze([0, 0, 0]),
      bD = [0, 0, 0],
      TD = [0, 0, 0],
      iD = {
        kill: {
          watch(DD) {
            if (ID = !0, 0 === nD.length) return qD = DD, () => {
              ID = !1, qD = null
            };
            const JD = setTimeout((() => {
              const JD = nD;
              nD = [], qD = DD;
              for (const kD of JD) try {
                DD(kD())
              } catch (FD) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", FD)
              }
            }), 0);
            return () => {
              clearTimeout(JD), ID = !1, qD = null
            }
          }
        }
      },
      mD = {
        localPos() {
          const DD = (0, pD.h)();
          if (null === DD) return VD;
          const JD = DD.api.apiView;
          for (let FD = 0; FD < 3; FD++) bD[FD] = dD.y.localPos(JD, 0, FD);
          return bD
        },
        targetedBlockPos() {
          const DD = (0, pD.h)();
          if (null === DD || dD.y.targetBlockId(DD.api.apiView, 0) === dD.sd) return null;
          for (let JD = 0; JD < 3; JD++) TD[JD] = dD.y.targetBlock(DD.api.apiView, 0, JD);
          return TD
        }
      }
  },
  44180: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      i: () => sD,
      k: () => xD
    });
    var kD = FD(43995);
    const sD = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let UD = 0;

    function xD() {
      UD++
    }
    class dD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => UD;
        this.menus = DD, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = DD()
      }
      blurred(DD) {
        this.blurAtMs = DD
      }
      focused(DD) {
        this.focusAtMs = DD
      }
      lockChanged(DD, JD, FD) {
        this.lockLostAtMs = !DD && JD ? FD : -1, DD && (this.menusSeen = this.menus())
      }
      shown(DD) {
        this.lastShowMs = DD, this.menusSeen = this.menus()
      }
      causeAt(DD) {
        const JD = JD => JD >= 0 && JD >= this.lastShowMs && DD - JD <= 3e3 ? DD - JD : NaN,
          FD = this.focusAtMs > this.blurAtMs && this.focusAtMs <= DD ? NaN : JD(this.blurAtMs),
          kD = JD(this.lockLostAtMs);
        let sD = "none";
        return Number.isNaN(kD) || this.menus() === this.menusSeen ? !Number.isNaN(kD) && (Number.isNaN(FD) || this.lockLostAtMs <= this.blurAtMs) ? sD = "lock_loss_first" : Number.isNaN(FD) || (sD = "blur") : sD = "lock_loss_menu", {
          reason: sD,
          blurToHideMs: FD,
          lockLossToHideMs: kD
        }
      }
      listen() {
        const DD = DD => {
            this.blurred(DD.timeStamp)
          },
          JD = DD => {
            this.focused(DD.timeStamp)
          };
        window.addEventListener("blur", DD), window.addEventListener("focus", JD);
        const FD = (0, kD.D)(((DD, JD) => {
          this.lockChanged(DD, (0, kD.l)(), JD)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", DD), window.removeEventListener("focus", JD), FD()
        }
      }
      stop() {
        var DD;
        null === (DD = this.unlisten) || void 0 === DD || DD.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);