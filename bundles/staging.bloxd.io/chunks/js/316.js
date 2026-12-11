export const id = 316;
export const ids = [316];
export const modules = {
  42407: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      f: () => fx,
      g: () => Tx
    });
    var Kx = Hx(2440),
      rx = Hx(1518),
      vx = Hx(42100),
      Bx = Hx(42103),
      ox = Hx(42115);
    const fx = new class {
      constructor() {
        this.members = new Map
      }
      apply(xx) {
        const Ex = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Kx of xx.HH) {
          let xx = this.members.get(Kx.KH);
          if (xx || (xx = {
              name: null,
              settings: {}
            }, this.members.set(Kx.KH, xx), Ex.added.push(Kx.KH)), null !== Kx.rH && (xx.name = Kx.rH), null !== Kx.vH || Kx.BH.length > 0) {
            const Hx = null === Kx.vH ? {} : JSON.parse(Kx.vH);
            Object.assign(xx.settings, Hx);
            for (const Ex of Kx.BH) delete xx.settings[Ex], Hx[Ex] = void 0;
            Ex.settingChanges.push({
              playerId: Kx.KH,
              settings: Hx
            })
          }
        }
        for (const Kx of xx.oH) {
          const xx = this.members.get(Kx);
          var Hx;
          if (xx) this.members.delete(Kx), Ex.removed.push({
            playerId: Kx,
            name: null !== (Hx = xx.name) && void 0 !== Hx ? Hx : void 0
          })
        }
        return Ex
      }
      has(xx) {
        return this.members.has(xx)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(xx) {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : void 0
      }
      getSettings(xx) {
        var Ex;
        return null === (Ex = this.members.get(xx)) || void 0 === Ex ? void 0 : Ex.settings
      }
      getSetting(xx, Ex) {
        var Hx;
        return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings[Ex]
      }
      clear() {
        this.members.clear()
      }
    };
    let cx = {};

    function Tx(xx) {
      return cx[xx]
    }
    const px = new rx.e;

    function hx(xx) {
      return px.add(xx)
    }

    function Px(xx) {
      px.callEach(xx, "a roster listener")
    }(0, ox.g)(vx._, (xx => {
      const Ex = (0, Bx.f)(vx._, xx);
      if (void 0 === Ex) return;
      const Hx = Ex.HH.some((xx => {
          let {
            KH: Ex,
            rH: Hx
          } = xx;
          return null !== Hx && fx.has(Ex) && fx.getName(Ex) !== Hx
        })),
        {
          added: rx,
          removed: ox,
          settingChanges: cx
        } = fx.apply(Ex),
        Tx = new Set;
      for (const Kx of cx)
        for (const xx in Kx.settings) Tx.add(xx);
      const px = Hx || rx.length > 0 || ox.length > 0;
      (px || Tx.has("hideNameSeed")) && function() {
        const xx = new Map;
        for (const Ex of fx.ids()) {
          const Hx = fx.getName(Ex),
            Kx = fx.getSetting(Ex, "hideNameSeed");
          void 0 !== Hx && void 0 !== Kx && null !== Kx && xx.set(Hx, Kx)
        }
        Kx.c.replaceAll(xx)
      }(), Px({
        kind: "roster",
        members: px,
        settings: Tx
      })
    })), (0, ox.g)(vx.N, (xx => {
      const Ex = (0, Bx.f)(vx.N, xx);
      if (void 0 !== Ex) {
        for (const {
            QH: xx,
            nH: Hx,
            wH: Kx
          }
          of Ex) cx[xx] = {
          ...cx[xx],
          [Hx]: Kx
        };
        Px({
          kind: "cosmetics",
          updates: Ex
        })
      }
    })), (0, ox.d)((() => {
      fx.clear(), cx = {}, Kx.c.clear(), Px({
        kind: "reset",
        resume: !1
      })
    })), (0, ox.f)((() => {
      fx.clear(), Px({
        kind: "reset",
        resume: !0
      })
    }))
  },
  54415: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      packetTapSource: () => hx
    });
    var Kx = Hx(2460),
      rx = Hx(42067),
      vx = Hx(7143),
      Bx = Hx(42407),
      ox = Hx(40091),
      fx = Hx(25),
      cx = (Hx(1646), Hx(40679), Hx(7155));

    function Tx(xx) {
      const Ex = xx.host(),
        Hx = [],
        Kx = [NaN, NaN, NaN];
      let vx = Number.MAX_SAFE_INTEGER,
        Bx = !1;
      if (null !== Ex && void 0 !== Ex && Ex.isCoreRunning)
        if (Ex.api.readPosition(Ex.api.localId, Kx)) {
          Bx = Ex.chunks.isLoaded(Kx[0], Kx[1], Kx[2]);
          const xx = Ex.api.apiView;
          vx = Math.max(Math.abs(rx.y.localVel(xx, 0, 0)), Math.abs(rx.y.localVel(xx, 0, 1)), Math.abs(rx.y.localVel(xx, 0, 2))), Bx || Hx.push("the player's chunk isn't stored")
        } else Hx.push("the local player hasn't spawned");
      else Hx.push("no game session");
      const ox = xx.header();
      let Tx = !0;
      if (xx.rendererBound()) {
        var px, hx;
        const xx = null !== (px = null === ox || void 0 === ox ? void 0 : ox.firstView) && void 0 !== px ? px : cx.cb.NotYet,
          Ex = null !== (hx = null === ox || void 0 === ox ? void 0 : ox.renderPending) && void 0 !== hx ? hx : 0;
        xx === cx.cb.NotYet && (Tx = !1, Hx.push("the first view hasn't drawn")), 0 !== Ex && (Tx = !1, Hx.push(`${Ex} renderer jobs pending`))
      }
      const Px = Bx ? 0 : 1;
      return {
        gameState: fx.d.get("gameState"),
        playerChunkReady: Bx,
        pendingChunks: Px,
        pendingByQueue: {
          playerChunk: Px
        },
        sceneReady: Tx,
        notReady: Hx,
        playerPosition: Kx,
        playerSpeed: vx
      }
    }
    const px = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function hx(xx) {
      const Ex = () => {
          const xx = (0, ox.i)();
          return null !== xx && void 0 !== xx && xx.isCoreRunning ? xx : null
        },
        Hx = [0, 0, 0];
      return {
        loadState: () => {
          const Hx = Tx({
              host: ox.i,
              ...xx
            }),
            Kx = Ex(),
            [vx, Bx, fx] = Hx.playerPosition;
          let cx = 0;
          if (Kx && Number.isFinite(vx) && Number.isFinite(Bx) && Number.isFinite(fx))
            for (const [xx, Ex, ox] of px) Kx.chunks.isLoaded(vx + xx * rx.H, Bx + Ex * rx.H, fx + ox * rx.H) || cx++;
          else cx = 1;
          return {
            ...Hx,
            pendingChunks: cx,
            pendingByQueue: {
              ...Hx.pendingByQueue,
              toRequest: cx,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = xx.header()) || void 0 === Hx ? void 0 : Hx.tickIndex) && void 0 !== Ex ? Ex : null
        },
        pose: () => {
          const xx = Ex();
          if (null === xx || void 0 === xx || !xx.api.readPosition(xx.api.localId, Hx)) return null;
          const Kx = xx.api.apiView;
          return {
            p: [Hx[0], Hx[1], Hx[2]],
            h: rx.y.heading(Kx, 0),
            pi: rx.y.pitch(Kx, 0)
          }
        },
        eye: () => {
          const xx = Ex();
          if (!xx) return null;
          const Hx = xx.api.apiView;
          return [rx.y.FEx(Hx, 0, 0), rx.y.FEx(Hx, 0, 1), rx.y.FEx(Hx, 0, 2)]
        },
        look: xx => {
          const Hx = Ex();
          return !!Hx && (Hx.clientApi.turnCamera([xx[0], xx[1], xx[2]], 0), !0)
        },
        move: xx => {
          var Hx;
          const Kx = Ex();
          return null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.padMove(xx.x, xx.y, xx.speed, xx.headingOffset, xx.padBits, 0)) && void 0 !== Hx && Hx
        },
        blockAt: (xx, Hx, Kx) => {
          const rx = Ex();
          return rx ? rx.chunks.fT(xx, Hx, Kx) : null
        },
        roomPlayers: () => Bx.f.ids().length,
        otherPlayerNames: () => {
          var xx;
          const Hx = null === (xx = Ex()) || void 0 === xx ? void 0 : xx.api.localId;
          return Bx.f.ids().filter((xx => +xx !== Hx)).map((xx => Bx.f.getName(xx))).filter((xx => !!xx))
        },
        clientOption: xx => Kx.d.values[xx],
        onTicks: xx => (0, vx.C)((Ex => {
          Ex > 0 && xx()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);