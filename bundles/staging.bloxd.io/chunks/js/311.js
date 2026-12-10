export const id = 311;
export const ids = [311];
export const modules = {
  42214: (ff, tf, If) => {
    If.d(tf, {
      b: () => zf,
      e: () => af,
      g: () => sf
    });
    var bf = If(2421),
      ef = If(1487),
      Lf = If(41904),
      nf = If(41908),
      Ef = If(41923);
    const af = new class {
      constructor() {
        this.members = new Map
      }
      apply(ff) {
        const tf = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const bf of ff.hL) {
          let ff = this.members.get(bf.vL);
          if (ff || (ff = {
              name: null,
              settings: {}
            }, this.members.set(bf.vL, ff), tf.added.push(bf.vL)), null !== bf.NL && (ff.name = bf.NL), null !== bf.GL || bf.ZL.length > 0) {
            const If = null === bf.GL ? {} : JSON.parse(bf.GL);
            Object.assign(ff.settings, If);
            for (const tf of bf.ZL) delete ff.settings[tf], If[tf] = void 0;
            tf.settingChanges.push({
              playerId: bf.vL,
              settings: If
            })
          }
        }
        for (const bf of ff.xL) {
          const ff = this.members.get(bf);
          var If;
          if (ff) this.members.delete(bf), tf.removed.push({
            playerId: bf,
            name: null !== (If = ff.name) && void 0 !== If ? If : void 0
          })
        }
        return tf
      }
      has(ff) {
        return this.members.has(ff)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ff) {
        var tf, If;
        return null !== (tf = null === (If = this.members.get(ff)) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : void 0
      }
      getSettings(ff) {
        var tf;
        return null === (tf = this.members.get(ff)) || void 0 === tf ? void 0 : tf.settings
      }
      getSetting(ff, tf) {
        var If;
        return null === (If = this.members.get(ff)) || void 0 === If ? void 0 : If.settings[tf]
      }
      clear() {
        this.members.clear()
      }
    };
    let df = {};

    function sf(ff) {
      return df[ff]
    }
    const Df = new ef.c;

    function zf(ff) {
      return Df.add(ff)
    }

    function uf(ff) {
      Df.callEach(ff, "a roster listener")
    }(0, Ef.g)(Lf.Z, (ff => {
      const tf = (0, nf.f)(Lf.Z, ff);
      if (void 0 === tf) return;
      const If = tf.hL.some((ff => {
          let {
            vL: tf,
            NL: If
          } = ff;
          return null !== If && af.has(tf) && af.getName(tf) !== If
        })),
        {
          added: ef,
          removed: Ef,
          settingChanges: df
        } = af.apply(tf),
        sf = new Set;
      for (const bf of df)
        for (const ff in bf.settings) sf.add(ff);
      const Df = If || ef.length > 0 || Ef.length > 0;
      (Df || sf.has("hideNameSeed")) && function() {
        const ff = new Map;
        for (const tf of af.ids()) {
          const If = af.getName(tf),
            bf = af.getSetting(tf, "hideNameSeed");
          void 0 !== If && void 0 !== bf && null !== bf && ff.set(If, bf)
        }
        bf.c.replaceAll(ff)
      }(), uf({
        kind: "roster",
        members: Df,
        settings: sf
      })
    })), (0, Ef.g)(Lf.P, (ff => {
      const tf = (0, nf.f)(Lf.P, ff);
      if (void 0 !== tf) {
        for (const {
            UL: ff,
            JL: If,
            rL: bf
          }
          of tf) df[ff] = {
          ...df[ff],
          [If]: bf
        };
        uf({
          kind: "cosmetics",
          updates: tf
        })
      }
    })), (0, Ef.d)((() => {
      af.clear(), df = {}, bf.c.clear(), uf({
        kind: "reset",
        resume: !1
      })
    })), (0, Ef.f)((() => {
      af.clear(), uf({
        kind: "reset",
        resume: !0
      })
    }))
  },
  54244: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      packetTapSource: () => zf
    });
    var bf = If(2439),
      ef = If(41866),
      Lf = If(6953),
      nf = If(42214),
      Ef = If(39900),
      af = If(22),
      df = (If(1628), If(40475), If(6959));

    function sf(ff) {
      const tf = ff.host(),
        If = [],
        bf = [NaN, NaN, NaN];
      let Lf = Number.MAX_SAFE_INTEGER,
        nf = !1;
      if (null !== tf && void 0 !== tf && tf.isCoreRunning)
        if (tf.api.readPosition(tf.api.localId, bf)) {
          nf = tf.chunks.isLoaded(bf[0], bf[1], bf[2]);
          const ff = tf.api.apiView;
          Lf = Math.max(Math.abs(ef.y.localVel(ff, 0, 0)), Math.abs(ef.y.localVel(ff, 0, 1)), Math.abs(ef.y.localVel(ff, 0, 2))), nf || If.push("the player's chunk isn't stored")
        } else If.push("the local player hasn't spawned");
      else If.push("no game session");
      const Ef = ff.header();
      let sf = !0;
      if (ff.rendererBound()) {
        var Df, zf;
        const ff = null !== (Df = null === Ef || void 0 === Ef ? void 0 : Ef.firstView) && void 0 !== Df ? Df : df.eb.NotYet,
          tf = null !== (zf = null === Ef || void 0 === Ef ? void 0 : Ef.renderPending) && void 0 !== zf ? zf : 0;
        ff === df.eb.NotYet && (sf = !1, If.push("the first view hasn't drawn")), 0 !== tf && (sf = !1, If.push(`${tf} renderer jobs pending`))
      }
      const uf = nf ? 0 : 1;
      return {
        gameState: af.c.get("gameState"),
        playerChunkReady: nf,
        pendingChunks: uf,
        pendingByQueue: {
          playerChunk: uf
        },
        sceneReady: sf,
        notReady: If,
        playerPosition: bf,
        playerSpeed: Lf
      }
    }
    const Df = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function zf(ff) {
      const tf = () => {
          const ff = (0, Ef.i)();
          return null !== ff && void 0 !== ff && ff.isCoreRunning ? ff : null
        },
        If = [0, 0, 0];
      return {
        loadState: () => {
          const If = sf({
              host: Ef.i,
              ...ff
            }),
            bf = tf(),
            [Lf, nf, af] = If.playerPosition;
          let df = 0;
          if (bf && Number.isFinite(Lf) && Number.isFinite(nf) && Number.isFinite(af))
            for (const [ff, tf, Ef] of Df) bf.chunks.isLoaded(Lf + ff * ef.I, nf + tf * ef.I, af + Ef * ef.I) || df++;
          else df = 1;
          return {
            ...If,
            pendingChunks: df,
            pendingByQueue: {
              ...If.pendingByQueue,
              toRequest: df,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var tf, If;
          return null !== (tf = null === (If = ff.header()) || void 0 === If ? void 0 : If.tickIndex) && void 0 !== tf ? tf : null
        },
        pose: () => {
          const ff = tf();
          if (null === ff || void 0 === ff || !ff.api.readPosition(ff.api.localId, If)) return null;
          const bf = ff.api.apiView;
          return {
            p: [If[0], If[1], If[2]],
            h: ef.y.heading(bf, 0),
            pi: ef.y.pitch(bf, 0)
          }
        },
        eye: () => {
          const ff = tf();
          if (!ff) return null;
          const If = ff.api.apiView;
          return [ef.y.Mff(If, 0, 0), ef.y.Mff(If, 0, 1), ef.y.Mff(If, 0, 2)]
        },
        look: ff => {
          const If = tf();
          return !!If && (If.clientApi.turnCamera([ff[0], ff[1], ff[2]], 0), !0)
        },
        move: ff => {
          var If;
          const bf = tf();
          return null !== (If = null === bf || void 0 === bf ? void 0 : bf.padMove(ff.x, ff.y, ff.speed, ff.headingOffset, ff.padBits, 0)) && void 0 !== If && If
        },
        blockAt: (ff, If, bf) => {
          const ef = tf();
          return ef ? ef.chunks.Rc(ff, If, bf) : null
        },
        roomPlayers: () => nf.e.ids().length,
        otherPlayerNames: () => {
          var ff;
          const If = null === (ff = tf()) || void 0 === ff ? void 0 : ff.api.localId;
          return nf.e.ids().filter((ff => +ff !== If)).map((ff => nf.e.getName(ff))).filter((ff => !!ff))
        },
        clientOption: ff => bf.d.values[ff],
        onTicks: ff => (0, Lf.v)((tf => {
          tf > 0 && ff()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);