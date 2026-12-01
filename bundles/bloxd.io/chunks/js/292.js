export const id = 292;
export const ids = [292];
export const modules = {
  43847: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      f: () => Ne
    });
    var Be = Pe(2277);
    let fe = !1;

    function Ee() {
      fe = !0
    }

    function Ne() {
      fe && (fe = !1, (0, Be.c)())
    }
  },
  43698: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => Ge,
      D: () => le,
      H: () => je,
      L: () => ye,
      O: () => we,
      R: () => Ve,
      V: () => oe,
      X: () => He,
      Z: () => xe,
      bb: () => Xe,
      c: () => qe,
      g: () => Ce,
      k: () => Ae,
      n: () => ze,
      r: () => ae,
      s: () => ne,
      t: () => Le,
      x: () => Je
    });
    var Be = Pe(1646),
      fe = Pe(26),
      Ee = Pe(1465),
      Ne = Pe(3501),
      Qe = Pe(5964),
      Fe = Pe(5934),
      ge = Pe(4895);
    let Ue, Ke = !1,
      ke = !1,
      ie = !1,
      de = !1;
    const me = 1300,
      Oe = 3e3;
    let Re = 0,
      ue = !1,
      Ze = !1,
      Se = 0;
    const re = 2;
    let Ie = !1,
      De = !1;
    const be = new Set,
      ve = new Set;

    function ne() {
      return Ke
    }

    function Ae() {
      return Ze
    }

    function ae() {
      return De
    }

    function oe() {
      return (0, Ee.z)() && !De
    }

    function we(ee) {
      let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ee !== De) {
        De = ee;
        for (const ee of [...ve]) ee(De);
        Me && xe()
      }
    }

    function Je(ee) {
      return ve.add(ee), () => {
        ve.delete(ee)
      }
    }

    function Xe() {
      (0, Qe.h)(Ne.A.Menu, (0, Ee.z)() ? 0 : Ne.A.Menu)
    }

    function le() {
      Ze = !1, Se = 0, Xe(), xe()
    }

    function Ge(ee) {
      return be.add(ee), () => {
        be.delete(ee)
      }
    }

    function Ve(ee) {
      ke = !1, ee !== Ke && (Ke = ee, de = !1, clearTimeout(Ue), ie = !Ke && Ie, Ke ? (ue = !1, Ze = !1, Se = 0) : oe() && !Ie && (Ze = !0), Ie = !1, Ke && !oe() && ce(), se(), ie && xe())
    }

    function ye(ee) {
      ee !== ue && (ue = ee, ee || xe())
    }

    function Le() {
      ke = !1, de || !0 !== (0, ge.i)() || (de = !0, clearTimeout(Ue), Ue = setTimeout(We, me))
    }

    function Ce() {
      return (!ke || performance.now() - Re > Oe) && (ke = (0, Fe.G)().lockPointer(), Re = performance.now()), ke
    }

    function We() {
      Ye() && Te() && Ce()
    }

    function Ye() {
      return oe() && !Ke && !ue && !(0, Be.j)()
    }

    function Te() {
      return ie && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, ge.e)()
    }

    function xe() {
      oe() ? Ye() && !Ze && Te() && Ce() : Ke && !Ie && ce()
    }

    function He() {
      Ze ? (0, ge.f)() ? pe() : Se = re : xe()
    }

    function qe() {
      Se > 0 && 0 === --Se && pe()
    }

    function ze() {
      Se = 0
    }

    function pe() {
      Ye() && !0 === (0, ge.i)() && Ce()
    }

    function ce() {
      Ie = !0, (0, Fe.G)().unlockPointer()
    }

    function je() {
      ke = !1, ie = !1, de = !1, clearTimeout(Ue), ue = !1, Ze = !1, Se = 0, Ie = !1;
      const ee = Ke;
      Ke = !1, ee && se()
    }

    function se() {
      for (const ee of [...be]) ee(Ke);
      fe.i.cU("pointerLockUpdate", Ke)
    }
  },
  43683: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke,
      g: () => Qe,
      k: () => Ke,
      m: () => ge,
      p: () => Ne,
      q: () => Ue,
      t: () => Fe
    });
    let Be = null,
      fe = null,
      Ee = null;

    function Ne(ee) {
      Be = ee
    }

    function Qe() {
      return Be
    }

    function Fe(ee) {
      fe = ee
    }

    function ge() {
      return fe
    }

    function Ue(ee) {
      Ee = ee
    }

    function Ke() {
      return Ee
    }

    function ke() {
      var ee, Me;
      return !0 === (null === (ee = fe) || void 0 === ee || null === (Me = ee.currentViewer) || void 0 === Me ? void 0 : Me.inPlayback)
    }
  },
  43842: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      f: () => Ee,
      g: () => Qe
    });
    var Be = Pe(43585),
      fe = Pe(38712);

    function Ee(ee) {
      if (ee.queries.drawCensus() < Be.Db.BYTES) return null;
      const Me = ee.memoryData(ee.scratch(), Be.Db.BYTES, 4, "the draw census");
      return null === Me ? null : {
        terrainOpaque: Be.Db.terrainOpaque(Me, 0),
        terrainTransparent: Be.Db.terrainTransparent(Me, 0),
        terrainPack: Be.Db.terrainPack(Me, 0),
        earthSky: Be.Db.earthSky(Me, 0),
        skyMeshes: Be.Db.skyMeshes(Me, 0),
        regular: Be.Db.regular(Me, 0),
        thin: Be.Db.thin(Me, 0),
        line: Be.Db.line(Me, 0),
        text: Be.Db.text(Me, 0),
        particles: Be.Db.particles(Me, 0),
        terrainParts: Be.Db.terrainParts(Me, 0),
        terrainCompiling: Be.Db.terrainCompiling(Me, 0),
        ringCopiesMax: Be.Db.ringCopiesMax(Me, 0),
        ringBusyWrites: Be.Db.ringBusyWrites(Me, 0),
        glCalls: Be.Db.glCalls(Me, 0),
        glDraws: Be.Db.glDraws(Me, 0),
        glBufferBinds: Be.Db.glBufferBinds(Me, 0),
        glRangeBinds: Be.Db.glRangeBinds(Me, 0),
        glAttributes: Be.Db.glAttributes(Me, 0),
        glUniforms: Be.Db.glUniforms(Me, 0),
        glBufferWrites: Be.Db.glBufferWrites(Me, 0),
        glBufferBytes: Be.Db.glBufferBytes(Me, 0),
        glTextureUploads: Be.Db.glTextureUploads(Me, 0),
        glTextureBytes: Be.Db.glTextureBytes(Me, 0),
        glPrograms: Be.Db.glPrograms(Me, 0),
        glTextureBinds: Be.Db.glTextureBinds(Me, 0)
      }
    }

    function Ne(ee) {
      const {
        terrainOpaque: Me,
        terrainTransparent: Pe,
        earthSky: Be,
        skyMeshes: fe,
        regular: Ee,
        thin: Ne,
        line: Qe,
        text: Fe,
        particles: ge
      } = ee;
      return Me + Pe + Be + fe + Ee + Ne + Qe + Fe + ge
    }

    function Qe() {
      const ee = (0, fe.e)();
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isCoreRunning) ? function(ee) {
        const Me = Ee(ee);
        if (null === Me) return [];
        const {
          terrainOpaque: Pe,
          terrainTransparent: Be,
          terrainPack: fe,
          earthSky: Qe,
          skyMeshes: Fe,
          regular: ge,
          thin: Ue,
          line: Ke,
          text: ke,
          particles: ie
        } = Me;
        return [{
          label: "Drawn",
          value: `${Ne(Me)}`
        }, {
          label: "Terrain",
          value: `${Pe} opaque / ${Be} transparent (${fe} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${ge} / ${Ue}`
        }, {
          label: "Text / Lines",
          value: `${ke} / ${Ke}`
        }, {
          label: "Sky / Particles",
          value: `${Qe+Fe} / ${ie}`
        }]
      }(ee.api) : []
    }
  },
  43827: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => de,
      e: () => ke,
      i: () => ie
    });
    var Be = Pe(2279),
      fe = Pe(1467),
      Ee = Pe(38712),
      Ne = Pe(43609),
      Qe = Pe(43611),
      Fe = Pe(43622);
    const ge = new fe.c;
    let Ue = !1;

    function Ke(ee) {
      const Me = (0, Ee.e)();
      return null !== Me && +ee === Me.api.localId
    }

    function ke() {
      Ue || (Ue = !0, (0, Fe.j)(Ne.n, (ee => {
        var Me, Pe;
        const Be = (0, Qe.g)(Ne.n, ee);
        if (!(0, Qe.e)(Be)) return;
        const fe = Be;
        Ke(fe.Ue) && ie(fe.Ke, {
          icon: fe.ie,
          level: fe.Oe,
          displayName: null !== (Me = fe.ke) && void 0 !== Me ? Me : null,
          durationMs: null !== (Pe = fe.de) && void 0 !== Pe ? Pe : null
        })
      })), (0, Fe.j)(Ne.P, (ee => {
        const Me = (0, Qe.g)(Ne.P, ee);
        if (!(0, Qe.e)(Me)) return;
        const Pe = Me;
        Ke(Pe.Ue) && Be.c.remove(Pe.Ke)
      })), (0, Fe.f)((() => {
        Be.c.clear()
      })))
    }

    function ie(ee, Me) {
      Be.c.update(ee, Me), ge.forEach((Me => {
        Me(ee)
      }))
    }
    const de = {
      localEffectUpdated: {
        watch: ee => ge.add(ee)
      }
    }
  },
  43831: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue
    });
    var Be = Pe(5949),
      fe = Pe(5944),
      Ee = Pe(43613),
      Ne = Pe(43622);
    const Qe = new Set(Be.K),
      Fe = Be.K.map((ee => (new TextEncoder).encode(ee))),
      ge = new Map;

    function Ue(ee, Me) {
      var Pe;
      return null === (Pe = ge.get(ee)) || void 0 === Pe ? void 0 : Pe[Me]
    }(0, Ne.j)(Be.kc.NewOtherEntitySettings, (ee => {
      ee.payloadKind === fe.dc.Msgpack && Fe.some((Me => function(ee, Me) {
        const Pe = Me[0];
        for (let Be = ee.indexOf(Pe); - 1 !== Be && Be + Me.length <= ee.length; Be = ee.indexOf(Pe, Be + 1)) {
          let Pe = 1;
          for (; Pe < Me.length && ee[Be + Pe] === Me[Pe];) Pe++;
          if (Pe === Me.length) return !0
        }
        return !1
      }(ee.payload, Me))) && function(ee) {
        if (null === ee || "object" !== typeof ee || null === ee.settings || "object" !== typeof ee.settings) return;
        const Me = String(ee.eId),
          Pe = ee.settings;
        let Be = ge.get(Me);
        for (const fe in Pe) {
          if (!Qe.has(fe)) continue;
          const ee = Pe[fe];
          null === ee || void 0 === ee ? Be && delete Be[fe] : (Be ??= {}, Be[fe] = ee)
        }
        Be && ge.set(Me, Be)
      }((0, Ee.c)(ee.payload))
    })), (0, Ne.f)((() => {
      ge.clear()
    }))
  },
  43822: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ie,
      g: () => ge,
      j: () => Ke
    });
    var Be = Pe(41586),
      fe = Pe(2273),
      Ee = Pe(1467),
      Ne = Pe(43609),
      Qe = Pe(43611),
      Fe = Pe(43622);
    const ge = new Be.e;
    let Ue = {};

    function Ke(ee) {
      return Ue[ee]
    }
    const ke = new Ee.c;

    function ie(ee) {
      return ke.add(ee)
    }

    function de(ee) {
      ke.callEach(ee, "a roster listener")
    }(0, Fe.j)(Ne.W, (ee => {
      const Me = (0, Qe.g)(Ne.W, ee);
      if (void 0 === Me) return;
      const Pe = Me.Ze.some((ee => {
          let {
            Se: Me,
            Ie: Pe
          } = ee;
          return null !== Pe && ge.has(Me) && ge.getName(Me) !== Pe
        })),
        {
          added: Be,
          removed: Ee,
          settingChanges: Fe
        } = ge.apply(Me),
        Ue = new Set;
      for (const fe of Fe)
        for (const ee in fe.settings) Ue.add(ee);
      const Ke = Pe || Be.length > 0 || Ee.length > 0;
      (Ke || Ue.has("hideNameSeed")) && function() {
        const ee = new Map;
        for (const Me of ge.ids()) {
          const Pe = ge.getName(Me),
            Be = ge.getSetting(Me, "hideNameSeed");
          void 0 !== Pe && void 0 !== Be && null !== Be && ee.set(Pe, Be)
        }
        fe.c.replaceAll(ee)
      }(), de({
        kind: "roster",
        members: Ke,
        settings: Ue
      })
    })), (0, Fe.j)(Ne.M, (ee => {
      const Me = (0, Qe.g)(Ne.M, ee);
      if (void 0 !== Me) {
        for (const {
            XE: ee,
            lE: Pe,
            GE: Be
          }
          of Me) Ue[ee] = {
          ...Ue[ee],
          [Pe]: Be
        };
        de({
          kind: "cosmetics",
          updates: Me
        })
      }
    })), (0, Fe.f)((() => {
      ge.clear(), Ue = {}, fe.c.clear(), de({
        kind: "reset"
      })
    })), (0, Fe.h)((() => {
      ge.clear(), de({
        kind: "reset"
      })
    }))
  },
  43834: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ae,
      f: () => Oe,
      j: () => Je,
      k: () => Xe
    });
    var Be = Pe(1433),
      fe = Pe(659),
      Ee = Pe(105),
      Ne = Pe(5949),
      Qe = Pe(43585),
      Fe = Pe(43607),
      ge = Pe(38712),
      Ue = Pe(43831),
      Ke = Pe(43822),
      ke = Pe(43611),
      ie = Pe(43622);

    function de(ee) {
      let {
        deadEId: Me,
        killerEId: Pe,
        killerLifeformType: Be,
        withItem: fe,
        killstreak: Ee
      } = ee;
      return {
        killer: Se({
          eId: Pe,
          lifeformType: Be
        }),
        victim: Se({
          eId: Me
        }),
        withItem: fe,
        killstreak: Ee
      }
    }

    function me(ee) {
      let {
        killer: Me,
        victim: Pe,
        withItem: Be
      } = ee;
      return {
        killer: Se(Me),
        victim: Se(Pe),
        withItem: Be,
        killstreak: 0
      }
    }

    function Oe(ee) {
      be && ne((() => "killed" === ee.kind ? de(ee.body) : me(ee.body)))
    }
    const Re = "#2727f1",
      ue = "#912c2c";

    function Ze(ee, Me) {
      var Pe;
      return Ke.g.has(ee) ? null === (Pe = Ke.g.getSettings(ee)) || void 0 === Pe ? void 0 : Pe[Me] : (0, Ue.b)(ee, Me)
    }

    function Se(ee) {
      var Me, Pe, Ne, Qe, Ue;
      let {
        eId: ke,
        name: ie,
        colour: de,
        lifeformType: me
      } = ee;
      if (void 0 === ke || null === ke || "" === ke) {
        const ee = ie || null;
        return {
          id: null,
          shownName: ee,
          lifeformType: null === ee && null !== me && void 0 !== me ? me : null,
          colour: de || null,
          local: !1,
          realName: null
        }
      }
      const Oe = String(ke),
        Se = null === (Me = (0, ge.e)()) || void 0 === Me ? void 0 : Me.api,
        re = void 0 !== Se && String(Se.localId) === Oe,
        Ie = null !== (Pe = Ke.g.getName(Oe)) && void 0 !== Pe ? Pe : null,
        De = null !== (Ne = Ze(Oe, "hideNameSeed")) && void 0 !== Ne ? Ne : null;
      let be = null === Ie ? null : (0, Be.d)(Ie, !Ee.featureFlags.canSeeRealPlayerNames, De) || null,
        ve = null;
      if (null === be && void 0 !== Se) {
        const ee = Se.getEntityType(Oe);
        "Player" !== ee && (be = (0, Fe.h)(Se, +Oe) || null), ve = fe.g.includes(ee) ? ee : null
      }
      return {
        id: Oe,
        shownName: be,
        lifeformType: null === be && null !== (Qe = null !== (Ue = ve) && void 0 !== Ue ? Ue : me) && void 0 !== Qe ? Qe : null,
        colour: de || Ze(Oe, "killfeedColour") || (re ? Re : ue),
        local: re,
        realName: Ie
      }
    }
    const re = 32;
    let Ie = [],
      De = null,
      be = !1,
      ve = !1;

    function ne(ee) {
      null === De ? (Ie.length === re && Ie.shift(), Ie.push(ee)) : De(ee())
    }

    function Ae() {
      ve || (ve = !0, (0, ie.j)(Ne.kc.PlayerKilled, (ee => {
        const Me = (0, ke.j)(ee);
        (0, ke.e)(Me) && ne((() => de(Me)))
      })), (0, ie.j)(Ne.kc.CustomKillfeed, (ee => {
        const Me = (0, ke.j)(ee);
        (0, ke.e)(Me) && (0, ke.e)(Me.killer) && (0, ke.e)(Me.victim) && ne((() => me(Me)))
      })), (0, ie.f)((() => {
        Ie = []
      })))
    }
    const ae = Object.freeze([0, 0, 0]),
      oe = [0, 0, 0],
      we = [0, 0, 0],
      Je = {
        kill: {
          watch(ee) {
            if (be = !0, 0 === Ie.length) return De = ee, () => {
              be = !1, De = null
            };
            const Me = setTimeout((() => {
              const Me = Ie;
              Ie = [], De = ee;
              for (const Be of Me) try {
                ee(Be())
              } catch (Pe) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Pe)
              }
            }), 0);
            return () => {
              clearTimeout(Me), be = !1, De = null
            }
          }
        }
      },
      Xe = {
        localPos() {
          const ee = (0, ge.e)();
          if (null === ee) return ae;
          const Me = ee.api.apiView;
          for (let Pe = 0; Pe < 3; Pe++) oe[Pe] = Qe.y.localPos(Me, 0, Pe);
          return oe
        },
        targetedBlockPos() {
          const ee = (0, ge.e)();
          if (null === ee || Qe.y.targetBlockId(ee.api.apiView, 0) === Qe.Vc) return null;
          for (let Me = 0; Me < 3; Me++) we[Me] = Qe.y.targetBlock(ee.api.apiView, 0, Me);
          return we
        }
      }
  },
  41586: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    class Be {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Me = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Be of ee.Ze) {
          let ee = this.members.get(Be.Se);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(Be.Se, ee), Me.added.push(Be.Se)), null !== Be.Ie && (ee.name = Be.Ie), null !== Be.De || Be.ne.length > 0) {
            const Pe = null === Be.De ? {} : JSON.parse(Be.De);
            Object.assign(ee.settings, Pe);
            for (const Me of Be.ne) delete ee.settings[Me], Pe[Me] = void 0;
            Me.settingChanges.push({
              playerId: Be.Se,
              settings: Pe
            })
          }
        }
        for (const Be of ee.Ae) {
          const ee = this.members.get(Be);
          var Pe;
          if (ee) this.members.delete(Be), Me.removed.push({
            playerId: Be,
            name: null !== (Pe = ee.name) && void 0 !== Pe ? Pe : void 0
          })
        }
        return Me
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Me, Pe;
        return null !== (Me = null === (Pe = this.members.get(ee)) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : void 0
      }
      getSettings(ee) {
        var Me;
        return null === (Me = this.members.get(ee)) || void 0 === Me ? void 0 : Me.settings
      }
      getSetting(ee, Me) {
        var Pe;
        return null === (Pe = this.members.get(ee)) || void 0 === Pe ? void 0 : Pe.settings[Me]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);