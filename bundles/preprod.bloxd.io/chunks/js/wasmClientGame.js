export const id = 76;
export const ids = [76];
export const modules = {
  54259: (UU, uU, FU) => {
    var tU = {
      "./bedwars/bedwarsClient": [42646, 190, 185, 10],
      "./bridgeBattle/bridgeBattleClient": [42738, 11],
      "./buildAFactory2/buildAFactory2Client": [41797, 96, 93, 97, 94, 301, 12],
      "./carDash/carDashClient": [42746, 97, 13],
      "./classic/classicClient": [42752, 14],
      "./classic/smp2/smp2Client": [42755, 15],
      "./clutch/clutchClient": [42774, 16],
      "./containmentBreach/containmentBreachClient": [42783, 243, 17],
      "./cooking/cookingClient": [42908, 18],
      "./defusal/defusalClient": [42916, 19],
      "./frontline/frontlineClient": [42923, 96, 93, 97, 94, 20],
      "./goalRush/goalRushClient": [42951, 21],
      "./greenville/greenvilleClient": [42956, 181, 244, 22],
      "./hideseek/hideseekClient": [42987, 23],
      "./luckyBedwars/luckyBedwarsClient": [42995, 24],
      "./murderMystery/murderMysteryClient": [43003, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [43006, 26],
      "./oneBlock/oneBlockClient": [43015, 27],
      "./plots/plotsClient": [43035, 28],
      "./pvpCiv/pvpCivClient": [43109, 29],
      "./secretSanta/secretSantaClient": [43114, 306, 30],
      "./shooting/shootingClient": [43121, 31],
      "./skyIslands/skyIslandsClient": [43126, 32],
      "./skyblock/skyblockClient": [41864, 96, 294, 181, 274, 33],
      "./snowballForts/snowballFortsClient": [43129, 308, 34],
      "./tsunami/tsunamiClient": [43137, 35]
    };

    function aU(UU) {
      if (!FU.o(tU, UU)) return Promise.resolve().then((() => {
        var uU = new Error("Cannot find module '" + UU + "'");
        throw uU.code = "MODULE_NOT_FOUND", uU
      }));
      var uU = tU[UU],
        aU = uU[0];
      return Promise.all(uU.slice(1).map(FU.e)).then((() => FU(aU)))
    }
    aU.keys = () => Object.keys(tU), aU.id = 54259, UU.exports = aU
  },
  39620: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      d: () => nU,
      e: () => dU,
      g: () => NU,
      k: () => CU
    });
    var tU = FU(726),
      aU = FU(2170),
      gU = FU(6434);
    class pU {
      constructor(UU, uU) {
        this.width = UU, this.capacity = uU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * uU)
      }
      push(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const FU = this.data,
          tU = this.next * this.width;
        for (let aU = 0; aU < this.width; aU++) FU[tU + aU] = UU[uU + aU];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const FU = [],
          tU = (this.next - this.size + this.capacity) % this.capacity;
        for (let aU = 0; aU < this.size; aU++) {
          const gU = (tU + aU) % this.capacity * this.width;
          this.data[gU + UU] >= uU && FU.push(Array.from(this.data.subarray(gU, gU + this.width)))
        }
        return FU
      }
      lines() {
        return this.rows().map((UU => UU.join(",")))
      }
    }
    const nU = 16,
      NU = {
        idle: 0,
        oo: 1,
        Iw: 2,
        Xw: 3,
        fe: 4
      },
      dU = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      AU = {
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
      oU = 12e3,
      WU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      KU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      xU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      LU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      eU = ["nowMs", "change", "count"];

    function bU(UU) {
      return "js" === UU ? AU.jsClient : AU.wasmClient
    }
    class qU {
      constructor() {
        this.steps = new pU(nU, oU), this.events = new pU(KU.length, oU), this.frames = new pU(xU.length, oU), this.cameraSets = new pU(gU.h, 256), this.changes = new pU(eU.length, 256)
      }
    }
    const CU = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(KU.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(UU, uU) {
        this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bU(UU)) : uU && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(AU.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new qU, null !== this.startedClient && this.changeAt(this.startedAtMs, bU(this.startedClient), 1))
      }
      step(UU, uU) {
        var FU;
        UU[uU + 6] !== NU.fe && (null === (FU = this.rings) || void 0 === FU || FU.steps.push(UU, uU))
      }
      cameraSet(UU, uU) {
        var FU;
        null === (FU = this.rings) || void 0 === FU || FU.cameraSets.push(UU, uU)
      }
      mouseMove(UU, uU) {
        const FU = this.rings;
        if (null === FU) return;
        const tU = this.sample;
        tU[0] = UU.timeStamp, tU[1] = performance.now(), tU[2] = UU.movementX, tU[3] = UU.movementY, tU[4] = uU ? 1 : 0, FU.events.push(tU)
      }
      frame(UU, uU, FU, tU) {
        const aU = this.rings;
        if (null === aU || tU === dU.none) return;
        const gU = this.sample;
        gU[0] = performance.now(), gU[1] = UU, gU[2] = uU, gU[3] = FU, gU[4] = tU, aU.frames.push(gU)
      }
      change(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), UU, uU)
      }
      changeAt(UU, uU, FU) {
        const tU = this.rings;
        if (null === tU) return;
        const aU = this.sample;
        aU[0] = UU, aU[1] = uU, aU[2] = FU, tU.changes.push(aU)
      }
      dumpText() {
        var UU, uU;
        const FU = this.rings;
        return [`look records (${this.startedClient}): ${WU.join(",")}`, ...null !== (UU = null === FU || void 0 === FU ? void 0 : FU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${KU.join(",")}`, ...null !== (uU = null === FU || void 0 === FU ? void 0 : FU.events.lines()) && void 0 !== uU ? uU : []].join("\n")
      }
      toJson(UU, uU) {
        var FU;
        const aU = UU - 6e4,
          gU = this.rings,
          pU = function(UU, uU) {
            var FU;
            let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const gU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.rows(tU, aU)) && void 0 !== FU ? FU : [];
            return {
              columns: uU,
              fromMs: 0 === gU.length ? null : gU[0][tU],
              rows: gU
            }
          };
        return {
          version: tU.c,
          client: null !== (FU = this.startedClient) && void 0 !== FU ? FU : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: UU,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ib: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...uU,
          outcomes: NU,
          frameKinds: dU,
          changes: AU,
          lookSteps: pU(null === gU || void 0 === gU ? void 0 : gU.steps, WU),
          mouseMoves: pU(null === gU || void 0 === gU ? void 0 : gU.events, KU, 1),
          frames: pU(null === gU || void 0 === gU ? void 0 : gU.frames, xU),
          cameraSets: pU(null === gU || void 0 === gU ? void 0 : gU.cameraSets, LU),
          pageChanges: pU(null === gU || void 0 === gU ? void 0 : gU.changes, eU)
        }
      }
      save(UU) {
        const uU = JSON.stringify(this.toJson(performance.now(), UU));
        (0, aU.e)(new Blob([uU], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10871: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      h: () => pU,
      k: () => nU,
      l: () => NU
    });
    var tU = FU(25);
    const aU = "touchSprintChanged";
    let gU = !0;

    function pU() {
      return gU
    }

    function nU(UU) {
      UU !== gU && (gU = UU, tU.h.ao(aU, UU))
    }

    function NU(UU, uU) {
      return null !== UU && null !== uU && UU > uU
    }
  },
  54256: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      d: () => aU
    });
    const tU = ["recording", "freecam", "keyframe"];

    function aU() {
      const UU = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(UU[1]) << 32n | BigInt(UU[0])
    }
  },
  44398: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU,
      e: () => NU,
      f: () => nU
    });
    var tU = FU(1518),
      aU = FU(44372);
    const gU = new TextDecoder,
      pU = new TextEncoder;

    function nU(UU, uU) {
      const FU = UU.queries.entityName(uU);
      if (FU === aU.Lc) return;
      const pU = UU.memoryData(UU.scratch(), 4 + FU, 4, "entity_name's answer");
      if (!pU) return;
      const nU = pU.getUint32(0, !0),
        NU = gU.decode(new Uint8Array(pU.buffer, pU.byteOffset + 4, FU));
      return (0, tU.b)(NU, !1, nU === aU.Yd ? null : nU)
    }

    function NU(UU, uU, FU) {
      const tU = pU.encode(FU);
      if (tU.length > aU.Jb) return !1;
      const gU = UU.memoryView(Uint8Array, UU.scratch(), tU.length, "has_effect's name");
      return !!gU && (gU.set(tU), 1 === UU.queries.hasEffect(uU, tU.length))
    }

    function dU(UU, uU, FU, tU) {
      const pU = UU.queries.blockData(uU, FU, tU);
      if (pU === aU.Lc) return;
      const nU = UU.memoryView(Uint8Array, UU.scratch(), pU, "block_data's answer");
      return nU ? JSON.parse(gU.decode(nU)) : void 0
    }
  },
  36669: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      g: () => NU
    });
    var tU = FU(22);
    const aU = 24,
      gU = "farNametags",
      pU = 1e5;

    function nU() {
      var UU;
      return null === (UU = tU.d.get("showDistantNametags")) || void 0 === UU || UU
    }

    function NU() {
      var UU;
      return null !== (UU = function() {
        const UU = new URLSearchParams(window.location.search).get(gU),
          uU = null === UU || "" === UU ? NaN : Number(UU);
        return Number.isFinite(uU) && uU >= 0 ? Math.min(uU, pU) : null
      }()) && void 0 !== UU ? UU : nU() ? 0 : aU
    }
  },
  45617: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      blockIdOf: () => Wd.b,
      clearWasmCameraScreen: () => Ga,
      creativeItemIds: () => vt.creativeItemIds,
      decodeMapSettings: () => Ld,
      drainTextRerasters: () => FN.b,
      enchantmentPerksOf: () => vt.enchantmentPerksOf,
      endGameHost: () => yd,
      followCursorAim: () => xd,
      followMenuPrefs: () => sg,
      loadAudio: () => sd,
      loadClientGame: () => vd,
      loadTextIcons: () => FN.d,
      rasterText: () => uN.b,
      readBoardToEdit: () => od,
      readDrawCensus: () => ed.f,
      setTextHost: () => FN.k,
      setTextLocalPlayer: () => FN.m,
      showInCreativeInvenOf: () => vt.showInCreativeInvenOf,
      startGameHost: () => Ed,
      startShellAnalytics: () => Nd,
      startSkyFeed: () => PN,
      textChanged: () => FN.t,
      warmText: () => uN.i,
      wasmCameraScreen: () => sa
    });
    FU(39825);
    var tU = FU(22),
      aU = FU(40110),
      gU = FU(42548),
      pU = FU(25),
      nU = FU(5403),
      NU = FU(40108),
      dU = FU(1565),
      AU = FU(708),
      oU = FU(41561),
      WU = FU(6432),
      KU = FU(39343),
      xU = FU(44372);
    const LU = xU.Nb / 4,
      eU = xU.s.PlaySound,
      bU = xU.s.SoundReset,
      qU = WU.X.ReplayFailed,
      CU = WU.X.RecorderEvent;
    class vU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = UU, this.memory = uU, this.audio = FU, this.serverIds = new Int32Array(256).fill(xU.bd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(xU.x.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new xU.ab(UU, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.EnU(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(UU, uU) {
        const FU = this.eventView();
        return new Uint8Array(FU.buffer, FU.byteOffset + UU, uU)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return xU.x.localId(this.apiView, 0)
      }
      localDeaths() {
        return xU.x.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const UU = this.apiView,
          uU = xU.x.entRenderPtr(UU, 0),
          FU = xU.x.entVisPtr(UU, 0),
          tU = xU.x.entCapacity(UU, 0);
        if (uU !== this.renderPtr || FU !== this.visPtr || tU !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = uU, this.visPtr = FU, this.capacity = tU, this.renderBuffer = this.buffer;
          const UU = this.memoryView(Float32Array, uU, tU * LU, "the render array"),
            aU = this.memoryView(Uint8Array, FU, tU, "the visibility array");
          this.renderCapacity = UU && aU ? tU : 0, this.render = UU && aU ? UU : new Float32Array(0), this.vis = UU && aU ? aU : new Uint8Array(0)
        }
      }
      memoryView(UU, uU, FU, tU) {
        try {
          return (0, KU.o)(UU, this.memory().buffer, uU, FU, tU)
        } catch (aU) {
          return this.keepCorruption(aU), null
        }
      }
      memoryData(UU, uU, FU, tU) {
        try {
          return (0, KU.d)(this.memory().buffer, UU, uU, FU, tU)
        } catch (aU) {
          return this.keepCorruption(aU), null
        }
      }
      scratchData(UU, uU) {
        const FU = this.scratch(),
          tU = this.scratchView;
        return (null === tU || void 0 === tU ? void 0 : tU.buffer) === this.memory().buffer && tU.byteOffset === FU && tU.byteLength >= UU ? tU : (this.scratchView = this.memoryData(FU, UU, 8, uU), this.scratchView)
      }
      reportCorruption(UU) {
        this.keepCorruption(new KU.b(UU))
      }
      keepCorruption(UU) {
        if (!(UU instanceof KU.b)) throw UU;
        this.corruption ??= UU
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(UU, uU, FU) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: tU,
          len: aU
        } = UU;
        this.eventsPtr = tU, this.eventsLen = aU, this.eventsBuffer = null;
        const gU = this.eventView();
        for (let dU = 0; dU < aU;) {
          const UU = gU.getUint32(dU, !0),
            FU = 65535 & UU,
            tU = UU >>> 16,
            aU = dU + WU.W;
          if (FU === xU.s.EntitySpawned) {
            var pU;
            if (tU !== xU.Ub.BYTES) throw hU(FU, dU, tU);
            const UU = xU.Ub.serverId(gU, aU);
            this.spawned(UU, xU.Ub.index(gU, aU), xU.Ub.kind(gU, aU)), null === (pU = uU.entityAdded) || void 0 === pU || pU.call(uU, UU)
          } else if ((FU === xU.s.ChunkSlot || FU === xU.s.EntityInfoChanged) && !(0, xU.re)(FU, gU, aU, tU, uU)) throw hU(FU, dU, tU);
          dU = aU + (0, WU.we)(tU)
        }
        try {
          var nU;
          null === (nU = uU.afterPrescan) || void 0 === nU || nU.call(uU), this.throwCorruption(), !FU() && this.dispatch(UU, uU, FU) && (this.throwCorruption(), this.applyListener(), uU.afterWalk(UU.kind)), this.throwCorruption()
        } catch (NU) {
          throw NU instanceof KU.b && (this.corruption ??= NU), NU
        } finally {
          FU() || null !== this.corruption || this.applyDespawns(aU, uU)
        }
      }
      applyDespawns(UU, uU) {
        const FU = this.eventView();
        for (let aU = 0; aU < UU;) {
          const UU = FU.getUint32(aU, !0),
            gU = aU + WU.W;
          if ((65535 & UU) === xU.s.EntityDespawned && UU >>> 16 === xU.Ub.BYTES) {
            const UU = xU.Ub.serverId(FU, gU);
            var tU;
            if (this.despawned(UU, xU.Ub.index(FU, gU))) null === (tU = uU.entityRemoved) || void 0 === tU || tU.call(uU, UU)
          }
          aU = gU + (0, WU.we)(UU >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(UU, uU, FU) {
        const {
          len: tU,
          net: aU,
          netOffsets: gU
        } = UU;
        let pU = this.eventView(),
          nU = 0;
        for (let GU = 0; GU < tU;) {
          const UU = pU.getUint32(GU, !0),
            tU = 65535 & UU,
            EU = UU >>> 16,
            yU = GU + WU.W;
          let cU = !1;
          if (nU < aU.length && gU[nU] === GU) uU.netEvent(aU[nU]), nU++, cU = !0;
          else if (tU === WU.X.LocalPlayerBound) {
            var NU;
            if (EU !== WU.Lb) throw hU(tU, GU, EU);
            null === (NU = uU.localPlayerBound) || void 0 === NU || NU.call(uU, pU.getInt32(yU, !0)), cU = !0
          } else if (tU === WU.X.LocalHurt) {
            var dU;
            if (EU !== WU.Hb) throw hU(tU, GU, EU);
            null === (dU = uU.localHurt) || void 0 === dU || dU.call(uU, pU.getInt32(yU, !0), pU.getFloat32(yU + 4, !0), pU.getUint32(yU + 8, !0)), cU = !0
          } else if (tU === WU.X.AttackHit) {
            var AU;
            if (EU !== WU.d) throw hU(tU, GU, EU);
            const UU = pU.getFloat32(yU, !0),
              FU = pU.getFloat32(yU + 4, !0),
              aU = pU.getFloat32(yU + 8, !0),
              gU = pU.getUint32(yU + 12, !0);
            null === (AU = uU.attackHit) || void 0 === AU || AU.call(uU, UU, FU, aU, 0 !== (gU & WU.l.Crit), 0 !== (gU & WU.l.HitSelf))
          } else if (tU === WU.X.PhysicsType) {
            var oU;
            if (EU !== WU.gc) throw hU(tU, GU, EU);
            null === (oU = uU.physicsType) || void 0 === oU || oU.call(uU, pU.getUint32(yU, !0), pU.getInt32(yU + 4, !0)), cU = !0
          } else if (tU === WU.X.VehicleEffect) {
            var KU;
            const UU = PU(pU, yU, EU);
            if (null === UU) throw hU(tU, GU, EU);
            null === (KU = uU.vehicleEffect) || void 0 === KU || KU.call(uU, UU.op, UU.name, UU.icon, UU.level, UU.durationMs), cU = !0
          } else if (tU === WU.X.ZoomChanged) {
            var LU;
            if (EU !== WU.de) throw hU(tU, GU, EU);
            null === (LU = uU.zoomChanged) || void 0 === LU || LU.call(uU, pU.getFloat32(yU, !0), pU.getUint8(yU + 4)), cU = !0
          } else if (tU === WU.X.ZoomDisabled) {
            var vU;
            if (0 !== EU) throw hU(tU, GU, EU);
            null === (vU = uU.zoomDisabled) || void 0 === vU || vU.call(uU), cU = !0
          } else if (tU === WU.X.BhopDisabled) {
            var iU;
            if (0 !== EU) throw hU(tU, GU, EU);
            null === (iU = uU.bhopDisabled) || void 0 === iU || iU.call(uU), cU = !0
          } else if (tU === WU.X.GameCamera) {
            var sU;
            null === (sU = uU.gameCamera) || void 0 === sU || sU.call(uU, new Uint8Array(pU.buffer, pU.byteOffset + yU, EU).slice()), cU = !0
          } else if (tU === xU.s.ChunkSlot || tU === xU.s.EntityInfoChanged);
          else if (tU >= eU && tU <= bU) {
            if (this.audio && !this.audio.onAudioEvent(tU, pU, yU, EU)) throw hU(tU, GU, EU)
          } else if (tU >= qU && tU <= CU) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(tU, pU, yU, EU)) throw hU(tU, GU, EU);
              cU = !0
            }
          } else if (tU >= xU.pd && tU <= xU.td && tU !== WU.X.EnvLighting) {
            if (!(0, xU.re)(tU, pU, yU, EU, uU)) throw hU(tU, GU, EU);
            cU = !0
          }
          if (cU) {
            if (FU()) return !1;
            pU = this.eventView()
          }
          GU = yU + (0, WU.we)(EU)
        }
        return !FU()
      }
      applyListener() {
        var UU;
        if (!this.audio) return;
        const uU = xU.x.audioViewPtr(this.apiView, 0),
          FU = this.memory().buffer;
        let tU = this.audioView;
        (null === (UU = tU) || void 0 === UU ? void 0 : UU.buffer) === FU && tU.byteOffset === uU || (tU = (0, KU.d)(FU, uU, xU.y.BYTES, 8, "the audio view"), this.audioView = tU), tU && this.audio.applyListener(tU)
      }
      indexOf(UU) {
        return this.indexById.get("number" === typeof UU ? UU : +UU)
      }
      isLocal(UU) {
        return UU !== xU.bd && UU === xU.x.localId(this.apiView, 0)
      }
      mC(UU) {
        const uU = [0, 0, 0];
        return this.readPosition("number" === typeof UU ? UU : +UU, uU) ? uU : null
      }
      readPosition(UU, uU) {
        const FU = this.apiView;
        if (void 0 !== this.indexById.get(UU) && this.isLocal(UU)) {
          for (let UU = 0; UU < 3; UU++) uU[UU] = xU.x.localPos(FU, 0, UU);
          return !0
        }
        return this.readDrawnPosition(UU, uU)
      }
      readDrawnPosition(UU, uU) {
        const FU = this.apiView,
          tU = this.indexById.get(UU);
        if (void 0 === tU || tU >= this.renderCapacity) return uU[0] = uU[1] = uU[2] = NaN, !1;
        const aU = tU * LU;
        for (let gU = 0; gU < 3; gU++) uU[gU] = this.render[aU + gU] + xU.x.origin(FU, 0, gU);
        return !0
      }
      checkValid(UU) {
        return void 0 !== this.indexOf(UU)
      }
      isAlive(UU) {
        const uU = this.indexOf(UU);
        if (void 0 === uU) return null;
        if (this.ensureViews(), uU >= this.renderCapacity) return null;
        const FU = this.vis[uU];
        return 0 === FU ? null : 0 !== (FU & xU.oe.Alive)
      }
      getEntityType(UU) {
        const uU = this.indexOf(UU);
        return void 0 === uU ? this.isLocal("number" === typeof UU ? UU : +UU) ? "Player" : null : sU(this.kinds[uU])
      }
      spawned(UU, uU, FU) {
        if (uU >= 1048576) throw new KU.b(`entity ${UU} spawned at index ${uU}`);
        this.ensureIndex(uU), this.serverIds[uU] === UU && null !== this.idStr[uU] || (this.idStr[uU] = String(UU)), this.serverIds[uU] = UU, this.kinds[uU] = FU, this.indexById.set(UU, uU)
      }
      despawned(UU, uU) {
        let FU = !1;
        return this.indexById.get(UU) === uU && (this.indexById.delete(UU), FU = !0), uU < this.serverIds.length && this.serverIds[uU] === UU && (this.serverIds[uU] = xU.bd, this.kinds[uU] = 0, this.idStr[uU] = null), FU
      }
      ensureIndex(UU) {
        const uU = this.serverIds.length;
        if (UU < uU) return;
        let FU = 2 * uU;
        for (; FU <= UU;) FU *= 2;
        const tU = new Int32Array(FU).fill(xU.bd);
        tU.set(this.serverIds), this.serverIds = tU;
        const aU = new Uint16Array(FU);
        aU.set(this.kinds), this.kinds = aU;
        for (let gU = uU; gU < FU; gU++) this.idStr.push(null)
      }
      eventView() {
        const UU = this.memory().buffer;
        return UU !== this.eventsBuffer && (this.eventsBuffer = UU, this.events = new DataView(UU, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const UU = this.memory().buffer;
        this.buffer = UU, this.viewPtr < 0 && (this.viewPtr = this.core.PpU()), this.view = new DataView(UU, this.viewPtr, xU.x.BYTES), this.rereadDirectory()
      }
    }

    function iU(UU) {
      return UU >>> xU.c === xU.t.Item
    }

    function sU(UU) {
      var uU, FU;
      const tU = UU & xU.g;
      switch (UU >>> xU.c) {
        case xU.t.Lifeform:
          return null !== (uU = AU.n[tU]) && void 0 !== uU ? uU : null;
        case xU.t.Throwable:
          return null !== (FU = oU.l[tU]) && void 0 !== FU ? FU : null;
        case xU.t.Mesh:
          return "Mesh";
        case xU.t.Audio:
          return "AudioEntity";
        case xU.t.Item:
          return "Item";
        default:
          return null
      }
    }
    const GU = new TextDecoder;

    function PU(UU, uU, FU) {
      if (FU < WU.Fd.HEAD_BYTES) return null;
      const tU = UU.getUint32(uU, !0),
        aU = UU.getUint32(uU + 20, !0),
        gU = UU.getUint32(uU + 24, !0),
        pU = WU.Fd.HEAD_BYTES + (0, WU.we)(aU);
      if (tU !== WU.Fd.UPDATE && tU !== WU.Fd.REMOVE || aU > FU || pU + gU > FU) return null;
      const nU = (FU, tU) => GU.decode(new Uint8Array(UU.buffer, UU.byteOffset + uU + FU, tU)),
        NU = UU.getFloat64(uU + 12, !0);
      return {
        op: tU,
        level: UU.getFloat64(uU + 4, !0),
        durationMs: Number.isNaN(NU) ? null : NU,
        name: nU(WU.Fd.HEAD_BYTES, aU),
        icon: nU(pU, gU)
      }
    }

    function hU(UU, uU, FU) {
      return new KU.b(`event ${UU} at ${uU} of ${FU} bytes`)
    }
    var EU = FU(8141),
      yU = FU(384),
      cU = FU(1471),
      zU = FU(42546),
      JU = FU(40131),
      SU = FU(2416),
      ZU = FU(44664),
      jU = FU(2358),
      QU = FU(40027),
      rU = FU(42582),
      IU = FU(42567),
      kU = FU(42554),
      BU = FU(44420),
      MU = FU(3855),
      XU = FU(42579);

    function RU(UU) {
      if (!(0, XU.e)(UU)) return null;
      const uU = Number(UU);
      return (0 | uU) === uU ? uU : null
    }
    class fU {
      constructor(UU) {
        this.api = UU, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, kU.k)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.yU = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = xU.bd, this.localName = String(xU.bd)
      }
      readView() {
        this.defaultPoseRead = !1, this.yU = null;
        const UU = this.api.queries.directorView() >= xU.Db.BYTES ? this.api.scratchData(xU.Db.BYTES, "the director's view") : null;
        null !== UU && (this.defaultFov = (0, jU.E)(xU.Db.fov(UU, 0)), this.baseFov = (0, jU.E)(xU.Db.baseFov(UU, 0)), this.aspect = xU.Db.aspect(UU, 0), this.bodyHeading = xU.Db.bodyHeading(UU, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(UU) {
        this.viewHeading = UU
      }
      get localPlayerId() {
        const UU = xU.x.localId(this.api.apiView, 0);
        return UU !== this.localId && (this.localId = UU, this.localName = String(UU)), this.localName
      }
      getEntityPosition(UU) {
        return this.readEntity(UU) ? this.entityFeet : null
      }
      getEntityAimPoint(UU) {
        return this.readEntity(UU) ? this.entityAim : null
      }
      getEntityHeading(UU) {
        const uU = RU(UU);
        if (null === uU) return null;
        const FU = xU.x.localId(this.api.apiView, 0);
        return uU === FU && FU !== xU.bd ? this.viewHeading : this.readEntity(UU) ? this.entityHeading : null
      }
      getEntityPitch(UU) {
        return this.readEntity(UU) ? this.entityPitch : null
      }
      getEntityLookHeading(UU) {
        return this.readEntity(UU) ? this.entityLookHeading : null
      }
      raycastTerrain(UU, uU, FU) {
        const tU = this.api.queries.cameraSweep(UU[0], UU[1], UU[2], uU[0], uU[1], uU[2], FU);
        return tU < FU - 1e-6 ? tU : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const UU = this.defaultPose;
        UU.fov = this.defaultFov;
        const uU = this.api.queries.directorDefaultPose() >= xU.ub.BYTES ? this.api.scratchData(xU.ub.BYTES, "the director's default pose") : null;
        if (null === uU) return UU;
        for (let FU = 0; FU < 3; FU++) UU.position[FU] = xU.ub.eye(uU, 0, FU);
        return UU.heading = xU.ub.heading(uU, 0), UU.pitch = xU.ub.pitch(uU, 0), UU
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
      readEntity(UU) {
        const uU = RU(UU);
        if (null === uU) return !1;
        if (uU === this.yU) return this.entityLive;
        this.yU = uU;
        const FU = this.api.queries.directorEntity(uU) >= xU.wb.BYTES ? this.api.scratchData(xU.wb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== FU, null === FU) return !1;
        for (let gU = 0; gU < 3; gU++) this.entityFeet[gU] = xU.wb.feet(FU, 0, gU), this.entityAim[gU] = this.entityFeet[gU];
        this.entityAim[1] += xU.wb.eyeHeight(FU, 0), this.entityHeading = xU.wb.heading(FU, 0);
        const tU = xU.wb.pitch(FU, 0);
        this.entityPitch = Number.isNaN(tU) ? null : tU;
        const aU = xU.wb.lookHeading(FU, 0);
        return this.entityLookHeading = Number.isNaN(aU) ? null : aU, !0
      }
    }
    const lU = {
        mode: "default"
      },
      OU = {
        show: () => {},
        clear: () => {}
      };

    function TU() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class HU {
      constructor(UU) {
        this.options = UU, this.fo = void 0, this.director = void 0, this.latest = lU, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          uH: 0,
          nH: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = xU.qb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.ze = new Int32Array(3 * xU.Vd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * xU.Vd), this.fo = new fU(UU.api), this.director = new IU.e(this.fo)
      }
      settingsChanged(UU) {
        let uU = lU;
        if (UU.length > 0) try {
          uU = (0, BU.d)(UU)
        } catch {}
        this.latest = uU, this.pending = uU
      }
      call(UU, uU, FU, tU, aU, gU) {
        var pU, nU;
        this.holding = !1;
        const NU = this.answeredPose && 0 === (tU & xU.Ab.Held);
        let dU;
        try {
          dU = this.answer(UU, uU, FU, tU, aU, gU), this.threw = !1
        } catch (AU) {
          this.options.reportError(AU);
          dU = !this.threw && this.answeredPose && !NU ? this.sendLastPose() : xU.qb.None, this.threw = !0
        }
        return this.answeredPose = dU !== xU.qb.None, this.holding = this.answeredPose && !NU, null === (pU = (nU = this.options).showFacing) || void 0 === pU || pU.call(nU, this.holding ? this.facing : null), dU
      }
      holdsView() {
        return this.holding
      }
      answer(UU, uU, FU, tU, aU, gU) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          fo: pU
        } = this;
        pU.readView();
        if (0 !== (tU & xU.Ab.Held) || pU.setViewHeading((0, QU.t)(pU.bodyHeading)), void 0 !== this.pending) {
          const UU = this.pending;
          this.pending = void 0, this.director.setSettings(UU), this.syncShownSettings()
        }
        this.readLook((0, MU.f)(uU), (0, MU.f)(FU), tU, (0, MU.f)(aU), (0, MU.f)(gU));
        const nU = this.director.update(UU / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !nU) return xU.qb.None;
        const NU = this.lastPose;
        return (0, kU.g)(nU.position, NU.position), NU.heading = (0, QU.t)(nU.heading), NU.pitch = (0, QU.j)(nU.pitch), NU.fovRadians = (0, jU.p)(nU.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return xU.qb.Pose;
        switch (this.facing) {
          case "camera":
            return xU.qb.FaceCamera;
          case "cursor":
            return xU.qb.FaceCursor;
          default:
            return xU.qb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: UU,
          heading: uU,
          pitch: FU,
          fovRadians: tU
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(UU[0], UU[1], UU[2], uU, FU, tU) ? xU.qb.None : this.lastAnswer
      }
      afterFrame(UU) {
        UU ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = lU, this.idle()
      }
      restart() {
        const UU = this.holding;
        this.idle(), this.holding = UU
      }
      idle() {
        var UU, uU;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new IU.e(this.fo), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (UU = (uU = this.options).showFacing) || void 0 === UU || UU.call(uU, null), this.setCentres(0)
      }
      syncShownSettings() {
        const UU = this.director.getSettings();
        if (UU === this.shownSettings) return;
        this.shownSettings = UU;
        const uU = (0, rU.e)(UU);
        this.facing = uU.facing, this.mouseTurns = uU.mouseTurns
      }
      readLook(UU, uU, FU, tU, aU) {
        const gU = this.look,
          pU = 0 !== (FU & xU.Ab.LookPointed);
        if (null === this.mouseTurns && !pU) return gU.uH = 0, gU.nH = 0, void(gU.pointedAt = void 0);
        let nU;
        pU && (this.pointedAt.heading = tU, this.pointedAt.pitch = aU, nU = this.pointedAt);
        const {
          fo: NU
        } = this;
        NU.setViewHeading((0, rU.d)(NU.getViewHeading(), UU, uU, nU, "look" === this.mouseTurns, gU))
      }
      writeCentres(UU) {
        const uU = this.next,
          FU = Math.min(UU.length, xU.Vd);
        for (let tU = 0; tU < FU; tU++)
          for (let FU = 0; FU < 3; FU++) uU[3 * tU + FU] = Math.floor(UU[tU][FU] / xU.F);
        this.setCentres(FU)
      }
      setCentres(UU) {
        const {
          ze: uU,
          next: FU
        } = this;
        let tU = UU === this.centresLen;
        for (let aU = 0; tU && aU < 3 * UU; aU++) tU = uU[aU] === FU[aU];
        tU || (uU.fill(0), uU.set(FU.subarray(0, 3 * UU)), this.centresLen = UU, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const UU = this.options.cmd();
        null !== UU && (0, xU.Wf)(UU, 0, this.ze, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var UU, uU, FU;
        return null !== (UU = null === (uU = (FU = this.options).screen) || void 0 === uU ? void 0 : uU.call(FU)) && void 0 !== UU ? UU : OU
      }
      hidden() {
        var UU;
        return (null !== (UU = this.options.isPageHidden) && void 0 !== UU ? UU : TU)()
      }
      now() {
        var UU, uU, FU;
        return null !== (UU = null === (uU = (FU = this.options).now) || void 0 === uU ? void 0 : uU.call(FU)) && void 0 !== UU ? UU : performance.now()
      }
    }
    var mU = FU(42473),
      wU = FU(39359);
    const YU = xU.F * xU.F * xU.F,
      VU = Math.log2(xU.F),
      DU = xU.F - 1,
      Uu = 65535,
      uu = xU.T.BYTES / 4,
      Fu = new Uint16Array(YU);

    function tu(UU, uU, FU) {
      return UU * xU.F * xU.F + uU * xU.F + FU
    }
    class au {
      constructor(UU) {
        this.chunk = UU
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(UU, uU, FU) {
        return tu(UU, uU, FU)
      }
    }
    class gu {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class pu {
      constructor(UU, uU, FU, tU) {
        this.table = UU, this.slot = uU, this.generation = FU, this.epoch = tU, this.NK = new au(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Fu, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get bL() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get gx() {
        const UU = this.gameVoxels(),
          uU = this.layers ??= new Uint16Array(xU.F);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let FU = 0; 0 !== this.staleLayers; FU++) {
          const tU = 1 << FU;
          0 !== (this.staleLayers & tU) && (this.staleLayers &= ~tU, uU[FU] = nu(UU, FU))
        }
        return uU
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const UU = this.voxelData(),
          uU = this.writes;
        if (null === uU || 0 === uU.ids.size) return UU;
        if (uU.from !== UU) {
          const FU = uU.patched ??= new Uint16Array(YU);
          FU.set(UU);
          for (const [UU, tU] of uU.ids) FU[UU] = tU;
          uU.from = UU
        }
        return uU.patched
      }
      written(UU) {
        var uU;
        return null === (uU = this.writes) || void 0 === uU ? void 0 : uU.ids.get(UU)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(UU, uU, FU) {
        const tU = this.writes ??= new gu;
        tU.ids.set(UU, uU), FU && tU.cleared.add(UU), null !== tU.from && (tU.patched[UU] = uU);
        const aU = 1 << (UU >> VU & DU);
        tU.layers |= aU, this.staleLayers |= aU, this.writeCount++
      }
      clearWrites() {
        const UU = this.writes;
        null !== UU && (this.staleLayers |= UU.layers, UU.ids.clear(), UU.cleared.clear(), UU.layers = 0, UU.from = null)
      }
      dataCleared(UU) {
        var uU;
        return !0 === (null === (uU = this.writes) || void 0 === uU ? void 0 : uU.cleared.has(UU))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const UU = this.table.slotWords(),
          uU = this.slot * uu;
        if (this.epoch !== this.table.epoch || uU + uu > UU.length || 0 === UU[uU + 3] || UU[uU + 2] !== this.generation) return this.data = Fu, this.dataPtr = 0, Fu;
        this.version = UU[uU + 1];
        const FU = UU[uU + 0],
          tU = UU.buffer;
        return FU === this.dataPtr && tU === this.dataBuffer || (this.dataPtr = FU, this.dataBuffer = tU, this.data = this.table.voxelsAt(tU, FU)), this.data
      }
    }

    function nu(UU, uU) {
      const FU = UU[uU * xU.F];
      for (let tU = 0; tU < xU.F; tU++) {
        const aU = tu(tU, uU, 0);
        for (let uU = 0; uU < xU.F; uU++)
          if (UU[aU + uU] !== FU) return Uu
      }
      return FU
    }
    const Nu = new Uint32Array(0);

    function du(UU, uU, FU) {
      return tu(UU & DU, uU & DU, FU & DU)
    }
    class Au {
      constructor(UU, uU) {
        this.memory = UU, this.apiView = uU, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Nu, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Nu, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(UU, uU, FU, tU, aU, gU) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, gU === xU.W.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (gU !== xU.W.Stored && gU !== xU.W.Unloaded) throw new KU.b(`ChunkSlot flags ${gU}`);
        const pU = (0, wU.c)(UU, uU, FU);
        if (pU < 0) return;
        if (gU === xU.W.Unloaded) return void this.chunks.delete(pU);
        const nU = this.chunks.get(pU);
        (null === nU || void 0 === nU ? void 0 : nU.slot) === tU && nU.generation === aU || this.chunks.set(pU, new pu(this, tU, aU, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const UU = this.apiView(),
          uU = xU.x.chunkSlotsPtr(UU, 0),
          FU = xU.x.chunkSlotsLen(UU, 0);
        uU === this.slotsPtr && FU === this.slotsLen || (this.slotsPtr = uU, this.slotsLen = FU, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const UU = this.apiView(),
          uU = xU.x.walkThroughPtr(UU, 0),
          FU = xU.x.walkThroughLen(UU, 0);
        uU === this.walkPtr && FU === this.walkLen || (this.walkPtr = uU, this.walkLen = FU, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const UU of this.written) UU.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const UU = this.memory().buffer;
        var uU;
        UU !== this.slotsBuffer && (this.slotsBuffer = UU, this.slots = null !== (uU = (0, KU.o)(Uint32Array, UU, this.slotsPtr, this.slotsLen * uu, "the chunk directory")) && void 0 !== uU ? uU : Nu);
        return this.slots
      }
      voxelsAt(UU, uU) {
        try {
          var FU;
          return null !== (FU = (0, KU.o)(Uint16Array, UU, uU, YU, "a chunk's voxels")) && void 0 !== FU ? FU : Fu
        } catch (tU) {
          if (!(tU instanceof KU.b)) throw tU;
          return this.corruption ??= tU, Fu
        }
      }
      chunk(UU, uU, FU) {
        var tU;
        return null !== (tU = this.chunks.get((0, wU.c)(UU, uU, FU))) && void 0 !== tU ? tU : null
      }
      isLoaded(UU, uU, FU) {
        return void 0 !== this.chunkAt(Math.floor(UU), Math.floor(uU), Math.floor(FU))
      }
      iA(UU, uU, FU) {
        var tU;
        const aU = Math.floor(UU),
          gU = Math.floor(uU),
          pU = Math.floor(FU),
          nU = this.chunkAt(aU, gU, pU);
        if (!nU) return 0;
        const NU = du(aU, gU, pU);
        return null !== (tU = nU.written(NU)) && void 0 !== tU ? tU : nU.voxelData()[NU]
      }
      setOverlay(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gU = this.chunkAt(UU, uU, FU);
        return !!gU && (gU.hasWrites() || this.written.push(gU), gU.write(du(UU, uU, FU), tU, aU), !0)
      }
      version(UU, uU, FU) {
        var tU, aU;
        return null !== (tU = null === (aU = this.chunks.get((0, wU.c)(UU, uU, FU))) || void 0 === aU ? void 0 : aU.bL) && void 0 !== tU ? tU : null
      }
      scan(UU, uU, FU, tU, aU, gU, pU, nU) {
        const NU = xU.F;
        let dU = 0;
        for (let AU = Math.floor(uU / NU); AU * NU < aU; AU++) {
          const oU = AU * NU,
            WU = Math.min(aU - oU, NU);
          for (let aU = Math.floor(UU / NU); aU * NU < tU; aU++) {
            const KU = aU * NU,
              xU = Math.min(tU - KU, NU);
            for (let tU = Math.floor(FU / NU); tU * NU < gU; tU++) {
              const LU = this.chunks.get((0, wU.c)(aU, AU, tU));
              if (!LU) continue;
              const eU = tU * NU,
                bU = Math.max(FU - eU, 0),
                qU = Math.min(gU - eU, NU),
                CU = LU.gx,
                vU = LU.gameVoxels();
              for (let FU = Math.max(uU - oU, 0); FU < WU; FU++) {
                const uU = CU[FU];
                if (uU === Uu || 0 !== pU[uU]) {
                  dU++;
                  for (let uU = Math.max(UU - KU, 0); uU < xU; uU++) {
                    const UU = tu(uU, FU, 0);
                    for (let tU = bU; tU < qU; tU++) {
                      const aU = vU[UU + tU];
                      0 !== pU[aU] && nU.push(KU + uU, oU + FU, eU + tU, aU)
                    }
                  }
                }
              }
            }
          }
        }
        return dU
      }
      columnTops(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        (0, mU.e)(((UU, uU, FU) => {
          var tU;
          return null !== (tU = this.chunks.get((0, wU.c)(UU, uU, FU))) && void 0 !== tU ? tU : null
        }), Uu, UU, uU, FU, tU, aU, gU, pU, nU, NU)
      }
      dataCleared(UU, uU, FU) {
        var tU;
        const aU = Math.floor(UU),
          gU = Math.floor(uU),
          pU = Math.floor(FU);
        return !0 === (null === (tU = this.chunkAt(aU, gU, pU)) || void 0 === tU ? void 0 : tU.dataCleared(du(aU, gU, pU)))
      }
      isWalkThrough(UU) {
        if (!Number.isInteger(UU) || UU < 0 || UU > 65535) return !1;
        const uU = this.walkWords(),
          FU = UU >>> 5;
        return FU < uU.length && 1 === (uU[FU] >>> (31 & UU) & 1)
      }
      walkWords() {
        const UU = this.memory().buffer;
        var uU;
        UU !== this.walkBuffer && (this.walkBuffer = UU, this.walk = null !== (uU = (0, KU.o)(Uint32Array, UU, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== uU ? uU : Nu);
        return this.walk
      }
      chunkAt(UU, uU, FU) {
        if ((0 | UU) !== UU || (0 | uU) !== uU || (0 | FU) !== FU) return;
        const tU = (0, wU.c)(UU >> VU, uU >> VU, FU >> VU);
        return tU !== this.lastKey && (this.lastKey = tU, this.lastChunk = this.chunks.get(tU)), this.lastChunk
      }
    }
    var ou = FU(41845),
      Wu = FU(41137),
      Ku = FU(41553),
      xu = FU(39715),
      Lu = FU(39997),
      eu = FU(36680),
      bu = FU(42480),
      qu = FU(42489),
      Cu = FU(221);
    const vu = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      iu = [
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
      su = iu.map((UU => {
        let [uU] = UU;
        return uU
      })),
      Gu = Uint8Array.from(iu, (UU => {
        let [, uU] = UU;
        return uU
      })),
      Pu = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      hu = 8,
      Eu = [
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
    var yu = FU(39653),
      cu = FU(39676),
      zu = FU(4437),
      Ju = FU(39706),
      Su = FU(42338),
      Zu = FU(39672),
      ju = FU(281);
    class Qu {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ju.e;
        this.sound = UU, this.onError = uU, this.idle = FU, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = UU => {
          this.cancelIdle = null;
          try {
            if (UU.timeRemaining() >= 1) {
              let UU = this.queue.shift();
              for (; void 0 !== UU && !this.load(UU);) UU = this.queue.shift()
            }
          } catch (uU) {
            this.onError(uU)
          } finally {
            this.schedule()
          }
        }
      }
      preload(UU) {
        const uU = [...UU].sort(((UU, uU) => UU - uU));
        for (const FU of uU) this.asked.has(FU) || (this.asked.add(FU), this.queue.push(FU));
        this.schedule()
      }
      cancel() {
        var UU;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(UU) {
        const uU = this.sound(UU, !1),
          FU = this.sound(UU, !0),
          [tU, aU] = "unloaded" === uU.state() && "unloaded" !== FU.state() ? [FU, uU] : [uU, FU],
          gU = this.gen,
          pU = () => {
            try {
              gU === this.gen && "unloaded" === aU.state() && aU.load()
            } catch (UU) {
              this.onError(UU)
            }
          },
          nU = tU.state();
        return "unloaded" === nU ? (tU.once("load", pU), tU.load(), !0) : "unloaded" === aU.state() && ("loading" === nU ? (tU.once("load", pU), !1) : (aU.load(), !0))
      }
    }
    var ru = FU(44550);

    function Iu(UU) {
      var uU;
      const FU = function(UU) {
        let uU = 0,
          FU = su.length;
        for (; uU < FU;) {
          const tU = uU + FU >>> 1;
          su[tU] < UU ? uU = tU + 1 : FU = tU
        }
        return uU
      }(UU);
      if ("" === UU || null === (uU = su[FU]) || void 0 === uU || !uU.startsWith(UU)) return null;
      if (su[FU] === UU) return [FU, 1];
      let tU = FU + 1;
      for (; tU < su.length && su[tU].startsWith(UU);) tU++;
      return [FU, tU - FU]
    }

    function ku(UU) {
      let [uU, FU] = UU, tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === FU ? uU : uU + Math.floor(tU() * FU)
    }

    function Bu(UU) {
      for (const uU of Eu)
        if (uU[0] <= UU && UU < uU[0] + uU[1]) return uU;
      return null
    }

    function Mu(UU) {
      const uU = [];
      for (const FU of UU) {
        const UU = Iu(FU);
        if (null !== UU)
          for (let FU = UU[0]; FU < UU[0] + UU[1]; FU++) uU.push(FU)
      }
      return uU
    }

    function Xu(UU) {
      const uU = [];
      for (let FU = 0; FU < Gu.length; FU++) Gu[FU] === UU && uU.push(FU);
      return uU
    }
    const Ru = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      fu = Cu.e.Eb * Cu.e.playerEyeToHeightRatio,
      lu = [0, 0, -1, 0, 1, 0],
      Ou = vu.indexOf("note");

    function Tu(UU) {
      return UU >= 0 ? Math.min(1, UU) : 0
    }
    class Hu {
      constructor(UU, uU, FU, tU, aU) {
        this.group = UU, this.loudness = uU, this.startMs = FU, this.howl = tU, this.host = aU, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const UU = this.host.alive(this.id);
        return UU ? 1e3 * this.howl.duration(this.id) / UU.rate : 0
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
    class mu {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tU = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = UU, this.listener = uU, this.now = FU, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Zu.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: UU => this.aliveVoice(UU),
          started: UU => this.started.has(UU),
          drop: UU => {
            var uU;
            null === (uU = this.live.get(UU)) || void 0 === uU || uU.howl.stop(UU), this.forget(UU)
          }
        }, this.handlers = {
          playSound: (UU, uU, FU, tU, aU, gU, pU, nU, NU) => {
            if (tU >= su.length) return;
            const dU = 0 !== (aU & xU.ke.Loop);
            (0, zu.q)("audio") && su[tU].startsWith("water") && (0, zu.l)("audio", `water: play ${su[tU]} volume ${pU.toFixed(2)}${dU?" loop":""}${aU&xU.ke.TwoD?"":" spatial (not the local player's)"}`), aU & xU.ke.TwoD ? this.start(tU, !1, pU, gU, nU, dU, Bu(tU)) : this.startSpatial(tU, pU, gU, nU, dU, UU, uU, FU, NU, this.earDistSq(UU, uU, FU), Bu(tU))
          },
          soundPos: (UU, uU, FU, tU) => {
            const aU = this.core.get(tU);
            var gU;
            void 0 !== aU && (null === (gU = this.live.get(aU)) || void 0 === gU || gU.howl.pos(FU, uU, UU, aU))
          },
          soundSet: (UU, uU, FU, tU) => {
            const aU = this.core.get(UU),
              gU = void 0 === aU ? void 0 : this.live.get(aU);
            void 0 !== aU && gU && (this.setRel(aU, uU), gU.rate = FU, gU.howl.rate(FU, aU), gU.spatial && gU.howl.pannerAttr({
              refDistance: tU
            }, aU))
          },
          soundFade: (UU, uU, FU, tU) => {
            const aU = this.core.get(UU);
            void 0 !== aU && this.fade(aU, uU, FU, 0 !== (tU & xU.ge.StopAfter))
          },
          soundStop: UU => {
            const uU = this.core.get(UU);
            var FU;
            void 0 !== uU && (null === (FU = this.live.get(uU)) || void 0 === FU || FU.howl.stop(uU), this.forget(uU))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Qu(((UU, uU) => this.howl(UU, uU)), (UU => {
          this.errors++, console.error("Audio preload failed", UU)
        }), tU)
      }
      preload(UU) {
        this.loader.preload(UU)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let UU = 0; UU < su.length; UU++) {
          if (cu.c.has(vu[Gu[UU]])) continue;
          const uU = [];
          for (const FU of [!1, !0]) {
            const tU = wu(UU, FU),
              aU = this.howls.get(tU);
            void 0 !== aU && "loading" !== aU.state() && uU.push({
              key: tU,
              howl: aU
            })
          }
          if (uU.some((UU => {
              let {
                howl: uU
              } = UU;
              return "loaded" === uU.state()
            })))
            for (const {
                key: UU,
                howl: FU
              }
              of uU) this.howls.delete(UU), "loaded" === FU.state() ? (0, yu.c)(FU) : FU.unload()
        }
      }
      onAudioEvent(UU, uU, FU, tU) {
        if (UU < xU.s.PlaySound || UU > xU.s.SoundReset) return !1;
        try {
          return (0, xU.re)(UU, uU, FU, tU, this.handlers)
        } catch (aU) {
          return this.errors++, console.error("Audio event failed", aU), !0
        }
      }
      applyListener(UU) {
        const uU = 0 !== xU.y.underwater(UU, 0);
        uU !== this.underwater && (this.underwater = uU, this.listener.muffle(uU));
        const FU = 0 !== xU.y.waterNear(UU, 0);
        if (FU !== this.waterNear && (this.waterNear = FU, FU)) try {
          for (const UU of Mu([Su.c])) {
            const uU = this.howl(UU, !1);
            "unloaded" === uU.state() && uU.load()
          }
        } catch (gU) {
          this.errors++, console.error("Audio preload failed", gU)
        }
        const tU = this.nextPose;
        for (let pU = 0; pU < 3; pU++) tU[2 - pU] = xU.y.listener(UU, 0, pU), tU[5 - pU] = xU.y.forward(UU, 0, pU), tU[8 - pU] = xU.y.up(UU, 0, pU);
        0 === tU[3] && 0 === tU[4] && 0 === tU[5] && tU.set(this.posed ? this.pose.subarray(3) : lu, 3);
        for (let pU = 0; pU < 9; pU++)
          if (!Number.isFinite(tU[pU])) return;
        const aU = this.pose;
        if (this.posed) {
          let UU = !0;
          for (let uU = 0; uU < 9 && UU; uU++) UU = tU[uU] === aU[uU];
          if (UU) return
        }
        this.listener.apply(tU) && (aU.set(tU), this.posed = !0)
      }
      playGame(UU, uU, FU, tU, aU, gU, pU) {
        const nU = Iu(UU);
        if (null === nU) return ru.b;
        const NU = ku(nU),
          dU = nU[1] > 1 ? nU : null;
        if (!FU) {
          const {
            howl: UU,
            id: FU
          } = this.start(NU, !1, uU, 0, 1, pU, dU);
          return this.gameSound(UU, FU, !1)
        }
        const AU = FU[0],
          oU = FU[1] + fu,
          WU = FU[2];
        if (!Number.isFinite(AU) || !Number.isFinite(oU) || !Number.isFinite(WU)) return ru.b;
        let KU;
        if (tU) {
          const UU = AU - tU[0],
            uU = oU - tU[1],
            FU = WU - tU[2];
          if (KU = UU * UU + uU * uU + FU * FU, KU > aU * aU) return ru.b
        } else KU = this.earDistSq(AU, oU, WU);
        const xU = this.startSpatial(NU, uU, 0, 1, pU, AU, oU, WU, gU, KU, dU);
        return xU ? this.gameSound(xU.howl, xU.id, !0) : ru.b
      }
      setMaster(UU, uU) {
        this.level = Tu(UU);
        const FU = uU ? this.level : 0;
        if (FU !== this.master) {
          this.master = FU;
          for (const [UU, uU] of this.live) uU.fadeMs = 0, uU.gain = uU.rel * this.master, uU.howl.volume(uU.gain, UU)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const uU of [...this.core.values()]) {
          var UU;
          null === (UU = this.live.get(uU)) || void 0 === UU || UU.howl.stop(uU)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [UU, uU] of [...this.live]) uU.howl.stop(UU), this.forget(UU);
        this.core.clear()
      }
      gameSound(UU, uU, FU) {
        const tU = {
          stop: () => (this.live.has(uU) && UU.stop(uU), tU),
          fade: (UU, FU, aU) => {
            var gU, pU;
            const nU = this.level > 0 ? FU / this.level : FU > 0 && null !== (gU = null === (pU = this.live.get(uU)) || void 0 === pU ? void 0 : pU.rel) && void 0 !== gU ? gU : 0;
            return this.fade(uU, nU, aU, !1), tU
          },
          rate: FU => {
            const aU = this.live.get(uU);
            return aU && (aU.rate = function(UU) {
              return UU > 0 && UU < 1 / 0 ? UU : 1
            }(FU), UU.rate(aU.rate, uU)), tU
          },
          getVolume: () => {
            var UU, FU;
            return (null !== (UU = null === (FU = this.live.get(uU)) || void 0 === FU ? void 0 : FU.rel) && void 0 !== UU ? UU : 0) * this.level
          },
          getRelativeVolume: () => {
            var UU, FU;
            return null !== (UU = null === (FU = this.live.get(uU)) || void 0 === FU ? void 0 : FU.rel) && void 0 !== UU ? UU : 0
          },
          setRelativeVolume: UU => (this.setRel(uU, UU), tU),
          setPannerAttr: aU => {
            if (FU && this.live.has(uU)) {
              const FU = {
                ...Ru,
                refDistance: xu.g
              };
              for (const [UU, uU] of Object.entries(aU)) "number" !== typeof uU && "string" !== typeof uU || (FU[UU] = uU);
              UU.pannerAttr({
                coneOuterAngle: FU.coneOuterAngle
              }, uU), UU.pannerAttr(FU, uU)
            }
            return tU
          },
          setPosition: aU => (FU && this.live.has(uU) && Number.isFinite(aU[0] + aU[1] + aU[2]) && UU.pos(aU[2], aU[1], aU[0], uU), tU)
        };
        return tU
      }
      startSpatial(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
        const oU = this.howl(UU, !0);
        let WU = null;
        if (!aU) {
          if (this.failed.has(oU)) return null;
          const FU = Gu[UU] === Ou ? null : (0, Zu.i)(su[UU]),
            tU = (0, Zu.f)(Tu(uU), Math.sqrt(dU), NU);
          if (WU = new Hu(FU, tU, this.now(), oU, this.voiceHost), !this.voices.admit(WU)) return null
        }
        const KU = this.start(UU, !0, uU, FU, tU, aU, AU);
        return WU && (WU.id = KU.id, WU.direct = "loaded" === oU.state() && !oU._playLock), oU.pannerAttr({
          coneOuterAngle: 360
        }, KU.id), oU.pannerAttr({
          ...Ru,
          refDistance: NU
        }, KU.id), oU.pos(nU, pU, gU, KU.id), !aU && this.posed && (0, Ju.k)() && (0, Ju.g)(vu[Gu[UU]], su[UU], gU - this.pose[2], nU - this.pose[0]), KU
      }
      aliveVoice(UU) {
        const uU = this.live.get(UU);
        if (!uU) return;
        const FU = uU.howl._soundById(UU);
        if (FU && !FU._ended) return uU;
        this.forget(UU)
      }
      earDistSq(UU, uU, FU) {
        if (!this.posed) return 0;
        const tU = UU - this.pose[2],
          aU = uU - this.pose[1],
          gU = FU - this.pose[0];
        return tU * tU + aU * aU + gU * gU
      }
      start(UU, uU, FU, tU, aU, gU, pU) {
        const nU = Tu(FU),
          NU = this.howl(UU, uU);
        "unloaded" === NU.state() && (NU.load(), null !== pU && this.loadPick(pU, uU));
        const dU = NU.play(yu.b),
          AU = nU * this.master;
        return NU.volume(AU, dU), this.live.set(dU, {
          howl: NU,
          rel: nU,
          gain: AU,
          fadeFrom: AU,
          fadeAt: 0,
          fadeMs: 0,
          rate: aU,
          handle: tU,
          spatial: uU,
          stopTimer: void 0
        }), 0 !== tU && this.core.set(tU, dU), 1 !== aU && NU.rate(aU, dU), gU && NU.loop(!0, dU), {
          howl: NU,
          id: dU
        }
      }
      loadPick(UU, uU) {
        let [FU, tU] = UU;
        for (let gU = FU; gU < FU + tU; gU++) {
          var aU;
          const UU = this.howl(gU, uU);
          "unloaded" === UU.state() && "loading" !== (null === (aU = this.howls.get(wu(gU, !uU))) || void 0 === aU ? void 0 : aU.state()) && UU.load()
        }
      }
      howl(UU, uU) {
        const FU = wu(UU, uU);
        let tU = this.howls.get(FU);
        if (!tU) {
          const aU = this.createHowl(su[UU], uU);
          aU.on("end", (UU => {
            aU.loop(UU) || this.forget(UU)
          })), aU.on("stop", (UU => {
            this.forget(UU)
          })), aU.on("play", (UU => {
            this.live.has(UU) && this.started.add(UU)
          })), aU.on("loaderror", (UU => {
            if ("loaded" !== aU.state()) {
              this.failed.add(aU);
              for (const [UU, uU] of this.live) uU.howl === aU && this.forget(UU)
            } else "number" === typeof UU && this.forget(UU)
          })), this.howls.set(FU, aU), tU = aU
        }
        return tU
      }
      setRel(UU, uU) {
        const FU = this.live.get(UU);
        FU && (Yu(FU), FU.fadeMs = 0, FU.rel = Tu(uU), FU.gain = FU.rel * this.master, FU.howl.volume(FU.gain, UU))
      }
      fade(UU, uU, FU, tU) {
        const aU = this.live.get(UU);
        if (!aU) return;
        Yu(aU);
        const {
          howl: gU
        } = aU, pU = this.gainNow(aU);
        aU.rel = Tu(uU), aU.gain = aU.rel * this.master;
        const nU = FU > 0 ? Math.min(FU, 65535) : 0,
          NU = 0 === nU || pU === aU.gain;
        aU.fadeMs = NU ? 0 : nU, NU ? gU.volume(aU.gain, UU) : (aU.fadeFrom = pU, aU.fadeAt = this.now(), gU.fade(pU, aU.gain, nU, UU)), tU && (NU ? gU.stop(UU) : aU.stopTimer = setTimeout((() => {
          aU.stopTimer = void 0, gU.stop(UU)
        }), nU))
      }
      gainNow(UU) {
        if (UU.fadeMs > 0) {
          const uU = (this.now() - UU.fadeAt) / UU.fadeMs;
          if (uU < 1) return UU.fadeFrom + (UU.gain - UU.fadeFrom) * Math.max(0, uU);
          UU.fadeMs = 0
        }
        return UU.gain
      }
      forget(UU) {
        this.started.delete(UU);
        const uU = this.live.get(UU);
        uU && (Yu(uU), this.live.delete(UU), 0 !== uU.handle && this.core.get(uU.handle) === UU && this.core.delete(uU.handle))
      }
    }

    function wu(UU, uU) {
      return 2 * UU + (uU ? 1 : 0)
    }

    function Yu(UU) {
      void 0 !== UU.stopTimer && (clearTimeout(UU.stopTimer), UU.stopTimer = void 0)
    }
    var Vu = FU(44398),
      Du = FU(42493);
    class UF {
      constructor(UU, uU, FU, tU) {
        this.key = UU, this.model = uU, this.host = tU, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.qNU = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Rx = !1, this.capacity = Math.max(1, Math.ceil(FU)), this.records = new Float32Array(this.capacity * ou.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * xU.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(tU.cmd())
      }
      setOrigin(UU, uU, FU) {
        this.origin[0] = UU, this.origin[1] = uU, this.origin[2] = FU
      }
      markDirty(UU) {
        !this.Rx && UU >= 0 && UU < this.capacity && UU < xU.wc.Max && this.NL(UU, UU + 1)
      }
      commit(UU) {
        if (this.Rx) return;
        (UU = Math.min(Math.max(Math.floor(UU), 0), this.capacity, xU.wc.Max)) > this.count && this.NL(this.count, UU), this.count = UU;
        const {
          origin: uU,
          sentOrigin: FU,
          dirtyList: tU
        } = this, aU = this.qNU !== UU, gU = FU[0] !== uU[0] || FU[1] !== uU[1] || FU[2] !== uU[2];
        if (0 === tU.length && !aU && !gU) return;
        const pU = this.host.cmd();
        if (!pU || !this.make(pU)) return;
        const nU = tU.length,
          {
            records: NU,
            tailView: dU
          } = this;
        for (let AU = 0; AU < nU; AU++) {
          const UU = tU[AU],
            uU = UU * ou.b,
            FU = AU * xU.wc.Bytes,
            aU = 0 !== NU[uU + ou.c] ? xU.wc.Hidden : 0;
          dU.setUint32(FU, (UU | aU) >>> 0, !0), dU.setFloat32(FU + 4, NU[uU], !0), dU.setFloat32(FU + 8, NU[uU + 1], !0), dU.setFloat32(FU + 12, NU[uU + 2], !0)
        }
        if ((0, xU.af)(pU, 0, this.key, UU, uU, nU, this.tailOf(nU))) {
          for (let UU = 0; UU < nU; UU++) this.isDirty[tU[UU]] = 0;
          tU.length = 0, this.qNU = UU, FU[0] = uU[0], FU[1] = uU[1], FU[2] = uU[2]
        }
      }
      grow(UU) {
        (UU = Math.ceil(UU)) <= this.capacity || this.Rx || (this.records = (0, Du.c)(this.records, new Float32Array(UU * ou.b)), this.isDirty = (0, Du.c)(this.isDirty, new Uint8Array(UU)), this.tail = new Uint8Array(UU * xU.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = UU)
      }
      dispose() {
        this.Rx || (this.Rx = !0, this.host.Rx(this, this.made ? this.key : null))
      }
      make(UU) {
        if (!this.made && UU) {
          const {
            item: uU,
            scale: FU,
            yaw: tU
          } = this.model;
          this.made = (0, xU.ff)(UU, 0, this.key, uU, FU, tU)
        }
        return this.made
      }
      tailOf(UU) {
        const uU = UU * xU.wc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === uU || (this.tailCut = this.tail.subarray(0, uU)), this.tailCut
      }
      NL(UU, uU) {
        const {
          dirtyList: FU,
          isDirty: tU
        } = this;
        for (let aU = UU; aU < uU; aU++) 0 === tU[aU] && (tU[aU] = 1, FU.push(aU))
      }
    }
    var uF = FU(717),
      FF = FU(45623);
    const tF = new TextEncoder,
      aF = new Uint8Array(0),
      gF = [0, 0, 0];
    class pF {
      constructor(UU, uU) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: UU,
          serverId: uU,
          owes: UU => {
            this.owing.add(UU)
          },
          settled: (UU, uU) => {
            this.owing.delete(UU), uU && this.live.delete(UU)
          }
        }
      }
      create(UU, uU) {
        return FU = UU, uF.q.includes(FU) ? this.add({
          lifeform: AU.n.indexOf(UU)
        }, uU) : null;
        var FU
      }
      createCosmetic(UU, uU) {
        const FU = FF.COSMETIC_MODEL_KEYS.get(UU);
        return void 0 === FU ? null : this.add({
          attachment: FU
        }, uU)
      }
      add(UU, uU) {
        const FU = new nF(++this.keys, UU, uU, this.host);
        return this.live.add(FU), FU
      }
      disposeAll() {
        for (const UU of [...this.live]) UU.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const UU = this.host.cmd();
        for (const uU of this.owing)
          if (!uU.sync(UU)) return
      }
    }
    class nF {
      constructor(UU, uU, FU, tU) {
        this.key = UU, this.source = uU, this.scale = FU, this.host = tU, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = aF, this.perch = null, this.owed = 1, this.Rx = !1, this.sync()
      }
      setPose(UU, uU) {
        this.Rx || (this.feet[0] = UU[0], this.feet[1] = UU[1], this.feet[2] = UU[2], this.yaw = uU, this.owed |= 2, this.sync())
      }
      setVisible(UU) {
        this.Rx || UU === this.visible || (this.visible = UU, this.owed |= 4, this.sync())
      }
      setClip(UU) {
        this.Rx || UU === this.clip || (this.clip = UU, this.clipBytes = null === UU ? aF : tF.encode(UU), this.owed |= 16, this.sync())
      }
      setPerch(UU) {
        this.Rx || (this.perch = UU, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Rx || (this.Rx = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(UU) ? (this.host.settled(this, this.Rx), !0) : (this.host.owes(this), !1)
      }
      write(UU) {
        if (!UU) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, xU.lf)(UU, 0, this.key, this.source.lifeform, this.scale) : (0, xU.Fe)(UU, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: uU,
          perch: FU
        } = this, tU = (2 & uU ? xU.Vc.Pose : 0) | (4 & uU ? xU.Vc.Visible : 0) | (16 & uU ? xU.Vc.Clip : 0) | (32 & uU ? xU.Vc.Perch : 0);
        if (0 !== tU) {
          var aU, gU;
          if (!(0, xU.kf)(UU, 0, this.key, tU, this.visible ? 1 : 0, FU ? 1 : 0, this.feet, this.yaw, FU ? this.host.serverId(FU.yU) : 0, null !== (aU = null === FU || void 0 === FU ? void 0 : FU.offset) && void 0 !== aU ? aU : gF, null !== (gU = null === FU || void 0 === FU ? void 0 : FU.yaw) && void 0 !== gU ? gU : 0, 16 & uU ? this.clipBytes : aF)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, xU.gf)(UU, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var NF = FU(44651);

    function dF(UU, uU, FU, tU) {
      return (0, NF.e)(), (0, xU._f)(UU, uU, FU, tU)
    }
    var AF = FU(44383),
      oF = FU(44658);
    const WF = [0, 0, 0],
      KF = [0, 0, 0],
      xF = [0, 0, 0],
      LF = [0, 0, 0],
      eF = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      bF = [0, 0, 0],
      qF = [0, 0],
      CF = [1, 1, 1],
      vF = 1 / 3;
    const iF = Wu.f;

    function sF(UU) {
      const uU = Wu.e[UU],
        FU = uU && Wu.f[uU.mainMultiblock];
      return FU && {
        main: FU,
        x: uU.compX,
        y: uU.compY,
        z: uU.compZ
      }
    }

    function GF(UU) {
      if (null === UU || void 0 === UU) return xU.bd;
      const uU = +UU;
      return Number.isInteger(uU) && uU >= -2147483648 && uU <= 2147483647 && String(uU) === String(UU) ? uU : xU.bd
    }

    function PF(UU, uU, FU) {
      return (0, xU.gg)(UU, 0, uU, null !== FU && void 0 !== FU ? FU : Number.NaN)
    }
    class hF {
      constructor(UU) {
        this.deps = UU, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new pF((() => this.deps.cmd()), GF), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new bu.c((UU => {
          const uU = this.deps.sendCmd();
          null !== uU && dF(uU, 0, AF.e.GameCodeMessage, (0, BU.g)((0, AF.E)(UU)))
        }), (() => this.deps.connectionSuspended()), bu.e), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Rx: (UU, uU) => {
            this.livePools.delete(UU), null !== uU && (this.owedFrees.push(uU), this.flushOwed())
          }
        }, this.api = UU.api, this.live = UU.live, this.chunks = UU.chunks, this.items = UU.items, this.tables = UU.tables
      }
      isLocal(UU) {
        return null !== UU && void 0 !== UU && +UU === this.api.localId
      }
      assertLocal(UU, uU) {
        if (!this.isLocal(UU)) throw new Error(`Attempted to ${uU} for a player that is not the local player`)
      }
      mC(UU) {
        const uU = this.api.mC(UU);
        if (!uU) throw new Error(`Entity ${UU} has no replicated position`);
        return uU
      }
      checkValid(UU) {
        return !!this.deps.isSessionLive() && (null === UU || void 0 === UU || this.api.checkValid(UU))
      }
      isAlive(UU) {
        return !1 !== this.api.isAlive(UU)
      }
      getItemStat(UU, uU, FU) {
        return this.isLocal(UU) || null !== UU && "Player" === this.api.getEntityType(UU) ? this.tables.getItemStat(uU, FU) : this.tables.getDefaultItemStat(uU, FU)
      }
      getClientOption(UU, uU) {
        return this.assertLocal(UU, "get a client option"), this.tables.getClientOption(uU)
      }
      openShop(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(UU, "open shop"), pU.h.ao("showShopFromServer", {
          toggle: uU,
          ht: FU
        }, !0)
      }
      sendMessage(UU, uU, FU) {
        this.assertLocal(UU, "send a message");
        const tU = "string" === typeof uU ? [{
          str: uU,
          style: FU
        }] : uU;
        pU.h.ao("chat", {
          content: tU
        }, !0)
      }
      getEntityType(UU) {
        return this.api.getEntityType(UU)
      }
      getEntityName(UU) {
        const uU = GF(UU);
        return uU === xU.bd ? void 0 : (0, Vu.f)(this.api, uU)
      }
      hasEffect(UU, uU) {
        const FU = GF(UU);
        return FU !== xU.bd && (0, Vu.e)(this.api, FU, uU)
      }
      getMetaInfo(UU) {
        return this.tables.getMetaInfo(UU)
      }
      getPlayerDbId(UU) {
        return this.assertLocal(UU, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(UU, uU, FU) {
        if (!this.chunks.dataCleared(UU, uU, FU)) return (0, Vu.b)(this.api, UU, uU, FU)
      }
      gb(UU, uU, FU, tU) {
        this.setBlockId(UU, uU, FU, this.tables.getItemId(tU))
      }
      setOtherEntitySetting(UU, uU, FU, tU) {
        if (!this.isLocal(UU)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(xU.nd, FU)) throw new Error(`Unknown other-entity setting ${FU}`);
        const aU = xU.nd[FU],
          gU = GF(uU);
        if (gU === xU.bd || !this.deps.beforeWrite()) return;
        const pU = (0, BU.g)(tU);
        if (pU.length > 16384) throw new Error(`The other-entity setting ${FU}'s value is over 16384 bytes`);
        const nU = this.api.memoryView(Uint8Array, this.api.scratch(), pU.length, "set_other_entity_setting's value");
        nU && (nU.set(pU), this.api.queries.setOtherEntitySetting(gU, aU, pU.length))
      }
      getPositionView(UU) {
        return this.live.position(+UU)
      }
      readDrawnPosition(UU, uU) {
        return this.api.readDrawnPosition(GF(UU), uU)
      }
      getDrawnHeading(UU) {
        const uU = this.drawnEntity(UU);
        if (!uU) return null;
        if (1 === xU.wb.headingIsDrawn(uU, 0)) return xU.wb.heading(uU, 0);
        const FU = this.api.apiView;
        return this.isLocal(UU) && 0 === (xU.x.playerFlags(FU, 0) & xU.Md.FreeCam) ? xU.x.heading(FU, 0) : null
      }
      getDrawnEyeHeight(UU) {
        const uU = this.drawnEntity(UU),
          FU = uU ? xU.wb.eyeHeight(uU, 0) : 0;
        return FU > 0 ? FU : null
      }
      isArmourPartWorn(UU, uU) {
        const FU = this.drawnEntity(UU);
        return null !== FU && 0 !== (xU.wb.armourWorn(FU, 0) & 1 << AU.c.indexOf(uU))
      }
      drawnEntity(UU) {
        const uU = GF(UU);
        return uU === xU.bd || this.api.queries.directorEntity(uU) < xU.wb.BYTES ? null : this.api.scratchData(xU.wb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(UU) {
        const uU = GF(UU);
        return uU !== xU.bd && 1 === this.api.queries.entityDrawn(uU)
      }
      getPlayerIds() {
        return oF.g.ids()
      }
      getPlayerCosmetics(UU) {
        var uU;
        return null !== (uU = (0, oF.j)(UU)) && void 0 !== uU ? uU : null
      }
      getLocalPlayerMovement() {
        const UU = xU.x.playerFlags(this.api.apiView, 0);
        return 0 === (UU & xU.Md.Replay) && this.api.readDrawnPosition(this.api.localId, xF) ? {
          onGround: 0 !== (UU & xU.Md.OnGround),
          jumpHeld: 0 !== (UU & xU.Md.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, Ku.u)(this.deps.localPhysicsType())
      }
      kaU(UU) {
        return this.isLocal(UU) ? this.items.ld() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var UU, uU;
        return "Gun" === (null === (UU = this.aliveHeld()) || void 0 === UU || null === (uU = UU.typeObj) || void 0 === uU ? void 0 : uU.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.ld()
      }
      isCrosshairShown() {
        var UU, uU;
        const FU = (0, Lu.e)(tU.d.get("crosshairGameView"), tU.d.get("crosshairShownOverride"));
        if (null !== FU) return FU;
        const aU = null === (UU = this.aliveHeld()) || void 0 === UU ? void 0 : UU.typeObj,
          gU = "Gun" === (null === aU || void 0 === aU ? void 0 : aU.type),
          pU = gU || !0 === (null === aU || void 0 === aU ? void 0 : aU.showsAimingUi),
          nU = 0 === (xU.x.playerFlags(this.api.apiView, 0) & xU.Md.ZoomFirstPerson),
          NU = null !== (uU = this.tables.getClientOption("gunshotOrigin")) && void 0 !== uU ? uU : null;
        return (0, Lu.m)({
          gun: gU,
          aimable: pU
        }, nU, (0, eu.c)(), NU)
      }
      setCrosshairShown(UU) {
        tU.d.set({
          crosshairShownOverride: UU
        })
      }
      getInventoryFreeSlotCount(UU) {
        return this.isLocal(UU) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(UU) {
        return this.isLocal(UU) ? this.items.selectedSlot : null
      }
      getItemSlot(UU, uU) {
        return this.isLocal(UU) ? this.items.slot(uU) : null
      }
      swapInventorySlots(UU, uU) {
        return this.items.swap(UU, uU)
      }
      isPlayerCrouching(UU) {
        if (this.isLocal(UU)) return 0 !== (xU.x.playerFlags(this.api.apiView, 0) & xU.Md.Crouching);
        const uU = GF(UU);
        return uU !== xU.bd && 1 === this.api.queries.entityCrouching(uU)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (xU.x.playerFlags(this.api.apiView, 0) & xU.Md.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.qtU()
      }
      getActionRay() {
        const UU = this.api.apiView;
        for (let uU = 0; uU < 3; uU++) eF.origin[uU] = xU.x.QtU(UU, 0, uU), eF.direction[uU] = xU.x.actionDir(UU, 0, uU);
        return eF
      }
      canModifyBlockAt(UU, uU, FU) {
        return 1 === this.api.queries.canModify(UU, uU, FU)
      }
      isSolidToPlayerBlockId(UU) {
        return this.tables.isSolidBlockId(UU) && !this.chunks.isWalkThrough(UU)
      }
      blockNameToBlockId(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(UU, uU)
      }
      blockIdToBlockName(UU) {
        return this.tables.nameOfId(UU)
      }
      paU(UU, uU, FU, tU, aU) {
        return 1 === this.api.queries.terrainBlocked(tU, UU, uU, FU, GF(null !== aU && void 0 !== aU ? aU : null))
      }
      getChunkVersion(UU, uU, FU) {
        return this.chunks.version(UU, uU, FU)
      }
      scanBlocks(UU, uU, FU, tU, aU, gU, pU, nU) {
        return this.chunks.scan(UU, uU, FU, tU, aU, gU, pU, nU)
      }
      readColumnTops(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        this.chunks.columnTops(UU, uU, FU, tU, aU, gU, pU, nU, NU)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(UU, uU, FU) {
        return this.chunks.isLoaded(UU, uU, FU)
      }
      getBlockId(UU, uU, FU) {
        return this.chunks.iA(UU, uU, FU)
      }
      playSound(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(UU)) return null;
        const pU = this.playSoundFrom(uU, FU, aU, gU);
        return 1 === tU ? pU : pU.rate(tU)
      }
      preloadSounds(UU) {
        var uU, FU;
        null === (uU = (FU = this.deps).preloadSounds) || void 0 === uU || uU.call(FU, UU)
      }
      playSoundFrom(UU, uU, FU, tU) {
        var aU, gU;
        const pU = this.deps.playSound;
        if (!pU) return ru.b;
        const nU = null === FU || void 0 === FU ? void 0 : FU.lg,
          NU = null !== (aU = null === FU || void 0 === FU ? void 0 : FU.maxHearDist) && void 0 !== aU ? aU : xu.e,
          dU = null !== (gU = null === FU || void 0 === FU ? void 0 : FU.refDistance) && void 0 !== gU ? gU : xu.g;
        let AU = null;
        if (Array.isArray(nU)) WF[0] = nU[0], WF[1] = nU[1], WF[2] = nU[2], AU = WF;
        else if (void 0 !== nU && null !== nU) {
          const UU = GF(nU);
          if (!this.api.isLocal(UU)) {
            if (!this.api.readPosition(UU, WF)) return ru.b;
            AU = WF
          }
        }
        return pU(UU, uU, AU, AU && this.ear(), NU, dU, tU)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, KF)) KF[1] += fu;
        else {
          const UU = this.api.apiView;
          if (0 === xU.x.viewProj(UU, 0, 3) && 0 === xU.x.viewProj(UU, 0, 7) && 0 === xU.x.viewProj(UU, 0, 11)) return null;
          for (let uU = 0; uU < 3; uU++) KF[uU] = xU.x.eye(UU, 0, uU)
        }
        return Number.isFinite(KF[0] + KF[1] + KF[2]) ? KF : null
      }
      setBlockId(UU, uU, FU, tU) {
        if (!Number.isInteger(tU) || tU < 0 || tU > 65535) throw new Error(`Invalid block id ${tU}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(UU, uU, FU)) return;
        const aU = Math.floor(UU),
          gU = Math.floor(uU),
          pU = Math.floor(FU),
          nU = this.predictedCells(aU, gU, pU, tU);
        if (1 === this.api.queries.gb(aU, gU, pU, tU)) {
          for (let UU = 0; UU < nU.length; UU += 5) this.chunks.setOverlay(nU[UU], nU[UU + 1], nU[UU + 2], nU[UU + 3], 1 === nU[UU + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(UU, uU) {
        return this.deps.particles.create(UU, uU)
      }
      playParticleEffect(UU) {
        this.deps.particles.playEffect(UU)
      }
      burstParticlePreset(UU, uU, FU) {
        this.deps.particles.burstPreset(UU, uU, FU)
      }
      createGameMesh(UU, uU, FU) {
        const tU = ++this.meshKeys,
          aU = this.deps.cmd();
        if (!aU) return tU;
        const {
          look: gU,
          colour: pU
        } = function(UU) {
          switch (UU.kind) {
            case void 0:
            case "flatEmissive":
              return UU.onTop ? {
                look: xU.dc.FlatOnTop,
                colour: [...UU.rgb, UU.alpha]
              } : UU.opaque ? {
                look: xU.dc.FlatOpaque,
                colour: [...UU.rgb, 1]
              } : {
                look: xU.dc.Flat,
                colour: [...UU.rgb, UU.alpha]
              };
            case "chevronPath":
              return {
                look: xU.dc.Chevrons, colour: [...(0, qu.c)(UU.colour), UU.alpha]
              };
            case "furnaceFire":
              return {
                look: xU.dc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(uU), nU = Math.floor(UU.positions.length / 3), NU = function(UU, uU) {
          const FU = Math.floor(UU.positions.length / 3),
            tU = UU.indices.length,
            aU = FU * (uU ? 5 : 3),
            gU = new Uint8Array(4 * (aU + tU)),
            pU = new DataView(gU.buffer);
          for (let dU = 0; dU < 3 * FU; dU++) pU.setFloat32(4 * dU, UU.positions[dU], !0);
          if (uU) {
            var nU;
            const uU = null !== (nU = UU.uvs) && void 0 !== nU ? nU : [];
            for (let UU = 0; UU < 2 * FU; UU++) {
              var NU;
              pU.setFloat32(4 * (3 * FU + UU), null !== (NU = uU[UU]) && void 0 !== NU ? NU : 0, !0)
            }
          }
          for (let dU = 0; dU < tU; dU++) pU.setUint32(4 * (aU + dU), UU.indices[dU], !0);
          return gU
        }(UU, (0, ou.d)(uU));
        return (0, xU.Pe)(aU, 0, tU, gU, pU, FU, nU, UU.indices.length, NU) && this.liveMeshes.add(tU), tU
      }
      setGameMesh(UU, uU) {
        var FU;
        const tU = this.deps.cmd();
        if (!tU) return;
        let aU = 0;
        uU.anchor && (aU |= xU.ec.Anchor, bF[0] = uU.anchor[0], bF[1] = uU.anchor[1], bF[2] = uU.anchor[2]), void 0 !== uU.visible && (aU |= xU.ec.Visible), uU.uvOffset && (aU |= xU.ec.UvOffset, qF[0] = uU.uvOffset[0], qF[1] = uU.uvOffset[1]);
        const gU = null !== (FU = uU.visibility) && void 0 !== FU ? FU : 1;
        void 0 !== uU.visibility && (aU |= xU.ec.Visibility), uU.scale && (aU |= xU.ec.Scale, CF[0] = uU.scale[0], CF[1] = uU.scale[1], CF[2] = uU.scale[2]), 0 !== aU && (0, xU.Ue)(tU, 0, UU, aU, uU.visible ? 1 : 0, bF, qF, gU, CF)
      }
      disposeGameMesh(UU) {
        const uU = this.deps.cmd();
        uU && !(0, xU.Qe)(uU, 0, UU) || this.liveMeshes.delete(UU)
      }
      hasPackModel(UU) {
        var uU, FU, tU;
        return null !== (uU = null === (FU = (tU = this.deps).hasPackModel) || void 0 === FU ? void 0 : FU.call(tU, UU)) && void 0 !== uU && uU
      }
      disposeGameOutput() {
        const UU = UU => {
          try {
            UU()
          } catch (uU) {
            console.error("Error freeing client game output", uU)
          }
        };
        for (const uU of [...this.liveMeshes]) UU((() => {
          this.disposeGameMesh(uU)
        }));
        for (const uU of [...this.livePools]) UU((() => {
          uU.dispose()
        }));
        UU((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), UU((() => {
          this.setGroundArrowStyle(null)
        })), UU((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), UU((() => {
          this.setCrosshairShown(null)
        })), UU((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), UU((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(UU, uU) {
        const FU = this.tables.idOf(UU.item);
        if (void 0 === FU) return null;
        const tU = new UF(++this.poolKeys, {
          item: FU,
          scale: UU.scale,
          yaw: UU.yaw
        }, uU, this.poolHost);
        return this.livePools.add(tU), tU
      }
      createMobModel(UU, uU) {
        return this.mobModels.create(UU, uU)
      }
      createCosmeticModel(UU, uU) {
        return this.mobModels.createCosmetic(UU, uU)
      }
      setRouteChevrons(UU) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !UU || 0 === UU.cells.length) return;
        const uU = `${UU.colour} ${UU.alpha}`;
        uU !== this.routeLook && (this.routeLook = uU, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(UU) {
          const [uU, FU, tU] = UU[0].pos, aU = [], gU = [], pU = [];
          return UU.forEach(((UU, nU) => {
            let {
              pos: NU,
              way: [dU, AU]
            } = UU;
            const oU = NU[0] - uU + .5,
              WU = NU[1] - FU + .04,
              KU = NU[2] - tU + .5,
              [xU, LU] = [.35 * -AU, .35 * dU],
              [eU, bU] = [nU * vF, (nU + 1) * vF],
              qU = aU.length / 3;
            aU.push(oU - .5 * dU + xU, WU, KU - .5 * AU + LU), aU.push(oU - .5 * dU - xU, WU, KU - .5 * AU - LU), aU.push(oU + .5 * dU + xU, WU, KU + .5 * AU + LU), aU.push(oU + .5 * dU - xU, WU, KU + .5 * AU - LU), gU.push(0, eU, 1, eU, 0, bU, 1, bU), pU.push(qU, qU + 1, qU + 2, qU + 1, qU + 3, qU + 2)
          })), {
            positions: aU,
            uvs: gU,
            indices: pU
          }
        }(UU.cells), {
          kind: "chevronPath",
          colour: UU.colour,
          alpha: UU.alpha
        }, UU.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(UU) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(UU, 250) / 1e3 * 1.2 * vF) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(UU) {
        this.pendingStyle = UU, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const UU = this.owedFrees;
        if (0 === UU.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const uU = this.deps.cmd();
        if (!uU) return UU.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let FU = 0;
        for (; FU < UU.length && (0, xU.df)(uU, 0, UU[FU]);) FU++;
        UU.splice(0, FU);
        const tU = this.pendingStyle;
        if (void 0 !== tU) {
          (tU ? (0, xU.ig)(uU, 0, tU.width, tU.alpha, 1, tU.endAtSolidFace ? 1 : 0) : (0, xU.ig)(uU, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const aU = this.pendingFar;
        void 0 !== aU && (0, xU.fg)(uU, 0, null !== aU && void 0 !== aU ? aU : 0, null === aU ? 1 : 0) && (this.pendingFar = void 0);
        const gU = this.pendingTurn;
        void 0 !== gU && (0, xU.xe)(uU, 0, gU.direction, gU.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(UU, uU) {
        const FU = this.deps.cmd(),
          tU = GF(UU);
        FU && tU !== xU.bd && (0, xU.sg)(FU, 0, tU, uU)
      }
      setFacingTolerance(UU, uU) {
        const FU = this.deps.cmd(),
          tU = GF(UU);
        FU && tU !== xU.bd && PF(FU, tU, uU)
      }
      forEachEntity(UU) {
        const {
          api: uU
        } = this;
        for (let FU = 0; FU < uU.idStr.length; FU++) {
          const tU = uU.idStr[FU];
          null === tU || iU(uU.kinds[FU]) || UU(tU)
        }
      }
      getEntityInfo(UU) {
        return this.deps.entityInfo.get(UU)
      }
      isEntityInteractable(UU) {
        const uU = GF(UU);
        return uU !== xU.bd && 1 === this.api.queries.entityInteractable(uU)
      }
      isLocalPlayer(UU) {
        return this.isLocal(UU)
      }
      getLineOwner(UU) {
        var uU;
        const FU = null === (uU = this.deps.entityInfo.get(UU)) || void 0 === uU ? void 0 : uU.meshOpts;
        if (!FU) return null;
        try {
          const {
            lineToEId: UU
          } = JSON.parse(FU);
          return null !== UU && void 0 !== UU ? UU : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const UU = this.api.apiView;
        return LF[0] = xU.x.eye(UU, 0, 0), LF[1] = xU.x.eye(UU, 0, 1), LF[2] = xU.x.eye(UU, 0, 2), LF
      }
      getCameraFar() {
        return xU.x.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(UU) {
        null !== UU && (this.farSet = !0), this.pendingFar = UU, this.flushOwed()
      }
      turnCamera(UU, uU) {
        this.writeTurn({
          direction: [UU[0], UU[1], UU[2]],
          ms: uU
        })
      }
      writeTurn(UU) {
        const uU = this.deps.cmd();
        this.pendingTurn = uU && !(0, xU.xe)(uU, 0, UU.direction, UU.ms) ? UU : void 0
      }
      clearPickupDelay(UU) {
        const uU = this.deps.cmd(),
          FU = GF(UU);
        uU && FU !== xU.bd && (0, xU.ye)(uU, 0, FU)
      }
      sendChat(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const FU = this.deps.sendCmd();
        return null !== FU && dF(FU, 0, AF.e.Chat, (0, BU.g)((0, AF.s)({
          QN: UU,
          rN: uU
        })))
      }
      sendMessageToServer(UU, uU) {
        this.gameMessages.push(UU, uU)
      }
      predictedCells(UU, uU, FU, tU) {
        const aU = this.chunks,
          gU = [],
          pU = (UU, uU, FU, tU, aU) => {
            gU.push(UU, uU, FU, tU, this.tables.blockRootId(aU) === this.tables.blockRootId(tU) ? 0 : 1)
          },
          nU = aU.iA(UU, uU, FU),
          NU = sF(nU);
        if (NU) {
          const [tU, gU, dU] = [UU - NU.x, uU - NU.y, FU - NU.z], AU = iF[aU.iA(tU, gU, dU)], oU = null === AU || void 0 === AU ? void 0 : AU.positions.some((UU => UU.id === nU && UU.x === NU.x && UU.y === NU.y && UU.z === NU.z));
          for (const UU of (oU && AU ? AU : NU.main).positions) aU.iA(tU + UU.x, gU + UU.y, dU + UU.z) === UU.id && pU(tU + UU.x, gU + UU.y, dU + UU.z, 0, UU.id)
        }
        const dU = sF(tU);
        if (dU)
          for (const oU of dU.main.positions) {
            const [tU, gU, nU] = [UU + oU.x - dU.x, uU + oU.y - dU.y, FU + oU.z - dU.z];
            pU(tU, gU, nU, oU.id, aU.iA(tU, gU, nU))
          } else pU(UU, uU, FU, tU, nU);
        const AU = this.tables;
        if ((0 !== AU.attachedTopOf(nU) || 0 !== AU.attachedTopOf(tU)) && aU.isLoaded(UU, uU + 1, FU)) {
          let NU = aU.iA(UU, uU + 1, FU);
          for (let tU = 0; tU < gU.length; tU += 5) gU[tU] === UU && gU[tU + 1] === uU + 1 && gU[tU + 2] === FU && (NU = gU[tU + 3]);
          const dU = this.attachedTopWrite(nU, tU, NU);
          void 0 !== dU && pU(UU, uU + 1, FU, dU, NU)
        }
        return gU
      }
      attachedTopWrite(UU, uU, FU) {
        const tU = this.tables,
          aU = tU.attachedTopOf(UU),
          gU = tU.attachedTopOf(uU),
          pU = 0 !== aU && 0 !== FU && tU.blockRootId(FU) === tU.blockRootId(aU);
        return 0 !== aU && 0 !== gU && tU.blockRootId(UU) === tU.blockRootId(uU) ? pU && FU !== gU ? gU : void 0 : 0 === gU || !pU && 0 !== FU ? pU ? 0 : void 0 : gU
      }
    }
    const EF = xU.pc + xU.sc * xU.zc.BYTES,
      yF = 2147483647,
      cF = new TextDecoder,
      zF = new TextEncoder,
      JF = Object.freeze({
        Nd: 0,
        PA: null,
        amountAddedToSlot: 0
      }),
      SF = new Proxy({}, {
        get: () => () => xU.kd
      });

    function ZF(UU) {
      return Number.isInteger(UU) && UU >= 0 && UU <= 65535
    }

    function jF(UU) {
      return Number.isInteger(UU) && UU >= 0 && UU <= 4294967295
    }
    class QF {
      constructor(UU) {
        this.deps = UU, this.vg = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(xU.sc), this.ids = new Uint16Array(xU.sc), this.amounts = new Uint16Array(xU.sc), this.attrRead = new Float64Array(xU.sc).fill(-1), this.stale = new Uint16Array(xU.sc), this.staleVersion = new Uint32Array(xU.sc), this.instances = new Uint32Array(xU.sc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(UU) {
        var uU;
        return Number.isInteger(UU) && UU >= 0 && UU < this.len && 0 !== this.ids[UU] && null !== (uU = this.facades[UU]) && void 0 !== uU ? uU : null
      }
      ld() {
        return this.slot(this.selected)
      }
      playerItems() {
        const UU = [];
        for (let uU = 0; uU < Math.min(xU.ud, this.len); uU++) UU.push(this.slot(uU));
        return UU
      }
      freeSlots() {
        let UU = 0;
        for (let uU = 0; uU < Math.min(xU.ud - xU.k, this.len); uU++) 0 === this.ids[uU] && UU++;
        return UU
      }
      amountOf(UU) {
        let uU = 0;
        for (let tU = 0; tU < Math.min(xU.ud, this.len); tU++) {
          const aU = this.slot(tU);
          var FU;
          if ((null === aU || void 0 === aU ? void 0 : aU.name) === UU) uU += null !== (FU = aU.amount) && void 0 !== FU ? FU : 1
        }
        return uU
      }
      instance(UU) {
        var uU;
        return null !== (uU = this.instances[UU]) && void 0 !== uU ? uU : 0
      }
      watch(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      touch() {
        this.version++
      }
      flush(UU) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const FU of [...this.listeners]) try {
            FU()
          } catch (uU) {
            UU(uU)
          }
        }
      }
      chestOpened(UU, uU, FU) {
        this.vg[0] = UU, this.vg[1] = uU, this.vg[2] = FU, this.version++
      }
      refresh() {
        const UU = this.deps.api.apiView,
          uU = xU.x.inventoryViewPtr(UU, 0),
          FU = xU.x.inventoryVersion(UU, 0),
          tU = xU.x.selectedSlot(UU, 0);
        tU !== this.selected && (this.selected = tU, this.version++);
        const aU = xU.x.slotIcon(UU, 0);
        if (aU !== this.slotIconId && (this.slotIconId = aU, this.iconChanged = !0), uU === this.viewPtr && FU === this.viewVersion) return;
        this.viewPtr = uU, this.viewVersion = FU;
        const gU = this.deps.api.memoryData(uU, EF, 4, "the inventory view"),
          pU = gU ? Math.min(gU.getUint32(0, !0), xU.sc) : 0;
        pU !== this.len && (this.len = pU, this.version++);
        let nU = 0;
        for (let NU = 0; NU < xU.sc; NU++) {
          const UU = xU.pc + NU * xU.zc.BYTES,
            uU = null !== gU && NU < pU ? xU.zc.item(gU, UU) : 0;
          if (0 === uU || null === gU) {
            0 !== this.ids[NU] && (this.ids[NU] = 0, this.attrRead[NU] = -1, this.instances[NU]++, this.version++);
            continue
          }
          const FU = xU.zc.amount(gU, UU),
            tU = xU.zc.attrVersion(gU, UU);
          uU === this.ids[NU] && FU === this.amounts[NU] || this.fill(NU, uU, FU), tU !== this.attrRead[NU] && (this.stale[nU] = NU, this.staleVersion[nU] = tU, nU++)
        }
        nU > 0 && this.fetchAttributes(nU)
      }
      fill(UU, uU, FU) {
        const {
          tables: tU
        } = this.deps, aU = uU !== this.ids[UU];
        let gU = this.facades[UU];
        gU || (gU = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[UU] = gU), aU && (gU.name = tU.nameOfId(uU), gU.typeObj = tU.itemType(uU), gU.attributes = {
          customAttributes: {}
        }, this.attrRead[UU] = -1, this.instances[UU]++), gU.amount = 0 === FU ? null : FU, this.ids[UU] = uU, this.amounts[UU] = FU, this.version++
      }
      fetchAttributes(UU) {
        const {
          api: uU,
          onError: FU
        } = this.deps, tU = uU.memoryView(Uint16Array, uU.scratch(), UU, "item_attributes_batch's slots");
        if (!tU) return void this.markRead(UU);
        tU.set(this.stale.subarray(0, UU));
        const aU = uU.queries.itemAttributesBatch(UU),
          gU = 4294967295 === aU ? null : uU.memoryData(uU.scratch(), aU, 4, "item_attributes_batch's answer");
        if (!gU) return void this.markRead(UU);
        const pU = new Uint8Array(gU.buffer, gU.byteOffset, aU);
        for (let NU = 0; NU + 8 <= aU;) {
          const UU = gU.getUint16(NU, !0),
            uU = gU.getUint32(NU + 4, !0),
            tU = pU.subarray(NU + 8, NU + 8 + uU);
          NU += 8 + (0, WU.we)(uU);
          const aU = this.facades[UU];
          if (aU && 0 !== this.ids[UU] && 0 !== uU) {
            try {
              aU.attributes = JSON.parse(cF.decode(tU))
            } catch (nU) {
              FU(nU)
            }
            this.version++
          }
        }
        this.markRead(UU)
      }
      markRead(UU) {
        for (let uU = 0; uU < UU; uU++) this.attrRead[this.stale[uU]] = this.staleVersion[uU]
      }
      swap(UU, uU) {
        return ZF(UU) && ZF(uU) && this.settle(this.queries().invSwap(UU, uU))
      }
      move(UU, uU, FU) {
        return ZF(UU) && ZF(uU) && jF(FU) && this.settle(this.queries().invMove(UU, uU, FU))
      }
      quickMove(UU, uU, FU, tU) {
        var aU, gU;
        if (!ZF(UU) || !ZF(uU) || !ZF(FU) || null !== tU && !jF(tU)) return null;
        const pU = this.queries().invQuickMove(UU, uU, FU, null === tU ? -1 : Math.min(tU, yF)),
          nU = pU === xU.kd ? xU.Qb : null !== (aU = null === (gU = this.extras()) || void 0 === gU ? void 0 : gU[1]) && void 0 !== aU ? aU : xU.Qb;
        return this.settle(pU), nU === xU.Qb ? null : nU
      }
      remove(UU, uU, FU) {
        return ZF(UU) && jF(uU) && this.settle(this.queries().invRemove(UU, uU, FU ? 1 : 0))
      }
      selectSlot(UU) {
        return ZF(UU) && this.settle(this.queries().selectSlot(UU))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(UU, uU, FU) {
        if (!ZF(UU) || !Number.isInteger(uU)) return !1;
        const [tU, aU, gU] = FU;
        return this.settle(this.queries().invEnchant(UU, uU, Math.floor(tU), Math.floor(aU), Math.floor(gU)))
      }
      craft(UU, uU, FU) {
        let tU;
        try {
          tU = this.deps.tables.getItemId(UU)
        } catch {
          return JF
        }
        if (!ZF(uU) || null !== FU && (Number.isNaN(FU) || FU < 0)) return JF;
        const aU = null === FU || FU > yF ? -1 : Math.floor(FU),
          gU = this.queries().craft(tU, uU, aU);
        let pU = JF;
        const nU = gU === xU.kd ? null : this.extras();
        if (nU) {
          const [UU, uU, FU] = nU;
          pU = {
            Nd: UU,
            PA: uU === xU.Qb ? null : uU,
            amountAddedToSlot: FU
          }
        }
        return this.settle(gU), pU
      }
      salvage(UU, uU, FU) {
        let tU;
        try {
          tU = this.deps.tables.getItemId(uU)
        } catch {
          return !1
        }
        return ZF(UU) && Number.isInteger(FU) && this.settle(this.queries().salvage(UU, tU, Math.max(Math.min(FU, yF), -yF)))
      }
      craftingView(UU, uU, FU) {
        var tU;
        if (this.stopped) return null;
        const {
          api: aU,
          onError: gU
        } = this.deps, pU = UU ? zF.encode(UU) : null;
        if (null !== pU) {
          if (pU.length > 1024) return gU(new Error(`The crafting station ${UU}'s name is over 1024 bytes`)), null;
          const uU = aU.memoryView(Uint8Array, aU.scratch(), pU.length, "crafting_view's station");
          if (!uU) return null;
          uU.set(pU)
        }
        const nU = ZF(uU) && ZF(FU),
          NU = aU.queries.craftingView(null !== (tU = null === pU || void 0 === pU ? void 0 : pU.length) && void 0 !== tU ? tU : 0, nU ? uU : 0, nU ? FU : 0);
        return NU < xU.ob.BYTES ? (aU.reportCorruption(`crafting_view's answer of ${NU} bytes`), null) : aU.memoryData(aU.scratch(), NU, 1, "crafting_view's answer")
      }
      queries() {
        var UU, uU;
        return !1 === (null === (UU = (uU = this.deps).beforeOp) || void 0 === UU ? void 0 : UU.call(uU)) ? (this.stopped = !0, SF) : this.deps.api.queries
      }
      extras() {
        const {
          api: UU
        } = this.deps;
        return UU.memoryView(Uint32Array, UU.scratch(), 3, "a sync query's extra words")
      }
      settle(UU) {
        if (UU === xU.id)(0, NF.e)();
        else if (UU !== xU.kd) {
          const uU = this.deps.cmd();
          uU && function(UU, uU, FU) {
            return (0, NF.e)(), (0, xU.Cg)(UU, uU, FU)
          }(uU, 0, UU) || this.deps.onError(new Error(`Sync op ${UU}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), UU !== xU.kd
      }
    }
    const rF = 1 / .6,
      IF = [0, 1, 0],
      kF = [0, 0, 0],
      BF = new Uint8Array(0),
      MF = 1.2 * Cu.e.hb,
      XF = new TextEncoder,
      RF = [0, 0, 0],
      fF = [0, 0, 0],
      lF = new Map;

    function OF(UU) {
      let uU = lF.get(UU);
      return uU || (lF.size >= 64 && lF.clear(), uU = XF.encode(`{"emitRate":${UU}}`), lF.set(UU, uU)), uU
    }

    function TF(UU) {
      return Number.isFinite(UU) && UU > 0 ? UU : 0
    }

    function HF(UU, uU) {
      for (let FU = 0; FU < 3; FU++) {
        const tU = Math.abs(uU[FU]);
        RF[FU] = UU[FU] - tU, fF[FU] = 2 * tU
      }
      return Number.isFinite(RF[0] + RF[1] + RF[2] + fF[0] + fF[1] + fF[2])
    }

    function mF(UU, uU) {
      return "pos1" === UU || "pos2" === UU ? void 0 : uU
    }

    function wF(UU, uU, FU) {
      return UU.length > xU.Kd.MaxOpts ? (FU(new Error(`${uU}'s particle opts are over ${xU.Kd.MaxOpts} bytes of JSON`)), null) : UU
    }
    const YF = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class VF {
      constructor(UU) {
        this.deps = UU, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(UU, uU) {
        var FU;
        const tU = this.sink(),
          aU = null !== (FU = uU.half) && void 0 !== FU ? FU : kF;
        if (!tU || this.live >= xU.Kd.MaxLiveKeys || this.nextKey > xU.Kd.MaxKey || !HF(uU.pos, aU)) return YF;
        const gU = this.nextKey,
          pU = wF(function(UU) {
            var uU, FU, tU;
            const aU = JSON.stringify({
              texture: "string" === typeof UU.texture ? UU.texture : "smokePuff",
              capacity: UU.capacity,
              minLifeTime: UU.minLifeTime,
              maxLifeTime: UU.maxLifeTime,
              minSize: UU.minSize,
              maxSize: UU.maxSize,
              minEmitPower: UU.minEmitPower,
              maxEmitPower: UU.maxEmitPower,
              emitRate: TF(UU.emitRate),
              gravity: null !== (uU = UU.gravity) && void 0 !== uU ? uU : kF,
              dir1: null !== (FU = UU.dir1) && void 0 !== FU ? FU : IF,
              dir2: null !== (tU = UU.dir2) && void 0 !== tU ? tU : IF,
              colorGradients: UU.colorGradients,
              blendMode: UU.blendMode
            });
            return XF.encode(aU)
          }(UU), "createParticles", this.deps.onError);
        return pU && (0, xU.vf)(tU, 0, gU, 0, xU.Kd.PresetNone, 0, RF, fF, pU) ? (this.nextKey++, this.live++, this.started = !0, new DF(this, this.session, gU, UU, aU)) : YF
      }
      playEffect(UU) {
        const uU = this.sink(),
          {
            pos1: FU,
            pos2: tU
          } = UU;
        if (!uU || !FU || !tU) return;
        for (let gU = 0; gU < 3; gU++) RF[gU] = Math.min(FU[gU], tU[gU]), fF[gU] = Math.abs(tU[gU] - FU[gU]);
        if (!Number.isFinite(RF[0] + RF[1] + RF[2] + fF[0] + fF[1] + fF[2])) return;
        const aU = wF(XF.encode(JSON.stringify(UU, mF)), "playParticleEffect", this.deps.onError);
        aU && (0, xU.rf)(uU, 0, 0, xU.Kd.PresetNone, xU.Kd.HasBox, 0, RF, fF, aU)
      }
      burstPreset(UU, uU, FU) {
        const tU = this.sink(),
          aU = Math.min(Math.floor(FU), xU.Kd.MaxBurst);
        if (!tU || !Object.hasOwn(xU.fc, UU) || !(aU > 0)) return;
        const gU = MF;
        for (let pU = 0; pU < 3; pU++) RF[pU] = uU[pU] - gU / 2, fF[pU] = gU;
        Number.isFinite(RF[0] + RF[1] + RF[2]) && (0, xU.rf)(tU, 0, 0, xU.fc[UU], xU.Kd.HasBox, aU, RF, fF, BF)
      }
      sessionEnded() {
        this.session++;
        const UU = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !UU || (0, xU.zf)(UU, 0)
      }
      sinkFor(UU) {
        return UU === this.session ? this.deps.cmd() : null
      }
      stop(UU, uU) {
        const FU = this.sinkFor(UU);
        FU && (0, xU.Af)(FU, 0, uU) && this.live--
      }
    }
    class DF {
      constructor(UU, uU, FU, tU, aU) {
        this.owner = UU, this.session = uU, this.key = FU, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(aU[0]), Math.abs(aU[1]), Math.abs(aU[2])], this.rate = TF(tU.emitRate), this.emitted = this.rate > 0;
        const gU = tU.maxLifeTime * rF * 1e3 + 250;
        this.stopDelayMs = gU >= 0 ? Math.min(gU, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(UU, uU) {
        const FU = this.sink();
        if (FU) {
          if (uU)
            for (let UU = 0; UU < 3; UU++) this.half[UU] = Math.abs(uU[UU]);
          HF(UU, this.half) && (0, xU.Ef)(FU, 0, this.key, xU.Kd.HasBox, RF, fF, BF)
        }
      }
      setEmitRate(UU) {
        const uU = this.sink(),
          FU = TF(UU);
        uU && FU !== this.rate && (0, xU.Ef)(uU, 0, this.key, 0, kF, kF, OF(FU)) && (this.rate = FU, this.emitted ||= FU > 0)
      }
      emit(UU) {
        const uU = this.sink(),
          FU = Math.min(Math.floor(UU), xU.Kd.MaxBurst);
        uU && FU > 0 && (0, xU.rf)(uU, 0, this.key, xU.Kd.PresetNone, 0, FU, kF, kF, BF) && (this.emitted = !0)
      }
      emitPoints(UU, uU, FU) {
        const tU = this.sink(),
          aU = Math.min(Math.floor(FU), xU.Kd.MaxPoints, Math.floor(uU.length / 4));
        if (!tU || !(aU > 0) || !Number.isFinite(UU[0] + UU[1] + UU[2])) return;
        const gU = new Uint8Array(uU.buffer, uU.byteOffset, aU * xU.Kd.PointBytes);
        (0, xU.tf)(tU, 0, this.key, aU, UU, gU) && (this.emitted = !0)
      }
      setDirections(UU, uU) {
        const FU = this.sink();
        if (!FU || !Number.isFinite(UU[0] + UU[1] + UU[2] + uU[0] + uU[1] + uU[2])) return;
        const tU = XF.encode(JSON.stringify({
          dir1: [UU[0], UU[1], UU[2]],
          dir2: [uU[0], uU[1], uU[2]]
        }));
        (0, xU.Ef)(FU, 0, this.key, 0, kF, kF, tU)
      }
      stop() {
        const UU = this.sink();
        this.stopped = !0, UU && (this.emitted ? (this.rate > 0 && (0, xU.Ef)(UU, 0, this.key, 0, kF, kF, OF(0)), setTimeout((() => {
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
    const Ut = uF.r,
      ut = new TextDecoder;

    function Ft(UU, uU) {
      const {
        serverIds: FU,
        kinds: tU
      } = UU;
      let aU = 0;
      for (let gU = 0; gU < FU.length; gU++) {
        const UU = FU[gU];
        if (UU !== xU.bd && !iU(tU[gU])) {
          if (aU === uU.length) {
            const UU = new Int32Array(Math.max(64, 2 * aU));
            UU.set(uU), uU = UU
          }
          uU[aU++] = UU
        }
      }
      return {
        ids: uU,
        count: aU
      }
    }

    function tt(UU, uU) {
      return UU.length >= uU ? UU : new Int32Array(Math.max(uU, 2 * UU.length))
    }

    function gt(UU, uU, FU, tU) {
      for (let aU = 0; aU < FU; aU += 4096) {
        const gU = Math.min(4096, FU - aU),
          pU = UU.memoryView(Int32Array, UU.scratch(), gU, "entity_info_batch's ids");
        if (!pU) return !1;
        pU.set(uU.subarray(aU, aU + gU));
        const nU = UU.queries.entityInfoBatch(gU),
          NU = 4294967295 === nU ? null : UU.memoryData(UU.scratch(), nU, 4, "entity_info_batch's records");
        if (!NU) return !1;
        for (let UU = 0; UU + xU._b.BYTES <= nU;) {
          const uU = xU._b.len(NU, UU);
          tU(xU._b.serverId(NU, UU), pt(NU, UU, uU)), UU += xU._b.BYTES + (0, WU.we)(uU)
        }
      }
      return !0
    }

    function pt(UU, uU, FU) {
      var tU, aU, gU;
      const pU = xU._b.kind(UU, uU),
        nU = 0 === pU ? null : sU(pU);
      if (null === nU) return null;
      const NU = xU._b.variation(UU, uU),
        dU = xU._b.pose(UU, uU),
        AU = xU._b.meta(UU, uU),
        oU = xU._b.mesh(UU, uU),
        WU = 0 !== (xU._b.flags(UU, uU) & xU.Yb.HasOpts),
        KU = Ut[nU];
      return Object.freeze({
        type: nU,
        variation: NU === xU.gd ? void 0 : null !== (tU = null !== (aU = null === KU || void 0 === KU ? void 0 : KU[NU]) && void 0 !== aU ? aU : null === KU || void 0 === KU ? void 0 : KU[0]) && void 0 !== tU ? tU : "default",
        pose: dU === xU.oc ? void 0 : null !== (gU = xU.Mb[dU]) && void 0 !== gU ? gU : xU.Mb[0],
        metaInfo: AU === xU.oc ? void 0 : xU.Tc[AU],
        meshKind: oU === xU.oc ? void 0 : xU.Qc[oU],
        meshOpts: WU ? ut.decode(new Uint8Array(UU.buffer, UU.byteOffset + uU + xU._b.BYTES, FU)) : void 0
      })
    }
    const nt = 1,
      Nt = 2;
    class dt {
      constructor(UU) {
        this.deps = UU, this.wanted = 0, this.ld = !1, this.refused = !1
      }
      get on() {
        return this.ld
      }
      want(UU, uU) {
        this.wanted = uU ? this.wanted | UU : this.wanted & ~UU;
        const FU = 0 !== this.wanted;
        if (FU === this.ld) return;
        const tU = this.deps.cmd();
        null !== tU ? (0, xU.Hg)(tU, 0, FU ? 1 : 0) ? (this.ld = FU, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.ld = !1
      }
    }
    class At {
      constructor(UU) {
        this.deps = UU, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(UU) {
        var uU;
        return this.complete || this.fill(), null !== (uU = this.entries.get("string" === typeof UU ? UU : String(UU))) && void 0 !== uU ? uU : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(UU) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const UU = new Int32Array(2 * this.pending.length);
            UU.set(this.pending), this.pending = UU
          }
          this.pending[this.pendingCount++] = UU
        }
      }
      removed(UU) {
        this.entries.size > 0 && this.entries.delete(String(UU))
      }
      refresh() {
        const UU = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (UU > 0 && this.complete) {
          const {
            api: uU
          } = this.deps;
          let FU = 0;
          const tU = this.ids = tt(this.ids, UU);
          for (let aU = 0; aU < UU; aU++) {
            const UU = this.pending[aU],
              gU = uU.indexById.get(UU);
            void 0 === gU || iU(uU.kinds[gU]) ? this.entries.delete(String(UU)) : tU[FU++] = UU
          }
          FU > 0 && !this.batch(tU, FU) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(nt, !1)
      }
      fill() {
        const {
          api: UU
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: UU
          } = this.deps, uU = UU.on;
          UU.want(nt, !0), !uU && UU.on && (this.refill = this.midFrame)
        }
        const {
          ids: uU,
          count: FU
        } = Ft(UU, this.ids);
        this.ids = uU, FU > 0 && !this.batch(uU, FU) && (this.refill = !0)
      }
      batch(UU, uU) {
        return gt(this.deps.api, UU, uU, ((UU, uU) => {
          null === uU ? this.entries.delete(String(UU)) : this.entries.set(String(UU), uU)
        }))
      }
    }
    var ot = FU(6434);

    function Wt(UU) {
      if ("message" !== UU.type || UU.QN !== ot.nc.NewClientOptions || UU.payloadKind !== WU.mc.Msgpack) return null;
      const uU = (0, BU.d)(UU.payload);
      if (null === uU || "object" !== typeof uU || Array.isArray(uU)) throw new Error("NewClientOptions whose body isn't an object of options");
      return uU
    }
    var Kt = FU(1487),
      xt = FU(40004);

    function Lt(UU, uU, FU, tU, aU, gU, nU) {
      var NU, dU, AU;
      switch (UU) {
        case xU.le.ToggleMenu: {
          const UU = xU.I[uU];
          pU.h.ao("toggleMenu", void 0 === UU ? "inventory" : `inventory|${UU}`);
          break
        }
        case xU.le.EditBoard:
          pU.h.ao("EditBoard", {
            pos: 0 === uU ? null : FU
          });
          break;
        case xU.le.EditCodeBlock:
        case xU.le.ViewCodeBlock:
          pU.h.ao("EditCodeBlock", {
            pos: FU,
            canChangePos: UU === xU.le.EditCodeBlock,
            source: "code_block"
          });
          break;
        case xU.le.EditCustomLobbyBlock:
          pU.h.ao("EditCustomLobbyBlock", {
            pos: FU
          });
          break;
        case xU.le.OpenIronChest:
          pU.h.ao("OpenIronChest", {
            pos: FU
          });
          break;
        case xU.le.EditNameTag:
          pU.h.ao("EditNameTag", null !== (NU = null === (dU = aU.ld()) || void 0 === dU || null === (AU = dU.attributes.customAttributes) || void 0 === AU ? void 0 : AU.text) && void 0 !== NU ? NU : "");
          break;
        case xU.le.EditBook: {
          var oU, WU, LU;
          const UU = null === (oU = aU.ld()) || void 0 === oU ? void 0 : oU.attributes;
          pU.h.ao("EditBook", {
            pages: (0, Kt.K)(null === UU || void 0 === UU || null === (WU = UU.customAttributes) || void 0 === WU ? void 0 : WU.pages),
            title: null !== (LU = null === UU || void 0 === UU ? void 0 : UU.customDisplayName) && void 0 !== LU ? LU : "Title",
            isPublished: !(null === UU || void 0 === UU || !UU.customDescription)
          });
          break
        }
        case xU.le.CantChangeBlock:
          ! function(UU, uU) {
            const FU = uU.getClientOption("cantChangeError"),
              tU = uU.getClientOption(UU ? "cantBuildError" : "cantBreakError"),
              aU = UU ? FU : tU;
            (uU.getClientOption("canChange") || aU || "You cannot modify this block" !== FU) && pU.h.ao("showBottomMessage", {
              message: tU || FU,
              type: "Error"
            })
          }(1 === uU, gU);
          break;
        case xU.le.MiddleBarStart:
          pU.h.ao("middleScreenBarInitiate", {
            duration: tU,
            yt: 1 === FU[0],
            horizBarRemOffset: uU
          });
          break;
        case xU.le.MiddleBarStop:
          pU.h.ao("middleScreenBarRemove");
          break;
        case xU.le.Hitmarker:
          pU.h.ao("localGunHitmarker", {
            Hu: 1 === uU
          });
          break;
        case xU.le.ShotsLeft:
          pU.h.ao("localPlayerNewShotsLeft", tU);
          break;
        case xU.le.AimingOverlay:
          pU.h.ao("aimingOverlay", 3 === (3 & uU) ? "sniper" : "none");
          break;
        case xU.le.BottomMessage:
          pU.h.ao("showBottomMessage", JSON.parse(nU()));
          break;
        case xU.le.Crosshair:
          aU.inaccuracy = (0, MU.f)(tU), (0, xt.c)().crosshairAccuracy(aU.inaccuracy);
          break;
        case xU.le.ChargeStage:
          break;
        case xU.le.EmoteWheelClose:
          pU.h.ao("requestEmoteWheelClose");
          break;
        case xU.le.BlockMined:
          pU.h.ao("localBlockMined");
          break;
        default:
          throw new KU.b(`UiEvent of no kind: what ${UU}`)
      }
    }
    var et = FU(41342),
      bt = FU(36743),
      qt = FU(2441),
      Ct = FU(40105),
      vt = FU(36762),
      it = FU(6420);
    const st = 10,
      Gt = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Pt = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      ht = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Et(UU, uU) {
      let FU, tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const gU = () => (FU = (0, qt.o)(FU, uU()), FU);
      return {
        current: gU,
        watch(uU) {
          const FU = () => {
              uU(gU())
            },
            pU = [UU.watch(FU)];
          return null !== tU && pU.push((0, qt.q)((UU => {
            UU.some(tU) && FU()
          }))), null !== aU && pU.push(aU(FU)), () => {
            for (const UU of pU) UU()
          }
        }
      }
    }

    function yt(UU) {
      return UU && {
        name: UU.name,
        amount: UU.amount,
        attributes: UU.attributes
      }
    }
    const ct = new WeakMap;

    function zt(UU) {
      let uU = ct.get(UU);
      return void 0 === uU && (uU = (0, vt.creativeItemIds)().map((uU => ({
        name: UU.nameOfId(uU),
        amount: UU.isStackableId(uU) ? 1 : null,
        attributes: (0, et.e)("Gun" === (0, vt.itemTypeOf)(uU) ? {
          type: "Gun",
          clipSize: (0, vt.clipSizeOf)(uU)
        } : void 0)
      }))), ct.set(UU, uU)), uU
    }

    function Jt(UU, uU, FU, tU) {
      const aU = uU => (UU.flush(tU), uU),
        gU = FU => {
          var tU, aU, gU, pU, nU, NU, dU;
          const AU = UU.slot(FU);
          if (!AU) return null;
          const {
            rootName: oU,
            metaStr: WU
          } = uU.getMetaInfo(AU.name);
          return {
            name: AU.name,
            amount: AU.amount,
            attributes: AU.attributes,
            instance: UU.instance(FU),
            displayName: null !== (tU = AU.attributes.customDisplayName) && void 0 !== tU ? tU : uU.getDisplayName(oU),
            requiresAmmo: "RequiresAmmo" === WU,
            clipSize: null !== (aU = null !== (gU = null === (pU = AU.attributes.customAttributes) || void 0 === pU || null === (nU = pU.gunStats) || void 0 === nU ? void 0 : nU.clipSize) && void 0 !== gU ? gU : null === (NU = uU.getGunStats(oU)) || void 0 === NU ? void 0 : NU.clipSize) && void 0 !== aU ? aU : null === (dU = AU.typeObj) || void 0 === dU ? void 0 : dU.clipSize
          }
        },
        nU = function(UU, uU) {
          let FU = null,
            tU = {
              focus: null,
              recipes: [],
              detail: null
            },
            aU = -1;
          const gU = new Set;
          return {
            read() {
              var gU, pU;
              if (null === FU) return null !== tU.focus && (tU = {
                ...tU,
                focus: null
              }), tU;
              if (tU.focus === FU && aU === UU.changes) return tU;
              if (aU = UU.changes, 0 === UU.length) return tU = {
                focus: FU,
                recipes: [],
                detail: null
              }, tU;
              let nU = 0;
              if (null !== FU.recipe) try {
                nU = uU.getItemId(FU.recipe.name)
              } catch {}
              const NU = UU.craftingView(FU.station, nU, null !== (gU = null === (pU = FU.recipe) || void 0 === pU ? void 0 : pU.nd) && void 0 !== gU ? gU : 0);
              return tU = null === NU ? {
                focus: FU,
                recipes: [],
                detail: null
              } : function(UU, uU, FU) {
                let tU = xU.ob.BYTES;
                const aU = [];
                for (let AU = xU.ob.recipes(UU, 0); AU > 0; AU--) {
                  const FU = xU.gb.flags(UU, tU),
                    gU = {
                      name: uU.nameOfId(xU.gb.item(UU, tU)),
                      nd: xU.gb.recipe(UU, tU),
                      requires: [],
                      produces: xU.gb.produces(UU, tU),
                      haveIngredients: 0 !== (FU & xU.fb.HaveIngredients),
                      listed: 0 !== (FU & xU.fb.Listed)
                    };
                  let pU = xU.gb.requires(UU, tU);
                  for (tU += xU.gb.BYTES; pU > 0; pU--) {
                    const FU = xU.ib.items(UU, tU);
                    gU.requires.push({
                      items: jt(UU, tU + xU.ib.BYTES, FU, uU),
                      amt: xU.ib.amount(UU, tU)
                    }), tU += xU.ib.BYTES + 2 * FU
                  }
                  aU.push(gU)
                }
                const gU = xU.ob.flags(UU, 0);
                if (null === FU.recipe || 0 === (gU & xU.lb.Detail)) return {
                  focus: FU,
                  recipes: aU,
                  detail: null
                };
                const pU = {},
                  nU = {};
                for (let AU = xU.ob.ingredients(UU, 0); AU > 0; AU--) {
                  const FU = xU.eb.item(UU, tU),
                    aU = xU.eb.from(UU, tU),
                    gU = xU.eb.amount(UU, tU);
                  tU += xU.eb.BYTES;
                  const NU = aU === xU.G ? null : jt(UU, tU, aU, uU);
                  if (null !== NU && (tU += 2 * aU), 0 === FU) continue;
                  const dU = uU.nameOfId(FU);
                  pU[dU] = gU, null !== NU && (nU[dU] = NU)
                }
                const {
                  name: NU,
                  nd: dU
                } = FU.recipe;
                return {
                  focus: FU,
                  recipes: aU,
                  detail: {
                    name: NU,
                    nd: dU,
                    craftAllTimes: xU.ob.craftAllTimes(UU, 0),
                    roomForOne: 0 !== (gU & xU.lb.RoomForOne),
                    resultStackable: Boolean(uU.getItemStat(NU, "stackable")),
                    amounts: pU,
                    ingredientsCraftedFrom: nU
                  }
                }
              }(NU, uU, FU), tU
            },
            setFocus(UU) {
              FU = UU;
              for (const uU of [...gU]) uU()
            },
            watchFocus: UU => (gU.add(UU), () => {
              gU.delete(UU)
            })
          }
        }(UU, uU);
      return {
        states: {
          inventory: Et(UU, (() => {
            const FU = UU.length;
            if (0 === FU) return Gt;
            const tU = [];
            for (let uU = 0; uU < xU.ud; uU++) tU.push(yt(UU.slot(uU)));
            const aU = UU.slotIcon,
              gU = tU[UU.selectedSlot];
            0 !== aU && gU && (tU[UU.selectedSlot] = {
              ...gU,
              icon: uU.nameOfId(aU)
            });
            const pU = !0 === uU.getClientOption("creative");
            let nU = [],
              NU = null;
            if (FU > xU.ud) {
              for (let uU = xU.ud; uU < FU; uU++) nU.push(yt(UU.slot(uU)));
              NU = {
                type: null,
                pos: [...UU.vg],
                numSlots: FU - xU.ud,
                ironChest: null
              }
            } else pU && (nU = zt(uU));
            return {
              player: tU,
              chestOrCreative: nU,
              chest: NU,
              creative: pU,
              selectedSlot: UU.selectedSlot,
              freeSlots: UU.freeSlots()
            }
          }), (0, qt.g)("creative")),
          hotbar: Et(UU, (() => {
            if (0 === UU.length) return Pt;
            const uU = [];
            for (let UU = 0; UU < st; UU++) uU.push(gU(UU));
            return {
              items: uU,
              ammo: UU.amountOf("Ammo"),
              selectedSlot: UU.selectedSlot
            }
          }), (0, qt.f)("DisplayName", "GunStats")),
          crafting: Et(UU, nU.read, null, nU.watchFocus),
          heldItemAim: Et(UU, (() => {
            var uU;
            if (!FU()) return ht;
            const tU = null === (uU = UU.ld()) || void 0 === uU ? void 0 : uU.typeObj,
              aU = "Gun" === (null === tU || void 0 === tU ? void 0 : tU.type);
            return {
              gun: aU,
              aimable: aU || !0 === (null === tU || void 0 === tU ? void 0 : tU.showsAimingUi),
              chargeName: "Chargeable" === (null === tU || void 0 === tU ? void 0 : tU.type) ? tU.name : null
            }
          }), null, (UU => function(UU, uU) {
            let FU = UU();
            return (0, it.x)((() => {
              const tU = UU();
              tU !== FU && (FU = tU, uU(tU))
            }))
          }(FU, UU)))
        },
        events: {
          hotbarSlotRequested: (0, qt.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, qt.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, qt.d)("numkeyPressed"),
          inventoryDropRequested: (0, qt.d)("DropInvenItem"),
          chestToggled: (0, qt.d)("chestToggleFromServer"),
          chestRefreshed: (0, qt.d)("chestRefreshedFromServer", Zt),
          inventorySynced: (0, qt.d)("syncedInvenFromServer", Zt),
          enchantingTableOpened: (0, qt.d)("enchantingTable", (UU => {
            let {
              position: FU,
              iA: tU
            } = UU;
            return {
              position: [...FU],
              blockName: uU.getMetaInfo(tU).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(uU) {
            UU.selectSlot(uU), UU.flush(tU)
          },
          removeInventoryItem(uU) {
            let {
              slot: FU,
              amount: tU,
              drop: gU
            } = uU;
            return aU(UU.remove(FU, tU, gU))
          },
          swapInventorySlots(uU) {
            let {
              a: FU,
              b: tU
            } = uU;
            return aU(UU.swap(FU, tU))
          },
          moveInventoryItem(uU) {
            let {
              from: FU,
              to: tU,
              amount: gU
            } = uU;
            return aU(UU.move(FU, tU, gU))
          },
          quickMoveInventoryItem(uU) {
            let {
              slot: FU,
              start: tU,
              end: gU,
              amount: pU
            } = uU;
            return aU(UU.quickMove(FU, tU, gU, pU))
          },
          closeChest() {
            UU.closeChest(), UU.flush(tU), pU.h.ao("chestClosedByPlayer")
          },
          focusCrafting(UU) {
            nU.setFocus(UU)
          },
          craftRecipe(uU) {
            let {
              name: FU,
              nd: tU,
              times: gU
            } = uU;
            return aU(UU.craft(FU, tU, gU))
          },
          salvageItem(uU) {
            let {
              slot: FU,
              name: tU,
              amount: gU
            } = uU;
            return aU(UU.salvage(FU, tU, gU))
          },
          enchantItem(uU) {
            let {
              slot: FU,
              level: tU,
              tablePos: aU
            } = uU;
            UU.enchant(FU, tU, aU)
          }
        },
        queries: {
          enchantingOffer(FU) {
            let {
              slot: tU,
              blockName: aU
            } = FU;
            return function(UU, uU, FU, tU) {
              const aU = UU.slot(FU);
              if (!aU || !uU.getClientOption("canCraft") || !(0, bt.o)(tU) || (0, bt.n)(aU.attributes)) return St;
              const gU = (0, vt.enchantmentPerksOf)(uU.getItemId(aU.name));
              if (0 === gU.length) return St;
              const pU = [];
              for (let nU = 0; nU < Ct.i; nU++) {
                const {
                  commonProb: UU,
                  uncommonProb: uU,
                  rareProb: FU,
                  epicProb: aU,
                  legendaryProb: gU,
                  level: NU
                } = (0, bt.f)(tU, nU);
                pU.push({
                  level: NU,
                  odds: [UU, uU, FU, aU, gU].map((UU => 100 * UU))
                })
              }
              return {
                perks: [...gU],
                options: pU
              }
            }(UU, uU, tU, aU)
          }
        }
      }
    }
    const St = Object.freeze({
      perks: [],
      options: []
    });

    function Zt() {
      return null
    }

    function jt(UU, uU, FU, tU) {
      const aU = [];
      for (let gU = 0; gU < FU; gU++) {
        const FU = UU.getUint16(uU + 2 * gU, !0);
        0 !== FU && aU.push(tU.nameOfId(FU))
      }
      return aU
    }
    class Qt {
      constructor(UU) {
        this.api = UU, this.positions = new Map, this.targeted = {
          vuU: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Qe: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(UU) {
        let uU = this.positions.get(UU);
        return uU || (this.api.checkValid(UU) || this.api.isLocal(UU) ? (uU = [NaN, NaN, NaN], this.api.readPosition(UU, uU), this.positions.set(UU, uU), uU) : null)
      }
      qtU() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [uU, FU] of this.positions) this.api.readPosition(uU, FU) || this.api.checkValid(uU) || this.api.isLocal(uU) || this.positions.delete(uU);
        const UU = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (xU.x.playerFlags(UU, 0) & xU.Md.Breaking) && xU.x.breakingProgress(UU, 0) >= 0, this.isBreaking)
          for (let uU = 0; uU < 3; uU++) this.breaking[uU] = xU.x.breakingPos(UU, 0, uU)
      }
      refreshTarget() {
        const UU = this.api.apiView,
          uU = xU.x.targetBlockId(UU, 0);
        if (this.hasTarget = uU !== xU.cd, this.hasTarget) {
          const FU = this.targeted;
          FU.vuU = uU;
          for (let uU = 0; uU < 3; uU++) FU.position[uU] = xU.x.targetBlock(UU, 0, uU), FU.normal[uU] = xU.x.targetNormal(UU, 0, uU), FU.Qe[uU] = xU.x.targetAdjacent(UU, 0, uU)
        }
      }
      despawned(UU) {
        const uU = this.positions.get(UU);
        uU && !this.api.isLocal(UU) && (uU.fill(NaN), this.positions.delete(UU))
      }
    }
    var rt = FU(44429),
      It = FU(44406),
      kt = FU(39620),
      Bt = FU(39721);
    const Mt = 1,
      Xt = 2;
    class Rt {
      constructor() {
        this.game = new Bt.f, this.client = new Bt.f, this.ld = 0, this.movesFly = null
      }
      setGame(UU) {
        if (null === UU || "object" !== typeof UU) return !1;
        const {
          key: uU,
          value: FU
        } = UU;
        return "string" === typeof uU && (this.game.setBooleanType(uU, Boolean(FU)), !0)
      }
      setClient(UU, uU) {
        this.client.setBooleanType(UU, uU)
      }
      clearGame() {
        this.game = new Bt.f, this.movesFly = null
      }
      setMovesFly(UU) {
        this.movesFly = UU
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Mt : 0) | (this.client._getTotalBooleanVal() ? Xt : 0)
      }
      write(UU) {
        const uU = this.perms(),
          {
            movesFly: FU
          } = this;
        if (uU === this.ld && null === FU) return !0;
        let tU = xU.$b.Keep;
        return null !== FU && (tU = FU ? xU.$b.On : xU.$b.Off), !(!UU || !(0, xU.Je)(UU, 0, tU, uU, FU ? 1 : 0)) && (this.ld = uU, this.movesFly = null, !0)
      }
    }
    var ft = FU(44580);
    class lt {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = UU, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: nU.c,
          get y() {
            return uU()
          }
        }
      }
      get hasView() {
        const UU = this.api.apiView,
          uU = xU.x.viewProj;
        return 0 !== uU(UU, 0, 3) || 0 !== uU(UU, 0, 7) || 0 !== uU(UU, 0, 11) || 0 !== uU(UU, 0, 15)
      }
      get cameraPosition() {
        const UU = this.api.apiView,
          {
            eye: uU
          } = this;
        for (let FU = 0; FU < 3; FU++) uU[FU] = xU.x.eye(UU, 0, FU);
        return uU
      }
      get cameraDirection() {
        const UU = this.api.apiView,
          uU = xU.x.viewProj,
          FU = uU(UU, 0, 3),
          tU = uU(UU, 0, 7),
          aU = uU(UU, 0, 11),
          gU = Math.hypot(FU, tU, aU),
          {
            forward: pU
          } = this;
        return gU > 0 && (pU[0] = FU / gU, pU[1] = tU / gU, pU[2] = aU / gU), pU
      }
      get cameraHeading() {
        return xU.x.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return xU.x.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return xU.x.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return xU.x.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(UU) {
        return this.screenPos(UU, !0)
      }
      screenPos(UU, uU) {
        this.clip(UU, uU);
        const {
          clipX: FU,
          clipY: tU,
          clipW: aU
        } = this;
        if (aU > 0) {
          const UU = FU / aU * 50,
            uU = -tU / aU * 50;
          return Math.abs(UU) <= this.screenBandPct.x && Math.abs(uU) <= this.screenBandPct.y ? {
            x: 50 + UU,
            y: 50 + uU
          } : this.clampToBand(UU, uU)
        }
        const gU = this.cameraPosition,
          pU = Math.hypot(UU[0] - gU[0], UU[1] - gU[1], UU[2] - gU[2]),
          nU = this.api.apiView,
          NU = xU.x.viewProj,
          dU = pU > 0 ? FU / pU : 0,
          AU = pU > 0 ? -tU / pU : 0,
          oU = Math.hypot(NU(nU, 0, 1), NU(nU, 0, 5), NU(nU, 0, 9)),
          WU = dU / Math.hypot(NU(nU, 0, 0), NU(nU, 0, 4), NU(nU, 0, 8)),
          KU = AU / oU,
          LU = !(Math.abs(WU) >= .001 || Math.abs(KU) >= .001);
        return this.clampToBand(dU, LU ? -(oU || 1) : AU)
      }
      projectDirectionToScreenPos(UU) {
        if (!this.hasView) return;
        const uU = this.cameraPosition,
          FU = this.along;
        for (let tU = 0; tU < 3; tU++) FU[tU] = uU[tU] + 10 * UU[tU];
        return this.screenPos(FU, !1)
      }
      projectWorldPosToViewport(UU) {
        this.clip(UU, !0);
        const {
          clipX: uU,
          clipY: FU,
          clipW: tU
        } = this;
        return tU > 0 ? {
          x: 50 + uU / tU * 50,
          y: 50 - FU / tU * 50
        } : null
      }
      clip(UU, uU) {
        uU && (0, ft.c)();
        const FU = this.api.apiView,
          tU = UU[0] - xU.x.origin(FU, 0, 0),
          aU = UU[1] - xU.x.origin(FU, 0, 1),
          gU = UU[2] - xU.x.origin(FU, 0, 2),
          pU = xU.x.viewProj;
        this.clipX = pU(FU, 0, 0) * tU + pU(FU, 0, 4) * aU + pU(FU, 0, 8) * gU + pU(FU, 0, 12), this.clipY = pU(FU, 0, 1) * tU + pU(FU, 0, 5) * aU + pU(FU, 0, 9) * gU + pU(FU, 0, 13), this.clipW = pU(FU, 0, 3) * tU + pU(FU, 0, 7) * aU + pU(FU, 0, 11) * gU + pU(FU, 0, 15)
      }
      clampToBand(UU, uU) {
        return (0, nU.g)(UU, uU, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Ot = FU(6448);
    const Tt = new TextEncoder,
      Ht = new Uint8Array(xU.P * xU.L);
    class mt {
      constructor() {
        this.buttons = [], this.ld = !0
      }
      set(UU) {
        this.buttons = UU, this.ld = !1
      }
      attached() {
        this.ld = 0 === this.buttons.length
      }
      write(UU) {
        if (this.ld) return;
        const uU = new Uint8Array(xU.P),
          FU = new Uint8Array(xU.P);
        let tU = 0,
          aU = 0;
        for (const {
            id: gU,
            keycode: pU
          }
          of this.buttons) {
          if (tU === xU.P) break;
          const {
            read: UU,
            written: nU
          } = Tt.encodeInto(gU, Ht.subarray(aU, aU + xU.L));
          if (UU < gU.length) continue;
          const NU = Ot.h[pU];
          uU[tU] = "number" === typeof NU ? NU : 0, FU[tU] = nU, tU++, aU += nU
        }
        this.ld = (0, xU.ve)(UU, 0, tU, uU, FU, Ht.subarray(0, aU))
      }
    }

    function wt(UU, uU, FU) {
      const tU = Tt.encode(uU);
      return tU.length <= xU.L && function(UU, uU, FU, tU) {
        return (0, NF.e)(), (0, xU.Ff)(UU, uU, FU, tU)
      }(UU, 0, FU ? 1 : 0, tU)
    }
    var Yt = FU(42604);
    const Vt = new TextDecoder,
      Dt = new TextEncoder,
      Ua = new Uint8Array(0),
      ua = [0, 0, 0],
      Fa = {
        off: xU.Nd.Off,
        key: xU.Nd.Key,
        touch: xU.Nd.Touch
      };
    class ta {
      constructor(UU) {
        var uU;
        this.options = UU, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new mt, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = EU.o.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Rt, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.bo = UU => {
          if ((0, KU.h)(UU)) throw UU;
          this.onError(UU)
        }, this.api = UU.api, this.tables = UU.tables, this.onError = null !== (uU = UU.onError) && void 0 !== uU ? uU : UU => {
          console.error("Error in client game callback", UU)
        }, this.renderFrame = new lt(this.api, UU.screenBandY), this.live = new Qt(this.api), this.chunks = new Au(this.api.memory, (() => this.api.apiView)), this.items = new QF({
          api: this.api,
          tables: UU.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: UU.beforeOp
        });
        const FU = () => this.stopped() ? null : this.cmd,
          tU = () => this.sessionLive;
        this.entityInfoWatch = new dt({
          cmd: FU,
          onError: this.onError
        }), this.entityInfo = new At({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: tU
        }), this.particles = new VF({
          cmd: FU,
          isSessionLive: tU,
          onError: this.onError
        }), this.clientApi = new hF({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: UU.tables,
          cmd: FU,
          sendCmd: () => this.sendCmd(),
          isSessionLive: tU,
          beforeWrite: () => {
            var uU;
            if (this.stopped()) return !1;
            const FU = this.generation;
            return !1 !== (null === (uU = UU.beforeWrite) || void 0 === uU ? void 0 : uU.call(UU)) && FU === this.generation
          },
          playerDbId: () => {
            const UU = this.session;
            if (null === UU) throw new Error("No game session has started, so the local player has no DB id");
            return UU.playerDbId
          },
          playSound: UU.playSound,
          preloadSounds: UU.preloadSounds,
          hasPackModel: UU.hasPackModel,
          connectionSuspended: UU.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new HU({
          api: this.api,
          reportError: uU => {
            var FU;
            this.bo(uU), null === (FU = UU.reportCameraFault) || void 0 === FU || FU.call(UU, uU)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: UU.cameraScreen,
          showFacing: UU.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Jt(this.items, this.tables, (() => this.localPlayerAlive()), this.bo), this.itemSources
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
      clickCodeBlock(UU) {
        const uU = this.sessionLive ? this.sendCmd() : null;
        return null !== uU && (FU = uU, tU = 0, aU = UU[0], gU = UU[1], pU = UU[2], (0, NF.e)(), (0, xU.Be)(FU, tU, aU, gU, pU));
        var FU, tU, aU, gU, pU
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(UU) {
        const uU = this.liveCmd();
        return null === uU ? (this.pendingZoom = UU, !1) : (this.pendingZoom = null, (0, xU.Bg)(uU, 0, UU, 1))
      }
      pR(UU) {
        const uU = this.stopped() ? null : this.cmd;
        return null !== uU && (0, xU.wg)(uU, 0, UU ? 1 : 0)
      }
      respawn() {
        const UU = this.sessionLive ? this.sendCmd() : null;
        return null !== UU && (uU = UU, FU = 0, (0, NF.e)(), (0, xU.Uf)(uU, FU));
        var uU, FU
      }
      bindCustomButtonKeys(UU) {
        this.customButtons.set(UU)
      }
      pressCustomButton(UU, uU) {
        const FU = this.sessionLive ? this.sendCmd() : null;
        return null !== FU && wt(FU, UU, uU)
      }
      padMove(UU, uU, FU, tU, aU, gU) {
        const pU = this.liveCmd();
        return null !== pU && (0, xU.nf)(pU, 0, UU, uU, FU, tU, aU, gU)
      }
      thirdPersonFor(UU) {
        const uU = this.liveCmd();
        return null !== uU && (0, xU.Eg)(uU, 0, null !== UU && void 0 !== UU ? UU : 1 / 0)
      }
      send(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== tU && dF(tU, FU ? WU.rd : 0, UU, (0, BU.g)(uU))
      }
      socketAttached(UU) {
        this.openSocket = UU, this.socketLeftSinceAttach = !1
      }
      socketDetached(UU) {
        this.openSocket === UU && (this.openSocket = 0)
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
      attach(UU) {
        const uU = () => UU.isStopped;
        this.stopped = uU, this.cmd = UU.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const FU = this.api.apiView;
        this.overflowGen = xU.x.eventOverflowGen(FU, 0), this.resyncOwed = 0 !== xU.x.eventOverflowMask(FU, 0), UU.setGameHost(this), UU.setEventWalker((UU => {
          this.api.walk(UU, this, uU)
        }))
      }
      watchPromptPick(UU) {
        this.promptWatch = UU, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : aa(xU.x.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? xU.xc.None : xU.x.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : xU.x.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === UU || UU >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, UU, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(UU) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(UU)
      }
      netEvent(UU) {
        "connection" === UU.type ? UU.phase === WU.F.Activated && UU.conn !== this.activeConn && UU.conn > this.closedThrough ? (this.endSession(), this.activeConn = UU.conn, this.endGameGrants(), this.dropGameCamera()) : UU.phase !== WU.F.Left && UU.phase !== WU.F.Closed || UU.conn !== this.activeConn ? UU.phase === WU.F.Resumed && 0 !== this.activeConn && UU.conn > this.closedThrough && (this.activeConn = UU.conn) : this.closeGame() : UU.conn === this.activeConn && 0 !== UU.conn && (UU.QN === It.s ? this.gunHit(UU.payload) : UU.QN === ot.nc.EditItemCraftingRecipes || UU.QN === It.M ? this.items.touch() : (this.serverOptions(UU), this.gameMessage(UU)));
        const uU = this.options.onNetEvent;
        uU && this.guard((() => {
          uU(UU)
        }))
      }
      serverOptions(UU) {
        const uU = this.options.serverOptions,
          FU = uU ? this.decoded(Wt, UU) : null;
        if (uU && FU) {
          this.guard((() => {
            uU.applyNewClientOptions(FU)
          }));
          const UU = FU.holdThirdPerson;
          void 0 !== UU && (this.thirdPersonWanted = UU, this.writeOwedThirdPerson())
        }
      }
      gameMessage(UU) {
        let uU = null;
        try {
          uU = function(UU) {
            if ("message" !== UU.type || UU.QN !== ot.nc.GameCodeMessage || UU.payloadKind !== WU.mc.Msgpack) return null;
            const uU = (0, BU.d)(UU.payload);
            if (null === uU || "object" !== typeof uU || "string" !== typeof uU.messageType) throw new Error("GameCodeMessage without a messageType");
            return uU
          }(UU)
        } catch (FU) {
          this.sessionLive && this.onError(FU)
        }
        if (uU) {
          const {
            messageType: UU,
            data: FU
          } = uU;
          if ((0, JU.d)(UU)) return void this.guard((() => {
            (0, JU.b)(UU, FU)
          }));
          "freeCamPerms" === UU && this.freeCam.setGame(FU) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (uU => {
            uU.onReceivedMessageFromServer(UU, FU)
          }))
        }
      }
      decoded(UU, uU) {
        try {
          return UU(uU)
        } catch (FU) {
          return this.onError(FU), null
        }
      }
      setClientFreeCameraGrant(UU, uU) {
        this.freeCam.setClient(UU, uU), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(UU) {
        this.freeCam.setMovesFly(UU), this.writeFreeCam()
      }
      setBlockHighlight(UU) {
        this.highlight = UU, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const UU = this.thirdPersonWanted;
        UU !== this.thirdPersonHeld && this.thirdPersonFor(UU ? void 0 : 0) && (this.thirdPersonHeld = UU)
      }
      writeOwedHighlight() {
        const UU = this.liveCmd();
        if (null === UU || !this.highlightOwed) return;
        const uU = this.highlight;
        this.highlightOwed = null === uU ? !(0, xU.Ye)(UU, 0, ua, ua, 0) : !(0, xU.Ye)(UU, 0, uU.pos, uU.normal, 1)
      }
      localPlayerBound(UU) {
        var uU, FU;
        if (0 === this.activeConn || this.sessionLive && UU === this.boundId) return;
        const tU = this.sessionLive;
        let aU, gU, pU, nU;
        this.endSession(), tU && this.restartGameCamera();
        try {
          var NU;
          this.session = null;
          const UU = this.options.sessionInfo(this.activeConn);
          if (this.session = UU, !UU) return;
          aU = UU.gameNameWithVariation, gU = null !== (NU = (0, yU.Ub)(aU)) && void 0 !== NU ? NU : void 0, pU = (0, cU.r)(UU.lobbyName), nU = (0, cU.I)(UU.lobbyName)
        } catch (qU) {
          return void this.onError(qU)
        }
        const dU = {
          localPlayerId: String(UU)
        };
        let AU = {},
          oU = [];
        try {
          var WU, KU;
          AU = null !== (WU = null === (KU = this.options.gameFactory((0, yU.Yb)(aU))) || void 0 === KU ? void 0 : KU(nU, pU, gU, dU)) && void 0 !== WU ? WU : {}
        } catch (qU) {
          this.bo(qU)
        }
        try {
          var xU, LU;
          oU = (0, zU.d)(null === (xU = (LU = this.options).defaultPlugins) || void 0 === xU ? void 0 : xU.call(LU, nU, pU, gU, dU), AU.plugins)
        } catch (qU) {
          this.bo(qU)
        }
        const eU = [AU, ...oU];
        this.owners = eU, this.tickers = eU.filter((UU => void 0 !== UU.Bo)), this.renderers = eU.filter((UU => void 0 !== UU.onAfterRender)), this.receivers = eU.filter((UU => void 0 !== UU.onReceivedMessageFromServer)), this.writeAltVeto(eU), this.writeHooks(eU), this.writePublicLobby(nU), this.writeLocalDbId(null !== (uU = null === (FU = this.session) || void 0 === FU ? void 0 : FU.playerDbId) && void 0 !== uU ? uU : null), this.boundId = UU, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(eU, (UU => {
          var uU;
          null === (uU = UU.onCreate) || void 0 === uU || uU.call(UU, this.clientApi)
        }));
        const bU = this.generation;
        setTimeout((() => {
          bU === this.generation && !0 === this.tables.getClientOption("creative") && zt(this.tables)
        }), 0)
      }
      chunkSlot(UU, uU, FU, tU, aU, gU) {
        this.chunks.apply(UU, uU, FU, tU, aU, gU)
      }
      entityAdded(UU) {
        var uU;
        this.entityInfo.stale(UU), null === (uU = this.options.replayEntities) || void 0 === uU || uU.entityAdded(UU)
      }
      entityInfoChanged(UU) {
        var uU;
        this.entityInfo.stale(UU), null === (uU = this.options.replayEntities) || void 0 === uU || uU.entityInfoChanged(UU)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const UU = performance.now();
          this.round(this.tickers, ga), (0, it.c)(performance.now() - UU)
        }
      }
      afterWalk(UU) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const uU = this.options.replayEntities;
        uU && this.guard((() => {
          this.entityInfoWatch.want(Nt, uU.wantsWatch), uU.flush(this.entityInfoWatch.on)
        }));
        const FU = this.api.apiView,
          tU = xU.x.frameMs(FU, 0);
        kt.k.frame(tU, xU.x.heading(FU, 0), xU.x.pitch(FU, 0), kt.e[UU]);
        const aU = (0, it.i)(UU, tU);
        if (null !== aU) {
          const UU = this.renderFrame;
          this.guard((() => {
            (0, xt.c)().turnDamageIndicators(UU.cameraHeading), (0, xt.c)().turnSoundCues(UU.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(aU)
          })), this.round(this.renderers, (uU => {
            uU.onAfterRender(aU, UU)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== aU)
        } catch (pU) {
          this.bo(pU)
        }
        this.showZoom(), this.items.flush(this.bo), this.writePromptWatch(), this.writeCustomButtons();
        const gU = this.ticks;
        this.ticks = 0, (0, it.f)(gU, UU, aU, this.bo)
      }
      entityRemoved(UU) {
        this.live.despawned(UU), this.entityInfo.removed(UU)
      }
      ackEventOverflow() {
        const UU = this.api.apiView,
          uU = xU.x.eventOverflowGen(UU, 0),
          FU = uU - this.overflowGen >>> 0;
        if (0 === FU && !this.resyncOwed) return;
        this.overflowGen = uU;
        const tU = xU.x.eventOverflowMask(UU, 0),
          aU = this.cmd;
        0 === tU || null === aU || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, xU.Ie)(aU, 0, tU);
        const gU = this.options.onEventOverflow;
        0 !== FU && gU && this.guard((() => {
          gU(tU, FU)
        }))
      }
      gameCall(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
        if (UU === xU.kc.Director) try {
          return this.scriptedCamera.call(uU, FU, tU, aU, gU, pU)
        } catch (dU) {
          return this.bo(dU), xU.qb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return UU === xU.kc.AltVeto ? xU.n.Allow : 0;
        try {
          return this.callGames(UU, uU, FU, tU, aU, gU, pU, nU)
        } catch (dU) {
          throw (0, KU.h)(dU) && (this.fault = dU), dU
        }
      }
      takeFault() {
        const UU = this.fault;
        return this.fault = void 0, UU
      }
      callGames(UU, uU, FU, tU, aU, gU, pU, nU) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: NU
        } = this.options, dU = String(this.boundId);
        switch (UU) {
          case xU.kc.AltVeto:
          case xU.kc.AltAction: {
            const nU = 0 !== pU,
              [AU, oU, WU] = nU ? [uU, FU, tU] : [void 0, void 0, void 0],
              KU = nU ? NU.nameOfId(aU) : "Air",
              LU = aa(gU);
            if (UU === xU.kc.AltAction) return this.first((UU => {
              var uU;
              return null === (uU = UU.onPlayerAltAction) || void 0 === uU ? void 0 : uU.call(UU, dU, AU, oU, WU, KU, LU)
            })), 0;
            const eU = this.first((UU => {
              var uU;
              return null === (uU = UU.onPlayerAttemptAltAction) || void 0 === uU ? void 0 : uU.call(UU, dU, AU, oU, WU, KU, LU)
            }));
            return "preventAction" === eU ? xU.n.Prevent : "preventPlacement" === eU ? xU.n.PreventPlacement : xU.n.Allow
          }
          case xU.kc.Click: {
            const UU = nU,
              AU = 0 !== (UU & xU._.Alt),
              oU = 0 !== (UU & xU._.HasPos),
              WU = oU ? NU.nameOfId(aU) : "Air",
              [KU, LU, eU] = oU ? [uU, FU, tU] : [null, null, null],
              bU = aa(gU),
              qU = 0 !== (UU & xU._.Up),
              CU = aa(pU);
            if (0 === (UU & xU._.AttackOnly) && this.first((UU => {
                var uU, FU;
                return qU ? null === (uU = UU.onPlayerClickUp) || void 0 === uU ? void 0 : uU.call(UU, dU, AU, KU, LU, eU, WU, bU) : null === (FU = UU.onPlayerClick) || void 0 === FU ? void 0 : FU.call(UU, dU, AU, KU, LU, eU, WU, bU)
              })), !qU && !AU && null !== CU) {
              const UU = this.clientApi.getPositionView(CU),
                uU = UU ? [UU[0], UU[1], UU[2]] : [0, 0, 0];
              this.first((UU => {
                var FU;
                return null === (FU = UU.onPlayerAttackEntity) || void 0 === FU ? void 0 : FU.call(UU, dU, CU, uU)
              }))
            }
            return 0
          }
          case xU.kc.ChangeBlock: {
            const UU = NU.nameOfId(aU),
              pU = NU.nameOfId(gU);
            return this.first((aU => {
              var gU;
              return null === (gU = aU.onPlayerChangeBlock) || void 0 === gU ? void 0 : gU.call(aU, dU, uU, FU, tU, UU, pU)
            })), 0
          }
          case xU.kc.DropItem: {
            const UU = NU.nameOfId(uU);
            return this.first((uU => {
              var aU;
              return null === (aU = uU.onPlayerDropItem) || void 0 === aU ? void 0 : aU.call(uU, dU, UU, FU, tU)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${UU}`)), 0
        }
      }
      changeBlockFail(UU, uU, FU, tU, aU, gU, pU) {
        const nU = aU === xU.Yc ? null : Vt.decode(this.api.eventBytes(gU, Math.min(aU, pU)));
        this.failures.push({
          nt: [UU, uU, FU],
          Nt: tU,
          dt: nU
        })
      }
      changeBlockFailEnd() {
        const UU = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (uU => {
          var FU;
          null === (FU = uU.onChangeBlockFail) || void 0 === FU || FU.call(uU, UU)
        })), this.ao("blockChangeRefused", null), this.ao("EditBoard", {
          pos: null
        }), this.ao("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(UU, uU, FU, tU, aU, gU) {
        UU === xU.Bc.ChestOpened ? this.items.chestOpened(FU, tU, aU) : UU !== xU.Bc.Synced && UU !== xU.Bc.ChestClosed && UU !== xU.Bc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(UU, uU, FU, tU) {
            switch (UU) {
              case xU.Bc.Synced:
                pU.h.ao("syncedInvenFromServer");
                break;
              case xU.Bc.ChestOpened:
              case xU.Bc.ChestClosed:
                pU.h.ao("chestToggleFromServer", UU === xU.Bc.ChestOpened, !0);
                break;
              case xU.Bc.ChestRefreshed:
                pU.h.ao("chestRefreshedFromServer");
                break;
              case xU.Bc.EnchantingTable:
                pU.h.ao("enchantingTable", {
                  iA: tU,
                  position: FU
                });
                break;
              case xU.Bc.HotbarRequest:
                pU.h.ao("setSelectedInventorySlotI", uU, !0);
                break;
              case xU.Bc.Scrolled:
                pU.h.ao("ScrollInventorySlot", uU);
                break;
              case xU.Bc.NumberKey:
                pU.h.ao("numkeyPressed", uU + 1);
                break;
              case xU.Bc.DropRequested:
                pU.h.ao("DropInvenItem", 0 !== uU);
                break;
              default:
                throw new KU.b(`InventoryEvent of no kind: what ${UU}`)
            }
          }(UU, uU, [FU, tU, aU], gU)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(UU, uU, FU, tU) {
        this.ao("shotPlayer", {
          playerId: String(UU),
          damage: uU,
          wasCrit: 0 !== tU,
          distance: FU
        })
      }
      localHurt(UU, uU) {
        this.ao("closeShopOnDamaged", null), this.guard((() => {
          pU.h.ao("damagedByOtherPlayer", {
            wu: null,
            direction: Number.isNaN(uU) ? null : uU,
            au: UU
          })
        }))
      }
      attackHit(UU, uU, FU, tU, aU) {
        this.guard((() => {
          pU.h.ao("yourAttackHit", {
            Hu: tU,
            screenPos: this.renderFrame.projectDirectionToScreenPos([UU, uU, FU]),
            hitSelf: aU
          })
        }))
      }
      physicsType(UU) {
        this.localPhysicsType = UU, this.ao("PlayerPhysicsTypeUpdate", UU)
      }
      vehicleEffect(UU, uU, FU, tU, aU) {
        this.guard((() => {
          UU === WU.Fd.UPDATE ? (0, ZU.j)(uU, {
            icon: FU,
            level: tU,
            displayName: null,
            durationMs: aU
          }) : SU.c.remove(uU)
        }))
      }
      zoomChanged(UU) {
        this.zoom = UU, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.ao("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.ao("showBottomMessage", Yt.c)
      }
      showZoom() {
        const UU = this.scriptedCamera.holdsView();
        !this.zoomUnshown || UU && this.zoomHeld || (this.zoomUnshown = !1, this.ao("cameraZoomSet", this.zoom)), this.zoomHeld = UU
      }
      gunHit(UU) {
        this.guard((() => {
          const {
            wu: uU,
            Yu: FU
          } = (0, rt.e)(It.s, UU);
          pU.h.ao("damagedByOtherPlayer", {
            wu: uU,
            direction: FU
          })
        }))
      }
      uiEvent(UU, uU, FU, tU, aU, gU, pU, nU) {
        this.guard((() => {
          Lt(UU, uU, [FU, tU, aU], gU, this.items, this.options.tables, (() => Vt.decode(this.api.eventBytes(pU, nU))))
        }))
      }
      writeAltVeto(UU) {
        const uU = this.cmd;
        if (!uU) return;
        let FU;
        try {
          FU = function(UU, uU) {
            const FU = new Set;
            let tU = !1;
            for (const aU of UU)
              if (aU.onPlayerAttemptAltAction) {
                if (tU = !0, !aU.altVetoBlocks) return {
                  mode: xU.ne.All,
                  roots: []
                };
                for (const UU of aU.altVetoBlocks) FU.add(uU.getMetaInfo(UU).rootId)
              } return tU ? FU.size > xU.Mc ? {
              mode: xU.ne.All,
              roots: []
            } : {
              mode: xU.ne.Filter,
              roots: [...FU]
            } : {
              mode: xU.ne.Off,
              roots: []
            }
          }(UU, this.options.tables)
        } catch (aU) {
          this.onError(aU), FU = {
            mode: xU.ne.All,
            roots: []
          }
        }
        if (FU.mode === xU.ne.Off && !this.vetoSet) return;
        const tU = new Uint8Array(new Uint32Array(FU.roots).buffer);
        (0, xU.bg)(uU, 0, FU.mode, FU.roots.length, tU) ? this.vetoSet = FU.mode !== xU.ne.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(UU) {
        const uU = this.cmd;
        if (!uU) return;
        const FU = function(UU) {
          let uU = 0;
          for (const FU of UU) FU.onPlayerAltAction && (uU |= 1 << xU.kc.AltAction), (FU.onPlayerClick || FU.onPlayerClickUp || FU.onPlayerAttackEntity) && (uU |= 1 << xU.kc.Click), FU.onPlayerChangeBlock && (uU |= 1 << xU.kc.ChangeBlock), FU.onPlayerDropItem && (uU |= 1 << xU.kc.DropItem);
          return uU
        }(UU);
        (0 !== FU || this.hooksSet) && ((0, xU.lg)(uU, 0, FU) ? this.hooksSet = 0 !== FU : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const UU = this.cmd;
        UU && !this.stopped() && this.customButtons.write(UU)
      }
      writePromptWatch() {
        const UU = this.cmd,
          uU = this.promptWatch;
        uU !== this.promptWatchSent && UU && !this.stopped() && (0, xU.Jg)(UU, 0, Fa[uU]) && (this.promptWatchSent = uU)
      }
      writePublicLobby(UU) {
        const uU = this.cmd;
        uU && UU !== this.writtenPublicLobby && ((0, xU.xg)(uU, 0, UU ? 1 : 0) ? this.writtenPublicLobby = UU : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(UU) {
        const uU = this.cmd;
        uU && ((0, xU.pg)(uU, 0, null === UU ? 0 : 1, null === UU ? Ua : Dt.encode(UU)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(UU) {
        const uU = this.generation;
        for (const tU of this.owners) {
          if (uU !== this.generation) break;
          try {
            const uU = UU(tU);
            if (void 0 !== uU) return uU
          } catch (FU) {
            this.bo(FU)
          }
        }
      }
      ao(UU, uU) {
        this.guard((() => {
          pU.h.ao(UU, uU)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (UU) {
          this.bo(UU)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (UU) {
          this.bo(UU)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = EU.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const UU = this.owners;
        let uU;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (tU) {
          uU = tU
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (tU) {
          uU ??= tU
        }
        this.round(UU, pa, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (tU) {
          uU ??= tU
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (tU) {
          uU ??= tU
        }
        const FU = this.options.onSessionEnd;
        if (FU) try {
          FU()
        } catch (tU) {
          this.onError(tU)
        }
        void 0 !== uU && this.bo(uU)
      }
      round(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = this.generation;
        for (const gU of UU) {
          if (tU !== this.generation) break;
          try {
            uU(gU)
          } catch (aU) {
            FU ? this.onError(aU) : this.bo(aU)
          }
        }
      }
      guard(UU) {
        try {
          UU()
        } catch (uU) {
          this.bo(uU)
        }
      }
    }

    function aa(UU) {
      return UU === xU.$c ? null : String(UU)
    }

    function ga(UU) {
      UU.Bo(WU.xd)
    }

    function pa(UU) {
      var uU;
      null === (uU = UU.onClose) || void 0 === uU || uU.call(UU)
    }

    function na(UU, uU) {
      UU.watch((() => {
        const FU = function(UU) {
          const uU = [],
            FU = Math.min(st, UU.length);
          for (let aU = 0; aU < FU; aU++) {
            var tU;
            const FU = null === (tU = UU.slot(aU)) || void 0 === tU ? void 0 : tU.typeObj,
              gU = FU ? (0, vt.gunTypeOf)(FU.id) : void 0;
            void 0 !== gU && uU.push(Pu[gU])
          }
          return uU
        }(UU);
        FU.length > 0 && (uU.preload(FU.flatMap((UU => Xu(UU)))), uU.preload(Xu(hu)))
      }))
    }
    var Na = FU(39659),
      da = FU(6491),
      Aa = FU(39698),
      oa = FU(39651),
      Wa = FU(39687);

    function Ka(UU) {
      const uU = (0, Na.countDecodesAs)(new da.Howl({
          src: [...(0, oa.t)(UU).src],
          pool: 15,
          preload: !1
        }), "sound"),
        FU = uU.load.bind(uU);
      return uU.load = () => (uU._preload = !0, (0, Wa.e)(UU), FU()), uU
    }

    function xa(UU, uU, FU) {
      const tU = UU.listener;
      if (tU.positionX) La(tU.positionX, uU, FU, 0), La(tU.positionY, uU, FU, 1), La(tU.positionZ, uU, FU, 2), La(tU.forwardX, uU, FU, 3), La(tU.forwardY, uU, FU, 4), La(tU.forwardZ, uU, FU, 5), La(tU.upX, uU, FU, 6), La(tU.upY, uU, FU, 7), La(tU.upZ, uU, FU, 8);
      else {
        let UU = !1;
        for (let tU = 0; tU < 9; tU++) UU ||= uU[tU] !== FU[tU];
        UU && (tU.setPosition(uU[0], uU[1], uU[2]), tU.setOrientation(uU[3], uU[4], uU[5], uU[6], uU[7], uU[8]), FU.set(uU))
      }
    }

    function La(UU, uU, FU, tU) {
      uU[tU] !== FU[tU] && (UU.value = uU[tU], FU[tU] = uU[tU])
    }
    class ea {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(UU) {
        this.pose.set(UU);
        const uU = da.Howler.ctx;
        return !!uU && (uU !== this.watchedCtx && (this.watchedCtx = uU, this.written.fill(Number.NaN), uU.addEventListener("statechange", (() => {
          "running" === uU.state && xa(uU, this.pose, this.written)
        }))), "running" === uU.state && xa(uU, UU, this.written), !0)
      }
      muffle(UU) {
        (0, Aa.d)(UU)
      }
    }
    var ba = FU(39912),
      qa = FU(42584);
    let Ca = null,
      va = null;

    function ia() {
      return null === Ca && (Ca = document.createElement("div"), Ca.className = "WasmCameraLayer", Ca.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Ca)), Ca
    }

    function sa() {
      return va ??= new qa.d(new ba.h(ia)), va
    }

    function Ga() {
      var UU;
      null === (UU = va) || void 0 === UU || UU.clear(), Pa(null)
    }

    function Pa(UU) {
      tU.d.get("scriptedCameraFacing") !== UU && tU.d.set({
        scriptedCameraFacing: UU
      })
    }
    var ha = FU(11425),
      Ea = FU(11361),
      ya = FU(42625),
      ca = FU(44679),
      za = FU(5294);
    const Ja = Object.entries(xU.gc).reduce(((UU, uU) => {
      let [FU, tU] = uU;
      return UU[tU] = FU, UU
    }), []);

    function Sa(UU, uU) {
      var FU;
      return 0 !== ((null !== (FU = UU.itemFlags[uU]) && void 0 !== FU ? FU : 0) & xU.Dc.Stackable)
    }
    const Za = /^(0|[1-9][0-9]*)$/,
      ja = {
        displayName: (UU, uU) => (0, vt.displayNameOf)(uU),
        description: (UU, uU) => (0, vt.descriptionOf)(uU),
        type: (UU, uU) => (0, vt.itemTypeOf)(uU),
        clipSize: (UU, uU) => (0, vt.clipSizeOf)(uU),
        armourReduction: (UU, uU) => (0, vt.armourReductionOf)(uU),
        scopeType: (UU, uU) => (0, vt.scopeTypeOf)(uU),
        stackable: Sa,
        harvestType: (UU, uU) => Ja[UU.blockHarvestTypes[uU]],
        harvestLevel: (UU, uU) => {
          const FU = UU.blockHarvestLevels[uU];
          return FU === xU.Jc ? void 0 : FU
        },
        harvests: (UU, uU) => {
          var FU;
          const tU = null !== (FU = UU.itemHarvests[uU]) && void 0 !== FU ? FU : 0;
          return 0 !== tU ? Ja[tU] : void 0 === (0, vt.harvestsNullLevelOf)(uU) ? void 0 : null
        },
        level: (UU, uU) => {
          var FU, tU;
          const aU = null !== (FU = UU.itemLevels[uU]) && void 0 !== FU ? FU : xU.Jc;
          return aU !== xU.Jc ? aU : null !== (tU = (0, vt.harvestsNullLevelOf)(uU)) && void 0 !== tU ? tU : void 0
        }
      };

    function Qa(UU, uU, FU) {
      return Ia(new Uint8Array(Math.floor(UU.length / uU)), UU, uU, FU)
    }

    function ra(UU, uU, FU) {
      return Ia(new Uint16Array(Math.floor(UU.length / uU)), UU, uU, FU)
    }

    function Ia(UU, uU, FU, tU) {
      const aU = new DataView(uU.buffer, uU.byteOffset, uU.byteLength);
      for (let gU = 0; gU < UU.length; gU++) UU[gU] = tU(aU, gU * FU);
      return UU
    }
    class ka {
      constructor(UU, uU) {
        this.options = uU, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = UU => {
          const uU = this.idOf(UU);
          if (void 0 === uU) throw new Error(`No item is named ${UU}, an item's root`);
          return uU
        };
        const FU = uU => {
            const FU = uU();
            return new Uint8Array(UU.memory().buffer, UU.scratch(), FU).slice()
          },
          tU = (new TextDecoder).decode(FU((() => UU.queries.itemNames()))).split("\n"),
          aU = FU((() => UU.queries.blockProps())),
          gU = FU((() => UU.queries.itemProps()));
        this.props = {
          blockFlags: Qa(aU, xU.E.BYTES, xU.E.flags),
          blockHarvestTypes: Qa(aU, xU.E.BYTES, xU.E.harvestType),
          blockHarvestLevels: Qa(aU, xU.E.BYTES, xU.E.harvestLevel),
          blockAttachedTops: ra(aU, xU.E.BYTES, xU.E.attachedTop),
          itemFlags: Qa(gU, xU.Fc.BYTES, xU.Fc.flags),
          itemHarvests: Qa(gU, xU.Fc.BYTES, xU.Fc.harvests),
          itemLevels: Qa(gU, xU.Fc.BYTES, xU.Fc.level)
        }, (0, za.k)(Object.freeze(tU)), (0, ca.h)()
      }
      idOf(UU) {
        if ("number" === typeof UU) return void 0 === (0, za.f)(UU) ? void 0 : UU;
        const uU = (0, za.c)(UU);
        return void 0 === uU && Za.test(UU) ? void 0 === (0, za.f)(+UU) ? void 0 : +UU : uU
      }
      getMetaInfo(UU) {
        if (!UU || UU === ha.c) return ha.g;
        const uU = this.idOf(UU);
        if (void 0 === uU) throw new Error(`Item ${UU} not found in registry`);
        return this.metaOf(uU)
      }
      blockRootId(UU) {
        return 0 !== UU && void 0 !== (0, za.f)(UU) ? this.metaOf(UU).rootId : UU
      }
      metaOf(UU) {
        return this.metas[UU] ??= (0, Ea.m)((0, za.f)(UU), UU, this.rootIdOf, (0, vt.rootMetaDescOf)(UU))
      }
      getItemId(UU) {
        if (!UU || UU === ha.c) return 0;
        const uU = this.idOf(UU);
        if (void 0 === uU) throw new Error(`Invalid block name. You sent ${UU}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return uU
      }
      getItemName(UU) {
        if (!UU || UU === ha.c) return ha.c;
        const uU = this.idOf(UU);
        if (void 0 === uU) throw new Error(`Item ${UU} not found in registry`);
        return (0, za.f)(uU)
      }
      blockNameToBlockId(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (UU === ha.c) return 0;
        let FU = this.idOf(UU);
        if (void 0 === FU || !this.isBlockId(FU)) {
          const uU = UU.indexOf("|"),
            tU = uU > 0 ? (0, za.c)(UU.slice(0, uU)) : void 0;
          FU = void 0 !== tU && this.isBlockId(tU) && (0, vt.rootMetaDescOf)(tU) === UU ? tU : void 0
        }
        if (void 0 !== FU) return FU;
        if (!uU) throw new Error(`Invalid block name. You sent ${UU}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(UU) {
        return UU > 0 && UU < this.props.blockFlags.length
      }
      nameOfId(UU) {
        return 0 !== UU && (0, za.f)(UU) || ha.c
      }
      itemType(UU) {
        const uU = UU ? this.idOf(UU) : void 0;
        if (!uU) return null;
        let FU = this.types.get(uU);
        return void 0 === FU && (FU = Object.freeze({
          id: uU,
          name: (0, za.f)(uU),
          meta: this.getMetaInfo(uU),
          stackable: Sa(this.props, uU),
          type: (0, vt.itemTypeNameOf)(uU),
          clipSize: (0, vt.clipSizeOf)(uU),
          scopeType: (0, vt.scopeTypeOf)(uU),
          showsAimingUi: (0, vt.showsAimingUi)(uU)
        }), this.types.set(uU, FU)), FU
      }
      getItemStat(UU, uU) {
        if (ya.b.has(uU)) {
          const FU = "minChargeStateToUse" === uU ? this.getMetaInfo(UU).rootName : this.getItemName(UU),
            tU = this.options.get((0, ya.d)(FU, uU));
          if (null !== tU && void 0 !== tU) return tU
        }
        return this.defaultStat(UU, uU, this.statOf(uU))
      }
      getDisplayName(UU) {
        return this.getItemStat(UU, "displayName")
      }
      getDefaultItemStat(UU, uU) {
        return this.defaultStat(UU, uU, this.statOf(uU))
      }
      statOf(UU) {
        const uU = ja[UU];
        return void 0 === uU && function(UU, uU) {
          throw new Error(`ClientApi.${UU} is not available yet in the wasm client (${uU})`)
        }(`getItemStat("${UU}")`, `a table of the stat: the wasm client answers ${Object.keys(ja).join(", ")}`), uU
      }
      defaultStat(UU, uU, FU) {
        const tU = this.idOf(UU),
          aU = void 0 === tU ? void 0 : FU(this.props, tU);
        return null !== aU && void 0 !== aU || "displayName" !== uU ? aU : this.getItemName(UU)
      }
      getClientOption(UU) {
        return this.options.get(UU)
      }
      getGunStats(UU) {
        return this.getClientOption(`${UU}GunStats`)
      }
      watchClientOption(UU, uU) {
        return this.options.subscribe(UU, uU)
      }
      isSolidBlockId(UU) {
        var uU;
        return 0 !== ((null !== (uU = this.props.blockFlags[UU]) && void 0 !== uU ? uU : 0) & xU.A.Solid)
      }
      isStackableId(UU) {
        return Sa(this.props, UU)
      }
      isFluidBlockId(UU) {
        var uU;
        return 0 !== ((null !== (uU = this.props.blockFlags[UU]) && void 0 !== uU ? uU : 0) & xU.A.Fluid)
      }
      canPlaceOverBlockId(UU) {
        var uU;
        return 0 !== ((null !== (uU = this.props.blockFlags[UU]) && void 0 !== uU ? uU : 0) & xU.A.PlaceOver)
      }
      attachedTopOf(UU) {
        var uU;
        return null !== (uU = this.props.blockAttachedTops[UU]) && void 0 !== uU ? uU : 0
      }
      isDroplessBlockId(UU) {
        return (0, vt.dropsNothing)(UU)
      }
    }

    function Ba(UU, uU) {
      const FU = new Map;
      return (tU, aU) => {
        const gU = uU.idOf(tU),
          pU = void 0 === gU ? null : (tU => {
            let aU = FU.get(tU);
            if (void 0 === aU) {
              const gU = UU.queries.salvageRecipe(tU),
                pU = new DataView(UU.memory().buffer, UU.scratch(), gU),
                nU = [];
              for (let UU = 0; UU + xU.$d.BYTES <= gU; UU += xU.$d.BYTES) nU.push(Object.freeze({
                item: uU.nameOfId(xU.$d.item(pU, UU)),
                amt: xU.$d.amount(pU, UU)
              }));
              aU = 0 === nU.length ? null : Object.freeze(nU), FU.set(tU, aU)
            }
            return aU
          })(gU);
        if (null === pU || void 0 === aU) return pU;
        const nU = aU <= 0 ? 1 : aU;
        return pU.map((UU => {
          let {
            item: uU,
            amt: FU
          } = UU;
          return {
            item: uU,
            amt: FU * nU
          }
        }))
      }
    }
    var Ma = FU(39340),
      Xa = FU(36719),
      Ra = FU(36903),
      fa = FU(10960),
      la = FU(39814),
      Oa = FU(44517),
      Ta = FU(54256);
    const Ha = -1,
      ma = new Uint8Array(0),
      wa = new TextEncoder;

    function Ya(UU) {
      if (null === UU) return null;
      const uU = wa.encode(UU);
      return uU.byteLength < WU.Fc ? uU : uU.subarray(0, WU.Fc - 1)
    }
    class Va {
      constructor(UU) {
        this.deps = UU, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ha, this.keyframesSettled = !1, this.reloadFrom = Ha
      }
      reloadKeyframes() {
        var UU, uU;
        this.keyframesVersion = Ha, this.reloadFrom = null !== (UU = null === (uU = this.view()) || void 0 === uU ? void 0 : uU.version) && void 0 !== UU ? UU : Ha
      }
      setPlayback(UU) {
        const uU = 1 === this.deps.core.rnU(UU);
        return uU && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ha, this.reloadFrom = Ha), uU
      }
      async open(UU, uU) {
        const FU = await this.deps.replay.open(UU, uU);
        return "opening" === FU && (this.reloadKeyframes(), this.deps.recorder.prefetch()), FU
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(UU)), uU)
      }
      setSpeed(UU) {
        this.deps.replay.setSpeed(UU)
      }
      setCameraMode(UU) {
        this.deps.replay.setCameraMode(Ta.c.indexOf(UU))
      }
      view() {
        var UU;
        const uU = xU.x.replayViewPtr(this.deps.apiView(), 0);
        if (0 === uU) return this.lastView = null, null;
        const FU = new DataView(this.deps.buffer(), uU, xU.Sd.BYTES),
          tU = xU.Sd.version(FU, 0),
          aU = this.lastView;
        if (null !== aU && aU.version === tU) return aU;
        const gU = xU.Sd.markIn(FU, 0),
          pU = {
            version: tU,
            state: xU.Sd.state(FU, 0),
            cameraMode: null !== (UU = Ta.c[xU.Sd.cameraMode(FU, 0)]) && void 0 !== UU ? UU : "recording",
            Bo: xU.Sd.Bo(FU, 0),
            totalTicks: xU.Sd.totalTicks(FU, 0),
            speed: xU.Sd.speed(FU, 0),
            mark: gU === xU.Pd ? null : {
              inTick: gU,
              outTick: xU.Sd.markOut(FU, 0)
            },
            editVersion: xU.Sd.editVersion(FU, 0)
          };
        return this.lastView = pU, pU
      }
      keyframes() {
        const UU = this.view();
        if (null === UU) return [];
        UU.version !== this.reloadFrom && (this.reloadFrom = Ha);
        const uU = this.reloadFrom === Ha && UU.state !== WU.md.Cropping && UU.state !== WU.md.None,
          FU = uU ? UU.editVersion : UU.version;
        if (FU === this.keyframesVersion && uU === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: tU
        } = this.deps, aU = tU.qnU(), gU = tU.qb(), pU = [];
        if (0 !== gU && aU > 0) {
          const UU = new DataView(this.deps.buffer(), gU, aU * WU.tc);
          for (let uU = 0; uU < aU; uU++) {
            const FU = uU * WU.tc,
              tU = uU => UU.getFloat64(FU + uU, !0);
            pU.push({
              Bo: UU.getUint32(FU + WU.Dc, !0),
              position: [tU(WU.Ac), tU(WU.Ac + 8), tU(WU.Ac + 16)],
              direction: [tU(WU.vc), tU(WU.vc + 8), tU(WU.vc + 16)],
              easing: [tU(WU.wc), tU(WU.wc + 8), tU(WU.wc + 16), tU(WU.wc + 24)]
            })
          }
        }
        return this.keyframesVersion = FU, this.keyframesSettled = uU, this.lastKeyframes = pU, pU
      }
      addKeyframe() {
        const UU = this.deps.apiView(),
          uU = [xU.x.eye(UU, 0, 0), xU.x.eye(UU, 0, 1), xU.x.eye(UU, 0, 2)];
        return this.deps.replay.addKeyframe(uU, function(UU, uU) {
          const FU = Math.cos(uU);
          return [FU * Math.sin(UU), -Math.sin(uU), FU * Math.cos(UU)]
        }(xU.x.heading(UU, 0), xU.x.pitch(UU, 0)))
      }
      setKeyframe(UU) {
        return this.deps.replay.setKeyframe(UU.Bo, Float64Array.from([...UU.position, ...UU.direction, ...UU.easing]))
      }
      moveKeyframe(UU, uU) {
        return this.deps.replay.moveKeyframe(UU, uU)
      }
      deleteKeyframes(UU, uU) {
        return this.deps.replay.deleteKeyframes(UU, uU)
      }
      setMark(UU) {
        var uU, FU;
        return this.deps.replay.setMark(null !== (uU = null === UU || void 0 === UU ? void 0 : UU.inTick) && void 0 !== uU ? uU : -1, null !== (FU = null === UU || void 0 === UU ? void 0 : UU.outTick) && void 0 !== FU ? FU : -1)
      }
      crop(UU, uU) {
        const FU = this.deps.replay.crop(UU, uU);
        return FU && this.reloadKeyframes(), FU
      }
      save(UU) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(UU)
      }
      recorderControl(UU) {
        this.deps.recorder.control(UU)
      }
      recorderPrefs(UU, uU) {
        this.deps.recorder.prefs(UU, uU)
      }
      recorderOption(UU, uU) {
        const FU = this.deps.cmd();
        return null !== FU && (0, xU.Mf)(FU, 0, UU, null === uU ? ma : wa.encode(uU))
      }
      recordFlyingText(UU, uU, FU, tU) {
        const aU = this.deps.cmd(),
          gU = Math.max(0, Math.min(4294967295, Math.round(tU)));
        return null !== aU && (0, xU.Gf)(aU, 0, uU, FU, gU, wa.encode(UU))
      }
      recordPlayerKilled(UU, uU, FU, tU) {
        const aU = this.deps.cmd();
        return null !== aU && (0, xU.Qf)(aU, 0, UU, uU, Math.max(0, FU), wa.encode(tU))
      }
      recordKillfeed(UU, uU, FU) {
        var tU, aU;
        const gU = this.deps.cmd(),
          pU = function(UU) {
            const uU = UU.reduce(((UU, uU) => {
                var FU;
                return UU + ot.Cb + (null !== (FU = null === uU || void 0 === uU ? void 0 : uU.byteLength) && void 0 !== FU ? FU : 0)
              }), 0),
              FU = new Uint8Array(uU),
              tU = new DataView(FU.buffer);
            let aU = 0;
            for (const pU of UU) {
              var gU;
              tU.setUint16(aU, null !== (gU = null === pU || void 0 === pU ? void 0 : pU.byteLength) && void 0 !== gU ? gU : WU.Fc, !0), aU += ot.Cb, null !== pU && (FU.set(pU, aU), aU += pU.byteLength)
            }
            return FU
          }([Ya(UU.name), Ya(UU.colour), Ya(uU.name), Ya(uU.colour), Ya(FU)]);
        return null !== gU && (0, xU.Jf)(gU, 0, null !== (tU = UU.id) && void 0 !== tU ? tU : xU.bd, null !== (aU = uU.id) && void 0 !== aU ? aU : xU.bd, pU)
      }
      recorderSession(UU, uU) {
        this.deps.recorder.session({
          session: uU,
          lobbyType: UU.lobbyType,
          game: UU.gameNameWithVariation,
          lobby: UU.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.KnU()
      }
      filePartDone(UU, uU) {
        this.deps.recorder.filePartDone(UU, uU)
      }
      fileDone(UU) {
        this.deps.recorder.fileDone(UU)
      }
    }
    const Da = -2147483648;
    class Ug {
      constructor(UU) {
        var uU;
        this.deps = UU, this.state = Ct.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (uU = UU.now) && void 0 !== uU ? uU : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var UU, uU, FU;
        return null === (UU = null === (uU = (FU = this.deps).live) || void 0 === uU ? void 0 : uU.call(FU)) || void 0 === UU || UU
      }
      activated(UU) {
        var uU, FU;
        this.live && (this.viewerShown(!0 === (null === (uU = (FU = this.deps).viewerOpen) || void 0 === uU ? void 0 : uU.call(FU))), this.deps.client.recorderSession(UU, (0, Ta.d)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var UU, uU;
        this.live && (this.state.recording || !0 !== (null === (UU = (uU = this.deps).viewerOpen) || void 0 === UU ? void 0 : UU.call(uU))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(WU.Xc.ToggleRecording)) : this.deps.notify(fa.b.appCantSave) : this.deps.notify(fa.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(WU.Xc.SaveClip) : this.deps.notify(fa.b.appCantSave) : this.deps.notify(fa.b.clippingNotOn)
      }
      viewerShown(UU) {
        this.live && this.deps.client.recorderControl(UU ? WU.Xc.ViewerOpened : WU.Xc.ViewerClosed)
      }
      setPrefs(UU, uU) {
        if (this.live) {
          const FU = UU && this.deps.canDownload();
          FU && this.releaseOptions(), this.deps.client.recorderPrefs(FU, uU)
        }
      }
      setAllOptions(UU) {
        var uU;
        this.live && (null === (uU = this.heldOptions) || void 0 === uU || uU.clear(), UU.forEach(((UU, uU) => {
          this.sendOption(uU, UU)
        })))
      }
      setOption(UU, uU) {
        this.live && (this.heldOptions ? this.heldOptions.set(UU, uU) : this.sendOption(UU, uU))
      }
      releaseOptions() {
        const UU = this.heldOptions;
        if (UU) {
          this.heldOptions = null;
          for (const [uU, FU] of UU) this.sendOption(uU, FU)
        }
      }
      sendOption(UU, uU) {
        var FU;
        this.deps.client.recorderOption(UU, void 0 === uU || null === uU ? null : null !== (FU = JSON.stringify(uU)) && void 0 !== FU ? FU : null)
      }
      recordFlyingText(UU, uU, FU, tU) {
        this.live && this.deps.client.recordFlyingText(UU, uU, FU, tU)
      }
      recordPlayerKilled(UU, uU, FU, tU) {
        this.live && this.deps.client.recordPlayerKilled(UU, uU, FU, tU)
      }
      recordKillfeed(UU, uU, FU) {
        this.live && this.deps.client.recordKillfeed(UU, uU, FU)
      }
      Bo() {
        let UU = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, UU = {
            ...UU,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const uU = Math.floor((this.now() - this.recordingSince) / 1e3);
          uU !== UU.seconds && (UU = {
            ...UU,
            seconds: uU
          })
        }
        this.set(UU)
      }
      onEvent(UU) {
        var uU, FU;
        const {
          notify: tU
        } = this.deps, aU = fa.b;
        switch (UU.what) {
          case WU.Tc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), tU(aU.recordingStarted);
            break;
          case WU.Tc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && tU(aU.recordingStopped), this.saveState(WU.ed.Recording, "saving");
            break;
          case WU.Tc.RecordingDiscarded:
            this.stopRecording(), tU(aU.recordingDiscarded);
            break;
          case WU.Tc.RecordingTurnedOff:
            this.stopRecording(), tU(aU.recordingTurnedOff);
            break;
          case WU.Tc.LimitReached:
            this.deps.canDownload() && tU(aU.limitReached);
            break;
          case WU.Tc.ClipSaved:
            this.saveState(WU.ed.Clip, "saving");
            break;
          case WU.Tc.ClipEmpty:
            tU(aU.clipEmpty);
            break;
          case WU.Tc.ClippingNotOn:
            tU(aU.clippingNotOn);
            break;
          case WU.Tc.Disallowed:
            tU(aU.disallowed);
            break;
          case WU.Tc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case WU.Tc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case WU.Tc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case WU.Tc.SaveBusy:
            null === (uU = (FU = this.deps).onSaveState) || void 0 === uU || uU.call(FU, UU.kind, "busy"), tU(aU.saveBusy);
            break;
          case WU.Tc.CloseViewerFirst:
            tU(aU.closeViewerFirst)
        }
      }
      fileReady(UU, uU) {
        if (!this.deps.canDownload()) return this.saveState(UU, "failed"), void this.deps.notify(fa.b.appCantSave);
        this.deps.download(uU), this.saveState(UU, "done"), this.deps.notify(UU === WU.ed.Clip ? fa.b.clipSaved : fa.b.recordingSaved)
      }
      failed(UU) {
        this.saveState(UU, "failed"), this.deps.notify(UU === WU.ed.Clip ? fa.b.clipFailed : fa.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Ct.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(UU, uU) {
        var FU, tU;
        null === (FU = (tU = this.deps).onSaveState) || void 0 === FU || FU.call(tU, UU, uU)
      }
      set(UU) {
        UU !== this.state && (this.state = UU, this.deps.onState(UU))
      }
    }
    const ug = new TextDecoder;

    function Fg(UU, uU, FU, tU) {
      const aU = [];
      for (let gU = 0; gU < tU; gU++) {
        if (uU + ot.Cb > FU) return null;
        const tU = UU.getUint16(uU, !0);
        if (uU += ot.Cb, tU !== WU.Fc) {
          if (uU + tU > FU) return null;
          aU.push(ug.decode(new Uint8Array(UU.buffer, UU.byteOffset + uU, tU))), uU += tU
        } else aU.push(null)
      }
      return uU === FU ? aU : null
    }

    function tg(UU, uU) {
      let FU = new DataView(new ArrayBuffer(0)),
        tU = !0;
      const aU = {
        replayFailed: (uU, FU, tU) => {
          UU.replayFailed({
            reason: uU,
            code: FU,
            version: tU
          })
        },
        replayOption: (uU, aU, gU, pU) => {
          const nU = function(UU, uU, FU, tU) {
            switch (uU) {
              case WU.hd.Cleared:
                return 0 === tU ? null : void 0;
              case WU.hd.Text:
                return ug.decode(new Uint8Array(UU.buffer, UU.byteOffset + FU, tU));
              case WU.hd.Int:
                return tU === Int32Array.BYTES_PER_ELEMENT ? UU.getInt32(FU, !0) : void 0;
              case WU.hd.Double:
                return tU === Float64Array.BYTES_PER_ELEMENT ? UU.getFloat64(FU, !0) : void 0;
              default:
                return
            }
          }(FU, aU, gU, pU);
          void 0 !== nU ? UU.replayOption({
            key: uU,
            value: nU
          }) : tU = !1
        },
        replayUiEvent: (uU, aU, gU, pU, nU, NU) => {
          const dU = function(UU, uU, FU, tU, aU, gU, pU) {
            const nU = gU + pU;
            switch (uU) {
              case WU.ld.FlyingText: {
                const pU = Fg(UU, gU, nU, 1);
                return null !== pU && null !== pU[0] ? {
                  what: uU,
                  ra: FU,
                  Qa: tU,
                  angle: aU,
                  contentJson: pU[0]
                } : null
              }
              case WU.ld.PlayerKilled: {
                const tU = Fg(UU, gU, nU, 3);
                return tU ? {
                  what: uU,
                  killstreak: FU,
                  dead: tU[0],
                  killer: tU[1],
                  withItem: tU[2]
                } : null
              }
              case WU.ld.Killfeed: {
                const FU = Fg(UU, gU, nU, 7);
                return FU ? {
                  what: uU,
                  killerId: FU[0],
                  killerName: FU[1],
                  killerColour: FU[2],
                  victimId: FU[3],
                  victimName: FU[4],
                  victimColour: FU[5],
                  withItem: FU[6]
                } : null
              }
              default:
                return null
            }
          }(FU, uU, aU, gU, pU, nU, NU);
          null !== dU ? UU.replayUiEvent(dU) : tU = !1
        },
        replayFilePart: (FU, aU, gU, pU) => {
          const nU = uU();
          gU + pU > nU.byteLength ? tU = !1 : UU.filePart(FU, aU, new Uint8Array(nU, gU, pU).slice())
        },
        replayFileReady: (uU, FU, tU, aU) => {
          UU.fileReady({
            save: uU,
            kind: FU,
            parts: tU,
            bytes: aU
          })
        },
        recorderEvent: (uU, FU, tU) => {
          UU.recorderEvent({
            what: uU,
            kind: FU,
            save: tU
          })
        },
        replayOpened: (uU, tU, aU) => {
          UU.replayOpened(ug.decode(new Uint8Array(FU.buffer, FU.byteOffset + tU, aU)))
        }
      };
      return (UU, uU, gU, pU) => !(UU < WU.X.ReplayFailed || UU > WU.X.RecorderEvent) && (FU = uU, tU = !0, (0, xU.re)(UU, uU, gU, pU, aU) && tU)
    }

    function ag(UU) {
      let uU = null;
      const FU = tg(UU, (() => {
        if (null === uU) throw new Error("a recorder event read outside recorderEventReader's call");
        return uU.buffer
      }));
      return (UU, tU) => {
        uU = tU;
        try {
          ! function(UU, uU) {
            const FU = UU.slice(),
              tU = new DataView(FU.buffer);
            for (let aU = 0; aU < FU.byteLength;) {
              if (aU + WU.W > FU.byteLength) throw new Error(`the recorder module's events end mid-head at ${aU}`);
              const UU = tU.getUint32(aU, !0),
                gU = 65535 & UU,
                pU = UU >>> 16,
                nU = aU + WU.W;
              if (nU + pU > FU.byteLength || !uU(gU, tU, nU, pU)) throw new Error(`the recorder module wrote a malformed event ${gU} (${pU} bytes) at ${aU}`);
              aU = nU + (0, WU.we)(pU)
            }
          }(UU, FU)
        } finally {
          uU = null
        }
      }
    }
    class gg {
      constructor(UU, uU) {
        this.acks = UU, this.handlers = uU, this.parts = new Map
      }
      onPart(UU, uU, FU) {
        let tU = this.parts.get(UU);
        tU || (tU = [], this.parts.set(UU, tU)), tU[uU] = FU, this.acks.filePartDone(UU, uU)
      }
      onReady(UU) {
        var uU;
        const FU = null !== (uU = this.parts.get(UU.save)) && void 0 !== uU ? uU : [];
        this.parts.delete(UU.save);
        const tU = function(UU, uU, FU) {
          if (UU.length !== uU) return null;
          let tU = 0;
          for (let pU = 0; pU < uU; pU++) {
            if (void 0 === UU[pU]) return null;
            tU += UU[pU].byteLength
          }
          if (tU !== FU) return null;
          if (1 === uU) return UU[0];
          const aU = new Uint8Array(FU);
          let gU = 0;
          for (const pU of UU) aU.set(pU, gU), gU += pU.byteLength;
          return aU
        }(FU, UU.parts, UU.bytes);
        this.acks.fileDone(UU.save), null === tU ? this.handlers.fileIncomplete(UU.save, UU.kind) : this.handlers.fileReady(UU.save, UU.kind, tU)
      }
      onDiscarded(UU) {
        this.parts.delete(UU)
      }
    }

    function pg() {
      return FU.e(80).then((() => FU(67256)))
    }
    class ng {
      constructor(UU) {
        var uU;
        this.deps = UU, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: FU
        } = UU;
        this.recorder = new Ug({
          client: FU,
          live: () => {
            var UU;
            return !0 !== (null === (UU = this.viewer) || void 0 === UU ? void 0 : UU.inPlayback)
          },
          viewerOpen: UU.viewerOpen,
          notify: UU.notify,
          download: uU => {
            var FU;
            null === (FU = UU.download) || void 0 === FU || FU.call(UU, uU)
          },
          canDownload: null !== (uU = UU.canDownload) && void 0 !== uU ? uU : () => !0,
          onState: UU.onRecorderState,
          onSaveState: UU.onSaveState
        }), this.parts = new gg(FU, {
          fileReady: (UU, uU, FU) => {
            var tU;
            uU === WU.ed.Edited ? null === (tU = this.viewer) || void 0 === tU || tU.saveDone(FU) : this.recorder.fileReady(uU, FU)
          },
          fileIncomplete: (UU, uU) => {
            this.saveFailed(uU)
          }
        });
        const tU = {
          replayFailed: UU => {
            var uU;
            null === (uU = this.viewer) || void 0 === uU || uU.onFailed(UU)
          },
          replayOption: uU => {
            var FU;
            null === (FU = UU.onReplayOption) || void 0 === FU || FU.call(UU, uU)
          },
          replayUiEvent: uU => {
            var FU;
            null === (FU = UU.onReplayUiEvent) || void 0 === FU || FU.call(UU, uU)
          },
          filePart: (UU, uU, FU) => {
            this.parts.onPart(UU, uU, FU)
          },
          fileReady: UU => {
            this.parts.onReady(UU)
          },
          replayOpened: uU => {
            var FU;
            null === (FU = UU.onReplayOpened) || void 0 === FU || FU.call(UU, uU)
          },
          recorderEvent: UU => {
            var uU;
            switch (UU.what) {
              case WU.Tc.FileDiscarded:
                this.parts.onDiscarded(UU.save);
                break;
              case WU.Tc.SaveFailed:
                this.saveFailed(UU.kind);
                break;
              case WU.Tc.SaveBusy:
                if (null !== (uU = this.viewer) && void 0 !== uU && uU.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(UU);
                break;
              default:
                this.recorder.onEvent(UU)
            }
          }
        };
        this.sink = function(UU, uU) {
          return {
            onReplayEvent: tg(UU, uU)
          }
        }(tU, UU.buffer), this.recorderEvents = ag(tU)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var UU;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (UU = this.deps.loadViewer) && void 0 !== UU ? UU : pg)().catch((UU => {
          throw this.viewerChunk = null, UU
        })), this.viewerChunk.then((UU => (this.viewer ??= new UU.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var UU, uU;
            null === (UU = (uU = this.deps).onViewerChange) || void 0 === UU || UU.call(uU)
          }
        }), this.viewer))))
      }
      activated(UU) {
        this.recorder.activated(UU)
      }
      afterFrame(UU) {
        try {
          UU > 0 && this.recorder.Bo()
        } finally {
          var uU;
          null === (uU = this.viewer) || void 0 === uU || uU.afterFrame()
        }
      }
      end() {
        var UU;
        null === (UU = this.viewer) || void 0 === UU || UU.end()
      }
      saveFailed(UU) {
        var uU;
        UU === WU.ed.Edited ? null === (uU = this.viewer) || void 0 === uU || uU.saveFailed(!1) : this.recorder.failed(UU)
      }
    }
    var Ng = FU(44411),
      dg = FU(44438),
      Ag = FU(6443),
      og = FU(44582);
    class Wg {
      constructor(UU) {
        this.deps = UU, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(UU, uU) {
        if (!this.deps.live() || 0 === UU && 0 === uU) return;
        const FU = (0, MU.t)(0, performance.now()),
          tU = this.deps.dragScale();
        (0, og.d)((() => {
          (0, MU.A)(WU.wb.MouseDown, 0, 0, 0, FU), (0, MU.A)(WU.wb.MouseMove, 0, UU * tU, uU * tU, 0), (0, MU.A)(WU.wb.MouseUp, 0, 0, 0, FU)
        }))
      }
      move(UU) {
        var uU, FU;
        this.analogue[0] = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.x) && void 0 !== uU ? uU : 0, this.analogue[1] = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.y) && void 0 !== FU ? FU : 0, this.send()
      }
      holdVertical(UU, uU) {
        const FU = "freeCamUp" === UU ? xU.ac.Up : xU.ac.Down;
        this.keys = uU ? this.keys | FU : this.keys & ~FU, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const UU = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== UU && !(0, xU.Me)(UU, 0, this.analogue, this.keys)
      }
    }
    var Kg = FU(5605),
      xg = FU(895),
      Lg = FU(301),
      eg = FU(101),
      bg = FU(36669),
      qg = FU(878),
      Cg = FU(10871);

    function vg() {
      const UU = tU.d.get("clientEscMenuOptions"),
        uU = (0, xg.B)(UU);
      return {
        mouse: (0, eg.isMobile)() ? uU : UU.mouseSensitivity,
        touch: uU,
        fovPercent: (0, xg.k)(UU)
      }
    }

    function ig() {
      const UU = tU.d.get("clientEscMenuOptions"),
        uU = tU.d.get("isTouchScreen") ? (0, xg.B)(UU) : UU.mouseSensitivity,
        FU = vg().mouse;
      return FU > 0 ? uU / FU : 1
    }

    function sg(UU) {
      const uU = () => {
        UU.setSoundPrefs(tU.d.get("soundVolume"), tU.d.get("soundOnFromAd"))
      };
      let FU = null;
      const aU = () => {
        const {
          showFog: uU,
          enableLighting: aU,
          fogChunkDistance: gU,
          chunkFadeIn: pU
        } = tU.d.get("clientEscMenuOptions"), nU = {
          showFog: uU,
          lighting: aU,
          fogChunks: gU,
          chunkFade: pU,
          cellLight: (0, Kg.m)("cellLight") ? (0, Kg.m)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        FU && (0, WU.je)(FU) === (0, WU.je)(nU) && FU.fogChunks === gU || (FU = nU, UU.setEnvPrefs(FU))
      };
      let gU = null;
      const nU = () => {
        const uU = function() {
          const UU = tU.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: tU.d.get("areNametagsHidden"),
            crouchToggle: UU.crouchIsToggle,
            bhopDisabled: UU.disableBunnyHopping,
            disableBobbing: UU.disableBobbing,
            hitFreezeOff: !UU.hitFreeze,
            hitFreezeFull: UU.hitFreezeFull,
            ezTowering: UU.ezTowering ? (0, Lg.h)() : null,
            ezBridging: UU.ezBridging,
            showChunkBorders: UU.showChunkBorders,
            touchWalk: !(0, Cg.h)(),
            edgeGuard: UU.touchEdgeGuard,
            edgeGuardLong: (0, qg.d)(),
            nametagCutDistance: (0, bg.g)()
          }
        }();
        (0, yU.oe)(gU, uU) || (gU = uU, UU.setUiPrefs(uU))
      };
      let NU = null;
      const dU = () => {
        const uU = vg();
        (0, yU.oe)(NU, uU) || (NU = uU, UU.setLookPrefs(uU))
      };
      uU(), aU(), nU(), dU();
      const AU = [(0, pU.j)("appManagerUpdated|soundVolume", uU), (0, pU.j)("appManagerUpdated|soundOnFromAd", uU), (0, pU.j)("appManagerUpdated|clientEscMenuOptions", (() => {
        aU(), nU(), dU()
      })), (0, pU.j)(Cg.e, nU), (0, pU.j)("appManagerUpdated|enabledDebugFeatures", aU), (0, pU.j)("appManagerUpdated|areNametagsHidden", nU), (0, pU.j)("appManagerUpdated|showDistantNametags", nU), (0, xg.E)(dU)];
      return () => {
        for (const UU of AU) UU()
      }
    }
    var Gg = FU(44556),
      Pg = FU(44564);
    var hg = (0, Pg.c)("lend"),
      Eg = (0, Pg.c)("starting"),
      yg = (0, Pg.c)("generation"),
      cg = (0, Pg.c)("end");
    class zg {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, cg, {
          value: Jg
        }), Object.defineProperty(this, hg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Eg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, yg, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Gg.d)(this, hg)[hg] || (0, Gg.d)(this, Eg)[Eg]
      }
      async start(UU) {
        if (this.active) return "busy";
        const uU = (0, Gg.d)(this, yg)[yg];
        (0, Gg.d)(this, Eg)[Eg] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Gg.d)(this, Eg)[Eg] = !1
        }
        if (uU !== (0, Gg.d)(this, yg)[yg]) return "refused";
        const FU = this.deps.beginSave();
        if (!FU) return "refused";
        const tU = Number(BigInt.asUintN(32, UU)),
          aU = Number(BigInt.asUintN(32, UU >> 32n));
        let gU = "refused";
        return this.deps.recorderCall(((UU, uU) => {
          const pU = FU.editState,
            nU = UU.stage(pU.length);
          0 !== nU ? (new Uint8Array(uU.buffer, nU, pU.length).set(pU), UU.vNU(FU.headLen, tU, aU) && (gU = "sealing")) : gU = "tooLarge"
        }), !0), "sealing" !== gU ? (FU.end(), gU) : ((0, Gg.d)(this, hg)[hg] = FU, "sealing")
      }
      beforeRecorderStep() {
        const UU = (0, Gg.d)(this, hg)[hg];
        if (!UU) return null;
        let uU = -1,
          FU = 0;
        if (!this.deps.recorderCall((UU => {
            uU = UU.iNU(), uU > 0 && (FU = UU.sNU())
          }))) return (0, Gg.d)(this, cg)[cg](UU, "stopped");
        if (uU < 0) return (0, Gg.d)(this, cg)[cg](UU, "read");
        if (0 === uU) return null;
        const tU = UU.head(FU, uU);
        let aU = !1;
        if (tU && this.deps.recorderCall(((UU, FU) => {
            const gU = UU.stage(uU);
            0 !== gU && (new Uint8Array(FU.buffer, gU, uU).set(tU), aU = !0)
          }), !0), aU) return null;
        const gU = UU.givenUp();
        this.deps.recorderCall((UU => {
          UU.PNU()
        }));
        const pU = (0, Gg.d)(this, cg)[cg](UU, gU ? "givenUp" : "stopped");
        return gU && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), pU
      }
      stop() {
        (0, Gg.d)(this, yg)[yg]++;
        const UU = (0, Gg.d)(this, hg)[hg];
        UU && (this.deps.recorderCall((UU => {
          UU.PNU()
        })), (0, Gg.d)(this, cg)[cg](UU, "stopped"))
      }
    }

    function Jg(UU, uU) {
      return (0, Gg.d)(this, hg)[hg] = null, UU.end(), uU
    }

    function Sg(UU, uU) {
      const FU = new Uint8Array(4),
        tU = new DataView(FU.buffer);
      return tU.setUint8(0, UU ? 1 : 0), tU.setUint16(2, Math.max(0, Math.min(65535, Math.round(uU))), !0), FU
    }

    function Zg(UU, uU) {
      return UU > function(UU) {
        return 16777216 + 314572.8 * Math.max(0, UU)
      }(uU) + 33554432
    }
    let jg = null;

    function Qg(UU) {
      return jg ??= async function(UU) {
        const uU = UU.loadInFlight();
        uU && await uU.catch((() => {}));
        if (UU.trapped()) return "trapped";
        if (UU.busy() || !Zg(UU.memoryBytes(), UU.clipSeconds())) return "oo";
        UU.unload();
        let FU = !1;
        try {
          FU = await UU.load()
        } catch {
          FU = !1
        }
        if (!FU) return UU.trapped() ? "trapped" : UU.Rx() ? "Rx" : "failed";
        return "recycled"
      }(UU).finally((() => {
        jg = null
      })), jg
    }
    const rg = "Replay recording couldn't load, so try again.",
      Ig = "Replay recording stopped working, so reload the page to record replays again.",
      kg = new Set([WU.Xc.ToggleRecording, WU.Xc.SaveClip]);
    var Bg = (0, Pg.c)("bindings"),
      Mg = (0, Pg.c)("module"),
      Xg = (0, Pg.c)("memory"),
      Rg = (0, Pg.c)("trapped"),
      fg = (0, Pg.c)("Rx"),
      lg = (0, Pg.c)("recycleDue"),
      Og = (0, Pg.c)("loading"),
      Tg = (0, Pg.c)("generation"),
      Hg = (0, Pg.c)("viewDrawn"),
      mg = (0, Pg.c)("clip"),
      wg = (0, Pg.c)("session"),
      Yg = (0, Pg.c)("control"),
      Vg = (0, Pg.c)("deferred"),
      Dg = (0, Pg.c)("coreU8"),
      Up = (0, Pg.c)("coreU32"),
      Fp = (0, Pg.c)("moduleU8"),
      tp = (0, Pg.c)("edited"),
      ap = (0, Pg.c)("sendSession"),
      gp = (0, Pg.c)("checkNotInEvents"),
      pp = (0, Pg.c)("clipping"),
      np = (0, Pg.c)("busy"),
      Np = (0, Pg.c)("use"),
      dp = (0, Pg.c)("ensureLoaded"),
      Ap = (0, Pg.c)("loadOnce"),
      op = (0, Pg.c)("recycleAfterStep"),
      Wp = (0, Pg.c)("settleRecycle"),
      Kp = (0, Pg.c)("load"),
      xp = (0, Pg.c)("attach"),
      Lp = (0, Pg.c)("resendHeld"),
      ep = (0, Pg.c)("recycle"),
      bp = (0, Pg.c)("send"),
      qp = (0, Pg.c)("unload"),
      Cp = (0, Pg.c)("dropModule"),
      vp = (0, Pg.c)("coreBytes"),
      ip = (0, Pg.c)("coreWords"),
      sp = (0, Pg.c)("moduleBytes"),
      Gp = (0, Pg.c)("loadFailed"),
      Pp = (0, Pg.c)("call"),
      hp = (0, Pg.c)("guard"),
      Ep = (0, Pg.c)("trapOn");
    class yp {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, Ep, {
          value: Vp
        }), Object.defineProperty(this, hp, {
          value: Yp
        }), Object.defineProperty(this, Pp, {
          value: wp
        }), Object.defineProperty(this, Gp, {
          value: mp
        }), Object.defineProperty(this, sp, {
          value: Hp
        }), Object.defineProperty(this, ip, {
          value: Tp
        }), Object.defineProperty(this, vp, {
          value: Op
        }), Object.defineProperty(this, Cp, {
          value: lp
        }), Object.defineProperty(this, qp, {
          value: fp
        }), Object.defineProperty(this, bp, {
          value: Rp
        }), Object.defineProperty(this, ep, {
          value: Xp
        }), Object.defineProperty(this, Lp, {
          value: Mp
        }), Object.defineProperty(this, xp, {
          value: Bp
        }), Object.defineProperty(this, Kp, {
          value: kp
        }), Object.defineProperty(this, Wp, {
          value: Ip
        }), Object.defineProperty(this, op, {
          value: rp
        }), Object.defineProperty(this, Ap, {
          value: Qp
        }), Object.defineProperty(this, dp, {
          value: jp
        }), Object.defineProperty(this, Np, {
          value: Zp
        }), Object.defineProperty(this, np, {
          value: Sp
        }), Object.defineProperty(this, pp, {
          value: Jp
        }), Object.defineProperty(this, gp, {
          value: zp
        }), Object.defineProperty(this, ap, {
          value: cp
        }), Object.defineProperty(this, Bg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Mg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Rg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, lg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Og, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Tg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Hg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, mg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Dg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Up, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fp, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tp, {
          writable: !0,
          value: void 0
        }), (0, Gg.d)(this, tp)[tp] = new zg({
          ensureLoaded: () => (0, Gg.d)(this, dp)[dp](),
          recorderCall: (UU, uU) => {
            uU && (0, Gg.d)(this, gp)[gp]("an edited save's stage");
            const FU = (0, Gg.d)(this, Pp)[Pp](((uU, FU) => (UU(uU, FU), !0)));
            return null !== FU && void 0 !== FU && FU
          },
          beginSave: UU.beginSave,
          givenUp: UU.givenUp
        })
      }
      get active() {
        return null !== (0, Gg.d)(this, Mg)[Mg]
      }
      get trapped() {
        return (0, Gg.d)(this, Rg)[Rg]
      }
      get loading() {
        return null !== (0, Gg.d)(this, Og)[Og]
      }
      prefetch() {
        (0, Gg.d)(this, fg)[fg] || (0, Gg.d)(this, Rg)[Rg] || (0, Gg.d)(this, Mg)[Mg] || (0, Gg.d)(this, Og)[Og] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Gg.d)(this, Hg)[Hg] = !0, (0, Gg.d)(this, pp)[pp]() && (0, Gg.d)(this, Np)[Np]()
      }
      prefs(UU, uU) {
        (0, Gg.d)(this, mg)[mg] = {
          on: UU,
          seconds: uU
        }, (0, Gg.d)(this, bp)[bp](WU.Pc.Prefs, Sg(UU, uU)), UU && (0, Gg.d)(this, Hg)[Hg] && (0, Gg.d)(this, Np)[Np]()
      }
      control(UU) {
        const uU = function(UU) {
          return new Uint8Array([UU, 0, 0, 0])
        }(UU);
        if (kg.has(UU)) {
          if (!(0, Gg.d)(this, Rg)[Rg]) return (0, Gg.d)(this, Mg)[Mg] ? void(0, Gg.d)(this, bp)[bp](WU.Pc.Control, uU) : ((0, Gg.d)(this, Yg)[Yg] = uU, void(0, Gg.d)(this, Np)[Np]());
          this.deps.failed(Ig)
        } else(0, Gg.d)(this, fg)[fg] || this.deps.coreCommand(WU.Pc.Control, uU)
      }
      session(UU) {
        (0, Gg.d)(this, wg)[wg] = UU, (0, Gg.d)(this, ap)[ap](UU)
      }
      filePartDone(UU, uU) {
        (0, Gg.d)(this, bp)[bp](WU.Pc.FilePartDone, function(UU, uU) {
          const FU = new Uint8Array(8),
            tU = new DataView(FU.buffer);
          return tU.setUint32(0, UU, !0), tU.setUint32(4, uU, !0), FU
        }(UU, uU))
      }
      fileDone(UU) {
        return (0, Gg.d)(this, bp)[bp](WU.Pc.FileDone, function(UU) {
          const uU = new Uint8Array(4);
          return new DataView(uU.buffer).setUint32(0, UU, !0), uU
        }(UU)), (0, Gg.d)(this, op)[op]()
      }
      saveEdited(UU) {
        return (0, Gg.d)(this, gp)[gp]("saveEdited"), (0, Gg.d)(this, tp)[tp].start(UU)
      }
      afterFrame() {
        if (!(0, Gg.d)(this, Mg)[Mg]) return;
        "read" === (0, Gg.d)(this, tp)[tp].beforeRecorderStep() && (0, Gg.d)(this, op)[op]();
        const UU = (0, Gg.d)(this, lg)[lg];
        (0, Gg.d)(this, lg)[lg] = null;
        const uU = (0, Gg.d)(this, Mg)[Mg],
          FU = (0, Gg.d)(this, Xg)[Xg];
        if (!uU || !FU) return void(null === UU || void 0 === UU || UU.resolve((0, Gg.d)(this, Rg)[Rg] ? "trapped" : "oo"));
        const {
          core: tU
        } = this.deps, aU = tU.onU(2);
        let gU, pU, nU, NU, dU = 0,
          AU = 0;
        if (0 !== aU) {
          var oU, WU;
          const UU = (0, Gg.d)(this, ip)[ip]();
          dU = null !== (oU = UU[aU >>> 2]) && void 0 !== oU ? oU : 0, AU = null !== (WU = UU[1 + (aU >>> 2)]) && void 0 !== WU ? WU : 0
        }
        try {
          if (AU > 0) {
            const UU = uU.feed(AU);
            0 !== UU && (0, Gg.d)(this, sp)[sp](FU).set((0, Gg.d)(this, vp)[vp]().subarray(dU, dU + AU), UU)
          }
          gU = uU.step(), pU = uU.yNU(), nU = uU.cNU(), NU = uU.zNU()
        } catch (KU) {
          if (!(0, Gg.d)(this, Ep)[Ep](KU)) throw null === UU || void 0 === UU || UU.resolve("oo"), KU;
          return void(null === UU || void 0 === UU || UU.resolve("trapped"))
        }
        if (gU > 0) {
          const UU = tU.dnU(2, gU);
          0 !== UU && (0, Gg.d)(this, vp)[vp]().set((0, Gg.d)(this, sp)[sp](FU).subarray(pU, pU + gU), UU)
        }
        if (nU > 0) {
          (0, Gg.d)(this, Vg)[Vg] = [];
          try {
            this.deps.events(new Uint8Array(FU.buffer, NU, nU), FU)
          } catch (KU) {
            throw null === UU || void 0 === UU || UU.resolve("oo"), KU
          } finally {
            const UU = (0, Gg.d)(this, Vg)[Vg];
            (0, Gg.d)(this, Vg)[Vg] = null;
            for (const [uU, FU] of UU)(0, Gg.d)(this, bp)[bp](uU, FU)
          }
        }
        if (!(0, Gg.d)(this, pp)[pp]() && !(0, Gg.d)(this, np)[np]()) return (0, Gg.d)(this, qp)[qp](), void(null === UU || void 0 === UU || UU.resolve("oo"));
        null === UU || void 0 === UU || UU.resolve((0, Gg.d)(this, ep)[ep]())
      }
      dispose() {
        (0, Gg.d)(this, fg)[fg] = !0, (0, Gg.d)(this, qp)[qp]()
      }
    }

    function cp(UU) {
      (0, Gg.d)(this, bp)[bp](WU.Pc.Session, function(UU) {
        const uU = new TextEncoder,
          FU = uU.encode(UU.game).subarray(0, 65535),
          tU = uU.encode(UU.lobby).subarray(0, 65535),
          aU = new Uint8Array(22 + FU.length + 2 + tU.length),
          gU = new DataView(aU.buffer);
        gU.setFloat64(0, UU.unixMs, !0), gU.setBigUint64(8, BigInt.asUintN(64, UU.session), !0), gU.setUint8(16, UU.lobbyType);
        let pU = 20;
        for (const nU of [FU, tU]) gU.setUint16(pU, nU.length, !0), aU.set(nU, pU + 2), pU += 2 + nU.length;
        return aU
      }({
        ...UU,
        unixMs: this.deps.unixNow()
      }))
    }

    function zp(UU) {
      false
    }

    function Jp() {
      var UU, uU;
      return null !== (UU = null === (uU = (0, Gg.d)(this, mg)[mg]) || void 0 === uU ? void 0 : uU.on) && void 0 !== UU && UU
    }

    function Sp() {
      const UU = (0, Gg.d)(this, Mg)[Mg];
      let uU = !0;
      if (UU) try {
        uU = UU.busy()
      } catch (FU) {
        if (!(0, Gg.d)(this, Ep)[Ep](FU)) throw FU
      }
      return uU || (0, Gg.d)(this, tp)[tp].active
    }
    async function Zp() {
      !(0, Gg.d)(this, fg)[fg] && this.deps.allowed() ? await (0, Gg.d)(this, dp)[dp]() : (0, Gg.d)(this, Yg)[Yg] = null
    }

    function jp() {
      return (0, Gg.d)(this, Rg)[Rg] || (0, Gg.d)(this, fg)[fg] ? Promise.resolve(!1) : (0, Gg.d)(this, Mg)[Mg] ? Promise.resolve(!0) : ((0, Gg.d)(this, Og)[Og] ??= (0, Gg.d)(this, Ap)[Ap](), (0, Gg.d)(this, Og)[Og])
    }
    async function Qp() {
      let UU = !1;
      try {
        return UU = await (0, Gg.d)(this, Kp)[Kp](), UU
      } finally {
        UU || ((0, Gg.d)(this, Yg)[Yg] = null), (0, Gg.d)(this, Og)[Og] = null
      }
    }

    function rp() {
      if (!(0, Gg.d)(this, Mg)[Mg]) return Promise.resolve((0, Gg.d)(this, Rg)[Rg] ? "trapped" : "oo");
      if (!(0, Gg.d)(this, lg)[lg]) {
        let UU = () => {};
        const uU = new Promise((uU => {
          UU = uU
        }));
        (0, Gg.d)(this, lg)[lg] = {
          promise: uU,
          resolve: UU
        }
      }
      return (0, Gg.d)(this, lg)[lg].promise
    }

    function Ip(UU) {
      const uU = (0, Gg.d)(this, lg)[lg];
      (0, Gg.d)(this, lg)[lg] = null, null === uU || void 0 === uU || uU.resolve(UU)
    }
    async function kp() {
      let UU = (0, Gg.d)(this, Bg)[Bg];
      if (!UU) {
        const uU = (0, Gg.d)(this, Tg)[Tg];
        try {
          UU = await this.deps.load()
        } catch (FU) {
          return uU === (0, Gg.d)(this, Tg)[Tg] && await (0, Gg.d)(this, Gp)[Gp](FU), !1
        }
        if (uU !== (0, Gg.d)(this, Tg)[Tg]) return this.deps.unload(), !1;
        const tU = UU,
          aU = (0, Gg.d)(this, hp)[hp]((() => tU.vnU()));
        if (void 0 === aU) return !1;
        const gU = this.deps.core.inU();
        if (aU !== gU) return await (0, Gg.d)(this, Gp)[Gp](new Error(`recorder port version ${aU}, the core's ${gU}`)), !1;
        (0, Gg.d)(this, Bg)[Bg] = UU
      }
      const uU = UU;
      try {
        if (!(0, Gg.d)(this, hp)[hp]((() => ((0, Gg.d)(this, Mg)[Mg] = new uU.JNU, (0, Gg.d)(this, Xg)[Xg] = uU.hNU(), !0)))) return !1;
        (0, Gg.d)(this, Lp)[Lp]();
        const UU = (0, Gg.d)(this, Yg)[Yg];
        return (0, Gg.d)(this, Yg)[Yg] = null, UU && (0, Gg.d)(this, bp)[bp](WU.Pc.Control, UU), (0, Gg.d)(this, xp)[xp]()
      } catch (FU) {
        return (0, Gg.d)(this, qp)[qp](), await (0, Gg.d)(this, Gp)[Gp](FU), !1
      }
    }

    function Bp() {
      return this.deps.core.AnU(0), 1 === this.deps.core.AnU(1) || ((0, Gg.d)(this, qp)[qp](), this.deps.failed(rg), !1)
    }

    function Mp() {
      (0, Gg.d)(this, mg)[mg] && (0, Gg.d)(this, bp)[bp](WU.Pc.Prefs, Sg((0, Gg.d)(this, mg)[mg].on, (0, Gg.d)(this, mg)[mg].seconds)), (0, Gg.d)(this, wg)[wg] && (0, Gg.d)(this, ap)[ap]((0, Gg.d)(this, wg)[wg])
    }

    function Xp() {
      return Qg({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var UU, uU;
          return null !== (UU = null === (uU = (0, Gg.d)(this, mg)[mg]) || void 0 === uU ? void 0 : uU.seconds) && void 0 !== UU ? UU : 0
        },
        trapped: () => (0, Gg.d)(this, Rg)[Rg],
        busy: () => (0, Gg.d)(this, np)[np](),
        loadInFlight: () => (0, Gg.d)(this, Og)[Og],
        Rx: () => (0, Gg.d)(this, fg)[fg],
        unload: () => {
          (0, Gg.d)(this, qp)[qp]()
        },
        load: () => (0, Gg.d)(this, dp)[dp]()
      })
    }

    function Rp(UU, uU) {
      (0, Gg.d)(this, Vg)[Vg] ? (0, Gg.d)(this, Vg)[Vg].push([UU, uU]): (0, Gg.d)(this, Pp)[Pp](((FU, tU) => {
        const aU = FU.ENU(uU.length);
        0 !== aU && (new Uint8Array(tU.buffer, aU, uU.length).set(uU), FU.command(UU, uU.length))
      }))
    }

    function fp() {
      (0, Gg.d)(this, Tg)[Tg]++, (0, Gg.d)(this, Wp)[Wp]("oo"), (0, Gg.d)(this, tp)[tp].stop(), this.deps.core.AnU(0), (0, Gg.d)(this, Cp)[Cp](), (0, Gg.d)(this, Rg)[Rg] || ((0, Gg.d)(this, Bg)[Bg] = null, this.deps.unload())
    }

    function lp() {
      (0, Gg.d)(this, Pp)[Pp]((UU => {
        UU.free()
      })), (0, Gg.d)(this, Mg)[Mg] = null, (0, Gg.d)(this, Xg)[Xg] = null, (0, Gg.d)(this, Fp)[Fp] = null
    }

    function Op() {
      var UU;
      const uU = this.deps.coreBuffer();
      return (null === (UU = (0, Gg.d)(this, Dg)[Dg]) || void 0 === UU ? void 0 : UU.buffer) !== uU && ((0, Gg.d)(this, Dg)[Dg] = new Uint8Array(uU)), (0, Gg.d)(this, Dg)[Dg]
    }

    function Tp() {
      var UU;
      const uU = this.deps.coreBuffer();
      return (null === (UU = (0, Gg.d)(this, Up)[Up]) || void 0 === UU ? void 0 : UU.buffer) !== uU && ((0, Gg.d)(this, Up)[Up] = new Uint32Array(uU, 0, uU.byteLength >>> 2)), (0, Gg.d)(this, Up)[Up]
    }

    function Hp(UU) {
      var uU;
      const FU = UU.buffer;
      return (null === (uU = (0, Gg.d)(this, Fp)[Fp]) || void 0 === uU ? void 0 : uU.buffer) !== FU && ((0, Gg.d)(this, Fp)[Fp] = new Uint8Array(FU)), (0, Gg.d)(this, Fp)[Fp]
    }
    async function mp(UU) {
      await this.deps.staleOr(UU, (() => {
        this.deps.failed(rg)
      }))
    }

    function wp(UU) {
      const uU = (0, Gg.d)(this, Mg)[Mg],
        FU = (0, Gg.d)(this, Xg)[Xg];
      if (uU && FU) return (0, Gg.d)(this, hp)[hp]((() => UU(uU, FU)))
    }

    function Yp(UU) {
      if (!(0, Gg.d)(this, Rg)[Rg]) try {
        return UU()
      } catch (uU) {
        if (!(0, Gg.d)(this, Ep)[Ep](uU)) throw uU;
        return
      }
    }

    function Vp(UU) {
      return UU instanceof WebAssembly.RuntimeError && ((0, Gg.d)(this, Rg)[Rg] = !0, (0, Gg.d)(this, Mg)[Mg] = null, (0, Gg.d)(this, Xg)[Xg] = null, (0, Gg.d)(this, Fp)[Fp] = null, (0, Gg.d)(this, Bg)[Bg] = null, (0, Gg.d)(this, Yg)[Yg] = null, (0, Gg.d)(this, Wp)[Wp]("trapped"), this.deps.core.AnU(0), (0, Gg.d)(this, tp)[tp].stop(), this.deps.crash(this.deps.markTrapped(UU)), this.deps.failed(Ig), !0)
    }
    var Dp = FU(42027);
    const Un = new Map([
      ["skyblock", () => FU.e(66).then((() => FU(42019)))]
    ]);

    function un(UU) {
      const uU = Un.get(UU);
      return uU ? uU().then((() => {
        const uU = (0, Dp.d)(UU);
        if (!uU) throw new Error(`${UU}'s replay hook module registered no hook`);
        return uU
      })) : null
    }
    class Fn {
      constructor(UU) {
        this.deps = UU, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(UU) {
        if (this.pending.clear(), UU === this.game && null !== this.hook) return void(this.all = !0);
        const uU = ++this.generation;
        this.game = UU, this.hook = null, this.all = !1;
        const FU = this.deps.loadHook(UU);
        null === FU || void 0 === FU || FU.then((UU => {
          uU === this.generation && (this.hook = UU, this.all = !0)
        }), (UU => {
          uU === this.generation && this.deps.onError(UU)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(UU) {
        null === this.hook || this.all || this.pending.set(UU, !0)
      }
      entityInfoChanged(UU) {
        null === this.hook || this.all || this.pending.has(UU) || this.pending.set(UU, !1)
      }
      flush(UU) {
        const {
          hook: uU
        } = this;
        if (null === uU || !UU || !this.all && 0 === this.pending.size) return;
        const FU = this.deps.cmd();
        if (null === FU) return;
        const {
          api: tU
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: UU,
            count: uU
          } = Ft(tU, this.ids);
          this.ids = UU;
          for (let FU = 0; FU < uU; FU++) this.pending.set(UU[FU], !0)
        }
        const aU = this.ids = tt(this.ids, this.pending.size);
        let gU = 0;
        for (const dU of this.pending.keys()) aU[gU++] = dU;
        const pU = [],
          nU = gt(tU, aU, gU, ((UU, uU) => {
            null !== uU && pU.push({
              serverId: UU,
              info: uU,
              spawned: !0 === this.pending.get(UU)
            })
          }));
        if (nU) {
          this.pending.clear();
          for (const {
              serverId: UU,
              info: tU,
              spawned: aU
            }
            of pU) try {
            uU(tU, {
              setFacingTolerance: uU => {
                null === uU && aU || PF(FU, UU, uU) || this.pending.set(UU, aU)
              }
            })
          } catch (NU) {
            this.deps.onError(NU)
          }
        }
      }
    }
    var tn = (0, Pg.c)("bindings"),
      an = (0, Pg.c)("module"),
      gn = (0, Pg.c)("memory"),
      pn = (0, Pg.c)("trapped"),
      nn = (0, Pg.c)("generation"),
      Nn = (0, Pg.c)("loading"),
      dn = (0, Pg.c)("lend"),
      An = (0, Pg.c)("givenUp"),
      Wn = (0, Pg.c)("afterSave"),
      Kn = (0, Pg.c)("opens"),
      xn = (0, Pg.c)("saveAskedAt"),
      Ln = (0, Pg.c)("unload"),
      en = (0, Pg.c)("dropModule"),
      bn = (0, Pg.c)("loadFailed"),
      qn = (0, Pg.c)("saveReadsBody"),
      Cn = (0, Pg.c)("command"),
      vn = (0, Pg.c)("call"),
      sn = (0, Pg.c)("guard"),
      Gn = (0, Pg.c)("trapOn");
    class Pn {
      constructor(UU) {
        this.deps = UU, Object.defineProperty(this, Gn, {
          value: Zn
        }), Object.defineProperty(this, sn, {
          value: Sn
        }), Object.defineProperty(this, vn, {
          value: Jn
        }), Object.defineProperty(this, Cn, {
          value: zn
        }), Object.defineProperty(this, qn, {
          get: cn,
          set: void 0
        }), Object.defineProperty(this, bn, {
          value: yn
        }), Object.defineProperty(this, en, {
          value: En
        }), Object.defineProperty(this, Ln, {
          value: hn
        }), Object.defineProperty(this, tn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, an, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pn, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, nn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Nn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, dn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, An, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Wn, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Kn, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, xn, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Gg.d)(this, an)[an] && null === (0, Gg.d)(this, Wn)[Wn]
      }
      async open(UU, uU) {
        if ((0, Gg.d)(this, pn)[pn]) return WU.cd.ModuleTrap;
        let FU = (0, Gg.d)(this, tn)[tn];
        if (!FU) {
          const UU = (0, Gg.d)(this, nn)[nn];
          (0, Gg.d)(this, Nn)[Nn]++;
          try {
            FU = await this.deps.load()
          } catch (aU) {
            return (0, Gg.d)(this, Nn)[Nn]--, UU !== (0, Gg.d)(this, nn)[nn] ? "stopped" : (0, Gg.d)(this, bn)[bn](aU, uU)
          }
          if ((0, Gg.d)(this, Nn)[Nn]--, UU !== (0, Gg.d)(this, nn)[nn]) return (0, Gg.d)(this, tn)[tn] || 0 !== (0, Gg.d)(this, Nn)[Nn] || (0, Gg.d)(this, pn)[pn] || this.deps.unload(), "stopped";
          if ((0, Gg.d)(this, pn)[pn]) return WU.cd.ModuleTrap;
          const tU = FU.vnU(),
            gU = this.deps.core.inU();
          if (tU !== gU) return (0, Gg.d)(this, bn)[bn](new Error(`replay port version ${tU}, the core's ${gU}`), uU);
          (0, Gg.d)(this, tn)[tn] = FU
        }
        if (!(0, Gg.d)(this, an)[an]) {
          const UU = FU;
          if (!(0, Gg.d)(this, sn)[sn]((() => {
              (0, Gg.d)(this, an)[an] = new UU.SNU, (0, Gg.d)(this, gn)[gn] = UU.ZNU()
            }))) return WU.cd.ModuleTrap
        }
        let tU = !1;
        return (0, Gg.d)(this, vn)[vn](((uU, FU) => {
          null !== (0, Gg.d)(this, Wn)[Wn] && uU.step(0, 0);
          const aU = uU.stage(UU.length);
          0 !== aU && (new Uint8Array(FU.buffer, aU, UU.length).set(UU), uU.open(), (0, Gg.d)(this, An)[An] = (0, Gg.d)(this, dn)[dn], (0, Gg.d)(this, Wn)[Wn] = null, (0, Gg.d)(this, Kn)[Kn]++, tU = !0)
        })) ? tU ? "opening" : WU.cd.TooLarge : WU.cd.ModuleTrap
      }
      beforeFrame(UU) {
        const uU = (0, Gg.d)(this, an)[an],
          FU = (0, Gg.d)(this, gn)[gn];
        if (!uU || !FU || null !== (0, Gg.d)(this, Wn)[Wn]) return;
        const {
          core: tU
        } = this.deps, aU = tU.bnU(UU);
        if (aU < 0) return;
        const gU = Math.floor(aU);
        let pU, nU;
        try {
          pU = uU.step(gU, aU - gU), nU = uU.yNU()
        } catch (dU) {
          return void(0, Gg.d)(this, Gn)[Gn](dU)
        }
        const NU = tU.dnU(1, pU);
        if (0 === NU) {
          const UU = (0, Gg.d)(this, vn)[vn]((UU => {
            UU.close()
          }));
          if (!UU) return;
          return (0, Gg.d)(this, qn)[qn] ? (0, Gg.d)(this, Wn)[Wn] = "drop" : (0, Gg.d)(this, en)[en](), void tU.enU(WU.cd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), NU, pU).set(new Uint8Array(FU.buffer, nU, pU))
      }
      play() {
        (0, Gg.d)(this, Cn)[Cn]((UU => {
          UU.play()
        }))
      }
      pause() {
        (0, Gg.d)(this, Cn)[Cn]((UU => {
          UU.pause()
        }))
      }
      seek(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Gg.d)(this, Cn)[Cn]((FU => {
          FU.seek(UU, uU)
        }))
      }
      setMark(UU, uU) {
        return (0, Gg.d)(this, Cn)[Cn]((FU => {
          FU.jNU(UU, uU)
        }))
      }
      addKeyframe(UU, uU) {
        return (0, Gg.d)(this, Cn)[Cn]((FU => {
          FU.QNU(UU[0], UU[1], UU[2], uU[0], uU[1], uU[2])
        }))
      }
      setKeyframe(UU, uU) {
        return (0, Gg.d)(this, Cn)[Cn]((FU => {
          FU.rNU(UU, uU)
        }))
      }
      moveKeyframe(UU, uU) {
        return (0, Gg.d)(this, Cn)[Cn]((FU => {
          FU.INU(UU, uU)
        }))
      }
      deleteKeyframes(UU, uU) {
        return (0, Gg.d)(this, Cn)[Cn]((FU => {
          FU.kNU(UU, uU)
        }))
      }
      crop(UU, uU) {
        return null === (0, Gg.d)(this, dn)[dn] && (0, Gg.d)(this, Cn)[Cn]((FU => {
          FU.crop(UU, uU)
        }))
      }
      beginSave() {
        const UU = (0, Gg.d)(this, xn)[xn];
        if ((0, Gg.d)(this, xn)[xn] = null, null !== UU && UU !== (0, Gg.d)(this, Kn)[Kn]) return null;
        let uU = 0,
          FU = null;
        if ((0, Gg.d)(this, vn)[vn](((UU, tU) => {
            uU = UU.save(), 0 !== uU && (FU = new Uint8Array(tU.buffer, UU.BNU(), UU.MNU()).slice())
          })), 0 === uU || !FU) return null;
        const tU = {
          headLen: uU,
          editState: FU,
          givenUp: () => (0, Gg.d)(this, An)[An] === tU,
          head: (UU, uU) => {
            if ((0, Gg.d)(this, dn)[dn] !== tU || !(0, Gg.d)(this, qn)[qn]) return null;
            let FU = null;
            return (0, Gg.d)(this, vn)[vn](((tU, aU) => {
              const gU = tU.XNU();
              0 !== gU && UU >= 0 && uU >= 0 && UU + uU <= gU && (FU = new Uint8Array(aU.buffer, tU.RNU() + UU, uU))
            })), FU
          },
          end: () => {
            if ((0, Gg.d)(this, dn)[dn] !== tU) return;
            (0, Gg.d)(this, dn)[dn] = null, (0, Gg.d)(this, An)[An] = null, (0, Gg.d)(this, vn)[vn]((UU => {
              UU.fNU()
            }));
            const UU = (0, Gg.d)(this, Wn)[Wn];
            (0, Gg.d)(this, Wn)[Wn] = null, "unload" === UU ? (0, Gg.d)(this, Ln)[Ln]() : "drop" === UU && (0, Gg.d)(this, en)[en]()
          }
        };
        return (0, Gg.d)(this, dn)[dn] = tU, tU
      }
      askSave() {
        (0, Gg.d)(this, xn)[xn] = (0, Gg.d)(this, Kn)[Kn]
      }
      setSpeed(UU) {
        (0, Gg.d)(this, Cn)[Cn]((uU => {
          uU.lNU(UU)
        }))
      }
      setCameraMode(UU) {
        (0, Gg.d)(this, Cn)[Cn]((uU => {
          uU.TNU(UU)
        }))
      }
      close() {
        (0, Gg.d)(this, Cn)[Cn]((UU => {
          UU.close()
        }))
      }
      stop() {
        (0, Gg.d)(this, nn)[nn]++, (0, Gg.d)(this, qn)[qn] && ((0, Gg.d)(this, vn)[vn]((UU => {
          UU.close()
        })), (0, Gg.d)(this, an)[an]) ? (0, Gg.d)(this, Wn)[Wn] = "unload" : (0, Gg.d)(this, Ln)[Ln]()
      }
    }

    function hn() {
      (0, Gg.d)(this, en)[en](), (0, Gg.d)(this, pn)[pn] || ((0, Gg.d)(this, tn)[tn] = null, this.deps.unload())
    }

    function En() {
      (0, Gg.d)(this, vn)[vn]((UU => {
        UU.free()
      })), (0, Gg.d)(this, an)[an] = null, (0, Gg.d)(this, gn)[gn] = null
    }
    async function yn(UU, uU) {
      return await this.deps.staleOr(UU, (() => {}), {
        beforeReload: uU
      }) ? "reloading" : WU.cd.ModuleLoad
    }

    function cn() {
      return null !== (0, Gg.d)(this, dn)[dn] && (0, Gg.d)(this, An)[An] !== (0, Gg.d)(this, dn)[dn]
    }

    function zn(UU) {
      return null === (0, Gg.d)(this, Wn)[Wn] && (0, Gg.d)(this, vn)[vn](UU)
    }

    function Jn(UU) {
      const uU = (0, Gg.d)(this, an)[an],
        FU = (0, Gg.d)(this, gn)[gn];
      return !(!uU || !FU) && (0, Gg.d)(this, sn)[sn]((() => {
        UU(uU, FU)
      }))
    }

    function Sn(UU) {
      if ((0, Gg.d)(this, pn)[pn]) return !1;
      try {
        return UU(), !0
      } catch (uU) {
        return (0, Gg.d)(this, Gn)[Gn](uU), !1
      }
    }

    function Zn(UU) {
      if (!(UU instanceof WebAssembly.RuntimeError)) throw UU;
      (0, Gg.d)(this, pn)[pn] = !0, (0, Gg.d)(this, an)[an] = null, (0, Gg.d)(this, gn)[gn] = null, (0, Gg.d)(this, tn)[tn] = null, this.deps.crash(this.deps.markTrapped(UU)), this.deps.core.enU(WU.cd.ModuleTrap)
    }
    var jn = FU(8146),
      Qn = FU(44671);
    const rn = "[bloxd-wasm-client]";
    const In = String(Da);

    function kn(UU) {
      return null === UU || UU === In ? void 0 : UU
    }

    function Bn(UU) {
      var uU, FU, tU, aU, gU, nU, NU;
      switch (UU.what) {
        case WU.ld.FlyingText: {
          let uU;
          try {
            uU = JSON.parse(UU.contentJson)
          } catch (dU) {
            return void console.warn(`${rn} a replay's flying text isn't JSON`, dU)
          }
          pU.h.ao("forceFlyingMiddleMessage", {
            content: uU,
            Qa: UU.Qa,
            angle: UU.angle,
            ra: UU.ra
          });
          break
        }
        case WU.ld.PlayerKilled:
          (0, Qn.f)({
            kind: "killed",
            body: {
              deadEId: null !== (uU = kn(UU.dead)) && void 0 !== uU ? uU : "",
              killerEId: kn(UU.killer),
              withItem: null !== (FU = UU.withItem) && void 0 !== FU ? FU : "",
              killstreak: UU.killstreak
            }
          });
          break;
        case WU.ld.Killfeed:
          (0, Qn.f)({
            kind: "custom",
            body: {
              killer: {
                eId: kn(UU.killerId),
                name: null !== (tU = UU.killerName) && void 0 !== tU ? tU : void 0,
                colour: null !== (aU = UU.killerColour) && void 0 !== aU ? aU : void 0
              },
              victim: {
                eId: kn(UU.victimId),
                name: null !== (gU = UU.victimName) && void 0 !== gU ? gU : void 0,
                colour: null !== (nU = UU.victimColour) && void 0 !== nU ? nU : void 0
              },
              withItem: null !== (NU = UU.withItem) && void 0 !== NU ? NU : ""
            }
          })
      }
    }
    const Mn = "[bloxd-wasm-client]";

    function Xn(UU) {
      if (void 0 === UU || null === UU || "" === UU) return null;
      const uU = Number(UU);
      return Number.isInteger(uU) && uU > Da && uU <= 2147483647 ? uU : null
    }

    function Rn(UU) {
      return {
        id: Xn(UU.eId),
        name: "string" === typeof UU.name ? UU.name : null,
        colour: "string" === typeof UU.colour ? UU.colour : null
      }
    }

    function fn(UU) {
      const uU = (0, dg.m)(ot.nc.PlayerKilled, (uU => {
          var FU, tU;
          const aU = (0, Ng.j)(uU);
          if (!(0, Ng.d)(aU)) return;
          const {
            deadEId: gU,
            killerEId: pU,
            withItem: nU,
            killstreak: NU
          } = aU;
          UU.recordPlayerKilled(null !== (FU = Xn(gU)) && void 0 !== FU ? FU : Da, null !== (tU = Xn(pU)) && void 0 !== tU ? tU : Da, "number" === typeof NU ? NU : 0, "string" === typeof nU ? nU : "")
        })),
        FU = (0, dg.m)(ot.nc.CustomKillfeed, (uU => {
          const FU = (0, Ng.j)(uU);
          if (!(0, Ng.d)(FU) || !(0, Ng.d)(FU.killer) || !(0, Ng.d)(FU.victim)) return;
          const {
            killer: tU,
            victim: aU,
            withItem: gU
          } = FU;
          UU.recordKillfeed(Rn(tU), Rn(aU), "string" === typeof gU ? gU : null)
        }));
      return () => {
        uU(), FU()
      }
    }

    function On(UU) {
      let uU = null;
      const FU = () => {
        const {
          enableClipping: FU,
          clipDurationSeconds: aU
        } = tU.d.get("clientEscMenuOptions"), gU = `${FU}:${aU}`;
        gU !== uU && (uU = gU, UU.recorder.setPrefs(FU, aU))
      };
      return FU(), (0, pU.j)("appManagerUpdated|clientEscMenuOptions", FU)
    }
    const Tn = "replayModule",
      Hn = "recorderModule",
      mn = 64 << 20;

    function wn(UU, uU, FU) {
      return function() {
        return UU.isStopped ? FU : uU(...arguments)
      }
    }
    const Yn = {
      open: () => Promise.reject(new Error(fa.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Vn() {
      return FU.e(84).then((() => FU(67313)))
    }

    function Dn(UU) {
      (0, fa.f)({
        text: UU,
        type: "Error"
      })
    }
    class UN {
      constructor(UU) {
        this.deps = UU, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: uU,
          api: tU,
          core: aU
        } = UU, gU = () => UU.memory().buffer, pU = () => uU.isStopped ? null : uU.rings.cmd, nU = wn(uU, ((UU, uU) => aU.dnU(UU, uU)), 0), NU = () => aU.inU();
        let dU = null;
        this.replay = new Pn({
          core: {
            bnU: wn(uU, (UU => aU.bnU(UU)), -1),
            dnU: nU,
            inU: NU,
            enU: wn(uU, (UU => {
              aU.enU(UU)
            }), void 0)
          },
          coreBuffer: gU,
          load: async () => (dU = await FU.e(85).then((() => FU(67323))), dU.loadReplayModule()),
          unload: () => {
            var UU;
            null === (UU = dU) || void 0 === UU || UU.unloadReplayModule()
          },
          markTrapped: UU => dU ? dU.markReplayTrapped(UU) : new Error(String(UU)),
          staleOr: (uU, FU, tU) => UU.staleOr(Tn, uU, FU, tU),
          crash: uU => {
            UU.reportFault(Tn, uU)
          }
        });
        let AU = null;
        this.recorder = new yp({
          core: {
            AnU: wn(uU, (UU => aU.AnU(UU)), 0),
            onU: wn(uU, (UU => aU.onU(UU)), 0),
            dnU: nU,
            inU: NU
          },
          coreCommand: (UU, uU) => {
            var FU, tU;
            return null !== (FU = null === (tU = pU()) || void 0 === tU ? void 0 : tU.writeCmd(UU, 0, uU)) && void 0 !== FU && FU
          },
          coreBuffer: gU,
          load: async () => (AU = await Vn(), AU.loadRecorderModule()),
          prefetch: () => {
            Vn().then((UU => UU.prefetchRecorderModule())).catch((UU => {
              console.warn(`${Mn} the recorder module didn't prefetch, so a save loads it:`, UU)
            }))
          },
          unload: () => {
            var UU;
            null === (UU = AU) || void 0 === UU || UU.unloadRecorderModule()
          },
          markTrapped: UU => AU ? AU.markRecorderTrapped(UU) : new Error(String(UU)),
          memoryBytes: () => {
            var UU, uU;
            return null !== (UU = null === (uU = AU) || void 0 === uU ? void 0 : uU.recorderMemoryBytes()) && void 0 !== UU ? UU : 0
          },
          staleOr: (uU, FU) => UU.staleOr(Hn, uU, FU),
          crash: uU => {
            UU.reportFault(Hn, uU)
          },
          allowed: () => !0 === UU.options.get("canRecordReplays"),
          failed: UU => {
            this.runtime.recorder.stopped(), Dn(UU)
          },
          events: (UU, uU) => {
            this.runtime.recorderEvents(UU, uU)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Dn,
          unixNow: () => Date.now()
        });
        const oU = new Va({
          core: {
            rnU: wn(uU, (UU => aU.rnU(UU)), 0),
            KnU: wn(uU, (() => {
              aU.KnU()
            }), void 0),
            qb: wn(uU, (() => aU.qb()), 0),
            qnU: wn(uU, (() => aU.qnU()), 0)
          },
          buffer: gU,
          apiView: () => tU.apiView,
          cmd: pU,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Fn({
          api: tU,
          cmd: pU,
          loadHook: un,
          onError: UU => {
            console.warn(`${Mn} the recorded game's replay hooks:`, UU)
          }
        });
        const WU = new ng({
          client: oU,
          buffer: gU,
          setHoldDraws: UU => {
            uU.setHoldDraws(UU)
          },
          notify: fa.f,
          onRecorderState: () => {
            var UU;
            null === (UU = (0, Oa.f)()) || void 0 === UU || UU.recorderChanged()
          },
          onViewerChange: () => {
            var UU;
            null === (UU = (0, Oa.f)()) || void 0 === UU || UU.viewerChanged()
          },
          onReplayOption: uU => {
            ! function(UU, uU) {
              var FU, tU;
              const aU = ot.yb[uU.key];
              if (void 0 === aU) return;
              let gU = null !== (FU = uU.value) && void 0 !== FU ? FU : JSON.parse(JSON.stringify(null !== (tU = jn.b[aU]) && void 0 !== tU ? tU : null));
              if (null !== uU.value && uU.key < ot.Xb.Environment && "string" === typeof gU) try {
                gU = JSON.parse(gU)
              } catch (pU) {
                return void console.warn(`${rn} a replay's ${aU} isn't JSON`, pU)
              }
              UU.applyNewClientOptions({
                [aU]: gU
              })
            }(UU.options, uU)
          },
          onReplayUiEvent: Bn,
          onReplayOpened: uU => {
            this.entityHooks.opened((0, yU.Yb)(uU)), UU.replayShaderPack(uU)
          },
          meshPending: () => {
            var UU, FU;
            return null !== (UU = null === (FU = uU.lastHeader) || void 0 === FU ? void 0 : FU.renderPending) && void 0 !== UU ? UU : 0
          },
          viewerOpen: la.b,
          download: UU => {
            (0, Xa.l)(UU)
          },
          canDownload: Xa.k
        });
        this.runtime = WU, tU.replay = WU.sink, (0, Oa.r)(WU);
        const KU = new Wg({
          live: () => {
            var UU;
            return !uU.isStopped && !0 === (null === (UU = WU.currentViewer) || void 0 === UU ? void 0 : UU.inPlayback)
          },
          cmd: pU,
          dragScale: ig
        });
        this.freecam = KU, (0, Oa.p)(KU), this.recordedOptions = function(UU, uU) {
          const FU = ot.yb,
            tU = FU.map(((FU, tU) => uU.subscribe(FU, (uU => {
              UU.setOption(tU, uU)
            }))));
          return {
            sendAll() {
              UU.setAllOptions(FU.map((UU => uU.get(UU))))
            },
            stop() {
              for (const UU of tU) UU()
            }
          }
        }(WU.recorder, UU.options), this.stops = [(0, it.l)((UU => {
          KU.flush();
          try {
            this.replay.beforeFrame(UU)
          } catch (uU) {
            this.deps.reportFault("replayFrame", uU)
          }
        })), (0, it.y)(((UU, uU) => {
          try {
            this.recorder.afterFrame(), uU && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (FU) {
            this.deps.reportFault("recorderFrame", FU)
          }
          try {
            WU.afterFrame(UU)
          } catch (FU) {
            this.deps.reportFault("replayRuntime", FU)
          }
        })), On(WU), () => {
          this.recordedOptions.stop()
        }, fn(WU.recorder), (0, Ag.j)((UU => {
          let {
            action: uU,
            down: FU
          } = UU;
          var tU;
          FU && (null === (tU = (0, Oa.f)()) || void 0 === tU || tU.keyDown(uU))
        }))];
        const xU = () => {
          const UU = WU.currentViewer;
          return !0 === (null === UU || void 0 === UU ? void 0 : UU.isOpen) ? UU : null
        };
        (0, Ra.f)({
          open: (UU, uU) => this.open(UU, uU),
          replayKey: () => {
            var UU, uU;
            return null !== (UU = null === (uU = xU()) || void 0 === uU ? void 0 : uU.id) && void 0 !== UU ? UU : null
          },
          maxBytes: mn,
          saveRefusal: () => {
            var UU, uU;
            return null !== (UU = null === (uU = xU()) || void 0 === uU ? void 0 : uU.saveRefusal) && void 0 !== UU ? UU : null
          },
          encode: () => {
            var UU, uU;
            return null !== (UU = null === (uU = xU()) || void 0 === uU ? void 0 : uU.save()) && void 0 !== UU ? UU : Promise.resolve(null)
          },
          fileHandle: () => {
            var UU, uU;
            return null !== (UU = null === (uU = WU.currentViewer) || void 0 === uU ? void 0 : uU.fileHandle) && void 0 !== UU ? UU : null
          },
          markSaved: (UU, uU) => {
            var FU;
            null === (FU = WU.currentViewer) || void 0 === FU || FU.markSaved(UU, uU)
          }
        })
      }
      netEvent(UU) {
        if ("connection" === UU.type)
          if (UU.phase === WU.F.Activated) {
            this.activeConn = UU.conn;
            const uU = this.deps.sessionInfo(UU.conn);
            null !== uU && (this.runtime.activated({
              lobbyType: (0, cU.r)(uU.lobbyName),
              gameNameWithVariation: uU.gameNameWithVariation,
              lobbyName: uU.lobbyName
            }), this.recordedOptions.sendAll())
          } else UU.phase !== WU.F.Left && UU.phase !== WU.F.Closed || UU.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const UU of this.stops) UU();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Oa.k)() === this.runtime && (0, Oa.r)(null), (0, Oa.j)() === this.freecam && (0, Oa.p)(null), (0, Ra.f)(Yn), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(UU, uU) {
        const {
          running: FU
        } = this.deps;
        if (FU.isStopped) throw new Error(fa.b.coreStopped.text);
        if (UU.byteLength > mn) throw new Error(fa.b.cantOpen.text);
        let tU;
        try {
          tU = await async function(UU) {
            const uU = await UU.loadViewer();
            return uU.inPlayback || (0, it.G)().leaveGame(null), uU
          }(this.runtime)
        } catch (aU) {
          throw console.warn(`${Mn} the replay viewer didn't load`, aU), new Error(fa.b.viewerLoadFailed.text)
        }
        if (FU.isStopped) throw new Error(fa.b.coreStopped.text);
        await tU.open(UU, uU)
      }
    }
    var uN = FU(39114),
      FN = FU(39200),
      tN = FU(44607),
      aN = FU(44644),
      gN = FU(2869);
    const pN = [1e3, 3e3, 9e3];
    class nN {
      constructor(UU) {
        this.host = UU, this.sets = new Map, this.table = [], this.generation = 0, this.Rx = !1
      }
      onEvent(UU) {
        const uU = function(UU) {
          if (UU.byteLength !== WU.sd) return null;
          const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
          return {
            want: uU.getUint16(0, !0),
            release: uU.getUint16(2, !0)
          }
        }(UU);
        uU && !this.Rx && (uU.release !== WU.vd && this.release(uU.release), uU.want !== WU.vd && this.want(uU.want))
      }
      reset(UU) {
        if (!this.Rx) {
          for (const [UU, uU] of this.sets) "ready" === uU.state && this.releaseAll(uU.distinct), this.sets.delete(UU);
          this.table = UU, this.generation++
        }
      }
      dispose() {
        if (this.Rx) return;
        this.Rx = !0, this.generation++, this.table = [];
        const UU = [...this.sets.values()];
        this.sets.clear();
        let uU = null;
        for (const tU of UU)
          for (const UU of "ready" === tU.state ? tU.distinct : []) try {
            this.host.qpU(UU)
          } catch (FU) {
            uU ??= {
              error: FU
            }
          }
        if (uU) throw uU.error
      }
      isReady(UU) {
        var uU;
        return "ready" === (null === (uU = this.sets.get(UU)) || void 0 === uU ? void 0 : uU.state)
      }
      want(UU) {
        const uU = this.sets.get(UU);
        if ("loading" === (null === uU || void 0 === uU ? void 0 : uU.state)) return uU.wanted = !0, void this.capAnswer(UU, uU);
        if ("ready" === (null === uU || void 0 === uU ? void 0 : uU.state)) return void this.host.sendReady(dN(UU, uU.images, uU.size));
        const FU = this.table[UU];
        if (!FU || 1 !== FU.urls.length && FU.urls.length !== ot.ic.CubeFaces) return this.host.sendReady(AN(UU)), void this.host.onLoadFailed(UU, "", new Error(`no image set ${UU}`));
        const tU = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(UU, tU), this.load(UU, FU, tU, this.generation, 0), this.capAnswer(UU, tU)
      }
      capAnswer(UU, uU) {
        this.host.wait(4e3, (() => {
          this.sets.get(UU) === uU && uU.wanted && this.host.sendReady(AN(UU))
        }))
      }
      load(UU, uU, FU, tU, aU) {
        const gU = [...new Set(uU.urls)];
        Promise.allSettled(gU.map((UU => this.host.loadImage(UU, uU.orientation)))).then((pU => {
          const nU = pU.flatMap((UU => "fulfilled" === UU.status ? [UU.value] : [])),
            NU = tU === this.generation && this.sets.get(UU) === FU,
            dU = pU.findIndex((UU => "rejected" === UU.status));
          if (!NU || !FU.wanted) return this.Rx ? void this.releaseAfterDispose(nU.map(NN)) : (this.releaseAll(nU.map(NN)), void(NU && this.sets.delete(UU)));
          dU < 0 ? this.loaded(UU, uU, gU, nU) : (this.releaseAll(nU.map(NN)), this.host.sendReady(AN(UU)), aU < pN.length ? this.host.wait(pN[aU], (() => {
            tU === this.generation && this.sets.get(UU) === FU && (FU.wanted ? this.load(UU, uU, FU, tU, aU + 1) : this.sets.delete(UU))
          })) : (this.sets.delete(UU), this.host.onLoadFailed(UU, gU[dU], pU[dU].reason)))
        }))
      }
      loaded(UU, uU, FU, tU) {
        const [aU] = tU, gU = [aU.width, aU.height], pU = tU.every((UU => UU.width === gU[0] && UU.height === gU[1])), nU = uU.urls.length === ot.ic.CubeFaces;
        if (!pU || gU[0] <= 0 || gU[1] <= 0 || gU[0] > 65535 || gU[1] > 65535 || nU && gU[0] !== gU[1]) {
          this.releaseAll(tU.map(NN)), this.sets.delete(UU), this.host.sendReady(AN(UU));
          const FU = tU.map((UU => `${UU.width}x${UU.height}`));
          return void this.host.onLoadFailed(UU, uU.urls[0], new Error(`set ${UU}'s images can't make its texture: ${FU.join(", ")}`))
        }
        const NU = uU.urls.map((UU => tU[FU.indexOf(UU)].id)),
          dU = tU.map(NN);
        this.sets.set(UU, {
          state: "ready",
          images: NU,
          distinct: dU,
          size: gU
        }), this.host.sendReady(dN(UU, NU, gU))
      }
      release(UU) {
        const uU = this.sets.get(UU);
        "loading" === (null === uU || void 0 === uU ? void 0 : uU.state) ? uU.wanted = !1: "ready" === (null === uU || void 0 === uU ? void 0 : uU.state) && (this.releaseAll(uU.distinct), this.sets.delete(UU))
      }
      releaseAll(UU) {
        for (const uU of UU) this.host.qpU(uU)
      }
      releaseAfterDispose(UU) {
        for (const uU of UU) try {
          this.host.qpU(uU)
        } catch {}
      }
    }

    function NN(UU) {
      return UU.id
    }

    function dN(UU, uU, FU) {
      const tU = new Uint8Array(ot.ic.SkyImagesReadyBytes),
        aU = new DataView(tU.buffer);
      return aU.setUint16(0, UU, !0), aU.setUint16(2, uU.length, !0), aU.setUint16(4, FU[0], !0), aU.setUint16(6, FU[1], !0), uU.slice(0, ot.ic.CubeFaces).forEach(((UU, uU) => {
        aU.setUint32(8 + 4 * uU, UU, !0)
      })), tU
    }

    function AN(UU) {
      const uU = new Uint8Array(ot.ic.SkyImagesReadyBytes),
        FU = new DataView(uU.buffer);
      return FU.setUint16(0, UU, !0), FU.setUint16(2, ot.ic.Failed, !0), uU
    }
    let oN = Promise.resolve();
    async function WN(UU, uU) {
      let FU;
      try {
        FU = await (0, gN.K)(UU)
      } catch (gU) {
        throw new tN.d("fetch", UU, {
          cause: gU
        })
      }
      const tU = oN.then((() => async function(UU, uU) {
        const FU = new Blob([UU.slice()]);
        let tU = await createImageBitmap(FU, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: uU
        });
        const aU = 1024 / Math.max(tU.width, tU.height);
        if (aU < 1) {
          const UU = tU;
          try {
            tU = await createImageBitmap(UU, {
              resizeWidth: Math.max(1, Math.round(UU.width * aU)),
              resizeHeight: Math.max(1, Math.round(UU.height * aU)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            UU.close()
          }
        }
        return tU
      }(FU, uU)));
      let aU;
      oN = tU.catch((() => {}));
      try {
        aU = await tU
      } catch (gU) {
        throw new tN.d("decode", UU, {
          cause: gU
        })
      }
      return {
        id: (0, tN.q)(aU),
        width: aU.width,
        height: aU.height
      }
    }
    var KN = FU(2769),
      xN = FU(36477),
      LN = FU(42595);
    const eN = KN.e.length,
      bN = new Set([...KN.e, "earth"]);

    function qN(UU) {
      const uU = [],
        FU = [],
        tU = (UU, tU) => {
          if ("custom" === tU.type) {
            FU.push({
              id: UU,
              kind: ot.ic.KindCustom,
              set: uU.length,
              earth: null
            });
            const aU = [tU.px, tU.py, tU.pz, tU.nx, tU.ny, tU.nz];
            uU.push({
              urls: (0, LN.h)(aU),
              orientation: "none"
            })
          } else FU.push({
            id: UU,
            kind: ot.ic.KindEarth,
            set: 0,
            earth: tU
          })
        };
      KN.e.forEach(((uU, FU) => {
        var aU;
        tU(FU, null !== (aU = CN(UU[uU])) && void 0 !== aU ? aU : xN.i[uU])
      }));
      const aU = CN(UU.earth);
      "earth" === (null === aU || void 0 === aU ? void 0 : aU.type) && tU(eN, aU);
      const gU = new TextEncoder,
        pU = [],
        nU = [];
      for (const [KU, xU] of Object.entries(UU)) {
        const UU = bN.has(KU) ? null : CN(xU);
        if (null === UU) continue;
        const uU = gU.encode(KU);
        uU.length > 255 ? nU.push(`Ignoring texture pack skybox ${KU}, whose name is over 255 bytes`) : pU.length === ot.ic.MaxAdded ? nU.push(`Ignoring texture pack skybox ${KU}, past the ${ot.ic.MaxAdded} skies a pack can add`) : (pU.push(uU), tU(ot.ic.AddedId, UU))
      }
      const NU = uU.length;
      uU.push({
        urls: xN.e.map((UU => xN.g + UU)),
        orientation: "none"
      }), uU.push({
        urls: [xN.h],
        orientation: "flipY"
      }), uU.push({
        urls: [xN.d],
        orientation: "flipY"
      });
      const dU = ot.ic.SkyTableHeaderBytes + FU.length * ot.ic.SkyTableEntryBytes,
        AU = new Uint8Array(dU + pU.reduce(((UU, uU) => UU + 1 + uU.length), 0)),
        oU = new DataView(AU.buffer);
      oU.setUint16(0, NU, !0), oU.setUint16(2, NU + 1, !0), oU.setUint16(4, NU + 2, !0), oU.setUint16(6, FU.length, !0), FU.forEach(((UU, uU) => {
        const FU = ot.ic.SkyTableHeaderBytes + uU * ot.ic.SkyTableEntryBytes;
        oU.setUint16(FU, UU.id, !0), oU.setUint8(FU + 2, UU.kind);
        const tU = FU + 4;
        UU.earth ? function(UU, uU, FU) {
          const tU = UU;
          let aU = 0,
            gU = 0;
          for (const [pU, nU] of vN) {
            const UU = tU[pU];
            "number" === typeof UU && Number.isFinite(UU) && (uU.setFloat32(FU + 4 * nU, UU, !0), aU |= 1 << nU)
          }
          for (const [pU, nU, NU] of iN) {
            const UU = tU[pU];
            Array.isArray(UU) && 3 === UU.length && UU.every((UU => "number" === typeof UU && Number.isFinite(UU))) && (UU.forEach(((UU, tU) => {
              uU.setFloat32(FU + NU + 4 * tU, UU, !0)
            })), aU |= nU)
          }
          sN.forEach(((UU, gU) => {
            let [pU, nU] = UU;
            const NU = tU[pU];
            "number" === typeof NU && Number.isFinite(NU) && (uU.setFloat32(FU + ot.y.CameraOffsetAt + 4 * gU, NU, !0), aU |= nU)
          }));
          for (const [pU, nU] of GN) {
            const UU = tU[pU];
            null !== UU && void 0 !== UU && (aU |= nU, UU && (gU |= nU >>> 14))
          }
          uU.setUint32(FU + ot.y.PresentAt, aU, !0), uU.setUint8(FU + ot.y.FlagsAt, gU)
        }(UU.earth, oU, tU) : oU.setUint16(tU, UU.set, !0)
      }));
      let WU = dU;
      for (const KU of pU) AU[WU] = KU.length, AU.set(KU, WU + 1), WU += 1 + KU.length;
      return {
        payload: AU,
        sets: uU,
        leftOut: nU
      }
    }

    function CN(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const uU = UU;
      if ("earth" === uU.type) return UU;
      return "custom" === uU.type && ["px", "py", "pz", "nx", "ny", "nz"].every((UU => {
        const FU = uU[UU];
        return "string" === typeof FU && FU.length > 0
      })) ? UU : null
    }
    const vN = [
        ["inclination", ot.y.Inclination],
        ["turbidity", ot.y.Turbidity],
        ["luminance", ot.y.Luminance],
        ["rayleigh", ot.y.Rayleigh],
        ["mieCoefficient", ot.y.MieCoefficient],
        ["mieDirectionalG", ot.y.MieDirectionalG],
        ["distance", ot.y.Distance],
        ["azimuth", ot.y.Azimuth]
      ],
      iN = [
        ["sunPosition", ot.y.SunPosition, ot.y.SunPositionAt],
        ["up", ot.y.Up, ot.y.UpAt],
        ["vertexTint", ot.y.VertexTint, ot.y.VertexTintAt]
      ],
      sN = [
        ["xCameraOffset", ot.y.CameraOffsetX],
        ["yCameraOffset", ot.y.CameraOffsetY],
        ["zCameraOffset", ot.y.CameraOffsetZ]
      ],
      GN = [
        ["useSunPosition", ot.y.UseSunPosition],
        ["dithering", ot.y.Dithering],
        ["infiniteDistance", ot.y.InfiniteDistance]
      ];

    function PN(UU, uU, FU) {
      const tU = new EN({
        writeCmd: UU,
        warn: uU,
        followPack: hN(FU, uU)
      });
      return tU.start(), tU
    }

    function hN(UU, uU) {
      return FU => {
        let tU = () => {};
        const aU = UU((UU => {
          tU(), tU = () => {}, null !== UU ? tU = UU.subscribe((UU => {
            FU(function(UU, uU, FU) {
              if ("object" !== typeof UU || null === UU) return null;
              const tU = UU.skyBoxes;
              if ("object" !== typeof tU || null === tU) return null;
              if ("player" === uU) return tU;
              return Object.fromEntries(Object.entries(tU).filter((UU => {
                let [uU, tU] = UU;
                return !! function(UU) {
                  if ("object" !== typeof UU || null === UU) return !1;
                  return "earth" === UU.type || Object.entries(UU).every((UU => {
                    let [uU, FU] = UU;
                    return "type" === uU || ("" === (tU = FU) || null !== function(UU) {
                      var uU, FU, tU;
                      return "string" !== typeof UU ? null : null !== (uU = null === (FU = yN.exec(UU)) || void 0 === FU || null === (tU = FU.groups) || void 0 === tU ? void 0 : tU.base64) && void 0 !== uU ? uU : null
                    }(tU));
                    var tU
                  }))
                }(tU) || (FU(`Ignoring texture pack skybox ${uU}, whose faces are not all data URLs`, null), !1)
              })))
            }(UU.pack, null === UU.gameSource ? "player" : "customGame", uU))
          })) : FU(null)
        }));
        return () => {
          aU(), tU()
        }
      }
    }
    class EN {
      constructor(UU) {
        var uU, FU, tU;
        this.host = UU, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Rx = !1, this.wait = null !== (uU = UU.wait) && void 0 !== uU ? uU : (UU, uU) => {
          setTimeout(uU, UU)
        }, this.loader = new nN({
          loadImage: null !== (FU = UU.loadImage) && void 0 !== FU ? FU : WN,
          qpU: null !== (tU = UU.qpU) && void 0 !== tU ? tU : tN.s,
          sendReady: UU => {
            this.queue.push({
              kind: ot.ic.SkyImagesReady,
              payload: UU
            })
          },
          onLoadFailed: (uU, FU, tU) => {
            UU.warn(`sky image set ${uU} (${FU}) didn't load: the last sky stays`, tU)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(aN.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((UU => {
          this.write(null !== UU && void 0 !== UU ? UU : {})
        }))
      }
      onEvent(UU) {
        this.loader.onEvent(UU)
      }
      drain() {
        if (0 === this.queue.length) return;
        let UU = 0;
        for (; UU < this.queue.length && this.host.writeCmd(this.queue[UU].kind, 0, this.queue[UU].payload);) UU++;
        UU > 0 && this.queue.splice(0, UU)
      }
      dispose() {
        this.Rx = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(UU) {
        if (this.Rx) return;
        const uU = qN(UU);
        if (!(this.written && (FU = this.written, tU = uU, FU.payload.length === tU.payload.length && FU.payload.every(((UU, uU) => UU === tU.payload[uU])) && FU.sets.length === tU.sets.length && FU.sets.every(((UU, uU) => {
            const FU = tU.sets[uU];
            return UU.orientation === FU.orientation && UU.urls.length === FU.urls.length && UU.urls.every(((UU, uU) => UU === FU.urls[uU]))
          }))))) {
          var FU, tU;
          for (const UU of uU.leftOut) this.host.warn(UU, null);
          this.written = uU, this.loader.reset(uU.sets), this.queue = this.queue.filter((UU => UU.kind !== ot.ic.SkyImagesReady)), this.queue.push({
            kind: ot.ic.SkyTable,
            payload: uU.payload
          })
        }
      }
    }
    const yN = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var cN = FU(3405),
      zN = FU(3397),
      JN = FU(316),
      SN = FU(202),
      ZN = FU(4637),
      jN = FU(4654),
      QN = FU(289),
      rN = FU(292),
      IN = FU(4736),
      kN = FU(4765),
      BN = FU(4774),
      MN = FU(121),
      XN = FU(4862),
      RN = FU(4853),
      fN = FU(359),
      lN = FU(4578),
      ON = FU(39453),
      TN = FU(1648);
    class HN {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, dg.m)(It.F, (UU => {
          this.onReply((0, Ng.f)(It.F, UU), performance.now())
        }))
      }
      onFrame(UU, uU) {
        null === this.id ? this.id = UU : UU !== this.id && (this.id = UU, this.sentMs = document.hidden ? null : uU)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(UU, uU) {
        UU === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(uU - this.sentMs), (0, TN.g)(this.roundTripMs, uU), this.sentMs = null)
      }
      take() {
        const UU = this.roundTripMs;
        return this.roundTripMs = null, UU
      }
      stop() {
        this.stopReplies()
      }
    }
    class mN {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(UU, uU, FU, tU) {
        const aU = UU - this.sampled >>> 0,
          gU = uU - this.timed >>> 0,
          pU = FU - this.frameUs >>> 0,
          nU = this.primed;
        return this.sampled = UU, this.timed = uU, this.frameUs = FU, this.primed = !0, !(!nU || aU > 64 || gU > 64) && (tU && pU <= 1e6 * gU && (this.windowTimed += gU, this.windowUs += pU), tU && aU > 0)
      }
      reset() {}
      snapshotAndReset() {
        const UU = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: UU,
          submitToDoneMs: null
        }
      }
    }
    const wN = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class YN {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(UU, uU) {
        const FU = Math.min(4096, this.count + uU);
        this.samples.fill(UU, this.count, FU), this.count = FU
      }
      clear() {
        this.count = 0
      }
      take() {
        const UU = this.count;
        if (this.count = 0, UU < 30) return wN;
        const uU = this.samples.subarray(0, UU).sort(),
          FU = FU => uU[Math.min(UU - 1, Math.floor(FU * UU))];
        return {
          lagP50Ms: FU(.5),
          lagP90Ms: FU(.9)
        }
      }
    }
    class VN {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new YN
      }
      onFrame(UU, uU) {
        const FU = UU.headerWord(ot.K.Pacing),
          tU = UU.headerWord(ot.K.PacingLagUs),
          aU = (FU >>> ot.eb.LagsShift) - (this.word >>> ot.eb.LagsShift) & ot.eb.CountMask,
          gU = aU > 0 ? (tU - this.lagUs >>> 0) / aU / 1e3 : 0,
          pU = this.primed && aU <= 64 && gU <= 6e4;
        this.word = FU, this.lagUs = tU, this.primed = !0, pU && uU && aU > 0 && 0 !== (FU & ot.eb.Defaulted) && this.lags.add(gU, aU)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(UU) {
        return UU ? this.lags.take() : (this.lags.clear(), wN)
      }
    }
    var DN = FU(4725),
      Ud = FU(36657),
      ud = FU(4742),
      Fd = FU(44545),
      td = FU(36652),
      gd = FU(4659),
      pd = FU(4745);
    const nd = {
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

    function Nd(UU) {
      return new dd(UU)
    }
    class dd {
      constructor(UU) {
        this.shell = UU, this.tracker = new jN.e, this.gpu = new mN, this.pacing = new VN, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new HN, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new DN.b(this.tracker, ((UU, uU, FU, tU) => {
          this.shell.mainStalled(UU, uU, FU, tU)
        }), (UU => this.shell.FX(UU))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Ud.e)(UU.backend, UU.canvas, UU.adapterVendor), this.tracker.start((() => !UU.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, gd.b)("wasm", (() => {
          const {
            n: uU,
            sampleCount: FU
          } = (0, Fd.e)();
          return `${UU.backend}, quality steps aim at up to ${pd.e.target.maxFps} fps, pixel n ${uU}, msaa ${FU}`
        }), (uU => {
          uU.setLoadCounts(UU.readLoadCounts), this.frameDebug = uU
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(UU) {
        var uU;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(UU), null === (uU = this.frameDebug) || void 0 === uU || uU.animationFrame()
      }
      sendsWent(UU, uU, FU) {
        this.ping.onFrame(UU.headerWord(ot.K.PingSent), uU), this.sendsStartMs = uU, this.sendsEndMs = FU
      }
      frameRan(UU, uU, FU, tU) {
        var aU;
        this.ping.onFrame(UU.headerWord(ot.K.PingSent), FU);
        const gU = this.tracker;
        this.pacing.onFrame(UU, gU.isSampling());
        const pU = UU.headerWord(ot.K.TickUs) / 1e3 + (0, it.J)();
        var nU;
        (gU.rC(pU), null === (aU = this.frameDebug) || void 0 === aU || aU.wasmFrame(UU, uU, FU, tU, gU.isSampling(), pU), null !== this.game) && (null === (nU = this.frameDebug) || void 0 === nU || nU.inGame());
        const NU = this.sendsStartMs >= uU ? this.sendsEndMs - this.sendsStartMs : 0,
          dU = Math.max(0, FU - uU - pU - NU);
        if ("drawn" !== tU) return void("paced" === tU ? (this.pacedCpuMs += dU, this.mainStall.paced()) : "skipped" === tU && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(uU), gU.onFrameStart(uU);
        this.gpu.onFrame(UU.headerWord(ot.K.GpuSampled), UU.headerWord(ot.K.GpuTimed), UU.headerWord(ot.K.GpuFrameUs), gU.isSampling()) && gU.onGpuSampleStarted(), gU.onFrameCpu(dU + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(uU)
      }
      framePaced() {
        var UU;
        this.mainStall.paced(), null === (UU = this.frameDebug) || void 0 === UU || UU.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const UU of this.timers) clearInterval(UU);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const UU = this.shell.joinedGame();
        if (UU !== this.game) {
          var uU;
          if (this.game = UU, null !== UU) null === (uU = this.frameDebug) || void 0 === uU || uU.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== UU
      }
      countFpsFrame(UU) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = UU
        }
        this.fpsFrames++;
        const uU = UU - this.fpsSpanStartMs;
        if (!(uU < BN.c)) {
          if (!document.hidden) {
            const FU = 1e3 * this.fpsFrames / uU;
            this.firstSpanFps ??= FU, this.initialFps = this.firstSpanFps, this.fpsOverTime = FU, (0, TN.c)(FU, UU)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = UU
        }
      }
      flush() {
        const UU = this.followGame(),
          {
            cpuFrameMs: uU,
            refreshHz: FU,
            cpuBottleneck: aU,
            frameIntervalCv: gU,
            ...pU
          } = this.tracker.snapshotAndReset(),
          nU = this.shell.inGame(),
          NU = nU && this.inGameAtLastFlush,
          dU = NU ? pU : (0, ZN.h)(pU),
          AU = this.pacing.snapshotAndReset(NU);
        if (this.inGameAtLastFlush = nU, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !UU || !this.shell.canSend()) return;
        const oU = performance.now(),
          KU = (0, kN.r)((0, kN.q)(oU), this.unsentPage),
          LU = function(UU, uU, FU, aU, gU, pU, nU, NU) {
            var dU, AU, oU, WU, KU;
            const xU = {},
              {
                canvas: LU
              } = UU,
              eU = (0, IN.f)({
                refreshHz: uU.refreshHz,
                msaa: UU.msaa(),
                autoMsaaOff: (0, td.c)()
              });
            for (const bU of (0, zN.g)()) {
              const qU = bU.name;
              let CU;
              if ((0, JN.ob)(qU)) CU = (0, kN.b)(qU);
              else if ((0, kN.g)(qU)) CU = NU[qU];
              else if ((0, IN.g)(qU)) CU = eU[qU];
              else switch (qU) {
                case "fps":
                  CU = aU;
                  break;
                case "Qp":
                  CU = gU;
                  break;
                case "Mp":
                  CU = (0, ud.E)((0, Fd.e)().n);
                  break;
                case "Xp":
                  CU = Math.max(LU.width, LU.height);
                  break;
                case "Rp":
                  CU = Math.min(LU.width, LU.height);
                  break;
                case "fp":
                  CU = navigator.hardwareConcurrency || null;
                  break;
                case "lp":
                  CU = (0, eg.getWebGpuSupported)();
                  break;
                case "Op":
                  CU = null === UU.fallbackReason ? null : nd[UU.fallbackReason];
                  break;
                case "Tp":
                  CU = uU.cpuFrameMs;
                  break;
                case "Hp":
                  CU = uU.refreshHz;
                  break;
                case "mp":
                  CU = uU.cpuBottleneck;
                  break;
                case "wp":
                  CU = uU.frameIntervalCv;
                  break;
                case "Yp":
                  CU = uU.frameMs;
                  break;
                case "Vp":
                  CU = uU.tickMs;
                  break;
                case "gn":
                  CU = uU.mainBusyShare;
                  break;
                case "pn":
                  CU = uU.mainProbeDelayMs;
                  break;
                case "Dp":
                  CU = uU.longAnimationFramesPerMin;
                  break;
                case "Un":
                  CU = uU.longAnimationFrameTimeShare;
                  break;
                case "un":
                  CU = uU.longAnimationFrameScriptShare;
                  break;
                case "Fn":
                  CU = uU.framesOver50msPerMin;
                  break;
                case "tn":
                  CU = uU.framesOver100msPerMin;
                  break;
                case "nn":
                  CU = uU.gpuPassMs;
                  break;
                case "Nn":
                  CU = uU.gpuSubmitToDoneMs;
                  break;
                case "dn":
                  CU = FU.lagP50Ms;
                  break;
                case "Wn":
                  CU = FU.lagP90Ms;
                  break;
                case "En":
                  CU = (0, cN.i)(pU);
                  break;
                case "Bp":
                  CU = nU;
                  break;
                case "Kn":
                case "xn":
                case "Ln":
                case "bn":
                case "qn":
                case "Cn":
                case "vn":
                case "sn":
                case "Gn":
                case "Pn":
                case "hn":
                case "yn":
                case "cn":
                case "zn":
                case "Jn":
                  CU = null;
                  break;
                case "mn":
                  CU = (0, eg.getPlatformType)();
                  break;
                case "wn":
                  CU = (0, eg.getGpuVendor)();
                  break;
                case "Yn":
                  CU = ON.c[UU.backend];
                  break;
                case "Vn":
                  CU = (0, MN.d)();
                  break;
                case "Dn":
                  CU = (0, eg.getOperatingSystem)();
                  break;
                case "UN":
                  CU = (0, eg.getTrafficSource)();
                  break;
                case "uN":
                  CU = null !== (dU = tU.d.get("gameEntrySource")) && void 0 !== dU ? dU : SN.f;
                  break;
                case "FN":
                  CU = null !== (AU = uU.frameLimiter) && void 0 !== AU ? AU : SN.f;
                  break;
                case "tN":
                  CU = (0, QN.k)();
                  break;
                case "aN":
                  CU = null !== (oU = (0, rN.b)()) && void 0 !== oU ? oU : SN.f;
                  break;
                case "gN":
                  CU = (0, QN.e)(LU.width, LU.height);
                  break;
                case "pN":
                  CU = (0, zN.j)(-(new Date).getTimezoneOffset());
                  break;
                case "xN":
                  CU = null !== (WU = UU.fallbackReason) && void 0 !== WU ? WU : SN.f;
                  break;
                case "bN":
                  CU = "ready";
                  break;
                case "qN":
                  CU = (0, eg.getSoftwareRenderer)();
                  break;
                case "NN":
                  CU = (0, XN.c)();
                  break;
                case "dN":
                  CU = (0, RN.e)().replayState;
                  break;
                case "oN":
                  CU = (0, RN.e)().replaySelection;
                  break;
                case "WN":
                  CU = null !== UU.shaderPackReach() ? "true" : "false";
                  break;
                case "KN":
                  CU = lN.shaderPackPage.presetLabel(null !== UU.shaderPackReach());
                  break;
                case "CN":
                  CU = null !== (KU = UU.shaderPackReach()) && void 0 !== KU && KU.sceneDepth ? "true" : "false";
                  break;
                case "vN": {
                  const uU = UU.shaderPackReach();
                  CU = null !== uU && void 0 !== uU && uU.sunShadow ? "all" : null !== uU && void 0 !== uU && uU.airShadow ? "air" : "none";
                  break
                }
                case "iN":
                  CU = fN.G;
                  break;
                case "cN":
                  CU = (0, kN.h)();
                  break;
                case "nN": {
                  const uU = UU.te();
                  CU = null === uU ? SN.f : String(uU);
                  break
                }
                case "LN":
                case "eN":
                  CU = SN.f;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${qU}`)
              }
              if (void 0 === CU) throw new Error(`Metric ${qU} has no value`);
              xU[qU] = CU
            }
            return xU
          }(this.shell, {
            cpuFrameMs: uU,
            refreshHz: FU,
            cpuBottleneck: aU,
            frameIntervalCv: gU,
            ...dU
          }, AU, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), KU);
        if (eU = this.shell.writeCmd, bU = WU.rd, qU = function(UU) {
            const uU = (0, BU.g)((0, AF.m)(UU)),
              FU = new Uint8Array(xU.de.BYTES + uU.length);
            return new DataView(FU.buffer).setUint16(0, AF.e.AnalyticsUpdate, !0), FU.set(uU, xU.de.BYTES), FU
          }(LU), (0, NF.e)(), !eU(xU.r.Send, bU, qU)) return this.unsentPage = KU, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var eU, bU, qU;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, cN.f), (0, kN.p)(LU, "wasm", oU)
      }
    }
    var Ad = FU(43195);

    function od(UU, uU, FU) {
      const tU = new Map;
      return (0, Ad.c)(((UU, FU, tU) => uU.iA(UU, FU, tU)), ((uU, FU, aU) => {
        const gU = `${uU},${FU},${aU}`;
        return tU.has(gU) || tU.set(gU, (0, Vu.b)(UU, uU, FU, aU)), tU.get(gU)
      }), FU)
    }
    var Wd = FU(43201),
      Kd = FU(44540);

    function xd(UU) {
      const uU = null !== UU && 0 !== (xU.x.playerFlags(UU.api.apiView, 0) & xU.Md.CursorAim);
      uU !== (0, Kd.n)() && (0, Kd.E)(uU, null !== UU)
    }

    function Ld(UU) {
      return (0, rt.e)(It.z, UU)
    }
    var ed = FU(44674);
    const bd = new gU.g((UU => FU(54259)(`./${UU}/${UU}Client`)));
    let qd = null,
      Cd = null;
    async function vd(UU) {
      qd ??= FU.e(36).then((() => FU(42519))).then((UU => {
        Cd = UU.createDefaultClientPlugins
      }), (UU => {
        throw qd = null, UU
      })), await Promise.all([bd.load(UU), qd])
    }

    function sd(UU) {
      UU.load(new mu(Ka, new ea))
    }
    let Gd = !1;
    const Pd = new WeakMap;

    function hd(UU) {
      try {
        UU()
      } catch (uU) {
        console.error("[bloxd-wasm-client] a session-end step failed", uU)
      }
    }

    function Ed(UU, uU) {
      ! function() {
        var UU, uU;
        da.Howler.volume();
        const FU = da.Howler;
        null === (UU = FU._autoResume) || void 0 === UU || UU.call(FU), null === (uU = FU._autoSuspend) || void 0 === uU || uU.call(FU)
      }();
      const FU = new vU(uU.core, uU.memory, uU.audio);
      let gU;
      try {
        gU = new ka(FU, uU.options)
      } catch (WU) {
        return UU.crash(Ma.w, WU), null
      }(0, NU.g)(Ba(FU, gU));
      const AU = new UN({
        running: UU,
        api: FU,
        core: uU.core,
        memory: uU.memory,
        staleOr: uU.staleOr,
        reportFault: uU.reportReplayFault,
        options: uU.options,
        sessionInfo: uU.sessionInfo,
        replayShaderPack: uU.replayShaderPack
      });
      (0, it.A)();
      const oU = new ta({
        api: FU,
        tables: gU,
        sessionInfo: uU.sessionInfo,
        gameFactory: UU => bd.loadedFactory(UU),
        defaultPlugins: (UU, uU, FU, tU) => {
          if (null === Cd) throw new Error("The default plugins started before they loaded");
          return Cd(UU, uU, FU, tU)
        },
        serverOptions: uU.options,
        onNetEvent: UU => {
          AU.netEvent(UU), uU.onNetEvent(UU)
        },
        playSound: (UU, FU, tU, aU, gU, pU, nU) => uU.audio.playGame(UU, FU, tU, aU, gU, pU, nU),
        preloadSounds: UU => {
          uU.audio.preload(Mu(UU))
        },
        onSessionEnd: () => {
          hd(aU.n), hd(Ga), hd((() => {
            tU.d.set({
              openInGameMenuName: null
            })
          })), hd((() => {
            uU.audio.endSession()
          }))
        },
        beforeWrite: uU.beforeWrite,
        beforeOp: uU.beforeOp,
        cameraScreen: sa,
        showCameraFacing: Pa,
        reportCameraFault: uU.reportCameraFault,
        onEventOverflow: uU.onEventOverflow,
        screenBandY: nU.n,
        replayEntities: AU.entityHooks,
        hasPackModel: uU.hasPackModel,
        connectionSuspended: uU.connectionSuspended
      });
      return oU.attach(UU), Pd.set(oU, AU), na(oU.items, uU.audio), uU.audio.preload(Mu(Su.f)),
        function(UU) {
          UU.setClientFreeCameraGrant("isDev", !1);
          const uU = uU => {
            UU.setClientFreeCameraGrant("hasDeveloperRank", uU.playerHasRank("developer"))
          };
          (0, pU.j)("userContextUpdated", uU)
        }(oU), Gd || (Gd = !0, (0, pU.j)("appManagerUpdated|openInGameMenuName", (UU => {
          !UU && (0, dU.s)().includes(dU.c) && (0, dU.w)(dU.c)
        }))), oU
    }

    function yd(UU) {
      try {
        UU.closeGame()
      } finally {
        var uU;
        null === (uU = Pd.get(UU)) || void 0 === uU || uU.stop(), Pd.delete(UU)
      }
    }
  },
  44545: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => sU,
      e: () => WU,
      h: () => CU,
      j: () => iU,
      n: () => vU,
      r: () => GU
    });
    var tU = FU(194),
      aU = FU(22),
      gU = FU(25),
      pU = FU(4742),
      nU = FU(1576),
      NU = FU(36652),
      dU = FU(326),
      AU = FU(101),
      oU = FU(192);

    function WU() {
      var UU;
      const uU = (0, pU.K)(),
        FU = function(UU, uU) {
          return {
            sampleCount: UU.antiAliasing ? 4 : 1,
            n: (0, pU.D)(UU.pixelScale, uU),
            pixelated: (0, pU.C)(UU.pixelSmoothing)
          }
        }(aU.d.get("clientEscMenuOptions"), uU);
      return FU.sampleCount > 1 && (0, NU.c)() && (FU.sampleCount = 1), FU.n = null !== (UU = (0, NU.v)()) && void 0 !== UU ? UU : FU.n, tU.g.includes((0, AU.getSoftwareRenderer)()) && (FU.sampleCount = 1, FU.n = Math.max(FU.n, (0, pU.D)(oU.u.pixelScale, uU))), FU
    }
    let KU = null,
      xU = null;
    const LU = new Set;
    let eU = null;

    function bU() {
      for (const UU of LU) UU()
    }

    function qU() {
      if (null === KU) {
        const UU = document.createElement("div");
        UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), xU = UU, KU = new pU.e(UU, bU)
      }
      return KU
    }

    function CU(UU) {
      const uU = (0, pU.r)(),
        [FU, tU] = qU().size(uU);
      return (0, pU.k)(FU, tU, uU, UU.n)
    }

    function vU(UU) {
      var uU, FU, tU, aU;
      const gU = (0, pU.r)(),
        [NU, dU] = qU().size(gU);
      if (NU <= 0 || dU <= 0) return null;
      const AU = (0, pU.k)(NU, dU, gU, WU().n);
      return (0, pU.h)(UU, AU), UU.style.left = `${null!==(uU=null===(FU=eU)||void 0===FU?void 0:FU.rect.left)&&void 0!==uU?uU:0}px`, UU.style.top = `${null!==(tU=null===(aU=eU)||void 0===aU?void 0:aU.rect.top)&&void 0!==tU?tU:0}px`, (0, nU.X)(UU.style, eU), AU
    }

    function iU(UU) {
      eU = UU, qU(), (0, nU.Q)(xU.style, UU, ""), bU()
    }

    function sU(UU, uU) {
      UU.style.imageRendering = (0, pU.O)(uU.pixelated)
    }

    function GU(UU, uU) {
      const FU = (0, gU.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          sU(UU, WU()), uU()
        })),
        tU = (0, NU.H)(uU),
        aU = (0, dU.r)(uU);
      return qU(), LU.add(uU), () => {
        FU(), tU(), aU(), LU.delete(uU)
      }
    }
  },
  44607: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      e: () => qU,
      i: () => NU,
      m: () => GU,
      q: () => sU,
      r: () => hU,
      s: () => EU
    });
    var tU = FU(2869);
    const aU = 8388608,
      gU = 1e3,
      pU = 3e4;
    class nU extends Error {
      constructor(UU, uU, FU) {
        super(`${"fetch"===UU?"fetching":"decoding"} ${uU} failed`, FU), this.stage = UU, this.source = uU, this.name = "ShellImageError"
      }
    }
    async function NU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.K,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return AU(await dU(UU, uU), "string" === typeof UU ? UU : null, FU)
    }
    async function dU(UU, uU) {
      if ("string" !== typeof UU) return UU;
      try {
        return await uU(UU)
      } catch (FU) {
        throw new nU("fetch", UU, {
          cause: FU
        })
      }
    }
    async function AU(UU, uU, FU) {
      try {
        const uU = new Blob([UU.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(uU, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: FU
        })
      } catch (tU) {
        throw new nU("decode", null !== uU && void 0 !== uU ? uU : `${UU.byteLength} bytes`, {
          cause: tU
        })
      }
    }
    let oU = null;
    const WU = new Map;
    let KU = 1;
    const xU = new Map,
      LU = new Map,
      eU = new Map;
    let bU = null;

    function qU(UU) {
      var uU;
      if (oU = UU, null !== UU) {
        null === (uU = UU.xpU) || void 0 === uU || uU.call(UU, iU);
        for (const [uU, FU] of WU) CU(UU, uU, FU);
        WU.clear()
      }
    }

    function CU(UU, uU, FU) {
      xU.has(uU) && void 0 !== UU.bpU ? UU.bpU(uU, FU) : UU.LpU(uU, FU)
    }

    function vU(UU, uU) {
      oU ? CU(oU, UU, uU) : WU.set(UU, uU)
    }

    function iU(UU) {
      const uU = xU.get(UU);
      void 0 === uU || uU.decoding || (uU.decoding = !0, AU(uU.bytes, uU.url, uU.orientation).then((FU => {
        uU.decoding = !1, xU.get(UU) === uU ? (uU.failures = 0, vU(UU, FU)) : FU.close()
      }), (FU => {
        uU.decoding = !1, uU.failures++, 1 === uU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, FU), setTimeout((() => {
          iU(UU)
        }), Math.min(gU * 2 ** (uU.failures - 1), pU))
      })))
    }

    function sU(UU) {
      const uU = KU++;
      return vU(uU, UU), uU
    }
    async function GU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU.K,
        aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (gU && "string" === typeof uU && function() {
          if (null === bU) {
            let uU = null;
            try {
              var UU;
              uU = null !== (UU = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== UU ? UU : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            bU = "on" === uU
          }
          return bU
        }()) {
        const tU = function(UU, uU, FU, tU) {
          const aU = `${FU} ${UU}`,
            gU = LU.get(aU);
          if (void 0 === gU) {
            const gU = {
              key: aU,
              holders: new Set([tU]),
              loaded: PU(UU, uU, FU, !0)
            };
            return LU.set(aU, gU), gU.loaded.then((UU => {
              eU.set(UU.id, gU)
            }), (() => {
              LU.get(aU) === gU && LU.delete(aU)
            })), gU.loaded
          }
          if (gU.holders.has(tU)) return null;
          return gU.holders.add(tU), gU.loaded.catch((() => PU(UU, uU, FU, !0)))
        }(uU, FU, aU, UU);
        if (null !== tU) return tU
      }
      return PU(uU, FU, aU, gU)
    }
    async function PU(UU, uU, FU, tU) {
      const gU = "string" === typeof UU ? UU : null,
        pU = await dU(UU, uU),
        nU = await AU(pU, gU, FU),
        {
          width: NU,
          height: oU
        } = nU,
        WU = KU++;
      return tU && NU * oU * 4 >= aU && xU.set(WU, {
        bytes: pU.slice(),
        url: gU,
        orientation: FU,
        decoding: !1,
        failures: 0
      }), vU(WU, nU), {
        id: WU,
        width: NU,
        height: oU
      }
    }

    function hU(UU, uU) {
      const FU = eU.get(uU);
      void 0 !== FU && (!FU.holders.delete(UU) || FU.holders.size > 0) || yU(uU)
    }

    function EU(UU) {
      const uU = eU.get(UU);
      void 0 !== uU && uU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : yU(UU)
    }

    function yU(UU) {
      var uU;
      const FU = eU.get(UU);
      void 0 !== FU && (eU.delete(UU), LU.get(FU.key) === FU && LU.delete(FU.key)), xU.delete(UU);
      const tU = WU.get(UU);
      if (tU) return tU.close(), void WU.delete(UU);
      null === (uU = oU) || void 0 === uU || uU.qpU(UU)
    }
  },
  11425: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU
    });
    var tU = FU(11361);
    const aU = "Air",
      gU = Object.freeze(new tU.g(aU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);