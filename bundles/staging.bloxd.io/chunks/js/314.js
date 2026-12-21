export const id = 314;
export const ids = [314];
export const modules = {
  44281: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      f: () => wk
    });
    var rk = jk(2617);
    let Yk = !1;

    function Qk() {
      Yk = !0
    }

    function wk() {
      Yk && (Yk = !1, (0, rk.d)())
    }
  },
  42003: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      d: () => wk,
      g: () => Tk
    });
    let rk = !1;
    const Yk = [];

    function Qk() {
      return rk
    }

    function wk(kk) {
      if (rk === kk) return !1;
      rk = kk;
      for (const Rk of Yk) Rk();
      return !0
    }

    function Tk(kk) {
      Yk.push(kk)
    }
  },
  44272: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      h: () => Qk,
      i: () => Tk
    });
    var rk = jk(43858),
      Yk = jk(41718);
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

    function Qk(kk) {
      if (kk.queries.drawCensus() < rk.Eb.BYTES) return null;
      const Rk = kk.memoryData(kk.scratch(), rk.Eb.BYTES, 4, "the draw census");
      return null === Rk ? null : {
        terrainOpaque: rk.Eb.terrainOpaque(Rk, 0),
        terrainTransparent: rk.Eb.terrainTransparent(Rk, 0),
        terrainPack: rk.Eb.terrainPack(Rk, 0),
        earthSky: rk.Eb.earthSky(Rk, 0),
        skyMeshes: rk.Eb.skyMeshes(Rk, 0),
        regular: rk.Eb.regular(Rk, 0),
        thin: rk.Eb.thin(Rk, 0),
        line: rk.Eb.line(Rk, 0),
        text: rk.Eb.text(Rk, 0),
        particles: rk.Eb.particles(Rk, 0),
        terrainParts: rk.Eb.terrainParts(Rk, 0),
        terrainCompiling: rk.Eb.terrainCompiling(Rk, 0),
        ringCopiesMax: rk.Eb.ringCopiesMax(Rk, 0),
        ringBusyWrites: rk.Eb.ringBusyWrites(Rk, 0),
        glCalls: rk.Eb.glCalls(Rk, 0),
        glDraws: rk.Eb.glDraws(Rk, 0),
        glBufferBinds: rk.Eb.glBufferBinds(Rk, 0),
        glRangeBinds: rk.Eb.glRangeBinds(Rk, 0),
        glAttributes: rk.Eb.glAttributes(Rk, 0),
        glUniforms: rk.Eb.glUniforms(Rk, 0),
        glBufferWrites: rk.Eb.glBufferWrites(Rk, 0),
        glBufferBytes: rk.Eb.glBufferBytes(Rk, 0),
        glTextureUploads: rk.Eb.glTextureUploads(Rk, 0),
        glTextureBytes: rk.Eb.glTextureBytes(Rk, 0),
        glPrograms: rk.Eb.glPrograms(Rk, 0),
        glTextureBinds: rk.Eb.glTextureBinds(Rk, 0)
      }
    }

    function wk(kk) {
      const {
        terrainOpaque: Rk,
        terrainTransparent: jk,
        earthSky: rk,
        skyMeshes: Yk,
        regular: Qk,
        thin: wk,
        line: Tk,
        text: ck,
        particles: yk
      } = kk;
      return Rk + jk + rk + Yk + Qk + wk + Tk + ck + yk
    }

    function Tk() {
      const kk = (0, Yk.i)();
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isCoreRunning) ? function(kk) {
        const Rk = Qk(kk);
        if (null === Rk) return [];
        const {
          terrainOpaque: jk,
          terrainTransparent: rk,
          terrainPack: Yk,
          earthSky: Tk,
          skyMeshes: ck,
          regular: yk,
          thin: Uk,
          line: Ak,
          text: Ck,
          particles: Ek
        } = Rk;
        return [{
          label: "Drawn",
          value: `${wk(Rk)}`
        }, {
          label: "Terrain",
          value: `${jk} opaque / ${rk} transparent (${Yk} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${yk} / ${Uk}`
        }, {
          label: "Text / Lines",
          value: `${Ck} / ${Ak}`
        }, {
          label: "Sky / Particles",
          value: `${Tk+ck} / ${Ek}`
        }]
      }(kk.api) : []
    }
  },
  44235: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Lk,
      d: () => Ek,
      h: () => Gk
    });
    var rk = jk(2623),
      Yk = jk(12591),
      Qk = jk(1655),
      wk = jk(41718),
      Tk = jk(43886),
      ck = jk(43894),
      yk = jk(43912);
    const Uk = new Qk.d;
    let Ak = !1;

    function Ck(kk) {
      const Rk = (0, wk.i)();
      return null !== Rk && +kk === Rk.api.localId
    }

    function Ek() {
      Ak || (Ak = !0, (0, yk.l)(Tk.m, (kk => {
        var Rk, jk;
        const rk = (0, ck.e)(Tk.m, kk);
        if (!(0, ck.b)(rk)) return;
        const Qk = rk;
        (0, Yk.e)(Qk.Lr, Ck) && Gk(Qk.Dr, {
          icon: Qk.Br,
          level: Qk.dr,
          displayName: null !== (Rk = Qk.br) && void 0 !== Rk ? Rk : null,
          durationMs: null !== (jk = Qk.Ir) && void 0 !== jk ? jk : null
        })
      })), (0, yk.l)(Tk.J, (kk => {
        const Rk = (0, ck.e)(Tk.J, kk);
        if (!(0, ck.b)(Rk)) return;
        const jk = Rk;
        (0, Yk.e)(jk.Lr, Ck) && rk.b.remove(jk.Dr)
      })), (0, yk.f)((() => {
        rk.b.clear()
      })), (0, Yk.m)((() => {
        rk.b.clear()
      })))
    }

    function Gk(kk, Rk) {
      rk.b.update(kk, Rk), Uk.forEach((Rk => {
        Rk(kk)
      }))
    }
    const Lk = {
      localEffectUpdated: {
        watch: kk => Uk.add(kk)
      }
    }
  },
  44253: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk
    });
    var rk = jk(7802),
      Yk = jk(7800),
      Qk = jk(43901),
      wk = jk(43912);
    const Tk = new Set(rk.P),
      ck = rk.P.map((kk => (new TextEncoder).encode(kk))),
      yk = new Map;

    function Uk(kk, Rk) {
      var jk;
      return null === (jk = yk.get(kk)) || void 0 === jk ? void 0 : jk[Rk]
    }(0, wk.l)(rk.Bc.NewOtherEntitySettings, (kk => {
      kk.payloadKind === Yk.jc.Msgpack && ck.some((Rk => function(kk, Rk) {
        const jk = Rk[0];
        for (let rk = kk.indexOf(jk); - 1 !== rk && rk + Rk.length <= kk.length; rk = kk.indexOf(jk, rk + 1)) {
          let jk = 1;
          for (; jk < Rk.length && kk[rk + jk] === Rk[jk];) jk++;
          if (jk === Rk.length) return !0
        }
        return !1
      }(kk.payload, Rk))) && function(kk) {
        if (null === kk || "object" !== typeof kk || null === kk.settings || "object" !== typeof kk.settings) return;
        const Rk = String(kk.eId),
          jk = kk.settings;
        let rk = yk.get(Rk);
        for (const Yk in jk) {
          if (!Tk.has(Yk)) continue;
          const kk = jk[Yk];
          null === kk || void 0 === kk ? rk && delete rk[Yk] : (rk ??= {}, rk[Yk] = kk)
        }
        rk && yk.set(Rk, rk)
      }((0, Qk.e)(kk.payload))
    })), (0, wk.f)((() => {
      yk.clear()
    }))
  },
  44229: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      g: () => ck,
      i: () => Uk
    });
    var rk = jk(2613),
      Yk = jk(1655),
      Qk = jk(43886),
      wk = jk(43894),
      Tk = jk(43912);
    const ck = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const Rk = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const rk of kk.Jk) {
          let kk = this.members.get(rk.Nk);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(rk.Nk, kk), Rk.added.push(rk.Nk)), null !== rk.vk && (kk.name = rk.vk), null !== rk.fk || rk.ik.length > 0) {
            const jk = null === rk.fk ? {} : JSON.parse(rk.fk);
            Object.assign(kk.settings, jk);
            for (const Rk of rk.ik) delete kk.settings[Rk], jk[Rk] = void 0;
            Rk.settingChanges.push({
              playerId: rk.Nk,
              settings: jk
            })
          }
        }
        for (const rk of kk.Vk) {
          const kk = this.members.get(rk);
          var jk;
          if (kk) this.members.delete(rk), Rk.removed.push({
            playerId: rk,
            name: null !== (jk = kk.name) && void 0 !== jk ? jk : void 0
          })
        }
        return Rk
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var Rk, jk;
        return null !== (Rk = null === (jk = this.members.get(kk)) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : void 0
      }
      getSettings(kk) {
        var Rk;
        return null === (Rk = this.members.get(kk)) || void 0 === Rk ? void 0 : Rk.settings
      }
      getSetting(kk, Rk) {
        var jk;
        return null === (jk = this.members.get(kk)) || void 0 === jk ? void 0 : jk.settings[Rk]
      }
      clear() {
        this.members.clear()
      }
    };
    let yk = {};

    function Uk(kk) {
      return yk[kk]
    }
    const Ak = new Yk.d;

    function Ck(kk) {
      return Ak.add(kk)
    }

    function Ek(kk) {
      Ak.callEach(kk, "a roster listener")
    }(0, Tk.l)(Qk.U, (kk => {
      const Rk = (0, wk.e)(Qk.U, kk);
      if (void 0 === Rk) return;
      const jk = Rk.Jk.some((kk => {
          let {
            Nk: Rk,
            vk: jk
          } = kk;
          return null !== jk && ck.has(Rk) && ck.getName(Rk) !== jk
        })),
        {
          added: Yk,
          removed: Tk,
          settingChanges: yk
        } = ck.apply(Rk),
        Uk = new Set;
      for (const rk of yk)
        for (const kk in rk.settings) Uk.add(kk);
      const Ak = jk || Yk.length > 0 || Tk.length > 0;
      (Ak || Uk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const Rk of ck.ids()) {
          const jk = ck.getName(Rk),
            rk = ck.getSetting(Rk, "hideNameSeed");
          void 0 !== jk && void 0 !== rk && null !== rk && kk.set(jk, rk)
        }
        rk.e.replaceAll(kk)
      }(), Ek({
        kind: "roster",
        members: Ak,
        settings: Uk
      })
    })), (0, Tk.l)(Qk.I, (kk => {
      const Rk = (0, wk.e)(Qk.I, kk);
      if (void 0 !== Rk) {
        for (const {
            dj: kk,
            lj: jk,
            Sj: rk
          }
          of Rk) yk[kk] = {
          ...yk[kk],
          [jk]: rk
        };
        Ek({
          kind: "cosmetics",
          updates: Rk
        })
      }
    })), (0, Tk.f)((() => {
      ck.clear(), yk = {}, rk.e.clear(), Ek({
        kind: "reset",
        resume: !1
      })
    })), (0, Tk.j)((() => {
      ck.clear(), Ek({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44267: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => pk,
      h: () => Dk,
      k: () => Zk,
      m: () => tk
    });
    var rk = jk(1593),
      Yk = jk(768),
      Qk = jk(117),
      wk = jk(7802),
      Tk = jk(43858),
      ck = jk(43879),
      yk = jk(41718),
      Uk = jk(44253),
      Ak = jk(44229),
      Ck = jk(43894),
      Ek = jk(43912);

    function Gk(kk) {
      let {
        deadEId: Rk,
        killerEId: jk,
        killerLifeformType: rk,
        withItem: Yk,
        killstreak: Qk
      } = kk;
      return {
        killer: dk({
          eId: jk,
          lifeformType: rk
        }),
        victim: dk({
          eId: Rk
        }),
        withItem: Yk,
        killstreak: Qk
      }
    }

    function Lk(kk) {
      let {
        killer: Rk,
        victim: jk,
        withItem: rk
      } = kk;
      return {
        killer: dk(Rk),
        victim: dk(jk),
        withItem: rk,
        killstreak: 0
      }
    }

    function Dk(kk) {
      nk && ak((() => "killed" === kk.kind ? Gk(kk.body) : Lk(kk.body)))
    }
    const bk = "#2727f1",
      Bk = "#912c2c";

    function Ik(kk, Rk) {
      var jk;
      return Ak.g.has(kk) ? null === (jk = Ak.g.getSettings(kk)) || void 0 === jk ? void 0 : jk[Rk] : (0, Uk.e)(kk, Rk)
    }

    function dk(kk) {
      var Rk, jk, wk, Tk, Uk;
      let {
        eId: Ck,
        name: Ek,
        colour: Gk,
        lifeformType: Lk
      } = kk;
      if (void 0 === Ck || null === Ck || "" === Ck) {
        const kk = Ek || null;
        return {
          id: null,
          shownName: kk,
          lifeformType: null === kk && null !== Lk && void 0 !== Lk ? Lk : null,
          colour: Gk || null,
          local: !1,
          realName: null
        }
      }
      const Dk = String(Ck),
        dk = null === (Rk = (0, yk.i)()) || void 0 === Rk ? void 0 : Rk.api,
        lk = void 0 !== dk && String(dk.localId) === Dk,
        Sk = null !== (jk = Ak.g.getName(Dk)) && void 0 !== jk ? jk : null,
        qk = null !== (wk = Ik(Dk, "hideNameSeed")) && void 0 !== wk ? wk : null;
      let nk = null === Sk ? null : (0, rk.d)(Sk, !Qk.featureFlags.canSeeRealPlayerNames, qk) || null,
        Kk = null;
      if (null === nk && void 0 !== dk) {
        const kk = dk.getEntityType(Dk);
        "Player" !== kk && (nk = (0, ck.k)(dk, +Dk) || null), Kk = Yk.h.includes(kk) ? kk : null
      }
      return {
        id: Dk,
        shownName: nk,
        lifeformType: null === nk && null !== (Tk = null !== (Uk = Kk) && void 0 !== Uk ? Uk : Lk) && void 0 !== Tk ? Tk : null,
        colour: Gk || Ik(Dk, "killfeedColour") || (lk ? bk : Bk),
        local: lk,
        realName: Sk
      }
    }
    const lk = 32;
    let Sk = [],
      qk = null,
      nk = !1,
      Kk = !1;

    function ak(kk) {
      null === qk ? (Sk.length === lk && Sk.shift(), Sk.push(kk)) : qk(kk())
    }

    function pk() {
      Kk || (Kk = !0, (0, Ek.l)(wk.Bc.PlayerKilled, (kk => {
        const Rk = (0, Ck.g)(kk);
        (0, Ck.b)(Rk) && ak((() => Gk(Rk)))
      })), (0, Ek.l)(wk.Bc.CustomKillfeed, (kk => {
        const Rk = (0, Ck.g)(kk);
        (0, Ck.b)(Rk) && (0, Ck.b)(Rk.killer) && (0, Ck.b)(Rk.victim) && ak((() => Lk(Rk)))
      })), (0, Ek.f)((() => {
        Sk = []
      })))
    }
    const zk = Object.freeze([0, 0, 0]),
      Fk = [0, 0, 0],
      Hk = [0, 0, 0],
      Zk = {
        kill: {
          watch(kk) {
            if (nk = !0, 0 === Sk.length) return qk = kk, () => {
              nk = !1, qk = null
            };
            const Rk = setTimeout((() => {
              const Rk = Sk;
              Sk = [], qk = kk;
              for (const rk of Rk) try {
                kk(rk())
              } catch (jk) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", jk)
              }
            }), 0);
            return () => {
              clearTimeout(Rk), nk = !1, qk = null
            }
          }
        }
      },
      tk = {
        localPos() {
          const kk = (0, yk.i)();
          if (null === kk) return zk;
          const Rk = kk.api.apiView;
          for (let jk = 0; jk < 3; jk++) Fk[jk] = Tk.s.localPos(Rk, 0, jk);
          return Fk
        },
        targetedBlockPos() {
          const kk = (0, yk.i)();
          if (null === kk || Tk.s.targetBlockId(kk.api.apiView, 0) === Tk.md) return null;
          for (let Rk = 0; Rk < 3; Rk++) Hk[Rk] = Tk.s.targetBlock(kk.api.apiView, 0, Rk);
          return Hk
        }
      }
  },
  41349: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      d: () => Yk,
      f: () => Qk
    });
    const rk = 1024,
      Yk = 1024 * rk;

    function Qk(kk) {
      return (kk / Yk).toFixed(1)
    }
  },
  44262: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      g: () => Yk,
      k: () => wk
    });
    var rk = jk(44058);
    const Yk = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let Qk = 0;

    function wk() {
      Qk++
    }
    class Tk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Qk;
        this.menus = kk, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = kk()
      }
      blurred(kk) {
        this.blurAtMs = kk
      }
      focused(kk) {
        this.focusAtMs = kk
      }
      lockChanged(kk, Rk, jk) {
        this.lockLostAtMs = !kk && Rk ? jk : -1, kk && (this.menusSeen = this.menus())
      }
      shown(kk) {
        this.lastShowMs = kk, this.menusSeen = this.menus()
      }
      causeAt(kk) {
        const Rk = Rk => Rk >= 0 && Rk >= this.lastShowMs && kk - Rk <= 3e3 ? kk - Rk : NaN,
          jk = this.focusAtMs > this.blurAtMs && this.focusAtMs <= kk ? NaN : Rk(this.blurAtMs),
          rk = Rk(this.lockLostAtMs);
        let Yk = "none";
        return Number.isNaN(rk) || this.menus() === this.menusSeen ? !Number.isNaN(rk) && (Number.isNaN(jk) || this.lockLostAtMs <= this.blurAtMs) ? Yk = "lock_loss_first" : Number.isNaN(jk) || (Yk = "blur") : Yk = "lock_loss_menu", {
          reason: Yk,
          blurToHideMs: jk,
          lockLossToHideMs: rk
        }
      }
      listen() {
        const kk = kk => {
            this.blurred(kk.timeStamp)
          },
          Rk = kk => {
            this.focused(kk.timeStamp)
          };
        window.addEventListener("blur", kk), window.addEventListener("focus", Rk);
        const jk = (0, rk.z)(((kk, Rk) => {
          this.lockChanged(kk, (0, rk.d)(), Rk)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", kk), window.removeEventListener("focus", Rk), jk()
        }
      }
      stop() {
        var kk;
        null === (kk = this.unlisten) || void 0 === kk || kk.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);