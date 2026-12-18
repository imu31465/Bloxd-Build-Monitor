export const id = 356;
export const ids = [356];
export const modules = {
  44052: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      f: () => le,
      g: () => Qe
    });
    var Me = Ne(2645),
      qe = Ne(1665),
      ye = Ne(43694),
      Ye = Ne(43698),
      te = Ne(43713);
    const le = new class {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Pe = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Me of ee.ge) {
          let ee = this.members.get(Me.Ge);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(Me.Ge, ee), Pe.added.push(Me.Ge)), null !== Me.Be && (ee.name = Me.Be), null !== Me.Ce || Me.fe.length > 0) {
            const Ne = null === Me.Ce ? {} : JSON.parse(Me.Ce);
            Object.assign(ee.settings, Ne);
            for (const Pe of Me.fe) delete ee.settings[Pe], Ne[Pe] = void 0;
            Pe.settingChanges.push({
              playerId: Me.Ge,
              settings: Ne
            })
          }
        }
        for (const Me of ee.Ie) {
          const ee = this.members.get(Me);
          var Ne;
          if (ee) this.members.delete(Me), Pe.removed.push({
            playerId: Me,
            name: null !== (Ne = ee.name) && void 0 !== Ne ? Ne : void 0
          })
        }
        return Pe
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = this.members.get(ee)) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : void 0
      }
      getSettings(ee) {
        var Pe;
        return null === (Pe = this.members.get(ee)) || void 0 === Pe ? void 0 : Pe.settings
      }
      getSetting(ee, Pe) {
        var Ne;
        return null === (Ne = this.members.get(ee)) || void 0 === Ne ? void 0 : Ne.settings[Pe]
      }
      clear() {
        this.members.clear()
      }
    };
    let se = {};

    function Qe(ee) {
      return se[ee]
    }
    const xe = new qe.e;

    function Re(ee) {
      return xe.add(ee)
    }

    function Le(ee) {
      xe.callEach(ee, "a roster listener")
    }(0, te.o)(ye.bb, (ee => {
      const Pe = (0, Ye.g)(ye.bb, ee);
      if (void 0 === Pe) return;
      const Ne = Pe.ge.some((ee => {
          let {
            Ge: Pe,
            Be: Ne
          } = ee;
          return null !== Ne && le.has(Pe) && le.getName(Pe) !== Ne
        })),
        {
          added: qe,
          removed: te,
          settingChanges: se
        } = le.apply(Pe),
        Qe = new Set;
      for (const Me of se)
        for (const ee in Me.settings) Qe.add(ee);
      const xe = Ne || qe.length > 0 || te.length > 0;
      (xe || Qe.has("hideNameSeed")) && function() {
        const ee = new Map;
        for (const Pe of le.ids()) {
          const Ne = le.getName(Pe),
            Me = le.getSetting(Pe, "hideNameSeed");
          void 0 !== Ne && void 0 !== Me && null !== Me && ee.set(Ne, Me)
        }
        Me.d.replaceAll(ee)
      }(), Le({
        kind: "roster",
        members: xe,
        settings: Qe
      })
    })), (0, te.o)(ye.U, (ee => {
      const Pe = (0, Ye.g)(ye.U, ee);
      if (void 0 !== Pe) {
        for (const {
            jN: ee,
            KN: Ne,
            zN: Me
          }
          of Pe) se[ee] = {
          ...se[ee],
          [Ne]: Me
        };
        Le({
          kind: "cosmetics",
          updates: Pe
        })
      }
    })), (0, te.h)((() => {
      le.clear(), se = {}, Me.d.clear(), Le({
        kind: "reset",
        resume: !1
      })
    })), (0, te.k)((() => {
      le.clear(), Le({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56054: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      packetTapSource: () => Re
    });
    var Me = Ne(2676),
      qe = Ne(43666),
      ye = Ne(7832),
      Ye = Ne(44052),
      te = Ne(41496),
      le = Ne(23),
      se = (Ne(1818), Ne(41968), Ne(7847));

    function Qe(ee) {
      const Pe = ee.host(),
        Ne = [],
        Me = [NaN, NaN, NaN];
      let ye = Number.MAX_SAFE_INTEGER,
        Ye = !1;
      if (null !== Pe && void 0 !== Pe && Pe.isCoreRunning)
        if (Pe.api.readPosition(Pe.api.localId, Me)) {
          Ye = Pe.chunks.isLoaded(Me[0], Me[1], Me[2]);
          const ee = Pe.api.apiView;
          ye = Math.max(Math.abs(qe.u.localVel(ee, 0, 0)), Math.abs(qe.u.localVel(ee, 0, 1)), Math.abs(qe.u.localVel(ee, 0, 2))), Ye || Ne.push("the player's chunk isn't stored")
        } else Ne.push("the local player hasn't spawned");
      else Ne.push("no game session");
      const te = ee.header();
      let Qe = !0;
      if (ee.rendererBound()) {
        var xe, Re;
        const ee = null !== (xe = null === te || void 0 === te ? void 0 : te.firstView) && void 0 !== xe ? xe : se._.NotYet,
          Pe = null !== (Re = null === te || void 0 === te ? void 0 : te.renderPending) && void 0 !== Re ? Re : 0;
        ee === se._.NotYet && (Qe = !1, Ne.push("the first view hasn't drawn")), 0 !== Pe && (Qe = !1, Ne.push(`${Pe} renderer jobs pending`))
      }
      const Le = Ye ? 0 : 1;
      return {
        gameState: le.d.get("gameState"),
        playerChunkReady: Ye,
        pendingChunks: Le,
        pendingByQueue: {
          playerChunk: Le
        },
        sceneReady: Qe,
        notReady: Ne,
        playerPosition: Me,
        playerSpeed: ye
      }
    }
    const xe = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Re(ee) {
      const Pe = () => {
          const ee = (0, te.i)();
          return null !== ee && void 0 !== ee && ee.isCoreRunning ? ee : null
        },
        Ne = [0, 0, 0];
      return {
        loadState: () => {
          const Ne = Qe({
              host: te.i,
              ...ee
            }),
            Me = Pe(),
            [ye, Ye, le] = Ne.playerPosition;
          let se = 0;
          if (Me && Number.isFinite(ye) && Number.isFinite(Ye) && Number.isFinite(le))
            for (const [ee, Pe, te] of xe) Me.chunks.isLoaded(ye + ee * qe.B, Ye + Pe * qe.B, le + te * qe.B) || se++;
          else se = 1;
          return {
            ...Ne,
            pendingChunks: se,
            pendingByQueue: {
              ...Ne.pendingByQueue,
              toRequest: se,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var Pe, Ne;
          return null !== (Pe = null === (Ne = ee.header()) || void 0 === Ne ? void 0 : Ne.tickIndex) && void 0 !== Pe ? Pe : null
        },
        pose: () => {
          const ee = Pe();
          if (null === ee || void 0 === ee || !ee.api.readPosition(ee.api.localId, Ne)) return null;
          const Me = ee.api.apiView;
          return {
            p: [Ne[0], Ne[1], Ne[2]],
            h: qe.u.heading(Me, 0),
            pi: qe.u.pitch(Me, 0)
          }
        },
        eye: () => {
          const ee = Pe();
          if (!ee) return null;
          const Ne = ee.api.apiView;
          return [qe.u.NNe(Ne, 0, 0), qe.u.NNe(Ne, 0, 1), qe.u.NNe(Ne, 0, 2)]
        },
        look: ee => {
          const Ne = Pe();
          return !!Ne && (Ne.clientApi.turnCamera([ee[0], ee[1], ee[2]], 0), !0)
        },
        move: ee => {
          var Ne;
          const Me = Pe();
          return null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.padMove(ee.x, ee.y, ee.speed, ee.headingOffset, ee.padBits, 0)) && void 0 !== Ne && Ne
        },
        blockAt: (ee, Ne, Me) => {
          const qe = Pe();
          return qe ? qe.chunks.xt(ee, Ne, Me) : null
        },
        roomPlayers: () => Ye.f.ids().length,
        otherPlayerNames: () => {
          var ee;
          const Ne = null === (ee = Pe()) || void 0 === ee ? void 0 : ee.api.localId;
          return Ye.f.ids().filter((ee => +ee !== Ne)).map((ee => Ye.f.getName(ee))).filter((ee => !!ee))
        },
        clientOption: ee => Me.b.values[ee],
        onTicks: ee => (0, ye.x)((Pe => {
          Pe > 0 && ee()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);