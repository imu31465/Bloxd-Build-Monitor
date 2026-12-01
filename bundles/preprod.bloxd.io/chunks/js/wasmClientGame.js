export const id = 73;
export const ids = [73];
export const modules = {
  53020: (FF, jF, pF) => {
    var HF = {
      "./bedwars/bedwarsClient": [41673, 189, 10],
      "./bridgeBattle/bridgeBattleClient": [41755, 11],
      "./buildAFactory2/buildAFactory2Client": [40806, 93, 90, 91, 271, 287, 12],
      "./classic/classicClient": [41764, 13],
      "./classic/smp2/smp2Client": [41769, 14],
      "./clutch/clutchClient": [41786, 15],
      "./containmentBreach/containmentBreachClient": [41794, 237, 16],
      "./cooking/cookingClient": [41926, 17],
      "./defusal/defusalClient": [41929, 18],
      "./frontline/frontlineClient": [41934, 93, 90, 91, 19],
      "./goalRush/goalRushClient": [41952, 20],
      "./greenville/greenvilleClient": [41959, 182, 238, 21],
      "./hideseek/hideseekClient": [41999, 22],
      "./luckyBedwars/luckyBedwarsClient": [42005, 23],
      "./murderMystery/murderMysteryClient": [42008, 24],
      "./ninetyNineNights/ninetyNineNightsClient": [42015, 25],
      "./oneBlock/oneBlockClient": [42017, 26],
      "./plots/plotsClient": [42031, 27],
      "./pvpCiv/pvpCivClient": [42104, 28],
      "./secretSanta/secretSantaClient": [42113, 29],
      "./shooting/shootingClient": [42117, 293, 30],
      "./skyIslands/skyIslandsClient": [42120, 31],
      "./skyblock/skyblockClient": [40861, 93, 280, 271, 182, 264, 32],
      "./snowballForts/snowballFortsClient": [42125, 294, 33],
      "./tsunami/tsunamiClient": [42134, 34]
    };

    function oF(FF) {
      if (!pF.o(HF, FF)) return Promise.resolve().then((() => {
        var jF = new Error("Cannot find module '" + FF + "'");
        throw jF.code = "MODULE_NOT_FOUND", jF
      }));
      var jF = HF[FF],
        oF = jF[0];
      return Promise.all(jF.slice(1).map(pF.e)).then((() => pF(oF)))
    }
    oF.keys = () => Object.keys(HF), oF.id = 53020, FF.exports = oF
  },
  38699: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      d: () => tF,
      f: () => zF,
      i: () => KF,
      k: () => RF
    });
    var HF = pF(657),
      oF = pF(2021),
      vF = pF(6070);
    class WF {
      constructor(FF, jF) {
        this.width = FF, this.Nq = jF, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(FF * jF)
      }
      push(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const pF = this.data,
          HF = this.next * this.width;
        for (let oF = 0; oF < this.width; oF++) pF[HF + oF] = FF[jF + oF];
        this.next = (this.next + 1) % this.Nq, this.size = Math.min(this.size + 1, this.Nq)
      }
      rows() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const pF = [],
          HF = (this.next - this.size + this.Nq) % this.Nq;
        for (let oF = 0; oF < this.size; oF++) {
          const vF = (HF + oF) % this.Nq * this.width;
          this.data[vF + FF] >= jF && pF.push(Array.from(this.data.subarray(vF, vF + this.width)))
        }
        return pF
      }
      lines() {
        return this.rows().map((FF => FF.join(",")))
      }
    }
    const tF = 10,
      KF = {
        idle: 0,
        Wq: 1,
        lE: 2,
        sE: 3,
        VZ: 4
      },
      zF = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      CF = {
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
      qF = 12e3,
      gF = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      iF = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      lF = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      sF = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      ZF = ["nowMs", "change", "count"];

    function yF(FF) {
      return "js" === FF ? CF.jsClient : CF.wasmClient
    }
    class JF {
      constructor() {
        this.steps = new WF(tF, qF), this.events = new WF(iF.length, qF), this.frames = new WF(lF.length, qF), this.cameraSets = new WF(vF.e, 256), this.changes = new WF(ZF.length, 256)
      }
    }
    const RF = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(iF.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(FF, jF) {
        this.startedClient = FF, this.startedAtMs = performance.now(), null !== this.rings ? this.change(yF(FF)) : jF && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(CF.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new JF, null !== this.startedClient && this.changeAt(this.startedAtMs, yF(this.startedClient), 1))
      }
      step(FF, jF) {
        var pF;
        FF[jF + 6] !== KF.VZ && (null === (pF = this.rings) || void 0 === pF || pF.steps.push(FF, jF))
      }
      cameraSet(FF, jF) {
        var pF;
        null === (pF = this.rings) || void 0 === pF || pF.cameraSets.push(FF, jF)
      }
      mouseMove(FF, jF) {
        const pF = this.rings;
        if (null === pF) return;
        const HF = this.sample;
        HF[0] = FF.timeStamp, HF[1] = performance.now(), HF[2] = FF.movementX, HF[3] = FF.movementY, HF[4] = jF ? 1 : 0, pF.events.push(HF)
      }
      frame(FF, jF, pF, HF) {
        const oF = this.rings;
        if (null === oF || HF === zF.none) return;
        const vF = this.sample;
        vF[0] = performance.now(), vF[1] = FF, vF[2] = jF, vF[3] = pF, vF[4] = HF, oF.frames.push(vF)
      }
      change(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), FF, jF)
      }
      changeAt(FF, jF, pF) {
        const HF = this.rings;
        if (null === HF) return;
        const oF = this.sample;
        oF[0] = FF, oF[1] = jF, oF[2] = pF, HF.changes.push(oF)
      }
      dumpText() {
        var FF, jF;
        const pF = this.rings;
        return [`look records (${this.startedClient}): ${gF.join(",")}`, ...null !== (FF = null === pF || void 0 === pF ? void 0 : pF.steps.lines()) && void 0 !== FF ? FF : [], `mousemove events: ${iF.join(",")}`, ...null !== (jF = null === pF || void 0 === pF ? void 0 : pF.events.lines()) && void 0 !== jF ? jF : []].join("\n")
      }
      toJson(FF, jF) {
        var pF;
        const oF = FF - 6e4,
          vF = this.rings,
          WF = function(FF, jF) {
            var pF;
            let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const vF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.rows(HF, oF)) && void 0 !== pF ? pF : [];
            return {
              columns: jF,
              fromMs: 0 === vF.length ? null : vF[0][HF],
              rows: vF
            }
          };
        return {
          version: HF.e,
          client: null !== (pF = this.startedClient) && void 0 !== pF ? pF : "not started",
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
          iy: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...jF,
          outcomes: KF,
          frameKinds: zF,
          changes: CF,
          lookSteps: WF(null === vF || void 0 === vF ? void 0 : vF.steps, gF),
          mouseMoves: WF(null === vF || void 0 === vF ? void 0 : vF.events, iF, 1),
          frames: WF(null === vF || void 0 === vF ? void 0 : vF.frames, lF),
          cameraSets: WF(null === vF || void 0 === vF ? void 0 : vF.cameraSets, sF),
          pageChanges: WF(null === vF || void 0 === vF ? void 0 : vF.changes, ZF)
        }
      }
      save(FF) {
        const jF = JSON.stringify(this.toJson(performance.now(), FF));
        (0, oF.d)(new Blob([jF], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10424: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      f: () => WF,
      j: () => tF,
      l: () => KF
    });
    var HF = pF(23);
    const oF = "touchSprintChanged";
    let vF = !0;

    function WF() {
      return vF
    }

    function tF(FF) {
      FF !== vF && (vF = FF, HF.l.Hq(oF, FF))
    }

    function KF(FF, jF) {
      return null !== FF && null !== jF && FF > jF
    }
  },
  53015: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      f: () => oF
    });
    const HF = ["recording", "freecam", "keyframe"];

    function oF() {
      const FF = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(FF[1]) << 32n | BigInt(FF[0])
    }
  },
  35971: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      h: () => KF
    });
    var HF = pF(20);
    const oF = 24,
      vF = "farNametags",
      WF = 1e5;

    function tF() {
      var FF;
      return null === (FF = HF.e.get("showDistantNametags")) || void 0 === FF || FF
    }

    function KF() {
      var FF;
      return null !== (FF = function() {
        const FF = new URLSearchParams(window.location.search).get(vF),
          jF = null === FF || "" === FF ? NaN : Number(FF);
        return Number.isFinite(jF) && jF >= 0 ? Math.min(jF, WF) : null
      }()) && void 0 !== FF ? FF : tF() ? 0 : oF
    }
  },
  44461: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      blockIdOf: () => zz.c,
      clearWasmCameraScreen: () => Oo,
      creativeItemIds: () => RH.creativeItemIds,
      decodeMapSettings: () => gz,
      drainTextRerasters: () => FK.e,
      enchantmentPerksOf: () => RH.enchantmentPerksOf,
      endGameHost: () => Oz,
      followCursorAim: () => qz,
      followMenuPrefs: () => Ov,
      loadAudio: () => Jz,
      loadClientGame: () => yz,
      loadTextIcons: () => FK.i,
      rasterText: () => Nt.d,
      readBoardToEdit: () => Kz,
      readDrawCensus: () => iz.e,
      setTextHost: () => FK.s,
      setTextLocalPlayer: () => FK.w,
      showInCreativeInvenOf: () => RH.showInCreativeInvenOf,
      startGameHost: () => bz,
      startShellAnalytics: () => vz,
      startSkyFeed: () => bK,
      textChanged: () => FK.B,
      warmText: () => Nt.k,
      wasmCameraScreen: () => bo
    });
    pF(38882);
    var HF = pF(20),
      oF = pF(39117),
      vF = pF(41595),
      WF = pF(23),
      tF = pF(4987),
      KF = pF(39110),
      zF = pF(1433),
      CF = pF(640),
      qF = pF(40533),
      gF = pF(6064),
      iF = pF(38551),
      lF = pF(43346);
    const sF = lF.Ub / 4,
      ZF = lF.q.PlaySound,
      yF = lF.q.SoundReset,
      JF = gF.T.ReplayFailed,
      RF = gF.T.RecorderEvent;
    class DF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = FF, this.memory = jF, this.audio = pF, this.serverIds = new Int32Array(256).fill(lF.kd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(lF.v.BYTES)), this.renderPtr = 0, this.Nq = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new lF.eb(FF, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.VWF(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(FF, jF) {
        const pF = this.eventView();
        return new Uint8Array(pF.buffer, pF.byteOffset + FF, jF)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return lF.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return lF.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const FF = this.apiView,
          jF = lF.v.entRenderPtr(FF, 0),
          pF = lF.v.entVisPtr(FF, 0),
          HF = lF.v.entCapacity(FF, 0);
        if (jF !== this.renderPtr || pF !== this.visPtr || HF !== this.Nq || this.renderBuffer !== this.buffer) {
          this.renderPtr = jF, this.visPtr = pF, this.Nq = HF, this.renderBuffer = this.buffer;
          const FF = this.memoryView(Float32Array, jF, HF * sF, "the render array"),
            oF = this.memoryView(Uint8Array, pF, HF, "the visibility array");
          this.renderCapacity = FF && oF ? HF : 0, this.render = FF && oF ? FF : new Float32Array(0), this.vis = FF && oF ? oF : new Uint8Array(0)
        }
      }
      memoryView(FF, jF, pF, HF) {
        try {
          return (0, iF.m)(FF, this.memory().buffer, jF, pF, HF)
        } catch (oF) {
          return this.keepCorruption(oF), null
        }
      }
      memoryData(FF, jF, pF, HF) {
        try {
          return (0, iF.f)(this.memory().buffer, FF, jF, pF, HF)
        } catch (oF) {
          return this.keepCorruption(oF), null
        }
      }
      scratchData(FF, jF) {
        const pF = this.scratch(),
          HF = this.scratchView;
        return (null === HF || void 0 === HF ? void 0 : HF.buffer) === this.memory().buffer && HF.byteOffset === pF && HF.byteLength >= FF ? HF : (this.scratchView = this.memoryData(pF, FF, 8, jF), this.scratchView)
      }
      reportCorruption(FF) {
        this.keepCorruption(new iF.c(FF))
      }
      keepCorruption(FF) {
        if (!(FF instanceof iF.c)) throw FF;
        this.corruption ??= FF
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(FF, jF, pF) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: HF,
          len: oF
        } = FF;
        this.eventsPtr = HF, this.eventsLen = oF, this.eventsBuffer = null;
        const vF = this.eventView();
        for (let zF = 0; zF < oF;) {
          const FF = vF.getUint32(zF, !0),
            pF = 65535 & FF,
            HF = FF >>> 16,
            oF = zF + gF.Q;
          if (pF === lF.q.EntitySpawned) {
            var WF;
            if (HF !== lF._b.BYTES) throw XF(pF, zF, HF);
            const FF = lF._b.serverId(vF, oF);
            this.spawned(FF, lF._b.index(vF, oF), lF._b.kind(vF, oF)), null === (WF = jF.entityAdded) || void 0 === WF || WF.call(jF, FF)
          } else if ((pF === lF.q.ChunkSlot || pF === lF.q.EntityInfoChanged) && !(0, lF.xe)(pF, vF, oF, HF, jF)) throw XF(pF, zF, HF);
          zF = oF + (0, gF.Be)(HF)
        }
        try {
          var tF;
          null === (tF = jF.afterPrescan) || void 0 === tF || tF.call(jF), this.throwCorruption(), !pF() && this.dispatch(FF, jF, pF) && (this.throwCorruption(), this.applyListener(), jF.afterWalk(FF.kind)), this.throwCorruption()
        } catch (KF) {
          throw KF instanceof iF.c && (this.corruption ??= KF), KF
        } finally {
          pF() || null !== this.corruption || this.applyDespawns(oF, jF)
        }
      }
      applyDespawns(FF, jF) {
        const pF = this.eventView();
        for (let oF = 0; oF < FF;) {
          const FF = pF.getUint32(oF, !0),
            vF = oF + gF.Q;
          if ((65535 & FF) === lF.q.EntityDespawned && FF >>> 16 === lF._b.BYTES) {
            const FF = lF._b.serverId(pF, vF);
            var HF;
            if (this.despawned(FF, lF._b.index(pF, vF))) null === (HF = jF.entityRemoved) || void 0 === HF || HF.call(jF, FF)
          }
          oF = vF + (0, gF.Be)(FF >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(FF, jF, pF) {
        const {
          len: HF,
          net: oF,
          netOffsets: vF
        } = FF;
        let WF = this.eventView(),
          tF = 0;
        for (let OF = 0; OF < HF;) {
          const FF = WF.getUint32(OF, !0),
            HF = 65535 & FF,
            QF = FF >>> 16,
            mF = OF + gF.Q;
          let IF = !1;
          if (tF < oF.length && vF[tF] === OF) jF.netEvent(oF[tF]), tF++, IF = !0;
          else if (HF === gF.T.LocalPlayerBound) {
            var KF;
            if (QF !== gF.Hb) throw XF(HF, OF, QF);
            null === (KF = jF.localPlayerBound) || void 0 === KF || KF.call(jF, WF.getInt32(mF, !0)), IF = !0
          } else if (HF === gF.T.LocalHurt) {
            var zF;
            if (QF !== gF.Gb) throw XF(HF, OF, QF);
            null === (zF = jF.localHurt) || void 0 === zF || zF.call(jF, WF.getInt32(mF, !0), WF.getFloat32(mF + 4, !0), WF.getUint32(mF + 8, !0)), IF = !0
          } else if (HF === gF.T.AttackHit) {
            var CF;
            if (QF !== gF.d) throw XF(HF, OF, QF);
            const FF = WF.getFloat32(mF, !0),
              pF = WF.getFloat32(mF + 4, !0),
              oF = WF.getFloat32(mF + 8, !0),
              vF = WF.getUint32(mF + 12, !0);
            null === (CF = jF.attackHit) || void 0 === CF || CF.call(jF, FF, pF, oF, 0 !== (vF & gF.m.Crit), 0 !== (vF & gF.m.HitSelf))
          } else if (HF === gF.T.PhysicsType) {
            var qF;
            if (QF !== gF.ic) throw XF(HF, OF, QF);
            null === (qF = jF.physicsType) || void 0 === qF || qF.call(jF, WF.getUint32(mF, !0), WF.getInt32(mF + 4, !0)), IF = !0
          } else if (HF === gF.T.VehicleEffect) {
            var iF;
            const FF = YF(WF, mF, QF);
            if (null === FF) throw XF(HF, OF, QF);
            null === (iF = jF.vehicleEffect) || void 0 === iF || iF.call(jF, FF.op, FF.name, FF.icon, FF.level, FF.durationMs), IF = !0
          } else if (HF === gF.T.ZoomChanged) {
            var sF;
            if (QF !== gF.ee) throw XF(HF, OF, QF);
            null === (sF = jF.zoomChanged) || void 0 === sF || sF.call(jF, WF.getFloat32(mF, !0), WF.getUint8(mF + 4)), IF = !0
          } else if (HF === gF.T.ZoomDisabled) {
            var DF;
            if (0 !== QF) throw XF(HF, OF, QF);
            null === (DF = jF.zoomDisabled) || void 0 === DF || DF.call(jF), IF = !0
          } else if (HF === gF.T.BhopDisabled) {
            var hF;
            if (0 !== QF) throw XF(HF, OF, QF);
            null === (hF = jF.bhopDisabled) || void 0 === hF || hF.call(jF), IF = !0
          } else if (HF === gF.T.GameCamera) {
            var bF;
            null === (bF = jF.gameCamera) || void 0 === bF || bF.call(jF, new Uint8Array(WF.buffer, WF.byteOffset + mF, QF).slice()), IF = !0
          } else if (HF === lF.q.ChunkSlot || HF === lF.q.EntityInfoChanged);
          else if (HF >= ZF && HF <= yF) {
            if (this.audio && !this.audio.onAudioEvent(HF, WF, mF, QF)) throw XF(HF, OF, QF)
          } else if (HF >= JF && HF <= RF) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(HF, WF, mF, QF)) throw XF(HF, OF, QF);
              IF = !0
            }
          } else if (HF >= lF.Dd && HF <= lF.Hd && HF !== gF.T.EnvLighting) {
            if (!(0, lF.xe)(HF, WF, mF, QF, jF)) throw XF(HF, OF, QF);
            IF = !0
          }
          if (IF) {
            if (pF()) return !1;
            WF = this.eventView()
          }
          OF = mF + (0, gF.Be)(QF)
        }
        return !pF()
      }
      applyListener() {
        var FF;
        if (!this.audio) return;
        const jF = lF.v.audioViewPtr(this.apiView, 0),
          pF = this.memory().buffer;
        let HF = this.audioView;
        (null === (FF = HF) || void 0 === FF ? void 0 : FF.buffer) === pF && HF.byteOffset === jF || (HF = (0, iF.f)(pF, jF, lF.z.BYTES, 8, "the audio view"), this.audioView = HF), HF && this.audio.applyListener(HF)
      }
      indexOf(FF) {
        return this.indexById.get("number" === typeof FF ? FF : +FF)
      }
      isLocal(FF) {
        return FF !== lF.kd && FF === lF.v.localId(this.apiView, 0)
      }
      LJ(FF) {
        const jF = [0, 0, 0];
        return this.readPosition("number" === typeof FF ? FF : +FF, jF) ? jF : null
      }
      readPosition(FF, jF) {
        const pF = this.apiView;
        if (void 0 !== this.indexById.get(FF) && this.isLocal(FF)) {
          for (let FF = 0; FF < 3; FF++) jF[FF] = lF.v.localPos(pF, 0, FF);
          return !0
        }
        return this.readDrawnPosition(FF, jF)
      }
      readDrawnPosition(FF, jF) {
        const pF = this.apiView,
          HF = this.indexById.get(FF);
        if (void 0 === HF || HF >= this.renderCapacity) return jF[0] = jF[1] = jF[2] = NaN, !1;
        const oF = HF * sF;
        for (let vF = 0; vF < 3; vF++) jF[vF] = this.render[oF + vF] + lF.v.origin(pF, 0, vF);
        return !0
      }
      checkValid(FF) {
        return void 0 !== this.indexOf(FF)
      }
      isAlive(FF) {
        const jF = this.indexOf(FF);
        if (void 0 === jF) return null;
        if (this.ensureViews(), jF >= this.renderCapacity) return null;
        const pF = this.vis[jF];
        return 0 === pF ? null : 0 !== (pF & lF.we.Alive)
      }
      getEntityType(FF) {
        const jF = this.indexOf(FF);
        return void 0 === jF ? this.isLocal("number" === typeof FF ? FF : +FF) ? "Player" : null : bF(this.kinds[jF])
      }
      spawned(FF, jF, pF) {
        if (jF >= 1048576) throw new iF.c(`entity ${FF} spawned at index ${jF}`);
        this.ensureIndex(jF), this.serverIds[jF] === FF && null !== this.idStr[jF] || (this.idStr[jF] = String(FF)), this.serverIds[jF] = FF, this.kinds[jF] = pF, this.indexById.set(FF, jF)
      }
      despawned(FF, jF) {
        let pF = !1;
        return this.indexById.get(FF) === jF && (this.indexById.delete(FF), pF = !0), jF < this.serverIds.length && this.serverIds[jF] === FF && (this.serverIds[jF] = lF.kd, this.kinds[jF] = 0, this.idStr[jF] = null), pF
      }
      ensureIndex(FF) {
        const jF = this.serverIds.length;
        if (FF < jF) return;
        let pF = 2 * jF;
        for (; pF <= FF;) pF *= 2;
        const HF = new Int32Array(pF).fill(lF.kd);
        HF.set(this.serverIds), this.serverIds = HF;
        const oF = new Uint16Array(pF);
        oF.set(this.kinds), this.kinds = oF;
        for (let vF = jF; vF < pF; vF++) this.idStr.push(null)
      }
      eventView() {
        const FF = this.memory().buffer;
        return FF !== this.eventsBuffer && (this.eventsBuffer = FF, this.events = new DataView(FF, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const FF = this.memory().buffer;
        this.buffer = FF, this.viewPtr < 0 && (this.viewPtr = this.core.xvF()), this.view = new DataView(FF, this.viewPtr, lF.v.BYTES), this.rereadDirectory()
      }
    }

    function hF(FF) {
      return FF >>> lF.d === lF.r.Item
    }

    function bF(FF) {
      var jF, pF;
      const HF = FF & lF.f;
      switch (FF >>> lF.d) {
        case lF.r.Lifeform:
          return null !== (jF = CF.h[HF]) && void 0 !== jF ? jF : null;
        case lF.r.Throwable:
          return null !== (pF = qF.j[HF]) && void 0 !== pF ? pF : null;
        case lF.r.Mesh:
          return "Mesh";
        case lF.r.Audio:
          return "AudioEntity";
        case lF.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const OF = new TextDecoder;

    function YF(FF, jF, pF) {
      if (pF < gF.Ld.HEAD_BYTES) return null;
      const HF = FF.getUint32(jF, !0),
        oF = FF.getUint32(jF + 20, !0),
        vF = FF.getUint32(jF + 24, !0),
        WF = gF.Ld.HEAD_BYTES + (0, gF.Be)(oF);
      if (HF !== gF.Ld.UPDATE && HF !== gF.Ld.REMOVE || oF > pF || WF + vF > pF) return null;
      const tF = (pF, HF) => OF.decode(new Uint8Array(FF.buffer, FF.byteOffset + jF + pF, HF)),
        KF = FF.getFloat64(jF + 12, !0);
      return {
        op: HF,
        level: FF.getFloat64(jF + 4, !0),
        durationMs: Number.isNaN(KF) ? null : KF,
        name: tF(gF.Ld.HEAD_BYTES, oF),
        icon: tF(WF, vF)
      }
    }

    function XF(FF, jF, pF) {
      return new iF.c(`event ${FF} at ${jF} of ${pF} bytes`)
    }
    var QF = pF(7759),
      mF = pF(362),
      IF = pF(1348),
      MF = pF(41593),
      TF = pF(39141),
      LF = pF(2238),
      xF = pF(43636),
      fF = pF(2197),
      aF = pF(39044),
      VF = pF(41616),
      EF = pF(41605),
      dF = pF(41599),
      nF = pF(43390),
      BF = pF(3524),
      AF = pF(41610);

    function UF(FF) {
      if (!(0, AF.c)(FF)) return null;
      const jF = Number(FF);
      return (0 | jF) === jF ? jF : null
    }
    class eF {
      constructor(FF) {
        this.api = FF, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, dF.h)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Uv = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = lF.kd, this.localName = String(lF.kd)
      }
      readView() {
        this.defaultPoseRead = !1, this.Uv = null;
        const FF = this.api.queries.directorView() >= lF.Hb.BYTES ? this.api.scratchData(lF.Hb.BYTES, "the director's view") : null;
        null !== FF && (this.defaultFov = (0, fF.D)(lF.Hb.fov(FF, 0)), this.baseFov = (0, fF.D)(lF.Hb.baseFov(FF, 0)), this.aspect = lF.Hb.aspect(FF, 0), this.bodyHeading = lF.Hb.bodyHeading(FF, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(FF) {
        this.viewHeading = FF
      }
      get localPlayerId() {
        const FF = lF.v.localId(this.api.apiView, 0);
        return FF !== this.localId && (this.localId = FF, this.localName = String(FF)), this.localName
      }
      getEntityPosition(FF) {
        return this.readEntity(FF) ? this.entityFeet : null
      }
      getEntityAimPoint(FF) {
        return this.readEntity(FF) ? this.entityAim : null
      }
      getEntityHeading(FF) {
        const jF = UF(FF);
        if (null === jF) return null;
        const pF = lF.v.localId(this.api.apiView, 0);
        return jF === pF && pF !== lF.kd ? this.viewHeading : this.readEntity(FF) ? this.entityHeading : null
      }
      getEntityPitch(FF) {
        return this.readEntity(FF) ? this.entityPitch : null
      }
      getEntityLookHeading(FF) {
        return this.readEntity(FF) ? this.entityLookHeading : null
      }
      raycastTerrain(FF, jF, pF) {
        const HF = this.api.queries.cameraSweep(FF[0], FF[1], FF[2], jF[0], jF[1], jF[2], pF);
        return HF < pF - 1e-6 ? HF : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const FF = this.defaultPose;
        FF.fov = this.defaultFov;
        const jF = this.api.queries.directorDefaultPose() >= lF.yb.BYTES ? this.api.scratchData(lF.yb.BYTES, "the director's default pose") : null;
        if (null === jF) return FF;
        for (let pF = 0; pF < 3; pF++) FF.position[pF] = lF.yb.eye(jF, 0, pF);
        return FF.heading = lF.yb.heading(jF, 0), FF.pitch = lF.yb.pitch(jF, 0), FF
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
        const jF = UF(FF);
        if (null === jF) return !1;
        if (jF === this.Uv) return this.entityLive;
        this.Uv = jF;
        const pF = this.api.queries.directorEntity(jF) >= lF.zb.BYTES ? this.api.scratchData(lF.zb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== pF, null === pF) return !1;
        for (let vF = 0; vF < 3; vF++) this.entityFeet[vF] = lF.zb.feet(pF, 0, vF), this.entityAim[vF] = this.entityFeet[vF];
        this.entityAim[1] += lF.zb.eyeHeight(pF, 0), this.entityHeading = lF.zb.heading(pF, 0);
        const HF = lF.zb.pitch(pF, 0);
        this.entityPitch = Number.isNaN(HF) ? null : HF;
        const oF = lF.zb.lookHeading(pF, 0);
        return this.entityLookHeading = Number.isNaN(oF) ? null : oF, !0
      }
    }
    const GF = {
        mode: "default"
      },
      SF = {
        show: () => {},
        clear: () => {}
      };

    function wF() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class cF {
      constructor(FF) {
        this.options = FF, this.fq = void 0, this.director = void 0, this.latest = GF, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          lV: 0,
          sV: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = lF.xb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.OZ = new Int32Array(3 * lF.be), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * lF.be), this.fq = new eF(FF.api), this.director = new EF.b(this.fq)
      }
      settingsChanged(FF) {
        let jF = GF;
        if (FF.length > 0) try {
          jF = (0, nF.d)(FF)
        } catch {}
        this.latest = jF, this.pending = jF
      }
      call(FF, jF, pF, HF, oF, vF) {
        var WF, tF;
        this.holding = !1;
        const KF = this.answeredPose && 0 === (HF & lF.Db.Held);
        let zF;
        try {
          zF = this.answer(FF, jF, pF, HF, oF, vF), this.threw = !1
        } catch (CF) {
          this.options.reportError(CF);
          zF = !this.threw && this.answeredPose && !KF ? this.sendLastPose() : lF.xb.None, this.threw = !0
        }
        return this.answeredPose = zF !== lF.xb.None, this.holding = this.answeredPose && !KF, null === (WF = (tF = this.options).showFacing) || void 0 === WF || WF.call(tF, this.holding ? this.facing : null), zF
      }
      holdsView() {
        return this.holding
      }
      answer(FF, jF, pF, HF, oF, vF) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          fq: WF
        } = this;
        WF.readView();
        if (0 !== (HF & lF.Db.Held) || WF.setViewHeading((0, aF.w)(WF.bodyHeading)), void 0 !== this.pending) {
          const FF = this.pending;
          this.pending = void 0, this.director.setSettings(FF), this.syncShownSettings()
        }
        this.readLook((0, BF.f)(jF), (0, BF.f)(pF), HF, (0, BF.f)(oF), (0, BF.f)(vF));
        const tF = this.director.update(FF / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !tF) return lF.xb.None;
        const KF = this.lastPose;
        return (0, dF.g)(tF.position, KF.position), KF.heading = (0, aF.w)(tF.heading), KF.pitch = (0, aF.h)(tF.pitch), KF.fovRadians = (0, fF.l)(tF.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return lF.xb.Pose;
        switch (this.facing) {
          case "camera":
            return lF.xb.FaceCamera;
          case "cursor":
            return lF.xb.FaceCursor;
          default:
            return lF.xb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: FF,
          heading: jF,
          pitch: pF,
          fovRadians: HF
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(FF[0], FF[1], FF[2], jF, pF, HF) ? lF.xb.None : this.lastAnswer
      }
      afterFrame(FF) {
        FF ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = GF, this.idle()
      }
      restart() {
        const FF = this.holding;
        this.idle(), this.holding = FF
      }
      idle() {
        var FF, jF;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new EF.b(this.fq), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (FF = (jF = this.options).showFacing) || void 0 === FF || FF.call(jF, null), this.setCentres(0)
      }
      syncShownSettings() {
        const FF = this.director.getSettings();
        if (FF === this.shownSettings) return;
        this.shownSettings = FF;
        const jF = (0, VF.e)(FF);
        this.facing = jF.facing, this.mouseTurns = jF.mouseTurns
      }
      readLook(FF, jF, pF, HF, oF) {
        const vF = this.look,
          WF = 0 !== (pF & lF.Db.LookPointed);
        if (null === this.mouseTurns && !WF) return vF.lV = 0, vF.sV = 0, void(vF.pointedAt = void 0);
        let tF;
        WF && (this.pointedAt.heading = HF, this.pointedAt.pitch = oF, tF = this.pointedAt);
        const {
          fq: KF
        } = this;
        KF.setViewHeading((0, VF.b)(KF.getViewHeading(), FF, jF, tF, "look" === this.mouseTurns, vF))
      }
      writeCentres(FF) {
        const jF = this.next,
          pF = Math.min(FF.length, lF.be);
        for (let HF = 0; HF < pF; HF++)
          for (let pF = 0; pF < 3; pF++) jF[3 * HF + pF] = Math.floor(FF[HF][pF] / lF.G);
        this.setCentres(pF)
      }
      setCentres(FF) {
        const {
          OZ: jF,
          next: pF
        } = this;
        let HF = FF === this.centresLen;
        for (let oF = 0; HF && oF < 3 * FF; oF++) HF = jF[oF] === pF[oF];
        HF || (jF.fill(0), jF.set(pF.subarray(0, 3 * FF)), this.centresLen = FF, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const FF = this.options.cmd();
        null !== FF && (0, lF.Uf)(FF, 0, this.OZ, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var FF, jF, pF;
        return null !== (FF = null === (jF = (pF = this.options).screen) || void 0 === jF ? void 0 : jF.call(pF)) && void 0 !== FF ? FF : SF
      }
      hidden() {
        var FF;
        return (null !== (FF = this.options.isPageHidden) && void 0 !== FF ? FF : wF)()
      }
      now() {
        var FF, jF, pF;
        return null !== (FF = null === (jF = (pF = this.options).now) || void 0 === jF ? void 0 : jF.call(pF)) && void 0 !== FF ? FF : performance.now()
      }
    }
    var uF = pF(41522),
      rF = pF(38563);
    const kF = lF.G * lF.G * lF.G,
      PF = Math.log2(lF.G),
      NF = lF.G - 1,
      Fj = 65535,
      jj = lF.X.BYTES / 4,
      pj = new Uint16Array(kF);

    function Hj(FF, jF, pF) {
      return FF * lF.G * lF.G + jF * lF.G + pF
    }
    class oj {
      constructor(FF) {
        this.chunk = FF
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(FF, jF, pF) {
        return Hj(FF, jF, pF)
      }
    }
    class vj {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Wj {
      constructor(FF, jF, pF, HF) {
        this.table = FF, this.slot = jF, this.generation = pF, this.epoch = HF, this.Fi = new oj(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = pj, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get qs() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Hl() {
        const FF = this.gameVoxels(),
          jF = this.layers ??= new Uint16Array(lF.G);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let pF = 0; 0 !== this.staleLayers; pF++) {
          const HF = 1 << pF;
          0 !== (this.staleLayers & HF) && (this.staleLayers &= ~HF, jF[pF] = tj(FF, pF))
        }
        return jF
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const FF = this.voxelData(),
          jF = this.writes;
        if (null === jF || 0 === jF.ids.size) return FF;
        if (jF.from !== FF) {
          const pF = jF.patched ??= new Uint16Array(kF);
          pF.set(FF);
          for (const [FF, HF] of jF.ids) pF[FF] = HF;
          jF.from = FF
        }
        return jF.patched
      }
      written(FF) {
        var jF;
        return null === (jF = this.writes) || void 0 === jF ? void 0 : jF.ids.get(FF)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(FF, jF, pF) {
        const HF = this.writes ??= new vj;
        HF.ids.set(FF, jF), pF && HF.cleared.add(FF), null !== HF.from && (HF.patched[FF] = jF);
        const oF = 1 << (FF >> PF & NF);
        HF.layers |= oF, this.staleLayers |= oF, this.writeCount++
      }
      clearWrites() {
        const FF = this.writes;
        null !== FF && (this.staleLayers |= FF.layers, FF.ids.clear(), FF.cleared.clear(), FF.layers = 0, FF.from = null)
      }
      dataCleared(FF) {
        var jF;
        return !0 === (null === (jF = this.writes) || void 0 === jF ? void 0 : jF.cleared.has(FF))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const FF = this.table.slotWords(),
          jF = this.slot * jj;
        if (this.epoch !== this.table.epoch || jF + jj > FF.length || 0 === FF[jF + 3] || FF[jF + 2] !== this.generation) return this.data = pj, this.dataPtr = 0, pj;
        this.version = FF[jF + 1];
        const pF = FF[jF + 0],
          HF = FF.buffer;
        return pF === this.dataPtr && HF === this.dataBuffer || (this.dataPtr = pF, this.dataBuffer = HF, this.data = this.table.voxelsAt(HF, pF)), this.data
      }
    }

    function tj(FF, jF) {
      const pF = FF[jF * lF.G];
      for (let HF = 0; HF < lF.G; HF++) {
        const oF = Hj(HF, jF, 0);
        for (let jF = 0; jF < lF.G; jF++)
          if (FF[oF + jF] !== pF) return Fj
      }
      return pF
    }
    const Kj = new Uint32Array(0);

    function zj(FF, jF, pF) {
      return Hj(FF & NF, jF & NF, pF & NF)
    }
    class Cj {
      constructor(FF, jF) {
        this.memory = FF, this.apiView = jF, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Kj, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Kj, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(FF, jF, pF, HF, oF, vF) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, vF === lF._.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (vF !== lF._.Stored && vF !== lF._.Unloaded) throw new iF.c(`ChunkSlot flags ${vF}`);
        const WF = (0, rF.b)(FF, jF, pF);
        if (WF < 0) return;
        if (vF === lF._.Unloaded) return void this.chunks.delete(WF);
        const tF = this.chunks.get(WF);
        (null === tF || void 0 === tF ? void 0 : tF.slot) === HF && tF.generation === oF || this.chunks.set(WF, new Wj(this, HF, oF, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const FF = this.apiView(),
          jF = lF.v.chunkSlotsPtr(FF, 0),
          pF = lF.v.chunkSlotsLen(FF, 0);
        jF === this.slotsPtr && pF === this.slotsLen || (this.slotsPtr = jF, this.slotsLen = pF, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const FF = this.apiView(),
          jF = lF.v.walkThroughPtr(FF, 0),
          pF = lF.v.walkThroughLen(FF, 0);
        jF === this.walkPtr && pF === this.walkLen || (this.walkPtr = jF, this.walkLen = pF, this.walkBuffer = null, this.walkWords())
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
        var jF;
        FF !== this.slotsBuffer && (this.slotsBuffer = FF, this.slots = null !== (jF = (0, iF.m)(Uint32Array, FF, this.slotsPtr, this.slotsLen * jj, "the chunk directory")) && void 0 !== jF ? jF : Kj);
        return this.slots
      }
      voxelsAt(FF, jF) {
        try {
          var pF;
          return null !== (pF = (0, iF.m)(Uint16Array, FF, jF, kF, "a chunk's voxels")) && void 0 !== pF ? pF : pj
        } catch (HF) {
          if (!(HF instanceof iF.c)) throw HF;
          return this.corruption ??= HF, pj
        }
      }
      chunk(FF, jF, pF) {
        var HF;
        return null !== (HF = this.chunks.get((0, rF.b)(FF, jF, pF))) && void 0 !== HF ? HF : null
      }
      isLoaded(FF, jF, pF) {
        return void 0 !== this.chunkAt(Math.floor(FF), Math.floor(jF), Math.floor(pF))
      }
      Qt(FF, jF, pF) {
        var HF;
        const oF = Math.floor(FF),
          vF = Math.floor(jF),
          WF = Math.floor(pF),
          tF = this.chunkAt(oF, vF, WF);
        if (!tF) return 0;
        const KF = zj(oF, vF, WF);
        return null !== (HF = tF.written(KF)) && void 0 !== HF ? HF : tF.voxelData()[KF]
      }
      setOverlay(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const vF = this.chunkAt(FF, jF, pF);
        return !!vF && (vF.hasWrites() || this.written.push(vF), vF.write(zj(FF, jF, pF), HF, oF), !0)
      }
      version(FF, jF, pF) {
        var HF, oF;
        return null !== (HF = null === (oF = this.chunks.get((0, rF.b)(FF, jF, pF))) || void 0 === oF ? void 0 : oF.qs) && void 0 !== HF ? HF : null
      }
      scan(FF, jF, pF, HF, oF, vF, WF, tF) {
        const KF = lF.G;
        let zF = 0;
        for (let CF = Math.floor(jF / KF); CF * KF < oF; CF++) {
          const qF = CF * KF,
            gF = Math.min(oF - qF, KF);
          for (let oF = Math.floor(FF / KF); oF * KF < HF; oF++) {
            const iF = oF * KF,
              lF = Math.min(HF - iF, KF);
            for (let HF = Math.floor(pF / KF); HF * KF < vF; HF++) {
              const sF = this.chunks.get((0, rF.b)(oF, CF, HF));
              if (!sF) continue;
              const ZF = HF * KF,
                yF = Math.max(pF - ZF, 0),
                JF = Math.min(vF - ZF, KF),
                RF = sF.Hl,
                DF = sF.gameVoxels();
              for (let pF = Math.max(jF - qF, 0); pF < gF; pF++) {
                const jF = RF[pF];
                if (jF === Fj || 0 !== WF[jF]) {
                  zF++;
                  for (let jF = Math.max(FF - iF, 0); jF < lF; jF++) {
                    const FF = Hj(jF, pF, 0);
                    for (let HF = yF; HF < JF; HF++) {
                      const oF = DF[FF + HF];
                      0 !== WF[oF] && tF.push(iF + jF, qF + pF, ZF + HF, oF)
                    }
                  }
                }
              }
            }
          }
        }
        return zF
      }
      columnTops(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        (0, uF.e)(((FF, jF, pF) => {
          var HF;
          return null !== (HF = this.chunks.get((0, rF.b)(FF, jF, pF))) && void 0 !== HF ? HF : null
        }), Fj, FF, jF, pF, HF, oF, vF, WF, tF, KF)
      }
      dataCleared(FF, jF, pF) {
        var HF;
        const oF = Math.floor(FF),
          vF = Math.floor(jF),
          WF = Math.floor(pF);
        return !0 === (null === (HF = this.chunkAt(oF, vF, WF)) || void 0 === HF ? void 0 : HF.dataCleared(zj(oF, vF, WF)))
      }
      isWalkThrough(FF) {
        if (!Number.isInteger(FF) || FF < 0 || FF > 65535) return !1;
        const jF = this.walkWords(),
          pF = FF >>> 5;
        return pF < jF.length && 1 === (jF[pF] >>> (31 & FF) & 1)
      }
      walkWords() {
        const FF = this.memory().buffer;
        var jF;
        FF !== this.walkBuffer && (this.walkBuffer = FF, this.walk = null !== (jF = (0, iF.m)(Uint32Array, FF, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== jF ? jF : Kj);
        return this.walk
      }
      chunkAt(FF, jF, pF) {
        if ((0 | FF) !== FF || (0 | jF) !== jF || (0 | pF) !== pF) return;
        const HF = (0, rF.b)(FF >> PF, jF >> PF, pF >> PF);
        return HF !== this.lastKey && (this.lastKey = HF, this.lastChunk = this.chunks.get(HF)), this.lastChunk
      }
    }
    var qj = pF(40836),
      gj = pF(40133),
      ij = pF(40519),
      lj = pF(38790),
      sj = pF(39029),
      Zj = pF(35989),
      yj = pF(41525),
      Jj = pF(182);
    const Rj = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      Dj = [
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
      hj = Dj.map((FF => {
        let [jF] = FF;
        return jF
      })),
      bj = Uint8Array.from(Dj, (FF => {
        let [, jF] = FF;
        return jF
      })),
      Oj = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Yj = 8,
      Xj = [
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
    var Qj = pF(38729),
      mj = pF(38753),
      Ij = pF(4155),
      Mj = pF(38781),
      Tj = pF(41367),
      Lj = pF(38748),
      xj = pF(242);
    class fj {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xj.d;
        this.sound = FF, this.onError = jF, this.idle = pF, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = FF => {
          this.cancelIdle = null;
          try {
            if (FF.timeRemaining() >= 1) {
              let FF = this.queue.shift();
              for (; void 0 !== FF && !this.load(FF);) FF = this.queue.shift()
            }
          } catch (jF) {
            this.onError(jF)
          } finally {
            this.schedule()
          }
        }
      }
      preload(FF) {
        const jF = [...FF].sort(((FF, jF) => FF - jF));
        for (const pF of jF) this.asked.has(pF) || (this.asked.add(pF), this.queue.push(pF));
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
        const jF = this.sound(FF, !1),
          pF = this.sound(FF, !0),
          [HF, oF] = "unloaded" === jF.state() && "unloaded" !== pF.state() ? [pF, jF] : [jF, pF],
          vF = this.gen,
          WF = () => {
            try {
              vF === this.gen && "unloaded" === oF.state() && oF.load()
            } catch (FF) {
              this.onError(FF)
            }
          },
          tF = HF.state();
        return "unloaded" === tF ? (HF.once("load", WF), HF.load(), !0) : "unloaded" === oF.state() && ("loading" === tF ? (HF.once("load", WF), !1) : (oF.load(), !0))
      }
    }
    var aj = pF(43511);

    function Vj(FF) {
      var jF;
      const pF = function(FF) {
        let jF = 0,
          pF = hj.length;
        for (; jF < pF;) {
          const HF = jF + pF >>> 1;
          hj[HF] < FF ? jF = HF + 1 : pF = HF
        }
        return jF
      }(FF);
      if ("" === FF || null === (jF = hj[pF]) || void 0 === jF || !jF.startsWith(FF)) return null;
      if (hj[pF] === FF) return [pF, 1];
      let HF = pF + 1;
      for (; HF < hj.length && hj[HF].startsWith(FF);) HF++;
      return [pF, HF - pF]
    }

    function Ej(FF) {
      let [jF, pF] = FF, HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === pF ? jF : jF + Math.floor(HF() * pF)
    }

    function dj(FF) {
      for (const jF of Xj)
        if (jF[0] <= FF && FF < jF[0] + jF[1]) return jF;
      return null
    }

    function nj(FF) {
      const jF = [];
      for (const pF of FF) {
        const FF = Vj(pF);
        if (null !== FF)
          for (let pF = FF[0]; pF < FF[0] + FF[1]; pF++) jF.push(pF)
      }
      return jF
    }

    function Bj(FF) {
      const jF = [];
      for (let pF = 0; pF < bj.length; pF++) bj[pF] === FF && jF.push(pF);
      return jF
    }
    const Aj = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Uj = Jj.i.Jy * Jj.i.playerEyeToHeightRatio,
      ej = [0, 0, -1, 0, 1, 0],
      Gj = Rj.indexOf("note");

    function Sj(FF) {
      return FF >= 0 ? Math.min(1, FF) : 0
    }
    class wj {
      constructor(FF, jF, pF, HF, oF) {
        this.group = FF, this.loudness = jF, this.startMs = pF, this.howl = HF, this.host = oF, this.id = 0, this.direct = !1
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
    class cj {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          HF = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = FF, this.listener = jF, this.now = pF, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Lj.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: FF => this.aliveVoice(FF),
          started: FF => this.started.has(FF),
          drop: FF => {
            var jF;
            null === (jF = this.live.get(FF)) || void 0 === jF || jF.howl.stop(FF), this.forget(FF)
          }
        }, this.handlers = {
          playSound: (FF, jF, pF, HF, oF, vF, WF, tF, KF) => {
            if (HF >= hj.length) return;
            const zF = 0 !== (oF & lF.ne.Loop);
            (0, Ij.r)("audio") && hj[HF].startsWith("water") && (0, Ij.m)("audio", `water: play ${hj[HF]} volume ${WF.toFixed(2)}${zF?" loop":""}${oF&lF.ne.TwoD?"":" spatial (not the local player's)"}`), oF & lF.ne.TwoD ? this.start(HF, !1, WF, vF, tF, zF, dj(HF)) : this.startSpatial(HF, WF, vF, tF, zF, FF, jF, pF, KF, this.earDistSq(FF, jF, pF), dj(HF))
          },
          soundPos: (FF, jF, pF, HF) => {
            const oF = this.core.get(HF);
            var vF;
            void 0 !== oF && (null === (vF = this.live.get(oF)) || void 0 === vF || vF.howl.pos(pF, jF, FF, oF))
          },
          soundSet: (FF, jF, pF, HF) => {
            const oF = this.core.get(FF),
              vF = void 0 === oF ? void 0 : this.live.get(oF);
            void 0 !== oF && vF && (this.setRel(oF, jF), vF.rate = pF, vF.howl.rate(pF, oF), vF.spatial && vF.howl.pannerAttr({
              refDistance: HF
            }, oF))
          },
          soundFade: (FF, jF, pF, HF) => {
            const oF = this.core.get(FF);
            void 0 !== oF && this.fade(oF, jF, pF, 0 !== (HF & lF.le.StopAfter))
          },
          soundStop: FF => {
            const jF = this.core.get(FF);
            var pF;
            void 0 !== jF && (null === (pF = this.live.get(jF)) || void 0 === pF || pF.howl.stop(jF), this.forget(jF))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new fj(((FF, jF) => this.howl(FF, jF)), (FF => {
          this.errors++, console.error("Audio preload failed", FF)
        }), HF)
      }
      preload(FF) {
        this.loader.preload(FF)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let FF = 0; FF < hj.length; FF++) {
          if (mj.c.has(Rj[bj[FF]])) continue;
          const jF = [];
          for (const pF of [!1, !0]) {
            const HF = uj(FF, pF),
              oF = this.howls.get(HF);
            void 0 !== oF && "loading" !== oF.state() && jF.push({
              key: HF,
              howl: oF
            })
          }
          if (jF.some((FF => {
              let {
                howl: jF
              } = FF;
              return "loaded" === jF.state()
            })))
            for (const {
                key: FF,
                howl: pF
              }
              of jF) this.howls.delete(FF), "loaded" === pF.state() ? (0, Qj.f)(pF) : pF.unload()
        }
      }
      onAudioEvent(FF, jF, pF, HF) {
        if (FF < lF.q.PlaySound || FF > lF.q.SoundReset) return !1;
        try {
          return (0, lF.xe)(FF, jF, pF, HF, this.handlers)
        } catch (oF) {
          return this.errors++, console.error("Audio event failed", oF), !0
        }
      }
      applyListener(FF) {
        const jF = 0 !== lF.z.underwater(FF, 0);
        jF !== this.underwater && (this.underwater = jF, this.listener.muffle(jF));
        const pF = 0 !== lF.z.waterNear(FF, 0);
        if (pF !== this.waterNear && (this.waterNear = pF, pF)) try {
          for (const FF of nj([Tj.c])) {
            const jF = this.howl(FF, !1);
            "unloaded" === jF.state() && jF.load()
          }
        } catch (vF) {
          this.errors++, console.error("Audio preload failed", vF)
        }
        const HF = this.nextPose;
        for (let WF = 0; WF < 3; WF++) HF[2 - WF] = lF.z.listener(FF, 0, WF), HF[5 - WF] = lF.z.forward(FF, 0, WF), HF[8 - WF] = lF.z.up(FF, 0, WF);
        0 === HF[3] && 0 === HF[4] && 0 === HF[5] && HF.set(this.posed ? this.pose.subarray(3) : ej, 3);
        for (let WF = 0; WF < 9; WF++)
          if (!Number.isFinite(HF[WF])) return;
        const oF = this.pose;
        if (this.posed) {
          let FF = !0;
          for (let jF = 0; jF < 9 && FF; jF++) FF = HF[jF] === oF[jF];
          if (FF) return
        }
        this.listener.apply(HF) && (oF.set(HF), this.posed = !0)
      }
      playGame(FF, jF, pF, HF, oF, vF, WF) {
        const tF = Vj(FF);
        if (null === tF) return aj.e;
        const KF = Ej(tF),
          zF = tF[1] > 1 ? tF : null;
        if (!pF) {
          const {
            howl: FF,
            id: pF
          } = this.start(KF, !1, jF, 0, 1, WF, zF);
          return this.gameSound(FF, pF, !1)
        }
        const CF = pF[0],
          qF = pF[1] + Uj,
          gF = pF[2];
        if (!Number.isFinite(CF) || !Number.isFinite(qF) || !Number.isFinite(gF)) return aj.e;
        let iF;
        if (HF) {
          const FF = CF - HF[0],
            jF = qF - HF[1],
            pF = gF - HF[2];
          if (iF = FF * FF + jF * jF + pF * pF, iF > oF * oF) return aj.e
        } else iF = this.earDistSq(CF, qF, gF);
        const lF = this.startSpatial(KF, jF, 0, 1, WF, CF, qF, gF, vF, iF, zF);
        return lF ? this.gameSound(lF.howl, lF.id, !0) : aj.e
      }
      setMaster(FF, jF) {
        this.level = Sj(FF);
        const pF = jF ? this.level : 0;
        if (pF !== this.master) {
          this.master = pF;
          for (const [FF, jF] of this.live) jF.fadeMs = 0, jF.gain = jF.rel * this.master, jF.howl.volume(jF.gain, FF)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const jF of [...this.core.values()]) {
          var FF;
          null === (FF = this.live.get(jF)) || void 0 === FF || FF.howl.stop(jF)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [FF, jF] of [...this.live]) jF.howl.stop(FF), this.forget(FF);
        this.core.clear()
      }
      gameSound(FF, jF, pF) {
        const HF = {
          stop: () => (this.live.has(jF) && FF.stop(jF), HF),
          fade: (FF, pF, oF) => {
            var vF, WF;
            const tF = this.level > 0 ? pF / this.level : pF > 0 && null !== (vF = null === (WF = this.live.get(jF)) || void 0 === WF ? void 0 : WF.rel) && void 0 !== vF ? vF : 0;
            return this.fade(jF, tF, oF, !1), HF
          },
          rate: pF => {
            const oF = this.live.get(jF);
            return oF && (oF.rate = function(FF) {
              return FF > 0 && FF < 1 / 0 ? FF : 1
            }(pF), FF.rate(oF.rate, jF)), HF
          },
          getVolume: () => {
            var FF, pF;
            return (null !== (FF = null === (pF = this.live.get(jF)) || void 0 === pF ? void 0 : pF.rel) && void 0 !== FF ? FF : 0) * this.level
          },
          getRelativeVolume: () => {
            var FF, pF;
            return null !== (FF = null === (pF = this.live.get(jF)) || void 0 === pF ? void 0 : pF.rel) && void 0 !== FF ? FF : 0
          },
          setRelativeVolume: FF => (this.setRel(jF, FF), HF),
          setPannerAttr: oF => {
            if (pF && this.live.has(jF)) {
              const pF = {
                ...Aj,
                refDistance: lj.i
              };
              for (const [FF, jF] of Object.entries(oF)) "number" !== typeof jF && "string" !== typeof jF || (pF[FF] = jF);
              FF.pannerAttr({
                coneOuterAngle: pF.coneOuterAngle
              }, jF), FF.pannerAttr(pF, jF)
            }
            return HF
          },
          setPosition: oF => (pF && this.live.has(jF) && Number.isFinite(oF[0] + oF[1] + oF[2]) && FF.pos(oF[2], oF[1], oF[0], jF), HF)
        };
        return HF
      }
      startSpatial(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
        const qF = this.howl(FF, !0);
        let gF = null;
        if (!oF) {
          if (this.failed.has(qF)) return null;
          const pF = bj[FF] === Gj ? null : (0, Lj.g)(hj[FF]),
            HF = (0, Lj.e)(Sj(jF), Math.sqrt(zF), KF);
          if (gF = new wj(pF, HF, this.now(), qF, this.voiceHost), !this.voices.admit(gF)) return null
        }
        const iF = this.start(FF, !0, jF, pF, HF, oF, CF);
        return gF && (gF.id = iF.id, gF.direct = "loaded" === qF.state() && !qF._playLock), qF.pannerAttr({
          coneOuterAngle: 360
        }, iF.id), qF.pannerAttr({
          ...Aj,
          refDistance: KF
        }, iF.id), qF.pos(tF, WF, vF, iF.id), !oF && this.posed && (0, Mj.i)() && (0, Mj.g)(Rj[bj[FF]], hj[FF], vF - this.pose[2], tF - this.pose[0]), iF
      }
      aliveVoice(FF) {
        const jF = this.live.get(FF);
        if (!jF) return;
        const pF = jF.howl._soundById(FF);
        if (pF && !pF._ended) return jF;
        this.forget(FF)
      }
      earDistSq(FF, jF, pF) {
        if (!this.posed) return 0;
        const HF = FF - this.pose[2],
          oF = jF - this.pose[1],
          vF = pF - this.pose[0];
        return HF * HF + oF * oF + vF * vF
      }
      start(FF, jF, pF, HF, oF, vF, WF) {
        const tF = Sj(pF),
          KF = this.howl(FF, jF);
        "unloaded" === KF.state() && (KF.load(), null !== WF && this.loadPick(WF, jF));
        const zF = KF.play(Qj.e),
          CF = tF * this.master;
        return KF.volume(CF, zF), this.live.set(zF, {
          howl: KF,
          rel: tF,
          gain: CF,
          fadeFrom: CF,
          fadeAt: 0,
          fadeMs: 0,
          rate: oF,
          handle: HF,
          spatial: jF,
          stopTimer: void 0
        }), 0 !== HF && this.core.set(HF, zF), 1 !== oF && KF.rate(oF, zF), vF && KF.loop(!0, zF), {
          howl: KF,
          id: zF
        }
      }
      loadPick(FF, jF) {
        let [pF, HF] = FF;
        for (let vF = pF; vF < pF + HF; vF++) {
          var oF;
          const FF = this.howl(vF, jF);
          "unloaded" === FF.state() && "loading" !== (null === (oF = this.howls.get(uj(vF, !jF))) || void 0 === oF ? void 0 : oF.state()) && FF.load()
        }
      }
      howl(FF, jF) {
        const pF = uj(FF, jF);
        let HF = this.howls.get(pF);
        if (!HF) {
          const oF = this.createHowl(hj[FF], jF);
          oF.on("end", (FF => {
            oF.loop(FF) || this.forget(FF)
          })), oF.on("stop", (FF => {
            this.forget(FF)
          })), oF.on("play", (FF => {
            this.live.has(FF) && this.started.add(FF)
          })), oF.on("loaderror", (FF => {
            if ("loaded" !== oF.state()) {
              this.failed.add(oF);
              for (const [FF, jF] of this.live) jF.howl === oF && this.forget(FF)
            } else "number" === typeof FF && this.forget(FF)
          })), this.howls.set(pF, oF), HF = oF
        }
        return HF
      }
      setRel(FF, jF) {
        const pF = this.live.get(FF);
        pF && (rj(pF), pF.fadeMs = 0, pF.rel = Sj(jF), pF.gain = pF.rel * this.master, pF.howl.volume(pF.gain, FF))
      }
      fade(FF, jF, pF, HF) {
        const oF = this.live.get(FF);
        if (!oF) return;
        rj(oF);
        const {
          howl: vF
        } = oF, WF = this.gainNow(oF);
        oF.rel = Sj(jF), oF.gain = oF.rel * this.master;
        const tF = pF > 0 ? Math.min(pF, 65535) : 0,
          KF = 0 === tF || WF === oF.gain;
        oF.fadeMs = KF ? 0 : tF, KF ? vF.volume(oF.gain, FF) : (oF.fadeFrom = WF, oF.fadeAt = this.now(), vF.fade(WF, oF.gain, tF, FF)), HF && (KF ? vF.stop(FF) : oF.stopTimer = setTimeout((() => {
          oF.stopTimer = void 0, vF.stop(FF)
        }), tF))
      }
      gainNow(FF) {
        if (FF.fadeMs > 0) {
          const jF = (this.now() - FF.fadeAt) / FF.fadeMs;
          if (jF < 1) return FF.fadeFrom + (FF.gain - FF.fadeFrom) * Math.max(0, jF);
          FF.fadeMs = 0
        }
        return FF.gain
      }
      forget(FF) {
        this.started.delete(FF);
        const jF = this.live.get(FF);
        jF && (rj(jF), this.live.delete(FF), 0 !== jF.handle && this.core.get(jF.handle) === FF && this.core.delete(jF.handle))
      }
    }

    function uj(FF, jF) {
      return 2 * FF + (jF ? 1 : 0)
    }

    function rj(FF) {
      void 0 !== FF.stopTimer && (clearTimeout(FF.stopTimer), FF.stopTimer = void 0)
    }
    var kj = pF(43375),
      Pj = pF(41533);
    class Nj {
      constructor(FF, jF, pF, HF) {
        this.key = FF, this.model = jF, this.host = HF, this.Nq = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.QtF = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.xl = !1, this.Nq = Math.max(1, Math.ceil(pF)), this.records = new Float32Array(this.Nq * qj.c), this.isDirty = new Uint8Array(this.Nq), this.tail = new Uint8Array(this.Nq * lF.Dc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(HF.cmd())
      }
      setOrigin(FF, jF, pF) {
        this.origin[0] = FF, this.origin[1] = jF, this.origin[2] = pF
      }
      markDirty(FF) {
        !this.xl && FF >= 0 && FF < this.Nq && FF < lF.Dc.Max && this.Pl(FF, FF + 1)
      }
      commit(FF) {
        if (this.xl) return;
        (FF = Math.min(Math.max(Math.floor(FF), 0), this.Nq, lF.Dc.Max)) > this.count && this.Pl(this.count, FF), this.count = FF;
        const {
          origin: jF,
          sentOrigin: pF,
          dirtyList: HF
        } = this, oF = this.QtF !== FF, vF = pF[0] !== jF[0] || pF[1] !== jF[1] || pF[2] !== jF[2];
        if (0 === HF.length && !oF && !vF) return;
        const WF = this.host.cmd();
        if (!WF || !this.make(WF)) return;
        const tF = HF.length,
          {
            records: KF,
            tailView: zF
          } = this;
        for (let CF = 0; CF < tF; CF++) {
          const FF = HF[CF],
            jF = FF * qj.c,
            pF = CF * lF.Dc.Bytes,
            oF = 0 !== KF[jF + qj.f] ? lF.Dc.Hidden : 0;
          zF.setUint32(pF, (FF | oF) >>> 0, !0), zF.setFloat32(pF + 4, KF[jF], !0), zF.setFloat32(pF + 8, KF[jF + 1], !0), zF.setFloat32(pF + 12, KF[jF + 2], !0)
        }
        if ((0, lF.ef)(WF, 0, this.key, FF, jF, tF, this.tailOf(tF))) {
          for (let FF = 0; FF < tF; FF++) this.isDirty[HF[FF]] = 0;
          HF.length = 0, this.QtF = FF, pF[0] = jF[0], pF[1] = jF[1], pF[2] = jF[2]
        }
      }
      grow(FF) {
        (FF = Math.ceil(FF)) <= this.Nq || this.xl || (this.records = (0, Pj.b)(this.records, new Float32Array(FF * qj.c)), this.isDirty = (0, Pj.b)(this.isDirty, new Uint8Array(FF)), this.tail = new Uint8Array(FF * lF.Dc.Bytes), this.tailView = new DataView(this.tail.buffer), this.Nq = FF)
      }
      dispose() {
        this.xl || (this.xl = !0, this.host.xl(this, this.made ? this.key : null))
      }
      make(FF) {
        if (!this.made && FF) {
          const {
            item: jF,
            scale: pF,
            yaw: HF
          } = this.model;
          this.made = (0, lF.if)(FF, 0, this.key, jF, pF, HF)
        }
        return this.made
      }
      tailOf(FF) {
        const jF = FF * lF.Dc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === jF || (this.tailCut = this.tail.subarray(0, jF)), this.tailCut
      }
      Pl(FF, jF) {
        const {
          dirtyList: pF,
          isDirty: HF
        } = this;
        for (let oF = FF; oF < jF; oF++) 0 === HF[oF] && (HF[oF] = 1, pF.push(oF))
      }
    }
    var Fp = pF(646),
      jp = pF(44468);
    const pp = new TextEncoder,
      Hp = new Uint8Array(0),
      op = [0, 0, 0];
    class vp {
      constructor(FF, jF) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: FF,
          serverId: jF,
          owes: FF => {
            this.owing.add(FF)
          },
          settled: (FF, jF) => {
            this.owing.delete(FF), jF && this.live.delete(FF)
          }
        }
      }
      create(FF, jF) {
        return pF = FF, Fp.m.includes(pF) ? this.add({
          lifeform: CF.h.indexOf(FF)
        }, jF) : null;
        var pF
      }
      createCosmetic(FF, jF) {
        const pF = jp.COSMETIC_MODEL_KEYS.get(FF);
        return void 0 === pF ? null : this.add({
          attachment: pF
        }, jF)
      }
      add(FF, jF) {
        const pF = new Wp(++this.keys, FF, jF, this.host);
        return this.live.add(pF), pF
      }
      disposeAll() {
        for (const FF of [...this.live]) FF.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const FF = this.host.cmd();
        for (const jF of this.owing)
          if (!jF.sync(FF)) return
      }
    }
    class Wp {
      constructor(FF, jF, pF, HF) {
        this.key = FF, this.source = jF, this.scale = pF, this.host = HF, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Hp, this.perch = null, this.owed = 1, this.xl = !1, this.sync()
      }
      setPose(FF, jF) {
        this.xl || (this.feet[0] = FF[0], this.feet[1] = FF[1], this.feet[2] = FF[2], this.yaw = jF, this.owed |= 2, this.sync())
      }
      setVisible(FF) {
        this.xl || FF === this.visible || (this.visible = FF, this.owed |= 4, this.sync())
      }
      setClip(FF) {
        this.xl || FF === this.clip || (this.clip = FF, this.clipBytes = null === FF ? Hp : pp.encode(FF), this.owed |= 16, this.sync())
      }
      setPerch(FF) {
        this.xl || (this.perch = FF, this.owed |= 32, this.sync())
      }
      dispose() {
        this.xl || (this.xl = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(FF) ? (this.host.settled(this, this.xl), !0) : (this.host.owes(this), !1)
      }
      write(FF) {
        if (!FF) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, lF.rf)(FF, 0, this.key, this.source.lifeform, this.scale) : (0, lF.Ke)(FF, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: jF,
          perch: pF
        } = this, HF = (2 & jF ? lF.bd.Pose : 0) | (4 & jF ? lF.bd.Visible : 0) | (16 & jF ? lF.bd.Clip : 0) | (32 & jF ? lF.bd.Perch : 0);
        if (0 !== HF) {
          var oF, vF;
          if (!(0, lF.of)(FF, 0, this.key, HF, this.visible ? 1 : 0, pF ? 1 : 0, this.feet, this.yaw, pF ? this.host.serverId(pF.Uv) : 0, null !== (oF = null === pF || void 0 === pF ? void 0 : pF.offset) && void 0 !== oF ? oF : op, null !== (vF = null === pF || void 0 === pF ? void 0 : pF.yaw) && void 0 !== vF ? vF : 0, 16 & jF ? this.clipBytes : Hp)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, lF.lf)(FF, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var tp = pF(43616);

    function Kp(FF, jF, pF, HF) {
      return (0, tp.e)(), (0, lF.Vf)(FF, jF, pF, HF)
    }
    var zp = pF(43360),
      Cp = pF(43631);
    const qp = [0, 0, 0],
      gp = [0, 0, 0],
      ip = [0, 0, 0],
      lp = [0, 0, 0],
      sp = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Zp = [0, 0, 0],
      yp = [0, 0],
      Jp = [1, 1, 1],
      Rp = 1 / 3;
    const Dp = gj.f;

    function hp(FF) {
      const jF = gj.c[FF],
        pF = jF && gj.f[jF.mainMultiblock];
      return pF && {
        main: pF,
        x: jF.compX,
        y: jF.compY,
        z: jF.compZ
      }
    }

    function bp(FF) {
      if (null === FF || void 0 === FF) return lF.kd;
      const jF = +FF;
      return Number.isInteger(jF) && jF >= -2147483648 && jF <= 2147483647 && String(jF) === String(FF) ? jF : lF.kd
    }

    function Op(FF, jF, pF) {
      return (0, lF.ag)(FF, 0, jF, null !== pF && void 0 !== pF ? pF : Number.NaN)
    }
    class Yp {
      constructor(FF) {
        this.deps = FF, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new vp((() => this.deps.cmd()), bp), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          xl: (FF, jF) => {
            this.livePools.delete(FF), null !== jF && (this.owedFrees.push(jF), this.flushOwed())
          }
        }, this.api = FF.api, this.live = FF.live, this.chunks = FF.chunks, this.items = FF.items, this.tables = FF.tables
      }
      isLocal(FF) {
        return null !== FF && void 0 !== FF && +FF === this.api.localId
      }
      assertLocal(FF, jF) {
        if (!this.isLocal(FF)) throw new Error(`Attempted to ${jF} for a player that is not the local player`)
      }
      LJ(FF) {
        const jF = this.api.LJ(FF);
        if (!jF) throw new Error(`Entity ${FF} has no replicated position`);
        return jF
      }
      checkValid(FF) {
        return !!this.deps.isSessionLive() && (null === FF || void 0 === FF || this.api.checkValid(FF))
      }
      isAlive(FF) {
        return !1 !== this.api.isAlive(FF)
      }
      getItemStat(FF, jF, pF) {
        return this.isLocal(FF) || null !== FF && "Player" === this.api.getEntityType(FF) ? this.tables.getItemStat(jF, pF) : this.tables.getDefaultItemStat(jF, pF)
      }
      getClientOption(FF, jF) {
        return this.assertLocal(FF, "get a client option"), this.tables.getClientOption(jF)
      }
      openShop(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(FF, "open shop"), WF.l.Hq("showShopFromServer", {
          toggle: jF,
          aF: pF
        }, !0)
      }
      sendMessage(FF, jF, pF) {
        this.assertLocal(FF, "send a message");
        const HF = "string" === typeof jF ? [{
          str: jF,
          style: pF
        }] : jF;
        WF.l.Hq("chat", {
          content: HF
        }, !0)
      }
      getEntityType(FF) {
        return this.api.getEntityType(FF)
      }
      getEntityName(FF) {
        const jF = bp(FF);
        return jF === lF.kd ? void 0 : (0, kj.i)(this.api, jF)
      }
      hasEffect(FF, jF) {
        const pF = bp(FF);
        return pF !== lF.kd && (0, kj.e)(this.api, pF, jF)
      }
      getMetaInfo(FF) {
        return this.tables.getMetaInfo(FF)
      }
      getPlayerDbId(FF) {
        return this.assertLocal(FF, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(FF, jF, pF) {
        if (!this.chunks.dataCleared(FF, jF, pF)) return (0, kj.d)(this.api, FF, jF, pF)
      }
      PZ(FF, jF, pF, HF) {
        this.setBlockId(FF, jF, pF, this.tables.getItemId(HF))
      }
      setOtherEntitySetting(FF, jF, pF, HF) {
        if (!this.isLocal(FF)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(lF.zd, pF)) throw new Error(`Unknown other-entity setting ${pF}`);
        const oF = lF.zd[pF],
          vF = bp(jF);
        if (vF === lF.kd || !this.deps.beforeWrite()) return;
        const WF = (0, nF.g)(HF);
        if (WF.length > 16384) throw new Error(`The other-entity setting ${pF}'s value is over 16384 bytes`);
        const tF = this.api.memoryView(Uint8Array, this.api.scratch(), WF.length, "set_other_entity_setting's value");
        tF && (tF.set(WF), this.api.queries.setOtherEntitySetting(vF, oF, WF.length))
      }
      getPositionView(FF) {
        return this.live.position(+FF)
      }
      readDrawnPosition(FF, jF) {
        return this.api.readDrawnPosition(bp(FF), jF)
      }
      getDrawnHeading(FF) {
        const jF = this.drawnEntity(FF);
        if (!jF) return null;
        if (1 === lF.zb.headingIsDrawn(jF, 0)) return lF.zb.heading(jF, 0);
        const pF = this.api.apiView;
        return this.isLocal(FF) && 0 === (lF.v.playerFlags(pF, 0) & lF.Vd.FreeCam) ? lF.v.heading(pF, 0) : null
      }
      getDrawnEyeHeight(FF) {
        const jF = this.drawnEntity(FF),
          pF = jF ? lF.zb.eyeHeight(jF, 0) : 0;
        return pF > 0 ? pF : null
      }
      isArmourPartWorn(FF, jF) {
        const pF = this.drawnEntity(FF);
        return null !== pF && 0 !== (lF.zb.armourWorn(pF, 0) & 1 << CF.b.indexOf(jF))
      }
      drawnEntity(FF) {
        const jF = bp(FF);
        return jF === lF.kd || this.api.queries.directorEntity(jF) < lF.zb.BYTES ? null : this.api.scratchData(lF.zb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(FF) {
        const jF = bp(FF);
        return jF !== lF.kd && 1 === this.api.queries.entityDrawn(jF)
      }
      getPlayerIds() {
        return Cp.d.ids()
      }
      getPlayerCosmetics(FF) {
        var jF;
        return null !== (jF = (0, Cp.e)(FF)) && void 0 !== jF ? jF : null
      }
      getLocalPlayerMovement() {
        const FF = lF.v.playerFlags(this.api.apiView, 0);
        return 0 === (FF & lF.Vd.Replay) && this.api.readDrawnPosition(this.api.localId, ip) ? {
          onGround: 0 !== (FF & lF.Vd.OnGround),
          jumpHeld: 0 !== (FF & lF.Vd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, ij.r)(this.deps.localPhysicsType())
      }
      cHF(FF) {
        return this.isLocal(FF) ? this.items.dz() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var FF, jF;
        return "Gun" === (null === (FF = this.aliveHeld()) || void 0 === FF || null === (jF = FF.typeObj) || void 0 === jF ? void 0 : jF.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.dz()
      }
      isCrosshairShown() {
        var FF, jF;
        const pF = (0, sj.e)(HF.e.get("crosshairGameView"), HF.e.get("crosshairShownOverride"));
        if (null !== pF) return pF;
        const oF = null === (FF = this.aliveHeld()) || void 0 === FF ? void 0 : FF.typeObj,
          vF = "Gun" === (null === oF || void 0 === oF ? void 0 : oF.type),
          WF = vF || !0 === (null === oF || void 0 === oF ? void 0 : oF.showsAimingUi),
          tF = 0 === (lF.v.playerFlags(this.api.apiView, 0) & lF.Vd.ZoomFirstPerson),
          KF = null !== (jF = this.tables.getClientOption("gunshotOrigin")) && void 0 !== jF ? jF : null;
        return (0, sj.i)({
          gun: vF,
          aimable: WF
        }, tF, (0, Zj.c)(), KF)
      }
      setCrosshairShown(FF) {
        HF.e.set({
          crosshairShownOverride: FF
        })
      }
      getInventoryFreeSlotCount(FF) {
        return this.isLocal(FF) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(FF) {
        return this.isLocal(FF) ? this.items.selectedSlot : null
      }
      getItemSlot(FF, jF) {
        return this.isLocal(FF) ? this.items.slot(jF) : null
      }
      swapInventorySlots(FF, jF) {
        return this.items.swap(FF, jF)
      }
      isPlayerCrouching(FF) {
        if (this.isLocal(FF)) return 0 !== (lF.v.playerFlags(this.api.apiView, 0) & lF.Vd.Crouching);
        const jF = bp(FF);
        return jF !== lF.kd && 1 === this.api.queries.entityCrouching(jF)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (lF.v.playerFlags(this.api.apiView, 0) & lF.Vd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.QpF()
      }
      getActionRay() {
        const FF = this.api.apiView;
        for (let jF = 0; jF < 3; jF++) sp.origin[jF] = lF.v.epF(FF, 0, jF), sp.direction[jF] = lF.v.actionDir(FF, 0, jF);
        return sp
      }
      canModifyBlockAt(FF, jF, pF) {
        return 1 === this.api.queries.canModify(FF, jF, pF)
      }
      isSolidToPlayerBlockId(FF) {
        return this.tables.isSolidBlockId(FF) && !this.chunks.isWalkThrough(FF)
      }
      blockNameToBlockId(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(FF, jF)
      }
      blockIdToBlockName(FF) {
        return this.tables.nameOfId(FF)
      }
      sHF(FF, jF, pF, HF, oF) {
        return 1 === this.api.queries.terrainBlocked(HF, FF, jF, pF, bp(null !== oF && void 0 !== oF ? oF : null))
      }
      getChunkVersion(FF, jF, pF) {
        return this.chunks.version(FF, jF, pF)
      }
      scanBlocks(FF, jF, pF, HF, oF, vF, WF, tF) {
        return this.chunks.scan(FF, jF, pF, HF, oF, vF, WF, tF)
      }
      readColumnTops(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        this.chunks.columnTops(FF, jF, pF, HF, oF, vF, WF, tF, KF)
      }
      isBlockInLoadedChunk(FF, jF, pF) {
        return this.chunks.isLoaded(FF, jF, pF)
      }
      getBlockId(FF, jF, pF) {
        return this.chunks.Qt(FF, jF, pF)
      }
      playSound(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(FF)) return null;
        const WF = this.playSoundFrom(jF, pF, oF, vF);
        return 1 === HF ? WF : WF.rate(HF)
      }
      preloadSounds(FF) {
        var jF, pF;
        null === (jF = (pF = this.deps).preloadSounds) || void 0 === jF || jF.call(pF, FF)
      }
      playSoundFrom(FF, jF, pF, HF) {
        var oF, vF;
        const WF = this.deps.playSound;
        if (!WF) return aj.e;
        const tF = null === pF || void 0 === pF ? void 0 : pF.Qv,
          KF = null !== (oF = null === pF || void 0 === pF ? void 0 : pF.maxHearDist) && void 0 !== oF ? oF : lj.e,
          zF = null !== (vF = null === pF || void 0 === pF ? void 0 : pF.refDistance) && void 0 !== vF ? vF : lj.i;
        let CF = null;
        if (Array.isArray(tF)) qp[0] = tF[0], qp[1] = tF[1], qp[2] = tF[2], CF = qp;
        else if (void 0 !== tF && null !== tF) {
          const FF = bp(tF);
          if (!this.api.isLocal(FF)) {
            if (!this.api.readPosition(FF, qp)) return aj.e;
            CF = qp
          }
        }
        return WF(FF, jF, CF, CF && this.ear(), KF, zF, HF)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, gp)) gp[1] += Uj;
        else {
          const FF = this.api.apiView;
          if (0 === lF.v.viewProj(FF, 0, 3) && 0 === lF.v.viewProj(FF, 0, 7) && 0 === lF.v.viewProj(FF, 0, 11)) return null;
          for (let jF = 0; jF < 3; jF++) gp[jF] = lF.v.eye(FF, 0, jF)
        }
        return Number.isFinite(gp[0] + gp[1] + gp[2]) ? gp : null
      }
      setBlockId(FF, jF, pF, HF) {
        if (!Number.isInteger(HF) || HF < 0 || HF > 65535) throw new Error(`Invalid block id ${HF}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(FF, jF, pF)) return;
        const oF = Math.floor(FF),
          vF = Math.floor(jF),
          WF = Math.floor(pF),
          tF = this.predictedCells(oF, vF, WF, HF);
        if (1 === this.api.queries.PZ(oF, vF, WF, HF)) {
          for (let FF = 0; FF < tF.length; FF += 5) this.chunks.setOverlay(tF[FF], tF[FF + 1], tF[FF + 2], tF[FF + 3], 1 === tF[FF + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(FF, jF) {
        return this.deps.particles.create(FF, jF)
      }
      playParticleEffect(FF) {
        this.deps.particles.playEffect(FF)
      }
      burstParticlePreset(FF, jF, pF) {
        this.deps.particles.burstPreset(FF, jF, pF)
      }
      createGameMesh(FF, jF, pF) {
        const HF = ++this.meshKeys,
          oF = this.deps.cmd();
        if (!oF) return HF;
        const {
          look: vF,
          colour: WF
        } = function(FF) {
          switch (FF.kind) {
            case void 0:
            case "flatEmissive":
              return FF.onTop ? {
                look: lF.ic.FlatOnTop,
                colour: [...FF.rgb, FF.alpha]
              } : FF.opaque ? {
                look: lF.ic.FlatOpaque,
                colour: [...FF.rgb, 1]
              } : {
                look: lF.ic.Flat,
                colour: [...FF.rgb, FF.alpha]
              };
            case "chevronPath":
              return {
                look: lF.ic.Chevrons, colour: [...(0, yj.b)(FF.colour), FF.alpha]
              };
            case "furnaceFire":
              return {
                look: lF.ic.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(jF), tF = Math.floor(FF.positions.length / 3), KF = function(FF, jF) {
          const pF = Math.floor(FF.positions.length / 3),
            HF = FF.indices.length,
            oF = pF * (jF ? 5 : 3),
            vF = new Uint8Array(4 * (oF + HF)),
            WF = new DataView(vF.buffer);
          for (let zF = 0; zF < 3 * pF; zF++) WF.setFloat32(4 * zF, FF.positions[zF], !0);
          if (jF) {
            var tF;
            const jF = null !== (tF = FF.uvs) && void 0 !== tF ? tF : [];
            for (let FF = 0; FF < 2 * pF; FF++) {
              var KF;
              WF.setFloat32(4 * (3 * pF + FF), null !== (KF = jF[FF]) && void 0 !== KF ? KF : 0, !0)
            }
          }
          for (let zF = 0; zF < HF; zF++) WF.setUint32(4 * (oF + zF), FF.indices[zF], !0);
          return vF
        }(FF, (0, qj.i)(jF));
        return (0, lF.Ue)(oF, 0, HF, vF, WF, pF, tF, FF.indices.length, KF) && this.liveMeshes.add(HF), HF
      }
      setGameMesh(FF, jF) {
        var pF;
        const HF = this.deps.cmd();
        if (!HF) return;
        let oF = 0;
        jF.anchor && (oF |= lF.kc.Anchor, Zp[0] = jF.anchor[0], Zp[1] = jF.anchor[1], Zp[2] = jF.anchor[2]), void 0 !== jF.visible && (oF |= lF.kc.Visible), jF.uvOffset && (oF |= lF.kc.UvOffset, yp[0] = jF.uvOffset[0], yp[1] = jF.uvOffset[1]);
        const vF = null !== (pF = jF.visibility) && void 0 !== pF ? pF : 1;
        void 0 !== jF.visibility && (oF |= lF.kc.Visibility), jF.scale && (oF |= lF.kc.Scale, Jp[0] = jF.scale[0], Jp[1] = jF.scale[1], Jp[2] = jF.scale[2]), 0 !== oF && (0, lF.$e)(HF, 0, FF, oF, jF.visible ? 1 : 0, Zp, yp, vF, Jp)
      }
      disposeGameMesh(FF) {
        const jF = this.deps.cmd();
        jF && !(0, lF.Xe)(jF, 0, FF) || this.liveMeshes.delete(FF)
      }
      hasPackModel(FF) {
        var jF, pF, HF;
        return null !== (jF = null === (pF = (HF = this.deps).hasPackModel) || void 0 === pF ? void 0 : pF.call(HF, FF)) && void 0 !== jF && jF
      }
      disposeGameOutput() {
        const FF = FF => {
          try {
            FF()
          } catch (jF) {
            console.error("Error freeing client game output", jF)
          }
        };
        for (const jF of [...this.liveMeshes]) FF((() => {
          this.disposeGameMesh(jF)
        }));
        for (const jF of [...this.livePools]) FF((() => {
          jF.dispose()
        }));
        FF((() => {
          this.mobModels.disposeAll()
        })), FF((() => {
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
      createInstancePool(FF, jF) {
        const pF = this.tables.idOf(FF.item);
        if (void 0 === pF) return null;
        const HF = new Nj(++this.poolKeys, {
          item: pF,
          scale: FF.scale,
          yaw: FF.yaw
        }, jF, this.poolHost);
        return this.livePools.add(HF), HF
      }
      createMobModel(FF, jF) {
        return this.mobModels.create(FF, jF)
      }
      createCosmeticModel(FF, jF) {
        return this.mobModels.createCosmetic(FF, jF)
      }
      setRouteChevrons(FF) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !FF || 0 === FF.cells.length) return;
        const jF = `${FF.colour} ${FF.alpha}`;
        jF !== this.routeLook && (this.routeLook = jF, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(FF) {
          const [jF, pF, HF] = FF[0].pos, oF = [], vF = [], WF = [];
          return FF.forEach(((FF, tF) => {
            let {
              pos: KF,
              way: [zF, CF]
            } = FF;
            const qF = KF[0] - jF + .5,
              gF = KF[1] - pF + .04,
              iF = KF[2] - HF + .5,
              [lF, sF] = [.35 * -CF, .35 * zF],
              [ZF, yF] = [tF * Rp, (tF + 1) * Rp],
              JF = oF.length / 3;
            oF.push(qF - .5 * zF + lF, gF, iF - .5 * CF + sF), oF.push(qF - .5 * zF - lF, gF, iF - .5 * CF - sF), oF.push(qF + .5 * zF + lF, gF, iF + .5 * CF + sF), oF.push(qF + .5 * zF - lF, gF, iF + .5 * CF - sF), vF.push(0, ZF, 1, ZF, 0, yF, 1, yF), WF.push(JF, JF + 1, JF + 2, JF + 1, JF + 3, JF + 2)
          })), {
            positions: oF,
            uvs: vF,
            indices: WF
          }
        }(FF.cells), {
          kind: "chevronPath",
          colour: FF.colour,
          alpha: FF.alpha
        }, FF.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(FF) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(FF, 250) / 1e3 * 1.2 * Rp) % 1, this.setRouteSlide())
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
        const jF = this.deps.cmd();
        if (!jF) return FF.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let pF = 0;
        for (; pF < FF.length && (0, lF.gf)(jF, 0, FF[pF]);) pF++;
        FF.splice(0, pF);
        const HF = this.pendingStyle;
        if (void 0 !== HF) {
          (HF ? (0, lF.bg)(jF, 0, HF.width, HF.alpha, 1, HF.endAtSolidFace ? 1 : 0) : (0, lF.bg)(jF, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const oF = this.pendingFar;
        void 0 !== oF && (0, lF.Yf)(jF, 0, null !== oF && void 0 !== oF ? oF : 0, null === oF ? 1 : 0) && (this.pendingFar = void 0);
        const vF = this.pendingTurn;
        void 0 !== vF && (0, lF.Ee)(jF, 0, vF.direction, vF.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(FF, jF) {
        const pF = this.deps.cmd(),
          HF = bp(FF);
        pF && HF !== lF.kd && (0, lF.lg)(pF, 0, HF, jF)
      }
      setFacingTolerance(FF, jF) {
        const pF = this.deps.cmd(),
          HF = bp(FF);
        pF && HF !== lF.kd && Op(pF, HF, jF)
      }
      forEachEntity(FF) {
        const {
          api: jF
        } = this;
        for (let pF = 0; pF < jF.idStr.length; pF++) {
          const HF = jF.idStr[pF];
          null === HF || hF(jF.kinds[pF]) || FF(HF)
        }
      }
      getEntityInfo(FF) {
        return this.deps.entityInfo.get(FF)
      }
      isEntityInteractable(FF) {
        const jF = bp(FF);
        return jF !== lF.kd && 1 === this.api.queries.entityInteractable(jF)
      }
      isLocalPlayer(FF) {
        return this.isLocal(FF)
      }
      getLineOwner(FF) {
        var jF;
        const pF = null === (jF = this.deps.entityInfo.get(FF)) || void 0 === jF ? void 0 : jF.meshOpts;
        if (!pF) return null;
        try {
          const {
            lineToEId: FF
          } = JSON.parse(pF);
          return null !== FF && void 0 !== FF ? FF : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const FF = this.api.apiView;
        return lp[0] = lF.v.eye(FF, 0, 0), lp[1] = lF.v.eye(FF, 0, 1), lp[2] = lF.v.eye(FF, 0, 2), lp
      }
      getCameraFar() {
        return lF.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(FF) {
        null !== FF && (this.farSet = !0), this.pendingFar = FF, this.flushOwed()
      }
      turnCamera(FF, jF) {
        this.writeTurn({
          direction: [FF[0], FF[1], FF[2]],
          ms: jF
        })
      }
      writeTurn(FF) {
        const jF = this.deps.cmd();
        this.pendingTurn = jF && !(0, lF.Ee)(jF, 0, FF.direction, FF.ms) ? FF : void 0
      }
      clearPickupDelay(FF) {
        const jF = this.deps.cmd(),
          pF = bp(FF);
        jF && pF !== lF.kd && (0, lF.Fe)(jF, 0, pF)
      }
      sendChat(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const pF = this.deps.sendCmd();
        return null !== pF && Kp(pF, 0, zp.e.Chat, (0, nF.g)((0, zp.q)({
          fW: FF,
          aW: jF
        })))
      }
      sendCommand(FF) {
        FF.length <= 119 && this.sendChat(`/${FF}`)
      }
      predictedCells(FF, jF, pF, HF) {
        const oF = this.chunks,
          vF = [],
          WF = (FF, jF, pF, HF, oF) => {
            vF.push(FF, jF, pF, HF, this.tables.blockRootId(oF) === this.tables.blockRootId(HF) ? 0 : 1)
          },
          tF = oF.Qt(FF, jF, pF),
          KF = hp(tF);
        if (KF) {
          const [HF, vF, zF] = [FF - KF.x, jF - KF.y, pF - KF.z], CF = Dp[oF.Qt(HF, vF, zF)], qF = null === CF || void 0 === CF ? void 0 : CF.positions.some((FF => FF.id === tF && FF.x === KF.x && FF.y === KF.y && FF.z === KF.z));
          for (const FF of (qF && CF ? CF : KF.main).positions) oF.Qt(HF + FF.x, vF + FF.y, zF + FF.z) === FF.id && WF(HF + FF.x, vF + FF.y, zF + FF.z, 0, FF.id)
        }
        const zF = hp(HF);
        if (zF)
          for (const qF of zF.main.positions) {
            const [HF, vF, tF] = [FF + qF.x - zF.x, jF + qF.y - zF.y, pF + qF.z - zF.z];
            WF(HF, vF, tF, qF.id, oF.Qt(HF, vF, tF))
          } else WF(FF, jF, pF, HF, tF);
        const CF = this.tables;
        if ((0 !== CF.attachedTopOf(tF) || 0 !== CF.attachedTopOf(HF)) && oF.isLoaded(FF, jF + 1, pF)) {
          let KF = oF.Qt(FF, jF + 1, pF);
          for (let HF = 0; HF < vF.length; HF += 5) vF[HF] === FF && vF[HF + 1] === jF + 1 && vF[HF + 2] === pF && (KF = vF[HF + 3]);
          const zF = this.attachedTopWrite(tF, HF, KF);
          void 0 !== zF && WF(FF, jF + 1, pF, zF, KF)
        }
        return vF
      }
      attachedTopWrite(FF, jF, pF) {
        const HF = this.tables,
          oF = HF.attachedTopOf(FF),
          vF = HF.attachedTopOf(jF),
          WF = 0 !== oF && 0 !== pF && HF.blockRootId(pF) === HF.blockRootId(oF);
        return 0 !== oF && 0 !== vF && HF.blockRootId(FF) === HF.blockRootId(jF) ? WF && pF !== vF ? vF : void 0 : 0 === vF || !WF && 0 !== pF ? WF ? 0 : void 0 : vF
      }
    }
    const Xp = lF.xc + lF.zc * lF.Ic.BYTES,
      Qp = 2147483647,
      mp = new TextDecoder,
      Ip = new TextEncoder,
      Mp = Object.freeze({
        Et: 0,
        ZW: null,
        amountAddedToSlot: 0
      }),
      Tp = new Proxy({}, {
        get: () => () => lF.vd
      });

    function Lp(FF) {
      return Number.isInteger(FF) && FF >= 0 && FF <= 65535
    }

    function xp(FF) {
      return Number.isInteger(FF) && FF >= 0 && FF <= 4294967295
    }
    class fp {
      constructor(FF) {
        this.deps = FF, this.SH = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(lF.zc), this.ids = new Uint16Array(lF.zc), this.amounts = new Uint16Array(lF.zc), this.attrRead = new Float64Array(lF.zc).fill(-1), this.stale = new Uint16Array(lF.zc), this.staleVersion = new Uint32Array(lF.zc), this.instances = new Uint32Array(lF.zc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var jF;
        return Number.isInteger(FF) && FF >= 0 && FF < this.len && 0 !== this.ids[FF] && null !== (jF = this.facades[FF]) && void 0 !== jF ? jF : null
      }
      dz() {
        return this.slot(this.selected)
      }
      playerItems() {
        const FF = [];
        for (let jF = 0; jF < Math.min(lF.Id, this.len); jF++) FF.push(this.slot(jF));
        return FF
      }
      freeSlots() {
        let FF = 0;
        for (let jF = 0; jF < Math.min(lF.Id - lF.j, this.len); jF++) 0 === this.ids[jF] && FF++;
        return FF
      }
      amountOf(FF) {
        let jF = 0;
        for (let HF = 0; HF < Math.min(lF.Id, this.len); HF++) {
          const oF = this.slot(HF);
          var pF;
          if ((null === oF || void 0 === oF ? void 0 : oF.name) === FF) jF += null !== (pF = oF.amount) && void 0 !== pF ? pF : 1
        }
        return jF
      }
      instance(FF) {
        var jF;
        return null !== (jF = this.instances[FF]) && void 0 !== jF ? jF : 0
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
          for (const pF of [...this.listeners]) try {
            pF()
          } catch (jF) {
            FF(jF)
          }
        }
      }
      chestOpened(FF, jF, pF) {
        this.SH[0] = FF, this.SH[1] = jF, this.SH[2] = pF, this.version++
      }
      refresh() {
        const FF = this.deps.api.apiView,
          jF = lF.v.inventoryViewPtr(FF, 0),
          pF = lF.v.inventoryVersion(FF, 0),
          HF = lF.v.selectedSlot(FF, 0);
        HF !== this.selected && (this.selected = HF, this.version++);
        const oF = lF.v.slotIcon(FF, 0);
        if (oF !== this.slotIconId && (this.slotIconId = oF, this.iconChanged = !0), jF === this.viewPtr && pF === this.viewVersion) return;
        this.viewPtr = jF, this.viewVersion = pF;
        const vF = this.deps.api.memoryData(jF, Xp, 4, "the inventory view"),
          WF = vF ? Math.min(vF.getUint32(0, !0), lF.zc) : 0;
        WF !== this.len && (this.len = WF, this.version++);
        let tF = 0;
        for (let KF = 0; KF < lF.zc; KF++) {
          const FF = lF.xc + KF * lF.Ic.BYTES,
            jF = null !== vF && KF < WF ? lF.Ic.item(vF, FF) : 0;
          if (0 === jF || null === vF) {
            0 !== this.ids[KF] && (this.ids[KF] = 0, this.attrRead[KF] = -1, this.instances[KF]++, this.version++);
            continue
          }
          const pF = lF.Ic.amount(vF, FF),
            HF = lF.Ic.attrVersion(vF, FF);
          jF === this.ids[KF] && pF === this.amounts[KF] || this.fill(KF, jF, pF), HF !== this.attrRead[KF] && (this.stale[tF] = KF, this.staleVersion[tF] = HF, tF++)
        }
        tF > 0 && this.fetchAttributes(tF)
      }
      fill(FF, jF, pF) {
        const {
          tables: HF
        } = this.deps, oF = jF !== this.ids[FF];
        let vF = this.facades[FF];
        vF || (vF = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[FF] = vF), oF && (vF.name = HF.nameOfId(jF), vF.typeObj = HF.itemType(jF), vF.attributes = {
          customAttributes: {}
        }, this.attrRead[FF] = -1, this.instances[FF]++), vF.amount = 0 === pF ? null : pF, this.ids[FF] = jF, this.amounts[FF] = pF, this.version++
      }
      fetchAttributes(FF) {
        const {
          api: jF,
          onError: pF
        } = this.deps, HF = jF.memoryView(Uint16Array, jF.scratch(), FF, "item_attributes_batch's slots");
        if (!HF) return void this.markRead(FF);
        HF.set(this.stale.subarray(0, FF));
        const oF = jF.queries.itemAttributesBatch(FF),
          vF = 4294967295 === oF ? null : jF.memoryData(jF.scratch(), oF, 4, "item_attributes_batch's answer");
        if (!vF) return void this.markRead(FF);
        const WF = new Uint8Array(vF.buffer, vF.byteOffset, oF);
        for (let KF = 0; KF + 8 <= oF;) {
          const FF = vF.getUint16(KF, !0),
            jF = vF.getUint32(KF + 4, !0),
            HF = WF.subarray(KF + 8, KF + 8 + jF);
          KF += 8 + (0, gF.Be)(jF);
          const oF = this.facades[FF];
          if (oF && 0 !== this.ids[FF] && 0 !== jF) {
            try {
              oF.attributes = JSON.parse(mp.decode(HF))
            } catch (tF) {
              pF(tF)
            }
            this.version++
          }
        }
        this.markRead(FF)
      }
      markRead(FF) {
        for (let jF = 0; jF < FF; jF++) this.attrRead[this.stale[jF]] = this.staleVersion[jF]
      }
      swap(FF, jF) {
        return Lp(FF) && Lp(jF) && this.settle(this.queries().invSwap(FF, jF))
      }
      move(FF, jF, pF) {
        return Lp(FF) && Lp(jF) && xp(pF) && this.settle(this.queries().invMove(FF, jF, pF))
      }
      quickMove(FF, jF, pF, HF) {
        var oF, vF;
        if (!Lp(FF) || !Lp(jF) || !Lp(pF) || null !== HF && !xp(HF)) return null;
        const WF = this.queries().invQuickMove(FF, jF, pF, null === HF ? -1 : Math.min(HF, Qp)),
          tF = WF === lF.vd ? lF.Xb : null !== (oF = null === (vF = this.extras()) || void 0 === vF ? void 0 : vF[1]) && void 0 !== oF ? oF : lF.Xb;
        return this.settle(WF), tF === lF.Xb ? null : tF
      }
      remove(FF, jF, pF) {
        return Lp(FF) && xp(jF) && this.settle(this.queries().invRemove(FF, jF, pF ? 1 : 0))
      }
      selectSlot(FF) {
        return Lp(FF) && this.settle(this.queries().selectSlot(FF))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(FF, jF, pF) {
        if (!Lp(FF) || !Number.isInteger(jF)) return !1;
        const [HF, oF, vF] = pF;
        return this.settle(this.queries().invEnchant(FF, jF, Math.floor(HF), Math.floor(oF), Math.floor(vF)))
      }
      craft(FF, jF, pF) {
        let HF;
        try {
          HF = this.deps.tables.getItemId(FF)
        } catch {
          return Mp
        }
        if (!Lp(jF) || null !== pF && (Number.isNaN(pF) || pF < 0)) return Mp;
        const oF = null === pF || pF > Qp ? -1 : Math.floor(pF),
          vF = this.queries().craft(HF, jF, oF);
        let WF = Mp;
        const tF = vF === lF.vd ? null : this.extras();
        if (tF) {
          const [FF, jF, pF] = tF;
          WF = {
            Et: FF,
            ZW: jF === lF.Xb ? null : jF,
            amountAddedToSlot: pF
          }
        }
        return this.settle(vF), WF
      }
      salvage(FF, jF, pF) {
        let HF;
        try {
          HF = this.deps.tables.getItemId(jF)
        } catch {
          return !1
        }
        return Lp(FF) && Number.isInteger(pF) && this.settle(this.queries().salvage(FF, HF, Math.max(Math.min(pF, Qp), -Qp)))
      }
      craftingView(FF, jF, pF) {
        var HF;
        if (this.stopped) return null;
        const {
          api: oF,
          onError: vF
        } = this.deps, WF = FF ? Ip.encode(FF) : null;
        if (null !== WF) {
          if (WF.length > 1024) return vF(new Error(`The crafting station ${FF}'s name is over 1024 bytes`)), null;
          const jF = oF.memoryView(Uint8Array, oF.scratch(), WF.length, "crafting_view's station");
          if (!jF) return null;
          jF.set(WF)
        }
        const tF = Lp(jF) && Lp(pF),
          KF = oF.queries.craftingView(null !== (HF = null === WF || void 0 === WF ? void 0 : WF.length) && void 0 !== HF ? HF : 0, tF ? jF : 0, tF ? pF : 0);
        return KF < lF.tb.BYTES ? (oF.reportCorruption(`crafting_view's answer of ${KF} bytes`), null) : oF.memoryData(oF.scratch(), KF, 1, "crafting_view's answer")
      }
      queries() {
        var FF, jF;
        return !1 === (null === (FF = (jF = this.deps).beforeOp) || void 0 === FF ? void 0 : FF.call(jF)) ? (this.stopped = !0, Tp) : this.deps.api.queries
      }
      extras() {
        const {
          api: FF
        } = this.deps;
        return FF.memoryView(Uint32Array, FF.scratch(), 3, "a sync query's extra words")
      }
      settle(FF) {
        if (FF === lF.sd)(0, tp.e)();
        else if (FF !== lF.vd) {
          const jF = this.deps.cmd();
          jF && function(FF, jF, pF) {
            return (0, tp.e)(), (0, lF.Ag)(FF, jF, pF)
          }(jF, 0, FF) || this.deps.onError(new Error(`Sync op ${FF}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), FF !== lF.vd
      }
    }
    const ap = 1 / .6,
      Vp = [0, 1, 0],
      Ep = [0, 0, 0],
      dp = new Uint8Array(0),
      np = 1.2 * Jj.i.yy,
      Bp = new TextEncoder,
      Ap = [0, 0, 0],
      Up = [0, 0, 0],
      ep = new Map;

    function Gp(FF) {
      let jF = ep.get(FF);
      return jF || (ep.size >= 64 && ep.clear(), jF = Bp.encode(`{"emitRate":${FF}}`), ep.set(FF, jF)), jF
    }

    function Sp(FF) {
      return Number.isFinite(FF) && FF > 0 ? FF : 0
    }

    function wp(FF, jF) {
      for (let pF = 0; pF < 3; pF++) {
        const HF = Math.abs(jF[pF]);
        Ap[pF] = FF[pF] - HF, Up[pF] = 2 * HF
      }
      return Number.isFinite(Ap[0] + Ap[1] + Ap[2] + Up[0] + Up[1] + Up[2])
    }

    function cp(FF, jF) {
      return "pos1" === FF || "pos2" === FF ? void 0 : jF
    }

    function rp(FF, jF, pF) {
      return FF.length > lF.Td.MaxOpts ? (pF(new Error(`${jF}'s particle opts are over ${lF.Td.MaxOpts} bytes of JSON`)), null) : FF
    }
    const kp = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class Pp {
      constructor(FF) {
        this.deps = FF, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(FF, jF) {
        var pF;
        const HF = this.sink(),
          oF = null !== (pF = jF.half) && void 0 !== pF ? pF : Ep;
        if (!HF || this.live >= lF.Td.MaxLiveKeys || this.nextKey > lF.Td.MaxKey || !wp(jF.pos, oF)) return kp;
        const vF = this.nextKey,
          WF = rp(function(FF) {
            var jF, pF, HF;
            const oF = JSON.stringify({
              texture: "string" === typeof FF.texture ? FF.texture : "smokePuff",
              Nq: FF.Nq,
              minLifeTime: FF.minLifeTime,
              maxLifeTime: FF.maxLifeTime,
              minSize: FF.minSize,
              maxSize: FF.maxSize,
              minEmitPower: FF.minEmitPower,
              maxEmitPower: FF.maxEmitPower,
              emitRate: Sp(FF.emitRate),
              gravity: null !== (jF = FF.gravity) && void 0 !== jF ? jF : Ep,
              dir1: null !== (pF = FF.dir1) && void 0 !== pF ? pF : Vp,
              dir2: null !== (HF = FF.dir2) && void 0 !== HF ? HF : Vp,
              colorGradients: FF.colorGradients,
              blendMode: FF.blendMode
            });
            return Bp.encode(oF)
          }(FF), "createParticles", this.deps.onError);
        return WF && (0, lF.zf)(HF, 0, vF, 0, lF.Td.PresetNone, 0, Ap, Up, WF) ? (this.nextKey++, this.live++, this.started = !0, new Np(this, this.session, vF, FF, oF)) : kp
      }
      playEffect(FF) {
        const jF = this.sink(),
          {
            pos1: pF,
            pos2: HF
          } = FF;
        if (!jF || !pF || !HF) return;
        for (let vF = 0; vF < 3; vF++) Ap[vF] = Math.min(pF[vF], HF[vF]), Up[vF] = Math.abs(HF[vF] - pF[vF]);
        if (!Number.isFinite(Ap[0] + Ap[1] + Ap[2] + Up[0] + Up[1] + Up[2])) return;
        const oF = rp(Bp.encode(JSON.stringify(FF, cp)), "playParticleEffect", this.deps.onError);
        oF && (0, lF.vf)(jF, 0, 0, lF.Td.PresetNone, lF.Td.HasBox, 0, Ap, Up, oF)
      }
      burstPreset(FF, jF, pF) {
        const HF = this.sink(),
          oF = Math.min(Math.floor(pF), lF.Td.MaxBurst);
        if (!HF || !Object.hasOwn(lF.lc, FF) || !(oF > 0)) return;
        const vF = np;
        for (let WF = 0; WF < 3; WF++) Ap[WF] = jF[WF] - vF / 2, Up[WF] = vF;
        Number.isFinite(Ap[0] + Ap[1] + Ap[2]) && (0, lF.vf)(HF, 0, 0, lF.lc[FF], lF.Td.HasBox, oF, Ap, Up, dp)
      }
      sessionEnded() {
        this.session++;
        const FF = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !FF || (0, lF.Af)(FF, 0)
      }
      sinkFor(FF) {
        return FF === this.session ? this.deps.cmd() : null
      }
      stop(FF, jF) {
        const pF = this.sinkFor(FF);
        pF && (0, lF.Cf)(pF, 0, jF) && this.live--
      }
    }
    class Np {
      constructor(FF, jF, pF, HF, oF) {
        this.owner = FF, this.session = jF, this.key = pF, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(oF[0]), Math.abs(oF[1]), Math.abs(oF[2])], this.rate = Sp(HF.emitRate), this.emitted = this.rate > 0;
        const vF = HF.maxLifeTime * ap * 1e3 + 250;
        this.stopDelayMs = vF >= 0 ? Math.min(vF, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(FF, jF) {
        const pF = this.sink();
        if (pF) {
          if (jF)
            for (let FF = 0; FF < 3; FF++) this.half[FF] = Math.abs(jF[FF]);
          wp(FF, this.half) && (0, lF.Ef)(pF, 0, this.key, lF.Td.HasBox, Ap, Up, dp)
        }
      }
      setEmitRate(FF) {
        const jF = this.sink(),
          pF = Sp(FF);
        jF && pF !== this.rate && (0, lF.Ef)(jF, 0, this.key, 0, Ep, Ep, Gp(pF)) && (this.rate = pF, this.emitted ||= pF > 0)
      }
      emit(FF) {
        const jF = this.sink(),
          pF = Math.min(Math.floor(FF), lF.Td.MaxBurst);
        jF && pF > 0 && (0, lF.vf)(jF, 0, this.key, lF.Td.PresetNone, 0, pF, Ep, Ep, dp) && (this.emitted = !0)
      }
      emitPoints(FF, jF, pF) {
        const HF = this.sink(),
          oF = Math.min(Math.floor(pF), lF.Td.MaxPoints, Math.floor(jF.length / 4));
        if (!HF || !(oF > 0) || !Number.isFinite(FF[0] + FF[1] + FF[2])) return;
        const vF = new Uint8Array(jF.buffer, jF.byteOffset, oF * lF.Td.PointBytes);
        (0, lF.xf)(HF, 0, this.key, oF, FF, vF) && (this.emitted = !0)
      }
      setDirections(FF, jF) {
        const pF = this.sink();
        if (!pF || !Number.isFinite(FF[0] + FF[1] + FF[2] + jF[0] + jF[1] + jF[2])) return;
        const HF = Bp.encode(JSON.stringify({
          dir1: [FF[0], FF[1], FF[2]],
          dir2: [jF[0], jF[1], jF[2]]
        }));
        (0, lF.Ef)(pF, 0, this.key, 0, Ep, Ep, HF)
      }
      stop() {
        const FF = this.sink();
        this.stopped = !0, FF && (this.emitted ? (this.rate > 0 && (0, lF.Ef)(FF, 0, this.key, 0, Ep, Ep, Gp(0)), setTimeout((() => {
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
    const FH = Fp.o,
      jH = new TextDecoder;

    function pH(FF, jF) {
      const {
        serverIds: pF,
        kinds: HF
      } = FF;
      let oF = 0;
      for (let vF = 0; vF < pF.length; vF++) {
        const FF = pF[vF];
        if (FF !== lF.kd && !hF(HF[vF])) {
          if (oF === jF.length) {
            const FF = new Int32Array(Math.max(64, 2 * oF));
            FF.set(jF), jF = FF
          }
          jF[oF++] = FF
        }
      }
      return {
        ids: jF,
        count: oF
      }
    }

    function HH(FF, jF) {
      return FF.length >= jF ? FF : new Int32Array(Math.max(jF, 2 * FF.length))
    }

    function oH(FF, jF, pF, HF) {
      for (let oF = 0; oF < pF; oF += 4096) {
        const vF = Math.min(4096, pF - oF),
          WF = FF.memoryView(Int32Array, FF.scratch(), vF, "entity_info_batch's ids");
        if (!WF) return !1;
        WF.set(jF.subarray(oF, oF + vF));
        const tF = FF.queries.entityInfoBatch(vF),
          KF = 4294967295 === tF ? null : FF.memoryData(FF.scratch(), tF, 4, "entity_info_batch's records");
        if (!KF) return !1;
        for (let FF = 0; FF + lF.bc.BYTES <= tF;) {
          const jF = lF.bc.len(KF, FF);
          HF(lF.bc.serverId(KF, FF), vH(KF, FF, jF)), FF += lF.bc.BYTES + (0, gF.Be)(jF)
        }
      }
      return !0
    }

    function vH(FF, jF, pF) {
      var HF, oF, vF;
      const WF = lF.bc.kind(FF, jF),
        tF = 0 === WF ? null : bF(WF);
      if (null === tF) return null;
      const KF = lF.bc.variation(FF, jF),
        zF = lF.bc.pose(FF, jF),
        CF = lF.bc.meta(FF, jF),
        qF = lF.bc.mesh(FF, jF),
        gF = 0 !== (lF.bc.flags(FF, jF) & lF.ac.HasOpts),
        iF = FH[tF];
      return Object.freeze({
        type: tF,
        variation: KF === lF.rd ? void 0 : null !== (HF = null !== (oF = null === iF || void 0 === iF ? void 0 : iF[KF]) && void 0 !== oF ? oF : null === iF || void 0 === iF ? void 0 : iF[0]) && void 0 !== HF ? HF : "default",
        pose: zF === lF.vc ? void 0 : null !== (vF = lF.Qb[zF]) && void 0 !== vF ? vF : lF.Qb[0],
        metaInfo: CF === lF.vc ? void 0 : lF.ad[CF],
        meshKind: qF === lF.vc ? void 0 : lF._c[qF],
        meshOpts: gF ? jH.decode(new Uint8Array(FF.buffer, FF.byteOffset + jF + lF.bc.BYTES, pF)) : void 0
      })
    }
    const WH = 1,
      tH = 2;
    class KH {
      constructor(FF) {
        this.deps = FF, this.wanted = 0, this.dz = !1, this.refused = !1
      }
      get on() {
        return this.dz
      }
      want(FF, jF) {
        this.wanted = jF ? this.wanted | FF : this.wanted & ~FF;
        const pF = 0 !== this.wanted;
        if (pF === this.dz) return;
        const HF = this.deps.cmd();
        null !== HF ? (0, lF.Eg)(HF, 0, pF ? 1 : 0) ? (this.dz = pF, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.dz = !1
      }
    }
    class zH {
      constructor(FF) {
        this.deps = FF, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(FF) {
        var jF;
        return this.complete || this.fill(), null !== (jF = this.entries.get("string" === typeof FF ? FF : String(FF))) && void 0 !== jF ? jF : null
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
            api: jF
          } = this.deps;
          let pF = 0;
          const HF = this.ids = HH(this.ids, FF);
          for (let oF = 0; oF < FF; oF++) {
            const FF = this.pending[oF],
              vF = jF.indexById.get(FF);
            void 0 === vF || hF(jF.kinds[vF]) ? this.entries.delete(String(FF)) : HF[pF++] = FF
          }
          pF > 0 && !this.batch(HF, pF) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(WH, !1)
      }
      fill() {
        const {
          api: FF
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: FF
          } = this.deps, jF = FF.on;
          FF.want(WH, !0), !jF && FF.on && (this.refill = this.midFrame)
        }
        const {
          ids: jF,
          count: pF
        } = pH(FF, this.ids);
        this.ids = jF, pF > 0 && !this.batch(jF, pF) && (this.refill = !0)
      }
      batch(FF, jF) {
        return oH(this.deps.api, FF, jF, ((FF, jF) => {
          null === jF ? this.entries.delete(String(FF)) : this.entries.set(String(FF), jF)
        }))
      }
    }
    var CH = pF(6070);

    function qH(FF) {
      if ("message" !== FF.type || FF.fW !== CH.mc.NewClientOptions || FF.payloadKind !== gF.oc.Msgpack) return null;
      const jF = (0, nF.d)(FF.payload);
      if (null === jF || "object" !== typeof jF || Array.isArray(jF)) throw new Error("NewClientOptions whose body isn't an object of options");
      return jF
    }
    var gH = pF(1371),
      iH = pF(39031);

    function lH(FF, jF, pF, HF, oF, vF, tF) {
      var KF, zF, CF;
      switch (FF) {
        case lF.pe.ToggleMenu: {
          const FF = lF.N[jF];
          WF.l.Hq("toggleMenu", void 0 === FF ? "inventory" : `inventory|${FF}`);
          break
        }
        case lF.pe.EditBoard:
          WF.l.Hq("EditBoard", {
            pos: 0 === jF ? null : pF
          });
          break;
        case lF.pe.EditCodeBlock:
        case lF.pe.ViewCodeBlock:
          WF.l.Hq("EditCodeBlock", {
            pos: pF,
            canChangePos: FF === lF.pe.EditCodeBlock
          });
          break;
        case lF.pe.EditCustomLobbyBlock:
          WF.l.Hq("EditCustomLobbyBlock", {
            pos: pF
          });
          break;
        case lF.pe.OpenIronChest:
          WF.l.Hq("OpenIronChest", {
            pos: pF
          });
          break;
        case lF.pe.EditNameTag:
          WF.l.Hq("EditNameTag", null !== (KF = null === (zF = oF.dz()) || void 0 === zF || null === (CF = zF.attributes.customAttributes) || void 0 === CF ? void 0 : CF.text) && void 0 !== KF ? KF : "");
          break;
        case lF.pe.EditBook: {
          var qF, gF, sF;
          const FF = null === (qF = oF.dz()) || void 0 === qF ? void 0 : qF.attributes;
          WF.l.Hq("EditBook", {
            pages: (0, gH.R)(null === FF || void 0 === FF || null === (gF = FF.customAttributes) || void 0 === gF ? void 0 : gF.pages),
            title: null !== (sF = null === FF || void 0 === FF ? void 0 : FF.customDisplayName) && void 0 !== sF ? sF : "Title",
            isPublished: !(null === FF || void 0 === FF || !FF.customDescription)
          });
          break
        }
        case lF.pe.CantChangeBlock:
          ! function(FF, jF) {
            const pF = jF.getClientOption("cantChangeError"),
              HF = jF.getClientOption(FF ? "cantBuildError" : "cantBreakError"),
              oF = FF ? pF : HF;
            (jF.getClientOption("canChange") || oF || "You cannot modify this block" !== pF) && WF.l.Hq("showBottomMessage", {
              message: HF || pF,
              type: "Error"
            })
          }(1 === jF, vF);
          break;
        case lF.pe.MiddleBarStart:
          WF.l.Hq("middleScreenBarInitiate", {
            duration: HF,
            Lp: 1 === pF[0],
            horizBarRemOffset: jF
          });
          break;
        case lF.pe.MiddleBarStop:
          WF.l.Hq("middleScreenBarRemove");
          break;
        case lF.pe.Hitmarker:
          WF.l.Hq("localGunHitmarker", {
            PF: 1 === jF
          });
          break;
        case lF.pe.ShotsLeft:
          WF.l.Hq("localPlayerNewShotsLeft", HF);
          break;
        case lF.pe.AimingOverlay:
          WF.l.Hq("aimingOverlay", 3 === (3 & jF) ? "sniper" : "none");
          break;
        case lF.pe.BottomMessage:
          WF.l.Hq("showBottomMessage", JSON.parse(tF()));
          break;
        case lF.pe.Crosshair:
          oF.inaccuracy = (0, BF.f)(HF), (0, iH.b)().crosshairAccuracy(oF.inaccuracy);
          break;
        case lF.pe.ChargeStage:
          break;
        case lF.pe.EmoteWheelClose:
          WF.l.Hq("requestEmoteWheelClose");
          break;
        case lF.pe.BlockMined:
          WF.l.Hq("localBlockMined");
          break;
        default:
          throw new iF.c(`UiEvent of no kind: what ${FF}`)
      }
    }
    var sH = pF(40315),
      ZH = pF(36040),
      yH = pF(2255),
      JH = pF(39103),
      RH = pF(36058),
      DH = pF(6058);
    const hH = 10,
      bH = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      OH = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      YH = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function XH(FF, jF) {
      let pF, HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vF = () => (pF = (0, yH.k)(pF, jF()), pF);
      return {
        current: vF,
        watch(jF) {
          const pF = () => {
              jF(vF())
            },
            WF = [FF.watch(pF)];
          return null !== HF && WF.push((0, yH.o)((FF => {
            FF.some(HF) && pF()
          }))), null !== oF && WF.push(oF(pF)), () => {
            for (const FF of WF) FF()
          }
        }
      }
    }

    function QH(FF) {
      return FF && {
        name: FF.name,
        amount: FF.amount,
        attributes: FF.attributes
      }
    }
    const mH = new WeakMap;

    function IH(FF) {
      let jF = mH.get(FF);
      return void 0 === jF && (jF = (0, RH.creativeItemIds)().map((jF => ({
        name: FF.nameOfId(jF),
        amount: FF.isStackableId(jF) ? 1 : null,
        attributes: (0, sH.c)("Gun" === (0, RH.itemTypeOf)(jF) ? {
          type: "Gun",
          clipSize: (0, RH.clipSizeOf)(jF)
        } : void 0)
      }))), mH.set(FF, jF)), jF
    }

    function MH(FF, jF, pF, HF) {
      const oF = jF => (FF.flush(HF), jF),
        vF = pF => {
          var HF, oF, vF, WF, tF, KF, zF;
          const CF = FF.slot(pF);
          if (!CF) return null;
          const {
            rootName: qF,
            metaStr: gF
          } = jF.getMetaInfo(CF.name);
          return {
            name: CF.name,
            amount: CF.amount,
            attributes: CF.attributes,
            instance: FF.instance(pF),
            displayName: null !== (HF = CF.attributes.customDisplayName) && void 0 !== HF ? HF : jF.getDisplayName(qF),
            requiresAmmo: "RequiresAmmo" === gF,
            clipSize: null !== (oF = null !== (vF = null === (WF = CF.attributes.customAttributes) || void 0 === WF || null === (tF = WF.gunStats) || void 0 === tF ? void 0 : tF.clipSize) && void 0 !== vF ? vF : null === (KF = jF.getGunStats(qF)) || void 0 === KF ? void 0 : KF.clipSize) && void 0 !== oF ? oF : null === (zF = CF.typeObj) || void 0 === zF ? void 0 : zF.clipSize
          }
        },
        tF = function(FF, jF) {
          let pF = null,
            HF = {
              focus: null,
              recipes: [],
              detail: null
            },
            oF = -1;
          const vF = new Set;
          return {
            read() {
              var vF, WF;
              if (null === pF) return null !== HF.focus && (HF = {
                ...HF,
                focus: null
              }), HF;
              if (HF.focus === pF && oF === FF.changes) return HF;
              if (oF = FF.changes, 0 === FF.length) return HF = {
                focus: pF,
                recipes: [],
                detail: null
              }, HF;
              let tF = 0;
              if (null !== pF.recipe) try {
                tF = jF.getItemId(pF.recipe.name)
              } catch {}
              const KF = FF.craftingView(pF.station, tF, null !== (vF = null === (WF = pF.recipe) || void 0 === WF ? void 0 : WF.Vt) && void 0 !== vF ? vF : 0);
              return HF = null === KF ? {
                focus: pF,
                recipes: [],
                detail: null
              } : function(FF, jF, pF) {
                let HF = lF.tb.BYTES;
                const oF = [];
                for (let CF = lF.tb.recipes(FF, 0); CF > 0; CF--) {
                  const pF = lF.lb.flags(FF, HF),
                    vF = {
                      name: jF.nameOfId(lF.lb.item(FF, HF)),
                      Vt: lF.lb.recipe(FF, HF),
                      requires: [],
                      produces: lF.lb.produces(FF, HF),
                      haveIngredients: 0 !== (pF & lF.hb.HaveIngredients),
                      listed: 0 !== (pF & lF.hb.Listed)
                    };
                  let WF = lF.lb.requires(FF, HF);
                  for (HF += lF.lb.BYTES; WF > 0; WF--) {
                    const pF = lF.nb.items(FF, HF);
                    vF.requires.push({
                      items: xH(FF, HF + lF.nb.BYTES, pF, jF),
                      amt: lF.nb.amount(FF, HF)
                    }), HF += lF.nb.BYTES + 2 * pF
                  }
                  oF.push(vF)
                }
                const vF = lF.tb.flags(FF, 0);
                if (null === pF.recipe || 0 === (vF & lF.rb.Detail)) return {
                  focus: pF,
                  recipes: oF,
                  detail: null
                };
                const WF = {},
                  tF = {};
                for (let CF = lF.tb.ingredients(FF, 0); CF > 0; CF--) {
                  const pF = lF.gb.item(FF, HF),
                    oF = lF.gb.from(FF, HF),
                    vF = lF.gb.amount(FF, HF);
                  HF += lF.gb.BYTES;
                  const KF = oF === lF.J ? null : xH(FF, HF, oF, jF);
                  if (null !== KF && (HF += 2 * oF), 0 === pF) continue;
                  const zF = jF.nameOfId(pF);
                  WF[zF] = vF, null !== KF && (tF[zF] = KF)
                }
                const {
                  name: KF,
                  Vt: zF
                } = pF.recipe;
                return {
                  focus: pF,
                  recipes: oF,
                  detail: {
                    name: KF,
                    Vt: zF,
                    craftAllTimes: lF.tb.craftAllTimes(FF, 0),
                    roomForOne: 0 !== (vF & lF.rb.RoomForOne),
                    resultStackable: Boolean(jF.getItemStat(KF, "stackable")),
                    amounts: WF,
                    ingredientsCraftedFrom: tF
                  }
                }
              }(KF, jF, pF), HF
            },
            setFocus(FF) {
              pF = FF;
              for (const jF of [...vF]) jF()
            },
            watchFocus: FF => (vF.add(FF), () => {
              vF.delete(FF)
            })
          }
        }(FF, jF);
      return {
        states: {
          inventory: XH(FF, (() => {
            const pF = FF.length;
            if (0 === pF) return bH;
            const HF = [];
            for (let jF = 0; jF < lF.Id; jF++) HF.push(QH(FF.slot(jF)));
            const oF = FF.slotIcon,
              vF = HF[FF.selectedSlot];
            0 !== oF && vF && (HF[FF.selectedSlot] = {
              ...vF,
              icon: jF.nameOfId(oF)
            });
            const WF = !0 === jF.getClientOption("creative");
            let tF = [],
              KF = null;
            if (pF > lF.Id) {
              for (let jF = lF.Id; jF < pF; jF++) tF.push(QH(FF.slot(jF)));
              KF = {
                type: null,
                pos: [...FF.SH],
                numSlots: pF - lF.Id,
                ironChest: null
              }
            } else WF && (tF = IH(jF));
            return {
              player: HF,
              chestOrCreative: tF,
              chest: KF,
              creative: WF,
              selectedSlot: FF.selectedSlot,
              freeSlots: FF.freeSlots()
            }
          }), (0, yH.g)("creative")),
          hotbar: XH(FF, (() => {
            if (0 === FF.length) return OH;
            const jF = [];
            for (let FF = 0; FF < hH; FF++) jF.push(vF(FF));
            return {
              items: jF,
              ammo: FF.amountOf("Ammo"),
              selectedSlot: FF.selectedSlot
            }
          }), (0, yH.e)("DisplayName", "GunStats")),
          crafting: XH(FF, tF.read, null, tF.watchFocus),
          heldItemAim: XH(FF, (() => {
            var jF;
            if (!pF()) return YH;
            const HF = null === (jF = FF.dz()) || void 0 === jF ? void 0 : jF.typeObj,
              oF = "Gun" === (null === HF || void 0 === HF ? void 0 : HF.type);
            return {
              gun: oF,
              aimable: oF || !0 === (null === HF || void 0 === HF ? void 0 : HF.showsAimingUi),
              chargeName: "Chargeable" === (null === HF || void 0 === HF ? void 0 : HF.type) ? HF.name : null
            }
          }), null, (FF => function(FF, jF) {
            let pF = FF();
            return (0, DH.x)((() => {
              const HF = FF();
              HF !== pF && (pF = HF, jF(HF))
            }))
          }(pF, FF)))
        },
        events: {
          hotbarSlotRequested: (0, yH.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, yH.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, yH.b)("numkeyPressed"),
          inventoryDropRequested: (0, yH.b)("DropInvenItem"),
          chestToggled: (0, yH.b)("chestToggleFromServer"),
          chestRefreshed: (0, yH.b)("chestRefreshedFromServer", LH),
          inventorySynced: (0, yH.b)("syncedInvenFromServer", LH),
          enchantingTableOpened: (0, yH.b)("enchantingTable", (FF => {
            let {
              position: pF,
              Qt: HF
            } = FF;
            return {
              position: [...pF],
              blockName: jF.getMetaInfo(HF).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(jF) {
            FF.selectSlot(jF), FF.flush(HF)
          },
          removeInventoryItem(jF) {
            let {
              slot: pF,
              amount: HF,
              drop: vF
            } = jF;
            return oF(FF.remove(pF, HF, vF))
          },
          swapInventorySlots(jF) {
            let {
              a: pF,
              b: HF
            } = jF;
            return oF(FF.swap(pF, HF))
          },
          moveInventoryItem(jF) {
            let {
              from: pF,
              to: HF,
              amount: vF
            } = jF;
            return oF(FF.move(pF, HF, vF))
          },
          quickMoveInventoryItem(jF) {
            let {
              slot: pF,
              start: HF,
              end: vF,
              amount: WF
            } = jF;
            return oF(FF.quickMove(pF, HF, vF, WF))
          },
          closeChest() {
            FF.closeChest(), FF.flush(HF), WF.l.Hq("chestClosedByPlayer")
          },
          focusCrafting(FF) {
            tF.setFocus(FF)
          },
          craftRecipe(jF) {
            let {
              name: pF,
              Vt: HF,
              times: vF
            } = jF;
            return oF(FF.craft(pF, HF, vF))
          },
          salvageItem(jF) {
            let {
              slot: pF,
              name: HF,
              amount: vF
            } = jF;
            return oF(FF.salvage(pF, HF, vF))
          },
          enchantItem(jF) {
            let {
              slot: pF,
              level: HF,
              tablePos: oF
            } = jF;
            FF.enchant(pF, HF, oF)
          }
        },
        queries: {
          enchantingOffer(pF) {
            let {
              slot: HF,
              blockName: oF
            } = pF;
            return function(FF, jF, pF, HF) {
              const oF = FF.slot(pF);
              if (!oF || !jF.getClientOption("canCraft") || !(0, ZH.q)(HF) || (0, ZH.p)(oF.attributes)) return TH;
              const vF = (0, RH.enchantmentPerksOf)(jF.getItemId(oF.name));
              if (0 === vF.length) return TH;
              const WF = [];
              for (let tF = 0; tF < JH.i; tF++) {
                const {
                  commonProb: FF,
                  uncommonProb: jF,
                  rareProb: pF,
                  epicProb: oF,
                  legendaryProb: vF,
                  level: KF
                } = (0, ZH.f)(HF, tF);
                WF.push({
                  level: KF,
                  odds: [FF, jF, pF, oF, vF].map((FF => 100 * FF))
                })
              }
              return {
                perks: [...vF],
                options: WF
              }
            }(FF, jF, HF, oF)
          }
        }
      }
    }
    const TH = Object.freeze({
      perks: [],
      options: []
    });

    function LH() {
      return null
    }

    function xH(FF, jF, pF, HF) {
      const oF = [];
      for (let vF = 0; vF < pF; vF++) {
        const pF = FF.getUint16(jF + 2 * vF, !0);
        0 !== pF && oF.push(HF.nameOfId(pF))
      }
      return oF
    }
    class fH {
      constructor(FF) {
        this.api = FF, this.positions = new Map, this.targeted = {
          QFF: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          MZ: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(FF) {
        let jF = this.positions.get(FF);
        return jF || (this.api.checkValid(FF) || this.api.isLocal(FF) ? (jF = [NaN, NaN, NaN], this.api.readPosition(FF, jF), this.positions.set(FF, jF), jF) : null)
      }
      QpF() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [jF, pF] of this.positions) this.api.readPosition(jF, pF) || this.api.checkValid(jF) || this.api.isLocal(jF) || this.positions.delete(jF);
        const FF = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (lF.v.playerFlags(FF, 0) & lF.Vd.Breaking) && lF.v.breakingProgress(FF, 0) >= 0, this.isBreaking)
          for (let jF = 0; jF < 3; jF++) this.breaking[jF] = lF.v.breakingPos(FF, 0, jF)
      }
      refreshTarget() {
        const FF = this.api.apiView,
          jF = lF.v.targetBlockId(FF, 0);
        if (this.hasTarget = jF !== lF.nd, this.hasTarget) {
          const pF = this.targeted;
          pF.QFF = jF;
          for (let jF = 0; jF < 3; jF++) pF.position[jF] = lF.v.targetBlock(FF, 0, jF), pF.normal[jF] = lF.v.targetNormal(FF, 0, jF), pF.MZ[jF] = lF.v.targetAdjacent(FF, 0, jF)
        }
      }
      despawned(FF) {
        const jF = this.positions.get(FF);
        jF && !this.api.isLocal(FF) && (jF.fill(NaN), this.positions.delete(FF))
      }
    }
    var aH = pF(43399),
      VH = pF(43381),
      EH = pF(38699),
      dH = pF(38795);
    const nH = 1,
      BH = 2;
    class AH {
      constructor() {
        this.game = new dH.d, this.client = new dH.d, this.dz = 0, this.movesFly = null
      }
      setGame(FF) {
        if (null === FF || "object" !== typeof FF) return !1;
        const {
          key: jF,
          value: pF
        } = FF;
        return "string" === typeof jF && (this.game.setBooleanType(jF, Boolean(pF)), !0)
      }
      setClient(FF, jF) {
        this.client.setBooleanType(FF, jF)
      }
      clearGame() {
        this.game = new dH.d, this.movesFly = null
      }
      setMovesFly(FF) {
        this.movesFly = FF
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? nH : 0) | (this.client._getTotalBooleanVal() ? BH : 0)
      }
      write(FF) {
        const jF = this.perms(),
          {
            movesFly: pF
          } = this;
        if (jF === this.dz && null === pF) return !0;
        let HF = lF.cc.Keep;
        return null !== pF && (HF = pF ? lF.cc.On : lF.cc.Off), !(!FF || !(0, lF.Pe)(FF, 0, HF, jF, pF ? 1 : 0)) && (this.dz = jF, this.movesFly = null, !0)
      }
    }
    var UH = pF(43541);
    class eH {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = FF, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: tF.e,
          get y() {
            return jF()
          }
        }
      }
      get hasView() {
        const FF = this.api.apiView,
          jF = lF.v.viewProj;
        return 0 !== jF(FF, 0, 3) || 0 !== jF(FF, 0, 7) || 0 !== jF(FF, 0, 11) || 0 !== jF(FF, 0, 15)
      }
      get cameraPosition() {
        const FF = this.api.apiView,
          {
            eye: jF
          } = this;
        for (let pF = 0; pF < 3; pF++) jF[pF] = lF.v.eye(FF, 0, pF);
        return jF
      }
      get cameraDirection() {
        const FF = this.api.apiView,
          jF = lF.v.viewProj,
          pF = jF(FF, 0, 3),
          HF = jF(FF, 0, 7),
          oF = jF(FF, 0, 11),
          vF = Math.hypot(pF, HF, oF),
          {
            forward: WF
          } = this;
        return vF > 0 && (WF[0] = pF / vF, WF[1] = HF / vF, WF[2] = oF / vF), WF
      }
      get cameraHeading() {
        return lF.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return lF.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return lF.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return lF.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(FF) {
        return this.screenPos(FF, !0)
      }
      screenPos(FF, jF) {
        this.clip(FF, jF);
        const {
          clipX: pF,
          clipY: HF,
          clipW: oF
        } = this;
        if (oF > 0) {
          const FF = pF / oF * 50,
            jF = -HF / oF * 50;
          return Math.abs(FF) <= this.screenBandPct.x && Math.abs(jF) <= this.screenBandPct.y ? {
            x: 50 + FF,
            y: 50 + jF
          } : this.clampToBand(FF, jF)
        }
        const vF = this.cameraPosition,
          WF = Math.hypot(FF[0] - vF[0], FF[1] - vF[1], FF[2] - vF[2]),
          tF = this.api.apiView,
          KF = lF.v.viewProj,
          zF = WF > 0 ? pF / WF : 0,
          CF = WF > 0 ? -HF / WF : 0,
          qF = Math.hypot(KF(tF, 0, 1), KF(tF, 0, 5), KF(tF, 0, 9)),
          gF = zF / Math.hypot(KF(tF, 0, 0), KF(tF, 0, 4), KF(tF, 0, 8)),
          iF = CF / qF,
          sF = !(Math.abs(gF) >= .001 || Math.abs(iF) >= .001);
        return this.clampToBand(zF, sF ? -(qF || 1) : CF)
      }
      projectDirectionToScreenPos(FF) {
        if (!this.hasView) return;
        const jF = this.cameraPosition,
          pF = this.along;
        for (let HF = 0; HF < 3; HF++) pF[HF] = jF[HF] + 10 * FF[HF];
        return this.screenPos(pF, !1)
      }
      projectWorldPosToViewport(FF) {
        this.clip(FF, !0);
        const {
          clipX: jF,
          clipY: pF,
          clipW: HF
        } = this;
        return HF > 0 ? {
          x: 50 + jF / HF * 50,
          y: 50 - pF / HF * 50
        } : null
      }
      clip(FF, jF) {
        jF && (0, UH.e)();
        const pF = this.api.apiView,
          HF = FF[0] - lF.v.origin(pF, 0, 0),
          oF = FF[1] - lF.v.origin(pF, 0, 1),
          vF = FF[2] - lF.v.origin(pF, 0, 2),
          WF = lF.v.viewProj;
        this.clipX = WF(pF, 0, 0) * HF + WF(pF, 0, 4) * oF + WF(pF, 0, 8) * vF + WF(pF, 0, 12), this.clipY = WF(pF, 0, 1) * HF + WF(pF, 0, 5) * oF + WF(pF, 0, 9) * vF + WF(pF, 0, 13), this.clipW = WF(pF, 0, 3) * HF + WF(pF, 0, 7) * oF + WF(pF, 0, 11) * vF + WF(pF, 0, 15)
      }
      clampToBand(FF, jF) {
        return (0, tF.i)(FF, jF, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var GH = pF(6079);
    const SH = new TextEncoder,
      wH = new Uint8Array(lF.U * lF.R);
    class cH {
      constructor() {
        this.buttons = [], this.dz = !0
      }
      set(FF) {
        this.buttons = FF, this.dz = !1
      }
      attached() {
        this.dz = 0 === this.buttons.length
      }
      write(FF) {
        if (this.dz) return;
        const jF = new Uint8Array(lF.U),
          pF = new Uint8Array(lF.U);
        let HF = 0,
          oF = 0;
        for (const {
            id: vF,
            keycode: WF
          }
          of this.buttons) {
          if (HF === lF.U) break;
          const {
            read: FF,
            written: tF
          } = SH.encodeInto(vF, wH.subarray(oF, oF + lF.R));
          if (FF < vF.length) continue;
          const KF = GH.i[WF];
          jF[HF] = "number" === typeof KF ? KF : 0, pF[HF] = tF, HF++, oF += tF
        }
        this.dz = (0, lF.Ae)(FF, 0, HF, jF, pF, wH.subarray(0, oF))
      }
    }

    function uH(FF, jF, pF) {
      const HF = SH.encode(jF);
      return HF.length <= lF.R && function(FF, jF, pF, HF) {
        return (0, tp.e)(), (0, lF.Gf)(FF, jF, pF, HF)
      }(FF, 0, pF ? 1 : 0, HF)
    }
    var rH = pF(41630);
    const kH = new TextDecoder,
      PH = new TextEncoder,
      NH = new Uint8Array(0),
      Fo = [0, 0, 0],
      jo = {
        off: lF.Wd.Off,
        key: lF.Wd.Key,
        touch: lF.Wd.Touch
      };
    class po {
      constructor(FF) {
        var jF;
        this.options = FF, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new cH, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = QF.o.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new AH, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.qq = FF => {
          if ((0, iF.g)(FF)) throw FF;
          this.onError(FF)
        }, this.api = FF.api, this.tables = FF.tables, this.onError = null !== (jF = FF.onError) && void 0 !== jF ? jF : FF => {
          console.error("Error in client game callback", FF)
        }, this.renderFrame = new eH(this.api, FF.screenBandY), this.live = new fH(this.api), this.chunks = new Cj(this.api.memory, (() => this.api.apiView)), this.items = new fp({
          api: this.api,
          tables: FF.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: FF.beforeOp
        });
        const pF = () => this.stopped() ? null : this.cmd,
          HF = () => this.sessionLive;
        this.entityInfoWatch = new KH({
          cmd: pF,
          onError: this.onError
        }), this.entityInfo = new zH({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: HF
        }), this.particles = new Pp({
          cmd: pF,
          isSessionLive: HF,
          onError: this.onError
        }), this.clientApi = new Yp({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: FF.tables,
          cmd: pF,
          sendCmd: () => this.sendCmd(),
          isSessionLive: HF,
          beforeWrite: () => {
            var jF;
            if (this.stopped()) return !1;
            const pF = this.generation;
            return !1 !== (null === (jF = FF.beforeWrite) || void 0 === jF ? void 0 : jF.call(FF)) && pF === this.generation
          },
          playerDbId: () => {
            const FF = this.session;
            if (null === FF) throw new Error("No game session has started, so the local player has no DB id");
            return FF.playerDbId
          },
          playSound: FF.playSound,
          preloadSounds: FF.preloadSounds,
          hasPackModel: FF.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new cF({
          api: this.api,
          reportError: jF => {
            var pF;
            this.qq(jF), null === (pF = FF.reportCameraFault) || void 0 === pF || pF.call(FF, jF)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: FF.cameraScreen,
          showFacing: FF.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= MH(this.items, this.tables, (() => this.localPlayerAlive()), this.qq), this.itemSources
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
        const jF = this.sessionLive ? this.sendCmd() : null;
        return null !== jF && (pF = jF, HF = 0, oF = FF[0], vF = FF[1], WF = FF[2], (0, tp.e)(), (0, lF.Ie)(pF, HF, oF, vF, WF));
        var pF, HF, oF, vF, WF
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(FF) {
        const jF = this.liveCmd();
        return null === jF ? (this.pendingZoom = FF, !1) : (this.pendingZoom = null, (0, lF.xg)(jF, 0, FF, 1))
      }
      YL(FF) {
        const jF = this.stopped() ? null : this.cmd;
        return null !== jF && (0, lF.pg)(jF, 0, FF ? 1 : 0)
      }
      respawn() {
        const FF = this.sessionLive ? this.sendCmd() : null;
        return null !== FF && (jF = FF, pF = 0, (0, tp.e)(), (0, lF.Sf)(jF, pF));
        var jF, pF
      }
      bindCustomButtonKeys(FF) {
        this.customButtons.set(FF)
      }
      pressCustomButton(FF, jF) {
        const pF = this.sessionLive ? this.sendCmd() : null;
        return null !== pF && uH(pF, FF, jF)
      }
      padMove(FF, jF, pF, HF, oF, vF) {
        const WF = this.liveCmd();
        return null !== WF && (0, lF.sf)(WF, 0, FF, jF, pF, HF, oF, vF)
      }
      thirdPersonFor(FF) {
        const jF = this.liveCmd();
        return null !== jF && (0, lF.Dg)(jF, 0, null !== FF && void 0 !== FF ? FF : 1 / 0)
      }
      send(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== HF && Kp(HF, pF ? gF.vd : 0, FF, (0, nF.g)(jF))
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
        const jF = () => FF.isStopped;
        this.stopped = jF, this.cmd = FF.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const pF = this.api.apiView;
        this.overflowGen = lF.v.eventOverflowGen(pF, 0), this.resyncOwed = 0 !== lF.v.eventOverflowMask(pF, 0), FF.setGameHost(this), FF.setEventWalker((FF => {
          this.api.walk(FF, this, jF)
        }))
      }
      watchPromptPick(FF) {
        this.promptWatch = FF, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Ho(lF.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? lF.Ec.None : lF.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : lF.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === FF || FF >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, FF, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(FF) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(FF)
      }
      netEvent(FF) {
        "connection" === FF.type ? FF.phase === gF.B.Activated && FF.conn !== this.activeConn && FF.conn > this.closedThrough ? (this.endSession(), this.activeConn = FF.conn, this.endGameGrants(), this.dropGameCamera()) : FF.phase !== gF.B.Left && FF.phase !== gF.B.Closed || FF.conn !== this.activeConn ? FF.phase === gF.B.Resumed && 0 !== this.activeConn && FF.conn > this.closedThrough && (this.activeConn = FF.conn) : this.closeGame() : FF.conn === this.activeConn && 0 !== FF.conn && (FF.fW === VH.r ? this.gunHit(FF.payload) : FF.fW === CH.mc.EditItemCraftingRecipes || FF.fW === VH.S ? this.items.touch() : (this.serverOptions(FF), this.gameMessage(FF)));
        const jF = this.options.onNetEvent;
        jF && this.guard((() => {
          jF(FF)
        }))
      }
      serverOptions(FF) {
        const jF = this.options.serverOptions,
          pF = jF ? this.decoded(qH, FF) : null;
        if (jF && pF) {
          this.guard((() => {
            jF.applyNewClientOptions(pF)
          }));
          const FF = pF.holdThirdPerson;
          void 0 !== FF && (this.thirdPersonWanted = FF, this.writeOwedThirdPerson())
        }
      }
      gameMessage(FF) {
        let jF = null;
        try {
          jF = function(FF) {
            if ("message" !== FF.type || FF.fW !== CH.mc.GameCodeMessage || FF.payloadKind !== gF.oc.Msgpack) return null;
            const jF = (0, nF.d)(FF.payload);
            if (null === jF || "object" !== typeof jF || "string" !== typeof jF.messageType) throw new Error("GameCodeMessage without a messageType");
            return jF
          }(FF)
        } catch (pF) {
          this.sessionLive && this.onError(pF)
        }
        if (jF) {
          const {
            messageType: FF,
            data: pF
          } = jF;
          if ((0, TF.f)(FF)) return void this.guard((() => {
            (0, TF.d)(FF, pF)
          }));
          "freeCamPerms" === FF && this.freeCam.setGame(pF) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (jF => {
            jF.onReceivedMessageFromServer(FF, pF)
          }))
        }
      }
      decoded(FF, jF) {
        try {
          return FF(jF)
        } catch (pF) {
          return this.onError(pF), null
        }
      }
      setClientFreeCameraGrant(FF, jF) {
        this.freeCam.setClient(FF, jF), this.writeFreeCam()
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
        const jF = this.highlight;
        this.highlightOwed = null === jF ? !(0, lF.af)(FF, 0, Fo, Fo, 0) : !(0, lF.af)(FF, 0, jF.pos, jF.normal, 1)
      }
      localPlayerBound(FF) {
        var jF, pF;
        if (0 === this.activeConn || this.sessionLive && FF === this.boundId) return;
        const HF = this.sessionLive;
        let oF, vF, WF, tF;
        this.endSession(), HF && this.restartGameCamera();
        try {
          var KF;
          this.session = null;
          const FF = this.options.sessionInfo(this.activeConn);
          if (this.session = FF, !FF) return;
          oF = FF.gameNameWithVariation, vF = null !== (KF = (0, mF.Tb)(oF)) && void 0 !== KF ? KF : void 0, WF = (0, IF.v)(FF.lobbyName), tF = (0, IF.K)(FF.lobbyName)
        } catch (JF) {
          return void this.onError(JF)
        }
        const zF = {
          localPlayerId: String(FF)
        };
        let CF = {},
          qF = [];
        try {
          var gF, iF;
          CF = null !== (gF = null === (iF = this.options.gameFactory((0, mF.Yb)(oF))) || void 0 === iF ? void 0 : iF(tF, WF, vF, zF)) && void 0 !== gF ? gF : {}
        } catch (JF) {
          this.qq(JF)
        }
        try {
          var lF, sF;
          qF = (0, MF.b)(null === (lF = (sF = this.options).defaultPlugins) || void 0 === lF ? void 0 : lF.call(sF, tF, WF, vF, zF), CF.plugins)
        } catch (JF) {
          this.qq(JF)
        }
        const ZF = [CF, ...qF];
        this.owners = ZF, this.tickers = ZF.filter((FF => void 0 !== FF.Mq)), this.renderers = ZF.filter((FF => void 0 !== FF.onAfterRender)), this.receivers = ZF.filter((FF => void 0 !== FF.onReceivedMessageFromServer)), this.writeAltVeto(ZF), this.writeHooks(ZF), this.writePublicLobby(tF), this.writeLocalDbId(null !== (jF = null === (pF = this.session) || void 0 === pF ? void 0 : pF.playerDbId) && void 0 !== jF ? jF : null), this.boundId = FF, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(ZF, (FF => {
          var jF;
          null === (jF = FF.onCreate) || void 0 === jF || jF.call(FF, this.clientApi)
        }));
        const yF = this.generation;
        setTimeout((() => {
          yF === this.generation && !0 === this.tables.getClientOption("creative") && IH(this.tables)
        }), 0)
      }
      chunkSlot(FF, jF, pF, HF, oF, vF) {
        this.chunks.apply(FF, jF, pF, HF, oF, vF)
      }
      entityAdded(FF) {
        var jF;
        this.entityInfo.stale(FF), null === (jF = this.options.replayEntities) || void 0 === jF || jF.entityAdded(FF)
      }
      entityInfoChanged(FF) {
        var jF;
        this.entityInfo.stale(FF), null === (jF = this.options.replayEntities) || void 0 === jF || jF.entityInfoChanged(FF)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const FF = performance.now();
          this.round(this.tickers, oo), (0, DH.e)(performance.now() - FF)
        }
      }
      afterWalk(FF) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const jF = this.options.replayEntities;
        jF && this.guard((() => {
          this.entityInfoWatch.want(tH, jF.wantsWatch), jF.flush(this.entityInfoWatch.on)
        }));
        const pF = this.api.apiView,
          HF = lF.v.frameMs(pF, 0);
        EH.k.frame(HF, lF.v.heading(pF, 0), lF.v.pitch(pF, 0), EH.f[FF]);
        const oF = (0, DH.m)(FF, HF);
        if (null !== oF) {
          const FF = this.renderFrame;
          this.guard((() => {
            (0, iH.b)().turnDamageIndicators(FF.cameraHeading), (0, iH.b)().turnSoundCues(FF.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(oF)
          })), this.round(this.renderers, (jF => {
            jF.onAfterRender(oF, FF)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== oF)
        } catch (WF) {
          this.qq(WF)
        }
        this.showZoom(), this.items.flush(this.qq), this.writePromptWatch(), this.writeCustomButtons();
        const vF = this.ticks;
        this.ticks = 0, (0, DH.i)(vF, FF, oF, this.qq)
      }
      entityRemoved(FF) {
        this.live.despawned(FF), this.entityInfo.removed(FF)
      }
      ackEventOverflow() {
        const FF = this.api.apiView,
          jF = lF.v.eventOverflowGen(FF, 0),
          pF = jF - this.overflowGen >>> 0;
        if (0 === pF && !this.resyncOwed) return;
        this.overflowGen = jF;
        const HF = lF.v.eventOverflowMask(FF, 0),
          oF = this.cmd;
        0 === HF || null === oF || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, lF.Oe)(oF, 0, HF);
        const vF = this.options.onEventOverflow;
        0 !== pF && vF && this.guard((() => {
          vF(HF, pF)
        }))
      }
      gameCall(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
        if (FF === lF.sc.Director) try {
          return this.scriptedCamera.call(jF, pF, HF, oF, vF, WF)
        } catch (zF) {
          return this.qq(zF), lF.xb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return FF === lF.sc.AltVeto ? lF.n.Allow : 0;
        try {
          return this.callGames(FF, jF, pF, HF, oF, vF, WF, tF)
        } catch (zF) {
          throw (0, iF.g)(zF) && (this.fault = zF), zF
        }
      }
      takeFault() {
        const FF = this.fault;
        return this.fault = void 0, FF
      }
      callGames(FF, jF, pF, HF, oF, vF, WF, tF) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: KF
        } = this.options, zF = String(this.boundId);
        switch (FF) {
          case lF.sc.AltVeto:
          case lF.sc.AltAction: {
            const tF = 0 !== WF,
              [CF, qF, gF] = tF ? [jF, pF, HF] : [void 0, void 0, void 0],
              iF = tF ? KF.nameOfId(oF) : "Air",
              sF = Ho(vF);
            if (FF === lF.sc.AltAction) return this.first((FF => {
              var jF;
              return null === (jF = FF.onPlayerAltAction) || void 0 === jF ? void 0 : jF.call(FF, zF, CF, qF, gF, iF, sF)
            })), 0;
            const ZF = this.first((FF => {
              var jF;
              return null === (jF = FF.onPlayerAttemptAltAction) || void 0 === jF ? void 0 : jF.call(FF, zF, CF, qF, gF, iF, sF)
            }));
            return "preventAction" === ZF ? lF.n.Prevent : "preventPlacement" === ZF ? lF.n.PreventPlacement : lF.n.Allow
          }
          case lF.sc.Click: {
            const FF = tF,
              CF = 0 !== (FF & lF.bb.Alt),
              qF = 0 !== (FF & lF.bb.HasPos),
              gF = qF ? KF.nameOfId(oF) : "Air",
              [iF, sF, ZF] = qF ? [jF, pF, HF] : [null, null, null],
              yF = Ho(vF),
              JF = 0 !== (FF & lF.bb.Up),
              RF = Ho(WF);
            if (0 === (FF & lF.bb.AttackOnly) && this.first((FF => {
                var jF, pF;
                return JF ? null === (jF = FF.onPlayerClickUp) || void 0 === jF ? void 0 : jF.call(FF, zF, CF, iF, sF, ZF, gF, yF) : null === (pF = FF.onPlayerClick) || void 0 === pF ? void 0 : pF.call(FF, zF, CF, iF, sF, ZF, gF, yF)
              })), !JF && !CF && null !== RF) {
              const FF = this.clientApi.getPositionView(RF),
                jF = FF ? [FF[0], FF[1], FF[2]] : [0, 0, 0];
              this.first((FF => {
                var pF;
                return null === (pF = FF.onPlayerAttackEntity) || void 0 === pF ? void 0 : pF.call(FF, zF, RF, jF)
              }))
            }
            return 0
          }
          case lF.sc.ChangeBlock: {
            const FF = KF.nameOfId(oF),
              WF = KF.nameOfId(vF);
            return this.first((oF => {
              var vF;
              return null === (vF = oF.onPlayerChangeBlock) || void 0 === vF ? void 0 : vF.call(oF, zF, jF, pF, HF, FF, WF)
            })), 0
          }
          case lF.sc.DropItem: {
            const FF = KF.nameOfId(jF);
            return this.first((jF => {
              var oF;
              return null === (oF = jF.onPlayerDropItem) || void 0 === oF ? void 0 : oF.call(jF, zF, FF, pF, HF)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${FF}`)), 0
        }
      }
      changeBlockFail(FF, jF, pF, HF, oF, vF, WF) {
        const tF = oF === lF.cd ? null : kH.decode(this.api.eventBytes(vF, Math.min(oF, WF)));
        this.failures.push({
          mp: [FF, jF, pF],
          Ip: HF,
          Mp: tF
        })
      }
      changeBlockFailEnd() {
        const FF = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (jF => {
          var pF;
          null === (pF = jF.onChangeBlockFail) || void 0 === pF || pF.call(jF, FF)
        })), this.Hq("blockChangeRefused", null), this.Hq("EditBoard", {
          pos: null
        }), this.Hq("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(FF, jF, pF, HF, oF, vF) {
        FF === lF.Lc.ChestOpened ? this.items.chestOpened(pF, HF, oF) : FF !== lF.Lc.Synced && FF !== lF.Lc.ChestClosed && FF !== lF.Lc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(FF, jF, pF, HF) {
            switch (FF) {
              case lF.Lc.Synced:
                WF.l.Hq("syncedInvenFromServer");
                break;
              case lF.Lc.ChestOpened:
              case lF.Lc.ChestClosed:
                WF.l.Hq("chestToggleFromServer", FF === lF.Lc.ChestOpened, !0);
                break;
              case lF.Lc.ChestRefreshed:
                WF.l.Hq("chestRefreshedFromServer");
                break;
              case lF.Lc.EnchantingTable:
                WF.l.Hq("enchantingTable", {
                  Qt: HF,
                  position: pF
                });
                break;
              case lF.Lc.HotbarRequest:
                WF.l.Hq("setSelectedInventorySlotI", jF, !0);
                break;
              case lF.Lc.Scrolled:
                WF.l.Hq("ScrollInventorySlot", jF);
                break;
              case lF.Lc.NumberKey:
                WF.l.Hq("numkeyPressed", jF + 1);
                break;
              case lF.Lc.DropRequested:
                WF.l.Hq("DropInvenItem", 0 !== jF);
                break;
              default:
                throw new iF.c(`InventoryEvent of no kind: what ${FF}`)
            }
          }(FF, jF, [pF, HF, oF], vF)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(FF, jF, pF, HF) {
        this.Hq("shotPlayer", {
          playerId: String(FF),
          damage: jF,
          wasCrit: 0 !== HF,
          distance: pF
        })
      }
      localHurt(FF, jF) {
        this.Hq("closeShopOnDamaged", null), this.guard((() => {
          WF.l.Hq("damagedByOtherPlayer", {
            Hj: null,
            direction: Number.isNaN(jF) ? null : jF,
            Mo: FF
          })
        }))
      }
      attackHit(FF, jF, pF, HF, oF) {
        this.guard((() => {
          WF.l.Hq("yourAttackHit", {
            PF: HF,
            screenPos: this.renderFrame.projectDirectionToScreenPos([FF, jF, pF]),
            hitSelf: oF
          })
        }))
      }
      physicsType(FF) {
        this.localPhysicsType = FF, this.Hq("PlayerPhysicsTypeUpdate", FF)
      }
      vehicleEffect(FF, jF, pF, HF, oF) {
        this.guard((() => {
          FF === gF.Ld.UPDATE ? (0, xF.i)(jF, {
            icon: pF,
            level: HF,
            displayName: null,
            durationMs: oF
          }) : LF.e.remove(jF)
        }))
      }
      zoomChanged(FF) {
        this.zoom = FF, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Hq("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Hq("showBottomMessage", rH.c)
      }
      showZoom() {
        const FF = this.scriptedCamera.holdsView();
        !this.zoomUnshown || FF && this.zoomHeld || (this.zoomUnshown = !1, this.Hq("cameraZoomSet", this.zoom)), this.zoomHeld = FF
      }
      gunHit(FF) {
        this.guard((() => {
          const {
            Hj: jF,
            oj: pF
          } = (0, aH.b)(VH.r, FF);
          WF.l.Hq("damagedByOtherPlayer", {
            Hj: jF,
            direction: pF
          })
        }))
      }
      uiEvent(FF, jF, pF, HF, oF, vF, WF, tF) {
        this.guard((() => {
          lH(FF, jF, [pF, HF, oF], vF, this.items, this.options.tables, (() => kH.decode(this.api.eventBytes(WF, tF))))
        }))
      }
      writeAltVeto(FF) {
        const jF = this.cmd;
        if (!jF) return;
        let pF;
        try {
          pF = function(FF, jF) {
            const pF = new Set;
            let HF = !1;
            for (const oF of FF)
              if (oF.onPlayerAttemptAltAction) {
                if (HF = !0, !oF.altVetoBlocks) return {
                  mode: lF.se.All,
                  roots: []
                };
                for (const FF of oF.altVetoBlocks) pF.add(jF.getMetaInfo(FF).rootId)
              } return HF ? pF.size > lF.Wc ? {
              mode: lF.se.All,
              roots: []
            } : {
              mode: lF.se.Filter,
              roots: [...pF]
            } : {
              mode: lF.se.Off,
              roots: []
            }
          }(FF, this.options.tables)
        } catch (oF) {
          this.onError(oF), pF = {
            mode: lF.se.All,
            roots: []
          }
        }
        if (pF.mode === lF.se.Off && !this.vetoSet) return;
        const HF = new Uint8Array(new Uint32Array(pF.roots).buffer);
        (0, lF.Wf)(jF, 0, pF.mode, pF.roots.length, HF) ? this.vetoSet = pF.mode !== lF.se.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(FF) {
        const jF = this.cmd;
        if (!jF) return;
        const pF = function(FF) {
          let jF = 0;
          for (const pF of FF) pF.onPlayerAltAction && (jF |= 1 << lF.sc.AltAction), (pF.onPlayerClick || pF.onPlayerClickUp || pF.onPlayerAttackEntity) && (jF |= 1 << lF.sc.Click), pF.onPlayerChangeBlock && (jF |= 1 << lF.sc.ChangeBlock), pF.onPlayerDropItem && (jF |= 1 << lF.sc.DropItem);
          return jF
        }(FF);
        (0 !== pF || this.hooksSet) && ((0, lF.eg)(jF, 0, pF) ? this.hooksSet = 0 !== pF : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const FF = this.cmd;
        FF && !this.stopped() && this.customButtons.write(FF)
      }
      writePromptWatch() {
        const FF = this.cmd,
          jF = this.promptWatch;
        jF !== this.promptWatchSent && FF && !this.stopped() && (0, lF.Fg)(FF, 0, jo[jF]) && (this.promptWatchSent = jF)
      }
      writePublicLobby(FF) {
        const jF = this.cmd;
        jF && FF !== this.writtenPublicLobby && ((0, lF.tg)(jF, 0, FF ? 1 : 0) ? this.writtenPublicLobby = FF : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(FF) {
        const jF = this.cmd;
        jF && ((0, lF.hg)(jF, 0, null === FF ? 0 : 1, null === FF ? NH : PH.encode(FF)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(FF) {
        const jF = this.generation;
        for (const HF of this.owners) {
          if (jF !== this.generation) break;
          try {
            const jF = FF(HF);
            if (void 0 !== jF) return jF
          } catch (pF) {
            this.qq(pF)
          }
        }
      }
      Hq(FF, jF) {
        this.guard((() => {
          WF.l.Hq(FF, jF)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (FF) {
          this.qq(FF)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (FF) {
          this.qq(FF)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = QF.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const FF = this.owners;
        let jF;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (HF) {
          jF = HF
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (HF) {
          jF ??= HF
        }
        this.round(FF, vo, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (HF) {
          jF ??= HF
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (HF) {
          jF ??= HF
        }
        const pF = this.options.onSessionEnd;
        if (pF) try {
          pF()
        } catch (HF) {
          this.onError(HF)
        }
        void 0 !== jF && this.qq(jF)
      }
      round(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = this.generation;
        for (const vF of FF) {
          if (HF !== this.generation) break;
          try {
            jF(vF)
          } catch (oF) {
            pF ? this.onError(oF) : this.qq(oF)
          }
        }
      }
      guard(FF) {
        try {
          FF()
        } catch (jF) {
          this.qq(jF)
        }
      }
    }

    function Ho(FF) {
      return FF === lF.gd ? null : String(FF)
    }

    function oo(FF) {
      FF.Mq(gF.Ed)
    }

    function vo(FF) {
      var jF;
      null === (jF = FF.onClose) || void 0 === jF || jF.call(FF)
    }

    function Wo(FF, jF) {
      FF.watch((() => {
        const pF = function(FF) {
          const jF = [],
            pF = Math.min(hH, FF.length);
          for (let oF = 0; oF < pF; oF++) {
            var HF;
            const pF = null === (HF = FF.slot(oF)) || void 0 === HF ? void 0 : HF.typeObj,
              vF = pF ? (0, RH.gunTypeOf)(pF.id) : void 0;
            void 0 !== vF && jF.push(Oj[vF])
          }
          return jF
        }(FF);
        pF.length > 0 && (jF.preload(pF.flatMap((FF => Bj(FF)))), jF.preload(Bj(Yj)))
      }))
    }
    var to = pF(38736),
      Ko = pF(6131),
      zo = pF(38772),
      Co = pF(38723),
      qo = pF(38758);

    function go(FF) {
      const jF = (0, to.countDecodesAs)(new Ko.Howl({
          src: [...(0, Co.q)(FF).src],
          pool: 15,
          preload: !1
        }), "sound"),
        pF = jF.load.bind(jF);
      return jF.load = () => (jF._preload = !0, (0, qo.h)(FF), pF()), jF
    }

    function io(FF, jF, pF) {
      const HF = FF.listener;
      if (HF.positionX) so(HF.positionX, jF, pF, 0), so(HF.positionY, jF, pF, 1), so(HF.positionZ, jF, pF, 2), so(HF.forwardX, jF, pF, 3), so(HF.forwardY, jF, pF, 4), so(HF.forwardZ, jF, pF, 5), so(HF.upX, jF, pF, 6), so(HF.upY, jF, pF, 7), so(HF.upZ, jF, pF, 8);
      else {
        let FF = !1;
        for (let HF = 0; HF < 9; HF++) FF ||= jF[HF] !== pF[HF];
        FF && (HF.setPosition(jF[0], jF[1], jF[2]), HF.setOrientation(jF[3], jF[4], jF[5], jF[6], jF[7], jF[8]), pF.set(jF))
      }
    }

    function so(FF, jF, pF, HF) {
      jF[HF] !== pF[HF] && (FF.value = jF[HF], pF[HF] = jF[HF])
    }
    class Zo {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(FF) {
        this.pose.set(FF);
        const jF = Ko.Howler.ctx;
        return !!jF && (jF !== this.watchedCtx && (this.watchedCtx = jF, this.written.fill(Number.NaN), jF.addEventListener("statechange", (() => {
          "running" === jF.state && io(jF, this.pose, this.written)
        }))), "running" === jF.state && io(jF, FF, this.written), !0)
      }
      muffle(FF) {
        (0, zo.g)(FF)
      }
    }
    var yo = pF(38953),
      Jo = pF(41619);
    let Ro = null,
      Do = null;

    function ho() {
      return null === Ro && (Ro = document.createElement("div"), Ro.className = "WasmCameraLayer", Ro.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Ro)), Ro
    }

    function bo() {
      return Do ??= new Jo.b(new yo.g(ho)), Do
    }

    function Oo() {
      var FF;
      null === (FF = Do) || void 0 === FF || FF.clear(), Yo(null)
    }

    function Yo(FF) {
      HF.e.get("scriptedCameraFacing") !== FF && HF.e.set({
        scriptedCameraFacing: FF
      })
    }
    var Xo = pF(10911),
      Qo = pF(10849),
      mo = pF(41651),
      Io = pF(43657),
      Mo = pF(4842);
    const To = Object.entries(lF.oc).reduce(((FF, jF) => {
      let [pF, HF] = jF;
      return FF[HF] = pF, FF
    }), []);

    function Lo(FF, jF) {
      var pF;
      return 0 !== ((null !== (pF = FF.itemFlags[jF]) && void 0 !== pF ? pF : 0) & lF.Nc.Stackable)
    }
    const xo = /^(0|[1-9][0-9]*)$/,
      fo = {
        displayName: (FF, jF) => (0, RH.displayNameOf)(jF),
        description: (FF, jF) => (0, RH.descriptionOf)(jF),
        type: (FF, jF) => (0, RH.itemTypeOf)(jF),
        clipSize: (FF, jF) => (0, RH.clipSizeOf)(jF),
        armourReduction: (FF, jF) => (0, RH.armourReductionOf)(jF),
        scopeType: (FF, jF) => (0, RH.scopeTypeOf)(jF),
        stackable: Lo,
        harvestType: (FF, jF) => To[FF.blockHarvestTypes[jF]],
        harvestLevel: (FF, jF) => {
          const pF = FF.blockHarvestLevels[jF];
          return pF === lF.Qc ? void 0 : pF
        },
        harvests: (FF, jF) => {
          var pF;
          const HF = null !== (pF = FF.itemHarvests[jF]) && void 0 !== pF ? pF : 0;
          return 0 !== HF ? To[HF] : void 0 === (0, RH.harvestsNullLevelOf)(jF) ? void 0 : null
        },
        level: (FF, jF) => {
          var pF, HF;
          const oF = null !== (pF = FF.itemLevels[jF]) && void 0 !== pF ? pF : lF.Qc;
          return oF !== lF.Qc ? oF : null !== (HF = (0, RH.harvestsNullLevelOf)(jF)) && void 0 !== HF ? HF : void 0
        }
      };

    function ao(FF, jF, pF) {
      return Eo(new Uint8Array(Math.floor(FF.length / jF)), FF, jF, pF)
    }

    function Vo(FF, jF, pF) {
      return Eo(new Uint16Array(Math.floor(FF.length / jF)), FF, jF, pF)
    }

    function Eo(FF, jF, pF, HF) {
      const oF = new DataView(jF.buffer, jF.byteOffset, jF.byteLength);
      for (let vF = 0; vF < FF.length; vF++) FF[vF] = HF(oF, vF * pF);
      return FF
    }
    class no {
      constructor(FF, jF) {
        this.options = jF, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = FF => {
          const jF = this.idOf(FF);
          if (void 0 === jF) throw new Error(`No item is named ${FF}, an item's root`);
          return jF
        };
        const pF = jF => {
            const pF = jF();
            return new Uint8Array(FF.memory().buffer, FF.scratch(), pF).slice()
          },
          HF = (new TextDecoder).decode(pF((() => FF.queries.itemNames()))).split("\n"),
          oF = pF((() => FF.queries.blockProps())),
          vF = pF((() => FF.queries.itemProps()));
        this.props = {
          blockFlags: ao(oF, lF.F.BYTES, lF.F.flags),
          blockHarvestTypes: ao(oF, lF.F.BYTES, lF.F.harvestType),
          blockHarvestLevels: ao(oF, lF.F.BYTES, lF.F.harvestLevel),
          blockAttachedTops: Vo(oF, lF.F.BYTES, lF.F.attachedTop),
          itemFlags: ao(vF, lF.Pc.BYTES, lF.Pc.flags),
          itemHarvests: ao(vF, lF.Pc.BYTES, lF.Pc.harvests),
          itemLevels: ao(vF, lF.Pc.BYTES, lF.Pc.level)
        }, (0, Mo.m)(Object.freeze(HF)), (0, Io.g)()
      }
      idOf(FF) {
        if ("number" === typeof FF) return void 0 === (0, Mo.g)(FF) ? void 0 : FF;
        const jF = (0, Mo.e)(FF);
        return void 0 === jF && xo.test(FF) ? void 0 === (0, Mo.g)(+FF) ? void 0 : +FF : jF
      }
      getMetaInfo(FF) {
        if (!FF || FF === Xo.d) return Xo.h;
        const jF = this.idOf(FF);
        if (void 0 === jF) throw new Error(`Item ${FF} not found in registry`);
        return this.metaOf(jF)
      }
      blockRootId(FF) {
        return 0 !== FF && void 0 !== (0, Mo.g)(FF) ? this.metaOf(FF).rootId : FF
      }
      metaOf(FF) {
        return this.metas[FF] ??= (0, Qo.h)((0, Mo.g)(FF), FF, this.rootIdOf, (0, RH.rootMetaDescOf)(FF))
      }
      getItemId(FF) {
        if (!FF || FF === Xo.d) return 0;
        const jF = this.idOf(FF);
        if (void 0 === jF) throw new Error(`Invalid block name. You sent ${FF}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return jF
      }
      getItemName(FF) {
        if (!FF || FF === Xo.d) return Xo.d;
        const jF = this.idOf(FF);
        if (void 0 === jF) throw new Error(`Item ${FF} not found in registry`);
        return (0, Mo.g)(jF)
      }
      blockNameToBlockId(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (FF === Xo.d) return 0;
        let pF = this.idOf(FF);
        if (void 0 === pF || !this.isBlockId(pF)) {
          const jF = FF.indexOf("|"),
            HF = jF > 0 ? (0, Mo.e)(FF.slice(0, jF)) : void 0;
          pF = void 0 !== HF && this.isBlockId(HF) && (0, RH.rootMetaDescOf)(HF) === FF ? HF : void 0
        }
        if (void 0 !== pF) return pF;
        if (!jF) throw new Error(`Invalid block name. You sent ${FF}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(FF) {
        return FF > 0 && FF < this.props.blockFlags.length
      }
      nameOfId(FF) {
        return 0 !== FF && (0, Mo.g)(FF) || Xo.d
      }
      itemType(FF) {
        const jF = FF ? this.idOf(FF) : void 0;
        if (!jF) return null;
        let pF = this.types.get(jF);
        return void 0 === pF && (pF = Object.freeze({
          id: jF,
          name: (0, Mo.g)(jF),
          meta: this.getMetaInfo(jF),
          stackable: Lo(this.props, jF),
          type: (0, RH.itemTypeNameOf)(jF),
          clipSize: (0, RH.clipSizeOf)(jF),
          scopeType: (0, RH.scopeTypeOf)(jF),
          showsAimingUi: (0, RH.showsAimingUi)(jF)
        }), this.types.set(jF, pF)), pF
      }
      getItemStat(FF, jF) {
        if (mo.d.has(jF)) {
          const pF = "minChargeStateToUse" === jF ? this.getMetaInfo(FF).rootName : this.getItemName(FF),
            HF = this.options.get((0, mo.g)(pF, jF));
          if (null !== HF && void 0 !== HF) return HF
        }
        return this.defaultStat(FF, jF, this.statOf(jF))
      }
      getDisplayName(FF) {
        return this.getItemStat(FF, "displayName")
      }
      getDefaultItemStat(FF, jF) {
        return this.defaultStat(FF, jF, this.statOf(jF))
      }
      statOf(FF) {
        const jF = fo[FF];
        return void 0 === jF && function(FF, jF) {
          throw new Error(`ClientApi.${FF} is not available yet in the wasm client (${jF})`)
        }(`getItemStat("${FF}")`, `a table of the stat: the wasm client answers ${Object.keys(fo).join(", ")}`), jF
      }
      defaultStat(FF, jF, pF) {
        const HF = this.idOf(FF),
          oF = void 0 === HF ? void 0 : pF(this.props, HF);
        return null !== oF && void 0 !== oF || "displayName" !== jF ? oF : this.getItemName(FF)
      }
      getClientOption(FF) {
        return this.options.get(FF)
      }
      getGunStats(FF) {
        return this.getClientOption(`${FF}GunStats`)
      }
      watchClientOption(FF, jF) {
        return this.options.subscribe(FF, jF)
      }
      isSolidBlockId(FF) {
        var jF;
        return 0 !== ((null !== (jF = this.props.blockFlags[FF]) && void 0 !== jF ? jF : 0) & lF.D.Solid)
      }
      isStackableId(FF) {
        return Lo(this.props, FF)
      }
      isFluidBlockId(FF) {
        var jF;
        return 0 !== ((null !== (jF = this.props.blockFlags[FF]) && void 0 !== jF ? jF : 0) & lF.D.Fluid)
      }
      canPlaceOverBlockId(FF) {
        var jF;
        return 0 !== ((null !== (jF = this.props.blockFlags[FF]) && void 0 !== jF ? jF : 0) & lF.D.PlaceOver)
      }
      attachedTopOf(FF) {
        var jF;
        return null !== (jF = this.props.blockAttachedTops[FF]) && void 0 !== jF ? jF : 0
      }
      isDroplessBlockId(FF) {
        return (0, RH.dropsNothing)(FF)
      }
    }

    function Bo(FF, jF) {
      const pF = new Map;
      return (HF, oF) => {
        const vF = jF.idOf(HF),
          WF = void 0 === vF ? null : (HF => {
            let oF = pF.get(HF);
            if (void 0 === oF) {
              const vF = FF.queries.salvageRecipe(HF),
                WF = new DataView(FF.memory().buffer, FF.scratch(), vF),
                tF = [];
              for (let FF = 0; FF + lF.ge.BYTES <= vF; FF += lF.ge.BYTES) tF.push(Object.freeze({
                item: jF.nameOfId(lF.ge.item(WF, FF)),
                amt: lF.ge.amount(WF, FF)
              }));
              oF = 0 === tF.length ? null : Object.freeze(tF), pF.set(HF, oF)
            }
            return oF
          })(vF);
        if (null === WF || void 0 === oF) return WF;
        const tF = oF <= 0 ? 1 : oF;
        return WF.map((FF => {
          let {
            item: jF,
            amt: pF
          } = FF;
          return {
            item: jF,
            amt: pF * tF
          }
        }))
      }
    }
    var Ao = pF(38545),
      Uo = pF(39288),
      eo = pF(36190),
      Go = pF(10486),
      So = pF(38874),
      wo = pF(43475),
      co = pF(53015);
    const uo = -1,
      ro = new Uint8Array(0),
      ko = new TextEncoder;

    function Po(FF) {
      if (null === FF) return null;
      const jF = ko.encode(FF);
      return jF.byteLength < gF.Kc ? jF : jF.subarray(0, gF.Kc - 1)
    }
    class No {
      constructor(FF) {
        this.deps = FF, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = uo, this.keyframesSettled = !1, this.reloadFrom = uo
      }
      reloadKeyframes() {
        var FF, jF;
        this.keyframesVersion = uo, this.reloadFrom = null !== (FF = null === (jF = this.view()) || void 0 === jF ? void 0 : jF.version) && void 0 !== FF ? FF : uo
      }
      setPlayback(FF) {
        const jF = 1 === this.deps.core.SWF(FF);
        return jF && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = uo, this.reloadFrom = uo), jF
      }
      async open(FF, jF) {
        const pF = await this.deps.replay.open(FF, jF);
        return "opening" === pF && (this.reloadKeyframes(), this.deps.recorder.prefetch()), pF
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(FF)), jF)
      }
      setSpeed(FF) {
        this.deps.replay.setSpeed(FF)
      }
      setCameraMode(FF) {
        this.deps.replay.setCameraMode(co.b.indexOf(FF))
      }
      view() {
        var FF;
        const jF = lF.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === jF) return this.lastView = null, null;
        const pF = new DataView(this.deps.buffer(), jF, lF._d.BYTES),
          HF = lF._d.version(pF, 0),
          oF = this.lastView;
        if (null !== oF && oF.version === HF) return oF;
        const vF = lF._d.markIn(pF, 0),
          WF = {
            version: HF,
            state: lF._d.state(pF, 0),
            cameraMode: null !== (FF = co.b[lF._d.cameraMode(pF, 0)]) && void 0 !== FF ? FF : "recording",
            Mq: lF._d.Mq(pF, 0),
            totalTicks: lF._d.totalTicks(pF, 0),
            speed: lF._d.speed(pF, 0),
            mark: vF === lF.Yd ? null : {
              inTick: vF,
              outTick: lF._d.markOut(pF, 0)
            },
            editVersion: lF._d.editVersion(pF, 0)
          };
        return this.lastView = WF, WF
      }
      keyframes() {
        const FF = this.view();
        if (null === FF) return [];
        FF.version !== this.reloadFrom && (this.reloadFrom = uo);
        const jF = this.reloadFrom === uo && FF.state !== gF.qd.Cropping && FF.state !== gF.qd.None,
          pF = jF ? FF.editVersion : FF.version;
        if (pF === this.keyframesVersion && jF === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: HF
        } = this.deps, oF = HF.mWF(), vF = HF.qy(), WF = [];
        if (0 !== vF && oF > 0) {
          const FF = new DataView(this.deps.buffer(), vF, oF * gF.zc);
          for (let jF = 0; jF < oF; jF++) {
            const pF = jF * gF.zc,
              HF = jF => FF.getFloat64(pF + jF, !0);
            WF.push({
              Mq: FF.getUint32(pF + gF.Jc, !0),
              position: [HF(gF.Hc), HF(gF.Hc + 8), HF(gF.Hc + 16)],
              direction: [HF(gF.Cc), HF(gF.Cc + 8), HF(gF.Cc + 16)],
              easing: [HF(gF.Dc), HF(gF.Dc + 8), HF(gF.Dc + 16), HF(gF.Dc + 24)]
            })
          }
        }
        return this.keyframesVersion = pF, this.keyframesSettled = jF, this.lastKeyframes = WF, WF
      }
      addKeyframe() {
        const FF = this.deps.apiView(),
          jF = [lF.v.eye(FF, 0, 0), lF.v.eye(FF, 0, 1), lF.v.eye(FF, 0, 2)];
        return this.deps.replay.addKeyframe(jF, function(FF, jF) {
          const pF = Math.cos(jF);
          return [pF * Math.sin(FF), -Math.sin(jF), pF * Math.cos(FF)]
        }(lF.v.heading(FF, 0), lF.v.pitch(FF, 0)))
      }
      setKeyframe(FF) {
        return this.deps.replay.setKeyframe(FF.Mq, Float64Array.from([...FF.position, ...FF.direction, ...FF.easing]))
      }
      moveKeyframe(FF, jF) {
        return this.deps.replay.moveKeyframe(FF, jF)
      }
      deleteKeyframes(FF, jF) {
        return this.deps.replay.deleteKeyframes(FF, jF)
      }
      setMark(FF) {
        var jF, pF;
        return this.deps.replay.setMark(null !== (jF = null === FF || void 0 === FF ? void 0 : FF.inTick) && void 0 !== jF ? jF : -1, null !== (pF = null === FF || void 0 === FF ? void 0 : FF.outTick) && void 0 !== pF ? pF : -1)
      }
      crop(FF, jF) {
        const pF = this.deps.replay.crop(FF, jF);
        return pF && this.reloadKeyframes(), pF
      }
      save(FF) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(FF)
      }
      recorderControl(FF) {
        this.deps.recorder.control(FF)
      }
      recorderPrefs(FF, jF) {
        this.deps.recorder.prefs(FF, jF)
      }
      recorderOption(FF, jF) {
        const pF = this.deps.cmd();
        return null !== pF && (0, lF.Mf)(pF, 0, FF, null === jF ? ro : ko.encode(jF))
      }
      recordFlyingText(FF, jF, pF, HF) {
        const oF = this.deps.cmd(),
          vF = Math.max(0, Math.min(4294967295, Math.round(HF)));
        return null !== oF && (0, lF.Hf)(oF, 0, jF, pF, vF, ko.encode(FF))
      }
      recordPlayerKilled(FF, jF, pF, HF) {
        const oF = this.deps.cmd();
        return null !== oF && (0, lF.Qf)(oF, 0, FF, jF, Math.max(0, pF), ko.encode(HF))
      }
      recordKillfeed(FF, jF, pF) {
        var HF, oF;
        const vF = this.deps.cmd(),
          WF = function(FF) {
            const jF = FF.reduce(((FF, jF) => {
                var pF;
                return FF + CH.yb + (null !== (pF = null === jF || void 0 === jF ? void 0 : jF.byteLength) && void 0 !== pF ? pF : 0)
              }), 0),
              pF = new Uint8Array(jF),
              HF = new DataView(pF.buffer);
            let oF = 0;
            for (const WF of FF) {
              var vF;
              HF.setUint16(oF, null !== (vF = null === WF || void 0 === WF ? void 0 : WF.byteLength) && void 0 !== vF ? vF : gF.Kc, !0), oF += CH.yb, null !== WF && (pF.set(WF, oF), oF += WF.byteLength)
            }
            return pF
          }([Po(FF.name), Po(FF.colour), Po(jF.name), Po(jF.colour), Po(pF)]);
        return null !== vF && (0, lF.Kf)(vF, 0, null !== (HF = FF.id) && void 0 !== HF ? HF : lF.kd, null !== (oF = jF.id) && void 0 !== oF ? oF : lF.kd, WF)
      }
      recorderSession(FF, jF) {
        this.deps.recorder.session({
          session: jF,
          lobbyType: FF.lobbyType,
          game: FF.gameNameWithVariation,
          lobby: FF.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.OWF()
      }
      filePartDone(FF, jF) {
        this.deps.recorder.filePartDone(FF, jF)
      }
      fileDone(FF) {
        this.deps.recorder.fileDone(FF)
      }
    }
    const Fv = -2147483648;
    class jv {
      constructor(FF) {
        var jF;
        this.deps = FF, this.state = JH.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (jF = FF.now) && void 0 !== jF ? jF : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var FF, jF, pF;
        return null === (FF = null === (jF = (pF = this.deps).live) || void 0 === jF ? void 0 : jF.call(pF)) || void 0 === FF || FF
      }
      activated(FF) {
        var jF, pF;
        this.live && (this.viewerShown(!0 === (null === (jF = (pF = this.deps).viewerOpen) || void 0 === jF ? void 0 : jF.call(pF))), this.deps.client.recorderSession(FF, (0, co.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var FF, jF;
        this.live && (this.state.recording || !0 !== (null === (FF = (jF = this.deps).viewerOpen) || void 0 === FF ? void 0 : FF.call(jF))) ? (this.releaseOptions(), this.deps.client.recorderControl(gF.Zc.ToggleRecording)) : this.deps.notify(Go.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(gF.Zc.SaveClip) : this.deps.notify(Go.c.clippingNotOn)
      }
      viewerShown(FF) {
        this.live && this.deps.client.recorderControl(FF ? gF.Zc.ViewerOpened : gF.Zc.ViewerClosed)
      }
      setPrefs(FF, jF) {
        this.live && (FF && this.releaseOptions(), this.deps.client.recorderPrefs(FF, jF))
      }
      setAllOptions(FF) {
        var jF;
        this.live && (null === (jF = this.heldOptions) || void 0 === jF || jF.clear(), FF.forEach(((FF, jF) => {
          this.sendOption(jF, FF)
        })))
      }
      setOption(FF, jF) {
        this.live && (this.heldOptions ? this.heldOptions.set(FF, jF) : this.sendOption(FF, jF))
      }
      releaseOptions() {
        const FF = this.heldOptions;
        if (FF) {
          this.heldOptions = null;
          for (const [jF, pF] of FF) this.sendOption(jF, pF)
        }
      }
      sendOption(FF, jF) {
        var pF;
        this.deps.client.recorderOption(FF, void 0 === jF || null === jF ? null : null !== (pF = JSON.stringify(jF)) && void 0 !== pF ? pF : null)
      }
      recordFlyingText(FF, jF, pF, HF) {
        this.live && this.deps.client.recordFlyingText(FF, jF, pF, HF)
      }
      recordPlayerKilled(FF, jF, pF, HF) {
        this.live && this.deps.client.recordPlayerKilled(FF, jF, pF, HF)
      }
      recordKillfeed(FF, jF, pF) {
        this.live && this.deps.client.recordKillfeed(FF, jF, pF)
      }
      Mq() {
        let FF = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, FF = {
            ...FF,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const jF = Math.floor((this.now() - this.recordingSince) / 1e3);
          jF !== FF.seconds && (FF = {
            ...FF,
            seconds: jF
          })
        }
        this.set(FF)
      }
      onEvent(FF) {
        var jF, pF;
        const {
          notify: HF
        } = this.deps, oF = Go.c;
        switch (FF.what) {
          case gF.Wc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), HF(oF.recordingStarted);
            break;
          case gF.Wc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && HF(oF.recordingStopped), this.saveState(gF.hd.Recording, "saving");
            break;
          case gF.Wc.RecordingDiscarded:
            this.stopRecording(), HF(oF.recordingDiscarded);
            break;
          case gF.Wc.RecordingTurnedOff:
            this.stopRecording(), HF(oF.recordingTurnedOff);
            break;
          case gF.Wc.LimitReached:
            this.deps.canDownload() && HF(oF.limitReached);
            break;
          case gF.Wc.ClipSaved:
            this.saveState(gF.hd.Clip, "saving");
            break;
          case gF.Wc.ClipEmpty:
            HF(oF.clipEmpty);
            break;
          case gF.Wc.ClippingNotOn:
            HF(oF.clippingNotOn);
            break;
          case gF.Wc.Disallowed:
            HF(oF.disallowed);
            break;
          case gF.Wc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case gF.Wc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case gF.Wc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case gF.Wc.SaveBusy:
            null === (jF = (pF = this.deps).onSaveState) || void 0 === jF || jF.call(pF, FF.kind, "busy"), HF(oF.saveBusy);
            break;
          case gF.Wc.CloseViewerFirst:
            HF(oF.closeViewerFirst)
        }
      }
      fileReady(FF, jF) {
        if (!this.deps.canDownload()) return this.saveState(FF, "failed"), void this.deps.notify(Go.c.appCantSave);
        this.deps.download(jF), this.saveState(FF, "done"), this.deps.notify(FF === gF.hd.Clip ? Go.c.clipSaved : Go.c.recordingSaved)
      }
      failed(FF) {
        this.saveState(FF, "failed"), this.deps.notify(FF === gF.hd.Clip ? Go.c.clipFailed : Go.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(JH.e)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(FF, jF) {
        var pF, HF;
        null === (pF = (HF = this.deps).onSaveState) || void 0 === pF || pF.call(HF, FF, jF)
      }
      set(FF) {
        FF !== this.state && (this.state = FF, this.deps.onState(FF))
      }
    }
    const pv = new TextDecoder;

    function Hv(FF, jF, pF, HF) {
      const oF = [];
      for (let vF = 0; vF < HF; vF++) {
        if (jF + CH.yb > pF) return null;
        const HF = FF.getUint16(jF, !0);
        if (jF += CH.yb, HF !== gF.Kc) {
          if (jF + HF > pF) return null;
          oF.push(pv.decode(new Uint8Array(FF.buffer, FF.byteOffset + jF, HF))), jF += HF
        } else oF.push(null)
      }
      return jF === pF ? oF : null
    }

    function ov(FF, jF) {
      let pF = new DataView(new ArrayBuffer(0)),
        HF = !0;
      const oF = {
        replayFailed: (jF, pF, HF) => {
          FF.replayFailed({
            reason: jF,
            code: pF,
            version: HF
          })
        },
        replayOption: (jF, oF, vF, WF) => {
          const tF = function(FF, jF, pF, HF) {
            switch (jF) {
              case gF.jd.Cleared:
                return 0 === HF ? null : void 0;
              case gF.jd.Text:
                return pv.decode(new Uint8Array(FF.buffer, FF.byteOffset + pF, HF));
              case gF.jd.Int:
                return HF === Int32Array.BYTES_PER_ELEMENT ? FF.getInt32(pF, !0) : void 0;
              case gF.jd.Double:
                return HF === Float64Array.BYTES_PER_ELEMENT ? FF.getFloat64(pF, !0) : void 0;
              default:
                return
            }
          }(pF, oF, vF, WF);
          void 0 !== tF ? FF.replayOption({
            key: jF,
            value: tF
          }) : HF = !1
        },
        replayUiEvent: (jF, oF, vF, WF, tF, KF) => {
          const zF = function(FF, jF, pF, HF, oF, vF, WF) {
            const tF = vF + WF;
            switch (jF) {
              case gF.md.FlyingText: {
                const WF = Hv(FF, vF, tF, 1);
                return null !== WF && null !== WF[0] ? {
                  what: jF,
                  wF: pF,
                  SF: HF,
                  angle: oF,
                  contentJson: WF[0]
                } : null
              }
              case gF.md.PlayerKilled: {
                const HF = Hv(FF, vF, tF, 3);
                return HF ? {
                  what: jF,
                  killstreak: pF,
                  dead: HF[0],
                  killer: HF[1],
                  withItem: HF[2]
                } : null
              }
              case gF.md.Killfeed: {
                const pF = Hv(FF, vF, tF, 7);
                return pF ? {
                  what: jF,
                  killerId: pF[0],
                  killerName: pF[1],
                  killerColour: pF[2],
                  victimId: pF[3],
                  victimName: pF[4],
                  victimColour: pF[5],
                  withItem: pF[6]
                } : null
              }
              default:
                return null
            }
          }(pF, jF, oF, vF, WF, tF, KF);
          null !== zF ? FF.replayUiEvent(zF) : HF = !1
        },
        replayFilePart: (pF, oF, vF, WF) => {
          const tF = jF();
          vF + WF > tF.byteLength ? HF = !1 : FF.filePart(pF, oF, new Uint8Array(tF, vF, WF).slice())
        },
        replayFileReady: (jF, pF, HF, oF) => {
          FF.fileReady({
            save: jF,
            kind: pF,
            parts: HF,
            bytes: oF
          })
        },
        recorderEvent: (jF, pF, HF) => {
          FF.recorderEvent({
            what: jF,
            kind: pF,
            save: HF
          })
        },
        replayOpened: (jF, HF, oF) => {
          FF.replayOpened(pv.decode(new Uint8Array(pF.buffer, pF.byteOffset + HF, oF)))
        }
      };
      return (FF, jF, vF, WF) => !(FF < gF.T.ReplayFailed || FF > gF.T.RecorderEvent) && (pF = jF, HF = !0, (0, lF.xe)(FF, jF, vF, WF, oF) && HF)
    }

    function vv(FF) {
      let jF = null;
      const pF = ov(FF, (() => {
        if (null === jF) throw new Error("a recorder event read outside recorderEventReader's call");
        return jF.buffer
      }));
      return (FF, HF) => {
        jF = HF;
        try {
          ! function(FF, jF) {
            const pF = FF.slice(),
              HF = new DataView(pF.buffer);
            for (let oF = 0; oF < pF.byteLength;) {
              if (oF + gF.Q > pF.byteLength) throw new Error(`the recorder module's events end mid-head at ${oF}`);
              const FF = HF.getUint32(oF, !0),
                vF = 65535 & FF,
                WF = FF >>> 16,
                tF = oF + gF.Q;
              if (tF + WF > pF.byteLength || !jF(vF, HF, tF, WF)) throw new Error(`the recorder module wrote a malformed event ${vF} (${WF} bytes) at ${oF}`);
              oF = tF + (0, gF.Be)(WF)
            }
          }(FF, pF)
        } finally {
          jF = null
        }
      }
    }
    class Wv {
      constructor(FF, jF) {
        this.acks = FF, this.handlers = jF, this.parts = new Map
      }
      onPart(FF, jF, pF) {
        let HF = this.parts.get(FF);
        HF || (HF = [], this.parts.set(FF, HF)), HF[jF] = pF, this.acks.filePartDone(FF, jF)
      }
      onReady(FF) {
        var jF;
        const pF = null !== (jF = this.parts.get(FF.save)) && void 0 !== jF ? jF : [];
        this.parts.delete(FF.save);
        const HF = function(FF, jF, pF) {
          if (FF.length !== jF) return null;
          let HF = 0;
          for (let WF = 0; WF < jF; WF++) {
            if (void 0 === FF[WF]) return null;
            HF += FF[WF].byteLength
          }
          if (HF !== pF) return null;
          if (1 === jF) return FF[0];
          const oF = new Uint8Array(pF);
          let vF = 0;
          for (const WF of FF) oF.set(WF, vF), vF += WF.byteLength;
          return oF
        }(pF, FF.parts, FF.bytes);
        this.acks.fileDone(FF.save), null === HF ? this.handlers.fileIncomplete(FF.save, FF.kind) : this.handlers.fileReady(FF.save, FF.kind, HF)
      }
      onDiscarded(FF) {
        this.parts.delete(FF)
      }
    }

    function tv() {
      return pF.e(77).then((() => pF(65672)))
    }
    class Kv {
      constructor(FF) {
        var jF;
        this.deps = FF, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: pF
        } = FF;
        this.recorder = new jv({
          client: pF,
          live: () => {
            var FF;
            return !0 !== (null === (FF = this.viewer) || void 0 === FF ? void 0 : FF.inPlayback)
          },
          viewerOpen: FF.viewerOpen,
          notify: FF.notify,
          download: jF => {
            var pF;
            null === (pF = FF.download) || void 0 === pF || pF.call(FF, jF)
          },
          canDownload: null !== (jF = FF.canDownload) && void 0 !== jF ? jF : () => !0,
          onState: FF.onRecorderState,
          onSaveState: FF.onSaveState
        }), this.parts = new Wv(pF, {
          fileReady: (FF, jF, pF) => {
            var HF;
            jF === gF.hd.Edited ? null === (HF = this.viewer) || void 0 === HF || HF.saveDone(pF) : this.recorder.fileReady(jF, pF)
          },
          fileIncomplete: (FF, jF) => {
            this.saveFailed(jF)
          }
        });
        const HF = {
          replayFailed: FF => {
            var jF;
            null === (jF = this.viewer) || void 0 === jF || jF.onFailed(FF)
          },
          replayOption: jF => {
            var pF;
            null === (pF = FF.onReplayOption) || void 0 === pF || pF.call(FF, jF)
          },
          replayUiEvent: jF => {
            var pF;
            null === (pF = FF.onReplayUiEvent) || void 0 === pF || pF.call(FF, jF)
          },
          filePart: (FF, jF, pF) => {
            this.parts.onPart(FF, jF, pF)
          },
          fileReady: FF => {
            this.parts.onReady(FF)
          },
          replayOpened: jF => {
            var pF;
            null === (pF = FF.onReplayOpened) || void 0 === pF || pF.call(FF, jF)
          },
          recorderEvent: FF => {
            var jF;
            switch (FF.what) {
              case gF.Wc.FileDiscarded:
                this.parts.onDiscarded(FF.save);
                break;
              case gF.Wc.SaveFailed:
                this.saveFailed(FF.kind);
                break;
              case gF.Wc.SaveBusy:
                if (null !== (jF = this.viewer) && void 0 !== jF && jF.savePending) {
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
        this.sink = function(FF, jF) {
          return {
            onReplayEvent: ov(FF, jF)
          }
        }(HF, FF.buffer), this.recorderEvents = vv(HF)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var FF;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (FF = this.deps.loadViewer) && void 0 !== FF ? FF : tv)().catch((FF => {
          throw this.viewerChunk = null, FF
        })), this.viewerChunk.then((FF => (this.viewer ??= new FF.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var FF, jF;
            null === (FF = (jF = this.deps).onViewerChange) || void 0 === FF || FF.call(jF)
          }
        }), this.viewer))))
      }
      activated(FF) {
        this.recorder.activated(FF)
      }
      afterFrame(FF) {
        try {
          FF > 0 && this.recorder.Mq()
        } finally {
          var jF;
          null === (jF = this.viewer) || void 0 === jF || jF.afterFrame()
        }
      }
      end() {
        var FF;
        null === (FF = this.viewer) || void 0 === FF || FF.end()
      }
      saveFailed(FF) {
        var jF;
        FF === gF.hd.Edited ? null === (jF = this.viewer) || void 0 === jF || jF.saveFailed(!1) : this.recorder.failed(FF)
      }
    }
    var zv = pF(43383),
      Cv = pF(43407),
      qv = pF(6076),
      gv = pF(43548);
    class iv {
      constructor(FF) {
        this.deps = FF, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(FF, jF) {
        if (!this.deps.live() || 0 === FF && 0 === jF) return;
        const pF = (0, BF.s)(0, performance.now()),
          HF = this.deps.dragScale();
        (0, gv.h)((() => {
          (0, BF.y)(gF.rb.MouseDown, 0, 0, 0, pF), (0, BF.y)(gF.rb.MouseMove, 0, FF * HF, jF * HF, 0), (0, BF.y)(gF.rb.MouseUp, 0, 0, 0, pF)
        }))
      }
      move(FF) {
        var jF, pF;
        this.analogue[0] = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.x) && void 0 !== jF ? jF : 0, this.analogue[1] = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.y) && void 0 !== pF ? pF : 0, this.send()
      }
      holdVertical(FF, jF) {
        const pF = "freeCamUp" === FF ? lF.fc.Up : lF.fc.Down;
        this.keys = jF ? this.keys | pF : this.keys & ~pF, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const FF = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== FF && !(0, lF.Qe)(FF, 0, this.analogue, this.keys)
      }
    }
    var lv = pF(5193),
      sv = pF(856),
      Zv = pF(271),
      yv = pF(84),
      Jv = pF(35971),
      Rv = pF(837),
      Dv = pF(10424);

    function hv() {
      const FF = HF.e.get("clientEscMenuOptions"),
        jF = (0, sv.H)(FF);
      return {
        mouse: (0, yv.isMobile)() ? jF : FF.mouseSensitivity,
        touch: jF,
        fovPercent: (0, sv.s)(FF)
      }
    }

    function bv() {
      const FF = HF.e.get("clientEscMenuOptions"),
        jF = HF.e.get("isTouchScreen") ? (0, sv.H)(FF) : FF.mouseSensitivity,
        pF = hv().mouse;
      return pF > 0 ? jF / pF : 1
    }

    function Ov(FF) {
      const jF = () => {
        FF.setSoundPrefs(HF.e.get("soundVolume"), HF.e.get("soundOnFromAd"))
      };
      let pF = null;
      const oF = () => {
        const {
          showFog: jF,
          enableLighting: oF,
          fogChunkDistance: vF,
          chunkFadeIn: WF
        } = HF.e.get("clientEscMenuOptions"), tF = {
          showFog: jF,
          lighting: oF,
          fogChunks: vF,
          chunkFade: WF,
          cellLight: (0, lv.j)("cellLight") ? (0, lv.j)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        pF && (0, gF.ie)(pF) === (0, gF.ie)(tF) && pF.fogChunks === vF || (pF = tF, FF.setEnvPrefs(pF))
      };
      let vF = null;
      const tF = () => {
        const jF = function() {
          const FF = HF.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: HF.e.get("areNametagsHidden"),
            crouchToggle: FF.crouchIsToggle,
            bhopDisabled: FF.disableBunnyHopping,
            disableBobbing: FF.disableBobbing,
            hitFreezeOff: !FF.hitFreeze,
            hitFreezeFull: FF.hitFreezeFull,
            ezTowering: FF.ezTowering ? (0, Zv.h)() : null,
            ezBridging: FF.ezBridging,
            showChunkBorders: FF.showChunkBorders,
            touchWalk: !(0, Dv.f)(),
            edgeGuard: FF.touchEdgeGuard,
            edgeGuardLong: (0, Rv.b)(),
            nametagCutDistance: (0, Jv.h)()
          }
        }();
        (0, mF.ke)(vF, jF) || (vF = jF, FF.setUiPrefs(jF))
      };
      let KF = null;
      const zF = () => {
        const jF = hv();
        (0, mF.ke)(KF, jF) || (KF = jF, FF.setLookPrefs(jF))
      };
      jF(), oF(), tF(), zF();
      const CF = [(0, WF.p)("appManagerUpdated|soundVolume", jF), (0, WF.p)("appManagerUpdated|soundOnFromAd", jF), (0, WF.p)("appManagerUpdated|clientEscMenuOptions", (() => {
        oF(), tF(), zF()
      })), (0, WF.p)(Dv.b, tF), (0, WF.p)("appManagerUpdated|enabledDebugFeatures", oF), (0, WF.p)("appManagerUpdated|areNametagsHidden", tF), (0, WF.p)("appManagerUpdated|showDistantNametags", tF), (0, sv.K)(zF)];
      return () => {
        for (const FF of CF) FF()
      }
    }
    var Yv = pF(43515),
      Xv = pF(43521);
    var Qv = (0, Xv.e)("lend"),
      mv = (0, Xv.e)("starting"),
      Iv = (0, Xv.e)("generation"),
      Mv = (0, Xv.e)("end");
    class Tv {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, Mv, {
          value: Lv
        }), Object.defineProperty(this, Qv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Iv, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Yv.c)(this, Qv)[Qv] || (0, Yv.c)(this, mv)[mv]
      }
      async start(FF) {
        if (this.active) return "busy";
        const jF = (0, Yv.c)(this, Iv)[Iv];
        (0, Yv.c)(this, mv)[mv] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Yv.c)(this, mv)[mv] = !1
        }
        if (jF !== (0, Yv.c)(this, Iv)[Iv]) return "refused";
        const pF = this.deps.beginSave();
        if (!pF) return "refused";
        const HF = Number(BigInt.asUintN(32, FF)),
          oF = Number(BigInt.asUintN(32, FF >> 32n));
        let vF = "refused";
        return this.deps.recorderCall(((FF, jF) => {
          const WF = pF.editState,
            tF = FF.stage(WF.length);
          0 !== tF ? (new Uint8Array(jF.buffer, tF, WF.length).set(WF), FF.ItF(pF.headLen, HF, oF) && (vF = "sealing")) : vF = "tooLarge"
        }), !0), "sealing" !== vF ? (pF.end(), vF) : ((0, Yv.c)(this, Qv)[Qv] = pF, "sealing")
      }
      beforeRecorderStep() {
        const FF = (0, Yv.c)(this, Qv)[Qv];
        if (!FF) return null;
        let jF = -1,
          pF = 0;
        if (!this.deps.recorderCall((FF => {
            jF = FF.MtF(), jF > 0 && (pF = FF.TtF())
          }))) return (0, Yv.c)(this, Mv)[Mv](FF, "stopped");
        if (jF < 0) return (0, Yv.c)(this, Mv)[Mv](FF, "read");
        if (0 === jF) return null;
        const HF = FF.head(pF, jF);
        let oF = !1;
        if (HF && this.deps.recorderCall(((FF, pF) => {
            const vF = FF.stage(jF);
            0 !== vF && (new Uint8Array(pF.buffer, vF, jF).set(HF), oF = !0)
          }), !0), oF) return null;
        const vF = FF.givenUp();
        this.deps.recorderCall((FF => {
          FF.LtF()
        }));
        const WF = (0, Yv.c)(this, Mv)[Mv](FF, vF ? "givenUp" : "stopped");
        return vF && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), WF
      }
      stop() {
        (0, Yv.c)(this, Iv)[Iv]++;
        const FF = (0, Yv.c)(this, Qv)[Qv];
        FF && (this.deps.recorderCall((FF => {
          FF.LtF()
        })), (0, Yv.c)(this, Mv)[Mv](FF, "stopped"))
      }
    }

    function Lv(FF, jF) {
      return (0, Yv.c)(this, Qv)[Qv] = null, FF.end(), jF
    }

    function xv(FF, jF) {
      const pF = new Uint8Array(4),
        HF = new DataView(pF.buffer);
      return HF.setUint8(0, FF ? 1 : 0), HF.setUint16(2, Math.max(0, Math.min(65535, Math.round(jF))), !0), pF
    }

    function fv(FF, jF) {
      return FF > function(FF) {
        return 16777216 + 314572.8 * Math.max(0, FF)
      }(jF) + 33554432
    }
    let av = null;

    function Vv(FF) {
      return av ??= async function(FF) {
        const jF = FF.loadInFlight();
        jF && await jF.catch((() => {}));
        if (FF.trapped()) return "trapped";
        if (FF.busy() || !fv(FF.memoryBytes(), FF.clipSeconds())) return "Wq";
        FF.unload();
        let pF = !1;
        try {
          pF = await FF.load()
        } catch {
          pF = !1
        }
        if (!pF) return FF.trapped() ? "trapped" : FF.xl() ? "xl" : "failed";
        return "recycled"
      }(FF).finally((() => {
        av = null
      })), av
    }
    const Ev = "Replay recording couldn't load, so try again.",
      dv = "Replay recording stopped working, so reload the page to record replays again.",
      nv = new Set([gF.Zc.ToggleRecording, gF.Zc.SaveClip]);
    var Bv = (0, Xv.e)("bindings"),
      Av = (0, Xv.e)("module"),
      Uv = (0, Xv.e)("memory"),
      ev = (0, Xv.e)("trapped"),
      Gv = (0, Xv.e)("xl"),
      Sv = (0, Xv.e)("recycleDue"),
      wv = (0, Xv.e)("loading"),
      cv = (0, Xv.e)("generation"),
      uv = (0, Xv.e)("viewDrawn"),
      rv = (0, Xv.e)("clip"),
      kv = (0, Xv.e)("session"),
      Pv = (0, Xv.e)("control"),
      Nv = (0, Xv.e)("deferred"),
      FW = (0, Xv.e)("coreU8"),
      jW = (0, Xv.e)("coreU32"),
      pW = (0, Xv.e)("moduleU8"),
      HW = (0, Xv.e)("edited"),
      oW = (0, Xv.e)("sendSession"),
      vW = (0, Xv.e)("checkNotInEvents"),
      WW = (0, Xv.e)("clipping"),
      tW = (0, Xv.e)("busy"),
      KW = (0, Xv.e)("use"),
      zW = (0, Xv.e)("ensureLoaded"),
      CW = (0, Xv.e)("loadOnce"),
      qW = (0, Xv.e)("recycleAfterStep"),
      gW = (0, Xv.e)("settleRecycle"),
      iW = (0, Xv.e)("load"),
      lW = (0, Xv.e)("attach"),
      sW = (0, Xv.e)("resendHeld"),
      ZW = (0, Xv.e)("recycle"),
      yW = (0, Xv.e)("send"),
      JW = (0, Xv.e)("unload"),
      RW = (0, Xv.e)("dropModule"),
      DW = (0, Xv.e)("coreBytes"),
      hW = (0, Xv.e)("coreWords"),
      bW = (0, Xv.e)("moduleBytes"),
      OW = (0, Xv.e)("loadFailed"),
      YW = (0, Xv.e)("call"),
      XW = (0, Xv.e)("guard"),
      QW = (0, Xv.e)("trapOn");
    class mW {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, QW, {
          value: PW
        }), Object.defineProperty(this, XW, {
          value: kW
        }), Object.defineProperty(this, YW, {
          value: rW
        }), Object.defineProperty(this, OW, {
          value: uW
        }), Object.defineProperty(this, bW, {
          value: cW
        }), Object.defineProperty(this, hW, {
          value: wW
        }), Object.defineProperty(this, DW, {
          value: SW
        }), Object.defineProperty(this, RW, {
          value: GW
        }), Object.defineProperty(this, JW, {
          value: eW
        }), Object.defineProperty(this, yW, {
          value: UW
        }), Object.defineProperty(this, ZW, {
          value: AW
        }), Object.defineProperty(this, sW, {
          value: BW
        }), Object.defineProperty(this, lW, {
          value: nW
        }), Object.defineProperty(this, iW, {
          value: dW
        }), Object.defineProperty(this, gW, {
          value: EW
        }), Object.defineProperty(this, qW, {
          value: VW
        }), Object.defineProperty(this, CW, {
          value: aW
        }), Object.defineProperty(this, zW, {
          value: fW
        }), Object.defineProperty(this, KW, {
          value: xW
        }), Object.defineProperty(this, tW, {
          value: LW
        }), Object.defineProperty(this, WW, {
          value: TW
        }), Object.defineProperty(this, vW, {
          value: MW
        }), Object.defineProperty(this, oW, {
          value: IW
        }), Object.defineProperty(this, Bv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Av, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Uv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ev, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Gv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Sv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cv, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, uv, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Nv, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pW, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HW, {
          writable: !0,
          value: void 0
        }), (0, Yv.c)(this, HW)[HW] = new Tv({
          ensureLoaded: () => (0, Yv.c)(this, zW)[zW](),
          recorderCall: (FF, jF) => {
            jF && (0, Yv.c)(this, vW)[vW]("an edited save's stage");
            const pF = (0, Yv.c)(this, YW)[YW](((jF, pF) => (FF(jF, pF), !0)));
            return null !== pF && void 0 !== pF && pF
          },
          beginSave: FF.beginSave,
          givenUp: FF.givenUp
        })
      }
      get active() {
        return null !== (0, Yv.c)(this, Av)[Av]
      }
      get trapped() {
        return (0, Yv.c)(this, ev)[ev]
      }
      get loading() {
        return null !== (0, Yv.c)(this, wv)[wv]
      }
      prefetch() {
        (0, Yv.c)(this, Gv)[Gv] || (0, Yv.c)(this, ev)[ev] || (0, Yv.c)(this, Av)[Av] || (0, Yv.c)(this, wv)[wv] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Yv.c)(this, uv)[uv] = !0, (0, Yv.c)(this, WW)[WW]() && (0, Yv.c)(this, KW)[KW]()
      }
      prefs(FF, jF) {
        (0, Yv.c)(this, rv)[rv] = {
          on: FF,
          seconds: jF
        }, (0, Yv.c)(this, yW)[yW](gF.Uc.Prefs, xv(FF, jF)), FF && (0, Yv.c)(this, uv)[uv] && (0, Yv.c)(this, KW)[KW]()
      }
      control(FF) {
        const jF = function(FF) {
          return new Uint8Array([FF, 0, 0, 0])
        }(FF);
        if (nv.has(FF)) {
          if (!(0, Yv.c)(this, ev)[ev]) return (0, Yv.c)(this, Av)[Av] ? void(0, Yv.c)(this, yW)[yW](gF.Uc.Control, jF) : ((0, Yv.c)(this, Pv)[Pv] = jF, void(0, Yv.c)(this, KW)[KW]());
          this.deps.failed(dv)
        } else(0, Yv.c)(this, Gv)[Gv] || this.deps.coreCommand(gF.Uc.Control, jF)
      }
      session(FF) {
        (0, Yv.c)(this, kv)[kv] = FF, (0, Yv.c)(this, oW)[oW](FF)
      }
      filePartDone(FF, jF) {
        (0, Yv.c)(this, yW)[yW](gF.Uc.FilePartDone, function(FF, jF) {
          const pF = new Uint8Array(8),
            HF = new DataView(pF.buffer);
          return HF.setUint32(0, FF, !0), HF.setUint32(4, jF, !0), pF
        }(FF, jF))
      }
      fileDone(FF) {
        return (0, Yv.c)(this, yW)[yW](gF.Uc.FileDone, function(FF) {
          const jF = new Uint8Array(4);
          return new DataView(jF.buffer).setUint32(0, FF, !0), jF
        }(FF)), (0, Yv.c)(this, qW)[qW]()
      }
      saveEdited(FF) {
        return (0, Yv.c)(this, vW)[vW]("saveEdited"), (0, Yv.c)(this, HW)[HW].start(FF)
      }
      afterFrame() {
        if (!(0, Yv.c)(this, Av)[Av]) return;
        "read" === (0, Yv.c)(this, HW)[HW].beforeRecorderStep() && (0, Yv.c)(this, qW)[qW]();
        const FF = (0, Yv.c)(this, Sv)[Sv];
        (0, Yv.c)(this, Sv)[Sv] = null;
        const jF = (0, Yv.c)(this, Av)[Av],
          pF = (0, Yv.c)(this, Uv)[Uv];
        if (!jF || !pF) return void(null === FF || void 0 === FF || FF.resolve((0, Yv.c)(this, ev)[ev] ? "trapped" : "Wq"));
        const {
          core: HF
        } = this.deps, oF = HF.hWF(2);
        let vF, WF, tF, KF, zF = 0,
          CF = 0;
        if (0 !== oF) {
          var qF, gF;
          const FF = (0, Yv.c)(this, hW)[hW]();
          zF = null !== (qF = FF[oF >>> 2]) && void 0 !== qF ? qF : 0, CF = null !== (gF = FF[1 + (oF >>> 2)]) && void 0 !== gF ? gF : 0
        }
        try {
          if (CF > 0) {
            const FF = jF.feed(CF);
            0 !== FF && (0, Yv.c)(this, bW)[bW](pF).set((0, Yv.c)(this, DW)[DW]().subarray(zF, zF + CF), FF)
          }
          vF = jF.step(), WF = jF.atF(), tF = jF.VtF(), KF = jF.EtF()
        } catch (iF) {
          if (!(0, Yv.c)(this, QW)[QW](iF)) throw null === FF || void 0 === FF || FF.resolve("Wq"), iF;
          return void(null === FF || void 0 === FF || FF.resolve("trapped"))
        }
        if (vF > 0) {
          const FF = HF.JWF(2, vF);
          0 !== FF && (0, Yv.c)(this, DW)[DW]().set((0, Yv.c)(this, bW)[bW](pF).subarray(WF, WF + vF), FF)
        }
        if (tF > 0) {
          (0, Yv.c)(this, Nv)[Nv] = [];
          try {
            this.deps.events(new Uint8Array(pF.buffer, KF, tF), pF)
          } catch (iF) {
            throw null === FF || void 0 === FF || FF.resolve("Wq"), iF
          } finally {
            const FF = (0, Yv.c)(this, Nv)[Nv];
            (0, Yv.c)(this, Nv)[Nv] = null;
            for (const [jF, pF] of FF)(0, Yv.c)(this, yW)[yW](jF, pF)
          }
        }
        if (!(0, Yv.c)(this, WW)[WW]() && !(0, Yv.c)(this, tW)[tW]()) return (0, Yv.c)(this, JW)[JW](), void(null === FF || void 0 === FF || FF.resolve("Wq"));
        null === FF || void 0 === FF || FF.resolve((0, Yv.c)(this, ZW)[ZW]())
      }
      dispose() {
        (0, Yv.c)(this, Gv)[Gv] = !0, (0, Yv.c)(this, JW)[JW]()
      }
    }

    function IW(FF) {
      (0, Yv.c)(this, yW)[yW](gF.Uc.Session, function(FF) {
        const jF = new TextEncoder,
          pF = jF.encode(FF.game).subarray(0, 65535),
          HF = jF.encode(FF.lobby).subarray(0, 65535),
          oF = new Uint8Array(22 + pF.length + 2 + HF.length),
          vF = new DataView(oF.buffer);
        vF.setFloat64(0, FF.unixMs, !0), vF.setBigUint64(8, BigInt.asUintN(64, FF.session), !0), vF.setUint8(16, FF.lobbyType);
        let WF = 20;
        for (const tF of [pF, HF]) vF.setUint16(WF, tF.length, !0), oF.set(tF, WF + 2), WF += 2 + tF.length;
        return oF
      }({
        ...FF,
        unixMs: this.deps.unixNow()
      }))
    }

    function MW(FF) {
      false
    }

    function TW() {
      var FF, jF;
      return null !== (FF = null === (jF = (0, Yv.c)(this, rv)[rv]) || void 0 === jF ? void 0 : jF.on) && void 0 !== FF && FF
    }

    function LW() {
      const FF = (0, Yv.c)(this, Av)[Av];
      let jF = !0;
      if (FF) try {
        jF = FF.busy()
      } catch (pF) {
        if (!(0, Yv.c)(this, QW)[QW](pF)) throw pF
      }
      return jF || (0, Yv.c)(this, HW)[HW].active
    }
    async function xW() {
      !(0, Yv.c)(this, Gv)[Gv] && this.deps.allowed() ? await (0, Yv.c)(this, zW)[zW]() : (0, Yv.c)(this, Pv)[Pv] = null
    }

    function fW() {
      return (0, Yv.c)(this, ev)[ev] || (0, Yv.c)(this, Gv)[Gv] ? Promise.resolve(!1) : (0, Yv.c)(this, Av)[Av] ? Promise.resolve(!0) : ((0, Yv.c)(this, wv)[wv] ??= (0, Yv.c)(this, CW)[CW](), (0, Yv.c)(this, wv)[wv])
    }
    async function aW() {
      let FF = !1;
      try {
        return FF = await (0, Yv.c)(this, iW)[iW](), FF
      } finally {
        FF || ((0, Yv.c)(this, Pv)[Pv] = null), (0, Yv.c)(this, wv)[wv] = null
      }
    }

    function VW() {
      if (!(0, Yv.c)(this, Av)[Av]) return Promise.resolve((0, Yv.c)(this, ev)[ev] ? "trapped" : "Wq");
      if (!(0, Yv.c)(this, Sv)[Sv]) {
        let FF = () => {};
        const jF = new Promise((jF => {
          FF = jF
        }));
        (0, Yv.c)(this, Sv)[Sv] = {
          promise: jF,
          resolve: FF
        }
      }
      return (0, Yv.c)(this, Sv)[Sv].promise
    }

    function EW(FF) {
      const jF = (0, Yv.c)(this, Sv)[Sv];
      (0, Yv.c)(this, Sv)[Sv] = null, null === jF || void 0 === jF || jF.resolve(FF)
    }
    async function dW() {
      let FF = (0, Yv.c)(this, Bv)[Bv];
      if (!FF) {
        const jF = (0, Yv.c)(this, cv)[cv];
        try {
          FF = await this.deps.load()
        } catch (pF) {
          return jF === (0, Yv.c)(this, cv)[cv] && await (0, Yv.c)(this, OW)[OW](pF), !1
        }
        if (jF !== (0, Yv.c)(this, cv)[cv]) return this.deps.unload(), !1;
        const HF = FF,
          oF = (0, Yv.c)(this, XW)[XW]((() => HF.MWF()));
        if (void 0 === oF) return !1;
        const vF = this.deps.core.TWF();
        if (oF !== vF) return await (0, Yv.c)(this, OW)[OW](new Error(`recorder port version ${oF}, the core's ${vF}`)), !1;
        (0, Yv.c)(this, Bv)[Bv] = FF
      }
      const jF = FF;
      try {
        if (!(0, Yv.c)(this, XW)[XW]((() => ((0, Yv.c)(this, Av)[Av] = new jF.dtF, (0, Yv.c)(this, Uv)[Uv] = jF.xtF(), !0)))) return !1;
        (0, Yv.c)(this, sW)[sW]();
        const FF = (0, Yv.c)(this, Pv)[Pv];
        return (0, Yv.c)(this, Pv)[Pv] = null, FF && (0, Yv.c)(this, yW)[yW](gF.Uc.Control, FF), (0, Yv.c)(this, lW)[lW]()
      } catch (pF) {
        return (0, Yv.c)(this, JW)[JW](), await (0, Yv.c)(this, OW)[OW](pF), !1
      }
    }

    function nW() {
      return this.deps.core.DWF(0), 1 === this.deps.core.DWF(1) || ((0, Yv.c)(this, JW)[JW](), this.deps.failed(Ev), !1)
    }

    function BW() {
      (0, Yv.c)(this, rv)[rv] && (0, Yv.c)(this, yW)[yW](gF.Uc.Prefs, xv((0, Yv.c)(this, rv)[rv].on, (0, Yv.c)(this, rv)[rv].seconds)), (0, Yv.c)(this, kv)[kv] && (0, Yv.c)(this, oW)[oW]((0, Yv.c)(this, kv)[kv])
    }

    function AW() {
      return Vv({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var FF, jF;
          return null !== (FF = null === (jF = (0, Yv.c)(this, rv)[rv]) || void 0 === jF ? void 0 : jF.seconds) && void 0 !== FF ? FF : 0
        },
        trapped: () => (0, Yv.c)(this, ev)[ev],
        busy: () => (0, Yv.c)(this, tW)[tW](),
        loadInFlight: () => (0, Yv.c)(this, wv)[wv],
        xl: () => (0, Yv.c)(this, Gv)[Gv],
        unload: () => {
          (0, Yv.c)(this, JW)[JW]()
        },
        load: () => (0, Yv.c)(this, zW)[zW]()
      })
    }

    function UW(FF, jF) {
      (0, Yv.c)(this, Nv)[Nv] ? (0, Yv.c)(this, Nv)[Nv].push([FF, jF]): (0, Yv.c)(this, YW)[YW](((pF, HF) => {
        const oF = pF.ftF(jF.length);
        0 !== oF && (new Uint8Array(HF.buffer, oF, jF.length).set(jF), pF.command(FF, jF.length))
      }))
    }

    function eW() {
      (0, Yv.c)(this, cv)[cv]++, (0, Yv.c)(this, gW)[gW]("Wq"), (0, Yv.c)(this, HW)[HW].stop(), this.deps.core.DWF(0), (0, Yv.c)(this, RW)[RW](), (0, Yv.c)(this, ev)[ev] || ((0, Yv.c)(this, Bv)[Bv] = null, this.deps.unload())
    }

    function GW() {
      (0, Yv.c)(this, YW)[YW]((FF => {
        FF.free()
      })), (0, Yv.c)(this, Av)[Av] = null, (0, Yv.c)(this, Uv)[Uv] = null, (0, Yv.c)(this, pW)[pW] = null
    }

    function SW() {
      var FF;
      const jF = this.deps.coreBuffer();
      return (null === (FF = (0, Yv.c)(this, FW)[FW]) || void 0 === FF ? void 0 : FF.buffer) !== jF && ((0, Yv.c)(this, FW)[FW] = new Uint8Array(jF)), (0, Yv.c)(this, FW)[FW]
    }

    function wW() {
      var FF;
      const jF = this.deps.coreBuffer();
      return (null === (FF = (0, Yv.c)(this, jW)[jW]) || void 0 === FF ? void 0 : FF.buffer) !== jF && ((0, Yv.c)(this, jW)[jW] = new Uint32Array(jF, 0, jF.byteLength >>> 2)), (0, Yv.c)(this, jW)[jW]
    }

    function cW(FF) {
      var jF;
      const pF = FF.buffer;
      return (null === (jF = (0, Yv.c)(this, pW)[pW]) || void 0 === jF ? void 0 : jF.buffer) !== pF && ((0, Yv.c)(this, pW)[pW] = new Uint8Array(pF)), (0, Yv.c)(this, pW)[pW]
    }
    async function uW(FF) {
      await this.deps.staleOr(FF, (() => {
        this.deps.failed(Ev)
      }))
    }

    function rW(FF) {
      const jF = (0, Yv.c)(this, Av)[Av],
        pF = (0, Yv.c)(this, Uv)[Uv];
      if (jF && pF) return (0, Yv.c)(this, XW)[XW]((() => FF(jF, pF)))
    }

    function kW(FF) {
      if (!(0, Yv.c)(this, ev)[ev]) try {
        return FF()
      } catch (jF) {
        if (!(0, Yv.c)(this, QW)[QW](jF)) throw jF;
        return
      }
    }

    function PW(FF) {
      return FF instanceof WebAssembly.RuntimeError && ((0, Yv.c)(this, ev)[ev] = !0, (0, Yv.c)(this, Av)[Av] = null, (0, Yv.c)(this, Uv)[Uv] = null, (0, Yv.c)(this, pW)[pW] = null, (0, Yv.c)(this, Bv)[Bv] = null, (0, Yv.c)(this, Pv)[Pv] = null, (0, Yv.c)(this, gW)[gW]("trapped"), this.deps.core.DWF(0), (0, Yv.c)(this, HW)[HW].stop(), this.deps.crash(this.deps.markTrapped(FF)), this.deps.failed(dv), !0)
    }
    var NW = pF(41067);
    const Ft = new Map([
      ["skyblock", () => pF.e(63).then((() => pF(41064)))]
    ]);

    function jt(FF) {
      const jF = Ft.get(FF);
      return jF ? jF().then((() => {
        const jF = (0, NW.c)(FF);
        if (!jF) throw new Error(`${FF}'s replay hook module registered no hook`);
        return jF
      })) : null
    }
    class pt {
      constructor(FF) {
        this.deps = FF, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(FF) {
        if (this.pending.clear(), FF === this.game && null !== this.hook) return void(this.all = !0);
        const jF = ++this.generation;
        this.game = FF, this.hook = null, this.all = !1;
        const pF = this.deps.loadHook(FF);
        null === pF || void 0 === pF || pF.then((FF => {
          jF === this.generation && (this.hook = FF, this.all = !0)
        }), (FF => {
          jF === this.generation && this.deps.onError(FF)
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
          hook: jF
        } = this;
        if (null === jF || !FF || !this.all && 0 === this.pending.size) return;
        const pF = this.deps.cmd();
        if (null === pF) return;
        const {
          api: HF
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: FF,
            count: jF
          } = pH(HF, this.ids);
          this.ids = FF;
          for (let pF = 0; pF < jF; pF++) this.pending.set(FF[pF], !0)
        }
        const oF = this.ids = HH(this.ids, this.pending.size);
        let vF = 0;
        for (const zF of this.pending.keys()) oF[vF++] = zF;
        const WF = [],
          tF = oH(HF, oF, vF, ((FF, jF) => {
            null !== jF && WF.push({
              serverId: FF,
              info: jF,
              spawned: !0 === this.pending.get(FF)
            })
          }));
        if (tF) {
          this.pending.clear();
          for (const {
              serverId: FF,
              info: HF,
              spawned: oF
            }
            of WF) try {
            jF(HF, {
              setFacingTolerance: jF => {
                null === jF && oF || Op(pF, FF, jF) || this.pending.set(FF, oF)
              }
            })
          } catch (KF) {
            this.deps.onError(KF)
          }
        }
      }
    }
    var Ht = (0, Xv.e)("bindings"),
      ot = (0, Xv.e)("module"),
      vt = (0, Xv.e)("memory"),
      Wt = (0, Xv.e)("trapped"),
      tt = (0, Xv.e)("generation"),
      Kt = (0, Xv.e)("loading"),
      zt = (0, Xv.e)("lend"),
      Ct = (0, Xv.e)("givenUp"),
      qt = (0, Xv.e)("afterSave"),
      gt = (0, Xv.e)("opens"),
      it = (0, Xv.e)("saveAskedAt"),
      lt = (0, Xv.e)("unload"),
      st = (0, Xv.e)("dropModule"),
      Zt = (0, Xv.e)("loadFailed"),
      yt = (0, Xv.e)("saveReadsBody"),
      Jt = (0, Xv.e)("command"),
      Rt = (0, Xv.e)("call"),
      Dt = (0, Xv.e)("guard"),
      ht = (0, Xv.e)("trapOn");
    class bt {
      constructor(FF) {
        this.deps = FF, Object.defineProperty(this, ht, {
          value: Tt
        }), Object.defineProperty(this, Dt, {
          value: Mt
        }), Object.defineProperty(this, Rt, {
          value: It
        }), Object.defineProperty(this, Jt, {
          value: mt
        }), Object.defineProperty(this, yt, {
          get: Qt,
          set: void 0
        }), Object.defineProperty(this, Zt, {
          value: Xt
        }), Object.defineProperty(this, st, {
          value: Yt
        }), Object.defineProperty(this, lt, {
          value: Ot
        }), Object.defineProperty(this, Ht, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ot, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vt, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Wt, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, tt, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Kt, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, zt, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ct, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qt, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gt, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, it, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Yv.c)(this, ot)[ot] && null === (0, Yv.c)(this, qt)[qt]
      }
      async open(FF, jF) {
        if ((0, Yv.c)(this, Wt)[Wt]) return gF.ed.ModuleTrap;
        let pF = (0, Yv.c)(this, Ht)[Ht];
        if (!pF) {
          const FF = (0, Yv.c)(this, tt)[tt];
          (0, Yv.c)(this, Kt)[Kt]++;
          try {
            pF = await this.deps.load()
          } catch (oF) {
            return (0, Yv.c)(this, Kt)[Kt]--, FF !== (0, Yv.c)(this, tt)[tt] ? "stopped" : (0, Yv.c)(this, Zt)[Zt](oF, jF)
          }
          if ((0, Yv.c)(this, Kt)[Kt]--, FF !== (0, Yv.c)(this, tt)[tt]) return (0, Yv.c)(this, Ht)[Ht] || 0 !== (0, Yv.c)(this, Kt)[Kt] || (0, Yv.c)(this, Wt)[Wt] || this.deps.unload(), "stopped";
          if ((0, Yv.c)(this, Wt)[Wt]) return gF.ed.ModuleTrap;
          const HF = pF.MWF(),
            vF = this.deps.core.TWF();
          if (HF !== vF) return (0, Yv.c)(this, Zt)[Zt](new Error(`replay port version ${HF}, the core's ${vF}`), jF);
          (0, Yv.c)(this, Ht)[Ht] = pF
        }
        if (!(0, Yv.c)(this, ot)[ot]) {
          const FF = pF;
          if (!(0, Yv.c)(this, Dt)[Dt]((() => {
              (0, Yv.c)(this, ot)[ot] = new FF.ntF, (0, Yv.c)(this, vt)[vt] = FF.BtF()
            }))) return gF.ed.ModuleTrap
        }
        let HF = !1;
        return (0, Yv.c)(this, Rt)[Rt](((jF, pF) => {
          null !== (0, Yv.c)(this, qt)[qt] && jF.step(0, 0);
          const oF = jF.stage(FF.length);
          0 !== oF && (new Uint8Array(pF.buffer, oF, FF.length).set(FF), jF.open(), (0, Yv.c)(this, Ct)[Ct] = (0, Yv.c)(this, zt)[zt], (0, Yv.c)(this, qt)[qt] = null, (0, Yv.c)(this, gt)[gt]++, HF = !0)
        })) ? HF ? "opening" : gF.ed.TooLarge : gF.ed.ModuleTrap
      }
      beforeFrame(FF) {
        const jF = (0, Yv.c)(this, ot)[ot],
          pF = (0, Yv.c)(this, vt)[vt];
        if (!jF || !pF || null !== (0, Yv.c)(this, qt)[qt]) return;
        const {
          core: HF
        } = this.deps, oF = HF.QWF(FF);
        if (oF < 0) return;
        const vF = Math.floor(oF);
        let WF, tF;
        try {
          WF = jF.step(vF, oF - vF), tF = jF.atF()
        } catch (zF) {
          return void(0, Yv.c)(this, ht)[ht](zF)
        }
        const KF = HF.JWF(1, WF);
        if (0 === KF) {
          const FF = (0, Yv.c)(this, Rt)[Rt]((FF => {
            FF.close()
          }));
          if (!FF) return;
          return (0, Yv.c)(this, yt)[yt] ? (0, Yv.c)(this, qt)[qt] = "drop" : (0, Yv.c)(this, st)[st](), void HF.XWF(gF.ed.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), KF, WF).set(new Uint8Array(pF.buffer, tF, WF))
      }
      play() {
        (0, Yv.c)(this, Jt)[Jt]((FF => {
          FF.play()
        }))
      }
      pause() {
        (0, Yv.c)(this, Jt)[Jt]((FF => {
          FF.pause()
        }))
      }
      seek(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Yv.c)(this, Jt)[Jt]((pF => {
          pF.seek(FF, jF)
        }))
      }
      setMark(FF, jF) {
        return (0, Yv.c)(this, Jt)[Jt]((pF => {
          pF.AtF(FF, jF)
        }))
      }
      addKeyframe(FF, jF) {
        return (0, Yv.c)(this, Jt)[Jt]((pF => {
          pF.UtF(FF[0], FF[1], FF[2], jF[0], jF[1], jF[2])
        }))
      }
      setKeyframe(FF, jF) {
        return (0, Yv.c)(this, Jt)[Jt]((pF => {
          pF.etF(FF, jF)
        }))
      }
      moveKeyframe(FF, jF) {
        return (0, Yv.c)(this, Jt)[Jt]((pF => {
          pF.GtF(FF, jF)
        }))
      }
      deleteKeyframes(FF, jF) {
        return (0, Yv.c)(this, Jt)[Jt]((pF => {
          pF.StF(FF, jF)
        }))
      }
      crop(FF, jF) {
        return null === (0, Yv.c)(this, zt)[zt] && (0, Yv.c)(this, Jt)[Jt]((pF => {
          pF.crop(FF, jF)
        }))
      }
      beginSave() {
        const FF = (0, Yv.c)(this, it)[it];
        if ((0, Yv.c)(this, it)[it] = null, null !== FF && FF !== (0, Yv.c)(this, gt)[gt]) return null;
        let jF = 0,
          pF = null;
        if ((0, Yv.c)(this, Rt)[Rt](((FF, HF) => {
            jF = FF.save(), 0 !== jF && (pF = new Uint8Array(HF.buffer, FF.wtF(), FF.ctF()).slice())
          })), 0 === jF || !pF) return null;
        const HF = {
          headLen: jF,
          editState: pF,
          givenUp: () => (0, Yv.c)(this, Ct)[Ct] === HF,
          head: (FF, jF) => {
            if ((0, Yv.c)(this, zt)[zt] !== HF || !(0, Yv.c)(this, yt)[yt]) return null;
            let pF = null;
            return (0, Yv.c)(this, Rt)[Rt](((HF, oF) => {
              const vF = HF.utF();
              0 !== vF && FF >= 0 && jF >= 0 && FF + jF <= vF && (pF = new Uint8Array(oF.buffer, HF.rtF() + FF, jF))
            })), pF
          },
          end: () => {
            if ((0, Yv.c)(this, zt)[zt] !== HF) return;
            (0, Yv.c)(this, zt)[zt] = null, (0, Yv.c)(this, Ct)[Ct] = null, (0, Yv.c)(this, Rt)[Rt]((FF => {
              FF.ktF()
            }));
            const FF = (0, Yv.c)(this, qt)[qt];
            (0, Yv.c)(this, qt)[qt] = null, "unload" === FF ? (0, Yv.c)(this, lt)[lt]() : "drop" === FF && (0, Yv.c)(this, st)[st]()
          }
        };
        return (0, Yv.c)(this, zt)[zt] = HF, HF
      }
      askSave() {
        (0, Yv.c)(this, it)[it] = (0, Yv.c)(this, gt)[gt]
      }
      setSpeed(FF) {
        (0, Yv.c)(this, Jt)[Jt]((jF => {
          jF.PtF(FF)
        }))
      }
      setCameraMode(FF) {
        (0, Yv.c)(this, Jt)[Jt]((jF => {
          jF.NtF(FF)
        }))
      }
      close() {
        (0, Yv.c)(this, Jt)[Jt]((FF => {
          FF.close()
        }))
      }
      stop() {
        (0, Yv.c)(this, tt)[tt]++, (0, Yv.c)(this, yt)[yt] && ((0, Yv.c)(this, Rt)[Rt]((FF => {
          FF.close()
        })), (0, Yv.c)(this, ot)[ot]) ? (0, Yv.c)(this, qt)[qt] = "unload" : (0, Yv.c)(this, lt)[lt]()
      }
    }

    function Ot() {
      (0, Yv.c)(this, st)[st](), (0, Yv.c)(this, Wt)[Wt] || ((0, Yv.c)(this, Ht)[Ht] = null, this.deps.unload())
    }

    function Yt() {
      (0, Yv.c)(this, Rt)[Rt]((FF => {
        FF.free()
      })), (0, Yv.c)(this, ot)[ot] = null, (0, Yv.c)(this, vt)[vt] = null
    }
    async function Xt(FF, jF) {
      return await this.deps.staleOr(FF, (() => {}), {
        beforeReload: jF
      }) ? "reloading" : gF.ed.ModuleLoad
    }

    function Qt() {
      return null !== (0, Yv.c)(this, zt)[zt] && (0, Yv.c)(this, Ct)[Ct] !== (0, Yv.c)(this, zt)[zt]
    }

    function mt(FF) {
      return null === (0, Yv.c)(this, qt)[qt] && (0, Yv.c)(this, Rt)[Rt](FF)
    }

    function It(FF) {
      const jF = (0, Yv.c)(this, ot)[ot],
        pF = (0, Yv.c)(this, vt)[vt];
      return !(!jF || !pF) && (0, Yv.c)(this, Dt)[Dt]((() => {
        FF(jF, pF)
      }))
    }

    function Mt(FF) {
      if ((0, Yv.c)(this, Wt)[Wt]) return !1;
      try {
        return FF(), !0
      } catch (jF) {
        return (0, Yv.c)(this, ht)[ht](jF), !1
      }
    }

    function Tt(FF) {
      if (!(FF instanceof WebAssembly.RuntimeError)) throw FF;
      (0, Yv.c)(this, Wt)[Wt] = !0, (0, Yv.c)(this, ot)[ot] = null, (0, Yv.c)(this, vt)[vt] = null, (0, Yv.c)(this, Ht)[Ht] = null, this.deps.crash(this.deps.markTrapped(FF)), this.deps.core.XWF(gF.ed.ModuleTrap)
    }
    var Lt = pF(7763),
      xt = pF(43643);
    const ft = "[bloxd-wasm-client]";
    const Vt = String(Fv);

    function Et(FF) {
      return null === FF || FF === Vt ? void 0 : FF
    }

    function dt(FF) {
      var jF, pF, HF, oF, vF, tF, KF;
      switch (FF.what) {
        case gF.md.FlyingText: {
          let jF;
          try {
            jF = JSON.parse(FF.contentJson)
          } catch (zF) {
            return void console.warn(`${ft} a replay's flying text isn't JSON`, zF)
          }
          WF.l.Hq("forceFlyingMiddleMessage", {
            content: jF,
            SF: FF.SF,
            angle: FF.angle,
            wF: FF.wF
          });
          break
        }
        case gF.md.PlayerKilled:
          (0, xt.d)({
            kind: "killed",
            body: {
              deadEId: null !== (jF = Et(FF.dead)) && void 0 !== jF ? jF : "",
              killerEId: Et(FF.killer),
              withItem: null !== (pF = FF.withItem) && void 0 !== pF ? pF : "",
              killstreak: FF.killstreak
            }
          });
          break;
        case gF.md.Killfeed:
          (0, xt.d)({
            kind: "custom",
            body: {
              killer: {
                eId: Et(FF.killerId),
                name: null !== (HF = FF.killerName) && void 0 !== HF ? HF : void 0,
                colour: null !== (oF = FF.killerColour) && void 0 !== oF ? oF : void 0
              },
              victim: {
                eId: Et(FF.victimId),
                name: null !== (vF = FF.victimName) && void 0 !== vF ? vF : void 0,
                colour: null !== (tF = FF.victimColour) && void 0 !== tF ? tF : void 0
              },
              withItem: null !== (KF = FF.withItem) && void 0 !== KF ? KF : ""
            }
          })
      }
    }
    const nt = "[bloxd-wasm-client]";

    function Bt(FF) {
      if (void 0 === FF || null === FF || "" === FF) return null;
      const jF = Number(FF);
      return Number.isInteger(jF) && jF > Fv && jF <= 2147483647 ? jF : null
    }

    function At(FF) {
      return {
        id: Bt(FF.eId),
        name: "string" === typeof FF.name ? FF.name : null,
        colour: "string" === typeof FF.colour ? FF.colour : null
      }
    }

    function Ut(FF) {
      const jF = (0, Cv.m)(CH.mc.PlayerKilled, (jF => {
          var pF, HF;
          const oF = (0, zv.i)(jF);
          if (!(0, zv.b)(oF)) return;
          const {
            deadEId: vF,
            killerEId: WF,
            withItem: tF,
            killstreak: KF
          } = oF;
          FF.recordPlayerKilled(null !== (pF = Bt(vF)) && void 0 !== pF ? pF : Fv, null !== (HF = Bt(WF)) && void 0 !== HF ? HF : Fv, "number" === typeof KF ? KF : 0, "string" === typeof tF ? tF : "")
        })),
        pF = (0, Cv.m)(CH.mc.CustomKillfeed, (jF => {
          const pF = (0, zv.i)(jF);
          if (!(0, zv.b)(pF) || !(0, zv.b)(pF.killer) || !(0, zv.b)(pF.victim)) return;
          const {
            killer: HF,
            victim: oF,
            withItem: vF
          } = pF;
          FF.recordKillfeed(At(HF), At(oF), "string" === typeof vF ? vF : null)
        }));
      return () => {
        jF(), pF()
      }
    }

    function et(FF) {
      let jF = null;
      const pF = () => {
        const {
          enableClipping: pF,
          clipDurationSeconds: oF
        } = HF.e.get("clientEscMenuOptions"), vF = `${pF}:${oF}`;
        vF !== jF && (jF = vF, FF.recorder.setPrefs(pF, oF))
      };
      return pF(), (0, WF.p)("appManagerUpdated|clientEscMenuOptions", pF)
    }
    const Gt = "replayModule",
      St = "recorderModule",
      wt = 64 << 20;

    function ct(FF, jF, pF) {
      return function() {
        return FF.isStopped ? pF : jF(...arguments)
      }
    }
    const ut = {
      open: () => Promise.reject(new Error(Go.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function rt() {
      return pF.e(81).then((() => pF(65722)))
    }

    function kt(FF) {
      (0, Go.k)({
        text: FF,
        type: "Error"
      })
    }
    class Pt {
      constructor(FF) {
        this.deps = FF, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: jF,
          api: HF,
          core: oF
        } = FF, vF = () => FF.memory().buffer, WF = () => jF.isStopped ? null : jF.rings.cmd, tF = ct(jF, ((FF, jF) => oF.JWF(FF, jF)), 0), KF = () => oF.TWF();
        let zF = null;
        this.replay = new bt({
          core: {
            QWF: ct(jF, (FF => oF.QWF(FF)), -1),
            JWF: tF,
            TWF: KF,
            XWF: ct(jF, (FF => {
              oF.XWF(FF)
            }), void 0)
          },
          coreBuffer: vF,
          load: async () => (zF = await pF.e(82).then((() => pF(65734))), zF.loadReplayModule()),
          unload: () => {
            var FF;
            null === (FF = zF) || void 0 === FF || FF.unloadReplayModule()
          },
          markTrapped: FF => zF ? zF.markReplayTrapped(FF) : new Error(String(FF)),
          staleOr: (jF, pF, HF) => FF.staleOr(Gt, jF, pF, HF),
          crash: jF => {
            FF.reportFault(Gt, jF)
          }
        });
        let CF = null;
        this.recorder = new mW({
          core: {
            DWF: ct(jF, (FF => oF.DWF(FF)), 0),
            hWF: ct(jF, (FF => oF.hWF(FF)), 0),
            JWF: tF,
            TWF: KF
          },
          coreCommand: (FF, jF) => {
            var pF, HF;
            return null !== (pF = null === (HF = WF()) || void 0 === HF ? void 0 : HF.writeCmd(FF, 0, jF)) && void 0 !== pF && pF
          },
          coreBuffer: vF,
          load: async () => (CF = await rt(), CF.loadRecorderModule()),
          prefetch: () => {
            rt().then((FF => FF.prefetchRecorderModule())).catch((FF => {
              console.warn(`${nt} the recorder module didn't prefetch, so a save loads it:`, FF)
            }))
          },
          unload: () => {
            var FF;
            null === (FF = CF) || void 0 === FF || FF.unloadRecorderModule()
          },
          markTrapped: FF => CF ? CF.markRecorderTrapped(FF) : new Error(String(FF)),
          memoryBytes: () => {
            var FF, jF;
            return null !== (FF = null === (jF = CF) || void 0 === jF ? void 0 : jF.recorderMemoryBytes()) && void 0 !== FF ? FF : 0
          },
          staleOr: (jF, pF) => FF.staleOr(St, jF, pF),
          crash: jF => {
            FF.reportFault(St, jF)
          },
          allowed: () => !0 === FF.options.get("canRecordReplays"),
          failed: FF => {
            this.runtime.recorder.stopped(), kt(FF)
          },
          events: (FF, jF) => {
            this.runtime.recorderEvents(FF, jF)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: kt,
          unixNow: () => Date.now()
        });
        const qF = new No({
          core: {
            SWF: ct(jF, (FF => oF.SWF(FF)), 0),
            OWF: ct(jF, (() => {
              oF.OWF()
            }), void 0),
            qy: ct(jF, (() => oF.qy()), 0),
            mWF: ct(jF, (() => oF.mWF()), 0)
          },
          buffer: vF,
          apiView: () => HF.apiView,
          cmd: WF,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new pt({
          api: HF,
          cmd: WF,
          loadHook: jt,
          onError: FF => {
            console.warn(`${nt} the recorded game's replay hooks:`, FF)
          }
        });
        const gF = new Kv({
          client: qF,
          buffer: vF,
          setHoldDraws: FF => {
            jF.setHoldDraws(FF)
          },
          notify: Go.k,
          onRecorderState: () => {
            var FF;
            null === (FF = (0, wo.f)()) || void 0 === FF || FF.recorderChanged()
          },
          onViewerChange: () => {
            var FF;
            null === (FF = (0, wo.f)()) || void 0 === FF || FF.viewerChanged()
          },
          onReplayOption: jF => {
            ! function(FF, jF) {
              var pF, HF;
              const oF = CH.xb[jF.key];
              if (void 0 === oF) return;
              let vF = null !== (pF = jF.value) && void 0 !== pF ? pF : JSON.parse(JSON.stringify(null !== (HF = Lt.d[oF]) && void 0 !== HF ? HF : null));
              if (null !== jF.value && jF.key < CH.Ub.Environment && "string" === typeof vF) try {
                vF = JSON.parse(vF)
              } catch (WF) {
                return void console.warn(`${ft} a replay's ${oF} isn't JSON`, WF)
              }
              FF.applyNewClientOptions({
                [oF]: vF
              })
            }(FF.options, jF)
          },
          onReplayUiEvent: dt,
          onReplayOpened: jF => {
            this.entityHooks.opened((0, mF.Yb)(jF)), FF.replayShaderPack(jF)
          },
          meshPending: () => {
            var FF, pF;
            return null !== (FF = null === (pF = jF.lastHeader) || void 0 === pF ? void 0 : pF.renderPending) && void 0 !== FF ? FF : 0
          },
          viewerOpen: So.c,
          download: FF => {
            (0, Uo.k)(FF)
          },
          canDownload: Uo.j
        });
        this.runtime = gF, HF.replay = gF.sink, (0, wo.s)(gF);
        const iF = new iv({
          live: () => {
            var FF;
            return !jF.isStopped && !0 === (null === (FF = gF.currentViewer) || void 0 === FF ? void 0 : FF.inPlayback)
          },
          cmd: WF,
          dragScale: bv
        });
        this.freecam = iF, (0, wo.q)(iF), this.recordedOptions = function(FF, jF) {
          const pF = CH.xb,
            HF = pF.map(((pF, HF) => jF.subscribe(pF, (jF => {
              FF.setOption(HF, jF)
            }))));
          return {
            sendAll() {
              FF.setAllOptions(pF.map((FF => jF.get(FF))))
            },
            stop() {
              for (const FF of HF) FF()
            }
          }
        }(gF.recorder, FF.options), this.stops = [(0, DH.q)((FF => {
          iF.flush();
          try {
            this.replay.beforeFrame(FF)
          } catch (jF) {
            this.deps.reportFault("replayFrame", jF)
          }
        })), (0, DH.z)(((FF, jF) => {
          try {
            this.recorder.afterFrame(), jF && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (pF) {
            this.deps.reportFault("recorderFrame", pF)
          }
          try {
            gF.afterFrame(FF)
          } catch (pF) {
            this.deps.reportFault("replayRuntime", pF)
          }
        })), et(gF), () => {
          this.recordedOptions.stop()
        }, Ut(gF.recorder), (0, qv.g)((FF => {
          let {
            action: jF,
            down: pF
          } = FF;
          var HF;
          pF && (null === (HF = (0, wo.f)()) || void 0 === HF || HF.keyDown(jF))
        }))];
        const lF = () => {
          const FF = gF.currentViewer;
          return !0 === (null === FF || void 0 === FF ? void 0 : FF.isOpen) ? FF : null
        };
        (0, eo.d)({
          open: (FF, jF) => this.open(FF, jF),
          replayKey: () => {
            var FF, jF;
            return null !== (FF = null === (jF = lF()) || void 0 === jF ? void 0 : jF.id) && void 0 !== FF ? FF : null
          },
          maxBytes: wt,
          saveRefusal: () => {
            var FF, jF;
            return null !== (FF = null === (jF = lF()) || void 0 === jF ? void 0 : jF.saveRefusal) && void 0 !== FF ? FF : null
          },
          encode: () => {
            var FF, jF;
            return null !== (FF = null === (jF = lF()) || void 0 === jF ? void 0 : jF.save()) && void 0 !== FF ? FF : Promise.resolve(null)
          },
          fileHandle: () => {
            var FF, jF;
            return null !== (FF = null === (jF = gF.currentViewer) || void 0 === jF ? void 0 : jF.fileHandle) && void 0 !== FF ? FF : null
          },
          markSaved: (FF, jF) => {
            var pF;
            null === (pF = gF.currentViewer) || void 0 === pF || pF.markSaved(FF, jF)
          }
        })
      }
      netEvent(FF) {
        if ("connection" === FF.type)
          if (FF.phase === gF.B.Activated) {
            this.activeConn = FF.conn;
            const jF = this.deps.sessionInfo(FF.conn);
            null !== jF && (this.runtime.activated({
              lobbyType: (0, IF.v)(jF.lobbyName),
              gameNameWithVariation: jF.gameNameWithVariation,
              lobbyName: jF.lobbyName
            }), this.recordedOptions.sendAll())
          } else FF.phase !== gF.B.Left && FF.phase !== gF.B.Closed || FF.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const FF of this.stops) FF();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, wo.n)() === this.runtime && (0, wo.s)(null), (0, wo.j)() === this.freecam && (0, wo.q)(null), (0, eo.d)(ut), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(FF, jF) {
        const {
          running: pF
        } = this.deps;
        if (pF.isStopped) throw new Error(Go.c.coreStopped.text);
        if (FF.byteLength > wt) throw new Error(Go.c.cantOpen.text);
        let HF;
        try {
          HF = await async function(FF) {
            const jF = await FF.loadViewer();
            return jF.inPlayback || (0, DH.H)().leaveGame(null), jF
          }(this.runtime)
        } catch (oF) {
          throw console.warn(`${nt} the replay viewer didn't load`, oF), new Error(Go.c.viewerLoadFailed.text)
        }
        if (pF.isStopped) throw new Error(Go.c.coreStopped.text);
        await HF.open(FF, jF)
      }
    }
    var Nt = pF(38309),
      FK = pF(38405),
      jK = pF(43582),
      pK = pF(43612),
      HK = pF(2533);
    const oK = [1e3, 3e3, 9e3];
    class vK {
      constructor(FF) {
        this.host = FF, this.sets = new Map, this.table = [], this.generation = 0, this.xl = !1
      }
      onEvent(FF) {
        const jF = function(FF) {
          if (FF.byteLength !== gF.zd) return null;
          const jF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
          return {
            want: jF.getUint16(0, !0),
            release: jF.getUint16(2, !0)
          }
        }(FF);
        jF && !this.xl && (jF.release !== gF.Ad && this.release(jF.release), jF.want !== gF.Ad && this.want(jF.want))
      }
      reset(FF) {
        if (!this.xl) {
          for (const [FF, jF] of this.sets) "ready" === jF.state && this.releaseAll(jF.distinct), this.sets.delete(FF);
          this.table = FF, this.generation++
        }
      }
      dispose() {
        if (this.xl) return;
        this.xl = !0, this.generation++, this.table = [];
        const FF = [...this.sets.values()];
        this.sets.clear();
        let jF = null;
        for (const HF of FF)
          for (const FF of "ready" === HF.state ? HF.distinct : []) try {
            this.host.QvF(FF)
          } catch (pF) {
            jF ??= {
              error: pF
            }
          }
        if (jF) throw jF.error
      }
      isReady(FF) {
        var jF;
        return "ready" === (null === (jF = this.sets.get(FF)) || void 0 === jF ? void 0 : jF.state)
      }
      want(FF) {
        const jF = this.sets.get(FF);
        if ("loading" === (null === jF || void 0 === jF ? void 0 : jF.state)) return jF.wanted = !0, void this.capAnswer(FF, jF);
        if ("ready" === (null === jF || void 0 === jF ? void 0 : jF.state)) return void this.host.sendReady(tK(FF, jF.images, jF.size));
        const pF = this.table[FF];
        if (!pF || 1 !== pF.urls.length && pF.urls.length !== CH.ic.CubeFaces) return this.host.sendReady(KK(FF)), void this.host.onLoadFailed(FF, "", new Error(`no image set ${FF}`));
        const HF = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(FF, HF), this.load(FF, pF, HF, this.generation, 0), this.capAnswer(FF, HF)
      }
      capAnswer(FF, jF) {
        this.host.wait(4e3, (() => {
          this.sets.get(FF) === jF && jF.wanted && this.host.sendReady(KK(FF))
        }))
      }
      load(FF, jF, pF, HF, oF) {
        const vF = [...new Set(jF.urls)];
        Promise.allSettled(vF.map((FF => this.host.loadImage(FF, jF.orientation)))).then((WF => {
          const tF = WF.flatMap((FF => "fulfilled" === FF.status ? [FF.value] : [])),
            KF = HF === this.generation && this.sets.get(FF) === pF,
            zF = WF.findIndex((FF => "rejected" === FF.status));
          if (!KF || !pF.wanted) return this.xl ? void this.releaseAfterDispose(tF.map(WK)) : (this.releaseAll(tF.map(WK)), void(KF && this.sets.delete(FF)));
          zF < 0 ? this.loaded(FF, jF, vF, tF) : (this.releaseAll(tF.map(WK)), this.host.sendReady(KK(FF)), oF < oK.length ? this.host.wait(oK[oF], (() => {
            HF === this.generation && this.sets.get(FF) === pF && (pF.wanted ? this.load(FF, jF, pF, HF, oF + 1) : this.sets.delete(FF))
          })) : (this.sets.delete(FF), this.host.onLoadFailed(FF, vF[zF], WF[zF].reason)))
        }))
      }
      loaded(FF, jF, pF, HF) {
        const [oF] = HF, vF = [oF.width, oF.height], WF = HF.every((FF => FF.width === vF[0] && FF.height === vF[1])), tF = jF.urls.length === CH.ic.CubeFaces;
        if (!WF || vF[0] <= 0 || vF[1] <= 0 || vF[0] > 65535 || vF[1] > 65535 || tF && vF[0] !== vF[1]) {
          this.releaseAll(HF.map(WK)), this.sets.delete(FF), this.host.sendReady(KK(FF));
          const pF = HF.map((FF => `${FF.width}x${FF.height}`));
          return void this.host.onLoadFailed(FF, jF.urls[0], new Error(`set ${FF}'s images can't make its texture: ${pF.join(", ")}`))
        }
        const KF = jF.urls.map((FF => HF[pF.indexOf(FF)].id)),
          zF = HF.map(WK);
        this.sets.set(FF, {
          state: "ready",
          images: KF,
          distinct: zF,
          size: vF
        }), this.host.sendReady(tK(FF, KF, vF))
      }
      release(FF) {
        const jF = this.sets.get(FF);
        "loading" === (null === jF || void 0 === jF ? void 0 : jF.state) ? jF.wanted = !1: "ready" === (null === jF || void 0 === jF ? void 0 : jF.state) && (this.releaseAll(jF.distinct), this.sets.delete(FF))
      }
      releaseAll(FF) {
        for (const jF of FF) this.host.QvF(jF)
      }
      releaseAfterDispose(FF) {
        for (const jF of FF) try {
          this.host.QvF(jF)
        } catch {}
      }
    }

    function WK(FF) {
      return FF.id
    }

    function tK(FF, jF, pF) {
      const HF = new Uint8Array(CH.ic.SkyImagesReadyBytes),
        oF = new DataView(HF.buffer);
      return oF.setUint16(0, FF, !0), oF.setUint16(2, jF.length, !0), oF.setUint16(4, pF[0], !0), oF.setUint16(6, pF[1], !0), jF.slice(0, CH.ic.CubeFaces).forEach(((FF, jF) => {
        oF.setUint32(8 + 4 * jF, FF, !0)
      })), HF
    }

    function KK(FF) {
      const jF = new Uint8Array(CH.ic.SkyImagesReadyBytes),
        pF = new DataView(jF.buffer);
      return pF.setUint16(0, FF, !0), pF.setUint16(2, CH.ic.Failed, !0), jF
    }
    let zK = Promise.resolve();
    async function CK(FF, jF) {
      let pF;
      try {
        pF = await (0, HK.J)(FF)
      } catch (vF) {
        throw new jK.d("fetch", FF, {
          cause: vF
        })
      }
      const HF = zK.then((() => async function(FF, jF) {
        const pF = new Blob([FF.slice()]);
        let HF = await createImageBitmap(pF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: jF
        });
        const oF = 1024 / Math.max(HF.width, HF.height);
        if (oF < 1) {
          const FF = HF;
          try {
            HF = await createImageBitmap(FF, {
              resizeWidth: Math.max(1, Math.round(FF.width * oF)),
              resizeHeight: Math.max(1, Math.round(FF.height * oF)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            FF.close()
          }
        }
        return HF
      }(pF, jF)));
      let oF;
      zK = HF.catch((() => {}));
      try {
        oF = await HF
      } catch (vF) {
        throw new jK.d("decode", FF, {
          cause: vF
        })
      }
      return {
        id: (0, jK.q)(oF),
        width: oF.width,
        height: oF.height
      }
    }
    var qK = pF(2443),
      gK = pF(35786),
      iK = pF(41624);
    const lK = qK.g.length,
      sK = new Set([...qK.g, "earth"]);

    function ZK(FF) {
      const jF = [],
        pF = [],
        HF = (FF, HF) => {
          if ("custom" === HF.type) {
            pF.push({
              id: FF,
              kind: CH.ic.KindCustom,
              set: jF.length,
              earth: null
            });
            const oF = [HF.px, HF.py, HF.pz, HF.nx, HF.ny, HF.nz];
            jF.push({
              urls: (0, iK.g)(oF),
              orientation: "none"
            })
          } else pF.push({
            id: FF,
            kind: CH.ic.KindEarth,
            set: 0,
            earth: HF
          })
        };
      qK.g.forEach(((jF, pF) => {
        var oF;
        HF(pF, null !== (oF = yK(FF[jF])) && void 0 !== oF ? oF : gK.p[jF])
      }));
      const oF = yK(FF.earth);
      "earth" === (null === oF || void 0 === oF ? void 0 : oF.type) && HF(lK, oF);
      const vF = new TextEncoder,
        WF = [],
        tF = [];
      for (const [iF, lF] of Object.entries(FF)) {
        const FF = sK.has(iF) ? null : yK(lF);
        if (null === FF) continue;
        const jF = vF.encode(iF);
        jF.length > 255 ? tF.push(`Ignoring texture pack skybox ${iF}, whose name is over 255 bytes`) : WF.length === CH.ic.MaxAdded ? tF.push(`Ignoring texture pack skybox ${iF}, past the ${CH.ic.MaxAdded} skies a pack can add`) : (WF.push(jF), HF(CH.ic.AddedId, FF))
      }
      const KF = jF.length;
      jF.push({
        urls: gK.h.map((FF => gK.l + FF)),
        orientation: "none"
      }), jF.push({
        urls: [gK.n],
        orientation: "flipY"
      }), jF.push({
        urls: [gK.d],
        orientation: "flipY"
      });
      const zF = CH.ic.SkyTableHeaderBytes + pF.length * CH.ic.SkyTableEntryBytes,
        CF = new Uint8Array(zF + WF.reduce(((FF, jF) => FF + 1 + jF.length), 0)),
        qF = new DataView(CF.buffer);
      qF.setUint16(0, KF, !0), qF.setUint16(2, KF + 1, !0), qF.setUint16(4, KF + 2, !0), qF.setUint16(6, pF.length, !0), pF.forEach(((FF, jF) => {
        const pF = CH.ic.SkyTableHeaderBytes + jF * CH.ic.SkyTableEntryBytes;
        qF.setUint16(pF, FF.id, !0), qF.setUint8(pF + 2, FF.kind);
        const HF = pF + 4;
        FF.earth ? function(FF, jF, pF) {
          const HF = FF;
          let oF = 0,
            vF = 0;
          for (const [WF, tF] of JK) {
            const FF = HF[WF];
            "number" === typeof FF && Number.isFinite(FF) && (jF.setFloat32(pF + 4 * tF, FF, !0), oF |= 1 << tF)
          }
          for (const [WF, tF, KF] of RK) {
            const FF = HF[WF];
            Array.isArray(FF) && 3 === FF.length && FF.every((FF => "number" === typeof FF && Number.isFinite(FF))) && (FF.forEach(((FF, HF) => {
              jF.setFloat32(pF + KF + 4 * HF, FF, !0)
            })), oF |= tF)
          }
          DK.forEach(((FF, vF) => {
            let [WF, tF] = FF;
            const KF = HF[WF];
            "number" === typeof KF && Number.isFinite(KF) && (jF.setFloat32(pF + CH.y.CameraOffsetAt + 4 * vF, KF, !0), oF |= tF)
          }));
          for (const [WF, tF] of hK) {
            const FF = HF[WF];
            null !== FF && void 0 !== FF && (oF |= tF, FF && (vF |= tF >>> 14))
          }
          jF.setUint32(pF + CH.y.PresentAt, oF, !0), jF.setUint8(pF + CH.y.FlagsAt, vF)
        }(FF.earth, qF, HF) : qF.setUint16(HF, FF.set, !0)
      }));
      let gF = zF;
      for (const iF of WF) CF[gF] = iF.length, CF.set(iF, gF + 1), gF += 1 + iF.length;
      return {
        payload: CF,
        sets: jF,
        leftOut: tF
      }
    }

    function yK(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const jF = FF;
      if ("earth" === jF.type) return FF;
      return "custom" === jF.type && ["px", "py", "pz", "nx", "ny", "nz"].every((FF => {
        const pF = jF[FF];
        return "string" === typeof pF && pF.length > 0
      })) ? FF : null
    }
    const JK = [
        ["inclination", CH.y.Inclination],
        ["turbidity", CH.y.Turbidity],
        ["luminance", CH.y.Luminance],
        ["rayleigh", CH.y.Rayleigh],
        ["mieCoefficient", CH.y.MieCoefficient],
        ["mieDirectionalG", CH.y.MieDirectionalG],
        ["distance", CH.y.Distance],
        ["azimuth", CH.y.Azimuth]
      ],
      RK = [
        ["sunPosition", CH.y.SunPosition, CH.y.SunPositionAt],
        ["up", CH.y.Up, CH.y.UpAt],
        ["vertexTint", CH.y.VertexTint, CH.y.VertexTintAt]
      ],
      DK = [
        ["xCameraOffset", CH.y.CameraOffsetX],
        ["yCameraOffset", CH.y.CameraOffsetY],
        ["zCameraOffset", CH.y.CameraOffsetZ]
      ],
      hK = [
        ["useSunPosition", CH.y.UseSunPosition],
        ["dithering", CH.y.Dithering],
        ["infiniteDistance", CH.y.InfiniteDistance]
      ];

    function bK(FF, jF, pF) {
      const HF = new YK({
        writeCmd: FF,
        warn: jF,
        followPack: OK(pF, jF)
      });
      return HF.start(), HF
    }

    function OK(FF, jF) {
      return pF => {
        let HF = () => {};
        const oF = FF((FF => {
          HF(), HF = () => {}, null !== FF ? HF = FF.subscribe((FF => {
            pF(function(FF, jF, pF) {
              if ("object" !== typeof FF || null === FF) return null;
              const HF = FF.skyBoxes;
              if ("object" !== typeof HF || null === HF) return null;
              if ("player" === jF) return HF;
              return Object.fromEntries(Object.entries(HF).filter((FF => {
                let [jF, HF] = FF;
                return !! function(FF) {
                  if ("object" !== typeof FF || null === FF) return !1;
                  return "earth" === FF.type || Object.entries(FF).every((FF => {
                    let [jF, pF] = FF;
                    return "type" === jF || ("" === (HF = pF) || null !== function(FF) {
                      var jF, pF, HF;
                      return "string" !== typeof FF ? null : null !== (jF = null === (pF = XK.exec(FF)) || void 0 === pF || null === (HF = pF.groups) || void 0 === HF ? void 0 : HF.base64) && void 0 !== jF ? jF : null
                    }(HF));
                    var HF
                  }))
                }(HF) || (pF(`Ignoring texture pack skybox ${jF}, whose faces are not all data URLs`, null), !1)
              })))
            }(FF.pack, null === FF.gameSource ? "player" : "customGame", jF))
          })) : pF(null)
        }));
        return () => {
          oF(), HF()
        }
      }
    }
    class YK {
      constructor(FF) {
        var jF, pF, HF;
        this.host = FF, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.xl = !1, this.wait = null !== (jF = FF.wait) && void 0 !== jF ? jF : (FF, jF) => {
          setTimeout(jF, FF)
        }, this.loader = new vK({
          loadImage: null !== (pF = FF.loadImage) && void 0 !== pF ? pF : CK,
          QvF: null !== (HF = FF.QvF) && void 0 !== HF ? HF : jK.s,
          sendReady: FF => {
            this.queue.push({
              kind: CH.ic.SkyImagesReady,
              payload: FF
            })
          },
          onLoadFailed: (jF, pF, HF) => {
            FF.warn(`sky image set ${jF} (${pF}) didn't load: the last sky stays`, HF)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(pK.b, (() => {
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
        this.xl = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(FF) {
        if (this.xl) return;
        const jF = ZK(FF);
        if (!(this.written && (pF = this.written, HF = jF, pF.payload.length === HF.payload.length && pF.payload.every(((FF, jF) => FF === HF.payload[jF])) && pF.sets.length === HF.sets.length && pF.sets.every(((FF, jF) => {
            const pF = HF.sets[jF];
            return FF.orientation === pF.orientation && FF.urls.length === pF.urls.length && FF.urls.every(((FF, jF) => FF === pF.urls[jF]))
          }))))) {
          var pF, HF;
          for (const FF of jF.leftOut) this.host.warn(FF, null);
          this.written = jF, this.loader.reset(jF.sets), this.queue = this.queue.filter((FF => FF.kind !== CH.ic.SkyImagesReady)), this.queue.push({
            kind: CH.ic.SkyTable,
            payload: jF.payload
          })
        }
      }
    }
    const XK = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var QK = pF(3092),
      mK = pF(3084),
      IK = pF(278),
      MK = pF(166),
      TK = pF(4137),
      LK = pF(4147),
      xK = pF(258),
      fK = pF(264),
      aK = pF(4221),
      VK = pF(4247),
      EK = pF(4263),
      dK = pF(101),
      nK = pF(4356),
      BK = pF(4348),
      AK = pF(332),
      UK = pF(4088),
      eK = pF(38660),
      GK = pF(1527);
    class SK {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, Cv.m)(VH.M, (FF => {
          this.onReply((0, zv.f)(VH.M, FF), performance.now())
        }))
      }
      onFrame(FF, jF) {
        null === this.id ? this.id = FF : FF !== this.id && (this.id = FF, this.sentMs = document.hidden ? null : jF)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(FF, jF) {
        FF === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(jF - this.sentMs), (0, GK.j)(this.roundTripMs, jF), this.sentMs = null)
      }
      take() {
        const FF = this.roundTripMs;
        return this.roundTripMs = null, FF
      }
      stop() {
        this.stopReplies()
      }
    }
    class wK {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(FF, jF, pF, HF) {
        const oF = FF - this.sampled >>> 0,
          vF = jF - this.timed >>> 0,
          WF = pF - this.frameUs >>> 0,
          tF = this.primed;
        return this.sampled = FF, this.timed = jF, this.frameUs = pF, this.primed = !0, !(!tF || oF > 64 || vF > 64) && (HF && WF <= 1e6 * vF && (this.windowTimed += vF, this.windowUs += WF), HF && oF > 0)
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
    const cK = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class uK {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(FF, jF) {
        const pF = Math.min(4096, this.count + jF);
        this.samples.fill(FF, this.count, pF), this.count = pF
      }
      clear() {
        this.count = 0
      }
      take() {
        const FF = this.count;
        if (this.count = 0, FF < 30) return cK;
        const jF = this.samples.subarray(0, FF).sort(),
          pF = pF => jF[Math.min(FF - 1, Math.floor(pF * FF))];
        return {
          lagP50Ms: pF(.5),
          lagP90Ms: pF(.9)
        }
      }
    }
    class rK {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new uK
      }
      onFrame(FF, jF) {
        const pF = FF.headerWord(CH.K.Pacing),
          HF = FF.headerWord(CH.K.PacingLagUs),
          oF = (pF >>> CH.ab.LagsShift) - (this.word >>> CH.ab.LagsShift) & CH.ab.CountMask,
          vF = oF > 0 ? (HF - this.lagUs >>> 0) / oF / 1e3 : 0,
          WF = this.primed && oF <= 64 && vF <= 6e4;
        this.word = pF, this.lagUs = HF, this.primed = !0, WF && jF && oF > 0 && 0 !== (pF & CH.ab.Defaulted) && this.lags.add(vF, oF)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(FF) {
        return FF ? this.lags.take() : (this.lags.clear(), cK)
      }
    }
    var kK = pF(4209),
      PK = pF(35961),
      NK = pF(4223),
      Fz = pF(43503),
      jz = pF(35959),
      pz = pF(4151),
      Hz = pF(4225);
    const oz = {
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

    function vz(FF) {
      return new Wz(FF)
    }
    class Wz {
      constructor(FF) {
        this.shell = FF, this.tracker = new LK.d, this.gpu = new wK, this.pacing = new rK, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new SK, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new kK.e(this.tracker, ((FF, jF, pF, HF) => {
          this.shell.mainStalled(FF, jF, pF, HF)
        }), (FF => this.shell.gL(FF))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, PK.d)(FF.backend, FF.canvas, FF.adapterVendor), this.tracker.start((() => !FF.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, pz.c)("wasm", (() => {
          const {
            n: jF,
            sampleCount: pF
          } = (0, Fz.f)();
          return `${FF.backend}, quality steps aim at up to ${Hz.e.target.maxFps} fps, pixel n ${jF}, msaa ${pF}`
        }), (jF => {
          jF.setLoadCounts(FF.readLoadCounts), this.frameDebug = jF
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(FF) {
        var jF;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(FF), null === (jF = this.frameDebug) || void 0 === jF || jF.animationFrame()
      }
      sendsWent(FF, jF, pF) {
        this.ping.onFrame(FF.headerWord(CH.K.PingSent), jF), this.sendsStartMs = jF, this.sendsEndMs = pF
      }
      frameRan(FF, jF, pF, HF) {
        var oF;
        this.ping.onFrame(FF.headerWord(CH.K.PingSent), pF);
        const vF = this.tracker;
        this.pacing.onFrame(FF, vF.isSampling());
        const WF = FF.headerWord(CH.K.TickUs) / 1e3 + (0, DH.J)();
        var tF;
        (vF.mJ(WF), null === (oF = this.frameDebug) || void 0 === oF || oF.wasmFrame(FF, jF, pF, HF, vF.isSampling(), WF), null !== this.game) && (null === (tF = this.frameDebug) || void 0 === tF || tF.inGame());
        const KF = this.sendsStartMs >= jF ? this.sendsEndMs - this.sendsStartMs : 0,
          zF = Math.max(0, pF - jF - WF - KF);
        if ("drawn" !== HF) return void("paced" === HF ? (this.pacedCpuMs += zF, this.mainStall.paced()) : "skipped" === HF && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(jF), vF.onFrameStart(jF);
        this.gpu.onFrame(FF.headerWord(CH.K.GpuSampled), FF.headerWord(CH.K.GpuTimed), FF.headerWord(CH.K.GpuFrameUs), vF.isSampling()) && vF.onGpuSampleStarted(), vF.onFrameCpu(zF + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(jF)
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
          var jF;
          if (this.game = FF, null !== FF) null === (jF = this.frameDebug) || void 0 === jF || jF.joined();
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
        const jF = FF - this.fpsSpanStartMs;
        if (!(jF < EK.b)) {
          if (!document.hidden) {
            const pF = 1e3 * this.fpsFrames / jF;
            this.firstSpanFps ??= pF, this.initialFps = this.firstSpanFps, this.fpsOverTime = pF, (0, GK.g)(pF, FF)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = FF
        }
      }
      flush() {
        const FF = this.followGame(),
          {
            cpuFrameMs: jF,
            refreshHz: pF,
            cpuBottleneck: oF,
            frameIntervalCv: vF,
            ...WF
          } = this.tracker.snapshotAndReset(),
          tF = this.shell.inGame(),
          KF = tF && this.inGameAtLastFlush,
          zF = KF ? WF : (0, TK.c)(WF),
          CF = this.pacing.snapshotAndReset(KF);
        if (this.inGameAtLastFlush = tF, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !FF || !this.shell.canSend()) return;
        const qF = performance.now(),
          iF = (0, VK.v)((0, VK.u)(qF), this.unsentPage),
          sF = function(FF, jF, pF, oF, vF, WF, tF, KF) {
            var zF, CF, qF, gF, iF;
            const lF = {},
              {
                canvas: sF
              } = FF,
              ZF = (0, aK.k)({
                refreshHz: jF.refreshHz,
                msaa: FF.msaa(),
                autoMsaaOff: (0, jz.b)()
              });
            for (const yF of (0, mK.f)()) {
              const JF = yF.name;
              let RF;
              if ((0, IK.X)(JF)) RF = (0, VK.d)(JF);
              else if ((0, VK.k)(JF)) RF = KF[JF];
              else if ((0, aK.l)(JF)) RF = ZF[JF];
              else switch (JF) {
                case "fps":
                  RF = oF;
                  break;
                case "St":
                  RF = vF;
                  break;
                case "kt":
                  RF = (0, NK.G)((0, Fz.f)().n);
                  break;
                case "Pt":
                  RF = Math.max(sF.width, sF.height);
                  break;
                case "Nt":
                  RF = Math.min(sF.width, sF.height);
                  break;
                case "FK":
                  RF = navigator.hardwareConcurrency || null;
                  break;
                case "jK":
                  RF = (0, yv.getWebGpuSupported)();
                  break;
                case "pK":
                  RF = null === FF.fallbackReason ? null : oz[FF.fallbackReason];
                  break;
                case "HK":
                  RF = jF.cpuFrameMs;
                  break;
                case "oK":
                  RF = jF.refreshHz;
                  break;
                case "vK":
                  RF = jF.cpuBottleneck;
                  break;
                case "WK":
                  RF = jF.frameIntervalCv;
                  break;
                case "tK":
                  RF = jF.frameMs;
                  break;
                case "KK":
                  RF = jF.tickMs;
                  break;
                case "lK":
                  RF = jF.mainBusyShare;
                  break;
                case "sK":
                  RF = jF.mainProbeDelayMs;
                  break;
                case "zK":
                  RF = jF.longAnimationFramesPerMin;
                  break;
                case "CK":
                  RF = jF.longAnimationFrameTimeShare;
                  break;
                case "qK":
                  RF = jF.longAnimationFrameScriptShare;
                  break;
                case "gK":
                  RF = jF.framesOver50msPerMin;
                  break;
                case "iK":
                  RF = jF.framesOver100msPerMin;
                  break;
                case "ZK":
                  RF = jF.gpuPassMs;
                  break;
                case "yK":
                  RF = jF.gpuSubmitToDoneMs;
                  break;
                case "JK":
                  RF = pF.lagP50Ms;
                  break;
                case "RK":
                  RF = pF.lagP90Ms;
                  break;
                case "xK":
                  RF = (0, QK.f)(WF);
                  break;
                case "rt":
                  RF = tF;
                  break;
                case "DK":
                case "hK":
                case "bK":
                case "YK":
                case "XK":
                case "QK":
                case "mK":
                case "IK":
                case "MK":
                case "TK":
                case "LK":
                case "fK":
                case "aK":
                case "VK":
                case "EK":
                  RF = null;
                  break;
                case "PK":
                  RF = (0, yv.getPlatformType)();
                  break;
                case "NK":
                  RF = (0, yv.getGpuVendor)();
                  break;
                case "Fz":
                  RF = eK.b[FF.backend];
                  break;
                case "jz":
                  RF = (0, dK.b)();
                  break;
                case "pz":
                  RF = (0, yv.getOperatingSystem)();
                  break;
                case "oz":
                  RF = (0, yv.getTrafficSource)();
                  break;
                case "vz":
                  RF = null !== (zF = HF.e.get("gameEntrySource")) && void 0 !== zF ? zF : MK.f;
                  break;
                case "Wz":
                  RF = null !== (CF = jF.frameLimiter) && void 0 !== CF ? CF : MK.f;
                  break;
                case "tz":
                  RF = (0, xK.l)();
                  break;
                case "Kz":
                  RF = null !== (qF = (0, fK.d)()) && void 0 !== qF ? qF : MK.f;
                  break;
                case "zz":
                  RF = (0, xK.d)(sF.width, sF.height);
                  break;
                case "Cz":
                  RF = (0, mK.j)(-(new Date).getTimezoneOffset());
                  break;
                case "yz":
                  RF = null !== (gF = FF.fallbackReason) && void 0 !== gF ? gF : MK.f;
                  break;
                case "Dz":
                  RF = "ready";
                  break;
                case "hz":
                  RF = (0, yv.getSoftwareRenderer)();
                  break;
                case "gz":
                  RF = (0, nK.c)();
                  break;
                case "iz":
                  RF = (0, BK.g)().replayState;
                  break;
                case "lz":
                  RF = (0, BK.g)().replaySelection;
                  break;
                case "sz":
                  RF = null !== FF.shaderPackReach() ? "true" : "false";
                  break;
                case "Zz":
                  RF = UK.shaderPackPage.presetLabel(null !== FF.shaderPackReach());
                  break;
                case "bz":
                  RF = null !== (iF = FF.shaderPackReach()) && void 0 !== iF && iF.sceneDepth ? "true" : "false";
                  break;
                case "Oz": {
                  const jF = FF.shaderPackReach();
                  RF = null !== jF && void 0 !== jF && jF.sunShadow ? "all" : null !== jF && void 0 !== jF && jF.airShadow ? "air" : "none";
                  break
                }
                case "Yz":
                  RF = AK.E;
                  break;
                case "Lz":
                  RF = (0, VK.n)();
                  break;
                case "qz": {
                  const jF = FF.vZ();
                  RF = null === jF ? MK.f : String(jF);
                  break
                }
                case "Jz":
                case "Rz":
                  RF = MK.f;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${JF}`)
              }
              if (void 0 === RF) throw new Error(`Metric ${JF} has no value`);
              lF[JF] = RF
            }
            return lF
          }(this.shell, {
            cpuFrameMs: jF,
            refreshHz: pF,
            cpuBottleneck: oF,
            frameIntervalCv: vF,
            ...zF
          }, CF, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), iF);
        if (ZF = this.shell.writeCmd, yF = gF.vd, JF = function(FF) {
            const jF = (0, nF.g)((0, zp.l)(FF)),
              pF = new Uint8Array(lF.ke.BYTES + jF.length);
            return new DataView(pF.buffer).setUint16(0, zp.e.AnalyticsUpdate, !0), pF.set(jF, lF.ke.BYTES), pF
          }(sF), (0, tp.e)(), !ZF(lF.o.Send, yF, JF)) return this.unsentPage = iF, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var ZF, yF, JF;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, QK.d), (0, VK.t)(sF, "wasm", qF)
      }
    }
    var tz = pF(42194);

    function Kz(FF, jF, pF) {
      const HF = new Map;
      return (0, tz.d)(((FF, pF, HF) => jF.Qt(FF, pF, HF)), ((jF, pF, oF) => {
        const vF = `${jF},${pF},${oF}`;
        return HF.has(vF) || HF.set(vF, (0, kj.d)(FF, jF, pF, oF)), HF.get(vF)
      }), pF)
    }
    var zz = pF(42198),
      Cz = pF(43496);

    function qz(FF) {
      const jF = null !== FF && 0 !== (lF.v.playerFlags(FF.api.apiView, 0) & lF.Vd.CursorAim);
      jF !== (0, Cz.n)() && (0, Cz.C)(jF, null !== FF)
    }

    function gz(FF) {
      return (0, aH.b)(VH.D, FF)
    }
    var iz = pF(43648);
    const lz = new vF.i((FF => pF(53020)(`./${FF}/${FF}Client`)));
    let sz = null,
      Zz = null;
    async function yz(FF) {
      sz ??= pF.e(35).then((() => pF(41563))).then((FF => {
        Zz = FF.createDefaultClientPlugins
      }), (FF => {
        throw sz = null, FF
      })), await Promise.all([lz.load(FF), sz])
    }

    function Jz(FF) {
      FF.load(new cj(go, new Zo))
    }
    let Rz = !1;
    const Dz = new WeakMap;

    function hz(FF) {
      try {
        FF()
      } catch (jF) {
        console.error("[bloxd-wasm-client] a session-end step failed", jF)
      }
    }

    function bz(FF, jF) {
      ! function() {
        var FF, jF;
        Ko.Howler.volume();
        const pF = Ko.Howler;
        null === (FF = pF._autoResume) || void 0 === FF || FF.call(pF), null === (jF = pF._autoSuspend) || void 0 === jF || jF.call(pF)
      }();
      const pF = new DF(jF.core, jF.memory, jF.audio);
      let vF;
      try {
        vF = new no(pF, jF.options)
      } catch (gF) {
        return FF.crash(Ao.B, gF), null
      }(0, KF.f)(Bo(pF, vF));
      const CF = new Pt({
        running: FF,
        api: pF,
        core: jF.core,
        memory: jF.memory,
        staleOr: jF.staleOr,
        reportFault: jF.reportReplayFault,
        options: jF.options,
        sessionInfo: jF.sessionInfo,
        replayShaderPack: jF.replayShaderPack
      });
      (0, DH.A)();
      const qF = new po({
        api: pF,
        tables: vF,
        sessionInfo: jF.sessionInfo,
        gameFactory: FF => lz.loadedFactory(FF),
        defaultPlugins: (FF, jF, pF, HF) => {
          if (null === Zz) throw new Error("The default plugins started before they loaded");
          return Zz(FF, jF, pF, HF)
        },
        serverOptions: jF.options,
        onNetEvent: FF => {
          CF.netEvent(FF), jF.onNetEvent(FF)
        },
        playSound: (FF, pF, HF, oF, vF, WF, tF) => jF.audio.playGame(FF, pF, HF, oF, vF, WF, tF),
        preloadSounds: FF => {
          jF.audio.preload(nj(FF))
        },
        onSessionEnd: () => {
          hz(oF.j), hz(Oo), hz((() => {
            HF.e.set({
              openInGameMenuName: null
            })
          })), hz((() => {
            jF.audio.endSession()
          }))
        },
        beforeWrite: jF.beforeWrite,
        beforeOp: jF.beforeOp,
        cameraScreen: bo,
        showCameraFacing: Yo,
        reportCameraFault: jF.reportCameraFault,
        onEventOverflow: jF.onEventOverflow,
        screenBandY: tF.l,
        replayEntities: CF.entityHooks,
        hasPackModel: jF.hasPackModel
      });
      return qF.attach(FF), Dz.set(qF, CF), Wo(qF.items, jF.audio), jF.audio.preload(nj(Tj.d)),
        function(FF) {
          FF.setClientFreeCameraGrant("isDev", !1);
          const jF = jF => {
            FF.setClientFreeCameraGrant("hasDeveloperRank", jF.playerHasRank("developer"))
          };
          (0, WF.p)("userContextUpdated", jF)
        }(qF), Rz || (Rz = !0, (0, WF.p)("appManagerUpdated|openInGameMenuName", (FF => {
          !FF && (0, zF.k)().includes(zF.d) && (0, zF.l)(zF.d)
        }))), qF
    }

    function Oz(FF) {
      try {
        FF.closeGame()
      } finally {
        var jF;
        null === (jF = Dz.get(FF)) || void 0 === jF || jF.stop(), Dz.delete(FF)
      }
    }
  },
  43503: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => bF,
      f: () => gF,
      i: () => RF,
      j: () => hF,
      k: () => DF,
      n: () => OF
    });
    var HF = pF(160),
      oF = pF(20),
      vF = pF(23),
      WF = pF(4223),
      tF = pF(1446),
      KF = pF(35959),
      zF = pF(284),
      CF = pF(84),
      qF = pF(158);

    function gF() {
      var FF;
      const jF = (0, WF.M)(),
        pF = function(FF, jF) {
          return {
            sampleCount: FF.antiAliasing ? 4 : 1,
            n: (0, WF.C)(FF.pixelScale, jF),
            pixelated: (0, WF.y)(FF.pixelSmoothing)
          }
        }(oF.e.get("clientEscMenuOptions"), jF);
      return pF.sampleCount > 1 && (0, KF.b)() && (pF.sampleCount = 1), pF.n = null !== (FF = (0, KF.o)()) && void 0 !== FF ? FF : pF.n, HF.i.includes((0, CF.getSoftwareRenderer)()) && (pF.sampleCount = 1, pF.n = Math.max(pF.n, (0, WF.C)(qF.o.pixelScale, jF))), pF
    }
    let iF = null,
      lF = null;
    const sF = new Set;
    let ZF = null;

    function yF() {
      for (const FF of sF) FF()
    }

    function JF() {
      if (null === iF) {
        const FF = document.createElement("div");
        FF.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", FF.setAttribute("aria-hidden", "true"), document.body.append(FF), lF = FF, iF = new WF.e(FF, yF)
      }
      return iF
    }

    function RF(FF) {
      const jF = (0, WF.o)(),
        [pF, HF] = JF().size(jF);
      return (0, WF.j)(pF, HF, jF, FF.n)
    }

    function DF(FF) {
      var jF, pF, HF, oF;
      const vF = (0, WF.o)(),
        [KF, zF] = JF().size(vF);
      if (KF <= 0 || zF <= 0) return null;
      const CF = (0, WF.j)(KF, zF, vF, gF().n);
      return (0, WF.g)(FF, CF), FF.style.left = `${null!==(jF=null===(pF=ZF)||void 0===pF?void 0:pF.rect.left)&&void 0!==jF?jF:0}px`, FF.style.top = `${null!==(HF=null===(oF=ZF)||void 0===oF?void 0:oF.rect.top)&&void 0!==HF?HF:0}px`, (0, tF.hb)(FF.style, ZF), CF
    }

    function hF(FF) {
      ZF = FF, JF(), (0, tF.Y)(lF.style, FF, ""), yF()
    }

    function bF(FF, jF) {
      FF.style.imageRendering = (0, WF.P)(jF.pixelated)
    }

    function OF(FF, jF) {
      const pF = (0, vF.p)("appManagerUpdated|clientEscMenuOptions", (() => {
          bF(FF, gF()), jF()
        })),
        HF = (0, KF.C)(jF),
        oF = (0, zF.q)(jF);
      return JF(), sF.add(jF), () => {
        pF(), HF(), oF(), sF.delete(jF)
      }
    }
  },
  43582: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      g: () => sF,
      j: () => KF,
      n: () => DF,
      q: () => RF,
      s: () => hF
    });
    var HF = pF(2533);
    const oF = 8388608,
      vF = 1e3,
      WF = 3e4;
    class tF extends Error {
      constructor(FF, jF, pF) {
        super(`${"fetch"===FF?"fetching":"decoding"} ${jF} failed`, pF), this.stage = FF, this.source = jF, this.name = "ShellImageError"
      }
    }
    async function KF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.J,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return CF(await zF(FF, jF), "string" === typeof FF ? FF : null, pF)
    }
    async function zF(FF, jF) {
      if ("string" !== typeof FF) return FF;
      try {
        return await jF(FF)
      } catch (pF) {
        throw new tF("fetch", FF, {
          cause: pF
        })
      }
    }
    async function CF(FF, jF, pF) {
      try {
        const jF = new Blob([FF.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(jF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: pF
        })
      } catch (HF) {
        throw new tF("decode", null !== jF && void 0 !== jF ? jF : `${FF.byteLength} bytes`, {
          cause: HF
        })
      }
    }
    let qF = null;
    const gF = new Map;
    let iF = 1;
    const lF = new Map;

    function sF(FF) {
      var jF;
      if (qF = FF, null !== FF) {
        null === (jF = FF.bvF) || void 0 === jF || jF.call(FF, JF);
        for (const [jF, pF] of gF) ZF(FF, jF, pF);
        gF.clear()
      }
    }

    function ZF(FF, jF, pF) {
      lF.has(jF) && void 0 !== FF.XvF ? FF.XvF(jF, pF) : FF.OvF(jF, pF)
    }

    function yF(FF, jF) {
      qF ? ZF(qF, FF, jF) : gF.set(FF, jF)
    }

    function JF(FF) {
      const jF = lF.get(FF);
      void 0 === jF || jF.decoding || (jF.decoding = !0, CF(jF.bytes, jF.url, jF.orientation).then((pF => {
        jF.decoding = !1, lF.get(FF) === jF ? (jF.failures = 0, yF(FF, pF)) : pF.close()
      }), (pF => {
        jF.decoding = !1, jF.failures++, 1 === jF.failures && console.warn(`shellImages: decoding image ${FF} again failed; trying again until it decodes`, pF), setTimeout((() => {
          JF(FF)
        }), Math.min(vF * 2 ** (jF.failures - 1), WF))
      })))
    }

    function RF(FF) {
      const jF = iF++;
      return yF(jF, FF), jF
    }
    async function DF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.J,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        vF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const WF = "string" === typeof FF ? FF : null,
        tF = await zF(FF, jF),
        KF = await CF(tF, WF, pF),
        {
          width: qF,
          height: gF
        } = KF,
        sF = iF++;
      return vF && qF * gF * 4 >= oF && lF.set(sF, {
        bytes: tF.slice(),
        url: WF,
        orientation: pF,
        decoding: !1,
        failures: 0
      }), yF(sF, KF), {
        id: sF,
        width: qF,
        height: gF
      }
    }

    function hF(FF) {
      var jF;
      lF.delete(FF);
      const pF = gF.get(FF);
      if (pF) return pF.close(), void gF.delete(FF);
      null === (jF = qF) || void 0 === jF || jF.QvF(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);