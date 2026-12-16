export const id = 329;
export const ids = [329];
export const modules = {
  44078: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw
    });
    var Fw = Uw(2640);
    let Dw = !1;

    function uw() {
      Dw = !0
    }

    function jw() {
      Dw && (Dw = !1, (0, Fw.c)())
    }
  },
  41767: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw,
      g: () => pw
    });
    let Fw = !1;
    const Dw = [];

    function uw() {
      return Fw
    }

    function jw(ww) {
      if (Fw === ww) return !1;
      Fw = ww;
      for (const Pw of Dw) Pw();
      return !0
    }

    function pw(ww) {
      Dw.push(ww)
    }
  },
  44067: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => uw,
      j: () => pw
    });
    var Fw = Uw(43663),
      Dw = Uw(41463);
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

    function uw(ww) {
      if (ww.queries.drawCensus() < Fw.Ab.BYTES) return null;
      const Pw = ww.memoryData(ww.scratch(), Fw.Ab.BYTES, 4, "the draw census");
      return null === Pw ? null : {
        terrainOpaque: Fw.Ab.terrainOpaque(Pw, 0),
        terrainTransparent: Fw.Ab.terrainTransparent(Pw, 0),
        terrainPack: Fw.Ab.terrainPack(Pw, 0),
        earthSky: Fw.Ab.earthSky(Pw, 0),
        skyMeshes: Fw.Ab.skyMeshes(Pw, 0),
        regular: Fw.Ab.regular(Pw, 0),
        thin: Fw.Ab.thin(Pw, 0),
        line: Fw.Ab.line(Pw, 0),
        text: Fw.Ab.text(Pw, 0),
        particles: Fw.Ab.particles(Pw, 0),
        terrainParts: Fw.Ab.terrainParts(Pw, 0),
        terrainCompiling: Fw.Ab.terrainCompiling(Pw, 0),
        ringCopiesMax: Fw.Ab.ringCopiesMax(Pw, 0),
        ringBusyWrites: Fw.Ab.ringBusyWrites(Pw, 0),
        glCalls: Fw.Ab.glCalls(Pw, 0),
        glDraws: Fw.Ab.glDraws(Pw, 0),
        glBufferBinds: Fw.Ab.glBufferBinds(Pw, 0),
        glRangeBinds: Fw.Ab.glRangeBinds(Pw, 0),
        glAttributes: Fw.Ab.glAttributes(Pw, 0),
        glUniforms: Fw.Ab.glUniforms(Pw, 0),
        glBufferWrites: Fw.Ab.glBufferWrites(Pw, 0),
        glBufferBytes: Fw.Ab.glBufferBytes(Pw, 0),
        glTextureUploads: Fw.Ab.glTextureUploads(Pw, 0),
        glTextureBytes: Fw.Ab.glTextureBytes(Pw, 0),
        glPrograms: Fw.Ab.glPrograms(Pw, 0),
        glTextureBinds: Fw.Ab.glTextureBinds(Pw, 0)
      }
    }

    function jw(ww) {
      const {
        terrainOpaque: Pw,
        terrainTransparent: Uw,
        earthSky: Fw,
        skyMeshes: Dw,
        regular: uw,
        thin: jw,
        line: pw,
        text: ow,
        particles: Lw
      } = ww;
      return Pw + Uw + Fw + Dw + uw + jw + pw + ow + Lw
    }

    function pw() {
      const ww = (0, Dw.k)();
      return !0 === (null === ww || void 0 === ww ? void 0 : ww.isCoreRunning) ? function(ww) {
        const Pw = uw(ww);
        if (null === Pw) return [];
        const {
          terrainOpaque: Uw,
          terrainTransparent: Fw,
          terrainPack: Dw,
          earthSky: pw,
          skyMeshes: ow,
          regular: Lw,
          thin: Kw,
          line: tw,
          text: ew,
          particles: Qw
        } = Pw;
        return [{
          label: "Drawn",
          value: `${jw(Pw)}`
        }, {
          label: "Terrain",
          value: `${Uw} opaque / ${Fw} transparent (${Dw} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Lw} / ${Kw}`
        }, {
          label: "Text / Lines",
          value: `${ew} / ${tw}`
        }, {
          label: "Sky / Particles",
          value: `${pw+ow} / ${Qw}`
        }]
      }(ww.api) : []
    }
  },
  44032: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Ew,
      h: () => Qw,
      i: () => hw
    });
    var Fw = Uw(2647),
      Dw = Uw(12080),
      uw = Uw(1637),
      jw = Uw(41463),
      pw = Uw(43685),
      ow = Uw(43694),
      Lw = Uw(43718);
    const Kw = new uw.e;
    let tw = !1;

    function ew(ww) {
      const Pw = (0, jw.k)();
      return null !== Pw && +ww === Pw.api.localId
    }

    function Qw() {
      tw || (tw = !0, (0, Lw.l)(pw.m, (ww => {
        var Pw, Uw;
        const Fw = (0, ow.e)(pw.m, ww);
        if (!(0, ow.c)(Fw)) return;
        const uw = Fw;
        (0, Dw.e)(uw.iU, ew) && hw(uw.kU, {
          icon: uw.au,
          level: uw.lu,
          displayName: null !== (Pw = uw.xU) && void 0 !== Pw ? Pw : null,
          durationMs: null !== (Uw = uw.Au) && void 0 !== Uw ? Uw : null
        })
      })), (0, Lw.l)(pw.L, (ww => {
        const Pw = (0, ow.e)(pw.L, ww);
        if (!(0, ow.c)(Pw)) return;
        const Uw = Pw;
        (0, Dw.e)(Uw.iU, ew) && Fw.e.remove(Uw.kU)
      })), (0, Lw.g)((() => {
        Fw.e.clear()
      })), (0, Dw.l)((() => {
        Fw.e.clear()
      })))
    }

    function hw(ww, Pw) {
      Fw.e.update(ww, Pw), Kw.forEach((Pw => {
        Pw(ww)
      }))
    }
    const Ew = {
      localEffectUpdated: {
        watch: ww => Kw.add(ww)
      }
    }
  },
  44048: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw
    });
    var Fw = Uw(7782),
      Dw = Uw(7773),
      uw = Uw(43701),
      jw = Uw(43718);
    const pw = new Set(Fw.P),
      ow = Fw.P.map((ww => (new TextEncoder).encode(ww))),
      Lw = new Map;

    function Kw(ww, Pw) {
      var Uw;
      return null === (Uw = Lw.get(ww)) || void 0 === Uw ? void 0 : Uw[Pw]
    }(0, jw.l)(Fw.xc.NewOtherEntitySettings, (ww => {
      ww.payloadKind === Dw.kc.Msgpack && ow.some((Pw => function(ww, Pw) {
        const Uw = Pw[0];
        for (let Fw = ww.indexOf(Uw); - 1 !== Fw && Fw + Pw.length <= ww.length; Fw = ww.indexOf(Uw, Fw + 1)) {
          let Uw = 1;
          for (; Uw < Pw.length && ww[Fw + Uw] === Pw[Uw];) Uw++;
          if (Uw === Pw.length) return !0
        }
        return !1
      }(ww.payload, Pw))) && function(ww) {
        if (null === ww || "object" !== typeof ww || null === ww.settings || "object" !== typeof ww.settings) return;
        const Pw = String(ww.eId),
          Uw = ww.settings;
        let Fw = Lw.get(Pw);
        for (const Dw in Uw) {
          if (!pw.has(Dw)) continue;
          const ww = Uw[Dw];
          null === ww || void 0 === ww ? Fw && delete Fw[Dw] : (Fw ??= {}, Fw[Dw] = ww)
        }
        Fw && Lw.set(Pw, Fw)
      }((0, uw.b)(ww.payload))
    })), (0, jw.g)((() => {
      Lw.clear()
    }))
  },
  44029: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ew,
      f: () => ow,
      i: () => Kw
    });
    var Fw = Uw(2634),
      Dw = Uw(1637),
      uw = Uw(43685),
      jw = Uw(43694),
      pw = Uw(43718);
    const ow = new class {
      constructor() {
        this.members = new Map
      }
      apply(ww) {
        const Pw = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Fw of ww.QP) {
          let ww = this.members.get(Fw.hP);
          if (ww || (ww = {
              name: null,
              settings: {}
            }, this.members.set(Fw.hP, ww), Pw.added.push(Fw.hP)), null !== Fw.EP && (ww.name = Fw.EP), null !== Fw.ZP || Fw.gP.length > 0) {
            const Uw = null === Fw.ZP ? {} : JSON.parse(Fw.ZP);
            Object.assign(ww.settings, Uw);
            for (const Pw of Fw.gP) delete ww.settings[Pw], Uw[Pw] = void 0;
            Pw.settingChanges.push({
              playerId: Fw.hP,
              settings: Uw
            })
          }
        }
        for (const Fw of ww.WP) {
          const ww = this.members.get(Fw);
          var Uw;
          if (ww) this.members.delete(Fw), Pw.removed.push({
            playerId: Fw,
            name: null !== (Uw = ww.name) && void 0 !== Uw ? Uw : void 0
          })
        }
        return Pw
      }
      has(ww) {
        return this.members.has(ww)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ww) {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = this.members.get(ww)) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : void 0
      }
      getSettings(ww) {
        var Pw;
        return null === (Pw = this.members.get(ww)) || void 0 === Pw ? void 0 : Pw.settings
      }
      getSetting(ww, Pw) {
        var Uw;
        return null === (Uw = this.members.get(ww)) || void 0 === Uw ? void 0 : Uw.settings[Pw]
      }
      clear() {
        this.members.clear()
      }
    };
    let Lw = {};

    function Kw(ww) {
      return Lw[ww]
    }
    const tw = new Dw.e;

    function ew(ww) {
      return tw.add(ww)
    }

    function Qw(ww) {
      tw.callEach(ww, "a roster listener")
    }(0, pw.l)(uw.X, (ww => {
      const Pw = (0, jw.e)(uw.X, ww);
      if (void 0 === Pw) return;
      const Uw = Pw.QP.some((ww => {
          let {
            hP: Pw,
            EP: Uw
          } = ww;
          return null !== Uw && ow.has(Pw) && ow.getName(Pw) !== Uw
        })),
        {
          added: Dw,
          removed: pw,
          settingChanges: Lw
        } = ow.apply(Pw),
        Kw = new Set;
      for (const Fw of Lw)
        for (const ww in Fw.settings) Kw.add(ww);
      const tw = Uw || Dw.length > 0 || pw.length > 0;
      (tw || Kw.has("hideNameSeed")) && function() {
        const ww = new Map;
        for (const Pw of ow.ids()) {
          const Uw = ow.getName(Pw),
            Fw = ow.getSetting(Pw, "hideNameSeed");
          void 0 !== Uw && void 0 !== Fw && null !== Fw && ww.set(Uw, Fw)
        }
        Fw.b.replaceAll(ww)
      }(), Qw({
        kind: "roster",
        members: tw,
        settings: Kw
      })
    })), (0, pw.l)(uw.K, (ww => {
      const Pw = (0, jw.e)(uw.K, ww);
      if (void 0 !== Pw) {
        for (const {
            uw: ww,
            jw: Uw,
            pw: Fw
          }
          of Pw) Lw[ww] = {
          ...Lw[ww],
          [Uw]: Fw
        };
        Qw({
          kind: "cosmetics",
          updates: Pw
        })
      }
    })), (0, pw.g)((() => {
      ow.clear(), Lw = {}, Fw.b.clear(), Qw({
        kind: "reset",
        resume: !1
      })
    })), (0, pw.h)((() => {
      ow.clear(), Qw({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44055: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Mw,
      d: () => Zw,
      e: () => zw,
      f: () => Yw
    });
    var Fw = Uw(1591),
      Dw = Uw(785),
      uw = Uw(127),
      jw = Uw(7782),
      pw = Uw(43663),
      ow = Uw(43677),
      Lw = Uw(41463),
      Kw = Uw(44048),
      tw = Uw(44029),
      ew = Uw(43694),
      Qw = Uw(43718);

    function hw(ww) {
      let {
        deadEId: Pw,
        killerEId: Uw,
        killerLifeformType: Fw,
        withItem: Dw,
        killstreak: uw
      } = ww;
      return {
        killer: sw({
          eId: Uw,
          lifeformType: Fw
        }),
        victim: sw({
          eId: Pw
        }),
        withItem: Dw,
        killstreak: uw
      }
    }

    function Ew(ww) {
      let {
        killer: Pw,
        victim: Uw,
        withItem: Fw
      } = ww;
      return {
        killer: sw(Pw),
        victim: sw(Uw),
        withItem: Fw,
        killstreak: 0
      }
    }

    function Zw(ww) {
      dw && qw((() => "killed" === ww.kind ? hw(ww.body) : Ew(ww.body)))
    }
    const gw = "#2727f1",
      Ww = "#912c2c";

    function nw(ww, Pw) {
      var Uw;
      return tw.f.has(ww) ? null === (Uw = tw.f.getSettings(ww)) || void 0 === Uw ? void 0 : Uw[Pw] : (0, Kw.d)(ww, Pw)
    }

    function sw(ww) {
      var Pw, Uw, jw, pw, Kw;
      let {
        eId: ew,
        name: Qw,
        colour: hw,
        lifeformType: Ew
      } = ww;
      if (void 0 === ew || null === ew || "" === ew) {
        const ww = Qw || null;
        return {
          id: null,
          shownName: ww,
          lifeformType: null === ww && null !== Ew && void 0 !== Ew ? Ew : null,
          colour: hw || null,
          local: !1,
          realName: null
        }
      }
      const Zw = String(ew),
        sw = null === (Pw = (0, Lw.k)()) || void 0 === Pw ? void 0 : Pw.api,
        aw = void 0 !== sw && String(sw.localId) === Zw,
        Aw = null !== (Uw = tw.f.getName(Zw)) && void 0 !== Uw ? Uw : null,
        lw = null !== (jw = nw(Zw, "hideNameSeed")) && void 0 !== jw ? jw : null;
      let dw = null === Aw ? null : (0, Fw.d)(Aw, !uw.featureFlags.canSeeRealPlayerNames, lw) || null,
        Hw = null;
      if (null === dw && void 0 !== sw) {
        const ww = sw.getEntityType(Zw);
        "Player" !== ww && (dw = (0, ow.h)(sw, +Zw) || null), Hw = Dw.d.includes(ww) ? ww : null
      }
      return {
        id: Zw,
        shownName: dw,
        lifeformType: null === dw && null !== (pw = null !== (Kw = Hw) && void 0 !== Kw ? Kw : Ew) && void 0 !== pw ? pw : null,
        colour: hw || nw(Zw, "killfeedColour") || (aw ? gw : Ww),
        local: aw,
        realName: Aw
      }
    }
    const aw = 32;
    let Aw = [],
      lw = null,
      dw = !1,
      Hw = !1;

    function qw(ww) {
      null === lw ? (Aw.length === aw && Aw.shift(), Aw.push(ww)) : lw(ww())
    }

    function Mw() {
      Hw || (Hw = !0, (0, Qw.l)(jw.xc.PlayerKilled, (ww => {
        const Pw = (0, ew.h)(ww);
        (0, ew.c)(Pw) && qw((() => hw(Pw)))
      })), (0, Qw.l)(jw.xc.CustomKillfeed, (ww => {
        const Pw = (0, ew.h)(ww);
        (0, ew.c)(Pw) && (0, ew.c)(Pw.killer) && (0, ew.c)(Pw.victim) && qw((() => Ew(Pw)))
      })), (0, Qw.g)((() => {
        Aw = []
      })))
    }
    const mw = Object.freeze([0, 0, 0]),
      fw = [0, 0, 0],
      Bw = [0, 0, 0],
      zw = {
        kill: {
          watch(ww) {
            if (dw = !0, 0 === Aw.length) return lw = ww, () => {
              dw = !1, lw = null
            };
            const Pw = setTimeout((() => {
              const Pw = Aw;
              Aw = [], lw = ww;
              for (const Fw of Pw) try {
                ww(Fw())
              } catch (Uw) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Uw)
              }
            }), 0);
            return () => {
              clearTimeout(Pw), dw = !1, lw = null
            }
          }
        }
      },
      Yw = {
        localPos() {
          const ww = (0, Lw.k)();
          if (null === ww) return mw;
          const Pw = ww.api.apiView;
          for (let Uw = 0; Uw < 3; Uw++) fw[Uw] = pw.y.localPos(Pw, 0, Uw);
          return fw
        },
        targetedBlockPos() {
          const ww = (0, Lw.k)();
          if (null === ww || pw.y.targetBlockId(ww.api.apiView, 0) === pw.Mc) return null;
          for (let Pw = 0; Pw < 3; Pw++) Bw[Pw] = pw.y.targetBlock(ww.api.apiView, 0, Pw);
          return Bw
        }
      }
  },
  44053: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => Dw,
      j: () => jw
    });
    var Fw = Uw(43840);
    const Dw = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let uw = 0;

    function jw() {
      uw++
    }
    class pw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => uw;
        this.menus = ww, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = ww()
      }
      blurred(ww) {
        this.blurAtMs = ww
      }
      focused(ww) {
        this.focusAtMs = ww
      }
      lockChanged(ww, Pw, Uw) {
        this.lockLostAtMs = !ww && Pw ? Uw : -1, ww && (this.menusSeen = this.menus())
      }
      shown(ww) {
        this.lastShowMs = ww, this.menusSeen = this.menus()
      }
      causeAt(ww) {
        const Pw = Pw => Pw >= 0 && Pw >= this.lastShowMs && ww - Pw <= 3e3 ? ww - Pw : NaN,
          Uw = this.focusAtMs > this.blurAtMs && this.focusAtMs <= ww ? NaN : Pw(this.blurAtMs),
          Fw = Pw(this.lockLostAtMs);
        let Dw = "none";
        return Number.isNaN(Fw) || this.menus() === this.menusSeen ? !Number.isNaN(Fw) && (Number.isNaN(Uw) || this.lockLostAtMs <= this.blurAtMs) ? Dw = "lock_loss_first" : Number.isNaN(Uw) || (Dw = "blur") : Dw = "lock_loss_menu", {
          reason: Dw,
          blurToHideMs: Uw,
          lockLossToHideMs: Fw
        }
      }
      listen() {
        const ww = ww => {
            this.blurred(ww.timeStamp)
          },
          Pw = ww => {
            this.focused(ww.timeStamp)
          };
        window.addEventListener("blur", ww), window.addEventListener("focus", Pw);
        const Uw = (0, Fw.A)(((ww, Pw) => {
          this.lockChanged(ww, (0, Fw.h)(), Pw)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", ww), window.removeEventListener("focus", Pw), Uw()
        }
      }
      stop() {
        var ww;
        null === (ww = this.unlisten) || void 0 === ww || ww.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);