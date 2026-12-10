export const id = 311;
export const ids = [311];
export const modules = {
  42243: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Sr,
      h: () => Rr,
      i: () => Xr
    });
    var mr = or(2330),
      xr = or(1435),
      Vr = or(41947),
      Zr = or(41956),
      dr = or(41967);
    const Rr = new class {
      constructor() {
        this.members = new Map
      }
      apply(rr) {
        const Wr = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const mr of rr.sV) {
          let rr = this.members.get(mr.yV);
          if (rr || (rr = {
              name: null,
              settings: {}
            }, this.members.set(mr.yV, rr), Wr.added.push(mr.yV)), null !== mr.iV && (rr.name = mr.iV), null !== mr.PV || mr.jV.length > 0) {
            const or = null === mr.PV ? {} : JSON.parse(mr.PV);
            Object.assign(rr.settings, or);
            for (const Wr of mr.jV) delete rr.settings[Wr], or[Wr] = void 0;
            Wr.settingChanges.push({
              playerId: mr.yV,
              settings: or
            })
          }
        }
        for (const mr of rr.rZ) {
          const rr = this.members.get(mr);
          var or;
          if (rr) this.members.delete(mr), Wr.removed.push({
            playerId: mr,
            name: null !== (or = rr.name) && void 0 !== or ? or : void 0
          })
        }
        return Wr
      }
      has(rr) {
        return this.members.has(rr)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(rr) {
        var Wr, or;
        return null !== (Wr = null === (or = this.members.get(rr)) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : void 0
      }
      getSettings(rr) {
        var Wr;
        return null === (Wr = this.members.get(rr)) || void 0 === Wr ? void 0 : Wr.settings
      }
      getSetting(rr, Wr) {
        var or;
        return null === (or = this.members.get(rr)) || void 0 === or ? void 0 : or.settings[Wr]
      }
      clear() {
        this.members.clear()
      }
    };
    let gr = {};

    function Xr(rr) {
      return gr[rr]
    }
    const nr = new xr.e;

    function Sr(rr) {
      return nr.add(rr)
    }

    function Er(rr) {
      nr.callEach(rr, "a roster listener")
    }(0, dr.m)(Vr.gb, (rr => {
      const Wr = (0, Zr.d)(Vr.gb, rr);
      if (void 0 === Wr) return;
      const or = Wr.sV.some((rr => {
          let {
            yV: Wr,
            iV: or
          } = rr;
          return null !== or && Rr.has(Wr) && Rr.getName(Wr) !== or
        })),
        {
          added: xr,
          removed: dr,
          settingChanges: gr
        } = Rr.apply(Wr),
        Xr = new Set;
      for (const mr of gr)
        for (const rr in mr.settings) Xr.add(rr);
      const nr = or || xr.length > 0 || dr.length > 0;
      (nr || Xr.has("hideNameSeed")) && function() {
        const rr = new Map;
        for (const Wr of Rr.ids()) {
          const or = Rr.getName(Wr),
            mr = Rr.getSetting(Wr, "hideNameSeed");
          void 0 !== or && void 0 !== mr && null !== mr && rr.set(or, mr)
        }
        mr.c.replaceAll(rr)
      }(), Er({
        kind: "roster",
        members: nr,
        settings: Xr
      })
    })), (0, dr.m)(Vr.S, (rr => {
      const Wr = (0, Zr.d)(Vr.S, rr);
      if (void 0 !== Wr) {
        for (const {
            wV: rr,
            OV: or,
            kV: mr
          }
          of Wr) gr[rr] = {
          ...gr[rr],
          [or]: mr
        };
        Er({
          kind: "cosmetics",
          updates: Wr
        })
      }
    })), (0, dr.f)((() => {
      Rr.clear(), gr = {}, mr.c.clear(), Er({
        kind: "reset",
        resume: !1
      })
    })), (0, dr.i)((() => {
      Rr.clear(), Er({
        kind: "reset",
        resume: !0
      })
    }))
  },
  54243: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      packetTapSource: () => Sr
    });
    var mr = or(2347),
      xr = or(41910),
      Vr = or(6985),
      Zr = or(42243),
      dr = or(39879),
      Rr = or(20),
      gr = (or(1587), or(40463), or(6995));

    function Xr(rr) {
      const Wr = rr.host(),
        or = [],
        mr = [NaN, NaN, NaN];
      let Vr = Number.MAX_SAFE_INTEGER,
        Zr = !1;
      if (null !== Wr && void 0 !== Wr && Wr.isCoreRunning)
        if (Wr.api.readPosition(Wr.api.localId, mr)) {
          Zr = Wr.chunks.isLoaded(mr[0], mr[1], mr[2]);
          const rr = Wr.api.apiView;
          Vr = Math.max(Math.abs(xr.q.localVel(rr, 0, 0)), Math.abs(xr.q.localVel(rr, 0, 1)), Math.abs(xr.q.localVel(rr, 0, 2))), Zr || or.push("the player's chunk isn't stored")
        } else or.push("the local player hasn't spawned");
      else or.push("no game session");
      const dr = rr.header();
      let Xr = !0;
      if (rr.rendererBound()) {
        var nr, Sr;
        const rr = null !== (nr = null === dr || void 0 === dr ? void 0 : dr.firstView) && void 0 !== nr ? nr : gr.gb.NotYet,
          Wr = null !== (Sr = null === dr || void 0 === dr ? void 0 : dr.renderPending) && void 0 !== Sr ? Sr : 0;
        rr === gr.gb.NotYet && (Xr = !1, or.push("the first view hasn't drawn")), 0 !== Wr && (Xr = !1, or.push(`${Wr} renderer jobs pending`))
      }
      const Er = Zr ? 0 : 1;
      return {
        gameState: Rr.d.get("gameState"),
        playerChunkReady: Zr,
        pendingChunks: Er,
        pendingByQueue: {
          playerChunk: Er
        },
        sceneReady: Xr,
        notReady: or,
        playerPosition: mr,
        playerSpeed: Vr
      }
    }
    const nr = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Sr(rr) {
      const Wr = () => {
          const rr = (0, dr.i)();
          return null !== rr && void 0 !== rr && rr.isCoreRunning ? rr : null
        },
        or = [0, 0, 0];
      return {
        loadState: () => {
          const or = Xr({
              host: dr.i,
              ...rr
            }),
            mr = Wr(),
            [Vr, Zr, Rr] = or.playerPosition;
          let gr = 0;
          if (mr && Number.isFinite(Vr) && Number.isFinite(Zr) && Number.isFinite(Rr))
            for (const [rr, Wr, dr] of nr) mr.chunks.isLoaded(Vr + rr * xr.B, Zr + Wr * xr.B, Rr + dr * xr.B) || gr++;
          else gr = 1;
          return {
            ...or,
            pendingChunks: gr,
            pendingByQueue: {
              ...or.pendingByQueue,
              toRequest: gr,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var Wr, or;
          return null !== (Wr = null === (or = rr.header()) || void 0 === or ? void 0 : or.tickIndex) && void 0 !== Wr ? Wr : null
        },
        pose: () => {
          const rr = Wr();
          if (null === rr || void 0 === rr || !rr.api.readPosition(rr.api.localId, or)) return null;
          const mr = rr.api.apiView;
          return {
            p: [or[0], or[1], or[2]],
            h: xr.q.heading(mr, 0),
            pi: xr.q.pitch(mr, 0)
          }
        },
        eye: () => {
          const rr = Wr();
          if (!rr) return null;
          const or = rr.api.apiView;
          return [xr.q.Zor(or, 0, 0), xr.q.Zor(or, 0, 1), xr.q.Zor(or, 0, 2)]
        },
        look: rr => {
          const or = Wr();
          return !!or && (or.clientApi.turnCamera([rr[0], rr[1], rr[2]], 0), !0)
        },
        move: rr => {
          var or;
          const mr = Wr();
          return null !== (or = null === mr || void 0 === mr ? void 0 : mr.padMove(rr.x, rr.y, rr.speed, rr.headingOffset, rr.padBits, 0)) && void 0 !== or && or
        },
        blockAt: (rr, or, mr) => {
          const xr = Wr();
          return xr ? xr.chunks.bX(rr, or, mr) : null
        },
        roomPlayers: () => Zr.h.ids().length,
        otherPlayerNames: () => {
          var rr;
          const or = null === (rr = Wr()) || void 0 === rr ? void 0 : rr.api.localId;
          return Zr.h.ids().filter((rr => +rr !== or)).map((rr => Zr.h.getName(rr))).filter((rr => !!rr))
        },
        clientOption: rr => mr.c.values[rr],
        onTicks: rr => (0, Vr.G)((Wr => {
          Wr > 0 && rr()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);