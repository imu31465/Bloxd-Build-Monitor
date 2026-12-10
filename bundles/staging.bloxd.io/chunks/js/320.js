export const id = 320;
export const ids = [320];
export const modules = {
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
  58474: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      packetTapSource: () => Ps
    });
    var us = Gs(2335),
      ns = Gs(45087),
      cs = Gs(7058),
      Es = Gs(45299),
      Ks = Gs(39956),
      bs = Gs(22),
      os = Gs(7073);

    function Zs(ss) {
      const ws = ss.host(),
        Gs = [],
        us = [NaN, NaN, NaN];
      let cs = Number.MAX_SAFE_INTEGER,
        Es = !1;
      if (null !== ws && void 0 !== ws && ws.isCoreRunning)
        if (ws.api.readPosition(ws.api.localId, us)) {
          Es = ws.chunks.isLoaded(us[0], us[1], us[2]);
          const ss = ws.api.apiView;
          cs = Math.max(Math.abs(ns.v.localVel(ss, 0, 0)), Math.abs(ns.v.localVel(ss, 0, 1)), Math.abs(ns.v.localVel(ss, 0, 2))), Es || Gs.push("the player's chunk isn't stored")
        } else Gs.push("the local player hasn't spawned");
      else Gs.push("no game session");
      const Ks = ss.header();
      let Zs = !0;
      if (ss.rendererBound()) {
        var Us, Ps;
        const ss = null !== (Us = null === Ks || void 0 === Ks ? void 0 : Ks.firstView) && void 0 !== Us ? Us : os.db.NotYet,
          ws = null !== (Ps = null === Ks || void 0 === Ks ? void 0 : Ks.renderPending) && void 0 !== Ps ? Ps : 0;
        ss === os.db.NotYet && (Zs = !1, Gs.push("the first view hasn't drawn")), 0 !== ws && (Zs = !1, Gs.push(`${ws} renderer jobs pending`))
      }
      const xs = Es ? 0 : 1;
      return {
        gameState: bs.e.get("gameState"),
        playerChunkReady: Es,
        pendingChunks: xs,
        pendingByQueue: {
          playerChunk: xs
        },
        sceneReady: Zs,
        notReady: Gs,
        playerPosition: us,
        playerSpeed: cs
      }
    }
    const Us = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ps(ss) {
      const ws = () => {
          const ss = (0, Ks.h)();
          return null !== ss && void 0 !== ss && ss.isCoreRunning ? ss : null
        },
        Gs = [0, 0, 0];
      return {
        loadState: () => {
          const Gs = Zs({
              host: Ks.h,
              ...ss
            }),
            us = ws(),
            [cs, Es, bs] = Gs.playerPosition;
          let os = 0;
          if (us && Number.isFinite(cs) && Number.isFinite(Es) && Number.isFinite(bs))
            for (const [ss, ws, Ks] of Us) us.chunks.isLoaded(cs + ss * ns.F, Es + ws * ns.F, bs + Ks * ns.F) || os++;
          else os = 1;
          return {
            ...Gs,
            pendingChunks: os,
            pendingByQueue: {
              ...Gs.pendingByQueue,
              toRequest: os,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var ws, Gs;
          return null !== (ws = null === (Gs = ss.header()) || void 0 === Gs ? void 0 : Gs.tickIndex) && void 0 !== ws ? ws : null
        },
        pose: () => {
          const ss = ws();
          if (null === ss || void 0 === ss || !ss.api.readPosition(ss.api.localId, Gs)) return null;
          const us = ss.api.apiView;
          return {
            p: [Gs[0], Gs[1], Gs[2]],
            h: ns.v.heading(us, 0),
            pi: ns.v.pitch(us, 0)
          }
        },
        eye: () => {
          const ss = ws();
          if (!ss) return null;
          const Gs = ss.api.apiView;
          return [ns.v.Dns(Gs, 0, 0), ns.v.Dns(Gs, 0, 1), ns.v.Dns(Gs, 0, 2)]
        },
        look: ss => {
          const Gs = ws();
          return !!Gs && (Gs.clientApi.turnCamera([ss[0], ss[1], ss[2]], 0), !0)
        },
        move: ss => {
          var Gs;
          const us = ws();
          return null !== (Gs = null === us || void 0 === us ? void 0 : us.padMove(ss.x, ss.y, ss.speed, ss.headingOffset, ss.padBits, 0)) && void 0 !== Gs && Gs
        },
        blockAt: (ss, Gs, us) => {
          const ns = ws();
          return ns ? ns.chunks.fb(ss, Gs, us) : null
        },
        roomPlayers: () => Es.d.ids().length,
        otherPlayerNames: () => {
          var ss;
          const Gs = null === (ss = ws()) || void 0 === ss ? void 0 : ss.api.localId;
          return Es.d.ids().filter((ss => +ss !== Gs)).map((ss => Es.d.getName(ss))).filter((ss => !!ss))
        },
        clientOption: ss => us.e.values[ss],
        onTicks: ss => (0, cs.B)((ws => {
          ws > 0 && ss()
        }))
      }
    }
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