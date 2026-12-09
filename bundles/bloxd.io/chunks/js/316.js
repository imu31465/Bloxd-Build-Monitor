export const id = 316;
export const ids = [316];
export const modules = {
  45284: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ae,
      g: () => re,
      i: () => Ke
    });
    var le = je(43018),
      Me = je(2388),
      ae = je(1529),
      Re = je(45057),
      ne = je(45066),
      Ye = je(45080);
    const re = new le.b;
    let oe = {};

    function Ke(ee) {
      return oe[ee]
    }
    const ie = new ae.b;

    function Ae(ee) {
      return ie.add(ee)
    }

    function we(ee) {
      ie.callEach(ee, "a roster listener")
    }(0, Ye.g)(Re.bb, (ee => {
      const Qe = (0, ne.c)(Re.bb, ee);
      if (void 0 === Qe) return;
      const je = Qe.Ye.some((ee => {
          let {
            oe: Qe,
            Ke: je
          } = ee;
          return null !== je && re.has(Qe) && re.getName(Qe) !== je
        })),
        {
          added: le,
          removed: ae,
          settingChanges: Ye
        } = re.apply(Qe),
        oe = new Set;
      for (const Me of Ye)
        for (const ee in Me.settings) oe.add(ee);
      const Ke = je || le.length > 0 || ae.length > 0;
      (Ke || oe.has("hideNameSeed")) && function() {
        const ee = new Map;
        for (const Qe of re.ids()) {
          const je = re.getName(Qe),
            le = re.getSetting(Qe, "hideNameSeed");
          void 0 !== je && void 0 !== le && null !== le && ee.set(je, le)
        }
        Me.e.replaceAll(ee)
      }(), we({
        kind: "roster",
        members: Ke,
        settings: oe
      })
    })), (0, Ye.g)(Re.R, (ee => {
      const Qe = (0, ne.c)(Re.R, ee);
      if (void 0 !== Qe) {
        for (const {
            Tl: ee,
            Ul: je,
            ql: le
          }
          of Qe) oe[ee] = {
          ...oe[ee],
          [je]: le
        };
        we({
          kind: "cosmetics",
          updates: Qe
        })
      }
    })), (0, Ye.c)((() => {
      re.clear(), oe = {}, Me.e.clear(), we({
        kind: "reset",
        resume: !1
      })
    })), (0, Ye.f)((() => {
      re.clear(), we({
        kind: "reset",
        resume: !0
      })
    }))
  },
  58374: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      packetTapSource: () => ie
    });
    var le = je(2407),
      Me = je(45026),
      ae = je(6823),
      Re = je(45284),
      ne = je(39735),
      Ye = je(20),
      re = je(6834);

    function oe(ee) {
      const Qe = ee.host(),
        je = [],
        le = [NaN, NaN, NaN];
      let ae = Number.MAX_SAFE_INTEGER,
        Re = !1;
      if (null !== Qe && void 0 !== Qe && Qe.isCoreRunning)
        if (Qe.api.readPosition(Qe.api.localId, le)) {
          Re = Qe.chunks.isLoaded(le[0], le[1], le[2]);
          const ee = Qe.api.apiView;
          ae = Math.max(Math.abs(Me.p.localVel(ee, 0, 0)), Math.abs(Me.p.localVel(ee, 0, 1)), Math.abs(Me.p.localVel(ee, 0, 2))), Re || je.push("the player's chunk isn't stored")
        } else je.push("the local player hasn't spawned");
      else je.push("no game session");
      const ne = ee.header();
      let oe = !0;
      if (ee.rendererBound()) {
        var Ke, ie;
        const ee = null !== (Ke = null === ne || void 0 === ne ? void 0 : ne.firstView) && void 0 !== Ke ? Ke : re.X.NotYet,
          Qe = null !== (ie = null === ne || void 0 === ne ? void 0 : ne.renderPending) && void 0 !== ie ? ie : 0;
        ee === re.X.NotYet && (oe = !1, je.push("the first view hasn't drawn")), 0 !== Qe && (oe = !1, je.push(`${Qe} renderer jobs pending`))
      }
      const Ae = Re ? 0 : 1;
      return {
        gameState: Ye.d.get("gameState"),
        playerChunkReady: Re,
        pendingChunks: Ae,
        pendingByQueue: {
          playerChunk: Ae
        },
        sceneReady: oe,
        notReady: je,
        playerPosition: le,
        playerSpeed: ae
      }
    }
    const Ke = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ie(ee) {
      const Qe = () => {
          const ee = (0, ne.k)();
          return null !== ee && void 0 !== ee && ee.isCoreRunning ? ee : null
        },
        je = [0, 0, 0];
      return {
        loadState: () => {
          const je = oe({
              host: ne.k,
              ...ee
            }),
            le = Qe(),
            [ae, Re, Ye] = je.playerPosition;
          let re = 0;
          if (le && Number.isFinite(ae) && Number.isFinite(Re) && Number.isFinite(Ye))
            for (const [ee, Qe, ne] of Ke) le.chunks.isLoaded(ae + ee * Me.C, Re + Qe * Me.C, Ye + ne * Me.C) || re++;
          else re = 1;
          return {
            ...je,
            pendingChunks: re,
            pendingByQueue: {
              ...je.pendingByQueue,
              toRequest: re,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var Qe, je;
          return null !== (Qe = null === (je = ee.header()) || void 0 === je ? void 0 : je.tickIndex) && void 0 !== Qe ? Qe : null
        },
        pose: () => {
          const ee = Qe();
          if (null === ee || void 0 === ee || !ee.api.readPosition(ee.api.localId, je)) return null;
          const le = ee.api.apiView;
          return {
            p: [je[0], je[1], je[2]],
            h: Me.p.heading(le, 0),
            pi: Me.p.pitch(le, 0)
          }
        },
        eye: () => {
          const ee = Qe();
          if (!ee) return null;
          const je = ee.api.apiView;
          return [Me.p.nMe(je, 0, 0), Me.p.nMe(je, 0, 1), Me.p.nMe(je, 0, 2)]
        },
        look: ee => {
          const je = Qe();
          return !!je && (je.clientApi.turnCamera([ee[0], ee[1], ee[2]], 0), !0)
        },
        move: ee => {
          var je;
          const le = Qe();
          return null !== (je = null === le || void 0 === le ? void 0 : le.padMove(ee.x, ee.y, ee.speed, ee.headingOffset, ee.padBits, 0)) && void 0 !== je && je
        },
        blockAt: (ee, je, le) => {
          const Me = Qe();
          return Me ? Me.chunks.ER(ee, je, le) : null
        },
        roomPlayers: () => Re.g.ids().length,
        otherPlayerNames: () => {
          var ee;
          const je = null === (ee = Qe()) || void 0 === ee ? void 0 : ee.api.localId;
          return Re.g.ids().filter((ee => +ee !== je)).map((ee => Re.g.getName(ee))).filter((ee => !!ee))
        },
        clientOption: ee => le.e.values[ee],
        onTicks: ee => (0, ae.E)((Qe => {
          Qe > 0 && ee()
        }))
      }
    }
  },
  43018: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Qe = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const le of ee.Ye) {
          let ee = this.members.get(le.oe);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(le.oe, ee), Qe.added.push(le.oe)), null !== le.Ke && (ee.name = le.Ke), null !== le.ie || le.Ae.length > 0) {
            const je = null === le.ie ? {} : JSON.parse(le.ie);
            Object.assign(ee.settings, je);
            for (const Qe of le.Ae) delete ee.settings[Qe], je[Qe] = void 0;
            Qe.settingChanges.push({
              playerId: le.oe,
              settings: je
            })
          }
        }
        for (const le of ee.fe) {
          const ee = this.members.get(le);
          var je;
          if (ee) this.members.delete(le), Qe.removed.push({
            playerId: le,
            name: null !== (je = ee.name) && void 0 !== je ? je : void 0
          })
        }
        return Qe
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Qe, je;
        return null !== (Qe = null === (je = this.members.get(ee)) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : void 0
      }
      getSettings(ee) {
        var Qe;
        return null === (Qe = this.members.get(ee)) || void 0 === Qe ? void 0 : Qe.settings
      }
      getSetting(ee, Qe) {
        var je;
        return null === (je = this.members.get(ee)) || void 0 === je ? void 0 : je.settings[Qe]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);