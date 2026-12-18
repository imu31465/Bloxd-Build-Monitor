export const id = 314;
export const ids = [314];
export const modules = {
  44092: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      h: () => Ye
    });
    var Me = Ne(2653);
    let qe = !1;

    function ye() {
      qe = !0
    }

    function Ye() {
      qe && (qe = !1, (0, Me.b)())
    }
  },
  41778: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => Ye,
      h: () => te
    });
    let Me = !1;
    const qe = [];

    function ye() {
      return Me
    }

    function Ye(ee) {
      if (Me === ee) return !1;
      Me = ee;
      for (const Pe of qe) Pe();
      return !0
    }

    function te(ee) {
      qe.push(ee)
    }
  },
  44083: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      d: () => ye,
      f: () => te
    });
    var Me = Ne(43666),
      qe = Ne(41496);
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

    function ye(ee) {
      if (ee.queries.drawCensus() < Me.Bb.BYTES) return null;
      const Pe = ee.memoryData(ee.scratch(), Me.Bb.BYTES, 4, "the draw census");
      return null === Pe ? null : {
        terrainOpaque: Me.Bb.terrainOpaque(Pe, 0),
        terrainTransparent: Me.Bb.terrainTransparent(Pe, 0),
        terrainPack: Me.Bb.terrainPack(Pe, 0),
        earthSky: Me.Bb.earthSky(Pe, 0),
        skyMeshes: Me.Bb.skyMeshes(Pe, 0),
        regular: Me.Bb.regular(Pe, 0),
        thin: Me.Bb.thin(Pe, 0),
        line: Me.Bb.line(Pe, 0),
        text: Me.Bb.text(Pe, 0),
        particles: Me.Bb.particles(Pe, 0),
        terrainParts: Me.Bb.terrainParts(Pe, 0),
        terrainCompiling: Me.Bb.terrainCompiling(Pe, 0),
        ringCopiesMax: Me.Bb.ringCopiesMax(Pe, 0),
        ringBusyWrites: Me.Bb.ringBusyWrites(Pe, 0),
        glCalls: Me.Bb.glCalls(Pe, 0),
        glDraws: Me.Bb.glDraws(Pe, 0),
        glBufferBinds: Me.Bb.glBufferBinds(Pe, 0),
        glRangeBinds: Me.Bb.glRangeBinds(Pe, 0),
        glAttributes: Me.Bb.glAttributes(Pe, 0),
        glUniforms: Me.Bb.glUniforms(Pe, 0),
        glBufferWrites: Me.Bb.glBufferWrites(Pe, 0),
        glBufferBytes: Me.Bb.glBufferBytes(Pe, 0),
        glTextureUploads: Me.Bb.glTextureUploads(Pe, 0),
        glTextureBytes: Me.Bb.glTextureBytes(Pe, 0),
        glPrograms: Me.Bb.glPrograms(Pe, 0),
        glTextureBinds: Me.Bb.glTextureBinds(Pe, 0)
      }
    }

    function Ye(ee) {
      const {
        terrainOpaque: Pe,
        terrainTransparent: Ne,
        earthSky: Me,
        skyMeshes: qe,
        regular: ye,
        thin: Ye,
        line: te,
        text: le,
        particles: se
      } = ee;
      return Pe + Ne + Me + qe + ye + Ye + te + le + se
    }

    function te() {
      const ee = (0, qe.i)();
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isCoreRunning) ? function(ee) {
        const Pe = ye(ee);
        if (null === Pe) return [];
        const {
          terrainOpaque: Ne,
          terrainTransparent: Me,
          terrainPack: qe,
          earthSky: te,
          skyMeshes: le,
          regular: se,
          thin: Qe,
          line: xe,
          text: Re,
          particles: Le
        } = Pe;
        return [{
          label: "Drawn",
          value: `${Ye(Pe)}`
        }, {
          label: "Terrain",
          value: `${Ne} opaque / ${Me} transparent (${qe} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${se} / ${Qe}`
        }, {
          label: "Text / Lines",
          value: `${Re} / ${xe}`
        }, {
          label: "Sky / Particles",
          value: `${te+le} / ${Le}`
        }]
      }(ee.api) : []
    }
  },
  44058: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => he,
      c: () => Le,
      e: () => me
    });
    var Me = Ne(2661),
      qe = Ne(12713),
      ye = Ne(1665),
      Ye = Ne(41496),
      te = Ne(43694),
      le = Ne(43698),
      se = Ne(43713);
    const Qe = new ye.e;
    let xe = !1;

    function Re(ee) {
      const Pe = (0, Ye.i)();
      return null !== Pe && +ee === Pe.api.localId
    }

    function Le() {
      xe || (xe = !0, (0, se.o)(te.n, (ee => {
        var Pe, Ne;
        const Me = (0, le.g)(te.n, ee);
        if (!(0, le.e)(Me)) return;
        const ye = Me;
        (0, qe.e)(ye.FM, Re) && me(ye.SM, {
          icon: ye.jM,
          level: ye.zM,
          displayName: null !== (Pe = ye.ZM) && void 0 !== Pe ? Pe : null,
          durationMs: null !== (Ne = ye.KM) && void 0 !== Ne ? Ne : null
        })
      })), (0, se.o)(te.W, (ee => {
        const Pe = (0, le.g)(te.W, ee);
        if (!(0, le.e)(Pe)) return;
        const Ne = Pe;
        (0, qe.e)(Ne.FM, Re) && Me.e.remove(Ne.SM)
      })), (0, se.h)((() => {
        Me.e.clear()
      })), (0, qe.k)((() => {
        Me.e.clear()
      })))
    }

    function me(ee, Pe) {
      Me.e.update(ee, Pe), Qe.forEach((Pe => {
        Pe(ee)
      }))
    }
    const he = {
      localEffectUpdated: {
        watch: ee => Qe.add(ee)
      }
    }
  },
  44065: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe
    });
    var Me = Ne(7850),
      qe = Ne(7847),
      ye = Ne(43702),
      Ye = Ne(43713);
    const te = new Set(Me.Q),
      le = Me.Q.map((ee => (new TextEncoder).encode(ee))),
      se = new Map;

    function Qe(ee, Pe) {
      var Ne;
      return null === (Ne = se.get(ee)) || void 0 === Ne ? void 0 : Ne[Pe]
    }(0, Ye.o)(Me.sc.NewOtherEntitySettings, (ee => {
      ee.payloadKind === qe.zc.Msgpack && le.some((Pe => function(ee, Pe) {
        const Ne = Pe[0];
        for (let Me = ee.indexOf(Ne); - 1 !== Me && Me + Pe.length <= ee.length; Me = ee.indexOf(Ne, Me + 1)) {
          let Ne = 1;
          for (; Ne < Pe.length && ee[Me + Ne] === Pe[Ne];) Ne++;
          if (Ne === Pe.length) return !0
        }
        return !1
      }(ee.payload, Pe))) && function(ee) {
        if (null === ee || "object" !== typeof ee || null === ee.settings || "object" !== typeof ee.settings) return;
        const Pe = String(ee.eId),
          Ne = ee.settings;
        let Me = se.get(Pe);
        for (const qe in Ne) {
          if (!te.has(qe)) continue;
          const ee = Ne[qe];
          null === ee || void 0 === ee ? Me && delete Me[qe] : (Me ??= {}, Me[qe] = ee)
        }
        Me && se.set(Pe, Me)
      }((0, ye.b)(ee.payload))
    })), (0, Ye.h)((() => {
      se.clear()
    }))
  },
  44052: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      f: () => le,
      g: () => Qe
    });
    var Me = Ne(2645),
      qe = Ne(1665),
      ye = Ne(43694),
      Ye = Ne(43698),
      te = Ne(43713);
    const le = new class {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Pe = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Me of ee.ge) {
          let ee = this.members.get(Me.Ge);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(Me.Ge, ee), Pe.added.push(Me.Ge)), null !== Me.Be && (ee.name = Me.Be), null !== Me.Ce || Me.fe.length > 0) {
            const Ne = null === Me.Ce ? {} : JSON.parse(Me.Ce);
            Object.assign(ee.settings, Ne);
            for (const Pe of Me.fe) delete ee.settings[Pe], Ne[Pe] = void 0;
            Pe.settingChanges.push({
              playerId: Me.Ge,
              settings: Ne
            })
          }
        }
        for (const Me of ee.Ie) {
          const ee = this.members.get(Me);
          var Ne;
          if (ee) this.members.delete(Me), Pe.removed.push({
            playerId: Me,
            name: null !== (Ne = ee.name) && void 0 !== Ne ? Ne : void 0
          })
        }
        return Pe
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = this.members.get(ee)) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : void 0
      }
      getSettings(ee) {
        var Pe;
        return null === (Pe = this.members.get(ee)) || void 0 === Pe ? void 0 : Pe.settings
      }
      getSetting(ee, Pe) {
        var Ne;
        return null === (Ne = this.members.get(ee)) || void 0 === Ne ? void 0 : Ne.settings[Pe]
      }
      clear() {
        this.members.clear()
      }
    };
    let se = {};

    function Qe(ee) {
      return se[ee]
    }
    const xe = new qe.e;

    function Re(ee) {
      return xe.add(ee)
    }

    function Le(ee) {
      xe.callEach(ee, "a roster listener")
    }(0, te.o)(ye.bb, (ee => {
      const Pe = (0, Ye.g)(ye.bb, ee);
      if (void 0 === Pe) return;
      const Ne = Pe.ge.some((ee => {
          let {
            Ge: Pe,
            Be: Ne
          } = ee;
          return null !== Ne && le.has(Pe) && le.getName(Pe) !== Ne
        })),
        {
          added: qe,
          removed: te,
          settingChanges: se
        } = le.apply(Pe),
        Qe = new Set;
      for (const Me of se)
        for (const ee in Me.settings) Qe.add(ee);
      const xe = Ne || qe.length > 0 || te.length > 0;
      (xe || Qe.has("hideNameSeed")) && function() {
        const ee = new Map;
        for (const Pe of le.ids()) {
          const Ne = le.getName(Pe),
            Me = le.getSetting(Pe, "hideNameSeed");
          void 0 !== Ne && void 0 !== Me && null !== Me && ee.set(Ne, Me)
        }
        Me.d.replaceAll(ee)
      }(), Le({
        kind: "roster",
        members: xe,
        settings: Qe
      })
    })), (0, te.o)(ye.U, (ee => {
      const Pe = (0, Ye.g)(ye.U, ee);
      if (void 0 !== Pe) {
        for (const {
            jN: ee,
            KN: Ne,
            zN: Me
          }
          of Pe) se[ee] = {
          ...se[ee],
          [Ne]: Me
        };
        Le({
          kind: "cosmetics",
          updates: Pe
        })
      }
    })), (0, te.h)((() => {
      le.clear(), se = {}, Me.d.clear(), Le({
        kind: "reset",
        resume: !1
      })
    })), (0, te.k)((() => {
      le.clear(), Le({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44072: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => We,
      f: () => ue,
      g: () => ve,
      k: () => pe
    });
    var Me = Ne(1609),
      qe = Ne(746),
      ye = Ne(99),
      Ye = Ne(7850),
      te = Ne(43666),
      le = Ne(43685),
      se = Ne(41496),
      Qe = Ne(44065),
      xe = Ne(44052),
      Re = Ne(43698),
      Le = Ne(43713);

    function me(ee) {
      let {
        deadEId: Pe,
        killerEId: Ne,
        killerLifeformType: Me,
        withItem: qe,
        killstreak: ye
      } = ee;
      return {
        killer: Ve({
          eId: Ne,
          lifeformType: Me
        }),
        victim: Ve({
          eId: Pe
        }),
        withItem: qe,
        killstreak: ye
      }
    }

    function he(ee) {
      let {
        killer: Pe,
        victim: Ne,
        withItem: Me
      } = ee;
      return {
        killer: Ve(Pe),
        victim: Ve(Ne),
        withItem: Me,
        killstreak: 0
      }
    }

    function ue(ee) {
      je && ze((() => "killed" === ee.kind ? me(ee.body) : he(ee.body)))
    }
    const He = "#2727f1",
      Xe = "#912c2c";

    function de(ee, Pe) {
      var Ne;
      return xe.f.has(ee) ? null === (Ne = xe.f.getSettings(ee)) || void 0 === Ne ? void 0 : Ne[Pe] : (0, Qe.d)(ee, Pe)
    }

    function Ve(ee) {
      var Pe, Ne, Ye, te, Qe;
      let {
        eId: Re,
        name: Le,
        colour: me,
        lifeformType: he
      } = ee;
      if (void 0 === Re || null === Re || "" === Re) {
        const ee = Le || null;
        return {
          id: null,
          shownName: ee,
          lifeformType: null === ee && null !== he && void 0 !== he ? he : null,
          colour: me || null,
          local: !1,
          realName: null
        }
      }
      const ue = String(Re),
        Ve = null === (Pe = (0, se.i)()) || void 0 === Pe ? void 0 : Pe.api,
        Fe = void 0 !== Ve && String(Ve.localId) === ue,
        Se = null !== (Ne = xe.f.getName(ue)) && void 0 !== Ne ? Ne : null,
        Ze = null !== (Ye = de(ue, "hideNameSeed")) && void 0 !== Ye ? Ye : null;
      let je = null === Se ? null : (0, Me.d)(Se, !ye.featureFlags.canSeeRealPlayerNames, Ze) || null,
        Ke = null;
      if (null === je && void 0 !== Ve) {
        const ee = Ve.getEntityType(ue);
        "Player" !== ee && (je = (0, le.g)(Ve, +ue) || null), Ke = qe.f.includes(ee) ? ee : null
      }
      return {
        id: ue,
        shownName: je,
        lifeformType: null === je && null !== (te = null !== (Qe = Ke) && void 0 !== Qe ? Qe : he) && void 0 !== te ? te : null,
        colour: me || de(ue, "killfeedColour") || (Fe ? He : Xe),
        local: Fe,
        realName: Se
      }
    }
    const Fe = 32;
    let Se = [],
      Ze = null,
      je = !1,
      Ke = !1;

    function ze(ee) {
      null === Ze ? (Se.length === Fe && Se.shift(), Se.push(ee)) : Ze(ee())
    }

    function We() {
      Ke || (Ke = !0, (0, Le.o)(Ye.sc.PlayerKilled, (ee => {
        const Pe = (0, Re.h)(ee);
        (0, Re.e)(Pe) && ze((() => me(Pe)))
      })), (0, Le.o)(Ye.sc.CustomKillfeed, (ee => {
        const Pe = (0, Re.h)(ee);
        (0, Re.e)(Pe) && (0, Re.e)(Pe.killer) && (0, Re.e)(Pe.victim) && ze((() => he(Pe)))
      })), (0, Le.h)((() => {
        Se = []
      })))
    }
    const ke = Object.freeze([0, 0, 0]),
      De = [0, 0, 0],
      Je = [0, 0, 0],
      ve = {
        kill: {
          watch(ee) {
            if (je = !0, 0 === Se.length) return Ze = ee, () => {
              je = !1, Ze = null
            };
            const Pe = setTimeout((() => {
              const Pe = Se;
              Se = [], Ze = ee;
              for (const Me of Pe) try {
                ee(Me())
              } catch (Ne) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Ne)
              }
            }), 0);
            return () => {
              clearTimeout(Pe), je = !1, Ze = null
            }
          }
        }
      },
      pe = {
        localPos() {
          const ee = (0, se.i)();
          if (null === ee) return ke;
          const Pe = ee.api.apiView;
          for (let Ne = 0; Ne < 3; Ne++) De[Ne] = te.u.localPos(Pe, 0, Ne);
          return De
        },
        targetedBlockPos() {
          const ee = (0, se.i)();
          if (null === ee || te.u.targetBlockId(ee.api.apiView, 0) === te.bd) return null;
          for (let Pe = 0; Pe < 3; Pe++) Je[Pe] = te.u.targetBlock(ee.api.apiView, 0, Pe);
          return Je
        }
      }
  },
  41098: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      d: () => qe,
      f: () => ye
    });
    const Me = 1024,
      qe = 1024 * Me;

    function ye(ee) {
      return (ee / qe).toFixed(1)
    }
  },
  44070: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      d: () => qe,
      h: () => Ye
    });
    var Me = Ne(43870);
    const qe = {
      reason: "none",
      blurToHideMs: NaN,
      lockLossToHideMs: NaN
    };
    let ye = 0;

    function Ye() {
      ye++
    }
    class te {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => ye;
        this.menus = ee, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = ee()
      }
      blurred(ee) {
        this.blurAtMs = ee
      }
      focused(ee) {
        this.focusAtMs = ee
      }
      lockChanged(ee, Pe, Ne) {
        this.lockLostAtMs = !ee && Pe ? Ne : -1, ee && (this.menusSeen = this.menus())
      }
      shown(ee) {
        this.lastShowMs = ee, this.menusSeen = this.menus()
      }
      causeAt(ee) {
        const Pe = Pe => Pe >= 0 && Pe >= this.lastShowMs && ee - Pe <= 3e3 ? ee - Pe : NaN,
          Ne = this.focusAtMs > this.blurAtMs && this.focusAtMs <= ee ? NaN : Pe(this.blurAtMs),
          Me = Pe(this.lockLostAtMs);
        let qe = "none";
        return Number.isNaN(Me) || this.menus() === this.menusSeen ? !Number.isNaN(Me) && (Number.isNaN(Ne) || this.lockLostAtMs <= this.blurAtMs) ? qe = "lock_loss_first" : Number.isNaN(Ne) || (qe = "blur") : qe = "lock_loss_menu", {
          reason: qe,
          blurToHideMs: Ne,
          lockLossToHideMs: Me
        }
      }
      listen() {
        const ee = ee => {
            this.blurred(ee.timeStamp)
          },
          Pe = ee => {
            this.focused(ee.timeStamp)
          };
        window.addEventListener("blur", ee), window.addEventListener("focus", Pe);
        const Ne = (0, Me.v)(((ee, Pe) => {
          this.lockChanged(ee, (0, Me.d)(), Pe)
        }));
        this.unlisten = () => {
          window.removeEventListener("blur", ee), window.removeEventListener("focus", Pe), Ne()
        }
      }
      stop() {
        var ee;
        null === (ee = this.unlisten) || void 0 === ee || ee.call(this), this.unlisten = null
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);