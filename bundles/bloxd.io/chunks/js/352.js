export const id = 352;
export const ids = [352];
export const modules = {
  44029: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ew,
      f: () => ow,
      i: () => Kw
    });
    var Fw = Uw(2634),
      Dw = Uw(1637),
      uw = Uw(43685),
      jw = Uw(43694),
      pw = Uw(43718);
    const ow = new class {
      constructor() {
        this.members = new Map
      }
      apply(ww) {
        const Pw = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Fw of ww.QP) {
          let ww = this.members.get(Fw.hP);
          if (ww || (ww = {
              name: null,
              settings: {}
            }, this.members.set(Fw.hP, ww), Pw.added.push(Fw.hP)), null !== Fw.EP && (ww.name = Fw.EP), null !== Fw.ZP || Fw.gP.length > 0) {
            const Uw = null === Fw.ZP ? {} : JSON.parse(Fw.ZP);
            Object.assign(ww.settings, Uw);
            for (const Pw of Fw.gP) delete ww.settings[Pw], Uw[Pw] = void 0;
            Pw.settingChanges.push({
              playerId: Fw.hP,
              settings: Uw
            })
          }
        }
        for (const Fw of ww.WP) {
          const ww = this.members.get(Fw);
          var Uw;
          if (ww) this.members.delete(Fw), Pw.removed.push({
            playerId: Fw,
            name: null !== (Uw = ww.name) && void 0 !== Uw ? Uw : void 0
          })
        }
        return Pw
      }
      has(ww) {
        return this.members.has(ww)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ww) {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = this.members.get(ww)) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : void 0
      }
      getSettings(ww) {
        var Pw;
        return null === (Pw = this.members.get(ww)) || void 0 === Pw ? void 0 : Pw.settings
      }
      getSetting(ww, Pw) {
        var Uw;
        return null === (Uw = this.members.get(ww)) || void 0 === Uw ? void 0 : Uw.settings[Pw]
      }
      clear() {
        this.members.clear()
      }
    };
    let Lw = {};

    function Kw(ww) {
      return Lw[ww]
    }
    const tw = new Dw.e;

    function ew(ww) {
      return tw.add(ww)
    }

    function Qw(ww) {
      tw.callEach(ww, "a roster listener")
    }(0, pw.l)(uw.X, (ww => {
      const Pw = (0, jw.e)(uw.X, ww);
      if (void 0 === Pw) return;
      const Uw = Pw.QP.some((ww => {
          let {
            hP: Pw,
            EP: Uw
          } = ww;
          return null !== Uw && ow.has(Pw) && ow.getName(Pw) !== Uw
        })),
        {
          added: Dw,
          removed: pw,
          settingChanges: Lw
        } = ow.apply(Pw),
        Kw = new Set;
      for (const Fw of Lw)
        for (const ww in Fw.settings) Kw.add(ww);
      const tw = Uw || Dw.length > 0 || pw.length > 0;
      (tw || Kw.has("hideNameSeed")) && function() {
        const ww = new Map;
        for (const Pw of ow.ids()) {
          const Uw = ow.getName(Pw),
            Fw = ow.getSetting(Pw, "hideNameSeed");
          void 0 !== Uw && void 0 !== Fw && null !== Fw && ww.set(Uw, Fw)
        }
        Fw.b.replaceAll(ww)
      }(), Qw({
        kind: "roster",
        members: tw,
        settings: Kw
      })
    })), (0, pw.l)(uw.K, (ww => {
      const Pw = (0, jw.e)(uw.K, ww);
      if (void 0 !== Pw) {
        for (const {
            uw: ww,
            jw: Uw,
            pw: Fw
          }
          of Pw) Lw[ww] = {
          ...Lw[ww],
          [Uw]: Fw
        };
        Qw({
          kind: "cosmetics",
          updates: Pw
        })
      }
    })), (0, pw.g)((() => {
      ow.clear(), Lw = {}, Fw.b.clear(), Qw({
        kind: "reset",
        resume: !1
      })
    })), (0, pw.h)((() => {
      ow.clear(), Qw({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56422: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      packetTapSource: () => ew
    });
    var Fw = Uw(2654),
      Dw = Uw(43663),
      uw = Uw(7761),
      jw = Uw(44029),
      pw = Uw(41463),
      ow = Uw(18),
      Lw = (Uw(1784), Uw(41976), Uw(7773));

    function Kw(ww) {
      const Pw = ww.host(),
        Uw = [],
        Fw = [NaN, NaN, NaN];
      let uw = Number.MAX_SAFE_INTEGER,
        jw = !1;
      if (null !== Pw && void 0 !== Pw && Pw.isCoreRunning)
        if (Pw.api.readPosition(Pw.api.localId, Fw)) {
          jw = Pw.chunks.isLoaded(Fw[0], Fw[1], Fw[2]);
          const ww = Pw.api.apiView;
          uw = Math.max(Math.abs(Dw.y.localVel(ww, 0, 0)), Math.abs(Dw.y.localVel(ww, 0, 1)), Math.abs(Dw.y.localVel(ww, 0, 2))), jw || Uw.push("the player's chunk isn't stored")
        } else Uw.push("the local player hasn't spawned");
      else Uw.push("no game session");
      const pw = ww.header();
      let Kw = !0;
      if (ww.rendererBound()) {
        var tw, ew;
        const ww = null !== (tw = null === pw || void 0 === pw ? void 0 : pw.firstView) && void 0 !== tw ? tw : Lw.W.NotYet,
          Pw = null !== (ew = null === pw || void 0 === pw ? void 0 : pw.renderPending) && void 0 !== ew ? ew : 0;
        ww === Lw.W.NotYet && (Kw = !1, Uw.push("the first view hasn't drawn")), 0 !== Pw && (Kw = !1, Uw.push(`${Pw} renderer jobs pending`))
      }
      const Qw = jw ? 0 : 1;
      return {
        gameState: ow.d.get("gameState"),
        playerChunkReady: jw,
        pendingChunks: Qw,
        pendingByQueue: {
          playerChunk: Qw
        },
        sceneReady: Kw,
        notReady: Uw,
        playerPosition: Fw,
        playerSpeed: uw
      }
    }
    const tw = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ew(ww) {
      const Pw = () => {
          const ww = (0, pw.k)();
          return null !== ww && void 0 !== ww && ww.isCoreRunning ? ww : null
        },
        Uw = [0, 0, 0];
      return {
        loadState: () => {
          const Uw = Kw({
              host: pw.k,
              ...ww
            }),
            Fw = Pw(),
            [uw, jw, ow] = Uw.playerPosition;
          let Lw = 0;
          if (Fw && Number.isFinite(uw) && Number.isFinite(jw) && Number.isFinite(ow))
            for (const [ww, Pw, pw] of tw) Fw.chunks.isLoaded(uw + ww * Dw.J, jw + Pw * Dw.J, ow + pw * Dw.J) || Lw++;
          else Lw = 1;
          return {
            ...Uw,
            pendingChunks: Lw,
            pendingByQueue: {
              ...Uw.pendingByQueue,
              toRequest: Lw,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = ww.header()) || void 0 === Uw ? void 0 : Uw.tickIndex) && void 0 !== Pw ? Pw : null
        },
        pose: () => {
          const ww = Pw();
          if (null === ww || void 0 === ww || !ww.api.readPosition(ww.api.localId, Uw)) return null;
          const Fw = ww.api.apiView;
          return {
            p: [Uw[0], Uw[1], Uw[2]],
            h: Dw.y.heading(Fw, 0),
            pi: Dw.y.pitch(Fw, 0)
          }
        },
        eye: () => {
          const ww = Pw();
          if (!ww) return null;
          const Uw = ww.api.apiView;
          return [Dw.y.yPw(Uw, 0, 0), Dw.y.yPw(Uw, 0, 1), Dw.y.yPw(Uw, 0, 2)]
        },
        look: ww => {
          const Uw = Pw();
          return !!Uw && (Uw.clientApi.turnCamera([ww[0], ww[1], ww[2]], 0), !0)
        },
        move: ww => {
          var Uw;
          const Fw = Pw();
          return null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.padMove(ww.x, ww.y, ww.speed, ww.headingOffset, ww.padBits, 0)) && void 0 !== Uw && Uw
        },
        blockAt: (ww, Uw, Fw) => {
          const Dw = Pw();
          return Dw ? Dw.chunks.Kj(ww, Uw, Fw) : null
        },
        roomPlayers: () => jw.f.ids().length,
        otherPlayerNames: () => {
          var ww;
          const Uw = null === (ww = Pw()) || void 0 === ww ? void 0 : ww.api.localId;
          return jw.f.ids().filter((ww => +ww !== Uw)).map((ww => jw.f.getName(ww))).filter((ww => !!ww))
        },
        clientOption: ww => Fw.b.values[ww],
        onTicks: ww => (0, uw.u)((Pw => {
          Pw > 0 && ww()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);