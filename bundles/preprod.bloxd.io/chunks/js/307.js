export const id = 307;
export const ids = [307];
export const modules = {
  45098: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      e: () => wk
    });
    var Xk = Ck(2770);
    let Sk = !1;

    function Tk() {
      Sk = !0
    }

    function wk() {
      Sk && (Sk = !1, (0, Xk.c)())
    }
  },
  42937: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      d: () => wk,
      g: () => ik
    });
    let Xk = !1;
    const Sk = [];

    function Tk() {
      return Xk
    }

    function wk(kk) {
      if (Xk === kk) return !1;
      Xk = kk;
      for (const ek of Sk) ek();
      return !0
    }

    function ik(kk) {
      Sk.push(kk)
    }
  },
  45092: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => Tk,
      j: () => ik
    });
    var Xk = Ck(44626),
      Sk = Ck(42602);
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

    function Tk(kk) {
      if (kk.queries.drawCensus() < Xk.Cb.BYTES) return null;
      const ek = kk.memoryData(kk.scratch(), Xk.Cb.BYTES, 4, "the draw census");
      return null === ek ? null : {
        terrainOpaque: Xk.Cb.terrainOpaque(ek, 0),
        terrainTransparent: Xk.Cb.terrainTransparent(ek, 0),
        terrainPack: Xk.Cb.terrainPack(ek, 0),
        earthSky: Xk.Cb.earthSky(ek, 0),
        skyMeshes: Xk.Cb.skyMeshes(ek, 0),
        regular: Xk.Cb.regular(ek, 0),
        thin: Xk.Cb.thin(ek, 0),
        line: Xk.Cb.line(ek, 0),
        text: Xk.Cb.text(ek, 0),
        particles: Xk.Cb.particles(ek, 0),
        terrainParts: Xk.Cb.terrainParts(ek, 0),
        terrainCompiling: Xk.Cb.terrainCompiling(ek, 0),
        ringCopiesMax: Xk.Cb.ringCopiesMax(ek, 0),
        ringBusyWrites: Xk.Cb.ringBusyWrites(ek, 0),
        glCalls: Xk.Cb.glCalls(ek, 0),
        glDraws: Xk.Cb.glDraws(ek, 0),
        glBufferBinds: Xk.Cb.glBufferBinds(ek, 0),
        glRangeBinds: Xk.Cb.glRangeBinds(ek, 0),
        glAttributes: Xk.Cb.glAttributes(ek, 0),
        glUniforms: Xk.Cb.glUniforms(ek, 0),
        glBufferWrites: Xk.Cb.glBufferWrites(ek, 0),
        glBufferBytes: Xk.Cb.glBufferBytes(ek, 0),
        glTextureUploads: Xk.Cb.glTextureUploads(ek, 0),
        glTextureBytes: Xk.Cb.glTextureBytes(ek, 0),
        glPrograms: Xk.Cb.glPrograms(ek, 0),
        glTextureBinds: Xk.Cb.glTextureBinds(ek, 0)
      }
    }

    function wk(kk) {
      const {
        terrainOpaque: ek,
        terrainTransparent: Ck,
        earthSky: Xk,
        skyMeshes: Sk,
        regular: Tk,
        thin: wk,
        line: ik,
        text: Gk,
        particles: Vk
      } = kk;
      return ek + Ck + Xk + Sk + Tk + wk + ik + Gk + Vk
    }

    function ik() {
      const kk = (0, Sk.f)();
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isCoreRunning) ? function(kk) {
        const ek = Tk(kk);
        if (null === ek) return [];
        const {
          terrainOpaque: Ck,
          terrainTransparent: Xk,
          terrainPack: Sk,
          earthSky: ik,
          skyMeshes: Gk,
          regular: Vk,
          thin: Yk,
          line: dk,
          text: uk,
          particles: Kk
        } = ek;
        return [{
          label: "Drawn",
          value: `${wk(ek)}`
        }, {
          label: "Terrain",
          value: `${Ck} opaque / ${Xk} transparent (${Sk} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${Vk} / ${Yk}`
        }, {
          label: "Text / Lines",
          value: `${uk} / ${dk}`
        }, {
          label: "Sky / Particles",
          value: `${ik+Gk} / ${Kk}`
        }]
      }(kk.api) : []
    }
  },
  45069: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Qk,
      d: () => uk,
      e: () => Kk
    });
    var Xk = Ck(2778),
      Sk = Ck(13626),
      Tk = Ck(1631),
      wk = Ck(44657),
      ik = Ck(45072),
      Gk = Ck(44664),
      Vk = Ck(44683);
    const Yk = new Tk.d;
    let dk = !1;

    function uk() {
      dk || (dk = !0, (0, Vk.g)(wk.n, (kk => {
        var ek, Ck;
        const Xk = (0, Gk.g)(wk.n, kk);
        if (!(0, Gk.e)(Xk)) return;
        const Tk = Xk;
        (0, Sk.h)(Tk.KC, ik.e) && Kk(Tk.QC, {
          icon: Tk.PC,
          level: Tk.cC,
          displayName: null !== (ek = Tk.JC) && void 0 !== ek ? ek : null,
          durationMs: null !== (Ck = Tk.xC) && void 0 !== Ck ? Ck : null
        })
      })), (0, Vk.g)(wk.T, (kk => {
        const ek = (0, Gk.g)(wk.T, kk);
        if (!(0, Gk.e)(ek)) return;
        const Ck = ek;
        (0, Sk.h)(Ck.KC, ik.e) && Xk.e.remove(Ck.QC)
      })), (0, Vk.d)((() => {
        Xk.e.clear()
      })), (0, Sk.s)((() => {
        Xk.e.clear()
      })))
    }

    function Kk(kk, ek) {
      Xk.e.update(kk, ek), Yk.forEach((ek => {
        ek(kk)
      }))
    }
    const Qk = {
      localEffectUpdated: {
        watch: kk => Yk.add(kk)
      }
    }
  },
  45075: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk
    });
    var Xk = Ck(8612),
      Sk = Ck(8610),
      Tk = Ck(44672),
      wk = Ck(44683);
    const ik = new Set(Xk.vb),
      Gk = Xk.vb.map((kk => (new TextEncoder).encode(kk))),
      Vk = new Map;

    function Yk(kk, ek) {
      var Ck;
      return null === (Ck = Vk.get(kk)) || void 0 === Ck ? void 0 : Ck[ek]
    }(0, wk.g)(Xk.Wc.NewOtherEntitySettings, (kk => {
      kk.payloadKind === Sk.Qc.Msgpack && Gk.some((ek => function(kk, ek) {
        const Ck = ek[0];
        for (let Xk = kk.indexOf(Ck); - 1 !== Xk && Xk + ek.length <= kk.length; Xk = kk.indexOf(Ck, Xk + 1)) {
          let Ck = 1;
          for (; Ck < ek.length && kk[Xk + Ck] === ek[Ck];) Ck++;
          if (Ck === ek.length) return !0
        }
        return !1
      }(kk.payload, ek))) && function(kk) {
        if (null === kk || "object" !== typeof kk || null === kk.settings || "object" !== typeof kk.settings) return;
        const ek = String(kk.eId),
          Ck = kk.settings;
        let Xk = Vk.get(ek);
        for (const Sk in Ck) {
          if (!ik.has(Sk)) continue;
          const kk = Ck[Sk];
          null === kk || void 0 === kk ? Xk && delete Xk[Sk] : (Xk ??= {}, Xk[Sk] = kk)
        }
        Xk && Vk.set(ek, Xk)
      }((0, Tk.c)(kk.payload))
    })), (0, wk.d)((() => {
      Vk.clear()
    }))
  },
  45072: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(42602);

    function Sk(kk) {
      const ek = (0, Xk.f)();
      return null !== ek && String(kk) === String(ek.api.localId)
    }
  },
  45063: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      g: () => Gk,
      k: () => Yk
    });
    var Xk = Ck(2764),
      Sk = Ck(1631),
      Tk = Ck(44657),
      wk = Ck(44664),
      ik = Ck(44683);
    const Gk = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const ek = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Xk of kk.UT) {
          let kk = this.members.get(Xk.RT);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(Xk.RT, kk), ek.added.push(Xk.RT)), null !== Xk.lT && (kk.name = Xk.lT), null !== Xk.pT || Xk.nT.length > 0) {
            const Ck = null === Xk.pT ? {} : JSON.parse(Xk.pT);
            Object.assign(kk.settings, Ck);
            for (const ek of Xk.nT) delete kk.settings[ek], Ck[ek] = void 0;
            ek.settingChanges.push({
              playerId: Xk.RT,
              settings: Ck
            })
          }
        }
        for (const Xk of kk.fT) {
          const kk = this.members.get(Xk);
          var Ck;
          if (kk) this.members.delete(Xk), ek.removed.push({
            playerId: Xk,
            name: null !== (Ck = kk.name) && void 0 !== Ck ? Ck : void 0
          })
        }
        return ek
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var ek, Ck;
        return null !== (ek = null === (Ck = this.members.get(kk)) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : void 0
      }
      getSettings(kk) {
        var ek;
        return null === (ek = this.members.get(kk)) || void 0 === ek ? void 0 : ek.settings
      }
      getSetting(kk, ek) {
        var Ck;
        return null === (Ck = this.members.get(kk)) || void 0 === Ck ? void 0 : Ck.settings[ek]
      }
      clear() {
        this.members.clear()
      }
    };
    let Vk = {};

    function Yk(kk) {
      return Vk[kk]
    }
    const dk = new Sk.d;

    function uk(kk) {
      return dk.add(kk)
    }

    function Kk(kk) {
      dk.callEach(kk, "a roster listener")
    }(0, ik.g)(Tk.$, (kk => {
      const ek = (0, wk.g)(Tk.$, kk);
      if (void 0 === ek) return;
      const Ck = ek.UT.some((kk => {
          let {
            RT: ek,
            lT: Ck
          } = kk;
          return null !== Ck && Gk.has(ek) && Gk.getName(ek) !== Ck
        })),
        {
          added: Sk,
          removed: ik,
          settingChanges: Vk
        } = Gk.apply(ek),
        Yk = new Set;
      for (const Xk of Vk)
        for (const kk in Xk.settings) Yk.add(kk);
      const dk = Ck || Sk.length > 0 || ik.length > 0;
      (dk || Yk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const ek of Gk.ids()) {
          const Ck = Gk.getName(ek),
            Xk = Gk.getSetting(ek, "hideNameSeed");
          void 0 !== Ck && void 0 !== Xk && null !== Xk && kk.set(Ck, Xk)
        }
        Xk.e.replaceAll(kk)
      }(), Kk({
        kind: "roster",
        members: dk,
        settings: Yk
      })
    })), (0, ik.g)(Tk.S, (kk => {
      const ek = (0, wk.g)(Tk.S, kk);
      if (void 0 !== ek) {
        for (const {
            eS: kk,
            CS: Ck,
            XS: Xk
          }
          of ek) Vk[kk] = {
          ...Vk[kk],
          [Ck]: Xk
        };
        Kk({
          kind: "cosmetics",
          updates: ek
        })
      }
    })), (0, ik.d)((() => {
      Gk.clear(), Vk = {}, Xk.e.clear(), Kk({
        kind: "reset",
        resume: !1
      })
    })), (0, ik.e)((() => {
      Gk.clear(), Kk({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45085: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ak,
      d: () => xk,
      e: () => Mk,
      f: () => jk
    });
    var Xk = Ck(1573),
      Sk = Ck(422),
      Tk = Ck(116),
      wk = Ck(8612),
      ik = Ck(44626),
      Gk = Ck(44655),
      Vk = Ck(42602),
      Yk = Ck(45075),
      dk = Ck(45072),
      uk = Ck(45063),
      Kk = Ck(44664),
      Qk = Ck(44683);

    function Jk(kk) {
      let {
        deadEId: ek,
        killerEId: Ck,
        killerLifeformType: Xk,
        withItem: Sk,
        killstreak: Tk
      } = kk;
      return {
        killer: Uk({
          eId: Ck,
          lifeformType: Xk
        }),
        victim: Uk({
          eId: ek
        }),
        withItem: Sk,
        killstreak: Tk
      }
    }

    function Pk(kk) {
      let {
        killer: ek,
        victim: Ck,
        withItem: Xk
      } = kk;
      return {
        killer: Uk(ek),
        victim: Uk(Ck),
        withItem: Xk,
        killstreak: 0
      }
    }

    function xk(kk) {
      nk && Zk((() => "killed" === kk.kind ? Jk(kk.body) : Pk(kk.body)))
    }
    const ck = "#2727f1",
      Ak = "#912c2c";

    function yk(kk, ek) {
      var Ck;
      return uk.g.has(kk) ? null === (Ck = uk.g.getSettings(kk)) || void 0 === Ck ? void 0 : Ck[ek] : (0, Yk.c)(kk, ek)
    }

    function Uk(kk) {
      var ek, Ck, wk, ik, Yk;
      let {
        eId: Kk,
        name: Qk,
        colour: Jk,
        lifeformType: Pk
      } = kk;
      if (void 0 === Kk || null === Kk || "" === Kk) {
        const kk = Qk || null;
        return {
          id: null,
          shownName: kk,
          lifeformType: null === kk && null !== Pk && void 0 !== Pk ? Pk : null,
          colour: Jk || null,
          local: !1,
          realName: null
        }
      }
      const xk = String(Kk),
        Uk = null === (ek = (0, Vk.f)()) || void 0 === ek ? void 0 : ek.api,
        Rk = (0, dk.e)(xk),
        lk = null !== (Ck = uk.g.getName(xk)) && void 0 !== Ck ? Ck : null,
        pk = null !== (wk = yk(xk, "hideNameSeed")) && void 0 !== wk ? wk : null;
      let nk = null === lk ? null : (0, Xk.e)(lk, !Tk.featureFlags.canSeeRealPlayerNames, pk) || null,
        fk = null;
      if (null === nk && void 0 !== Uk) {
        const kk = Uk.getEntityType(xk);
        "Player" !== kk && (nk = (0, Gk.l)(Uk, +xk) || null), fk = Sk.i.includes(kk) ? kk : null
      }
      return {
        id: xk,
        shownName: nk,
        lifeformType: null === nk && null !== (ik = null !== (Yk = fk) && void 0 !== Yk ? Yk : Pk) && void 0 !== ik ? ik : null,
        colour: Jk || yk(xk, "killfeedColour") || (Rk ? ck : Ak),
        local: Rk,
        realName: lk
      }
    }
    const Rk = 32;
    let lk = [],
      pk = null,
      nk = !1,
      fk = !1;

    function Zk(kk) {
      null === pk ? (lk.length === Rk && lk.shift(), lk.push(kk)) : pk(kk())
    }

    function ak() {
      fk || (fk = !0, (0, Qk.g)(wk.Wc.PlayerKilled, (kk => {
        const ek = (0, Kk.j)(kk);
        (0, Kk.e)(ek) && Zk((() => Jk(ek)))
      })), (0, Qk.g)(wk.Wc.CustomKillfeed, (kk => {
        const ek = (0, Kk.j)(kk);
        (0, Kk.e)(ek) && (0, Kk.e)(ek.killer) && (0, Kk.e)(ek.victim) && Zk((() => Pk(ek)))
      })), (0, Qk.d)((() => {
        lk = []
      })))
    }
    const qk = Object.freeze([0, 0, 0]),
      bk = [0, 0, 0],
      rk = [0, 0, 0],
      Mk = {
        kill: {
          watch(kk) {
            if (nk = !0, 0 === lk.length) return pk = kk, () => {
              nk = !1, pk = null
            };
            const ek = setTimeout((() => {
              const ek = lk;
              lk = [], pk = kk;
              for (const Xk of ek) try {
                kk(Xk())
              } catch (Ck) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Ck)
              }
            }), 0);
            return () => {
              clearTimeout(ek), nk = !1, pk = null
            }
          }
        }
      },
      jk = {
        localPos() {
          const kk = (0, Vk.f)();
          if (null === kk) return qk;
          const ek = kk.api.apiView;
          for (let Ck = 0; Ck < 3; Ck++) bk[Ck] = ik.u.localPos(ek, 0, Ck);
          return bk
        },
        targetedBlockPos() {
          const kk = (0, Vk.f)();
          if (null === kk || ik.u.targetBlockId(kk.api.apiView, 0) === ik.cd) return null;
          for (let ek = 0; ek < 3; ek++) rk[ek] = ik.u.targetBlock(kk.api.apiView, 0, ek);
          return rk
        }
      }
  },
  42255: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk,
      j: () => Tk
    });
    const Xk = 1024,
      Sk = 1024 * Xk;

    function Tk(kk) {
      return (kk / Sk).toFixed(1)
    }
  },
  45083: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => Sk,
      j: () => wk
    });
    var Xk = Ck(44845);
    const Sk = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let Tk = 0;

    function wk() {
      Tk++
    }
    class ik {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Tk;
        this.menus = kk, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = kk()
      }
      blurred(kk) {
        this.blurAtMs = kk
      }
      focused(kk) {
        this.focusAtMs = kk
      }
      lockChanged(kk, ek, Ck) {
        this.lockLostAtMs = !kk && ek ? Ck : -1, kk && (this.menusSeen = this.menus())
      }
      shown(kk) {
        this.lastShowMs = kk, this.menusSeen = this.menus()
      }
      causeAt(kk) {
        const ek = ek => ek >= 0 && ek >= this.lastShowMs && kk - ek <= 3e3 ? kk - ek : NaN,
          Ck = this.focusAtMs > this.blurAtMs && this.focusAtMs <= kk ? NaN : ek(this.blurAtMs),
          Xk = ek(this.lockLostAtMs);
        let Sk = "none";
        return Number.isNaN(Xk) || this.menus() === this.menusSeen ? !Number.isNaN(Xk) && (Number.isNaN(Ck) || this.lockLostAtMs <= this.blurAtMs) ? Sk = "lock_loss_first" : Number.isNaN(Ck) || (Sk = "blur") : Sk = "lock_loss_menu", {
          reason: Sk,
          blurToHideMs: Ck,
          lockLossToHideMs: Xk
        }
      }
      listen() {
        const kk = kk => {
            this.blurred(kk.timeStamp)
          },
          ek = kk => {
            this.focused(kk.timeStamp)
          };
        window.addEventListener("blur", kk), window.addEventListener("focus", ek);
        const Ck = (0, Xk.G)(((kk, ek) => {
          this.lockChanged(kk, (0, Xk.f)(), ek)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", kk), window.removeEventListener("focus", ek), Ck()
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