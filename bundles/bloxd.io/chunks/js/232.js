export const id = 232;
export const ids = [232];
export const modules = {
  45701: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => bt
    });
    var Lt = ht(2403);
    let Rt = !1;

    function At() {
      Rt = !0
    }

    function bt() {
      Rt && (Rt = !1, (0, Lt.b)())
    }
  },
  45553: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => Pt,
      C: () => ut,
      F: () => Et,
      J: () => Ft,
      M: () => st,
      Q: () => gt,
      R: () => Xt,
      U: () => xt,
      V: () => wt,
      X: () => Wt,
      b: () => Ht,
      e: () => vt,
      h: () => jt,
      l: () => Vt,
      m: () => lt,
      q: () => Ct,
      t: () => nt,
      x: () => dt
    });
    var Lt = ht(1702),
      Rt = ht(26),
      At = ht(1516),
      bt = ht(3914),
      Ut = ht(7160),
      Gt = ht(7131),
      et = ht(5833);
    let kt, mt = !1,
      Tt = !1,
      Ot = !1,
      rt = !1;
    const ft = 1300,
      Kt = 3e3;
    let it = 0,
      qt = !1,
      ot = !1,
      It = 0;
    const Qt = 2;
    let Yt = !1,
      Bt = !1;
    const Dt = new Set,
      Mt = new Set;

    function Ct() {
      return mt
    }

    function jt() {
      return ot
    }

    function lt() {
      return Bt
    }

    function Xt() {
      return (0, At.A)() && !Bt
    }

    function st(tt) {
      let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (tt !== Bt) {
        Bt = tt;
        for (const tt of [...Mt]) tt(Bt);
        pt && wt()
      }
    }

    function dt(tt) {
      return Mt.add(tt), () => {
        Mt.delete(tt)
      }
    }

    function Wt() {
      (0, Ut.h)(bt.w.Menu, (0, At.A)() ? 0 : bt.w.Menu)
    }

    function ut() {
      ot = !1, It = 0, Wt(), wt()
    }

    function Pt(tt) {
      return Dt.add(tt), () => {
        Dt.delete(tt)
      }
    }

    function gt(tt) {
      Tt = !1, tt !== mt && (mt = tt, rt = !1, clearTimeout(kt), Ot = !mt && Yt, mt ? (qt = !1, ot = !1, It = 0) : Xt() && !Yt && (ot = !0), Yt = !1, mt && !Xt() && zt(), St(), Ot && wt())
    }

    function Ft(tt) {
      tt !== qt && (qt = tt, tt || wt())
    }

    function nt() {
      Tt = !1, rt || !0 !== (0, et.i)() || (rt = !0, clearTimeout(kt), kt = setTimeout(Zt, ft))
    }

    function vt() {
      return (!Tt || performance.now() - it > Kt) && (Tt = (0, Gt.K)().lockPointer(), it = performance.now()), Tt
    }

    function Zt() {
      yt() && Nt() && vt()
    }

    function yt() {
      return Xt() && !mt && !qt && !(0, Lt.j)()
    }

    function Nt() {
      return Ot && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, et.c)()
    }

    function wt() {
      Xt() ? yt() && !ot && Nt() && vt() : mt && !Yt && zt()
    }

    function xt() {
      ot ? (0, et.f)() ? ct() : It = Qt : wt()
    }

    function Ht() {
      It > 0 && 0 === --It && ct()
    }

    function Vt() {
      It = 0
    }

    function ct() {
      yt() && !0 === (0, et.i)() && vt()
    }

    function zt() {
      Yt = !0, (0, Gt.K)().unlockPointer()
    }

    function Et() {
      Tt = !1, Ot = !1, rt = !1, clearTimeout(kt), qt = !1, ot = !1, It = 0, Yt = !1;
      const tt = mt;
      mt = !1, tt && St()
    }

    function St() {
      for (const tt of [...Dt]) tt(mt);
      Rt.m.bm("pointerLockUpdate", mt)
    }
  },
  44344: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt,
      h: () => Ut,
      k: () => mt,
      m: () => et,
      n: () => bt,
      q: () => kt,
      s: () => Gt
    });
    let Lt = null,
      Rt = null,
      At = null;

    function bt(tt) {
      Lt = tt
    }

    function Ut() {
      return Lt
    }

    function Gt(tt) {
      Rt = tt
    }

    function et() {
      return Rt
    }

    function kt(tt) {
      At = tt
    }

    function mt() {
      return At
    }

    function Tt() {
      var tt, pt;
      return !0 === (null === (tt = Rt) || void 0 === tt || null === (pt = tt.currentViewer) || void 0 === pt ? void 0 : pt.inPlayback)
    }
  },
  45692: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      g: () => At,
      h: () => Ut
    });
    var Lt = ht(45426),
      Rt = ht(40094);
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

    function At(tt) {
      if (tt.queries.drawCensus() < Lt.Ob.BYTES) return null;
      const pt = tt.memoryData(tt.scratch(), Lt.Ob.BYTES, 4, "the draw census");
      return null === pt ? null : {
        terrainOpaque: Lt.Ob.terrainOpaque(pt, 0),
        terrainTransparent: Lt.Ob.terrainTransparent(pt, 0),
        terrainPack: Lt.Ob.terrainPack(pt, 0),
        earthSky: Lt.Ob.earthSky(pt, 0),
        skyMeshes: Lt.Ob.skyMeshes(pt, 0),
        regular: Lt.Ob.regular(pt, 0),
        thin: Lt.Ob.thin(pt, 0),
        line: Lt.Ob.line(pt, 0),
        text: Lt.Ob.text(pt, 0),
        particles: Lt.Ob.particles(pt, 0),
        terrainParts: Lt.Ob.terrainParts(pt, 0),
        terrainCompiling: Lt.Ob.terrainCompiling(pt, 0),
        ringCopiesMax: Lt.Ob.ringCopiesMax(pt, 0),
        ringBusyWrites: Lt.Ob.ringBusyWrites(pt, 0),
        glCalls: Lt.Ob.glCalls(pt, 0),
        glDraws: Lt.Ob.glDraws(pt, 0),
        glBufferBinds: Lt.Ob.glBufferBinds(pt, 0),
        glRangeBinds: Lt.Ob.glRangeBinds(pt, 0),
        glAttributes: Lt.Ob.glAttributes(pt, 0),
        glUniforms: Lt.Ob.glUniforms(pt, 0),
        glBufferWrites: Lt.Ob.glBufferWrites(pt, 0),
        glBufferBytes: Lt.Ob.glBufferBytes(pt, 0),
        glTextureUploads: Lt.Ob.glTextureUploads(pt, 0),
        glTextureBytes: Lt.Ob.glTextureBytes(pt, 0),
        glPrograms: Lt.Ob.glPrograms(pt, 0),
        glTextureBinds: Lt.Ob.glTextureBinds(pt, 0)
      }
    }

    function bt(tt) {
      const {
        terrainOpaque: pt,
        terrainTransparent: ht,
        earthSky: Lt,
        skyMeshes: Rt,
        regular: At,
        thin: bt,
        line: Ut,
        text: Gt,
        particles: et
      } = tt;
      return pt + ht + Lt + Rt + At + bt + Ut + Gt + et
    }

    function Ut() {
      const tt = (0, Rt.k)();
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isCoreRunning) ? function(tt) {
        const pt = At(tt);
        if (null === pt) return [];
        const {
          terrainOpaque: ht,
          terrainTransparent: Lt,
          terrainPack: Rt,
          earthSky: Ut,
          skyMeshes: Gt,
          regular: et,
          thin: kt,
          line: mt,
          text: Tt,
          particles: Ot
        } = pt;
        return [{
          label: "Drawn",
          value: `${bt(pt)}`
        }, {
          label: "Terrain",
          value: `${ht} opaque / ${Lt} transparent (${Rt} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${et} / ${kt}`
        }, {
          label: "Text / Lines",
          value: `${Tt} / ${mt}`
        }, {
          label: "Sky / Particles",
          value: `${Ut+Gt} / ${Ot}`
        }]
      }(tt.api) : []
    }
  },
  45670: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ft,
      f: () => Ot,
      h: () => rt
    });
    var Lt = ht(2405),
      Rt = ht(11334),
      At = ht(1518),
      bt = ht(40094),
      Ut = ht(45445),
      Gt = ht(45451),
      et = ht(45463);
    const kt = new At.e;
    let mt = !1;

    function Tt(tt) {
      const pt = (0, bt.k)();
      return null !== pt && +tt === pt.api.localId
    }

    function Ot() {
      mt || (mt = !0, (0, et.m)(Ut.m, (tt => {
        var pt, ht;
        const Lt = (0, Gt.h)(Ut.m, tt);
        if (!(0, Gt.e)(Lt)) return;
        const At = Lt;
        (0, Rt.e)(At.Ch, Tt) && rt(At.jh, {
          icon: At.sh,
          level: At.Wh,
          displayName: null !== (pt = At.Xh) && void 0 !== pt ? pt : null,
          durationMs: null !== (ht = At.dh) && void 0 !== ht ? ht : null
        })
      })), (0, et.m)(Ut.M, (tt => {
        const pt = (0, Gt.h)(Ut.M, tt);
        if (!(0, Gt.e)(pt)) return;
        const ht = pt;
        (0, Rt.e)(ht.Ch, Tt) && Lt.c.remove(ht.jh)
      })), (0, et.f)((() => {
        Lt.c.clear()
      })), (0, Rt.n)((() => {
        Lt.c.clear()
      })))
    }

    function rt(tt, pt) {
      Lt.c.update(tt, pt), kt.forEach((pt => {
        pt(tt)
      }))
    }
    const ft = {
      localEffectUpdated: {
        watch: tt => kt.add(tt)
      }
    }
  },
  45679: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => kt
    });
    var Lt = ht(7145),
      Rt = ht(7139),
      At = ht(45455),
      bt = ht(45463);
    const Ut = new Set(Lt.R),
      Gt = Lt.R.map((tt => (new TextEncoder).encode(tt))),
      et = new Map;

    function kt(tt, pt) {
      var ht;
      return null === (ht = et.get(tt)) || void 0 === ht ? void 0 : ht[pt]
    }(0, bt.m)(Lt.wc.NewOtherEntitySettings, (tt => {
      tt.payloadKind === Rt.nc.Msgpack && Gt.some((pt => function(tt, pt) {
        const ht = pt[0];
        for (let Lt = tt.indexOf(ht); - 1 !== Lt && Lt + pt.length <= tt.length; Lt = tt.indexOf(ht, Lt + 1)) {
          let ht = 1;
          for (; ht < pt.length && tt[Lt + ht] === pt[ht];) ht++;
          if (ht === pt.length) return !0
        }
        return !1
      }(tt.payload, pt))) && function(tt) {
        if (null === tt || "object" !== typeof tt || null === tt.settings || "object" !== typeof tt.settings) return;
        const pt = String(tt.eId),
          ht = tt.settings;
        let Lt = et.get(pt);
        for (const Rt in ht) {
          if (!Ut.has(Rt)) continue;
          const tt = ht[Rt];
          null === tt || void 0 === tt ? Lt && delete Lt[Rt] : (Lt ??= {}, Lt[Rt] = tt)
        }
        Lt && et.set(pt, Lt)
      }((0, At.c)(tt.payload))
    })), (0, bt.f)((() => {
      et.clear()
    }))
  },
  45667: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ot,
      c: () => et,
      g: () => mt
    });
    var Lt = ht(43344),
      Rt = ht(2395),
      At = ht(1518),
      bt = ht(45445),
      Ut = ht(45451),
      Gt = ht(45463);
    const et = new Lt.e;
    let kt = {};

    function mt(tt) {
      return kt[tt]
    }
    const Tt = new At.e;

    function Ot(tt) {
      return Tt.add(tt)
    }

    function rt(tt) {
      Tt.callEach(tt, "a roster listener")
    }(0, Gt.m)(bt.W, (tt => {
      const pt = (0, Ut.h)(bt.W, tt);
      if (void 0 === pt) return;
      const ht = pt.NA.some((tt => {
          let {
            wA: pt,
            xA: ht
          } = tt;
          return null !== ht && et.has(pt) && et.getName(pt) !== ht
        })),
        {
          added: Lt,
          removed: At,
          settingChanges: Gt
        } = et.apply(pt),
        kt = new Set;
      for (const Rt of Gt)
        for (const tt in Rt.settings) kt.add(tt);
      const mt = ht || Lt.length > 0 || At.length > 0;
      (mt || kt.has("hideNameSeed")) && function() {
        const tt = new Map;
        for (const pt of et.ids()) {
          const ht = et.getName(pt),
            Lt = et.getSetting(pt, "hideNameSeed");
          void 0 !== ht && void 0 !== Lt && null !== Lt && tt.set(ht, Lt)
        }
        Rt.e.replaceAll(tt)
      }(), rt({
        kind: "roster",
        members: mt,
        settings: kt
      })
    })), (0, Gt.m)(bt.K, (tt => {
      const pt = (0, Ut.h)(bt.K, tt);
      if (void 0 !== pt) {
        for (const {
            xL: tt,
            HL: ht,
            VL: Lt
          }
          of pt) kt[tt] = {
          ...kt[tt],
          [ht]: Lt
        };
        rt({
          kind: "cosmetics",
          updates: pt
        })
      }
    })), (0, Gt.f)((() => {
      et.clear(), kt = {}, Rt.e.clear(), rt({
        kind: "reset",
        resume: !1
      })
    })), (0, Gt.i)((() => {
      et.clear(), rt({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45686: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => jt,
      f: () => Kt,
      g: () => dt,
      k: () => Wt
    });
    var Lt = ht(1479),
      Rt = ht(709),
      At = ht(97),
      bt = ht(7145),
      Ut = ht(45426),
      Gt = ht(45442),
      et = ht(40094),
      kt = ht(45679),
      mt = ht(45667),
      Tt = ht(45451),
      Ot = ht(45463);

    function rt(tt) {
      let {
        deadEId: pt,
        killerEId: ht,
        killerLifeformType: Lt,
        withItem: Rt,
        killstreak: At
      } = tt;
      return {
        killer: It({
          eId: ht,
          lifeformType: Lt
        }),
        victim: It({
          eId: pt
        }),
        withItem: Rt,
        killstreak: At
      }
    }

    function ft(tt) {
      let {
        killer: pt,
        victim: ht,
        withItem: Lt
      } = tt;
      return {
        killer: It(pt),
        victim: It(ht),
        withItem: Lt,
        killstreak: 0
      }
    }

    function Kt(tt) {
      Dt && Ct((() => "killed" === tt.kind ? rt(tt.body) : ft(tt.body)))
    }
    const it = "#2727f1",
      qt = "#912c2c";

    function ot(tt, pt) {
      var ht;
      return mt.c.has(tt) ? null === (ht = mt.c.getSettings(tt)) || void 0 === ht ? void 0 : ht[pt] : (0, kt.e)(tt, pt)
    }

    function It(tt) {
      var pt, ht, bt, Ut, kt;
      let {
        eId: Tt,
        name: Ot,
        colour: rt,
        lifeformType: ft
      } = tt;
      if (void 0 === Tt || null === Tt || "" === Tt) {
        const tt = Ot || null;
        return {
          id: null,
          shownName: tt,
          lifeformType: null === tt && null !== ft && void 0 !== ft ? ft : null,
          colour: rt || null,
          local: !1,
          realName: null
        }
      }
      const Kt = String(Tt),
        It = null === (pt = (0, et.k)()) || void 0 === pt ? void 0 : pt.api,
        Qt = void 0 !== It && String(It.localId) === Kt,
        Yt = null !== (ht = mt.c.getName(Kt)) && void 0 !== ht ? ht : null,
        Bt = null !== (bt = ot(Kt, "hideNameSeed")) && void 0 !== bt ? bt : null;
      let Dt = null === Yt ? null : (0, Lt.b)(Yt, !At.featureFlags.canSeeRealPlayerNames, Bt) || null,
        Mt = null;
      if (null === Dt && void 0 !== It) {
        const tt = It.getEntityType(Kt);
        "Player" !== tt && (Dt = (0, Gt.h)(It, +Kt) || null), Mt = Rt.h.includes(tt) ? tt : null
      }
      return {
        id: Kt,
        shownName: Dt,
        lifeformType: null === Dt && null !== (Ut = null !== (kt = Mt) && void 0 !== kt ? kt : ft) && void 0 !== Ut ? Ut : null,
        colour: rt || ot(Kt, "killfeedColour") || (Qt ? it : qt),
        local: Qt,
        realName: Yt
      }
    }
    const Qt = 32;
    let Yt = [],
      Bt = null,
      Dt = !1,
      Mt = !1;

    function Ct(tt) {
      null === Bt ? (Yt.length === Qt && Yt.shift(), Yt.push(tt)) : Bt(tt())
    }

    function jt() {
      Mt || (Mt = !0, (0, Ot.m)(bt.wc.PlayerKilled, (tt => {
        const pt = (0, Tt.j)(tt);
        (0, Tt.e)(pt) && Ct((() => rt(pt)))
      })), (0, Ot.m)(bt.wc.CustomKillfeed, (tt => {
        const pt = (0, Tt.j)(tt);
        (0, Tt.e)(pt) && (0, Tt.e)(pt.killer) && (0, Tt.e)(pt.victim) && Ct((() => ft(pt)))
      })), (0, Ot.f)((() => {
        Yt = []
      })))
    }
    const lt = Object.freeze([0, 0, 0]),
      Xt = [0, 0, 0],
      st = [0, 0, 0],
      dt = {
        kill: {
          watch(tt) {
            if (Dt = !0, 0 === Yt.length) return Bt = tt, () => {
              Dt = !1, Bt = null
            };
            const pt = setTimeout((() => {
              const pt = Yt;
              Yt = [], Bt = tt;
              for (const Lt of pt) try {
                tt(Lt())
              } catch (ht) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", ht)
              }
            }), 0);
            return () => {
              clearTimeout(pt), Dt = !1, Bt = null
            }
          }
        }
      },
      Wt = {
        localPos() {
          const tt = (0, et.k)();
          if (null === tt) return lt;
          const pt = tt.api.apiView;
          for (let ht = 0; ht < 3; ht++) Xt[ht] = Ut.y.localPos(pt, 0, ht);
          return Xt
        },
        targetedBlockPos() {
          const tt = (0, et.k)();
          if (null === tt || Ut.y.targetBlockId(tt.api.apiView, 0) === Ut.kd) return null;
          for (let pt = 0; pt < 3; pt++) st[pt] = Ut.y.targetBlock(tt.api.apiView, 0, pt);
          return st
        }
      }
  },
  45442: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      f: () => Gt,
      h: () => Ut
    });
    var Lt = ht(1479),
      Rt = ht(45426);
    const At = new TextDecoder,
      bt = new TextEncoder;

    function Ut(tt, pt) {
      const ht = tt.queries.entityName(pt);
      if (ht === Rt.Vc) return;
      const bt = tt.memoryData(tt.scratch(), 4 + ht, 4, "entity_name's answer");
      if (!bt) return;
      const Ut = bt.getUint32(0, !0),
        Gt = At.decode(new Uint8Array(bt.buffer, bt.byteOffset + 4, ht));
      return (0, Lt.b)(Gt, !1, Ut === Rt.ce ? null : Ut)
    }

    function Gt(tt, pt, ht) {
      const Lt = bt.encode(ht);
      if (Lt.length > Rt.Pb) return !1;
      const At = tt.memoryView(Uint8Array, tt.scratch(), Lt.length, "has_effect's name");
      return !!At && (At.set(Lt), 1 === tt.queries.hasEffect(pt, Lt.length))
    }

    function et(tt, pt, ht, Lt) {
      const bt = tt.queries.blockData(pt, ht, Lt);
      if (bt === Rt.Vc) return;
      const Ut = tt.memoryView(Uint8Array, tt.scratch(), bt, "block_data's answer");
      return Ut ? JSON.parse(At.decode(Ut)) : void 0
    }
  },
  45432: (tt, pt, ht) => {
    ht.d(pt, {
      $: () => ot,
      C: () => Xt,
      F: () => It,
      J: () => Qt,
      N: () => Kt,
      O: () => Ct,
      Q: () => dt,
      U: () => rt,
      V: () => gt,
      Y: () => qt,
      _: () => it,
      ab: () => Yt,
      c: () => Rt,
      f: () => ut,
      g: () => Wt,
      i: () => st,
      k: () => Ot,
      l: () => ft,
      m: () => lt,
      p: () => Dt,
      t: () => Pt,
      w: () => jt,
      x: () => Mt,
      y: () => Bt
    });
    var Lt = ht(3623);
    const Rt = {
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

    function At(tt, pt) {
      return !ArrayBuffer.isView(tt) || tt instanceof DataView ? Array.isArray(tt) ? tt.map((tt => pt(tt))) : tt : Array.from(tt, (tt => pt(tt)))
    }

    function bt(tt) {
      if ("string" !== typeof tt) return tt;
      for (let pt = 0; pt < tt.length; pt++) {
        const ht = tt.charCodeAt(pt);
        if (ht >= 55296 && ht <= 57343) return Gt.decode(Ut.encode(tt))
      }
      return tt
    }
    const Ut = new TextEncoder,
      Gt = new TextDecoder;

    function et(tt) {
      return tt
    }
    let kt;

    function mt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [bt(tt.policy), bt(tt.pk)]
    }

    function Tt(tt) {
      return null === tt || "object" !== typeof tt ? tt : [At(tt.hR, et), At(tt.ie, et)]
    }

    function Ot(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.Jk), bt(pt.tm)];
      var pt
    }

    function rt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [pt.id, pt.Ae];
      var pt
    }

    function ft(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [pt.GR, bt(pt.eR), pt.kR, bt(pt.fR), pt.oR, pt.IR, pt.ib, bt(pt.qb), bt(pt.ob)];
      var pt
    }

    function Kt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [At(pt.Hk, et), pt.Vk];
      var pt
    }

    function it(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [At(pt.Ib, (tt => bt(tt))), bt(pt.Qb), pt.Yb];
      var pt
    }

    function qt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [At(pt.qe, et), bt(pt.oe), bt(pt.Ie), pt.Qe];
      var pt
    }

    function ot(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.HL), bt(pt.VL)];
      var pt
    }

    function It(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.ak)];
      var pt
    }

    function Qt(tt) {
      return bt(tt)
    }

    function Yt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.vk), bt(pt.Zk), bt(pt.policy), bt(pt.pk), At(pt.yk, (tt => bt(tt)))];
      var pt
    }

    function Bt(tt) {
      return mt(tt)
    }

    function Dt(tt) {
      return mt(tt)
    }

    function Mt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.ek)];
      var pt
    }

    function Ct(tt) {
      return tt
    }

    function jt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.qk), bt(pt.Ik)];
      var pt
    }

    function lt(tt) {
      return bt(tt)
    }

    function Xt(tt) {
      return Tt(tt)
    }

    function st(tt) {
      return Tt(tt)
    }

    function dt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.nk)];
      var pt
    }

    function Wt(tt) {
      return (kt ??= (0, Lt.f)().map((tt => tt.name)), kt).map((pt => {
        return "string" === typeof(ht = tt[pt]) ? bt(ht) : At(ht, et);
        var ht
      }))
    }

    function ut(tt) {
      return bt(tt)
    }

    function Pt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [bt(pt.te), bt(pt.pe)];
      var pt
    }

    function gt(tt) {
      return null === (pt = tt) || "object" !== typeof pt ? pt : [pt.Ck, pt.jk, pt.lk];
      var pt
    }
  },
  12051: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At
    });
    var Lt = ht(11984);
    const Rt = "Air",
      At = Object.freeze(new Lt.f(Rt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43344: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    class Lt {
      constructor() {
        this.members = new Map
      }
      apply(tt) {
        const pt = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Lt of tt.NA) {
          let tt = this.members.get(Lt.wA);
          if (tt || (tt = {
              name: null,
              settings: {}
            }, this.members.set(Lt.wA, tt), pt.added.push(Lt.wA)), null !== Lt.xA && (tt.name = Lt.xA), null !== Lt.HA || Lt.VA.length > 0) {
            const ht = null === Lt.HA ? {} : JSON.parse(Lt.HA);
            Object.assign(tt.settings, ht);
            for (const pt of Lt.VA) delete tt.settings[pt], ht[pt] = void 0;
            pt.settingChanges.push({
              playerId: Lt.wA,
              settings: ht
            })
          }
        }
        for (const Lt of tt.cA) {
          const tt = this.members.get(Lt);
          var ht;
          if (tt) this.members.delete(Lt), pt.removed.push({
            playerId: Lt,
            name: null !== (ht = tt.name) && void 0 !== ht ? ht : void 0
          })
        }
        return pt
      }
      has(tt) {
        return this.members.has(tt)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(tt) {
        var pt, ht;
        return null !== (pt = null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : void 0
      }
      getSettings(tt) {
        var pt;
        return null === (pt = this.members.get(tt)) || void 0 === pt ? void 0 : pt.settings
      }
      getSetting(tt, pt) {
        var ht;
        return null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.settings[pt]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);