export const id = 73;
export const ids = [73];
export const modules = {
  53335: (VV, XV, PV) => {
    var tV = {
      "./bedwars/bedwarsClient": [42226, 185, 10],
      "./bridgeBattle/bridgeBattleClient": [42312, 11],
      "./buildAFactory2/buildAFactory2Client": [41416, 93, 90, 91, 272, 288, 12],
      "./classic/classicClient": [42314, 13],
      "./classic/smp2/smp2Client": [42319, 14],
      "./clutch/clutchClient": [42336, 15],
      "./containmentBreach/containmentBreachClient": [42344, 237, 16],
      "./cooking/cookingClient": [42471, 17],
      "./defusal/defusalClient": [42474, 18],
      "./frontline/frontlineClient": [42480, 93, 90, 91, 19],
      "./goalRush/goalRushClient": [42500, 20],
      "./greenville/greenvilleClient": [42508, 178, 238, 21],
      "./hideseek/hideseekClient": [42553, 22],
      "./luckyBedwars/luckyBedwarsClient": [42556, 23],
      "./murderMystery/murderMysteryClient": [42563, 24],
      "./ninetyNineNights/ninetyNineNightsClient": [42571, 25],
      "./oneBlock/oneBlockClient": [42579, 26],
      "./plots/plotsClient": [42591, 27],
      "./pvpCiv/pvpCivClient": [42663, 28],
      "./secretSanta/secretSantaClient": [42666, 294, 29],
      "./shooting/shootingClient": [42668, 296, 30],
      "./skyIslands/skyIslandsClient": [42673, 31],
      "./skyblock/skyblockClient": [41463, 93, 281, 272, 178, 265, 32],
      "./snowballForts/snowballFortsClient": [42682, 297, 33],
      "./tsunami/tsunamiClient": [42687, 34]
    };

    function pV(VV) {
      if (!PV.o(tV, VV)) return Promise.resolve().then((() => {
        var XV = new Error("Cannot find module '" + VV + "'");
        throw XV.code = "MODULE_NOT_FOUND", XV
      }));
      var XV = tV[VV],
        pV = XV[0];
      return Promise.all(XV.slice(1).map(PV.e)).then((() => PV(pV)))
    }
    pV.keys = () => Object.keys(tV), pV.id = 53335, VV.exports = pV
  },
  39183: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      f: () => SV,
      g: () => jV,
      k: () => gV,
      n: () => sV
    });
    var tV = PV(676),
      pV = PV(2082),
      fV = PV(6234);
    class IV {
      constructor(VV, XV) {
        this.width = VV, this.yc = XV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * XV)
      }
      push(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const PV = this.data,
          tV = this.next * this.width;
        for (let pV = 0; pV < this.width; pV++) PV[tV + pV] = VV[XV + pV];
        this.next = (this.next + 1) % this.yc, this.size = Math.min(this.size + 1, this.yc)
      }
      rows() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const PV = [],
          tV = (this.next - this.size + this.yc) % this.yc;
        for (let pV = 0; pV < this.size; pV++) {
          const fV = (tV + pV) % this.yc * this.width;
          this.data[fV + VV] >= XV && PV.push(Array.from(this.data.subarray(fV, fV + this.width)))
        }
        return PV
      }
      lines() {
        return this.rows().map((VV => VV.join(",")))
      }
    }
    const SV = 16,
      gV = {
        idle: 0,
        Pc: 1,
        dJ: 2,
        aJ: 3,
        Yw: 4
      },
      jV = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      ZV = {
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
      cV = 12e3,
      bV = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      kV = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      LV = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      TV = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      wV = ["nowMs", "change", "count"];

    function nV(VV) {
      return "js" === VV ? ZV.jsClient : ZV.wasmClient
    }
    class eV {
      constructor() {
        this.steps = new IV(SV, cV), this.events = new IV(kV.length, cV), this.frames = new IV(LV.length, cV), this.cameraSets = new IV(fV.i, 256), this.changes = new IV(wV.length, 256)
      }
    }
    const sV = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(kV.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(VV, XV) {
        this.startedClient = VV, this.startedAtMs = performance.now(), null !== this.rings ? this.change(nV(VV)) : XV && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(ZV.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new eV, null !== this.startedClient && this.changeAt(this.startedAtMs, nV(this.startedClient), 1))
      }
      step(VV, XV) {
        var PV;
        VV[XV + 6] !== gV.Yw && (null === (PV = this.rings) || void 0 === PV || PV.steps.push(VV, XV))
      }
      cameraSet(VV, XV) {
        var PV;
        null === (PV = this.rings) || void 0 === PV || PV.cameraSets.push(VV, XV)
      }
      mouseMove(VV, XV) {
        const PV = this.rings;
        if (null === PV) return;
        const tV = this.sample;
        tV[0] = VV.timeStamp, tV[1] = performance.now(), tV[2] = VV.movementX, tV[3] = VV.movementY, tV[4] = XV ? 1 : 0, PV.events.push(tV)
      }
      frame(VV, XV, PV, tV) {
        const pV = this.rings;
        if (null === pV || tV === jV.none) return;
        const fV = this.sample;
        fV[0] = performance.now(), fV[1] = VV, fV[2] = XV, fV[3] = PV, fV[4] = tV, pV.frames.push(fV)
      }
      change(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), VV, XV)
      }
      changeAt(VV, XV, PV) {
        const tV = this.rings;
        if (null === tV) return;
        const pV = this.sample;
        pV[0] = VV, pV[1] = XV, pV[2] = PV, tV.changes.push(pV)
      }
      dumpText() {
        var VV, XV;
        const PV = this.rings;
        return [`look records (${this.startedClient}): ${bV.join(",")}`, ...null !== (VV = null === PV || void 0 === PV ? void 0 : PV.steps.lines()) && void 0 !== VV ? VV : [], `mousemove events: ${kV.join(",")}`, ...null !== (XV = null === PV || void 0 === PV ? void 0 : PV.events.lines()) && void 0 !== XV ? XV : []].join("\n")
      }
      toJson(VV, XV) {
        var PV;
        const pV = VV - 6e4,
          fV = this.rings,
          IV = function(VV, XV) {
            var PV;
            let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const fV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.rows(tV, pV)) && void 0 !== PV ? PV : [];
            return {
              columns: XV,
              fromMs: 0 === fV.length ? null : fV[0][tV],
              rows: fV
            }
          };
        return {
          version: tV.c,
          client: null !== (PV = this.startedClient) && void 0 !== PV ? PV : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: VV,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          jn: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...XV,
          outcomes: gV,
          frameKinds: jV,
          changes: ZV,
          lookSteps: IV(null === fV || void 0 === fV ? void 0 : fV.steps, bV),
          mouseMoves: IV(null === fV || void 0 === fV ? void 0 : fV.events, kV, 1),
          frames: IV(null === fV || void 0 === fV ? void 0 : fV.frames, LV),
          cameraSets: IV(null === fV || void 0 === fV ? void 0 : fV.cameraSets, TV),
          pageChanges: IV(null === fV || void 0 === fV ? void 0 : fV.changes, wV)
        }
      }
      save(VV) {
        const XV = JSON.stringify(this.toJson(performance.now(), VV));
        (0, pV.d)(new Blob([XV], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10624: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => IV,
      m: () => SV,
      n: () => gV
    });
    var tV = PV(32);
    const pV = "touchSprintChanged";
    let fV = !0;

    function IV() {
      return fV
    }

    function SV(VV) {
      VV !== fV && (fV = VV, tV.j.mZ(pV, VV))
    }

    function gV(VV, XV) {
      return null !== VV && null !== XV && VV > XV
    }
  },
  53326: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      h: () => pV
    });
    const tV = ["recording", "freecam", "keyframe"];

    function pV() {
      const VV = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(VV[1]) << 32n | BigInt(VV[0])
    }
  },
  36370: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      e: () => gV
    });
    var tV = PV(24);
    const pV = 24,
      fV = "farNametags",
      IV = 1e5;

    function SV() {
      var VV;
      return null === (VV = tV.b.get("showDistantNametags")) || void 0 === VV || VV
    }

    function gV() {
      var VV;
      return null !== (VV = function() {
        const VV = new URLSearchParams(window.location.search).get(fV),
          XV = null === VV || "" === VV ? NaN : Number(VV);
        return Number.isFinite(XV) && XV >= 0 ? Math.min(XV, IV) : null
      }()) && void 0 !== VV ? VV : SV() ? 0 : pV
    }
  },
  44947: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      blockIdOf: () => Zj.e,
      clearWasmCameraScreen: () => lp,
      creativeItemIds: () => st.creativeItemIds,
      decodeMapSettings: () => kj,
      drainTextRerasters: () => Xg.b,
      enchantmentPerksOf: () => st.enchantmentPerksOf,
      endGameHost: () => Ej,
      followCursorAim: () => bj,
      followMenuPrefs: () => Ef,
      loadAudio: () => sj,
      loadClientGame: () => ej,
      loadTextIcons: () => Xg.e,
      rasterText: () => Vg.b,
      readBoardToEdit: () => jj,
      readDrawCensus: () => Lj.f,
      setTextHost: () => Xg.o,
      setTextLocalPlayer: () => Xg.p,
      showInCreativeInvenOf: () => st.showInCreativeInvenOf,
      startGameHost: () => lj,
      startShellAnalytics: () => Ij,
      startSkyFeed: () => lg,
      textChanged: () => Xg.v,
      warmText: () => Vg.g,
      wasmCameraScreen: () => Cp
    });
    PV(39393);
    var tV = PV(24),
      pV = PV(39682),
      fV = PV(42133),
      IV = PV(32),
      SV = PV(5209),
      gV = PV(39680),
      jV = PV(1458),
      ZV = PV(670),
      cV = PV(41125),
      bV = PV(6229),
      kV = PV(39019),
      LV = PV(43896);
    const TV = LV.Jb / 4,
      wV = LV.t.PlaySound,
      nV = LV.t.SoundReset,
      eV = bV.X.ReplayFailed,
      sV = bV.X.RecorderEvent;
    class YV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = VV, this.memory = XV, this.audio = PV, this.serverIds = new Int32Array(256).fill(LV.Xc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(LV.x.BYTES)), this.renderPtr = 0, this.yc = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new LV._(VV, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.QIV(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(VV, XV) {
        const PV = this.eventView();
        return new Uint8Array(PV.buffer, PV.byteOffset + VV, XV)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return LV.x.localId(this.apiView, 0)
      }
      localDeaths() {
        return LV.x.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const VV = this.apiView,
          XV = LV.x.entRenderPtr(VV, 0),
          PV = LV.x.entVisPtr(VV, 0),
          tV = LV.x.entCapacity(VV, 0);
        if (XV !== this.renderPtr || PV !== this.visPtr || tV !== this.yc || this.renderBuffer !== this.buffer) {
          this.renderPtr = XV, this.visPtr = PV, this.yc = tV, this.renderBuffer = this.buffer;
          const VV = this.memoryView(Float32Array, XV, tV * TV, "the render array"),
            pV = this.memoryView(Uint8Array, PV, tV, "the visibility array");
          this.renderCapacity = VV && pV ? tV : 0, this.render = VV && pV ? VV : new Float32Array(0), this.vis = VV && pV ? pV : new Uint8Array(0)
        }
      }
      memoryView(VV, XV, PV, tV) {
        try {
          return (0, kV.p)(VV, this.memory().buffer, XV, PV, tV)
        } catch (pV) {
          return this.keepCorruption(pV), null
        }
      }
      memoryData(VV, XV, PV, tV) {
        try {
          return (0, kV.f)(this.memory().buffer, VV, XV, PV, tV)
        } catch (pV) {
          return this.keepCorruption(pV), null
        }
      }
      scratchData(VV, XV) {
        const PV = this.scratch(),
          tV = this.scratchView;
        return (null === tV || void 0 === tV ? void 0 : tV.buffer) === this.memory().buffer && tV.byteOffset === PV && tV.byteLength >= VV ? tV : (this.scratchView = this.memoryData(PV, VV, 8, XV), this.scratchView)
      }
      reportCorruption(VV) {
        this.keepCorruption(new kV.d(VV))
      }
      keepCorruption(VV) {
        if (!(VV instanceof kV.d)) throw VV;
        this.corruption ??= VV
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(VV, XV, PV) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: tV,
          len: pV
        } = VV;
        this.eventsPtr = tV, this.eventsLen = pV, this.eventsBuffer = null;
        const fV = this.eventView();
        for (let jV = 0; jV < pV;) {
          const VV = fV.getUint32(jV, !0),
            PV = 65535 & VV,
            tV = VV >>> 16,
            pV = jV + bV.W;
          if (PV === LV.t.EntitySpawned) {
            var IV;
            if (tV !== LV.Qb.BYTES) throw OV(PV, jV, tV);
            const VV = LV.Qb.serverId(fV, pV);
            this.spawned(VV, LV.Qb.index(fV, pV), LV.Qb.kind(fV, pV)), null === (IV = XV.entityAdded) || void 0 === IV || IV.call(XV, VV)
          } else if ((PV === LV.t.ChunkSlot || PV === LV.t.EntityInfoChanged) && !(0, LV.le)(PV, fV, pV, tV, XV)) throw OV(PV, jV, tV);
          jV = pV + (0, bV.Ie)(tV)
        }
        try {
          var SV;
          null === (SV = XV.afterPrescan) || void 0 === SV || SV.call(XV), this.throwCorruption(), !PV() && this.dispatch(VV, XV, PV) && (this.throwCorruption(), this.applyListener(), XV.afterWalk(VV.kind)), this.throwCorruption()
        } catch (gV) {
          throw gV instanceof kV.d && (this.corruption ??= gV), gV
        } finally {
          PV() || null !== this.corruption || this.applyDespawns(pV, XV)
        }
      }
      applyDespawns(VV, XV) {
        const PV = this.eventView();
        for (let pV = 0; pV < VV;) {
          const VV = PV.getUint32(pV, !0),
            fV = pV + bV.W;
          if ((65535 & VV) === LV.t.EntityDespawned && VV >>> 16 === LV.Qb.BYTES) {
            const VV = LV.Qb.serverId(PV, fV);
            var tV;
            if (this.despawned(VV, LV.Qb.index(PV, fV))) null === (tV = XV.entityRemoved) || void 0 === tV || tV.call(XV, VV)
          }
          pV = fV + (0, bV.Ie)(VV >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(VV, XV, PV) {
        const {
          len: tV,
          net: pV,
          netOffsets: fV
        } = VV;
        let IV = this.eventView(),
          SV = 0;
        for (let lV = 0; lV < tV;) {
          const VV = IV.getUint32(lV, !0),
            tV = 65535 & VV,
            FV = VV >>> 16,
            KV = lV + bV.W;
          let rV = !1;
          if (SV < pV.length && fV[SV] === lV) XV.netEvent(pV[SV]), SV++, rV = !0;
          else if (tV === bV.X.LocalPlayerBound) {
            var gV;
            if (FV !== bV.Pb) throw OV(tV, lV, FV);
            null === (gV = XV.localPlayerBound) || void 0 === gV || gV.call(XV, IV.getInt32(KV, !0)), rV = !0
          } else if (tV === bV.X.LocalHurt) {
            var jV;
            if (FV !== bV.Lb) throw OV(tV, lV, FV);
            null === (jV = XV.localHurt) || void 0 === jV || jV.call(XV, IV.getInt32(KV, !0), IV.getFloat32(KV + 4, !0), IV.getUint32(KV + 8, !0)), rV = !0
          } else if (tV === bV.X.AttackHit) {
            var ZV;
            if (FV !== bV.c) throw OV(tV, lV, FV);
            const VV = IV.getFloat32(KV, !0),
              PV = IV.getFloat32(KV + 4, !0),
              pV = IV.getFloat32(KV + 8, !0),
              fV = IV.getUint32(KV + 12, !0);
            null === (ZV = XV.attackHit) || void 0 === ZV || ZV.call(XV, VV, PV, pV, 0 !== (fV & bV.l.Crit), 0 !== (fV & bV.l.HitSelf))
          } else if (tV === bV.X.PhysicsType) {
            var cV;
            if (FV !== bV.tc) throw OV(tV, lV, FV);
            null === (cV = XV.physicsType) || void 0 === cV || cV.call(XV, IV.getUint32(KV, !0), IV.getInt32(KV + 4, !0)), rV = !0
          } else if (tV === bV.X.VehicleEffect) {
            var kV;
            const VV = EV(IV, KV, FV);
            if (null === VV) throw OV(tV, lV, FV);
            null === (kV = XV.vehicleEffect) || void 0 === kV || kV.call(XV, VV.op, VV.name, VV.icon, VV.level, VV.durationMs), rV = !0
          } else if (tV === bV.X.ZoomChanged) {
            var TV;
            if (FV !== bV.pe) throw OV(tV, lV, FV);
            null === (TV = XV.zoomChanged) || void 0 === TV || TV.call(XV, IV.getFloat32(KV, !0), IV.getUint8(KV + 4)), rV = !0
          } else if (tV === bV.X.ZoomDisabled) {
            var YV;
            if (0 !== FV) throw OV(tV, lV, FV);
            null === (YV = XV.zoomDisabled) || void 0 === YV || YV.call(XV), rV = !0
          } else if (tV === bV.X.BhopDisabled) {
            var UV;
            if (0 !== FV) throw OV(tV, lV, FV);
            null === (UV = XV.bhopDisabled) || void 0 === UV || UV.call(XV), rV = !0
          } else if (tV === bV.X.GameCamera) {
            var CV;
            null === (CV = XV.gameCamera) || void 0 === CV || CV.call(XV, new Uint8Array(IV.buffer, IV.byteOffset + KV, FV).slice()), rV = !0
          } else if (tV === LV.t.ChunkSlot || tV === LV.t.EntityInfoChanged);
          else if (tV >= wV && tV <= nV) {
            if (this.audio && !this.audio.onAudioEvent(tV, IV, KV, FV)) throw OV(tV, lV, FV)
          } else if (tV >= eV && tV <= sV) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(tV, IV, KV, FV)) throw OV(tV, lV, FV);
              rV = !0
            }
          } else if (tV >= LV.ld && tV <= LV.pd && tV !== bV.X.EnvLighting) {
            if (!(0, LV.le)(tV, IV, KV, FV, XV)) throw OV(tV, lV, FV);
            rV = !0
          }
          if (rV) {
            if (PV()) return !1;
            IV = this.eventView()
          }
          lV = KV + (0, bV.Ie)(FV)
        }
        return !PV()
      }
      applyListener() {
        var VV;
        if (!this.audio) return;
        const XV = LV.x.audioViewPtr(this.apiView, 0),
          PV = this.memory().buffer;
        let tV = this.audioView;
        (null === (VV = tV) || void 0 === VV ? void 0 : VV.buffer) === PV && tV.byteOffset === XV || (tV = (0, kV.f)(PV, XV, LV.y.BYTES, 8, "the audio view"), this.audioView = tV), tV && this.audio.applyListener(tV)
      }
      indexOf(VV) {
        return this.indexById.get("number" === typeof VV ? VV : +VV)
      }
      isLocal(VV) {
        return VV !== LV.Xc && VV === LV.x.localId(this.apiView, 0)
      }
      jU(VV) {
        const XV = [0, 0, 0];
        return this.readPosition("number" === typeof VV ? VV : +VV, XV) ? XV : null
      }
      readPosition(VV, XV) {
        const PV = this.apiView;
        if (void 0 !== this.indexById.get(VV) && this.isLocal(VV)) {
          for (let VV = 0; VV < 3; VV++) XV[VV] = LV.x.localPos(PV, 0, VV);
          return !0
        }
        return this.readDrawnPosition(VV, XV)
      }
      readDrawnPosition(VV, XV) {
        const PV = this.apiView,
          tV = this.indexById.get(VV);
        if (void 0 === tV || tV >= this.renderCapacity) return XV[0] = XV[1] = XV[2] = NaN, !1;
        const pV = tV * TV;
        for (let fV = 0; fV < 3; fV++) XV[fV] = this.render[pV + fV] + LV.x.origin(PV, 0, fV);
        return !0
      }
      checkValid(VV) {
        return void 0 !== this.indexOf(VV)
      }
      isAlive(VV) {
        const XV = this.indexOf(VV);
        if (void 0 === XV) return null;
        if (this.ensureViews(), XV >= this.renderCapacity) return null;
        const PV = this.vis[XV];
        return 0 === PV ? null : 0 !== (PV & LV.ke.Alive)
      }
      getEntityType(VV) {
        const XV = this.indexOf(VV);
        return void 0 === XV ? this.isLocal("number" === typeof VV ? VV : +VV) ? "Player" : null : CV(this.kinds[XV])
      }
      spawned(VV, XV, PV) {
        if (XV >= 1048576) throw new kV.d(`entity ${VV} spawned at index ${XV}`);
        this.ensureIndex(XV), this.serverIds[XV] === VV && null !== this.idStr[XV] || (this.idStr[XV] = String(VV)), this.serverIds[XV] = VV, this.kinds[XV] = PV, this.indexById.set(VV, XV)
      }
      despawned(VV, XV) {
        let PV = !1;
        return this.indexById.get(VV) === XV && (this.indexById.delete(VV), PV = !0), XV < this.serverIds.length && this.serverIds[XV] === VV && (this.serverIds[XV] = LV.Xc, this.kinds[XV] = 0, this.idStr[XV] = null), PV
      }
      ensureIndex(VV) {
        const XV = this.serverIds.length;
        if (VV < XV) return;
        let PV = 2 * XV;
        for (; PV <= VV;) PV *= 2;
        const tV = new Int32Array(PV).fill(LV.Xc);
        tV.set(this.serverIds), this.serverIds = tV;
        const pV = new Uint16Array(PV);
        pV.set(this.kinds), this.kinds = pV;
        for (let fV = XV; fV < PV; fV++) this.idStr.push(null)
      }
      eventView() {
        const VV = this.memory().buffer;
        return VV !== this.eventsBuffer && (this.eventsBuffer = VV, this.events = new DataView(VV, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const VV = this.memory().buffer;
        this.buffer = VV, this.viewPtr < 0 && (this.viewPtr = this.core.DfV()), this.view = new DataView(VV, this.viewPtr, LV.x.BYTES), this.rereadDirectory()
      }
    }

    function UV(VV) {
      return VV >>> LV.e === LV.w.Item
    }

    function CV(VV) {
      var XV, PV;
      const tV = VV & LV.g;
      switch (VV >>> LV.e) {
        case LV.w.Lifeform:
          return null !== (XV = ZV.o[tV]) && void 0 !== XV ? XV : null;
        case LV.w.Throwable:
          return null !== (PV = cV.o[tV]) && void 0 !== PV ? PV : null;
        case LV.w.Mesh:
          return "Mesh";
        case LV.w.Audio:
          return "AudioEntity";
        case LV.w.Item:
          return "Item";
        default:
          return null
      }
    }
    const lV = new TextDecoder;

    function EV(VV, XV, PV) {
      if (PV < bV.Ud.HEAD_BYTES) return null;
      const tV = VV.getUint32(XV, !0),
        pV = VV.getUint32(XV + 20, !0),
        fV = VV.getUint32(XV + 24, !0),
        IV = bV.Ud.HEAD_BYTES + (0, bV.Ie)(pV);
      if (tV !== bV.Ud.UPDATE && tV !== bV.Ud.REMOVE || pV > PV || IV + fV > PV) return null;
      const SV = (PV, tV) => lV.decode(new Uint8Array(VV.buffer, VV.byteOffset + XV + PV, tV)),
        gV = VV.getFloat64(XV + 12, !0);
      return {
        op: tV,
        level: VV.getFloat64(XV + 4, !0),
        durationMs: Number.isNaN(gV) ? null : gV,
        name: SV(bV.Ud.HEAD_BYTES, pV),
        icon: SV(IV, fV)
      }
    }

    function OV(VV, XV, PV) {
      return new kV.d(`event ${VV} at ${XV} of ${PV} bytes`)
    }
    var FV = PV(7922),
      KV = PV(411),
      rV = PV(1379),
      WV = PV(42128),
      dV = PV(39705),
      aV = PV(2318),
      iV = PV(44125),
      zV = PV(2263),
      uV = PV(39586),
      vV = PV(42172),
      DV = PV(42156),
      BV = PV(42143),
      QV = PV(43931),
      oV = PV(3707),
      hV = PV(42167);

    function qV(VV) {
      if (!(0, hV.d)(VV)) return null;
      const XV = Number(VV);
      return (0 | XV) === XV ? XV : null
    }
    class GV {
      constructor(VV) {
        this.api = VV, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, BV.l)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Qf = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = LV.Xc, this.localName = String(LV.Xc)
      }
      readView() {
        this.defaultPoseRead = !1, this.Qf = null;
        const VV = this.api.queries.directorView() >= LV.Bb.BYTES ? this.api.scratchData(LV.Bb.BYTES, "the director's view") : null;
        null !== VV && (this.defaultFov = (0, zV.G)(LV.Bb.fov(VV, 0)), this.baseFov = (0, zV.G)(LV.Bb.baseFov(VV, 0)), this.aspect = LV.Bb.aspect(VV, 0), this.bodyHeading = LV.Bb.bodyHeading(VV, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(VV) {
        this.viewHeading = VV
      }
      get localPlayerId() {
        const VV = LV.x.localId(this.api.apiView, 0);
        return VV !== this.localId && (this.localId = VV, this.localName = String(VV)), this.localName
      }
      getEntityPosition(VV) {
        return this.readEntity(VV) ? this.entityFeet : null
      }
      getEntityAimPoint(VV) {
        return this.readEntity(VV) ? this.entityAim : null
      }
      getEntityHeading(VV) {
        const XV = qV(VV);
        if (null === XV) return null;
        const PV = LV.x.localId(this.api.apiView, 0);
        return XV === PV && PV !== LV.Xc ? this.viewHeading : this.readEntity(VV) ? this.entityHeading : null
      }
      getEntityPitch(VV) {
        return this.readEntity(VV) ? this.entityPitch : null
      }
      getEntityLookHeading(VV) {
        return this.readEntity(VV) ? this.entityLookHeading : null
      }
      raycastTerrain(VV, XV, PV) {
        const tV = this.api.queries.cameraSweep(VV[0], VV[1], VV[2], XV[0], XV[1], XV[2], PV);
        return tV < PV - 1e-6 ? tV : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const VV = this.defaultPose;
        VV.fov = this.defaultFov;
        const XV = this.api.queries.directorDefaultPose() >= LV.sb.BYTES ? this.api.scratchData(LV.sb.BYTES, "the director's default pose") : null;
        if (null === XV) return VV;
        for (let PV = 0; PV < 3; PV++) VV.position[PV] = LV.sb.eye(XV, 0, PV);
        return VV.heading = LV.sb.heading(XV, 0), VV.pitch = LV.sb.pitch(XV, 0), VV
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
      readEntity(VV) {
        const XV = qV(VV);
        if (null === XV) return !1;
        if (XV === this.Qf) return this.entityLive;
        this.Qf = XV;
        const PV = this.api.queries.directorEntity(XV) >= LV.tb.BYTES ? this.api.scratchData(LV.tb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== PV, null === PV) return !1;
        for (let fV = 0; fV < 3; fV++) this.entityFeet[fV] = LV.tb.feet(PV, 0, fV), this.entityAim[fV] = this.entityFeet[fV];
        this.entityAim[1] += LV.tb.eyeHeight(PV, 0), this.entityHeading = LV.tb.heading(PV, 0);
        const tV = LV.tb.pitch(PV, 0);
        this.entityPitch = Number.isNaN(tV) ? null : tV;
        const pV = LV.tb.lookHeading(PV, 0);
        return this.entityLookHeading = Number.isNaN(pV) ? null : pV, !0
      }
    }
    const JV = {
        mode: "default"
      },
      NV = {
        show: () => {},
        clear: () => {}
      };

    function RV() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class MV {
      constructor(VV) {
        this.options = VV, this.uc = void 0, this.director = void 0, this.latest = JV, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          iG: 0,
          vG: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = LV.pb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Sw = new Int32Array(3 * LV.Rd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * LV.Rd), this.uc = new GV(VV.api), this.director = new DV.b(this.uc)
      }
      settingsChanged(VV) {
        let XV = JV;
        if (VV.length > 0) try {
          XV = (0, QV.e)(VV)
        } catch {}
        this.latest = XV, this.pending = XV
      }
      call(VV, XV, PV, tV, pV, fV) {
        var IV, SV;
        this.holding = !1;
        const gV = this.answeredPose && 0 === (tV & LV.xb.Held);
        let jV;
        try {
          jV = this.answer(VV, XV, PV, tV, pV, fV), this.threw = !1
        } catch (ZV) {
          this.options.reportError(ZV);
          jV = !this.threw && this.answeredPose && !gV ? this.sendLastPose() : LV.pb.None, this.threw = !0
        }
        return this.answeredPose = jV !== LV.pb.None, this.holding = this.answeredPose && !gV, null === (IV = (SV = this.options).showFacing) || void 0 === IV || IV.call(SV, this.holding ? this.facing : null), jV
      }
      holdsView() {
        return this.holding
      }
      answer(VV, XV, PV, tV, pV, fV) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          uc: IV
        } = this;
        IV.readView();
        if (0 !== (tV & LV.xb.Held) || IV.setViewHeading((0, uV.B)(IV.bodyHeading)), void 0 !== this.pending) {
          const VV = this.pending;
          this.pending = void 0, this.director.setSettings(VV), this.syncShownSettings()
        }
        this.readLook((0, oV.h)(XV), (0, oV.h)(PV), tV, (0, oV.h)(pV), (0, oV.h)(fV));
        const SV = this.director.update(VV / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !SV) return LV.pb.None;
        const gV = this.lastPose;
        return (0, BV.h)(SV.position, gV.position), gV.heading = (0, uV.B)(SV.heading), gV.pitch = (0, uV.h)(SV.pitch), gV.fovRadians = (0, zV.k)(SV.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return LV.pb.Pose;
        switch (this.facing) {
          case "camera":
            return LV.pb.FaceCamera;
          case "cursor":
            return LV.pb.FaceCursor;
          default:
            return LV.pb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: VV,
          heading: XV,
          pitch: PV,
          fovRadians: tV
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(VV[0], VV[1], VV[2], XV, PV, tV) ? LV.pb.None : this.lastAnswer
      }
      afterFrame(VV) {
        VV ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = JV, this.idle()
      }
      restart() {
        const VV = this.holding;
        this.idle(), this.holding = VV
      }
      idle() {
        var VV, XV;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new DV.b(this.uc), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (VV = (XV = this.options).showFacing) || void 0 === VV || VV.call(XV, null), this.setCentres(0)
      }
      syncShownSettings() {
        const VV = this.director.getSettings();
        if (VV === this.shownSettings) return;
        this.shownSettings = VV;
        const XV = (0, vV.f)(VV);
        this.facing = XV.facing, this.mouseTurns = XV.mouseTurns
      }
      readLook(VV, XV, PV, tV, pV) {
        const fV = this.look,
          IV = 0 !== (PV & LV.xb.LookPointed);
        if (null === this.mouseTurns && !IV) return fV.iG = 0, fV.vG = 0, void(fV.pointedAt = void 0);
        let SV;
        IV && (this.pointedAt.heading = tV, this.pointedAt.pitch = pV, SV = this.pointedAt);
        const {
          uc: gV
        } = this;
        gV.setViewHeading((0, vV.c)(gV.getViewHeading(), VV, XV, SV, "look" === this.mouseTurns, fV))
      }
      writeCentres(VV) {
        const XV = this.next,
          PV = Math.min(VV.length, LV.Rd);
        for (let tV = 0; tV < PV; tV++)
          for (let PV = 0; PV < 3; PV++) XV[3 * tV + PV] = Math.floor(VV[tV][PV] / LV.G);
        this.setCentres(PV)
      }
      setCentres(VV) {
        const {
          Sw: XV,
          next: PV
        } = this;
        let tV = VV === this.centresLen;
        for (let pV = 0; tV && pV < 3 * VV; pV++) tV = XV[pV] === PV[pV];
        tV || (XV.fill(0), XV.set(PV.subarray(0, 3 * VV)), this.centresLen = VV, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const VV = this.options.cmd();
        null !== VV && (0, LV.Kf)(VV, 0, this.Sw, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var VV, XV, PV;
        return null !== (VV = null === (XV = (PV = this.options).screen) || void 0 === XV ? void 0 : XV.call(PV)) && void 0 !== VV ? VV : NV
      }
      hidden() {
        var VV;
        return (null !== (VV = this.options.isPageHidden) && void 0 !== VV ? VV : RV)()
      }
      now() {
        var VV, XV, PV;
        return null !== (VV = null === (XV = (PV = this.options).now) || void 0 === XV ? void 0 : XV.call(PV)) && void 0 !== VV ? VV : performance.now()
      }
    }
    var AV = PV(42065),
      yV = PV(39027);
    const xV = LV.G * LV.G * LV.G,
      HV = Math.log2(LV.G),
      mV = LV.G - 1,
      VX = 65535,
      XX = LV.R.BYTES / 4,
      PX = new Uint16Array(xV);

    function tX(VV, XV, PV) {
      return VV * LV.G * LV.G + XV * LV.G + PV
    }
    class pX {
      constructor(VV) {
        this.chunk = VV
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(VV, XV, PV) {
        return tX(VV, XV, PV)
      }
    }
    class fX {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class IX {
      constructor(VV, XV, PV, tV) {
        this.table = VV, this.slot = XV, this.generation = PV, this.epoch = tV, this.Hb = new pX(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = PX, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get tT() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Hk() {
        const VV = this.gameVoxels(),
          XV = this.layers ??= new Uint16Array(LV.G);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let PV = 0; 0 !== this.staleLayers; PV++) {
          const tV = 1 << PV;
          0 !== (this.staleLayers & tV) && (this.staleLayers &= ~tV, XV[PV] = SX(VV, PV))
        }
        return XV
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const VV = this.voxelData(),
          XV = this.writes;
        if (null === XV || 0 === XV.ids.size) return VV;
        if (XV.from !== VV) {
          const PV = XV.patched ??= new Uint16Array(xV);
          PV.set(VV);
          for (const [VV, tV] of XV.ids) PV[VV] = tV;
          XV.from = VV
        }
        return XV.patched
      }
      written(VV) {
        var XV;
        return null === (XV = this.writes) || void 0 === XV ? void 0 : XV.ids.get(VV)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(VV, XV, PV) {
        const tV = this.writes ??= new fX;
        tV.ids.set(VV, XV), PV && tV.cleared.add(VV), null !== tV.from && (tV.patched[VV] = XV);
        const pV = 1 << (VV >> HV & mV);
        tV.layers |= pV, this.staleLayers |= pV, this.writeCount++
      }
      clearWrites() {
        const VV = this.writes;
        null !== VV && (this.staleLayers |= VV.layers, VV.ids.clear(), VV.cleared.clear(), VV.layers = 0, VV.from = null)
      }
      dataCleared(VV) {
        var XV;
        return !0 === (null === (XV = this.writes) || void 0 === XV ? void 0 : XV.cleared.has(VV))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const VV = this.table.slotWords(),
          XV = this.slot * XX;
        if (this.epoch !== this.table.epoch || XV + XX > VV.length || 0 === VV[XV + 3] || VV[XV + 2] !== this.generation) return this.data = PX, this.dataPtr = 0, PX;
        this.version = VV[XV + 1];
        const PV = VV[XV + 0],
          tV = VV.buffer;
        return PV === this.dataPtr && tV === this.dataBuffer || (this.dataPtr = PV, this.dataBuffer = tV, this.data = this.table.voxelsAt(tV, PV)), this.data
      }
    }

    function SX(VV, XV) {
      const PV = VV[XV * LV.G];
      for (let tV = 0; tV < LV.G; tV++) {
        const pV = tX(tV, XV, 0);
        for (let XV = 0; XV < LV.G; XV++)
          if (VV[pV + XV] !== PV) return VX
      }
      return PV
    }
    const gX = new Uint32Array(0);

    function jX(VV, XV, PV) {
      return tX(VV & mV, XV & mV, PV & mV)
    }
    class ZX {
      constructor(VV, XV) {
        this.memory = VV, this.apiView = XV, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = gX, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = gX, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(VV, XV, PV, tV, pV, fV) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, fV === LV.T.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (fV !== LV.T.Stored && fV !== LV.T.Unloaded) throw new kV.d(`ChunkSlot flags ${fV}`);
        const IV = (0, yV.b)(VV, XV, PV);
        if (IV < 0) return;
        if (fV === LV.T.Unloaded) return void this.chunks.delete(IV);
        const SV = this.chunks.get(IV);
        (null === SV || void 0 === SV ? void 0 : SV.slot) === tV && SV.generation === pV || this.chunks.set(IV, new IX(this, tV, pV, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const VV = this.apiView(),
          XV = LV.x.chunkSlotsPtr(VV, 0),
          PV = LV.x.chunkSlotsLen(VV, 0);
        XV === this.slotsPtr && PV === this.slotsLen || (this.slotsPtr = XV, this.slotsLen = PV, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const VV = this.apiView(),
          XV = LV.x.walkThroughPtr(VV, 0),
          PV = LV.x.walkThroughLen(VV, 0);
        XV === this.walkPtr && PV === this.walkLen || (this.walkPtr = XV, this.walkLen = PV, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const VV of this.written) VV.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const VV = this.memory().buffer;
        var XV;
        VV !== this.slotsBuffer && (this.slotsBuffer = VV, this.slots = null !== (XV = (0, kV.p)(Uint32Array, VV, this.slotsPtr, this.slotsLen * XX, "the chunk directory")) && void 0 !== XV ? XV : gX);
        return this.slots
      }
      voxelsAt(VV, XV) {
        try {
          var PV;
          return null !== (PV = (0, kV.p)(Uint16Array, VV, XV, xV, "a chunk's voxels")) && void 0 !== PV ? PV : PX
        } catch (tV) {
          if (!(tV instanceof kV.d)) throw tV;
          return this.corruption ??= tV, PX
        }
      }
      chunk(VV, XV, PV) {
        var tV;
        return null !== (tV = this.chunks.get((0, yV.b)(VV, XV, PV))) && void 0 !== tV ? tV : null
      }
      isLoaded(VV, XV, PV) {
        return void 0 !== this.chunkAt(Math.floor(VV), Math.floor(XV), Math.floor(PV))
      }
      rS(VV, XV, PV) {
        var tV;
        const pV = Math.floor(VV),
          fV = Math.floor(XV),
          IV = Math.floor(PV),
          SV = this.chunkAt(pV, fV, IV);
        if (!SV) return 0;
        const gV = jX(pV, fV, IV);
        return null !== (tV = SV.written(gV)) && void 0 !== tV ? tV : SV.voxelData()[gV]
      }
      setOverlay(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const fV = this.chunkAt(VV, XV, PV);
        return !!fV && (fV.hasWrites() || this.written.push(fV), fV.write(jX(VV, XV, PV), tV, pV), !0)
      }
      version(VV, XV, PV) {
        var tV, pV;
        return null !== (tV = null === (pV = this.chunks.get((0, yV.b)(VV, XV, PV))) || void 0 === pV ? void 0 : pV.tT) && void 0 !== tV ? tV : null
      }
      scan(VV, XV, PV, tV, pV, fV, IV, SV) {
        const gV = LV.G;
        let jV = 0;
        for (let ZV = Math.floor(XV / gV); ZV * gV < pV; ZV++) {
          const cV = ZV * gV,
            bV = Math.min(pV - cV, gV);
          for (let pV = Math.floor(VV / gV); pV * gV < tV; pV++) {
            const kV = pV * gV,
              LV = Math.min(tV - kV, gV);
            for (let tV = Math.floor(PV / gV); tV * gV < fV; tV++) {
              const TV = this.chunks.get((0, yV.b)(pV, ZV, tV));
              if (!TV) continue;
              const wV = tV * gV,
                nV = Math.max(PV - wV, 0),
                eV = Math.min(fV - wV, gV),
                sV = TV.Hk,
                YV = TV.gameVoxels();
              for (let PV = Math.max(XV - cV, 0); PV < bV; PV++) {
                const XV = sV[PV];
                if (XV === VX || 0 !== IV[XV]) {
                  jV++;
                  for (let XV = Math.max(VV - kV, 0); XV < LV; XV++) {
                    const VV = tX(XV, PV, 0);
                    for (let tV = nV; tV < eV; tV++) {
                      const pV = YV[VV + tV];
                      0 !== IV[pV] && SV.push(kV + XV, cV + PV, wV + tV, pV)
                    }
                  }
                }
              }
            }
          }
        }
        return jV
      }
      columnTops(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        (0, AV.c)(((VV, XV, PV) => {
          var tV;
          return null !== (tV = this.chunks.get((0, yV.b)(VV, XV, PV))) && void 0 !== tV ? tV : null
        }), VX, VV, XV, PV, tV, pV, fV, IV, SV, gV)
      }
      dataCleared(VV, XV, PV) {
        var tV;
        const pV = Math.floor(VV),
          fV = Math.floor(XV),
          IV = Math.floor(PV);
        return !0 === (null === (tV = this.chunkAt(pV, fV, IV)) || void 0 === tV ? void 0 : tV.dataCleared(jX(pV, fV, IV)))
      }
      isWalkThrough(VV) {
        if (!Number.isInteger(VV) || VV < 0 || VV > 65535) return !1;
        const XV = this.walkWords(),
          PV = VV >>> 5;
        return PV < XV.length && 1 === (XV[PV] >>> (31 & VV) & 1)
      }
      walkWords() {
        const VV = this.memory().buffer;
        var XV;
        VV !== this.walkBuffer && (this.walkBuffer = VV, this.walk = null !== (XV = (0, kV.p)(Uint32Array, VV, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== XV ? XV : gX);
        return this.walk
      }
      chunkAt(VV, XV, PV) {
        if ((0 | VV) !== VV || (0 | XV) !== XV || (0 | PV) !== PV) return;
        const tV = (0, yV.b)(VV >> HV, XV >> HV, PV >> HV);
        return tV !== this.lastKey && (this.lastKey = tV, this.lastChunk = this.chunks.get(tV)), this.lastChunk
      }
    }
    var cX = PV(41454),
      bX = PV(40689),
      kX = PV(41104),
      LX = PV(39269),
      TX = PV(39564),
      wX = PV(36374),
      nX = PV(42072),
      eX = PV(42074),
      sX = PV(219);
    const YX = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      UX = [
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
      CX = UX.map((VV => {
        let [XV] = VV;
        return XV
      })),
      lX = Uint8Array.from(UX, (VV => {
        let [, XV] = VV;
        return XV
      })),
      EX = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      OX = 8,
      FX = [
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
    var KX = PV(39218),
      rX = PV(39238),
      WX = PV(4265),
      dX = PV(39261),
      aX = PV(41920),
      iX = PV(39232),
      zX = PV(278);
    class uX {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zX.c;
        this.sound = VV, this.onError = XV, this.idle = PV, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = VV => {
          this.cancelIdle = null;
          try {
            if (VV.timeRemaining() >= 1) {
              let VV = this.queue.shift();
              for (; void 0 !== VV && !this.load(VV);) VV = this.queue.shift()
            }
          } catch (XV) {
            this.onError(XV)
          } finally {
            this.schedule()
          }
        }
      }
      preload(VV) {
        const XV = [...VV].sort(((VV, XV) => VV - XV));
        for (const PV of XV) this.asked.has(PV) || (this.asked.add(PV), this.queue.push(PV));
        this.schedule()
      }
      cancel() {
        var VV;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (VV = this.cancelIdle) || void 0 === VV || VV.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(VV) {
        const XV = this.sound(VV, !1),
          PV = this.sound(VV, !0),
          [tV, pV] = "unloaded" === XV.state() && "unloaded" !== PV.state() ? [PV, XV] : [XV, PV],
          fV = this.gen,
          IV = () => {
            try {
              fV === this.gen && "unloaded" === pV.state() && pV.load()
            } catch (VV) {
              this.onError(VV)
            }
          },
          SV = tV.state();
        return "unloaded" === SV ? (tV.once("load", IV), tV.load(), !0) : "unloaded" === pV.state() && ("loading" === SV ? (tV.once("load", IV), !1) : (pV.load(), !0))
      }
    }
    var vX = PV(44025);

    function DX(VV) {
      var XV;
      const PV = function(VV) {
        let XV = 0,
          PV = CX.length;
        for (; XV < PV;) {
          const tV = XV + PV >>> 1;
          CX[tV] < VV ? XV = tV + 1 : PV = tV
        }
        return XV
      }(VV);
      if ("" === VV || null === (XV = CX[PV]) || void 0 === XV || !XV.startsWith(VV)) return null;
      if (CX[PV] === VV) return [PV, 1];
      let tV = PV + 1;
      for (; tV < CX.length && CX[tV].startsWith(VV);) tV++;
      return [PV, tV - PV]
    }

    function BX(VV) {
      let [XV, PV] = VV, tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === PV ? XV : XV + Math.floor(tV() * PV)
    }

    function QX(VV) {
      for (const XV of FX)
        if (XV[0] <= VV && VV < XV[0] + XV[1]) return XV;
      return null
    }

    function oX(VV) {
      const XV = [];
      for (const PV of VV) {
        const VV = DX(PV);
        if (null !== VV)
          for (let PV = VV[0]; PV < VV[0] + VV[1]; PV++) XV.push(PV)
      }
      return XV
    }

    function hX(VV) {
      const XV = [];
      for (let PV = 0; PV < lX.length; PV++) lX[PV] === VV && XV.push(PV);
      return XV
    }
    const qX = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      GX = sX.e.Ln * sX.e.playerEyeToHeightRatio,
      JX = [0, 0, -1, 0, 1, 0],
      NX = YX.indexOf("note");

    function RX(VV) {
      return VV >= 0 ? Math.min(1, VV) : 0
    }
    class MX {
      constructor(VV, XV, PV, tV, pV) {
        this.group = VV, this.loudness = XV, this.startMs = PV, this.howl = tV, this.host = pV, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const VV = this.host.alive(this.id);
        return VV ? 1e3 * this.howl.duration(this.id) / VV.rate : 0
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
    class AX {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          tV = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = VV, this.listener = XV, this.now = PV, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new iX.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: VV => this.aliveVoice(VV),
          started: VV => this.started.has(VV),
          drop: VV => {
            var XV;
            null === (XV = this.live.get(VV)) || void 0 === XV || XV.howl.stop(VV), this.forget(VV)
          }
        }, this.handlers = {
          playSound: (VV, XV, PV, tV, pV, fV, IV, SV, gV) => {
            if (tV >= CX.length) return;
            const jV = 0 !== (pV & LV.de.Loop);
            (0, WX.o)("audio") && CX[tV].startsWith("water") && (0, WX.i)("audio", `water: play ${CX[tV]} volume ${IV.toFixed(2)}${jV?" loop":""}${pV&LV.de.TwoD?"":" spatial (not the local player's)"}`), pV & LV.de.TwoD ? this.start(tV, !1, IV, fV, SV, jV, QX(tV)) : this.startSpatial(tV, IV, fV, SV, jV, VV, XV, PV, gV, this.earDistSq(VV, XV, PV), QX(tV))
          },
          soundPos: (VV, XV, PV, tV) => {
            const pV = this.core.get(tV);
            var fV;
            void 0 !== pV && (null === (fV = this.live.get(pV)) || void 0 === fV || fV.howl.pos(PV, XV, VV, pV))
          },
          soundSet: (VV, XV, PV, tV) => {
            const pV = this.core.get(VV),
              fV = void 0 === pV ? void 0 : this.live.get(pV);
            void 0 !== pV && fV && (this.setRel(pV, XV), fV.rate = PV, fV.howl.rate(PV, pV), fV.spatial && fV.howl.pannerAttr({
              refDistance: tV
            }, pV))
          },
          soundFade: (VV, XV, PV, tV) => {
            const pV = this.core.get(VV);
            void 0 !== pV && this.fade(pV, XV, PV, 0 !== (tV & LV.$d.StopAfter))
          },
          soundStop: VV => {
            const XV = this.core.get(VV);
            var PV;
            void 0 !== XV && (null === (PV = this.live.get(XV)) || void 0 === PV || PV.howl.stop(XV), this.forget(XV))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new uX(((VV, XV) => this.howl(VV, XV)), (VV => {
          this.errors++, console.error("Audio preload failed", VV)
        }), tV)
      }
      preload(VV) {
        this.loader.preload(VV)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let VV = 0; VV < CX.length; VV++) {
          if (rX.c.has(YX[lX[VV]])) continue;
          const XV = [];
          for (const PV of [!1, !0]) {
            const tV = yX(VV, PV),
              pV = this.howls.get(tV);
            void 0 !== pV && "loading" !== pV.state() && XV.push({
              key: tV,
              howl: pV
            })
          }
          if (XV.some((VV => {
              let {
                howl: XV
              } = VV;
              return "loaded" === XV.state()
            })))
            for (const {
                key: VV,
                howl: PV
              }
              of XV) this.howls.delete(VV), "loaded" === PV.state() ? (0, KX.g)(PV) : PV.unload()
        }
      }
      onAudioEvent(VV, XV, PV, tV) {
        if (VV < LV.t.PlaySound || VV > LV.t.SoundReset) return !1;
        try {
          return (0, LV.le)(VV, XV, PV, tV, this.handlers)
        } catch (pV) {
          return this.errors++, console.error("Audio event failed", pV), !0
        }
      }
      applyListener(VV) {
        const XV = 0 !== LV.y.underwater(VV, 0);
        XV !== this.underwater && (this.underwater = XV, this.listener.muffle(XV));
        const PV = 0 !== LV.y.waterNear(VV, 0);
        if (PV !== this.waterNear && (this.waterNear = PV, PV)) try {
          for (const VV of oX([aX.b])) {
            const XV = this.howl(VV, !1);
            "unloaded" === XV.state() && XV.load()
          }
        } catch (fV) {
          this.errors++, console.error("Audio preload failed", fV)
        }
        const tV = this.nextPose;
        for (let IV = 0; IV < 3; IV++) tV[2 - IV] = LV.y.listener(VV, 0, IV), tV[5 - IV] = LV.y.forward(VV, 0, IV), tV[8 - IV] = LV.y.up(VV, 0, IV);
        0 === tV[3] && 0 === tV[4] && 0 === tV[5] && tV.set(this.posed ? this.pose.subarray(3) : JX, 3);
        for (let IV = 0; IV < 9; IV++)
          if (!Number.isFinite(tV[IV])) return;
        const pV = this.pose;
        if (this.posed) {
          let VV = !0;
          for (let XV = 0; XV < 9 && VV; XV++) VV = tV[XV] === pV[XV];
          if (VV) return
        }
        this.listener.apply(tV) && (pV.set(tV), this.posed = !0)
      }
      playGame(VV, XV, PV, tV, pV, fV, IV) {
        const SV = DX(VV);
        if (null === SV) return vX.b;
        const gV = BX(SV),
          jV = SV[1] > 1 ? SV : null;
        if (!PV) {
          const {
            howl: VV,
            id: PV
          } = this.start(gV, !1, XV, 0, 1, IV, jV);
          return this.gameSound(VV, PV, !1)
        }
        const ZV = PV[0],
          cV = PV[1] + GX,
          bV = PV[2];
        if (!Number.isFinite(ZV) || !Number.isFinite(cV) || !Number.isFinite(bV)) return vX.b;
        let kV;
        if (tV) {
          const VV = ZV - tV[0],
            XV = cV - tV[1],
            PV = bV - tV[2];
          if (kV = VV * VV + XV * XV + PV * PV, kV > pV * pV) return vX.b
        } else kV = this.earDistSq(ZV, cV, bV);
        const LV = this.startSpatial(gV, XV, 0, 1, IV, ZV, cV, bV, fV, kV, jV);
        return LV ? this.gameSound(LV.howl, LV.id, !0) : vX.b
      }
      setMaster(VV, XV) {
        this.level = RX(VV);
        const PV = XV ? this.level : 0;
        if (PV !== this.master) {
          this.master = PV;
          for (const [VV, XV] of this.live) XV.fadeMs = 0, XV.gain = XV.rel * this.master, XV.howl.volume(XV.gain, VV)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const XV of [...this.core.values()]) {
          var VV;
          null === (VV = this.live.get(XV)) || void 0 === VV || VV.howl.stop(XV)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [VV, XV] of [...this.live]) XV.howl.stop(VV), this.forget(VV);
        this.core.clear()
      }
      gameSound(VV, XV, PV) {
        const tV = {
          stop: () => (this.live.has(XV) && VV.stop(XV), tV),
          fade: (VV, PV, pV) => {
            var fV, IV;
            const SV = this.level > 0 ? PV / this.level : PV > 0 && null !== (fV = null === (IV = this.live.get(XV)) || void 0 === IV ? void 0 : IV.rel) && void 0 !== fV ? fV : 0;
            return this.fade(XV, SV, pV, !1), tV
          },
          rate: PV => {
            const pV = this.live.get(XV);
            return pV && (pV.rate = function(VV) {
              return VV > 0 && VV < 1 / 0 ? VV : 1
            }(PV), VV.rate(pV.rate, XV)), tV
          },
          getVolume: () => {
            var VV, PV;
            return (null !== (VV = null === (PV = this.live.get(XV)) || void 0 === PV ? void 0 : PV.rel) && void 0 !== VV ? VV : 0) * this.level
          },
          getRelativeVolume: () => {
            var VV, PV;
            return null !== (VV = null === (PV = this.live.get(XV)) || void 0 === PV ? void 0 : PV.rel) && void 0 !== VV ? VV : 0
          },
          setRelativeVolume: VV => (this.setRel(XV, VV), tV),
          setPannerAttr: pV => {
            if (PV && this.live.has(XV)) {
              const PV = {
                ...qX,
                refDistance: LX.i
              };
              for (const [VV, XV] of Object.entries(pV)) "number" !== typeof XV && "string" !== typeof XV || (PV[VV] = XV);
              VV.pannerAttr({
                coneOuterAngle: PV.coneOuterAngle
              }, XV), VV.pannerAttr(PV, XV)
            }
            return tV
          },
          setPosition: pV => (PV && this.live.has(XV) && Number.isFinite(pV[0] + pV[1] + pV[2]) && VV.pos(pV[2], pV[1], pV[0], XV), tV)
        };
        return tV
      }
      startSpatial(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
        const cV = this.howl(VV, !0);
        let bV = null;
        if (!pV) {
          if (this.failed.has(cV)) return null;
          const PV = lX[VV] === NX ? null : (0, iX.i)(CX[VV]),
            tV = (0, iX.g)(RX(XV), Math.sqrt(jV), gV);
          if (bV = new MX(PV, tV, this.now(), cV, this.voiceHost), !this.voices.admit(bV)) return null
        }
        const kV = this.start(VV, !0, XV, PV, tV, pV, ZV);
        return bV && (bV.id = kV.id, bV.direct = "loaded" === cV.state() && !cV._playLock), cV.pannerAttr({
          coneOuterAngle: 360
        }, kV.id), cV.pannerAttr({
          ...qX,
          refDistance: gV
        }, kV.id), cV.pos(SV, IV, fV, kV.id), !pV && this.posed && (0, dX.g)() && (0, dX.d)(YX[lX[VV]], CX[VV], fV - this.pose[2], SV - this.pose[0]), kV
      }
      aliveVoice(VV) {
        const XV = this.live.get(VV);
        if (!XV) return;
        const PV = XV.howl._soundById(VV);
        if (PV && !PV._ended) return XV;
        this.forget(VV)
      }
      earDistSq(VV, XV, PV) {
        if (!this.posed) return 0;
        const tV = VV - this.pose[2],
          pV = XV - this.pose[1],
          fV = PV - this.pose[0];
        return tV * tV + pV * pV + fV * fV
      }
      start(VV, XV, PV, tV, pV, fV, IV) {
        const SV = RX(PV),
          gV = this.howl(VV, XV);
        "unloaded" === gV.state() && (gV.load(), null !== IV && this.loadPick(IV, XV));
        const jV = gV.play(KX.e),
          ZV = SV * this.master;
        return gV.volume(ZV, jV), this.live.set(jV, {
          howl: gV,
          rel: SV,
          gain: ZV,
          fadeFrom: ZV,
          fadeAt: 0,
          fadeMs: 0,
          rate: pV,
          handle: tV,
          spatial: XV,
          stopTimer: void 0
        }), 0 !== tV && this.core.set(tV, jV), 1 !== pV && gV.rate(pV, jV), fV && gV.loop(!0, jV), {
          howl: gV,
          id: jV
        }
      }
      loadPick(VV, XV) {
        let [PV, tV] = VV;
        for (let fV = PV; fV < PV + tV; fV++) {
          var pV;
          const VV = this.howl(fV, XV);
          "unloaded" === VV.state() && "loading" !== (null === (pV = this.howls.get(yX(fV, !XV))) || void 0 === pV ? void 0 : pV.state()) && VV.load()
        }
      }
      howl(VV, XV) {
        const PV = yX(VV, XV);
        let tV = this.howls.get(PV);
        if (!tV) {
          const pV = this.createHowl(CX[VV], XV);
          pV.on("end", (VV => {
            pV.loop(VV) || this.forget(VV)
          })), pV.on("stop", (VV => {
            this.forget(VV)
          })), pV.on("play", (VV => {
            this.live.has(VV) && this.started.add(VV)
          })), pV.on("loaderror", (VV => {
            if ("loaded" !== pV.state()) {
              this.failed.add(pV);
              for (const [VV, XV] of this.live) XV.howl === pV && this.forget(VV)
            } else "number" === typeof VV && this.forget(VV)
          })), this.howls.set(PV, pV), tV = pV
        }
        return tV
      }
      setRel(VV, XV) {
        const PV = this.live.get(VV);
        PV && (xX(PV), PV.fadeMs = 0, PV.rel = RX(XV), PV.gain = PV.rel * this.master, PV.howl.volume(PV.gain, VV))
      }
      fade(VV, XV, PV, tV) {
        const pV = this.live.get(VV);
        if (!pV) return;
        xX(pV);
        const {
          howl: fV
        } = pV, IV = this.gainNow(pV);
        pV.rel = RX(XV), pV.gain = pV.rel * this.master;
        const SV = PV > 0 ? Math.min(PV, 65535) : 0,
          gV = 0 === SV || IV === pV.gain;
        pV.fadeMs = gV ? 0 : SV, gV ? fV.volume(pV.gain, VV) : (pV.fadeFrom = IV, pV.fadeAt = this.now(), fV.fade(IV, pV.gain, SV, VV)), tV && (gV ? fV.stop(VV) : pV.stopTimer = setTimeout((() => {
          pV.stopTimer = void 0, fV.stop(VV)
        }), SV))
      }
      gainNow(VV) {
        if (VV.fadeMs > 0) {
          const XV = (this.now() - VV.fadeAt) / VV.fadeMs;
          if (XV < 1) return VV.fadeFrom + (VV.gain - VV.fadeFrom) * Math.max(0, XV);
          VV.fadeMs = 0
        }
        return VV.gain
      }
      forget(VV) {
        this.started.delete(VV);
        const XV = this.live.get(VV);
        XV && (xX(XV), this.live.delete(VV), 0 !== XV.handle && this.core.get(XV.handle) === VV && this.core.delete(XV.handle))
      }
    }

    function yX(VV, XV) {
      return 2 * VV + (XV ? 1 : 0)
    }

    function xX(VV) {
      void 0 !== VV.stopTimer && (clearTimeout(VV.stopTimer), VV.stopTimer = void 0)
    }
    var HX = PV(43918),
      mX = PV(42079);
    class VP {
      constructor(VV, XV, PV, tV) {
        this.key = VV, this.model = XV, this.host = tV, this.yc = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.aSV = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.KL = !1, this.yc = Math.max(1, Math.ceil(PV)), this.records = new Float32Array(this.yc * cX.e), this.isDirty = new Uint8Array(this.yc), this.tail = new Uint8Array(this.yc * LV.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(tV.cmd())
      }
      setOrigin(VV, XV, PV) {
        this.origin[0] = VV, this.origin[1] = XV, this.origin[2] = PV
      }
      markDirty(VV) {
        !this.KL && VV >= 0 && VV < this.yc && VV < LV.qc.Max && this.ML(VV, VV + 1)
      }
      commit(VV) {
        if (this.KL) return;
        (VV = Math.min(Math.max(Math.floor(VV), 0), this.yc, LV.qc.Max)) > this.count && this.ML(this.count, VV), this.count = VV;
        const {
          origin: XV,
          sentOrigin: PV,
          dirtyList: tV
        } = this, pV = this.aSV !== VV, fV = PV[0] !== XV[0] || PV[1] !== XV[1] || PV[2] !== XV[2];
        if (0 === tV.length && !pV && !fV) return;
        const IV = this.host.cmd();
        if (!IV || !this.make(IV)) return;
        const SV = tV.length,
          {
            records: gV,
            tailView: jV
          } = this;
        for (let ZV = 0; ZV < SV; ZV++) {
          const VV = tV[ZV],
            XV = VV * cX.e,
            PV = ZV * LV.qc.Bytes,
            pV = 0 !== gV[XV + cX.i] ? LV.qc.Hidden : 0;
          jV.setUint32(PV, (VV | pV) >>> 0, !0), jV.setFloat32(PV + 4, gV[XV], !0), jV.setFloat32(PV + 8, gV[XV + 1], !0), jV.setFloat32(PV + 12, gV[XV + 2], !0)
        }
        if ((0, LV.Ue)(IV, 0, this.key, VV, XV, SV, this.tailOf(SV))) {
          for (let VV = 0; VV < SV; VV++) this.isDirty[tV[VV]] = 0;
          tV.length = 0, this.aSV = VV, PV[0] = XV[0], PV[1] = XV[1], PV[2] = XV[2]
        }
      }
      grow(VV) {
        (VV = Math.ceil(VV)) <= this.yc || this.KL || (this.records = (0, mX.e)(this.records, new Float32Array(VV * cX.e)), this.isDirty = (0, mX.e)(this.isDirty, new Uint8Array(VV)), this.tail = new Uint8Array(VV * LV.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.yc = VV)
      }
      dispose() {
        this.KL || (this.KL = !0, this.host.KL(this, this.made ? this.key : null))
      }
      make(VV) {
        if (!this.made && VV) {
          const {
            item: XV,
            scale: PV,
            yaw: tV
          } = this.model;
          this.made = (0, LV.Ze)(VV, 0, this.key, XV, PV, tV)
        }
        return this.made
      }
      tailOf(VV) {
        const XV = VV * LV.qc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === XV || (this.tailCut = this.tail.subarray(0, XV)), this.tailCut
      }
      ML(VV, XV) {
        const {
          dirtyList: PV,
          isDirty: tV
        } = this;
        for (let pV = VV; pV < XV; pV++) 0 === tV[pV] && (tV[pV] = 1, PV.push(pV))
      }
    }
    var XP = PV(672),
      PP = PV(44956);
    const tP = new TextEncoder,
      pP = new Uint8Array(0),
      fP = [0, 0, 0];
    class IP {
      constructor(VV, XV) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: VV,
          serverId: XV,
          owes: VV => {
            this.owing.add(VV)
          },
          settled: (VV, XV) => {
            this.owing.delete(VV), XV && this.live.delete(VV)
          }
        }
      }
      create(VV, XV) {
        return PV = VV, XP.p.includes(PV) ? this.add({
          lifeform: ZV.o.indexOf(VV)
        }, XV) : null;
        var PV
      }
      createCosmetic(VV, XV) {
        const PV = PP.COSMETIC_MODEL_KEYS.get(VV);
        return void 0 === PV ? null : this.add({
          attachment: PV
        }, XV)
      }
      add(VV, XV) {
        const PV = new SP(++this.keys, VV, XV, this.host);
        return this.live.add(PV), PV
      }
      disposeAll() {
        for (const VV of [...this.live]) VV.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const VV = this.host.cmd();
        for (const XV of this.owing)
          if (!XV.sync(VV)) return
      }
    }
    class SP {
      constructor(VV, XV, PV, tV) {
        this.key = VV, this.source = XV, this.scale = PV, this.host = tV, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = pP, this.perch = null, this.owed = 1, this.KL = !1, this.sync()
      }
      setPose(VV, XV) {
        this.KL || (this.feet[0] = VV[0], this.feet[1] = VV[1], this.feet[2] = VV[2], this.yaw = XV, this.owed |= 2, this.sync())
      }
      setVisible(VV) {
        this.KL || VV === this.visible || (this.visible = VV, this.owed |= 4, this.sync())
      }
      setClip(VV) {
        this.KL || VV === this.clip || (this.clip = VV, this.clipBytes = null === VV ? pP : tP.encode(VV), this.owed |= 16, this.sync())
      }
      setPerch(VV) {
        this.KL || (this.perch = VV, this.owed |= 32, this.sync())
      }
      dispose() {
        this.KL || (this.KL = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(VV) ? (this.host.settled(this, this.KL), !0) : (this.host.owes(this), !1)
      }
      write(VV) {
        if (!VV) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, LV.cf)(VV, 0, this.key, this.source.lifeform, this.scale) : (0, LV.Ae)(VV, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: XV,
          perch: PV
        } = this, tV = (2 & XV ? LV.Qc.Pose : 0) | (4 & XV ? LV.Qc.Visible : 0) | (16 & XV ? LV.Qc.Clip : 0) | (32 & XV ? LV.Qc.Perch : 0);
        if (0 !== tV) {
          var pV, fV;
          if (!(0, LV.bf)(VV, 0, this.key, tV, this.visible ? 1 : 0, PV ? 1 : 0, this.feet, this.yaw, PV ? this.host.serverId(PV.Qf) : 0, null !== (pV = null === PV || void 0 === PV ? void 0 : PV.offset) && void 0 !== pV ? pV : fP, null !== (fV = null === PV || void 0 === PV ? void 0 : PV.yaw) && void 0 !== fV ? fV : 0, 16 & XV ? this.clipBytes : pP)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, LV.af)(VV, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var gP = PV(44111);

    function jP(VV, XV, PV, tV) {
      return (0, gP.b)(), (0, LV.Mf)(VV, XV, PV, tV)
    }
    var ZP = PV(43906),
      cP = PV(44118);
    const bP = [0, 0, 0],
      kP = [0, 0, 0],
      LP = [0, 0, 0],
      TP = [0, 0, 0],
      wP = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      nP = [0, 0, 0],
      eP = [0, 0],
      sP = [1, 1, 1],
      YP = 1 / 3;
    const UP = bX.h;

    function CP(VV) {
      const XV = bX.e[VV],
        PV = XV && bX.h[XV.mainMultiblock];
      return PV && {
        main: PV,
        x: XV.compX,
        y: XV.compY,
        z: XV.compZ
      }
    }

    function lP(VV) {
      if (null === VV || void 0 === VV) return LV.Xc;
      const XV = +VV;
      return Number.isInteger(XV) && XV >= -2147483648 && XV <= 2147483647 && String(XV) === String(VV) ? XV : LV.Xc
    }

    function EP(VV, XV, PV) {
      return (0, LV.Uf)(VV, 0, XV, null !== PV && void 0 !== PV ? PV : Number.NaN)
    }
    class OP {
      constructor(VV) {
        this.deps = VV, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new IP((() => this.deps.cmd()), lP), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new nX.c((VV => {
          const XV = this.deps.sendCmd();
          null !== XV && jP(XV, 0, ZP.e.GameCodeMessage, (0, QV.f)((0, ZP.C)(VV)))
        }), (() => this.deps.connectionSuspended()), nX.d), this.poolHost = {
          cmd: () => this.deps.cmd(),
          KL: (VV, XV) => {
            this.livePools.delete(VV), null !== XV && (this.owedFrees.push(XV), this.flushOwed())
          }
        }, this.api = VV.api, this.live = VV.live, this.chunks = VV.chunks, this.items = VV.items, this.tables = VV.tables
      }
      isLocal(VV) {
        return null !== VV && void 0 !== VV && +VV === this.api.localId
      }
      assertLocal(VV, XV) {
        if (!this.isLocal(VV)) throw new Error(`Attempted to ${XV} for a player that is not the local player`)
      }
      jU(VV) {
        const XV = this.api.jU(VV);
        if (!XV) throw new Error(`Entity ${VV} has no replicated position`);
        return XV
      }
      checkValid(VV) {
        return !!this.deps.isSessionLive() && (null === VV || void 0 === VV || this.api.checkValid(VV))
      }
      isAlive(VV) {
        return !1 !== this.api.isAlive(VV)
      }
      getItemStat(VV, XV, PV) {
        return this.isLocal(VV) || null !== VV && "Player" === this.api.getEntityType(VV) ? this.tables.getItemStat(XV, PV) : this.tables.getDefaultItemStat(XV, PV)
      }
      getClientOption(VV, XV) {
        return this.assertLocal(VV, "get a client option"), this.tables.getClientOption(XV)
      }
      openShop(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(VV, "open shop"), IV.j.mZ("showShopFromServer", {
          toggle: XV,
          uV: PV
        }, !0)
      }
      sendMessage(VV, XV, PV) {
        this.assertLocal(VV, "send a message");
        const tV = "string" === typeof XV ? [{
          str: XV,
          style: PV
        }] : XV;
        IV.j.mZ("chat", {
          content: tV
        }, !0)
      }
      getEntityType(VV) {
        return this.api.getEntityType(VV)
      }
      getEntityName(VV) {
        const XV = lP(VV);
        return XV === LV.Xc ? void 0 : (0, HX.k)(this.api, XV)
      }
      hasEffect(VV, XV) {
        const PV = lP(VV);
        return PV !== LV.Xc && (0, HX.h)(this.api, PV, XV)
      }
      getMetaInfo(VV) {
        return this.tables.getMetaInfo(VV)
      }
      getPlayerDbId(VV) {
        return this.assertLocal(VV, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(VV, XV, PV) {
        if (!this.chunks.dataCleared(VV, XV, PV)) return (0, HX.e)(this.api, VV, XV, PV)
      }
      Rw(VV, XV, PV, tV) {
        this.setBlockId(VV, XV, PV, this.tables.getItemId(tV))
      }
      setOtherEntitySetting(VV, XV, PV, tV) {
        if (!this.isLocal(VV)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(LV.jd, PV)) throw new Error(`Unknown other-entity setting ${PV}`);
        const pV = LV.jd[PV],
          fV = lP(XV);
        if (fV === LV.Xc || !this.deps.beforeWrite()) return;
        const IV = (0, QV.f)(tV);
        if (IV.length > 16384) throw new Error(`The other-entity setting ${PV}'s value is over 16384 bytes`);
        const SV = this.api.memoryView(Uint8Array, this.api.scratch(), IV.length, "set_other_entity_setting's value");
        SV && (SV.set(IV), this.api.queries.setOtherEntitySetting(fV, pV, IV.length))
      }
      getPositionView(VV) {
        return this.live.position(+VV)
      }
      readDrawnPosition(VV, XV) {
        return this.api.readDrawnPosition(lP(VV), XV)
      }
      getDrawnHeading(VV) {
        const XV = this.drawnEntity(VV);
        if (!XV) return null;
        if (1 === LV.tb.headingIsDrawn(XV, 0)) return LV.tb.heading(XV, 0);
        const PV = this.api.apiView;
        return this.isLocal(VV) && 0 === (LV.x.playerFlags(PV, 0) & LV.Hd.FreeCam) ? LV.x.heading(PV, 0) : null
      }
      getDrawnEyeHeight(VV) {
        const XV = this.drawnEntity(VV),
          PV = XV ? LV.tb.eyeHeight(XV, 0) : 0;
        return PV > 0 ? PV : null
      }
      isArmourPartWorn(VV, XV) {
        const PV = this.drawnEntity(VV);
        return null !== PV && 0 !== (LV.tb.armourWorn(PV, 0) & 1 << ZV.e.indexOf(XV))
      }
      drawnEntity(VV) {
        const XV = lP(VV);
        return XV === LV.Xc || this.api.queries.directorEntity(XV) < LV.tb.BYTES ? null : this.api.scratchData(LV.tb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(VV) {
        const XV = lP(VV);
        return XV !== LV.Xc && 1 === this.api.queries.entityDrawn(XV)
      }
      getPlayerIds() {
        return cP.e.ids()
      }
      getPlayerCosmetics(VV) {
        var XV;
        return null !== (XV = (0, cP.i)(VV)) && void 0 !== XV ? XV : null
      }
      getLocalPlayerMovement() {
        const VV = LV.x.playerFlags(this.api.apiView, 0);
        return 0 === (VV & LV.Hd.Replay) && this.api.readDrawnPosition(this.api.localId, LP) ? {
          onGround: 0 !== (VV & LV.Hd.OnGround),
          jumpHeld: 0 !== (VV & LV.Hd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, kX.t)(this.deps.localPhysicsType())
      }
      HtV(VV) {
        return this.isLocal(VV) ? this.items.Zg() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var VV, XV;
        return "Gun" === (null === (VV = this.aliveHeld()) || void 0 === VV || null === (XV = VV.typeObj) || void 0 === XV ? void 0 : XV.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.Zg()
      }
      isCrosshairShown() {
        var VV, XV;
        const PV = (0, TX.c)(tV.b.get("crosshairGameView"), tV.b.get("crosshairShownOverride"));
        if (null !== PV) return PV;
        const pV = null === (VV = this.aliveHeld()) || void 0 === VV ? void 0 : VV.typeObj,
          fV = "Gun" === (null === pV || void 0 === pV ? void 0 : pV.type),
          IV = fV || !0 === (null === pV || void 0 === pV ? void 0 : pV.showsAimingUi),
          SV = 0 === (LV.x.playerFlags(this.api.apiView, 0) & LV.Hd.ZoomFirstPerson),
          gV = null !== (XV = this.tables.getClientOption("gunshotOrigin")) && void 0 !== XV ? XV : null;
        return (0, TX.e)({
          gun: fV,
          aimable: IV
        }, SV, (0, wX.d)(), gV)
      }
      setCrosshairShown(VV) {
        tV.b.set({
          crosshairShownOverride: VV
        })
      }
      getInventoryFreeSlotCount(VV) {
        return this.isLocal(VV) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(VV) {
        return this.isLocal(VV) ? this.items.selectedSlot : null
      }
      getItemSlot(VV, XV) {
        return this.isLocal(VV) ? this.items.slot(XV) : null
      }
      swapInventorySlots(VV, XV) {
        return this.items.swap(VV, XV)
      }
      isPlayerCrouching(VV) {
        if (this.isLocal(VV)) return 0 !== (LV.x.playerFlags(this.api.apiView, 0) & LV.Hd.Crouching);
        const XV = lP(VV);
        return XV !== LV.Xc && 1 === this.api.queries.entityCrouching(XV)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (LV.x.playerFlags(this.api.apiView, 0) & LV.Hd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.zPV()
      }
      getActionRay() {
        const VV = this.api.apiView;
        for (let XV = 0; XV < 3; XV++) wP.origin[XV] = LV.x.yPV(VV, 0, XV), wP.direction[XV] = LV.x.actionDir(VV, 0, XV);
        return wP
      }
      canModifyBlockAt(VV, XV, PV) {
        return 1 === this.api.queries.canModify(VV, XV, PV)
      }
      isSolidToPlayerBlockId(VV) {
        return this.tables.isSolidBlockId(VV) && !this.chunks.isWalkThrough(VV)
      }
      blockNameToBlockId(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(VV, XV)
      }
      blockIdToBlockName(VV) {
        return this.tables.nameOfId(VV)
      }
      stV(VV, XV, PV, tV, pV) {
        return 1 === this.api.queries.terrainBlocked(tV, VV, XV, PV, lP(null !== pV && void 0 !== pV ? pV : null))
      }
      getChunkVersion(VV, XV, PV) {
        return this.chunks.version(VV, XV, PV)
      }
      scanBlocks(VV, XV, PV, tV, pV, fV, IV, SV) {
        return this.chunks.scan(VV, XV, PV, tV, pV, fV, IV, SV)
      }
      readColumnTops(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        this.chunks.columnTops(VV, XV, PV, tV, pV, fV, IV, SV, gV)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(VV, XV, PV) {
        return this.chunks.isLoaded(VV, XV, PV)
      }
      getBlockId(VV, XV, PV) {
        return this.chunks.rS(VV, XV, PV)
      }
      playSound(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(VV)) return null;
        const IV = this.playSoundFrom(XV, PV, pV, fV);
        return 1 === tV ? IV : IV.rate(tV)
      }
      preloadSounds(VV) {
        var XV, PV;
        null === (XV = (PV = this.deps).preloadSounds) || void 0 === XV || XV.call(PV, VV)
      }
      playSoundFrom(VV, XV, PV, tV) {
        var pV, fV;
        const IV = this.deps.playSound;
        if (!IV) return vX.b;
        const SV = null === PV || void 0 === PV ? void 0 : PV.Cf,
          gV = null !== (pV = null === PV || void 0 === PV ? void 0 : PV.maxHearDist) && void 0 !== pV ? pV : LX.h,
          jV = null !== (fV = null === PV || void 0 === PV ? void 0 : PV.refDistance) && void 0 !== fV ? fV : LX.i;
        let ZV = null;
        if (Array.isArray(SV)) bP[0] = SV[0], bP[1] = SV[1], bP[2] = SV[2], ZV = bP;
        else if (void 0 !== SV && null !== SV) {
          const VV = lP(SV);
          if (!this.api.isLocal(VV)) {
            if (!this.api.readPosition(VV, bP)) return vX.b;
            ZV = bP
          }
        }
        return IV(VV, XV, ZV, ZV && this.ear(), gV, jV, tV)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, kP)) kP[1] += GX;
        else {
          const VV = this.api.apiView;
          if (0 === LV.x.viewProj(VV, 0, 3) && 0 === LV.x.viewProj(VV, 0, 7) && 0 === LV.x.viewProj(VV, 0, 11)) return null;
          for (let XV = 0; XV < 3; XV++) kP[XV] = LV.x.eye(VV, 0, XV)
        }
        return Number.isFinite(kP[0] + kP[1] + kP[2]) ? kP : null
      }
      setBlockId(VV, XV, PV, tV) {
        if (!Number.isInteger(tV) || tV < 0 || tV > 65535) throw new Error(`Invalid block id ${tV}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(VV, XV, PV)) return;
        const pV = Math.floor(VV),
          fV = Math.floor(XV),
          IV = Math.floor(PV),
          SV = this.predictedCells(pV, fV, IV, tV);
        if (1 === this.api.queries.Rw(pV, fV, IV, tV)) {
          for (let VV = 0; VV < SV.length; VV += 5) this.chunks.setOverlay(SV[VV], SV[VV + 1], SV[VV + 2], SV[VV + 3], 1 === SV[VV + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(VV, XV) {
        return this.deps.particles.create(VV, XV)
      }
      playParticleEffect(VV) {
        this.deps.particles.playEffect(VV)
      }
      burstParticlePreset(VV, XV, PV) {
        this.deps.particles.burstPreset(VV, XV, PV)
      }
      createGameMesh(VV, XV, PV) {
        const tV = ++this.meshKeys,
          pV = this.deps.cmd();
        if (!pV) return tV;
        const {
          look: fV,
          colour: IV
        } = function(VV) {
          switch (VV.kind) {
            case void 0:
            case "flatEmissive":
              return VV.onTop ? {
                look: LV.ac.FlatOnTop,
                colour: [...VV.rgb, VV.alpha]
              } : VV.opaque ? {
                look: LV.ac.FlatOpaque,
                colour: [...VV.rgb, 1]
              } : {
                look: LV.ac.Flat,
                colour: [...VV.rgb, VV.alpha]
              };
            case "chevronPath":
              return {
                look: LV.ac.Chevrons, colour: [...(0, eX.d)(VV.colour), VV.alpha]
              };
            case "furnaceFire":
              return {
                look: LV.ac.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(XV), SV = Math.floor(VV.positions.length / 3), gV = function(VV, XV) {
          const PV = Math.floor(VV.positions.length / 3),
            tV = VV.indices.length,
            pV = PV * (XV ? 5 : 3),
            fV = new Uint8Array(4 * (pV + tV)),
            IV = new DataView(fV.buffer);
          for (let jV = 0; jV < 3 * PV; jV++) IV.setFloat32(4 * jV, VV.positions[jV], !0);
          if (XV) {
            var SV;
            const XV = null !== (SV = VV.uvs) && void 0 !== SV ? SV : [];
            for (let VV = 0; VV < 2 * PV; VV++) {
              var gV;
              IV.setFloat32(4 * (3 * PV + VV), null !== (gV = XV[VV]) && void 0 !== gV ? gV : 0, !0)
            }
          }
          for (let jV = 0; jV < tV; jV++) IV.setUint32(4 * (pV + jV), VV.indices[jV], !0);
          return fV
        }(VV, (0, cX.m)(XV));
        return (0, LV.Ke)(pV, 0, tV, fV, IV, PV, SV, VV.indices.length, gV) && this.liveMeshes.add(tV), tV
      }
      setGameMesh(VV, XV) {
        var PV;
        const tV = this.deps.cmd();
        if (!tV) return;
        let pV = 0;
        XV.anchor && (pV |= LV.ec.Anchor, nP[0] = XV.anchor[0], nP[1] = XV.anchor[1], nP[2] = XV.anchor[2]), void 0 !== XV.visible && (pV |= LV.ec.Visible), XV.uvOffset && (pV |= LV.ec.UvOffset, eP[0] = XV.uvOffset[0], eP[1] = XV.uvOffset[1]);
        const fV = null !== (PV = XV.visibility) && void 0 !== PV ? PV : 1;
        void 0 !== XV.visibility && (pV |= LV.ec.Visibility), XV.scale && (pV |= LV.ec.Scale, sP[0] = XV.scale[0], sP[1] = XV.scale[1], sP[2] = XV.scale[2]), 0 !== pV && (0, LV.Oe)(tV, 0, VV, pV, XV.visible ? 1 : 0, nP, eP, fV, sP)
      }
      disposeGameMesh(VV) {
        const XV = this.deps.cmd();
        XV && !(0, LV.Me)(XV, 0, VV) || this.liveMeshes.delete(VV)
      }
      hasPackModel(VV) {
        var XV, PV, tV;
        return null !== (XV = null === (PV = (tV = this.deps).hasPackModel) || void 0 === PV ? void 0 : PV.call(tV, VV)) && void 0 !== XV && XV
      }
      disposeGameOutput() {
        const VV = VV => {
          try {
            VV()
          } catch (XV) {
            console.error("Error freeing client game output", XV)
          }
        };
        for (const XV of [...this.liveMeshes]) VV((() => {
          this.disposeGameMesh(XV)
        }));
        for (const XV of [...this.livePools]) VV((() => {
          XV.dispose()
        }));
        VV((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), VV((() => {
          this.setGroundArrowStyle(null)
        })), VV((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), VV((() => {
          this.setCrosshairShown(null)
        })), VV((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), VV((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(VV, XV) {
        const PV = this.tables.idOf(VV.item);
        if (void 0 === PV) return null;
        const tV = new VP(++this.poolKeys, {
          item: PV,
          scale: VV.scale,
          yaw: VV.yaw
        }, XV, this.poolHost);
        return this.livePools.add(tV), tV
      }
      createMobModel(VV, XV) {
        return this.mobModels.create(VV, XV)
      }
      createCosmeticModel(VV, XV) {
        return this.mobModels.createCosmetic(VV, XV)
      }
      setRouteChevrons(VV) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !VV || 0 === VV.cells.length) return;
        const XV = `${VV.colour} ${VV.alpha}`;
        XV !== this.routeLook && (this.routeLook = XV, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(VV) {
          const [XV, PV, tV] = VV[0].pos, pV = [], fV = [], IV = [];
          return VV.forEach(((VV, SV) => {
            let {
              pos: gV,
              way: [jV, ZV]
            } = VV;
            const cV = gV[0] - XV + .5,
              bV = gV[1] - PV + .04,
              kV = gV[2] - tV + .5,
              [LV, TV] = [.35 * -ZV, .35 * jV],
              [wV, nV] = [SV * YP, (SV + 1) * YP],
              eV = pV.length / 3;
            pV.push(cV - .5 * jV + LV, bV, kV - .5 * ZV + TV), pV.push(cV - .5 * jV - LV, bV, kV - .5 * ZV - TV), pV.push(cV + .5 * jV + LV, bV, kV + .5 * ZV + TV), pV.push(cV + .5 * jV - LV, bV, kV + .5 * ZV - TV), fV.push(0, wV, 1, wV, 0, nV, 1, nV), IV.push(eV, eV + 1, eV + 2, eV + 1, eV + 3, eV + 2)
          })), {
            positions: pV,
            uvs: fV,
            indices: IV
          }
        }(VV.cells), {
          kind: "chevronPath",
          colour: VV.colour,
          alpha: VV.alpha
        }, VV.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(VV) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(VV, 250) / 1e3 * 1.2 * YP) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(VV) {
        this.pendingStyle = VV, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const VV = this.owedFrees;
        if (0 === VV.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const XV = this.deps.cmd();
        if (!XV) return VV.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let PV = 0;
        for (; PV < VV.length && (0, LV.Xe)(XV, 0, VV[PV]);) PV++;
        VV.splice(0, PV);
        const tV = this.pendingStyle;
        if (void 0 !== tV) {
          (tV ? (0, LV.Yf)(XV, 0, tV.width, tV.alpha, 1, tV.endAtSolidFace ? 1 : 0) : (0, LV.Yf)(XV, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const pV = this.pendingFar;
        void 0 !== pV && (0, LV.Tf)(XV, 0, null !== pV && void 0 !== pV ? pV : 0, null === pV ? 1 : 0) && (this.pendingFar = void 0);
        const fV = this.pendingTurn;
        void 0 !== fV && (0, LV.se)(XV, 0, fV.direction, fV.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(VV, XV) {
        const PV = this.deps.cmd(),
          tV = lP(VV);
        PV && tV !== LV.Xc && (0, LV.bg)(PV, 0, tV, XV)
      }
      setFacingTolerance(VV, XV) {
        const PV = this.deps.cmd(),
          tV = lP(VV);
        PV && tV !== LV.Xc && EP(PV, tV, XV)
      }
      forEachEntity(VV) {
        const {
          api: XV
        } = this;
        for (let PV = 0; PV < XV.idStr.length; PV++) {
          const tV = XV.idStr[PV];
          null === tV || UV(XV.kinds[PV]) || VV(tV)
        }
      }
      getEntityInfo(VV) {
        return this.deps.entityInfo.get(VV)
      }
      isEntityInteractable(VV) {
        const XV = lP(VV);
        return XV !== LV.Xc && 1 === this.api.queries.entityInteractable(XV)
      }
      isLocalPlayer(VV) {
        return this.isLocal(VV)
      }
      getLineOwner(VV) {
        var XV;
        const PV = null === (XV = this.deps.entityInfo.get(VV)) || void 0 === XV ? void 0 : XV.meshOpts;
        if (!PV) return null;
        try {
          const {
            lineToEId: VV
          } = JSON.parse(PV);
          return null !== VV && void 0 !== VV ? VV : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const VV = this.api.apiView;
        return TP[0] = LV.x.eye(VV, 0, 0), TP[1] = LV.x.eye(VV, 0, 1), TP[2] = LV.x.eye(VV, 0, 2), TP
      }
      getCameraFar() {
        return LV.x.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(VV) {
        null !== VV && (this.farSet = !0), this.pendingFar = VV, this.flushOwed()
      }
      turnCamera(VV, XV) {
        this.writeTurn({
          direction: [VV[0], VV[1], VV[2]],
          ms: XV
        })
      }
      writeTurn(VV) {
        const XV = this.deps.cmd();
        this.pendingTurn = XV && !(0, LV.se)(XV, 0, VV.direction, VV.ms) ? VV : void 0
      }
      clearPickupDelay(VV) {
        const XV = this.deps.cmd(),
          PV = lP(VV);
        XV && PV !== LV.Xc && (0, LV.ve)(XV, 0, PV)
      }
      sendChat(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const PV = this.deps.sendCmd();
        return null !== PV && jP(PV, 0, ZP.e.Chat, (0, QV.f)((0, ZP.o)({
          WI: VV,
          dI: XV
        })))
      }
      sendMessageToServer(VV, XV) {
        this.gameMessages.push(VV, XV)
      }
      predictedCells(VV, XV, PV, tV) {
        const pV = this.chunks,
          fV = [],
          IV = (VV, XV, PV, tV, pV) => {
            fV.push(VV, XV, PV, tV, this.tables.blockRootId(pV) === this.tables.blockRootId(tV) ? 0 : 1)
          },
          SV = pV.rS(VV, XV, PV),
          gV = CP(SV);
        if (gV) {
          const [tV, fV, jV] = [VV - gV.x, XV - gV.y, PV - gV.z], ZV = UP[pV.rS(tV, fV, jV)], cV = null === ZV || void 0 === ZV ? void 0 : ZV.positions.some((VV => VV.id === SV && VV.x === gV.x && VV.y === gV.y && VV.z === gV.z));
          for (const VV of (cV && ZV ? ZV : gV.main).positions) pV.rS(tV + VV.x, fV + VV.y, jV + VV.z) === VV.id && IV(tV + VV.x, fV + VV.y, jV + VV.z, 0, VV.id)
        }
        const jV = CP(tV);
        if (jV)
          for (const cV of jV.main.positions) {
            const [tV, fV, SV] = [VV + cV.x - jV.x, XV + cV.y - jV.y, PV + cV.z - jV.z];
            IV(tV, fV, SV, cV.id, pV.rS(tV, fV, SV))
          } else IV(VV, XV, PV, tV, SV);
        const ZV = this.tables;
        if ((0 !== ZV.attachedTopOf(SV) || 0 !== ZV.attachedTopOf(tV)) && pV.isLoaded(VV, XV + 1, PV)) {
          let gV = pV.rS(VV, XV + 1, PV);
          for (let tV = 0; tV < fV.length; tV += 5) fV[tV] === VV && fV[tV + 1] === XV + 1 && fV[tV + 2] === PV && (gV = fV[tV + 3]);
          const jV = this.attachedTopWrite(SV, tV, gV);
          void 0 !== jV && IV(VV, XV + 1, PV, jV, gV)
        }
        return fV
      }
      attachedTopWrite(VV, XV, PV) {
        const tV = this.tables,
          pV = tV.attachedTopOf(VV),
          fV = tV.attachedTopOf(XV),
          IV = 0 !== pV && 0 !== PV && tV.blockRootId(PV) === tV.blockRootId(pV);
        return 0 !== pV && 0 !== fV && tV.blockRootId(VV) === tV.blockRootId(XV) ? IV && PV !== fV ? fV : void 0 : 0 === fV || !IV && 0 !== PV ? IV ? 0 : void 0 : fV
      }
    }
    const FP = LV.oc + LV.pc * LV.wc.BYTES,
      KP = 2147483647,
      rP = new TextDecoder,
      WP = new TextEncoder,
      dP = Object.freeze({
        qS: 0,
        eS: null,
        amountAddedToSlot: 0
      }),
      aP = new Proxy({}, {
        get: () => () => LV.fd
      });

    function iP(VV) {
      return Number.isInteger(VV) && VV >= 0 && VV <= 65535
    }

    function zP(VV) {
      return Number.isInteger(VV) && VV >= 0 && VV <= 4294967295
    }
    class uP {
      constructor(VV) {
        this.deps = VV, this.Rt = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(LV.pc), this.ids = new Uint16Array(LV.pc), this.amounts = new Uint16Array(LV.pc), this.attrRead = new Float64Array(LV.pc).fill(-1), this.stale = new Uint16Array(LV.pc), this.staleVersion = new Uint32Array(LV.pc), this.instances = new Uint32Array(LV.pc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(VV) {
        var XV;
        return Number.isInteger(VV) && VV >= 0 && VV < this.len && 0 !== this.ids[VV] && null !== (XV = this.facades[VV]) && void 0 !== XV ? XV : null
      }
      Zg() {
        return this.slot(this.selected)
      }
      playerItems() {
        const VV = [];
        for (let XV = 0; XV < Math.min(LV.td, this.len); XV++) VV.push(this.slot(XV));
        return VV
      }
      freeSlots() {
        let VV = 0;
        for (let XV = 0; XV < Math.min(LV.td - LV.j, this.len); XV++) 0 === this.ids[XV] && VV++;
        return VV
      }
      amountOf(VV) {
        let XV = 0;
        for (let tV = 0; tV < Math.min(LV.td, this.len); tV++) {
          const pV = this.slot(tV);
          var PV;
          if ((null === pV || void 0 === pV ? void 0 : pV.name) === VV) XV += null !== (PV = pV.amount) && void 0 !== PV ? PV : 1
        }
        return XV
      }
      instance(VV) {
        var XV;
        return null !== (XV = this.instances[VV]) && void 0 !== XV ? XV : 0
      }
      watch(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      touch() {
        this.version++
      }
      flush(VV) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const PV of [...this.listeners]) try {
            PV()
          } catch (XV) {
            VV(XV)
          }
        }
      }
      chestOpened(VV, XV, PV) {
        this.Rt[0] = VV, this.Rt[1] = XV, this.Rt[2] = PV, this.version++
      }
      refresh() {
        const VV = this.deps.api.apiView,
          XV = LV.x.inventoryViewPtr(VV, 0),
          PV = LV.x.inventoryVersion(VV, 0),
          tV = LV.x.selectedSlot(VV, 0);
        tV !== this.selected && (this.selected = tV, this.version++);
        const pV = LV.x.slotIcon(VV, 0);
        if (pV !== this.slotIconId && (this.slotIconId = pV, this.iconChanged = !0), XV === this.viewPtr && PV === this.viewVersion) return;
        this.viewPtr = XV, this.viewVersion = PV;
        const fV = this.deps.api.memoryData(XV, FP, 4, "the inventory view"),
          IV = fV ? Math.min(fV.getUint32(0, !0), LV.pc) : 0;
        IV !== this.len && (this.len = IV, this.version++);
        let SV = 0;
        for (let gV = 0; gV < LV.pc; gV++) {
          const VV = LV.oc + gV * LV.wc.BYTES,
            XV = null !== fV && gV < IV ? LV.wc.item(fV, VV) : 0;
          if (0 === XV || null === fV) {
            0 !== this.ids[gV] && (this.ids[gV] = 0, this.attrRead[gV] = -1, this.instances[gV]++, this.version++);
            continue
          }
          const PV = LV.wc.amount(fV, VV),
            tV = LV.wc.attrVersion(fV, VV);
          XV === this.ids[gV] && PV === this.amounts[gV] || this.fill(gV, XV, PV), tV !== this.attrRead[gV] && (this.stale[SV] = gV, this.staleVersion[SV] = tV, SV++)
        }
        SV > 0 && this.fetchAttributes(SV)
      }
      fill(VV, XV, PV) {
        const {
          tables: tV
        } = this.deps, pV = XV !== this.ids[VV];
        let fV = this.facades[VV];
        fV || (fV = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[VV] = fV), pV && (fV.name = tV.nameOfId(XV), fV.typeObj = tV.itemType(XV), fV.attributes = {
          customAttributes: {}
        }, this.attrRead[VV] = -1, this.instances[VV]++), fV.amount = 0 === PV ? null : PV, this.ids[VV] = XV, this.amounts[VV] = PV, this.version++
      }
      fetchAttributes(VV) {
        const {
          api: XV,
          onError: PV
        } = this.deps, tV = XV.memoryView(Uint16Array, XV.scratch(), VV, "item_attributes_batch's slots");
        if (!tV) return void this.markRead(VV);
        tV.set(this.stale.subarray(0, VV));
        const pV = XV.queries.itemAttributesBatch(VV),
          fV = 4294967295 === pV ? null : XV.memoryData(XV.scratch(), pV, 4, "item_attributes_batch's answer");
        if (!fV) return void this.markRead(VV);
        const IV = new Uint8Array(fV.buffer, fV.byteOffset, pV);
        for (let gV = 0; gV + 8 <= pV;) {
          const VV = fV.getUint16(gV, !0),
            XV = fV.getUint32(gV + 4, !0),
            tV = IV.subarray(gV + 8, gV + 8 + XV);
          gV += 8 + (0, bV.Ie)(XV);
          const pV = this.facades[VV];
          if (pV && 0 !== this.ids[VV] && 0 !== XV) {
            try {
              pV.attributes = JSON.parse(rP.decode(tV))
            } catch (SV) {
              PV(SV)
            }
            this.version++
          }
        }
        this.markRead(VV)
      }
      markRead(VV) {
        for (let XV = 0; XV < VV; XV++) this.attrRead[this.stale[XV]] = this.staleVersion[XV]
      }
      swap(VV, XV) {
        return iP(VV) && iP(XV) && this.settle(this.queries().invSwap(VV, XV))
      }
      move(VV, XV, PV) {
        return iP(VV) && iP(XV) && zP(PV) && this.settle(this.queries().invMove(VV, XV, PV))
      }
      quickMove(VV, XV, PV, tV) {
        var pV, fV;
        if (!iP(VV) || !iP(XV) || !iP(PV) || null !== tV && !zP(tV)) return null;
        const IV = this.queries().invQuickMove(VV, XV, PV, null === tV ? -1 : Math.min(tV, KP)),
          SV = IV === LV.fd ? LV.Mb : null !== (pV = null === (fV = this.extras()) || void 0 === fV ? void 0 : fV[1]) && void 0 !== pV ? pV : LV.Mb;
        return this.settle(IV), SV === LV.Mb ? null : SV
      }
      remove(VV, XV, PV) {
        return iP(VV) && zP(XV) && this.settle(this.queries().invRemove(VV, XV, PV ? 1 : 0))
      }
      selectSlot(VV) {
        return iP(VV) && this.settle(this.queries().selectSlot(VV))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(VV, XV, PV) {
        if (!iP(VV) || !Number.isInteger(XV)) return !1;
        const [tV, pV, fV] = PV;
        return this.settle(this.queries().invEnchant(VV, XV, Math.floor(tV), Math.floor(pV), Math.floor(fV)))
      }
      craft(VV, XV, PV) {
        let tV;
        try {
          tV = this.deps.tables.getItemId(VV)
        } catch {
          return dP
        }
        if (!iP(XV) || null !== PV && (Number.isNaN(PV) || PV < 0)) return dP;
        const pV = null === PV || PV > KP ? -1 : Math.floor(PV),
          fV = this.queries().craft(tV, XV, pV);
        let IV = dP;
        const SV = fV === LV.fd ? null : this.extras();
        if (SV) {
          const [VV, XV, PV] = SV;
          IV = {
            qS: VV,
            eS: XV === LV.Mb ? null : XV,
            amountAddedToSlot: PV
          }
        }
        return this.settle(fV), IV
      }
      salvage(VV, XV, PV) {
        let tV;
        try {
          tV = this.deps.tables.getItemId(XV)
        } catch {
          return !1
        }
        return iP(VV) && Number.isInteger(PV) && this.settle(this.queries().salvage(VV, tV, Math.max(Math.min(PV, KP), -KP)))
      }
      craftingView(VV, XV, PV) {
        var tV;
        if (this.stopped) return null;
        const {
          api: pV,
          onError: fV
        } = this.deps, IV = VV ? WP.encode(VV) : null;
        if (null !== IV) {
          if (IV.length > 1024) return fV(new Error(`The crafting station ${VV}'s name is over 1024 bytes`)), null;
          const XV = pV.memoryView(Uint8Array, pV.scratch(), IV.length, "crafting_view's station");
          if (!XV) return null;
          XV.set(IV)
        }
        const SV = iP(XV) && iP(PV),
          gV = pV.queries.craftingView(null !== (tV = null === IV || void 0 === IV ? void 0 : IV.length) && void 0 !== tV ? tV : 0, SV ? XV : 0, SV ? PV : 0);
        return gV < LV.ob.BYTES ? (pV.reportCorruption(`crafting_view's answer of ${gV} bytes`), null) : pV.memoryData(pV.scratch(), gV, 1, "crafting_view's answer")
      }
      queries() {
        var VV, XV;
        return !1 === (null === (VV = (XV = this.deps).beforeOp) || void 0 === VV ? void 0 : VV.call(XV)) ? (this.stopped = !0, aP) : this.deps.api.queries
      }
      extras() {
        const {
          api: VV
        } = this.deps;
        return VV.memoryView(Uint32Array, VV.scratch(), 3, "a sync query's extra words")
      }
      settle(VV) {
        if (VV === LV.dd)(0, gP.b)();
        else if (VV !== LV.fd) {
          const XV = this.deps.cmd();
          XV && function(VV, XV, PV) {
            return (0, gP.b)(), (0, LV.lg)(VV, XV, PV)
          }(XV, 0, VV) || this.deps.onError(new Error(`Sync op ${VV}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), VV !== LV.fd
      }
    }
    const vP = 1 / .6,
      DP = [0, 1, 0],
      BP = [0, 0, 0],
      QP = new Uint8Array(0),
      oP = 1.2 * sX.e.kn,
      hP = new TextEncoder,
      qP = [0, 0, 0],
      GP = [0, 0, 0],
      JP = new Map;

    function NP(VV) {
      let XV = JP.get(VV);
      return XV || (JP.size >= 64 && JP.clear(), XV = hP.encode(`{"emitRate":${VV}}`), JP.set(VV, XV)), XV
    }

    function RP(VV) {
      return Number.isFinite(VV) && VV > 0 ? VV : 0
    }

    function MP(VV, XV) {
      for (let PV = 0; PV < 3; PV++) {
        const tV = Math.abs(XV[PV]);
        qP[PV] = VV[PV] - tV, GP[PV] = 2 * tV
      }
      return Number.isFinite(qP[0] + qP[1] + qP[2] + GP[0] + GP[1] + GP[2])
    }

    function AP(VV, XV) {
      return "pos1" === VV || "pos2" === VV ? void 0 : XV
    }

    function yP(VV, XV, PV) {
      return VV.length > LV.Fd.MaxOpts ? (PV(new Error(`${XV}'s particle opts are over ${LV.Fd.MaxOpts} bytes of JSON`)), null) : VV
    }
    const xP = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class HP {
      constructor(VV) {
        this.deps = VV, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(VV, XV) {
        var PV;
        const tV = this.sink(),
          pV = null !== (PV = XV.half) && void 0 !== PV ? PV : BP;
        if (!tV || this.live >= LV.Fd.MaxLiveKeys || this.nextKey > LV.Fd.MaxKey || !MP(XV.pos, pV)) return xP;
        const fV = this.nextKey,
          IV = yP(function(VV) {
            var XV, PV, tV;
            const pV = JSON.stringify({
              texture: "string" === typeof VV.texture ? VV.texture : "smokePuff",
              yc: VV.yc,
              minLifeTime: VV.minLifeTime,
              maxLifeTime: VV.maxLifeTime,
              minSize: VV.minSize,
              maxSize: VV.maxSize,
              minEmitPower: VV.minEmitPower,
              maxEmitPower: VV.maxEmitPower,
              emitRate: RP(VV.emitRate),
              gravity: null !== (XV = VV.gravity) && void 0 !== XV ? XV : BP,
              dir1: null !== (PV = VV.dir1) && void 0 !== PV ? PV : DP,
              dir2: null !== (tV = VV.dir2) && void 0 !== tV ? tV : DP,
              colorGradients: VV.colorGradients,
              blendMode: VV.blendMode
            });
            return hP.encode(pV)
          }(VV), "createParticles", this.deps.onError);
        return IV && (0, LV.of)(tV, 0, fV, 0, LV.Fd.PresetNone, 0, qP, GP, IV) ? (this.nextKey++, this.live++, this.started = !0, new mP(this, this.session, fV, VV, pV)) : xP
      }
      playEffect(VV) {
        const XV = this.sink(),
          {
            pos1: PV,
            pos2: tV
          } = VV;
        if (!XV || !PV || !tV) return;
        for (let fV = 0; fV < 3; fV++) qP[fV] = Math.min(PV[fV], tV[fV]), GP[fV] = Math.abs(tV[fV] - PV[fV]);
        if (!Number.isFinite(qP[0] + qP[1] + qP[2] + GP[0] + GP[1] + GP[2])) return;
        const pV = yP(hP.encode(JSON.stringify(VV, AP)), "playParticleEffect", this.deps.onError);
        pV && (0, LV.hf)(XV, 0, 0, LV.Fd.PresetNone, LV.Fd.HasBox, 0, qP, GP, pV)
      }
      burstPreset(VV, XV, PV) {
        const tV = this.sink(),
          pV = Math.min(Math.floor(PV), LV.Fd.MaxBurst);
        if (!tV || !Object.hasOwn(LV.fc, VV) || !(pV > 0)) return;
        const fV = oP;
        for (let IV = 0; IV < 3; IV++) qP[IV] = XV[IV] - fV / 2, GP[IV] = fV;
        Number.isFinite(qP[0] + qP[1] + qP[2]) && (0, LV.hf)(tV, 0, 0, LV.fc[VV], LV.Fd.HasBox, pV, qP, GP, QP)
      }
      sessionEnded() {
        this.session++;
        const VV = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !VV || (0, LV.qf)(VV, 0)
      }
      sinkFor(VV) {
        return VV === this.session ? this.deps.cmd() : null
      }
      stop(VV, XV) {
        const PV = this.sinkFor(VV);
        PV && (0, LV.tf)(PV, 0, XV) && this.live--
      }
    }
    class mP {
      constructor(VV, XV, PV, tV, pV) {
        this.owner = VV, this.session = XV, this.key = PV, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(pV[0]), Math.abs(pV[1]), Math.abs(pV[2])], this.rate = RP(tV.emitRate), this.emitted = this.rate > 0;
        const fV = tV.maxLifeTime * vP * 1e3 + 250;
        this.stopDelayMs = fV >= 0 ? Math.min(fV, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(VV, XV) {
        const PV = this.sink();
        if (PV) {
          if (XV)
            for (let VV = 0; VV < 3; VV++) this.half[VV] = Math.abs(XV[VV]);
          MP(VV, this.half) && (0, LV.xf)(PV, 0, this.key, LV.Fd.HasBox, qP, GP, QP)
        }
      }
      setEmitRate(VV) {
        const XV = this.sink(),
          PV = RP(VV);
        XV && PV !== this.rate && (0, LV.xf)(XV, 0, this.key, 0, BP, BP, NP(PV)) && (this.rate = PV, this.emitted ||= PV > 0)
      }
      emit(VV) {
        const XV = this.sink(),
          PV = Math.min(Math.floor(VV), LV.Fd.MaxBurst);
        XV && PV > 0 && (0, LV.hf)(XV, 0, this.key, LV.Fd.PresetNone, 0, PV, BP, BP, QP) && (this.emitted = !0)
      }
      emitPoints(VV, XV, PV) {
        const tV = this.sink(),
          pV = Math.min(Math.floor(PV), LV.Fd.MaxPoints, Math.floor(XV.length / 4));
        if (!tV || !(pV > 0) || !Number.isFinite(VV[0] + VV[1] + VV[2])) return;
        const fV = new Uint8Array(XV.buffer, XV.byteOffset, pV * LV.Fd.PointBytes);
        (0, LV.lf)(tV, 0, this.key, pV, VV, fV) && (this.emitted = !0)
      }
      setDirections(VV, XV) {
        const PV = this.sink();
        if (!PV || !Number.isFinite(VV[0] + VV[1] + VV[2] + XV[0] + XV[1] + XV[2])) return;
        const tV = hP.encode(JSON.stringify({
          dir1: [VV[0], VV[1], VV[2]],
          dir2: [XV[0], XV[1], XV[2]]
        }));
        (0, LV.xf)(PV, 0, this.key, 0, BP, BP, tV)
      }
      stop() {
        const VV = this.sink();
        this.stopped = !0, VV && (this.emitted ? (this.rate > 0 && (0, LV.xf)(VV, 0, this.key, 0, BP, BP, NP(0)), setTimeout((() => {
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
    const Vt = XP.q,
      Xt = new TextDecoder;

    function Pt(VV, XV) {
      const {
        serverIds: PV,
        kinds: tV
      } = VV;
      let pV = 0;
      for (let fV = 0; fV < PV.length; fV++) {
        const VV = PV[fV];
        if (VV !== LV.Xc && !UV(tV[fV])) {
          if (pV === XV.length) {
            const VV = new Int32Array(Math.max(64, 2 * pV));
            VV.set(XV), XV = VV
          }
          XV[pV++] = VV
        }
      }
      return {
        ids: XV,
        count: pV
      }
    }

    function tt(VV, XV) {
      return VV.length >= XV ? VV : new Int32Array(Math.max(XV, 2 * VV.length))
    }

    function pt(VV, XV, PV, tV) {
      for (let pV = 0; pV < PV; pV += 4096) {
        const fV = Math.min(4096, PV - pV),
          IV = VV.memoryView(Int32Array, VV.scratch(), fV, "entity_info_batch's ids");
        if (!IV) return !1;
        IV.set(XV.subarray(pV, pV + fV));
        const SV = VV.queries.entityInfoBatch(fV),
          gV = 4294967295 === SV ? null : VV.memoryData(VV.scratch(), SV, 4, "entity_info_batch's records");
        if (!gV) return !1;
        for (let VV = 0; VV + LV.Vb.BYTES <= SV;) {
          const XV = LV.Vb.len(gV, VV);
          tV(LV.Vb.serverId(gV, VV), ft(gV, VV, XV)), VV += LV.Vb.BYTES + (0, bV.Ie)(XV)
        }
      }
      return !0
    }

    function ft(VV, XV, PV) {
      var tV, pV, fV;
      const IV = LV.Vb.kind(VV, XV),
        SV = 0 === IV ? null : CV(IV);
      if (null === SV) return null;
      const gV = LV.Vb.variation(VV, XV),
        jV = LV.Vb.pose(VV, XV),
        ZV = LV.Vb.meta(VV, XV),
        cV = LV.Vb.mesh(VV, XV),
        bV = 0 !== (LV.Vb.flags(VV, XV) & LV.Rb.HasOpts),
        kV = Vt[SV];
      return Object.freeze({
        type: SV,
        variation: gV === LV.ad ? void 0 : null !== (tV = null !== (pV = null === kV || void 0 === kV ? void 0 : kV[gV]) && void 0 !== pV ? pV : null === kV || void 0 === kV ? void 0 : kV[0]) && void 0 !== tV ? tV : "default",
        pose: jV === LV.kc ? void 0 : null !== (fV = LV.Gb[jV]) && void 0 !== fV ? fV : LV.Gb[0],
        metaInfo: ZV === LV.kc ? void 0 : LV.Pc[ZV],
        meshKind: cV === LV.kc ? void 0 : LV.Mc[cV],
        meshOpts: bV ? Xt.decode(new Uint8Array(VV.buffer, VV.byteOffset + XV + LV.Vb.BYTES, PV)) : void 0
      })
    }
    const It = 1,
      St = 2;
    class gt {
      constructor(VV) {
        this.deps = VV, this.wanted = 0, this.Zg = !1, this.refused = !1
      }
      get on() {
        return this.Zg
      }
      want(VV, XV) {
        this.wanted = XV ? this.wanted | VV : this.wanted & ~VV;
        const PV = 0 !== this.wanted;
        if (PV === this.Zg) return;
        const tV = this.deps.cmd();
        null !== tV ? (0, LV.qg)(tV, 0, PV ? 1 : 0) ? (this.Zg = PV, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.Zg = !1
      }
    }
    class jt {
      constructor(VV) {
        this.deps = VV, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(VV) {
        var XV;
        return this.complete || this.fill(), null !== (XV = this.entries.get("string" === typeof VV ? VV : String(VV))) && void 0 !== XV ? XV : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(VV) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const VV = new Int32Array(2 * this.pending.length);
            VV.set(this.pending), this.pending = VV
          }
          this.pending[this.pendingCount++] = VV
        }
      }
      removed(VV) {
        this.entries.size > 0 && this.entries.delete(String(VV))
      }
      refresh() {
        const VV = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (VV > 0 && this.complete) {
          const {
            api: XV
          } = this.deps;
          let PV = 0;
          const tV = this.ids = tt(this.ids, VV);
          for (let pV = 0; pV < VV; pV++) {
            const VV = this.pending[pV],
              fV = XV.indexById.get(VV);
            void 0 === fV || UV(XV.kinds[fV]) ? this.entries.delete(String(VV)) : tV[PV++] = VV
          }
          PV > 0 && !this.batch(tV, PV) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(It, !1)
      }
      fill() {
        const {
          api: VV
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: VV
          } = this.deps, XV = VV.on;
          VV.want(It, !0), !XV && VV.on && (this.refill = this.midFrame)
        }
        const {
          ids: XV,
          count: PV
        } = Pt(VV, this.ids);
        this.ids = XV, PV > 0 && !this.batch(XV, PV) && (this.refill = !0)
      }
      batch(VV, XV) {
        return pt(this.deps.api, VV, XV, ((VV, XV) => {
          null === XV ? this.entries.delete(String(VV)) : this.entries.set(String(VV), XV)
        }))
      }
    }
    var Zt = PV(6234);

    function ct(VV) {
      if ("message" !== VV.type || VV.WI !== Zt.wc.NewClientOptions || VV.payloadKind !== bV.yc.Msgpack) return null;
      const XV = (0, QV.e)(VV.payload);
      if (null === XV || "object" !== typeof XV || Array.isArray(XV)) throw new Error("NewClientOptions whose body isn't an object of options");
      return XV
    }
    var bt = PV(1400),
      kt = PV(39571);

    function Lt(VV, XV, PV, tV, pV, fV, SV) {
      var gV, jV, ZV;
      switch (VV) {
        case LV.fe.ToggleMenu: {
          const VV = LV.I[XV];
          IV.j.mZ("toggleMenu", void 0 === VV ? "inventory" : `inventory|${VV}`);
          break
        }
        case LV.fe.EditBoard:
          IV.j.mZ("EditBoard", {
            pos: 0 === XV ? null : PV
          });
          break;
        case LV.fe.EditCodeBlock:
        case LV.fe.ViewCodeBlock:
          IV.j.mZ("EditCodeBlock", {
            pos: PV,
            canChangePos: VV === LV.fe.EditCodeBlock
          });
          break;
        case LV.fe.EditCustomLobbyBlock:
          IV.j.mZ("EditCustomLobbyBlock", {
            pos: PV
          });
          break;
        case LV.fe.OpenIronChest:
          IV.j.mZ("OpenIronChest", {
            pos: PV
          });
          break;
        case LV.fe.EditNameTag:
          IV.j.mZ("EditNameTag", null !== (gV = null === (jV = pV.Zg()) || void 0 === jV || null === (ZV = jV.attributes.customAttributes) || void 0 === ZV ? void 0 : ZV.text) && void 0 !== gV ? gV : "");
          break;
        case LV.fe.EditBook: {
          var cV, bV, TV;
          const VV = null === (cV = pV.Zg()) || void 0 === cV ? void 0 : cV.attributes;
          IV.j.mZ("EditBook", {
            pages: (0, bt.T)(null === VV || void 0 === VV || null === (bV = VV.customAttributes) || void 0 === bV ? void 0 : bV.pages),
            title: null !== (TV = null === VV || void 0 === VV ? void 0 : VV.customDisplayName) && void 0 !== TV ? TV : "Title",
            isPublished: !(null === VV || void 0 === VV || !VV.customDescription)
          });
          break
        }
        case LV.fe.CantChangeBlock:
          ! function(VV, XV) {
            const PV = XV.getClientOption("cantChangeError"),
              tV = XV.getClientOption(VV ? "cantBuildError" : "cantBreakError"),
              pV = VV ? PV : tV;
            (XV.getClientOption("canChange") || pV || "You cannot modify this block" !== PV) && IV.j.mZ("showBottomMessage", {
              message: tV || PV,
              type: "Error"
            })
          }(1 === XV, fV);
          break;
        case LV.fe.MiddleBarStart:
          IV.j.mZ("middleScreenBarInitiate", {
            duration: tV,
            dP: 1 === PV[0],
            horizBarRemOffset: XV
          });
          break;
        case LV.fe.MiddleBarStop:
          IV.j.mZ("middleScreenBarRemove");
          break;
        case LV.fe.Hitmarker:
          IV.j.mZ("localGunHitmarker", {
            HV: 1 === XV
          });
          break;
        case LV.fe.ShotsLeft:
          IV.j.mZ("localPlayerNewShotsLeft", tV);
          break;
        case LV.fe.AimingOverlay:
          IV.j.mZ("aimingOverlay", 3 === (3 & XV) ? "sniper" : "none");
          break;
        case LV.fe.BottomMessage:
          IV.j.mZ("showBottomMessage", JSON.parse(SV()));
          break;
        case LV.fe.Crosshair:
          pV.inaccuracy = (0, oV.h)(tV), (0, kt.b)().crosshairAccuracy(pV.inaccuracy);
          break;
        case LV.fe.ChargeStage:
          break;
        case LV.fe.EmoteWheelClose:
          IV.j.mZ("requestEmoteWheelClose");
          break;
        case LV.fe.BlockMined:
          IV.j.mZ("localBlockMined");
          break;
        default:
          throw new kV.d(`UiEvent of no kind: what ${VV}`)
      }
    }
    var Tt = PV(40900),
      wt = PV(36440),
      nt = PV(2334),
      et = PV(39674),
      st = PV(36454),
      Yt = PV(6217);
    const Ut = 10,
      Ct = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      lt = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Et = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Ot(VV, XV) {
      let PV, tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const fV = () => (PV = (0, nt.n)(PV, XV()), PV);
      return {
        current: fV,
        watch(XV) {
          const PV = () => {
              XV(fV())
            },
            IV = [VV.watch(PV)];
          return null !== tV && IV.push((0, nt.p)((VV => {
            VV.some(tV) && PV()
          }))), null !== pV && IV.push(pV(PV)), () => {
            for (const VV of IV) VV()
          }
        }
      }
    }

    function Ft(VV) {
      return VV && {
        name: VV.name,
        amount: VV.amount,
        attributes: VV.attributes
      }
    }
    const Kt = new WeakMap;

    function rt(VV) {
      let XV = Kt.get(VV);
      return void 0 === XV && (XV = (0, st.creativeItemIds)().map((XV => ({
        name: VV.nameOfId(XV),
        amount: VV.isStackableId(XV) ? 1 : null,
        attributes: (0, Tt.b)("Gun" === (0, st.itemTypeOf)(XV) ? {
          type: "Gun",
          clipSize: (0, st.clipSizeOf)(XV)
        } : void 0)
      }))), Kt.set(VV, XV)), XV
    }

    function Wt(VV, XV, PV, tV) {
      const pV = XV => (VV.flush(tV), XV),
        fV = PV => {
          var tV, pV, fV, IV, SV, gV, jV;
          const ZV = VV.slot(PV);
          if (!ZV) return null;
          const {
            rootName: cV,
            metaStr: bV
          } = XV.getMetaInfo(ZV.name);
          return {
            name: ZV.name,
            amount: ZV.amount,
            attributes: ZV.attributes,
            instance: VV.instance(PV),
            displayName: null !== (tV = ZV.attributes.customDisplayName) && void 0 !== tV ? tV : XV.getDisplayName(cV),
            requiresAmmo: "RequiresAmmo" === bV,
            clipSize: null !== (pV = null !== (fV = null === (IV = ZV.attributes.customAttributes) || void 0 === IV || null === (SV = IV.gunStats) || void 0 === SV ? void 0 : SV.clipSize) && void 0 !== fV ? fV : null === (gV = XV.getGunStats(cV)) || void 0 === gV ? void 0 : gV.clipSize) && void 0 !== pV ? pV : null === (jV = ZV.typeObj) || void 0 === jV ? void 0 : jV.clipSize
          }
        },
        SV = function(VV, XV) {
          let PV = null,
            tV = {
              focus: null,
              recipes: [],
              detail: null
            },
            pV = -1;
          const fV = new Set;
          return {
            read() {
              var fV, IV;
              if (null === PV) return null !== tV.focus && (tV = {
                ...tV,
                focus: null
              }), tV;
              if (tV.focus === PV && pV === VV.changes) return tV;
              if (pV = VV.changes, 0 === VV.length) return tV = {
                focus: PV,
                recipes: [],
                detail: null
              }, tV;
              let SV = 0;
              if (null !== PV.recipe) try {
                SV = XV.getItemId(PV.recipe.name)
              } catch {}
              const gV = VV.craftingView(PV.station, SV, null !== (fV = null === (IV = PV.recipe) || void 0 === IV ? void 0 : IV.hS) && void 0 !== fV ? fV : 0);
              return tV = null === gV ? {
                focus: PV,
                recipes: [],
                detail: null
              } : function(VV, XV, PV) {
                let tV = LV.ob.BYTES;
                const pV = [];
                for (let ZV = LV.ob.recipes(VV, 0); ZV > 0; ZV--) {
                  const PV = LV.eb.flags(VV, tV),
                    fV = {
                      name: XV.nameOfId(LV.eb.item(VV, tV)),
                      hS: LV.eb.recipe(VV, tV),
                      requires: [],
                      produces: LV.eb.produces(VV, tV),
                      haveIngredients: 0 !== (PV & LV.db.HaveIngredients),
                      listed: 0 !== (PV & LV.db.Listed)
                    };
                  let IV = LV.eb.requires(VV, tV);
                  for (tV += LV.eb.BYTES; IV > 0; IV--) {
                    const PV = LV.ib.items(VV, tV);
                    fV.requires.push({
                      items: zt(VV, tV + LV.ib.BYTES, PV, XV),
                      amt: LV.ib.amount(VV, tV)
                    }), tV += LV.ib.BYTES + 2 * PV
                  }
                  pV.push(fV)
                }
                const fV = LV.ob.flags(VV, 0);
                if (null === PV.recipe || 0 === (fV & LV.mb.Detail)) return {
                  focus: PV,
                  recipes: pV,
                  detail: null
                };
                const IV = {},
                  SV = {};
                for (let ZV = LV.ob.ingredients(VV, 0); ZV > 0; ZV--) {
                  const PV = LV.ab.item(VV, tV),
                    pV = LV.ab.from(VV, tV),
                    fV = LV.ab.amount(VV, tV);
                  tV += LV.ab.BYTES;
                  const gV = pV === LV.H ? null : zt(VV, tV, pV, XV);
                  if (null !== gV && (tV += 2 * pV), 0 === PV) continue;
                  const jV = XV.nameOfId(PV);
                  IV[jV] = fV, null !== gV && (SV[jV] = gV)
                }
                const {
                  name: gV,
                  hS: jV
                } = PV.recipe;
                return {
                  focus: PV,
                  recipes: pV,
                  detail: {
                    name: gV,
                    hS: jV,
                    craftAllTimes: LV.ob.craftAllTimes(VV, 0),
                    roomForOne: 0 !== (fV & LV.mb.RoomForOne),
                    resultStackable: Boolean(XV.getItemStat(gV, "stackable")),
                    amounts: IV,
                    ingredientsCraftedFrom: SV
                  }
                }
              }(gV, XV, PV), tV
            },
            setFocus(VV) {
              PV = VV;
              for (const XV of [...fV]) XV()
            },
            watchFocus: VV => (fV.add(VV), () => {
              fV.delete(VV)
            })
          }
        }(VV, XV);
      return {
        states: {
          inventory: Ot(VV, (() => {
            const PV = VV.length;
            if (0 === PV) return Ct;
            const tV = [];
            for (let XV = 0; XV < LV.td; XV++) tV.push(Ft(VV.slot(XV)));
            const pV = VV.slotIcon,
              fV = tV[VV.selectedSlot];
            0 !== pV && fV && (tV[VV.selectedSlot] = {
              ...fV,
              icon: XV.nameOfId(pV)
            });
            const IV = !0 === XV.getClientOption("creative");
            let SV = [],
              gV = null;
            if (PV > LV.td) {
              for (let XV = LV.td; XV < PV; XV++) SV.push(Ft(VV.slot(XV)));
              gV = {
                type: null,
                pos: [...VV.Rt],
                numSlots: PV - LV.td,
                ironChest: null
              }
            } else IV && (SV = rt(XV));
            return {
              player: tV,
              chestOrCreative: SV,
              chest: gV,
              creative: IV,
              selectedSlot: VV.selectedSlot,
              freeSlots: VV.freeSlots()
            }
          }), (0, nt.j)("creative")),
          hotbar: Ot(VV, (() => {
            if (0 === VV.length) return lt;
            const XV = [];
            for (let VV = 0; VV < Ut; VV++) XV.push(fV(VV));
            return {
              items: XV,
              ammo: VV.amountOf("Ammo"),
              selectedSlot: VV.selectedSlot
            }
          }), (0, nt.g)("DisplayName", "GunStats")),
          crafting: Ot(VV, SV.read, null, SV.watchFocus),
          heldItemAim: Ot(VV, (() => {
            var XV;
            if (!PV()) return Et;
            const tV = null === (XV = VV.Zg()) || void 0 === XV ? void 0 : XV.typeObj,
              pV = "Gun" === (null === tV || void 0 === tV ? void 0 : tV.type);
            return {
              gun: pV,
              aimable: pV || !0 === (null === tV || void 0 === tV ? void 0 : tV.showsAimingUi),
              chargeName: "Chargeable" === (null === tV || void 0 === tV ? void 0 : tV.type) ? tV.name : null
            }
          }), null, (VV => function(VV, XV) {
            let PV = VV();
            return (0, Yt.x)((() => {
              const tV = VV();
              tV !== PV && (PV = tV, XV(tV))
            }))
          }(PV, VV)))
        },
        events: {
          hotbarSlotRequested: (0, nt.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, nt.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, nt.c)("numkeyPressed"),
          inventoryDropRequested: (0, nt.c)("DropInvenItem"),
          chestToggled: (0, nt.c)("chestToggleFromServer"),
          chestRefreshed: (0, nt.c)("chestRefreshedFromServer", it),
          inventorySynced: (0, nt.c)("syncedInvenFromServer", it),
          enchantingTableOpened: (0, nt.c)("enchantingTable", (VV => {
            let {
              position: PV,
              rS: tV
            } = VV;
            return {
              position: [...PV],
              blockName: XV.getMetaInfo(tV).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(XV) {
            VV.selectSlot(XV), VV.flush(tV)
          },
          removeInventoryItem(XV) {
            let {
              slot: PV,
              amount: tV,
              drop: fV
            } = XV;
            return pV(VV.remove(PV, tV, fV))
          },
          swapInventorySlots(XV) {
            let {
              a: PV,
              b: tV
            } = XV;
            return pV(VV.swap(PV, tV))
          },
          moveInventoryItem(XV) {
            let {
              from: PV,
              to: tV,
              amount: fV
            } = XV;
            return pV(VV.move(PV, tV, fV))
          },
          quickMoveInventoryItem(XV) {
            let {
              slot: PV,
              start: tV,
              end: fV,
              amount: IV
            } = XV;
            return pV(VV.quickMove(PV, tV, fV, IV))
          },
          closeChest() {
            VV.closeChest(), VV.flush(tV), IV.j.mZ("chestClosedByPlayer")
          },
          focusCrafting(VV) {
            SV.setFocus(VV)
          },
          craftRecipe(XV) {
            let {
              name: PV,
              hS: tV,
              times: fV
            } = XV;
            return pV(VV.craft(PV, tV, fV))
          },
          salvageItem(XV) {
            let {
              slot: PV,
              name: tV,
              amount: fV
            } = XV;
            return pV(VV.salvage(PV, tV, fV))
          },
          enchantItem(XV) {
            let {
              slot: PV,
              level: tV,
              tablePos: pV
            } = XV;
            VV.enchant(PV, tV, pV)
          }
        },
        queries: {
          enchantingOffer(PV) {
            let {
              slot: tV,
              blockName: pV
            } = PV;
            return function(VV, XV, PV, tV) {
              const pV = VV.slot(PV);
              if (!pV || !XV.getClientOption("canCraft") || !(0, wt.n)(tV) || (0, wt.m)(pV.attributes)) return dt;
              const fV = (0, st.enchantmentPerksOf)(XV.getItemId(pV.name));
              if (0 === fV.length) return dt;
              const IV = [];
              for (let SV = 0; SV < et.f; SV++) {
                const {
                  commonProb: VV,
                  uncommonProb: XV,
                  rareProb: PV,
                  epicProb: pV,
                  legendaryProb: fV,
                  level: gV
                } = (0, wt.c)(tV, SV);
                IV.push({
                  level: gV,
                  odds: [VV, XV, PV, pV, fV].map((VV => 100 * VV))
                })
              }
              return {
                perks: [...fV],
                options: IV
              }
            }(VV, XV, tV, pV)
          }
        }
      }
    }
    const dt = Object.freeze({
      perks: [],
      options: []
    });

    function it() {
      return null
    }

    function zt(VV, XV, PV, tV) {
      const pV = [];
      for (let fV = 0; fV < PV; fV++) {
        const PV = VV.getUint16(XV + 2 * fV, !0);
        0 !== PV && pV.push(tV.nameOfId(PV))
      }
      return pV
    }
    class ut {
      constructor(VV) {
        this.api = VV, this.positions = new Map, this.targeted = {
          zVV: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          kw: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(VV) {
        let XV = this.positions.get(VV);
        return XV || (this.api.checkValid(VV) || this.api.isLocal(VV) ? (XV = [NaN, NaN, NaN], this.api.readPosition(VV, XV), this.positions.set(VV, XV), XV) : null)
      }
      zPV() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [XV, PV] of this.positions) this.api.readPosition(XV, PV) || this.api.checkValid(XV) || this.api.isLocal(XV) || this.positions.delete(XV);
        const VV = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (LV.x.playerFlags(VV, 0) & LV.Hd.Breaking) && LV.x.breakingProgress(VV, 0) >= 0, this.isBreaking)
          for (let XV = 0; XV < 3; XV++) this.breaking[XV] = LV.x.breakingPos(VV, 0, XV)
      }
      refreshTarget() {
        const VV = this.api.apiView,
          XV = LV.x.targetBlockId(VV, 0);
        if (this.hasTarget = XV !== LV.$c, this.hasTarget) {
          const PV = this.targeted;
          PV.zVV = XV;
          for (let XV = 0; XV < 3; XV++) PV.position[XV] = LV.x.targetBlock(VV, 0, XV), PV.normal[XV] = LV.x.targetNormal(VV, 0, XV), PV.kw[XV] = LV.x.targetAdjacent(VV, 0, XV)
        }
      }
      despawned(VV) {
        const XV = this.positions.get(VV);
        XV && !this.api.isLocal(VV) && (XV.fill(NaN), this.positions.delete(VV))
      }
    }
    var vt = PV(43940),
      Dt = PV(43923),
      Bt = PV(39183),
      Qt = PV(39278);
    const ot = 1,
      ht = 2;
    class qt {
      constructor() {
        this.game = new Qt.e, this.client = new Qt.e, this.Zg = 0, this.movesFly = null
      }
      setGame(VV) {
        if (null === VV || "object" !== typeof VV) return !1;
        const {
          key: XV,
          value: PV
        } = VV;
        return "string" === typeof XV && (this.game.setBooleanType(XV, Boolean(PV)), !0)
      }
      setClient(VV, XV) {
        this.client.setBooleanType(VV, XV)
      }
      clearGame() {
        this.game = new Qt.e, this.movesFly = null
      }
      setMovesFly(VV) {
        this.movesFly = VV
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? ot : 0) | (this.client._getTotalBooleanVal() ? ht : 0)
      }
      write(VV) {
        const XV = this.perms(),
          {
            movesFly: PV
          } = this;
        if (XV === this.Zg && null === PV) return !0;
        let tV = LV.Yb.Keep;
        return null !== PV && (tV = PV ? LV.Yb.On : LV.Yb.Off), !(!VV || !(0, LV.De)(VV, 0, tV, XV, PV ? 1 : 0)) && (this.Zg = XV, this.movesFly = null, !0)
      }
    }
    var Gt = PV(44049);
    class Jt {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = VV, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: SV.e,
          get y() {
            return XV()
          }
        }
      }
      get hasView() {
        const VV = this.api.apiView,
          XV = LV.x.viewProj;
        return 0 !== XV(VV, 0, 3) || 0 !== XV(VV, 0, 7) || 0 !== XV(VV, 0, 11) || 0 !== XV(VV, 0, 15)
      }
      get cameraPosition() {
        const VV = this.api.apiView,
          {
            eye: XV
          } = this;
        for (let PV = 0; PV < 3; PV++) XV[PV] = LV.x.eye(VV, 0, PV);
        return XV
      }
      get cameraDirection() {
        const VV = this.api.apiView,
          XV = LV.x.viewProj,
          PV = XV(VV, 0, 3),
          tV = XV(VV, 0, 7),
          pV = XV(VV, 0, 11),
          fV = Math.hypot(PV, tV, pV),
          {
            forward: IV
          } = this;
        return fV > 0 && (IV[0] = PV / fV, IV[1] = tV / fV, IV[2] = pV / fV), IV
      }
      get cameraHeading() {
        return LV.x.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return LV.x.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return LV.x.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return LV.x.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(VV) {
        return this.screenPos(VV, !0)
      }
      screenPos(VV, XV) {
        this.clip(VV, XV);
        const {
          clipX: PV,
          clipY: tV,
          clipW: pV
        } = this;
        if (pV > 0) {
          const VV = PV / pV * 50,
            XV = -tV / pV * 50;
          return Math.abs(VV) <= this.screenBandPct.x && Math.abs(XV) <= this.screenBandPct.y ? {
            x: 50 + VV,
            y: 50 + XV
          } : this.clampToBand(VV, XV)
        }
        const fV = this.cameraPosition,
          IV = Math.hypot(VV[0] - fV[0], VV[1] - fV[1], VV[2] - fV[2]),
          SV = this.api.apiView,
          gV = LV.x.viewProj,
          jV = IV > 0 ? PV / IV : 0,
          ZV = IV > 0 ? -tV / IV : 0,
          cV = Math.hypot(gV(SV, 0, 1), gV(SV, 0, 5), gV(SV, 0, 9)),
          bV = jV / Math.hypot(gV(SV, 0, 0), gV(SV, 0, 4), gV(SV, 0, 8)),
          kV = ZV / cV,
          TV = !(Math.abs(bV) >= .001 || Math.abs(kV) >= .001);
        return this.clampToBand(jV, TV ? -(cV || 1) : ZV)
      }
      projectDirectionToScreenPos(VV) {
        if (!this.hasView) return;
        const XV = this.cameraPosition,
          PV = this.along;
        for (let tV = 0; tV < 3; tV++) PV[tV] = XV[tV] + 10 * VV[tV];
        return this.screenPos(PV, !1)
      }
      projectWorldPosToViewport(VV) {
        this.clip(VV, !0);
        const {
          clipX: XV,
          clipY: PV,
          clipW: tV
        } = this;
        return tV > 0 ? {
          x: 50 + XV / tV * 50,
          y: 50 - PV / tV * 50
        } : null
      }
      clip(VV, XV) {
        XV && (0, Gt.c)();
        const PV = this.api.apiView,
          tV = VV[0] - LV.x.origin(PV, 0, 0),
          pV = VV[1] - LV.x.origin(PV, 0, 1),
          fV = VV[2] - LV.x.origin(PV, 0, 2),
          IV = LV.x.viewProj;
        this.clipX = IV(PV, 0, 0) * tV + IV(PV, 0, 4) * pV + IV(PV, 0, 8) * fV + IV(PV, 0, 12), this.clipY = IV(PV, 0, 1) * tV + IV(PV, 0, 5) * pV + IV(PV, 0, 9) * fV + IV(PV, 0, 13), this.clipW = IV(PV, 0, 3) * tV + IV(PV, 0, 7) * pV + IV(PV, 0, 11) * fV + IV(PV, 0, 15)
      }
      clampToBand(VV, XV) {
        return (0, SV.g)(VV, XV, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Nt = PV(6251);
    const Rt = new TextEncoder,
      Mt = new Uint8Array(LV.N * LV.J);
    class At {
      constructor() {
        this.buttons = [], this.Zg = !0
      }
      set(VV) {
        this.buttons = VV, this.Zg = !1
      }
      attached() {
        this.Zg = 0 === this.buttons.length
      }
      write(VV) {
        if (this.Zg) return;
        const XV = new Uint8Array(LV.N),
          PV = new Uint8Array(LV.N);
        let tV = 0,
          pV = 0;
        for (const {
            id: fV,
            keycode: IV
          }
          of this.buttons) {
          if (tV === LV.N) break;
          const {
            read: VV,
            written: SV
          } = Rt.encodeInto(fV, Mt.subarray(pV, pV + LV.J));
          if (VV < fV.length) continue;
          const gV = Nt.h[IV];
          XV[tV] = "number" === typeof gV ? gV : 0, PV[tV] = SV, tV++, pV += SV
        }
        this.Zg = (0, LV.pe)(VV, 0, tV, XV, PV, Mt.subarray(0, pV))
      }
    }

    function yt(VV, XV, PV) {
      const tV = Rt.encode(XV);
      return tV.length <= LV.J && function(VV, XV, PV, tV) {
        return (0, gP.b)(), (0, LV.zf)(VV, XV, PV, tV)
      }(VV, 0, PV ? 1 : 0, tV)
    }
    var xt = PV(42186);
    const Ht = new TextDecoder,
      mt = new TextEncoder,
      Vp = new Uint8Array(0),
      Xp = [0, 0, 0],
      Pp = {
        off: LV.Kd.Off,
        key: LV.Kd.Key,
        touch: LV.Kd.Touch
      };
    class tp {
      constructor(VV) {
        var XV;
        this.options = VV, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new At, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = FV.o.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new qt, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.gc = VV => {
          if ((0, kV.g)(VV)) throw VV;
          this.onError(VV)
        }, this.api = VV.api, this.tables = VV.tables, this.onError = null !== (XV = VV.onError) && void 0 !== XV ? XV : VV => {
          console.error("Error in client game callback", VV)
        }, this.renderFrame = new Jt(this.api, VV.screenBandY), this.live = new ut(this.api), this.chunks = new ZX(this.api.memory, (() => this.api.apiView)), this.items = new uP({
          api: this.api,
          tables: VV.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: VV.beforeOp
        });
        const PV = () => this.stopped() ? null : this.cmd,
          tV = () => this.sessionLive;
        this.entityInfoWatch = new gt({
          cmd: PV,
          onError: this.onError
        }), this.entityInfo = new jt({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: tV
        }), this.particles = new HP({
          cmd: PV,
          isSessionLive: tV,
          onError: this.onError
        }), this.clientApi = new OP({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: VV.tables,
          cmd: PV,
          sendCmd: () => this.sendCmd(),
          isSessionLive: tV,
          beforeWrite: () => {
            var XV;
            if (this.stopped()) return !1;
            const PV = this.generation;
            return !1 !== (null === (XV = VV.beforeWrite) || void 0 === XV ? void 0 : XV.call(VV)) && PV === this.generation
          },
          playerDbId: () => {
            const VV = this.session;
            if (null === VV) throw new Error("No game session has started, so the local player has no DB id");
            return VV.playerDbId
          },
          playSound: VV.playSound,
          preloadSounds: VV.preloadSounds,
          hasPackModel: VV.hasPackModel,
          connectionSuspended: VV.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new MV({
          api: this.api,
          reportError: XV => {
            var PV;
            this.gc(XV), null === (PV = VV.reportCameraFault) || void 0 === PV || PV.call(VV, XV)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: VV.cameraScreen,
          showFacing: VV.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Wt(this.items, this.tables, (() => this.localPlayerAlive()), this.gc), this.itemSources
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
      clickCodeBlock(VV) {
        const XV = this.sessionLive ? this.sendCmd() : null;
        return null !== XV && (PV = XV, tV = 0, pV = VV[0], fV = VV[1], IV = VV[2], (0, gP.b)(), (0, LV.we)(PV, tV, pV, fV, IV));
        var PV, tV, pV, fV, IV
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(VV) {
        const XV = this.liveCmd();
        return null === XV ? (this.pendingZoom = VV, !1) : (this.pendingZoom = null, (0, LV.jg)(XV, 0, VV, 1))
      }
      wq(VV) {
        const XV = this.stopped() ? null : this.cmd;
        return null !== XV && (0, LV.cg)(XV, 0, VV ? 1 : 0)
      }
      respawn() {
        const VV = this.sessionLive ? this.sendCmd() : null;
        return null !== VV && (XV = VV, PV = 0, (0, gP.b)(), (0, LV.If)(XV, PV));
        var XV, PV
      }
      bindCustomButtonKeys(VV) {
        this.customButtons.set(VV)
      }
      pressCustomButton(VV, XV) {
        const PV = this.sessionLive ? this.sendCmd() : null;
        return null !== PV && yt(PV, VV, XV)
      }
      padMove(VV, XV, PV, tV, pV, fV) {
        const IV = this.liveCmd();
        return null !== IV && (0, LV.ef)(IV, 0, VV, XV, PV, tV, pV, fV)
      }
      thirdPersonFor(VV) {
        const XV = this.liveCmd();
        return null !== XV && (0, LV.ng)(XV, 0, null !== VV && void 0 !== VV ? VV : 1 / 0)
      }
      send(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== tV && jP(tV, PV ? bV.Id : 0, VV, (0, QV.f)(XV))
      }
      socketAttached(VV) {
        this.openSocket = VV, this.socketLeftSinceAttach = !1
      }
      socketDetached(VV) {
        this.openSocket === VV && (this.openSocket = 0)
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
      attach(VV) {
        const XV = () => VV.isStopped;
        this.stopped = XV, this.cmd = VV.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const PV = this.api.apiView;
        this.overflowGen = LV.x.eventOverflowGen(PV, 0), this.resyncOwed = 0 !== LV.x.eventOverflowMask(PV, 0), VV.setGameHost(this), VV.setEventWalker((VV => {
          this.api.walk(VV, this, XV)
        }))
      }
      watchPromptPick(VV) {
        this.promptWatch = VV, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : pp(LV.x.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? LV.tc.None : LV.x.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : LV.x.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === VV || VV >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, VV, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(VV) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(VV)
      }
      netEvent(VV) {
        "connection" === VV.type ? VV.phase === bV.H.Activated && VV.conn !== this.activeConn && VV.conn > this.closedThrough ? (this.endSession(), this.activeConn = VV.conn, this.endGameGrants(), this.dropGameCamera()) : VV.phase !== bV.H.Left && VV.phase !== bV.H.Closed || VV.conn !== this.activeConn ? VV.phase === bV.H.Resumed && 0 !== this.activeConn && VV.conn > this.closedThrough && (this.activeConn = VV.conn) : this.closeGame() : VV.conn === this.activeConn && 0 !== VV.conn && (VV.WI === Dt.k ? this.gunHit(VV.payload) : VV.WI === Zt.wc.EditItemCraftingRecipes || VV.WI === Dt.J ? this.items.touch() : (this.serverOptions(VV), this.gameMessage(VV)));
        const XV = this.options.onNetEvent;
        XV && this.guard((() => {
          XV(VV)
        }))
      }
      serverOptions(VV) {
        const XV = this.options.serverOptions,
          PV = XV ? this.decoded(ct, VV) : null;
        if (XV && PV) {
          this.guard((() => {
            XV.applyNewClientOptions(PV)
          }));
          const VV = PV.holdThirdPerson;
          void 0 !== VV && (this.thirdPersonWanted = VV, this.writeOwedThirdPerson())
        }
      }
      gameMessage(VV) {
        let XV = null;
        try {
          XV = function(VV) {
            if ("message" !== VV.type || VV.WI !== Zt.wc.GameCodeMessage || VV.payloadKind !== bV.yc.Msgpack) return null;
            const XV = (0, QV.e)(VV.payload);
            if (null === XV || "object" !== typeof XV || "string" !== typeof XV.messageType) throw new Error("GameCodeMessage without a messageType");
            return XV
          }(VV)
        } catch (PV) {
          this.sessionLive && this.onError(PV)
        }
        if (XV) {
          const {
            messageType: VV,
            data: PV
          } = XV;
          if ((0, dV.g)(VV)) return void this.guard((() => {
            (0, dV.e)(VV, PV)
          }));
          "freeCamPerms" === VV && this.freeCam.setGame(PV) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (XV => {
            XV.onReceivedMessageFromServer(VV, PV)
          }))
        }
      }
      decoded(VV, XV) {
        try {
          return VV(XV)
        } catch (PV) {
          return this.onError(PV), null
        }
      }
      setClientFreeCameraGrant(VV, XV) {
        this.freeCam.setClient(VV, XV), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(VV) {
        this.freeCam.setMovesFly(VV), this.writeFreeCam()
      }
      setBlockHighlight(VV) {
        this.highlight = VV, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const VV = this.thirdPersonWanted;
        VV !== this.thirdPersonHeld && this.thirdPersonFor(VV ? void 0 : 0) && (this.thirdPersonHeld = VV)
      }
      writeOwedHighlight() {
        const VV = this.liveCmd();
        if (null === VV || !this.highlightOwed) return;
        const XV = this.highlight;
        this.highlightOwed = null === XV ? !(0, LV.Qe)(VV, 0, Xp, Xp, 0) : !(0, LV.Qe)(VV, 0, XV.pos, XV.normal, 1)
      }
      localPlayerBound(VV) {
        var XV, PV;
        if (0 === this.activeConn || this.sessionLive && VV === this.boundId) return;
        const tV = this.sessionLive;
        let pV, fV, IV, SV;
        this.endSession(), tV && this.restartGameCamera();
        try {
          var gV;
          this.session = null;
          const VV = this.options.sessionInfo(this.activeConn);
          if (this.session = VV, !VV) return;
          pV = VV.gameNameWithVariation, fV = null !== (gV = (0, KV.Vb)(pV)) && void 0 !== gV ? gV : void 0, IV = (0, rV.p)(VV.lobbyName), SV = (0, rV.G)(VV.lobbyName)
        } catch (eV) {
          return void this.onError(eV)
        }
        const jV = {
          localPlayerId: String(VV)
        };
        let ZV = {},
          cV = [];
        try {
          var bV, kV;
          ZV = null !== (bV = null === (kV = this.options.gameFactory((0, KV.bc)(pV))) || void 0 === kV ? void 0 : kV(SV, IV, fV, jV)) && void 0 !== bV ? bV : {}
        } catch (eV) {
          this.gc(eV)
        }
        try {
          var LV, TV;
          cV = (0, WV.d)(null === (LV = (TV = this.options).defaultPlugins) || void 0 === LV ? void 0 : LV.call(TV, SV, IV, fV, jV), ZV.plugins)
        } catch (eV) {
          this.gc(eV)
        }
        const wV = [ZV, ...cV];
        this.owners = wV, this.tickers = wV.filter((VV => void 0 !== VV.rc)), this.renderers = wV.filter((VV => void 0 !== VV.onAfterRender)), this.receivers = wV.filter((VV => void 0 !== VV.onReceivedMessageFromServer)), this.writeAltVeto(wV), this.writeHooks(wV), this.writePublicLobby(SV), this.writeLocalDbId(null !== (XV = null === (PV = this.session) || void 0 === PV ? void 0 : PV.playerDbId) && void 0 !== XV ? XV : null), this.boundId = VV, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(wV, (VV => {
          var XV;
          null === (XV = VV.onCreate) || void 0 === XV || XV.call(VV, this.clientApi)
        }));
        const nV = this.generation;
        setTimeout((() => {
          nV === this.generation && !0 === this.tables.getClientOption("creative") && rt(this.tables)
        }), 0)
      }
      chunkSlot(VV, XV, PV, tV, pV, fV) {
        this.chunks.apply(VV, XV, PV, tV, pV, fV)
      }
      entityAdded(VV) {
        var XV;
        this.entityInfo.stale(VV), null === (XV = this.options.replayEntities) || void 0 === XV || XV.entityAdded(VV)
      }
      entityInfoChanged(VV) {
        var XV;
        this.entityInfo.stale(VV), null === (XV = this.options.replayEntities) || void 0 === XV || XV.entityInfoChanged(VV)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const VV = performance.now();
          this.round(this.tickers, fp), (0, Yt.b)(performance.now() - VV)
        }
      }
      afterWalk(VV) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const XV = this.options.replayEntities;
        XV && this.guard((() => {
          this.entityInfoWatch.want(St, XV.wantsWatch), XV.flush(this.entityInfoWatch.on)
        }));
        const PV = this.api.apiView,
          tV = LV.x.frameMs(PV, 0);
        Bt.n.frame(tV, LV.x.heading(PV, 0), LV.x.pitch(PV, 0), Bt.g[VV]);
        const pV = (0, Yt.j)(VV, tV);
        if (null !== pV) {
          const VV = this.renderFrame;
          this.guard((() => {
            (0, kt.b)().turnDamageIndicators(VV.cameraHeading), (0, kt.b)().turnSoundCues(VV.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(pV)
          })), this.round(this.renderers, (XV => {
            XV.onAfterRender(pV, VV)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== pV)
        } catch (IV) {
          this.gc(IV)
        }
        this.showZoom(), this.items.flush(this.gc), this.writePromptWatch(), this.writeCustomButtons();
        const fV = this.ticks;
        this.ticks = 0, (0, Yt.f)(fV, VV, pV, this.gc)
      }
      entityRemoved(VV) {
        this.live.despawned(VV), this.entityInfo.removed(VV)
      }
      ackEventOverflow() {
        const VV = this.api.apiView,
          XV = LV.x.eventOverflowGen(VV, 0),
          PV = XV - this.overflowGen >>> 0;
        if (0 === PV && !this.resyncOwed) return;
        this.overflowGen = XV;
        const tV = LV.x.eventOverflowMask(VV, 0),
          pV = this.cmd;
        0 === tV || null === pV || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, LV.Be)(pV, 0, tV);
        const fV = this.options.onEventOverflow;
        0 !== PV && fV && this.guard((() => {
          fV(tV, PV)
        }))
      }
      gameCall(VV, XV, PV, tV, pV, fV, IV, SV, gV) {
        if (VV === LV.ic.Director) try {
          return this.scriptedCamera.call(XV, PV, tV, pV, fV, IV)
        } catch (jV) {
          return this.gc(jV), LV.pb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return VV === LV.ic.AltVeto ? LV.n.Allow : 0;
        try {
          return this.callGames(VV, XV, PV, tV, pV, fV, IV, SV)
        } catch (jV) {
          throw (0, kV.g)(jV) && (this.fault = jV), jV
        }
      }
      takeFault() {
        const VV = this.fault;
        return this.fault = void 0, VV
      }
      callGames(VV, XV, PV, tV, pV, fV, IV, SV) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: gV
        } = this.options, jV = String(this.boundId);
        switch (VV) {
          case LV.ic.AltVeto:
          case LV.ic.AltAction: {
            const SV = 0 !== IV,
              [ZV, cV, bV] = SV ? [XV, PV, tV] : [void 0, void 0, void 0],
              kV = SV ? gV.nameOfId(pV) : "Air",
              TV = pp(fV);
            if (VV === LV.ic.AltAction) return this.first((VV => {
              var XV;
              return null === (XV = VV.onPlayerAltAction) || void 0 === XV ? void 0 : XV.call(VV, jV, ZV, cV, bV, kV, TV)
            })), 0;
            const wV = this.first((VV => {
              var XV;
              return null === (XV = VV.onPlayerAttemptAltAction) || void 0 === XV ? void 0 : XV.call(VV, jV, ZV, cV, bV, kV, TV)
            }));
            return "preventAction" === wV ? LV.n.Prevent : "preventPlacement" === wV ? LV.n.PreventPlacement : LV.n.Allow
          }
          case LV.ic.Click: {
            const VV = SV,
              ZV = 0 !== (VV & LV.X.Alt),
              cV = 0 !== (VV & LV.X.HasPos),
              bV = cV ? gV.nameOfId(pV) : "Air",
              [kV, TV, wV] = cV ? [XV, PV, tV] : [null, null, null],
              nV = pp(fV),
              eV = 0 !== (VV & LV.X.Up),
              sV = pp(IV);
            if (0 === (VV & LV.X.AttackOnly) && this.first((VV => {
                var XV, PV;
                return eV ? null === (XV = VV.onPlayerClickUp) || void 0 === XV ? void 0 : XV.call(VV, jV, ZV, kV, TV, wV, bV, nV) : null === (PV = VV.onPlayerClick) || void 0 === PV ? void 0 : PV.call(VV, jV, ZV, kV, TV, wV, bV, nV)
              })), !eV && !ZV && null !== sV) {
              const VV = this.clientApi.getPositionView(sV),
                XV = VV ? [VV[0], VV[1], VV[2]] : [0, 0, 0];
              this.first((VV => {
                var PV;
                return null === (PV = VV.onPlayerAttackEntity) || void 0 === PV ? void 0 : PV.call(VV, jV, sV, XV)
              }))
            }
            return 0
          }
          case LV.ic.ChangeBlock: {
            const VV = gV.nameOfId(pV),
              IV = gV.nameOfId(fV);
            return this.first((pV => {
              var fV;
              return null === (fV = pV.onPlayerChangeBlock) || void 0 === fV ? void 0 : fV.call(pV, jV, XV, PV, tV, VV, IV)
            })), 0
          }
          case LV.ic.DropItem: {
            const VV = gV.nameOfId(XV);
            return this.first((XV => {
              var pV;
              return null === (pV = XV.onPlayerDropItem) || void 0 === pV ? void 0 : pV.call(XV, jV, VV, PV, tV)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${VV}`)), 0
        }
      }
      changeBlockFail(VV, XV, PV, tV, pV, fV, IV) {
        const SV = pV === LV.Tc ? null : Ht.decode(this.api.eventBytes(fV, Math.min(pV, IV)));
        this.failures.push({
          FP: [VV, XV, PV],
          KP: tV,
          rP: SV
        })
      }
      changeBlockFailEnd() {
        const VV = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (XV => {
          var PV;
          null === (PV = XV.onChangeBlockFail) || void 0 === PV || PV.call(XV, VV)
        })), this.mZ("blockChangeRefused", null), this.mZ("EditBoard", {
          pos: null
        }), this.mZ("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(VV, XV, PV, tV, pV, fV) {
        VV === LV.yc.ChestOpened ? this.items.chestOpened(PV, tV, pV) : VV !== LV.yc.Synced && VV !== LV.yc.ChestClosed && VV !== LV.yc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(VV, XV, PV, tV) {
            switch (VV) {
              case LV.yc.Synced:
                IV.j.mZ("syncedInvenFromServer");
                break;
              case LV.yc.ChestOpened:
              case LV.yc.ChestClosed:
                IV.j.mZ("chestToggleFromServer", VV === LV.yc.ChestOpened, !0);
                break;
              case LV.yc.ChestRefreshed:
                IV.j.mZ("chestRefreshedFromServer");
                break;
              case LV.yc.EnchantingTable:
                IV.j.mZ("enchantingTable", {
                  rS: tV,
                  position: PV
                });
                break;
              case LV.yc.HotbarRequest:
                IV.j.mZ("setSelectedInventorySlotI", XV, !0);
                break;
              case LV.yc.Scrolled:
                IV.j.mZ("ScrollInventorySlot", XV);
                break;
              case LV.yc.NumberKey:
                IV.j.mZ("numkeyPressed", XV + 1);
                break;
              case LV.yc.DropRequested:
                IV.j.mZ("DropInvenItem", 0 !== XV);
                break;
              default:
                throw new kV.d(`InventoryEvent of no kind: what ${VV}`)
            }
          }(VV, XV, [PV, tV, pV], fV)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(VV, XV, PV, tV) {
        this.mZ("shotPlayer", {
          playerId: String(VV),
          damage: XV,
          wasCrit: 0 !== tV,
          distance: PV
        })
      }
      localHurt(VV, XV) {
        this.mZ("closeShopOnDamaged", null), this.guard((() => {
          IV.j.mZ("damagedByOtherPlayer", {
            tX: null,
            direction: Number.isNaN(XV) ? null : XV,
            Fp: VV
          })
        }))
      }
      attackHit(VV, XV, PV, tV, pV) {
        this.guard((() => {
          IV.j.mZ("yourAttackHit", {
            HV: tV,
            screenPos: this.renderFrame.projectDirectionToScreenPos([VV, XV, PV]),
            hitSelf: pV
          })
        }))
      }
      physicsType(VV) {
        this.localPhysicsType = VV, this.mZ("PlayerPhysicsTypeUpdate", VV)
      }
      vehicleEffect(VV, XV, PV, tV, pV) {
        this.guard((() => {
          VV === bV.Ud.UPDATE ? (0, iV.f)(XV, {
            icon: PV,
            level: tV,
            displayName: null,
            durationMs: pV
          }) : aV.c.remove(XV)
        }))
      }
      zoomChanged(VV) {
        this.zoom = VV, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.mZ("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.mZ("showBottomMessage", xt.e)
      }
      showZoom() {
        const VV = this.scriptedCamera.holdsView();
        !this.zoomUnshown || VV && this.zoomHeld || (this.zoomUnshown = !1, this.mZ("cameraZoomSet", this.zoom)), this.zoomHeld = VV
      }
      gunHit(VV) {
        this.guard((() => {
          const {
            tX: XV,
            pX: PV
          } = (0, vt.b)(Dt.k, VV);
          IV.j.mZ("damagedByOtherPlayer", {
            tX: XV,
            direction: PV
          })
        }))
      }
      uiEvent(VV, XV, PV, tV, pV, fV, IV, SV) {
        this.guard((() => {
          Lt(VV, XV, [PV, tV, pV], fV, this.items, this.options.tables, (() => Ht.decode(this.api.eventBytes(IV, SV))))
        }))
      }
      writeAltVeto(VV) {
        const XV = this.cmd;
        if (!XV) return;
        let PV;
        try {
          PV = function(VV, XV) {
            const PV = new Set;
            let tV = !1;
            for (const pV of VV)
              if (pV.onPlayerAttemptAltAction) {
                if (tV = !0, !pV.altVetoBlocks) return {
                  mode: LV.he.All,
                  roots: []
                };
                for (const VV of pV.altVetoBlocks) PV.add(XV.getMetaInfo(VV).rootId)
              } return tV ? PV.size > LV.Kc ? {
              mode: LV.he.All,
              roots: []
            } : {
              mode: LV.he.Filter,
              roots: [...PV]
            } : {
              mode: LV.he.Off,
              roots: []
            }
          }(VV, this.options.tables)
        } catch (pV) {
          this.onError(pV), PV = {
            mode: LV.he.All,
            roots: []
          }
        }
        if (PV.mode === LV.he.Off && !this.vetoSet) return;
        const tV = new Uint8Array(new Uint32Array(PV.roots).buffer);
        (0, LV.Qf)(XV, 0, PV.mode, PV.roots.length, tV) ? this.vetoSet = PV.mode !== LV.he.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(VV) {
        const XV = this.cmd;
        if (!XV) return;
        const PV = function(VV) {
          let XV = 0;
          for (const PV of VV) PV.onPlayerAltAction && (XV |= 1 << LV.ic.AltAction), (PV.onPlayerClick || PV.onPlayerClickUp || PV.onPlayerAttackEntity) && (XV |= 1 << LV.ic.Click), PV.onPlayerChangeBlock && (XV |= 1 << LV.ic.ChangeBlock), PV.onPlayerDropItem && (XV |= 1 << LV.ic.DropItem);
          return XV
        }(VV);
        (0 !== PV || this.hooksSet) && ((0, LV.$f)(XV, 0, PV) ? this.hooksSet = 0 !== PV : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const VV = this.cmd;
        VV && !this.stopped() && this.customButtons.write(VV)
      }
      writePromptWatch() {
        const VV = this.cmd,
          XV = this.promptWatch;
        XV !== this.promptWatchSent && VV && !this.stopped() && (0, LV.sg)(VV, 0, Pp[XV]) && (this.promptWatchSent = XV)
      }
      writePublicLobby(VV) {
        const XV = this.cmd;
        XV && VV !== this.writtenPublicLobby && ((0, LV.fg)(XV, 0, VV ? 1 : 0) ? this.writtenPublicLobby = VV : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(VV) {
        const XV = this.cmd;
        XV && ((0, LV.ag)(XV, 0, null === VV ? 0 : 1, null === VV ? Vp : mt.encode(VV)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(VV) {
        const XV = this.generation;
        for (const tV of this.owners) {
          if (XV !== this.generation) break;
          try {
            const XV = VV(tV);
            if (void 0 !== XV) return XV
          } catch (PV) {
            this.gc(PV)
          }
        }
      }
      mZ(VV, XV) {
        this.guard((() => {
          IV.j.mZ(VV, XV)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (VV) {
          this.gc(VV)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (VV) {
          this.gc(VV)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = FV.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const VV = this.owners;
        let XV;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (tV) {
          XV = tV
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (tV) {
          XV ??= tV
        }
        this.round(VV, Ip, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (tV) {
          XV ??= tV
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (tV) {
          XV ??= tV
        }
        const PV = this.options.onSessionEnd;
        if (PV) try {
          PV()
        } catch (tV) {
          this.onError(tV)
        }
        void 0 !== XV && this.gc(XV)
      }
      round(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = this.generation;
        for (const fV of VV) {
          if (tV !== this.generation) break;
          try {
            XV(fV)
          } catch (pV) {
            PV ? this.onError(pV) : this.gc(pV)
          }
        }
      }
      guard(VV) {
        try {
          VV()
        } catch (XV) {
          this.gc(XV)
        }
      }
    }

    function pp(VV) {
      return VV === LV.Wc ? null : String(VV)
    }

    function fp(VV) {
      VV.rc(bV.Od)
    }

    function Ip(VV) {
      var XV;
      null === (XV = VV.onClose) || void 0 === XV || XV.call(VV)
    }

    function Sp(VV, XV) {
      VV.watch((() => {
        const PV = function(VV) {
          const XV = [],
            PV = Math.min(Ut, VV.length);
          for (let pV = 0; pV < PV; pV++) {
            var tV;
            const PV = null === (tV = VV.slot(pV)) || void 0 === tV ? void 0 : tV.typeObj,
              fV = PV ? (0, st.gunTypeOf)(PV.id) : void 0;
            void 0 !== fV && XV.push(EX[fV])
          }
          return XV
        }(VV);
        PV.length > 0 && (XV.preload(PV.flatMap((VV => hX(VV)))), XV.preload(hX(OX)))
      }))
    }
    var gp = PV(39224),
      jp = PV(6303),
      Zp = PV(39254),
      cp = PV(39215),
      bp = PV(39248);

    function kp(VV) {
      const XV = (0, gp.countDecodesAs)(new jp.Howl({
          src: [...(0, cp.y)(VV).src],
          pool: 15,
          preload: !1
        }), "sound"),
        PV = XV.load.bind(XV);
      return XV.load = () => (XV._preload = !0, (0, bp.e)(VV), PV()), XV
    }

    function Lp(VV, XV, PV) {
      const tV = VV.listener;
      if (tV.positionX) Tp(tV.positionX, XV, PV, 0), Tp(tV.positionY, XV, PV, 1), Tp(tV.positionZ, XV, PV, 2), Tp(tV.forwardX, XV, PV, 3), Tp(tV.forwardY, XV, PV, 4), Tp(tV.forwardZ, XV, PV, 5), Tp(tV.upX, XV, PV, 6), Tp(tV.upY, XV, PV, 7), Tp(tV.upZ, XV, PV, 8);
      else {
        let VV = !1;
        for (let tV = 0; tV < 9; tV++) VV ||= XV[tV] !== PV[tV];
        VV && (tV.setPosition(XV[0], XV[1], XV[2]), tV.setOrientation(XV[3], XV[4], XV[5], XV[6], XV[7], XV[8]), PV.set(XV))
      }
    }

    function Tp(VV, XV, PV, tV) {
      XV[tV] !== PV[tV] && (VV.value = XV[tV], PV[tV] = XV[tV])
    }
    class wp {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(VV) {
        this.pose.set(VV);
        const XV = jp.Howler.ctx;
        return !!XV && (XV !== this.watchedCtx && (this.watchedCtx = XV, this.written.fill(Number.NaN), XV.addEventListener("statechange", (() => {
          "running" === XV.state && Lp(XV, this.pose, this.written)
        }))), "running" === XV.state && Lp(XV, VV, this.written), !0)
      }
      muffle(VV) {
        (0, Zp.g)(VV)
      }
    }
    var np = PV(39482),
      ep = PV(42175);
    let sp = null,
      Yp = null;

    function Up() {
      return null === sp && (sp = document.createElement("div"), sp.className = "WasmCameraLayer", sp.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(sp)), sp
    }

    function Cp() {
      return Yp ??= new ep.d(new np.d(Up)), Yp
    }

    function lp() {
      var VV;
      null === (VV = Yp) || void 0 === VV || VV.clear(), Ep(null)
    }

    function Ep(VV) {
      tV.b.get("scriptedCameraFacing") !== VV && tV.b.set({
        scriptedCameraFacing: VV
      })
    }
    var Op = PV(11134),
      Fp = PV(11101),
      Kp = PV(42199),
      rp = PV(44146),
      Wp = PV(5095);
    const dp = Object.entries(LV.hc).reduce(((VV, XV) => {
      let [PV, tV] = XV;
      return VV[tV] = PV, VV
    }), []);

    function ap(VV, XV) {
      var PV;
      return 0 !== ((null !== (PV = VV.itemFlags[XV]) && void 0 !== PV ? PV : 0) & LV.Cc.Stackable)
    }
    const ip = /^(0|[1-9][0-9]*)$/,
      zp = {
        displayName: (VV, XV) => (0, st.displayNameOf)(XV),
        description: (VV, XV) => (0, st.descriptionOf)(XV),
        type: (VV, XV) => (0, st.itemTypeOf)(XV),
        clipSize: (VV, XV) => (0, st.clipSizeOf)(XV),
        armourReduction: (VV, XV) => (0, st.armourReductionOf)(XV),
        scopeType: (VV, XV) => (0, st.scopeTypeOf)(XV),
        stackable: ap,
        harvestType: (VV, XV) => dp[VV.blockHarvestTypes[XV]],
        harvestLevel: (VV, XV) => {
          const PV = VV.blockHarvestLevels[XV];
          return PV === LV.Hc ? void 0 : PV
        },
        harvests: (VV, XV) => {
          var PV;
          const tV = null !== (PV = VV.itemHarvests[XV]) && void 0 !== PV ? PV : 0;
          return 0 !== tV ? dp[tV] : void 0 === (0, st.harvestsNullLevelOf)(XV) ? void 0 : null
        },
        level: (VV, XV) => {
          var PV, tV;
          const pV = null !== (PV = VV.itemLevels[XV]) && void 0 !== PV ? PV : LV.Hc;
          return pV !== LV.Hc ? pV : null !== (tV = (0, st.harvestsNullLevelOf)(XV)) && void 0 !== tV ? tV : void 0
        }
      };

    function vp(VV, XV, PV) {
      return Bp(new Uint8Array(Math.floor(VV.length / XV)), VV, XV, PV)
    }

    function Dp(VV, XV, PV) {
      return Bp(new Uint16Array(Math.floor(VV.length / XV)), VV, XV, PV)
    }

    function Bp(VV, XV, PV, tV) {
      const pV = new DataView(XV.buffer, XV.byteOffset, XV.byteLength);
      for (let fV = 0; fV < VV.length; fV++) VV[fV] = tV(pV, fV * PV);
      return VV
    }
    class Qp {
      constructor(VV, XV) {
        this.options = XV, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = VV => {
          const XV = this.idOf(VV);
          if (void 0 === XV) throw new Error(`No item is named ${VV}, an item's root`);
          return XV
        };
        const PV = XV => {
            const PV = XV();
            return new Uint8Array(VV.memory().buffer, VV.scratch(), PV).slice()
          },
          tV = (new TextDecoder).decode(PV((() => VV.queries.itemNames()))).split("\n"),
          pV = PV((() => VV.queries.blockProps())),
          fV = PV((() => VV.queries.itemProps()));
        this.props = {
          blockFlags: vp(pV, LV.D.BYTES, LV.D.flags),
          blockHarvestTypes: vp(pV, LV.D.BYTES, LV.D.harvestType),
          blockHarvestLevels: vp(pV, LV.D.BYTES, LV.D.harvestLevel),
          blockAttachedTops: Dp(pV, LV.D.BYTES, LV.D.attachedTop),
          itemFlags: vp(fV, LV.Gc.BYTES, LV.Gc.flags),
          itemHarvests: vp(fV, LV.Gc.BYTES, LV.Gc.harvests),
          itemLevels: vp(fV, LV.Gc.BYTES, LV.Gc.level)
        }, (0, Wp.l)(Object.freeze(tV)), (0, rp.c)()
      }
      idOf(VV) {
        if ("number" === typeof VV) return void 0 === (0, Wp.e)(VV) ? void 0 : VV;
        const XV = (0, Wp.d)(VV);
        return void 0 === XV && ip.test(VV) ? void 0 === (0, Wp.e)(+VV) ? void 0 : +VV : XV
      }
      getMetaInfo(VV) {
        if (!VV || VV === Op.c) return Op.d;
        const XV = this.idOf(VV);
        if (void 0 === XV) throw new Error(`Item ${VV} not found in registry`);
        return this.metaOf(XV)
      }
      blockRootId(VV) {
        return 0 !== VV && void 0 !== (0, Wp.e)(VV) ? this.metaOf(VV).rootId : VV
      }
      metaOf(VV) {
        return this.metas[VV] ??= (0, Fp.n)((0, Wp.e)(VV), VV, this.rootIdOf, (0, st.rootMetaDescOf)(VV))
      }
      getItemId(VV) {
        if (!VV || VV === Op.c) return 0;
        const XV = this.idOf(VV);
        if (void 0 === XV) throw new Error(`Invalid block name. You sent ${VV}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return XV
      }
      getItemName(VV) {
        if (!VV || VV === Op.c) return Op.c;
        const XV = this.idOf(VV);
        if (void 0 === XV) throw new Error(`Item ${VV} not found in registry`);
        return (0, Wp.e)(XV)
      }
      blockNameToBlockId(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (VV === Op.c) return 0;
        let PV = this.idOf(VV);
        if (void 0 === PV || !this.isBlockId(PV)) {
          const XV = VV.indexOf("|"),
            tV = XV > 0 ? (0, Wp.d)(VV.slice(0, XV)) : void 0;
          PV = void 0 !== tV && this.isBlockId(tV) && (0, st.rootMetaDescOf)(tV) === VV ? tV : void 0
        }
        if (void 0 !== PV) return PV;
        if (!XV) throw new Error(`Invalid block name. You sent ${VV}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(VV) {
        return VV > 0 && VV < this.props.blockFlags.length
      }
      nameOfId(VV) {
        return 0 !== VV && (0, Wp.e)(VV) || Op.c
      }
      itemType(VV) {
        const XV = VV ? this.idOf(VV) : void 0;
        if (!XV) return null;
        let PV = this.types.get(XV);
        return void 0 === PV && (PV = Object.freeze({
          id: XV,
          name: (0, Wp.e)(XV),
          meta: this.getMetaInfo(XV),
          stackable: ap(this.props, XV),
          type: (0, st.itemTypeNameOf)(XV),
          clipSize: (0, st.clipSizeOf)(XV),
          scopeType: (0, st.scopeTypeOf)(XV),
          showsAimingUi: (0, st.showsAimingUi)(XV)
        }), this.types.set(XV, PV)), PV
      }
      getItemStat(VV, XV) {
        if (Kp.d.has(XV)) {
          const PV = "minChargeStateToUse" === XV ? this.getMetaInfo(VV).rootName : this.getItemName(VV),
            tV = this.options.get((0, Kp.e)(PV, XV));
          if (null !== tV && void 0 !== tV) return tV
        }
        return this.defaultStat(VV, XV, this.statOf(XV))
      }
      getDisplayName(VV) {
        return this.getItemStat(VV, "displayName")
      }
      getDefaultItemStat(VV, XV) {
        return this.defaultStat(VV, XV, this.statOf(XV))
      }
      statOf(VV) {
        const XV = zp[VV];
        return void 0 === XV && function(VV, XV) {
          throw new Error(`ClientApi.${VV} is not available yet in the wasm client (${XV})`)
        }(`getItemStat("${VV}")`, `a table of the stat: the wasm client answers ${Object.keys(zp).join(", ")}`), XV
      }
      defaultStat(VV, XV, PV) {
        const tV = this.idOf(VV),
          pV = void 0 === tV ? void 0 : PV(this.props, tV);
        return null !== pV && void 0 !== pV || "displayName" !== XV ? pV : this.getItemName(VV)
      }
      getClientOption(VV) {
        return this.options.get(VV)
      }
      getGunStats(VV) {
        return this.getClientOption(`${VV}GunStats`)
      }
      watchClientOption(VV, XV) {
        return this.options.subscribe(VV, XV)
      }
      isSolidBlockId(VV) {
        var XV;
        return 0 !== ((null !== (XV = this.props.blockFlags[VV]) && void 0 !== XV ? XV : 0) & LV.z.Solid)
      }
      isStackableId(VV) {
        return ap(this.props, VV)
      }
      isFluidBlockId(VV) {
        var XV;
        return 0 !== ((null !== (XV = this.props.blockFlags[VV]) && void 0 !== XV ? XV : 0) & LV.z.Fluid)
      }
      canPlaceOverBlockId(VV) {
        var XV;
        return 0 !== ((null !== (XV = this.props.blockFlags[VV]) && void 0 !== XV ? XV : 0) & LV.z.PlaceOver)
      }
      attachedTopOf(VV) {
        var XV;
        return null !== (XV = this.props.blockAttachedTops[VV]) && void 0 !== XV ? XV : 0
      }
      isDroplessBlockId(VV) {
        return (0, st.dropsNothing)(VV)
      }
    }

    function op(VV, XV) {
      const PV = new Map;
      return (tV, pV) => {
        const fV = XV.idOf(tV),
          IV = void 0 === fV ? null : (tV => {
            let pV = PV.get(tV);
            if (void 0 === pV) {
              const fV = VV.queries.salvageRecipe(tV),
                IV = new DataView(VV.memory().buffer, VV.scratch(), fV),
                SV = [];
              for (let VV = 0; VV + LV.Yd.BYTES <= fV; VV += LV.Yd.BYTES) SV.push(Object.freeze({
                item: XV.nameOfId(LV.Yd.item(IV, VV)),
                amt: LV.Yd.amount(IV, VV)
              }));
              pV = 0 === SV.length ? null : Object.freeze(SV), PV.set(tV, pV)
            }
            return pV
          })(fV);
        if (null === IV || void 0 === pV) return IV;
        const SV = pV <= 0 ? 1 : pV;
        return IV.map((VV => {
          let {
            item: XV,
            amt: PV
          } = VV;
          return {
            item: XV,
            amt: PV * SV
          }
        }))
      }
    }
    var hp = PV(39012),
      qp = PV(36414),
      Gp = PV(36592),
      Jp = PV(10712),
      Np = PV(39382),
      Rp = PV(43995),
      Mp = PV(53326);
    const Ap = -1,
      yp = new Uint8Array(0),
      xp = new TextEncoder;

    function Hp(VV) {
      if (null === VV) return null;
      const XV = xp.encode(VV);
      return XV.byteLength < bV.Wc ? XV : XV.subarray(0, bV.Wc - 1)
    }
    class mp {
      constructor(VV) {
        this.deps = VV, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ap, this.keyframesSettled = !1, this.reloadFrom = Ap
      }
      reloadKeyframes() {
        var VV, XV;
        this.keyframesVersion = Ap, this.reloadFrom = null !== (VV = null === (XV = this.view()) || void 0 === XV ? void 0 : XV.version) && void 0 !== VV ? VV : Ap
      }
      setPlayback(VV) {
        const XV = 1 === this.deps.core.yIV(VV);
        return XV && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ap, this.reloadFrom = Ap), XV
      }
      async open(VV, XV) {
        const PV = await this.deps.replay.open(VV, XV);
        return "opening" === PV && (this.reloadKeyframes(), this.deps.recorder.prefetch()), PV
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(VV)), XV)
      }
      setSpeed(VV) {
        this.deps.replay.setSpeed(VV)
      }
      setCameraMode(VV) {
        this.deps.replay.setCameraMode(Mp.d.indexOf(VV))
      }
      view() {
        var VV;
        const XV = LV.x.replayViewPtr(this.deps.apiView(), 0);
        if (0 === XV) return this.lastView = null, null;
        const PV = new DataView(this.deps.buffer(), XV, LV.Od.BYTES),
          tV = LV.Od.version(PV, 0),
          pV = this.lastView;
        if (null !== pV && pV.version === tV) return pV;
        const fV = LV.Od.markIn(PV, 0),
          IV = {
            version: tV,
            state: LV.Od.state(PV, 0),
            cameraMode: null !== (VV = Mp.d[LV.Od.cameraMode(PV, 0)]) && void 0 !== VV ? VV : "recording",
            rc: LV.Od.rc(PV, 0),
            totalTicks: LV.Od.totalTicks(PV, 0),
            speed: LV.Od.speed(PV, 0),
            mark: fV === LV.Ld ? null : {
              inTick: fV,
              outTick: LV.Od.markOut(PV, 0)
            },
            editVersion: LV.Od.editVersion(PV, 0)
          };
        return this.lastView = IV, IV
      }
      keyframes() {
        const VV = this.view();
        if (null === VV) return [];
        VV.version !== this.reloadFrom && (this.reloadFrom = Ap);
        const XV = this.reloadFrom === Ap && VV.state !== bV.Bd.Cropping && VV.state !== bV.Bd.None,
          PV = XV ? VV.editVersion : VV.version;
        if (PV === this.keyframesVersion && XV === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: tV
        } = this.deps, pV = tV.dIV(), fV = tV.Sn(), IV = [];
        if (0 !== fV && pV > 0) {
          const VV = new DataView(this.deps.buffer(), fV, pV * bV.Jc);
          for (let XV = 0; XV < pV; XV++) {
            const PV = XV * bV.Jc,
              tV = XV => VV.getFloat64(PV + XV, !0);
            IV.push({
              rc: VV.getUint32(PV + bV.Uc, !0),
              position: [tV(bV.Tc), tV(bV.Tc + 8), tV(bV.Tc + 16)],
              direction: [tV(bV.Mc), tV(bV.Mc + 8), tV(bV.Mc + 16)],
              easing: [tV(bV.Pc), tV(bV.Pc + 8), tV(bV.Pc + 16), tV(bV.Pc + 24)]
            })
          }
        }
        return this.keyframesVersion = PV, this.keyframesSettled = XV, this.lastKeyframes = IV, IV
      }
      addKeyframe() {
        const VV = this.deps.apiView(),
          XV = [LV.x.eye(VV, 0, 0), LV.x.eye(VV, 0, 1), LV.x.eye(VV, 0, 2)];
        return this.deps.replay.addKeyframe(XV, function(VV, XV) {
          const PV = Math.cos(XV);
          return [PV * Math.sin(VV), -Math.sin(XV), PV * Math.cos(VV)]
        }(LV.x.heading(VV, 0), LV.x.pitch(VV, 0)))
      }
      setKeyframe(VV) {
        return this.deps.replay.setKeyframe(VV.rc, Float64Array.from([...VV.position, ...VV.direction, ...VV.easing]))
      }
      moveKeyframe(VV, XV) {
        return this.deps.replay.moveKeyframe(VV, XV)
      }
      deleteKeyframes(VV, XV) {
        return this.deps.replay.deleteKeyframes(VV, XV)
      }
      setMark(VV) {
        var XV, PV;
        return this.deps.replay.setMark(null !== (XV = null === VV || void 0 === VV ? void 0 : VV.inTick) && void 0 !== XV ? XV : -1, null !== (PV = null === VV || void 0 === VV ? void 0 : VV.outTick) && void 0 !== PV ? PV : -1)
      }
      crop(VV, XV) {
        const PV = this.deps.replay.crop(VV, XV);
        return PV && this.reloadKeyframes(), PV
      }
      save(VV) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(VV)
      }
      recorderControl(VV) {
        this.deps.recorder.control(VV)
      }
      recorderPrefs(VV, XV) {
        this.deps.recorder.prefs(VV, XV)
      }
      recorderOption(VV, XV) {
        const PV = this.deps.cmd();
        return null !== PV && (0, LV.Ef)(PV, 0, VV, null === XV ? yp : xp.encode(XV))
      }
      recordFlyingText(VV, XV, PV, tV) {
        const pV = this.deps.cmd(),
          fV = Math.max(0, Math.min(4294967295, Math.round(tV)));
        return null !== pV && (0, LV.Af)(pV, 0, XV, PV, fV, xp.encode(VV))
      }
      recordPlayerKilled(VV, XV, PV, tV) {
        const pV = this.deps.cmd();
        return null !== pV && (0, LV.Ff)(pV, 0, VV, XV, Math.max(0, PV), xp.encode(tV))
      }
      recordKillfeed(VV, XV, PV) {
        var tV, pV;
        const fV = this.deps.cmd(),
          IV = function(VV) {
            const XV = VV.reduce(((VV, XV) => {
                var PV;
                return VV + Zt.Ab + (null !== (PV = null === XV || void 0 === XV ? void 0 : XV.byteLength) && void 0 !== PV ? PV : 0)
              }), 0),
              PV = new Uint8Array(XV),
              tV = new DataView(PV.buffer);
            let pV = 0;
            for (const IV of VV) {
              var fV;
              tV.setUint16(pV, null !== (fV = null === IV || void 0 === IV ? void 0 : IV.byteLength) && void 0 !== fV ? fV : bV.Wc, !0), pV += Zt.Ab, null !== IV && (PV.set(IV, pV), pV += IV.byteLength)
            }
            return PV
          }([Hp(VV.name), Hp(VV.colour), Hp(XV.name), Hp(XV.colour), Hp(PV)]);
        return null !== fV && (0, LV.Bf)(fV, 0, null !== (tV = VV.id) && void 0 !== tV ? tV : LV.Xc, null !== (pV = XV.id) && void 0 !== pV ? pV : LV.Xc, IV)
      }
      recorderSession(VV, XV) {
        this.deps.recorder.session({
          session: XV,
          lobbyType: VV.lobbyType,
          game: VV.gameNameWithVariation,
          lobby: VV.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.FIV()
      }
      filePartDone(VV, XV) {
        this.deps.recorder.filePartDone(VV, XV)
      }
      fileDone(VV) {
        this.deps.recorder.fileDone(VV)
      }
    }
    const Vf = -2147483648;
    class Xf {
      constructor(VV) {
        var XV;
        this.deps = VV, this.state = et.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (XV = VV.now) && void 0 !== XV ? XV : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var VV, XV, PV;
        return null === (VV = null === (XV = (PV = this.deps).live) || void 0 === XV ? void 0 : XV.call(PV)) || void 0 === VV || VV
      }
      activated(VV) {
        var XV, PV;
        this.live && (this.viewerShown(!0 === (null === (XV = (PV = this.deps).viewerOpen) || void 0 === XV ? void 0 : XV.call(PV))), this.deps.client.recorderSession(VV, (0, Mp.h)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var VV, XV;
        this.live && (this.state.recording || !0 !== (null === (VV = (XV = this.deps).viewerOpen) || void 0 === VV ? void 0 : VV.call(XV))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(bV.kd.ToggleRecording)) : this.deps.notify(Jp.e.appCantSave) : this.deps.notify(Jp.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(bV.kd.SaveClip) : this.deps.notify(Jp.e.appCantSave) : this.deps.notify(Jp.e.clippingNotOn)
      }
      viewerShown(VV) {
        this.live && this.deps.client.recorderControl(VV ? bV.kd.ViewerOpened : bV.kd.ViewerClosed)
      }
      setPrefs(VV, XV) {
        if (this.live) {
          const PV = VV && this.deps.canDownload();
          PV && this.releaseOptions(), this.deps.client.recorderPrefs(PV, XV)
        }
      }
      setAllOptions(VV) {
        var XV;
        this.live && (null === (XV = this.heldOptions) || void 0 === XV || XV.clear(), VV.forEach(((VV, XV) => {
          this.sendOption(XV, VV)
        })))
      }
      setOption(VV, XV) {
        this.live && (this.heldOptions ? this.heldOptions.set(VV, XV) : this.sendOption(VV, XV))
      }
      releaseOptions() {
        const VV = this.heldOptions;
        if (VV) {
          this.heldOptions = null;
          for (const [XV, PV] of VV) this.sendOption(XV, PV)
        }
      }
      sendOption(VV, XV) {
        var PV;
        this.deps.client.recorderOption(VV, void 0 === XV || null === XV ? null : null !== (PV = JSON.stringify(XV)) && void 0 !== PV ? PV : null)
      }
      recordFlyingText(VV, XV, PV, tV) {
        this.live && this.deps.client.recordFlyingText(VV, XV, PV, tV)
      }
      recordPlayerKilled(VV, XV, PV, tV) {
        this.live && this.deps.client.recordPlayerKilled(VV, XV, PV, tV)
      }
      recordKillfeed(VV, XV, PV) {
        this.live && this.deps.client.recordKillfeed(VV, XV, PV)
      }
      rc() {
        let VV = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, VV = {
            ...VV,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const XV = Math.floor((this.now() - this.recordingSince) / 1e3);
          XV !== VV.seconds && (VV = {
            ...VV,
            seconds: XV
          })
        }
        this.set(VV)
      }
      onEvent(VV) {
        var XV, PV;
        const {
          notify: tV
        } = this.deps, pV = Jp.e;
        switch (VV.what) {
          case bV.hd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), tV(pV.recordingStarted);
            break;
          case bV.hd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && tV(pV.recordingStopped), this.saveState(bV.vd.Recording, "saving");
            break;
          case bV.hd.RecordingDiscarded:
            this.stopRecording(), tV(pV.recordingDiscarded);
            break;
          case bV.hd.RecordingTurnedOff:
            this.stopRecording(), tV(pV.recordingTurnedOff);
            break;
          case bV.hd.LimitReached:
            this.deps.canDownload() && tV(pV.limitReached);
            break;
          case bV.hd.ClipSaved:
            this.saveState(bV.vd.Clip, "saving");
            break;
          case bV.hd.ClipEmpty:
            tV(pV.clipEmpty);
            break;
          case bV.hd.ClippingNotOn:
            tV(pV.clippingNotOn);
            break;
          case bV.hd.Disallowed:
            tV(pV.disallowed);
            break;
          case bV.hd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case bV.hd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case bV.hd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case bV.hd.SaveBusy:
            null === (XV = (PV = this.deps).onSaveState) || void 0 === XV || XV.call(PV, VV.kind, "busy"), tV(pV.saveBusy);
            break;
          case bV.hd.CloseViewerFirst:
            tV(pV.closeViewerFirst)
        }
      }
      fileReady(VV, XV) {
        if (!this.deps.canDownload()) return this.saveState(VV, "failed"), void this.deps.notify(Jp.e.appCantSave);
        this.deps.download(XV), this.saveState(VV, "done"), this.deps.notify(VV === bV.vd.Clip ? Jp.e.clipSaved : Jp.e.recordingSaved)
      }
      failed(VV) {
        this.saveState(VV, "failed"), this.deps.notify(VV === bV.vd.Clip ? Jp.e.clipFailed : Jp.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(et.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(VV, XV) {
        var PV, tV;
        null === (PV = (tV = this.deps).onSaveState) || void 0 === PV || PV.call(tV, VV, XV)
      }
      set(VV) {
        VV !== this.state && (this.state = VV, this.deps.onState(VV))
      }
    }
    const Pf = new TextDecoder;

    function tf(VV, XV, PV, tV) {
      const pV = [];
      for (let fV = 0; fV < tV; fV++) {
        if (XV + Zt.Ab > PV) return null;
        const tV = VV.getUint16(XV, !0);
        if (XV += Zt.Ab, tV !== bV.Wc) {
          if (XV + tV > PV) return null;
          pV.push(Pf.decode(new Uint8Array(VV.buffer, VV.byteOffset + XV, tV))), XV += tV
        } else pV.push(null)
      }
      return XV === PV ? pV : null
    }

    function pf(VV, XV) {
      let PV = new DataView(new ArrayBuffer(0)),
        tV = !0;
      const pV = {
        replayFailed: (XV, PV, tV) => {
          VV.replayFailed({
            reason: XV,
            code: PV,
            version: tV
          })
        },
        replayOption: (XV, pV, fV, IV) => {
          const SV = function(VV, XV, PV, tV) {
            switch (XV) {
              case bV.wd.Cleared:
                return 0 === tV ? null : void 0;
              case bV.wd.Text:
                return Pf.decode(new Uint8Array(VV.buffer, VV.byteOffset + PV, tV));
              case bV.wd.Int:
                return tV === Int32Array.BYTES_PER_ELEMENT ? VV.getInt32(PV, !0) : void 0;
              case bV.wd.Double:
                return tV === Float64Array.BYTES_PER_ELEMENT ? VV.getFloat64(PV, !0) : void 0;
              default:
                return
            }
          }(PV, pV, fV, IV);
          void 0 !== SV ? VV.replayOption({
            key: XV,
            value: SV
          }) : tV = !1
        },
        replayUiEvent: (XV, pV, fV, IV, SV, gV) => {
          const jV = function(VV, XV, PV, tV, pV, fV, IV) {
            const SV = fV + IV;
            switch (XV) {
              case bV.yd.FlyingText: {
                const IV = tf(VV, fV, SV, 1);
                return null !== IV && null !== IV[0] ? {
                  what: XV,
                  RV: PV,
                  NV: tV,
                  angle: pV,
                  contentJson: IV[0]
                } : null
              }
              case bV.yd.PlayerKilled: {
                const tV = tf(VV, fV, SV, 3);
                return tV ? {
                  what: XV,
                  killstreak: PV,
                  dead: tV[0],
                  killer: tV[1],
                  withItem: tV[2]
                } : null
              }
              case bV.yd.Killfeed: {
                const PV = tf(VV, fV, SV, 7);
                return PV ? {
                  what: XV,
                  killerId: PV[0],
                  killerName: PV[1],
                  killerColour: PV[2],
                  victimId: PV[3],
                  victimName: PV[4],
                  victimColour: PV[5],
                  withItem: PV[6]
                } : null
              }
              default:
                return null
            }
          }(PV, XV, pV, fV, IV, SV, gV);
          null !== jV ? VV.replayUiEvent(jV) : tV = !1
        },
        replayFilePart: (PV, pV, fV, IV) => {
          const SV = XV();
          fV + IV > SV.byteLength ? tV = !1 : VV.filePart(PV, pV, new Uint8Array(SV, fV, IV).slice())
        },
        replayFileReady: (XV, PV, tV, pV) => {
          VV.fileReady({
            save: XV,
            kind: PV,
            parts: tV,
            bytes: pV
          })
        },
        recorderEvent: (XV, PV, tV) => {
          VV.recorderEvent({
            what: XV,
            kind: PV,
            save: tV
          })
        },
        replayOpened: (XV, tV, pV) => {
          VV.replayOpened(Pf.decode(new Uint8Array(PV.buffer, PV.byteOffset + tV, pV)))
        }
      };
      return (VV, XV, fV, IV) => !(VV < bV.X.ReplayFailed || VV > bV.X.RecorderEvent) && (PV = XV, tV = !0, (0, LV.le)(VV, XV, fV, IV, pV) && tV)
    }

    function ff(VV) {
      let XV = null;
      const PV = pf(VV, (() => {
        if (null === XV) throw new Error("a recorder event read outside recorderEventReader's call");
        return XV.buffer
      }));
      return (VV, tV) => {
        XV = tV;
        try {
          ! function(VV, XV) {
            const PV = VV.slice(),
              tV = new DataView(PV.buffer);
            for (let pV = 0; pV < PV.byteLength;) {
              if (pV + bV.W > PV.byteLength) throw new Error(`the recorder module's events end mid-head at ${pV}`);
              const VV = tV.getUint32(pV, !0),
                fV = 65535 & VV,
                IV = VV >>> 16,
                SV = pV + bV.W;
              if (SV + IV > PV.byteLength || !XV(fV, tV, SV, IV)) throw new Error(`the recorder module wrote a malformed event ${fV} (${IV} bytes) at ${pV}`);
              pV = SV + (0, bV.Ie)(IV)
            }
          }(VV, PV)
        } finally {
          XV = null
        }
      }
    }
    class If {
      constructor(VV, XV) {
        this.acks = VV, this.handlers = XV, this.parts = new Map
      }
      onPart(VV, XV, PV) {
        let tV = this.parts.get(VV);
        tV || (tV = [], this.parts.set(VV, tV)), tV[XV] = PV, this.acks.filePartDone(VV, XV)
      }
      onReady(VV) {
        var XV;
        const PV = null !== (XV = this.parts.get(VV.save)) && void 0 !== XV ? XV : [];
        this.parts.delete(VV.save);
        const tV = function(VV, XV, PV) {
          if (VV.length !== XV) return null;
          let tV = 0;
          for (let IV = 0; IV < XV; IV++) {
            if (void 0 === VV[IV]) return null;
            tV += VV[IV].byteLength
          }
          if (tV !== PV) return null;
          if (1 === XV) return VV[0];
          const pV = new Uint8Array(PV);
          let fV = 0;
          for (const IV of VV) pV.set(IV, fV), fV += IV.byteLength;
          return pV
        }(PV, VV.parts, VV.bytes);
        this.acks.fileDone(VV.save), null === tV ? this.handlers.fileIncomplete(VV.save, VV.kind) : this.handlers.fileReady(VV.save, VV.kind, tV)
      }
      onDiscarded(VV) {
        this.parts.delete(VV)
      }
    }

    function Sf() {
      return PV.e(77).then((() => PV(65835)))
    }
    class gf {
      constructor(VV) {
        var XV;
        this.deps = VV, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: PV
        } = VV;
        this.recorder = new Xf({
          client: PV,
          live: () => {
            var VV;
            return !0 !== (null === (VV = this.viewer) || void 0 === VV ? void 0 : VV.inPlayback)
          },
          viewerOpen: VV.viewerOpen,
          notify: VV.notify,
          download: XV => {
            var PV;
            null === (PV = VV.download) || void 0 === PV || PV.call(VV, XV)
          },
          canDownload: null !== (XV = VV.canDownload) && void 0 !== XV ? XV : () => !0,
          onState: VV.onRecorderState,
          onSaveState: VV.onSaveState
        }), this.parts = new If(PV, {
          fileReady: (VV, XV, PV) => {
            var tV;
            XV === bV.vd.Edited ? null === (tV = this.viewer) || void 0 === tV || tV.saveDone(PV) : this.recorder.fileReady(XV, PV)
          },
          fileIncomplete: (VV, XV) => {
            this.saveFailed(XV)
          }
        });
        const tV = {
          replayFailed: VV => {
            var XV;
            null === (XV = this.viewer) || void 0 === XV || XV.onFailed(VV)
          },
          replayOption: XV => {
            var PV;
            null === (PV = VV.onReplayOption) || void 0 === PV || PV.call(VV, XV)
          },
          replayUiEvent: XV => {
            var PV;
            null === (PV = VV.onReplayUiEvent) || void 0 === PV || PV.call(VV, XV)
          },
          filePart: (VV, XV, PV) => {
            this.parts.onPart(VV, XV, PV)
          },
          fileReady: VV => {
            this.parts.onReady(VV)
          },
          replayOpened: XV => {
            var PV;
            null === (PV = VV.onReplayOpened) || void 0 === PV || PV.call(VV, XV)
          },
          recorderEvent: VV => {
            var XV;
            switch (VV.what) {
              case bV.hd.FileDiscarded:
                this.parts.onDiscarded(VV.save);
                break;
              case bV.hd.SaveFailed:
                this.saveFailed(VV.kind);
                break;
              case bV.hd.SaveBusy:
                if (null !== (XV = this.viewer) && void 0 !== XV && XV.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(VV);
                break;
              default:
                this.recorder.onEvent(VV)
            }
          }
        };
        this.sink = function(VV, XV) {
          return {
            onReplayEvent: pf(VV, XV)
          }
        }(tV, VV.buffer), this.recorderEvents = ff(tV)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var VV;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (VV = this.deps.loadViewer) && void 0 !== VV ? VV : Sf)().catch((VV => {
          throw this.viewerChunk = null, VV
        })), this.viewerChunk.then((VV => (this.viewer ??= new VV.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var VV, XV;
            null === (VV = (XV = this.deps).onViewerChange) || void 0 === VV || VV.call(XV)
          }
        }), this.viewer))))
      }
      activated(VV) {
        this.recorder.activated(VV)
      }
      afterFrame(VV) {
        try {
          VV > 0 && this.recorder.rc()
        } finally {
          var XV;
          null === (XV = this.viewer) || void 0 === XV || XV.afterFrame()
        }
      }
      end() {
        var VV;
        null === (VV = this.viewer) || void 0 === VV || VV.end()
      }
      saveFailed(VV) {
        var XV;
        VV === bV.vd.Edited ? null === (XV = this.viewer) || void 0 === XV || XV.saveFailed(!1) : this.recorder.failed(VV)
      }
    }
    var jf = PV(43928),
      Zf = PV(43942),
      bf = PV(6242),
      kf = PV(44051);
    class Lf {
      constructor(VV) {
        this.deps = VV, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(VV, XV) {
        if (!this.deps.live() || 0 === VV && 0 === XV) return;
        const PV = (0, oV.t)(0, performance.now()),
          tV = this.deps.dragScale();
        (0, kf.g)((() => {
          (0, oV.B)(bV.zb.MouseDown, 0, 0, 0, PV), (0, oV.B)(bV.zb.MouseMove, 0, VV * tV, XV * tV, 0), (0, oV.B)(bV.zb.MouseUp, 0, 0, 0, PV)
        }))
      }
      move(VV) {
        var XV, PV;
        this.analogue[0] = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.x) && void 0 !== XV ? XV : 0, this.analogue[1] = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.y) && void 0 !== PV ? PV : 0, this.send()
      }
      holdVertical(VV, XV) {
        const PV = "freeCamUp" === VV ? LV._b.Up : LV._b.Down;
        this.keys = XV ? this.keys | PV : this.keys & ~PV, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const VV = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== VV && !(0, LV.He)(VV, 0, this.analogue, this.keys)
      }
    }
    var Tf = PV(5404),
      wf = PV(882),
      nf = PV(306),
      ef = PV(112),
      sf = PV(36370),
      Yf = PV(858),
      Uf = PV(10624);

    function Cf() {
      const VV = tV.b.get("clientEscMenuOptions"),
        XV = (0, wf.I)(VV);
      return {
        mouse: (0, ef.isMobile)() ? XV : VV.mouseSensitivity,
        touch: XV,
        fovPercent: (0, wf.r)(VV)
      }
    }

    function lf() {
      const VV = tV.b.get("clientEscMenuOptions"),
        XV = tV.b.get("isTouchScreen") ? (0, wf.I)(VV) : VV.mouseSensitivity,
        PV = Cf().mouse;
      return PV > 0 ? XV / PV : 1
    }

    function Ef(VV) {
      const XV = () => {
        VV.setSoundPrefs(tV.b.get("soundVolume"), tV.b.get("soundOnFromAd"))
      };
      let PV = null;
      const pV = () => {
        const {
          showFog: XV,
          enableLighting: pV,
          fogChunkDistance: fV,
          chunkFadeIn: IV
        } = tV.b.get("clientEscMenuOptions"), SV = {
          showFog: XV,
          lighting: pV,
          fogChunks: fV,
          chunkFade: IV,
          cellLight: (0, Tf.i)("cellLight") ? (0, Tf.i)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        PV && (0, bV.re)(PV) === (0, bV.re)(SV) && PV.fogChunks === fV || (PV = SV, VV.setEnvPrefs(PV))
      };
      let fV = null;
      const SV = () => {
        const XV = function() {
          const VV = tV.b.get("clientEscMenuOptions");
          return {
            nametagsHidden: tV.b.get("areNametagsHidden"),
            crouchToggle: VV.crouchIsToggle,
            bhopDisabled: VV.disableBunnyHopping,
            disableBobbing: VV.disableBobbing,
            hitFreezeOff: !VV.hitFreeze,
            hitFreezeFull: VV.hitFreezeFull,
            ezTowering: VV.ezTowering ? (0, nf.e)() : null,
            ezBridging: VV.ezBridging,
            showChunkBorders: VV.showChunkBorders,
            touchWalk: !(0, Uf.i)(),
            edgeGuard: VV.touchEdgeGuard,
            edgeGuardLong: (0, Yf.b)(),
            nametagCutDistance: (0, sf.e)()
          }
        }();
        (0, KV.ye)(fV, XV) || (fV = XV, VV.setUiPrefs(XV))
      };
      let gV = null;
      const jV = () => {
        const XV = Cf();
        (0, KV.ye)(gV, XV) || (gV = XV, VV.setLookPrefs(XV))
      };
      XV(), pV(), SV(), jV();
      const ZV = [(0, IV.n)("appManagerUpdated|soundVolume", XV), (0, IV.n)("appManagerUpdated|soundOnFromAd", XV), (0, IV.n)("appManagerUpdated|clientEscMenuOptions", (() => {
        pV(), SV(), jV()
      })), (0, IV.n)(Uf.e, SV), (0, IV.n)("appManagerUpdated|enabledDebugFeatures", pV), (0, IV.n)("appManagerUpdated|areNametagsHidden", SV), (0, IV.n)("appManagerUpdated|showDistantNametags", SV), (0, wf.L)(jV)];
      return () => {
        for (const VV of ZV) VV()
      }
    }
    var Of = PV(44028),
      Ff = PV(44036);
    var Kf = (0, Ff.d)("lend"),
      rf = (0, Ff.d)("starting"),
      Wf = (0, Ff.d)("generation"),
      df = (0, Ff.d)("end");
    class af {
      constructor(VV) {
        this.deps = VV, Object.defineProperty(this, df, {
          value: zf
        }), Object.defineProperty(this, Kf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rf, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Wf, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Of.c)(this, Kf)[Kf] || (0, Of.c)(this, rf)[rf]
      }
      async start(VV) {
        if (this.active) return "busy";
        const XV = (0, Of.c)(this, Wf)[Wf];
        (0, Of.c)(this, rf)[rf] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Of.c)(this, rf)[rf] = !1
        }
        if (XV !== (0, Of.c)(this, Wf)[Wf]) return "refused";
        const PV = this.deps.beginSave();
        if (!PV) return "refused";
        const tV = Number(BigInt.asUintN(32, VV)),
          pV = Number(BigInt.asUintN(32, VV >> 32n));
        let fV = "refused";
        return this.deps.recorderCall(((VV, XV) => {
          const IV = PV.editState,
            SV = VV.stage(IV.length);
          0 !== SV ? (new Uint8Array(XV.buffer, SV, IV.length).set(IV), VV.zSV(PV.headLen, tV, pV) && (fV = "sealing")) : fV = "tooLarge"
        }), !0), "sealing" !== fV ? (PV.end(), fV) : ((0, Of.c)(this, Kf)[Kf] = PV, "sealing")
      }
      beforeRecorderStep() {
        const VV = (0, Of.c)(this, Kf)[Kf];
        if (!VV) return null;
        let XV = -1,
          PV = 0;
        if (!this.deps.recorderCall((VV => {
            XV = VV.uSV(), XV > 0 && (PV = VV.vSV())
          }))) return (0, Of.c)(this, df)[df](VV, "stopped");
        if (XV < 0) return (0, Of.c)(this, df)[df](VV, "read");
        if (0 === XV) return null;
        const tV = VV.head(PV, XV);
        let pV = !1;
        if (tV && this.deps.recorderCall(((VV, PV) => {
            const fV = VV.stage(XV);
            0 !== fV && (new Uint8Array(PV.buffer, fV, XV).set(tV), pV = !0)
          }), !0), pV) return null;
        const fV = VV.givenUp();
        this.deps.recorderCall((VV => {
          VV.DSV()
        }));
        const IV = (0, Of.c)(this, df)[df](VV, fV ? "givenUp" : "stopped");
        return fV && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), IV
      }
      stop() {
        (0, Of.c)(this, Wf)[Wf]++;
        const VV = (0, Of.c)(this, Kf)[Kf];
        VV && (this.deps.recorderCall((VV => {
          VV.DSV()
        })), (0, Of.c)(this, df)[df](VV, "stopped"))
      }
    }

    function zf(VV, XV) {
      return (0, Of.c)(this, Kf)[Kf] = null, VV.end(), XV
    }

    function uf(VV, XV) {
      const PV = new Uint8Array(4),
        tV = new DataView(PV.buffer);
      return tV.setUint8(0, VV ? 1 : 0), tV.setUint16(2, Math.max(0, Math.min(65535, Math.round(XV))), !0), PV
    }

    function vf(VV, XV) {
      return VV > function(VV) {
        return 16777216 + 314572.8 * Math.max(0, VV)
      }(XV) + 33554432
    }
    let Df = null;

    function Bf(VV) {
      return Df ??= async function(VV) {
        const XV = VV.loadInFlight();
        XV && await XV.catch((() => {}));
        if (VV.trapped()) return "trapped";
        if (VV.busy() || !vf(VV.memoryBytes(), VV.clipSeconds())) return "Pc";
        VV.unload();
        let PV = !1;
        try {
          PV = await VV.load()
        } catch {
          PV = !1
        }
        if (!PV) return VV.trapped() ? "trapped" : VV.KL() ? "KL" : "failed";
        return "recycled"
      }(VV).finally((() => {
        Df = null
      })), Df
    }
    const Qf = "Replay recording couldn't load, so try again.",
      of = "Replay recording stopped working, so reload the page to record replays again.",
      hf = new Set([bV.kd.ToggleRecording, bV.kd.SaveClip]);
    var qf = (0, Ff.d)("bindings"),
      Gf = (0, Ff.d)("module"),
      Jf = (0, Ff.d)("memory"),
      Nf = (0, Ff.d)("trapped"),
      Rf = (0, Ff.d)("KL"),
      Mf = (0, Ff.d)("recycleDue"),
      Af = (0, Ff.d)("loading"),
      yf = (0, Ff.d)("generation"),
      xf = (0, Ff.d)("viewDrawn"),
      Hf = (0, Ff.d)("clip"),
      mf = (0, Ff.d)("session"),
      VI = (0, Ff.d)("control"),
      XI = (0, Ff.d)("deferred"),
      PI = (0, Ff.d)("coreU8"),
      tI = (0, Ff.d)("coreU32"),
      pI = (0, Ff.d)("moduleU8"),
      fI = (0, Ff.d)("edited"),
      II = (0, Ff.d)("sendSession"),
      SI = (0, Ff.d)("checkNotInEvents"),
      gI = (0, Ff.d)("clipping"),
      jI = (0, Ff.d)("busy"),
      ZI = (0, Ff.d)("use"),
      cI = (0, Ff.d)("ensureLoaded"),
      bI = (0, Ff.d)("loadOnce"),
      kI = (0, Ff.d)("recycleAfterStep"),
      LI = (0, Ff.d)("settleRecycle"),
      TI = (0, Ff.d)("load"),
      wI = (0, Ff.d)("attach"),
      nI = (0, Ff.d)("resendHeld"),
      eI = (0, Ff.d)("recycle"),
      sI = (0, Ff.d)("send"),
      YI = (0, Ff.d)("unload"),
      UI = (0, Ff.d)("dropModule"),
      CI = (0, Ff.d)("coreBytes"),
      lI = (0, Ff.d)("coreWords"),
      EI = (0, Ff.d)("moduleBytes"),
      OI = (0, Ff.d)("loadFailed"),
      FI = (0, Ff.d)("call"),
      KI = (0, Ff.d)("guard"),
      rI = (0, Ff.d)("trapOn");
    class WI {
      constructor(VV) {
        this.deps = VV, Object.defineProperty(this, rI, {
          value: VS
        }), Object.defineProperty(this, KI, {
          value: mI
        }), Object.defineProperty(this, FI, {
          value: HI
        }), Object.defineProperty(this, OI, {
          value: xI
        }), Object.defineProperty(this, EI, {
          value: yI
        }), Object.defineProperty(this, lI, {
          value: AI
        }), Object.defineProperty(this, CI, {
          value: MI
        }), Object.defineProperty(this, UI, {
          value: RI
        }), Object.defineProperty(this, YI, {
          value: NI
        }), Object.defineProperty(this, sI, {
          value: JI
        }), Object.defineProperty(this, eI, {
          value: GI
        }), Object.defineProperty(this, nI, {
          value: qI
        }), Object.defineProperty(this, wI, {
          value: hI
        }), Object.defineProperty(this, TI, {
          value: oI
        }), Object.defineProperty(this, LI, {
          value: QI
        }), Object.defineProperty(this, kI, {
          value: BI
        }), Object.defineProperty(this, bI, {
          value: DI
        }), Object.defineProperty(this, cI, {
          value: vI
        }), Object.defineProperty(this, ZI, {
          value: uI
        }), Object.defineProperty(this, jI, {
          value: zI
        }), Object.defineProperty(this, gI, {
          value: iI
        }), Object.defineProperty(this, SI, {
          value: aI
        }), Object.defineProperty(this, II, {
          value: dI
        }), Object.defineProperty(this, qf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Gf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Jf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Nf, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Rf, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Mf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Af, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yf, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, xf, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Hf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mf, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pI, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fI, {
          writable: !0,
          value: void 0
        }), (0, Of.c)(this, fI)[fI] = new af({
          ensureLoaded: () => (0, Of.c)(this, cI)[cI](),
          recorderCall: (VV, XV) => {
            XV && (0, Of.c)(this, SI)[SI]("an edited save's stage");
            const PV = (0, Of.c)(this, FI)[FI](((XV, PV) => (VV(XV, PV), !0)));
            return null !== PV && void 0 !== PV && PV
          },
          beginSave: VV.beginSave,
          givenUp: VV.givenUp
        })
      }
      get active() {
        return null !== (0, Of.c)(this, Gf)[Gf]
      }
      get trapped() {
        return (0, Of.c)(this, Nf)[Nf]
      }
      get loading() {
        return null !== (0, Of.c)(this, Af)[Af]
      }
      prefetch() {
        (0, Of.c)(this, Rf)[Rf] || (0, Of.c)(this, Nf)[Nf] || (0, Of.c)(this, Gf)[Gf] || (0, Of.c)(this, Af)[Af] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Of.c)(this, xf)[xf] = !0, (0, Of.c)(this, gI)[gI]() && (0, Of.c)(this, ZI)[ZI]()
      }
      prefs(VV, XV) {
        (0, Of.c)(this, Hf)[Hf] = {
          on: VV,
          seconds: XV
        }, (0, Of.c)(this, sI)[sI](bV.fd.Prefs, uf(VV, XV)), VV && (0, Of.c)(this, xf)[xf] && (0, Of.c)(this, ZI)[ZI]()
      }
      control(VV) {
        const XV = function(VV) {
          return new Uint8Array([VV, 0, 0, 0])
        }(VV);
        if (hf.has(VV)) {
          if (!(0, Of.c)(this, Nf)[Nf]) return (0, Of.c)(this, Gf)[Gf] ? void(0, Of.c)(this, sI)[sI](bV.fd.Control, XV) : ((0, Of.c)(this, VI)[VI] = XV, void(0, Of.c)(this, ZI)[ZI]());
          this.deps.failed(of)
        } else(0, Of.c)(this, Rf)[Rf] || this.deps.coreCommand(bV.fd.Control, XV)
      }
      session(VV) {
        (0, Of.c)(this, mf)[mf] = VV, (0, Of.c)(this, II)[II](VV)
      }
      filePartDone(VV, XV) {
        (0, Of.c)(this, sI)[sI](bV.fd.FilePartDone, function(VV, XV) {
          const PV = new Uint8Array(8),
            tV = new DataView(PV.buffer);
          return tV.setUint32(0, VV, !0), tV.setUint32(4, XV, !0), PV
        }(VV, XV))
      }
      fileDone(VV) {
        return (0, Of.c)(this, sI)[sI](bV.fd.FileDone, function(VV) {
          const XV = new Uint8Array(4);
          return new DataView(XV.buffer).setUint32(0, VV, !0), XV
        }(VV)), (0, Of.c)(this, kI)[kI]()
      }
      saveEdited(VV) {
        return (0, Of.c)(this, SI)[SI]("saveEdited"), (0, Of.c)(this, fI)[fI].start(VV)
      }
      afterFrame() {
        if (!(0, Of.c)(this, Gf)[Gf]) return;
        "read" === (0, Of.c)(this, fI)[fI].beforeRecorderStep() && (0, Of.c)(this, kI)[kI]();
        const VV = (0, Of.c)(this, Mf)[Mf];
        (0, Of.c)(this, Mf)[Mf] = null;
        const XV = (0, Of.c)(this, Gf)[Gf],
          PV = (0, Of.c)(this, Jf)[Jf];
        if (!XV || !PV) return void(null === VV || void 0 === VV || VV.resolve((0, Of.c)(this, Nf)[Nf] ? "trapped" : "Pc"));
        const {
          core: tV
        } = this.deps, pV = tV.EIV(2);
        let fV, IV, SV, gV, jV = 0,
          ZV = 0;
        if (0 !== pV) {
          var cV, bV;
          const VV = (0, Of.c)(this, lI)[lI]();
          jV = null !== (cV = VV[pV >>> 2]) && void 0 !== cV ? cV : 0, ZV = null !== (bV = VV[1 + (pV >>> 2)]) && void 0 !== bV ? bV : 0
        }
        try {
          if (ZV > 0) {
            const VV = XV.feed(ZV);
            0 !== VV && (0, Of.c)(this, EI)[EI](PV).set((0, Of.c)(this, CI)[CI]().subarray(jV, jV + ZV), VV)
          }
          fV = XV.step(), IV = XV.oSV(), SV = XV.hSV(), gV = XV.qSV()
        } catch (kV) {
          if (!(0, Of.c)(this, rI)[rI](kV)) throw null === VV || void 0 === VV || VV.resolve("Pc"), kV;
          return void(null === VV || void 0 === VV || VV.resolve("trapped"))
        }
        if (fV > 0) {
          const VV = tV.CIV(2, fV);
          0 !== VV && (0, Of.c)(this, CI)[CI]().set((0, Of.c)(this, EI)[EI](PV).subarray(IV, IV + fV), VV)
        }
        if (SV > 0) {
          (0, Of.c)(this, XI)[XI] = [];
          try {
            this.deps.events(new Uint8Array(PV.buffer, gV, SV), PV)
          } catch (kV) {
            throw null === VV || void 0 === VV || VV.resolve("Pc"), kV
          } finally {
            const VV = (0, Of.c)(this, XI)[XI];
            (0, Of.c)(this, XI)[XI] = null;
            for (const [XV, PV] of VV)(0, Of.c)(this, sI)[sI](XV, PV)
          }
        }
        if (!(0, Of.c)(this, gI)[gI]() && !(0, Of.c)(this, jI)[jI]()) return (0, Of.c)(this, YI)[YI](), void(null === VV || void 0 === VV || VV.resolve("Pc"));
        null === VV || void 0 === VV || VV.resolve((0, Of.c)(this, eI)[eI]())
      }
      dispose() {
        (0, Of.c)(this, Rf)[Rf] = !0, (0, Of.c)(this, YI)[YI]()
      }
    }

    function dI(VV) {
      (0, Of.c)(this, sI)[sI](bV.fd.Session, function(VV) {
        const XV = new TextEncoder,
          PV = XV.encode(VV.game).subarray(0, 65535),
          tV = XV.encode(VV.lobby).subarray(0, 65535),
          pV = new Uint8Array(22 + PV.length + 2 + tV.length),
          fV = new DataView(pV.buffer);
        fV.setFloat64(0, VV.unixMs, !0), fV.setBigUint64(8, BigInt.asUintN(64, VV.session), !0), fV.setUint8(16, VV.lobbyType);
        let IV = 20;
        for (const SV of [PV, tV]) fV.setUint16(IV, SV.length, !0), pV.set(SV, IV + 2), IV += 2 + SV.length;
        return pV
      }({
        ...VV,
        unixMs: this.deps.unixNow()
      }))
    }

    function aI(VV) {
      false
    }

    function iI() {
      var VV, XV;
      return null !== (VV = null === (XV = (0, Of.c)(this, Hf)[Hf]) || void 0 === XV ? void 0 : XV.on) && void 0 !== VV && VV
    }

    function zI() {
      const VV = (0, Of.c)(this, Gf)[Gf];
      let XV = !0;
      if (VV) try {
        XV = VV.busy()
      } catch (PV) {
        if (!(0, Of.c)(this, rI)[rI](PV)) throw PV
      }
      return XV || (0, Of.c)(this, fI)[fI].active
    }
    async function uI() {
      !(0, Of.c)(this, Rf)[Rf] && this.deps.allowed() ? await (0, Of.c)(this, cI)[cI]() : (0, Of.c)(this, VI)[VI] = null
    }

    function vI() {
      return (0, Of.c)(this, Nf)[Nf] || (0, Of.c)(this, Rf)[Rf] ? Promise.resolve(!1) : (0, Of.c)(this, Gf)[Gf] ? Promise.resolve(!0) : ((0, Of.c)(this, Af)[Af] ??= (0, Of.c)(this, bI)[bI](), (0, Of.c)(this, Af)[Af])
    }
    async function DI() {
      let VV = !1;
      try {
        return VV = await (0, Of.c)(this, TI)[TI](), VV
      } finally {
        VV || ((0, Of.c)(this, VI)[VI] = null), (0, Of.c)(this, Af)[Af] = null
      }
    }

    function BI() {
      if (!(0, Of.c)(this, Gf)[Gf]) return Promise.resolve((0, Of.c)(this, Nf)[Nf] ? "trapped" : "Pc");
      if (!(0, Of.c)(this, Mf)[Mf]) {
        let VV = () => {};
        const XV = new Promise((XV => {
          VV = XV
        }));
        (0, Of.c)(this, Mf)[Mf] = {
          promise: XV,
          resolve: VV
        }
      }
      return (0, Of.c)(this, Mf)[Mf].promise
    }

    function QI(VV) {
      const XV = (0, Of.c)(this, Mf)[Mf];
      (0, Of.c)(this, Mf)[Mf] = null, null === XV || void 0 === XV || XV.resolve(VV)
    }
    async function oI() {
      let VV = (0, Of.c)(this, qf)[qf];
      if (!VV) {
        const XV = (0, Of.c)(this, yf)[yf];
        try {
          VV = await this.deps.load()
        } catch (PV) {
          return XV === (0, Of.c)(this, yf)[yf] && await (0, Of.c)(this, OI)[OI](PV), !1
        }
        if (XV !== (0, Of.c)(this, yf)[yf]) return this.deps.unload(), !1;
        const tV = VV,
          pV = (0, Of.c)(this, KI)[KI]((() => tV.aIV()));
        if (void 0 === pV) return !1;
        const fV = this.deps.core.iIV();
        if (pV !== fV) return await (0, Of.c)(this, OI)[OI](new Error(`recorder port version ${pV}, the core's ${fV}`)), !1;
        (0, Of.c)(this, qf)[qf] = VV
      }
      const XV = VV;
      try {
        if (!(0, Of.c)(this, KI)[KI]((() => ((0, Of.c)(this, Gf)[Gf] = new XV.GSV, (0, Of.c)(this, Jf)[Jf] = XV.BSV(), !0)))) return !1;
        (0, Of.c)(this, nI)[nI]();
        const VV = (0, Of.c)(this, VI)[VI];
        return (0, Of.c)(this, VI)[VI] = null, VV && (0, Of.c)(this, sI)[sI](bV.fd.Control, VV), (0, Of.c)(this, wI)[wI]()
      } catch (PV) {
        return (0, Of.c)(this, YI)[YI](), await (0, Of.c)(this, OI)[OI](PV), !1
      }
    }

    function hI() {
      return this.deps.core.lIV(0), 1 === this.deps.core.lIV(1) || ((0, Of.c)(this, YI)[YI](), this.deps.failed(Qf), !1)
    }

    function qI() {
      (0, Of.c)(this, Hf)[Hf] && (0, Of.c)(this, sI)[sI](bV.fd.Prefs, uf((0, Of.c)(this, Hf)[Hf].on, (0, Of.c)(this, Hf)[Hf].seconds)), (0, Of.c)(this, mf)[mf] && (0, Of.c)(this, II)[II]((0, Of.c)(this, mf)[mf])
    }

    function GI() {
      return Bf({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var VV, XV;
          return null !== (VV = null === (XV = (0, Of.c)(this, Hf)[Hf]) || void 0 === XV ? void 0 : XV.seconds) && void 0 !== VV ? VV : 0
        },
        trapped: () => (0, Of.c)(this, Nf)[Nf],
        busy: () => (0, Of.c)(this, jI)[jI](),
        loadInFlight: () => (0, Of.c)(this, Af)[Af],
        KL: () => (0, Of.c)(this, Rf)[Rf],
        unload: () => {
          (0, Of.c)(this, YI)[YI]()
        },
        load: () => (0, Of.c)(this, cI)[cI]()
      })
    }

    function JI(VV, XV) {
      (0, Of.c)(this, XI)[XI] ? (0, Of.c)(this, XI)[XI].push([VV, XV]): (0, Of.c)(this, FI)[FI](((PV, tV) => {
        const pV = PV.QSV(XV.length);
        0 !== pV && (new Uint8Array(tV.buffer, pV, XV.length).set(XV), PV.command(VV, XV.length))
      }))
    }

    function NI() {
      (0, Of.c)(this, yf)[yf]++, (0, Of.c)(this, LI)[LI]("Pc"), (0, Of.c)(this, fI)[fI].stop(), this.deps.core.lIV(0), (0, Of.c)(this, UI)[UI](), (0, Of.c)(this, Nf)[Nf] || ((0, Of.c)(this, qf)[qf] = null, this.deps.unload())
    }

    function RI() {
      (0, Of.c)(this, FI)[FI]((VV => {
        VV.free()
      })), (0, Of.c)(this, Gf)[Gf] = null, (0, Of.c)(this, Jf)[Jf] = null, (0, Of.c)(this, pI)[pI] = null
    }

    function MI() {
      var VV;
      const XV = this.deps.coreBuffer();
      return (null === (VV = (0, Of.c)(this, PI)[PI]) || void 0 === VV ? void 0 : VV.buffer) !== XV && ((0, Of.c)(this, PI)[PI] = new Uint8Array(XV)), (0, Of.c)(this, PI)[PI]
    }

    function AI() {
      var VV;
      const XV = this.deps.coreBuffer();
      return (null === (VV = (0, Of.c)(this, tI)[tI]) || void 0 === VV ? void 0 : VV.buffer) !== XV && ((0, Of.c)(this, tI)[tI] = new Uint32Array(XV, 0, XV.byteLength >>> 2)), (0, Of.c)(this, tI)[tI]
    }

    function yI(VV) {
      var XV;
      const PV = VV.buffer;
      return (null === (XV = (0, Of.c)(this, pI)[pI]) || void 0 === XV ? void 0 : XV.buffer) !== PV && ((0, Of.c)(this, pI)[pI] = new Uint8Array(PV)), (0, Of.c)(this, pI)[pI]
    }
    async function xI(VV) {
      await this.deps.staleOr(VV, (() => {
        this.deps.failed(Qf)
      }))
    }

    function HI(VV) {
      const XV = (0, Of.c)(this, Gf)[Gf],
        PV = (0, Of.c)(this, Jf)[Jf];
      if (XV && PV) return (0, Of.c)(this, KI)[KI]((() => VV(XV, PV)))
    }

    function mI(VV) {
      if (!(0, Of.c)(this, Nf)[Nf]) try {
        return VV()
      } catch (XV) {
        if (!(0, Of.c)(this, rI)[rI](XV)) throw XV;
        return
      }
    }

    function VS(VV) {
      return VV instanceof WebAssembly.RuntimeError && ((0, Of.c)(this, Nf)[Nf] = !0, (0, Of.c)(this, Gf)[Gf] = null, (0, Of.c)(this, Jf)[Jf] = null, (0, Of.c)(this, pI)[pI] = null, (0, Of.c)(this, qf)[qf] = null, (0, Of.c)(this, VI)[VI] = null, (0, Of.c)(this, LI)[LI]("trapped"), this.deps.core.lIV(0), (0, Of.c)(this, fI)[fI].stop(), this.deps.crash(this.deps.markTrapped(VV)), this.deps.failed(of), !0)
    }
    var XS = PV(41651);
    const PS = new Map([
      ["skyblock", () => PV.e(63).then((() => PV(41643)))]
    ]);

    function tS(VV) {
      const XV = PS.get(VV);
      return XV ? XV().then((() => {
        const XV = (0, XS.c)(VV);
        if (!XV) throw new Error(`${VV}'s replay hook module registered no hook`);
        return XV
      })) : null
    }
    class pS {
      constructor(VV) {
        this.deps = VV, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(VV) {
        if (this.pending.clear(), VV === this.game && null !== this.hook) return void(this.all = !0);
        const XV = ++this.generation;
        this.game = VV, this.hook = null, this.all = !1;
        const PV = this.deps.loadHook(VV);
        null === PV || void 0 === PV || PV.then((VV => {
          XV === this.generation && (this.hook = VV, this.all = !0)
        }), (VV => {
          XV === this.generation && this.deps.onError(VV)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(VV) {
        null === this.hook || this.all || this.pending.set(VV, !0)
      }
      entityInfoChanged(VV) {
        null === this.hook || this.all || this.pending.has(VV) || this.pending.set(VV, !1)
      }
      flush(VV) {
        const {
          hook: XV
        } = this;
        if (null === XV || !VV || !this.all && 0 === this.pending.size) return;
        const PV = this.deps.cmd();
        if (null === PV) return;
        const {
          api: tV
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: VV,
            count: XV
          } = Pt(tV, this.ids);
          this.ids = VV;
          for (let PV = 0; PV < XV; PV++) this.pending.set(VV[PV], !0)
        }
        const pV = this.ids = tt(this.ids, this.pending.size);
        let fV = 0;
        for (const jV of this.pending.keys()) pV[fV++] = jV;
        const IV = [],
          SV = pt(tV, pV, fV, ((VV, XV) => {
            null !== XV && IV.push({
              serverId: VV,
              info: XV,
              spawned: !0 === this.pending.get(VV)
            })
          }));
        if (SV) {
          this.pending.clear();
          for (const {
              serverId: VV,
              info: tV,
              spawned: pV
            }
            of IV) try {
            XV(tV, {
              setFacingTolerance: XV => {
                null === XV && pV || EP(PV, VV, XV) || this.pending.set(VV, pV)
              }
            })
          } catch (gV) {
            this.deps.onError(gV)
          }
        }
      }
    }
    var fS = (0, Ff.d)("bindings"),
      IS = (0, Ff.d)("module"),
      SS = (0, Ff.d)("memory"),
      gS = (0, Ff.d)("trapped"),
      jS = (0, Ff.d)("generation"),
      ZS = (0, Ff.d)("loading"),
      cS = (0, Ff.d)("lend"),
      bS = (0, Ff.d)("givenUp"),
      kS = (0, Ff.d)("afterSave"),
      LS = (0, Ff.d)("opens"),
      TS = (0, Ff.d)("saveAskedAt"),
      wS = (0, Ff.d)("unload"),
      nS = (0, Ff.d)("dropModule"),
      eS = (0, Ff.d)("loadFailed"),
      sS = (0, Ff.d)("saveReadsBody"),
      YS = (0, Ff.d)("command"),
      US = (0, Ff.d)("call"),
      CS = (0, Ff.d)("guard"),
      lS = (0, Ff.d)("trapOn");
    class ES {
      constructor(VV) {
        this.deps = VV, Object.defineProperty(this, lS, {
          value: iS
        }), Object.defineProperty(this, CS, {
          value: aS
        }), Object.defineProperty(this, US, {
          value: dS
        }), Object.defineProperty(this, YS, {
          value: WS
        }), Object.defineProperty(this, sS, {
          get: rS,
          set: void 0
        }), Object.defineProperty(this, eS, {
          value: KS
        }), Object.defineProperty(this, nS, {
          value: FS
        }), Object.defineProperty(this, wS, {
          value: OS
        }), Object.defineProperty(this, fS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gS, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, jS, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ZS, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, cS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LS, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, TS, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Of.c)(this, IS)[IS] && null === (0, Of.c)(this, kS)[kS]
      }
      async open(VV, XV) {
        if ((0, Of.c)(this, gS)[gS]) return bV.sd.ModuleTrap;
        let PV = (0, Of.c)(this, fS)[fS];
        if (!PV) {
          const VV = (0, Of.c)(this, jS)[jS];
          (0, Of.c)(this, ZS)[ZS]++;
          try {
            PV = await this.deps.load()
          } catch (pV) {
            return (0, Of.c)(this, ZS)[ZS]--, VV !== (0, Of.c)(this, jS)[jS] ? "stopped" : (0, Of.c)(this, eS)[eS](pV, XV)
          }
          if ((0, Of.c)(this, ZS)[ZS]--, VV !== (0, Of.c)(this, jS)[jS]) return (0, Of.c)(this, fS)[fS] || 0 !== (0, Of.c)(this, ZS)[ZS] || (0, Of.c)(this, gS)[gS] || this.deps.unload(), "stopped";
          if ((0, Of.c)(this, gS)[gS]) return bV.sd.ModuleTrap;
          const tV = PV.aIV(),
            fV = this.deps.core.iIV();
          if (tV !== fV) return (0, Of.c)(this, eS)[eS](new Error(`replay port version ${tV}, the core's ${fV}`), XV);
          (0, Of.c)(this, fS)[fS] = PV
        }
        if (!(0, Of.c)(this, IS)[IS]) {
          const VV = PV;
          if (!(0, Of.c)(this, CS)[CS]((() => {
              (0, Of.c)(this, IS)[IS] = new VV.JSV, (0, Of.c)(this, SS)[SS] = VV.NSV()
            }))) return bV.sd.ModuleTrap
        }
        let tV = !1;
        return (0, Of.c)(this, US)[US](((XV, PV) => {
          null !== (0, Of.c)(this, kS)[kS] && XV.step(0, 0);
          const pV = XV.stage(VV.length);
          0 !== pV && (new Uint8Array(PV.buffer, pV, VV.length).set(VV), XV.open(), (0, Of.c)(this, bS)[bS] = (0, Of.c)(this, cS)[cS], (0, Of.c)(this, kS)[kS] = null, (0, Of.c)(this, LS)[LS]++, tV = !0)
        })) ? tV ? "opening" : bV.sd.TooLarge : bV.sd.ModuleTrap
      }
      beforeFrame(VV) {
        const XV = (0, Of.c)(this, IS)[IS],
          PV = (0, Of.c)(this, SS)[SS];
        if (!XV || !PV || null !== (0, Of.c)(this, kS)[kS]) return;
        const {
          core: tV
        } = this.deps, pV = tV.WIV(VV);
        if (pV < 0) return;
        const fV = Math.floor(pV);
        let IV, SV;
        try {
          IV = XV.step(fV, pV - fV), SV = XV.oSV()
        } catch (jV) {
          return void(0, Of.c)(this, lS)[lS](jV)
        }
        const gV = tV.CIV(1, IV);
        if (0 === gV) {
          const VV = (0, Of.c)(this, US)[US]((VV => {
            VV.close()
          }));
          if (!VV) return;
          return (0, Of.c)(this, sS)[sS] ? (0, Of.c)(this, kS)[kS] = "drop" : (0, Of.c)(this, nS)[nS](), void tV.rIV(bV.sd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), gV, IV).set(new Uint8Array(PV.buffer, SV, IV))
      }
      play() {
        (0, Of.c)(this, YS)[YS]((VV => {
          VV.play()
        }))
      }
      pause() {
        (0, Of.c)(this, YS)[YS]((VV => {
          VV.pause()
        }))
      }
      seek(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Of.c)(this, YS)[YS]((PV => {
          PV.seek(VV, XV)
        }))
      }
      setMark(VV, XV) {
        return (0, Of.c)(this, YS)[YS]((PV => {
          PV.RSV(VV, XV)
        }))
      }
      addKeyframe(VV, XV) {
        return (0, Of.c)(this, YS)[YS]((PV => {
          PV.MSV(VV[0], VV[1], VV[2], XV[0], XV[1], XV[2])
        }))
      }
      setKeyframe(VV, XV) {
        return (0, Of.c)(this, YS)[YS]((PV => {
          PV.ASV(VV, XV)
        }))
      }
      moveKeyframe(VV, XV) {
        return (0, Of.c)(this, YS)[YS]((PV => {
          PV.ySV(VV, XV)
        }))
      }
      deleteKeyframes(VV, XV) {
        return (0, Of.c)(this, YS)[YS]((PV => {
          PV.xSV(VV, XV)
        }))
      }
      crop(VV, XV) {
        return null === (0, Of.c)(this, cS)[cS] && (0, Of.c)(this, YS)[YS]((PV => {
          PV.crop(VV, XV)
        }))
      }
      beginSave() {
        const VV = (0, Of.c)(this, TS)[TS];
        if ((0, Of.c)(this, TS)[TS] = null, null !== VV && VV !== (0, Of.c)(this, LS)[LS]) return null;
        let XV = 0,
          PV = null;
        if ((0, Of.c)(this, US)[US](((VV, tV) => {
            XV = VV.save(), 0 !== XV && (PV = new Uint8Array(tV.buffer, VV.mSV(), VV.VgV()).slice())
          })), 0 === XV || !PV) return null;
        const tV = {
          headLen: XV,
          editState: PV,
          givenUp: () => (0, Of.c)(this, bS)[bS] === tV,
          head: (VV, XV) => {
            if ((0, Of.c)(this, cS)[cS] !== tV || !(0, Of.c)(this, sS)[sS]) return null;
            let PV = null;
            return (0, Of.c)(this, US)[US](((tV, pV) => {
              const fV = tV.XgV();
              0 !== fV && VV >= 0 && XV >= 0 && VV + XV <= fV && (PV = new Uint8Array(pV.buffer, tV.PgV() + VV, XV))
            })), PV
          },
          end: () => {
            if ((0, Of.c)(this, cS)[cS] !== tV) return;
            (0, Of.c)(this, cS)[cS] = null, (0, Of.c)(this, bS)[bS] = null, (0, Of.c)(this, US)[US]((VV => {
              VV.tgV()
            }));
            const VV = (0, Of.c)(this, kS)[kS];
            (0, Of.c)(this, kS)[kS] = null, "unload" === VV ? (0, Of.c)(this, wS)[wS]() : "drop" === VV && (0, Of.c)(this, nS)[nS]()
          }
        };
        return (0, Of.c)(this, cS)[cS] = tV, tV
      }
      askSave() {
        (0, Of.c)(this, TS)[TS] = (0, Of.c)(this, LS)[LS]
      }
      setSpeed(VV) {
        (0, Of.c)(this, YS)[YS]((XV => {
          XV.pgV(VV)
        }))
      }
      setCameraMode(VV) {
        (0, Of.c)(this, YS)[YS]((XV => {
          XV.fgV(VV)
        }))
      }
      close() {
        (0, Of.c)(this, YS)[YS]((VV => {
          VV.close()
        }))
      }
      stop() {
        (0, Of.c)(this, jS)[jS]++, (0, Of.c)(this, sS)[sS] && ((0, Of.c)(this, US)[US]((VV => {
          VV.close()
        })), (0, Of.c)(this, IS)[IS]) ? (0, Of.c)(this, kS)[kS] = "unload" : (0, Of.c)(this, wS)[wS]()
      }
    }

    function OS() {
      (0, Of.c)(this, nS)[nS](), (0, Of.c)(this, gS)[gS] || ((0, Of.c)(this, fS)[fS] = null, this.deps.unload())
    }

    function FS() {
      (0, Of.c)(this, US)[US]((VV => {
        VV.free()
      })), (0, Of.c)(this, IS)[IS] = null, (0, Of.c)(this, SS)[SS] = null
    }
    async function KS(VV, XV) {
      return await this.deps.staleOr(VV, (() => {}), {
        beforeReload: XV
      }) ? "reloading" : bV.sd.ModuleLoad
    }

    function rS() {
      return null !== (0, Of.c)(this, cS)[cS] && (0, Of.c)(this, bS)[bS] !== (0, Of.c)(this, cS)[cS]
    }

    function WS(VV) {
      return null === (0, Of.c)(this, kS)[kS] && (0, Of.c)(this, US)[US](VV)
    }

    function dS(VV) {
      const XV = (0, Of.c)(this, IS)[IS],
        PV = (0, Of.c)(this, SS)[SS];
      return !(!XV || !PV) && (0, Of.c)(this, CS)[CS]((() => {
        VV(XV, PV)
      }))
    }

    function aS(VV) {
      if ((0, Of.c)(this, gS)[gS]) return !1;
      try {
        return VV(), !0
      } catch (XV) {
        return (0, Of.c)(this, lS)[lS](XV), !1
      }
    }

    function iS(VV) {
      if (!(VV instanceof WebAssembly.RuntimeError)) throw VV;
      (0, Of.c)(this, gS)[gS] = !0, (0, Of.c)(this, IS)[IS] = null, (0, Of.c)(this, SS)[SS] = null, (0, Of.c)(this, fS)[fS] = null, this.deps.crash(this.deps.markTrapped(VV)), this.deps.core.rIV(bV.sd.ModuleTrap)
    }
    var zS = PV(7931),
      uS = PV(44140);
    const vS = "[bloxd-wasm-client]";
    const DS = String(Vf);

    function BS(VV) {
      return null === VV || VV === DS ? void 0 : VV
    }

    function QS(VV) {
      var XV, PV, tV, pV, fV, SV, gV;
      switch (VV.what) {
        case bV.yd.FlyingText: {
          let XV;
          try {
            XV = JSON.parse(VV.contentJson)
          } catch (jV) {
            return void console.warn(`${vS} a replay's flying text isn't JSON`, jV)
          }
          IV.j.mZ("forceFlyingMiddleMessage", {
            content: XV,
            NV: VV.NV,
            angle: VV.angle,
            RV: VV.RV
          });
          break
        }
        case bV.yd.PlayerKilled:
          (0, uS.f)({
            kind: "killed",
            body: {
              deadEId: null !== (XV = BS(VV.dead)) && void 0 !== XV ? XV : "",
              killerEId: BS(VV.killer),
              withItem: null !== (PV = VV.withItem) && void 0 !== PV ? PV : "",
              killstreak: VV.killstreak
            }
          });
          break;
        case bV.yd.Killfeed:
          (0, uS.f)({
            kind: "custom",
            body: {
              killer: {
                eId: BS(VV.killerId),
                name: null !== (tV = VV.killerName) && void 0 !== tV ? tV : void 0,
                colour: null !== (pV = VV.killerColour) && void 0 !== pV ? pV : void 0
              },
              victim: {
                eId: BS(VV.victimId),
                name: null !== (fV = VV.victimName) && void 0 !== fV ? fV : void 0,
                colour: null !== (SV = VV.victimColour) && void 0 !== SV ? SV : void 0
              },
              withItem: null !== (gV = VV.withItem) && void 0 !== gV ? gV : ""
            }
          })
      }
    }
    const oS = "[bloxd-wasm-client]";

    function hS(VV) {
      if (void 0 === VV || null === VV || "" === VV) return null;
      const XV = Number(VV);
      return Number.isInteger(XV) && XV > Vf && XV <= 2147483647 ? XV : null
    }

    function qS(VV) {
      return {
        id: hS(VV.eId),
        name: "string" === typeof VV.name ? VV.name : null,
        colour: "string" === typeof VV.colour ? VV.colour : null
      }
    }

    function GS(VV) {
      const XV = (0, Zf.k)(Zt.wc.PlayerKilled, (XV => {
          var PV, tV;
          const pV = (0, jf.j)(XV);
          if (!(0, jf.c)(pV)) return;
          const {
            deadEId: fV,
            killerEId: IV,
            withItem: SV,
            killstreak: gV
          } = pV;
          VV.recordPlayerKilled(null !== (PV = hS(fV)) && void 0 !== PV ? PV : Vf, null !== (tV = hS(IV)) && void 0 !== tV ? tV : Vf, "number" === typeof gV ? gV : 0, "string" === typeof SV ? SV : "")
        })),
        PV = (0, Zf.k)(Zt.wc.CustomKillfeed, (XV => {
          const PV = (0, jf.j)(XV);
          if (!(0, jf.c)(PV) || !(0, jf.c)(PV.killer) || !(0, jf.c)(PV.victim)) return;
          const {
            killer: tV,
            victim: pV,
            withItem: fV
          } = PV;
          VV.recordKillfeed(qS(tV), qS(pV), "string" === typeof fV ? fV : null)
        }));
      return () => {
        XV(), PV()
      }
    }

    function JS(VV) {
      let XV = null;
      const PV = () => {
        const {
          enableClipping: PV,
          clipDurationSeconds: pV
        } = tV.b.get("clientEscMenuOptions"), fV = `${PV}:${pV}`;
        fV !== XV && (XV = fV, VV.recorder.setPrefs(PV, pV))
      };
      return PV(), (0, IV.n)("appManagerUpdated|clientEscMenuOptions", PV)
    }
    const NS = "replayModule",
      RS = "recorderModule",
      MS = 64 << 20;

    function AS(VV, XV, PV) {
      return function() {
        return VV.isStopped ? PV : XV(...arguments)
      }
    }
    const yS = {
      open: () => Promise.reject(new Error(Jp.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function xS() {
      return PV.e(81).then((() => PV(65888)))
    }

    function HS(VV) {
      (0, Jp.m)({
        text: VV,
        type: "Error"
      })
    }
    class mS {
      constructor(VV) {
        this.deps = VV, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: XV,
          api: tV,
          core: pV
        } = VV, fV = () => VV.memory().buffer, IV = () => XV.isStopped ? null : XV.rings.cmd, SV = AS(XV, ((VV, XV) => pV.CIV(VV, XV)), 0), gV = () => pV.iIV();
        let jV = null;
        this.replay = new ES({
          core: {
            WIV: AS(XV, (VV => pV.WIV(VV)), -1),
            CIV: SV,
            iIV: gV,
            rIV: AS(XV, (VV => {
              pV.rIV(VV)
            }), void 0)
          },
          coreBuffer: fV,
          load: async () => (jV = await PV.e(82).then((() => PV(65903))), jV.loadReplayModule()),
          unload: () => {
            var VV;
            null === (VV = jV) || void 0 === VV || VV.unloadReplayModule()
          },
          markTrapped: VV => jV ? jV.markReplayTrapped(VV) : new Error(String(VV)),
          staleOr: (XV, PV, tV) => VV.staleOr(NS, XV, PV, tV),
          crash: XV => {
            VV.reportFault(NS, XV)
          }
        });
        let ZV = null;
        this.recorder = new WI({
          core: {
            lIV: AS(XV, (VV => pV.lIV(VV)), 0),
            EIV: AS(XV, (VV => pV.EIV(VV)), 0),
            CIV: SV,
            iIV: gV
          },
          coreCommand: (VV, XV) => {
            var PV, tV;
            return null !== (PV = null === (tV = IV()) || void 0 === tV ? void 0 : tV.writeCmd(VV, 0, XV)) && void 0 !== PV && PV
          },
          coreBuffer: fV,
          load: async () => (ZV = await xS(), ZV.loadRecorderModule()),
          prefetch: () => {
            xS().then((VV => VV.prefetchRecorderModule())).catch((VV => {
              console.warn(`${oS} the recorder module didn't prefetch, so a save loads it:`, VV)
            }))
          },
          unload: () => {
            var VV;
            null === (VV = ZV) || void 0 === VV || VV.unloadRecorderModule()
          },
          markTrapped: VV => ZV ? ZV.markRecorderTrapped(VV) : new Error(String(VV)),
          memoryBytes: () => {
            var VV, XV;
            return null !== (VV = null === (XV = ZV) || void 0 === XV ? void 0 : XV.recorderMemoryBytes()) && void 0 !== VV ? VV : 0
          },
          staleOr: (XV, PV) => VV.staleOr(RS, XV, PV),
          crash: XV => {
            VV.reportFault(RS, XV)
          },
          allowed: () => !0 === VV.options.get("canRecordReplays"),
          failed: VV => {
            this.runtime.recorder.stopped(), HS(VV)
          },
          events: (VV, XV) => {
            this.runtime.recorderEvents(VV, XV)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: HS,
          unixNow: () => Date.now()
        });
        const cV = new mp({
          core: {
            yIV: AS(XV, (VV => pV.yIV(VV)), 0),
            FIV: AS(XV, (() => {
              pV.FIV()
            }), void 0),
            Sn: AS(XV, (() => pV.Sn()), 0),
            dIV: AS(XV, (() => pV.dIV()), 0)
          },
          buffer: fV,
          apiView: () => tV.apiView,
          cmd: IV,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new pS({
          api: tV,
          cmd: IV,
          loadHook: tS,
          onError: VV => {
            console.warn(`${oS} the recorded game's replay hooks:`, VV)
          }
        });
        const bV = new gf({
          client: cV,
          buffer: fV,
          setHoldDraws: VV => {
            XV.setHoldDraws(VV)
          },
          notify: Jp.m,
          onRecorderState: () => {
            var VV;
            null === (VV = (0, Rp.i)()) || void 0 === VV || VV.recorderChanged()
          },
          onViewerChange: () => {
            var VV;
            null === (VV = (0, Rp.i)()) || void 0 === VV || VV.viewerChanged()
          },
          onReplayOption: XV => {
            ! function(VV, XV) {
              var PV, tV;
              const pV = Zt.zb[XV.key];
              if (void 0 === pV) return;
              let fV = null !== (PV = XV.value) && void 0 !== PV ? PV : JSON.parse(JSON.stringify(null !== (tV = zS.e[pV]) && void 0 !== tV ? tV : null));
              if (null !== XV.value && XV.key < Zt.$b.Environment && "string" === typeof fV) try {
                fV = JSON.parse(fV)
              } catch (IV) {
                return void console.warn(`${vS} a replay's ${pV} isn't JSON`, IV)
              }
              VV.applyNewClientOptions({
                [pV]: fV
              })
            }(VV.options, XV)
          },
          onReplayUiEvent: QS,
          onReplayOpened: XV => {
            this.entityHooks.opened((0, KV.bc)(XV)), VV.replayShaderPack(XV)
          },
          meshPending: () => {
            var VV, PV;
            return null !== (VV = null === (PV = XV.lastHeader) || void 0 === PV ? void 0 : PV.renderPending) && void 0 !== VV ? VV : 0
          },
          viewerOpen: Np.c,
          download: VV => {
            (0, qp.m)(VV)
          },
          canDownload: qp.j
        });
        this.runtime = bV, tV.replay = bV.sink, (0, Rp.u)(bV);
        const kV = new Lf({
          live: () => {
            var VV;
            return !XV.isStopped && !0 === (null === (VV = bV.currentViewer) || void 0 === VV ? void 0 : VV.inPlayback)
          },
          cmd: IV,
          dragScale: lf
        });
        this.freecam = kV, (0, Rp.t)(kV), this.recordedOptions = function(VV, XV) {
          const PV = Zt.zb,
            tV = PV.map(((PV, tV) => XV.subscribe(PV, (XV => {
              VV.setOption(tV, XV)
            }))));
          return {
            sendAll() {
              VV.setAllOptions(PV.map((VV => XV.get(VV))))
            },
            stop() {
              for (const VV of tV) VV()
            }
          }
        }(bV.recorder, VV.options), this.stops = [(0, Yt.l)((VV => {
          kV.flush();
          try {
            this.replay.beforeFrame(VV)
          } catch (XV) {
            this.deps.reportFault("replayFrame", XV)
          }
        })), (0, Yt.y)(((VV, XV) => {
          try {
            this.recorder.afterFrame(), XV && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (PV) {
            this.deps.reportFault("recorderFrame", PV)
          }
          try {
            bV.afterFrame(VV)
          } catch (PV) {
            this.deps.reportFault("replayRuntime", PV)
          }
        })), JS(bV), () => {
          this.recordedOptions.stop()
        }, GS(bV.recorder), (0, bf.j)((VV => {
          let {
            action: XV,
            down: PV
          } = VV;
          var tV;
          PV && (null === (tV = (0, Rp.i)()) || void 0 === tV || tV.keyDown(XV))
        }))];
        const LV = () => {
          const VV = bV.currentViewer;
          return !0 === (null === VV || void 0 === VV ? void 0 : VV.isOpen) ? VV : null
        };
        (0, Gp.c)({
          open: (VV, XV) => this.open(VV, XV),
          replayKey: () => {
            var VV, XV;
            return null !== (VV = null === (XV = LV()) || void 0 === XV ? void 0 : XV.id) && void 0 !== VV ? VV : null
          },
          maxBytes: MS,
          saveRefusal: () => {
            var VV, XV;
            return null !== (VV = null === (XV = LV()) || void 0 === XV ? void 0 : XV.saveRefusal) && void 0 !== VV ? VV : null
          },
          encode: () => {
            var VV, XV;
            return null !== (VV = null === (XV = LV()) || void 0 === XV ? void 0 : XV.save()) && void 0 !== VV ? VV : Promise.resolve(null)
          },
          fileHandle: () => {
            var VV, XV;
            return null !== (VV = null === (XV = bV.currentViewer) || void 0 === XV ? void 0 : XV.fileHandle) && void 0 !== VV ? VV : null
          },
          markSaved: (VV, XV) => {
            var PV;
            null === (PV = bV.currentViewer) || void 0 === PV || PV.markSaved(VV, XV)
          }
        })
      }
      netEvent(VV) {
        if ("connection" === VV.type)
          if (VV.phase === bV.H.Activated) {
            this.activeConn = VV.conn;
            const XV = this.deps.sessionInfo(VV.conn);
            null !== XV && (this.runtime.activated({
              lobbyType: (0, rV.p)(XV.lobbyName),
              gameNameWithVariation: XV.gameNameWithVariation,
              lobbyName: XV.lobbyName
            }), this.recordedOptions.sendAll())
          } else VV.phase !== bV.H.Left && VV.phase !== bV.H.Closed || VV.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const VV of this.stops) VV();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, Rp.n)() === this.runtime && (0, Rp.u)(null), (0, Rp.k)() === this.freecam && (0, Rp.t)(null), (0, Gp.c)(yS), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(VV, XV) {
        const {
          running: PV
        } = this.deps;
        if (PV.isStopped) throw new Error(Jp.e.coreStopped.text);
        if (VV.byteLength > MS) throw new Error(Jp.e.cantOpen.text);
        let tV;
        try {
          tV = await async function(VV) {
            const XV = await VV.loadViewer();
            return XV.inPlayback || (0, Yt.I)().leaveGame(null), XV
          }(this.runtime)
        } catch (pV) {
          throw console.warn(`${oS} the replay viewer didn't load`, pV), new Error(Jp.e.viewerLoadFailed.text)
        }
        if (PV.isStopped) throw new Error(Jp.e.coreStopped.text);
        await tV.open(VV, XV)
      }
    }
    var Vg = PV(38781),
      Xg = PV(38888),
      Pg = PV(44069),
      tg = PV(44105),
      pg = PV(2741);
    const fg = [1e3, 3e3, 9e3];
    class Ig {
      constructor(VV) {
        this.host = VV, this.sets = new Map, this.table = [], this.generation = 0, this.KL = !1
      }
      onEvent(VV) {
        const XV = function(VV) {
          if (VV.byteLength !== bV.Md) return null;
          const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
          return {
            want: XV.getUint16(0, !0),
            release: XV.getUint16(2, !0)
          }
        }(VV);
        XV && !this.KL && (XV.release !== bV.Nd && this.release(XV.release), XV.want !== bV.Nd && this.want(XV.want))
      }
      reset(VV) {
        if (!this.KL) {
          for (const [VV, XV] of this.sets) "ready" === XV.state && this.releaseAll(XV.distinct), this.sets.delete(VV);
          this.table = VV, this.generation++
        }
      }
      dispose() {
        if (this.KL) return;
        this.KL = !0, this.generation++, this.table = [];
        const VV = [...this.sets.values()];
        this.sets.clear();
        let XV = null;
        for (const tV of VV)
          for (const VV of "ready" === tV.state ? tV.distinct : []) try {
            this.host.dfV(VV)
          } catch (PV) {
            XV ??= {
              error: PV
            }
          }
        if (XV) throw XV.error
      }
      isReady(VV) {
        var XV;
        return "ready" === (null === (XV = this.sets.get(VV)) || void 0 === XV ? void 0 : XV.state)
      }
      want(VV) {
        const XV = this.sets.get(VV);
        if ("loading" === (null === XV || void 0 === XV ? void 0 : XV.state)) return XV.wanted = !0, void this.capAnswer(VV, XV);
        if ("ready" === (null === XV || void 0 === XV ? void 0 : XV.state)) return void this.host.sendReady(gg(VV, XV.images, XV.size));
        const PV = this.table[VV];
        if (!PV || 1 !== PV.urls.length && PV.urls.length !== Zt.oc.CubeFaces) return this.host.sendReady(jg(VV)), void this.host.onLoadFailed(VV, "", new Error(`no image set ${VV}`));
        const tV = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(VV, tV), this.load(VV, PV, tV, this.generation, 0), this.capAnswer(VV, tV)
      }
      capAnswer(VV, XV) {
        this.host.wait(4e3, (() => {
          this.sets.get(VV) === XV && XV.wanted && this.host.sendReady(jg(VV))
        }))
      }
      load(VV, XV, PV, tV, pV) {
        const fV = [...new Set(XV.urls)];
        Promise.allSettled(fV.map((VV => this.host.loadImage(VV, XV.orientation)))).then((IV => {
          const SV = IV.flatMap((VV => "fulfilled" === VV.status ? [VV.value] : [])),
            gV = tV === this.generation && this.sets.get(VV) === PV,
            jV = IV.findIndex((VV => "rejected" === VV.status));
          if (!gV || !PV.wanted) return this.KL ? void this.releaseAfterDispose(SV.map(Sg)) : (this.releaseAll(SV.map(Sg)), void(gV && this.sets.delete(VV)));
          jV < 0 ? this.loaded(VV, XV, fV, SV) : (this.releaseAll(SV.map(Sg)), this.host.sendReady(jg(VV)), pV < fg.length ? this.host.wait(fg[pV], (() => {
            tV === this.generation && this.sets.get(VV) === PV && (PV.wanted ? this.load(VV, XV, PV, tV, pV + 1) : this.sets.delete(VV))
          })) : (this.sets.delete(VV), this.host.onLoadFailed(VV, fV[jV], IV[jV].reason)))
        }))
      }
      loaded(VV, XV, PV, tV) {
        const [pV] = tV, fV = [pV.width, pV.height], IV = tV.every((VV => VV.width === fV[0] && VV.height === fV[1])), SV = XV.urls.length === Zt.oc.CubeFaces;
        if (!IV || fV[0] <= 0 || fV[1] <= 0 || fV[0] > 65535 || fV[1] > 65535 || SV && fV[0] !== fV[1]) {
          this.releaseAll(tV.map(Sg)), this.sets.delete(VV), this.host.sendReady(jg(VV));
          const PV = tV.map((VV => `${VV.width}x${VV.height}`));
          return void this.host.onLoadFailed(VV, XV.urls[0], new Error(`set ${VV}'s images can't make its texture: ${PV.join(", ")}`))
        }
        const gV = XV.urls.map((VV => tV[PV.indexOf(VV)].id)),
          jV = tV.map(Sg);
        this.sets.set(VV, {
          state: "ready",
          images: gV,
          distinct: jV,
          size: fV
        }), this.host.sendReady(gg(VV, gV, fV))
      }
      release(VV) {
        const XV = this.sets.get(VV);
        "loading" === (null === XV || void 0 === XV ? void 0 : XV.state) ? XV.wanted = !1: "ready" === (null === XV || void 0 === XV ? void 0 : XV.state) && (this.releaseAll(XV.distinct), this.sets.delete(VV))
      }
      releaseAll(VV) {
        for (const XV of VV) this.host.dfV(XV)
      }
      releaseAfterDispose(VV) {
        for (const XV of VV) try {
          this.host.dfV(XV)
        } catch {}
      }
    }

    function Sg(VV) {
      return VV.id
    }

    function gg(VV, XV, PV) {
      const tV = new Uint8Array(Zt.oc.SkyImagesReadyBytes),
        pV = new DataView(tV.buffer);
      return pV.setUint16(0, VV, !0), pV.setUint16(2, XV.length, !0), pV.setUint16(4, PV[0], !0), pV.setUint16(6, PV[1], !0), XV.slice(0, Zt.oc.CubeFaces).forEach(((VV, XV) => {
        pV.setUint32(8 + 4 * XV, VV, !0)
      })), tV
    }

    function jg(VV) {
      const XV = new Uint8Array(Zt.oc.SkyImagesReadyBytes),
        PV = new DataView(XV.buffer);
      return PV.setUint16(0, VV, !0), PV.setUint16(2, Zt.oc.Failed, !0), XV
    }
    let Zg = Promise.resolve();
    async function cg(VV, XV) {
      let PV;
      try {
        PV = await (0, pg.z)(VV)
      } catch (fV) {
        throw new Pg.d("fetch", VV, {
          cause: fV
        })
      }
      const tV = Zg.then((() => async function(VV, XV) {
        const PV = new Blob([VV.slice()]);
        let tV = await createImageBitmap(PV, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: XV
        });
        const pV = 1024 / Math.max(tV.width, tV.height);
        if (pV < 1) {
          const VV = tV;
          try {
            tV = await createImageBitmap(VV, {
              resizeWidth: Math.max(1, Math.round(VV.width * pV)),
              resizeHeight: Math.max(1, Math.round(VV.height * pV)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            VV.close()
          }
        }
        return tV
      }(PV, XV)));
      let pV;
      Zg = tV.catch((() => {}));
      try {
        pV = await tV
      } catch (fV) {
        throw new Pg.d("decode", VV, {
          cause: fV
        })
      }
      return {
        id: (0, Pg.k)(pV),
        width: pV.width,
        height: pV.height
      }
    }
    var bg = PV(2637),
      kg = PV(36177),
      Lg = PV(42178);
    const Tg = bg.c.length,
      wg = new Set([...bg.c, "earth"]);

    function ng(VV) {
      const XV = [],
        PV = [],
        tV = (VV, tV) => {
          if ("custom" === tV.type) {
            PV.push({
              id: VV,
              kind: Zt.oc.KindCustom,
              set: XV.length,
              earth: null
            });
            const pV = [tV.px, tV.py, tV.pz, tV.nx, tV.ny, tV.nz];
            XV.push({
              urls: (0, Lg.g)(pV),
              orientation: "none"
            })
          } else PV.push({
            id: VV,
            kind: Zt.oc.KindEarth,
            set: 0,
            earth: tV
          })
        };
      bg.c.forEach(((XV, PV) => {
        var pV;
        tV(PV, null !== (pV = eg(VV[XV])) && void 0 !== pV ? pV : kg.k[XV])
      }));
      const pV = eg(VV.earth);
      "earth" === (null === pV || void 0 === pV ? void 0 : pV.type) && tV(Tg, pV);
      const fV = new TextEncoder,
        IV = [],
        SV = [];
      for (const [kV, LV] of Object.entries(VV)) {
        const VV = wg.has(kV) ? null : eg(LV);
        if (null === VV) continue;
        const XV = fV.encode(kV);
        XV.length > 255 ? SV.push(`Ignoring texture pack skybox ${kV}, whose name is over 255 bytes`) : IV.length === Zt.oc.MaxAdded ? SV.push(`Ignoring texture pack skybox ${kV}, past the ${Zt.oc.MaxAdded} skies a pack can add`) : (IV.push(XV), tV(Zt.oc.AddedId, VV))
      }
      const gV = XV.length;
      XV.push({
        urls: kg.e.map((VV => kg.i + VV)),
        orientation: "none"
      }), XV.push({
        urls: [kg.j],
        orientation: "flipY"
      }), XV.push({
        urls: [kg.b],
        orientation: "flipY"
      });
      const jV = Zt.oc.SkyTableHeaderBytes + PV.length * Zt.oc.SkyTableEntryBytes,
        ZV = new Uint8Array(jV + IV.reduce(((VV, XV) => VV + 1 + XV.length), 0)),
        cV = new DataView(ZV.buffer);
      cV.setUint16(0, gV, !0), cV.setUint16(2, gV + 1, !0), cV.setUint16(4, gV + 2, !0), cV.setUint16(6, PV.length, !0), PV.forEach(((VV, XV) => {
        const PV = Zt.oc.SkyTableHeaderBytes + XV * Zt.oc.SkyTableEntryBytes;
        cV.setUint16(PV, VV.id, !0), cV.setUint8(PV + 2, VV.kind);
        const tV = PV + 4;
        VV.earth ? function(VV, XV, PV) {
          const tV = VV;
          let pV = 0,
            fV = 0;
          for (const [IV, SV] of sg) {
            const VV = tV[IV];
            "number" === typeof VV && Number.isFinite(VV) && (XV.setFloat32(PV + 4 * SV, VV, !0), pV |= 1 << SV)
          }
          for (const [IV, SV, gV] of Yg) {
            const VV = tV[IV];
            Array.isArray(VV) && 3 === VV.length && VV.every((VV => "number" === typeof VV && Number.isFinite(VV))) && (VV.forEach(((VV, tV) => {
              XV.setFloat32(PV + gV + 4 * tV, VV, !0)
            })), pV |= SV)
          }
          Ug.forEach(((VV, fV) => {
            let [IV, SV] = VV;
            const gV = tV[IV];
            "number" === typeof gV && Number.isFinite(gV) && (XV.setFloat32(PV + Zt.A.CameraOffsetAt + 4 * fV, gV, !0), pV |= SV)
          }));
          for (const [IV, SV] of Cg) {
            const VV = tV[IV];
            null !== VV && void 0 !== VV && (pV |= SV, VV && (fV |= SV >>> 14))
          }
          XV.setUint32(PV + Zt.A.PresentAt, pV, !0), XV.setUint8(PV + Zt.A.FlagsAt, fV)
        }(VV.earth, cV, tV) : cV.setUint16(tV, VV.set, !0)
      }));
      let bV = jV;
      for (const kV of IV) ZV[bV] = kV.length, ZV.set(kV, bV + 1), bV += 1 + kV.length;
      return {
        payload: ZV,
        sets: XV,
        leftOut: SV
      }
    }

    function eg(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const XV = VV;
      if ("earth" === XV.type) return VV;
      return "custom" === XV.type && ["px", "py", "pz", "nx", "ny", "nz"].every((VV => {
        const PV = XV[VV];
        return "string" === typeof PV && PV.length > 0
      })) ? VV : null
    }
    const sg = [
        ["inclination", Zt.A.Inclination],
        ["turbidity", Zt.A.Turbidity],
        ["luminance", Zt.A.Luminance],
        ["rayleigh", Zt.A.Rayleigh],
        ["mieCoefficient", Zt.A.MieCoefficient],
        ["mieDirectionalG", Zt.A.MieDirectionalG],
        ["distance", Zt.A.Distance],
        ["azimuth", Zt.A.Azimuth]
      ],
      Yg = [
        ["sunPosition", Zt.A.SunPosition, Zt.A.SunPositionAt],
        ["up", Zt.A.Up, Zt.A.UpAt],
        ["vertexTint", Zt.A.VertexTint, Zt.A.VertexTintAt]
      ],
      Ug = [
        ["xCameraOffset", Zt.A.CameraOffsetX],
        ["yCameraOffset", Zt.A.CameraOffsetY],
        ["zCameraOffset", Zt.A.CameraOffsetZ]
      ],
      Cg = [
        ["useSunPosition", Zt.A.UseSunPosition],
        ["dithering", Zt.A.Dithering],
        ["infiniteDistance", Zt.A.InfiniteDistance]
      ];

    function lg(VV, XV, PV) {
      const tV = new Og({
        writeCmd: VV,
        warn: XV,
        followPack: Eg(PV, XV)
      });
      return tV.start(), tV
    }

    function Eg(VV, XV) {
      return PV => {
        let tV = () => {};
        const pV = VV((VV => {
          tV(), tV = () => {}, null !== VV ? tV = VV.subscribe((VV => {
            PV(function(VV, XV, PV) {
              if ("object" !== typeof VV || null === VV) return null;
              const tV = VV.skyBoxes;
              if ("object" !== typeof tV || null === tV) return null;
              if ("player" === XV) return tV;
              return Object.fromEntries(Object.entries(tV).filter((VV => {
                let [XV, tV] = VV;
                return !! function(VV) {
                  if ("object" !== typeof VV || null === VV) return !1;
                  return "earth" === VV.type || Object.entries(VV).every((VV => {
                    let [XV, PV] = VV;
                    return "type" === XV || ("" === (tV = PV) || null !== function(VV) {
                      var XV, PV, tV;
                      return "string" !== typeof VV ? null : null !== (XV = null === (PV = Fg.exec(VV)) || void 0 === PV || null === (tV = PV.groups) || void 0 === tV ? void 0 : tV.base64) && void 0 !== XV ? XV : null
                    }(tV));
                    var tV
                  }))
                }(tV) || (PV(`Ignoring texture pack skybox ${XV}, whose faces are not all data URLs`, null), !1)
              })))
            }(VV.pack, null === VV.gameSource ? "player" : "customGame", XV))
          })) : PV(null)
        }));
        return () => {
          pV(), tV()
        }
      }
    }
    class Og {
      constructor(VV) {
        var XV, PV, tV;
        this.host = VV, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.KL = !1, this.wait = null !== (XV = VV.wait) && void 0 !== XV ? XV : (VV, XV) => {
          setTimeout(XV, VV)
        }, this.loader = new Ig({
          loadImage: null !== (PV = VV.loadImage) && void 0 !== PV ? PV : cg,
          dfV: null !== (tV = VV.dfV) && void 0 !== tV ? tV : Pg.o,
          sendReady: VV => {
            this.queue.push({
              kind: Zt.oc.SkyImagesReady,
              payload: VV
            })
          },
          onLoadFailed: (XV, PV, tV) => {
            VV.warn(`sky image set ${XV} (${PV}) didn't load: the last sky stays`, tV)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(tg.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((VV => {
          this.write(null !== VV && void 0 !== VV ? VV : {})
        }))
      }
      onEvent(VV) {
        this.loader.onEvent(VV)
      }
      drain() {
        if (0 === this.queue.length) return;
        let VV = 0;
        for (; VV < this.queue.length && this.host.writeCmd(this.queue[VV].kind, 0, this.queue[VV].payload);) VV++;
        VV > 0 && this.queue.splice(0, VV)
      }
      dispose() {
        this.KL = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(VV) {
        if (this.KL) return;
        const XV = ng(VV);
        if (!(this.written && (PV = this.written, tV = XV, PV.payload.length === tV.payload.length && PV.payload.every(((VV, XV) => VV === tV.payload[XV])) && PV.sets.length === tV.sets.length && PV.sets.every(((VV, XV) => {
            const PV = tV.sets[XV];
            return VV.orientation === PV.orientation && VV.urls.length === PV.urls.length && VV.urls.every(((VV, XV) => VV === PV.urls[XV]))
          }))))) {
          var PV, tV;
          for (const VV of XV.leftOut) this.host.warn(VV, null);
          this.written = XV, this.loader.reset(XV.sets), this.queue = this.queue.filter((VV => VV.kind !== Zt.oc.SkyImagesReady)), this.queue.push({
            kind: Zt.oc.SkyTable,
            payload: XV.payload
          })
        }
      }
    }
    const Fg = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Kg = PV(3308),
      rg = PV(3302),
      Wg = PV(319),
      dg = PV(204),
      ag = PV(4438),
      ig = PV(4448),
      zg = PV(294),
      ug = PV(298),
      vg = PV(4527),
      Dg = PV(4562),
      Bg = PV(4573),
      Qg = PV(124),
      og = PV(4670),
      hg = PV(4663),
      qg = PV(385),
      Gg = PV(4394),
      Jg = PV(39124),
      Ng = PV(1565);
    class Rg {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, Zf.k)(Dt.B, (VV => {
          this.onReply((0, jf.f)(Dt.B, VV), performance.now())
        }))
      }
      onFrame(VV, XV) {
        null === this.id ? this.id = VV : VV !== this.id && (this.id = VV, this.sentMs = document.hidden ? null : XV)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(VV, XV) {
        VV === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(XV - this.sentMs), (0, Ng.h)(this.roundTripMs, XV), this.sentMs = null)
      }
      take() {
        const VV = this.roundTripMs;
        return this.roundTripMs = null, VV
      }
      stop() {
        this.stopReplies()
      }
    }
    class Mg {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(VV, XV, PV, tV) {
        const pV = VV - this.sampled >>> 0,
          fV = XV - this.timed >>> 0,
          IV = PV - this.frameUs >>> 0,
          SV = this.primed;
        return this.sampled = VV, this.timed = XV, this.frameUs = PV, this.primed = !0, !(!SV || pV > 64 || fV > 64) && (tV && IV <= 1e6 * fV && (this.windowTimed += fV, this.windowUs += IV), tV && pV > 0)
      }
      reset() {}
      snapshotAndReset() {
        const VV = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: VV,
          submitToDoneMs: null
        }
      }
    }
    const Ag = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class yg {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(VV, XV) {
        const PV = Math.min(4096, this.count + XV);
        this.samples.fill(VV, this.count, PV), this.count = PV
      }
      clear() {
        this.count = 0
      }
      take() {
        const VV = this.count;
        if (this.count = 0, VV < 30) return Ag;
        const XV = this.samples.subarray(0, VV).sort(),
          PV = PV => XV[Math.min(VV - 1, Math.floor(PV * VV))];
        return {
          lagP50Ms: PV(.5),
          lagP90Ms: PV(.9)
        }
      }
    }
    class xg {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new yg
      }
      onFrame(VV, XV) {
        const PV = VV.headerWord(Zt.L.Pacing),
          tV = VV.headerWord(Zt.L.PacingLagUs),
          pV = (PV >>> Zt.ib.LagsShift) - (this.word >>> Zt.ib.LagsShift) & Zt.ib.CountMask,
          fV = pV > 0 ? (tV - this.lagUs >>> 0) / pV / 1e3 : 0,
          IV = this.primed && pV <= 64 && fV <= 6e4;
        this.word = PV, this.lagUs = tV, this.primed = !0, IV && XV && pV > 0 && 0 !== (PV & Zt.ib.Defaulted) && this.lags.add(fV, pV)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(VV) {
        return VV ? this.lags.take() : (this.lags.clear(), Ag)
      }
    }
    var Hg = PV(4517),
      mg = PV(36361),
      Vj = PV(4535),
      Xj = PV(44022),
      Pj = PV(36353),
      tj = PV(4457),
      pj = PV(4540);
    const fj = {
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

    function Ij(VV) {
      return new Sj(VV)
    }
    class Sj {
      constructor(VV) {
        this.shell = VV, this.tracker = new ig.e, this.gpu = new Mg, this.pacing = new xg, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Rg, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Hg.e(this.tracker, ((VV, XV, PV, tV) => {
          this.shell.mainStalled(VV, XV, PV, tV)
        }), (VV => this.shell.JB(VV))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, mg.d)(VV.backend, VV.canvas, VV.adapterVendor), this.tracker.start((() => !VV.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, tj.c)("wasm", (() => {
          const {
            n: XV,
            sampleCount: PV
          } = (0, Xj.g)();
          return `${VV.backend}, quality steps aim at up to ${pj.c.target.maxFps} fps, pixel n ${XV}, msaa ${PV}`
        }), (XV => {
          XV.setLoadCounts(VV.readLoadCounts), this.frameDebug = XV
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(VV) {
        var XV;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(VV), null === (XV = this.frameDebug) || void 0 === XV || XV.animationFrame()
      }
      sendsWent(VV, XV, PV) {
        this.ping.onFrame(VV.headerWord(Zt.L.PingSent), XV), this.sendsStartMs = XV, this.sendsEndMs = PV
      }
      frameRan(VV, XV, PV, tV) {
        var pV;
        this.ping.onFrame(VV.headerWord(Zt.L.PingSent), PV);
        const fV = this.tracker;
        this.pacing.onFrame(VV, fV.isSampling());
        const IV = VV.headerWord(Zt.L.TickUs) / 1e3 + (0, Yt.K)();
        var SV;
        (fV.PU(IV), null === (pV = this.frameDebug) || void 0 === pV || pV.wasmFrame(VV, XV, PV, tV, fV.isSampling(), IV), null !== this.game) && (null === (SV = this.frameDebug) || void 0 === SV || SV.inGame());
        const gV = this.sendsStartMs >= XV ? this.sendsEndMs - this.sendsStartMs : 0,
          jV = Math.max(0, PV - XV - IV - gV);
        if ("drawn" !== tV) return void("paced" === tV ? (this.pacedCpuMs += jV, this.mainStall.paced()) : "skipped" === tV && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(XV), fV.onFrameStart(XV);
        this.gpu.onFrame(VV.headerWord(Zt.L.GpuSampled), VV.headerWord(Zt.L.GpuTimed), VV.headerWord(Zt.L.GpuFrameUs), fV.isSampling()) && fV.onGpuSampleStarted(), fV.onFrameCpu(jV + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(XV)
      }
      framePaced() {
        var VV;
        this.mainStall.paced(), null === (VV = this.frameDebug) || void 0 === VV || VV.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const VV of this.timers) clearInterval(VV);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const VV = this.shell.joinedGame();
        if (VV !== this.game) {
          var XV;
          if (this.game = VV, null !== VV) null === (XV = this.frameDebug) || void 0 === XV || XV.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== VV
      }
      countFpsFrame(VV) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = VV
        }
        this.fpsFrames++;
        const XV = VV - this.fpsSpanStartMs;
        if (!(XV < Bg.e)) {
          if (!document.hidden) {
            const PV = 1e3 * this.fpsFrames / XV;
            this.firstSpanFps ??= PV, this.initialFps = this.firstSpanFps, this.fpsOverTime = PV, (0, Ng.e)(PV, VV)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = VV
        }
      }
      flush() {
        const VV = this.followGame(),
          {
            cpuFrameMs: XV,
            refreshHz: PV,
            cpuBottleneck: pV,
            frameIntervalCv: fV,
            ...IV
          } = this.tracker.snapshotAndReset(),
          SV = this.shell.inGame(),
          gV = SV && this.inGameAtLastFlush,
          jV = gV ? IV : (0, ag.e)(IV),
          ZV = this.pacing.snapshotAndReset(gV);
        if (this.inGameAtLastFlush = SV, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !VV || !this.shell.canSend()) return;
        const cV = performance.now(),
          kV = (0, Dg.t)((0, Dg.s)(cV), this.unsentPage),
          TV = function(VV, XV, PV, pV, fV, IV, SV, gV) {
            var jV, ZV, cV, bV, kV;
            const LV = {},
              {
                canvas: TV
              } = VV,
              wV = (0, vg.m)({
                refreshHz: XV.refreshHz,
                msaa: VV.msaa(),
                autoMsaaOff: (0, Pj.b)()
              });
            for (const nV of (0, rg.f)()) {
              const eV = nV.name;
              let sV;
              if ((0, Wg.Y)(eV)) sV = (0, Dg.e)(eV);
              else if ((0, Dg.g)(eV)) sV = gV[eV];
              else if ((0, vg.o)(eV)) sV = wV[eV];
              else switch (eV) {
                case "fps":
                  sV = pV;
                  break;
                case "hg":
                  sV = fV;
                  break;
                case "Rg":
                  sV = (0, Vj.D)((0, Xj.g)().n);
                  break;
                case "Mg":
                  sV = Math.max(TV.width, TV.height);
                  break;
                case "Ag":
                  sV = Math.min(TV.width, TV.height);
                  break;
                case "yg":
                  sV = navigator.hardwareConcurrency || null;
                  break;
                case "xg":
                  sV = (0, ef.getWebGpuSupported)();
                  break;
                case "Hg":
                  sV = null === VV.fallbackReason ? null : fj[VV.fallbackReason];
                  break;
                case "mg":
                  sV = XV.cpuFrameMs;
                  break;
                case "Vj":
                  sV = XV.refreshHz;
                  break;
                case "Xj":
                  sV = XV.cpuBottleneck;
                  break;
                case "Pj":
                  sV = XV.frameIntervalCv;
                  break;
                case "tj":
                  sV = XV.frameMs;
                  break;
                case "pj":
                  sV = XV.tickMs;
                  break;
                case "Zj":
                  sV = XV.mainBusyShare;
                  break;
                case "cj":
                  sV = XV.mainProbeDelayMs;
                  break;
                case "fj":
                  sV = XV.longAnimationFramesPerMin;
                  break;
                case "Ij":
                  sV = XV.longAnimationFrameTimeShare;
                  break;
                case "Sj":
                  sV = XV.longAnimationFrameScriptShare;
                  break;
                case "gj":
                  sV = XV.framesOver50msPerMin;
                  break;
                case "jj":
                  sV = XV.framesOver100msPerMin;
                  break;
                case "bj":
                  sV = XV.gpuPassMs;
                  break;
                case "kj":
                  sV = XV.gpuSubmitToDoneMs;
                  break;
                case "Lj":
                  sV = PV.lagP50Ms;
                  break;
                case "Tj":
                  sV = PV.lagP90Ms;
                  break;
                case "Kj":
                  sV = (0, Kg.f)(IV);
                  break;
                case "Ng":
                  sV = SV;
                  break;
                case "wj":
                case "nj":
                case "ej":
                case "sj":
                case "Yj":
                case "Uj":
                case "Cj":
                case "lj":
                case "Ej":
                case "Oj":
                case "Fj":
                case "rj":
                case "Wj":
                case "dj":
                case "aj":
                  sV = null;
                  break;
                case "Rj":
                  sV = (0, ef.getPlatformType)();
                  break;
                case "Mj":
                  sV = (0, ef.getGpuVendor)();
                  break;
                case "Aj":
                  sV = Jg.b[VV.backend];
                  break;
                case "yj":
                  sV = (0, Qg.c)();
                  break;
                case "xj":
                  sV = (0, ef.getOperatingSystem)();
                  break;
                case "Hj":
                  sV = (0, ef.getTrafficSource)();
                  break;
                case "mj":
                  sV = null !== (jV = tV.b.get("gameEntrySource")) && void 0 !== jV ? jV : dg.e;
                  break;
                case "VZ":
                  sV = null !== (ZV = XV.frameLimiter) && void 0 !== ZV ? ZV : dg.e;
                  break;
                case "XZ":
                  sV = (0, zg.i)();
                  break;
                case "PZ":
                  sV = null !== (cV = (0, ug.e)()) && void 0 !== cV ? cV : dg.e;
                  break;
                case "tZ":
                  sV = (0, zg.b)(TV.width, TV.height);
                  break;
                case "pZ":
                  sV = (0, rg.g)(-(new Date).getTimezoneOffset());
                  break;
                case "cZ":
                  sV = null !== (bV = VV.fallbackReason) && void 0 !== bV ? bV : dg.e;
                  break;
                case "LZ":
                  sV = "ready";
                  break;
                case "TZ":
                  sV = (0, ef.getSoftwareRenderer)();
                  break;
                case "IZ":
                  sV = (0, og.d)();
                  break;
                case "SZ":
                  sV = (0, hg.f)().replayState;
                  break;
                case "gZ":
                  sV = (0, hg.f)().replaySelection;
                  break;
                case "jZ":
                  sV = null !== VV.shaderPackReach() ? "true" : "false";
                  break;
                case "ZZ":
                  sV = Gg.shaderPackPage.presetLabel(null !== VV.shaderPackReach());
                  break;
                case "wZ":
                  sV = null !== (kV = VV.shaderPackReach()) && void 0 !== kV && kV.sceneDepth ? "true" : "false";
                  break;
                case "nZ": {
                  const XV = VV.shaderPackReach();
                  sV = null !== XV && void 0 !== XV && XV.sunShadow ? "all" : null !== XV && void 0 !== XV && XV.airShadow ? "air" : "none";
                  break
                }
                case "eZ":
                  sV = qg.A;
                  break;
                case "OZ":
                  sV = (0, Dg.h)();
                  break;
                case "fZ": {
                  const XV = VV.hT();
                  sV = null === XV ? dg.e : String(XV);
                  break
                }
                case "bZ":
                case "kZ":
                  sV = dg.e;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${eV}`)
              }
              if (void 0 === sV) throw new Error(`Metric ${eV} has no value`);
              LV[eV] = sV
            }
            return LV
          }(this.shell, {
            cpuFrameMs: XV,
            refreshHz: PV,
            cpuBottleneck: pV,
            frameIntervalCv: fV,
            ...jV
          }, ZV, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), kV);
        if (wV = this.shell.writeCmd, nV = bV.Id, eV = function(VV) {
            const XV = (0, QV.f)((0, ZP.j)(VV)),
              PV = new Uint8Array(LV._d.BYTES + XV.length);
            return new DataView(PV.buffer).setUint16(0, ZP.e.AnalyticsUpdate, !0), PV.set(XV, LV._d.BYTES), PV
          }(TV), (0, gP.b)(), !wV(LV.q.Send, nV, eV)) return this.unsentPage = kV, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var wV, nV, eV;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Kg.e), (0, Dg.p)(TV, "wasm", cV)
      }
    }
    var gj = PV(42737);

    function jj(VV, XV, PV) {
      const tV = new Map;
      return (0, gj.d)(((VV, PV, tV) => XV.rS(VV, PV, tV)), ((XV, PV, pV) => {
        const fV = `${XV},${PV},${pV}`;
        return tV.has(fV) || tV.set(fV, (0, HX.e)(VV, XV, PV, pV)), tV.get(fV)
      }), PV)
    }
    var Zj = PV(42741),
      cj = PV(44018);

    function bj(VV) {
      const XV = null !== VV && 0 !== (LV.x.playerFlags(VV.api.apiView, 0) & LV.Hd.CursorAim);
      XV !== (0, cj.k)() && (0, cj.z)(XV, null !== VV)
    }

    function kj(VV) {
      return (0, vt.b)(Dt.r, VV)
    }
    var Lj = PV(44142);
    const Tj = new fV.d((VV => PV(53335)(`./${VV}/${VV}Client`)));
    let wj = null,
      nj = null;
    async function ej(VV) {
      wj ??= PV.e(35).then((() => PV(42100))).then((VV => {
        nj = VV.createDefaultClientPlugins
      }), (VV => {
        throw wj = null, VV
      })), await Promise.all([Tj.load(VV), wj])
    }

    function sj(VV) {
      VV.load(new AX(kp, new wp))
    }
    let Yj = !1;
    const Uj = new WeakMap;

    function Cj(VV) {
      try {
        VV()
      } catch (XV) {
        console.error("[bloxd-wasm-client] a session-end step failed", XV)
      }
    }

    function lj(VV, XV) {
      ! function() {
        var VV, XV;
        jp.Howler.volume();
        const PV = jp.Howler;
        null === (VV = PV._autoResume) || void 0 === VV || VV.call(PV), null === (XV = PV._autoSuspend) || void 0 === XV || XV.call(PV)
      }();
      const PV = new YV(XV.core, XV.memory, XV.audio);
      let fV;
      try {
        fV = new Qp(PV, XV.options)
      } catch (bV) {
        return VV.crash(hp.H, bV), null
      }(0, gV.g)(op(PV, fV));
      const ZV = new mS({
        running: VV,
        api: PV,
        core: XV.core,
        memory: XV.memory,
        staleOr: XV.staleOr,
        reportFault: XV.reportReplayFault,
        options: XV.options,
        sessionInfo: XV.sessionInfo,
        replayShaderPack: XV.replayShaderPack
      });
      (0, Yt.A)();
      const cV = new tp({
        api: PV,
        tables: fV,
        sessionInfo: XV.sessionInfo,
        gameFactory: VV => Tj.loadedFactory(VV),
        defaultPlugins: (VV, XV, PV, tV) => {
          if (null === nj) throw new Error("The default plugins started before they loaded");
          return nj(VV, XV, PV, tV)
        },
        serverOptions: XV.options,
        onNetEvent: VV => {
          ZV.netEvent(VV), XV.onNetEvent(VV)
        },
        playSound: (VV, PV, tV, pV, fV, IV, SV) => XV.audio.playGame(VV, PV, tV, pV, fV, IV, SV),
        preloadSounds: VV => {
          XV.audio.preload(oX(VV))
        },
        onSessionEnd: () => {
          Cj(pV.p), Cj(lp), Cj((() => {
            tV.b.set({
              openInGameMenuName: null
            })
          })), Cj((() => {
            XV.audio.endSession()
          }))
        },
        beforeWrite: XV.beforeWrite,
        beforeOp: XV.beforeOp,
        cameraScreen: Cp,
        showCameraFacing: Ep,
        reportCameraFault: XV.reportCameraFault,
        onEventOverflow: XV.onEventOverflow,
        screenBandY: SV.l,
        replayEntities: ZV.entityHooks,
        hasPackModel: XV.hasPackModel,
        connectionSuspended: XV.connectionSuspended
      });
      return cV.attach(VV), Uj.set(cV, ZV), Sp(cV.items, XV.audio), XV.audio.preload(oX(aX.c)),
        function(VV) {
          VV.setClientFreeCameraGrant("isDev", !1);
          const XV = XV => {
            VV.setClientFreeCameraGrant("hasDeveloperRank", XV.playerHasRank("developer"))
          };
          (0, IV.n)("userContextUpdated", XV)
        }(cV), Yj || (Yj = !0, (0, IV.n)("appManagerUpdated|openInGameMenuName", (VV => {
          !VV && (0, jV.o)().includes(jV.c) && (0, jV.p)(jV.c)
        }))), cV
    }

    function Ej(VV) {
      try {
        VV.closeGame()
      } finally {
        var XV;
        null === (XV = Uj.get(VV)) || void 0 === XV || XV.stop(), Uj.delete(VV)
      }
    }
  },
  44022: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => CV,
      g: () => bV,
      h: () => sV,
      i: () => UV,
      m: () => YV,
      n: () => lV
    });
    var tV = PV(196),
      pV = PV(24),
      fV = PV(32),
      IV = PV(4535),
      SV = PV(1470),
      gV = PV(36353),
      jV = PV(336),
      ZV = PV(112),
      cV = PV(193);

    function bV() {
      var VV;
      const XV = (0, IV.L)(),
        PV = function(VV, XV) {
          return {
            sampleCount: VV.antiAliasing ? 4 : 1,
            n: (0, IV.B)(VV.pixelScale, XV),
            pixelated: (0, IV.x)(VV.pixelSmoothing)
          }
        }(pV.b.get("clientEscMenuOptions"), XV);
      return PV.sampleCount > 1 && (0, gV.b)() && (PV.sampleCount = 1), PV.n = null !== (VV = (0, gV.m)()) && void 0 !== VV ? VV : PV.n, tV.h.includes((0, ZV.getSoftwareRenderer)()) && (PV.sampleCount = 1, PV.n = Math.max(PV.n, (0, IV.B)(cV.t.pixelScale, XV))), PV
    }
    let kV = null,
      LV = null;
    const TV = new Set;
    let wV = null;

    function nV() {
      for (const VV of TV) VV()
    }

    function eV() {
      if (null === kV) {
        const VV = document.createElement("div");
        VV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", VV.setAttribute("aria-hidden", "true"), document.body.append(VV), LV = VV, kV = new IV.c(VV, nV)
      }
      return kV
    }

    function sV(VV) {
      const XV = (0, IV.o)(),
        [PV, tV] = eV().size(XV);
      return (0, IV.i)(PV, tV, XV, VV.n)
    }

    function YV(VV) {
      var XV, PV, tV, pV;
      const fV = (0, IV.o)(),
        [gV, jV] = eV().size(fV);
      if (gV <= 0 || jV <= 0) return null;
      const ZV = (0, IV.i)(gV, jV, fV, bV().n);
      return (0, IV.f)(VV, ZV), VV.style.left = `${null!==(XV=null===(PV=wV)||void 0===PV?void 0:PV.rect.left)&&void 0!==XV?XV:0}px`, VV.style.top = `${null!==(tV=null===(pV=wV)||void 0===pV?void 0:pV.rect.top)&&void 0!==tV?tV:0}px`, (0, SV.Z)(VV.style, wV), ZV
    }

    function UV(VV) {
      wV = VV, eV(), (0, SV.Q)(LV.style, VV, ""), nV()
    }

    function CV(VV, XV) {
      VV.style.imageRendering = (0, IV.P)(XV.pixelated)
    }

    function lV(VV, XV) {
      const PV = (0, fV.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          CV(VV, bV()), XV()
        })),
        tV = (0, gV.z)(XV),
        pV = (0, jV.o)(XV);
      return eV(), TV.add(XV), () => {
        PV(), tV(), pV(), TV.delete(XV)
      }
    }
  },
  44069: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      f: () => TV,
      g: () => gV,
      i: () => YV,
      k: () => sV,
      o: () => UV
    });
    var tV = PV(2741);
    const pV = 8388608,
      fV = 1e3,
      IV = 3e4;
    class SV extends Error {
      constructor(VV, XV, PV) {
        super(`${"fetch"===VV?"fetching":"decoding"} ${XV} failed`, PV), this.stage = VV, this.source = XV, this.name = "ShellImageError"
      }
    }
    async function gV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.z,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return ZV(await jV(VV, XV), "string" === typeof VV ? VV : null, PV)
    }
    async function jV(VV, XV) {
      if ("string" !== typeof VV) return VV;
      try {
        return await XV(VV)
      } catch (PV) {
        throw new SV("fetch", VV, {
          cause: PV
        })
      }
    }
    async function ZV(VV, XV, PV) {
      try {
        const XV = new Blob([VV.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(XV, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: PV
        })
      } catch (tV) {
        throw new SV("decode", null !== XV && void 0 !== XV ? XV : `${VV.byteLength} bytes`, {
          cause: tV
        })
      }
    }
    let cV = null;
    const bV = new Map;
    let kV = 1;
    const LV = new Map;

    function TV(VV) {
      var XV;
      if (cV = VV, null !== VV) {
        null === (XV = VV.FfV) || void 0 === XV || XV.call(VV, eV);
        for (const [XV, PV] of bV) wV(VV, XV, PV);
        bV.clear()
      }
    }

    function wV(VV, XV, PV) {
      LV.has(XV) && void 0 !== VV.WfV ? VV.WfV(XV, PV) : VV.KfV(XV, PV)
    }

    function nV(VV, XV) {
      cV ? wV(cV, VV, XV) : bV.set(VV, XV)
    }

    function eV(VV) {
      const XV = LV.get(VV);
      void 0 === XV || XV.decoding || (XV.decoding = !0, ZV(XV.bytes, XV.url, XV.orientation).then((PV => {
        XV.decoding = !1, LV.get(VV) === XV ? (XV.failures = 0, nV(VV, PV)) : PV.close()
      }), (PV => {
        XV.decoding = !1, XV.failures++, 1 === XV.failures && console.warn(`shellImages: decoding image ${VV} again failed; trying again until it decodes`, PV), setTimeout((() => {
          eV(VV)
        }), Math.min(fV * 2 ** (XV.failures - 1), IV))
      })))
    }

    function sV(VV) {
      const XV = kV++;
      return nV(XV, VV), XV
    }
    async function YV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tV.z,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        fV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const IV = "string" === typeof VV ? VV : null,
        SV = await jV(VV, XV),
        gV = await ZV(SV, IV, PV),
        {
          width: cV,
          height: bV
        } = gV,
        TV = kV++;
      return fV && cV * bV * 4 >= pV && LV.set(TV, {
        bytes: SV.slice(),
        url: IV,
        orientation: PV,
        decoding: !1,
        failures: 0
      }), nV(TV, gV), {
        id: TV,
        width: cV,
        height: bV
      }
    }

    function UV(VV) {
      var XV;
      LV.delete(VV);
      const PV = bV.get(VV);
      if (PV) return PV.close(), void bV.delete(VV);
      null === (XV = cV) || void 0 === XV || XV.dfV(VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);