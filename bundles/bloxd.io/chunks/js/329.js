export const id = 329;
export const ids = [329];
export const modules = {
  44585: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => EI
    });
    var pI = iI(2692);
    let rI = !1;

    function mI() {
      rI = !0
    }

    function EI() {
      rI && (rI = !1, (0, pI.e)())
    }
  },
  42223: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => EI,
      m: () => gI
    });
    let pI = !1;
    const rI = [];

    function mI() {
      return pI
    }

    function EI(II) {
      if (pI === II) return !1;
      pI = II;
      for (const JI of rI) JI();
      return !0
    }

    function gI(II) {
      rI.push(II)
    }
  },
  44568: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => mI,
      h: () => gI
    });
    var pI = iI(44180),
      rI = iI(41948);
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

    function mI(II) {
      if (II.queries.drawCensus() < pI.vb.BYTES) return null;
      const JI = II.memoryData(II.scratch(), pI.vb.BYTES, 4, "the draw census");
      return null === JI ? null : {
        terrainOpaque: pI.vb.terrainOpaque(JI, 0),
        terrainTransparent: pI.vb.terrainTransparent(JI, 0),
        terrainPack: pI.vb.terrainPack(JI, 0),
        earthSky: pI.vb.earthSky(JI, 0),
        skyMeshes: pI.vb.skyMeshes(JI, 0),
        regular: pI.vb.regular(JI, 0),
        thin: pI.vb.thin(JI, 0),
        line: pI.vb.line(JI, 0),
        text: pI.vb.text(JI, 0),
        particles: pI.vb.particles(JI, 0),
        terrainParts: pI.vb.terrainParts(JI, 0),
        terrainCompiling: pI.vb.terrainCompiling(JI, 0),
        ringCopiesMax: pI.vb.ringCopiesMax(JI, 0),
        ringBusyWrites: pI.vb.ringBusyWrites(JI, 0),
        glCalls: pI.vb.glCalls(JI, 0),
        glDraws: pI.vb.glDraws(JI, 0),
        glBufferBinds: pI.vb.glBufferBinds(JI, 0),
        glRangeBinds: pI.vb.glRangeBinds(JI, 0),
        glAttributes: pI.vb.glAttributes(JI, 0),
        glUniforms: pI.vb.glUniforms(JI, 0),
        glBufferWrites: pI.vb.glBufferWrites(JI, 0),
        glBufferBytes: pI.vb.glBufferBytes(JI, 0),
        glTextureUploads: pI.vb.glTextureUploads(JI, 0),
        glTextureBytes: pI.vb.glTextureBytes(JI, 0),
        glPrograms: pI.vb.glPrograms(JI, 0),
        glTextureBinds: pI.vb.glTextureBinds(JI, 0)
      }
    }

    function EI(II) {
      const {
        terrainOpaque: JI,
        terrainTransparent: iI,
        earthSky: pI,
        skyMeshes: rI,
        regular: mI,
        thin: EI,
        line: gI,
        text: wI,
        particles: MI
      } = II;
      return JI + iI + pI + rI + mI + EI + gI + wI + MI
    }

    function gI() {
      const II = (0, rI.i)();
      return !0 === (null === II || void 0 === II ? void 0 : II.isCoreRunning) ? function(II) {
        const JI = mI(II);
        if (null === JI) return [];
        const {
          terrainOpaque: iI,
          terrainTransparent: pI,
          terrainPack: rI,
          earthSky: gI,
          skyMeshes: wI,
          regular: MI,
          thin: uI,
          line: xI,
          text: kI,
          particles: eI
        } = JI;
        return [{
          label: "Drawn",
          value: `${EI(JI)}`
        }, {
          label: "Terrain",
          value: `${iI} opaque / ${pI} transparent (${rI} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${MI} / ${uI}`
        }, {
          label: "Text / Lines",
          value: `${kI} / ${xI}`
        }, {
          label: "Sky / Particles",
          value: `${gI+wI} / ${eI}`
        }]
      }(II.api) : []
    }
  },
  44538: (II, JI, iI) => {
    iI.d(JI, {
      d: () => DI,
      e: () => eI,
      h: () => PI
    });
    var pI = iI(2700),
      rI = iI(12286),
      mI = iI(1683),
      EI = iI(41948),
      gI = iI(44199),
      wI = iI(44207),
      MI = iI(44227);
    const uI = new mI.b;
    let xI = !1;

    function kI(II) {
      const JI = (0, EI.i)();
      return null !== JI && +II === JI.api.localId
    }

    function eI() {
      xI || (xI = !0, (0, MI.g)(gI.n, (II => {
        var JI, iI;
        const pI = (0, wI.f)(gI.n, II);
        if (!(0, wI.b)(pI)) return;
        const mI = pI;
        (0, rI.d)(mI.Gi, kI) && PI(mI.ji, {
          icon: mI.Nm,
          level: mI.Vm,
          displayName: null !== (JI = mI.oi) && void 0 !== JI ? JI : null,
          durationMs: null !== (iI = mI.Am) && void 0 !== iI ? iI : null
        })
      })), (0, MI.g)(gI.R, (II => {
        const JI = (0, wI.f)(gI.R, II);
        if (!(0, wI.b)(JI)) return;
        const iI = JI;
        (0, rI.d)(iI.Gi, kI) && pI.c.remove(iI.ji)
      })), (0, MI.c)((() => {
        pI.c.clear()
      })), (0, rI.k)((() => {
        pI.c.clear()
      })))
    }

    function PI(II, JI) {
      pI.c.update(II, JI), uI.forEach((JI => {
        JI(II)
      }))
    }
    const DI = {
      localEffectUpdated: {
        watch: II => uI.add(II)
      }
    }
  },
  44545: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI
    });
    var pI = iI(7864),
      rI = iI(7856),
      mI = iI(44212),
      EI = iI(44227);
    const gI = new Set(pI.M),
      wI = pI.M.map((II => (new TextEncoder).encode(II))),
      MI = new Map;

    function uI(II, JI) {
      var iI;
      return null === (iI = MI.get(II)) || void 0 === iI ? void 0 : iI[JI]
    }(0, EI.g)(pI.lc.NewOtherEntitySettings, (II => {
      II.payloadKind === rI.qc.Msgpack && wI.some((JI => function(II, JI) {
        const iI = JI[0];
        for (let pI = II.indexOf(iI); - 1 !== pI && pI + JI.length <= II.length; pI = II.indexOf(iI, pI + 1)) {
          let iI = 1;
          for (; iI < JI.length && II[pI + iI] === JI[iI];) iI++;
          if (iI === JI.length) return !0
        }
        return !1
      }(II.payload, JI))) && function(II) {
        if (null === II || "object" !== typeof II || null === II.settings || "object" !== typeof II.settings) return;
        const JI = String(II.eId),
          iI = II.settings;
        let pI = MI.get(JI);
        for (const rI in iI) {
          if (!gI.has(rI)) continue;
          const II = iI[rI];
          null === II || void 0 === II ? pI && delete pI[rI] : (pI ??= {}, pI[rI] = II)
        }
        pI && MI.set(JI, pI)
      }((0, mI.c)(II.payload))
    })), (0, EI.c)((() => {
      MI.clear()
    }))
  },
  44530: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      e: () => wI,
      i: () => uI
    });
    var pI = iI(2687),
      rI = iI(1683),
      mI = iI(44199),
      EI = iI(44207),
      gI = iI(44227);
    const wI = new class {
      constructor() {
        this.members = new Map
      }
      apply(II) {
        const JI = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const pI of II.xJ) {
          let II = this.members.get(pI.kJ);
          if (II || (II = {
              name: null,
              settings: {}
            }, this.members.set(pI.kJ, II), JI.added.push(pI.kJ)), null !== pI.eJ && (II.name = pI.eJ), null !== pI.PJ || pI.DJ.length > 0) {
            const iI = null === pI.PJ ? {} : JSON.parse(pI.PJ);
            Object.assign(II.settings, iI);
            for (const JI of pI.DJ) delete II.settings[JI], iI[JI] = void 0;
            JI.settingChanges.push({
              playerId: pI.kJ,
              settings: iI
            })
          }
        }
        for (const pI of II.LJ) {
          const II = this.members.get(pI);
          var iI;
          if (II) this.members.delete(pI), JI.removed.push({
            playerId: pI,
            name: null !== (iI = II.name) && void 0 !== iI ? iI : void 0
          })
        }
        return JI
      }
      has(II) {
        return this.members.has(II)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(II) {
        var JI, iI;
        return null !== (JI = null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : void 0
      }
      getSettings(II) {
        var JI;
        return null === (JI = this.members.get(II)) || void 0 === JI ? void 0 : JI.settings
      }
      getSetting(II, JI) {
        var iI;
        return null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.settings[JI]
      }
      clear() {
        this.members.clear()
      }
    };
    let MI = {};

    function uI(II) {
      return MI[II]
    }
    const xI = new rI.b;

    function kI(II) {
      return xI.add(II)
    }

    function eI(II) {
      xI.callEach(II, "a roster listener")
    }(0, gI.g)(mI.cb, (II => {
      const JI = (0, EI.f)(mI.cb, II);
      if (void 0 === JI) return;
      const iI = JI.xJ.some((II => {
          let {
            kJ: JI,
            eJ: iI
          } = II;
          return null !== iI && wI.has(JI) && wI.getName(JI) !== iI
        })),
        {
          added: rI,
          removed: gI,
          settingChanges: MI
        } = wI.apply(JI),
        uI = new Set;
      for (const pI of MI)
        for (const II in pI.settings) uI.add(II);
      const xI = iI || rI.length > 0 || gI.length > 0;
      (xI || uI.has("hideNameSeed")) && function() {
        const II = new Map;
        for (const JI of wI.ids()) {
          const iI = wI.getName(JI),
            pI = wI.getSetting(JI, "hideNameSeed");
          void 0 !== iI && void 0 !== pI && null !== pI && II.set(iI, pI)
        }
        pI.b.replaceAll(II)
      }(), eI({
        kind: "roster",
        members: xI,
        settings: uI
      })
    })), (0, gI.g)(mI.Q, (II => {
      const JI = (0, EI.f)(mI.Q, II);
      if (void 0 !== JI) {
        for (const {
            mI: II,
            EI: iI,
            gI: pI
          }
          of JI) MI[II] = {
          ...MI[II],
          [iI]: pI
        };
        eI({
          kind: "cosmetics",
          updates: JI
        })
      }
    })), (0, gI.c)((() => {
      wI.clear(), MI = {}, pI.b.clear(), eI({
        kind: "reset",
        resume: !1
      })
    })), (0, gI.d)((() => {
      wI.clear(), eI({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44556: (II, JI, iI) => {
    iI.d(JI, {
      e: () => FI,
      i: () => LI,
      j: () => bI,
      m: () => WI
    });
    var pI = iI(1630),
      rI = iI(773),
      mI = iI(114),
      EI = iI(7864),
      gI = iI(44180),
      wI = iI(44197),
      MI = iI(41948),
      uI = iI(44545),
      xI = iI(44530),
      kI = iI(44207),
      eI = iI(44227);

    function PI(II) {
      let {
        deadEId: JI,
        killerEId: iI,
        killerLifeformType: pI,
        withItem: rI,
        killstreak: mI
      } = II;
      return {
        killer: hI({
          eId: iI,
          lifeformType: pI
        }),
        victim: hI({
          eId: JI
        }),
        withItem: rI,
        killstreak: mI
      }
    }

    function DI(II) {
      let {
        killer: JI,
        victim: iI,
        withItem: pI
      } = II;
      return {
        killer: hI(JI),
        victim: hI(iI),
        withItem: pI,
        killstreak: 0
      }
    }

    function LI(II) {
      cI && CI((() => "killed" === II.kind ? PI(II.body) : DI(II.body)))
    }
    const XI = "#2727f1",
      HI = "#912c2c";

    function qI(II, JI) {
      var iI;
      return xI.e.has(II) ? null === (iI = xI.e.getSettings(II)) || void 0 === iI ? void 0 : iI[JI] : (0, uI.d)(II, JI)
    }

    function hI(II) {
      var JI, iI, EI, gI, uI;
      let {
        eId: kI,
        name: eI,
        colour: PI,
        lifeformType: DI
      } = II;
      if (void 0 === kI || null === kI || "" === kI) {
        const II = eI || null;
        return {
          id: null,
          shownName: II,
          lifeformType: null === II && null !== DI && void 0 !== DI ? DI : null,
          colour: PI || null,
          local: !1,
          realName: null
        }
      }
      const LI = String(kI),
        hI = null === (JI = (0, MI.i)()) || void 0 === JI ? void 0 : JI.api,
        ZI = void 0 !== hI && String(hI.localId) === LI,
        KI = null !== (iI = xI.e.getName(LI)) && void 0 !== iI ? iI : null,
        yI = null !== (EI = qI(LI, "hideNameSeed")) && void 0 !== EI ? EI : null;
      let cI = null === KI ? null : (0, pI.e)(KI, !mI.featureFlags.canSeeRealPlayerNames, yI) || null,
        nI = null;
      if (null === cI && void 0 !== hI) {
        const II = hI.getEntityType(LI);
        "Player" !== II && (cI = (0, wI.f)(hI, +LI) || null), nI = rI.g.includes(II) ? II : null
      }
      return {
        id: LI,
        shownName: cI,
        lifeformType: null === cI && null !== (gI = null !== (uI = nI) && void 0 !== uI ? uI : DI) && void 0 !== gI ? gI : null,
        colour: PI || qI(LI, "killfeedColour") || (ZI ? XI : HI),
        local: ZI,
        realName: KI
      }
    }
    const ZI = 32;
    let KI = [],
      yI = null,
      cI = !1,
      nI = !1;

    function CI(II) {
      null === yI ? (KI.length === ZI && KI.shift(), KI.push(II)) : yI(II())
    }

    function FI() {
      nI || (nI = !0, (0, eI.g)(EI.lc.PlayerKilled, (II => {
        const JI = (0, kI.g)(II);
        (0, kI.b)(JI) && CI((() => PI(JI)))
      })), (0, eI.g)(EI.lc.CustomKillfeed, (II => {
        const JI = (0, kI.g)(II);
        (0, kI.b)(JI) && (0, kI.b)(JI.killer) && (0, kI.b)(JI.victim) && CI((() => DI(JI)))
      })), (0, eI.c)((() => {
        KI = []
      })))
    }
    const NI = Object.freeze([0, 0, 0]),
      AI = [0, 0, 0],
      VI = [0, 0, 0],
      bI = {
        kill: {
          watch(II) {
            if (cI = !0, 0 === KI.length) return yI = II, () => {
              cI = !1, yI = null
            };
            const JI = setTimeout((() => {
              const JI = KI;
              KI = [], yI = II;
              for (const pI of JI) try {
                II(pI())
              } catch (iI) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", iI)
              }
            }), 0);
            return () => {
              clearTimeout(JI), cI = !1, yI = null
            }
          }
        }
      },
      WI = {
        localPos() {
          const II = (0, MI.i)();
          if (null === II) return NI;
          const JI = II.api.apiView;
          for (let iI = 0; iI < 3; iI++) AI[iI] = gI.v.localPos(JI, 0, iI);
          return AI
        },
        targetedBlockPos() {
          const II = (0, MI.i)();
          if (null === II || gI.v.targetBlockId(II.api.apiView, 0) === gI.Sc) return null;
          for (let JI = 0; JI < 3; JI++) VI[JI] = gI.v.targetBlock(II.api.apiView, 0, JI);
          return VI
        }
      }
  },
  44552: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      f: () => rI,
      j: () => EI
    });
    var pI = iI(44377);
    const rI = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let mI = 0;

    function EI() {
      mI++
    }
    class gI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => mI;
        this.menus = II, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = II()
      }
      blurred(II) {
        this.blurAtMs = II
      }
      focused(II) {
        this.focusAtMs = II
      }
      lockChanged(II, JI, iI) {
        this.lockLostAtMs = !II && JI ? iI : -1, II && (this.menusSeen = this.menus())
      }
      shown(II) {
        this.lastShowMs = II, this.menusSeen = this.menus()
      }
      causeAt(II) {
        const JI = JI => JI >= 0 && JI >= this.lastShowMs && II - JI <= 3e3 ? II - JI : NaN,
          iI = this.focusAtMs > this.blurAtMs && this.focusAtMs <= II ? NaN : JI(this.blurAtMs),
          pI = JI(this.lockLostAtMs);
        let rI = "none";
        return Number.isNaN(pI) || this.menus() === this.menusSeen ? !Number.isNaN(pI) && (Number.isNaN(iI) || this.lockLostAtMs <= this.blurAtMs) ? rI = "lock_loss_first" : Number.isNaN(iI) || (rI = "blur") : rI = "lock_loss_menu", {
          reason: rI,
          blurToHideMs: iI,
          lockLossToHideMs: pI
        }
      }
      listen() {
        const II = II => {
            this.blurred(II.timeStamp)
          },
          JI = II => {
            this.focused(II.timeStamp)
          };
        window.addEventListener("blur", II), window.addEventListener("focus", JI);
        const iI = (0, pI.D)(((II, JI) => {
          this.lockChanged(II, (0, pI.j)(), JI)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", II), window.removeEventListener("focus", JI), iI()
        }
      }
      stop() {
        var II;
        null === (II = this.unlisten) || void 0 === II || II.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);