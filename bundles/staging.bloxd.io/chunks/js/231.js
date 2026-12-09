export const id = 231;
export const ids = [231];
export const modules = {
  45318: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Re
    });
    var le = je(2393);
    let Me = !1;

    function ae() {
      Me = !0
    }

    function Re() {
      Me && (Me = !1, (0, le.e)())
    }
  },
  45174: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => Ce,
      F: () => Le,
      H: () => We,
      I: () => ze,
      L: () => ke,
      P: () => de,
      S: () => Ue,
      c: () => Oe,
      e: () => Ie,
      f: () => te,
      g: () => Xe,
      k: () => Be,
      m: () => ge,
      p: () => ye,
      r: () => Te,
      t: () => Je,
      w: () => qe,
      z: () => Ve
    });
    var le = je(1704),
      Me = je(28),
      ae = je(1521),
      Re = je(3845),
      ne = je(6856),
      Ye = je(6823),
      re = je(5591);
    let oe, Ke = !1,
      ie = !1,
      Ae = !1,
      we = !1;
    const fe = 1300,
      Ne = 3e3;
    let Pe = 0,
      me = !1,
      pe = !1,
      ce = 0;
    const ve = 2;
    let Se = !1,
      he = !1;
    const Ge = new Set,
      Fe = new Set;

    function ge() {
      return Ke
    }

    function te() {
      return pe
    }

    function Be() {
      return he
    }

    function ze() {
      return (0, ae.s)() && !he
    }

    function Le(ee) {
      let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ee !== he) {
        he = ee;
        for (const ee of [...Fe]) ee(he);
        Qe && de()
      }
    }

    function Te(ee) {
      return Fe.add(ee), () => {
        Fe.delete(ee)
      }
    }

    function Ue() {
      (0, ne.i)(Re.B.Menu, (0, ae.s)() ? 0 : Re.B.Menu)
    }

    function qe() {
      pe = !1, ce = 0, Ue(), de()
    }

    function Je(ee) {
      return Ge.add(ee), () => {
        Ge.delete(ee)
      }
    }

    function We(ee) {
      ie = !1, ee !== Ke && (Ke = ee, we = !1, clearTimeout(oe), Ae = !Ke && Se, Ke ? (me = !1, pe = !1, ce = 0) : ze() && !Se && (pe = !0), Se = !1, Ke && !ze() && Ee(), ue(), Ae && de())
    }

    function Ce(ee) {
      ee !== me && (me = ee, ee || de())
    }

    function ye() {
      ie = !1, we || !0 !== (0, re.h)() || (we = !0, clearTimeout(oe), oe = setTimeout(He, fe))
    }

    function Ie() {
      return (!ie || performance.now() - Pe > Ne) && (ie = (0, Ye.Q)().lockPointer(), Pe = performance.now()), ie
    }

    function He() {
      se() && be() && Ie()
    }

    function se() {
      return ze() && !Ke && !me && !(0, le.k)()
    }

    function be() {
      return Ae && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, re.e)()
    }

    function de() {
      ze() ? se() && !pe && be() && Ie() : Ke && !Se && Ee()
    }

    function ke() {
      pe ? (0, re.g)() ? xe() : ce = ve : de()
    }

    function Oe() {
      ce > 0 && 0 === --ce && xe()
    }

    function Xe() {
      ce = 0
    }

    function xe() {
      se() && !0 === (0, re.h)() && Ie()
    }

    function Ee() {
      Se = !0, (0, Ye.Q)().unlockPointer()
    }

    function Ve() {
      ie = !1, Ae = !1, we = !1, clearTimeout(oe), me = !1, pe = !1, ce = 0, Se = !1;
      const ee = Ke;
      Ke = !1, ee && ue()
    }

    function ue() {
      for (const ee of [...Ge]) ee(Ke);
      Me.i.iK("pointerLockUpdate", Ke)
    }
  },
  43967: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      d: () => ne,
      f: () => Ke,
      i: () => re,
      j: () => Re,
      m: () => oe,
      p: () => Ye
    });
    let le = null,
      Me = null,
      ae = null;

    function Re(ee) {
      le = ee
    }

    function ne() {
      return le
    }

    function Ye(ee) {
      Me = ee
    }

    function re() {
      return Me
    }

    function oe(ee) {
      ae = ee
    }

    function Ke() {
      return ae
    }

    function ie() {
      var ee, Qe;
      return !0 === (null === (ee = Me) || void 0 === ee || null === (Qe = ee.currentViewer) || void 0 === Qe ? void 0 : Qe.inPlayback)
    }
  },
  45314: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ae,
      g: () => ne
    });
    var le = je(45026),
      Me = je(39735);

    function ae(ee) {
      if (ee.queries.drawCensus() < le.zb.BYTES) return null;
      const Qe = ee.memoryData(ee.scratch(), le.zb.BYTES, 4, "the draw census");
      return null === Qe ? null : {
        terrainOpaque: le.zb.terrainOpaque(Qe, 0),
        terrainTransparent: le.zb.terrainTransparent(Qe, 0),
        terrainPack: le.zb.terrainPack(Qe, 0),
        earthSky: le.zb.earthSky(Qe, 0),
        skyMeshes: le.zb.skyMeshes(Qe, 0),
        regular: le.zb.regular(Qe, 0),
        thin: le.zb.thin(Qe, 0),
        line: le.zb.line(Qe, 0),
        text: le.zb.text(Qe, 0),
        particles: le.zb.particles(Qe, 0),
        terrainParts: le.zb.terrainParts(Qe, 0),
        terrainCompiling: le.zb.terrainCompiling(Qe, 0),
        ringCopiesMax: le.zb.ringCopiesMax(Qe, 0),
        ringBusyWrites: le.zb.ringBusyWrites(Qe, 0),
        glCalls: le.zb.glCalls(Qe, 0),
        glDraws: le.zb.glDraws(Qe, 0),
        glBufferBinds: le.zb.glBufferBinds(Qe, 0),
        glRangeBinds: le.zb.glRangeBinds(Qe, 0),
        glAttributes: le.zb.glAttributes(Qe, 0),
        glUniforms: le.zb.glUniforms(Qe, 0),
        glBufferWrites: le.zb.glBufferWrites(Qe, 0),
        glBufferBytes: le.zb.glBufferBytes(Qe, 0),
        glTextureUploads: le.zb.glTextureUploads(Qe, 0),
        glTextureBytes: le.zb.glTextureBytes(Qe, 0),
        glPrograms: le.zb.glPrograms(Qe, 0),
        glTextureBinds: le.zb.glTextureBinds(Qe, 0)
      }
    }

    function Re(ee) {
      const {
        terrainOpaque: Qe,
        terrainTransparent: je,
        earthSky: le,
        skyMeshes: Me,
        regular: ae,
        thin: Re,
        line: ne,
        text: Ye,
        particles: re
      } = ee;
      return Qe + je + le + Me + ae + Re + ne + Ye + re
    }

    function ne() {
      const ee = (0, Me.k)();
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isCoreRunning) ? function(ee) {
        const Qe = ae(ee);
        if (null === Qe) return [];
        const {
          terrainOpaque: je,
          terrainTransparent: le,
          terrainPack: Me,
          earthSky: ne,
          skyMeshes: Ye,
          regular: re,
          thin: oe,
          line: Ke,
          text: ie,
          particles: Ae
        } = Qe;
        return [{
          label: "Drawn",
          value: `${Re(Qe)}`
        }, {
          label: "Terrain",
          value: `${je} opaque / ${le} transparent (${Me} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${re} / ${oe}`
        }, {
          label: "Text / Lines",
          value: `${ie} / ${Ke}`
        }, {
          label: "Sky / Particles",
          value: `${ne+Ye} / ${Ae}`
        }]
      }(ee.api) : []
    }
  },
  45290: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => fe,
      d: () => Ae,
      h: () => we
    });
    var le = je(2402),
      Me = je(11042),
      ae = je(1529),
      Re = je(39735),
      ne = je(45057),
      Ye = je(45066),
      re = je(45080);
    const oe = new ae.b;
    let Ke = !1;

    function ie(ee) {
      const Qe = (0, Re.k)();
      return null !== Qe && +ee === Qe.api.localId
    }

    function Ae() {
      Ke || (Ke = !0, (0, re.g)(ne.k, (ee => {
        var Qe, je;
        const le = (0, Ye.c)(ne.k, ee);
        if (!(0, Ye.b)(le)) return;
        const ae = le;
        (0, Me.d)(ae.DQ, ie) && we(ae.ej, {
          icon: ae.jj,
          level: ae.Mj,
          displayName: null !== (Qe = ae.Qj) && void 0 !== Qe ? Qe : null,
          durationMs: null !== (je = ae.lj) && void 0 !== je ? je : null
        })
      })), (0, re.g)(ne.T, (ee => {
        const Qe = (0, Ye.c)(ne.T, ee);
        if (!(0, Ye.b)(Qe)) return;
        const je = Qe;
        (0, Me.d)(je.DQ, ie) && le.c.remove(je.ej)
      })), (0, re.c)((() => {
        le.c.clear()
      })), (0, Me.k)((() => {
        le.c.clear()
      })))
    }

    function we(ee, Qe) {
      le.c.update(ee, Qe), oe.forEach((Qe => {
        Qe(ee)
      }))
    }
    const fe = {
      localEffectUpdated: {
        watch: ee => oe.add(ee)
      }
    }
  },
  45299: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe
    });
    var le = je(6839),
      Me = je(6834),
      ae = je(45069),
      Re = je(45080);
    const ne = new Set(le.J),
      Ye = le.J.map((ee => (new TextEncoder).encode(ee))),
      re = new Map;

    function oe(ee, Qe) {
      var je;
      return null === (je = re.get(ee)) || void 0 === je ? void 0 : je[Qe]
    }(0, Re.g)(le.cc.NewOtherEntitySettings, (ee => {
      ee.payloadKind === Me.mc.Msgpack && Ye.some((Qe => function(ee, Qe) {
        const je = Qe[0];
        for (let le = ee.indexOf(je); - 1 !== le && le + Qe.length <= ee.length; le = ee.indexOf(je, le + 1)) {
          let je = 1;
          for (; je < Qe.length && ee[le + je] === Qe[je];) je++;
          if (je === Qe.length) return !0
        }
        return !1
      }(ee.payload, Qe))) && function(ee) {
        if (null === ee || "object" !== typeof ee || null === ee.settings || "object" !== typeof ee.settings) return;
        const Qe = String(ee.eId),
          je = ee.settings;
        let le = re.get(Qe);
        for (const Me in je) {
          if (!ne.has(Me)) continue;
          const ee = je[Me];
          null === ee || void 0 === ee ? le && delete le[Me] : (le ??= {}, le[Me] = ee)
        }
        le && re.set(Qe, le)
      }((0, ae.c)(ee.payload))
    })), (0, Re.c)((() => {
      re.clear()
    }))
  },
  45284: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ae,
      g: () => re,
      i: () => Ke
    });
    var le = je(43018),
      Me = je(2388),
      ae = je(1529),
      Re = je(45057),
      ne = je(45066),
      Ye = je(45080);
    const re = new le.b;
    let oe = {};

    function Ke(ee) {
      return oe[ee]
    }
    const ie = new ae.b;

    function Ae(ee) {
      return ie.add(ee)
    }

    function we(ee) {
      ie.callEach(ee, "a roster listener")
    }(0, Ye.g)(Re.bb, (ee => {
      const Qe = (0, ne.c)(Re.bb, ee);
      if (void 0 === Qe) return;
      const je = Qe.Ye.some((ee => {
          let {
            oe: Qe,
            Ke: je
          } = ee;
          return null !== je && re.has(Qe) && re.getName(Qe) !== je
        })),
        {
          added: le,
          removed: ae,
          settingChanges: Ye
        } = re.apply(Qe),
        oe = new Set;
      for (const Me of Ye)
        for (const ee in Me.settings) oe.add(ee);
      const Ke = je || le.length > 0 || ae.length > 0;
      (Ke || oe.has("hideNameSeed")) && function() {
        const ee = new Map;
        for (const Qe of re.ids()) {
          const je = re.getName(Qe),
            le = re.getSetting(Qe, "hideNameSeed");
          void 0 !== je && void 0 !== le && null !== le && ee.set(je, le)
        }
        Me.e.replaceAll(ee)
      }(), we({
        kind: "roster",
        members: Ke,
        settings: oe
      })
    })), (0, Ye.g)(Re.R, (ee => {
      const Qe = (0, ne.c)(Re.R, ee);
      if (void 0 !== Qe) {
        for (const {
            Tl: ee,
            Ul: je,
            ql: le
          }
          of Qe) oe[ee] = {
          ...oe[ee],
          [je]: le
        };
        we({
          kind: "cosmetics",
          updates: Qe
        })
      }
    })), (0, Ye.c)((() => {
      re.clear(), oe = {}, Me.e.clear(), we({
        kind: "reset",
        resume: !1
      })
    })), (0, Ye.f)((() => {
      re.clear(), we({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45306: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => te,
      e: () => Ne,
      h: () => Te,
      l: () => Ue
    });
    var le = je(1491),
      Me = je(718),
      ae = je(117),
      Re = je(6839),
      ne = je(45026),
      Ye = je(45049),
      re = je(39735),
      oe = je(45299),
      Ke = je(45284),
      ie = je(45066),
      Ae = je(45080);

    function we(ee) {
      let {
        deadEId: Qe,
        killerEId: je,
        killerLifeformType: le,
        withItem: Me,
        killstreak: ae
      } = ee;
      return {
        killer: ce({
          eId: je,
          lifeformType: le
        }),
        victim: ce({
          eId: Qe
        }),
        withItem: Me,
        killstreak: ae
      }
    }

    function fe(ee) {
      let {
        killer: Qe,
        victim: je,
        withItem: le
      } = ee;
      return {
        killer: ce(Qe),
        victim: ce(je),
        withItem: le,
        killstreak: 0
      }
    }

    function Ne(ee) {
      Ge && ge((() => "killed" === ee.kind ? we(ee.body) : fe(ee.body)))
    }
    const Pe = "#2727f1",
      me = "#912c2c";

    function pe(ee, Qe) {
      var je;
      return Ke.g.has(ee) ? null === (je = Ke.g.getSettings(ee)) || void 0 === je ? void 0 : je[Qe] : (0, oe.b)(ee, Qe)
    }

    function ce(ee) {
      var Qe, je, Re, ne, oe;
      let {
        eId: ie,
        name: Ae,
        colour: we,
        lifeformType: fe
      } = ee;
      if (void 0 === ie || null === ie || "" === ie) {
        const ee = Ae || null;
        return {
          id: null,
          shownName: ee,
          lifeformType: null === ee && null !== fe && void 0 !== fe ? fe : null,
          colour: we || null,
          local: !1,
          realName: null
        }
      }
      const Ne = String(ie),
        ce = null === (Qe = (0, re.k)()) || void 0 === Qe ? void 0 : Qe.api,
        ve = void 0 !== ce && String(ce.localId) === Ne,
        Se = null !== (je = Ke.g.getName(Ne)) && void 0 !== je ? je : null,
        he = null !== (Re = pe(Ne, "hideNameSeed")) && void 0 !== Re ? Re : null;
      let Ge = null === Se ? null : (0, le.e)(Se, !ae.featureFlags.canSeeRealPlayerNames, he) || null,
        Fe = null;
      if (null === Ge && void 0 !== ce) {
        const ee = ce.getEntityType(Ne);
        "Player" !== ee && (Ge = (0, Ye.f)(ce, +Ne) || null), Fe = Me.h.includes(ee) ? ee : null
      }
      return {
        id: Ne,
        shownName: Ge,
        lifeformType: null === Ge && null !== (ne = null !== (oe = Fe) && void 0 !== oe ? oe : fe) && void 0 !== ne ? ne : null,
        colour: we || pe(Ne, "killfeedColour") || (ve ? Pe : me),
        local: ve,
        realName: Se
      }
    }
    const ve = 32;
    let Se = [],
      he = null,
      Ge = !1,
      Fe = !1;

    function ge(ee) {
      null === he ? (Se.length === ve && Se.shift(), Se.push(ee)) : he(ee())
    }

    function te() {
      Fe || (Fe = !0, (0, Ae.g)(Re.cc.PlayerKilled, (ee => {
        const Qe = (0, ie.g)(ee);
        (0, ie.b)(Qe) && ge((() => we(Qe)))
      })), (0, Ae.g)(Re.cc.CustomKillfeed, (ee => {
        const Qe = (0, ie.g)(ee);
        (0, ie.b)(Qe) && (0, ie.b)(Qe.killer) && (0, ie.b)(Qe.victim) && ge((() => fe(Qe)))
      })), (0, Ae.c)((() => {
        Se = []
      })))
    }
    const Be = Object.freeze([0, 0, 0]),
      ze = [0, 0, 0],
      Le = [0, 0, 0],
      Te = {
        kill: {
          watch(ee) {
            if (Ge = !0, 0 === Se.length) return he = ee, () => {
              Ge = !1, he = null
            };
            const Qe = setTimeout((() => {
              const Qe = Se;
              Se = [], he = ee;
              for (const le of Qe) try {
                ee(le())
              } catch (je) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", je)
              }
            }), 0);
            return () => {
              clearTimeout(Qe), Ge = !1, he = null
            }
          }
        }
      },
      Ue = {
        localPos() {
          const ee = (0, re.k)();
          if (null === ee) return Be;
          const Qe = ee.api.apiView;
          for (let je = 0; je < 3; je++) ze[je] = ne.p.localPos(Qe, 0, je);
          return ze
        },
        targetedBlockPos() {
          const ee = (0, re.k)();
          if (null === ee || ne.p.targetBlockId(ee.api.apiView, 0) === ne.Oc) return null;
          for (let Qe = 0; Qe < 3; Qe++) Le[Qe] = ne.p.targetBlock(ee.api.apiView, 0, Qe);
          return Le
        }
      }
  },
  45049: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re,
      e: () => Ye,
      f: () => ne
    });
    var le = je(1491),
      Me = je(45026);
    const ae = new TextDecoder,
      Re = new TextEncoder;

    function ne(ee, Qe) {
      const je = ee.queries.entityName(Qe);
      if (je === Me.wc) return;
      const Re = ee.memoryData(ee.scratch(), 4 + je, 4, "entity_name's answer");
      if (!Re) return;
      const ne = Re.getUint32(0, !0),
        Ye = ae.decode(new Uint8Array(Re.buffer, Re.byteOffset + 4, je));
      return (0, le.e)(Ye, !1, ne === Me.Hd ? null : ne)
    }

    function Ye(ee, Qe, je) {
      const le = Re.encode(je);
      if (le.length > Me.Ab) return !1;
      const ae = ee.memoryView(Uint8Array, ee.scratch(), le.length, "has_effect's name");
      return !!ae && (ae.set(le), 1 === ee.queries.hasEffect(Qe, le.length))
    }

    function re(ee, Qe, je, le) {
      const Re = ee.queries.blockData(Qe, je, le);
      if (Re === Me.wc) return;
      const ne = ee.memoryView(Uint8Array, ee.scratch(), Re, "block_data's answer");
      return ne ? JSON.parse(ae.decode(ne)) : void 0
    }
  },
  45036: (ee, Qe, je) => {
    je.d(Qe, {
      $: () => We,
      B: () => Je,
      C: () => te,
      G: () => Fe,
      H: () => he,
      I: () => ze,
      L: () => ce,
      O: () => ve,
      R: () => Ne,
      V: () => ge,
      W: () => Te,
      X: () => we,
      db: () => me,
      e: () => Me,
      f: () => qe,
      gb: () => Pe,
      ib: () => pe,
      j: () => Ue,
      lb: () => Se,
      n: () => Le,
      r: () => Ae,
      s: () => fe,
      t: () => Be,
      x: () => Ge
    });
    var le = je(3563);
    const Me = {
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

    function ae(ee, Qe) {
      return !ArrayBuffer.isView(ee) || ee instanceof DataView ? Array.isArray(ee) ? ee.map((ee => Qe(ee))) : ee : Array.from(ee, (ee => Qe(ee)))
    }

    function Re(ee) {
      if ("string" !== typeof ee) return ee;
      for (let Qe = 0; Qe < ee.length; Qe++) {
        const je = ee.charCodeAt(Qe);
        if (je >= 55296 && je <= 57343) return Ye.decode(ne.encode(ee))
      }
      return ee
    }
    const ne = new TextEncoder,
      Ye = new TextDecoder;

    function re(ee) {
      return ee
    }
    let oe;

    function Ke(ee) {
      return null === ee || "object" !== typeof ee ? ee : [Re(ee.policy), Re(ee.Xr)]
    }

    function ie(ee) {
      return null === ee || "object" !== typeof ee ? ee : [ae(ee.Ja, re), ae(ee.DR, re)]
    }

    function Ae(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Re(Qe.Dr), Re(Qe.eo)];
      var Qe
    }

    function we(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Qe.id, Qe.dn];
      var Qe
    }

    function fe(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Qe.vj, Re(Qe.Sj), Qe.hj, Re(Qe.gj), Qe.Lj, Qe.Tj, Qe.Ao, Re(Qe.wo), Re(Qe.fo)];
      var Qe
    }

    function Ne(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [ae(Qe.xR, re), Qe.ER];
      var Qe
    }

    function Pe(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [ae(Qe.Co, (ee => Re(ee))), Re(Qe.yo), Qe.Io];
      var Qe
    }

    function me(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [ae(Qe.sr, re), Re(Qe.br), Re(Qe.dr), Qe.kr];
      var Qe
    }

    function pe(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Re(Qe.Ul), Re(Qe.ql)];
      var Qe
    }

    function ce(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Re(Qe.sR)];
      var Qe
    }

    function ve(ee) {
      return Re(ee)
    }

    function Se(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Re(Qe.Ro), Re(Qe.Yo), Re(Qe.policy), Re(Qe.Xr), ae(Qe.ro, (ee => Re(ee)))];
      var Qe
    }

    function he(ee) {
      return Ke(ee)
    }

    function Ge(ee) {
      return Ke(ee)
    }

    function Fe(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Re(Qe.Po)];
      var Qe
    }

    function ge(ee) {
      return ee
    }

    function te(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Re(Qe.Er), Re(Qe.Vr)];
      var Qe
    }

    function Be(ee) {
      return Re(ee)
    }

    function ze(ee) {
      return ie(ee)
    }

    function Le(ee) {
      return ie(ee)
    }

    function Te(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Re(Qe.oo)];
      var Qe
    }

    function Ue(ee) {
      return (oe ??= (0, le.e)().map((ee => ee.name)), oe).map((Qe => {
        return "string" === typeof(je = ee[Qe]) ? Re(je) : ae(je, re);
        var je
      }))
    }

    function qe(ee) {
      return Re(ee)
    }

    function Je(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Re(Qe.Oo), Re(Qe.Xo)];
      var Qe
    }

    function We(ee) {
      return null === (Qe = ee) || "object" !== typeof Qe ? Qe : [Qe.co, Qe.vo, Qe.ho];
      var Qe
    }
  },
  11753: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => ae
    });
    var le = je(11682);
    const Me = "Air",
      ae = Object.freeze(new le.d(Me, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43018: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Qe = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const le of ee.Ye) {
          let ee = this.members.get(le.oe);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(le.oe, ee), Qe.added.push(le.oe)), null !== le.Ke && (ee.name = le.Ke), null !== le.ie || le.Ae.length > 0) {
            const je = null === le.ie ? {} : JSON.parse(le.ie);
            Object.assign(ee.settings, je);
            for (const Qe of le.Ae) delete ee.settings[Qe], je[Qe] = void 0;
            Qe.settingChanges.push({
              playerId: le.oe,
              settings: je
            })
          }
        }
        for (const le of ee.fe) {
          const ee = this.members.get(le);
          var je;
          if (ee) this.members.delete(le), Qe.removed.push({
            playerId: le,
            name: null !== (je = ee.name) && void 0 !== je ? je : void 0
          })
        }
        return Qe
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Qe, je;
        return null !== (Qe = null === (je = this.members.get(ee)) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : void 0
      }
      getSettings(ee) {
        var Qe;
        return null === (Qe = this.members.get(ee)) || void 0 === Qe ? void 0 : Qe.settings
      }
      getSetting(ee, Qe) {
        var je;
        return null === (je = this.members.get(ee)) || void 0 === je ? void 0 : je.settings[Qe]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);