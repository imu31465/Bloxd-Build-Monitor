export const id = 356;
export const ids = [356];
export const modules = {
  44229: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      g: () => ck,
      i: () => Uk
    });
    var rk = jk(2613),
      Yk = jk(1655),
      Qk = jk(43886),
      wk = jk(43894),
      Tk = jk(43912);
    const ck = new class {
      constructor() {
        this.members = new Map
      }
      apply(kk) {
        const Rk = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const rk of kk.Jk) {
          let kk = this.members.get(rk.Nk);
          if (kk || (kk = {
              name: null,
              settings: {}
            }, this.members.set(rk.Nk, kk), Rk.added.push(rk.Nk)), null !== rk.vk && (kk.name = rk.vk), null !== rk.fk || rk.ik.length > 0) {
            const jk = null === rk.fk ? {} : JSON.parse(rk.fk);
            Object.assign(kk.settings, jk);
            for (const Rk of rk.ik) delete kk.settings[Rk], jk[Rk] = void 0;
            Rk.settingChanges.push({
              playerId: rk.Nk,
              settings: jk
            })
          }
        }
        for (const rk of kk.Vk) {
          const kk = this.members.get(rk);
          var jk;
          if (kk) this.members.delete(rk), Rk.removed.push({
            playerId: rk,
            name: null !== (jk = kk.name) && void 0 !== jk ? jk : void 0
          })
        }
        return Rk
      }
      has(kk) {
        return this.members.has(kk)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(kk) {
        var Rk, jk;
        return null !== (Rk = null === (jk = this.members.get(kk)) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : void 0
      }
      getSettings(kk) {
        var Rk;
        return null === (Rk = this.members.get(kk)) || void 0 === Rk ? void 0 : Rk.settings
      }
      getSetting(kk, Rk) {
        var jk;
        return null === (jk = this.members.get(kk)) || void 0 === jk ? void 0 : jk.settings[Rk]
      }
      clear() {
        this.members.clear()
      }
    };
    let yk = {};

    function Uk(kk) {
      return yk[kk]
    }
    const Ak = new Yk.d;

    function Ck(kk) {
      return Ak.add(kk)
    }

    function Ek(kk) {
      Ak.callEach(kk, "a roster listener")
    }(0, Tk.l)(Qk.U, (kk => {
      const Rk = (0, wk.e)(Qk.U, kk);
      if (void 0 === Rk) return;
      const jk = Rk.Jk.some((kk => {
          let {
            Nk: Rk,
            vk: jk
          } = kk;
          return null !== jk && ck.has(Rk) && ck.getName(Rk) !== jk
        })),
        {
          added: Yk,
          removed: Tk,
          settingChanges: yk
        } = ck.apply(Rk),
        Uk = new Set;
      for (const rk of yk)
        for (const kk in rk.settings) Uk.add(kk);
      const Ak = jk || Yk.length > 0 || Tk.length > 0;
      (Ak || Uk.has("hideNameSeed")) && function() {
        const kk = new Map;
        for (const Rk of ck.ids()) {
          const jk = ck.getName(Rk),
            rk = ck.getSetting(Rk, "hideNameSeed");
          void 0 !== jk && void 0 !== rk && null !== rk && kk.set(jk, rk)
        }
        rk.e.replaceAll(kk)
      }(), Ek({
        kind: "roster",
        members: Ak,
        settings: Uk
      })
    })), (0, Tk.l)(Qk.I, (kk => {
      const Rk = (0, wk.e)(Qk.I, kk);
      if (void 0 !== Rk) {
        for (const {
            dj: kk,
            lj: jk,
            Sj: rk
          }
          of Rk) yk[kk] = {
          ...yk[kk],
          [jk]: rk
        };
        Ek({
          kind: "cosmetics",
          updates: Rk
        })
      }
    })), (0, Tk.f)((() => {
      ck.clear(), yk = {}, rk.e.clear(), Ek({
        kind: "reset",
        resume: !1
      })
    })), (0, Tk.j)((() => {
      ck.clear(), Ek({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56328: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      packetTapSource: () => Ck
    });
    var rk = jk(2633),
      Yk = jk(43858),
      Qk = jk(7786),
      wk = jk(44229),
      Tk = jk(41718),
      ck = jk(21),
      yk = (jk(1802), jk(42216), jk(7800));

    function Uk(kk) {
      const Rk = kk.host(),
        jk = [],
        rk = [NaN, NaN, NaN];
      let Qk = Number.MAX_SAFE_INTEGER,
        wk = !1;
      if (null !== Rk && void 0 !== Rk && Rk.isCoreRunning)
        if (Rk.api.readPosition(Rk.api.localId, rk)) {
          wk = Rk.chunks.isLoaded(rk[0], rk[1], rk[2]);
          const kk = Rk.api.apiView;
          Qk = Math.max(Math.abs(Yk.s.localVel(kk, 0, 0)), Math.abs(Yk.s.localVel(kk, 0, 1)), Math.abs(Yk.s.localVel(kk, 0, 2))), wk || jk.push("the player's chunk isn't stored")
        } else jk.push("the local player hasn't spawned");
      else jk.push("no game session");
      const Tk = kk.header();
      let Uk = !0;
      if (kk.rendererBound()) {
        var Ak, Ck;
        const kk = null !== (Ak = null === Tk || void 0 === Tk ? void 0 : Tk.firstView) && void 0 !== Ak ? Ak : yk.S.NotYet,
          Rk = null !== (Ck = null === Tk || void 0 === Tk ? void 0 : Tk.renderPending) && void 0 !== Ck ? Ck : 0;
        kk === yk.S.NotYet && (Uk = !1, jk.push("the first view hasn't drawn")), 0 !== Rk && (Uk = !1, jk.push(`${Rk} renderer jobs pending`))
      }
      const Ek = wk ? 0 : 1;
      return {
        gameState: ck.c.get("gameState"),
        playerChunkReady: wk,
        pendingChunks: Ek,
        pendingByQueue: {
          playerChunk: Ek
        },
        sceneReady: Uk,
        notReady: jk,
        playerPosition: rk,
        playerSpeed: Qk
      }
    }
    const Ak = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ck(kk) {
      const Rk = () => {
          const kk = (0, Tk.i)();
          return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
        },
        jk = [0, 0, 0];
      return {
        loadState: () => {
          const jk = Uk({
              host: Tk.i,
              ...kk
            }),
            rk = Rk(),
            [Qk, wk, ck] = jk.playerPosition;
          let yk = 0;
          if (rk && Number.isFinite(Qk) && Number.isFinite(wk) && Number.isFinite(ck))
            for (const [kk, Rk, Tk] of Ak) rk.chunks.isLoaded(Qk + kk * Yk.C, wk + Rk * Yk.C, ck + Tk * Yk.C) || yk++;
          else yk = 1;
          return {
            ...jk,
            pendingChunks: yk,
            pendingByQueue: {
              ...jk.pendingByQueue,
              toRequest: yk,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var Rk, jk;
          return null !== (Rk = null === (jk = kk.header()) || void 0 === jk ? void 0 : jk.tickIndex) && void 0 !== Rk ? Rk : null
        },
        pose: () => {
          const kk = Rk();
          if (null === kk || void 0 === kk || !kk.api.readPosition(kk.api.localId, jk)) return null;
          const rk = kk.api.apiView;
          return {
            p: [jk[0], jk[1], jk[2]],
            h: Yk.s.heading(rk, 0),
            pi: Yk.s.pitch(rk, 0)
          }
        },
        eye: () => {
          const kk = Rk();
          if (!kk) return null;
          const jk = kk.api.apiView;
          return [Yk.s.Djk(jk, 0, 0), Yk.s.Djk(jk, 0, 1), Yk.s.Djk(jk, 0, 2)]
        },
        look: kk => {
          const jk = Rk();
          return !!jk && (jk.clientApi.turnCamera([kk[0], kk[1], kk[2]], 0), !0)
        },
        move: kk => {
          var jk;
          const rk = Rk();
          return null !== (jk = null === rk || void 0 === rk ? void 0 : rk.padMove(kk.x, kk.y, kk.speed, kk.headingOffset, kk.padBits, 0)) && void 0 !== jk && jk
        },
        blockAt: (kk, jk, rk) => {
          const Yk = Rk();
          return Yk ? Yk.chunks.wT(kk, jk, rk) : null
        },
        roomPlayers: () => wk.g.ids().length,
        otherPlayerNames: () => {
          var kk;
          const jk = null === (kk = Rk()) || void 0 === kk ? void 0 : kk.api.localId;
          return wk.g.ids().filter((kk => +kk !== jk)).map((kk => wk.g.getName(kk))).filter((kk => !!kk))
        },
        clientOption: kk => rk.c.values[kk],
        onTicks: kk => (0, Qk.x)((Rk => {
          Rk > 0 && kk()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);