export const id = 73;
export const ids = [73];
export const modules = {
  53270: (ee, Me, Pe) => {
    var Be = {
      "./bedwars/bedwarsClient": [41855, 189, 10],
      "./bridgeBattle/bridgeBattleClient": [41943, 11],
      "./buildAFactory2/buildAFactory2Client": [41027, 93, 90, 91, 271, 287, 12],
      "./classic/classicClient": [41945, 13],
      "./classic/smp2/smp2Client": [41948, 14],
      "./clutch/clutchClient": [41961, 15],
      "./containmentBreach/containmentBreachClient": [41970, 237, 16],
      "./cooking/cookingClient": [42100, 17],
      "./defusal/defusalClient": [42104, 18],
      "./frontline/frontlineClient": [42113, 93, 90, 91, 19],
      "./goalRush/goalRushClient": [42131, 20],
      "./greenville/greenvilleClient": [42133, 182, 238, 21],
      "./hideseek/hideseekClient": [42170, 22],
      "./luckyBedwars/luckyBedwarsClient": [42178, 23],
      "./murderMystery/murderMysteryClient": [42187, 24],
      "./ninetyNineNights/ninetyNineNightsClient": [42192, 25],
      "./oneBlock/oneBlockClient": [42197, 26],
      "./plots/plotsClient": [42214, 27],
      "./pvpCiv/pvpCivClient": [42293, 28],
      "./secretSanta/secretSantaClient": [42302, 29],
      "./shooting/shootingClient": [42306, 293, 30],
      "./skyIslands/skyIslandsClient": [42311, 31],
      "./skyblock/skyblockClient": [41091, 93, 280, 271, 182, 264, 32],
      "./snowballForts/snowballFortsClient": [42315, 294, 33],
      "./tsunami/tsunamiClient": [42321, 34]
    };

    function fe(ee) {
      if (!Pe.o(Be, ee)) return Promise.resolve().then((() => {
        var Me = new Error("Cannot find module '" + ee + "'");
        throw Me.code = "MODULE_NOT_FOUND", Me
      }));
      var Me = Be[ee],
        fe = Me[0];
      return Promise.all(Me.slice(1).map(Pe.e)).then((() => Pe(fe)))
    }
    fe.keys = () => Object.keys(Be), fe.id = 53270, ee.exports = fe
  },
  38830: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue,
      i: () => Qe,
      k: () => ge,
      m: () => Fe,
      q: () => Ze
    });
    var Be = Pe(669),
      fe = Pe(2047),
      Ee = Pe(5949);
    class Ne {
      constructor(ee, Me) {
        this.width = ee, this.TK = Me, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Me)
      }
      push(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = this.data,
          Be = this.next * this.width;
        for (let fe = 0; fe < this.width; fe++) Pe[Be + fe] = ee[Me + fe];
        this.next = (this.next + 1) % this.TK, this.size = Math.min(this.size + 1, this.TK)
      }
      rows() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Pe = [],
          Be = (this.next - this.size + this.TK) % this.TK;
        for (let fe = 0; fe < this.size; fe++) {
          const Ee = (Be + fe) % this.TK * this.width;
          this.data[Ee + ee] >= Me && Pe.push(Array.from(this.data.subarray(Ee, Ee + this.width)))
        }
        return Pe
      }
      lines() {
        return this.rows().map((ee => ee.join(",")))
      }
    }
    const Qe = 10,
      Fe = {
        idle: 0,
        hU: 1,
        UW: 2,
        iW: 3,
        rO: 4
      },
      ge = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Ue = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      Ke = 12e3,
      ke = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      ie = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      de = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      me = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Oe = ["nowMs", "change", "count"];

    function Re(ee) {
      return "js" === ee ? Ue.jsClient : Ue.wasmClient
    }
    class ue {
      constructor() {
        this.steps = new Ne(Qe, Ke), this.events = new Ne(ie.length, Ke), this.frames = new Ne(de.length, Ke), this.cameraSets = new Ne(Ee.g, 256), this.changes = new Ne(Oe.length, 256)
      }
    }
    const Ze = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(ie.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ee, Me) {
        this.startedClient = ee, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Re(ee)) : Me && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Ue.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ue, null !== this.startedClient && this.changeAt(this.startedAtMs, Re(this.startedClient), 1))
      }
      step(ee, Me) {
        var Pe;
        ee[Me + 6] !== Fe.rO && (null === (Pe = this.rings) || void 0 === Pe || Pe.steps.push(ee, Me))
      }
      cameraSet(ee, Me) {
        var Pe;
        null === (Pe = this.rings) || void 0 === Pe || Pe.cameraSets.push(ee, Me)
      }
      mouseMove(ee, Me) {
        const Pe = this.rings;
        if (null === Pe) return;
        const Be = this.sample;
        Be[0] = ee.timeStamp, Be[1] = performance.now(), Be[2] = ee.movementX, Be[3] = ee.movementY, Be[4] = Me ? 1 : 0, Pe.events.push(Be)
      }
      frame(ee, Me, Pe, Be) {
        const fe = this.rings;
        if (null === fe || Be === ge.none) return;
        const Ee = this.sample;
        Ee[0] = performance.now(), Ee[1] = ee, Ee[2] = Me, Ee[3] = Pe, Ee[4] = Be, fe.frames.push(Ee)
      }
      change(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ee, Me)
      }
      changeAt(ee, Me, Pe) {
        const Be = this.rings;
        if (null === Be) return;
        const fe = this.sample;
        fe[0] = ee, fe[1] = Me, fe[2] = Pe, Be.changes.push(fe)
      }
      dumpText() {
        var ee, Me;
        const Pe = this.rings;
        return [`look records (${this.startedClient}): ${ke.join(",")}`, ...null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${ie.join(",")}`, ...null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.events.lines()) && void 0 !== Me ? Me : []].join("\n")
      }
      toJson(ee, Me) {
        var Pe;
        const fe = ee - 6e4,
          Ee = this.rings,
          Ne = function(ee, Me) {
            var Pe;
            let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ee = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.rows(Be, fe)) && void 0 !== Pe ? Pe : [];
            return {
              columns: Me,
              fromMs: 0 === Ee.length ? null : Ee[0][Be],
              rows: Ee
            }
          };
        return {
          version: Be.d,
          client: null !== (Pe = this.startedClient) && void 0 !== Pe ? Pe : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ee,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ER: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Me,
          outcomes: Fe,
          frameKinds: ge,
          changes: Ue,
          lookSteps: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.steps, ke),
          mouseMoves: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.events, ie, 1),
          frames: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.frames, de),
          cameraSets: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.cameraSets, me),
          pageChanges: Ne(null === Ee || void 0 === Ee ? void 0 : Ee.changes, Oe)
        }
      }
      save(ee) {
        const Me = JSON.stringify(this.toJson(performance.now(), ee));
        (0, fe.d)(new Blob([Me], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10335: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      f: () => Ne,
      i: () => Qe,
      k: () => Fe
    });
    var Be = Pe(26);
    const fe = "touchSprintChanged";
    let Ee = !0;

    function Ne() {
      return Ee
    }

    function Qe(ee) {
      ee !== Ee && (Ee = ee, Be.i.cU(fe, ee))
    }

    function Fe(ee, Me) {
      return null !== ee && null !== Me && ee > Me
    }
  },
  53261: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      g: () => fe
    });
    const Be = ["recording", "freecam", "keyframe"];

    function fe() {
      const ee = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ee[1]) << 32n | BigInt(ee[0])
    }
  },
  36044: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      e: () => Fe
    });
    var Be = Pe(24);
    const fe = 24,
      Ee = "farNametags",
      Ne = 1e5;

    function Qe() {
      var ee;
      return null === (ee = Be.d.get("showDistantNametags")) || void 0 === ee || ee
    }

    function Fe() {
      var ee;
      return null !== (ee = function() {
        const ee = new URLSearchParams(window.location.search).get(Ee),
          Me = null === ee || "" === ee ? NaN : Number(ee);
        return Number.isFinite(Me) && Me >= 0 ? Math.min(Me, Ne) : null
      }()) && void 0 !== ee ? ee : Qe() ? 0 : fe
    }
  },
  44674: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      blockIdOf: () => Qg.d,
      clearWasmCameraScreen: () => If,
      creativeItemIds: () => uB.creativeItemIds,
      decodeMapSettings: () => Ug,
      drainTextRerasters: () => hQ.e,
      enchantmentPerksOf: () => uB.enchantmentPerksOf,
      endGameHost: () => rg,
      followCursorAim: () => gg,
      followMenuPrefs: () => IE,
      loadAudio: () => Og,
      loadClientGame: () => mg,
      loadTextIcons: () => hQ.g,
      rasterText: () => sQ.d,
      readBoardToEdit: () => Ng,
      readDrawCensus: () => Kg.f,
      setTextHost: () => hQ.o,
      setTextLocalPlayer: () => hQ.p,
      showInCreativeInvenOf: () => uB.showInCreativeInvenOf,
      startGameHost: () => Sg,
      startShellAnalytics: () => Bg,
      startSkyFeed: () => SF,
      textChanged: () => hQ.t,
      warmText: () => sQ.i,
      wasmCameraScreen: () => rf
    });
    Pe(39029);
    var Be = Pe(24),
      fe = Pe(39276),
      Ee = Pe(41757),
      Ne = Pe(26),
      Qe = Pe(4853),
      Fe = Pe(39273),
      ge = Pe(1465),
      Ue = Pe(659),
      Ke = Pe(40758),
      ke = Pe(5944),
      ie = Pe(38676),
      de = Pe(43585);
    const me = de.Kb / 4,
      Oe = de.r.PlaySound,
      Re = de.r.SoundReset,
      ue = ke.Q.ReplayFailed,
      Ze = ke.Q.RecorderEvent;
    class Se {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ee, this.memory = Me, this.audio = Pe, this.serverIds = new Int32Array(256).fill(de.Tc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(de.y.BYTES)), this.renderPtr = 0, this.TK = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new de.W(ee, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.jNe(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ee, Me) {
        const Pe = this.eventView();
        return new Uint8Array(Pe.buffer, Pe.byteOffset + ee, Me)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return de.y.localId(this.apiView, 0)
      }
      localDeaths() {
        return de.y.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ee = this.apiView,
          Me = de.y.entRenderPtr(ee, 0),
          Pe = de.y.entVisPtr(ee, 0),
          Be = de.y.entCapacity(ee, 0);
        if (Me !== this.renderPtr || Pe !== this.visPtr || Be !== this.TK || this.renderBuffer !== this.buffer) {
          this.renderPtr = Me, this.visPtr = Pe, this.TK = Be, this.renderBuffer = this.buffer;
          const ee = this.memoryView(Float32Array, Me, Be * me, "the render array"),
            fe = this.memoryView(Uint8Array, Pe, Be, "the visibility array");
          this.renderCapacity = ee && fe ? Be : 0, this.render = ee && fe ? ee : new Float32Array(0), this.vis = ee && fe ? fe : new Uint8Array(0)
        }
      }
      memoryView(ee, Me, Pe, Be) {
        try {
          return (0, ie.p)(ee, this.memory().buffer, Me, Pe, Be)
        } catch (fe) {
          return this.keepCorruption(fe), null
        }
      }
      memoryData(ee, Me, Pe, Be) {
        try {
          return (0, ie.g)(this.memory().buffer, ee, Me, Pe, Be)
        } catch (fe) {
          return this.keepCorruption(fe), null
        }
      }
      scratchData(ee, Me) {
        const Pe = this.scratch(),
          Be = this.scratchView;
        return (null === Be || void 0 === Be ? void 0 : Be.buffer) === this.memory().buffer && Be.byteOffset === Pe && Be.byteLength >= ee ? Be : (this.scratchView = this.memoryData(Pe, ee, 8, Me), this.scratchView)
      }
      reportCorruption(ee) {
        this.keepCorruption(new ie.d(ee))
      }
      keepCorruption(ee) {
        if (!(ee instanceof ie.d)) throw ee;
        this.corruption ??= ee
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ee, Me, Pe) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Be,
          len: fe
        } = ee;
        this.eventsPtr = Be, this.eventsLen = fe, this.eventsBuffer = null;
        const Ee = this.eventView();
        for (let ge = 0; ge < fe;) {
          const ee = Ee.getUint32(ge, !0),
            Pe = 65535 & ee,
            Be = ee >>> 16,
            fe = ge + ke.N;
          if (Pe === de.r.EntitySpawned) {
            var Ne;
            if (Be !== de.Ob.BYTES) throw ve(Pe, ge, Be);
            const ee = de.Ob.serverId(Ee, fe);
            this.spawned(ee, de.Ob.index(Ee, fe), de.Ob.kind(Ee, fe)), null === (Ne = Me.entityAdded) || void 0 === Ne || Ne.call(Me, ee)
          } else if ((Pe === de.r.ChunkSlot || Pe === de.r.EntityInfoChanged) && !(0, de.ge)(Pe, Ee, fe, Be, Me)) throw ve(Pe, ge, Be);
          ge = fe + (0, ke.ne)(Be)
        }
        try {
          var Qe;
          null === (Qe = Me.afterPrescan) || void 0 === Qe || Qe.call(Me), this.throwCorruption(), !Pe() && this.dispatch(ee, Me, Pe) && (this.throwCorruption(), this.applyListener(), Me.afterWalk(ee.kind)), this.throwCorruption()
        } catch (Fe) {
          throw Fe instanceof ie.d && (this.corruption ??= Fe), Fe
        } finally {
          Pe() || null !== this.corruption || this.applyDespawns(fe, Me)
        }
      }
      applyDespawns(ee, Me) {
        const Pe = this.eventView();
        for (let fe = 0; fe < ee;) {
          const ee = Pe.getUint32(fe, !0),
            Ee = fe + ke.N;
          if ((65535 & ee) === de.r.EntityDespawned && ee >>> 16 === de.Ob.BYTES) {
            const ee = de.Ob.serverId(Pe, Ee);
            var Be;
            if (this.despawned(ee, de.Ob.index(Pe, Ee))) null === (Be = Me.entityRemoved) || void 0 === Be || Be.call(Me, ee)
          }
          fe = Ee + (0, ke.ne)(ee >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ee, Me, Pe) {
        const {
          len: Be,
          net: fe,
          netOffsets: Ee
        } = ee;
        let Ne = this.eventView(),
          Qe = 0;
        for (let De = 0; De < Be;) {
          const ee = Ne.getUint32(De, !0),
            Be = 65535 & ee,
            ne = ee >>> 16,
            Ae = De + ke.N;
          let ae = !1;
          if (Qe < fe.length && Ee[Qe] === De) Me.netEvent(fe[Qe]), Qe++, ae = !0;
          else if (Be === ke.Q.LocalPlayerBound) {
            var Fe;
            if (ne !== ke.Bb) throw ve(Be, De, ne);
            null === (Fe = Me.localPlayerBound) || void 0 === Fe || Fe.call(Me, Ne.getInt32(Ae, !0)), ae = !0
          } else if (Be === ke.Q.LocalHurt) {
            var ge;
            if (ne !== ke.zb) throw ve(Be, De, ne);
            null === (ge = Me.localHurt) || void 0 === ge || ge.call(Me, Ne.getInt32(Ae, !0), Ne.getFloat32(Ae + 4, !0), Ne.getUint32(Ae + 8, !0)), ae = !0
          } else if (Be === ke.Q.AttackHit) {
            var Ue;
            if (ne !== ke.b) throw ve(Be, De, ne);
            const ee = Ne.getFloat32(Ae, !0),
              Pe = Ne.getFloat32(Ae + 4, !0),
              fe = Ne.getFloat32(Ae + 8, !0),
              Ee = Ne.getUint32(Ae + 12, !0);
            null === (Ue = Me.attackHit) || void 0 === Ue || Ue.call(Me, ee, Pe, fe, 0 !== (Ee & ke.i.Crit), 0 !== (Ee & ke.i.HitSelf))
          } else if (Be === ke.Q.PhysicsType) {
            var Ke;
            if (ne !== ke.$b) throw ve(Be, De, ne);
            null === (Ke = Me.physicsType) || void 0 === Ke || Ke.call(Me, Ne.getUint32(Ae, !0), Ne.getInt32(Ae + 4, !0)), ae = !0
          } else if (Be === ke.Q.VehicleEffect) {
            var ie;
            const ee = be(Ne, Ae, ne);
            if (null === ee) throw ve(Be, De, ne);
            null === (ie = Me.vehicleEffect) || void 0 === ie || ie.call(Me, ee.op, ee.name, ee.icon, ee.level, ee.durationMs), ae = !0
          } else if (Be === ke.Q.ZoomChanged) {
            var me;
            if (ne !== ke.Ud) throw ve(Be, De, ne);
            null === (me = Me.zoomChanged) || void 0 === me || me.call(Me, Ne.getFloat32(Ae, !0), Ne.getUint8(Ae + 4)), ae = !0
          } else if (Be === ke.Q.ZoomDisabled) {
            var Se;
            if (0 !== ne) throw ve(Be, De, ne);
            null === (Se = Me.zoomDisabled) || void 0 === Se || Se.call(Me), ae = !0
          } else if (Be === ke.Q.BhopDisabled) {
            var re;
            if (0 !== ne) throw ve(Be, De, ne);
            null === (re = Me.bhopDisabled) || void 0 === re || re.call(Me), ae = !0
          } else if (Be === ke.Q.GameCamera) {
            var Ie;
            null === (Ie = Me.gameCamera) || void 0 === Ie || Ie.call(Me, new Uint8Array(Ne.buffer, Ne.byteOffset + Ae, ne).slice()), ae = !0
          } else if (Be === de.r.ChunkSlot || Be === de.r.EntityInfoChanged);
          else if (Be >= Oe && Be <= Re) {
            if (this.audio && !this.audio.onAudioEvent(Be, Ne, Ae, ne)) throw ve(Be, De, ne)
          } else if (Be >= ue && Be <= Ze) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Be, Ne, Ae, ne)) throw ve(Be, De, ne);
              ae = !0
            }
          } else if (Be >= de.hd && Be <= de.ld && Be !== ke.Q.EnvLighting) {
            if (!(0, de.ge)(Be, Ne, Ae, ne, Me)) throw ve(Be, De, ne);
            ae = !0
          }
          if (ae) {
            if (Pe()) return !1;
            Ne = this.eventView()
          }
          De = Ae + (0, ke.ne)(ne)
        }
        return !Pe()
      }
      applyListener() {
        var ee;
        if (!this.audio) return;
        const Me = de.y.audioViewPtr(this.apiView, 0),
          Pe = this.memory().buffer;
        let Be = this.audioView;
        (null === (ee = Be) || void 0 === ee ? void 0 : ee.buffer) === Pe && Be.byteOffset === Me || (Be = (0, ie.g)(Pe, Me, de.B.BYTES, 8, "the audio view"), this.audioView = Be), Be && this.audio.applyListener(Be)
      }
      indexOf(ee) {
        return this.indexById.get("number" === typeof ee ? ee : +ee)
      }
      isLocal(ee) {
        return ee !== de.Tc && ee === de.y.localId(this.apiView, 0)
      }
      pI(ee) {
        const Me = [0, 0, 0];
        return this.readPosition("number" === typeof ee ? ee : +ee, Me) ? Me : null
      }
      readPosition(ee, Me) {
        const Pe = this.apiView;
        if (void 0 !== this.indexById.get(ee) && this.isLocal(ee)) {
          for (let ee = 0; ee < 3; ee++) Me[ee] = de.y.localPos(Pe, 0, ee);
          return !0
        }
        return this.readDrawnPosition(ee, Me)
      }
      readDrawnPosition(ee, Me) {
        const Pe = this.apiView,
          Be = this.indexById.get(ee);
        if (void 0 === Be || Be >= this.renderCapacity) return Me[0] = Me[1] = Me[2] = NaN, !1;
        const fe = Be * me;
        for (let Ee = 0; Ee < 3; Ee++) Me[Ee] = this.render[fe + Ee] + de.y.origin(Pe, 0, Ee);
        return !0
      }
      checkValid(ee) {
        return void 0 !== this.indexOf(ee)
      }
      isAlive(ee) {
        const Me = this.indexOf(ee);
        if (void 0 === Me) return null;
        if (this.ensureViews(), Me >= this.renderCapacity) return null;
        const Pe = this.vis[Me];
        return 0 === Pe ? null : 0 !== (Pe & de.fe.Alive)
      }
      getEntityType(ee) {
        const Me = this.indexOf(ee);
        return void 0 === Me ? this.isLocal("number" === typeof ee ? ee : +ee) ? "Player" : null : Ie(this.kinds[Me])
      }
      spawned(ee, Me, Pe) {
        if (Me >= 1048576) throw new ie.d(`entity ${ee} spawned at index ${Me}`);
        this.ensureIndex(Me), this.serverIds[Me] === ee && null !== this.idStr[Me] || (this.idStr[Me] = String(ee)), this.serverIds[Me] = ee, this.kinds[Me] = Pe, this.indexById.set(ee, Me)
      }
      despawned(ee, Me) {
        let Pe = !1;
        return this.indexById.get(ee) === Me && (this.indexById.delete(ee), Pe = !0), Me < this.serverIds.length && this.serverIds[Me] === ee && (this.serverIds[Me] = de.Tc, this.kinds[Me] = 0, this.idStr[Me] = null), Pe
      }
      ensureIndex(ee) {
        const Me = this.serverIds.length;
        if (ee < Me) return;
        let Pe = 2 * Me;
        for (; Pe <= ee;) Pe *= 2;
        const Be = new Int32Array(Pe).fill(de.Tc);
        Be.set(this.serverIds), this.serverIds = Be;
        const fe = new Uint16Array(Pe);
        fe.set(this.kinds), this.kinds = fe;
        for (let Ee = Me; Ee < Pe; Ee++) this.idStr.push(null)
      }
      eventView() {
        const ee = this.memory().buffer;
        return ee !== this.eventsBuffer && (this.eventsBuffer = ee, this.events = new DataView(ee, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ee = this.memory().buffer;
        this.buffer = ee, this.viewPtr < 0 && (this.viewPtr = this.core.jEe()), this.view = new DataView(ee, this.viewPtr, de.y.BYTES), this.rereadDirectory()
      }
    }

    function re(ee) {
      return ee >>> de.c === de.v.Item
    }

    function Ie(ee) {
      var Me, Pe;
      const Be = ee & de.g;
      switch (ee >>> de.c) {
        case de.v.Lifeform:
          return null !== (Me = Ue.g[Be]) && void 0 !== Me ? Me : null;
        case de.v.Throwable:
          return null !== (Pe = Ke.l[Be]) && void 0 !== Pe ? Pe : null;
        case de.v.Mesh:
          return "Mesh";
        case de.v.Audio:
          return "AudioEntity";
        case de.v.Item:
          return "Item";
        default:
          return null
      }
    }
    const De = new TextDecoder;

    function be(ee, Me, Pe) {
      if (Pe < ke.td.HEAD_BYTES) return null;
      const Be = ee.getUint32(Me, !0),
        fe = ee.getUint32(Me + 20, !0),
        Ee = ee.getUint32(Me + 24, !0),
        Ne = ke.td.HEAD_BYTES + (0, ke.ne)(fe);
      if (Be !== ke.td.UPDATE && Be !== ke.td.REMOVE || fe > Pe || Ne + Ee > Pe) return null;
      const Qe = (Pe, Be) => De.decode(new Uint8Array(ee.buffer, ee.byteOffset + Me + Pe, Be)),
        Fe = ee.getFloat64(Me + 12, !0);
      return {
        op: Be,
        level: ee.getFloat64(Me + 4, !0),
        durationMs: Number.isNaN(Fe) ? null : Fe,
        name: Qe(ke.td.HEAD_BYTES, fe),
        icon: Qe(Ne, Ee)
      }
    }

    function ve(ee, Me, Pe) {
      return new ie.d(`event ${ee} at ${Me} of ${Pe} bytes`)
    }
    var ne = Pe(7631),
      Ae = Pe(349),
      ae = Pe(1394),
      oe = Pe(41753),
      we = Pe(39303),
      Je = Pe(2279),
      Xe = Pe(43827),
      le = Pe(2239),
      Ge = Pe(39198),
      Ve = Pe(41795),
      ye = Pe(41776),
      Le = Pe(41763),
      Ce = Pe(43613),
      We = Pe(3506),
      Ye = Pe(41788);

    function Te(ee) {
      if (!(0, Ye.e)(ee)) return null;
      const Me = Number(ee);
      return (0 | Me) === Me ? Me : null
    }
    class xe {
      constructor(ee) {
        this.api = ee, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, Le.k)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.WE = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = de.Tc, this.localName = String(de.Tc)
      }
      readView() {
        this.defaultPoseRead = !1, this.WE = null;
        const ee = this.api.queries.directorView() >= de.Cb.BYTES ? this.api.scratchData(de.Cb.BYTES, "the director's view") : null;
        null !== ee && (this.defaultFov = (0, le.F)(de.Cb.fov(ee, 0)), this.baseFov = (0, le.F)(de.Cb.baseFov(ee, 0)), this.aspect = de.Cb.aspect(ee, 0), this.bodyHeading = de.Cb.bodyHeading(ee, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ee) {
        this.viewHeading = ee
      }
      get localPlayerId() {
        const ee = de.y.localId(this.api.apiView, 0);
        return ee !== this.localId && (this.localId = ee, this.localName = String(ee)), this.localName
      }
      getEntityPosition(ee) {
        return this.readEntity(ee) ? this.entityFeet : null
      }
      getEntityAimPoint(ee) {
        return this.readEntity(ee) ? this.entityAim : null
      }
      getEntityHeading(ee) {
        const Me = Te(ee);
        if (null === Me) return null;
        const Pe = de.y.localId(this.api.apiView, 0);
        return Me === Pe && Pe !== de.Tc ? this.viewHeading : this.readEntity(ee) ? this.entityHeading : null
      }
      getEntityPitch(ee) {
        return this.readEntity(ee) ? this.entityPitch : null
      }
      getEntityLookHeading(ee) {
        return this.readEntity(ee) ? this.entityLookHeading : null
      }
      raycastTerrain(ee, Me, Pe) {
        const Be = this.api.queries.cameraSweep(ee[0], ee[1], ee[2], Me[0], Me[1], Me[2], Pe);
        return Be < Pe - 1e-6 ? Be : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ee = this.defaultPose;
        ee.fov = this.defaultFov;
        const Me = this.api.queries.directorDefaultPose() >= de.sb.BYTES ? this.api.scratchData(de.sb.BYTES, "the director's default pose") : null;
        if (null === Me) return ee;
        for (let Pe = 0; Pe < 3; Pe++) ee.position[Pe] = de.sb.eye(Me, 0, Pe);
        return ee.heading = de.sb.heading(Me, 0), ee.pitch = de.sb.pitch(Me, 0), ee
      }
      getDefaultFov() {
        return this.defaultFov
      }
      getBaseFov() {
        return this.baseFov
      }
      getAspectRatio() {
        return this.aspect
      }
      readEntity(ee) {
        const Me = Te(ee);
        if (null === Me) return !1;
        if (Me === this.WE) return this.entityLive;
        this.WE = Me;
        const Pe = this.api.queries.directorEntity(Me) >= de.wb.BYTES ? this.api.scratchData(de.wb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Pe, null === Pe) return !1;
        for (let Ee = 0; Ee < 3; Ee++) this.entityFeet[Ee] = de.wb.feet(Pe, 0, Ee), this.entityAim[Ee] = this.entityFeet[Ee];
        this.entityAim[1] += de.wb.eyeHeight(Pe, 0), this.entityHeading = de.wb.heading(Pe, 0);
        const Be = de.wb.pitch(Pe, 0);
        this.entityPitch = Number.isNaN(Be) ? null : Be;
        const fe = de.wb.lookHeading(Pe, 0);
        return this.entityLookHeading = Number.isNaN(fe) ? null : fe, !0
      }
    }
    const He = {
        mode: "default"
      },
      qe = {
        show: () => {},
        clear: () => {}
      };

    function ze() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class pe {
      constructor(ee) {
        this.options = ee, this.nK = void 0, this.director = void 0, this.latest = He, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          fC: 0,
          gC: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = de.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.ti = new Int32Array(3 * de.Pd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * de.Pd), this.nK = new xe(ee.api), this.director = new ye.b(this.nK)
      }
      settingsChanged(ee) {
        let Me = He;
        if (ee.length > 0) try {
          Me = (0, Ce.c)(ee)
        } catch {}
        this.latest = Me, this.pending = Me
      }
      call(ee, Me, Pe, Be, fe, Ee) {
        var Ne, Qe;
        this.holding = !1;
        const Fe = this.answeredPose && 0 === (Be & de.zb.Held);
        let ge;
        try {
          ge = this.answer(ee, Me, Pe, Be, fe, Ee), this.threw = !1
        } catch (Ue) {
          this.options.reportError(Ue);
          ge = !this.threw && this.answeredPose && !Fe ? this.sendLastPose() : de.ob.None, this.threw = !0
        }
        return this.answeredPose = ge !== de.ob.None, this.holding = this.answeredPose && !Fe, null === (Ne = (Qe = this.options).showFacing) || void 0 === Ne || Ne.call(Qe, this.holding ? this.facing : null), ge
      }
      holdsView() {
        return this.holding
      }
      answer(ee, Me, Pe, Be, fe, Ee) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          nK: Ne
        } = this;
        Ne.readView();
        if (0 !== (Be & de.zb.Held) || Ne.setViewHeading((0, Ge.A)(Ne.bodyHeading)), void 0 !== this.pending) {
          const ee = this.pending;
          this.pending = void 0, this.director.setSettings(ee), this.syncShownSettings()
        }
        this.readLook((0, We.g)(Me), (0, We.g)(Pe), Be, (0, We.g)(fe), (0, We.g)(Ee));
        const Qe = this.director.update(ee / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Qe) return de.ob.None;
        const Fe = this.lastPose;
        return (0, Le.j)(Qe.position, Fe.position), Fe.heading = (0, Ge.A)(Qe.heading), Fe.pitch = (0, Ge.i)(Qe.pitch), Fe.fovRadians = (0, le.l)(Qe.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return de.ob.Pose;
        switch (this.facing) {
          case "camera":
            return de.ob.FaceCamera;
          case "cursor":
            return de.ob.FaceCursor;
          default:
            return de.ob.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ee,
          heading: Me,
          pitch: Pe,
          fovRadians: Be
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ee[0], ee[1], ee[2], Me, Pe, Be) ? de.ob.None : this.lastAnswer
      }
      afterFrame(ee) {
        ee ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = He, this.idle()
      }
      restart() {
        const ee = this.holding;
        this.idle(), this.holding = ee
      }
      idle() {
        var ee, Me;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new ye.b(this.nK), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ee = (Me = this.options).showFacing) || void 0 === ee || ee.call(Me, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ee = this.director.getSettings();
        if (ee === this.shownSettings) return;
        this.shownSettings = ee;
        const Me = (0, Ve.e)(ee);
        this.facing = Me.facing, this.mouseTurns = Me.mouseTurns
      }
      readLook(ee, Me, Pe, Be, fe) {
        const Ee = this.look,
          Ne = 0 !== (Pe & de.zb.LookPointed);
        if (null === this.mouseTurns && !Ne) return Ee.fC = 0, Ee.gC = 0, void(Ee.pointedAt = void 0);
        let Qe;
        Ne && (this.pointedAt.heading = Be, this.pointedAt.pitch = fe, Qe = this.pointedAt);
        const {
          nK: Fe
        } = this;
        Fe.setViewHeading((0, Ve.c)(Fe.getViewHeading(), ee, Me, Qe, "look" === this.mouseTurns, Ee))
      }
      writeCentres(ee) {
        const Me = this.next,
          Pe = Math.min(ee.length, de.Pd);
        for (let Be = 0; Be < Pe; Be++)
          for (let Pe = 0; Pe < 3; Pe++) Me[3 * Be + Pe] = Math.floor(ee[Be][Pe] / de.E);
        this.setCentres(Pe)
      }
      setCentres(ee) {
        const {
          ti: Me,
          next: Pe
        } = this;
        let Be = ee === this.centresLen;
        for (let fe = 0; Be && fe < 3 * ee; fe++) Be = Me[fe] === Pe[fe];
        Be || (Me.fill(0), Me.set(Pe.subarray(0, 3 * ee)), this.centresLen = ee, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ee = this.options.cmd();
        null !== ee && (0, de.Of)(ee, 0, this.ti, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ee, Me, Pe;
        return null !== (ee = null === (Me = (Pe = this.options).screen) || void 0 === Me ? void 0 : Me.call(Pe)) && void 0 !== ee ? ee : qe
      }
      hidden() {
        var ee;
        return (null !== (ee = this.options.isPageHidden) && void 0 !== ee ? ee : ze)()
      }
      now() {
        var ee, Me, Pe;
        return null !== (ee = null === (Me = (Pe = this.options).now) || void 0 === Me ? void 0 : Me.call(Pe)) && void 0 !== ee ? ee : performance.now()
      }
    }
    var ce = Pe(41703),
      je = Pe(38688);
    const se = de.E * de.E * de.E,
      he = Math.log2(de.E),
      te = de.E - 1,
      eM = 65535,
      MM = de.Q.BYTES / 4,
      PM = new Uint16Array(se);

    function BM(ee, Me, Pe) {
      return ee * de.E * de.E + Me * de.E + Pe
    }
    class fM {
      constructor(ee) {
        this.chunk = ee
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ee, Me, Pe) {
        return BM(ee, Me, Pe)
      }
    }
    class EM {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class NM {
      constructor(ee, Me, Pe, Be) {
        this.table = ee, this.slot = Me, this.generation = Pe, this.epoch = Be, this.Hk = new fM(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = PM, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Fm() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get qi() {
        const ee = this.gameVoxels(),
          Me = this.layers ??= new Uint16Array(de.E);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Pe = 0; 0 !== this.staleLayers; Pe++) {
          const Be = 1 << Pe;
          0 !== (this.staleLayers & Be) && (this.staleLayers &= ~Be, Me[Pe] = QM(ee, Pe))
        }
        return Me
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ee = this.voxelData(),
          Me = this.writes;
        if (null === Me || 0 === Me.ids.size) return ee;
        if (Me.from !== ee) {
          const Pe = Me.patched ??= new Uint16Array(se);
          Pe.set(ee);
          for (const [ee, Be] of Me.ids) Pe[ee] = Be;
          Me.from = ee
        }
        return Me.patched
      }
      written(ee) {
        var Me;
        return null === (Me = this.writes) || void 0 === Me ? void 0 : Me.ids.get(ee)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ee, Me, Pe) {
        const Be = this.writes ??= new EM;
        Be.ids.set(ee, Me), Pe && Be.cleared.add(ee), null !== Be.from && (Be.patched[ee] = Me);
        const fe = 1 << (ee >> he & te);
        Be.layers |= fe, this.staleLayers |= fe, this.writeCount++
      }
      clearWrites() {
        const ee = this.writes;
        null !== ee && (this.staleLayers |= ee.layers, ee.ids.clear(), ee.cleared.clear(), ee.layers = 0, ee.from = null)
      }
      dataCleared(ee) {
        var Me;
        return !0 === (null === (Me = this.writes) || void 0 === Me ? void 0 : Me.cleared.has(ee))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ee = this.table.slotWords(),
          Me = this.slot * MM;
        if (this.epoch !== this.table.epoch || Me + MM > ee.length || 0 === ee[Me + 3] || ee[Me + 2] !== this.generation) return this.data = PM, this.dataPtr = 0, PM;
        this.version = ee[Me + 1];
        const Pe = ee[Me + 0],
          Be = ee.buffer;
        return Pe === this.dataPtr && Be === this.dataBuffer || (this.dataPtr = Pe, this.dataBuffer = Be, this.data = this.table.voxelsAt(Be, Pe)), this.data
      }
    }

    function QM(ee, Me) {
      const Pe = ee[Me * de.E];
      for (let Be = 0; Be < de.E; Be++) {
        const fe = BM(Be, Me, 0);
        for (let Me = 0; Me < de.E; Me++)
          if (ee[fe + Me] !== Pe) return eM
      }
      return Pe
    }
    const FM = new Uint32Array(0);

    function gM(ee, Me, Pe) {
      return BM(ee & te, Me & te, Pe & te)
    }
    class UM {
      constructor(ee, Me) {
        this.memory = ee, this.apiView = Me, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = FM, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = FM, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ee, Me, Pe, Be, fe, Ee) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Ee === de.R.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Ee !== de.R.Stored && Ee !== de.R.Unloaded) throw new ie.d(`ChunkSlot flags ${Ee}`);
        const Ne = (0, je.b)(ee, Me, Pe);
        if (Ne < 0) return;
        if (Ee === de.R.Unloaded) return void this.chunks.delete(Ne);
        const Qe = this.chunks.get(Ne);
        (null === Qe || void 0 === Qe ? void 0 : Qe.slot) === Be && Qe.generation === fe || this.chunks.set(Ne, new NM(this, Be, fe, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ee = this.apiView(),
          Me = de.y.chunkSlotsPtr(ee, 0),
          Pe = de.y.chunkSlotsLen(ee, 0);
        Me === this.slotsPtr && Pe === this.slotsLen || (this.slotsPtr = Me, this.slotsLen = Pe, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ee = this.apiView(),
          Me = de.y.walkThroughPtr(ee, 0),
          Pe = de.y.walkThroughLen(ee, 0);
        Me === this.walkPtr && Pe === this.walkLen || (this.walkPtr = Me, this.walkLen = Pe, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ee of this.written) ee.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ee = this.memory().buffer;
        var Me;
        ee !== this.slotsBuffer && (this.slotsBuffer = ee, this.slots = null !== (Me = (0, ie.p)(Uint32Array, ee, this.slotsPtr, this.slotsLen * MM, "the chunk directory")) && void 0 !== Me ? Me : FM);
        return this.slots
      }
      voxelsAt(ee, Me) {
        try {
          var Pe;
          return null !== (Pe = (0, ie.p)(Uint16Array, ee, Me, se, "a chunk's voxels")) && void 0 !== Pe ? Pe : PM
        } catch (Be) {
          if (!(Be instanceof ie.d)) throw Be;
          return this.corruption ??= Be, PM
        }
      }
      chunk(ee, Me, Pe) {
        var Be;
        return null !== (Be = this.chunks.get((0, je.b)(ee, Me, Pe))) && void 0 !== Be ? Be : null
      }
      isLoaded(ee, Me, Pe) {
        return void 0 !== this.chunkAt(Math.floor(ee), Math.floor(Me), Math.floor(Pe))
      }
      bQ(ee, Me, Pe) {
        var Be;
        const fe = Math.floor(ee),
          Ee = Math.floor(Me),
          Ne = Math.floor(Pe),
          Qe = this.chunkAt(fe, Ee, Ne);
        if (!Qe) return 0;
        const Fe = gM(fe, Ee, Ne);
        return null !== (Be = Qe.written(Fe)) && void 0 !== Be ? Be : Qe.voxelData()[Fe]
      }
      setOverlay(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ee = this.chunkAt(ee, Me, Pe);
        return !!Ee && (Ee.hasWrites() || this.written.push(Ee), Ee.write(gM(ee, Me, Pe), Be, fe), !0)
      }
      version(ee, Me, Pe) {
        var Be, fe;
        return null !== (Be = null === (fe = this.chunks.get((0, je.b)(ee, Me, Pe))) || void 0 === fe ? void 0 : fe.Fm) && void 0 !== Be ? Be : null
      }
      scan(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        const Fe = de.E;
        let ge = 0;
        for (let Ue = Math.floor(Me / Fe); Ue * Fe < fe; Ue++) {
          const Ke = Ue * Fe,
            ke = Math.min(fe - Ke, Fe);
          for (let fe = Math.floor(ee / Fe); fe * Fe < Be; fe++) {
            const ie = fe * Fe,
              de = Math.min(Be - ie, Fe);
            for (let Be = Math.floor(Pe / Fe); Be * Fe < Ee; Be++) {
              const me = this.chunks.get((0, je.b)(fe, Ue, Be));
              if (!me) continue;
              const Oe = Be * Fe,
                Re = Math.max(Pe - Oe, 0),
                ue = Math.min(Ee - Oe, Fe),
                Ze = me.qi,
                Se = me.gameVoxels();
              for (let Pe = Math.max(Me - Ke, 0); Pe < ke; Pe++) {
                const Me = Ze[Pe];
                if (Me === eM || 0 !== Ne[Me]) {
                  ge++;
                  for (let Me = Math.max(ee - ie, 0); Me < de; Me++) {
                    const ee = BM(Me, Pe, 0);
                    for (let Be = Re; Be < ue; Be++) {
                      const fe = Se[ee + Be];
                      0 !== Ne[fe] && Qe.push(ie + Me, Ke + Pe, Oe + Be, fe)
                    }
                  }
                }
              }
            }
          }
        }
        return ge
      }
      columnTops(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        (0, ce.d)(((ee, Me, Pe) => {
          var Be;
          return null !== (Be = this.chunks.get((0, je.b)(ee, Me, Pe))) && void 0 !== Be ? Be : null
        }), eM, ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe)
      }
      dataCleared(ee, Me, Pe) {
        var Be;
        const fe = Math.floor(ee),
          Ee = Math.floor(Me),
          Ne = Math.floor(Pe);
        return !0 === (null === (Be = this.chunkAt(fe, Ee, Ne)) || void 0 === Be ? void 0 : Be.dataCleared(gM(fe, Ee, Ne)))
      }
      isWalkThrough(ee) {
        if (!Number.isInteger(ee) || ee < 0 || ee > 65535) return !1;
        const Me = this.walkWords(),
          Pe = ee >>> 5;
        return Pe < Me.length && 1 === (Me[Pe] >>> (31 & ee) & 1)
      }
      walkWords() {
        const ee = this.memory().buffer;
        var Me;
        ee !== this.walkBuffer && (this.walkBuffer = ee, this.walk = null !== (Me = (0, ie.p)(Uint32Array, ee, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Me ? Me : FM);
        return this.walk
      }
      chunkAt(ee, Me, Pe) {
        if ((0 | ee) !== ee || (0 | Me) !== Me || (0 | Pe) !== Pe) return;
        const Be = (0, je.b)(ee >> he, Me >> he, Pe >> he);
        return Be !== this.lastKey && (this.lastKey = Be, this.lastChunk = this.chunks.get(Be)), this.lastChunk
      }
    }
    var KM = Pe(41067),
      kM = Pe(40292),
      iM = Pe(40737),
      dM = Pe(38919),
      mM = Pe(39177),
      OM = Pe(36055),
      RM = Pe(41706),
      uM = Pe(219);
    const ZM = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      SM = [
        ["ZombieGrunt1", 34],
        ["ZombieGrunt2", 34],
        ["ZombieGrunt3", 34],
        ["ZombieHurt1", 34],
        ["ZombieHurt2", 34],
        ["ZombieHurt3", 34],
        ["ZombieHurt4", 34],
        ["bass", 35],
        ["bassattack", 35],
        ["bd", 35],
        ["bearRoar1", 15],
        ["bearRoar2", 15],
        ["bearRoar3", 15],
        ["bearRoar4", 15],
        ["bearRoar5", 15],
        ["beep", 38],
        ["bigDrumSwish1", 35],
        ["bigDrumSwish2", 35],
        ["bigDrumSwish3", 35],
        ["bow", 45],
        ["bucketEmpty1", 45],
        ["bucketEmpty2", 45],
        ["bucketEmpty3", 45],
        ["bucketFill1", 45],
        ["bucketFill2", 45],
        ["bucketFill3", 45],
        ["bullet_shell_bounce_general_07", 8],
        ["bullet_shell_bounce_general_08", 8],
        ["burp", 45],
        ["cameraShutter", 36],
        ["cannonFire1", 39],
        ["cannonFire2", 39],
        ["cannonFire3", 39],
        ["carCrash", 1],
        ["carDoorClose", 1],
        ["carDoorOpen", 1],
        ["carDriveLoop", 1],
        ["carEngineStart", 1],
        ["carHorn", 1],
        ["carIdleLoop", 1],
        ["carLockChirp", 1],
        ["cashRegister", 40],
        ["catHiss1", 16],
        ["catHiss2", 16],
        ["catHiss3", 16],
        ["catHiss4", 16],
        ["catHurt1", 16],
        ["catHurt2", 16],
        ["catHurt3", 16],
        ["catMeow1", 16],
        ["catMeow2", 16],
        ["catMeow3", 16],
        ["catMeow4", 16],
        ["catMeow5", 16],
        ["caughtFish", 6],
        ["chestClose", 45],
        ["chestOpen", 45],
        ["cloth1", 4],
        ["cloth2", 4],
        ["cloth3", 4],
        ["cloth4", 4],
        ["coinsDrop", 36],
        ["cowHurt1", 17],
        ["cowMoo1", 17],
        ["cowMoo2", 17],
        ["cowMoo3", 17],
        ["croneAttack1", 18],
        ["croneHurt1", 18],
        ["croneIdle1", 18],
        ["crowdAmbience", 2],
        ["crowdCheer", 2],
        ["crowdMurmur", 52],
        ["cryptWhoosh", 3],
        ["deerGrunt1", 19],
        ["deerHurt1", 19],
        ["dogBark1", 20],
        ["dogBark2", 20],
        ["dogBark3", 20],
        ["dogGrowl1", 20],
        ["dogGrowl2", 20],
        ["dogGrowl3", 20],
        ["dogHurt1", 20],
        ["dogHurt2", 20],
        ["doorClose", 45],
        ["doorClose2", 45],
        ["doorKnock", 3],
        ["doorOpen-bloxd1", 45],
        ["doorOpen-bloxd2", 45],
        ["doorbell", 52],
        ["drink", 45],
        ["drumSwish1", 35],
        ["drumSwish2", 35],
        ["eat1", 45],
        ["equip_leather1", 45],
        ["exp_collect", 41],
        ["exp_levelup", 41],
        ["extinguisherSpray", 5],
        ["fallsmall", 42],
        ["fennecYip1", 21],
        ["fennecYip2", 21],
        ["fennecYip3", 21],
        ["fireAlarmBell", 5],
        ["fireBurn", 43],
        ["fireCrackle", 5],
        ["fireTruckHorn", 5],
        ["firecracker1", 44],
        ["firecracker2", 44],
        ["firecracker3", 44],
        ["firecracker4", 44],
        ["futureStrangePulse", 3],
        ["game_start_countdown_01", 7],
        ["game_start_countdown_02", 7],
        ["game_start_countdown_03", 7],
        ["game_start_countdown_final", 7],
        ["gateCreak", 52],
        ["glass1", 4],
        ["glass2", 4],
        ["glass3", 4],
        ["golemGrunt1", 22],
        ["golemGrunt2", 22],
        ["gorillaIdle1", 23],
        ["gorillaIdle2", 23],
        ["gorillaIdle3", 23],
        ["gorillaIdle4", 23],
        ["gorillaRoar1", 23],
        ["grass1", 4],
        ["grass2", 4],
        ["grass3", 4],
        ["grass4", 4],
        ["gravel1", 4],
        ["gravel2", 4],
        ["gravel3", 4],
        ["gravel4", 4],
        ["handcuffsLock", 37],
        ["harp_pling", 35],
        ["hat", 35],
        ["hauntedHorrorImpact", 3],
        ["headshot_04", 8],
        ["headshot_06", 8],
        ["headshot_08", 8],
        ["headshot_11", 8],
        ["hit1", 50],
        ["hit2", 50],
        ["hit3", 50],
        ["hoeTill1", 45],
        ["hoeTill2", 45],
        ["hoeTill3", 45],
        ["hoeTill4", 45],
        ["horrorAccent1", 3],
        ["horrorFright", 3],
        ["horrorMaleDrone", 3],
        ["horseHurt1", 24],
        ["horseHurt2", 24],
        ["horseIdle1", 24],
        ["horseIdle2", 24],
        ["horseIdle3", 24],
        ["indicatorTick", 1],
        ["intensiveRainLoop", 3],
        ["jobComplete", 36],
        ["keysJingle", 52],
        ["kidsPlaying", 52],
        ["knightGrunt1", 25],
        ["knightGrunt2", 25],
        ["knightGrunt3", 25],
        ["laugh1", 46],
        ["laugh2", 46],
        ["laugh3", 46],
        ["lavaFlow", 0],
        ["levelup", 35],
        ["lowDrum1", 35],
        ["lowDrum2", 35],
        ["lowDrum3", 35],
        ["magicAccent1", 47],
        ["magicAccent2", 47],
        ["magicAccent3", 47],
        ["magicAccent4", 47],
        ["messageReceive", 36],
        ["metalDoorKnock", 3],
        ["ominousBellHit", 3],
        ["parkBirds", 52],
        ["phoneNotify", 36],
        ["phoneTap", 36],
        ["phoneVibrate", 36],
        ["pickUp", 4],
        ["pigHurt1", 26],
        ["pigHurt2", 26],
        ["pigHurt3", 26],
        ["pigOink1", 26],
        ["pigOink2", 26],
        ["pigOink3", 26],
        ["pigOink4", 26],
        ["pigOink5", 26],
        ["pistol_cock_01", 9],
        ["pistol_cock_02", 9],
        ["pistol_cock_03", 9],
        ["pistol_cock_06", 9],
        ["pistol_magazine_load_01", 9],
        ["pistol_magazine_load_02", 9],
        ["pistol_magazine_load_03", 9],
        ["pistol_magazine_unload_01", 9],
        ["pistol_magazine_unload_02", 9],
        ["pistol_magazine_unload_03", 9],
        ["pistol_shot_01", 9],
        ["pistol_shot_02", 9],
        ["pistol_shot_03", 9],
        ["pistol_shot_04", 9],
        ["pistol_shot_05", 9],
        ["pulseFromTheDark", 3],
        ["radioBeep", 37],
        ["radioChatter", 37],
        ["reaverAttack1", 27],
        ["reaverAttack2", 27],
        ["reaverAttack3", 27],
        ["reaverGrunt1", 27],
        ["reaverGrunt2", 27],
        ["reaverGrunt3", 27],
        ["reel", 6],
        ["refereeWhistle", 2],
        ["reverseBeep", 1],
        ["rifle_cock_01", 10],
        ["rifle_cock_02", 10],
        ["rifle_magazine_load_01", 10],
        ["rifle_magazine_load_02", 10],
        ["rifle_magazine_load_03", 10],
        ["rifle_magazine_unload_01", 10],
        ["rifle_magazine_unload_02", 10],
        ["rifle_magazine_unload_04", 10],
        ["rifle_shot_01", 10],
        ["rifle_shot_02", 10],
        ["rifle_shot_03", 10],
        ["rifle_shot_04", 10],
        ["rocketEngineLoop", 51],
        ["rpgBeltCloth1", 49],
        ["rpgBeltCloth2", 49],
        ["rpgBeltHandle1", 49],
        ["rpgBeltHandle2", 49],
        ["rpgBookClose", 49],
        ["rpgBookFlip1", 49],
        ["rpgBookFlip2", 49],
        ["rpgBookFlip3", 49],
        ["rpgBookOpen", 49],
        ["rpgBookPlace1", 49],
        ["rpgBookPlace2", 49],
        ["rpgBookPlace3", 49],
        ["rpgChop", 49],
        ["rpgCloth1", 49],
        ["rpgCloth2", 49],
        ["rpgCloth3", 49],
        ["rpgCloth4", 49],
        ["rpgCreak1", 49],
        ["rpgCreak2", 49],
        ["rpgCreak3", 49],
        ["rpgDoorClose1", 49],
        ["rpgDoorClose2", 49],
        ["rpgDoorClose3", 49],
        ["rpgDoorClose4", 49],
        ["rpgDoorOpen1", 49],
        ["rpgDoorOpen2", 49],
        ["rpgDrawKnife1", 49],
        ["rpgDrawKnife2", 49],
        ["rpgDrawKnife3", 49],
        ["rpgDropLeather", 49],
        ["rpgFootstep00", 49],
        ["rpgFootstep01", 49],
        ["rpgFootstep02", 49],
        ["rpgFootstep03", 49],
        ["rpgFootstep04", 49],
        ["rpgFootstep05", 49],
        ["rpgFootstep06", 49],
        ["rpgFootstep07", 49],
        ["rpgFootstep08", 49],
        ["rpgFootstep09", 49],
        ["rpgHandleCoins1", 49],
        ["rpgHandleCoins2", 49],
        ["rpgHandleSmallLeather1", 49],
        ["rpgHandleSmallLeather2", 49],
        ["rpgKnifeSlice1", 49],
        ["rpgKnifeSlice2", 49],
        ["rpgMetalClick", 49],
        ["rpgMetalLatch", 49],
        ["rpgMetalPot1", 49],
        ["rpgMetalPot2", 49],
        ["rpgMetalPot3", 49],
        ["runningSteps", 37],
        ["sand1", 4],
        ["sand2", 4],
        ["sand3", 4],
        ["sand4", 4],
        ["seatbeltClick", 1],
        ["semiAuto_cock_01", 11],
        ["semiAuto_cock_02", 11],
        ["semiAuto_cock_03", 11],
        ["semiAuto_cock_04", 11],
        ["semiAuto_cock_05", 11],
        ["semiAuto_first_shot_01", 11],
        ["semiAuto_magazine_load_01", 11],
        ["semiAuto_magazine_load_02", 11],
        ["semiAuto_magazine_load_03", 11],
        ["semiAuto_magazine_load_04", 11],
        ["semiAuto_magazine_load_05", 11],
        ["semiAuto_magazine_unload_01", 11],
        ["semiAuto_magazine_unload_02", 11],
        ["semiAuto_magazine_unload_03", 11],
        ["semiAuto_magazine_unload_04", 11],
        ["semiAuto_shot_01", 11],
        ["semiAuto_shot_02", 11],
        ["semiAuto_shot_03", 11],
        ["semiAuto_shot_04", 11],
        ["semiAuto_shot_05", 11],
        ["semiAuto_shot_06", 11],
        ["semiAuto_shot_07", 11],
        ["semiAuto_shot_08", 11],
        ["semiAuto_tail_only_shot_01", 11],
        ["sheepBaa1", 28],
        ["sheepBaa2", 28],
        ["sheepBaa3", 28],
        ["sheepBaa4", 28],
        ["sheepHurt1", 28],
        ["shopDoorbell", 52],
        ["shotgun_cock_01", 12],
        ["shotgun_cock_02", 12],
        ["shotgun_cock_03", 12],
        ["shotgun_cock_04", 12],
        ["shotgun_cock_05", 12],
        ["shotgun_load_bullet_01", 12],
        ["shotgun_load_bullet_02", 12],
        ["shotgun_load_bullet_03", 12],
        ["shotgun_load_bullet_04", 12],
        ["shotgun_load_bullet_05", 12],
        ["shotgun_load_bullet_06", 12],
        ["shotgun_load_bullet_07", 12],
        ["shotgun_load_bullet_08", 12],
        ["shotgun_shot_01", 12],
        ["shotgun_shot_02", 12],
        ["shotgun_shot_03", 12],
        ["shotgun_shot_04", 12],
        ["sirenChirp", 37],
        ["sirenWail", 37],
        ["sirenYelp", 37],
        ["skeletonRattle1", 29],
        ["skeletonRattle2", 29],
        ["skeletonRattle3", 29],
        ["skeletonRattle4", 29],
        ["snare", 35],
        ["snow1", 4],
        ["snow2", 4],
        ["snow3", 4],
        ["snow4", 4],
        ["sonarBeep", 35],
        ["splash1", 48],
        ["stagGrunt1", 30],
        ["stagHurt1", 30],
        ["stalkerAttack1", 31],
        ["stalkerIdle1", 31],
        ["step_cloth1", 50],
        ["step_cloth2", 50],
        ["step_cloth3", 50],
        ["step_cloth4", 50],
        ["step_grass1", 50],
        ["step_grass2", 50],
        ["step_grass3", 50],
        ["step_grass4", 50],
        ["step_grass5", 50],
        ["step_gravel1", 50],
        ["step_gravel2", 50],
        ["step_gravel3", 50],
        ["step_gravel4", 50],
        ["step_sand2", 50],
        ["step_sand3", 50],
        ["step_sand4", 50],
        ["step_sand5", 50],
        ["step_snow1", 50],
        ["step_snow2", 50],
        ["step_snow3", 50],
        ["step_snow4", 50],
        ["step_stone1", 50],
        ["step_stone2", 50],
        ["step_stone3", 50],
        ["step_stone4", 50],
        ["step_stone5", 50],
        ["step_stone6", 50],
        ["step_wood1", 50],
        ["step_wood2", 50],
        ["step_wood3", 50],
        ["step_wood4", 50],
        ["step_wood5", 50],
        ["step_wood6", 50],
        ["stone1", 4],
        ["stone2", 4],
        ["stone3", 4],
        ["stone4", 4],
        ["stunZap", 37],
        ["submachine_cock_01", 13],
        ["submachine_cock_02", 13],
        ["submachine_cock_03", 13],
        ["submachine_cock_04", 13],
        ["submachine_first_shot_01", 13],
        ["submachine_magazine_load_01", 13],
        ["submachine_magazine_load_02", 13],
        ["submachine_magazine_load_03", 13],
        ["submachine_magazine_load_04", 13],
        ["submachine_magazine_unload_01", 13],
        ["submachine_magazine_unload_02", 13],
        ["submachine_magazine_unload_03", 13],
        ["submachine_shot_01", 13],
        ["submachine_shot_02", 13],
        ["submachine_shot_03", 13],
        ["submachine_shot_04", 13],
        ["submachine_shot_05", 13],
        ["submachine_shot_06", 13],
        ["submachine_shot_07", 13],
        ["submachine_shot_08", 13],
        ["submachine_shot_09", 13],
        ["submachine_tail_only_shot_01", 13],
        ["successfulBowHit", 45],
        ["suspenseRiser", 3],
        ["sweep6", 50],
        ["thunderRain", 3],
        ["tillPurchase", 36],
        ["trapdoorOpen", 45],
        ["trumpetFlare", 35],
        ["trumpetNote1", 35],
        ["trumpetNote2", 35],
        ["trumpetNote3", 35],
        ["tyreScreech", 1],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 32],
        ["warperGrunt2", 32],
        ["warperGrunt3", 32],
        ["warperGrunt4", 32],
        ["warperGrunt5", 32],
        ["warperPhase1", 32],
        ["warperPhase2", 32],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
        ["waterSwim1", 14],
        ["waterSwim2", 14],
        ["waterSwim3", 14],
        ["waterSwim4", 14],
        ["waterUnder", 14],
        ["whistle", 37],
        ["wood1", 4],
        ["wood2", 4],
        ["wood3", 4],
        ["wood4", 4],
        ["wraithGrunt1", 33],
        ["wraithGrunt2", 33],
        ["wraithHurt", 33],
        ["zapAccent1", 3],
        ["zapAccent2", 3]
      ],
      rM = SM.map((ee => {
        let [Me] = ee;
        return Me
      })),
      IM = Uint8Array.from(SM, (ee => {
        let [, Me] = ee;
        return Me
      })),
      DM = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      bM = 8,
      vM = [
        [20, 3],
        [23, 3],
        [26, 2],
        [30, 3],
        [57, 4],
        [83, 2],
        [86, 2],
        [115, 3],
        [125, 4],
        [129, 4],
        [137, 4],
        [192, 4],
        [196, 3],
        [199, 3],
        [202, 5],
        [219, 2],
        [221, 3],
        [224, 3],
        [227, 4],
        [284, 4],
        [289, 5],
        [295, 5],
        [300, 4],
        [304, 8],
        [319, 5],
        [324, 8],
        [332, 4],
        [344, 4],
        [354, 4],
        [358, 5],
        [363, 4],
        [367, 4],
        [371, 4],
        [375, 6],
        [381, 6],
        [387, 4],
        [392, 4],
        [397, 4],
        [401, 3],
        [404, 9],
        [434, 2],
        [436, 4],
        [442, 4]
      ];
    var nM = Pe(38859),
      AM = Pe(38883),
      aM = Pe(4115),
      oM = Pe(38910),
      wM = Pe(41550),
      JM = Pe(38875),
      XM = Pe(258);
    class lM {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XM.b;
        this.sound = ee, this.onError = Me, this.idle = Pe, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ee => {
          this.cancelIdle = null;
          try {
            if (ee.timeRemaining() >= 1) {
              let ee = this.queue.shift();
              for (; void 0 !== ee && !this.load(ee);) ee = this.queue.shift()
            }
          } catch (Me) {
            this.onError(Me)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ee) {
        const Me = [...ee].sort(((ee, Me) => ee - Me));
        for (const Pe of Me) this.asked.has(Pe) || (this.asked.add(Pe), this.queue.push(Pe));
        this.schedule()
      }
      cancel() {
        var ee;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ee = this.cancelIdle) || void 0 === ee || ee.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ee) {
        const Me = this.sound(ee, !1),
          Pe = this.sound(ee, !0),
          [Be, fe] = "unloaded" === Me.state() && "unloaded" !== Pe.state() ? [Pe, Me] : [Me, Pe],
          Ee = this.gen,
          Ne = () => {
            try {
              Ee === this.gen && "unloaded" === fe.state() && fe.load()
            } catch (ee) {
              this.onError(ee)
            }
          },
          Qe = Be.state();
        return "unloaded" === Qe ? (Be.once("load", Ne), Be.load(), !0) : "unloaded" === fe.state() && ("loading" === Qe ? (Be.once("load", Ne), !1) : (fe.load(), !0))
      }
    }
    var GM = Pe(43714);

    function VM(ee) {
      var Me;
      const Pe = function(ee) {
        let Me = 0,
          Pe = rM.length;
        for (; Me < Pe;) {
          const Be = Me + Pe >>> 1;
          rM[Be] < ee ? Me = Be + 1 : Pe = Be
        }
        return Me
      }(ee);
      if ("" === ee || null === (Me = rM[Pe]) || void 0 === Me || !Me.startsWith(ee)) return null;
      if (rM[Pe] === ee) return [Pe, 1];
      let Be = Pe + 1;
      for (; Be < rM.length && rM[Be].startsWith(ee);) Be++;
      return [Pe, Be - Pe]
    }

    function yM(ee) {
      let [Me, Pe] = ee, Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Pe ? Me : Me + Math.floor(Be() * Pe)
    }

    function LM(ee) {
      for (const Me of vM)
        if (Me[0] <= ee && ee < Me[0] + Me[1]) return Me;
      return null
    }

    function CM(ee) {
      const Me = [];
      for (const Pe of ee) {
        const ee = VM(Pe);
        if (null !== ee)
          for (let Pe = ee[0]; Pe < ee[0] + ee[1]; Pe++) Me.push(Pe)
      }
      return Me
    }

    function WM(ee) {
      const Me = [];
      for (let Pe = 0; Pe < IM.length; Pe++) IM[Pe] === ee && Me.push(Pe);
      return Me
    }
    const YM = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      TM = uM.e.UR * uM.e.playerEyeToHeightRatio,
      xM = [0, 0, -1, 0, 1, 0],
      HM = ZM.indexOf("note");

    function qM(ee) {
      return ee >= 0 ? Math.min(1, ee) : 0
    }
    class zM {
      constructor(ee, Me, Pe, Be, fe) {
        this.group = ee, this.loudness = Me, this.startMs = Pe, this.howl = Be, this.host = fe, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ee = this.host.alive(this.id);
        return ee ? 1e3 * this.howl.duration(this.id) / ee.rate : 0
      }
      isAlive() {
        return void 0 !== this.host.alive(this.id)
      }
      canStop() {
        return this.isAlive() && (this.direct || this.host.started(this.id)) && this.howl.playing(this.id) && !this.howl._playLock
      }
      stop() {
        this.host.drop(this.id)
      }
    }
    class pM {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Be = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ee, this.listener = Me, this.now = Pe, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new JM.d, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ee => this.aliveVoice(ee),
          started: ee => this.started.has(ee),
          drop: ee => {
            var Me;
            null === (Me = this.live.get(ee)) || void 0 === Me || Me.howl.stop(ee), this.forget(ee)
          }
        }, this.handlers = {
          playSound: (ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) => {
            if (Be >= rM.length) return;
            const ge = 0 !== (fe & de._d.Loop);
            (0, aM.o)("audio") && rM[Be].startsWith("water") && (0, aM.j)("audio", `water: play ${rM[Be]} volume ${Ne.toFixed(2)}${ge?" loop":""}${fe&de._d.TwoD?"":" spatial (not the local player's)"}`), fe & de._d.TwoD ? this.start(Be, !1, Ne, Ee, Qe, ge, LM(Be)) : this.startSpatial(Be, Ne, Ee, Qe, ge, ee, Me, Pe, Fe, this.earDistSq(ee, Me, Pe), LM(Be))
          },
          soundPos: (ee, Me, Pe, Be) => {
            const fe = this.core.get(Be);
            var Ee;
            void 0 !== fe && (null === (Ee = this.live.get(fe)) || void 0 === Ee || Ee.howl.pos(Pe, Me, ee, fe))
          },
          soundSet: (ee, Me, Pe, Be) => {
            const fe = this.core.get(ee),
              Ee = void 0 === fe ? void 0 : this.live.get(fe);
            void 0 !== fe && Ee && (this.setRel(fe, Me), Ee.rate = Pe, Ee.howl.rate(Pe, fe), Ee.spatial && Ee.howl.pannerAttr({
              refDistance: Be
            }, fe))
          },
          soundFade: (ee, Me, Pe, Be) => {
            const fe = this.core.get(ee);
            void 0 !== fe && this.fade(fe, Me, Pe, 0 !== (Be & de.Zd.StopAfter))
          },
          soundStop: ee => {
            const Me = this.core.get(ee);
            var Pe;
            void 0 !== Me && (null === (Pe = this.live.get(Me)) || void 0 === Pe || Pe.howl.stop(Me), this.forget(Me))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new lM(((ee, Me) => this.howl(ee, Me)), (ee => {
          this.errors++, console.error("Audio preload failed", ee)
        }), Be)
      }
      preload(ee) {
        this.loader.preload(ee)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ee = 0; ee < rM.length; ee++) {
          if (AM.c.has(ZM[IM[ee]])) continue;
          const Me = [];
          for (const Pe of [!1, !0]) {
            const Be = cM(ee, Pe),
              fe = this.howls.get(Be);
            void 0 !== fe && "loading" !== fe.state() && Me.push({
              key: Be,
              howl: fe
            })
          }
          if (Me.some((ee => {
              let {
                howl: Me
              } = ee;
              return "loaded" === Me.state()
            })))
            for (const {
                key: ee,
                howl: Pe
              }
              of Me) this.howls.delete(ee), "loaded" === Pe.state() ? (0, nM.c)(Pe) : Pe.unload()
        }
      }
      onAudioEvent(ee, Me, Pe, Be) {
        if (ee < de.r.PlaySound || ee > de.r.SoundReset) return !1;
        try {
          return (0, de.ge)(ee, Me, Pe, Be, this.handlers)
        } catch (fe) {
          return this.errors++, console.error("Audio event failed", fe), !0
        }
      }
      applyListener(ee) {
        const Me = 0 !== de.B.underwater(ee, 0);
        Me !== this.underwater && (this.underwater = Me, this.listener.muffle(Me));
        const Pe = 0 !== de.B.waterNear(ee, 0);
        if (Pe !== this.waterNear && (this.waterNear = Pe, Pe)) try {
          for (const ee of CM([wM.b])) {
            const Me = this.howl(ee, !1);
            "unloaded" === Me.state() && Me.load()
          }
        } catch (Ee) {
          this.errors++, console.error("Audio preload failed", Ee)
        }
        const Be = this.nextPose;
        for (let Ne = 0; Ne < 3; Ne++) Be[2 - Ne] = de.B.listener(ee, 0, Ne), Be[5 - Ne] = de.B.forward(ee, 0, Ne), Be[8 - Ne] = de.B.up(ee, 0, Ne);
        0 === Be[3] && 0 === Be[4] && 0 === Be[5] && Be.set(this.posed ? this.pose.subarray(3) : xM, 3);
        for (let Ne = 0; Ne < 9; Ne++)
          if (!Number.isFinite(Be[Ne])) return;
        const fe = this.pose;
        if (this.posed) {
          let ee = !0;
          for (let Me = 0; Me < 9 && ee; Me++) ee = Be[Me] === fe[Me];
          if (ee) return
        }
        this.listener.apply(Be) && (fe.set(Be), this.posed = !0)
      }
      playGame(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = VM(ee);
        if (null === Qe) return GM.e;
        const Fe = yM(Qe),
          ge = Qe[1] > 1 ? Qe : null;
        if (!Pe) {
          const {
            howl: ee,
            id: Pe
          } = this.start(Fe, !1, Me, 0, 1, Ne, ge);
          return this.gameSound(ee, Pe, !1)
        }
        const Ue = Pe[0],
          Ke = Pe[1] + TM,
          ke = Pe[2];
        if (!Number.isFinite(Ue) || !Number.isFinite(Ke) || !Number.isFinite(ke)) return GM.e;
        let ie;
        if (Be) {
          const ee = Ue - Be[0],
            Me = Ke - Be[1],
            Pe = ke - Be[2];
          if (ie = ee * ee + Me * Me + Pe * Pe, ie > fe * fe) return GM.e
        } else ie = this.earDistSq(Ue, Ke, ke);
        const de = this.startSpatial(Fe, Me, 0, 1, Ne, Ue, Ke, ke, Ee, ie, ge);
        return de ? this.gameSound(de.howl, de.id, !0) : GM.e
      }
      setMaster(ee, Me) {
        this.level = qM(ee);
        const Pe = Me ? this.level : 0;
        if (Pe !== this.master) {
          this.master = Pe;
          for (const [ee, Me] of this.live) Me.fadeMs = 0, Me.gain = Me.rel * this.master, Me.howl.volume(Me.gain, ee)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Me of [...this.core.values()]) {
          var ee;
          null === (ee = this.live.get(Me)) || void 0 === ee || ee.howl.stop(Me)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ee, Me] of [...this.live]) Me.howl.stop(ee), this.forget(ee);
        this.core.clear()
      }
      gameSound(ee, Me, Pe) {
        const Be = {
          stop: () => (this.live.has(Me) && ee.stop(Me), Be),
          fade: (ee, Pe, fe) => {
            var Ee, Ne;
            const Qe = this.level > 0 ? Pe / this.level : Pe > 0 && null !== (Ee = null === (Ne = this.live.get(Me)) || void 0 === Ne ? void 0 : Ne.rel) && void 0 !== Ee ? Ee : 0;
            return this.fade(Me, Qe, fe, !1), Be
          },
          rate: Pe => {
            const fe = this.live.get(Me);
            return fe && (fe.rate = function(ee) {
              return ee > 0 && ee < 1 / 0 ? ee : 1
            }(Pe), ee.rate(fe.rate, Me)), Be
          },
          getVolume: () => {
            var ee, Pe;
            return (null !== (ee = null === (Pe = this.live.get(Me)) || void 0 === Pe ? void 0 : Pe.rel) && void 0 !== ee ? ee : 0) * this.level
          },
          getRelativeVolume: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = this.live.get(Me)) || void 0 === Pe ? void 0 : Pe.rel) && void 0 !== ee ? ee : 0
          },
          setRelativeVolume: ee => (this.setRel(Me, ee), Be),
          setPannerAttr: fe => {
            if (Pe && this.live.has(Me)) {
              const Pe = {
                ...YM,
                refDistance: dM.h
              };
              for (const [ee, Me] of Object.entries(fe)) "number" !== typeof Me && "string" !== typeof Me || (Pe[ee] = Me);
              ee.pannerAttr({
                coneOuterAngle: Pe.coneOuterAngle
              }, Me), ee.pannerAttr(Pe, Me)
            }
            return Be
          },
          setPosition: fe => (Pe && this.live.has(Me) && Number.isFinite(fe[0] + fe[1] + fe[2]) && ee.pos(fe[2], fe[1], fe[0], Me), Be)
        };
        return Be
      }
      startSpatial(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
        const Ke = this.howl(ee, !0);
        let ke = null;
        if (!fe) {
          if (this.failed.has(Ke)) return null;
          const Pe = IM[ee] === HM ? null : (0, JM.j)(rM[ee]),
            Be = (0, JM.f)(qM(Me), Math.sqrt(ge), Fe);
          if (ke = new zM(Pe, Be, this.now(), Ke, this.voiceHost), !this.voices.admit(ke)) return null
        }
        const ie = this.start(ee, !0, Me, Pe, Be, fe, Ue);
        return ke && (ke.id = ie.id, ke.direct = "loaded" === Ke.state() && !Ke._playLock), Ke.pannerAttr({
          coneOuterAngle: 360
        }, ie.id), Ke.pannerAttr({
          ...YM,
          refDistance: Fe
        }, ie.id), Ke.pos(Qe, Ne, Ee, ie.id), !fe && this.posed && (0, oM.e)() && (0, oM.d)(ZM[IM[ee]], rM[ee], Ee - this.pose[2], Qe - this.pose[0]), ie
      }
      aliveVoice(ee) {
        const Me = this.live.get(ee);
        if (!Me) return;
        const Pe = Me.howl._soundById(ee);
        if (Pe && !Pe._ended) return Me;
        this.forget(ee)
      }
      earDistSq(ee, Me, Pe) {
        if (!this.posed) return 0;
        const Be = ee - this.pose[2],
          fe = Me - this.pose[1],
          Ee = Pe - this.pose[0];
        return Be * Be + fe * fe + Ee * Ee
      }
      start(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = qM(Pe),
          Fe = this.howl(ee, Me);
        "unloaded" === Fe.state() && (Fe.load(), null !== Ne && this.loadPick(Ne, Me));
        const ge = Fe.play(nM.b),
          Ue = Qe * this.master;
        return Fe.volume(Ue, ge), this.live.set(ge, {
          howl: Fe,
          rel: Qe,
          gain: Ue,
          fadeFrom: Ue,
          fadeAt: 0,
          fadeMs: 0,
          rate: fe,
          handle: Be,
          spatial: Me,
          stopTimer: void 0
        }), 0 !== Be && this.core.set(Be, ge), 1 !== fe && Fe.rate(fe, ge), Ee && Fe.loop(!0, ge), {
          howl: Fe,
          id: ge
        }
      }
      loadPick(ee, Me) {
        let [Pe, Be] = ee;
        for (let Ee = Pe; Ee < Pe + Be; Ee++) {
          var fe;
          const ee = this.howl(Ee, Me);
          "unloaded" === ee.state() && "loading" !== (null === (fe = this.howls.get(cM(Ee, !Me))) || void 0 === fe ? void 0 : fe.state()) && ee.load()
        }
      }
      howl(ee, Me) {
        const Pe = cM(ee, Me);
        let Be = this.howls.get(Pe);
        if (!Be) {
          const fe = this.createHowl(rM[ee], Me);
          fe.on("end", (ee => {
            fe.loop(ee) || this.forget(ee)
          })), fe.on("stop", (ee => {
            this.forget(ee)
          })), fe.on("play", (ee => {
            this.live.has(ee) && this.started.add(ee)
          })), fe.on("loaderror", (ee => {
            if ("loaded" !== fe.state()) {
              this.failed.add(fe);
              for (const [ee, Me] of this.live) Me.howl === fe && this.forget(ee)
            } else "number" === typeof ee && this.forget(ee)
          })), this.howls.set(Pe, fe), Be = fe
        }
        return Be
      }
      setRel(ee, Me) {
        const Pe = this.live.get(ee);
        Pe && (jM(Pe), Pe.fadeMs = 0, Pe.rel = qM(Me), Pe.gain = Pe.rel * this.master, Pe.howl.volume(Pe.gain, ee))
      }
      fade(ee, Me, Pe, Be) {
        const fe = this.live.get(ee);
        if (!fe) return;
        jM(fe);
        const {
          howl: Ee
        } = fe, Ne = this.gainNow(fe);
        fe.rel = qM(Me), fe.gain = fe.rel * this.master;
        const Qe = Pe > 0 ? Math.min(Pe, 65535) : 0,
          Fe = 0 === Qe || Ne === fe.gain;
        fe.fadeMs = Fe ? 0 : Qe, Fe ? Ee.volume(fe.gain, ee) : (fe.fadeFrom = Ne, fe.fadeAt = this.now(), Ee.fade(Ne, fe.gain, Qe, ee)), Be && (Fe ? Ee.stop(ee) : fe.stopTimer = setTimeout((() => {
          fe.stopTimer = void 0, Ee.stop(ee)
        }), Qe))
      }
      gainNow(ee) {
        if (ee.fadeMs > 0) {
          const Me = (this.now() - ee.fadeAt) / ee.fadeMs;
          if (Me < 1) return ee.fadeFrom + (ee.gain - ee.fadeFrom) * Math.max(0, Me);
          ee.fadeMs = 0
        }
        return ee.gain
      }
      forget(ee) {
        this.started.delete(ee);
        const Me = this.live.get(ee);
        Me && (jM(Me), this.live.delete(ee), 0 !== Me.handle && this.core.get(Me.handle) === ee && this.core.delete(Me.handle))
      }
    }

    function cM(ee, Me) {
      return 2 * ee + (Me ? 1 : 0)
    }

    function jM(ee) {
      void 0 !== ee.stopTimer && (clearTimeout(ee.stopTimer), ee.stopTimer = void 0)
    }
    var sM = Pe(43607),
      hM = Pe(41710);
    class tM {
      constructor(ee, Me, Pe, Be) {
        this.key = ee, this.model = Me, this.host = Be, this.TK = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.TQe = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Jd = !1, this.TK = Math.max(1, Math.ceil(Pe)), this.records = new Float32Array(this.TK * KM.e), this.isDirty = new Uint8Array(this.TK), this.tail = new Uint8Array(this.TK * de.pc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Be.cmd())
      }
      setOrigin(ee, Me, Pe) {
        this.origin[0] = ee, this.origin[1] = Me, this.origin[2] = Pe
      }
      markDirty(ee) {
        !this.Jd && ee >= 0 && ee < this.TK && ee < de.pc.Max && this.hd(ee, ee + 1)
      }
      commit(ee) {
        if (this.Jd) return;
        (ee = Math.min(Math.max(Math.floor(ee), 0), this.TK, de.pc.Max)) > this.count && this.hd(this.count, ee), this.count = ee;
        const {
          origin: Me,
          sentOrigin: Pe,
          dirtyList: Be
        } = this, fe = this.TQe !== ee, Ee = Pe[0] !== Me[0] || Pe[1] !== Me[1] || Pe[2] !== Me[2];
        if (0 === Be.length && !fe && !Ee) return;
        const Ne = this.host.cmd();
        if (!Ne || !this.make(Ne)) return;
        const Qe = Be.length,
          {
            records: Fe,
            tailView: ge
          } = this;
        for (let Ue = 0; Ue < Qe; Ue++) {
          const ee = Be[Ue],
            Me = ee * KM.e,
            Pe = Ue * de.pc.Bytes,
            fe = 0 !== Fe[Me + KM.h] ? de.pc.Hidden : 0;
          ge.setUint32(Pe, (ee | fe) >>> 0, !0), ge.setFloat32(Pe + 4, Fe[Me], !0), ge.setFloat32(Pe + 8, Fe[Me + 1], !0), ge.setFloat32(Pe + 12, Fe[Me + 2], !0)
        }
        if ((0, de.Qe)(Ne, 0, this.key, ee, Me, Qe, this.tailOf(Qe))) {
          for (let ee = 0; ee < Qe; ee++) this.isDirty[Be[ee]] = 0;
          Be.length = 0, this.TQe = ee, Pe[0] = Me[0], Pe[1] = Me[1], Pe[2] = Me[2]
        }
      }
      grow(ee) {
        (ee = Math.ceil(ee)) <= this.TK || this.Jd || (this.records = (0, hM.e)(this.records, new Float32Array(ee * KM.e)), this.isDirty = (0, hM.e)(this.isDirty, new Uint8Array(ee)), this.tail = new Uint8Array(ee * de.pc.Bytes), this.tailView = new DataView(this.tail.buffer), this.TK = ee)
      }
      dispose() {
        this.Jd || (this.Jd = !0, this.host.Jd(this, this.made ? this.key : null))
      }
      make(ee) {
        if (!this.made && ee) {
          const {
            item: Me,
            scale: Pe,
            yaw: Be
          } = this.model;
          this.made = (0, de.Ve)(ee, 0, this.key, Me, Pe, Be)
        }
        return this.made
      }
      tailOf(ee) {
        const Me = ee * de.pc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Me || (this.tailCut = this.tail.subarray(0, Me)), this.tailCut
      }
      hd(ee, Me) {
        const {
          dirtyList: Pe,
          isDirty: Be
        } = this;
        for (let fe = ee; fe < Me; fe++) 0 === Be[fe] && (Be[fe] = 1, Pe.push(fe))
      }
    }
    var eP = Pe(663),
      MP = Pe(44680);
    const PP = new TextEncoder,
      BP = new Uint8Array(0),
      fP = [0, 0, 0];
    class EP {
      constructor(ee, Me) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ee,
          serverId: Me,
          owes: ee => {
            this.owing.add(ee)
          },
          settled: (ee, Me) => {
            this.owing.delete(ee), Me && this.live.delete(ee)
          }
        }
      }
      create(ee, Me) {
        return Pe = ee, eP.p.includes(Pe) ? this.add({
          lifeform: Ue.g.indexOf(ee)
        }, Me) : null;
        var Pe
      }
      createCosmetic(ee, Me) {
        const Pe = MP.COSMETIC_MODEL_KEYS.get(ee);
        return void 0 === Pe ? null : this.add({
          attachment: Pe
        }, Me)
      }
      add(ee, Me) {
        const Pe = new NP(++this.keys, ee, Me, this.host);
        return this.live.add(Pe), Pe
      }
      disposeAll() {
        for (const ee of [...this.live]) ee.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ee = this.host.cmd();
        for (const Me of this.owing)
          if (!Me.sync(ee)) return
      }
    }
    class NP {
      constructor(ee, Me, Pe, Be) {
        this.key = ee, this.source = Me, this.scale = Pe, this.host = Be, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = BP, this.perch = null, this.owed = 1, this.Jd = !1, this.sync()
      }
      setPose(ee, Me) {
        this.Jd || (this.feet[0] = ee[0], this.feet[1] = ee[1], this.feet[2] = ee[2], this.yaw = Me, this.owed |= 2, this.sync())
      }
      setVisible(ee) {
        this.Jd || ee === this.visible || (this.visible = ee, this.owed |= 4, this.sync())
      }
      setClip(ee) {
        this.Jd || ee === this.clip || (this.clip = ee, this.clipBytes = null === ee ? BP : PP.encode(ee), this.owed |= 16, this.sync())
      }
      setPerch(ee) {
        this.Jd || (this.perch = ee, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Jd || (this.Jd = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ee) ? (this.host.settled(this, this.Jd), !0) : (this.host.owes(this), !1)
      }
      write(ee) {
        if (!ee) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, de.bf)(ee, 0, this.key, this.source.lifeform, this.scale) : (0, de.se)(ee, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Me,
          perch: Pe
        } = this, Be = (2 & Me ? de.Oc.Pose : 0) | (4 & Me ? de.Oc.Visible : 0) | (16 & Me ? de.Oc.Clip : 0) | (32 & Me ? de.Oc.Perch : 0);
        if (0 !== Be) {
          var fe, Ee;
          if (!(0, de._e)(ee, 0, this.key, Be, this.visible ? 1 : 0, Pe ? 1 : 0, this.feet, this.yaw, Pe ? this.host.serverId(Pe.WE) : 0, null !== (fe = null === Pe || void 0 === Pe ? void 0 : Pe.offset) && void 0 !== fe ? fe : fP, null !== (Ee = null === Pe || void 0 === Pe ? void 0 : Pe.yaw) && void 0 !== Ee ? Ee : 0, 16 & Me ? this.clipBytes : BP)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, de.Ze)(ee, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var QP = Pe(43812);

    function FP(ee, Me, Pe, Be) {
      return (0, QP.d)(), (0, de.Rf)(ee, Me, Pe, Be)
    }
    var gP = Pe(43593),
      UP = Pe(43822);
    const KP = [0, 0, 0],
      kP = [0, 0, 0],
      iP = [0, 0, 0],
      dP = [0, 0, 0],
      mP = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      OP = [0, 0, 0],
      RP = [0, 0],
      uP = [1, 1, 1],
      ZP = 1 / 3;
    const SP = kM.e;

    function rP(ee) {
      const Me = kM.b[ee],
        Pe = Me && kM.e[Me.mainMultiblock];
      return Pe && {
        main: Pe,
        x: Me.compX,
        y: Me.compY,
        z: Me.compZ
      }
    }

    function IP(ee) {
      if (null === ee || void 0 === ee) return de.Tc;
      const Me = +ee;
      return Number.isInteger(Me) && Me >= -2147483648 && Me <= 2147483647 && String(Me) === String(ee) ? Me : de.Tc
    }

    function DP(ee, Me, Pe) {
      return (0, de.Xf)(ee, 0, Me, null !== Pe && void 0 !== Pe ? Pe : Number.NaN)
    }
    class bP {
      constructor(ee) {
        this.deps = ee, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new EP((() => this.deps.cmd()), IP), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          Jd: (ee, Me) => {
            this.livePools.delete(ee), null !== Me && (this.owedFrees.push(Me), this.flushOwed())
          }
        }, this.api = ee.api, this.live = ee.live, this.chunks = ee.chunks, this.items = ee.items, this.tables = ee.tables
      }
      isLocal(ee) {
        return null !== ee && void 0 !== ee && +ee === this.api.localId
      }
      assertLocal(ee, Me) {
        if (!this.isLocal(ee)) throw new Error(`Attempted to ${Me} for a player that is not the local player`)
      }
      pI(ee) {
        const Me = this.api.pI(ee);
        if (!Me) throw new Error(`Entity ${ee} has no replicated position`);
        return Me
      }
      checkValid(ee) {
        return !!this.deps.isSessionLive() && (null === ee || void 0 === ee || this.api.checkValid(ee))
      }
      isAlive(ee) {
        return !1 !== this.api.isAlive(ee)
      }
      getItemStat(ee, Me, Pe) {
        return this.isLocal(ee) || null !== ee && "Player" === this.api.getEntityType(ee) ? this.tables.getItemStat(Me, Pe) : this.tables.getDefaultItemStat(Me, Pe)
      }
      getClientOption(ee, Me) {
        return this.assertLocal(ee, "get a client option"), this.tables.getClientOption(Me)
      }
      openShop(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ee, "open shop"), Ne.i.cU("showShopFromServer", {
          toggle: Me,
          Ye: Pe
        }, !0)
      }
      sendMessage(ee, Me, Pe) {
        this.assertLocal(ee, "send a message");
        const Be = "string" === typeof Me ? [{
          str: Me,
          style: Pe
        }] : Me;
        Ne.i.cU("chat", {
          content: Be
        }, !0)
      }
      getEntityType(ee) {
        return this.api.getEntityType(ee)
      }
      getEntityName(ee) {
        const Me = IP(ee);
        return Me === de.Tc ? void 0 : (0, sM.h)(this.api, Me)
      }
      hasEffect(ee, Me) {
        const Pe = IP(ee);
        return Pe !== de.Tc && (0, sM.d)(this.api, Pe, Me)
      }
      getMetaInfo(ee) {
        return this.tables.getMetaInfo(ee)
      }
      getPlayerDbId(ee) {
        return this.assertLocal(ee, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ee, Me, Pe) {
        if (!this.chunks.dataCleared(ee, Me, Pe)) return (0, sM.b)(this.api, ee, Me, Pe)
      }
      HO(ee, Me, Pe, Be) {
        this.setBlockId(ee, Me, Pe, this.tables.getItemId(Be))
      }
      setOtherEntitySetting(ee, Me, Pe, Be) {
        if (!this.isLocal(ee)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(de.dd, Pe)) throw new Error(`Unknown other-entity setting ${Pe}`);
        const fe = de.dd[Pe],
          Ee = IP(Me);
        if (Ee === de.Tc || !this.deps.beforeWrite()) return;
        const Ne = (0, Ce.d)(Be);
        if (Ne.length > 16384) throw new Error(`The other-entity setting ${Pe}'s value is over 16384 bytes`);
        const Qe = this.api.memoryView(Uint8Array, this.api.scratch(), Ne.length, "set_other_entity_setting's value");
        Qe && (Qe.set(Ne), this.api.queries.setOtherEntitySetting(Ee, fe, Ne.length))
      }
      getPositionView(ee) {
        return this.live.position(+ee)
      }
      readDrawnPosition(ee, Me) {
        return this.api.readDrawnPosition(IP(ee), Me)
      }
      getDrawnHeading(ee) {
        const Me = this.drawnEntity(ee);
        if (!Me) return null;
        if (1 === de.wb.headingIsDrawn(Me, 0)) return de.wb.heading(Me, 0);
        const Pe = this.api.apiView;
        return this.isLocal(ee) && 0 === (de.y.playerFlags(Pe, 0) & de.Gd.FreeCam) ? de.y.heading(Pe, 0) : null
      }
      getDrawnEyeHeight(ee) {
        const Me = this.drawnEntity(ee),
          Pe = Me ? de.wb.eyeHeight(Me, 0) : 0;
        return Pe > 0 ? Pe : null
      }
      isArmourPartWorn(ee, Me) {
        const Pe = this.drawnEntity(ee);
        return null !== Pe && 0 !== (de.wb.armourWorn(Pe, 0) & 1 << Ue.c.indexOf(Me))
      }
      drawnEntity(ee) {
        const Me = IP(ee);
        return Me === de.Tc || this.api.queries.directorEntity(Me) < de.wb.BYTES ? null : this.api.scratchData(de.wb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ee) {
        const Me = IP(ee);
        return Me !== de.Tc && 1 === this.api.queries.entityDrawn(Me)
      }
      getPlayerIds() {
        return UP.g.ids()
      }
      getPlayerCosmetics(ee) {
        var Me;
        return null !== (Me = (0, UP.j)(ee)) && void 0 !== Me ? Me : null
      }
      getLocalPlayerMovement() {
        const ee = de.y.playerFlags(this.api.apiView, 0);
        return 0 === (ee & de.Gd.Replay) && this.api.readDrawnPosition(this.api.localId, iP) ? {
          onGround: 0 !== (ee & de.Gd.OnGround),
          jumpHeld: 0 !== (ee & de.Gd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, iM.w)(this.deps.localPhysicsType())
      }
      Pfe(ee) {
        return this.isLocal(ee) ? this.items.Gg() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ee, Me;
        return "Gun" === (null === (ee = this.aliveHeld()) || void 0 === ee || null === (Me = ee.typeObj) || void 0 === Me ? void 0 : Me.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.Gg()
      }
      isCrosshairShown() {
        var ee, Me;
        const Pe = (0, mM.e)(Be.d.get("crosshairGameView"), Be.d.get("crosshairShownOverride"));
        if (null !== Pe) return Pe;
        const fe = null === (ee = this.aliveHeld()) || void 0 === ee ? void 0 : ee.typeObj,
          Ee = "Gun" === (null === fe || void 0 === fe ? void 0 : fe.type),
          Ne = Ee || !0 === (null === fe || void 0 === fe ? void 0 : fe.showsAimingUi),
          Qe = 0 === (de.y.playerFlags(this.api.apiView, 0) & de.Gd.ZoomFirstPerson),
          Fe = null !== (Me = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Me ? Me : null;
        return (0, mM.i)({
          gun: Ee,
          aimable: Ne
        }, Qe, (0, OM.b)(), Fe)
      }
      setCrosshairShown(ee) {
        Be.d.set({
          crosshairShownOverride: ee
        })
      }
      getInventoryFreeSlotCount(ee) {
        return this.isLocal(ee) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ee) {
        return this.isLocal(ee) ? this.items.selectedSlot : null
      }
      getItemSlot(ee, Me) {
        return this.isLocal(ee) ? this.items.slot(Me) : null
      }
      swapInventorySlots(ee, Me) {
        return this.items.swap(ee, Me)
      }
      isPlayerCrouching(ee) {
        if (this.isLocal(ee)) return 0 !== (de.y.playerFlags(this.api.apiView, 0) & de.Gd.Crouching);
        const Me = IP(ee);
        return Me !== de.Tc && 1 === this.api.queries.entityCrouching(Me)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (de.y.playerFlags(this.api.apiView, 0) & de.Gd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.yPe()
      }
      getActionRay() {
        const ee = this.api.apiView;
        for (let Me = 0; Me < 3; Me++) mP.origin[Me] = de.y.eBe(ee, 0, Me), mP.direction[Me] = de.y.actionDir(ee, 0, Me);
        return mP
      }
      canModifyBlockAt(ee, Me, Pe) {
        return 1 === this.api.queries.canModify(ee, Me, Pe)
      }
      isSolidToPlayerBlockId(ee) {
        return this.tables.isSolidBlockId(ee) && !this.chunks.isWalkThrough(ee)
      }
      blockNameToBlockId(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ee, Me)
      }
      blockIdToBlockName(ee) {
        return this.tables.nameOfId(ee)
      }
      DBe(ee, Me, Pe, Be, fe) {
        return 1 === this.api.queries.terrainBlocked(Be, ee, Me, Pe, IP(null !== fe && void 0 !== fe ? fe : null))
      }
      getChunkVersion(ee, Me, Pe) {
        return this.chunks.version(ee, Me, Pe)
      }
      scanBlocks(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        return this.chunks.scan(ee, Me, Pe, Be, fe, Ee, Ne, Qe)
      }
      readColumnTops(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        this.chunks.columnTops(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe)
      }
      isBlockInLoadedChunk(ee, Me, Pe) {
        return this.chunks.isLoaded(ee, Me, Pe)
      }
      getBlockId(ee, Me, Pe) {
        return this.chunks.bQ(ee, Me, Pe)
      }
      playSound(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ee)) return null;
        const Ne = this.playSoundFrom(Me, Pe, fe, Ee);
        return 1 === Be ? Ne : Ne.rate(Be)
      }
      preloadSounds(ee) {
        var Me, Pe;
        null === (Me = (Pe = this.deps).preloadSounds) || void 0 === Me || Me.call(Pe, ee)
      }
      playSoundFrom(ee, Me, Pe, Be) {
        var fe, Ee;
        const Ne = this.deps.playSound;
        if (!Ne) return GM.e;
        const Qe = null === Pe || void 0 === Pe ? void 0 : Pe.bE,
          Fe = null !== (fe = null === Pe || void 0 === Pe ? void 0 : Pe.maxHearDist) && void 0 !== fe ? fe : dM.g,
          ge = null !== (Ee = null === Pe || void 0 === Pe ? void 0 : Pe.refDistance) && void 0 !== Ee ? Ee : dM.h;
        let Ue = null;
        if (Array.isArray(Qe)) KP[0] = Qe[0], KP[1] = Qe[1], KP[2] = Qe[2], Ue = KP;
        else if (void 0 !== Qe && null !== Qe) {
          const ee = IP(Qe);
          if (!this.api.isLocal(ee)) {
            if (!this.api.readPosition(ee, KP)) return GM.e;
            Ue = KP
          }
        }
        return Ne(ee, Me, Ue, Ue && this.ear(), Fe, ge, Be)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, kP)) kP[1] += TM;
        else {
          const ee = this.api.apiView;
          if (0 === de.y.viewProj(ee, 0, 3) && 0 === de.y.viewProj(ee, 0, 7) && 0 === de.y.viewProj(ee, 0, 11)) return null;
          for (let Me = 0; Me < 3; Me++) kP[Me] = de.y.eye(ee, 0, Me)
        }
        return Number.isFinite(kP[0] + kP[1] + kP[2]) ? kP : null
      }
      setBlockId(ee, Me, Pe, Be) {
        if (!Number.isInteger(Be) || Be < 0 || Be > 65535) throw new Error(`Invalid block id ${Be}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ee, Me, Pe)) return;
        const fe = Math.floor(ee),
          Ee = Math.floor(Me),
          Ne = Math.floor(Pe),
          Qe = this.predictedCells(fe, Ee, Ne, Be);
        if (1 === this.api.queries.HO(fe, Ee, Ne, Be)) {
          for (let ee = 0; ee < Qe.length; ee += 5) this.chunks.setOverlay(Qe[ee], Qe[ee + 1], Qe[ee + 2], Qe[ee + 3], 1 === Qe[ee + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(ee, Me) {
        return this.deps.particles.create(ee, Me)
      }
      playParticleEffect(ee) {
        this.deps.particles.playEffect(ee)
      }
      burstParticlePreset(ee, Me, Pe) {
        this.deps.particles.burstPreset(ee, Me, Pe)
      }
      createGameMesh(ee, Me, Pe) {
        const Be = ++this.meshKeys,
          fe = this.deps.cmd();
        if (!fe) return Be;
        const {
          look: Ee,
          colour: Ne
        } = function(ee) {
          switch (ee.kind) {
            case void 0:
            case "flatEmissive":
              return ee.onTop ? {
                look: de.Xb.FlatOnTop,
                colour: [...ee.rgb, ee.alpha]
              } : ee.opaque ? {
                look: de.Xb.FlatOpaque,
                colour: [...ee.rgb, 1]
              } : {
                look: de.Xb.Flat,
                colour: [...ee.rgb, ee.alpha]
              };
            case "chevronPath":
              return {
                look: de.Xb.Chevrons, colour: [...(0, RM.b)(ee.colour), ee.alpha]
              };
            case "furnaceFire":
              return {
                look: de.Xb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Me), Qe = Math.floor(ee.positions.length / 3), Fe = function(ee, Me) {
          const Pe = Math.floor(ee.positions.length / 3),
            Be = ee.indices.length,
            fe = Pe * (Me ? 5 : 3),
            Ee = new Uint8Array(4 * (fe + Be)),
            Ne = new DataView(Ee.buffer);
          for (let ge = 0; ge < 3 * Pe; ge++) Ne.setFloat32(4 * ge, ee.positions[ge], !0);
          if (Me) {
            var Qe;
            const Me = null !== (Qe = ee.uvs) && void 0 !== Qe ? Qe : [];
            for (let ee = 0; ee < 2 * Pe; ee++) {
              var Fe;
              Ne.setFloat32(4 * (3 * Pe + ee), null !== (Fe = Me[ee]) && void 0 !== Fe ? Fe : 0, !0)
            }
          }
          for (let ge = 0; ge < Be; ge++) Ne.setUint32(4 * (fe + ge), ee.indices[ge], !0);
          return Ee
        }(ee, (0, KM.k)(Me));
        return (0, de.De)(fe, 0, Be, Ee, Ne, Pe, Qe, ee.indices.length, Fe) && this.liveMeshes.add(Be), Be
      }
      setGameMesh(ee, Me) {
        var Pe;
        const Be = this.deps.cmd();
        if (!Be) return;
        let fe = 0;
        Me.anchor && (fe |= de.Yb.Anchor, OP[0] = Me.anchor[0], OP[1] = Me.anchor[1], OP[2] = Me.anchor[2]), void 0 !== Me.visible && (fe |= de.Yb.Visible), Me.uvOffset && (fe |= de.Yb.UvOffset, RP[0] = Me.uvOffset[0], RP[1] = Me.uvOffset[1]);
        const Ee = null !== (Pe = Me.visibility) && void 0 !== Pe ? Pe : 1;
        void 0 !== Me.visibility && (fe |= de.Yb.Visibility), Me.scale && (fe |= de.Yb.Scale, uP[0] = Me.scale[0], uP[1] = Me.scale[1], uP[2] = Me.scale[2]), 0 !== fe && (0, de.Ke)(Be, 0, ee, fe, Me.visible ? 1 : 0, OP, RP, Ee, uP)
      }
      disposeGameMesh(ee) {
        const Me = this.deps.cmd();
        Me && !(0, de.Ge)(Me, 0, ee) || this.liveMeshes.delete(ee)
      }
      hasPackModel(ee) {
        var Me, Pe, Be;
        return null !== (Me = null === (Pe = (Be = this.deps).hasPackModel) || void 0 === Pe ? void 0 : Pe.call(Be, ee)) && void 0 !== Me && Me
      }
      disposeGameOutput() {
        const ee = ee => {
          try {
            ee()
          } catch (Me) {
            console.error("Error freeing client game output", Me)
          }
        };
        for (const Me of [...this.liveMeshes]) ee((() => {
          this.disposeGameMesh(Me)
        }));
        for (const Me of [...this.livePools]) ee((() => {
          Me.dispose()
        }));
        ee((() => {
          this.mobModels.disposeAll()
        })), ee((() => {
          this.setGroundArrowStyle(null)
        })), ee((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ee((() => {
          this.setCrosshairShown(null)
        })), ee((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ee((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ee, Me) {
        const Pe = this.tables.idOf(ee.item);
        if (void 0 === Pe) return null;
        const Be = new tM(++this.poolKeys, {
          item: Pe,
          scale: ee.scale,
          yaw: ee.yaw
        }, Me, this.poolHost);
        return this.livePools.add(Be), Be
      }
      createMobModel(ee, Me) {
        return this.mobModels.create(ee, Me)
      }
      createCosmeticModel(ee, Me) {
        return this.mobModels.createCosmetic(ee, Me)
      }
      setRouteChevrons(ee) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ee || 0 === ee.cells.length) return;
        const Me = `${ee.colour} ${ee.alpha}`;
        Me !== this.routeLook && (this.routeLook = Me, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ee) {
          const [Me, Pe, Be] = ee[0].pos, fe = [], Ee = [], Ne = [];
          return ee.forEach(((ee, Qe) => {
            let {
              pos: Fe,
              way: [ge, Ue]
            } = ee;
            const Ke = Fe[0] - Me + .5,
              ke = Fe[1] - Pe + .04,
              ie = Fe[2] - Be + .5,
              [de, me] = [.35 * -Ue, .35 * ge],
              [Oe, Re] = [Qe * ZP, (Qe + 1) * ZP],
              ue = fe.length / 3;
            fe.push(Ke - .5 * ge + de, ke, ie - .5 * Ue + me), fe.push(Ke - .5 * ge - de, ke, ie - .5 * Ue - me), fe.push(Ke + .5 * ge + de, ke, ie + .5 * Ue + me), fe.push(Ke + .5 * ge - de, ke, ie + .5 * Ue - me), Ee.push(0, Oe, 1, Oe, 0, Re, 1, Re), Ne.push(ue, ue + 1, ue + 2, ue + 1, ue + 3, ue + 2)
          })), {
            positions: fe,
            uvs: Ee,
            indices: Ne
          }
        }(ee.cells), {
          kind: "chevronPath",
          colour: ee.colour,
          alpha: ee.alpha
        }, ee.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ee) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ee, 250) / 1e3 * 1.2 * ZP) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ee) {
        this.pendingStyle = ee, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ee = this.owedFrees;
        if (0 === ee.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const Me = this.deps.cmd();
        if (!Me) return ee.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let Pe = 0;
        for (; Pe < ee.length && (0, de.Re)(Me, 0, ee[Pe]);) Pe++;
        ee.splice(0, Pe);
        const Be = this.pendingStyle;
        if (void 0 !== Be) {
          (Be ? (0, de.Yf)(Me, 0, Be.width, Be.alpha, 1, Be.endAtSolidFace ? 1 : 0) : (0, de.Yf)(Me, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const fe = this.pendingFar;
        void 0 !== fe && (0, de.Vf)(Me, 0, null !== fe && void 0 !== fe ? fe : 0, null === fe ? 1 : 0) && (this.pendingFar = void 0);
        const Ee = this.pendingTurn;
        void 0 !== Ee && (0, de.le)(Me, 0, Ee.direction, Ee.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(ee, Me) {
        const Pe = this.deps.cmd(),
          Be = IP(ee);
        Pe && Be !== de.Tc && (0, de.gg)(Pe, 0, Be, Me)
      }
      setFacingTolerance(ee, Me) {
        const Pe = this.deps.cmd(),
          Be = IP(ee);
        Pe && Be !== de.Tc && DP(Pe, Be, Me)
      }
      forEachEntity(ee) {
        const {
          api: Me
        } = this;
        for (let Pe = 0; Pe < Me.idStr.length; Pe++) {
          const Be = Me.idStr[Pe];
          null === Be || re(Me.kinds[Pe]) || ee(Be)
        }
      }
      getEntityInfo(ee) {
        return this.deps.entityInfo.get(ee)
      }
      isEntityInteractable(ee) {
        const Me = IP(ee);
        return Me !== de.Tc && 1 === this.api.queries.entityInteractable(Me)
      }
      isLocalPlayer(ee) {
        return this.isLocal(ee)
      }
      getLineOwner(ee) {
        var Me;
        const Pe = null === (Me = this.deps.entityInfo.get(ee)) || void 0 === Me ? void 0 : Me.meshOpts;
        if (!Pe) return null;
        try {
          const {
            lineToEId: ee
          } = JSON.parse(Pe);
          return null !== ee && void 0 !== ee ? ee : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ee = this.api.apiView;
        return dP[0] = de.y.eye(ee, 0, 0), dP[1] = de.y.eye(ee, 0, 1), dP[2] = de.y.eye(ee, 0, 2), dP
      }
      getCameraFar() {
        return de.y.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ee) {
        null !== ee && (this.farSet = !0), this.pendingFar = ee, this.flushOwed()
      }
      turnCamera(ee, Me) {
        this.writeTurn({
          direction: [ee[0], ee[1], ee[2]],
          ms: Me
        })
      }
      writeTurn(ee) {
        const Me = this.deps.cmd();
        this.pendingTurn = Me && !(0, de.le)(Me, 0, ee.direction, ee.ms) ? ee : void 0
      }
      clearPickupDelay(ee) {
        const Me = this.deps.cmd(),
          Pe = IP(ee);
        Me && Pe !== de.Tc && (0, de.ne)(Me, 0, Pe)
      }
      sendChat(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Pe = this.deps.sendCmd();
        return null !== Pe && FP(Pe, 0, gP.c.Chat, (0, Ce.d)((0, gP.i)({
          lN: ee,
          GN: Me
        })))
      }
      sendCommand(ee) {
        ee.length <= 119 && this.sendChat(`/${ee}`)
      }
      predictedCells(ee, Me, Pe, Be) {
        const fe = this.chunks,
          Ee = [],
          Ne = (ee, Me, Pe, Be, fe) => {
            Ee.push(ee, Me, Pe, Be, this.tables.blockRootId(fe) === this.tables.blockRootId(Be) ? 0 : 1)
          },
          Qe = fe.bQ(ee, Me, Pe),
          Fe = rP(Qe);
        if (Fe) {
          const [Be, Ee, ge] = [ee - Fe.x, Me - Fe.y, Pe - Fe.z], Ue = SP[fe.bQ(Be, Ee, ge)], Ke = null === Ue || void 0 === Ue ? void 0 : Ue.positions.some((ee => ee.id === Qe && ee.x === Fe.x && ee.y === Fe.y && ee.z === Fe.z));
          for (const ee of (Ke && Ue ? Ue : Fe.main).positions) fe.bQ(Be + ee.x, Ee + ee.y, ge + ee.z) === ee.id && Ne(Be + ee.x, Ee + ee.y, ge + ee.z, 0, ee.id)
        }
        const ge = rP(Be);
        if (ge)
          for (const Ke of ge.main.positions) {
            const [Be, Ee, Qe] = [ee + Ke.x - ge.x, Me + Ke.y - ge.y, Pe + Ke.z - ge.z];
            Ne(Be, Ee, Qe, Ke.id, fe.bQ(Be, Ee, Qe))
          } else Ne(ee, Me, Pe, Be, Qe);
        const Ue = this.tables;
        if ((0 !== Ue.attachedTopOf(Qe) || 0 !== Ue.attachedTopOf(Be)) && fe.isLoaded(ee, Me + 1, Pe)) {
          let Fe = fe.bQ(ee, Me + 1, Pe);
          for (let Be = 0; Be < Ee.length; Be += 5) Ee[Be] === ee && Ee[Be + 1] === Me + 1 && Ee[Be + 2] === Pe && (Fe = Ee[Be + 3]);
          const ge = this.attachedTopWrite(Qe, Be, Fe);
          void 0 !== ge && Ne(ee, Me + 1, Pe, ge, Fe)
        }
        return Ee
      }
      attachedTopWrite(ee, Me, Pe) {
        const Be = this.tables,
          fe = Be.attachedTopOf(ee),
          Ee = Be.attachedTopOf(Me),
          Ne = 0 !== fe && 0 !== Pe && Be.blockRootId(Pe) === Be.blockRootId(fe);
        return 0 !== fe && 0 !== Ee && Be.blockRootId(ee) === Be.blockRootId(Me) ? Ne && Pe !== Ee ? Ee : void 0 : 0 === Ee || !Ne && 0 !== Pe ? Ne ? 0 : void 0 : Ee
      }
    }
    const vP = de.kc + de.lc * de.wc.BYTES,
      nP = 2147483647,
      AP = new TextDecoder,
      aP = new TextEncoder,
      oP = Object.freeze({
        JQ: 0,
        dN: null,
        amountAddedToSlot: 0
      }),
      wP = new Proxy({}, {
        get: () => () => de.bd
      });

    function JP(ee) {
      return Number.isInteger(ee) && ee >= 0 && ee <= 65535
    }

    function XP(ee) {
      return Number.isInteger(ee) && ee >= 0 && ee <= 4294967295
    }
    class lP {
      constructor(ee) {
        this.deps = ee, this.jB = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(de.lc), this.ids = new Uint16Array(de.lc), this.amounts = new Uint16Array(de.lc), this.attrRead = new Float64Array(de.lc).fill(-1), this.stale = new Uint16Array(de.lc), this.staleVersion = new Uint32Array(de.lc), this.instances = new Uint32Array(de.lc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
      }
      get length() {
        return this.len
      }
      get selectedSlot() {
        return this.selected
      }
      get slotIcon() {
        return this.slotIconId
      }
      get changes() {
        return this.version
      }
      slot(ee) {
        var Me;
        return Number.isInteger(ee) && ee >= 0 && ee < this.len && 0 !== this.ids[ee] && null !== (Me = this.facades[ee]) && void 0 !== Me ? Me : null
      }
      Gg() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ee = [];
        for (let Me = 0; Me < Math.min(de.nd, this.len); Me++) ee.push(this.slot(Me));
        return ee
      }
      freeSlots() {
        let ee = 0;
        for (let Me = 0; Me < Math.min(de.nd - de.j, this.len); Me++) 0 === this.ids[Me] && ee++;
        return ee
      }
      amountOf(ee) {
        let Me = 0;
        for (let Be = 0; Be < Math.min(de.nd, this.len); Be++) {
          const fe = this.slot(Be);
          var Pe;
          if ((null === fe || void 0 === fe ? void 0 : fe.name) === ee) Me += null !== (Pe = fe.amount) && void 0 !== Pe ? Pe : 1
        }
        return Me
      }
      instance(ee) {
        var Me;
        return null !== (Me = this.instances[ee]) && void 0 !== Me ? Me : 0
      }
      watch(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      touch() {
        this.version++
      }
      flush(ee) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Pe of [...this.listeners]) try {
            Pe()
          } catch (Me) {
            ee(Me)
          }
        }
      }
      chestOpened(ee, Me, Pe) {
        this.jB[0] = ee, this.jB[1] = Me, this.jB[2] = Pe, this.version++
      }
      refresh() {
        const ee = this.deps.api.apiView,
          Me = de.y.inventoryViewPtr(ee, 0),
          Pe = de.y.inventoryVersion(ee, 0),
          Be = de.y.selectedSlot(ee, 0);
        Be !== this.selected && (this.selected = Be, this.version++);
        const fe = de.y.slotIcon(ee, 0);
        if (fe !== this.slotIconId && (this.slotIconId = fe, this.iconChanged = !0), Me === this.viewPtr && Pe === this.viewVersion) return;
        this.viewPtr = Me, this.viewVersion = Pe;
        const Ee = this.deps.api.memoryData(Me, vP, 4, "the inventory view"),
          Ne = Ee ? Math.min(Ee.getUint32(0, !0), de.lc) : 0;
        Ne !== this.len && (this.len = Ne, this.version++);
        let Qe = 0;
        for (let Fe = 0; Fe < de.lc; Fe++) {
          const ee = de.kc + Fe * de.wc.BYTES,
            Me = null !== Ee && Fe < Ne ? de.wc.item(Ee, ee) : 0;
          if (0 === Me || null === Ee) {
            0 !== this.ids[Fe] && (this.ids[Fe] = 0, this.attrRead[Fe] = -1, this.instances[Fe]++, this.version++);
            continue
          }
          const Pe = de.wc.amount(Ee, ee),
            Be = de.wc.attrVersion(Ee, ee);
          Me === this.ids[Fe] && Pe === this.amounts[Fe] || this.fill(Fe, Me, Pe), Be !== this.attrRead[Fe] && (this.stale[Qe] = Fe, this.staleVersion[Qe] = Be, Qe++)
        }
        Qe > 0 && this.fetchAttributes(Qe)
      }
      fill(ee, Me, Pe) {
        const {
          tables: Be
        } = this.deps, fe = Me !== this.ids[ee];
        let Ee = this.facades[ee];
        Ee || (Ee = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ee] = Ee), fe && (Ee.name = Be.nameOfId(Me), Ee.typeObj = Be.itemType(Me), Ee.attributes = {
          customAttributes: {}
        }, this.attrRead[ee] = -1, this.instances[ee]++), Ee.amount = 0 === Pe ? null : Pe, this.ids[ee] = Me, this.amounts[ee] = Pe, this.version++
      }
      fetchAttributes(ee) {
        const {
          api: Me,
          onError: Pe
        } = this.deps, Be = Me.memoryView(Uint16Array, Me.scratch(), ee, "item_attributes_batch's slots");
        if (!Be) return void this.markRead(ee);
        Be.set(this.stale.subarray(0, ee));
        const fe = Me.queries.itemAttributesBatch(ee),
          Ee = 4294967295 === fe ? null : Me.memoryData(Me.scratch(), fe, 4, "item_attributes_batch's answer");
        if (!Ee) return void this.markRead(ee);
        const Ne = new Uint8Array(Ee.buffer, Ee.byteOffset, fe);
        for (let Fe = 0; Fe + 8 <= fe;) {
          const ee = Ee.getUint16(Fe, !0),
            Me = Ee.getUint32(Fe + 4, !0),
            Be = Ne.subarray(Fe + 8, Fe + 8 + Me);
          Fe += 8 + (0, ke.ne)(Me);
          const fe = this.facades[ee];
          if (fe && 0 !== this.ids[ee] && 0 !== Me) {
            try {
              fe.attributes = JSON.parse(AP.decode(Be))
            } catch (Qe) {
              Pe(Qe)
            }
            this.version++
          }
        }
        this.markRead(ee)
      }
      markRead(ee) {
        for (let Me = 0; Me < ee; Me++) this.attrRead[this.stale[Me]] = this.staleVersion[Me]
      }
      swap(ee, Me) {
        return JP(ee) && JP(Me) && this.settle(this.queries().invSwap(ee, Me))
      }
      move(ee, Me, Pe) {
        return JP(ee) && JP(Me) && XP(Pe) && this.settle(this.queries().invMove(ee, Me, Pe))
      }
      quickMove(ee, Me, Pe, Be) {
        var fe, Ee;
        if (!JP(ee) || !JP(Me) || !JP(Pe) || null !== Be && !XP(Be)) return null;
        const Ne = this.queries().invQuickMove(ee, Me, Pe, null === Be ? -1 : Math.min(Be, nP)),
          Qe = Ne === de.bd ? de.Mb : null !== (fe = null === (Ee = this.extras()) || void 0 === Ee ? void 0 : Ee[1]) && void 0 !== fe ? fe : de.Mb;
        return this.settle(Ne), Qe === de.Mb ? null : Qe
      }
      remove(ee, Me, Pe) {
        return JP(ee) && XP(Me) && this.settle(this.queries().invRemove(ee, Me, Pe ? 1 : 0))
      }
      selectSlot(ee) {
        return JP(ee) && this.settle(this.queries().selectSlot(ee))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ee, Me, Pe) {
        if (!JP(ee) || !Number.isInteger(Me)) return !1;
        const [Be, fe, Ee] = Pe;
        return this.settle(this.queries().invEnchant(ee, Me, Math.floor(Be), Math.floor(fe), Math.floor(Ee)))
      }
      craft(ee, Me, Pe) {
        let Be;
        try {
          Be = this.deps.tables.getItemId(ee)
        } catch {
          return oP
        }
        if (!JP(Me) || null !== Pe && (Number.isNaN(Pe) || Pe < 0)) return oP;
        const fe = null === Pe || Pe > nP ? -1 : Math.floor(Pe),
          Ee = this.queries().craft(Be, Me, fe);
        let Ne = oP;
        const Qe = Ee === de.bd ? null : this.extras();
        if (Qe) {
          const [ee, Me, Pe] = Qe;
          Ne = {
            JQ: ee,
            dN: Me === de.Mb ? null : Me,
            amountAddedToSlot: Pe
          }
        }
        return this.settle(Ee), Ne
      }
      salvage(ee, Me, Pe) {
        let Be;
        try {
          Be = this.deps.tables.getItemId(Me)
        } catch {
          return !1
        }
        return JP(ee) && Number.isInteger(Pe) && this.settle(this.queries().salvage(ee, Be, Math.max(Math.min(Pe, nP), -nP)))
      }
      craftingView(ee, Me, Pe) {
        var Be;
        if (this.stopped) return null;
        const {
          api: fe,
          onError: Ee
        } = this.deps, Ne = ee ? aP.encode(ee) : null;
        if (null !== Ne) {
          if (Ne.length > 1024) return Ee(new Error(`The crafting station ${ee}'s name is over 1024 bytes`)), null;
          const Me = fe.memoryView(Uint8Array, fe.scratch(), Ne.length, "crafting_view's station");
          if (!Me) return null;
          Me.set(Ne)
        }
        const Qe = JP(Me) && JP(Pe),
          Fe = fe.queries.craftingView(null !== (Be = null === Ne || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Be ? Be : 0, Qe ? Me : 0, Qe ? Pe : 0);
        return Fe < de.lb.BYTES ? (fe.reportCorruption(`crafting_view's answer of ${Fe} bytes`), null) : fe.memoryData(fe.scratch(), Fe, 1, "crafting_view's answer")
      }
      queries() {
        var ee, Me;
        return !1 === (null === (ee = (Me = this.deps).beforeOp) || void 0 === ee ? void 0 : ee.call(Me)) ? (this.stopped = !0, wP) : this.deps.api.queries
      }
      extras() {
        const {
          api: ee
        } = this.deps;
        return ee.memoryView(Uint32Array, ee.scratch(), 3, "a sync query's extra words")
      }
      settle(ee) {
        if (ee === de.$c)(0, QP.d)();
        else if (ee !== de.bd) {
          const Me = this.deps.cmd();
          Me && function(ee, Me, Pe) {
            return (0, QP.d)(), (0, de.qg)(ee, Me, Pe)
          }(Me, 0, ee) || this.deps.onError(new Error(`Sync op ${ee}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ee !== de.bd
      }
    }
    const GP = 1 / .6,
      VP = [0, 1, 0],
      yP = [0, 0, 0],
      LP = new Uint8Array(0),
      CP = 1.2 * uM.e.gR,
      WP = new TextEncoder,
      YP = [0, 0, 0],
      TP = [0, 0, 0],
      xP = new Map;

    function HP(ee) {
      let Me = xP.get(ee);
      return Me || (xP.size >= 64 && xP.clear(), Me = WP.encode(`{"emitRate":${ee}}`), xP.set(ee, Me)), Me
    }

    function qP(ee) {
      return Number.isFinite(ee) && ee > 0 ? ee : 0
    }

    function zP(ee, Me) {
      for (let Pe = 0; Pe < 3; Pe++) {
        const Be = Math.abs(Me[Pe]);
        YP[Pe] = ee[Pe] - Be, TP[Pe] = 2 * Be
      }
      return Number.isFinite(YP[0] + YP[1] + YP[2] + TP[0] + TP[1] + TP[2])
    }

    function pP(ee, Me) {
      return "pos1" === ee || "pos2" === ee ? void 0 : Me
    }

    function cP(ee, Me, Pe) {
      return ee.length > de.Fd.MaxOpts ? (Pe(new Error(`${Me}'s particle opts are over ${de.Fd.MaxOpts} bytes of JSON`)), null) : ee
    }
    const jP = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class sP {
      constructor(ee) {
        this.deps = ee, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ee, Me) {
        var Pe;
        const Be = this.sink(),
          fe = null !== (Pe = Me.half) && void 0 !== Pe ? Pe : yP;
        if (!Be || this.live >= de.Fd.MaxLiveKeys || this.nextKey > de.Fd.MaxKey || !zP(Me.pos, fe)) return jP;
        const Ee = this.nextKey,
          Ne = cP(function(ee) {
            var Me, Pe, Be;
            const fe = JSON.stringify({
              texture: "string" === typeof ee.texture ? ee.texture : "smokePuff",
              TK: ee.TK,
              minLifeTime: ee.minLifeTime,
              maxLifeTime: ee.maxLifeTime,
              minSize: ee.minSize,
              maxSize: ee.maxSize,
              minEmitPower: ee.minEmitPower,
              maxEmitPower: ee.maxEmitPower,
              emitRate: qP(ee.emitRate),
              gravity: null !== (Me = ee.gravity) && void 0 !== Me ? Me : yP,
              dir1: null !== (Pe = ee.dir1) && void 0 !== Pe ? Pe : VP,
              dir2: null !== (Be = ee.dir2) && void 0 !== Be ? Be : VP,
              colorGradients: ee.colorGradients,
              blendMode: ee.blendMode
            });
            return WP.encode(fe)
          }(ee), "createParticles", this.deps.onError);
        return Ne && (0, de.nf)(Be, 0, Ee, 0, de.Fd.PresetNone, 0, YP, TP, Ne) ? (this.nextKey++, this.live++, this.started = !0, new hP(this, this.session, Ee, ee, fe)) : jP
      }
      playEffect(ee) {
        const Me = this.sink(),
          {
            pos1: Pe,
            pos2: Be
          } = ee;
        if (!Me || !Pe || !Be) return;
        for (let Ee = 0; Ee < 3; Ee++) YP[Ee] = Math.min(Pe[Ee], Be[Ee]), TP[Ee] = Math.abs(Be[Ee] - Pe[Ee]);
        if (!Number.isFinite(YP[0] + YP[1] + YP[2] + TP[0] + TP[1] + TP[2])) return;
        const fe = cP(WP.encode(JSON.stringify(ee, pP)), "playParticleEffect", this.deps.onError);
        fe && (0, de.gf)(Me, 0, 0, de.Fd.PresetNone, de.Fd.HasBox, 0, YP, TP, fe)
      }
      burstPreset(ee, Me, Pe) {
        const Be = this.sink(),
          fe = Math.min(Math.floor(Pe), de.Fd.MaxBurst);
        if (!Be || !Object.hasOwn(de.ac, ee) || !(fe > 0)) return;
        const Ee = CP;
        for (let Ne = 0; Ne < 3; Ne++) YP[Ne] = Me[Ne] - Ee / 2, TP[Ne] = Ee;
        Number.isFinite(YP[0] + YP[1] + YP[2]) && (0, de.gf)(Be, 0, 0, de.ac[ee], de.Fd.HasBox, fe, YP, TP, LP)
      }
      sessionEnded() {
        this.session++;
        const ee = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ee || (0, de.qf)(ee, 0)
      }
      sinkFor(ee) {
        return ee === this.session ? this.deps.cmd() : null
      }
      stop(ee, Me) {
        const Pe = this.sinkFor(ee);
        Pe && (0, de.uf)(Pe, 0, Me) && this.live--
      }
    }
    class hP {
      constructor(ee, Me, Pe, Be, fe) {
        this.owner = ee, this.session = Me, this.key = Pe, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(fe[0]), Math.abs(fe[1]), Math.abs(fe[2])], this.rate = qP(Be.emitRate), this.emitted = this.rate > 0;
        const Ee = Be.maxLifeTime * GP * 1e3 + 250;
        this.stopDelayMs = Ee >= 0 ? Math.min(Ee, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ee, Me) {
        const Pe = this.sink();
        if (Pe) {
          if (Me)
            for (let ee = 0; ee < 3; ee++) this.half[ee] = Math.abs(Me[ee]);
          zP(ee, this.half) && (0, de.xf)(Pe, 0, this.key, de.Fd.HasBox, YP, TP, LP)
        }
      }
      setEmitRate(ee) {
        const Me = this.sink(),
          Pe = qP(ee);
        Me && Pe !== this.rate && (0, de.xf)(Me, 0, this.key, 0, yP, yP, HP(Pe)) && (this.rate = Pe, this.emitted ||= Pe > 0)
      }
      emit(ee) {
        const Me = this.sink(),
          Pe = Math.min(Math.floor(ee), de.Fd.MaxBurst);
        Me && Pe > 0 && (0, de.gf)(Me, 0, this.key, de.Fd.PresetNone, 0, Pe, yP, yP, LP) && (this.emitted = !0)
      }
      emitPoints(ee, Me, Pe) {
        const Be = this.sink(),
          fe = Math.min(Math.floor(Pe), de.Fd.MaxPoints, Math.floor(Me.length / 4));
        if (!Be || !(fe > 0) || !Number.isFinite(ee[0] + ee[1] + ee[2])) return;
        const Ee = new Uint8Array(Me.buffer, Me.byteOffset, fe * de.Fd.PointBytes);
        (0, de.jf)(Be, 0, this.key, fe, ee, Ee) && (this.emitted = !0)
      }
      setDirections(ee, Me) {
        const Pe = this.sink();
        if (!Pe || !Number.isFinite(ee[0] + ee[1] + ee[2] + Me[0] + Me[1] + Me[2])) return;
        const Be = WP.encode(JSON.stringify({
          dir1: [ee[0], ee[1], ee[2]],
          dir2: [Me[0], Me[1], Me[2]]
        }));
        (0, de.xf)(Pe, 0, this.key, 0, yP, yP, Be)
      }
      stop() {
        const ee = this.sink();
        this.stopped = !0, ee && (this.emitted ? (this.rate > 0 && (0, de.xf)(ee, 0, this.key, 0, yP, yP, HP(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const tP = eP.r,
      eB = new TextDecoder;

    function MB(ee, Me) {
      const {
        serverIds: Pe,
        kinds: Be
      } = ee;
      let fe = 0;
      for (let Ee = 0; Ee < Pe.length; Ee++) {
        const ee = Pe[Ee];
        if (ee !== de.Tc && !re(Be[Ee])) {
          if (fe === Me.length) {
            const ee = new Int32Array(Math.max(64, 2 * fe));
            ee.set(Me), Me = ee
          }
          Me[fe++] = ee
        }
      }
      return {
        ids: Me,
        count: fe
      }
    }

    function PB(ee, Me) {
      return ee.length >= Me ? ee : new Int32Array(Math.max(Me, 2 * ee.length))
    }

    function BB(ee, Me, Pe, Be) {
      for (let fe = 0; fe < Pe; fe += 4096) {
        const Ee = Math.min(4096, Pe - fe),
          Ne = ee.memoryView(Int32Array, ee.scratch(), Ee, "entity_info_batch's ids");
        if (!Ne) return !1;
        Ne.set(Me.subarray(fe, fe + Ee));
        const Qe = ee.queries.entityInfoBatch(Ee),
          Fe = 4294967295 === Qe ? null : ee.memoryData(ee.scratch(), Qe, 4, "entity_info_batch's records");
        if (!Fe) return !1;
        for (let ee = 0; ee + de.Tb.BYTES <= Qe;) {
          const Me = de.Tb.len(Fe, ee);
          Be(de.Tb.serverId(Fe, ee), fB(Fe, ee, Me)), ee += de.Tb.BYTES + (0, ke.ne)(Me)
        }
      }
      return !0
    }

    function fB(ee, Me, Pe) {
      var Be, fe, Ee;
      const Ne = de.Tb.kind(ee, Me),
        Qe = 0 === Ne ? null : Ie(Ne);
      if (null === Qe) return null;
      const Fe = de.Tb.variation(ee, Me),
        ge = de.Tb.pose(ee, Me),
        Ue = de.Tb.meta(ee, Me),
        Ke = de.Tb.mesh(ee, Me),
        ke = 0 !== (de.Tb.flags(ee, Me) & de.Rb.HasOpts),
        ie = tP[Qe];
      return Object.freeze({
        type: Qe,
        variation: Fe === de.Zc ? void 0 : null !== (Be = null !== (fe = null === ie || void 0 === ie ? void 0 : ie[Fe]) && void 0 !== fe ? fe : null === ie || void 0 === ie ? void 0 : ie[0]) && void 0 !== Be ? Be : "default",
        pose: ge === de.ic ? void 0 : null !== (Ee = de.Jb[ge]) && void 0 !== Ee ? Ee : de.Jb[0],
        metaInfo: Ue === de.ic ? void 0 : de.Lc[Ue],
        meshKind: Ke === de.ic ? void 0 : de.Jc[Ke],
        meshOpts: ke ? eB.decode(new Uint8Array(ee.buffer, ee.byteOffset + Me + de.Tb.BYTES, Pe)) : void 0
      })
    }
    const EB = 1,
      NB = 2;
    class QB {
      constructor(ee) {
        this.deps = ee, this.wanted = 0, this.Gg = !1, this.refused = !1
      }
      get on() {
        return this.Gg
      }
      want(ee, Me) {
        this.wanted = Me ? this.wanted | ee : this.wanted & ~ee;
        const Pe = 0 !== this.wanted;
        if (Pe === this.Gg) return;
        const Be = this.deps.cmd();
        null !== Be ? (0, de.vg)(Be, 0, Pe ? 1 : 0) ? (this.Gg = Pe, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.Gg = !1
      }
    }
    class FB {
      constructor(ee) {
        this.deps = ee, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ee) {
        var Me;
        return this.complete || this.fill(), null !== (Me = this.entries.get("string" === typeof ee ? ee : String(ee))) && void 0 !== Me ? Me : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ee) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ee = new Int32Array(2 * this.pending.length);
            ee.set(this.pending), this.pending = ee
          }
          this.pending[this.pendingCount++] = ee
        }
      }
      removed(ee) {
        this.entries.size > 0 && this.entries.delete(String(ee))
      }
      refresh() {
        const ee = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ee > 0 && this.complete) {
          const {
            api: Me
          } = this.deps;
          let Pe = 0;
          const Be = this.ids = PB(this.ids, ee);
          for (let fe = 0; fe < ee; fe++) {
            const ee = this.pending[fe],
              Ee = Me.indexById.get(ee);
            void 0 === Ee || re(Me.kinds[Ee]) ? this.entries.delete(String(ee)) : Be[Pe++] = ee
          }
          Pe > 0 && !this.batch(Be, Pe) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(EB, !1)
      }
      fill() {
        const {
          api: ee
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ee
          } = this.deps, Me = ee.on;
          ee.want(EB, !0), !Me && ee.on && (this.refill = this.midFrame)
        }
        const {
          ids: Me,
          count: Pe
        } = MB(ee, this.ids);
        this.ids = Me, Pe > 0 && !this.batch(Me, Pe) && (this.refill = !0)
      }
      batch(ee, Me) {
        return BB(this.deps.api, ee, Me, ((ee, Me) => {
          null === Me ? this.entries.delete(String(ee)) : this.entries.set(String(ee), Me)
        }))
      }
    }
    var gB = Pe(5949);

    function UB(ee) {
      if ("message" !== ee.type || ee.lN !== gB.kc.NewClientOptions || ee.payloadKind !== ke.dc.Msgpack) return null;
      const Me = (0, Ce.c)(ee.payload);
      if (null === Me || "object" !== typeof Me || Array.isArray(Me)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Me
    }
    var KB = Pe(1408),
      kB = Pe(39180);

    function iB(ee, Me, Pe, Be, fe, Ee, Qe) {
      var Fe, ge, Ue;
      switch (ee) {
        case de.$d.ToggleMenu: {
          const ee = de.K[Me];
          Ne.i.cU("toggleMenu", void 0 === ee ? "inventory" : `inventory|${ee}`);
          break
        }
        case de.$d.EditBoard:
          Ne.i.cU("EditBoard", {
            pos: 0 === Me ? null : Pe
          });
          break;
        case de.$d.EditCodeBlock:
        case de.$d.ViewCodeBlock:
          Ne.i.cU("EditCodeBlock", {
            pos: Pe,
            canChangePos: ee === de.$d.EditCodeBlock
          });
          break;
        case de.$d.EditCustomLobbyBlock:
          Ne.i.cU("EditCustomLobbyBlock", {
            pos: Pe
          });
          break;
        case de.$d.OpenIronChest:
          Ne.i.cU("OpenIronChest", {
            pos: Pe
          });
          break;
        case de.$d.EditNameTag:
          Ne.i.cU("EditNameTag", null !== (Fe = null === (ge = fe.Gg()) || void 0 === ge || null === (Ue = ge.attributes.customAttributes) || void 0 === Ue ? void 0 : Ue.text) && void 0 !== Fe ? Fe : "");
          break;
        case de.$d.EditBook: {
          var Ke, ke, me;
          const ee = null === (Ke = fe.Gg()) || void 0 === Ke ? void 0 : Ke.attributes;
          Ne.i.cU("EditBook", {
            pages: (0, KB.R)(null === ee || void 0 === ee || null === (ke = ee.customAttributes) || void 0 === ke ? void 0 : ke.pages),
            title: null !== (me = null === ee || void 0 === ee ? void 0 : ee.customDisplayName) && void 0 !== me ? me : "Title",
            isPublished: !(null === ee || void 0 === ee || !ee.customDescription)
          });
          break
        }
        case de.$d.CantChangeBlock:
          ! function(ee, Me) {
            const Pe = Me.getClientOption("cantChangeError"),
              Be = Me.getClientOption(ee ? "cantBuildError" : "cantBreakError"),
              fe = ee ? Pe : Be;
            (Me.getClientOption("canChange") || fe || "You cannot modify this block" !== Pe) && Ne.i.cU("showBottomMessage", {
              message: Be || Pe,
              type: "Error"
            })
          }(1 === Me, Ee);
          break;
        case de.$d.MiddleBarStart:
          Ne.i.cU("middleScreenBarInitiate", {
            duration: Be,
            yP: 1 === Pe[0],
            horizBarRemOffset: Me
          });
          break;
        case de.$d.MiddleBarStop:
          Ne.i.cU("middleScreenBarRemove");
          break;
        case de.$d.Hitmarker:
          Ne.i.cU("localGunHitmarker", {
            fM: 1 === Me
          });
          break;
        case de.$d.ShotsLeft:
          Ne.i.cU("localPlayerNewShotsLeft", Be);
          break;
        case de.$d.AimingOverlay:
          Ne.i.cU("aimingOverlay", 3 === (3 & Me) ? "sniper" : "none");
          break;
        case de.$d.BottomMessage:
          Ne.i.cU("showBottomMessage", JSON.parse(Qe()));
          break;
        case de.$d.Crosshair:
          fe.inaccuracy = (0, We.g)(Be), (0, kB.e)().crosshairAccuracy(fe.inaccuracy);
          break;
        case de.$d.ChargeStage:
          break;
        case de.$d.EmoteWheelClose:
          Ne.i.cU("requestEmoteWheelClose");
          break;
        case de.$d.BlockMined:
          Ne.i.cU("localBlockMined");
          break;
        default:
          throw new ie.d(`UiEvent of no kind: what ${ee}`)
      }
    }
    var dB = Pe(40505),
      mB = Pe(36120),
      OB = Pe(2300),
      RB = Pe(39265),
      uB = Pe(36133),
      ZB = Pe(5934);
    const SB = 10,
      rB = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      IB = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      DB = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function bB(ee, Me) {
      let Pe, Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Ee = () => (Pe = (0, OB.r)(Pe, Me()), Pe);
      return {
        current: Ee,
        watch(Me) {
          const Pe = () => {
              Me(Ee())
            },
            Ne = [ee.watch(Pe)];
          return null !== Be && Ne.push((0, OB.s)((ee => {
            ee.some(Be) && Pe()
          }))), null !== fe && Ne.push(fe(Pe)), () => {
            for (const ee of Ne) ee()
          }
        }
      }
    }

    function vB(ee) {
      return ee && {
        name: ee.name,
        amount: ee.amount,
        attributes: ee.attributes
      }
    }
    const nB = new WeakMap;

    function AB(ee) {
      let Me = nB.get(ee);
      return void 0 === Me && (Me = (0, uB.creativeItemIds)().map((Me => ({
        name: ee.nameOfId(Me),
        amount: ee.isStackableId(Me) ? 1 : null,
        attributes: (0, dB.e)("Gun" === (0, uB.itemTypeOf)(Me) ? {
          type: "Gun",
          clipSize: (0, uB.clipSizeOf)(Me)
        } : void 0)
      }))), nB.set(ee, Me)), Me
    }

    function aB(ee, Me, Pe, Be) {
      const fe = Me => (ee.flush(Be), Me),
        Ee = Pe => {
          var Be, fe, Ee, Ne, Qe, Fe, ge;
          const Ue = ee.slot(Pe);
          if (!Ue) return null;
          const {
            rootName: Ke,
            metaStr: ke
          } = Me.getMetaInfo(Ue.name);
          return {
            name: Ue.name,
            amount: Ue.amount,
            attributes: Ue.attributes,
            instance: ee.instance(Pe),
            displayName: null !== (Be = Ue.attributes.customDisplayName) && void 0 !== Be ? Be : Me.getDisplayName(Ke),
            requiresAmmo: "RequiresAmmo" === ke,
            clipSize: null !== (fe = null !== (Ee = null === (Ne = Ue.attributes.customAttributes) || void 0 === Ne || null === (Qe = Ne.gunStats) || void 0 === Qe ? void 0 : Qe.clipSize) && void 0 !== Ee ? Ee : null === (Fe = Me.getGunStats(Ke)) || void 0 === Fe ? void 0 : Fe.clipSize) && void 0 !== fe ? fe : null === (ge = Ue.typeObj) || void 0 === ge ? void 0 : ge.clipSize
          }
        },
        Qe = function(ee, Me) {
          let Pe = null,
            Be = {
              focus: null,
              recipes: [],
              detail: null
            },
            fe = -1;
          const Ee = new Set;
          return {
            read() {
              var Ee, Ne;
              if (null === Pe) return null !== Be.focus && (Be = {
                ...Be,
                focus: null
              }), Be;
              if (Be.focus === Pe && fe === ee.changes) return Be;
              if (fe = ee.changes, 0 === ee.length) return Be = {
                focus: Pe,
                recipes: [],
                detail: null
              }, Be;
              let Qe = 0;
              if (null !== Pe.recipe) try {
                Qe = Me.getItemId(Pe.recipe.name)
              } catch {}
              const Fe = ee.craftingView(Pe.station, Qe, null !== (Ee = null === (Ne = Pe.recipe) || void 0 === Ne ? void 0 : Ne.wQ) && void 0 !== Ee ? Ee : 0);
              return Be = null === Fe ? {
                focus: Pe,
                recipes: [],
                detail: null
              } : function(ee, Me, Pe) {
                let Be = de.lb.BYTES;
                const fe = [];
                for (let Ue = de.lb.recipes(ee, 0); Ue > 0; Ue--) {
                  const Pe = de.eb.flags(ee, Be),
                    Ee = {
                      name: Me.nameOfId(de.eb.item(ee, Be)),
                      wQ: de.eb.recipe(ee, Be),
                      requires: [],
                      produces: de.eb.produces(ee, Be),
                      haveIngredients: 0 !== (Pe & de.ab.HaveIngredients),
                      listed: 0 !== (Pe & de.ab.Listed)
                    };
                  let Ne = de.eb.requires(ee, Be);
                  for (Be += de.eb.BYTES; Ne > 0; Ne--) {
                    const Pe = de.ib.items(ee, Be);
                    Ee.requires.push({
                      items: JB(ee, Be + de.ib.BYTES, Pe, Me),
                      amt: de.ib.amount(ee, Be)
                    }), Be += de.ib.BYTES + 2 * Pe
                  }
                  fe.push(Ee)
                }
                const Ee = de.lb.flags(ee, 0);
                if (null === Pe.recipe || 0 === (Ee & de.jb.Detail)) return {
                  focus: Pe,
                  recipes: fe,
                  detail: null
                };
                const Ne = {},
                  Qe = {};
                for (let Ue = de.lb.ingredients(ee, 0); Ue > 0; Ue--) {
                  const Pe = de.Y.item(ee, Be),
                    fe = de.Y.from(ee, Be),
                    Ee = de.Y.amount(ee, Be);
                  Be += de.Y.BYTES;
                  const Fe = fe === de.I ? null : JB(ee, Be, fe, Me);
                  if (null !== Fe && (Be += 2 * fe), 0 === Pe) continue;
                  const ge = Me.nameOfId(Pe);
                  Ne[ge] = Ee, null !== Fe && (Qe[ge] = Fe)
                }
                const {
                  name: Fe,
                  wQ: ge
                } = Pe.recipe;
                return {
                  focus: Pe,
                  recipes: fe,
                  detail: {
                    name: Fe,
                    wQ: ge,
                    craftAllTimes: de.lb.craftAllTimes(ee, 0),
                    roomForOne: 0 !== (Ee & de.jb.RoomForOne),
                    resultStackable: Boolean(Me.getItemStat(Fe, "stackable")),
                    amounts: Ne,
                    ingredientsCraftedFrom: Qe
                  }
                }
              }(Fe, Me, Pe), Be
            },
            setFocus(ee) {
              Pe = ee;
              for (const Me of [...Ee]) Me()
            },
            watchFocus: ee => (Ee.add(ee), () => {
              Ee.delete(ee)
            })
          }
        }(ee, Me);
      return {
        states: {
          inventory: bB(ee, (() => {
            const Pe = ee.length;
            if (0 === Pe) return rB;
            const Be = [];
            for (let Me = 0; Me < de.nd; Me++) Be.push(vB(ee.slot(Me)));
            const fe = ee.slotIcon,
              Ee = Be[ee.selectedSlot];
            0 !== fe && Ee && (Be[ee.selectedSlot] = {
              ...Ee,
              icon: Me.nameOfId(fe)
            });
            const Ne = !0 === Me.getClientOption("creative");
            let Qe = [],
              Fe = null;
            if (Pe > de.nd) {
              for (let Me = de.nd; Me < Pe; Me++) Qe.push(vB(ee.slot(Me)));
              Fe = {
                type: null,
                pos: [...ee.jB],
                numSlots: Pe - de.nd,
                ironChest: null
              }
            } else Ne && (Qe = AB(Me));
            return {
              player: Be,
              chestOrCreative: Qe,
              chest: Fe,
              creative: Ne,
              selectedSlot: ee.selectedSlot,
              freeSlots: ee.freeSlots()
            }
          }), (0, OB.j)("creative")),
          hotbar: bB(ee, (() => {
            if (0 === ee.length) return IB;
            const Me = [];
            for (let ee = 0; ee < SB; ee++) Me.push(Ee(ee));
            return {
              items: Me,
              ammo: ee.amountOf("Ammo"),
              selectedSlot: ee.selectedSlot
            }
          }), (0, OB.g)("DisplayName", "GunStats")),
          crafting: bB(ee, Qe.read, null, Qe.watchFocus),
          heldItemAim: bB(ee, (() => {
            var Me;
            if (!Pe()) return DB;
            const Be = null === (Me = ee.Gg()) || void 0 === Me ? void 0 : Me.typeObj,
              fe = "Gun" === (null === Be || void 0 === Be ? void 0 : Be.type);
            return {
              gun: fe,
              aimable: fe || !0 === (null === Be || void 0 === Be ? void 0 : Be.showsAimingUi),
              chargeName: "Chargeable" === (null === Be || void 0 === Be ? void 0 : Be.type) ? Be.name : null
            }
          }), null, (ee => function(ee, Me) {
            let Pe = ee();
            return (0, ZB.r)((() => {
              const Be = ee();
              Be !== Pe && (Pe = Be, Me(Be))
            }))
          }(Pe, ee)))
        },
        events: {
          hotbarSlotRequested: (0, OB.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, OB.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, OB.b)("numkeyPressed"),
          inventoryDropRequested: (0, OB.b)("DropInvenItem"),
          chestToggled: (0, OB.b)("chestToggleFromServer"),
          chestRefreshed: (0, OB.b)("chestRefreshedFromServer", wB),
          inventorySynced: (0, OB.b)("syncedInvenFromServer", wB),
          enchantingTableOpened: (0, OB.b)("enchantingTable", (ee => {
            let {
              position: Pe,
              bQ: Be
            } = ee;
            return {
              position: [...Pe],
              blockName: Me.getMetaInfo(Be).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Me) {
            ee.selectSlot(Me), ee.flush(Be)
          },
          removeInventoryItem(Me) {
            let {
              slot: Pe,
              amount: Be,
              drop: Ee
            } = Me;
            return fe(ee.remove(Pe, Be, Ee))
          },
          swapInventorySlots(Me) {
            let {
              a: Pe,
              b: Be
            } = Me;
            return fe(ee.swap(Pe, Be))
          },
          moveInventoryItem(Me) {
            let {
              from: Pe,
              to: Be,
              amount: Ee
            } = Me;
            return fe(ee.move(Pe, Be, Ee))
          },
          quickMoveInventoryItem(Me) {
            let {
              slot: Pe,
              start: Be,
              end: Ee,
              amount: Ne
            } = Me;
            return fe(ee.quickMove(Pe, Be, Ee, Ne))
          },
          closeChest() {
            ee.closeChest(), ee.flush(Be), Ne.i.cU("chestClosedByPlayer")
          },
          focusCrafting(ee) {
            Qe.setFocus(ee)
          },
          craftRecipe(Me) {
            let {
              name: Pe,
              wQ: Be,
              times: Ee
            } = Me;
            return fe(ee.craft(Pe, Be, Ee))
          },
          salvageItem(Me) {
            let {
              slot: Pe,
              name: Be,
              amount: Ee
            } = Me;
            return fe(ee.salvage(Pe, Be, Ee))
          },
          enchantItem(Me) {
            let {
              slot: Pe,
              level: Be,
              tablePos: fe
            } = Me;
            ee.enchant(Pe, Be, fe)
          }
        },
        queries: {
          enchantingOffer(Pe) {
            let {
              slot: Be,
              blockName: fe
            } = Pe;
            return function(ee, Me, Pe, Be) {
              const fe = ee.slot(Pe);
              if (!fe || !Me.getClientOption("canCraft") || !(0, mB.v)(Be) || (0, mB.r)(fe.attributes)) return oB;
              const Ee = (0, uB.enchantmentPerksOf)(Me.getItemId(fe.name));
              if (0 === Ee.length) return oB;
              const Ne = [];
              for (let Qe = 0; Qe < RB.e; Qe++) {
                const {
                  commonProb: ee,
                  uncommonProb: Me,
                  rareProb: Pe,
                  epicProb: fe,
                  legendaryProb: Ee,
                  level: Fe
                } = (0, mB.h)(Be, Qe);
                Ne.push({
                  level: Fe,
                  odds: [ee, Me, Pe, fe, Ee].map((ee => 100 * ee))
                })
              }
              return {
                perks: [...Ee],
                options: Ne
              }
            }(ee, Me, Be, fe)
          }
        }
      }
    }
    const oB = Object.freeze({
      perks: [],
      options: []
    });

    function wB() {
      return null
    }

    function JB(ee, Me, Pe, Be) {
      const fe = [];
      for (let Ee = 0; Ee < Pe; Ee++) {
        const Pe = ee.getUint16(Me + 2 * Ee, !0);
        0 !== Pe && fe.push(Be.nameOfId(Pe))
      }
      return fe
    }
    class XB {
      constructor(ee) {
        this.api = ee, this.positions = new Map, this.targeted = {
          Xee: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          mO: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ee) {
        let Me = this.positions.get(ee);
        return Me || (this.api.checkValid(ee) || this.api.isLocal(ee) ? (Me = [NaN, NaN, NaN], this.api.readPosition(ee, Me), this.positions.set(ee, Me), Me) : null)
      }
      yPe() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Me, Pe] of this.positions) this.api.readPosition(Me, Pe) || this.api.checkValid(Me) || this.api.isLocal(Me) || this.positions.delete(Me);
        const ee = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (de.y.playerFlags(ee, 0) & de.Gd.Breaking) && de.y.breakingProgress(ee, 0) >= 0, this.isBreaking)
          for (let Me = 0; Me < 3; Me++) this.breaking[Me] = de.y.breakingPos(ee, 0, Me)
      }
      refreshTarget() {
        const ee = this.api.apiView,
          Me = de.y.targetBlockId(ee, 0);
        if (this.hasTarget = Me !== de.Vc, this.hasTarget) {
          const Pe = this.targeted;
          Pe.Xee = Me;
          for (let Me = 0; Me < 3; Me++) Pe.position[Me] = de.y.targetBlock(ee, 0, Me), Pe.normal[Me] = de.y.targetNormal(ee, 0, Me), Pe.mO[Me] = de.y.targetAdjacent(ee, 0, Me)
        }
      }
      despawned(ee) {
        const Me = this.positions.get(ee);
        Me && !this.api.isLocal(ee) && (Me.fill(NaN), this.positions.delete(ee))
      }
    }
    var lB = Pe(43618),
      GB = Pe(43609),
      VB = Pe(38830),
      yB = Pe(38921);
    const LB = 1,
      CB = 2;
    class WB {
      constructor() {
        this.game = new yB.i, this.client = new yB.i, this.Gg = 0, this.movesFly = null
      }
      setGame(ee) {
        if (null === ee || "object" !== typeof ee) return !1;
        const {
          key: Me,
          value: Pe
        } = ee;
        return "string" === typeof Me && (this.game.setBooleanType(Me, Boolean(Pe)), !0)
      }
      setClient(ee, Me) {
        this.client.setBooleanType(ee, Me)
      }
      clearGame() {
        this.game = new yB.i, this.movesFly = null
      }
      setMovesFly(ee) {
        this.movesFly = ee
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? LB : 0) | (this.client._getTotalBooleanVal() ? CB : 0)
      }
      write(ee) {
        const Me = this.perms(),
          {
            movesFly: Pe
          } = this;
        if (Me === this.Gg && null === Pe) return !0;
        let Be = de.Vb.Keep;
        return null !== Pe && (Be = Pe ? de.Vb.On : de.Vb.Off), !(!ee || !(0, de.xe)(ee, 0, Be, Me, Pe ? 1 : 0)) && (this.Gg = Me, this.movesFly = null, !0)
      }
    }
    var YB = Pe(43742);
    class TB {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ee, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Qe.d,
          get y() {
            return Me()
          }
        }
      }
      get hasView() {
        const ee = this.api.apiView,
          Me = de.y.viewProj;
        return 0 !== Me(ee, 0, 3) || 0 !== Me(ee, 0, 7) || 0 !== Me(ee, 0, 11) || 0 !== Me(ee, 0, 15)
      }
      get cameraPosition() {
        const ee = this.api.apiView,
          {
            eye: Me
          } = this;
        for (let Pe = 0; Pe < 3; Pe++) Me[Pe] = de.y.eye(ee, 0, Pe);
        return Me
      }
      get cameraDirection() {
        const ee = this.api.apiView,
          Me = de.y.viewProj,
          Pe = Me(ee, 0, 3),
          Be = Me(ee, 0, 7),
          fe = Me(ee, 0, 11),
          Ee = Math.hypot(Pe, Be, fe),
          {
            forward: Ne
          } = this;
        return Ee > 0 && (Ne[0] = Pe / Ee, Ne[1] = Be / Ee, Ne[2] = fe / Ee), Ne
      }
      get cameraHeading() {
        return de.y.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return de.y.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return de.y.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return de.y.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ee) {
        return this.screenPos(ee, !0)
      }
      screenPos(ee, Me) {
        this.clip(ee, Me);
        const {
          clipX: Pe,
          clipY: Be,
          clipW: fe
        } = this;
        if (fe > 0) {
          const ee = Pe / fe * 50,
            Me = -Be / fe * 50;
          return Math.abs(ee) <= this.screenBandPct.x && Math.abs(Me) <= this.screenBandPct.y ? {
            x: 50 + ee,
            y: 50 + Me
          } : this.clampToBand(ee, Me)
        }
        const Ee = this.cameraPosition,
          Ne = Math.hypot(ee[0] - Ee[0], ee[1] - Ee[1], ee[2] - Ee[2]),
          Qe = this.api.apiView,
          Fe = de.y.viewProj,
          ge = Ne > 0 ? Pe / Ne : 0,
          Ue = Ne > 0 ? -Be / Ne : 0,
          Ke = Math.hypot(Fe(Qe, 0, 1), Fe(Qe, 0, 5), Fe(Qe, 0, 9)),
          ke = ge / Math.hypot(Fe(Qe, 0, 0), Fe(Qe, 0, 4), Fe(Qe, 0, 8)),
          ie = Ue / Ke,
          me = !(Math.abs(ke) >= .001 || Math.abs(ie) >= .001);
        return this.clampToBand(ge, me ? -(Ke || 1) : Ue)
      }
      projectDirectionToScreenPos(ee) {
        if (!this.hasView) return;
        const Me = this.cameraPosition,
          Pe = this.along;
        for (let Be = 0; Be < 3; Be++) Pe[Be] = Me[Be] + 10 * ee[Be];
        return this.screenPos(Pe, !1)
      }
      projectWorldPosToViewport(ee) {
        this.clip(ee, !0);
        const {
          clipX: Me,
          clipY: Pe,
          clipW: Be
        } = this;
        return Be > 0 ? {
          x: 50 + Me / Be * 50,
          y: 50 - Pe / Be * 50
        } : null
      }
      clip(ee, Me) {
        Me && (0, YB.e)();
        const Pe = this.api.apiView,
          Be = ee[0] - de.y.origin(Pe, 0, 0),
          fe = ee[1] - de.y.origin(Pe, 0, 1),
          Ee = ee[2] - de.y.origin(Pe, 0, 2),
          Ne = de.y.viewProj;
        this.clipX = Ne(Pe, 0, 0) * Be + Ne(Pe, 0, 4) * fe + Ne(Pe, 0, 8) * Ee + Ne(Pe, 0, 12), this.clipY = Ne(Pe, 0, 1) * Be + Ne(Pe, 0, 5) * fe + Ne(Pe, 0, 9) * Ee + Ne(Pe, 0, 13), this.clipW = Ne(Pe, 0, 3) * Be + Ne(Pe, 0, 7) * fe + Ne(Pe, 0, 11) * Ee + Ne(Pe, 0, 15)
      }
      clampToBand(ee, Me) {
        return (0, Qe.f)(ee, Me, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var xB = Pe(5959);
    const HB = new TextEncoder,
      qB = new Uint8Array(de.M * de.L);
    class zB {
      constructor() {
        this.buttons = [], this.Gg = !0
      }
      set(ee) {
        this.buttons = ee, this.Gg = !1
      }
      attached() {
        this.Gg = 0 === this.buttons.length
      }
      write(ee) {
        if (this.Gg) return;
        const Me = new Uint8Array(de.M),
          Pe = new Uint8Array(de.M);
        let Be = 0,
          fe = 0;
        for (const {
            id: Ee,
            keycode: Ne
          }
          of this.buttons) {
          if (Be === de.M) break;
          const {
            read: ee,
            written: Qe
          } = HB.encodeInto(Ee, qB.subarray(fe, fe + de.L));
          if (ee < Ee.length) continue;
          const Fe = xB.n[Ne];
          Me[Be] = "number" === typeof Fe ? Fe : 0, Pe[Be] = Qe, Be++, fe += Qe
        }
        this.Gg = (0, de.ke)(ee, 0, Be, Me, Pe, qB.subarray(0, fe))
      }
    }

    function pB(ee, Me, Pe) {
      const Be = HB.encode(Me);
      return Be.length <= de.L && function(ee, Me, Pe, Be) {
        return (0, QP.d)(), (0, de.Af)(ee, Me, Pe, Be)
      }(ee, 0, Pe ? 1 : 0, Be)
    }
    var cB = Pe(41814);
    const jB = new TextDecoder,
      sB = new TextEncoder,
      hB = new Uint8Array(0),
      tB = [0, 0, 0],
      ef = {
        off: de.Hd.Off,
        key: de.Hd.Key,
        touch: de.Hd.Touch
      };
    class Mf {
      constructor(ee) {
        var Me;
        this.options = ee, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new zB, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = ne.o.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new WB, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.BK = ee => {
          if ((0, ie.k)(ee)) throw ee;
          this.onError(ee)
        }, this.api = ee.api, this.tables = ee.tables, this.onError = null !== (Me = ee.onError) && void 0 !== Me ? Me : ee => {
          console.error("Error in client game callback", ee)
        }, this.renderFrame = new TB(this.api, ee.screenBandY), this.live = new XB(this.api), this.chunks = new UM(this.api.memory, (() => this.api.apiView)), this.items = new lP({
          api: this.api,
          tables: ee.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ee.beforeOp
        });
        const Pe = () => this.stopped() ? null : this.cmd,
          Be = () => this.sessionLive;
        this.entityInfoWatch = new QB({
          cmd: Pe,
          onError: this.onError
        }), this.entityInfo = new FB({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Be
        }), this.particles = new sP({
          cmd: Pe,
          isSessionLive: Be,
          onError: this.onError
        }), this.clientApi = new bP({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ee.tables,
          cmd: Pe,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Be,
          beforeWrite: () => {
            var Me;
            if (this.stopped()) return !1;
            const Pe = this.generation;
            return !1 !== (null === (Me = ee.beforeWrite) || void 0 === Me ? void 0 : Me.call(ee)) && Pe === this.generation
          },
          playerDbId: () => {
            const ee = this.session;
            if (null === ee) throw new Error("No game session has started, so the local player has no DB id");
            return ee.playerDbId
          },
          playSound: ee.playSound,
          preloadSounds: ee.preloadSounds,
          hasPackModel: ee.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new pe({
          api: this.api,
          reportError: Me => {
            var Pe;
            this.BK(Me), null === (Pe = ee.reportCameraFault) || void 0 === Pe || Pe.call(ee, Me)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ee.cameraScreen,
          showFacing: ee.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= aB(this.items, this.tables, (() => this.localPlayerAlive()), this.BK), this.itemSources
      }
      get isSessionLive() {
        return this.sessionLive
      }
      get isCoreRunning() {
        return this.sessionLive && !this.stopped()
      }
      localPlayerAlive() {
        return !this.sessionLive || this.stopped() || !1 !== this.api.isAlive(this.boundId)
      }
      localDeaths() {
        return this.isCoreRunning ? this.api.localDeaths() : null
      }
      clickCodeBlock(ee) {
        const Me = this.sessionLive ? this.sendCmd() : null;
        return null !== Me && (Pe = Me, Be = 0, fe = ee[0], Ee = ee[1], Ne = ee[2], (0, QP.d)(), (0, de.qe)(Pe, Be, fe, Ee, Ne));
        var Pe, Be, fe, Ee, Ne
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ee) {
        const Me = this.liveCmd();
        return null === Me ? (this.pendingZoom = ee, !1) : (this.pendingZoom = null, (0, de.pg)(Me, 0, ee, 1))
      }
      Wy(ee) {
        const Me = this.stopped() ? null : this.cmd;
        return null !== Me && (0, de.jg)(Me, 0, ee ? 1 : 0)
      }
      respawn() {
        const ee = this.sessionLive ? this.sendCmd() : null;
        return null !== ee && (Me = ee, Pe = 0, (0, QP.d)(), (0, de.Nf)(Me, Pe));
        var Me, Pe
      }
      bindCustomButtonKeys(ee) {
        this.customButtons.set(ee)
      }
      pressCustomButton(ee, Me) {
        const Pe = this.sessionLive ? this.sendCmd() : null;
        return null !== Pe && pB(Pe, ee, Me)
      }
      padMove(ee, Me, Pe, Be, fe, Ee) {
        const Ne = this.liveCmd();
        return null !== Ne && (0, de.cf)(Ne, 0, ee, Me, Pe, Be, fe, Ee)
      }
      thirdPersonFor(ee) {
        const Me = this.liveCmd();
        return null !== Me && (0, de.tg)(Me, 0, null !== ee && void 0 !== ee ? ee : 1 / 0)
      }
      send(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Be && FP(Be, Pe ? ke.fd : 0, ee, (0, Ce.d)(Me))
      }
      socketAttached(ee) {
        this.openSocket = ee, this.socketLeftSinceAttach = !1
      }
      socketDetached(ee) {
        this.openSocket === ee && (this.openSocket = 0)
      }
      socketLeft() {
        this.openSocket = 0, this.socketLeftSinceAttach = !0
      }
      sendCmd() {
        return this.socketLeftSinceAttach || this.stopped() ? null : this.cmd
      }
      liveCmd() {
        return this.isCoreRunning ? this.cmd : null
      }
      attach(ee) {
        const Me = () => ee.isStopped;
        this.stopped = Me, this.cmd = ee.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Pe = this.api.apiView;
        this.overflowGen = de.y.eventOverflowGen(Pe, 0), this.resyncOwed = 0 !== de.y.eventOverflowMask(Pe, 0), ee.setGameHost(this), ee.setEventWalker((ee => {
          this.api.walk(ee, this, Me)
        }))
      }
      watchPromptPick(ee) {
        this.promptWatch = ee, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Pf(de.y.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? de.tc.None : de.y.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : de.y.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ee || ee >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ee, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ee) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ee)
      }
      netEvent(ee) {
        "connection" === ee.type ? ee.phase === ke.x.Activated && ee.conn !== this.activeConn && ee.conn > this.closedThrough ? (this.endSession(), this.activeConn = ee.conn, this.endGameGrants(), this.dropGameCamera()) : ee.phase !== ke.x.Left && ee.phase !== ke.x.Closed || ee.conn !== this.activeConn ? ee.phase === ke.x.Resumed && 0 !== this.activeConn && ee.conn > this.closedThrough && (this.activeConn = ee.conn) : this.closeGame() : ee.conn === this.activeConn && 0 !== ee.conn && (ee.lN === GB.v ? this.gunHit(ee.payload) : ee.lN === gB.kc.EditItemCraftingRecipes || ee.lN === GB.Q ? this.items.touch() : (this.serverOptions(ee), this.gameMessage(ee)));
        const Me = this.options.onNetEvent;
        Me && this.guard((() => {
          Me(ee)
        }))
      }
      serverOptions(ee) {
        const Me = this.options.serverOptions,
          Pe = Me ? this.decoded(UB, ee) : null;
        if (Me && Pe) {
          this.guard((() => {
            Me.applyNewClientOptions(Pe)
          }));
          const ee = Pe.holdThirdPerson;
          void 0 !== ee && (this.thirdPersonWanted = ee, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ee) {
        let Me = null;
        try {
          Me = function(ee) {
            if ("message" !== ee.type || ee.lN !== gB.kc.GameCodeMessage || ee.payloadKind !== ke.dc.Msgpack) return null;
            const Me = (0, Ce.c)(ee.payload);
            if (null === Me || "object" !== typeof Me || "string" !== typeof Me.messageType) throw new Error("GameCodeMessage without a messageType");
            return Me
          }(ee)
        } catch (Pe) {
          this.sessionLive && this.onError(Pe)
        }
        if (Me) {
          const {
            messageType: ee,
            data: Pe
          } = Me;
          if ((0, we.e)(ee)) return void this.guard((() => {
            (0, we.c)(ee, Pe)
          }));
          "freeCamPerms" === ee && this.freeCam.setGame(Pe) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Me => {
            Me.onReceivedMessageFromServer(ee, Pe)
          }))
        }
      }
      decoded(ee, Me) {
        try {
          return ee(Me)
        } catch (Pe) {
          return this.onError(Pe), null
        }
      }
      setClientFreeCameraGrant(ee, Me) {
        this.freeCam.setClient(ee, Me), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ee) {
        this.freeCam.setMovesFly(ee), this.writeFreeCam()
      }
      setBlockHighlight(ee) {
        this.highlight = ee, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ee = this.thirdPersonWanted;
        ee !== this.thirdPersonHeld && this.thirdPersonFor(ee ? void 0 : 0) && (this.thirdPersonHeld = ee)
      }
      writeOwedHighlight() {
        const ee = this.liveCmd();
        if (null === ee || !this.highlightOwed) return;
        const Me = this.highlight;
        this.highlightOwed = null === Me ? !(0, de.Me)(ee, 0, tB, tB, 0) : !(0, de.Me)(ee, 0, Me.pos, Me.normal, 1)
      }
      localPlayerBound(ee) {
        var Me, Pe;
        if (0 === this.activeConn || this.sessionLive && ee === this.boundId) return;
        const Be = this.sessionLive;
        let fe, Ee, Ne, Qe;
        this.endSession(), Be && this.restartGameCamera();
        try {
          var Fe;
          this.session = null;
          const ee = this.options.sessionInfo(this.activeConn);
          if (this.session = ee, !ee) return;
          fe = ee.gameNameWithVariation, Ee = null !== (Fe = (0, Ae.Mb)(fe)) && void 0 !== Fe ? Fe : void 0, Ne = (0, ae.s)(ee.lobbyName), Qe = (0, ae.C)(ee.lobbyName)
        } catch (ue) {
          return void this.onError(ue)
        }
        const ge = {
          localPlayerId: String(ee)
        };
        let Ue = {},
          Ke = [];
        try {
          var ke, ie;
          Ue = null !== (ke = null === (ie = this.options.gameFactory((0, Ae.Sb)(fe))) || void 0 === ie ? void 0 : ie(Qe, Ne, Ee, ge)) && void 0 !== ke ? ke : {}
        } catch (ue) {
          this.BK(ue)
        }
        try {
          var de, me;
          Ke = (0, oe.e)(null === (de = (me = this.options).defaultPlugins) || void 0 === de ? void 0 : de.call(me, Qe, Ne, Ee, ge), Ue.plugins)
        } catch (ue) {
          this.BK(ue)
        }
        const Oe = [Ue, ...Ke];
        this.owners = Oe, this.tickers = Oe.filter((ee => void 0 !== ee.IK)), this.renderers = Oe.filter((ee => void 0 !== ee.onAfterRender)), this.receivers = Oe.filter((ee => void 0 !== ee.onReceivedMessageFromServer)), this.writeAltVeto(Oe), this.writeHooks(Oe), this.writePublicLobby(Qe), this.writeLocalDbId(null !== (Me = null === (Pe = this.session) || void 0 === Pe ? void 0 : Pe.playerDbId) && void 0 !== Me ? Me : null), this.boundId = ee, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Oe, (ee => {
          var Me;
          null === (Me = ee.onCreate) || void 0 === Me || Me.call(ee, this.clientApi)
        }));
        const Re = this.generation;
        setTimeout((() => {
          Re === this.generation && !0 === this.tables.getClientOption("creative") && AB(this.tables)
        }), 0)
      }
      chunkSlot(ee, Me, Pe, Be, fe, Ee) {
        this.chunks.apply(ee, Me, Pe, Be, fe, Ee)
      }
      entityAdded(ee) {
        var Me;
        this.entityInfo.stale(ee), null === (Me = this.options.replayEntities) || void 0 === Me || Me.entityAdded(ee)
      }
      entityInfoChanged(ee) {
        var Me;
        this.entityInfo.stale(ee), null === (Me = this.options.replayEntities) || void 0 === Me || Me.entityInfoChanged(ee)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ee = performance.now();
          this.round(this.tickers, Bf), (0, ZB.b)(performance.now() - ee)
        }
      }
      afterWalk(ee) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Me = this.options.replayEntities;
        Me && this.guard((() => {
          this.entityInfoWatch.want(NB, Me.wantsWatch), Me.flush(this.entityInfoWatch.on)
        }));
        const Pe = this.api.apiView,
          Be = de.y.frameMs(Pe, 0);
        VB.q.frame(Be, de.y.heading(Pe, 0), de.y.pitch(Pe, 0), VB.k[ee]);
        const fe = (0, ZB.h)(ee, Be);
        if (null !== fe) {
          const ee = this.renderFrame;
          this.guard((() => {
            (0, kB.e)().turnDamageIndicators(ee.cameraHeading), (0, kB.e)().turnSoundCues(ee.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(fe)
          })), this.round(this.renderers, (Me => {
            Me.onAfterRender(fe, ee)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== fe)
        } catch (Ne) {
          this.BK(Ne)
        }
        this.showZoom(), this.items.flush(this.BK), this.writePromptWatch(), this.writeCustomButtons();
        const Ee = this.ticks;
        this.ticks = 0, (0, ZB.f)(Ee, ee, fe, this.BK)
      }
      entityRemoved(ee) {
        this.live.despawned(ee), this.entityInfo.removed(ee)
      }
      ackEventOverflow() {
        const ee = this.api.apiView,
          Me = de.y.eventOverflowGen(ee, 0),
          Pe = Me - this.overflowGen >>> 0;
        if (0 === Pe && !this.resyncOwed) return;
        this.overflowGen = Me;
        const Be = de.y.eventOverflowMask(ee, 0),
          fe = this.cmd;
        0 === Be || null === fe || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, de.ve)(fe, 0, Be);
        const Ee = this.options.onEventOverflow;
        0 !== Pe && Ee && this.guard((() => {
          Ee(Be, Pe)
        }))
      }
      gameCall(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        if (ee === de.gc.Director) try {
          return this.scriptedCamera.call(Me, Pe, Be, fe, Ee, Ne)
        } catch (ge) {
          return this.BK(ge), de.ob.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ee === de.gc.AltVeto ? de.n.Allow : 0;
        try {
          return this.callGames(ee, Me, Pe, Be, fe, Ee, Ne, Qe)
        } catch (ge) {
          throw (0, ie.k)(ge) && (this.fault = ge), ge
        }
      }
      takeFault() {
        const ee = this.fault;
        return this.fault = void 0, ee
      }
      callGames(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Fe
        } = this.options, ge = String(this.boundId);
        switch (ee) {
          case de.gc.AltVeto:
          case de.gc.AltAction: {
            const Qe = 0 !== Ne,
              [Ue, Ke, ke] = Qe ? [Me, Pe, Be] : [void 0, void 0, void 0],
              ie = Qe ? Fe.nameOfId(fe) : "Air",
              me = Pf(Ee);
            if (ee === de.gc.AltAction) return this.first((ee => {
              var Me;
              return null === (Me = ee.onPlayerAltAction) || void 0 === Me ? void 0 : Me.call(ee, ge, Ue, Ke, ke, ie, me)
            })), 0;
            const Oe = this.first((ee => {
              var Me;
              return null === (Me = ee.onPlayerAttemptAltAction) || void 0 === Me ? void 0 : Me.call(ee, ge, Ue, Ke, ke, ie, me)
            }));
            return "preventAction" === Oe ? de.n.Prevent : "preventPlacement" === Oe ? de.n.PreventPlacement : de.n.Allow
          }
          case de.gc.Click: {
            const ee = Qe,
              Ue = 0 !== (ee & de.T.Alt),
              Ke = 0 !== (ee & de.T.HasPos),
              ke = Ke ? Fe.nameOfId(fe) : "Air",
              [ie, me, Oe] = Ke ? [Me, Pe, Be] : [null, null, null],
              Re = Pf(Ee),
              ue = 0 !== (ee & de.T.Up),
              Ze = Pf(Ne);
            if (0 === (ee & de.T.AttackOnly) && this.first((ee => {
                var Me, Pe;
                return ue ? null === (Me = ee.onPlayerClickUp) || void 0 === Me ? void 0 : Me.call(ee, ge, Ue, ie, me, Oe, ke, Re) : null === (Pe = ee.onPlayerClick) || void 0 === Pe ? void 0 : Pe.call(ee, ge, Ue, ie, me, Oe, ke, Re)
              })), !ue && !Ue && null !== Ze) {
              const ee = this.clientApi.getPositionView(Ze),
                Me = ee ? [ee[0], ee[1], ee[2]] : [0, 0, 0];
              this.first((ee => {
                var Pe;
                return null === (Pe = ee.onPlayerAttackEntity) || void 0 === Pe ? void 0 : Pe.call(ee, ge, Ze, Me)
              }))
            }
            return 0
          }
          case de.gc.ChangeBlock: {
            const ee = Fe.nameOfId(fe),
              Ne = Fe.nameOfId(Ee);
            return this.first((fe => {
              var Ee;
              return null === (Ee = fe.onPlayerChangeBlock) || void 0 === Ee ? void 0 : Ee.call(fe, ge, Me, Pe, Be, ee, Ne)
            })), 0
          }
          case de.gc.DropItem: {
            const ee = Fe.nameOfId(Me);
            return this.first((Me => {
              var fe;
              return null === (fe = Me.onPlayerDropItem) || void 0 === fe ? void 0 : fe.call(Me, ge, ee, Pe, Be)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ee}`)), 0
        }
      }
      changeBlockFail(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = fe === de.Pc ? null : jB.decode(this.api.eventBytes(Ee, Math.min(fe, Ne)));
        this.failures.push({
          JP: [ee, Me, Pe],
          XP: Be,
          lP: Qe
        })
      }
      changeBlockFailEnd() {
        const ee = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Me => {
          var Pe;
          null === (Pe = Me.onChangeBlockFail) || void 0 === Pe || Pe.call(Me, ee)
        })), this.cU("blockChangeRefused", null), this.cU("EditBoard", {
          pos: null
        }), this.cU("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ee, Me, Pe, Be, fe, Ee) {
        ee === de.yc.ChestOpened ? this.items.chestOpened(Pe, Be, fe) : ee !== de.yc.Synced && ee !== de.yc.ChestClosed && ee !== de.yc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ee, Me, Pe, Be) {
            switch (ee) {
              case de.yc.Synced:
                Ne.i.cU("syncedInvenFromServer");
                break;
              case de.yc.ChestOpened:
              case de.yc.ChestClosed:
                Ne.i.cU("chestToggleFromServer", ee === de.yc.ChestOpened, !0);
                break;
              case de.yc.ChestRefreshed:
                Ne.i.cU("chestRefreshedFromServer");
                break;
              case de.yc.EnchantingTable:
                Ne.i.cU("enchantingTable", {
                  bQ: Be,
                  position: Pe
                });
                break;
              case de.yc.HotbarRequest:
                Ne.i.cU("setSelectedInventorySlotI", Me, !0);
                break;
              case de.yc.Scrolled:
                Ne.i.cU("ScrollInventorySlot", Me);
                break;
              case de.yc.NumberKey:
                Ne.i.cU("numkeyPressed", Me + 1);
                break;
              case de.yc.DropRequested:
                Ne.i.cU("DropInvenItem", 0 !== Me);
                break;
              default:
                throw new ie.d(`InventoryEvent of no kind: what ${ee}`)
            }
          }(ee, Me, [Pe, Be, fe], Ee)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ee, Me, Pe, Be) {
        this.cU("shotPlayer", {
          playerId: String(ee),
          damage: Me,
          wasCrit: 0 !== Be,
          distance: Pe
        })
      }
      localHurt(ee, Me) {
        this.cU("closeShopOnDamaged", null), this.guard((() => {
          Ne.i.cU("damagedByOtherPlayer", {
            gM: null,
            direction: Number.isNaN(Me) ? null : Me,
            wf: ee
          })
        }))
      }
      attackHit(ee, Me, Pe, Be, fe) {
        this.guard((() => {
          Ne.i.cU("yourAttackHit", {
            fM: Be,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ee, Me, Pe]),
            hitSelf: fe
          })
        }))
      }
      physicsType(ee) {
        this.localPhysicsType = ee, this.cU("PlayerPhysicsTypeUpdate", ee)
      }
      vehicleEffect(ee, Me, Pe, Be, fe) {
        this.guard((() => {
          ee === ke.td.UPDATE ? (0, Xe.i)(Me, {
            icon: Pe,
            level: Be,
            displayName: null,
            durationMs: fe
          }) : Je.c.remove(Me)
        }))
      }
      zoomChanged(ee) {
        this.zoom = ee, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.cU("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.cU("showBottomMessage", cB.b)
      }
      showZoom() {
        const ee = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ee && this.zoomHeld || (this.zoomUnshown = !1, this.cU("cameraZoomSet", this.zoom)), this.zoomHeld = ee
      }
      gunHit(ee) {
        this.guard((() => {
          const {
            gM: Me,
            UM: Pe
          } = (0, lB.b)(GB.v, ee);
          Ne.i.cU("damagedByOtherPlayer", {
            gM: Me,
            direction: Pe
          })
        }))
      }
      uiEvent(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        this.guard((() => {
          iB(ee, Me, [Pe, Be, fe], Ee, this.items, this.options.tables, (() => jB.decode(this.api.eventBytes(Ne, Qe))))
        }))
      }
      writeAltVeto(ee) {
        const Me = this.cmd;
        if (!Me) return;
        let Pe;
        try {
          Pe = function(ee, Me) {
            const Pe = new Set;
            let Be = !1;
            for (const fe of ee)
              if (fe.onPlayerAttemptAltAction) {
                if (Be = !0, !fe.altVetoBlocks) return {
                  mode: de.de.All,
                  roots: []
                };
                for (const ee of fe.altVetoBlocks) Pe.add(Me.getMetaInfo(ee).rootId)
              } return Be ? Pe.size > de.Gc ? {
              mode: de.de.All,
              roots: []
            } : {
              mode: de.de.Filter,
              roots: [...Pe]
            } : {
              mode: de.de.Off,
              roots: []
            }
          }(ee, this.options.tables)
        } catch (fe) {
          this.onError(fe), Pe = {
            mode: de.de.All,
            roots: []
          }
        }
        if (Pe.mode === de.de.Off && !this.vetoSet) return;
        const Be = new Uint8Array(new Uint32Array(Pe.roots).buffer);
        (0, de.Sf)(Me, 0, Pe.mode, Pe.roots.length, Be) ? this.vetoSet = Pe.mode !== de.de.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ee) {
        const Me = this.cmd;
        if (!Me) return;
        const Pe = function(ee) {
          let Me = 0;
          for (const Pe of ee) Pe.onPlayerAltAction && (Me |= 1 << de.gc.AltAction), (Pe.onPlayerClick || Pe.onPlayerClickUp || Pe.onPlayerAttackEntity) && (Me |= 1 << de.gc.Click), Pe.onPlayerChangeBlock && (Me |= 1 << de.gc.ChangeBlock), Pe.onPlayerDropItem && (Me |= 1 << de.gc.DropItem);
          return Me
        }(ee);
        (0 !== Pe || this.hooksSet) && ((0, de.$f)(Me, 0, Pe) ? this.hooksSet = 0 !== Pe : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ee = this.cmd;
        ee && !this.stopped() && this.customButtons.write(ee)
      }
      writePromptWatch() {
        const ee = this.cmd,
          Me = this.promptWatch;
        Me !== this.promptWatchSent && ee && !this.stopped() && (0, de.zg)(ee, 0, ef[Me]) && (this.promptWatchSent = Me)
      }
      writePublicLobby(ee) {
        const Me = this.cmd;
        Me && ee !== this.writtenPublicLobby && ((0, de.lg)(Me, 0, ee ? 1 : 0) ? this.writtenPublicLobby = ee : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ee) {
        const Me = this.cmd;
        Me && ((0, de.cg)(Me, 0, null === ee ? 0 : 1, null === ee ? hB : sB.encode(ee)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ee) {
        const Me = this.generation;
        for (const Be of this.owners) {
          if (Me !== this.generation) break;
          try {
            const Me = ee(Be);
            if (void 0 !== Me) return Me
          } catch (Pe) {
            this.BK(Pe)
          }
        }
      }
      cU(ee, Me) {
        this.guard((() => {
          Ne.i.cU(ee, Me)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ee) {
          this.BK(ee)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ee) {
          this.BK(ee)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = ne.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ee = this.owners;
        let Me;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Be) {
          Me = Be
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Be) {
          Me ??= Be
        }
        this.round(ee, ff, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Be) {
          Me ??= Be
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Be) {
          Me ??= Be
        }
        const Pe = this.options.onSessionEnd;
        if (Pe) try {
          Pe()
        } catch (Be) {
          this.onError(Be)
        }
        void 0 !== Me && this.BK(Me)
      }
      round(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = this.generation;
        for (const Ee of ee) {
          if (Be !== this.generation) break;
          try {
            Me(Ee)
          } catch (fe) {
            Pe ? this.onError(fe) : this.BK(fe)
          }
        }
      }
      guard(ee) {
        try {
          ee()
        } catch (Me) {
          this.BK(Me)
        }
      }
    }

    function Pf(ee) {
      return ee === de.Qc ? null : String(ee)
    }

    function Bf(ee) {
      ee.IK(ke.nd)
    }

    function ff(ee) {
      var Me;
      null === (Me = ee.onClose) || void 0 === Me || Me.call(ee)
    }

    function Ef(ee, Me) {
      ee.watch((() => {
        const Pe = function(ee) {
          const Me = [],
            Pe = Math.min(SB, ee.length);
          for (let fe = 0; fe < Pe; fe++) {
            var Be;
            const Pe = null === (Be = ee.slot(fe)) || void 0 === Be ? void 0 : Be.typeObj,
              Ee = Pe ? (0, uB.gunTypeOf)(Pe.id) : void 0;
            void 0 !== Ee && Me.push(DM[Ee])
          }
          return Me
        }(ee);
        Pe.length > 0 && (Me.preload(Pe.flatMap((ee => WM(ee)))), Me.preload(WM(bM)))
      }))
    }
    var Nf = Pe(38862),
      Qf = Pe(6016),
      Ff = Pe(38903),
      gf = Pe(38855),
      Uf = Pe(38894);

    function Kf(ee) {
      const Me = (0, Nf.countDecodesAs)(new Qf.Howl({
          src: [...(0, gf.y)(ee).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Pe = Me.load.bind(Me);
      return Me.load = () => (Me._preload = !0, (0, Uf.f)(ee), Pe()), Me
    }

    function kf(ee, Me, Pe) {
      const Be = ee.listener;
      if (Be.positionX) df(Be.positionX, Me, Pe, 0), df(Be.positionY, Me, Pe, 1), df(Be.positionZ, Me, Pe, 2), df(Be.forwardX, Me, Pe, 3), df(Be.forwardY, Me, Pe, 4), df(Be.forwardZ, Me, Pe, 5), df(Be.upX, Me, Pe, 6), df(Be.upY, Me, Pe, 7), df(Be.upZ, Me, Pe, 8);
      else {
        let ee = !1;
        for (let Be = 0; Be < 9; Be++) ee ||= Me[Be] !== Pe[Be];
        ee && (Be.setPosition(Me[0], Me[1], Me[2]), Be.setOrientation(Me[3], Me[4], Me[5], Me[6], Me[7], Me[8]), Pe.set(Me))
      }
    }

    function df(ee, Me, Pe, Be) {
      Me[Be] !== Pe[Be] && (ee.value = Me[Be], Pe[Be] = Me[Be])
    }
    class mf {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ee) {
        this.pose.set(ee);
        const Me = Qf.Howler.ctx;
        return !!Me && (Me !== this.watchedCtx && (this.watchedCtx = Me, this.written.fill(Number.NaN), Me.addEventListener("statechange", (() => {
          "running" === Me.state && kf(Me, this.pose, this.written)
        }))), "running" === Me.state && kf(Me, ee, this.written), !0)
      }
      muffle(ee) {
        (0, Ff.d)(ee)
      }
    }
    var Of = Pe(39104),
      Rf = Pe(41804);
    let uf = null,
      Zf = null;

    function Sf() {
      return null === uf && (uf = document.createElement("div"), uf.className = "WasmCameraLayer", uf.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(uf)), uf
    }

    function rf() {
      return Zf ??= new Rf.d(new Of.f(Sf)), Zf
    }

    function If() {
      var ee;
      null === (ee = Zf) || void 0 === ee || ee.clear(), Df(null)
    }

    function Df(ee) {
      Be.d.get("scriptedCameraFacing") !== ee && Be.d.set({
        scriptedCameraFacing: ee
      })
    }
    var bf = Pe(10812),
      vf = Pe(10752),
      nf = Pe(41829),
      Af = Pe(43847),
      af = Pe(4737);
    const of = Object.entries(de.dc).reduce(((ee, Me) => {
      let [Pe, Be] = Me;
      return ee[Be] = Pe, ee
    }), []);

    function wf(ee, Me) {
      var Pe;
      return 0 !== ((null !== (Pe = ee.itemFlags[Me]) && void 0 !== Pe ? Pe : 0) & de.zc.Stackable)
    }
    const Jf = /^(0|[1-9][0-9]*)$/,
      Xf = {
        displayName: (ee, Me) => (0, uB.displayNameOf)(Me),
        description: (ee, Me) => (0, uB.descriptionOf)(Me),
        type: (ee, Me) => (0, uB.itemTypeOf)(Me),
        clipSize: (ee, Me) => (0, uB.clipSizeOf)(Me),
        armourReduction: (ee, Me) => (0, uB.armourReductionOf)(Me),
        scopeType: (ee, Me) => (0, uB.scopeTypeOf)(Me),
        stackable: wf,
        harvestType: (ee, Me) => of [ee.blockHarvestTypes[Me]],
        harvestLevel: (ee, Me) => {
          const Pe = ee.blockHarvestLevels[Me];
          return Pe === de.Bc ? void 0 : Pe
        },
        harvests: (ee, Me) => {
          var Pe;
          const Be = null !== (Pe = ee.itemHarvests[Me]) && void 0 !== Pe ? Pe : 0;
          return 0 !== Be ? of [Be] : void 0 === (0, uB.harvestsNullLevelOf)(Me) ? void 0 : null
        },
        level: (ee, Me) => {
          var Pe, Be;
          const fe = null !== (Pe = ee.itemLevels[Me]) && void 0 !== Pe ? Pe : de.Bc;
          return fe !== de.Bc ? fe : null !== (Be = (0, uB.harvestsNullLevelOf)(Me)) && void 0 !== Be ? Be : void 0
        }
      };

    function lf(ee, Me, Pe) {
      return Vf(new Uint8Array(Math.floor(ee.length / Me)), ee, Me, Pe)
    }

    function Gf(ee, Me, Pe) {
      return Vf(new Uint16Array(Math.floor(ee.length / Me)), ee, Me, Pe)
    }

    function Vf(ee, Me, Pe, Be) {
      const fe = new DataView(Me.buffer, Me.byteOffset, Me.byteLength);
      for (let Ee = 0; Ee < ee.length; Ee++) ee[Ee] = Be(fe, Ee * Pe);
      return ee
    }
    class yf {
      constructor(ee, Me) {
        this.options = Me, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ee => {
          const Me = this.idOf(ee);
          if (void 0 === Me) throw new Error(`No item is named ${ee}, an item's root`);
          return Me
        };
        const Pe = Me => {
            const Pe = Me();
            return new Uint8Array(ee.memory().buffer, ee.scratch(), Pe).slice()
          },
          Be = (new TextDecoder).decode(Pe((() => ee.queries.itemNames()))).split("\n"),
          fe = Pe((() => ee.queries.blockProps())),
          Ee = Pe((() => ee.queries.itemProps()));
        this.props = {
          blockFlags: lf(fe, de.D.BYTES, de.D.flags),
          blockHarvestTypes: lf(fe, de.D.BYTES, de.D.harvestType),
          blockHarvestLevels: lf(fe, de.D.BYTES, de.D.harvestLevel),
          blockAttachedTops: Gf(fe, de.D.BYTES, de.D.attachedTop),
          itemFlags: lf(Ee, de.Ac.BYTES, de.Ac.flags),
          itemHarvests: lf(Ee, de.Ac.BYTES, de.Ac.harvests),
          itemLevels: lf(Ee, de.Ac.BYTES, de.Ac.level)
        }, (0, af.k)(Object.freeze(Be)), (0, Af.f)()
      }
      idOf(ee) {
        if ("number" === typeof ee) return void 0 === (0, af.h)(ee) ? void 0 : ee;
        const Me = (0, af.e)(ee);
        return void 0 === Me && Jf.test(ee) ? void 0 === (0, af.h)(+ee) ? void 0 : +ee : Me
      }
      getMetaInfo(ee) {
        if (!ee || ee === bf.e) return bf.h;
        const Me = this.idOf(ee);
        if (void 0 === Me) throw new Error(`Item ${ee} not found in registry`);
        return this.metaOf(Me)
      }
      blockRootId(ee) {
        return 0 !== ee && void 0 !== (0, af.h)(ee) ? this.metaOf(ee).rootId : ee
      }
      metaOf(ee) {
        return this.metas[ee] ??= (0, vf.l)((0, af.h)(ee), ee, this.rootIdOf, (0, uB.rootMetaDescOf)(ee))
      }
      getItemId(ee) {
        if (!ee || ee === bf.e) return 0;
        const Me = this.idOf(ee);
        if (void 0 === Me) throw new Error(`Invalid block name. You sent ${ee}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Me
      }
      getItemName(ee) {
        if (!ee || ee === bf.e) return bf.e;
        const Me = this.idOf(ee);
        if (void 0 === Me) throw new Error(`Item ${ee} not found in registry`);
        return (0, af.h)(Me)
      }
      blockNameToBlockId(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ee === bf.e) return 0;
        let Pe = this.idOf(ee);
        if (void 0 === Pe || !this.isBlockId(Pe)) {
          const Me = ee.indexOf("|"),
            Be = Me > 0 ? (0, af.e)(ee.slice(0, Me)) : void 0;
          Pe = void 0 !== Be && this.isBlockId(Be) && (0, uB.rootMetaDescOf)(Be) === ee ? Be : void 0
        }
        if (void 0 !== Pe) return Pe;
        if (!Me) throw new Error(`Invalid block name. You sent ${ee}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ee) {
        return ee > 0 && ee < this.props.blockFlags.length
      }
      nameOfId(ee) {
        return 0 !== ee && (0, af.h)(ee) || bf.e
      }
      itemType(ee) {
        const Me = ee ? this.idOf(ee) : void 0;
        if (!Me) return null;
        let Pe = this.types.get(Me);
        return void 0 === Pe && (Pe = Object.freeze({
          id: Me,
          name: (0, af.h)(Me),
          meta: this.getMetaInfo(Me),
          stackable: wf(this.props, Me),
          type: (0, uB.itemTypeNameOf)(Me),
          clipSize: (0, uB.clipSizeOf)(Me),
          scopeType: (0, uB.scopeTypeOf)(Me),
          showsAimingUi: (0, uB.showsAimingUi)(Me)
        }), this.types.set(Me, Pe)), Pe
      }
      getItemStat(ee, Me) {
        if (nf.d.has(Me)) {
          const Pe = "minChargeStateToUse" === Me ? this.getMetaInfo(ee).rootName : this.getItemName(ee),
            Be = this.options.get((0, nf.e)(Pe, Me));
          if (null !== Be && void 0 !== Be) return Be
        }
        return this.defaultStat(ee, Me, this.statOf(Me))
      }
      getDisplayName(ee) {
        return this.getItemStat(ee, "displayName")
      }
      getDefaultItemStat(ee, Me) {
        return this.defaultStat(ee, Me, this.statOf(Me))
      }
      statOf(ee) {
        const Me = Xf[ee];
        return void 0 === Me && function(ee, Me) {
          throw new Error(`ClientApi.${ee} is not available yet in the wasm client (${Me})`)
        }(`getItemStat("${ee}")`, `a table of the stat: the wasm client answers ${Object.keys(Xf).join(", ")}`), Me
      }
      defaultStat(ee, Me, Pe) {
        const Be = this.idOf(ee),
          fe = void 0 === Be ? void 0 : Pe(this.props, Be);
        return null !== fe && void 0 !== fe || "displayName" !== Me ? fe : this.getItemName(ee)
      }
      getClientOption(ee) {
        return this.options.get(ee)
      }
      getGunStats(ee) {
        return this.getClientOption(`${ee}GunStats`)
      }
      watchClientOption(ee, Me) {
        return this.options.subscribe(ee, Me)
      }
      isSolidBlockId(ee) {
        var Me;
        return 0 !== ((null !== (Me = this.props.blockFlags[ee]) && void 0 !== Me ? Me : 0) & de.C.Solid)
      }
      isStackableId(ee) {
        return wf(this.props, ee)
      }
      isFluidBlockId(ee) {
        var Me;
        return 0 !== ((null !== (Me = this.props.blockFlags[ee]) && void 0 !== Me ? Me : 0) & de.C.Fluid)
      }
      canPlaceOverBlockId(ee) {
        var Me;
        return 0 !== ((null !== (Me = this.props.blockFlags[ee]) && void 0 !== Me ? Me : 0) & de.C.PlaceOver)
      }
      attachedTopOf(ee) {
        var Me;
        return null !== (Me = this.props.blockAttachedTops[ee]) && void 0 !== Me ? Me : 0
      }
      isDroplessBlockId(ee) {
        return (0, uB.dropsNothing)(ee)
      }
    }

    function Lf(ee, Me) {
      const Pe = new Map;
      return (Be, fe) => {
        const Ee = Me.idOf(Be),
          Ne = void 0 === Ee ? null : (Be => {
            let fe = Pe.get(Be);
            if (void 0 === fe) {
              const Ee = ee.queries.salvageRecipe(Be),
                Ne = new DataView(ee.memory().buffer, ee.scratch(), Ee),
                Qe = [];
              for (let ee = 0; ee + de.Ud.BYTES <= Ee; ee += de.Ud.BYTES) Qe.push(Object.freeze({
                item: Me.nameOfId(de.Ud.item(Ne, ee)),
                amt: de.Ud.amount(Ne, ee)
              }));
              fe = 0 === Qe.length ? null : Object.freeze(Qe), Pe.set(Be, fe)
            }
            return fe
          })(Ee);
        if (null === Ne || void 0 === fe) return Ne;
        const Qe = fe <= 0 ? 1 : fe;
        return Ne.map((ee => {
          let {
            item: Me,
            amt: Pe
          } = ee;
          return {
            item: Me,
            amt: Pe * Qe
          }
        }))
      }
    }
    var Cf = Pe(38667),
      Wf = Pe(39416),
      Yf = Pe(36271),
      Tf = Pe(10410),
      xf = Pe(39017),
      Hf = Pe(43683),
      qf = Pe(53261);
    const zf = -1,
      pf = new Uint8Array(0),
      jf = new TextEncoder;

    function sf(ee) {
      if (null === ee) return null;
      const Me = jf.encode(ee);
      return Me.byteLength < ke.xc ? Me : Me.subarray(0, ke.xc - 1)
    }
    class hf {
      constructor(ee) {
        this.deps = ee, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = zf, this.keyframesSettled = !1, this.reloadFrom = zf
      }
      reloadKeyframes() {
        var ee, Me;
        this.keyframesVersion = zf, this.reloadFrom = null !== (ee = null === (Me = this.view()) || void 0 === Me ? void 0 : Me.version) && void 0 !== ee ? ee : zf
      }
      setPlayback(ee) {
        const Me = 1 === this.deps.core.EQe(ee);
        return Me && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = zf, this.reloadFrom = zf), Me
      }
      async open(ee, Me) {
        const Pe = await this.deps.replay.open(ee, Me);
        return "opening" === Pe && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Pe
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ee)), Me)
      }
      setSpeed(ee) {
        this.deps.replay.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.replay.setCameraMode(qf.d.indexOf(ee))
      }
      view() {
        var ee;
        const Me = de.y.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Me) return this.lastView = null, null;
        const Pe = new DataView(this.deps.buffer(), Me, de.Ld.BYTES),
          Be = de.Ld.version(Pe, 0),
          fe = this.lastView;
        if (null !== fe && fe.version === Be) return fe;
        const Ee = de.Ld.markIn(Pe, 0),
          Ne = {
            version: Be,
            state: de.Ld.state(Pe, 0),
            cameraMode: null !== (ee = qf.d[de.Ld.cameraMode(Pe, 0)]) && void 0 !== ee ? ee : "recording",
            IK: de.Ld.IK(Pe, 0),
            totalTicks: de.Ld.totalTicks(Pe, 0),
            speed: de.Ld.speed(Pe, 0),
            mark: Ee === de.Jd ? null : {
              inTick: Ee,
              outTick: de.Ld.markOut(Pe, 0)
            },
            editVersion: de.Ld.editVersion(Pe, 0)
          };
        return this.lastView = Ne, Ne
      }
      keyframes() {
        const ee = this.view();
        if (null === ee) return [];
        ee.version !== this.reloadFrom && (this.reloadFrom = zf);
        const Me = this.reloadFrom === zf && ee.state !== ke.ad.Cropping && ee.state !== ke.ad.None,
          Pe = Me ? ee.editVersion : ee.version;
        if (Pe === this.keyframesVersion && Me === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Be
        } = this.deps, fe = Be.TNe(), Ee = Be.BR(), Ne = [];
        if (0 !== Ee && fe > 0) {
          const ee = new DataView(this.deps.buffer(), Ee, fe * ke.mc);
          for (let Me = 0; Me < fe; Me++) {
            const Pe = Me * ke.mc,
              Be = Me => ee.getFloat64(Pe + Me, !0);
            Ne.push({
              IK: ee.getUint32(Pe + ke.wc, !0),
              position: [Be(ke.vc), Be(ke.vc + 8), Be(ke.vc + 16)],
              direction: [Be(ke.pc), Be(ke.pc + 8), Be(ke.pc + 16)],
              easing: [Be(ke.sc), Be(ke.sc + 8), Be(ke.sc + 16), Be(ke.sc + 24)]
            })
          }
        }
        return this.keyframesVersion = Pe, this.keyframesSettled = Me, this.lastKeyframes = Ne, Ne
      }
      addKeyframe() {
        const ee = this.deps.apiView(),
          Me = [de.y.eye(ee, 0, 0), de.y.eye(ee, 0, 1), de.y.eye(ee, 0, 2)];
        return this.deps.replay.addKeyframe(Me, function(ee, Me) {
          const Pe = Math.cos(Me);
          return [Pe * Math.sin(ee), -Math.sin(Me), Pe * Math.cos(ee)]
        }(de.y.heading(ee, 0), de.y.pitch(ee, 0)))
      }
      setKeyframe(ee) {
        return this.deps.replay.setKeyframe(ee.IK, Float64Array.from([...ee.position, ...ee.direction, ...ee.easing]))
      }
      moveKeyframe(ee, Me) {
        return this.deps.replay.moveKeyframe(ee, Me)
      }
      deleteKeyframes(ee, Me) {
        return this.deps.replay.deleteKeyframes(ee, Me)
      }
      setMark(ee) {
        var Me, Pe;
        return this.deps.replay.setMark(null !== (Me = null === ee || void 0 === ee ? void 0 : ee.inTick) && void 0 !== Me ? Me : -1, null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.outTick) && void 0 !== Pe ? Pe : -1)
      }
      crop(ee, Me) {
        const Pe = this.deps.replay.crop(ee, Me);
        return Pe && this.reloadKeyframes(), Pe
      }
      save(ee) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ee)
      }
      recorderControl(ee) {
        this.deps.recorder.control(ee)
      }
      recorderPrefs(ee, Me) {
        this.deps.recorder.prefs(ee, Me)
      }
      recorderOption(ee, Me) {
        const Pe = this.deps.cmd();
        return null !== Pe && (0, de.If)(Pe, 0, ee, null === Me ? pf : jf.encode(Me))
      }
      recordFlyingText(ee, Me, Pe, Be) {
        const fe = this.deps.cmd(),
          Ee = Math.max(0, Math.min(4294967295, Math.round(Be)));
        return null !== fe && (0, de.Ef)(fe, 0, Me, Pe, Ee, jf.encode(ee))
      }
      recordPlayerKilled(ee, Me, Pe, Be) {
        const fe = this.deps.cmd();
        return null !== fe && (0, de.Lf)(fe, 0, ee, Me, Math.max(0, Pe), jf.encode(Be))
      }
      recordKillfeed(ee, Me, Pe) {
        var Be, fe;
        const Ee = this.deps.cmd(),
          Ne = function(ee) {
            const Me = ee.reduce(((ee, Me) => {
                var Pe;
                return ee + gB.rb + (null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.byteLength) && void 0 !== Pe ? Pe : 0)
              }), 0),
              Pe = new Uint8Array(Me),
              Be = new DataView(Pe.buffer);
            let fe = 0;
            for (const Ne of ee) {
              var Ee;
              Be.setUint16(fe, null !== (Ee = null === Ne || void 0 === Ne ? void 0 : Ne.byteLength) && void 0 !== Ee ? Ee : ke.xc, !0), fe += gB.rb, null !== Ne && (Pe.set(Ne, fe), fe += Ne.byteLength)
            }
            return Pe
          }([sf(ee.name), sf(ee.colour), sf(Me.name), sf(Me.colour), sf(Pe)]);
        return null !== Ee && (0, de.Hf)(Ee, 0, null !== (Be = ee.id) && void 0 !== Be ? Be : de.Tc, null !== (fe = Me.id) && void 0 !== fe ? fe : de.Tc, Ne)
      }
      recorderSession(ee, Me) {
        this.deps.recorder.session({
          session: Me,
          lobbyType: ee.lobbyType,
          game: ee.gameNameWithVariation,
          lobby: ee.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.LNe()
      }
      filePartDone(ee, Me) {
        this.deps.recorder.filePartDone(ee, Me)
      }
      fileDone(ee) {
        this.deps.recorder.fileDone(ee)
      }
    }
    const tf = -2147483648;
    class eE {
      constructor(ee) {
        var Me;
        this.deps = ee, this.state = RB.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Me = ee.now) && void 0 !== Me ? Me : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ee, Me, Pe;
        return null === (ee = null === (Me = (Pe = this.deps).live) || void 0 === Me ? void 0 : Me.call(Pe)) || void 0 === ee || ee
      }
      activated(ee) {
        var Me, Pe;
        this.live && (this.viewerShown(!0 === (null === (Me = (Pe = this.deps).viewerOpen) || void 0 === Me ? void 0 : Me.call(Pe))), this.deps.client.recorderSession(ee, (0, qf.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ee, Me;
        this.live && (this.state.recording || !0 !== (null === (ee = (Me = this.deps).viewerOpen) || void 0 === ee ? void 0 : ee.call(Me))) ? (this.releaseOptions(), this.deps.client.recorderControl(ke.Jc.ToggleRecording)) : this.deps.notify(Tf.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(ke.Jc.SaveClip) : this.deps.notify(Tf.b.clippingNotOn)
      }
      viewerShown(ee) {
        this.live && this.deps.client.recorderControl(ee ? ke.Jc.ViewerOpened : ke.Jc.ViewerClosed)
      }
      setPrefs(ee, Me) {
        this.live && (ee && this.releaseOptions(), this.deps.client.recorderPrefs(ee, Me))
      }
      setAllOptions(ee) {
        var Me;
        this.live && (null === (Me = this.heldOptions) || void 0 === Me || Me.clear(), ee.forEach(((ee, Me) => {
          this.sendOption(Me, ee)
        })))
      }
      setOption(ee, Me) {
        this.live && (this.heldOptions ? this.heldOptions.set(ee, Me) : this.sendOption(ee, Me))
      }
      releaseOptions() {
        const ee = this.heldOptions;
        if (ee) {
          this.heldOptions = null;
          for (const [Me, Pe] of ee) this.sendOption(Me, Pe)
        }
      }
      sendOption(ee, Me) {
        var Pe;
        this.deps.client.recorderOption(ee, void 0 === Me || null === Me ? null : null !== (Pe = JSON.stringify(Me)) && void 0 !== Pe ? Pe : null)
      }
      recordFlyingText(ee, Me, Pe, Be) {
        this.live && this.deps.client.recordFlyingText(ee, Me, Pe, Be)
      }
      recordPlayerKilled(ee, Me, Pe, Be) {
        this.live && this.deps.client.recordPlayerKilled(ee, Me, Pe, Be)
      }
      recordKillfeed(ee, Me, Pe) {
        this.live && this.deps.client.recordKillfeed(ee, Me, Pe)
      }
      IK() {
        let ee = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ee = {
            ...ee,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Me = Math.floor((this.now() - this.recordingSince) / 1e3);
          Me !== ee.seconds && (ee = {
            ...ee,
            seconds: Me
          })
        }
        this.set(ee)
      }
      onEvent(ee) {
        var Me, Pe;
        const {
          notify: Be
        } = this.deps, fe = Tf.b;
        switch (ee.what) {
          case ke.Ic.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Be(fe.recordingStarted);
            break;
          case ke.Ic.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Be(fe.recordingStopped), this.saveState(ke.Uc.Recording, "saving");
            break;
          case ke.Ic.RecordingDiscarded:
            this.stopRecording(), Be(fe.recordingDiscarded);
            break;
          case ke.Ic.RecordingTurnedOff:
            this.stopRecording(), Be(fe.recordingTurnedOff);
            break;
          case ke.Ic.LimitReached:
            this.deps.canDownload() && Be(fe.limitReached);
            break;
          case ke.Ic.ClipSaved:
            this.saveState(ke.Uc.Clip, "saving");
            break;
          case ke.Ic.ClipEmpty:
            Be(fe.clipEmpty);
            break;
          case ke.Ic.ClippingNotOn:
            Be(fe.clippingNotOn);
            break;
          case ke.Ic.Disallowed:
            Be(fe.disallowed);
            break;
          case ke.Ic.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case ke.Ic.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case ke.Ic.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case ke.Ic.SaveBusy:
            null === (Me = (Pe = this.deps).onSaveState) || void 0 === Me || Me.call(Pe, ee.kind, "busy"), Be(fe.saveBusy);
            break;
          case ke.Ic.CloseViewerFirst:
            Be(fe.closeViewerFirst)
        }
      }
      fileReady(ee, Me) {
        if (!this.deps.canDownload()) return this.saveState(ee, "failed"), void this.deps.notify(Tf.b.appCantSave);
        this.deps.download(Me), this.saveState(ee, "done"), this.deps.notify(ee === ke.Uc.Clip ? Tf.b.clipSaved : Tf.b.recordingSaved)
      }
      failed(ee) {
        this.saveState(ee, "failed"), this.deps.notify(ee === ke.Uc.Clip ? Tf.b.clipFailed : Tf.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(RB.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ee, Me) {
        var Pe, Be;
        null === (Pe = (Be = this.deps).onSaveState) || void 0 === Pe || Pe.call(Be, ee, Me)
      }
      set(ee) {
        ee !== this.state && (this.state = ee, this.deps.onState(ee))
      }
    }
    const ME = new TextDecoder;

    function PE(ee, Me, Pe, Be) {
      const fe = [];
      for (let Ee = 0; Ee < Be; Ee++) {
        if (Me + gB.rb > Pe) return null;
        const Be = ee.getUint16(Me, !0);
        if (Me += gB.rb, Be !== ke.xc) {
          if (Me + Be > Pe) return null;
          fe.push(ME.decode(new Uint8Array(ee.buffer, ee.byteOffset + Me, Be))), Me += Be
        } else fe.push(null)
      }
      return Me === Pe ? fe : null
    }

    function BE(ee, Me) {
      let Pe = new DataView(new ArrayBuffer(0)),
        Be = !0;
      const fe = {
        replayFailed: (Me, Pe, Be) => {
          ee.replayFailed({
            reason: Me,
            code: Pe,
            version: Be
          })
        },
        replayOption: (Me, fe, Ee, Ne) => {
          const Qe = function(ee, Me, Pe, Be) {
            switch (Me) {
              case ke.Yc.Cleared:
                return 0 === Be ? null : void 0;
              case ke.Yc.Text:
                return ME.decode(new Uint8Array(ee.buffer, ee.byteOffset + Pe, Be));
              case ke.Yc.Int:
                return Be === Int32Array.BYTES_PER_ELEMENT ? ee.getInt32(Pe, !0) : void 0;
              case ke.Yc.Double:
                return Be === Float64Array.BYTES_PER_ELEMENT ? ee.getFloat64(Pe, !0) : void 0;
              default:
                return
            }
          }(Pe, fe, Ee, Ne);
          void 0 !== Qe ? ee.replayOption({
            key: Me,
            value: Qe
          }) : Be = !1
        },
        replayUiEvent: (Me, fe, Ee, Ne, Qe, Fe) => {
          const ge = function(ee, Me, Pe, Be, fe, Ee, Ne) {
            const Qe = Ee + Ne;
            switch (Me) {
              case ke._c.FlyingText: {
                const Ne = PE(ee, Ee, Qe, 1);
                return null !== Ne && null !== Ne[0] ? {
                  what: Me,
                  te: Pe,
                  he: Be,
                  angle: fe,
                  contentJson: Ne[0]
                } : null
              }
              case ke._c.PlayerKilled: {
                const Be = PE(ee, Ee, Qe, 3);
                return Be ? {
                  what: Me,
                  killstreak: Pe,
                  dead: Be[0],
                  killer: Be[1],
                  withItem: Be[2]
                } : null
              }
              case ke._c.Killfeed: {
                const Pe = PE(ee, Ee, Qe, 7);
                return Pe ? {
                  what: Me,
                  killerId: Pe[0],
                  killerName: Pe[1],
                  killerColour: Pe[2],
                  victimId: Pe[3],
                  victimName: Pe[4],
                  victimColour: Pe[5],
                  withItem: Pe[6]
                } : null
              }
              default:
                return null
            }
          }(Pe, Me, fe, Ee, Ne, Qe, Fe);
          null !== ge ? ee.replayUiEvent(ge) : Be = !1
        },
        replayFilePart: (Pe, fe, Ee, Ne) => {
          const Qe = Me();
          Ee + Ne > Qe.byteLength ? Be = !1 : ee.filePart(Pe, fe, new Uint8Array(Qe, Ee, Ne).slice())
        },
        replayFileReady: (Me, Pe, Be, fe) => {
          ee.fileReady({
            save: Me,
            kind: Pe,
            parts: Be,
            bytes: fe
          })
        },
        recorderEvent: (Me, Pe, Be) => {
          ee.recorderEvent({
            what: Me,
            kind: Pe,
            save: Be
          })
        },
        replayOpened: (Me, Be, fe) => {
          ee.replayOpened(ME.decode(new Uint8Array(Pe.buffer, Pe.byteOffset + Be, fe)))
        }
      };
      return (ee, Me, Ee, Ne) => !(ee < ke.Q.ReplayFailed || ee > ke.Q.RecorderEvent) && (Pe = Me, Be = !0, (0, de.ge)(ee, Me, Ee, Ne, fe) && Be)
    }

    function fE(ee) {
      let Me = null;
      const Pe = BE(ee, (() => {
        if (null === Me) throw new Error("a recorder event read outside recorderEventReader's call");
        return Me.buffer
      }));
      return (ee, Be) => {
        Me = Be;
        try {
          ! function(ee, Me) {
            const Pe = ee.slice(),
              Be = new DataView(Pe.buffer);
            for (let fe = 0; fe < Pe.byteLength;) {
              if (fe + ke.N > Pe.byteLength) throw new Error(`the recorder module's events end mid-head at ${fe}`);
              const ee = Be.getUint32(fe, !0),
                Ee = 65535 & ee,
                Ne = ee >>> 16,
                Qe = fe + ke.N;
              if (Qe + Ne > Pe.byteLength || !Me(Ee, Be, Qe, Ne)) throw new Error(`the recorder module wrote a malformed event ${Ee} (${Ne} bytes) at ${fe}`);
              fe = Qe + (0, ke.ne)(Ne)
            }
          }(ee, Pe)
        } finally {
          Me = null
        }
      }
    }
    class EE {
      constructor(ee, Me) {
        this.acks = ee, this.handlers = Me, this.parts = new Map
      }
      onPart(ee, Me, Pe) {
        let Be = this.parts.get(ee);
        Be || (Be = [], this.parts.set(ee, Be)), Be[Me] = Pe, this.acks.filePartDone(ee, Me)
      }
      onReady(ee) {
        var Me;
        const Pe = null !== (Me = this.parts.get(ee.save)) && void 0 !== Me ? Me : [];
        this.parts.delete(ee.save);
        const Be = function(ee, Me, Pe) {
          if (ee.length !== Me) return null;
          let Be = 0;
          for (let Ne = 0; Ne < Me; Ne++) {
            if (void 0 === ee[Ne]) return null;
            Be += ee[Ne].byteLength
          }
          if (Be !== Pe) return null;
          if (1 === Me) return ee[0];
          const fe = new Uint8Array(Pe);
          let Ee = 0;
          for (const Ne of ee) fe.set(Ne, Ee), Ee += Ne.byteLength;
          return fe
        }(Pe, ee.parts, ee.bytes);
        this.acks.fileDone(ee.save), null === Be ? this.handlers.fileIncomplete(ee.save, ee.kind) : this.handlers.fileReady(ee.save, ee.kind, Be)
      }
      onDiscarded(ee) {
        this.parts.delete(ee)
      }
    }

    function NE() {
      return Pe.e(77).then((() => Pe(65965)))
    }
    class QE {
      constructor(ee) {
        var Me;
        this.deps = ee, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Pe
        } = ee;
        this.recorder = new eE({
          client: Pe,
          live: () => {
            var ee;
            return !0 !== (null === (ee = this.viewer) || void 0 === ee ? void 0 : ee.inPlayback)
          },
          viewerOpen: ee.viewerOpen,
          notify: ee.notify,
          download: Me => {
            var Pe;
            null === (Pe = ee.download) || void 0 === Pe || Pe.call(ee, Me)
          },
          canDownload: null !== (Me = ee.canDownload) && void 0 !== Me ? Me : () => !0,
          onState: ee.onRecorderState,
          onSaveState: ee.onSaveState
        }), this.parts = new EE(Pe, {
          fileReady: (ee, Me, Pe) => {
            var Be;
            Me === ke.Uc.Edited ? null === (Be = this.viewer) || void 0 === Be || Be.saveDone(Pe) : this.recorder.fileReady(Me, Pe)
          },
          fileIncomplete: (ee, Me) => {
            this.saveFailed(Me)
          }
        });
        const Be = {
          replayFailed: ee => {
            var Me;
            null === (Me = this.viewer) || void 0 === Me || Me.onFailed(ee)
          },
          replayOption: Me => {
            var Pe;
            null === (Pe = ee.onReplayOption) || void 0 === Pe || Pe.call(ee, Me)
          },
          replayUiEvent: Me => {
            var Pe;
            null === (Pe = ee.onReplayUiEvent) || void 0 === Pe || Pe.call(ee, Me)
          },
          filePart: (ee, Me, Pe) => {
            this.parts.onPart(ee, Me, Pe)
          },
          fileReady: ee => {
            this.parts.onReady(ee)
          },
          replayOpened: Me => {
            var Pe;
            null === (Pe = ee.onReplayOpened) || void 0 === Pe || Pe.call(ee, Me)
          },
          recorderEvent: ee => {
            var Me;
            switch (ee.what) {
              case ke.Ic.FileDiscarded:
                this.parts.onDiscarded(ee.save);
                break;
              case ke.Ic.SaveFailed:
                this.saveFailed(ee.kind);
                break;
              case ke.Ic.SaveBusy:
                if (null !== (Me = this.viewer) && void 0 !== Me && Me.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ee);
                break;
              default:
                this.recorder.onEvent(ee)
            }
          }
        };
        this.sink = function(ee, Me) {
          return {
            onReplayEvent: BE(ee, Me)
          }
        }(Be, ee.buffer), this.recorderEvents = fE(Be)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ee;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ee = this.deps.loadViewer) && void 0 !== ee ? ee : NE)().catch((ee => {
          throw this.viewerChunk = null, ee
        })), this.viewerChunk.then((ee => (this.viewer ??= new ee.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ee, Me;
            null === (ee = (Me = this.deps).onViewerChange) || void 0 === ee || ee.call(Me)
          }
        }), this.viewer))))
      }
      activated(ee) {
        this.recorder.activated(ee)
      }
      afterFrame(ee) {
        try {
          ee > 0 && this.recorder.IK()
        } finally {
          var Me;
          null === (Me = this.viewer) || void 0 === Me || Me.afterFrame()
        }
      }
      end() {
        var ee;
        null === (ee = this.viewer) || void 0 === ee || ee.end()
      }
      saveFailed(ee) {
        var Me;
        ee === ke.Uc.Edited ? null === (Me = this.viewer) || void 0 === Me || Me.saveFailed(!1) : this.recorder.failed(ee)
      }
    }
    var FE = Pe(43611),
      gE = Pe(43622),
      UE = Pe(5951),
      KE = Pe(43749);
    class kE {
      constructor(ee) {
        this.deps = ee, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ee, Me) {
        if (!this.deps.live() || 0 === ee && 0 === Me) return;
        const Pe = (0, We.q)(0, performance.now()),
          Be = this.deps.dragScale();
        (0, KE.g)((() => {
          (0, We.y)(ke.mb.MouseDown, 0, 0, 0, Pe), (0, We.y)(ke.mb.MouseMove, 0, ee * Be, Me * Be, 0), (0, We.y)(ke.mb.MouseUp, 0, 0, 0, Pe)
        }))
      }
      move(ee) {
        var Me, Pe;
        this.analogue[0] = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.x) && void 0 !== Me ? Me : 0, this.analogue[1] = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.y) && void 0 !== Pe ? Pe : 0, this.send()
      }
      holdVertical(ee, Me) {
        const Pe = "freeCamUp" === ee ? de.Wb.Up : de.Wb.Down;
        this.keys = Me ? this.keys | Pe : this.keys & ~Pe, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ee = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ee && !(0, de.Ae)(ee, 0, this.analogue, this.keys)
      }
    }
    var iE = Pe(5044),
      dE = Pe(855),
      mE = Pe(282),
      OE = Pe(105),
      RE = Pe(36044),
      uE = Pe(838),
      ZE = Pe(10335);

    function SE() {
      const ee = Be.d.get("clientEscMenuOptions"),
        Me = (0, dE.K)(ee);
      return {
        mouse: (0, OE.isMobile)() ? Me : ee.mouseSensitivity,
        touch: Me,
        fovPercent: (0, dE.p)(ee)
      }
    }

    function rE() {
      const ee = Be.d.get("clientEscMenuOptions"),
        Me = Be.d.get("isTouchScreen") ? (0, dE.K)(ee) : ee.mouseSensitivity,
        Pe = SE().mouse;
      return Pe > 0 ? Me / Pe : 1
    }

    function IE(ee) {
      const Me = () => {
        ee.setSoundPrefs(Be.d.get("soundVolume"), Be.d.get("soundOnFromAd"))
      };
      let Pe = null;
      const fe = () => {
        const {
          showFog: Me,
          enableLighting: fe,
          fogChunkDistance: Ee,
          chunkFadeIn: Ne
        } = Be.d.get("clientEscMenuOptions"), Qe = {
          showFog: Me,
          lighting: fe,
          fogChunks: Ee,
          chunkFade: Ne,
          cellLight: (0, iE.j)("cellLight") ? (0, iE.j)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Pe && (0, ke.$d)(Pe) === (0, ke.$d)(Qe) && Pe.fogChunks === Ee || (Pe = Qe, ee.setEnvPrefs(Pe))
      };
      let Ee = null;
      const Qe = () => {
        const Me = function() {
          const ee = Be.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: Be.d.get("areNametagsHidden"),
            crouchToggle: ee.crouchIsToggle,
            bhopDisabled: ee.disableBunnyHopping,
            disableBobbing: ee.disableBobbing,
            hitFreezeOff: !ee.hitFreeze,
            hitFreezeFull: ee.hitFreezeFull,
            ezTowering: ee.ezTowering ? (0, mE.f)() : null,
            ezBridging: ee.ezBridging,
            showChunkBorders: ee.showChunkBorders,
            touchWalk: !(0, ZE.f)(),
            edgeGuard: ee.touchEdgeGuard,
            edgeGuardLong: (0, uE.e)(),
            nametagCutDistance: (0, RE.e)()
          }
        }();
        (0, Ae.ke)(Ee, Me) || (Ee = Me, ee.setUiPrefs(Me))
      };
      let Fe = null;
      const ge = () => {
        const Me = SE();
        (0, Ae.ke)(Fe, Me) || (Fe = Me, ee.setLookPrefs(Me))
      };
      Me(), fe(), Qe(), ge();
      const Ue = [(0, Ne.j)("appManagerUpdated|soundVolume", Me), (0, Ne.j)("appManagerUpdated|soundOnFromAd", Me), (0, Ne.j)("appManagerUpdated|clientEscMenuOptions", (() => {
        fe(), Qe(), ge()
      })), (0, Ne.j)(ZE.d, Qe), (0, Ne.j)("appManagerUpdated|enabledDebugFeatures", fe), (0, Ne.j)("appManagerUpdated|areNametagsHidden", Qe), (0, Ne.j)("appManagerUpdated|showDistantNametags", Qe), (0, dE.N)(ge)];
      return () => {
        for (const ee of Ue) ee()
      }
    }
    var DE = Pe(43718),
      bE = Pe(43727);
    var vE = (0, bE.b)("lend"),
      nE = (0, bE.b)("starting"),
      AE = (0, bE.b)("generation"),
      aE = (0, bE.b)("end");
    class oE {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, aE, {
          value: wE
        }), Object.defineProperty(this, vE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, AE, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, DE.c)(this, vE)[vE] || (0, DE.c)(this, nE)[nE]
      }
      async start(ee) {
        if (this.active) return "busy";
        const Me = (0, DE.c)(this, AE)[AE];
        (0, DE.c)(this, nE)[nE] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, DE.c)(this, nE)[nE] = !1
        }
        if (Me !== (0, DE.c)(this, AE)[AE]) return "refused";
        const Pe = this.deps.beginSave();
        if (!Pe) return "refused";
        const Be = Number(BigInt.asUintN(32, ee)),
          fe = Number(BigInt.asUintN(32, ee >> 32n));
        let Ee = "refused";
        return this.deps.recorderCall(((ee, Me) => {
          const Ne = Pe.editState,
            Qe = ee.stage(Ne.length);
          0 !== Qe ? (new Uint8Array(Me.buffer, Qe, Ne.length).set(Ne), ee.HQe(Pe.headLen, Be, fe) && (Ee = "sealing")) : Ee = "tooLarge"
        }), !0), "sealing" !== Ee ? (Pe.end(), Ee) : ((0, DE.c)(this, vE)[vE] = Pe, "sealing")
      }
      beforeRecorderStep() {
        const ee = (0, DE.c)(this, vE)[vE];
        if (!ee) return null;
        let Me = -1,
          Pe = 0;
        if (!this.deps.recorderCall((ee => {
            Me = ee.qQe(), Me > 0 && (Pe = ee.zQe())
          }))) return (0, DE.c)(this, aE)[aE](ee, "stopped");
        if (Me < 0) return (0, DE.c)(this, aE)[aE](ee, "read");
        if (0 === Me) return null;
        const Be = ee.head(Pe, Me);
        let fe = !1;
        if (Be && this.deps.recorderCall(((ee, Pe) => {
            const Ee = ee.stage(Me);
            0 !== Ee && (new Uint8Array(Pe.buffer, Ee, Me).set(Be), fe = !0)
          }), !0), fe) return null;
        const Ee = ee.givenUp();
        this.deps.recorderCall((ee => {
          ee.pQe()
        }));
        const Ne = (0, DE.c)(this, aE)[aE](ee, Ee ? "givenUp" : "stopped");
        return Ee && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Ne
      }
      stop() {
        (0, DE.c)(this, AE)[AE]++;
        const ee = (0, DE.c)(this, vE)[vE];
        ee && (this.deps.recorderCall((ee => {
          ee.pQe()
        })), (0, DE.c)(this, aE)[aE](ee, "stopped"))
      }
    }

    function wE(ee, Me) {
      return (0, DE.c)(this, vE)[vE] = null, ee.end(), Me
    }

    function JE(ee, Me) {
      const Pe = new Uint8Array(4),
        Be = new DataView(Pe.buffer);
      return Be.setUint8(0, ee ? 1 : 0), Be.setUint16(2, Math.max(0, Math.min(65535, Math.round(Me))), !0), Pe
    }

    function XE(ee, Me) {
      return ee > function(ee) {
        return 16777216 + 314572.8 * Math.max(0, ee)
      }(Me) + 33554432
    }
    let lE = null;

    function GE(ee) {
      return lE ??= async function(ee) {
        const Me = ee.loadInFlight();
        Me && await Me.catch((() => {}));
        if (ee.trapped()) return "trapped";
        if (ee.busy() || !XE(ee.memoryBytes(), ee.clipSeconds())) return "hU";
        ee.unload();
        let Pe = !1;
        try {
          Pe = await ee.load()
        } catch {
          Pe = !1
        }
        if (!Pe) return ee.trapped() ? "trapped" : ee.Jd() ? "Jd" : "failed";
        return "recycled"
      }(ee).finally((() => {
        lE = null
      })), lE
    }
    const VE = "Replay recording couldn't load, so try again.",
      yE = "Replay recording stopped working, so reload the page to record replays again.",
      LE = new Set([ke.Jc.ToggleRecording, ke.Jc.SaveClip]);
    var CE = (0, bE.b)("bindings"),
      WE = (0, bE.b)("module"),
      YE = (0, bE.b)("memory"),
      TE = (0, bE.b)("trapped"),
      xE = (0, bE.b)("Jd"),
      HE = (0, bE.b)("recycleDue"),
      qE = (0, bE.b)("loading"),
      zE = (0, bE.b)("generation"),
      pE = (0, bE.b)("viewDrawn"),
      cE = (0, bE.b)("clip"),
      jE = (0, bE.b)("session"),
      sE = (0, bE.b)("control"),
      hE = (0, bE.b)("deferred"),
      tE = (0, bE.b)("coreU8"),
      eN = (0, bE.b)("coreU32"),
      MN = (0, bE.b)("moduleU8"),
      PN = (0, bE.b)("edited"),
      BN = (0, bE.b)("sendSession"),
      fN = (0, bE.b)("checkNotInEvents"),
      EN = (0, bE.b)("clipping"),
      NN = (0, bE.b)("busy"),
      QN = (0, bE.b)("use"),
      FN = (0, bE.b)("ensureLoaded"),
      gN = (0, bE.b)("loadOnce"),
      UN = (0, bE.b)("recycleAfterStep"),
      KN = (0, bE.b)("settleRecycle"),
      kN = (0, bE.b)("load"),
      iN = (0, bE.b)("attach"),
      dN = (0, bE.b)("resendHeld"),
      mN = (0, bE.b)("recycle"),
      ON = (0, bE.b)("send"),
      RN = (0, bE.b)("unload"),
      uN = (0, bE.b)("dropModule"),
      ZN = (0, bE.b)("coreBytes"),
      SN = (0, bE.b)("coreWords"),
      rN = (0, bE.b)("moduleBytes"),
      IN = (0, bE.b)("loadFailed"),
      DN = (0, bE.b)("call"),
      bN = (0, bE.b)("guard"),
      vN = (0, bE.b)("trapOn");
    class nN {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, vN, {
          value: sN
        }), Object.defineProperty(this, bN, {
          value: jN
        }), Object.defineProperty(this, DN, {
          value: cN
        }), Object.defineProperty(this, IN, {
          value: pN
        }), Object.defineProperty(this, rN, {
          value: zN
        }), Object.defineProperty(this, SN, {
          value: qN
        }), Object.defineProperty(this, ZN, {
          value: HN
        }), Object.defineProperty(this, uN, {
          value: xN
        }), Object.defineProperty(this, RN, {
          value: TN
        }), Object.defineProperty(this, ON, {
          value: YN
        }), Object.defineProperty(this, mN, {
          value: WN
        }), Object.defineProperty(this, dN, {
          value: CN
        }), Object.defineProperty(this, iN, {
          value: LN
        }), Object.defineProperty(this, kN, {
          value: yN
        }), Object.defineProperty(this, KN, {
          value: VN
        }), Object.defineProperty(this, UN, {
          value: GN
        }), Object.defineProperty(this, gN, {
          value: lN
        }), Object.defineProperty(this, FN, {
          value: XN
        }), Object.defineProperty(this, QN, {
          value: JN
        }), Object.defineProperty(this, NN, {
          value: wN
        }), Object.defineProperty(this, EN, {
          value: oN
        }), Object.defineProperty(this, fN, {
          value: aN
        }), Object.defineProperty(this, BN, {
          value: AN
        }), Object.defineProperty(this, CE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, WE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, xE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, HE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zE, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, pE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, cE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MN, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PN, {
          writable: !0,
          value: void 0
        }), (0, DE.c)(this, PN)[PN] = new oE({
          ensureLoaded: () => (0, DE.c)(this, FN)[FN](),
          recorderCall: (ee, Me) => {
            Me && (0, DE.c)(this, fN)[fN]("an edited save's stage");
            const Pe = (0, DE.c)(this, DN)[DN](((Me, Pe) => (ee(Me, Pe), !0)));
            return null !== Pe && void 0 !== Pe && Pe
          },
          beginSave: ee.beginSave,
          givenUp: ee.givenUp
        })
      }
      get active() {
        return null !== (0, DE.c)(this, WE)[WE]
      }
      get trapped() {
        return (0, DE.c)(this, TE)[TE]
      }
      get loading() {
        return null !== (0, DE.c)(this, qE)[qE]
      }
      prefetch() {
        (0, DE.c)(this, xE)[xE] || (0, DE.c)(this, TE)[TE] || (0, DE.c)(this, WE)[WE] || (0, DE.c)(this, qE)[qE] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, DE.c)(this, pE)[pE] = !0, (0, DE.c)(this, EN)[EN]() && (0, DE.c)(this, QN)[QN]()
      }
      prefs(ee, Me) {
        (0, DE.c)(this, cE)[cE] = {
          on: ee,
          seconds: Me
        }, (0, DE.c)(this, ON)[ON](ke.Hc.Prefs, JE(ee, Me)), ee && (0, DE.c)(this, pE)[pE] && (0, DE.c)(this, QN)[QN]()
      }
      control(ee) {
        const Me = function(ee) {
          return new Uint8Array([ee, 0, 0, 0])
        }(ee);
        if (LE.has(ee)) {
          if (!(0, DE.c)(this, TE)[TE]) return (0, DE.c)(this, WE)[WE] ? void(0, DE.c)(this, ON)[ON](ke.Hc.Control, Me) : ((0, DE.c)(this, sE)[sE] = Me, void(0, DE.c)(this, QN)[QN]());
          this.deps.failed(yE)
        } else(0, DE.c)(this, xE)[xE] || this.deps.coreCommand(ke.Hc.Control, Me)
      }
      session(ee) {
        (0, DE.c)(this, jE)[jE] = ee, (0, DE.c)(this, BN)[BN](ee)
      }
      filePartDone(ee, Me) {
        (0, DE.c)(this, ON)[ON](ke.Hc.FilePartDone, function(ee, Me) {
          const Pe = new Uint8Array(8),
            Be = new DataView(Pe.buffer);
          return Be.setUint32(0, ee, !0), Be.setUint32(4, Me, !0), Pe
        }(ee, Me))
      }
      fileDone(ee) {
        return (0, DE.c)(this, ON)[ON](ke.Hc.FileDone, function(ee) {
          const Me = new Uint8Array(4);
          return new DataView(Me.buffer).setUint32(0, ee, !0), Me
        }(ee)), (0, DE.c)(this, UN)[UN]()
      }
      saveEdited(ee) {
        return (0, DE.c)(this, fN)[fN]("saveEdited"), (0, DE.c)(this, PN)[PN].start(ee)
      }
      afterFrame() {
        if (!(0, DE.c)(this, WE)[WE]) return;
        "read" === (0, DE.c)(this, PN)[PN].beforeRecorderStep() && (0, DE.c)(this, UN)[UN]();
        const ee = (0, DE.c)(this, HE)[HE];
        (0, DE.c)(this, HE)[HE] = null;
        const Me = (0, DE.c)(this, WE)[WE],
          Pe = (0, DE.c)(this, YE)[YE];
        if (!Me || !Pe) return void(null === ee || void 0 === ee || ee.resolve((0, DE.c)(this, TE)[TE] ? "trapped" : "hU"));
        const {
          core: Be
        } = this.deps, fe = Be.VNe(2);
        let Ee, Ne, Qe, Fe, ge = 0,
          Ue = 0;
        if (0 !== fe) {
          var Ke, ke;
          const ee = (0, DE.c)(this, SN)[SN]();
          ge = null !== (Ke = ee[fe >>> 2]) && void 0 !== Ke ? Ke : 0, Ue = null !== (ke = ee[1 + (fe >>> 2)]) && void 0 !== ke ? ke : 0
        }
        try {
          if (Ue > 0) {
            const ee = Me.feed(Ue);
            0 !== ee && (0, DE.c)(this, rN)[rN](Pe).set((0, DE.c)(this, ZN)[ZN]().subarray(ge, ge + Ue), ee)
          }
          Ee = Me.step(), Ne = Me.sQe(), Qe = Me.hQe(), Fe = Me.tQe()
        } catch (ie) {
          if (!(0, DE.c)(this, vN)[vN](ie)) throw null === ee || void 0 === ee || ee.resolve("hU"), ie;
          return void(null === ee || void 0 === ee || ee.resolve("trapped"))
        }
        if (Ee > 0) {
          const ee = Be.lNe(2, Ee);
          0 !== ee && (0, DE.c)(this, ZN)[ZN]().set((0, DE.c)(this, rN)[rN](Pe).subarray(Ne, Ne + Ee), ee)
        }
        if (Qe > 0) {
          (0, DE.c)(this, hE)[hE] = [];
          try {
            this.deps.events(new Uint8Array(Pe.buffer, Fe, Qe), Pe)
          } catch (ie) {
            throw null === ee || void 0 === ee || ee.resolve("hU"), ie
          } finally {
            const ee = (0, DE.c)(this, hE)[hE];
            (0, DE.c)(this, hE)[hE] = null;
            for (const [Me, Pe] of ee)(0, DE.c)(this, ON)[ON](Me, Pe)
          }
        }
        if (!(0, DE.c)(this, EN)[EN]() && !(0, DE.c)(this, NN)[NN]()) return (0, DE.c)(this, RN)[RN](), void(null === ee || void 0 === ee || ee.resolve("hU"));
        null === ee || void 0 === ee || ee.resolve((0, DE.c)(this, mN)[mN]())
      }
      dispose() {
        (0, DE.c)(this, xE)[xE] = !0, (0, DE.c)(this, RN)[RN]()
      }
    }

    function AN(ee) {
      (0, DE.c)(this, ON)[ON](ke.Hc.Session, function(ee) {
        const Me = new TextEncoder,
          Pe = Me.encode(ee.game).subarray(0, 65535),
          Be = Me.encode(ee.lobby).subarray(0, 65535),
          fe = new Uint8Array(22 + Pe.length + 2 + Be.length),
          Ee = new DataView(fe.buffer);
        Ee.setFloat64(0, ee.unixMs, !0), Ee.setBigUint64(8, BigInt.asUintN(64, ee.session), !0), Ee.setUint8(16, ee.lobbyType);
        let Ne = 20;
        for (const Qe of [Pe, Be]) Ee.setUint16(Ne, Qe.length, !0), fe.set(Qe, Ne + 2), Ne += 2 + Qe.length;
        return fe
      }({
        ...ee,
        unixMs: this.deps.unixNow()
      }))
    }

    function aN(ee) {
      false
    }

    function oN() {
      var ee, Me;
      return null !== (ee = null === (Me = (0, DE.c)(this, cE)[cE]) || void 0 === Me ? void 0 : Me.on) && void 0 !== ee && ee
    }

    function wN() {
      const ee = (0, DE.c)(this, WE)[WE];
      let Me = !0;
      if (ee) try {
        Me = ee.busy()
      } catch (Pe) {
        if (!(0, DE.c)(this, vN)[vN](Pe)) throw Pe
      }
      return Me || (0, DE.c)(this, PN)[PN].active
    }
    async function JN() {
      !(0, DE.c)(this, xE)[xE] && this.deps.allowed() ? await (0, DE.c)(this, FN)[FN]() : (0, DE.c)(this, sE)[sE] = null
    }

    function XN() {
      return (0, DE.c)(this, TE)[TE] || (0, DE.c)(this, xE)[xE] ? Promise.resolve(!1) : (0, DE.c)(this, WE)[WE] ? Promise.resolve(!0) : ((0, DE.c)(this, qE)[qE] ??= (0, DE.c)(this, gN)[gN](), (0, DE.c)(this, qE)[qE])
    }
    async function lN() {
      let ee = !1;
      try {
        return ee = await (0, DE.c)(this, kN)[kN](), ee
      } finally {
        ee || ((0, DE.c)(this, sE)[sE] = null), (0, DE.c)(this, qE)[qE] = null
      }
    }

    function GN() {
      if (!(0, DE.c)(this, WE)[WE]) return Promise.resolve((0, DE.c)(this, TE)[TE] ? "trapped" : "hU");
      if (!(0, DE.c)(this, HE)[HE]) {
        let ee = () => {};
        const Me = new Promise((Me => {
          ee = Me
        }));
        (0, DE.c)(this, HE)[HE] = {
          promise: Me,
          resolve: ee
        }
      }
      return (0, DE.c)(this, HE)[HE].promise
    }

    function VN(ee) {
      const Me = (0, DE.c)(this, HE)[HE];
      (0, DE.c)(this, HE)[HE] = null, null === Me || void 0 === Me || Me.resolve(ee)
    }
    async function yN() {
      let ee = (0, DE.c)(this, CE)[CE];
      if (!ee) {
        const Me = (0, DE.c)(this, zE)[zE];
        try {
          ee = await this.deps.load()
        } catch (Pe) {
          return Me === (0, DE.c)(this, zE)[zE] && await (0, DE.c)(this, IN)[IN](Pe), !1
        }
        if (Me !== (0, DE.c)(this, zE)[zE]) return this.deps.unload(), !1;
        const Be = ee,
          fe = (0, DE.c)(this, bN)[bN]((() => Be.xNe()));
        if (void 0 === fe) return !1;
        const Ee = this.deps.core.HNe();
        if (fe !== Ee) return await (0, DE.c)(this, IN)[IN](new Error(`recorder port version ${fe}, the core's ${Ee}`)), !1;
        (0, DE.c)(this, CE)[CE] = ee
      }
      const Me = ee;
      try {
        if (!(0, DE.c)(this, bN)[bN]((() => ((0, DE.c)(this, WE)[WE] = new Me.eFe, (0, DE.c)(this, YE)[YE] = Me.cQe(), !0)))) return !1;
        (0, DE.c)(this, dN)[dN]();
        const ee = (0, DE.c)(this, sE)[sE];
        return (0, DE.c)(this, sE)[sE] = null, ee && (0, DE.c)(this, ON)[ON](ke.Hc.Control, ee), (0, DE.c)(this, iN)[iN]()
      } catch (Pe) {
        return (0, DE.c)(this, RN)[RN](), await (0, DE.c)(this, IN)[IN](Pe), !1
      }
    }

    function LN() {
      return this.deps.core.GNe(0), 1 === this.deps.core.GNe(1) || ((0, DE.c)(this, RN)[RN](), this.deps.failed(VE), !1)
    }

    function CN() {
      (0, DE.c)(this, cE)[cE] && (0, DE.c)(this, ON)[ON](ke.Hc.Prefs, JE((0, DE.c)(this, cE)[cE].on, (0, DE.c)(this, cE)[cE].seconds)), (0, DE.c)(this, jE)[jE] && (0, DE.c)(this, BN)[BN]((0, DE.c)(this, jE)[jE])
    }

    function WN() {
      return GE({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ee, Me;
          return null !== (ee = null === (Me = (0, DE.c)(this, cE)[cE]) || void 0 === Me ? void 0 : Me.seconds) && void 0 !== ee ? ee : 0
        },
        trapped: () => (0, DE.c)(this, TE)[TE],
        busy: () => (0, DE.c)(this, NN)[NN](),
        loadInFlight: () => (0, DE.c)(this, qE)[qE],
        Jd: () => (0, DE.c)(this, xE)[xE],
        unload: () => {
          (0, DE.c)(this, RN)[RN]()
        },
        load: () => (0, DE.c)(this, FN)[FN]()
      })
    }

    function YN(ee, Me) {
      (0, DE.c)(this, hE)[hE] ? (0, DE.c)(this, hE)[hE].push([ee, Me]): (0, DE.c)(this, DN)[DN](((Pe, Be) => {
        const fe = Pe.jQe(Me.length);
        0 !== fe && (new Uint8Array(Be.buffer, fe, Me.length).set(Me), Pe.command(ee, Me.length))
      }))
    }

    function TN() {
      (0, DE.c)(this, zE)[zE]++, (0, DE.c)(this, KN)[KN]("hU"), (0, DE.c)(this, PN)[PN].stop(), this.deps.core.GNe(0), (0, DE.c)(this, uN)[uN](), (0, DE.c)(this, TE)[TE] || ((0, DE.c)(this, CE)[CE] = null, this.deps.unload())
    }

    function xN() {
      (0, DE.c)(this, DN)[DN]((ee => {
        ee.free()
      })), (0, DE.c)(this, WE)[WE] = null, (0, DE.c)(this, YE)[YE] = null, (0, DE.c)(this, MN)[MN] = null
    }

    function HN() {
      var ee;
      const Me = this.deps.coreBuffer();
      return (null === (ee = (0, DE.c)(this, tE)[tE]) || void 0 === ee ? void 0 : ee.buffer) !== Me && ((0, DE.c)(this, tE)[tE] = new Uint8Array(Me)), (0, DE.c)(this, tE)[tE]
    }

    function qN() {
      var ee;
      const Me = this.deps.coreBuffer();
      return (null === (ee = (0, DE.c)(this, eN)[eN]) || void 0 === ee ? void 0 : ee.buffer) !== Me && ((0, DE.c)(this, eN)[eN] = new Uint32Array(Me, 0, Me.byteLength >>> 2)), (0, DE.c)(this, eN)[eN]
    }

    function zN(ee) {
      var Me;
      const Pe = ee.buffer;
      return (null === (Me = (0, DE.c)(this, MN)[MN]) || void 0 === Me ? void 0 : Me.buffer) !== Pe && ((0, DE.c)(this, MN)[MN] = new Uint8Array(Pe)), (0, DE.c)(this, MN)[MN]
    }
    async function pN(ee) {
      await this.deps.staleOr(ee, (() => {
        this.deps.failed(VE)
      }))
    }

    function cN(ee) {
      const Me = (0, DE.c)(this, WE)[WE],
        Pe = (0, DE.c)(this, YE)[YE];
      if (Me && Pe) return (0, DE.c)(this, bN)[bN]((() => ee(Me, Pe)))
    }

    function jN(ee) {
      if (!(0, DE.c)(this, TE)[TE]) try {
        return ee()
      } catch (Me) {
        if (!(0, DE.c)(this, vN)[vN](Me)) throw Me;
        return
      }
    }

    function sN(ee) {
      return ee instanceof WebAssembly.RuntimeError && ((0, DE.c)(this, TE)[TE] = !0, (0, DE.c)(this, WE)[WE] = null, (0, DE.c)(this, YE)[YE] = null, (0, DE.c)(this, MN)[MN] = null, (0, DE.c)(this, CE)[CE] = null, (0, DE.c)(this, sE)[sE] = null, (0, DE.c)(this, KN)[KN]("trapped"), this.deps.core.GNe(0), (0, DE.c)(this, PN)[PN].stop(), this.deps.crash(this.deps.markTrapped(ee)), this.deps.failed(yE), !0)
    }
    var hN = Pe(41272);
    const tN = new Map([
      ["skyblock", () => Pe.e(63).then((() => Pe(41266)))]
    ]);

    function eQ(ee) {
      const Me = tN.get(ee);
      return Me ? Me().then((() => {
        const Me = (0, hN.d)(ee);
        if (!Me) throw new Error(`${ee}'s replay hook module registered no hook`);
        return Me
      })) : null
    }
    class MQ {
      constructor(ee) {
        this.deps = ee, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ee) {
        if (this.pending.clear(), ee === this.game && null !== this.hook) return void(this.all = !0);
        const Me = ++this.generation;
        this.game = ee, this.hook = null, this.all = !1;
        const Pe = this.deps.loadHook(ee);
        null === Pe || void 0 === Pe || Pe.then((ee => {
          Me === this.generation && (this.hook = ee, this.all = !0)
        }), (ee => {
          Me === this.generation && this.deps.onError(ee)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ee) {
        null === this.hook || this.all || this.pending.set(ee, !0)
      }
      entityInfoChanged(ee) {
        null === this.hook || this.all || this.pending.has(ee) || this.pending.set(ee, !1)
      }
      flush(ee) {
        const {
          hook: Me
        } = this;
        if (null === Me || !ee || !this.all && 0 === this.pending.size) return;
        const Pe = this.deps.cmd();
        if (null === Pe) return;
        const {
          api: Be
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ee,
            count: Me
          } = MB(Be, this.ids);
          this.ids = ee;
          for (let Pe = 0; Pe < Me; Pe++) this.pending.set(ee[Pe], !0)
        }
        const fe = this.ids = PB(this.ids, this.pending.size);
        let Ee = 0;
        for (const ge of this.pending.keys()) fe[Ee++] = ge;
        const Ne = [],
          Qe = BB(Be, fe, Ee, ((ee, Me) => {
            null !== Me && Ne.push({
              serverId: ee,
              info: Me,
              spawned: !0 === this.pending.get(ee)
            })
          }));
        if (Qe) {
          this.pending.clear();
          for (const {
              serverId: ee,
              info: Be,
              spawned: fe
            }
            of Ne) try {
            Me(Be, {
              setFacingTolerance: Me => {
                null === Me && fe || DP(Pe, ee, Me) || this.pending.set(ee, fe)
              }
            })
          } catch (Fe) {
            this.deps.onError(Fe)
          }
        }
      }
    }
    var PQ = (0, bE.b)("bindings"),
      BQ = (0, bE.b)("module"),
      fQ = (0, bE.b)("memory"),
      EQ = (0, bE.b)("trapped"),
      NQ = (0, bE.b)("generation"),
      QQ = (0, bE.b)("loading"),
      FQ = (0, bE.b)("lend"),
      gQ = (0, bE.b)("givenUp"),
      UQ = (0, bE.b)("afterSave"),
      KQ = (0, bE.b)("opens"),
      kQ = (0, bE.b)("saveAskedAt"),
      iQ = (0, bE.b)("unload"),
      dQ = (0, bE.b)("dropModule"),
      mQ = (0, bE.b)("loadFailed"),
      OQ = (0, bE.b)("saveReadsBody"),
      RQ = (0, bE.b)("command"),
      uQ = (0, bE.b)("call"),
      ZQ = (0, bE.b)("guard"),
      SQ = (0, bE.b)("trapOn");
    class rQ {
      constructor(ee) {
        this.deps = ee, Object.defineProperty(this, SQ, {
          value: oQ
        }), Object.defineProperty(this, ZQ, {
          value: aQ
        }), Object.defineProperty(this, uQ, {
          value: AQ
        }), Object.defineProperty(this, RQ, {
          value: nQ
        }), Object.defineProperty(this, OQ, {
          get: vQ,
          set: void 0
        }), Object.defineProperty(this, mQ, {
          value: bQ
        }), Object.defineProperty(this, dQ, {
          value: DQ
        }), Object.defineProperty(this, iQ, {
          value: IQ
        }), Object.defineProperty(this, PQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, BQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EQ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, NQ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, QQ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, FQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, UQ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KQ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kQ, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, DE.c)(this, BQ)[BQ] && null === (0, DE.c)(this, UQ)[UQ]
      }
      async open(ee, Me) {
        if ((0, DE.c)(this, EQ)[EQ]) return ke.Rc.ModuleTrap;
        let Pe = (0, DE.c)(this, PQ)[PQ];
        if (!Pe) {
          const ee = (0, DE.c)(this, NQ)[NQ];
          (0, DE.c)(this, QQ)[QQ]++;
          try {
            Pe = await this.deps.load()
          } catch (fe) {
            return (0, DE.c)(this, QQ)[QQ]--, ee !== (0, DE.c)(this, NQ)[NQ] ? "stopped" : (0, DE.c)(this, mQ)[mQ](fe, Me)
          }
          if ((0, DE.c)(this, QQ)[QQ]--, ee !== (0, DE.c)(this, NQ)[NQ]) return (0, DE.c)(this, PQ)[PQ] || 0 !== (0, DE.c)(this, QQ)[QQ] || (0, DE.c)(this, EQ)[EQ] || this.deps.unload(), "stopped";
          if ((0, DE.c)(this, EQ)[EQ]) return ke.Rc.ModuleTrap;
          const Be = Pe.xNe(),
            Ee = this.deps.core.HNe();
          if (Be !== Ee) return (0, DE.c)(this, mQ)[mQ](new Error(`replay port version ${Be}, the core's ${Ee}`), Me);
          (0, DE.c)(this, PQ)[PQ] = Pe
        }
        if (!(0, DE.c)(this, BQ)[BQ]) {
          const ee = Pe;
          if (!(0, DE.c)(this, ZQ)[ZQ]((() => {
              (0, DE.c)(this, BQ)[BQ] = new ee.MFe, (0, DE.c)(this, fQ)[fQ] = ee.PFe()
            }))) return ke.Rc.ModuleTrap
        }
        let Be = !1;
        return (0, DE.c)(this, uQ)[uQ](((Me, Pe) => {
          null !== (0, DE.c)(this, UQ)[UQ] && Me.step(0, 0);
          const fe = Me.stage(ee.length);
          0 !== fe && (new Uint8Array(Pe.buffer, fe, ee.length).set(ee), Me.open(), (0, DE.c)(this, gQ)[gQ] = (0, DE.c)(this, FQ)[FQ], (0, DE.c)(this, UQ)[UQ] = null, (0, DE.c)(this, KQ)[KQ]++, Be = !0)
        })) ? Be ? "opening" : ke.Rc.TooLarge : ke.Rc.ModuleTrap
      }
      beforeFrame(ee) {
        const Me = (0, DE.c)(this, BQ)[BQ],
          Pe = (0, DE.c)(this, fQ)[fQ];
        if (!Me || !Pe || null !== (0, DE.c)(this, UQ)[UQ]) return;
        const {
          core: Be
        } = this.deps, fe = Be.YNe(ee);
        if (fe < 0) return;
        const Ee = Math.floor(fe);
        let Ne, Qe;
        try {
          Ne = Me.step(Ee, fe - Ee), Qe = Me.sQe()
        } catch (ge) {
          return void(0, DE.c)(this, SQ)[SQ](ge)
        }
        const Fe = Be.lNe(1, Ne);
        if (0 === Fe) {
          const ee = (0, DE.c)(this, uQ)[uQ]((ee => {
            ee.close()
          }));
          if (!ee) return;
          return (0, DE.c)(this, OQ)[OQ] ? (0, DE.c)(this, UQ)[UQ] = "drop" : (0, DE.c)(this, dQ)[dQ](), void Be.WNe(ke.Rc.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Fe, Ne).set(new Uint8Array(Pe.buffer, Qe, Ne))
      }
      play() {
        (0, DE.c)(this, RQ)[RQ]((ee => {
          ee.play()
        }))
      }
      pause() {
        (0, DE.c)(this, RQ)[RQ]((ee => {
          ee.pause()
        }))
      }
      seek(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, DE.c)(this, RQ)[RQ]((Pe => {
          Pe.seek(ee, Me)
        }))
      }
      setMark(ee, Me) {
        return (0, DE.c)(this, RQ)[RQ]((Pe => {
          Pe.BFe(ee, Me)
        }))
      }
      addKeyframe(ee, Me) {
        return (0, DE.c)(this, RQ)[RQ]((Pe => {
          Pe.fFe(ee[0], ee[1], ee[2], Me[0], Me[1], Me[2])
        }))
      }
      setKeyframe(ee, Me) {
        return (0, DE.c)(this, RQ)[RQ]((Pe => {
          Pe.EFe(ee, Me)
        }))
      }
      moveKeyframe(ee, Me) {
        return (0, DE.c)(this, RQ)[RQ]((Pe => {
          Pe.NFe(ee, Me)
        }))
      }
      deleteKeyframes(ee, Me) {
        return (0, DE.c)(this, RQ)[RQ]((Pe => {
          Pe.QFe(ee, Me)
        }))
      }
      crop(ee, Me) {
        return null === (0, DE.c)(this, FQ)[FQ] && (0, DE.c)(this, RQ)[RQ]((Pe => {
          Pe.crop(ee, Me)
        }))
      }
      beginSave() {
        const ee = (0, DE.c)(this, kQ)[kQ];
        if ((0, DE.c)(this, kQ)[kQ] = null, null !== ee && ee !== (0, DE.c)(this, KQ)[KQ]) return null;
        let Me = 0,
          Pe = null;
        if ((0, DE.c)(this, uQ)[uQ](((ee, Be) => {
            Me = ee.save(), 0 !== Me && (Pe = new Uint8Array(Be.buffer, ee.FFe(), ee.gFe()).slice())
          })), 0 === Me || !Pe) return null;
        const Be = {
          headLen: Me,
          editState: Pe,
          givenUp: () => (0, DE.c)(this, gQ)[gQ] === Be,
          head: (ee, Me) => {
            if ((0, DE.c)(this, FQ)[FQ] !== Be || !(0, DE.c)(this, OQ)[OQ]) return null;
            let Pe = null;
            return (0, DE.c)(this, uQ)[uQ](((Be, fe) => {
              const Ee = Be.UFe();
              0 !== Ee && ee >= 0 && Me >= 0 && ee + Me <= Ee && (Pe = new Uint8Array(fe.buffer, Be.KFe() + ee, Me))
            })), Pe
          },
          end: () => {
            if ((0, DE.c)(this, FQ)[FQ] !== Be) return;
            (0, DE.c)(this, FQ)[FQ] = null, (0, DE.c)(this, gQ)[gQ] = null, (0, DE.c)(this, uQ)[uQ]((ee => {
              ee.kFe()
            }));
            const ee = (0, DE.c)(this, UQ)[UQ];
            (0, DE.c)(this, UQ)[UQ] = null, "unload" === ee ? (0, DE.c)(this, iQ)[iQ]() : "drop" === ee && (0, DE.c)(this, dQ)[dQ]()
          }
        };
        return (0, DE.c)(this, FQ)[FQ] = Be, Be
      }
      askSave() {
        (0, DE.c)(this, kQ)[kQ] = (0, DE.c)(this, KQ)[KQ]
      }
      setSpeed(ee) {
        (0, DE.c)(this, RQ)[RQ]((Me => {
          Me.iFe(ee)
        }))
      }
      setCameraMode(ee) {
        (0, DE.c)(this, RQ)[RQ]((Me => {
          Me.dFe(ee)
        }))
      }
      close() {
        (0, DE.c)(this, RQ)[RQ]((ee => {
          ee.close()
        }))
      }
      stop() {
        (0, DE.c)(this, NQ)[NQ]++, (0, DE.c)(this, OQ)[OQ] && ((0, DE.c)(this, uQ)[uQ]((ee => {
          ee.close()
        })), (0, DE.c)(this, BQ)[BQ]) ? (0, DE.c)(this, UQ)[UQ] = "unload" : (0, DE.c)(this, iQ)[iQ]()
      }
    }

    function IQ() {
      (0, DE.c)(this, dQ)[dQ](), (0, DE.c)(this, EQ)[EQ] || ((0, DE.c)(this, PQ)[PQ] = null, this.deps.unload())
    }

    function DQ() {
      (0, DE.c)(this, uQ)[uQ]((ee => {
        ee.free()
      })), (0, DE.c)(this, BQ)[BQ] = null, (0, DE.c)(this, fQ)[fQ] = null
    }
    async function bQ(ee, Me) {
      return await this.deps.staleOr(ee, (() => {}), {
        beforeReload: Me
      }) ? "reloading" : ke.Rc.ModuleLoad
    }

    function vQ() {
      return null !== (0, DE.c)(this, FQ)[FQ] && (0, DE.c)(this, gQ)[gQ] !== (0, DE.c)(this, FQ)[FQ]
    }

    function nQ(ee) {
      return null === (0, DE.c)(this, UQ)[UQ] && (0, DE.c)(this, uQ)[uQ](ee)
    }

    function AQ(ee) {
      const Me = (0, DE.c)(this, BQ)[BQ],
        Pe = (0, DE.c)(this, fQ)[fQ];
      return !(!Me || !Pe) && (0, DE.c)(this, ZQ)[ZQ]((() => {
        ee(Me, Pe)
      }))
    }

    function aQ(ee) {
      if ((0, DE.c)(this, EQ)[EQ]) return !1;
      try {
        return ee(), !0
      } catch (Me) {
        return (0, DE.c)(this, SQ)[SQ](Me), !1
      }
    }

    function oQ(ee) {
      if (!(ee instanceof WebAssembly.RuntimeError)) throw ee;
      (0, DE.c)(this, EQ)[EQ] = !0, (0, DE.c)(this, BQ)[BQ] = null, (0, DE.c)(this, fQ)[fQ] = null, (0, DE.c)(this, PQ)[PQ] = null, this.deps.crash(this.deps.markTrapped(ee)), this.deps.core.WNe(ke.Rc.ModuleTrap)
    }
    var wQ = Pe(7635),
      JQ = Pe(43834);
    const XQ = "[bloxd-wasm-client]";
    const lQ = String(tf);

    function GQ(ee) {
      return null === ee || ee === lQ ? void 0 : ee
    }

    function VQ(ee) {
      var Me, Pe, Be, fe, Ee, Qe, Fe;
      switch (ee.what) {
        case ke._c.FlyingText: {
          let Me;
          try {
            Me = JSON.parse(ee.contentJson)
          } catch (ge) {
            return void console.warn(`${XQ} a replay's flying text isn't JSON`, ge)
          }
          Ne.i.cU("forceFlyingMiddleMessage", {
            content: Me,
            he: ee.he,
            angle: ee.angle,
            te: ee.te
          });
          break
        }
        case ke._c.PlayerKilled:
          (0, JQ.f)({
            kind: "killed",
            body: {
              deadEId: null !== (Me = GQ(ee.dead)) && void 0 !== Me ? Me : "",
              killerEId: GQ(ee.killer),
              withItem: null !== (Pe = ee.withItem) && void 0 !== Pe ? Pe : "",
              killstreak: ee.killstreak
            }
          });
          break;
        case ke._c.Killfeed:
          (0, JQ.f)({
            kind: "custom",
            body: {
              killer: {
                eId: GQ(ee.killerId),
                name: null !== (Be = ee.killerName) && void 0 !== Be ? Be : void 0,
                colour: null !== (fe = ee.killerColour) && void 0 !== fe ? fe : void 0
              },
              victim: {
                eId: GQ(ee.victimId),
                name: null !== (Ee = ee.victimName) && void 0 !== Ee ? Ee : void 0,
                colour: null !== (Qe = ee.victimColour) && void 0 !== Qe ? Qe : void 0
              },
              withItem: null !== (Fe = ee.withItem) && void 0 !== Fe ? Fe : ""
            }
          })
      }
    }
    const yQ = "[bloxd-wasm-client]";

    function LQ(ee) {
      if (void 0 === ee || null === ee || "" === ee) return null;
      const Me = Number(ee);
      return Number.isInteger(Me) && Me > tf && Me <= 2147483647 ? Me : null
    }

    function CQ(ee) {
      return {
        id: LQ(ee.eId),
        name: "string" === typeof ee.name ? ee.name : null,
        colour: "string" === typeof ee.colour ? ee.colour : null
      }
    }

    function WQ(ee) {
      const Me = (0, gE.j)(gB.kc.PlayerKilled, (Me => {
          var Pe, Be;
          const fe = (0, FE.j)(Me);
          if (!(0, FE.e)(fe)) return;
          const {
            deadEId: Ee,
            killerEId: Ne,
            withItem: Qe,
            killstreak: Fe
          } = fe;
          ee.recordPlayerKilled(null !== (Pe = LQ(Ee)) && void 0 !== Pe ? Pe : tf, null !== (Be = LQ(Ne)) && void 0 !== Be ? Be : tf, "number" === typeof Fe ? Fe : 0, "string" === typeof Qe ? Qe : "")
        })),
        Pe = (0, gE.j)(gB.kc.CustomKillfeed, (Me => {
          const Pe = (0, FE.j)(Me);
          if (!(0, FE.e)(Pe) || !(0, FE.e)(Pe.killer) || !(0, FE.e)(Pe.victim)) return;
          const {
            killer: Be,
            victim: fe,
            withItem: Ee
          } = Pe;
          ee.recordKillfeed(CQ(Be), CQ(fe), "string" === typeof Ee ? Ee : null)
        }));
      return () => {
        Me(), Pe()
      }
    }

    function YQ(ee) {
      let Me = null;
      const Pe = () => {
        const {
          enableClipping: Pe,
          clipDurationSeconds: fe
        } = Be.d.get("clientEscMenuOptions"), Ee = `${Pe}:${fe}`;
        Ee !== Me && (Me = Ee, ee.recorder.setPrefs(Pe, fe))
      };
      return Pe(), (0, Ne.j)("appManagerUpdated|clientEscMenuOptions", Pe)
    }
    const TQ = "replayModule",
      xQ = "recorderModule",
      HQ = 64 << 20;

    function qQ(ee, Me, Pe) {
      return function() {
        return ee.isStopped ? Pe : Me(...arguments)
      }
    }
    const zQ = {
      open: () => Promise.reject(new Error(Tf.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function pQ() {
      return Pe.e(81).then((() => Pe(66027)))
    }

    function cQ(ee) {
      (0, Tf.g)({
        text: ee,
        type: "Error"
      })
    }
    class jQ {
      constructor(ee) {
        this.deps = ee, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Me,
          api: Be,
          core: fe
        } = ee, Ee = () => ee.memory().buffer, Ne = () => Me.isStopped ? null : Me.rings.cmd, Qe = qQ(Me, ((ee, Me) => fe.lNe(ee, Me)), 0), Fe = () => fe.HNe();
        let ge = null;
        this.replay = new rQ({
          core: {
            YNe: qQ(Me, (ee => fe.YNe(ee)), -1),
            lNe: Qe,
            HNe: Fe,
            WNe: qQ(Me, (ee => {
              fe.WNe(ee)
            }), void 0)
          },
          coreBuffer: Ee,
          load: async () => (ge = await Pe.e(82).then((() => Pe(66032))), ge.loadReplayModule()),
          unload: () => {
            var ee;
            null === (ee = ge) || void 0 === ee || ee.unloadReplayModule()
          },
          markTrapped: ee => ge ? ge.markReplayTrapped(ee) : new Error(String(ee)),
          staleOr: (Me, Pe, Be) => ee.staleOr(TQ, Me, Pe, Be),
          crash: Me => {
            ee.reportFault(TQ, Me)
          }
        });
        let Ue = null;
        this.recorder = new nN({
          core: {
            GNe: qQ(Me, (ee => fe.GNe(ee)), 0),
            VNe: qQ(Me, (ee => fe.VNe(ee)), 0),
            lNe: Qe,
            HNe: Fe
          },
          coreCommand: (ee, Me) => {
            var Pe, Be;
            return null !== (Pe = null === (Be = Ne()) || void 0 === Be ? void 0 : Be.writeCmd(ee, 0, Me)) && void 0 !== Pe && Pe
          },
          coreBuffer: Ee,
          load: async () => (Ue = await pQ(), Ue.loadRecorderModule()),
          prefetch: () => {
            pQ().then((ee => ee.prefetchRecorderModule())).catch((ee => {
              console.warn(`${yQ} the recorder module didn't prefetch, so a save loads it:`, ee)
            }))
          },
          unload: () => {
            var ee;
            null === (ee = Ue) || void 0 === ee || ee.unloadRecorderModule()
          },
          markTrapped: ee => Ue ? Ue.markRecorderTrapped(ee) : new Error(String(ee)),
          memoryBytes: () => {
            var ee, Me;
            return null !== (ee = null === (Me = Ue) || void 0 === Me ? void 0 : Me.recorderMemoryBytes()) && void 0 !== ee ? ee : 0
          },
          staleOr: (Me, Pe) => ee.staleOr(xQ, Me, Pe),
          crash: Me => {
            ee.reportFault(xQ, Me)
          },
          allowed: () => !0 === ee.options.get("canRecordReplays"),
          failed: ee => {
            this.runtime.recorder.stopped(), cQ(ee)
          },
          events: (ee, Me) => {
            this.runtime.recorderEvents(ee, Me)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: cQ,
          unixNow: () => Date.now()
        });
        const Ke = new hf({
          core: {
            EQe: qQ(Me, (ee => fe.EQe(ee)), 0),
            LNe: qQ(Me, (() => {
              fe.LNe()
            }), void 0),
            BR: qQ(Me, (() => fe.BR()), 0),
            TNe: qQ(Me, (() => fe.TNe()), 0)
          },
          buffer: Ee,
          apiView: () => Be.apiView,
          cmd: Ne,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new MQ({
          api: Be,
          cmd: Ne,
          loadHook: eQ,
          onError: ee => {
            console.warn(`${yQ} the recorded game's replay hooks:`, ee)
          }
        });
        const ke = new QE({
          client: Ke,
          buffer: Ee,
          setHoldDraws: ee => {
            Me.setHoldDraws(ee)
          },
          notify: Tf.g,
          onRecorderState: () => {
            var ee;
            null === (ee = (0, Hf.g)()) || void 0 === ee || ee.recorderChanged()
          },
          onViewerChange: () => {
            var ee;
            null === (ee = (0, Hf.g)()) || void 0 === ee || ee.viewerChanged()
          },
          onReplayOption: Me => {
            ! function(ee, Me) {
              var Pe, Be;
              const fe = gB.pb[Me.key];
              if (void 0 === fe) return;
              let Ee = null !== (Pe = Me.value) && void 0 !== Pe ? Pe : JSON.parse(JSON.stringify(null !== (Be = wQ.c[fe]) && void 0 !== Be ? Be : null));
              if (null !== Me.value && Me.key < gB.Rb.Environment && "string" === typeof Ee) try {
                Ee = JSON.parse(Ee)
              } catch (Ne) {
                return void console.warn(`${XQ} a replay's ${fe} isn't JSON`, Ne)
              }
              ee.applyNewClientOptions({
                [fe]: Ee
              })
            }(ee.options, Me)
          },
          onReplayUiEvent: VQ,
          onReplayOpened: Me => {
            this.entityHooks.opened((0, Ae.Sb)(Me)), ee.replayShaderPack(Me)
          },
          meshPending: () => {
            var ee, Pe;
            return null !== (ee = null === (Pe = Me.lastHeader) || void 0 === Pe ? void 0 : Pe.renderPending) && void 0 !== ee ? ee : 0
          },
          viewerOpen: xf.c,
          download: ee => {
            (0, Wf.l)(ee)
          },
          canDownload: Wf.h
        });
        this.runtime = ke, Be.replay = ke.sink, (0, Hf.t)(ke);
        const ie = new kE({
          live: () => {
            var ee;
            return !Me.isStopped && !0 === (null === (ee = ke.currentViewer) || void 0 === ee ? void 0 : ee.inPlayback)
          },
          cmd: Ne,
          dragScale: rE
        });
        this.freecam = ie, (0, Hf.q)(ie), this.recordedOptions = function(ee, Me) {
          const Pe = gB.pb,
            Be = Pe.map(((Pe, Be) => Me.subscribe(Pe, (Me => {
              ee.setOption(Be, Me)
            }))));
          return {
            sendAll() {
              ee.setAllOptions(Pe.map((ee => Me.get(ee))))
            },
            stop() {
              for (const ee of Be) ee()
            }
          }
        }(ke.recorder, ee.options), this.stops = [(0, ZB.k)((ee => {
          ie.flush();
          try {
            this.replay.beforeFrame(ee)
          } catch (Me) {
            this.deps.reportFault("replayFrame", Me)
          }
        })), (0, ZB.u)(((ee, Me) => {
          try {
            this.recorder.afterFrame(), Me && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Pe) {
            this.deps.reportFault("recorderFrame", Pe)
          }
          try {
            ke.afterFrame(ee)
          } catch (Pe) {
            this.deps.reportFault("replayRuntime", Pe)
          }
        })), YQ(ke), () => {
          this.recordedOptions.stop()
        }, WQ(ke.recorder), (0, UE.k)((ee => {
          let {
            action: Me,
            down: Pe
          } = ee;
          var Be;
          Pe && (null === (Be = (0, Hf.g)()) || void 0 === Be || Be.keyDown(Me))
        }))];
        const de = () => {
          const ee = ke.currentViewer;
          return !0 === (null === ee || void 0 === ee ? void 0 : ee.isOpen) ? ee : null
        };
        (0, Yf.f)({
          open: (ee, Me) => this.open(ee, Me),
          replayKey: () => {
            var ee, Me;
            return null !== (ee = null === (Me = de()) || void 0 === Me ? void 0 : Me.id) && void 0 !== ee ? ee : null
          },
          maxBytes: HQ,
          saveRefusal: () => {
            var ee, Me;
            return null !== (ee = null === (Me = de()) || void 0 === Me ? void 0 : Me.saveRefusal) && void 0 !== ee ? ee : null
          },
          encode: () => {
            var ee, Me;
            return null !== (ee = null === (Me = de()) || void 0 === Me ? void 0 : Me.save()) && void 0 !== ee ? ee : Promise.resolve(null)
          },
          fileHandle: () => {
            var ee, Me;
            return null !== (ee = null === (Me = ke.currentViewer) || void 0 === Me ? void 0 : Me.fileHandle) && void 0 !== ee ? ee : null
          },
          markSaved: (ee, Me) => {
            var Pe;
            null === (Pe = ke.currentViewer) || void 0 === Pe || Pe.markSaved(ee, Me)
          }
        })
      }
      netEvent(ee) {
        if ("connection" === ee.type)
          if (ee.phase === ke.x.Activated) {
            this.activeConn = ee.conn;
            const Me = this.deps.sessionInfo(ee.conn);
            null !== Me && (this.runtime.activated({
              lobbyType: (0, ae.s)(Me.lobbyName),
              gameNameWithVariation: Me.gameNameWithVariation,
              lobbyName: Me.lobbyName
            }), this.recordedOptions.sendAll())
          } else ee.phase !== ke.x.Left && ee.phase !== ke.x.Closed || ee.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ee of this.stops) ee();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Hf.m)() === this.runtime && (0, Hf.t)(null), (0, Hf.k)() === this.freecam && (0, Hf.q)(null), (0, Yf.f)(zQ), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ee, Me) {
        const {
          running: Pe
        } = this.deps;
        if (Pe.isStopped) throw new Error(Tf.b.coreStopped.text);
        if (ee.byteLength > HQ) throw new Error(Tf.b.cantOpen.text);
        let Be;
        try {
          Be = await async function(ee) {
            const Me = await ee.loadViewer();
            return Me.inPlayback || (0, ZB.G)().leaveGame(null), Me
          }(this.runtime)
        } catch (fe) {
          throw console.warn(`${yQ} the replay viewer didn't load`, fe), new Error(Tf.b.viewerLoadFailed.text)
        }
        if (Pe.isStopped) throw new Error(Tf.b.coreStopped.text);
        await Be.open(ee, Me)
      }
    }
    var sQ = Pe(38428),
      hQ = Pe(38531),
      tQ = Pe(43779),
      eF = Pe(43808),
      MF = Pe(2614);
    const PF = [1e3, 3e3, 9e3];
    class BF {
      constructor(ee) {
        this.host = ee, this.sets = new Map, this.table = [], this.generation = 0, this.Jd = !1
      }
      onEvent(ee) {
        const Me = function(ee) {
          if (ee.byteLength !== ke.gd) return null;
          const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
          return {
            want: Me.getUint16(0, !0),
            release: Me.getUint16(2, !0)
          }
        }(ee);
        Me && !this.Jd && (Me.release !== ke.jd && this.release(Me.release), Me.want !== ke.jd && this.want(Me.want))
      }
      reset(ee) {
        if (!this.Jd) {
          for (const [ee, Me] of this.sets) "ready" === Me.state && this.releaseAll(Me.distinct), this.sets.delete(ee);
          this.table = ee, this.generation++
        }
      }
      dispose() {
        if (this.Jd) return;
        this.Jd = !0, this.generation++, this.table = [];
        const ee = [...this.sets.values()];
        this.sets.clear();
        let Me = null;
        for (const Be of ee)
          for (const ee of "ready" === Be.state ? Be.distinct : []) try {
            this.host.TEe(ee)
          } catch (Pe) {
            Me ??= {
              error: Pe
            }
          }
        if (Me) throw Me.error
      }
      isReady(ee) {
        var Me;
        return "ready" === (null === (Me = this.sets.get(ee)) || void 0 === Me ? void 0 : Me.state)
      }
      want(ee) {
        const Me = this.sets.get(ee);
        if ("loading" === (null === Me || void 0 === Me ? void 0 : Me.state)) return Me.wanted = !0, void this.capAnswer(ee, Me);
        if ("ready" === (null === Me || void 0 === Me ? void 0 : Me.state)) return void this.host.sendReady(EF(ee, Me.images, Me.size));
        const Pe = this.table[ee];
        if (!Pe || 1 !== Pe.urls.length && Pe.urls.length !== gB.ec.CubeFaces) return this.host.sendReady(NF(ee)), void this.host.onLoadFailed(ee, "", new Error(`no image set ${ee}`));
        const Be = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ee, Be), this.load(ee, Pe, Be, this.generation, 0), this.capAnswer(ee, Be)
      }
      capAnswer(ee, Me) {
        this.host.wait(4e3, (() => {
          this.sets.get(ee) === Me && Me.wanted && this.host.sendReady(NF(ee))
        }))
      }
      load(ee, Me, Pe, Be, fe) {
        const Ee = [...new Set(Me.urls)];
        Promise.allSettled(Ee.map((ee => this.host.loadImage(ee, Me.orientation)))).then((Ne => {
          const Qe = Ne.flatMap((ee => "fulfilled" === ee.status ? [ee.value] : [])),
            Fe = Be === this.generation && this.sets.get(ee) === Pe,
            ge = Ne.findIndex((ee => "rejected" === ee.status));
          if (!Fe || !Pe.wanted) return this.Jd ? void this.releaseAfterDispose(Qe.map(fF)) : (this.releaseAll(Qe.map(fF)), void(Fe && this.sets.delete(ee)));
          ge < 0 ? this.loaded(ee, Me, Ee, Qe) : (this.releaseAll(Qe.map(fF)), this.host.sendReady(NF(ee)), fe < PF.length ? this.host.wait(PF[fe], (() => {
            Be === this.generation && this.sets.get(ee) === Pe && (Pe.wanted ? this.load(ee, Me, Pe, Be, fe + 1) : this.sets.delete(ee))
          })) : (this.sets.delete(ee), this.host.onLoadFailed(ee, Ee[ge], Ne[ge].reason)))
        }))
      }
      loaded(ee, Me, Pe, Be) {
        const [fe] = Be, Ee = [fe.width, fe.height], Ne = Be.every((ee => ee.width === Ee[0] && ee.height === Ee[1])), Qe = Me.urls.length === gB.ec.CubeFaces;
        if (!Ne || Ee[0] <= 0 || Ee[1] <= 0 || Ee[0] > 65535 || Ee[1] > 65535 || Qe && Ee[0] !== Ee[1]) {
          this.releaseAll(Be.map(fF)), this.sets.delete(ee), this.host.sendReady(NF(ee));
          const Pe = Be.map((ee => `${ee.width}x${ee.height}`));
          return void this.host.onLoadFailed(ee, Me.urls[0], new Error(`set ${ee}'s images can't make its texture: ${Pe.join(", ")}`))
        }
        const Fe = Me.urls.map((ee => Be[Pe.indexOf(ee)].id)),
          ge = Be.map(fF);
        this.sets.set(ee, {
          state: "ready",
          images: Fe,
          distinct: ge,
          size: Ee
        }), this.host.sendReady(EF(ee, Fe, Ee))
      }
      release(ee) {
        const Me = this.sets.get(ee);
        "loading" === (null === Me || void 0 === Me ? void 0 : Me.state) ? Me.wanted = !1: "ready" === (null === Me || void 0 === Me ? void 0 : Me.state) && (this.releaseAll(Me.distinct), this.sets.delete(ee))
      }
      releaseAll(ee) {
        for (const Me of ee) this.host.TEe(Me)
      }
      releaseAfterDispose(ee) {
        for (const Me of ee) try {
          this.host.TEe(Me)
        } catch {}
      }
    }

    function fF(ee) {
      return ee.id
    }

    function EF(ee, Me, Pe) {
      const Be = new Uint8Array(gB.ec.SkyImagesReadyBytes),
        fe = new DataView(Be.buffer);
      return fe.setUint16(0, ee, !0), fe.setUint16(2, Me.length, !0), fe.setUint16(4, Pe[0], !0), fe.setUint16(6, Pe[1], !0), Me.slice(0, gB.ec.CubeFaces).forEach(((ee, Me) => {
        fe.setUint32(8 + 4 * Me, ee, !0)
      })), Be
    }

    function NF(ee) {
      const Me = new Uint8Array(gB.ec.SkyImagesReadyBytes),
        Pe = new DataView(Me.buffer);
      return Pe.setUint16(0, ee, !0), Pe.setUint16(2, gB.ec.Failed, !0), Me
    }
    let QF = Promise.resolve();
    async function FF(ee, Me) {
      let Pe;
      try {
        Pe = await (0, MF.C)(ee)
      } catch (Ee) {
        throw new tQ.c("fetch", ee, {
          cause: Ee
        })
      }
      const Be = QF.then((() => async function(ee, Me) {
        const Pe = new Blob([ee.slice()]);
        let Be = await createImageBitmap(Pe, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Me
        });
        const fe = 1024 / Math.max(Be.width, Be.height);
        if (fe < 1) {
          const ee = Be;
          try {
            Be = await createImageBitmap(ee, {
              resizeWidth: Math.max(1, Math.round(ee.width * fe)),
              resizeHeight: Math.max(1, Math.round(ee.height * fe)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ee.close()
          }
        }
        return Be
      }(Pe, Me)));
      let fe;
      QF = Be.catch((() => {}));
      try {
        fe = await Be
      } catch (Ee) {
        throw new tQ.c("decode", ee, {
          cause: Ee
        })
      }
      return {
        id: (0, tQ.r)(fe),
        width: fe.width,
        height: fe.height
      }
    }
    var gF = Pe(2535),
      UF = Pe(35864),
      KF = Pe(41809);
    const kF = gF.c.length,
      iF = new Set([...gF.c, "earth"]);

    function dF(ee) {
      const Me = [],
        Pe = [],
        Be = (ee, Be) => {
          if ("custom" === Be.type) {
            Pe.push({
              id: ee,
              kind: gB.ec.KindCustom,
              set: Me.length,
              earth: null
            });
            const fe = [Be.px, Be.py, Be.pz, Be.nx, Be.ny, Be.nz];
            Me.push({
              urls: (0, KF.f)(fe),
              orientation: "none"
            })
          } else Pe.push({
            id: ee,
            kind: gB.ec.KindEarth,
            set: 0,
            earth: Be
          })
        };
      gF.c.forEach(((Me, Pe) => {
        var fe;
        Be(Pe, null !== (fe = mF(ee[Me])) && void 0 !== fe ? fe : UF.q[Me])
      }));
      const fe = mF(ee.earth);
      "earth" === (null === fe || void 0 === fe ? void 0 : fe.type) && Be(kF, fe);
      const Ee = new TextEncoder,
        Ne = [],
        Qe = [];
      for (const [ie, de] of Object.entries(ee)) {
        const ee = iF.has(ie) ? null : mF(de);
        if (null === ee) continue;
        const Me = Ee.encode(ie);
        Me.length > 255 ? Qe.push(`Ignoring texture pack skybox ${ie}, whose name is over 255 bytes`) : Ne.length === gB.ec.MaxAdded ? Qe.push(`Ignoring texture pack skybox ${ie}, past the ${gB.ec.MaxAdded} skies a pack can add`) : (Ne.push(Me), Be(gB.ec.AddedId, ee))
      }
      const Fe = Me.length;
      Me.push({
        urls: UF.h.map((ee => UF.j + ee)),
        orientation: "none"
      }), Me.push({
        urls: [UF.m],
        orientation: "flipY"
      }), Me.push({
        urls: [UF.e],
        orientation: "flipY"
      });
      const ge = gB.ec.SkyTableHeaderBytes + Pe.length * gB.ec.SkyTableEntryBytes,
        Ue = new Uint8Array(ge + Ne.reduce(((ee, Me) => ee + 1 + Me.length), 0)),
        Ke = new DataView(Ue.buffer);
      Ke.setUint16(0, Fe, !0), Ke.setUint16(2, Fe + 1, !0), Ke.setUint16(4, Fe + 2, !0), Ke.setUint16(6, Pe.length, !0), Pe.forEach(((ee, Me) => {
        const Pe = gB.ec.SkyTableHeaderBytes + Me * gB.ec.SkyTableEntryBytes;
        Ke.setUint16(Pe, ee.id, !0), Ke.setUint8(Pe + 2, ee.kind);
        const Be = Pe + 4;
        ee.earth ? function(ee, Me, Pe) {
          const Be = ee;
          let fe = 0,
            Ee = 0;
          for (const [Ne, Qe] of OF) {
            const ee = Be[Ne];
            "number" === typeof ee && Number.isFinite(ee) && (Me.setFloat32(Pe + 4 * Qe, ee, !0), fe |= 1 << Qe)
          }
          for (const [Ne, Qe, Fe] of RF) {
            const ee = Be[Ne];
            Array.isArray(ee) && 3 === ee.length && ee.every((ee => "number" === typeof ee && Number.isFinite(ee))) && (ee.forEach(((ee, Be) => {
              Me.setFloat32(Pe + Fe + 4 * Be, ee, !0)
            })), fe |= Qe)
          }
          uF.forEach(((ee, Ee) => {
            let [Ne, Qe] = ee;
            const Fe = Be[Ne];
            "number" === typeof Fe && Number.isFinite(Fe) && (Me.setFloat32(Pe + gB.r.CameraOffsetAt + 4 * Ee, Fe, !0), fe |= Qe)
          }));
          for (const [Ne, Qe] of ZF) {
            const ee = Be[Ne];
            null !== ee && void 0 !== ee && (fe |= Qe, ee && (Ee |= Qe >>> 14))
          }
          Me.setUint32(Pe + gB.r.PresentAt, fe, !0), Me.setUint8(Pe + gB.r.FlagsAt, Ee)
        }(ee.earth, Ke, Be) : Ke.setUint16(Be, ee.set, !0)
      }));
      let ke = ge;
      for (const ie of Ne) Ue[ke] = ie.length, Ue.set(ie, ke + 1), ke += 1 + ie.length;
      return {
        payload: Ue,
        sets: Me,
        leftOut: Qe
      }
    }

    function mF(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Me = ee;
      if ("earth" === Me.type) return ee;
      return "custom" === Me.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ee => {
        const Pe = Me[ee];
        return "string" === typeof Pe && Pe.length > 0
      })) ? ee : null
    }
    const OF = [
        ["inclination", gB.r.Inclination],
        ["turbidity", gB.r.Turbidity],
        ["luminance", gB.r.Luminance],
        ["rayleigh", gB.r.Rayleigh],
        ["mieCoefficient", gB.r.MieCoefficient],
        ["mieDirectionalG", gB.r.MieDirectionalG],
        ["distance", gB.r.Distance],
        ["azimuth", gB.r.Azimuth]
      ],
      RF = [
        ["sunPosition", gB.r.SunPosition, gB.r.SunPositionAt],
        ["up", gB.r.Up, gB.r.UpAt],
        ["vertexTint", gB.r.VertexTint, gB.r.VertexTintAt]
      ],
      uF = [
        ["xCameraOffset", gB.r.CameraOffsetX],
        ["yCameraOffset", gB.r.CameraOffsetY],
        ["zCameraOffset", gB.r.CameraOffsetZ]
      ],
      ZF = [
        ["useSunPosition", gB.r.UseSunPosition],
        ["dithering", gB.r.Dithering],
        ["infiniteDistance", gB.r.InfiniteDistance]
      ];

    function SF(ee, Me, Pe) {
      const Be = new IF({
        writeCmd: ee,
        warn: Me,
        followPack: rF(Pe, Me)
      });
      return Be.start(), Be
    }

    function rF(ee, Me) {
      return Pe => {
        let Be = () => {};
        const fe = ee((ee => {
          Be(), Be = () => {}, null !== ee ? Be = ee.subscribe((ee => {
            Pe(function(ee, Me, Pe) {
              if ("object" !== typeof ee || null === ee) return null;
              const Be = ee.skyBoxes;
              if ("object" !== typeof Be || null === Be) return null;
              if ("player" === Me) return Be;
              return Object.fromEntries(Object.entries(Be).filter((ee => {
                let [Me, Be] = ee;
                return !! function(ee) {
                  if ("object" !== typeof ee || null === ee) return !1;
                  return "earth" === ee.type || Object.entries(ee).every((ee => {
                    let [Me, Pe] = ee;
                    return "type" === Me || ("" === (Be = Pe) || null !== function(ee) {
                      var Me, Pe, Be;
                      return "string" !== typeof ee ? null : null !== (Me = null === (Pe = DF.exec(ee)) || void 0 === Pe || null === (Be = Pe.groups) || void 0 === Be ? void 0 : Be.base64) && void 0 !== Me ? Me : null
                    }(Be));
                    var Be
                  }))
                }(Be) || (Pe(`Ignoring texture pack skybox ${Me}, whose faces are not all data URLs`, null), !1)
              })))
            }(ee.pack, null === ee.gameSource ? "player" : "customGame", Me))
          })) : Pe(null)
        }));
        return () => {
          fe(), Be()
        }
      }
    }
    class IF {
      constructor(ee) {
        var Me, Pe, Be;
        this.host = ee, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Jd = !1, this.wait = null !== (Me = ee.wait) && void 0 !== Me ? Me : (ee, Me) => {
          setTimeout(Me, ee)
        }, this.loader = new BF({
          loadImage: null !== (Pe = ee.loadImage) && void 0 !== Pe ? Pe : FF,
          TEe: null !== (Be = ee.TEe) && void 0 !== Be ? Be : tQ.u,
          sendReady: ee => {
            this.queue.push({
              kind: gB.ec.SkyImagesReady,
              payload: ee
            })
          },
          onLoadFailed: (Me, Pe, Be) => {
            ee.warn(`sky image set ${Me} (${Pe}) didn't load: the last sky stays`, Be)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(eF.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ee => {
          this.write(null !== ee && void 0 !== ee ? ee : {})
        }))
      }
      onEvent(ee) {
        this.loader.onEvent(ee)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ee = 0;
        for (; ee < this.queue.length && this.host.writeCmd(this.queue[ee].kind, 0, this.queue[ee].payload);) ee++;
        ee > 0 && this.queue.splice(0, ee)
      }
      dispose() {
        this.Jd = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ee) {
        if (this.Jd) return;
        const Me = dF(ee);
        if (!(this.written && (Pe = this.written, Be = Me, Pe.payload.length === Be.payload.length && Pe.payload.every(((ee, Me) => ee === Be.payload[Me])) && Pe.sets.length === Be.sets.length && Pe.sets.every(((ee, Me) => {
            const Pe = Be.sets[Me];
            return ee.orientation === Pe.orientation && ee.urls.length === Pe.urls.length && ee.urls.every(((ee, Me) => ee === Pe.urls[Me]))
          }))))) {
          var Pe, Be;
          for (const ee of Me.leftOut) this.host.warn(ee, null);
          this.written = Me, this.loader.reset(Me.sets), this.queue = this.queue.filter((ee => ee.kind !== gB.ec.SkyImagesReady)), this.queue.push({
            kind: gB.ec.SkyTable,
            payload: Me.payload
          })
        }
      }
    }
    const DF = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var bF = Pe(3106),
      vF = Pe(3103),
      nF = Pe(290),
      AF = Pe(205),
      aF = Pe(4093),
      oF = Pe(4100),
      wF = Pe(266),
      JF = Pe(270),
      XF = Pe(4164),
      lF = Pe(4190),
      GF = Pe(4195),
      VF = Pe(126),
      yF = Pe(4274),
      LF = Pe(4268),
      CF = Pe(333),
      WF = Pe(4050),
      YF = Pe(38781),
      TF = Pe(1560);
    class xF {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, gE.j)(GB.L, (ee => {
          this.onReply((0, FE.g)(GB.L, ee), performance.now())
        }))
      }
      onFrame(ee, Me) {
        null === this.id ? this.id = ee : ee !== this.id && (this.id = ee, this.sentMs = document.hidden ? null : Me)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ee, Me) {
        ee === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Me - this.sentMs), (0, TF.h)(this.roundTripMs, Me), this.sentMs = null)
      }
      take() {
        const ee = this.roundTripMs;
        return this.roundTripMs = null, ee
      }
      stop() {
        this.stopReplies()
      }
    }
    class HF {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ee, Me, Pe, Be) {
        const fe = ee - this.sampled >>> 0,
          Ee = Me - this.timed >>> 0,
          Ne = Pe - this.frameUs >>> 0,
          Qe = this.primed;
        return this.sampled = ee, this.timed = Me, this.frameUs = Pe, this.primed = !0, !(!Qe || fe > 64 || Ee > 64) && (Be && Ne <= 1e6 * Ee && (this.windowTimed += Ee, this.windowUs += Ne), Be && fe > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ee = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ee,
          submitToDoneMs: null
        }
      }
    }
    const qF = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class zF {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ee, Me) {
        const Pe = Math.min(4096, this.count + Me);
        this.samples.fill(ee, this.count, Pe), this.count = Pe
      }
      clear() {
        this.count = 0
      }
      take() {
        const ee = this.count;
        if (this.count = 0, ee < 30) return qF;
        const Me = this.samples.subarray(0, ee).sort(),
          Pe = Pe => Me[Math.min(ee - 1, Math.floor(Pe * ee))];
        return {
          lagP50Ms: Pe(.5),
          lagP90Ms: Pe(.9)
        }
      }
    }
    class pF {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new zF
      }
      onFrame(ee, Me) {
        const Pe = ee.headerWord(gB.D.Pacing),
          Be = ee.headerWord(gB.D.PacingLagUs),
          fe = (Pe >>> gB.Y.LagsShift) - (this.word >>> gB.Y.LagsShift) & gB.Y.CountMask,
          Ee = fe > 0 ? (Be - this.lagUs >>> 0) / fe / 1e3 : 0,
          Ne = this.primed && fe <= 64 && Ee <= 6e4;
        this.word = Pe, this.lagUs = Be, this.primed = !0, Ne && Me && fe > 0 && 0 !== (Pe & gB.Y.Defaulted) && this.lags.add(Ee, fe)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(ee) {
        return ee ? this.lags.take() : (this.lags.clear(), qF)
      }
    }
    var cF = Pe(4160),
      jF = Pe(36032),
      sF = Pe(4166),
      hF = Pe(43705),
      tF = Pe(36029),
      eg = Pe(4109),
      Mg = Pe(4169);
    const Pg = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      ios_27: !1,
      few_wasm_memories: !1,
      no_webgpu_api: !1,
      no_adapter: !0,
      compatibility_held: !0,
      software_adapter: !0,
      adapter_error: !0,
      load_failed: !0,
      start_no_adapter: !0,
      device_failed: !0,
      start_failed: !0,
      _unloaded: null
    };

    function Bg(ee) {
      return new fg(ee)
    }
    class fg {
      constructor(ee) {
        this.shell = ee, this.tracker = new oF.e, this.gpu = new HF, this.pacing = new pF, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new xF, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new cF.d(this.tracker, ((ee, Me, Pe, Be) => {
          this.shell.mainStalled(ee, Me, Pe, Be)
        }), (ee => this.shell.Sy(ee))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, jF.c)(ee.backend, ee.canvas, ee.adapterVendor), this.tracker.start((() => !ee.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, eg.e)("wasm", (() => {
          const {
            n: Me,
            sampleCount: Pe
          } = (0, hF.d)();
          return `${ee.backend}, quality steps aim at up to ${Mg.c.target.maxFps} fps, pixel n ${Me}, msaa ${Pe}`
        }), (Me => {
          Me.setLoadCounts(ee.readLoadCounts), this.frameDebug = Me
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(ee) {
        var Me;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(ee), null === (Me = this.frameDebug) || void 0 === Me || Me.animationFrame()
      }
      sendsWent(ee, Me, Pe) {
        this.ping.onFrame(ee.headerWord(gB.D.PingSent), Me), this.sendsStartMs = Me, this.sendsEndMs = Pe
      }
      frameRan(ee, Me, Pe, Be) {
        var fe;
        this.ping.onFrame(ee.headerWord(gB.D.PingSent), Pe);
        const Ee = this.tracker;
        this.pacing.onFrame(ee, Ee.isSampling());
        const Ne = ee.headerWord(gB.D.TickUs) / 1e3 + (0, ZB.K)();
        var Qe;
        (Ee.JI(Ne), null === (fe = this.frameDebug) || void 0 === fe || fe.wasmFrame(ee, Me, Pe, Be, Ee.isSampling(), Ne), null !== this.game) && (null === (Qe = this.frameDebug) || void 0 === Qe || Qe.inGame());
        const Fe = this.sendsStartMs >= Me ? this.sendsEndMs - this.sendsStartMs : 0,
          ge = Math.max(0, Pe - Me - Ne - Fe);
        if ("drawn" !== Be) return void("paced" === Be ? (this.pacedCpuMs += ge, this.mainStall.paced()) : "skipped" === Be && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Me), Ee.onFrameStart(Me);
        this.gpu.onFrame(ee.headerWord(gB.D.GpuSampled), ee.headerWord(gB.D.GpuTimed), ee.headerWord(gB.D.GpuFrameUs), Ee.isSampling()) && Ee.onGpuSampleStarted(), Ee.onFrameCpu(ge + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Me)
      }
      framePaced() {
        var ee;
        this.mainStall.paced(), null === (ee = this.frameDebug) || void 0 === ee || ee.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const ee of this.timers) clearInterval(ee);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ee = this.shell.joinedGame();
        if (ee !== this.game) {
          var Me;
          if (this.game = ee, null !== ee) null === (Me = this.frameDebug) || void 0 === Me || Me.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== ee
      }
      countFpsFrame(ee) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ee
        }
        this.fpsFrames++;
        const Me = ee - this.fpsSpanStartMs;
        if (!(Me < GF.c)) {
          if (!document.hidden) {
            const Pe = 1e3 * this.fpsFrames / Me;
            this.firstSpanFps ??= Pe, this.initialFps = this.firstSpanFps, this.fpsOverTime = Pe, (0, TF.g)(Pe, ee)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ee
        }
      }
      flush() {
        const ee = this.followGame(),
          {
            cpuFrameMs: Me,
            refreshHz: Pe,
            cpuBottleneck: fe,
            frameIntervalCv: Ee,
            ...Ne
          } = this.tracker.snapshotAndReset(),
          Qe = this.shell.inGame(),
          Fe = Qe && this.inGameAtLastFlush,
          ge = Fe ? Ne : (0, aF.e)(Ne),
          Ue = this.pacing.snapshotAndReset(Fe);
        if (this.inGameAtLastFlush = Qe, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !ee || !this.shell.canSend()) return;
        const Ke = performance.now(),
          ie = (0, lF.t)((0, lF.r)(Ke), this.unsentPage),
          me = function(ee, Me, Pe, fe, Ee, Ne, Qe, Fe) {
            var ge, Ue, Ke, ke, ie;
            const de = {},
              {
                canvas: me
              } = ee,
              Oe = (0, XF.h)({
                refreshHz: Me.refreshHz,
                msaa: ee.msaa(),
                autoMsaaOff: (0, tF.b)()
              });
            for (const Re of (0, vF.f)()) {
              const ue = Re.name;
              let Ze;
              if ((0, nF._)(ue)) Ze = (0, lF.e)(ue);
              else if ((0, lF.k)(ue)) Ze = Fe[ue];
              else if ((0, XF.l)(ue)) Ze = Oe[ue];
              else switch (ue) {
                case "fps":
                  Ze = fe;
                  break;
                case "WQ":
                  Ze = Ee;
                  break;
                case "zQ":
                  Ze = (0, sF.z)((0, hF.d)().n);
                  break;
                case "pQ":
                  Ze = Math.max(me.width, me.height);
                  break;
                case "cQ":
                  Ze = Math.min(me.width, me.height);
                  break;
                case "jQ":
                  Ze = navigator.hardwareConcurrency || null;
                  break;
                case "sQ":
                  Ze = (0, OE.getWebGpuSupported)();
                  break;
                case "hQ":
                  Ze = null === ee.fallbackReason ? null : Pg[ee.fallbackReason];
                  break;
                case "tQ":
                  Ze = Me.cpuFrameMs;
                  break;
                case "eF":
                  Ze = Me.refreshHz;
                  break;
                case "MF":
                  Ze = Me.cpuBottleneck;
                  break;
                case "PF":
                  Ze = Me.frameIntervalCv;
                  break;
                case "BF":
                  Ze = Me.frameMs;
                  break;
                case "fF":
                  Ze = Me.tickMs;
                  break;
                case "UF":
                  Ze = Me.mainBusyShare;
                  break;
                case "KF":
                  Ze = Me.mainProbeDelayMs;
                  break;
                case "EF":
                  Ze = Me.longAnimationFramesPerMin;
                  break;
                case "NF":
                  Ze = Me.longAnimationFrameTimeShare;
                  break;
                case "QF":
                  Ze = Me.longAnimationFrameScriptShare;
                  break;
                case "FF":
                  Ze = Me.framesOver50msPerMin;
                  break;
                case "gF":
                  Ze = Me.framesOver100msPerMin;
                  break;
                case "kF":
                  Ze = Me.gpuPassMs;
                  break;
                case "iF":
                  Ze = Me.gpuSubmitToDoneMs;
                  break;
                case "dF":
                  Ze = Pe.lagP50Ms;
                  break;
                case "mF":
                  Ze = Pe.lagP90Ms;
                  break;
                case "aF":
                  Ze = (0, bF.j)(Ne);
                  break;
                case "qQ":
                  Ze = Qe;
                  break;
                case "RF":
                case "uF":
                case "ZF":
                case "SF":
                case "rF":
                case "IF":
                case "DF":
                case "bF":
                case "vF":
                case "nF":
                case "AF":
                case "oF":
                case "wF":
                case "JF":
                case "XF":
                  Ze = null;
                  break;
                case "pF":
                  Ze = (0, OE.getPlatformType)();
                  break;
                case "cF":
                  Ze = (0, OE.getGpuVendor)();
                  break;
                case "jF":
                  Ze = YF.e[ee.backend];
                  break;
                case "sF":
                  Ze = (0, VF.b)();
                  break;
                case "hF":
                  Ze = (0, OE.getOperatingSystem)();
                  break;
                case "tF":
                  Ze = (0, OE.getTrafficSource)();
                  break;
                case "Mg":
                  Ze = null !== (ge = Be.d.get("gameEntrySource")) && void 0 !== ge ? ge : AF.c;
                  break;
                case "Pg":
                  Ze = null !== (Ue = Me.frameLimiter) && void 0 !== Ue ? Ue : AF.c;
                  break;
                case "Bg":
                  Ze = (0, wF.i)();
                  break;
                case "fg":
                  Ze = null !== (Ke = (0, JF.b)()) && void 0 !== Ke ? Ke : AF.c;
                  break;
                case "Eg":
                  Ze = (0, wF.d)(me.width, me.height);
                  break;
                case "Ng":
                  Ze = (0, vF.g)(-(new Date).getTimezoneOffset());
                  break;
                case "ig":
                  Ze = null !== (ke = ee.fallbackReason) && void 0 !== ke ? ke : AF.c;
                  break;
                case "Og":
                  Ze = "ready";
                  break;
                case "Rg":
                  Ze = (0, OE.getSoftwareRenderer)();
                  break;
                case "Fg":
                  Ze = (0, yF.e)();
                  break;
                case "gg":
                  Ze = (0, LF.f)().replayState;
                  break;
                case "Ug":
                  Ze = (0, LF.f)().replaySelection;
                  break;
                case "Kg":
                  Ze = null !== ee.shaderPackReach() ? "true" : "false";
                  break;
                case "kg":
                  Ze = WF.shaderPackPage.presetLabel(null !== ee.shaderPackReach());
                  break;
                case "ug":
                  Ze = null !== (ie = ee.shaderPackReach()) && void 0 !== ie && ie.sceneDepth ? "true" : "false";
                  break;
                case "Zg": {
                  const Me = ee.shaderPackReach();
                  Ze = null !== Me && void 0 !== Me && Me.sunShadow ? "all" : null !== Me && void 0 !== Me && Me.airShadow ? "air" : "none";
                  break
                }
                case "Sg":
                  Ze = CF.D;
                  break;
                case "Ag":
                  Ze = (0, lF.l)();
                  break;
                case "Qg": {
                  const Me = ee.jm();
                  Ze = null === Me ? AF.c : String(Me);
                  break
                }
                case "dg":
                case "mg":
                  Ze = AF.c;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${ue}`)
              }
              if (void 0 === Ze) throw new Error(`Metric ${ue} has no value`);
              de[ue] = Ze
            }
            return de
          }(this.shell, {
            cpuFrameMs: Me,
            refreshHz: Pe,
            cpuBottleneck: fe,
            frameIntervalCv: Ee,
            ...ge
          }, Ue, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), ie);
        if (Oe = this.shell.writeCmd, Re = ke.fd, ue = function(ee) {
            const Me = (0, Ce.d)((0, gP.g)(ee)),
              Pe = new Uint8Array(de.Vd.BYTES + Me.length);
            return new DataView(Pe.buffer).setUint16(0, gP.c.AnalyticsUpdate, !0), Pe.set(Me, de.Vd.BYTES), Pe
          }(me), (0, QP.d)(), !Oe(de.q.Send, Re, ue)) return this.unsentPage = ie, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Oe, Re, ue;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, bF.f), (0, lF.o)(me, "wasm", Ke)
      }
    }
    var Eg = Pe(42391);

    function Ng(ee, Me, Pe) {
      const Be = new Map;
      return (0, Eg.c)(((ee, Pe, Be) => Me.bQ(ee, Pe, Be)), ((Me, Pe, fe) => {
        const Ee = `${Me},${Pe},${fe}`;
        return Be.has(Ee) || Be.set(Ee, (0, sM.b)(ee, Me, Pe, fe)), Be.get(Ee)
      }), Pe)
    }
    var Qg = Pe(42400),
      Fg = Pe(43698);

    function gg(ee) {
      const Me = null !== ee && 0 !== (de.y.playerFlags(ee.api.apiView, 0) & de.Gd.CursorAim);
      Me !== (0, Fg.r)() && (0, Fg.O)(Me, null !== ee)
    }

    function Ug(ee) {
      return (0, lB.b)(GB.F, ee)
    }
    var Kg = Pe(43842);
    const kg = new Ee.h((ee => Pe(53270)(`./${ee}/${ee}Client`)));
    let ig = null,
      dg = null;
    async function mg(ee) {
      ig ??= Pe.e(35).then((() => Pe(41731))).then((ee => {
        dg = ee.createDefaultClientPlugins
      }), (ee => {
        throw ig = null, ee
      })), await Promise.all([kg.load(ee), ig])
    }

    function Og(ee) {
      ee.load(new pM(Kf, new mf))
    }
    let Rg = !1;
    const ug = new WeakMap;

    function Zg(ee) {
      try {
        ee()
      } catch (Me) {
        console.error("[bloxd-wasm-client] a session-end step failed", Me)
      }
    }

    function Sg(ee, Me) {
      ! function() {
        var ee, Me;
        Qf.Howler.volume();
        const Pe = Qf.Howler;
        null === (ee = Pe._autoResume) || void 0 === ee || ee.call(Pe), null === (Me = Pe._autoSuspend) || void 0 === Me || Me.call(Pe)
      }();
      const Pe = new Se(Me.core, Me.memory, Me.audio);
      let Ee;
      try {
        Ee = new yf(Pe, Me.options)
      } catch (ke) {
        return ee.crash(Cf.J, ke), null
      }(0, Fe.c)(Lf(Pe, Ee));
      const Ue = new jQ({
        running: ee,
        api: Pe,
        core: Me.core,
        memory: Me.memory,
        staleOr: Me.staleOr,
        reportFault: Me.reportReplayFault,
        options: Me.options,
        sessionInfo: Me.sessionInfo,
        replayShaderPack: Me.replayShaderPack
      });
      (0, ZB.y)();
      const Ke = new Mf({
        api: Pe,
        tables: Ee,
        sessionInfo: Me.sessionInfo,
        gameFactory: ee => kg.loadedFactory(ee),
        defaultPlugins: (ee, Me, Pe, Be) => {
          if (null === dg) throw new Error("The default plugins started before they loaded");
          return dg(ee, Me, Pe, Be)
        },
        serverOptions: Me.options,
        onNetEvent: ee => {
          Ue.netEvent(ee), Me.onNetEvent(ee)
        },
        playSound: (ee, Pe, Be, fe, Ee, Ne, Qe) => Me.audio.playGame(ee, Pe, Be, fe, Ee, Ne, Qe),
        preloadSounds: ee => {
          Me.audio.preload(CM(ee))
        },
        onSessionEnd: () => {
          Zg(fe.q), Zg(If), Zg((() => {
            Be.d.set({
              openInGameMenuName: null
            })
          })), Zg((() => {
            Me.audio.endSession()
          }))
        },
        beforeWrite: Me.beforeWrite,
        beforeOp: Me.beforeOp,
        cameraScreen: rf,
        showCameraFacing: Df,
        reportCameraFault: Me.reportCameraFault,
        onEventOverflow: Me.onEventOverflow,
        screenBandY: Qe.j,
        replayEntities: Ue.entityHooks,
        hasPackModel: Me.hasPackModel
      });
      return Ke.attach(ee), ug.set(Ke, Ue), Ef(Ke.items, Me.audio), Me.audio.preload(CM(wM.d)),
        function(ee) {
          ee.setClientFreeCameraGrant("isDev", !1);
          const Me = Me => {
            ee.setClientFreeCameraGrant("hasDeveloperRank", Me.playerHasRank("developer"))
          };
          (0, Ne.j)("userContextUpdated", Me)
        }(Ke), Rg || (Rg = !0, (0, Ne.j)("appManagerUpdated|openInGameMenuName", (ee => {
          !ee && (0, ge.s)().includes(ge.d) && (0, ge.v)(ge.d)
        }))), Ke
    }

    function rg(ee) {
      try {
        ee.closeGame()
      } finally {
        var Me;
        null === (Me = ug.get(ee)) || void 0 === Me || Me.stop(), ug.delete(ee)
      }
    }
  },
  43705: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ie,
      d: () => ke,
      e: () => Ze,
      i: () => re,
      l: () => Se,
      p: () => De
    });
    var Be = Pe(197),
      fe = Pe(24),
      Ee = Pe(26),
      Ne = Pe(4166),
      Qe = Pe(1471),
      Fe = Pe(36029),
      ge = Pe(296),
      Ue = Pe(105),
      Ke = Pe(189);

    function ke() {
      var ee;
      const Me = (0, Ne.J)(),
        Pe = function(ee, Me) {
          return {
            sampleCount: ee.antiAliasing ? 4 : 1,
            n: (0, Ne.y)(ee.pixelScale, Me),
            pixelated: (0, Ne.v)(ee.pixelSmoothing)
          }
        }(fe.d.get("clientEscMenuOptions"), Me);
      return Pe.sampleCount > 1 && (0, Fe.b)() && (Pe.sampleCount = 1), Pe.n = null !== (ee = (0, Fe.o)()) && void 0 !== ee ? ee : Pe.n, Be.h.includes((0, Ue.getSoftwareRenderer)()) && (Pe.sampleCount = 1, Pe.n = Math.max(Pe.n, (0, Ne.y)(Ke.n.pixelScale, Me))), Pe
    }
    let ie = null,
      de = null;
    const me = new Set;
    let Oe = null;

    function Re() {
      for (const ee of me) ee()
    }

    function ue() {
      if (null === ie) {
        const ee = document.createElement("div");
        ee.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ee.setAttribute("aria-hidden", "true"), document.body.append(ee), de = ee, ie = new Ne.e(ee, Re)
      }
      return ie
    }

    function Ze(ee) {
      const Me = (0, Ne.o)(),
        [Pe, Be] = ue().size(Me);
      return (0, Ne.j)(Pe, Be, Me, ee.n)
    }

    function Se(ee) {
      var Me, Pe, Be, fe;
      const Ee = (0, Ne.o)(),
        [Fe, ge] = ue().size(Ee);
      if (Fe <= 0 || ge <= 0) return null;
      const Ue = (0, Ne.j)(Fe, ge, Ee, ke().n);
      return (0, Ne.f)(ee, Ue), ee.style.left = `${null!==(Me=null===(Pe=Oe)||void 0===Pe?void 0:Pe.rect.left)&&void 0!==Me?Me:0}px`, ee.style.top = `${null!==(Be=null===(fe=Oe)||void 0===fe?void 0:fe.rect.top)&&void 0!==Be?Be:0}px`, (0, Qe.lb)(ee.style, Oe), Ue
    }

    function re(ee) {
      Oe = ee, ue(), (0, Qe.db)(de.style, ee, ""), Re()
    }

    function Ie(ee, Me) {
      ee.style.imageRendering = (0, Ne.L)(Me.pixelated)
    }

    function De(ee, Me) {
      const Pe = (0, Ee.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          Ie(ee, ke()), Me()
        })),
        Be = (0, Fe.F)(Me),
        fe = (0, ge.k)(Me);
      return ue(), me.add(Me), () => {
        Pe(), Be(), fe(), me.delete(Me)
      }
    }
  },
  43779: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      g: () => me,
      k: () => Fe,
      n: () => Se,
      r: () => Ze,
      u: () => re
    });
    var Be = Pe(2614);
    const fe = 8388608,
      Ee = 1e3,
      Ne = 3e4;
    class Qe extends Error {
      constructor(ee, Me, Pe) {
        super(`${"fetch"===ee?"fetching":"decoding"} ${Me} failed`, Pe), this.stage = ee, this.source = Me, this.name = "ShellImageError"
      }
    }
    async function Fe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.C,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Ue(await ge(ee, Me), "string" === typeof ee ? ee : null, Pe)
    }
    async function ge(ee, Me) {
      if ("string" !== typeof ee) return ee;
      try {
        return await Me(ee)
      } catch (Pe) {
        throw new Qe("fetch", ee, {
          cause: Pe
        })
      }
    }
    async function Ue(ee, Me, Pe) {
      try {
        const Me = new Blob([ee.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Me, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Pe
        })
      } catch (Be) {
        throw new Qe("decode", null !== Me && void 0 !== Me ? Me : `${ee.byteLength} bytes`, {
          cause: Be
        })
      }
    }
    let Ke = null;
    const ke = new Map;
    let ie = 1;
    const de = new Map;

    function me(ee) {
      var Me;
      if (Ke = ee, null !== ee) {
        null === (Me = ee.LEe) || void 0 === Me || Me.call(ee, ue);
        for (const [Me, Pe] of ke) Oe(ee, Me, Pe);
        ke.clear()
      }
    }

    function Oe(ee, Me, Pe) {
      de.has(Me) && void 0 !== ee.YEe ? ee.YEe(Me, Pe) : ee.CEe(Me, Pe)
    }

    function Re(ee, Me) {
      Ke ? Oe(Ke, ee, Me) : ke.set(ee, Me)
    }

    function ue(ee) {
      const Me = de.get(ee);
      void 0 === Me || Me.decoding || (Me.decoding = !0, Ue(Me.bytes, Me.url, Me.orientation).then((Pe => {
        Me.decoding = !1, de.get(ee) === Me ? (Me.failures = 0, Re(ee, Pe)) : Pe.close()
      }), (Pe => {
        Me.decoding = !1, Me.failures++, 1 === Me.failures && console.warn(`shellImages: decoding image ${ee} again failed; trying again until it decodes`, Pe), setTimeout((() => {
          ue(ee)
        }), Math.min(Ee * 2 ** (Me.failures - 1), Ne))
      })))
    }

    function Ze(ee) {
      const Me = ie++;
      return Re(Me, ee), Me
    }
    async function Se(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Be.C,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        Ee = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ne = "string" === typeof ee ? ee : null,
        Qe = await ge(ee, Me),
        Fe = await Ue(Qe, Ne, Pe),
        {
          width: Ke,
          height: ke
        } = Fe,
        me = ie++;
      return Ee && Ke * ke * 4 >= fe && de.set(me, {
        bytes: Qe.slice(),
        url: Ne,
        orientation: Pe,
        decoding: !1,
        failures: 0
      }), Re(me, Fe), {
        id: me,
        width: Ke,
        height: ke
      }
    }

    function re(ee) {
      var Me;
      de.delete(ee);
      const Pe = ke.get(ee);
      if (Pe) return Pe.close(), void ke.delete(ee);
      null === (Me = Ke) || void 0 === Me || Me.TEe(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);