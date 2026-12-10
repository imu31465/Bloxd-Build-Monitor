export const id = 232;
export const ids = [232];
export const modules = {
  45326: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => Es
    });
    var us = Gs(2319);
    let ns = !1;

    function cs() {
      ns = !0
    }

    function Es() {
      ns && (ns = !1, (0, us.e)())
    }
  },
  45193: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => Ss,
      D: () => hs,
      F: () => ds,
      J: () => Rs,
      L: () => Bs,
      M: () => ts,
      N: () => es,
      P: () => as,
      T: () => Ys,
      V: () => Ts,
      c: () => fs,
      f: () => Vs,
      h: () => Os,
      l: () => Ns,
      o: () => Is,
      s: () => zs,
      v: () => Ws,
      x: () => Hs
    });
    var us = Gs(1675),
      ns = Gs(25),
      cs = Gs(1490),
      Es = Gs(3853),
      Ks = Gs(7093),
      bs = Gs(7058),
      os = Gs(5776);
    let Zs, Us = !1,
      Ps = !1,
      xs = !1,
      qs = !1;
    const ks = 1300,
      Qs = 3e3;
    let Ms = 0,
      ls = !1,
      Cs = !1,
      ms = 0;
    const gs = 2;
    let rs = !1,
      Ds = !1;
    const ys = new Set,
      Fs = new Set;

    function zs() {
      return Us
    }

    function Os() {
      return Cs
    }

    function Is() {
      return Ds
    }

    function es() {
      return (0, cs.y)() && !Ds
    }

    function Bs(ss) {
      let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ss !== Ds) {
        Ds = ss;
        for (const ss of [...Fs]) ss(Ds);
        ws && Ys()
      }
    }

    function Hs(ss) {
      return Fs.add(ss), () => {
        Fs.delete(ss)
      }
    }

    function Ts() {
      (0, Ks.f)(Es.D.Menu, (0, cs.y)() ? 0 : Es.D.Menu)
    }

    function hs() {
      Cs = !1, ms = 0, Ts(), Ys()
    }

    function Ss(ss) {
      return ys.add(ss), () => {
        ys.delete(ss)
      }
    }

    function ts(ss) {
      Ps = !1, ss !== Us && (Us = ss, qs = !1, clearTimeout(Zs), xs = !Us && rs, Us ? (ls = !1, Cs = !1, ms = 0) : es() && !rs && (Cs = !0), rs = !1, Us && !es() && As(), is(), xs && Ys())
    }

    function Rs(ss) {
      ss !== ls && (ls = ss, ss || Ys())
    }

    function Ws() {
      Ps = !1, qs || !0 !== (0, os.e)() || (qs = !0, clearTimeout(Zs), Zs = setTimeout(Ls, ks))
    }

    function Vs() {
      return (!Ps || performance.now() - Ms > Qs) && (Ps = (0, bs.N)().lockPointer(), Ms = performance.now()), Ps
    }

    function Ls() {
      ps() && vs() && Vs()
    }

    function ps() {
      return es() && !Us && !ls && !(0, us.n)()
    }

    function vs() {
      return xs && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, os.b)()
    }

    function Ys() {
      es() ? ps() && !Cs && vs() && Vs() : Us && !rs && As()
    }

    function as() {
      Cs ? (0, os.d)() ? Xs() : ms = gs : Ys()
    }

    function fs() {
      ms > 0 && 0 === --ms && Xs()
    }

    function Ns() {
      ms = 0
    }

    function Xs() {
      ps() && !0 === (0, os.e)() && Vs()
    }

    function As() {
      rs = !0, (0, bs.N)().unlockPointer()
    }

    function ds() {
      Ps = !1, xs = !1, qs = !1, clearTimeout(Zs), ls = !1, Cs = !1, ms = 0, rs = !1;
      const ss = Us;
      Us = !1, ss && is()
    }

    function is() {
      for (const ss of [...ys]) ss(Us);
      ns.j.bo("pointerLockUpdate", Us)
    }
  },
  44022: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      f: () => Ks,
      h: () => Us,
      k: () => os,
      m: () => Es,
      n: () => Zs,
      r: () => bs
    });
    let us = null,
      ns = null,
      cs = null;

    function Es(ss) {
      us = ss
    }

    function Ks() {
      return us
    }

    function bs(ss) {
      ns = ss
    }

    function os() {
      return ns
    }

    function Zs(ss) {
      cs = ss
    }

    function Us() {
      return cs
    }

    function Ps() {
      var ss, ws;
      return !0 === (null === (ss = ns) || void 0 === ss || null === (ws = ss.currentViewer) || void 0 === ws ? void 0 : ws.inPlayback)
    }
  },
  45324: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      f: () => cs,
      i: () => Ks
    });
    var us = Gs(45087),
      ns = Gs(39956);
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

    function cs(ss) {
      if (ss.queries.drawCensus() < us.Db.BYTES) return null;
      const ws = ss.memoryData(ss.scratch(), us.Db.BYTES, 4, "the draw census");
      return null === ws ? null : {
        terrainOpaque: us.Db.terrainOpaque(ws, 0),
        terrainTransparent: us.Db.terrainTransparent(ws, 0),
        terrainPack: us.Db.terrainPack(ws, 0),
        earthSky: us.Db.earthSky(ws, 0),
        skyMeshes: us.Db.skyMeshes(ws, 0),
        regular: us.Db.regular(ws, 0),
        thin: us.Db.thin(ws, 0),
        line: us.Db.line(ws, 0),
        text: us.Db.text(ws, 0),
        particles: us.Db.particles(ws, 0),
        terrainParts: us.Db.terrainParts(ws, 0),
        terrainCompiling: us.Db.terrainCompiling(ws, 0),
        ringCopiesMax: us.Db.ringCopiesMax(ws, 0),
        ringBusyWrites: us.Db.ringBusyWrites(ws, 0),
        glCalls: us.Db.glCalls(ws, 0),
        glDraws: us.Db.glDraws(ws, 0),
        glBufferBinds: us.Db.glBufferBinds(ws, 0),
        glRangeBinds: us.Db.glRangeBinds(ws, 0),
        glAttributes: us.Db.glAttributes(ws, 0),
        glUniforms: us.Db.glUniforms(ws, 0),
        glBufferWrites: us.Db.glBufferWrites(ws, 0),
        glBufferBytes: us.Db.glBufferBytes(ws, 0),
        glTextureUploads: us.Db.glTextureUploads(ws, 0),
        glTextureBytes: us.Db.glTextureBytes(ws, 0),
        glPrograms: us.Db.glPrograms(ws, 0),
        glTextureBinds: us.Db.glTextureBinds(ws, 0)
      }
    }

    function Es(ss) {
      const {
        terrainOpaque: ws,
        terrainTransparent: Gs,
        earthSky: us,
        skyMeshes: ns,
        regular: cs,
        thin: Es,
        line: Ks,
        text: bs,
        particles: os
      } = ss;
      return ws + Gs + us + ns + cs + Es + Ks + bs + os
    }

    function Ks() {
      const ss = (0, ns.h)();
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isCoreRunning) ? function(ss) {
        const ws = cs(ss);
        if (null === ws) return [];
        const {
          terrainOpaque: Gs,
          terrainTransparent: us,
          terrainPack: ns,
          earthSky: Ks,
          skyMeshes: bs,
          regular: os,
          thin: Zs,
          line: Us,
          text: Ps,
          particles: xs
        } = ws;
        return [{
          label: "Drawn",
          value: `${Es(ws)}`
        }, {
          label: "Terrain",
          value: `${Gs} opaque / ${us} transparent (${ns} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${os} / ${Zs}`
        }, {
          label: "Text / Lines",
          value: `${Ps} / ${Us}`
        }, {
          label: "Sky / Particles",
          value: `${Ks+bs} / ${xs}`
        }]
      }(ss.api) : []
    }
  },
  45306: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ks,
      e: () => xs,
      h: () => qs
    });
    var us = Gs(2323),
      ns = Gs(11249),
      cs = Gs(1496),
      Es = Gs(39956),
      Ks = Gs(45108),
      bs = Gs(45112),
      os = Gs(45123);
    const Zs = new cs.c;
    let Us = !1;

    function Ps(ss) {
      const ws = (0, Es.h)();
      return null !== ws && +ss === ws.api.localId
    }

    function xs() {
      Us || (Us = !0, (0, os.o)(Ks.o, (ss => {
        var ws, Gs;
        const us = (0, bs.f)(Ks.o, ss);
        if (!(0, bs.c)(us)) return;
        const cs = us;
        (0, ns.c)(cs.zG, Ps) && qs(cs.OG, {
          icon: cs.eG,
          level: cs.TG,
          displayName: null !== (ws = cs.IG) && void 0 !== ws ? ws : null,
          durationMs: null !== (Gs = cs.HG) && void 0 !== Gs ? Gs : null
        })
      })), (0, os.o)(Ks.N, (ss => {
        const ws = (0, bs.f)(Ks.N, ss);
        if (!(0, bs.c)(ws)) return;
        const Gs = ws;
        (0, ns.c)(Gs.zG, Ps) && us.d.remove(Gs.OG)
      })), (0, os.i)((() => {
        us.d.clear()
      })), (0, ns.h)((() => {
        us.d.clear()
      })))
    }

    function qs(ss, ws) {
      us.d.update(ss, ws), Zs.forEach((ws => {
        ws(ss)
      }))
    }
    const ks = {
      localEffectUpdated: {
        watch: ss => Zs.add(ss)
      }
    }
  },
  45311: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs
    });
    var us = Gs(7080),
      ns = Gs(7073),
      cs = Gs(45114),
      Es = Gs(45123);
    const Ks = new Set(us.O),
      bs = us.O.map((ss => (new TextEncoder).encode(ss))),
      os = new Map;

    function Zs(ss, ws) {
      var Gs;
      return null === (Gs = os.get(ss)) || void 0 === Gs ? void 0 : Gs[ws]
    }(0, Es.o)(us.cc.NewOtherEntitySettings, (ss => {
      ss.payloadKind === ns.yc.Msgpack && bs.some((ws => function(ss, ws) {
        const Gs = ws[0];
        for (let us = ss.indexOf(Gs); - 1 !== us && us + ws.length <= ss.length; us = ss.indexOf(Gs, us + 1)) {
          let Gs = 1;
          for (; Gs < ws.length && ss[us + Gs] === ws[Gs];) Gs++;
          if (Gs === ws.length) return !0
        }
        return !1
      }(ss.payload, ws))) && function(ss) {
        if (null === ss || "object" !== typeof ss || null === ss.settings || "object" !== typeof ss.settings) return;
        const ws = String(ss.eId),
          Gs = ss.settings;
        let us = os.get(ws);
        for (const ns in Gs) {
          if (!Ks.has(ns)) continue;
          const ss = Gs[ns];
          null === ss || void 0 === ss ? us && delete us[ns] : (us ??= {}, us[ns] = ss)
        }
        us && os.set(ws, us)
      }((0, cs.c)(ss.payload))
    })), (0, Es.i)((() => {
      os.clear()
    }))
  },
  45299: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => xs,
      d: () => os,
      e: () => Us
    });
    var us = Gs(43068),
      ns = Gs(2314),
      cs = Gs(1496),
      Es = Gs(45108),
      Ks = Gs(45112),
      bs = Gs(45123);
    const os = new us.b;
    let Zs = {};

    function Us(ss) {
      return Zs[ss]
    }
    const Ps = new cs.c;

    function xs(ss) {
      return Ps.add(ss)
    }

    function qs(ss) {
      Ps.callEach(ss, "a roster listener")
    }(0, bs.o)(Es.V, (ss => {
      const ws = (0, Ks.f)(Es.V, ss);
      if (void 0 === ws) return;
      const Gs = ws.dc.some((ss => {
          let {
            sE: ws,
            wE: Gs
          } = ss;
          return null !== Gs && os.has(ws) && os.getName(ws) !== Gs
        })),
        {
          added: us,
          removed: cs,
          settingChanges: bs
        } = os.apply(ws),
        Zs = new Set;
      for (const ns of bs)
        for (const ss in ns.settings) Zs.add(ss);
      const Us = Gs || us.length > 0 || cs.length > 0;
      (Us || Zs.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const ws of os.ids()) {
          const Gs = os.getName(ws),
            us = os.getSetting(ws, "hideNameSeed");
          void 0 !== Gs && void 0 !== us && null !== us && ss.set(Gs, us)
        }
        ns.b.replaceAll(ss)
      }(), qs({
        kind: "roster",
        members: Us,
        settings: Zs
      })
    })), (0, bs.o)(Es.M, (ss => {
      const ws = (0, Ks.f)(Es.M, ss);
      if (void 0 !== ws) {
        for (const {
            Yu: ss,
            au: Gs,
            fu: us
          }
          of ws) Zs[ss] = {
          ...Zs[ss],
          [Gs]: us
        };
        qs({
          kind: "cosmetics",
          updates: ws
        })
      }
    })), (0, bs.i)((() => {
      os.clear(), Zs = {}, ns.b.clear(), qs({
        kind: "reset",
        resume: !1
      })
    })), (0, bs.l)((() => {
      os.clear(), qs({
        kind: "reset",
        resume: !0
      })
    }))
  },
  45316: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Os,
      f: () => Qs,
      h: () => Hs,
      k: () => Ts
    });
    var us = Gs(1454),
      ns = Gs(683),
      cs = Gs(100),
      Es = Gs(7080),
      Ks = Gs(45087),
      bs = Gs(45104),
      os = Gs(39956),
      Zs = Gs(45311),
      Us = Gs(45299),
      Ps = Gs(45112),
      xs = Gs(45123);

    function qs(ss) {
      let {
        deadEId: ws,
        killerEId: Gs,
        killerLifeformType: us,
        withItem: ns,
        killstreak: cs
      } = ss;
      return {
        killer: ms({
          eId: Gs,
          lifeformType: us
        }),
        victim: ms({
          eId: ws
        }),
        withItem: ns,
        killstreak: cs
      }
    }

    function ks(ss) {
      let {
        killer: ws,
        victim: Gs,
        withItem: us
      } = ss;
      return {
        killer: ms(ws),
        victim: ms(Gs),
        withItem: us,
        killstreak: 0
      }
    }

    function Qs(ss) {
      ys && zs((() => "killed" === ss.kind ? qs(ss.body) : ks(ss.body)))
    }
    const Ms = "#2727f1",
      ls = "#912c2c";

    function Cs(ss, ws) {
      var Gs;
      return Us.d.has(ss) ? null === (Gs = Us.d.getSettings(ss)) || void 0 === Gs ? void 0 : Gs[ws] : (0, Zs.e)(ss, ws)
    }

    function ms(ss) {
      var ws, Gs, Es, Ks, Zs;
      let {
        eId: Ps,
        name: xs,
        colour: qs,
        lifeformType: ks
      } = ss;
      if (void 0 === Ps || null === Ps || "" === Ps) {
        const ss = xs || null;
        return {
          id: null,
          shownName: ss,
          lifeformType: null === ss && null !== ks && void 0 !== ks ? ks : null,
          colour: qs || null,
          local: !1,
          realName: null
        }
      }
      const Qs = String(Ps),
        ms = null === (ws = (0, os.h)()) || void 0 === ws ? void 0 : ws.api,
        gs = void 0 !== ms && String(ms.localId) === Qs,
        rs = null !== (Gs = Us.d.getName(Qs)) && void 0 !== Gs ? Gs : null,
        Ds = null !== (Es = Cs(Qs, "hideNameSeed")) && void 0 !== Es ? Es : null;
      let ys = null === rs ? null : (0, us.c)(rs, !cs.featureFlags.canSeeRealPlayerNames, Ds) || null,
        Fs = null;
      if (null === ys && void 0 !== ms) {
        const ss = ms.getEntityType(Qs);
        "Player" !== ss && (ys = (0, bs.g)(ms, +Qs) || null), Fs = ns.h.includes(ss) ? ss : null
      }
      return {
        id: Qs,
        shownName: ys,
        lifeformType: null === ys && null !== (Ks = null !== (Zs = Fs) && void 0 !== Zs ? Zs : ks) && void 0 !== Ks ? Ks : null,
        colour: qs || Cs(Qs, "killfeedColour") || (gs ? Ms : ls),
        local: gs,
        realName: rs
      }
    }
    const gs = 32;
    let rs = [],
      Ds = null,
      ys = !1,
      Fs = !1;

    function zs(ss) {
      null === Ds ? (rs.length === gs && rs.shift(), rs.push(ss)) : Ds(ss())
    }

    function Os() {
      Fs || (Fs = !0, (0, xs.o)(Es.cc.PlayerKilled, (ss => {
        const ws = (0, Ps.i)(ss);
        (0, Ps.c)(ws) && zs((() => qs(ws)))
      })), (0, xs.o)(Es.cc.CustomKillfeed, (ss => {
        const ws = (0, Ps.i)(ss);
        (0, Ps.c)(ws) && (0, Ps.c)(ws.killer) && (0, Ps.c)(ws.victim) && zs((() => ks(ws)))
      })), (0, xs.i)((() => {
        rs = []
      })))
    }
    const Is = Object.freeze([0, 0, 0]),
      es = [0, 0, 0],
      Bs = [0, 0, 0],
      Hs = {
        kill: {
          watch(ss) {
            if (ys = !0, 0 === rs.length) return Ds = ss, () => {
              ys = !1, Ds = null
            };
            const ws = setTimeout((() => {
              const ws = rs;
              rs = [], Ds = ss;
              for (const us of ws) try {
                ss(us())
              } catch (Gs) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", Gs)
              }
            }), 0);
            return () => {
              clearTimeout(ws), ys = !1, Ds = null
            }
          }
        }
      },
      Ts = {
        localPos() {
          const ss = (0, os.h)();
          if (null === ss) return Is;
          const ws = ss.api.apiView;
          for (let Gs = 0; Gs < 3; Gs++) es[Gs] = Ks.v.localPos(ws, 0, Gs);
          return es
        },
        targetedBlockPos() {
          const ss = (0, os.h)();
          if (null === ss || Ks.v.targetBlockId(ss.api.apiView, 0) === Ks.Sc) return null;
          for (let ws = 0; ws < 3; ws++) Bs[ws] = Ks.v.targetBlock(ss.api.apiView, 0, ws);
          return Bs
        }
      }
  },
  45104: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      f: () => bs,
      g: () => Ks
    });
    var us = Gs(1454),
      ns = Gs(45087);
    const cs = new TextDecoder,
      Es = new TextEncoder;

    function Ks(ss, ws) {
      const Gs = ss.queries.entityName(ws);
      if (Gs === ns.Dc) return;
      const Es = ss.memoryData(ss.scratch(), 4 + Gs, 4, "entity_name's answer");
      if (!Es) return;
      const Ks = Es.getUint32(0, !0),
        bs = cs.decode(new Uint8Array(Es.buffer, Es.byteOffset + 4, Gs));
      return (0, us.c)(bs, !1, Ks === ns.Ud ? null : Ks)
    }

    function bs(ss, ws, Gs) {
      const us = Es.encode(Gs);
      if (us.length > ns.Eb) return !1;
      const cs = ss.memoryView(Uint8Array, ss.scratch(), us.length, "has_effect's name");
      return !!cs && (cs.set(us), 1 === ss.queries.hasEffect(ws, us.length))
    }

    function os(ss, ws, Gs, us) {
      const Es = ss.queries.blockData(ws, Gs, us);
      if (Es === ns.Dc) return;
      const Ks = ss.memoryView(Uint8Array, ss.scratch(), Es, "block_data's answer");
      return Ks ? JSON.parse(cs.decode(Ks)) : void 0
    }
  },
  45094: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Ds,
      B: () => es,
      C: () => ms,
      D: () => gs,
      G: () => Qs,
      K: () => zs,
      M: () => Hs,
      Q: () => qs,
      T: () => ts,
      X: () => ls,
      Y: () => Ms,
      Z: () => Cs,
      ab: () => rs,
      c: () => ns,
      e: () => hs,
      g: () => Ts,
      h: () => Bs,
      i: () => xs,
      l: () => ks,
      o: () => Is,
      s: () => ys,
      u: () => Ss,
      x: () => Os,
      y: () => Fs
    });
    var us = Gs(3574);
    const ns = {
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

    function cs(ss, ws) {
      return !ArrayBuffer.isView(ss) || ss instanceof DataView ? Array.isArray(ss) ? ss.map((ss => ws(ss))) : ss : Array.from(ss, (ss => ws(ss)))
    }

    function Es(ss) {
      if ("string" !== typeof ss) return ss;
      for (let ws = 0; ws < ss.length; ws++) {
        const Gs = ss.charCodeAt(ws);
        if (Gs >= 55296 && Gs <= 57343) return bs.decode(Ks.encode(ss))
      }
      return ss
    }
    const Ks = new TextEncoder,
      bs = new TextDecoder;

    function os(ss) {
      return ss
    }
    let Zs;

    function Us(ss) {
      return null === ss || "object" !== typeof ss ? ss : [Es(ss.policy), Es(ss.Gb)]
    }

    function Ps(ss) {
      return null === ss || "object" !== typeof ss ? ss : [cs(ss.un, os), cs(ss.mj, os)]
    }

    function xs(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [Es(ws.Go), Es(ws.uo)];
      var ws
    }

    function qs(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [ws.id, ws.Uj];
      var ws
    }

    function ks(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [ws.jn, Es(ws.bn), ws.Zn, Es(ws.xn), ws.Mn, ws.Cn, ws.FE, Es(ws.zE), Es(ws.OE)];
      var ws
    }

    function Qs(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [cs(ws.ab, os), ws.fb];
      var ws
    }

    function Ms(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [cs(ws.IE, (ss => Es(ss))), Es(ws.eE), ws.TE];
      var ws
    }

    function ls(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [cs(ws.gj, os), Es(ws.rj), Es(ws.Dj), ws.yj];
      var ws
    }

    function Cs(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [Es(ws.au), Es(ws.fu)];
      var ws
    }

    function ms(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [Es(ws.Ab)];
      var ws
    }

    function gs(ss) {
      return Es(ss)
    }

    function rs(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [Es(ws.Rb), Es(ws.Wb), Es(ws.policy), Es(ws.Gb), cs(ws.Vb, (ss => Es(ss)))];
      var ws
    }

    function Ds(ss) {
      return Us(ss)
    }

    function ys(ss) {
      return Us(ss)
    }

    function Fs(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [Es(ws.bb)];
      var ws
    }

    function zs(ss) {
      return ss
    }

    function Os(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [Es(ws.Mb), Es(ws.lb)];
      var ws
    }

    function Is(ss) {
      return Es(ss)
    }

    function es(ss) {
      return Ps(ss)
    }

    function Bs(ss) {
      return Ps(ss)
    }

    function Hs(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [Es(ws.tb)];
      var ws
    }

    function Ts(ss) {
      return (Zs ??= (0, us.f)().map((ss => ss.name)), Zs).map((ws => {
        return "string" === typeof(Gs = ss[ws]) ? Es(Gs) : cs(Gs, os);
        var Gs
      }))
    }

    function hs(ss) {
      return Es(ss)
    }

    function Ss(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [Es(ws.Kj), Es(ws.jj)];
      var ws
    }

    function ts(ss) {
      return null === (ws = ss) || "object" !== typeof ws ? ws : [ws.yb, ws.Fb, ws.zb];
      var ws
    }
  },
  11990: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => cs
    });
    var us = Gs(11912);
    const ns = "Air",
      cs = Object.freeze(new us.f(ns, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  43068: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    class us {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const ws = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const us of ss.dc) {
          let ss = this.members.get(us.sE);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(us.sE, ss), ws.added.push(us.sE)), null !== us.wE && (ss.name = us.wE), null !== us.GE || us.uE.length > 0) {
            const Gs = null === us.GE ? {} : JSON.parse(us.GE);
            Object.assign(ss.settings, Gs);
            for (const ws of us.uE) delete ss.settings[ws], Gs[ws] = void 0;
            ws.settingChanges.push({
              playerId: us.sE,
              settings: Gs
            })
          }
        }
        for (const us of ss.nE) {
          const ss = this.members.get(us);
          var Gs;
          if (ss) this.members.delete(us), ws.removed.push({
            playerId: us,
            name: null !== (Gs = ss.name) && void 0 !== Gs ? Gs : void 0
          })
        }
        return ws
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var ws, Gs;
        return null !== (ws = null === (Gs = this.members.get(ss)) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : void 0
      }
      getSettings(ss) {
        var ws;
        return null === (ws = this.members.get(ss)) || void 0 === ws ? void 0 : ws.settings
      }
      getSetting(ss, ws) {
        var Gs;
        return null === (Gs = this.members.get(ss)) || void 0 === Gs ? void 0 : Gs.settings[ws]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);