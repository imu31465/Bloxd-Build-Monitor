export const id = 76;
export const ids = [76];
export const modules = {
  53838: (FF, cF, IF) => {
    var KF = {
      "./bedwars/bedwarsClient": [42290, 190, 185, 10],
      "./bridgeBattle/bridgeBattleClient": [42385, 11],
      "./buildAFactory2/buildAFactory2Client": [41495, 96, 93, 97, 94, 300, 12],
      "./carDash/carDashClient": [42390, 97, 13],
      "./classic/classicClient": [42393, 14],
      "./classic/smp2/smp2Client": [42395, 15],
      "./clutch/clutchClient": [42412, 16],
      "./containmentBreach/containmentBreachClient": [42414, 243, 17],
      "./cooking/cookingClient": [42539, 18],
      "./defusal/defusalClient": [42547, 19],
      "./frontline/frontlineClient": [42551, 96, 93, 97, 94, 20],
      "./goalRush/goalRushClient": [42572, 21],
      "./greenville/greenvilleClient": [42575, 181, 244, 22],
      "./hideseek/hideseekClient": [42628, 23],
      "./luckyBedwars/luckyBedwarsClient": [42637, 24],
      "./murderMystery/murderMysteryClient": [42641, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [42647, 26],
      "./oneBlock/oneBlockClient": [42653, 27],
      "./plots/plotsClient": [42669, 28],
      "./pvpCiv/pvpCivClient": [42743, 29],
      "./secretSanta/secretSantaClient": [42749, 305, 30],
      "./shooting/shootingClient": [42756, 31],
      "./skyIslands/skyIslandsClient": [42762, 32],
      "./skyblock/skyblockClient": [41538, 96, 293, 181, 274, 33],
      "./snowballForts/snowballFortsClient": [42766, 307, 34],
      "./tsunami/tsunamiClient": [42773, 35]
    };

    function sF(FF) {
      if (!IF.o(KF, FF)) return Promise.resolve().then((() => {
        var cF = new Error("Cannot find module '" + FF + "'");
        throw cF.code = "MODULE_NOT_FOUND", cF
      }));
      var cF = KF[FF],
        sF = cF[0];
      return Promise.all(cF.slice(1).map(IF.e)).then((() => IF(sF)))
    }
    sF.keys = () => Object.keys(KF), sF.id = 53838, FF.exports = sF
  },
  39309: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      h: () => iF,
      i: () => oF,
      l: () => bF,
      m: () => VF
    });
    var KF = IF(750),
      sF = IF(2044),
      AF = IF(6512);
    class uF {
      constructor(FF, cF) {
        this.width = FF, this.capacity = cF, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(FF * cF)
      }
      push(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const IF = this.data,
          KF = this.next * this.width;
        for (let sF = 0; sF < this.width; sF++) IF[KF + sF] = FF[cF + sF];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const IF = [],
          KF = (this.next - this.size + this.capacity) % this.capacity;
        for (let sF = 0; sF < this.size; sF++) {
          const AF = (KF + sF) % this.capacity * this.width;
          this.data[AF + FF] >= cF && IF.push(Array.from(this.data.subarray(AF, AF + this.width)))
        }
        return IF
      }
      lines() {
        return this.rows().map((FF => FF.join(",")))
      }
    }
    const iF = 16,
      bF = {
        idle: 0,
        SG: 1,
        kN: 2,
        zN: 3,
        dB: 4
      },
      oF = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      rF = {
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
      GF = 12e3,
      kF = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      QF = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      YF = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      zF = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      BF = ["nowMs", "change", "count"];

    function JF(FF) {
      return "js" === FF ? rF.jsClient : rF.wasmClient
    }
    class SF {
      constructor() {
        this.steps = new uF(iF, GF), this.events = new uF(QF.length, GF), this.frames = new uF(YF.length, GF), this.cameraSets = new uF(AF.g, 256), this.changes = new uF(BF.length, 256)
      }
    }
    const VF = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(QF.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(FF, cF) {
        this.startedClient = FF, this.startedAtMs = performance.now(), null !== this.rings ? this.change(JF(FF)) : cF && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(rF.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new SF, null !== this.startedClient && this.changeAt(this.startedAtMs, JF(this.startedClient), 1))
      }
      step(FF, cF) {
        var IF;
        FF[cF + 6] !== bF.dB && (null === (IF = this.rings) || void 0 === IF || IF.steps.push(FF, cF))
      }
      cameraSet(FF, cF) {
        var IF;
        null === (IF = this.rings) || void 0 === IF || IF.cameraSets.push(FF, cF)
      }
      mouseMove(FF, cF) {
        const IF = this.rings;
        if (null === IF) return;
        const KF = this.sample;
        KF[0] = FF.timeStamp, KF[1] = performance.now(), KF[2] = FF.movementX, KF[3] = FF.movementY, KF[4] = cF ? 1 : 0, IF.events.push(KF)
      }
      frame(FF, cF, IF, KF) {
        const sF = this.rings;
        if (null === sF || KF === oF.none) return;
        const AF = this.sample;
        AF[0] = performance.now(), AF[1] = FF, AF[2] = cF, AF[3] = IF, AF[4] = KF, sF.frames.push(AF)
      }
      change(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), FF, cF)
      }
      changeAt(FF, cF, IF) {
        const KF = this.rings;
        if (null === KF) return;
        const sF = this.sample;
        sF[0] = FF, sF[1] = cF, sF[2] = IF, KF.changes.push(sF)
      }
      dumpText() {
        var FF, cF;
        const IF = this.rings;
        return [`look records (${this.startedClient}): ${kF.join(",")}`, ...null !== (FF = null === IF || void 0 === IF ? void 0 : IF.steps.lines()) && void 0 !== FF ? FF : [], `mousemove events: ${QF.join(",")}`, ...null !== (cF = null === IF || void 0 === IF ? void 0 : IF.events.lines()) && void 0 !== cF ? cF : []].join("\n")
      }
      toJson(FF, cF) {
        var IF;
        const sF = FF - 6e4,
          AF = this.rings,
          uF = function(FF, cF) {
            var IF;
            let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const AF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.rows(KF, sF)) && void 0 !== IF ? IF : [];
            return {
              columns: cF,
              fromMs: 0 === AF.length ? null : AF[0][KF],
              rows: AF
            }
          };
        return {
          version: KF.e,
          client: null !== (IF = this.startedClient) && void 0 !== IF ? IF : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: FF,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          VJ: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...cF,
          outcomes: bF,
          frameKinds: oF,
          changes: rF,
          lookSteps: uF(null === AF || void 0 === AF ? void 0 : AF.steps, kF),
          mouseMoves: uF(null === AF || void 0 === AF ? void 0 : AF.events, QF, 1),
          frames: uF(null === AF || void 0 === AF ? void 0 : AF.frames, YF),
          cameraSets: uF(null === AF || void 0 === AF ? void 0 : AF.cameraSets, zF),
          pageChanges: uF(null === AF || void 0 === AF ? void 0 : AF.changes, BF)
        }
      }
      save(FF) {
        const cF = JSON.stringify(this.toJson(performance.now(), FF));
        (0, sF.d)(new Blob([cF], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10878: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      e: () => uF,
      i: () => iF,
      j: () => bF
    });
    var KF = IF(34);
    const sF = "touchSprintChanged";
    let AF = !0;

    function uF() {
      return AF
    }

    function iF(FF) {
      FF !== AF && (AF = FF, KF.k.YG(sF, FF))
    }

    function bF(FF, cF) {
      return null !== FF && null !== cF && FF > cF
    }
  },
  53834: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => sF
    });
    const KF = ["recording", "freecam", "keyframe"];

    function sF() {
      const FF = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(FF[1]) << 32n | BigInt(FF[0])
    }
  },
  44050: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      e: () => bF,
      h: () => iF
    });
    var KF = IF(1467),
      sF = IF(44027);
    const AF = new TextDecoder,
      uF = new TextEncoder;

    function iF(FF, cF) {
      const IF = FF.queries.entityName(cF);
      if (IF === sF.Sc) return;
      const uF = FF.memoryData(FF.scratch(), 4 + IF, 4, "entity_name's answer");
      if (!uF) return;
      const iF = uF.getUint32(0, !0),
        bF = AF.decode(new Uint8Array(uF.buffer, uF.byteOffset + 4, IF));
      return (0, KF.d)(bF, !1, iF === sF.Vd ? null : iF)
    }

    function bF(FF, cF, IF) {
      const KF = uF.encode(IF);
      if (KF.length > sF.Hb) return !1;
      const AF = FF.memoryView(Uint8Array, FF.scratch(), KF.length, "has_effect's name");
      return !!AF && (AF.set(KF), 1 === FF.queries.hasEffect(cF, KF.length))
    }

    function oF(FF, cF, IF, KF) {
      const uF = FF.queries.blockData(cF, IF, KF);
      if (uF === sF.Sc) return;
      const iF = FF.memoryView(Uint8Array, FF.scratch(), uF, "block_data's answer");
      return iF ? JSON.parse(AF.decode(iF)) : void 0
    }
  },
  36373: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF,
      f: () => bF
    });
    var KF = IF(26);
    const sF = 24,
      AF = "farNametags",
      uF = 1e5;

    function iF() {
      var FF;
      return null === (FF = KF.c.get("showDistantNametags")) || void 0 === FF || FF
    }

    function bF() {
      var FF;
      return null !== (FF = function() {
        const FF = new URLSearchParams(window.location.search).get(AF),
          cF = null === FF || "" === FF ? NaN : Number(FF);
        return Number.isFinite(cF) && cF >= 0 ? Math.min(cF, uF) : null
      }()) && void 0 !== FF ? FF : iF() ? 0 : sF
    }
  },
  45236: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      blockIdOf: () => Go.b,
      clearWasmCameraScreen: () => Ms,
      creativeItemIds: () => tK.creativeItemIds,
      decodeMapSettings: () => Yo,
      drainTextRerasters: () => Ib.b,
      enchantmentPerksOf: () => tK.enchantmentPerksOf,
      endGameHost: () => eo,
      followCursorAim: () => Qo,
      followMenuPrefs: () => MA,
      loadAudio: () => to,
      loadClientGame: () => Vo,
      loadTextIcons: () => Ib.c,
      rasterText: () => cb.b,
      readBoardToEdit: () => ro,
      readDrawCensus: () => zo.h,
      setTextHost: () => Ib.i,
      setTextLocalPlayer: () => Ib.m,
      showInCreativeInvenOf: () => tK.showInCreativeInvenOf,
      startGameHost: () => Mo,
      startShellAnalytics: () => io,
      startSkyFeed: () => Mb,
      textChanged: () => Ib.s,
      warmText: () => cb.j,
      wasmCameraScreen: () => fs
    });
    IF(39520);
    var KF = IF(26),
      sF = IF(39808),
      AF = IF(42202),
      uF = IF(34),
      iF = IF(5180),
      bF = IF(39801),
      oF = IF(1496),
      rF = IF(730),
      GF = IF(41221),
      kF = IF(6506),
      QF = IF(39055),
      YF = IF(44027);
    const zF = YF.Pb / 4,
      BF = YF.u.PlaySound,
      JF = YF.u.SoundReset,
      SF = kF.ab.ReplayFailed,
      VF = kF.ab.RecorderEvent;
    class tF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = FF, this.memory = cF, this.audio = IF, this.serverIds = new Int32Array(256).fill(YF.fd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(YF.C.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new YF.db(FF, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.HiF(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(FF, cF) {
        const IF = this.eventView();
        return new Uint8Array(IF.buffer, IF.byteOffset + FF, cF)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return YF.C.localId(this.apiView, 0)
      }
      localDeaths() {
        return YF.C.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const FF = this.apiView,
          cF = YF.C.entRenderPtr(FF, 0),
          IF = YF.C.entVisPtr(FF, 0),
          KF = YF.C.entCapacity(FF, 0);
        if (cF !== this.renderPtr || IF !== this.visPtr || KF !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = cF, this.visPtr = IF, this.capacity = KF, this.renderBuffer = this.buffer;
          const FF = this.memoryView(Float32Array, cF, KF * zF, "the render array"),
            sF = this.memoryView(Uint8Array, IF, KF, "the visibility array");
          this.renderCapacity = FF && sF ? KF : 0, this.render = FF && sF ? FF : new Float32Array(0), this.vis = FF && sF ? sF : new Uint8Array(0)
        }
      }
      memoryView(FF, cF, IF, KF) {
        try {
          return (0, QF.p)(FF, this.memory().buffer, cF, IF, KF)
        } catch (sF) {
          return this.keepCorruption(sF), null
        }
      }
      memoryData(FF, cF, IF, KF) {
        try {
          return (0, QF.d)(this.memory().buffer, FF, cF, IF, KF)
        } catch (sF) {
          return this.keepCorruption(sF), null
        }
      }
      scratchData(FF, cF) {
        const IF = this.scratch(),
          KF = this.scratchView;
        return (null === KF || void 0 === KF ? void 0 : KF.buffer) === this.memory().buffer && KF.byteOffset === IF && KF.byteLength >= FF ? KF : (this.scratchView = this.memoryData(IF, FF, 8, cF), this.scratchView)
      }
      reportCorruption(FF) {
        this.keepCorruption(new QF.c(FF))
      }
      keepCorruption(FF) {
        if (!(FF instanceof QF.c)) throw FF;
        this.corruption ??= FF
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(FF, cF, IF) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: KF,
          len: sF
        } = FF;
        this.eventsPtr = KF, this.eventsLen = sF, this.eventsBuffer = null;
        const AF = this.eventView();
        for (let oF = 0; oF < sF;) {
          const FF = AF.getUint32(oF, !0),
            IF = 65535 & FF,
            KF = FF >>> 16,
            sF = oF + kF.$;
          if (IF === YF.u.EntitySpawned) {
            var uF;
            if (KF !== YF.Tb.BYTES) throw eF(IF, oF, KF);
            const FF = YF.Tb.serverId(AF, sF);
            this.spawned(FF, YF.Tb.index(AF, sF), YF.Tb.kind(AF, sF)), null === (uF = cF.entityAdded) || void 0 === uF || uF.call(cF, FF)
          } else if ((IF === YF.u.ChunkSlot || IF === YF.u.EntityInfoChanged) && !(0, YF.oe)(IF, AF, sF, KF, cF)) throw eF(IF, oF, KF);
          oF = sF + (0, kF.oe)(KF)
        }
        try {
          var iF;
          null === (iF = cF.afterPrescan) || void 0 === iF || iF.call(cF), this.throwCorruption(), !IF() && this.dispatch(FF, cF, IF) && (this.throwCorruption(), this.applyListener(), cF.afterWalk(FF.kind)), this.throwCorruption()
        } catch (bF) {
          throw bF instanceof QF.c && (this.corruption ??= bF), bF
        } finally {
          IF() || null !== this.corruption || this.applyDespawns(sF, cF)
        }
      }
      applyDespawns(FF, cF) {
        const IF = this.eventView();
        for (let sF = 0; sF < FF;) {
          const FF = IF.getUint32(sF, !0),
            AF = sF + kF.$;
          if ((65535 & FF) === YF.u.EntityDespawned && FF >>> 16 === YF.Tb.BYTES) {
            const FF = YF.Tb.serverId(IF, AF);
            var KF;
            if (this.despawned(FF, YF.Tb.index(IF, AF))) null === (KF = cF.entityRemoved) || void 0 === KF || KF.call(cF, FF)
          }
          sF = AF + (0, kF.oe)(FF >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(FF, cF, IF) {
        const {
          len: KF,
          net: sF,
          netOffsets: AF
        } = FF;
        let uF = this.eventView(),
          iF = 0;
        for (let fF = 0; fF < KF;) {
          const FF = uF.getUint32(fF, !0),
            KF = 65535 & FF,
            DF = FF >>> 16,
            LF = fF + kF.$;
          let CF = !1;
          if (iF < sF.length && AF[iF] === fF) cF.netEvent(sF[iF]), iF++, CF = !0;
          else if (KF === kF.ab.LocalPlayerBound) {
            var bF;
            if (DF !== kF.Ib) throw eF(KF, fF, DF);
            null === (bF = cF.localPlayerBound) || void 0 === bF || bF.call(cF, uF.getInt32(LF, !0)), CF = !0
          } else if (KF === kF.ab.LocalHurt) {
            var oF;
            if (DF !== kF.Eb) throw eF(KF, fF, DF);
            null === (oF = cF.localHurt) || void 0 === oF || oF.call(cF, uF.getInt32(LF, !0), uF.getFloat32(LF + 4, !0), uF.getUint32(LF + 8, !0)), CF = !0
          } else if (KF === kF.ab.AttackHit) {
            var rF;
            if (DF !== kF.c) throw eF(KF, fF, DF);
            const FF = uF.getFloat32(LF, !0),
              IF = uF.getFloat32(LF + 4, !0),
              sF = uF.getFloat32(LF + 8, !0),
              AF = uF.getUint32(LF + 12, !0);
            null === (rF = cF.attackHit) || void 0 === rF || rF.call(cF, FF, IF, sF, 0 !== (AF & kF.k.Crit), 0 !== (AF & kF.k.HitSelf))
          } else if (KF === kF.ab.PhysicsType) {
            var GF;
            if (DF !== kF.$b) throw eF(KF, fF, DF);
            null === (GF = cF.physicsType) || void 0 === GF || GF.call(cF, uF.getUint32(LF, !0), uF.getInt32(LF + 4, !0)), CF = !0
          } else if (KF === kF.ab.VehicleEffect) {
            var QF;
            const FF = MF(uF, LF, DF);
            if (null === FF) throw eF(KF, fF, DF);
            null === (QF = cF.vehicleEffect) || void 0 === QF || QF.call(cF, FF.op, FF.name, FF.icon, FF.level, FF.durationMs), CF = !0
          } else if (KF === kF.ab.ZoomChanged) {
            var zF;
            if (DF !== kF.Xd) throw eF(KF, fF, DF);
            null === (zF = cF.zoomChanged) || void 0 === zF || zF.call(cF, uF.getFloat32(LF, !0), uF.getUint8(LF + 4)), CF = !0
          } else if (KF === kF.ab.ZoomDisabled) {
            var tF;
            if (0 !== DF) throw eF(KF, fF, DF);
            null === (tF = cF.zoomDisabled) || void 0 === tF || tF.call(cF), CF = !0
          } else if (KF === kF.ab.BhopDisabled) {
            var RF;
            if (0 !== DF) throw eF(KF, fF, DF);
            null === (RF = cF.bhopDisabled) || void 0 === RF || RF.call(cF), CF = !0
          } else if (KF === kF.ab.GameCamera) {
            var pF;
            null === (pF = cF.gameCamera) || void 0 === pF || pF.call(cF, new Uint8Array(uF.buffer, uF.byteOffset + LF, DF).slice()), CF = !0
          } else if (KF === YF.u.ChunkSlot || KF === YF.u.EntityInfoChanged);
          else if (KF >= BF && KF <= JF) {
            if (this.audio && !this.audio.onAudioEvent(KF, uF, LF, DF)) throw eF(KF, fF, DF)
          } else if (KF >= SF && KF <= VF) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(KF, uF, LF, DF)) throw eF(KF, fF, DF);
              CF = !0
            }
          } else if (KF >= YF.ud && KF <= YF.vd && KF !== kF.ab.EnvLighting) {
            if (!(0, YF.oe)(KF, uF, LF, DF, cF)) throw eF(KF, fF, DF);
            CF = !0
          }
          if (CF) {
            if (IF()) return !1;
            uF = this.eventView()
          }
          fF = LF + (0, kF.oe)(DF)
        }
        return !IF()
      }
      applyListener() {
        var FF;
        if (!this.audio) return;
        const cF = YF.C.audioViewPtr(this.apiView, 0),
          IF = this.memory().buffer;
        let KF = this.audioView;
        (null === (FF = KF) || void 0 === FF ? void 0 : FF.buffer) === IF && KF.byteOffset === cF || (KF = (0, QF.d)(IF, cF, YF.F.BYTES, 8, "the audio view"), this.audioView = KF), KF && this.audio.applyListener(KF)
      }
      indexOf(FF) {
        return this.indexById.get("number" === typeof FF ? FF : +FF)
      }
      isLocal(FF) {
        return FF !== YF.fd && FF === YF.C.localId(this.apiView, 0)
      }
      VV(FF) {
        const cF = [0, 0, 0];
        return this.readPosition("number" === typeof FF ? FF : +FF, cF) ? cF : null
      }
      readPosition(FF, cF) {
        const IF = this.apiView;
        if (void 0 !== this.indexById.get(FF) && this.isLocal(FF)) {
          for (let FF = 0; FF < 3; FF++) cF[FF] = YF.C.localPos(IF, 0, FF);
          return !0
        }
        return this.readDrawnPosition(FF, cF)
      }
      readDrawnPosition(FF, cF) {
        const IF = this.apiView,
          KF = this.indexById.get(FF);
        if (void 0 === KF || KF >= this.renderCapacity) return cF[0] = cF[1] = cF[2] = NaN, !1;
        const sF = KF * zF;
        for (let AF = 0; AF < 3; AF++) cF[AF] = this.render[sF + AF] + YF.C.origin(IF, 0, AF);
        return !0
      }
      checkValid(FF) {
        return void 0 !== this.indexOf(FF)
      }
      isAlive(FF) {
        const cF = this.indexOf(FF);
        if (void 0 === cF) return null;
        if (this.ensureViews(), cF >= this.renderCapacity) return null;
        const IF = this.vis[cF];
        return 0 === IF ? null : 0 !== (IF & YF.ne.Alive)
      }
      getEntityType(FF) {
        const cF = this.indexOf(FF);
        return void 0 === cF ? this.isLocal("number" === typeof FF ? FF : +FF) ? "Player" : null : pF(this.kinds[cF])
      }
      spawned(FF, cF, IF) {
        if (cF >= 1048576) throw new QF.c(`entity ${FF} spawned at index ${cF}`);
        this.ensureIndex(cF), this.serverIds[cF] === FF && null !== this.idStr[cF] || (this.idStr[cF] = String(FF)), this.serverIds[cF] = FF, this.kinds[cF] = IF, this.indexById.set(FF, cF)
      }
      despawned(FF, cF) {
        let IF = !1;
        return this.indexById.get(FF) === cF && (this.indexById.delete(FF), IF = !0), cF < this.serverIds.length && this.serverIds[cF] === FF && (this.serverIds[cF] = YF.fd, this.kinds[cF] = 0, this.idStr[cF] = null), IF
      }
      ensureIndex(FF) {
        const cF = this.serverIds.length;
        if (FF < cF) return;
        let IF = 2 * cF;
        for (; IF <= FF;) IF *= 2;
        const KF = new Int32Array(IF).fill(YF.fd);
        KF.set(this.serverIds), this.serverIds = KF;
        const sF = new Uint16Array(IF);
        sF.set(this.kinds), this.kinds = sF;
        for (let AF = cF; AF < IF; AF++) this.idStr.push(null)
      }
      eventView() {
        const FF = this.memory().buffer;
        return FF !== this.eventsBuffer && (this.eventsBuffer = FF, this.events = new DataView(FF, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const FF = this.memory().buffer;
        this.buffer = FF, this.viewPtr < 0 && (this.viewPtr = this.core.yuF()), this.view = new DataView(FF, this.viewPtr, YF.C.BYTES), this.rereadDirectory()
      }
    }

    function RF(FF) {
      return FF >>> YF.e === YF.y.Item
    }

    function pF(FF) {
      var cF, IF;
      const KF = FF & YF.h;
      switch (FF >>> YF.e) {
        case YF.y.Lifeform:
          return null !== (cF = rF.l[KF]) && void 0 !== cF ? cF : null;
        case YF.y.Throwable:
          return null !== (IF = GF.n[KF]) && void 0 !== IF ? IF : null;
        case YF.y.Mesh:
          return "Mesh";
        case YF.y.Audio:
          return "AudioEntity";
        case YF.y.Item:
          return "Item";
        default:
          return null
      }
    }
    const fF = new TextDecoder;

    function MF(FF, cF, IF) {
      if (IF < kF.wd.HEAD_BYTES) return null;
      const KF = FF.getUint32(cF, !0),
        sF = FF.getUint32(cF + 20, !0),
        AF = FF.getUint32(cF + 24, !0),
        uF = kF.wd.HEAD_BYTES + (0, kF.oe)(sF);
      if (KF !== kF.wd.UPDATE && KF !== kF.wd.REMOVE || sF > IF || uF + AF > IF) return null;
      const iF = (IF, KF) => fF.decode(new Uint8Array(FF.buffer, FF.byteOffset + cF + IF, KF)),
        bF = FF.getFloat64(cF + 12, !0);
      return {
        op: KF,
        level: FF.getFloat64(cF + 4, !0),
        durationMs: Number.isNaN(bF) ? null : bF,
        name: iF(kF.wd.HEAD_BYTES, sF),
        icon: iF(uF, AF)
      }
    }

    function eF(FF, cF, IF) {
      return new QF.c(`event ${FF} at ${cF} of ${IF} bytes`)
    }
    var DF = IF(8275),
      LF = IF(450),
      CF = IF(432),
      xF = IF(42195),
      aF = IF(39833),
      qF = IF(2320),
      PF = IF(44264),
      TF = IF(2240),
      dF = IF(39724),
      XF = IF(42251),
      yF = IF(42226),
      lF = IF(42214),
      HF = IF(44060),
      OF = IF(3740),
      UF = IF(42242);

    function hF(FF) {
      if (!(0, UF.e)(FF)) return null;
      const cF = Number(FF);
      return (0 | cF) === cF ? cF : null
    }
    class mF {
      constructor(FF) {
        this.api = FF, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, lF.i)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.FF = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = YF.fd, this.localName = String(YF.fd)
      }
      readView() {
        this.defaultPoseRead = !1, this.FF = null;
        const FF = this.api.queries.directorView() >= YF.Db.BYTES ? this.api.scratchData(YF.Db.BYTES, "the director's view") : null;
        null !== FF && (this.defaultFov = (0, TF.C)(YF.Db.fov(FF, 0)), this.baseFov = (0, TF.C)(YF.Db.baseFov(FF, 0)), this.aspect = YF.Db.aspect(FF, 0), this.bodyHeading = YF.Db.bodyHeading(FF, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(FF) {
        this.viewHeading = FF
      }
      get localPlayerId() {
        const FF = YF.C.localId(this.api.apiView, 0);
        return FF !== this.localId && (this.localId = FF, this.localName = String(FF)), this.localName
      }
      getEntityPosition(FF) {
        return this.readEntity(FF) ? this.entityFeet : null
      }
      getEntityAimPoint(FF) {
        return this.readEntity(FF) ? this.entityAim : null
      }
      getEntityHeading(FF) {
        const cF = hF(FF);
        if (null === cF) return null;
        const IF = YF.C.localId(this.api.apiView, 0);
        return cF === IF && IF !== YF.fd ? this.viewHeading : this.readEntity(FF) ? this.entityHeading : null
      }
      getEntityPitch(FF) {
        return this.readEntity(FF) ? this.entityPitch : null
      }
      getEntityLookHeading(FF) {
        return this.readEntity(FF) ? this.entityLookHeading : null
      }
      raycastTerrain(FF, cF, IF) {
        const KF = this.api.queries.cameraSweep(FF[0], FF[1], FF[2], cF[0], cF[1], cF[2], IF);
        return KF < IF - 1e-6 ? KF : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const FF = this.defaultPose;
        FF.fov = this.defaultFov;
        const cF = this.api.queries.directorDefaultPose() >= YF.xb.BYTES ? this.api.scratchData(YF.xb.BYTES, "the director's default pose") : null;
        if (null === cF) return FF;
        for (let IF = 0; IF < 3; IF++) FF.position[IF] = YF.xb.eye(cF, 0, IF);
        return FF.heading = YF.xb.heading(cF, 0), FF.pitch = YF.xb.pitch(cF, 0), FF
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
      readEntity(FF) {
        const cF = hF(FF);
        if (null === cF) return !1;
        if (cF === this.FF) return this.entityLive;
        this.FF = cF;
        const IF = this.api.queries.directorEntity(cF) >= YF.zb.BYTES ? this.api.scratchData(YF.zb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== IF, null === IF) return !1;
        for (let AF = 0; AF < 3; AF++) this.entityFeet[AF] = YF.zb.feet(IF, 0, AF), this.entityAim[AF] = this.entityFeet[AF];
        this.entityAim[1] += YF.zb.eyeHeight(IF, 0), this.entityHeading = YF.zb.heading(IF, 0);
        const KF = YF.zb.pitch(IF, 0);
        this.entityPitch = Number.isNaN(KF) ? null : KF;
        const sF = YF.zb.lookHeading(IF, 0);
        return this.entityLookHeading = Number.isNaN(sF) ? null : sF, !0
      }
    }
    const nF = {
        mode: "default"
      },
      ZF = {
        show: () => {},
        clear: () => {}
      };

    function jF() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class NF {
      constructor(FF) {
        this.options = FF, this.NG = void 0, this.director = void 0, this.latest = nF, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          Jm: 0,
          Rm: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = YF.tb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.pB = new Int32Array(3 * YF.Td), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * YF.Td), this.NG = new mF(FF.api), this.director = new yF.c(this.NG)
      }
      settingsChanged(FF) {
        let cF = nF;
        if (FF.length > 0) try {
          cF = (0, HF.e)(FF)
        } catch {}
        this.latest = cF, this.pending = cF
      }
      call(FF, cF, IF, KF, sF, AF) {
        var uF, iF;
        this.holding = !1;
        const bF = this.answeredPose && 0 === (KF & YF.Cb.Held);
        let oF;
        try {
          oF = this.answer(FF, cF, IF, KF, sF, AF), this.threw = !1
        } catch (rF) {
          this.options.reportError(rF);
          oF = !this.threw && this.answeredPose && !bF ? this.sendLastPose() : YF.tb.None, this.threw = !0
        }
        return this.answeredPose = oF !== YF.tb.None, this.holding = this.answeredPose && !bF, null === (uF = (iF = this.options).showFacing) || void 0 === uF || uF.call(iF, this.holding ? this.facing : null), oF
      }
      holdsView() {
        return this.holding
      }
      answer(FF, cF, IF, KF, sF, AF) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          NG: uF
        } = this;
        uF.readView();
        if (0 !== (KF & YF.Cb.Held) || uF.setViewHeading((0, dF.s)(uF.bodyHeading)), void 0 !== this.pending) {
          const FF = this.pending;
          this.pending = void 0, this.director.setSettings(FF), this.syncShownSettings()
        }
        this.readLook((0, OF.i)(cF), (0, OF.i)(IF), KF, (0, OF.i)(sF), (0, OF.i)(AF));
        const iF = this.director.update(FF / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !iF) return YF.tb.None;
        const bF = this.lastPose;
        return (0, lF.g)(iF.position, bF.position), bF.heading = (0, dF.s)(iF.heading), bF.pitch = (0, dF.f)(iF.pitch), bF.fovRadians = (0, TF.j)(iF.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return YF.tb.Pose;
        switch (this.facing) {
          case "camera":
            return YF.tb.FaceCamera;
          case "cursor":
            return YF.tb.FaceCursor;
          default:
            return YF.tb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: FF,
          heading: cF,
          pitch: IF,
          fovRadians: KF
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(FF[0], FF[1], FF[2], cF, IF, KF) ? YF.tb.None : this.lastAnswer
      }
      afterFrame(FF) {
        FF ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = nF, this.idle()
      }
      restart() {
        const FF = this.holding;
        this.idle(), this.holding = FF
      }
      idle() {
        var FF, cF;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new yF.c(this.NG), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (FF = (cF = this.options).showFacing) || void 0 === FF || FF.call(cF, null), this.setCentres(0)
      }
      syncShownSettings() {
        const FF = this.director.getSettings();
        if (FF === this.shownSettings) return;
        this.shownSettings = FF;
        const cF = (0, XF.i)(FF);
        this.facing = cF.facing, this.mouseTurns = cF.mouseTurns
      }
      readLook(FF, cF, IF, KF, sF) {
        const AF = this.look,
          uF = 0 !== (IF & YF.Cb.LookPointed);
        if (null === this.mouseTurns && !uF) return AF.Jm = 0, AF.Rm = 0, void(AF.pointedAt = void 0);
        let iF;
        uF && (this.pointedAt.heading = KF, this.pointedAt.pitch = sF, iF = this.pointedAt);
        const {
          NG: bF
        } = this;
        bF.setViewHeading((0, XF.e)(bF.getViewHeading(), FF, cF, iF, "look" === this.mouseTurns, AF))
      }
      writeCentres(FF) {
        const cF = this.next,
          IF = Math.min(FF.length, YF.Td);
        for (let KF = 0; KF < IF; KF++)
          for (let IF = 0; IF < 3; IF++) cF[3 * KF + IF] = Math.floor(FF[KF][IF] / YF.N);
        this.setCentres(IF)
      }
      setCentres(FF) {
        const {
          pB: cF,
          next: IF
        } = this;
        let KF = FF === this.centresLen;
        for (let sF = 0; KF && sF < 3 * FF; sF++) KF = cF[sF] === IF[sF];
        KF || (cF.fill(0), cF.set(IF.subarray(0, 3 * FF)), this.centresLen = FF, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const FF = this.options.cmd();
        null !== FF && (0, YF.Mf)(FF, 0, this.pB, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var FF, cF, IF;
        return null !== (FF = null === (cF = (IF = this.options).screen) || void 0 === cF ? void 0 : cF.call(IF)) && void 0 !== FF ? FF : ZF
      }
      hidden() {
        var FF;
        return (null !== (FF = this.options.isPageHidden) && void 0 !== FF ? FF : jF)()
      }
      now() {
        var FF, cF, IF;
        return null !== (FF = null === (cF = (IF = this.options).now) || void 0 === cF ? void 0 : cF.call(IF)) && void 0 !== FF ? FF : performance.now()
      }
    }
    var wF = IF(42136),
      EF = IF(39062);
    const gF = YF.N * YF.N * YF.N,
      WF = Math.log2(YF.N),
      vF = YF.N - 1,
      Fc = 65535,
      cc = YF._.BYTES / 4,
      Ic = new Uint16Array(gF);

    function Kc(FF, cF, IF) {
      return FF * YF.N * YF.N + cF * YF.N + IF
    }
    class sc {
      constructor(FF) {
        this.chunk = FF
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(FF, cF, IF) {
        return Kc(FF, cF, IF)
      }
    }
    class Ac {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class uc {
      constructor(FF, cF, IF, KF) {
        this.table = FF, this.slot = cF, this.generation = IF, this.epoch = KF, this.YQ = new sc(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Ic, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Bz() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get bY() {
        const FF = this.gameVoxels(),
          cF = this.layers ??= new Uint16Array(YF.N);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let IF = 0; 0 !== this.staleLayers; IF++) {
          const KF = 1 << IF;
          0 !== (this.staleLayers & KF) && (this.staleLayers &= ~KF, cF[IF] = ic(FF, IF))
        }
        return cF
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const FF = this.voxelData(),
          cF = this.writes;
        if (null === cF || 0 === cF.ids.size) return FF;
        if (cF.from !== FF) {
          const IF = cF.patched ??= new Uint16Array(gF);
          IF.set(FF);
          for (const [FF, KF] of cF.ids) IF[FF] = KF;
          cF.from = FF
        }
        return cF.patched
      }
      written(FF) {
        var cF;
        return null === (cF = this.writes) || void 0 === cF ? void 0 : cF.ids.get(FF)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(FF, cF, IF) {
        const KF = this.writes ??= new Ac;
        KF.ids.set(FF, cF), IF && KF.cleared.add(FF), null !== KF.from && (KF.patched[FF] = cF);
        const sF = 1 << (FF >> WF & vF);
        KF.layers |= sF, this.staleLayers |= sF, this.writeCount++
      }
      clearWrites() {
        const FF = this.writes;
        null !== FF && (this.staleLayers |= FF.layers, FF.ids.clear(), FF.cleared.clear(), FF.layers = 0, FF.from = null)
      }
      dataCleared(FF) {
        var cF;
        return !0 === (null === (cF = this.writes) || void 0 === cF ? void 0 : cF.cleared.has(FF))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const FF = this.table.slotWords(),
          cF = this.slot * cc;
        if (this.epoch !== this.table.epoch || cF + cc > FF.length || 0 === FF[cF + 3] || FF[cF + 2] !== this.generation) return this.data = Ic, this.dataPtr = 0, Ic;
        this.version = FF[cF + 1];
        const IF = FF[cF + 0],
          KF = FF.buffer;
        return IF === this.dataPtr && KF === this.dataBuffer || (this.dataPtr = IF, this.dataBuffer = KF, this.data = this.table.voxelsAt(KF, IF)), this.data
      }
    }

    function ic(FF, cF) {
      const IF = FF[cF * YF.N];
      for (let KF = 0; KF < YF.N; KF++) {
        const sF = Kc(KF, cF, 0);
        for (let cF = 0; cF < YF.N; cF++)
          if (FF[sF + cF] !== IF) return Fc
      }
      return IF
    }
    const bc = new Uint32Array(0);

    function oc(FF, cF, IF) {
      return Kc(FF & vF, cF & vF, IF & vF)
    }
    class rc {
      constructor(FF, cF) {
        this.memory = FF, this.apiView = cF, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = bc, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = bc, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(FF, cF, IF, KF, sF, AF) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, AF === YF.$.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (AF !== YF.$.Stored && AF !== YF.$.Unloaded) throw new QF.c(`ChunkSlot flags ${AF}`);
        const uF = (0, EF.b)(FF, cF, IF);
        if (uF < 0) return;
        if (AF === YF.$.Unloaded) return void this.chunks.delete(uF);
        const iF = this.chunks.get(uF);
        (null === iF || void 0 === iF ? void 0 : iF.slot) === KF && iF.generation === sF || this.chunks.set(uF, new uc(this, KF, sF, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const FF = this.apiView(),
          cF = YF.C.chunkSlotsPtr(FF, 0),
          IF = YF.C.chunkSlotsLen(FF, 0);
        cF === this.slotsPtr && IF === this.slotsLen || (this.slotsPtr = cF, this.slotsLen = IF, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const FF = this.apiView(),
          cF = YF.C.walkThroughPtr(FF, 0),
          IF = YF.C.walkThroughLen(FF, 0);
        cF === this.walkPtr && IF === this.walkLen || (this.walkPtr = cF, this.walkLen = IF, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const FF of this.written) FF.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const FF = this.memory().buffer;
        var cF;
        FF !== this.slotsBuffer && (this.slotsBuffer = FF, this.slots = null !== (cF = (0, QF.p)(Uint32Array, FF, this.slotsPtr, this.slotsLen * cc, "the chunk directory")) && void 0 !== cF ? cF : bc);
        return this.slots
      }
      voxelsAt(FF, cF) {
        try {
          var IF;
          return null !== (IF = (0, QF.p)(Uint16Array, FF, cF, gF, "a chunk's voxels")) && void 0 !== IF ? IF : Ic
        } catch (KF) {
          if (!(KF instanceof QF.c)) throw KF;
          return this.corruption ??= KF, Ic
        }
      }
      chunk(FF, cF, IF) {
        var KF;
        return null !== (KF = this.chunks.get((0, EF.b)(FF, cF, IF))) && void 0 !== KF ? KF : null
      }
      isLoaded(FF, cF, IF) {
        return void 0 !== this.chunkAt(Math.floor(FF), Math.floor(cF), Math.floor(IF))
      }
      Ur(FF, cF, IF) {
        var KF;
        const sF = Math.floor(FF),
          AF = Math.floor(cF),
          uF = Math.floor(IF),
          iF = this.chunkAt(sF, AF, uF);
        if (!iF) return 0;
        const bF = oc(sF, AF, uF);
        return null !== (KF = iF.written(bF)) && void 0 !== KF ? KF : iF.voxelData()[bF]
      }
      setOverlay(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const AF = this.chunkAt(FF, cF, IF);
        return !!AF && (AF.hasWrites() || this.written.push(AF), AF.write(oc(FF, cF, IF), KF, sF), !0)
      }
      version(FF, cF, IF) {
        var KF, sF;
        return null !== (KF = null === (sF = this.chunks.get((0, EF.b)(FF, cF, IF))) || void 0 === sF ? void 0 : sF.Bz) && void 0 !== KF ? KF : null
      }
      scan(FF, cF, IF, KF, sF, AF, uF, iF) {
        const bF = YF.N;
        let oF = 0;
        for (let rF = Math.floor(cF / bF); rF * bF < sF; rF++) {
          const GF = rF * bF,
            kF = Math.min(sF - GF, bF);
          for (let sF = Math.floor(FF / bF); sF * bF < KF; sF++) {
            const QF = sF * bF,
              YF = Math.min(KF - QF, bF);
            for (let KF = Math.floor(IF / bF); KF * bF < AF; KF++) {
              const zF = this.chunks.get((0, EF.b)(sF, rF, KF));
              if (!zF) continue;
              const BF = KF * bF,
                JF = Math.max(IF - BF, 0),
                SF = Math.min(AF - BF, bF),
                VF = zF.bY,
                tF = zF.gameVoxels();
              for (let IF = Math.max(cF - GF, 0); IF < kF; IF++) {
                const cF = VF[IF];
                if (cF === Fc || 0 !== uF[cF]) {
                  oF++;
                  for (let cF = Math.max(FF - QF, 0); cF < YF; cF++) {
                    const FF = Kc(cF, IF, 0);
                    for (let KF = JF; KF < SF; KF++) {
                      const sF = tF[FF + KF];
                      0 !== uF[sF] && iF.push(QF + cF, GF + IF, BF + KF, sF)
                    }
                  }
                }
              }
            }
          }
        }
        return oF
      }
      columnTops(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        (0, wF.d)(((FF, cF, IF) => {
          var KF;
          return null !== (KF = this.chunks.get((0, EF.b)(FF, cF, IF))) && void 0 !== KF ? KF : null
        }), Fc, FF, cF, IF, KF, sF, AF, uF, iF, bF)
      }
      dataCleared(FF, cF, IF) {
        var KF;
        const sF = Math.floor(FF),
          AF = Math.floor(cF),
          uF = Math.floor(IF);
        return !0 === (null === (KF = this.chunkAt(sF, AF, uF)) || void 0 === KF ? void 0 : KF.dataCleared(oc(sF, AF, uF)))
      }
      isWalkThrough(FF) {
        if (!Number.isInteger(FF) || FF < 0 || FF > 65535) return !1;
        const cF = this.walkWords(),
          IF = FF >>> 5;
        return IF < cF.length && 1 === (cF[IF] >>> (31 & FF) & 1)
      }
      walkWords() {
        const FF = this.memory().buffer;
        var cF;
        FF !== this.walkBuffer && (this.walkBuffer = FF, this.walk = null !== (cF = (0, QF.p)(Uint32Array, FF, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== cF ? cF : bc);
        return this.walk
      }
      chunkAt(FF, cF, IF) {
        if ((0 | FF) !== FF || (0 | cF) !== cF || (0 | IF) !== IF) return;
        const KF = (0, EF.b)(FF >> WF, cF >> WF, IF >> WF);
        return KF !== this.lastKey && (this.lastKey = KF, this.lastChunk = this.chunks.get(KF)), this.lastChunk
      }
    }
    var Gc = IF(41528),
      kc = IF(40804),
      Qc = IF(41202),
      Yc = IF(39404),
      zc = IF(39697),
      Bc = IF(36380),
      Jc = IF(42138),
      Sc = IF(42144),
      Vc = IF(39399),
      tc = IF(879);
    const Rc = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      pc = [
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
      fc = pc.map((FF => {
        let [cF] = FF;
        return cF
      })),
      Mc = Uint8Array.from(pc, (FF => {
        let [, cF] = FF;
        return cF
      })),
      ec = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Dc = 8,
      Lc = [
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
        [221, 2],
        [223, 3],
        [226, 3],
        [229, 4],
        [286, 4],
        [291, 5],
        [297, 5],
        [302, 4],
        [306, 8],
        [321, 5],
        [326, 8],
        [334, 4],
        [346, 4],
        [356, 4],
        [360, 5],
        [365, 4],
        [369, 4],
        [373, 4],
        [377, 6],
        [383, 6],
        [389, 4],
        [394, 4],
        [399, 4],
        [403, 3],
        [406, 9],
        [435, 3],
        [439, 2],
        [442, 4],
        [448, 4]
      ];
    var Cc = IF(39346),
      xc = IF(39364),
      ac = IF(4290),
      qc = IF(39391),
      Pc = IF(41983),
      Tc = IF(39359),
      dc = IF(907);
    class Xc {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dc.e;
        this.sound = FF, this.onError = cF, this.idle = IF, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = FF => {
          this.cancelIdle = null;
          try {
            if (FF.timeRemaining() >= 1) {
              let FF = this.queue.shift();
              for (; void 0 !== FF && !this.load(FF);) FF = this.queue.shift()
            }
          } catch (cF) {
            this.onError(cF)
          } finally {
            this.schedule()
          }
        }
      }
      preload(FF) {
        const cF = [...FF].sort(((FF, cF) => FF - cF));
        for (const IF of cF) this.asked.has(IF) || (this.asked.add(IF), this.queue.push(IF));
        this.schedule()
      }
      cancel() {
        var FF;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (FF = this.cancelIdle) || void 0 === FF || FF.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(FF) {
        const cF = this.sound(FF, !1),
          IF = this.sound(FF, !0),
          [KF, sF] = "unloaded" === cF.state() && "unloaded" !== IF.state() ? [IF, cF] : [cF, IF],
          AF = this.gen,
          uF = () => {
            try {
              AF === this.gen && "unloaded" === sF.state() && sF.load()
            } catch (FF) {
              this.onError(FF)
            }
          },
          iF = KF.state();
        return "unloaded" === iF ? (KF.once("load", uF), KF.load(), !0) : "unloaded" === sF.state() && ("loading" === iF ? (KF.once("load", uF), !1) : (sF.load(), !0))
      }
    }
    var yc = IF(44164);

    function lc(FF) {
      var cF;
      const IF = function(FF) {
        let cF = 0,
          IF = fc.length;
        for (; cF < IF;) {
          const KF = cF + IF >>> 1;
          fc[KF] < FF ? cF = KF + 1 : IF = KF
        }
        return cF
      }(FF);
      if ("" === FF || null === (cF = fc[IF]) || void 0 === cF || !cF.startsWith(FF)) return null;
      if (fc[IF] === FF) return [IF, 1];
      let KF = IF + 1;
      for (; KF < fc.length && fc[KF].startsWith(FF);) KF++;
      return [IF, KF - IF]
    }

    function Hc(FF) {
      let [cF, IF] = FF, KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === IF ? cF : cF + Math.floor(KF() * IF)
    }

    function Oc(FF) {
      for (const cF of Lc)
        if (cF[0] <= FF && FF < cF[0] + cF[1]) return cF;
      return null
    }

    function Uc(FF) {
      const cF = [];
      for (const IF of FF) {
        const FF = lc(IF);
        if (null !== FF)
          for (let IF = FF[0]; IF < FF[0] + FF[1]; IF++) cF.push(IF)
      }
      return cF
    }

    function hc(FF) {
      const cF = [];
      for (let IF = 0; IF < Mc.length; IF++) Mc[IF] === FF && cF.push(IF);
      return cF
    }
    const mc = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      nc = tc.g.MJ * tc.g.playerEyeToHeightRatio,
      Zc = [0, 0, -1, 0, 1, 0],
      jc = Rc.indexOf("note");

    function Nc(FF) {
      return FF >= 0 ? Math.min(1, FF) : 0
    }
    class wc {
      constructor(FF, cF, IF, KF, sF) {
        this.group = FF, this.loudness = cF, this.startMs = IF, this.howl = KF, this.host = sF, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const FF = this.host.alive(this.id);
        return FF ? 1e3 * this.howl.duration(this.id) / FF.rate : 0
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
    class Ec {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          KF = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = FF, this.listener = cF, this.now = IF, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Tc.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: FF => this.aliveVoice(FF),
          started: FF => this.started.has(FF),
          drop: FF => {
            var cF;
            null === (cF = this.live.get(FF)) || void 0 === cF || cF.howl.stop(FF), this.forget(FF)
          }
        }, this.handlers = {
          playSound: (FF, cF, IF, KF, sF, AF, uF, iF, bF) => {
            if (KF >= fc.length) return;
            const oF = 0 !== (sF & YF.fe.Loop);
            (0, ac.o)("audio") && fc[KF].startsWith("water") && (0, ac.i)("audio", `water: play ${fc[KF]} volume ${uF.toFixed(2)}${oF?" loop":""}${sF&YF.fe.TwoD?"":" spatial (not the local player's)"}`), sF & YF.fe.TwoD ? this.start(KF, !1, uF, AF, iF, oF, Oc(KF)) : this.startSpatial(KF, uF, AF, iF, oF, FF, cF, IF, bF, this.earDistSq(FF, cF, IF), Oc(KF))
          },
          soundPos: (FF, cF, IF, KF) => {
            const sF = this.core.get(KF);
            var AF;
            void 0 !== sF && (null === (AF = this.live.get(sF)) || void 0 === AF || AF.howl.pos(IF, cF, FF, sF))
          },
          soundSet: (FF, cF, IF, KF) => {
            const sF = this.core.get(FF),
              AF = void 0 === sF ? void 0 : this.live.get(sF);
            void 0 !== sF && AF && (this.setRel(sF, cF), AF.rate = IF, AF.howl.rate(IF, sF), AF.spatial && AF.howl.pannerAttr({
              refDistance: KF
            }, sF))
          },
          soundFade: (FF, cF, IF, KF) => {
            const sF = this.core.get(FF);
            void 0 !== sF && this.fade(sF, cF, IF, 0 !== (KF & YF.be.StopAfter))
          },
          soundStop: FF => {
            const cF = this.core.get(FF);
            var IF;
            void 0 !== cF && (null === (IF = this.live.get(cF)) || void 0 === IF || IF.howl.stop(cF), this.forget(cF))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Xc(((FF, cF) => this.howl(FF, cF)), (FF => {
          this.errors++, console.error("Audio preload failed", FF)
        }), KF)
      }
      preload(FF) {
        this.loader.preload(FF)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let FF = 0; FF < fc.length; FF++) {
          if (xc.d.has(Rc[Mc[FF]])) continue;
          const cF = [];
          for (const IF of [!1, !0]) {
            const KF = gc(FF, IF),
              sF = this.howls.get(KF);
            void 0 !== sF && "loading" !== sF.state() && cF.push({
              key: KF,
              howl: sF
            })
          }
          if (cF.some((FF => {
              let {
                howl: cF
              } = FF;
              return "loaded" === cF.state()
            })))
            for (const {
                key: FF,
                howl: IF
              }
              of cF) this.howls.delete(FF), "loaded" === IF.state() ? (0, Cc.f)(IF) : IF.unload()
        }
      }
      onAudioEvent(FF, cF, IF, KF) {
        if (FF < YF.u.PlaySound || FF > YF.u.SoundReset) return !1;
        try {
          return (0, YF.oe)(FF, cF, IF, KF, this.handlers)
        } catch (sF) {
          return this.errors++, console.error("Audio event failed", sF), !0
        }
      }
      applyListener(FF) {
        const cF = 0 !== YF.F.underwater(FF, 0);
        cF !== this.underwater && (this.underwater = cF, this.listener.muffle(cF));
        const IF = 0 !== YF.F.waterNear(FF, 0);
        if (IF !== this.waterNear && (this.waterNear = IF, IF)) try {
          for (const FF of Uc(Pc.e)) {
            const cF = this.howl(FF, !1);
            "unloaded" === cF.state() && cF.load()
          }
        } catch (AF) {
          this.errors++, console.error("Audio preload failed", AF)
        }
        const KF = this.nextPose;
        for (let uF = 0; uF < 3; uF++) KF[2 - uF] = YF.F.listener(FF, 0, uF), KF[5 - uF] = YF.F.forward(FF, 0, uF), KF[8 - uF] = YF.F.up(FF, 0, uF);
        0 === KF[3] && 0 === KF[4] && 0 === KF[5] && KF.set(this.posed ? this.pose.subarray(3) : Zc, 3);
        for (let uF = 0; uF < 9; uF++)
          if (!Number.isFinite(KF[uF])) return;
        const sF = this.pose;
        if (this.posed) {
          let FF = !0;
          for (let cF = 0; cF < 9 && FF; cF++) FF = KF[cF] === sF[cF];
          if (FF) return
        }
        this.listener.apply(KF) && (sF.set(KF), this.posed = !0)
      }
      playGame(FF, cF, IF, KF, sF, AF, uF) {
        const iF = lc(FF);
        if (null === iF) return yc.b;
        const bF = Hc(iF),
          oF = iF[1] > 1 ? iF : null;
        if (!IF) {
          const {
            howl: FF,
            id: IF
          } = this.start(bF, !1, cF, 0, 1, uF, oF);
          return this.gameSound(FF, IF, !1)
        }
        const rF = IF[0],
          GF = IF[1] + nc,
          kF = IF[2];
        if (!Number.isFinite(rF) || !Number.isFinite(GF) || !Number.isFinite(kF)) return yc.b;
        let QF;
        if (KF) {
          const FF = rF - KF[0],
            cF = GF - KF[1],
            IF = kF - KF[2];
          if (QF = FF * FF + cF * cF + IF * IF, QF > sF * sF) return yc.b
        } else QF = this.earDistSq(rF, GF, kF);
        const YF = this.startSpatial(bF, cF, 0, 1, uF, rF, GF, kF, AF, QF, oF);
        return YF ? this.gameSound(YF.howl, YF.id, !0) : yc.b
      }
      setMaster(FF, cF) {
        this.level = Nc(FF);
        const IF = cF ? this.level : 0;
        if (IF !== this.master) {
          this.master = IF;
          for (const [FF, cF] of this.live) cF.fadeMs = 0, cF.gain = cF.rel * this.master, cF.howl.volume(cF.gain, FF)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const cF of [...this.core.values()]) {
          var FF;
          null === (FF = this.live.get(cF)) || void 0 === FF || FF.howl.stop(cF)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [FF, cF] of [...this.live]) cF.howl.stop(FF), this.forget(FF);
        this.core.clear()
      }
      gameSound(FF, cF, IF) {
        const KF = {
          stop: () => (this.live.has(cF) && FF.stop(cF), KF),
          fade: (FF, IF, sF) => {
            var AF, uF;
            const iF = this.level > 0 ? IF / this.level : IF > 0 && null !== (AF = null === (uF = this.live.get(cF)) || void 0 === uF ? void 0 : uF.rel) && void 0 !== AF ? AF : 0;
            return this.fade(cF, iF, sF, !1), KF
          },
          rate: IF => {
            const sF = this.live.get(cF);
            return sF && (sF.rate = function(FF) {
              return FF > 0 && FF < 1 / 0 ? FF : 1
            }(IF), FF.rate(sF.rate, cF)), KF
          },
          getVolume: () => {
            var FF, IF;
            return (null !== (FF = null === (IF = this.live.get(cF)) || void 0 === IF ? void 0 : IF.rel) && void 0 !== FF ? FF : 0) * this.level
          },
          getRelativeVolume: () => {
            var FF, IF;
            return null !== (FF = null === (IF = this.live.get(cF)) || void 0 === IF ? void 0 : IF.rel) && void 0 !== FF ? FF : 0
          },
          setRelativeVolume: FF => (this.setRel(cF, FF), KF),
          setPannerAttr: sF => {
            if (IF && this.live.has(cF)) {
              const IF = {
                ...mc,
                refDistance: Yc.h
              };
              for (const [FF, cF] of Object.entries(sF)) "number" !== typeof cF && "string" !== typeof cF || (IF[FF] = cF);
              FF.pannerAttr({
                coneOuterAngle: IF.coneOuterAngle
              }, cF), FF.pannerAttr(IF, cF)
            }
            return KF
          },
          setPosition: sF => (IF && this.live.has(cF) && Number.isFinite(sF[0] + sF[1] + sF[2]) && FF.pos(sF[2], sF[1], sF[0], cF), KF),
          setMuffle: IF => (this.live.has(cF) && this.listener.muffleSound(FF, cF, IF), KF)
        };
        return KF
      }
      startSpatial(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
        const GF = this.howl(FF, !0);
        let kF = null;
        if (!sF) {
          if (this.failed.has(GF)) return null;
          const IF = Mc[FF] === jc ? null : (0, Tc.g)(fc[FF]),
            KF = (0, Tc.d)(Nc(cF), Math.sqrt(oF), bF);
          if (kF = new wc(IF, KF, this.now(), GF, this.voiceHost), !this.voices.admit(kF)) return null
        }
        const QF = this.start(FF, !0, cF, IF, KF, sF, rF);
        return kF && (kF.id = QF.id, kF.direct = "loaded" === GF.state() && !GF._playLock), GF.pannerAttr({
          coneOuterAngle: 360
        }, QF.id), GF.pannerAttr({
          ...mc,
          refDistance: bF
        }, QF.id), GF.pos(iF, uF, AF, QF.id), !sF && this.posed && (0, qc.g)() && (0, qc.e)(Rc[Mc[FF]], fc[FF], AF - this.pose[2], iF - this.pose[0]), QF
      }
      aliveVoice(FF) {
        const cF = this.live.get(FF);
        if (!cF) return;
        const IF = cF.howl._soundById(FF);
        if (IF && !IF._ended) return cF;
        this.forget(FF)
      }
      earDistSq(FF, cF, IF) {
        if (!this.posed) return 0;
        const KF = FF - this.pose[2],
          sF = cF - this.pose[1],
          AF = IF - this.pose[0];
        return KF * KF + sF * sF + AF * AF
      }
      start(FF, cF, IF, KF, sF, AF, uF) {
        const iF = Nc(IF),
          bF = this.howl(FF, cF);
        "unloaded" === bF.state() && (bF.load(), null !== uF && this.loadPick(uF, cF));
        const oF = bF.play(Cc.d),
          rF = iF * this.master;
        return bF.volume(rF, oF), this.live.set(oF, {
          howl: bF,
          rel: iF,
          gain: rF,
          fadeFrom: rF,
          fadeAt: 0,
          fadeMs: 0,
          rate: sF,
          handle: KF,
          spatial: cF,
          stopTimer: void 0
        }), 0 !== KF && this.core.set(KF, oF), 1 !== sF && bF.rate(sF, oF), AF && bF.loop(!0, oF), {
          howl: bF,
          id: oF
        }
      }
      loadPick(FF, cF) {
        let [IF, KF] = FF;
        for (let AF = IF; AF < IF + KF; AF++) {
          var sF;
          const FF = this.howl(AF, cF);
          "unloaded" === FF.state() && "loading" !== (null === (sF = this.howls.get(gc(AF, !cF))) || void 0 === sF ? void 0 : sF.state()) && FF.load()
        }
      }
      howl(FF, cF) {
        const IF = gc(FF, cF);
        let KF = this.howls.get(IF);
        if (!KF) {
          const sF = this.createHowl(fc[FF], cF);
          sF.on("end", (FF => {
            sF.loop(FF) || this.forget(FF)
          })), sF.on("stop", (FF => {
            this.forget(FF)
          })), sF.on("play", (FF => {
            this.live.has(FF) && this.started.add(FF)
          })), sF.on("loaderror", (FF => {
            if ("loaded" !== sF.state()) {
              this.failed.add(sF);
              for (const [FF, cF] of this.live) cF.howl === sF && this.forget(FF)
            } else "number" === typeof FF && this.forget(FF)
          })), this.howls.set(IF, sF), KF = sF
        }
        return KF
      }
      setRel(FF, cF) {
        const IF = this.live.get(FF);
        IF && (Wc(IF), IF.fadeMs = 0, IF.rel = Nc(cF), IF.gain = IF.rel * this.master, IF.howl.volume(IF.gain, FF))
      }
      fade(FF, cF, IF, KF) {
        const sF = this.live.get(FF);
        if (!sF) return;
        Wc(sF);
        const {
          howl: AF
        } = sF, uF = this.gainNow(sF);
        sF.rel = Nc(cF), sF.gain = sF.rel * this.master;
        const iF = IF > 0 ? Math.min(IF, 65535) : 0,
          bF = "loaded" !== AF.state() || AF._playLock,
          oF = 0 === iF || uF === sF.gain || bF && AF._queue.some((FF => "fade" === FF.event));
        sF.fadeMs = oF ? 0 : iF, oF ? AF.volume(sF.gain, FF) : (sF.fadeFrom = uF, sF.fadeAt = this.now(), AF.fade(uF, sF.gain, iF, FF)), KF && (oF ? AF.stop(FF) : sF.stopTimer = setTimeout((() => {
          sF.stopTimer = void 0, AF.stop(FF)
        }), iF))
      }
      gainNow(FF) {
        if (FF.fadeMs > 0) {
          const cF = (this.now() - FF.fadeAt) / FF.fadeMs;
          if (cF < 1) return FF.fadeFrom + (FF.gain - FF.fadeFrom) * Math.max(0, cF);
          FF.fadeMs = 0
        }
        return FF.gain
      }
      forget(FF) {
        this.started.delete(FF);
        const cF = this.live.get(FF);
        cF && (Wc(cF), this.live.delete(FF), 0 !== cF.handle && this.core.get(cF.handle) === FF && this.core.delete(cF.handle))
      }
    }

    function gc(FF, cF) {
      return 2 * FF + (cF ? 1 : 0)
    }

    function Wc(FF) {
      void 0 !== FF.stopTimer && (clearTimeout(FF.stopTimer), FF.stopTimer = void 0)
    }
    var vc = IF(44050),
      FI = IF(42147);
    class cI {
      constructor(FF, cF, IF, KF) {
        this.key = FF, this.model = cF, this.host = KF, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.xbF = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.lY = !1, this.capacity = Math.max(1, Math.ceil(IF)), this.records = new Float32Array(this.capacity * Gc.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * YF.zc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(KF.cmd())
      }
      setOrigin(FF, cF, IF) {
        this.origin[0] = FF, this.origin[1] = cF, this.origin[2] = IF
      }
      markDirty(FF) {
        !this.lY && FF >= 0 && FF < this.capacity && FF < YF.zc.Max && this.Az(FF, FF + 1)
      }
      commit(FF) {
        if (this.lY) return;
        (FF = Math.min(Math.max(Math.floor(FF), 0), this.capacity, YF.zc.Max)) > this.count && this.Az(this.count, FF), this.count = FF;
        const {
          origin: cF,
          sentOrigin: IF,
          dirtyList: KF
        } = this, sF = this.xbF !== FF, AF = IF[0] !== cF[0] || IF[1] !== cF[1] || IF[2] !== cF[2];
        if (0 === KF.length && !sF && !AF) return;
        const uF = this.host.cmd();
        if (!uF || !this.make(uF)) return;
        const iF = KF.length,
          {
            records: bF,
            tailView: oF
          } = this;
        for (let rF = 0; rF < iF; rF++) {
          const FF = KF[rF],
            cF = FF * Gc.c,
            IF = rF * YF.zc.Bytes,
            sF = 0 !== bF[cF + Gc.g] ? YF.zc.Hidden : 0;
          oF.setUint32(IF, (FF | sF) >>> 0, !0), oF.setFloat32(IF + 4, bF[cF], !0), oF.setFloat32(IF + 8, bF[cF + 1], !0), oF.setFloat32(IF + 12, bF[cF + 2], !0)
        }
        if ((0, YF.Ye)(uF, 0, this.key, FF, cF, iF, this.tailOf(iF))) {
          for (let FF = 0; FF < iF; FF++) this.isDirty[KF[FF]] = 0;
          KF.length = 0, this.xbF = FF, IF[0] = cF[0], IF[1] = cF[1], IF[2] = cF[2]
        }
      }
      grow(FF) {
        (FF = Math.ceil(FF)) <= this.capacity || this.lY || (this.records = (0, FI.c)(this.records, new Float32Array(FF * Gc.c)), this.isDirty = (0, FI.c)(this.isDirty, new Uint8Array(FF)), this.tail = new Uint8Array(FF * YF.zc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = FF)
      }
      dispose() {
        this.lY || (this.lY = !0, this.host.lY(this, this.made ? this.key : null))
      }
      make(FF) {
        if (!this.made && FF) {
          const {
            item: cF,
            scale: IF,
            yaw: KF
          } = this.model;
          this.made = (0, YF.af)(FF, 0, this.key, cF, IF, KF)
        }
        return this.made
      }
      tailOf(FF) {
        const cF = FF * YF.zc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === cF || (this.tailCut = this.tail.subarray(0, cF)), this.tailCut
      }
      Az(FF, cF) {
        const {
          dirtyList: IF,
          isDirty: KF
        } = this;
        for (let sF = FF; sF < cF; sF++) 0 === KF[sF] && (KF[sF] = 1, IF.push(sF))
      }
    }
    var II = IF(736),
      KI = IF(45244);
    const sI = new TextEncoder,
      AI = new Uint8Array(0),
      uI = [0, 0, 0];
    class iI {
      constructor(FF, cF) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: FF,
          serverId: cF,
          owes: FF => {
            this.owing.add(FF)
          },
          settled: (FF, cF) => {
            this.owing.delete(FF), cF && this.live.delete(FF)
          }
        }
      }
      create(FF, cF) {
        return IF = FF, II.i.includes(IF) ? this.add({
          lifeform: rF.l.indexOf(FF)
        }, cF) : null;
        var IF
      }
      createCosmetic(FF, cF) {
        const IF = KI.COSMETIC_MODEL_KEYS.get(FF);
        return void 0 === IF ? null : this.add({
          attachment: IF
        }, cF)
      }
      add(FF, cF) {
        const IF = new bI(++this.keys, FF, cF, this.host);
        return this.live.add(IF), IF
      }
      disposeAll() {
        for (const FF of [...this.live]) FF.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const FF = this.host.cmd();
        for (const cF of this.owing)
          if (!cF.sync(FF)) return
      }
    }
    class bI {
      constructor(FF, cF, IF, KF) {
        this.key = FF, this.source = cF, this.scale = IF, this.host = KF, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = AI, this.perch = null, this.owed = 1, this.lY = !1, this.sync()
      }
      setPose(FF, cF) {
        this.lY || (this.feet[0] = FF[0], this.feet[1] = FF[1], this.feet[2] = FF[2], this.yaw = cF, this.owed |= 2, this.sync())
      }
      setVisible(FF) {
        this.lY || FF === this.visible || (this.visible = FF, this.owed |= 4, this.sync())
      }
      setClip(FF) {
        this.lY || FF === this.clip || (this.clip = FF, this.clipBytes = null === FF ? AI : sI.encode(FF), this.owed |= 16, this.sync())
      }
      setPerch(FF) {
        this.lY || (this.perch = FF, this.owed |= 32, this.sync())
      }
      dispose() {
        this.lY || (this.lY = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(FF) ? (this.host.settled(this, this.lY), !0) : (this.host.owes(this), !1)
      }
      write(FF) {
        if (!FF) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, YF.ff)(FF, 0, this.key, this.source.lifeform, this.scale) : (0, YF.Ee)(FF, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: cF,
          perch: IF
        } = this, KF = (2 & cF ? YF.Zc.Pose : 0) | (4 & cF ? YF.Zc.Visible : 0) | (16 & cF ? YF.Zc.Clip : 0) | (32 & cF ? YF.Zc.Perch : 0);
        if (0 !== KF) {
          var sF, AF;
          if (!(0, YF.df)(FF, 0, this.key, KF, this.visible ? 1 : 0, IF ? 1 : 0, this.feet, this.yaw, IF ? this.host.serverId(IF.FF) : 0, null !== (sF = null === IF || void 0 === IF ? void 0 : IF.offset) && void 0 !== sF ? sF : uI, null !== (AF = null === IF || void 0 === IF ? void 0 : IF.yaw) && void 0 !== AF ? AF : 0, 16 & cF ? this.clipBytes : AI)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, YF.cf)(FF, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var oI = IF(44243);

    function rI(FF, cF, IF, KF) {
      return (0, oI.b)(), (0, YF.Pf)(FF, cF, IF, KF)
    }
    var GI = IF(44036),
      kI = IF(44257);
    const QI = [0, 0, 0],
      YI = [0, 0, 0],
      zI = [0, 0, 0],
      BI = [0, 0, 0],
      JI = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      SI = [0, 0, 0],
      VI = [0, 0],
      tI = [1, 1, 1],
      RI = 1 / 3;
    const pI = kc.h;

    function fI(FF) {
      const cF = kc.d[FF],
        IF = cF && kc.h[cF.mainMultiblock];
      return IF && {
        main: IF,
        x: cF.compX,
        y: cF.compY,
        z: cF.compZ
      }
    }

    function MI(FF) {
      if (null === FF || void 0 === FF) return YF.fd;
      const cF = +FF;
      return Number.isInteger(cF) && cF >= -2147483648 && cF <= 2147483647 && String(cF) === String(FF) ? cF : YF.fd
    }

    function eI(FF, cF, IF) {
      return (0, YF.Vf)(FF, 0, cF, null !== IF && void 0 !== IF ? IF : Number.NaN)
    }
    class DI {
      constructor(FF) {
        this.deps = FF, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new iI((() => this.deps.cmd()), MI), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Jc.e((FF => {
          const cF = this.deps.sendCmd();
          null !== cF && rI(cF, 0, GI.e.GameCodeMessage, (0, HF.g)((0, GI.z)(FF)))
        }), (() => this.deps.connectionSuspended()), Jc.h), this.poolHost = {
          cmd: () => this.deps.cmd(),
          lY: (FF, cF) => {
            this.livePools.delete(FF), null !== cF && (this.owedFrees.push(cF), this.flushOwed())
          }
        }, this.api = FF.api, this.live = FF.live, this.chunks = FF.chunks, this.items = FF.items, this.tables = FF.tables
      }
      isLocal(FF) {
        return null !== FF && void 0 !== FF && +FF === this.api.localId
      }
      assertLocal(FF, cF) {
        if (!this.isLocal(FF)) throw new Error(`Attempted to ${cF} for a player that is not the local player`)
      }
      VV(FF) {
        const cF = this.api.VV(FF);
        if (!cF) throw new Error(`Entity ${FF} has no replicated position`);
        return cF
      }
      checkValid(FF) {
        return !!this.deps.isSessionLive() && (null === FF || void 0 === FF || this.api.checkValid(FF))
      }
      isAlive(FF) {
        return !1 !== this.api.isAlive(FF)
      }
      getItemStat(FF, cF, IF) {
        return this.isLocal(FF) || null !== FF && "Player" === this.api.getEntityType(FF) ? this.tables.getItemStat(cF, IF) : this.tables.getDefaultItemStat(cF, IF)
      }
      getClientOption(FF, cF) {
        return this.assertLocal(FF, "get a client option"), this.tables.getClientOption(cF)
      }
      openShop(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(FF, "open shop"), uF.k.YG("showShopFromServer", {
          toggle: cF,
          Bc: IF
        }, !0)
      }
      sendMessage(FF, cF, IF) {
        this.assertLocal(FF, "send a message");
        const KF = "string" === typeof cF ? [{
          str: cF,
          style: IF
        }] : cF;
        uF.k.YG("chat", {
          content: KF
        }, !0)
      }
      getEntityType(FF) {
        return this.api.getEntityType(FF)
      }
      getEntityName(FF) {
        const cF = MI(FF);
        return cF === YF.fd ? void 0 : (0, vc.h)(this.api, cF)
      }
      hasEffect(FF, cF) {
        const IF = MI(FF);
        return IF !== YF.fd && (0, vc.e)(this.api, IF, cF)
      }
      getMetaInfo(FF) {
        return this.tables.getMetaInfo(FF)
      }
      getPlayerDbId(FF) {
        return this.assertLocal(FF, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(FF, cF, IF) {
        if (!this.chunks.dataCleared(FF, cF, IF)) return (0, vc.d)(this.api, FF, cF, IF)
      }
      IJ(FF, cF, IF, KF) {
        this.setBlockId(FF, cF, IF, this.tables.getItemId(KF))
      }
      setOtherEntitySetting(FF, cF, IF, KF) {
        if (!this.isLocal(FF)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(YF.sd, IF)) throw new Error(`Unknown other-entity setting ${IF}`);
        const sF = YF.sd[IF],
          AF = MI(cF);
        if (AF === YF.fd || !this.deps.beforeWrite()) return;
        const uF = (0, HF.g)(KF);
        if (uF.length > 16384) throw new Error(`The other-entity setting ${IF}'s value is over 16384 bytes`);
        const iF = this.api.memoryView(Uint8Array, this.api.scratch(), uF.length, "set_other_entity_setting's value");
        iF && (iF.set(uF), this.api.queries.setOtherEntitySetting(AF, sF, uF.length))
      }
      getPositionView(FF) {
        return this.live.position(+FF)
      }
      readDrawnPosition(FF, cF) {
        return this.api.readDrawnPosition(MI(FF), cF)
      }
      getDrawnHeading(FF) {
        const cF = this.drawnEntity(FF);
        if (!cF) return null;
        if (1 === YF.zb.headingIsDrawn(cF, 0)) return YF.zb.heading(cF, 0);
        const IF = this.api.apiView;
        return this.isLocal(FF) && 0 === (YF.C.playerFlags(IF, 0) & YF.Jd.FreeCam) ? YF.C.heading(IF, 0) : null
      }
      getDrawnEyeHeight(FF) {
        const cF = this.drawnEntity(FF),
          IF = cF ? YF.zb.eyeHeight(cF, 0) : 0;
        return IF > 0 ? IF : null
      }
      isArmourPartWorn(FF, cF) {
        const IF = this.drawnEntity(FF);
        return null !== IF && 0 !== (YF.zb.armourWorn(IF, 0) & 1 << rF.e.indexOf(cF))
      }
      drawnEntity(FF) {
        const cF = MI(FF);
        return cF === YF.fd || this.api.queries.directorEntity(cF) < YF.zb.BYTES ? null : this.api.scratchData(YF.zb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(FF) {
        const cF = MI(FF);
        return cF !== YF.fd && 1 === this.api.queries.entityDrawn(cF)
      }
      getPlayerIds() {
        return kI.f.ids()
      }
      getPlayerCosmetics(FF) {
        var cF;
        return null !== (cF = (0, kI.g)(FF)) && void 0 !== cF ? cF : null
      }
      getLocalPlayerMovement() {
        const FF = YF.C.playerFlags(this.api.apiView, 0);
        return 0 === (FF & YF.Jd.Replay) && this.api.readDrawnPosition(this.api.localId, zI) ? {
          onGround: 0 !== (FF & YF.Jd.OnGround),
          jumpHeld: 0 !== (FF & YF.Jd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, Qc.x)(this.deps.localPhysicsType())
      }
      nsF(FF) {
        return this.isLocal(FF) ? this.items.nu() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var FF, cF;
        return "Gun" === (null === (FF = this.aliveHeld()) || void 0 === FF || null === (cF = FF.typeObj) || void 0 === cF ? void 0 : cF.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.nu()
      }
      isCrosshairShown() {
        var FF, cF;
        const IF = (0, zc.e)(KF.c.get("crosshairGameView"), KF.c.get("crosshairShownOverride"));
        if (null !== IF) return IF;
        const sF = null === (FF = this.aliveHeld()) || void 0 === FF ? void 0 : FF.typeObj,
          AF = "Gun" === (null === sF || void 0 === sF ? void 0 : sF.type),
          uF = AF || !0 === (null === sF || void 0 === sF ? void 0 : sF.showsAimingUi),
          iF = 0 === (YF.C.playerFlags(this.api.apiView, 0) & YF.Jd.ZoomFirstPerson),
          bF = null !== (cF = this.tables.getClientOption("gunshotOrigin")) && void 0 !== cF ? cF : null;
        return (0, zc.g)({
          gun: AF,
          aimable: uF
        }, iF, (0, Bc.d)(), bF)
      }
      setCrosshairShown(FF) {
        KF.c.set({
          crosshairShownOverride: FF
        })
      }
      getInventoryFreeSlotCount(FF) {
        return this.isLocal(FF) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(FF) {
        return this.isLocal(FF) ? this.items.selectedSlot : null
      }
      getItemSlot(FF, cF) {
        return this.isLocal(FF) ? this.items.slot(cF) : null
      }
      swapInventorySlots(FF, cF) {
        return this.items.swap(FF, cF)
      }
      isPlayerCrouching(FF) {
        if (this.isLocal(FF)) return 0 !== (YF.C.playerFlags(this.api.apiView, 0) & YF.Jd.Crouching);
        const cF = MI(FF);
        return cF !== YF.fd && 1 === this.api.queries.entityCrouching(cF)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (YF.C.playerFlags(this.api.apiView, 0) & YF.Jd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.fKF()
      }
      getActionRay() {
        const FF = this.api.apiView;
        for (let cF = 0; cF < 3; cF++) JI.origin[cF] = YF.C.OKF(FF, 0, cF), JI.direction[cF] = YF.C.actionDir(FF, 0, cF);
        return JI
      }
      canModifyBlockAt(FF, cF, IF) {
        return 1 === this.api.queries.canModify(FF, cF, IF)
      }
      isSolidToPlayerBlockId(FF) {
        return this.tables.isSolidBlockId(FF) && !this.chunks.isWalkThrough(FF)
      }
      blockNameToBlockId(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(FF, cF)
      }
      blockIdToBlockName(FF) {
        return this.tables.nameOfId(FF)
      }
      GsF(FF, cF, IF, KF, sF) {
        return 1 === this.api.queries.terrainBlocked(KF, FF, cF, IF, MI(null !== sF && void 0 !== sF ? sF : null))
      }
      getChunkVersion(FF, cF, IF) {
        return this.chunks.version(FF, cF, IF)
      }
      scanBlocks(FF, cF, IF, KF, sF, AF, uF, iF) {
        return this.chunks.scan(FF, cF, IF, KF, sF, AF, uF, iF)
      }
      readColumnTops(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        this.chunks.columnTops(FF, cF, IF, KF, sF, AF, uF, iF, bF)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(FF, cF, IF) {
        return this.chunks.isLoaded(FF, cF, IF)
      }
      getBlockId(FF, cF, IF) {
        return this.chunks.Ur(FF, cF, IF)
      }
      playSound(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(FF)) return null;
        const uF = this.playSoundFrom(cF, IF, sF, AF);
        return 1 === KF ? uF : uF.rate(KF)
      }
      preloadSounds(FF) {
        var cF, IF;
        null === (cF = (IF = this.deps).preloadSounds) || void 0 === cF || cF.call(IF, FF)
      }
      prepareSoundMuffle(FF) {
        (0, Vc.i)(FF)
      }
      playSoundFrom(FF, cF, IF, KF) {
        var sF, AF;
        const uF = this.deps.playSound;
        if (!uF) return yc.b;
        const iF = null === IF || void 0 === IF ? void 0 : IF.vA,
          bF = null !== (sF = null === IF || void 0 === IF ? void 0 : IF.maxHearDist) && void 0 !== sF ? sF : Yc.f,
          oF = null !== (AF = null === IF || void 0 === IF ? void 0 : IF.refDistance) && void 0 !== AF ? AF : Yc.h;
        let rF = null;
        if (Array.isArray(iF)) QI[0] = iF[0], QI[1] = iF[1], QI[2] = iF[2], rF = QI;
        else if (void 0 !== iF && null !== iF) {
          const FF = MI(iF);
          if (!this.api.isLocal(FF)) {
            if (!this.api.readPosition(FF, QI)) return yc.b;
            rF = QI
          }
        }
        return uF(FF, cF, rF, rF && this.ear(), bF, oF, KF)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, YI)) YI[1] += nc;
        else {
          const FF = this.api.apiView;
          if (0 === YF.C.viewProj(FF, 0, 3) && 0 === YF.C.viewProj(FF, 0, 7) && 0 === YF.C.viewProj(FF, 0, 11)) return null;
          for (let cF = 0; cF < 3; cF++) YI[cF] = YF.C.eye(FF, 0, cF)
        }
        return Number.isFinite(YI[0] + YI[1] + YI[2]) ? YI : null
      }
      setBlockId(FF, cF, IF, KF) {
        if (!Number.isInteger(KF) || KF < 0 || KF > 65535) throw new Error(`Invalid block id ${KF}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(FF, cF, IF)) return;
        const sF = Math.floor(FF),
          AF = Math.floor(cF),
          uF = Math.floor(IF),
          iF = this.predictedCells(sF, AF, uF, KF);
        if (1 === this.api.queries.IJ(sF, AF, uF, KF)) {
          for (let FF = 0; FF < iF.length; FF += 5) this.chunks.setOverlay(iF[FF], iF[FF + 1], iF[FF + 2], iF[FF + 3], 1 === iF[FF + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(FF, cF) {
        return this.deps.particles.create(FF, cF)
      }
      playParticleEffect(FF) {
        this.deps.particles.playEffect(FF)
      }
      burstParticlePreset(FF, cF, IF) {
        this.deps.particles.burstPreset(FF, cF, IF)
      }
      createGameMesh(FF, cF, IF) {
        const KF = ++this.meshKeys,
          sF = this.deps.cmd();
        if (!sF) return KF;
        const {
          look: AF,
          colour: uF
        } = function(FF) {
          switch (FF.kind) {
            case void 0:
            case "flatEmissive":
              return FF.onTop ? {
                look: YF.ic.FlatOnTop,
                colour: [...FF.rgb, FF.alpha]
              } : FF.opaque ? {
                look: YF.ic.FlatOpaque,
                colour: [...FF.rgb, 1]
              } : {
                look: YF.ic.Flat,
                colour: [...FF.rgb, FF.alpha]
              };
            case "chevronPath":
              return {
                look: YF.ic.Chevrons, colour: [...(0, Sc.c)(FF.colour), FF.alpha]
              };
            case "furnaceFire":
              return {
                look: YF.ic.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(cF), iF = Math.floor(FF.positions.length / 3), bF = function(FF, cF) {
          const IF = Math.floor(FF.positions.length / 3),
            KF = FF.indices.length,
            sF = IF * (cF ? 5 : 3),
            AF = new Uint8Array(4 * (sF + KF)),
            uF = new DataView(AF.buffer);
          for (let oF = 0; oF < 3 * IF; oF++) uF.setFloat32(4 * oF, FF.positions[oF], !0);
          if (cF) {
            var iF;
            const cF = null !== (iF = FF.uvs) && void 0 !== iF ? iF : [];
            for (let FF = 0; FF < 2 * IF; FF++) {
              var bF;
              uF.setFloat32(4 * (3 * IF + FF), null !== (bF = cF[FF]) && void 0 !== bF ? bF : 0, !0)
            }
          }
          for (let oF = 0; oF < KF; oF++) uF.setUint32(4 * (sF + oF), FF.indices[oF], !0);
          return AF
        }(FF, (0, Gc.h)(cF));
        return (0, YF.Oe)(sF, 0, KF, AF, uF, IF, iF, FF.indices.length, bF) && this.liveMeshes.add(KF), KF
      }
      setGameMesh(FF, cF) {
        var IF;
        const KF = this.deps.cmd();
        if (!KF) return;
        let sF = 0;
        cF.anchor && (sF |= YF.kc.Anchor, SI[0] = cF.anchor[0], SI[1] = cF.anchor[1], SI[2] = cF.anchor[2]), void 0 !== cF.visible && (sF |= YF.kc.Visible), cF.uvOffset && (sF |= YF.kc.UvOffset, VI[0] = cF.uvOffset[0], VI[1] = cF.uvOffset[1]);
        const AF = null !== (IF = cF.visibility) && void 0 !== IF ? IF : 1;
        void 0 !== cF.visibility && (sF |= YF.kc.Visibility), cF.scale && (sF |= YF.kc.Scale, tI[0] = cF.scale[0], tI[1] = cF.scale[1], tI[2] = cF.scale[2]), 0 !== sF && (0, YF.Te)(KF, 0, FF, sF, cF.visible ? 1 : 0, SI, VI, AF, tI)
      }
      disposeGameMesh(FF) {
        const cF = this.deps.cmd();
        cF && !(0, YF.Re)(cF, 0, FF) || this.liveMeshes.delete(FF)
      }
      hasPackModel(FF) {
        var cF, IF, KF;
        return null !== (cF = null === (IF = (KF = this.deps).hasPackModel) || void 0 === IF ? void 0 : IF.call(KF, FF)) && void 0 !== cF && cF
      }
      disposeGameOutput() {
        const FF = FF => {
          try {
            FF()
          } catch (cF) {
            console.error("Error freeing client game output", cF)
          }
        };
        for (const cF of [...this.liveMeshes]) FF((() => {
          this.disposeGameMesh(cF)
        }));
        for (const cF of [...this.livePools]) FF((() => {
          cF.dispose()
        }));
        FF((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), FF((() => {
          this.setGroundArrowStyle(null)
        })), FF((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), FF((() => {
          this.setCrosshairShown(null)
        })), FF((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), FF((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(FF, cF) {
        const IF = this.tables.idOf(FF.item);
        if (void 0 === IF) return null;
        const KF = new cI(++this.poolKeys, {
          item: IF,
          scale: FF.scale,
          yaw: FF.yaw
        }, cF, this.poolHost);
        return this.livePools.add(KF), KF
      }
      createMobModel(FF, cF) {
        return this.mobModels.create(FF, cF)
      }
      createCosmeticModel(FF, cF) {
        return this.mobModels.createCosmetic(FF, cF)
      }
      setRouteChevrons(FF) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !FF || 0 === FF.cells.length) return;
        const cF = `${FF.colour} ${FF.alpha}`;
        cF !== this.routeLook && (this.routeLook = cF, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(FF) {
          const [cF, IF, KF] = FF[0].pos, sF = [], AF = [], uF = [];
          return FF.forEach(((FF, iF) => {
            let {
              pos: bF,
              way: [oF, rF]
            } = FF;
            const GF = bF[0] - cF + .5,
              kF = bF[1] - IF + .04,
              QF = bF[2] - KF + .5,
              [YF, zF] = [.35 * -rF, .35 * oF],
              [BF, JF] = [iF * RI, (iF + 1) * RI],
              SF = sF.length / 3;
            sF.push(GF - .5 * oF + YF, kF, QF - .5 * rF + zF), sF.push(GF - .5 * oF - YF, kF, QF - .5 * rF - zF), sF.push(GF + .5 * oF + YF, kF, QF + .5 * rF + zF), sF.push(GF + .5 * oF - YF, kF, QF + .5 * rF - zF), AF.push(0, BF, 1, BF, 0, JF, 1, JF), uF.push(SF, SF + 1, SF + 2, SF + 1, SF + 3, SF + 2)
          })), {
            positions: sF,
            uvs: AF,
            indices: uF
          }
        }(FF.cells), {
          kind: "chevronPath",
          colour: FF.colour,
          alpha: FF.alpha
        }, FF.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(FF) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(FF, 250) / 1e3 * 1.2 * RI) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(FF) {
        this.pendingStyle = FF, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const FF = this.owedFrees;
        if (0 === FF.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const cF = this.deps.cmd();
        if (!cF) return FF.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let IF = 0;
        for (; IF < FF.length && (0, YF.$e)(cF, 0, FF[IF]);) IF++;
        FF.splice(0, IF);
        const KF = this.pendingStyle;
        if (void 0 !== KF) {
          (KF ? (0, YF.Wf)(cF, 0, KF.width, KF.alpha, 1, KF.endAtSolidFace ? 1 : 0) : (0, YF.Wf)(cF, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const sF = this.pendingFar;
        void 0 !== sF && (0, YF.Uf)(cF, 0, null !== sF && void 0 !== sF ? sF : 0, null === sF ? 1 : 0) && (this.pendingFar = void 0);
        const AF = this.pendingTurn;
        void 0 !== AF && (0, YF.we)(cF, 0, AF.direction, AF.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(FF, cF) {
        const IF = this.deps.cmd(),
          KF = MI(FF);
        IF && KF !== YF.fd && (0, YF.dg)(IF, 0, KF, cF)
      }
      setFacingTolerance(FF, cF) {
        const IF = this.deps.cmd(),
          KF = MI(FF);
        IF && KF !== YF.fd && eI(IF, KF, cF)
      }
      forEachEntity(FF) {
        const {
          api: cF
        } = this;
        for (let IF = 0; IF < cF.idStr.length; IF++) {
          const KF = cF.idStr[IF];
          null === KF || RF(cF.kinds[IF]) || FF(KF)
        }
      }
      getEntityInfo(FF) {
        return this.deps.entityInfo.get(FF)
      }
      isEntityInteractable(FF) {
        const cF = MI(FF);
        return cF !== YF.fd && 1 === this.api.queries.entityInteractable(cF)
      }
      isLocalPlayer(FF) {
        return this.isLocal(FF)
      }
      getLineOwner(FF) {
        var cF;
        const IF = null === (cF = this.deps.entityInfo.get(FF)) || void 0 === cF ? void 0 : cF.meshOpts;
        if (!IF) return null;
        try {
          const {
            lineToEId: FF
          } = JSON.parse(IF);
          return null !== FF && void 0 !== FF ? FF : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const FF = this.api.apiView;
        return BI[0] = YF.C.eye(FF, 0, 0), BI[1] = YF.C.eye(FF, 0, 1), BI[2] = YF.C.eye(FF, 0, 2), BI
      }
      getCameraFar() {
        return YF.C.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(FF) {
        null !== FF && (this.farSet = !0), this.pendingFar = FF, this.flushOwed()
      }
      turnCamera(FF, cF) {
        this.writeTurn({
          direction: [FF[0], FF[1], FF[2]],
          ms: cF
        })
      }
      writeTurn(FF) {
        const cF = this.deps.cmd();
        this.pendingTurn = cF && !(0, YF.we)(cF, 0, FF.direction, FF.ms) ? FF : void 0
      }
      clearPickupDelay(FF) {
        const cF = this.deps.cmd(),
          IF = MI(FF);
        cF && IF !== YF.fd && (0, YF.Ae)(cF, 0, IF)
      }
      sendChat(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const IF = this.deps.sendCmd();
        return null !== IF && rI(IF, 0, GI.e.Chat, (0, HF.g)((0, GI.n)({
          FG: FF,
          cG: cF
        })))
      }
      sendMessageToServer(FF, cF) {
        this.gameMessages.push(FF, cF)
      }
      predictedCells(FF, cF, IF, KF) {
        const sF = this.chunks,
          AF = [],
          uF = (FF, cF, IF, KF, sF) => {
            AF.push(FF, cF, IF, KF, this.tables.blockRootId(sF) === this.tables.blockRootId(KF) ? 0 : 1)
          },
          iF = sF.Ur(FF, cF, IF),
          bF = fI(iF);
        if (bF) {
          const [KF, AF, oF] = [FF - bF.x, cF - bF.y, IF - bF.z], rF = pI[sF.Ur(KF, AF, oF)], GF = null === rF || void 0 === rF ? void 0 : rF.positions.some((FF => FF.id === iF && FF.x === bF.x && FF.y === bF.y && FF.z === bF.z));
          for (const FF of (GF && rF ? rF : bF.main).positions) sF.Ur(KF + FF.x, AF + FF.y, oF + FF.z) === FF.id && uF(KF + FF.x, AF + FF.y, oF + FF.z, 0, FF.id)
        }
        const oF = fI(KF);
        if (oF)
          for (const GF of oF.main.positions) {
            const [KF, AF, iF] = [FF + GF.x - oF.x, cF + GF.y - oF.y, IF + GF.z - oF.z];
            uF(KF, AF, iF, GF.id, sF.Ur(KF, AF, iF))
          } else uF(FF, cF, IF, KF, iF);
        const rF = this.tables;
        if ((0 !== rF.attachedTopOf(iF) || 0 !== rF.attachedTopOf(KF)) && sF.isLoaded(FF, cF + 1, IF)) {
          let bF = sF.Ur(FF, cF + 1, IF);
          for (let KF = 0; KF < AF.length; KF += 5) AF[KF] === FF && AF[KF + 1] === cF + 1 && AF[KF + 2] === IF && (bF = AF[KF + 3]);
          const oF = this.attachedTopWrite(iF, KF, bF);
          void 0 !== oF && uF(FF, cF + 1, IF, oF, bF)
        }
        return AF
      }
      attachedTopWrite(FF, cF, IF) {
        const KF = this.tables,
          sF = KF.attachedTopOf(FF),
          AF = KF.attachedTopOf(cF),
          uF = 0 !== sF && 0 !== IF && KF.blockRootId(IF) === KF.blockRootId(sF);
        return 0 !== sF && 0 !== AF && KF.blockRootId(FF) === KF.blockRootId(cF) ? uF && IF !== AF ? AF : void 0 : 0 === AF || !uF && 0 !== IF ? uF ? 0 : void 0 : AF
      }
    }
    const LI = YF.uc + YF.vc * YF.Dc.BYTES,
      CI = 2147483647,
      xI = new TextDecoder,
      aI = new TextEncoder,
      qI = Object.freeze({
        lu: 0,
        Jb: null,
        amountAddedToSlot: 0
      }),
      PI = new Proxy({}, {
        get: () => () => YF.pd
      });

    function TI(FF) {
      return Number.isInteger(FF) && FF >= 0 && FF <= 65535
    }

    function dI(FF) {
      return Number.isInteger(FF) && FF >= 0 && FF <= 4294967295
    }
    class XI {
      constructor(FF) {
        this.deps = FF, this.Cc = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(YF.vc), this.ids = new Uint16Array(YF.vc), this.amounts = new Uint16Array(YF.vc), this.attrRead = new Float64Array(YF.vc).fill(-1), this.stale = new Uint16Array(YF.vc), this.staleVersion = new Uint32Array(YF.vc), this.instances = new Uint32Array(YF.vc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(FF) {
        var cF;
        return Number.isInteger(FF) && FF >= 0 && FF < this.len && 0 !== this.ids[FF] && null !== (cF = this.facades[FF]) && void 0 !== cF ? cF : null
      }
      nu() {
        return this.slot(this.selected)
      }
      playerItems() {
        const FF = [];
        for (let cF = 0; cF < Math.min(YF.xd, this.len); cF++) FF.push(this.slot(cF));
        return FF
      }
      freeSlots() {
        let FF = 0;
        for (let cF = 0; cF < Math.min(YF.xd - YF.l, this.len); cF++) 0 === this.ids[cF] && FF++;
        return FF
      }
      amountOf(FF) {
        let cF = 0;
        for (let KF = 0; KF < Math.min(YF.xd, this.len); KF++) {
          const sF = this.slot(KF);
          var IF;
          if ((null === sF || void 0 === sF ? void 0 : sF.name) === FF) cF += null !== (IF = sF.amount) && void 0 !== IF ? IF : 1
        }
        return cF
      }
      instance(FF) {
        var cF;
        return null !== (cF = this.instances[FF]) && void 0 !== cF ? cF : 0
      }
      watch(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      touch() {
        this.version++
      }
      flush(FF) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const IF of [...this.listeners]) try {
            IF()
          } catch (cF) {
            FF(cF)
          }
        }
      }
      chestOpened(FF, cF, IF) {
        this.Cc[0] = FF, this.Cc[1] = cF, this.Cc[2] = IF, this.version++
      }
      refresh() {
        const FF = this.deps.api.apiView,
          cF = YF.C.inventoryViewPtr(FF, 0),
          IF = YF.C.inventoryVersion(FF, 0),
          KF = YF.C.selectedSlot(FF, 0);
        KF !== this.selected && (this.selected = KF, this.version++);
        const sF = YF.C.slotIcon(FF, 0);
        if (sF !== this.slotIconId && (this.slotIconId = sF, this.iconChanged = !0), cF === this.viewPtr && IF === this.viewVersion) return;
        this.viewPtr = cF, this.viewVersion = IF;
        const AF = this.deps.api.memoryData(cF, LI, 4, "the inventory view"),
          uF = AF ? Math.min(AF.getUint32(0, !0), YF.vc) : 0;
        uF !== this.len && (this.len = uF, this.version++);
        let iF = 0;
        for (let bF = 0; bF < YF.vc; bF++) {
          const FF = YF.uc + bF * YF.Dc.BYTES,
            cF = null !== AF && bF < uF ? YF.Dc.item(AF, FF) : 0;
          if (0 === cF || null === AF) {
            0 !== this.ids[bF] && (this.ids[bF] = 0, this.attrRead[bF] = -1, this.instances[bF]++, this.version++);
            continue
          }
          const IF = YF.Dc.amount(AF, FF),
            KF = YF.Dc.attrVersion(AF, FF);
          cF === this.ids[bF] && IF === this.amounts[bF] || this.fill(bF, cF, IF), KF !== this.attrRead[bF] && (this.stale[iF] = bF, this.staleVersion[iF] = KF, iF++)
        }
        iF > 0 && this.fetchAttributes(iF)
      }
      fill(FF, cF, IF) {
        const {
          tables: KF
        } = this.deps, sF = cF !== this.ids[FF];
        let AF = this.facades[FF];
        AF || (AF = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[FF] = AF), sF && (AF.name = KF.nameOfId(cF), AF.typeObj = KF.itemType(cF), AF.attributes = {
          customAttributes: {}
        }, this.attrRead[FF] = -1, this.instances[FF]++), AF.amount = 0 === IF ? null : IF, this.ids[FF] = cF, this.amounts[FF] = IF, this.version++
      }
      fetchAttributes(FF) {
        const {
          api: cF,
          onError: IF
        } = this.deps, KF = cF.memoryView(Uint16Array, cF.scratch(), FF, "item_attributes_batch's slots");
        if (!KF) return void this.markRead(FF);
        KF.set(this.stale.subarray(0, FF));
        const sF = cF.queries.itemAttributesBatch(FF),
          AF = 4294967295 === sF ? null : cF.memoryData(cF.scratch(), sF, 4, "item_attributes_batch's answer");
        if (!AF) return void this.markRead(FF);
        const uF = new Uint8Array(AF.buffer, AF.byteOffset, sF);
        for (let bF = 0; bF + 8 <= sF;) {
          const FF = AF.getUint16(bF, !0),
            cF = AF.getUint32(bF + 4, !0),
            KF = uF.subarray(bF + 8, bF + 8 + cF);
          bF += 8 + (0, kF.oe)(cF);
          const sF = this.facades[FF];
          if (sF && 0 !== this.ids[FF] && 0 !== cF) {
            try {
              sF.attributes = JSON.parse(xI.decode(KF))
            } catch (iF) {
              IF(iF)
            }
            this.version++
          }
        }
        this.markRead(FF)
      }
      markRead(FF) {
        for (let cF = 0; cF < FF; cF++) this.attrRead[this.stale[cF]] = this.staleVersion[cF]
      }
      swap(FF, cF) {
        return TI(FF) && TI(cF) && this.settle(this.queries().invSwap(FF, cF))
      }
      move(FF, cF, IF) {
        return TI(FF) && TI(cF) && dI(IF) && this.settle(this.queries().invMove(FF, cF, IF))
      }
      quickMove(FF, cF, IF, KF) {
        var sF, AF;
        if (!TI(FF) || !TI(cF) || !TI(IF) || null !== KF && !dI(KF)) return null;
        const uF = this.queries().invQuickMove(FF, cF, IF, null === KF ? -1 : Math.min(KF, CI)),
          iF = uF === YF.pd ? YF.Rb : null !== (sF = null === (AF = this.extras()) || void 0 === AF ? void 0 : AF[1]) && void 0 !== sF ? sF : YF.Rb;
        return this.settle(uF), iF === YF.Rb ? null : iF
      }
      remove(FF, cF, IF) {
        return TI(FF) && dI(cF) && this.settle(this.queries().invRemove(FF, cF, IF ? 1 : 0))
      }
      selectSlot(FF) {
        return TI(FF) && this.settle(this.queries().selectSlot(FF))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(FF, cF, IF) {
        if (!TI(FF) || !Number.isInteger(cF)) return !1;
        const [KF, sF, AF] = IF;
        return this.settle(this.queries().invEnchant(FF, cF, Math.floor(KF), Math.floor(sF), Math.floor(AF)))
      }
      craft(FF, cF, IF) {
        let KF;
        try {
          KF = this.deps.tables.getItemId(FF)
        } catch {
          return qI
        }
        if (!TI(cF) || null !== IF && (Number.isNaN(IF) || IF < 0)) return qI;
        const sF = null === IF || IF > CI ? -1 : Math.floor(IF),
          AF = this.queries().craft(KF, cF, sF);
        let uF = qI;
        const iF = AF === YF.pd ? null : this.extras();
        if (iF) {
          const [FF, cF, IF] = iF;
          uF = {
            lu: FF,
            Jb: cF === YF.Rb ? null : cF,
            amountAddedToSlot: IF
          }
        }
        return this.settle(AF), uF
      }
      salvage(FF, cF, IF) {
        let KF;
        try {
          KF = this.deps.tables.getItemId(cF)
        } catch {
          return !1
        }
        return TI(FF) && Number.isInteger(IF) && this.settle(this.queries().salvage(FF, KF, Math.max(Math.min(IF, CI), -CI)))
      }
      craftingView(FF, cF, IF) {
        var KF;
        if (this.stopped) return null;
        const {
          api: sF,
          onError: AF
        } = this.deps, uF = FF ? aI.encode(FF) : null;
        if (null !== uF) {
          if (uF.length > 1024) return AF(new Error(`The crafting station ${FF}'s name is over 1024 bytes`)), null;
          const cF = sF.memoryView(Uint8Array, sF.scratch(), uF.length, "crafting_view's station");
          if (!cF) return null;
          cF.set(uF)
        }
        const iF = TI(cF) && TI(IF),
          bF = sF.queries.craftingView(null !== (KF = null === uF || void 0 === uF ? void 0 : uF.length) && void 0 !== KF ? KF : 0, iF ? cF : 0, iF ? IF : 0);
        return bF < YF.qb.BYTES ? (sF.reportCorruption(`crafting_view's answer of ${bF} bytes`), null) : sF.memoryData(sF.scratch(), bF, 1, "crafting_view's answer")
      }
      queries() {
        var FF, cF;
        return !1 === (null === (FF = (cF = this.deps).beforeOp) || void 0 === FF ? void 0 : FF.call(cF)) ? (this.stopped = !0, PI) : this.deps.api.queries
      }
      extras() {
        const {
          api: FF
        } = this.deps;
        return FF.memoryView(Uint32Array, FF.scratch(), 3, "a sync query's extra words")
      }
      settle(FF) {
        if (FF === YF.ld)(0, oI.b)();
        else if (FF !== YF.pd) {
          const cF = this.deps.cmd();
          cF && function(FF, cF, IF) {
            return (0, oI.b)(), (0, YF.og)(FF, cF, IF)
          }(cF, 0, FF) || this.deps.onError(new Error(`Sync op ${FF}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), FF !== YF.pd
      }
    }
    const yI = 1 / .6,
      lI = [0, 1, 0],
      HI = [0, 0, 0],
      OI = new Uint8Array(0),
      UI = 1.2 * tc.g.fJ,
      hI = new TextEncoder,
      mI = [0, 0, 0],
      nI = [0, 0, 0],
      ZI = new Map;

    function jI(FF) {
      let cF = ZI.get(FF);
      return cF || (ZI.size >= 64 && ZI.clear(), cF = hI.encode(`{"emitRate":${FF}}`), ZI.set(FF, cF)), cF
    }

    function NI(FF) {
      return Number.isFinite(FF) && FF > 0 ? FF : 0
    }

    function wI(FF, cF) {
      for (let IF = 0; IF < 3; IF++) {
        const KF = Math.abs(cF[IF]);
        mI[IF] = FF[IF] - KF, nI[IF] = 2 * KF
      }
      return Number.isFinite(mI[0] + mI[1] + mI[2] + nI[0] + nI[1] + nI[2])
    }

    function EI(FF, cF) {
      return "pos1" === FF || "pos2" === FF ? void 0 : cF
    }

    function gI(FF, cF, IF) {
      return FF.length > YF.Gd.MaxOpts ? (IF(new Error(`${cF}'s particle opts are over ${YF.Gd.MaxOpts} bytes of JSON`)), null) : FF
    }
    const WI = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class vI {
      constructor(FF) {
        this.deps = FF, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(FF, cF) {
        var IF;
        const KF = this.sink(),
          sF = null !== (IF = cF.half) && void 0 !== IF ? IF : HI;
        if (!KF || this.live >= YF.Gd.MaxLiveKeys || this.nextKey > YF.Gd.MaxKey || !wI(cF.pos, sF)) return WI;
        const AF = this.nextKey,
          uF = gI(function(FF) {
            var cF, IF, KF;
            const sF = JSON.stringify({
              texture: "string" === typeof FF.texture ? FF.texture : "smokePuff",
              capacity: FF.capacity,
              minLifeTime: FF.minLifeTime,
              maxLifeTime: FF.maxLifeTime,
              minSize: FF.minSize,
              maxSize: FF.maxSize,
              minEmitPower: FF.minEmitPower,
              maxEmitPower: FF.maxEmitPower,
              emitRate: NI(FF.emitRate),
              gravity: null !== (cF = FF.gravity) && void 0 !== cF ? cF : HI,
              dir1: null !== (IF = FF.dir1) && void 0 !== IF ? IF : lI,
              dir2: null !== (KF = FF.dir2) && void 0 !== KF ? KF : lI,
              colorGradients: FF.colorGradients,
              blendMode: FF.blendMode
            });
            return hI.encode(sF)
          }(FF), "createParticles", this.deps.onError);
        return uF && (0, YF.pf)(KF, 0, AF, 0, YF.Gd.PresetNone, 0, mI, nI, uF) ? (this.nextKey++, this.live++, this.started = !0, new FK(this, this.session, AF, FF, sF)) : WI
      }
      playEffect(FF) {
        const cF = this.sink(),
          {
            pos1: IF,
            pos2: KF
          } = FF;
        if (!cF || !IF || !KF) return;
        for (let AF = 0; AF < 3; AF++) mI[AF] = Math.min(IF[AF], KF[AF]), nI[AF] = Math.abs(KF[AF] - IF[AF]);
        if (!Number.isFinite(mI[0] + mI[1] + mI[2] + nI[0] + nI[1] + nI[2])) return;
        const sF = gI(hI.encode(JSON.stringify(FF, EI)), "playParticleEffect", this.deps.onError);
        sF && (0, YF.if)(cF, 0, 0, YF.Gd.PresetNone, YF.Gd.HasBox, 0, mI, nI, sF)
      }
      burstPreset(FF, cF, IF) {
        const KF = this.sink(),
          sF = Math.min(Math.floor(IF), YF.Gd.MaxBurst);
        if (!KF || !Object.hasOwn(YF.lc, FF) || !(sF > 0)) return;
        const AF = UI;
        for (let uF = 0; uF < 3; uF++) mI[uF] = cF[uF] - AF / 2, nI[uF] = AF;
        Number.isFinite(mI[0] + mI[1] + mI[2]) && (0, YF.if)(KF, 0, 0, YF.lc[FF], YF.Gd.HasBox, sF, mI, nI, OI)
      }
      sessionEnded() {
        this.session++;
        const FF = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !FF || (0, YF.rf)(FF, 0)
      }
      sinkFor(FF) {
        return FF === this.session ? this.deps.cmd() : null
      }
      stop(FF, cF) {
        const IF = this.sinkFor(FF);
        IF && (0, YF.uf)(IF, 0, cF) && this.live--
      }
    }
    class FK {
      constructor(FF, cF, IF, KF, sF) {
        this.owner = FF, this.session = cF, this.key = IF, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(sF[0]), Math.abs(sF[1]), Math.abs(sF[2])], this.rate = NI(KF.emitRate), this.emitted = this.rate > 0;
        const AF = KF.maxLifeTime * yI * 1e3 + 250;
        this.stopDelayMs = AF >= 0 ? Math.min(AF, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(FF, cF) {
        const IF = this.sink();
        if (IF) {
          if (cF)
            for (let FF = 0; FF < 3; FF++) this.half[FF] = Math.abs(cF[FF]);
          wI(FF, this.half) && (0, YF.yf)(IF, 0, this.key, YF.Gd.HasBox, mI, nI, OI)
        }
      }
      setEmitRate(FF) {
        const cF = this.sink(),
          IF = NI(FF);
        cF && IF !== this.rate && (0, YF.yf)(cF, 0, this.key, 0, HI, HI, jI(IF)) && (this.rate = IF, this.emitted ||= IF > 0)
      }
      emit(FF) {
        const cF = this.sink(),
          IF = Math.min(Math.floor(FF), YF.Gd.MaxBurst);
        cF && IF > 0 && (0, YF.if)(cF, 0, this.key, YF.Gd.PresetNone, 0, IF, HI, HI, OI) && (this.emitted = !0)
      }
      emitPoints(FF, cF, IF) {
        const KF = this.sink(),
          sF = Math.min(Math.floor(IF), YF.Gd.MaxPoints, Math.floor(cF.length / 4));
        if (!KF || !(sF > 0) || !Number.isFinite(FF[0] + FF[1] + FF[2])) return;
        const AF = new Uint8Array(cF.buffer, cF.byteOffset, sF * YF.Gd.PointBytes);
        (0, YF.mf)(KF, 0, this.key, sF, FF, AF) && (this.emitted = !0)
      }
      setDirections(FF, cF) {
        const IF = this.sink();
        if (!IF || !Number.isFinite(FF[0] + FF[1] + FF[2] + cF[0] + cF[1] + cF[2])) return;
        const KF = hI.encode(JSON.stringify({
          dir1: [FF[0], FF[1], FF[2]],
          dir2: [cF[0], cF[1], cF[2]]
        }));
        (0, YF.yf)(IF, 0, this.key, 0, HI, HI, KF)
      }
      stop() {
        const FF = this.sink();
        this.stopped = !0, FF && (this.emitted ? (this.rate > 0 && (0, YF.yf)(FF, 0, this.key, 0, HI, HI, jI(0)), setTimeout((() => {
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
    const cK = II.l,
      IK = new TextDecoder;

    function KK(FF, cF) {
      const {
        serverIds: IF,
        kinds: KF
      } = FF;
      let sF = 0;
      for (let AF = 0; AF < IF.length; AF++) {
        const FF = IF[AF];
        if (FF !== YF.fd && !RF(KF[AF])) {
          if (sF === cF.length) {
            const FF = new Int32Array(Math.max(64, 2 * sF));
            FF.set(cF), cF = FF
          }
          cF[sF++] = FF
        }
      }
      return {
        ids: cF,
        count: sF
      }
    }

    function sK(FF, cF) {
      return FF.length >= cF ? FF : new Int32Array(Math.max(cF, 2 * FF.length))
    }

    function AK(FF, cF, IF, KF) {
      for (let sF = 0; sF < IF; sF += 4096) {
        const AF = Math.min(4096, IF - sF),
          uF = FF.memoryView(Int32Array, FF.scratch(), AF, "entity_info_batch's ids");
        if (!uF) return !1;
        uF.set(cF.subarray(sF, sF + AF));
        const iF = FF.queries.entityInfoBatch(AF),
          bF = 4294967295 === iF ? null : FF.memoryData(FF.scratch(), iF, 4, "entity_info_batch's records");
        if (!bF) return !1;
        for (let FF = 0; FF + YF.$b.BYTES <= iF;) {
          const cF = YF.$b.len(bF, FF);
          KF(YF.$b.serverId(bF, FF), uK(bF, FF, cF)), FF += YF.$b.BYTES + (0, kF.oe)(cF)
        }
      }
      return !0
    }

    function uK(FF, cF, IF) {
      var KF, sF, AF;
      const uF = YF.$b.kind(FF, cF),
        iF = 0 === uF ? null : pF(uF);
      if (null === iF) return null;
      const bF = YF.$b.variation(FF, cF),
        oF = YF.$b.pose(FF, cF),
        rF = YF.$b.meta(FF, cF),
        GF = YF.$b.mesh(FF, cF),
        kF = 0 !== (YF.$b.flags(FF, cF) & YF.Xb.HasOpts),
        QF = cK[iF];
      return Object.freeze({
        type: iF,
        variation: bF === YF.jd ? void 0 : null !== (KF = null !== (sF = null === QF || void 0 === QF ? void 0 : QF[bF]) && void 0 !== sF ? sF : null === QF || void 0 === QF ? void 0 : QF[0]) && void 0 !== KF ? KF : "default",
        pose: oF === YF.rc ? void 0 : null !== (AF = YF.Lb[oF]) && void 0 !== AF ? AF : YF.Lb[0],
        metaInfo: rF === YF.rc ? void 0 : YF.Xc[rF],
        meshKind: GF === YF.rc ? void 0 : YF.Vc[GF],
        meshOpts: kF ? IK.decode(new Uint8Array(FF.buffer, FF.byteOffset + cF + YF.$b.BYTES, IF)) : void 0
      })
    }
    const iK = 1,
      bK = 2;
    class oK {
      constructor(FF) {
        this.deps = FF, this.wanted = 0, this.nu = !1, this.refused = !1
      }
      get on() {
        return this.nu
      }
      want(FF, cF) {
        this.wanted = cF ? this.wanted | FF : this.wanted & ~FF;
        const IF = 0 !== this.wanted;
        if (IF === this.nu) return;
        const KF = this.deps.cmd();
        null !== KF ? (0, YF.rg)(KF, 0, IF ? 1 : 0) ? (this.nu = IF, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.nu = !1
      }
    }
    class rK {
      constructor(FF) {
        this.deps = FF, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(FF) {
        var cF;
        return this.complete || this.fill(), null !== (cF = this.entries.get("string" === typeof FF ? FF : String(FF))) && void 0 !== cF ? cF : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(FF) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const FF = new Int32Array(2 * this.pending.length);
            FF.set(this.pending), this.pending = FF
          }
          this.pending[this.pendingCount++] = FF
        }
      }
      removed(FF) {
        this.entries.size > 0 && this.entries.delete(String(FF))
      }
      refresh() {
        const FF = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (FF > 0 && this.complete) {
          const {
            api: cF
          } = this.deps;
          let IF = 0;
          const KF = this.ids = sK(this.ids, FF);
          for (let sF = 0; sF < FF; sF++) {
            const FF = this.pending[sF],
              AF = cF.indexById.get(FF);
            void 0 === AF || RF(cF.kinds[AF]) ? this.entries.delete(String(FF)) : KF[IF++] = FF
          }
          IF > 0 && !this.batch(KF, IF) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(iK, !1)
      }
      fill() {
        const {
          api: FF
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: FF
          } = this.deps, cF = FF.on;
          FF.want(iK, !0), !cF && FF.on && (this.refill = this.midFrame)
        }
        const {
          ids: cF,
          count: IF
        } = KK(FF, this.ids);
        this.ids = cF, IF > 0 && !this.batch(cF, IF) && (this.refill = !0)
      }
      batch(FF, cF) {
        return AK(this.deps.api, FF, cF, ((FF, cF) => {
          null === cF ? this.entries.delete(String(FF)) : this.entries.set(String(FF), cF)
        }))
      }
    }
    var GK = IF(6512);

    function kK(FF) {
      if ("message" !== FF.type || FF.FG !== GK.sc.NewClientOptions || FF.payloadKind !== kF.bc.Msgpack) return null;
      const cF = (0, HF.e)(FF.payload);
      if (null === cF || "object" !== typeof cF || Array.isArray(cF)) throw new Error("NewClientOptions whose body isn't an object of options");
      return cF
    }
    var QK = IF(771),
      YK = IF(39704);

    function zK(FF, cF, IF, KF, sF, AF, iF) {
      var bF, oF, rF;
      switch (FF) {
        case YF.ie.ToggleMenu: {
          const FF = YF.Q[cF];
          uF.k.YG("toggleMenu", void 0 === FF ? "inventory" : `inventory|${FF}`);
          break
        }
        case YF.ie.EditBoard:
          uF.k.YG("EditBoard", {
            pos: 0 === cF ? null : IF
          });
          break;
        case YF.ie.EditCodeBlock:
        case YF.ie.ViewCodeBlock:
          uF.k.YG("EditCodeBlock", {
            pos: IF,
            canChangePos: FF === YF.ie.EditCodeBlock,
            source: "code_block"
          });
          break;
        case YF.ie.EditCustomLobbyBlock:
          uF.k.YG("EditCustomLobbyBlock", {
            pos: IF
          });
          break;
        case YF.ie.OpenIronChest:
          uF.k.YG("OpenIronChest", {
            pos: IF
          });
          break;
        case YF.ie.EditNameTag:
          uF.k.YG("EditNameTag", null !== (bF = null === (oF = sF.nu()) || void 0 === oF || null === (rF = oF.attributes.customAttributes) || void 0 === rF ? void 0 : rF.text) && void 0 !== bF ? bF : "");
          break;
        case YF.ie.EditBook: {
          var GF, kF, zF;
          const FF = null === (GF = sF.nu()) || void 0 === GF ? void 0 : GF.attributes;
          uF.k.YG("EditBook", {
            pages: (0, QK.P)(null === FF || void 0 === FF || null === (kF = FF.customAttributes) || void 0 === kF ? void 0 : kF.pages),
            title: null !== (zF = null === FF || void 0 === FF ? void 0 : FF.customDisplayName) && void 0 !== zF ? zF : "Title",
            isPublished: !(null === FF || void 0 === FF || !FF.customDescription)
          });
          break
        }
        case YF.ie.CantChangeBlock:
          ! function(FF, cF) {
            const IF = cF.getClientOption("cantChangeError"),
              KF = cF.getClientOption(FF ? "cantBuildError" : "cantBreakError"),
              sF = FF ? IF : KF;
            (cF.getClientOption("canChange") || sF || "You cannot modify this block" !== IF) && uF.k.YG("showBottomMessage", {
              message: KF || IF,
              type: "Error"
            })
          }(1 === cF, AF);
          break;
        case YF.ie.MiddleBarStart:
          uF.k.YG("middleScreenBarInitiate", {
            duration: KF,
            bA: 1 === IF[0],
            horizBarRemOffset: cF
          });
          break;
        case YF.ie.MiddleBarStop:
          uF.k.YG("middleScreenBarRemove");
          break;
        case YF.ie.Hitmarker:
          uF.k.YG("localGunHitmarker", {
            Ss: 1 === cF
          });
          break;
        case YF.ie.ShotsLeft:
          uF.k.YG("localPlayerNewShotsLeft", KF);
          break;
        case YF.ie.AimingOverlay:
          uF.k.YG("aimingOverlay", 3 === (3 & cF) ? "sniper" : "none");
          break;
        case YF.ie.BottomMessage:
          uF.k.YG("showBottomMessage", JSON.parse(iF()));
          break;
        case YF.ie.Crosshair:
          sF.inaccuracy = (0, OF.i)(KF), (0, YK.c)().crosshairAccuracy(sF.inaccuracy);
          break;
        case YF.ie.ChargeStage:
          break;
        case YF.ie.EmoteWheelClose:
          uF.k.YG("requestEmoteWheelClose");
          break;
        case YF.ie.BlockMined:
          uF.k.YG("localBlockMined");
          break;
        default:
          throw new QF.c(`UiEvent of no kind: what ${FF}`)
      }
    }
    var BK = IF(40980),
      JK = IF(36450),
      SK = IF(2340),
      VK = IF(39793),
      tK = IF(36473),
      RK = IF(6495);
    const pK = 10,
      fK = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      MK = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      eK = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function DK(FF, cF) {
      let IF, KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const AF = () => (IF = (0, SK.p)(IF, cF()), IF);
      return {
        current: AF,
        watch(cF) {
          const IF = () => {
              cF(AF())
            },
            uF = [FF.watch(IF)];
          return null !== KF && uF.push((0, SK.q)((FF => {
            FF.some(KF) && IF()
          }))), null !== sF && uF.push(sF(IF)), () => {
            for (const FF of uF) FF()
          }
        }
      }
    }

    function LK(FF) {
      return FF && {
        name: FF.name,
        amount: FF.amount,
        attributes: FF.attributes
      }
    }
    const CK = new WeakMap;

    function xK(FF) {
      let cF = CK.get(FF);
      return void 0 === cF && (cF = (0, tK.creativeItemIds)().map((cF => ({
        name: FF.nameOfId(cF),
        amount: FF.isStackableId(cF) ? 1 : null,
        attributes: (0, BK.b)("Gun" === (0, tK.itemTypeOf)(cF) ? {
          type: "Gun",
          clipSize: (0, tK.clipSizeOf)(cF)
        } : void 0)
      }))), CK.set(FF, cF)), cF
    }

    function aK(FF, cF, IF, KF) {
      const sF = cF => (FF.flush(KF), cF),
        AF = IF => {
          var KF, sF, AF, uF, iF, bF, oF;
          const rF = FF.slot(IF);
          if (!rF) return null;
          const {
            rootName: GF,
            metaStr: kF
          } = cF.getMetaInfo(rF.name);
          return {
            name: rF.name,
            amount: rF.amount,
            attributes: rF.attributes,
            instance: FF.instance(IF),
            displayName: null !== (KF = rF.attributes.customDisplayName) && void 0 !== KF ? KF : cF.getDisplayName(GF),
            requiresAmmo: "RequiresAmmo" === kF,
            clipSize: null !== (sF = null !== (AF = null === (uF = rF.attributes.customAttributes) || void 0 === uF || null === (iF = uF.gunStats) || void 0 === iF ? void 0 : iF.clipSize) && void 0 !== AF ? AF : null === (bF = cF.getGunStats(GF)) || void 0 === bF ? void 0 : bF.clipSize) && void 0 !== sF ? sF : null === (oF = rF.typeObj) || void 0 === oF ? void 0 : oF.clipSize
          }
        },
        iF = function(FF, cF) {
          let IF = null,
            KF = {
              focus: null,
              recipes: [],
              detail: null
            },
            sF = -1;
          const AF = new Set;
          return {
            read() {
              var AF, uF;
              if (null === IF) return null !== KF.focus && (KF = {
                ...KF,
                focus: null
              }), KF;
              if (KF.focus === IF && sF === FF.changes) return KF;
              if (sF = FF.changes, 0 === FF.length) return KF = {
                focus: IF,
                recipes: [],
                detail: null
              }, KF;
              let iF = 0;
              if (null !== IF.recipe) try {
                iF = cF.getItemId(IF.recipe.name)
              } catch {}
              const bF = FF.craftingView(IF.station, iF, null !== (AF = null === (uF = IF.recipe) || void 0 === uF ? void 0 : uF.yu) && void 0 !== AF ? AF : 0);
              return KF = null === bF ? {
                focus: IF,
                recipes: [],
                detail: null
              } : function(FF, cF, IF) {
                let KF = YF.qb.BYTES;
                const sF = [];
                for (let rF = YF.qb.recipes(FF, 0); rF > 0; rF--) {
                  const IF = YF.jb.flags(FF, KF),
                    AF = {
                      name: cF.nameOfId(YF.jb.item(FF, KF)),
                      yu: YF.jb.recipe(FF, KF),
                      requires: [],
                      produces: YF.jb.produces(FF, KF),
                      haveIngredients: 0 !== (IF & YF.gb.HaveIngredients),
                      listed: 0 !== (IF & YF.gb.Listed)
                    };
                  let uF = YF.jb.requires(FF, KF);
                  for (KF += YF.jb.BYTES; uF > 0; uF--) {
                    const IF = YF.kb.items(FF, KF);
                    AF.requires.push({
                      items: TK(FF, KF + YF.kb.BYTES, IF, cF),
                      amt: YF.kb.amount(FF, KF)
                    }), KF += YF.kb.BYTES + 2 * IF
                  }
                  sF.push(AF)
                }
                const AF = YF.qb.flags(FF, 0);
                if (null === IF.recipe || 0 === (AF & YF.ob.Detail)) return {
                  focus: IF,
                  recipes: sF,
                  detail: null
                };
                const uF = {},
                  iF = {};
                for (let rF = YF.qb.ingredients(FF, 0); rF > 0; rF--) {
                  const IF = YF.fb.item(FF, KF),
                    sF = YF.fb.from(FF, KF),
                    AF = YF.fb.amount(FF, KF);
                  KF += YF.fb.BYTES;
                  const bF = sF === YF.O ? null : TK(FF, KF, sF, cF);
                  if (null !== bF && (KF += 2 * sF), 0 === IF) continue;
                  const oF = cF.nameOfId(IF);
                  uF[oF] = AF, null !== bF && (iF[oF] = bF)
                }
                const {
                  name: bF,
                  yu: oF
                } = IF.recipe;
                return {
                  focus: IF,
                  recipes: sF,
                  detail: {
                    name: bF,
                    yu: oF,
                    craftAllTimes: YF.qb.craftAllTimes(FF, 0),
                    roomForOne: 0 !== (AF & YF.ob.RoomForOne),
                    resultStackable: Boolean(cF.getItemStat(bF, "stackable")),
                    amounts: uF,
                    ingredientsCraftedFrom: iF
                  }
                }
              }(bF, cF, IF), KF
            },
            setFocus(FF) {
              IF = FF;
              for (const cF of [...AF]) cF()
            },
            watchFocus: FF => (AF.add(FF), () => {
              AF.delete(FF)
            })
          }
        }(FF, cF);
      return {
        states: {
          inventory: DK(FF, (() => {
            const IF = FF.length;
            if (0 === IF) return fK;
            const KF = [];
            for (let cF = 0; cF < YF.xd; cF++) KF.push(LK(FF.slot(cF)));
            const sF = FF.slotIcon,
              AF = KF[FF.selectedSlot];
            0 !== sF && AF && (KF[FF.selectedSlot] = {
              ...AF,
              icon: cF.nameOfId(sF)
            });
            const uF = !0 === cF.getClientOption("creative");
            let iF = [],
              bF = null;
            if (IF > YF.xd) {
              for (let cF = YF.xd; cF < IF; cF++) iF.push(LK(FF.slot(cF)));
              bF = {
                type: null,
                pos: [...FF.Cc],
                numSlots: IF - YF.xd,
                ironChest: null
              }
            } else uF && (iF = xK(cF));
            return {
              player: KF,
              chestOrCreative: iF,
              chest: bF,
              creative: uF,
              selectedSlot: FF.selectedSlot,
              freeSlots: FF.freeSlots()
            }
          }), (0, SK.j)("creative")),
          hotbar: DK(FF, (() => {
            if (0 === FF.length) return MK;
            const cF = [];
            for (let FF = 0; FF < pK; FF++) cF.push(AF(FF));
            return {
              items: cF,
              ammo: FF.amountOf("Ammo"),
              selectedSlot: FF.selectedSlot
            }
          }), (0, SK.f)("DisplayName", "GunStats")),
          crafting: DK(FF, iF.read, null, iF.watchFocus),
          heldItemAim: DK(FF, (() => {
            var cF;
            if (!IF()) return eK;
            const KF = null === (cF = FF.nu()) || void 0 === cF ? void 0 : cF.typeObj,
              sF = "Gun" === (null === KF || void 0 === KF ? void 0 : KF.type);
            return {
              gun: sF,
              aimable: sF || !0 === (null === KF || void 0 === KF ? void 0 : KF.showsAimingUi),
              chargeName: "Chargeable" === (null === KF || void 0 === KF ? void 0 : KF.type) ? KF.name : null
            }
          }), null, (FF => function(FF, cF) {
            let IF = FF();
            return (0, RK.x)((() => {
              const KF = FF();
              KF !== IF && (IF = KF, cF(KF))
            }))
          }(IF, FF)))
        },
        events: {
          hotbarSlotRequested: (0, SK.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, SK.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, SK.b)("numkeyPressed"),
          inventoryDropRequested: (0, SK.b)("DropInvenItem"),
          chestToggled: (0, SK.b)("chestToggleFromServer"),
          chestRefreshed: (0, SK.b)("chestRefreshedFromServer", PK),
          inventorySynced: (0, SK.b)("syncedInvenFromServer", PK),
          enchantingTableOpened: (0, SK.b)("enchantingTable", (FF => {
            let {
              position: IF,
              Ur: KF
            } = FF;
            return {
              position: [...IF],
              blockName: cF.getMetaInfo(KF).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(cF) {
            FF.selectSlot(cF), FF.flush(KF)
          },
          removeInventoryItem(cF) {
            let {
              slot: IF,
              amount: KF,
              drop: AF
            } = cF;
            return sF(FF.remove(IF, KF, AF))
          },
          swapInventorySlots(cF) {
            let {
              a: IF,
              b: KF
            } = cF;
            return sF(FF.swap(IF, KF))
          },
          moveInventoryItem(cF) {
            let {
              from: IF,
              to: KF,
              amount: AF
            } = cF;
            return sF(FF.move(IF, KF, AF))
          },
          quickMoveInventoryItem(cF) {
            let {
              slot: IF,
              start: KF,
              end: AF,
              amount: uF
            } = cF;
            return sF(FF.quickMove(IF, KF, AF, uF))
          },
          closeChest() {
            FF.closeChest(), FF.flush(KF), uF.k.YG("chestClosedByPlayer")
          },
          focusCrafting(FF) {
            iF.setFocus(FF)
          },
          craftRecipe(cF) {
            let {
              name: IF,
              yu: KF,
              times: AF
            } = cF;
            return sF(FF.craft(IF, KF, AF))
          },
          salvageItem(cF) {
            let {
              slot: IF,
              name: KF,
              amount: AF
            } = cF;
            return sF(FF.salvage(IF, KF, AF))
          },
          enchantItem(cF) {
            let {
              slot: IF,
              level: KF,
              tablePos: sF
            } = cF;
            FF.enchant(IF, KF, sF)
          }
        },
        queries: {
          enchantingOffer(IF) {
            let {
              slot: KF,
              blockName: sF
            } = IF;
            return function(FF, cF, IF, KF) {
              const sF = FF.slot(IF);
              if (!sF || !cF.getClientOption("canCraft") || !(0, JK.t)(KF) || (0, JK.q)(sF.attributes)) return qK;
              const AF = (0, tK.enchantmentPerksOf)(cF.getItemId(sF.name));
              if (0 === AF.length) return qK;
              const uF = [];
              for (let iF = 0; iF < VK.f; iF++) {
                const {
                  commonProb: FF,
                  uncommonProb: cF,
                  rareProb: IF,
                  epicProb: sF,
                  legendaryProb: AF,
                  level: bF
                } = (0, JK.h)(KF, iF);
                uF.push({
                  level: bF,
                  odds: [FF, cF, IF, sF, AF].map((FF => 100 * FF))
                })
              }
              return {
                perks: [...AF],
                options: uF
              }
            }(FF, cF, KF, sF)
          }
        }
      }
    }
    const qK = Object.freeze({
      perks: [],
      options: []
    });

    function PK() {
      return null
    }

    function TK(FF, cF, IF, KF) {
      const sF = [];
      for (let AF = 0; AF < IF; AF++) {
        const IF = FF.getUint16(cF + 2 * AF, !0);
        0 !== IF && sF.push(KF.nameOfId(IF))
      }
      return sF
    }
    class dK {
      constructor(FF) {
        this.api = FF, this.positions = new Map, this.targeted = {
          McF: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          CB: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(FF) {
        let cF = this.positions.get(FF);
        return cF || (this.api.checkValid(FF) || this.api.isLocal(FF) ? (cF = [NaN, NaN, NaN], this.api.readPosition(FF, cF), this.positions.set(FF, cF), cF) : null)
      }
      fKF() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [cF, IF] of this.positions) this.api.readPosition(cF, IF) || this.api.checkValid(cF) || this.api.isLocal(cF) || this.positions.delete(cF);
        const FF = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (YF.C.playerFlags(FF, 0) & YF.Jd.Breaking) && YF.C.breakingProgress(FF, 0) >= 0, this.isBreaking)
          for (let cF = 0; cF < 3; cF++) this.breaking[cF] = YF.C.breakingPos(FF, 0, cF)
      }
      refreshTarget() {
        const FF = this.api.apiView,
          cF = YF.C.targetBlockId(FF, 0);
        if (this.hasTarget = cF !== YF.gd, this.hasTarget) {
          const IF = this.targeted;
          IF.McF = cF;
          for (let cF = 0; cF < 3; cF++) IF.position[cF] = YF.C.targetBlock(FF, 0, cF), IF.normal[cF] = YF.C.targetNormal(FF, 0, cF), IF.CB[cF] = YF.C.targetAdjacent(FF, 0, cF)
        }
      }
      despawned(FF) {
        const cF = this.positions.get(FF);
        cF && !this.api.isLocal(FF) && (cF.fill(NaN), this.positions.delete(FF))
      }
    }
    var XK = IF(44067),
      yK = IF(44055),
      lK = IF(39309),
      HK = IF(39411);
    const OK = 1,
      UK = 2;
    class hK {
      constructor() {
        this.game = new HK.e, this.client = new HK.e, this.nu = 0, this.movesFly = null
      }
      setGame(FF) {
        if (null === FF || "object" !== typeof FF) return !1;
        const {
          key: cF,
          value: IF
        } = FF;
        return "string" === typeof cF && (this.game.setBooleanType(cF, Boolean(IF)), !0)
      }
      setClient(FF, cF) {
        this.client.setBooleanType(FF, cF)
      }
      clearGame() {
        this.game = new HK.e, this.movesFly = null
      }
      setMovesFly(FF) {
        this.movesFly = FF
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? OK : 0) | (this.client._getTotalBooleanVal() ? UK : 0)
      }
      write(FF) {
        const cF = this.perms(),
          {
            movesFly: IF
          } = this;
        if (cF === this.nu && null === IF) return !0;
        let KF = YF.bc.Keep;
        return null !== IF && (KF = IF ? YF.bc.On : YF.bc.Off), !(!FF || !(0, YF.Ke)(FF, 0, KF, cF, IF ? 1 : 0)) && (this.nu = cF, this.movesFly = null, !0)
      }
    }
    var mK = IF(44194);
    class nK {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = FF, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: iF.b,
          get y() {
            return cF()
          }
        }
      }
      get hasView() {
        const FF = this.api.apiView,
          cF = YF.C.viewProj;
        return 0 !== cF(FF, 0, 3) || 0 !== cF(FF, 0, 7) || 0 !== cF(FF, 0, 11) || 0 !== cF(FF, 0, 15)
      }
      get cameraPosition() {
        const FF = this.api.apiView,
          {
            eye: cF
          } = this;
        for (let IF = 0; IF < 3; IF++) cF[IF] = YF.C.eye(FF, 0, IF);
        return cF
      }
      get cameraDirection() {
        const FF = this.api.apiView,
          cF = YF.C.viewProj,
          IF = cF(FF, 0, 3),
          KF = cF(FF, 0, 7),
          sF = cF(FF, 0, 11),
          AF = Math.hypot(IF, KF, sF),
          {
            forward: uF
          } = this;
        return AF > 0 && (uF[0] = IF / AF, uF[1] = KF / AF, uF[2] = sF / AF), uF
      }
      get cameraHeading() {
        return YF.C.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return YF.C.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return YF.C.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return YF.C.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(FF) {
        return this.screenPos(FF, !0)
      }
      screenPos(FF, cF) {
        this.clip(FF, cF);
        const {
          clipX: IF,
          clipY: KF,
          clipW: sF
        } = this;
        if (sF > 0) {
          const FF = IF / sF * 50,
            cF = -KF / sF * 50;
          return Math.abs(FF) <= this.screenBandPct.x && Math.abs(cF) <= this.screenBandPct.y ? {
            x: 50 + FF,
            y: 50 + cF
          } : this.clampToBand(FF, cF)
        }
        const AF = this.cameraPosition,
          uF = Math.hypot(FF[0] - AF[0], FF[1] - AF[1], FF[2] - AF[2]),
          iF = this.api.apiView,
          bF = YF.C.viewProj,
          oF = uF > 0 ? IF / uF : 0,
          rF = uF > 0 ? -KF / uF : 0,
          GF = Math.hypot(bF(iF, 0, 1), bF(iF, 0, 5), bF(iF, 0, 9)),
          kF = oF / Math.hypot(bF(iF, 0, 0), bF(iF, 0, 4), bF(iF, 0, 8)),
          QF = rF / GF,
          zF = !(Math.abs(kF) >= .001 || Math.abs(QF) >= .001);
        return this.clampToBand(oF, zF ? -(GF || 1) : rF)
      }
      projectDirectionToScreenPos(FF) {
        if (!this.hasView) return;
        const cF = this.cameraPosition,
          IF = this.along;
        for (let KF = 0; KF < 3; KF++) IF[KF] = cF[KF] + 10 * FF[KF];
        return this.screenPos(IF, !1)
      }
      projectWorldPosToViewport(FF) {
        this.clip(FF, !0);
        const {
          clipX: cF,
          clipY: IF,
          clipW: KF
        } = this;
        return KF > 0 ? {
          x: 50 + cF / KF * 50,
          y: 50 - IF / KF * 50
        } : null
      }
      clip(FF, cF) {
        cF && (0, mK.b)();
        const IF = this.api.apiView,
          KF = FF[0] - YF.C.origin(IF, 0, 0),
          sF = FF[1] - YF.C.origin(IF, 0, 1),
          AF = FF[2] - YF.C.origin(IF, 0, 2),
          uF = YF.C.viewProj;
        this.clipX = uF(IF, 0, 0) * KF + uF(IF, 0, 4) * sF + uF(IF, 0, 8) * AF + uF(IF, 0, 12), this.clipY = uF(IF, 0, 1) * KF + uF(IF, 0, 5) * sF + uF(IF, 0, 9) * AF + uF(IF, 0, 13), this.clipW = uF(IF, 0, 3) * KF + uF(IF, 0, 7) * sF + uF(IF, 0, 11) * AF + uF(IF, 0, 15)
      }
      clampToBand(FF, cF) {
        return (0, iF.c)(FF, cF, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var ZK = IF(6523);
    const jK = new TextEncoder,
      NK = new Uint8Array(YF.Y * YF.U);
    class wK {
      constructor() {
        this.buttons = [], this.nu = !0
      }
      set(FF) {
        this.buttons = FF, this.nu = !1
      }
      attached() {
        this.nu = 0 === this.buttons.length
      }
      write(FF) {
        if (this.nu) return;
        const cF = new Uint8Array(YF.Y),
          IF = new Uint8Array(YF.Y);
        let KF = 0,
          sF = 0;
        for (const {
            id: AF,
            keycode: uF
          }
          of this.buttons) {
          if (KF === YF.Y) break;
          const {
            read: FF,
            written: iF
          } = jK.encodeInto(AF, NK.subarray(sF, sF + YF.U));
          if (FF < AF.length) continue;
          const bF = ZK.j[uF];
          cF[KF] = "number" === typeof bF ? bF : 0, IF[KF] = iF, KF++, sF += iF
        }
        this.nu = (0, YF.se)(FF, 0, KF, cF, IF, NK.subarray(0, sF))
      }
    }

    function EK(FF, cF, IF) {
      const KF = jK.encode(cF);
      return KF.length <= YF.U && function(FF, cF, IF, KF) {
        return (0, oI.b)(), (0, YF.Af)(FF, cF, IF, KF)
      }(FF, 0, IF ? 1 : 0, KF)
    }
    var gK = IF(42267);
    const WK = new TextDecoder,
      vK = new TextEncoder,
      Fs = new Uint8Array(0),
      cs = [0, 0, 0],
      Is = {
        off: YF.Md.Off,
        key: YF.Md.Key,
        touch: YF.Md.Touch
      };
    class Ks {
      constructor(FF) {
        var cF;
        this.options = FF, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new wK, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = DF.n.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new hK, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.MG = FF => {
          if ((0, QF.e)(FF)) throw FF;
          this.onError(FF)
        }, this.api = FF.api, this.tables = FF.tables, this.onError = null !== (cF = FF.onError) && void 0 !== cF ? cF : FF => {
          console.error("Error in client game callback", FF)
        }, this.renderFrame = new nK(this.api, FF.screenBandY), this.live = new dK(this.api), this.chunks = new rc(this.api.memory, (() => this.api.apiView)), this.items = new XI({
          api: this.api,
          tables: FF.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: FF.beforeOp
        });
        const IF = () => this.stopped() ? null : this.cmd,
          KF = () => this.sessionLive;
        this.entityInfoWatch = new oK({
          cmd: IF,
          onError: this.onError
        }), this.entityInfo = new rK({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: KF
        }), this.particles = new vI({
          cmd: IF,
          isSessionLive: KF,
          onError: this.onError
        }), this.clientApi = new DI({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: FF.tables,
          cmd: IF,
          sendCmd: () => this.sendCmd(),
          isSessionLive: KF,
          beforeWrite: () => {
            var cF;
            if (this.stopped()) return !1;
            const IF = this.generation;
            return !1 !== (null === (cF = FF.beforeWrite) || void 0 === cF ? void 0 : cF.call(FF)) && IF === this.generation
          },
          playerDbId: () => {
            const FF = this.session;
            if (null === FF) throw new Error("No game session has started, so the local player has no DB id");
            return FF.playerDbId
          },
          playSound: FF.playSound,
          preloadSounds: FF.preloadSounds,
          hasPackModel: FF.hasPackModel,
          connectionSuspended: FF.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new NF({
          api: this.api,
          reportError: cF => {
            var IF;
            this.MG(cF), null === (IF = FF.reportCameraFault) || void 0 === IF || IF.call(FF, cF)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: FF.cameraScreen,
          showFacing: FF.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= aK(this.items, this.tables, (() => this.localPlayerAlive()), this.MG), this.itemSources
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
      clickCodeBlock(FF) {
        const cF = this.sessionLive ? this.sendCmd() : null;
        return null !== cF && (IF = cF, KF = 0, sF = FF[0], AF = FF[1], uF = FF[2], (0, oI.b)(), (0, YF.Ce)(IF, KF, sF, AF, uF));
        var IF, KF, sF, AF, uF
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(FF) {
        const cF = this.liveCmd();
        return null === cF ? (this.pendingZoom = FF, !1) : (this.pendingZoom = null, (0, YF.kg)(cF, 0, FF, 1))
      }
      DH(FF) {
        const cF = this.stopped() ? null : this.cmd;
        return null !== cF && (0, YF.eg)(cF, 0, FF ? 1 : 0)
      }
      respawn() {
        const FF = this.sessionLive ? this.sendCmd() : null;
        return null !== FF && (cF = FF, IF = 0, (0, oI.b)(), (0, YF.Lf)(cF, IF));
        var cF, IF
      }
      bindCustomButtonKeys(FF) {
        this.customButtons.set(FF)
      }
      pressCustomButton(FF, cF) {
        const IF = this.sessionLive ? this.sendCmd() : null;
        return null !== IF && EK(IF, FF, cF)
      }
      padMove(FF, cF, IF, KF, sF, AF) {
        const uF = this.liveCmd();
        return null !== uF && (0, YF.gf)(uF, 0, FF, cF, IF, KF, sF, AF)
      }
      thirdPersonFor(FF) {
        const cF = this.liveCmd();
        return null !== cF && (0, YF.qg)(cF, 0, null !== FF && void 0 !== FF ? FF : 1 / 0)
      }
      send(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== KF && rI(KF, IF ? kF.hd : 0, FF, (0, HF.g)(cF))
      }
      socketAttached(FF) {
        this.openSocket = FF, this.socketLeftSinceAttach = !1
      }
      socketDetached(FF) {
        this.openSocket === FF && (this.openSocket = 0)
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
      attach(FF) {
        const cF = () => FF.isStopped;
        this.stopped = cF, this.cmd = FF.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const IF = this.api.apiView;
        this.overflowGen = YF.C.eventOverflowGen(IF, 0), this.resyncOwed = 0 !== YF.C.eventOverflowMask(IF, 0), FF.setGameHost(this), FF.setEventWalker((FF => {
          this.api.walk(FF, this, cF)
        }))
      }
      watchPromptPick(FF) {
        this.promptWatch = FF, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : ss(YF.C.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? YF.Bc.None : YF.C.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : YF.C.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === FF || FF >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, FF, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(FF) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(FF)
      }
      netEvent(FF) {
        "connection" === FF.type ? FF.phase === kF.E.Activated && FF.conn !== this.activeConn && FF.conn > this.closedThrough ? (this.endSession(), this.activeConn = FF.conn, this.endGameGrants(), this.dropGameCamera()) : FF.phase !== kF.E.Left && FF.phase !== kF.E.Closed || FF.conn !== this.activeConn ? FF.phase === kF.E.Resumed && 0 !== this.activeConn && FF.conn > this.closedThrough && (this.activeConn = FF.conn) : this.closeGame() : FF.conn === this.activeConn && 0 !== FF.conn && (FF.FG === yK.q ? this.gunHit(FF.payload) : FF.FG === GK.sc.EditItemCraftingRecipes || FF.FG === yK.Q ? this.items.touch() : (this.serverOptions(FF), this.gameMessage(FF)));
        const cF = this.options.onNetEvent;
        cF && this.guard((() => {
          cF(FF)
        }))
      }
      serverOptions(FF) {
        const cF = this.options.serverOptions,
          IF = cF ? this.decoded(kK, FF) : null;
        if (cF && IF) {
          this.guard((() => {
            cF.applyNewClientOptions(IF)
          }));
          const FF = IF.holdThirdPerson;
          void 0 !== FF && (this.thirdPersonWanted = FF, this.writeOwedThirdPerson())
        }
      }
      gameMessage(FF) {
        let cF = null;
        try {
          cF = function(FF) {
            if ("message" !== FF.type || FF.FG !== GK.sc.GameCodeMessage || FF.payloadKind !== kF.bc.Msgpack) return null;
            const cF = (0, HF.e)(FF.payload);
            if (null === cF || "object" !== typeof cF || "string" !== typeof cF.messageType) throw new Error("GameCodeMessage without a messageType");
            return cF
          }(FF)
        } catch (IF) {
          this.sessionLive && this.onError(IF)
        }
        if (cF) {
          const {
            messageType: FF,
            data: IF
          } = cF;
          if ((0, aF.g)(FF)) return void this.guard((() => {
            (0, aF.e)(FF, IF)
          }));
          "freeCamPerms" === FF && this.freeCam.setGame(IF) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (cF => {
            cF.onReceivedMessageFromServer(FF, IF)
          }))
        }
      }
      decoded(FF, cF) {
        try {
          return FF(cF)
        } catch (IF) {
          return this.onError(IF), null
        }
      }
      setClientFreeCameraGrant(FF, cF) {
        this.freeCam.setClient(FF, cF), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(FF) {
        this.freeCam.setMovesFly(FF), this.writeFreeCam()
      }
      setBlockHighlight(FF) {
        this.highlight = FF, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const FF = this.thirdPersonWanted;
        FF !== this.thirdPersonHeld && this.thirdPersonFor(FF ? void 0 : 0) && (this.thirdPersonHeld = FF)
      }
      writeOwedHighlight() {
        const FF = this.liveCmd();
        if (null === FF || !this.highlightOwed) return;
        const cF = this.highlight;
        this.highlightOwed = null === cF ? !(0, YF.Ue)(FF, 0, cs, cs, 0) : !(0, YF.Ue)(FF, 0, cF.pos, cF.normal, 1)
      }
      localPlayerBound(FF) {
        var cF, IF;
        if (0 === this.activeConn || this.sessionLive && FF === this.boundId) return;
        const KF = this.sessionLive;
        let sF, AF, uF, iF;
        this.endSession(), KF && this.restartGameCamera();
        try {
          var bF;
          this.session = null;
          const FF = this.options.sessionInfo(this.activeConn);
          if (this.session = FF, !FF) return;
          sF = FF.gameNameWithVariation, AF = null !== (bF = (0, LF.bc)(sF)) && void 0 !== bF ? bF : void 0, uF = (0, CF.v)(FF.lobbyName), iF = (0, CF.J)(FF.lobbyName)
        } catch (SF) {
          return void this.onError(SF)
        }
        const oF = {
          localPlayerId: String(FF)
        };
        let rF = {},
          GF = [];
        try {
          var kF, QF;
          rF = null !== (kF = null === (QF = this.options.gameFactory((0, LF.hc)(sF))) || void 0 === QF ? void 0 : QF(iF, uF, AF, oF)) && void 0 !== kF ? kF : {}
        } catch (SF) {
          this.MG(SF)
        }
        try {
          var YF, zF;
          GF = (0, xF.e)(null === (YF = (zF = this.options).defaultPlugins) || void 0 === YF ? void 0 : YF.call(zF, iF, uF, AF, oF), rF.plugins)
        } catch (SF) {
          this.MG(SF)
        }
        const BF = [rF, ...GF];
        this.owners = BF, this.tickers = BF.filter((FF => void 0 !== FF.mG)), this.renderers = BF.filter((FF => void 0 !== FF.onAfterRender)), this.receivers = BF.filter((FF => void 0 !== FF.onReceivedMessageFromServer)), this.writeAltVeto(BF), this.writeHooks(BF), this.writePublicLobby(iF), this.writeLocalDbId(null !== (cF = null === (IF = this.session) || void 0 === IF ? void 0 : IF.playerDbId) && void 0 !== cF ? cF : null), this.boundId = FF, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(BF, (FF => {
          var cF;
          null === (cF = FF.onCreate) || void 0 === cF || cF.call(FF, this.clientApi)
        }));
        const JF = this.generation;
        setTimeout((() => {
          JF === this.generation && !0 === this.tables.getClientOption("creative") && xK(this.tables)
        }), 0)
      }
      chunkSlot(FF, cF, IF, KF, sF, AF) {
        this.chunks.apply(FF, cF, IF, KF, sF, AF)
      }
      entityAdded(FF) {
        var cF;
        this.entityInfo.stale(FF), null === (cF = this.options.replayEntities) || void 0 === cF || cF.entityAdded(FF)
      }
      entityInfoChanged(FF) {
        var cF;
        this.entityInfo.stale(FF), null === (cF = this.options.replayEntities) || void 0 === cF || cF.entityInfoChanged(FF)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const FF = performance.now();
          this.round(this.tickers, As), (0, RK.b)(performance.now() - FF)
        }
      }
      afterWalk(FF) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const cF = this.options.replayEntities;
        cF && this.guard((() => {
          this.entityInfoWatch.want(bK, cF.wantsWatch), cF.flush(this.entityInfoWatch.on)
        }));
        const IF = this.api.apiView,
          KF = YF.C.frameMs(IF, 0);
        lK.m.frame(KF, YF.C.heading(IF, 0), YF.C.pitch(IF, 0), lK.i[FF]);
        const sF = (0, RK.i)(FF, KF);
        if (null !== sF) {
          const FF = this.renderFrame;
          this.guard((() => {
            (0, YK.c)().turnDamageIndicators(FF.cameraHeading), (0, YK.c)().turnSoundCues(FF.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(sF)
          })), this.round(this.renderers, (cF => {
            cF.onAfterRender(sF, FF)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== sF)
        } catch (uF) {
          this.MG(uF)
        }
        this.showZoom(), this.items.flush(this.MG), this.writePromptWatch(), this.writeCustomButtons();
        const AF = this.ticks;
        this.ticks = 0, (0, RK.h)(AF, FF, sF, this.MG)
      }
      entityRemoved(FF) {
        this.live.despawned(FF), this.entityInfo.removed(FF)
      }
      ackEventOverflow() {
        const FF = this.api.apiView,
          cF = YF.C.eventOverflowGen(FF, 0),
          IF = cF - this.overflowGen >>> 0;
        if (0 === IF && !this.resyncOwed) return;
        this.overflowGen = cF;
        const KF = YF.C.eventOverflowMask(FF, 0),
          sF = this.cmd;
        0 === KF || null === sF || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, YF.Ge)(sF, 0, KF);
        const AF = this.options.onEventOverflow;
        0 !== IF && AF && this.guard((() => {
          AF(KF, IF)
        }))
      }
      gameCall(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
        if (FF === YF.pc.Director) try {
          return this.scriptedCamera.call(cF, IF, KF, sF, AF, uF)
        } catch (oF) {
          return this.MG(oF), YF.tb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return FF === YF.pc.AltVeto ? YF.m.Allow : 0;
        try {
          return this.callGames(FF, cF, IF, KF, sF, AF, uF, iF)
        } catch (oF) {
          throw (0, QF.e)(oF) && (this.fault = oF), oF
        }
      }
      takeFault() {
        const FF = this.fault;
        return this.fault = void 0, FF
      }
      callGames(FF, cF, IF, KF, sF, AF, uF, iF) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: bF
        } = this.options, oF = String(this.boundId);
        switch (FF) {
          case YF.pc.AltVeto:
          case YF.pc.AltAction: {
            const iF = 0 !== uF,
              [rF, GF, kF] = iF ? [cF, IF, KF] : [void 0, void 0, void 0],
              QF = iF ? bF.nameOfId(sF) : "Air",
              zF = ss(AF);
            if (FF === YF.pc.AltAction) return this.first((FF => {
              var cF;
              return null === (cF = FF.onPlayerAltAction) || void 0 === cF ? void 0 : cF.call(FF, oF, rF, GF, kF, QF, zF)
            })), 0;
            const BF = this.first((FF => {
              var cF;
              return null === (cF = FF.onPlayerAttemptAltAction) || void 0 === cF ? void 0 : cF.call(FF, oF, rF, GF, kF, QF, zF)
            }));
            return "preventAction" === BF ? YF.m.Prevent : "preventPlacement" === BF ? YF.m.PreventPlacement : YF.m.Allow
          }
          case YF.pc.Click: {
            const FF = iF,
              rF = 0 !== (FF & YF.bb.Alt),
              GF = 0 !== (FF & YF.bb.HasPos),
              kF = GF ? bF.nameOfId(sF) : "Air",
              [QF, zF, BF] = GF ? [cF, IF, KF] : [null, null, null],
              JF = ss(AF),
              SF = 0 !== (FF & YF.bb.Up),
              VF = ss(uF);
            if (0 === (FF & YF.bb.AttackOnly) && this.first((FF => {
                var cF, IF;
                return SF ? null === (cF = FF.onPlayerClickUp) || void 0 === cF ? void 0 : cF.call(FF, oF, rF, QF, zF, BF, kF, JF) : null === (IF = FF.onPlayerClick) || void 0 === IF ? void 0 : IF.call(FF, oF, rF, QF, zF, BF, kF, JF)
              })), !SF && !rF && null !== VF) {
              const FF = this.clientApi.getPositionView(VF),
                cF = FF ? [FF[0], FF[1], FF[2]] : [0, 0, 0];
              this.first((FF => {
                var IF;
                return null === (IF = FF.onPlayerAttackEntity) || void 0 === IF ? void 0 : IF.call(FF, oF, VF, cF)
              }))
            }
            return 0
          }
          case YF.pc.ChangeBlock: {
            const FF = bF.nameOfId(sF),
              uF = bF.nameOfId(AF);
            return this.first((sF => {
              var AF;
              return null === (AF = sF.onPlayerChangeBlock) || void 0 === AF ? void 0 : AF.call(sF, oF, cF, IF, KF, FF, uF)
            })), 0
          }
          case YF.pc.DropItem: {
            const FF = bF.nameOfId(cF);
            return this.first((cF => {
              var sF;
              return null === (sF = cF.onPlayerDropItem) || void 0 === sF ? void 0 : sF.call(cF, oF, FF, IF, KF)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${FF}`)), 0
        }
      }
      changeBlockFail(FF, cF, IF, KF, sF, AF, uF) {
        const iF = sF === YF.$c ? null : WK.decode(this.api.eventBytes(AF, Math.min(sF, uF)));
        this.failures.push({
          FI: [FF, cF, IF],
          cI: KF,
          II: iF
        })
      }
      changeBlockFailEnd() {
        const FF = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (cF => {
          var IF;
          null === (IF = cF.onChangeBlockFail) || void 0 === IF || IF.call(cF, FF)
        })), this.YG("blockChangeRefused", null), this.YG("EditBoard", {
          pos: null
        }), this.YG("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(FF, cF, IF, KF, sF, AF) {
        FF === YF.Gc.ChestOpened ? this.items.chestOpened(IF, KF, sF) : FF !== YF.Gc.Synced && FF !== YF.Gc.ChestClosed && FF !== YF.Gc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(FF, cF, IF, KF) {
            switch (FF) {
              case YF.Gc.Synced:
                uF.k.YG("syncedInvenFromServer");
                break;
              case YF.Gc.ChestOpened:
              case YF.Gc.ChestClosed:
                uF.k.YG("chestToggleFromServer", FF === YF.Gc.ChestOpened, !0);
                break;
              case YF.Gc.ChestRefreshed:
                uF.k.YG("chestRefreshedFromServer");
                break;
              case YF.Gc.EnchantingTable:
                uF.k.YG("enchantingTable", {
                  Ur: KF,
                  position: IF
                });
                break;
              case YF.Gc.HotbarRequest:
                uF.k.YG("setSelectedInventorySlotI", cF, !0);
                break;
              case YF.Gc.Scrolled:
                uF.k.YG("ScrollInventorySlot", cF);
                break;
              case YF.Gc.NumberKey:
                uF.k.YG("numkeyPressed", cF + 1);
                break;
              case YF.Gc.DropRequested:
                uF.k.YG("DropInvenItem", 0 !== cF);
                break;
              default:
                throw new QF.c(`InventoryEvent of no kind: what ${FF}`)
            }
          }(FF, cF, [IF, KF, sF], AF)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(FF, cF, IF, KF) {
        this.YG("shotPlayer", {
          playerId: String(FF),
          damage: cF,
          wasCrit: 0 !== KF,
          distance: IF
        })
      }
      localHurt(FF, cF) {
        this.YG("closeShopOnDamaged", null), this.guard((() => {
          uF.k.YG("damagedByOtherPlayer", {
            ps: null,
            direction: Number.isNaN(cF) ? null : cF,
            sA: FF
          })
        }))
      }
      attackHit(FF, cF, IF, KF, sF) {
        this.guard((() => {
          uF.k.YG("yourAttackHit", {
            Ss: KF,
            screenPos: this.renderFrame.projectDirectionToScreenPos([FF, cF, IF]),
            hitSelf: sF
          })
        }))
      }
      physicsType(FF) {
        this.localPhysicsType = FF, this.YG("PlayerPhysicsTypeUpdate", FF)
      }
      vehicleEffect(FF, cF, IF, KF, sF) {
        this.guard((() => {
          FF === kF.wd.UPDATE ? (0, PF.l)(cF, {
            icon: IF,
            level: KF,
            displayName: null,
            durationMs: sF
          }) : qF.c.remove(cF)
        }))
      }
      zoomChanged(FF) {
        this.zoom = FF, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.YG("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.YG("showBottomMessage", gK.e)
      }
      showZoom() {
        const FF = this.scriptedCamera.holdsView();
        !this.zoomUnshown || FF && this.zoomHeld || (this.zoomUnshown = !1, this.YG("cameraZoomSet", this.zoom)), this.zoomHeld = FF
      }
      gunHit(FF) {
        this.guard((() => {
          const {
            ps: cF,
            Ms: IF
          } = (0, XK.c)(yK.q, FF);
          uF.k.YG("damagedByOtherPlayer", {
            ps: cF,
            direction: IF
          })
        }))
      }
      uiEvent(FF, cF, IF, KF, sF, AF, uF, iF) {
        this.guard((() => {
          zK(FF, cF, [IF, KF, sF], AF, this.items, this.options.tables, (() => WK.decode(this.api.eventBytes(uF, iF))))
        }))
      }
      writeAltVeto(FF) {
        const cF = this.cmd;
        if (!cF) return;
        let IF;
        try {
          IF = function(FF, cF) {
            const IF = new Set;
            let KF = !1;
            for (const sF of FF)
              if (sF.onPlayerAttemptAltAction) {
                if (KF = !0, !sF.altVetoBlocks) return {
                  mode: YF.ke.All,
                  roots: []
                };
                for (const FF of sF.altVetoBlocks) IF.add(cF.getMetaInfo(FF).rootId)
              } return KF ? IF.size > YF.Tc ? {
              mode: YF.ke.All,
              roots: []
            } : {
              mode: YF.ke.Filter,
              roots: [...IF]
            } : {
              mode: YF.ke.Off,
              roots: []
            }
          }(FF, this.options.tables)
        } catch (sF) {
          this.onError(sF), IF = {
            mode: YF.ke.All,
            roots: []
          }
        }
        if (IF.mode === YF.ke.Off && !this.vetoSet) return;
        const KF = new Uint8Array(new Uint32Array(IF.roots).buffer);
        (0, YF.Qf)(cF, 0, IF.mode, IF.roots.length, KF) ? this.vetoSet = IF.mode !== YF.ke.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(FF) {
        const cF = this.cmd;
        if (!cF) return;
        const IF = function(FF) {
          let cF = 0;
          for (const IF of FF) IF.onPlayerAltAction && (cF |= 1 << YF.pc.AltAction), (IF.onPlayerClick || IF.onPlayerClickUp || IF.onPlayerAttackEntity) && (cF |= 1 << YF.pc.Click), IF.onPlayerChangeBlock && (cF |= 1 << YF.pc.ChangeBlock), IF.onPlayerDropItem && (cF |= 1 << YF.pc.DropItem);
          return cF
        }(FF);
        (0 !== IF || this.hooksSet) && ((0, YF.Zf)(cF, 0, IF) ? this.hooksSet = 0 !== IF : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const FF = this.cmd;
        FF && !this.stopped() && this.customButtons.write(FF)
      }
      writePromptWatch() {
        const FF = this.cmd,
          cF = this.promptWatch;
        cF !== this.promptWatchSent && FF && !this.stopped() && (0, YF.tg)(FF, 0, Is[cF]) && (this.promptWatchSent = cF)
      }
      writePublicLobby(FF) {
        const cF = this.cmd;
        cF && FF !== this.writtenPublicLobby && ((0, YF.ig)(cF, 0, FF ? 1 : 0) ? this.writtenPublicLobby = FF : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(FF) {
        const cF = this.cmd;
        cF && ((0, YF.ag)(cF, 0, null === FF ? 0 : 1, null === FF ? Fs : vK.encode(FF)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(FF) {
        const cF = this.generation;
        for (const KF of this.owners) {
          if (cF !== this.generation) break;
          try {
            const cF = FF(KF);
            if (void 0 !== cF) return cF
          } catch (IF) {
            this.MG(IF)
          }
        }
      }
      YG(FF, cF) {
        this.guard((() => {
          uF.k.YG(FF, cF)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (FF) {
          this.MG(FF)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (FF) {
          this.MG(FF)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = DF.n.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const FF = this.owners;
        let cF;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (KF) {
          cF = KF
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (KF) {
          cF ??= KF
        }
        this.round(FF, us, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (KF) {
          cF ??= KF
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (KF) {
          cF ??= KF
        }
        const IF = this.options.onSessionEnd;
        if (IF) try {
          IF()
        } catch (KF) {
          this.onError(KF)
        }
        void 0 !== cF && this.MG(cF)
      }
      round(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = this.generation;
        for (const AF of FF) {
          if (KF !== this.generation) break;
          try {
            cF(AF)
          } catch (sF) {
            IF ? this.onError(sF) : this.MG(sF)
          }
        }
      }
      guard(FF) {
        try {
          FF()
        } catch (cF) {
          this.MG(cF)
        }
      }
    }

    function ss(FF) {
      return FF === YF.bd ? null : String(FF)
    }

    function As(FF) {
      FF.mG(kF.pd)
    }

    function us(FF) {
      var cF;
      null === (cF = FF.onClose) || void 0 === cF || cF.call(FF)
    }

    function is(FF, cF) {
      FF.watch((() => {
        const IF = function(FF) {
          const cF = [],
            IF = Math.min(pK, FF.length);
          for (let sF = 0; sF < IF; sF++) {
            var KF;
            const IF = null === (KF = FF.slot(sF)) || void 0 === KF ? void 0 : KF.typeObj,
              AF = IF ? (0, tK.gunTypeOf)(IF.id) : void 0;
            void 0 !== AF && cF.push(ec[AF])
          }
          return cF
        }(FF);
        IF.length > 0 && (cF.preload(IF.flatMap((FF => hc(FF)))), cF.preload(hc(Dc)))
      }))
    }
    var bs = IF(39350),
      os = IF(6568),
      rs = IF(39386),
      Gs = IF(39344),
      ks = IF(39378);

    function Qs(FF) {
      const cF = (0, bs.countDecodesAs)(new os.Howl({
          src: [...(0, Gs.t)(FF).src],
          pool: 15,
          preload: !1
        }), "sound"),
        IF = cF.load.bind(cF);
      return cF.load = () => (cF._preload = !0, (0, ks.d)(FF), IF()), cF
    }

    function Ys(FF, cF, IF) {
      const KF = FF.listener;
      if (KF.positionX) zs(KF.positionX, cF, IF, 0), zs(KF.positionY, cF, IF, 1), zs(KF.positionZ, cF, IF, 2), zs(KF.forwardX, cF, IF, 3), zs(KF.forwardY, cF, IF, 4), zs(KF.forwardZ, cF, IF, 5), zs(KF.upX, cF, IF, 6), zs(KF.upY, cF, IF, 7), zs(KF.upZ, cF, IF, 8);
      else {
        let FF = !1;
        for (let KF = 0; KF < 9; KF++) FF ||= cF[KF] !== IF[KF];
        FF && (KF.setPosition(cF[0], cF[1], cF[2]), KF.setOrientation(cF[3], cF[4], cF[5], cF[6], cF[7], cF[8]), IF.set(cF))
      }
    }

    function zs(FF, cF, IF, KF) {
      cF[KF] !== IF[KF] && (FF.value = cF[KF], IF[KF] = cF[KF])
    }
    class Bs {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(FF) {
        this.pose.set(FF);
        const cF = os.Howler.ctx;
        return !!cF && (cF !== this.watchedCtx && (this.watchedCtx = cF, this.written.fill(Number.NaN), cF.addEventListener("statechange", (() => {
          "running" === cF.state && Ys(cF, this.pose, this.written)
        }))), "running" === cF.state && Ys(cF, FF, this.written), !0)
      }
      muffle(FF) {
        (0, rs.d)(FF)
      }
      muffleSound(FF, cF, IF) {
        (0, Vc.e)(FF, cF, IF)
      }
    }
    var Ss = IF(39598),
      Vs = IF(42255);
    let ts = null,
      Rs = null;

    function ps() {
      return null === ts && (ts = document.createElement("div"), ts.className = "WasmCameraLayer", ts.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(ts)), ts
    }

    function fs() {
      return Rs ??= new Vs.d(new Ss.h(ps)), Rs
    }

    function Ms() {
      var FF;
      null === (FF = Rs) || void 0 === FF || FF.clear(), es(null)
    }

    function es(FF) {
      KF.c.get("scriptedCameraFacing") !== FF && KF.c.set({
        scriptedCameraFacing: FF
      })
    }
    var Ds = IF(11400),
      Ls = IF(11338),
      Cs = IF(42280),
      xs = IF(44282),
      as = IF(5076);
    const qs = Object.entries(YF.nc).reduce(((FF, cF) => {
      let [IF, KF] = cF;
      return FF[KF] = IF, FF
    }), []);

    function Ps(FF, cF) {
      var IF;
      return 0 !== ((null !== (IF = FF.itemFlags[cF]) && void 0 !== IF ? IF : 0) & YF.Kc.Stackable)
    }
    const Ts = /^(0|[1-9][0-9]*)$/,
      ds = {
        displayName: (FF, cF) => (0, tK.displayNameOf)(cF),
        description: (FF, cF) => (0, tK.descriptionOf)(cF),
        type: (FF, cF) => (0, tK.itemTypeOf)(cF),
        clipSize: (FF, cF) => (0, tK.clipSizeOf)(cF),
        armourReduction: (FF, cF) => (0, tK.armourReductionOf)(cF),
        scopeType: (FF, cF) => (0, tK.scopeTypeOf)(cF),
        stackable: Ps,
        harvestType: (FF, cF) => qs[FF.blockHarvestTypes[cF]],
        harvestLevel: (FF, cF) => {
          const IF = FF.blockHarvestLevels[cF];
          return IF === YF.Rc ? void 0 : IF
        },
        harvests: (FF, cF) => {
          var IF;
          const KF = null !== (IF = FF.itemHarvests[cF]) && void 0 !== IF ? IF : 0;
          return 0 !== KF ? qs[KF] : void 0 === (0, tK.harvestsNullLevelOf)(cF) ? void 0 : null
        },
        level: (FF, cF) => {
          var IF, KF;
          const sF = null !== (IF = FF.itemLevels[cF]) && void 0 !== IF ? IF : YF.Rc;
          return sF !== YF.Rc ? sF : null !== (KF = (0, tK.harvestsNullLevelOf)(cF)) && void 0 !== KF ? KF : void 0
        }
      };

    function Xs(FF, cF, IF) {
      return ls(new Uint8Array(Math.floor(FF.length / cF)), FF, cF, IF)
    }

    function ys(FF, cF, IF) {
      return ls(new Uint16Array(Math.floor(FF.length / cF)), FF, cF, IF)
    }

    function ls(FF, cF, IF, KF) {
      const sF = new DataView(cF.buffer, cF.byteOffset, cF.byteLength);
      for (let AF = 0; AF < FF.length; AF++) FF[AF] = KF(sF, AF * IF);
      return FF
    }
    class Hs {
      constructor(FF, cF) {
        this.options = cF, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = FF => {
          const cF = this.idOf(FF);
          if (void 0 === cF) throw new Error(`No item is named ${FF}, an item's root`);
          return cF
        };
        const IF = cF => {
            const IF = cF();
            return new Uint8Array(FF.memory().buffer, FF.scratch(), IF).slice()
          },
          KF = (new TextDecoder).decode(IF((() => FF.queries.itemNames()))).split("\n"),
          sF = IF((() => FF.queries.blockProps())),
          AF = IF((() => FF.queries.itemProps()));
        this.props = {
          blockFlags: Xs(sF, YF.K.BYTES, YF.K.flags),
          blockHarvestTypes: Xs(sF, YF.K.BYTES, YF.K.harvestType),
          blockHarvestLevels: Xs(sF, YF.K.BYTES, YF.K.harvestLevel),
          blockAttachedTops: ys(sF, YF.K.BYTES, YF.K.attachedTop),
          itemFlags: Xs(AF, YF.Oc.BYTES, YF.Oc.flags),
          itemHarvests: Xs(AF, YF.Oc.BYTES, YF.Oc.harvests),
          itemLevels: Xs(AF, YF.Oc.BYTES, YF.Oc.level)
        }, (0, as.l)(Object.freeze(KF)), (0, xs.c)()
      }
      idOf(FF) {
        if ("number" === typeof FF) return void 0 === (0, as.f)(FF) ? void 0 : FF;
        const cF = (0, as.e)(FF);
        return void 0 === cF && Ts.test(FF) ? void 0 === (0, as.f)(+FF) ? void 0 : +FF : cF
      }
      getMetaInfo(FF) {
        if (!FF || FF === Ds.d) return Ds.h;
        const cF = this.idOf(FF);
        if (void 0 === cF) throw new Error(`Item ${FF} not found in registry`);
        return this.metaOf(cF)
      }
      blockRootId(FF) {
        return 0 !== FF && void 0 !== (0, as.f)(FF) ? this.metaOf(FF).rootId : FF
      }
      metaOf(FF) {
        return this.metas[FF] ??= (0, Ls.k)((0, as.f)(FF), FF, this.rootIdOf, (0, tK.rootMetaDescOf)(FF))
      }
      getItemId(FF) {
        if (!FF || FF === Ds.d) return 0;
        const cF = this.idOf(FF);
        if (void 0 === cF) throw new Error(`Invalid block name. You sent ${FF}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return cF
      }
      getItemName(FF) {
        if (!FF || FF === Ds.d) return Ds.d;
        const cF = this.idOf(FF);
        if (void 0 === cF) throw new Error(`Item ${FF} not found in registry`);
        return (0, as.f)(cF)
      }
      blockNameToBlockId(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (FF === Ds.d) return 0;
        let IF = this.idOf(FF);
        if (void 0 === IF || !this.isBlockId(IF)) {
          const cF = FF.indexOf("|"),
            KF = cF > 0 ? (0, as.e)(FF.slice(0, cF)) : void 0;
          IF = void 0 !== KF && this.isBlockId(KF) && (0, tK.rootMetaDescOf)(KF) === FF ? KF : void 0
        }
        if (void 0 !== IF) return IF;
        if (!cF) throw new Error(`Invalid block name. You sent ${FF}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(FF) {
        return FF > 0 && FF < this.props.blockFlags.length
      }
      nameOfId(FF) {
        return 0 !== FF && (0, as.f)(FF) || Ds.d
      }
      itemType(FF) {
        const cF = FF ? this.idOf(FF) : void 0;
        if (!cF) return null;
        let IF = this.types.get(cF);
        return void 0 === IF && (IF = Object.freeze({
          id: cF,
          name: (0, as.f)(cF),
          meta: this.getMetaInfo(cF),
          stackable: Ps(this.props, cF),
          type: (0, tK.itemTypeNameOf)(cF),
          clipSize: (0, tK.clipSizeOf)(cF),
          scopeType: (0, tK.scopeTypeOf)(cF),
          showsAimingUi: (0, tK.showsAimingUi)(cF)
        }), this.types.set(cF, IF)), IF
      }
      getItemStat(FF, cF) {
        if (Cs.e.has(cF)) {
          const IF = "minChargeStateToUse" === cF ? this.getMetaInfo(FF).rootName : this.getItemName(FF),
            KF = this.options.get((0, Cs.f)(IF, cF));
          if (null !== KF && void 0 !== KF) return KF
        }
        return this.defaultStat(FF, cF, this.statOf(cF))
      }
      getDisplayName(FF) {
        return this.getItemStat(FF, "displayName")
      }
      getDefaultItemStat(FF, cF) {
        return this.defaultStat(FF, cF, this.statOf(cF))
      }
      statOf(FF) {
        const cF = ds[FF];
        return void 0 === cF && function(FF, cF) {
          throw new Error(`ClientApi.${FF} is not available yet in the wasm client (${cF})`)
        }(`getItemStat("${FF}")`, `a table of the stat: the wasm client answers ${Object.keys(ds).join(", ")}`), cF
      }
      defaultStat(FF, cF, IF) {
        const KF = this.idOf(FF),
          sF = void 0 === KF ? void 0 : IF(this.props, KF);
        return null !== sF && void 0 !== sF || "displayName" !== cF ? sF : this.getItemName(FF)
      }
      getClientOption(FF) {
        return this.options.get(FF)
      }
      getGunStats(FF) {
        return this.getClientOption(`${FF}GunStats`)
      }
      watchClientOption(FF, cF) {
        return this.options.subscribe(FF, cF)
      }
      isSolidBlockId(FF) {
        var cF;
        return 0 !== ((null !== (cF = this.props.blockFlags[FF]) && void 0 !== cF ? cF : 0) & YF.I.Solid)
      }
      isStackableId(FF) {
        return Ps(this.props, FF)
      }
      isFluidBlockId(FF) {
        var cF;
        return 0 !== ((null !== (cF = this.props.blockFlags[FF]) && void 0 !== cF ? cF : 0) & YF.I.Fluid)
      }
      canPlaceOverBlockId(FF) {
        var cF;
        return 0 !== ((null !== (cF = this.props.blockFlags[FF]) && void 0 !== cF ? cF : 0) & YF.I.PlaceOver)
      }
      attachedTopOf(FF) {
        var cF;
        return null !== (cF = this.props.blockAttachedTops[FF]) && void 0 !== cF ? cF : 0
      }
      isDroplessBlockId(FF) {
        return (0, tK.dropsNothing)(FF)
      }
    }

    function Os(FF, cF) {
      const IF = new Map;
      return (KF, sF) => {
        const AF = cF.idOf(KF),
          uF = void 0 === AF ? null : (KF => {
            let sF = IF.get(KF);
            if (void 0 === sF) {
              const AF = FF.queries.salvageRecipe(KF),
                uF = new DataView(FF.memory().buffer, FF.scratch(), AF),
                iF = [];
              for (let FF = 0; FF + YF.Wd.BYTES <= AF; FF += YF.Wd.BYTES) iF.push(Object.freeze({
                item: cF.nameOfId(YF.Wd.item(uF, FF)),
                amt: YF.Wd.amount(uF, FF)
              }));
              sF = 0 === iF.length ? null : Object.freeze(iF), IF.set(KF, sF)
            }
            return sF
          })(AF);
        if (null === uF || void 0 === sF) return uF;
        const iF = sF <= 0 ? 1 : sF;
        return uF.map((FF => {
          let {
            item: cF,
            amt: IF
          } = FF;
          return {
            item: cF,
            amt: IF * iF
          }
        }))
      }
    }
    var Us = IF(39051),
      hs = IF(36428),
      ms = IF(36628),
      ns = IF(10967),
      Zs = IF(39515),
      Ns = IF(44143),
      ws = IF(53834);
    const Es = -1,
      gs = new Uint8Array(0),
      Ws = new TextEncoder;

    function vs(FF) {
      if (null === FF) return null;
      const cF = Ws.encode(FF);
      return cF.byteLength < kF.wc ? cF : cF.subarray(0, kF.wc - 1)
    }
    class FA {
      constructor(FF) {
        this.deps = FF, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Es, this.keyframesSettled = !1, this.reloadFrom = Es
      }
      reloadKeyframes() {
        var FF, cF;
        this.keyframesVersion = Es, this.reloadFrom = null !== (FF = null === (cF = this.view()) || void 0 === cF ? void 0 : cF.version) && void 0 !== FF ? FF : Es
      }
      setPlayback(FF) {
        const cF = 1 === this.deps.core.wiF(FF);
        return cF && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Es, this.reloadFrom = Es), cF
      }
      async open(FF, cF) {
        const IF = await this.deps.replay.open(FF, cF);
        return "opening" === IF && (this.reloadKeyframes(), this.deps.recorder.prefetch()), IF
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(FF)), cF)
      }
      setSpeed(FF) {
        this.deps.replay.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.replay.setCameraMode(ws.d.indexOf(FF))
      }
      view() {
        var FF;
        const cF = YF.C.replayViewPtr(this.deps.apiView(), 0);
        if (0 === cF) return this.lastView = null, null;
        const IF = new DataView(this.deps.buffer(), cF, YF.Qd.BYTES),
          KF = YF.Qd.version(IF, 0),
          sF = this.lastView;
        if (null !== sF && sF.version === KF) return sF;
        const AF = YF.Qd.markIn(IF, 0),
          uF = {
            version: KF,
            state: YF.Qd.state(IF, 0),
            cameraMode: null !== (FF = ws.d[YF.Qd.cameraMode(IF, 0)]) && void 0 !== FF ? FF : "recording",
            mG: YF.Qd.mG(IF, 0),
            totalTicks: YF.Qd.totalTicks(IF, 0),
            speed: YF.Qd.speed(IF, 0),
            mark: AF === YF.Nd ? null : {
              inTick: AF,
              outTick: YF.Qd.markOut(IF, 0)
            },
            editVersion: YF.Qd.editVersion(IF, 0)
          };
        return this.lastView = uF, uF
      }
      keyframes() {
        const FF = this.view();
        if (null === FF) return [];
        FF.version !== this.reloadFrom && (this.reloadFrom = Es);
        const cF = this.reloadFrom === Es && FF.state !== kF.ad.Cropping && FF.state !== kF.ad.None,
          IF = cF ? FF.editVersion : FF.version;
        if (IF === this.keyframesVersion && cF === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: KF
        } = this.deps, sF = KF.aiF(), AF = KF.zJ(), uF = [];
        if (0 !== AF && sF > 0) {
          const FF = new DataView(this.deps.buffer(), AF, sF * kF.kc);
          for (let cF = 0; cF < sF; cF++) {
            const IF = cF * kF.kc,
              KF = cF => FF.getFloat64(IF + cF, !0);
            uF.push({
              mG: FF.getUint32(IF + kF.vc, !0),
              position: [KF(kF.tc), KF(kF.tc + 8), KF(kF.tc + 16)],
              direction: [KF(kF.oc), KF(kF.oc + 8), KF(kF.oc + 16)],
              easing: [KF(kF.qc), KF(kF.qc + 8), KF(kF.qc + 16), KF(kF.qc + 24)]
            })
          }
        }
        return this.keyframesVersion = IF, this.keyframesSettled = cF, this.lastKeyframes = uF, uF
      }
      addKeyframe() {
        const FF = this.deps.apiView(),
          cF = [YF.C.eye(FF, 0, 0), YF.C.eye(FF, 0, 1), YF.C.eye(FF, 0, 2)];
        return this.deps.replay.addKeyframe(cF, function(FF, cF) {
          const IF = Math.cos(cF);
          return [IF * Math.sin(FF), -Math.sin(cF), IF * Math.cos(FF)]
        }(YF.C.heading(FF, 0), YF.C.pitch(FF, 0)))
      }
      setKeyframe(FF) {
        return this.deps.replay.setKeyframe(FF.mG, Float64Array.from([...FF.position, ...FF.direction, ...FF.easing]))
      }
      moveKeyframe(FF, cF) {
        return this.deps.replay.moveKeyframe(FF, cF)
      }
      deleteKeyframes(FF, cF) {
        return this.deps.replay.deleteKeyframes(FF, cF)
      }
      setMark(FF) {
        var cF, IF;
        return this.deps.replay.setMark(null !== (cF = null === FF || void 0 === FF ? void 0 : FF.inTick) && void 0 !== cF ? cF : -1, null !== (IF = null === FF || void 0 === FF ? void 0 : FF.outTick) && void 0 !== IF ? IF : -1)
      }
      crop(FF, cF) {
        const IF = this.deps.replay.crop(FF, cF);
        return IF && this.reloadKeyframes(), IF
      }
      save(FF) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(FF)
      }
      recorderControl(FF) {
        this.deps.recorder.control(FF)
      }
      recorderPrefs(FF, cF) {
        this.deps.recorder.prefs(FF, cF)
      }
      recorderOption(FF, cF) {
        const IF = this.deps.cmd();
        return null !== IF && (0, YF.Gf)(IF, 0, FF, null === cF ? gs : Ws.encode(cF))
      }
      recordFlyingText(FF, cF, IF, KF) {
        const sF = this.deps.cmd(),
          AF = Math.max(0, Math.min(4294967295, Math.round(KF)));
        return null !== sF && (0, YF.Bf)(sF, 0, cF, IF, AF, Ws.encode(FF))
      }
      recordPlayerKilled(FF, cF, IF, KF) {
        const sF = this.deps.cmd();
        return null !== sF && (0, YF.Jf)(sF, 0, FF, cF, Math.max(0, IF), Ws.encode(KF))
      }
      recordKillfeed(FF, cF, IF) {
        var KF, sF;
        const AF = this.deps.cmd(),
          uF = function(FF) {
            const cF = FF.reduce(((FF, cF) => {
                var IF;
                return FF + GK.Hb + (null !== (IF = null === cF || void 0 === cF ? void 0 : cF.byteLength) && void 0 !== IF ? IF : 0)
              }), 0),
              IF = new Uint8Array(cF),
              KF = new DataView(IF.buffer);
            let sF = 0;
            for (const uF of FF) {
              var AF;
              KF.setUint16(sF, null !== (AF = null === uF || void 0 === uF ? void 0 : uF.byteLength) && void 0 !== AF ? AF : kF.wc, !0), sF += GK.Hb, null !== uF && (IF.set(uF, sF), sF += uF.byteLength)
            }
            return IF
          }([vs(FF.name), vs(FF.colour), vs(cF.name), vs(cF.colour), vs(IF)]);
        return null !== AF && (0, YF.Ef)(AF, 0, null !== (KF = FF.id) && void 0 !== KF ? KF : YF.fd, null !== (sF = cF.id) && void 0 !== sF ? sF : YF.fd, uF)
      }
      recorderSession(FF, cF) {
        this.deps.recorder.session({
          session: cF,
          lobbyType: FF.lobbyType,
          game: FF.gameNameWithVariation,
          lobby: FF.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.DiF()
      }
      filePartDone(FF, cF) {
        this.deps.recorder.filePartDone(FF, cF)
      }
      fileDone(FF) {
        this.deps.recorder.fileDone(FF)
      }
    }
    const cA = -2147483648;
    class IA {
      constructor(FF) {
        var cF;
        this.deps = FF, this.state = VK.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (cF = FF.now) && void 0 !== cF ? cF : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var FF, cF, IF;
        return null === (FF = null === (cF = (IF = this.deps).live) || void 0 === cF ? void 0 : cF.call(IF)) || void 0 === FF || FF
      }
      activated(FF) {
        var cF, IF;
        this.live && (this.viewerShown(!0 === (null === (cF = (IF = this.deps).viewerOpen) || void 0 === cF ? void 0 : cF.call(IF))), this.deps.client.recorderSession(FF, (0, ws.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var FF, cF;
        this.live && (this.state.recording || !0 !== (null === (FF = (cF = this.deps).viewerOpen) || void 0 === FF ? void 0 : FF.call(cF))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(kF.Gc.ToggleRecording)) : this.deps.notify(ns.b.appCantSave) : this.deps.notify(ns.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(kF.Gc.SaveClip) : this.deps.notify(ns.b.appCantSave) : this.deps.notify(ns.b.clippingNotOn)
      }
      viewerShown(FF) {
        this.live && this.deps.client.recorderControl(FF ? kF.Gc.ViewerOpened : kF.Gc.ViewerClosed)
      }
      setPrefs(FF, cF) {
        if (this.live) {
          const IF = FF && this.deps.canDownload();
          IF && this.releaseOptions(), this.deps.client.recorderPrefs(IF, cF)
        }
      }
      setAllOptions(FF) {
        var cF;
        this.live && (null === (cF = this.heldOptions) || void 0 === cF || cF.clear(), FF.forEach(((FF, cF) => {
          this.sendOption(cF, FF)
        })))
      }
      setOption(FF, cF) {
        this.live && (this.heldOptions ? this.heldOptions.set(FF, cF) : this.sendOption(FF, cF))
      }
      releaseOptions() {
        const FF = this.heldOptions;
        if (FF) {
          this.heldOptions = null;
          for (const [cF, IF] of FF) this.sendOption(cF, IF)
        }
      }
      sendOption(FF, cF) {
        var IF;
        this.deps.client.recorderOption(FF, void 0 === cF || null === cF ? null : null !== (IF = JSON.stringify(cF)) && void 0 !== IF ? IF : null)
      }
      recordFlyingText(FF, cF, IF, KF) {
        this.live && this.deps.client.recordFlyingText(FF, cF, IF, KF)
      }
      recordPlayerKilled(FF, cF, IF, KF) {
        this.live && this.deps.client.recordPlayerKilled(FF, cF, IF, KF)
      }
      recordKillfeed(FF, cF, IF) {
        this.live && this.deps.client.recordKillfeed(FF, cF, IF)
      }
      mG() {
        let FF = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, FF = {
            ...FF,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const cF = Math.floor((this.now() - this.recordingSince) / 1e3);
          cF !== FF.seconds && (FF = {
            ...FF,
            seconds: cF
          })
        }
        this.set(FF)
      }
      onEvent(FF) {
        var cF, IF;
        const {
          notify: KF
        } = this.deps, sF = ns.b;
        switch (FF.what) {
          case kF.Fc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), KF(sF.recordingStarted);
            break;
          case kF.Fc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && KF(sF.recordingStopped), this.saveState(kF.Sc.Recording, "saving");
            break;
          case kF.Fc.RecordingDiscarded:
            this.stopRecording(), KF(sF.recordingDiscarded);
            break;
          case kF.Fc.RecordingTurnedOff:
            this.stopRecording(), KF(sF.recordingTurnedOff);
            break;
          case kF.Fc.LimitReached:
            this.deps.canDownload() && KF(sF.limitReached);
            break;
          case kF.Fc.ClipSaved:
            this.saveState(kF.Sc.Clip, "saving");
            break;
          case kF.Fc.ClipEmpty:
            KF(sF.clipEmpty);
            break;
          case kF.Fc.ClippingNotOn:
            KF(sF.clippingNotOn);
            break;
          case kF.Fc.Disallowed:
            KF(sF.disallowed);
            break;
          case kF.Fc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case kF.Fc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case kF.Fc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case kF.Fc.SaveBusy:
            null === (cF = (IF = this.deps).onSaveState) || void 0 === cF || cF.call(IF, FF.kind, "busy"), KF(sF.saveBusy);
            break;
          case kF.Fc.CloseViewerFirst:
            KF(sF.closeViewerFirst)
        }
      }
      fileReady(FF, cF) {
        if (!this.deps.canDownload()) return this.saveState(FF, "failed"), void this.deps.notify(ns.b.appCantSave);
        this.deps.download(cF), this.saveState(FF, "done"), this.deps.notify(FF === kF.Sc.Clip ? ns.b.clipSaved : ns.b.recordingSaved)
      }
      failed(FF) {
        this.saveState(FF, "failed"), this.deps.notify(FF === kF.Sc.Clip ? ns.b.clipFailed : ns.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(VK.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(FF, cF) {
        var IF, KF;
        null === (IF = (KF = this.deps).onSaveState) || void 0 === IF || IF.call(KF, FF, cF)
      }
      set(FF) {
        FF !== this.state && (this.state = FF, this.deps.onState(FF))
      }
    }
    const KA = new TextDecoder;

    function sA(FF, cF, IF, KF) {
      const sF = [];
      for (let AF = 0; AF < KF; AF++) {
        if (cF + GK.Hb > IF) return null;
        const KF = FF.getUint16(cF, !0);
        if (cF += GK.Hb, KF !== kF.wc) {
          if (cF + KF > IF) return null;
          sF.push(KA.decode(new Uint8Array(FF.buffer, FF.byteOffset + cF, KF))), cF += KF
        } else sF.push(null)
      }
      return cF === IF ? sF : null
    }

    function AA(FF, cF) {
      let IF = new DataView(new ArrayBuffer(0)),
        KF = !0;
      const sF = {
        replayFailed: (cF, IF, KF) => {
          FF.replayFailed({
            reason: cF,
            code: IF,
            version: KF
          })
        },
        replayOption: (cF, sF, AF, uF) => {
          const iF = function(FF, cF, IF, KF) {
            switch (cF) {
              case kF.Wc.Cleared:
                return 0 === KF ? null : void 0;
              case kF.Wc.Text:
                return KA.decode(new Uint8Array(FF.buffer, FF.byteOffset + IF, KF));
              case kF.Wc.Int:
                return KF === Int32Array.BYTES_PER_ELEMENT ? FF.getInt32(IF, !0) : void 0;
              case kF.Wc.Double:
                return KF === Float64Array.BYTES_PER_ELEMENT ? FF.getFloat64(IF, !0) : void 0;
              default:
                return
            }
          }(IF, sF, AF, uF);
          void 0 !== iF ? FF.replayOption({
            key: cF,
            value: iF
          }) : KF = !1
        },
        replayUiEvent: (cF, sF, AF, uF, iF, bF) => {
          const oF = function(FF, cF, IF, KF, sF, AF, uF) {
            const iF = AF + uF;
            switch (cF) {
              case kF.Yc.FlyingText: {
                const uF = sA(FF, AF, iF, 1);
                return null !== uF && null !== uF[0] ? {
                  what: cF,
                  DF: IF,
                  eF: KF,
                  angle: sF,
                  contentJson: uF[0]
                } : null
              }
              case kF.Yc.PlayerKilled: {
                const KF = sA(FF, AF, iF, 3);
                return KF ? {
                  what: cF,
                  killstreak: IF,
                  dead: KF[0],
                  killer: KF[1],
                  withItem: KF[2]
                } : null
              }
              case kF.Yc.Killfeed: {
                const IF = sA(FF, AF, iF, 7);
                return IF ? {
                  what: cF,
                  killerId: IF[0],
                  killerName: IF[1],
                  killerColour: IF[2],
                  victimId: IF[3],
                  victimName: IF[4],
                  victimColour: IF[5],
                  withItem: IF[6]
                } : null
              }
              default:
                return null
            }
          }(IF, cF, sF, AF, uF, iF, bF);
          null !== oF ? FF.replayUiEvent(oF) : KF = !1
        },
        replayFilePart: (IF, sF, AF, uF) => {
          const iF = cF();
          AF + uF > iF.byteLength ? KF = !1 : FF.filePart(IF, sF, new Uint8Array(iF, AF, uF).slice())
        },
        replayFileReady: (cF, IF, KF, sF) => {
          FF.fileReady({
            save: cF,
            kind: IF,
            parts: KF,
            bytes: sF
          })
        },
        recorderEvent: (cF, IF, KF) => {
          FF.recorderEvent({
            what: cF,
            kind: IF,
            save: KF
          })
        },
        replayOpened: (cF, KF, sF) => {
          FF.replayOpened(KA.decode(new Uint8Array(IF.buffer, IF.byteOffset + KF, sF)))
        }
      };
      return (FF, cF, AF, uF) => !(FF < kF.ab.ReplayFailed || FF > kF.ab.RecorderEvent) && (IF = cF, KF = !0, (0, YF.oe)(FF, cF, AF, uF, sF) && KF)
    }

    function uA(FF) {
      let cF = null;
      const IF = AA(FF, (() => {
        if (null === cF) throw new Error("a recorder event read outside recorderEventReader's call");
        return cF.buffer
      }));
      return (FF, KF) => {
        cF = KF;
        try {
          ! function(FF, cF) {
            const IF = FF.slice(),
              KF = new DataView(IF.buffer);
            for (let sF = 0; sF < IF.byteLength;) {
              if (sF + kF.$ > IF.byteLength) throw new Error(`the recorder module's events end mid-head at ${sF}`);
              const FF = KF.getUint32(sF, !0),
                AF = 65535 & FF,
                uF = FF >>> 16,
                iF = sF + kF.$;
              if (iF + uF > IF.byteLength || !cF(AF, KF, iF, uF)) throw new Error(`the recorder module wrote a malformed event ${AF} (${uF} bytes) at ${sF}`);
              sF = iF + (0, kF.oe)(uF)
            }
          }(FF, IF)
        } finally {
          cF = null
        }
      }
    }
    class iA {
      constructor(FF, cF) {
        this.acks = FF, this.handlers = cF, this.parts = new Map
      }
      onPart(FF, cF, IF) {
        let KF = this.parts.get(FF);
        KF || (KF = [], this.parts.set(FF, KF)), KF[cF] = IF, this.acks.filePartDone(FF, cF)
      }
      onReady(FF) {
        var cF;
        const IF = null !== (cF = this.parts.get(FF.save)) && void 0 !== cF ? cF : [];
        this.parts.delete(FF.save);
        const KF = function(FF, cF, IF) {
          if (FF.length !== cF) return null;
          let KF = 0;
          for (let uF = 0; uF < cF; uF++) {
            if (void 0 === FF[uF]) return null;
            KF += FF[uF].byteLength
          }
          if (KF !== IF) return null;
          if (1 === cF) return FF[0];
          const sF = new Uint8Array(IF);
          let AF = 0;
          for (const uF of FF) sF.set(uF, AF), AF += uF.byteLength;
          return sF
        }(IF, FF.parts, FF.bytes);
        this.acks.fileDone(FF.save), null === KF ? this.handlers.fileIncomplete(FF.save, FF.kind) : this.handlers.fileReady(FF.save, FF.kind, KF)
      }
      onDiscarded(FF) {
        this.parts.delete(FF)
      }
    }

    function bA() {
      return IF.e(80).then((() => IF(67005)))
    }
    class oA {
      constructor(FF) {
        var cF;
        this.deps = FF, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: IF
        } = FF;
        this.recorder = new IA({
          client: IF,
          live: () => {
            var FF;
            return !0 !== (null === (FF = this.viewer) || void 0 === FF ? void 0 : FF.inPlayback)
          },
          viewerOpen: FF.viewerOpen,
          notify: FF.notify,
          download: cF => {
            var IF;
            null === (IF = FF.download) || void 0 === IF || IF.call(FF, cF)
          },
          canDownload: null !== (cF = FF.canDownload) && void 0 !== cF ? cF : () => !0,
          onState: FF.onRecorderState,
          onSaveState: FF.onSaveState
        }), this.parts = new iA(IF, {
          fileReady: (FF, cF, IF) => {
            var KF;
            cF === kF.Sc.Edited ? null === (KF = this.viewer) || void 0 === KF || KF.saveDone(IF) : this.recorder.fileReady(cF, IF)
          },
          fileIncomplete: (FF, cF) => {
            this.saveFailed(cF)
          }
        });
        const KF = {
          replayFailed: FF => {
            var cF;
            null === (cF = this.viewer) || void 0 === cF || cF.onFailed(FF)
          },
          replayOption: cF => {
            var IF;
            null === (IF = FF.onReplayOption) || void 0 === IF || IF.call(FF, cF)
          },
          replayUiEvent: cF => {
            var IF;
            null === (IF = FF.onReplayUiEvent) || void 0 === IF || IF.call(FF, cF)
          },
          filePart: (FF, cF, IF) => {
            this.parts.onPart(FF, cF, IF)
          },
          fileReady: FF => {
            this.parts.onReady(FF)
          },
          replayOpened: cF => {
            var IF;
            null === (IF = FF.onReplayOpened) || void 0 === IF || IF.call(FF, cF)
          },
          recorderEvent: FF => {
            var cF;
            switch (FF.what) {
              case kF.Fc.FileDiscarded:
                this.parts.onDiscarded(FF.save);
                break;
              case kF.Fc.SaveFailed:
                this.saveFailed(FF.kind);
                break;
              case kF.Fc.SaveBusy:
                if (null !== (cF = this.viewer) && void 0 !== cF && cF.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(FF);
                break;
              default:
                this.recorder.onEvent(FF)
            }
          }
        };
        this.sink = function(FF, cF) {
          return {
            onReplayEvent: AA(FF, cF)
          }
        }(KF, FF.buffer), this.recorderEvents = uA(KF)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var FF;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (FF = this.deps.loadViewer) && void 0 !== FF ? FF : bA)().catch((FF => {
          throw this.viewerChunk = null, FF
        })), this.viewerChunk.then((FF => (this.viewer ??= new FF.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var FF, cF;
            null === (FF = (cF = this.deps).onViewerChange) || void 0 === FF || FF.call(cF)
          }
        }), this.viewer))))
      }
      activated(FF) {
        this.recorder.activated(FF)
      }
      afterFrame(FF) {
        try {
          FF > 0 && this.recorder.mG()
        } finally {
          var cF;
          null === (cF = this.viewer) || void 0 === cF || cF.afterFrame()
        }
      }
      end() {
        var FF;
        null === (FF = this.viewer) || void 0 === FF || FF.end()
      }
      saveFailed(FF) {
        var cF;
        FF === kF.Sc.Edited ? null === (cF = this.viewer) || void 0 === cF || cF.saveFailed(!1) : this.recorder.failed(FF)
      }
    }
    var rA = IF(44058),
      GA = IF(44073),
      kA = IF(6519),
      QA = IF(44196);
    class YA {
      constructor(FF) {
        this.deps = FF, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(FF, cF) {
        if (!this.deps.live() || 0 === FF && 0 === cF) return;
        const IF = (0, OF.v)(0, performance.now()),
          KF = this.deps.dragScale();
        (0, QA.h)((() => {
          (0, OF.B)(kF.vb.MouseDown, 0, 0, 0, IF), (0, OF.B)(kF.vb.MouseMove, 0, FF * KF, cF * KF, 0), (0, OF.B)(kF.vb.MouseUp, 0, 0, 0, IF)
        }))
      }
      move(FF) {
        var cF, IF;
        this.analogue[0] = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.x) && void 0 !== cF ? cF : 0, this.analogue[1] = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.y) && void 0 !== IF ? IF : 0, this.send()
      }
      holdVertical(FF, cF) {
        const IF = "freeCamUp" === FF ? YF.ec.Up : YF.ec.Down;
        this.keys = cF ? this.keys | IF : this.keys & ~IF, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const FF = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== FF && !(0, YF.Me)(FF, 0, this.analogue, this.keys)
      }
    }
    var zA = IF(5376),
      BA = IF(1186),
      JA = IF(934),
      SA = IF(120),
      VA = IF(36373),
      tA = IF(1162),
      RA = IF(10878);

    function pA() {
      const FF = KF.c.get("clientEscMenuOptions"),
        cF = (0, BA.B)(FF);
      return {
        mouse: (0, SA.isMobile)() ? cF : FF.mouseSensitivity,
        touch: cF,
        fovPercent: (0, BA.p)(FF)
      }
    }

    function fA() {
      const FF = KF.c.get("clientEscMenuOptions"),
        cF = KF.c.get("isTouchScreen") ? (0, BA.B)(FF) : FF.mouseSensitivity,
        IF = pA().mouse;
      return IF > 0 ? cF / IF : 1
    }

    function MA(FF) {
      const cF = () => {
        FF.setSoundPrefs(KF.c.get("soundVolume"), KF.c.get("soundOnFromAd"))
      };
      let IF = null;
      const sF = () => {
        const {
          showFog: cF,
          enableLighting: sF,
          fogChunkDistance: AF,
          chunkFadeIn: uF
        } = KF.c.get("clientEscMenuOptions"), iF = {
          showFog: cF,
          lighting: sF,
          fogChunks: AF,
          chunkFade: uF,
          cellLight: (0, zA.h)("cellLight") ? (0, zA.h)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        IF && (0, kF.Zd)(IF) === (0, kF.Zd)(iF) && IF.fogChunks === AF || (IF = iF, FF.setEnvPrefs(IF))
      };
      let AF = null;
      const iF = () => {
        const cF = function() {
          const FF = KF.c.get("clientEscMenuOptions");
          return {
            nametagsHidden: KF.c.get("areNametagsHidden"),
            crouchToggle: FF.crouchIsToggle,
            bhopDisabled: FF.disableBunnyHopping,
            disableBobbing: FF.disableBobbing,
            hitFreezeOff: !FF.hitFreeze,
            hitFreezeFull: FF.hitFreezeFull,
            ezTowering: FF.ezTowering ? (0, JA.c)() : null,
            ezBridging: FF.ezBridging,
            showChunkBorders: FF.showChunkBorders,
            touchWalk: !(0, RA.e)(),
            edgeGuard: FF.touchEdgeGuard,
            edgeGuardLong: (0, tA.c)(),
            nametagCutDistance: (0, VA.f)()
          }
        }();
        (0, LF.Fe)(AF, cF) || (AF = cF, FF.setUiPrefs(cF))
      };
      let bF = null;
      const oF = () => {
        const cF = pA();
        (0, LF.Fe)(bF, cF) || (bF = cF, FF.setLookPrefs(cF))
      };
      cF(), sF(), iF(), oF();
      const rF = [(0, uF.o)("appManagerUpdated|soundVolume", cF), (0, uF.o)("appManagerUpdated|soundOnFromAd", cF), (0, uF.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        sF(), iF(), oF()
      })), (0, uF.o)(RA.b, iF), (0, uF.o)("appManagerUpdated|enabledDebugFeatures", sF), (0, uF.o)("appManagerUpdated|areNametagsHidden", iF), (0, uF.o)("appManagerUpdated|showDistantNametags", iF), (0, BA.D)(oF)];
      return () => {
        for (const FF of rF) FF()
      }
    }
    var eA = IF(44173),
      DA = IF(44182);
    var LA = (0, DA.e)("lend"),
      CA = (0, DA.e)("starting"),
      xA = (0, DA.e)("generation"),
      aA = (0, DA.e)("end");
    class qA {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, aA, {
          value: PA
        }), Object.defineProperty(this, LA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, CA, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, xA, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, eA.c)(this, LA)[LA] || (0, eA.c)(this, CA)[CA]
      }
      async start(FF) {
        if (this.active) return "busy";
        const cF = (0, eA.c)(this, xA)[xA];
        (0, eA.c)(this, CA)[CA] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, eA.c)(this, CA)[CA] = !1
        }
        if (cF !== (0, eA.c)(this, xA)[xA]) return "refused";
        const IF = this.deps.beginSave();
        if (!IF) return "refused";
        const KF = Number(BigInt.asUintN(32, FF)),
          sF = Number(BigInt.asUintN(32, FF >> 32n));
        let AF = "refused";
        return this.deps.recorderCall(((FF, cF) => {
          const uF = IF.editState,
            iF = FF.stage(uF.length);
          0 !== iF ? (new Uint8Array(cF.buffer, iF, uF.length).set(uF), FF.qbF(IF.headLen, KF, sF) && (AF = "sealing")) : AF = "tooLarge"
        }), !0), "sealing" !== AF ? (IF.end(), AF) : ((0, eA.c)(this, LA)[LA] = IF, "sealing")
      }
      beforeRecorderStep() {
        const FF = (0, eA.c)(this, LA)[LA];
        if (!FF) return null;
        let cF = -1,
          IF = 0;
        if (!this.deps.recorderCall((FF => {
            cF = FF.PbF(), cF > 0 && (IF = FF.TbF())
          }))) return (0, eA.c)(this, aA)[aA](FF, "stopped");
        if (cF < 0) return (0, eA.c)(this, aA)[aA](FF, "read");
        if (0 === cF) return null;
        const KF = FF.head(IF, cF);
        let sF = !1;
        if (KF && this.deps.recorderCall(((FF, IF) => {
            const AF = FF.stage(cF);
            0 !== AF && (new Uint8Array(IF.buffer, AF, cF).set(KF), sF = !0)
          }), !0), sF) return null;
        const AF = FF.givenUp();
        this.deps.recorderCall((FF => {
          FF.dbF()
        }));
        const uF = (0, eA.c)(this, aA)[aA](FF, AF ? "givenUp" : "stopped");
        return AF && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), uF
      }
      stop() {
        (0, eA.c)(this, xA)[xA]++;
        const FF = (0, eA.c)(this, LA)[LA];
        FF && (this.deps.recorderCall((FF => {
          FF.dbF()
        })), (0, eA.c)(this, aA)[aA](FF, "stopped"))
      }
    }

    function PA(FF, cF) {
      return (0, eA.c)(this, LA)[LA] = null, FF.end(), cF
    }

    function TA(FF, cF) {
      const IF = new Uint8Array(4),
        KF = new DataView(IF.buffer);
      return KF.setUint8(0, FF ? 1 : 0), KF.setUint16(2, Math.max(0, Math.min(65535, Math.round(cF))), !0), IF
    }

    function dA(FF, cF) {
      return FF > function(FF) {
        return 16777216 + 314572.8 * Math.max(0, FF)
      }(cF) + 33554432
    }
    let XA = null;

    function yA(FF) {
      return XA ??= async function(FF) {
        const cF = FF.loadInFlight();
        cF && await cF.catch((() => {}));
        if (FF.trapped()) return "trapped";
        if (FF.busy() || !dA(FF.memoryBytes(), FF.clipSeconds())) return "SG";
        FF.unload();
        let IF = !1;
        try {
          IF = await FF.load()
        } catch {
          IF = !1
        }
        if (!IF) return FF.trapped() ? "trapped" : FF.lY() ? "lY" : "failed";
        return "recycled"
      }(FF).finally((() => {
        XA = null
      })), XA
    }
    const lA = "Replay recording couldn't load, so try again.",
      HA = "Replay recording stopped working, so reload the page to record replays again.",
      OA = new Set([kF.Gc.ToggleRecording, kF.Gc.SaveClip]);
    var UA = (0, DA.e)("bindings"),
      hA = (0, DA.e)("module"),
      mA = (0, DA.e)("memory"),
      nA = (0, DA.e)("trapped"),
      ZA = (0, DA.e)("lY"),
      jA = (0, DA.e)("recycleDue"),
      NA = (0, DA.e)("loading"),
      wA = (0, DA.e)("generation"),
      EA = (0, DA.e)("viewDrawn"),
      gA = (0, DA.e)("clip"),
      WA = (0, DA.e)("session"),
      vA = (0, DA.e)("control"),
      Fu = (0, DA.e)("deferred"),
      cu = (0, DA.e)("coreU8"),
      Iu = (0, DA.e)("coreU32"),
      Ku = (0, DA.e)("moduleU8"),
      su = (0, DA.e)("edited"),
      Au = (0, DA.e)("sendSession"),
      uu = (0, DA.e)("checkNotInEvents"),
      iu = (0, DA.e)("clipping"),
      bu = (0, DA.e)("busy"),
      ou = (0, DA.e)("use"),
      ru = (0, DA.e)("ensureLoaded"),
      Gu = (0, DA.e)("loadOnce"),
      ku = (0, DA.e)("recycleAfterStep"),
      Qu = (0, DA.e)("settleRecycle"),
      Yu = (0, DA.e)("load"),
      zu = (0, DA.e)("attach"),
      Bu = (0, DA.e)("resendHeld"),
      Ju = (0, DA.e)("recycle"),
      Su = (0, DA.e)("send"),
      Vu = (0, DA.e)("unload"),
      tu = (0, DA.e)("dropModule"),
      Ru = (0, DA.e)("coreBytes"),
      pu = (0, DA.e)("coreWords"),
      fu = (0, DA.e)("moduleBytes"),
      Mu = (0, DA.e)("loadFailed"),
      eu = (0, DA.e)("call"),
      Du = (0, DA.e)("guard"),
      Lu = (0, DA.e)("trapOn");
    class Cu {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, Lu, {
          value: vu
        }), Object.defineProperty(this, Du, {
          value: Wu
        }), Object.defineProperty(this, eu, {
          value: gu
        }), Object.defineProperty(this, Mu, {
          value: Eu
        }), Object.defineProperty(this, fu, {
          value: wu
        }), Object.defineProperty(this, pu, {
          value: Nu
        }), Object.defineProperty(this, Ru, {
          value: ju
        }), Object.defineProperty(this, tu, {
          value: Zu
        }), Object.defineProperty(this, Vu, {
          value: nu
        }), Object.defineProperty(this, Su, {
          value: mu
        }), Object.defineProperty(this, Ju, {
          value: hu
        }), Object.defineProperty(this, Bu, {
          value: Uu
        }), Object.defineProperty(this, zu, {
          value: Ou
        }), Object.defineProperty(this, Yu, {
          value: Hu
        }), Object.defineProperty(this, Qu, {
          value: lu
        }), Object.defineProperty(this, ku, {
          value: yu
        }), Object.defineProperty(this, Gu, {
          value: Xu
        }), Object.defineProperty(this, ru, {
          value: du
        }), Object.defineProperty(this, ou, {
          value: Tu
        }), Object.defineProperty(this, bu, {
          value: Pu
        }), Object.defineProperty(this, iu, {
          value: qu
        }), Object.defineProperty(this, uu, {
          value: au
        }), Object.defineProperty(this, Au, {
          value: xu
        }), Object.defineProperty(this, UA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nA, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ZA, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, jA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, NA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wA, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, EA, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, gA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, WA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Iu, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ku, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, su, {
          writable: !0,
          value: void 0
        }), (0, eA.c)(this, su)[su] = new qA({
          ensureLoaded: () => (0, eA.c)(this, ru)[ru](),
          recorderCall: (FF, cF) => {
            cF && (0, eA.c)(this, uu)[uu]("an edited save's stage");
            const IF = (0, eA.c)(this, eu)[eu](((cF, IF) => (FF(cF, IF), !0)));
            return null !== IF && void 0 !== IF && IF
          },
          beginSave: FF.beginSave,
          givenUp: FF.givenUp
        })
      }
      get active() {
        return null !== (0, eA.c)(this, hA)[hA]
      }
      get trapped() {
        return (0, eA.c)(this, nA)[nA]
      }
      get loading() {
        return null !== (0, eA.c)(this, NA)[NA]
      }
      prefetch() {
        (0, eA.c)(this, ZA)[ZA] || (0, eA.c)(this, nA)[nA] || (0, eA.c)(this, hA)[hA] || (0, eA.c)(this, NA)[NA] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, eA.c)(this, EA)[EA] = !0, (0, eA.c)(this, iu)[iu]() && (0, eA.c)(this, ou)[ou]()
      }
      prefs(FF, cF) {
        (0, eA.c)(this, gA)[gA] = {
          on: FF,
          seconds: cF
        }, (0, eA.c)(this, Su)[Su](kF.Dc.Prefs, TA(FF, cF)), FF && (0, eA.c)(this, EA)[EA] && (0, eA.c)(this, ou)[ou]()
      }
      control(FF) {
        const cF = function(FF) {
          return new Uint8Array([FF, 0, 0, 0])
        }(FF);
        if (OA.has(FF)) {
          if (!(0, eA.c)(this, nA)[nA]) return (0, eA.c)(this, hA)[hA] ? void(0, eA.c)(this, Su)[Su](kF.Dc.Control, cF) : ((0, eA.c)(this, vA)[vA] = cF, void(0, eA.c)(this, ou)[ou]());
          this.deps.failed(HA)
        } else(0, eA.c)(this, ZA)[ZA] || this.deps.coreCommand(kF.Dc.Control, cF)
      }
      session(FF) {
        (0, eA.c)(this, WA)[WA] = FF, (0, eA.c)(this, Au)[Au](FF)
      }
      filePartDone(FF, cF) {
        (0, eA.c)(this, Su)[Su](kF.Dc.FilePartDone, function(FF, cF) {
          const IF = new Uint8Array(8),
            KF = new DataView(IF.buffer);
          return KF.setUint32(0, FF, !0), KF.setUint32(4, cF, !0), IF
        }(FF, cF))
      }
      fileDone(FF) {
        return (0, eA.c)(this, Su)[Su](kF.Dc.FileDone, function(FF) {
          const cF = new Uint8Array(4);
          return new DataView(cF.buffer).setUint32(0, FF, !0), cF
        }(FF)), (0, eA.c)(this, ku)[ku]()
      }
      saveEdited(FF) {
        return (0, eA.c)(this, uu)[uu]("saveEdited"), (0, eA.c)(this, su)[su].start(FF)
      }
      afterFrame() {
        if (!(0, eA.c)(this, hA)[hA]) return;
        "read" === (0, eA.c)(this, su)[su].beforeRecorderStep() && (0, eA.c)(this, ku)[ku]();
        const FF = (0, eA.c)(this, jA)[jA];
        (0, eA.c)(this, jA)[jA] = null;
        const cF = (0, eA.c)(this, hA)[hA],
          IF = (0, eA.c)(this, mA)[mA];
        if (!cF || !IF) return void(null === FF || void 0 === FF || FF.resolve((0, eA.c)(this, nA)[nA] ? "trapped" : "SG"));
        const {
          core: KF
        } = this.deps, sF = KF.MiF(2);
        let AF, uF, iF, bF, oF = 0,
          rF = 0;
        if (0 !== sF) {
          var GF, kF;
          const FF = (0, eA.c)(this, pu)[pu]();
          oF = null !== (GF = FF[sF >>> 2]) && void 0 !== GF ? GF : 0, rF = null !== (kF = FF[1 + (sF >>> 2)]) && void 0 !== kF ? kF : 0
        }
        try {
          if (rF > 0) {
            const FF = cF.feed(rF);
            0 !== FF && (0, eA.c)(this, fu)[fu](IF).set((0, eA.c)(this, Ru)[Ru]().subarray(oF, oF + rF), FF)
          }
          AF = cF.step(), uF = cF.lbF(), iF = cF.ObF(), bF = cF.UbF()
        } catch (QF) {
          if (!(0, eA.c)(this, Lu)[Lu](QF)) throw null === FF || void 0 === FF || FF.resolve("SG"), QF;
          return void(null === FF || void 0 === FF || FF.resolve("trapped"))
        }
        if (AF > 0) {
          const FF = KF.piF(2, AF);
          0 !== FF && (0, eA.c)(this, Ru)[Ru]().set((0, eA.c)(this, fu)[fu](IF).subarray(uF, uF + AF), FF)
        }
        if (iF > 0) {
          (0, eA.c)(this, Fu)[Fu] = [];
          try {
            this.deps.events(new Uint8Array(IF.buffer, bF, iF), IF)
          } catch (QF) {
            throw null === FF || void 0 === FF || FF.resolve("SG"), QF
          } finally {
            const FF = (0, eA.c)(this, Fu)[Fu];
            (0, eA.c)(this, Fu)[Fu] = null;
            for (const [cF, IF] of FF)(0, eA.c)(this, Su)[Su](cF, IF)
          }
        }
        if (!(0, eA.c)(this, iu)[iu]() && !(0, eA.c)(this, bu)[bu]()) return (0, eA.c)(this, Vu)[Vu](), void(null === FF || void 0 === FF || FF.resolve("SG"));
        null === FF || void 0 === FF || FF.resolve((0, eA.c)(this, Ju)[Ju]())
      }
      dispose() {
        (0, eA.c)(this, ZA)[ZA] = !0, (0, eA.c)(this, Vu)[Vu]()
      }
    }

    function xu(FF) {
      (0, eA.c)(this, Su)[Su](kF.Dc.Session, function(FF) {
        const cF = new TextEncoder,
          IF = cF.encode(FF.game).subarray(0, 65535),
          KF = cF.encode(FF.lobby).subarray(0, 65535),
          sF = new Uint8Array(22 + IF.length + 2 + KF.length),
          AF = new DataView(sF.buffer);
        AF.setFloat64(0, FF.unixMs, !0), AF.setBigUint64(8, BigInt.asUintN(64, FF.session), !0), AF.setUint8(16, FF.lobbyType);
        let uF = 20;
        for (const iF of [IF, KF]) AF.setUint16(uF, iF.length, !0), sF.set(iF, uF + 2), uF += 2 + iF.length;
        return sF
      }({
        ...FF,
        unixMs: this.deps.unixNow()
      }))
    }

    function au(FF) {
      false
    }

    function qu() {
      var FF, cF;
      return null !== (FF = null === (cF = (0, eA.c)(this, gA)[gA]) || void 0 === cF ? void 0 : cF.on) && void 0 !== FF && FF
    }

    function Pu() {
      const FF = (0, eA.c)(this, hA)[hA];
      let cF = !0;
      if (FF) try {
        cF = FF.busy()
      } catch (IF) {
        if (!(0, eA.c)(this, Lu)[Lu](IF)) throw IF
      }
      return cF || (0, eA.c)(this, su)[su].active
    }
    async function Tu() {
      !(0, eA.c)(this, ZA)[ZA] && this.deps.allowed() ? await (0, eA.c)(this, ru)[ru]() : (0, eA.c)(this, vA)[vA] = null
    }

    function du() {
      return (0, eA.c)(this, nA)[nA] || (0, eA.c)(this, ZA)[ZA] ? Promise.resolve(!1) : (0, eA.c)(this, hA)[hA] ? Promise.resolve(!0) : ((0, eA.c)(this, NA)[NA] ??= (0, eA.c)(this, Gu)[Gu](), (0, eA.c)(this, NA)[NA])
    }
    async function Xu() {
      let FF = !1;
      try {
        return FF = await (0, eA.c)(this, Yu)[Yu](), FF
      } finally {
        FF || ((0, eA.c)(this, vA)[vA] = null), (0, eA.c)(this, NA)[NA] = null
      }
    }

    function yu() {
      if (!(0, eA.c)(this, hA)[hA]) return Promise.resolve((0, eA.c)(this, nA)[nA] ? "trapped" : "SG");
      if (!(0, eA.c)(this, jA)[jA]) {
        let FF = () => {};
        const cF = new Promise((cF => {
          FF = cF
        }));
        (0, eA.c)(this, jA)[jA] = {
          promise: cF,
          resolve: FF
        }
      }
      return (0, eA.c)(this, jA)[jA].promise
    }

    function lu(FF) {
      const cF = (0, eA.c)(this, jA)[jA];
      (0, eA.c)(this, jA)[jA] = null, null === cF || void 0 === cF || cF.resolve(FF)
    }
    async function Hu() {
      let FF = (0, eA.c)(this, UA)[UA];
      if (!FF) {
        const cF = (0, eA.c)(this, wA)[wA];
        try {
          FF = await this.deps.load()
        } catch (IF) {
          return cF === (0, eA.c)(this, wA)[wA] && await (0, eA.c)(this, Mu)[Mu](IF), !1
        }
        if (cF !== (0, eA.c)(this, wA)[wA]) return this.deps.unload(), !1;
        const KF = FF,
          sF = (0, eA.c)(this, Du)[Du]((() => KF.qiF()));
        if (void 0 === sF) return !1;
        const AF = this.deps.core.PiF();
        if (sF !== AF) return await (0, eA.c)(this, Mu)[Mu](new Error(`recorder port version ${sF}, the core's ${AF}`)), !1;
        (0, eA.c)(this, UA)[UA] = FF
      }
      const cF = FF;
      try {
        if (!(0, eA.c)(this, Du)[Du]((() => ((0, eA.c)(this, hA)[hA] = new cF.hbF, (0, eA.c)(this, mA)[mA] = cF.XbF(), !0)))) return !1;
        (0, eA.c)(this, Bu)[Bu]();
        const FF = (0, eA.c)(this, vA)[vA];
        return (0, eA.c)(this, vA)[vA] = null, FF && (0, eA.c)(this, Su)[Su](kF.Dc.Control, FF), (0, eA.c)(this, zu)[zu]()
      } catch (IF) {
        return (0, eA.c)(this, Vu)[Vu](), await (0, eA.c)(this, Mu)[Mu](IF), !1
      }
    }

    function Ou() {
      return this.deps.core.fiF(0), 1 === this.deps.core.fiF(1) || ((0, eA.c)(this, Vu)[Vu](), this.deps.failed(lA), !1)
    }

    function Uu() {
      (0, eA.c)(this, gA)[gA] && (0, eA.c)(this, Su)[Su](kF.Dc.Prefs, TA((0, eA.c)(this, gA)[gA].on, (0, eA.c)(this, gA)[gA].seconds)), (0, eA.c)(this, WA)[WA] && (0, eA.c)(this, Au)[Au]((0, eA.c)(this, WA)[WA])
    }

    function hu() {
      return yA({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var FF, cF;
          return null !== (FF = null === (cF = (0, eA.c)(this, gA)[gA]) || void 0 === cF ? void 0 : cF.seconds) && void 0 !== FF ? FF : 0
        },
        trapped: () => (0, eA.c)(this, nA)[nA],
        busy: () => (0, eA.c)(this, bu)[bu](),
        loadInFlight: () => (0, eA.c)(this, NA)[NA],
        lY: () => (0, eA.c)(this, ZA)[ZA],
        unload: () => {
          (0, eA.c)(this, Vu)[Vu]()
        },
        load: () => (0, eA.c)(this, ru)[ru]()
      })
    }

    function mu(FF, cF) {
      (0, eA.c)(this, Fu)[Fu] ? (0, eA.c)(this, Fu)[Fu].push([FF, cF]): (0, eA.c)(this, eu)[eu](((IF, KF) => {
        const sF = IF.ybF(cF.length);
        0 !== sF && (new Uint8Array(KF.buffer, sF, cF.length).set(cF), IF.command(FF, cF.length))
      }))
    }

    function nu() {
      (0, eA.c)(this, wA)[wA]++, (0, eA.c)(this, Qu)[Qu]("SG"), (0, eA.c)(this, su)[su].stop(), this.deps.core.fiF(0), (0, eA.c)(this, tu)[tu](), (0, eA.c)(this, nA)[nA] || ((0, eA.c)(this, UA)[UA] = null, this.deps.unload())
    }

    function Zu() {
      (0, eA.c)(this, eu)[eu]((FF => {
        FF.free()
      })), (0, eA.c)(this, hA)[hA] = null, (0, eA.c)(this, mA)[mA] = null, (0, eA.c)(this, Ku)[Ku] = null
    }

    function ju() {
      var FF;
      const cF = this.deps.coreBuffer();
      return (null === (FF = (0, eA.c)(this, cu)[cu]) || void 0 === FF ? void 0 : FF.buffer) !== cF && ((0, eA.c)(this, cu)[cu] = new Uint8Array(cF)), (0, eA.c)(this, cu)[cu]
    }

    function Nu() {
      var FF;
      const cF = this.deps.coreBuffer();
      return (null === (FF = (0, eA.c)(this, Iu)[Iu]) || void 0 === FF ? void 0 : FF.buffer) !== cF && ((0, eA.c)(this, Iu)[Iu] = new Uint32Array(cF, 0, cF.byteLength >>> 2)), (0, eA.c)(this, Iu)[Iu]
    }

    function wu(FF) {
      var cF;
      const IF = FF.buffer;
      return (null === (cF = (0, eA.c)(this, Ku)[Ku]) || void 0 === cF ? void 0 : cF.buffer) !== IF && ((0, eA.c)(this, Ku)[Ku] = new Uint8Array(IF)), (0, eA.c)(this, Ku)[Ku]
    }
    async function Eu(FF) {
      await this.deps.staleOr(FF, (() => {
        this.deps.failed(lA)
      }))
    }

    function gu(FF) {
      const cF = (0, eA.c)(this, hA)[hA],
        IF = (0, eA.c)(this, mA)[mA];
      if (cF && IF) return (0, eA.c)(this, Du)[Du]((() => FF(cF, IF)))
    }

    function Wu(FF) {
      if (!(0, eA.c)(this, nA)[nA]) try {
        return FF()
      } catch (cF) {
        if (!(0, eA.c)(this, Lu)[Lu](cF)) throw cF;
        return
      }
    }

    function vu(FF) {
      return FF instanceof WebAssembly.RuntimeError && ((0, eA.c)(this, nA)[nA] = !0, (0, eA.c)(this, hA)[hA] = null, (0, eA.c)(this, mA)[mA] = null, (0, eA.c)(this, Ku)[Ku] = null, (0, eA.c)(this, UA)[UA] = null, (0, eA.c)(this, vA)[vA] = null, (0, eA.c)(this, Qu)[Qu]("trapped"), this.deps.core.fiF(0), (0, eA.c)(this, su)[su].stop(), this.deps.crash(this.deps.markTrapped(FF)), this.deps.failed(HA), !0)
    }
    var Fi = IF(41699);
    const ci = new Map([
      ["skyblock", () => IF.e(66).then((() => IF(41696)))]
    ]);

    function Ii(FF) {
      const cF = ci.get(FF);
      return cF ? cF().then((() => {
        const cF = (0, Fi.c)(FF);
        if (!cF) throw new Error(`${FF}'s replay hook module registered no hook`);
        return cF
      })) : null
    }
    class Ki {
      constructor(FF) {
        this.deps = FF, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(FF) {
        if (this.pending.clear(), FF === this.game && null !== this.hook) return void(this.all = !0);
        const cF = ++this.generation;
        this.game = FF, this.hook = null, this.all = !1;
        const IF = this.deps.loadHook(FF);
        null === IF || void 0 === IF || IF.then((FF => {
          cF === this.generation && (this.hook = FF, this.all = !0)
        }), (FF => {
          cF === this.generation && this.deps.onError(FF)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(FF) {
        null === this.hook || this.all || this.pending.set(FF, !0)
      }
      entityInfoChanged(FF) {
        null === this.hook || this.all || this.pending.has(FF) || this.pending.set(FF, !1)
      }
      flush(FF) {
        const {
          hook: cF
        } = this;
        if (null === cF || !FF || !this.all && 0 === this.pending.size) return;
        const IF = this.deps.cmd();
        if (null === IF) return;
        const {
          api: KF
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: FF,
            count: cF
          } = KK(KF, this.ids);
          this.ids = FF;
          for (let IF = 0; IF < cF; IF++) this.pending.set(FF[IF], !0)
        }
        const sF = this.ids = sK(this.ids, this.pending.size);
        let AF = 0;
        for (const oF of this.pending.keys()) sF[AF++] = oF;
        const uF = [],
          iF = AK(KF, sF, AF, ((FF, cF) => {
            null !== cF && uF.push({
              serverId: FF,
              info: cF,
              spawned: !0 === this.pending.get(FF)
            })
          }));
        if (iF) {
          this.pending.clear();
          for (const {
              serverId: FF,
              info: KF,
              spawned: sF
            }
            of uF) try {
            cF(KF, {
              setFacingTolerance: cF => {
                null === cF && sF || eI(IF, FF, cF) || this.pending.set(FF, sF)
              }
            })
          } catch (bF) {
            this.deps.onError(bF)
          }
        }
      }
    }
    var si = (0, DA.e)("bindings"),
      Ai = (0, DA.e)("module"),
      ui = (0, DA.e)("memory"),
      ii = (0, DA.e)("trapped"),
      bi = (0, DA.e)("generation"),
      oi = (0, DA.e)("loading"),
      ri = (0, DA.e)("lend"),
      Gi = (0, DA.e)("givenUp"),
      ki = (0, DA.e)("afterSave"),
      Qi = (0, DA.e)("opens"),
      Yi = (0, DA.e)("saveAskedAt"),
      zi = (0, DA.e)("unload"),
      Bi = (0, DA.e)("dropModule"),
      Ji = (0, DA.e)("loadFailed"),
      Si = (0, DA.e)("saveReadsBody"),
      Vi = (0, DA.e)("command"),
      ti = (0, DA.e)("call"),
      Ri = (0, DA.e)("guard"),
      fi = (0, DA.e)("trapOn");
    class Mi {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, fi, {
          value: Pi
        }), Object.defineProperty(this, Ri, {
          value: qi
        }), Object.defineProperty(this, ti, {
          value: ai
        }), Object.defineProperty(this, Vi, {
          value: xi
        }), Object.defineProperty(this, Si, {
          get: Ci,
          set: void 0
        }), Object.defineProperty(this, Ji, {
          value: Li
        }), Object.defineProperty(this, Bi, {
          value: Di
        }), Object.defineProperty(this, zi, {
          value: ei
        }), Object.defineProperty(this, si, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ai, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ui, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ii, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, bi, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, oi, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ri, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Gi, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ki, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Qi, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Yi, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, eA.c)(this, Ai)[Ai] && null === (0, eA.c)(this, ki)[ki]
      }
      async open(FF, cF) {
        if ((0, eA.c)(this, ii)[ii]) return kF.Oc.ModuleTrap;
        let IF = (0, eA.c)(this, si)[si];
        if (!IF) {
          const FF = (0, eA.c)(this, bi)[bi];
          (0, eA.c)(this, oi)[oi]++;
          try {
            IF = await this.deps.load()
          } catch (sF) {
            return (0, eA.c)(this, oi)[oi]--, FF !== (0, eA.c)(this, bi)[bi] ? "stopped" : (0, eA.c)(this, Ji)[Ji](sF, cF)
          }
          if ((0, eA.c)(this, oi)[oi]--, FF !== (0, eA.c)(this, bi)[bi]) return (0, eA.c)(this, si)[si] || 0 !== (0, eA.c)(this, oi)[oi] || (0, eA.c)(this, ii)[ii] || this.deps.unload(), "stopped";
          if ((0, eA.c)(this, ii)[ii]) return kF.Oc.ModuleTrap;
          const KF = IF.qiF(),
            AF = this.deps.core.PiF();
          if (KF !== AF) return (0, eA.c)(this, Ji)[Ji](new Error(`replay port version ${KF}, the core's ${AF}`), cF);
          (0, eA.c)(this, si)[si] = IF
        }
        if (!(0, eA.c)(this, Ai)[Ai]) {
          const FF = IF;
          if (!(0, eA.c)(this, Ri)[Ri]((() => {
              (0, eA.c)(this, Ai)[Ai] = new FF.mbF, (0, eA.c)(this, ui)[ui] = FF.nbF()
            }))) return kF.Oc.ModuleTrap
        }
        let KF = !1;
        return (0, eA.c)(this, ti)[ti](((cF, IF) => {
          null !== (0, eA.c)(this, ki)[ki] && cF.step(0, 0);
          const sF = cF.stage(FF.length);
          0 !== sF && (new Uint8Array(IF.buffer, sF, FF.length).set(FF), cF.open(), (0, eA.c)(this, Gi)[Gi] = (0, eA.c)(this, ri)[ri], (0, eA.c)(this, ki)[ki] = null, (0, eA.c)(this, Qi)[Qi]++, KF = !0)
        })) ? KF ? "opening" : kF.Oc.TooLarge : kF.Oc.ModuleTrap
      }
      beforeFrame(FF) {
        const cF = (0, eA.c)(this, Ai)[Ai],
          IF = (0, eA.c)(this, ui)[ui];
        if (!cF || !IF || null !== (0, eA.c)(this, ki)[ki]) return;
        const {
          core: KF
        } = this.deps, sF = KF.xiF(FF);
        if (sF < 0) return;
        const AF = Math.floor(sF);
        let uF, iF;
        try {
          uF = cF.step(AF, sF - AF), iF = cF.lbF()
        } catch (oF) {
          return void(0, eA.c)(this, fi)[fi](oF)
        }
        const bF = KF.piF(1, uF);
        if (0 === bF) {
          const FF = (0, eA.c)(this, ti)[ti]((FF => {
            FF.close()
          }));
          if (!FF) return;
          return (0, eA.c)(this, Si)[Si] ? (0, eA.c)(this, ki)[ki] = "drop" : (0, eA.c)(this, Bi)[Bi](), void KF.CiF(kF.Oc.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), bF, uF).set(new Uint8Array(IF.buffer, iF, uF))
      }
      play() {
        (0, eA.c)(this, Vi)[Vi]((FF => {
          FF.play()
        }))
      }
      pause() {
        (0, eA.c)(this, Vi)[Vi]((FF => {
          FF.pause()
        }))
      }
      seek(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, eA.c)(this, Vi)[Vi]((IF => {
          IF.seek(FF, cF)
        }))
      }
      setMark(FF, cF) {
        return (0, eA.c)(this, Vi)[Vi]((IF => {
          IF.ZbF(FF, cF)
        }))
      }
      addKeyframe(FF, cF) {
        return (0, eA.c)(this, Vi)[Vi]((IF => {
          IF.jbF(FF[0], FF[1], FF[2], cF[0], cF[1], cF[2])
        }))
      }
      setKeyframe(FF, cF) {
        return (0, eA.c)(this, Vi)[Vi]((IF => {
          IF.NbF(FF, cF)
        }))
      }
      moveKeyframe(FF, cF) {
        return (0, eA.c)(this, Vi)[Vi]((IF => {
          IF.wbF(FF, cF)
        }))
      }
      deleteKeyframes(FF, cF) {
        return (0, eA.c)(this, Vi)[Vi]((IF => {
          IF.EbF(FF, cF)
        }))
      }
      crop(FF, cF) {
        return null === (0, eA.c)(this, ri)[ri] && (0, eA.c)(this, Vi)[Vi]((IF => {
          IF.crop(FF, cF)
        }))
      }
      beginSave() {
        const FF = (0, eA.c)(this, Yi)[Yi];
        if ((0, eA.c)(this, Yi)[Yi] = null, null !== FF && FF !== (0, eA.c)(this, Qi)[Qi]) return null;
        let cF = 0,
          IF = null;
        if ((0, eA.c)(this, ti)[ti](((FF, KF) => {
            cF = FF.save(), 0 !== cF && (IF = new Uint8Array(KF.buffer, FF.gbF(), FF.WbF()).slice())
          })), 0 === cF || !IF) return null;
        const KF = {
          headLen: cF,
          editState: IF,
          givenUp: () => (0, eA.c)(this, Gi)[Gi] === KF,
          head: (FF, cF) => {
            if ((0, eA.c)(this, ri)[ri] !== KF || !(0, eA.c)(this, Si)[Si]) return null;
            let IF = null;
            return (0, eA.c)(this, ti)[ti](((KF, sF) => {
              const AF = KF.vbF();
              0 !== AF && FF >= 0 && cF >= 0 && FF + cF <= AF && (IF = new Uint8Array(sF.buffer, KF.FoF() + FF, cF))
            })), IF
          },
          end: () => {
            if ((0, eA.c)(this, ri)[ri] !== KF) return;
            (0, eA.c)(this, ri)[ri] = null, (0, eA.c)(this, Gi)[Gi] = null, (0, eA.c)(this, ti)[ti]((FF => {
              FF.coF()
            }));
            const FF = (0, eA.c)(this, ki)[ki];
            (0, eA.c)(this, ki)[ki] = null, "unload" === FF ? (0, eA.c)(this, zi)[zi]() : "drop" === FF && (0, eA.c)(this, Bi)[Bi]()
          }
        };
        return (0, eA.c)(this, ri)[ri] = KF, KF
      }
      askSave() {
        (0, eA.c)(this, Yi)[Yi] = (0, eA.c)(this, Qi)[Qi]
      }
      setSpeed(FF) {
        (0, eA.c)(this, Vi)[Vi]((cF => {
          cF.IoF(FF)
        }))
      }
      setCameraMode(FF) {
        (0, eA.c)(this, Vi)[Vi]((cF => {
          cF.KoF(FF)
        }))
      }
      close() {
        (0, eA.c)(this, Vi)[Vi]((FF => {
          FF.close()
        }))
      }
      stop() {
        (0, eA.c)(this, bi)[bi]++, (0, eA.c)(this, Si)[Si] && ((0, eA.c)(this, ti)[ti]((FF => {
          FF.close()
        })), (0, eA.c)(this, Ai)[Ai]) ? (0, eA.c)(this, ki)[ki] = "unload" : (0, eA.c)(this, zi)[zi]()
      }
    }

    function ei() {
      (0, eA.c)(this, Bi)[Bi](), (0, eA.c)(this, ii)[ii] || ((0, eA.c)(this, si)[si] = null, this.deps.unload())
    }

    function Di() {
      (0, eA.c)(this, ti)[ti]((FF => {
        FF.free()
      })), (0, eA.c)(this, Ai)[Ai] = null, (0, eA.c)(this, ui)[ui] = null
    }
    async function Li(FF, cF) {
      return await this.deps.staleOr(FF, (() => {}), {
        beforeReload: cF
      }) ? "reloading" : kF.Oc.ModuleLoad
    }

    function Ci() {
      return null !== (0, eA.c)(this, ri)[ri] && (0, eA.c)(this, Gi)[Gi] !== (0, eA.c)(this, ri)[ri]
    }

    function xi(FF) {
      return null === (0, eA.c)(this, ki)[ki] && (0, eA.c)(this, ti)[ti](FF)
    }

    function ai(FF) {
      const cF = (0, eA.c)(this, Ai)[Ai],
        IF = (0, eA.c)(this, ui)[ui];
      return !(!cF || !IF) && (0, eA.c)(this, Ri)[Ri]((() => {
        FF(cF, IF)
      }))
    }

    function qi(FF) {
      if ((0, eA.c)(this, ii)[ii]) return !1;
      try {
        return FF(), !0
      } catch (cF) {
        return (0, eA.c)(this, fi)[fi](cF), !1
      }
    }

    function Pi(FF) {
      if (!(FF instanceof WebAssembly.RuntimeError)) throw FF;
      (0, eA.c)(this, ii)[ii] = !0, (0, eA.c)(this, Ai)[Ai] = null, (0, eA.c)(this, ui)[ui] = null, (0, eA.c)(this, si)[si] = null, this.deps.crash(this.deps.markTrapped(FF)), this.deps.core.CiF(kF.Oc.ModuleTrap)
    }
    var Ti = IF(8277),
      di = IF(44271);
    const Xi = "[bloxd-wasm-client]";
    const yi = String(cA);

    function li(FF) {
      return null === FF || FF === yi ? void 0 : FF
    }

    function Hi(FF) {
      var cF, IF, KF, sF, AF, iF, bF;
      switch (FF.what) {
        case kF.Yc.FlyingText: {
          let cF;
          try {
            cF = JSON.parse(FF.contentJson)
          } catch (oF) {
            return void console.warn(`${Xi} a replay's flying text isn't JSON`, oF)
          }
          uF.k.YG("forceFlyingMiddleMessage", {
            content: cF,
            eF: FF.eF,
            angle: FF.angle,
            DF: FF.DF
          });
          break
        }
        case kF.Yc.PlayerKilled:
          (0, di.i)({
            kind: "killed",
            body: {
              deadEId: null !== (cF = li(FF.dead)) && void 0 !== cF ? cF : "",
              killerEId: li(FF.killer),
              withItem: null !== (IF = FF.withItem) && void 0 !== IF ? IF : "",
              killstreak: FF.killstreak
            }
          });
          break;
        case kF.Yc.Killfeed:
          (0, di.i)({
            kind: "custom",
            body: {
              killer: {
                eId: li(FF.killerId),
                name: null !== (KF = FF.killerName) && void 0 !== KF ? KF : void 0,
                colour: null !== (sF = FF.killerColour) && void 0 !== sF ? sF : void 0
              },
              victim: {
                eId: li(FF.victimId),
                name: null !== (AF = FF.victimName) && void 0 !== AF ? AF : void 0,
                colour: null !== (iF = FF.victimColour) && void 0 !== iF ? iF : void 0
              },
              withItem: null !== (bF = FF.withItem) && void 0 !== bF ? bF : ""
            }
          })
      }
    }
    const Oi = "[bloxd-wasm-client]";

    function Ui(FF) {
      if (void 0 === FF || null === FF || "" === FF) return null;
      const cF = Number(FF);
      return Number.isInteger(cF) && cF > cA && cF <= 2147483647 ? cF : null
    }

    function mi(FF) {
      return {
        id: Ui(FF.eId),
        name: "string" === typeof FF.name ? FF.name : null,
        colour: "string" === typeof FF.colour ? FF.colour : null
      }
    }

    function ni(FF) {
      const cF = (0, GA.l)(GK.sc.PlayerKilled, (cF => {
          var IF, KF;
          const sF = (0, rA.i)(cF);
          if (!(0, rA.d)(sF)) return;
          const {
            deadEId: AF,
            killerEId: uF,
            withItem: iF,
            killstreak: bF
          } = sF;
          FF.recordPlayerKilled(null !== (IF = Ui(AF)) && void 0 !== IF ? IF : cA, null !== (KF = Ui(uF)) && void 0 !== KF ? KF : cA, "number" === typeof bF ? bF : 0, "string" === typeof iF ? iF : "")
        })),
        IF = (0, GA.l)(GK.sc.CustomKillfeed, (cF => {
          const IF = (0, rA.i)(cF);
          if (!(0, rA.d)(IF) || !(0, rA.d)(IF.killer) || !(0, rA.d)(IF.victim)) return;
          const {
            killer: KF,
            victim: sF,
            withItem: AF
          } = IF;
          FF.recordKillfeed(mi(KF), mi(sF), "string" === typeof AF ? AF : null)
        }));
      return () => {
        cF(), IF()
      }
    }

    function Zi(FF) {
      let cF = null;
      const IF = () => {
        const {
          enableClipping: IF,
          clipDurationSeconds: sF
        } = KF.c.get("clientEscMenuOptions"), AF = `${IF}:${sF}`;
        AF !== cF && (cF = AF, FF.recorder.setPrefs(IF, sF))
      };
      return IF(), (0, uF.o)("appManagerUpdated|clientEscMenuOptions", IF)
    }
    const ji = "replayModule",
      Ni = "recorderModule",
      wi = 64 << 20;

    function Ei(FF, cF, IF) {
      return function() {
        return FF.isStopped ? IF : cF(...arguments)
      }
    }
    const gi = {
      open: () => Promise.reject(new Error(ns.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Wi() {
      return IF.e(84).then((() => IF(67053)))
    }

    function vi(FF) {
      (0, ns.j)({
        text: FF,
        type: "Error"
      })
    }
    class Fb {
      constructor(FF) {
        this.deps = FF, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: cF,
          api: KF,
          core: sF
        } = FF, AF = () => FF.memory().buffer, uF = () => cF.isStopped ? null : cF.rings.cmd, iF = Ei(cF, ((FF, cF) => sF.piF(FF, cF)), 0), bF = () => sF.PiF();
        let oF = null;
        this.replay = new Mi({
          core: {
            xiF: Ei(cF, (FF => sF.xiF(FF)), -1),
            piF: iF,
            PiF: bF,
            CiF: Ei(cF, (FF => {
              sF.CiF(FF)
            }), void 0)
          },
          coreBuffer: AF,
          load: async () => (oF = await IF.e(85).then((() => IF(67062))), oF.loadReplayModule()),
          unload: () => {
            var FF;
            null === (FF = oF) || void 0 === FF || FF.unloadReplayModule()
          },
          markTrapped: FF => oF ? oF.markReplayTrapped(FF) : new Error(String(FF)),
          staleOr: (cF, IF, KF) => FF.staleOr(ji, cF, IF, KF),
          crash: cF => {
            FF.reportFault(ji, cF)
          }
        });
        let rF = null;
        this.recorder = new Cu({
          core: {
            fiF: Ei(cF, (FF => sF.fiF(FF)), 0),
            MiF: Ei(cF, (FF => sF.MiF(FF)), 0),
            piF: iF,
            PiF: bF
          },
          coreCommand: (FF, cF) => {
            var IF, KF;
            return null !== (IF = null === (KF = uF()) || void 0 === KF ? void 0 : KF.writeCmd(FF, 0, cF)) && void 0 !== IF && IF
          },
          coreBuffer: AF,
          load: async () => (rF = await Wi(), rF.loadRecorderModule()),
          prefetch: () => {
            Wi().then((FF => FF.prefetchRecorderModule())).catch((FF => {
              console.warn(`${Oi} the recorder module didn't prefetch, so a save loads it:`, FF)
            }))
          },
          unload: () => {
            var FF;
            null === (FF = rF) || void 0 === FF || FF.unloadRecorderModule()
          },
          markTrapped: FF => rF ? rF.markRecorderTrapped(FF) : new Error(String(FF)),
          memoryBytes: () => {
            var FF, cF;
            return null !== (FF = null === (cF = rF) || void 0 === cF ? void 0 : cF.recorderMemoryBytes()) && void 0 !== FF ? FF : 0
          },
          staleOr: (cF, IF) => FF.staleOr(Ni, cF, IF),
          crash: cF => {
            FF.reportFault(Ni, cF)
          },
          allowed: () => !0 === FF.options.get("canRecordReplays"),
          failed: FF => {
            this.runtime.recorder.stopped(), vi(FF)
          },
          events: (FF, cF) => {
            this.runtime.recorderEvents(FF, cF)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: vi,
          unixNow: () => Date.now()
        });
        const GF = new FA({
          core: {
            wiF: Ei(cF, (FF => sF.wiF(FF)), 0),
            DiF: Ei(cF, (() => {
              sF.DiF()
            }), void 0),
            zJ: Ei(cF, (() => sF.zJ()), 0),
            aiF: Ei(cF, (() => sF.aiF()), 0)
          },
          buffer: AF,
          apiView: () => KF.apiView,
          cmd: uF,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Ki({
          api: KF,
          cmd: uF,
          loadHook: Ii,
          onError: FF => {
            console.warn(`${Oi} the recorded game's replay hooks:`, FF)
          }
        });
        const kF = new oA({
          client: GF,
          buffer: AF,
          setHoldDraws: FF => {
            cF.setHoldDraws(FF)
          },
          notify: ns.j,
          onRecorderState: () => {
            var FF;
            null === (FF = (0, Ns.f)()) || void 0 === FF || FF.recorderChanged()
          },
          onViewerChange: () => {
            var FF;
            null === (FF = (0, Ns.f)()) || void 0 === FF || FF.viewerChanged()
          },
          onReplayOption: cF => {
            ! function(FF, cF) {
              var IF, KF;
              const sF = GK.Gb[cF.key];
              if (void 0 === sF) return;
              let AF = null !== (IF = cF.value) && void 0 !== IF ? IF : JSON.parse(JSON.stringify(null !== (KF = Ti.b[sF]) && void 0 !== KF ? KF : null));
              if (null !== cF.value && cF.key < GK.$b.Environment && "string" === typeof AF) try {
                AF = JSON.parse(AF)
              } catch (uF) {
                return void console.warn(`${Xi} a replay's ${sF} isn't JSON`, uF)
              }
              FF.applyNewClientOptions({
                [sF]: AF
              })
            }(FF.options, cF)
          },
          onReplayUiEvent: Hi,
          onReplayOpened: cF => {
            this.entityHooks.opened((0, LF.hc)(cF)), FF.replayShaderPack(cF)
          },
          meshPending: () => {
            var FF, IF;
            return null !== (FF = null === (IF = cF.lastHeader) || void 0 === IF ? void 0 : IF.renderPending) && void 0 !== FF ? FF : 0
          },
          viewerOpen: Zs.e,
          download: FF => {
            (0, hs.i)(FF)
          },
          canDownload: hs.h
        });
        this.runtime = kF, KF.replay = kF.sink, (0, Ns.s)(kF);
        const QF = new YA({
          live: () => {
            var FF;
            return !cF.isStopped && !0 === (null === (FF = kF.currentViewer) || void 0 === FF ? void 0 : FF.inPlayback)
          },
          cmd: uF,
          dragScale: fA
        });
        this.freecam = QF, (0, Ns.r)(QF), this.recordedOptions = function(FF, cF) {
          const IF = GK.Gb,
            KF = IF.map(((IF, KF) => cF.subscribe(IF, (cF => {
              FF.setOption(KF, cF)
            }))));
          return {
            sendAll() {
              FF.setAllOptions(IF.map((FF => cF.get(FF))))
            },
            stop() {
              for (const FF of KF) FF()
            }
          }
        }(kF.recorder, FF.options), this.stops = [(0, RK.m)((FF => {
          QF.flush();
          try {
            this.replay.beforeFrame(FF)
          } catch (cF) {
            this.deps.reportFault("replayFrame", cF)
          }
        })), (0, RK.B)(((FF, cF) => {
          try {
            this.recorder.afterFrame(), cF && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (IF) {
            this.deps.reportFault("recorderFrame", IF)
          }
          try {
            kF.afterFrame(FF)
          } catch (IF) {
            this.deps.reportFault("replayRuntime", IF)
          }
        })), Zi(kF), () => {
          this.recordedOptions.stop()
        }, ni(kF.recorder), (0, kA.k)((FF => {
          let {
            action: cF,
            down: IF
          } = FF;
          var KF;
          IF && (null === (KF = (0, Ns.f)()) || void 0 === KF || KF.keyDown(cF))
        }))];
        const YF = () => {
          const FF = kF.currentViewer;
          return !0 === (null === FF || void 0 === FF ? void 0 : FF.isOpen) ? FF : null
        };
        (0, ms.e)({
          open: (FF, cF) => this.open(FF, cF),
          replayKey: () => {
            var FF, cF;
            return null !== (FF = null === (cF = YF()) || void 0 === cF ? void 0 : cF.id) && void 0 !== FF ? FF : null
          },
          maxBytes: wi,
          saveRefusal: () => {
            var FF, cF;
            return null !== (FF = null === (cF = YF()) || void 0 === cF ? void 0 : cF.saveRefusal) && void 0 !== FF ? FF : null
          },
          encode: () => {
            var FF, cF;
            return null !== (FF = null === (cF = YF()) || void 0 === cF ? void 0 : cF.save()) && void 0 !== FF ? FF : Promise.resolve(null)
          },
          fileHandle: () => {
            var FF, cF;
            return null !== (FF = null === (cF = kF.currentViewer) || void 0 === cF ? void 0 : cF.fileHandle) && void 0 !== FF ? FF : null
          },
          markSaved: (FF, cF) => {
            var IF;
            null === (IF = kF.currentViewer) || void 0 === IF || IF.markSaved(FF, cF)
          }
        })
      }
      netEvent(FF) {
        if ("connection" === FF.type)
          if (FF.phase === kF.E.Activated) {
            this.activeConn = FF.conn;
            const cF = this.deps.sessionInfo(FF.conn);
            null !== cF && (this.runtime.activated({
              lobbyType: (0, CF.v)(cF.lobbyName),
              gameNameWithVariation: cF.gameNameWithVariation,
              lobbyName: cF.lobbyName
            }), this.recordedOptions.sendAll())
          } else FF.phase !== kF.E.Left && FF.phase !== kF.E.Closed || FF.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const FF of this.stops) FF();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Ns.k)() === this.runtime && (0, Ns.s)(null), (0, Ns.j)() === this.freecam && (0, Ns.r)(null), (0, ms.e)(gi), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(FF, cF) {
        const {
          running: IF
        } = this.deps;
        if (IF.isStopped) throw new Error(ns.b.coreStopped.text);
        if (FF.byteLength > wi) throw new Error(ns.b.cantOpen.text);
        let KF;
        try {
          KF = await async function(FF) {
            const cF = await FF.loadViewer();
            return cF.inPlayback || (0, RK.L)().leaveGame(null), cF
          }(this.runtime)
        } catch (sF) {
          throw console.warn(`${Oi} the replay viewer didn't load`, sF), new Error(ns.b.viewerLoadFailed.text)
        }
        if (IF.isStopped) throw new Error(ns.b.coreStopped.text);
        await KF.open(FF, cF)
      }
    }
    var cb = IF(38807),
      Ib = IF(38910),
      Kb = IF(44213),
      sb = IF(44241),
      Ab = IF(2729);
    const ub = [1e3, 3e3, 9e3];
    class ib {
      constructor(FF) {
        this.host = FF, this.sets = new Map, this.table = [], this.generation = 0, this.lY = !1
      }
      onEvent(FF) {
        const cF = function(FF) {
          if (FF.byteLength !== kF.jd) return null;
          const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
          return {
            want: cF.getUint16(0, !0),
            release: cF.getUint16(2, !0)
          }
        }(FF);
        cF && !this.lY && (cF.release !== kF.md && this.release(cF.release), cF.want !== kF.md && this.want(cF.want))
      }
      reset(FF) {
        if (!this.lY) {
          for (const [FF, cF] of this.sets) "ready" === cF.state && this.releaseAll(cF.distinct), this.sets.delete(FF);
          this.table = FF, this.generation++
        }
      }
      dispose() {
        if (this.lY) return;
        this.lY = !0, this.generation++, this.table = [];
        const FF = [...this.sets.values()];
        this.sets.clear();
        let cF = null;
        for (const KF of FF)
          for (const FF of "ready" === KF.state ? KF.distinct : []) try {
            this.host.auF(FF)
          } catch (IF) {
            cF ??= {
              error: IF
            }
          }
        if (cF) throw cF.error
      }
      isReady(FF) {
        var cF;
        return "ready" === (null === (cF = this.sets.get(FF)) || void 0 === cF ? void 0 : cF.state)
      }
      want(FF) {
        const cF = this.sets.get(FF);
        if ("loading" === (null === cF || void 0 === cF ? void 0 : cF.state)) return cF.wanted = !0, void this.capAnswer(FF, cF);
        if ("ready" === (null === cF || void 0 === cF ? void 0 : cF.state)) return void this.host.sendReady(ob(FF, cF.images, cF.size));
        const IF = this.table[FF];
        if (!IF || 1 !== IF.urls.length && IF.urls.length !== GK.nc.CubeFaces) return this.host.sendReady(rb(FF)), void this.host.onLoadFailed(FF, "", new Error(`no image set ${FF}`));
        const KF = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(FF, KF), this.load(FF, IF, KF, this.generation, 0), this.capAnswer(FF, KF)
      }
      capAnswer(FF, cF) {
        this.host.wait(4e3, (() => {
          this.sets.get(FF) === cF && cF.wanted && this.host.sendReady(rb(FF))
        }))
      }
      load(FF, cF, IF, KF, sF) {
        const AF = [...new Set(cF.urls)];
        Promise.allSettled(AF.map((FF => this.host.loadImage(FF, cF.orientation)))).then((uF => {
          const iF = uF.flatMap((FF => "fulfilled" === FF.status ? [FF.value] : [])),
            bF = KF === this.generation && this.sets.get(FF) === IF,
            oF = uF.findIndex((FF => "rejected" === FF.status));
          if (!bF || !IF.wanted) return this.lY ? void this.releaseAfterDispose(iF.map(bb)) : (this.releaseAll(iF.map(bb)), void(bF && this.sets.delete(FF)));
          oF < 0 ? this.loaded(FF, cF, AF, iF) : (this.releaseAll(iF.map(bb)), this.host.sendReady(rb(FF)), sF < ub.length ? this.host.wait(ub[sF], (() => {
            KF === this.generation && this.sets.get(FF) === IF && (IF.wanted ? this.load(FF, cF, IF, KF, sF + 1) : this.sets.delete(FF))
          })) : (this.sets.delete(FF), this.host.onLoadFailed(FF, AF[oF], uF[oF].reason)))
        }))
      }
      loaded(FF, cF, IF, KF) {
        const [sF] = KF, AF = [sF.width, sF.height], uF = KF.every((FF => FF.width === AF[0] && FF.height === AF[1])), iF = cF.urls.length === GK.nc.CubeFaces;
        if (!uF || AF[0] <= 0 || AF[1] <= 0 || AF[0] > 65535 || AF[1] > 65535 || iF && AF[0] !== AF[1]) {
          this.releaseAll(KF.map(bb)), this.sets.delete(FF), this.host.sendReady(rb(FF));
          const IF = KF.map((FF => `${FF.width}x${FF.height}`));
          return void this.host.onLoadFailed(FF, cF.urls[0], new Error(`set ${FF}'s images can't make its texture: ${IF.join(", ")}`))
        }
        const bF = cF.urls.map((FF => KF[IF.indexOf(FF)].id)),
          oF = KF.map(bb);
        this.sets.set(FF, {
          state: "ready",
          images: bF,
          distinct: oF,
          size: AF
        }), this.host.sendReady(ob(FF, bF, AF))
      }
      release(FF) {
        const cF = this.sets.get(FF);
        "loading" === (null === cF || void 0 === cF ? void 0 : cF.state) ? cF.wanted = !1: "ready" === (null === cF || void 0 === cF ? void 0 : cF.state) && (this.releaseAll(cF.distinct), this.sets.delete(FF))
      }
      releaseAll(FF) {
        for (const cF of FF) this.host.auF(cF)
      }
      releaseAfterDispose(FF) {
        for (const cF of FF) try {
          this.host.auF(cF)
        } catch {}
      }
    }

    function bb(FF) {
      return FF.id
    }

    function ob(FF, cF, IF) {
      const KF = new Uint8Array(GK.nc.SkyImagesReadyBytes),
        sF = new DataView(KF.buffer);
      return sF.setUint16(0, FF, !0), sF.setUint16(2, cF.length, !0), sF.setUint16(4, IF[0], !0), sF.setUint16(6, IF[1], !0), cF.slice(0, GK.nc.CubeFaces).forEach(((FF, cF) => {
        sF.setUint32(8 + 4 * cF, FF, !0)
      })), KF
    }

    function rb(FF) {
      const cF = new Uint8Array(GK.nc.SkyImagesReadyBytes),
        IF = new DataView(cF.buffer);
      return IF.setUint16(0, FF, !0), IF.setUint16(2, GK.nc.Failed, !0), cF
    }
    let Gb = Promise.resolve();
    async function kb(FF, cF) {
      let IF;
      try {
        IF = await (0, Ab.G)(FF)
      } catch (AF) {
        throw new Kb.d("fetch", FF, {
          cause: AF
        })
      }
      const KF = Gb.then((() => async function(FF, cF) {
        const IF = new Blob([FF.slice()]);
        let KF = await createImageBitmap(IF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: cF
        });
        const sF = 1024 / Math.max(KF.width, KF.height);
        if (sF < 1) {
          const FF = KF;
          try {
            KF = await createImageBitmap(FF, {
              resizeWidth: Math.max(1, Math.round(FF.width * sF)),
              resizeHeight: Math.max(1, Math.round(FF.height * sF)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            FF.close()
          }
        }
        return KF
      }(IF, cF)));
      let sF;
      Gb = KF.catch((() => {}));
      try {
        sF = await KF
      } catch (AF) {
        throw new Kb.d("decode", FF, {
          cause: AF
        })
      }
      return {
        id: (0, Kb.q)(sF),
        width: sF.width,
        height: sF.height
      }
    }
    var Qb = IF(2639),
      Yb = IF(36175),
      zb = IF(42264);
    const Bb = Qb.g.length,
      Jb = new Set([...Qb.g, "earth"]);

    function Sb(FF) {
      const cF = [],
        IF = [],
        KF = (FF, KF) => {
          if ("custom" === KF.type) {
            IF.push({
              id: FF,
              kind: GK.nc.KindCustom,
              set: cF.length,
              earth: null
            });
            const sF = [KF.px, KF.py, KF.pz, KF.nx, KF.ny, KF.nz];
            cF.push({
              urls: (0, zb.g)(sF),
              orientation: "none"
            })
          } else IF.push({
            id: FF,
            kind: GK.nc.KindEarth,
            set: 0,
            earth: KF
          })
        };
      Qb.g.forEach(((cF, IF) => {
        var sF;
        KF(IF, null !== (sF = Vb(FF[cF])) && void 0 !== sF ? sF : Yb.i[cF])
      }));
      const sF = Vb(FF.earth);
      "earth" === (null === sF || void 0 === sF ? void 0 : sF.type) && KF(Bb, sF);
      const AF = new TextEncoder,
        uF = [],
        iF = [];
      for (const [QF, YF] of Object.entries(FF)) {
        const FF = Jb.has(QF) ? null : Vb(YF);
        if (null === FF) continue;
        const cF = AF.encode(QF);
        cF.length > 255 ? iF.push(`Ignoring texture pack skybox ${QF}, whose name is over 255 bytes`) : uF.length === GK.nc.MaxAdded ? iF.push(`Ignoring texture pack skybox ${QF}, past the ${GK.nc.MaxAdded} skies a pack can add`) : (uF.push(cF), KF(GK.nc.AddedId, FF))
      }
      const bF = cF.length;
      cF.push({
        urls: Yb.d.map((FF => Yb.g + FF)),
        orientation: "none"
      }), cF.push({
        urls: [Yb.h],
        orientation: "flipY"
      }), cF.push({
        urls: [Yb.b],
        orientation: "flipY"
      });
      const oF = GK.nc.SkyTableHeaderBytes + IF.length * GK.nc.SkyTableEntryBytes,
        rF = new Uint8Array(oF + uF.reduce(((FF, cF) => FF + 1 + cF.length), 0)),
        GF = new DataView(rF.buffer);
      GF.setUint16(0, bF, !0), GF.setUint16(2, bF + 1, !0), GF.setUint16(4, bF + 2, !0), GF.setUint16(6, IF.length, !0), IF.forEach(((FF, cF) => {
        const IF = GK.nc.SkyTableHeaderBytes + cF * GK.nc.SkyTableEntryBytes;
        GF.setUint16(IF, FF.id, !0), GF.setUint8(IF + 2, FF.kind);
        const KF = IF + 4;
        FF.earth ? function(FF, cF, IF) {
          const KF = FF;
          let sF = 0,
            AF = 0;
          for (const [uF, iF] of tb) {
            const FF = KF[uF];
            "number" === typeof FF && Number.isFinite(FF) && (cF.setFloat32(IF + 4 * iF, FF, !0), sF |= 1 << iF)
          }
          for (const [uF, iF, bF] of Rb) {
            const FF = KF[uF];
            Array.isArray(FF) && 3 === FF.length && FF.every((FF => "number" === typeof FF && Number.isFinite(FF))) && (FF.forEach(((FF, KF) => {
              cF.setFloat32(IF + bF + 4 * KF, FF, !0)
            })), sF |= iF)
          }
          pb.forEach(((FF, AF) => {
            let [uF, iF] = FF;
            const bF = KF[uF];
            "number" === typeof bF && Number.isFinite(bF) && (cF.setFloat32(IF + GK.x.CameraOffsetAt + 4 * AF, bF, !0), sF |= iF)
          }));
          for (const [uF, iF] of fb) {
            const FF = KF[uF];
            null !== FF && void 0 !== FF && (sF |= iF, FF && (AF |= iF >>> 14))
          }
          cF.setUint32(IF + GK.x.PresentAt, sF, !0), cF.setUint8(IF + GK.x.FlagsAt, AF)
        }(FF.earth, GF, KF) : GF.setUint16(KF, FF.set, !0)
      }));
      let kF = oF;
      for (const QF of uF) rF[kF] = QF.length, rF.set(QF, kF + 1), kF += 1 + QF.length;
      return {
        payload: rF,
        sets: cF,
        leftOut: iF
      }
    }

    function Vb(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const cF = FF;
      if ("earth" === cF.type) return FF;
      return "custom" === cF.type && ["px", "py", "pz", "nx", "ny", "nz"].every((FF => {
        const IF = cF[FF];
        return "string" === typeof IF && IF.length > 0
      })) ? FF : null
    }
    const tb = [
        ["inclination", GK.x.Inclination],
        ["turbidity", GK.x.Turbidity],
        ["luminance", GK.x.Luminance],
        ["rayleigh", GK.x.Rayleigh],
        ["mieCoefficient", GK.x.MieCoefficient],
        ["mieDirectionalG", GK.x.MieDirectionalG],
        ["distance", GK.x.Distance],
        ["azimuth", GK.x.Azimuth]
      ],
      Rb = [
        ["sunPosition", GK.x.SunPosition, GK.x.SunPositionAt],
        ["up", GK.x.Up, GK.x.UpAt],
        ["vertexTint", GK.x.VertexTint, GK.x.VertexTintAt]
      ],
      pb = [
        ["xCameraOffset", GK.x.CameraOffsetX],
        ["yCameraOffset", GK.x.CameraOffsetY],
        ["zCameraOffset", GK.x.CameraOffsetZ]
      ],
      fb = [
        ["useSunPosition", GK.x.UseSunPosition],
        ["dithering", GK.x.Dithering],
        ["infiniteDistance", GK.x.InfiniteDistance]
      ];

    function Mb(FF, cF, IF) {
      const KF = new Db({
        writeCmd: FF,
        warn: cF,
        followPack: eb(IF, cF)
      });
      return KF.start(), KF
    }

    function eb(FF, cF) {
      return IF => {
        let KF = () => {};
        const sF = FF((FF => {
          KF(), KF = () => {}, null !== FF ? KF = FF.subscribe((FF => {
            IF(function(FF, cF, IF) {
              if ("object" !== typeof FF || null === FF) return null;
              const KF = FF.skyBoxes;
              if ("object" !== typeof KF || null === KF) return null;
              if ("player" === cF) return KF;
              return Object.fromEntries(Object.entries(KF).filter((FF => {
                let [cF, KF] = FF;
                return !! function(FF) {
                  if ("object" !== typeof FF || null === FF) return !1;
                  return "earth" === FF.type || Object.entries(FF).every((FF => {
                    let [cF, IF] = FF;
                    return "type" === cF || ("" === (KF = IF) || null !== function(FF) {
                      var cF, IF, KF;
                      return "string" !== typeof FF ? null : null !== (cF = null === (IF = Lb.exec(FF)) || void 0 === IF || null === (KF = IF.groups) || void 0 === KF ? void 0 : KF.base64) && void 0 !== cF ? cF : null
                    }(KF));
                    var KF
                  }))
                }(KF) || (IF(`Ignoring texture pack skybox ${cF}, whose faces are not all data URLs`, null), !1)
              })))
            }(FF.pack, null === FF.gameSource ? "player" : "customGame", cF))
          })) : IF(null)
        }));
        return () => {
          sF(), KF()
        }
      }
    }
    class Db {
      constructor(FF) {
        var cF, IF, KF;
        this.host = FF, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.lY = !1, this.wait = null !== (cF = FF.wait) && void 0 !== cF ? cF : (FF, cF) => {
          setTimeout(cF, FF)
        }, this.loader = new ib({
          loadImage: null !== (IF = FF.loadImage) && void 0 !== IF ? IF : kb,
          auF: null !== (KF = FF.auF) && void 0 !== KF ? KF : Kb.w,
          sendReady: FF => {
            this.queue.push({
              kind: GK.nc.SkyImagesReady,
              payload: FF
            })
          },
          onLoadFailed: (cF, IF, KF) => {
            FF.warn(`sky image set ${cF} (${IF}) didn't load: the last sky stays`, KF)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(sb.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((FF => {
          this.write(null !== FF && void 0 !== FF ? FF : {})
        }))
      }
      onEvent(FF) {
        this.loader.onEvent(FF)
      }
      drain() {
        if (0 === this.queue.length) return;
        let FF = 0;
        for (; FF < this.queue.length && this.host.writeCmd(this.queue[FF].kind, 0, this.queue[FF].payload);) FF++;
        FF > 0 && this.queue.splice(0, FF)
      }
      dispose() {
        this.lY = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(FF) {
        if (this.lY) return;
        const cF = Sb(FF);
        if (!(this.written && (IF = this.written, KF = cF, IF.payload.length === KF.payload.length && IF.payload.every(((FF, cF) => FF === KF.payload[cF])) && IF.sets.length === KF.sets.length && IF.sets.every(((FF, cF) => {
            const IF = KF.sets[cF];
            return FF.orientation === IF.orientation && FF.urls.length === IF.urls.length && FF.urls.every(((FF, cF) => FF === IF.urls[cF]))
          }))))) {
          var IF, KF;
          for (const FF of cF.leftOut) this.host.warn(FF, null);
          this.written = cF, this.loader.reset(cF.sets), this.queue = this.queue.filter((FF => FF.kind !== GK.nc.SkyImagesReady)), this.queue.push({
            kind: GK.nc.SkyTable,
            payload: cF.payload
          })
        }
      }
    }
    const Lb = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Cb = IF(3308),
      xb = IF(3302),
      ab = IF(943),
      qb = IF(859),
      Pb = IF(4483),
      Tb = IF(4495),
      db = IF(920),
      Xb = IF(922),
      yb = IF(4566),
      lb = IF(4585),
      Hb = IF(4598),
      Ob = IF(785),
      Ub = IF(4695),
      hb = IF(4689),
      mb = IF(988),
      nb = IF(4430),
      Zb = IF(39171),
      jb = IF(1584);
    class Nb {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, GA.l)(yK.M, (FF => {
          this.onReply((0, rA.f)(yK.M, FF), performance.now())
        }))
      }
      onFrame(FF, cF) {
        null === this.id ? this.id = FF : FF !== this.id && (this.id = FF, this.sentMs = document.hidden ? null : cF)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(FF, cF) {
        FF === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(cF - this.sentMs), (0, jb.e)(this.roundTripMs, cF), this.sentMs = null)
      }
      take() {
        const FF = this.roundTripMs;
        return this.roundTripMs = null, FF
      }
      stop() {
        this.stopReplies()
      }
    }
    class wb {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(FF, cF, IF, KF) {
        const sF = FF - this.sampled >>> 0,
          AF = cF - this.timed >>> 0,
          uF = IF - this.frameUs >>> 0,
          iF = this.primed;
        return this.sampled = FF, this.timed = cF, this.frameUs = IF, this.primed = !0, !(!iF || sF > 64 || AF > 64) && (KF && uF <= 1e6 * AF && (this.windowTimed += AF, this.windowUs += uF), KF && sF > 0)
      }
      reset() {}
      snapshotAndReset() {
        const FF = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: FF,
          submitToDoneMs: null
        }
      }
    }
    const Eb = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class gb {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(FF, cF) {
        const IF = Math.min(4096, this.count + cF);
        this.samples.fill(FF, this.count, IF), this.count = IF
      }
      clear() {
        this.count = 0
      }
      take() {
        const FF = this.count;
        if (this.count = 0, FF < 30) return Eb;
        const cF = this.samples.subarray(0, FF).sort(),
          IF = IF => cF[Math.min(FF - 1, Math.floor(IF * FF))];
        return {
          lagP50Ms: IF(.5),
          lagP90Ms: IF(.9)
        }
      }
    }
    class Wb {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new gb
      }
      onFrame(FF, cF) {
        const IF = FF.headerWord(GK.N.Pacing),
          KF = FF.headerWord(GK.N.PacingLagUs),
          sF = (IF >>> GK.jb.LagsShift) - (this.word >>> GK.jb.LagsShift) & GK.jb.CountMask,
          AF = sF > 0 ? (KF - this.lagUs >>> 0) / sF / 1e3 : 0,
          uF = this.primed && sF <= 64 && AF <= 6e4;
        this.word = IF, this.lagUs = KF, this.primed = !0, uF && cF && sF > 0 && 0 !== (IF & GK.jb.Defaulted) && this.lags.add(AF, sF)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(FF) {
        return FF ? this.lags.take() : (this.lags.clear(), Eb)
      }
    }
    var vb = IF(4560),
      Fo = IF(36360),
      co = IF(4569),
      Io = IF(44161),
      Ko = IF(36356),
      so = IF(4497),
      Ao = IF(4578);
    const uo = {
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

    function io(FF) {
      return new bo(FF)
    }
    class bo {
      constructor(FF) {
        this.shell = FF, this.tracker = new Tb.d, this.gpu = new wb, this.pacing = new Wb, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Nb, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new vb.e(this.tracker, ((FF, cF, IF, KF) => {
          this.shell.mainStalled(FF, cF, IF, KF)
        }), (FF => this.shell.uH(FF))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Fo.c)(FF.backend, FF.canvas, FF.adapterVendor), this.tracker.start((() => !FF.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, so.d)("wasm", (() => {
          const {
            n: cF,
            sampleCount: IF
          } = (0, Io.c)();
          return `${FF.backend}, quality steps aim at up to ${Ao.c.target.maxFps} fps, pixel n ${cF}, msaa ${IF}`
        }), (cF => {
          cF.setLoadCounts(FF.readLoadCounts), this.frameDebug = cF
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(FF) {
        var cF;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(FF), null === (cF = this.frameDebug) || void 0 === cF || cF.animationFrame()
      }
      sendsWent(FF, cF, IF) {
        this.ping.onFrame(FF.headerWord(GK.N.PingSent), cF), this.sendsStartMs = cF, this.sendsEndMs = IF
      }
      frameRan(FF, cF, IF, KF) {
        var sF;
        this.ping.onFrame(FF.headerWord(GK.N.PingSent), IF);
        const AF = this.tracker;
        this.pacing.onFrame(FF, AF.isSampling());
        const uF = FF.headerWord(GK.N.TickUs) / 1e3 + (0, RK.P)();
        var iF;
        (AF.YV(uF), null === (sF = this.frameDebug) || void 0 === sF || sF.wasmFrame(FF, cF, IF, KF, AF.isSampling(), uF), null !== this.game) && (null === (iF = this.frameDebug) || void 0 === iF || iF.inGame());
        const bF = this.sendsStartMs >= cF ? this.sendsEndMs - this.sendsStartMs : 0,
          oF = Math.max(0, IF - cF - uF - bF);
        if ("drawn" !== KF) return void("paced" === KF ? (this.pacedCpuMs += oF, this.mainStall.paced()) : "skipped" === KF && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(cF), AF.onFrameStart(cF);
        this.gpu.onFrame(FF.headerWord(GK.N.GpuSampled), FF.headerWord(GK.N.GpuTimed), FF.headerWord(GK.N.GpuFrameUs), AF.isSampling()) && AF.onGpuSampleStarted(), AF.onFrameCpu(oF + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(cF)
      }
      framePaced() {
        var FF;
        this.mainStall.paced(), null === (FF = this.frameDebug) || void 0 === FF || FF.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const FF of this.timers) clearInterval(FF);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const FF = this.shell.joinedGame();
        if (FF !== this.game) {
          var cF;
          if (this.game = FF, null !== FF) null === (cF = this.frameDebug) || void 0 === cF || cF.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== FF
      }
      countFpsFrame(FF) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = FF
        }
        this.fpsFrames++;
        const cF = FF - this.fpsSpanStartMs;
        if (!(cF < Hb.e)) {
          if (!document.hidden) {
            const IF = 1e3 * this.fpsFrames / cF;
            this.firstSpanFps ??= IF, this.initialFps = this.firstSpanFps, this.fpsOverTime = IF, (0, jb.d)(IF, FF)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = FF
        }
      }
      flush() {
        const FF = this.followGame(),
          {
            cpuFrameMs: cF,
            refreshHz: IF,
            cpuBottleneck: sF,
            frameIntervalCv: AF,
            ...uF
          } = this.tracker.snapshotAndReset(),
          iF = this.shell.inGame(),
          bF = iF && this.inGameAtLastFlush,
          oF = bF ? uF : (0, Pb.d)(uF),
          rF = this.pacing.snapshotAndReset(bF);
        if (this.inGameAtLastFlush = iF, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !FF || !this.shell.canSend()) return;
        const GF = performance.now(),
          QF = (0, lb.w)((0, lb.t)(GF), this.unsentPage),
          zF = function(FF, cF, IF, sF, AF, uF, iF, bF) {
            var oF, rF, GF, kF, QF;
            const YF = {},
              {
                canvas: zF
              } = FF,
              BF = (0, yb.g)({
                refreshHz: cF.refreshHz,
                msaa: FF.msaa(),
                autoMsaaOff: (0, Ko.e)()
              });
            for (const JF of (0, xb.e)()) {
              const SF = JF.name;
              let VF;
              if ((0, ab.Z)(SF)) VF = (0, lb.e)(SF);
              else if ((0, lb.j)(SF)) VF = bF[SF];
              else if ((0, yb.h)(SF)) VF = BF[SF];
              else switch (SF) {
                case "fps":
                  VF = sF;
                  break;
                case "Pb":
                  VF = AF;
                  break;
                case "Hb":
                  VF = (0, co.H)((0, Io.c)().n);
                  break;
                case "Ob":
                  VF = Math.max(zF.width, zF.height);
                  break;
                case "Ub":
                  VF = Math.min(zF.width, zF.height);
                  break;
                case "hb":
                  VF = navigator.hardwareConcurrency || null;
                  break;
                case "mb":
                  VF = (0, SA.getWebGpuSupported)();
                  break;
                case "nb":
                  VF = null === FF.fallbackReason ? null : uo[FF.fallbackReason];
                  break;
                case "Zb":
                  VF = cF.cpuFrameMs;
                  break;
                case "jb":
                  VF = cF.refreshHz;
                  break;
                case "Nb":
                  VF = cF.cpuBottleneck;
                  break;
                case "wb":
                  VF = cF.frameIntervalCv;
                  break;
                case "Eb":
                  VF = cF.frameMs;
                  break;
                case "gb":
                  VF = cF.tickMs;
                  break;
                case "Ao":
                  VF = cF.mainBusyShare;
                  break;
                case "uo":
                  VF = cF.mainProbeDelayMs;
                  break;
                case "Wb":
                  VF = cF.longAnimationFramesPerMin;
                  break;
                case "Fo":
                  VF = cF.longAnimationFrameTimeShare;
                  break;
                case "co":
                  VF = cF.longAnimationFrameScriptShare;
                  break;
                case "Io":
                  VF = cF.framesOver50msPerMin;
                  break;
                case "Ko":
                  VF = cF.framesOver100msPerMin;
                  break;
                case "bo":
                  VF = cF.gpuPassMs;
                  break;
                case "oo":
                  VF = cF.gpuSubmitToDoneMs;
                  break;
                case "ro":
                  VF = IF.lagP50Ms;
                  break;
                case "Go":
                  VF = IF.lagP90Ms;
                  break;
                case "eo":
                  VF = (0, Cb.k)(uF);
                  break;
                case "lb":
                  VF = iF;
                  break;
                case "ko":
                case "Qo":
                case "Yo":
                case "zo":
                case "Bo":
                case "Jo":
                case "Vo":
                case "Ro":
                case "po":
                case "fo":
                case "Mo":
                case "Co":
                case "xo":
                case "ao":
                case "qo":
                  VF = null;
                  break;
                case "vo":
                  VF = (0, SA.getPlatformType)();
                  break;
                case "Fr":
                  VF = (0, SA.getGpuVendor)();
                  break;
                case "cr":
                  VF = Zb.d[FF.backend];
                  break;
                case "Ir":
                  VF = (0, Ob.d)();
                  break;
                case "Kr":
                  VF = (0, SA.getOperatingSystem)();
                  break;
                case "sr":
                  VF = (0, SA.getTrafficSource)();
                  break;
                case "Ar":
                  VF = null !== (oF = KF.c.get("gameEntrySource")) && void 0 !== oF ? oF : qb.d;
                  break;
                case "ur":
                  VF = null !== (rF = cF.frameLimiter) && void 0 !== rF ? rF : qb.d;
                  break;
                case "ir":
                  VF = (0, db.h)();
                  break;
                case "br":
                  VF = null !== (GF = (0, Xb.e)()) && void 0 !== GF ? GF : qb.d;
                  break;
                case "rr":
                  VF = (0, db.b)(zF.width, zF.height);
                  break;
                case "Gr":
                  VF = (0, xb.f)(-(new Date).getTimezoneOffset());
                  break;
                case "Sr":
                  VF = null !== (kF = FF.fallbackReason) && void 0 !== kF ? kF : qb.d;
                  break;
                case "Rr":
                  VF = "ready";
                  break;
                case "pr":
                  VF = (0, SA.getSoftwareRenderer)();
                  break;
                case "Qr":
                  VF = (0, Ub.b)();
                  break;
                case "Yr":
                  VF = (0, hb.d)().replayState;
                  break;
                case "zr":
                  VF = (0, hb.d)().replaySelection;
                  break;
                case "Br":
                  VF = null !== FF.shaderPackReach() ? "true" : "false";
                  break;
                case "Jr":
                  VF = nb.shaderPackPage.presetLabel(null !== FF.shaderPackReach());
                  break;
                case "Mr":
                  VF = null !== (QF = FF.shaderPackReach()) && void 0 !== QF && QF.sceneDepth ? "true" : "false";
                  break;
                case "er": {
                  const cF = FF.shaderPackReach();
                  VF = null !== cF && void 0 !== cF && cF.sunShadow ? "all" : null !== cF && void 0 !== cF && cF.airShadow ? "air" : "none";
                  break
                }
                case "Dr":
                  VF = mb.L;
                  break;
                case "dr":
                  VF = (0, lb.l)();
                  break;
                case "kr": {
                  const cF = FF.IB();
                  VF = null === cF ? qb.d : String(cF);
                  break
                }
                case "Vr":
                case "tr":
                  VF = qb.d;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${SF}`)
              }
              if (void 0 === VF) throw new Error(`Metric ${SF} has no value`);
              YF[SF] = VF
            }
            return YF
          }(this.shell, {
            cpuFrameMs: cF,
            refreshHz: IF,
            cpuBottleneck: sF,
            frameIntervalCv: AF,
            ...oF
          }, rF, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), QF);
        if (BF = this.shell.writeCmd, JF = kF.hd, SF = function(FF) {
            const cF = (0, HF.g)((0, GI.g)(FF)),
              IF = new Uint8Array(YF.Zd.BYTES + cF.length);
            return new DataView(IF.buffer).setUint16(0, GI.e.AnalyticsUpdate, !0), IF.set(cF, YF.Zd.BYTES), IF
          }(zF), (0, oI.b)(), !BF(YF.q.Send, JF, SF)) return this.unsentPage = QF, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var BF, JF, SF;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Cb.i), (0, lb.r)(zF, "wasm", GF)
      }
    }
    var oo = IF(42843);

    function ro(FF, cF, IF) {
      const KF = new Map;
      return (0, oo.c)(((FF, IF, KF) => cF.Ur(FF, IF, KF)), ((cF, IF, sF) => {
        const AF = `${cF},${IF},${sF}`;
        return KF.has(AF) || KF.set(AF, (0, vc.d)(FF, cF, IF, sF)), KF.get(AF)
      }), IF)
    }
    var Go = IF(42851),
      ko = IF(44159);

    function Qo(FF) {
      const cF = null !== FF && 0 !== (YF.C.playerFlags(FF.api.apiView, 0) & YF.Jd.CursorAim);
      cF !== (0, ko.p)() && (0, ko.K)(cF, null !== FF)
    }

    function Yo(FF) {
      return (0, XK.c)(yK.C, FF)
    }
    var zo = IF(44278);
    const Bo = new AF.f((FF => IF(53838)(`./${FF}/${FF}Client`)));
    let Jo = null,
      So = null;
    async function Vo(FF) {
      Jo ??= IF.e(36).then((() => IF(42167))).then((FF => {
        So = FF.createDefaultClientPlugins
      }), (FF => {
        throw Jo = null, FF
      })), await Promise.all([Bo.load(FF), Jo])
    }

    function to(FF) {
      FF.load(new Ec(Qs, new Bs))
    }
    let Ro = !1;
    const po = new WeakMap;

    function fo(FF) {
      try {
        FF()
      } catch (cF) {
        console.error("[bloxd-wasm-client] a session-end step failed", cF)
      }
    }

    function Mo(FF, cF) {
      ! function() {
        var FF, cF;
        os.Howler.volume();
        const IF = os.Howler;
        null === (FF = IF._autoResume) || void 0 === FF || FF.call(IF), null === (cF = IF._autoSuspend) || void 0 === cF || cF.call(IF)
      }();
      const IF = new tF(cF.core, cF.memory, cF.audio);
      let AF;
      try {
        AF = new Hs(IF, cF.options)
      } catch (kF) {
        return FF.crash(Us.C, kF), null
      }(0, bF.f)(Os(IF, AF));
      const rF = new Fb({
        running: FF,
        api: IF,
        core: cF.core,
        memory: cF.memory,
        staleOr: cF.staleOr,
        reportFault: cF.reportReplayFault,
        options: cF.options,
        sessionInfo: cF.sessionInfo,
        replayShaderPack: cF.replayShaderPack
      });
      (0, RK.C)();
      const GF = new Ks({
        api: IF,
        tables: AF,
        sessionInfo: cF.sessionInfo,
        gameFactory: FF => Bo.loadedFactory(FF),
        defaultPlugins: (FF, cF, IF, KF) => {
          if (null === So) throw new Error("The default plugins started before they loaded");
          return So(FF, cF, IF, KF)
        },
        serverOptions: cF.options,
        onNetEvent: FF => {
          rF.netEvent(FF), cF.onNetEvent(FF)
        },
        playSound: (FF, IF, KF, sF, AF, uF, iF) => cF.audio.playGame(FF, IF, KF, sF, AF, uF, iF),
        preloadSounds: FF => {
          cF.audio.preload(Uc(FF))
        },
        onSessionEnd: () => {
          fo(sF.h), fo(Ms), fo((() => {
            KF.c.set({
              openInGameMenuName: null
            })
          })), fo((() => {
            cF.audio.endSession()
          }))
        },
        beforeWrite: cF.beforeWrite,
        beforeOp: cF.beforeOp,
        cameraScreen: fs,
        showCameraFacing: es,
        reportCameraFault: cF.reportCameraFault,
        onEventOverflow: cF.onEventOverflow,
        screenBandY: iF.j,
        replayEntities: rF.entityHooks,
        hasPackModel: cF.hasPackModel,
        connectionSuspended: cF.connectionSuspended
      });
      return GF.attach(FF), po.set(GF, rF), is(GF.items, cF.audio), cF.audio.preload(Uc(Pc.g)),
        function(FF) {
          FF.setClientFreeCameraGrant("isDev", !1);
          const cF = cF => {
            FF.setClientFreeCameraGrant("hasDeveloperRank", cF.playerHasRank("developer"))
          };
          (0, uF.o)("userContextUpdated", cF)
        }(GF), Ro || (Ro = !0, (0, uF.o)("appManagerUpdated|openInGameMenuName", (FF => {
          !FF && (0, oF.p)().includes(oF.b) && (0, oF.r)(oF.b)
        }))), GF
    }

    function eo(FF) {
      try {
        FF.closeGame()
      } finally {
        var cF;
        null === (cF = po.get(FF)) || void 0 === cF || cF.stop(), po.delete(FF)
      }
    }
  },
  44161: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => pF,
      c: () => kF,
      g: () => VF,
      k: () => RF,
      o: () => tF,
      s: () => fF
    });
    var KF = IF(850),
      sF = IF(26),
      AF = IF(34),
      uF = IF(4569),
      iF = IF(1509),
      bF = IF(36356),
      oF = IF(954),
      rF = IF(120),
      GF = IF(848);

    function kF() {
      var FF;
      const cF = (0, uF.Q)(),
        IF = function(FF, cF) {
          return {
            sampleCount: FF.antiAliasing ? 4 : 1,
            n: (0, uF.F)(FF.pixelScale, cF),
            pixelated: (0, uF.B)(FF.pixelSmoothing)
          }
        }(sF.c.get("clientEscMenuOptions"), cF);
      return IF.sampleCount > 1 && (0, bF.e)() && (IF.sampleCount = 1), IF.n = null !== (FF = (0, bF.s)()) && void 0 !== FF ? FF : IF.n, KF.i.includes((0, rF.getSoftwareRenderer)()) && (IF.sampleCount = 1, IF.n = Math.max(IF.n, (0, uF.F)(GF.w.pixelScale, cF))), IF
    }
    let QF = null,
      YF = null;
    const zF = new Set;
    let BF = null;

    function JF() {
      for (const FF of zF) FF()
    }

    function SF() {
      if (null === QF) {
        const FF = document.createElement("div");
        FF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", FF.setAttribute("aria-hidden", "true"), document.body.append(FF), YF = FF, QF = new uF.d(FF, JF)
      }
      return QF
    }

    function VF(FF) {
      const cF = (0, uF.o)(),
        [IF, KF] = SF().size(cF);
      return (0, uF.j)(IF, KF, cF, FF.n)
    }

    function tF(FF) {
      var cF, IF, KF, sF;
      const AF = (0, uF.o)(),
        [bF, oF] = SF().size(AF);
      if (bF <= 0 || oF <= 0) return null;
      const rF = (0, uF.j)(bF, oF, AF, kF().n);
      return (0, uF.f)(FF, rF), FF.style.left = `${null!==(cF=null===(IF=BF)||void 0===IF?void 0:IF.rect.left)&&void 0!==cF?cF:0}px`, FF.style.top = `${null!==(KF=null===(sF=BF)||void 0===sF?void 0:sF.rect.top)&&void 0!==KF?KF:0}px`, (0, iF.bb)(FF.style, BF), rF
    }

    function RF(FF) {
      BF = FF, SF(), (0, iF.V)(YF.style, FF, ""), JF()
    }

    function pF(FF, cF) {
      FF.style.imageRendering = (0, uF.S)(cF.pixelated)
    }

    function fF(FF, cF) {
      const IF = (0, AF.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          pF(FF, kF()), cF()
        })),
        KF = (0, bF.A)(cF),
        sF = (0, oF.n)(cF);
      return SF(), zF.add(cF), () => {
        IF(), KF(), sF(), zF.delete(cF)
      }
    }
  },
  44213: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      h: () => SF,
      k: () => bF,
      o: () => fF,
      q: () => pF,
      t: () => eF,
      w: () => DF
    });
    var KF = IF(2729);
    const sF = 8388608,
      AF = 1e3,
      uF = 3e4;
    class iF extends Error {
      constructor(FF, cF, IF) {
        super(`${"fetch"===FF?"fetching":"decoding"} ${cF} failed`, IF), this.stage = FF, this.source = cF, this.name = "ShellImageError"
      }
    }
    async function bF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF.G,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return rF(await oF(FF, cF), "string" === typeof FF ? FF : null, IF)
    }
    async function oF(FF, cF) {
      if ("string" !== typeof FF) return FF;
      try {
        return await cF(FF)
      } catch (IF) {
        throw new iF("fetch", FF, {
          cause: IF
        })
      }
    }
    async function rF(FF, cF, IF) {
      try {
        const cF = new Blob([FF.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(cF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: IF
        })
      } catch (KF) {
        throw new iF("decode", null !== cF && void 0 !== cF ? cF : `${FF.byteLength} bytes`, {
          cause: KF
        })
      }
    }
    let GF = null;
    const kF = new Map;
    let QF = 1;
    const YF = new Map,
      zF = new Map,
      BF = new Map;
    let JF = null;

    function SF(FF) {
      var cF;
      if (GF = FF, null !== FF) {
        null === (cF = FF.DuF) || void 0 === cF || cF.call(FF, RF);
        for (const [cF, IF] of kF) VF(FF, cF, IF);
        kF.clear()
      }
    }

    function VF(FF, cF, IF) {
      YF.has(cF) && void 0 !== FF.xuF ? FF.xuF(cF, IF) : FF.LuF(cF, IF)
    }

    function tF(FF, cF) {
      GF ? VF(GF, FF, cF) : kF.set(FF, cF)
    }

    function RF(FF) {
      const cF = YF.get(FF);
      void 0 === cF || cF.decoding || (cF.decoding = !0, rF(cF.bytes, cF.url, cF.orientation).then((IF => {
        cF.decoding = !1, YF.get(FF) === cF ? (cF.failures = 0, tF(FF, IF)) : IF.close()
      }), (IF => {
        cF.decoding = !1, cF.failures++, 1 === cF.failures && console.warn(`shellImages: decoding image ${FF} again failed; trying again until it decodes`, IF), setTimeout((() => {
          RF(FF)
        }), Math.min(AF * 2 ** (cF.failures - 1), uF))
      })))
    }

    function pF(FF) {
      const cF = QF++;
      return tF(cF, FF), cF
    }
    async function fF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KF.G,
        sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (AF && "string" === typeof cF && function() {
          if (null === JF) {
            let cF = null;
            try {
              var FF;
              cF = null !== (FF = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== FF ? FF : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            JF = "on" === cF
          }
          return JF
        }()) {
        const KF = function(FF, cF, IF, KF) {
          const sF = `${IF} ${FF}`,
            AF = zF.get(sF);
          if (void 0 === AF) {
            const AF = {
              key: sF,
              holders: new Set([KF]),
              loaded: MF(FF, cF, IF, !0)
            };
            return zF.set(sF, AF), AF.loaded.then((FF => {
              BF.set(FF.id, AF)
            }), (() => {
              zF.get(sF) === AF && zF.delete(sF)
            })), AF.loaded
          }
          if (AF.holders.has(KF)) return null;
          return AF.holders.add(KF), AF.loaded.catch((() => MF(FF, cF, IF, !0)))
        }(cF, IF, sF, FF);
        if (null !== KF) return KF
      }
      return MF(cF, IF, sF, AF)
    }
    async function MF(FF, cF, IF, KF) {
      const AF = "string" === typeof FF ? FF : null,
        uF = await oF(FF, cF),
        iF = await rF(uF, AF, IF),
        {
          width: bF,
          height: GF
        } = iF,
        kF = QF++;
      return KF && bF * GF * 4 >= sF && YF.set(kF, {
        bytes: uF.slice(),
        url: AF,
        orientation: IF,
        decoding: !1,
        failures: 0
      }), tF(kF, iF), {
        id: kF,
        width: bF,
        height: GF
      }
    }

    function eF(FF, cF) {
      const IF = BF.get(cF);
      void 0 !== IF && (!IF.holders.delete(FF) || IF.holders.size > 0) || LF(cF)
    }

    function DF(FF) {
      const cF = BF.get(FF);
      void 0 !== cF && cF.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${FF} is shared: releaseHeldImage releases it once its last holder does`) : LF(FF)
    }

    function LF(FF) {
      var cF;
      const IF = BF.get(FF);
      void 0 !== IF && (BF.delete(FF), zF.get(IF.key) === IF && zF.delete(IF.key)), YF.delete(FF);
      const KF = kF.get(FF);
      if (KF) return KF.close(), void kF.delete(FF);
      null === (cF = GF) || void 0 === cF || cF.auF(FF)
    }
  },
  11400: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      h: () => AF
    });
    var KF = IF(11338);
    const sF = "Air",
      AF = Object.freeze(new KF.e(sF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);