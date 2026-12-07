export const id = 230;
export const ids = [230];
export const modules = {
  45015: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      e: () => Sb
    });
    var Yb = Qb(2429);
    let Vb = !1;

    function Hb() {
      Vb = !0
    }

    function Sb() {
      Vb && (Vb = !1, (0, Yb.c)())
    }
  },
  44890: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => Ib,
      C: () => nb,
      E: () => Bb,
      F: () => Mb,
      I: () => Ob,
      M: () => pb,
      N: () => yb,
      O: () => cb,
      Q: () => jb,
      b: () => Wb,
      c: () => tb,
      g: () => eb,
      i: () => Db,
      m: () => Kb,
      q: () => Jb,
      t: () => hb,
      u: () => ob,
      y: () => Eb
    });
    var Yb = Qb(1744),
      Vb = Qb(30),
      Hb = Qb(1577),
      Sb = Qb(3789),
      rb = Qb(6832),
      fb = Qb(6805),
      mb = Qb(5510);
    let Ab, Fb = !1,
      wb = !1,
      Xb = !1,
      Gb = !1;
    const Tb = 1300,
      kb = 3e3;
    let ib = 0,
      ab = !1,
      lb = !1,
      Nb = 0;
    const sb = 2;
    let xb = !1,
      zb = !1;
    const Pb = new Set,
      gb = new Set;

    function Jb() {
      return Fb
    }

    function eb() {
      return lb
    }

    function Kb() {
      return zb
    }

    function pb() {
      return (0, Hb.D)() && !zb
    }

    function Mb(bb) {
      let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (bb !== zb) {
        zb = bb;
        for (const bb of [...gb]) bb(zb);
        Lb && cb()
      }
    }

    function ob(bb) {
      return gb.add(bb), () => {
        gb.delete(bb)
      }
    }

    function jb() {
      (0, rb.i)(Sb.t.Menu, (0, Hb.D)() ? 0 : Sb.t.Menu)
    }

    function Ib() {
      lb = !1, Nb = 0, jb(), cb()
    }

    function Eb(bb) {
      return Pb.add(bb), () => {
        Pb.delete(bb)
      }
    }

    function Ob(bb) {
      wb = !1, bb !== Fb && (Fb = bb, Gb = !1, clearTimeout(Ab), Xb = !Fb && xb, Fb ? (ab = !1, lb = !1, Nb = 0) : pb() && !xb && (lb = !0), xb = !1, Fb && !pb() && Zb(), vb(), Xb && cb())
    }

    function Bb(bb) {
      bb !== ab && (ab = bb, bb || cb())
    }

    function hb() {
      wb = !1, Gb || !0 !== (0, mb.g)() || (Gb = !0, clearTimeout(Ab), Ab = setTimeout(Cb, Tb))
    }

    function tb() {
      return (!wb || performance.now() - ib > kb) && (wb = (0, fb.K)().lockPointer(), ib = performance.now()), wb
    }

    function Cb() {
      qb() && ub() && tb()
    }

    function qb() {
      return pb() && !Fb && !ab && !(0, Yb.m)()
    }

    function ub() {
      return Xb && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, mb.d)()
    }

    function cb() {
      pb() ? qb() && !lb && ub() && tb() : Fb && !xb && Zb()
    }

    function yb() {
      lb ? (0, mb.f)() ? Ub() : Nb = sb : cb()
    }

    function Wb() {
      Nb > 0 && 0 === --Nb && Ub()
    }

    function Db() {
      Nb = 0
    }

    function Ub() {
      qb() && !0 === (0, mb.g)() && tb()
    }

    function Zb() {
      xb = !0, (0, fb.K)().unlockPointer()
    }

    function nb() {
      wb = !1, Xb = !1, Gb = !1, clearTimeout(Ab), ab = !1, lb = !1, Nb = 0, xb = !1;
      const bb = Fb;
      Fb = !1, bb && vb()
    }

    function vb() {
      for (const bb of [...Pb]) bb(Fb);
      Vb.i.YF("pointerLockUpdate", Fb)
    }
  },
  43668: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      d: () => rb,
      e: () => Fb,
      g: () => mb,
      h: () => Sb,
      i: () => Ab,
      l: () => fb
    });
    let Yb = null,
      Vb = null,
      Hb = null;

    function Sb(bb) {
      Yb = bb
    }

    function rb() {
      return Yb
    }

    function fb(bb) {
      Vb = bb
    }

    function mb() {
      return Vb
    }

    function Ab(bb) {
      Hb = bb
    }

    function Fb() {
      return Hb
    }

    function wb() {
      var bb, Lb;
      return !0 === (null === (bb = Vb) || void 0 === bb || null === (Lb = bb.currentViewer) || void 0 === Lb ? void 0 : Lb.inPlayback)
    }
  },
  45008: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Hb,
      k: () => rb
    });
    var Yb = Qb(44771),
      Vb = Qb(39482);

    function Hb(bb) {
      if (bb.queries.drawCensus() < Yb.Bb.BYTES) return null;
      const Lb = bb.memoryData(bb.scratch(), Yb.Bb.BYTES, 4, "the draw census");
      return null === Lb ? null : {
        terrainOpaque: Yb.Bb.terrainOpaque(Lb, 0),
        terrainTransparent: Yb.Bb.terrainTransparent(Lb, 0),
        terrainPack: Yb.Bb.terrainPack(Lb, 0),
        earthSky: Yb.Bb.earthSky(Lb, 0),
        skyMeshes: Yb.Bb.skyMeshes(Lb, 0),
        regular: Yb.Bb.regular(Lb, 0),
        thin: Yb.Bb.thin(Lb, 0),
        line: Yb.Bb.line(Lb, 0),
        text: Yb.Bb.text(Lb, 0),
        particles: Yb.Bb.particles(Lb, 0),
        terrainParts: Yb.Bb.terrainParts(Lb, 0),
        terrainCompiling: Yb.Bb.terrainCompiling(Lb, 0),
        ringCopiesMax: Yb.Bb.ringCopiesMax(Lb, 0),
        ringBusyWrites: Yb.Bb.ringBusyWrites(Lb, 0),
        glCalls: Yb.Bb.glCalls(Lb, 0),
        glDraws: Yb.Bb.glDraws(Lb, 0),
        glBufferBinds: Yb.Bb.glBufferBinds(Lb, 0),
        glRangeBinds: Yb.Bb.glRangeBinds(Lb, 0),
        glAttributes: Yb.Bb.glAttributes(Lb, 0),
        glUniforms: Yb.Bb.glUniforms(Lb, 0),
        glBufferWrites: Yb.Bb.glBufferWrites(Lb, 0),
        glBufferBytes: Yb.Bb.glBufferBytes(Lb, 0),
        glTextureUploads: Yb.Bb.glTextureUploads(Lb, 0),
        glTextureBytes: Yb.Bb.glTextureBytes(Lb, 0),
        glPrograms: Yb.Bb.glPrograms(Lb, 0),
        glTextureBinds: Yb.Bb.glTextureBinds(Lb, 0)
      }
    }

    function Sb(bb) {
      const {
        terrainOpaque: Lb,
        terrainTransparent: Qb,
        earthSky: Yb,
        skyMeshes: Vb,
        regular: Hb,
        thin: Sb,
        line: rb,
        text: fb,
        particles: mb
      } = bb;
      return Lb + Qb + Yb + Vb + Hb + Sb + rb + fb + mb
    }

    function rb() {
      const bb = (0, Vb.e)();
      return !0 === (null === bb || void 0 === bb ? void 0 : bb.isCoreRunning) ? function(bb) {
        const Lb = Hb(bb);
        if (null === Lb) return [];
        const {
          terrainOpaque: Qb,
          terrainTransparent: Yb,
          terrainPack: Vb,
          earthSky: rb,
          skyMeshes: fb,
          regular: mb,
          thin: Ab,
          line: Fb,
          text: wb,
          particles: Xb
        } = Lb;
        return [{
          label: "Drawn",
          value: `${Sb(Lb)}`
        }, {
          label: "Terrain",
          value: `${Qb} opaque / ${Yb} transparent (${Vb} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${mb} / ${Ab}`
        }, {
          label: "Text / Lines",
          value: `${wb} / ${Fb}`
        }, {
          label: "Sky / Particles",
          value: `${rb+fb} / ${Xb}`
        }]
      }(bb.api) : []
    }
  },
  44988: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb,
      e: () => Xb,
      i: () => Gb
    });
    var Yb = Qb(2436),
      Vb = Qb(10920),
      Hb = Qb(1583),
      Sb = Qb(39482),
      rb = Qb(44797),
      fb = Qb(44801),
      mb = Qb(44813);
    const Ab = new Hb.e;
    let Fb = !1;

    function wb(bb) {
      const Lb = (0, Sb.e)();
      return null !== Lb && +bb === Lb.api.localId
    }

    function Xb() {
      Fb || (Fb = !0, (0, mb.l)(rb.p, (bb => {
        var Lb, Qb;
        const Yb = (0, fb.g)(rb.p, bb);
        if (!(0, fb.e)(Yb)) return;
        const Hb = Yb;
        (0, Vb.c)(Hb.OL, wb) && Gb(Hb.BL, {
          icon: Hb.WV,
          level: Hb.ZV,
          displayName: null !== (Lb = Hb.hL) && void 0 !== Lb ? Lb : null,
          durationMs: null !== (Qb = Hb.DV) && void 0 !== Qb ? Qb : null
        })
      })), (0, mb.l)(rb.R, (bb => {
        const Lb = (0, fb.g)(rb.R, bb);
        if (!(0, fb.e)(Lb)) return;
        const Qb = Lb;
        (0, Vb.c)(Qb.OL, wb) && Yb.d.remove(Qb.BL)
      })), (0, mb.f)((() => {
        Yb.d.clear()
      })), (0, Vb.l)((() => {
        Yb.d.clear()
      })))
    }

    function Gb(bb, Lb) {
      Yb.d.update(bb, Lb), Ab.forEach((Lb => {
        Lb(bb)
      }))
    }
    const Tb = {
      localEffectUpdated: {
        watch: bb => Ab.add(bb)
      }
    }
  },
  44996: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab
    });
    var Yb = Qb(6817),
      Vb = Qb(6814),
      Hb = Qb(44803),
      Sb = Qb(44813);
    const rb = new Set(Yb.K),
      fb = Yb.K.map((bb => (new TextEncoder).encode(bb))),
      mb = new Map;

    function Ab(bb, Lb) {
      var Qb;
      return null === (Qb = mb.get(bb)) || void 0 === Qb ? void 0 : Qb[Lb]
    }(0, Sb.l)(Yb.$b.NewOtherEntitySettings, (bb => {
      bb.payloadKind === Vb.lc.Msgpack && fb.some((Lb => function(bb, Lb) {
        const Qb = Lb[0];
        for (let Yb = bb.indexOf(Qb); - 1 !== Yb && Yb + Lb.length <= bb.length; Yb = bb.indexOf(Qb, Yb + 1)) {
          let Qb = 1;
          for (; Qb < Lb.length && bb[Yb + Qb] === Lb[Qb];) Qb++;
          if (Qb === Lb.length) return !0
        }
        return !1
      }(bb.payload, Lb))) && function(bb) {
        if (null === bb || "object" !== typeof bb || null === bb.settings || "object" !== typeof bb.settings) return;
        const Lb = String(bb.eId),
          Qb = bb.settings;
        let Yb = mb.get(Lb);
        for (const Vb in Qb) {
          if (!rb.has(Vb)) continue;
          const bb = Qb[Vb];
          null === bb || void 0 === bb ? Yb && delete Yb[Vb] : (Yb ??= {}, Yb[Vb] = bb)
        }
        Yb && mb.set(Lb, Yb)
      }((0, Hb.b)(bb.payload))
    })), (0, Sb.f)((() => {
      mb.clear()
    }))
  },
  44985: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Xb,
      e: () => mb,
      i: () => Fb
    });
    var Yb = Qb(42688),
      Vb = Qb(2421),
      Hb = Qb(1583),
      Sb = Qb(44797),
      rb = Qb(44801),
      fb = Qb(44813);
    const mb = new Yb.d;
    let Ab = {};

    function Fb(bb) {
      return Ab[bb]
    }
    const wb = new Hb.e;

    function Xb(bb) {
      return wb.add(bb)
    }

    function Gb(bb) {
      wb.callEach(bb, "a roster listener")
    }(0, fb.l)(Sb.$, (bb => {
      const Lb = (0, rb.g)(Sb.$, bb);
      if (void 0 === Lb) return;
      const Qb = Lb.zH.some((bb => {
          let {
            PH: Lb,
            gH: Qb
          } = bb;
          return null !== Qb && mb.has(Lb) && mb.getName(Lb) !== Qb
        })),
        {
          added: Yb,
          removed: Hb,
          settingChanges: fb
        } = mb.apply(Lb),
        Ab = new Set;
      for (const Vb of fb)
        for (const bb in Vb.settings) Ab.add(bb);
      const Fb = Qb || Yb.length > 0 || Hb.length > 0;
      (Fb || Ab.has("hideNameSeed")) && function() {
        const bb = new Map;
        for (const Lb of mb.ids()) {
          const Qb = mb.getName(Lb),
            Yb = mb.getSetting(Lb, "hideNameSeed");
          void 0 !== Qb && void 0 !== Yb && null !== Yb && bb.set(Qb, Yb)
        }
        Vb.c.replaceAll(bb)
      }(), Gb({
        kind: "roster",
        members: Fb,
        settings: Ab
      })
    })), (0, fb.l)(Sb.O, (bb => {
      const Lb = (0, rb.g)(Sb.O, bb);
      if (void 0 !== Lb) {
        for (const {
            CV: bb,
            qV: Qb,
            uV: Yb
          }
          of Lb) Ab[bb] = {
          ...Ab[bb],
          [Qb]: Yb
        };
        Gb({
          kind: "cosmetics",
          updates: Lb
        })
      }
    })), (0, fb.f)((() => {
      mb.clear(), Ab = {}, Vb.c.clear(), Gb({
        kind: "reset",
        resume: !1
      })
    })), (0, fb.h)((() => {
      mb.clear(), Gb({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45e3: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => eb,
      e: () => kb,
      g: () => ob,
      h: () => jb
    });
    var Yb = Qb(1534),
      Vb = Qb(734),
      Hb = Qb(111),
      Sb = Qb(6817),
      rb = Qb(44771),
      fb = Qb(44794),
      mb = Qb(39482),
      Ab = Qb(44996),
      Fb = Qb(44985),
      wb = Qb(44801),
      Xb = Qb(44813);

    function Gb(bb) {
      let {
        deadEId: Lb,
        killerEId: Qb,
        killerLifeformType: Yb,
        withItem: Vb,
        killstreak: Hb
      } = bb;
      return {
        killer: Nb({
          eId: Qb,
          lifeformType: Yb
        }),
        victim: Nb({
          eId: Lb
        }),
        withItem: Vb,
        killstreak: Hb
      }
    }

    function Tb(bb) {
      let {
        killer: Lb,
        victim: Qb,
        withItem: Yb
      } = bb;
      return {
        killer: Nb(Lb),
        victim: Nb(Qb),
        withItem: Yb,
        killstreak: 0
      }
    }

    function kb(bb) {
      Pb && Jb((() => "killed" === bb.kind ? Gb(bb.body) : Tb(bb.body)))
    }
    const ib = "#2727f1",
      ab = "#912c2c";

    function lb(bb, Lb) {
      var Qb;
      return Fb.e.has(bb) ? null === (Qb = Fb.e.getSettings(bb)) || void 0 === Qb ? void 0 : Qb[Lb] : (0, Ab.e)(bb, Lb)
    }

    function Nb(bb) {
      var Lb, Qb, Sb, rb, Ab;
      let {
        eId: wb,
        name: Xb,
        colour: Gb,
        lifeformType: Tb
      } = bb;
      if (void 0 === wb || null === wb || "" === wb) {
        const bb = Xb || null;
        return {
          id: null,
          shownName: bb,
          lifeformType: null === bb && null !== Tb && void 0 !== Tb ? Tb : null,
          colour: Gb || null,
          local: !1,
          realName: null
        }
      }
      const kb = String(wb),
        Nb = null === (Lb = (0, mb.e)()) || void 0 === Lb ? void 0 : Lb.api,
        sb = void 0 !== Nb && String(Nb.localId) === kb,
        xb = null !== (Qb = Fb.e.getName(kb)) && void 0 !== Qb ? Qb : null,
        zb = null !== (Sb = lb(kb, "hideNameSeed")) && void 0 !== Sb ? Sb : null;
      let Pb = null === xb ? null : (0, Yb.d)(xb, !Hb.featureFlags.canSeeRealPlayerNames, zb) || null,
        gb = null;
      if (null === Pb && void 0 !== Nb) {
        const bb = Nb.getEntityType(kb);
        "Player" !== bb && (Pb = (0, fb.i)(Nb, +kb) || null), gb = Vb.l.includes(bb) ? bb : null
      }
      return {
        id: kb,
        shownName: Pb,
        lifeformType: null === Pb && null !== (rb = null !== (Ab = gb) && void 0 !== Ab ? Ab : Tb) && void 0 !== rb ? rb : null,
        colour: Gb || lb(kb, "killfeedColour") || (sb ? ib : ab),
        local: sb,
        realName: xb
      }
    }
    const sb = 32;
    let xb = [],
      zb = null,
      Pb = !1,
      gb = !1;

    function Jb(bb) {
      null === zb ? (xb.length === sb && xb.shift(), xb.push(bb)) : zb(bb())
    }

    function eb() {
      gb || (gb = !0, (0, Xb.l)(Sb.$b.PlayerKilled, (bb => {
        const Lb = (0, wb.j)(bb);
        (0, wb.e)(Lb) && Jb((() => Gb(Lb)))
      })), (0, Xb.l)(Sb.$b.CustomKillfeed, (bb => {
        const Lb = (0, wb.j)(bb);
        (0, wb.e)(Lb) && (0, wb.e)(Lb.killer) && (0, wb.e)(Lb.victim) && Jb((() => Tb(Lb)))
      })), (0, Xb.f)((() => {
        xb = []
      })))
    }
    const Kb = Object.freeze([0, 0, 0]),
      pb = [0, 0, 0],
      Mb = [0, 0, 0],
      ob = {
        kill: {
          watch(bb) {
            if (Pb = !0, 0 === xb.length) return zb = bb, () => {
              Pb = !1, zb = null
            };
            const Lb = setTimeout((() => {
              const Lb = xb;
              xb = [], zb = bb;
              for (const Yb of Lb) try {
                bb(Yb())
              } catch (Qb) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Qb)
              }
            }), 0);
            return () => {
              clearTimeout(Lb), Pb = !1, zb = null
            }
          }
        }
      },
      jb = {
        localPos() {
          const bb = (0, mb.e)();
          if (null === bb) return Kb;
          const Lb = bb.api.apiView;
          for (let Qb = 0; Qb < 3; Qb++) pb[Qb] = rb.s.localPos(Lb, 0, Qb);
          return pb
        },
        targetedBlockPos() {
          const bb = (0, mb.e)();
          if (null === bb || rb.s.targetBlockId(bb.api.apiView, 0) === rb.md) return null;
          for (let Lb = 0; Lb < 3; Lb++) Mb[Lb] = rb.s.targetBlock(bb.api.apiView, 0, Lb);
          return Mb
        }
      }
  },
  44794: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb,
      f: () => fb,
      i: () => rb
    });
    var Yb = Qb(1534),
      Vb = Qb(44771);
    const Hb = new TextDecoder,
      Sb = new TextEncoder;

    function rb(bb, Lb) {
      const Qb = bb.queries.entityName(Lb);
      if (Qb === Vb.Uc) return;
      const Sb = bb.memoryData(bb.scratch(), 4 + Qb, 4, "entity_name's answer");
      if (!Sb) return;
      const rb = Sb.getUint32(0, !0),
        fb = Hb.decode(new Uint8Array(Sb.buffer, Sb.byteOffset + 4, Qb));
      return (0, Yb.d)(fb, !1, rb === Vb.Wd ? null : rb)
    }

    function fb(bb, Lb, Qb) {
      const Yb = Sb.encode(Qb);
      if (Yb.length > Vb.Fb) return !1;
      const Hb = bb.memoryView(Uint8Array, bb.scratch(), Yb.length, "has_effect's name");
      return !!Hb && (Hb.set(Yb), 1 === bb.queries.hasEffect(Lb, Yb.length))
    }

    function mb(bb, Lb, Qb, Yb) {
      const Sb = bb.queries.blockData(Lb, Qb, Yb);
      if (Sb === Vb.Uc) return;
      const rb = bb.memoryView(Uint8Array, bb.scratch(), Sb, "block_data's answer");
      return rb ? JSON.parse(Hb.decode(rb)) : void 0
    }
  },
  44786: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $: () => Ob,
      C: () => gb,
      E: () => zb,
      G: () => pb,
      K: () => Nb,
      O: () => sb,
      S: () => kb,
      T: () => Jb,
      X: () => ob,
      Y: () => Gb,
      cb: () => ab,
      e: () => Vb,
      gb: () => ib,
      h: () => Ib,
      i: () => jb,
      ib: () => lb,
      jb: () => xb,
      k: () => Mb,
      m: () => Xb,
      o: () => Tb,
      r: () => Kb,
      t: () => Pb,
      v: () => Eb,
      z: () => eb
    });
    var Yb = Qb(3493);
    const Vb = {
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

    function Hb(bb, Lb) {
      return !ArrayBuffer.isView(bb) || bb instanceof DataView ? Array.isArray(bb) ? bb.map((bb => Lb(bb))) : bb : Array.from(bb, (bb => Lb(bb)))
    }

    function Sb(bb) {
      if ("string" !== typeof bb) return bb;
      for (let Lb = 0; Lb < bb.length; Lb++) {
        const Qb = bb.charCodeAt(Lb);
        if (Qb >= 55296 && Qb <= 57343) return fb.decode(rb.encode(bb))
      }
      return bb
    }
    const rb = new TextEncoder,
      fb = new TextDecoder;

    function mb(bb) {
      return bb
    }
    let Ab;

    function Fb(bb) {
      return null === bb || "object" !== typeof bb ? bb : [Sb(bb.policy), Sb(bb.Pm)]
    }

    function wb(bb) {
      return null === bb || "object" !== typeof bb ? bb : [Hb(bb.QL, mb), Hb(bb.sr, mb)]
    }

    function Xb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.Nm), Sb(Lb.sm)];
      var Lb
    }

    function Gb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Lb.id, Lb.sA];
      var Lb
    }

    function Tb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Lb.XL, Sb(Lb.GL), Lb.TL, Sb(Lb.aL), Lb.xL, Lb.zL, Lb.SS, Sb(Lb.rS), Sb(Lb.fS)];
      var Lb
    }

    function kb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Hb(Lb.FA, mb), Lb.wA];
      var Lb
    }

    function ib(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Hb(Lb.iA, (bb => Sb(bb))), Sb(Lb.aA), Lb.lA];
      var Lb
    }

    function ab(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Hb(Lb.uS, mb), Sb(Lb.cS), Sb(Lb.yS), Lb.WS];
      var Lb
    }

    function lb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.qV), Sb(Lb.uV)];
      var Lb
    }

    function Nb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.PA)];
      var Lb
    }

    function sb(bb) {
      return Sb(bb)
    }

    function xb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.xm), Sb(Lb.zm), Sb(Lb.policy), Sb(Lb.Pm), Hb(Lb.gm, (bb => Sb(bb)))];
      var Lb
    }

    function zb(bb) {
      return Fb(bb)
    }

    function Pb(bb) {
      return Fb(bb)
    }

    function gb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.ir)];
      var Lb
    }

    function Jb(bb) {
      return bb
    }

    function eb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.JA), Sb(Lb.eA)];
      var Lb
    }

    function Kb(bb) {
      return Sb(bb)
    }

    function pb(bb) {
      return wb(bb)
    }

    function Mb(bb) {
      return wb(bb)
    }

    function ob(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.aS)];
      var Lb
    }

    function jb(bb) {
      return (Ab ??= (0, Yb.d)().map((bb => bb.name)), Ab).map((Lb => {
        return "string" === typeof(Qb = bb[Lb]) ? Sb(Qb) : Hb(Qb, mb);
        var Qb
      }))
    }

    function Ib(bb) {
      return Sb(bb)
    }

    function Eb(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.dA), Sb(Lb.bF)];
      var Lb
    }

    function Ob(bb) {
      return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Lb.vS, Lb.RS, Lb.dS];
      var Lb
    }
  },
  11602: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(11533);
    const Vb = "Air",
      Hb = Object.freeze(new Yb.d(Vb, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42688: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor() {
        this.members = new Map
      }
      apply(bb) {
        const Lb = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Yb of bb.zH) {
          let bb = this.members.get(Yb.PH);
          if (bb || (bb = {
              name: null,
              settings: {}
            }, this.members.set(Yb.PH, bb), Lb.added.push(Yb.PH)), null !== Yb.gH && (bb.name = Yb.gH), null !== Yb.JH || Yb.eH.length > 0) {
            const Qb = null === Yb.JH ? {} : JSON.parse(Yb.JH);
            Object.assign(bb.settings, Qb);
            for (const Lb of Yb.eH) delete bb.settings[Lb], Qb[Lb] = void 0;
            Lb.settingChanges.push({
              playerId: Yb.PH,
              settings: Qb
            })
          }
        }
        for (const Yb of bb.KH) {
          const bb = this.members.get(Yb);
          var Qb;
          if (bb) this.members.delete(Yb), Lb.removed.push({
            playerId: Yb,
            name: null !== (Qb = bb.name) && void 0 !== Qb ? Qb : void 0
          })
        }
        return Lb
      }
      has(bb) {
        return this.members.has(bb)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(bb) {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = this.members.get(bb)) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : void 0
      }
      getSettings(bb) {
        var Lb;
        return null === (Lb = this.members.get(bb)) || void 0 === Lb ? void 0 : Lb.settings
      }
      getSetting(bb, Lb) {
        var Qb;
        return null === (Qb = this.members.get(bb)) || void 0 === Qb ? void 0 : Qb.settings[Lb]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);