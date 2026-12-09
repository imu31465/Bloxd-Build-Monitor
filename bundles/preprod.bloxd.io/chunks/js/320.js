export const id = 320;
export const ids = [320];
export const modules = {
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
  58763: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      packetTapSource: () => Tt
    });
    var Lt = ht(2419),
      Rt = ht(45426),
      At = ht(7131),
      bt = ht(45667),
      Ut = ht(40094),
      Gt = ht(22),
      et = ht(7139);

    function kt(tt) {
      const pt = tt.host(),
        ht = [],
        Lt = [NaN, NaN, NaN];
      let At = Number.MAX_SAFE_INTEGER,
        bt = !1;
      if (null !== pt && void 0 !== pt && pt.isCoreRunning)
        if (pt.api.readPosition(pt.api.localId, Lt)) {
          bt = pt.chunks.isLoaded(Lt[0], Lt[1], Lt[2]);
          const tt = pt.api.apiView;
          At = Math.max(Math.abs(Rt.y.localVel(tt, 0, 0)), Math.abs(Rt.y.localVel(tt, 0, 1)), Math.abs(Rt.y.localVel(tt, 0, 2))), bt || ht.push("the player's chunk isn't stored")
        } else ht.push("the local player hasn't spawned");
      else ht.push("no game session");
      const Ut = tt.header();
      let kt = !0;
      if (tt.rendererBound()) {
        var mt, Tt;
        const tt = null !== (mt = null === Ut || void 0 === Ut ? void 0 : Ut.firstView) && void 0 !== mt ? mt : et.X.NotYet,
          pt = null !== (Tt = null === Ut || void 0 === Ut ? void 0 : Ut.renderPending) && void 0 !== Tt ? Tt : 0;
        tt === et.X.NotYet && (kt = !1, ht.push("the first view hasn't drawn")), 0 !== pt && (kt = !1, ht.push(`${pt} renderer jobs pending`))
      }
      const Ot = bt ? 0 : 1;
      return {
        gameState: Gt.b.get("gameState"),
        playerChunkReady: bt,
        pendingChunks: Ot,
        pendingByQueue: {
          playerChunk: Ot
        },
        sceneReady: kt,
        notReady: ht,
        playerPosition: Lt,
        playerSpeed: At
      }
    }
    const mt = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Tt(tt) {
      const pt = () => {
          const tt = (0, Ut.k)();
          return null !== tt && void 0 !== tt && tt.isCoreRunning ? tt : null
        },
        ht = [0, 0, 0];
      return {
        loadState: () => {
          const ht = kt({
              host: Ut.k,
              ...tt
            }),
            Lt = pt(),
            [At, bt, Gt] = ht.playerPosition;
          let et = 0;
          if (Lt && Number.isFinite(At) && Number.isFinite(bt) && Number.isFinite(Gt))
            for (const [tt, pt, Ut] of mt) Lt.chunks.isLoaded(At + tt * Rt.L, bt + pt * Rt.L, Gt + Ut * Rt.L) || et++;
          else et = 1;
          return {
            ...ht,
            pendingChunks: et,
            pendingByQueue: {
              ...ht.pendingByQueue,
              toRequest: et,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var pt, ht;
          return null !== (pt = null === (ht = tt.header()) || void 0 === ht ? void 0 : ht.tickIndex) && void 0 !== pt ? pt : null
        },
        pose: () => {
          const tt = pt();
          if (null === tt || void 0 === tt || !tt.api.readPosition(tt.api.localId, ht)) return null;
          const Lt = tt.api.apiView;
          return {
            p: [ht[0], ht[1], ht[2]],
            h: Rt.y.heading(Lt, 0),
            pi: Rt.y.pitch(Lt, 0)
          }
        },
        eye: () => {
          const tt = pt();
          if (!tt) return null;
          const ht = tt.api.apiView;
          return [Rt.y.rRt(ht, 0, 0), Rt.y.rRt(ht, 0, 1), Rt.y.rRt(ht, 0, 2)]
        },
        look: tt => {
          const ht = pt();
          return !!ht && (ht.clientApi.turnCamera([tt[0], tt[1], tt[2]], 0), !0)
        },
        move: tt => {
          var ht;
          const Lt = pt();
          return null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.padMove(tt.x, tt.y, tt.speed, tt.headingOffset, tt.padBits, 0)) && void 0 !== ht && ht
        },
        blockAt: (tt, ht, Lt) => {
          const Rt = pt();
          return Rt ? Rt.chunks.Vk(tt, ht, Lt) : null
        },
        roomPlayers: () => bt.c.ids().length,
        otherPlayerNames: () => {
          var tt;
          const ht = null === (tt = pt()) || void 0 === tt ? void 0 : tt.api.localId;
          return bt.c.ids().filter((tt => +tt !== ht)).map((tt => bt.c.getName(tt))).filter((tt => !!tt))
        },
        clientOption: tt => Lt.d.values[tt],
        onTicks: tt => (0, At.B)((pt => {
          pt > 0 && tt()
        }))
      }
    }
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