export const id = 78;
export const ids = [78];
export const modules = {
  55242: (PP, JP, RP) => {
    var AP = {
      "./bedwars/bedwarsClient": [43332, 196, 191, 10],
      "./bridgeBattle/bridgeBattleClient": [43419, 11],
      "./buildAFactory2/buildAFactory2Client": [42414, 98, 95, 99, 96, 309, 12],
      "./carDash/carDashClient": [43426, 99, 13],
      "./classic/classicClient": [43433, 14],
      "./classic/smp2/smp2Client": [43437, 15],
      "./clutch/clutchClient": [43455, 16],
      "./containmentBreach/containmentBreachClient": [43459, 247, 17],
      "./cooking/cookingClient": [43592, 18],
      "./defusal/defusalClient": [43601, 19],
      "./frontline/frontlineClient": [43609, 98, 95, 99, 96, 20],
      "./goalRush/goalRushClient": [43632, 21],
      "./greenville/greenvilleClient": [43637, 186, 248, 22],
      "./hideseek/hideseekClient": [43677, 23],
      "./luckyBedwars/luckyBedwarsClient": [43682, 24],
      "./murderMystery/murderMysteryClient": [43685, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [43690, 26],
      "./oneBlock/oneBlockClient": [43694, 27],
      "./plots/plotsClient": [43708, 28],
      "./pvpCiv/pvpCivClient": [43798, 29],
      "./secretSanta/secretSantaClient": [43800, 314, 30],
      "./shooting/shootingClient": [43808, 31],
      "./skyIslands/skyIslandsClient": [43815, 32],
      "./skyblock/skyblockClient": [42463, 98, 301, 186, 281, 33],
      "./snowballForts/snowballFortsClient": [43822, 317, 34],
      "./tsunami/tsunamiClient": [43829, 35]
    };

    function fP(PP) {
      if (!RP.o(AP, PP)) return Promise.resolve().then((() => {
        var JP = new Error("Cannot find module '" + PP + "'");
        throw JP.code = "MODULE_NOT_FOUND", JP
      }));
      var JP = AP[PP],
        fP = JP[0];
      return Promise.all(JP.slice(1).map(RP.e)).then((() => RP(fP)))
    }
    fP.keys = () => Object.keys(AP), fP.id = 55242, PP.exports = fP
  },
  39974: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      f: () => GP,
      g: () => wP,
      h: () => lP,
      i: () => HP
    });
    var AP = RP(770),
      fP = RP(2179),
      sP = RP(6854);
    class SP {
      constructor(PP, JP) {
        this.width = PP, this.capacity = JP, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(PP * JP)
      }
      push(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = this.data,
          AP = this.next * this.width;
        for (let fP = 0; fP < this.width; fP++) RP[AP + fP] = PP[JP + fP];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const RP = [],
          AP = (this.next - this.size + this.capacity) % this.capacity;
        for (let fP = 0; fP < this.size; fP++) {
          const sP = (AP + fP) % this.capacity * this.width;
          this.data[sP + PP] >= JP && RP.push(Array.from(this.data.subarray(sP, sP + this.width)))
        }
        return RP
      }
      lines() {
        return this.rows().map((PP => PP.join(",")))
      }
    }
    const GP = 16,
      lP = {
        idle: 0,
        jg: 1,
        rC: 2,
        eC: 3,
        Wp: 4
      },
      wP = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      IP = {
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
      gP = 12e3,
      jP = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      vP = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      yP = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      zP = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      pP = ["nowMs", "change", "count"];

    function xP(PP) {
      return "js" === PP ? IP.jsClient : IP.wasmClient
    }
    class LP {
      constructor() {
        this.steps = new SP(GP, gP), this.events = new SP(vP.length, gP), this.frames = new SP(yP.length, gP), this.cameraSets = new SP(sP.g, 256), this.changes = new SP(pP.length, 256)
      }
    }
    const HP = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(vP.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(PP, JP) {
        this.startedClient = PP, this.startedAtMs = performance.now(), null !== this.rings ? this.change(xP(PP)) : JP && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(IP.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new LP, null !== this.startedClient && this.changeAt(this.startedAtMs, xP(this.startedClient), 1))
      }
      step(PP, JP) {
        var RP;
        PP[JP + 6] !== lP.Wp && (null === (RP = this.rings) || void 0 === RP || RP.steps.push(PP, JP))
      }
      cameraSet(PP, JP) {
        var RP;
        null === (RP = this.rings) || void 0 === RP || RP.cameraSets.push(PP, JP)
      }
      mouseMove(PP, JP) {
        const RP = this.rings;
        if (null === RP) return;
        const AP = this.sample;
        AP[0] = PP.timeStamp, AP[1] = performance.now(), AP[2] = PP.movementX, AP[3] = PP.movementY, AP[4] = JP ? 1 : 0, RP.events.push(AP)
      }
      frame(PP, JP, RP, AP) {
        const fP = this.rings;
        if (null === fP || AP === wP.none) return;
        const sP = this.sample;
        sP[0] = performance.now(), sP[1] = PP, sP[2] = JP, sP[3] = RP, sP[4] = AP, fP.frames.push(sP)
      }
      change(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), PP, JP)
      }
      changeAt(PP, JP, RP) {
        const AP = this.rings;
        if (null === AP) return;
        const fP = this.sample;
        fP[0] = PP, fP[1] = JP, fP[2] = RP, AP.changes.push(fP)
      }
      dumpText() {
        var PP, JP;
        const RP = this.rings;
        return [`look records (${this.startedClient}): ${jP.join(",")}`, ...null !== (PP = null === RP || void 0 === RP ? void 0 : RP.steps.lines()) && void 0 !== PP ? PP : [], `mousemove events: ${vP.join(",")}`, ...null !== (JP = null === RP || void 0 === RP ? void 0 : RP.events.lines()) && void 0 !== JP ? JP : []].join("\n")
      }
      toJson(PP, JP) {
        var RP;
        const fP = PP - 6e4,
          sP = this.rings,
          SP = function(PP, JP) {
            var RP;
            let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const sP = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.rows(AP, fP)) && void 0 !== RP ? RP : [];
            return {
              columns: JP,
              fromMs: 0 === sP.length ? null : sP[0][AP],
              rows: sP
            }
          };
        return {
          version: AP.c,
          client: null !== (RP = this.startedClient) && void 0 !== RP ? RP : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: PP,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          yx: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...JP,
          outcomes: lP,
          frameKinds: wP,
          changes: IP,
          lookSteps: SP(null === sP || void 0 === sP ? void 0 : sP.steps, jP),
          mouseMoves: SP(null === sP || void 0 === sP ? void 0 : sP.events, vP, 1),
          frames: SP(null === sP || void 0 === sP ? void 0 : sP.frames, yP),
          cameraSets: SP(null === sP || void 0 === sP ? void 0 : sP.cameraSets, zP),
          pageChanges: SP(null === sP || void 0 === sP ? void 0 : sP.changes, pP)
        }
      }
      save(PP) {
        const JP = JSON.stringify(this.toJson(performance.now(), PP));
        (0, fP.e)(new Blob([JP], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  11227: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      f: () => SP,
      g: () => GP,
      k: () => lP
    });
    var AP = RP(23);
    const fP = "touchSprintChanged";
    let sP = !0;

    function SP() {
      return sP
    }

    function GP(PP) {
      PP !== sP && (sP = PP, AP.m.lg(fP, PP))
    }

    function lP(PP, JP) {
      return null !== PP && null !== JP && PP > JP
    }
  },
  55233: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      e: () => fP
    });
    const AP = ["recording", "freecam", "keyframe"];

    function fP() {
      const PP = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(PP[1]) << 32n | BigInt(PP[0])
    }
  },
  37026: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      h: () => lP
    });
    var AP = RP(16);
    const fP = 24,
      sP = "farNametags",
      SP = 1e5;

    function GP() {
      var PP;
      return null === (PP = AP.e.get("showDistantNametags")) || void 0 === PP || PP
    }

    function lP() {
      var PP;
      return null !== (PP = function() {
        const PP = new URLSearchParams(window.location.search).get(sP),
          JP = null === PP || "" === PP ? NaN : Number(PP);
        return Number.isFinite(JP) && JP >= 0 ? Math.min(JP, SP) : null
      }()) && void 0 !== PP ? PP : GP() ? 0 : fP
    }
  },
  46398: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      blockIdOf: () => zw.c,
      clearWasmCameraScreen: () => af,
      creativeItemIds: () => nA.creativeItemIds,
      decodeMapSettings: () => Lw,
      drainTextRerasters: () => fl.d,
      enchantmentPerksOf: () => nA.enchantmentPerksOf,
      endGameHost: () => mw,
      followCursorAim: () => xw,
      followMenuPrefs: () => Ws,
      loadAudio: () => hw,
      loadClientGame: () => Tw,
      loadTextIcons: () => fl.f,
      rasterText: () => Al.d,
      readBoardToEdit: () => yw,
      readDrawCensus: () => Hw.h,
      setTextHost: () => fl.n,
      setTextLocalPlayer: () => fl.r,
      showInCreativeInvenOf: () => nA.showInCreativeInvenOf,
      startGameHost: () => Ww,
      startShellAnalytics: () => gw,
      startSkyFeed: () => Yl,
      textChanged: () => fl.w,
      warmText: () => Al.g,
      wasmCameraScreen: () => hf
    });
    RP(40215);
    var AP = RP(16),
      fP = RP(40644),
      sP = RP(43246),
      SP = RP(23),
      GP = RP(5564),
      lP = RP(40638),
      wP = RP(1548),
      IP = RP(759),
      gP = RP(42164),
      jP = RP(6846),
      vP = RP(39748),
      yP = RP(45122);
    const zP = yP.Db / 4,
      pP = yP.q.PlaySound,
      xP = yP.q.SoundReset,
      LP = jP.Q.ReplayFailed,
      HP = jP.Q.RecorderEvent;
    class ZP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = PP, this.memory = JP, this.audio = RP, this.serverIds = new Int32Array(256).fill(yP.Yc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(yP.t.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new yP.S(PP, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.YlP(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(PP, JP) {
        const RP = this.eventView();
        return new Uint8Array(RP.buffer, RP.byteOffset + PP, JP)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return yP.t.localId(this.apiView, 0)
      }
      localDeaths() {
        return yP.t.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const PP = this.apiView,
          JP = yP.t.entRenderPtr(PP, 0),
          RP = yP.t.entVisPtr(PP, 0),
          AP = yP.t.entCapacity(PP, 0);
        if (JP !== this.renderPtr || RP !== this.visPtr || AP !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = JP, this.visPtr = RP, this.capacity = AP, this.renderBuffer = this.buffer;
          const PP = this.memoryView(Float32Array, JP, AP * zP, "the render array"),
            fP = this.memoryView(Uint8Array, RP, AP, "the visibility array");
          this.renderCapacity = PP && fP ? AP : 0, this.render = PP && fP ? PP : new Float32Array(0), this.vis = PP && fP ? fP : new Uint8Array(0)
        }
      }
      memoryView(PP, JP, RP, AP) {
        try {
          return (0, vP.m)(PP, this.memory().buffer, JP, RP, AP)
        } catch (fP) {
          return this.keepCorruption(fP), null
        }
      }
      memoryData(PP, JP, RP, AP) {
        try {
          return (0, vP.h)(this.memory().buffer, PP, JP, RP, AP)
        } catch (fP) {
          return this.keepCorruption(fP), null
        }
      }
      scratchData(PP, JP) {
        const RP = this.scratch(),
          AP = this.scratchView;
        return (null === AP || void 0 === AP ? void 0 : AP.buffer) === this.memory().buffer && AP.byteOffset === RP && AP.byteLength >= PP ? AP : (this.scratchView = this.memoryData(RP, PP, 8, JP), this.scratchView)
      }
      reportCorruption(PP) {
        this.keepCorruption(new vP.e(PP))
      }
      keepCorruption(PP) {
        if (!(PP instanceof vP.e)) throw PP;
        this.corruption ??= PP
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(PP, JP, RP) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: AP,
          len: fP
        } = PP;
        this.eventsPtr = AP, this.eventsLen = fP, this.eventsBuffer = null;
        const sP = this.eventView();
        for (let wP = 0; wP < fP;) {
          const PP = sP.getUint32(wP, !0),
            RP = 65535 & PP,
            AP = PP >>> 16,
            fP = wP + jP.P;
          if (RP === yP.q.EntitySpawned) {
            var SP;
            if (AP !== yP.Hb.BYTES) throw aP(RP, wP, AP);
            const PP = yP.Hb.serverId(sP, fP);
            this.spawned(PP, yP.Hb.index(sP, fP), yP.Hb.kind(sP, fP)), null === (SP = JP.entityAdded) || void 0 === SP || SP.call(JP, PP)
          } else if ((RP === yP.q.ChunkSlot || RP === yP.q.EntityInfoChanged) && !(0, yP.le)(RP, sP, fP, AP, JP)) throw aP(RP, wP, AP);
          wP = fP + (0, jP.ve)(AP)
        }
        try {
          var GP;
          null === (GP = JP.afterPrescan) || void 0 === GP || GP.call(JP), this.throwCorruption(), !RP() && this.dispatch(PP, JP, RP) && (this.throwCorruption(), this.applyListener(), JP.afterWalk(PP.kind)), this.throwCorruption()
        } catch (lP) {
          throw lP instanceof vP.e && (this.corruption ??= lP), lP
        } finally {
          RP() || null !== this.corruption || this.applyDespawns(fP, JP)
        }
      }
      applyDespawns(PP, JP) {
        const RP = this.eventView();
        for (let fP = 0; fP < PP;) {
          const PP = RP.getUint32(fP, !0),
            sP = fP + jP.P;
          if ((65535 & PP) === yP.q.EntityDespawned && PP >>> 16 === yP.Hb.BYTES) {
            const PP = yP.Hb.serverId(RP, sP);
            var AP;
            if (this.despawned(PP, yP.Hb.index(RP, sP))) null === (AP = JP.entityRemoved) || void 0 === AP || AP.call(JP, PP)
          }
          fP = sP + (0, jP.ve)(PP >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(PP, JP, RP) {
        const {
          len: AP,
          net: fP,
          netOffsets: sP
        } = PP;
        let SP = this.eventView(),
          GP = 0;
        for (let TP = 0; TP < AP;) {
          const PP = SP.getUint32(TP, !0),
            AP = 65535 & PP,
            YP = PP >>> 16,
            iP = TP + jP.P;
          let WP = !1;
          if (GP < fP.length && sP[GP] === TP) JP.netEvent(fP[GP]), GP++, WP = !0;
          else if (AP === jP.Q.LocalPlayerBound) {
            var lP;
            if (YP !== jP.Gb) throw aP(AP, TP, YP);
            null === (lP = JP.localPlayerBound) || void 0 === lP || lP.call(JP, SP.getInt32(iP, !0)), WP = !0
          } else if (AP === jP.Q.LocalHurt) {
            var wP;
            if (YP !== jP.Cb) throw aP(AP, TP, YP);
            null === (wP = JP.localHurt) || void 0 === wP || wP.call(JP, SP.getInt32(iP, !0), SP.getFloat32(iP + 4, !0), SP.getUint32(iP + 8, !0)), WP = !0
          } else if (AP === jP.Q.AttackHit) {
            var IP;
            if (YP !== jP.b) throw aP(AP, TP, YP);
            const PP = SP.getFloat32(iP, !0),
              RP = SP.getFloat32(iP + 4, !0),
              fP = SP.getFloat32(iP + 8, !0),
              sP = SP.getUint32(iP + 12, !0);
            null === (IP = JP.attackHit) || void 0 === IP || IP.call(JP, PP, RP, fP, 0 !== (sP & jP.g.Crit), 0 !== (sP & jP.g.HitSelf))
          } else if (AP === jP.Q.PhysicsType) {
            var gP;
            if (YP !== jP.cc) throw aP(AP, TP, YP);
            null === (gP = JP.physicsType) || void 0 === gP || gP.call(JP, SP.getUint32(iP, !0), SP.getInt32(iP + 4, !0)), WP = !0
          } else if (AP === jP.Q.VehicleEffect) {
            var vP;
            const PP = hP(SP, iP, YP);
            if (null === PP) throw aP(AP, TP, YP);
            null === (vP = JP.vehicleEffect) || void 0 === vP || vP.call(JP, PP.op, PP.name, PP.icon, PP.level, PP.durationMs), WP = !0
          } else if (AP === jP.Q.ZoomChanged) {
            var zP;
            if (YP !== jP._d) throw aP(AP, TP, YP);
            null === (zP = JP.zoomChanged) || void 0 === zP || zP.call(JP, SP.getFloat32(iP, !0), SP.getUint8(iP + 4)), WP = !0
          } else if (AP === jP.Q.ZoomDisabled) {
            var ZP;
            if (0 !== YP) throw aP(AP, TP, YP);
            null === (ZP = JP.zoomDisabled) || void 0 === ZP || ZP.call(JP), WP = !0
          } else if (AP === jP.Q.BhopDisabled) {
            var nP;
            if (0 !== YP) throw aP(AP, TP, YP);
            null === (nP = JP.bhopDisabled) || void 0 === nP || nP.call(JP), WP = !0
          } else if (AP === jP.Q.GameCamera) {
            var DP;
            null === (DP = JP.gameCamera) || void 0 === DP || DP.call(JP, new Uint8Array(SP.buffer, SP.byteOffset + iP, YP).slice()), WP = !0
          } else if (AP === yP.q.ChunkSlot || AP === yP.q.EntityInfoChanged);
          else if (AP >= pP && AP <= xP) {
            if (this.audio && !this.audio.onAudioEvent(AP, SP, iP, YP)) throw aP(AP, TP, YP)
          } else if (AP >= LP && AP <= HP) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(AP, SP, iP, YP)) throw aP(AP, TP, YP);
              WP = !0
            }
          } else if (AP >= yP.jd && AP <= yP.ld && AP !== jP.Q.EnvLighting) {
            if (!(0, yP.le)(AP, SP, iP, YP, JP)) throw aP(AP, TP, YP);
            WP = !0
          }
          if (WP) {
            if (RP()) return !1;
            SP = this.eventView()
          }
          TP = iP + (0, jP.ve)(YP)
        }
        return !RP()
      }
      applyListener() {
        var PP;
        if (!this.audio) return;
        const JP = yP.t.audioViewPtr(this.apiView, 0),
          RP = this.memory().buffer;
        let AP = this.audioView;
        (null === (PP = AP) || void 0 === PP ? void 0 : PP.buffer) === RP && AP.byteOffset === JP || (AP = (0, vP.h)(RP, JP, yP.w.BYTES, 8, "the audio view"), this.audioView = AP), AP && this.audio.applyListener(AP)
      }
      indexOf(PP) {
        return this.indexById.get("number" === typeof PP ? PP : +PP)
      }
      isLocal(PP) {
        return PP !== yP.Yc && PP === yP.t.localId(this.apiView, 0)
      }
      YH(PP) {
        const JP = [0, 0, 0];
        return this.readPosition("number" === typeof PP ? PP : +PP, JP) ? JP : null
      }
      readPosition(PP, JP) {
        const RP = this.apiView;
        if (void 0 !== this.indexById.get(PP) && this.isLocal(PP)) {
          for (let PP = 0; PP < 3; PP++) JP[PP] = yP.t.localPos(RP, 0, PP);
          return !0
        }
        return this.readDrawnPosition(PP, JP)
      }
      readDrawnPosition(PP, JP) {
        const RP = this.apiView,
          AP = this.indexById.get(PP);
        if (void 0 === AP || AP >= this.renderCapacity) return JP[0] = JP[1] = JP[2] = NaN, !1;
        const fP = AP * zP;
        for (let sP = 0; sP < 3; sP++) JP[sP] = this.render[fP + sP] + yP.t.origin(RP, 0, sP);
        return !0
      }
      checkValid(PP) {
        return void 0 !== this.indexOf(PP)
      }
      isAlive(PP) {
        const JP = this.indexOf(PP);
        if (void 0 === JP) return null;
        if (this.ensureViews(), JP >= this.renderCapacity) return null;
        const RP = this.vis[JP];
        return 0 === RP ? null : 0 !== (RP & yP.ie.Alive)
      }
      getEntityType(PP) {
        const JP = this.indexOf(PP);
        return void 0 === JP ? this.isLocal("number" === typeof PP ? PP : +PP) ? "Player" : null : DP(this.kinds[JP])
      }
      spawned(PP, JP, RP) {
        if (JP >= 1048576) throw new vP.e(`entity ${PP} spawned at index ${JP}`);
        this.ensureIndex(JP), this.serverIds[JP] === PP && null !== this.idStr[JP] || (this.idStr[JP] = String(PP)), this.serverIds[JP] = PP, this.kinds[JP] = RP, this.indexById.set(PP, JP)
      }
      despawned(PP, JP) {
        let RP = !1;
        return this.indexById.get(PP) === JP && (this.indexById.delete(PP), RP = !0), JP < this.serverIds.length && this.serverIds[JP] === PP && (this.serverIds[JP] = yP.Yc, this.kinds[JP] = 0, this.idStr[JP] = null), RP
      }
      ensureIndex(PP) {
        const JP = this.serverIds.length;
        if (PP < JP) return;
        let RP = 2 * JP;
        for (; RP <= PP;) RP *= 2;
        const AP = new Int32Array(RP).fill(yP.Yc);
        AP.set(this.serverIds), this.serverIds = AP;
        const fP = new Uint16Array(RP);
        fP.set(this.kinds), this.kinds = fP;
        for (let sP = JP; sP < RP; sP++) this.idStr.push(null)
      }
      eventView() {
        const PP = this.memory().buffer;
        return PP !== this.eventsBuffer && (this.eventsBuffer = PP, this.events = new DataView(PP, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const PP = this.memory().buffer;
        this.buffer = PP, this.viewPtr < 0 && (this.viewPtr = this.core.TGP()), this.view = new DataView(PP, this.viewPtr, yP.t.BYTES), this.rereadDirectory()
      }
    }

    function nP(PP) {
      return PP >>> yP.e === yP.r.Item
    }

    function DP(PP) {
      var JP, RP;
      const AP = PP & yP.h;
      switch (PP >>> yP.e) {
        case yP.r.Lifeform:
          return null !== (JP = IP.f[AP]) && void 0 !== JP ? JP : null;
        case yP.r.Throwable:
          return null !== (RP = gP.k[AP]) && void 0 !== RP ? RP : null;
        case yP.r.Mesh:
          return "Mesh";
        case yP.r.Audio:
          return "AudioEntity";
        case yP.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const TP = new TextDecoder;

    function hP(PP, JP, RP) {
      if (RP < jP.Dd.HEAD_BYTES) return null;
      const AP = PP.getUint32(JP, !0),
        fP = PP.getUint32(JP + 20, !0),
        sP = PP.getUint32(JP + 24, !0),
        SP = jP.Dd.HEAD_BYTES + (0, jP.ve)(fP);
      if (AP !== jP.Dd.UPDATE && AP !== jP.Dd.REMOVE || fP > RP || SP + sP > RP) return null;
      const GP = (RP, AP) => TP.decode(new Uint8Array(PP.buffer, PP.byteOffset + JP + RP, AP)),
        lP = PP.getFloat64(JP + 12, !0);
      return {
        op: AP,
        level: PP.getFloat64(JP + 4, !0),
        durationMs: Number.isNaN(lP) ? null : lP,
        name: GP(jP.Dd.HEAD_BYTES, fP),
        icon: GP(SP, sP)
      }
    }

    function aP(PP, JP, RP) {
      return new vP.e(`event ${PP} at ${JP} of ${RP} bytes`)
    }
    var YP = RP(8524),
      iP = RP(457),
      WP = RP(433),
      mP = RP(43238),
      OP = RP(40686),
      rP = RP(2423),
      XP = RP(45392),
      oP = RP(2356),
      NP = RP(40548),
      cP = RP(43285),
      FP = RP(43269),
      kP = RP(40875),
      qP = RP(43258),
      eP = RP(45159),
      dP = RP(3833),
      KP = RP(43282);

    function BP(PP) {
      if (!(0, KP.f)(PP)) return null;
      const JP = Number(PP);
      return (0 | JP) === JP ? JP : null
    }
    class QP {
      constructor(PP) {
        this.api = PP, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, qP.n)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.vP = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = yP.Yc, this.localName = String(yP.Yc)
      }
      readView() {
        this.defaultPoseRead = !1, this.vP = null;
        const PP = this.api.queries.directorView() >= yP.sb.BYTES ? this.api.scratchData(yP.sb.BYTES, "the director's view") : null;
        null !== PP && (this.defaultFov = (0, oP.I)(yP.sb.fov(PP, 0)), this.baseFov = (0, oP.I)(yP.sb.baseFov(PP, 0)), this.aspect = yP.sb.aspect(PP, 0), this.bodyHeading = yP.sb.bodyHeading(PP, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(PP) {
        this.viewHeading = PP
      }
      get localPlayerId() {
        const PP = yP.t.localId(this.api.apiView, 0);
        return PP !== this.localId && (this.localId = PP, this.localName = String(PP)), this.localName
      }
      getEntityPosition(PP) {
        return this.readEntity(PP) ? this.entityFeet : null
      }
      getEntityAimPoint(PP) {
        return this.readEntity(PP) ? this.entityAim : null
      }
      getEntityHeading(PP) {
        const JP = BP(PP);
        if (null === JP) return null;
        const RP = yP.t.localId(this.api.apiView, 0);
        return JP === RP && RP !== yP.Yc ? this.viewHeading : this.readEntity(PP) ? this.entityHeading : null
      }
      getEntityPitch(PP) {
        return this.readEntity(PP) ? this.entityPitch : null
      }
      getEntityLookHeading(PP) {
        return this.readEntity(PP) ? this.entityLookHeading : null
      }
      raycastTerrain(PP, JP, RP) {
        const AP = this.api.queries.cameraSweep(PP[0], PP[1], PP[2], JP[0], JP[1], JP[2], RP);
        return AP < RP - 1e-6 ? AP : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const PP = this.defaultPose;
        PP.fov = this.defaultFov;
        const JP = this.api.queries.directorDefaultPose() >= yP.lb.BYTES ? this.api.scratchData(yP.lb.BYTES, "the director's default pose") : null;
        if (null === JP) return PP;
        for (let RP = 0; RP < 3; RP++) PP.position[RP] = yP.lb.eye(JP, 0, RP);
        return PP.heading = yP.lb.heading(JP, 0), PP.pitch = yP.lb.pitch(JP, 0), PP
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
      readEntity(PP) {
        const JP = BP(PP);
        if (null === JP) return !1;
        if (JP === this.vP) return this.entityLive;
        this.vP = JP;
        const RP = this.api.queries.directorEntity(JP) >= yP.ob.BYTES ? this.api.scratchData(yP.ob.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== RP, null === RP) return !1;
        for (let sP = 0; sP < 3; sP++) this.entityFeet[sP] = yP.ob.feet(RP, 0, sP), this.entityAim[sP] = this.entityFeet[sP];
        this.entityAim[1] += yP.ob.eyeHeight(RP, 0), this.entityHeading = yP.ob.heading(RP, 0);
        const AP = yP.ob.pitch(RP, 0);
        this.entityPitch = Number.isNaN(AP) ? null : AP;
        const fP = yP.ob.lookHeading(RP, 0);
        return this.entityLookHeading = Number.isNaN(fP) ? null : fP, !0
      }
    }
    const CP = {
        mode: "default"
      },
      MP = {
        show: () => {},
        clear: () => {}
      };

    function UP() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class tP {
      constructor(PP) {
        this.options = PP, this.dg = void 0, this.director = void 0, this.latest = CP, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          bK: 0,
          PB: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = yP.jb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.pp = new Int32Array(3 * yP.Rd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * yP.Rd), this.dg = new QP(PP.api), this.director = new FP.e(this.dg)
      }
      settingsChanged(PP) {
        let JP = CP;
        if (PP.length > 0) try {
          JP = (0, eP.e)(PP)
        } catch {}
        this.latest = JP, this.pending = JP
      }
      call(PP, JP, RP, AP, fP, sP) {
        var SP, GP;
        this.holding = !1;
        const lP = this.answeredPose && 0 === (AP & yP.pb.Held);
        let wP;
        try {
          wP = this.answer(PP, JP, RP, AP, fP, sP), this.threw = !1
        } catch (IP) {
          this.options.reportError(IP);
          wP = !this.threw && this.answeredPose && !lP ? this.sendLastPose() : yP.jb.None, this.threw = !0
        }
        return this.answeredPose = wP !== yP.jb.None, this.holding = this.answeredPose && !lP, null === (SP = (GP = this.options).showFacing) || void 0 === SP || SP.call(GP, this.holding ? this.facing : null), wP
      }
      holdsView() {
        return this.holding
      }
      answer(PP, JP, RP, AP, fP, sP) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          dg: SP
        } = this;
        SP.readView();
        if (0 !== (AP & yP.pb.Held) || SP.setViewHeading((0, NP.t)(SP.bodyHeading)), void 0 !== this.pending) {
          const PP = this.pending;
          this.pending = void 0, this.director.setSettings(PP), this.syncShownSettings()
        }
        this.readLook((0, dP.f)(JP), (0, dP.f)(RP), AP, (0, dP.f)(fP), (0, dP.f)(sP));
        const GP = this.director.update(PP / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !GP) return yP.jb.None;
        const lP = this.lastPose;
        return (0, qP.k)(GP.position, lP.position), lP.heading = (0, NP.t)(GP.heading), lP.pitch = (0, NP.j)(GP.pitch), lP.fovRadians = (0, oP.l)(GP.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return yP.jb.Pose;
        switch (this.facing) {
          case "camera":
            return yP.jb.FaceCamera;
          case "cursor":
            return yP.jb.FaceCursor;
          default:
            return yP.jb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: PP,
          heading: JP,
          pitch: RP,
          fovRadians: AP
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(PP[0], PP[1], PP[2], JP, RP, AP) ? yP.jb.None : this.lastAnswer
      }
      afterFrame(PP) {
        PP ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = CP, this.idle()
      }
      restart() {
        const PP = this.holding;
        this.idle(), this.holding = PP
      }
      idle() {
        var PP, JP;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new FP.e(this.dg), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (PP = (JP = this.options).showFacing) || void 0 === PP || PP.call(JP, null), this.setCentres(0)
      }
      syncShownSettings() {
        const PP = this.director.getSettings();
        if (PP === this.shownSettings) return;
        this.shownSettings = PP;
        const JP = (0, cP.f)(PP);
        this.facing = JP.facing, this.mouseTurns = JP.mouseTurns
      }
      readLook(PP, JP, RP, AP, fP) {
        const sP = this.look;
        (0, kP.j)(sP);
        const SP = 0 !== (RP & yP.pb.LookPointed);
        if (null === this.mouseTurns && !SP) return sP.bK = 0, sP.PB = 0, void(sP.pointedAt = void 0);
        let GP;
        SP && (this.pointedAt.heading = AP, this.pointedAt.pitch = fP, GP = this.pointedAt);
        const {
          dg: lP
        } = this;
        lP.setViewHeading((0, cP.e)(lP.getViewHeading(), PP, JP, GP, "look" === this.mouseTurns, sP))
      }
      writeCentres(PP) {
        const JP = this.next,
          RP = Math.min(PP.length, yP.Rd);
        for (let AP = 0; AP < RP; AP++)
          for (let RP = 0; RP < 3; RP++) JP[3 * AP + RP] = Math.floor(PP[AP][RP] / yP.C);
        this.setCentres(RP)
      }
      setCentres(PP) {
        const {
          pp: JP,
          next: RP
        } = this;
        let AP = PP === this.centresLen;
        for (let fP = 0; AP && fP < 3 * PP; fP++) AP = JP[fP] === RP[fP];
        AP || (JP.fill(0), JP.set(RP.subarray(0, 3 * PP)), this.centresLen = PP, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const PP = this.options.cmd();
        null !== PP && (0, yP.If)(PP, 0, this.pp, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var PP, JP, RP;
        return null !== (PP = null === (JP = (RP = this.options).screen) || void 0 === JP ? void 0 : JP.call(RP)) && void 0 !== PP ? PP : MP
      }
      hidden() {
        var PP;
        return (null !== (PP = this.options.isPageHidden) && void 0 !== PP ? PP : UP)()
      }
      now() {
        var PP, JP, RP;
        return null !== (PP = null === (JP = (RP = this.options).now) || void 0 === JP ? void 0 : JP.call(RP)) && void 0 !== PP ? PP : performance.now()
      }
    }
    var bP = RP(43179),
      VP = RP(39762);
    const EP = yP.C * yP.C * yP.C,
      uP = Math.log2(yP.C),
      PJ = yP.C - 1,
      JJ = 65535,
      RJ = yP.M.BYTES / 4,
      AJ = new Uint16Array(EP);

    function fJ(PP, JP, RP) {
      return PP * yP.C * yP.C + JP * yP.C + RP
    }
    class sJ {
      constructor(PP) {
        this.chunk = PP
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(PP, JP, RP) {
        return fJ(PP, JP, RP)
      }
    }
    class SJ {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class GJ {
      constructor(PP, JP, RP, AP) {
        this.table = PP, this.slot = JP, this.generation = RP, this.epoch = AP, this.uj = new sJ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = AJ, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get lz() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Uv() {
        const PP = this.gameVoxels(),
          JP = this.layers ??= new Uint16Array(yP.C);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let RP = 0; 0 !== this.staleLayers; RP++) {
          const AP = 1 << RP;
          0 !== (this.staleLayers & AP) && (this.staleLayers &= ~AP, JP[RP] = lJ(PP, RP))
        }
        return JP
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const PP = this.voxelData(),
          JP = this.writes;
        if (null === JP || 0 === JP.ids.size) return PP;
        if (JP.from !== PP) {
          const RP = JP.patched ??= new Uint16Array(EP);
          RP.set(PP);
          for (const [PP, AP] of JP.ids) RP[PP] = AP;
          JP.from = PP
        }
        return JP.patched
      }
      written(PP) {
        var JP;
        return null === (JP = this.writes) || void 0 === JP ? void 0 : JP.ids.get(PP)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(PP, JP, RP) {
        const AP = this.writes ??= new SJ;
        AP.ids.set(PP, JP), RP && AP.cleared.add(PP), null !== AP.from && (AP.patched[PP] = JP);
        const fP = 1 << (PP >> uP & PJ);
        AP.layers |= fP, this.staleLayers |= fP, this.writeCount++
      }
      clearWrites() {
        const PP = this.writes;
        null !== PP && (this.staleLayers |= PP.layers, PP.ids.clear(), PP.cleared.clear(), PP.layers = 0, PP.from = null)
      }
      dataCleared(PP) {
        var JP;
        return !0 === (null === (JP = this.writes) || void 0 === JP ? void 0 : JP.cleared.has(PP))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const PP = this.table.slotWords(),
          JP = this.slot * RJ;
        if (this.epoch !== this.table.epoch || JP + RJ > PP.length || 0 === PP[JP + 3] || PP[JP + 2] !== this.generation) return this.data = AJ, this.dataPtr = 0, AJ;
        this.version = PP[JP + 1];
        const RP = PP[JP + 0],
          AP = PP.buffer;
        return RP === this.dataPtr && AP === this.dataBuffer || (this.dataPtr = RP, this.dataBuffer = AP, this.data = this.table.voxelsAt(AP, RP)), this.data
      }
    }

    function lJ(PP, JP) {
      const RP = PP[JP * yP.C];
      for (let AP = 0; AP < yP.C; AP++) {
        const fP = fJ(AP, JP, 0);
        for (let JP = 0; JP < yP.C; JP++)
          if (PP[fP + JP] !== RP) return JJ
      }
      return RP
    }
    const wJ = new Uint32Array(0);

    function IJ(PP, JP, RP) {
      return fJ(PP & PJ, JP & PJ, RP & PJ)
    }
    class gJ {
      constructor(PP, JP) {
        this.memory = PP, this.apiView = JP, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = wJ, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = wJ, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(PP, JP, RP, AP, fP, sP) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, sP === yP.O.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (sP !== yP.O.Stored && sP !== yP.O.Unloaded) throw new vP.e(`ChunkSlot flags ${sP}`);
        const SP = (0, VP.e)(PP, JP, RP);
        if (SP < 0) return;
        if (sP === yP.O.Unloaded) return void this.chunks.delete(SP);
        const GP = this.chunks.get(SP);
        (null === GP || void 0 === GP ? void 0 : GP.slot) === AP && GP.generation === fP || this.chunks.set(SP, new GJ(this, AP, fP, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const PP = this.apiView(),
          JP = yP.t.chunkSlotsPtr(PP, 0),
          RP = yP.t.chunkSlotsLen(PP, 0);
        JP === this.slotsPtr && RP === this.slotsLen || (this.slotsPtr = JP, this.slotsLen = RP, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const PP = this.apiView(),
          JP = yP.t.walkThroughPtr(PP, 0),
          RP = yP.t.walkThroughLen(PP, 0);
        JP === this.walkPtr && RP === this.walkLen || (this.walkPtr = JP, this.walkLen = RP, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const PP of this.written) PP.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const PP = this.memory().buffer;
        var JP;
        PP !== this.slotsBuffer && (this.slotsBuffer = PP, this.slots = null !== (JP = (0, vP.m)(Uint32Array, PP, this.slotsPtr, this.slotsLen * RJ, "the chunk directory")) && void 0 !== JP ? JP : wJ);
        return this.slots
      }
      voxelsAt(PP, JP) {
        try {
          var RP;
          return null !== (RP = (0, vP.m)(Uint16Array, PP, JP, EP, "a chunk's voxels")) && void 0 !== RP ? RP : AJ
        } catch (AP) {
          if (!(AP instanceof vP.e)) throw AP;
          return this.corruption ??= AP, AJ
        }
      }
      chunk(PP, JP, RP) {
        var AP;
        return null !== (AP = this.chunks.get((0, VP.e)(PP, JP, RP))) && void 0 !== AP ? AP : null
      }
      isLoaded(PP, JP, RP) {
        return void 0 !== this.chunkAt(Math.floor(PP), Math.floor(JP), Math.floor(RP))
      }
      lG(PP, JP, RP) {
        var AP;
        const fP = Math.floor(PP),
          sP = Math.floor(JP),
          SP = Math.floor(RP),
          GP = this.chunkAt(fP, sP, SP);
        if (!GP) return 0;
        const lP = IJ(fP, sP, SP);
        return null !== (AP = GP.written(lP)) && void 0 !== AP ? AP : GP.voxelData()[lP]
      }
      setOverlay(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const sP = this.chunkAt(PP, JP, RP);
        return !!sP && (sP.hasWrites() || this.written.push(sP), sP.write(IJ(PP, JP, RP), AP, fP), !0)
      }
      version(PP, JP, RP) {
        var AP, fP;
        return null !== (AP = null === (fP = this.chunks.get((0, VP.e)(PP, JP, RP))) || void 0 === fP ? void 0 : fP.lz) && void 0 !== AP ? AP : null
      }
      scan(PP, JP, RP, AP, fP, sP, SP, GP) {
        const lP = yP.C;
        let wP = 0;
        for (let IP = Math.floor(JP / lP); IP * lP < fP; IP++) {
          const gP = IP * lP,
            jP = Math.min(fP - gP, lP);
          for (let fP = Math.floor(PP / lP); fP * lP < AP; fP++) {
            const vP = fP * lP,
              yP = Math.min(AP - vP, lP);
            for (let AP = Math.floor(RP / lP); AP * lP < sP; AP++) {
              const zP = this.chunks.get((0, VP.e)(fP, IP, AP));
              if (!zP) continue;
              const pP = AP * lP,
                xP = Math.max(RP - pP, 0),
                LP = Math.min(sP - pP, lP),
                HP = zP.Uv,
                ZP = zP.gameVoxels();
              for (let RP = Math.max(JP - gP, 0); RP < jP; RP++) {
                const JP = HP[RP];
                if (JP === JJ || 0 !== SP[JP]) {
                  wP++;
                  for (let JP = Math.max(PP - vP, 0); JP < yP; JP++) {
                    const PP = fJ(JP, RP, 0);
                    for (let AP = xP; AP < LP; AP++) {
                      const fP = ZP[PP + AP];
                      0 !== SP[fP] && GP.push(vP + JP, gP + RP, pP + AP, fP)
                    }
                  }
                }
              }
            }
          }
        }
        return wP
      }
      columnTops(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        (0, bP.d)(((PP, JP, RP) => {
          var AP;
          return null !== (AP = this.chunks.get((0, VP.e)(PP, JP, RP))) && void 0 !== AP ? AP : null
        }), JJ, PP, JP, RP, AP, fP, sP, SP, GP, lP)
      }
      dataCleared(PP, JP, RP) {
        var AP;
        const fP = Math.floor(PP),
          sP = Math.floor(JP),
          SP = Math.floor(RP);
        return !0 === (null === (AP = this.chunkAt(fP, sP, SP)) || void 0 === AP ? void 0 : AP.dataCleared(IJ(fP, sP, SP)))
      }
      isWalkThrough(PP) {
        if (!Number.isInteger(PP) || PP < 0 || PP > 65535) return !1;
        const JP = this.walkWords(),
          RP = PP >>> 5;
        return RP < JP.length && 1 === (JP[RP] >>> (31 & PP) & 1)
      }
      walkWords() {
        const PP = this.memory().buffer;
        var JP;
        PP !== this.walkBuffer && (this.walkBuffer = PP, this.walk = null !== (JP = (0, vP.m)(Uint32Array, PP, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== JP ? JP : wJ);
        return this.walk
      }
      chunkAt(PP, JP, RP) {
        if ((0 | PP) !== PP || (0 | JP) !== JP || (0 | RP) !== RP) return;
        const AP = (0, VP.e)(PP >> uP, JP >> uP, RP >> uP);
        return AP !== this.lastKey && (this.lastKey = AP, this.lastChunk = this.chunks.get(AP)), this.lastChunk
      }
    }
    var jJ = RP(42446),
      vJ = RP(41751),
      yJ = RP(42150),
      zJ = RP(40074),
      pJ = RP(40528),
      xJ = RP(37037),
      LJ = RP(43183),
      HJ = RP(43189),
      ZJ = RP(40065),
      nJ = RP(898);
    const DJ = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      TJ = [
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
      hJ = TJ.map((PP => {
        let [JP] = PP;
        return JP
      })),
      aJ = Uint8Array.from(TJ, (PP => {
        let [, JP] = PP;
        return JP
      })),
      YJ = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      iJ = 8,
      WJ = [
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
    var mJ = RP(40009),
      OJ = RP(40031),
      rJ = RP(4492),
      XJ = RP(40057),
      oJ = RP(43025),
      NJ = RP(40027),
      cJ = RP(924);
    class FJ {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cJ.d;
        this.sound = PP, this.onError = JP, this.idle = RP, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = PP => {
          this.cancelIdle = null;
          try {
            if (PP.timeRemaining() >= 1) {
              let PP = this.queue.shift();
              for (; void 0 !== PP && !this.load(PP);) PP = this.queue.shift()
            }
          } catch (JP) {
            this.onError(JP)
          } finally {
            this.schedule()
          }
        }
      }
      preload(PP) {
        const JP = [...PP].sort(((PP, JP) => PP - JP));
        for (const RP of JP) this.asked.has(RP) || (this.asked.add(RP), this.queue.push(RP));
        this.schedule()
      }
      cancel() {
        var PP;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (PP = this.cancelIdle) || void 0 === PP || PP.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(PP) {
        const JP = this.sound(PP, !1),
          RP = this.sound(PP, !0),
          [AP, fP] = "unloaded" === JP.state() && "unloaded" !== RP.state() ? [RP, JP] : [JP, RP],
          sP = this.gen,
          SP = () => {
            try {
              sP === this.gen && "unloaded" === fP.state() && fP.load()
            } catch (PP) {
              this.onError(PP)
            }
          },
          GP = AP.state();
        return "unloaded" === GP ? (AP.once("load", SP), AP.load(), !0) : "unloaded" === fP.state() && ("loading" === GP ? (AP.once("load", SP), !1) : (fP.load(), !0))
      }
    }
    var kJ = RP(45260);

    function qJ(PP) {
      var JP;
      const RP = function(PP) {
        let JP = 0,
          RP = hJ.length;
        for (; JP < RP;) {
          const AP = JP + RP >>> 1;
          hJ[AP] < PP ? JP = AP + 1 : RP = AP
        }
        return JP
      }(PP);
      if ("" === PP || null === (JP = hJ[RP]) || void 0 === JP || !JP.startsWith(PP)) return null;
      if (hJ[RP] === PP) return [RP, 1];
      let AP = RP + 1;
      for (; AP < hJ.length && hJ[AP].startsWith(PP);) AP++;
      return [RP, AP - RP]
    }

    function eJ(PP) {
      let [JP, RP] = PP, AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === RP ? JP : JP + Math.floor(AP() * RP)
    }

    function dJ(PP) {
      for (const JP of WJ)
        if (JP[0] <= PP && PP < JP[0] + JP[1]) return JP;
      return null
    }

    function KJ(PP) {
      const JP = [];
      for (const RP of PP) {
        const PP = qJ(RP);
        if (null !== PP)
          for (let RP = PP[0]; RP < PP[0] + PP[1]; RP++) JP.push(RP)
      }
      return JP
    }

    function BJ(PP) {
      const JP = [];
      for (let RP = 0; RP < aJ.length; RP++) aJ[RP] === PP && JP.push(RP);
      return JP
    }
    const QJ = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      CJ = nJ.d.nx * nJ.d.playerEyeToHeightRatio,
      MJ = [0, 0, -1, 0, 1, 0],
      UJ = DJ.indexOf("note");

    function tJ(PP) {
      return PP >= 0 ? Math.min(1, PP) : 0
    }
    class bJ {
      constructor(PP, JP, RP, AP, fP) {
        this.group = PP, this.loudness = JP, this.startMs = RP, this.howl = AP, this.host = fP, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const PP = this.host.alive(this.id);
        return PP ? 1e3 * this.howl.duration(this.id) / PP.rate : 0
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
    class VJ {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          AP = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = PP, this.listener = JP, this.now = RP, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new NJ.d, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: PP => this.aliveVoice(PP),
          started: PP => this.started.has(PP),
          drop: PP => {
            var JP;
            null === (JP = this.live.get(PP)) || void 0 === JP || JP.howl.stop(PP), this.forget(PP)
          }
        }, this.handlers = {
          playSound: (PP, JP, RP, AP, fP, sP, SP, GP, lP) => {
            if (AP >= hJ.length) return;
            const wP = 0 !== (fP & yP.ae.Loop);
            (0, rJ.h)("audio") && hJ[AP].startsWith("water") && (0, rJ.e)("audio", `water: play ${hJ[AP]} volume ${SP.toFixed(2)}${wP?" loop":""}${fP&yP.ae.TwoD?"":" spatial (not the local player's)"}`), fP & yP.ae.TwoD ? this.start(AP, !1, SP, sP, GP, wP, dJ(AP)) : this.startSpatial(AP, SP, sP, GP, wP, PP, JP, RP, lP, this.earDistSq(PP, JP, RP), dJ(AP))
          },
          soundPos: (PP, JP, RP, AP) => {
            const fP = this.core.get(AP);
            var sP;
            void 0 !== fP && (null === (sP = this.live.get(fP)) || void 0 === sP || sP.howl.pos(RP, JP, PP, fP))
          },
          soundSet: (PP, JP, RP, AP) => {
            const fP = this.core.get(PP),
              sP = void 0 === fP ? void 0 : this.live.get(fP);
            void 0 !== fP && sP && (this.setRel(fP, JP), sP.rate = RP, sP.howl.rate(RP, fP), sP.spatial && sP.howl.pannerAttr({
              refDistance: AP
            }, fP))
          },
          soundFade: (PP, JP, RP, AP) => {
            const fP = this.core.get(PP);
            void 0 !== fP && this.fade(fP, JP, RP, 0 !== (AP & yP._d.StopAfter))
          },
          soundStop: PP => {
            const JP = this.core.get(PP);
            var RP;
            void 0 !== JP && (null === (RP = this.live.get(JP)) || void 0 === RP || RP.howl.stop(JP), this.forget(JP))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new FJ(((PP, JP) => this.howl(PP, JP)), (PP => {
          this.errors++, console.error("Audio preload failed", PP)
        }), AP)
      }
      preload(PP) {
        this.loader.preload(PP)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let PP = 0; PP < hJ.length; PP++) {
          if (OJ.b.has(DJ[aJ[PP]])) continue;
          const JP = [];
          for (const RP of [!1, !0]) {
            const AP = EJ(PP, RP),
              fP = this.howls.get(AP);
            void 0 !== fP && "loading" !== fP.state() && JP.push({
              key: AP,
              howl: fP
            })
          }
          if (JP.some((PP => {
              let {
                howl: JP
              } = PP;
              return "loaded" === JP.state()
            })))
            for (const {
                key: PP,
                howl: RP
              }
              of JP) this.howls.delete(PP), "loaded" === RP.state() ? (0, mJ.e)(RP) : RP.unload()
        }
      }
      onAudioEvent(PP, JP, RP, AP) {
        if (PP < yP.q.PlaySound || PP > yP.q.SoundReset) return !1;
        try {
          return (0, yP.le)(PP, JP, RP, AP, this.handlers)
        } catch (fP) {
          return this.errors++, console.error("Audio event failed", fP), !0
        }
      }
      applyListener(PP) {
        const JP = 0 !== yP.w.underwater(PP, 0);
        JP !== this.underwater && (this.underwater = JP, this.listener.muffle(JP));
        const RP = 0 !== yP.w.waterNear(PP, 0);
        if (RP !== this.waterNear && (this.waterNear = RP, RP)) try {
          for (const PP of KJ(oJ.b)) {
            const JP = this.howl(PP, !1);
            "unloaded" === JP.state() && JP.load()
          }
        } catch (sP) {
          this.errors++, console.error("Audio preload failed", sP)
        }
        const AP = this.nextPose;
        for (let SP = 0; SP < 3; SP++) AP[2 - SP] = yP.w.listener(PP, 0, SP), AP[5 - SP] = yP.w.forward(PP, 0, SP), AP[8 - SP] = yP.w.up(PP, 0, SP);
        0 === AP[3] && 0 === AP[4] && 0 === AP[5] && AP.set(this.posed ? this.pose.subarray(3) : MJ, 3);
        for (let SP = 0; SP < 9; SP++)
          if (!Number.isFinite(AP[SP])) return;
        const fP = this.pose;
        if (this.posed) {
          let PP = !0;
          for (let JP = 0; JP < 9 && PP; JP++) PP = AP[JP] === fP[JP];
          if (PP) return
        }
        this.listener.apply(AP) && (fP.set(AP), this.posed = !0)
      }
      playGame(PP, JP, RP, AP, fP, sP, SP) {
        const GP = qJ(PP);
        if (null === GP) return kJ.d;
        const lP = eJ(GP),
          wP = GP[1] > 1 ? GP : null;
        if (!RP) {
          const {
            howl: PP,
            id: RP
          } = this.start(lP, !1, JP, 0, 1, SP, wP);
          return this.gameSound(PP, RP, !1)
        }
        const IP = RP[0],
          gP = RP[1] + CJ,
          jP = RP[2];
        if (!Number.isFinite(IP) || !Number.isFinite(gP) || !Number.isFinite(jP)) return kJ.d;
        let vP;
        if (AP) {
          const PP = IP - AP[0],
            JP = gP - AP[1],
            RP = jP - AP[2];
          if (vP = PP * PP + JP * JP + RP * RP, vP > fP * fP) return kJ.d
        } else vP = this.earDistSq(IP, gP, jP);
        const yP = this.startSpatial(lP, JP, 0, 1, SP, IP, gP, jP, sP, vP, wP);
        return yP ? this.gameSound(yP.howl, yP.id, !0) : kJ.d
      }
      setMaster(PP, JP) {
        this.level = tJ(PP);
        const RP = JP ? this.level : 0;
        if (RP !== this.master) {
          this.master = RP;
          for (const [PP, JP] of this.live) JP.fadeMs = 0, JP.gain = JP.rel * this.master, JP.howl.volume(JP.gain, PP)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const JP of [...this.core.values()]) {
          var PP;
          null === (PP = this.live.get(JP)) || void 0 === PP || PP.howl.stop(JP)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [PP, JP] of [...this.live]) JP.howl.stop(PP), this.forget(PP);
        this.core.clear()
      }
      gameSound(PP, JP, RP) {
        const AP = {
          stop: () => (this.live.has(JP) && PP.stop(JP), AP),
          fade: (PP, RP, fP) => {
            var sP, SP;
            const GP = this.level > 0 ? RP / this.level : RP > 0 && null !== (sP = null === (SP = this.live.get(JP)) || void 0 === SP ? void 0 : SP.rel) && void 0 !== sP ? sP : 0;
            return this.fade(JP, GP, fP, !1), AP
          },
          rate: RP => {
            const fP = this.live.get(JP);
            return fP && (fP.rate = function(PP) {
              return PP > 0 && PP < 1 / 0 ? PP : 1
            }(RP), PP.rate(fP.rate, JP)), AP
          },
          getVolume: () => {
            var PP, RP;
            return (null !== (PP = null === (RP = this.live.get(JP)) || void 0 === RP ? void 0 : RP.rel) && void 0 !== PP ? PP : 0) * this.level
          },
          getRelativeVolume: () => {
            var PP, RP;
            return null !== (PP = null === (RP = this.live.get(JP)) || void 0 === RP ? void 0 : RP.rel) && void 0 !== PP ? PP : 0
          },
          setRelativeVolume: PP => (this.setRel(JP, PP), AP),
          setPannerAttr: fP => {
            if (RP && this.live.has(JP)) {
              const RP = {
                ...QJ,
                refDistance: zJ.f
              };
              for (const [PP, JP] of Object.entries(fP)) "number" !== typeof JP && "string" !== typeof JP || (RP[PP] = JP);
              PP.pannerAttr({
                coneOuterAngle: RP.coneOuterAngle
              }, JP), PP.pannerAttr(RP, JP)
            }
            return AP
          },
          setPosition: fP => (RP && this.live.has(JP) && Number.isFinite(fP[0] + fP[1] + fP[2]) && PP.pos(fP[2], fP[1], fP[0], JP), AP),
          setMuffle: RP => (this.live.has(JP) && this.listener.muffleSound(PP, JP, RP), AP)
        };
        return AP
      }
      startSpatial(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
        const gP = this.howl(PP, !0);
        let jP = null;
        if (!fP) {
          if (this.failed.has(gP)) return null;
          const RP = aJ[PP] === UJ ? null : (0, NJ.k)(hJ[PP]),
            AP = (0, NJ.g)(tJ(JP), Math.sqrt(wP), lP);
          if (jP = new bJ(RP, AP, this.now(), gP, this.voiceHost), !this.voices.admit(jP)) return null
        }
        this.loadOnFirstPlay(gP, IP, !0);
        const vP = function(PP, JP, RP, AP, fP) {
          if ("loaded" !== PP.state() || 0 !== PP._queue.length || !Number.isFinite(JP + RP + AP)) return fP();
          PP._pos = [AP, RP, JP];
          try {
            return fP()
          } finally {
            PP._pos = null
          }
        }(gP, sP, SP, GP, (() => this.start(PP, !0, JP, RP, AP, fP, IP)));
        return jP && (jP.id = vP.id, jP.direct = "loaded" === gP.state() && !gP._playLock), gP.pannerAttr({
          coneOuterAngle: 360
        }, vP.id), gP.pannerAttr({
          ...QJ,
          refDistance: lP
        }, vP.id), gP.pos(GP, SP, sP, vP.id), !fP && this.posed && (0, XJ.g)() && (0, XJ.e)(DJ[aJ[PP]], hJ[PP], sP - this.pose[2], GP - this.pose[0]), vP
      }
      aliveVoice(PP) {
        const JP = this.live.get(PP);
        if (!JP) return;
        const RP = JP.howl._soundById(PP);
        if (RP && !RP._ended) return JP;
        this.forget(PP)
      }
      earDistSq(PP, JP, RP) {
        if (!this.posed) return 0;
        const AP = PP - this.pose[2],
          fP = JP - this.pose[1],
          sP = RP - this.pose[0];
        return AP * AP + fP * fP + sP * sP
      }
      start(PP, JP, RP, AP, fP, sP, SP) {
        const GP = tJ(RP),
          lP = this.howl(PP, JP);
        this.loadOnFirstPlay(lP, SP, JP);
        const wP = lP.play(mJ.c),
          IP = GP * this.master;
        return lP.volume(IP, wP), this.live.set(wP, {
          howl: lP,
          rel: GP,
          gain: IP,
          fadeFrom: IP,
          fadeAt: 0,
          fadeMs: 0,
          rate: fP,
          handle: AP,
          spatial: JP,
          stopTimer: void 0
        }), 0 !== AP && this.core.set(AP, wP), 1 !== fP && lP.rate(fP, wP), sP && lP.loop(!0, wP), {
          howl: lP,
          id: wP
        }
      }
      loadOnFirstPlay(PP, JP, RP) {
        "unloaded" === PP.state() && (PP.load(), null !== JP && this.loadPick(JP, RP))
      }
      loadPick(PP, JP) {
        let [RP, AP] = PP;
        for (let sP = RP; sP < RP + AP; sP++) {
          var fP;
          const PP = this.howl(sP, JP);
          "unloaded" === PP.state() && "loading" !== (null === (fP = this.howls.get(EJ(sP, !JP))) || void 0 === fP ? void 0 : fP.state()) && PP.load()
        }
      }
      howl(PP, JP) {
        const RP = EJ(PP, JP);
        let AP = this.howls.get(RP);
        if (!AP) {
          const fP = this.createHowl(hJ[PP], JP);
          fP.on("end", (PP => {
            fP.loop(PP) || this.forget(PP)
          })), fP.on("stop", (PP => {
            this.forget(PP)
          })), fP.on("play", (PP => {
            this.live.has(PP) && this.started.add(PP)
          })), fP.on("loaderror", (PP => {
            if ("loaded" !== fP.state()) {
              this.failed.add(fP);
              for (const [PP, JP] of this.live) JP.howl === fP && this.forget(PP)
            } else "number" === typeof PP && this.forget(PP)
          })), this.howls.set(RP, fP), AP = fP
        }
        return AP
      }
      setRel(PP, JP) {
        const RP = this.live.get(PP);
        RP && (uJ(RP), RP.fadeMs = 0, RP.rel = tJ(JP), RP.gain = RP.rel * this.master, RP.howl.volume(RP.gain, PP))
      }
      fade(PP, JP, RP, AP) {
        const fP = this.live.get(PP);
        if (!fP) return;
        uJ(fP);
        const {
          howl: sP
        } = fP, SP = this.gainNow(fP);
        fP.rel = tJ(JP), fP.gain = fP.rel * this.master;
        const GP = RP > 0 ? Math.min(RP, 65535) : 0,
          lP = "loaded" !== sP.state() || sP._playLock,
          wP = 0 === GP || SP === fP.gain || lP && sP._queue.some((PP => "fade" === PP.event));
        fP.fadeMs = wP ? 0 : GP, wP ? sP.volume(fP.gain, PP) : (fP.fadeFrom = SP, fP.fadeAt = this.now(), sP.fade(SP, fP.gain, GP, PP)), AP && (wP ? sP.stop(PP) : fP.stopTimer = setTimeout((() => {
          fP.stopTimer = void 0, sP.stop(PP)
        }), GP))
      }
      gainNow(PP) {
        if (PP.fadeMs > 0) {
          const JP = (this.now() - PP.fadeAt) / PP.fadeMs;
          if (JP < 1) return PP.fadeFrom + (PP.gain - PP.fadeFrom) * Math.max(0, JP);
          PP.fadeMs = 0
        }
        return PP.gain
      }
      forget(PP) {
        this.started.delete(PP);
        const JP = this.live.get(PP);
        JP && (uJ(JP), this.live.delete(PP), 0 !== JP.handle && this.core.get(JP.handle) === PP && this.core.delete(JP.handle))
      }
    }

    function EJ(PP, JP) {
      return 2 * PP + (JP ? 1 : 0)
    }

    function uJ(PP) {
      void 0 !== PP.stopTimer && (clearTimeout(PP.stopTimer), PP.stopTimer = void 0)
    }
    var PR = RP(45144),
      JR = RP(43198);
    class RR {
      constructor(PP, JP, RP, AP) {
        this.key = PP, this.model = JP, this.host = AP, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.ZC = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Yy = !1, this.capacity = Math.max(1, Math.ceil(RP)), this.records = new Float32Array(this.capacity * jJ.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * yP.lc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(AP.cmd())
      }
      setOrigin(PP, JP, RP) {
        this.origin[0] = PP, this.origin[1] = JP, this.origin[2] = RP
      }
      markDirty(PP) {
        !this.Yy && PP >= 0 && PP < this.capacity && PP < yP.lc.Max && this.Ey(PP, PP + 1)
      }
      commit(PP) {
        if (this.Yy) return;
        (PP = Math.min(Math.max(Math.floor(PP), 0), this.capacity, yP.lc.Max)) > this.count && this.Ey(this.count, PP), this.count = PP;
        const {
          origin: JP,
          sentOrigin: RP,
          dirtyList: AP
        } = this, fP = this.ZC !== PP, sP = RP[0] !== JP[0] || RP[1] !== JP[1] || RP[2] !== JP[2];
        if (0 === AP.length && !fP && !sP) return;
        const SP = this.host.cmd();
        if (!SP || !this.make(SP)) return;
        const GP = AP.length,
          {
            records: lP,
            tailView: wP
          } = this;
        for (let IP = 0; IP < GP; IP++) {
          const PP = AP[IP],
            JP = PP * jJ.c,
            RP = IP * yP.lc.Bytes,
            fP = 0 !== lP[JP + jJ.f] ? yP.lc.Hidden : 0;
          wP.setUint32(RP, (PP | fP) >>> 0, !0), wP.setFloat32(RP + 4, lP[JP], !0), wP.setFloat32(RP + 8, lP[JP + 1], !0), wP.setFloat32(RP + 12, lP[JP + 2], !0)
        }
        if ((0, yP.Oe)(SP, 0, this.key, PP, JP, GP, this.tailOf(GP))) {
          for (let PP = 0; PP < GP; PP++) this.isDirty[AP[PP]] = 0;
          AP.length = 0, this.ZC = PP, RP[0] = JP[0], RP[1] = JP[1], RP[2] = JP[2]
        }
      }
      grow(PP) {
        (PP = Math.ceil(PP)) <= this.capacity || this.Yy || (this.records = (0, JR.b)(this.records, new Float32Array(PP * jJ.c)), this.isDirty = (0, JR.b)(this.isDirty, new Uint8Array(PP)), this.tail = new Uint8Array(PP * yP.lc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = PP)
      }
      dispose() {
        this.Yy || (this.Yy = !0, this.host.Yy(this, this.made ? this.key : null))
      }
      make(PP) {
        if (!this.made && PP) {
          const {
            item: JP,
            scale: RP,
            yaw: AP
          } = this.model;
          this.made = (0, yP.Te)(PP, 0, this.key, JP, RP, AP)
        }
        return this.made
      }
      tailOf(PP) {
        const JP = PP * yP.lc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === JP || (this.tailCut = this.tail.subarray(0, JP)), this.tailCut
      }
      Ey(PP, JP) {
        const {
          dirtyList: RP,
          isDirty: AP
        } = this;
        for (let fP = PP; fP < JP; fP++) 0 === AP[fP] && (AP[fP] = 1, RP.push(fP))
      }
    }
    var AR = RP(762),
      fR = RP(46403);
    const sR = new TextEncoder,
      SR = new Uint8Array(0),
      GR = [0, 0, 0];
    class lR {
      constructor(PP, JP) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: PP,
          serverId: JP,
          owes: PP => {
            this.owing.add(PP)
          },
          settled: (PP, JP) => {
            this.owing.delete(PP), JP && this.live.delete(PP)
          }
        }
      }
      create(PP, JP) {
        return RP = PP, AR.m.includes(RP) ? this.add({
          lifeform: IP.f.indexOf(PP)
        }, JP) : null;
        var RP
      }
      createCosmetic(PP, JP) {
        const RP = fR.COSMETIC_MODEL_KEYS.get(PP);
        return void 0 === RP ? null : this.add({
          attachment: RP
        }, JP)
      }
      add(PP, JP) {
        const RP = new wR(++this.keys, PP, JP, this.host);
        return this.live.add(RP), RP
      }
      disposeAll() {
        for (const PP of [...this.live]) PP.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const PP = this.host.cmd();
        for (const JP of this.owing)
          if (!JP.sync(PP)) return
      }
    }
    class wR {
      constructor(PP, JP, RP, AP) {
        this.key = PP, this.source = JP, this.scale = RP, this.host = AP, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = SR, this.perch = null, this.owed = 1, this.Yy = !1, this.sync()
      }
      setPose(PP, JP) {
        this.Yy || (this.feet[0] = PP[0], this.feet[1] = PP[1], this.feet[2] = PP[2], this.yaw = JP, this.owed |= 2, this.sync())
      }
      setVisible(PP) {
        this.Yy || PP === this.visible || (this.visible = PP, this.owed |= 4, this.sync())
      }
      setClip(PP) {
        this.Yy || PP === this.clip || (this.clip = PP, this.clipBytes = null === PP ? SR : sR.encode(PP), this.owed |= 16, this.sync())
      }
      setPerch(PP) {
        this.Yy || (this.perch = PP, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Yy || (this.Yy = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(PP) ? (this.host.settled(this, this.Yy), !0) : (this.host.owes(this), !1)
      }
      write(PP) {
        if (!PP) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, yP._e)(PP, 0, this.key, this.source.lifeform, this.scale) : (0, yP.we)(PP, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: JP,
          perch: RP
        } = this, AP = (2 & JP ? yP.Tc.Pose : 0) | (4 & JP ? yP.Tc.Visible : 0) | (16 & JP ? yP.Tc.Clip : 0) | (32 & JP ? yP.Tc.Perch : 0);
        if (0 !== AP) {
          var fP, sP;
          if (!(0, yP.Ye)(PP, 0, this.key, AP, this.visible ? 1 : 0, RP ? 1 : 0, this.feet, this.yaw, RP ? this.host.serverId(RP.vP) : 0, null !== (fP = null === RP || void 0 === RP ? void 0 : RP.offset) && void 0 !== fP ? fP : GR, null !== (sP = null === RP || void 0 === RP ? void 0 : RP.yaw) && void 0 !== sP ? sP : 0, 16 & JP ? this.clipBytes : SR)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, yP.Ve)(PP, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var IR = RP(45374);

    function gR(PP, JP, RP, AP) {
      return (0, IR.e)(), (0, yP.Mf)(PP, JP, RP, AP)
    }
    var jR = RP(45128),
      vR = RP(45387);
    const yR = [0, 0, 0],
      zR = [0, 0, 0],
      pR = [0, 0, 0],
      xR = [0, 0, 0],
      LR = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      HR = [0, 0, 0],
      ZR = [0, 0],
      nR = [1, 1, 1],
      DR = 1 / 3;
    const TR = vJ.e;

    function hR(PP) {
      const JP = vJ.d[PP],
        RP = JP && vJ.e[JP.mainMultiblock];
      return RP && {
        main: RP,
        x: JP.compX,
        y: JP.compY,
        z: JP.compZ
      }
    }

    function aR(PP) {
      if (null === PP || void 0 === PP) return yP.Yc;
      const JP = +PP;
      return Number.isInteger(JP) && JP >= -2147483648 && JP <= 2147483647 && String(JP) === String(PP) ? JP : yP.Yc
    }

    function YR(PP, JP, RP) {
      return (0, yP.Tf)(PP, 0, JP, null !== RP && void 0 !== RP ? RP : Number.NaN)
    }
    class iR {
      constructor(PP) {
        this.deps = PP, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new lR((() => this.deps.cmd()), aR), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new LJ.d((PP => {
          const JP = this.deps.sendCmd();
          null !== JP && gR(JP, 0, jR.e.GameCodeMessage, (0, eP.i)((0, jR.A)(PP)))
        }), (() => this.deps.connectionSuspended()), LJ.g), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Yy: (PP, JP) => {
            this.livePools.delete(PP), null !== JP && (this.owedFrees.push(JP), this.flushOwed())
          }
        }, this.api = PP.api, this.live = PP.live, this.chunks = PP.chunks, this.items = PP.items, this.tables = PP.tables
      }
      isLocal(PP) {
        return null !== PP && void 0 !== PP && +PP === this.api.localId
      }
      assertLocal(PP, JP) {
        if (!this.isLocal(PP)) throw new Error(`Attempted to ${JP} for a player that is not the local player`)
      }
      YH(PP) {
        const JP = this.api.YH(PP);
        if (!JP) throw new Error(`Entity ${PP} has no replicated position`);
        return JP
      }
      checkValid(PP) {
        return !!this.deps.isSessionLive() && (null === PP || void 0 === PP || this.api.checkValid(PP))
      }
      isAlive(PP) {
        return !1 !== this.api.isAlive(PP)
      }
      getItemStat(PP, JP, RP) {
        return this.isLocal(PP) || null !== PP && "Player" === this.api.getEntityType(PP) ? this.tables.getItemStat(JP, RP) : this.tables.getDefaultItemStat(JP, RP)
      }
      getClientOption(PP, JP) {
        return this.assertLocal(PP, "get a client option"), this.tables.getClientOption(JP)
      }
      openShop(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(PP, "open shop"), SP.m.lg("showShopFromServer", {
          toggle: JP,
          rJ: RP
        }, !0)
      }
      sendMessage(PP, JP, RP) {
        this.assertLocal(PP, "send a message");
        const AP = "string" === typeof JP ? [{
          str: JP,
          style: RP
        }] : JP;
        SP.m.lg("chat", {
          content: AP
        }, !0)
      }
      getEntityType(PP) {
        return this.api.getEntityType(PP)
      }
      getEntityName(PP) {
        const JP = aR(PP);
        return JP === yP.Yc ? void 0 : (0, PR.l)(this.api, JP)
      }
      hasEffect(PP, JP) {
        const RP = aR(PP);
        return RP !== yP.Yc && (0, PR.h)(this.api, RP, JP)
      }
      getMetaInfo(PP) {
        return this.tables.getMetaInfo(PP)
      }
      getPlayerDbId(PP) {
        return this.assertLocal(PP, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(PP, JP, RP) {
        if (!this.chunks.dataCleared(PP, JP, RP)) return (0, PR.e)(this.api, PP, JP, RP)
      }
      Vp(PP, JP, RP, AP) {
        this.setBlockId(PP, JP, RP, this.tables.getItemId(AP))
      }
      setOtherEntitySetting(PP, JP, RP, AP) {
        if (!this.isLocal(PP)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(yP.id, RP)) throw new Error(`Unknown other-entity setting ${RP}`);
        const fP = yP.id[RP],
          sP = aR(JP);
        if (sP === yP.Yc || !this.deps.beforeWrite()) return;
        const SP = (0, eP.i)(AP);
        if (SP.length > 16384) throw new Error(`The other-entity setting ${RP}'s value is over 16384 bytes`);
        const GP = this.api.memoryView(Uint8Array, this.api.scratch(), SP.length, "set_other_entity_setting's value");
        GP && (GP.set(SP), this.api.queries.setOtherEntitySetting(sP, fP, SP.length))
      }
      getPositionView(PP) {
        return this.live.position(+PP)
      }
      readDrawnPosition(PP, JP) {
        return this.api.readDrawnPosition(aR(PP), JP)
      }
      getDrawnHeading(PP) {
        const JP = this.drawnEntity(PP);
        if (!JP) return null;
        if (1 === yP.ob.headingIsDrawn(JP, 0)) return yP.ob.heading(JP, 0);
        const RP = this.api.apiView;
        return this.isLocal(PP) && 0 === (yP.t.playerFlags(RP, 0) & yP.Gd.FreeCam) ? yP.t.heading(RP, 0) : null
      }
      getDrawnEyeHeight(PP) {
        const JP = this.drawnEntity(PP),
          RP = JP ? yP.ob.eyeHeight(JP, 0) : 0;
        return RP > 0 ? RP : null
      }
      isArmourPartWorn(PP, JP) {
        const RP = this.drawnEntity(PP);
        return null !== RP && 0 !== (yP.ob.armourWorn(RP, 0) & 1 << IP.c.indexOf(JP))
      }
      drawnEntity(PP) {
        const JP = aR(PP);
        return JP === yP.Yc || this.api.queries.directorEntity(JP) < yP.ob.BYTES ? null : this.api.scratchData(yP.ob.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(PP) {
        const JP = aR(PP);
        return JP !== yP.Yc && 1 === this.api.queries.entityDrawn(JP)
      }
      getPlayerIds() {
        return vR.i.ids()
      }
      getPlayerCosmetics(PP) {
        var JP;
        return null !== (JP = (0, vR.m)(PP)) && void 0 !== JP ? JP : null
      }
      getLocalPlayerMovement() {
        const PP = yP.t.playerFlags(this.api.apiView, 0);
        return 0 === (PP & yP.Gd.Replay) && this.api.readDrawnPosition(this.api.localId, pR) ? {
          onGround: 0 !== (PP & yP.Gd.OnGround),
          jumpHeld: 0 !== (PP & yP.Gd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, yJ.z)(this.deps.localPhysicsType())
      }
      hsP(PP) {
        return this.isLocal(PP) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var PP, JP;
        return "Gun" === (null === (PP = this.aliveHeld()) || void 0 === PP || null === (JP = PP.typeObj) || void 0 === JP ? void 0 : JP.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var PP, JP;
        const RP = (0, pJ.c)(AP.e.get("crosshairGameView"), AP.e.get("crosshairShownOverride"));
        if (null !== RP) return RP;
        const fP = null === (PP = this.aliveHeld()) || void 0 === PP ? void 0 : PP.typeObj,
          sP = "Gun" === (null === fP || void 0 === fP ? void 0 : fP.type),
          SP = sP || !0 === (null === fP || void 0 === fP ? void 0 : fP.showsAimingUi),
          GP = 0 === (yP.t.playerFlags(this.api.apiView, 0) & yP.Gd.ZoomFirstPerson),
          lP = null !== (JP = this.tables.getClientOption("gunshotOrigin")) && void 0 !== JP ? JP : null;
        return (0, pJ.h)({
          gun: sP,
          aimable: SP
        }, GP, (0, xJ.e)(), lP)
      }
      setCrosshairShown(PP) {
        AP.e.set({
          crosshairShownOverride: PP
        })
      }
      getInventoryFreeSlotCount(PP) {
        return this.isLocal(PP) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(PP) {
        return this.isLocal(PP) ? this.items.selectedSlot : null
      }
      getItemSlot(PP, JP) {
        return this.isLocal(PP) ? this.items.slot(JP) : null
      }
      swapInventorySlots(PP, JP) {
        return this.items.swap(PP, JP)
      }
      isPlayerCrouching(PP) {
        if (this.isLocal(PP)) return 0 !== (yP.t.playerFlags(this.api.apiView, 0) & yP.Gd.Crouching);
        const JP = aR(PP);
        return JP !== yP.Yc && 1 === this.api.queries.entityCrouching(JP)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (yP.t.playerFlags(this.api.apiView, 0) & yP.Gd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.AfP()
      }
      getActionRay() {
        const PP = this.api.apiView;
        for (let JP = 0; JP < 3; JP++) LR.origin[JP] = yP.t.ZfP(PP, 0, JP), LR.direction[JP] = yP.t.actionDir(PP, 0, JP);
        return LR
      }
      canModifyBlockAt(PP, JP, RP) {
        return 1 === this.api.queries.canModify(PP, JP, RP)
      }
      isSolidToPlayerBlockId(PP) {
        return this.tables.isSolidBlockId(PP) && !this.chunks.isWalkThrough(PP)
      }
      blockNameToBlockId(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(PP, JP)
      }
      blockIdToBlockName(PP) {
        return this.tables.nameOfId(PP)
      }
      CfP(PP, JP, RP, AP, fP) {
        return 1 === this.api.queries.terrainBlocked(AP, PP, JP, RP, aR(null !== fP && void 0 !== fP ? fP : null))
      }
      getChunkVersion(PP, JP, RP) {
        return this.chunks.version(PP, JP, RP)
      }
      scanBlocks(PP, JP, RP, AP, fP, sP, SP, GP) {
        return this.chunks.scan(PP, JP, RP, AP, fP, sP, SP, GP)
      }
      readColumnTops(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        this.chunks.columnTops(PP, JP, RP, AP, fP, sP, SP, GP, lP)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(PP, JP, RP) {
        return this.chunks.isLoaded(PP, JP, RP)
      }
      getBlockId(PP, JP, RP) {
        return this.chunks.lG(PP, JP, RP)
      }
      playSound(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(PP)) return null;
        const SP = this.playSoundFrom(JP, RP, fP, sP);
        return 1 === AP ? SP : SP.rate(AP)
      }
      preloadSounds(PP) {
        var JP, RP;
        null === (JP = (RP = this.deps).preloadSounds) || void 0 === JP || JP.call(RP, PP)
      }
      prepareSoundMuffle(PP) {
        (0, ZJ.e)(PP)
      }
      playSoundFrom(PP, JP, RP, AP) {
        var fP, sP;
        const SP = this.deps.playSound;
        if (!SP) return kJ.d;
        const GP = null === RP || void 0 === RP ? void 0 : RP.aJ,
          lP = null !== (fP = null === RP || void 0 === RP ? void 0 : RP.maxHearDist) && void 0 !== fP ? fP : zJ.c,
          wP = null !== (sP = null === RP || void 0 === RP ? void 0 : RP.refDistance) && void 0 !== sP ? sP : zJ.f;
        let IP = null;
        if (Array.isArray(GP)) yR[0] = GP[0], yR[1] = GP[1], yR[2] = GP[2], IP = yR;
        else if (void 0 !== GP && null !== GP) {
          const PP = aR(GP);
          if (!this.api.isLocal(PP)) {
            if (!this.api.readPosition(PP, yR)) return kJ.d;
            IP = yR
          }
        }
        return SP(PP, JP, IP, IP && this.ear(), lP, wP, AP)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, zR)) zR[1] += CJ;
        else {
          const PP = this.api.apiView;
          if (0 === yP.t.viewProj(PP, 0, 3) && 0 === yP.t.viewProj(PP, 0, 7) && 0 === yP.t.viewProj(PP, 0, 11)) return null;
          for (let JP = 0; JP < 3; JP++) zR[JP] = yP.t.eye(PP, 0, JP)
        }
        return Number.isFinite(zR[0] + zR[1] + zR[2]) ? zR : null
      }
      setBlockId(PP, JP, RP, AP) {
        if (!Number.isInteger(AP) || AP < 0 || AP > 65535) throw new Error(`Invalid block id ${AP}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(PP, JP, RP)) return;
        const fP = Math.floor(PP),
          sP = Math.floor(JP),
          SP = Math.floor(RP),
          GP = this.predictedCells(fP, sP, SP, AP);
        if (1 === this.api.queries.Vp(fP, sP, SP, AP)) {
          for (let PP = 0; PP < GP.length; PP += 5) this.chunks.setOverlay(GP[PP], GP[PP + 1], GP[PP + 2], GP[PP + 3], 1 === GP[PP + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(PP, JP) {
        return this.deps.particles.create(PP, JP)
      }
      playParticleEffect(PP) {
        this.deps.particles.playEffect(PP)
      }
      burstParticlePreset(PP, JP, RP) {
        this.deps.particles.burstPreset(PP, JP, RP)
      }
      createGameMesh(PP, JP, RP) {
        const AP = ++this.meshKeys,
          fP = this.deps.cmd();
        if (!fP) return AP;
        const {
          look: sP,
          colour: SP
        } = function(PP) {
          switch (PP.kind) {
            case void 0:
            case "flatEmissive":
              return PP.onTop ? {
                look: yP.Ub.FlatOnTop,
                colour: [...PP.rgb, PP.alpha]
              } : PP.opaque ? {
                look: yP.Ub.FlatOpaque,
                colour: [...PP.rgb, 1]
              } : {
                look: yP.Ub.Flat,
                colour: [...PP.rgb, PP.alpha]
              };
            case "chevronPath":
              return {
                look: yP.Ub.Chevrons, colour: [...(0, HJ.c)(PP.colour), PP.alpha]
              };
            case "furnaceFire":
              return {
                look: yP.Ub.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(JP), GP = Math.floor(PP.positions.length / 3), lP = function(PP, JP) {
          const RP = Math.floor(PP.positions.length / 3),
            AP = PP.indices.length,
            fP = RP * (JP ? 5 : 3),
            sP = new Uint8Array(4 * (fP + AP)),
            SP = new DataView(sP.buffer);
          for (let wP = 0; wP < 3 * RP; wP++) SP.setFloat32(4 * wP, PP.positions[wP], !0);
          if (JP) {
            var GP;
            const JP = null !== (GP = PP.uvs) && void 0 !== GP ? GP : [];
            for (let PP = 0; PP < 2 * RP; PP++) {
              var lP;
              SP.setFloat32(4 * (3 * RP + PP), null !== (lP = JP[PP]) && void 0 !== lP ? lP : 0, !0)
            }
          }
          for (let wP = 0; wP < AP; wP++) SP.setUint32(4 * (fP + wP), PP.indices[wP], !0);
          return sP
        }(PP, (0, jJ.h)(JP));
        return (0, yP.Ge)(fP, 0, AP, sP, SP, RP, GP, PP.indices.length, lP) && this.liveMeshes.add(AP), AP
      }
      setGameMesh(PP, JP) {
        var RP;
        const AP = this.deps.cmd();
        if (!AP) return;
        let fP = 0;
        JP.anchor && (fP |= yP.Vb.Anchor, HR[0] = JP.anchor[0], HR[1] = JP.anchor[1], HR[2] = JP.anchor[2]), void 0 !== JP.visible && (fP |= yP.Vb.Visible), JP.uvOffset && (fP |= yP.Vb.UvOffset, ZR[0] = JP.uvOffset[0], ZR[1] = JP.uvOffset[1]);
        const sP = null !== (RP = JP.visibility) && void 0 !== RP ? RP : 1;
        void 0 !== JP.visibility && (fP |= yP.Vb.Visibility), JP.scale && (fP |= yP.Vb.Scale, nR[0] = JP.scale[0], nR[1] = JP.scale[1], nR[2] = JP.scale[2]), 0 !== fP && (0, yP.Je)(AP, 0, PP, fP, JP.visible ? 1 : 0, HR, ZR, sP, nR)
      }
      disposeGameMesh(PP) {
        const JP = this.deps.cmd();
        JP && !(0, yP.He)(JP, 0, PP) || this.liveMeshes.delete(PP)
      }
      hasPackModel(PP) {
        var JP, RP, AP;
        return null !== (JP = null === (RP = (AP = this.deps).hasPackModel) || void 0 === RP ? void 0 : RP.call(AP, PP)) && void 0 !== JP && JP
      }
      disposeGameOutput() {
        const PP = PP => {
          try {
            PP()
          } catch (JP) {
            console.error("Error freeing client game output", JP)
          }
        };
        for (const JP of [...this.liveMeshes]) PP((() => {
          this.disposeGameMesh(JP)
        }));
        for (const JP of [...this.livePools]) PP((() => {
          JP.dispose()
        }));
        PP((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), PP((() => {
          this.setGroundArrowStyle(null)
        })), PP((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), PP((() => {
          this.setCrosshairShown(null)
        })), PP((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), PP((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(PP, JP) {
        const RP = this.tables.idOf(PP.item);
        if (void 0 === RP) return null;
        const AP = new RR(++this.poolKeys, {
          item: RP,
          scale: PP.scale,
          yaw: PP.yaw
        }, JP, this.poolHost);
        return this.livePools.add(AP), AP
      }
      createMobModel(PP, JP) {
        return this.mobModels.create(PP, JP)
      }
      createCosmeticModel(PP, JP) {
        return this.mobModels.createCosmetic(PP, JP)
      }
      setRouteChevrons(PP) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !PP || 0 === PP.cells.length) return;
        const JP = `${PP.colour} ${PP.alpha}`;
        JP !== this.routeLook && (this.routeLook = JP, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(PP) {
          const [JP, RP, AP] = PP[0].pos, fP = [], sP = [], SP = [];
          return PP.forEach(((PP, GP) => {
            let {
              pos: lP,
              way: [wP, IP]
            } = PP;
            const gP = lP[0] - JP + .5,
              jP = lP[1] - RP + .04,
              vP = lP[2] - AP + .5,
              [yP, zP] = [.35 * -IP, .35 * wP],
              [pP, xP] = [GP * DR, (GP + 1) * DR],
              LP = fP.length / 3;
            fP.push(gP - .5 * wP + yP, jP, vP - .5 * IP + zP), fP.push(gP - .5 * wP - yP, jP, vP - .5 * IP - zP), fP.push(gP + .5 * wP + yP, jP, vP + .5 * IP + zP), fP.push(gP + .5 * wP - yP, jP, vP + .5 * IP - zP), sP.push(0, pP, 1, pP, 0, xP, 1, xP), SP.push(LP, LP + 1, LP + 2, LP + 1, LP + 3, LP + 2)
          })), {
            positions: fP,
            uvs: sP,
            indices: SP
          }
        }(PP.cells), {
          kind: "chevronPath",
          colour: PP.colour,
          alpha: PP.alpha
        }, PP.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(PP) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(PP, 250) / 1e3 * 1.2 * DR) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(PP) {
        this.pendingStyle = PP, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const PP = this.owedFrees;
        if (0 === PP.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const JP = this.deps.cmd();
        if (!JP) return PP.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let RP = 0;
        for (; RP < PP.length && (0, yP.Qe)(JP, 0, PP[RP]);) RP++;
        PP.splice(0, RP);
        const AP = this.pendingStyle;
        if (void 0 !== AP) {
          (AP ? (0, yP.Wf)(JP, 0, AP.width, AP.alpha, 1, AP.endAtSolidFace ? 1 : 0) : (0, yP.Wf)(JP, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const fP = this.pendingFar;
        void 0 !== fP && (0, yP.Qf)(JP, 0, null !== fP && void 0 !== fP ? fP : 0, null === fP ? 1 : 0) && (this.pendingFar = void 0);
        const sP = this.pendingTurn;
        void 0 !== sP && (0, yP.qe)(JP, 0, sP.direction, sP.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(PP, JP) {
        const RP = this.deps.cmd(),
          AP = aR(PP);
        RP && AP !== yP.Yc && (0, yP.cg)(RP, 0, AP, JP)
      }
      setFacingTolerance(PP, JP) {
        const RP = this.deps.cmd(),
          AP = aR(PP);
        RP && AP !== yP.Yc && YR(RP, AP, JP)
      }
      forEachEntity(PP) {
        const {
          api: JP
        } = this;
        for (let RP = 0; RP < JP.idStr.length; RP++) {
          const AP = JP.idStr[RP];
          null === AP || nP(JP.kinds[RP]) || PP(AP)
        }
      }
      getEntityInfo(PP) {
        return this.deps.entityInfo.get(PP)
      }
      isEntityInteractable(PP) {
        const JP = aR(PP);
        return JP !== yP.Yc && 1 === this.api.queries.entityInteractable(JP)
      }
      isLocalPlayer(PP) {
        return this.isLocal(PP)
      }
      getLineOwner(PP) {
        var JP;
        const RP = null === (JP = this.deps.entityInfo.get(PP)) || void 0 === JP ? void 0 : JP.meshOpts;
        if (!RP) return null;
        try {
          const {
            lineToEId: PP
          } = JSON.parse(RP);
          return null !== PP && void 0 !== PP ? PP : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const PP = this.api.apiView;
        return xR[0] = yP.t.eye(PP, 0, 0), xR[1] = yP.t.eye(PP, 0, 1), xR[2] = yP.t.eye(PP, 0, 2), xR
      }
      getCameraFar() {
        return yP.t.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(PP) {
        null !== PP && (this.farSet = !0), this.pendingFar = PP, this.flushOwed()
      }
      turnCamera(PP, JP) {
        this.writeTurn({
          direction: [PP[0], PP[1], PP[2]],
          ms: JP
        })
      }
      writeTurn(PP) {
        const JP = this.deps.cmd();
        this.pendingTurn = JP && !(0, yP.qe)(JP, 0, PP.direction, PP.ms) ? PP : void 0
      }
      clearPickupDelay(PP) {
        const JP = this.deps.cmd(),
          RP = aR(PP);
        JP && RP !== yP.Yc && (0, yP.re)(JP, 0, RP)
      }
      sendChat(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const RP = this.deps.sendCmd();
        return null !== RP && gR(RP, 0, jR.e.Chat, (0, eP.i)((0, jR.o)({
          GI: PP,
          lI: JP
        })))
      }
      sendMessageToServer(PP, JP) {
        this.gameMessages.push(PP, JP)
      }
      predictedCells(PP, JP, RP, AP) {
        const fP = this.chunks,
          sP = [],
          SP = (PP, JP, RP, AP, fP) => {
            sP.push(PP, JP, RP, AP, this.tables.blockRootId(fP) === this.tables.blockRootId(AP) ? 0 : 1)
          },
          GP = fP.lG(PP, JP, RP),
          lP = hR(GP);
        if (lP) {
          const [AP, sP, wP] = [PP - lP.x, JP - lP.y, RP - lP.z], IP = TR[fP.lG(AP, sP, wP)], gP = null === IP || void 0 === IP ? void 0 : IP.positions.some((PP => PP.id === GP && PP.x === lP.x && PP.y === lP.y && PP.z === lP.z));
          for (const PP of (gP && IP ? IP : lP.main).positions) fP.lG(AP + PP.x, sP + PP.y, wP + PP.z) === PP.id && SP(AP + PP.x, sP + PP.y, wP + PP.z, 0, PP.id)
        }
        const wP = hR(AP);
        if (wP)
          for (const gP of wP.main.positions) {
            const [AP, sP, GP] = [PP + gP.x - wP.x, JP + gP.y - wP.y, RP + gP.z - wP.z];
            SP(AP, sP, GP, gP.id, fP.lG(AP, sP, GP))
          } else SP(PP, JP, RP, AP, GP);
        const IP = this.tables;
        if ((0 !== IP.attachedTopOf(GP) || 0 !== IP.attachedTopOf(AP)) && fP.isLoaded(PP, JP + 1, RP)) {
          let lP = fP.lG(PP, JP + 1, RP);
          for (let AP = 0; AP < sP.length; AP += 5) sP[AP] === PP && sP[AP + 1] === JP + 1 && sP[AP + 2] === RP && (lP = sP[AP + 3]);
          const wP = this.attachedTopWrite(GP, AP, lP);
          void 0 !== wP && SP(PP, JP + 1, RP, wP, lP)
        }
        return sP
      }
      attachedTopWrite(PP, JP, RP) {
        const AP = this.tables,
          fP = AP.attachedTopOf(PP),
          sP = AP.attachedTopOf(JP),
          SP = 0 !== fP && 0 !== RP && AP.blockRootId(RP) === AP.blockRootId(fP);
        return 0 !== fP && 0 !== sP && AP.blockRootId(PP) === AP.blockRootId(JP) ? SP && RP !== sP ? sP : void 0 : 0 === sP || !SP && 0 !== RP ? SP ? 0 : void 0 : sP
      }
    }
    const WR = yP.gc + yP.kc * yP.rc.BYTES,
      mR = 2147483647,
      OR = new TextDecoder,
      rR = new TextEncoder,
      XR = Object.freeze({
        dI: 0,
        gG: null,
        amountAddedToSlot: 0
      }),
      oR = new Proxy({}, {
        get: () => () => yP.gd
      });

    function NR(PP) {
      return Number.isInteger(PP) && PP >= 0 && PP <= 65535
    }

    function cR(PP) {
      return Number.isInteger(PP) && PP >= 0 && PP <= 4294967295
    }
    class FR {
      constructor(PP) {
        this.deps = PP, this.Ks = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(yP.kc), this.ids = new Uint16Array(yP.kc), this.amounts = new Uint16Array(yP.kc), this.attrRead = new Float64Array(yP.kc).fill(-1), this.stale = new Uint16Array(yP.kc), this.staleVersion = new Uint32Array(yP.kc), this.instances = new Uint32Array(yP.kc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(PP) {
        var JP;
        return Number.isInteger(PP) && PP >= 0 && PP < this.len && 0 !== this.ids[PP] && null !== (JP = this.facades[PP]) && void 0 !== JP ? JP : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const PP = [];
        for (let JP = 0; JP < Math.min(yP.nd, this.len); JP++) PP.push(this.slot(JP));
        return PP
      }
      freeSlots() {
        let PP = 0;
        for (let JP = 0; JP < Math.min(yP.nd - yP.i, this.len); JP++) 0 === this.ids[JP] && PP++;
        return PP
      }
      amountOf(PP) {
        let JP = 0;
        for (let AP = 0; AP < Math.min(yP.nd, this.len); AP++) {
          const fP = this.slot(AP);
          var RP;
          if ((null === fP || void 0 === fP ? void 0 : fP.name) === PP) JP += null !== (RP = fP.amount) && void 0 !== RP ? RP : 1
        }
        return JP
      }
      instance(PP) {
        var JP;
        return null !== (JP = this.instances[PP]) && void 0 !== JP ? JP : 0
      }
      watch(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      touch() {
        this.version++
      }
      flush(PP) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const RP of [...this.listeners]) try {
            RP()
          } catch (JP) {
            PP(JP)
          }
        }
      }
      chestOpened(PP, JP, RP) {
        this.Ks[0] = PP, this.Ks[1] = JP, this.Ks[2] = RP, this.version++
      }
      refresh() {
        const PP = this.deps.api.apiView,
          JP = yP.t.inventoryViewPtr(PP, 0),
          RP = yP.t.inventoryVersion(PP, 0),
          AP = yP.t.selectedSlot(PP, 0);
        AP !== this.selected && (this.selected = AP, this.version++);
        const fP = yP.t.slotIcon(PP, 0);
        if (fP !== this.slotIconId && (this.slotIconId = fP, this.iconChanged = !0), JP === this.viewPtr && RP === this.viewVersion) return;
        this.viewPtr = JP, this.viewVersion = RP;
        const sP = this.deps.api.memoryData(JP, WR, 4, "the inventory view"),
          SP = sP ? Math.min(sP.getUint32(0, !0), yP.kc) : 0;
        SP !== this.len && (this.len = SP, this.version++);
        let GP = 0;
        for (let lP = 0; lP < yP.kc; lP++) {
          const PP = yP.gc + lP * yP.rc.BYTES,
            JP = null !== sP && lP < SP ? yP.rc.item(sP, PP) : 0;
          if (0 === JP || null === sP) {
            0 !== this.ids[lP] && (this.ids[lP] = 0, this.attrRead[lP] = -1, this.instances[lP]++, this.version++);
            continue
          }
          const RP = yP.rc.amount(sP, PP),
            AP = yP.rc.attrVersion(sP, PP);
          JP === this.ids[lP] && RP === this.amounts[lP] || this.fill(lP, JP, RP), AP !== this.attrRead[lP] && (this.stale[GP] = lP, this.staleVersion[GP] = AP, GP++)
        }
        GP > 0 && this.fetchAttributes(GP)
      }
      fill(PP, JP, RP) {
        const {
          tables: AP
        } = this.deps, fP = JP !== this.ids[PP];
        let sP = this.facades[PP];
        sP || (sP = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[PP] = sP), fP && (sP.name = AP.nameOfId(JP), sP.typeObj = AP.itemType(JP), sP.attributes = {
          customAttributes: {}
        }, this.attrRead[PP] = -1, this.instances[PP]++), sP.amount = 0 === RP ? null : RP, this.ids[PP] = JP, this.amounts[PP] = RP, this.version++
      }
      fetchAttributes(PP) {
        const {
          api: JP,
          onError: RP
        } = this.deps, AP = JP.memoryView(Uint16Array, JP.scratch(), PP, "item_attributes_batch's slots");
        if (!AP) return void this.markRead(PP);
        AP.set(this.stale.subarray(0, PP));
        const fP = JP.queries.itemAttributesBatch(PP),
          sP = 4294967295 === fP ? null : JP.memoryData(JP.scratch(), fP, 4, "item_attributes_batch's answer");
        if (!sP) return void this.markRead(PP);
        const SP = new Uint8Array(sP.buffer, sP.byteOffset, fP);
        for (let lP = 0; lP + 8 <= fP;) {
          const PP = sP.getUint16(lP, !0),
            JP = sP.getUint32(lP + 4, !0),
            AP = SP.subarray(lP + 8, lP + 8 + JP);
          lP += 8 + (0, jP.ve)(JP);
          const fP = this.facades[PP];
          if (fP && 0 !== this.ids[PP] && 0 !== JP) {
            try {
              fP.attributes = JSON.parse(OR.decode(AP))
            } catch (GP) {
              RP(GP)
            }
            this.version++
          }
        }
        this.markRead(PP)
      }
      markRead(PP) {
        for (let JP = 0; JP < PP; JP++) this.attrRead[this.stale[JP]] = this.staleVersion[JP]
      }
      swap(PP, JP) {
        return NR(PP) && NR(JP) && this.settle(this.queries().invSwap(PP, JP))
      }
      move(PP, JP, RP) {
        return NR(PP) && NR(JP) && cR(RP) && this.settle(this.queries().invMove(PP, JP, RP))
      }
      quickMove(PP, JP, RP, AP) {
        var fP, sP;
        if (!NR(PP) || !NR(JP) || !NR(RP) || null !== AP && !cR(AP)) return null;
        const SP = this.queries().invQuickMove(PP, JP, RP, null === AP ? -1 : Math.min(AP, mR)),
          GP = SP === yP.gd ? yP.Gb : null !== (fP = null === (sP = this.extras()) || void 0 === sP ? void 0 : sP[1]) && void 0 !== fP ? fP : yP.Gb;
        return this.settle(SP), GP === yP.Gb ? null : GP
      }
      remove(PP, JP, RP) {
        return NR(PP) && cR(JP) && this.settle(this.queries().invRemove(PP, JP, RP ? 1 : 0))
      }
      selectSlot(PP) {
        return NR(PP) && this.settle(this.queries().selectSlot(PP))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(PP, JP, RP) {
        if (!NR(PP) || !Number.isInteger(JP)) return !1;
        const [AP, fP, sP] = RP;
        return this.settle(this.queries().invEnchant(PP, JP, Math.floor(AP), Math.floor(fP), Math.floor(sP)))
      }
      craft(PP, JP, RP) {
        let AP;
        try {
          AP = this.deps.tables.getItemId(PP)
        } catch {
          return XR
        }
        if (!NR(JP) || null !== RP && (Number.isNaN(RP) || RP < 0)) return XR;
        const fP = null === RP || RP > mR ? -1 : Math.floor(RP),
          sP = this.queries().craft(AP, JP, fP);
        let SP = XR;
        const GP = sP === yP.gd ? null : this.extras();
        if (GP) {
          const [PP, JP, RP] = GP;
          SP = {
            dI: PP,
            gG: JP === yP.Gb ? null : JP,
            amountAddedToSlot: RP
          }
        }
        return this.settle(sP), SP
      }
      salvage(PP, JP, RP) {
        let AP;
        try {
          AP = this.deps.tables.getItemId(JP)
        } catch {
          return !1
        }
        return NR(PP) && Number.isInteger(RP) && this.settle(this.queries().salvage(PP, AP, Math.max(Math.min(RP, mR), -mR)))
      }
      craftingView(PP, JP, RP) {
        var AP;
        if (this.stopped) return null;
        const {
          api: fP,
          onError: sP
        } = this.deps, SP = PP ? rR.encode(PP) : null;
        if (null !== SP) {
          if (SP.length > 1024) return sP(new Error(`The crafting station ${PP}'s name is over 1024 bytes`)), null;
          const JP = fP.memoryView(Uint8Array, fP.scratch(), SP.length, "crafting_view's station");
          if (!JP) return null;
          JP.set(SP)
        }
        const GP = NR(JP) && NR(RP),
          lP = fP.queries.craftingView(null !== (AP = null === SP || void 0 === SP ? void 0 : SP.length) && void 0 !== AP ? AP : 0, GP ? JP : 0, GP ? RP : 0);
        return lP < yP.fb.BYTES ? (fP.reportCorruption(`crafting_view's answer of ${lP} bytes`), null) : fP.memoryData(fP.scratch(), lP, 1, "crafting_view's answer")
      }
      queries() {
        var PP, JP;
        return !1 === (null === (PP = (JP = this.deps).beforeOp) || void 0 === PP ? void 0 : PP.call(JP)) ? (this.stopped = !0, oR) : this.deps.api.queries
      }
      extras() {
        const {
          api: PP
        } = this.deps;
        return PP.memoryView(Uint32Array, PP.scratch(), 3, "a sync query's extra words")
      }
      settle(PP) {
        if (PP === yP.dd)(0, IR.e)();
        else if (PP !== yP.gd) {
          const JP = this.deps.cmd();
          JP && function(PP, JP, RP) {
            return (0, IR.e)(), (0, yP.mg)(PP, JP, RP)
          }(JP, 0, PP) || this.deps.onError(new Error(`Sync op ${PP}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), PP !== yP.gd
      }
    }
    const kR = 1 / .6,
      qR = [0, 1, 0],
      eR = [0, 0, 0],
      dR = new Uint8Array(0),
      KR = 1.2 * nJ.d.Zx,
      BR = new TextEncoder,
      QR = [0, 0, 0],
      CR = [0, 0, 0],
      MR = new Map;

    function UR(PP) {
      let JP = MR.get(PP);
      return JP || (MR.size >= 64 && MR.clear(), JP = BR.encode(`{"emitRate":${PP}}`), MR.set(PP, JP)), JP
    }

    function tR(PP) {
      return Number.isFinite(PP) && PP > 0 ? PP : 0
    }

    function bR(PP, JP) {
      for (let RP = 0; RP < 3; RP++) {
        const AP = Math.abs(JP[RP]);
        QR[RP] = PP[RP] - AP, CR[RP] = 2 * AP
      }
      return Number.isFinite(QR[0] + QR[1] + QR[2] + CR[0] + CR[1] + CR[2])
    }

    function VR(PP, JP) {
      return "pos1" === PP || "pos2" === PP ? void 0 : JP
    }

    function ER(PP, JP, RP) {
      return PP.length > yP.Ed.MaxOpts ? (RP(new Error(`${JP}'s particle opts are over ${yP.Ed.MaxOpts} bytes of JSON`)), null) : PP
    }
    const uR = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class PA {
      constructor(PP) {
        this.deps = PP, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(PP, JP) {
        var RP;
        const AP = this.sink(),
          fP = null !== (RP = JP.half) && void 0 !== RP ? RP : eR;
        if (!AP || this.live >= yP.Ed.MaxLiveKeys || this.nextKey > yP.Ed.MaxKey || !bR(JP.pos, fP)) return uR;
        const sP = this.nextKey,
          SP = ER(function(PP) {
            var JP, RP, AP;
            const fP = JSON.stringify({
              texture: "string" === typeof PP.texture ? PP.texture : "smokePuff",
              capacity: PP.capacity,
              minLifeTime: PP.minLifeTime,
              maxLifeTime: PP.maxLifeTime,
              minSize: PP.minSize,
              maxSize: PP.maxSize,
              minEmitPower: PP.minEmitPower,
              maxEmitPower: PP.maxEmitPower,
              emitRate: tR(PP.emitRate),
              gravity: null !== (JP = PP.gravity) && void 0 !== JP ? JP : eR,
              dir1: null !== (RP = PP.dir1) && void 0 !== RP ? RP : qR,
              dir2: null !== (AP = PP.dir2) && void 0 !== AP ? AP : qR,
              colorGradients: PP.colorGradients,
              blendMode: PP.blendMode
            });
            return BR.encode(fP)
          }(PP), "createParticles", this.deps.onError),
          GP = PP.isLocal ? yP.Ed.Local : 0;
        return SP && (0, yP.jf)(AP, 0, sP, 0, yP.Ed.PresetNone, GP, QR, CR, SP) ? (this.nextKey++, this.live++, this.started = !0, new JA(this, this.session, sP, PP, fP)) : uR
      }
      playEffect(PP) {
        const JP = this.sink(),
          {
            pos1: RP,
            pos2: AP
          } = PP;
        if (!JP || !RP || !AP) return;
        for (let sP = 0; sP < 3; sP++) QR[sP] = Math.min(RP[sP], AP[sP]), CR[sP] = Math.abs(AP[sP] - RP[sP]);
        if (!Number.isFinite(QR[0] + QR[1] + QR[2] + CR[0] + CR[1] + CR[2])) return;
        const fP = ER(BR.encode(JSON.stringify(PP, VR)), "playParticleEffect", this.deps.onError);
        fP && (0, yP.gf)(JP, 0, 0, yP.Ed.PresetNone, yP.Ed.HasBox, 0, QR, CR, fP)
      }
      burstPreset(PP, JP, RP) {
        const AP = this.sink(),
          fP = Math.min(Math.floor(RP), yP.Ed.MaxBurst);
        if (!AP || !Object.hasOwn(yP.Zb, PP) || !(fP > 0)) return;
        const sP = KR;
        for (let SP = 0; SP < 3; SP++) QR[SP] = JP[SP] - sP / 2, CR[SP] = sP;
        Number.isFinite(QR[0] + QR[1] + QR[2]) && (0, yP.gf)(AP, 0, 0, yP.Zb[PP], yP.Ed.HasBox, fP, QR, CR, dR)
      }
      sessionEnded() {
        this.session++;
        const PP = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !PP || (0, yP.lf)(PP, 0)
      }
      isSession(PP) {
        return PP === this.session
      }
      sinkFor(PP) {
        return this.isSession(PP) ? this.deps.cmd() : null
      }
      stop(PP, JP) {
        const RP = this.sinkFor(PP);
        RP && (0, yP.nf)(RP, 0, JP) && this.live--
      }
    }
    class JA {
      constructor(PP, JP, RP, AP, fP) {
        this.owner = PP, this.session = JP, this.key = RP, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(fP[0]), Math.abs(fP[1]), Math.abs(fP[2])], this.rate = tR(AP.emitRate), this.emitted = this.rate > 0;
        const sP = AP.maxLifeTime * kR * 1e3 + 250;
        this.stopDelayMs = sP >= 0 ? Math.min(sP, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(PP, JP) {
        const RP = this.sink();
        if (RP) {
          if (JP)
            for (let PP = 0; PP < 3; PP++) this.half[PP] = Math.abs(JP[PP]);
          bR(PP, this.half) && (0, yP.qf)(RP, 0, this.key, yP.Ed.HasBox, QR, CR, dR)
        }
      }
      setEmitRate(PP) {
        const JP = this.sink(),
          RP = tR(PP);
        JP && RP !== this.rate && (0, yP.qf)(JP, 0, this.key, 0, eR, eR, UR(RP)) && (this.rate = RP, this.emitted ||= RP > 0)
      }
      emit(PP) {
        const JP = this.sink(),
          RP = Math.min(Math.floor(PP), yP.Ed.MaxBurst);
        JP && RP > 0 && (0, yP.gf)(JP, 0, this.key, yP.Ed.PresetNone, 0, RP, eR, eR, dR) && (this.emitted = !0)
      }
      emitPoints(PP, JP, RP) {
        const AP = this.sink(),
          fP = Math.min(Math.floor(RP), yP.Ed.MaxPoints, Math.floor(JP.length / 4));
        if (!AP || !(fP > 0) || !Number.isFinite(PP[0] + PP[1] + PP[2])) return;
        const sP = new Uint8Array(JP.buffer, JP.byteOffset, fP * yP.Ed.PointBytes);
        (0, yP.if)(AP, 0, this.key, fP, PP, sP) && (this.emitted = !0)
      }
      setDirections(PP, JP) {
        const RP = this.sink();
        if (!RP || !Number.isFinite(PP[0] + PP[1] + PP[2] + JP[0] + JP[1] + JP[2])) return;
        const AP = BR.encode(JSON.stringify({
          dir1: [PP[0], PP[1], PP[2]],
          dir2: [JP[0], JP[1], JP[2]]
        }));
        (0, yP.qf)(RP, 0, this.key, 0, eR, eR, AP)
      }
      stop() {
        const PP = this.sink();
        this.stopped = !0, PP && (this.emitted ? (this.rate > 0 && (0, yP.qf)(PP, 0, this.key, 0, eR, eR, UR(0)), setTimeout((() => {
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
    const RA = AR.o,
      AA = new TextDecoder;

    function fA(PP, JP) {
      const {
        serverIds: RP,
        kinds: AP
      } = PP;
      let fP = 0;
      for (let sP = 0; sP < RP.length; sP++) {
        const PP = RP[sP];
        if (PP !== yP.Yc && !nP(AP[sP])) {
          if (fP === JP.length) {
            const PP = new Int32Array(Math.max(64, 2 * fP));
            PP.set(JP), JP = PP
          }
          JP[fP++] = PP
        }
      }
      return {
        ids: JP,
        count: fP
      }
    }

    function sA(PP, JP) {
      return PP.length >= JP ? PP : new Int32Array(Math.max(JP, 2 * PP.length))
    }

    function SA(PP, JP, RP, AP) {
      for (let fP = 0; fP < RP; fP += 4096) {
        const sP = Math.min(4096, RP - fP),
          SP = PP.memoryView(Int32Array, PP.scratch(), sP, "entity_info_batch's ids");
        if (!SP) return !1;
        SP.set(JP.subarray(fP, fP + sP));
        const GP = PP.queries.entityInfoBatch(sP),
          lP = 4294967295 === GP ? null : PP.memoryData(PP.scratch(), GP, 4, "entity_info_batch's records");
        if (!lP) return !1;
        for (let PP = 0; PP + yP.Lb.BYTES <= GP;) {
          const JP = yP.Lb.len(lP, PP);
          AP(yP.Lb.serverId(lP, PP), GA(lP, PP, JP)), PP += yP.Lb.BYTES + (0, jP.ve)(JP)
        }
      }
      return !0
    }

    function GA(PP, JP, RP) {
      var AP, fP, sP;
      const SP = yP.Lb.kind(PP, JP),
        GP = 0 === SP ? null : DP(SP);
      if (null === GP) return null;
      const lP = yP.Lb.variation(PP, JP),
        wP = yP.Lb.pose(PP, JP),
        IP = yP.Lb.meta(PP, JP),
        gP = yP.Lb.mesh(PP, JP),
        jP = 0 !== (yP.Lb.flags(PP, JP) & yP.Ib.HasOpts),
        vP = RA[GP];
      return Object.freeze({
        type: GP,
        variation: lP === yP.bd ? void 0 : null !== (AP = null !== (fP = null === vP || void 0 === vP ? void 0 : vP[lP]) && void 0 !== fP ? fP : null === vP || void 0 === vP ? void 0 : vP[0]) && void 0 !== AP ? AP : "default",
        pose: wP === yP.fc ? void 0 : null !== (sP = yP.zb[wP]) && void 0 !== sP ? sP : yP.zb[0],
        metaInfo: IP === yP.fc ? void 0 : yP.Pc[IP],
        meshKind: gP === yP.fc ? void 0 : yP.Oc[gP],
        meshOpts: jP ? AA.decode(new Uint8Array(PP.buffer, PP.byteOffset + JP + yP.Lb.BYTES, RP)) : void 0
      })
    }
    const lA = 1,
      wA = 2;
    class IA {
      constructor(PP) {
        this.deps = PP, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(PP, JP) {
        this.wanted = JP ? this.wanted | PP : this.wanted & ~PP;
        const RP = 0 !== this.wanted;
        if (RP === this.held) return;
        const AP = this.deps.cmd();
        null !== AP ? (0, yP.pg)(AP, 0, RP ? 1 : 0) ? (this.held = RP, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class gA {
      constructor(PP) {
        this.deps = PP, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(PP) {
        var JP;
        return this.complete || this.fill(), null !== (JP = this.entries.get("string" === typeof PP ? PP : String(PP))) && void 0 !== JP ? JP : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(PP) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const PP = new Int32Array(2 * this.pending.length);
            PP.set(this.pending), this.pending = PP
          }
          this.pending[this.pendingCount++] = PP
        }
      }
      removed(PP) {
        this.entries.size > 0 && this.entries.delete(String(PP))
      }
      refresh() {
        const PP = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (PP > 0 && this.complete) {
          const {
            api: JP
          } = this.deps;
          let RP = 0;
          const AP = this.ids = sA(this.ids, PP);
          for (let fP = 0; fP < PP; fP++) {
            const PP = this.pending[fP],
              sP = JP.indexById.get(PP);
            void 0 === sP || nP(JP.kinds[sP]) ? this.entries.delete(String(PP)) : AP[RP++] = PP
          }
          RP > 0 && !this.batch(AP, RP) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(lA, !1)
      }
      fill() {
        const {
          api: PP
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: PP
          } = this.deps, JP = PP.on;
          PP.want(lA, !0), !JP && PP.on && (this.refill = this.midFrame)
        }
        const {
          ids: JP,
          count: RP
        } = fA(PP, this.ids);
        this.ids = JP, RP > 0 && !this.batch(JP, RP) && (this.refill = !0)
      }
      batch(PP, JP) {
        return SA(this.deps.api, PP, JP, ((PP, JP) => {
          null === JP ? this.entries.delete(String(PP)) : this.entries.set(String(PP), JP)
        }))
      }
    }
    var jA = RP(6854);

    function vA(PP) {
      if ("message" !== PP.type || PP.GI !== jA.pc.NewClientOptions || PP.payloadKind !== jP.gc.Msgpack) return null;
      const JP = (0, eP.e)(PP.payload);
      if (null === JP || "object" !== typeof JP || Array.isArray(JP)) throw new Error("NewClientOptions whose body isn't an object of options");
      return JP
    }
    var yA = RP(795),
      zA = RP(40535);

    function pA(PP, JP, RP, AP, fP, sP, GP) {
      var lP, wP, IP;
      switch (PP) {
        case yP.de.ToggleMenu: {
          const PP = yP.H[JP];
          SP.m.lg("toggleMenu", void 0 === PP ? "inventory" : `inventory|${PP}`);
          break
        }
        case yP.de.EditBoard:
          SP.m.lg("EditBoard", {
            pos: 0 === JP ? null : RP
          });
          break;
        case yP.de.EditCodeBlock:
        case yP.de.ViewCodeBlock:
          SP.m.lg("EditCodeBlock", {
            pos: RP,
            canChangePos: PP === yP.de.EditCodeBlock,
            source: "code_block"
          });
          break;
        case yP.de.EditCustomLobbyBlock:
          SP.m.lg("EditCustomLobbyBlock", {
            pos: RP
          });
          break;
        case yP.de.OpenIronChest:
          SP.m.lg("OpenIronChest", {
            pos: RP
          });
          break;
        case yP.de.EditNameTag:
          SP.m.lg("EditNameTag", null !== (lP = null === (wP = fP.held()) || void 0 === wP || null === (IP = wP.attributes.customAttributes) || void 0 === IP ? void 0 : IP.text) && void 0 !== lP ? lP : "");
          break;
        case yP.de.EditBook: {
          var gP, jP, zP;
          const PP = null === (gP = fP.held()) || void 0 === gP ? void 0 : gP.attributes;
          SP.m.lg("EditBook", {
            pages: (0, yA.T)(null === PP || void 0 === PP || null === (jP = PP.customAttributes) || void 0 === jP ? void 0 : jP.pages),
            title: null !== (zP = null === PP || void 0 === PP ? void 0 : PP.customDisplayName) && void 0 !== zP ? zP : "Title",
            isPublished: !(null === PP || void 0 === PP || !PP.customDescription)
          });
          break
        }
        case yP.de.CantChangeBlock:
          ! function(PP, JP) {
            const RP = JP.getClientOption("cantChangeError"),
              AP = JP.getClientOption(PP ? "cantBuildError" : "cantBreakError"),
              fP = PP ? RP : AP;
            (JP.getClientOption("canChange") || fP || "You cannot modify this block" !== RP) && SP.m.lg("showBottomMessage", {
              message: AP || RP,
              type: "Error"
            })
          }(1 === JP, sP);
          break;
        case yP.de.MiddleBarStart:
          SP.m.lg("middleScreenBarInitiate", {
            duration: AP,
            UP: 1 === RP[0],
            horizBarRemOffset: JP
          });
          break;
        case yP.de.MiddleBarStop:
          SP.m.lg("middleScreenBarRemove");
          break;
        case yP.de.Hitmarker:
          SP.m.lg("localGunHitmarker", {
            NJ: 1 === JP
          });
          break;
        case yP.de.ShotsLeft:
          SP.m.lg("localPlayerNewShotsLeft", AP);
          break;
        case yP.de.AimingOverlay:
          SP.m.lg("aimingOverlay", 3 === (3 & JP) ? "sniper" : "none");
          break;
        case yP.de.BottomMessage:
          SP.m.lg("showBottomMessage", JSON.parse(GP()));
          break;
        case yP.de.Crosshair:
          fP.inaccuracy = (0, dP.f)(AP), (0, zA.c)().crosshairAccuracy(fP.inaccuracy);
          break;
        case yP.de.ChargeStage:
          break;
        case yP.de.EmoteWheelClose:
          SP.m.lg("requestEmoteWheelClose");
          break;
        case yP.de.BlockMined:
          SP.m.lg("localBlockMined");
          break;
        default:
          throw new vP.e(`UiEvent of no kind: what ${PP}`)
      }
    }
    var xA = RP(41932),
      LA = RP(37107),
      HA = RP(2449),
      ZA = RP(40631),
      nA = RP(37124),
      DA = RP(6833);
    const TA = 10,
      hA = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      aA = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      YA = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function iA(PP, JP) {
      let RP, AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const sP = () => (RP = (0, HA.l)(RP, JP()), RP);
      return {
        current: sP,
        watch(JP) {
          const RP = () => {
              JP(sP())
            },
            SP = [PP.watch(RP)];
          return null !== AP && SP.push((0, HA.o)((PP => {
            PP.some(AP) && RP()
          }))), null !== fP && SP.push(fP(RP)), () => {
            for (const PP of SP) PP()
          }
        }
      }
    }

    function WA(PP) {
      return PP && {
        name: PP.name,
        amount: PP.amount,
        attributes: PP.attributes
      }
    }
    const mA = new WeakMap;

    function OA(PP) {
      let JP = mA.get(PP);
      return void 0 === JP && (JP = (0, nA.creativeItemIds)().map((JP => ({
        name: PP.nameOfId(JP),
        amount: PP.isStackableId(JP) ? 1 : null,
        attributes: (0, xA.e)("Gun" === (0, nA.itemTypeOf)(JP) ? {
          type: "Gun",
          clipSize: (0, nA.clipSizeOf)(JP)
        } : void 0)
      }))), mA.set(PP, JP)), JP
    }

    function rA(PP, JP, RP, AP) {
      const fP = JP => (PP.flush(AP), JP),
        sP = RP => {
          var AP, fP, sP, SP, GP, lP, wP;
          const IP = PP.slot(RP);
          if (!IP) return null;
          const {
            rootName: gP,
            metaStr: jP
          } = JP.getMetaInfo(IP.name);
          return {
            name: IP.name,
            amount: IP.amount,
            attributes: IP.attributes,
            instance: PP.instance(RP),
            displayName: null !== (AP = IP.attributes.customDisplayName) && void 0 !== AP ? AP : JP.getDisplayName(gP),
            requiresAmmo: "RequiresAmmo" === jP,
            clipSize: null !== (fP = null !== (sP = null === (SP = IP.attributes.customAttributes) || void 0 === SP || null === (GP = SP.gunStats) || void 0 === GP ? void 0 : GP.clipSize) && void 0 !== sP ? sP : null === (lP = JP.getGunStats(gP)) || void 0 === lP ? void 0 : lP.clipSize) && void 0 !== fP ? fP : null === (wP = IP.typeObj) || void 0 === wP ? void 0 : wP.clipSize
          }
        },
        GP = function(PP, JP) {
          let RP = null,
            AP = {
              focus: null,
              recipes: [],
              detail: null
            },
            fP = -1;
          const sP = new Set;
          return {
            read() {
              var sP, SP;
              if (null === RP) return null !== AP.focus && (AP = {
                ...AP,
                focus: null
              }), AP;
              if (AP.focus === RP && fP === PP.changes) return AP;
              if (fP = PP.changes, 0 === PP.length) return AP = {
                focus: RP,
                recipes: [],
                detail: null
              }, AP;
              let GP = 0;
              if (null !== RP.recipe) try {
                GP = JP.getItemId(RP.recipe.name)
              } catch {}
              const lP = PP.craftingView(RP.station, GP, null !== (sP = null === (SP = RP.recipe) || void 0 === SP ? void 0 : SP.eI) && void 0 !== sP ? sP : 0);
              return AP = null === lP ? {
                focus: RP,
                recipes: [],
                detail: null
              } : function(PP, JP, RP) {
                let AP = yP.fb.BYTES;
                const fP = [];
                for (let IP = yP.fb.recipes(PP, 0); IP > 0; IP--) {
                  const RP = yP._.flags(PP, AP),
                    sP = {
                      name: JP.nameOfId(yP._.item(PP, AP)),
                      eI: yP._.recipe(PP, AP),
                      requires: [],
                      produces: yP._.produces(PP, AP),
                      haveIngredients: 0 !== (RP & yP.W.HaveIngredients),
                      listed: 0 !== (RP & yP.W.Listed)
                    };
                  let SP = yP._.requires(PP, AP);
                  for (AP += yP._.BYTES; SP > 0; SP--) {
                    const RP = yP.bb.items(PP, AP);
                    sP.requires.push({
                      items: NA(PP, AP + yP.bb.BYTES, RP, JP),
                      amt: yP.bb.amount(PP, AP)
                    }), AP += yP.bb.BYTES + 2 * RP
                  }
                  fP.push(sP)
                }
                const sP = yP.fb.flags(PP, 0);
                if (null === RP.recipe || 0 === (sP & yP.cb.Detail)) return {
                  focus: RP,
                  recipes: fP,
                  detail: null
                };
                const SP = {},
                  GP = {};
                for (let IP = yP.fb.ingredients(PP, 0); IP > 0; IP--) {
                  const RP = yP.U.item(PP, AP),
                    fP = yP.U.from(PP, AP),
                    sP = yP.U.amount(PP, AP);
                  AP += yP.U.BYTES;
                  const lP = fP === yP.F ? null : NA(PP, AP, fP, JP);
                  if (null !== lP && (AP += 2 * fP), 0 === RP) continue;
                  const wP = JP.nameOfId(RP);
                  SP[wP] = sP, null !== lP && (GP[wP] = lP)
                }
                const {
                  name: lP,
                  eI: wP
                } = RP.recipe;
                return {
                  focus: RP,
                  recipes: fP,
                  detail: {
                    name: lP,
                    eI: wP,
                    craftAllTimes: yP.fb.craftAllTimes(PP, 0),
                    roomForOne: 0 !== (sP & yP.cb.RoomForOne),
                    resultStackable: Boolean(JP.getItemStat(lP, "stackable")),
                    amounts: SP,
                    ingredientsCraftedFrom: GP
                  }
                }
              }(lP, JP, RP), AP
            },
            setFocus(PP) {
              RP = PP;
              for (const JP of [...sP]) JP()
            },
            watchFocus: PP => (sP.add(PP), () => {
              sP.delete(PP)
            })
          }
        }(PP, JP);
      return {
        states: {
          inventory: iA(PP, (() => {
            const RP = PP.length;
            if (0 === RP) return hA;
            const AP = [];
            for (let JP = 0; JP < yP.nd; JP++) AP.push(WA(PP.slot(JP)));
            const fP = PP.slotIcon,
              sP = AP[PP.selectedSlot];
            0 !== fP && sP && (AP[PP.selectedSlot] = {
              ...sP,
              icon: JP.nameOfId(fP)
            });
            const SP = !0 === JP.getClientOption("creative");
            let GP = [],
              lP = null;
            if (RP > yP.nd) {
              for (let JP = yP.nd; JP < RP; JP++) GP.push(WA(PP.slot(JP)));
              lP = {
                type: null,
                pos: [...PP.Ks],
                numSlots: RP - yP.nd,
                ironChest: null
              }
            } else SP && (GP = OA(JP));
            return {
              player: AP,
              chestOrCreative: GP,
              chest: lP,
              creative: SP,
              selectedSlot: PP.selectedSlot,
              freeSlots: PP.freeSlots()
            }
          }), (0, HA.j)("creative")),
          hotbar: iA(PP, (() => {
            if (0 === PP.length) return aA;
            const JP = [];
            for (let PP = 0; PP < TA; PP++) JP.push(sP(PP));
            return {
              items: JP,
              ammo: PP.amountOf("Ammo"),
              selectedSlot: PP.selectedSlot
            }
          }), (0, HA.i)("DisplayName", "GunStats")),
          crafting: iA(PP, GP.read, null, GP.watchFocus),
          heldItemAim: iA(PP, (() => {
            var JP;
            if (!RP()) return YA;
            const AP = null === (JP = PP.held()) || void 0 === JP ? void 0 : JP.typeObj,
              fP = "Gun" === (null === AP || void 0 === AP ? void 0 : AP.type);
            return {
              gun: fP,
              aimable: fP || !0 === (null === AP || void 0 === AP ? void 0 : AP.showsAimingUi),
              chargeName: "Chargeable" === (null === AP || void 0 === AP ? void 0 : AP.type) ? AP.name : null
            }
          }), null, (PP => function(PP, JP) {
            let RP = PP();
            return (0, DA.u)((() => {
              const AP = PP();
              AP !== RP && (RP = AP, JP(AP))
            }))
          }(RP, PP)))
        },
        events: {
          hotbarSlotRequested: (0, HA.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, HA.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, HA.c)("numkeyPressed"),
          inventoryDropRequested: (0, HA.c)("DropInvenItem"),
          chestToggled: (0, HA.c)("chestToggleFromServer"),
          chestRefreshed: (0, HA.c)("chestRefreshedFromServer", oA),
          inventorySynced: (0, HA.c)("syncedInvenFromServer", oA),
          enchantingTableOpened: (0, HA.c)("enchantingTable", (PP => {
            let {
              position: RP,
              lG: AP
            } = PP;
            return {
              position: [...RP],
              blockName: JP.getMetaInfo(AP).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(JP) {
            PP.selectSlot(JP), PP.flush(AP)
          },
          removeInventoryItem(JP) {
            let {
              slot: RP,
              amount: AP,
              drop: sP
            } = JP;
            return fP(PP.remove(RP, AP, sP))
          },
          swapInventorySlots(JP) {
            let {
              a: RP,
              b: AP
            } = JP;
            return fP(PP.swap(RP, AP))
          },
          moveInventoryItem(JP) {
            let {
              from: RP,
              to: AP,
              amount: sP
            } = JP;
            return fP(PP.move(RP, AP, sP))
          },
          quickMoveInventoryItem(JP) {
            let {
              slot: RP,
              start: AP,
              end: sP,
              amount: SP
            } = JP;
            return fP(PP.quickMove(RP, AP, sP, SP))
          },
          closeChest() {
            PP.closeChest(), PP.flush(AP), SP.m.lg("chestClosedByPlayer")
          },
          focusCrafting(PP) {
            GP.setFocus(PP)
          },
          craftRecipe(JP) {
            let {
              name: RP,
              eI: AP,
              times: sP
            } = JP;
            return fP(PP.craft(RP, AP, sP))
          },
          salvageItem(JP) {
            let {
              slot: RP,
              name: AP,
              amount: sP
            } = JP;
            return fP(PP.salvage(RP, AP, sP))
          },
          enchantItem(JP) {
            let {
              slot: RP,
              level: AP,
              tablePos: fP
            } = JP;
            PP.enchant(RP, AP, fP)
          }
        },
        queries: {
          enchantingOffer(RP) {
            let {
              slot: AP,
              blockName: fP
            } = RP;
            return function(PP, JP, RP, AP) {
              const fP = PP.slot(RP);
              if (!fP || !JP.getClientOption("canCraft") || !(0, LA.n)(AP) || (0, LA.m)(fP.attributes)) return XA;
              const sP = (0, nA.enchantmentPerksOf)(JP.getItemId(fP.name));
              if (0 === sP.length) return XA;
              const SP = [];
              for (let GP = 0; GP < ZA.i; GP++) {
                const {
                  commonProb: PP,
                  uncommonProb: JP,
                  rareProb: RP,
                  epicProb: fP,
                  legendaryProb: sP,
                  level: lP
                } = (0, LA.f)(AP, GP);
                SP.push({
                  level: lP,
                  odds: [PP, JP, RP, fP, sP].map((PP => 100 * PP))
                })
              }
              return {
                perks: [...sP],
                options: SP
              }
            }(PP, JP, AP, fP)
          }
        }
      }
    }
    const XA = Object.freeze({
      perks: [],
      options: []
    });

    function oA() {
      return null
    }

    function NA(PP, JP, RP, AP) {
      const fP = [];
      for (let sP = 0; sP < RP; sP++) {
        const RP = PP.getUint16(JP + 2 * sP, !0);
        0 !== RP && fP.push(AP.nameOfId(RP))
      }
      return fP
    }
    class cA {
      constructor(PP) {
        this.api = PP, this.positions = new Map, this.targeted = {
          BJP: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          np: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(PP) {
        let JP = this.positions.get(PP);
        return JP || (this.api.checkValid(PP) || this.api.isLocal(PP) ? (JP = [NaN, NaN, NaN], this.api.readPosition(PP, JP), this.positions.set(PP, JP), JP) : null)
      }
      AfP() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [JP, RP] of this.positions) this.api.readPosition(JP, RP) || this.api.checkValid(JP) || this.api.isLocal(JP) || this.positions.delete(JP);
        const PP = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (yP.t.playerFlags(PP, 0) & yP.Gd.Breaking) && yP.t.breakingProgress(PP, 0) >= 0, this.isBreaking)
          for (let JP = 0; JP < 3; JP++) this.breaking[JP] = yP.t.breakingPos(PP, 0, JP)
      }
      refreshTarget() {
        const PP = this.api.apiView,
          JP = yP.t.targetBlockId(PP, 0);
        if (this.hasTarget = JP !== yP._c, this.hasTarget) {
          const RP = this.targeted;
          RP.BJP = JP;
          for (let JP = 0; JP < 3; JP++) RP.position[JP] = yP.t.targetBlock(PP, 0, JP), RP.normal[JP] = yP.t.targetNormal(PP, 0, JP), RP.np[JP] = yP.t.targetAdjacent(PP, 0, JP)
        }
      }
      despawned(PP) {
        const JP = this.positions.get(PP);
        JP && !this.api.isLocal(PP) && (JP.fill(NaN), this.positions.delete(PP))
      }
    }
    var FA = RP(45163),
      kA = RP(45149),
      qA = RP(39974),
      eA = RP(40080);
    const dA = 1,
      KA = 2;
    class BA {
      constructor() {
        this.game = new eA.f, this.client = new eA.f, this.held = 0, this.movesFly = null
      }
      setGame(PP) {
        if (null === PP || "object" !== typeof PP) return !1;
        const {
          key: JP,
          value: RP
        } = PP;
        return "string" === typeof JP && (this.game.setBooleanType(JP, Boolean(RP)), !0)
      }
      setClient(PP, JP) {
        this.client.setBooleanType(PP, JP)
      }
      clearGame() {
        this.game = new eA.f, this.movesFly = null
      }
      setMovesFly(PP) {
        this.movesFly = PP
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? dA : 0) | (this.client._getTotalBooleanVal() ? KA : 0)
      }
      write(PP) {
        const JP = this.perms(),
          {
            movesFly: RP
          } = this;
        if (JP === this.held && null === RP) return !0;
        let AP = yP.Pb.Keep;
        return null !== RP && (AP = RP ? yP.Pb.On : yP.Pb.Off), !(!PP || !(0, yP.Be)(PP, 0, AP, JP, RP ? 1 : 0)) && (this.held = JP, this.movesFly = null, !0)
      }
    }
    var QA = RP(45283);
    class CA {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = PP, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: GP.b,
          get y() {
            return JP()
          }
        }
      }
      get hasView() {
        const PP = this.api.apiView,
          JP = yP.t.viewProj;
        return 0 !== JP(PP, 0, 3) || 0 !== JP(PP, 0, 7) || 0 !== JP(PP, 0, 11) || 0 !== JP(PP, 0, 15)
      }
      get cameraPosition() {
        const PP = this.api.apiView,
          {
            eye: JP
          } = this;
        for (let RP = 0; RP < 3; RP++) JP[RP] = yP.t.eye(PP, 0, RP);
        return JP
      }
      get cameraDirection() {
        const PP = this.api.apiView,
          JP = yP.t.viewProj,
          RP = JP(PP, 0, 3),
          AP = JP(PP, 0, 7),
          fP = JP(PP, 0, 11),
          sP = Math.hypot(RP, AP, fP),
          {
            forward: SP
          } = this;
        return sP > 0 && (SP[0] = RP / sP, SP[1] = AP / sP, SP[2] = fP / sP), SP
      }
      get cameraHeading() {
        return yP.t.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return yP.t.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return yP.t.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return yP.t.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(PP) {
        return this.screenPos(PP, !0)
      }
      screenPos(PP, JP) {
        this.clip(PP, JP);
        const {
          clipX: RP,
          clipY: AP,
          clipW: fP
        } = this;
        if (fP > 0) {
          const PP = RP / fP * 50,
            JP = -AP / fP * 50;
          return Math.abs(PP) <= this.screenBandPct.x && Math.abs(JP) <= this.screenBandPct.y ? {
            x: 50 + PP,
            y: 50 + JP
          } : this.clampToBand(PP, JP)
        }
        const sP = this.cameraPosition,
          SP = Math.hypot(PP[0] - sP[0], PP[1] - sP[1], PP[2] - sP[2]),
          GP = this.api.apiView,
          lP = yP.t.viewProj,
          wP = SP > 0 ? RP / SP : 0,
          IP = SP > 0 ? -AP / SP : 0,
          gP = Math.hypot(lP(GP, 0, 1), lP(GP, 0, 5), lP(GP, 0, 9)),
          jP = wP / Math.hypot(lP(GP, 0, 0), lP(GP, 0, 4), lP(GP, 0, 8)),
          vP = IP / gP,
          zP = !(Math.abs(jP) >= .001 || Math.abs(vP) >= .001);
        return this.clampToBand(wP, zP ? -(gP || 1) : IP)
      }
      projectDirectionToScreenPos(PP) {
        if (!this.hasView) return;
        const JP = this.cameraPosition,
          RP = this.along;
        for (let AP = 0; AP < 3; AP++) RP[AP] = JP[AP] + 10 * PP[AP];
        return this.screenPos(RP, !1)
      }
      projectWorldPosToViewport(PP) {
        this.clip(PP, !0);
        const {
          clipX: JP,
          clipY: RP,
          clipW: AP
        } = this;
        return AP > 0 ? {
          x: 50 + JP / AP * 50,
          y: 50 - RP / AP * 50
        } : null
      }
      clip(PP, JP) {
        JP && (0, QA.e)();
        const RP = this.api.apiView,
          AP = PP[0] - yP.t.origin(RP, 0, 0),
          fP = PP[1] - yP.t.origin(RP, 0, 1),
          sP = PP[2] - yP.t.origin(RP, 0, 2),
          SP = yP.t.viewProj;
        this.clipX = SP(RP, 0, 0) * AP + SP(RP, 0, 4) * fP + SP(RP, 0, 8) * sP + SP(RP, 0, 12), this.clipY = SP(RP, 0, 1) * AP + SP(RP, 0, 5) * fP + SP(RP, 0, 9) * sP + SP(RP, 0, 13), this.clipW = SP(RP, 0, 3) * AP + SP(RP, 0, 7) * fP + SP(RP, 0, 11) * sP + SP(RP, 0, 15)
      }
      clampToBand(PP, JP) {
        return (0, GP.f)(PP, JP, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var MA = RP(6864);
    const UA = new TextEncoder,
      tA = new Uint8Array(yP.L * yP.I);
    class bA {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(PP) {
        this.buttons = PP, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(PP) {
        if (this.held) return;
        const JP = new Uint8Array(yP.L),
          RP = new Uint8Array(yP.L);
        let AP = 0,
          fP = 0;
        for (const {
            id: sP,
            keycode: SP
          }
          of this.buttons) {
          if (AP === yP.L) break;
          const {
            read: PP,
            written: GP
          } = UA.encodeInto(sP, tA.subarray(fP, fP + yP.I));
          if (PP < sP.length) continue;
          const lP = MA.i[SP];
          JP[AP] = "number" === typeof lP ? lP : 0, RP[AP] = GP, AP++, fP += GP
        }
        this.held = (0, yP.ne)(PP, 0, AP, JP, RP, tA.subarray(0, fP))
      }
    }

    function VA(PP, JP, RP) {
      const AP = UA.encode(JP);
      return AP.length <= yP.I && function(PP, JP, RP, AP) {
        return (0, IR.e)(), (0, yP.rf)(PP, JP, RP, AP)
      }(PP, 0, RP ? 1 : 0, AP)
    }
    var EA = RP(43306);
    const uA = new TextDecoder,
      Pf = new TextEncoder,
      Jf = new Uint8Array(0),
      Rf = [0, 0, 0],
      Af = {
        off: yP.Id.Off,
        key: yP.Id.Key,
        touch: yP.Id.Touch
      };
    class ff {
      constructor(PP) {
        var JP;
        this.options = PP, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new bA, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = YP.s.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new BA, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.xg = PP => {
          if ((0, vP.j)(PP)) throw PP;
          this.onError(PP)
        }, this.api = PP.api, this.tables = PP.tables, this.onError = null !== (JP = PP.onError) && void 0 !== JP ? JP : PP => {
          console.error("Error in client game callback", PP)
        }, this.renderFrame = new CA(this.api, PP.screenBandY), this.live = new cA(this.api), this.chunks = new gJ(this.api.memory, (() => this.api.apiView)), this.items = new FR({
          api: this.api,
          tables: PP.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: PP.beforeOp
        });
        const RP = () => this.stopped() ? null : this.cmd,
          AP = () => this.sessionLive;
        this.entityInfoWatch = new IA({
          cmd: RP,
          onError: this.onError
        }), this.entityInfo = new gA({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: AP
        }), this.particles = new PA({
          cmd: RP,
          isSessionLive: AP,
          onError: this.onError
        }), this.clientApi = new iR({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: PP.tables,
          cmd: RP,
          sendCmd: () => this.sendCmd(),
          isSessionLive: AP,
          beforeWrite: () => {
            var JP;
            if (this.stopped()) return !1;
            const RP = this.generation;
            return !1 !== (null === (JP = PP.beforeWrite) || void 0 === JP ? void 0 : JP.call(PP)) && RP === this.generation
          },
          playerDbId: () => {
            const PP = this.session;
            if (null === PP) throw new Error("No game session has started, so the local player has no DB id");
            return PP.playerDbId
          },
          playSound: PP.playSound,
          preloadSounds: PP.preloadSounds,
          hasPackModel: PP.hasPackModel,
          connectionSuspended: PP.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new tP({
          api: this.api,
          reportError: JP => {
            var RP;
            this.xg(JP), null === (RP = PP.reportCameraFault) || void 0 === RP || RP.call(PP, JP)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: PP.cameraScreen,
          showFacing: PP.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= rA(this.items, this.tables, (() => this.localPlayerAlive()), this.xg), this.itemSources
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
      clickCodeBlock(PP) {
        const JP = this.sessionLive ? this.sendCmd() : null;
        return null !== JP && (RP = JP, AP = 0, fP = PP[0], sP = PP[1], SP = PP[2], (0, IR.e)(), (0, yP.ve)(RP, AP, fP, sP, SP));
        var RP, AP, fP, sP, SP
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(PP) {
        const JP = this.liveCmd();
        return null === JP ? (this.pendingZoom = PP, !1) : (this.pendingZoom = null, (0, yP.lg)(JP, 0, PP, 1))
      }
      mq(PP) {
        const JP = this.stopped() ? null : this.cmd;
        return null !== JP && (0, yP.eg)(JP, 0, PP ? 1 : 0)
      }
      respawn() {
        const PP = this.sessionLive ? this.sendCmd() : null;
        return null !== PP && (JP = PP, RP = 0, (0, IR.e)(), (0, yP.Ef)(JP, RP));
        var JP, RP
      }
      bindCustomButtonKeys(PP) {
        this.customButtons.set(PP)
      }
      pressCustomButton(PP, JP) {
        const RP = this.sessionLive ? this.sendCmd() : null;
        return null !== RP && VA(RP, PP, JP)
      }
      padMove(PP, JP, RP, AP, fP, sP) {
        const SP = this.liveCmd();
        return null !== SP && (0, yP.cf)(SP, 0, PP, JP, RP, AP, fP, sP)
      }
      thirdPersonFor(PP) {
        const JP = this.liveCmd();
        return null !== JP && (0, yP.ng)(JP, 0, null !== PP && void 0 !== PP ? PP : 1 / 0)
      }
      send(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== AP && gR(AP, RP ? jP.od : 0, PP, (0, eP.i)(JP))
      }
      socketAttached(PP) {
        this.openSocket = PP, this.socketLeftSinceAttach = !1
      }
      socketDetached(PP) {
        this.openSocket === PP && (this.openSocket = 0)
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
      attach(PP) {
        const JP = () => PP.isStopped;
        this.stopped = JP, this.cmd = PP.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const RP = this.api.apiView;
        this.overflowGen = yP.t.eventOverflowGen(RP, 0), this.resyncOwed = 0 !== yP.t.eventOverflowMask(RP, 0), PP.setGameHost(this), PP.setEventWalker((PP => {
          this.api.walk(PP, this, JP)
        }))
      }
      watchPromptPick(PP) {
        this.promptWatch = PP, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : sf(yP.t.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? yP.nc.None : yP.t.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : yP.t.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === PP || PP >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, PP, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(PP) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(PP)
      }
      netEvent(PP) {
        "connection" === PP.type ? PP.phase === jP.z.Activated && PP.conn !== this.activeConn && PP.conn > this.closedThrough ? (this.endSession(), this.activeConn = PP.conn, this.endGameGrants(), this.dropGameCamera()) : PP.phase !== jP.z.Left && PP.phase !== jP.z.Closed || PP.conn !== this.activeConn ? PP.phase === jP.z.Resumed && 0 !== this.activeConn && PP.conn > this.closedThrough && (this.activeConn = PP.conn) : this.closeGame() : PP.conn === this.activeConn && 0 !== PP.conn && (PP.GI === kA.p ? this.gunHit(PP.payload) : PP.GI === jA.pc.EditItemCraftingRecipes || PP.GI === kA.N ? this.items.touch() : (this.serverOptions(PP), this.gameMessage(PP)));
        const JP = this.options.onNetEvent;
        JP && this.guard((() => {
          JP(PP)
        }))
      }
      serverOptions(PP) {
        const JP = this.options.serverOptions,
          RP = JP ? this.decoded(vA, PP) : null;
        if (JP && RP) {
          this.guard((() => {
            JP.applyNewClientOptions(RP)
          }));
          const PP = RP.holdThirdPerson;
          void 0 !== PP && (this.thirdPersonWanted = PP, this.writeOwedThirdPerson())
        }
      }
      gameMessage(PP) {
        let JP = null;
        try {
          JP = function(PP) {
            if ("message" !== PP.type || PP.GI !== jA.pc.GameCodeMessage || PP.payloadKind !== jP.gc.Msgpack) return null;
            const JP = (0, eP.e)(PP.payload);
            if (null === JP || "object" !== typeof JP || "string" !== typeof JP.messageType) throw new Error("GameCodeMessage without a messageType");
            return JP
          }(PP)
        } catch (RP) {
          this.sessionLive && this.onError(RP)
        }
        if (JP) {
          const {
            messageType: PP,
            data: RP
          } = JP;
          if ((0, OP.h)(PP)) return void this.guard((() => {
            (0, OP.d)(PP, RP)
          }));
          "freeCamPerms" === PP && this.freeCam.setGame(RP) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (JP => {
            JP.onReceivedMessageFromServer(PP, RP)
          }))
        }
      }
      decoded(PP, JP) {
        try {
          return PP(JP)
        } catch (RP) {
          return this.onError(RP), null
        }
      }
      setClientFreeCameraGrant(PP, JP) {
        this.freeCam.setClient(PP, JP), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(PP) {
        this.freeCam.setMovesFly(PP), this.writeFreeCam()
      }
      setBlockHighlight(PP) {
        this.highlight = PP, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const PP = this.thirdPersonWanted;
        PP !== this.thirdPersonHeld && this.thirdPersonFor(PP ? void 0 : 0) && (this.thirdPersonHeld = PP)
      }
      writeOwedHighlight() {
        const PP = this.liveCmd();
        if (null === PP || !this.highlightOwed) return;
        const JP = this.highlight;
        this.highlightOwed = null === JP ? !(0, yP.Me)(PP, 0, Rf, Rf, 0) : !(0, yP.Me)(PP, 0, JP.pos, JP.normal, 1)
      }
      localPlayerBound(PP) {
        var JP, RP;
        if (0 === this.activeConn || this.sessionLive && PP === this.boundId) return;
        const AP = this.sessionLive;
        let fP, sP, SP, GP;
        this.endSession(), AP && this.restartGameCamera();
        try {
          var lP;
          this.session = null;
          const PP = this.options.sessionInfo(this.activeConn);
          if (this.session = PP, !PP) return;
          fP = PP.gameNameWithVariation, sP = null !== (lP = (0, iP.ac)(fP)) && void 0 !== lP ? lP : void 0, SP = (0, WP.B)(PP.lobbyName), GP = (0, WP.O)(PP.lobbyName)
        } catch (LP) {
          return void this.onError(LP)
        }
        const wP = {
          localPlayerId: String(PP)
        };
        let IP = {},
          gP = [];
        try {
          var jP, vP;
          IP = null !== (jP = null === (vP = this.options.gameFactory((0, iP.ec)(fP))) || void 0 === vP ? void 0 : vP(GP, SP, sP, wP)) && void 0 !== jP ? jP : {}
        } catch (LP) {
          this.xg(LP)
        }
        try {
          var yP, zP;
          gP = (0, mP.b)(null === (yP = (zP = this.options).defaultPlugins) || void 0 === yP ? void 0 : yP.call(zP, GP, SP, sP, wP), IP.plugins)
        } catch (LP) {
          this.xg(LP)
        }
        const pP = [IP, ...gP];
        this.owners = pP, this.tickers = pP.filter((PP => void 0 !== PP.cg)), this.renderers = pP.filter((PP => void 0 !== PP.onAfterRender)), this.receivers = pP.filter((PP => void 0 !== PP.onReceivedMessageFromServer)), this.writeAltVeto(pP), this.writeHooks(pP), this.writePublicLobby(GP), this.writeLocalDbId(null !== (JP = null === (RP = this.session) || void 0 === RP ? void 0 : RP.playerDbId) && void 0 !== JP ? JP : null), this.boundId = PP, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(pP, (PP => {
          var JP;
          null === (JP = PP.onCreate) || void 0 === JP || JP.call(PP, this.clientApi)
        }));
        const xP = this.generation;
        setTimeout((() => {
          xP === this.generation && !0 === this.tables.getClientOption("creative") && OA(this.tables)
        }), 0)
      }
      chunkSlot(PP, JP, RP, AP, fP, sP) {
        this.chunks.apply(PP, JP, RP, AP, fP, sP)
      }
      entityAdded(PP) {
        var JP;
        this.entityInfo.stale(PP), null === (JP = this.options.replayEntities) || void 0 === JP || JP.entityAdded(PP)
      }
      entityInfoChanged(PP) {
        var JP;
        this.entityInfo.stale(PP), null === (JP = this.options.replayEntities) || void 0 === JP || JP.entityInfoChanged(PP)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const PP = performance.now();
          this.round(this.tickers, Sf), (0, DA.b)(performance.now() - PP)
        }
      }
      afterWalk(PP) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const JP = this.options.replayEntities;
        JP && this.guard((() => {
          this.entityInfoWatch.want(wA, JP.wantsWatch), JP.flush(this.entityInfoWatch.on)
        }));
        const RP = this.api.apiView,
          AP = yP.t.frameMs(RP, 0);
        qA.i.frame(AP, yP.t.heading(RP, 0), yP.t.pitch(RP, 0), qA.g[PP]);
        const fP = (0, DA.h)(PP, AP);
        if (null !== fP) {
          const PP = this.renderFrame;
          this.guard((() => {
            (0, zA.c)().turnDamageIndicators(PP.cameraHeading), (0, zA.c)().turnSoundCues(PP.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(fP)
          })), this.round(this.renderers, (JP => {
            JP.onAfterRender(fP, PP)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== fP)
        } catch (SP) {
          this.xg(SP)
        }
        this.showZoom(), this.items.flush(this.xg), this.writePromptWatch(), this.writeCustomButtons();
        const sP = this.ticks;
        this.ticks = 0, (0, DA.g)(sP, PP, fP, this.xg)
      }
      entityRemoved(PP) {
        this.live.despawned(PP), this.entityInfo.removed(PP)
      }
      ackEventOverflow() {
        const PP = this.api.apiView,
          JP = yP.t.eventOverflowGen(PP, 0),
          RP = JP - this.overflowGen >>> 0;
        if (0 === RP && !this.resyncOwed) return;
        this.overflowGen = JP;
        const AP = yP.t.eventOverflowMask(PP, 0),
          fP = this.cmd;
        0 === AP || null === fP || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, yP.Ae)(fP, 0, AP);
        const sP = this.options.onEventOverflow;
        0 !== RP && sP && this.guard((() => {
          sP(AP, RP)
        }))
      }
      gameCall(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        if (PP === yP.ec.Director) try {
          return this.scriptedCamera.call(JP, RP, AP, fP, sP, SP)
        } catch (wP) {
          return this.xg(wP), yP.jb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return PP === yP.ec.AltVeto ? yP.k.Allow : 0;
        try {
          return this.callGames(PP, JP, RP, AP, fP, sP, SP, GP)
        } catch (wP) {
          throw (0, vP.j)(wP) && (this.fault = wP), wP
        }
      }
      takeFault() {
        const PP = this.fault;
        return this.fault = void 0, PP
      }
      callGames(PP, JP, RP, AP, fP, sP, SP, GP) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: lP
        } = this.options, wP = String(this.boundId);
        switch (PP) {
          case yP.ec.AltVeto:
          case yP.ec.AltAction: {
            const GP = 0 !== SP,
              [IP, gP, jP] = GP ? [JP, RP, AP] : [void 0, void 0, void 0],
              vP = GP ? lP.nameOfId(fP) : "Air",
              zP = sf(sP);
            if (PP === yP.ec.AltAction) return this.first((PP => {
              var JP;
              return null === (JP = PP.onPlayerAltAction) || void 0 === JP ? void 0 : JP.call(PP, wP, IP, gP, jP, vP, zP)
            })), 0;
            const pP = this.first((PP => {
              var JP;
              return null === (JP = PP.onPlayerAttemptAltAction) || void 0 === JP ? void 0 : JP.call(PP, wP, IP, gP, jP, vP, zP)
            }));
            return "preventAction" === pP ? yP.k.Prevent : "preventPlacement" === pP ? yP.k.PreventPlacement : yP.k.Allow
          }
          case yP.ec.Click: {
            const PP = GP,
              IP = 0 !== (PP & yP.P.Alt),
              gP = 0 !== (PP & yP.P.HasPos),
              jP = gP ? lP.nameOfId(fP) : "Air",
              [vP, zP, pP] = gP ? [JP, RP, AP] : [null, null, null],
              xP = sf(sP),
              LP = 0 !== (PP & yP.P.Up),
              HP = sf(SP);
            if (0 === (PP & yP.P.AttackOnly) && this.first((PP => {
                var JP, RP;
                return LP ? null === (JP = PP.onPlayerClickUp) || void 0 === JP ? void 0 : JP.call(PP, wP, IP, vP, zP, pP, jP, xP) : null === (RP = PP.onPlayerClick) || void 0 === RP ? void 0 : RP.call(PP, wP, IP, vP, zP, pP, jP, xP)
              })), !LP && !IP && null !== HP) {
              const PP = this.clientApi.getPositionView(HP),
                JP = PP ? [PP[0], PP[1], PP[2]] : [0, 0, 0];
              this.first((PP => {
                var RP;
                return null === (RP = PP.onPlayerAttackEntity) || void 0 === RP ? void 0 : RP.call(PP, wP, HP, JP)
              }))
            }
            return 0
          }
          case yP.ec.ChangeBlock: {
            const PP = lP.nameOfId(fP),
              SP = lP.nameOfId(sP);
            return this.first((fP => {
              var sP;
              return null === (sP = fP.onPlayerChangeBlock) || void 0 === sP ? void 0 : sP.call(fP, wP, JP, RP, AP, PP, SP)
            })), 0
          }
          case yP.ec.DropItem: {
            const PP = lP.nameOfId(JP);
            return this.first((JP => {
              var fP;
              return null === (fP = JP.onPlayerDropItem) || void 0 === fP ? void 0 : fP.call(JP, wP, PP, RP, AP)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${PP}`)), 0
        }
      }
      changeBlockFail(PP, JP, RP, AP, fP, sP, SP) {
        const GP = fP === yP.Uc ? null : uA.decode(this.api.eventBytes(sP, Math.min(fP, SP)));
        this.failures.push({
          Ds: [PP, JP, RP],
          Ts: AP,
          hs: GP
        })
      }
      changeBlockFailEnd() {
        const PP = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (JP => {
          var RP;
          null === (RP = JP.onChangeBlockFail) || void 0 === RP || RP.call(JP, PP)
        })), this.lg("blockChangeRefused", null), this.lg("EditBoard", {
          pos: null
        }), this.lg("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(PP, JP, RP, AP, fP, sP) {
        PP === yP.uc.ChestOpened ? this.items.chestOpened(RP, AP, fP) : PP !== yP.uc.Synced && PP !== yP.uc.ChestClosed && PP !== yP.uc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(PP, JP, RP, AP) {
            switch (PP) {
              case yP.uc.Synced:
                SP.m.lg("syncedInvenFromServer");
                break;
              case yP.uc.ChestOpened:
              case yP.uc.ChestClosed:
                SP.m.lg("chestToggleFromServer", PP === yP.uc.ChestOpened, !0);
                break;
              case yP.uc.ChestRefreshed:
                SP.m.lg("chestRefreshedFromServer");
                break;
              case yP.uc.EnchantingTable:
                SP.m.lg("enchantingTable", {
                  lG: AP,
                  position: RP
                });
                break;
              case yP.uc.HotbarRequest:
                SP.m.lg("setSelectedInventorySlotI", JP, !0);
                break;
              case yP.uc.Scrolled:
                SP.m.lg("ScrollInventorySlot", JP);
                break;
              case yP.uc.NumberKey:
                SP.m.lg("numkeyPressed", JP + 1);
                break;
              case yP.uc.DropRequested:
                SP.m.lg("DropInvenItem", 0 !== JP);
                break;
              default:
                throw new vP.e(`InventoryEvent of no kind: what ${PP}`)
            }
          }(PP, JP, [RP, AP, fP], sP)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(PP, JP, RP, AP) {
        this.lg("shotPlayer", {
          playerId: String(PP),
          damage: JP,
          wasCrit: 0 !== AP,
          distance: RP
        })
      }
      localHurt(PP, JP) {
        this.lg("closeShopOnDamaged", null), this.guard((() => {
          SP.m.lg("damagedByOtherPlayer", {
            JJ: null,
            direction: Number.isNaN(JP) ? null : JP,
            Ls: PP
          })
        }))
      }
      attackHit(PP, JP, RP, AP, fP) {
        this.guard((() => {
          SP.m.lg("yourAttackHit", {
            NJ: AP,
            screenPos: this.renderFrame.projectDirectionToScreenPos([PP, JP, RP]),
            hitSelf: fP
          })
        }))
      }
      physicsType(PP) {
        this.localPhysicsType = PP, this.lg("PlayerPhysicsTypeUpdate", PP)
      }
      vehicleEffect(PP, JP, RP, AP, fP) {
        this.guard((() => {
          PP === jP.Dd.UPDATE ? (0, XP.h)(JP, {
            icon: RP,
            level: AP,
            displayName: null,
            durationMs: fP
          }) : rP.d.remove(JP)
        }))
      }
      zoomChanged(PP) {
        this.zoom = PP, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.lg("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.lg("showBottomMessage", EA.b)
      }
      showZoom() {
        const PP = this.scriptedCamera.holdsView();
        !this.zoomUnshown || PP && this.zoomHeld || (this.zoomUnshown = !1, this.lg("cameraZoomSet", this.zoom)), this.zoomHeld = PP
      }
      gunHit(PP) {
        this.guard((() => {
          const {
            JJ: JP,
            RJ: RP
          } = (0, FA.e)(kA.p, PP);
          SP.m.lg("damagedByOtherPlayer", {
            JJ: JP,
            direction: RP
          })
        }))
      }
      uiEvent(PP, JP, RP, AP, fP, sP, SP, GP) {
        this.guard((() => {
          pA(PP, JP, [RP, AP, fP], sP, this.items, this.options.tables, (() => uA.decode(this.api.eventBytes(SP, GP))))
        }))
      }
      writeAltVeto(PP) {
        const JP = this.cmd;
        if (!JP) return;
        let RP;
        try {
          RP = function(PP, JP) {
            const RP = new Set;
            let AP = !1;
            for (const fP of PP)
              if (fP.onPlayerAttemptAltAction) {
                if (AP = !0, !fP.altVetoBlocks) return {
                  mode: yP.fe.All,
                  roots: []
                };
                for (const PP of fP.altVetoBlocks) RP.add(JP.getMetaInfo(PP).rootId)
              } return AP ? RP.size > yP.Kc ? {
              mode: yP.fe.All,
              roots: []
            } : {
              mode: yP.fe.Filter,
              roots: [...RP]
            } : {
              mode: yP.fe.Off,
              roots: []
            }
          }(PP, this.options.tables)
        } catch (fP) {
          this.onError(fP), RP = {
            mode: yP.fe.All,
            roots: []
          }
        }
        if (RP.mode === yP.fe.Off && !this.vetoSet) return;
        const AP = new Uint8Array(new Uint32Array(RP.roots).buffer);
        (0, yP.Of)(JP, 0, RP.mode, RP.roots.length, AP) ? this.vetoSet = RP.mode !== yP.fe.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(PP) {
        const JP = this.cmd;
        if (!JP) return;
        const RP = function(PP) {
          let JP = 0;
          for (const RP of PP) RP.onPlayerAltAction && (JP |= 1 << yP.ec.AltAction), (RP.onPlayerClick || RP.onPlayerClickUp || RP.onPlayerAttackEntity) && (JP |= 1 << yP.ec.Click), RP.onPlayerChangeBlock && (JP |= 1 << yP.ec.ChangeBlock), RP.onPlayerDropItem && (JP |= 1 << yP.ec.DropItem);
          return JP
        }(PP);
        (0 !== RP || this.hooksSet) && ((0, yP.Zf)(JP, 0, RP) ? this.hooksSet = 0 !== RP : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const PP = this.cmd;
        PP && !this.stopped() && this.customButtons.write(PP)
      }
      writePromptWatch() {
        const PP = this.cmd,
          JP = this.promptWatch;
        JP !== this.promptWatchSent && PP && !this.stopped() && (0, yP.rg)(PP, 0, Af[JP]) && (this.promptWatchSent = JP)
      }
      writePublicLobby(PP) {
        const JP = this.cmd;
        JP && PP !== this.writtenPublicLobby && ((0, yP.ig)(JP, 0, PP ? 1 : 0) ? this.writtenPublicLobby = PP : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(PP) {
        const JP = this.cmd;
        JP && ((0, yP.$f)(JP, 0, null === PP ? 0 : 1, null === PP ? Jf : Pf.encode(PP)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(PP) {
        const JP = this.generation;
        for (const AP of this.owners) {
          if (JP !== this.generation) break;
          try {
            const JP = PP(AP);
            if (void 0 !== JP) return JP
          } catch (RP) {
            this.xg(RP)
          }
        }
      }
      lg(PP, JP) {
        this.guard((() => {
          SP.m.lg(PP, JP)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (PP) {
          this.xg(PP)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (PP) {
          this.xg(PP)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = YP.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const PP = this.owners;
        let JP;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (AP) {
          JP = AP
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (AP) {
          JP ??= AP
        }
        this.round(PP, Gf, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (AP) {
          JP ??= AP
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (AP) {
          JP ??= AP
        }
        const RP = this.options.onSessionEnd;
        if (RP) try {
          RP()
        } catch (AP) {
          this.onError(AP)
        }
        void 0 !== JP && this.xg(JP)
      }
      round(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = this.generation;
        for (const sP of PP) {
          if (AP !== this.generation) break;
          try {
            JP(sP)
          } catch (fP) {
            RP ? this.onError(fP) : this.xg(fP)
          }
        }
      }
      guard(PP) {
        try {
          PP()
        } catch (JP) {
          this.xg(JP)
        }
      }
    }

    function sf(PP) {
      return PP === yP.Wc ? null : String(PP)
    }

    function Sf(PP) {
      PP.cg(jP.ud)
    }

    function Gf(PP) {
      var JP;
      null === (JP = PP.onClose) || void 0 === JP || JP.call(PP)
    }

    function lf(PP, JP) {
      PP.watch((() => {
        const RP = function(PP) {
          const JP = [],
            RP = Math.min(TA, PP.length);
          for (let fP = 0; fP < RP; fP++) {
            var AP;
            const RP = null === (AP = PP.slot(fP)) || void 0 === AP ? void 0 : AP.typeObj,
              sP = RP ? (0, nA.gunTypeOf)(RP.id) : void 0;
            void 0 !== sP && JP.push(YJ[sP])
          }
          return JP
        }(PP);
        RP.length > 0 && (JP.preload(RP.flatMap((PP => BJ(PP)))), JP.preload(BJ(iJ)))
      }))
    }
    var wf = RP(43020),
      If = RP(40015),
      gf = RP(6921),
      jf = RP(40053),
      vf = RP(40004),
      yf = RP(40044);

    function zf(PP) {
      const JP = (0, If.countDecodesAs)(new gf.Howl({
          src: [...(0, vf.w)(PP).src],
          pool: 15,
          preload: !1
        }), "sound"),
        RP = JP.load.bind(JP);
      return JP.load = () => (JP._preload = !0, (0, yf.c)(PP), RP()), JP
    }

    function pf(PP, JP, RP) {
      const AP = PP.listener;
      if (AP.positionX) xf(AP.positionX, JP, RP, 0), xf(AP.positionY, JP, RP, 1), xf(AP.positionZ, JP, RP, 2), xf(AP.forwardX, JP, RP, 3), xf(AP.forwardY, JP, RP, 4), xf(AP.forwardZ, JP, RP, 5), xf(AP.upX, JP, RP, 6), xf(AP.upY, JP, RP, 7), xf(AP.upZ, JP, RP, 8);
      else {
        let PP = !1;
        for (let AP = 0; AP < 9; AP++) PP ||= JP[AP] !== RP[AP];
        PP && (AP.setPosition(JP[0], JP[1], JP[2]), AP.setOrientation(JP[3], JP[4], JP[5], JP[6], JP[7], JP[8]), RP.set(JP))
      }
    }

    function xf(PP, JP, RP, AP) {
      JP[AP] !== RP[AP] && (PP.value = JP[AP], RP[AP] = JP[AP])
    }
    class Lf {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(PP) {
        this.pose.set(PP);
        const JP = gf.Howler.ctx;
        return !!JP && (JP !== this.watchedCtx && (this.watchedCtx = JP, this.written.fill(Number.NaN), JP.addEventListener("statechange", (() => {
          "running" === JP.state && pf(JP, this.pose, this.written)
        }))), "running" === JP.state && pf(JP, PP, this.written), !0)
      }
      muffle(PP) {
        (0, jf.g)(PP)
      }
      muffleSound(PP, JP, RP) {
        (0, ZJ.c)(PP, JP, RP)
      }
    }
    var Hf = RP(40312),
      Zf = RP(43294);
    let nf = null,
      Df = null;

    function Tf() {
      return null === nf && (nf = document.createElement("div"), nf.className = "WasmCameraLayer", nf.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(nf)), nf
    }

    function hf() {
      return Df ??= new Zf.e(new Hf.d(Tf)), Df
    }

    function af() {
      var PP;
      null === (PP = Df) || void 0 === PP || PP.clear(), Yf(null)
    }

    function Yf(PP) {
      AP.e.get("scriptedCameraFacing") !== PP && AP.e.set({
        scriptedCameraFacing: PP
      })
    }
    var Wf = RP(11763),
      mf = RP(11693),
      Of = RP(43318),
      rf = RP(45418),
      Xf = RP(5441);
    const of = Object.entries(yP.ac).reduce(((PP, JP) => {
      let [RP, AP] = JP;
      return PP[AP] = RP, PP
    }), []);

    function Nf(PP, JP) {
      var RP;
      return 0 !== ((null !== (RP = PP.itemFlags[JP]) && void 0 !== RP ? RP : 0) & yP.wc.Stackable)
    }
    const Ff = /^(0|[1-9][0-9]*)$/,
      kf = {
        displayName: (PP, JP) => (0, nA.displayNameOf)(JP),
        description: (PP, JP) => (0, nA.descriptionOf)(JP),
        type: (PP, JP) => (0, nA.itemTypeOf)(JP),
        clipSize: (PP, JP) => (0, nA.clipSizeOf)(JP),
        armourReduction: (PP, JP) => (0, nA.armourReductionOf)(JP),
        scopeType: (PP, JP) => (0, nA.scopeTypeOf)(JP),
        stackable: Nf,
        harvestType: (PP, JP) => of [PP.blockHarvestTypes[JP]],
        harvestLevel: (PP, JP) => {
          const RP = PP.blockHarvestLevels[JP];
          return RP === yP.Ec ? void 0 : RP
        },
        harvests: (PP, JP) => {
          var RP;
          const AP = null !== (RP = PP.itemHarvests[JP]) && void 0 !== RP ? RP : 0;
          return 0 !== AP ? of [AP] : void 0 === (0, nA.harvestsNullLevelOf)(JP) ? void 0 : null
        },
        level: (PP, JP) => {
          var RP, AP;
          const fP = null !== (RP = PP.itemLevels[JP]) && void 0 !== RP ? RP : yP.Ec;
          return fP !== yP.Ec ? fP : null !== (AP = (0, nA.harvestsNullLevelOf)(JP)) && void 0 !== AP ? AP : void 0
        }
      };

    function qf(PP, JP, RP) {
      return df(new Uint8Array(Math.floor(PP.length / JP)), PP, JP, RP)
    }

    function ef(PP, JP, RP) {
      return df(new Uint16Array(Math.floor(PP.length / JP)), PP, JP, RP)
    }

    function df(PP, JP, RP, AP) {
      const fP = new DataView(JP.buffer, JP.byteOffset, JP.byteLength);
      for (let sP = 0; sP < PP.length; sP++) PP[sP] = AP(fP, sP * RP);
      return PP
    }
    class Kf {
      constructor(PP, JP) {
        this.options = JP, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = PP => {
          const JP = this.idOf(PP);
          if (void 0 === JP) throw new Error(`No item is named ${PP}, an item's root`);
          return JP
        };
        const RP = JP => {
            const RP = JP();
            return new Uint8Array(PP.memory().buffer, PP.scratch(), RP).slice()
          },
          AP = (new TextDecoder).decode(RP((() => PP.queries.itemNames()))).split("\n"),
          fP = RP((() => PP.queries.blockProps())),
          sP = RP((() => PP.queries.itemProps()));
        this.props = {
          blockFlags: qf(fP, yP.B.BYTES, yP.B.flags),
          blockHarvestTypes: qf(fP, yP.B.BYTES, yP.B.harvestType),
          blockHarvestLevels: qf(fP, yP.B.BYTES, yP.B.harvestLevel),
          blockAttachedTops: ef(fP, yP.B.BYTES, yP.B.attachedTop),
          itemFlags: qf(sP, yP.Ac.BYTES, yP.Ac.flags),
          itemHarvests: qf(sP, yP.Ac.BYTES, yP.Ac.harvests),
          itemLevels: qf(sP, yP.Ac.BYTES, yP.Ac.level)
        }, (0, Xf.k)(Object.freeze(AP)), (0, rf.f)()
      }
      idOf(PP) {
        if ("number" === typeof PP) return void 0 === (0, Xf.f)(PP) ? void 0 : PP;
        const JP = (0, Xf.b)(PP);
        return void 0 === JP && Ff.test(PP) ? void 0 === (0, Xf.f)(+PP) ? void 0 : +PP : JP
      }
      getMetaInfo(PP) {
        if (!PP || PP === Wf.e) return Wf.i;
        const JP = this.idOf(PP);
        if (void 0 === JP) throw new Error(`Item ${PP} not found in registry`);
        return this.metaOf(JP)
      }
      blockRootId(PP) {
        return 0 !== PP && void 0 !== (0, Xf.f)(PP) ? this.metaOf(PP).rootId : PP
      }
      metaOf(PP) {
        return this.metas[PP] ??= (0, mf.j)((0, Xf.f)(PP), PP, this.rootIdOf, (0, nA.rootMetaDescOf)(PP))
      }
      getItemId(PP) {
        if (!PP || PP === Wf.e) return 0;
        const JP = this.idOf(PP);
        if (void 0 === JP) throw new Error(`Invalid block name. You sent ${PP}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return JP
      }
      getItemName(PP) {
        if (!PP || PP === Wf.e) return Wf.e;
        const JP = this.idOf(PP);
        if (void 0 === JP) throw new Error(`Item ${PP} not found in registry`);
        return (0, Xf.f)(JP)
      }
      blockNameToBlockId(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (PP === Wf.e) return 0;
        let RP = this.idOf(PP);
        if (void 0 === RP || !this.isBlockId(RP)) {
          const JP = PP.indexOf("|"),
            AP = JP > 0 ? (0, Xf.b)(PP.slice(0, JP)) : void 0;
          RP = void 0 !== AP && this.isBlockId(AP) && (0, nA.rootMetaDescOf)(AP) === PP ? AP : void 0
        }
        if (void 0 !== RP) return RP;
        if (!JP) throw new Error(`Invalid block name. You sent ${PP}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(PP) {
        return PP > 0 && PP < this.props.blockFlags.length
      }
      nameOfId(PP) {
        return 0 !== PP && (0, Xf.f)(PP) || Wf.e
      }
      itemType(PP) {
        const JP = PP ? this.idOf(PP) : void 0;
        if (!JP) return null;
        let RP = this.types.get(JP);
        return void 0 === RP && (RP = Object.freeze({
          id: JP,
          name: (0, Xf.f)(JP),
          meta: this.getMetaInfo(JP),
          stackable: Nf(this.props, JP),
          type: (0, nA.itemTypeNameOf)(JP),
          clipSize: (0, nA.clipSizeOf)(JP),
          scopeType: (0, nA.scopeTypeOf)(JP),
          showsAimingUi: (0, nA.showsAimingUi)(JP)
        }), this.types.set(JP, RP)), RP
      }
      getItemStat(PP, JP) {
        if (Of.c.has(JP)) {
          const RP = "minChargeStateToUse" === JP ? this.getMetaInfo(PP).rootName : this.getItemName(PP),
            AP = this.options.get((0, Of.d)(RP, JP));
          if (null !== AP && void 0 !== AP) return AP
        }
        return this.defaultStat(PP, JP, this.statOf(JP))
      }
      getDisplayName(PP) {
        return this.getItemStat(PP, "displayName")
      }
      getDefaultItemStat(PP, JP) {
        return this.defaultStat(PP, JP, this.statOf(JP))
      }
      statOf(PP) {
        const JP = kf[PP];
        return void 0 === JP && function(PP, JP) {
          throw new Error(`ClientApi.${PP} is not available yet in the wasm client (${JP})`)
        }(`getItemStat("${PP}")`, `a table of the stat: the wasm client answers ${Object.keys(kf).join(", ")}`), JP
      }
      defaultStat(PP, JP, RP) {
        const AP = this.idOf(PP),
          fP = void 0 === AP ? void 0 : RP(this.props, AP);
        return null !== fP && void 0 !== fP || "displayName" !== JP ? fP : this.getItemName(PP)
      }
      getClientOption(PP) {
        return this.options.get(PP)
      }
      getGunStats(PP) {
        return this.getClientOption(`${PP}GunStats`)
      }
      watchClientOption(PP, JP) {
        return this.options.subscribe(PP, JP)
      }
      isSolidBlockId(PP) {
        var JP;
        return 0 !== ((null !== (JP = this.props.blockFlags[PP]) && void 0 !== JP ? JP : 0) & yP.x.Solid)
      }
      isStackableId(PP) {
        return Nf(this.props, PP)
      }
      isFluidBlockId(PP) {
        var JP;
        return 0 !== ((null !== (JP = this.props.blockFlags[PP]) && void 0 !== JP ? JP : 0) & yP.x.Fluid)
      }
      canPlaceOverBlockId(PP) {
        var JP;
        return 0 !== ((null !== (JP = this.props.blockFlags[PP]) && void 0 !== JP ? JP : 0) & yP.x.PlaceOver)
      }
      attachedTopOf(PP) {
        var JP;
        return null !== (JP = this.props.blockAttachedTops[PP]) && void 0 !== JP ? JP : 0
      }
      isDroplessBlockId(PP) {
        return (0, nA.dropsNothing)(PP)
      }
    }

    function Bf(PP, JP) {
      const RP = new Map;
      return (AP, fP) => {
        const sP = JP.idOf(AP),
          SP = void 0 === sP ? null : (AP => {
            let fP = RP.get(AP);
            if (void 0 === fP) {
              const sP = PP.queries.salvageRecipe(AP),
                SP = new DataView(PP.memory().buffer, PP.scratch(), sP),
                GP = [];
              for (let PP = 0; PP + yP.Vd.BYTES <= sP; PP += yP.Vd.BYTES) GP.push(Object.freeze({
                item: JP.nameOfId(yP.Vd.item(SP, PP)),
                amt: yP.Vd.amount(SP, PP)
              }));
              fP = 0 === GP.length ? null : Object.freeze(GP), RP.set(AP, fP)
            }
            return fP
          })(sP);
        if (null === SP || void 0 === fP) return SP;
        const GP = fP <= 0 ? 1 : fP;
        return SP.map((PP => {
          let {
            item: JP,
            amt: RP
          } = PP;
          return {
            item: JP,
            amt: RP * GP
          }
        }))
      }
    }
    var Qf = RP(39746),
      Cf = RP(37075),
      Mf = RP(37270),
      Uf = RP(11319),
      tf = RP(40203),
      bf = RP(44041),
      Vf = RP(55233);
    const Ef = -1,
      uf = new Uint8Array(0),
      Ps = new TextEncoder;

    function Rs(PP) {
      if (null === PP) return null;
      const JP = Ps.encode(PP);
      return JP.byteLength < jP.Ec ? JP : JP.subarray(0, jP.Ec - 1)
    }
    class As {
      constructor(PP) {
        this.deps = PP, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ef, this.keyframesSettled = !1, this.reloadFrom = Ef
      }
      reloadKeyframes() {
        var PP, JP;
        this.keyframesVersion = Ef, this.reloadFrom = null !== (PP = null === (JP = this.view()) || void 0 === JP ? void 0 : JP.version) && void 0 !== PP ? PP : Ef
      }
      setPlayback(PP) {
        const JP = 1 === this.deps.core.FlP(PP);
        return JP && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ef, this.reloadFrom = Ef), JP
      }
      async open(PP, JP) {
        const RP = await this.deps.replay.open(PP, JP);
        return "opening" === RP && (this.reloadKeyframes(), this.deps.recorder.prefetch()), RP
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(PP)), JP)
      }
      setSpeed(PP) {
        this.deps.replay.setSpeed(PP)
      }
      setCameraMode(PP) {
        this.deps.replay.setCameraMode(Vf.b.indexOf(PP))
      }
      view() {
        var PP;
        const JP = yP.t.replayViewPtr(this.deps.apiView(), 0);
        if (0 === JP) return this.lastView = null, null;
        const RP = new DataView(this.deps.buffer(), JP, yP.Pd.BYTES),
          AP = yP.Pd.version(RP, 0),
          fP = this.lastView;
        if (null !== fP && fP.version === AP) return fP;
        const sP = yP.Pd.markIn(RP, 0),
          SP = {
            version: AP,
            state: yP.Pd.state(RP, 0),
            cameraMode: null !== (PP = Vf.b[yP.Pd.cameraMode(RP, 0)]) && void 0 !== PP ? PP : "recording",
            cg: yP.Pd.cg(RP, 0),
            totalTicks: yP.Pd.totalTicks(RP, 0),
            speed: yP.Pd.speed(RP, 0),
            mark: sP === yP.Md ? null : {
              inTick: sP,
              outTick: yP.Pd.markOut(RP, 0)
            },
            editVersion: yP.Pd.editVersion(RP, 0)
          };
        return this.lastView = SP, SP
      }
      keyframes() {
        const PP = this.view();
        if (null === PP) return [];
        PP.version !== this.reloadFrom && (this.reloadFrom = Ef);
        const JP = this.reloadFrom === Ef && PP.state !== jP.id.Cropping && PP.state !== jP.id.None,
          RP = JP ? PP.editVersion : PP.version;
        if (RP === this.keyframesVersion && JP === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: AP
        } = this.deps, fP = AP.HlP(), sP = AP.jx(), SP = [];
        if (0 !== sP && fP > 0) {
          const PP = new DataView(this.deps.buffer(), sP, fP * jP.sc);
          for (let JP = 0; JP < fP; JP++) {
            const RP = JP * jP.sc,
              AP = JP => PP.getFloat64(RP + JP, !0);
            SP.push({
              cg: PP.getUint32(RP + jP.Cc, !0),
              position: [AP(jP.zc), AP(jP.zc + 8), AP(jP.zc + 16)],
              direction: [AP(jP.tc), AP(jP.tc + 8), AP(jP.tc + 16)],
              easing: [AP(jP.xc), AP(jP.xc + 8), AP(jP.xc + 16), AP(jP.xc + 24)]
            })
          }
        }
        return this.keyframesVersion = RP, this.keyframesSettled = JP, this.lastKeyframes = SP, SP
      }
      addKeyframe() {
        const PP = this.deps.apiView(),
          JP = [yP.t.eye(PP, 0, 0), yP.t.eye(PP, 0, 1), yP.t.eye(PP, 0, 2)];
        return this.deps.replay.addKeyframe(JP, function(PP, JP) {
          const RP = Math.cos(JP);
          return [RP * Math.sin(PP), -Math.sin(JP), RP * Math.cos(PP)]
        }(yP.t.heading(PP, 0), yP.t.pitch(PP, 0)))
      }
      setKeyframe(PP) {
        return this.deps.replay.setKeyframe(PP.cg, Float64Array.from([...PP.position, ...PP.direction, ...PP.easing]))
      }
      moveKeyframe(PP, JP) {
        return this.deps.replay.moveKeyframe(PP, JP)
      }
      deleteKeyframes(PP, JP) {
        return this.deps.replay.deleteKeyframes(PP, JP)
      }
      setMark(PP) {
        var JP, RP;
        return this.deps.replay.setMark(null !== (JP = null === PP || void 0 === PP ? void 0 : PP.inTick) && void 0 !== JP ? JP : -1, null !== (RP = null === PP || void 0 === PP ? void 0 : PP.outTick) && void 0 !== RP ? RP : -1)
      }
      crop(PP, JP) {
        const RP = this.deps.replay.crop(PP, JP);
        return RP && this.reloadKeyframes(), RP
      }
      save(PP) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(PP)
      }
      recorderControl(PP) {
        this.deps.recorder.control(PP)
      }
      recorderPrefs(PP, JP) {
        this.deps.recorder.prefs(PP, JP)
      }
      recorderOption(PP, JP) {
        const RP = this.deps.cmd();
        return null !== RP && (0, yP.yf)(RP, 0, PP, null === JP ? uf : Ps.encode(JP))
      }
      recordFlyingText(PP, JP, RP, AP) {
        const fP = this.deps.cmd(),
          sP = Math.max(0, Math.min(4294967295, Math.round(AP)));
        return null !== fP && (0, yP.tf)(fP, 0, JP, RP, sP, Ps.encode(PP))
      }
      recordPlayerKilled(PP, JP, RP, AP) {
        const fP = this.deps.cmd();
        return null !== fP && (0, yP.Af)(fP, 0, PP, JP, Math.max(0, RP), Ps.encode(AP))
      }
      recordKillfeed(PP, JP, RP) {
        var AP, fP;
        const sP = this.deps.cmd(),
          SP = function(PP) {
            const JP = PP.reduce(((PP, JP) => {
                var RP;
                return PP + jA.xb + (null !== (RP = null === JP || void 0 === JP ? void 0 : JP.byteLength) && void 0 !== RP ? RP : 0)
              }), 0),
              RP = new Uint8Array(JP),
              AP = new DataView(RP.buffer);
            let fP = 0;
            for (const SP of PP) {
              var sP;
              AP.setUint16(fP, null !== (sP = null === SP || void 0 === SP ? void 0 : SP.byteLength) && void 0 !== sP ? sP : jP.Ec, !0), fP += jA.xb, null !== SP && (RP.set(SP, fP), fP += SP.byteLength)
            }
            return RP
          }([Rs(PP.name), Rs(PP.colour), Rs(JP.name), Rs(JP.colour), Rs(RP)]);
        return null !== sP && (0, yP.vf)(sP, 0, null !== (AP = PP.id) && void 0 !== AP ? AP : yP.Yc, null !== (fP = JP.id) && void 0 !== fP ? fP : yP.Yc, SP)
      }
      recorderSession(PP, JP) {
        this.deps.recorder.session({
          session: JP,
          lobbyType: PP.lobbyType,
          game: PP.gameNameWithVariation,
          lobby: PP.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.zlP()
      }
      filePartDone(PP, JP) {
        this.deps.recorder.filePartDone(PP, JP)
      }
      fileDone(PP) {
        this.deps.recorder.fileDone(PP)
      }
    }
    const fs = -2147483648;
    class ss {
      constructor(PP) {
        var JP;
        this.deps = PP, this.state = ZA.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (JP = PP.now) && void 0 !== JP ? JP : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var PP, JP, RP;
        return null === (PP = null === (JP = (RP = this.deps).live) || void 0 === JP ? void 0 : JP.call(RP)) || void 0 === PP || PP
      }
      activated(PP) {
        var JP, RP;
        this.live && (this.viewerShown(!0 === (null === (JP = (RP = this.deps).viewerOpen) || void 0 === JP ? void 0 : JP.call(RP))), this.deps.client.recorderSession(PP, (0, Vf.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var PP, JP;
        this.live && (this.state.recording || !0 !== (null === (PP = (JP = this.deps).viewerOpen) || void 0 === PP ? void 0 : PP.call(JP))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(jP.Rc.ToggleRecording)) : this.deps.notify(Uf.d.appCantSave) : this.deps.notify(Uf.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(jP.Rc.SaveClip) : this.deps.notify(Uf.d.appCantSave) : this.deps.notify(Uf.d.clippingNotOn)
      }
      viewerShown(PP) {
        this.live && this.deps.client.recorderControl(PP ? jP.Rc.ViewerOpened : jP.Rc.ViewerClosed)
      }
      setPrefs(PP, JP) {
        if (this.live) {
          const RP = PP && this.deps.canDownload();
          RP && this.releaseOptions(), this.deps.client.recorderPrefs(RP, JP)
        }
      }
      setAllOptions(PP) {
        var JP;
        this.live && (null === (JP = this.heldOptions) || void 0 === JP || JP.clear(), PP.forEach(((PP, JP) => {
          this.sendOption(JP, PP)
        })))
      }
      setOption(PP, JP) {
        this.live && (this.heldOptions ? this.heldOptions.set(PP, JP) : this.sendOption(PP, JP))
      }
      releaseOptions() {
        const PP = this.heldOptions;
        if (PP) {
          this.heldOptions = null;
          for (const [JP, RP] of PP) this.sendOption(JP, RP)
        }
      }
      sendOption(PP, JP) {
        var RP;
        this.deps.client.recorderOption(PP, void 0 === JP || null === JP ? null : null !== (RP = JSON.stringify(JP)) && void 0 !== RP ? RP : null)
      }
      recordFlyingText(PP, JP, RP, AP) {
        this.live && this.deps.client.recordFlyingText(PP, JP, RP, AP)
      }
      recordPlayerKilled(PP, JP, RP, AP) {
        this.live && this.deps.client.recordPlayerKilled(PP, JP, RP, AP)
      }
      recordKillfeed(PP, JP, RP) {
        this.live && this.deps.client.recordKillfeed(PP, JP, RP)
      }
      cg() {
        let PP = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, PP = {
            ...PP,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const JP = Math.floor((this.now() - this.recordingSince) / 1e3);
          JP !== PP.seconds && (PP = {
            ...PP,
            seconds: JP
          })
        }
        this.set(PP)
      }
      onEvent(PP) {
        var JP, RP;
        const {
          notify: AP
        } = this.deps, fP = Uf.d;
        switch (PP.what) {
          case jP.Pc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), AP(fP.recordingStarted);
            break;
          case jP.Pc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && AP(fP.recordingStopped), this.saveState(jP.ed.Recording, "saving");
            break;
          case jP.Pc.RecordingDiscarded:
            this.stopRecording(), AP(fP.recordingDiscarded);
            break;
          case jP.Pc.RecordingTurnedOff:
            this.stopRecording(), AP(fP.recordingTurnedOff);
            break;
          case jP.Pc.LimitReached:
            this.deps.canDownload() && AP(fP.limitReached);
            break;
          case jP.Pc.ClipSaved:
            this.saveState(jP.ed.Clip, "saving");
            break;
          case jP.Pc.ClipEmpty:
            AP(fP.clipEmpty);
            break;
          case jP.Pc.ClippingNotOn:
            AP(fP.clippingNotOn);
            break;
          case jP.Pc.Disallowed:
            AP(fP.disallowed);
            break;
          case jP.Pc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case jP.Pc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case jP.Pc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case jP.Pc.SaveBusy:
            null === (JP = (RP = this.deps).onSaveState) || void 0 === JP || JP.call(RP, PP.kind, "busy"), AP(fP.saveBusy);
            break;
          case jP.Pc.CloseViewerFirst:
            AP(fP.closeViewerFirst)
        }
      }
      fileReady(PP, JP) {
        if (!this.deps.canDownload()) return this.saveState(PP, "failed"), void this.deps.notify(Uf.d.appCantSave);
        this.deps.download(JP), this.saveState(PP, "done"), this.deps.notify(PP === jP.ed.Clip ? Uf.d.clipSaved : Uf.d.recordingSaved)
      }
      failed(PP) {
        this.saveState(PP, "failed"), this.deps.notify(PP === jP.ed.Clip ? Uf.d.clipFailed : Uf.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(ZA.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(PP, JP) {
        var RP, AP;
        null === (RP = (AP = this.deps).onSaveState) || void 0 === RP || RP.call(AP, PP, JP)
      }
      set(PP) {
        PP !== this.state && (this.state = PP, this.deps.onState(PP))
      }
    }
    const Ss = new TextDecoder;

    function Gs(PP, JP, RP, AP) {
      const fP = [];
      for (let sP = 0; sP < AP; sP++) {
        if (JP + jA.xb > RP) return null;
        const AP = PP.getUint16(JP, !0);
        if (JP += jA.xb, AP !== jP.Ec) {
          if (JP + AP > RP) return null;
          fP.push(Ss.decode(new Uint8Array(PP.buffer, PP.byteOffset + JP, AP))), JP += AP
        } else fP.push(null)
      }
      return JP === RP ? fP : null
    }

    function ls(PP, JP) {
      let RP = new DataView(new ArrayBuffer(0)),
        AP = !0;
      const fP = {
        replayFailed: (JP, RP, AP) => {
          PP.replayFailed({
            reason: JP,
            code: RP,
            version: AP
          })
        },
        replayOption: (JP, fP, sP, SP) => {
          const GP = function(PP, JP, RP, AP) {
            switch (JP) {
              case jP.fd.Cleared:
                return 0 === AP ? null : void 0;
              case jP.fd.Text:
                return Ss.decode(new Uint8Array(PP.buffer, PP.byteOffset + RP, AP));
              case jP.fd.Int:
                return AP === Int32Array.BYTES_PER_ELEMENT ? PP.getInt32(RP, !0) : void 0;
              case jP.fd.Double:
                return AP === Float64Array.BYTES_PER_ELEMENT ? PP.getFloat64(RP, !0) : void 0;
              default:
                return
            }
          }(RP, fP, sP, SP);
          void 0 !== GP ? PP.replayOption({
            key: JP,
            value: GP
          }) : AP = !1
        },
        replayUiEvent: (JP, fP, sP, SP, GP, lP) => {
          const wP = function(PP, JP, RP, AP, fP, sP, SP) {
            const GP = sP + SP;
            switch (JP) {
              case jP.hd.FlyingText: {
                const SP = Gs(PP, sP, GP, 1);
                return null !== SP && null !== SP[0] ? {
                  what: JP,
                  SP: RP,
                  sP: AP,
                  angle: fP,
                  contentJson: SP[0]
                } : null
              }
              case jP.hd.PlayerKilled: {
                const AP = Gs(PP, sP, GP, 3);
                return AP ? {
                  what: JP,
                  killstreak: RP,
                  dead: AP[0],
                  killer: AP[1],
                  withItem: AP[2]
                } : null
              }
              case jP.hd.Killfeed: {
                const RP = Gs(PP, sP, GP, 7);
                return RP ? {
                  what: JP,
                  killerId: RP[0],
                  killerName: RP[1],
                  killerColour: RP[2],
                  victimId: RP[3],
                  victimName: RP[4],
                  victimColour: RP[5],
                  withItem: RP[6]
                } : null
              }
              default:
                return null
            }
          }(RP, JP, fP, sP, SP, GP, lP);
          null !== wP ? PP.replayUiEvent(wP) : AP = !1
        },
        replayFilePart: (RP, fP, sP, SP) => {
          const GP = JP();
          sP + SP > GP.byteLength ? AP = !1 : PP.filePart(RP, fP, new Uint8Array(GP, sP, SP).slice())
        },
        replayFileReady: (JP, RP, AP, fP) => {
          PP.fileReady({
            save: JP,
            kind: RP,
            parts: AP,
            bytes: fP
          })
        },
        recorderEvent: (JP, RP, AP) => {
          PP.recorderEvent({
            what: JP,
            kind: RP,
            save: AP
          })
        },
        replayOpened: (JP, AP, fP) => {
          PP.replayOpened(Ss.decode(new Uint8Array(RP.buffer, RP.byteOffset + AP, fP)))
        }
      };
      return (PP, JP, sP, SP) => !(PP < jP.Q.ReplayFailed || PP > jP.Q.RecorderEvent) && (RP = JP, AP = !0, (0, yP.le)(PP, JP, sP, SP, fP) && AP)
    }

    function ws(PP) {
      let JP = null;
      const RP = ls(PP, (() => {
        if (null === JP) throw new Error("a recorder event read outside recorderEventReader's call");
        return JP.buffer
      }));
      return (PP, AP) => {
        JP = AP;
        try {
          ! function(PP, JP) {
            const RP = PP.slice(),
              AP = new DataView(RP.buffer);
            for (let fP = 0; fP < RP.byteLength;) {
              if (fP + jP.P > RP.byteLength) throw new Error(`the recorder module's events end mid-head at ${fP}`);
              const PP = AP.getUint32(fP, !0),
                sP = 65535 & PP,
                SP = PP >>> 16,
                GP = fP + jP.P;
              if (GP + SP > RP.byteLength || !JP(sP, AP, GP, SP)) throw new Error(`the recorder module wrote a malformed event ${sP} (${SP} bytes) at ${fP}`);
              fP = GP + (0, jP.ve)(SP)
            }
          }(PP, RP)
        } finally {
          JP = null
        }
      }
    }
    class Is {
      constructor(PP, JP) {
        this.acks = PP, this.handlers = JP, this.parts = new Map
      }
      onPart(PP, JP, RP) {
        let AP = this.parts.get(PP);
        AP || (AP = [], this.parts.set(PP, AP)), AP[JP] = RP, this.acks.filePartDone(PP, JP)
      }
      onReady(PP) {
        var JP;
        const RP = null !== (JP = this.parts.get(PP.save)) && void 0 !== JP ? JP : [];
        this.parts.delete(PP.save);
        const AP = function(PP, JP, RP) {
          if (PP.length !== JP) return null;
          let AP = 0;
          for (let SP = 0; SP < JP; SP++) {
            if (void 0 === PP[SP]) return null;
            AP += PP[SP].byteLength
          }
          if (AP !== RP) return null;
          if (1 === JP) return PP[0];
          const fP = new Uint8Array(RP);
          let sP = 0;
          for (const SP of PP) fP.set(SP, sP), sP += SP.byteLength;
          return fP
        }(RP, PP.parts, PP.bytes);
        this.acks.fileDone(PP.save), null === AP ? this.handlers.fileIncomplete(PP.save, PP.kind) : this.handlers.fileReady(PP.save, PP.kind, AP)
      }
      onDiscarded(PP) {
        this.parts.delete(PP)
      }
    }

    function gs() {
      return RP.e(82).then((() => RP(68213)))
    }
    class vs {
      constructor(PP) {
        var JP;
        this.deps = PP, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: RP
        } = PP;
        this.recorder = new ss({
          client: RP,
          live: () => {
            var PP;
            return !0 !== (null === (PP = this.viewer) || void 0 === PP ? void 0 : PP.inPlayback)
          },
          viewerOpen: PP.viewerOpen,
          notify: PP.notify,
          download: JP => {
            var RP;
            null === (RP = PP.download) || void 0 === RP || RP.call(PP, JP)
          },
          canDownload: null !== (JP = PP.canDownload) && void 0 !== JP ? JP : () => !0,
          onState: PP.onRecorderState,
          onSaveState: PP.onSaveState
        }), this.parts = new Is(RP, {
          fileReady: (PP, JP, RP) => {
            var AP;
            JP === jP.ed.Edited ? null === (AP = this.viewer) || void 0 === AP || AP.saveDone(RP) : this.recorder.fileReady(JP, RP)
          },
          fileIncomplete: (PP, JP) => {
            this.saveFailed(JP)
          }
        });
        const AP = {
          replayFailed: PP => {
            var JP;
            null === (JP = this.viewer) || void 0 === JP || JP.onFailed(PP)
          },
          replayOption: JP => {
            var RP;
            null === (RP = PP.onReplayOption) || void 0 === RP || RP.call(PP, JP)
          },
          replayUiEvent: JP => {
            var RP;
            null === (RP = PP.onReplayUiEvent) || void 0 === RP || RP.call(PP, JP)
          },
          filePart: (PP, JP, RP) => {
            this.parts.onPart(PP, JP, RP)
          },
          fileReady: PP => {
            this.parts.onReady(PP)
          },
          replayOpened: JP => {
            var RP;
            null === (RP = PP.onReplayOpened) || void 0 === RP || RP.call(PP, JP)
          },
          recorderEvent: PP => {
            var JP;
            switch (PP.what) {
              case jP.Pc.FileDiscarded:
                this.parts.onDiscarded(PP.save);
                break;
              case jP.Pc.SaveFailed:
                this.saveFailed(PP.kind);
                break;
              case jP.Pc.SaveBusy:
                if (null !== (JP = this.viewer) && void 0 !== JP && JP.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(PP);
                break;
              default:
                this.recorder.onEvent(PP)
            }
          }
        };
        this.sink = function(PP, JP) {
          return {
            onReplayEvent: ls(PP, JP)
          }
        }(AP, PP.buffer), this.recorderEvents = ws(AP)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var PP;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (PP = this.deps.loadViewer) && void 0 !== PP ? PP : gs)().catch((PP => {
          throw this.viewerChunk = null, PP
        })), this.viewerChunk.then((PP => (this.viewer ??= new PP.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var PP, JP;
            null === (PP = (JP = this.deps).onViewerChange) || void 0 === PP || PP.call(JP)
          }
        }), this.viewer))))
      }
      activated(PP) {
        this.recorder.activated(PP)
      }
      afterFrame(PP) {
        try {
          PP > 0 && this.recorder.cg()
        } finally {
          var JP;
          null === (JP = this.viewer) || void 0 === JP || JP.afterFrame()
        }
      }
      end() {
        var PP;
        null === (PP = this.viewer) || void 0 === PP || PP.end()
      }
      saveFailed(PP) {
        var JP;
        PP === jP.ed.Edited ? null === (JP = this.viewer) || void 0 === JP || JP.saveFailed(!1) : this.recorder.failed(PP)
      }
    }
    var ys = RP(45156),
      zs = RP(45168),
      ps = RP(6859),
      xs = RP(45288);
    class Ls {
      constructor(PP) {
        this.deps = PP, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(PP, JP) {
        if (!this.deps.live() || 0 === PP && 0 === JP) return;
        const RP = (0, dP.q)(0, performance.now()),
          AP = this.deps.dragScale();
        (0, xs.d)((() => {
          (0, dP.y)(jP.qb.MouseDown, 0, 0, 0, RP), (0, dP.y)(jP.qb.MouseMove, 0, PP * AP, JP * AP, 0), (0, dP.y)(jP.qb.MouseUp, 0, 0, 0, RP)
        }))
      }
      move(PP) {
        var JP, RP;
        this.analogue[0] = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.x) && void 0 !== JP ? JP : 0, this.analogue[1] = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.y) && void 0 !== RP ? RP : 0, this.send()
      }
      holdVertical(PP, JP) {
        const RP = "freeCamUp" === PP ? yP.Tb.Up : yP.Tb.Down;
        this.keys = JP ? this.keys | RP : this.keys & ~RP, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const PP = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== PP && !(0, yP.De)(PP, 0, this.analogue, this.keys)
      }
    }
    var Hs = RP(5745),
      Zs = RP(1214),
      ns = RP(948),
      Ds = RP(115),
      Ts = RP(37026),
      hs = RP(1189),
      as = RP(11227);

    function Ys() {
      const PP = AP.e.get("clientEscMenuOptions"),
        JP = (0, Zs.I)(PP);
      return {
        mouse: (0, Ds.isMobile)() ? JP : PP.mouseSensitivity,
        touch: JP,
        fovPercent: (0, Zs.u)(PP)
      }
    }

    function is() {
      const PP = AP.e.get("clientEscMenuOptions"),
        JP = AP.e.get("isTouchScreen") ? (0, Zs.I)(PP) : PP.mouseSensitivity,
        RP = Ys().mouse;
      return RP > 0 ? JP / RP : 1
    }

    function Ws(PP) {
      const JP = () => {
        PP.setSoundPrefs(AP.e.get("soundVolume"), AP.e.get("soundOnFromAd"))
      };
      let RP = null;
      const fP = () => {
        const {
          showFog: JP,
          enableLighting: fP,
          fogChunkDistance: sP,
          chunkFadeIn: SP
        } = AP.e.get("clientEscMenuOptions"), GP = {
          showFog: JP,
          lighting: fP,
          fogChunks: sP,
          chunkFade: SP,
          cellLight: (0, Hs.i)("cellLight") ? (0, Hs.i)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        RP && (0, jP.de)(RP) === (0, jP.de)(GP) && RP.fogChunks === sP || (RP = GP, PP.setEnvPrefs(RP))
      };
      let sP = null;
      const GP = () => {
        const JP = function() {
          const PP = AP.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: AP.e.get("areNametagsHidden"),
            crouchToggle: PP.crouchIsToggle,
            bhopDisabled: PP.disableBunnyHopping,
            disableBobbing: PP.disableBobbing,
            hitFreezeOff: !PP.hitFreeze,
            hitFreezeFull: PP.hitFreezeFull,
            ezTowering: PP.ezTowering ? (0, ns.i)() : null,
            ezBridging: PP.ezBridging,
            showChunkBorders: PP.showChunkBorders,
            touchWalk: !(0, as.f)(),
            edgeGuard: PP.touchEdgeGuard,
            edgeGuardLong: (0, hs.d)(),
            nametagCutDistance: (0, Ts.h)()
          }
        }();
        (0, iP.Fe)(sP, JP) || (sP = JP, PP.setUiPrefs(JP))
      };
      let lP = null;
      const wP = () => {
        const JP = Ys();
        (0, iP.Fe)(lP, JP) || (lP = JP, PP.setLookPrefs(JP))
      };
      JP(), fP(), GP(), wP();
      const IP = [(0, SP.o)("appManagerUpdated|soundVolume", JP), (0, SP.o)("appManagerUpdated|soundOnFromAd", JP), (0, SP.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        fP(), GP(), wP()
      })), (0, SP.o)(as.b, GP), (0, SP.o)("appManagerUpdated|enabledDebugFeatures", fP), (0, SP.o)("appManagerUpdated|areNametagsHidden", GP), (0, SP.o)("appManagerUpdated|showDistantNametags", GP), (0, Zs.J)(wP)];
      return () => {
        for (const PP of IP) PP()
      }
    }
    var ms = RP(45267),
      Os = RP(45271);
    var rs = (0, Os.b)("lend"),
      Xs = (0, Os.b)("starting"),
      os = (0, Os.b)("generation"),
      Ns = (0, Os.b)("end");
    class cs {
      constructor(PP) {
        this.deps = PP, Object.defineProperty(this, Ns, {
          value: Fs
        }), Object.defineProperty(this, rs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xs, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, os, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, ms.c)(this, rs)[rs] || (0, ms.c)(this, Xs)[Xs]
      }
      async start(PP) {
        if (this.active) return "busy";
        const JP = (0, ms.c)(this, os)[os];
        (0, ms.c)(this, Xs)[Xs] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, ms.c)(this, Xs)[Xs] = !1
        }
        if (JP !== (0, ms.c)(this, os)[os]) return "refused";
        const RP = this.deps.beginSave();
        if (!RP) return "refused";
        const AP = Number(BigInt.asUintN(32, PP)),
          fP = Number(BigInt.asUintN(32, PP >> 32n));
        let sP = "refused";
        return this.deps.recorderCall(((PP, JP) => {
          const SP = RP.editState,
            GP = PP.stage(SP.length);
          0 !== GP ? (new Uint8Array(JP.buffer, GP, SP.length).set(SP), PP.TwP(RP.headLen, AP, fP) && (sP = "sealing")) : sP = "tooLarge"
        }), !0), "sealing" !== sP ? (RP.end(), sP) : ((0, ms.c)(this, rs)[rs] = RP, "sealing")
      }
      beforeRecorderStep() {
        const PP = (0, ms.c)(this, rs)[rs];
        if (!PP) return null;
        let JP = -1,
          RP = 0;
        if (!this.deps.recorderCall((PP => {
            JP = PP.awP(), JP > 0 && (RP = PP.YwP())
          }))) return (0, ms.c)(this, Ns)[Ns](PP, "stopped");
        if (JP < 0) return (0, ms.c)(this, Ns)[Ns](PP, "read");
        if (0 === JP) return null;
        const AP = PP.head(RP, JP);
        let fP = !1;
        if (AP && this.deps.recorderCall(((PP, RP) => {
            const sP = PP.stage(JP);
            0 !== sP && (new Uint8Array(RP.buffer, sP, JP).set(AP), fP = !0)
          }), !0), fP) return null;
        const sP = PP.givenUp();
        this.deps.recorderCall((PP => {
          PP.iwP()
        }));
        const SP = (0, ms.c)(this, Ns)[Ns](PP, sP ? "givenUp" : "stopped");
        return sP && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), SP
      }
      stop() {
        (0, ms.c)(this, os)[os]++;
        const PP = (0, ms.c)(this, rs)[rs];
        PP && (this.deps.recorderCall((PP => {
          PP.iwP()
        })), (0, ms.c)(this, Ns)[Ns](PP, "stopped"))
      }
    }

    function Fs(PP, JP) {
      return (0, ms.c)(this, rs)[rs] = null, PP.end(), JP
    }

    function ks(PP, JP) {
      const RP = new Uint8Array(4),
        AP = new DataView(RP.buffer);
      return AP.setUint8(0, PP ? 1 : 0), AP.setUint16(2, Math.max(0, Math.min(65535, Math.round(JP))), !0), RP
    }

    function qs(PP, JP) {
      return PP > function(PP) {
        return 16777216 + 314572.8 * Math.max(0, PP)
      }(JP) + 33554432
    }
    let es = null;

    function ds(PP) {
      return es ??= async function(PP) {
        const JP = PP.loadInFlight();
        JP && await JP.catch((() => {}));
        if (PP.trapped()) return "trapped";
        if (PP.busy() || !qs(PP.memoryBytes(), PP.clipSeconds())) return "jg";
        PP.unload();
        let RP = !1;
        try {
          RP = await PP.load()
        } catch {
          RP = !1
        }
        if (!RP) return PP.trapped() ? "trapped" : PP.Yy() ? "Yy" : "failed";
        return "recycled"
      }(PP).finally((() => {
        es = null
      })), es
    }
    const Ks = "Replay recording couldn't load, so try again.",
      Bs = "Replay recording stopped working, so reload the page to record replays again.",
      Qs = new Set([jP.Rc.ToggleRecording, jP.Rc.SaveClip]);
    var Cs = (0, Os.b)("bindings"),
      Ms = (0, Os.b)("module"),
      Us = (0, Os.b)("memory"),
      ts = (0, Os.b)("trapped"),
      bs = (0, Os.b)("Yy"),
      Vs = (0, Os.b)("recycleDue"),
      Es = (0, Os.b)("loading"),
      us = (0, Os.b)("generation"),
      PS = (0, Os.b)("viewDrawn"),
      JS = (0, Os.b)("clip"),
      RS = (0, Os.b)("session"),
      AS = (0, Os.b)("control"),
      fS = (0, Os.b)("deferred"),
      sS = (0, Os.b)("coreU8"),
      SS = (0, Os.b)("coreU32"),
      GS = (0, Os.b)("moduleU8"),
      lS = (0, Os.b)("edited"),
      wS = (0, Os.b)("sendSession"),
      IS = (0, Os.b)("checkNotInEvents"),
      gS = (0, Os.b)("clipping"),
      jS = (0, Os.b)("busy"),
      vS = (0, Os.b)("use"),
      yS = (0, Os.b)("ensureLoaded"),
      zS = (0, Os.b)("loadOnce"),
      pS = (0, Os.b)("recycleAfterStep"),
      xS = (0, Os.b)("settleRecycle"),
      LS = (0, Os.b)("load"),
      HS = (0, Os.b)("attach"),
      ZS = (0, Os.b)("resendHeld"),
      nS = (0, Os.b)("recycle"),
      DS = (0, Os.b)("send"),
      TS = (0, Os.b)("unload"),
      hS = (0, Os.b)("dropModule"),
      aS = (0, Os.b)("coreBytes"),
      YS = (0, Os.b)("coreWords"),
      iS = (0, Os.b)("moduleBytes"),
      WS = (0, Os.b)("loadFailed"),
      mS = (0, Os.b)("call"),
      OS = (0, Os.b)("guard"),
      rS = (0, Os.b)("trapOn");
    class XS {
      constructor(PP) {
        this.deps = PP, Object.defineProperty(this, rS, {
          value: AG
        }), Object.defineProperty(this, OS, {
          value: RG
        }), Object.defineProperty(this, mS, {
          value: JG
        }), Object.defineProperty(this, WS, {
          value: PG
        }), Object.defineProperty(this, iS, {
          value: uS
        }), Object.defineProperty(this, YS, {
          value: ES
        }), Object.defineProperty(this, aS, {
          value: VS
        }), Object.defineProperty(this, hS, {
          value: bS
        }), Object.defineProperty(this, TS, {
          value: tS
        }), Object.defineProperty(this, DS, {
          value: US
        }), Object.defineProperty(this, nS, {
          value: MS
        }), Object.defineProperty(this, ZS, {
          value: CS
        }), Object.defineProperty(this, HS, {
          value: QS
        }), Object.defineProperty(this, LS, {
          value: BS
        }), Object.defineProperty(this, xS, {
          value: KS
        }), Object.defineProperty(this, pS, {
          value: dS
        }), Object.defineProperty(this, zS, {
          value: eS
        }), Object.defineProperty(this, yS, {
          value: qS
        }), Object.defineProperty(this, vS, {
          value: kS
        }), Object.defineProperty(this, jS, {
          value: FS
        }), Object.defineProperty(this, gS, {
          value: cS
        }), Object.defineProperty(this, IS, {
          value: NS
        }), Object.defineProperty(this, wS, {
          value: oS
        }), Object.defineProperty(this, Cs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ms, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Us, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ts, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bs, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Vs, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Es, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, us, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, PS, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, JS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, AS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lS, {
          writable: !0,
          value: void 0
        }), (0, ms.c)(this, lS)[lS] = new cs({
          ensureLoaded: () => (0, ms.c)(this, yS)[yS](),
          recorderCall: (PP, JP) => {
            JP && (0, ms.c)(this, IS)[IS]("an edited save's stage");
            const RP = (0, ms.c)(this, mS)[mS](((JP, RP) => (PP(JP, RP), !0)));
            return null !== RP && void 0 !== RP && RP
          },
          beginSave: PP.beginSave,
          givenUp: PP.givenUp
        })
      }
      get active() {
        return null !== (0, ms.c)(this, Ms)[Ms]
      }
      get trapped() {
        return (0, ms.c)(this, ts)[ts]
      }
      get loading() {
        return null !== (0, ms.c)(this, Es)[Es]
      }
      prefetch() {
        (0, ms.c)(this, bs)[bs] || (0, ms.c)(this, ts)[ts] || (0, ms.c)(this, Ms)[Ms] || (0, ms.c)(this, Es)[Es] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, ms.c)(this, PS)[PS] = !0, (0, ms.c)(this, gS)[gS]() && (0, ms.c)(this, vS)[vS]()
      }
      prefs(PP, JP) {
        (0, ms.c)(this, JS)[JS] = {
          on: PP,
          seconds: JP
        }, (0, ms.c)(this, DS)[DS](jP.Nc.Prefs, ks(PP, JP)), PP && (0, ms.c)(this, PS)[PS] && (0, ms.c)(this, vS)[vS]()
      }
      control(PP) {
        const JP = function(PP) {
          return new Uint8Array([PP, 0, 0, 0])
        }(PP);
        if (Qs.has(PP)) {
          if (!(0, ms.c)(this, ts)[ts]) return (0, ms.c)(this, Ms)[Ms] ? void(0, ms.c)(this, DS)[DS](jP.Nc.Control, JP) : ((0, ms.c)(this, AS)[AS] = JP, void(0, ms.c)(this, vS)[vS]());
          this.deps.failed(Bs)
        } else(0, ms.c)(this, bs)[bs] || this.deps.coreCommand(jP.Nc.Control, JP)
      }
      session(PP) {
        (0, ms.c)(this, RS)[RS] = PP, (0, ms.c)(this, wS)[wS](PP)
      }
      filePartDone(PP, JP) {
        (0, ms.c)(this, DS)[DS](jP.Nc.FilePartDone, function(PP, JP) {
          const RP = new Uint8Array(8),
            AP = new DataView(RP.buffer);
          return AP.setUint32(0, PP, !0), AP.setUint32(4, JP, !0), RP
        }(PP, JP))
      }
      fileDone(PP) {
        return (0, ms.c)(this, DS)[DS](jP.Nc.FileDone, function(PP) {
          const JP = new Uint8Array(4);
          return new DataView(JP.buffer).setUint32(0, PP, !0), JP
        }(PP)), (0, ms.c)(this, pS)[pS]()
      }
      saveEdited(PP) {
        return (0, ms.c)(this, IS)[IS]("saveEdited"), (0, ms.c)(this, lS)[lS].start(PP)
      }
      afterFrame() {
        if (!(0, ms.c)(this, Ms)[Ms]) return;
        "read" === (0, ms.c)(this, lS)[lS].beforeRecorderStep() && (0, ms.c)(this, pS)[pS]();
        const PP = (0, ms.c)(this, Vs)[Vs];
        (0, ms.c)(this, Vs)[Vs] = null;
        const JP = (0, ms.c)(this, Ms)[Ms],
          RP = (0, ms.c)(this, Us)[Us];
        if (!JP || !RP) return void(null === PP || void 0 === PP || PP.resolve((0, ms.c)(this, ts)[ts] ? "trapped" : "jg"));
        const {
          core: AP
        } = this.deps, fP = AP.jlP(2);
        let sP, SP, GP, lP, wP = 0,
          IP = 0;
        if (0 !== fP) {
          var gP, jP;
          const PP = (0, ms.c)(this, YS)[YS]();
          wP = null !== (gP = PP[fP >>> 2]) && void 0 !== gP ? gP : 0, IP = null !== (jP = PP[1 + (fP >>> 2)]) && void 0 !== jP ? jP : 0
        }
        try {
          if (IP > 0) {
            const PP = JP.feed(IP);
            0 !== PP && (0, ms.c)(this, iS)[iS](RP).set((0, ms.c)(this, aS)[aS]().subarray(wP, wP + IP), PP)
          }
          sP = JP.step(), SP = JP.OwP(), GP = JP.XwP(), lP = JP.owP()
        } catch (vP) {
          if (!(0, ms.c)(this, rS)[rS](vP)) throw null === PP || void 0 === PP || PP.resolve("jg"), vP;
          return void(null === PP || void 0 === PP || PP.resolve("trapped"))
        }
        if (sP > 0) {
          const PP = AP.IlP(2, sP);
          0 !== PP && (0, ms.c)(this, aS)[aS]().set((0, ms.c)(this, iS)[iS](RP).subarray(SP, SP + sP), PP)
        }
        if (GP > 0) {
          (0, ms.c)(this, fS)[fS] = [];
          try {
            this.deps.events(new Uint8Array(RP.buffer, lP, GP), RP)
          } catch (vP) {
            throw null === PP || void 0 === PP || PP.resolve("jg"), vP
          } finally {
            const PP = (0, ms.c)(this, fS)[fS];
            (0, ms.c)(this, fS)[fS] = null;
            for (const [JP, RP] of PP)(0, ms.c)(this, DS)[DS](JP, RP)
          }
        }
        if (!(0, ms.c)(this, gS)[gS]() && !(0, ms.c)(this, jS)[jS]()) return (0, ms.c)(this, TS)[TS](), void(null === PP || void 0 === PP || PP.resolve("jg"));
        null === PP || void 0 === PP || PP.resolve((0, ms.c)(this, nS)[nS]())
      }
      dispose() {
        (0, ms.c)(this, bs)[bs] = !0, (0, ms.c)(this, TS)[TS]()
      }
    }

    function oS(PP) {
      (0, ms.c)(this, DS)[DS](jP.Nc.Session, function(PP) {
        const JP = new TextEncoder,
          RP = JP.encode(PP.game).subarray(0, 65535),
          AP = JP.encode(PP.lobby).subarray(0, 65535),
          fP = new Uint8Array(22 + RP.length + 2 + AP.length),
          sP = new DataView(fP.buffer);
        sP.setFloat64(0, PP.unixMs, !0), sP.setBigUint64(8, BigInt.asUintN(64, PP.session), !0), sP.setUint8(16, PP.lobbyType);
        let SP = 20;
        for (const GP of [RP, AP]) sP.setUint16(SP, GP.length, !0), fP.set(GP, SP + 2), SP += 2 + GP.length;
        return fP
      }({
        ...PP,
        unixMs: this.deps.unixNow()
      }))
    }

    function NS(PP) {
      false
    }

    function cS() {
      var PP, JP;
      return null !== (PP = null === (JP = (0, ms.c)(this, JS)[JS]) || void 0 === JP ? void 0 : JP.on) && void 0 !== PP && PP
    }

    function FS() {
      const PP = (0, ms.c)(this, Ms)[Ms];
      let JP = !0;
      if (PP) try {
        JP = PP.busy()
      } catch (RP) {
        if (!(0, ms.c)(this, rS)[rS](RP)) throw RP
      }
      return JP || (0, ms.c)(this, lS)[lS].active
    }
    async function kS() {
      !(0, ms.c)(this, bs)[bs] && this.deps.allowed() ? await (0, ms.c)(this, yS)[yS]() : (0, ms.c)(this, AS)[AS] = null
    }

    function qS() {
      return (0, ms.c)(this, ts)[ts] || (0, ms.c)(this, bs)[bs] ? Promise.resolve(!1) : (0, ms.c)(this, Ms)[Ms] ? Promise.resolve(!0) : ((0, ms.c)(this, Es)[Es] ??= (0, ms.c)(this, zS)[zS](), (0, ms.c)(this, Es)[Es])
    }
    async function eS() {
      let PP = !1;
      try {
        return PP = await (0, ms.c)(this, LS)[LS](), PP
      } finally {
        PP || ((0, ms.c)(this, AS)[AS] = null), (0, ms.c)(this, Es)[Es] = null
      }
    }

    function dS() {
      if (!(0, ms.c)(this, Ms)[Ms]) return Promise.resolve((0, ms.c)(this, ts)[ts] ? "trapped" : "jg");
      if (!(0, ms.c)(this, Vs)[Vs]) {
        let PP = () => {};
        const JP = new Promise((JP => {
          PP = JP
        }));
        (0, ms.c)(this, Vs)[Vs] = {
          promise: JP,
          resolve: PP
        }
      }
      return (0, ms.c)(this, Vs)[Vs].promise
    }

    function KS(PP) {
      const JP = (0, ms.c)(this, Vs)[Vs];
      (0, ms.c)(this, Vs)[Vs] = null, null === JP || void 0 === JP || JP.resolve(PP)
    }
    async function BS() {
      let PP = (0, ms.c)(this, Cs)[Cs];
      if (!PP) {
        const JP = (0, ms.c)(this, us)[us];
        try {
          PP = await this.deps.load()
        } catch (RP) {
          return JP === (0, ms.c)(this, us)[us] && await (0, ms.c)(this, WS)[WS](RP), !1
        }
        if (JP !== (0, ms.c)(this, us)[us]) return this.deps.unload(), !1;
        const AP = PP,
          fP = (0, ms.c)(this, OS)[OS]((() => AP.ZlP()));
        if (void 0 === fP) return !1;
        const sP = this.deps.core.nlP();
        if (fP !== sP) return await (0, ms.c)(this, WS)[WS](new Error(`recorder port version ${fP}, the core's ${sP}`)), !1;
        (0, ms.c)(this, Cs)[Cs] = PP
      }
      const JP = PP;
      try {
        if (!(0, ms.c)(this, OS)[OS]((() => ((0, ms.c)(this, Ms)[Ms] = new JP.NwP, (0, ms.c)(this, Us)[Us] = JP.WwP(), !0)))) return !1;
        (0, ms.c)(this, ZS)[ZS]();
        const PP = (0, ms.c)(this, AS)[AS];
        return (0, ms.c)(this, AS)[AS] = null, PP && (0, ms.c)(this, DS)[DS](jP.Nc.Control, PP), (0, ms.c)(this, HS)[HS]()
      } catch (RP) {
        return (0, ms.c)(this, TS)[TS](), await (0, ms.c)(this, WS)[WS](RP), !1
      }
    }

    function QS() {
      return this.deps.core.glP(0), 1 === this.deps.core.glP(1) || ((0, ms.c)(this, TS)[TS](), this.deps.failed(Ks), !1)
    }

    function CS() {
      (0, ms.c)(this, JS)[JS] && (0, ms.c)(this, DS)[DS](jP.Nc.Prefs, ks((0, ms.c)(this, JS)[JS].on, (0, ms.c)(this, JS)[JS].seconds)), (0, ms.c)(this, RS)[RS] && (0, ms.c)(this, wS)[wS]((0, ms.c)(this, RS)[RS])
    }

    function MS() {
      return ds({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var PP, JP;
          return null !== (PP = null === (JP = (0, ms.c)(this, JS)[JS]) || void 0 === JP ? void 0 : JP.seconds) && void 0 !== PP ? PP : 0
        },
        trapped: () => (0, ms.c)(this, ts)[ts],
        busy: () => (0, ms.c)(this, jS)[jS](),
        loadInFlight: () => (0, ms.c)(this, Es)[Es],
        Yy: () => (0, ms.c)(this, bs)[bs],
        unload: () => {
          (0, ms.c)(this, TS)[TS]()
        },
        load: () => (0, ms.c)(this, yS)[yS]()
      })
    }

    function US(PP, JP) {
      (0, ms.c)(this, fS)[fS] ? (0, ms.c)(this, fS)[fS].push([PP, JP]): (0, ms.c)(this, mS)[mS](((RP, AP) => {
        const fP = RP.mwP(JP.length);
        0 !== fP && (new Uint8Array(AP.buffer, fP, JP.length).set(JP), RP.command(PP, JP.length))
      }))
    }

    function tS() {
      (0, ms.c)(this, us)[us]++, (0, ms.c)(this, xS)[xS]("jg"), (0, ms.c)(this, lS)[lS].stop(), this.deps.core.glP(0), (0, ms.c)(this, hS)[hS](), (0, ms.c)(this, ts)[ts] || ((0, ms.c)(this, Cs)[Cs] = null, this.deps.unload())
    }

    function bS() {
      (0, ms.c)(this, mS)[mS]((PP => {
        PP.free()
      })), (0, ms.c)(this, Ms)[Ms] = null, (0, ms.c)(this, Us)[Us] = null, (0, ms.c)(this, GS)[GS] = null
    }

    function VS() {
      var PP;
      const JP = this.deps.coreBuffer();
      return (null === (PP = (0, ms.c)(this, sS)[sS]) || void 0 === PP ? void 0 : PP.buffer) !== JP && ((0, ms.c)(this, sS)[sS] = new Uint8Array(JP)), (0, ms.c)(this, sS)[sS]
    }

    function ES() {
      var PP;
      const JP = this.deps.coreBuffer();
      return (null === (PP = (0, ms.c)(this, SS)[SS]) || void 0 === PP ? void 0 : PP.buffer) !== JP && ((0, ms.c)(this, SS)[SS] = new Uint32Array(JP, 0, JP.byteLength >>> 2)), (0, ms.c)(this, SS)[SS]
    }

    function uS(PP) {
      var JP;
      const RP = PP.buffer;
      return (null === (JP = (0, ms.c)(this, GS)[GS]) || void 0 === JP ? void 0 : JP.buffer) !== RP && ((0, ms.c)(this, GS)[GS] = new Uint8Array(RP)), (0, ms.c)(this, GS)[GS]
    }
    async function PG(PP) {
      await this.deps.staleOr(PP, (() => {
        this.deps.failed(Ks)
      }))
    }

    function JG(PP) {
      const JP = (0, ms.c)(this, Ms)[Ms],
        RP = (0, ms.c)(this, Us)[Us];
      if (JP && RP) return (0, ms.c)(this, OS)[OS]((() => PP(JP, RP)))
    }

    function RG(PP) {
      if (!(0, ms.c)(this, ts)[ts]) try {
        return PP()
      } catch (JP) {
        if (!(0, ms.c)(this, rS)[rS](JP)) throw JP;
        return
      }
    }

    function AG(PP) {
      return PP instanceof WebAssembly.RuntimeError && ((0, ms.c)(this, ts)[ts] = !0, (0, ms.c)(this, Ms)[Ms] = null, (0, ms.c)(this, Us)[Us] = null, (0, ms.c)(this, GS)[GS] = null, (0, ms.c)(this, Cs)[Cs] = null, (0, ms.c)(this, AS)[AS] = null, (0, ms.c)(this, xS)[xS]("trapped"), this.deps.core.glP(0), (0, ms.c)(this, lS)[lS].stop(), this.deps.crash(this.deps.markTrapped(PP)), this.deps.failed(Bs), !0)
    }
    var fG = RP(42671);
    const sG = new Map([
      ["skyblock", () => RP.e(66).then((() => RP(42664)))]
    ]);

    function SG(PP) {
      const JP = sG.get(PP);
      return JP ? JP().then((() => {
        const JP = (0, fG.d)(PP);
        if (!JP) throw new Error(`${PP}'s replay hook module registered no hook`);
        return JP
      })) : null
    }
    class GG {
      constructor(PP) {
        this.deps = PP, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(PP) {
        if (this.pending.clear(), PP === this.game && null !== this.hook) return void(this.all = !0);
        const JP = ++this.generation;
        this.game = PP, this.hook = null, this.all = !1;
        const RP = this.deps.loadHook(PP);
        null === RP || void 0 === RP || RP.then((PP => {
          JP === this.generation && (this.hook = PP, this.all = !0)
        }), (PP => {
          JP === this.generation && this.deps.onError(PP)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(PP) {
        null === this.hook || this.all || this.pending.set(PP, !0)
      }
      entityInfoChanged(PP) {
        null === this.hook || this.all || this.pending.has(PP) || this.pending.set(PP, !1)
      }
      flush(PP) {
        const {
          hook: JP
        } = this;
        if (null === JP || !PP || !this.all && 0 === this.pending.size) return;
        const RP = this.deps.cmd();
        if (null === RP) return;
        const {
          api: AP
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: PP,
            count: JP
          } = fA(AP, this.ids);
          this.ids = PP;
          for (let RP = 0; RP < JP; RP++) this.pending.set(PP[RP], !0)
        }
        const fP = this.ids = sA(this.ids, this.pending.size);
        let sP = 0;
        for (const wP of this.pending.keys()) fP[sP++] = wP;
        const SP = [],
          GP = SA(AP, fP, sP, ((PP, JP) => {
            null !== JP && SP.push({
              serverId: PP,
              info: JP,
              spawned: !0 === this.pending.get(PP)
            })
          }));
        if (GP) {
          this.pending.clear();
          for (const {
              serverId: PP,
              info: AP,
              spawned: fP
            }
            of SP) try {
            JP(AP, {
              setFacingTolerance: JP => {
                null === JP && fP || YR(RP, PP, JP) || this.pending.set(PP, fP)
              }
            })
          } catch (lP) {
            this.deps.onError(lP)
          }
        }
      }
    }
    var lG = (0, Os.b)("bindings"),
      wG = (0, Os.b)("module"),
      IG = (0, Os.b)("memory"),
      gG = (0, Os.b)("trapped"),
      jG = (0, Os.b)("generation"),
      vG = (0, Os.b)("loading"),
      yG = (0, Os.b)("lend"),
      zG = (0, Os.b)("givenUp"),
      pG = (0, Os.b)("afterSave"),
      xG = (0, Os.b)("opens"),
      LG = (0, Os.b)("saveAskedAt"),
      HG = (0, Os.b)("unload"),
      ZG = (0, Os.b)("dropModule"),
      nG = (0, Os.b)("loadFailed"),
      DG = (0, Os.b)("saveReadsBody"),
      TG = (0, Os.b)("command"),
      hG = (0, Os.b)("call"),
      aG = (0, Os.b)("guard"),
      YG = (0, Os.b)("trapOn");
    class iG {
      constructor(PP) {
        this.deps = PP, Object.defineProperty(this, YG, {
          value: cG
        }), Object.defineProperty(this, aG, {
          value: NG
        }), Object.defineProperty(this, hG, {
          value: oG
        }), Object.defineProperty(this, TG, {
          value: XG
        }), Object.defineProperty(this, DG, {
          get: rG,
          set: void 0
        }), Object.defineProperty(this, nG, {
          value: OG
        }), Object.defineProperty(this, ZG, {
          value: mG
        }), Object.defineProperty(this, HG, {
          value: WG
        }), Object.defineProperty(this, lG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, jG, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, vG, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, yG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xG, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, LG, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, ms.c)(this, wG)[wG] && null === (0, ms.c)(this, pG)[pG]
      }
      async open(PP, JP) {
        if ((0, ms.c)(this, gG)[gG]) return jP.ad.ModuleTrap;
        let RP = (0, ms.c)(this, lG)[lG];
        if (!RP) {
          const PP = (0, ms.c)(this, jG)[jG];
          (0, ms.c)(this, vG)[vG]++;
          try {
            RP = await this.deps.load()
          } catch (fP) {
            return (0, ms.c)(this, vG)[vG]--, PP !== (0, ms.c)(this, jG)[jG] ? "stopped" : (0, ms.c)(this, nG)[nG](fP, JP)
          }
          if ((0, ms.c)(this, vG)[vG]--, PP !== (0, ms.c)(this, jG)[jG]) return (0, ms.c)(this, lG)[lG] || 0 !== (0, ms.c)(this, vG)[vG] || (0, ms.c)(this, gG)[gG] || this.deps.unload(), "stopped";
          if ((0, ms.c)(this, gG)[gG]) return jP.ad.ModuleTrap;
          const AP = RP.ZlP(),
            sP = this.deps.core.nlP();
          if (AP !== sP) return (0, ms.c)(this, nG)[nG](new Error(`replay port version ${AP}, the core's ${sP}`), JP);
          (0, ms.c)(this, lG)[lG] = RP
        }
        if (!(0, ms.c)(this, wG)[wG]) {
          const PP = RP;
          if (!(0, ms.c)(this, aG)[aG]((() => {
              (0, ms.c)(this, wG)[wG] = new PP.cwP, (0, ms.c)(this, IG)[IG] = PP.FwP()
            }))) return jP.ad.ModuleTrap
        }
        let AP = !1;
        return (0, ms.c)(this, hG)[hG](((JP, RP) => {
          null !== (0, ms.c)(this, pG)[pG] && JP.step(0, 0);
          const fP = JP.stage(PP.length);
          0 !== fP && (new Uint8Array(RP.buffer, fP, PP.length).set(PP), JP.open(), (0, ms.c)(this, zG)[zG] = (0, ms.c)(this, yG)[yG], (0, ms.c)(this, pG)[pG] = null, (0, ms.c)(this, xG)[xG]++, AP = !0)
        })) ? AP ? "opening" : jP.ad.TooLarge : jP.ad.ModuleTrap
      }
      beforeFrame(PP) {
        const JP = (0, ms.c)(this, wG)[wG],
          RP = (0, ms.c)(this, IG)[IG];
        if (!JP || !RP || null !== (0, ms.c)(this, pG)[pG]) return;
        const {
          core: AP
        } = this.deps, fP = AP.LlP(PP);
        if (fP < 0) return;
        const sP = Math.floor(fP);
        let SP, GP;
        try {
          SP = JP.step(sP, fP - sP), GP = JP.OwP()
        } catch (wP) {
          return void(0, ms.c)(this, YG)[YG](wP)
        }
        const lP = AP.IlP(1, SP);
        if (0 === lP) {
          const PP = (0, ms.c)(this, hG)[hG]((PP => {
            PP.close()
          }));
          if (!PP) return;
          return (0, ms.c)(this, DG)[DG] ? (0, ms.c)(this, pG)[pG] = "drop" : (0, ms.c)(this, ZG)[ZG](), void AP.xlP(jP.ad.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), lP, SP).set(new Uint8Array(RP.buffer, GP, SP))
      }
      play() {
        (0, ms.c)(this, TG)[TG]((PP => {
          PP.play()
        }))
      }
      pause() {
        (0, ms.c)(this, TG)[TG]((PP => {
          PP.pause()
        }))
      }
      seek(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, ms.c)(this, TG)[TG]((RP => {
          RP.seek(PP, JP)
        }))
      }
      setMark(PP, JP) {
        return (0, ms.c)(this, TG)[TG]((RP => {
          RP.kwP(PP, JP)
        }))
      }
      addKeyframe(PP, JP) {
        return (0, ms.c)(this, TG)[TG]((RP => {
          RP.qwP(PP[0], PP[1], PP[2], JP[0], JP[1], JP[2])
        }))
      }
      setKeyframe(PP, JP) {
        return (0, ms.c)(this, TG)[TG]((RP => {
          RP.ewP(PP, JP)
        }))
      }
      moveKeyframe(PP, JP) {
        return (0, ms.c)(this, TG)[TG]((RP => {
          RP.KwP(PP, JP)
        }))
      }
      deleteKeyframes(PP, JP) {
        return (0, ms.c)(this, TG)[TG]((RP => {
          RP.BwP(PP, JP)
        }))
      }
      crop(PP, JP) {
        return null === (0, ms.c)(this, yG)[yG] && (0, ms.c)(this, TG)[TG]((RP => {
          RP.crop(PP, JP)
        }))
      }
      beginSave() {
        const PP = (0, ms.c)(this, LG)[LG];
        if ((0, ms.c)(this, LG)[LG] = null, null !== PP && PP !== (0, ms.c)(this, xG)[xG]) return null;
        let JP = 0,
          RP = null;
        if ((0, ms.c)(this, hG)[hG](((PP, AP) => {
            JP = PP.save(), 0 !== JP && (RP = new Uint8Array(AP.buffer, PP.QwP(), PP.CwP()).slice())
          })), 0 === JP || !RP) return null;
        const AP = {
          headLen: JP,
          editState: RP,
          givenUp: () => (0, ms.c)(this, zG)[zG] === AP,
          head: (PP, JP) => {
            if ((0, ms.c)(this, yG)[yG] !== AP || !(0, ms.c)(this, DG)[DG]) return null;
            let RP = null;
            return (0, ms.c)(this, hG)[hG](((AP, fP) => {
              const sP = AP.MwP();
              0 !== sP && PP >= 0 && JP >= 0 && PP + JP <= sP && (RP = new Uint8Array(fP.buffer, AP.UwP() + PP, JP))
            })), RP
          },
          end: () => {
            if ((0, ms.c)(this, yG)[yG] !== AP) return;
            (0, ms.c)(this, yG)[yG] = null, (0, ms.c)(this, zG)[zG] = null, (0, ms.c)(this, hG)[hG]((PP => {
              PP.twP()
            }));
            const PP = (0, ms.c)(this, pG)[pG];
            (0, ms.c)(this, pG)[pG] = null, "unload" === PP ? (0, ms.c)(this, HG)[HG]() : "drop" === PP && (0, ms.c)(this, ZG)[ZG]()
          }
        };
        return (0, ms.c)(this, yG)[yG] = AP, AP
      }
      askSave() {
        (0, ms.c)(this, LG)[LG] = (0, ms.c)(this, xG)[xG]
      }
      setSpeed(PP) {
        (0, ms.c)(this, TG)[TG]((JP => {
          JP.bwP(PP)
        }))
      }
      setCameraMode(PP) {
        (0, ms.c)(this, TG)[TG]((JP => {
          JP.VwP(PP)
        }))
      }
      close() {
        (0, ms.c)(this, TG)[TG]((PP => {
          PP.close()
        }))
      }
      stop() {
        (0, ms.c)(this, jG)[jG]++, (0, ms.c)(this, DG)[DG] && ((0, ms.c)(this, hG)[hG]((PP => {
          PP.close()
        })), (0, ms.c)(this, wG)[wG]) ? (0, ms.c)(this, pG)[pG] = "unload" : (0, ms.c)(this, HG)[HG]()
      }
    }

    function WG() {
      (0, ms.c)(this, ZG)[ZG](), (0, ms.c)(this, gG)[gG] || ((0, ms.c)(this, lG)[lG] = null, this.deps.unload())
    }

    function mG() {
      (0, ms.c)(this, hG)[hG]((PP => {
        PP.free()
      })), (0, ms.c)(this, wG)[wG] = null, (0, ms.c)(this, IG)[IG] = null
    }
    async function OG(PP, JP) {
      return await this.deps.staleOr(PP, (() => {}), {
        beforeReload: JP
      }) ? "reloading" : jP.ad.ModuleLoad
    }

    function rG() {
      return null !== (0, ms.c)(this, yG)[yG] && (0, ms.c)(this, zG)[zG] !== (0, ms.c)(this, yG)[yG]
    }

    function XG(PP) {
      return null === (0, ms.c)(this, pG)[pG] && (0, ms.c)(this, hG)[hG](PP)
    }

    function oG(PP) {
      const JP = (0, ms.c)(this, wG)[wG],
        RP = (0, ms.c)(this, IG)[IG];
      return !(!JP || !RP) && (0, ms.c)(this, aG)[aG]((() => {
        PP(JP, RP)
      }))
    }

    function NG(PP) {
      if ((0, ms.c)(this, gG)[gG]) return !1;
      try {
        return PP(), !0
      } catch (JP) {
        return (0, ms.c)(this, YG)[YG](JP), !1
      }
    }

    function cG(PP) {
      if (!(PP instanceof WebAssembly.RuntimeError)) throw PP;
      (0, ms.c)(this, gG)[gG] = !0, (0, ms.c)(this, wG)[wG] = null, (0, ms.c)(this, IG)[IG] = null, (0, ms.c)(this, lG)[lG] = null, this.deps.crash(this.deps.markTrapped(PP)), this.deps.core.xlP(jP.ad.ModuleTrap)
    }
    var FG = RP(8531),
      kG = RP(45405);
    const qG = "[bloxd-wasm-client]";
    const eG = String(fs);

    function dG(PP) {
      return null === PP || PP === eG ? void 0 : PP
    }

    function KG(PP) {
      var JP, RP, AP, fP, sP, GP, lP;
      switch (PP.what) {
        case jP.hd.FlyingText: {
          let JP;
          try {
            JP = JSON.parse(PP.contentJson)
          } catch (wP) {
            return void console.warn(`${qG} a replay's flying text isn't JSON`, wP)
          }
          SP.m.lg("forceFlyingMiddleMessage", {
            content: JP,
            sP: PP.sP,
            angle: PP.angle,
            SP: PP.SP
          });
          break
        }
        case jP.hd.PlayerKilled:
          (0, kG.f)({
            kind: "killed",
            body: {
              deadEId: null !== (JP = dG(PP.dead)) && void 0 !== JP ? JP : "",
              killerEId: dG(PP.killer),
              withItem: null !== (RP = PP.withItem) && void 0 !== RP ? RP : "",
              killstreak: PP.killstreak
            }
          });
          break;
        case jP.hd.Killfeed:
          (0, kG.f)({
            kind: "custom",
            body: {
              killer: {
                eId: dG(PP.killerId),
                name: null !== (AP = PP.killerName) && void 0 !== AP ? AP : void 0,
                colour: null !== (fP = PP.killerColour) && void 0 !== fP ? fP : void 0
              },
              victim: {
                eId: dG(PP.victimId),
                name: null !== (sP = PP.victimName) && void 0 !== sP ? sP : void 0,
                colour: null !== (GP = PP.victimColour) && void 0 !== GP ? GP : void 0
              },
              withItem: null !== (lP = PP.withItem) && void 0 !== lP ? lP : ""
            }
          })
      }
    }
    const BG = "[bloxd-wasm-client]";

    function QG(PP) {
      if (void 0 === PP || null === PP || "" === PP) return null;
      const JP = Number(PP);
      return Number.isInteger(JP) && JP > fs && JP <= 2147483647 ? JP : null
    }

    function CG(PP) {
      return {
        id: QG(PP.eId),
        name: "string" === typeof PP.name ? PP.name : null,
        colour: "string" === typeof PP.colour ? PP.colour : null
      }
    }

    function MG(PP) {
      const JP = (0, zs.k)(jA.pc.PlayerKilled, (JP => {
          var RP, AP;
          const fP = (0, ys.f)(JP);
          if (!(0, ys.b)(fP)) return;
          const {
            deadEId: sP,
            killerEId: SP,
            withItem: GP,
            killstreak: lP
          } = fP;
          PP.recordPlayerKilled(null !== (RP = QG(sP)) && void 0 !== RP ? RP : fs, null !== (AP = QG(SP)) && void 0 !== AP ? AP : fs, "number" === typeof lP ? lP : 0, "string" === typeof GP ? GP : "")
        })),
        RP = (0, zs.k)(jA.pc.CustomKillfeed, (JP => {
          const RP = (0, ys.f)(JP);
          if (!(0, ys.b)(RP) || !(0, ys.b)(RP.killer) || !(0, ys.b)(RP.victim)) return;
          const {
            killer: AP,
            victim: fP,
            withItem: sP
          } = RP;
          PP.recordKillfeed(CG(AP), CG(fP), "string" === typeof sP ? sP : null)
        }));
      return () => {
        JP(), RP()
      }
    }

    function UG(PP) {
      let JP = null;
      const RP = () => {
        const {
          enableClipping: RP,
          clipDurationSeconds: fP
        } = AP.e.get("clientEscMenuOptions"), sP = `${RP}:${fP}`;
        sP !== JP && (JP = sP, PP.recorder.setPrefs(RP, fP))
      };
      return RP(), (0, SP.o)("appManagerUpdated|clientEscMenuOptions", RP)
    }
    const tG = "replayModule",
      bG = "recorderModule",
      VG = 64 << 20;

    function EG(PP, JP, RP) {
      return function() {
        return PP.isStopped ? RP : JP(...arguments)
      }
    }
    const uG = {
      open: () => Promise.reject(new Error(Uf.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Pl() {
      return RP.e(86).then((() => RP(68258)))
    }

    function Jl(PP) {
      (0, Uf.k)({
        text: PP,
        type: "Error"
      })
    }
    class Rl {
      constructor(PP) {
        this.deps = PP, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: JP,
          api: AP,
          core: fP
        } = PP, sP = () => PP.memory().buffer, SP = () => JP.isStopped ? null : JP.rings.cmd, GP = EG(JP, ((PP, JP) => fP.IlP(PP, JP)), 0), lP = () => fP.nlP();
        let wP = null;
        this.replay = new iG({
          core: {
            LlP: EG(JP, (PP => fP.LlP(PP)), -1),
            IlP: GP,
            nlP: lP,
            xlP: EG(JP, (PP => {
              fP.xlP(PP)
            }), void 0)
          },
          coreBuffer: sP,
          load: async () => (wP = await RP.e(87).then((() => RP(68270))), wP.loadReplayModule()),
          unload: () => {
            var PP;
            null === (PP = wP) || void 0 === PP || PP.unloadReplayModule()
          },
          markTrapped: PP => wP ? wP.markReplayTrapped(PP) : new Error(String(PP)),
          staleOr: (JP, RP, AP) => PP.staleOr(tG, JP, RP, AP),
          crash: JP => {
            PP.reportFault(tG, JP)
          }
        });
        let IP = null;
        this.recorder = new XS({
          core: {
            glP: EG(JP, (PP => fP.glP(PP)), 0),
            jlP: EG(JP, (PP => fP.jlP(PP)), 0),
            IlP: GP,
            nlP: lP
          },
          coreCommand: (PP, JP) => {
            var RP, AP;
            return null !== (RP = null === (AP = SP()) || void 0 === AP ? void 0 : AP.writeCmd(PP, 0, JP)) && void 0 !== RP && RP
          },
          coreBuffer: sP,
          load: async () => (IP = await Pl(), IP.loadRecorderModule()),
          prefetch: () => {
            Pl().then((PP => PP.prefetchRecorderModule())).catch((PP => {
              console.warn(`${BG} the recorder module didn't prefetch, so a save loads it:`, PP)
            }))
          },
          unload: () => {
            var PP;
            null === (PP = IP) || void 0 === PP || PP.unloadRecorderModule()
          },
          markTrapped: PP => IP ? IP.markRecorderTrapped(PP) : new Error(String(PP)),
          memoryBytes: () => {
            var PP, JP;
            return null !== (PP = null === (JP = IP) || void 0 === JP ? void 0 : JP.recorderMemoryBytes()) && void 0 !== PP ? PP : 0
          },
          staleOr: (JP, RP) => PP.staleOr(bG, JP, RP),
          crash: JP => {
            PP.reportFault(bG, JP)
          },
          allowed: () => !0 === PP.options.get("canRecordReplays"),
          failed: PP => {
            this.runtime.recorder.stopped(), Jl(PP)
          },
          events: (PP, JP) => {
            this.runtime.recorderEvents(PP, JP)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Jl,
          unixNow: () => Date.now()
        });
        const gP = new As({
          core: {
            FlP: EG(JP, (PP => fP.FlP(PP)), 0),
            zlP: EG(JP, (() => {
              fP.zlP()
            }), void 0),
            jx: EG(JP, (() => fP.jx()), 0),
            HlP: EG(JP, (() => fP.HlP()), 0)
          },
          buffer: sP,
          apiView: () => AP.apiView,
          cmd: SP,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new GG({
          api: AP,
          cmd: SP,
          loadHook: SG,
          onError: PP => {
            console.warn(`${BG} the recorded game's replay hooks:`, PP)
          }
        });
        const jP = new vs({
          client: gP,
          buffer: sP,
          setHoldDraws: PP => {
            JP.setHoldDraws(PP)
          },
          notify: Uf.k,
          onRecorderState: () => {
            var PP;
            null === (PP = (0, bf.h)()) || void 0 === PP || PP.recorderChanged()
          },
          onViewerChange: () => {
            var PP;
            null === (PP = (0, bf.h)()) || void 0 === PP || PP.viewerChanged()
          },
          onReplayOption: JP => {
            ! function(PP, JP) {
              var RP, AP;
              const fP = jA.wb[JP.key];
              if (void 0 === fP) return;
              let sP = null !== (RP = JP.value) && void 0 !== RP ? RP : JSON.parse(JSON.stringify(null !== (AP = FG.b[fP]) && void 0 !== AP ? AP : null));
              if (null !== JP.value && JP.key < jA.Xb.Environment && "string" === typeof sP) try {
                sP = JSON.parse(sP)
              } catch (SP) {
                return void console.warn(`${qG} a replay's ${fP} isn't JSON`, SP)
              }
              PP.applyNewClientOptions({
                [fP]: sP
              })
            }(PP.options, JP)
          },
          onReplayUiEvent: KG,
          onReplayOpened: JP => {
            this.entityHooks.opened((0, iP.ec)(JP)), PP.replayShaderPack(JP)
          },
          meshPending: () => {
            var PP, RP;
            return null !== (PP = null === (RP = JP.lastHeader) || void 0 === RP ? void 0 : RP.renderPending) && void 0 !== PP ? PP : 0
          },
          viewerOpen: tf.d,
          download: PP => {
            (0, Cf.l)(PP)
          },
          canDownload: Cf.i
        });
        this.runtime = jP, AP.replay = jP.sink, (0, bf.t)(jP);
        const vP = new Ls({
          live: () => {
            var PP;
            return !JP.isStopped && !0 === (null === (PP = jP.currentViewer) || void 0 === PP ? void 0 : PP.inPlayback)
          },
          cmd: SP,
          dragScale: is
        });
        this.freecam = vP, (0, bf.p)(vP), this.recordedOptions = function(PP, JP) {
          const RP = jA.wb,
            AP = RP.map(((RP, AP) => JP.subscribe(RP, (JP => {
              PP.setOption(AP, JP)
            }))));
          return {
            sendAll() {
              PP.setAllOptions(RP.map((PP => JP.get(PP))))
            },
            stop() {
              for (const PP of AP) PP()
            }
          }
        }(jP.recorder, PP.options), this.stops = [(0, DA.i)((PP => {
          vP.flush();
          try {
            this.replay.beforeFrame(PP)
          } catch (JP) {
            this.deps.reportFault("replayFrame", JP)
          }
        })), (0, DA.y)(((PP, JP) => {
          try {
            this.recorder.afterFrame(), JP && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (RP) {
            this.deps.reportFault("recorderFrame", RP)
          }
          try {
            jP.afterFrame(PP)
          } catch (RP) {
            this.deps.reportFault("replayRuntime", RP)
          }
        })), UG(jP), () => {
          this.recordedOptions.stop()
        }, MG(jP.recorder), (0, ps.g)((PP => {
          let {
            action: JP,
            down: RP
          } = PP;
          var AP;
          RP && (null === (AP = (0, bf.h)()) || void 0 === AP || AP.keyDown(JP))
        }))];
        const yP = () => {
          const PP = jP.currentViewer;
          return !0 === (null === PP || void 0 === PP ? void 0 : PP.isOpen) ? PP : null
        };
        (0, Mf.c)({
          open: (PP, JP) => this.open(PP, JP),
          replayKey: () => {
            var PP, JP;
            return null !== (PP = null === (JP = yP()) || void 0 === JP ? void 0 : JP.id) && void 0 !== PP ? PP : null
          },
          maxBytes: VG,
          saveRefusal: () => {
            var PP, JP;
            return null !== (PP = null === (JP = yP()) || void 0 === JP ? void 0 : JP.saveRefusal) && void 0 !== PP ? PP : null
          },
          encode: () => {
            var PP, JP;
            return null !== (PP = null === (JP = yP()) || void 0 === JP ? void 0 : JP.save()) && void 0 !== PP ? PP : Promise.resolve(null)
          },
          fileHandle: () => {
            var PP, JP;
            return null !== (PP = null === (JP = jP.currentViewer) || void 0 === JP ? void 0 : JP.fileHandle) && void 0 !== PP ? PP : null
          },
          markSaved: (PP, JP) => {
            var RP;
            null === (RP = jP.currentViewer) || void 0 === RP || RP.markSaved(PP, JP)
          }
        })
      }
      netEvent(PP) {
        if ("connection" === PP.type)
          if (PP.phase === jP.z.Activated) {
            this.activeConn = PP.conn;
            const JP = this.deps.sessionInfo(PP.conn);
            null !== JP && (this.runtime.activated({
              lobbyType: (0, WP.B)(JP.lobbyName),
              gameNameWithVariation: JP.gameNameWithVariation,
              lobbyName: JP.lobbyName
            }), this.recordedOptions.sendAll())
          } else PP.phase !== jP.z.Left && PP.phase !== jP.z.Closed || PP.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const PP of this.stops) PP();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, bf.k)() === this.runtime && (0, bf.t)(null), (0, bf.i)() === this.freecam && (0, bf.p)(null), (0, Mf.c)(uG), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(PP, JP) {
        const {
          running: RP
        } = this.deps;
        if (RP.isStopped) throw new Error(Uf.d.coreStopped.text);
        if (PP.byteLength > VG) throw new Error(Uf.d.cantOpen.text);
        let AP;
        try {
          AP = await async function(PP) {
            const JP = await PP.loadViewer();
            return JP.inPlayback || (0, DA.L)().leaveGame(null), JP
          }(this.runtime)
        } catch (fP) {
          throw console.warn(`${BG} the replay viewer didn't load`, fP), new Error(Uf.d.viewerLoadFailed.text)
        }
        if (RP.isStopped) throw new Error(Uf.d.coreStopped.text);
        await AP.open(PP, JP)
      }
    }
    var Al = RP(39524),
      fl = RP(39608),
      sl = RP(45323),
      Sl = RP(45365),
      Gl = RP(3042);
    const ll = [1e3, 3e3, 9e3];
    class wl {
      constructor(PP) {
        this.host = PP, this.sets = new Map, this.table = [], this.generation = 0, this.Yy = !1
      }
      onEvent(PP) {
        const JP = function(PP) {
          if (PP.byteLength !== jP.qd) return null;
          const JP = new DataView(PP.buffer, PP.byteOffset, PP.byteLength);
          return {
            want: JP.getUint16(0, !0),
            release: JP.getUint16(2, !0)
          }
        }(PP);
        JP && !this.Yy && (JP.release !== jP.rd && this.release(JP.release), JP.want !== jP.rd && this.want(JP.want))
      }
      reset(PP) {
        if (!this.Yy) {
          for (const [PP, JP] of this.sets) "ready" === JP.state && this.releaseAll(JP.distinct), this.sets.delete(PP);
          this.table = PP, this.generation++
        }
      }
      dispose() {
        if (this.Yy) return;
        this.Yy = !0, this.generation++, this.table = [];
        const PP = [...this.sets.values()];
        this.sets.clear();
        let JP = null;
        for (const AP of PP)
          for (const PP of "ready" === AP.state ? AP.distinct : []) try {
            this.host.vGP(PP)
          } catch (RP) {
            JP ??= {
              error: RP
            }
          }
        if (JP) throw JP.error
      }
      isReady(PP) {
        var JP;
        return "ready" === (null === (JP = this.sets.get(PP)) || void 0 === JP ? void 0 : JP.state)
      }
      want(PP) {
        const JP = this.sets.get(PP);
        if ("loading" === (null === JP || void 0 === JP ? void 0 : JP.state)) return JP.wanted = !0, void this.capAnswer(PP, JP);
        if ("ready" === (null === JP || void 0 === JP ? void 0 : JP.state)) return void this.host.sendReady(gl(PP, JP.images, JP.size));
        const RP = this.table[PP];
        if (!RP || 1 !== RP.urls.length && RP.urls.length !== jA.kc.CubeFaces) return this.host.sendReady(jl(PP)), void this.host.onLoadFailed(PP, "", new Error(`no image set ${PP}`));
        const AP = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(PP, AP), this.load(PP, RP, AP, this.generation, 0), this.capAnswer(PP, AP)
      }
      capAnswer(PP, JP) {
        this.host.wait(4e3, (() => {
          this.sets.get(PP) === JP && JP.wanted && this.host.sendReady(jl(PP))
        }))
      }
      load(PP, JP, RP, AP, fP) {
        const sP = [...new Set(JP.urls)];
        Promise.allSettled(sP.map((PP => this.host.loadImage(PP, JP.orientation)))).then((SP => {
          const GP = SP.flatMap((PP => "fulfilled" === PP.status ? [PP.value] : [])),
            lP = AP === this.generation && this.sets.get(PP) === RP,
            wP = SP.findIndex((PP => "rejected" === PP.status));
          if (!lP || !RP.wanted) return this.Yy ? void this.releaseAfterDispose(GP.map(Il)) : (this.releaseAll(GP.map(Il)), void(lP && this.sets.delete(PP)));
          wP < 0 ? this.loaded(PP, JP, sP, GP) : (this.releaseAll(GP.map(Il)), this.host.sendReady(jl(PP)), fP < ll.length ? this.host.wait(ll[fP], (() => {
            AP === this.generation && this.sets.get(PP) === RP && (RP.wanted ? this.load(PP, JP, RP, AP, fP + 1) : this.sets.delete(PP))
          })) : (this.sets.delete(PP), this.host.onLoadFailed(PP, sP[wP], SP[wP].reason)))
        }))
      }
      loaded(PP, JP, RP, AP) {
        const [fP] = AP, sP = [fP.width, fP.height], SP = AP.every((PP => PP.width === sP[0] && PP.height === sP[1])), GP = JP.urls.length === jA.kc.CubeFaces;
        if (!SP || sP[0] <= 0 || sP[1] <= 0 || sP[0] > 65535 || sP[1] > 65535 || GP && sP[0] !== sP[1]) {
          this.releaseAll(AP.map(Il)), this.sets.delete(PP), this.host.sendReady(jl(PP));
          const RP = AP.map((PP => `${PP.width}x${PP.height}`));
          return void this.host.onLoadFailed(PP, JP.urls[0], new Error(`set ${PP}'s images can't make its texture: ${RP.join(", ")}`))
        }
        const lP = JP.urls.map((PP => AP[RP.indexOf(PP)].id)),
          wP = AP.map(Il);
        this.sets.set(PP, {
          state: "ready",
          images: lP,
          distinct: wP,
          size: sP
        }), this.host.sendReady(gl(PP, lP, sP))
      }
      release(PP) {
        const JP = this.sets.get(PP);
        "loading" === (null === JP || void 0 === JP ? void 0 : JP.state) ? JP.wanted = !1: "ready" === (null === JP || void 0 === JP ? void 0 : JP.state) && (this.releaseAll(JP.distinct), this.sets.delete(PP))
      }
      releaseAll(PP) {
        for (const JP of PP) this.host.vGP(JP)
      }
      releaseAfterDispose(PP) {
        for (const JP of PP) try {
          this.host.vGP(JP)
        } catch {}
      }
    }

    function Il(PP) {
      return PP.id
    }

    function gl(PP, JP, RP) {
      const AP = new Uint8Array(jA.kc.SkyImagesReadyBytes),
        fP = new DataView(AP.buffer);
      return fP.setUint16(0, PP, !0), fP.setUint16(2, JP.length, !0), fP.setUint16(4, RP[0], !0), fP.setUint16(6, RP[1], !0), JP.slice(0, jA.kc.CubeFaces).forEach(((PP, JP) => {
        fP.setUint32(8 + 4 * JP, PP, !0)
      })), AP
    }

    function jl(PP) {
      const JP = new Uint8Array(jA.kc.SkyImagesReadyBytes),
        RP = new DataView(JP.buffer);
      return RP.setUint16(0, PP, !0), RP.setUint16(2, jA.kc.Failed, !0), JP
    }
    let vl = Promise.resolve();
    async function yl(PP, JP) {
      let RP;
      try {
        RP = await (0, Gl.G)(PP)
      } catch (sP) {
        throw new sl.c("fetch", PP, {
          cause: sP
        })
      }
      const AP = vl.then((() => async function(PP, JP) {
        const RP = new Blob([PP.slice()]);
        let AP = await createImageBitmap(RP, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: JP
        });
        const fP = 1024 / Math.max(AP.width, AP.height);
        if (fP < 1) {
          const PP = AP;
          try {
            AP = await createImageBitmap(PP, {
              resizeWidth: Math.max(1, Math.round(PP.width * fP)),
              resizeHeight: Math.max(1, Math.round(PP.height * fP)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            PP.close()
          }
        }
        return AP
      }(RP, JP)));
      let fP;
      vl = AP.catch((() => {}));
      try {
        fP = await AP
      } catch (sP) {
        throw new sl.c("decode", PP, {
          cause: sP
        })
      }
      return {
        id: (0, sl.o)(fP),
        width: fP.width,
        height: fP.height
      }
    }
    var zl = RP(2780),
      pl = RP(36833),
      xl = RP(43301);
    const Ll = zl.g.length,
      Hl = new Set([...zl.g, "earth"]);

    function Zl(PP) {
      const JP = [],
        RP = [],
        AP = (PP, AP) => {
          if ("custom" === AP.type) {
            RP.push({
              id: PP,
              kind: jA.kc.KindCustom,
              set: JP.length,
              earth: null
            });
            const fP = [AP.px, AP.py, AP.pz, AP.nx, AP.ny, AP.nz];
            JP.push({
              urls: (0, xl.g)(fP),
              orientation: "none"
            })
          } else RP.push({
            id: PP,
            kind: jA.kc.KindEarth,
            set: 0,
            earth: AP
          })
        };
      zl.g.forEach(((JP, RP) => {
        var fP;
        AP(RP, null !== (fP = nl(PP[JP])) && void 0 !== fP ? fP : pl.m[JP])
      }));
      const fP = nl(PP.earth);
      "earth" === (null === fP || void 0 === fP ? void 0 : fP.type) && AP(Ll, fP);
      const sP = new TextEncoder,
        SP = [],
        GP = [];
      for (const [vP, yP] of Object.entries(PP)) {
        const PP = Hl.has(vP) ? null : nl(yP);
        if (null === PP) continue;
        const JP = sP.encode(vP);
        JP.length > 255 ? GP.push(`Ignoring texture pack skybox ${vP}, whose name is over 255 bytes`) : SP.length === jA.kc.MaxAdded ? GP.push(`Ignoring texture pack skybox ${vP}, past the ${jA.kc.MaxAdded} skies a pack can add`) : (SP.push(JP), AP(jA.kc.AddedId, PP))
      }
      const lP = JP.length;
      JP.push({
        urls: pl.f.map((PP => pl.h + PP)),
        orientation: "none"
      }), JP.push({
        urls: [pl.k],
        orientation: "flipY"
      }), JP.push({
        urls: [pl.d],
        orientation: "flipY"
      });
      const wP = jA.kc.SkyTableHeaderBytes + RP.length * jA.kc.SkyTableEntryBytes,
        IP = new Uint8Array(wP + SP.reduce(((PP, JP) => PP + 1 + JP.length), 0)),
        gP = new DataView(IP.buffer);
      gP.setUint16(0, lP, !0), gP.setUint16(2, lP + 1, !0), gP.setUint16(4, lP + 2, !0), gP.setUint16(6, RP.length, !0), RP.forEach(((PP, JP) => {
        const RP = jA.kc.SkyTableHeaderBytes + JP * jA.kc.SkyTableEntryBytes;
        gP.setUint16(RP, PP.id, !0), gP.setUint8(RP + 2, PP.kind);
        const AP = RP + 4;
        PP.earth ? function(PP, JP, RP) {
          const AP = PP;
          let fP = 0,
            sP = 0;
          for (const [SP, GP] of Dl) {
            const PP = AP[SP];
            "number" === typeof PP && Number.isFinite(PP) && (JP.setFloat32(RP + 4 * GP, PP, !0), fP |= 1 << GP)
          }
          for (const [SP, GP, lP] of Tl) {
            const PP = AP[SP];
            Array.isArray(PP) && 3 === PP.length && PP.every((PP => "number" === typeof PP && Number.isFinite(PP))) && (PP.forEach(((PP, AP) => {
              JP.setFloat32(RP + lP + 4 * AP, PP, !0)
            })), fP |= GP)
          }
          hl.forEach(((PP, sP) => {
            let [SP, GP] = PP;
            const lP = AP[SP];
            "number" === typeof lP && Number.isFinite(lP) && (JP.setFloat32(RP + jA.t.CameraOffsetAt + 4 * sP, lP, !0), fP |= GP)
          }));
          for (const [SP, GP] of al) {
            const PP = AP[SP];
            null !== PP && void 0 !== PP && (fP |= GP, PP && (sP |= GP >>> 14))
          }
          JP.setUint32(RP + jA.t.PresentAt, fP, !0), JP.setUint8(RP + jA.t.FlagsAt, sP)
        }(PP.earth, gP, AP) : gP.setUint16(AP, PP.set, !0)
      }));
      let jP = wP;
      for (const vP of SP) IP[jP] = vP.length, IP.set(vP, jP + 1), jP += 1 + vP.length;
      return {
        payload: IP,
        sets: JP,
        leftOut: GP
      }
    }

    function nl(PP) {
      if ("object" !== typeof PP || null === PP) return null;
      const JP = PP;
      if ("earth" === JP.type) return PP;
      return "custom" === JP.type && ["px", "py", "pz", "nx", "ny", "nz"].every((PP => {
        const RP = JP[PP];
        return "string" === typeof RP && RP.length > 0
      })) ? PP : null
    }
    const Dl = [
        ["inclination", jA.t.Inclination],
        ["turbidity", jA.t.Turbidity],
        ["luminance", jA.t.Luminance],
        ["rayleigh", jA.t.Rayleigh],
        ["mieCoefficient", jA.t.MieCoefficient],
        ["mieDirectionalG", jA.t.MieDirectionalG],
        ["distance", jA.t.Distance],
        ["azimuth", jA.t.Azimuth]
      ],
      Tl = [
        ["sunPosition", jA.t.SunPosition, jA.t.SunPositionAt],
        ["up", jA.t.Up, jA.t.UpAt],
        ["vertexTint", jA.t.VertexTint, jA.t.VertexTintAt]
      ],
      hl = [
        ["xCameraOffset", jA.t.CameraOffsetX],
        ["yCameraOffset", jA.t.CameraOffsetY],
        ["zCameraOffset", jA.t.CameraOffsetZ]
      ],
      al = [
        ["useSunPosition", jA.t.UseSunPosition],
        ["dithering", jA.t.Dithering],
        ["infiniteDistance", jA.t.InfiniteDistance]
      ];

    function Yl(PP, JP, RP) {
      const AP = new Wl({
        writeCmd: PP,
        warn: JP,
        followPack: il(RP, JP)
      });
      return AP.start(), AP
    }

    function il(PP, JP) {
      return RP => {
        let AP = () => {};
        const fP = PP((PP => {
          AP(), AP = () => {}, null !== PP ? AP = PP.subscribe((PP => {
            RP(function(PP, JP, RP) {
              if ("object" !== typeof PP || null === PP) return null;
              const AP = PP.skyBoxes;
              if ("object" !== typeof AP || null === AP) return null;
              if ("player" === JP) return AP;
              return Object.fromEntries(Object.entries(AP).filter((PP => {
                let [JP, AP] = PP;
                return !! function(PP) {
                  if ("object" !== typeof PP || null === PP) return !1;
                  return "earth" === PP.type || Object.entries(PP).every((PP => {
                    let [JP, RP] = PP;
                    return "type" === JP || ("" === (AP = RP) || null !== function(PP) {
                      var JP, RP, AP;
                      return "string" !== typeof PP ? null : null !== (JP = null === (RP = ml.exec(PP)) || void 0 === RP || null === (AP = RP.groups) || void 0 === AP ? void 0 : AP.base64) && void 0 !== JP ? JP : null
                    }(AP));
                    var AP
                  }))
                }(AP) || (RP(`Ignoring texture pack skybox ${JP}, whose faces are not all data URLs`, null), !1)
              })))
            }(PP.pack, null === PP.gameSource ? "player" : "customGame", JP))
          })) : RP(null)
        }));
        return () => {
          fP(), AP()
        }
      }
    }
    class Wl {
      constructor(PP) {
        var JP, RP, AP;
        this.host = PP, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Yy = !1, this.wait = null !== (JP = PP.wait) && void 0 !== JP ? JP : (PP, JP) => {
          setTimeout(JP, PP)
        }, this.loader = new wl({
          loadImage: null !== (RP = PP.loadImage) && void 0 !== RP ? RP : yl,
          vGP: null !== (AP = PP.vGP) && void 0 !== AP ? AP : sl.s,
          sendReady: PP => {
            this.queue.push({
              kind: jA.kc.SkyImagesReady,
              payload: PP
            })
          },
          onLoadFailed: (JP, RP, AP) => {
            PP.warn(`sky image set ${JP} (${RP}) didn't load: the last sky stays`, AP)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Sl.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((PP => {
          this.write(null !== PP && void 0 !== PP ? PP : {})
        }))
      }
      onEvent(PP) {
        this.loader.onEvent(PP)
      }
      drain() {
        if (0 === this.queue.length) return;
        let PP = 0;
        for (; PP < this.queue.length && this.host.writeCmd(this.queue[PP].kind, 0, this.queue[PP].payload);) PP++;
        PP > 0 && this.queue.splice(0, PP)
      }
      dispose() {
        this.Yy = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(PP) {
        if (this.Yy) return;
        const JP = Zl(PP);
        if (!(this.written && (RP = this.written, AP = JP, RP.payload.length === AP.payload.length && RP.payload.every(((PP, JP) => PP === AP.payload[JP])) && RP.sets.length === AP.sets.length && RP.sets.every(((PP, JP) => {
            const RP = AP.sets[JP];
            return PP.orientation === RP.orientation && PP.urls.length === RP.urls.length && PP.urls.every(((PP, JP) => PP === RP.urls[JP]))
          }))))) {
          var RP, AP;
          for (const PP of JP.leftOut) this.host.warn(PP, null);
          this.written = JP, this.loader.reset(JP.sets), this.queue = this.queue.filter((PP => PP.kind !== jA.kc.SkyImagesReady)), this.queue.push({
            kind: jA.kc.SkyTable,
            payload: JP.payload
          })
        }
      }
    }
    const ml = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Ol = RP(3556),
      rl = RP(3547),
      Xl = RP(963),
      ol = RP(882),
      Nl = RP(5044),
      cl = RP(5054),
      Fl = RP(934),
      kl = RP(940),
      ql = RP(5120),
      el = RP(5136),
      dl = RP(5145),
      Kl = RP(5244),
      Bl = RP(805),
      Ql = RP(5235),
      Cl = RP(5226),
      Ml = RP(1029),
      Ul = RP(4989),
      tl = RP(39846),
      bl = RP(1646);
    class Vl {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, zs.k)(kA.H, (PP => {
          this.onReply((0, ys.d)(kA.H, PP), performance.now())
        }))
      }
      onFrame(PP, JP) {
        null === this.id ? this.id = PP : PP !== this.id && (this.id = PP, this.sentMs = document.hidden ? null : JP)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(PP, JP) {
        PP === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(JP - this.sentMs), (0, bl.k)(this.roundTripMs, JP), this.sentMs = null)
      }
      take() {
        const PP = this.roundTripMs;
        return this.roundTripMs = null, PP
      }
      stop() {
        this.stopReplies()
      }
    }
    class El {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(PP, JP, RP, AP) {
        const fP = PP - this.sampled >>> 0,
          sP = JP - this.timed >>> 0,
          SP = RP - this.frameUs >>> 0,
          GP = this.primed;
        return this.sampled = PP, this.timed = JP, this.frameUs = RP, this.primed = !0, !(!GP || fP > 64 || sP > 64) && (AP && SP <= 1e6 * sP && (this.windowTimed += sP, this.windowUs += SP), AP && fP > 0)
      }
      reset() {}
      snapshotAndReset() {
        const PP = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: PP,
          submitToDoneMs: null
        }
      }
    }
    const ul = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class Pw {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(PP, JP) {
        const RP = Math.min(4096, this.count + JP);
        this.samples.fill(PP, this.count, RP), this.count = RP
      }
      clear() {
        this.count = 0
      }
      take() {
        const PP = this.count;
        if (this.count = 0, PP < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const JP = this.samples.subarray(0, PP).sort(),
          RP = RP => JP[Math.min(PP - 1, Math.floor(RP * PP))];
        return {
          lagP50Ms: RP(.5),
          lagP90Ms: RP(.9)
        }
      }
    }
    class Jw {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(PP) {
        "held" === PP ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const PP = this.held + this.drawn,
          JP = PP >= 60 ? this.held / PP : null;
        return this.clear(), JP
      }
    }
    class Rw {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Pw, this.frames = new Jw
      }
      onFrame(PP, JP, RP) {
        const AP = PP.headerWord(jA.K.Pacing),
          fP = PP.headerWord(jA.K.PacingLagUs),
          sP = (AP >>> jA.eb.LagsShift) - (this.word >>> jA.eb.LagsShift) & jA.eb.CountMask,
          SP = sP > 0 ? (fP - this.lagUs >>> 0) / sP / 1e3 : 0,
          GP = this.primed && sP <= 64 && SP <= 6e4;
        this.word = AP, this.lagUs = fP, this.primed = !0, JP && this.atDefault() && (GP && sP > 0 && this.lags.add(SP, sP), "paced" === RP ? this.frames.add("held") : "drawn" === RP && this.frames.add("drawn"))
      }
      onPeekHeld(PP) {
        PP && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & jA.eb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(PP) {
        return PP ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), ul)
      }
    }
    var Aw = RP(5106),
      fw = RP(37015),
      sw = RP(5123),
      Sw = RP(45251),
      Gw = RP(37009),
      lw = RP(5056),
      ww = RP(5126);
    const Iw = {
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

    function gw(PP) {
      return new jw(PP)
    }
    class jw {
      constructor(PP) {
        this.shell = PP, this.tracker = new cl.b, this.gpu = new El, this.pacing = new Rw, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Vl, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Aw.c(this.tracker, ((PP, JP, RP, AP) => {
          this.shell.mainStalled(PP, JP, RP, AP)
        }), (PP => this.shell.Aq(PP))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, fw.c)(PP.backend, PP.canvas, PP.adapterVendor), this.tracker.start((() => !PP.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, lw.d)("wasm", (() => {
          const {
            n: JP,
            sampleCount: RP
          } = (0, Sw.g)();
          return `${PP.backend}, quality steps aim at up to ${ww.b.target.maxFps} fps, pixel n ${JP}, msaa ${RP}`
        }), (JP => {
          JP.setLoadCounts(PP.readLoadCounts), this.frameDebug = JP
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(PP) {
        var JP;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(PP), null === (JP = this.frameDebug) || void 0 === JP || JP.animationFrame()
      }
      sendsWent(PP, JP, RP) {
        this.ping.onFrame(PP.headerWord(jA.K.PingSent), JP), this.sendsStartMs = JP, this.sendsEndMs = RP
      }
      frameRan(PP, JP, RP, AP) {
        var fP;
        this.ping.onFrame(PP.headerWord(jA.K.PingSent), RP);
        const sP = this.tracker;
        this.pacing.onFrame(PP, sP.isSampling(), AP);
        const SP = PP.headerWord(jA.K.TickUs) / 1e3 + (0, DA.M)();
        var GP;
        (sP.nH(SP), null === (fP = this.frameDebug) || void 0 === fP || fP.wasmFrame(PP, JP, RP, AP, sP.isSampling(), SP), null !== this.game) && (null === (GP = this.frameDebug) || void 0 === GP || GP.inGame());
        const lP = this.sendsStartMs >= JP ? this.sendsEndMs - this.sendsStartMs : 0,
          wP = Math.max(0, RP - JP - SP - lP);
        if ("drawn" !== AP) return void("paced" === AP ? (this.pacedCpuMs += wP, this.mainStall.paced()) : "skipped" === AP && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(JP), sP.onFrameStart(JP);
        this.gpu.onFrame(PP.headerWord(jA.K.GpuSampled), PP.headerWord(jA.K.GpuTimed), PP.headerWord(jA.K.GpuFrameUs), sP.isSampling()) && sP.onGpuSampleStarted(), sP.onFrameCpu(wP + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(JP)
      }
      framePaced() {
        var PP;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (PP = this.frameDebug) || void 0 === PP || PP.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const PP of this.timers) clearInterval(PP);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const PP = this.shell.joinedGame();
        if (PP !== this.game) {
          const RP = null === this.game;
          var JP;
          if (this.game = PP, null !== PP) null === (JP = this.frameDebug) || void 0 === JP || JP.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, RP ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== PP
      }
      countFpsFrame(PP) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = PP
        }
        this.fpsFrames++;
        const JP = PP - this.fpsSpanStartMs;
        if (!(JP < dl.c)) {
          if (!document.hidden) {
            const RP = 1e3 * this.fpsFrames / JP;
            this.firstSpanFps ??= RP, this.initialFps = this.firstSpanFps, this.fpsOverTime = RP, (0, bl.i)(RP, PP)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = PP
        }
      }
      flush() {
        const PP = this.followGame(),
          {
            cpuFrameMs: JP,
            refreshHz: RP,
            cpuBottleneck: fP,
            frameIntervalCv: sP,
            ...SP
          } = this.tracker.snapshotAndReset(),
          GP = this.shell.inGame(),
          lP = GP && this.inGameAtLastFlush,
          wP = lP ? SP : (0, Nl.f)(SP),
          IP = this.pacing.snapshotAndReset(lP);
        if (this.inGameAtLastFlush = GP, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !PP || !this.shell.canSend()) return;
        const gP = performance.now(),
          vP = (0, el.v)((0, el.r)(gP), this.unsentPage),
          zP = function(PP, JP, RP, fP, sP, SP, GP, lP) {
            var wP, IP, gP, jP, vP;
            const yP = {},
              {
                canvas: zP
              } = PP,
              pP = (0, ql.l)({
                refreshHz: JP.refreshHz,
                msaa: PP.msaa(),
                autoMsaaOff: (0, Gw.b)()
              });
            for (const xP of (0, rl.d)()) {
              const LP = xP.name;
              let HP;
              if ((0, Xl.gb)(LP)) HP = (0, el.b)(LP);
              else if ((0, el.h)(LP)) HP = lP[LP];
              else if ((0, ql.p)(LP)) HP = pP[LP];
              else switch (LP) {
                case "fps":
                  HP = fP;
                  break;
                case "sl":
                  HP = sP;
                  break;
                case "gl":
                  HP = (0, sw.E)((0, Sw.g)().n);
                  break;
                case "jl":
                  HP = Math.max(zP.width, zP.height);
                  break;
                case "vl":
                  HP = Math.min(zP.width, zP.height);
                  break;
                case "yl":
                  HP = navigator.hardwareConcurrency || null;
                  break;
                case "zl":
                  HP = (0, Ds.getWebGpuSupported)();
                  break;
                case "pl":
                  HP = null === PP.fallbackReason ? null : Iw[PP.fallbackReason];
                  break;
                case "xl":
                  HP = JP.cpuFrameMs;
                  break;
                case "Ll":
                  HP = JP.refreshHz;
                  break;
                case "Hl":
                  HP = JP.cpuBottleneck;
                  break;
                case "Zl":
                  HP = JP.frameIntervalCv;
                  break;
                case "nl":
                  HP = JP.frameMs;
                  break;
                case "Dl":
                  HP = JP.tickMs;
                  break;
                case "Wl":
                  HP = JP.mainBusyShare;
                  break;
                case "ml":
                  HP = JP.mainProbeDelayMs;
                  break;
                case "Tl":
                  HP = JP.longAnimationFramesPerMin;
                  break;
                case "hl":
                  HP = JP.longAnimationFrameTimeShare;
                  break;
                case "al":
                  HP = JP.longAnimationFrameScriptShare;
                  break;
                case "Yl":
                  HP = JP.framesOver50msPerMin;
                  break;
                case "il":
                  HP = JP.framesOver100msPerMin;
                  break;
                case "Ol":
                  HP = JP.gpuPassMs;
                  break;
                case "rl":
                  HP = JP.gpuSubmitToDoneMs;
                  break;
                case "Xl":
                  HP = RP.lagP50Ms;
                  break;
                case "ol":
                  HP = RP.lagP90Ms;
                  break;
                case "Nl":
                  HP = RP.heldShare;
                  break;
                case "Ul":
                  HP = (0, Ol.g)(SP);
                  break;
                case "Il":
                  HP = GP;
                  break;
                case "cl":
                case "Fl":
                case "kl":
                case "ql":
                case "el":
                case "dl":
                case "Kl":
                case "Bl":
                case "Ql":
                case "Cl":
                case "Ml":
                case "tl":
                case "bl":
                case "Vl":
                case "El":
                  HP = null;
                  break;
                case "yw":
                  HP = (0, Ds.getPlatformType)();
                  break;
                case "zw":
                  HP = (0, Ds.getGpuVendor)();
                  break;
                case "pw":
                  HP = tl.d[PP.backend];
                  break;
                case "xw":
                  HP = (0, Bl.b)();
                  break;
                case "Lw":
                  HP = (0, Ds.getOperatingSystem)();
                  break;
                case "Hw":
                  HP = (0, Ds.getTrafficSource)();
                  break;
                case "Zw":
                  HP = null !== (wP = AP.e.get("gameEntrySource")) && void 0 !== wP ? wP : ol.l;
                  break;
                case "nw":
                  HP = null !== (IP = JP.frameLimiter) && void 0 !== IP ? IP : ol.l;
                  break;
                case "Dw":
                  HP = (0, Fl.j)();
                  break;
                case "Tw":
                  HP = null !== (gP = (0, kl.c)()) && void 0 !== gP ? gP : ol.l;
                  break;
                case "hw":
                  HP = (0, Fl.e)(zP.width, zP.height);
                  break;
                case "aw":
                  HP = (0, rl.g)(-(new Date).getTimezoneOffset());
                  break;
                case "Xw":
                  HP = null !== (jP = PP.fallbackReason) && void 0 !== jP ? jP : ol.l;
                  break;
                case "Fw":
                  HP = "ready";
                  break;
                case "kw":
                  HP = (0, Ds.getSoftwareRenderer)();
                  break;
                case "iw":
                  HP = (0, Ql.d)();
                  break;
                case "Ww":
                  HP = (0, Cl.e)().replayState;
                  break;
                case "mw":
                  HP = (0, Cl.e)().replaySelection;
                  break;
                case "Ow":
                  HP = null !== PP.shaderPackReach() ? "true" : "false";
                  break;
                case "rw":
                  HP = Ul.shaderPackPage.presetLabel(null !== PP.shaderPackReach());
                  break;
                case "qw":
                  HP = null !== (vP = PP.shaderPackReach()) && void 0 !== vP && vP.sceneDepth ? "true" : "false";
                  break;
                case "ew": {
                  const JP = PP.shaderPackReach();
                  HP = null !== JP && void 0 !== JP && JP.sunShadow ? "all" : null !== JP && void 0 !== JP && JP.airShadow ? "air" : "none";
                  break
                }
                case "dw":
                  HP = Ml.B;
                  break;
                case "tw":
                  HP = (0, el.i)();
                  break;
                case "bw":
                  HP = Kl.b;
                  break;
                case "Yw": {
                  const JP = PP.bz();
                  HP = null === JP ? ol.l : String(JP);
                  break
                }
                case "ow":
                case "Nw":
                  HP = ol.l;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${LP}`)
              }
              if (void 0 === HP) throw new Error(`Metric ${LP} has no value`);
              yP[LP] = HP
            }
            return yP
          }(this.shell, {
            cpuFrameMs: JP,
            refreshHz: RP,
            cpuBottleneck: fP,
            frameIntervalCv: sP,
            ...wP
          }, IP, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), vP);
        if (pP = this.shell.writeCmd, xP = jP.od, LP = function(PP) {
            const JP = (0, eP.i)((0, jR.i)(PP)),
              RP = new Uint8Array(yP.Zd.BYTES + JP.length);
            return new DataView(RP.buffer).setUint16(0, jR.e.AnalyticsUpdate, !0), RP.set(JP, yP.Zd.BYTES), RP
          }(zP), (0, IR.e)(), !pP(yP.m.Send, xP, LP)) return this.unsentPage = vP, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var pP, xP, LP;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Ol.c), (0, el.n)(zP, "wasm", gP)
      }
    }
    var vw = RP(43897);

    function yw(PP, JP, RP) {
      const AP = new Map;
      return (0, vw.b)(((PP, RP, AP) => JP.lG(PP, RP, AP)), ((JP, RP, fP) => {
        const sP = `${JP},${RP},${fP}`;
        return AP.has(sP) || AP.set(sP, (0, PR.e)(PP, JP, RP, fP)), AP.get(sP)
      }), RP)
    }
    var zw = RP(43904),
      pw = RP(45248);

    function xw(PP) {
      const JP = null !== PP && 0 !== (yP.t.playerFlags(PP.api.apiView, 0) & yP.Gd.CursorAim);
      JP !== (0, pw.k)() && (0, pw.G)(JP, null !== PP)
    }

    function Lw(PP) {
      return (0, FA.e)(kA.y, PP)
    }
    var Hw = RP(45411);
    const Zw = new sP.d((PP => RP(55242)(`./${PP}/${PP}Client`)));
    let nw = null,
      Dw = null;
    async function Tw(PP) {
      nw ??= RP.e(36).then((() => RP(43216))).then((PP => {
        Dw = PP.createDefaultClientPlugins
      }), (PP => {
        throw nw = null, PP
      })), await Promise.all([Zw.load(PP), nw])
    }

    function hw(PP) {
      PP.load(new VJ(zf, new Lf))
    }
    let aw = !1;
    const Yw = new WeakMap;

    function iw(PP) {
      try {
        PP()
      } catch (JP) {
        console.error("[bloxd-wasm-client] a session-end step failed", JP)
      }
    }

    function Ww(PP, JP) {
      ! function() {
        var PP, JP;
        gf.Howler.volume();
        const RP = gf.Howler;
        null === (PP = RP._autoResume) || void 0 === PP || PP.call(RP), null === (JP = RP._autoSuspend) || void 0 === JP || JP.call(RP)
      }();
      const RP = new ZP(JP.core, JP.memory, JP.audio);
      let sP;
      try {
        sP = new Kf(RP, JP.options)
      } catch (jP) {
        return PP.crash(Qf.G, jP), null
      }(0, lP.g)(Bf(RP, sP));
      const IP = new Rl({
        running: PP,
        api: RP,
        core: JP.core,
        memory: JP.memory,
        staleOr: JP.staleOr,
        reportFault: JP.reportReplayFault,
        options: JP.options,
        sessionInfo: JP.sessionInfo,
        replayShaderPack: JP.replayShaderPack
      });
      (0, DA.C)();
      const gP = new ff({
        api: RP,
        tables: sP,
        sessionInfo: JP.sessionInfo,
        gameFactory: PP => Zw.loadedFactory(PP),
        defaultPlugins: (PP, JP, RP, AP) => {
          if (null === Dw) throw new Error("The default plugins started before they loaded");
          return Dw(PP, JP, RP, AP)
        },
        serverOptions: JP.options,
        onNetEvent: PP => {
          IP.netEvent(PP), JP.onNetEvent(PP)
        },
        playSound: (PP, RP, AP, fP, sP, SP, GP) => JP.audio.playGame(PP, RP, AP, fP, sP, SP, GP),
        preloadSounds: PP => {
          JP.audio.preload(KJ(PP))
        },
        onSessionEnd: () => {
          iw(fP.l), iw(af), iw((() => {
            AP.e.set({
              openInGameMenuName: null
            })
          })), iw((() => {
            JP.audio.endSession()
          }))
        },
        beforeWrite: JP.beforeWrite,
        beforeOp: JP.beforeOp,
        cameraScreen: hf,
        showCameraFacing: Yf,
        reportCameraFault: JP.reportCameraFault,
        onEventOverflow: JP.onEventOverflow,
        screenBandY: GP.m,
        replayEntities: IP.entityHooks,
        hasPackModel: JP.hasPackModel,
        connectionSuspended: JP.connectionSuspended
      });
      return gP.attach(PP), Yw.set(gP, IP), lf(gP.items, JP.audio), JP.audio.preload(KJ(wf.e)),
        function(PP) {
          PP.setClientFreeCameraGrant("isDev", !1);
          const JP = JP => {
            PP.setClientFreeCameraGrant("hasDeveloperRank", JP.playerHasRank("developer"))
          };
          (0, SP.o)("userContextUpdated", JP)
        }(gP), aw || (aw = !0, (0, SP.o)("appManagerUpdated|openInGameMenuName", (PP => {
          !PP && (0, wP.o)().includes(wP.d) && (0, wP.p)(wP.d)
        }))), gP
    }

    function mw(PP) {
      try {
        PP.closeGame()
      } finally {
        var JP;
        null === (JP = Yw.get(PP)) || void 0 === JP || JP.stop(), Yw.delete(PP)
      }
    }
  },
  45251: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => DP,
      g: () => jP,
      h: () => HP,
      l: () => nP,
      o: () => ZP,
      s: () => TP
    });
    var AP = RP(878),
      fP = RP(16),
      sP = RP(23),
      SP = RP(5123),
      GP = RP(1554),
      lP = RP(37009),
      wP = RP(977),
      IP = RP(115),
      gP = RP(876);

    function jP() {
      var PP;
      const JP = (0, SP.M)(),
        RP = function(PP, JP) {
          return {
            sampleCount: PP.antiAliasing ? 4 : 1,
            n: (0, SP.A)(PP.pixelScale, JP),
            pixelated: (0, SP.x)(PP.pixelSmoothing)
          }
        }(fP.e.get("clientEscMenuOptions"), JP);
      return RP.sampleCount > 1 && (0, lP.b)() && (RP.sampleCount = 1), RP.n = null !== (PP = (0, lP.p)()) && void 0 !== PP ? PP : RP.n, AP.m.includes((0, IP.getSoftwareRenderer)()) && (RP.sampleCount = 1, RP.n = Math.max(RP.n, (0, SP.A)(gP.q.pixelScale, JP))), RP
    }
    let vP = null,
      yP = null;
    const zP = new Set;
    let pP = null;

    function xP() {
      for (const PP of zP) PP()
    }

    function LP() {
      if (null === vP) {
        const PP = document.createElement("div");
        PP.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", PP.setAttribute("aria-hidden", "true"), document.body.append(PP), yP = PP, vP = new SP.c(PP, xP)
      }
      return vP
    }

    function HP(PP) {
      const JP = (0, SP.n)(),
        [RP, AP] = LP().size(JP);
      return (0, SP.g)(RP, AP, JP, PP.n)
    }

    function ZP(PP) {
      var JP, RP, AP, fP;
      const sP = (0, SP.n)(),
        [lP, wP] = LP().size(sP);
      if (lP <= 0 || wP <= 0) return null;
      const IP = (0, SP.g)(lP, wP, sP, jP().n);
      return (0, SP.f)(PP, IP), PP.style.left = `${null!==(JP=null===(RP=pP)||void 0===RP?void 0:RP.rect.left)&&void 0!==JP?JP:0}px`, PP.style.top = `${null!==(AP=null===(fP=pP)||void 0===fP?void 0:fP.rect.top)&&void 0!==AP?AP:0}px`, (0, GP.bb)(PP.style, pP), IP
    }

    function nP(PP) {
      pP = PP, LP(), (0, GP.W)(yP.style, PP, ""), xP()
    }

    function DP(PP, JP) {
      PP.style.imageRendering = (0, SP.N)(JP.pixelated)
    }

    function TP(PP, JP) {
      const RP = (0, sP.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          DP(PP, jP()), JP()
        })),
        AP = (0, lP.z)(JP),
        fP = (0, wP.l)(JP);
      return LP(), zP.add(JP), () => {
        RP(), AP(), fP(), zP.delete(JP)
      }
    }
  },
  45323: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => LP,
      j: () => lP,
      k: () => TP,
      o: () => DP,
      r: () => aP,
      s: () => YP
    });
    var AP = RP(3042);
    const fP = 8388608,
      sP = 1e3,
      SP = 3e4;
    class GP extends Error {
      constructor(PP, JP, RP) {
        super(`${"fetch"===PP?"fetching":"decoding"} ${JP} failed`, RP), this.stage = PP, this.source = JP, this.name = "ShellImageError"
      }
    }
    async function lP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.G,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return IP(await wP(PP, JP), "string" === typeof PP ? PP : null, RP)
    }
    async function wP(PP, JP) {
      if ("string" !== typeof PP) return PP;
      try {
        return await JP(PP)
      } catch (RP) {
        throw new GP("fetch", PP, {
          cause: RP
        })
      }
    }
    async function IP(PP, JP, RP) {
      try {
        const JP = new Blob([PP.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(JP, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: RP
        })
      } catch (AP) {
        throw new GP("decode", null !== JP && void 0 !== JP ? JP : `${PP.byteLength} bytes`, {
          cause: AP
        })
      }
    }
    let gP = null;
    const jP = new Map;
    let vP = 1;
    const yP = new Map,
      zP = new Map,
      pP = new Map;
    let xP = null;

    function LP(PP) {
      var JP;
      if (gP = PP, null !== PP) {
        null === (JP = PP.lGP) || void 0 === JP || JP.call(PP, nP);
        for (const [JP, RP] of jP) HP(PP, JP, RP);
        jP.clear()
      }
    }

    function HP(PP, JP, RP) {
      yP.has(JP) && void 0 !== PP.gGP ? PP.gGP(JP, RP) : PP.wGP(JP, RP)
    }

    function ZP(PP, JP) {
      gP ? HP(gP, PP, JP) : jP.set(PP, JP)
    }

    function nP(PP) {
      const JP = yP.get(PP);
      void 0 === JP || JP.decoding || (JP.decoding = !0, IP(JP.bytes, JP.url, JP.orientation).then((RP => {
        JP.decoding = !1, yP.get(PP) === JP ? (JP.failures = 0, ZP(PP, RP)) : RP.close()
      }), (RP => {
        JP.decoding = !1, JP.failures++, 1 === JP.failures && console.warn(`shellImages: decoding image ${PP} again failed; trying again until it decodes`, RP), setTimeout((() => {
          nP(PP)
        }), Math.min(sP * 2 ** (JP.failures - 1), SP))
      })))
    }

    function DP(PP) {
      const JP = vP++;
      return ZP(JP, PP), JP
    }
    async function TP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AP.G,
        fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (sP && "string" === typeof JP && function() {
          if (null === xP) {
            if ("undefined" === typeof window) return !1;
            let PP = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === PP) try {
              PP = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            xP = "off" !== PP
          }
          return xP
        }()) {
        const AP = function(PP, JP, RP, AP) {
          const fP = `${RP} ${PP}`,
            sP = zP.get(fP);
          if (void 0 === sP) {
            const sP = {
              key: fP,
              holders: new Set([AP]),
              loaded: hP(PP, JP, RP, !0)
            };
            return zP.set(fP, sP), sP.loaded.then((PP => {
              pP.set(PP.id, sP)
            }), (() => {
              zP.get(fP) === sP && zP.delete(fP)
            })), sP.loaded
          }
          if (sP.holders.has(AP)) return null;
          return sP.holders.add(AP), sP.loaded.catch((() => hP(PP, JP, RP, !0)))
        }(JP, RP, fP, PP);
        if (null !== AP) return AP
      }
      return hP(JP, RP, fP, sP)
    }
    async function hP(PP, JP, RP, AP) {
      const sP = "string" === typeof PP ? PP : null,
        SP = await wP(PP, JP),
        GP = await IP(SP, sP, RP),
        {
          width: lP,
          height: gP
        } = GP,
        jP = vP++;
      return AP && lP * gP * 4 >= fP && yP.set(jP, {
        bytes: SP.slice(),
        url: sP,
        orientation: RP,
        decoding: !1,
        failures: 0
      }), ZP(jP, GP), {
        id: jP,
        width: lP,
        height: gP
      }
    }

    function aP(PP, JP) {
      const RP = pP.get(JP);
      void 0 !== RP && (!RP.holders.delete(PP) || RP.holders.size > 0) || iP(JP)
    }

    function YP(PP) {
      const JP = pP.get(PP);
      void 0 !== JP && JP.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${PP} is shared: releaseHeldImage releases it once its last holder does`) : iP(PP)
    }

    function iP(PP) {
      var JP;
      const RP = pP.get(PP);
      void 0 !== RP && (pP.delete(PP), zP.get(RP.key) === RP && zP.delete(RP.key)), yP.delete(PP);
      const AP = jP.get(PP);
      if (AP) return AP.close(), void jP.delete(PP);
      null === (JP = gP) || void 0 === JP || JP.vGP(PP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);