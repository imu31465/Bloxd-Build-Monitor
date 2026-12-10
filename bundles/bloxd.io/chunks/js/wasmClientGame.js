export const id = 78;
export const ids = [78];
export const modules = {
  55342: (NN, nN, eN) => {
    var tN = {
      "./bedwars/bedwarsClient": [43622, 196, 192, 10],
      "./bridgeBattle/bridgeBattleClient": [43710, 11],
      "./buildAFactory2/buildAFactory2Client": [42706, 98, 95, 99, 96, 314, 12],
      "./carDash/carDashClient": [43714, 99, 13],
      "./classic/classicClient": [43719, 14],
      "./classic/smp2/smp2Client": [43723, 15],
      "./clutch/clutchClient": [43737, 16],
      "./containmentBreach/containmentBreachClient": [43741, 252, 17],
      "./cooking/cookingClient": [43862, 18],
      "./defusal/defusalClient": [43868, 19],
      "./frontline/frontlineClient": [43871, 98, 95, 99, 96, 20],
      "./goalRush/goalRushClient": [43892, 21],
      "./greenville/greenvilleClient": [43901, 186, 253, 22],
      "./hideseek/hideseekClient": [43944, 23],
      "./luckyBedwars/luckyBedwarsClient": [43951, 24],
      "./murderMystery/murderMysteryClient": [43959, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [43967, 26],
      "./oneBlock/oneBlockClient": [43969, 27],
      "./plots/plotsClient": [43983, 28],
      "./pvpCiv/pvpCivClient": [44073, 29],
      "./secretSanta/secretSantaClient": [44079, 318, 30],
      "./shooting/shootingClient": [44084, 31],
      "./skyIslands/skyIslandsClient": [44093, 32],
      "./skyblock/skyblockClient": [42758, 98, 292, 186, 284, 33],
      "./snowballForts/snowballFortsClient": [44100, 321, 34],
      "./tsunami/tsunamiClient": [44108, 35]
    };

    function ON(NN) {
      if (!eN.o(tN, NN)) return Promise.resolve().then((() => {
        var nN = new Error("Cannot find module '" + NN + "'");
        throw nN.code = "MODULE_NOT_FOUND", nN
      }));
      var nN = tN[NN],
        ON = nN[0];
      return Promise.all(nN.slice(1).map(eN.e)).then((() => eN(ON)))
    }
    ON.keys = () => Object.keys(tN), ON.id = 55342, NN.exports = ON
  },
  40288: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      f: () => KN,
      h: () => FN,
      i: () => HN,
      k: () => XN
    });
    var tN = eN(748),
      ON = eN(2169),
      VN = eN(7217);
    class uN {
      constructor(NN, nN) {
        this.width = NN, this.capacity = nN, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(NN * nN)
      }
      push(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const eN = this.data,
          tN = this.next * this.width;
        for (let ON = 0; ON < this.width; ON++) eN[tN + ON] = NN[nN + ON];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const eN = [],
          tN = (this.next - this.size + this.capacity) % this.capacity;
        for (let ON = 0; ON < this.size; ON++) {
          const VN = (tN + ON) % this.capacity * this.width;
          this.data[VN + NN] >= nN && eN.push(Array.from(this.data.subarray(VN, VN + this.width)))
        }
        return eN
      }
      lines() {
        return this.rows().map((NN => NN.join(",")))
      }
    }
    const KN = 16,
      HN = {
        idle: 0,
        jr: 1,
        qm: 2,
        eW: 3,
        yT: 4
      },
      FN = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      fN = {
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
      rN = 12e3,
      dN = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      LN = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      BN = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      jN = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      TN = ["nowMs", "change", "count"];

    function hN(NN) {
      return "js" === NN ? fN.jsClient : fN.wasmClient
    }
    class RN {
      constructor() {
        this.steps = new uN(KN, rN), this.events = new uN(LN.length, rN), this.frames = new uN(BN.length, rN), this.cameraSets = new uN(VN.e, 256), this.changes = new uN(TN.length, 256)
      }
    }
    const XN = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(LN.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(NN, nN) {
        this.startedClient = NN, this.startedAtMs = performance.now(), null !== this.rings ? this.change(hN(NN)) : nN && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(fN.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new RN, null !== this.startedClient && this.changeAt(this.startedAtMs, hN(this.startedClient), 1))
      }
      step(NN, nN) {
        var eN;
        NN[nN + 6] !== HN.yT && (null === (eN = this.rings) || void 0 === eN || eN.steps.push(NN, nN))
      }
      cameraSet(NN, nN) {
        var eN;
        null === (eN = this.rings) || void 0 === eN || eN.cameraSets.push(NN, nN)
      }
      mouseMove(NN, nN) {
        const eN = this.rings;
        if (null === eN) return;
        const tN = this.sample;
        tN[0] = NN.timeStamp, tN[1] = performance.now(), tN[2] = NN.movementX, tN[3] = NN.movementY, tN[4] = nN ? 1 : 0, eN.events.push(tN)
      }
      frame(NN, nN, eN, tN) {
        const ON = this.rings;
        if (null === ON || tN === FN.none) return;
        const VN = this.sample;
        VN[0] = performance.now(), VN[1] = NN, VN[2] = nN, VN[3] = eN, VN[4] = tN, ON.frames.push(VN)
      }
      change(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), NN, nN)
      }
      changeAt(NN, nN, eN) {
        const tN = this.rings;
        if (null === tN) return;
        const ON = this.sample;
        ON[0] = NN, ON[1] = nN, ON[2] = eN, tN.changes.push(ON)
      }
      dumpText() {
        var NN, nN;
        const eN = this.rings;
        return [`look records (${this.startedClient}): ${dN.join(",")}`, ...null !== (NN = null === eN || void 0 === eN ? void 0 : eN.steps.lines()) && void 0 !== NN ? NN : [], `mousemove events: ${LN.join(",")}`, ...null !== (nN = null === eN || void 0 === eN ? void 0 : eN.events.lines()) && void 0 !== nN ? nN : []].join("\n")
      }
      toJson(NN, nN) {
        var eN;
        const ON = NN - 6e4,
          VN = this.rings,
          uN = function(NN, nN) {
            var eN;
            let tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const VN = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.rows(tN, ON)) && void 0 !== eN ? eN : [];
            return {
              columns: nN,
              fromMs: 0 === VN.length ? null : VN[0][tN],
              rows: VN
            }
          };
        return {
          version: tN.b,
          client: null !== (eN = this.startedClient) && void 0 !== eN ? eN : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: NN,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Bh: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...nN,
          outcomes: HN,
          frameKinds: FN,
          changes: fN,
          lookSteps: uN(null === VN || void 0 === VN ? void 0 : VN.steps, dN),
          mouseMoves: uN(null === VN || void 0 === VN ? void 0 : VN.events, LN, 1),
          frames: uN(null === VN || void 0 === VN ? void 0 : VN.frames, BN),
          cameraSets: uN(null === VN || void 0 === VN ? void 0 : VN.cameraSets, jN),
          pageChanges: uN(null === VN || void 0 === VN ? void 0 : VN.changes, TN)
        }
      }
      save(NN) {
        const nN = JSON.stringify(this.toJson(performance.now(), NN));
        (0, ON.d)(new Blob([nN], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  11846: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(21),
      ON = eN(1224),
      VN = eN(125);

    function uN() {
      const NN = tN.d.get("clientEscMenuOptions");
      return tN.d.get("isTouchScreen") || (0, VN.isMobile)() ? (0, ON.J)(NN) : NN.mouseSensitivity
    }
  },
  11700: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      e: () => uN,
      h: () => KN,
      i: () => HN
    });
    var tN = eN(27);
    const ON = "touchSprintChanged";
    let VN = !0;

    function uN() {
      return VN
    }

    function KN(NN) {
      NN !== VN && (VN = NN, tN.k.dr(ON, NN))
    }

    function HN(NN, nN) {
      return null !== NN && null !== nN && NN > nN
    }
  },
  55336: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      e: () => ON
    });
    const tN = ["recording", "freecam", "keyframe"];

    function ON() {
      const NN = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(NN[1]) << 32n | BigInt(NN[0])
    }
  },
  37337: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      d: () => HN
    });
    var tN = eN(21);
    const ON = 24,
      VN = "farNametags",
      uN = 1e5;

    function KN() {
      var NN;
      return null === (NN = tN.d.get("showDistantNametags")) || void 0 === NN || NN
    }

    function HN() {
      var NN;
      return null !== (NN = function() {
        const NN = new URLSearchParams(window.location.search).get(VN),
          nN = null === NN || "" === NN ? NaN : Number(NN);
        return Number.isFinite(nN) && nN >= 0 ? Math.min(nN, uN) : null
      }()) && void 0 !== NN ? NN : KN() ? 0 : ON
    }
  },
  46594: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      blockIdOf: () => TF.c,
      clearWasmCameraScreen: () => cO,
      creativeItemIds: () => wt.creativeItemIds,
      decodeMapSettings: () => XF,
      drainTextRerasters: () => VH.e,
      enchantmentPerksOf: () => wt.enchantmentPerksOf,
      endGameHost: () => oF,
      followCursorAim: () => RF,
      followMenuPrefs: () => cV,
      loadAudio: () => ZF,
      loadClientGame: () => wF,
      loadTextIcons: () => VH.i,
      rasterText: () => OH.c,
      readBoardToEdit: () => jF,
      readDrawCensus: () => YF.f,
      setTextHost: () => VH.p,
      setTextLocalPlayer: () => VH.q,
      showInCreativeInvenOf: () => wt.showInCreativeInvenOf,
      startGameHost: () => cF,
      startShellAnalytics: () => dF,
      startSkyFeed: () => GH,
      textChanged: () => VH.t,
      warmText: () => OH.j,
      wasmCameraScreen: () => sO
    });
    eN(40571);
    var tN = eN(21),
      ON = eN(40952),
      VN = eN(43524),
      uN = eN(27),
      KN = eN(5870),
      HN = eN(40944),
      FN = eN(1531),
      fN = eN(738),
      rN = eN(42422),
      dN = eN(7215),
      LN = eN(40038),
      BN = eN(45324);
    const jN = BN.Nb / 4,
      TN = BN.q.PlaySound,
      hN = BN.q.SoundReset,
      RN = dN.U.ReplayFailed,
      XN = dN.U.RecorderEvent;
    class YN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = NN, this.memory = nN, this.audio = eN, this.serverIds = new Int32Array(256).fill(BN.dd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(BN.v.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new BN.bb(NN, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.uHN(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(NN, nN) {
        const eN = this.eventView();
        return new Uint8Array(eN.buffer, eN.byteOffset + NN, nN)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return BN.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return BN.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const NN = this.apiView,
          nN = BN.v.entRenderPtr(NN, 0),
          eN = BN.v.entVisPtr(NN, 0),
          tN = BN.v.entCapacity(NN, 0);
        if (nN !== this.renderPtr || eN !== this.visPtr || tN !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = nN, this.visPtr = eN, this.capacity = tN, this.renderBuffer = this.buffer;
          const NN = this.memoryView(Float32Array, nN, tN * jN, "the render array"),
            ON = this.memoryView(Uint8Array, eN, tN, "the visibility array");
          this.renderCapacity = NN && ON ? tN : 0, this.render = NN && ON ? NN : new Float32Array(0), this.vis = NN && ON ? ON : new Uint8Array(0)
        }
      }
      memoryView(NN, nN, eN, tN) {
        try {
          return (0, LN.j)(NN, this.memory().buffer, nN, eN, tN)
        } catch (ON) {
          return this.keepCorruption(ON), null
        }
      }
      memoryData(NN, nN, eN, tN) {
        try {
          return (0, LN.e)(this.memory().buffer, NN, nN, eN, tN)
        } catch (ON) {
          return this.keepCorruption(ON), null
        }
      }
      scratchData(NN, nN) {
        const eN = this.scratch(),
          tN = this.scratchView;
        return (null === tN || void 0 === tN ? void 0 : tN.buffer) === this.memory().buffer && tN.byteOffset === eN && tN.byteLength >= NN ? tN : (this.scratchView = this.memoryData(eN, NN, 8, nN), this.scratchView)
      }
      reportCorruption(NN) {
        this.keepCorruption(new LN.b(NN))
      }
      keepCorruption(NN) {
        if (!(NN instanceof LN.b)) throw NN;
        this.corruption ??= NN
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(NN, nN, eN) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: tN,
          len: ON
        } = NN;
        this.eventsPtr = tN, this.eventsLen = ON, this.eventsBuffer = null;
        const VN = this.eventView();
        for (let FN = 0; FN < ON;) {
          const NN = VN.getUint32(FN, !0),
            eN = 65535 & NN,
            tN = NN >>> 16,
            ON = FN + dN.S;
          if (eN === BN.q.EntitySpawned) {
            var uN;
            if (tN !== BN.Rb.BYTES) throw ZN(eN, FN, tN);
            const NN = BN.Rb.serverId(VN, ON);
            this.spawned(NN, BN.Rb.index(VN, ON), BN.Rb.kind(VN, ON)), null === (uN = nN.entityAdded) || void 0 === uN || uN.call(nN, NN)
          } else if ((eN === BN.q.ChunkSlot || eN === BN.q.EntityInfoChanged) && !(0, BN.ze)(eN, VN, ON, tN, nN)) throw ZN(eN, FN, tN);
          FN = ON + (0, dN.He)(tN)
        }
        try {
          var KN;
          null === (KN = nN.afterPrescan) || void 0 === KN || KN.call(nN), this.throwCorruption(), !eN() && this.dispatch(NN, nN, eN) && (this.throwCorruption(), this.applyListener(), nN.afterWalk(NN.kind)), this.throwCorruption()
        } catch (HN) {
          throw HN instanceof LN.b && (this.corruption ??= HN), HN
        } finally {
          eN() || null !== this.corruption || this.applyDespawns(ON, nN)
        }
      }
      applyDespawns(NN, nN) {
        const eN = this.eventView();
        for (let ON = 0; ON < NN;) {
          const NN = eN.getUint32(ON, !0),
            VN = ON + dN.S;
          if ((65535 & NN) === BN.q.EntityDespawned && NN >>> 16 === BN.Rb.BYTES) {
            const NN = BN.Rb.serverId(eN, VN);
            var tN;
            if (this.despawned(NN, BN.Rb.index(eN, VN))) null === (tN = nN.entityRemoved) || void 0 === tN || tN.call(nN, NN)
          }
          ON = VN + (0, dN.He)(NN >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(NN, nN, eN) {
        const {
          len: tN,
          net: ON,
          netOffsets: VN
        } = NN;
        let uN = this.eventView(),
          KN = 0;
        for (let iN = 0; iN < tN;) {
          const NN = uN.getUint32(iN, !0),
            tN = 65535 & NN,
            bN = NN >>> 16,
            GN = iN + dN.S;
          let sN = !1;
          if (KN < ON.length && VN[KN] === iN) nN.netEvent(ON[KN]), KN++, sN = !0;
          else if (tN === dN.U.LocalPlayerBound) {
            var HN;
            if (bN !== dN.Bb) throw ZN(tN, iN, bN);
            null === (HN = nN.localPlayerBound) || void 0 === HN || HN.call(nN, uN.getInt32(GN, !0)), sN = !0
          } else if (tN === dN.U.LocalHurt) {
            var FN;
            if (bN !== dN.xb) throw ZN(tN, iN, bN);
            null === (FN = nN.localHurt) || void 0 === FN || FN.call(nN, uN.getInt32(GN, !0), uN.getFloat32(GN + 4, !0), uN.getUint32(GN + 8, !0)), sN = !0
          } else if (tN === dN.U.AttackHit) {
            var fN;
            if (bN !== dN.b) throw ZN(tN, iN, bN);
            const NN = uN.getFloat32(GN, !0),
              eN = uN.getFloat32(GN + 4, !0),
              ON = uN.getFloat32(GN + 8, !0),
              VN = uN.getUint32(GN + 12, !0);
            null === (fN = nN.attackHit) || void 0 === fN || fN.call(nN, NN, eN, ON, 0 !== (VN & dN.l.Crit), 0 !== (VN & dN.l.HitSelf))
          } else if (tN === dN.U.PhysicsType) {
            var rN;
            if (bN !== dN.fc) throw ZN(tN, iN, bN);
            null === (rN = nN.physicsType) || void 0 === rN || rN.call(nN, uN.getUint32(GN, !0), uN.getInt32(GN + 4, !0)), sN = !0
          } else if (tN === dN.U.VehicleEffect) {
            var LN;
            const NN = wN(uN, GN, bN);
            if (null === NN) throw ZN(tN, iN, bN);
            null === (LN = nN.vehicleEffect) || void 0 === LN || LN.call(nN, NN.op, NN.name, NN.icon, NN.level, NN.durationMs), sN = !0
          } else if (tN === dN.U.ZoomChanged) {
            var jN;
            if (bN !== dN.ke) throw ZN(tN, iN, bN);
            null === (jN = nN.zoomChanged) || void 0 === jN || jN.call(nN, uN.getFloat32(GN, !0), uN.getUint8(GN + 4)), sN = !0
          } else if (tN === dN.U.ZoomDisabled) {
            var YN;
            if (0 !== bN) throw ZN(tN, iN, bN);
            null === (YN = nN.zoomDisabled) || void 0 === YN || YN.call(nN), sN = !0
          } else if (tN === dN.U.BhopDisabled) {
            var gN;
            if (0 !== bN) throw ZN(tN, iN, bN);
            null === (gN = nN.bhopDisabled) || void 0 === gN || gN.call(nN), sN = !0
          } else if (tN === dN.U.GameCamera) {
            var JN;
            null === (JN = nN.gameCamera) || void 0 === JN || JN.call(nN, new Uint8Array(uN.buffer, uN.byteOffset + GN, bN).slice()), sN = !0
          } else if (tN === BN.q.ChunkSlot || tN === BN.q.EntityInfoChanged);
          else if (tN >= TN && tN <= hN) {
            if (this.audio && !this.audio.onAudioEvent(tN, uN, GN, bN)) throw ZN(tN, iN, bN)
          } else if (tN >= RN && tN <= XN) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(tN, uN, GN, bN)) throw ZN(tN, iN, bN);
              sN = !0
            }
          } else if (tN >= BN.wd && tN <= BN.zd && tN !== dN.U.EnvLighting) {
            if (!(0, BN.ze)(tN, uN, GN, bN, nN)) throw ZN(tN, iN, bN);
            sN = !0
          }
          if (sN) {
            if (eN()) return !1;
            uN = this.eventView()
          }
          iN = GN + (0, dN.He)(bN)
        }
        return !eN()
      }
      applyListener() {
        var NN;
        if (!this.audio) return;
        const nN = BN.v.audioViewPtr(this.apiView, 0),
          eN = this.memory().buffer;
        let tN = this.audioView;
        (null === (NN = tN) || void 0 === NN ? void 0 : NN.buffer) === eN && tN.byteOffset === nN || (tN = (0, LN.e)(eN, nN, BN.y.BYTES, 8, "the audio view"), this.audioView = tN), tN && this.audio.applyListener(tN)
      }
      indexOf(NN) {
        return this.indexById.get("number" === typeof NN ? NN : +NN)
      }
      isLocal(NN) {
        return NN !== BN.dd && NN === BN.v.localId(this.apiView, 0)
      }
      EY(NN) {
        const nN = [0, 0, 0];
        return this.readPosition("number" === typeof NN ? NN : +NN, nN) ? nN : null
      }
      readPosition(NN, nN) {
        const eN = this.apiView;
        if (void 0 !== this.indexById.get(NN) && this.isLocal(NN)) {
          for (let NN = 0; NN < 3; NN++) nN[NN] = BN.v.localPos(eN, 0, NN);
          return !0
        }
        return this.readDrawnPosition(NN, nN)
      }
      readDrawnPosition(NN, nN) {
        const eN = this.apiView,
          tN = this.indexById.get(NN);
        if (void 0 === tN || tN >= this.renderCapacity) return nN[0] = nN[1] = nN[2] = NaN, !1;
        const ON = tN * jN;
        for (let VN = 0; VN < 3; VN++) nN[VN] = this.render[ON + VN] + BN.v.origin(eN, 0, VN);
        return !0
      }
      checkValid(NN) {
        return void 0 !== this.indexOf(NN)
      }
      isAlive(NN) {
        const nN = this.indexOf(NN);
        if (void 0 === nN) return null;
        if (this.ensureViews(), nN >= this.renderCapacity) return null;
        const eN = this.vis[nN];
        return 0 === eN ? null : 0 !== (eN & BN.we.Alive)
      }
      getEntityType(NN) {
        const nN = this.indexOf(NN);
        return void 0 === nN ? this.isLocal("number" === typeof NN ? NN : +NN) ? "Player" : null : JN(this.kinds[nN])
      }
      spawned(NN, nN, eN) {
        if (nN >= 1048576) throw new LN.b(`entity ${NN} spawned at index ${nN}`);
        this.ensureIndex(nN), this.serverIds[nN] === NN && null !== this.idStr[nN] || (this.idStr[nN] = String(NN)), this.serverIds[nN] = NN, this.kinds[nN] = eN, this.indexById.set(NN, nN)
      }
      despawned(NN, nN) {
        let eN = !1;
        return this.indexById.get(NN) === nN && (this.indexById.delete(NN), eN = !0), nN < this.serverIds.length && this.serverIds[nN] === NN && (this.serverIds[nN] = BN.dd, this.kinds[nN] = 0, this.idStr[nN] = null), eN
      }
      ensureIndex(NN) {
        const nN = this.serverIds.length;
        if (NN < nN) return;
        let eN = 2 * nN;
        for (; eN <= NN;) eN *= 2;
        const tN = new Int32Array(eN).fill(BN.dd);
        tN.set(this.serverIds), this.serverIds = tN;
        const ON = new Uint16Array(eN);
        ON.set(this.kinds), this.kinds = ON;
        for (let VN = nN; VN < eN; VN++) this.idStr.push(null)
      }
      eventView() {
        const NN = this.memory().buffer;
        return NN !== this.eventsBuffer && (this.eventsBuffer = NN, this.events = new DataView(NN, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const NN = this.memory().buffer;
        this.buffer = NN, this.viewPtr < 0 && (this.viewPtr = this.core.HKN()), this.view = new DataView(NN, this.viewPtr, BN.v.BYTES), this.rereadDirectory()
      }
    }

    function gN(NN) {
      return NN >>> BN.c === BN.r.Item
    }

    function JN(NN) {
      var nN, eN;
      const tN = NN & BN.g;
      switch (NN >>> BN.c) {
        case BN.r.Lifeform:
          return null !== (nN = fN.l[tN]) && void 0 !== nN ? nN : null;
        case BN.r.Throwable:
          return null !== (eN = rN.k[tN]) && void 0 !== eN ? eN : null;
        case BN.r.Mesh:
          return "Mesh";
        case BN.r.Audio:
          return "AudioEntity";
        case BN.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const iN = new TextDecoder;

    function wN(NN, nN, eN) {
      if (eN < dN.Nd.HEAD_BYTES) return null;
      const tN = NN.getUint32(nN, !0),
        ON = NN.getUint32(nN + 20, !0),
        VN = NN.getUint32(nN + 24, !0),
        uN = dN.Nd.HEAD_BYTES + (0, dN.He)(ON);
      if (tN !== dN.Nd.UPDATE && tN !== dN.Nd.REMOVE || ON > eN || uN + VN > eN) return null;
      const KN = (eN, tN) => iN.decode(new Uint8Array(NN.buffer, NN.byteOffset + nN + eN, tN)),
        HN = NN.getFloat64(nN + 12, !0);
      return {
        op: tN,
        level: NN.getFloat64(nN + 4, !0),
        durationMs: Number.isNaN(HN) ? null : HN,
        name: KN(dN.Nd.HEAD_BYTES, ON),
        icon: KN(uN, VN)
      }
    }

    function ZN(NN, nN, eN) {
      return new LN.b(`event ${NN} at ${nN} of ${eN} bytes`)
    }
    var bN = eN(8931),
      GN = eN(448),
      sN = eN(423),
      cN = eN(43521),
      oN = eN(40988),
      yN = eN(2450),
      CN = eN(45590),
      MN = eN(2378),
      DN = eN(40853),
      pN = eN(43577),
      vN = eN(43554),
      IN = eN(41157),
      SN = eN(43539),
      kN = eN(45371),
      UN = eN(3976),
      QN = eN(43569);

    function lN(NN) {
      if (!(0, QN.f)(NN)) return null;
      const nN = Number(NN);
      return (0 | nN) === nN ? nN : null
    }
    class xN {
      constructor(NN) {
        this.api = NN, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, SN.i)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.xe = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = BN.dd, this.localName = String(BN.dd)
      }
      readView() {
        this.defaultPoseRead = !1, this.xe = null;
        const NN = this.api.queries.directorView() >= BN.Ab.BYTES ? this.api.scratchData(BN.Ab.BYTES, "the director's view") : null;
        null !== NN && (this.defaultFov = (0, MN.B)(BN.Ab.fov(NN, 0)), this.baseFov = (0, MN.B)(BN.Ab.baseFov(NN, 0)), this.aspect = BN.Ab.aspect(NN, 0), this.bodyHeading = BN.Ab.bodyHeading(NN, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(NN) {
        this.viewHeading = NN
      }
      get localPlayerId() {
        const NN = BN.v.localId(this.api.apiView, 0);
        return NN !== this.localId && (this.localId = NN, this.localName = String(NN)), this.localName
      }
      getEntityPosition(NN) {
        return this.readEntity(NN) ? this.entityFeet : null
      }
      getEntityAimPoint(NN) {
        return this.readEntity(NN) ? this.entityAim : null
      }
      getEntityHeading(NN) {
        const nN = lN(NN);
        if (null === nN) return null;
        const eN = BN.v.localId(this.api.apiView, 0);
        return nN === eN && eN !== BN.dd ? this.viewHeading : this.readEntity(NN) ? this.entityHeading : null
      }
      getEntityPitch(NN) {
        return this.readEntity(NN) ? this.entityPitch : null
      }
      getEntityLookHeading(NN) {
        return this.readEntity(NN) ? this.entityLookHeading : null
      }
      raycastTerrain(NN, nN, eN) {
        const tN = this.api.queries.cameraSweep(NN[0], NN[1], NN[2], nN[0], nN[1], nN[2], eN);
        return tN < eN - 1e-6 ? tN : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const NN = this.defaultPose;
        NN.fov = this.defaultFov;
        const nN = this.api.queries.directorDefaultPose() >= BN.ub.BYTES ? this.api.scratchData(BN.ub.BYTES, "the director's default pose") : null;
        if (null === nN) return NN;
        for (let eN = 0; eN < 3; eN++) NN.position[eN] = BN.ub.eye(nN, 0, eN);
        return NN.heading = BN.ub.heading(nN, 0), NN.pitch = BN.ub.pitch(nN, 0), NN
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
      readEntity(NN) {
        const nN = lN(NN);
        if (null === nN) return !1;
        if (nN === this.xe) return this.entityLive;
        this.xe = nN;
        const eN = this.api.queries.directorEntity(nN) >= BN.vb.BYTES ? this.api.scratchData(BN.vb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== eN, null === eN) return !1;
        for (let VN = 0; VN < 3; VN++) this.entityFeet[VN] = BN.vb.feet(eN, 0, VN), this.entityAim[VN] = this.entityFeet[VN];
        this.entityAim[1] += BN.vb.eyeHeight(eN, 0), this.entityHeading = BN.vb.heading(eN, 0);
        const tN = BN.vb.pitch(eN, 0);
        this.entityPitch = Number.isNaN(tN) ? null : tN;
        const ON = BN.vb.lookHeading(eN, 0);
        return this.entityLookHeading = Number.isNaN(ON) ? null : ON, !0
      }
    }
    const aN = {
        mode: "default"
      },
      PN = {
        show: () => {},
        clear: () => {}
      };

    function EN() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class mN {
      constructor(NN) {
        this.options = NN, this.ar = void 0, this.director = void 0, this.latest = aN, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          vx: 0,
          Ix: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = BN.qb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.YT = new Int32Array(3 * BN.be), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * BN.be), this.ar = new xN(NN.api), this.director = new vN.e(this.ar)
      }
      settingsChanged(NN) {
        let nN = aN;
        if (NN.length > 0) try {
          nN = (0, kN.c)(NN)
        } catch {}
        this.latest = nN, this.pending = nN
      }
      call(NN, nN, eN, tN, ON, VN) {
        var uN, KN;
        this.holding = !1;
        const HN = this.answeredPose && 0 === (tN & BN.xb.Held);
        let FN;
        try {
          FN = this.answer(NN, nN, eN, tN, ON, VN), this.threw = !1
        } catch (fN) {
          this.options.reportError(fN);
          FN = !this.threw && this.answeredPose && !HN ? this.sendLastPose() : BN.qb.None, this.threw = !0
        }
        return this.answeredPose = FN !== BN.qb.None, this.holding = this.answeredPose && !HN, null === (uN = (KN = this.options).showFacing) || void 0 === uN || uN.call(KN, this.holding ? this.facing : null), FN
      }
      holdsView() {
        return this.holding
      }
      answer(NN, nN, eN, tN, ON, VN) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          ar: uN
        } = this;
        uN.readView();
        if (0 !== (tN & BN.xb.Held) || uN.setViewHeading((0, DN.D)(uN.bodyHeading)), void 0 !== this.pending) {
          const NN = this.pending;
          this.pending = void 0, this.director.setSettings(NN), this.syncShownSettings()
        }
        this.readLook((0, UN.f)(nN), (0, UN.f)(eN), tN, (0, UN.f)(ON), (0, UN.f)(VN));
        const KN = this.director.update(NN / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !KN) return BN.qb.None;
        const HN = this.lastPose;
        return (0, SN.h)(KN.position, HN.position), HN.heading = (0, DN.D)(KN.heading), HN.pitch = (0, DN.m)(KN.pitch), HN.fovRadians = (0, MN.i)(KN.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return BN.qb.Pose;
        switch (this.facing) {
          case "camera":
            return BN.qb.FaceCamera;
          case "cursor":
            return BN.qb.FaceCursor;
          default:
            return BN.qb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: NN,
          heading: nN,
          pitch: eN,
          fovRadians: tN
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(NN[0], NN[1], NN[2], nN, eN, tN) ? BN.qb.None : this.lastAnswer
      }
      afterFrame(NN) {
        NN ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = aN, this.idle()
      }
      restart() {
        const NN = this.holding;
        this.idle(), this.holding = NN
      }
      idle() {
        var NN, nN;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new vN.e(this.ar), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (NN = (nN = this.options).showFacing) || void 0 === NN || NN.call(nN, null), this.setCentres(0)
      }
      syncShownSettings() {
        const NN = this.director.getSettings();
        if (NN === this.shownSettings) return;
        this.shownSettings = NN;
        const nN = (0, pN.g)(NN);
        this.facing = nN.facing, this.mouseTurns = nN.mouseTurns
      }
      readLook(NN, nN, eN, tN, ON) {
        const VN = this.look;
        (0, IN.j)(VN);
        const uN = 0 !== (eN & BN.xb.LookPointed);
        if (null === this.mouseTurns && !uN) return VN.vx = 0, VN.Ix = 0, void(VN.pointedAt = void 0);
        let KN;
        uN && (this.pointedAt.heading = tN, this.pointedAt.pitch = ON, KN = this.pointedAt);
        const {
          ar: HN
        } = this;
        HN.setViewHeading((0, pN.c)(HN.getViewHeading(), NN, nN, KN, "look" === this.mouseTurns, VN))
      }
      writeCentres(NN) {
        const nN = this.next,
          eN = Math.min(NN.length, BN.be);
        for (let tN = 0; tN < eN; tN++)
          for (let eN = 0; eN < 3; eN++) nN[3 * tN + eN] = Math.floor(NN[tN][eN] / BN.D);
        this.setCentres(eN)
      }
      setCentres(NN) {
        const {
          YT: nN,
          next: eN
        } = this;
        let tN = NN === this.centresLen;
        for (let ON = 0; tN && ON < 3 * NN; ON++) tN = nN[ON] === eN[ON];
        tN || (nN.fill(0), nN.set(eN.subarray(0, 3 * NN)), this.centresLen = NN, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const NN = this.options.cmd();
        null !== NN && (0, BN.Mf)(NN, 0, this.YT, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var NN, nN, eN;
        return null !== (NN = null === (nN = (eN = this.options).screen) || void 0 === nN ? void 0 : nN.call(eN)) && void 0 !== NN ? NN : PN
      }
      hidden() {
        var NN;
        return (null !== (NN = this.options.isPageHidden) && void 0 !== NN ? NN : EN)()
      }
      now() {
        var NN, nN, eN;
        return null !== (NN = null === (nN = (eN = this.options).now) || void 0 === nN ? void 0 : nN.call(eN)) && void 0 !== NN ? NN : performance.now()
      }
    }
    var WN = eN(43467),
      zN = eN(40050);
    const qN = BN.D * BN.D * BN.D,
      AN = Math.log2(BN.D),
      Nn = BN.D - 1,
      nn = 65535,
      en = BN.T.BYTES / 4,
      tn = new Uint16Array(qN);

    function On(NN, nN, eN) {
      return NN * BN.D * BN.D + nN * BN.D + eN
    }
    class Vn {
      constructor(NN) {
        this.chunk = NN
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(NN, nN, eN) {
        return On(NN, nN, eN)
      }
    }
    class un {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Kn {
      constructor(NN, nN, eN, tN) {
        this.table = NN, this.slot = nN, this.generation = eN, this.epoch = tN, this.dL = new Vn(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = tn, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Bj() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get HB() {
        const NN = this.gameVoxels(),
          nN = this.layers ??= new Uint16Array(BN.D);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let eN = 0; 0 !== this.staleLayers; eN++) {
          const tN = 1 << eN;
          0 !== (this.staleLayers & tN) && (this.staleLayers &= ~tN, nN[eN] = Hn(NN, eN))
        }
        return nN
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const NN = this.voxelData(),
          nN = this.writes;
        if (null === nN || 0 === nN.ids.size) return NN;
        if (nN.from !== NN) {
          const eN = nN.patched ??= new Uint16Array(qN);
          eN.set(NN);
          for (const [NN, tN] of nN.ids) eN[NN] = tN;
          nN.from = NN
        }
        return nN.patched
      }
      written(NN) {
        var nN;
        return null === (nN = this.writes) || void 0 === nN ? void 0 : nN.ids.get(NN)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(NN, nN, eN) {
        const tN = this.writes ??= new un;
        tN.ids.set(NN, nN), eN && tN.cleared.add(NN), null !== tN.from && (tN.patched[NN] = nN);
        const ON = 1 << (NN >> AN & Nn);
        tN.layers |= ON, this.staleLayers |= ON, this.writeCount++
      }
      clearWrites() {
        const NN = this.writes;
        null !== NN && (this.staleLayers |= NN.layers, NN.ids.clear(), NN.cleared.clear(), NN.layers = 0, NN.from = null)
      }
      dataCleared(NN) {
        var nN;
        return !0 === (null === (nN = this.writes) || void 0 === nN ? void 0 : nN.cleared.has(NN))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const NN = this.table.slotWords(),
          nN = this.slot * en;
        if (this.epoch !== this.table.epoch || nN + en > NN.length || 0 === NN[nN + 3] || NN[nN + 2] !== this.generation) return this.data = tn, this.dataPtr = 0, tn;
        this.version = NN[nN + 1];
        const eN = NN[nN + 0],
          tN = NN.buffer;
        return eN === this.dataPtr && tN === this.dataBuffer || (this.dataPtr = eN, this.dataBuffer = tN, this.data = this.table.voxelsAt(tN, eN)), this.data
      }
    }

    function Hn(NN, nN) {
      const eN = NN[nN * BN.D];
      for (let tN = 0; tN < BN.D; tN++) {
        const ON = On(tN, nN, 0);
        for (let nN = 0; nN < BN.D; nN++)
          if (NN[ON + nN] !== eN) return nn
      }
      return eN
    }
    const Fn = new Uint32Array(0);

    function fn(NN, nN, eN) {
      return On(NN & Nn, nN & Nn, eN & Nn)
    }
    class rn {
      constructor(NN, nN) {
        this.memory = NN, this.apiView = nN, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Fn, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Fn, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(NN, nN, eN, tN, ON, VN) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, VN === BN.W.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (VN !== BN.W.Stored && VN !== BN.W.Unloaded) throw new LN.b(`ChunkSlot flags ${VN}`);
        const uN = (0, zN.e)(NN, nN, eN);
        if (uN < 0) return;
        if (VN === BN.W.Unloaded) return void this.chunks.delete(uN);
        const KN = this.chunks.get(uN);
        (null === KN || void 0 === KN ? void 0 : KN.slot) === tN && KN.generation === ON || this.chunks.set(uN, new Kn(this, tN, ON, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const NN = this.apiView(),
          nN = BN.v.chunkSlotsPtr(NN, 0),
          eN = BN.v.chunkSlotsLen(NN, 0);
        nN === this.slotsPtr && eN === this.slotsLen || (this.slotsPtr = nN, this.slotsLen = eN, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const NN = this.apiView(),
          nN = BN.v.walkThroughPtr(NN, 0),
          eN = BN.v.walkThroughLen(NN, 0);
        nN === this.walkPtr && eN === this.walkLen || (this.walkPtr = nN, this.walkLen = eN, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const NN of this.written) NN.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const NN = this.memory().buffer;
        var nN;
        NN !== this.slotsBuffer && (this.slotsBuffer = NN, this.slots = null !== (nN = (0, LN.j)(Uint32Array, NN, this.slotsPtr, this.slotsLen * en, "the chunk directory")) && void 0 !== nN ? nN : Fn);
        return this.slots
      }
      voxelsAt(NN, nN) {
        try {
          var eN;
          return null !== (eN = (0, LN.j)(Uint16Array, NN, nN, qN, "a chunk's voxels")) && void 0 !== eN ? eN : tn
        } catch (tN) {
          if (!(tN instanceof LN.b)) throw tN;
          return this.corruption ??= tN, tn
        }
      }
      chunk(NN, nN, eN) {
        var tN;
        return null !== (tN = this.chunks.get((0, zN.e)(NN, nN, eN))) && void 0 !== tN ? tN : null
      }
      isLoaded(NN, nN, eN) {
        return void 0 !== this.chunkAt(Math.floor(NN), Math.floor(nN), Math.floor(eN))
      }
      zf(NN, nN, eN) {
        var tN;
        const ON = Math.floor(NN),
          VN = Math.floor(nN),
          uN = Math.floor(eN),
          KN = this.chunkAt(ON, VN, uN);
        if (!KN) return 0;
        const HN = fn(ON, VN, uN);
        return null !== (tN = KN.written(HN)) && void 0 !== tN ? tN : KN.voxelData()[HN]
      }
      setOverlay(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const VN = this.chunkAt(NN, nN, eN);
        return !!VN && (VN.hasWrites() || this.written.push(VN), VN.write(fn(NN, nN, eN), tN, ON), !0)
      }
      version(NN, nN, eN) {
        var tN, ON;
        return null !== (tN = null === (ON = this.chunks.get((0, zN.e)(NN, nN, eN))) || void 0 === ON ? void 0 : ON.Bj) && void 0 !== tN ? tN : null
      }
      scan(NN, nN, eN, tN, ON, VN, uN, KN) {
        const HN = BN.D;
        let FN = 0;
        for (let fN = Math.floor(nN / HN); fN * HN < ON; fN++) {
          const rN = fN * HN,
            dN = Math.min(ON - rN, HN);
          for (let ON = Math.floor(NN / HN); ON * HN < tN; ON++) {
            const LN = ON * HN,
              BN = Math.min(tN - LN, HN);
            for (let tN = Math.floor(eN / HN); tN * HN < VN; tN++) {
              const jN = this.chunks.get((0, zN.e)(ON, fN, tN));
              if (!jN) continue;
              const TN = tN * HN,
                hN = Math.max(eN - TN, 0),
                RN = Math.min(VN - TN, HN),
                XN = jN.HB,
                YN = jN.gameVoxels();
              for (let eN = Math.max(nN - rN, 0); eN < dN; eN++) {
                const nN = XN[eN];
                if (nN === nn || 0 !== uN[nN]) {
                  FN++;
                  for (let nN = Math.max(NN - LN, 0); nN < BN; nN++) {
                    const NN = On(nN, eN, 0);
                    for (let tN = hN; tN < RN; tN++) {
                      const ON = YN[NN + tN];
                      0 !== uN[ON] && KN.push(LN + nN, rN + eN, TN + tN, ON)
                    }
                  }
                }
              }
            }
          }
        }
        return FN
      }
      columnTops(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        (0, WN.d)(((NN, nN, eN) => {
          var tN;
          return null !== (tN = this.chunks.get((0, zN.e)(NN, nN, eN))) && void 0 !== tN ? tN : null
        }), nn, NN, nN, eN, tN, ON, VN, uN, KN, HN)
      }
      dataCleared(NN, nN, eN) {
        var tN;
        const ON = Math.floor(NN),
          VN = Math.floor(nN),
          uN = Math.floor(eN);
        return !0 === (null === (tN = this.chunkAt(ON, VN, uN)) || void 0 === tN ? void 0 : tN.dataCleared(fn(ON, VN, uN)))
      }
      isWalkThrough(NN) {
        if (!Number.isInteger(NN) || NN < 0 || NN > 65535) return !1;
        const nN = this.walkWords(),
          eN = NN >>> 5;
        return eN < nN.length && 1 === (nN[eN] >>> (31 & NN) & 1)
      }
      walkWords() {
        const NN = this.memory().buffer;
        var nN;
        NN !== this.walkBuffer && (this.walkBuffer = NN, this.walk = null !== (nN = (0, LN.j)(Uint32Array, NN, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== nN ? nN : Fn);
        return this.walk
      }
      chunkAt(NN, nN, eN) {
        if ((0 | NN) !== NN || (0 | nN) !== nN || (0 | eN) !== eN) return;
        const tN = (0, zN.e)(NN >> AN, nN >> AN, eN >> AN);
        return tN !== this.lastKey && (this.lastKey = tN, this.lastChunk = this.chunks.get(tN)), this.lastChunk
      }
    }
    var dn = eN(42738),
      Ln = eN(42023),
      Bn = eN(42414),
      jn = eN(40391),
      Tn = eN(40830),
      hn = eN(37347),
      Rn = eN(43475),
      Xn = eN(43479),
      Yn = eN(40387),
      gn = eN(888);
    const Jn = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      wn = [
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
      Zn = wn.map((NN => {
        let [nN] = NN;
        return nN
      })),
      bn = Uint8Array.from(wn, (NN => {
        let [, nN] = NN;
        return nN
      })),
      Gn = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      sn = 8,
      cn = [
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
    var yn = eN(40327),
      Cn = eN(40344),
      Mn = eN(2892),
      Dn = eN(40378),
      pn = eN(43307),
      vn = eN(40342),
      In = eN(906);
    class Sn {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : In.b;
        this.sound = NN, this.onError = nN, this.idle = eN, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = NN => {
          this.cancelIdle = null;
          try {
            if (NN.timeRemaining() >= 1) {
              let NN = this.queue.shift();
              for (; void 0 !== NN && !this.load(NN);) NN = this.queue.shift()
            }
          } catch (nN) {
            this.onError(nN)
          } finally {
            this.schedule()
          }
        }
      }
      preload(NN) {
        const nN = [...NN].sort(((NN, nN) => NN - nN));
        for (const eN of nN) this.asked.has(eN) || (this.asked.add(eN), this.queue.push(eN));
        this.schedule()
      }
      cancel() {
        var NN;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (NN = this.cancelIdle) || void 0 === NN || NN.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(NN) {
        const nN = this.sound(NN, !1),
          eN = this.sound(NN, !0),
          [tN, ON] = "unloaded" === nN.state() && "unloaded" !== eN.state() ? [eN, nN] : [nN, eN],
          VN = this.gen,
          uN = () => {
            try {
              VN === this.gen && "unloaded" === ON.state() && ON.load()
            } catch (NN) {
              this.onError(NN)
            }
          },
          KN = tN.state();
        return "unloaded" === KN ? (tN.once("load", uN), tN.load(), !0) : "unloaded" === ON.state() && ("loading" === KN ? (tN.once("load", uN), !1) : (ON.load(), !0))
      }
    }
    var kn = eN(45468);

    function Un(NN) {
      var nN;
      const eN = function(NN) {
        let nN = 0,
          eN = Zn.length;
        for (; nN < eN;) {
          const tN = nN + eN >>> 1;
          Zn[tN] < NN ? nN = tN + 1 : eN = tN
        }
        return nN
      }(NN);
      if ("" === NN || null === (nN = Zn[eN]) || void 0 === nN || !nN.startsWith(NN)) return null;
      if (Zn[eN] === NN) return [eN, 1];
      let tN = eN + 1;
      for (; tN < Zn.length && Zn[tN].startsWith(NN);) tN++;
      return [eN, tN - eN]
    }

    function Qn(NN) {
      let [nN, eN] = NN, tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === eN ? nN : nN + Math.floor(tN() * eN)
    }

    function xn(NN) {
      for (const nN of cn)
        if (nN[0] <= NN && NN < nN[0] + nN[1]) return nN;
      return null
    }

    function an(NN) {
      const nN = [];
      for (const eN of NN) {
        const NN = Un(eN);
        if (null !== NN)
          for (let eN = NN[0]; eN < NN[0] + NN[1]; eN++) nN.push(eN)
      }
      return nN
    }

    function Pn(NN) {
      const nN = [];
      for (let eN = 0; eN < bn.length; eN++) bn[eN] === NN && nN.push(eN);
      return nN
    }
    const En = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      mn = gn.d.Xh * gn.d.playerEyeToHeightRatio,
      Wn = [0, 0, -1, 0, 1, 0],
      zn = Jn.indexOf("note");

    function qn(NN) {
      return NN >= 0 ? Math.min(1, NN) : 0
    }
    class An {
      constructor(NN, nN, eN, tN, ON) {
        this.group = NN, this.loudness = nN, this.startMs = eN, this.howl = tN, this.host = ON, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const NN = this.host.alive(this.id);
        return NN ? 1e3 * this.howl.duration(this.id) / NN.rate : 0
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
    class Ne {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tN = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = NN, this.listener = nN, this.now = eN, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new vn.e, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: NN => this.aliveVoice(NN),
          started: NN => this.started.has(NN),
          drop: NN => {
            var nN;
            null === (nN = this.live.get(NN)) || void 0 === nN || nN.howl.stop(NN), this.forget(NN)
          }
        }, this.handlers = {
          playSound: (NN, nN, eN, tN, ON, VN, uN, KN, HN) => {
            if (tN >= Zn.length) return;
            const FN = 0 !== (ON & BN.oe.Loop);
            (0, Mn.n)("audio") && Zn[tN].startsWith("water") && (0, Mn.l)("audio", `water: play ${Zn[tN]} volume ${uN.toFixed(2)}${FN?" loop":""}${ON&BN.oe.TwoD?"":" spatial (not the local player's)"}`), ON & BN.oe.TwoD ? this.start(tN, !1, uN, VN, KN, FN, xn(tN)) : this.startSpatial(tN, uN, VN, KN, FN, NN, nN, eN, HN, this.earDistSq(NN, nN, eN), xn(tN))
          },
          soundPos: (NN, nN, eN, tN) => {
            const ON = this.core.get(tN);
            var VN;
            void 0 !== ON && (null === (VN = this.live.get(ON)) || void 0 === VN || VN.howl.pos(eN, nN, NN, ON))
          },
          soundSet: (NN, nN, eN, tN) => {
            const ON = this.core.get(NN),
              VN = void 0 === ON ? void 0 : this.live.get(ON);
            void 0 !== ON && VN && (this.setRel(ON, nN), VN.rate = eN, VN.howl.rate(eN, ON), VN.spatial && VN.howl.pannerAttr({
              refDistance: tN
            }, ON))
          },
          soundFade: (NN, nN, eN, tN) => {
            const ON = this.core.get(NN);
            void 0 !== ON && this.fade(ON, nN, eN, 0 !== (tN & BN.le.StopAfter))
          },
          soundStop: NN => {
            const nN = this.core.get(NN);
            var eN;
            void 0 !== nN && (null === (eN = this.live.get(nN)) || void 0 === eN || eN.howl.stop(nN), this.forget(nN))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Sn(((NN, nN) => this.howl(NN, nN)), (NN => {
          this.errors++, console.error("Audio preload failed", NN)
        }), tN)
      }
      preload(NN) {
        this.loader.preload(NN)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let NN = 0; NN < Zn.length; NN++) {
          if (Cn.e.has(Jn[bn[NN]])) continue;
          const nN = [];
          for (const eN of [!1, !0]) {
            const tN = ne(NN, eN),
              ON = this.howls.get(tN);
            void 0 !== ON && "loading" !== ON.state() && nN.push({
              key: tN,
              howl: ON
            })
          }
          if (nN.some((NN => {
              let {
                howl: nN
              } = NN;
              return "loaded" === nN.state()
            })))
            for (const {
                key: NN,
                howl: eN
              }
              of nN) this.howls.delete(NN), "loaded" === eN.state() ? (0, yn.c)(eN) : eN.unload()
        }
      }
      onAudioEvent(NN, nN, eN, tN) {
        if (NN < BN.q.PlaySound || NN > BN.q.SoundReset) return !1;
        try {
          return (0, BN.ze)(NN, nN, eN, tN, this.handlers)
        } catch (ON) {
          return this.errors++, console.error("Audio event failed", ON), !0
        }
      }
      applyListener(NN) {
        const nN = 0 !== BN.y.underwater(NN, 0);
        nN !== this.underwater && (this.underwater = nN, this.listener.muffle(nN));
        const eN = 0 !== BN.y.waterNear(NN, 0);
        if (eN !== this.waterNear && (this.waterNear = eN, eN)) try {
          for (const NN of an(pn.d)) {
            const nN = this.howl(NN, !1);
            "unloaded" === nN.state() && nN.load()
          }
        } catch (VN) {
          this.errors++, console.error("Audio preload failed", VN)
        }
        const tN = this.nextPose;
        for (let uN = 0; uN < 3; uN++) tN[2 - uN] = BN.y.listener(NN, 0, uN), tN[5 - uN] = BN.y.forward(NN, 0, uN), tN[8 - uN] = BN.y.up(NN, 0, uN);
        0 === tN[3] && 0 === tN[4] && 0 === tN[5] && tN.set(this.posed ? this.pose.subarray(3) : Wn, 3);
        for (let uN = 0; uN < 9; uN++)
          if (!Number.isFinite(tN[uN])) return;
        const ON = this.pose;
        if (this.posed) {
          let NN = !0;
          for (let nN = 0; nN < 9 && NN; nN++) NN = tN[nN] === ON[nN];
          if (NN) return
        }
        this.listener.apply(tN) && (ON.set(tN), this.posed = !0)
      }
      playGame(NN, nN, eN, tN, ON, VN, uN) {
        const KN = Un(NN);
        if (null === KN) return kn.b;
        const HN = Qn(KN),
          FN = KN[1] > 1 ? KN : null;
        if (!eN) {
          const {
            howl: NN,
            id: eN
          } = this.start(HN, !1, nN, 0, 1, uN, FN);
          return this.gameSound(NN, eN, !1)
        }
        const fN = eN[0],
          rN = eN[1] + mn,
          dN = eN[2];
        if (!Number.isFinite(fN) || !Number.isFinite(rN) || !Number.isFinite(dN)) return kn.b;
        let LN;
        if (tN) {
          const NN = fN - tN[0],
            nN = rN - tN[1],
            eN = dN - tN[2];
          if (LN = NN * NN + nN * nN + eN * eN, LN > ON * ON) return kn.b
        } else LN = this.earDistSq(fN, rN, dN);
        const BN = this.startSpatial(HN, nN, 0, 1, uN, fN, rN, dN, VN, LN, FN);
        return BN ? this.gameSound(BN.howl, BN.id, !0) : kn.b
      }
      setMaster(NN, nN) {
        this.level = qn(NN);
        const eN = nN ? this.level : 0;
        if (eN !== this.master) {
          this.master = eN;
          for (const [NN, nN] of this.live) nN.fadeMs = 0, nN.gain = nN.rel * this.master, nN.howl.volume(nN.gain, NN)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const nN of [...this.core.values()]) {
          var NN;
          null === (NN = this.live.get(nN)) || void 0 === NN || NN.howl.stop(nN)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [NN, nN] of [...this.live]) nN.howl.stop(NN), this.forget(NN);
        this.core.clear()
      }
      gameSound(NN, nN, eN) {
        const tN = {
          stop: () => (this.live.has(nN) && NN.stop(nN), tN),
          fade: (NN, eN, ON) => {
            var VN, uN;
            const KN = this.level > 0 ? eN / this.level : eN > 0 && null !== (VN = null === (uN = this.live.get(nN)) || void 0 === uN ? void 0 : uN.rel) && void 0 !== VN ? VN : 0;
            return this.fade(nN, KN, ON, !1), tN
          },
          rate: eN => {
            const ON = this.live.get(nN);
            return ON && (ON.rate = function(NN) {
              return NN > 0 && NN < 1 / 0 ? NN : 1
            }(eN), NN.rate(ON.rate, nN)), tN
          },
          getVolume: () => {
            var NN, eN;
            return (null !== (NN = null === (eN = this.live.get(nN)) || void 0 === eN ? void 0 : eN.rel) && void 0 !== NN ? NN : 0) * this.level
          },
          getRelativeVolume: () => {
            var NN, eN;
            return null !== (NN = null === (eN = this.live.get(nN)) || void 0 === eN ? void 0 : eN.rel) && void 0 !== NN ? NN : 0
          },
          setRelativeVolume: NN => (this.setRel(nN, NN), tN),
          setPannerAttr: ON => {
            if (eN && this.live.has(nN)) {
              const eN = {
                ...En,
                refDistance: jn.g
              };
              for (const [NN, nN] of Object.entries(ON)) "number" !== typeof nN && "string" !== typeof nN || (eN[NN] = nN);
              NN.pannerAttr({
                coneOuterAngle: eN.coneOuterAngle
              }, nN), NN.pannerAttr(eN, nN)
            }
            return tN
          },
          setPosition: ON => (eN && this.live.has(nN) && Number.isFinite(ON[0] + ON[1] + ON[2]) && NN.pos(ON[2], ON[1], ON[0], nN), tN),
          setMuffle: eN => (this.live.has(nN) && this.listener.muffleSound(NN, nN, eN), tN)
        };
        return tN
      }
      startSpatial(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
        const rN = this.howl(NN, !0);
        let dN = null;
        if (!ON) {
          if (this.failed.has(rN)) return null;
          const eN = bn[NN] === zn ? null : (0, vn.h)(Zn[NN]),
            tN = (0, vn.g)(qn(nN), Math.sqrt(FN), HN);
          if (dN = new An(eN, tN, this.now(), rN, this.voiceHost), !this.voices.admit(dN)) return null
        }
        this.loadOnFirstPlay(rN, fN, !0);
        const LN = function(NN, nN, eN, tN, ON) {
          if ("loaded" !== NN.state() || 0 !== NN._queue.length || !Number.isFinite(nN + eN + tN)) return ON();
          NN._pos = [tN, eN, nN];
          try {
            return ON()
          } finally {
            NN._pos = null
          }
        }(rN, VN, uN, KN, (() => this.start(NN, !0, nN, eN, tN, ON, fN)));
        return dN && (dN.id = LN.id, dN.direct = "loaded" === rN.state() && !rN._playLock), rN.pannerAttr({
          coneOuterAngle: 360
        }, LN.id), rN.pannerAttr({
          ...En,
          refDistance: HN
        }, LN.id), rN.pos(KN, uN, VN, LN.id), !ON && this.posed && (0, Dn.g)() && (0, Dn.f)(Jn[bn[NN]], Zn[NN], VN - this.pose[2], KN - this.pose[0]), LN
      }
      aliveVoice(NN) {
        const nN = this.live.get(NN);
        if (!nN) return;
        const eN = nN.howl._soundById(NN);
        if (eN && !eN._ended) return nN;
        this.forget(NN)
      }
      earDistSq(NN, nN, eN) {
        if (!this.posed) return 0;
        const tN = NN - this.pose[2],
          ON = nN - this.pose[1],
          VN = eN - this.pose[0];
        return tN * tN + ON * ON + VN * VN
      }
      start(NN, nN, eN, tN, ON, VN, uN) {
        const KN = qn(eN),
          HN = this.howl(NN, nN);
        this.loadOnFirstPlay(HN, uN, nN);
        const FN = HN.play(yn.b),
          fN = KN * this.master;
        return HN.volume(fN, FN), this.live.set(FN, {
          howl: HN,
          rel: KN,
          gain: fN,
          fadeFrom: fN,
          fadeAt: 0,
          fadeMs: 0,
          rate: ON,
          handle: tN,
          spatial: nN,
          stopTimer: void 0
        }), 0 !== tN && this.core.set(tN, FN), 1 !== ON && HN.rate(ON, FN), VN && HN.loop(!0, FN), {
          howl: HN,
          id: FN
        }
      }
      loadOnFirstPlay(NN, nN, eN) {
        "unloaded" === NN.state() && (NN.load(), null !== nN && this.loadPick(nN, eN))
      }
      loadPick(NN, nN) {
        let [eN, tN] = NN;
        for (let VN = eN; VN < eN + tN; VN++) {
          var ON;
          const NN = this.howl(VN, nN);
          "unloaded" === NN.state() && "loading" !== (null === (ON = this.howls.get(ne(VN, !nN))) || void 0 === ON ? void 0 : ON.state()) && NN.load()
        }
      }
      howl(NN, nN) {
        const eN = ne(NN, nN);
        let tN = this.howls.get(eN);
        if (!tN) {
          const ON = this.createHowl(Zn[NN], nN);
          ON.on("end", (NN => {
            ON.loop(NN) || this.forget(NN)
          })), ON.on("stop", (NN => {
            this.forget(NN)
          })), ON.on("play", (NN => {
            this.live.has(NN) && this.started.add(NN)
          })), ON.on("loaderror", (NN => {
            if ("loaded" !== ON.state()) {
              this.failed.add(ON);
              for (const [NN, nN] of this.live) nN.howl === ON && this.forget(NN)
            } else "number" === typeof NN && this.forget(NN)
          })), this.howls.set(eN, ON), tN = ON
        }
        return tN
      }
      setRel(NN, nN) {
        const eN = this.live.get(NN);
        eN && (ee(eN), eN.fadeMs = 0, eN.rel = qn(nN), eN.gain = eN.rel * this.master, eN.howl.volume(eN.gain, NN))
      }
      fade(NN, nN, eN, tN) {
        const ON = this.live.get(NN);
        if (!ON) return;
        ee(ON);
        const {
          howl: VN
        } = ON, uN = this.gainNow(ON);
        ON.rel = qn(nN), ON.gain = ON.rel * this.master;
        const KN = eN > 0 ? Math.min(eN, 65535) : 0,
          HN = "loaded" !== VN.state() || VN._playLock,
          FN = 0 === KN || uN === ON.gain || HN && VN._queue.some((NN => "fade" === NN.event));
        ON.fadeMs = FN ? 0 : KN, FN ? VN.volume(ON.gain, NN) : (ON.fadeFrom = uN, ON.fadeAt = this.now(), VN.fade(uN, ON.gain, KN, NN)), tN && (FN ? VN.stop(NN) : ON.stopTimer = setTimeout((() => {
          ON.stopTimer = void 0, VN.stop(NN)
        }), KN))
      }
      gainNow(NN) {
        if (NN.fadeMs > 0) {
          const nN = (this.now() - NN.fadeAt) / NN.fadeMs;
          if (nN < 1) return NN.fadeFrom + (NN.gain - NN.fadeFrom) * Math.max(0, nN);
          NN.fadeMs = 0
        }
        return NN.gain
      }
      forget(NN) {
        this.started.delete(NN);
        const nN = this.live.get(NN);
        nN && (ee(nN), this.live.delete(NN), 0 !== nN.handle && this.core.get(nN.handle) === NN && this.core.delete(nN.handle))
      }
    }

    function ne(NN, nN) {
      return 2 * NN + (nN ? 1 : 0)
    }

    function ee(NN) {
      void 0 !== NN.stopTimer && (clearTimeout(NN.stopTimer), NN.stopTimer = void 0)
    }
    var te = eN(45351),
      Oe = eN(43483);
    class Ve {
      constructor(NN, nN, eN, tN) {
        this.key = NN, this.model = nN, this.host = tN, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Um = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.SB = !1, this.capacity = Math.max(1, Math.ceil(eN)), this.records = new Float32Array(this.capacity * dn.d), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * BN.yc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(tN.cmd())
      }
      setOrigin(NN, nN, eN) {
        this.origin[0] = NN, this.origin[1] = nN, this.origin[2] = eN
      }
      markDirty(NN) {
        !this.SB && NN >= 0 && NN < this.capacity && NN < BN.yc.Max && this.Oj(NN, NN + 1)
      }
      commit(NN) {
        if (this.SB) return;
        (NN = Math.min(Math.max(Math.floor(NN), 0), this.capacity, BN.yc.Max)) > this.count && this.Oj(this.count, NN), this.count = NN;
        const {
          origin: nN,
          sentOrigin: eN,
          dirtyList: tN
        } = this, ON = this.Um !== NN, VN = eN[0] !== nN[0] || eN[1] !== nN[1] || eN[2] !== nN[2];
        if (0 === tN.length && !ON && !VN) return;
        const uN = this.host.cmd();
        if (!uN || !this.make(uN)) return;
        const KN = tN.length,
          {
            records: HN,
            tailView: FN
          } = this;
        for (let fN = 0; fN < KN; fN++) {
          const NN = tN[fN],
            nN = NN * dn.d,
            eN = fN * BN.yc.Bytes,
            ON = 0 !== HN[nN + dn.g] ? BN.yc.Hidden : 0;
          FN.setUint32(eN, (NN | ON) >>> 0, !0), FN.setFloat32(eN + 4, HN[nN], !0), FN.setFloat32(eN + 8, HN[nN + 1], !0), FN.setFloat32(eN + 12, HN[nN + 2], !0)
        }
        if ((0, BN.Xe)(uN, 0, this.key, NN, nN, KN, this.tailOf(KN))) {
          for (let NN = 0; NN < KN; NN++) this.isDirty[tN[NN]] = 0;
          tN.length = 0, this.Um = NN, eN[0] = nN[0], eN[1] = nN[1], eN[2] = nN[2]
        }
      }
      grow(NN) {
        (NN = Math.ceil(NN)) <= this.capacity || this.SB || (this.records = (0, Oe.e)(this.records, new Float32Array(NN * dn.d)), this.isDirty = (0, Oe.e)(this.isDirty, new Uint8Array(NN)), this.tail = new Uint8Array(NN * BN.yc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = NN)
      }
      dispose() {
        this.SB || (this.SB = !0, this.host.SB(this, this.made ? this.key : null))
      }
      make(NN) {
        if (!this.made && NN) {
          const {
            item: nN,
            scale: eN,
            yaw: tN
          } = this.model;
          this.made = (0, BN._e)(NN, 0, this.key, nN, eN, tN)
        }
        return this.made
      }
      tailOf(NN) {
        const nN = NN * BN.yc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === nN || (this.tailCut = this.tail.subarray(0, nN)), this.tailCut
      }
      Oj(NN, nN) {
        const {
          dirtyList: eN,
          isDirty: tN
        } = this;
        for (let ON = NN; ON < nN; ON++) 0 === tN[ON] && (tN[ON] = 1, eN.push(ON))
      }
    }
    var ue = eN(740),
      Ke = eN(46601);
    const He = new TextEncoder,
      Fe = new Uint8Array(0),
      fe = [0, 0, 0];
    class re {
      constructor(NN, nN) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: NN,
          serverId: nN,
          owes: NN => {
            this.owing.add(NN)
          },
          settled: (NN, nN) => {
            this.owing.delete(NN), nN && this.live.delete(NN)
          }
        }
      }
      create(NN, nN) {
        return eN = NN, ue.m.includes(eN) ? this.add({
          lifeform: fN.l.indexOf(NN)
        }, nN) : null;
        var eN
      }
      createCosmetic(NN, nN) {
        const eN = Ke.COSMETIC_MODEL_KEYS.get(NN);
        return void 0 === eN ? null : this.add({
          attachment: eN
        }, nN)
      }
      add(NN, nN) {
        const eN = new de(++this.keys, NN, nN, this.host);
        return this.live.add(eN), eN
      }
      disposeAll() {
        for (const NN of [...this.live]) NN.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const NN = this.host.cmd();
        for (const nN of this.owing)
          if (!nN.sync(NN)) return
      }
    }
    class de {
      constructor(NN, nN, eN, tN) {
        this.key = NN, this.source = nN, this.scale = eN, this.host = tN, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Fe, this.perch = null, this.owed = 1, this.SB = !1, this.sync()
      }
      setPose(NN, nN) {
        this.SB || (this.feet[0] = NN[0], this.feet[1] = NN[1], this.feet[2] = NN[2], this.yaw = nN, this.owed |= 2, this.sync())
      }
      setVisible(NN) {
        this.SB || NN === this.visible || (this.visible = NN, this.owed |= 4, this.sync())
      }
      setClip(NN) {
        this.SB || NN === this.clip || (this.clip = NN, this.clipBytes = null === NN ? Fe : He.encode(NN), this.owed |= 16, this.sync())
      }
      setPerch(NN) {
        this.SB || (this.perch = NN, this.owed |= 32, this.sync())
      }
      dispose() {
        this.SB || (this.SB = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(NN) ? (this.host.settled(this, this.SB), !0) : (this.host.owes(this), !1)
      }
      write(NN) {
        if (!NN) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, BN.ff)(NN, 0, this.key, this.source.lifeform, this.scale) : (0, BN.Je)(NN, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: nN,
          perch: eN
        } = this, tN = (2 & nN ? BN.Vc.Pose : 0) | (4 & nN ? BN.Vc.Visible : 0) | (16 & nN ? BN.Vc.Clip : 0) | (32 & nN ? BN.Vc.Perch : 0);
        if (0 !== tN) {
          var ON, VN;
          if (!(0, BN.cf)(NN, 0, this.key, tN, this.visible ? 1 : 0, eN ? 1 : 0, this.feet, this.yaw, eN ? this.host.serverId(eN.xe) : 0, null !== (ON = null === eN || void 0 === eN ? void 0 : eN.offset) && void 0 !== ON ? ON : fe, null !== (VN = null === eN || void 0 === eN ? void 0 : eN.yaw) && void 0 !== VN ? VN : 0, 16 & nN ? this.clipBytes : Fe)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, BN.af)(NN, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Le = eN(45570);

    function Be(NN, nN, eN, tN) {
      return (0, Le.b)(), (0, BN.Of)(NN, nN, eN, tN)
    }
    var je = eN(45335),
      Te = eN(45584);
    const he = [0, 0, 0],
      Re = [0, 0, 0],
      Xe = [0, 0, 0],
      Ye = [0, 0, 0],
      ge = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Je = [0, 0, 0],
      ie = [0, 0],
      we = [1, 1, 1],
      Ze = 1 / 3;
    const be = Ln.f;

    function Ge(NN) {
      const nN = Ln.b[NN],
        eN = nN && Ln.f[nN.mainMultiblock];
      return eN && {
        main: eN,
        x: nN.compX,
        y: nN.compY,
        z: nN.compZ
      }
    }

    function se(NN) {
      if (null === NN || void 0 === NN) return BN.dd;
      const nN = +NN;
      return Number.isInteger(nN) && nN >= -2147483648 && nN <= 2147483647 && String(nN) === String(NN) ? nN : BN.dd
    }

    function ce(NN, nN, eN) {
      return (0, BN.Uf)(NN, 0, nN, null !== eN && void 0 !== eN ? eN : Number.NaN)
    }
    class oe {
      constructor(NN) {
        this.deps = NN, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new re((() => this.deps.cmd()), se), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Rn.b((NN => {
          const nN = this.deps.sendCmd();
          null !== nN && Be(nN, 0, je.c.GameCodeMessage, (0, kN.e)((0, je.x)(NN)))
        }), (() => this.deps.connectionSuspended()), Rn.e), this.poolHost = {
          cmd: () => this.deps.cmd(),
          SB: (NN, nN) => {
            this.livePools.delete(NN), null !== nN && (this.owedFrees.push(nN), this.flushOwed())
          }
        }, this.api = NN.api, this.live = NN.live, this.chunks = NN.chunks, this.items = NN.items, this.tables = NN.tables
      }
      isLocal(NN) {
        return null !== NN && void 0 !== NN && +NN === this.api.localId
      }
      assertLocal(NN, nN) {
        if (!this.isLocal(NN)) throw new Error(`Attempted to ${nN} for a player that is not the local player`)
      }
      EY(NN) {
        const nN = this.api.EY(NN);
        if (!nN) throw new Error(`Entity ${NN} has no replicated position`);
        return nN
      }
      checkValid(NN) {
        return !!this.deps.isSessionLive() && (null === NN || void 0 === NN || this.api.checkValid(NN))
      }
      isAlive(NN) {
        return !1 !== this.api.isAlive(NN)
      }
      getItemStat(NN, nN, eN) {
        return this.isLocal(NN) || null !== NN && "Player" === this.api.getEntityType(NN) ? this.tables.getItemStat(nN, eN) : this.tables.getDefaultItemStat(nN, eN)
      }
      getClientOption(NN, nN) {
        return this.assertLocal(NN, "get a client option"), this.tables.getClientOption(nN)
      }
      openShop(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(NN, "open shop"), uN.k.dr("showShopFromServer", {
          toggle: nN,
          Ue: eN
        }, !0)
      }
      sendMessage(NN, nN, eN) {
        this.assertLocal(NN, "send a message");
        const tN = "string" === typeof nN ? [{
          str: nN,
          style: eN
        }] : nN;
        uN.k.dr("chat", {
          content: tN
        }, !0)
      }
      getEntityType(NN) {
        return this.api.getEntityType(NN)
      }
      getEntityName(NN) {
        const nN = se(NN);
        return nN === BN.dd ? void 0 : (0, te.j)(this.api, nN)
      }
      hasEffect(NN, nN) {
        const eN = se(NN);
        return eN !== BN.dd && (0, te.f)(this.api, eN, nN)
      }
      getMetaInfo(NN) {
        return this.tables.getMetaInfo(NN)
      }
      getPlayerDbId(NN) {
        return this.assertLocal(NN, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(NN, nN, eN) {
        if (!this.chunks.dataCleared(NN, nN, eN)) return (0, te.e)(this.api, NN, nN, eN)
      }
      zT(NN, nN, eN, tN) {
        this.setBlockId(NN, nN, eN, this.tables.getItemId(tN))
      }
      setOtherEntitySetting(NN, nN, eN, tN) {
        if (!this.isLocal(NN)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(BN.ud, eN)) throw new Error(`Unknown other-entity setting ${eN}`);
        const ON = BN.ud[eN],
          VN = se(nN);
        if (VN === BN.dd || !this.deps.beforeWrite()) return;
        const uN = (0, kN.e)(tN);
        if (uN.length > 16384) throw new Error(`The other-entity setting ${eN}'s value is over 16384 bytes`);
        const KN = this.api.memoryView(Uint8Array, this.api.scratch(), uN.length, "set_other_entity_setting's value");
        KN && (KN.set(uN), this.api.queries.setOtherEntitySetting(VN, ON, uN.length))
      }
      getPositionView(NN) {
        return this.live.position(+NN)
      }
      readDrawnPosition(NN, nN) {
        return this.api.readDrawnPosition(se(NN), nN)
      }
      getDrawnHeading(NN) {
        const nN = this.drawnEntity(NN);
        if (!nN) return null;
        if (1 === BN.vb.headingIsDrawn(nN, 0)) return BN.vb.heading(nN, 0);
        const eN = this.api.apiView;
        return this.isLocal(NN) && 0 === (BN.v.playerFlags(eN, 0) & BN.Td.FreeCam) ? BN.v.heading(eN, 0) : null
      }
      getDrawnEyeHeight(NN) {
        const nN = this.drawnEntity(NN),
          eN = nN ? BN.vb.eyeHeight(nN, 0) : 0;
        return eN > 0 ? eN : null
      }
      isArmourPartWorn(NN, nN) {
        const eN = this.drawnEntity(NN);
        return null !== eN && 0 !== (BN.vb.armourWorn(eN, 0) & 1 << fN.e.indexOf(nN))
      }
      drawnEntity(NN) {
        const nN = se(NN);
        return nN === BN.dd || this.api.queries.directorEntity(nN) < BN.vb.BYTES ? null : this.api.scratchData(BN.vb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(NN) {
        const nN = se(NN);
        return nN !== BN.dd && 1 === this.api.queries.entityDrawn(nN)
      }
      getPlayerIds() {
        return Te.f.ids()
      }
      getPlayerCosmetics(NN) {
        var nN;
        return null !== (nN = (0, Te.i)(NN)) && void 0 !== nN ? nN : null
      }
      getLocalPlayerMovement() {
        const NN = BN.v.playerFlags(this.api.apiView, 0);
        return 0 === (NN & BN.Td.Replay) && this.api.readDrawnPosition(this.api.localId, Xe) ? {
          onGround: 0 !== (NN & BN.Td.OnGround),
          jumpHeld: 0 !== (NN & BN.Td.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, Bn.z)(this.deps.localPhysicsType())
      }
      TVN(NN) {
        return this.isLocal(NN) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var NN, nN;
        return "Gun" === (null === (NN = this.aliveHeld()) || void 0 === NN || null === (nN = NN.typeObj) || void 0 === nN ? void 0 : nN.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var NN, nN;
        const eN = (0, Tn.c)(tN.d.get("crosshairGameView"), tN.d.get("crosshairShownOverride"));
        if (null !== eN) return eN;
        const ON = null === (NN = this.aliveHeld()) || void 0 === NN ? void 0 : NN.typeObj,
          VN = "Gun" === (null === ON || void 0 === ON ? void 0 : ON.type),
          uN = VN || !0 === (null === ON || void 0 === ON ? void 0 : ON.showsAimingUi),
          KN = 0 === (BN.v.playerFlags(this.api.apiView, 0) & BN.Td.ZoomFirstPerson),
          HN = null !== (nN = this.tables.getClientOption("gunshotOrigin")) && void 0 !== nN ? nN : null;
        return (0, Tn.i)({
          gun: VN,
          aimable: uN
        }, KN, (0, hn.e)(), HN)
      }
      setCrosshairShown(NN) {
        tN.d.set({
          crosshairShownOverride: NN
        })
      }
      getInventoryFreeSlotCount(NN) {
        return this.isLocal(NN) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(NN) {
        return this.isLocal(NN) ? this.items.selectedSlot : null
      }
      getItemSlot(NN, nN) {
        return this.isLocal(NN) ? this.items.slot(nN) : null
      }
      swapInventorySlots(NN, nN) {
        return this.items.swap(NN, nN)
      }
      isPlayerCrouching(NN) {
        if (this.isLocal(NN)) return 0 !== (BN.v.playerFlags(this.api.apiView, 0) & BN.Td.Crouching);
        const nN = se(NN);
        return nN !== BN.dd && 1 === this.api.queries.entityCrouching(nN)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (BN.v.playerFlags(this.api.apiView, 0) & BN.Td.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.atN()
      }
      getActionRay() {
        const NN = this.api.apiView;
        for (let nN = 0; nN < 3; nN++) ge.origin[nN] = BN.v.FON(NN, 0, nN), ge.direction[nN] = BN.v.actionDir(NN, 0, nN);
        return ge
      }
      canModifyBlockAt(NN, nN, eN) {
        return 1 === this.api.queries.canModify(NN, nN, eN)
      }
      isSolidToPlayerBlockId(NN) {
        return this.tables.isSolidBlockId(NN) && !this.chunks.isWalkThrough(NN)
      }
      blockNameToBlockId(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(NN, nN)
      }
      blockIdToBlockName(NN) {
        return this.tables.nameOfId(NN)
      }
      pON(NN, nN, eN, tN, ON) {
        return 1 === this.api.queries.terrainBlocked(tN, NN, nN, eN, se(null !== ON && void 0 !== ON ? ON : null))
      }
      getChunkVersion(NN, nN, eN) {
        return this.chunks.version(NN, nN, eN)
      }
      scanBlocks(NN, nN, eN, tN, ON, VN, uN, KN) {
        return this.chunks.scan(NN, nN, eN, tN, ON, VN, uN, KN)
      }
      readColumnTops(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        this.chunks.columnTops(NN, nN, eN, tN, ON, VN, uN, KN, HN)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(NN, nN, eN) {
        return this.chunks.isLoaded(NN, nN, eN)
      }
      getBlockId(NN, nN, eN) {
        return this.chunks.zf(NN, nN, eN)
      }
      playSound(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(NN)) return null;
        const uN = this.playSoundFrom(nN, eN, ON, VN);
        return 1 === tN ? uN : uN.rate(tN)
      }
      preloadSounds(NN) {
        var nN, eN;
        null === (nN = (eN = this.deps).preloadSounds) || void 0 === nN || nN.call(eN, NN)
      }
      prepareSoundMuffle(NN) {
        (0, Yn.g)(NN)
      }
      playSoundFrom(NN, nN, eN, tN) {
        var ON, VN;
        const uN = this.deps.playSound;
        if (!uN) return kn.b;
        const KN = null === eN || void 0 === eN ? void 0 : eN.lV,
          HN = null !== (ON = null === eN || void 0 === eN ? void 0 : eN.maxHearDist) && void 0 !== ON ? ON : jn.f,
          FN = null !== (VN = null === eN || void 0 === eN ? void 0 : eN.refDistance) && void 0 !== VN ? VN : jn.g;
        let fN = null;
        if (Array.isArray(KN)) he[0] = KN[0], he[1] = KN[1], he[2] = KN[2], fN = he;
        else if (void 0 !== KN && null !== KN) {
          const NN = se(KN);
          if (!this.api.isLocal(NN)) {
            if (!this.api.readPosition(NN, he)) return kn.b;
            fN = he
          }
        }
        return uN(NN, nN, fN, fN && this.ear(), HN, FN, tN)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Re)) Re[1] += mn;
        else {
          const NN = this.api.apiView;
          if (0 === BN.v.viewProj(NN, 0, 3) && 0 === BN.v.viewProj(NN, 0, 7) && 0 === BN.v.viewProj(NN, 0, 11)) return null;
          for (let nN = 0; nN < 3; nN++) Re[nN] = BN.v.eye(NN, 0, nN)
        }
        return Number.isFinite(Re[0] + Re[1] + Re[2]) ? Re : null
      }
      setBlockId(NN, nN, eN, tN) {
        if (!Number.isInteger(tN) || tN < 0 || tN > 65535) throw new Error(`Invalid block id ${tN}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(NN, nN, eN)) return;
        const ON = Math.floor(NN),
          VN = Math.floor(nN),
          uN = Math.floor(eN),
          KN = this.predictedCells(ON, VN, uN, tN);
        if (1 === this.api.queries.zT(ON, VN, uN, tN)) {
          for (let NN = 0; NN < KN.length; NN += 5) this.chunks.setOverlay(KN[NN], KN[NN + 1], KN[NN + 2], KN[NN + 3], 1 === KN[NN + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(NN, nN) {
        return this.deps.particles.create(NN, nN)
      }
      playParticleEffect(NN) {
        this.deps.particles.playEffect(NN)
      }
      burstParticlePreset(NN, nN, eN) {
        this.deps.particles.burstPreset(NN, nN, eN)
      }
      createGameMesh(NN, nN, eN) {
        const tN = ++this.meshKeys,
          ON = this.deps.cmd();
        if (!ON) return tN;
        const {
          look: VN,
          colour: uN
        } = function(NN) {
          switch (NN.kind) {
            case void 0:
            case "flatEmissive":
              return NN.onTop ? {
                look: BN.cc.FlatOnTop,
                colour: [...NN.rgb, NN.alpha]
              } : NN.opaque ? {
                look: BN.cc.FlatOpaque,
                colour: [...NN.rgb, 1]
              } : {
                look: BN.cc.Flat,
                colour: [...NN.rgb, NN.alpha]
              };
            case "chevronPath":
              return {
                look: BN.cc.Chevrons, colour: [...(0, Xn.d)(NN.colour), NN.alpha]
              };
            case "furnaceFire":
              return {
                look: BN.cc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(nN), KN = Math.floor(NN.positions.length / 3), HN = function(NN, nN) {
          const eN = Math.floor(NN.positions.length / 3),
            tN = NN.indices.length,
            ON = eN * (nN ? 5 : 3),
            VN = new Uint8Array(4 * (ON + tN)),
            uN = new DataView(VN.buffer);
          for (let FN = 0; FN < 3 * eN; FN++) uN.setFloat32(4 * FN, NN.positions[FN], !0);
          if (nN) {
            var KN;
            const nN = null !== (KN = NN.uvs) && void 0 !== KN ? KN : [];
            for (let NN = 0; NN < 2 * eN; NN++) {
              var HN;
              uN.setFloat32(4 * (3 * eN + NN), null !== (HN = nN[NN]) && void 0 !== HN ? HN : 0, !0)
            }
          }
          for (let FN = 0; FN < tN; FN++) uN.setUint32(4 * (ON + FN), NN.indices[FN], !0);
          return VN
        }(NN, (0, dn.h)(nN));
        return (0, BN.Se)(ON, 0, tN, VN, uN, eN, KN, NN.indices.length, HN) && this.liveMeshes.add(tN), tN
      }
      setGameMesh(NN, nN) {
        var eN;
        const tN = this.deps.cmd();
        if (!tN) return;
        let ON = 0;
        nN.anchor && (ON |= BN.dc.Anchor, Je[0] = nN.anchor[0], Je[1] = nN.anchor[1], Je[2] = nN.anchor[2]), void 0 !== nN.visible && (ON |= BN.dc.Visible), nN.uvOffset && (ON |= BN.dc.UvOffset, ie[0] = nN.uvOffset[0], ie[1] = nN.uvOffset[1]);
        const VN = null !== (eN = nN.visibility) && void 0 !== eN ? eN : 1;
        void 0 !== nN.visibility && (ON |= BN.dc.Visibility), nN.scale && (ON |= BN.dc.Scale, we[0] = nN.scale[0], we[1] = nN.scale[1], we[2] = nN.scale[2]), 0 !== ON && (0, BN.Ue)(tN, 0, NN, ON, nN.visible ? 1 : 0, Je, ie, VN, we)
      }
      disposeGameMesh(NN) {
        const nN = this.deps.cmd();
        nN && !(0, BN.Te)(nN, 0, NN) || this.liveMeshes.delete(NN)
      }
      hasPackModel(NN) {
        var nN, eN, tN;
        return null !== (nN = null === (eN = (tN = this.deps).hasPackModel) || void 0 === eN ? void 0 : eN.call(tN, NN)) && void 0 !== nN && nN
      }
      disposeGameOutput() {
        const NN = NN => {
          try {
            NN()
          } catch (nN) {
            console.error("Error freeing client game output", nN)
          }
        };
        for (const nN of [...this.liveMeshes]) NN((() => {
          this.disposeGameMesh(nN)
        }));
        for (const nN of [...this.livePools]) NN((() => {
          nN.dispose()
        }));
        NN((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), NN((() => {
          this.setGroundArrowStyle(null)
        })), NN((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), NN((() => {
          this.setCrosshairShown(null)
        })), NN((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), NN((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(NN, nN) {
        const eN = this.tables.idOf(NN.item);
        if (void 0 === eN) return null;
        const tN = new Ve(++this.poolKeys, {
          item: eN,
          scale: NN.scale,
          yaw: NN.yaw
        }, nN, this.poolHost);
        return this.livePools.add(tN), tN
      }
      createMobModel(NN, nN) {
        return this.mobModels.create(NN, nN)
      }
      createCosmeticModel(NN, nN) {
        return this.mobModels.createCosmetic(NN, nN)
      }
      setRouteChevrons(NN) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !NN || 0 === NN.cells.length) return;
        const nN = `${NN.colour} ${NN.alpha}`;
        nN !== this.routeLook && (this.routeLook = nN, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(NN) {
          const [nN, eN, tN] = NN[0].pos, ON = [], VN = [], uN = [];
          return NN.forEach(((NN, KN) => {
            let {
              pos: HN,
              way: [FN, fN]
            } = NN;
            const rN = HN[0] - nN + .5,
              dN = HN[1] - eN + .04,
              LN = HN[2] - tN + .5,
              [BN, jN] = [.35 * -fN, .35 * FN],
              [TN, hN] = [KN * Ze, (KN + 1) * Ze],
              RN = ON.length / 3;
            ON.push(rN - .5 * FN + BN, dN, LN - .5 * fN + jN), ON.push(rN - .5 * FN - BN, dN, LN - .5 * fN - jN), ON.push(rN + .5 * FN + BN, dN, LN + .5 * fN + jN), ON.push(rN + .5 * FN - BN, dN, LN + .5 * fN - jN), VN.push(0, TN, 1, TN, 0, hN, 1, hN), uN.push(RN, RN + 1, RN + 2, RN + 1, RN + 3, RN + 2)
          })), {
            positions: ON,
            uvs: VN,
            indices: uN
          }
        }(NN.cells), {
          kind: "chevronPath",
          colour: NN.colour,
          alpha: NN.alpha
        }, NN.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(NN) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(NN, 250) / 1e3 * 1.2 * Ze) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(NN) {
        this.pendingStyle = NN, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const NN = this.owedFrees;
        if (0 === NN.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const nN = this.deps.cmd();
        if (!nN) return NN.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let eN = 0;
        for (; eN < NN.length && (0, BN.Ye)(nN, 0, NN[eN]);) eN++;
        NN.splice(0, eN);
        const tN = this.pendingStyle;
        if (void 0 !== tN) {
          (tN ? (0, BN.Wf)(nN, 0, tN.width, tN.alpha, 1, tN.endAtSolidFace ? 1 : 0) : (0, BN.Wf)(nN, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const ON = this.pendingFar;
        void 0 !== ON && (0, BN.Rf)(nN, 0, null !== ON && void 0 !== ON ? ON : 0, null === ON ? 1 : 0) && (this.pendingFar = void 0);
        const VN = this.pendingTurn;
        void 0 !== VN && (0, BN.Fe)(nN, 0, VN.direction, VN.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(NN, nN) {
        const eN = this.deps.cmd(),
          tN = se(NN);
        eN && tN !== BN.dd && (0, BN.bg)(eN, 0, tN, nN)
      }
      setFacingTolerance(NN, nN) {
        const eN = this.deps.cmd(),
          tN = se(NN);
        eN && tN !== BN.dd && ce(eN, tN, nN)
      }
      forEachEntity(NN) {
        const {
          api: nN
        } = this;
        for (let eN = 0; eN < nN.idStr.length; eN++) {
          const tN = nN.idStr[eN];
          null === tN || gN(nN.kinds[eN]) || NN(tN)
        }
      }
      getEntityInfo(NN) {
        return this.deps.entityInfo.get(NN)
      }
      isEntityInteractable(NN) {
        const nN = se(NN);
        return nN !== BN.dd && 1 === this.api.queries.entityInteractable(nN)
      }
      isLocalPlayer(NN) {
        return this.isLocal(NN)
      }
      getLineOwner(NN) {
        var nN;
        const eN = null === (nN = this.deps.entityInfo.get(NN)) || void 0 === nN ? void 0 : nN.meshOpts;
        if (!eN) return null;
        try {
          const {
            lineToEId: NN
          } = JSON.parse(eN);
          return null !== NN && void 0 !== NN ? NN : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const NN = this.api.apiView;
        return Ye[0] = BN.v.eye(NN, 0, 0), Ye[1] = BN.v.eye(NN, 0, 1), Ye[2] = BN.v.eye(NN, 0, 2), Ye
      }
      getCameraFar() {
        return BN.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(NN) {
        null !== NN && (this.farSet = !0), this.pendingFar = NN, this.flushOwed()
      }
      turnCamera(NN, nN) {
        this.writeTurn({
          direction: [NN[0], NN[1], NN[2]],
          ms: nN
        })
      }
      writeTurn(NN) {
        const nN = this.deps.cmd();
        this.pendingTurn = nN && !(0, BN.Fe)(nN, 0, NN.direction, NN.ms) ? NN : void 0
      }
      clearPickupDelay(NN) {
        const nN = this.deps.cmd(),
          eN = se(NN);
        nN && eN !== BN.dd && (0, BN.Ge)(nN, 0, eN)
      }
      sendChat(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const eN = this.deps.sendCmd();
        return null !== eN && Be(eN, 0, je.c.Chat, (0, kN.e)((0, je.l)({
          tr: NN,
          Vr: nN
        })))
      }
      sendMessageToServer(NN, nN) {
        this.gameMessages.push(NN, nN)
      }
      predictedCells(NN, nN, eN, tN) {
        const ON = this.chunks,
          VN = [],
          uN = (NN, nN, eN, tN, ON) => {
            VN.push(NN, nN, eN, tN, this.tables.blockRootId(ON) === this.tables.blockRootId(tN) ? 0 : 1)
          },
          KN = ON.zf(NN, nN, eN),
          HN = Ge(KN);
        if (HN) {
          const [tN, VN, FN] = [NN - HN.x, nN - HN.y, eN - HN.z], fN = be[ON.zf(tN, VN, FN)], rN = null === fN || void 0 === fN ? void 0 : fN.positions.some((NN => NN.id === KN && NN.x === HN.x && NN.y === HN.y && NN.z === HN.z));
          for (const NN of (rN && fN ? fN : HN.main).positions) ON.zf(tN + NN.x, VN + NN.y, FN + NN.z) === NN.id && uN(tN + NN.x, VN + NN.y, FN + NN.z, 0, NN.id)
        }
        const FN = Ge(tN);
        if (FN)
          for (const rN of FN.main.positions) {
            const [tN, VN, KN] = [NN + rN.x - FN.x, nN + rN.y - FN.y, eN + rN.z - FN.z];
            uN(tN, VN, KN, rN.id, ON.zf(tN, VN, KN))
          } else uN(NN, nN, eN, tN, KN);
        const fN = this.tables;
        if ((0 !== fN.attachedTopOf(KN) || 0 !== fN.attachedTopOf(tN)) && ON.isLoaded(NN, nN + 1, eN)) {
          let HN = ON.zf(NN, nN + 1, eN);
          for (let tN = 0; tN < VN.length; tN += 5) VN[tN] === NN && VN[tN + 1] === nN + 1 && VN[tN + 2] === eN && (HN = VN[tN + 3]);
          const FN = this.attachedTopWrite(KN, tN, HN);
          void 0 !== FN && uN(NN, nN + 1, eN, FN, HN)
        }
        return VN
      }
      attachedTopWrite(NN, nN, eN) {
        const tN = this.tables,
          ON = tN.attachedTopOf(NN),
          VN = tN.attachedTopOf(nN),
          uN = 0 !== ON && 0 !== eN && tN.blockRootId(eN) === tN.blockRootId(ON);
        return 0 !== ON && 0 !== VN && tN.blockRootId(NN) === tN.blockRootId(nN) ? uN && eN !== VN ? VN : void 0 : 0 === VN || !uN && 0 !== eN ? uN ? 0 : void 0 : VN
      }
    }
    const ye = BN.tc + BN.uc * BN.Bc.BYTES,
      Ce = 2147483647,
      Me = new TextDecoder,
      De = new TextEncoder,
      pe = Object.freeze({
        nF: 0,
        mf: null,
        amountAddedToSlot: 0
      }),
      ve = new Proxy({}, {
        get: () => () => BN.qd
      });

    function Ie(NN) {
      return Number.isInteger(NN) && NN >= 0 && NN <= 65535
    }

    function Se(NN) {
      return Number.isInteger(NN) && NN >= 0 && NN <= 4294967295
    }
    class ke {
      constructor(NN) {
        this.deps = NN, this.rO = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(BN.uc), this.ids = new Uint16Array(BN.uc), this.amounts = new Uint16Array(BN.uc), this.attrRead = new Float64Array(BN.uc).fill(-1), this.stale = new Uint16Array(BN.uc), this.staleVersion = new Uint32Array(BN.uc), this.instances = new Uint32Array(BN.uc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(NN) {
        var nN;
        return Number.isInteger(NN) && NN >= 0 && NN < this.len && 0 !== this.ids[NN] && null !== (nN = this.facades[NN]) && void 0 !== nN ? nN : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const NN = [];
        for (let nN = 0; nN < Math.min(BN.Cd, this.len); nN++) NN.push(this.slot(nN));
        return NN
      }
      freeSlots() {
        let NN = 0;
        for (let nN = 0; nN < Math.min(BN.Cd - BN.h, this.len); nN++) 0 === this.ids[nN] && NN++;
        return NN
      }
      amountOf(NN) {
        let nN = 0;
        for (let tN = 0; tN < Math.min(BN.Cd, this.len); tN++) {
          const ON = this.slot(tN);
          var eN;
          if ((null === ON || void 0 === ON ? void 0 : ON.name) === NN) nN += null !== (eN = ON.amount) && void 0 !== eN ? eN : 1
        }
        return nN
      }
      instance(NN) {
        var nN;
        return null !== (nN = this.instances[NN]) && void 0 !== nN ? nN : 0
      }
      watch(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      touch() {
        this.version++
      }
      flush(NN) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const eN of [...this.listeners]) try {
            eN()
          } catch (nN) {
            NN(nN)
          }
        }
      }
      chestOpened(NN, nN, eN) {
        this.rO[0] = NN, this.rO[1] = nN, this.rO[2] = eN, this.version++
      }
      refresh() {
        const NN = this.deps.api.apiView,
          nN = BN.v.inventoryViewPtr(NN, 0),
          eN = BN.v.inventoryVersion(NN, 0),
          tN = BN.v.selectedSlot(NN, 0);
        tN !== this.selected && (this.selected = tN, this.version++);
        const ON = BN.v.slotIcon(NN, 0);
        if (ON !== this.slotIconId && (this.slotIconId = ON, this.iconChanged = !0), nN === this.viewPtr && eN === this.viewVersion) return;
        this.viewPtr = nN, this.viewVersion = eN;
        const VN = this.deps.api.memoryData(nN, ye, 4, "the inventory view"),
          uN = VN ? Math.min(VN.getUint32(0, !0), BN.uc) : 0;
        uN !== this.len && (this.len = uN, this.version++);
        let KN = 0;
        for (let HN = 0; HN < BN.uc; HN++) {
          const NN = BN.tc + HN * BN.Bc.BYTES,
            nN = null !== VN && HN < uN ? BN.Bc.item(VN, NN) : 0;
          if (0 === nN || null === VN) {
            0 !== this.ids[HN] && (this.ids[HN] = 0, this.attrRead[HN] = -1, this.instances[HN]++, this.version++);
            continue
          }
          const eN = BN.Bc.amount(VN, NN),
            tN = BN.Bc.attrVersion(VN, NN);
          nN === this.ids[HN] && eN === this.amounts[HN] || this.fill(HN, nN, eN), tN !== this.attrRead[HN] && (this.stale[KN] = HN, this.staleVersion[KN] = tN, KN++)
        }
        KN > 0 && this.fetchAttributes(KN)
      }
      fill(NN, nN, eN) {
        const {
          tables: tN
        } = this.deps, ON = nN !== this.ids[NN];
        let VN = this.facades[NN];
        VN || (VN = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[NN] = VN), ON && (VN.name = tN.nameOfId(nN), VN.typeObj = tN.itemType(nN), VN.attributes = {
          customAttributes: {}
        }, this.attrRead[NN] = -1, this.instances[NN]++), VN.amount = 0 === eN ? null : eN, this.ids[NN] = nN, this.amounts[NN] = eN, this.version++
      }
      fetchAttributes(NN) {
        const {
          api: nN,
          onError: eN
        } = this.deps, tN = nN.memoryView(Uint16Array, nN.scratch(), NN, "item_attributes_batch's slots");
        if (!tN) return void this.markRead(NN);
        tN.set(this.stale.subarray(0, NN));
        const ON = nN.queries.itemAttributesBatch(NN),
          VN = 4294967295 === ON ? null : nN.memoryData(nN.scratch(), ON, 4, "item_attributes_batch's answer");
        if (!VN) return void this.markRead(NN);
        const uN = new Uint8Array(VN.buffer, VN.byteOffset, ON);
        for (let HN = 0; HN + 8 <= ON;) {
          const NN = VN.getUint16(HN, !0),
            nN = VN.getUint32(HN + 4, !0),
            tN = uN.subarray(HN + 8, HN + 8 + nN);
          HN += 8 + (0, dN.He)(nN);
          const ON = this.facades[NN];
          if (ON && 0 !== this.ids[NN] && 0 !== nN) {
            try {
              ON.attributes = JSON.parse(Me.decode(tN))
            } catch (KN) {
              eN(KN)
            }
            this.version++
          }
        }
        this.markRead(NN)
      }
      markRead(NN) {
        for (let nN = 0; nN < NN; nN++) this.attrRead[this.stale[nN]] = this.staleVersion[nN]
      }
      swap(NN, nN) {
        return Ie(NN) && Ie(nN) && this.settle(this.queries().invSwap(NN, nN))
      }
      move(NN, nN, eN) {
        return Ie(NN) && Ie(nN) && Se(eN) && this.settle(this.queries().invMove(NN, nN, eN))
      }
      quickMove(NN, nN, eN, tN) {
        var ON, VN;
        if (!Ie(NN) || !Ie(nN) || !Ie(eN) || null !== tN && !Se(tN)) return null;
        const uN = this.queries().invQuickMove(NN, nN, eN, null === tN ? -1 : Math.min(tN, Ce)),
          KN = uN === BN.qd ? BN.Pb : null !== (ON = null === (VN = this.extras()) || void 0 === VN ? void 0 : VN[1]) && void 0 !== ON ? ON : BN.Pb;
        return this.settle(uN), KN === BN.Pb ? null : KN
      }
      remove(NN, nN, eN) {
        return Ie(NN) && Se(nN) && this.settle(this.queries().invRemove(NN, nN, eN ? 1 : 0))
      }
      selectSlot(NN) {
        return Ie(NN) && this.settle(this.queries().selectSlot(NN))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(NN, nN, eN) {
        if (!Ie(NN) || !Number.isInteger(nN)) return !1;
        const [tN, ON, VN] = eN;
        return this.settle(this.queries().invEnchant(NN, nN, Math.floor(tN), Math.floor(ON), Math.floor(VN)))
      }
      craft(NN, nN, eN) {
        let tN;
        try {
          tN = this.deps.tables.getItemId(NN)
        } catch {
          return pe
        }
        if (!Ie(nN) || null !== eN && (Number.isNaN(eN) || eN < 0)) return pe;
        const ON = null === eN || eN > Ce ? -1 : Math.floor(eN),
          VN = this.queries().craft(tN, nN, ON);
        let uN = pe;
        const KN = VN === BN.qd ? null : this.extras();
        if (KN) {
          const [NN, nN, eN] = KN;
          uN = {
            nF: NN,
            mf: nN === BN.Pb ? null : nN,
            amountAddedToSlot: eN
          }
        }
        return this.settle(VN), uN
      }
      salvage(NN, nN, eN) {
        let tN;
        try {
          tN = this.deps.tables.getItemId(nN)
        } catch {
          return !1
        }
        return Ie(NN) && Number.isInteger(eN) && this.settle(this.queries().salvage(NN, tN, Math.max(Math.min(eN, Ce), -Ce)))
      }
      craftingView(NN, nN, eN) {
        var tN;
        if (this.stopped) return null;
        const {
          api: ON,
          onError: VN
        } = this.deps, uN = NN ? De.encode(NN) : null;
        if (null !== uN) {
          if (uN.length > 1024) return VN(new Error(`The crafting station ${NN}'s name is over 1024 bytes`)), null;
          const nN = ON.memoryView(Uint8Array, ON.scratch(), uN.length, "crafting_view's station");
          if (!nN) return null;
          nN.set(uN)
        }
        const KN = Ie(nN) && Ie(eN),
          HN = ON.queries.craftingView(null !== (tN = null === uN || void 0 === uN ? void 0 : uN.length) && void 0 !== tN ? tN : 0, KN ? nN : 0, KN ? eN : 0);
        return HN < BN.nb.BYTES ? (ON.reportCorruption(`crafting_view's answer of ${HN} bytes`), null) : ON.memoryData(ON.scratch(), HN, 1, "crafting_view's answer")
      }
      queries() {
        var NN, nN;
        return !1 === (null === (NN = (nN = this.deps).beforeOp) || void 0 === NN ? void 0 : NN.call(nN)) ? (this.stopped = !0, ve) : this.deps.api.queries
      }
      extras() {
        const {
          api: NN
        } = this.deps;
        return NN.memoryView(Uint32Array, NN.scratch(), 3, "a sync query's extra words")
      }
      settle(NN) {
        if (NN === BN.nd)(0, Le.b)();
        else if (NN !== BN.qd) {
          const nN = this.deps.cmd();
          nN && function(NN, nN, eN) {
            return (0, Le.b)(), (0, BN.lg)(NN, nN, eN)
          }(nN, 0, NN) || this.deps.onError(new Error(`Sync op ${NN}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), NN !== BN.qd
      }
    }
    const Ue = 1 / .6,
      Qe = [0, 1, 0],
      le = [0, 0, 0],
      xe = new Uint8Array(0),
      ae = 1.2 * gn.d.Rh,
      Pe = new TextEncoder,
      Ee = [0, 0, 0],
      me = [0, 0, 0],
      We = new Map;

    function ze(NN) {
      let nN = We.get(NN);
      return nN || (We.size >= 64 && We.clear(), nN = Pe.encode(`{"emitRate":${NN}}`), We.set(NN, nN)), nN
    }

    function qe(NN) {
      return Number.isFinite(NN) && NN > 0 ? NN : 0
    }

    function Ae(NN, nN) {
      for (let eN = 0; eN < 3; eN++) {
        const tN = Math.abs(nN[eN]);
        Ee[eN] = NN[eN] - tN, me[eN] = 2 * tN
      }
      return Number.isFinite(Ee[0] + Ee[1] + Ee[2] + me[0] + me[1] + me[2])
    }

    function Nt(NN, nN) {
      return "pos1" === NN || "pos2" === NN ? void 0 : nN
    }

    function nt(NN, nN, eN) {
      return NN.length > BN.Rd.MaxOpts ? (eN(new Error(`${nN}'s particle opts are over ${BN.Rd.MaxOpts} bytes of JSON`)), null) : NN
    }
    const et = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class tt {
      constructor(NN) {
        this.deps = NN, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(NN, nN) {
        var eN;
        const tN = this.sink(),
          ON = null !== (eN = nN.half) && void 0 !== eN ? eN : le;
        if (!tN || this.live >= BN.Rd.MaxLiveKeys || this.nextKey > BN.Rd.MaxKey || !Ae(nN.pos, ON)) return et;
        const VN = this.nextKey,
          uN = nt(function(NN) {
            var nN, eN, tN;
            const ON = JSON.stringify({
              texture: "string" === typeof NN.texture ? NN.texture : "smokePuff",
              capacity: NN.capacity,
              minLifeTime: NN.minLifeTime,
              maxLifeTime: NN.maxLifeTime,
              minSize: NN.minSize,
              maxSize: NN.maxSize,
              minEmitPower: NN.minEmitPower,
              maxEmitPower: NN.maxEmitPower,
              emitRate: qe(NN.emitRate),
              gravity: null !== (nN = NN.gravity) && void 0 !== nN ? nN : le,
              dir1: null !== (eN = NN.dir1) && void 0 !== eN ? eN : Qe,
              dir2: null !== (tN = NN.dir2) && void 0 !== tN ? tN : Qe,
              colorGradients: NN.colorGradients,
              blendMode: NN.blendMode
            });
            return Pe.encode(ON)
          }(NN), "createParticles", this.deps.onError),
          KN = NN.isLocal ? BN.Rd.Local : 0;
        return uN && (0, BN.rf)(tN, 0, VN, 0, BN.Rd.PresetNone, KN, Ee, me, uN) ? (this.nextKey++, this.live++, this.started = !0, new Ot(this, this.session, VN, NN, ON)) : et
      }
      playEffect(NN) {
        const nN = this.sink(),
          {
            pos1: eN,
            pos2: tN
          } = NN;
        if (!nN || !eN || !tN) return;
        for (let VN = 0; VN < 3; VN++) Ee[VN] = Math.min(eN[VN], tN[VN]), me[VN] = Math.abs(tN[VN] - eN[VN]);
        if (!Number.isFinite(Ee[0] + Ee[1] + Ee[2] + me[0] + me[1] + me[2])) return;
        const ON = nt(Pe.encode(JSON.stringify(NN, Nt)), "playParticleEffect", this.deps.onError);
        ON && (0, BN.jf)(nN, 0, 0, BN.Rd.PresetNone, BN.Rd.HasBox, 0, Ee, me, ON)
      }
      burstPreset(NN, nN, eN) {
        const tN = this.sink(),
          ON = Math.min(Math.floor(eN), BN.Rd.MaxBurst);
        if (!tN || !Object.hasOwn(BN.gc, NN) || !(ON > 0)) return;
        const VN = ae;
        for (let uN = 0; uN < 3; uN++) Ee[uN] = nN[uN] - VN / 2, me[uN] = VN;
        Number.isFinite(Ee[0] + Ee[1] + Ee[2]) && (0, BN.jf)(tN, 0, 0, BN.gc[NN], BN.Rd.HasBox, ON, Ee, me, xe)
      }
      sessionEnded() {
        this.session++;
        const NN = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !NN || (0, BN.sf)(NN, 0)
      }
      isSession(NN) {
        return NN === this.session
      }
      sinkFor(NN) {
        return this.isSession(NN) ? this.deps.cmd() : null
      }
      stop(NN, nN) {
        const eN = this.sinkFor(NN);
        eN && (0, BN.tf)(eN, 0, nN) && this.live--
      }
    }
    class Ot {
      constructor(NN, nN, eN, tN, ON) {
        this.owner = NN, this.session = nN, this.key = eN, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(ON[0]), Math.abs(ON[1]), Math.abs(ON[2])], this.rate = qe(tN.emitRate), this.emitted = this.rate > 0;
        const VN = tN.maxLifeTime * Ue * 1e3 + 250;
        this.stopDelayMs = VN >= 0 ? Math.min(VN, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(NN, nN) {
        const eN = this.sink();
        if (eN) {
          if (nN)
            for (let NN = 0; NN < 3; NN++) this.half[NN] = Math.abs(nN[NN]);
          Ae(NN, this.half) && (0, BN.vf)(eN, 0, this.key, BN.Rd.HasBox, Ee, me, xe)
        }
      }
      setEmitRate(NN) {
        const nN = this.sink(),
          eN = qe(NN);
        nN && eN !== this.rate && (0, BN.vf)(nN, 0, this.key, 0, le, le, ze(eN)) && (this.rate = eN, this.emitted ||= eN > 0)
      }
      emit(NN) {
        const nN = this.sink(),
          eN = Math.min(Math.floor(NN), BN.Rd.MaxBurst);
        nN && eN > 0 && (0, BN.jf)(nN, 0, this.key, BN.Rd.PresetNone, 0, eN, le, le, xe) && (this.emitted = !0)
      }
      emitPoints(NN, nN, eN) {
        const tN = this.sink(),
          ON = Math.min(Math.floor(eN), BN.Rd.MaxPoints, Math.floor(nN.length / 4));
        if (!tN || !(ON > 0) || !Number.isFinite(NN[0] + NN[1] + NN[2])) return;
        const VN = new Uint8Array(nN.buffer, nN.byteOffset, ON * BN.Rd.PointBytes);
        (0, BN.nf)(tN, 0, this.key, ON, NN, VN) && (this.emitted = !0)
      }
      setDirections(NN, nN) {
        const eN = this.sink();
        if (!eN || !Number.isFinite(NN[0] + NN[1] + NN[2] + nN[0] + nN[1] + nN[2])) return;
        const tN = Pe.encode(JSON.stringify({
          dir1: [NN[0], NN[1], NN[2]],
          dir2: [nN[0], nN[1], nN[2]]
        }));
        (0, BN.vf)(eN, 0, this.key, 0, le, le, tN)
      }
      stop() {
        const NN = this.sink();
        this.stopped = !0, NN && (this.emitted ? (this.rate > 0 && (0, BN.vf)(NN, 0, this.key, 0, le, le, ze(0)), setTimeout((() => {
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
    const Vt = ue.q,
      ut = new TextDecoder;

    function Kt(NN, nN) {
      const {
        serverIds: eN,
        kinds: tN
      } = NN;
      let ON = 0;
      for (let VN = 0; VN < eN.length; VN++) {
        const NN = eN[VN];
        if (NN !== BN.dd && !gN(tN[VN])) {
          if (ON === nN.length) {
            const NN = new Int32Array(Math.max(64, 2 * ON));
            NN.set(nN), nN = NN
          }
          nN[ON++] = NN
        }
      }
      return {
        ids: nN,
        count: ON
      }
    }

    function Ht(NN, nN) {
      return NN.length >= nN ? NN : new Int32Array(Math.max(nN, 2 * NN.length))
    }

    function Ft(NN, nN, eN, tN) {
      for (let ON = 0; ON < eN; ON += 4096) {
        const VN = Math.min(4096, eN - ON),
          uN = NN.memoryView(Int32Array, NN.scratch(), VN, "entity_info_batch's ids");
        if (!uN) return !1;
        uN.set(nN.subarray(ON, ON + VN));
        const KN = NN.queries.entityInfoBatch(VN),
          HN = 4294967295 === KN ? null : NN.memoryData(NN.scratch(), KN, 4, "entity_info_batch's records");
        if (!HN) return !1;
        for (let NN = 0; NN + BN.Xb.BYTES <= KN;) {
          const nN = BN.Xb.len(HN, NN);
          tN(BN.Xb.serverId(HN, NN), ft(HN, NN, nN)), NN += BN.Xb.BYTES + (0, dN.He)(nN)
        }
      }
      return !0
    }

    function ft(NN, nN, eN) {
      var tN, ON, VN;
      const uN = BN.Xb.kind(NN, nN),
        KN = 0 === uN ? null : JN(uN);
      if (null === KN) return null;
      const HN = BN.Xb.variation(NN, nN),
        FN = BN.Xb.pose(NN, nN),
        fN = BN.Xb.meta(NN, nN),
        rN = BN.Xb.mesh(NN, nN),
        dN = 0 !== (BN.Xb.flags(NN, nN) & BN.Ub.HasOpts),
        LN = Vt[KN];
      return Object.freeze({
        type: KN,
        variation: HN === BN.kd ? void 0 : null !== (tN = null !== (ON = null === LN || void 0 === LN ? void 0 : LN[HN]) && void 0 !== ON ? ON : null === LN || void 0 === LN ? void 0 : LN[0]) && void 0 !== tN ? tN : "default",
        pose: FN === BN.pc ? void 0 : null !== (VN = BN.Jb[FN]) && void 0 !== VN ? VN : BN.Jb[0],
        metaInfo: fN === BN.pc ? void 0 : BN.Tc[fN],
        meshKind: rN === BN.pc ? void 0 : BN.Qc[rN],
        meshOpts: dN ? ut.decode(new Uint8Array(NN.buffer, NN.byteOffset + nN + BN.Xb.BYTES, eN)) : void 0
      })
    }
    const rt = 1,
      dt = 2;
    class Lt {
      constructor(NN) {
        this.deps = NN, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(NN, nN) {
        this.wanted = nN ? this.wanted | NN : this.wanted & ~NN;
        const eN = 0 !== this.wanted;
        if (eN === this.held) return;
        const tN = this.deps.cmd();
        null !== tN ? (0, BN.sg)(tN, 0, eN ? 1 : 0) ? (this.held = eN, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Bt {
      constructor(NN) {
        this.deps = NN, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(NN) {
        var nN;
        return this.complete || this.fill(), null !== (nN = this.entries.get("string" === typeof NN ? NN : String(NN))) && void 0 !== nN ? nN : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(NN) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const NN = new Int32Array(2 * this.pending.length);
            NN.set(this.pending), this.pending = NN
          }
          this.pending[this.pendingCount++] = NN
        }
      }
      removed(NN) {
        this.entries.size > 0 && this.entries.delete(String(NN))
      }
      refresh() {
        const NN = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (NN > 0 && this.complete) {
          const {
            api: nN
          } = this.deps;
          let eN = 0;
          const tN = this.ids = Ht(this.ids, NN);
          for (let ON = 0; ON < NN; ON++) {
            const NN = this.pending[ON],
              VN = nN.indexById.get(NN);
            void 0 === VN || gN(nN.kinds[VN]) ? this.entries.delete(String(NN)) : tN[eN++] = NN
          }
          eN > 0 && !this.batch(tN, eN) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(rt, !1)
      }
      fill() {
        const {
          api: NN
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: NN
          } = this.deps, nN = NN.on;
          NN.want(rt, !0), !nN && NN.on && (this.refill = this.midFrame)
        }
        const {
          ids: nN,
          count: eN
        } = Kt(NN, this.ids);
        this.ids = nN, eN > 0 && !this.batch(nN, eN) && (this.refill = !0)
      }
      batch(NN, nN) {
        return Ft(this.deps.api, NN, nN, ((NN, nN) => {
          null === nN ? this.entries.delete(String(NN)) : this.entries.set(String(NN), nN)
        }))
      }
    }
    var jt = eN(7217);

    function Tt(NN) {
      if ("message" !== NN.type || NN.tr !== jt.uc.NewClientOptions || NN.payloadKind !== dN.kc.Msgpack) return null;
      const nN = (0, kN.c)(NN.payload);
      if (null === nN || "object" !== typeof nN || Array.isArray(nN)) throw new Error("NewClientOptions whose body isn't an object of options");
      return nN
    }
    var ht = eN(772),
      Rt = eN(40834);

    function Xt(NN, nN, eN, tN, ON, VN, KN) {
      var HN, FN, fN;
      switch (NN) {
        case BN.re.ToggleMenu: {
          const NN = BN.I[nN];
          uN.k.dr("toggleMenu", void 0 === NN ? "inventory" : `inventory|${NN}`);
          break
        }
        case BN.re.EditBoard:
          uN.k.dr("EditBoard", {
            pos: 0 === nN ? null : eN
          });
          break;
        case BN.re.EditCodeBlock:
        case BN.re.ViewCodeBlock:
          uN.k.dr("EditCodeBlock", {
            pos: eN,
            canChangePos: NN === BN.re.EditCodeBlock,
            source: "code_block"
          });
          break;
        case BN.re.EditCustomLobbyBlock:
          uN.k.dr("EditCustomLobbyBlock", {
            pos: eN
          });
          break;
        case BN.re.OpenIronChest:
          uN.k.dr("OpenIronChest", {
            pos: eN
          });
          break;
        case BN.re.EditNameTag:
          uN.k.dr("EditNameTag", null !== (HN = null === (FN = ON.held()) || void 0 === FN || null === (fN = FN.attributes.customAttributes) || void 0 === fN ? void 0 : fN.text) && void 0 !== HN ? HN : "");
          break;
        case BN.re.EditBook: {
          var rN, dN, jN;
          const NN = null === (rN = ON.held()) || void 0 === rN ? void 0 : rN.attributes;
          uN.k.dr("EditBook", {
            pages: (0, ht.N)(null === NN || void 0 === NN || null === (dN = NN.customAttributes) || void 0 === dN ? void 0 : dN.pages),
            title: null !== (jN = null === NN || void 0 === NN ? void 0 : NN.customDisplayName) && void 0 !== jN ? jN : "Title",
            isPublished: !(null === NN || void 0 === NN || !NN.customDescription)
          });
          break
        }
        case BN.re.CantChangeBlock:
          ! function(NN, nN) {
            const eN = nN.getClientOption("cantChangeError"),
              tN = nN.getClientOption(NN ? "cantBuildError" : "cantBreakError"),
              ON = NN ? eN : tN;
            (nN.getClientOption("canChange") || ON || "You cannot modify this block" !== eN) && uN.k.dr("showBottomMessage", {
              message: tN || eN,
              type: "Error"
            })
          }(1 === nN, VN);
          break;
        case BN.re.MiddleBarStart:
          uN.k.dr("middleScreenBarInitiate", {
            duration: tN,
            dt: 1 === eN[0],
            horizBarRemOffset: nN
          });
          break;
        case BN.re.MiddleBarStop:
          uN.k.dr("middleScreenBarRemove");
          break;
        case BN.re.Hitmarker:
          uN.k.dr("localGunHitmarker", {
            hN: 1 === nN
          });
          break;
        case BN.re.ShotsLeft:
          uN.k.dr("localPlayerNewShotsLeft", tN);
          break;
        case BN.re.AimingOverlay:
          uN.k.dr("aimingOverlay", 3 === (3 & nN) ? "sniper" : "none");
          break;
        case BN.re.BottomMessage:
          uN.k.dr("showBottomMessage", JSON.parse(KN()));
          break;
        case BN.re.Crosshair:
          ON.inaccuracy = (0, UN.f)(tN), (0, Rt.e)().crosshairAccuracy(ON.inaccuracy);
          break;
        case BN.re.ChargeStage:
          break;
        case BN.re.EmoteWheelClose:
          uN.k.dr("requestEmoteWheelClose");
          break;
        case BN.re.BlockMined:
          uN.k.dr("localBlockMined");
          break;
        default:
          throw new LN.b(`UiEvent of no kind: what ${NN}`)
      }
    }
    var Yt = eN(42214),
      gt = eN(37414),
      Jt = eN(2482),
      it = eN(40939),
      wt = eN(37438),
      Zt = eN(7204);
    const bt = 10,
      Gt = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      st = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      ct = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function ot(NN, nN) {
      let eN, tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const VN = () => (eN = (0, Jt.k)(eN, nN()), eN);
      return {
        current: VN,
        watch(nN) {
          const eN = () => {
              nN(VN())
            },
            uN = [NN.watch(eN)];
          return null !== tN && uN.push((0, Jt.n)((NN => {
            NN.some(tN) && eN()
          }))), null !== ON && uN.push(ON(eN)), () => {
            for (const NN of uN) NN()
          }
        }
      }
    }

    function yt(NN) {
      return NN && {
        name: NN.name,
        amount: NN.amount,
        attributes: NN.attributes
      }
    }
    const Ct = new WeakMap;

    function Mt(NN) {
      let nN = Ct.get(NN);
      return void 0 === nN && (nN = (0, wt.creativeItemIds)().map((nN => ({
        name: NN.nameOfId(nN),
        amount: NN.isStackableId(nN) ? 1 : null,
        attributes: (0, Yt.b)("Gun" === (0, wt.itemTypeOf)(nN) ? {
          type: "Gun",
          clipSize: (0, wt.clipSizeOf)(nN)
        } : void 0)
      }))), Ct.set(NN, nN)), nN
    }

    function Dt(NN, nN, eN, tN) {
      const ON = nN => (NN.flush(tN), nN),
        VN = eN => {
          var tN, ON, VN, uN, KN, HN, FN;
          const fN = NN.slot(eN);
          if (!fN) return null;
          const {
            rootName: rN,
            metaStr: dN
          } = nN.getMetaInfo(fN.name);
          return {
            name: fN.name,
            amount: fN.amount,
            attributes: fN.attributes,
            instance: NN.instance(eN),
            displayName: null !== (tN = fN.attributes.customDisplayName) && void 0 !== tN ? tN : nN.getDisplayName(rN),
            requiresAmmo: "RequiresAmmo" === dN,
            clipSize: null !== (ON = null !== (VN = null === (uN = fN.attributes.customAttributes) || void 0 === uN || null === (KN = uN.gunStats) || void 0 === KN ? void 0 : KN.clipSize) && void 0 !== VN ? VN : null === (HN = nN.getGunStats(rN)) || void 0 === HN ? void 0 : HN.clipSize) && void 0 !== ON ? ON : null === (FN = fN.typeObj) || void 0 === FN ? void 0 : FN.clipSize
          }
        },
        KN = function(NN, nN) {
          let eN = null,
            tN = {
              focus: null,
              recipes: [],
              detail: null
            },
            ON = -1;
          const VN = new Set;
          return {
            read() {
              var VN, uN;
              if (null === eN) return null !== tN.focus && (tN = {
                ...tN,
                focus: null
              }), tN;
              if (tN.focus === eN && ON === NN.changes) return tN;
              if (ON = NN.changes, 0 === NN.length) return tN = {
                focus: eN,
                recipes: [],
                detail: null
              }, tN;
              let KN = 0;
              if (null !== eN.recipe) try {
                KN = nN.getItemId(eN.recipe.name)
              } catch {}
              const HN = NN.craftingView(eN.station, KN, null !== (VN = null === (uN = eN.recipe) || void 0 === uN ? void 0 : uN.NF) && void 0 !== VN ? VN : 0);
              return tN = null === HN ? {
                focus: eN,
                recipes: [],
                detail: null
              } : function(NN, nN, eN) {
                let tN = BN.nb.BYTES;
                const ON = [];
                for (let fN = BN.nb.recipes(NN, 0); fN > 0; fN--) {
                  const eN = BN.hb.flags(NN, tN),
                    VN = {
                      name: nN.nameOfId(BN.hb.item(NN, tN)),
                      NF: BN.hb.recipe(NN, tN),
                      requires: [],
                      produces: BN.hb.produces(NN, tN),
                      haveIngredients: 0 !== (eN & BN.gb.HaveIngredients),
                      listed: 0 !== (eN & BN.gb.Listed)
                    };
                  let uN = BN.hb.requires(NN, tN);
                  for (tN += BN.hb.BYTES; uN > 0; uN--) {
                    const eN = BN.jb.items(NN, tN);
                    VN.requires.push({
                      items: It(NN, tN + BN.jb.BYTES, eN, nN),
                      amt: BN.jb.amount(NN, tN)
                    }), tN += BN.jb.BYTES + 2 * eN
                  }
                  ON.push(VN)
                }
                const VN = BN.nb.flags(NN, 0);
                if (null === eN.recipe || 0 === (VN & BN.lb.Detail)) return {
                  focus: eN,
                  recipes: ON,
                  detail: null
                };
                const uN = {},
                  KN = {};
                for (let fN = BN.nb.ingredients(NN, 0); fN > 0; fN--) {
                  const eN = BN.cb.item(NN, tN),
                    ON = BN.cb.from(NN, tN),
                    VN = BN.cb.amount(NN, tN);
                  tN += BN.cb.BYTES;
                  const HN = ON === BN.F ? null : It(NN, tN, ON, nN);
                  if (null !== HN && (tN += 2 * ON), 0 === eN) continue;
                  const FN = nN.nameOfId(eN);
                  uN[FN] = VN, null !== HN && (KN[FN] = HN)
                }
                const {
                  name: HN,
                  NF: FN
                } = eN.recipe;
                return {
                  focus: eN,
                  recipes: ON,
                  detail: {
                    name: HN,
                    NF: FN,
                    craftAllTimes: BN.nb.craftAllTimes(NN, 0),
                    roomForOne: 0 !== (VN & BN.lb.RoomForOne),
                    resultStackable: Boolean(nN.getItemStat(HN, "stackable")),
                    amounts: uN,
                    ingredientsCraftedFrom: KN
                  }
                }
              }(HN, nN, eN), tN
            },
            setFocus(NN) {
              eN = NN;
              for (const nN of [...VN]) nN()
            },
            watchFocus: NN => (VN.add(NN), () => {
              VN.delete(NN)
            })
          }
        }(NN, nN);
      return {
        states: {
          inventory: ot(NN, (() => {
            const eN = NN.length;
            if (0 === eN) return Gt;
            const tN = [];
            for (let nN = 0; nN < BN.Cd; nN++) tN.push(yt(NN.slot(nN)));
            const ON = NN.slotIcon,
              VN = tN[NN.selectedSlot];
            0 !== ON && VN && (tN[NN.selectedSlot] = {
              ...VN,
              icon: nN.nameOfId(ON)
            });
            const uN = !0 === nN.getClientOption("creative");
            let KN = [],
              HN = null;
            if (eN > BN.Cd) {
              for (let nN = BN.Cd; nN < eN; nN++) KN.push(yt(NN.slot(nN)));
              HN = {
                type: null,
                pos: [...NN.rO],
                numSlots: eN - BN.Cd,
                ironChest: null
              }
            } else uN && (KN = Mt(nN));
            return {
              player: tN,
              chestOrCreative: KN,
              chest: HN,
              creative: uN,
              selectedSlot: NN.selectedSlot,
              freeSlots: NN.freeSlots()
            }
          }), (0, Jt.g)("creative")),
          hotbar: ot(NN, (() => {
            if (0 === NN.length) return st;
            const nN = [];
            for (let NN = 0; NN < bt; NN++) nN.push(VN(NN));
            return {
              items: nN,
              ammo: NN.amountOf("Ammo"),
              selectedSlot: NN.selectedSlot
            }
          }), (0, Jt.f)("DisplayName", "GunStats")),
          crafting: ot(NN, KN.read, null, KN.watchFocus),
          heldItemAim: ot(NN, (() => {
            var nN;
            if (!eN()) return ct;
            const tN = null === (nN = NN.held()) || void 0 === nN ? void 0 : nN.typeObj,
              ON = "Gun" === (null === tN || void 0 === tN ? void 0 : tN.type);
            return {
              gun: ON,
              aimable: ON || !0 === (null === tN || void 0 === tN ? void 0 : tN.showsAimingUi),
              chargeName: "Chargeable" === (null === tN || void 0 === tN ? void 0 : tN.type) ? tN.name : null
            }
          }), null, (NN => function(NN, nN) {
            let eN = NN();
            return (0, Zt.u)((() => {
              const tN = NN();
              tN !== eN && (eN = tN, nN(tN))
            }))
          }(eN, NN)))
        },
        events: {
          hotbarSlotRequested: (0, Jt.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, Jt.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, Jt.b)("numkeyPressed"),
          inventoryDropRequested: (0, Jt.b)("DropInvenItem"),
          chestToggled: (0, Jt.b)("chestToggleFromServer"),
          chestRefreshed: (0, Jt.b)("chestRefreshedFromServer", vt),
          inventorySynced: (0, Jt.b)("syncedInvenFromServer", vt),
          enchantingTableOpened: (0, Jt.b)("enchantingTable", (NN => {
            let {
              position: eN,
              zf: tN
            } = NN;
            return {
              position: [...eN],
              blockName: nN.getMetaInfo(tN).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(nN) {
            NN.selectSlot(nN), NN.flush(tN)
          },
          removeInventoryItem(nN) {
            let {
              slot: eN,
              amount: tN,
              drop: VN
            } = nN;
            return ON(NN.remove(eN, tN, VN))
          },
          swapInventorySlots(nN) {
            let {
              a: eN,
              b: tN
            } = nN;
            return ON(NN.swap(eN, tN))
          },
          moveInventoryItem(nN) {
            let {
              from: eN,
              to: tN,
              amount: VN
            } = nN;
            return ON(NN.move(eN, tN, VN))
          },
          quickMoveInventoryItem(nN) {
            let {
              slot: eN,
              start: tN,
              end: VN,
              amount: uN
            } = nN;
            return ON(NN.quickMove(eN, tN, VN, uN))
          },
          closeChest() {
            NN.closeChest(), NN.flush(tN), uN.k.dr("chestClosedByPlayer")
          },
          focusCrafting(NN) {
            KN.setFocus(NN)
          },
          craftRecipe(nN) {
            let {
              name: eN,
              NF: tN,
              times: VN
            } = nN;
            return ON(NN.craft(eN, tN, VN))
          },
          salvageItem(nN) {
            let {
              slot: eN,
              name: tN,
              amount: VN
            } = nN;
            return ON(NN.salvage(eN, tN, VN))
          },
          enchantItem(nN) {
            let {
              slot: eN,
              level: tN,
              tablePos: ON
            } = nN;
            NN.enchant(eN, tN, ON)
          }
        },
        queries: {
          enchantingOffer(eN) {
            let {
              slot: tN,
              blockName: ON
            } = eN;
            return function(NN, nN, eN, tN) {
              const ON = NN.slot(eN);
              if (!ON || !nN.getClientOption("canCraft") || !(0, gt.p)(tN) || (0, gt.l)(ON.attributes)) return pt;
              const VN = (0, wt.enchantmentPerksOf)(nN.getItemId(ON.name));
              if (0 === VN.length) return pt;
              const uN = [];
              for (let KN = 0; KN < it.f; KN++) {
                const {
                  commonProb: NN,
                  uncommonProb: nN,
                  rareProb: eN,
                  epicProb: ON,
                  legendaryProb: VN,
                  level: HN
                } = (0, gt.h)(tN, KN);
                uN.push({
                  level: HN,
                  odds: [NN, nN, eN, ON, VN].map((NN => 100 * NN))
                })
              }
              return {
                perks: [...VN],
                options: uN
              }
            }(NN, nN, tN, ON)
          }
        }
      }
    }
    const pt = Object.freeze({
      perks: [],
      options: []
    });

    function vt() {
      return null
    }

    function It(NN, nN, eN, tN) {
      const ON = [];
      for (let VN = 0; VN < eN; VN++) {
        const eN = NN.getUint16(nN + 2 * VN, !0);
        0 !== eN && ON.push(tN.nameOfId(eN))
      }
      return ON
    }
    class St {
      constructor(NN) {
        this.api = NN, this.positions = new Map, this.targeted = {
          EnN: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          ZT: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(NN) {
        let nN = this.positions.get(NN);
        return nN || (this.api.checkValid(NN) || this.api.isLocal(NN) ? (nN = [NaN, NaN, NaN], this.api.readPosition(NN, nN), this.positions.set(NN, nN), nN) : null)
      }
      atN() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [nN, eN] of this.positions) this.api.readPosition(nN, eN) || this.api.checkValid(nN) || this.api.isLocal(nN) || this.positions.delete(nN);
        const NN = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (BN.v.playerFlags(NN, 0) & BN.Td.Breaking) && BN.v.breakingProgress(NN, 0) >= 0, this.isBreaking)
          for (let nN = 0; nN < 3; nN++) this.breaking[nN] = BN.v.breakingPos(NN, 0, nN)
      }
      refreshTarget() {
        const NN = this.api.apiView,
          nN = BN.v.targetBlockId(NN, 0);
        if (this.hasTarget = nN !== BN.hd, this.hasTarget) {
          const eN = this.targeted;
          eN.EnN = nN;
          for (let nN = 0; nN < 3; nN++) eN.position[nN] = BN.v.targetBlock(NN, 0, nN), eN.normal[nN] = BN.v.targetNormal(NN, 0, nN), eN.ZT[nN] = BN.v.targetAdjacent(NN, 0, nN)
        }
      }
      despawned(NN) {
        const nN = this.positions.get(NN);
        nN && !this.api.isLocal(NN) && (nN.fill(NaN), this.positions.delete(NN))
      }
    }
    var kt = eN(45378),
      Ut = eN(45358),
      Qt = eN(40288),
      lt = eN(40394);
    const xt = 1,
      Pt = 2;
    class Et {
      constructor() {
        this.game = new lt.f, this.client = new lt.f, this.held = 0, this.movesFly = null
      }
      setGame(NN) {
        if (null === NN || "object" !== typeof NN) return !1;
        const {
          key: nN,
          value: eN
        } = NN;
        return "string" === typeof nN && (this.game.setBooleanType(nN, Boolean(eN)), !0)
      }
      setClient(NN, nN) {
        this.client.setBooleanType(NN, nN)
      }
      clearGame() {
        this.game = new lt.f, this.movesFly = null
      }
      setMovesFly(NN) {
        this.movesFly = NN
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? xt : 0) | (this.client._getTotalBooleanVal() ? Pt : 0)
      }
      write(NN) {
        const nN = this.perms(),
          {
            movesFly: eN
          } = this;
        if (nN === this.held && null === eN) return !0;
        let tN = BN._b.Keep;
        return null !== eN && (tN = eN ? BN._b.On : BN._b.Off), !(!NN || !(0, BN.Oe)(NN, 0, tN, nN, eN ? 1 : 0)) && (this.held = nN, this.movesFly = null, !0)
      }
    }
    var mt = eN(45500);
    class Wt {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = NN, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: KN.b,
          get y() {
            return nN()
          }
        }
      }
      get hasView() {
        const NN = this.api.apiView,
          nN = BN.v.viewProj;
        return 0 !== nN(NN, 0, 3) || 0 !== nN(NN, 0, 7) || 0 !== nN(NN, 0, 11) || 0 !== nN(NN, 0, 15)
      }
      get cameraPosition() {
        const NN = this.api.apiView,
          {
            eye: nN
          } = this;
        for (let eN = 0; eN < 3; eN++) nN[eN] = BN.v.eye(NN, 0, eN);
        return nN
      }
      get cameraDirection() {
        const NN = this.api.apiView,
          nN = BN.v.viewProj,
          eN = nN(NN, 0, 3),
          tN = nN(NN, 0, 7),
          ON = nN(NN, 0, 11),
          VN = Math.hypot(eN, tN, ON),
          {
            forward: uN
          } = this;
        return VN > 0 && (uN[0] = eN / VN, uN[1] = tN / VN, uN[2] = ON / VN), uN
      }
      get cameraHeading() {
        return BN.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return BN.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return BN.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return BN.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(NN) {
        return this.screenPos(NN, !0)
      }
      screenPos(NN, nN) {
        this.clip(NN, nN);
        const {
          clipX: eN,
          clipY: tN,
          clipW: ON
        } = this;
        if (ON > 0) {
          const NN = eN / ON * 50,
            nN = -tN / ON * 50;
          return Math.abs(NN) <= this.screenBandPct.x && Math.abs(nN) <= this.screenBandPct.y ? {
            x: 50 + NN,
            y: 50 + nN
          } : this.clampToBand(NN, nN)
        }
        const VN = this.cameraPosition,
          uN = Math.hypot(NN[0] - VN[0], NN[1] - VN[1], NN[2] - VN[2]),
          KN = this.api.apiView,
          HN = BN.v.viewProj,
          FN = uN > 0 ? eN / uN : 0,
          fN = uN > 0 ? -tN / uN : 0,
          rN = Math.hypot(HN(KN, 0, 1), HN(KN, 0, 5), HN(KN, 0, 9)),
          dN = FN / Math.hypot(HN(KN, 0, 0), HN(KN, 0, 4), HN(KN, 0, 8)),
          LN = fN / rN,
          jN = !(Math.abs(dN) >= .001 || Math.abs(LN) >= .001);
        return this.clampToBand(FN, jN ? -(rN || 1) : fN)
      }
      projectDirectionToScreenPos(NN) {
        if (!this.hasView) return;
        const nN = this.cameraPosition,
          eN = this.along;
        for (let tN = 0; tN < 3; tN++) eN[tN] = nN[tN] + 10 * NN[tN];
        return this.screenPos(eN, !1)
      }
      projectWorldPosToViewport(NN) {
        this.clip(NN, !0);
        const {
          clipX: nN,
          clipY: eN,
          clipW: tN
        } = this;
        return tN > 0 ? {
          x: 50 + nN / tN * 50,
          y: 50 - eN / tN * 50
        } : null
      }
      clip(NN, nN) {
        nN && (0, mt.e)();
        const eN = this.api.apiView,
          tN = NN[0] - BN.v.origin(eN, 0, 0),
          ON = NN[1] - BN.v.origin(eN, 0, 1),
          VN = NN[2] - BN.v.origin(eN, 0, 2),
          uN = BN.v.viewProj;
        this.clipX = uN(eN, 0, 0) * tN + uN(eN, 0, 4) * ON + uN(eN, 0, 8) * VN + uN(eN, 0, 12), this.clipY = uN(eN, 0, 1) * tN + uN(eN, 0, 5) * ON + uN(eN, 0, 9) * VN + uN(eN, 0, 13), this.clipW = uN(eN, 0, 3) * tN + uN(eN, 0, 7) * ON + uN(eN, 0, 11) * VN + uN(eN, 0, 15)
      }
      clampToBand(NN, nN) {
        return (0, KN.f)(NN, nN, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var zt = eN(7226);
    const qt = new TextEncoder,
      At = new Uint8Array(BN.P * BN.L);
    class NO {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(NN) {
        this.buttons = NN, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(NN) {
        if (this.held) return;
        const nN = new Uint8Array(BN.P),
          eN = new Uint8Array(BN.P);
        let tN = 0,
          ON = 0;
        for (const {
            id: VN,
            keycode: uN
          }
          of this.buttons) {
          if (tN === BN.P) break;
          const {
            read: NN,
            written: KN
          } = qt.encodeInto(VN, At.subarray(ON, ON + BN.L));
          if (NN < VN.length) continue;
          const HN = zt.m[uN];
          nN[tN] = "number" === typeof HN ? HN : 0, eN[tN] = KN, tN++, ON += KN
        }
        this.held = (0, BN.Ce)(NN, 0, tN, nN, eN, At.subarray(0, ON))
      }
    }

    function nO(NN, nN, eN) {
      const tN = qt.encode(nN);
      return tN.length <= BN.L && function(NN, nN, eN, tN) {
        return (0, Le.b)(), (0, BN.wf)(NN, nN, eN, tN)
      }(NN, 0, eN ? 1 : 0, tN)
    }
    var eO = eN(43592);
    const tO = new TextDecoder,
      OO = new TextEncoder,
      VO = new Uint8Array(0),
      uO = [0, 0, 0],
      KO = {
        off: BN.Xd.Off,
        key: BN.Xd.Key,
        touch: BN.Xd.Touch
      };
    class HO {
      constructor(NN) {
        var nN;
        this.options = NN, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new NO, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = bN.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Et, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Yr = NN => {
          if ((0, LN.f)(NN)) throw NN;
          this.onError(NN)
        }, this.api = NN.api, this.tables = NN.tables, this.onError = null !== (nN = NN.onError) && void 0 !== nN ? nN : NN => {
          console.error("Error in client game callback", NN)
        }, this.renderFrame = new Wt(this.api, NN.screenBandY), this.live = new St(this.api), this.chunks = new rn(this.api.memory, (() => this.api.apiView)), this.items = new ke({
          api: this.api,
          tables: NN.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: NN.beforeOp
        });
        const eN = () => this.stopped() ? null : this.cmd,
          tN = () => this.sessionLive;
        this.entityInfoWatch = new Lt({
          cmd: eN,
          onError: this.onError
        }), this.entityInfo = new Bt({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: tN
        }), this.particles = new tt({
          cmd: eN,
          isSessionLive: tN,
          onError: this.onError
        }), this.clientApi = new oe({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: NN.tables,
          cmd: eN,
          sendCmd: () => this.sendCmd(),
          isSessionLive: tN,
          beforeWrite: () => {
            var nN;
            if (this.stopped()) return !1;
            const eN = this.generation;
            return !1 !== (null === (nN = NN.beforeWrite) || void 0 === nN ? void 0 : nN.call(NN)) && eN === this.generation
          },
          playerDbId: () => {
            const NN = this.session;
            if (null === NN) throw new Error("No game session has started, so the local player has no DB id");
            return NN.playerDbId
          },
          playSound: NN.playSound,
          preloadSounds: NN.preloadSounds,
          hasPackModel: NN.hasPackModel,
          connectionSuspended: NN.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new mN({
          api: this.api,
          reportError: nN => {
            var eN;
            this.Yr(nN), null === (eN = NN.reportCameraFault) || void 0 === eN || eN.call(NN, nN)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: NN.cameraScreen,
          showFacing: NN.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Dt(this.items, this.tables, (() => this.localPlayerAlive()), this.Yr), this.itemSources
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
      clickCodeBlock(NN) {
        const nN = this.sessionLive ? this.sendCmd() : null;
        return null !== nN && (eN = nN, tN = 0, ON = NN[0], VN = NN[1], uN = NN[2], (0, Le.b)(), (0, BN.Ie)(eN, tN, ON, VN, uN));
        var eN, tN, ON, VN, uN
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(NN) {
        const nN = this.liveCmd();
        return null === nN ? (this.pendingZoom = NN, !1) : (this.pendingZoom = null, (0, BN.kg)(nN, 0, NN, 1))
      }
      Rk(NN) {
        const nN = this.stopped() ? null : this.cmd;
        return null !== nN && (0, BN.dg)(nN, 0, NN ? 1 : 0)
      }
      respawn() {
        const NN = this.sessionLive ? this.sendCmd() : null;
        return null !== NN && (nN = NN, eN = 0, (0, Le.b)(), (0, BN.If)(nN, eN));
        var nN, eN
      }
      bindCustomButtonKeys(NN) {
        this.customButtons.set(NN)
      }
      pressCustomButton(NN, nN) {
        const eN = this.sessionLive ? this.sendCmd() : null;
        return null !== eN && nO(eN, NN, nN)
      }
      padMove(NN, nN, eN, tN, ON, VN) {
        const uN = this.liveCmd();
        return null !== uN && (0, BN.if)(uN, 0, NN, nN, eN, tN, ON, VN)
      }
      thirdPersonFor(NN) {
        const nN = this.liveCmd();
        return null !== nN && (0, BN.og)(nN, 0, null !== NN && void 0 !== NN ? NN : 1 / 0)
      }
      send(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== tN && Be(tN, eN ? dN.zd : 0, NN, (0, kN.e)(nN))
      }
      socketAttached(NN) {
        this.openSocket = NN, this.socketLeftSinceAttach = !1
      }
      socketDetached(NN) {
        this.openSocket === NN && (this.openSocket = 0)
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
      attach(NN) {
        const nN = () => NN.isStopped;
        this.stopped = nN, this.cmd = NN.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const eN = this.api.apiView;
        this.overflowGen = BN.v.eventOverflowGen(eN, 0), this.resyncOwed = 0 !== BN.v.eventOverflowMask(eN, 0), NN.setGameHost(this), NN.setEventWalker((NN => {
          this.api.walk(NN, this, nN)
        }))
      }
      watchPromptPick(NN) {
        this.promptWatch = NN, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : FO(BN.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? BN.Ac.None : BN.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : BN.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === NN || NN >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, NN, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(NN) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(NN)
      }
      netEvent(NN) {
        "connection" === NN.type ? NN.phase === dN.B.Activated && NN.conn !== this.activeConn && NN.conn > this.closedThrough ? (this.endSession(), this.activeConn = NN.conn, this.endGameGrants(), this.dropGameCamera()) : NN.phase !== dN.B.Left && NN.phase !== dN.B.Closed || NN.conn !== this.activeConn ? NN.phase === dN.B.Resumed && 0 !== this.activeConn && NN.conn > this.closedThrough && (this.activeConn = NN.conn) : this.closeGame() : NN.conn === this.activeConn && 0 !== NN.conn && (NN.tr === Ut.w ? this.gunHit(NN.payload) : NN.tr === jt.uc.EditItemCraftingRecipes || NN.tr === Ut.T ? this.items.touch() : (this.serverOptions(NN), this.gameMessage(NN)));
        const nN = this.options.onNetEvent;
        nN && this.guard((() => {
          nN(NN)
        }))
      }
      serverOptions(NN) {
        const nN = this.options.serverOptions,
          eN = nN ? this.decoded(Tt, NN) : null;
        if (nN && eN) {
          this.guard((() => {
            nN.applyNewClientOptions(eN)
          }));
          const NN = eN.holdThirdPerson;
          void 0 !== NN && (this.thirdPersonWanted = NN, this.writeOwedThirdPerson())
        }
      }
      gameMessage(NN) {
        let nN = null;
        try {
          nN = function(NN) {
            if ("message" !== NN.type || NN.tr !== jt.uc.GameCodeMessage || NN.payloadKind !== dN.kc.Msgpack) return null;
            const nN = (0, kN.c)(NN.payload);
            if (null === nN || "object" !== typeof nN || "string" !== typeof nN.messageType) throw new Error("GameCodeMessage without a messageType");
            return nN
          }(NN)
        } catch (eN) {
          this.sessionLive && this.onError(eN)
        }
        if (nN) {
          const {
            messageType: NN,
            data: eN
          } = nN;
          if ((0, oN.i)(NN)) return void this.guard((() => {
            (0, oN.e)(NN, eN)
          }));
          "freeCamPerms" === NN && this.freeCam.setGame(eN) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (nN => {
            nN.onReceivedMessageFromServer(NN, eN)
          }))
        }
      }
      decoded(NN, nN) {
        try {
          return NN(nN)
        } catch (eN) {
          return this.onError(eN), null
        }
      }
      setClientFreeCameraGrant(NN, nN) {
        this.freeCam.setClient(NN, nN), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(NN) {
        this.freeCam.setMovesFly(NN), this.writeFreeCam()
      }
      setBlockHighlight(NN) {
        this.highlight = NN, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const NN = this.thirdPersonWanted;
        NN !== this.thirdPersonHeld && this.thirdPersonFor(NN ? void 0 : 0) && (this.thirdPersonHeld = NN)
      }
      writeOwedHighlight() {
        const NN = this.liveCmd();
        if (null === NN || !this.highlightOwed) return;
        const nN = this.highlight;
        this.highlightOwed = null === nN ? !(0, BN.We)(NN, 0, uO, uO, 0) : !(0, BN.We)(NN, 0, nN.pos, nN.normal, 1)
      }
      localPlayerBound(NN) {
        var nN, eN;
        if (0 === this.activeConn || this.sessionLive && NN === this.boundId) return;
        const tN = this.sessionLive;
        let ON, VN, uN, KN;
        this.endSession(), tN && this.restartGameCamera();
        try {
          var HN;
          this.session = null;
          const NN = this.options.sessionInfo(this.activeConn);
          if (this.session = NN, !NN) return;
          ON = NN.gameNameWithVariation, VN = null !== (HN = (0, GN.mc)(ON)) && void 0 !== HN ? HN : void 0, uN = (0, sN.s)(NN.lobbyName), KN = (0, sN.E)(NN.lobbyName)
        } catch (RN) {
          return void this.onError(RN)
        }
        const FN = {
          localPlayerId: String(NN)
        };
        let fN = {},
          rN = [];
        try {
          var dN, LN;
          fN = null !== (dN = null === (LN = this.options.gameFactory((0, GN.sc)(ON))) || void 0 === LN ? void 0 : LN(KN, uN, VN, FN)) && void 0 !== dN ? dN : {}
        } catch (RN) {
          this.Yr(RN)
        }
        try {
          var BN, jN;
          rN = (0, cN.c)(null === (BN = (jN = this.options).defaultPlugins) || void 0 === BN ? void 0 : BN.call(jN, KN, uN, VN, FN), fN.plugins)
        } catch (RN) {
          this.Yr(RN)
        }
        const TN = [fN, ...rN];
        this.owners = TN, this.tickers = TN.filter((NN => void 0 !== NN.kr)), this.renderers = TN.filter((NN => void 0 !== NN.onAfterRender)), this.receivers = TN.filter((NN => void 0 !== NN.onReceivedMessageFromServer)), this.writeAltVeto(TN), this.writeHooks(TN), this.writePublicLobby(KN), this.writeLocalDbId(null !== (nN = null === (eN = this.session) || void 0 === eN ? void 0 : eN.playerDbId) && void 0 !== nN ? nN : null), this.boundId = NN, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(TN, (NN => {
          var nN;
          null === (nN = NN.onCreate) || void 0 === nN || nN.call(NN, this.clientApi)
        }));
        const hN = this.generation;
        setTimeout((() => {
          hN === this.generation && !0 === this.tables.getClientOption("creative") && Mt(this.tables)
        }), 0)
      }
      chunkSlot(NN, nN, eN, tN, ON, VN) {
        this.chunks.apply(NN, nN, eN, tN, ON, VN)
      }
      entityAdded(NN) {
        var nN;
        this.entityInfo.stale(NN), null === (nN = this.options.replayEntities) || void 0 === nN || nN.entityAdded(NN)
      }
      entityInfoChanged(NN) {
        var nN;
        this.entityInfo.stale(NN), null === (nN = this.options.replayEntities) || void 0 === nN || nN.entityInfoChanged(NN)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const NN = performance.now();
          this.round(this.tickers, fO), (0, Zt.b)(performance.now() - NN)
        }
      }
      afterWalk(NN) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const nN = this.options.replayEntities;
        nN && this.guard((() => {
          this.entityInfoWatch.want(dt, nN.wantsWatch), nN.flush(this.entityInfoWatch.on)
        }));
        const eN = this.api.apiView,
          tN = BN.v.frameMs(eN, 0);
        Qt.k.frame(tN, BN.v.heading(eN, 0), BN.v.pitch(eN, 0), Qt.h[NN]);
        const ON = (0, Zt.i)(NN, tN);
        if (null !== ON) {
          const NN = this.renderFrame;
          this.guard((() => {
            (0, Rt.e)().turnDamageIndicators(NN.cameraHeading), (0, Rt.e)().turnSoundCues(NN.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(ON)
          })), this.round(this.renderers, (nN => {
            nN.onAfterRender(ON, NN)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== ON)
        } catch (uN) {
          this.Yr(uN)
        }
        this.showZoom(), this.items.flush(this.Yr), this.writePromptWatch(), this.writeCustomButtons();
        const VN = this.ticks;
        this.ticks = 0, (0, Zt.f)(VN, NN, ON, this.Yr)
      }
      entityRemoved(NN) {
        this.live.despawned(NN), this.entityInfo.removed(NN)
      }
      ackEventOverflow() {
        const NN = this.api.apiView,
          nN = BN.v.eventOverflowGen(NN, 0),
          eN = nN - this.overflowGen >>> 0;
        if (0 === eN && !this.resyncOwed) return;
        this.overflowGen = nN;
        const tN = BN.v.eventOverflowMask(NN, 0),
          ON = this.cmd;
        0 === tN || null === ON || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, BN.Me)(ON, 0, tN);
        const VN = this.options.onEventOverflow;
        0 !== eN && VN && this.guard((() => {
          VN(tN, eN)
        }))
      }
      gameCall(NN, nN, eN, tN, ON, VN, uN, KN, HN) {
        if (NN === BN.nc.Director) try {
          return this.scriptedCamera.call(nN, eN, tN, ON, VN, uN)
        } catch (FN) {
          return this.Yr(FN), BN.qb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return NN === BN.nc.AltVeto ? BN.i.Allow : 0;
        try {
          return this.callGames(NN, nN, eN, tN, ON, VN, uN, KN)
        } catch (FN) {
          throw (0, LN.f)(FN) && (this.fault = FN), FN
        }
      }
      takeFault() {
        const NN = this.fault;
        return this.fault = void 0, NN
      }
      callGames(NN, nN, eN, tN, ON, VN, uN, KN) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: HN
        } = this.options, FN = String(this.boundId);
        switch (NN) {
          case BN.nc.AltVeto:
          case BN.nc.AltAction: {
            const KN = 0 !== uN,
              [fN, rN, dN] = KN ? [nN, eN, tN] : [void 0, void 0, void 0],
              LN = KN ? HN.nameOfId(ON) : "Air",
              jN = FO(VN);
            if (NN === BN.nc.AltAction) return this.first((NN => {
              var nN;
              return null === (nN = NN.onPlayerAltAction) || void 0 === nN ? void 0 : nN.call(NN, FN, fN, rN, dN, LN, jN)
            })), 0;
            const TN = this.first((NN => {
              var nN;
              return null === (nN = NN.onPlayerAttemptAltAction) || void 0 === nN ? void 0 : nN.call(NN, FN, fN, rN, dN, LN, jN)
            }));
            return "preventAction" === TN ? BN.i.Prevent : "preventPlacement" === TN ? BN.i.PreventPlacement : BN.i.Allow
          }
          case BN.nc.Click: {
            const NN = KN,
              fN = 0 !== (NN & BN._.Alt),
              rN = 0 !== (NN & BN._.HasPos),
              dN = rN ? HN.nameOfId(ON) : "Air",
              [LN, jN, TN] = rN ? [nN, eN, tN] : [null, null, null],
              hN = FO(VN),
              RN = 0 !== (NN & BN._.Up),
              XN = FO(uN);
            if (0 === (NN & BN._.AttackOnly) && this.first((NN => {
                var nN, eN;
                return RN ? null === (nN = NN.onPlayerClickUp) || void 0 === nN ? void 0 : nN.call(NN, FN, fN, LN, jN, TN, dN, hN) : null === (eN = NN.onPlayerClick) || void 0 === eN ? void 0 : eN.call(NN, FN, fN, LN, jN, TN, dN, hN)
              })), !RN && !fN && null !== XN) {
              const NN = this.clientApi.getPositionView(XN),
                nN = NN ? [NN[0], NN[1], NN[2]] : [0, 0, 0];
              this.first((NN => {
                var eN;
                return null === (eN = NN.onPlayerAttackEntity) || void 0 === eN ? void 0 : eN.call(NN, FN, XN, nN)
              }))
            }
            return 0
          }
          case BN.nc.ChangeBlock: {
            const NN = HN.nameOfId(ON),
              uN = HN.nameOfId(VN);
            return this.first((ON => {
              var VN;
              return null === (VN = ON.onPlayerChangeBlock) || void 0 === VN ? void 0 : VN.call(ON, FN, nN, eN, tN, NN, uN)
            })), 0
          }
          case BN.nc.DropItem: {
            const NN = HN.nameOfId(nN);
            return this.first((nN => {
              var ON;
              return null === (ON = nN.onPlayerDropItem) || void 0 === ON ? void 0 : ON.call(nN, FN, NN, eN, tN)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${NN}`)), 0
        }
      }
      changeBlockFail(NN, nN, eN, tN, ON, VN, uN) {
        const KN = ON === BN.Xc ? null : tO.decode(this.api.eventBytes(VN, Math.min(ON, uN)));
        this.failures.push({
          dV: [NN, nN, eN],
          LV: tN,
          BV: KN
        })
      }
      changeBlockFailEnd() {
        const NN = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (nN => {
          var eN;
          null === (eN = nN.onChangeBlockFail) || void 0 === eN || eN.call(nN, NN)
        })), this.dr("blockChangeRefused", null), this.dr("EditBoard", {
          pos: null
        }), this.dr("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(NN, nN, eN, tN, ON, VN) {
        NN === BN.Dc.ChestOpened ? this.items.chestOpened(eN, tN, ON) : NN !== BN.Dc.Synced && NN !== BN.Dc.ChestClosed && NN !== BN.Dc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(NN, nN, eN, tN) {
            switch (NN) {
              case BN.Dc.Synced:
                uN.k.dr("syncedInvenFromServer");
                break;
              case BN.Dc.ChestOpened:
              case BN.Dc.ChestClosed:
                uN.k.dr("chestToggleFromServer", NN === BN.Dc.ChestOpened, !0);
                break;
              case BN.Dc.ChestRefreshed:
                uN.k.dr("chestRefreshedFromServer");
                break;
              case BN.Dc.EnchantingTable:
                uN.k.dr("enchantingTable", {
                  zf: tN,
                  position: eN
                });
                break;
              case BN.Dc.HotbarRequest:
                uN.k.dr("setSelectedInventorySlotI", nN, !0);
                break;
              case BN.Dc.Scrolled:
                uN.k.dr("ScrollInventorySlot", nN);
                break;
              case BN.Dc.NumberKey:
                uN.k.dr("numkeyPressed", nN + 1);
                break;
              case BN.Dc.DropRequested:
                uN.k.dr("DropInvenItem", 0 !== nN);
                break;
              default:
                throw new LN.b(`InventoryEvent of no kind: what ${NN}`)
            }
          }(NN, nN, [eN, tN, ON], VN)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(NN, nN, eN, tN) {
        this.dr("shotPlayer", {
          playerId: String(NN),
          damage: nN,
          wasCrit: 0 !== tN,
          fL: eN
        })
      }
      localHurt(NN, nN) {
        this.dr("closeShopOnDamaged", null), this.guard((() => {
          uN.k.dr("damagedByOtherPlayer", {
            XV: null,
            direction: Number.isNaN(nN) ? null : nN,
            he: NN
          })
        }))
      }
      attackHit(NN, nN, eN, tN, ON) {
        this.guard((() => {
          uN.k.dr("yourAttackHit", {
            hN: tN,
            screenPos: this.renderFrame.projectDirectionToScreenPos([NN, nN, eN]),
            hitSelf: ON
          })
        }))
      }
      physicsType(NN) {
        this.localPhysicsType = NN, this.dr("PlayerPhysicsTypeUpdate", NN)
      }
      vehicleEffect(NN, nN, eN, tN, ON) {
        this.guard((() => {
          NN === dN.Nd.UPDATE ? (0, CN.h)(nN, {
            icon: eN,
            level: tN,
            displayName: null,
            durationMs: ON
          }) : yN.d.remove(nN)
        }))
      }
      zoomChanged(NN) {
        this.zoom = NN, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.dr("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.dr("showBottomMessage", eO.b)
      }
      showZoom() {
        const NN = this.scriptedCamera.holdsView();
        !this.zoomUnshown || NN && this.zoomHeld || (this.zoomUnshown = !1, this.dr("cameraZoomSet", this.zoom)), this.zoomHeld = NN
      }
      gunHit(NN) {
        this.guard((() => {
          const {
            XV: nN,
            YV: eN
          } = (0, kt.b)(Ut.w, NN);
          uN.k.dr("damagedByOtherPlayer", {
            XV: nN,
            direction: eN
          })
        }))
      }
      uiEvent(NN, nN, eN, tN, ON, VN, uN, KN) {
        this.guard((() => {
          Xt(NN, nN, [eN, tN, ON], VN, this.items, this.options.tables, (() => tO.decode(this.api.eventBytes(uN, KN))))
        }))
      }
      writeAltVeto(NN) {
        const nN = this.cmd;
        if (!nN) return;
        let eN;
        try {
          eN = function(NN, nN) {
            const eN = new Set;
            let tN = !1;
            for (const ON of NN)
              if (ON.onPlayerAttemptAltAction) {
                if (tN = !0, !ON.altVetoBlocks) return {
                  mode: BN.ve.All,
                  roots: []
                };
                for (const NN of ON.altVetoBlocks) eN.add(nN.getMetaInfo(NN).rootId)
              } return tN ? eN.size > BN.Oc ? {
              mode: BN.ve.All,
              roots: []
            } : {
              mode: BN.ve.Filter,
              roots: [...eN]
            } : {
              mode: BN.ve.Off,
              roots: []
            }
          }(NN, this.options.tables)
        } catch (ON) {
          this.onError(ON), eN = {
            mode: BN.ve.All,
            roots: []
          }
        }
        if (eN.mode === BN.ve.Off && !this.vetoSet) return;
        const tN = new Uint8Array(new Uint32Array(eN.roots).buffer);
        (0, BN.Pf)(nN, 0, eN.mode, eN.roots.length, tN) ? this.vetoSet = eN.mode !== BN.ve.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(NN) {
        const nN = this.cmd;
        if (!nN) return;
        const eN = function(NN) {
          let nN = 0;
          for (const eN of NN) eN.onPlayerAltAction && (nN |= 1 << BN.nc.AltAction), (eN.onPlayerClick || eN.onPlayerClickUp || eN.onPlayerAttackEntity) && (nN |= 1 << BN.nc.Click), eN.onPlayerChangeBlock && (nN |= 1 << BN.nc.ChangeBlock), eN.onPlayerDropItem && (nN |= 1 << BN.nc.DropItem);
          return nN
        }(NN);
        (0 !== eN || this.hooksSet) && ((0, BN.Xf)(nN, 0, eN) ? this.hooksSet = 0 !== eN : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const NN = this.cmd;
        NN && !this.stopped() && this.customButtons.write(NN)
      }
      writePromptWatch() {
        const NN = this.cmd,
          nN = this.promptWatch;
        nN !== this.promptWatchSent && NN && !this.stopped() && (0, BN.wg)(NN, 0, KO[nN]) && (this.promptWatchSent = nN)
      }
      writePublicLobby(NN) {
        const nN = this.cmd;
        nN && NN !== this.writtenPublicLobby && ((0, BN.hg)(nN, 0, NN ? 1 : 0) ? this.writtenPublicLobby = NN : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(NN) {
        const nN = this.cmd;
        nN && ((0, BN._f)(nN, 0, null === NN ? 0 : 1, null === NN ? VO : OO.encode(NN)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(NN) {
        const nN = this.generation;
        for (const tN of this.owners) {
          if (nN !== this.generation) break;
          try {
            const nN = NN(tN);
            if (void 0 !== nN) return nN
          } catch (eN) {
            this.Yr(eN)
          }
        }
      }
      dr(NN, nN) {
        this.guard((() => {
          uN.k.dr(NN, nN)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (NN) {
          this.Yr(NN)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (NN) {
          this.Yr(NN)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = bN.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const NN = this.owners;
        let nN;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (tN) {
          nN = tN
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (tN) {
          nN ??= tN
        }
        this.round(NN, rO, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (tN) {
          nN ??= tN
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (tN) {
          nN ??= tN
        }
        const eN = this.options.onSessionEnd;
        if (eN) try {
          eN()
        } catch (tN) {
          this.onError(tN)
        }
        void 0 !== nN && this.Yr(nN)
      }
      round(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = this.generation;
        for (const VN of NN) {
          if (tN !== this.generation) break;
          try {
            nN(VN)
          } catch (ON) {
            eN ? this.onError(ON) : this.Yr(ON)
          }
        }
      }
      guard(NN) {
        try {
          NN()
        } catch (nN) {
          this.Yr(nN)
        }
      }
    }

    function FO(NN) {
      return NN === BN.$c ? null : String(NN)
    }

    function fO(NN) {
      NN.kr(dN.Gd)
    }

    function rO(NN) {
      var nN;
      null === (nN = NN.onClose) || void 0 === nN || nN.call(NN)
    }

    function dO(NN, nN) {
      NN.watch((() => {
        const eN = function(NN) {
          const nN = [],
            eN = Math.min(bt, NN.length);
          for (let ON = 0; ON < eN; ON++) {
            var tN;
            const eN = null === (tN = NN.slot(ON)) || void 0 === tN ? void 0 : tN.typeObj,
              VN = eN ? (0, wt.gunTypeOf)(eN.id) : void 0;
            void 0 !== VN && nN.push(Gn[VN])
          }
          return nN
        }(NN);
        eN.length > 0 && (nN.preload(eN.flatMap((NN => Pn(NN)))), nN.preload(Pn(sn)))
      }))
    }
    var LO = eN(43300),
      BO = eN(40333),
      jO = eN(7287),
      TO = eN(40369),
      hO = eN(40324),
      RO = eN(40355);

    function XO(NN) {
      const nN = (0, BO.countDecodesAs)(new jO.Howl({
          src: [...(0, hO.q)(NN).src],
          pool: 15,
          preload: !1
        }), "sound"),
        eN = nN.load.bind(nN);
      return nN.load = () => (nN._preload = !0, (0, RO.h)(NN), eN()), nN
    }

    function YO(NN, nN, eN) {
      const tN = NN.listener;
      if (tN.positionX) gO(tN.positionX, nN, eN, 0), gO(tN.positionY, nN, eN, 1), gO(tN.positionZ, nN, eN, 2), gO(tN.forwardX, nN, eN, 3), gO(tN.forwardY, nN, eN, 4), gO(tN.forwardZ, nN, eN, 5), gO(tN.upX, nN, eN, 6), gO(tN.upY, nN, eN, 7), gO(tN.upZ, nN, eN, 8);
      else {
        let NN = !1;
        for (let tN = 0; tN < 9; tN++) NN ||= nN[tN] !== eN[tN];
        NN && (tN.setPosition(nN[0], nN[1], nN[2]), tN.setOrientation(nN[3], nN[4], nN[5], nN[6], nN[7], nN[8]), eN.set(nN))
      }
    }

    function gO(NN, nN, eN, tN) {
      nN[tN] !== eN[tN] && (NN.value = nN[tN], eN[tN] = nN[tN])
    }
    class JO {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(NN) {
        this.pose.set(NN);
        const nN = jO.Howler.ctx;
        return !!nN && (nN !== this.watchedCtx && (this.watchedCtx = nN, this.written.fill(Number.NaN), nN.addEventListener("statechange", (() => {
          "running" === nN.state && YO(nN, this.pose, this.written)
        }))), "running" === nN.state && YO(nN, NN, this.written), !0)
      }
      muffle(NN) {
        (0, TO.d)(NN)
      }
      muffleSound(NN, nN, eN) {
        (0, Yn.e)(NN, nN, eN)
      }
    }
    var iO = eN(40653),
      wO = eN(43583);
    let ZO = null,
      bO = null;

    function GO() {
      return null === ZO && (ZO = document.createElement("div"), ZO.className = "WasmCameraLayer", ZO.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(ZO)), ZO
    }

    function sO() {
      return bO ??= new wO.d(new iO.h(GO)), bO
    }

    function cO() {
      var NN;
      null === (NN = bO) || void 0 === NN || NN.clear(), oO(null)
    }

    function oO(NN) {
      tN.d.get("scriptedCameraFacing") !== NN && tN.d.set({
        scriptedCameraFacing: NN
      })
    }
    var yO = eN(12255),
      CO = eN(12191),
      MO = eN(43602),
      DO = eN(45611),
      pO = eN(5750);
    const vO = Object.entries(BN.kc).reduce(((NN, nN) => {
      let [eN, tN] = nN;
      return NN[tN] = eN, NN
    }), []);

    function IO(NN, nN) {
      var eN;
      return 0 !== ((null !== (eN = NN.itemFlags[nN]) && void 0 !== eN ? eN : 0) & BN.Fc.Stackable)
    }
    const SO = /^(0|[1-9][0-9]*)$/,
      kO = {
        displayName: (NN, nN) => (0, wt.displayNameOf)(nN),
        description: (NN, nN) => (0, wt.descriptionOf)(nN),
        type: (NN, nN) => (0, wt.itemTypeOf)(nN),
        clipSize: (NN, nN) => (0, wt.clipSizeOf)(nN),
        armourReduction: (NN, nN) => (0, wt.armourReductionOf)(nN),
        scopeType: (NN, nN) => (0, wt.scopeTypeOf)(nN),
        stackable: IO,
        harvestType: (NN, nN) => vO[NN.blockHarvestTypes[nN]],
        harvestLevel: (NN, nN) => {
          const eN = NN.blockHarvestLevels[nN];
          return eN === BN.Ic ? void 0 : eN
        },
        harvests: (NN, nN) => {
          var eN;
          const tN = null !== (eN = NN.itemHarvests[nN]) && void 0 !== eN ? eN : 0;
          return 0 !== tN ? vO[tN] : void 0 === (0, wt.harvestsNullLevelOf)(nN) ? void 0 : null
        },
        level: (NN, nN) => {
          var eN, tN;
          const ON = null !== (eN = NN.itemLevels[nN]) && void 0 !== eN ? eN : BN.Ic;
          return ON !== BN.Ic ? ON : null !== (tN = (0, wt.harvestsNullLevelOf)(nN)) && void 0 !== tN ? tN : void 0
        }
      };

    function UO(NN, nN, eN) {
      return lO(new Uint8Array(Math.floor(NN.length / nN)), NN, nN, eN)
    }

    function QO(NN, nN, eN) {
      return lO(new Uint16Array(Math.floor(NN.length / nN)), NN, nN, eN)
    }

    function lO(NN, nN, eN, tN) {
      const ON = new DataView(nN.buffer, nN.byteOffset, nN.byteLength);
      for (let VN = 0; VN < NN.length; VN++) NN[VN] = tN(ON, VN * eN);
      return NN
    }
    class xO {
      constructor(NN, nN) {
        this.options = nN, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = NN => {
          const nN = this.idOf(NN);
          if (void 0 === nN) throw new Error(`No item is named ${NN}, an item's root`);
          return nN
        };
        const eN = nN => {
            const eN = nN();
            return new Uint8Array(NN.memory().buffer, NN.scratch(), eN).slice()
          },
          tN = (new TextDecoder).decode(eN((() => NN.queries.itemNames()))).split("\n"),
          ON = eN((() => NN.queries.blockProps())),
          VN = eN((() => NN.queries.itemProps()));
        this.props = {
          blockFlags: UO(ON, BN.B.BYTES, BN.B.flags),
          blockHarvestTypes: UO(ON, BN.B.BYTES, BN.B.harvestType),
          blockHarvestLevels: UO(ON, BN.B.BYTES, BN.B.harvestLevel),
          blockAttachedTops: QO(ON, BN.B.BYTES, BN.B.attachedTop),
          itemFlags: UO(VN, BN.Gc.BYTES, BN.Gc.flags),
          itemHarvests: UO(VN, BN.Gc.BYTES, BN.Gc.harvests),
          itemLevels: UO(VN, BN.Gc.BYTES, BN.Gc.level)
        }, (0, pO.k)(Object.freeze(tN)), (0, DO.d)()
      }
      idOf(NN) {
        if ("number" === typeof NN) return void 0 === (0, pO.h)(NN) ? void 0 : NN;
        const nN = (0, pO.d)(NN);
        return void 0 === nN && SO.test(NN) ? void 0 === (0, pO.h)(+NN) ? void 0 : +NN : nN
      }
      getMetaInfo(NN) {
        if (!NN || NN === yO.d) return yO.h;
        const nN = this.idOf(NN);
        if (void 0 === nN) throw new Error(`Item ${NN} not found in registry`);
        return this.metaOf(nN)
      }
      blockRootId(NN) {
        return 0 !== NN && void 0 !== (0, pO.h)(NN) ? this.metaOf(NN).rootId : NN
      }
      metaOf(NN) {
        return this.metas[NN] ??= (0, CO.o)((0, pO.h)(NN), NN, this.rootIdOf, (0, wt.rootMetaDescOf)(NN))
      }
      getItemId(NN) {
        if (!NN || NN === yO.d) return 0;
        const nN = this.idOf(NN);
        if (void 0 === nN) throw new Error(`Invalid block name. You sent ${NN}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return nN
      }
      getItemName(NN) {
        if (!NN || NN === yO.d) return yO.d;
        const nN = this.idOf(NN);
        if (void 0 === nN) throw new Error(`Item ${NN} not found in registry`);
        return (0, pO.h)(nN)
      }
      blockNameToBlockId(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (NN === yO.d) return 0;
        let eN = this.idOf(NN);
        if (void 0 === eN || !this.isBlockId(eN)) {
          const nN = NN.indexOf("|"),
            tN = nN > 0 ? (0, pO.d)(NN.slice(0, nN)) : void 0;
          eN = void 0 !== tN && this.isBlockId(tN) && (0, wt.rootMetaDescOf)(tN) === NN ? tN : void 0
        }
        if (void 0 !== eN) return eN;
        if (!nN) throw new Error(`Invalid block name. You sent ${NN}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(NN) {
        return NN > 0 && NN < this.props.blockFlags.length
      }
      nameOfId(NN) {
        return 0 !== NN && (0, pO.h)(NN) || yO.d
      }
      itemType(NN) {
        const nN = NN ? this.idOf(NN) : void 0;
        if (!nN) return null;
        let eN = this.types.get(nN);
        return void 0 === eN && (eN = Object.freeze({
          id: nN,
          name: (0, pO.h)(nN),
          meta: this.getMetaInfo(nN),
          stackable: IO(this.props, nN),
          type: (0, wt.itemTypeNameOf)(nN),
          clipSize: (0, wt.clipSizeOf)(nN),
          scopeType: (0, wt.scopeTypeOf)(nN),
          showsAimingUi: (0, wt.showsAimingUi)(nN)
        }), this.types.set(nN, eN)), eN
      }
      getItemStat(NN, nN) {
        if (MO.d.has(nN)) {
          const eN = "minChargeStateToUse" === nN ? this.getMetaInfo(NN).rootName : this.getItemName(NN),
            tN = this.options.get((0, MO.f)(eN, nN));
          if (null !== tN && void 0 !== tN) return tN
        }
        return this.defaultStat(NN, nN, this.statOf(nN))
      }
      getDisplayName(NN) {
        return this.getItemStat(NN, "displayName")
      }
      getDefaultItemStat(NN, nN) {
        return this.defaultStat(NN, nN, this.statOf(nN))
      }
      statOf(NN) {
        const nN = kO[NN];
        return void 0 === nN && function(NN, nN) {
          throw new Error(`ClientApi.${NN} is not available yet in the wasm client (${nN})`)
        }(`getItemStat("${NN}")`, `a table of the stat: the wasm client answers ${Object.keys(kO).join(", ")}`), nN
      }
      defaultStat(NN, nN, eN) {
        const tN = this.idOf(NN),
          ON = void 0 === tN ? void 0 : eN(this.props, tN);
        return null !== ON && void 0 !== ON || "displayName" !== nN ? ON : this.getItemName(NN)
      }
      getClientOption(NN) {
        return this.options.get(NN)
      }
      getGunStats(NN) {
        return this.getClientOption(`${NN}GunStats`)
      }
      watchClientOption(NN, nN) {
        return this.options.subscribe(NN, nN)
      }
      isSolidBlockId(NN) {
        var nN;
        return 0 !== ((null !== (nN = this.props.blockFlags[NN]) && void 0 !== nN ? nN : 0) & BN.A.Solid)
      }
      isStackableId(NN) {
        return IO(this.props, NN)
      }
      isFluidBlockId(NN) {
        var nN;
        return 0 !== ((null !== (nN = this.props.blockFlags[NN]) && void 0 !== nN ? nN : 0) & BN.A.Fluid)
      }
      canPlaceOverBlockId(NN) {
        var nN;
        return 0 !== ((null !== (nN = this.props.blockFlags[NN]) && void 0 !== nN ? nN : 0) & BN.A.PlaceOver)
      }
      attachedTopOf(NN) {
        var nN;
        return null !== (nN = this.props.blockAttachedTops[NN]) && void 0 !== nN ? nN : 0
      }
      isDroplessBlockId(NN) {
        return (0, wt.dropsNothing)(NN)
      }
    }

    function aO(NN, nN) {
      const eN = new Map;
      return (tN, ON) => {
        const VN = nN.idOf(tN),
          uN = void 0 === VN ? null : (tN => {
            let ON = eN.get(tN);
            if (void 0 === ON) {
              const VN = NN.queries.salvageRecipe(tN),
                uN = new DataView(NN.memory().buffer, NN.scratch(), VN),
                KN = [];
              for (let NN = 0; NN + BN.fe.BYTES <= VN; NN += BN.fe.BYTES) KN.push(Object.freeze({
                item: nN.nameOfId(BN.fe.item(uN, NN)),
                amt: BN.fe.amount(uN, NN)
              }));
              ON = 0 === KN.length ? null : Object.freeze(KN), eN.set(tN, ON)
            }
            return ON
          })(VN);
        if (null === uN || void 0 === ON) return uN;
        const KN = ON <= 0 ? 1 : ON;
        return uN.map((NN => {
          let {
            item: nN,
            amt: eN
          } = NN;
          return {
            item: nN,
            amt: eN * KN
          }
        }))
      }
    }
    var PO = eN(40030),
      EO = eN(37391),
      mO = eN(37575),
      WO = eN(11812),
      zO = eN(40561),
      qO = eN(44303),
      AO = eN(55336);
    const NV = -1,
      nV = new Uint8Array(0),
      eV = new TextEncoder;

    function tV(NN) {
      if (null === NN) return null;
      const nN = eV.encode(NN);
      return nN.byteLength < dN.Lc ? nN : nN.subarray(0, dN.Lc - 1)
    }
    class OV {
      constructor(NN) {
        this.deps = NN, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = NV, this.keyframesSettled = !1, this.reloadFrom = NV
      }
      reloadKeyframes() {
        var NN, nN;
        this.keyframesVersion = NV, this.reloadFrom = null !== (NN = null === (nN = this.view()) || void 0 === nN ? void 0 : nN.version) && void 0 !== NN ? NN : NV
      }
      setPlayback(NN) {
        const nN = 1 === this.deps.core.jHN(NN);
        return nN && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = NV, this.reloadFrom = NV), nN
      }
      async open(NN, nN) {
        const eN = await this.deps.replay.open(NN, nN);
        return "opening" === eN && (this.reloadKeyframes(), this.deps.recorder.prefetch()), eN
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(NN)), nN)
      }
      setSpeed(NN) {
        this.deps.replay.setSpeed(NN)
      }
      setCameraMode(NN) {
        this.deps.replay.setCameraMode(AO.d.indexOf(NN))
      }
      view() {
        var NN;
        const nN = BN.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === nN) return this.lastView = null, null;
        const eN = new DataView(this.deps.buffer(), nN, BN._d.BYTES),
          tN = BN._d.version(eN, 0),
          ON = this.lastView;
        if (null !== ON && ON.version === tN) return ON;
        const VN = BN._d.markIn(eN, 0),
          uN = {
            version: tN,
            state: BN._d.state(eN, 0),
            cameraMode: null !== (NN = AO.d[BN._d.cameraMode(eN, 0)]) && void 0 !== NN ? NN : "recording",
            kr: BN._d.kr(eN, 0),
            totalTicks: BN._d.totalTicks(eN, 0),
            speed: BN._d.speed(eN, 0),
            mark: VN === BN.Zd ? null : {
              inTick: VN,
              outTick: BN._d.markOut(eN, 0)
            },
            editVersion: BN._d.editVersion(eN, 0)
          };
        return this.lastView = uN, uN
      }
      keyframes() {
        const NN = this.view();
        if (null === NN) return [];
        NN.version !== this.reloadFrom && (this.reloadFrom = NV);
        const nN = this.reloadFrom === NV && NN.state !== dN.vd.Cropping && NN.state !== dN.vd.None,
          eN = nN ? NN.editVersion : NN.version;
        if (eN === this.keyframesVersion && nN === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: tN
        } = this.deps, ON = tN.AKN(), VN = tN.dh(), uN = [];
        if (0 !== VN && ON > 0) {
          const NN = new DataView(this.deps.buffer(), VN, ON * dN.zc);
          for (let nN = 0; nN < ON; nN++) {
            const eN = nN * dN.zc,
              tN = nN => NN.getFloat64(eN + nN, !0);
            uN.push({
              kr: NN.getUint32(eN + dN.Jc, !0),
              position: [tN(dN.Fc), tN(dN.Fc + 8), tN(dN.Fc + 16)],
              direction: [tN(dN.Ac), tN(dN.Ac + 8), tN(dN.Ac + 16)],
              easing: [tN(dN.Dc), tN(dN.Dc + 8), tN(dN.Dc + 16), tN(dN.Dc + 24)]
            })
          }
        }
        return this.keyframesVersion = eN, this.keyframesSettled = nN, this.lastKeyframes = uN, uN
      }
      addKeyframe() {
        const NN = this.deps.apiView(),
          nN = [BN.v.eye(NN, 0, 0), BN.v.eye(NN, 0, 1), BN.v.eye(NN, 0, 2)];
        return this.deps.replay.addKeyframe(nN, function(NN, nN) {
          const eN = Math.cos(nN);
          return [eN * Math.sin(NN), -Math.sin(nN), eN * Math.cos(NN)]
        }(BN.v.heading(NN, 0), BN.v.pitch(NN, 0)))
      }
      setKeyframe(NN) {
        return this.deps.replay.setKeyframe(NN.kr, Float64Array.from([...NN.position, ...NN.direction, ...NN.easing]))
      }
      moveKeyframe(NN, nN) {
        return this.deps.replay.moveKeyframe(NN, nN)
      }
      deleteKeyframes(NN, nN) {
        return this.deps.replay.deleteKeyframes(NN, nN)
      }
      setMark(NN) {
        var nN, eN;
        return this.deps.replay.setMark(null !== (nN = null === NN || void 0 === NN ? void 0 : NN.inTick) && void 0 !== nN ? nN : -1, null !== (eN = null === NN || void 0 === NN ? void 0 : NN.outTick) && void 0 !== eN ? eN : -1)
      }
      crop(NN, nN) {
        const eN = this.deps.replay.crop(NN, nN);
        return eN && this.reloadKeyframes(), eN
      }
      save(NN) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(NN)
      }
      recorderControl(NN) {
        this.deps.recorder.control(NN)
      }
      recorderPrefs(NN, nN) {
        this.deps.recorder.prefs(NN, nN)
      }
      recorderOption(NN, nN) {
        const eN = this.deps.cmd();
        return null !== eN && (0, BN.Df)(eN, 0, NN, null === nN ? nV : eV.encode(nN))
      }
      recordFlyingText(NN, nN, eN, tN) {
        const ON = this.deps.cmd(),
          VN = Math.max(0, Math.min(4294967295, Math.round(tN)));
        return null !== ON && (0, BN.zf)(ON, 0, nN, eN, VN, eV.encode(NN))
      }
      recordPlayerKilled(NN, nN, eN, tN) {
        const ON = this.deps.cmd();
        return null !== ON && (0, BN.Ef)(ON, 0, NN, nN, Math.max(0, eN), eV.encode(tN))
      }
      recordKillfeed(NN, nN, eN) {
        var tN, ON;
        const VN = this.deps.cmd(),
          uN = function(NN) {
            const nN = NN.reduce(((NN, nN) => {
                var eN;
                return NN + jt.zb + (null !== (eN = null === nN || void 0 === nN ? void 0 : nN.byteLength) && void 0 !== eN ? eN : 0)
              }), 0),
              eN = new Uint8Array(nN),
              tN = new DataView(eN.buffer);
            let ON = 0;
            for (const uN of NN) {
              var VN;
              tN.setUint16(ON, null !== (VN = null === uN || void 0 === uN ? void 0 : uN.byteLength) && void 0 !== VN ? VN : dN.Lc, !0), ON += jt.zb, null !== uN && (eN.set(uN, ON), ON += uN.byteLength)
            }
            return eN
          }([tV(NN.name), tV(NN.colour), tV(nN.name), tV(nN.colour), tV(eN)]);
        return null !== VN && (0, BN.Cf)(VN, 0, null !== (tN = NN.id) && void 0 !== tN ? tN : BN.dd, null !== (ON = nN.id) && void 0 !== ON ? ON : BN.dd, uN)
      }
      recorderSession(NN, nN) {
        this.deps.recorder.session({
          session: nN,
          lobbyType: NN.lobbyType,
          game: NN.gameNameWithVariation,
          lobby: NN.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.mKN()
      }
      filePartDone(NN, nN) {
        this.deps.recorder.filePartDone(NN, nN)
      }
      fileDone(NN) {
        this.deps.recorder.fileDone(NN)
      }
    }
    const VV = -2147483648;
    class uV {
      constructor(NN) {
        var nN;
        this.deps = NN, this.state = it.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (nN = NN.now) && void 0 !== nN ? nN : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var NN, nN, eN;
        return null === (NN = null === (nN = (eN = this.deps).live) || void 0 === nN ? void 0 : nN.call(eN)) || void 0 === NN || NN
      }
      activated(NN) {
        var nN, eN;
        this.live && (this.viewerShown(!0 === (null === (nN = (eN = this.deps).viewerOpen) || void 0 === nN ? void 0 : nN.call(eN))), this.deps.client.recorderSession(NN, (0, AO.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var NN, nN;
        this.live && (this.state.recording || !0 !== (null === (NN = (nN = this.deps).viewerOpen) || void 0 === NN ? void 0 : NN.call(nN))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(dN.cd.ToggleRecording)) : this.deps.notify(WO.e.appCantSave) : this.deps.notify(WO.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(dN.cd.SaveClip) : this.deps.notify(WO.e.appCantSave) : this.deps.notify(WO.e.clippingNotOn)
      }
      viewerShown(NN) {
        this.live && this.deps.client.recorderControl(NN ? dN.cd.ViewerOpened : dN.cd.ViewerClosed)
      }
      setPrefs(NN, nN) {
        if (this.live) {
          const eN = NN && this.deps.canDownload();
          eN && this.releaseOptions(), this.deps.client.recorderPrefs(eN, nN)
        }
      }
      setAllOptions(NN) {
        var nN;
        this.live && (null === (nN = this.heldOptions) || void 0 === nN || nN.clear(), NN.forEach(((NN, nN) => {
          this.sendOption(nN, NN)
        })))
      }
      setOption(NN, nN) {
        this.live && (this.heldOptions ? this.heldOptions.set(NN, nN) : this.sendOption(NN, nN))
      }
      releaseOptions() {
        const NN = this.heldOptions;
        if (NN) {
          this.heldOptions = null;
          for (const [nN, eN] of NN) this.sendOption(nN, eN)
        }
      }
      sendOption(NN, nN) {
        var eN;
        this.deps.client.recorderOption(NN, void 0 === nN || null === nN ? null : null !== (eN = JSON.stringify(nN)) && void 0 !== eN ? eN : null)
      }
      recordFlyingText(NN, nN, eN, tN) {
        this.live && this.deps.client.recordFlyingText(NN, nN, eN, tN)
      }
      recordPlayerKilled(NN, nN, eN, tN) {
        this.live && this.deps.client.recordPlayerKilled(NN, nN, eN, tN)
      }
      recordKillfeed(NN, nN, eN) {
        this.live && this.deps.client.recordKillfeed(NN, nN, eN)
      }
      kr() {
        let NN = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, NN = {
            ...NN,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const nN = Math.floor((this.now() - this.recordingSince) / 1e3);
          nN !== NN.seconds && (NN = {
            ...NN,
            seconds: nN
          })
        }
        this.set(NN)
      }
      onEvent(NN) {
        var nN, eN;
        const {
          notify: tN
        } = this.deps, ON = WO.e;
        switch (NN.what) {
          case dN._c.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), tN(ON.recordingStarted);
            break;
          case dN._c.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && tN(ON.recordingStopped), this.saveState(dN.pd.Recording, "saving");
            break;
          case dN._c.RecordingDiscarded:
            this.stopRecording(), tN(ON.recordingDiscarded);
            break;
          case dN._c.RecordingTurnedOff:
            this.stopRecording(), tN(ON.recordingTurnedOff);
            break;
          case dN._c.LimitReached:
            this.deps.canDownload() && tN(ON.limitReached);
            break;
          case dN._c.ClipSaved:
            this.saveState(dN.pd.Clip, "saving");
            break;
          case dN._c.ClipEmpty:
            tN(ON.clipEmpty);
            break;
          case dN._c.ClippingNotOn:
            tN(ON.clippingNotOn);
            break;
          case dN._c.Disallowed:
            tN(ON.disallowed);
            break;
          case dN._c.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case dN._c.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case dN._c.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case dN._c.SaveBusy:
            null === (nN = (eN = this.deps).onSaveState) || void 0 === nN || nN.call(eN, NN.kind, "busy"), tN(ON.saveBusy);
            break;
          case dN._c.CloseViewerFirst:
            tN(ON.closeViewerFirst)
        }
      }
      fileReady(NN, nN) {
        if (!this.deps.canDownload()) return this.saveState(NN, "failed"), void this.deps.notify(WO.e.appCantSave);
        this.deps.download(nN), this.saveState(NN, "done"), this.deps.notify(NN === dN.pd.Clip ? WO.e.clipSaved : WO.e.recordingSaved)
      }
      failed(NN) {
        this.saveState(NN, "failed"), this.deps.notify(NN === dN.pd.Clip ? WO.e.clipFailed : WO.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(it.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(NN, nN) {
        var eN, tN;
        null === (eN = (tN = this.deps).onSaveState) || void 0 === eN || eN.call(tN, NN, nN)
      }
      set(NN) {
        NN !== this.state && (this.state = NN, this.deps.onState(NN))
      }
    }
    const KV = new TextDecoder;

    function HV(NN, nN, eN, tN) {
      const ON = [];
      for (let VN = 0; VN < tN; VN++) {
        if (nN + jt.zb > eN) return null;
        const tN = NN.getUint16(nN, !0);
        if (nN += jt.zb, tN !== dN.Lc) {
          if (nN + tN > eN) return null;
          ON.push(KV.decode(new Uint8Array(NN.buffer, NN.byteOffset + nN, tN))), nN += tN
        } else ON.push(null)
      }
      return nN === eN ? ON : null
    }

    function FV(NN, nN) {
      let eN = new DataView(new ArrayBuffer(0)),
        tN = !0;
      const ON = {
        replayFailed: (nN, eN, tN) => {
          NN.replayFailed({
            reason: nN,
            code: eN,
            version: tN
          })
        },
        replayOption: (nN, ON, VN, uN) => {
          const KN = function(NN, nN, eN, tN) {
            switch (nN) {
              case dN.rd.Cleared:
                return 0 === tN ? null : void 0;
              case dN.rd.Text:
                return KV.decode(new Uint8Array(NN.buffer, NN.byteOffset + eN, tN));
              case dN.rd.Int:
                return tN === Int32Array.BYTES_PER_ELEMENT ? NN.getInt32(eN, !0) : void 0;
              case dN.rd.Double:
                return tN === Float64Array.BYTES_PER_ELEMENT ? NN.getFloat64(eN, !0) : void 0;
              default:
                return
            }
          }(eN, ON, VN, uN);
          void 0 !== KN ? NN.replayOption({
            key: nN,
            value: KN
          }) : tN = !1
        },
        replayUiEvent: (nN, ON, VN, uN, KN, HN) => {
          const FN = function(NN, nN, eN, tN, ON, VN, uN) {
            const KN = VN + uN;
            switch (nN) {
              case dN.td.FlyingText: {
                const uN = HV(NN, VN, KN, 1);
                return null !== uN && null !== uN[0] ? {
                  what: nN,
                  vV: eN,
                  pV: tN,
                  angle: ON,
                  contentJson: uN[0]
                } : null
              }
              case dN.td.PlayerKilled: {
                const tN = HV(NN, VN, KN, 3);
                return tN ? {
                  what: nN,
                  killstreak: eN,
                  dead: tN[0],
                  killer: tN[1],
                  withItem: tN[2]
                } : null
              }
              case dN.td.Killfeed: {
                const eN = HV(NN, VN, KN, 7);
                return eN ? {
                  what: nN,
                  killerId: eN[0],
                  killerName: eN[1],
                  killerColour: eN[2],
                  victimId: eN[3],
                  victimName: eN[4],
                  victimColour: eN[5],
                  withItem: eN[6]
                } : null
              }
              default:
                return null
            }
          }(eN, nN, ON, VN, uN, KN, HN);
          null !== FN ? NN.replayUiEvent(FN) : tN = !1
        },
        replayFilePart: (eN, ON, VN, uN) => {
          const KN = nN();
          VN + uN > KN.byteLength ? tN = !1 : NN.filePart(eN, ON, new Uint8Array(KN, VN, uN).slice())
        },
        replayFileReady: (nN, eN, tN, ON) => {
          NN.fileReady({
            save: nN,
            kind: eN,
            parts: tN,
            bytes: ON
          })
        },
        recorderEvent: (nN, eN, tN) => {
          NN.recorderEvent({
            what: nN,
            kind: eN,
            save: tN
          })
        },
        replayOpened: (nN, tN, ON) => {
          NN.replayOpened(KV.decode(new Uint8Array(eN.buffer, eN.byteOffset + tN, ON)))
        }
      };
      return (NN, nN, VN, uN) => !(NN < dN.U.ReplayFailed || NN > dN.U.RecorderEvent) && (eN = nN, tN = !0, (0, BN.ze)(NN, nN, VN, uN, ON) && tN)
    }

    function fV(NN) {
      let nN = null;
      const eN = FV(NN, (() => {
        if (null === nN) throw new Error("a recorder event read outside recorderEventReader's call");
        return nN.buffer
      }));
      return (NN, tN) => {
        nN = tN;
        try {
          ! function(NN, nN) {
            const eN = NN.slice(),
              tN = new DataView(eN.buffer);
            for (let ON = 0; ON < eN.byteLength;) {
              if (ON + dN.S > eN.byteLength) throw new Error(`the recorder module's events end mid-head at ${ON}`);
              const NN = tN.getUint32(ON, !0),
                VN = 65535 & NN,
                uN = NN >>> 16,
                KN = ON + dN.S;
              if (KN + uN > eN.byteLength || !nN(VN, tN, KN, uN)) throw new Error(`the recorder module wrote a malformed event ${VN} (${uN} bytes) at ${ON}`);
              ON = KN + (0, dN.He)(uN)
            }
          }(NN, eN)
        } finally {
          nN = null
        }
      }
    }
    class rV {
      constructor(NN, nN) {
        this.acks = NN, this.handlers = nN, this.parts = new Map
      }
      onPart(NN, nN, eN) {
        let tN = this.parts.get(NN);
        tN || (tN = [], this.parts.set(NN, tN)), tN[nN] = eN, this.acks.filePartDone(NN, nN)
      }
      onReady(NN) {
        var nN;
        const eN = null !== (nN = this.parts.get(NN.save)) && void 0 !== nN ? nN : [];
        this.parts.delete(NN.save);
        const tN = function(NN, nN, eN) {
          if (NN.length !== nN) return null;
          let tN = 0;
          for (let uN = 0; uN < nN; uN++) {
            if (void 0 === NN[uN]) return null;
            tN += NN[uN].byteLength
          }
          if (tN !== eN) return null;
          if (1 === nN) return NN[0];
          const ON = new Uint8Array(eN);
          let VN = 0;
          for (const uN of NN) ON.set(uN, VN), VN += uN.byteLength;
          return ON
        }(eN, NN.parts, NN.bytes);
        this.acks.fileDone(NN.save), null === tN ? this.handlers.fileIncomplete(NN.save, NN.kind) : this.handlers.fileReady(NN.save, NN.kind, tN)
      }
      onDiscarded(NN) {
        this.parts.delete(NN)
      }
    }

    function dV() {
      return eN.e(82).then((() => eN(68482)))
    }
    class LV {
      constructor(NN) {
        var nN;
        this.deps = NN, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: eN
        } = NN;
        this.recorder = new uV({
          client: eN,
          live: () => {
            var NN;
            return !0 !== (null === (NN = this.viewer) || void 0 === NN ? void 0 : NN.inPlayback)
          },
          viewerOpen: NN.viewerOpen,
          notify: NN.notify,
          download: nN => {
            var eN;
            null === (eN = NN.download) || void 0 === eN || eN.call(NN, nN)
          },
          canDownload: null !== (nN = NN.canDownload) && void 0 !== nN ? nN : () => !0,
          onState: NN.onRecorderState,
          onSaveState: NN.onSaveState
        }), this.parts = new rV(eN, {
          fileReady: (NN, nN, eN) => {
            var tN;
            nN === dN.pd.Edited ? null === (tN = this.viewer) || void 0 === tN || tN.saveDone(eN) : this.recorder.fileReady(nN, eN)
          },
          fileIncomplete: (NN, nN) => {
            this.saveFailed(nN)
          }
        });
        const tN = {
          replayFailed: NN => {
            var nN;
            null === (nN = this.viewer) || void 0 === nN || nN.onFailed(NN)
          },
          replayOption: nN => {
            var eN;
            null === (eN = NN.onReplayOption) || void 0 === eN || eN.call(NN, nN)
          },
          replayUiEvent: nN => {
            var eN;
            null === (eN = NN.onReplayUiEvent) || void 0 === eN || eN.call(NN, nN)
          },
          filePart: (NN, nN, eN) => {
            this.parts.onPart(NN, nN, eN)
          },
          fileReady: NN => {
            this.parts.onReady(NN)
          },
          replayOpened: nN => {
            var eN;
            null === (eN = NN.onReplayOpened) || void 0 === eN || eN.call(NN, nN)
          },
          recorderEvent: NN => {
            var nN;
            switch (NN.what) {
              case dN._c.FileDiscarded:
                this.parts.onDiscarded(NN.save);
                break;
              case dN._c.SaveFailed:
                this.saveFailed(NN.kind);
                break;
              case dN._c.SaveBusy:
                if (null !== (nN = this.viewer) && void 0 !== nN && nN.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(NN);
                break;
              default:
                this.recorder.onEvent(NN)
            }
          }
        };
        this.sink = function(NN, nN) {
          return {
            onReplayEvent: FV(NN, nN)
          }
        }(tN, NN.buffer), this.recorderEvents = fV(tN)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var NN;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (NN = this.deps.loadViewer) && void 0 !== NN ? NN : dV)().catch((NN => {
          throw this.viewerChunk = null, NN
        })), this.viewerChunk.then((NN => (this.viewer ??= new NN.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var NN, nN;
            null === (NN = (nN = this.deps).onViewerChange) || void 0 === NN || NN.call(nN)
          }
        }), this.viewer))))
      }
      activated(NN) {
        this.recorder.activated(NN)
      }
      afterFrame(NN) {
        try {
          NN > 0 && this.recorder.kr()
        } finally {
          var nN;
          null === (nN = this.viewer) || void 0 === nN || nN.afterFrame()
        }
      }
      end() {
        var NN;
        null === (NN = this.viewer) || void 0 === NN || NN.end()
      }
      saveFailed(NN) {
        var nN;
        NN === dN.pd.Edited ? null === (nN = this.viewer) || void 0 === nN || nN.saveFailed(!1) : this.recorder.failed(NN)
      }
    }
    var BV = eN(45365),
      jV = eN(45381),
      TV = eN(7222),
      hV = eN(45502);
    class RV {
      constructor(NN) {
        this.deps = NN, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(NN, nN) {
        if (!this.deps.live() || 0 === NN && 0 === nN) return;
        const eN = (0, UN.t)(0, performance.now()),
          tN = this.deps.dragScale();
        (0, hV.h)((() => {
          (0, UN.x)(dN.ob.MouseDown, 0, 0, 0, eN), (0, UN.x)(dN.ob.MouseMove, 0, NN * tN, nN * tN, 0), (0, UN.x)(dN.ob.MouseUp, 0, 0, 0, eN)
        }))
      }
      move(NN) {
        var nN, eN;
        this.analogue[0] = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.x) && void 0 !== nN ? nN : 0, this.analogue[1] = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.y) && void 0 !== eN ? eN : 0, this.send()
      }
      holdVertical(NN, nN) {
        const eN = "freeCamUp" === NN ? BN.ac.Up : BN.ac.Down;
        this.keys = nN ? this.keys | eN : this.keys & ~eN, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const NN = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== NN && !(0, BN.Qe)(NN, 0, this.analogue, this.keys)
      }
    }
    var XV = eN(6082),
      YV = eN(1224),
      gV = eN(935),
      JV = eN(125),
      iV = eN(11846),
      wV = eN(37337),
      ZV = eN(1189),
      bV = eN(11700);

    function GV() {
      const NN = tN.d.get("clientEscMenuOptions"),
        nN = (0, YV.J)(NN);
      return {
        mouse: (0, JV.isMobile)() ? nN : NN.mouseSensitivity,
        touch: nN,
        fovPercent: (0, YV.q)(NN)
      }
    }

    function sV() {
      const NN = (0, iV.c)(),
        nN = GV().mouse;
      return nN > 0 ? NN / nN : 1
    }

    function cV(NN) {
      const nN = () => {
        NN.setSoundPrefs(tN.d.get("soundVolume"), tN.d.get("soundOnFromAd"))
      };
      let eN = null;
      const ON = () => {
        const {
          showFog: nN,
          enableLighting: ON,
          fogChunkDistance: VN,
          chunkFadeIn: uN
        } = tN.d.get("clientEscMenuOptions"), KN = {
          showFog: nN,
          lighting: ON,
          fogChunks: VN,
          chunkFade: uN,
          cellLight: (0, XV.j)("cellLight") ? (0, XV.j)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        eN && (0, dN.ne)(eN) === (0, dN.ne)(KN) && eN.fogChunks === VN || (eN = KN, NN.setEnvPrefs(eN))
      };
      let VN = null;
      const KN = () => {
        const nN = function() {
          const NN = tN.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: tN.d.get("areNametagsHidden"),
            crouchToggle: NN.crouchIsToggle,
            bhopDisabled: NN.disableBunnyHopping,
            disableBobbing: NN.disableBobbing,
            hitFreezeOff: !NN.hitFreeze,
            hitFreezeFull: NN.hitFreezeFull,
            ezTowering: NN.ezTowering ? (0, gV.g)() : null,
            ezBridging: NN.ezBridging,
            showChunkBorders: NN.showChunkBorders,
            touchWalk: !(0, bV.e)(),
            edgeGuard: NN.touchEdgeGuard,
            edgeGuardLong: (0, ZV.d)(),
            nametagCutDistance: (0, wV.d)()
          }
        }();
        (0, GN.Ye)(VN, nN) || (VN = nN, NN.setUiPrefs(nN))
      };
      let HN = null;
      const FN = () => {
        const nN = GV();
        (0, GN.Ye)(HN, nN) || (HN = nN, NN.setLookPrefs(nN))
      };
      nN(), ON(), KN(), FN();
      const fN = [(0, uN.l)("appManagerUpdated|soundVolume", nN), (0, uN.l)("appManagerUpdated|soundOnFromAd", nN), (0, uN.l)("appManagerUpdated|clientEscMenuOptions", (() => {
        ON(), KN(), FN()
      })), (0, uN.l)(bV.c, KN), (0, uN.l)("appManagerUpdated|enabledDebugFeatures", ON), (0, uN.l)("appManagerUpdated|areNametagsHidden", KN), (0, uN.l)("appManagerUpdated|showDistantNametags", KN), (0, YV.M)(FN)];
      return () => {
        for (const NN of fN) NN()
      }
    }
    var oV = eN(45473),
      yV = eN(45477);
    var CV = (0, yV.d)("lend"),
      MV = (0, yV.d)("starting"),
      DV = (0, yV.d)("generation"),
      pV = (0, yV.d)("end");
    class vV {
      constructor(NN) {
        this.deps = NN, Object.defineProperty(this, pV, {
          value: IV
        }), Object.defineProperty(this, CV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MV, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, DV, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, oV.d)(this, CV)[CV] || (0, oV.d)(this, MV)[MV]
      }
      async start(NN) {
        if (this.active) return "busy";
        const nN = (0, oV.d)(this, DV)[DV];
        (0, oV.d)(this, MV)[MV] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, oV.d)(this, MV)[MV] = !1
        }
        if (nN !== (0, oV.d)(this, DV)[DV]) return "refused";
        const eN = this.deps.beginSave();
        if (!eN) return "refused";
        const tN = Number(BigInt.asUintN(32, NN)),
          ON = Number(BigInt.asUintN(32, NN >> 32n));
        let VN = "refused";
        return this.deps.recorderCall(((NN, nN) => {
          const uN = eN.editState,
            KN = NN.stage(uN.length);
          0 !== KN ? (new Uint8Array(nN.buffer, KN, uN.length).set(uN), NN.qHN(eN.headLen, tN, ON) && (VN = "sealing")) : VN = "tooLarge"
        }), !0), "sealing" !== VN ? (eN.end(), VN) : ((0, oV.d)(this, CV)[CV] = eN, "sealing")
      }
      beforeRecorderStep() {
        const NN = (0, oV.d)(this, CV)[CV];
        if (!NN) return null;
        let nN = -1,
          eN = 0;
        if (!this.deps.recorderCall((NN => {
            nN = NN.AHN(), nN > 0 && (eN = NN.NFN())
          }))) return (0, oV.d)(this, pV)[pV](NN, "stopped");
        if (nN < 0) return (0, oV.d)(this, pV)[pV](NN, "read");
        if (0 === nN) return null;
        const tN = NN.head(eN, nN);
        let ON = !1;
        if (tN && this.deps.recorderCall(((NN, eN) => {
            const VN = NN.stage(nN);
            0 !== VN && (new Uint8Array(eN.buffer, VN, nN).set(tN), ON = !0)
          }), !0), ON) return null;
        const VN = NN.givenUp();
        this.deps.recorderCall((NN => {
          NN.nFN()
        }));
        const uN = (0, oV.d)(this, pV)[pV](NN, VN ? "givenUp" : "stopped");
        return VN && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), uN
      }
      stop() {
        (0, oV.d)(this, DV)[DV]++;
        const NN = (0, oV.d)(this, CV)[CV];
        NN && (this.deps.recorderCall((NN => {
          NN.nFN()
        })), (0, oV.d)(this, pV)[pV](NN, "stopped"))
      }
    }

    function IV(NN, nN) {
      return (0, oV.d)(this, CV)[CV] = null, NN.end(), nN
    }

    function SV(NN, nN) {
      const eN = new Uint8Array(4),
        tN = new DataView(eN.buffer);
      return tN.setUint8(0, NN ? 1 : 0), tN.setUint16(2, Math.max(0, Math.min(65535, Math.round(nN))), !0), eN
    }

    function kV(NN, nN) {
      return NN > function(NN) {
        return 16777216 + 314572.8 * Math.max(0, NN)
      }(nN) + 33554432
    }
    let UV = null;

    function QV(NN) {
      return UV ??= async function(NN) {
        const nN = NN.loadInFlight();
        nN && await nN.catch((() => {}));
        if (NN.trapped()) return "trapped";
        if (NN.busy() || !kV(NN.memoryBytes(), NN.clipSeconds())) return "jr";
        NN.unload();
        let eN = !1;
        try {
          eN = await NN.load()
        } catch {
          eN = !1
        }
        if (!eN) return NN.trapped() ? "trapped" : NN.SB() ? "SB" : "failed";
        return "recycled"
      }(NN).finally((() => {
        UV = null
      })), UV
    }
    const lV = "Replay recording couldn't load, so try again.",
      xV = "Replay recording stopped working, so reload the page to record replays again.",
      aV = new Set([dN.cd.ToggleRecording, dN.cd.SaveClip]);
    var PV = (0, yV.d)("bindings"),
      EV = (0, yV.d)("module"),
      mV = (0, yV.d)("memory"),
      WV = (0, yV.d)("trapped"),
      zV = (0, yV.d)("SB"),
      qV = (0, yV.d)("recycleDue"),
      AV = (0, yV.d)("loading"),
      Nu = (0, yV.d)("generation"),
      nu = (0, yV.d)("viewDrawn"),
      eu = (0, yV.d)("clip"),
      tu = (0, yV.d)("session"),
      Ou = (0, yV.d)("control"),
      Vu = (0, yV.d)("deferred"),
      uu = (0, yV.d)("coreU8"),
      Ku = (0, yV.d)("coreU32"),
      Hu = (0, yV.d)("moduleU8"),
      Fu = (0, yV.d)("edited"),
      fu = (0, yV.d)("sendSession"),
      ru = (0, yV.d)("checkNotInEvents"),
      du = (0, yV.d)("clipping"),
      Lu = (0, yV.d)("busy"),
      Bu = (0, yV.d)("use"),
      ju = (0, yV.d)("ensureLoaded"),
      Tu = (0, yV.d)("loadOnce"),
      hu = (0, yV.d)("recycleAfterStep"),
      Ru = (0, yV.d)("settleRecycle"),
      Xu = (0, yV.d)("load"),
      Yu = (0, yV.d)("attach"),
      gu = (0, yV.d)("resendHeld"),
      Ju = (0, yV.d)("recycle"),
      iu = (0, yV.d)("send"),
      wu = (0, yV.d)("unload"),
      Zu = (0, yV.d)("dropModule"),
      bu = (0, yV.d)("coreBytes"),
      Gu = (0, yV.d)("coreWords"),
      su = (0, yV.d)("moduleBytes"),
      cu = (0, yV.d)("loadFailed"),
      ou = (0, yV.d)("call"),
      yu = (0, yV.d)("guard"),
      Cu = (0, yV.d)("trapOn");
    class Mu {
      constructor(NN) {
        this.deps = NN, Object.defineProperty(this, Cu, {
          value: OK
        }), Object.defineProperty(this, yu, {
          value: tK
        }), Object.defineProperty(this, ou, {
          value: eK
        }), Object.defineProperty(this, cu, {
          value: nK
        }), Object.defineProperty(this, su, {
          value: NK
        }), Object.defineProperty(this, Gu, {
          value: Au
        }), Object.defineProperty(this, bu, {
          value: qu
        }), Object.defineProperty(this, Zu, {
          value: zu
        }), Object.defineProperty(this, wu, {
          value: Wu
        }), Object.defineProperty(this, iu, {
          value: mu
        }), Object.defineProperty(this, Ju, {
          value: Eu
        }), Object.defineProperty(this, gu, {
          value: Pu
        }), Object.defineProperty(this, Yu, {
          value: au
        }), Object.defineProperty(this, Xu, {
          value: xu
        }), Object.defineProperty(this, Ru, {
          value: lu
        }), Object.defineProperty(this, hu, {
          value: Qu
        }), Object.defineProperty(this, Tu, {
          value: Uu
        }), Object.defineProperty(this, ju, {
          value: ku
        }), Object.defineProperty(this, Bu, {
          value: Su
        }), Object.defineProperty(this, Lu, {
          value: Iu
        }), Object.defineProperty(this, du, {
          value: vu
        }), Object.defineProperty(this, ru, {
          value: pu
        }), Object.defineProperty(this, fu, {
          value: Du
        }), Object.defineProperty(this, PV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, WV, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, zV, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, qV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, AV, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Nu, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, nu, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, eu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ou, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Vu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ku, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fu, {
          writable: !0,
          value: void 0
        }), (0, oV.d)(this, Fu)[Fu] = new vV({
          ensureLoaded: () => (0, oV.d)(this, ju)[ju](),
          recorderCall: (NN, nN) => {
            nN && (0, oV.d)(this, ru)[ru]("an edited save's stage");
            const eN = (0, oV.d)(this, ou)[ou](((nN, eN) => (NN(nN, eN), !0)));
            return null !== eN && void 0 !== eN && eN
          },
          beginSave: NN.beginSave,
          givenUp: NN.givenUp
        })
      }
      get active() {
        return null !== (0, oV.d)(this, EV)[EV]
      }
      get trapped() {
        return (0, oV.d)(this, WV)[WV]
      }
      get loading() {
        return null !== (0, oV.d)(this, AV)[AV]
      }
      prefetch() {
        (0, oV.d)(this, zV)[zV] || (0, oV.d)(this, WV)[WV] || (0, oV.d)(this, EV)[EV] || (0, oV.d)(this, AV)[AV] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, oV.d)(this, nu)[nu] = !0, (0, oV.d)(this, du)[du]() && (0, oV.d)(this, Bu)[Bu]()
      }
      prefs(NN, nN) {
        (0, oV.d)(this, eu)[eu] = {
          on: NN,
          seconds: nN
        }, (0, oV.d)(this, iu)[iu](dN.Xc.Prefs, SV(NN, nN)), NN && (0, oV.d)(this, nu)[nu] && (0, oV.d)(this, Bu)[Bu]()
      }
      control(NN) {
        const nN = function(NN) {
          return new Uint8Array([NN, 0, 0, 0])
        }(NN);
        if (aV.has(NN)) {
          if (!(0, oV.d)(this, WV)[WV]) return (0, oV.d)(this, EV)[EV] ? void(0, oV.d)(this, iu)[iu](dN.Xc.Control, nN) : ((0, oV.d)(this, Ou)[Ou] = nN, void(0, oV.d)(this, Bu)[Bu]());
          this.deps.failed(xV)
        } else(0, oV.d)(this, zV)[zV] || this.deps.coreCommand(dN.Xc.Control, nN)
      }
      session(NN) {
        (0, oV.d)(this, tu)[tu] = NN, (0, oV.d)(this, fu)[fu](NN)
      }
      filePartDone(NN, nN) {
        (0, oV.d)(this, iu)[iu](dN.Xc.FilePartDone, function(NN, nN) {
          const eN = new Uint8Array(8),
            tN = new DataView(eN.buffer);
          return tN.setUint32(0, NN, !0), tN.setUint32(4, nN, !0), eN
        }(NN, nN))
      }
      fileDone(NN) {
        return (0, oV.d)(this, iu)[iu](dN.Xc.FileDone, function(NN) {
          const nN = new Uint8Array(4);
          return new DataView(nN.buffer).setUint32(0, NN, !0), nN
        }(NN)), (0, oV.d)(this, hu)[hu]()
      }
      saveEdited(NN) {
        return (0, oV.d)(this, ru)[ru]("saveEdited"), (0, oV.d)(this, Fu)[Fu].start(NN)
      }
      afterFrame() {
        if (!(0, oV.d)(this, EV)[EV]) return;
        "read" === (0, oV.d)(this, Fu)[Fu].beforeRecorderStep() && (0, oV.d)(this, hu)[hu]();
        const NN = (0, oV.d)(this, qV)[qV];
        (0, oV.d)(this, qV)[qV] = null;
        const nN = (0, oV.d)(this, EV)[EV],
          eN = (0, oV.d)(this, mV)[mV];
        if (!nN || !eN) return void(null === NN || void 0 === NN || NN.resolve((0, oV.d)(this, WV)[WV] ? "trapped" : "jr"));
        const {
          core: tN
        } = this.deps, ON = tN.PKN(2);
        let VN, uN, KN, HN, FN = 0,
          fN = 0;
        if (0 !== ON) {
          var rN, dN;
          const NN = (0, oV.d)(this, Gu)[Gu]();
          FN = null !== (rN = NN[ON >>> 2]) && void 0 !== rN ? rN : 0, fN = null !== (dN = NN[1 + (ON >>> 2)]) && void 0 !== dN ? dN : 0
        }
        try {
          if (fN > 0) {
            const NN = nN.feed(fN);
            0 !== NN && (0, oV.d)(this, su)[su](eN).set((0, oV.d)(this, bu)[bu]().subarray(FN, FN + fN), NN)
          }
          VN = nN.step(), uN = nN.OFN(), KN = nN.VFN(), HN = nN.uFN()
        } catch (LN) {
          if (!(0, oV.d)(this, Cu)[Cu](LN)) throw null === NN || void 0 === NN || NN.resolve("jr"), LN;
          return void(null === NN || void 0 === NN || NN.resolve("trapped"))
        }
        if (VN > 0) {
          const NN = tN.xKN(2, VN);
          0 !== NN && (0, oV.d)(this, bu)[bu]().set((0, oV.d)(this, su)[su](eN).subarray(uN, uN + VN), NN)
        }
        if (KN > 0) {
          (0, oV.d)(this, Vu)[Vu] = [];
          try {
            this.deps.events(new Uint8Array(eN.buffer, HN, KN), eN)
          } catch (LN) {
            throw null === NN || void 0 === NN || NN.resolve("jr"), LN
          } finally {
            const NN = (0, oV.d)(this, Vu)[Vu];
            (0, oV.d)(this, Vu)[Vu] = null;
            for (const [nN, eN] of NN)(0, oV.d)(this, iu)[iu](nN, eN)
          }
        }
        if (!(0, oV.d)(this, du)[du]() && !(0, oV.d)(this, Lu)[Lu]()) return (0, oV.d)(this, wu)[wu](), void(null === NN || void 0 === NN || NN.resolve("jr"));
        null === NN || void 0 === NN || NN.resolve((0, oV.d)(this, Ju)[Ju]())
      }
      dispose() {
        (0, oV.d)(this, zV)[zV] = !0, (0, oV.d)(this, wu)[wu]()
      }
    }

    function Du(NN) {
      (0, oV.d)(this, iu)[iu](dN.Xc.Session, function(NN) {
        const nN = new TextEncoder,
          eN = nN.encode(NN.game).subarray(0, 65535),
          tN = nN.encode(NN.lobby).subarray(0, 65535),
          ON = new Uint8Array(22 + eN.length + 2 + tN.length),
          VN = new DataView(ON.buffer);
        VN.setFloat64(0, NN.unixMs, !0), VN.setBigUint64(8, BigInt.asUintN(64, NN.session), !0), VN.setUint8(16, NN.lobbyType);
        let uN = 20;
        for (const KN of [eN, tN]) VN.setUint16(uN, KN.length, !0), ON.set(KN, uN + 2), uN += 2 + KN.length;
        return ON
      }({
        ...NN,
        unixMs: this.deps.unixNow()
      }))
    }

    function pu(NN) {
      false
    }

    function vu() {
      var NN, nN;
      return null !== (NN = null === (nN = (0, oV.d)(this, eu)[eu]) || void 0 === nN ? void 0 : nN.on) && void 0 !== NN && NN
    }

    function Iu() {
      const NN = (0, oV.d)(this, EV)[EV];
      let nN = !0;
      if (NN) try {
        nN = NN.busy()
      } catch (eN) {
        if (!(0, oV.d)(this, Cu)[Cu](eN)) throw eN
      }
      return nN || (0, oV.d)(this, Fu)[Fu].active
    }
    async function Su() {
      !(0, oV.d)(this, zV)[zV] && this.deps.allowed() ? await (0, oV.d)(this, ju)[ju]() : (0, oV.d)(this, Ou)[Ou] = null
    }

    function ku() {
      return (0, oV.d)(this, WV)[WV] || (0, oV.d)(this, zV)[zV] ? Promise.resolve(!1) : (0, oV.d)(this, EV)[EV] ? Promise.resolve(!0) : ((0, oV.d)(this, AV)[AV] ??= (0, oV.d)(this, Tu)[Tu](), (0, oV.d)(this, AV)[AV])
    }
    async function Uu() {
      let NN = !1;
      try {
        return NN = await (0, oV.d)(this, Xu)[Xu](), NN
      } finally {
        NN || ((0, oV.d)(this, Ou)[Ou] = null), (0, oV.d)(this, AV)[AV] = null
      }
    }

    function Qu() {
      if (!(0, oV.d)(this, EV)[EV]) return Promise.resolve((0, oV.d)(this, WV)[WV] ? "trapped" : "jr");
      if (!(0, oV.d)(this, qV)[qV]) {
        let NN = () => {};
        const nN = new Promise((nN => {
          NN = nN
        }));
        (0, oV.d)(this, qV)[qV] = {
          promise: nN,
          resolve: NN
        }
      }
      return (0, oV.d)(this, qV)[qV].promise
    }

    function lu(NN) {
      const nN = (0, oV.d)(this, qV)[qV];
      (0, oV.d)(this, qV)[qV] = null, null === nN || void 0 === nN || nN.resolve(NN)
    }
    async function xu() {
      let NN = (0, oV.d)(this, PV)[PV];
      if (!NN) {
        const nN = (0, oV.d)(this, Nu)[Nu];
        try {
          NN = await this.deps.load()
        } catch (eN) {
          return nN === (0, oV.d)(this, Nu)[Nu] && await (0, oV.d)(this, cu)[cu](eN), !1
        }
        if (nN !== (0, oV.d)(this, Nu)[Nu]) return this.deps.unload(), !1;
        const tN = NN,
          ON = (0, oV.d)(this, yu)[yu]((() => tN.NHN()));
        if (void 0 === ON) return !1;
        const VN = this.deps.core.nHN();
        if (ON !== VN) return await (0, oV.d)(this, cu)[cu](new Error(`recorder port version ${ON}, the core's ${VN}`)), !1;
        (0, oV.d)(this, PV)[PV] = NN
      }
      const nN = NN;
      try {
        if (!(0, oV.d)(this, yu)[yu]((() => ((0, oV.d)(this, EV)[EV] = new nN.KFN, (0, oV.d)(this, mV)[mV] = nN.eFN(), !0)))) return !1;
        (0, oV.d)(this, gu)[gu]();
        const NN = (0, oV.d)(this, Ou)[Ou];
        return (0, oV.d)(this, Ou)[Ou] = null, NN && (0, oV.d)(this, iu)[iu](dN.Xc.Control, NN), (0, oV.d)(this, Yu)[Yu]()
      } catch (eN) {
        return (0, oV.d)(this, wu)[wu](), await (0, oV.d)(this, cu)[cu](eN), !1
      }
    }

    function au() {
      return this.deps.core.aKN(0), 1 === this.deps.core.aKN(1) || ((0, oV.d)(this, wu)[wu](), this.deps.failed(lV), !1)
    }

    function Pu() {
      (0, oV.d)(this, eu)[eu] && (0, oV.d)(this, iu)[iu](dN.Xc.Prefs, SV((0, oV.d)(this, eu)[eu].on, (0, oV.d)(this, eu)[eu].seconds)), (0, oV.d)(this, tu)[tu] && (0, oV.d)(this, fu)[fu]((0, oV.d)(this, tu)[tu])
    }

    function Eu() {
      return QV({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var NN, nN;
          return null !== (NN = null === (nN = (0, oV.d)(this, eu)[eu]) || void 0 === nN ? void 0 : nN.seconds) && void 0 !== NN ? NN : 0
        },
        trapped: () => (0, oV.d)(this, WV)[WV],
        busy: () => (0, oV.d)(this, Lu)[Lu](),
        loadInFlight: () => (0, oV.d)(this, AV)[AV],
        SB: () => (0, oV.d)(this, zV)[zV],
        unload: () => {
          (0, oV.d)(this, wu)[wu]()
        },
        load: () => (0, oV.d)(this, ju)[ju]()
      })
    }

    function mu(NN, nN) {
      (0, oV.d)(this, Vu)[Vu] ? (0, oV.d)(this, Vu)[Vu].push([NN, nN]): (0, oV.d)(this, ou)[ou](((eN, tN) => {
        const ON = eN.tFN(nN.length);
        0 !== ON && (new Uint8Array(tN.buffer, ON, nN.length).set(nN), eN.command(NN, nN.length))
      }))
    }

    function Wu() {
      (0, oV.d)(this, Nu)[Nu]++, (0, oV.d)(this, Ru)[Ru]("jr"), (0, oV.d)(this, Fu)[Fu].stop(), this.deps.core.aKN(0), (0, oV.d)(this, Zu)[Zu](), (0, oV.d)(this, WV)[WV] || ((0, oV.d)(this, PV)[PV] = null, this.deps.unload())
    }

    function zu() {
      (0, oV.d)(this, ou)[ou]((NN => {
        NN.free()
      })), (0, oV.d)(this, EV)[EV] = null, (0, oV.d)(this, mV)[mV] = null, (0, oV.d)(this, Hu)[Hu] = null
    }

    function qu() {
      var NN;
      const nN = this.deps.coreBuffer();
      return (null === (NN = (0, oV.d)(this, uu)[uu]) || void 0 === NN ? void 0 : NN.buffer) !== nN && ((0, oV.d)(this, uu)[uu] = new Uint8Array(nN)), (0, oV.d)(this, uu)[uu]
    }

    function Au() {
      var NN;
      const nN = this.deps.coreBuffer();
      return (null === (NN = (0, oV.d)(this, Ku)[Ku]) || void 0 === NN ? void 0 : NN.buffer) !== nN && ((0, oV.d)(this, Ku)[Ku] = new Uint32Array(nN, 0, nN.byteLength >>> 2)), (0, oV.d)(this, Ku)[Ku]
    }

    function NK(NN) {
      var nN;
      const eN = NN.buffer;
      return (null === (nN = (0, oV.d)(this, Hu)[Hu]) || void 0 === nN ? void 0 : nN.buffer) !== eN && ((0, oV.d)(this, Hu)[Hu] = new Uint8Array(eN)), (0, oV.d)(this, Hu)[Hu]
    }
    async function nK(NN) {
      await this.deps.staleOr(NN, (() => {
        this.deps.failed(lV)
      }))
    }

    function eK(NN) {
      const nN = (0, oV.d)(this, EV)[EV],
        eN = (0, oV.d)(this, mV)[mV];
      if (nN && eN) return (0, oV.d)(this, yu)[yu]((() => NN(nN, eN)))
    }

    function tK(NN) {
      if (!(0, oV.d)(this, WV)[WV]) try {
        return NN()
      } catch (nN) {
        if (!(0, oV.d)(this, Cu)[Cu](nN)) throw nN;
        return
      }
    }

    function OK(NN) {
      return NN instanceof WebAssembly.RuntimeError && ((0, oV.d)(this, WV)[WV] = !0, (0, oV.d)(this, EV)[EV] = null, (0, oV.d)(this, mV)[mV] = null, (0, oV.d)(this, Hu)[Hu] = null, (0, oV.d)(this, PV)[PV] = null, (0, oV.d)(this, Ou)[Ou] = null, (0, oV.d)(this, Ru)[Ru]("trapped"), this.deps.core.aKN(0), (0, oV.d)(this, Fu)[Fu].stop(), this.deps.crash(this.deps.markTrapped(NN)), this.deps.failed(xV), !0)
    }
    var VK = eN(42972);
    const uK = new Map([
      ["skyblock", () => eN.e(66).then((() => eN(42968)))]
    ]);

    function KK(NN) {
      const nN = uK.get(NN);
      return nN ? nN().then((() => {
        const nN = (0, VK.d)(NN);
        if (!nN) throw new Error(`${NN}'s replay hook module registered no hook`);
        return nN
      })) : null
    }
    class HK {
      constructor(NN) {
        this.deps = NN, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(NN) {
        if (this.pending.clear(), NN === this.game && null !== this.hook) return void(this.all = !0);
        const nN = ++this.generation;
        this.game = NN, this.hook = null, this.all = !1;
        const eN = this.deps.loadHook(NN);
        null === eN || void 0 === eN || eN.then((NN => {
          nN === this.generation && (this.hook = NN, this.all = !0)
        }), (NN => {
          nN === this.generation && this.deps.onError(NN)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(NN) {
        null === this.hook || this.all || this.pending.set(NN, !0)
      }
      entityInfoChanged(NN) {
        null === this.hook || this.all || this.pending.has(NN) || this.pending.set(NN, !1)
      }
      flush(NN) {
        const {
          hook: nN
        } = this;
        if (null === nN || !NN || !this.all && 0 === this.pending.size) return;
        const eN = this.deps.cmd();
        if (null === eN) return;
        const {
          api: tN
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: NN,
            count: nN
          } = Kt(tN, this.ids);
          this.ids = NN;
          for (let eN = 0; eN < nN; eN++) this.pending.set(NN[eN], !0)
        }
        const ON = this.ids = Ht(this.ids, this.pending.size);
        let VN = 0;
        for (const FN of this.pending.keys()) ON[VN++] = FN;
        const uN = [],
          KN = Ft(tN, ON, VN, ((NN, nN) => {
            null !== nN && uN.push({
              serverId: NN,
              info: nN,
              spawned: !0 === this.pending.get(NN)
            })
          }));
        if (KN) {
          this.pending.clear();
          for (const {
              serverId: NN,
              info: tN,
              spawned: ON
            }
            of uN) try {
            nN(tN, {
              setFacingTolerance: nN => {
                null === nN && ON || ce(eN, NN, nN) || this.pending.set(NN, ON)
              }
            })
          } catch (HN) {
            this.deps.onError(HN)
          }
        }
      }
    }
    var FK = (0, yV.d)("bindings"),
      fK = (0, yV.d)("module"),
      rK = (0, yV.d)("memory"),
      dK = (0, yV.d)("trapped"),
      LK = (0, yV.d)("generation"),
      BK = (0, yV.d)("loading"),
      jK = (0, yV.d)("lend"),
      TK = (0, yV.d)("givenUp"),
      hK = (0, yV.d)("afterSave"),
      RK = (0, yV.d)("opens"),
      XK = (0, yV.d)("saveAskedAt"),
      YK = (0, yV.d)("unload"),
      gK = (0, yV.d)("dropModule"),
      JK = (0, yV.d)("loadFailed"),
      iK = (0, yV.d)("saveReadsBody"),
      wK = (0, yV.d)("command"),
      ZK = (0, yV.d)("call"),
      bK = (0, yV.d)("guard"),
      GK = (0, yV.d)("trapOn");
    class sK {
      constructor(NN) {
        this.deps = NN, Object.defineProperty(this, GK, {
          value: vK
        }), Object.defineProperty(this, bK, {
          value: pK
        }), Object.defineProperty(this, ZK, {
          value: DK
        }), Object.defineProperty(this, wK, {
          value: MK
        }), Object.defineProperty(this, iK, {
          get: CK,
          set: void 0
        }), Object.defineProperty(this, JK, {
          value: yK
        }), Object.defineProperty(this, gK, {
          value: oK
        }), Object.defineProperty(this, YK, {
          value: cK
        }), Object.defineProperty(this, FK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, LK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, BK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, jK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, XK, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, oV.d)(this, fK)[fK] && null === (0, oV.d)(this, hK)[hK]
      }
      async open(NN, nN) {
        if ((0, oV.d)(this, dK)[dK]) return dN.ld.ModuleTrap;
        let eN = (0, oV.d)(this, FK)[FK];
        if (!eN) {
          const NN = (0, oV.d)(this, LK)[LK];
          (0, oV.d)(this, BK)[BK]++;
          try {
            eN = await this.deps.load()
          } catch (ON) {
            return (0, oV.d)(this, BK)[BK]--, NN !== (0, oV.d)(this, LK)[LK] ? "stopped" : (0, oV.d)(this, JK)[JK](ON, nN)
          }
          if ((0, oV.d)(this, BK)[BK]--, NN !== (0, oV.d)(this, LK)[LK]) return (0, oV.d)(this, FK)[FK] || 0 !== (0, oV.d)(this, BK)[BK] || (0, oV.d)(this, dK)[dK] || this.deps.unload(), "stopped";
          if ((0, oV.d)(this, dK)[dK]) return dN.ld.ModuleTrap;
          const tN = eN.NHN(),
            VN = this.deps.core.nHN();
          if (tN !== VN) return (0, oV.d)(this, JK)[JK](new Error(`replay port version ${tN}, the core's ${VN}`), nN);
          (0, oV.d)(this, FK)[FK] = eN
        }
        if (!(0, oV.d)(this, fK)[fK]) {
          const NN = eN;
          if (!(0, oV.d)(this, bK)[bK]((() => {
              (0, oV.d)(this, fK)[fK] = new NN.HFN, (0, oV.d)(this, rK)[rK] = NN.FFN()
            }))) return dN.ld.ModuleTrap
        }
        let tN = !1;
        return (0, oV.d)(this, ZK)[ZK](((nN, eN) => {
          null !== (0, oV.d)(this, hK)[hK] && nN.step(0, 0);
          const ON = nN.stage(NN.length);
          0 !== ON && (new Uint8Array(eN.buffer, ON, NN.length).set(NN), nN.open(), (0, oV.d)(this, TK)[TK] = (0, oV.d)(this, jK)[jK], (0, oV.d)(this, hK)[hK] = null, (0, oV.d)(this, RK)[RK]++, tN = !0)
        })) ? tN ? "opening" : dN.ld.TooLarge : dN.ld.ModuleTrap
      }
      beforeFrame(NN) {
        const nN = (0, oV.d)(this, fK)[fK],
          eN = (0, oV.d)(this, rK)[rK];
        if (!nN || !eN || null !== (0, oV.d)(this, hK)[hK]) return;
        const {
          core: tN
        } = this.deps, ON = tN.qKN(NN);
        if (ON < 0) return;
        const VN = Math.floor(ON);
        let uN, KN;
        try {
          uN = nN.step(VN, ON - VN), KN = nN.OFN()
        } catch (FN) {
          return void(0, oV.d)(this, GK)[GK](FN)
        }
        const HN = tN.xKN(1, uN);
        if (0 === HN) {
          const NN = (0, oV.d)(this, ZK)[ZK]((NN => {
            NN.close()
          }));
          if (!NN) return;
          return (0, oV.d)(this, iK)[iK] ? (0, oV.d)(this, hK)[hK] = "drop" : (0, oV.d)(this, gK)[gK](), void tN.zKN(dN.ld.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), HN, uN).set(new Uint8Array(eN.buffer, KN, uN))
      }
      play() {
        (0, oV.d)(this, wK)[wK]((NN => {
          NN.play()
        }))
      }
      pause() {
        (0, oV.d)(this, wK)[wK]((NN => {
          NN.pause()
        }))
      }
      seek(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, oV.d)(this, wK)[wK]((eN => {
          eN.seek(NN, nN)
        }))
      }
      setMark(NN, nN) {
        return (0, oV.d)(this, wK)[wK]((eN => {
          eN.fFN(NN, nN)
        }))
      }
      addKeyframe(NN, nN) {
        return (0, oV.d)(this, wK)[wK]((eN => {
          eN.rFN(NN[0], NN[1], NN[2], nN[0], nN[1], nN[2])
        }))
      }
      setKeyframe(NN, nN) {
        return (0, oV.d)(this, wK)[wK]((eN => {
          eN.dFN(NN, nN)
        }))
      }
      moveKeyframe(NN, nN) {
        return (0, oV.d)(this, wK)[wK]((eN => {
          eN.LFN(NN, nN)
        }))
      }
      deleteKeyframes(NN, nN) {
        return (0, oV.d)(this, wK)[wK]((eN => {
          eN.BFN(NN, nN)
        }))
      }
      crop(NN, nN) {
        return null === (0, oV.d)(this, jK)[jK] && (0, oV.d)(this, wK)[wK]((eN => {
          eN.crop(NN, nN)
        }))
      }
      beginSave() {
        const NN = (0, oV.d)(this, XK)[XK];
        if ((0, oV.d)(this, XK)[XK] = null, null !== NN && NN !== (0, oV.d)(this, RK)[RK]) return null;
        let nN = 0,
          eN = null;
        if ((0, oV.d)(this, ZK)[ZK](((NN, tN) => {
            nN = NN.save(), 0 !== nN && (eN = new Uint8Array(tN.buffer, NN.jFN(), NN.TFN()).slice())
          })), 0 === nN || !eN) return null;
        const tN = {
          headLen: nN,
          editState: eN,
          givenUp: () => (0, oV.d)(this, TK)[TK] === tN,
          head: (NN, nN) => {
            if ((0, oV.d)(this, jK)[jK] !== tN || !(0, oV.d)(this, iK)[iK]) return null;
            let eN = null;
            return (0, oV.d)(this, ZK)[ZK](((tN, ON) => {
              const VN = tN.hFN();
              0 !== VN && NN >= 0 && nN >= 0 && NN + nN <= VN && (eN = new Uint8Array(ON.buffer, tN.RFN() + NN, nN))
            })), eN
          },
          end: () => {
            if ((0, oV.d)(this, jK)[jK] !== tN) return;
            (0, oV.d)(this, jK)[jK] = null, (0, oV.d)(this, TK)[TK] = null, (0, oV.d)(this, ZK)[ZK]((NN => {
              NN.XFN()
            }));
            const NN = (0, oV.d)(this, hK)[hK];
            (0, oV.d)(this, hK)[hK] = null, "unload" === NN ? (0, oV.d)(this, YK)[YK]() : "drop" === NN && (0, oV.d)(this, gK)[gK]()
          }
        };
        return (0, oV.d)(this, jK)[jK] = tN, tN
      }
      askSave() {
        (0, oV.d)(this, XK)[XK] = (0, oV.d)(this, RK)[RK]
      }
      setSpeed(NN) {
        (0, oV.d)(this, wK)[wK]((nN => {
          nN.YFN(NN)
        }))
      }
      setCameraMode(NN) {
        (0, oV.d)(this, wK)[wK]((nN => {
          nN.gFN(NN)
        }))
      }
      close() {
        (0, oV.d)(this, wK)[wK]((NN => {
          NN.close()
        }))
      }
      stop() {
        (0, oV.d)(this, LK)[LK]++, (0, oV.d)(this, iK)[iK] && ((0, oV.d)(this, ZK)[ZK]((NN => {
          NN.close()
        })), (0, oV.d)(this, fK)[fK]) ? (0, oV.d)(this, hK)[hK] = "unload" : (0, oV.d)(this, YK)[YK]()
      }
    }

    function cK() {
      (0, oV.d)(this, gK)[gK](), (0, oV.d)(this, dK)[dK] || ((0, oV.d)(this, FK)[FK] = null, this.deps.unload())
    }

    function oK() {
      (0, oV.d)(this, ZK)[ZK]((NN => {
        NN.free()
      })), (0, oV.d)(this, fK)[fK] = null, (0, oV.d)(this, rK)[rK] = null
    }
    async function yK(NN, nN) {
      return await this.deps.staleOr(NN, (() => {}), {
        beforeReload: nN
      }) ? "reloading" : dN.ld.ModuleLoad
    }

    function CK() {
      return null !== (0, oV.d)(this, jK)[jK] && (0, oV.d)(this, TK)[TK] !== (0, oV.d)(this, jK)[jK]
    }

    function MK(NN) {
      return null === (0, oV.d)(this, hK)[hK] && (0, oV.d)(this, ZK)[ZK](NN)
    }

    function DK(NN) {
      const nN = (0, oV.d)(this, fK)[fK],
        eN = (0, oV.d)(this, rK)[rK];
      return !(!nN || !eN) && (0, oV.d)(this, bK)[bK]((() => {
        NN(nN, eN)
      }))
    }

    function pK(NN) {
      if ((0, oV.d)(this, dK)[dK]) return !1;
      try {
        return NN(), !0
      } catch (nN) {
        return (0, oV.d)(this, GK)[GK](nN), !1
      }
    }

    function vK(NN) {
      if (!(NN instanceof WebAssembly.RuntimeError)) throw NN;
      (0, oV.d)(this, dK)[dK] = !0, (0, oV.d)(this, fK)[fK] = null, (0, oV.d)(this, rK)[rK] = null, (0, oV.d)(this, FK)[FK] = null, this.deps.crash(this.deps.markTrapped(NN)), this.deps.core.zKN(dN.ld.ModuleTrap)
    }
    var IK = eN(8934),
      SK = eN(45599);
    const kK = "[bloxd-wasm-client]";
    const UK = String(VV);

    function QK(NN) {
      return null === NN || NN === UK ? void 0 : NN
    }

    function lK(NN) {
      var nN, eN, tN, ON, VN, KN, HN;
      switch (NN.what) {
        case dN.td.FlyingText: {
          let nN;
          try {
            nN = JSON.parse(NN.contentJson)
          } catch (FN) {
            return void console.warn(`${kK} a replay's flying text isn't JSON`, FN)
          }
          uN.k.dr("forceFlyingMiddleMessage", {
            content: nN,
            pV: NN.pV,
            angle: NN.angle,
            vV: NN.vV
          });
          break
        }
        case dN.td.PlayerKilled:
          (0, SK.d)({
            kind: "killed",
            body: {
              deadEId: null !== (nN = QK(NN.dead)) && void 0 !== nN ? nN : "",
              killerEId: QK(NN.killer),
              withItem: null !== (eN = NN.withItem) && void 0 !== eN ? eN : "",
              killstreak: NN.killstreak
            }
          });
          break;
        case dN.td.Killfeed:
          (0, SK.d)({
            kind: "custom",
            body: {
              killer: {
                eId: QK(NN.killerId),
                name: null !== (tN = NN.killerName) && void 0 !== tN ? tN : void 0,
                colour: null !== (ON = NN.killerColour) && void 0 !== ON ? ON : void 0
              },
              victim: {
                eId: QK(NN.victimId),
                name: null !== (VN = NN.victimName) && void 0 !== VN ? VN : void 0,
                colour: null !== (KN = NN.victimColour) && void 0 !== KN ? KN : void 0
              },
              withItem: null !== (HN = NN.withItem) && void 0 !== HN ? HN : ""
            }
          })
      }
    }
    const xK = "[bloxd-wasm-client]";

    function aK(NN) {
      if (void 0 === NN || null === NN || "" === NN) return null;
      const nN = Number(NN);
      return Number.isInteger(nN) && nN > VV && nN <= 2147483647 ? nN : null
    }

    function PK(NN) {
      return {
        id: aK(NN.eId),
        name: "string" === typeof NN.name ? NN.name : null,
        colour: "string" === typeof NN.colour ? NN.colour : null
      }
    }

    function EK(NN) {
      const nN = (0, jV.l)(jt.uc.PlayerKilled, (nN => {
          var eN, tN;
          const ON = (0, BV.g)(nN);
          if (!(0, BV.c)(ON)) return;
          const {
            deadEId: VN,
            killerEId: uN,
            withItem: KN,
            killstreak: HN
          } = ON;
          NN.recordPlayerKilled(null !== (eN = aK(VN)) && void 0 !== eN ? eN : VV, null !== (tN = aK(uN)) && void 0 !== tN ? tN : VV, "number" === typeof HN ? HN : 0, "string" === typeof KN ? KN : "")
        })),
        eN = (0, jV.l)(jt.uc.CustomKillfeed, (nN => {
          const eN = (0, BV.g)(nN);
          if (!(0, BV.c)(eN) || !(0, BV.c)(eN.killer) || !(0, BV.c)(eN.victim)) return;
          const {
            killer: tN,
            victim: ON,
            withItem: VN
          } = eN;
          NN.recordKillfeed(PK(tN), PK(ON), "string" === typeof VN ? VN : null)
        }));
      return () => {
        nN(), eN()
      }
    }

    function mK(NN) {
      let nN = null;
      const eN = () => {
        const {
          enableClipping: eN,
          clipDurationSeconds: ON
        } = tN.d.get("clientEscMenuOptions"), VN = `${eN}:${ON}`;
        VN !== nN && (nN = VN, NN.recorder.setPrefs(eN, ON))
      };
      return eN(), (0, uN.l)("appManagerUpdated|clientEscMenuOptions", eN)
    }
    const WK = "replayModule",
      zK = "recorderModule",
      qK = 64 << 20;

    function AK(NN, nN, eN) {
      return function() {
        return NN.isStopped ? eN : nN(...arguments)
      }
    }
    const NH = {
      open: () => Promise.reject(new Error(WO.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function nH() {
      return eN.e(86).then((() => eN(68542)))
    }

    function eH(NN) {
      (0, WO.h)({
        text: NN,
        type: "Error"
      })
    }
    class tH {
      constructor(NN) {
        this.deps = NN, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: nN,
          api: tN,
          core: ON
        } = NN, VN = () => NN.memory().buffer, uN = () => nN.isStopped ? null : nN.rings.cmd, KN = AK(nN, ((NN, nN) => ON.xKN(NN, nN)), 0), HN = () => ON.nHN();
        let FN = null;
        this.replay = new sK({
          core: {
            qKN: AK(nN, (NN => ON.qKN(NN)), -1),
            xKN: KN,
            nHN: HN,
            zKN: AK(nN, (NN => {
              ON.zKN(NN)
            }), void 0)
          },
          coreBuffer: VN,
          load: async () => (FN = await eN.e(87).then((() => eN(68557))), FN.loadReplayModule()),
          unload: () => {
            var NN;
            null === (NN = FN) || void 0 === NN || NN.unloadReplayModule()
          },
          markTrapped: NN => FN ? FN.markReplayTrapped(NN) : new Error(String(NN)),
          staleOr: (nN, eN, tN) => NN.staleOr(WK, nN, eN, tN),
          crash: nN => {
            NN.reportFault(WK, nN)
          }
        });
        let fN = null;
        this.recorder = new Mu({
          core: {
            aKN: AK(nN, (NN => ON.aKN(NN)), 0),
            PKN: AK(nN, (NN => ON.PKN(NN)), 0),
            xKN: KN,
            nHN: HN
          },
          coreCommand: (NN, nN) => {
            var eN, tN;
            return null !== (eN = null === (tN = uN()) || void 0 === tN ? void 0 : tN.writeCmd(NN, 0, nN)) && void 0 !== eN && eN
          },
          coreBuffer: VN,
          load: async () => (fN = await nH(), fN.loadRecorderModule()),
          prefetch: () => {
            nH().then((NN => NN.prefetchRecorderModule())).catch((NN => {
              console.warn(`${xK} the recorder module didn't prefetch, so a save loads it:`, NN)
            }))
          },
          unload: () => {
            var NN;
            null === (NN = fN) || void 0 === NN || NN.unloadRecorderModule()
          },
          markTrapped: NN => fN ? fN.markRecorderTrapped(NN) : new Error(String(NN)),
          memoryBytes: () => {
            var NN, nN;
            return null !== (NN = null === (nN = fN) || void 0 === nN ? void 0 : nN.recorderMemoryBytes()) && void 0 !== NN ? NN : 0
          },
          staleOr: (nN, eN) => NN.staleOr(zK, nN, eN),
          crash: nN => {
            NN.reportFault(zK, nN)
          },
          allowed: () => !0 === NN.options.get("canRecordReplays"),
          failed: NN => {
            this.runtime.recorder.stopped(), eH(NN)
          },
          events: (NN, nN) => {
            this.runtime.recorderEvents(NN, nN)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: eH,
          unixNow: () => Date.now()
        });
        const rN = new OV({
          core: {
            jHN: AK(nN, (NN => ON.jHN(NN)), 0),
            mKN: AK(nN, (() => {
              ON.mKN()
            }), void 0),
            dh: AK(nN, (() => ON.dh()), 0),
            AKN: AK(nN, (() => ON.AKN()), 0)
          },
          buffer: VN,
          apiView: () => tN.apiView,
          cmd: uN,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new HK({
          api: tN,
          cmd: uN,
          loadHook: KK,
          onError: NN => {
            console.warn(`${xK} the recorded game's replay hooks:`, NN)
          }
        });
        const dN = new LV({
          client: rN,
          buffer: VN,
          setHoldDraws: NN => {
            nN.setHoldDraws(NN)
          },
          notify: WO.h,
          onRecorderState: () => {
            var NN;
            null === (NN = (0, qO.f)()) || void 0 === NN || NN.recorderChanged()
          },
          onViewerChange: () => {
            var NN;
            null === (NN = (0, qO.f)()) || void 0 === NN || NN.viewerChanged()
          },
          onReplayOption: nN => {
            ! function(NN, nN) {
              var eN, tN;
              const ON = jt.vb[nN.key];
              if (void 0 === ON) return;
              let VN = null !== (eN = nN.value) && void 0 !== eN ? eN : JSON.parse(JSON.stringify(null !== (tN = IK.c[ON]) && void 0 !== tN ? tN : null));
              if (null !== nN.value && nN.key < jt.Wb.Environment && "string" === typeof VN) try {
                VN = JSON.parse(VN)
              } catch (uN) {
                return void console.warn(`${kK} a replay's ${ON} isn't JSON`, uN)
              }
              NN.applyNewClientOptions({
                [ON]: VN
              })
            }(NN.options, nN)
          },
          onReplayUiEvent: lK,
          onReplayOpened: nN => {
            this.entityHooks.opened((0, GN.sc)(nN)), NN.replayShaderPack(nN)
          },
          meshPending: () => {
            var NN, eN;
            return null !== (NN = null === (eN = nN.lastHeader) || void 0 === eN ? void 0 : eN.renderPending) && void 0 !== NN ? NN : 0
          },
          viewerOpen: zO.c,
          download: NN => {
            (0, EO.j)(NN)
          },
          canDownload: EO.h
        });
        this.runtime = dN, tN.replay = dN.sink, (0, qO.l)(dN);
        const LN = new RV({
          live: () => {
            var NN;
            return !nN.isStopped && !0 === (null === (NN = dN.currentViewer) || void 0 === NN ? void 0 : NN.inPlayback)
          },
          cmd: uN,
          dragScale: sV
        });
        this.freecam = LN, (0, qO.k)(LN), this.recordedOptions = function(NN, nN) {
          const eN = jt.vb,
            tN = eN.map(((eN, tN) => nN.subscribe(eN, (nN => {
              NN.setOption(tN, nN)
            }))));
          return {
            sendAll() {
              NN.setAllOptions(eN.map((NN => nN.get(NN))))
            },
            stop() {
              for (const NN of tN) NN()
            }
          }
        }(dN.recorder, NN.options), this.stops = [(0, Zt.j)((NN => {
          LN.flush();
          try {
            this.replay.beforeFrame(NN)
          } catch (nN) {
            this.deps.reportFault("replayFrame", nN)
          }
        })), (0, Zt.w)(((NN, nN) => {
          try {
            this.recorder.afterFrame(), nN && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (eN) {
            this.deps.reportFault("recorderFrame", eN)
          }
          try {
            dN.afterFrame(NN)
          } catch (eN) {
            this.deps.reportFault("replayRuntime", eN)
          }
        })), mK(dN), () => {
          this.recordedOptions.stop()
        }, EK(dN.recorder), (0, TV.i)((NN => {
          let {
            action: nN,
            down: eN
          } = NN;
          var tN;
          eN && (null === (tN = (0, qO.f)()) || void 0 === tN || tN.keyDown(nN))
        }))];
        const BN = () => {
          const NN = dN.currentViewer;
          return !0 === (null === NN || void 0 === NN ? void 0 : NN.isOpen) ? NN : null
        };
        (0, mO.f)({
          open: (NN, nN) => this.open(NN, nN),
          replayKey: () => {
            var NN, nN;
            return null !== (NN = null === (nN = BN()) || void 0 === nN ? void 0 : nN.id) && void 0 !== NN ? NN : null
          },
          maxBytes: qK,
          saveRefusal: () => {
            var NN, nN;
            return null !== (NN = null === (nN = BN()) || void 0 === nN ? void 0 : nN.saveRefusal) && void 0 !== NN ? NN : null
          },
          encode: () => {
            var NN, nN;
            return null !== (NN = null === (nN = BN()) || void 0 === nN ? void 0 : nN.save()) && void 0 !== NN ? NN : Promise.resolve(null)
          },
          fileHandle: () => {
            var NN, nN;
            return null !== (NN = null === (nN = dN.currentViewer) || void 0 === nN ? void 0 : nN.fileHandle) && void 0 !== NN ? NN : null
          },
          markSaved: (NN, nN) => {
            var eN;
            null === (eN = dN.currentViewer) || void 0 === eN || eN.markSaved(NN, nN)
          }
        })
      }
      netEvent(NN) {
        if ("connection" === NN.type)
          if (NN.phase === dN.B.Activated) {
            this.activeConn = NN.conn;
            const nN = this.deps.sessionInfo(NN.conn);
            null !== nN && (this.runtime.activated({
              lobbyType: (0, sN.s)(nN.lobbyName),
              gameNameWithVariation: nN.gameNameWithVariation,
              lobbyName: nN.lobbyName
            }), this.recordedOptions.sendAll())
          } else NN.phase !== dN.B.Left && NN.phase !== dN.B.Closed || NN.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const NN of this.stops) NN();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, qO.h)() === this.runtime && (0, qO.l)(null), (0, qO.g)() === this.freecam && (0, qO.k)(null), (0, mO.f)(NH), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(NN, nN) {
        const {
          running: eN
        } = this.deps;
        if (eN.isStopped) throw new Error(WO.e.coreStopped.text);
        if (NN.byteLength > qK) throw new Error(WO.e.cantOpen.text);
        let tN;
        try {
          tN = await async function(NN) {
            const nN = await NN.loadViewer();
            return nN.inPlayback || (0, Zt.K)().leaveGame(null), nN
          }(this.runtime)
        } catch (ON) {
          throw console.warn(`${xK} the replay viewer didn't load`, ON), new Error(WO.e.viewerLoadFailed.text)
        }
        if (eN.isStopped) throw new Error(WO.e.coreStopped.text);
        await tN.open(NN, nN)
      }
    }
    var OH = eN(39772),
      VH = eN(39880),
      uH = eN(45532),
      KH = eN(45567),
      HH = eN(3145);
    const FH = [1e3, 3e3, 9e3];
    class fH {
      constructor(NN) {
        this.host = NN, this.sets = new Map, this.table = [], this.generation = 0, this.SB = !1
      }
      onEvent(NN) {
        const nN = function(NN) {
          if (NN.byteLength !== dN.Bd) return null;
          const nN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength);
          return {
            want: nN.getUint16(0, !0),
            release: nN.getUint16(2, !0)
          }
        }(NN);
        nN && !this.SB && (nN.release !== dN.Ed && this.release(nN.release), nN.want !== dN.Ed && this.want(nN.want))
      }
      reset(NN) {
        if (!this.SB) {
          for (const [NN, nN] of this.sets) "ready" === nN.state && this.releaseAll(nN.distinct), this.sets.delete(NN);
          this.table = NN, this.generation++
        }
      }
      dispose() {
        if (this.SB) return;
        this.SB = !0, this.generation++, this.table = [];
        const NN = [...this.sets.values()];
        this.sets.clear();
        let nN = null;
        for (const tN of NN)
          for (const NN of "ready" === tN.state ? tN.distinct : []) try {
            this.host.eKN(NN)
          } catch (eN) {
            nN ??= {
              error: eN
            }
          }
        if (nN) throw nN.error
      }
      isReady(NN) {
        var nN;
        return "ready" === (null === (nN = this.sets.get(NN)) || void 0 === nN ? void 0 : nN.state)
      }
      want(NN) {
        const nN = this.sets.get(NN);
        if ("loading" === (null === nN || void 0 === nN ? void 0 : nN.state)) return nN.wanted = !0, void this.capAnswer(NN, nN);
        if ("ready" === (null === nN || void 0 === nN ? void 0 : nN.state)) return void this.host.sendReady(dH(NN, nN.images, nN.size));
        const eN = this.table[NN];
        if (!eN || 1 !== eN.urls.length && eN.urls.length !== jt.pc.CubeFaces) return this.host.sendReady(LH(NN)), void this.host.onLoadFailed(NN, "", new Error(`no image set ${NN}`));
        const tN = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(NN, tN), this.load(NN, eN, tN, this.generation, 0), this.capAnswer(NN, tN)
      }
      capAnswer(NN, nN) {
        this.host.wait(4e3, (() => {
          this.sets.get(NN) === nN && nN.wanted && this.host.sendReady(LH(NN))
        }))
      }
      load(NN, nN, eN, tN, ON) {
        const VN = [...new Set(nN.urls)];
        Promise.allSettled(VN.map((NN => this.host.loadImage(NN, nN.orientation)))).then((uN => {
          const KN = uN.flatMap((NN => "fulfilled" === NN.status ? [NN.value] : [])),
            HN = tN === this.generation && this.sets.get(NN) === eN,
            FN = uN.findIndex((NN => "rejected" === NN.status));
          if (!HN || !eN.wanted) return this.SB ? void this.releaseAfterDispose(KN.map(rH)) : (this.releaseAll(KN.map(rH)), void(HN && this.sets.delete(NN)));
          FN < 0 ? this.loaded(NN, nN, VN, KN) : (this.releaseAll(KN.map(rH)), this.host.sendReady(LH(NN)), ON < FH.length ? this.host.wait(FH[ON], (() => {
            tN === this.generation && this.sets.get(NN) === eN && (eN.wanted ? this.load(NN, nN, eN, tN, ON + 1) : this.sets.delete(NN))
          })) : (this.sets.delete(NN), this.host.onLoadFailed(NN, VN[FN], uN[FN].reason)))
        }))
      }
      loaded(NN, nN, eN, tN) {
        const [ON] = tN, VN = [ON.width, ON.height], uN = tN.every((NN => NN.width === VN[0] && NN.height === VN[1])), KN = nN.urls.length === jt.pc.CubeFaces;
        if (!uN || VN[0] <= 0 || VN[1] <= 0 || VN[0] > 65535 || VN[1] > 65535 || KN && VN[0] !== VN[1]) {
          this.releaseAll(tN.map(rH)), this.sets.delete(NN), this.host.sendReady(LH(NN));
          const eN = tN.map((NN => `${NN.width}x${NN.height}`));
          return void this.host.onLoadFailed(NN, nN.urls[0], new Error(`set ${NN}'s images can't make its texture: ${eN.join(", ")}`))
        }
        const HN = nN.urls.map((NN => tN[eN.indexOf(NN)].id)),
          FN = tN.map(rH);
        this.sets.set(NN, {
          state: "ready",
          images: HN,
          distinct: FN,
          size: VN
        }), this.host.sendReady(dH(NN, HN, VN))
      }
      release(NN) {
        const nN = this.sets.get(NN);
        "loading" === (null === nN || void 0 === nN ? void 0 : nN.state) ? nN.wanted = !1: "ready" === (null === nN || void 0 === nN ? void 0 : nN.state) && (this.releaseAll(nN.distinct), this.sets.delete(NN))
      }
      releaseAll(NN) {
        for (const nN of NN) this.host.eKN(nN)
      }
      releaseAfterDispose(NN) {
        for (const nN of NN) try {
          this.host.eKN(nN)
        } catch {}
      }
    }

    function rH(NN) {
      return NN.id
    }

    function dH(NN, nN, eN) {
      const tN = new Uint8Array(jt.pc.SkyImagesReadyBytes),
        ON = new DataView(tN.buffer);
      return ON.setUint16(0, NN, !0), ON.setUint16(2, nN.length, !0), ON.setUint16(4, eN[0], !0), ON.setUint16(6, eN[1], !0), nN.slice(0, jt.pc.CubeFaces).forEach(((NN, nN) => {
        ON.setUint32(8 + 4 * nN, NN, !0)
      })), tN
    }

    function LH(NN) {
      const nN = new Uint8Array(jt.pc.SkyImagesReadyBytes),
        eN = new DataView(nN.buffer);
      return eN.setUint16(0, NN, !0), eN.setUint16(2, jt.pc.Failed, !0), nN
    }
    let BH = Promise.resolve();
    async function jH(NN, nN) {
      let eN;
      try {
        eN = await (0, HH.L)(NN)
      } catch (VN) {
        throw new uH.c("fetch", NN, {
          cause: VN
        })
      }
      const tN = BH.then((() => async function(NN, nN) {
        const eN = new Blob([NN.slice()]);
        let tN = await createImageBitmap(eN, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: nN
        });
        const ON = 1024 / Math.max(tN.width, tN.height);
        if (ON < 1) {
          const NN = tN;
          try {
            tN = await createImageBitmap(NN, {
              resizeWidth: Math.max(1, Math.round(NN.width * ON)),
              resizeHeight: Math.max(1, Math.round(NN.height * ON)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            NN.close()
          }
        }
        return tN
      }(eN, nN)));
      let ON;
      BH = tN.catch((() => {}));
      try {
        ON = await tN
      } catch (VN) {
        throw new uH.c("decode", NN, {
          cause: VN
        })
      }
      return {
        id: (0, uH.n)(ON),
        width: ON.width,
        height: ON.height
      }
    }
    var TH = eN(2788),
      hH = eN(37122),
      RH = eN(43589);
    const XH = TH.g.length,
      YH = new Set([...TH.g, "earth"]);

    function gH(NN) {
      const nN = [],
        eN = [],
        tN = (NN, tN) => {
          if ("custom" === tN.type) {
            eN.push({
              id: NN,
              kind: jt.pc.KindCustom,
              set: nN.length,
              earth: null
            });
            const ON = [tN.px, tN.py, tN.pz, tN.nx, tN.ny, tN.nz];
            nN.push({
              urls: (0, RH.g)(ON),
              orientation: "none"
            })
          } else eN.push({
            id: NN,
            kind: jt.pc.KindEarth,
            set: 0,
            earth: tN
          })
        };
      TH.g.forEach(((nN, eN) => {
        var ON;
        tN(eN, null !== (ON = JH(NN[nN])) && void 0 !== ON ? ON : hH.q[nN])
      }));
      const ON = JH(NN.earth);
      "earth" === (null === ON || void 0 === ON ? void 0 : ON.type) && tN(XH, ON);
      const VN = new TextEncoder,
        uN = [],
        KN = [];
      for (const [LN, BN] of Object.entries(NN)) {
        const NN = YH.has(LN) ? null : JH(BN);
        if (null === NN) continue;
        const nN = VN.encode(LN);
        nN.length > 255 ? KN.push(`Ignoring texture pack skybox ${LN}, whose name is over 255 bytes`) : uN.length === jt.pc.MaxAdded ? KN.push(`Ignoring texture pack skybox ${LN}, past the ${jt.pc.MaxAdded} skies a pack can add`) : (uN.push(nN), tN(jt.pc.AddedId, NN))
      }
      const HN = nN.length;
      nN.push({
        urls: hH.h.map((NN => hH.l + NN)),
        orientation: "none"
      }), nN.push({
        urls: [hH.n],
        orientation: "flipY"
      }), nN.push({
        urls: [hH.e],
        orientation: "flipY"
      });
      const FN = jt.pc.SkyTableHeaderBytes + eN.length * jt.pc.SkyTableEntryBytes,
        fN = new Uint8Array(FN + uN.reduce(((NN, nN) => NN + 1 + nN.length), 0)),
        rN = new DataView(fN.buffer);
      rN.setUint16(0, HN, !0), rN.setUint16(2, HN + 1, !0), rN.setUint16(4, HN + 2, !0), rN.setUint16(6, eN.length, !0), eN.forEach(((NN, nN) => {
        const eN = jt.pc.SkyTableHeaderBytes + nN * jt.pc.SkyTableEntryBytes;
        rN.setUint16(eN, NN.id, !0), rN.setUint8(eN + 2, NN.kind);
        const tN = eN + 4;
        NN.earth ? function(NN, nN, eN) {
          const tN = NN;
          let ON = 0,
            VN = 0;
          for (const [uN, KN] of iH) {
            const NN = tN[uN];
            "number" === typeof NN && Number.isFinite(NN) && (nN.setFloat32(eN + 4 * KN, NN, !0), ON |= 1 << KN)
          }
          for (const [uN, KN, HN] of wH) {
            const NN = tN[uN];
            Array.isArray(NN) && 3 === NN.length && NN.every((NN => "number" === typeof NN && Number.isFinite(NN))) && (NN.forEach(((NN, tN) => {
              nN.setFloat32(eN + HN + 4 * tN, NN, !0)
            })), ON |= KN)
          }
          ZH.forEach(((NN, VN) => {
            let [uN, KN] = NN;
            const HN = tN[uN];
            "number" === typeof HN && Number.isFinite(HN) && (nN.setFloat32(eN + jt.t.CameraOffsetAt + 4 * VN, HN, !0), ON |= KN)
          }));
          for (const [uN, KN] of bH) {
            const NN = tN[uN];
            null !== NN && void 0 !== NN && (ON |= KN, NN && (VN |= KN >>> 14))
          }
          nN.setUint32(eN + jt.t.PresentAt, ON, !0), nN.setUint8(eN + jt.t.FlagsAt, VN)
        }(NN.earth, rN, tN) : rN.setUint16(tN, NN.set, !0)
      }));
      let dN = FN;
      for (const LN of uN) fN[dN] = LN.length, fN.set(LN, dN + 1), dN += 1 + LN.length;
      return {
        payload: fN,
        sets: nN,
        leftOut: KN
      }
    }

    function JH(NN) {
      if ("object" !== typeof NN || null === NN) return null;
      const nN = NN;
      if ("earth" === nN.type) return NN;
      return "custom" === nN.type && ["px", "py", "pz", "nx", "ny", "nz"].every((NN => {
        const eN = nN[NN];
        return "string" === typeof eN && eN.length > 0
      })) ? NN : null
    }
    const iH = [
        ["inclination", jt.t.Inclination],
        ["turbidity", jt.t.Turbidity],
        ["luminance", jt.t.Luminance],
        ["rayleigh", jt.t.Rayleigh],
        ["mieCoefficient", jt.t.MieCoefficient],
        ["mieDirectionalG", jt.t.MieDirectionalG],
        ["fL", jt.t.Distance],
        ["azimuth", jt.t.Azimuth]
      ],
      wH = [
        ["sunPosition", jt.t.SunPosition, jt.t.SunPositionAt],
        ["up", jt.t.Up, jt.t.UpAt],
        ["vertexTint", jt.t.VertexTint, jt.t.VertexTintAt]
      ],
      ZH = [
        ["xCameraOffset", jt.t.CameraOffsetX],
        ["yCameraOffset", jt.t.CameraOffsetY],
        ["zCameraOffset", jt.t.CameraOffsetZ]
      ],
      bH = [
        ["useSunPosition", jt.t.UseSunPosition],
        ["dithering", jt.t.Dithering],
        ["infiniteDistance", jt.t.InfiniteDistance]
      ];

    function GH(NN, nN, eN) {
      const tN = new cH({
        writeCmd: NN,
        warn: nN,
        followPack: sH(eN, nN)
      });
      return tN.start(), tN
    }

    function sH(NN, nN) {
      return eN => {
        let tN = () => {};
        const ON = NN((NN => {
          tN(), tN = () => {}, null !== NN ? tN = NN.subscribe((NN => {
            eN(function(NN, nN, eN) {
              if ("object" !== typeof NN || null === NN) return null;
              const tN = NN.skyBoxes;
              if ("object" !== typeof tN || null === tN) return null;
              if ("player" === nN) return tN;
              return Object.fromEntries(Object.entries(tN).filter((NN => {
                let [nN, tN] = NN;
                return !! function(NN) {
                  if ("object" !== typeof NN || null === NN) return !1;
                  return "earth" === NN.type || Object.entries(NN).every((NN => {
                    let [nN, eN] = NN;
                    return "type" === nN || ("" === (tN = eN) || null !== function(NN) {
                      var nN, eN, tN;
                      return "string" !== typeof NN ? null : null !== (nN = null === (eN = oH.exec(NN)) || void 0 === eN || null === (tN = eN.groups) || void 0 === tN ? void 0 : tN.base64) && void 0 !== nN ? nN : null
                    }(tN));
                    var tN
                  }))
                }(tN) || (eN(`Ignoring texture pack skybox ${nN}, whose faces are not all data URLs`, null), !1)
              })))
            }(NN.pack, null === NN.gameSource ? "player" : "customGame", nN))
          })) : eN(null)
        }));
        return () => {
          ON(), tN()
        }
      }
    }
    class cH {
      constructor(NN) {
        var nN, eN, tN;
        this.host = NN, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.SB = !1, this.wait = null !== (nN = NN.wait) && void 0 !== nN ? nN : (NN, nN) => {
          setTimeout(nN, NN)
        }, this.loader = new fH({
          loadImage: null !== (eN = NN.loadImage) && void 0 !== eN ? eN : jH,
          eKN: null !== (tN = NN.eKN) && void 0 !== tN ? tN : uH.t,
          sendReady: NN => {
            this.queue.push({
              kind: jt.pc.SkyImagesReady,
              payload: NN
            })
          },
          onLoadFailed: (nN, eN, tN) => {
            NN.warn(`sky image set ${nN} (${eN}) didn't load: the last sky stays`, tN)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(KH.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((NN => {
          this.write(null !== NN && void 0 !== NN ? NN : {})
        }))
      }
      onEvent(NN) {
        this.loader.onEvent(NN)
      }
      drain() {
        if (0 === this.queue.length) return;
        let NN = 0;
        for (; NN < this.queue.length && this.host.writeCmd(this.queue[NN].kind, 0, this.queue[NN].payload);) NN++;
        NN > 0 && this.queue.splice(0, NN)
      }
      dispose() {
        this.SB = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(NN) {
        if (this.SB) return;
        const nN = gH(NN);
        if (!(this.written && (eN = this.written, tN = nN, eN.payload.length === tN.payload.length && eN.payload.every(((NN, nN) => NN === tN.payload[nN])) && eN.sets.length === tN.sets.length && eN.sets.every(((NN, nN) => {
            const eN = tN.sets[nN];
            return NN.orientation === eN.orientation && NN.urls.length === eN.urls.length && NN.urls.every(((NN, nN) => NN === eN.urls[nN]))
          }))))) {
          var eN, tN;
          for (const NN of nN.leftOut) this.host.warn(NN, null);
          this.written = nN, this.loader.reset(nN.sets), this.queue = this.queue.filter((NN => NN.kind !== jt.pc.SkyImagesReady)), this.queue.push({
            kind: jt.pc.SkyTable,
            payload: nN.payload
          })
        }
      }
    }
    const oH = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var yH = eN(3704),
      CH = eN(3702),
      MH = eN(949),
      DH = eN(878),
      pH = eN(5314),
      vH = eN(5326),
      IH = eN(914),
      SH = eN(921),
      kH = eN(5419),
      UH = eN(5438),
      QH = eN(5448),
      lH = eN(5538),
      xH = eN(787),
      aH = eN(5533),
      PH = eN(5531),
      EH = eN(1010),
      mH = eN(5279),
      WH = eN(40174),
      zH = eN(1655);
    class qH {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, jV.l)(Ut.L, (NN => {
          this.onReply((0, BV.e)(Ut.L, NN), performance.now())
        }))
      }
      onFrame(NN, nN) {
        null === this.id ? this.id = NN : NN !== this.id && (this.id = NN, this.sentMs = document.hidden ? null : nN)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(NN, nN) {
        NN === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(nN - this.sentMs), (0, zH.h)(this.roundTripMs, nN), this.sentMs = null)
      }
      take() {
        const NN = this.roundTripMs;
        return this.roundTripMs = null, NN
      }
      stop() {
        this.stopReplies()
      }
    }
    class AH {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(NN, nN, eN, tN) {
        const ON = NN - this.sampled >>> 0,
          VN = nN - this.timed >>> 0,
          uN = eN - this.frameUs >>> 0,
          KN = this.primed;
        return this.sampled = NN, this.timed = nN, this.frameUs = eN, this.primed = !0, !(!KN || ON > 64 || VN > 64) && (tN && uN <= 1e6 * VN && (this.windowTimed += VN, this.windowUs += uN), tN && ON > 0)
      }
      reset() {}
      snapshotAndReset() {
        const NN = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: NN,
          submitToDoneMs: null
        }
      }
    }
    const NF = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class nF {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(NN, nN) {
        const eN = Math.min(4096, this.count + nN);
        this.samples.fill(NN, this.count, eN), this.count = eN
      }
      clear() {
        this.count = 0
      }
      take() {
        const NN = this.count;
        if (this.count = 0, NN < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const nN = this.samples.subarray(0, NN).sort(),
          eN = eN => nN[Math.min(NN - 1, Math.floor(eN * NN))];
        return {
          lagP50Ms: eN(.5),
          lagP90Ms: eN(.9)
        }
      }
    }
    class eF {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(NN) {
        "held" === NN ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const NN = this.held + this.drawn,
          nN = NN >= 60 ? this.held / NN : null;
        return this.clear(), nN
      }
    }
    class tF {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new nF, this.frames = new eF
      }
      onFrame(NN, nN, eN) {
        const tN = NN.headerWord(jt.F.Pacing),
          ON = NN.headerWord(jt.F.PacingLagUs),
          VN = (tN >>> jt.cb.LagsShift) - (this.word >>> jt.cb.LagsShift) & jt.cb.CountMask,
          uN = VN > 0 ? (ON - this.lagUs >>> 0) / VN / 1e3 : 0,
          KN = this.primed && VN <= 64 && uN <= 6e4;
        this.word = tN, this.lagUs = ON, this.primed = !0, nN && this.atDefault() && (KN && VN > 0 && this.lags.add(uN, VN), "paced" === eN ? this.frames.add("held") : "drawn" === eN && this.frames.add("drawn"))
      }
      onPeekHeld(NN) {
        NN && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & jt.cb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(NN) {
        return NN ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), NF)
      }
    }
    var OF = eN(5407),
      VF = eN(37330),
      uF = eN(5421),
      KF = eN(45465),
      HF = eN(37328),
      FF = eN(5332),
      fF = eN(5425);
    const rF = {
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

    function dF(NN) {
      return new LF(NN)
    }
    class LF {
      constructor(NN) {
        this.shell = NN, this.tracker = new vH.c, this.gpu = new AH, this.pacing = new tF, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new qH, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new OF.e(this.tracker, ((NN, nN, eN, tN) => {
          this.shell.mainStalled(NN, nN, eN, tN)
        }), (NN => this.shell.Vk(NN))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, VF.e)(NN.backend, NN.canvas, NN.adapterVendor), this.tracker.start((() => !NN.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, FF.e)("wasm", (() => {
          const {
            n: nN,
            sampleCount: eN
          } = (0, KF.h)();
          return `${NN.backend}, quality steps aim at up to ${fF.b.target.maxFps} fps, pixel n ${nN}, msaa ${eN}`
        }), (nN => {
          nN.setLoadCounts(NN.readLoadCounts), this.frameDebug = nN
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(NN) {
        var nN;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(NN), null === (nN = this.frameDebug) || void 0 === nN || nN.animationFrame()
      }
      sendsWent(NN, nN, eN) {
        this.ping.onFrame(NN.headerWord(jt.F.PingSent), nN), this.sendsStartMs = nN, this.sendsEndMs = eN
      }
      frameRan(NN, nN, eN, tN) {
        var ON;
        this.ping.onFrame(NN.headerWord(jt.F.PingSent), eN);
        const VN = this.tracker;
        this.pacing.onFrame(NN, VN.isSampling(), tN);
        const uN = NN.headerWord(jt.F.TickUs) / 1e3 + (0, Zt.O)();
        var KN;
        (VN.pY(uN), null === (ON = this.frameDebug) || void 0 === ON || ON.wasmFrame(NN, nN, eN, tN, VN.isSampling(), uN), null !== this.game) && (null === (KN = this.frameDebug) || void 0 === KN || KN.inGame());
        const HN = this.sendsStartMs >= nN ? this.sendsEndMs - this.sendsStartMs : 0,
          FN = Math.max(0, eN - nN - uN - HN);
        if ("drawn" !== tN) return void("paced" === tN ? (this.pacedCpuMs += FN, this.mainStall.paced()) : "skipped" === tN && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(nN), VN.onFrameStart(nN);
        this.gpu.onFrame(NN.headerWord(jt.F.GpuSampled), NN.headerWord(jt.F.GpuTimed), NN.headerWord(jt.F.GpuFrameUs), VN.isSampling()) && VN.onGpuSampleStarted(), VN.onFrameCpu(FN + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(nN)
      }
      framePaced() {
        var NN;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (NN = this.frameDebug) || void 0 === NN || NN.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const NN of this.timers) clearInterval(NN);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const NN = this.shell.joinedGame();
        if (NN !== this.game) {
          const eN = null === this.game;
          var nN;
          if (this.game = NN, null !== NN) null === (nN = this.frameDebug) || void 0 === nN || nN.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, eN ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== NN
      }
      countFpsFrame(NN) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = NN
        }
        this.fpsFrames++;
        const nN = NN - this.fpsSpanStartMs;
        if (!(nN < QH.e)) {
          if (!document.hidden) {
            const eN = 1e3 * this.fpsFrames / nN;
            this.firstSpanFps ??= eN, this.initialFps = this.firstSpanFps, this.fpsOverTime = eN, (0, zH.g)(eN, NN)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = NN
        }
      }
      flush() {
        const NN = this.followGame(),
          {
            cpuFrameMs: nN,
            refreshHz: eN,
            cpuBottleneck: ON,
            frameIntervalCv: VN,
            ...uN
          } = this.tracker.snapshotAndReset(),
          KN = this.shell.inGame(),
          HN = KN && this.inGameAtLastFlush,
          FN = HN ? uN : (0, pH.f)(uN),
          fN = this.pacing.snapshotAndReset(HN);
        if (this.inGameAtLastFlush = KN, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !NN || !this.shell.canSend()) return;
        const rN = performance.now(),
          LN = (0, UH.x)((0, UH.u)(rN), this.unsentPage),
          jN = function(NN, nN, eN, ON, VN, uN, KN, HN) {
            var FN, fN, rN, dN, LN;
            const BN = {},
              {
                canvas: jN
              } = NN,
              TN = (0, kH.j)({
                refreshHz: nN.refreshHz,
                msaa: NN.msaa(),
                autoMsaaOff: (0, HF.b)()
              });
            for (const hN of (0, CH.e)()) {
              const RN = hN.name;
              let XN;
              if ((0, MH.ab)(RN)) XN = (0, UH.b)(RN);
              else if ((0, UH.h)(RN)) XN = HN[RN];
              else if ((0, kH.l)(RN)) XN = TN[RN];
              else switch (RN) {
                case "fps":
                  XN = ON;
                  break;
                case "lu":
                  XN = VN;
                  break;
                case "mu":
                  XN = (0, uF.w)((0, KF.h)().n);
                  break;
                case "Wu":
                  XN = Math.max(jN.width, jN.height);
                  break;
                case "zu":
                  XN = Math.min(jN.width, jN.height);
                  break;
                case "qu":
                  XN = navigator.hardwareConcurrency || null;
                  break;
                case "Au":
                  XN = (0, JV.getWebGpuSupported)();
                  break;
                case "NK":
                  XN = null === NN.fallbackReason ? null : rF[NN.fallbackReason];
                  break;
                case "nK":
                  XN = nN.cpuFrameMs;
                  break;
                case "eK":
                  XN = nN.refreshHz;
                  break;
                case "tK":
                  XN = nN.cpuBottleneck;
                  break;
                case "VK":
                  XN = nN.frameIntervalCv;
                  break;
                case "uK":
                  XN = nN.frameMs;
                  break;
                case "KK":
                  XN = nN.tickMs;
                  break;
                case "LK":
                  XN = nN.mainBusyShare;
                  break;
                case "BK":
                  XN = nN.mainProbeDelayMs;
                  break;
                case "HK":
                  XN = nN.longAnimationFramesPerMin;
                  break;
                case "FK":
                  XN = nN.longAnimationFrameTimeShare;
                  break;
                case "fK":
                  XN = nN.longAnimationFrameScriptShare;
                  break;
                case "rK":
                  XN = nN.framesOver50msPerMin;
                  break;
                case "dK":
                  XN = nN.framesOver100msPerMin;
                  break;
                case "jK":
                  XN = nN.gpuPassMs;
                  break;
                case "TK":
                  XN = nN.gpuSubmitToDoneMs;
                  break;
                case "hK":
                  XN = eN.lagP50Ms;
                  break;
                case "RK":
                  XN = eN.lagP90Ms;
                  break;
                case "XK":
                  XN = eN.heldShare;
                  break;
                case "yK":
                  XN = (0, yH.h)(uN);
                  break;
                case "Eu":
                  XN = KN;
                  break;
                case "YK":
                case "gK":
                case "JK":
                case "iK":
                case "wK":
                case "ZK":
                case "bK":
                case "GK":
                case "sK":
                case "cK":
                case "oK":
                case "CK":
                case "MK":
                case "DK":
                case "pK":
                  XN = null;
                  break;
                case "zK":
                  XN = (0, JV.getPlatformType)();
                  break;
                case "qK":
                  XN = (0, JV.getGpuVendor)();
                  break;
                case "AK":
                  XN = WH.e[NN.backend];
                  break;
                case "NH":
                  XN = (0, xH.b)();
                  break;
                case "nH":
                  XN = (0, JV.getOperatingSystem)();
                  break;
                case "eH":
                  XN = (0, JV.getTrafficSource)();
                  break;
                case "tH":
                  XN = null !== (FN = tN.d.get("gameEntrySource")) && void 0 !== FN ? FN : DH.j;
                  break;
                case "OH":
                  XN = null !== (fN = nN.frameLimiter) && void 0 !== fN ? fN : DH.j;
                  break;
                case "VH":
                  XN = (0, IH.h)();
                  break;
                case "uH":
                  XN = null !== (rN = (0, SH.h)()) && void 0 !== rN ? rN : DH.j;
                  break;
                case "KH":
                  XN = (0, IH.c)(jN.width, jN.height);
                  break;
                case "HH":
                  XN = (0, CH.g)(-(new Date).getTimezoneOffset());
                  break;
                case "TH":
                  XN = null !== (dN = NN.fallbackReason) && void 0 !== dN ? dN : DH.j;
                  break;
                case "XH":
                  XN = "ready";
                  break;
                case "YH":
                  XN = (0, JV.getSoftwareRenderer)();
                  break;
                case "fH":
                  XN = (0, aH.b)();
                  break;
                case "rH":
                  XN = (0, PH.h)().replayState;
                  break;
                case "dH":
                  XN = (0, PH.h)().replaySelection;
                  break;
                case "BH":
                  XN = null !== NN.shaderPackReach() ? "true" : "false";
                  break;
                case "jH":
                  XN = mH.shaderPackPage.presetLabel(null !== NN.shaderPackReach());
                  break;
                case "gH":
                  XN = null !== (LN = NN.shaderPackReach()) && void 0 !== LN && LN.sceneDepth ? "true" : "false";
                  break;
                case "JH": {
                  const nN = NN.shaderPackReach();
                  XN = null !== nN && void 0 !== nN && nN.sunShadow ? "all" : null !== nN && void 0 !== nN && nN.airShadow ? "air" : "none";
                  break
                }
                case "iH":
                  XN = EH.E;
                  break;
                case "oH":
                  XN = (0, UH.k)();
                  break;
                case "yH":
                  XN = lH.e;
                  break;
                case "FH": {
                  const nN = NN.NT();
                  XN = null === nN ? DH.j : String(nN);
                  break
                }
                case "hH":
                case "RH":
                  XN = DH.j;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${RN}`)
              }
              if (void 0 === XN) throw new Error(`Metric ${RN} has no value`);
              BN[RN] = XN
            }
            return BN
          }(this.shell, {
            cpuFrameMs: nN,
            refreshHz: eN,
            cpuBottleneck: ON,
            frameIntervalCv: VN,
            ...FN
          }, fN, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), LN);
        if (TN = this.shell.writeCmd, hN = dN.zd, RN = function(NN) {
            const nN = (0, kN.e)((0, je.g)(NN)),
              eN = new Uint8Array(BN.he.BYTES + nN.length);
            return new DataView(eN.buffer).setUint16(0, je.c.AnalyticsUpdate, !0), eN.set(nN, BN.he.BYTES), eN
          }(jN), (0, Le.b)(), !TN(BN.m.Send, hN, RN)) return this.unsentPage = LN, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var TN, hN, RN;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, yH.g), (0, UH.r)(jN, "wasm", rN)
      }
    }
    var BF = eN(44172);

    function jF(NN, nN, eN) {
      const tN = new Map;
      return (0, BF.c)(((NN, eN, tN) => nN.zf(NN, eN, tN)), ((nN, eN, ON) => {
        const VN = `${nN},${eN},${ON}`;
        return tN.has(VN) || tN.set(VN, (0, te.e)(NN, nN, eN, ON)), tN.get(VN)
      }), eN)
    }
    var TF = eN(44180),
      hF = eN(45463);

    function RF(NN) {
      const nN = null !== NN && 0 !== (BN.v.playerFlags(NN.api.apiView, 0) & BN.Td.CursorAim);
      nN !== (0, hF.k)() && (0, hF.I)(nN, null !== NN)
    }

    function XF(NN) {
      return (0, kt.b)(Ut.D, NN)
    }
    var YF = eN(45607);
    const gF = new VN.g((NN => eN(55342)(`./${NN}/${NN}Client`)));
    let JF = null,
      iF = null;
    async function wF(NN) {
      JF ??= eN.e(36).then((() => eN(43503))).then((NN => {
        iF = NN.createDefaultClientPlugins
      }), (NN => {
        throw JF = null, NN
      })), await Promise.all([gF.load(NN), JF])
    }

    function ZF(NN) {
      NN.load(new Ne(XO, new JO))
    }
    let bF = !1;
    const GF = new WeakMap;

    function sF(NN) {
      try {
        NN()
      } catch (nN) {
        console.error("[bloxd-wasm-client] a session-end step failed", nN)
      }
    }

    function cF(NN, nN) {
      ! function() {
        var NN, nN;
        jO.Howler.volume();
        const eN = jO.Howler;
        null === (NN = eN._autoResume) || void 0 === NN || NN.call(eN), null === (nN = eN._autoSuspend) || void 0 === nN || nN.call(eN)
      }();
      const eN = new YN(nN.core, nN.memory, nN.audio);
      let VN;
      try {
        VN = new xO(eN, nN.options)
      } catch (dN) {
        return NN.crash(PO.K, dN), null
      }(0, HN.f)(aO(eN, VN));
      const fN = new tH({
        running: NN,
        api: eN,
        core: nN.core,
        memory: nN.memory,
        staleOr: nN.staleOr,
        reportFault: nN.reportReplayFault,
        options: nN.options,
        sessionInfo: nN.sessionInfo,
        replayShaderPack: nN.replayShaderPack
      });
      (0, Zt.A)();
      const rN = new HO({
        api: eN,
        tables: VN,
        sessionInfo: nN.sessionInfo,
        gameFactory: NN => gF.loadedFactory(NN),
        defaultPlugins: (NN, nN, eN, tN) => {
          if (null === iF) throw new Error("The default plugins started before they loaded");
          return iF(NN, nN, eN, tN)
        },
        serverOptions: nN.options,
        onNetEvent: NN => {
          fN.netEvent(NN), nN.onNetEvent(NN)
        },
        playSound: (NN, eN, tN, ON, VN, uN, KN) => nN.audio.playGame(NN, eN, tN, ON, VN, uN, KN),
        preloadSounds: NN => {
          nN.audio.preload(an(NN))
        },
        onSessionEnd: () => {
          sF(ON.r), sF(cO), sF((() => {
            tN.d.set({
              openInGameMenuName: null
            })
          })), sF((() => {
            nN.audio.endSession()
          }))
        },
        beforeWrite: nN.beforeWrite,
        beforeOp: nN.beforeOp,
        cameraScreen: sO,
        showCameraFacing: oO,
        reportCameraFault: nN.reportCameraFault,
        onEventOverflow: nN.onEventOverflow,
        screenBandY: KN.j,
        replayEntities: fN.entityHooks,
        hasPackModel: nN.hasPackModel,
        connectionSuspended: nN.connectionSuspended
      });
      return rN.attach(NN), GF.set(rN, fN), dO(rN.items, nN.audio), nN.audio.preload(an(LO.d)),
        function(NN) {
          NN.setClientFreeCameraGrant("isDev", !1);
          const nN = nN => {
            NN.setClientFreeCameraGrant("hasDeveloperRank", nN.playerHasRank("developer"))
          };
          (0, uN.l)("userContextUpdated", nN)
        }(rN), bF || (bF = !0, (0, uN.l)("appManagerUpdated|openInGameMenuName", (NN => {
          !NN && (0, FN.v)().includes(FN.d) && (0, FN.y)(FN.d)
        }))), rN
    }

    function oF(NN) {
      try {
        NN.closeGame()
      } finally {
        var nN;
        null === (nN = GF.get(NN)) || void 0 === nN || nN.stop(), GF.delete(NN)
      }
    }
  },
  45465: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => JN,
      h: () => dN,
      k: () => XN,
      l: () => gN,
      p: () => YN,
      t: () => iN
    });
    var tN = eN(874),
      ON = eN(21),
      VN = eN(27),
      uN = eN(5421),
      KN = eN(1542),
      HN = eN(37328),
      FN = eN(963),
      fN = eN(125),
      rN = eN(867);

    function dN() {
      var NN;
      const nN = (0, uN.F)(),
        eN = function(NN, nN) {
          return {
            sampleCount: NN.antiAliasing ? 4 : 1,
            n: (0, uN.v)(NN.pixelScale, nN),
            pixelated: (0, uN.t)(NN.pixelSmoothing)
          }
        }(ON.d.get("clientEscMenuOptions"), nN);
      return eN.sampleCount > 1 && (0, HN.b)() && (eN.sampleCount = 1), eN.n = null !== (NN = (0, HN.q)()) && void 0 !== NN ? NN : eN.n, tN.g.includes((0, fN.getSoftwareRenderer)()) && (eN.sampleCount = 1, eN.n = Math.max(eN.n, (0, uN.v)(rN.u.pixelScale, nN))), eN
    }
    let LN = null,
      BN = null;
    const jN = new Set;
    let TN = null;

    function hN() {
      for (const NN of jN) NN()
    }

    function RN() {
      if (null === LN) {
        const NN = document.createElement("div");
        NN.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", NN.setAttribute("aria-hidden", "true"), document.body.append(NN), BN = NN, LN = new uN.d(NN, hN)
      }
      return LN
    }

    function XN(NN) {
      const nN = (0, uN.o)(),
        [eN, tN] = RN().size(nN);
      return (0, uN.j)(eN, tN, nN, NN.n)
    }

    function YN(NN) {
      var nN, eN, tN, ON;
      const VN = (0, uN.o)(),
        [HN, FN] = RN().size(VN);
      if (HN <= 0 || FN <= 0) return null;
      const fN = (0, uN.j)(HN, FN, VN, dN().n);
      return (0, uN.h)(NN, fN), NN.style.left = `${null!==(nN=null===(eN=TN)||void 0===eN?void 0:eN.rect.left)&&void 0!==nN?nN:0}px`, NN.style.top = `${null!==(tN=null===(ON=TN)||void 0===ON?void 0:ON.rect.top)&&void 0!==tN?tN:0}px`, (0, KN.fb)(NN.style, TN), fN
    }

    function gN(NN) {
      TN = NN, RN(), (0, KN.Y)(BN.style, NN, ""), hN()
    }

    function JN(NN, nN) {
      NN.style.imageRendering = (0, uN.J)(nN.pixelated)
    }

    function iN(NN, nN) {
      const eN = (0, VN.l)("appManagerUpdated|clientEscMenuOptions", (() => {
          JN(NN, dN()), nN()
        })),
        tN = (0, HN.E)(nN),
        ON = (0, FN.m)(nN);
      return RN(), jN.add(nN), () => {
        eN(), tN(), ON(), jN.delete(nN)
      }
    }
  },
  45532: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      g: () => YN,
      h: () => HN,
      l: () => ZN,
      m: () => rN,
      n: () => wN,
      r: () => GN,
      t: () => sN
    });
    var tN = eN(3145);
    const ON = 8388608,
      VN = 1e3,
      uN = 3e4;
    class KN extends Error {
      constructor(NN, nN, eN) {
        super(`${"fetch"===NN?"fetching":"decoding"} ${nN} failed`, eN), this.stage = NN, this.source = nN, this.name = "ShellImageError"
      }
    }
    async function HN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.L,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return dN(await FN(NN, nN), "string" === typeof NN ? NN : null, eN)
    }
    async function FN(NN, nN) {
      if ("string" !== typeof NN) return NN;
      try {
        return await nN(NN)
      } catch (eN) {
        throw new KN("fetch", NN, {
          cause: eN
        })
      }
    }
    let fN = null;

    function rN(NN) {
      fN = NN
    }
    async function dN(NN, nN, eN) {
      const tN = fN,
        ON = null === tN ? 0 : performance.now();
      let VN, uN = 0;
      try {
        const nN = new Blob([NN.slice()], {
            type: "image/png"
          }),
          ON = createImageBitmap(nN, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: eN
          });
        uN = null === tN ? 0 : performance.now(), VN = await ON
      } catch (HN) {
        throw new KN("decode", null !== nN && void 0 !== nN ? nN : `${NN.byteLength} bytes`, {
          cause: HN
        })
      }
      if (null !== tN) try {
        tN({
          url: nN,
          bytes: NN.byteLength,
          width: VN.width,
          height: VN.height,
          startMs: ON,
          returnedMs: uN,
          resolvedMs: performance.now()
        })
      } catch (FN) {
        console.warn("an image decode listener threw", FN)
      }
      return VN
    }
    let LN = null;
    const BN = new Map;
    let jN = 1;
    const TN = new Map,
      hN = new Map,
      RN = new Map;
    let XN = null;

    function YN(NN) {
      var nN;
      if (LN = NN, null !== NN) {
        null === (nN = NN.quN) || void 0 === nN || nN.call(NN, iN);
        for (const [nN, eN] of BN) gN(NN, nN, eN);
        BN.clear()
      }
    }

    function gN(NN, nN, eN) {
      TN.has(nN) && void 0 !== NN.nKN ? NN.nKN(nN, eN) : NN.AuN(nN, eN)
    }

    function JN(NN, nN) {
      LN ? gN(LN, NN, nN) : BN.set(NN, nN)
    }

    function iN(NN) {
      const nN = TN.get(NN);
      void 0 === nN || nN.decoding || (nN.decoding = !0, dN(nN.bytes, nN.url, nN.orientation).then((eN => {
        nN.decoding = !1, TN.get(NN) === nN ? (nN.failures = 0, JN(NN, eN)) : eN.close()
      }), (eN => {
        nN.decoding = !1, nN.failures++, 1 === nN.failures && console.warn(`shellImages: decoding image ${NN} again failed; trying again until it decodes`, eN), setTimeout((() => {
          iN(NN)
        }), Math.min(VN * 2 ** (nN.failures - 1), uN))
      })))
    }

    function wN(NN) {
      const nN = jN++;
      return JN(nN, NN), nN
    }
    async function ZN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN.L,
        ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (VN && "string" === typeof nN && function() {
          if (null === XN) {
            if ("undefined" === typeof window) return !1;
            let NN = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === NN) try {
              NN = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            XN = "off" !== NN
          }
          return XN
        }()) {
        const tN = function(NN, nN, eN, tN) {
          const ON = `${eN} ${NN}`,
            VN = hN.get(ON);
          if (void 0 === VN) {
            const VN = {
              key: ON,
              holders: new Set([tN]),
              loaded: bN(NN, nN, eN, !0)
            };
            return hN.set(ON, VN), VN.loaded.then((NN => {
              RN.set(NN.id, VN)
            }), (() => {
              hN.get(ON) === VN && hN.delete(ON)
            })), VN.loaded
          }
          if (VN.holders.has(tN)) return null;
          return VN.holders.add(tN), VN.loaded.catch((() => bN(NN, nN, eN, !0)))
        }(nN, eN, ON, NN);
        if (null !== tN) return tN
      }
      return bN(nN, eN, ON, VN)
    }
    async function bN(NN, nN, eN, tN) {
      const VN = "string" === typeof NN ? NN : null,
        uN = await FN(NN, nN),
        KN = await dN(uN, VN, eN),
        {
          width: HN,
          height: fN
        } = KN,
        rN = jN++;
      return tN && HN * fN * 4 >= ON && TN.set(rN, {
        bytes: uN.slice(),
        url: VN,
        orientation: eN,
        decoding: !1,
        failures: 0
      }), JN(rN, KN), {
        id: rN,
        width: HN,
        height: fN
      }
    }

    function GN(NN, nN) {
      const eN = RN.get(nN);
      void 0 !== eN && (!eN.holders.delete(NN) || eN.holders.size > 0) || cN(nN)
    }

    function sN(NN) {
      const nN = RN.get(NN);
      void 0 !== nN && nN.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${NN} is shared: releaseHeldImage releases it once its last holder does`) : cN(NN)
    }

    function cN(NN) {
      var nN;
      const eN = RN.get(NN);
      void 0 !== eN && (RN.delete(NN), hN.get(eN.key) === eN && hN.delete(eN.key)), TN.delete(NN);
      const tN = BN.get(NN);
      if (tN) return tN.close(), void BN.delete(NN);
      null === (nN = LN) || void 0 === nN || nN.eKN(NN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);