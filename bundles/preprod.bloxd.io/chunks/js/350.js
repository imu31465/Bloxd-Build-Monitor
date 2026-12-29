export const id = 350;
export const ids = [350];
export const modules = {
  45063: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      g: () => Gk,
      k: () => Yk
    });
    var Xk = Ck(2764),
      Sk = Ck(1631),
      Tk = Ck(44657),
      wk = Ck(44664),
      ik = Ck(44683);
    const Gk = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const ek = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Xk of kk.UT) {
          let kk = this.members.get(Xk.RT);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(Xk.RT, kk), ek.added.push(Xk.RT)), null !== Xk.lT && (kk.name = Xk.lT), null !== Xk.pT || Xk.nT.length > 0) {
            const Ck = null === Xk.pT ? {} : JSON.parse(Xk.pT);
            Object.assign(kk.settings, Ck);
            for (const ek of Xk.nT) delete kk.settings[ek], Ck[ek] = void 0;
            ek.settingChanges.push({
              playerId: Xk.RT,
              settings: Ck
            })
          }
        }
        for (const Xk of kk.fT) {
          const kk = this.members.get(Xk);
          var Ck;
          if (kk) this.members.delete(Xk), ek.removed.push({
            playerId: Xk,
            name: null !== (Ck = kk.name) && void 0 !== Ck ? Ck : void 0
          })
        }
        return ek
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var ek, Ck;
        return null !== (ek = null === (Ck = this.members.get(kk)) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : void 0
      }
      getSettings(kk) {
        var ek;
        return null === (ek = this.members.get(kk)) || void 0 === ek ? void 0 : ek.settings
      }
      getSetting(kk, ek) {
        var Ck;
        return null === (Ck = this.members.get(kk)) || void 0 === Ck ? void 0 : Ck.settings[ek]
      }
      clear() {
        this.members.clear()
      }
    };
    let Vk = {};

    function Yk(kk) {
      return Vk[kk]
    }
    const dk = new Sk.d;

    function uk(kk) {
      return dk.add(kk)
    }

    function Kk(kk) {
      dk.callEach(kk, "a roster listener")
    }(0, ik.g)(Tk.$, (kk => {
      const ek = (0, wk.g)(Tk.$, kk);
      if (void 0 === ek) return;
      const Ck = ek.UT.some((kk => {
          let {
            RT: ek,
            lT: Ck
          } = kk;
          return null !== Ck && Gk.has(ek) && Gk.getName(ek) !== Ck
        })),
        {
          added: Sk,
          removed: ik,
          settingChanges: Vk
        } = Gk.apply(ek),
        Yk = new Set;
      for (const Xk of Vk)
        for (const kk in Xk.settings) Yk.add(kk);
      const dk = Ck || Sk.length > 0 || ik.length > 0;
      (dk || Yk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const ek of Gk.ids()) {
          const Ck = Gk.getName(ek),
            Xk = Gk.getSetting(ek, "hideNameSeed");
          void 0 !== Ck && void 0 !== Xk && null !== Xk && kk.set(Ck, Xk)
        }
        Xk.e.replaceAll(kk)
      }(), Kk({
        kind: "roster",
        members: dk,
        settings: Yk
      })
    })), (0, ik.g)(Tk.S, (kk => {
      const ek = (0, wk.g)(Tk.S, kk);
      if (void 0 !== ek) {
        for (const {
            eS: kk,
            CS: Ck,
            XS: Xk
          }
          of ek) Vk[kk] = {
          ...Vk[kk],
          [Ck]: Xk
        };
        Kk({
          kind: "cosmetics",
          updates: ek
        })
      }
    })), (0, ik.d)((() => {
      Gk.clear(), Vk = {}, Xk.e.clear(), Kk({
        kind: "reset",
        resume: !1
      })
    })), (0, ik.e)((() => {
      Gk.clear(), Kk({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56184: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      packetTapSource: () => uk
    });
    var Xk = Ck(2792),
      Sk = Ck(44626),
      Tk = Ck(8602),
      wk = Ck(45063),
      ik = Ck(42602),
      Gk = Ck(21),
      Vk = (Ck(1808), Ck(43048), Ck(8610));

    function Yk(kk) {
      const ek = kk.host(),
        Ck = [],
        Xk = [NaN, NaN, NaN];
      let Tk = Number.MAX_SAFE_INTEGER,
        wk = !1;
      if (null !== ek && void 0 !== ek && ek.isCoreRunning)
        if (ek.api.readPosition(ek.api.localId, Xk)) {
          wk = ek.chunks.isLoaded(Xk[0], Xk[1], Xk[2]);
          const kk = ek.api.apiView;
          Tk = Math.max(Math.abs(Sk.u.localVel(kk, 0, 0)), Math.abs(Sk.u.localVel(kk, 0, 1)), Math.abs(Sk.u.localVel(kk, 0, 2))), wk || Ck.push("the player's chunk isn't stored")
        } else Ck.push("the local player hasn't spawned");
      else Ck.push("no game session");
      const ik = kk.header();
      let Yk = !0;
      if (kk.rendererBound()) {
        var dk, uk;
        const kk = null !== (dk = null === ik || void 0 === ik ? void 0 : ik.firstView) && void 0 !== dk ? dk : Vk.vb.NotYet,
          ek = null !== (uk = null === ik || void 0 === ik ? void 0 : ik.renderPending) && void 0 !== uk ? uk : 0;
        kk === Vk.vb.NotYet && (Yk = !1, Ck.push("the first view hasn't drawn")), 0 !== ek && (Yk = !1, Ck.push(`${ek} renderer jobs pending`))
      }
      const Kk = wk ? 0 : 1;
      return {
        gameState: Gk.b.get("gameState"),
        playerChunkReady: wk,
        pendingChunks: Kk,
        pendingByQueue: {
          playerChunk: Kk
        },
        sceneReady: Yk,
        notReady: Ck,
        playerPosition: Xk,
        playerSpeed: Tk
      }
    }
    const dk = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function uk(kk) {
      const ek = () => {
          const kk = (0, ik.f)();
          return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
        },
        Ck = [0, 0, 0];
      return {
        loadState: () => {
          const Ck = Yk({
              host: ik.f,
              ...kk
            }),
            Xk = ek(),
            [Tk, wk, Gk] = Ck.playerPosition;
          let Vk = 0;
          if (Xk && Number.isFinite(Tk) && Number.isFinite(wk) && Number.isFinite(Gk))
            for (const [kk, ek, ik] of dk) Xk.chunks.isLoaded(Tk + kk * Sk.F, wk + ek * Sk.F, Gk + ik * Sk.F) || Vk++;
          else Vk = 1;
          return {
            ...Ck,
            pendingChunks: Vk,
            pendingByQueue: {
              ...Ck.pendingByQueue,
              toRequest: Vk,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var ek, Ck;
          return null !== (ek = null === (Ck = kk.header()) || void 0 === Ck ? void 0 : Ck.tickIndex) && void 0 !== ek ? ek : null
        },
        pose: () => {
          const kk = ek();
          if (null === kk || void 0 === kk || !kk.api.readPosition(kk.api.localId, Ck)) return null;
          const Xk = kk.api.apiView;
          return {
            p: [Ck[0], Ck[1], Ck[2]],
            h: Sk.u.heading(Xk, 0),
            pi: Sk.u.pitch(Xk, 0)
          }
        },
        eye: () => {
          const kk = ek();
          if (!kk) return null;
          const Ck = kk.api.apiView;
          return [Sk.u.zek(Ck, 0, 0), Sk.u.zek(Ck, 0, 1), Sk.u.zek(Ck, 0, 2)]
        },
        look: kk => {
          const Ck = ek();
          return !!Ck && (Ck.clientApi.turnCamera([kk[0], kk[1], kk[2]], 0), !0)
        },
        move: kk => {
          var Ck;
          const Xk = ek();
          return null !== (Ck = null === Xk || void 0 === Xk ? void 0 : Xk.padMove(kk.x, kk.y, kk.speed, kk.headingOffset, kk.padBits, 0)) && void 0 !== Ck && Ck
        },
        blockAt: (kk, Ck, Xk) => {
          const Sk = ek();
          return Sk ? Sk.chunks.Ei(kk, Ck, Xk) : null
        },
        roomPlayers: () => wk.g.ids().length,
        otherPlayerNames: () => {
          var kk;
          const Ck = null === (kk = ek()) || void 0 === kk ? void 0 : kk.api.localId;
          return wk.g.ids().filter((kk => +kk !== Ck)).map((kk => wk.g.getName(kk))).filter((kk => !!kk))
        },
        clientOption: kk => Xk.c.values[kk],
        onTicks: kk => (0, Tk.z)((ek => {
          ek > 0 && kk()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);