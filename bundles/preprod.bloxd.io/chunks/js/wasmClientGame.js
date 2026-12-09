export const id = 78;
export const ids = [78];
export const modules = {
  55338: (tt, pt, ht) => {
    var Lt = {
      "./bedwars/bedwarsClient": [43632, 196, 192, 10],
      "./bridgeBattle/bridgeBattleClient": [43734, 11],
      "./buildAFactory2/buildAFactory2Client": [42691, 98, 95, 99, 96, 314, 12],
      "./carDash/carDashClient": [43740, 99, 13],
      "./classic/classicClient": [43744, 14],
      "./classic/smp2/smp2Client": [43752, 15],
      "./clutch/clutchClient": [43766, 16],
      "./containmentBreach/containmentBreachClient": [43773, 252, 17],
      "./cooking/cookingClient": [43900, 18],
      "./defusal/defusalClient": [43903, 19],
      "./frontline/frontlineClient": [43905, 98, 95, 99, 96, 20],
      "./goalRush/goalRushClient": [43926, 21],
      "./greenville/greenvilleClient": [43931, 186, 253, 22],
      "./hideseek/hideseekClient": [43982, 23],
      "./luckyBedwars/luckyBedwarsClient": [43990, 24],
      "./murderMystery/murderMysteryClient": [43993, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [43999, 26],
      "./oneBlock/oneBlockClient": [44007, 27],
      "./plots/plotsClient": [44020, 28],
      "./pvpCiv/pvpCivClient": [44106, 29],
      "./secretSanta/secretSantaClient": [44112, 318, 30],
      "./shooting/shootingClient": [44117, 31],
      "./skyIslands/skyIslandsClient": [44123, 32],
      "./skyblock/skyblockClient": [42739, 98, 292, 186, 284, 33],
      "./snowballForts/snowballFortsClient": [44129, 321, 34],
      "./tsunami/tsunamiClient": [44131, 35]
    };

    function Rt(tt) {
      if (!ht.o(Lt, tt)) return Promise.resolve().then((() => {
        var pt = new Error("Cannot find module '" + tt + "'");
        throw pt.code = "MODULE_NOT_FOUND", pt
      }));
      var pt = Lt[tt],
        Rt = pt[0];
      return Promise.all(pt.slice(1).map(ht.e)).then((() => ht(Rt)))
    }
    Rt.keys = () => Object.keys(Lt), Rt.id = 55338, tt.exports = Rt
  },
  40282: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      g: () => Ut,
      k: () => et,
      l: () => Gt,
      n: () => ot
    });
    var Lt = ht(732),
      Rt = ht(2187),
      At = ht(7145);
    class bt {
      constructor(tt, pt) {
        this.width = tt, this.capacity = pt, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(tt * pt)
      }
      push(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ht = this.data,
          Lt = this.next * this.width;
        for (let Rt = 0; Rt < this.width; Rt++) ht[Lt + Rt] = tt[pt + Rt];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const ht = [],
          Lt = (this.next - this.size + this.capacity) % this.capacity;
        for (let Rt = 0; Rt < this.size; Rt++) {
          const At = (Lt + Rt) % this.capacity * this.width;
          this.data[At + tt] >= pt && ht.push(Array.from(this.data.subarray(At, At + this.width)))
        }
        return ht
      }
      lines() {
        return this.rows().map((tt => tt.join(",")))
      }
    }
    const Ut = 16,
      Gt = {
        idle: 0,
        km: 1,
        uE: 2,
        bS: 3,
        WK: 4
      },
      et = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      kt = {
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
      mt = 12e3,
      Tt = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ot = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      rt = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      ft = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Kt = ["nowMs", "change", "count"];

    function it(tt) {
      return "js" === tt ? kt.jsClient : kt.wasmClient
    }
    class qt {
      constructor() {
        this.steps = new bt(Ut, mt), this.events = new bt(Ot.length, mt), this.frames = new bt(rt.length, mt), this.cameraSets = new bt(At.e, 256), this.changes = new bt(Kt.length, 256)
      }
    }
    const ot = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ot.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(tt, pt) {
        this.startedClient = tt, this.startedAtMs = performance.now(), null !== this.rings ? this.change(it(tt)) : pt && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(kt.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new qt, null !== this.startedClient && this.changeAt(this.startedAtMs, it(this.startedClient), 1))
      }
      step(tt, pt) {
        var ht;
        tt[pt + 6] !== Gt.WK && (null === (ht = this.rings) || void 0 === ht || ht.steps.push(tt, pt))
      }
      cameraSet(tt, pt) {
        var ht;
        null === (ht = this.rings) || void 0 === ht || ht.cameraSets.push(tt, pt)
      }
      mouseMove(tt, pt) {
        const ht = this.rings;
        if (null === ht) return;
        const Lt = this.sample;
        Lt[0] = tt.timeStamp, Lt[1] = performance.now(), Lt[2] = tt.movementX, Lt[3] = tt.movementY, Lt[4] = pt ? 1 : 0, ht.events.push(Lt)
      }
      frame(tt, pt, ht, Lt) {
        const Rt = this.rings;
        if (null === Rt || Lt === et.none) return;
        const At = this.sample;
        At[0] = performance.now(), At[1] = tt, At[2] = pt, At[3] = ht, At[4] = Lt, Rt.frames.push(At)
      }
      change(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), tt, pt)
      }
      changeAt(tt, pt, ht) {
        const Lt = this.rings;
        if (null === Lt) return;
        const Rt = this.sample;
        Rt[0] = tt, Rt[1] = pt, Rt[2] = ht, Lt.changes.push(Rt)
      }
      dumpText() {
        var tt, pt;
        const ht = this.rings;
        return [`look records (${this.startedClient}): ${Tt.join(",")}`, ...null !== (tt = null === ht || void 0 === ht ? void 0 : ht.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${Ot.join(",")}`, ...null !== (pt = null === ht || void 0 === ht ? void 0 : ht.events.lines()) && void 0 !== pt ? pt : []].join("\n")
      }
      toJson(tt, pt) {
        var ht;
        const Rt = tt - 6e4,
          At = this.rings,
          bt = function(tt, pt) {
            var ht;
            let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const At = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.rows(Lt, Rt)) && void 0 !== ht ? ht : [];
            return {
              columns: pt,
              fromMs: 0 === At.length ? null : At[0][Lt],
              rows: At
            }
          };
        return {
          version: Lt.b,
          client: null !== (ht = this.startedClient) && void 0 !== ht ? ht : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: tt,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          oi: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...pt,
          outcomes: Gt,
          frameKinds: et,
          changes: kt,
          lookSteps: bt(null === At || void 0 === At ? void 0 : At.steps, Tt),
          mouseMoves: bt(null === At || void 0 === At ? void 0 : At.events, Ot, 1),
          frames: bt(null === At || void 0 === At ? void 0 : At.frames, rt),
          cameraSets: bt(null === At || void 0 === At ? void 0 : At.cameraSets, ft),
          pageChanges: bt(null === At || void 0 === At ? void 0 : At.changes, Kt)
        }
      }
      save(tt) {
        const pt = JSON.stringify(this.toJson(performance.now(), tt));
        (0, Rt.b)(new Blob([pt], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  11653: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(22),
      Rt = ht(1180),
      At = ht(97);

    function bt() {
      const tt = Lt.b.get("clientEscMenuOptions");
      return Lt.b.get("isTouchScreen") || (0, At.isMobile)() ? (0, Rt.G)(tt) : tt.mouseSensitivity
    }
  },
  11523: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      f: () => bt,
      g: () => Ut,
      i: () => Gt
    });
    var Lt = ht(26);
    const Rt = "touchSprintChanged";
    let At = !0;

    function bt() {
      return At
    }

    function Ut(tt) {
      tt !== At && (At = tt, Lt.m.bm(Rt, tt))
    }

    function Gt(tt, pt) {
      return null !== tt && null !== pt && tt > pt
    }
  },
  55336: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      e: () => Rt
    });
    const Lt = ["recording", "freecam", "keyframe"];

    function Rt() {
      const tt = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(tt[1]) << 32n | BigInt(tt[0])
    }
  },
  37363: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      e: () => Gt
    });
    var Lt = ht(22);
    const Rt = 24,
      At = "farNametags",
      bt = 1e5;

    function Ut() {
      var tt;
      return null === (tt = Lt.b.get("showDistantNametags")) || void 0 === tt || tt
    }

    function Gt() {
      var tt;
      return null !== (tt = function() {
        const tt = new URLSearchParams(window.location.search).get(At),
          pt = null === tt || "" === tt ? NaN : Number(tt);
        return Number.isFinite(pt) && pt >= 0 ? Math.min(pt, bt) : null
      }()) && void 0 !== tt ? tt : Ut() ? 0 : Rt
    }
  },
  46674: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      blockIdOf: () => re.c,
      clearWasmCameraScreen: () => jR,
      creativeItemIds: () => BL.creativeItemIds,
      decodeMapSettings: () => ie,
      drainTextRerasters: () => LG.b,
      enchantmentPerksOf: () => BL.enchantmentPerksOf,
      endGameHost: () => le,
      followCursorAim: () => Ke,
      followMenuPrefs: () => jA,
      loadAudio: () => Be,
      loadClientGame: () => Ye,
      loadTextIcons: () => LG.d,
      rasterText: () => hG.b,
      readBoardToEdit: () => Oe,
      readDrawCensus: () => qe.g,
      setTextHost: () => LG.k,
      setTextLocalPlayer: () => LG.l,
      showInCreativeInvenOf: () => BL.showInCreativeInvenOf,
      startGameHost: () => je,
      startShellAnalytics: () => ke,
      startSkyFeed: () => MG,
      textChanged: () => LG.p,
      warmText: () => hG.h,
      wasmCameraScreen: () => CR
    });
    ht(40548);
    var Lt = ht(22),
      Rt = ht(40921),
      At = ht(43534),
      bt = ht(26),
      Ut = ht(5787),
      Gt = ht(40917),
      et = ht(1516),
      kt = ht(709),
      mt = ht(42438),
      Tt = ht(7139),
      Ot = ht(40049),
      rt = ht(45426);
    const ft = rt.Sb / 4,
      Kt = rt.r.PlaySound,
      it = rt.r.SoundReset,
      qt = Tt.V.ReplayFailed,
      ot = Tt.V.RecorderEvent;
    class It {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = tt, this.memory = pt, this.audio = ht, this.serverIds = new Int32Array(256).fill(rt.jd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(rt.y.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new rt.kb(tt, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.qGt(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(tt, pt) {
        const ht = this.eventView();
        return new Uint8Array(ht.buffer, ht.byteOffset + tt, pt)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return rt.y.localId(this.apiView, 0)
      }
      localDeaths() {
        return rt.y.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const tt = this.apiView,
          pt = rt.y.entRenderPtr(tt, 0),
          ht = rt.y.entVisPtr(tt, 0),
          Lt = rt.y.entCapacity(tt, 0);
        if (pt !== this.renderPtr || ht !== this.visPtr || Lt !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = pt, this.visPtr = ht, this.capacity = Lt, this.renderBuffer = this.buffer;
          const tt = this.memoryView(Float32Array, pt, Lt * ft, "the render array"),
            Rt = this.memoryView(Uint8Array, ht, Lt, "the visibility array");
          this.renderCapacity = tt && Rt ? Lt : 0, this.render = tt && Rt ? tt : new Float32Array(0), this.vis = tt && Rt ? Rt : new Uint8Array(0)
        }
      }
      memoryView(tt, pt, ht, Lt) {
        try {
          return (0, Ot.q)(tt, this.memory().buffer, pt, ht, Lt)
        } catch (Rt) {
          return this.keepCorruption(Rt), null
        }
      }
      memoryData(tt, pt, ht, Lt) {
        try {
          return (0, Ot.d)(this.memory().buffer, tt, pt, ht, Lt)
        } catch (Rt) {
          return this.keepCorruption(Rt), null
        }
      }
      scratchData(tt, pt) {
        const ht = this.scratch(),
          Lt = this.scratchView;
        return (null === Lt || void 0 === Lt ? void 0 : Lt.buffer) === this.memory().buffer && Lt.byteOffset === ht && Lt.byteLength >= tt ? Lt : (this.scratchView = this.memoryData(ht, tt, 8, pt), this.scratchView)
      }
      reportCorruption(tt) {
        this.keepCorruption(new Ot.c(tt))
      }
      keepCorruption(tt) {
        if (!(tt instanceof Ot.c)) throw tt;
        this.corruption ??= tt
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(tt, pt, ht) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Lt,
          len: Rt
        } = tt;
        this.eventsPtr = Lt, this.eventsLen = Rt, this.eventsBuffer = null;
        const At = this.eventView();
        for (let et = 0; et < Rt;) {
          const tt = At.getUint32(et, !0),
            ht = 65535 & tt,
            Lt = tt >>> 16,
            Rt = et + Tt.R;
          if (ht === rt.r.EntitySpawned) {
            var bt;
            if (Lt !== rt.Yb.BYTES) throw Mt(ht, et, Lt);
            const tt = rt.Yb.serverId(At, Rt);
            this.spawned(tt, rt.Yb.index(At, Rt), rt.Yb.kind(At, Rt)), null === (bt = pt.entityAdded) || void 0 === bt || bt.call(pt, tt)
          } else if ((ht === rt.r.ChunkSlot || ht === rt.r.EntityInfoChanged) && !(0, rt.se)(ht, At, Rt, Lt, pt)) throw Mt(ht, et, Lt);
          et = Rt + (0, Tt.oe)(Lt)
        }
        try {
          var Ut;
          null === (Ut = pt.afterPrescan) || void 0 === Ut || Ut.call(pt), this.throwCorruption(), !ht() && this.dispatch(tt, pt, ht) && (this.throwCorruption(), this.applyListener(), pt.afterWalk(tt.kind)), this.throwCorruption()
        } catch (Gt) {
          throw Gt instanceof Ot.c && (this.corruption ??= Gt), Gt
        } finally {
          ht() || null !== this.corruption || this.applyDespawns(Rt, pt)
        }
      }
      applyDespawns(tt, pt) {
        const ht = this.eventView();
        for (let Rt = 0; Rt < tt;) {
          const tt = ht.getUint32(Rt, !0),
            At = Rt + Tt.R;
          if ((65535 & tt) === rt.r.EntityDespawned && tt >>> 16 === rt.Yb.BYTES) {
            const tt = rt.Yb.serverId(ht, At);
            var Lt;
            if (this.despawned(tt, rt.Yb.index(ht, At))) null === (Lt = pt.entityRemoved) || void 0 === Lt || Lt.call(pt, tt)
          }
          Rt = At + (0, Tt.oe)(tt >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(tt, pt, ht) {
        const {
          len: Lt,
          net: Rt,
          netOffsets: At
        } = tt;
        let bt = this.eventView(),
          Ut = 0;
        for (let Bt = 0; Bt < Lt;) {
          const tt = bt.getUint32(Bt, !0),
            Lt = 65535 & tt,
            Ct = tt >>> 16,
            jt = Bt + Tt.R;
          let lt = !1;
          if (Ut < Rt.length && At[Ut] === Bt) pt.netEvent(Rt[Ut]), Ut++, lt = !0;
          else if (Lt === Tt.V.LocalPlayerBound) {
            var Gt;
            if (Ct !== Tt.Kb) throw Mt(Lt, Bt, Ct);
            null === (Gt = pt.localPlayerBound) || void 0 === Gt || Gt.call(pt, bt.getInt32(jt, !0)), lt = !0
          } else if (Lt === Tt.V.LocalHurt) {
            var et;
            if (Ct !== Tt.Gb) throw Mt(Lt, Bt, Ct);
            null === (et = pt.localHurt) || void 0 === et || et.call(pt, bt.getInt32(jt, !0), bt.getFloat32(jt + 4, !0), bt.getUint32(jt + 8, !0)), lt = !0
          } else if (Lt === Tt.V.AttackHit) {
            var kt;
            if (Ct !== Tt.e) throw Mt(Lt, Bt, Ct);
            const tt = bt.getFloat32(jt, !0),
              ht = bt.getFloat32(jt + 4, !0),
              Rt = bt.getFloat32(jt + 8, !0),
              At = bt.getUint32(jt + 12, !0);
            null === (kt = pt.attackHit) || void 0 === kt || kt.call(pt, tt, ht, Rt, 0 !== (At & Tt.k.Crit), 0 !== (At & Tt.k.HitSelf))
          } else if (Lt === Tt.V.PhysicsType) {
            var mt;
            if (Ct !== Tt.gc) throw Mt(Lt, Bt, Ct);
            null === (mt = pt.physicsType) || void 0 === mt || mt.call(pt, bt.getUint32(jt, !0), bt.getInt32(jt + 4, !0)), lt = !0
          } else if (Lt === Tt.V.VehicleEffect) {
            var Ot;
            const tt = Dt(bt, jt, Ct);
            if (null === tt) throw Mt(Lt, Bt, Ct);
            null === (Ot = pt.vehicleEffect) || void 0 === Ot || Ot.call(pt, tt.op, tt.name, tt.icon, tt.level, tt.durationMs), lt = !0
          } else if (Lt === Tt.V.ZoomChanged) {
            var ft;
            if (Ct !== Tt.Vd) throw Mt(Lt, Bt, Ct);
            null === (ft = pt.zoomChanged) || void 0 === ft || ft.call(pt, bt.getFloat32(jt, !0), bt.getUint8(jt + 4)), lt = !0
          } else if (Lt === Tt.V.ZoomDisabled) {
            var It;
            if (0 !== Ct) throw Mt(Lt, Bt, Ct);
            null === (It = pt.zoomDisabled) || void 0 === It || It.call(pt), lt = !0
          } else if (Lt === Tt.V.BhopDisabled) {
            var Qt;
            if (0 !== Ct) throw Mt(Lt, Bt, Ct);
            null === (Qt = pt.bhopDisabled) || void 0 === Qt || Qt.call(pt), lt = !0
          } else if (Lt === Tt.V.GameCamera) {
            var Yt;
            null === (Yt = pt.gameCamera) || void 0 === Yt || Yt.call(pt, new Uint8Array(bt.buffer, bt.byteOffset + jt, Ct).slice()), lt = !0
          } else if (Lt === rt.r.ChunkSlot || Lt === rt.r.EntityInfoChanged);
          else if (Lt >= Kt && Lt <= it) {
            if (this.audio && !this.audio.onAudioEvent(Lt, bt, jt, Ct)) throw Mt(Lt, Bt, Ct)
          } else if (Lt >= qt && Lt <= ot) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Lt, bt, jt, Ct)) throw Mt(Lt, Bt, Ct);
              lt = !0
            }
          } else if (Lt >= rt.vd && Lt <= rt.zd && Lt !== Tt.V.EnvLighting) {
            if (!(0, rt.se)(Lt, bt, jt, Ct, pt)) throw Mt(Lt, Bt, Ct);
            lt = !0
          }
          if (lt) {
            if (ht()) return !1;
            bt = this.eventView()
          }
          Bt = jt + (0, Tt.oe)(Ct)
        }
        return !ht()
      }
      applyListener() {
        var tt;
        if (!this.audio) return;
        const pt = rt.y.audioViewPtr(this.apiView, 0),
          ht = this.memory().buffer;
        let Lt = this.audioView;
        (null === (tt = Lt) || void 0 === tt ? void 0 : tt.buffer) === ht && Lt.byteOffset === pt || (Lt = (0, Ot.d)(ht, pt, rt.C.BYTES, 8, "the audio view"), this.audioView = Lt), Lt && this.audio.applyListener(Lt)
      }
      indexOf(tt) {
        return this.indexById.get("number" === typeof tt ? tt : +tt)
      }
      isLocal(tt) {
        return tt !== rt.jd && tt === rt.y.localId(this.apiView, 0)
      }
      EY(tt) {
        const pt = [0, 0, 0];
        return this.readPosition("number" === typeof tt ? tt : +tt, pt) ? pt : null
      }
      readPosition(tt, pt) {
        const ht = this.apiView;
        if (void 0 !== this.indexById.get(tt) && this.isLocal(tt)) {
          for (let tt = 0; tt < 3; tt++) pt[tt] = rt.y.localPos(ht, 0, tt);
          return !0
        }
        return this.readDrawnPosition(tt, pt)
      }
      readDrawnPosition(tt, pt) {
        const ht = this.apiView,
          Lt = this.indexById.get(tt);
        if (void 0 === Lt || Lt >= this.renderCapacity) return pt[0] = pt[1] = pt[2] = NaN, !1;
        const Rt = Lt * ft;
        for (let At = 0; At < 3; At++) pt[At] = this.render[Rt + At] + rt.y.origin(ht, 0, At);
        return !0
      }
      checkValid(tt) {
        return void 0 !== this.indexOf(tt)
      }
      isAlive(tt) {
        const pt = this.indexOf(tt);
        if (void 0 === pt) return null;
        if (this.ensureViews(), pt >= this.renderCapacity) return null;
        const ht = this.vis[pt];
        return 0 === ht ? null : 0 !== (ht & rt.qe.Alive)
      }
      getEntityType(tt) {
        const pt = this.indexOf(tt);
        return void 0 === pt ? this.isLocal("number" === typeof tt ? tt : +tt) ? "Player" : null : Yt(this.kinds[pt])
      }
      spawned(tt, pt, ht) {
        if (pt >= 1048576) throw new Ot.c(`entity ${tt} spawned at index ${pt}`);
        this.ensureIndex(pt), this.serverIds[pt] === tt && null !== this.idStr[pt] || (this.idStr[pt] = String(tt)), this.serverIds[pt] = tt, this.kinds[pt] = ht, this.indexById.set(tt, pt)
      }
      despawned(tt, pt) {
        let ht = !1;
        return this.indexById.get(tt) === pt && (this.indexById.delete(tt), ht = !0), pt < this.serverIds.length && this.serverIds[pt] === tt && (this.serverIds[pt] = rt.jd, this.kinds[pt] = 0, this.idStr[pt] = null), ht
      }
      ensureIndex(tt) {
        const pt = this.serverIds.length;
        if (tt < pt) return;
        let ht = 2 * pt;
        for (; ht <= tt;) ht *= 2;
        const Lt = new Int32Array(ht).fill(rt.jd);
        Lt.set(this.serverIds), this.serverIds = Lt;
        const Rt = new Uint16Array(ht);
        Rt.set(this.kinds), this.kinds = Rt;
        for (let At = pt; At < ht; At++) this.idStr.push(null)
      }
      eventView() {
        const tt = this.memory().buffer;
        return tt !== this.eventsBuffer && (this.eventsBuffer = tt, this.events = new DataView(tt, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const tt = this.memory().buffer;
        this.buffer = tt, this.viewPtr < 0 && (this.viewPtr = this.core.IUt()), this.view = new DataView(tt, this.viewPtr, rt.y.BYTES), this.rereadDirectory()
      }
    }

    function Qt(tt) {
      return tt >>> rt.e === rt.v.Item
    }

    function Yt(tt) {
      var pt, ht;
      const Lt = tt & rt.h;
      switch (tt >>> rt.e) {
        case rt.v.Lifeform:
          return null !== (pt = kt.h[Lt]) && void 0 !== pt ? pt : null;
        case rt.v.Throwable:
          return null !== (ht = mt.i[Lt]) && void 0 !== ht ? ht : null;
        case rt.v.Mesh:
          return "Mesh";
        case rt.v.Audio:
          return "AudioEntity";
        case rt.v.Item:
          return "Item";
        default:
          return null
      }
    }
    const Bt = new TextDecoder;

    function Dt(tt, pt, ht) {
      if (ht < Tt.Bd.HEAD_BYTES) return null;
      const Lt = tt.getUint32(pt, !0),
        Rt = tt.getUint32(pt + 20, !0),
        At = tt.getUint32(pt + 24, !0),
        bt = Tt.Bd.HEAD_BYTES + (0, Tt.oe)(Rt);
      if (Lt !== Tt.Bd.UPDATE && Lt !== Tt.Bd.REMOVE || Rt > ht || bt + At > ht) return null;
      const Ut = (ht, Lt) => Bt.decode(new Uint8Array(tt.buffer, tt.byteOffset + pt + ht, Lt)),
        Gt = tt.getFloat64(pt + 12, !0);
      return {
        op: Lt,
        level: tt.getFloat64(pt + 4, !0),
        durationMs: Number.isNaN(Gt) ? null : Gt,
        name: Ut(Tt.Bd.HEAD_BYTES, Rt),
        icon: Ut(bt, At)
      }
    }

    function Mt(tt, pt, ht) {
      return new Ot.c(`event ${tt} at ${pt} of ${ht} bytes`)
    }
    var Ct = ht(8831),
      jt = ht(432),
      lt = ht(417),
      Xt = ht(43525),
      st = ht(40953),
      dt = ht(2405),
      Wt = ht(45670),
      ut = ht(2345),
      Pt = ht(40837),
      gt = ht(43571),
      Ft = ht(43553),
      nt = ht(41125),
      vt = ht(43547),
      Zt = ht(45455),
      yt = ht(3918),
      Nt = ht(43566);

    function wt(tt) {
      if (!(0, Nt.c)(tt)) return null;
      const pt = Number(tt);
      return (0 | pt) === pt ? pt : null
    }
    class xt {
      constructor(tt) {
        this.api = tt, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, vt.i)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.wh = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = rt.jd, this.localName = String(rt.jd)
      }
      readView() {
        this.defaultPoseRead = !1, this.wh = null;
        const tt = this.api.queries.directorView() >= rt.Lb.BYTES ? this.api.scratchData(rt.Lb.BYTES, "the director's view") : null;
        null !== tt && (this.defaultFov = (0, ut.u)(rt.Lb.fov(tt, 0)), this.baseFov = (0, ut.u)(rt.Lb.baseFov(tt, 0)), this.aspect = rt.Lb.aspect(tt, 0), this.bodyHeading = rt.Lb.bodyHeading(tt, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(tt) {
        this.viewHeading = tt
      }
      get localPlayerId() {
        const tt = rt.y.localId(this.api.apiView, 0);
        return tt !== this.localId && (this.localId = tt, this.localName = String(tt)), this.localName
      }
      getEntityPosition(tt) {
        return this.readEntity(tt) ? this.entityFeet : null
      }
      getEntityAimPoint(tt) {
        return this.readEntity(tt) ? this.entityAim : null
      }
      getEntityHeading(tt) {
        const pt = wt(tt);
        if (null === pt) return null;
        const ht = rt.y.localId(this.api.apiView, 0);
        return pt === ht && ht !== rt.jd ? this.viewHeading : this.readEntity(tt) ? this.entityHeading : null
      }
      getEntityPitch(tt) {
        return this.readEntity(tt) ? this.entityPitch : null
      }
      getEntityLookHeading(tt) {
        return this.readEntity(tt) ? this.entityLookHeading : null
      }
      raycastTerrain(tt, pt, ht) {
        const Lt = this.api.queries.cameraSweep(tt[0], tt[1], tt[2], pt[0], pt[1], pt[2], ht);
        return Lt < ht - 1e-6 ? Lt : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const tt = this.defaultPose;
        tt.fov = this.defaultFov;
        const pt = this.api.queries.directorDefaultPose() >= rt.Eb.BYTES ? this.api.scratchData(rt.Eb.BYTES, "the director's default pose") : null;
        if (null === pt) return tt;
        for (let ht = 0; ht < 3; ht++) tt.position[ht] = rt.Eb.eye(pt, 0, ht);
        return tt.heading = rt.Eb.heading(pt, 0), tt.pitch = rt.Eb.pitch(pt, 0), tt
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
      readEntity(tt) {
        const pt = wt(tt);
        if (null === pt) return !1;
        if (pt === this.wh) return this.entityLive;
        this.wh = pt;
        const ht = this.api.queries.directorEntity(pt) >= rt.Fb.BYTES ? this.api.scratchData(rt.Fb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== ht, null === ht) return !1;
        for (let At = 0; At < 3; At++) this.entityFeet[At] = rt.Fb.feet(ht, 0, At), this.entityAim[At] = this.entityFeet[At];
        this.entityAim[1] += rt.Fb.eyeHeight(ht, 0), this.entityHeading = rt.Fb.heading(ht, 0);
        const Lt = rt.Fb.pitch(ht, 0);
        this.entityPitch = Number.isNaN(Lt) ? null : Lt;
        const Rt = rt.Fb.lookHeading(ht, 0);
        return this.entityLookHeading = Number.isNaN(Rt) ? null : Rt, !0
      }
    }
    const Ht = {
        mode: "default"
      },
      Vt = {
        show: () => {},
        clear: () => {}
      };

    function ct() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class zt {
      constructor(tt) {
        this.options = tt, this.Zm = void 0, this.director = void 0, this.latest = Ht, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          rV: 0,
          KV: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = rt.Bb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.IK = new Int32Array(3 * rt.ae), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * rt.ae), this.Zm = new xt(tt.api), this.director = new Ft.c(this.Zm)
      }
      settingsChanged(tt) {
        let pt = Ht;
        if (tt.length > 0) try {
          pt = (0, Zt.c)(tt)
        } catch {}
        this.latest = pt, this.pending = pt
      }
      call(tt, pt, ht, Lt, Rt, At) {
        var bt, Ut;
        this.holding = !1;
        const Gt = this.answeredPose && 0 === (Lt & rt.Jb.Held);
        let et;
        try {
          et = this.answer(tt, pt, ht, Lt, Rt, At), this.threw = !1
        } catch (kt) {
          this.options.reportError(kt);
          et = !this.threw && this.answeredPose && !Gt ? this.sendLastPose() : rt.Bb.None, this.threw = !0
        }
        return this.answeredPose = et !== rt.Bb.None, this.holding = this.answeredPose && !Gt, null === (bt = (Ut = this.options).showFacing) || void 0 === bt || bt.call(Ut, this.holding ? this.facing : null), et
      }
      holdsView() {
        return this.holding
      }
      answer(tt, pt, ht, Lt, Rt, At) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Zm: bt
        } = this;
        bt.readView();
        if (0 !== (Lt & rt.Jb.Held) || bt.setViewHeading((0, Pt.y)(bt.bodyHeading)), void 0 !== this.pending) {
          const tt = this.pending;
          this.pending = void 0, this.director.setSettings(tt), this.syncShownSettings()
        }
        this.readLook((0, yt.f)(pt), (0, yt.f)(ht), Lt, (0, yt.f)(Rt), (0, yt.f)(At));
        const Ut = this.director.update(tt / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Ut) return rt.Bb.None;
        const Gt = this.lastPose;
        return (0, vt.e)(Ut.position, Gt.position), Gt.heading = (0, Pt.y)(Ut.heading), Gt.pitch = (0, Pt.j)(Ut.pitch), Gt.fovRadians = (0, ut.f)(Ut.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return rt.Bb.Pose;
        switch (this.facing) {
          case "camera":
            return rt.Bb.FaceCamera;
          case "cursor":
            return rt.Bb.FaceCursor;
          default:
            return rt.Bb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: tt,
          heading: pt,
          pitch: ht,
          fovRadians: Lt
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(tt[0], tt[1], tt[2], pt, ht, Lt) ? rt.Bb.None : this.lastAnswer
      }
      afterFrame(tt) {
        tt ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Ht, this.idle()
      }
      restart() {
        const tt = this.holding;
        this.idle(), this.holding = tt
      }
      idle() {
        var tt, pt;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Ft.c(this.Zm), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (tt = (pt = this.options).showFacing) || void 0 === tt || tt.call(pt, null), this.setCentres(0)
      }
      syncShownSettings() {
        const tt = this.director.getSettings();
        if (tt === this.shownSettings) return;
        this.shownSettings = tt;
        const pt = (0, gt.i)(tt);
        this.facing = pt.facing, this.mouseTurns = pt.mouseTurns
      }
      readLook(tt, pt, ht, Lt, Rt) {
        const At = this.look;
        (0, nt.j)(At);
        const bt = 0 !== (ht & rt.Jb.LookPointed);
        if (null === this.mouseTurns && !bt) return At.rV = 0, At.KV = 0, void(At.pointedAt = void 0);
        let Ut;
        bt && (this.pointedAt.heading = Lt, this.pointedAt.pitch = Rt, Ut = this.pointedAt);
        const {
          Zm: Gt
        } = this;
        Gt.setViewHeading((0, gt.e)(Gt.getViewHeading(), tt, pt, Ut, "look" === this.mouseTurns, At))
      }
      writeCentres(tt) {
        const pt = this.next,
          ht = Math.min(tt.length, rt.ae);
        for (let Lt = 0; Lt < ht; Lt++)
          for (let ht = 0; ht < 3; ht++) pt[3 * Lt + ht] = Math.floor(tt[Lt][ht] / rt.L);
        this.setCentres(ht)
      }
      setCentres(tt) {
        const {
          IK: pt,
          next: ht
        } = this;
        let Lt = tt === this.centresLen;
        for (let Rt = 0; Lt && Rt < 3 * tt; Rt++) Lt = pt[Rt] === ht[Rt];
        Lt || (pt.fill(0), pt.set(ht.subarray(0, 3 * tt)), this.centresLen = tt, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const tt = this.options.cmd();
        null !== tt && (0, rt.Pf)(tt, 0, this.IK, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var tt, pt, ht;
        return null !== (tt = null === (pt = (ht = this.options).screen) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : Vt
      }
      hidden() {
        var tt;
        return (null !== (tt = this.options.isPageHidden) && void 0 !== tt ? tt : ct)()
      }
      now() {
        var tt, pt, ht;
        return null !== (tt = null === (pt = (ht = this.options).now) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : performance.now()
      }
    }
    var Et = ht(43460),
      St = ht(40058);
    const Jt = rt.L * rt.L * rt.L,
      tp = Math.log2(rt.L),
      pp = rt.L - 1,
      hp = 65535,
      Lp = rt.$.BYTES / 4,
      Rp = new Uint16Array(Jt);

    function Ap(tt, pt, ht) {
      return tt * rt.L * rt.L + pt * rt.L + ht
    }
    class bp {
      constructor(tt) {
        this.chunk = tt
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(tt, pt, ht) {
        return Ap(tt, pt, ht)
      }
    }
    class Up {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Gp {
      constructor(tt, pt, ht, Lt) {
        this.table = tt, this.slot = pt, this.generation = ht, this.epoch = Lt, this.bO = new bp(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Rp, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get kf() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get tr() {
        const tt = this.gameVoxels(),
          pt = this.layers ??= new Uint16Array(rt.L);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let ht = 0; 0 !== this.staleLayers; ht++) {
          const Lt = 1 << ht;
          0 !== (this.staleLayers & Lt) && (this.staleLayers &= ~Lt, pt[ht] = ep(tt, ht))
        }
        return pt
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const tt = this.voxelData(),
          pt = this.writes;
        if (null === pt || 0 === pt.ids.size) return tt;
        if (pt.from !== tt) {
          const ht = pt.patched ??= new Uint16Array(Jt);
          ht.set(tt);
          for (const [tt, Lt] of pt.ids) ht[tt] = Lt;
          pt.from = tt
        }
        return pt.patched
      }
      written(tt) {
        var pt;
        return null === (pt = this.writes) || void 0 === pt ? void 0 : pt.ids.get(tt)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(tt, pt, ht) {
        const Lt = this.writes ??= new Up;
        Lt.ids.set(tt, pt), ht && Lt.cleared.add(tt), null !== Lt.from && (Lt.patched[tt] = pt);
        const Rt = 1 << (tt >> tp & pp);
        Lt.layers |= Rt, this.staleLayers |= Rt, this.writeCount++
      }
      clearWrites() {
        const tt = this.writes;
        null !== tt && (this.staleLayers |= tt.layers, tt.ids.clear(), tt.cleared.clear(), tt.layers = 0, tt.from = null)
      }
      dataCleared(tt) {
        var pt;
        return !0 === (null === (pt = this.writes) || void 0 === pt ? void 0 : pt.cleared.has(tt))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const tt = this.table.slotWords(),
          pt = this.slot * Lp;
        if (this.epoch !== this.table.epoch || pt + Lp > tt.length || 0 === tt[pt + 3] || tt[pt + 2] !== this.generation) return this.data = Rp, this.dataPtr = 0, Rp;
        this.version = tt[pt + 1];
        const ht = tt[pt + 0],
          Lt = tt.buffer;
        return ht === this.dataPtr && Lt === this.dataBuffer || (this.dataPtr = ht, this.dataBuffer = Lt, this.data = this.table.voxelsAt(Lt, ht)), this.data
      }
    }

    function ep(tt, pt) {
      const ht = tt[pt * rt.L];
      for (let Lt = 0; Lt < rt.L; Lt++) {
        const Rt = Ap(Lt, pt, 0);
        for (let pt = 0; pt < rt.L; pt++)
          if (tt[Rt + pt] !== ht) return hp
      }
      return ht
    }
    const kp = new Uint32Array(0);

    function mp(tt, pt, ht) {
      return Ap(tt & pp, pt & pp, ht & pp)
    }
    class Tp {
      constructor(tt, pt) {
        this.memory = tt, this.apiView = pt, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = kp, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = kp, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(tt, pt, ht, Lt, Rt, At) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, At === rt.cb.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (At !== rt.cb.Stored && At !== rt.cb.Unloaded) throw new Ot.c(`ChunkSlot flags ${At}`);
        const bt = (0, St.e)(tt, pt, ht);
        if (bt < 0) return;
        if (At === rt.cb.Unloaded) return void this.chunks.delete(bt);
        const Ut = this.chunks.get(bt);
        (null === Ut || void 0 === Ut ? void 0 : Ut.slot) === Lt && Ut.generation === Rt || this.chunks.set(bt, new Gp(this, Lt, Rt, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const tt = this.apiView(),
          pt = rt.y.chunkSlotsPtr(tt, 0),
          ht = rt.y.chunkSlotsLen(tt, 0);
        pt === this.slotsPtr && ht === this.slotsLen || (this.slotsPtr = pt, this.slotsLen = ht, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const tt = this.apiView(),
          pt = rt.y.walkThroughPtr(tt, 0),
          ht = rt.y.walkThroughLen(tt, 0);
        pt === this.walkPtr && ht === this.walkLen || (this.walkPtr = pt, this.walkLen = ht, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const tt of this.written) tt.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const tt = this.memory().buffer;
        var pt;
        tt !== this.slotsBuffer && (this.slotsBuffer = tt, this.slots = null !== (pt = (0, Ot.q)(Uint32Array, tt, this.slotsPtr, this.slotsLen * Lp, "the chunk directory")) && void 0 !== pt ? pt : kp);
        return this.slots
      }
      voxelsAt(tt, pt) {
        try {
          var ht;
          return null !== (ht = (0, Ot.q)(Uint16Array, tt, pt, Jt, "a chunk's voxels")) && void 0 !== ht ? ht : Rp
        } catch (Lt) {
          if (!(Lt instanceof Ot.c)) throw Lt;
          return this.corruption ??= Lt, Rp
        }
      }
      chunk(tt, pt, ht) {
        var Lt;
        return null !== (Lt = this.chunks.get((0, St.e)(tt, pt, ht))) && void 0 !== Lt ? Lt : null
      }
      isLoaded(tt, pt, ht) {
        return void 0 !== this.chunkAt(Math.floor(tt), Math.floor(pt), Math.floor(ht))
      }
      Vk(tt, pt, ht) {
        var Lt;
        const Rt = Math.floor(tt),
          At = Math.floor(pt),
          bt = Math.floor(ht),
          Ut = this.chunkAt(Rt, At, bt);
        if (!Ut) return 0;
        const Gt = mp(Rt, At, bt);
        return null !== (Lt = Ut.written(Gt)) && void 0 !== Lt ? Lt : Ut.voxelData()[Gt]
      }
      setOverlay(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const At = this.chunkAt(tt, pt, ht);
        return !!At && (At.hasWrites() || this.written.push(At), At.write(mp(tt, pt, ht), Lt, Rt), !0)
      }
      version(tt, pt, ht) {
        var Lt, Rt;
        return null !== (Lt = null === (Rt = this.chunks.get((0, St.e)(tt, pt, ht))) || void 0 === Rt ? void 0 : Rt.kf) && void 0 !== Lt ? Lt : null
      }
      scan(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        const Gt = rt.L;
        let et = 0;
        for (let kt = Math.floor(pt / Gt); kt * Gt < Rt; kt++) {
          const mt = kt * Gt,
            Tt = Math.min(Rt - mt, Gt);
          for (let Rt = Math.floor(tt / Gt); Rt * Gt < Lt; Rt++) {
            const Ot = Rt * Gt,
              rt = Math.min(Lt - Ot, Gt);
            for (let Lt = Math.floor(ht / Gt); Lt * Gt < At; Lt++) {
              const ft = this.chunks.get((0, St.e)(Rt, kt, Lt));
              if (!ft) continue;
              const Kt = Lt * Gt,
                it = Math.max(ht - Kt, 0),
                qt = Math.min(At - Kt, Gt),
                ot = ft.tr,
                It = ft.gameVoxels();
              for (let ht = Math.max(pt - mt, 0); ht < Tt; ht++) {
                const pt = ot[ht];
                if (pt === hp || 0 !== bt[pt]) {
                  et++;
                  for (let pt = Math.max(tt - Ot, 0); pt < rt; pt++) {
                    const tt = Ap(pt, ht, 0);
                    for (let Lt = it; Lt < qt; Lt++) {
                      const Rt = It[tt + Lt];
                      0 !== bt[Rt] && Ut.push(Ot + pt, mt + ht, Kt + Lt, Rt)
                    }
                  }
                }
              }
            }
          }
        }
        return et
      }
      columnTops(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        (0, Et.c)(((tt, pt, ht) => {
          var Lt;
          return null !== (Lt = this.chunks.get((0, St.e)(tt, pt, ht))) && void 0 !== Lt ? Lt : null
        }), hp, tt, pt, ht, Lt, Rt, At, bt, Ut, Gt)
      }
      dataCleared(tt, pt, ht) {
        var Lt;
        const Rt = Math.floor(tt),
          At = Math.floor(pt),
          bt = Math.floor(ht);
        return !0 === (null === (Lt = this.chunkAt(Rt, At, bt)) || void 0 === Lt ? void 0 : Lt.dataCleared(mp(Rt, At, bt)))
      }
      isWalkThrough(tt) {
        if (!Number.isInteger(tt) || tt < 0 || tt > 65535) return !1;
        const pt = this.walkWords(),
          ht = tt >>> 5;
        return ht < pt.length && 1 === (pt[ht] >>> (31 & tt) & 1)
      }
      walkWords() {
        const tt = this.memory().buffer;
        var pt;
        tt !== this.walkBuffer && (this.walkBuffer = tt, this.walk = null !== (pt = (0, Ot.q)(Uint32Array, tt, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== pt ? pt : kp);
        return this.walk
      }
      chunkAt(tt, pt, ht) {
        if ((0 | tt) !== tt || (0 | pt) !== pt || (0 | ht) !== ht) return;
        const Lt = (0, St.e)(tt >> tp, pt >> tp, ht >> tp);
        return Lt !== this.lastKey && (this.lastKey = Lt, this.lastChunk = this.chunks.get(Lt)), this.lastChunk
      }
    }
    var Op = ht(42727),
      rp = ht(42006),
      fp = ht(42415),
      Kp = ht(40363),
      ip = ht(40813),
      qp = ht(37375),
      op = ht(43467),
      Ip = ht(43473),
      Qp = ht(40360),
      Yp = ht(864);
    const Bp = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Dp = [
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
        ["lavaEnter", 14],
        ["lavaExit", 14],
        ["lavaFlow", 0],
        ["lavaNear", 14],
        ["lavaPop1", 14],
        ["lavaPop2", 14],
        ["lavaPop3", 14],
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
        ["rainLoop", 53],
        ["rainOnRoofLoop", 53],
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
        ["thunderRain", 53],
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
        ["waterBubble1", 14],
        ["waterBubble2", 14],
        ["waterBubble3", 14],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
        ["waterMove", 14],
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
      Mp = Dp.map((tt => {
        let [pt] = tt;
        return pt
      })),
      Cp = Uint8Array.from(Dp, (tt => {
        let [, pt] = tt;
        return pt
      })),
      jp = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      lp = 8,
      Xp = [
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
        [198, 4],
        [202, 3],
        [205, 3],
        [208, 5],
        [227, 2],
        [229, 3],
        [232, 3],
        [235, 4],
        [292, 4],
        [297, 5],
        [303, 5],
        [308, 4],
        [312, 8],
        [327, 5],
        [332, 8],
        [340, 4],
        [352, 4],
        [362, 4],
        [366, 5],
        [371, 4],
        [375, 4],
        [379, 4],
        [383, 6],
        [389, 6],
        [395, 4],
        [400, 4],
        [405, 4],
        [409, 3],
        [412, 9],
        [441, 3],
        [445, 2],
        [448, 4],
        [454, 4]
      ];
    var sp = ht(40312),
      dp = ht(40332),
      Wp = ht(2792),
      Pp = ht(40354),
      gp = ht(43302),
      Fp = ht(40327),
      np = ht(886);
    class vp {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : np.e;
        this.sound = tt, this.onError = pt, this.idle = ht, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = tt => {
          this.cancelIdle = null;
          try {
            if (tt.timeRemaining() >= 1) {
              let tt = this.queue.shift();
              for (; void 0 !== tt && !this.load(tt);) tt = this.queue.shift()
            }
          } catch (pt) {
            this.onError(pt)
          } finally {
            this.schedule()
          }
        }
      }
      preload(tt) {
        const pt = [...tt].sort(((tt, pt) => tt - pt));
        for (const ht of pt) this.asked.has(ht) || (this.asked.add(ht), this.queue.push(ht));
        this.schedule()
      }
      cancel() {
        var tt;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (tt = this.cancelIdle) || void 0 === tt || tt.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(tt) {
        const pt = this.sound(tt, !1),
          ht = this.sound(tt, !0),
          [Lt, Rt] = "unloaded" === pt.state() && "unloaded" !== ht.state() ? [ht, pt] : [pt, ht],
          At = this.gen,
          bt = () => {
            try {
              At === this.gen && "unloaded" === Rt.state() && Rt.load()
            } catch (tt) {
              this.onError(tt)
            }
          },
          Ut = Lt.state();
        return "unloaded" === Ut ? (Lt.once("load", bt), Lt.load(), !0) : "unloaded" === Rt.state() && ("loading" === Ut ? (Lt.once("load", bt), !1) : (Rt.load(), !0))
      }
    }
    var Zp = ht(45560);

    function yp(tt) {
      var pt;
      const ht = function(tt) {
        let pt = 0,
          ht = Mp.length;
        for (; pt < ht;) {
          const Lt = pt + ht >>> 1;
          Mp[Lt] < tt ? pt = Lt + 1 : ht = Lt
        }
        return pt
      }(tt);
      if ("" === tt || null === (pt = Mp[ht]) || void 0 === pt || !pt.startsWith(tt)) return null;
      if (Mp[ht] === tt) return [ht, 1];
      let Lt = ht + 1;
      for (; Lt < Mp.length && Mp[Lt].startsWith(tt);) Lt++;
      return [ht, Lt - ht]
    }

    function Np(tt) {
      let [pt, ht] = tt, Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === ht ? pt : pt + Math.floor(Lt() * ht)
    }

    function wp(tt) {
      for (const pt of Xp)
        if (pt[0] <= tt && tt < pt[0] + pt[1]) return pt;
      return null
    }

    function xp(tt) {
      const pt = [];
      for (const ht of tt) {
        const tt = yp(ht);
        if (null !== tt)
          for (let ht = tt[0]; ht < tt[0] + tt[1]; ht++) pt.push(ht)
      }
      return pt
    }

    function Hp(tt) {
      const pt = [];
      for (let ht = 0; ht < Cp.length; ht++) Cp[ht] === tt && pt.push(ht);
      return pt
    }
    const Vp = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      cp = Yp.e.Di * Yp.e.playerEyeToHeightRatio,
      zp = [0, 0, -1, 0, 1, 0],
      ap = Bp.indexOf("note");

    function Ep(tt) {
      return tt >= 0 ? Math.min(1, tt) : 0
    }
    class Sp {
      constructor(tt, pt, ht, Lt, Rt) {
        this.group = tt, this.loudness = pt, this.startMs = ht, this.howl = Lt, this.host = Rt, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const tt = this.host.alive(this.id);
        return tt ? 1e3 * this.howl.duration(this.id) / tt.rate : 0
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
    class Jp {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = tt, this.listener = pt, this.now = ht, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Fp.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: tt => this.aliveVoice(tt),
          started: tt => this.started.has(tt),
          drop: tt => {
            var pt;
            null === (pt = this.live.get(tt)) || void 0 === pt || pt.howl.stop(tt), this.forget(tt)
          }
        }, this.handlers = {
          playSound: (tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) => {
            if (Lt >= Mp.length) return;
            const et = 0 !== (Rt & rt.me.Loop);
            (0, Wp.m)("audio") && Mp[Lt].startsWith("water") && (0, Wp.j)("audio", `water: play ${Mp[Lt]} volume ${bt.toFixed(2)}${et?" loop":""}${Rt&rt.me.TwoD?"":" spatial (not the local player's)"}`), Rt & rt.me.TwoD ? this.start(Lt, !1, bt, At, Ut, et, wp(Lt)) : this.startSpatial(Lt, bt, At, Ut, et, tt, pt, ht, Gt, this.earDistSq(tt, pt, ht), wp(Lt))
          },
          soundPos: (tt, pt, ht, Lt) => {
            const Rt = this.core.get(Lt);
            var At;
            void 0 !== Rt && (null === (At = this.live.get(Rt)) || void 0 === At || At.howl.pos(ht, pt, tt, Rt))
          },
          soundSet: (tt, pt, ht, Lt) => {
            const Rt = this.core.get(tt),
              At = void 0 === Rt ? void 0 : this.live.get(Rt);
            void 0 !== Rt && At && (this.setRel(Rt, pt), At.rate = ht, At.howl.rate(ht, Rt), At.spatial && At.howl.pannerAttr({
              refDistance: Lt
            }, Rt))
          },
          soundFade: (tt, pt, ht, Lt) => {
            const Rt = this.core.get(tt);
            void 0 !== Rt && this.fade(Rt, pt, ht, 0 !== (Lt & rt.ie.StopAfter))
          },
          soundStop: tt => {
            const pt = this.core.get(tt);
            var ht;
            void 0 !== pt && (null === (ht = this.live.get(pt)) || void 0 === ht || ht.howl.stop(pt), this.forget(pt))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new vp(((tt, pt) => this.howl(tt, pt)), (tt => {
          this.errors++, console.error("Audio preload failed", tt)
        }), Lt)
      }
      preload(tt) {
        this.loader.preload(tt)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let tt = 0; tt < Mp.length; tt++) {
          if (dp.b.has(Bp[Cp[tt]])) continue;
          const pt = [];
          for (const ht of [!1, !0]) {
            const Lt = th(tt, ht),
              Rt = this.howls.get(Lt);
            void 0 !== Rt && "loading" !== Rt.state() && pt.push({
              key: Lt,
              howl: Rt
            })
          }
          if (pt.some((tt => {
              let {
                howl: pt
              } = tt;
              return "loaded" === pt.state()
            })))
            for (const {
                key: tt,
                howl: ht
              }
              of pt) this.howls.delete(tt), "loaded" === ht.state() ? (0, sp.g)(ht) : ht.unload()
        }
      }
      onAudioEvent(tt, pt, ht, Lt) {
        if (tt < rt.r.PlaySound || tt > rt.r.SoundReset) return !1;
        try {
          return (0, rt.se)(tt, pt, ht, Lt, this.handlers)
        } catch (Rt) {
          return this.errors++, console.error("Audio event failed", Rt), !0
        }
      }
      applyListener(tt) {
        const pt = 0 !== rt.C.underwater(tt, 0);
        pt !== this.underwater && (this.underwater = pt, this.listener.muffle(pt));
        const ht = 0 !== rt.C.waterNear(tt, 0);
        if (ht !== this.waterNear && (this.waterNear = ht, ht)) try {
          for (const tt of xp(gp.e)) {
            const pt = this.howl(tt, !1);
            "unloaded" === pt.state() && pt.load()
          }
        } catch (At) {
          this.errors++, console.error("Audio preload failed", At)
        }
        const Lt = this.nextPose;
        for (let bt = 0; bt < 3; bt++) Lt[2 - bt] = rt.C.listener(tt, 0, bt), Lt[5 - bt] = rt.C.forward(tt, 0, bt), Lt[8 - bt] = rt.C.up(tt, 0, bt);
        0 === Lt[3] && 0 === Lt[4] && 0 === Lt[5] && Lt.set(this.posed ? this.pose.subarray(3) : zp, 3);
        for (let bt = 0; bt < 9; bt++)
          if (!Number.isFinite(Lt[bt])) return;
        const Rt = this.pose;
        if (this.posed) {
          let tt = !0;
          for (let pt = 0; pt < 9 && tt; pt++) tt = Lt[pt] === Rt[pt];
          if (tt) return
        }
        this.listener.apply(Lt) && (Rt.set(Lt), this.posed = !0)
      }
      playGame(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = yp(tt);
        if (null === Ut) return Zp.d;
        const Gt = Np(Ut),
          et = Ut[1] > 1 ? Ut : null;
        if (!ht) {
          const {
            howl: tt,
            id: ht
          } = this.start(Gt, !1, pt, 0, 1, bt, et);
          return this.gameSound(tt, ht, !1)
        }
        const kt = ht[0],
          mt = ht[1] + cp,
          Tt = ht[2];
        if (!Number.isFinite(kt) || !Number.isFinite(mt) || !Number.isFinite(Tt)) return Zp.d;
        let Ot;
        if (Lt) {
          const tt = kt - Lt[0],
            pt = mt - Lt[1],
            ht = Tt - Lt[2];
          if (Ot = tt * tt + pt * pt + ht * ht, Ot > Rt * Rt) return Zp.d
        } else Ot = this.earDistSq(kt, mt, Tt);
        const rt = this.startSpatial(Gt, pt, 0, 1, bt, kt, mt, Tt, At, Ot, et);
        return rt ? this.gameSound(rt.howl, rt.id, !0) : Zp.d
      }
      setMaster(tt, pt) {
        this.level = Ep(tt);
        const ht = pt ? this.level : 0;
        if (ht !== this.master) {
          this.master = ht;
          for (const [tt, pt] of this.live) pt.fadeMs = 0, pt.gain = pt.rel * this.master, pt.howl.volume(pt.gain, tt)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const pt of [...this.core.values()]) {
          var tt;
          null === (tt = this.live.get(pt)) || void 0 === tt || tt.howl.stop(pt)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [tt, pt] of [...this.live]) pt.howl.stop(tt), this.forget(tt);
        this.core.clear()
      }
      gameSound(tt, pt, ht) {
        const Lt = {
          stop: () => (this.live.has(pt) && tt.stop(pt), Lt),
          fade: (tt, ht, Rt) => {
            var At, bt;
            const Ut = this.level > 0 ? ht / this.level : ht > 0 && null !== (At = null === (bt = this.live.get(pt)) || void 0 === bt ? void 0 : bt.rel) && void 0 !== At ? At : 0;
            return this.fade(pt, Ut, Rt, !1), Lt
          },
          rate: ht => {
            const Rt = this.live.get(pt);
            return Rt && (Rt.rate = function(tt) {
              return tt > 0 && tt < 1 / 0 ? tt : 1
            }(ht), tt.rate(Rt.rate, pt)), Lt
          },
          getVolume: () => {
            var tt, ht;
            return (null !== (tt = null === (ht = this.live.get(pt)) || void 0 === ht ? void 0 : ht.rel) && void 0 !== tt ? tt : 0) * this.level
          },
          getRelativeVolume: () => {
            var tt, ht;
            return null !== (tt = null === (ht = this.live.get(pt)) || void 0 === ht ? void 0 : ht.rel) && void 0 !== tt ? tt : 0
          },
          setRelativeVolume: tt => (this.setRel(pt, tt), Lt),
          setPannerAttr: Rt => {
            if (ht && this.live.has(pt)) {
              const ht = {
                ...Vp,
                refDistance: Kp.k
              };
              for (const [tt, pt] of Object.entries(Rt)) "number" !== typeof pt && "string" !== typeof pt || (ht[tt] = pt);
              tt.pannerAttr({
                coneOuterAngle: ht.coneOuterAngle
              }, pt), tt.pannerAttr(ht, pt)
            }
            return Lt
          },
          setPosition: Rt => (ht && this.live.has(pt) && Number.isFinite(Rt[0] + Rt[1] + Rt[2]) && tt.pos(Rt[2], Rt[1], Rt[0], pt), Lt),
          setMuffle: ht => (this.live.has(pt) && this.listener.muffleSound(tt, pt, ht), Lt)
        };
        return Lt
      }
      startSpatial(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
        const mt = this.howl(tt, !0);
        let Tt = null;
        if (!Rt) {
          if (this.failed.has(mt)) return null;
          const ht = Cp[tt] === ap ? null : (0, Fp.d)(Mp[tt]),
            Lt = (0, Fp.c)(Ep(pt), Math.sqrt(et), Gt);
          if (Tt = new Sp(ht, Lt, this.now(), mt, this.voiceHost), !this.voices.admit(Tt)) return null
        }
        this.loadOnFirstPlay(mt, kt, !0);
        const Ot = function(tt, pt, ht, Lt, Rt) {
          if ("loaded" !== tt.state() || 0 !== tt._queue.length || !Number.isFinite(pt + ht + Lt)) return Rt();
          tt._pos = [Lt, ht, pt];
          try {
            return Rt()
          } finally {
            tt._pos = null
          }
        }(mt, At, bt, Ut, (() => this.start(tt, !0, pt, ht, Lt, Rt, kt)));
        return Tt && (Tt.id = Ot.id, Tt.direct = "loaded" === mt.state() && !mt._playLock), mt.pannerAttr({
          coneOuterAngle: 360
        }, Ot.id), mt.pannerAttr({
          ...Vp,
          refDistance: Gt
        }, Ot.id), mt.pos(Ut, bt, At, Ot.id), !Rt && this.posed && (0, Pp.i)() && (0, Pp.f)(Bp[Cp[tt]], Mp[tt], At - this.pose[2], Ut - this.pose[0]), Ot
      }
      aliveVoice(tt) {
        const pt = this.live.get(tt);
        if (!pt) return;
        const ht = pt.howl._soundById(tt);
        if (ht && !ht._ended) return pt;
        this.forget(tt)
      }
      earDistSq(tt, pt, ht) {
        if (!this.posed) return 0;
        const Lt = tt - this.pose[2],
          Rt = pt - this.pose[1],
          At = ht - this.pose[0];
        return Lt * Lt + Rt * Rt + At * At
      }
      start(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = Ep(ht),
          Gt = this.howl(tt, pt);
        this.loadOnFirstPlay(Gt, bt, pt);
        const et = Gt.play(sp.e),
          kt = Ut * this.master;
        return Gt.volume(kt, et), this.live.set(et, {
          howl: Gt,
          rel: Ut,
          gain: kt,
          fadeFrom: kt,
          fadeAt: 0,
          fadeMs: 0,
          rate: Rt,
          handle: Lt,
          spatial: pt,
          stopTimer: void 0
        }), 0 !== Lt && this.core.set(Lt, et), 1 !== Rt && Gt.rate(Rt, et), At && Gt.loop(!0, et), {
          howl: Gt,
          id: et
        }
      }
      loadOnFirstPlay(tt, pt, ht) {
        "unloaded" === tt.state() && (tt.load(), null !== pt && this.loadPick(pt, ht))
      }
      loadPick(tt, pt) {
        let [ht, Lt] = tt;
        for (let At = ht; At < ht + Lt; At++) {
          var Rt;
          const tt = this.howl(At, pt);
          "unloaded" === tt.state() && "loading" !== (null === (Rt = this.howls.get(th(At, !pt))) || void 0 === Rt ? void 0 : Rt.state()) && tt.load()
        }
      }
      howl(tt, pt) {
        const ht = th(tt, pt);
        let Lt = this.howls.get(ht);
        if (!Lt) {
          const Rt = this.createHowl(Mp[tt], pt);
          Rt.on("end", (tt => {
            Rt.loop(tt) || this.forget(tt)
          })), Rt.on("stop", (tt => {
            this.forget(tt)
          })), Rt.on("play", (tt => {
            this.live.has(tt) && this.started.add(tt)
          })), Rt.on("loaderror", (tt => {
            if ("loaded" !== Rt.state()) {
              this.failed.add(Rt);
              for (const [tt, pt] of this.live) pt.howl === Rt && this.forget(tt)
            } else "number" === typeof tt && this.forget(tt)
          })), this.howls.set(ht, Rt), Lt = Rt
        }
        return Lt
      }
      setRel(tt, pt) {
        const ht = this.live.get(tt);
        ht && (ph(ht), ht.fadeMs = 0, ht.rel = Ep(pt), ht.gain = ht.rel * this.master, ht.howl.volume(ht.gain, tt))
      }
      fade(tt, pt, ht, Lt) {
        const Rt = this.live.get(tt);
        if (!Rt) return;
        ph(Rt);
        const {
          howl: At
        } = Rt, bt = this.gainNow(Rt);
        Rt.rel = Ep(pt), Rt.gain = Rt.rel * this.master;
        const Ut = ht > 0 ? Math.min(ht, 65535) : 0,
          Gt = "loaded" !== At.state() || At._playLock,
          et = 0 === Ut || bt === Rt.gain || Gt && At._queue.some((tt => "fade" === tt.event));
        Rt.fadeMs = et ? 0 : Ut, et ? At.volume(Rt.gain, tt) : (Rt.fadeFrom = bt, Rt.fadeAt = this.now(), At.fade(bt, Rt.gain, Ut, tt)), Lt && (et ? At.stop(tt) : Rt.stopTimer = setTimeout((() => {
          Rt.stopTimer = void 0, At.stop(tt)
        }), Ut))
      }
      gainNow(tt) {
        if (tt.fadeMs > 0) {
          const pt = (this.now() - tt.fadeAt) / tt.fadeMs;
          if (pt < 1) return tt.fadeFrom + (tt.gain - tt.fadeFrom) * Math.max(0, pt);
          tt.fadeMs = 0
        }
        return tt.gain
      }
      forget(tt) {
        this.started.delete(tt);
        const pt = this.live.get(tt);
        pt && (ph(pt), this.live.delete(tt), 0 !== pt.handle && this.core.get(pt.handle) === tt && this.core.delete(pt.handle))
      }
    }

    function th(tt, pt) {
      return 2 * tt + (pt ? 1 : 0)
    }

    function ph(tt) {
      void 0 !== tt.stopTimer && (clearTimeout(tt.stopTimer), tt.stopTimer = void 0)
    }
    var hh = ht(45442),
      Lh = ht(43482);
    class Rh {
      constructor(tt, pt, ht, Lt) {
        this.key = tt, this.model = pt, this.host = Lt, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.OE = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Wr = !1, this.capacity = Math.max(1, Math.ceil(ht)), this.records = new Float32Array(this.capacity * Op.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * rt.Cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Lt.cmd())
      }
      setOrigin(tt, pt, ht) {
        this.origin[0] = tt, this.origin[1] = pt, this.origin[2] = ht
      }
      markDirty(tt) {
        !this.Wr && tt >= 0 && tt < this.capacity && tt < rt.Cc.Max && this.pf(tt, tt + 1)
      }
      commit(tt) {
        if (this.Wr) return;
        (tt = Math.min(Math.max(Math.floor(tt), 0), this.capacity, rt.Cc.Max)) > this.count && this.pf(this.count, tt), this.count = tt;
        const {
          origin: pt,
          sentOrigin: ht,
          dirtyList: Lt
        } = this, Rt = this.OE !== tt, At = ht[0] !== pt[0] || ht[1] !== pt[1] || ht[2] !== pt[2];
        if (0 === Lt.length && !Rt && !At) return;
        const bt = this.host.cmd();
        if (!bt || !this.make(bt)) return;
        const Ut = Lt.length,
          {
            records: Gt,
            tailView: et
          } = this;
        for (let kt = 0; kt < Ut; kt++) {
          const tt = Lt[kt],
            pt = tt * Op.e,
            ht = kt * rt.Cc.Bytes,
            Rt = 0 !== Gt[pt + Op.g] ? rt.Cc.Hidden : 0;
          et.setUint32(ht, (tt | Rt) >>> 0, !0), et.setFloat32(ht + 4, Gt[pt], !0), et.setFloat32(ht + 8, Gt[pt + 1], !0), et.setFloat32(ht + 12, Gt[pt + 2], !0)
        }
        if ((0, rt.We)(bt, 0, this.key, tt, pt, Ut, this.tailOf(Ut))) {
          for (let tt = 0; tt < Ut; tt++) this.isDirty[Lt[tt]] = 0;
          Lt.length = 0, this.OE = tt, ht[0] = pt[0], ht[1] = pt[1], ht[2] = pt[2]
        }
      }
      grow(tt) {
        (tt = Math.ceil(tt)) <= this.capacity || this.Wr || (this.records = (0, Lh.b)(this.records, new Float32Array(tt * Op.e)), this.isDirty = (0, Lh.b)(this.isDirty, new Uint8Array(tt)), this.tail = new Uint8Array(tt * rt.Cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = tt)
      }
      dispose() {
        this.Wr || (this.Wr = !0, this.host.Wr(this, this.made ? this.key : null))
      }
      make(tt) {
        if (!this.made && tt) {
          const {
            item: pt,
            scale: ht,
            yaw: Lt
          } = this.model;
          this.made = (0, rt._e)(tt, 0, this.key, pt, ht, Lt)
        }
        return this.made
      }
      tailOf(tt) {
        const pt = tt * rt.Cc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === pt || (this.tailCut = this.tail.subarray(0, pt)), this.tailCut
      }
      pf(tt, pt) {
        const {
          dirtyList: ht,
          isDirty: Lt
        } = this;
        for (let Rt = tt; Rt < pt; Rt++) 0 === Lt[Rt] && (Lt[Rt] = 1, ht.push(Rt))
      }
    }
    var Ah = ht(716),
      bh = ht(46676);
    const Uh = new TextEncoder,
      Gh = new Uint8Array(0),
      eh = [0, 0, 0];
    class kh {
      constructor(tt, pt) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: tt,
          serverId: pt,
          owes: tt => {
            this.owing.add(tt)
          },
          settled: (tt, pt) => {
            this.owing.delete(tt), pt && this.live.delete(tt)
          }
        }
      }
      create(tt, pt) {
        return ht = tt, Ah.l.includes(ht) ? this.add({
          lifeform: kt.h.indexOf(tt)
        }, pt) : null;
        var ht
      }
      createCosmetic(tt, pt) {
        const ht = bh.COSMETIC_MODEL_KEYS.get(tt);
        return void 0 === ht ? null : this.add({
          attachment: ht
        }, pt)
      }
      add(tt, pt) {
        const ht = new mh(++this.keys, tt, pt, this.host);
        return this.live.add(ht), ht
      }
      disposeAll() {
        for (const tt of [...this.live]) tt.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const tt = this.host.cmd();
        for (const pt of this.owing)
          if (!pt.sync(tt)) return
      }
    }
    class mh {
      constructor(tt, pt, ht, Lt) {
        this.key = tt, this.source = pt, this.scale = ht, this.host = Lt, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Gh, this.perch = null, this.owed = 1, this.Wr = !1, this.sync()
      }
      setPose(tt, pt) {
        this.Wr || (this.feet[0] = tt[0], this.feet[1] = tt[1], this.feet[2] = tt[2], this.yaw = pt, this.owed |= 2, this.sync())
      }
      setVisible(tt) {
        this.Wr || tt === this.visible || (this.visible = tt, this.owed |= 4, this.sync())
      }
      setClip(tt) {
        this.Wr || tt === this.clip || (this.clip = tt, this.clipBytes = null === tt ? Gh : Uh.encode(tt), this.owed |= 16, this.sync())
      }
      setPerch(tt) {
        this.Wr || (this.perch = tt, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Wr || (this.Wr = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(tt) ? (this.host.settled(this, this.Wr), !0) : (this.host.owes(this), !1)
      }
      write(tt) {
        if (!tt) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, rt.ff)(tt, 0, this.key, this.source.lifeform, this.scale) : (0, rt.He)(tt, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: pt,
          perch: ht
        } = this, Lt = (2 & pt ? rt.cd.Pose : 0) | (4 & pt ? rt.cd.Visible : 0) | (16 & pt ? rt.cd.Clip : 0) | (32 & pt ? rt.cd.Perch : 0);
        if (0 !== Lt) {
          var Rt, At;
          if (!(0, rt.bf)(tt, 0, this.key, Lt, this.visible ? 1 : 0, ht ? 1 : 0, this.feet, this.yaw, ht ? this.host.serverId(ht.wh) : 0, null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.offset) && void 0 !== Rt ? Rt : eh, null !== (At = null === ht || void 0 === ht ? void 0 : ht.yaw) && void 0 !== At ? At : 0, 16 & pt ? this.clipBytes : Gh)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, rt.af)(tt, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Th = ht(45655);

    function Oh(tt, pt, ht, Lt) {
      return (0, Th.c)(), (0, rt.Rf)(tt, pt, ht, Lt)
    }
    var rh = ht(45432),
      fh = ht(45667);
    const Kh = [0, 0, 0],
      ih = [0, 0, 0],
      qh = [0, 0, 0],
      oh = [0, 0, 0],
      Ih = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Qh = [0, 0, 0],
      Yh = [0, 0],
      Bh = [1, 1, 1],
      Dh = 1 / 3;
    const Mh = rp.h;

    function Ch(tt) {
      const pt = rp.d[tt],
        ht = pt && rp.h[pt.mainMultiblock];
      return ht && {
        main: ht,
        x: pt.compX,
        y: pt.compY,
        z: pt.compZ
      }
    }

    function jh(tt) {
      if (null === tt || void 0 === tt) return rt.jd;
      const pt = +tt;
      return Number.isInteger(pt) && pt >= -2147483648 && pt <= 2147483647 && String(pt) === String(tt) ? pt : rt.jd
    }

    function lh(tt, pt, ht) {
      return (0, rt.Vf)(tt, 0, pt, null !== ht && void 0 !== ht ? ht : Number.NaN)
    }
    class Xh {
      constructor(tt) {
        this.deps = tt, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new kh((() => this.deps.cmd()), jh), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new op.e((tt => {
          const pt = this.deps.sendCmd();
          null !== pt && Oh(pt, 0, rh.c.GameCodeMessage, (0, Zt.g)((0, rh.t)(tt)))
        }), (() => this.deps.connectionSuspended()), op.f), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Wr: (tt, pt) => {
            this.livePools.delete(tt), null !== pt && (this.owedFrees.push(pt), this.flushOwed())
          }
        }, this.api = tt.api, this.live = tt.live, this.chunks = tt.chunks, this.items = tt.items, this.tables = tt.tables
      }
      isLocal(tt) {
        return null !== tt && void 0 !== tt && +tt === this.api.localId
      }
      assertLocal(tt, pt) {
        if (!this.isLocal(tt)) throw new Error(`Attempted to ${pt} for a player that is not the local player`)
      }
      EY(tt) {
        const pt = this.api.EY(tt);
        if (!pt) throw new Error(`Entity ${tt} has no replicated position`);
        return pt
      }
      checkValid(tt) {
        return !!this.deps.isSessionLive() && (null === tt || void 0 === tt || this.api.checkValid(tt))
      }
      isAlive(tt) {
        return !1 !== this.api.isAlive(tt)
      }
      getItemStat(tt, pt, ht) {
        return this.isLocal(tt) || null !== tt && "Player" === this.api.getEntityType(tt) ? this.tables.getItemStat(pt, ht) : this.tables.getDefaultItemStat(pt, ht)
      }
      getClientOption(tt, pt) {
        return this.assertLocal(tt, "get a client option"), this.tables.getClientOption(pt)
      }
      openShop(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(tt, "open shop"), bt.m.bm("showShopFromServer", {
          toggle: pt,
          yh: ht
        }, !0)
      }
      sendMessage(tt, pt, ht) {
        this.assertLocal(tt, "send a message");
        const Lt = "string" === typeof pt ? [{
          str: pt,
          style: ht
        }] : pt;
        bt.m.bm("chat", {
          content: Lt
        }, !0)
      }
      getEntityType(tt) {
        return this.api.getEntityType(tt)
      }
      getEntityName(tt) {
        const pt = jh(tt);
        return pt === rt.jd ? void 0 : (0, hh.h)(this.api, pt)
      }
      hasEffect(tt, pt) {
        const ht = jh(tt);
        return ht !== rt.jd && (0, hh.f)(this.api, ht, pt)
      }
      getMetaInfo(tt) {
        return this.tables.getMetaInfo(tt)
      }
      getPlayerDbId(tt) {
        return this.assertLocal(tt, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(tt, pt, ht) {
        if (!this.chunks.dataCleared(tt, pt, ht)) return (0, hh.e)(this.api, tt, pt, ht)
      }
      Li(tt, pt, ht, Lt) {
        this.setBlockId(tt, pt, ht, this.tables.getItemId(Lt))
      }
      setOtherEntitySetting(tt, pt, ht, Lt) {
        if (!this.isLocal(tt)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(rt.rd, ht)) throw new Error(`Unknown other-entity setting ${ht}`);
        const Rt = rt.rd[ht],
          At = jh(pt);
        if (At === rt.jd || !this.deps.beforeWrite()) return;
        const bt = (0, Zt.g)(Lt);
        if (bt.length > 16384) throw new Error(`The other-entity setting ${ht}'s value is over 16384 bytes`);
        const Ut = this.api.memoryView(Uint8Array, this.api.scratch(), bt.length, "set_other_entity_setting's value");
        Ut && (Ut.set(bt), this.api.queries.setOtherEntitySetting(At, Rt, bt.length))
      }
      getPositionView(tt) {
        return this.live.position(+tt)
      }
      readDrawnPosition(tt, pt) {
        return this.api.readDrawnPosition(jh(tt), pt)
      }
      getDrawnHeading(tt) {
        const pt = this.drawnEntity(tt);
        if (!pt) return null;
        if (1 === rt.Fb.headingIsDrawn(pt, 0)) return rt.Fb.heading(pt, 0);
        const ht = this.api.apiView;
        return this.isLocal(tt) && 0 === (rt.y.playerFlags(ht, 0) & rt.Td.FreeCam) ? rt.y.heading(ht, 0) : null
      }
      getDrawnEyeHeight(tt) {
        const pt = this.drawnEntity(tt),
          ht = pt ? rt.Fb.eyeHeight(pt, 0) : 0;
        return ht > 0 ? ht : null
      }
      isArmourPartWorn(tt, pt) {
        const ht = this.drawnEntity(tt);
        return null !== ht && 0 !== (rt.Fb.armourWorn(ht, 0) & 1 << kt.d.indexOf(pt))
      }
      drawnEntity(tt) {
        const pt = jh(tt);
        return pt === rt.jd || this.api.queries.directorEntity(pt) < rt.Fb.BYTES ? null : this.api.scratchData(rt.Fb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(tt) {
        const pt = jh(tt);
        return pt !== rt.jd && 1 === this.api.queries.entityDrawn(pt)
      }
      getPlayerIds() {
        return fh.c.ids()
      }
      getPlayerCosmetics(tt) {
        var pt;
        return null !== (pt = (0, fh.g)(tt)) && void 0 !== pt ? pt : null
      }
      getLocalPlayerMovement() {
        const tt = rt.y.playerFlags(this.api.apiView, 0);
        return 0 === (tt & rt.Td.Replay) && this.api.readDrawnPosition(this.api.localId, qh) ? {
          onGround: 0 !== (tt & rt.Td.OnGround),
          jumpHeld: 0 !== (tt & rt.Td.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, fp.z)(this.deps.localPhysicsType())
      }
      oAt(tt) {
        return this.isLocal(tt) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var tt, pt;
        return "Gun" === (null === (tt = this.aliveHeld()) || void 0 === tt || null === (pt = tt.typeObj) || void 0 === pt ? void 0 : pt.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var tt, pt;
        const ht = (0, ip.c)(Lt.b.get("crosshairGameView"), Lt.b.get("crosshairShownOverride"));
        if (null !== ht) return ht;
        const Rt = null === (tt = this.aliveHeld()) || void 0 === tt ? void 0 : tt.typeObj,
          At = "Gun" === (null === Rt || void 0 === Rt ? void 0 : Rt.type),
          bt = At || !0 === (null === Rt || void 0 === Rt ? void 0 : Rt.showsAimingUi),
          Ut = 0 === (rt.y.playerFlags(this.api.apiView, 0) & rt.Td.ZoomFirstPerson),
          Gt = null !== (pt = this.tables.getClientOption("gunshotOrigin")) && void 0 !== pt ? pt : null;
        return (0, ip.j)({
          gun: At,
          aimable: bt
        }, Ut, (0, qp.b)(), Gt)
      }
      setCrosshairShown(tt) {
        Lt.b.set({
          crosshairShownOverride: tt
        })
      }
      getInventoryFreeSlotCount(tt) {
        return this.isLocal(tt) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(tt) {
        return this.isLocal(tt) ? this.items.selectedSlot : null
      }
      getItemSlot(tt, pt) {
        return this.isLocal(tt) ? this.items.slot(pt) : null
      }
      swapInventorySlots(tt, pt) {
        return this.items.swap(tt, pt)
      }
      isPlayerCrouching(tt) {
        if (this.isLocal(tt)) return 0 !== (rt.y.playerFlags(this.api.apiView, 0) & rt.Td.Crouching);
        const pt = jh(tt);
        return pt !== rt.jd && 1 === this.api.queries.entityCrouching(pt)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (rt.y.playerFlags(this.api.apiView, 0) & rt.Td.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.JLt()
      }
      getActionRay() {
        const tt = this.api.apiView;
        for (let pt = 0; pt < 3; pt++) Ih.origin[pt] = rt.y.rRt(tt, 0, pt), Ih.direction[pt] = rt.y.actionDir(tt, 0, pt);
        return Ih
      }
      canModifyBlockAt(tt, pt, ht) {
        return 1 === this.api.queries.canModify(tt, pt, ht)
      }
      isSolidToPlayerBlockId(tt) {
        return this.tables.isSolidBlockId(tt) && !this.chunks.isWalkThrough(tt)
      }
      blockNameToBlockId(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(tt, pt)
      }
      blockIdToBlockName(tt) {
        return this.tables.nameOfId(tt)
      }
      vRt(tt, pt, ht, Lt, Rt) {
        return 1 === this.api.queries.terrainBlocked(Lt, tt, pt, ht, jh(null !== Rt && void 0 !== Rt ? Rt : null))
      }
      getChunkVersion(tt, pt, ht) {
        return this.chunks.version(tt, pt, ht)
      }
      scanBlocks(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        return this.chunks.scan(tt, pt, ht, Lt, Rt, At, bt, Ut)
      }
      readColumnTops(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        this.chunks.columnTops(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(tt, pt, ht) {
        return this.chunks.isLoaded(tt, pt, ht)
      }
      getBlockId(tt, pt, ht) {
        return this.chunks.Vk(tt, pt, ht)
      }
      playSound(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(tt)) return null;
        const bt = this.playSoundFrom(pt, ht, Rt, At);
        return 1 === Lt ? bt : bt.rate(Lt)
      }
      preloadSounds(tt) {
        var pt, ht;
        null === (pt = (ht = this.deps).preloadSounds) || void 0 === pt || pt.call(ht, tt)
      }
      prepareSoundMuffle(tt) {
        (0, Qp.i)(tt)
      }
      playSoundFrom(tt, pt, ht, Lt) {
        var Rt, At;
        const bt = this.deps.playSound;
        if (!bt) return Zp.d;
        const Ut = null === ht || void 0 === ht ? void 0 : ht.gA,
          Gt = null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.maxHearDist) && void 0 !== Rt ? Rt : Kp.i,
          et = null !== (At = null === ht || void 0 === ht ? void 0 : ht.refDistance) && void 0 !== At ? At : Kp.k;
        let kt = null;
        if (Array.isArray(Ut)) Kh[0] = Ut[0], Kh[1] = Ut[1], Kh[2] = Ut[2], kt = Kh;
        else if (void 0 !== Ut && null !== Ut) {
          const tt = jh(Ut);
          if (!this.api.isLocal(tt)) {
            if (!this.api.readPosition(tt, Kh)) return Zp.d;
            kt = Kh
          }
        }
        return bt(tt, pt, kt, kt && this.ear(), Gt, et, Lt)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, ih)) ih[1] += cp;
        else {
          const tt = this.api.apiView;
          if (0 === rt.y.viewProj(tt, 0, 3) && 0 === rt.y.viewProj(tt, 0, 7) && 0 === rt.y.viewProj(tt, 0, 11)) return null;
          for (let pt = 0; pt < 3; pt++) ih[pt] = rt.y.eye(tt, 0, pt)
        }
        return Number.isFinite(ih[0] + ih[1] + ih[2]) ? ih : null
      }
      setBlockId(tt, pt, ht, Lt) {
        if (!Number.isInteger(Lt) || Lt < 0 || Lt > 65535) throw new Error(`Invalid block id ${Lt}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(tt, pt, ht)) return;
        const Rt = Math.floor(tt),
          At = Math.floor(pt),
          bt = Math.floor(ht),
          Ut = this.predictedCells(Rt, At, bt, Lt);
        if (1 === this.api.queries.Li(Rt, At, bt, Lt)) {
          for (let tt = 0; tt < Ut.length; tt += 5) this.chunks.setOverlay(Ut[tt], Ut[tt + 1], Ut[tt + 2], Ut[tt + 3], 1 === Ut[tt + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(tt, pt) {
        return this.deps.particles.create(tt, pt)
      }
      playParticleEffect(tt) {
        this.deps.particles.playEffect(tt)
      }
      burstParticlePreset(tt, pt, ht) {
        this.deps.particles.burstPreset(tt, pt, ht)
      }
      createGameMesh(tt, pt, ht) {
        const Lt = ++this.meshKeys,
          Rt = this.deps.cmd();
        if (!Rt) return Lt;
        const {
          look: At,
          colour: bt
        } = function(tt) {
          switch (tt.kind) {
            case void 0:
            case "flatEmissive":
              return tt.onTop ? {
                look: rt.lc.FlatOnTop,
                colour: [...tt.rgb, tt.alpha]
              } : tt.opaque ? {
                look: rt.lc.FlatOpaque,
                colour: [...tt.rgb, 1]
              } : {
                look: rt.lc.Flat,
                colour: [...tt.rgb, tt.alpha]
              };
            case "chevronPath":
              return {
                look: rt.lc.Chevrons, colour: [...(0, Ip.b)(tt.colour), tt.alpha]
              };
            case "furnaceFire":
              return {
                look: rt.lc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(pt), Ut = Math.floor(tt.positions.length / 3), Gt = function(tt, pt) {
          const ht = Math.floor(tt.positions.length / 3),
            Lt = tt.indices.length,
            Rt = ht * (pt ? 5 : 3),
            At = new Uint8Array(4 * (Rt + Lt)),
            bt = new DataView(At.buffer);
          for (let et = 0; et < 3 * ht; et++) bt.setFloat32(4 * et, tt.positions[et], !0);
          if (pt) {
            var Ut;
            const pt = null !== (Ut = tt.uvs) && void 0 !== Ut ? Ut : [];
            for (let tt = 0; tt < 2 * ht; tt++) {
              var Gt;
              bt.setFloat32(4 * (3 * ht + tt), null !== (Gt = pt[tt]) && void 0 !== Gt ? Gt : 0, !0)
            }
          }
          for (let et = 0; et < Lt; et++) bt.setUint32(4 * (Rt + et), tt.indices[et], !0);
          return At
        }(tt, (0, Op.i)(pt));
        return (0, rt.Qe)(Rt, 0, Lt, At, bt, ht, Ut, tt.indices.length, Gt) && this.liveMeshes.add(Lt), Lt
      }
      setGameMesh(tt, pt) {
        var ht;
        const Lt = this.deps.cmd();
        if (!Lt) return;
        let Rt = 0;
        pt.anchor && (Rt |= rt.mc.Anchor, Qh[0] = pt.anchor[0], Qh[1] = pt.anchor[1], Qh[2] = pt.anchor[2]), void 0 !== pt.visible && (Rt |= rt.mc.Visible), pt.uvOffset && (Rt |= rt.mc.UvOffset, Yh[0] = pt.uvOffset[0], Yh[1] = pt.uvOffset[1]);
        const At = null !== (ht = pt.visibility) && void 0 !== ht ? ht : 1;
        void 0 !== pt.visibility && (Rt |= rt.mc.Visibility), pt.scale && (Rt |= rt.mc.Scale, Bh[0] = pt.scale[0], Bh[1] = pt.scale[1], Bh[2] = pt.scale[2]), 0 !== Rt && (0, rt.Ue)(Lt, 0, tt, Rt, pt.visible ? 1 : 0, Qh, Yh, At, Bh)
      }
      disposeGameMesh(tt) {
        const pt = this.deps.cmd();
        pt && !(0, rt.Re)(pt, 0, tt) || this.liveMeshes.delete(tt)
      }
      hasPackModel(tt) {
        var pt, ht, Lt;
        return null !== (pt = null === (ht = (Lt = this.deps).hasPackModel) || void 0 === ht ? void 0 : ht.call(Lt, tt)) && void 0 !== pt && pt
      }
      disposeGameOutput() {
        const tt = tt => {
          try {
            tt()
          } catch (pt) {
            console.error("Error freeing client game output", pt)
          }
        };
        for (const pt of [...this.liveMeshes]) tt((() => {
          this.disposeGameMesh(pt)
        }));
        for (const pt of [...this.livePools]) tt((() => {
          pt.dispose()
        }));
        tt((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), tt((() => {
          this.setGroundArrowStyle(null)
        })), tt((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), tt((() => {
          this.setCrosshairShown(null)
        })), tt((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), tt((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(tt, pt) {
        const ht = this.tables.idOf(tt.item);
        if (void 0 === ht) return null;
        const Lt = new Rh(++this.poolKeys, {
          item: ht,
          scale: tt.scale,
          yaw: tt.yaw
        }, pt, this.poolHost);
        return this.livePools.add(Lt), Lt
      }
      createMobModel(tt, pt) {
        return this.mobModels.create(tt, pt)
      }
      createCosmeticModel(tt, pt) {
        return this.mobModels.createCosmetic(tt, pt)
      }
      setRouteChevrons(tt) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !tt || 0 === tt.cells.length) return;
        const pt = `${tt.colour} ${tt.alpha}`;
        pt !== this.routeLook && (this.routeLook = pt, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(tt) {
          const [pt, ht, Lt] = tt[0].pos, Rt = [], At = [], bt = [];
          return tt.forEach(((tt, Ut) => {
            let {
              pos: Gt,
              way: [et, kt]
            } = tt;
            const mt = Gt[0] - pt + .5,
              Tt = Gt[1] - ht + .04,
              Ot = Gt[2] - Lt + .5,
              [rt, ft] = [.35 * -kt, .35 * et],
              [Kt, it] = [Ut * Dh, (Ut + 1) * Dh],
              qt = Rt.length / 3;
            Rt.push(mt - .5 * et + rt, Tt, Ot - .5 * kt + ft), Rt.push(mt - .5 * et - rt, Tt, Ot - .5 * kt - ft), Rt.push(mt + .5 * et + rt, Tt, Ot + .5 * kt + ft), Rt.push(mt + .5 * et - rt, Tt, Ot + .5 * kt - ft), At.push(0, Kt, 1, Kt, 0, it, 1, it), bt.push(qt, qt + 1, qt + 2, qt + 1, qt + 3, qt + 2)
          })), {
            positions: Rt,
            uvs: At,
            indices: bt
          }
        }(tt.cells), {
          kind: "chevronPath",
          colour: tt.colour,
          alpha: tt.alpha
        }, tt.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(tt) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(tt, 250) / 1e3 * 1.2 * Dh) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(tt) {
        this.pendingStyle = tt, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const tt = this.owedFrees;
        if (0 === tt.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const pt = this.deps.cmd();
        if (!pt) return tt.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let ht = 0;
        for (; ht < tt.length && (0, rt.Ze)(pt, 0, tt[ht]);) ht++;
        tt.splice(0, ht);
        const Lt = this.pendingStyle;
        if (void 0 !== Lt) {
          (Lt ? (0, rt.Wf)(pt, 0, Lt.width, Lt.alpha, 1, Lt.endAtSolidFace ? 1 : 0) : (0, rt.Wf)(pt, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Rt = this.pendingFar;
        void 0 !== Rt && (0, rt.Tf)(pt, 0, null !== Rt && void 0 !== Rt ? Rt : 0, null === Rt ? 1 : 0) && (this.pendingFar = void 0);
        const At = this.pendingTurn;
        void 0 !== At && (0, rt.we)(pt, 0, At.direction, At.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(tt, pt) {
        const ht = this.deps.cmd(),
          Lt = jh(tt);
        ht && Lt !== rt.jd && (0, rt.dg)(ht, 0, Lt, pt)
      }
      setFacingTolerance(tt, pt) {
        const ht = this.deps.cmd(),
          Lt = jh(tt);
        ht && Lt !== rt.jd && lh(ht, Lt, pt)
      }
      forEachEntity(tt) {
        const {
          api: pt
        } = this;
        for (let ht = 0; ht < pt.idStr.length; ht++) {
          const Lt = pt.idStr[ht];
          null === Lt || Qt(pt.kinds[ht]) || tt(Lt)
        }
      }
      getEntityInfo(tt) {
        return this.deps.entityInfo.get(tt)
      }
      isEntityInteractable(tt) {
        const pt = jh(tt);
        return pt !== rt.jd && 1 === this.api.queries.entityInteractable(pt)
      }
      isLocalPlayer(tt) {
        return this.isLocal(tt)
      }
      getLineOwner(tt) {
        var pt;
        const ht = null === (pt = this.deps.entityInfo.get(tt)) || void 0 === pt ? void 0 : pt.meshOpts;
        if (!ht) return null;
        try {
          const {
            lineToEId: tt
          } = JSON.parse(ht);
          return null !== tt && void 0 !== tt ? tt : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const tt = this.api.apiView;
        return oh[0] = rt.y.eye(tt, 0, 0), oh[1] = rt.y.eye(tt, 0, 1), oh[2] = rt.y.eye(tt, 0, 2), oh
      }
      getCameraFar() {
        return rt.y.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(tt) {
        null !== tt && (this.farSet = !0), this.pendingFar = tt, this.flushOwed()
      }
      turnCamera(tt, pt) {
        this.writeTurn({
          direction: [tt[0], tt[1], tt[2]],
          ms: pt
        })
      }
      writeTurn(tt) {
        const pt = this.deps.cmd();
        this.pendingTurn = pt && !(0, rt.we)(pt, 0, tt.direction, tt.ms) ? tt : void 0
      }
      clearPickupDelay(tt) {
        const pt = this.deps.cmd(),
          ht = jh(tt);
        pt && ht !== rt.jd && (0, rt.Ae)(pt, 0, ht)
      }
      sendChat(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ht = this.deps.sendCmd();
        return null !== ht && Oh(ht, 0, rh.c.Chat, (0, Zt.g)((0, rh.k)({
          Jk: tt,
          tm: pt
        })))
      }
      sendMessageToServer(tt, pt) {
        this.gameMessages.push(tt, pt)
      }
      predictedCells(tt, pt, ht, Lt) {
        const Rt = this.chunks,
          At = [],
          bt = (tt, pt, ht, Lt, Rt) => {
            At.push(tt, pt, ht, Lt, this.tables.blockRootId(Rt) === this.tables.blockRootId(Lt) ? 0 : 1)
          },
          Ut = Rt.Vk(tt, pt, ht),
          Gt = Ch(Ut);
        if (Gt) {
          const [Lt, At, et] = [tt - Gt.x, pt - Gt.y, ht - Gt.z], kt = Mh[Rt.Vk(Lt, At, et)], mt = null === kt || void 0 === kt ? void 0 : kt.positions.some((tt => tt.id === Ut && tt.x === Gt.x && tt.y === Gt.y && tt.z === Gt.z));
          for (const tt of (mt && kt ? kt : Gt.main).positions) Rt.Vk(Lt + tt.x, At + tt.y, et + tt.z) === tt.id && bt(Lt + tt.x, At + tt.y, et + tt.z, 0, tt.id)
        }
        const et = Ch(Lt);
        if (et)
          for (const mt of et.main.positions) {
            const [Lt, At, Ut] = [tt + mt.x - et.x, pt + mt.y - et.y, ht + mt.z - et.z];
            bt(Lt, At, Ut, mt.id, Rt.Vk(Lt, At, Ut))
          } else bt(tt, pt, ht, Lt, Ut);
        const kt = this.tables;
        if ((0 !== kt.attachedTopOf(Ut) || 0 !== kt.attachedTopOf(Lt)) && Rt.isLoaded(tt, pt + 1, ht)) {
          let Gt = Rt.Vk(tt, pt + 1, ht);
          for (let Lt = 0; Lt < At.length; Lt += 5) At[Lt] === tt && At[Lt + 1] === pt + 1 && At[Lt + 2] === ht && (Gt = At[Lt + 3]);
          const et = this.attachedTopWrite(Ut, Lt, Gt);
          void 0 !== et && bt(tt, pt + 1, ht, et, Gt)
        }
        return At
      }
      attachedTopWrite(tt, pt, ht) {
        const Lt = this.tables,
          Rt = Lt.attachedTopOf(tt),
          At = Lt.attachedTopOf(pt),
          bt = 0 !== Rt && 0 !== ht && Lt.blockRootId(ht) === Lt.blockRootId(Rt);
        return 0 !== Rt && 0 !== At && Lt.blockRootId(tt) === Lt.blockRootId(pt) ? bt && ht !== At ? At : void 0 : 0 === At || !bt && 0 !== ht ? bt ? 0 : void 0 : At
      }
    }
    const sh = rt.vc + rt.yc * rt.Jc.BYTES,
      dh = 2147483647,
      Wh = new TextDecoder,
      uh = new TextEncoder,
      Ph = Object.freeze({
        cG: 0,
        xk: null,
        amountAddedToSlot: 0
      }),
      gh = new Proxy({}, {
        get: () => () => rt.qd
      });

    function Fh(tt) {
      return Number.isInteger(tt) && tt >= 0 && tt <= 65535
    }

    function nh(tt) {
      return Number.isInteger(tt) && tt >= 0 && tt <= 4294967295
    }
    class vh {
      constructor(tt) {
        this.deps = tt, this.hR = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(rt.yc), this.ids = new Uint16Array(rt.yc), this.amounts = new Uint16Array(rt.yc), this.attrRead = new Float64Array(rt.yc).fill(-1), this.stale = new Uint16Array(rt.yc), this.staleVersion = new Uint32Array(rt.yc), this.instances = new Uint32Array(rt.yc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(tt) {
        var pt;
        return Number.isInteger(tt) && tt >= 0 && tt < this.len && 0 !== this.ids[tt] && null !== (pt = this.facades[tt]) && void 0 !== pt ? pt : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const tt = [];
        for (let pt = 0; pt < Math.min(rt.Dd, this.len); pt++) tt.push(this.slot(pt));
        return tt
      }
      freeSlots() {
        let tt = 0;
        for (let pt = 0; pt < Math.min(rt.Dd - rt.l, this.len); pt++) 0 === this.ids[pt] && tt++;
        return tt
      }
      amountOf(tt) {
        let pt = 0;
        for (let Lt = 0; Lt < Math.min(rt.Dd, this.len); Lt++) {
          const Rt = this.slot(Lt);
          var ht;
          if ((null === Rt || void 0 === Rt ? void 0 : Rt.name) === tt) pt += null !== (ht = Rt.amount) && void 0 !== ht ? ht : 1
        }
        return pt
      }
      instance(tt) {
        var pt;
        return null !== (pt = this.instances[tt]) && void 0 !== pt ? pt : 0
      }
      watch(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      touch() {
        this.version++
      }
      flush(tt) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const ht of [...this.listeners]) try {
            ht()
          } catch (pt) {
            tt(pt)
          }
        }
      }
      chestOpened(tt, pt, ht) {
        this.hR[0] = tt, this.hR[1] = pt, this.hR[2] = ht, this.version++
      }
      refresh() {
        const tt = this.deps.api.apiView,
          pt = rt.y.inventoryViewPtr(tt, 0),
          ht = rt.y.inventoryVersion(tt, 0),
          Lt = rt.y.selectedSlot(tt, 0);
        Lt !== this.selected && (this.selected = Lt, this.version++);
        const Rt = rt.y.slotIcon(tt, 0);
        if (Rt !== this.slotIconId && (this.slotIconId = Rt, this.iconChanged = !0), pt === this.viewPtr && ht === this.viewVersion) return;
        this.viewPtr = pt, this.viewVersion = ht;
        const At = this.deps.api.memoryData(pt, sh, 4, "the inventory view"),
          bt = At ? Math.min(At.getUint32(0, !0), rt.yc) : 0;
        bt !== this.len && (this.len = bt, this.version++);
        let Ut = 0;
        for (let Gt = 0; Gt < rt.yc; Gt++) {
          const tt = rt.vc + Gt * rt.Jc.BYTES,
            pt = null !== At && Gt < bt ? rt.Jc.item(At, tt) : 0;
          if (0 === pt || null === At) {
            0 !== this.ids[Gt] && (this.ids[Gt] = 0, this.attrRead[Gt] = -1, this.instances[Gt]++, this.version++);
            continue
          }
          const ht = rt.Jc.amount(At, tt),
            Lt = rt.Jc.attrVersion(At, tt);
          pt === this.ids[Gt] && ht === this.amounts[Gt] || this.fill(Gt, pt, ht), Lt !== this.attrRead[Gt] && (this.stale[Ut] = Gt, this.staleVersion[Ut] = Lt, Ut++)
        }
        Ut > 0 && this.fetchAttributes(Ut)
      }
      fill(tt, pt, ht) {
        const {
          tables: Lt
        } = this.deps, Rt = pt !== this.ids[tt];
        let At = this.facades[tt];
        At || (At = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[tt] = At), Rt && (At.name = Lt.nameOfId(pt), At.typeObj = Lt.itemType(pt), At.attributes = {
          customAttributes: {}
        }, this.attrRead[tt] = -1, this.instances[tt]++), At.amount = 0 === ht ? null : ht, this.ids[tt] = pt, this.amounts[tt] = ht, this.version++
      }
      fetchAttributes(tt) {
        const {
          api: pt,
          onError: ht
        } = this.deps, Lt = pt.memoryView(Uint16Array, pt.scratch(), tt, "item_attributes_batch's slots");
        if (!Lt) return void this.markRead(tt);
        Lt.set(this.stale.subarray(0, tt));
        const Rt = pt.queries.itemAttributesBatch(tt),
          At = 4294967295 === Rt ? null : pt.memoryData(pt.scratch(), Rt, 4, "item_attributes_batch's answer");
        if (!At) return void this.markRead(tt);
        const bt = new Uint8Array(At.buffer, At.byteOffset, Rt);
        for (let Gt = 0; Gt + 8 <= Rt;) {
          const tt = At.getUint16(Gt, !0),
            pt = At.getUint32(Gt + 4, !0),
            Lt = bt.subarray(Gt + 8, Gt + 8 + pt);
          Gt += 8 + (0, Tt.oe)(pt);
          const Rt = this.facades[tt];
          if (Rt && 0 !== this.ids[tt] && 0 !== pt) {
            try {
              Rt.attributes = JSON.parse(Wh.decode(Lt))
            } catch (Ut) {
              ht(Ut)
            }
            this.version++
          }
        }
        this.markRead(tt)
      }
      markRead(tt) {
        for (let pt = 0; pt < tt; pt++) this.attrRead[this.stale[pt]] = this.staleVersion[pt]
      }
      swap(tt, pt) {
        return Fh(tt) && Fh(pt) && this.settle(this.queries().invSwap(tt, pt))
      }
      move(tt, pt, ht) {
        return Fh(tt) && Fh(pt) && nh(ht) && this.settle(this.queries().invMove(tt, pt, ht))
      }
      quickMove(tt, pt, ht, Lt) {
        var Rt, At;
        if (!Fh(tt) || !Fh(pt) || !Fh(ht) || null !== Lt && !nh(Lt)) return null;
        const bt = this.queries().invQuickMove(tt, pt, ht, null === Lt ? -1 : Math.min(Lt, dh)),
          Ut = bt === rt.qd ? rt.Wb : null !== (Rt = null === (At = this.extras()) || void 0 === At ? void 0 : At[1]) && void 0 !== Rt ? Rt : rt.Wb;
        return this.settle(bt), Ut === rt.Wb ? null : Ut
      }
      remove(tt, pt, ht) {
        return Fh(tt) && nh(pt) && this.settle(this.queries().invRemove(tt, pt, ht ? 1 : 0))
      }
      selectSlot(tt) {
        return Fh(tt) && this.settle(this.queries().selectSlot(tt))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(tt, pt, ht) {
        if (!Fh(tt) || !Number.isInteger(pt)) return !1;
        const [Lt, Rt, At] = ht;
        return this.settle(this.queries().invEnchant(tt, pt, Math.floor(Lt), Math.floor(Rt), Math.floor(At)))
      }
      craft(tt, pt, ht) {
        let Lt;
        try {
          Lt = this.deps.tables.getItemId(tt)
        } catch {
          return Ph
        }
        if (!Fh(pt) || null !== ht && (Number.isNaN(ht) || ht < 0)) return Ph;
        const Rt = null === ht || ht > dh ? -1 : Math.floor(ht),
          At = this.queries().craft(Lt, pt, Rt);
        let bt = Ph;
        const Ut = At === rt.qd ? null : this.extras();
        if (Ut) {
          const [tt, pt, ht] = Ut;
          bt = {
            cG: tt,
            xk: pt === rt.Wb ? null : pt,
            amountAddedToSlot: ht
          }
        }
        return this.settle(At), bt
      }
      salvage(tt, pt, ht) {
        let Lt;
        try {
          Lt = this.deps.tables.getItemId(pt)
        } catch {
          return !1
        }
        return Fh(tt) && Number.isInteger(ht) && this.settle(this.queries().salvage(tt, Lt, Math.max(Math.min(ht, dh), -dh)))
      }
      craftingView(tt, pt, ht) {
        var Lt;
        if (this.stopped) return null;
        const {
          api: Rt,
          onError: At
        } = this.deps, bt = tt ? uh.encode(tt) : null;
        if (null !== bt) {
          if (bt.length > 1024) return At(new Error(`The crafting station ${tt}'s name is over 1024 bytes`)), null;
          const pt = Rt.memoryView(Uint8Array, Rt.scratch(), bt.length, "crafting_view's station");
          if (!pt) return null;
          pt.set(bt)
        }
        const Ut = Fh(pt) && Fh(ht),
          Gt = Rt.queries.craftingView(null !== (Lt = null === bt || void 0 === bt ? void 0 : bt.length) && void 0 !== Lt ? Lt : 0, Ut ? pt : 0, Ut ? ht : 0);
        return Gt < rt.yb.BYTES ? (Rt.reportCorruption(`crafting_view's answer of ${Gt} bytes`), null) : Rt.memoryData(Rt.scratch(), Gt, 1, "crafting_view's answer")
      }
      queries() {
        var tt, pt;
        return !1 === (null === (tt = (pt = this.deps).beforeOp) || void 0 === tt ? void 0 : tt.call(pt)) ? (this.stopped = !0, gh) : this.deps.api.queries
      }
      extras() {
        const {
          api: tt
        } = this.deps;
        return tt.memoryView(Uint32Array, tt.scratch(), 3, "a sync query's extra words")
      }
      settle(tt) {
        if (tt === rt.od)(0, Th.c)();
        else if (tt !== rt.qd) {
          const pt = this.deps.cmd();
          pt && function(tt, pt, ht) {
            return (0, Th.c)(), (0, rt.og)(tt, pt, ht)
          }(pt, 0, tt) || this.deps.onError(new Error(`Sync op ${tt}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), tt !== rt.qd
      }
    }
    const Zh = 1 / .6,
      yh = [0, 1, 0],
      Nh = [0, 0, 0],
      wh = new Uint8Array(0),
      xh = 1.2 * Yp.e.Bi,
      Hh = new TextEncoder,
      Vh = [0, 0, 0],
      ch = [0, 0, 0],
      zh = new Map;

    function ah(tt) {
      let pt = zh.get(tt);
      return pt || (zh.size >= 64 && zh.clear(), pt = Hh.encode(`{"emitRate":${tt}}`), zh.set(tt, pt)), pt
    }

    function Eh(tt) {
      return Number.isFinite(tt) && tt > 0 ? tt : 0
    }

    function Sh(tt, pt) {
      for (let ht = 0; ht < 3; ht++) {
        const Lt = Math.abs(pt[ht]);
        Vh[ht] = tt[ht] - Lt, ch[ht] = 2 * Lt
      }
      return Number.isFinite(Vh[0] + Vh[1] + Vh[2] + ch[0] + ch[1] + ch[2])
    }

    function Jh(tt, pt) {
      return "pos1" === tt || "pos2" === tt ? void 0 : pt
    }

    function tL(tt, pt, ht) {
      return tt.length > rt.Rd.MaxOpts ? (ht(new Error(`${pt}'s particle opts are over ${rt.Rd.MaxOpts} bytes of JSON`)), null) : tt
    }
    const pL = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class hL {
      constructor(tt) {
        this.deps = tt, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(tt, pt) {
        var ht;
        const Lt = this.sink(),
          Rt = null !== (ht = pt.half) && void 0 !== ht ? ht : Nh;
        if (!Lt || this.live >= rt.Rd.MaxLiveKeys || this.nextKey > rt.Rd.MaxKey || !Sh(pt.pos, Rt)) return pL;
        const At = this.nextKey,
          bt = tL(function(tt) {
            var pt, ht, Lt;
            const Rt = JSON.stringify({
              texture: "string" === typeof tt.texture ? tt.texture : "smokePuff",
              capacity: tt.capacity,
              minLifeTime: tt.minLifeTime,
              maxLifeTime: tt.maxLifeTime,
              minSize: tt.minSize,
              maxSize: tt.maxSize,
              minEmitPower: tt.minEmitPower,
              maxEmitPower: tt.maxEmitPower,
              emitRate: Eh(tt.emitRate),
              gravity: null !== (pt = tt.gravity) && void 0 !== pt ? pt : Nh,
              dir1: null !== (ht = tt.dir1) && void 0 !== ht ? ht : yh,
              dir2: null !== (Lt = tt.dir2) && void 0 !== Lt ? Lt : yh,
              colorGradients: tt.colorGradients,
              blendMode: tt.blendMode
            });
            return Hh.encode(Rt)
          }(tt), "createParticles", this.deps.onError),
          Ut = tt.isLocal ? rt.Rd.Local : 0;
        return bt && (0, rt.pf)(Lt, 0, At, 0, rt.Rd.PresetNone, Ut, Vh, ch, bt) ? (this.nextKey++, this.live++, this.started = !0, new LL(this, this.session, At, tt, Rt)) : pL
      }
      playEffect(tt) {
        const pt = this.sink(),
          {
            pos1: ht,
            pos2: Lt
          } = tt;
        if (!pt || !ht || !Lt) return;
        for (let At = 0; At < 3; At++) Vh[At] = Math.min(ht[At], Lt[At]), ch[At] = Math.abs(Lt[At] - ht[At]);
        if (!Number.isFinite(Vh[0] + Vh[1] + Vh[2] + ch[0] + ch[1] + ch[2])) return;
        const Rt = tL(Hh.encode(JSON.stringify(tt, Jh)), "playParticleEffect", this.deps.onError);
        Rt && (0, rt.kf)(pt, 0, 0, rt.Rd.PresetNone, rt.Rd.HasBox, 0, Vh, ch, Rt)
      }
      burstPreset(tt, pt, ht) {
        const Lt = this.sink(),
          Rt = Math.min(Math.floor(ht), rt.Rd.MaxBurst);
        if (!Lt || !Object.hasOwn(rt.nc, tt) || !(Rt > 0)) return;
        const At = xh;
        for (let bt = 0; bt < 3; bt++) Vh[bt] = pt[bt] - At / 2, ch[bt] = At;
        Number.isFinite(Vh[0] + Vh[1] + Vh[2]) && (0, rt.kf)(Lt, 0, 0, rt.nc[tt], rt.Rd.HasBox, Rt, Vh, ch, wh)
      }
      sessionEnded() {
        this.session++;
        const tt = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !tt || (0, rt.qf)(tt, 0)
      }
      isSession(tt) {
        return tt === this.session
      }
      sinkFor(tt) {
        return this.isSession(tt) ? this.deps.cmd() : null
      }
      stop(tt, pt) {
        const ht = this.sinkFor(tt);
        ht && (0, rt.tf)(ht, 0, pt) && this.live--
      }
    }
    class LL {
      constructor(tt, pt, ht, Lt, Rt) {
        this.owner = tt, this.session = pt, this.key = ht, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Rt[0]), Math.abs(Rt[1]), Math.abs(Rt[2])], this.rate = Eh(Lt.emitRate), this.emitted = this.rate > 0;
        const At = Lt.maxLifeTime * Zh * 1e3 + 250;
        this.stopDelayMs = At >= 0 ? Math.min(At, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(tt, pt) {
        const ht = this.sink();
        if (ht) {
          if (pt)
            for (let tt = 0; tt < 3; tt++) this.half[tt] = Math.abs(pt[tt]);
          Sh(tt, this.half) && (0, rt.uf)(ht, 0, this.key, rt.Rd.HasBox, Vh, ch, wh)
        }
      }
      setEmitRate(tt) {
        const pt = this.sink(),
          ht = Eh(tt);
        pt && ht !== this.rate && (0, rt.uf)(pt, 0, this.key, 0, Nh, Nh, ah(ht)) && (this.rate = ht, this.emitted ||= ht > 0)
      }
      emit(tt) {
        const pt = this.sink(),
          ht = Math.min(Math.floor(tt), rt.Rd.MaxBurst);
        pt && ht > 0 && (0, rt.kf)(pt, 0, this.key, rt.Rd.PresetNone, 0, ht, Nh, Nh, wh) && (this.emitted = !0)
      }
      emitPoints(tt, pt, ht) {
        const Lt = this.sink(),
          Rt = Math.min(Math.floor(ht), rt.Rd.MaxPoints, Math.floor(pt.length / 4));
        if (!Lt || !(Rt > 0) || !Number.isFinite(tt[0] + tt[1] + tt[2])) return;
        const At = new Uint8Array(pt.buffer, pt.byteOffset, Rt * rt.Rd.PointBytes);
        (0, rt.nf)(Lt, 0, this.key, Rt, tt, At) && (this.emitted = !0)
      }
      setDirections(tt, pt) {
        const ht = this.sink();
        if (!ht || !Number.isFinite(tt[0] + tt[1] + tt[2] + pt[0] + pt[1] + pt[2])) return;
        const Lt = Hh.encode(JSON.stringify({
          dir1: [tt[0], tt[1], tt[2]],
          dir2: [pt[0], pt[1], pt[2]]
        }));
        (0, rt.uf)(ht, 0, this.key, 0, Nh, Nh, Lt)
      }
      stop() {
        const tt = this.sink();
        this.stopped = !0, tt && (this.emitted ? (this.rate > 0 && (0, rt.uf)(tt, 0, this.key, 0, Nh, Nh, ah(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      isLive() {
        return !this.stopped && this.owner.isSession(this.session)
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const RL = Ah.o,
      AL = new TextDecoder;

    function bL(tt, pt) {
      const {
        serverIds: ht,
        kinds: Lt
      } = tt;
      let Rt = 0;
      for (let At = 0; At < ht.length; At++) {
        const tt = ht[At];
        if (tt !== rt.jd && !Qt(Lt[At])) {
          if (Rt === pt.length) {
            const tt = new Int32Array(Math.max(64, 2 * Rt));
            tt.set(pt), pt = tt
          }
          pt[Rt++] = tt
        }
      }
      return {
        ids: pt,
        count: Rt
      }
    }

    function UL(tt, pt) {
      return tt.length >= pt ? tt : new Int32Array(Math.max(pt, 2 * tt.length))
    }

    function GL(tt, pt, ht, Lt) {
      for (let Rt = 0; Rt < ht; Rt += 4096) {
        const At = Math.min(4096, ht - Rt),
          bt = tt.memoryView(Int32Array, tt.scratch(), At, "entity_info_batch's ids");
        if (!bt) return !1;
        bt.set(pt.subarray(Rt, Rt + At));
        const Ut = tt.queries.entityInfoBatch(At),
          Gt = 4294967295 === Ut ? null : tt.memoryData(tt.scratch(), Ut, 4, "entity_info_batch's records");
        if (!Gt) return !1;
        for (let tt = 0; tt + rt.bc.BYTES <= Ut;) {
          const pt = rt.bc.len(Gt, tt);
          Lt(rt.bc.serverId(Gt, tt), eL(Gt, tt, pt)), tt += rt.bc.BYTES + (0, Tt.oe)(pt)
        }
      }
      return !0
    }

    function eL(tt, pt, ht) {
      var Lt, Rt, At;
      const bt = rt.bc.kind(tt, pt),
        Ut = 0 === bt ? null : Yt(bt);
      if (null === Ut) return null;
      const Gt = rt.bc.variation(tt, pt),
        et = rt.bc.pose(tt, pt),
        kt = rt.bc.meta(tt, pt),
        mt = rt.bc.mesh(tt, pt),
        Tt = 0 !== (rt.bc.flags(tt, pt) & rt.Zb.HasOpts),
        Ot = RL[Ut];
      return Object.freeze({
        type: Ut,
        variation: Gt === rt.ld ? void 0 : null !== (Lt = null !== (Rt = null === Ot || void 0 === Ot ? void 0 : Ot[Gt]) && void 0 !== Rt ? Rt : null === Ot || void 0 === Ot ? void 0 : Ot[0]) && void 0 !== Lt ? Lt : "default",
        pose: et === rt.uc ? void 0 : null !== (At = rt.Rb[et]) && void 0 !== At ? At : rt.Rb[0],
        metaInfo: kt === rt.uc ? void 0 : rt.bd[kt],
        meshKind: mt === rt.uc ? void 0 : rt._c[mt],
        meshOpts: Tt ? AL.decode(new Uint8Array(tt.buffer, tt.byteOffset + pt + rt.bc.BYTES, ht)) : void 0
      })
    }
    const kL = 1,
      mL = 2;
    class TL {
      constructor(tt) {
        this.deps = tt, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(tt, pt) {
        this.wanted = pt ? this.wanted | tt : this.wanted & ~tt;
        const ht = 0 !== this.wanted;
        if (ht === this.held) return;
        const Lt = this.deps.cmd();
        null !== Lt ? (0, rt.ug)(Lt, 0, ht ? 1 : 0) ? (this.held = ht, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class OL {
      constructor(tt) {
        this.deps = tt, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(tt) {
        var pt;
        return this.complete || this.fill(), null !== (pt = this.entries.get("string" === typeof tt ? tt : String(tt))) && void 0 !== pt ? pt : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(tt) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const tt = new Int32Array(2 * this.pending.length);
            tt.set(this.pending), this.pending = tt
          }
          this.pending[this.pendingCount++] = tt
        }
      }
      removed(tt) {
        this.entries.size > 0 && this.entries.delete(String(tt))
      }
      refresh() {
        const tt = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (tt > 0 && this.complete) {
          const {
            api: pt
          } = this.deps;
          let ht = 0;
          const Lt = this.ids = UL(this.ids, tt);
          for (let Rt = 0; Rt < tt; Rt++) {
            const tt = this.pending[Rt],
              At = pt.indexById.get(tt);
            void 0 === At || Qt(pt.kinds[At]) ? this.entries.delete(String(tt)) : Lt[ht++] = tt
          }
          ht > 0 && !this.batch(Lt, ht) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(kL, !1)
      }
      fill() {
        const {
          api: tt
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: tt
          } = this.deps, pt = tt.on;
          tt.want(kL, !0), !pt && tt.on && (this.refill = this.midFrame)
        }
        const {
          ids: pt,
          count: ht
        } = bL(tt, this.ids);
        this.ids = pt, ht > 0 && !this.batch(pt, ht) && (this.refill = !0)
      }
      batch(tt, pt) {
        return GL(this.deps.api, tt, pt, ((tt, pt) => {
          null === pt ? this.entries.delete(String(tt)) : this.entries.set(String(tt), pt)
        }))
      }
    }
    var rL = ht(7145);

    function fL(tt) {
      if ("message" !== tt.type || tt.Jk !== rL.wc.NewClientOptions || tt.payloadKind !== Tt.nc.Msgpack) return null;
      const pt = (0, Zt.c)(tt.payload);
      if (null === pt || "object" !== typeof pt || Array.isArray(pt)) throw new Error("NewClientOptions whose body isn't an object of options");
      return pt
    }
    var KL = ht(752),
      iL = ht(40822);

    function qL(tt, pt, ht, Lt, Rt, At, Ut) {
      var Gt, et, kt;
      switch (tt) {
        case rt.ne.ToggleMenu: {
          const tt = rt.S[pt];
          bt.m.bm("toggleMenu", void 0 === tt ? "inventory" : `inventory|${tt}`);
          break
        }
        case rt.ne.EditBoard:
          bt.m.bm("EditBoard", {
            pos: 0 === pt ? null : ht
          });
          break;
        case rt.ne.EditCodeBlock:
        case rt.ne.ViewCodeBlock:
          bt.m.bm("EditCodeBlock", {
            pos: ht,
            canChangePos: tt === rt.ne.EditCodeBlock,
            source: "code_block"
          });
          break;
        case rt.ne.EditCustomLobbyBlock:
          bt.m.bm("EditCustomLobbyBlock", {
            pos: ht
          });
          break;
        case rt.ne.OpenIronChest:
          bt.m.bm("OpenIronChest", {
            pos: ht
          });
          break;
        case rt.ne.EditNameTag:
          bt.m.bm("EditNameTag", null !== (Gt = null === (et = Rt.held()) || void 0 === et || null === (kt = et.attributes.customAttributes) || void 0 === kt ? void 0 : kt.text) && void 0 !== Gt ? Gt : "");
          break;
        case rt.ne.EditBook: {
          var mt, Tt, ft;
          const tt = null === (mt = Rt.held()) || void 0 === mt ? void 0 : mt.attributes;
          bt.m.bm("EditBook", {
            pages: (0, KL.R)(null === tt || void 0 === tt || null === (Tt = tt.customAttributes) || void 0 === Tt ? void 0 : Tt.pages),
            title: null !== (ft = null === tt || void 0 === tt ? void 0 : tt.customDisplayName) && void 0 !== ft ? ft : "Title",
            isPublished: !(null === tt || void 0 === tt || !tt.customDescription)
          });
          break
        }
        case rt.ne.CantChangeBlock:
          ! function(tt, pt) {
            const ht = pt.getClientOption("cantChangeError"),
              Lt = pt.getClientOption(tt ? "cantBuildError" : "cantBreakError"),
              Rt = tt ? ht : Lt;
            (pt.getClientOption("canChange") || Rt || "You cannot modify this block" !== ht) && bt.m.bm("showBottomMessage", {
              message: Lt || ht,
              type: "Error"
            })
          }(1 === pt, At);
          break;
        case rt.ne.MiddleBarStart:
          bt.m.bm("middleScreenBarInitiate", {
            duration: Lt,
            kL: 1 === ht[0],
            horizBarRemOffset: pt
          });
          break;
        case rt.ne.MiddleBarStop:
          bt.m.bm("middleScreenBarRemove");
          break;
        case rt.ne.Hitmarker:
          bt.m.bm("localGunHitmarker", {
            Bt: 1 === pt
          });
          break;
        case rt.ne.ShotsLeft:
          bt.m.bm("localPlayerNewShotsLeft", Lt);
          break;
        case rt.ne.AimingOverlay:
          bt.m.bm("aimingOverlay", 3 === (3 & pt) ? "sniper" : "none");
          break;
        case rt.ne.BottomMessage:
          bt.m.bm("showBottomMessage", JSON.parse(Ut()));
          break;
        case rt.ne.Crosshair:
          Rt.inaccuracy = (0, yt.f)(Lt), (0, iL.e)().crosshairAccuracy(Rt.inaccuracy);
          break;
        case rt.ne.ChargeStage:
          break;
        case rt.ne.EmoteWheelClose:
          bt.m.bm("requestEmoteWheelClose");
          break;
        case rt.ne.BlockMined:
          bt.m.bm("localBlockMined");
          break;
        default:
          throw new Ot.c(`UiEvent of no kind: what ${tt}`)
      }
    }
    var oL = ht(42209),
      IL = ht(37438),
      QL = ht(2429),
      YL = ht(40909),
      BL = ht(37457),
      DL = ht(7131);
    const ML = 10,
      CL = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      jL = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      lL = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function XL(tt, pt) {
      let ht, Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const At = () => (ht = (0, QL.l)(ht, pt()), ht);
      return {
        current: At,
        watch(pt) {
          const ht = () => {
              pt(At())
            },
            bt = [tt.watch(ht)];
          return null !== Lt && bt.push((0, QL.m)((tt => {
            tt.some(Lt) && ht()
          }))), null !== Rt && bt.push(Rt(ht)), () => {
            for (const tt of bt) tt()
          }
        }
      }
    }

    function sL(tt) {
      return tt && {
        name: tt.name,
        amount: tt.amount,
        attributes: tt.attributes
      }
    }
    const dL = new WeakMap;

    function WL(tt) {
      let pt = dL.get(tt);
      return void 0 === pt && (pt = (0, BL.creativeItemIds)().map((pt => ({
        name: tt.nameOfId(pt),
        amount: tt.isStackableId(pt) ? 1 : null,
        attributes: (0, oL.c)("Gun" === (0, BL.itemTypeOf)(pt) ? {
          type: "Gun",
          clipSize: (0, BL.clipSizeOf)(pt)
        } : void 0)
      }))), dL.set(tt, pt)), pt
    }

    function uL(tt, pt, ht, Lt) {
      const Rt = pt => (tt.flush(Lt), pt),
        At = ht => {
          var Lt, Rt, At, bt, Ut, Gt, et;
          const kt = tt.slot(ht);
          if (!kt) return null;
          const {
            rootName: mt,
            metaStr: Tt
          } = pt.getMetaInfo(kt.name);
          return {
            name: kt.name,
            amount: kt.amount,
            attributes: kt.attributes,
            instance: tt.instance(ht),
            displayName: null !== (Lt = kt.attributes.customDisplayName) && void 0 !== Lt ? Lt : pt.getDisplayName(mt),
            requiresAmmo: "RequiresAmmo" === Tt,
            clipSize: null !== (Rt = null !== (At = null === (bt = kt.attributes.customAttributes) || void 0 === bt || null === (Ut = bt.gunStats) || void 0 === Ut ? void 0 : Ut.clipSize) && void 0 !== At ? At : null === (Gt = pt.getGunStats(mt)) || void 0 === Gt ? void 0 : Gt.clipSize) && void 0 !== Rt ? Rt : null === (et = kt.typeObj) || void 0 === et ? void 0 : et.clipSize
          }
        },
        Ut = function(tt, pt) {
          let ht = null,
            Lt = {
              focus: null,
              recipes: [],
              detail: null
            },
            Rt = -1;
          const At = new Set;
          return {
            read() {
              var At, bt;
              if (null === ht) return null !== Lt.focus && (Lt = {
                ...Lt,
                focus: null
              }), Lt;
              if (Lt.focus === ht && Rt === tt.changes) return Lt;
              if (Rt = tt.changes, 0 === tt.length) return Lt = {
                focus: ht,
                recipes: [],
                detail: null
              }, Lt;
              let Ut = 0;
              if (null !== ht.recipe) try {
                Ut = pt.getItemId(ht.recipe.name)
              } catch {}
              const Gt = tt.craftingView(ht.station, Ut, null !== (At = null === (bt = ht.recipe) || void 0 === bt ? void 0 : bt.VG) && void 0 !== At ? At : 0);
              return Lt = null === Gt ? {
                focus: ht,
                recipes: [],
                detail: null
              } : function(tt, pt, ht) {
                let Lt = rt.yb.BYTES;
                const Rt = [];
                for (let kt = rt.yb.recipes(tt, 0); kt > 0; kt--) {
                  const ht = rt.tb.flags(tt, Lt),
                    At = {
                      name: pt.nameOfId(rt.tb.item(tt, Lt)),
                      VG: rt.tb.recipe(tt, Lt),
                      requires: [],
                      produces: rt.tb.produces(tt, Lt),
                      haveIngredients: 0 !== (ht & rt.qb.HaveIngredients),
                      listed: 0 !== (ht & rt.qb.Listed)
                    };
                  let bt = rt.tb.requires(tt, Lt);
                  for (Lt += rt.tb.BYTES; bt > 0; bt--) {
                    const ht = rt.vb.items(tt, Lt);
                    At.requires.push({
                      items: FL(tt, Lt + rt.vb.BYTES, ht, pt),
                      amt: rt.vb.amount(tt, Lt)
                    }), Lt += rt.vb.BYTES + 2 * ht
                  }
                  Rt.push(At)
                }
                const At = rt.yb.flags(tt, 0);
                if (null === ht.recipe || 0 === (At & rt.wb.Detail)) return {
                  focus: ht,
                  recipes: Rt,
                  detail: null
                };
                const bt = {},
                  Ut = {};
                for (let kt = rt.yb.ingredients(tt, 0); kt > 0; kt--) {
                  const ht = rt.nb.item(tt, Lt),
                    Rt = rt.nb.from(tt, Lt),
                    At = rt.nb.amount(tt, Lt);
                  Lt += rt.nb.BYTES;
                  const Gt = Rt === rt.P ? null : FL(tt, Lt, Rt, pt);
                  if (null !== Gt && (Lt += 2 * Rt), 0 === ht) continue;
                  const et = pt.nameOfId(ht);
                  bt[et] = At, null !== Gt && (Ut[et] = Gt)
                }
                const {
                  name: Gt,
                  VG: et
                } = ht.recipe;
                return {
                  focus: ht,
                  recipes: Rt,
                  detail: {
                    name: Gt,
                    VG: et,
                    craftAllTimes: rt.yb.craftAllTimes(tt, 0),
                    roomForOne: 0 !== (At & rt.wb.RoomForOne),
                    resultStackable: Boolean(pt.getItemStat(Gt, "stackable")),
                    amounts: bt,
                    ingredientsCraftedFrom: Ut
                  }
                }
              }(Gt, pt, ht), Lt
            },
            setFocus(tt) {
              ht = tt;
              for (const pt of [...At]) pt()
            },
            watchFocus: tt => (At.add(tt), () => {
              At.delete(tt)
            })
          }
        }(tt, pt);
      return {
        states: {
          inventory: XL(tt, (() => {
            const ht = tt.length;
            if (0 === ht) return CL;
            const Lt = [];
            for (let pt = 0; pt < rt.Dd; pt++) Lt.push(sL(tt.slot(pt)));
            const Rt = tt.slotIcon,
              At = Lt[tt.selectedSlot];
            0 !== Rt && At && (Lt[tt.selectedSlot] = {
              ...At,
              icon: pt.nameOfId(Rt)
            });
            const bt = !0 === pt.getClientOption("creative");
            let Ut = [],
              Gt = null;
            if (ht > rt.Dd) {
              for (let pt = rt.Dd; pt < ht; pt++) Ut.push(sL(tt.slot(pt)));
              Gt = {
                type: null,
                pos: [...tt.hR],
                numSlots: ht - rt.Dd,
                ironChest: null
              }
            } else bt && (Ut = WL(pt));
            return {
              player: Lt,
              chestOrCreative: Ut,
              chest: Gt,
              creative: bt,
              selectedSlot: tt.selectedSlot,
              freeSlots: tt.freeSlots()
            }
          }), (0, QL.g)("creative")),
          hotbar: XL(tt, (() => {
            if (0 === tt.length) return jL;
            const pt = [];
            for (let tt = 0; tt < ML; tt++) pt.push(At(tt));
            return {
              items: pt,
              ammo: tt.amountOf("Ammo"),
              selectedSlot: tt.selectedSlot
            }
          }), (0, QL.e)("DisplayName", "GunStats")),
          crafting: XL(tt, Ut.read, null, Ut.watchFocus),
          heldItemAim: XL(tt, (() => {
            var pt;
            if (!ht()) return lL;
            const Lt = null === (pt = tt.held()) || void 0 === pt ? void 0 : pt.typeObj,
              Rt = "Gun" === (null === Lt || void 0 === Lt ? void 0 : Lt.type);
            return {
              gun: Rt,
              aimable: Rt || !0 === (null === Lt || void 0 === Lt ? void 0 : Lt.showsAimingUi),
              chargeName: "Chargeable" === (null === Lt || void 0 === Lt ? void 0 : Lt.type) ? Lt.name : null
            }
          }), null, (tt => function(tt, pt) {
            let ht = tt();
            return (0, DL.y)((() => {
              const Lt = tt();
              Lt !== ht && (ht = Lt, pt(Lt))
            }))
          }(ht, tt)))
        },
        events: {
          hotbarSlotRequested: (0, QL.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, QL.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, QL.b)("numkeyPressed"),
          inventoryDropRequested: (0, QL.b)("DropInvenItem"),
          chestToggled: (0, QL.b)("chestToggleFromServer"),
          chestRefreshed: (0, QL.b)("chestRefreshedFromServer", gL),
          inventorySynced: (0, QL.b)("syncedInvenFromServer", gL),
          enchantingTableOpened: (0, QL.b)("enchantingTable", (tt => {
            let {
              position: ht,
              Vk: Lt
            } = tt;
            return {
              position: [...ht],
              blockName: pt.getMetaInfo(Lt).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(pt) {
            tt.selectSlot(pt), tt.flush(Lt)
          },
          removeInventoryItem(pt) {
            let {
              slot: ht,
              amount: Lt,
              drop: At
            } = pt;
            return Rt(tt.remove(ht, Lt, At))
          },
          swapInventorySlots(pt) {
            let {
              a: ht,
              b: Lt
            } = pt;
            return Rt(tt.swap(ht, Lt))
          },
          moveInventoryItem(pt) {
            let {
              from: ht,
              to: Lt,
              amount: At
            } = pt;
            return Rt(tt.move(ht, Lt, At))
          },
          quickMoveInventoryItem(pt) {
            let {
              slot: ht,
              start: Lt,
              end: At,
              amount: bt
            } = pt;
            return Rt(tt.quickMove(ht, Lt, At, bt))
          },
          closeChest() {
            tt.closeChest(), tt.flush(Lt), bt.m.bm("chestClosedByPlayer")
          },
          focusCrafting(tt) {
            Ut.setFocus(tt)
          },
          craftRecipe(pt) {
            let {
              name: ht,
              VG: Lt,
              times: At
            } = pt;
            return Rt(tt.craft(ht, Lt, At))
          },
          salvageItem(pt) {
            let {
              slot: ht,
              name: Lt,
              amount: At
            } = pt;
            return Rt(tt.salvage(ht, Lt, At))
          },
          enchantItem(pt) {
            let {
              slot: ht,
              level: Lt,
              tablePos: Rt
            } = pt;
            tt.enchant(ht, Lt, Rt)
          }
        },
        queries: {
          enchantingOffer(ht) {
            let {
              slot: Lt,
              blockName: Rt
            } = ht;
            return function(tt, pt, ht, Lt) {
              const Rt = tt.slot(ht);
              if (!Rt || !pt.getClientOption("canCraft") || !(0, IL.q)(Lt) || (0, IL.p)(Rt.attributes)) return PL;
              const At = (0, BL.enchantmentPerksOf)(pt.getItemId(Rt.name));
              if (0 === At.length) return PL;
              const bt = [];
              for (let Ut = 0; Ut < YL.e; Ut++) {
                const {
                  commonProb: tt,
                  uncommonProb: pt,
                  rareProb: ht,
                  epicProb: Rt,
                  legendaryProb: At,
                  level: Gt
                } = (0, IL.i)(Lt, Ut);
                bt.push({
                  level: Gt,
                  odds: [tt, pt, ht, Rt, At].map((tt => 100 * tt))
                })
              }
              return {
                perks: [...At],
                options: bt
              }
            }(tt, pt, Lt, Rt)
          }
        }
      }
    }
    const PL = Object.freeze({
      perks: [],
      options: []
    });

    function gL() {
      return null
    }

    function FL(tt, pt, ht, Lt) {
      const Rt = [];
      for (let At = 0; At < ht; At++) {
        const ht = tt.getUint16(pt + 2 * At, !0);
        0 !== ht && Rt.push(Lt.nameOfId(ht))
      }
      return Rt
    }
    class nL {
      constructor(tt) {
        this.api = tt, this.positions = new Map, this.targeted = {
          pht: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          MK: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(tt) {
        let pt = this.positions.get(tt);
        return pt || (this.api.checkValid(tt) || this.api.isLocal(tt) ? (pt = [NaN, NaN, NaN], this.api.readPosition(tt, pt), this.positions.set(tt, pt), pt) : null)
      }
      JLt() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [pt, ht] of this.positions) this.api.readPosition(pt, ht) || this.api.checkValid(pt) || this.api.isLocal(pt) || this.positions.delete(pt);
        const tt = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (rt.y.playerFlags(tt, 0) & rt.Td.Breaking) && rt.y.breakingProgress(tt, 0) >= 0, this.isBreaking)
          for (let pt = 0; pt < 3; pt++) this.breaking[pt] = rt.y.breakingPos(tt, 0, pt)
      }
      refreshTarget() {
        const tt = this.api.apiView,
          pt = rt.y.targetBlockId(tt, 0);
        if (this.hasTarget = pt !== rt.kd, this.hasTarget) {
          const ht = this.targeted;
          ht.pht = pt;
          for (let pt = 0; pt < 3; pt++) ht.position[pt] = rt.y.targetBlock(tt, 0, pt), ht.normal[pt] = rt.y.targetNormal(tt, 0, pt), ht.MK[pt] = rt.y.targetAdjacent(tt, 0, pt)
        }
      }
      despawned(tt) {
        const pt = this.positions.get(tt);
        pt && !this.api.isLocal(tt) && (pt.fill(NaN), this.positions.delete(tt))
      }
    }
    var vL = ht(45460),
      ZL = ht(45445),
      yL = ht(40282),
      NL = ht(40366);
    const wL = 1,
      xL = 2;
    class HL {
      constructor() {
        this.game = new NL.e, this.client = new NL.e, this.held = 0, this.movesFly = null
      }
      setGame(tt) {
        if (null === tt || "object" !== typeof tt) return !1;
        const {
          key: pt,
          value: ht
        } = tt;
        return "string" === typeof pt && (this.game.setBooleanType(pt, Boolean(ht)), !0)
      }
      setClient(tt, pt) {
        this.client.setBooleanType(tt, pt)
      }
      clearGame() {
        this.game = new NL.e, this.movesFly = null
      }
      setMovesFly(tt) {
        this.movesFly = tt
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? wL : 0) | (this.client._getTotalBooleanVal() ? xL : 0)
      }
      write(tt) {
        const pt = this.perms(),
          {
            movesFly: ht
          } = this;
        if (pt === this.held && null === ht) return !0;
        let Lt = rt.fc.Keep;
        return null !== ht && (Lt = ht ? rt.fc.On : rt.fc.Off), !(!tt || !(0, rt.Ke)(tt, 0, Lt, pt, ht ? 1 : 0)) && (this.held = pt, this.movesFly = null, !0)
      }
    }
    var VL = ht(45595);
    class cL {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = tt, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Ut.b,
          get y() {
            return pt()
          }
        }
      }
      get hasView() {
        const tt = this.api.apiView,
          pt = rt.y.viewProj;
        return 0 !== pt(tt, 0, 3) || 0 !== pt(tt, 0, 7) || 0 !== pt(tt, 0, 11) || 0 !== pt(tt, 0, 15)
      }
      get cameraPosition() {
        const tt = this.api.apiView,
          {
            eye: pt
          } = this;
        for (let ht = 0; ht < 3; ht++) pt[ht] = rt.y.eye(tt, 0, ht);
        return pt
      }
      get cameraDirection() {
        const tt = this.api.apiView,
          pt = rt.y.viewProj,
          ht = pt(tt, 0, 3),
          Lt = pt(tt, 0, 7),
          Rt = pt(tt, 0, 11),
          At = Math.hypot(ht, Lt, Rt),
          {
            forward: bt
          } = this;
        return At > 0 && (bt[0] = ht / At, bt[1] = Lt / At, bt[2] = Rt / At), bt
      }
      get cameraHeading() {
        return rt.y.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return rt.y.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return rt.y.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return rt.y.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(tt) {
        return this.screenPos(tt, !0)
      }
      screenPos(tt, pt) {
        this.clip(tt, pt);
        const {
          clipX: ht,
          clipY: Lt,
          clipW: Rt
        } = this;
        if (Rt > 0) {
          const tt = ht / Rt * 50,
            pt = -Lt / Rt * 50;
          return Math.abs(tt) <= this.screenBandPct.x && Math.abs(pt) <= this.screenBandPct.y ? {
            x: 50 + tt,
            y: 50 + pt
          } : this.clampToBand(tt, pt)
        }
        const At = this.cameraPosition,
          bt = Math.hypot(tt[0] - At[0], tt[1] - At[1], tt[2] - At[2]),
          Ut = this.api.apiView,
          Gt = rt.y.viewProj,
          et = bt > 0 ? ht / bt : 0,
          kt = bt > 0 ? -Lt / bt : 0,
          mt = Math.hypot(Gt(Ut, 0, 1), Gt(Ut, 0, 5), Gt(Ut, 0, 9)),
          Tt = et / Math.hypot(Gt(Ut, 0, 0), Gt(Ut, 0, 4), Gt(Ut, 0, 8)),
          Ot = kt / mt,
          ft = !(Math.abs(Tt) >= .001 || Math.abs(Ot) >= .001);
        return this.clampToBand(et, ft ? -(mt || 1) : kt)
      }
      projectDirectionToScreenPos(tt) {
        if (!this.hasView) return;
        const pt = this.cameraPosition,
          ht = this.along;
        for (let Lt = 0; Lt < 3; Lt++) ht[Lt] = pt[Lt] + 10 * tt[Lt];
        return this.screenPos(ht, !1)
      }
      projectWorldPosToViewport(tt) {
        this.clip(tt, !0);
        const {
          clipX: pt,
          clipY: ht,
          clipW: Lt
        } = this;
        return Lt > 0 ? {
          x: 50 + pt / Lt * 50,
          y: 50 - ht / Lt * 50
        } : null
      }
      clip(tt, pt) {
        pt && (0, VL.b)();
        const ht = this.api.apiView,
          Lt = tt[0] - rt.y.origin(ht, 0, 0),
          Rt = tt[1] - rt.y.origin(ht, 0, 1),
          At = tt[2] - rt.y.origin(ht, 0, 2),
          bt = rt.y.viewProj;
        this.clipX = bt(ht, 0, 0) * Lt + bt(ht, 0, 4) * Rt + bt(ht, 0, 8) * At + bt(ht, 0, 12), this.clipY = bt(ht, 0, 1) * Lt + bt(ht, 0, 5) * Rt + bt(ht, 0, 9) * At + bt(ht, 0, 13), this.clipW = bt(ht, 0, 3) * Lt + bt(ht, 0, 7) * Rt + bt(ht, 0, 11) * At + bt(ht, 0, 15)
      }
      clampToBand(tt, pt) {
        return (0, Ut.e)(tt, pt, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var zL = ht(7153);
    const aL = new TextEncoder,
      EL = new Uint8Array(rt.Y * rt.V);
    class SL {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(tt) {
        this.buttons = tt, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(tt) {
        if (this.held) return;
        const pt = new Uint8Array(rt.Y),
          ht = new Uint8Array(rt.Y);
        let Lt = 0,
          Rt = 0;
        for (const {
            id: At,
            keycode: bt
          }
          of this.buttons) {
          if (Lt === rt.Y) break;
          const {
            read: tt,
            written: Ut
          } = aL.encodeInto(At, EL.subarray(Rt, Rt + rt.V));
          if (tt < At.length) continue;
          const Gt = zL.f[bt];
          pt[Lt] = "number" === typeof Gt ? Gt : 0, ht[Lt] = Ut, Lt++, Rt += Ut
        }
        this.held = (0, rt.ve)(tt, 0, Lt, pt, ht, EL.subarray(0, Rt))
      }
    }

    function JL(tt, pt, ht) {
      const Lt = aL.encode(pt);
      return Lt.length <= rt.V && function(tt, pt, ht, Lt) {
        return (0, Th.c)(), (0, rt.yf)(tt, pt, ht, Lt)
      }(tt, 0, ht ? 1 : 0, Lt)
    }
    var tR = ht(43600);
    const pR = new TextDecoder,
      hR = new TextEncoder,
      LR = new Uint8Array(0),
      RR = [0, 0, 0],
      AR = {
        off: rt.Vd.Off,
        key: rt.Vd.Key,
        touch: rt.Vd.Touch
      };
    class bR {
      constructor(tt) {
        var pt;
        this.options = tt, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new SL, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Ct.o.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new HL, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Km = tt => {
          if ((0, Ot.g)(tt)) throw tt;
          this.onError(tt)
        }, this.api = tt.api, this.tables = tt.tables, this.onError = null !== (pt = tt.onError) && void 0 !== pt ? pt : tt => {
          console.error("Error in client game callback", tt)
        }, this.renderFrame = new cL(this.api, tt.screenBandY), this.live = new nL(this.api), this.chunks = new Tp(this.api.memory, (() => this.api.apiView)), this.items = new vh({
          api: this.api,
          tables: tt.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: tt.beforeOp
        });
        const ht = () => this.stopped() ? null : this.cmd,
          Lt = () => this.sessionLive;
        this.entityInfoWatch = new TL({
          cmd: ht,
          onError: this.onError
        }), this.entityInfo = new OL({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Lt
        }), this.particles = new hL({
          cmd: ht,
          isSessionLive: Lt,
          onError: this.onError
        }), this.clientApi = new Xh({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: tt.tables,
          cmd: ht,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Lt,
          beforeWrite: () => {
            var pt;
            if (this.stopped()) return !1;
            const ht = this.generation;
            return !1 !== (null === (pt = tt.beforeWrite) || void 0 === pt ? void 0 : pt.call(tt)) && ht === this.generation
          },
          playerDbId: () => {
            const tt = this.session;
            if (null === tt) throw new Error("No game session has started, so the local player has no DB id");
            return tt.playerDbId
          },
          playSound: tt.playSound,
          preloadSounds: tt.preloadSounds,
          hasPackModel: tt.hasPackModel,
          connectionSuspended: tt.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new zt({
          api: this.api,
          reportError: pt => {
            var ht;
            this.Km(pt), null === (ht = tt.reportCameraFault) || void 0 === ht || ht.call(tt, pt)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: tt.cameraScreen,
          showFacing: tt.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= uL(this.items, this.tables, (() => this.localPlayerAlive()), this.Km), this.itemSources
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
      clickCodeBlock(tt) {
        const pt = this.sessionLive ? this.sendCmd() : null;
        return null !== pt && (ht = pt, Lt = 0, Rt = tt[0], At = tt[1], bt = tt[2], (0, Th.c)(), (0, rt.Ee)(ht, Lt, Rt, At, bt));
        var ht, Lt, Rt, At, bt
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(tt) {
        const pt = this.liveCmd();
        return null === pt ? (this.pendingZoom = tt, !1) : (this.pendingZoom = null, (0, rt.lg)(pt, 0, tt, 1))
      }
      iH(tt) {
        const pt = this.stopped() ? null : this.cmd;
        return null !== pt && (0, rt.fg)(pt, 0, tt ? 1 : 0)
      }
      respawn() {
        const tt = this.sessionLive ? this.sendCmd() : null;
        return null !== tt && (pt = tt, ht = 0, (0, Th.c)(), (0, rt.Of)(pt, ht));
        var pt, ht
      }
      bindCustomButtonKeys(tt) {
        this.customButtons.set(tt)
      }
      pressCustomButton(tt, pt) {
        const ht = this.sessionLive ? this.sendCmd() : null;
        return null !== ht && JL(ht, tt, pt)
      }
      padMove(tt, pt, ht, Lt, Rt, At) {
        const bt = this.liveCmd();
        return null !== bt && (0, rt.jf)(bt, 0, tt, pt, ht, Lt, Rt, At)
      }
      thirdPersonFor(tt) {
        const pt = this.liveCmd();
        return null !== pt && (0, rt.sg)(pt, 0, null !== tt && void 0 !== tt ? tt : 1 / 0)
      }
      send(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Lt && Oh(Lt, ht ? Tt.pd : 0, tt, (0, Zt.g)(pt))
      }
      socketAttached(tt) {
        this.openSocket = tt, this.socketLeftSinceAttach = !1
      }
      socketDetached(tt) {
        this.openSocket === tt && (this.openSocket = 0)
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
      attach(tt) {
        const pt = () => tt.isStopped;
        this.stopped = pt, this.cmd = tt.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const ht = this.api.apiView;
        this.overflowGen = rt.y.eventOverflowGen(ht, 0), this.resyncOwed = 0 !== rt.y.eventOverflowMask(ht, 0), tt.setGameHost(this), tt.setEventWalker((tt => {
          this.api.walk(tt, this, pt)
        }))
      }
      watchPromptPick(tt) {
        this.promptWatch = tt, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : UR(rt.y.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? rt.Fc.None : rt.y.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : rt.y.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === tt || tt >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, tt, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(tt) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(tt)
      }
      netEvent(tt) {
        "connection" === tt.type ? tt.phase === Tt.D.Activated && tt.conn !== this.activeConn && tt.conn > this.closedThrough ? (this.endSession(), this.activeConn = tt.conn, this.endGameGrants(), this.dropGameCamera()) : tt.phase !== Tt.D.Left && tt.phase !== Tt.D.Closed || tt.conn !== this.activeConn ? tt.phase === Tt.D.Resumed && 0 !== this.activeConn && tt.conn > this.closedThrough && (this.activeConn = tt.conn) : this.closeGame() : tt.conn === this.activeConn && 0 !== tt.conn && (tt.Jk === ZL.t ? this.gunHit(tt.payload) : tt.Jk === rL.wc.EditItemCraftingRecipes || tt.Jk === ZL.N ? this.items.touch() : (this.serverOptions(tt), this.gameMessage(tt)));
        const pt = this.options.onNetEvent;
        pt && this.guard((() => {
          pt(tt)
        }))
      }
      serverOptions(tt) {
        const pt = this.options.serverOptions,
          ht = pt ? this.decoded(fL, tt) : null;
        if (pt && ht) {
          this.guard((() => {
            pt.applyNewClientOptions(ht)
          }));
          const tt = ht.holdThirdPerson;
          void 0 !== tt && (this.thirdPersonWanted = tt, this.writeOwedThirdPerson())
        }
      }
      gameMessage(tt) {
        let pt = null;
        try {
          pt = function(tt) {
            if ("message" !== tt.type || tt.Jk !== rL.wc.GameCodeMessage || tt.payloadKind !== Tt.nc.Msgpack) return null;
            const pt = (0, Zt.c)(tt.payload);
            if (null === pt || "object" !== typeof pt || "string" !== typeof pt.messageType) throw new Error("GameCodeMessage without a messageType");
            return pt
          }(tt)
        } catch (ht) {
          this.sessionLive && this.onError(ht)
        }
        if (pt) {
          const {
            messageType: tt,
            data: ht
          } = pt;
          if ((0, st.h)(tt)) return void this.guard((() => {
            (0, st.e)(tt, ht)
          }));
          "freeCamPerms" === tt && this.freeCam.setGame(ht) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (pt => {
            pt.onReceivedMessageFromServer(tt, ht)
          }))
        }
      }
      decoded(tt, pt) {
        try {
          return tt(pt)
        } catch (ht) {
          return this.onError(ht), null
        }
      }
      setClientFreeCameraGrant(tt, pt) {
        this.freeCam.setClient(tt, pt), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(tt) {
        this.freeCam.setMovesFly(tt), this.writeFreeCam()
      }
      setBlockHighlight(tt) {
        this.highlight = tt, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const tt = this.thirdPersonWanted;
        tt !== this.thirdPersonHeld && this.thirdPersonFor(tt ? void 0 : 0) && (this.thirdPersonHeld = tt)
      }
      writeOwedHighlight() {
        const tt = this.liveCmd();
        if (null === tt || !this.highlightOwed) return;
        const pt = this.highlight;
        this.highlightOwed = null === pt ? !(0, rt.Ve)(tt, 0, RR, RR, 0) : !(0, rt.Ve)(tt, 0, pt.pos, pt.normal, 1)
      }
      localPlayerBound(tt) {
        var pt, ht;
        if (0 === this.activeConn || this.sessionLive && tt === this.boundId) return;
        const Lt = this.sessionLive;
        let Rt, At, bt, Ut;
        this.endSession(), Lt && this.restartGameCamera();
        try {
          var Gt;
          this.session = null;
          const tt = this.options.sessionInfo(this.activeConn);
          if (this.session = tt, !tt) return;
          Rt = tt.gameNameWithVariation, At = null !== (Gt = (0, jt._b)(Rt)) && void 0 !== Gt ? Gt : void 0, bt = (0, lt.w)(tt.lobbyName), Ut = (0, lt.H)(tt.lobbyName)
        } catch (qt) {
          return void this.onError(qt)
        }
        const et = {
          localPlayerId: String(tt)
        };
        let kt = {},
          mt = [];
        try {
          var Tt, Ot;
          kt = null !== (Tt = null === (Ot = this.options.gameFactory((0, jt.gc)(Rt))) || void 0 === Ot ? void 0 : Ot(Ut, bt, At, et)) && void 0 !== Tt ? Tt : {}
        } catch (qt) {
          this.Km(qt)
        }
        try {
          var rt, ft;
          mt = (0, Xt.b)(null === (rt = (ft = this.options).defaultPlugins) || void 0 === rt ? void 0 : rt.call(ft, Ut, bt, At, et), kt.plugins)
        } catch (qt) {
          this.Km(qt)
        }
        const Kt = [kt, ...mt];
        this.owners = Kt, this.tickers = Kt.filter((tt => void 0 !== tt.Pm)), this.renderers = Kt.filter((tt => void 0 !== tt.onAfterRender)), this.receivers = Kt.filter((tt => void 0 !== tt.onReceivedMessageFromServer)), this.writeAltVeto(Kt), this.writeHooks(Kt), this.writePublicLobby(Ut), this.writeLocalDbId(null !== (pt = null === (ht = this.session) || void 0 === ht ? void 0 : ht.playerDbId) && void 0 !== pt ? pt : null), this.boundId = tt, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Kt, (tt => {
          var pt;
          null === (pt = tt.onCreate) || void 0 === pt || pt.call(tt, this.clientApi)
        }));
        const it = this.generation;
        setTimeout((() => {
          it === this.generation && !0 === this.tables.getClientOption("creative") && WL(this.tables)
        }), 0)
      }
      chunkSlot(tt, pt, ht, Lt, Rt, At) {
        this.chunks.apply(tt, pt, ht, Lt, Rt, At)
      }
      entityAdded(tt) {
        var pt;
        this.entityInfo.stale(tt), null === (pt = this.options.replayEntities) || void 0 === pt || pt.entityAdded(tt)
      }
      entityInfoChanged(tt) {
        var pt;
        this.entityInfo.stale(tt), null === (pt = this.options.replayEntities) || void 0 === pt || pt.entityInfoChanged(tt)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const tt = performance.now();
          this.round(this.tickers, GR), (0, DL.c)(performance.now() - tt)
        }
      }
      afterWalk(tt) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const pt = this.options.replayEntities;
        pt && this.guard((() => {
          this.entityInfoWatch.want(mL, pt.wantsWatch), pt.flush(this.entityInfoWatch.on)
        }));
        const ht = this.api.apiView,
          Lt = rt.y.frameMs(ht, 0);
        yL.n.frame(Lt, rt.y.heading(ht, 0), rt.y.pitch(ht, 0), yL.k[tt]);
        const Rt = (0, DL.l)(tt, Lt);
        if (null !== Rt) {
          const tt = this.renderFrame;
          this.guard((() => {
            (0, iL.e)().turnDamageIndicators(tt.cameraHeading), (0, iL.e)().turnSoundCues(tt.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Rt)
          })), this.round(this.renderers, (pt => {
            pt.onAfterRender(Rt, tt)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Rt)
        } catch (bt) {
          this.Km(bt)
        }
        this.showZoom(), this.items.flush(this.Km), this.writePromptWatch(), this.writeCustomButtons();
        const At = this.ticks;
        this.ticks = 0, (0, DL.i)(At, tt, Rt, this.Km)
      }
      entityRemoved(tt) {
        this.live.despawned(tt), this.entityInfo.removed(tt)
      }
      ackEventOverflow() {
        const tt = this.api.apiView,
          pt = rt.y.eventOverflowGen(tt, 0),
          ht = pt - this.overflowGen >>> 0;
        if (0 === ht && !this.resyncOwed) return;
        this.overflowGen = pt;
        const Lt = rt.y.eventOverflowMask(tt, 0),
          Rt = this.cmd;
        0 === Lt || null === Rt || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, rt.Ie)(Rt, 0, Lt);
        const At = this.options.onEventOverflow;
        0 !== ht && At && this.guard((() => {
          At(Lt, ht)
        }))
      }
      gameCall(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt) {
        if (tt === rt.sc.Director) try {
          return this.scriptedCamera.call(pt, ht, Lt, Rt, At, bt)
        } catch (et) {
          return this.Km(et), rt.Bb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return tt === rt.sc.AltVeto ? rt.o.Allow : 0;
        try {
          return this.callGames(tt, pt, ht, Lt, Rt, At, bt, Ut)
        } catch (et) {
          throw (0, Ot.g)(et) && (this.fault = et), et
        }
      }
      takeFault() {
        const tt = this.fault;
        return this.fault = void 0, tt
      }
      callGames(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: Gt
        } = this.options, et = String(this.boundId);
        switch (tt) {
          case rt.sc.AltVeto:
          case rt.sc.AltAction: {
            const Ut = 0 !== bt,
              [kt, mt, Tt] = Ut ? [pt, ht, Lt] : [void 0, void 0, void 0],
              Ot = Ut ? Gt.nameOfId(Rt) : "Air",
              ft = UR(At);
            if (tt === rt.sc.AltAction) return this.first((tt => {
              var pt;
              return null === (pt = tt.onPlayerAltAction) || void 0 === pt ? void 0 : pt.call(tt, et, kt, mt, Tt, Ot, ft)
            })), 0;
            const Kt = this.first((tt => {
              var pt;
              return null === (pt = tt.onPlayerAttemptAltAction) || void 0 === pt ? void 0 : pt.call(tt, et, kt, mt, Tt, Ot, ft)
            }));
            return "preventAction" === Kt ? rt.o.Prevent : "preventPlacement" === Kt ? rt.o.PreventPlacement : rt.o.Allow
          }
          case rt.sc.Click: {
            const tt = Ut,
              kt = 0 !== (tt & rt.gb.Alt),
              mt = 0 !== (tt & rt.gb.HasPos),
              Tt = mt ? Gt.nameOfId(Rt) : "Air",
              [Ot, ft, Kt] = mt ? [pt, ht, Lt] : [null, null, null],
              it = UR(At),
              qt = 0 !== (tt & rt.gb.Up),
              ot = UR(bt);
            if (0 === (tt & rt.gb.AttackOnly) && this.first((tt => {
                var pt, ht;
                return qt ? null === (pt = tt.onPlayerClickUp) || void 0 === pt ? void 0 : pt.call(tt, et, kt, Ot, ft, Kt, Tt, it) : null === (ht = tt.onPlayerClick) || void 0 === ht ? void 0 : ht.call(tt, et, kt, Ot, ft, Kt, Tt, it)
              })), !qt && !kt && null !== ot) {
              const tt = this.clientApi.getPositionView(ot),
                pt = tt ? [tt[0], tt[1], tt[2]] : [0, 0, 0];
              this.first((tt => {
                var ht;
                return null === (ht = tt.onPlayerAttackEntity) || void 0 === ht ? void 0 : ht.call(tt, et, ot, pt)
              }))
            }
            return 0
          }
          case rt.sc.ChangeBlock: {
            const tt = Gt.nameOfId(Rt),
              bt = Gt.nameOfId(At);
            return this.first((Rt => {
              var At;
              return null === (At = Rt.onPlayerChangeBlock) || void 0 === At ? void 0 : At.call(Rt, et, pt, ht, Lt, tt, bt)
            })), 0
          }
          case rt.sc.DropItem: {
            const tt = Gt.nameOfId(pt);
            return this.first((pt => {
              var Rt;
              return null === (Rt = pt.onPlayerDropItem) || void 0 === Rt ? void 0 : Rt.call(pt, et, tt, ht, Lt)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${tt}`)), 0
        }
      }
      changeBlockFail(tt, pt, ht, Lt, Rt, At, bt) {
        const Ut = Rt === rt.fd ? null : pR.decode(this.api.eventBytes(At, Math.min(Rt, bt)));
        this.failures.push({
          AA: [tt, pt, ht],
          bA: Lt,
          UA: Ut
        })
      }
      changeBlockFailEnd() {
        const tt = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (pt => {
          var ht;
          null === (ht = pt.onChangeBlockFail) || void 0 === ht || ht.call(pt, tt)
        })), this.bm("blockChangeRefused", null), this.bm("EditBoard", {
          pos: null
        }), this.bm("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(tt, pt, ht, Lt, Rt, At) {
        tt === rt.Mc.ChestOpened ? this.items.chestOpened(ht, Lt, Rt) : tt !== rt.Mc.Synced && tt !== rt.Mc.ChestClosed && tt !== rt.Mc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(tt, pt, ht, Lt) {
            switch (tt) {
              case rt.Mc.Synced:
                bt.m.bm("syncedInvenFromServer");
                break;
              case rt.Mc.ChestOpened:
              case rt.Mc.ChestClosed:
                bt.m.bm("chestToggleFromServer", tt === rt.Mc.ChestOpened, !0);
                break;
              case rt.Mc.ChestRefreshed:
                bt.m.bm("chestRefreshedFromServer");
                break;
              case rt.Mc.EnchantingTable:
                bt.m.bm("enchantingTable", {
                  Vk: Lt,
                  position: ht
                });
                break;
              case rt.Mc.HotbarRequest:
                bt.m.bm("setSelectedInventorySlotI", pt, !0);
                break;
              case rt.Mc.Scrolled:
                bt.m.bm("ScrollInventorySlot", pt);
                break;
              case rt.Mc.NumberKey:
                bt.m.bm("numkeyPressed", pt + 1);
                break;
              case rt.Mc.DropRequested:
                bt.m.bm("DropInvenItem", 0 !== pt);
                break;
              default:
                throw new Ot.c(`InventoryEvent of no kind: what ${tt}`)
            }
          }(tt, pt, [ht, Lt, Rt], At)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(tt, pt, ht, Lt) {
        this.bm("shotPlayer", {
          playerId: String(tt),
          damage: pt,
          wasCrit: 0 !== Lt,
          LO: ht
        })
      }
      localHurt(tt, pt) {
        this.bm("closeShopOnDamaged", null), this.guard((() => {
          bt.m.bm("damagedByOtherPlayer", {
            TA: null,
            direction: Number.isNaN(pt) ? null : pt,
            ih: tt
          })
        }))
      }
      attackHit(tt, pt, ht, Lt, Rt) {
        this.guard((() => {
          bt.m.bm("yourAttackHit", {
            Bt: Lt,
            screenPos: this.renderFrame.projectDirectionToScreenPos([tt, pt, ht]),
            hitSelf: Rt
          })
        }))
      }
      physicsType(tt) {
        this.localPhysicsType = tt, this.bm("PlayerPhysicsTypeUpdate", tt)
      }
      vehicleEffect(tt, pt, ht, Lt, Rt) {
        this.guard((() => {
          tt === Tt.Bd.UPDATE ? (0, Wt.h)(pt, {
            icon: ht,
            level: Lt,
            displayName: null,
            durationMs: Rt
          }) : dt.c.remove(pt)
        }))
      }
      zoomChanged(tt) {
        this.zoom = tt, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.bm("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.bm("showBottomMessage", tR.e)
      }
      showZoom() {
        const tt = this.scriptedCamera.holdsView();
        !this.zoomUnshown || tt && this.zoomHeld || (this.zoomUnshown = !1, this.bm("cameraZoomSet", this.zoom)), this.zoomHeld = tt
      }
      gunHit(tt) {
        this.guard((() => {
          const {
            TA: pt,
            OA: ht
          } = (0, vL.e)(ZL.t, tt);
          bt.m.bm("damagedByOtherPlayer", {
            TA: pt,
            direction: ht
          })
        }))
      }
      uiEvent(tt, pt, ht, Lt, Rt, At, bt, Ut) {
        this.guard((() => {
          qL(tt, pt, [ht, Lt, Rt], At, this.items, this.options.tables, (() => pR.decode(this.api.eventBytes(bt, Ut))))
        }))
      }
      writeAltVeto(tt) {
        const pt = this.cmd;
        if (!pt) return;
        let ht;
        try {
          ht = function(tt, pt) {
            const ht = new Set;
            let Lt = !1;
            for (const Rt of tt)
              if (Rt.onPlayerAttemptAltAction) {
                if (Lt = !0, !Rt.altVetoBlocks) return {
                  mode: rt.oe.All,
                  roots: []
                };
                for (const tt of Rt.altVetoBlocks) ht.add(pt.getMetaInfo(tt).rootId)
              } return Lt ? ht.size > rt.Xc ? {
              mode: rt.oe.All,
              roots: []
            } : {
              mode: rt.oe.Filter,
              roots: [...ht]
            } : {
              mode: rt.oe.Off,
              roots: []
            }
          }(tt, this.options.tables)
        } catch (Rt) {
          this.onError(Rt), ht = {
            mode: rt.oe.All,
            roots: []
          }
        }
        if (ht.mode === rt.oe.Off && !this.vetoSet) return;
        const Lt = new Uint8Array(new Uint32Array(ht.roots).buffer);
        (0, rt.Sf)(pt, 0, ht.mode, ht.roots.length, Lt) ? this.vetoSet = ht.mode !== rt.oe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(tt) {
        const pt = this.cmd;
        if (!pt) return;
        const ht = function(tt) {
          let pt = 0;
          for (const ht of tt) ht.onPlayerAltAction && (pt |= 1 << rt.sc.AltAction), (ht.onPlayerClick || ht.onPlayerClickUp || ht.onPlayerAttackEntity) && (pt |= 1 << rt.sc.Click), ht.onPlayerChangeBlock && (pt |= 1 << rt.sc.ChangeBlock), ht.onPlayerDropItem && (pt |= 1 << rt.sc.DropItem);
          return pt
        }(tt);
        (0 !== ht || this.hooksSet) && ((0, rt._f)(pt, 0, ht) ? this.hooksSet = 0 !== ht : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const tt = this.cmd;
        tt && !this.stopped() && this.customButtons.write(tt)
      }
      writePromptWatch() {
        const tt = this.cmd,
          pt = this.promptWatch;
        pt !== this.promptWatchSent && tt && !this.stopped() && (0, rt.vg)(tt, 0, AR[pt]) && (this.promptWatchSent = pt)
      }
      writePublicLobby(tt) {
        const pt = this.cmd;
        pt && tt !== this.writtenPublicLobby && ((0, rt.jg)(pt, 0, tt ? 1 : 0) ? this.writtenPublicLobby = tt : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(tt) {
        const pt = this.cmd;
        pt && ((0, rt.ag)(pt, 0, null === tt ? 0 : 1, null === tt ? LR : hR.encode(tt)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(tt) {
        const pt = this.generation;
        for (const Lt of this.owners) {
          if (pt !== this.generation) break;
          try {
            const pt = tt(Lt);
            if (void 0 !== pt) return pt
          } catch (ht) {
            this.Km(ht)
          }
        }
      }
      bm(tt, pt) {
        this.guard((() => {
          bt.m.bm(tt, pt)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (tt) {
          this.Km(tt)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (tt) {
          this.Km(tt)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Ct.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const tt = this.owners;
        let pt;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Lt) {
          pt = Lt
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Lt) {
          pt ??= Lt
        }
        this.round(tt, eR, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Lt) {
          pt ??= Lt
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Lt) {
          pt ??= Lt
        }
        const ht = this.options.onSessionEnd;
        if (ht) try {
          ht()
        } catch (Lt) {
          this.onError(Lt)
        }
        void 0 !== pt && this.Km(pt)
      }
      round(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = this.generation;
        for (const At of tt) {
          if (Lt !== this.generation) break;
          try {
            pt(At)
          } catch (Rt) {
            ht ? this.onError(Rt) : this.Km(Rt)
          }
        }
      }
      guard(tt) {
        try {
          tt()
        } catch (pt) {
          this.Km(pt)
        }
      }
    }

    function UR(tt) {
      return tt === rt.hd ? null : String(tt)
    }

    function GR(tt) {
      tt.Pm(Tt.wd)
    }

    function eR(tt) {
      var pt;
      null === (pt = tt.onClose) || void 0 === pt || pt.call(tt)
    }

    function kR(tt, pt) {
      tt.watch((() => {
        const ht = function(tt) {
          const pt = [],
            ht = Math.min(ML, tt.length);
          for (let Rt = 0; Rt < ht; Rt++) {
            var Lt;
            const ht = null === (Lt = tt.slot(Rt)) || void 0 === Lt ? void 0 : Lt.typeObj,
              At = ht ? (0, BL.gunTypeOf)(ht.id) : void 0;
            void 0 !== At && pt.push(jp[At])
          }
          return pt
        }(tt);
        ht.length > 0 && (pt.preload(ht.flatMap((tt => Hp(tt)))), pt.preload(Hp(lp)))
      }))
    }
    var mR = ht(43298),
      TR = ht(40321),
      OR = ht(7199),
      rR = ht(40351),
      fR = ht(40308),
      KR = ht(40338);

    function iR(tt) {
      const pt = (0, TR.countDecodesAs)(new OR.Howl({
          src: [...(0, fR.s)(tt).src],
          pool: 15,
          preload: !1
        }), "sound"),
        ht = pt.load.bind(pt);
      return pt.load = () => (pt._preload = !0, (0, KR.f)(tt), ht()), pt
    }

    function qR(tt, pt, ht) {
      const Lt = tt.listener;
      if (Lt.positionX) oR(Lt.positionX, pt, ht, 0), oR(Lt.positionY, pt, ht, 1), oR(Lt.positionZ, pt, ht, 2), oR(Lt.forwardX, pt, ht, 3), oR(Lt.forwardY, pt, ht, 4), oR(Lt.forwardZ, pt, ht, 5), oR(Lt.upX, pt, ht, 6), oR(Lt.upY, pt, ht, 7), oR(Lt.upZ, pt, ht, 8);
      else {
        let tt = !1;
        for (let Lt = 0; Lt < 9; Lt++) tt ||= pt[Lt] !== ht[Lt];
        tt && (Lt.setPosition(pt[0], pt[1], pt[2]), Lt.setOrientation(pt[3], pt[4], pt[5], pt[6], pt[7], pt[8]), ht.set(pt))
      }
    }

    function oR(tt, pt, ht, Lt) {
      pt[Lt] !== ht[Lt] && (tt.value = pt[Lt], ht[Lt] = pt[Lt])
    }
    class IR {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(tt) {
        this.pose.set(tt);
        const pt = OR.Howler.ctx;
        return !!pt && (pt !== this.watchedCtx && (this.watchedCtx = pt, this.written.fill(Number.NaN), pt.addEventListener("statechange", (() => {
          "running" === pt.state && qR(pt, this.pose, this.written)
        }))), "running" === pt.state && qR(pt, tt, this.written), !0)
      }
      muffle(tt) {
        (0, rR.c)(tt)
      }
      muffleSound(tt, pt, ht) {
        (0, Qp.e)(tt, pt, ht)
      }
    }
    var QR = ht(40628),
      YR = ht(43580);
    let BR = null,
      DR = null;

    function MR() {
      return null === BR && (BR = document.createElement("div"), BR.className = "WasmCameraLayer", BR.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(BR)), BR
    }

    function CR() {
      return DR ??= new YR.b(new QR.d(MR)), DR
    }

    function jR() {
      var tt;
      null === (tt = DR) || void 0 === tt || tt.clear(), lR(null)
    }

    function lR(tt) {
      Lt.b.get("scriptedCameraFacing") !== tt && Lt.b.set({
        scriptedCameraFacing: tt
      })
    }
    var XR = ht(12051),
      sR = ht(11984),
      dR = ht(43616),
      WR = ht(45701),
      uR = ht(5678);
    const PR = Object.entries(rt.rc).reduce(((tt, pt) => {
      let [ht, Lt] = pt;
      return tt[Lt] = ht, tt
    }), []);

    function gR(tt, pt) {
      var ht;
      return 0 !== ((null !== (ht = tt.itemFlags[pt]) && void 0 !== ht ? ht : 0) & rt.Pc.Stackable)
    }
    const FR = /^(0|[1-9][0-9]*)$/,
      nR = {
        displayName: (tt, pt) => (0, BL.displayNameOf)(pt),
        description: (tt, pt) => (0, BL.descriptionOf)(pt),
        type: (tt, pt) => (0, BL.itemTypeOf)(pt),
        clipSize: (tt, pt) => (0, BL.clipSizeOf)(pt),
        armourReduction: (tt, pt) => (0, BL.armourReductionOf)(pt),
        scopeType: (tt, pt) => (0, BL.scopeTypeOf)(pt),
        stackable: gR,
        harvestType: (tt, pt) => PR[tt.blockHarvestTypes[pt]],
        harvestLevel: (tt, pt) => {
          const ht = tt.blockHarvestLevels[pt];
          return ht === rt.Tc ? void 0 : ht
        },
        harvests: (tt, pt) => {
          var ht;
          const Lt = null !== (ht = tt.itemHarvests[pt]) && void 0 !== ht ? ht : 0;
          return 0 !== Lt ? PR[Lt] : void 0 === (0, BL.harvestsNullLevelOf)(pt) ? void 0 : null
        },
        level: (tt, pt) => {
          var ht, Lt;
          const Rt = null !== (ht = tt.itemLevels[pt]) && void 0 !== ht ? ht : rt.Tc;
          return Rt !== rt.Tc ? Rt : null !== (Lt = (0, BL.harvestsNullLevelOf)(pt)) && void 0 !== Lt ? Lt : void 0
        }
      };

    function vR(tt, pt, ht) {
      return yR(new Uint8Array(Math.floor(tt.length / pt)), tt, pt, ht)
    }

    function ZR(tt, pt, ht) {
      return yR(new Uint16Array(Math.floor(tt.length / pt)), tt, pt, ht)
    }

    function yR(tt, pt, ht, Lt) {
      const Rt = new DataView(pt.buffer, pt.byteOffset, pt.byteLength);
      for (let At = 0; At < tt.length; At++) tt[At] = Lt(Rt, At * ht);
      return tt
    }
    class NR {
      constructor(tt, pt) {
        this.options = pt, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = tt => {
          const pt = this.idOf(tt);
          if (void 0 === pt) throw new Error(`No item is named ${tt}, an item's root`);
          return pt
        };
        const ht = pt => {
            const ht = pt();
            return new Uint8Array(tt.memory().buffer, tt.scratch(), ht).slice()
          },
          Lt = (new TextDecoder).decode(ht((() => tt.queries.itemNames()))).split("\n"),
          Rt = ht((() => tt.queries.blockProps())),
          At = ht((() => tt.queries.itemProps()));
        this.props = {
          blockFlags: vR(Rt, rt.H.BYTES, rt.H.flags),
          blockHarvestTypes: vR(Rt, rt.H.BYTES, rt.H.harvestType),
          blockHarvestLevels: vR(Rt, rt.H.BYTES, rt.H.harvestLevel),
          blockAttachedTops: ZR(Rt, rt.H.BYTES, rt.H.attachedTop),
          itemFlags: vR(At, rt.Sc.BYTES, rt.Sc.flags),
          itemHarvests: vR(At, rt.Sc.BYTES, rt.Sc.harvests),
          itemLevels: vR(At, rt.Sc.BYTES, rt.Sc.level)
        }, (0, uR.j)(Object.freeze(Lt)), (0, WR.d)()
      }
      idOf(tt) {
        if ("number" === typeof tt) return void 0 === (0, uR.d)(tt) ? void 0 : tt;
        const pt = (0, uR.c)(tt);
        return void 0 === pt && FR.test(tt) ? void 0 === (0, uR.d)(+tt) ? void 0 : +tt : pt
      }
      getMetaInfo(tt) {
        if (!tt || tt === XR.b) return XR.c;
        const pt = this.idOf(tt);
        if (void 0 === pt) throw new Error(`Item ${tt} not found in registry`);
        return this.metaOf(pt)
      }
      blockRootId(tt) {
        return 0 !== tt && void 0 !== (0, uR.d)(tt) ? this.metaOf(tt).rootId : tt
      }
      metaOf(tt) {
        return this.metas[tt] ??= (0, sR.j)((0, uR.d)(tt), tt, this.rootIdOf, (0, BL.rootMetaDescOf)(tt))
      }
      getItemId(tt) {
        if (!tt || tt === XR.b) return 0;
        const pt = this.idOf(tt);
        if (void 0 === pt) throw new Error(`Invalid block name. You sent ${tt}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return pt
      }
      getItemName(tt) {
        if (!tt || tt === XR.b) return XR.b;
        const pt = this.idOf(tt);
        if (void 0 === pt) throw new Error(`Item ${tt} not found in registry`);
        return (0, uR.d)(pt)
      }
      blockNameToBlockId(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (tt === XR.b) return 0;
        let ht = this.idOf(tt);
        if (void 0 === ht || !this.isBlockId(ht)) {
          const pt = tt.indexOf("|"),
            Lt = pt > 0 ? (0, uR.c)(tt.slice(0, pt)) : void 0;
          ht = void 0 !== Lt && this.isBlockId(Lt) && (0, BL.rootMetaDescOf)(Lt) === tt ? Lt : void 0
        }
        if (void 0 !== ht) return ht;
        if (!pt) throw new Error(`Invalid block name. You sent ${tt}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(tt) {
        return tt > 0 && tt < this.props.blockFlags.length
      }
      nameOfId(tt) {
        return 0 !== tt && (0, uR.d)(tt) || XR.b
      }
      itemType(tt) {
        const pt = tt ? this.idOf(tt) : void 0;
        if (!pt) return null;
        let ht = this.types.get(pt);
        return void 0 === ht && (ht = Object.freeze({
          id: pt,
          name: (0, uR.d)(pt),
          meta: this.getMetaInfo(pt),
          stackable: gR(this.props, pt),
          type: (0, BL.itemTypeNameOf)(pt),
          clipSize: (0, BL.clipSizeOf)(pt),
          scopeType: (0, BL.scopeTypeOf)(pt),
          showsAimingUi: (0, BL.showsAimingUi)(pt)
        }), this.types.set(pt, ht)), ht
      }
      getItemStat(tt, pt) {
        if (dR.d.has(pt)) {
          const ht = "minChargeStateToUse" === pt ? this.getMetaInfo(tt).rootName : this.getItemName(tt),
            Lt = this.options.get((0, dR.e)(ht, pt));
          if (null !== Lt && void 0 !== Lt) return Lt
        }
        return this.defaultStat(tt, pt, this.statOf(pt))
      }
      getDisplayName(tt) {
        return this.getItemStat(tt, "displayName")
      }
      getDefaultItemStat(tt, pt) {
        return this.defaultStat(tt, pt, this.statOf(pt))
      }
      statOf(tt) {
        const pt = nR[tt];
        return void 0 === pt && function(tt, pt) {
          throw new Error(`ClientApi.${tt} is not available yet in the wasm client (${pt})`)
        }(`getItemStat("${tt}")`, `a table of the stat: the wasm client answers ${Object.keys(nR).join(", ")}`), pt
      }
      defaultStat(tt, pt, ht) {
        const Lt = this.idOf(tt),
          Rt = void 0 === Lt ? void 0 : ht(this.props, Lt);
        return null !== Rt && void 0 !== Rt || "displayName" !== pt ? Rt : this.getItemName(tt)
      }
      getClientOption(tt) {
        return this.options.get(tt)
      }
      getGunStats(tt) {
        return this.getClientOption(`${tt}GunStats`)
      }
      watchClientOption(tt, pt) {
        return this.options.subscribe(tt, pt)
      }
      isSolidBlockId(tt) {
        var pt;
        return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.Solid)
      }
      isStackableId(tt) {
        return gR(this.props, tt)
      }
      isFluidBlockId(tt) {
        var pt;
        return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.Fluid)
      }
      canPlaceOverBlockId(tt) {
        var pt;
        return 0 !== ((null !== (pt = this.props.blockFlags[tt]) && void 0 !== pt ? pt : 0) & rt.G.PlaceOver)
      }
      attachedTopOf(tt) {
        var pt;
        return null !== (pt = this.props.blockAttachedTops[tt]) && void 0 !== pt ? pt : 0
      }
      isDroplessBlockId(tt) {
        return (0, BL.dropsNothing)(tt)
      }
    }

    function wR(tt, pt) {
      const ht = new Map;
      return (Lt, Rt) => {
        const At = pt.idOf(Lt),
          bt = void 0 === At ? null : (Lt => {
            let Rt = ht.get(Lt);
            if (void 0 === Rt) {
              const At = tt.queries.salvageRecipe(Lt),
                bt = new DataView(tt.memory().buffer, tt.scratch(), At),
                Ut = [];
              for (let tt = 0; tt + rt.ge.BYTES <= At; tt += rt.ge.BYTES) Ut.push(Object.freeze({
                item: pt.nameOfId(rt.ge.item(bt, tt)),
                amt: rt.ge.amount(bt, tt)
              }));
              Rt = 0 === Ut.length ? null : Object.freeze(Ut), ht.set(Lt, Rt)
            }
            return Rt
          })(At);
        if (null === bt || void 0 === Rt) return bt;
        const Ut = Rt <= 0 ? 1 : Rt;
        return bt.map((tt => {
          let {
            item: pt,
            amt: ht
          } = tt;
          return {
            item: pt,
            amt: ht * Ut
          }
        }))
      }
    }
    var xR = ht(40044),
      HR = ht(37414),
      VR = ht(37581),
      cR = ht(11620),
      zR = ht(40530),
      aR = ht(44344),
      ER = ht(55336);
    const SR = -1,
      JR = new Uint8Array(0),
      tA = new TextEncoder;

    function pA(tt) {
      if (null === tt) return null;
      const pt = tA.encode(tt);
      return pt.byteLength < Tt.Jc ? pt : pt.subarray(0, Tt.Jc - 1)
    }
    class hA {
      constructor(tt) {
        this.deps = tt, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = SR, this.keyframesSettled = !1, this.reloadFrom = SR
      }
      reloadKeyframes() {
        var tt, pt;
        this.keyframesVersion = SR, this.reloadFrom = null !== (tt = null === (pt = this.view()) || void 0 === pt ? void 0 : pt.version) && void 0 !== tt ? tt : SR
      }
      setPlayback(tt) {
        const pt = 1 === this.deps.core.jGt(tt);
        return pt && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = SR, this.reloadFrom = SR), pt
      }
      async open(tt, pt) {
        const ht = await this.deps.replay.open(tt, pt);
        return "opening" === ht && (this.reloadKeyframes(), this.deps.recorder.prefetch()), ht
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(tt)), pt)
      }
      setSpeed(tt) {
        this.deps.replay.setSpeed(tt)
      }
      setCameraMode(tt) {
        this.deps.replay.setCameraMode(ER.d.indexOf(tt))
      }
      view() {
        var tt;
        const pt = rt.y.replayViewPtr(this.deps.apiView(), 0);
        if (0 === pt) return this.lastView = null, null;
        const ht = new DataView(this.deps.buffer(), pt, rt.Yd.BYTES),
          Lt = rt.Yd.version(ht, 0),
          Rt = this.lastView;
        if (null !== Rt && Rt.version === Lt) return Rt;
        const At = rt.Yd.markIn(ht, 0),
          bt = {
            version: Lt,
            state: rt.Yd.state(ht, 0),
            cameraMode: null !== (tt = ER.d[rt.Yd.cameraMode(ht, 0)]) && void 0 !== tt ? tt : "recording",
            Pm: rt.Yd.Pm(ht, 0),
            totalTicks: rt.Yd.totalTicks(ht, 0),
            speed: rt.Yd.speed(ht, 0),
            mark: At === rt.Wd ? null : {
              inTick: At,
              outTick: rt.Yd.markOut(ht, 0)
            },
            editVersion: rt.Yd.editVersion(ht, 0)
          };
        return this.lastView = bt, bt
      }
      keyframes() {
        const tt = this.view();
        if (null === tt) return [];
        tt.version !== this.reloadFrom && (this.reloadFrom = SR);
        const pt = this.reloadFrom === SR && tt.state !== Tt.nd.Cropping && tt.state !== Tt.nd.None,
          ht = pt ? tt.editVersion : tt.version;
        if (ht === this.keyframesVersion && pt === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Lt
        } = this.deps, Rt = Lt.mGt(), At = Lt.ii(), bt = [];
        if (0 !== At && Rt > 0) {
          const tt = new DataView(this.deps.buffer(), At, Rt * Tt.xc);
          for (let pt = 0; pt < Rt; pt++) {
            const ht = pt * Tt.xc,
              Lt = pt => tt.getFloat64(ht + pt, !0);
            bt.push({
              Pm: tt.getUint32(ht + Tt.Ic, !0),
              position: [Lt(Tt.Ec), Lt(Tt.Ec + 8), Lt(Tt.Ec + 16)],
              direction: [Lt(Tt.zc), Lt(Tt.zc + 8), Lt(Tt.zc + 16)],
              easing: [Lt(Tt.Bc), Lt(Tt.Bc + 8), Lt(Tt.Bc + 16), Lt(Tt.Bc + 24)]
            })
          }
        }
        return this.keyframesVersion = ht, this.keyframesSettled = pt, this.lastKeyframes = bt, bt
      }
      addKeyframe() {
        const tt = this.deps.apiView(),
          pt = [rt.y.eye(tt, 0, 0), rt.y.eye(tt, 0, 1), rt.y.eye(tt, 0, 2)];
        return this.deps.replay.addKeyframe(pt, function(tt, pt) {
          const ht = Math.cos(pt);
          return [ht * Math.sin(tt), -Math.sin(pt), ht * Math.cos(tt)]
        }(rt.y.heading(tt, 0), rt.y.pitch(tt, 0)))
      }
      setKeyframe(tt) {
        return this.deps.replay.setKeyframe(tt.Pm, Float64Array.from([...tt.position, ...tt.direction, ...tt.easing]))
      }
      moveKeyframe(tt, pt) {
        return this.deps.replay.moveKeyframe(tt, pt)
      }
      deleteKeyframes(tt, pt) {
        return this.deps.replay.deleteKeyframes(tt, pt)
      }
      setMark(tt) {
        var pt, ht;
        return this.deps.replay.setMark(null !== (pt = null === tt || void 0 === tt ? void 0 : tt.inTick) && void 0 !== pt ? pt : -1, null !== (ht = null === tt || void 0 === tt ? void 0 : tt.outTick) && void 0 !== ht ? ht : -1)
      }
      crop(tt, pt) {
        const ht = this.deps.replay.crop(tt, pt);
        return ht && this.reloadKeyframes(), ht
      }
      save(tt) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(tt)
      }
      recorderControl(tt) {
        this.deps.recorder.control(tt)
      }
      recorderPrefs(tt, pt) {
        this.deps.recorder.prefs(tt, pt)
      }
      recorderOption(tt, pt) {
        const ht = this.deps.cmd();
        return null !== ht && (0, rt.Hf)(ht, 0, tt, null === pt ? JR : tA.encode(pt))
      }
      recordFlyingText(tt, pt, ht, Lt) {
        const Rt = this.deps.cmd(),
          At = Math.max(0, Math.min(4294967295, Math.round(Lt)));
        return null !== Rt && (0, rt.Af)(Rt, 0, pt, ht, At, tA.encode(tt))
      }
      recordPlayerKilled(tt, pt, ht, Lt) {
        const Rt = this.deps.cmd();
        return null !== Rt && (0, rt.Lf)(Rt, 0, tt, pt, Math.max(0, ht), tA.encode(Lt))
      }
      recordKillfeed(tt, pt, ht) {
        var Lt, Rt;
        const At = this.deps.cmd(),
          bt = function(tt) {
            const pt = tt.reduce(((tt, pt) => {
                var ht;
                return tt + rL.Bb + (null !== (ht = null === pt || void 0 === pt ? void 0 : pt.byteLength) && void 0 !== ht ? ht : 0)
              }), 0),
              ht = new Uint8Array(pt),
              Lt = new DataView(ht.buffer);
            let Rt = 0;
            for (const bt of tt) {
              var At;
              Lt.setUint16(Rt, null !== (At = null === bt || void 0 === bt ? void 0 : bt.byteLength) && void 0 !== At ? At : Tt.Jc, !0), Rt += rL.Bb, null !== bt && (ht.set(bt, Rt), Rt += bt.byteLength)
            }
            return ht
          }([pA(tt.name), pA(tt.colour), pA(pt.name), pA(pt.colour), pA(ht)]);
        return null !== At && (0, rt.Ef)(At, 0, null !== (Lt = tt.id) && void 0 !== Lt ? Lt : rt.jd, null !== (Rt = pt.id) && void 0 !== Rt ? Rt : rt.jd, bt)
      }
      recorderSession(tt, pt) {
        this.deps.recorder.session({
          session: pt,
          lobbyType: tt.lobbyType,
          game: tt.gameNameWithVariation,
          lobby: tt.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.UGt()
      }
      filePartDone(tt, pt) {
        this.deps.recorder.filePartDone(tt, pt)
      }
      fileDone(tt) {
        this.deps.recorder.fileDone(tt)
      }
    }
    const LA = -2147483648;
    class RA {
      constructor(tt) {
        var pt;
        this.deps = tt, this.state = YL.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (pt = tt.now) && void 0 !== pt ? pt : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var tt, pt, ht;
        return null === (tt = null === (pt = (ht = this.deps).live) || void 0 === pt ? void 0 : pt.call(ht)) || void 0 === tt || tt
      }
      activated(tt) {
        var pt, ht;
        this.live && (this.viewerShown(!0 === (null === (pt = (ht = this.deps).viewerOpen) || void 0 === pt ? void 0 : pt.call(ht))), this.deps.client.recorderSession(tt, (0, ER.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var tt, pt;
        this.live && (this.state.recording || !0 !== (null === (tt = (pt = this.deps).viewerOpen) || void 0 === tt ? void 0 : tt.call(pt))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Tt.Wc.ToggleRecording)) : this.deps.notify(cR.b.appCantSave) : this.deps.notify(cR.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Tt.Wc.SaveClip) : this.deps.notify(cR.b.appCantSave) : this.deps.notify(cR.b.clippingNotOn)
      }
      viewerShown(tt) {
        this.live && this.deps.client.recorderControl(tt ? Tt.Wc.ViewerOpened : Tt.Wc.ViewerClosed)
      }
      setPrefs(tt, pt) {
        if (this.live) {
          const ht = tt && this.deps.canDownload();
          ht && this.releaseOptions(), this.deps.client.recorderPrefs(ht, pt)
        }
      }
      setAllOptions(tt) {
        var pt;
        this.live && (null === (pt = this.heldOptions) || void 0 === pt || pt.clear(), tt.forEach(((tt, pt) => {
          this.sendOption(pt, tt)
        })))
      }
      setOption(tt, pt) {
        this.live && (this.heldOptions ? this.heldOptions.set(tt, pt) : this.sendOption(tt, pt))
      }
      releaseOptions() {
        const tt = this.heldOptions;
        if (tt) {
          this.heldOptions = null;
          for (const [pt, ht] of tt) this.sendOption(pt, ht)
        }
      }
      sendOption(tt, pt) {
        var ht;
        this.deps.client.recorderOption(tt, void 0 === pt || null === pt ? null : null !== (ht = JSON.stringify(pt)) && void 0 !== ht ? ht : null)
      }
      recordFlyingText(tt, pt, ht, Lt) {
        this.live && this.deps.client.recordFlyingText(tt, pt, ht, Lt)
      }
      recordPlayerKilled(tt, pt, ht, Lt) {
        this.live && this.deps.client.recordPlayerKilled(tt, pt, ht, Lt)
      }
      recordKillfeed(tt, pt, ht) {
        this.live && this.deps.client.recordKillfeed(tt, pt, ht)
      }
      Pm() {
        let tt = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, tt = {
            ...tt,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const pt = Math.floor((this.now() - this.recordingSince) / 1e3);
          pt !== tt.seconds && (tt = {
            ...tt,
            seconds: pt
          })
        }
        this.set(tt)
      }
      onEvent(tt) {
        var pt, ht;
        const {
          notify: Lt
        } = this.deps, Rt = cR.b;
        switch (tt.what) {
          case Tt.Tc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Lt(Rt.recordingStarted);
            break;
          case Tt.Tc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Lt(Rt.recordingStopped), this.saveState(Tt.ed.Recording, "saving");
            break;
          case Tt.Tc.RecordingDiscarded:
            this.stopRecording(), Lt(Rt.recordingDiscarded);
            break;
          case Tt.Tc.RecordingTurnedOff:
            this.stopRecording(), Lt(Rt.recordingTurnedOff);
            break;
          case Tt.Tc.LimitReached:
            this.deps.canDownload() && Lt(Rt.limitReached);
            break;
          case Tt.Tc.ClipSaved:
            this.saveState(Tt.ed.Clip, "saving");
            break;
          case Tt.Tc.ClipEmpty:
            Lt(Rt.clipEmpty);
            break;
          case Tt.Tc.ClippingNotOn:
            Lt(Rt.clippingNotOn);
            break;
          case Tt.Tc.Disallowed:
            Lt(Rt.disallowed);
            break;
          case Tt.Tc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Tt.Tc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Tt.Tc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Tt.Tc.SaveBusy:
            null === (pt = (ht = this.deps).onSaveState) || void 0 === pt || pt.call(ht, tt.kind, "busy"), Lt(Rt.saveBusy);
            break;
          case Tt.Tc.CloseViewerFirst:
            Lt(Rt.closeViewerFirst)
        }
      }
      fileReady(tt, pt) {
        if (!this.deps.canDownload()) return this.saveState(tt, "failed"), void this.deps.notify(cR.b.appCantSave);
        this.deps.download(pt), this.saveState(tt, "done"), this.deps.notify(tt === Tt.ed.Clip ? cR.b.clipSaved : cR.b.recordingSaved)
      }
      failed(tt) {
        this.saveState(tt, "failed"), this.deps.notify(tt === Tt.ed.Clip ? cR.b.clipFailed : cR.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(YL.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(tt, pt) {
        var ht, Lt;
        null === (ht = (Lt = this.deps).onSaveState) || void 0 === ht || ht.call(Lt, tt, pt)
      }
      set(tt) {
        tt !== this.state && (this.state = tt, this.deps.onState(tt))
      }
    }
    const AA = new TextDecoder;

    function bA(tt, pt, ht, Lt) {
      const Rt = [];
      for (let At = 0; At < Lt; At++) {
        if (pt + rL.Bb > ht) return null;
        const Lt = tt.getUint16(pt, !0);
        if (pt += rL.Bb, Lt !== Tt.Jc) {
          if (pt + Lt > ht) return null;
          Rt.push(AA.decode(new Uint8Array(tt.buffer, tt.byteOffset + pt, Lt))), pt += Lt
        } else Rt.push(null)
      }
      return pt === ht ? Rt : null
    }

    function UA(tt, pt) {
      let ht = new DataView(new ArrayBuffer(0)),
        Lt = !0;
      const Rt = {
        replayFailed: (pt, ht, Lt) => {
          tt.replayFailed({
            reason: pt,
            code: ht,
            version: Lt
          })
        },
        replayOption: (pt, Rt, At, bt) => {
          const Ut = function(tt, pt, ht, Lt) {
            switch (pt) {
              case Tt.id.Cleared:
                return 0 === Lt ? null : void 0;
              case Tt.id.Text:
                return AA.decode(new Uint8Array(tt.buffer, tt.byteOffset + ht, Lt));
              case Tt.id.Int:
                return Lt === Int32Array.BYTES_PER_ELEMENT ? tt.getInt32(ht, !0) : void 0;
              case Tt.id.Double:
                return Lt === Float64Array.BYTES_PER_ELEMENT ? tt.getFloat64(ht, !0) : void 0;
              default:
                return
            }
          }(ht, Rt, At, bt);
          void 0 !== Ut ? tt.replayOption({
            key: pt,
            value: Ut
          }) : Lt = !1
        },
        replayUiEvent: (pt, Rt, At, bt, Ut, Gt) => {
          const et = function(tt, pt, ht, Lt, Rt, At, bt) {
            const Ut = At + bt;
            switch (pt) {
              case Tt.md.FlyingText: {
                const bt = bA(tt, At, Ut, 1);
                return null !== bt && null !== bt[0] ? {
                  what: pt,
                  sA: ht,
                  XA: Lt,
                  angle: Rt,
                  contentJson: bt[0]
                } : null
              }
              case Tt.md.PlayerKilled: {
                const Lt = bA(tt, At, Ut, 3);
                return Lt ? {
                  what: pt,
                  killstreak: ht,
                  dead: Lt[0],
                  killer: Lt[1],
                  withItem: Lt[2]
                } : null
              }
              case Tt.md.Killfeed: {
                const ht = bA(tt, At, Ut, 7);
                return ht ? {
                  what: pt,
                  killerId: ht[0],
                  killerName: ht[1],
                  killerColour: ht[2],
                  victimId: ht[3],
                  victimName: ht[4],
                  victimColour: ht[5],
                  withItem: ht[6]
                } : null
              }
              default:
                return null
            }
          }(ht, pt, Rt, At, bt, Ut, Gt);
          null !== et ? tt.replayUiEvent(et) : Lt = !1
        },
        replayFilePart: (ht, Rt, At, bt) => {
          const Ut = pt();
          At + bt > Ut.byteLength ? Lt = !1 : tt.filePart(ht, Rt, new Uint8Array(Ut, At, bt).slice())
        },
        replayFileReady: (pt, ht, Lt, Rt) => {
          tt.fileReady({
            save: pt,
            kind: ht,
            parts: Lt,
            bytes: Rt
          })
        },
        recorderEvent: (pt, ht, Lt) => {
          tt.recorderEvent({
            what: pt,
            kind: ht,
            save: Lt
          })
        },
        replayOpened: (pt, Lt, Rt) => {
          tt.replayOpened(AA.decode(new Uint8Array(ht.buffer, ht.byteOffset + Lt, Rt)))
        }
      };
      return (tt, pt, At, bt) => !(tt < Tt.V.ReplayFailed || tt > Tt.V.RecorderEvent) && (ht = pt, Lt = !0, (0, rt.se)(tt, pt, At, bt, Rt) && Lt)
    }

    function GA(tt) {
      let pt = null;
      const ht = UA(tt, (() => {
        if (null === pt) throw new Error("a recorder event read outside recorderEventReader's call");
        return pt.buffer
      }));
      return (tt, Lt) => {
        pt = Lt;
        try {
          ! function(tt, pt) {
            const ht = tt.slice(),
              Lt = new DataView(ht.buffer);
            for (let Rt = 0; Rt < ht.byteLength;) {
              if (Rt + Tt.R > ht.byteLength) throw new Error(`the recorder module's events end mid-head at ${Rt}`);
              const tt = Lt.getUint32(Rt, !0),
                At = 65535 & tt,
                bt = tt >>> 16,
                Ut = Rt + Tt.R;
              if (Ut + bt > ht.byteLength || !pt(At, Lt, Ut, bt)) throw new Error(`the recorder module wrote a malformed event ${At} (${bt} bytes) at ${Rt}`);
              Rt = Ut + (0, Tt.oe)(bt)
            }
          }(tt, ht)
        } finally {
          pt = null
        }
      }
    }
    class eA {
      constructor(tt, pt) {
        this.acks = tt, this.handlers = pt, this.parts = new Map
      }
      onPart(tt, pt, ht) {
        let Lt = this.parts.get(tt);
        Lt || (Lt = [], this.parts.set(tt, Lt)), Lt[pt] = ht, this.acks.filePartDone(tt, pt)
      }
      onReady(tt) {
        var pt;
        const ht = null !== (pt = this.parts.get(tt.save)) && void 0 !== pt ? pt : [];
        this.parts.delete(tt.save);
        const Lt = function(tt, pt, ht) {
          if (tt.length !== pt) return null;
          let Lt = 0;
          for (let bt = 0; bt < pt; bt++) {
            if (void 0 === tt[bt]) return null;
            Lt += tt[bt].byteLength
          }
          if (Lt !== ht) return null;
          if (1 === pt) return tt[0];
          const Rt = new Uint8Array(ht);
          let At = 0;
          for (const bt of tt) Rt.set(bt, At), At += bt.byteLength;
          return Rt
        }(ht, tt.parts, tt.bytes);
        this.acks.fileDone(tt.save), null === Lt ? this.handlers.fileIncomplete(tt.save, tt.kind) : this.handlers.fileReady(tt.save, tt.kind, Lt)
      }
      onDiscarded(tt) {
        this.parts.delete(tt)
      }
    }

    function kA() {
      return ht.e(82).then((() => ht(68392)))
    }
    class mA {
      constructor(tt) {
        var pt;
        this.deps = tt, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: ht
        } = tt;
        this.recorder = new RA({
          client: ht,
          live: () => {
            var tt;
            return !0 !== (null === (tt = this.viewer) || void 0 === tt ? void 0 : tt.inPlayback)
          },
          viewerOpen: tt.viewerOpen,
          notify: tt.notify,
          download: pt => {
            var ht;
            null === (ht = tt.download) || void 0 === ht || ht.call(tt, pt)
          },
          canDownload: null !== (pt = tt.canDownload) && void 0 !== pt ? pt : () => !0,
          onState: tt.onRecorderState,
          onSaveState: tt.onSaveState
        }), this.parts = new eA(ht, {
          fileReady: (tt, pt, ht) => {
            var Lt;
            pt === Tt.ed.Edited ? null === (Lt = this.viewer) || void 0 === Lt || Lt.saveDone(ht) : this.recorder.fileReady(pt, ht)
          },
          fileIncomplete: (tt, pt) => {
            this.saveFailed(pt)
          }
        });
        const Lt = {
          replayFailed: tt => {
            var pt;
            null === (pt = this.viewer) || void 0 === pt || pt.onFailed(tt)
          },
          replayOption: pt => {
            var ht;
            null === (ht = tt.onReplayOption) || void 0 === ht || ht.call(tt, pt)
          },
          replayUiEvent: pt => {
            var ht;
            null === (ht = tt.onReplayUiEvent) || void 0 === ht || ht.call(tt, pt)
          },
          filePart: (tt, pt, ht) => {
            this.parts.onPart(tt, pt, ht)
          },
          fileReady: tt => {
            this.parts.onReady(tt)
          },
          replayOpened: pt => {
            var ht;
            null === (ht = tt.onReplayOpened) || void 0 === ht || ht.call(tt, pt)
          },
          recorderEvent: tt => {
            var pt;
            switch (tt.what) {
              case Tt.Tc.FileDiscarded:
                this.parts.onDiscarded(tt.save);
                break;
              case Tt.Tc.SaveFailed:
                this.saveFailed(tt.kind);
                break;
              case Tt.Tc.SaveBusy:
                if (null !== (pt = this.viewer) && void 0 !== pt && pt.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(tt);
                break;
              default:
                this.recorder.onEvent(tt)
            }
          }
        };
        this.sink = function(tt, pt) {
          return {
            onReplayEvent: UA(tt, pt)
          }
        }(Lt, tt.buffer), this.recorderEvents = GA(Lt)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var tt;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (tt = this.deps.loadViewer) && void 0 !== tt ? tt : kA)().catch((tt => {
          throw this.viewerChunk = null, tt
        })), this.viewerChunk.then((tt => (this.viewer ??= new tt.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var tt, pt;
            null === (tt = (pt = this.deps).onViewerChange) || void 0 === tt || tt.call(pt)
          }
        }), this.viewer))))
      }
      activated(tt) {
        this.recorder.activated(tt)
      }
      afterFrame(tt) {
        try {
          tt > 0 && this.recorder.Pm()
        } finally {
          var pt;
          null === (pt = this.viewer) || void 0 === pt || pt.afterFrame()
        }
      }
      end() {
        var tt;
        null === (tt = this.viewer) || void 0 === tt || tt.end()
      }
      saveFailed(tt) {
        var pt;
        tt === Tt.ed.Edited ? null === (pt = this.viewer) || void 0 === pt || pt.saveFailed(!1) : this.recorder.failed(tt)
      }
    }
    var TA = ht(45451),
      OA = ht(45463),
      rA = ht(7150),
      fA = ht(45604);
    class KA {
      constructor(tt) {
        this.deps = tt, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(tt, pt) {
        if (!this.deps.live() || 0 === tt && 0 === pt) return;
        const ht = (0, yt.o)(0, performance.now()),
          Lt = this.deps.dragScale();
        (0, fA.i)((() => {
          (0, yt.r)(Tt.tb.MouseDown, 0, 0, 0, ht), (0, yt.r)(Tt.tb.MouseMove, 0, tt * Lt, pt * Lt, 0), (0, yt.r)(Tt.tb.MouseUp, 0, 0, 0, ht)
        }))
      }
      move(tt) {
        var pt, ht;
        this.analogue[0] = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.x) && void 0 !== pt ? pt : 0, this.analogue[1] = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.y) && void 0 !== ht ? ht : 0, this.send()
      }
      holdVertical(tt, pt) {
        const ht = "freeCamUp" === tt ? rt.hc.Up : rt.hc.Down;
        this.keys = pt ? this.keys | ht : this.keys & ~ht, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const tt = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== tt && !(0, rt.Me)(tt, 0, this.analogue, this.keys)
      }
    }
    var iA = ht(5979),
      qA = ht(1180),
      oA = ht(914),
      IA = ht(97),
      QA = ht(11653),
      YA = ht(37363),
      BA = ht(1138),
      DA = ht(11523);

    function MA() {
      const tt = Lt.b.get("clientEscMenuOptions"),
        pt = (0, qA.G)(tt);
      return {
        mouse: (0, IA.isMobile)() ? pt : tt.mouseSensitivity,
        touch: pt,
        fovPercent: (0, qA.o)(tt)
      }
    }

    function CA() {
      const tt = (0, QA.c)(),
        pt = MA().mouse;
      return pt > 0 ? tt / pt : 1
    }

    function jA(tt) {
      const pt = () => {
        tt.setSoundPrefs(Lt.b.get("soundVolume"), Lt.b.get("soundOnFromAd"))
      };
      let ht = null;
      const Rt = () => {
        const {
          showFog: pt,
          enableLighting: Rt,
          fogChunkDistance: At,
          chunkFadeIn: bt
        } = Lt.b.get("clientEscMenuOptions"), Ut = {
          showFog: pt,
          lighting: Rt,
          fogChunks: At,
          chunkFade: bt,
          cellLight: (0, iA.h)("cellLight") ? (0, iA.h)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        ht && (0, Tt._d)(ht) === (0, Tt._d)(Ut) && ht.fogChunks === At || (ht = Ut, tt.setEnvPrefs(ht))
      };
      let At = null;
      const Ut = () => {
        const pt = function() {
          const tt = Lt.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: Lt.b.get("areNametagsHidden"),
            crouchToggle: tt.crouchIsToggle,
            bhopDisabled: tt.disableBunnyHopping,
            disableBobbing: tt.disableBobbing,
            hitFreezeOff: !tt.hitFreeze,
            hitFreezeFull: tt.hitFreezeFull,
            ezTowering: tt.ezTowering ? (0, oA.e)() : null,
            ezBridging: tt.ezBridging,
            showChunkBorders: tt.showChunkBorders,
            touchWalk: !(0, DA.f)(),
            edgeGuard: tt.touchEdgeGuard,
            edgeGuardLong: (0, BA.d)(),
            nametagCutDistance: (0, YA.e)()
          }
        }();
        (0, jt.Ce)(At, pt) || (At = pt, tt.setUiPrefs(pt))
      };
      let Gt = null;
      const et = () => {
        const pt = MA();
        (0, jt.Ce)(Gt, pt) || (Gt = pt, tt.setLookPrefs(pt))
      };
      pt(), Rt(), Ut(), et();
      const kt = [(0, bt.o)("appManagerUpdated|soundVolume", pt), (0, bt.o)("appManagerUpdated|soundOnFromAd", pt), (0, bt.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        Rt(), Ut(), et()
      })), (0, bt.o)(DA.e, Ut), (0, bt.o)("appManagerUpdated|enabledDebugFeatures", Rt), (0, bt.o)("appManagerUpdated|areNametagsHidden", Ut), (0, bt.o)("appManagerUpdated|showDistantNametags", Ut), (0, qA.K)(et)];
      return () => {
        for (const tt of kt) tt()
      }
    }
    var lA = ht(45568),
      XA = ht(45576);
    var sA = (0, XA.c)("lend"),
      dA = (0, XA.c)("starting"),
      WA = (0, XA.c)("generation"),
      uA = (0, XA.c)("end");
    class PA {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, uA, {
          value: gA
        }), Object.defineProperty(this, sA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dA, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WA, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, lA.d)(this, sA)[sA] || (0, lA.d)(this, dA)[dA]
      }
      async start(tt) {
        if (this.active) return "busy";
        const pt = (0, lA.d)(this, WA)[WA];
        (0, lA.d)(this, dA)[dA] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, lA.d)(this, dA)[dA] = !1
        }
        if (pt !== (0, lA.d)(this, WA)[WA]) return "refused";
        const ht = this.deps.beginSave();
        if (!ht) return "refused";
        const Lt = Number(BigInt.asUintN(32, tt)),
          Rt = Number(BigInt.asUintN(32, tt >> 32n));
        let At = "refused";
        return this.deps.recorderCall(((tt, pt) => {
          const bt = ht.editState,
            Ut = tt.stage(bt.length);
          0 !== Ut ? (new Uint8Array(pt.buffer, Ut, bt.length).set(bt), tt.iet(ht.headLen, Lt, Rt) && (At = "sealing")) : At = "tooLarge"
        }), !0), "sealing" !== At ? (ht.end(), At) : ((0, lA.d)(this, sA)[sA] = ht, "sealing")
      }
      beforeRecorderStep() {
        const tt = (0, lA.d)(this, sA)[sA];
        if (!tt) return null;
        let pt = -1,
          ht = 0;
        if (!this.deps.recorderCall((tt => {
            pt = tt.oet(), pt > 0 && (ht = tt.Iet())
          }))) return (0, lA.d)(this, uA)[uA](tt, "stopped");
        if (pt < 0) return (0, lA.d)(this, uA)[uA](tt, "read");
        if (0 === pt) return null;
        const Lt = tt.head(ht, pt);
        let Rt = !1;
        if (Lt && this.deps.recorderCall(((tt, ht) => {
            const At = tt.stage(pt);
            0 !== At && (new Uint8Array(ht.buffer, At, pt).set(Lt), Rt = !0)
          }), !0), Rt) return null;
        const At = tt.givenUp();
        this.deps.recorderCall((tt => {
          tt.Qet()
        }));
        const bt = (0, lA.d)(this, uA)[uA](tt, At ? "givenUp" : "stopped");
        return At && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), bt
      }
      stop() {
        (0, lA.d)(this, WA)[WA]++;
        const tt = (0, lA.d)(this, sA)[sA];
        tt && (this.deps.recorderCall((tt => {
          tt.Qet()
        })), (0, lA.d)(this, uA)[uA](tt, "stopped"))
      }
    }

    function gA(tt, pt) {
      return (0, lA.d)(this, sA)[sA] = null, tt.end(), pt
    }

    function FA(tt, pt) {
      const ht = new Uint8Array(4),
        Lt = new DataView(ht.buffer);
      return Lt.setUint8(0, tt ? 1 : 0), Lt.setUint16(2, Math.max(0, Math.min(65535, Math.round(pt))), !0), ht
    }

    function nA(tt, pt) {
      return tt > function(tt) {
        return 16777216 + 314572.8 * Math.max(0, tt)
      }(pt) + 33554432
    }
    let vA = null;

    function ZA(tt) {
      return vA ??= async function(tt) {
        const pt = tt.loadInFlight();
        pt && await pt.catch((() => {}));
        if (tt.trapped()) return "trapped";
        if (tt.busy() || !nA(tt.memoryBytes(), tt.clipSeconds())) return "km";
        tt.unload();
        let ht = !1;
        try {
          ht = await tt.load()
        } catch {
          ht = !1
        }
        if (!ht) return tt.trapped() ? "trapped" : tt.Wr() ? "Wr" : "failed";
        return "recycled"
      }(tt).finally((() => {
        vA = null
      })), vA
    }
    const yA = "Replay recording couldn't load, so try again.",
      NA = "Replay recording stopped working, so reload the page to record replays again.",
      wA = new Set([Tt.Wc.ToggleRecording, Tt.Wc.SaveClip]);
    var xA = (0, XA.c)("bindings"),
      HA = (0, XA.c)("module"),
      VA = (0, XA.c)("memory"),
      cA = (0, XA.c)("trapped"),
      zA = (0, XA.c)("Wr"),
      aA = (0, XA.c)("recycleDue"),
      EA = (0, XA.c)("loading"),
      SA = (0, XA.c)("generation"),
      JA = (0, XA.c)("viewDrawn"),
      tb = (0, XA.c)("clip"),
      pb = (0, XA.c)("session"),
      hb = (0, XA.c)("control"),
      Lb = (0, XA.c)("deferred"),
      Rb = (0, XA.c)("coreU8"),
      Ab = (0, XA.c)("coreU32"),
      bb = (0, XA.c)("moduleU8"),
      Ub = (0, XA.c)("edited"),
      Gb = (0, XA.c)("sendSession"),
      eb = (0, XA.c)("checkNotInEvents"),
      kb = (0, XA.c)("clipping"),
      mb = (0, XA.c)("busy"),
      Tb = (0, XA.c)("use"),
      Ob = (0, XA.c)("ensureLoaded"),
      rb = (0, XA.c)("loadOnce"),
      fb = (0, XA.c)("recycleAfterStep"),
      Kb = (0, XA.c)("settleRecycle"),
      ib = (0, XA.c)("load"),
      qb = (0, XA.c)("attach"),
      ob = (0, XA.c)("resendHeld"),
      Ib = (0, XA.c)("recycle"),
      Qb = (0, XA.c)("send"),
      Yb = (0, XA.c)("unload"),
      Bb = (0, XA.c)("dropModule"),
      Db = (0, XA.c)("coreBytes"),
      Mb = (0, XA.c)("coreWords"),
      Cb = (0, XA.c)("moduleBytes"),
      jb = (0, XA.c)("loadFailed"),
      lb = (0, XA.c)("call"),
      Xb = (0, XA.c)("guard"),
      sb = (0, XA.c)("trapOn");
    class db {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, sb, {
          value: hU
        }), Object.defineProperty(this, Xb, {
          value: pU
        }), Object.defineProperty(this, lb, {
          value: tU
        }), Object.defineProperty(this, jb, {
          value: Jb
        }), Object.defineProperty(this, Cb, {
          value: Sb
        }), Object.defineProperty(this, Mb, {
          value: Eb
        }), Object.defineProperty(this, Db, {
          value: ab
        }), Object.defineProperty(this, Bb, {
          value: zb
        }), Object.defineProperty(this, Yb, {
          value: cb
        }), Object.defineProperty(this, Qb, {
          value: Vb
        }), Object.defineProperty(this, Ib, {
          value: Hb
        }), Object.defineProperty(this, ob, {
          value: xb
        }), Object.defineProperty(this, qb, {
          value: wb
        }), Object.defineProperty(this, ib, {
          value: Nb
        }), Object.defineProperty(this, Kb, {
          value: yb
        }), Object.defineProperty(this, fb, {
          value: Zb
        }), Object.defineProperty(this, rb, {
          value: vb
        }), Object.defineProperty(this, Ob, {
          value: nb
        }), Object.defineProperty(this, Tb, {
          value: Fb
        }), Object.defineProperty(this, mb, {
          value: gb
        }), Object.defineProperty(this, kb, {
          value: Pb
        }), Object.defineProperty(this, eb, {
          value: ub
        }), Object.defineProperty(this, Gb, {
          value: Wb
        }), Object.defineProperty(this, xA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cA, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, zA, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, aA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SA, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, JA, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, tb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Lb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ab, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ub, {
          writable: !0,
          value: void 0
        }), (0, lA.d)(this, Ub)[Ub] = new PA({
          ensureLoaded: () => (0, lA.d)(this, Ob)[Ob](),
          recorderCall: (tt, pt) => {
            pt && (0, lA.d)(this, eb)[eb]("an edited save's stage");
            const ht = (0, lA.d)(this, lb)[lb](((pt, ht) => (tt(pt, ht), !0)));
            return null !== ht && void 0 !== ht && ht
          },
          beginSave: tt.beginSave,
          givenUp: tt.givenUp
        })
      }
      get active() {
        return null !== (0, lA.d)(this, HA)[HA]
      }
      get trapped() {
        return (0, lA.d)(this, cA)[cA]
      }
      get loading() {
        return null !== (0, lA.d)(this, EA)[EA]
      }
      prefetch() {
        (0, lA.d)(this, zA)[zA] || (0, lA.d)(this, cA)[cA] || (0, lA.d)(this, HA)[HA] || (0, lA.d)(this, EA)[EA] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, lA.d)(this, JA)[JA] = !0, (0, lA.d)(this, kb)[kb]() && (0, lA.d)(this, Tb)[Tb]()
      }
      prefs(tt, pt) {
        (0, lA.d)(this, tb)[tb] = {
          on: tt,
          seconds: pt
        }, (0, lA.d)(this, Qb)[Qb](Tt.Sc.Prefs, FA(tt, pt)), tt && (0, lA.d)(this, JA)[JA] && (0, lA.d)(this, Tb)[Tb]()
      }
      control(tt) {
        const pt = function(tt) {
          return new Uint8Array([tt, 0, 0, 0])
        }(tt);
        if (wA.has(tt)) {
          if (!(0, lA.d)(this, cA)[cA]) return (0, lA.d)(this, HA)[HA] ? void(0, lA.d)(this, Qb)[Qb](Tt.Sc.Control, pt) : ((0, lA.d)(this, hb)[hb] = pt, void(0, lA.d)(this, Tb)[Tb]());
          this.deps.failed(NA)
        } else(0, lA.d)(this, zA)[zA] || this.deps.coreCommand(Tt.Sc.Control, pt)
      }
      session(tt) {
        (0, lA.d)(this, pb)[pb] = tt, (0, lA.d)(this, Gb)[Gb](tt)
      }
      filePartDone(tt, pt) {
        (0, lA.d)(this, Qb)[Qb](Tt.Sc.FilePartDone, function(tt, pt) {
          const ht = new Uint8Array(8),
            Lt = new DataView(ht.buffer);
          return Lt.setUint32(0, tt, !0), Lt.setUint32(4, pt, !0), ht
        }(tt, pt))
      }
      fileDone(tt) {
        return (0, lA.d)(this, Qb)[Qb](Tt.Sc.FileDone, function(tt) {
          const pt = new Uint8Array(4);
          return new DataView(pt.buffer).setUint32(0, tt, !0), pt
        }(tt)), (0, lA.d)(this, fb)[fb]()
      }
      saveEdited(tt) {
        return (0, lA.d)(this, eb)[eb]("saveEdited"), (0, lA.d)(this, Ub)[Ub].start(tt)
      }
      afterFrame() {
        if (!(0, lA.d)(this, HA)[HA]) return;
        "read" === (0, lA.d)(this, Ub)[Ub].beforeRecorderStep() && (0, lA.d)(this, fb)[fb]();
        const tt = (0, lA.d)(this, aA)[aA];
        (0, lA.d)(this, aA)[aA] = null;
        const pt = (0, lA.d)(this, HA)[HA],
          ht = (0, lA.d)(this, VA)[VA];
        if (!pt || !ht) return void(null === tt || void 0 === tt || tt.resolve((0, lA.d)(this, cA)[cA] ? "trapped" : "km"));
        const {
          core: Lt
        } = this.deps, Rt = Lt.AGt(2);
        let At, bt, Ut, Gt, et = 0,
          kt = 0;
        if (0 !== Rt) {
          var mt, Tt;
          const tt = (0, lA.d)(this, Mb)[Mb]();
          et = null !== (mt = tt[Rt >>> 2]) && void 0 !== mt ? mt : 0, kt = null !== (Tt = tt[1 + (Rt >>> 2)]) && void 0 !== Tt ? Tt : 0
        }
        try {
          if (kt > 0) {
            const tt = pt.feed(kt);
            0 !== tt && (0, lA.d)(this, Cb)[Cb](ht).set((0, lA.d)(this, Db)[Db]().subarray(et, et + kt), tt)
          }
          At = pt.step(), bt = pt.Det(), Ut = pt.Cet(), Gt = pt.Xet()
        } catch (Ot) {
          if (!(0, lA.d)(this, sb)[sb](Ot)) throw null === tt || void 0 === tt || tt.resolve("km"), Ot;
          return void(null === tt || void 0 === tt || tt.resolve("trapped"))
        }
        if (At > 0) {
          const tt = Lt.LGt(2, At);
          0 !== tt && (0, lA.d)(this, Db)[Db]().set((0, lA.d)(this, Cb)[Cb](ht).subarray(bt, bt + At), tt)
        }
        if (Ut > 0) {
          (0, lA.d)(this, Lb)[Lb] = [];
          try {
            this.deps.events(new Uint8Array(ht.buffer, Gt, Ut), ht)
          } catch (Ot) {
            throw null === tt || void 0 === tt || tt.resolve("km"), Ot
          } finally {
            const tt = (0, lA.d)(this, Lb)[Lb];
            (0, lA.d)(this, Lb)[Lb] = null;
            for (const [pt, ht] of tt)(0, lA.d)(this, Qb)[Qb](pt, ht)
          }
        }
        if (!(0, lA.d)(this, kb)[kb]() && !(0, lA.d)(this, mb)[mb]()) return (0, lA.d)(this, Yb)[Yb](), void(null === tt || void 0 === tt || tt.resolve("km"));
        null === tt || void 0 === tt || tt.resolve((0, lA.d)(this, Ib)[Ib]())
      }
      dispose() {
        (0, lA.d)(this, zA)[zA] = !0, (0, lA.d)(this, Yb)[Yb]()
      }
    }

    function Wb(tt) {
      (0, lA.d)(this, Qb)[Qb](Tt.Sc.Session, function(tt) {
        const pt = new TextEncoder,
          ht = pt.encode(tt.game).subarray(0, 65535),
          Lt = pt.encode(tt.lobby).subarray(0, 65535),
          Rt = new Uint8Array(22 + ht.length + 2 + Lt.length),
          At = new DataView(Rt.buffer);
        At.setFloat64(0, tt.unixMs, !0), At.setBigUint64(8, BigInt.asUintN(64, tt.session), !0), At.setUint8(16, tt.lobbyType);
        let bt = 20;
        for (const Ut of [ht, Lt]) At.setUint16(bt, Ut.length, !0), Rt.set(Ut, bt + 2), bt += 2 + Ut.length;
        return Rt
      }({
        ...tt,
        unixMs: this.deps.unixNow()
      }))
    }

    function ub(tt) {
      false
    }

    function Pb() {
      var tt, pt;
      return null !== (tt = null === (pt = (0, lA.d)(this, tb)[tb]) || void 0 === pt ? void 0 : pt.on) && void 0 !== tt && tt
    }

    function gb() {
      const tt = (0, lA.d)(this, HA)[HA];
      let pt = !0;
      if (tt) try {
        pt = tt.busy()
      } catch (ht) {
        if (!(0, lA.d)(this, sb)[sb](ht)) throw ht
      }
      return pt || (0, lA.d)(this, Ub)[Ub].active
    }
    async function Fb() {
      !(0, lA.d)(this, zA)[zA] && this.deps.allowed() ? await (0, lA.d)(this, Ob)[Ob]() : (0, lA.d)(this, hb)[hb] = null
    }

    function nb() {
      return (0, lA.d)(this, cA)[cA] || (0, lA.d)(this, zA)[zA] ? Promise.resolve(!1) : (0, lA.d)(this, HA)[HA] ? Promise.resolve(!0) : ((0, lA.d)(this, EA)[EA] ??= (0, lA.d)(this, rb)[rb](), (0, lA.d)(this, EA)[EA])
    }
    async function vb() {
      let tt = !1;
      try {
        return tt = await (0, lA.d)(this, ib)[ib](), tt
      } finally {
        tt || ((0, lA.d)(this, hb)[hb] = null), (0, lA.d)(this, EA)[EA] = null
      }
    }

    function Zb() {
      if (!(0, lA.d)(this, HA)[HA]) return Promise.resolve((0, lA.d)(this, cA)[cA] ? "trapped" : "km");
      if (!(0, lA.d)(this, aA)[aA]) {
        let tt = () => {};
        const pt = new Promise((pt => {
          tt = pt
        }));
        (0, lA.d)(this, aA)[aA] = {
          promise: pt,
          resolve: tt
        }
      }
      return (0, lA.d)(this, aA)[aA].promise
    }

    function yb(tt) {
      const pt = (0, lA.d)(this, aA)[aA];
      (0, lA.d)(this, aA)[aA] = null, null === pt || void 0 === pt || pt.resolve(tt)
    }
    async function Nb() {
      let tt = (0, lA.d)(this, xA)[xA];
      if (!tt) {
        const pt = (0, lA.d)(this, SA)[SA];
        try {
          tt = await this.deps.load()
        } catch (ht) {
          return pt === (0, lA.d)(this, SA)[SA] && await (0, lA.d)(this, jb)[jb](ht), !1
        }
        if (pt !== (0, lA.d)(this, SA)[SA]) return this.deps.unload(), !1;
        const Lt = tt,
          Rt = (0, lA.d)(this, Xb)[Xb]((() => Lt.TGt()));
        if (void 0 === Rt) return !1;
        const At = this.deps.core.OGt();
        if (Rt !== At) return await (0, lA.d)(this, jb)[jb](new Error(`recorder port version ${Rt}, the core's ${At}`)), !1;
        (0, lA.d)(this, xA)[xA] = tt
      }
      const pt = tt;
      try {
        if (!(0, lA.d)(this, Xb)[Xb]((() => ((0, lA.d)(this, HA)[HA] = new pt.Wet, (0, lA.d)(this, VA)[VA] = pt.Yet(), !0)))) return !1;
        (0, lA.d)(this, ob)[ob]();
        const tt = (0, lA.d)(this, hb)[hb];
        return (0, lA.d)(this, hb)[hb] = null, tt && (0, lA.d)(this, Qb)[Qb](Tt.Sc.Control, tt), (0, lA.d)(this, qb)[qb]()
      } catch (ht) {
        return (0, lA.d)(this, Yb)[Yb](), await (0, lA.d)(this, jb)[jb](ht), !1
      }
    }

    function wb() {
      return this.deps.core.RGt(0), 1 === this.deps.core.RGt(1) || ((0, lA.d)(this, Yb)[Yb](), this.deps.failed(yA), !1)
    }

    function xb() {
      (0, lA.d)(this, tb)[tb] && (0, lA.d)(this, Qb)[Qb](Tt.Sc.Prefs, FA((0, lA.d)(this, tb)[tb].on, (0, lA.d)(this, tb)[tb].seconds)), (0, lA.d)(this, pb)[pb] && (0, lA.d)(this, Gb)[Gb]((0, lA.d)(this, pb)[pb])
    }

    function Hb() {
      return ZA({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var tt, pt;
          return null !== (tt = null === (pt = (0, lA.d)(this, tb)[tb]) || void 0 === pt ? void 0 : pt.seconds) && void 0 !== tt ? tt : 0
        },
        trapped: () => (0, lA.d)(this, cA)[cA],
        busy: () => (0, lA.d)(this, mb)[mb](),
        loadInFlight: () => (0, lA.d)(this, EA)[EA],
        Wr: () => (0, lA.d)(this, zA)[zA],
        unload: () => {
          (0, lA.d)(this, Yb)[Yb]()
        },
        load: () => (0, lA.d)(this, Ob)[Ob]()
      })
    }

    function Vb(tt, pt) {
      (0, lA.d)(this, Lb)[Lb] ? (0, lA.d)(this, Lb)[Lb].push([tt, pt]): (0, lA.d)(this, lb)[lb](((ht, Lt) => {
        const Rt = ht.Bet(pt.length);
        0 !== Rt && (new Uint8Array(Lt.buffer, Rt, pt.length).set(pt), ht.command(tt, pt.length))
      }))
    }

    function cb() {
      (0, lA.d)(this, SA)[SA]++, (0, lA.d)(this, Kb)[Kb]("km"), (0, lA.d)(this, Ub)[Ub].stop(), this.deps.core.RGt(0), (0, lA.d)(this, Bb)[Bb](), (0, lA.d)(this, cA)[cA] || ((0, lA.d)(this, xA)[xA] = null, this.deps.unload())
    }

    function zb() {
      (0, lA.d)(this, lb)[lb]((tt => {
        tt.free()
      })), (0, lA.d)(this, HA)[HA] = null, (0, lA.d)(this, VA)[VA] = null, (0, lA.d)(this, bb)[bb] = null
    }

    function ab() {
      var tt;
      const pt = this.deps.coreBuffer();
      return (null === (tt = (0, lA.d)(this, Rb)[Rb]) || void 0 === tt ? void 0 : tt.buffer) !== pt && ((0, lA.d)(this, Rb)[Rb] = new Uint8Array(pt)), (0, lA.d)(this, Rb)[Rb]
    }

    function Eb() {
      var tt;
      const pt = this.deps.coreBuffer();
      return (null === (tt = (0, lA.d)(this, Ab)[Ab]) || void 0 === tt ? void 0 : tt.buffer) !== pt && ((0, lA.d)(this, Ab)[Ab] = new Uint32Array(pt, 0, pt.byteLength >>> 2)), (0, lA.d)(this, Ab)[Ab]
    }

    function Sb(tt) {
      var pt;
      const ht = tt.buffer;
      return (null === (pt = (0, lA.d)(this, bb)[bb]) || void 0 === pt ? void 0 : pt.buffer) !== ht && ((0, lA.d)(this, bb)[bb] = new Uint8Array(ht)), (0, lA.d)(this, bb)[bb]
    }
    async function Jb(tt) {
      await this.deps.staleOr(tt, (() => {
        this.deps.failed(yA)
      }))
    }

    function tU(tt) {
      const pt = (0, lA.d)(this, HA)[HA],
        ht = (0, lA.d)(this, VA)[VA];
      if (pt && ht) return (0, lA.d)(this, Xb)[Xb]((() => tt(pt, ht)))
    }

    function pU(tt) {
      if (!(0, lA.d)(this, cA)[cA]) try {
        return tt()
      } catch (pt) {
        if (!(0, lA.d)(this, sb)[sb](pt)) throw pt;
        return
      }
    }

    function hU(tt) {
      return tt instanceof WebAssembly.RuntimeError && ((0, lA.d)(this, cA)[cA] = !0, (0, lA.d)(this, HA)[HA] = null, (0, lA.d)(this, VA)[VA] = null, (0, lA.d)(this, bb)[bb] = null, (0, lA.d)(this, xA)[xA] = null, (0, lA.d)(this, hb)[hb] = null, (0, lA.d)(this, Kb)[Kb]("trapped"), this.deps.core.RGt(0), (0, lA.d)(this, Ub)[Ub].stop(), this.deps.crash(this.deps.markTrapped(tt)), this.deps.failed(NA), !0)
    }
    var LU = ht(42943);
    const RU = new Map([
      ["skyblock", () => ht.e(66).then((() => ht(42935)))]
    ]);

    function AU(tt) {
      const pt = RU.get(tt);
      return pt ? pt().then((() => {
        const pt = (0, LU.b)(tt);
        if (!pt) throw new Error(`${tt}'s replay hook module registered no hook`);
        return pt
      })) : null
    }
    class bU {
      constructor(tt) {
        this.deps = tt, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(tt) {
        if (this.pending.clear(), tt === this.game && null !== this.hook) return void(this.all = !0);
        const pt = ++this.generation;
        this.game = tt, this.hook = null, this.all = !1;
        const ht = this.deps.loadHook(tt);
        null === ht || void 0 === ht || ht.then((tt => {
          pt === this.generation && (this.hook = tt, this.all = !0)
        }), (tt => {
          pt === this.generation && this.deps.onError(tt)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(tt) {
        null === this.hook || this.all || this.pending.set(tt, !0)
      }
      entityInfoChanged(tt) {
        null === this.hook || this.all || this.pending.has(tt) || this.pending.set(tt, !1)
      }
      flush(tt) {
        const {
          hook: pt
        } = this;
        if (null === pt || !tt || !this.all && 0 === this.pending.size) return;
        const ht = this.deps.cmd();
        if (null === ht) return;
        const {
          api: Lt
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: tt,
            count: pt
          } = bL(Lt, this.ids);
          this.ids = tt;
          for (let ht = 0; ht < pt; ht++) this.pending.set(tt[ht], !0)
        }
        const Rt = this.ids = UL(this.ids, this.pending.size);
        let At = 0;
        for (const et of this.pending.keys()) Rt[At++] = et;
        const bt = [],
          Ut = GL(Lt, Rt, At, ((tt, pt) => {
            null !== pt && bt.push({
              serverId: tt,
              info: pt,
              spawned: !0 === this.pending.get(tt)
            })
          }));
        if (Ut) {
          this.pending.clear();
          for (const {
              serverId: tt,
              info: Lt,
              spawned: Rt
            }
            of bt) try {
            pt(Lt, {
              setFacingTolerance: pt => {
                null === pt && Rt || lh(ht, tt, pt) || this.pending.set(tt, Rt)
              }
            })
          } catch (Gt) {
            this.deps.onError(Gt)
          }
        }
      }
    }
    var UU = (0, XA.c)("bindings"),
      GU = (0, XA.c)("module"),
      eU = (0, XA.c)("memory"),
      kU = (0, XA.c)("trapped"),
      mU = (0, XA.c)("generation"),
      TU = (0, XA.c)("loading"),
      OU = (0, XA.c)("lend"),
      rU = (0, XA.c)("givenUp"),
      fU = (0, XA.c)("afterSave"),
      KU = (0, XA.c)("opens"),
      iU = (0, XA.c)("saveAskedAt"),
      qU = (0, XA.c)("unload"),
      oU = (0, XA.c)("dropModule"),
      IU = (0, XA.c)("loadFailed"),
      QU = (0, XA.c)("saveReadsBody"),
      YU = (0, XA.c)("command"),
      BU = (0, XA.c)("call"),
      DU = (0, XA.c)("guard"),
      MU = (0, XA.c)("trapOn");
    class CU {
      constructor(tt) {
        this.deps = tt, Object.defineProperty(this, MU, {
          value: PU
        }), Object.defineProperty(this, DU, {
          value: uU
        }), Object.defineProperty(this, BU, {
          value: WU
        }), Object.defineProperty(this, YU, {
          value: dU
        }), Object.defineProperty(this, QU, {
          get: sU,
          set: void 0
        }), Object.defineProperty(this, IU, {
          value: XU
        }), Object.defineProperty(this, oU, {
          value: lU
        }), Object.defineProperty(this, qU, {
          value: jU
        }), Object.defineProperty(this, UU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kU, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, mU, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, TU, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, OU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KU, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, iU, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, lA.d)(this, GU)[GU] && null === (0, lA.d)(this, fU)[fU]
      }
      async open(tt, pt) {
        if ((0, lA.d)(this, kU)[kU]) return Tt.ad.ModuleTrap;
        let ht = (0, lA.d)(this, UU)[UU];
        if (!ht) {
          const tt = (0, lA.d)(this, mU)[mU];
          (0, lA.d)(this, TU)[TU]++;
          try {
            ht = await this.deps.load()
          } catch (Rt) {
            return (0, lA.d)(this, TU)[TU]--, tt !== (0, lA.d)(this, mU)[mU] ? "stopped" : (0, lA.d)(this, IU)[IU](Rt, pt)
          }
          if ((0, lA.d)(this, TU)[TU]--, tt !== (0, lA.d)(this, mU)[mU]) return (0, lA.d)(this, UU)[UU] || 0 !== (0, lA.d)(this, TU)[TU] || (0, lA.d)(this, kU)[kU] || this.deps.unload(), "stopped";
          if ((0, lA.d)(this, kU)[kU]) return Tt.ad.ModuleTrap;
          const Lt = ht.TGt(),
            At = this.deps.core.OGt();
          if (Lt !== At) return (0, lA.d)(this, IU)[IU](new Error(`replay port version ${Lt}, the core's ${At}`), pt);
          (0, lA.d)(this, UU)[UU] = ht
        }
        if (!(0, lA.d)(this, GU)[GU]) {
          const tt = ht;
          if (!(0, lA.d)(this, DU)[DU]((() => {
              (0, lA.d)(this, GU)[GU] = new tt.uet, (0, lA.d)(this, eU)[eU] = tt.Fet()
            }))) return Tt.ad.ModuleTrap
        }
        let Lt = !1;
        return (0, lA.d)(this, BU)[BU](((pt, ht) => {
          null !== (0, lA.d)(this, fU)[fU] && pt.step(0, 0);
          const Rt = pt.stage(tt.length);
          0 !== Rt && (new Uint8Array(ht.buffer, Rt, tt.length).set(tt), pt.open(), (0, lA.d)(this, rU)[rU] = (0, lA.d)(this, OU)[OU], (0, lA.d)(this, fU)[fU] = null, (0, lA.d)(this, KU)[KU]++, Lt = !0)
        })) ? Lt ? "opening" : Tt.ad.TooLarge : Tt.ad.ModuleTrap
      }
      beforeFrame(tt) {
        const pt = (0, lA.d)(this, GU)[GU],
          ht = (0, lA.d)(this, eU)[eU];
        if (!pt || !ht || null !== (0, lA.d)(this, fU)[fU]) return;
        const {
          core: Lt
        } = this.deps, Rt = Lt.kGt(tt);
        if (Rt < 0) return;
        const At = Math.floor(Rt);
        let bt, Ut;
        try {
          bt = pt.step(At, Rt - At), Ut = pt.Det()
        } catch (et) {
          return void(0, lA.d)(this, MU)[MU](et)
        }
        const Gt = Lt.LGt(1, bt);
        if (0 === Gt) {
          const tt = (0, lA.d)(this, BU)[BU]((tt => {
            tt.close()
          }));
          if (!tt) return;
          return (0, lA.d)(this, QU)[QU] ? (0, lA.d)(this, fU)[fU] = "drop" : (0, lA.d)(this, oU)[oU](), void Lt.eGt(Tt.ad.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), Gt, bt).set(new Uint8Array(ht.buffer, Ut, bt))
      }
      play() {
        (0, lA.d)(this, YU)[YU]((tt => {
          tt.play()
        }))
      }
      pause() {
        (0, lA.d)(this, YU)[YU]((tt => {
          tt.pause()
        }))
      }
      seek(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, lA.d)(this, YU)[YU]((ht => {
          ht.seek(tt, pt)
        }))
      }
      setMark(tt, pt) {
        return (0, lA.d)(this, YU)[YU]((ht => {
          ht.Zet(tt, pt)
        }))
      }
      addKeyframe(tt, pt) {
        return (0, lA.d)(this, YU)[YU]((ht => {
          ht.xet(tt[0], tt[1], tt[2], pt[0], pt[1], pt[2])
        }))
      }
      setKeyframe(tt, pt) {
        return (0, lA.d)(this, YU)[YU]((ht => {
          ht.Het(tt, pt)
        }))
      }
      moveKeyframe(tt, pt) {
        return (0, lA.d)(this, YU)[YU]((ht => {
          ht.Vet(tt, pt)
        }))
      }
      deleteKeyframes(tt, pt) {
        return (0, lA.d)(this, YU)[YU]((ht => {
          ht.cet(tt, pt)
        }))
      }
      crop(tt, pt) {
        return null === (0, lA.d)(this, OU)[OU] && (0, lA.d)(this, YU)[YU]((ht => {
          ht.crop(tt, pt)
        }))
      }
      beginSave() {
        const tt = (0, lA.d)(this, iU)[iU];
        if ((0, lA.d)(this, iU)[iU] = null, null !== tt && tt !== (0, lA.d)(this, KU)[KU]) return null;
        let pt = 0,
          ht = null;
        if ((0, lA.d)(this, BU)[BU](((tt, Lt) => {
            pt = tt.save(), 0 !== pt && (ht = new Uint8Array(Lt.buffer, tt.zet(), tt.aet()).slice())
          })), 0 === pt || !ht) return null;
        const Lt = {
          headLen: pt,
          editState: ht,
          givenUp: () => (0, lA.d)(this, rU)[rU] === Lt,
          head: (tt, pt) => {
            if ((0, lA.d)(this, OU)[OU] !== Lt || !(0, lA.d)(this, QU)[QU]) return null;
            let ht = null;
            return (0, lA.d)(this, BU)[BU](((Lt, Rt) => {
              const At = Lt.Eet();
              0 !== At && tt >= 0 && pt >= 0 && tt + pt <= At && (ht = new Uint8Array(Rt.buffer, Lt.tkt() + tt, pt))
            })), ht
          },
          end: () => {
            if ((0, lA.d)(this, OU)[OU] !== Lt) return;
            (0, lA.d)(this, OU)[OU] = null, (0, lA.d)(this, rU)[rU] = null, (0, lA.d)(this, BU)[BU]((tt => {
              tt.pkt()
            }));
            const tt = (0, lA.d)(this, fU)[fU];
            (0, lA.d)(this, fU)[fU] = null, "unload" === tt ? (0, lA.d)(this, qU)[qU]() : "drop" === tt && (0, lA.d)(this, oU)[oU]()
          }
        };
        return (0, lA.d)(this, OU)[OU] = Lt, Lt
      }
      askSave() {
        (0, lA.d)(this, iU)[iU] = (0, lA.d)(this, KU)[KU]
      }
      setSpeed(tt) {
        (0, lA.d)(this, YU)[YU]((pt => {
          pt.hkt(tt)
        }))
      }
      setCameraMode(tt) {
        (0, lA.d)(this, YU)[YU]((pt => {
          pt.Lkt(tt)
        }))
      }
      close() {
        (0, lA.d)(this, YU)[YU]((tt => {
          tt.close()
        }))
      }
      stop() {
        (0, lA.d)(this, mU)[mU]++, (0, lA.d)(this, QU)[QU] && ((0, lA.d)(this, BU)[BU]((tt => {
          tt.close()
        })), (0, lA.d)(this, GU)[GU]) ? (0, lA.d)(this, fU)[fU] = "unload" : (0, lA.d)(this, qU)[qU]()
      }
    }

    function jU() {
      (0, lA.d)(this, oU)[oU](), (0, lA.d)(this, kU)[kU] || ((0, lA.d)(this, UU)[UU] = null, this.deps.unload())
    }

    function lU() {
      (0, lA.d)(this, BU)[BU]((tt => {
        tt.free()
      })), (0, lA.d)(this, GU)[GU] = null, (0, lA.d)(this, eU)[eU] = null
    }
    async function XU(tt, pt) {
      return await this.deps.staleOr(tt, (() => {}), {
        beforeReload: pt
      }) ? "reloading" : Tt.ad.ModuleLoad
    }

    function sU() {
      return null !== (0, lA.d)(this, OU)[OU] && (0, lA.d)(this, rU)[rU] !== (0, lA.d)(this, OU)[OU]
    }

    function dU(tt) {
      return null === (0, lA.d)(this, fU)[fU] && (0, lA.d)(this, BU)[BU](tt)
    }

    function WU(tt) {
      const pt = (0, lA.d)(this, GU)[GU],
        ht = (0, lA.d)(this, eU)[eU];
      return !(!pt || !ht) && (0, lA.d)(this, DU)[DU]((() => {
        tt(pt, ht)
      }))
    }

    function uU(tt) {
      if ((0, lA.d)(this, kU)[kU]) return !1;
      try {
        return tt(), !0
      } catch (pt) {
        return (0, lA.d)(this, MU)[MU](pt), !1
      }
    }

    function PU(tt) {
      if (!(tt instanceof WebAssembly.RuntimeError)) throw tt;
      (0, lA.d)(this, kU)[kU] = !0, (0, lA.d)(this, GU)[GU] = null, (0, lA.d)(this, eU)[eU] = null, (0, lA.d)(this, UU)[UU] = null, this.deps.crash(this.deps.markTrapped(tt)), this.deps.core.eGt(Tt.ad.ModuleTrap)
    }
    var gU = ht(8835),
      FU = ht(45686);
    const nU = "[bloxd-wasm-client]";
    const vU = String(LA);

    function ZU(tt) {
      return null === tt || tt === vU ? void 0 : tt
    }

    function yU(tt) {
      var pt, ht, Lt, Rt, At, Ut, Gt;
      switch (tt.what) {
        case Tt.md.FlyingText: {
          let pt;
          try {
            pt = JSON.parse(tt.contentJson)
          } catch (et) {
            return void console.warn(`${nU} a replay's flying text isn't JSON`, et)
          }
          bt.m.bm("forceFlyingMiddleMessage", {
            content: pt,
            XA: tt.XA,
            angle: tt.angle,
            sA: tt.sA
          });
          break
        }
        case Tt.md.PlayerKilled:
          (0, FU.f)({
            kind: "killed",
            body: {
              deadEId: null !== (pt = ZU(tt.dead)) && void 0 !== pt ? pt : "",
              killerEId: ZU(tt.killer),
              withItem: null !== (ht = tt.withItem) && void 0 !== ht ? ht : "",
              killstreak: tt.killstreak
            }
          });
          break;
        case Tt.md.Killfeed:
          (0, FU.f)({
            kind: "custom",
            body: {
              killer: {
                eId: ZU(tt.killerId),
                name: null !== (Lt = tt.killerName) && void 0 !== Lt ? Lt : void 0,
                colour: null !== (Rt = tt.killerColour) && void 0 !== Rt ? Rt : void 0
              },
              victim: {
                eId: ZU(tt.victimId),
                name: null !== (At = tt.victimName) && void 0 !== At ? At : void 0,
                colour: null !== (Ut = tt.victimColour) && void 0 !== Ut ? Ut : void 0
              },
              withItem: null !== (Gt = tt.withItem) && void 0 !== Gt ? Gt : ""
            }
          })
      }
    }
    const NU = "[bloxd-wasm-client]";

    function wU(tt) {
      if (void 0 === tt || null === tt || "" === tt) return null;
      const pt = Number(tt);
      return Number.isInteger(pt) && pt > LA && pt <= 2147483647 ? pt : null
    }

    function xU(tt) {
      return {
        id: wU(tt.eId),
        name: "string" === typeof tt.name ? tt.name : null,
        colour: "string" === typeof tt.colour ? tt.colour : null
      }
    }

    function HU(tt) {
      const pt = (0, OA.m)(rL.wc.PlayerKilled, (pt => {
          var ht, Lt;
          const Rt = (0, TA.j)(pt);
          if (!(0, TA.e)(Rt)) return;
          const {
            deadEId: At,
            killerEId: bt,
            withItem: Ut,
            killstreak: Gt
          } = Rt;
          tt.recordPlayerKilled(null !== (ht = wU(At)) && void 0 !== ht ? ht : LA, null !== (Lt = wU(bt)) && void 0 !== Lt ? Lt : LA, "number" === typeof Gt ? Gt : 0, "string" === typeof Ut ? Ut : "")
        })),
        ht = (0, OA.m)(rL.wc.CustomKillfeed, (pt => {
          const ht = (0, TA.j)(pt);
          if (!(0, TA.e)(ht) || !(0, TA.e)(ht.killer) || !(0, TA.e)(ht.victim)) return;
          const {
            killer: Lt,
            victim: Rt,
            withItem: At
          } = ht;
          tt.recordKillfeed(xU(Lt), xU(Rt), "string" === typeof At ? At : null)
        }));
      return () => {
        pt(), ht()
      }
    }

    function VU(tt) {
      let pt = null;
      const ht = () => {
        const {
          enableClipping: ht,
          clipDurationSeconds: Rt
        } = Lt.b.get("clientEscMenuOptions"), At = `${ht}:${Rt}`;
        At !== pt && (pt = At, tt.recorder.setPrefs(ht, Rt))
      };
      return ht(), (0, bt.o)("appManagerUpdated|clientEscMenuOptions", ht)
    }
    const cU = "replayModule",
      zU = "recorderModule",
      aU = 64 << 20;

    function EU(tt, pt, ht) {
      return function() {
        return tt.isStopped ? ht : pt(...arguments)
      }
    }
    const SU = {
      open: () => Promise.reject(new Error(cR.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function JU() {
      return ht.e(86).then((() => ht(68431)))
    }

    function tG(tt) {
      (0, cR.d)({
        text: tt,
        type: "Error"
      })
    }
    class pG {
      constructor(tt) {
        this.deps = tt, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: pt,
          api: Lt,
          core: Rt
        } = tt, At = () => tt.memory().buffer, bt = () => pt.isStopped ? null : pt.rings.cmd, Ut = EU(pt, ((tt, pt) => Rt.LGt(tt, pt)), 0), Gt = () => Rt.OGt();
        let et = null;
        this.replay = new CU({
          core: {
            kGt: EU(pt, (tt => Rt.kGt(tt)), -1),
            LGt: Ut,
            OGt: Gt,
            eGt: EU(pt, (tt => {
              Rt.eGt(tt)
            }), void 0)
          },
          coreBuffer: At,
          load: async () => (et = await ht.e(87).then((() => ht(68447))), et.loadReplayModule()),
          unload: () => {
            var tt;
            null === (tt = et) || void 0 === tt || tt.unloadReplayModule()
          },
          markTrapped: tt => et ? et.markReplayTrapped(tt) : new Error(String(tt)),
          staleOr: (pt, ht, Lt) => tt.staleOr(cU, pt, ht, Lt),
          crash: pt => {
            tt.reportFault(cU, pt)
          }
        });
        let kt = null;
        this.recorder = new db({
          core: {
            RGt: EU(pt, (tt => Rt.RGt(tt)), 0),
            AGt: EU(pt, (tt => Rt.AGt(tt)), 0),
            LGt: Ut,
            OGt: Gt
          },
          coreCommand: (tt, pt) => {
            var ht, Lt;
            return null !== (ht = null === (Lt = bt()) || void 0 === Lt ? void 0 : Lt.writeCmd(tt, 0, pt)) && void 0 !== ht && ht
          },
          coreBuffer: At,
          load: async () => (kt = await JU(), kt.loadRecorderModule()),
          prefetch: () => {
            JU().then((tt => tt.prefetchRecorderModule())).catch((tt => {
              console.warn(`${NU} the recorder module didn't prefetch, so a save loads it:`, tt)
            }))
          },
          unload: () => {
            var tt;
            null === (tt = kt) || void 0 === tt || tt.unloadRecorderModule()
          },
          markTrapped: tt => kt ? kt.markRecorderTrapped(tt) : new Error(String(tt)),
          memoryBytes: () => {
            var tt, pt;
            return null !== (tt = null === (pt = kt) || void 0 === pt ? void 0 : pt.recorderMemoryBytes()) && void 0 !== tt ? tt : 0
          },
          staleOr: (pt, ht) => tt.staleOr(zU, pt, ht),
          crash: pt => {
            tt.reportFault(zU, pt)
          },
          allowed: () => !0 === tt.options.get("canRecordReplays"),
          failed: tt => {
            this.runtime.recorder.stopped(), tG(tt)
          },
          events: (tt, pt) => {
            this.runtime.recorderEvents(tt, pt)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: tG,
          unixNow: () => Date.now()
        });
        const mt = new hA({
          core: {
            jGt: EU(pt, (tt => Rt.jGt(tt)), 0),
            UGt: EU(pt, (() => {
              Rt.UGt()
            }), void 0),
            ii: EU(pt, (() => Rt.ii()), 0),
            mGt: EU(pt, (() => Rt.mGt()), 0)
          },
          buffer: At,
          apiView: () => Lt.apiView,
          cmd: bt,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new bU({
          api: Lt,
          cmd: bt,
          loadHook: AU,
          onError: tt => {
            console.warn(`${NU} the recorded game's replay hooks:`, tt)
          }
        });
        const Tt = new mA({
          client: mt,
          buffer: At,
          setHoldDraws: tt => {
            pt.setHoldDraws(tt)
          },
          notify: cR.d,
          onRecorderState: () => {
            var tt;
            null === (tt = (0, aR.h)()) || void 0 === tt || tt.recorderChanged()
          },
          onViewerChange: () => {
            var tt;
            null === (tt = (0, aR.h)()) || void 0 === tt || tt.viewerChanged()
          },
          onReplayOption: pt => {
            ! function(tt, pt) {
              var ht, Lt;
              const Rt = rL.Ab[pt.key];
              if (void 0 === Rt) return;
              let At = null !== (ht = pt.value) && void 0 !== ht ? ht : JSON.parse(JSON.stringify(null !== (Lt = gU.e[Rt]) && void 0 !== Lt ? Lt : null));
              if (null !== pt.value && pt.key < rL.dc.Environment && "string" === typeof At) try {
                At = JSON.parse(At)
              } catch (bt) {
                return void console.warn(`${nU} a replay's ${Rt} isn't JSON`, bt)
              }
              tt.applyNewClientOptions({
                [Rt]: At
              })
            }(tt.options, pt)
          },
          onReplayUiEvent: yU,
          onReplayOpened: pt => {
            this.entityHooks.opened((0, jt.gc)(pt)), tt.replayShaderPack(pt)
          },
          meshPending: () => {
            var tt, ht;
            return null !== (tt = null === (ht = pt.lastHeader) || void 0 === ht ? void 0 : ht.renderPending) && void 0 !== tt ? tt : 0
          },
          viewerOpen: zR.b,
          download: tt => {
            (0, HR.i)(tt)
          },
          canDownload: HR.f
        });
        this.runtime = Tt, Lt.replay = Tt.sink, (0, aR.s)(Tt);
        const Ot = new KA({
          live: () => {
            var tt;
            return !pt.isStopped && !0 === (null === (tt = Tt.currentViewer) || void 0 === tt ? void 0 : tt.inPlayback)
          },
          cmd: bt,
          dragScale: CA
        });
        this.freecam = Ot, (0, aR.q)(Ot), this.recordedOptions = function(tt, pt) {
          const ht = rL.Ab,
            Lt = ht.map(((ht, Lt) => pt.subscribe(ht, (pt => {
              tt.setOption(Lt, pt)
            }))));
          return {
            sendAll() {
              tt.setAllOptions(ht.map((tt => pt.get(tt))))
            },
            stop() {
              for (const tt of Lt) tt()
            }
          }
        }(Tt.recorder, tt.options), this.stops = [(0, DL.o)((tt => {
          Ot.flush();
          try {
            this.replay.beforeFrame(tt)
          } catch (pt) {
            this.deps.reportFault("replayFrame", pt)
          }
        })), (0, DL.B)(((tt, pt) => {
          try {
            this.recorder.afterFrame(), pt && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (ht) {
            this.deps.reportFault("recorderFrame", ht)
          }
          try {
            Tt.afterFrame(tt)
          } catch (ht) {
            this.deps.reportFault("replayRuntime", ht)
          }
        })), VU(Tt), () => {
          this.recordedOptions.stop()
        }, HU(Tt.recorder), (0, rA.f)((tt => {
          let {
            action: pt,
            down: ht
          } = tt;
          var Lt;
          ht && (null === (Lt = (0, aR.h)()) || void 0 === Lt || Lt.keyDown(pt))
        }))];
        const rt = () => {
          const tt = Tt.currentViewer;
          return !0 === (null === tt || void 0 === tt ? void 0 : tt.isOpen) ? tt : null
        };
        (0, VR.d)({
          open: (tt, pt) => this.open(tt, pt),
          replayKey: () => {
            var tt, pt;
            return null !== (tt = null === (pt = rt()) || void 0 === pt ? void 0 : pt.id) && void 0 !== tt ? tt : null
          },
          maxBytes: aU,
          saveRefusal: () => {
            var tt, pt;
            return null !== (tt = null === (pt = rt()) || void 0 === pt ? void 0 : pt.saveRefusal) && void 0 !== tt ? tt : null
          },
          encode: () => {
            var tt, pt;
            return null !== (tt = null === (pt = rt()) || void 0 === pt ? void 0 : pt.save()) && void 0 !== tt ? tt : Promise.resolve(null)
          },
          fileHandle: () => {
            var tt, pt;
            return null !== (tt = null === (pt = Tt.currentViewer) || void 0 === pt ? void 0 : pt.fileHandle) && void 0 !== tt ? tt : null
          },
          markSaved: (tt, pt) => {
            var ht;
            null === (ht = Tt.currentViewer) || void 0 === ht || ht.markSaved(tt, pt)
          }
        })
      }
      netEvent(tt) {
        if ("connection" === tt.type)
          if (tt.phase === Tt.D.Activated) {
            this.activeConn = tt.conn;
            const pt = this.deps.sessionInfo(tt.conn);
            null !== pt && (this.runtime.activated({
              lobbyType: (0, lt.w)(pt.lobbyName),
              gameNameWithVariation: pt.gameNameWithVariation,
              lobbyName: pt.lobbyName
            }), this.recordedOptions.sendAll())
          } else tt.phase !== Tt.D.Left && tt.phase !== Tt.D.Closed || tt.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const tt of this.stops) tt();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, aR.m)() === this.runtime && (0, aR.s)(null), (0, aR.k)() === this.freecam && (0, aR.q)(null), (0, VR.d)(SU), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(tt, pt) {
        const {
          running: ht
        } = this.deps;
        if (ht.isStopped) throw new Error(cR.b.coreStopped.text);
        if (tt.byteLength > aU) throw new Error(cR.b.cantOpen.text);
        let Lt;
        try {
          Lt = await async function(tt) {
            const pt = await tt.loadViewer();
            return pt.inPlayback || (0, DL.K)().leaveGame(null), pt
          }(this.runtime)
        } catch (Rt) {
          throw console.warn(`${NU} the replay viewer didn't load`, Rt), new Error(cR.b.viewerLoadFailed.text)
        }
        if (ht.isStopped) throw new Error(cR.b.coreStopped.text);
        await Lt.open(tt, pt)
      }
    }
    var hG = ht(39801),
      LG = ht(39902),
      RG = ht(45626),
      AG = ht(45653),
      bG = ht(3050);
    const UG = [1e3, 3e3, 9e3];
    class GG {
      constructor(tt) {
        this.host = tt, this.sets = new Map, this.table = [], this.generation = 0, this.Wr = !1
      }
      onEvent(tt) {
        const pt = function(tt) {
          if (tt.byteLength !== Tt.rd) return null;
          const pt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
          return {
            want: pt.getUint16(0, !0),
            release: pt.getUint16(2, !0)
          }
        }(tt);
        pt && !this.Wr && (pt.release !== Tt.ud && this.release(pt.release), pt.want !== Tt.ud && this.want(pt.want))
      }
      reset(tt) {
        if (!this.Wr) {
          for (const [tt, pt] of this.sets) "ready" === pt.state && this.releaseAll(pt.distinct), this.sets.delete(tt);
          this.table = tt, this.generation++
        }
      }
      dispose() {
        if (this.Wr) return;
        this.Wr = !0, this.generation++, this.table = [];
        const tt = [...this.sets.values()];
        this.sets.clear();
        let pt = null;
        for (const Lt of tt)
          for (const tt of "ready" === Lt.state ? Lt.distinct : []) try {
            this.host.rUt(tt)
          } catch (ht) {
            pt ??= {
              error: ht
            }
          }
        if (pt) throw pt.error
      }
      isReady(tt) {
        var pt;
        return "ready" === (null === (pt = this.sets.get(tt)) || void 0 === pt ? void 0 : pt.state)
      }
      want(tt) {
        const pt = this.sets.get(tt);
        if ("loading" === (null === pt || void 0 === pt ? void 0 : pt.state)) return pt.wanted = !0, void this.capAnswer(tt, pt);
        if ("ready" === (null === pt || void 0 === pt ? void 0 : pt.state)) return void this.host.sendReady(kG(tt, pt.images, pt.size));
        const ht = this.table[tt];
        if (!ht || 1 !== ht.urls.length && ht.urls.length !== rL.qc.CubeFaces) return this.host.sendReady(mG(tt)), void this.host.onLoadFailed(tt, "", new Error(`no image set ${tt}`));
        const Lt = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(tt, Lt), this.load(tt, ht, Lt, this.generation, 0), this.capAnswer(tt, Lt)
      }
      capAnswer(tt, pt) {
        this.host.wait(4e3, (() => {
          this.sets.get(tt) === pt && pt.wanted && this.host.sendReady(mG(tt))
        }))
      }
      load(tt, pt, ht, Lt, Rt) {
        const At = [...new Set(pt.urls)];
        Promise.allSettled(At.map((tt => this.host.loadImage(tt, pt.orientation)))).then((bt => {
          const Ut = bt.flatMap((tt => "fulfilled" === tt.status ? [tt.value] : [])),
            Gt = Lt === this.generation && this.sets.get(tt) === ht,
            et = bt.findIndex((tt => "rejected" === tt.status));
          if (!Gt || !ht.wanted) return this.Wr ? void this.releaseAfterDispose(Ut.map(eG)) : (this.releaseAll(Ut.map(eG)), void(Gt && this.sets.delete(tt)));
          et < 0 ? this.loaded(tt, pt, At, Ut) : (this.releaseAll(Ut.map(eG)), this.host.sendReady(mG(tt)), Rt < UG.length ? this.host.wait(UG[Rt], (() => {
            Lt === this.generation && this.sets.get(tt) === ht && (ht.wanted ? this.load(tt, pt, ht, Lt, Rt + 1) : this.sets.delete(tt))
          })) : (this.sets.delete(tt), this.host.onLoadFailed(tt, At[et], bt[et].reason)))
        }))
      }
      loaded(tt, pt, ht, Lt) {
        const [Rt] = Lt, At = [Rt.width, Rt.height], bt = Lt.every((tt => tt.width === At[0] && tt.height === At[1])), Ut = pt.urls.length === rL.qc.CubeFaces;
        if (!bt || At[0] <= 0 || At[1] <= 0 || At[0] > 65535 || At[1] > 65535 || Ut && At[0] !== At[1]) {
          this.releaseAll(Lt.map(eG)), this.sets.delete(tt), this.host.sendReady(mG(tt));
          const ht = Lt.map((tt => `${tt.width}x${tt.height}`));
          return void this.host.onLoadFailed(tt, pt.urls[0], new Error(`set ${tt}'s images can't make its texture: ${ht.join(", ")}`))
        }
        const Gt = pt.urls.map((tt => Lt[ht.indexOf(tt)].id)),
          et = Lt.map(eG);
        this.sets.set(tt, {
          state: "ready",
          images: Gt,
          distinct: et,
          size: At
        }), this.host.sendReady(kG(tt, Gt, At))
      }
      release(tt) {
        const pt = this.sets.get(tt);
        "loading" === (null === pt || void 0 === pt ? void 0 : pt.state) ? pt.wanted = !1: "ready" === (null === pt || void 0 === pt ? void 0 : pt.state) && (this.releaseAll(pt.distinct), this.sets.delete(tt))
      }
      releaseAll(tt) {
        for (const pt of tt) this.host.rUt(pt)
      }
      releaseAfterDispose(tt) {
        for (const pt of tt) try {
          this.host.rUt(pt)
        } catch {}
      }
    }

    function eG(tt) {
      return tt.id
    }

    function kG(tt, pt, ht) {
      const Lt = new Uint8Array(rL.qc.SkyImagesReadyBytes),
        Rt = new DataView(Lt.buffer);
      return Rt.setUint16(0, tt, !0), Rt.setUint16(2, pt.length, !0), Rt.setUint16(4, ht[0], !0), Rt.setUint16(6, ht[1], !0), pt.slice(0, rL.qc.CubeFaces).forEach(((tt, pt) => {
        Rt.setUint32(8 + 4 * pt, tt, !0)
      })), Lt
    }

    function mG(tt) {
      const pt = new Uint8Array(rL.qc.SkyImagesReadyBytes),
        ht = new DataView(pt.buffer);
      return ht.setUint16(0, tt, !0), ht.setUint16(2, rL.qc.Failed, !0), pt
    }
    let TG = Promise.resolve();
    async function OG(tt, pt) {
      let ht;
      try {
        ht = await (0, bG.J)(tt)
      } catch (At) {
        throw new RG.e("fetch", tt, {
          cause: At
        })
      }
      const Lt = TG.then((() => async function(tt, pt) {
        const ht = new Blob([tt.slice()]);
        let Lt = await createImageBitmap(ht, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: pt
        });
        const Rt = 1024 / Math.max(Lt.width, Lt.height);
        if (Rt < 1) {
          const tt = Lt;
          try {
            Lt = await createImageBitmap(tt, {
              resizeWidth: Math.max(1, Math.round(tt.width * Rt)),
              resizeHeight: Math.max(1, Math.round(tt.height * Rt)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            tt.close()
          }
        }
        return Lt
      }(ht, pt)));
      let Rt;
      TG = Lt.catch((() => {}));
      try {
        Rt = await Lt
      } catch (At) {
        throw new RG.e("decode", tt, {
          cause: At
        })
      }
      return {
        id: (0, RG.u)(Rt),
        width: Rt.width,
        height: Rt.height
      }
    }
    var rG = ht(2707),
      fG = ht(37101),
      KG = ht(43593);
    const iG = rG.g.length,
      qG = new Set([...rG.g, "earth"]);

    function oG(tt) {
      const pt = [],
        ht = [],
        Lt = (tt, Lt) => {
          if ("custom" === Lt.type) {
            ht.push({
              id: tt,
              kind: rL.qc.KindCustom,
              set: pt.length,
              earth: null
            });
            const Rt = [Lt.px, Lt.py, Lt.pz, Lt.nx, Lt.ny, Lt.nz];
            pt.push({
              urls: (0, KG.e)(Rt),
              orientation: "none"
            })
          } else ht.push({
            id: tt,
            kind: rL.qc.KindEarth,
            set: 0,
            earth: Lt
          })
        };
      rG.g.forEach(((pt, ht) => {
        var Rt;
        Lt(ht, null !== (Rt = IG(tt[pt])) && void 0 !== Rt ? Rt : fG.n[pt])
      }));
      const Rt = IG(tt.earth);
      "earth" === (null === Rt || void 0 === Rt ? void 0 : Rt.type) && Lt(iG, Rt);
      const At = new TextEncoder,
        bt = [],
        Ut = [];
      for (const [Ot, rt] of Object.entries(tt)) {
        const tt = qG.has(Ot) ? null : IG(rt);
        if (null === tt) continue;
        const pt = At.encode(Ot);
        pt.length > 255 ? Ut.push(`Ignoring texture pack skybox ${Ot}, whose name is over 255 bytes`) : bt.length === rL.qc.MaxAdded ? Ut.push(`Ignoring texture pack skybox ${Ot}, past the ${rL.qc.MaxAdded} skies a pack can add`) : (bt.push(pt), Lt(rL.qc.AddedId, tt))
      }
      const Gt = pt.length;
      pt.push({
        urls: fG.h.map((tt => fG.k + tt)),
        orientation: "none"
      }), pt.push({
        urls: [fG.l],
        orientation: "flipY"
      }), pt.push({
        urls: [fG.d],
        orientation: "flipY"
      });
      const et = rL.qc.SkyTableHeaderBytes + ht.length * rL.qc.SkyTableEntryBytes,
        kt = new Uint8Array(et + bt.reduce(((tt, pt) => tt + 1 + pt.length), 0)),
        mt = new DataView(kt.buffer);
      mt.setUint16(0, Gt, !0), mt.setUint16(2, Gt + 1, !0), mt.setUint16(4, Gt + 2, !0), mt.setUint16(6, ht.length, !0), ht.forEach(((tt, pt) => {
        const ht = rL.qc.SkyTableHeaderBytes + pt * rL.qc.SkyTableEntryBytes;
        mt.setUint16(ht, tt.id, !0), mt.setUint8(ht + 2, tt.kind);
        const Lt = ht + 4;
        tt.earth ? function(tt, pt, ht) {
          const Lt = tt;
          let Rt = 0,
            At = 0;
          for (const [bt, Ut] of QG) {
            const tt = Lt[bt];
            "number" === typeof tt && Number.isFinite(tt) && (pt.setFloat32(ht + 4 * Ut, tt, !0), Rt |= 1 << Ut)
          }
          for (const [bt, Ut, Gt] of YG) {
            const tt = Lt[bt];
            Array.isArray(tt) && 3 === tt.length && tt.every((tt => "number" === typeof tt && Number.isFinite(tt))) && (tt.forEach(((tt, Lt) => {
              pt.setFloat32(ht + Gt + 4 * Lt, tt, !0)
            })), Rt |= Ut)
          }
          BG.forEach(((tt, At) => {
            let [bt, Ut] = tt;
            const Gt = Lt[bt];
            "number" === typeof Gt && Number.isFinite(Gt) && (pt.setFloat32(ht + rL.w.CameraOffsetAt + 4 * At, Gt, !0), Rt |= Ut)
          }));
          for (const [bt, Ut] of DG) {
            const tt = Lt[bt];
            null !== tt && void 0 !== tt && (Rt |= Ut, tt && (At |= Ut >>> 14))
          }
          pt.setUint32(ht + rL.w.PresentAt, Rt, !0), pt.setUint8(ht + rL.w.FlagsAt, At)
        }(tt.earth, mt, Lt) : mt.setUint16(Lt, tt.set, !0)
      }));
      let Tt = et;
      for (const Ot of bt) kt[Tt] = Ot.length, kt.set(Ot, Tt + 1), Tt += 1 + Ot.length;
      return {
        payload: kt,
        sets: pt,
        leftOut: Ut
      }
    }

    function IG(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const pt = tt;
      if ("earth" === pt.type) return tt;
      return "custom" === pt.type && ["px", "py", "pz", "nx", "ny", "nz"].every((tt => {
        const ht = pt[tt];
        return "string" === typeof ht && ht.length > 0
      })) ? tt : null
    }
    const QG = [
        ["inclination", rL.w.Inclination],
        ["turbidity", rL.w.Turbidity],
        ["luminance", rL.w.Luminance],
        ["rayleigh", rL.w.Rayleigh],
        ["mieCoefficient", rL.w.MieCoefficient],
        ["mieDirectionalG", rL.w.MieDirectionalG],
        ["LO", rL.w.Distance],
        ["azimuth", rL.w.Azimuth]
      ],
      YG = [
        ["sunPosition", rL.w.SunPosition, rL.w.SunPositionAt],
        ["up", rL.w.Up, rL.w.UpAt],
        ["vertexTint", rL.w.VertexTint, rL.w.VertexTintAt]
      ],
      BG = [
        ["xCameraOffset", rL.w.CameraOffsetX],
        ["yCameraOffset", rL.w.CameraOffsetY],
        ["zCameraOffset", rL.w.CameraOffsetZ]
      ],
      DG = [
        ["useSunPosition", rL.w.UseSunPosition],
        ["dithering", rL.w.Dithering],
        ["infiniteDistance", rL.w.InfiniteDistance]
      ];

    function MG(tt, pt, ht) {
      const Lt = new jG({
        writeCmd: tt,
        warn: pt,
        followPack: CG(ht, pt)
      });
      return Lt.start(), Lt
    }

    function CG(tt, pt) {
      return ht => {
        let Lt = () => {};
        const Rt = tt((tt => {
          Lt(), Lt = () => {}, null !== tt ? Lt = tt.subscribe((tt => {
            ht(function(tt, pt, ht) {
              if ("object" !== typeof tt || null === tt) return null;
              const Lt = tt.skyBoxes;
              if ("object" !== typeof Lt || null === Lt) return null;
              if ("player" === pt) return Lt;
              return Object.fromEntries(Object.entries(Lt).filter((tt => {
                let [pt, Lt] = tt;
                return !! function(tt) {
                  if ("object" !== typeof tt || null === tt) return !1;
                  return "earth" === tt.type || Object.entries(tt).every((tt => {
                    let [pt, ht] = tt;
                    return "type" === pt || ("" === (Lt = ht) || null !== function(tt) {
                      var pt, ht, Lt;
                      return "string" !== typeof tt ? null : null !== (pt = null === (ht = lG.exec(tt)) || void 0 === ht || null === (Lt = ht.groups) || void 0 === Lt ? void 0 : Lt.base64) && void 0 !== pt ? pt : null
                    }(Lt));
                    var Lt
                  }))
                }(Lt) || (ht(`Ignoring texture pack skybox ${pt}, whose faces are not all data URLs`, null), !1)
              })))
            }(tt.pack, null === tt.gameSource ? "player" : "customGame", pt))
          })) : ht(null)
        }));
        return () => {
          Rt(), Lt()
        }
      }
    }
    class jG {
      constructor(tt) {
        var pt, ht, Lt;
        this.host = tt, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Wr = !1, this.wait = null !== (pt = tt.wait) && void 0 !== pt ? pt : (tt, pt) => {
          setTimeout(pt, tt)
        }, this.loader = new GG({
          loadImage: null !== (ht = tt.loadImage) && void 0 !== ht ? ht : OG,
          rUt: null !== (Lt = tt.rUt) && void 0 !== Lt ? Lt : RG.w,
          sendReady: tt => {
            this.queue.push({
              kind: rL.qc.SkyImagesReady,
              payload: tt
            })
          },
          onLoadFailed: (pt, ht, Lt) => {
            tt.warn(`sky image set ${pt} (${ht}) didn't load: the last sky stays`, Lt)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(AG.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((tt => {
          this.write(null !== tt && void 0 !== tt ? tt : {})
        }))
      }
      onEvent(tt) {
        this.loader.onEvent(tt)
      }
      drain() {
        if (0 === this.queue.length) return;
        let tt = 0;
        for (; tt < this.queue.length && this.host.writeCmd(this.queue[tt].kind, 0, this.queue[tt].payload);) tt++;
        tt > 0 && this.queue.splice(0, tt)
      }
      dispose() {
        this.Wr = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(tt) {
        if (this.Wr) return;
        const pt = oG(tt);
        if (!(this.written && (ht = this.written, Lt = pt, ht.payload.length === Lt.payload.length && ht.payload.every(((tt, pt) => tt === Lt.payload[pt])) && ht.sets.length === Lt.sets.length && ht.sets.every(((tt, pt) => {
            const ht = Lt.sets[pt];
            return tt.orientation === ht.orientation && tt.urls.length === ht.urls.length && tt.urls.every(((tt, pt) => tt === ht.urls[pt]))
          }))))) {
          var ht, Lt;
          for (const tt of pt.leftOut) this.host.warn(tt, null);
          this.written = pt, this.loader.reset(pt.sets), this.queue = this.queue.filter((tt => tt.kind !== rL.qc.SkyImagesReady)), this.queue.push({
            kind: rL.qc.SkyTable,
            payload: pt.payload
          })
        }
      }
    }
    const lG = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var XG = ht(3632),
      sG = ht(3623),
      dG = ht(925),
      WG = ht(850),
      uG = ht(5233),
      PG = ht(5245),
      gG = ht(893),
      FG = ht(900),
      nG = ht(5328),
      vG = ht(5362),
      ZG = ht(5376),
      yG = ht(5464),
      NG = ht(764),
      wG = ht(5461),
      xG = ht(5453),
      HG = ht(983),
      VG = ht(5186),
      cG = ht(40178),
      zG = ht(1621);
    class aG {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, OA.m)(ZL.I, (tt => {
          this.onReply((0, TA.h)(ZL.I, tt), performance.now())
        }))
      }
      onFrame(tt, pt) {
        null === this.id ? this.id = tt : tt !== this.id && (this.id = tt, this.sentMs = document.hidden ? null : pt)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(tt, pt) {
        tt === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(pt - this.sentMs), (0, zG.e)(this.roundTripMs, pt), this.sentMs = null)
      }
      take() {
        const tt = this.roundTripMs;
        return this.roundTripMs = null, tt
      }
      stop() {
        this.stopReplies()
      }
    }
    class EG {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(tt, pt, ht, Lt) {
        const Rt = tt - this.sampled >>> 0,
          At = pt - this.timed >>> 0,
          bt = ht - this.frameUs >>> 0,
          Ut = this.primed;
        return this.sampled = tt, this.timed = pt, this.frameUs = ht, this.primed = !0, !(!Ut || Rt > 64 || At > 64) && (Lt && bt <= 1e6 * At && (this.windowTimed += At, this.windowUs += bt), Lt && Rt > 0)
      }
      reset() {}
      snapshotAndReset() {
        const tt = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: tt,
          submitToDoneMs: null
        }
      }
    }
    const SG = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class JG {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(tt, pt) {
        const ht = Math.min(4096, this.count + pt);
        this.samples.fill(tt, this.count, ht), this.count = ht
      }
      clear() {
        this.count = 0
      }
      take() {
        const tt = this.count;
        if (this.count = 0, tt < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const pt = this.samples.subarray(0, tt).sort(),
          ht = ht => pt[Math.min(tt - 1, Math.floor(ht * tt))];
        return {
          lagP50Ms: ht(.5),
          lagP90Ms: ht(.9)
        }
      }
    }
    class te {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(tt) {
        "held" === tt ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const tt = this.held + this.drawn,
          pt = tt >= 60 ? this.held / tt : null;
        return this.clear(), pt
      }
    }
    class pe {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new JG, this.frames = new te
      }
      onFrame(tt, pt, ht) {
        const Lt = tt.headerWord(rL.K.Pacing),
          Rt = tt.headerWord(rL.K.PacingLagUs),
          At = (Lt >>> rL.gb.LagsShift) - (this.word >>> rL.gb.LagsShift) & rL.gb.CountMask,
          bt = At > 0 ? (Rt - this.lagUs >>> 0) / At / 1e3 : 0,
          Ut = this.primed && At <= 64 && bt <= 6e4;
        this.word = Lt, this.lagUs = Rt, this.primed = !0, pt && this.atDefault() && (Ut && At > 0 && this.lags.add(bt, At), "paced" === ht ? this.frames.add("held") : "drawn" === ht && this.frames.add("drawn"))
      }
      onPeekHeld(tt) {
        tt && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & rL.gb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(tt) {
        return tt ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), SG)
      }
    }
    var he = ht(5315),
      Le = ht(37353),
      Re = ht(5336),
      Ae = ht(45558),
      be = ht(37345),
      Ue = ht(5248),
      Ge = ht(5341);
    const ee = {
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
      firefox_148: !1,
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

    function ke(tt) {
      return new me(tt)
    }
    class me {
      constructor(tt) {
        this.shell = tt, this.tracker = new PG.b, this.gpu = new EG, this.pacing = new pe, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new aG, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new he.c(this.tracker, ((tt, pt, ht, Lt) => {
          this.shell.mainStalled(tt, pt, ht, Lt)
        }), (tt => this.shell.Bx(tt))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Le.b)(tt.backend, tt.canvas, tt.adapterVendor), this.tracker.start((() => !tt.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, Ue.c)("wasm", (() => {
          const {
            n: pt,
            sampleCount: ht
          } = (0, Ae.g)();
          return `${tt.backend}, quality steps aim at up to ${Ge.b.target.maxFps} fps, pixel n ${pt}, msaa ${ht}`
        }), (pt => {
          pt.setLoadCounts(tt.readLoadCounts), this.frameDebug = pt
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(tt) {
        var pt;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(tt), null === (pt = this.frameDebug) || void 0 === pt || pt.animationFrame()
      }
      sendsWent(tt, pt, ht) {
        this.ping.onFrame(tt.headerWord(rL.K.PingSent), pt), this.sendsStartMs = pt, this.sendsEndMs = ht
      }
      frameRan(tt, pt, ht, Lt) {
        var Rt;
        this.ping.onFrame(tt.headerWord(rL.K.PingSent), ht);
        const At = this.tracker;
        this.pacing.onFrame(tt, At.isSampling(), Lt);
        const bt = tt.headerWord(rL.K.TickUs) / 1e3 + (0, DL.L)();
        var Ut;
        (At.ZY(bt), null === (Rt = this.frameDebug) || void 0 === Rt || Rt.wasmFrame(tt, pt, ht, Lt, At.isSampling(), bt), null !== this.game) && (null === (Ut = this.frameDebug) || void 0 === Ut || Ut.inGame());
        const Gt = this.sendsStartMs >= pt ? this.sendsEndMs - this.sendsStartMs : 0,
          et = Math.max(0, ht - pt - bt - Gt);
        if ("drawn" !== Lt) return void("paced" === Lt ? (this.pacedCpuMs += et, this.mainStall.paced()) : "skipped" === Lt && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(pt), At.onFrameStart(pt);
        this.gpu.onFrame(tt.headerWord(rL.K.GpuSampled), tt.headerWord(rL.K.GpuTimed), tt.headerWord(rL.K.GpuFrameUs), At.isSampling()) && At.onGpuSampleStarted(), At.onFrameCpu(et + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(pt)
      }
      framePaced() {
        var tt;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (tt = this.frameDebug) || void 0 === tt || tt.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const tt of this.timers) clearInterval(tt);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const tt = this.shell.joinedGame();
        if (tt !== this.game) {
          const ht = null === this.game;
          var pt;
          if (this.game = tt, null !== tt) null === (pt = this.frameDebug) || void 0 === pt || pt.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, ht ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== tt
      }
      countFpsFrame(tt) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = tt
        }
        this.fpsFrames++;
        const pt = tt - this.fpsSpanStartMs;
        if (!(pt < ZG.d)) {
          if (!document.hidden) {
            const ht = 1e3 * this.fpsFrames / pt;
            this.firstSpanFps ??= ht, this.initialFps = this.firstSpanFps, this.fpsOverTime = ht, (0, zG.c)(ht, tt)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = tt
        }
      }
      flush() {
        const tt = this.followGame(),
          {
            cpuFrameMs: pt,
            refreshHz: ht,
            cpuBottleneck: Rt,
            frameIntervalCv: At,
            ...bt
          } = this.tracker.snapshotAndReset(),
          Ut = this.shell.inGame(),
          Gt = Ut && this.inGameAtLastFlush,
          et = Gt ? bt : (0, uG.i)(bt),
          kt = this.pacing.snapshotAndReset(Gt);
        if (this.inGameAtLastFlush = Ut, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !tt || !this.shell.canSend()) return;
        const mt = performance.now(),
          Ot = (0, vG.t)((0, vG.q)(mt), this.unsentPage),
          ft = function(tt, pt, ht, Rt, At, bt, Ut, Gt) {
            var et, kt, mt, Tt, Ot;
            const rt = {},
              {
                canvas: ft
              } = tt,
              Kt = (0, nG.e)({
                refreshHz: pt.refreshHz,
                msaa: tt.msaa(),
                autoMsaaOff: (0, be.d)()
              });
            for (const it of (0, sG.f)()) {
              const qt = it.name;
              let ot;
              if ((0, dG.gb)(qt)) ot = (0, vG.e)(qt);
              else if ((0, vG.g)(qt)) ot = Gt[qt];
              else if ((0, nG.g)(qt)) ot = Kt[qt];
              else switch (qt) {
                case "fps":
                  ot = Rt;
                  break;
                case "gb":
                  ot = At;
                  break;
                case "Nb":
                  ot = (0, Re.G)((0, Ae.g)().n);
                  break;
                case "wb":
                  ot = Math.max(ft.width, ft.height);
                  break;
                case "xb":
                  ot = Math.min(ft.width, ft.height);
                  break;
                case "Hb":
                  ot = navigator.hardwareConcurrency || null;
                  break;
                case "Vb":
                  ot = (0, IA.getWebGpuSupported)();
                  break;
                case "cb":
                  ot = null === tt.fallbackReason ? null : ee[tt.fallbackReason];
                  break;
                case "zb":
                  ot = pt.cpuFrameMs;
                  break;
                case "ab":
                  ot = pt.refreshHz;
                  break;
                case "Eb":
                  ot = pt.cpuBottleneck;
                  break;
                case "Sb":
                  ot = pt.frameIntervalCv;
                  break;
                case "Jb":
                  ot = pt.frameMs;
                  break;
                case "tU":
                  ot = pt.tickMs;
                  break;
                case "bU":
                  ot = pt.mainBusyShare;
                  break;
                case "UU":
                  ot = pt.mainProbeDelayMs;
                  break;
                case "pU":
                  ot = pt.longAnimationFramesPerMin;
                  break;
                case "hU":
                  ot = pt.longAnimationFrameTimeShare;
                  break;
                case "LU":
                  ot = pt.longAnimationFrameScriptShare;
                  break;
                case "RU":
                  ot = pt.framesOver50msPerMin;
                  break;
                case "AU":
                  ot = pt.framesOver100msPerMin;
                  break;
                case "GU":
                  ot = pt.gpuPassMs;
                  break;
                case "eU":
                  ot = pt.gpuSubmitToDoneMs;
                  break;
                case "kU":
                  ot = ht.lagP50Ms;
                  break;
                case "mU":
                  ot = ht.lagP90Ms;
                  break;
                case "TU":
                  ot = ht.heldShare;
                  break;
                case "DU":
                  ot = (0, XG.i)(bt);
                  break;
                case "yb":
                  ot = Ut;
                  break;
                case "OU":
                case "rU":
                case "fU":
                case "KU":
                case "iU":
                case "qU":
                case "oU":
                case "IU":
                case "QU":
                case "YU":
                case "BU":
                case "MU":
                case "CU":
                case "jU":
                case "lU":
                  ot = null;
                  break;
                case "wU":
                  ot = (0, IA.getPlatformType)();
                  break;
                case "xU":
                  ot = (0, IA.getGpuVendor)();
                  break;
                case "HU":
                  ot = cG.d[tt.backend];
                  break;
                case "VU":
                  ot = (0, NG.d)();
                  break;
                case "cU":
                  ot = (0, IA.getOperatingSystem)();
                  break;
                case "zU":
                  ot = (0, IA.getTrafficSource)();
                  break;
                case "aU":
                  ot = null !== (et = Lt.b.get("gameEntrySource")) && void 0 !== et ? et : WG.h;
                  break;
                case "EU":
                  ot = null !== (kt = pt.frameLimiter) && void 0 !== kt ? kt : WG.h;
                  break;
                case "SU":
                  ot = (0, gG.i)();
                  break;
                case "JU":
                  ot = null !== (mt = (0, FG.c)()) && void 0 !== mt ? mt : WG.h;
                  break;
                case "tG":
                  ot = (0, gG.d)(ft.width, ft.height);
                  break;
                case "pG":
                  ot = (0, sG.h)(-(new Date).getTimezoneOffset());
                  break;
                case "eG":
                  ot = null !== (Tt = tt.fallbackReason) && void 0 !== Tt ? Tt : WG.h;
                  break;
                case "TG":
                  ot = "ready";
                  break;
                case "OG":
                  ot = (0, IA.getSoftwareRenderer)();
                  break;
                case "LG":
                  ot = (0, wG.c)();
                  break;
                case "AG":
                  ot = (0, xG.d)().replayState;
                  break;
                case "bG":
                  ot = (0, xG.d)().replaySelection;
                  break;
                case "UG":
                  ot = null !== tt.shaderPackReach() ? "true" : "false";
                  break;
                case "GG":
                  ot = VG.shaderPackPage.presetLabel(null !== tt.shaderPackReach());
                  break;
                case "rG":
                  ot = null !== (Ot = tt.shaderPackReach()) && void 0 !== Ot && Ot.sceneDepth ? "true" : "false";
                  break;
                case "fG": {
                  const pt = tt.shaderPackReach();
                  ot = null !== pt && void 0 !== pt && pt.sunShadow ? "all" : null !== pt && void 0 !== pt && pt.airShadow ? "air" : "none";
                  break
                }
                case "KG":
                  ot = HG.x;
                  break;
                case "DG":
                  ot = (0, vG.k)();
                  break;
                case "MG":
                  ot = yG.b;
                  break;
                case "hG": {
                  const pt = tt.pK();
                  ot = null === pt ? WG.h : String(pt);
                  break
                }
                case "kG":
                case "mG":
                  ot = WG.h;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${qt}`)
              }
              if (void 0 === ot) throw new Error(`Metric ${qt} has no value`);
              rt[qt] = ot
            }
            return rt
          }(this.shell, {
            cpuFrameMs: pt,
            refreshHz: ht,
            cpuBottleneck: Rt,
            frameIntervalCv: At,
            ...et
          }, kt, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), Ot);
        if (Kt = this.shell.writeCmd, it = Tt.pd, qt = function(tt) {
            const pt = (0, Zt.g)((0, rh.g)(tt)),
              ht = new Uint8Array(rt.he.BYTES + pt.length);
            return new DataView(ht.buffer).setUint16(0, rh.c.AnalyticsUpdate, !0), ht.set(pt, rt.he.BYTES), ht
          }(ft), (0, Th.c)(), !Kt(rt.p.Send, it, qt)) return this.unsentPage = Ot, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Kt, it, qt;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, XG.f), (0, vG.o)(ft, "wasm", mt)
      }
    }
    var Te = ht(44194);

    function Oe(tt, pt, ht) {
      const Lt = new Map;
      return (0, Te.d)(((tt, ht, Lt) => pt.Vk(tt, ht, Lt)), ((pt, ht, Rt) => {
        const At = `${pt},${ht},${Rt}`;
        return Lt.has(At) || Lt.set(At, (0, hh.e)(tt, pt, ht, Rt)), Lt.get(At)
      }), ht)
    }
    var re = ht(44200),
      fe = ht(45553);

    function Ke(tt) {
      const pt = null !== tt && 0 !== (rt.y.playerFlags(tt.api.apiView, 0) & rt.Td.CursorAim);
      pt !== (0, fe.m)() && (0, fe.M)(pt, null !== tt)
    }

    function ie(tt) {
      return (0, vL.e)(ZL.D, tt)
    }
    var qe = ht(45692);
    const oe = new At.d((tt => ht(55338)(`./${tt}/${tt}Client`)));
    let Ie = null,
      Qe = null;
    async function Ye(tt) {
      Ie ??= ht.e(36).then((() => ht(43504))).then((tt => {
        Qe = tt.createDefaultClientPlugins
      }), (tt => {
        throw Ie = null, tt
      })), await Promise.all([oe.load(tt), Ie])
    }

    function Be(tt) {
      tt.load(new Jp(iR, new IR))
    }
    let De = !1;
    const Me = new WeakMap;

    function Ce(tt) {
      try {
        tt()
      } catch (pt) {
        console.error("[bloxd-wasm-client] a session-end step failed", pt)
      }
    }

    function je(tt, pt) {
      ! function() {
        var tt, pt;
        OR.Howler.volume();
        const ht = OR.Howler;
        null === (tt = ht._autoResume) || void 0 === tt || tt.call(ht), null === (pt = ht._autoSuspend) || void 0 === pt || pt.call(ht)
      }();
      const ht = new It(pt.core, pt.memory, pt.audio);
      let At;
      try {
        At = new NR(ht, pt.options)
      } catch (Tt) {
        return tt.crash(xR.D, Tt), null
      }(0, Gt.e)(wR(ht, At));
      const kt = new pG({
        running: tt,
        api: ht,
        core: pt.core,
        memory: pt.memory,
        staleOr: pt.staleOr,
        reportFault: pt.reportReplayFault,
        options: pt.options,
        sessionInfo: pt.sessionInfo,
        replayShaderPack: pt.replayShaderPack
      });
      (0, DL.D)();
      const mt = new bR({
        api: ht,
        tables: At,
        sessionInfo: pt.sessionInfo,
        gameFactory: tt => oe.loadedFactory(tt),
        defaultPlugins: (tt, pt, ht, Lt) => {
          if (null === Qe) throw new Error("The default plugins started before they loaded");
          return Qe(tt, pt, ht, Lt)
        },
        serverOptions: pt.options,
        onNetEvent: tt => {
          kt.netEvent(tt), pt.onNetEvent(tt)
        },
        playSound: (tt, ht, Lt, Rt, At, bt, Ut) => pt.audio.playGame(tt, ht, Lt, Rt, At, bt, Ut),
        preloadSounds: tt => {
          pt.audio.preload(xp(tt))
        },
        onSessionEnd: () => {
          Ce(Rt.k), Ce(jR), Ce((() => {
            Lt.b.set({
              openInGameMenuName: null
            })
          })), Ce((() => {
            pt.audio.endSession()
          }))
        },
        beforeWrite: pt.beforeWrite,
        beforeOp: pt.beforeOp,
        cameraScreen: CR,
        showCameraFacing: lR,
        reportCameraFault: pt.reportCameraFault,
        onEventOverflow: pt.onEventOverflow,
        screenBandY: Ut.h,
        replayEntities: kt.entityHooks,
        hasPackModel: pt.hasPackModel,
        connectionSuspended: pt.connectionSuspended
      });
      return mt.attach(tt), Me.set(mt, kt), kR(mt.items, pt.audio), pt.audio.preload(xp(mR.c)),
        function(tt) {
          tt.setClientFreeCameraGrant("isDev", !1);
          const pt = pt => {
            tt.setClientFreeCameraGrant("hasDeveloperRank", pt.playerHasRank("developer"))
          };
          (0, bt.o)("userContextUpdated", pt)
        }(mt), De || (De = !0, (0, bt.o)("appManagerUpdated|openInGameMenuName", (tt => {
          !tt && (0, et.s)().includes(et.e) && (0, et.u)(et.e)
        }))), mt
    }

    function le(tt) {
      try {
        tt.closeGame()
      } finally {
        var pt;
        null === (pt = Me.get(tt)) || void 0 === pt || pt.stop(), Me.delete(tt)
      }
    }
  },
  45558: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Yt,
      g: () => Tt,
      j: () => ot,
      k: () => Qt,
      m: () => It,
      n: () => Bt
    });
    var Lt = ht(833),
      Rt = ht(22),
      At = ht(26),
      bt = ht(5336),
      Ut = ht(1526),
      Gt = ht(37345),
      et = ht(938),
      kt = ht(97),
      mt = ht(826);

    function Tt() {
      var tt;
      const pt = (0, bt.N)(),
        ht = function(tt, pt) {
          return {
            sampleCount: tt.antiAliasing ? 4 : 1,
            n: (0, bt.D)(tt.pixelScale, pt),
            pixelated: (0, bt.z)(tt.pixelSmoothing)
          }
        }(Rt.b.get("clientEscMenuOptions"), pt);
      return ht.sampleCount > 1 && (0, Gt.d)() && (ht.sampleCount = 1), ht.n = null !== (tt = (0, Gt.t)()) && void 0 !== tt ? tt : ht.n, Lt.f.includes((0, kt.getSoftwareRenderer)()) && (ht.sampleCount = 1, ht.n = Math.max(ht.n, (0, bt.D)(mt.o.pixelScale, pt))), ht
    }
    let Ot = null,
      rt = null;
    const ft = new Set;
    let Kt = null;

    function it() {
      for (const tt of ft) tt()
    }

    function qt() {
      if (null === Ot) {
        const tt = document.createElement("div");
        tt.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", tt.setAttribute("aria-hidden", "true"), document.body.append(tt), rt = tt, Ot = new bt.e(tt, it)
      }
      return Ot
    }

    function ot(tt) {
      const pt = (0, bt.n)(),
        [ht, Lt] = qt().size(pt);
      return (0, bt.i)(ht, Lt, pt, tt.n)
    }

    function It(tt) {
      var pt, ht, Lt, Rt;
      const At = (0, bt.n)(),
        [Gt, et] = qt().size(At);
      if (Gt <= 0 || et <= 0) return null;
      const kt = (0, bt.i)(Gt, et, At, Tt().n);
      return (0, bt.h)(tt, kt), tt.style.left = `${null!==(pt=null===(ht=Kt)||void 0===ht?void 0:ht.rect.left)&&void 0!==pt?pt:0}px`, tt.style.top = `${null!==(Lt=null===(Rt=Kt)||void 0===Rt?void 0:Rt.rect.top)&&void 0!==Lt?Lt:0}px`, (0, Ut.Y)(tt.style, Kt), kt
    }

    function Qt(tt) {
      Kt = tt, qt(), (0, Ut.P)(rt.style, tt, ""), it()
    }

    function Yt(tt, pt) {
      tt.style.imageRendering = (0, bt.O)(pt.pixelated)
    }

    function Bt(tt, pt) {
      const ht = (0, At.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          Yt(tt, Tt()), pt()
        })),
        Lt = (0, Gt.G)(pt),
        Rt = (0, et.l)(pt);
      return qt(), ft.add(pt), () => {
        ht(), Lt(), Rt(), ft.delete(pt)
      }
    }
  },
  45626: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      i: () => It,
      m: () => Gt,
      p: () => Mt,
      s: () => mt,
      u: () => Dt,
      v: () => jt,
      w: () => lt
    });
    var Lt = ht(3050);
    const Rt = 8388608,
      At = 1e3,
      bt = 3e4;
    class Ut extends Error {
      constructor(tt, pt, ht) {
        super(`${"fetch"===tt?"fetching":"decoding"} ${pt} failed`, ht), this.stage = tt, this.source = pt, this.name = "ShellImageError"
      }
    }
    async function Gt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.J,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Tt(await et(tt, pt), "string" === typeof tt ? tt : null, ht)
    }
    async function et(tt, pt) {
      if ("string" !== typeof tt) return tt;
      try {
        return await pt(tt)
      } catch (ht) {
        throw new Ut("fetch", tt, {
          cause: ht
        })
      }
    }
    let kt = null;

    function mt(tt) {
      kt = tt
    }
    async function Tt(tt, pt, ht) {
      const Lt = kt,
        Rt = null === Lt ? 0 : performance.now();
      let At, bt = 0;
      try {
        const pt = new Blob([tt.slice()], {
            type: "image/png"
          }),
          Rt = createImageBitmap(pt, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: ht
          });
        bt = null === Lt ? 0 : performance.now(), At = await Rt
      } catch (Gt) {
        throw new Ut("decode", null !== pt && void 0 !== pt ? pt : `${tt.byteLength} bytes`, {
          cause: Gt
        })
      }
      if (null !== Lt) try {
        Lt({
          url: pt,
          bytes: tt.byteLength,
          width: At.width,
          height: At.height,
          startMs: Rt,
          returnedMs: bt,
          resolvedMs: performance.now()
        })
      } catch (et) {
        console.warn("an image decode listener threw", et)
      }
      return At
    }
    let Ot = null;
    const rt = new Map;
    let ft = 1;
    const Kt = new Map,
      it = new Map,
      qt = new Map;
    let ot = null;

    function It(tt) {
      var pt;
      if (Ot = tt, null !== tt) {
        null === (pt = tt.eUt) || void 0 === pt || pt.call(tt, Bt);
        for (const [pt, ht] of rt) Qt(tt, pt, ht);
        rt.clear()
      }
    }

    function Qt(tt, pt, ht) {
      Kt.has(pt) && void 0 !== tt.OUt ? tt.OUt(pt, ht) : tt.kUt(pt, ht)
    }

    function Yt(tt, pt) {
      Ot ? Qt(Ot, tt, pt) : rt.set(tt, pt)
    }

    function Bt(tt) {
      const pt = Kt.get(tt);
      void 0 === pt || pt.decoding || (pt.decoding = !0, Tt(pt.bytes, pt.url, pt.orientation).then((ht => {
        pt.decoding = !1, Kt.get(tt) === pt ? (pt.failures = 0, Yt(tt, ht)) : ht.close()
      }), (ht => {
        pt.decoding = !1, pt.failures++, 1 === pt.failures && console.warn(`shellImages: decoding image ${tt} again failed; trying again until it decodes`, ht), setTimeout((() => {
          Bt(tt)
        }), Math.min(At * 2 ** (pt.failures - 1), bt))
      })))
    }

    function Dt(tt) {
      const pt = ft++;
      return Yt(pt, tt), pt
    }
    async function Mt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt.J,
        Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (At && "string" === typeof pt && function() {
          if (null === ot) {
            if ("undefined" === typeof window) return !1;
            let tt = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === tt) try {
              tt = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ot = "off" !== tt
          }
          return ot
        }()) {
        const Lt = function(tt, pt, ht, Lt) {
          const Rt = `${ht} ${tt}`,
            At = it.get(Rt);
          if (void 0 === At) {
            const At = {
              key: Rt,
              holders: new Set([Lt]),
              loaded: Ct(tt, pt, ht, !0)
            };
            return it.set(Rt, At), At.loaded.then((tt => {
              qt.set(tt.id, At)
            }), (() => {
              it.get(Rt) === At && it.delete(Rt)
            })), At.loaded
          }
          if (At.holders.has(Lt)) return null;
          return At.holders.add(Lt), At.loaded.catch((() => Ct(tt, pt, ht, !0)))
        }(pt, ht, Rt, tt);
        if (null !== Lt) return Lt
      }
      return Ct(pt, ht, Rt, At)
    }
    async function Ct(tt, pt, ht, Lt) {
      const At = "string" === typeof tt ? tt : null,
        bt = await et(tt, pt),
        Ut = await Tt(bt, At, ht),
        {
          width: Gt,
          height: kt
        } = Ut,
        mt = ft++;
      return Lt && Gt * kt * 4 >= Rt && Kt.set(mt, {
        bytes: bt.slice(),
        url: At,
        orientation: ht,
        decoding: !1,
        failures: 0
      }), Yt(mt, Ut), {
        id: mt,
        width: Gt,
        height: kt
      }
    }

    function jt(tt, pt) {
      const ht = qt.get(pt);
      void 0 !== ht && (!ht.holders.delete(tt) || ht.holders.size > 0) || Xt(pt)
    }

    function lt(tt) {
      const pt = qt.get(tt);
      void 0 !== pt && pt.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${tt} is shared: releaseHeldImage releases it once its last holder does`) : Xt(tt)
    }

    function Xt(tt) {
      var pt;
      const ht = qt.get(tt);
      void 0 !== ht && (qt.delete(tt), it.get(ht.key) === ht && it.delete(ht.key)), Kt.delete(tt);
      const Lt = rt.get(tt);
      if (Lt) return Lt.close(), void rt.delete(tt);
      null === (pt = Ot) || void 0 === pt || pt.rUt(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);