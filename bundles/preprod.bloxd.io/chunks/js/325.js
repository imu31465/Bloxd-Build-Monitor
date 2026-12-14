export const id = 325;
export const ids = [325];
export const modules = {
  42177: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT,
      g: () => GT,
      j: () => VT
    });
    var dT = NT(2499),
      yT = NT(1544),
      rT = NT(41860),
      xT = NT(41867),
      YT = NT(41879);
    const GT = new class {
      constructor() {
        this.members = new Map
      }
      apply(TT) {
        const wT = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const dT of TT.Zw) {
          let TT = this.members.get(dT.Iw);
          if (TT || (TT = {
              name: null,
              settings: {}
            }, this.members.set(dT.Iw, TT), wT.added.push(dT.Iw)), null !== dT.tw && (TT.name = dT.tw), null !== dT.Qw || dT.Hw.length > 0) {
            const NT = null === dT.Qw ? {} : JSON.parse(dT.Qw);
            Object.assign(TT.settings, NT);
            for (const wT of dT.Hw) delete TT.settings[wT], NT[wT] = void 0;
            wT.settingChanges.push({
              playerId: dT.Iw,
              settings: NT
            })
          }
        }
        for (const dT of TT.TN) {
          const TT = this.members.get(dT);
          var NT;
          if (TT) this.members.delete(dT), wT.removed.push({
            playerId: dT,
            name: null !== (NT = TT.name) && void 0 !== NT ? NT : void 0
          })
        }
        return wT
      }
      has(TT) {
        return this.members.has(TT)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(TT) {
        var wT, NT;
        return null !== (wT = null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : void 0
      }
      getSettings(TT) {
        var wT;
        return null === (wT = this.members.get(TT)) || void 0 === wT ? void 0 : wT.settings
      }
      getSetting(TT, wT) {
        var NT;
        return null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.settings[wT]
      }
      clear() {
        this.members.clear()
      }
    };
    let oT = {};

    function VT(TT) {
      return oT[TT]
    }
    const hT = new yT.b;

    function mT(TT) {
      return hT.add(TT)
    }

    function WT(TT) {
      hT.callEach(TT, "a roster listener")
    }(0, YT.l)(rT.X, (TT => {
      const wT = (0, xT.d)(rT.X, TT);
      if (void 0 === wT) return;
      const NT = wT.Zw.some((TT => {
          let {
            Iw: wT,
            tw: NT
          } = TT;
          return null !== NT && GT.has(wT) && GT.getName(wT) !== NT
        })),
        {
          added: yT,
          removed: YT,
          settingChanges: oT
        } = GT.apply(wT),
        VT = new Set;
      for (const dT of oT)
        for (const TT in dT.settings) VT.add(TT);
      const hT = NT || yT.length > 0 || YT.length > 0;
      (hT || VT.has("hideNameSeed")) && function() {
        const TT = new Map;
        for (const wT of GT.ids()) {
          const NT = GT.getName(wT),
            dT = GT.getSetting(wT, "hideNameSeed");
          void 0 !== NT && void 0 !== dT && null !== dT && TT.set(NT, dT)
        }
        dT.c.replaceAll(TT)
      }(), WT({
        kind: "roster",
        members: hT,
        settings: VT
      })
    })), (0, YT.l)(rT.K, (TT => {
      const wT = (0, xT.d)(rT.K, TT);
      if (void 0 !== wT) {
        for (const {
            MN: TT,
            uN: NT,
            fN: dT
          }
          of wT) oT[TT] = {
          ...oT[TT],
          [NT]: dT
        };
        WT({
          kind: "cosmetics",
          updates: wT
        })
      }
    })), (0, YT.g)((() => {
      GT.clear(), oT = {}, dT.c.clear(), WT({
        kind: "reset",
        resume: !1
      })
    })), (0, YT.h)((() => {
      GT.clear(), WT({
        kind: "reset",
        resume: !0
      })
    }))
  },
  54388: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      packetTapSource: () => mT
    });
    var dT = NT(2517),
      yT = NT(41830),
      rT = NT(7235),
      xT = NT(42177),
      YT = NT(39907),
      GT = NT(26),
      oT = (NT(1706), NT(40458), NT(7249));

    function VT(TT) {
      const wT = TT.host(),
        NT = [],
        dT = [NaN, NaN, NaN];
      let rT = Number.MAX_SAFE_INTEGER,
        xT = !1;
      if (null !== wT && void 0 !== wT && wT.isCoreRunning)
        if (wT.api.readPosition(wT.api.localId, dT)) {
          xT = wT.chunks.isLoaded(dT[0], dT[1], dT[2]);
          const TT = wT.api.apiView;
          rT = Math.max(Math.abs(yT.r.localVel(TT, 0, 0)), Math.abs(yT.r.localVel(TT, 0, 1)), Math.abs(yT.r.localVel(TT, 0, 2))), xT || NT.push("the player's chunk isn't stored")
        } else NT.push("the local player hasn't spawned");
      else NT.push("no game session");
      const YT = TT.header();
      let VT = !0;
      if (TT.rendererBound()) {
        var hT, mT;
        const TT = null !== (hT = null === YT || void 0 === YT ? void 0 : YT.firstView) && void 0 !== hT ? hT : oT.W.NotYet,
          wT = null !== (mT = null === YT || void 0 === YT ? void 0 : YT.renderPending) && void 0 !== mT ? mT : 0;
        TT === oT.W.NotYet && (VT = !1, NT.push("the first view hasn't drawn")), 0 !== wT && (VT = !1, NT.push(`${wT} renderer jobs pending`))
      }
      const WT = xT ? 0 : 1;
      return {
        gameState: GT.b.get("gameState"),
        playerChunkReady: xT,
        pendingChunks: WT,
        pendingByQueue: {
          playerChunk: WT
        },
        sceneReady: VT,
        notReady: NT,
        playerPosition: dT,
        playerSpeed: rT
      }
    }
    const hT = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function mT(TT) {
      const wT = () => {
          const TT = (0, YT.k)();
          return null !== TT && void 0 !== TT && TT.isCoreRunning ? TT : null
        },
        NT = [0, 0, 0];
      return {
        loadState: () => {
          const NT = VT({
              host: YT.k,
              ...TT
            }),
            dT = wT(),
            [rT, xT, GT] = NT.playerPosition;
          let oT = 0;
          if (dT && Number.isFinite(rT) && Number.isFinite(xT) && Number.isFinite(GT))
            for (const [TT, wT, YT] of hT) dT.chunks.isLoaded(rT + TT * yT.A, xT + wT * yT.A, GT + YT * yT.A) || oT++;
          else oT = 1;
          return {
            ...NT,
            pendingChunks: oT,
            pendingByQueue: {
              ...NT.pendingByQueue,
              toRequest: oT,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var wT, NT;
          return null !== (wT = null === (NT = TT.header()) || void 0 === NT ? void 0 : NT.tickIndex) && void 0 !== wT ? wT : null
        },
        pose: () => {
          const TT = wT();
          if (null === TT || void 0 === TT || !TT.api.readPosition(TT.api.localId, NT)) return null;
          const dT = TT.api.apiView;
          return {
            p: [NT[0], NT[1], NT[2]],
            h: yT.r.heading(dT, 0),
            pi: yT.r.pitch(dT, 0)
          }
        },
        eye: () => {
          const TT = wT();
          if (!TT) return null;
          const NT = TT.api.apiView;
          return [yT.r.lNT(NT, 0, 0), yT.r.lNT(NT, 0, 1), yT.r.lNT(NT, 0, 2)]
        },
        look: TT => {
          const NT = wT();
          return !!NT && (NT.clientApi.turnCamera([TT[0], TT[1], TT[2]], 0), !0)
        },
        move: TT => {
          var NT;
          const dT = wT();
          return null !== (NT = null === dT || void 0 === dT ? void 0 : dT.padMove(TT.x, TT.y, TT.speed, TT.headingOffset, TT.padBits, 0)) && void 0 !== NT && NT
        },
        blockAt: (TT, NT, dT) => {
          const yT = wT();
          return yT ? yT.chunks.mV(TT, NT, dT) : null
        },
        roomPlayers: () => xT.g.ids().length,
        otherPlayerNames: () => {
          var TT;
          const NT = null === (TT = wT()) || void 0 === TT ? void 0 : TT.api.localId;
          return xT.g.ids().filter((TT => +TT !== NT)).map((TT => xT.g.getName(TT))).filter((TT => !!TT))
        },
        clientOption: TT => dT.b.values[TT],
        onTicks: TT => (0, rT.w)((wT => {
          wT > 0 && TT()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);