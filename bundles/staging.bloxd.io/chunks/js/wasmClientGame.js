export const id = 77;
export const ids = [77];
export const modules = {
  54647: (bb, Lb, Qb) => {
    var Yb = {
      "./bedwars/bedwarsClient": [42947, 195, 190, 10],
      "./bridgeBattle/bridgeBattleClient": [43055, 11],
      "./buildAFactory2/buildAFactory2Client": [42076, 97, 94, 98, 95, 308, 12],
      "./carDash/carDashClient": [43059, 98, 13],
      "./classic/classicClient": [43068, 14],
      "./classic/smp2/smp2Client": [43070, 15],
      "./clutch/clutchClient": [43091, 16],
      "./containmentBreach/containmentBreachClient": [43096, 246, 17],
      "./cooking/cookingClient": [43228, 18],
      "./defusal/defusalClient": [43233, 19],
      "./frontline/frontlineClient": [43236, 97, 94, 98, 95, 20],
      "./goalRush/goalRushClient": [43251, 21],
      "./greenville/greenvilleClient": [43254, 185, 247, 22],
      "./hideseek/hideseekClient": [43305, 23],
      "./luckyBedwars/luckyBedwarsClient": [43311, 24],
      "./murderMystery/murderMysteryClient": [43320, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [43325, 26],
      "./oneBlock/oneBlockClient": [43332, 27],
      "./plots/plotsClient": [43352, 28],
      "./pvpCiv/pvpCivClient": [43415, 29],
      "./secretSanta/secretSantaClient": [43423, 313, 30],
      "./shooting/shootingClient": [43428, 31],
      "./skyIslands/skyIslandsClient": [43436, 32],
      "./skyblock/skyblockClient": [42149, 97, 300, 185, 280, 33],
      "./snowballForts/snowballFortsClient": [43443, 315, 34],
      "./tsunami/tsunamiClient": [43448, 35]
    };

    function Vb(bb) {
      if (!Qb.o(Yb, bb)) return Promise.resolve().then((() => {
        var Lb = new Error("Cannot find module '" + bb + "'");
        throw Lb.code = "MODULE_NOT_FOUND", Lb
      }));
      var Lb = Yb[bb],
        Vb = Lb[0];
      return Promise.all(Lb.slice(1).map(Qb.e)).then((() => Qb(Vb)))
    }
    Vb.keys = () => Object.keys(Yb), Vb.id = 54647, bb.exports = Vb
  },
  39730: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab,
      f: () => rb,
      i: () => mb,
      j: () => fb,
      k: () => lb
    });
    var Yb = Qb(753),
      Vb = Qb(2184),
      Hb = Qb(6817);
    class Sb {
      constructor(bb, Lb) {
        this.width = bb, this.capacity = Lb, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(bb * Lb)
      }
      push(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Qb = this.data,
          Yb = this.next * this.width;
        for (let Vb = 0; Vb < this.width; Vb++) Qb[Yb + Vb] = bb[Lb + Vb];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Qb = [],
          Yb = (this.next - this.size + this.capacity) % this.capacity;
        for (let Vb = 0; Vb < this.size; Vb++) {
          const Hb = (Yb + Vb) % this.capacity * this.width;
          this.data[Hb + bb] >= Lb && Qb.push(Array.from(this.data.subarray(Hb, Hb + this.width)))
        }
        return Qb
      }
      lines() {
        return this.rows().map((bb => bb.join(",")))
      }
    }
    const rb = 16,
      fb = {
        idle: 0,
        SF: 1,
        S_: 2,
        m_: 3,
        Gk: 4
      },
      mb = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Ab = {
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
      Fb = 12e3,
      wb = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Xb = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Gb = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Tb = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      kb = ["nowMs", "change", "count"];

    function ib(bb) {
      return "js" === bb ? Ab.jsClient : Ab.wasmClient
    }
    class ab {
      constructor() {
        this.steps = new Sb(rb, Fb), this.events = new Sb(Xb.length, Fb), this.frames = new Sb(Gb.length, Fb), this.cameraSets = new Sb(Hb.e, 256), this.changes = new Sb(kb.length, 256)
      }
    }
    const lb = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Xb.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(bb, Lb) {
        this.startedClient = bb, this.startedAtMs = performance.now(), null !== this.rings ? this.change(ib(bb)) : Lb && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Ab.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ab, null !== this.startedClient && this.changeAt(this.startedAtMs, ib(this.startedClient), 1))
      }
      step(bb, Lb) {
        var Qb;
        bb[Lb + 6] !== fb.Gk && (null === (Qb = this.rings) || void 0 === Qb || Qb.steps.push(bb, Lb))
      }
      cameraSet(bb, Lb) {
        var Qb;
        null === (Qb = this.rings) || void 0 === Qb || Qb.cameraSets.push(bb, Lb)
      }
      mouseMove(bb, Lb) {
        const Qb = this.rings;
        if (null === Qb) return;
        const Yb = this.sample;
        Yb[0] = bb.timeStamp, Yb[1] = performance.now(), Yb[2] = bb.movementX, Yb[3] = bb.movementY, Yb[4] = Lb ? 1 : 0, Qb.events.push(Yb)
      }
      frame(bb, Lb, Qb, Yb) {
        const Vb = this.rings;
        if (null === Vb || Yb === mb.none) return;
        const Hb = this.sample;
        Hb[0] = performance.now(), Hb[1] = bb, Hb[2] = Lb, Hb[3] = Qb, Hb[4] = Yb, Vb.frames.push(Hb)
      }
      change(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), bb, Lb)
      }
      changeAt(bb, Lb, Qb) {
        const Yb = this.rings;
        if (null === Yb) return;
        const Vb = this.sample;
        Vb[0] = bb, Vb[1] = Lb, Vb[2] = Qb, Yb.changes.push(Vb)
      }
      dumpText() {
        var bb, Lb;
        const Qb = this.rings;
        return [`look records (${this.startedClient}): ${wb.join(",")}`, ...null !== (bb = null === Qb || void 0 === Qb ? void 0 : Qb.steps.lines()) && void 0 !== bb ? bb : [], `mousemove events: ${Xb.join(",")}`, ...null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.events.lines()) && void 0 !== Lb ? Lb : []].join("\n")
      }
      toJson(bb, Lb) {
        var Qb;
        const Vb = bb - 6e4,
          Hb = this.rings,
          Sb = function(bb, Lb) {
            var Qb;
            let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Hb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.rows(Yb, Vb)) && void 0 !== Qb ? Qb : [];
            return {
              columns: Lb,
              fromMs: 0 === Hb.length ? null : Hb[0][Yb],
              rows: Hb
            }
          };
        return {
          version: Yb.e,
          client: null !== (Qb = this.startedClient) && void 0 !== Qb ? Qb : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: bb,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          fi: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Lb,
          outcomes: fb,
          frameKinds: mb,
          changes: Ab,
          lookSteps: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.steps, wb),
          mouseMoves: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.events, Xb, 1),
          frames: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.frames, Gb),
          cameraSets: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.cameraSets, Tb),
          pageChanges: Sb(null === Hb || void 0 === Hb ? void 0 : Hb.changes, kb)
        }
      }
      save(bb) {
        const Lb = JSON.stringify(this.toJson(performance.now(), bb));
        (0, Vb.b)(new Blob([Lb], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  11061: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      g: () => Sb,
      i: () => rb,
      j: () => fb
    });
    var Yb = Qb(30);
    const Vb = "touchSprintChanged";
    let Hb = !0;

    function Sb() {
      return Hb
    }

    function rb(bb) {
      bb !== Hb && (Hb = bb, Yb.i.YF(Vb, bb))
    }

    function fb(bb, Lb) {
      return null !== bb && null !== Lb && bb > Lb
    }
  },
  54638: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      e: () => Vb
    });
    const Yb = ["recording", "freecam", "keyframe"];

    function Vb() {
      const bb = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(bb[1]) << 32n | BigInt(bb[0])
    }
  },
  36728: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      e: () => fb
    });
    var Yb = Qb(23);
    const Vb = 24,
      Hb = "farNametags",
      Sb = 1e5;

    function rb() {
      var bb;
      return null === (bb = Yb.c.get("showDistantNametags")) || void 0 === bb || bb
    }

    function fb() {
      var bb;
      return null !== (bb = function() {
        const bb = new URLSearchParams(window.location.search).get(Hb),
          Lb = null === bb || "" === bb ? NaN : Number(bb);
        return Number.isFinite(Lb) && Lb >= 0 ? Math.min(Lb, Sb) : null
      }()) && void 0 !== bb ? bb : rb() ? 0 : Vb
    }
  },
  46018: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      blockIdOf: () => wm.d,
      clearWasmCameraScreen: () => gV,
      creativeItemIds: () => sY.creativeItemIds,
      decodeMapSettings: () => Tm,
      drainTextRerasters: () => bf.e,
      enchantmentPerksOf: () => sY.enchantmentPerksOf,
      endGameHost: () => Jm,
      followCursorAim: () => Gm,
      followMenuPrefs: () => PH,
      loadAudio: () => sm,
      loadClientGame: () => Nm,
      loadTextIcons: () => bf.g,
      rasterText: () => dr.e,
      readBoardToEdit: () => Fm,
      readDrawCensus: () => km.g,
      setTextHost: () => bf.p,
      setTextLocalPlayer: () => bf.s,
      showInCreativeInvenOf: () => sY.showInCreativeInvenOf,
      startGameHost: () => gm,
      startShellAnalytics: () => fm,
      startSkyFeed: () => zf,
      textChanged: () => bf.w,
      warmText: () => dr.j,
      wasmCameraScreen: () => PV
    });
    Qb(39956);
    var Yb = Qb(23),
      Vb = Qb(40317),
      Hb = Qb(42859),
      Sb = Qb(30),
      rb = Qb(5470),
      fb = Qb(40310),
      mb = Qb(1577),
      Ab = Qb(734),
      Fb = Qb(41817),
      wb = Qb(6814),
      Xb = Qb(39446),
      Gb = Qb(44771);
    const Tb = Gb.Kb / 4,
      kb = Gb.o.PlaySound,
      ib = Gb.o.SoundReset,
      ab = wb.Q.ReplayFailed,
      lb = wb.Q.RecorderEvent;
    class Nb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = bb, this.memory = Lb, this.audio = Qb, this.serverIds = new Int32Array(256).fill(Gb.kd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Gb.s.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Gb.V(bb, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.dfb(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(bb, Lb) {
        const Qb = this.eventView();
        return new Uint8Array(Qb.buffer, Qb.byteOffset + bb, Lb)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Gb.s.localId(this.apiView, 0)
      }
      localDeaths() {
        return Gb.s.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const bb = this.apiView,
          Lb = Gb.s.entRenderPtr(bb, 0),
          Qb = Gb.s.entVisPtr(bb, 0),
          Yb = Gb.s.entCapacity(bb, 0);
        if (Lb !== this.renderPtr || Qb !== this.visPtr || Yb !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Lb, this.visPtr = Qb, this.capacity = Yb, this.renderBuffer = this.buffer;
          const bb = this.memoryView(Float32Array, Lb, Yb * Tb, "the render array"),
            Vb = this.memoryView(Uint8Array, Qb, Yb, "the visibility array");
          this.renderCapacity = bb && Vb ? Yb : 0, this.render = bb && Vb ? bb : new Float32Array(0), this.vis = bb && Vb ? Vb : new Uint8Array(0)
        }
      }
      memoryView(bb, Lb, Qb, Yb) {
        try {
          return (0, Xb.n)(bb, this.memory().buffer, Lb, Qb, Yb)
        } catch (Vb) {
          return this.keepCorruption(Vb), null
        }
      }
      memoryData(bb, Lb, Qb, Yb) {
        try {
          return (0, Xb.d)(this.memory().buffer, bb, Lb, Qb, Yb)
        } catch (Vb) {
          return this.keepCorruption(Vb), null
        }
      }
      scratchData(bb, Lb) {
        const Qb = this.scratch(),
          Yb = this.scratchView;
        return (null === Yb || void 0 === Yb ? void 0 : Yb.buffer) === this.memory().buffer && Yb.byteOffset === Qb && Yb.byteLength >= bb ? Yb : (this.scratchView = this.memoryData(Qb, bb, 8, Lb), this.scratchView)
      }
      reportCorruption(bb) {
        this.keepCorruption(new Xb.b(bb))
      }
      keepCorruption(bb) {
        if (!(bb instanceof Xb.b)) throw bb;
        this.corruption ??= bb
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(bb, Lb, Qb) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Yb,
          len: Vb
        } = bb;
        this.eventsPtr = Yb, this.eventsLen = Vb, this.eventsBuffer = null;
        const Hb = this.eventView();
        for (let mb = 0; mb < Vb;) {
          const bb = Hb.getUint32(mb, !0),
            Qb = 65535 & bb,
            Yb = bb >>> 16,
            Vb = mb + wb.O;
          if (Qb === Gb.o.EntitySpawned) {
            var Sb;
            if (Yb !== Gb.Sb.BYTES) throw gb(Qb, mb, Yb);
            const bb = Gb.Sb.serverId(Hb, Vb);
            this.spawned(bb, Gb.Sb.index(Hb, Vb), Gb.Sb.kind(Hb, Vb)), null === (Sb = Lb.entityAdded) || void 0 === Sb || Sb.call(Lb, bb)
          } else if ((Qb === Gb.o.ChunkSlot || Qb === Gb.o.EntityInfoChanged) && !(0, Gb.ne)(Qb, Hb, Vb, Yb, Lb)) throw gb(Qb, mb, Yb);
          mb = Vb + (0, wb.Ie)(Yb)
        }
        try {
          var rb;
          null === (rb = Lb.afterPrescan) || void 0 === rb || rb.call(Lb), this.throwCorruption(), !Qb() && this.dispatch(bb, Lb, Qb) && (this.throwCorruption(), this.applyListener(), Lb.afterWalk(bb.kind)), this.throwCorruption()
        } catch (fb) {
          throw fb instanceof Xb.b && (this.corruption ??= fb), fb
        } finally {
          Qb() || null !== this.corruption || this.applyDespawns(Vb, Lb)
        }
      }
      applyDespawns(bb, Lb) {
        const Qb = this.eventView();
        for (let Vb = 0; Vb < bb;) {
          const bb = Qb.getUint32(Vb, !0),
            Hb = Vb + wb.O;
          if ((65535 & bb) === Gb.o.EntityDespawned && bb >>> 16 === Gb.Sb.BYTES) {
            const bb = Gb.Sb.serverId(Qb, Hb);
            var Yb;
            if (this.despawned(bb, Gb.Sb.index(Qb, Hb))) null === (Yb = Lb.entityRemoved) || void 0 === Yb || Yb.call(Lb, bb)
          }
          Vb = Hb + (0, wb.Ie)(bb >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(bb, Lb, Qb) {
        const {
          len: Yb,
          net: Vb,
          netOffsets: Hb
        } = bb;
        let Sb = this.eventView(),
          rb = 0;
        for (let zb = 0; zb < Yb;) {
          const bb = Sb.getUint32(zb, !0),
            Yb = 65535 & bb,
            Jb = bb >>> 16,
            eb = zb + wb.O;
          let Kb = !1;
          if (rb < Vb.length && Hb[rb] === zb) Lb.netEvent(Vb[rb]), rb++, Kb = !0;
          else if (Yb === wb.Q.LocalPlayerBound) {
            var fb;
            if (Jb !== wb.Db) throw gb(Yb, zb, Jb);
            null === (fb = Lb.localPlayerBound) || void 0 === fb || fb.call(Lb, Sb.getInt32(eb, !0)), Kb = !0
          } else if (Yb === wb.Q.LocalHurt) {
            var mb;
            if (Jb !== wb.Ab) throw gb(Yb, zb, Jb);
            null === (mb = Lb.localHurt) || void 0 === mb || mb.call(Lb, Sb.getInt32(eb, !0), Sb.getFloat32(eb + 4, !0), Sb.getUint32(eb + 8, !0)), Kb = !0
          } else if (Yb === wb.Q.AttackHit) {
            var Ab;
            if (Jb !== wb.d) throw gb(Yb, zb, Jb);
            const bb = Sb.getFloat32(eb, !0),
              Qb = Sb.getFloat32(eb + 4, !0),
              Vb = Sb.getFloat32(eb + 8, !0),
              Hb = Sb.getUint32(eb + 12, !0);
            null === (Ab = Lb.attackHit) || void 0 === Ab || Ab.call(Lb, bb, Qb, Vb, 0 !== (Hb & wb.l.Crit), 0 !== (Hb & wb.l.HitSelf))
          } else if (Yb === wb.Q.PhysicsType) {
            var Fb;
            if (Jb !== wb.ec) throw gb(Yb, zb, Jb);
            null === (Fb = Lb.physicsType) || void 0 === Fb || Fb.call(Lb, Sb.getUint32(eb, !0), Sb.getInt32(eb + 4, !0)), Kb = !0
          } else if (Yb === wb.Q.VehicleEffect) {
            var Xb;
            const bb = Pb(Sb, eb, Jb);
            if (null === bb) throw gb(Yb, zb, Jb);
            null === (Xb = Lb.vehicleEffect) || void 0 === Xb || Xb.call(Lb, bb.op, bb.name, bb.icon, bb.level, bb.durationMs), Kb = !0
          } else if (Yb === wb.Q.ZoomChanged) {
            var Tb;
            if (Jb !== wb.fe) throw gb(Yb, zb, Jb);
            null === (Tb = Lb.zoomChanged) || void 0 === Tb || Tb.call(Lb, Sb.getFloat32(eb, !0), Sb.getUint8(eb + 4)), Kb = !0
          } else if (Yb === wb.Q.ZoomDisabled) {
            var Nb;
            if (0 !== Jb) throw gb(Yb, zb, Jb);
            null === (Nb = Lb.zoomDisabled) || void 0 === Nb || Nb.call(Lb), Kb = !0
          } else if (Yb === wb.Q.BhopDisabled) {
            var sb;
            if (0 !== Jb) throw gb(Yb, zb, Jb);
            null === (sb = Lb.bhopDisabled) || void 0 === sb || sb.call(Lb), Kb = !0
          } else if (Yb === wb.Q.GameCamera) {
            var xb;
            null === (xb = Lb.gameCamera) || void 0 === xb || xb.call(Lb, new Uint8Array(Sb.buffer, Sb.byteOffset + eb, Jb).slice()), Kb = !0
          } else if (Yb === Gb.o.ChunkSlot || Yb === Gb.o.EntityInfoChanged);
          else if (Yb >= kb && Yb <= ib) {
            if (this.audio && !this.audio.onAudioEvent(Yb, Sb, eb, Jb)) throw gb(Yb, zb, Jb)
          } else if (Yb >= ab && Yb <= lb) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Yb, Sb, eb, Jb)) throw gb(Yb, zb, Jb);
              Kb = !0
            }
          } else if (Yb >= Gb.xd && Yb <= Gb.yd && Yb !== wb.Q.EnvLighting) {
            if (!(0, Gb.ne)(Yb, Sb, eb, Jb, Lb)) throw gb(Yb, zb, Jb);
            Kb = !0
          }
          if (Kb) {
            if (Qb()) return !1;
            Sb = this.eventView()
          }
          zb = eb + (0, wb.Ie)(Jb)
        }
        return !Qb()
      }
      applyListener() {
        var bb;
        if (!this.audio) return;
        const Lb = Gb.s.audioViewPtr(this.apiView, 0),
          Qb = this.memory().buffer;
        let Yb = this.audioView;
        (null === (bb = Yb) || void 0 === bb ? void 0 : bb.buffer) === Qb && Yb.byteOffset === Lb || (Yb = (0, Xb.d)(Qb, Lb, Gb.t.BYTES, 8, "the audio view"), this.audioView = Yb), Yb && this.audio.applyListener(Yb)
      }
      indexOf(bb) {
        return this.indexById.get("number" === typeof bb ? bb : +bb)
      }
      isLocal(bb) {
        return bb !== Gb.kd && bb === Gb.s.localId(this.apiView, 0)
      }
      KJ(bb) {
        const Lb = [0, 0, 0];
        return this.readPosition("number" === typeof bb ? bb : +bb, Lb) ? Lb : null
      }
      readPosition(bb, Lb) {
        const Qb = this.apiView;
        if (void 0 !== this.indexById.get(bb) && this.isLocal(bb)) {
          for (let bb = 0; bb < 3; bb++) Lb[bb] = Gb.s.localPos(Qb, 0, bb);
          return !0
        }
        return this.readDrawnPosition(bb, Lb)
      }
      readDrawnPosition(bb, Lb) {
        const Qb = this.apiView,
          Yb = this.indexById.get(bb);
        if (void 0 === Yb || Yb >= this.renderCapacity) return Lb[0] = Lb[1] = Lb[2] = NaN, !1;
        const Vb = Yb * Tb;
        for (let Hb = 0; Hb < 3; Hb++) Lb[Hb] = this.render[Vb + Hb] + Gb.s.origin(Qb, 0, Hb);
        return !0
      }
      checkValid(bb) {
        return void 0 !== this.indexOf(bb)
      }
      isAlive(bb) {
        const Lb = this.indexOf(bb);
        if (void 0 === Lb) return null;
        if (this.ensureViews(), Lb >= this.renderCapacity) return null;
        const Qb = this.vis[Lb];
        return 0 === Qb ? null : 0 !== (Qb & Gb.le.Alive)
      }
      getEntityType(bb) {
        const Lb = this.indexOf(bb);
        return void 0 === Lb ? this.isLocal("number" === typeof bb ? bb : +bb) ? "Player" : null : xb(this.kinds[Lb])
      }
      spawned(bb, Lb, Qb) {
        if (Lb >= 1048576) throw new Xb.b(`entity ${bb} spawned at index ${Lb}`);
        this.ensureIndex(Lb), this.serverIds[Lb] === bb && null !== this.idStr[Lb] || (this.idStr[Lb] = String(bb)), this.serverIds[Lb] = bb, this.kinds[Lb] = Qb, this.indexById.set(bb, Lb)
      }
      despawned(bb, Lb) {
        let Qb = !1;
        return this.indexById.get(bb) === Lb && (this.indexById.delete(bb), Qb = !0), Lb < this.serverIds.length && this.serverIds[Lb] === bb && (this.serverIds[Lb] = Gb.kd, this.kinds[Lb] = 0, this.idStr[Lb] = null), Qb
      }
      ensureIndex(bb) {
        const Lb = this.serverIds.length;
        if (bb < Lb) return;
        let Qb = 2 * Lb;
        for (; Qb <= bb;) Qb *= 2;
        const Yb = new Int32Array(Qb).fill(Gb.kd);
        Yb.set(this.serverIds), this.serverIds = Yb;
        const Vb = new Uint16Array(Qb);
        Vb.set(this.kinds), this.kinds = Vb;
        for (let Hb = Lb; Hb < Qb; Hb++) this.idStr.push(null)
      }
      eventView() {
        const bb = this.memory().buffer;
        return bb !== this.eventsBuffer && (this.eventsBuffer = bb, this.events = new DataView(bb, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const bb = this.memory().buffer;
        this.buffer = bb, this.viewPtr < 0 && (this.viewPtr = this.core.Rrb()), this.view = new DataView(bb, this.viewPtr, Gb.s.BYTES), this.rereadDirectory()
      }
    }

    function sb(bb) {
      return bb >>> Gb.e === Gb.r.Item
    }

    function xb(bb) {
      var Lb, Qb;
      const Yb = bb & Gb.g;
      switch (bb >>> Gb.e) {
        case Gb.r.Lifeform:
          return null !== (Lb = Ab.l[Yb]) && void 0 !== Lb ? Lb : null;
        case Gb.r.Throwable:
          return null !== (Qb = Fb.k[Yb]) && void 0 !== Qb ? Qb : null;
        case Gb.r.Mesh:
          return "Mesh";
        case Gb.r.Audio:
          return "AudioEntity";
        case Gb.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const zb = new TextDecoder;

    function Pb(bb, Lb, Qb) {
      if (Qb < wb.Ld.HEAD_BYTES) return null;
      const Yb = bb.getUint32(Lb, !0),
        Vb = bb.getUint32(Lb + 20, !0),
        Hb = bb.getUint32(Lb + 24, !0),
        Sb = wb.Ld.HEAD_BYTES + (0, wb.Ie)(Vb);
      if (Yb !== wb.Ld.UPDATE && Yb !== wb.Ld.REMOVE || Vb > Qb || Sb + Hb > Qb) return null;
      const rb = (Qb, Yb) => zb.decode(new Uint8Array(bb.buffer, bb.byteOffset + Lb + Qb, Yb)),
        fb = bb.getFloat64(Lb + 12, !0);
      return {
        op: Yb,
        level: bb.getFloat64(Lb + 4, !0),
        durationMs: Number.isNaN(fb) ? null : fb,
        name: rb(wb.Ld.HEAD_BYTES, Vb),
        icon: rb(Sb, Hb)
      }
    }

    function gb(bb, Lb, Qb) {
      return new Xb.b(`event ${bb} at ${Lb} of ${Qb} bytes`)
    }
    var Jb = Qb(8465),
      eb = Qb(445),
      Kb = Qb(424),
      pb = Qb(42856),
      Mb = Qb(40346),
      ob = Qb(2436),
      jb = Qb(44988),
      Ib = Qb(2364),
      Eb = Qb(40235),
      Ob = Qb(42889),
      Bb = Qb(42878),
      hb = Qb(40518),
      tb = Qb(42873),
      Cb = Qb(44803),
      qb = Qb(3796),
      ub = Qb(42886);

    function cb(bb) {
      if (!(0, ub.f)(bb)) return null;
      const Lb = Number(bb);
      return (0 | Lb) === Lb ? Lb : null
    }
    class yb {
      constructor(bb) {
        this.api = bb, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, tb.l)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.RY = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Gb.kd, this.localName = String(Gb.kd)
      }
      readView() {
        this.defaultPoseRead = !1, this.RY = null;
        const bb = this.api.queries.directorView() >= Gb.Ab.BYTES ? this.api.scratchData(Gb.Ab.BYTES, "the director's view") : null;
        null !== bb && (this.defaultFov = (0, Ib.H)(Gb.Ab.fov(bb, 0)), this.baseFov = (0, Ib.H)(Gb.Ab.baseFov(bb, 0)), this.aspect = Gb.Ab.aspect(bb, 0), this.bodyHeading = Gb.Ab.bodyHeading(bb, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(bb) {
        this.viewHeading = bb
      }
      get localPlayerId() {
        const bb = Gb.s.localId(this.api.apiView, 0);
        return bb !== this.localId && (this.localId = bb, this.localName = String(bb)), this.localName
      }
      getEntityPosition(bb) {
        return this.readEntity(bb) ? this.entityFeet : null
      }
      getEntityAimPoint(bb) {
        return this.readEntity(bb) ? this.entityAim : null
      }
      getEntityHeading(bb) {
        const Lb = cb(bb);
        if (null === Lb) return null;
        const Qb = Gb.s.localId(this.api.apiView, 0);
        return Lb === Qb && Qb !== Gb.kd ? this.viewHeading : this.readEntity(bb) ? this.entityHeading : null
      }
      getEntityPitch(bb) {
        return this.readEntity(bb) ? this.entityPitch : null
      }
      getEntityLookHeading(bb) {
        return this.readEntity(bb) ? this.entityLookHeading : null
      }
      raycastTerrain(bb, Lb, Qb) {
        const Yb = this.api.queries.cameraSweep(bb[0], bb[1], bb[2], Lb[0], Lb[1], Lb[2], Qb);
        return Yb < Qb - 1e-6 ? Yb : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const bb = this.defaultPose;
        bb.fov = this.defaultFov;
        const Lb = this.api.queries.directorDefaultPose() >= Gb.rb.BYTES ? this.api.scratchData(Gb.rb.BYTES, "the director's default pose") : null;
        if (null === Lb) return bb;
        for (let Qb = 0; Qb < 3; Qb++) bb.position[Qb] = Gb.rb.eye(Lb, 0, Qb);
        return bb.heading = Gb.rb.heading(Lb, 0), bb.pitch = Gb.rb.pitch(Lb, 0), bb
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
      readEntity(bb) {
        const Lb = cb(bb);
        if (null === Lb) return !1;
        if (Lb === this.RY) return this.entityLive;
        this.RY = Lb;
        const Qb = this.api.queries.directorEntity(Lb) >= Gb.sb.BYTES ? this.api.scratchData(Gb.sb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Qb, null === Qb) return !1;
        for (let Hb = 0; Hb < 3; Hb++) this.entityFeet[Hb] = Gb.sb.feet(Qb, 0, Hb), this.entityAim[Hb] = this.entityFeet[Hb];
        this.entityAim[1] += Gb.sb.eyeHeight(Qb, 0), this.entityHeading = Gb.sb.heading(Qb, 0);
        const Yb = Gb.sb.pitch(Qb, 0);
        this.entityPitch = Number.isNaN(Yb) ? null : Yb;
        const Vb = Gb.sb.lookHeading(Qb, 0);
        return this.entityLookHeading = Number.isNaN(Vb) ? null : Vb, !0
      }
    }
    const Wb = {
        mode: "default"
      },
      Db = {
        show: () => {},
        clear: () => {}
      };

    function Ub() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Zb {
      constructor(bb) {
        this.options = bb, this.IF = void 0, this.director = void 0, this.latest = Wb, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          Qv: 0,
          bR: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Gb.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Yk = new Int32Array(3 * Gb.Vd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Gb.Vd), this.IF = new yb(bb.api), this.director = new Bb.b(this.IF)
      }
      settingsChanged(bb) {
        let Lb = Wb;
        if (bb.length > 0) try {
          Lb = (0, Cb.b)(bb)
        } catch {}
        this.latest = Lb, this.pending = Lb
      }
      call(bb, Lb, Qb, Yb, Vb, Hb) {
        var Sb, rb;
        this.holding = !1;
        const fb = this.answeredPose && 0 === (Yb & Gb.wb.Held);
        let mb;
        try {
          mb = this.answer(bb, Lb, Qb, Yb, Vb, Hb), this.threw = !1
        } catch (Ab) {
          this.options.reportError(Ab);
          mb = !this.threw && this.answeredPose && !fb ? this.sendLastPose() : Gb.ob.None, this.threw = !0
        }
        return this.answeredPose = mb !== Gb.ob.None, this.holding = this.answeredPose && !fb, null === (Sb = (rb = this.options).showFacing) || void 0 === Sb || Sb.call(rb, this.holding ? this.facing : null), mb
      }
      holdsView() {
        return this.holding
      }
      answer(bb, Lb, Qb, Yb, Vb, Hb) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          IF: Sb
        } = this;
        Sb.readView();
        if (0 !== (Yb & Gb.wb.Held) || Sb.setViewHeading((0, Eb.s)(Sb.bodyHeading)), void 0 !== this.pending) {
          const bb = this.pending;
          this.pending = void 0, this.director.setSettings(bb), this.syncShownSettings()
        }
        this.readLook((0, qb.f)(Lb), (0, qb.f)(Qb), Yb, (0, qb.f)(Vb), (0, qb.f)(Hb));
        const rb = this.director.update(bb / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !rb) return Gb.ob.None;
        const fb = this.lastPose;
        return (0, tb.i)(rb.position, fb.position), fb.heading = (0, Eb.s)(rb.heading), fb.pitch = (0, Eb.i)(rb.pitch), fb.fovRadians = (0, Ib.i)(rb.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Gb.ob.Pose;
        switch (this.facing) {
          case "camera":
            return Gb.ob.FaceCamera;
          case "cursor":
            return Gb.ob.FaceCursor;
          default:
            return Gb.ob.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: bb,
          heading: Lb,
          pitch: Qb,
          fovRadians: Yb
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(bb[0], bb[1], bb[2], Lb, Qb, Yb) ? Gb.ob.None : this.lastAnswer
      }
      afterFrame(bb) {
        bb ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Wb, this.idle()
      }
      restart() {
        const bb = this.holding;
        this.idle(), this.holding = bb
      }
      idle() {
        var bb, Lb;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Bb.b(this.IF), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (bb = (Lb = this.options).showFacing) || void 0 === bb || bb.call(Lb, null), this.setCentres(0)
      }
      syncShownSettings() {
        const bb = this.director.getSettings();
        if (bb === this.shownSettings) return;
        this.shownSettings = bb;
        const Lb = (0, Ob.e)(bb);
        this.facing = Lb.facing, this.mouseTurns = Lb.mouseTurns
      }
      readLook(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.look;
        (0, hb.l)(Hb);
        const Sb = 0 !== (Qb & Gb.wb.LookPointed);
        if (null === this.mouseTurns && !Sb) return Hb.Qv = 0, Hb.bR = 0, void(Hb.pointedAt = void 0);
        let rb;
        Sb && (this.pointedAt.heading = Yb, this.pointedAt.pitch = Vb, rb = this.pointedAt);
        const {
          IF: fb
        } = this;
        fb.setViewHeading((0, Ob.c)(fb.getViewHeading(), bb, Lb, rb, "look" === this.mouseTurns, Hb))
      }
      writeCentres(bb) {
        const Lb = this.next,
          Qb = Math.min(bb.length, Gb.Vd);
        for (let Yb = 0; Yb < Qb; Yb++)
          for (let Qb = 0; Qb < 3; Qb++) Lb[3 * Yb + Qb] = Math.floor(bb[Yb][Qb] / Gb.D);
        this.setCentres(Qb)
      }
      setCentres(bb) {
        const {
          Yk: Lb,
          next: Qb
        } = this;
        let Yb = bb === this.centresLen;
        for (let Vb = 0; Yb && Vb < 3 * bb; Vb++) Yb = Lb[Vb] === Qb[Vb];
        Yb || (Lb.fill(0), Lb.set(Qb.subarray(0, 3 * bb)), this.centresLen = bb, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const bb = this.options.cmd();
        null !== bb && (0, Gb.Yf)(bb, 0, this.Yk, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var bb, Lb, Qb;
        return null !== (bb = null === (Lb = (Qb = this.options).screen) || void 0 === Lb ? void 0 : Lb.call(Qb)) && void 0 !== bb ? bb : Db
      }
      hidden() {
        var bb;
        return (null !== (bb = this.options.isPageHidden) && void 0 !== bb ? bb : Ub)()
      }
      now() {
        var bb, Lb, Qb;
        return null !== (bb = null === (Lb = (Qb = this.options).now) || void 0 === Lb ? void 0 : Lb.call(Qb)) && void 0 !== bb ? bb : performance.now()
      }
    }
    var nb = Qb(42808),
      vb = Qb(39461);
    const Rb = Gb.D * Gb.D * Gb.D,
      db = Math.log2(Gb.D),
      bL = Gb.D - 1,
      LL = 65535,
      QL = Gb.L.BYTES / 4,
      YL = new Uint16Array(Rb);

    function VL(bb, Lb, Qb) {
      return bb * Gb.D * Gb.D + Lb * Gb.D + Qb
    }
    class HL {
      constructor(bb) {
        this.chunk = bb
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(bb, Lb, Qb) {
        return VL(bb, Lb, Qb)
      }
    }
    class SL {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class rL {
      constructor(bb, Lb, Qb, Yb) {
        this.table = bb, this.slot = Lb, this.generation = Qb, this.epoch = Yb, this.Uw = new HL(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = YL, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get UG() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get uX() {
        const bb = this.gameVoxels(),
          Lb = this.layers ??= new Uint16Array(Gb.D);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Qb = 0; 0 !== this.staleLayers; Qb++) {
          const Yb = 1 << Qb;
          0 !== (this.staleLayers & Yb) && (this.staleLayers &= ~Yb, Lb[Qb] = fL(bb, Qb))
        }
        return Lb
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const bb = this.voxelData(),
          Lb = this.writes;
        if (null === Lb || 0 === Lb.ids.size) return bb;
        if (Lb.from !== bb) {
          const Qb = Lb.patched ??= new Uint16Array(Rb);
          Qb.set(bb);
          for (const [bb, Yb] of Lb.ids) Qb[bb] = Yb;
          Lb.from = bb
        }
        return Lb.patched
      }
      written(bb) {
        var Lb;
        return null === (Lb = this.writes) || void 0 === Lb ? void 0 : Lb.ids.get(bb)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(bb, Lb, Qb) {
        const Yb = this.writes ??= new SL;
        Yb.ids.set(bb, Lb), Qb && Yb.cleared.add(bb), null !== Yb.from && (Yb.patched[bb] = Lb);
        const Vb = 1 << (bb >> db & bL);
        Yb.layers |= Vb, this.staleLayers |= Vb, this.writeCount++
      }
      clearWrites() {
        const bb = this.writes;
        null !== bb && (this.staleLayers |= bb.layers, bb.ids.clear(), bb.cleared.clear(), bb.layers = 0, bb.from = null)
      }
      dataCleared(bb) {
        var Lb;
        return !0 === (null === (Lb = this.writes) || void 0 === Lb ? void 0 : Lb.cleared.has(bb))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const bb = this.table.slotWords(),
          Lb = this.slot * QL;
        if (this.epoch !== this.table.epoch || Lb + QL > bb.length || 0 === bb[Lb + 3] || bb[Lb + 2] !== this.generation) return this.data = YL, this.dataPtr = 0, YL;
        this.version = bb[Lb + 1];
        const Qb = bb[Lb + 0],
          Yb = bb.buffer;
        return Qb === this.dataPtr && Yb === this.dataBuffer || (this.dataPtr = Qb, this.dataBuffer = Yb, this.data = this.table.voxelsAt(Yb, Qb)), this.data
      }
    }

    function fL(bb, Lb) {
      const Qb = bb[Lb * Gb.D];
      for (let Yb = 0; Yb < Gb.D; Yb++) {
        const Vb = VL(Yb, Lb, 0);
        for (let Lb = 0; Lb < Gb.D; Lb++)
          if (bb[Vb + Lb] !== Qb) return LL
      }
      return Qb
    }
    const mL = new Uint32Array(0);

    function AL(bb, Lb, Qb) {
      return VL(bb & bL, Lb & bL, Qb & bL)
    }
    class FL {
      constructor(bb, Lb) {
        this.memory = bb, this.apiView = Lb, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = mL, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = mL, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(bb, Lb, Qb, Yb, Vb, Hb) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Hb === Gb.O.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Hb !== Gb.O.Stored && Hb !== Gb.O.Unloaded) throw new Xb.b(`ChunkSlot flags ${Hb}`);
        const Sb = (0, vb.e)(bb, Lb, Qb);
        if (Sb < 0) return;
        if (Hb === Gb.O.Unloaded) return void this.chunks.delete(Sb);
        const rb = this.chunks.get(Sb);
        (null === rb || void 0 === rb ? void 0 : rb.slot) === Yb && rb.generation === Vb || this.chunks.set(Sb, new rL(this, Yb, Vb, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const bb = this.apiView(),
          Lb = Gb.s.chunkSlotsPtr(bb, 0),
          Qb = Gb.s.chunkSlotsLen(bb, 0);
        Lb === this.slotsPtr && Qb === this.slotsLen || (this.slotsPtr = Lb, this.slotsLen = Qb, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const bb = this.apiView(),
          Lb = Gb.s.walkThroughPtr(bb, 0),
          Qb = Gb.s.walkThroughLen(bb, 0);
        Lb === this.walkPtr && Qb === this.walkLen || (this.walkPtr = Lb, this.walkLen = Qb, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const bb of this.written) bb.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const bb = this.memory().buffer;
        var Lb;
        bb !== this.slotsBuffer && (this.slotsBuffer = bb, this.slots = null !== (Lb = (0, Xb.n)(Uint32Array, bb, this.slotsPtr, this.slotsLen * QL, "the chunk directory")) && void 0 !== Lb ? Lb : mL);
        return this.slots
      }
      voxelsAt(bb, Lb) {
        try {
          var Qb;
          return null !== (Qb = (0, Xb.n)(Uint16Array, bb, Lb, Rb, "a chunk's voxels")) && void 0 !== Qb ? Qb : YL
        } catch (Yb) {
          if (!(Yb instanceof Xb.b)) throw Yb;
          return this.corruption ??= Yb, YL
        }
      }
      chunk(bb, Lb, Qb) {
        var Yb;
        return null !== (Yb = this.chunks.get((0, vb.e)(bb, Lb, Qb))) && void 0 !== Yb ? Yb : null
      }
      isLoaded(bb, Lb, Qb) {
        return void 0 !== this.chunkAt(Math.floor(bb), Math.floor(Lb), Math.floor(Qb))
      }
      wA(bb, Lb, Qb) {
        var Yb;
        const Vb = Math.floor(bb),
          Hb = Math.floor(Lb),
          Sb = Math.floor(Qb),
          rb = this.chunkAt(Vb, Hb, Sb);
        if (!rb) return 0;
        const fb = AL(Vb, Hb, Sb);
        return null !== (Yb = rb.written(fb)) && void 0 !== Yb ? Yb : rb.voxelData()[fb]
      }
      setOverlay(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Hb = this.chunkAt(bb, Lb, Qb);
        return !!Hb && (Hb.hasWrites() || this.written.push(Hb), Hb.write(AL(bb, Lb, Qb), Yb, Vb), !0)
      }
      version(bb, Lb, Qb) {
        var Yb, Vb;
        return null !== (Yb = null === (Vb = this.chunks.get((0, vb.e)(bb, Lb, Qb))) || void 0 === Vb ? void 0 : Vb.UG) && void 0 !== Yb ? Yb : null
      }
      scan(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        const fb = Gb.D;
        let mb = 0;
        for (let Ab = Math.floor(Lb / fb); Ab * fb < Vb; Ab++) {
          const Fb = Ab * fb,
            wb = Math.min(Vb - Fb, fb);
          for (let Vb = Math.floor(bb / fb); Vb * fb < Yb; Vb++) {
            const Xb = Vb * fb,
              Gb = Math.min(Yb - Xb, fb);
            for (let Yb = Math.floor(Qb / fb); Yb * fb < Hb; Yb++) {
              const Tb = this.chunks.get((0, vb.e)(Vb, Ab, Yb));
              if (!Tb) continue;
              const kb = Yb * fb,
                ib = Math.max(Qb - kb, 0),
                ab = Math.min(Hb - kb, fb),
                lb = Tb.uX,
                Nb = Tb.gameVoxels();
              for (let Qb = Math.max(Lb - Fb, 0); Qb < wb; Qb++) {
                const Lb = lb[Qb];
                if (Lb === LL || 0 !== Sb[Lb]) {
                  mb++;
                  for (let Lb = Math.max(bb - Xb, 0); Lb < Gb; Lb++) {
                    const bb = VL(Lb, Qb, 0);
                    for (let Yb = ib; Yb < ab; Yb++) {
                      const Vb = Nb[bb + Yb];
                      0 !== Sb[Vb] && rb.push(Xb + Lb, Fb + Qb, kb + Yb, Vb)
                    }
                  }
                }
              }
            }
          }
        }
        return mb
      }
      columnTops(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        (0, nb.e)(((bb, Lb, Qb) => {
          var Yb;
          return null !== (Yb = this.chunks.get((0, vb.e)(bb, Lb, Qb))) && void 0 !== Yb ? Yb : null
        }), LL, bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb)
      }
      dataCleared(bb, Lb, Qb) {
        var Yb;
        const Vb = Math.floor(bb),
          Hb = Math.floor(Lb),
          Sb = Math.floor(Qb);
        return !0 === (null === (Yb = this.chunkAt(Vb, Hb, Sb)) || void 0 === Yb ? void 0 : Yb.dataCleared(AL(Vb, Hb, Sb)))
      }
      isWalkThrough(bb) {
        if (!Number.isInteger(bb) || bb < 0 || bb > 65535) return !1;
        const Lb = this.walkWords(),
          Qb = bb >>> 5;
        return Qb < Lb.length && 1 === (Lb[Qb] >>> (31 & bb) & 1)
      }
      walkWords() {
        const bb = this.memory().buffer;
        var Lb;
        bb !== this.walkBuffer && (this.walkBuffer = bb, this.walk = null !== (Lb = (0, Xb.n)(Uint32Array, bb, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Lb ? Lb : mL);
        return this.walk
      }
      chunkAt(bb, Lb, Qb) {
        if ((0 | bb) !== bb || (0 | Lb) !== Lb || (0 | Qb) !== Qb) return;
        const Yb = (0, vb.e)(bb >> db, Lb >> db, Qb >> db);
        return Yb !== this.lastKey && (this.lastKey = Yb, this.lastChunk = this.chunks.get(Yb)), this.lastChunk
      }
    }
    var wL = Qb(42123),
      XL = Qb(41402),
      GL = Qb(41798),
      TL = Qb(39827),
      kL = Qb(40210),
      iL = Qb(36742),
      aL = Qb(42812),
      lL = Qb(42821),
      NL = Qb(39823),
      sL = Qb(901);
    const xL = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      zL = [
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
      PL = zL.map((bb => {
        let [Lb] = bb;
        return Lb
      })),
      gL = Uint8Array.from(zL, (bb => {
        let [, Lb] = bb;
        return Lb
      })),
      JL = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      eL = 8,
      KL = [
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
    var pL = Qb(39766),
      ML = Qb(39785),
      oL = Qb(4419),
      jL = Qb(39821),
      IL = Qb(42648),
      EL = Qb(39777),
      OL = Qb(941);
    class BL {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OL.c;
        this.sound = bb, this.onError = Lb, this.idle = Qb, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = bb => {
          this.cancelIdle = null;
          try {
            if (bb.timeRemaining() >= 1) {
              let bb = this.queue.shift();
              for (; void 0 !== bb && !this.load(bb);) bb = this.queue.shift()
            }
          } catch (Lb) {
            this.onError(Lb)
          } finally {
            this.schedule()
          }
        }
      }
      preload(bb) {
        const Lb = [...bb].sort(((bb, Lb) => bb - Lb));
        for (const Qb of Lb) this.asked.has(Qb) || (this.asked.add(Qb), this.queue.push(Qb));
        this.schedule()
      }
      cancel() {
        var bb;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (bb = this.cancelIdle) || void 0 === bb || bb.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(bb) {
        const Lb = this.sound(bb, !1),
          Qb = this.sound(bb, !0),
          [Yb, Vb] = "unloaded" === Lb.state() && "unloaded" !== Qb.state() ? [Qb, Lb] : [Lb, Qb],
          Hb = this.gen,
          Sb = () => {
            try {
              Hb === this.gen && "unloaded" === Vb.state() && Vb.load()
            } catch (bb) {
              this.onError(bb)
            }
          },
          rb = Yb.state();
        return "unloaded" === rb ? (Yb.once("load", Sb), Yb.load(), !0) : "unloaded" === Vb.state() && ("loading" === rb ? (Yb.once("load", Sb), !1) : (Vb.load(), !0))
      }
    }
    var hL = Qb(44894);

    function tL(bb) {
      var Lb;
      const Qb = function(bb) {
        let Lb = 0,
          Qb = PL.length;
        for (; Lb < Qb;) {
          const Yb = Lb + Qb >>> 1;
          PL[Yb] < bb ? Lb = Yb + 1 : Qb = Yb
        }
        return Lb
      }(bb);
      if ("" === bb || null === (Lb = PL[Qb]) || void 0 === Lb || !Lb.startsWith(bb)) return null;
      if (PL[Qb] === bb) return [Qb, 1];
      let Yb = Qb + 1;
      for (; Yb < PL.length && PL[Yb].startsWith(bb);) Yb++;
      return [Qb, Yb - Qb]
    }

    function CL(bb) {
      let [Lb, Qb] = bb, Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Qb ? Lb : Lb + Math.floor(Yb() * Qb)
    }

    function qL(bb) {
      for (const Lb of KL)
        if (Lb[0] <= bb && bb < Lb[0] + Lb[1]) return Lb;
      return null
    }

    function uL(bb) {
      const Lb = [];
      for (const Qb of bb) {
        const bb = tL(Qb);
        if (null !== bb)
          for (let Qb = bb[0]; Qb < bb[0] + bb[1]; Qb++) Lb.push(Qb)
      }
      return Lb
    }

    function cL(bb) {
      const Lb = [];
      for (let Qb = 0; Qb < gL.length; Qb++) gL[Qb] === bb && Lb.push(Qb);
      return Lb
    }
    const yL = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      WL = sL.f.Xi * sL.f.playerEyeToHeightRatio,
      DL = [0, 0, -1, 0, 1, 0],
      UL = xL.indexOf("note");

    function ZL(bb) {
      return bb >= 0 ? Math.min(1, bb) : 0
    }
    class nL {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.group = bb, this.loudness = Lb, this.startMs = Qb, this.howl = Yb, this.host = Vb, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const bb = this.host.alive(this.id);
        return bb ? 1e3 * this.howl.duration(this.id) / bb.rate : 0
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
    class vL {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = bb, this.listener = Lb, this.now = Qb, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new EL.d, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: bb => this.aliveVoice(bb),
          started: bb => this.started.has(bb),
          drop: bb => {
            var Lb;
            null === (Lb = this.live.get(bb)) || void 0 === Lb || Lb.howl.stop(bb), this.forget(bb)
          }
        }, this.handlers = {
          playSound: (bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) => {
            if (Yb >= PL.length) return;
            const mb = 0 !== (Vb & Gb.ee.Loop);
            (0, oL.p)("audio") && PL[Yb].startsWith("water") && (0, oL.j)("audio", `water: play ${PL[Yb]} volume ${Sb.toFixed(2)}${mb?" loop":""}${Vb&Gb.ee.TwoD?"":" spatial (not the local player's)"}`), Vb & Gb.ee.TwoD ? this.start(Yb, !1, Sb, Hb, rb, mb, qL(Yb)) : this.startSpatial(Yb, Sb, Hb, rb, mb, bb, Lb, Qb, fb, this.earDistSq(bb, Lb, Qb), qL(Yb))
          },
          soundPos: (bb, Lb, Qb, Yb) => {
            const Vb = this.core.get(Yb);
            var Hb;
            void 0 !== Vb && (null === (Hb = this.live.get(Vb)) || void 0 === Hb || Hb.howl.pos(Qb, Lb, bb, Vb))
          },
          soundSet: (bb, Lb, Qb, Yb) => {
            const Vb = this.core.get(bb),
              Hb = void 0 === Vb ? void 0 : this.live.get(Vb);
            void 0 !== Vb && Hb && (this.setRel(Vb, Lb), Hb.rate = Qb, Hb.howl.rate(Qb, Vb), Hb.spatial && Hb.howl.pannerAttr({
              refDistance: Yb
            }, Vb))
          },
          soundFade: (bb, Lb, Qb, Yb) => {
            const Vb = this.core.get(bb);
            void 0 !== Vb && this.fade(Vb, Lb, Qb, 0 !== (Yb & Gb.de.StopAfter))
          },
          soundStop: bb => {
            const Lb = this.core.get(bb);
            var Qb;
            void 0 !== Lb && (null === (Qb = this.live.get(Lb)) || void 0 === Qb || Qb.howl.stop(Lb), this.forget(Lb))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new BL(((bb, Lb) => this.howl(bb, Lb)), (bb => {
          this.errors++, console.error("Audio preload failed", bb)
        }), Yb)
      }
      preload(bb) {
        this.loader.preload(bb)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let bb = 0; bb < PL.length; bb++) {
          if (ML.e.has(xL[gL[bb]])) continue;
          const Lb = [];
          for (const Qb of [!1, !0]) {
            const Yb = RL(bb, Qb),
              Vb = this.howls.get(Yb);
            void 0 !== Vb && "loading" !== Vb.state() && Lb.push({
              key: Yb,
              howl: Vb
            })
          }
          if (Lb.some((bb => {
              let {
                howl: Lb
              } = bb;
              return "loaded" === Lb.state()
            })))
            for (const {
                key: bb,
                howl: Qb
              }
              of Lb) this.howls.delete(bb), "loaded" === Qb.state() ? (0, pL.g)(Qb) : Qb.unload()
        }
      }
      onAudioEvent(bb, Lb, Qb, Yb) {
        if (bb < Gb.o.PlaySound || bb > Gb.o.SoundReset) return !1;
        try {
          return (0, Gb.ne)(bb, Lb, Qb, Yb, this.handlers)
        } catch (Vb) {
          return this.errors++, console.error("Audio event failed", Vb), !0
        }
      }
      applyListener(bb) {
        const Lb = 0 !== Gb.t.underwater(bb, 0);
        Lb !== this.underwater && (this.underwater = Lb, this.listener.muffle(Lb));
        const Qb = 0 !== Gb.t.waterNear(bb, 0);
        if (Qb !== this.waterNear && (this.waterNear = Qb, Qb)) try {
          for (const bb of uL(IL.d)) {
            const Lb = this.howl(bb, !1);
            "unloaded" === Lb.state() && Lb.load()
          }
        } catch (Hb) {
          this.errors++, console.error("Audio preload failed", Hb)
        }
        const Yb = this.nextPose;
        for (let Sb = 0; Sb < 3; Sb++) Yb[2 - Sb] = Gb.t.listener(bb, 0, Sb), Yb[5 - Sb] = Gb.t.forward(bb, 0, Sb), Yb[8 - Sb] = Gb.t.up(bb, 0, Sb);
        0 === Yb[3] && 0 === Yb[4] && 0 === Yb[5] && Yb.set(this.posed ? this.pose.subarray(3) : DL, 3);
        for (let Sb = 0; Sb < 9; Sb++)
          if (!Number.isFinite(Yb[Sb])) return;
        const Vb = this.pose;
        if (this.posed) {
          let bb = !0;
          for (let Lb = 0; Lb < 9 && bb; Lb++) bb = Yb[Lb] === Vb[Lb];
          if (bb) return
        }
        this.listener.apply(Yb) && (Vb.set(Yb), this.posed = !0)
      }
      playGame(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = tL(bb);
        if (null === rb) return hL.b;
        const fb = CL(rb),
          mb = rb[1] > 1 ? rb : null;
        if (!Qb) {
          const {
            howl: bb,
            id: Qb
          } = this.start(fb, !1, Lb, 0, 1, Sb, mb);
          return this.gameSound(bb, Qb, !1)
        }
        const Ab = Qb[0],
          Fb = Qb[1] + WL,
          wb = Qb[2];
        if (!Number.isFinite(Ab) || !Number.isFinite(Fb) || !Number.isFinite(wb)) return hL.b;
        let Xb;
        if (Yb) {
          const bb = Ab - Yb[0],
            Lb = Fb - Yb[1],
            Qb = wb - Yb[2];
          if (Xb = bb * bb + Lb * Lb + Qb * Qb, Xb > Vb * Vb) return hL.b
        } else Xb = this.earDistSq(Ab, Fb, wb);
        const Gb = this.startSpatial(fb, Lb, 0, 1, Sb, Ab, Fb, wb, Hb, Xb, mb);
        return Gb ? this.gameSound(Gb.howl, Gb.id, !0) : hL.b
      }
      setMaster(bb, Lb) {
        this.level = ZL(bb);
        const Qb = Lb ? this.level : 0;
        if (Qb !== this.master) {
          this.master = Qb;
          for (const [bb, Lb] of this.live) Lb.fadeMs = 0, Lb.gain = Lb.rel * this.master, Lb.howl.volume(Lb.gain, bb)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Lb of [...this.core.values()]) {
          var bb;
          null === (bb = this.live.get(Lb)) || void 0 === bb || bb.howl.stop(Lb)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [bb, Lb] of [...this.live]) Lb.howl.stop(bb), this.forget(bb);
        this.core.clear()
      }
      gameSound(bb, Lb, Qb) {
        const Yb = {
          stop: () => (this.live.has(Lb) && bb.stop(Lb), Yb),
          fade: (bb, Qb, Vb) => {
            var Hb, Sb;
            const rb = this.level > 0 ? Qb / this.level : Qb > 0 && null !== (Hb = null === (Sb = this.live.get(Lb)) || void 0 === Sb ? void 0 : Sb.rel) && void 0 !== Hb ? Hb : 0;
            return this.fade(Lb, rb, Vb, !1), Yb
          },
          rate: Qb => {
            const Vb = this.live.get(Lb);
            return Vb && (Vb.rate = function(bb) {
              return bb > 0 && bb < 1 / 0 ? bb : 1
            }(Qb), bb.rate(Vb.rate, Lb)), Yb
          },
          getVolume: () => {
            var bb, Qb;
            return (null !== (bb = null === (Qb = this.live.get(Lb)) || void 0 === Qb ? void 0 : Qb.rel) && void 0 !== bb ? bb : 0) * this.level
          },
          getRelativeVolume: () => {
            var bb, Qb;
            return null !== (bb = null === (Qb = this.live.get(Lb)) || void 0 === Qb ? void 0 : Qb.rel) && void 0 !== bb ? bb : 0
          },
          setRelativeVolume: bb => (this.setRel(Lb, bb), Yb),
          setPannerAttr: Vb => {
            if (Qb && this.live.has(Lb)) {
              const Qb = {
                ...yL,
                refDistance: TL.h
              };
              for (const [bb, Lb] of Object.entries(Vb)) "number" !== typeof Lb && "string" !== typeof Lb || (Qb[bb] = Lb);
              bb.pannerAttr({
                coneOuterAngle: Qb.coneOuterAngle
              }, Lb), bb.pannerAttr(Qb, Lb)
            }
            return Yb
          },
          setPosition: Vb => (Qb && this.live.has(Lb) && Number.isFinite(Vb[0] + Vb[1] + Vb[2]) && bb.pos(Vb[2], Vb[1], Vb[0], Lb), Yb),
          setMuffle: Qb => (this.live.has(Lb) && this.listener.muffleSound(bb, Lb, Qb), Yb)
        };
        return Yb
      }
      startSpatial(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
        const Fb = this.howl(bb, !0);
        let wb = null;
        if (!Vb) {
          if (this.failed.has(Fb)) return null;
          const Qb = gL[bb] === UL ? null : (0, EL.g)(PL[bb]),
            Yb = (0, EL.e)(ZL(Lb), Math.sqrt(mb), fb);
          if (wb = new nL(Qb, Yb, this.now(), Fb, this.voiceHost), !this.voices.admit(wb)) return null
        }
        this.loadOnFirstPlay(Fb, Ab, !0);
        const Xb = function(bb, Lb, Qb, Yb, Vb) {
          if ("loaded" !== bb.state() || 0 !== bb._queue.length || !Number.isFinite(Lb + Qb + Yb)) return Vb();
          bb._pos = [Yb, Qb, Lb];
          try {
            return Vb()
          } finally {
            bb._pos = null
          }
        }(Fb, Hb, Sb, rb, (() => this.start(bb, !0, Lb, Qb, Yb, Vb, Ab)));
        return wb && (wb.id = Xb.id, wb.direct = "loaded" === Fb.state() && !Fb._playLock), Fb.pannerAttr({
          coneOuterAngle: 360
        }, Xb.id), Fb.pannerAttr({
          ...yL,
          refDistance: fb
        }, Xb.id), Fb.pos(rb, Sb, Hb, Xb.id), !Vb && this.posed && (0, jL.h)() && (0, jL.d)(xL[gL[bb]], PL[bb], Hb - this.pose[2], rb - this.pose[0]), Xb
      }
      aliveVoice(bb) {
        const Lb = this.live.get(bb);
        if (!Lb) return;
        const Qb = Lb.howl._soundById(bb);
        if (Qb && !Qb._ended) return Lb;
        this.forget(bb)
      }
      earDistSq(bb, Lb, Qb) {
        if (!this.posed) return 0;
        const Yb = bb - this.pose[2],
          Vb = Lb - this.pose[1],
          Hb = Qb - this.pose[0];
        return Yb * Yb + Vb * Vb + Hb * Hb
      }
      start(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = ZL(Qb),
          fb = this.howl(bb, Lb);
        this.loadOnFirstPlay(fb, Sb, Lb);
        const mb = fb.play(pL.c),
          Ab = rb * this.master;
        return fb.volume(Ab, mb), this.live.set(mb, {
          howl: fb,
          rel: rb,
          gain: Ab,
          fadeFrom: Ab,
          fadeAt: 0,
          fadeMs: 0,
          rate: Vb,
          handle: Yb,
          spatial: Lb,
          stopTimer: void 0
        }), 0 !== Yb && this.core.set(Yb, mb), 1 !== Vb && fb.rate(Vb, mb), Hb && fb.loop(!0, mb), {
          howl: fb,
          id: mb
        }
      }
      loadOnFirstPlay(bb, Lb, Qb) {
        "unloaded" === bb.state() && (bb.load(), null !== Lb && this.loadPick(Lb, Qb))
      }
      loadPick(bb, Lb) {
        let [Qb, Yb] = bb;
        for (let Hb = Qb; Hb < Qb + Yb; Hb++) {
          var Vb;
          const bb = this.howl(Hb, Lb);
          "unloaded" === bb.state() && "loading" !== (null === (Vb = this.howls.get(RL(Hb, !Lb))) || void 0 === Vb ? void 0 : Vb.state()) && bb.load()
        }
      }
      howl(bb, Lb) {
        const Qb = RL(bb, Lb);
        let Yb = this.howls.get(Qb);
        if (!Yb) {
          const Vb = this.createHowl(PL[bb], Lb);
          Vb.on("end", (bb => {
            Vb.loop(bb) || this.forget(bb)
          })), Vb.on("stop", (bb => {
            this.forget(bb)
          })), Vb.on("play", (bb => {
            this.live.has(bb) && this.started.add(bb)
          })), Vb.on("loaderror", (bb => {
            if ("loaded" !== Vb.state()) {
              this.failed.add(Vb);
              for (const [bb, Lb] of this.live) Lb.howl === Vb && this.forget(bb)
            } else "number" === typeof bb && this.forget(bb)
          })), this.howls.set(Qb, Vb), Yb = Vb
        }
        return Yb
      }
      setRel(bb, Lb) {
        const Qb = this.live.get(bb);
        Qb && (dL(Qb), Qb.fadeMs = 0, Qb.rel = ZL(Lb), Qb.gain = Qb.rel * this.master, Qb.howl.volume(Qb.gain, bb))
      }
      fade(bb, Lb, Qb, Yb) {
        const Vb = this.live.get(bb);
        if (!Vb) return;
        dL(Vb);
        const {
          howl: Hb
        } = Vb, Sb = this.gainNow(Vb);
        Vb.rel = ZL(Lb), Vb.gain = Vb.rel * this.master;
        const rb = Qb > 0 ? Math.min(Qb, 65535) : 0,
          fb = "loaded" !== Hb.state() || Hb._playLock,
          mb = 0 === rb || Sb === Vb.gain || fb && Hb._queue.some((bb => "fade" === bb.event));
        Vb.fadeMs = mb ? 0 : rb, mb ? Hb.volume(Vb.gain, bb) : (Vb.fadeFrom = Sb, Vb.fadeAt = this.now(), Hb.fade(Sb, Vb.gain, rb, bb)), Yb && (mb ? Hb.stop(bb) : Vb.stopTimer = setTimeout((() => {
          Vb.stopTimer = void 0, Hb.stop(bb)
        }), rb))
      }
      gainNow(bb) {
        if (bb.fadeMs > 0) {
          const Lb = (this.now() - bb.fadeAt) / bb.fadeMs;
          if (Lb < 1) return bb.fadeFrom + (bb.gain - bb.fadeFrom) * Math.max(0, Lb);
          bb.fadeMs = 0
        }
        return bb.gain
      }
      forget(bb) {
        this.started.delete(bb);
        const Lb = this.live.get(bb);
        Lb && (dL(Lb), this.live.delete(bb), 0 !== Lb.handle && this.core.get(Lb.handle) === bb && this.core.delete(Lb.handle))
      }
    }

    function RL(bb, Lb) {
      return 2 * bb + (Lb ? 1 : 0)
    }

    function dL(bb) {
      void 0 !== bb.stopTimer && (clearTimeout(bb.stopTimer), bb.stopTimer = void 0)
    }
    var bQ = Qb(44794),
      LQ = Qb(42826);
    class QQ {
      constructor(bb, Lb, Qb, Yb) {
        this.key = bb, this.model = Lb, this.host = Yb, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.O4 = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.lG = !1, this.capacity = Math.max(1, Math.ceil(Qb)), this.records = new Float32Array(this.capacity * wL.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Gb.Bc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Yb.cmd())
      }
      setOrigin(bb, Lb, Qb) {
        this.origin[0] = bb, this.origin[1] = Lb, this.origin[2] = Qb
      }
      markDirty(bb) {
        !this.lG && bb >= 0 && bb < this.capacity && bb < Gb.Bc.Max && this.hG(bb, bb + 1)
      }
      commit(bb) {
        if (this.lG) return;
        (bb = Math.min(Math.max(Math.floor(bb), 0), this.capacity, Gb.Bc.Max)) > this.count && this.hG(this.count, bb), this.count = bb;
        const {
          origin: Lb,
          sentOrigin: Qb,
          dirtyList: Yb
        } = this, Vb = this.O4 !== bb, Hb = Qb[0] !== Lb[0] || Qb[1] !== Lb[1] || Qb[2] !== Lb[2];
        if (0 === Yb.length && !Vb && !Hb) return;
        const Sb = this.host.cmd();
        if (!Sb || !this.make(Sb)) return;
        const rb = Yb.length,
          {
            records: fb,
            tailView: mb
          } = this;
        for (let Ab = 0; Ab < rb; Ab++) {
          const bb = Yb[Ab],
            Lb = bb * wL.e,
            Qb = Ab * Gb.Bc.Bytes,
            Vb = 0 !== fb[Lb + wL.i] ? Gb.Bc.Hidden : 0;
          mb.setUint32(Qb, (bb | Vb) >>> 0, !0), mb.setFloat32(Qb + 4, fb[Lb], !0), mb.setFloat32(Qb + 8, fb[Lb + 1], !0), mb.setFloat32(Qb + 12, fb[Lb + 2], !0)
        }
        if ((0, Gb.af)(Sb, 0, this.key, bb, Lb, rb, this.tailOf(rb))) {
          for (let bb = 0; bb < rb; bb++) this.isDirty[Yb[bb]] = 0;
          Yb.length = 0, this.O4 = bb, Qb[0] = Lb[0], Qb[1] = Lb[1], Qb[2] = Lb[2]
        }
      }
      grow(bb) {
        (bb = Math.ceil(bb)) <= this.capacity || this.lG || (this.records = (0, LQ.e)(this.records, new Float32Array(bb * wL.e)), this.isDirty = (0, LQ.e)(this.isDirty, new Uint8Array(bb)), this.tail = new Uint8Array(bb * Gb.Bc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = bb)
      }
      dispose() {
        this.lG || (this.lG = !0, this.host.lG(this, this.made ? this.key : null))
      }
      make(bb) {
        if (!this.made && bb) {
          const {
            item: Lb,
            scale: Qb,
            yaw: Yb
          } = this.model;
          this.made = (0, Gb.ff)(bb, 0, this.key, Lb, Qb, Yb)
        }
        return this.made
      }
      tailOf(bb) {
        const Lb = bb * Gb.Bc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Lb || (this.tailCut = this.tail.subarray(0, Lb)), this.tailCut
      }
      hG(bb, Lb) {
        const {
          dirtyList: Qb,
          isDirty: Yb
        } = this;
        for (let Vb = bb; Vb < Lb; Vb++) 0 === Yb[Vb] && (Yb[Vb] = 1, Qb.push(Vb))
      }
    }
    var YQ = Qb(740),
      VQ = Qb(46023);
    const HQ = new TextEncoder,
      SQ = new Uint8Array(0),
      rQ = [0, 0, 0];
    class fQ {
      constructor(bb, Lb) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: bb,
          serverId: Lb,
          owes: bb => {
            this.owing.add(bb)
          },
          settled: (bb, Lb) => {
            this.owing.delete(bb), Lb && this.live.delete(bb)
          }
        }
      }
      create(bb, Lb) {
        return Qb = bb, YQ.p.includes(Qb) ? this.add({
          lifeform: Ab.l.indexOf(bb)
        }, Lb) : null;
        var Qb
      }
      createCosmetic(bb, Lb) {
        const Qb = VQ.COSMETIC_MODEL_KEYS.get(bb);
        return void 0 === Qb ? null : this.add({
          attachment: Qb
        }, Lb)
      }
      add(bb, Lb) {
        const Qb = new mQ(++this.keys, bb, Lb, this.host);
        return this.live.add(Qb), Qb
      }
      disposeAll() {
        for (const bb of [...this.live]) bb.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const bb = this.host.cmd();
        for (const Lb of this.owing)
          if (!Lb.sync(bb)) return
      }
    }
    class mQ {
      constructor(bb, Lb, Qb, Yb) {
        this.key = bb, this.source = Lb, this.scale = Qb, this.host = Yb, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = SQ, this.perch = null, this.owed = 1, this.lG = !1, this.sync()
      }
      setPose(bb, Lb) {
        this.lG || (this.feet[0] = bb[0], this.feet[1] = bb[1], this.feet[2] = bb[2], this.yaw = Lb, this.owed |= 2, this.sync())
      }
      setVisible(bb) {
        this.lG || bb === this.visible || (this.visible = bb, this.owed |= 4, this.sync())
      }
      setClip(bb) {
        this.lG || bb === this.clip || (this.clip = bb, this.clipBytes = null === bb ? SQ : HQ.encode(bb), this.owed |= 16, this.sync())
      }
      setPerch(bb) {
        this.lG || (this.perch = bb, this.owed |= 32, this.sync())
      }
      dispose() {
        this.lG || (this.lG = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(bb) ? (this.host.settled(this, this.lG), !0) : (this.host.owes(this), !1)
      }
      write(bb) {
        if (!bb) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Gb.of)(bb, 0, this.key, this.source.lifeform, this.scale) : (0, Gb.Fe)(bb, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Lb,
          perch: Qb
        } = this, Yb = (2 & Lb ? Gb.ed.Pose : 0) | (4 & Lb ? Gb.ed.Visible : 0) | (16 & Lb ? Gb.ed.Clip : 0) | (32 & Lb ? Gb.ed.Perch : 0);
        if (0 !== Yb) {
          var Vb, Hb;
          if (!(0, Gb.kf)(bb, 0, this.key, Yb, this.visible ? 1 : 0, Qb ? 1 : 0, this.feet, this.yaw, Qb ? this.host.serverId(Qb.RY) : 0, null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb.offset) && void 0 !== Vb ? Vb : rQ, null !== (Hb = null === Qb || void 0 === Qb ? void 0 : Qb.yaw) && void 0 !== Hb ? Hb : 0, 16 & Lb ? this.clipBytes : SQ)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Gb.hf)(bb, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var AQ = Qb(44972);

    function FQ(bb, Lb, Qb, Yb) {
      return (0, AQ.b)(), (0, Gb.Zf)(bb, Lb, Qb, Yb)
    }
    var wQ = Qb(44786),
      XQ = Qb(44985);
    const GQ = [0, 0, 0],
      TQ = [0, 0, 0],
      kQ = [0, 0, 0],
      iQ = [0, 0, 0],
      aQ = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      lQ = [0, 0, 0],
      NQ = [0, 0],
      sQ = [1, 1, 1],
      xQ = 1 / 3;
    const zQ = XL.g;

    function PQ(bb) {
      const Lb = XL.e[bb],
        Qb = Lb && XL.g[Lb.mainMultiblock];
      return Qb && {
        main: Qb,
        x: Lb.compX,
        y: Lb.compY,
        z: Lb.compZ
      }
    }

    function gQ(bb) {
      if (null === bb || void 0 === bb) return Gb.kd;
      const Lb = +bb;
      return Number.isInteger(Lb) && Lb >= -2147483648 && Lb <= 2147483647 && String(Lb) === String(bb) ? Lb : Gb.kd
    }

    function JQ(bb, Lb, Qb) {
      return (0, Gb.gg)(bb, 0, Lb, null !== Qb && void 0 !== Qb ? Qb : Number.NaN)
    }
    class eQ {
      constructor(bb) {
        this.deps = bb, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new fQ((() => this.deps.cmd()), gQ), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new aL.e((bb => {
          const Lb = this.deps.sendCmd();
          null !== Lb && FQ(Lb, 0, wQ.e.GameCodeMessage, (0, Cb.e)((0, wQ.v)(bb)))
        }), (() => this.deps.connectionSuspended()), aL.h), this.poolHost = {
          cmd: () => this.deps.cmd(),
          lG: (bb, Lb) => {
            this.livePools.delete(bb), null !== Lb && (this.owedFrees.push(Lb), this.flushOwed())
          }
        }, this.api = bb.api, this.live = bb.live, this.chunks = bb.chunks, this.items = bb.items, this.tables = bb.tables
      }
      isLocal(bb) {
        return null !== bb && void 0 !== bb && +bb === this.api.localId
      }
      assertLocal(bb, Lb) {
        if (!this.isLocal(bb)) throw new Error(`Attempted to ${Lb} for a player that is not the local player`)
      }
      KJ(bb) {
        const Lb = this.api.KJ(bb);
        if (!Lb) throw new Error(`Entity ${bb} has no replicated position`);
        return Lb
      }
      checkValid(bb) {
        return !!this.deps.isSessionLive() && (null === bb || void 0 === bb || this.api.checkValid(bb))
      }
      isAlive(bb) {
        return !1 !== this.api.isAlive(bb)
      }
      getItemStat(bb, Lb, Qb) {
        return this.isLocal(bb) || null !== bb && "Player" === this.api.getEntityType(bb) ? this.tables.getItemStat(Lb, Qb) : this.tables.getDefaultItemStat(Lb, Qb)
      }
      getClientOption(bb, Lb) {
        return this.assertLocal(bb, "get a client option"), this.tables.getClientOption(Lb)
      }
      openShop(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(bb, "open shop"), Sb.i.YF("showShopFromServer", {
          toggle: Lb,
          BH: Qb
        }, !0)
      }
      sendMessage(bb, Lb, Qb) {
        this.assertLocal(bb, "send a message");
        const Yb = "string" === typeof Lb ? [{
          str: Lb,
          style: Qb
        }] : Lb;
        Sb.i.YF("chat", {
          content: Yb
        }, !0)
      }
      getEntityType(bb) {
        return this.api.getEntityType(bb)
      }
      getEntityName(bb) {
        const Lb = gQ(bb);
        return Lb === Gb.kd ? void 0 : (0, bQ.i)(this.api, Lb)
      }
      hasEffect(bb, Lb) {
        const Qb = gQ(bb);
        return Qb !== Gb.kd && (0, bQ.f)(this.api, Qb, Lb)
      }
      getMetaInfo(bb) {
        return this.tables.getMetaInfo(bb)
      }
      getPlayerDbId(bb) {
        return this.assertLocal(bb, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(bb, Lb, Qb) {
        if (!this.chunks.dataCleared(bb, Lb, Qb)) return (0, bQ.b)(this.api, bb, Lb, Qb)
      }
      Dk(bb, Lb, Qb, Yb) {
        this.setBlockId(bb, Lb, Qb, this.tables.getItemId(Yb))
      }
      setOtherEntitySetting(bb, Lb, Qb, Yb) {
        if (!this.isLocal(bb)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Gb.wd, Qb)) throw new Error(`Unknown other-entity setting ${Qb}`);
        const Vb = Gb.wd[Qb],
          Hb = gQ(Lb);
        if (Hb === Gb.kd || !this.deps.beforeWrite()) return;
        const Sb = (0, Cb.e)(Yb);
        if (Sb.length > 16384) throw new Error(`The other-entity setting ${Qb}'s value is over 16384 bytes`);
        const rb = this.api.memoryView(Uint8Array, this.api.scratch(), Sb.length, "set_other_entity_setting's value");
        rb && (rb.set(Sb), this.api.queries.setOtherEntitySetting(Hb, Vb, Sb.length))
      }
      getPositionView(bb) {
        return this.live.position(+bb)
      }
      readDrawnPosition(bb, Lb) {
        return this.api.readDrawnPosition(gQ(bb), Lb)
      }
      getDrawnHeading(bb) {
        const Lb = this.drawnEntity(bb);
        if (!Lb) return null;
        if (1 === Gb.sb.headingIsDrawn(Lb, 0)) return Gb.sb.heading(Lb, 0);
        const Qb = this.api.apiView;
        return this.isLocal(bb) && 0 === (Gb.s.playerFlags(Qb, 0) & Gb.Kd.FreeCam) ? Gb.s.heading(Qb, 0) : null
      }
      getDrawnEyeHeight(bb) {
        const Lb = this.drawnEntity(bb),
          Qb = Lb ? Gb.sb.eyeHeight(Lb, 0) : 0;
        return Qb > 0 ? Qb : null
      }
      isArmourPartWorn(bb, Lb) {
        const Qb = this.drawnEntity(bb);
        return null !== Qb && 0 !== (Gb.sb.armourWorn(Qb, 0) & 1 << Ab.b.indexOf(Lb))
      }
      drawnEntity(bb) {
        const Lb = gQ(bb);
        return Lb === Gb.kd || this.api.queries.directorEntity(Lb) < Gb.sb.BYTES ? null : this.api.scratchData(Gb.sb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(bb) {
        const Lb = gQ(bb);
        return Lb !== Gb.kd && 1 === this.api.queries.entityDrawn(Lb)
      }
      getPlayerIds() {
        return XQ.e.ids()
      }
      getPlayerCosmetics(bb) {
        var Lb;
        return null !== (Lb = (0, XQ.i)(bb)) && void 0 !== Lb ? Lb : null
      }
      getLocalPlayerMovement() {
        const bb = Gb.s.playerFlags(this.api.apiView, 0);
        return 0 === (bb & Gb.Kd.Replay) && this.api.readDrawnPosition(this.api.localId, kQ) ? {
          onGround: 0 !== (bb & Gb.Kd.OnGround),
          jumpHeld: 0 !== (bb & Gb.Kd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, GL.A)(this.deps.localPhysicsType())
      }
      UHb(bb) {
        return this.isLocal(bb) ? this.items.zA() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var bb, Lb;
        return "Gun" === (null === (bb = this.aliveHeld()) || void 0 === bb || null === (Lb = bb.typeObj) || void 0 === Lb ? void 0 : Lb.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.zA()
      }
      isCrosshairShown() {
        var bb, Lb;
        const Qb = (0, kL.b)(Yb.c.get("crosshairGameView"), Yb.c.get("crosshairShownOverride"));
        if (null !== Qb) return Qb;
        const Vb = null === (bb = this.aliveHeld()) || void 0 === bb ? void 0 : bb.typeObj,
          Hb = "Gun" === (null === Vb || void 0 === Vb ? void 0 : Vb.type),
          Sb = Hb || !0 === (null === Vb || void 0 === Vb ? void 0 : Vb.showsAimingUi),
          rb = 0 === (Gb.s.playerFlags(this.api.apiView, 0) & Gb.Kd.ZoomFirstPerson),
          fb = null !== (Lb = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Lb ? Lb : null;
        return (0, kL.g)({
          gun: Hb,
          aimable: Sb
        }, rb, (0, iL.b)(), fb)
      }
      setCrosshairShown(bb) {
        Yb.c.set({
          crosshairShownOverride: bb
        })
      }
      getInventoryFreeSlotCount(bb) {
        return this.isLocal(bb) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(bb) {
        return this.isLocal(bb) ? this.items.selectedSlot : null
      }
      getItemSlot(bb, Lb) {
        return this.isLocal(bb) ? this.items.slot(Lb) : null
      }
      swapInventorySlots(bb, Lb) {
        return this.items.swap(bb, Lb)
      }
      isPlayerCrouching(bb) {
        if (this.isLocal(bb)) return 0 !== (Gb.s.playerFlags(this.api.apiView, 0) & Gb.Kd.Crouching);
        const Lb = gQ(bb);
        return Lb !== Gb.kd && 1 === this.api.queries.entityCrouching(Lb)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Gb.s.playerFlags(this.api.apiView, 0) & Gb.Kd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.PVb()
      }
      getActionRay() {
        const bb = this.api.apiView;
        for (let Lb = 0; Lb < 3; Lb++) aQ.origin[Lb] = Gb.s.uVb(bb, 0, Lb), aQ.direction[Lb] = Gb.s.actionDir(bb, 0, Lb);
        return aQ
      }
      canModifyBlockAt(bb, Lb, Qb) {
        return 1 === this.api.queries.canModify(bb, Lb, Qb)
      }
      isSolidToPlayerBlockId(bb) {
        return this.tables.isSolidBlockId(bb) && !this.chunks.isWalkThrough(bb)
      }
      blockNameToBlockId(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(bb, Lb)
      }
      blockIdToBlockName(bb) {
        return this.tables.nameOfId(bb)
      }
      GHb(bb, Lb, Qb, Yb, Vb) {
        return 1 === this.api.queries.terrainBlocked(Yb, bb, Lb, Qb, gQ(null !== Vb && void 0 !== Vb ? Vb : null))
      }
      getChunkVersion(bb, Lb, Qb) {
        return this.chunks.version(bb, Lb, Qb)
      }
      scanBlocks(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        return this.chunks.scan(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb)
      }
      readColumnTops(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        this.chunks.columnTops(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(bb, Lb, Qb) {
        return this.chunks.isLoaded(bb, Lb, Qb)
      }
      getBlockId(bb, Lb, Qb) {
        return this.chunks.wA(bb, Lb, Qb)
      }
      playSound(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(bb)) return null;
        const Sb = this.playSoundFrom(Lb, Qb, Vb, Hb);
        return 1 === Yb ? Sb : Sb.rate(Yb)
      }
      preloadSounds(bb) {
        var Lb, Qb;
        null === (Lb = (Qb = this.deps).preloadSounds) || void 0 === Lb || Lb.call(Qb, bb)
      }
      prepareSoundMuffle(bb) {
        (0, NL.g)(bb)
      }
      playSoundFrom(bb, Lb, Qb, Yb) {
        var Vb, Hb;
        const Sb = this.deps.playSound;
        if (!Sb) return hL.b;
        const rb = null === Qb || void 0 === Qb ? void 0 : Qb.Jb,
          fb = null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb.maxHearDist) && void 0 !== Vb ? Vb : TL.d,
          mb = null !== (Hb = null === Qb || void 0 === Qb ? void 0 : Qb.refDistance) && void 0 !== Hb ? Hb : TL.h;
        let Ab = null;
        if (Array.isArray(rb)) GQ[0] = rb[0], GQ[1] = rb[1], GQ[2] = rb[2], Ab = GQ;
        else if (void 0 !== rb && null !== rb) {
          const bb = gQ(rb);
          if (!this.api.isLocal(bb)) {
            if (!this.api.readPosition(bb, GQ)) return hL.b;
            Ab = GQ
          }
        }
        return Sb(bb, Lb, Ab, Ab && this.ear(), fb, mb, Yb)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, TQ)) TQ[1] += WL;
        else {
          const bb = this.api.apiView;
          if (0 === Gb.s.viewProj(bb, 0, 3) && 0 === Gb.s.viewProj(bb, 0, 7) && 0 === Gb.s.viewProj(bb, 0, 11)) return null;
          for (let Lb = 0; Lb < 3; Lb++) TQ[Lb] = Gb.s.eye(bb, 0, Lb)
        }
        return Number.isFinite(TQ[0] + TQ[1] + TQ[2]) ? TQ : null
      }
      setBlockId(bb, Lb, Qb, Yb) {
        if (!Number.isInteger(Yb) || Yb < 0 || Yb > 65535) throw new Error(`Invalid block id ${Yb}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(bb, Lb, Qb)) return;
        const Vb = Math.floor(bb),
          Hb = Math.floor(Lb),
          Sb = Math.floor(Qb),
          rb = this.predictedCells(Vb, Hb, Sb, Yb);
        if (1 === this.api.queries.Dk(Vb, Hb, Sb, Yb)) {
          for (let bb = 0; bb < rb.length; bb += 5) this.chunks.setOverlay(rb[bb], rb[bb + 1], rb[bb + 2], rb[bb + 3], 1 === rb[bb + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(bb, Lb) {
        return this.deps.particles.create(bb, Lb)
      }
      playParticleEffect(bb) {
        this.deps.particles.playEffect(bb)
      }
      burstParticlePreset(bb, Lb, Qb) {
        this.deps.particles.burstPreset(bb, Lb, Qb)
      }
      createGameMesh(bb, Lb, Qb) {
        const Yb = ++this.meshKeys,
          Vb = this.deps.cmd();
        if (!Vb) return Yb;
        const {
          look: Hb,
          colour: Sb
        } = function(bb) {
          switch (bb.kind) {
            case void 0:
            case "flatEmissive":
              return bb.onTop ? {
                look: Gb.cc.FlatOnTop,
                colour: [...bb.rgb, bb.alpha]
              } : bb.opaque ? {
                look: Gb.cc.FlatOpaque,
                colour: [...bb.rgb, 1]
              } : {
                look: Gb.cc.Flat,
                colour: [...bb.rgb, bb.alpha]
              };
            case "chevronPath":
              return {
                look: Gb.cc.Chevrons, colour: [...(0, lL.e)(bb.colour), bb.alpha]
              };
            case "furnaceFire":
              return {
                look: Gb.cc.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Lb), rb = Math.floor(bb.positions.length / 3), fb = function(bb, Lb) {
          const Qb = Math.floor(bb.positions.length / 3),
            Yb = bb.indices.length,
            Vb = Qb * (Lb ? 5 : 3),
            Hb = new Uint8Array(4 * (Vb + Yb)),
            Sb = new DataView(Hb.buffer);
          for (let mb = 0; mb < 3 * Qb; mb++) Sb.setFloat32(4 * mb, bb.positions[mb], !0);
          if (Lb) {
            var rb;
            const Lb = null !== (rb = bb.uvs) && void 0 !== rb ? rb : [];
            for (let bb = 0; bb < 2 * Qb; bb++) {
              var fb;
              Sb.setFloat32(4 * (3 * Qb + bb), null !== (fb = Lb[bb]) && void 0 !== fb ? fb : 0, !0)
            }
          }
          for (let mb = 0; mb < Yb; mb++) Sb.setUint32(4 * (Vb + mb), bb.indices[mb], !0);
          return Hb
        }(bb, (0, wL.l)(Lb));
        return (0, Gb.Oe)(Vb, 0, Yb, Hb, Sb, Qb, rb, bb.indices.length, fb) && this.liveMeshes.add(Yb), Yb
      }
      setGameMesh(bb, Lb) {
        var Qb;
        const Yb = this.deps.cmd();
        if (!Yb) return;
        let Vb = 0;
        Lb.anchor && (Vb |= Gb.ec.Anchor, lQ[0] = Lb.anchor[0], lQ[1] = Lb.anchor[1], lQ[2] = Lb.anchor[2]), void 0 !== Lb.visible && (Vb |= Gb.ec.Visible), Lb.uvOffset && (Vb |= Gb.ec.UvOffset, NQ[0] = Lb.uvOffset[0], NQ[1] = Lb.uvOffset[1]);
        const Hb = null !== (Qb = Lb.visibility) && void 0 !== Qb ? Qb : 1;
        void 0 !== Lb.visibility && (Vb |= Gb.ec.Visibility), Lb.scale && (Vb |= Gb.ec.Scale, sQ[0] = Lb.scale[0], sQ[1] = Lb.scale[1], sQ[2] = Lb.scale[2]), 0 !== Vb && (0, Gb.Ue)(Yb, 0, bb, Vb, Lb.visible ? 1 : 0, lQ, NQ, Hb, sQ)
      }
      disposeGameMesh(bb) {
        const Lb = this.deps.cmd();
        Lb && !(0, Gb.Qe)(Lb, 0, bb) || this.liveMeshes.delete(bb)
      }
      hasPackModel(bb) {
        var Lb, Qb, Yb;
        return null !== (Lb = null === (Qb = (Yb = this.deps).hasPackModel) || void 0 === Qb ? void 0 : Qb.call(Yb, bb)) && void 0 !== Lb && Lb
      }
      disposeGameOutput() {
        const bb = bb => {
          try {
            bb()
          } catch (Lb) {
            console.error("Error freeing client game output", Lb)
          }
        };
        for (const Lb of [...this.liveMeshes]) bb((() => {
          this.disposeGameMesh(Lb)
        }));
        for (const Lb of [...this.livePools]) bb((() => {
          Lb.dispose()
        }));
        bb((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), bb((() => {
          this.setGroundArrowStyle(null)
        })), bb((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), bb((() => {
          this.setCrosshairShown(null)
        })), bb((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), bb((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(bb, Lb) {
        const Qb = this.tables.idOf(bb.item);
        if (void 0 === Qb) return null;
        const Yb = new QQ(++this.poolKeys, {
          item: Qb,
          scale: bb.scale,
          yaw: bb.yaw
        }, Lb, this.poolHost);
        return this.livePools.add(Yb), Yb
      }
      createMobModel(bb, Lb) {
        return this.mobModels.create(bb, Lb)
      }
      createCosmeticModel(bb, Lb) {
        return this.mobModels.createCosmetic(bb, Lb)
      }
      setRouteChevrons(bb) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !bb || 0 === bb.cells.length) return;
        const Lb = `${bb.colour} ${bb.alpha}`;
        Lb !== this.routeLook && (this.routeLook = Lb, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(bb) {
          const [Lb, Qb, Yb] = bb[0].pos, Vb = [], Hb = [], Sb = [];
          return bb.forEach(((bb, rb) => {
            let {
              pos: fb,
              way: [mb, Ab]
            } = bb;
            const Fb = fb[0] - Lb + .5,
              wb = fb[1] - Qb + .04,
              Xb = fb[2] - Yb + .5,
              [Gb, Tb] = [.35 * -Ab, .35 * mb],
              [kb, ib] = [rb * xQ, (rb + 1) * xQ],
              ab = Vb.length / 3;
            Vb.push(Fb - .5 * mb + Gb, wb, Xb - .5 * Ab + Tb), Vb.push(Fb - .5 * mb - Gb, wb, Xb - .5 * Ab - Tb), Vb.push(Fb + .5 * mb + Gb, wb, Xb + .5 * Ab + Tb), Vb.push(Fb + .5 * mb - Gb, wb, Xb + .5 * Ab - Tb), Hb.push(0, kb, 1, kb, 0, ib, 1, ib), Sb.push(ab, ab + 1, ab + 2, ab + 1, ab + 3, ab + 2)
          })), {
            positions: Vb,
            uvs: Hb,
            indices: Sb
          }
        }(bb.cells), {
          kind: "chevronPath",
          colour: bb.colour,
          alpha: bb.alpha
        }, bb.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(bb) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(bb, 250) / 1e3 * 1.2 * xQ) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(bb) {
        this.pendingStyle = bb, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const bb = this.owedFrees;
        if (0 === bb.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const Lb = this.deps.cmd();
        if (!Lb) return bb.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let Qb = 0;
        for (; Qb < bb.length && (0, Gb.ef)(Lb, 0, bb[Qb]);) Qb++;
        bb.splice(0, Qb);
        const Yb = this.pendingStyle;
        if (void 0 !== Yb) {
          (Yb ? (0, Gb.ig)(Lb, 0, Yb.width, Yb.alpha, 1, Yb.endAtSolidFace ? 1 : 0) : (0, Gb.ig)(Lb, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Vb = this.pendingFar;
        void 0 !== Vb && (0, Gb.cg)(Lb, 0, null !== Vb && void 0 !== Vb ? Vb : 0, null === Vb ? 1 : 0) && (this.pendingFar = void 0);
        const Hb = this.pendingTurn;
        void 0 !== Hb && (0, Gb.te)(Lb, 0, Hb.direction, Hb.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(bb, Lb) {
        const Qb = this.deps.cmd(),
          Yb = gQ(bb);
        Qb && Yb !== Gb.kd && (0, Gb.ng)(Qb, 0, Yb, Lb)
      }
      setFacingTolerance(bb, Lb) {
        const Qb = this.deps.cmd(),
          Yb = gQ(bb);
        Qb && Yb !== Gb.kd && JQ(Qb, Yb, Lb)
      }
      forEachEntity(bb) {
        const {
          api: Lb
        } = this;
        for (let Qb = 0; Qb < Lb.idStr.length; Qb++) {
          const Yb = Lb.idStr[Qb];
          null === Yb || sb(Lb.kinds[Qb]) || bb(Yb)
        }
      }
      getEntityInfo(bb) {
        return this.deps.entityInfo.get(bb)
      }
      isEntityInteractable(bb) {
        const Lb = gQ(bb);
        return Lb !== Gb.kd && 1 === this.api.queries.entityInteractable(Lb)
      }
      isLocalPlayer(bb) {
        return this.isLocal(bb)
      }
      getLineOwner(bb) {
        var Lb;
        const Qb = null === (Lb = this.deps.entityInfo.get(bb)) || void 0 === Lb ? void 0 : Lb.meshOpts;
        if (!Qb) return null;
        try {
          const {
            lineToEId: bb
          } = JSON.parse(Qb);
          return null !== bb && void 0 !== bb ? bb : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const bb = this.api.apiView;
        return iQ[0] = Gb.s.eye(bb, 0, 0), iQ[1] = Gb.s.eye(bb, 0, 1), iQ[2] = Gb.s.eye(bb, 0, 2), iQ
      }
      getCameraFar() {
        return Gb.s.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(bb) {
        null !== bb && (this.farSet = !0), this.pendingFar = bb, this.flushOwed()
      }
      turnCamera(bb, Lb) {
        this.writeTurn({
          direction: [bb[0], bb[1], bb[2]],
          ms: Lb
        })
      }
      writeTurn(bb) {
        const Lb = this.deps.cmd();
        this.pendingTurn = Lb && !(0, Gb.te)(Lb, 0, bb.direction, bb.ms) ? bb : void 0
      }
      clearPickupDelay(bb) {
        const Lb = this.deps.cmd(),
          Qb = gQ(bb);
        Lb && Qb !== Gb.kd && (0, Gb.xe)(Lb, 0, Qb)
      }
      sendChat(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Qb = this.deps.sendCmd();
        return null !== Qb && FQ(Qb, 0, wQ.e.Chat, (0, Cb.e)((0, wQ.m)({
          Nm: bb,
          sm: Lb
        })))
      }
      sendMessageToServer(bb, Lb) {
        this.gameMessages.push(bb, Lb)
      }
      predictedCells(bb, Lb, Qb, Yb) {
        const Vb = this.chunks,
          Hb = [],
          Sb = (bb, Lb, Qb, Yb, Vb) => {
            Hb.push(bb, Lb, Qb, Yb, this.tables.blockRootId(Vb) === this.tables.blockRootId(Yb) ? 0 : 1)
          },
          rb = Vb.wA(bb, Lb, Qb),
          fb = PQ(rb);
        if (fb) {
          const [Yb, Hb, mb] = [bb - fb.x, Lb - fb.y, Qb - fb.z], Ab = zQ[Vb.wA(Yb, Hb, mb)], Fb = null === Ab || void 0 === Ab ? void 0 : Ab.positions.some((bb => bb.id === rb && bb.x === fb.x && bb.y === fb.y && bb.z === fb.z));
          for (const bb of (Fb && Ab ? Ab : fb.main).positions) Vb.wA(Yb + bb.x, Hb + bb.y, mb + bb.z) === bb.id && Sb(Yb + bb.x, Hb + bb.y, mb + bb.z, 0, bb.id)
        }
        const mb = PQ(Yb);
        if (mb)
          for (const Fb of mb.main.positions) {
            const [Yb, Hb, rb] = [bb + Fb.x - mb.x, Lb + Fb.y - mb.y, Qb + Fb.z - mb.z];
            Sb(Yb, Hb, rb, Fb.id, Vb.wA(Yb, Hb, rb))
          } else Sb(bb, Lb, Qb, Yb, rb);
        const Ab = this.tables;
        if ((0 !== Ab.attachedTopOf(rb) || 0 !== Ab.attachedTopOf(Yb)) && Vb.isLoaded(bb, Lb + 1, Qb)) {
          let fb = Vb.wA(bb, Lb + 1, Qb);
          for (let Yb = 0; Yb < Hb.length; Yb += 5) Hb[Yb] === bb && Hb[Yb + 1] === Lb + 1 && Hb[Yb + 2] === Qb && (fb = Hb[Yb + 3]);
          const mb = this.attachedTopWrite(rb, Yb, fb);
          void 0 !== mb && Sb(bb, Lb + 1, Qb, mb, fb)
        }
        return Hb
      }
      attachedTopWrite(bb, Lb, Qb) {
        const Yb = this.tables,
          Vb = Yb.attachedTopOf(bb),
          Hb = Yb.attachedTopOf(Lb),
          Sb = 0 !== Vb && 0 !== Qb && Yb.blockRootId(Qb) === Yb.blockRootId(Vb);
        return 0 !== Vb && 0 !== Hb && Yb.blockRootId(bb) === Yb.blockRootId(Lb) ? Sb && Qb !== Hb ? Hb : void 0 : 0 === Hb || !Sb && 0 !== Qb ? Sb ? 0 : void 0 : Hb
      }
    }
    const KQ = Gb.uc + Gb.xc * Gb.Ec.BYTES,
      pQ = 2147483647,
      MQ = new TextDecoder,
      oQ = new TextEncoder,
      jQ = Object.freeze({
        mr: 0,
        kA: null,
        amountAddedToSlot: 0
      }),
      IQ = new Proxy({}, {
        get: () => () => Gb.td
      });

    function EQ(bb) {
      return Number.isInteger(bb) && bb >= 0 && bb <= 65535
    }

    function OQ(bb) {
      return Number.isInteger(bb) && bb >= 0 && bb <= 4294967295
    }
    class BQ {
      constructor(bb) {
        this.deps = bb, this.QL = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Gb.xc), this.ids = new Uint16Array(Gb.xc), this.amounts = new Uint16Array(Gb.xc), this.attrRead = new Float64Array(Gb.xc).fill(-1), this.stale = new Uint16Array(Gb.xc), this.staleVersion = new Uint32Array(Gb.xc), this.instances = new Uint32Array(Gb.xc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(bb) {
        var Lb;
        return Number.isInteger(bb) && bb >= 0 && bb < this.len && 0 !== this.ids[bb] && null !== (Lb = this.facades[bb]) && void 0 !== Lb ? Lb : null
      }
      zA() {
        return this.slot(this.selected)
      }
      playerItems() {
        const bb = [];
        for (let Lb = 0; Lb < Math.min(Gb.zd, this.len); Lb++) bb.push(this.slot(Lb));
        return bb
      }
      freeSlots() {
        let bb = 0;
        for (let Lb = 0; Lb < Math.min(Gb.zd - Gb.i, this.len); Lb++) 0 === this.ids[Lb] && bb++;
        return bb
      }
      amountOf(bb) {
        let Lb = 0;
        for (let Yb = 0; Yb < Math.min(Gb.zd, this.len); Yb++) {
          const Vb = this.slot(Yb);
          var Qb;
          if ((null === Vb || void 0 === Vb ? void 0 : Vb.name) === bb) Lb += null !== (Qb = Vb.amount) && void 0 !== Qb ? Qb : 1
        }
        return Lb
      }
      instance(bb) {
        var Lb;
        return null !== (Lb = this.instances[bb]) && void 0 !== Lb ? Lb : 0
      }
      watch(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      touch() {
        this.version++
      }
      flush(bb) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const Qb of [...this.listeners]) try {
            Qb()
          } catch (Lb) {
            bb(Lb)
          }
        }
      }
      chestOpened(bb, Lb, Qb) {
        this.QL[0] = bb, this.QL[1] = Lb, this.QL[2] = Qb, this.version++
      }
      refresh() {
        const bb = this.deps.api.apiView,
          Lb = Gb.s.inventoryViewPtr(bb, 0),
          Qb = Gb.s.inventoryVersion(bb, 0),
          Yb = Gb.s.selectedSlot(bb, 0);
        Yb !== this.selected && (this.selected = Yb, this.version++);
        const Vb = Gb.s.slotIcon(bb, 0);
        if (Vb !== this.slotIconId && (this.slotIconId = Vb, this.iconChanged = !0), Lb === this.viewPtr && Qb === this.viewVersion) return;
        this.viewPtr = Lb, this.viewVersion = Qb;
        const Hb = this.deps.api.memoryData(Lb, KQ, 4, "the inventory view"),
          Sb = Hb ? Math.min(Hb.getUint32(0, !0), Gb.xc) : 0;
        Sb !== this.len && (this.len = Sb, this.version++);
        let rb = 0;
        for (let fb = 0; fb < Gb.xc; fb++) {
          const bb = Gb.uc + fb * Gb.Ec.BYTES,
            Lb = null !== Hb && fb < Sb ? Gb.Ec.item(Hb, bb) : 0;
          if (0 === Lb || null === Hb) {
            0 !== this.ids[fb] && (this.ids[fb] = 0, this.attrRead[fb] = -1, this.instances[fb]++, this.version++);
            continue
          }
          const Qb = Gb.Ec.amount(Hb, bb),
            Yb = Gb.Ec.attrVersion(Hb, bb);
          Lb === this.ids[fb] && Qb === this.amounts[fb] || this.fill(fb, Lb, Qb), Yb !== this.attrRead[fb] && (this.stale[rb] = fb, this.staleVersion[rb] = Yb, rb++)
        }
        rb > 0 && this.fetchAttributes(rb)
      }
      fill(bb, Lb, Qb) {
        const {
          tables: Yb
        } = this.deps, Vb = Lb !== this.ids[bb];
        let Hb = this.facades[bb];
        Hb || (Hb = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[bb] = Hb), Vb && (Hb.name = Yb.nameOfId(Lb), Hb.typeObj = Yb.itemType(Lb), Hb.attributes = {
          customAttributes: {}
        }, this.attrRead[bb] = -1, this.instances[bb]++), Hb.amount = 0 === Qb ? null : Qb, this.ids[bb] = Lb, this.amounts[bb] = Qb, this.version++
      }
      fetchAttributes(bb) {
        const {
          api: Lb,
          onError: Qb
        } = this.deps, Yb = Lb.memoryView(Uint16Array, Lb.scratch(), bb, "item_attributes_batch's slots");
        if (!Yb) return void this.markRead(bb);
        Yb.set(this.stale.subarray(0, bb));
        const Vb = Lb.queries.itemAttributesBatch(bb),
          Hb = 4294967295 === Vb ? null : Lb.memoryData(Lb.scratch(), Vb, 4, "item_attributes_batch's answer");
        if (!Hb) return void this.markRead(bb);
        const Sb = new Uint8Array(Hb.buffer, Hb.byteOffset, Vb);
        for (let fb = 0; fb + 8 <= Vb;) {
          const bb = Hb.getUint16(fb, !0),
            Lb = Hb.getUint32(fb + 4, !0),
            Yb = Sb.subarray(fb + 8, fb + 8 + Lb);
          fb += 8 + (0, wb.Ie)(Lb);
          const Vb = this.facades[bb];
          if (Vb && 0 !== this.ids[bb] && 0 !== Lb) {
            try {
              Vb.attributes = JSON.parse(MQ.decode(Yb))
            } catch (rb) {
              Qb(rb)
            }
            this.version++
          }
        }
        this.markRead(bb)
      }
      markRead(bb) {
        for (let Lb = 0; Lb < bb; Lb++) this.attrRead[this.stale[Lb]] = this.staleVersion[Lb]
      }
      swap(bb, Lb) {
        return EQ(bb) && EQ(Lb) && this.settle(this.queries().invSwap(bb, Lb))
      }
      move(bb, Lb, Qb) {
        return EQ(bb) && EQ(Lb) && OQ(Qb) && this.settle(this.queries().invMove(bb, Lb, Qb))
      }
      quickMove(bb, Lb, Qb, Yb) {
        var Vb, Hb;
        if (!EQ(bb) || !EQ(Lb) || !EQ(Qb) || null !== Yb && !OQ(Yb)) return null;
        const Sb = this.queries().invQuickMove(bb, Lb, Qb, null === Yb ? -1 : Math.min(Yb, pQ)),
          rb = Sb === Gb.td ? Gb.Ob : null !== (Vb = null === (Hb = this.extras()) || void 0 === Hb ? void 0 : Hb[1]) && void 0 !== Vb ? Vb : Gb.Ob;
        return this.settle(Sb), rb === Gb.Ob ? null : rb
      }
      remove(bb, Lb, Qb) {
        return EQ(bb) && OQ(Lb) && this.settle(this.queries().invRemove(bb, Lb, Qb ? 1 : 0))
      }
      selectSlot(bb) {
        return EQ(bb) && this.settle(this.queries().selectSlot(bb))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(bb, Lb, Qb) {
        if (!EQ(bb) || !Number.isInteger(Lb)) return !1;
        const [Yb, Vb, Hb] = Qb;
        return this.settle(this.queries().invEnchant(bb, Lb, Math.floor(Yb), Math.floor(Vb), Math.floor(Hb)))
      }
      craft(bb, Lb, Qb) {
        let Yb;
        try {
          Yb = this.deps.tables.getItemId(bb)
        } catch {
          return jQ
        }
        if (!EQ(Lb) || null !== Qb && (Number.isNaN(Qb) || Qb < 0)) return jQ;
        const Vb = null === Qb || Qb > pQ ? -1 : Math.floor(Qb),
          Hb = this.queries().craft(Yb, Lb, Vb);
        let Sb = jQ;
        const rb = Hb === Gb.td ? null : this.extras();
        if (rb) {
          const [bb, Lb, Qb] = rb;
          Sb = {
            mr: bb,
            kA: Lb === Gb.Ob ? null : Lb,
            amountAddedToSlot: Qb
          }
        }
        return this.settle(Hb), Sb
      }
      salvage(bb, Lb, Qb) {
        let Yb;
        try {
          Yb = this.deps.tables.getItemId(Lb)
        } catch {
          return !1
        }
        return EQ(bb) && Number.isInteger(Qb) && this.settle(this.queries().salvage(bb, Yb, Math.max(Math.min(Qb, pQ), -pQ)))
      }
      craftingView(bb, Lb, Qb) {
        var Yb;
        if (this.stopped) return null;
        const {
          api: Vb,
          onError: Hb
        } = this.deps, Sb = bb ? oQ.encode(bb) : null;
        if (null !== Sb) {
          if (Sb.length > 1024) return Hb(new Error(`The crafting station ${bb}'s name is over 1024 bytes`)), null;
          const Lb = Vb.memoryView(Uint8Array, Vb.scratch(), Sb.length, "crafting_view's station");
          if (!Lb) return null;
          Lb.set(Sb)
        }
        const rb = EQ(Lb) && EQ(Qb),
          fb = Vb.queries.craftingView(null !== (Yb = null === Sb || void 0 === Sb ? void 0 : Sb.length) && void 0 !== Yb ? Yb : 0, rb ? Lb : 0, rb ? Qb : 0);
        return fb < Gb.lb.BYTES ? (Vb.reportCorruption(`crafting_view's answer of ${fb} bytes`), null) : Vb.memoryData(Vb.scratch(), fb, 1, "crafting_view's answer")
      }
      queries() {
        var bb, Lb;
        return !1 === (null === (bb = (Lb = this.deps).beforeOp) || void 0 === bb ? void 0 : bb.call(Lb)) ? (this.stopped = !0, IQ) : this.deps.api.queries
      }
      extras() {
        const {
          api: bb
        } = this.deps;
        return bb.memoryView(Uint32Array, bb.scratch(), 3, "a sync query's extra words")
      }
      settle(bb) {
        if (bb === Gb.sd)(0, AQ.b)();
        else if (bb !== Gb.td) {
          const Lb = this.deps.cmd();
          Lb && function(bb, Lb, Qb) {
            return (0, AQ.b)(), (0, Gb.sg)(bb, Lb, Qb)
          }(Lb, 0, bb) || this.deps.onError(new Error(`Sync op ${bb}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), bb !== Gb.td
      }
    }
    const hQ = 1 / .6,
      tQ = [0, 1, 0],
      CQ = [0, 0, 0],
      qQ = new Uint8Array(0),
      uQ = 1.2 * sL.f.wi,
      cQ = new TextEncoder,
      yQ = [0, 0, 0],
      WQ = [0, 0, 0],
      DQ = new Map;

    function UQ(bb) {
      let Lb = DQ.get(bb);
      return Lb || (DQ.size >= 64 && DQ.clear(), Lb = cQ.encode(`{"emitRate":${bb}}`), DQ.set(bb, Lb)), Lb
    }

    function ZQ(bb) {
      return Number.isFinite(bb) && bb > 0 ? bb : 0
    }

    function nQ(bb, Lb) {
      for (let Qb = 0; Qb < 3; Qb++) {
        const Yb = Math.abs(Lb[Qb]);
        yQ[Qb] = bb[Qb] - Yb, WQ[Qb] = 2 * Yb
      }
      return Number.isFinite(yQ[0] + yQ[1] + yQ[2] + WQ[0] + WQ[1] + WQ[2])
    }

    function vQ(bb, Lb) {
      return "pos1" === bb || "pos2" === bb ? void 0 : Lb
    }

    function RQ(bb, Lb, Qb) {
      return bb.length > Gb.Jd.MaxOpts ? (Qb(new Error(`${Lb}'s particle opts are over ${Gb.Jd.MaxOpts} bytes of JSON`)), null) : bb
    }
    const dQ = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class bY {
      constructor(bb) {
        this.deps = bb, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(bb, Lb) {
        var Qb;
        const Yb = this.sink(),
          Vb = null !== (Qb = Lb.half) && void 0 !== Qb ? Qb : CQ;
        if (!Yb || this.live >= Gb.Jd.MaxLiveKeys || this.nextKey > Gb.Jd.MaxKey || !nQ(Lb.pos, Vb)) return dQ;
        const Hb = this.nextKey,
          Sb = RQ(function(bb) {
            var Lb, Qb, Yb;
            const Vb = JSON.stringify({
              texture: "string" === typeof bb.texture ? bb.texture : "smokePuff",
              capacity: bb.capacity,
              minLifeTime: bb.minLifeTime,
              maxLifeTime: bb.maxLifeTime,
              minSize: bb.minSize,
              maxSize: bb.maxSize,
              minEmitPower: bb.minEmitPower,
              maxEmitPower: bb.maxEmitPower,
              emitRate: ZQ(bb.emitRate),
              gravity: null !== (Lb = bb.gravity) && void 0 !== Lb ? Lb : CQ,
              dir1: null !== (Qb = bb.dir1) && void 0 !== Qb ? Qb : tQ,
              dir2: null !== (Yb = bb.dir2) && void 0 !== Yb ? Yb : tQ,
              colorGradients: bb.colorGradients,
              blendMode: bb.blendMode
            });
            return cQ.encode(Vb)
          }(bb), "createParticles", this.deps.onError);
        return Sb && (0, Gb.xf)(Yb, 0, Hb, 0, Gb.Jd.PresetNone, 0, yQ, WQ, Sb) ? (this.nextKey++, this.live++, this.started = !0, new LY(this, this.session, Hb, bb, Vb)) : dQ
      }
      playEffect(bb) {
        const Lb = this.sink(),
          {
            pos1: Qb,
            pos2: Yb
          } = bb;
        if (!Lb || !Qb || !Yb) return;
        for (let Hb = 0; Hb < 3; Hb++) yQ[Hb] = Math.min(Qb[Hb], Yb[Hb]), WQ[Hb] = Math.abs(Yb[Hb] - Qb[Hb]);
        if (!Number.isFinite(yQ[0] + yQ[1] + yQ[2] + WQ[0] + WQ[1] + WQ[2])) return;
        const Vb = RQ(cQ.encode(JSON.stringify(bb, vQ)), "playParticleEffect", this.deps.onError);
        Vb && (0, Gb.tf)(Lb, 0, 0, Gb.Jd.PresetNone, Gb.Jd.HasBox, 0, yQ, WQ, Vb)
      }
      burstPreset(bb, Lb, Qb) {
        const Yb = this.sink(),
          Vb = Math.min(Math.floor(Qb), Gb.Jd.MaxBurst);
        if (!Yb || !Object.hasOwn(Gb.hc, bb) || !(Vb > 0)) return;
        const Hb = uQ;
        for (let Sb = 0; Sb < 3; Sb++) yQ[Sb] = Lb[Sb] - Hb / 2, WQ[Sb] = Hb;
        Number.isFinite(yQ[0] + yQ[1] + yQ[2]) && (0, Gb.tf)(Yb, 0, 0, Gb.hc[bb], Gb.Jd.HasBox, Vb, yQ, WQ, qQ)
      }
      sessionEnded() {
        this.session++;
        const bb = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !bb || (0, Gb.Af)(bb, 0)
      }
      sinkFor(bb) {
        return bb === this.session ? this.deps.cmd() : null
      }
      stop(bb, Lb) {
        const Qb = this.sinkFor(bb);
        Qb && (0, Gb.Bf)(Qb, 0, Lb) && this.live--
      }
    }
    class LY {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.owner = bb, this.session = Lb, this.key = Qb, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Vb[0]), Math.abs(Vb[1]), Math.abs(Vb[2])], this.rate = ZQ(Yb.emitRate), this.emitted = this.rate > 0;
        const Hb = Yb.maxLifeTime * hQ * 1e3 + 250;
        this.stopDelayMs = Hb >= 0 ? Math.min(Hb, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(bb, Lb) {
        const Qb = this.sink();
        if (Qb) {
          if (Lb)
            for (let bb = 0; bb < 3; bb++) this.half[bb] = Math.abs(Lb[bb]);
          nQ(bb, this.half) && (0, Gb.Ef)(Qb, 0, this.key, Gb.Jd.HasBox, yQ, WQ, qQ)
        }
      }
      setEmitRate(bb) {
        const Lb = this.sink(),
          Qb = ZQ(bb);
        Lb && Qb !== this.rate && (0, Gb.Ef)(Lb, 0, this.key, 0, CQ, CQ, UQ(Qb)) && (this.rate = Qb, this.emitted ||= Qb > 0)
      }
      emit(bb) {
        const Lb = this.sink(),
          Qb = Math.min(Math.floor(bb), Gb.Jd.MaxBurst);
        Lb && Qb > 0 && (0, Gb.tf)(Lb, 0, this.key, Gb.Jd.PresetNone, 0, Qb, CQ, CQ, qQ) && (this.emitted = !0)
      }
      emitPoints(bb, Lb, Qb) {
        const Yb = this.sink(),
          Vb = Math.min(Math.floor(Qb), Gb.Jd.MaxPoints, Math.floor(Lb.length / 4));
        if (!Yb || !(Vb > 0) || !Number.isFinite(bb[0] + bb[1] + bb[2])) return;
        const Hb = new Uint8Array(Lb.buffer, Lb.byteOffset, Vb * Gb.Jd.PointBytes);
        (0, Gb.uf)(Yb, 0, this.key, Vb, bb, Hb) && (this.emitted = !0)
      }
      setDirections(bb, Lb) {
        const Qb = this.sink();
        if (!Qb || !Number.isFinite(bb[0] + bb[1] + bb[2] + Lb[0] + Lb[1] + Lb[2])) return;
        const Yb = cQ.encode(JSON.stringify({
          dir1: [bb[0], bb[1], bb[2]],
          dir2: [Lb[0], Lb[1], Lb[2]]
        }));
        (0, Gb.Ef)(Qb, 0, this.key, 0, CQ, CQ, Yb)
      }
      stop() {
        const bb = this.sink();
        this.stopped = !0, bb && (this.emitted ? (this.rate > 0 && (0, Gb.Ef)(bb, 0, this.key, 0, CQ, CQ, UQ(0)), setTimeout((() => {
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
    const QY = YQ.q,
      YY = new TextDecoder;

    function VY(bb, Lb) {
      const {
        serverIds: Qb,
        kinds: Yb
      } = bb;
      let Vb = 0;
      for (let Hb = 0; Hb < Qb.length; Hb++) {
        const bb = Qb[Hb];
        if (bb !== Gb.kd && !sb(Yb[Hb])) {
          if (Vb === Lb.length) {
            const bb = new Int32Array(Math.max(64, 2 * Vb));
            bb.set(Lb), Lb = bb
          }
          Lb[Vb++] = bb
        }
      }
      return {
        ids: Lb,
        count: Vb
      }
    }

    function HY(bb, Lb) {
      return bb.length >= Lb ? bb : new Int32Array(Math.max(Lb, 2 * bb.length))
    }

    function SY(bb, Lb, Qb, Yb) {
      for (let Vb = 0; Vb < Qb; Vb += 4096) {
        const Hb = Math.min(4096, Qb - Vb),
          Sb = bb.memoryView(Int32Array, bb.scratch(), Hb, "entity_info_batch's ids");
        if (!Sb) return !1;
        Sb.set(Lb.subarray(Vb, Vb + Hb));
        const rb = bb.queries.entityInfoBatch(Hb),
          fb = 4294967295 === rb ? null : bb.memoryData(bb.scratch(), rb, 4, "entity_info_batch's records");
        if (!fb) return !1;
        for (let bb = 0; bb + Gb.Ub.BYTES <= rb;) {
          const Lb = Gb.Ub.len(fb, bb);
          Yb(Gb.Ub.serverId(fb, bb), rY(fb, bb, Lb)), bb += Gb.Ub.BYTES + (0, wb.Ie)(Lb)
        }
      }
      return !0
    }

    function rY(bb, Lb, Qb) {
      var Yb, Vb, Hb;
      const Sb = Gb.Ub.kind(bb, Lb),
        rb = 0 === Sb ? null : xb(Sb);
      if (null === rb) return null;
      const fb = Gb.Ub.variation(bb, Lb),
        mb = Gb.Ub.pose(bb, Lb),
        Ab = Gb.Ub.meta(bb, Lb),
        Fb = Gb.Ub.mesh(bb, Lb),
        wb = 0 !== (Gb.Ub.flags(bb, Lb) & Gb.Tb.HasOpts),
        Xb = QY[rb];
      return Object.freeze({
        type: rb,
        variation: fb === Gb.qd ? void 0 : null !== (Yb = null !== (Vb = null === Xb || void 0 === Xb ? void 0 : Xb[fb]) && void 0 !== Vb ? Vb : null === Xb || void 0 === Xb ? void 0 : Xb[0]) && void 0 !== Yb ? Yb : "default",
        pose: mb === Gb.qc ? void 0 : null !== (Hb = Gb.Ib[mb]) && void 0 !== Hb ? Hb : Gb.Ib[0],
        metaInfo: Ab === Gb.qc ? void 0 : Gb.bd[Ab],
        meshKind: Fb === Gb.qc ? void 0 : Gb._c[Fb],
        meshOpts: wb ? YY.decode(new Uint8Array(bb.buffer, bb.byteOffset + Lb + Gb.Ub.BYTES, Qb)) : void 0
      })
    }
    const fY = 1,
      mY = 2;
    class AY {
      constructor(bb) {
        this.deps = bb, this.wanted = 0, this.zA = !1, this.refused = !1
      }
      get on() {
        return this.zA
      }
      want(bb, Lb) {
        this.wanted = Lb ? this.wanted | bb : this.wanted & ~bb;
        const Qb = 0 !== this.wanted;
        if (Qb === this.zA) return;
        const Yb = this.deps.cmd();
        null !== Yb ? (0, Gb.yg)(Yb, 0, Qb ? 1 : 0) ? (this.zA = Qb, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.zA = !1
      }
    }
    class FY {
      constructor(bb) {
        this.deps = bb, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(bb) {
        var Lb;
        return this.complete || this.fill(), null !== (Lb = this.entries.get("string" === typeof bb ? bb : String(bb))) && void 0 !== Lb ? Lb : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(bb) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const bb = new Int32Array(2 * this.pending.length);
            bb.set(this.pending), this.pending = bb
          }
          this.pending[this.pendingCount++] = bb
        }
      }
      removed(bb) {
        this.entries.size > 0 && this.entries.delete(String(bb))
      }
      refresh() {
        const bb = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (bb > 0 && this.complete) {
          const {
            api: Lb
          } = this.deps;
          let Qb = 0;
          const Yb = this.ids = HY(this.ids, bb);
          for (let Vb = 0; Vb < bb; Vb++) {
            const bb = this.pending[Vb],
              Hb = Lb.indexById.get(bb);
            void 0 === Hb || sb(Lb.kinds[Hb]) ? this.entries.delete(String(bb)) : Yb[Qb++] = bb
          }
          Qb > 0 && !this.batch(Yb, Qb) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(fY, !1)
      }
      fill() {
        const {
          api: bb
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: bb
          } = this.deps, Lb = bb.on;
          bb.want(fY, !0), !Lb && bb.on && (this.refill = this.midFrame)
        }
        const {
          ids: Lb,
          count: Qb
        } = VY(bb, this.ids);
        this.ids = Lb, Qb > 0 && !this.batch(Lb, Qb) && (this.refill = !0)
      }
      batch(bb, Lb) {
        return SY(this.deps.api, bb, Lb, ((bb, Lb) => {
          null === Lb ? this.entries.delete(String(bb)) : this.entries.set(String(bb), Lb)
        }))
      }
    }
    var wY = Qb(6817);

    function XY(bb) {
      if ("message" !== bb.type || bb.Nm !== wY.$b.NewClientOptions || bb.payloadKind !== wb.lc.Msgpack) return null;
      const Lb = (0, Cb.b)(bb.payload);
      if (null === Lb || "object" !== typeof Lb || Array.isArray(Lb)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Lb
    }
    var GY = Qb(773),
      TY = Qb(40217);

    function kY(bb, Lb, Qb, Yb, Vb, Hb, rb) {
      var fb, mb, Ab;
      switch (bb) {
        case Gb.he.ToggleMenu: {
          const bb = Gb.F[Lb];
          Sb.i.YF("toggleMenu", void 0 === bb ? "inventory" : `inventory|${bb}`);
          break
        }
        case Gb.he.EditBoard:
          Sb.i.YF("EditBoard", {
            pos: 0 === Lb ? null : Qb
          });
          break;
        case Gb.he.EditCodeBlock:
        case Gb.he.ViewCodeBlock:
          Sb.i.YF("EditCodeBlock", {
            pos: Qb,
            canChangePos: bb === Gb.he.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Gb.he.EditCustomLobbyBlock:
          Sb.i.YF("EditCustomLobbyBlock", {
            pos: Qb
          });
          break;
        case Gb.he.OpenIronChest:
          Sb.i.YF("OpenIronChest", {
            pos: Qb
          });
          break;
        case Gb.he.EditNameTag:
          Sb.i.YF("EditNameTag", null !== (fb = null === (mb = Vb.zA()) || void 0 === mb || null === (Ab = mb.attributes.customAttributes) || void 0 === Ab ? void 0 : Ab.text) && void 0 !== fb ? fb : "");
          break;
        case Gb.he.EditBook: {
          var Fb, wb, Tb;
          const bb = null === (Fb = Vb.zA()) || void 0 === Fb ? void 0 : Fb.attributes;
          Sb.i.YF("EditBook", {
            pages: (0, GY.U)(null === bb || void 0 === bb || null === (wb = bb.customAttributes) || void 0 === wb ? void 0 : wb.pages),
            title: null !== (Tb = null === bb || void 0 === bb ? void 0 : bb.customDisplayName) && void 0 !== Tb ? Tb : "Title",
            isPublished: !(null === bb || void 0 === bb || !bb.customDescription)
          });
          break
        }
        case Gb.he.CantChangeBlock:
          ! function(bb, Lb) {
            const Qb = Lb.getClientOption("cantChangeError"),
              Yb = Lb.getClientOption(bb ? "cantBuildError" : "cantBreakError"),
              Vb = bb ? Qb : Yb;
            (Lb.getClientOption("canChange") || Vb || "You cannot modify this block" !== Qb) && Sb.i.YF("showBottomMessage", {
              message: Yb || Qb,
              type: "Error"
            })
          }(1 === Lb, Hb);
          break;
        case Gb.he.MiddleBarStart:
          Sb.i.YF("middleScreenBarInitiate", {
            duration: Yb,
            zV: 1 === Qb[0],
            horizBarRemOffset: Lb
          });
          break;
        case Gb.he.MiddleBarStop:
          Sb.i.YF("middleScreenBarRemove");
          break;
        case Gb.he.Hitmarker:
          Sb.i.YF("localGunHitmarker", {
            wL: 1 === Lb
          });
          break;
        case Gb.he.ShotsLeft:
          Sb.i.YF("localPlayerNewShotsLeft", Yb);
          break;
        case Gb.he.AimingOverlay:
          Sb.i.YF("aimingOverlay", 3 === (3 & Lb) ? "sniper" : "none");
          break;
        case Gb.he.BottomMessage:
          Sb.i.YF("showBottomMessage", JSON.parse(rb()));
          break;
        case Gb.he.Crosshair:
          Vb.inaccuracy = (0, qb.f)(Yb), (0, TY.d)().crosshairAccuracy(Vb.inaccuracy);
          break;
        case Gb.he.ChargeStage:
          break;
        case Gb.he.EmoteWheelClose:
          Sb.i.YF("requestEmoteWheelClose");
          break;
        case Gb.he.BlockMined:
          Sb.i.YF("localBlockMined");
          break;
        default:
          throw new Xb.b(`UiEvent of no kind: what ${bb}`)
      }
    }
    var iY = Qb(41595),
      aY = Qb(36812),
      lY = Qb(2464),
      NY = Qb(40306),
      sY = Qb(36829),
      xY = Qb(6805);
    const zY = 10,
      PY = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      gY = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      JY = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function eY(bb, Lb) {
      let Qb, Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Hb = () => (Qb = (0, lY.r)(Qb, Lb()), Qb);
      return {
        current: Hb,
        watch(Lb) {
          const Qb = () => {
              Lb(Hb())
            },
            Sb = [bb.watch(Qb)];
          return null !== Yb && Sb.push((0, lY.t)((bb => {
            bb.some(Yb) && Qb()
          }))), null !== Vb && Sb.push(Vb(Qb)), () => {
            for (const bb of Sb) bb()
          }
        }
      }
    }

    function KY(bb) {
      return bb && {
        name: bb.name,
        amount: bb.amount,
        attributes: bb.attributes
      }
    }
    const pY = new WeakMap;

    function MY(bb) {
      let Lb = pY.get(bb);
      return void 0 === Lb && (Lb = (0, sY.creativeItemIds)().map((Lb => ({
        name: bb.nameOfId(Lb),
        amount: bb.isStackableId(Lb) ? 1 : null,
        attributes: (0, iY.d)("Gun" === (0, sY.itemTypeOf)(Lb) ? {
          type: "Gun",
          clipSize: (0, sY.clipSizeOf)(Lb)
        } : void 0)
      }))), pY.set(bb, Lb)), Lb
    }

    function oY(bb, Lb, Qb, Yb) {
      const Vb = Lb => (bb.flush(Yb), Lb),
        Hb = Qb => {
          var Yb, Vb, Hb, Sb, rb, fb, mb;
          const Ab = bb.slot(Qb);
          if (!Ab) return null;
          const {
            rootName: Fb,
            metaStr: wb
          } = Lb.getMetaInfo(Ab.name);
          return {
            name: Ab.name,
            amount: Ab.amount,
            attributes: Ab.attributes,
            instance: bb.instance(Qb),
            displayName: null !== (Yb = Ab.attributes.customDisplayName) && void 0 !== Yb ? Yb : Lb.getDisplayName(Fb),
            requiresAmmo: "RequiresAmmo" === wb,
            clipSize: null !== (Vb = null !== (Hb = null === (Sb = Ab.attributes.customAttributes) || void 0 === Sb || null === (rb = Sb.gunStats) || void 0 === rb ? void 0 : rb.clipSize) && void 0 !== Hb ? Hb : null === (fb = Lb.getGunStats(Fb)) || void 0 === fb ? void 0 : fb.clipSize) && void 0 !== Vb ? Vb : null === (mb = Ab.typeObj) || void 0 === mb ? void 0 : mb.clipSize
          }
        },
        rb = function(bb, Lb) {
          let Qb = null,
            Yb = {
              focus: null,
              recipes: [],
              detail: null
            },
            Vb = -1;
          const Hb = new Set;
          return {
            read() {
              var Hb, Sb;
              if (null === Qb) return null !== Yb.focus && (Yb = {
                ...Yb,
                focus: null
              }), Yb;
              if (Yb.focus === Qb && Vb === bb.changes) return Yb;
              if (Vb = bb.changes, 0 === bb.length) return Yb = {
                focus: Qb,
                recipes: [],
                detail: null
              }, Yb;
              let rb = 0;
              if (null !== Qb.recipe) try {
                rb = Lb.getItemId(Qb.recipe.name)
              } catch {}
              const fb = bb.craftingView(Qb.station, rb, null !== (Hb = null === (Sb = Qb.recipe) || void 0 === Sb ? void 0 : Sb.rr) && void 0 !== Hb ? Hb : 0);
              return Yb = null === fb ? {
                focus: Qb,
                recipes: [],
                detail: null
              } : function(bb, Lb, Qb) {
                let Yb = Gb.lb.BYTES;
                const Vb = [];
                for (let Ab = Gb.lb.recipes(bb, 0); Ab > 0; Ab--) {
                  const Qb = Gb.bb.flags(bb, Yb),
                    Hb = {
                      name: Lb.nameOfId(Gb.bb.item(bb, Yb)),
                      rr: Gb.bb.recipe(bb, Yb),
                      requires: [],
                      produces: Gb.bb.produces(bb, Yb),
                      haveIngredients: 0 !== (Qb & Gb.ab.HaveIngredients),
                      listed: 0 !== (Qb & Gb.ab.Listed)
                    };
                  let Sb = Gb.bb.requires(bb, Yb);
                  for (Yb += Gb.bb.BYTES; Sb > 0; Sb--) {
                    const Qb = Gb.eb.items(bb, Yb);
                    Hb.requires.push({
                      items: EY(bb, Yb + Gb.eb.BYTES, Qb, Lb),
                      amt: Gb.eb.amount(bb, Yb)
                    }), Yb += Gb.eb.BYTES + 2 * Qb
                  }
                  Vb.push(Hb)
                }
                const Hb = Gb.lb.flags(bb, 0);
                if (null === Qb.recipe || 0 === (Hb & Gb.hb.Detail)) return {
                  focus: Qb,
                  recipes: Vb,
                  detail: null
                };
                const Sb = {},
                  rb = {};
                for (let Ab = Gb.lb.ingredients(bb, 0); Ab > 0; Ab--) {
                  const Qb = Gb.Z.item(bb, Yb),
                    Vb = Gb.Z.from(bb, Yb),
                    Hb = Gb.Z.amount(bb, Yb);
                  Yb += Gb.Z.BYTES;
                  const fb = Vb === Gb.E ? null : EY(bb, Yb, Vb, Lb);
                  if (null !== fb && (Yb += 2 * Vb), 0 === Qb) continue;
                  const mb = Lb.nameOfId(Qb);
                  Sb[mb] = Hb, null !== fb && (rb[mb] = fb)
                }
                const {
                  name: fb,
                  rr: mb
                } = Qb.recipe;
                return {
                  focus: Qb,
                  recipes: Vb,
                  detail: {
                    name: fb,
                    rr: mb,
                    craftAllTimes: Gb.lb.craftAllTimes(bb, 0),
                    roomForOne: 0 !== (Hb & Gb.hb.RoomForOne),
                    resultStackable: Boolean(Lb.getItemStat(fb, "stackable")),
                    amounts: Sb,
                    ingredientsCraftedFrom: rb
                  }
                }
              }(fb, Lb, Qb), Yb
            },
            setFocus(bb) {
              Qb = bb;
              for (const Lb of [...Hb]) Lb()
            },
            watchFocus: bb => (Hb.add(bb), () => {
              Hb.delete(bb)
            })
          }
        }(bb, Lb);
      return {
        states: {
          inventory: eY(bb, (() => {
            const Qb = bb.length;
            if (0 === Qb) return PY;
            const Yb = [];
            for (let Lb = 0; Lb < Gb.zd; Lb++) Yb.push(KY(bb.slot(Lb)));
            const Vb = bb.slotIcon,
              Hb = Yb[bb.selectedSlot];
            0 !== Vb && Hb && (Yb[bb.selectedSlot] = {
              ...Hb,
              icon: Lb.nameOfId(Vb)
            });
            const Sb = !0 === Lb.getClientOption("creative");
            let rb = [],
              fb = null;
            if (Qb > Gb.zd) {
              for (let Lb = Gb.zd; Lb < Qb; Lb++) rb.push(KY(bb.slot(Lb)));
              fb = {
                type: null,
                pos: [...bb.QL],
                numSlots: Qb - Gb.zd,
                ironChest: null
              }
            } else Sb && (rb = MY(Lb));
            return {
              player: Yb,
              chestOrCreative: rb,
              chest: fb,
              creative: Sb,
              selectedSlot: bb.selectedSlot,
              freeSlots: bb.freeSlots()
            }
          }), (0, lY.l)("creative")),
          hotbar: eY(bb, (() => {
            if (0 === bb.length) return gY;
            const Lb = [];
            for (let bb = 0; bb < zY; bb++) Lb.push(Hb(bb));
            return {
              items: Lb,
              ammo: bb.amountOf("Ammo"),
              selectedSlot: bb.selectedSlot
            }
          }), (0, lY.i)("DisplayName", "GunStats")),
          crafting: eY(bb, rb.read, null, rb.watchFocus),
          heldItemAim: eY(bb, (() => {
            var Lb;
            if (!Qb()) return JY;
            const Yb = null === (Lb = bb.zA()) || void 0 === Lb ? void 0 : Lb.typeObj,
              Vb = "Gun" === (null === Yb || void 0 === Yb ? void 0 : Yb.type);
            return {
              gun: Vb,
              aimable: Vb || !0 === (null === Yb || void 0 === Yb ? void 0 : Yb.showsAimingUi),
              chargeName: "Chargeable" === (null === Yb || void 0 === Yb ? void 0 : Yb.type) ? Yb.name : null
            }
          }), null, (bb => function(bb, Lb) {
            let Qb = bb();
            return (0, xY.w)((() => {
              const Yb = bb();
              Yb !== Qb && (Qb = Yb, Lb(Yb))
            }))
          }(Qb, bb)))
        },
        events: {
          hotbarSlotRequested: (0, lY.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, lY.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, lY.c)("numkeyPressed"),
          inventoryDropRequested: (0, lY.c)("DropInvenItem"),
          chestToggled: (0, lY.c)("chestToggleFromServer"),
          chestRefreshed: (0, lY.c)("chestRefreshedFromServer", IY),
          inventorySynced: (0, lY.c)("syncedInvenFromServer", IY),
          enchantingTableOpened: (0, lY.c)("enchantingTable", (bb => {
            let {
              position: Qb,
              wA: Yb
            } = bb;
            return {
              position: [...Qb],
              blockName: Lb.getMetaInfo(Yb).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Lb) {
            bb.selectSlot(Lb), bb.flush(Yb)
          },
          removeInventoryItem(Lb) {
            let {
              slot: Qb,
              amount: Yb,
              drop: Hb
            } = Lb;
            return Vb(bb.remove(Qb, Yb, Hb))
          },
          swapInventorySlots(Lb) {
            let {
              a: Qb,
              b: Yb
            } = Lb;
            return Vb(bb.swap(Qb, Yb))
          },
          moveInventoryItem(Lb) {
            let {
              from: Qb,
              to: Yb,
              amount: Hb
            } = Lb;
            return Vb(bb.move(Qb, Yb, Hb))
          },
          quickMoveInventoryItem(Lb) {
            let {
              slot: Qb,
              start: Yb,
              end: Hb,
              amount: Sb
            } = Lb;
            return Vb(bb.quickMove(Qb, Yb, Hb, Sb))
          },
          closeChest() {
            bb.closeChest(), bb.flush(Yb), Sb.i.YF("chestClosedByPlayer")
          },
          focusCrafting(bb) {
            rb.setFocus(bb)
          },
          craftRecipe(Lb) {
            let {
              name: Qb,
              rr: Yb,
              times: Hb
            } = Lb;
            return Vb(bb.craft(Qb, Yb, Hb))
          },
          salvageItem(Lb) {
            let {
              slot: Qb,
              name: Yb,
              amount: Hb
            } = Lb;
            return Vb(bb.salvage(Qb, Yb, Hb))
          },
          enchantItem(Lb) {
            let {
              slot: Qb,
              level: Yb,
              tablePos: Vb
            } = Lb;
            bb.enchant(Qb, Yb, Vb)
          }
        },
        queries: {
          enchantingOffer(Qb) {
            let {
              slot: Yb,
              blockName: Vb
            } = Qb;
            return function(bb, Lb, Qb, Yb) {
              const Vb = bb.slot(Qb);
              if (!Vb || !Lb.getClientOption("canCraft") || !(0, aY.o)(Yb) || (0, aY.k)(Vb.attributes)) return jY;
              const Hb = (0, sY.enchantmentPerksOf)(Lb.getItemId(Vb.name));
              if (0 === Hb.length) return jY;
              const Sb = [];
              for (let rb = 0; rb < NY.e; rb++) {
                const {
                  commonProb: bb,
                  uncommonProb: Lb,
                  rareProb: Qb,
                  epicProb: Vb,
                  legendaryProb: Hb,
                  level: fb
                } = (0, aY.e)(Yb, rb);
                Sb.push({
                  level: fb,
                  odds: [bb, Lb, Qb, Vb, Hb].map((bb => 100 * bb))
                })
              }
              return {
                perks: [...Hb],
                options: Sb
              }
            }(bb, Lb, Yb, Vb)
          }
        }
      }
    }
    const jY = Object.freeze({
      perks: [],
      options: []
    });

    function IY() {
      return null
    }

    function EY(bb, Lb, Qb, Yb) {
      const Vb = [];
      for (let Hb = 0; Hb < Qb; Hb++) {
        const Qb = bb.getUint16(Lb + 2 * Hb, !0);
        0 !== Qb && Vb.push(Yb.nameOfId(Qb))
      }
      return Vb
    }
    class OY {
      constructor(bb) {
        this.api = bb, this.positions = new Map, this.targeted = {
          eQb: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          fk: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(bb) {
        let Lb = this.positions.get(bb);
        return Lb || (this.api.checkValid(bb) || this.api.isLocal(bb) ? (Lb = [NaN, NaN, NaN], this.api.readPosition(bb, Lb), this.positions.set(bb, Lb), Lb) : null)
      }
      PVb() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Lb, Qb] of this.positions) this.api.readPosition(Lb, Qb) || this.api.checkValid(Lb) || this.api.isLocal(Lb) || this.positions.delete(Lb);
        const bb = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Gb.s.playerFlags(bb, 0) & Gb.Kd.Breaking) && Gb.s.breakingProgress(bb, 0) >= 0, this.isBreaking)
          for (let Lb = 0; Lb < 3; Lb++) this.breaking[Lb] = Gb.s.breakingPos(bb, 0, Lb)
      }
      refreshTarget() {
        const bb = this.api.apiView,
          Lb = Gb.s.targetBlockId(bb, 0);
        if (this.hasTarget = Lb !== Gb.md, this.hasTarget) {
          const Qb = this.targeted;
          Qb.eQb = Lb;
          for (let Lb = 0; Lb < 3; Lb++) Qb.position[Lb] = Gb.s.targetBlock(bb, 0, Lb), Qb.normal[Lb] = Gb.s.targetNormal(bb, 0, Lb), Qb.fk[Lb] = Gb.s.targetAdjacent(bb, 0, Lb)
        }
      }
      despawned(bb) {
        const Lb = this.positions.get(bb);
        Lb && !this.api.isLocal(bb) && (Lb.fill(NaN), this.positions.delete(bb))
      }
    }
    var BY = Qb(44805),
      hY = Qb(44797),
      tY = Qb(39730),
      CY = Qb(39829);
    const qY = 1,
      uY = 2;
    class cY {
      constructor() {
        this.game = new CY.e, this.client = new CY.e, this.zA = 0, this.movesFly = null
      }
      setGame(bb) {
        if (null === bb || "object" !== typeof bb) return !1;
        const {
          key: Lb,
          value: Qb
        } = bb;
        return "string" === typeof Lb && (this.game.setBooleanType(Lb, Boolean(Qb)), !0)
      }
      setClient(bb, Lb) {
        this.client.setBooleanType(bb, Lb)
      }
      clearGame() {
        this.game = new CY.e, this.movesFly = null
      }
      setMovesFly(bb) {
        this.movesFly = bb
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? qY : 0) | (this.client._getTotalBooleanVal() ? uY : 0)
      }
      write(bb) {
        const Lb = this.perms(),
          {
            movesFly: Qb
          } = this;
        if (Lb === this.zA && null === Qb) return !0;
        let Yb = Gb.Xb.Keep;
        return null !== Qb && (Yb = Qb ? Gb.Xb.On : Gb.Xb.Off), !(!bb || !(0, Gb.Ke)(bb, 0, Yb, Lb, Qb ? 1 : 0)) && (this.zA = Lb, this.movesFly = null, !0)
      }
    }
    var yY = Qb(44916);
    class WY {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = bb, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: rb.d,
          get y() {
            return Lb()
          }
        }
      }
      get hasView() {
        const bb = this.api.apiView,
          Lb = Gb.s.viewProj;
        return 0 !== Lb(bb, 0, 3) || 0 !== Lb(bb, 0, 7) || 0 !== Lb(bb, 0, 11) || 0 !== Lb(bb, 0, 15)
      }
      get cameraPosition() {
        const bb = this.api.apiView,
          {
            eye: Lb
          } = this;
        for (let Qb = 0; Qb < 3; Qb++) Lb[Qb] = Gb.s.eye(bb, 0, Qb);
        return Lb
      }
      get cameraDirection() {
        const bb = this.api.apiView,
          Lb = Gb.s.viewProj,
          Qb = Lb(bb, 0, 3),
          Yb = Lb(bb, 0, 7),
          Vb = Lb(bb, 0, 11),
          Hb = Math.hypot(Qb, Yb, Vb),
          {
            forward: Sb
          } = this;
        return Hb > 0 && (Sb[0] = Qb / Hb, Sb[1] = Yb / Hb, Sb[2] = Vb / Hb), Sb
      }
      get cameraHeading() {
        return Gb.s.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Gb.s.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Gb.s.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Gb.s.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(bb) {
        return this.screenPos(bb, !0)
      }
      screenPos(bb, Lb) {
        this.clip(bb, Lb);
        const {
          clipX: Qb,
          clipY: Yb,
          clipW: Vb
        } = this;
        if (Vb > 0) {
          const bb = Qb / Vb * 50,
            Lb = -Yb / Vb * 50;
          return Math.abs(bb) <= this.screenBandPct.x && Math.abs(Lb) <= this.screenBandPct.y ? {
            x: 50 + bb,
            y: 50 + Lb
          } : this.clampToBand(bb, Lb)
        }
        const Hb = this.cameraPosition,
          Sb = Math.hypot(bb[0] - Hb[0], bb[1] - Hb[1], bb[2] - Hb[2]),
          rb = this.api.apiView,
          fb = Gb.s.viewProj,
          mb = Sb > 0 ? Qb / Sb : 0,
          Ab = Sb > 0 ? -Yb / Sb : 0,
          Fb = Math.hypot(fb(rb, 0, 1), fb(rb, 0, 5), fb(rb, 0, 9)),
          wb = mb / Math.hypot(fb(rb, 0, 0), fb(rb, 0, 4), fb(rb, 0, 8)),
          Xb = Ab / Fb,
          Tb = !(Math.abs(wb) >= .001 || Math.abs(Xb) >= .001);
        return this.clampToBand(mb, Tb ? -(Fb || 1) : Ab)
      }
      projectDirectionToScreenPos(bb) {
        if (!this.hasView) return;
        const Lb = this.cameraPosition,
          Qb = this.along;
        for (let Yb = 0; Yb < 3; Yb++) Qb[Yb] = Lb[Yb] + 10 * bb[Yb];
        return this.screenPos(Qb, !1)
      }
      projectWorldPosToViewport(bb) {
        this.clip(bb, !0);
        const {
          clipX: Lb,
          clipY: Qb,
          clipW: Yb
        } = this;
        return Yb > 0 ? {
          x: 50 + Lb / Yb * 50,
          y: 50 - Qb / Yb * 50
        } : null
      }
      clip(bb, Lb) {
        Lb && (0, yY.b)();
        const Qb = this.api.apiView,
          Yb = bb[0] - Gb.s.origin(Qb, 0, 0),
          Vb = bb[1] - Gb.s.origin(Qb, 0, 1),
          Hb = bb[2] - Gb.s.origin(Qb, 0, 2),
          Sb = Gb.s.viewProj;
        this.clipX = Sb(Qb, 0, 0) * Yb + Sb(Qb, 0, 4) * Vb + Sb(Qb, 0, 8) * Hb + Sb(Qb, 0, 12), this.clipY = Sb(Qb, 0, 1) * Yb + Sb(Qb, 0, 5) * Vb + Sb(Qb, 0, 9) * Hb + Sb(Qb, 0, 13), this.clipW = Sb(Qb, 0, 3) * Yb + Sb(Qb, 0, 7) * Vb + Sb(Qb, 0, 11) * Hb + Sb(Qb, 0, 15)
      }
      clampToBand(bb, Lb) {
        return (0, rb.e)(bb, Lb, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var DY = Qb(6830);
    const UY = new TextEncoder,
      ZY = new Uint8Array(Gb.K * Gb.H);
    class nY {
      constructor() {
        this.buttons = [], this.zA = !0
      }
      set(bb) {
        this.buttons = bb, this.zA = !1
      }
      attached() {
        this.zA = 0 === this.buttons.length
      }
      write(bb) {
        if (this.zA) return;
        const Lb = new Uint8Array(Gb.K),
          Qb = new Uint8Array(Gb.K);
        let Yb = 0,
          Vb = 0;
        for (const {
            id: Hb,
            keycode: Sb
          }
          of this.buttons) {
          if (Yb === Gb.K) break;
          const {
            read: bb,
            written: rb
          } = UY.encodeInto(Hb, ZY.subarray(Vb, Vb + Gb.H));
          if (bb < Hb.length) continue;
          const fb = DY.k[Sb];
          Lb[Yb] = "number" === typeof fb ? fb : 0, Qb[Yb] = rb, Yb++, Vb += rb
        }
        this.zA = (0, Gb.re)(bb, 0, Yb, Lb, Qb, ZY.subarray(0, Vb))
      }
    }

    function vY(bb, Lb, Qb) {
      const Yb = UY.encode(Lb);
      return Yb.length <= Gb.H && function(bb, Lb, Qb, Yb) {
        return (0, AQ.b)(), (0, Gb.Hf)(bb, Lb, Qb, Yb)
      }(bb, 0, Qb ? 1 : 0, Yb)
    }
    var RY = Qb(42913);
    const dY = new TextDecoder,
      bV = new TextEncoder,
      LV = new Uint8Array(0),
      QV = [0, 0, 0],
      YV = {
        off: Gb.Nd.Off,
        key: Gb.Nd.Key,
        touch: Gb.Nd.Touch
      };
    class VV {
      constructor(bb) {
        var Lb;
        this.options = bb, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new nY, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Jb.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new cY, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.FF = bb => {
          if ((0, Xb.e)(bb)) throw bb;
          this.onError(bb)
        }, this.api = bb.api, this.tables = bb.tables, this.onError = null !== (Lb = bb.onError) && void 0 !== Lb ? Lb : bb => {
          console.error("Error in client game callback", bb)
        }, this.renderFrame = new WY(this.api, bb.screenBandY), this.live = new OY(this.api), this.chunks = new FL(this.api.memory, (() => this.api.apiView)), this.items = new BQ({
          api: this.api,
          tables: bb.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: bb.beforeOp
        });
        const Qb = () => this.stopped() ? null : this.cmd,
          Yb = () => this.sessionLive;
        this.entityInfoWatch = new AY({
          cmd: Qb,
          onError: this.onError
        }), this.entityInfo = new FY({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Yb
        }), this.particles = new bY({
          cmd: Qb,
          isSessionLive: Yb,
          onError: this.onError
        }), this.clientApi = new eQ({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: bb.tables,
          cmd: Qb,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Yb,
          beforeWrite: () => {
            var Lb;
            if (this.stopped()) return !1;
            const Qb = this.generation;
            return !1 !== (null === (Lb = bb.beforeWrite) || void 0 === Lb ? void 0 : Lb.call(bb)) && Qb === this.generation
          },
          playerDbId: () => {
            const bb = this.session;
            if (null === bb) throw new Error("No game session has started, so the local player has no DB id");
            return bb.playerDbId
          },
          playSound: bb.playSound,
          preloadSounds: bb.preloadSounds,
          hasPackModel: bb.hasPackModel,
          connectionSuspended: bb.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Zb({
          api: this.api,
          reportError: Lb => {
            var Qb;
            this.FF(Lb), null === (Qb = bb.reportCameraFault) || void 0 === Qb || Qb.call(bb, Lb)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: bb.cameraScreen,
          showFacing: bb.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= oY(this.items, this.tables, (() => this.localPlayerAlive()), this.FF), this.itemSources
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
      clickCodeBlock(bb) {
        const Lb = this.sessionLive ? this.sendCmd() : null;
        return null !== Lb && (Qb = Lb, Yb = 0, Vb = bb[0], Hb = bb[1], Sb = bb[2], (0, AQ.b)(), (0, Gb.Be)(Qb, Yb, Vb, Hb, Sb));
        var Qb, Yb, Vb, Hb, Sb
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(bb) {
        const Lb = this.liveCmd();
        return null === Lb ? (this.pendingZoom = bb, !1) : (this.pendingZoom = null, (0, Gb.qg)(Lb, 0, bb, 1))
      }
      rU(bb) {
        const Lb = this.stopped() ? null : this.cmd;
        return null !== Lb && (0, Gb.og)(Lb, 0, bb ? 1 : 0)
      }
      respawn() {
        const bb = this.sessionLive ? this.sendCmd() : null;
        return null !== bb && (Lb = bb, Qb = 0, (0, AQ.b)(), (0, Gb.Wf)(Lb, Qb));
        var Lb, Qb
      }
      bindCustomButtonKeys(bb) {
        this.customButtons.set(bb)
      }
      pressCustomButton(bb, Lb) {
        const Qb = this.sessionLive ? this.sendCmd() : null;
        return null !== Qb && vY(Qb, bb, Lb)
      }
      padMove(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = this.liveCmd();
        return null !== Sb && (0, Gb.qf)(Sb, 0, bb, Lb, Qb, Yb, Vb, Hb)
      }
      thirdPersonFor(bb) {
        const Lb = this.liveCmd();
        return null !== Lb && (0, Gb.wg)(Lb, 0, null !== bb && void 0 !== bb ? bb : 1 / 0)
      }
      send(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Yb && FQ(Yb, Qb ? wb.ud : 0, bb, (0, Cb.e)(Lb))
      }
      socketAttached(bb) {
        this.openSocket = bb, this.socketLeftSinceAttach = !1
      }
      socketDetached(bb) {
        this.openSocket === bb && (this.openSocket = 0)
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
      attach(bb) {
        const Lb = () => bb.isStopped;
        this.stopped = Lb, this.cmd = bb.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Qb = this.api.apiView;
        this.overflowGen = Gb.s.eventOverflowGen(Qb, 0), this.resyncOwed = 0 !== Gb.s.eventOverflowMask(Qb, 0), bb.setGameHost(this), bb.setEventWalker((bb => {
          this.api.walk(bb, this, Lb)
        }))
      }
      watchPromptPick(bb) {
        this.promptWatch = bb, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : HV(Gb.s.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Gb.Cc.None : Gb.s.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Gb.s.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === bb || bb >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, bb, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(bb) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(bb)
      }
      netEvent(bb) {
        "connection" === bb.type ? bb.phase === wb.A.Activated && bb.conn !== this.activeConn && bb.conn > this.closedThrough ? (this.endSession(), this.activeConn = bb.conn, this.endGameGrants(), this.dropGameCamera()) : bb.phase !== wb.A.Left && bb.phase !== wb.A.Closed || bb.conn !== this.activeConn ? bb.phase === wb.A.Resumed && 0 !== this.activeConn && bb.conn > this.closedThrough && (this.activeConn = bb.conn) : this.closeGame() : bb.conn === this.activeConn && 0 !== bb.conn && (bb.Nm === hY.v ? this.gunHit(bb.payload) : bb.Nm === wY.$b.EditItemCraftingRecipes || bb.Nm === hY.V ? this.items.touch() : (this.serverOptions(bb), this.gameMessage(bb)));
        const Lb = this.options.onNetEvent;
        Lb && this.guard((() => {
          Lb(bb)
        }))
      }
      serverOptions(bb) {
        const Lb = this.options.serverOptions,
          Qb = Lb ? this.decoded(XY, bb) : null;
        if (Lb && Qb) {
          this.guard((() => {
            Lb.applyNewClientOptions(Qb)
          }));
          const bb = Qb.holdThirdPerson;
          void 0 !== bb && (this.thirdPersonWanted = bb, this.writeOwedThirdPerson())
        }
      }
      gameMessage(bb) {
        let Lb = null;
        try {
          Lb = function(bb) {
            if ("message" !== bb.type || bb.Nm !== wY.$b.GameCodeMessage || bb.payloadKind !== wb.lc.Msgpack) return null;
            const Lb = (0, Cb.b)(bb.payload);
            if (null === Lb || "object" !== typeof Lb || "string" !== typeof Lb.messageType) throw new Error("GameCodeMessage without a messageType");
            return Lb
          }(bb)
        } catch (Qb) {
          this.sessionLive && this.onError(Qb)
        }
        if (Lb) {
          const {
            messageType: bb,
            data: Qb
          } = Lb;
          if ((0, Mb.f)(bb)) return void this.guard((() => {
            (0, Mb.e)(bb, Qb)
          }));
          "freeCamPerms" === bb && this.freeCam.setGame(Qb) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Lb => {
            Lb.onReceivedMessageFromServer(bb, Qb)
          }))
        }
      }
      decoded(bb, Lb) {
        try {
          return bb(Lb)
        } catch (Qb) {
          return this.onError(Qb), null
        }
      }
      setClientFreeCameraGrant(bb, Lb) {
        this.freeCam.setClient(bb, Lb), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(bb) {
        this.freeCam.setMovesFly(bb), this.writeFreeCam()
      }
      setBlockHighlight(bb) {
        this.highlight = bb, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const bb = this.thirdPersonWanted;
        bb !== this.thirdPersonHeld && this.thirdPersonFor(bb ? void 0 : 0) && (this.thirdPersonHeld = bb)
      }
      writeOwedHighlight() {
        const bb = this.liveCmd();
        if (null === bb || !this.highlightOwed) return;
        const Lb = this.highlight;
        this.highlightOwed = null === Lb ? !(0, Gb.Ye)(bb, 0, QV, QV, 0) : !(0, Gb.Ye)(bb, 0, Lb.pos, Lb.normal, 1)
      }
      localPlayerBound(bb) {
        var Lb, Qb;
        if (0 === this.activeConn || this.sessionLive && bb === this.boundId) return;
        const Yb = this.sessionLive;
        let Vb, Hb, Sb, rb;
        this.endSession(), Yb && this.restartGameCamera();
        try {
          var fb;
          this.session = null;
          const bb = this.options.sessionInfo(this.activeConn);
          if (this.session = bb, !bb) return;
          Vb = bb.gameNameWithVariation, Hb = null !== (fb = (0, eb.Zb)(Vb)) && void 0 !== fb ? fb : void 0, Sb = (0, Kb.p)(bb.lobbyName), rb = (0, Kb.F)(bb.lobbyName)
        } catch (ab) {
          return void this.onError(ab)
        }
        const mb = {
          localPlayerId: String(bb)
        };
        let Ab = {},
          Fb = [];
        try {
          var wb, Xb;
          Ab = null !== (wb = null === (Xb = this.options.gameFactory((0, eb.dc)(Vb))) || void 0 === Xb ? void 0 : Xb(rb, Sb, Hb, mb)) && void 0 !== wb ? wb : {}
        } catch (ab) {
          this.FF(ab)
        }
        try {
          var Gb, Tb;
          Fb = (0, pb.e)(null === (Gb = (Tb = this.options).defaultPlugins) || void 0 === Gb ? void 0 : Gb.call(Tb, rb, Sb, Hb, mb), Ab.plugins)
        } catch (ab) {
          this.FF(ab)
        }
        const kb = [Ab, ...Fb];
        this.owners = kb, this.tickers = kb.filter((bb => void 0 !== bb.pF)), this.renderers = kb.filter((bb => void 0 !== bb.onAfterRender)), this.receivers = kb.filter((bb => void 0 !== bb.onReceivedMessageFromServer)), this.writeAltVeto(kb), this.writeHooks(kb), this.writePublicLobby(rb), this.writeLocalDbId(null !== (Lb = null === (Qb = this.session) || void 0 === Qb ? void 0 : Qb.playerDbId) && void 0 !== Lb ? Lb : null), this.boundId = bb, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(kb, (bb => {
          var Lb;
          null === (Lb = bb.onCreate) || void 0 === Lb || Lb.call(bb, this.clientApi)
        }));
        const ib = this.generation;
        setTimeout((() => {
          ib === this.generation && !0 === this.tables.getClientOption("creative") && MY(this.tables)
        }), 0)
      }
      chunkSlot(bb, Lb, Qb, Yb, Vb, Hb) {
        this.chunks.apply(bb, Lb, Qb, Yb, Vb, Hb)
      }
      entityAdded(bb) {
        var Lb;
        this.entityInfo.stale(bb), null === (Lb = this.options.replayEntities) || void 0 === Lb || Lb.entityAdded(bb)
      }
      entityInfoChanged(bb) {
        var Lb;
        this.entityInfo.stale(bb), null === (Lb = this.options.replayEntities) || void 0 === Lb || Lb.entityInfoChanged(bb)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const bb = performance.now();
          this.round(this.tickers, SV), (0, xY.c)(performance.now() - bb)
        }
      }
      afterWalk(bb) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Lb = this.options.replayEntities;
        Lb && this.guard((() => {
          this.entityInfoWatch.want(mY, Lb.wantsWatch), Lb.flush(this.entityInfoWatch.on)
        }));
        const Qb = this.api.apiView,
          Yb = Gb.s.frameMs(Qb, 0);
        tY.k.frame(Yb, Gb.s.heading(Qb, 0), Gb.s.pitch(Qb, 0), tY.i[bb]);
        const Vb = (0, xY.j)(bb, Yb);
        if (null !== Vb) {
          const bb = this.renderFrame;
          this.guard((() => {
            (0, TY.d)().turnDamageIndicators(bb.cameraHeading), (0, TY.d)().turnSoundCues(bb.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Vb)
          })), this.round(this.renderers, (Lb => {
            Lb.onAfterRender(Vb, bb)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Vb)
        } catch (Sb) {
          this.FF(Sb)
        }
        this.showZoom(), this.items.flush(this.FF), this.writePromptWatch(), this.writeCustomButtons();
        const Hb = this.ticks;
        this.ticks = 0, (0, xY.g)(Hb, bb, Vb, this.FF)
      }
      entityRemoved(bb) {
        this.live.despawned(bb), this.entityInfo.removed(bb)
      }
      ackEventOverflow() {
        const bb = this.api.apiView,
          Lb = Gb.s.eventOverflowGen(bb, 0),
          Qb = Lb - this.overflowGen >>> 0;
        if (0 === Qb && !this.resyncOwed) return;
        this.overflowGen = Lb;
        const Yb = Gb.s.eventOverflowMask(bb, 0),
          Vb = this.cmd;
        0 === Yb || null === Vb || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Gb.He)(Vb, 0, Yb);
        const Hb = this.options.onEventOverflow;
        0 !== Qb && Hb && this.guard((() => {
          Hb(Yb, Qb)
        }))
      }
      gameCall(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
        if (bb === Gb.nc.Director) try {
          return this.scriptedCamera.call(Lb, Qb, Yb, Vb, Hb, Sb)
        } catch (mb) {
          return this.FF(mb), Gb.ob.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return bb === Gb.nc.AltVeto ? Gb.j.Allow : 0;
        try {
          return this.callGames(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb)
        } catch (mb) {
          throw (0, Xb.e)(mb) && (this.fault = mb), mb
        }
      }
      takeFault() {
        const bb = this.fault;
        return this.fault = void 0, bb
      }
      callGames(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: fb
        } = this.options, mb = String(this.boundId);
        switch (bb) {
          case Gb.nc.AltVeto:
          case Gb.nc.AltAction: {
            const rb = 0 !== Sb,
              [Ab, Fb, wb] = rb ? [Lb, Qb, Yb] : [void 0, void 0, void 0],
              Xb = rb ? fb.nameOfId(Vb) : "Air",
              Tb = HV(Hb);
            if (bb === Gb.nc.AltAction) return this.first((bb => {
              var Lb;
              return null === (Lb = bb.onPlayerAltAction) || void 0 === Lb ? void 0 : Lb.call(bb, mb, Ab, Fb, wb, Xb, Tb)
            })), 0;
            const kb = this.first((bb => {
              var Lb;
              return null === (Lb = bb.onPlayerAttemptAltAction) || void 0 === Lb ? void 0 : Lb.call(bb, mb, Ab, Fb, wb, Xb, Tb)
            }));
            return "preventAction" === kb ? Gb.j.Prevent : "preventPlacement" === kb ? Gb.j.PreventPlacement : Gb.j.Allow
          }
          case Gb.nc.Click: {
            const bb = rb,
              Ab = 0 !== (bb & Gb.S.Alt),
              Fb = 0 !== (bb & Gb.S.HasPos),
              wb = Fb ? fb.nameOfId(Vb) : "Air",
              [Xb, Tb, kb] = Fb ? [Lb, Qb, Yb] : [null, null, null],
              ib = HV(Hb),
              ab = 0 !== (bb & Gb.S.Up),
              lb = HV(Sb);
            if (0 === (bb & Gb.S.AttackOnly) && this.first((bb => {
                var Lb, Qb;
                return ab ? null === (Lb = bb.onPlayerClickUp) || void 0 === Lb ? void 0 : Lb.call(bb, mb, Ab, Xb, Tb, kb, wb, ib) : null === (Qb = bb.onPlayerClick) || void 0 === Qb ? void 0 : Qb.call(bb, mb, Ab, Xb, Tb, kb, wb, ib)
              })), !ab && !Ab && null !== lb) {
              const bb = this.clientApi.getPositionView(lb),
                Lb = bb ? [bb[0], bb[1], bb[2]] : [0, 0, 0];
              this.first((bb => {
                var Qb;
                return null === (Qb = bb.onPlayerAttackEntity) || void 0 === Qb ? void 0 : Qb.call(bb, mb, lb, Lb)
              }))
            }
            return 0
          }
          case Gb.nc.ChangeBlock: {
            const bb = fb.nameOfId(Vb),
              Sb = fb.nameOfId(Hb);
            return this.first((Vb => {
              var Hb;
              return null === (Hb = Vb.onPlayerChangeBlock) || void 0 === Hb ? void 0 : Hb.call(Vb, mb, Lb, Qb, Yb, bb, Sb)
            })), 0
          }
          case Gb.nc.DropItem: {
            const bb = fb.nameOfId(Lb);
            return this.first((Lb => {
              var Vb;
              return null === (Vb = Lb.onPlayerDropItem) || void 0 === Vb ? void 0 : Vb.call(Lb, mb, bb, Qb, Yb)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${bb}`)), 0
        }
      }
      changeBlockFail(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = Vb === Gb.gd ? null : dY.decode(this.api.eventBytes(Hb, Math.min(Vb, Sb)));
        this.failures.push({
          mL: [bb, Lb, Qb],
          AL: Yb,
          FL: rb
        })
      }
      changeBlockFailEnd() {
        const bb = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Lb => {
          var Qb;
          null === (Qb = Lb.onChangeBlockFail) || void 0 === Qb || Qb.call(Lb, bb)
        })), this.YF("blockChangeRefused", null), this.YF("EditBoard", {
          pos: null
        }), this.YF("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(bb, Lb, Qb, Yb, Vb, Hb) {
        bb === Gb.Ic.ChestOpened ? this.items.chestOpened(Qb, Yb, Vb) : bb !== Gb.Ic.Synced && bb !== Gb.Ic.ChestClosed && bb !== Gb.Ic.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(bb, Lb, Qb, Yb) {
            switch (bb) {
              case Gb.Ic.Synced:
                Sb.i.YF("syncedInvenFromServer");
                break;
              case Gb.Ic.ChestOpened:
              case Gb.Ic.ChestClosed:
                Sb.i.YF("chestToggleFromServer", bb === Gb.Ic.ChestOpened, !0);
                break;
              case Gb.Ic.ChestRefreshed:
                Sb.i.YF("chestRefreshedFromServer");
                break;
              case Gb.Ic.EnchantingTable:
                Sb.i.YF("enchantingTable", {
                  wA: Yb,
                  position: Qb
                });
                break;
              case Gb.Ic.HotbarRequest:
                Sb.i.YF("setSelectedInventorySlotI", Lb, !0);
                break;
              case Gb.Ic.Scrolled:
                Sb.i.YF("ScrollInventorySlot", Lb);
                break;
              case Gb.Ic.NumberKey:
                Sb.i.YF("numkeyPressed", Lb + 1);
                break;
              case Gb.Ic.DropRequested:
                Sb.i.YF("DropInvenItem", 0 !== Lb);
                break;
              default:
                throw new Xb.b(`InventoryEvent of no kind: what ${bb}`)
            }
          }(bb, Lb, [Qb, Yb, Vb], Hb)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(bb, Lb, Qb, Yb) {
        this.YF("shotPlayer", {
          playerId: String(bb),
          damage: Lb,
          wasCrit: 0 !== Yb,
          distance: Qb
        })
      }
      localHurt(bb, Lb) {
        this.YF("closeShopOnDamaged", null), this.guard((() => {
          Sb.i.YF("damagedByOtherPlayer", {
            MQ: null,
            direction: Number.isNaN(Lb) ? null : Lb,
            Ob: bb
          })
        }))
      }
      attackHit(bb, Lb, Qb, Yb, Vb) {
        this.guard((() => {
          Sb.i.YF("yourAttackHit", {
            wL: Yb,
            screenPos: this.renderFrame.projectDirectionToScreenPos([bb, Lb, Qb]),
            hitSelf: Vb
          })
        }))
      }
      physicsType(bb) {
        this.localPhysicsType = bb, this.YF("PlayerPhysicsTypeUpdate", bb)
      }
      vehicleEffect(bb, Lb, Qb, Yb, Vb) {
        this.guard((() => {
          bb === wb.Ld.UPDATE ? (0, jb.i)(Lb, {
            icon: Qb,
            level: Yb,
            displayName: null,
            durationMs: Vb
          }) : ob.d.remove(Lb)
        }))
      }
      zoomChanged(bb) {
        this.zoom = bb, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.YF("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.YF("showBottomMessage", RY.e)
      }
      showZoom() {
        const bb = this.scriptedCamera.holdsView();
        !this.zoomUnshown || bb && this.zoomHeld || (this.zoomUnshown = !1, this.YF("cameraZoomSet", this.zoom)), this.zoomHeld = bb
      }
      gunHit(bb) {
        this.guard((() => {
          const {
            MQ: Lb,
            oQ: Qb
          } = (0, BY.b)(hY.v, bb);
          Sb.i.YF("damagedByOtherPlayer", {
            MQ: Lb,
            direction: Qb
          })
        }))
      }
      uiEvent(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
        this.guard((() => {
          kY(bb, Lb, [Qb, Yb, Vb], Hb, this.items, this.options.tables, (() => dY.decode(this.api.eventBytes(Sb, rb))))
        }))
      }
      writeAltVeto(bb) {
        const Lb = this.cmd;
        if (!Lb) return;
        let Qb;
        try {
          Qb = function(bb, Lb) {
            const Qb = new Set;
            let Yb = !1;
            for (const Vb of bb)
              if (Vb.onPlayerAttemptAltAction) {
                if (Yb = !0, !Vb.altVetoBlocks) return {
                  mode: Gb.je.All,
                  roots: []
                };
                for (const bb of Vb.altVetoBlocks) Qb.add(Lb.getMetaInfo(bb).rootId)
              } return Yb ? Qb.size > Gb.Wc ? {
              mode: Gb.je.All,
              roots: []
            } : {
              mode: Gb.je.Filter,
              roots: [...Qb]
            } : {
              mode: Gb.je.Off,
              roots: []
            }
          }(bb, this.options.tables)
        } catch (Vb) {
          this.onError(Vb), Qb = {
            mode: Gb.je.All,
            roots: []
          }
        }
        if (Qb.mode === Gb.je.Off && !this.vetoSet) return;
        const Yb = new Uint8Array(new Uint32Array(Qb.roots).buffer);
        (0, Gb._f)(Lb, 0, Qb.mode, Qb.roots.length, Yb) ? this.vetoSet = Qb.mode !== Gb.je.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(bb) {
        const Lb = this.cmd;
        if (!Lb) return;
        const Qb = function(bb) {
          let Lb = 0;
          for (const Qb of bb) Qb.onPlayerAltAction && (Lb |= 1 << Gb.nc.AltAction), (Qb.onPlayerClick || Qb.onPlayerClickUp || Qb.onPlayerAttackEntity) && (Lb |= 1 << Gb.nc.Click), Qb.onPlayerChangeBlock && (Lb |= 1 << Gb.nc.ChangeBlock), Qb.onPlayerDropItem && (Lb |= 1 << Gb.nc.DropItem);
          return Lb
        }(bb);
        (0 !== Qb || this.hooksSet) && ((0, Gb.kg)(Lb, 0, Qb) ? this.hooksSet = 0 !== Qb : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const bb = this.cmd;
        bb && !this.stopped() && this.customButtons.write(bb)
      }
      writePromptWatch() {
        const bb = this.cmd,
          Lb = this.promptWatch;
        Lb !== this.promptWatchSent && bb && !this.stopped() && (0, Gb.Cg)(bb, 0, YV[Lb]) && (this.promptWatchSent = Lb)
      }
      writePublicLobby(bb) {
        const Lb = this.cmd;
        Lb && bb !== this.writtenPublicLobby && ((0, Gb.pg)(Lb, 0, bb ? 1 : 0) ? this.writtenPublicLobby = bb : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(bb) {
        const Lb = this.cmd;
        Lb && ((0, Gb.mg)(Lb, 0, null === bb ? 0 : 1, null === bb ? LV : bV.encode(bb)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(bb) {
        const Lb = this.generation;
        for (const Yb of this.owners) {
          if (Lb !== this.generation) break;
          try {
            const Lb = bb(Yb);
            if (void 0 !== Lb) return Lb
          } catch (Qb) {
            this.FF(Qb)
          }
        }
      }
      YF(bb, Lb) {
        this.guard((() => {
          Sb.i.YF(bb, Lb)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (bb) {
          this.FF(bb)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (bb) {
          this.FF(bb)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Jb.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const bb = this.owners;
        let Lb;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Yb) {
          Lb = Yb
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Yb) {
          Lb ??= Yb
        }
        this.round(bb, rV, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Yb) {
          Lb ??= Yb
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Yb) {
          Lb ??= Yb
        }
        const Qb = this.options.onSessionEnd;
        if (Qb) try {
          Qb()
        } catch (Yb) {
          this.onError(Yb)
        }
        void 0 !== Lb && this.FF(Lb)
      }
      round(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = this.generation;
        for (const Hb of bb) {
          if (Yb !== this.generation) break;
          try {
            Lb(Hb)
          } catch (Vb) {
            Qb ? this.onError(Vb) : this.FF(Vb)
          }
        }
      }
      guard(bb) {
        try {
          bb()
        } catch (Lb) {
          this.FF(Lb)
        }
      }
    }

    function HV(bb) {
      return bb === Gb.jd ? null : String(bb)
    }

    function SV(bb) {
      bb.pF(wb.Dd)
    }

    function rV(bb) {
      var Lb;
      null === (Lb = bb.onClose) || void 0 === Lb || Lb.call(bb)
    }

    function fV(bb, Lb) {
      bb.watch((() => {
        const Qb = function(bb) {
          const Lb = [],
            Qb = Math.min(zY, bb.length);
          for (let Vb = 0; Vb < Qb; Vb++) {
            var Yb;
            const Qb = null === (Yb = bb.slot(Vb)) || void 0 === Yb ? void 0 : Yb.typeObj,
              Hb = Qb ? (0, sY.gunTypeOf)(Qb.id) : void 0;
            void 0 !== Hb && Lb.push(JL[Hb])
          }
          return Lb
        }(bb);
        Qb.length > 0 && (Lb.preload(Qb.flatMap((bb => cL(bb)))), Lb.preload(cL(eL)))
      }))
    }
    var mV = Qb(42643),
      AV = Qb(39772),
      FV = Qb(6887),
      wV = Qb(39815),
      XV = Qb(39763),
      GV = Qb(39799);

    function TV(bb) {
      const Lb = (0, AV.countDecodesAs)(new FV.Howl({
          src: [...(0, XV.v)(bb).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Qb = Lb.load.bind(Lb);
      return Lb.load = () => (Lb._preload = !0, (0, GV.e)(bb), Qb()), Lb
    }

    function kV(bb, Lb, Qb) {
      const Yb = bb.listener;
      if (Yb.positionX) iV(Yb.positionX, Lb, Qb, 0), iV(Yb.positionY, Lb, Qb, 1), iV(Yb.positionZ, Lb, Qb, 2), iV(Yb.forwardX, Lb, Qb, 3), iV(Yb.forwardY, Lb, Qb, 4), iV(Yb.forwardZ, Lb, Qb, 5), iV(Yb.upX, Lb, Qb, 6), iV(Yb.upY, Lb, Qb, 7), iV(Yb.upZ, Lb, Qb, 8);
      else {
        let bb = !1;
        for (let Yb = 0; Yb < 9; Yb++) bb ||= Lb[Yb] !== Qb[Yb];
        bb && (Yb.setPosition(Lb[0], Lb[1], Lb[2]), Yb.setOrientation(Lb[3], Lb[4], Lb[5], Lb[6], Lb[7], Lb[8]), Qb.set(Lb))
      }
    }

    function iV(bb, Lb, Qb, Yb) {
      Lb[Yb] !== Qb[Yb] && (bb.value = Lb[Yb], Qb[Yb] = Lb[Yb])
    }
    class aV {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(bb) {
        this.pose.set(bb);
        const Lb = FV.Howler.ctx;
        return !!Lb && (Lb !== this.watchedCtx && (this.watchedCtx = Lb, this.written.fill(Number.NaN), Lb.addEventListener("statechange", (() => {
          "running" === Lb.state && kV(Lb, this.pose, this.written)
        }))), "running" === Lb.state && kV(Lb, bb, this.written), !0)
      }
      muffle(bb) {
        (0, wV.d)(bb)
      }
      muffleSound(bb, Lb, Qb) {
        (0, NL.e)(bb, Lb, Qb)
      }
    }
    var lV = Qb(40031),
      NV = Qb(42892);
    let sV = null,
      xV = null;

    function zV() {
      return null === sV && (sV = document.createElement("div"), sV.className = "WasmCameraLayer", sV.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(sV)), sV
    }

    function PV() {
      return xV ??= new NV.c(new lV.h(zV)), xV
    }

    function gV() {
      var bb;
      null === (bb = xV) || void 0 === bb || bb.clear(), JV(null)
    }

    function JV(bb) {
      Yb.c.get("scriptedCameraFacing") !== bb && Yb.c.set({
        scriptedCameraFacing: bb
      })
    }
    var eV = Qb(11602),
      KV = Qb(11533),
      pV = Qb(42933),
      MV = Qb(45015),
      oV = Qb(5354);
    const jV = Object.entries(Gb.kc).reduce(((bb, Lb) => {
      let [Qb, Yb] = Lb;
      return bb[Yb] = Qb, bb
    }), []);

    function IV(bb, Lb) {
      var Qb;
      return 0 !== ((null !== (Qb = bb.itemFlags[Lb]) && void 0 !== Qb ? Qb : 0) & Gb.Mc.Stackable)
    }
    const EV = /^(0|[1-9][0-9]*)$/,
      OV = {
        displayName: (bb, Lb) => (0, sY.displayNameOf)(Lb),
        description: (bb, Lb) => (0, sY.descriptionOf)(Lb),
        type: (bb, Lb) => (0, sY.itemTypeOf)(Lb),
        clipSize: (bb, Lb) => (0, sY.clipSizeOf)(Lb),
        armourReduction: (bb, Lb) => (0, sY.armourReductionOf)(Lb),
        scopeType: (bb, Lb) => (0, sY.scopeTypeOf)(Lb),
        stackable: IV,
        harvestType: (bb, Lb) => jV[bb.blockHarvestTypes[Lb]],
        harvestLevel: (bb, Lb) => {
          const Qb = bb.blockHarvestLevels[Lb];
          return Qb === Gb.Tc ? void 0 : Qb
        },
        harvests: (bb, Lb) => {
          var Qb;
          const Yb = null !== (Qb = bb.itemHarvests[Lb]) && void 0 !== Qb ? Qb : 0;
          return 0 !== Yb ? jV[Yb] : void 0 === (0, sY.harvestsNullLevelOf)(Lb) ? void 0 : null
        },
        level: (bb, Lb) => {
          var Qb, Yb;
          const Vb = null !== (Qb = bb.itemLevels[Lb]) && void 0 !== Qb ? Qb : Gb.Tc;
          return Vb !== Gb.Tc ? Vb : null !== (Yb = (0, sY.harvestsNullLevelOf)(Lb)) && void 0 !== Yb ? Yb : void 0
        }
      };

    function BV(bb, Lb, Qb) {
      return tV(new Uint8Array(Math.floor(bb.length / Lb)), bb, Lb, Qb)
    }

    function hV(bb, Lb, Qb) {
      return tV(new Uint16Array(Math.floor(bb.length / Lb)), bb, Lb, Qb)
    }

    function tV(bb, Lb, Qb, Yb) {
      const Vb = new DataView(Lb.buffer, Lb.byteOffset, Lb.byteLength);
      for (let Hb = 0; Hb < bb.length; Hb++) bb[Hb] = Yb(Vb, Hb * Qb);
      return bb
    }
    class CV {
      constructor(bb, Lb) {
        this.options = Lb, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = bb => {
          const Lb = this.idOf(bb);
          if (void 0 === Lb) throw new Error(`No item is named ${bb}, an item's root`);
          return Lb
        };
        const Qb = Lb => {
            const Qb = Lb();
            return new Uint8Array(bb.memory().buffer, bb.scratch(), Qb).slice()
          },
          Yb = (new TextDecoder).decode(Qb((() => bb.queries.itemNames()))).split("\n"),
          Vb = Qb((() => bb.queries.blockProps())),
          Hb = Qb((() => bb.queries.itemProps()));
        this.props = {
          blockFlags: BV(Vb, Gb.A.BYTES, Gb.A.flags),
          blockHarvestTypes: BV(Vb, Gb.A.BYTES, Gb.A.harvestType),
          blockHarvestLevels: BV(Vb, Gb.A.BYTES, Gb.A.harvestLevel),
          blockAttachedTops: hV(Vb, Gb.A.BYTES, Gb.A.attachedTop),
          itemFlags: BV(Hb, Gb.Pc.BYTES, Gb.Pc.flags),
          itemHarvests: BV(Hb, Gb.Pc.BYTES, Gb.Pc.harvests),
          itemLevels: BV(Hb, Gb.Pc.BYTES, Gb.Pc.level)
        }, (0, oV.h)(Object.freeze(Yb)), (0, MV.e)()
      }
      idOf(bb) {
        if ("number" === typeof bb) return void 0 === (0, oV.d)(bb) ? void 0 : bb;
        const Lb = (0, oV.c)(bb);
        return void 0 === Lb && EV.test(bb) ? void 0 === (0, oV.d)(+bb) ? void 0 : +bb : Lb
      }
      getMetaInfo(bb) {
        if (!bb || bb === eV.e) return eV.h;
        const Lb = this.idOf(bb);
        if (void 0 === Lb) throw new Error(`Item ${bb} not found in registry`);
        return this.metaOf(Lb)
      }
      blockRootId(bb) {
        return 0 !== bb && void 0 !== (0, oV.d)(bb) ? this.metaOf(bb).rootId : bb
      }
      metaOf(bb) {
        return this.metas[bb] ??= (0, KV.f)((0, oV.d)(bb), bb, this.rootIdOf, (0, sY.rootMetaDescOf)(bb))
      }
      getItemId(bb) {
        if (!bb || bb === eV.e) return 0;
        const Lb = this.idOf(bb);
        if (void 0 === Lb) throw new Error(`Invalid block name. You sent ${bb}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Lb
      }
      getItemName(bb) {
        if (!bb || bb === eV.e) return eV.e;
        const Lb = this.idOf(bb);
        if (void 0 === Lb) throw new Error(`Item ${bb} not found in registry`);
        return (0, oV.d)(Lb)
      }
      blockNameToBlockId(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (bb === eV.e) return 0;
        let Qb = this.idOf(bb);
        if (void 0 === Qb || !this.isBlockId(Qb)) {
          const Lb = bb.indexOf("|"),
            Yb = Lb > 0 ? (0, oV.c)(bb.slice(0, Lb)) : void 0;
          Qb = void 0 !== Yb && this.isBlockId(Yb) && (0, sY.rootMetaDescOf)(Yb) === bb ? Yb : void 0
        }
        if (void 0 !== Qb) return Qb;
        if (!Lb) throw new Error(`Invalid block name. You sent ${bb}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(bb) {
        return bb > 0 && bb < this.props.blockFlags.length
      }
      nameOfId(bb) {
        return 0 !== bb && (0, oV.d)(bb) || eV.e
      }
      itemType(bb) {
        const Lb = bb ? this.idOf(bb) : void 0;
        if (!Lb) return null;
        let Qb = this.types.get(Lb);
        return void 0 === Qb && (Qb = Object.freeze({
          id: Lb,
          name: (0, oV.d)(Lb),
          meta: this.getMetaInfo(Lb),
          stackable: IV(this.props, Lb),
          type: (0, sY.itemTypeNameOf)(Lb),
          clipSize: (0, sY.clipSizeOf)(Lb),
          scopeType: (0, sY.scopeTypeOf)(Lb),
          showsAimingUi: (0, sY.showsAimingUi)(Lb)
        }), this.types.set(Lb, Qb)), Qb
      }
      getItemStat(bb, Lb) {
        if (pV.d.has(Lb)) {
          const Qb = "minChargeStateToUse" === Lb ? this.getMetaInfo(bb).rootName : this.getItemName(bb),
            Yb = this.options.get((0, pV.e)(Qb, Lb));
          if (null !== Yb && void 0 !== Yb) return Yb
        }
        return this.defaultStat(bb, Lb, this.statOf(Lb))
      }
      getDisplayName(bb) {
        return this.getItemStat(bb, "displayName")
      }
      getDefaultItemStat(bb, Lb) {
        return this.defaultStat(bb, Lb, this.statOf(Lb))
      }
      statOf(bb) {
        const Lb = OV[bb];
        return void 0 === Lb && function(bb, Lb) {
          throw new Error(`ClientApi.${bb} is not available yet in the wasm client (${Lb})`)
        }(`getItemStat("${bb}")`, `a table of the stat: the wasm client answers ${Object.keys(OV).join(", ")}`), Lb
      }
      defaultStat(bb, Lb, Qb) {
        const Yb = this.idOf(bb),
          Vb = void 0 === Yb ? void 0 : Qb(this.props, Yb);
        return null !== Vb && void 0 !== Vb || "displayName" !== Lb ? Vb : this.getItemName(bb)
      }
      getClientOption(bb) {
        return this.options.get(bb)
      }
      getGunStats(bb) {
        return this.getClientOption(`${bb}GunStats`)
      }
      watchClientOption(bb, Lb) {
        return this.options.subscribe(bb, Lb)
      }
      isSolidBlockId(bb) {
        var Lb;
        return 0 !== ((null !== (Lb = this.props.blockFlags[bb]) && void 0 !== Lb ? Lb : 0) & Gb.x.Solid)
      }
      isStackableId(bb) {
        return IV(this.props, bb)
      }
      isFluidBlockId(bb) {
        var Lb;
        return 0 !== ((null !== (Lb = this.props.blockFlags[bb]) && void 0 !== Lb ? Lb : 0) & Gb.x.Fluid)
      }
      canPlaceOverBlockId(bb) {
        var Lb;
        return 0 !== ((null !== (Lb = this.props.blockFlags[bb]) && void 0 !== Lb ? Lb : 0) & Gb.x.PlaceOver)
      }
      attachedTopOf(bb) {
        var Lb;
        return null !== (Lb = this.props.blockAttachedTops[bb]) && void 0 !== Lb ? Lb : 0
      }
      isDroplessBlockId(bb) {
        return (0, sY.dropsNothing)(bb)
      }
    }

    function qV(bb, Lb) {
      const Qb = new Map;
      return (Yb, Vb) => {
        const Hb = Lb.idOf(Yb),
          Sb = void 0 === Hb ? null : (Yb => {
            let Vb = Qb.get(Yb);
            if (void 0 === Vb) {
              const Hb = bb.queries.salvageRecipe(Yb),
                Sb = new DataView(bb.memory().buffer, bb.scratch(), Hb),
                rb = [];
              for (let bb = 0; bb + Gb.Zd.BYTES <= Hb; bb += Gb.Zd.BYTES) rb.push(Object.freeze({
                item: Lb.nameOfId(Gb.Zd.item(Sb, bb)),
                amt: Gb.Zd.amount(Sb, bb)
              }));
              Vb = 0 === rb.length ? null : Object.freeze(rb), Qb.set(Yb, Vb)
            }
            return Vb
          })(Hb);
        if (null === Sb || void 0 === Vb) return Sb;
        const rb = Vb <= 0 ? 1 : Vb;
        return Sb.map((bb => {
          let {
            item: Lb,
            amt: Qb
          } = bb;
          return {
            item: Lb,
            amt: Qb * rb
          }
        }))
      }
    }
    var uV = Qb(39437),
      cV = Qb(36786),
      yV = Qb(36973),
      WV = Qb(11163),
      DV = Qb(39945),
      UV = Qb(43668),
      ZV = Qb(54638);
    const nV = -1,
      vV = new Uint8Array(0),
      RV = new TextEncoder;

    function dV(bb) {
      if (null === bb) return null;
      const Lb = RV.encode(bb);
      return Lb.byteLength < wb.Ic ? Lb : Lb.subarray(0, wb.Ic - 1)
    }
    class bH {
      constructor(bb) {
        this.deps = bb, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = nV, this.keyframesSettled = !1, this.reloadFrom = nV
      }
      reloadKeyframes() {
        var bb, Lb;
        this.keyframesVersion = nV, this.reloadFrom = null !== (bb = null === (Lb = this.view()) || void 0 === Lb ? void 0 : Lb.version) && void 0 !== bb ? bb : nV
      }
      setPlayback(bb) {
        const Lb = 1 === this.deps.core.mmb(bb);
        return Lb && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = nV, this.reloadFrom = nV), Lb
      }
      async open(bb, Lb) {
        const Qb = await this.deps.replay.open(bb, Lb);
        return "opening" === Qb && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Qb
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(bb)), Lb)
      }
      setSpeed(bb) {
        this.deps.replay.setSpeed(bb)
      }
      setCameraMode(bb) {
        this.deps.replay.setCameraMode(ZV.c.indexOf(bb))
      }
      view() {
        var bb;
        const Lb = Gb.s.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Lb) return this.lastView = null, null;
        const Qb = new DataView(this.deps.buffer(), Lb, Gb.Ud.BYTES),
          Yb = Gb.Ud.version(Qb, 0),
          Vb = this.lastView;
        if (null !== Vb && Vb.version === Yb) return Vb;
        const Hb = Gb.Ud.markIn(Qb, 0),
          Sb = {
            version: Yb,
            state: Gb.Ud.state(Qb, 0),
            cameraMode: null !== (bb = ZV.c[Gb.Ud.cameraMode(Qb, 0)]) && void 0 !== bb ? bb : "recording",
            pF: Gb.Ud.pF(Qb, 0),
            totalTicks: Gb.Ud.totalTicks(Qb, 0),
            speed: Gb.Ud.speed(Qb, 0),
            mark: Hb === Gb.Qd ? null : {
              inTick: Hb,
              outTick: Gb.Ud.markOut(Qb, 0)
            },
            editVersion: Gb.Ud.editVersion(Qb, 0)
          };
        return this.lastView = Sb, Sb
      }
      keyframes() {
        const bb = this.view();
        if (null === bb) return [];
        bb.version !== this.reloadFrom && (this.reloadFrom = nV);
        const Lb = this.reloadFrom === nV && bb.state !== wb.rd.Cropping && bb.state !== wb.rd.None,
          Qb = Lb ? bb.editVersion : bb.version;
        if (Qb === this.keyframesVersion && Lb === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Yb
        } = this.deps, Vb = Yb.Wfb(), Hb = Yb.Si(), Sb = [];
        if (0 !== Hb && Vb > 0) {
          const bb = new DataView(this.deps.buffer(), Hb, Vb * wb.vc);
          for (let Lb = 0; Lb < Vb; Lb++) {
            const Qb = Lb * wb.vc,
              Yb = Lb => bb.getFloat64(Qb + Lb, !0);
            Sb.push({
              pF: bb.getUint32(Qb + wb.Hc, !0),
              position: [Yb(wb.Gc), Yb(wb.Gc + 8), Yb(wb.Gc + 16)],
              direction: [Yb(wb.yc), Yb(wb.yc + 8), Yb(wb.yc + 16)],
              easing: [Yb(wb.Cc), Yb(wb.Cc + 8), Yb(wb.Cc + 16), Yb(wb.Cc + 24)]
            })
          }
        }
        return this.keyframesVersion = Qb, this.keyframesSettled = Lb, this.lastKeyframes = Sb, Sb
      }
      addKeyframe() {
        const bb = this.deps.apiView(),
          Lb = [Gb.s.eye(bb, 0, 0), Gb.s.eye(bb, 0, 1), Gb.s.eye(bb, 0, 2)];
        return this.deps.replay.addKeyframe(Lb, function(bb, Lb) {
          const Qb = Math.cos(Lb);
          return [Qb * Math.sin(bb), -Math.sin(Lb), Qb * Math.cos(bb)]
        }(Gb.s.heading(bb, 0), Gb.s.pitch(bb, 0)))
      }
      setKeyframe(bb) {
        return this.deps.replay.setKeyframe(bb.pF, Float64Array.from([...bb.position, ...bb.direction, ...bb.easing]))
      }
      moveKeyframe(bb, Lb) {
        return this.deps.replay.moveKeyframe(bb, Lb)
      }
      deleteKeyframes(bb, Lb) {
        return this.deps.replay.deleteKeyframes(bb, Lb)
      }
      setMark(bb) {
        var Lb, Qb;
        return this.deps.replay.setMark(null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.inTick) && void 0 !== Lb ? Lb : -1, null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.outTick) && void 0 !== Qb ? Qb : -1)
      }
      crop(bb, Lb) {
        const Qb = this.deps.replay.crop(bb, Lb);
        return Qb && this.reloadKeyframes(), Qb
      }
      save(bb) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(bb)
      }
      recorderControl(bb) {
        this.deps.recorder.control(bb)
      }
      recorderPrefs(bb, Lb) {
        this.deps.recorder.prefs(bb, Lb)
      }
      recorderOption(bb, Lb) {
        const Qb = this.deps.cmd();
        return null !== Qb && (0, Gb.Sf)(Qb, 0, bb, null === Lb ? vV : RV.encode(Lb))
      }
      recordFlyingText(bb, Lb, Qb, Yb) {
        const Vb = this.deps.cmd(),
          Hb = Math.max(0, Math.min(4294967295, Math.round(Yb)));
        return null !== Vb && (0, Gb.Lf)(Vb, 0, Lb, Qb, Hb, RV.encode(bb))
      }
      recordPlayerKilled(bb, Lb, Qb, Yb) {
        const Vb = this.deps.cmd();
        return null !== Vb && (0, Gb.Vf)(Vb, 0, bb, Lb, Math.max(0, Qb), RV.encode(Yb))
      }
      recordKillfeed(bb, Lb, Qb) {
        var Yb, Vb;
        const Hb = this.deps.cmd(),
          Sb = function(bb) {
            const Lb = bb.reduce(((bb, Lb) => {
                var Qb;
                return bb + wY.tb + (null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.byteLength) && void 0 !== Qb ? Qb : 0)
              }), 0),
              Qb = new Uint8Array(Lb),
              Yb = new DataView(Qb.buffer);
            let Vb = 0;
            for (const Sb of bb) {
              var Hb;
              Yb.setUint16(Vb, null !== (Hb = null === Sb || void 0 === Sb ? void 0 : Sb.byteLength) && void 0 !== Hb ? Hb : wb.Ic, !0), Vb += wY.tb, null !== Sb && (Qb.set(Sb, Vb), Vb += Sb.byteLength)
            }
            return Qb
          }([dV(bb.name), dV(bb.colour), dV(Lb.name), dV(Lb.colour), dV(Qb)]);
        return null !== Hb && (0, Gb.Of)(Hb, 0, null !== (Yb = bb.id) && void 0 !== Yb ? Yb : Gb.kd, null !== (Vb = Lb.id) && void 0 !== Vb ? Vb : Gb.kd, Sb)
      }
      recorderSession(bb, Lb) {
        this.deps.recorder.session({
          session: Lb,
          lobbyType: bb.lobbyType,
          game: bb.gameNameWithVariation,
          lobby: bb.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.qfb()
      }
      filePartDone(bb, Lb) {
        this.deps.recorder.filePartDone(bb, Lb)
      }
      fileDone(bb) {
        this.deps.recorder.fileDone(bb)
      }
    }
    const LH = -2147483648;
    class QH {
      constructor(bb) {
        var Lb;
        this.deps = bb, this.state = NY.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Lb = bb.now) && void 0 !== Lb ? Lb : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var bb, Lb, Qb;
        return null === (bb = null === (Lb = (Qb = this.deps).live) || void 0 === Lb ? void 0 : Lb.call(Qb)) || void 0 === bb || bb
      }
      activated(bb) {
        var Lb, Qb;
        this.live && (this.viewerShown(!0 === (null === (Lb = (Qb = this.deps).viewerOpen) || void 0 === Lb ? void 0 : Lb.call(Qb))), this.deps.client.recorderSession(bb, (0, ZV.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var bb, Lb;
        this.live && (this.state.recording || !0 !== (null === (bb = (Lb = this.deps).viewerOpen) || void 0 === bb ? void 0 : bb.call(Lb))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(wb.ad.ToggleRecording)) : this.deps.notify(WV.e.appCantSave) : this.deps.notify(WV.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(wb.ad.SaveClip) : this.deps.notify(WV.e.appCantSave) : this.deps.notify(WV.e.clippingNotOn)
      }
      viewerShown(bb) {
        this.live && this.deps.client.recorderControl(bb ? wb.ad.ViewerOpened : wb.ad.ViewerClosed)
      }
      setPrefs(bb, Lb) {
        if (this.live) {
          const Qb = bb && this.deps.canDownload();
          Qb && this.releaseOptions(), this.deps.client.recorderPrefs(Qb, Lb)
        }
      }
      setAllOptions(bb) {
        var Lb;
        this.live && (null === (Lb = this.heldOptions) || void 0 === Lb || Lb.clear(), bb.forEach(((bb, Lb) => {
          this.sendOption(Lb, bb)
        })))
      }
      setOption(bb, Lb) {
        this.live && (this.heldOptions ? this.heldOptions.set(bb, Lb) : this.sendOption(bb, Lb))
      }
      releaseOptions() {
        const bb = this.heldOptions;
        if (bb) {
          this.heldOptions = null;
          for (const [Lb, Qb] of bb) this.sendOption(Lb, Qb)
        }
      }
      sendOption(bb, Lb) {
        var Qb;
        this.deps.client.recorderOption(bb, void 0 === Lb || null === Lb ? null : null !== (Qb = JSON.stringify(Lb)) && void 0 !== Qb ? Qb : null)
      }
      recordFlyingText(bb, Lb, Qb, Yb) {
        this.live && this.deps.client.recordFlyingText(bb, Lb, Qb, Yb)
      }
      recordPlayerKilled(bb, Lb, Qb, Yb) {
        this.live && this.deps.client.recordPlayerKilled(bb, Lb, Qb, Yb)
      }
      recordKillfeed(bb, Lb, Qb) {
        this.live && this.deps.client.recordKillfeed(bb, Lb, Qb)
      }
      pF() {
        let bb = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, bb = {
            ...bb,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Lb = Math.floor((this.now() - this.recordingSince) / 1e3);
          Lb !== bb.seconds && (bb = {
            ...bb,
            seconds: Lb
          })
        }
        this.set(bb)
      }
      onEvent(bb) {
        var Lb, Qb;
        const {
          notify: Yb
        } = this.deps, Vb = WV.e;
        switch (bb.what) {
          case wb.Yc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Yb(Vb.recordingStarted);
            break;
          case wb.Yc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Yb(Vb.recordingStopped), this.saveState(wb.md.Recording, "saving");
            break;
          case wb.Yc.RecordingDiscarded:
            this.stopRecording(), Yb(Vb.recordingDiscarded);
            break;
          case wb.Yc.RecordingTurnedOff:
            this.stopRecording(), Yb(Vb.recordingTurnedOff);
            break;
          case wb.Yc.LimitReached:
            this.deps.canDownload() && Yb(Vb.limitReached);
            break;
          case wb.Yc.ClipSaved:
            this.saveState(wb.md.Clip, "saving");
            break;
          case wb.Yc.ClipEmpty:
            Yb(Vb.clipEmpty);
            break;
          case wb.Yc.ClippingNotOn:
            Yb(Vb.clippingNotOn);
            break;
          case wb.Yc.Disallowed:
            Yb(Vb.disallowed);
            break;
          case wb.Yc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case wb.Yc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case wb.Yc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case wb.Yc.SaveBusy:
            null === (Lb = (Qb = this.deps).onSaveState) || void 0 === Lb || Lb.call(Qb, bb.kind, "busy"), Yb(Vb.saveBusy);
            break;
          case wb.Yc.CloseViewerFirst:
            Yb(Vb.closeViewerFirst)
        }
      }
      fileReady(bb, Lb) {
        if (!this.deps.canDownload()) return this.saveState(bb, "failed"), void this.deps.notify(WV.e.appCantSave);
        this.deps.download(Lb), this.saveState(bb, "done"), this.deps.notify(bb === wb.md.Clip ? WV.e.clipSaved : WV.e.recordingSaved)
      }
      failed(bb) {
        this.saveState(bb, "failed"), this.deps.notify(bb === wb.md.Clip ? WV.e.clipFailed : WV.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(NY.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(bb, Lb) {
        var Qb, Yb;
        null === (Qb = (Yb = this.deps).onSaveState) || void 0 === Qb || Qb.call(Yb, bb, Lb)
      }
      set(bb) {
        bb !== this.state && (this.state = bb, this.deps.onState(bb))
      }
    }
    const YH = new TextDecoder;

    function VH(bb, Lb, Qb, Yb) {
      const Vb = [];
      for (let Hb = 0; Hb < Yb; Hb++) {
        if (Lb + wY.tb > Qb) return null;
        const Yb = bb.getUint16(Lb, !0);
        if (Lb += wY.tb, Yb !== wb.Ic) {
          if (Lb + Yb > Qb) return null;
          Vb.push(YH.decode(new Uint8Array(bb.buffer, bb.byteOffset + Lb, Yb))), Lb += Yb
        } else Vb.push(null)
      }
      return Lb === Qb ? Vb : null
    }

    function HH(bb, Lb) {
      let Qb = new DataView(new ArrayBuffer(0)),
        Yb = !0;
      const Vb = {
        replayFailed: (Lb, Qb, Yb) => {
          bb.replayFailed({
            reason: Lb,
            code: Qb,
            version: Yb
          })
        },
        replayOption: (Lb, Vb, Hb, Sb) => {
          const rb = function(bb, Lb, Qb, Yb) {
            switch (Lb) {
              case wb.pd.Cleared:
                return 0 === Yb ? null : void 0;
              case wb.pd.Text:
                return YH.decode(new Uint8Array(bb.buffer, bb.byteOffset + Qb, Yb));
              case wb.pd.Int:
                return Yb === Int32Array.BYTES_PER_ELEMENT ? bb.getInt32(Qb, !0) : void 0;
              case wb.pd.Double:
                return Yb === Float64Array.BYTES_PER_ELEMENT ? bb.getFloat64(Qb, !0) : void 0;
              default:
                return
            }
          }(Qb, Vb, Hb, Sb);
          void 0 !== rb ? bb.replayOption({
            key: Lb,
            value: rb
          }) : Yb = !1
        },
        replayUiEvent: (Lb, Vb, Hb, Sb, rb, fb) => {
          const mb = function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
            const rb = Hb + Sb;
            switch (Lb) {
              case wb.qd.FlyingText: {
                const Sb = VH(bb, Hb, rb, 1);
                return null !== Sb && null !== Sb[0] ? {
                  what: Lb,
                  cY: Qb,
                  uY: Yb,
                  angle: Vb,
                  contentJson: Sb[0]
                } : null
              }
              case wb.qd.PlayerKilled: {
                const Yb = VH(bb, Hb, rb, 3);
                return Yb ? {
                  what: Lb,
                  killstreak: Qb,
                  dead: Yb[0],
                  killer: Yb[1],
                  withItem: Yb[2]
                } : null
              }
              case wb.qd.Killfeed: {
                const Qb = VH(bb, Hb, rb, 7);
                return Qb ? {
                  what: Lb,
                  killerId: Qb[0],
                  killerName: Qb[1],
                  killerColour: Qb[2],
                  victimId: Qb[3],
                  victimName: Qb[4],
                  victimColour: Qb[5],
                  withItem: Qb[6]
                } : null
              }
              default:
                return null
            }
          }(Qb, Lb, Vb, Hb, Sb, rb, fb);
          null !== mb ? bb.replayUiEvent(mb) : Yb = !1
        },
        replayFilePart: (Qb, Vb, Hb, Sb) => {
          const rb = Lb();
          Hb + Sb > rb.byteLength ? Yb = !1 : bb.filePart(Qb, Vb, new Uint8Array(rb, Hb, Sb).slice())
        },
        replayFileReady: (Lb, Qb, Yb, Vb) => {
          bb.fileReady({
            save: Lb,
            kind: Qb,
            parts: Yb,
            bytes: Vb
          })
        },
        recorderEvent: (Lb, Qb, Yb) => {
          bb.recorderEvent({
            what: Lb,
            kind: Qb,
            save: Yb
          })
        },
        replayOpened: (Lb, Yb, Vb) => {
          bb.replayOpened(YH.decode(new Uint8Array(Qb.buffer, Qb.byteOffset + Yb, Vb)))
        }
      };
      return (bb, Lb, Hb, Sb) => !(bb < wb.Q.ReplayFailed || bb > wb.Q.RecorderEvent) && (Qb = Lb, Yb = !0, (0, Gb.ne)(bb, Lb, Hb, Sb, Vb) && Yb)
    }

    function SH(bb) {
      let Lb = null;
      const Qb = HH(bb, (() => {
        if (null === Lb) throw new Error("a recorder event read outside recorderEventReader's call");
        return Lb.buffer
      }));
      return (bb, Yb) => {
        Lb = Yb;
        try {
          ! function(bb, Lb) {
            const Qb = bb.slice(),
              Yb = new DataView(Qb.buffer);
            for (let Vb = 0; Vb < Qb.byteLength;) {
              if (Vb + wb.O > Qb.byteLength) throw new Error(`the recorder module's events end mid-head at ${Vb}`);
              const bb = Yb.getUint32(Vb, !0),
                Hb = 65535 & bb,
                Sb = bb >>> 16,
                rb = Vb + wb.O;
              if (rb + Sb > Qb.byteLength || !Lb(Hb, Yb, rb, Sb)) throw new Error(`the recorder module wrote a malformed event ${Hb} (${Sb} bytes) at ${Vb}`);
              Vb = rb + (0, wb.Ie)(Sb)
            }
          }(bb, Qb)
        } finally {
          Lb = null
        }
      }
    }
    class rH {
      constructor(bb, Lb) {
        this.acks = bb, this.handlers = Lb, this.parts = new Map
      }
      onPart(bb, Lb, Qb) {
        let Yb = this.parts.get(bb);
        Yb || (Yb = [], this.parts.set(bb, Yb)), Yb[Lb] = Qb, this.acks.filePartDone(bb, Lb)
      }
      onReady(bb) {
        var Lb;
        const Qb = null !== (Lb = this.parts.get(bb.save)) && void 0 !== Lb ? Lb : [];
        this.parts.delete(bb.save);
        const Yb = function(bb, Lb, Qb) {
          if (bb.length !== Lb) return null;
          let Yb = 0;
          for (let Sb = 0; Sb < Lb; Sb++) {
            if (void 0 === bb[Sb]) return null;
            Yb += bb[Sb].byteLength
          }
          if (Yb !== Qb) return null;
          if (1 === Lb) return bb[0];
          const Vb = new Uint8Array(Qb);
          let Hb = 0;
          for (const Sb of bb) Vb.set(Sb, Hb), Hb += Sb.byteLength;
          return Vb
        }(Qb, bb.parts, bb.bytes);
        this.acks.fileDone(bb.save), null === Yb ? this.handlers.fileIncomplete(bb.save, bb.kind) : this.handlers.fileReady(bb.save, bb.kind, Yb)
      }
      onDiscarded(bb) {
        this.parts.delete(bb)
      }
    }

    function fH() {
      return Qb.e(81).then((() => Qb(68010)))
    }
    class mH {
      constructor(bb) {
        var Lb;
        this.deps = bb, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Qb
        } = bb;
        this.recorder = new QH({
          client: Qb,
          live: () => {
            var bb;
            return !0 !== (null === (bb = this.viewer) || void 0 === bb ? void 0 : bb.inPlayback)
          },
          viewerOpen: bb.viewerOpen,
          notify: bb.notify,
          download: Lb => {
            var Qb;
            null === (Qb = bb.download) || void 0 === Qb || Qb.call(bb, Lb)
          },
          canDownload: null !== (Lb = bb.canDownload) && void 0 !== Lb ? Lb : () => !0,
          onState: bb.onRecorderState,
          onSaveState: bb.onSaveState
        }), this.parts = new rH(Qb, {
          fileReady: (bb, Lb, Qb) => {
            var Yb;
            Lb === wb.md.Edited ? null === (Yb = this.viewer) || void 0 === Yb || Yb.saveDone(Qb) : this.recorder.fileReady(Lb, Qb)
          },
          fileIncomplete: (bb, Lb) => {
            this.saveFailed(Lb)
          }
        });
        const Yb = {
          replayFailed: bb => {
            var Lb;
            null === (Lb = this.viewer) || void 0 === Lb || Lb.onFailed(bb)
          },
          replayOption: Lb => {
            var Qb;
            null === (Qb = bb.onReplayOption) || void 0 === Qb || Qb.call(bb, Lb)
          },
          replayUiEvent: Lb => {
            var Qb;
            null === (Qb = bb.onReplayUiEvent) || void 0 === Qb || Qb.call(bb, Lb)
          },
          filePart: (bb, Lb, Qb) => {
            this.parts.onPart(bb, Lb, Qb)
          },
          fileReady: bb => {
            this.parts.onReady(bb)
          },
          replayOpened: Lb => {
            var Qb;
            null === (Qb = bb.onReplayOpened) || void 0 === Qb || Qb.call(bb, Lb)
          },
          recorderEvent: bb => {
            var Lb;
            switch (bb.what) {
              case wb.Yc.FileDiscarded:
                this.parts.onDiscarded(bb.save);
                break;
              case wb.Yc.SaveFailed:
                this.saveFailed(bb.kind);
                break;
              case wb.Yc.SaveBusy:
                if (null !== (Lb = this.viewer) && void 0 !== Lb && Lb.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(bb);
                break;
              default:
                this.recorder.onEvent(bb)
            }
          }
        };
        this.sink = function(bb, Lb) {
          return {
            onReplayEvent: HH(bb, Lb)
          }
        }(Yb, bb.buffer), this.recorderEvents = SH(Yb)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var bb;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (bb = this.deps.loadViewer) && void 0 !== bb ? bb : fH)().catch((bb => {
          throw this.viewerChunk = null, bb
        })), this.viewerChunk.then((bb => (this.viewer ??= new bb.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var bb, Lb;
            null === (bb = (Lb = this.deps).onViewerChange) || void 0 === bb || bb.call(Lb)
          }
        }), this.viewer))))
      }
      activated(bb) {
        this.recorder.activated(bb)
      }
      afterFrame(bb) {
        try {
          bb > 0 && this.recorder.pF()
        } finally {
          var Lb;
          null === (Lb = this.viewer) || void 0 === Lb || Lb.afterFrame()
        }
      }
      end() {
        var bb;
        null === (bb = this.viewer) || void 0 === bb || bb.end()
      }
      saveFailed(bb) {
        var Lb;
        bb === wb.md.Edited ? null === (Lb = this.viewer) || void 0 === Lb || Lb.saveFailed(!1) : this.recorder.failed(bb)
      }
    }
    var AH = Qb(44801),
      FH = Qb(44813),
      wH = Qb(6824),
      XH = Qb(44921);
    class GH {
      constructor(bb) {
        this.deps = bb, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(bb, Lb) {
        if (!this.deps.live() || 0 === bb && 0 === Lb) return;
        const Qb = (0, qb.n)(0, performance.now()),
          Yb = this.deps.dragScale();
        (0, XH.g)((() => {
          (0, qb.s)(wb.nb.MouseDown, 0, 0, 0, Qb), (0, qb.s)(wb.nb.MouseMove, 0, bb * Yb, Lb * Yb, 0), (0, qb.s)(wb.nb.MouseUp, 0, 0, 0, Qb)
        }))
      }
      move(bb) {
        var Lb, Qb;
        this.analogue[0] = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.x) && void 0 !== Lb ? Lb : 0, this.analogue[1] = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.y) && void 0 !== Qb ? Qb : 0, this.send()
      }
      holdVertical(bb, Lb) {
        const Qb = "freeCamUp" === bb ? Gb.$b.Up : Gb.$b.Down;
        this.keys = Lb ? this.keys | Qb : this.keys & ~Qb, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const bb = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== bb && !(0, Gb.Ne)(bb, 0, this.analogue, this.keys)
      }
    }
    var TH = Qb(5651),
      kH = Qb(1239),
      iH = Qb(967),
      aH = Qb(111),
      lH = Qb(36728),
      NH = Qb(1214),
      sH = Qb(11061);

    function xH() {
      const bb = Yb.c.get("clientEscMenuOptions"),
        Lb = (0, kH.J)(bb);
      return {
        mouse: (0, aH.isMobile)() ? Lb : bb.mouseSensitivity,
        touch: Lb,
        fovPercent: (0, kH.o)(bb)
      }
    }

    function zH() {
      const bb = Yb.c.get("clientEscMenuOptions"),
        Lb = Yb.c.get("isTouchScreen") ? (0, kH.J)(bb) : bb.mouseSensitivity,
        Qb = xH().mouse;
      return Qb > 0 ? Lb / Qb : 1
    }

    function PH(bb) {
      const Lb = () => {
        bb.setSoundPrefs(Yb.c.get("soundVolume"), Yb.c.get("soundOnFromAd"))
      };
      let Qb = null;
      const Vb = () => {
        const {
          showFog: Lb,
          enableLighting: Vb,
          fogChunkDistance: Hb,
          chunkFadeIn: Sb
        } = Yb.c.get("clientEscMenuOptions"), rb = {
          showFog: Lb,
          lighting: Vb,
          fogChunks: Hb,
          chunkFade: Sb,
          cellLight: (0, TH.m)("cellLight") ? (0, TH.m)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Qb && (0, wb.le)(Qb) === (0, wb.le)(rb) && Qb.fogChunks === Hb || (Qb = rb, bb.setEnvPrefs(Qb))
      };
      let Hb = null;
      const rb = () => {
        const Lb = function() {
          const bb = Yb.c.get("clientEscMenuOptions");
          return {
            nametagsHidden: Yb.c.get("areNametagsHidden"),
            crouchToggle: bb.crouchIsToggle,
            bhopDisabled: bb.disableBunnyHopping,
            disableBobbing: bb.disableBobbing,
            hitFreezeOff: !bb.hitFreeze,
            hitFreezeFull: bb.hitFreezeFull,
            ezTowering: bb.ezTowering ? (0, iH.d)() : null,
            ezBridging: bb.ezBridging,
            showChunkBorders: bb.showChunkBorders,
            touchWalk: !(0, sH.g)(),
            edgeGuard: bb.touchEdgeGuard,
            edgeGuardLong: (0, NH.d)(),
            nametagCutDistance: (0, lH.e)()
          }
        }();
        (0, eb.de)(Hb, Lb) || (Hb = Lb, bb.setUiPrefs(Lb))
      };
      let fb = null;
      const mb = () => {
        const Lb = xH();
        (0, eb.de)(fb, Lb) || (fb = Lb, bb.setLookPrefs(Lb))
      };
      Lb(), Vb(), rb(), mb();
      const Ab = [(0, Sb.j)("appManagerUpdated|soundVolume", Lb), (0, Sb.j)("appManagerUpdated|soundOnFromAd", Lb), (0, Sb.j)("appManagerUpdated|clientEscMenuOptions", (() => {
        Vb(), rb(), mb()
      })), (0, Sb.j)(sH.d, rb), (0, Sb.j)("appManagerUpdated|enabledDebugFeatures", Vb), (0, Sb.j)("appManagerUpdated|areNametagsHidden", rb), (0, Sb.j)("appManagerUpdated|showDistantNametags", rb), (0, kH.M)(mb)];
      return () => {
        for (const bb of Ab) bb()
      }
    }
    var gH = Qb(44896),
      JH = Qb(44903);
    var eH = (0, JH.b)("lend"),
      KH = (0, JH.b)("starting"),
      pH = (0, JH.b)("generation"),
      MH = (0, JH.b)("end");
    class oH {
      constructor(bb) {
        this.deps = bb, Object.defineProperty(this, MH, {
          value: jH
        }), Object.defineProperty(this, eH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KH, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, pH, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, gH.d)(this, eH)[eH] || (0, gH.d)(this, KH)[KH]
      }
      async start(bb) {
        if (this.active) return "busy";
        const Lb = (0, gH.d)(this, pH)[pH];
        (0, gH.d)(this, KH)[KH] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, gH.d)(this, KH)[KH] = !1
        }
        if (Lb !== (0, gH.d)(this, pH)[pH]) return "refused";
        const Qb = this.deps.beginSave();
        if (!Qb) return "refused";
        const Yb = Number(BigInt.asUintN(32, bb)),
          Vb = Number(BigInt.asUintN(32, bb >> 32n));
        let Hb = "refused";
        return this.deps.recorderCall(((bb, Lb) => {
          const Sb = Qb.editState,
            rb = bb.stage(Sb.length);
          0 !== rb ? (new Uint8Array(Lb.buffer, rb, Sb.length).set(Sb), bb.Umb(Qb.headLen, Yb, Vb) && (Hb = "sealing")) : Hb = "tooLarge"
        }), !0), "sealing" !== Hb ? (Qb.end(), Hb) : ((0, gH.d)(this, eH)[eH] = Qb, "sealing")
      }
      beforeRecorderStep() {
        const bb = (0, gH.d)(this, eH)[eH];
        if (!bb) return null;
        let Lb = -1,
          Qb = 0;
        if (!this.deps.recorderCall((bb => {
            Lb = bb.Zmb(), Lb > 0 && (Qb = bb.nmb())
          }))) return (0, gH.d)(this, MH)[MH](bb, "stopped");
        if (Lb < 0) return (0, gH.d)(this, MH)[MH](bb, "read");
        if (0 === Lb) return null;
        const Yb = bb.head(Qb, Lb);
        let Vb = !1;
        if (Yb && this.deps.recorderCall(((bb, Qb) => {
            const Hb = bb.stage(Lb);
            0 !== Hb && (new Uint8Array(Qb.buffer, Hb, Lb).set(Yb), Vb = !0)
          }), !0), Vb) return null;
        const Hb = bb.givenUp();
        this.deps.recorderCall((bb => {
          bb.vmb()
        }));
        const Sb = (0, gH.d)(this, MH)[MH](bb, Hb ? "givenUp" : "stopped");
        return Hb && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Sb
      }
      stop() {
        (0, gH.d)(this, pH)[pH]++;
        const bb = (0, gH.d)(this, eH)[eH];
        bb && (this.deps.recorderCall((bb => {
          bb.vmb()
        })), (0, gH.d)(this, MH)[MH](bb, "stopped"))
      }
    }

    function jH(bb, Lb) {
      return (0, gH.d)(this, eH)[eH] = null, bb.end(), Lb
    }

    function IH(bb, Lb) {
      const Qb = new Uint8Array(4),
        Yb = new DataView(Qb.buffer);
      return Yb.setUint8(0, bb ? 1 : 0), Yb.setUint16(2, Math.max(0, Math.min(65535, Math.round(Lb))), !0), Qb
    }

    function EH(bb, Lb) {
      return bb > function(bb) {
        return 16777216 + 314572.8 * Math.max(0, bb)
      }(Lb) + 33554432
    }
    let OH = null;

    function BH(bb) {
      return OH ??= async function(bb) {
        const Lb = bb.loadInFlight();
        Lb && await Lb.catch((() => {}));
        if (bb.trapped()) return "trapped";
        if (bb.busy() || !EH(bb.memoryBytes(), bb.clipSeconds())) return "SF";
        bb.unload();
        let Qb = !1;
        try {
          Qb = await bb.load()
        } catch {
          Qb = !1
        }
        if (!Qb) return bb.trapped() ? "trapped" : bb.lG() ? "lG" : "failed";
        return "recycled"
      }(bb).finally((() => {
        OH = null
      })), OH
    }
    const hH = "Replay recording couldn't load, so try again.",
      tH = "Replay recording stopped working, so reload the page to record replays again.",
      CH = new Set([wb.ad.ToggleRecording, wb.ad.SaveClip]);
    var qH = (0, JH.b)("bindings"),
      uH = (0, JH.b)("module"),
      cH = (0, JH.b)("memory"),
      yH = (0, JH.b)("trapped"),
      WH = (0, JH.b)("lG"),
      DH = (0, JH.b)("recycleDue"),
      UH = (0, JH.b)("loading"),
      ZH = (0, JH.b)("generation"),
      nH = (0, JH.b)("viewDrawn"),
      vH = (0, JH.b)("clip"),
      RH = (0, JH.b)("session"),
      dH = (0, JH.b)("control"),
      bS = (0, JH.b)("deferred"),
      LS = (0, JH.b)("coreU8"),
      QS = (0, JH.b)("coreU32"),
      YS = (0, JH.b)("moduleU8"),
      VS = (0, JH.b)("edited"),
      HS = (0, JH.b)("sendSession"),
      SS = (0, JH.b)("checkNotInEvents"),
      rS = (0, JH.b)("clipping"),
      fS = (0, JH.b)("busy"),
      mS = (0, JH.b)("use"),
      AS = (0, JH.b)("ensureLoaded"),
      FS = (0, JH.b)("loadOnce"),
      wS = (0, JH.b)("recycleAfterStep"),
      XS = (0, JH.b)("settleRecycle"),
      GS = (0, JH.b)("load"),
      TS = (0, JH.b)("attach"),
      kS = (0, JH.b)("resendHeld"),
      iS = (0, JH.b)("recycle"),
      aS = (0, JH.b)("send"),
      lS = (0, JH.b)("unload"),
      NS = (0, JH.b)("dropModule"),
      sS = (0, JH.b)("coreBytes"),
      xS = (0, JH.b)("coreWords"),
      zS = (0, JH.b)("moduleBytes"),
      PS = (0, JH.b)("loadFailed"),
      gS = (0, JH.b)("call"),
      JS = (0, JH.b)("guard"),
      eS = (0, JH.b)("trapOn");
    class KS {
      constructor(bb) {
        this.deps = bb, Object.defineProperty(this, eS, {
          value: dS
        }), Object.defineProperty(this, JS, {
          value: RS
        }), Object.defineProperty(this, gS, {
          value: vS
        }), Object.defineProperty(this, PS, {
          value: nS
        }), Object.defineProperty(this, zS, {
          value: ZS
        }), Object.defineProperty(this, xS, {
          value: US
        }), Object.defineProperty(this, sS, {
          value: DS
        }), Object.defineProperty(this, NS, {
          value: WS
        }), Object.defineProperty(this, lS, {
          value: yS
        }), Object.defineProperty(this, aS, {
          value: cS
        }), Object.defineProperty(this, iS, {
          value: uS
        }), Object.defineProperty(this, kS, {
          value: qS
        }), Object.defineProperty(this, TS, {
          value: CS
        }), Object.defineProperty(this, GS, {
          value: tS
        }), Object.defineProperty(this, XS, {
          value: hS
        }), Object.defineProperty(this, wS, {
          value: BS
        }), Object.defineProperty(this, FS, {
          value: OS
        }), Object.defineProperty(this, AS, {
          value: ES
        }), Object.defineProperty(this, mS, {
          value: IS
        }), Object.defineProperty(this, fS, {
          value: jS
        }), Object.defineProperty(this, rS, {
          value: oS
        }), Object.defineProperty(this, SS, {
          value: MS
        }), Object.defineProperty(this, HS, {
          value: pS
        }), Object.defineProperty(this, qH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yH, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WH, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, DH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, UH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZH, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, nH, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, vH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, RH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dH, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YS, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VS, {
          writable: !0,
          value: void 0
        }), (0, gH.d)(this, VS)[VS] = new oH({
          ensureLoaded: () => (0, gH.d)(this, AS)[AS](),
          recorderCall: (bb, Lb) => {
            Lb && (0, gH.d)(this, SS)[SS]("an edited save's stage");
            const Qb = (0, gH.d)(this, gS)[gS](((Lb, Qb) => (bb(Lb, Qb), !0)));
            return null !== Qb && void 0 !== Qb && Qb
          },
          beginSave: bb.beginSave,
          givenUp: bb.givenUp
        })
      }
      get active() {
        return null !== (0, gH.d)(this, uH)[uH]
      }
      get trapped() {
        return (0, gH.d)(this, yH)[yH]
      }
      get loading() {
        return null !== (0, gH.d)(this, UH)[UH]
      }
      prefetch() {
        (0, gH.d)(this, WH)[WH] || (0, gH.d)(this, yH)[yH] || (0, gH.d)(this, uH)[uH] || (0, gH.d)(this, UH)[UH] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, gH.d)(this, nH)[nH] = !0, (0, gH.d)(this, rS)[rS]() && (0, gH.d)(this, mS)[mS]()
      }
      prefs(bb, Lb) {
        (0, gH.d)(this, vH)[vH] = {
          on: bb,
          seconds: Lb
        }, (0, gH.d)(this, aS)[aS](wb.Wc.Prefs, IH(bb, Lb)), bb && (0, gH.d)(this, nH)[nH] && (0, gH.d)(this, mS)[mS]()
      }
      control(bb) {
        const Lb = function(bb) {
          return new Uint8Array([bb, 0, 0, 0])
        }(bb);
        if (CH.has(bb)) {
          if (!(0, gH.d)(this, yH)[yH]) return (0, gH.d)(this, uH)[uH] ? void(0, gH.d)(this, aS)[aS](wb.Wc.Control, Lb) : ((0, gH.d)(this, dH)[dH] = Lb, void(0, gH.d)(this, mS)[mS]());
          this.deps.failed(tH)
        } else(0, gH.d)(this, WH)[WH] || this.deps.coreCommand(wb.Wc.Control, Lb)
      }
      session(bb) {
        (0, gH.d)(this, RH)[RH] = bb, (0, gH.d)(this, HS)[HS](bb)
      }
      filePartDone(bb, Lb) {
        (0, gH.d)(this, aS)[aS](wb.Wc.FilePartDone, function(bb, Lb) {
          const Qb = new Uint8Array(8),
            Yb = new DataView(Qb.buffer);
          return Yb.setUint32(0, bb, !0), Yb.setUint32(4, Lb, !0), Qb
        }(bb, Lb))
      }
      fileDone(bb) {
        return (0, gH.d)(this, aS)[aS](wb.Wc.FileDone, function(bb) {
          const Lb = new Uint8Array(4);
          return new DataView(Lb.buffer).setUint32(0, bb, !0), Lb
        }(bb)), (0, gH.d)(this, wS)[wS]()
      }
      saveEdited(bb) {
        return (0, gH.d)(this, SS)[SS]("saveEdited"), (0, gH.d)(this, VS)[VS].start(bb)
      }
      afterFrame() {
        if (!(0, gH.d)(this, uH)[uH]) return;
        "read" === (0, gH.d)(this, VS)[VS].beforeRecorderStep() && (0, gH.d)(this, wS)[wS]();
        const bb = (0, gH.d)(this, DH)[DH];
        (0, gH.d)(this, DH)[DH] = null;
        const Lb = (0, gH.d)(this, uH)[uH],
          Qb = (0, gH.d)(this, cH)[cH];
        if (!Lb || !Qb) return void(null === bb || void 0 === bb || bb.resolve((0, gH.d)(this, yH)[yH] ? "trapped" : "SF"));
        const {
          core: Yb
        } = this.deps, Vb = Yb.tfb(2);
        let Hb, Sb, rb, fb, mb = 0,
          Ab = 0;
        if (0 !== Vb) {
          var Fb, wb;
          const bb = (0, gH.d)(this, xS)[xS]();
          mb = null !== (Fb = bb[Vb >>> 2]) && void 0 !== Fb ? Fb : 0, Ab = null !== (wb = bb[1 + (Vb >>> 2)]) && void 0 !== wb ? wb : 0
        }
        try {
          if (Ab > 0) {
            const bb = Lb.feed(Ab);
            0 !== bb && (0, gH.d)(this, zS)[zS](Qb).set((0, gH.d)(this, sS)[sS]().subarray(mb, mb + Ab), bb)
          }
          Hb = Lb.step(), Sb = Lb.bAb(), rb = Lb.LAb(), fb = Lb.QAb()
        } catch (Xb) {
          if (!(0, gH.d)(this, eS)[eS](Xb)) throw null === bb || void 0 === bb || bb.resolve("SF"), Xb;
          return void(null === bb || void 0 === bb || bb.resolve("trapped"))
        }
        if (Hb > 0) {
          const bb = Yb.Bfb(2, Hb);
          0 !== bb && (0, gH.d)(this, sS)[sS]().set((0, gH.d)(this, zS)[zS](Qb).subarray(Sb, Sb + Hb), bb)
        }
        if (rb > 0) {
          (0, gH.d)(this, bS)[bS] = [];
          try {
            this.deps.events(new Uint8Array(Qb.buffer, fb, rb), Qb)
          } catch (Xb) {
            throw null === bb || void 0 === bb || bb.resolve("SF"), Xb
          } finally {
            const bb = (0, gH.d)(this, bS)[bS];
            (0, gH.d)(this, bS)[bS] = null;
            for (const [Lb, Qb] of bb)(0, gH.d)(this, aS)[aS](Lb, Qb)
          }
        }
        if (!(0, gH.d)(this, rS)[rS]() && !(0, gH.d)(this, fS)[fS]()) return (0, gH.d)(this, lS)[lS](), void(null === bb || void 0 === bb || bb.resolve("SF"));
        null === bb || void 0 === bb || bb.resolve((0, gH.d)(this, iS)[iS]())
      }
      dispose() {
        (0, gH.d)(this, WH)[WH] = !0, (0, gH.d)(this, lS)[lS]()
      }
    }

    function pS(bb) {
      (0, gH.d)(this, aS)[aS](wb.Wc.Session, function(bb) {
        const Lb = new TextEncoder,
          Qb = Lb.encode(bb.game).subarray(0, 65535),
          Yb = Lb.encode(bb.lobby).subarray(0, 65535),
          Vb = new Uint8Array(22 + Qb.length + 2 + Yb.length),
          Hb = new DataView(Vb.buffer);
        Hb.setFloat64(0, bb.unixMs, !0), Hb.setBigUint64(8, BigInt.asUintN(64, bb.session), !0), Hb.setUint8(16, bb.lobbyType);
        let Sb = 20;
        for (const rb of [Qb, Yb]) Hb.setUint16(Sb, rb.length, !0), Vb.set(rb, Sb + 2), Sb += 2 + rb.length;
        return Vb
      }({
        ...bb,
        unixMs: this.deps.unixNow()
      }))
    }

    function MS(bb) {
      false
    }

    function oS() {
      var bb, Lb;
      return null !== (bb = null === (Lb = (0, gH.d)(this, vH)[vH]) || void 0 === Lb ? void 0 : Lb.on) && void 0 !== bb && bb
    }

    function jS() {
      const bb = (0, gH.d)(this, uH)[uH];
      let Lb = !0;
      if (bb) try {
        Lb = bb.busy()
      } catch (Qb) {
        if (!(0, gH.d)(this, eS)[eS](Qb)) throw Qb
      }
      return Lb || (0, gH.d)(this, VS)[VS].active
    }
    async function IS() {
      !(0, gH.d)(this, WH)[WH] && this.deps.allowed() ? await (0, gH.d)(this, AS)[AS]() : (0, gH.d)(this, dH)[dH] = null
    }

    function ES() {
      return (0, gH.d)(this, yH)[yH] || (0, gH.d)(this, WH)[WH] ? Promise.resolve(!1) : (0, gH.d)(this, uH)[uH] ? Promise.resolve(!0) : ((0, gH.d)(this, UH)[UH] ??= (0, gH.d)(this, FS)[FS](), (0, gH.d)(this, UH)[UH])
    }
    async function OS() {
      let bb = !1;
      try {
        return bb = await (0, gH.d)(this, GS)[GS](), bb
      } finally {
        bb || ((0, gH.d)(this, dH)[dH] = null), (0, gH.d)(this, UH)[UH] = null
      }
    }

    function BS() {
      if (!(0, gH.d)(this, uH)[uH]) return Promise.resolve((0, gH.d)(this, yH)[yH] ? "trapped" : "SF");
      if (!(0, gH.d)(this, DH)[DH]) {
        let bb = () => {};
        const Lb = new Promise((Lb => {
          bb = Lb
        }));
        (0, gH.d)(this, DH)[DH] = {
          promise: Lb,
          resolve: bb
        }
      }
      return (0, gH.d)(this, DH)[DH].promise
    }

    function hS(bb) {
      const Lb = (0, gH.d)(this, DH)[DH];
      (0, gH.d)(this, DH)[DH] = null, null === Lb || void 0 === Lb || Lb.resolve(bb)
    }
    async function tS() {
      let bb = (0, gH.d)(this, qH)[qH];
      if (!bb) {
        const Lb = (0, gH.d)(this, ZH)[ZH];
        try {
          bb = await this.deps.load()
        } catch (Qb) {
          return Lb === (0, gH.d)(this, ZH)[ZH] && await (0, gH.d)(this, PS)[PS](Qb), !1
        }
        if (Lb !== (0, gH.d)(this, ZH)[ZH]) return this.deps.unload(), !1;
        const Yb = bb,
          Vb = (0, gH.d)(this, JS)[JS]((() => Yb.Dfb()));
        if (void 0 === Vb) return !1;
        const Hb = this.deps.core.Ufb();
        if (Vb !== Hb) return await (0, gH.d)(this, PS)[PS](new Error(`recorder port version ${Vb}, the core's ${Hb}`)), !1;
        (0, gH.d)(this, qH)[qH] = bb
      }
      const Lb = bb;
      try {
        if (!(0, gH.d)(this, JS)[JS]((() => ((0, gH.d)(this, uH)[uH] = new Lb.YAb, (0, gH.d)(this, cH)[cH] = Lb.Rmb(), !0)))) return !1;
        (0, gH.d)(this, kS)[kS]();
        const bb = (0, gH.d)(this, dH)[dH];
        return (0, gH.d)(this, dH)[dH] = null, bb && (0, gH.d)(this, aS)[aS](wb.Wc.Control, bb), (0, gH.d)(this, TS)[TS]()
      } catch (Qb) {
        return (0, gH.d)(this, lS)[lS](), await (0, gH.d)(this, PS)[PS](Qb), !1
      }
    }

    function CS() {
      return this.deps.core.hfb(0), 1 === this.deps.core.hfb(1) || ((0, gH.d)(this, lS)[lS](), this.deps.failed(hH), !1)
    }

    function qS() {
      (0, gH.d)(this, vH)[vH] && (0, gH.d)(this, aS)[aS](wb.Wc.Prefs, IH((0, gH.d)(this, vH)[vH].on, (0, gH.d)(this, vH)[vH].seconds)), (0, gH.d)(this, RH)[RH] && (0, gH.d)(this, HS)[HS]((0, gH.d)(this, RH)[RH])
    }

    function uS() {
      return BH({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var bb, Lb;
          return null !== (bb = null === (Lb = (0, gH.d)(this, vH)[vH]) || void 0 === Lb ? void 0 : Lb.seconds) && void 0 !== bb ? bb : 0
        },
        trapped: () => (0, gH.d)(this, yH)[yH],
        busy: () => (0, gH.d)(this, fS)[fS](),
        loadInFlight: () => (0, gH.d)(this, UH)[UH],
        lG: () => (0, gH.d)(this, WH)[WH],
        unload: () => {
          (0, gH.d)(this, lS)[lS]()
        },
        load: () => (0, gH.d)(this, AS)[AS]()
      })
    }

    function cS(bb, Lb) {
      (0, gH.d)(this, bS)[bS] ? (0, gH.d)(this, bS)[bS].push([bb, Lb]): (0, gH.d)(this, gS)[gS](((Qb, Yb) => {
        const Vb = Qb.dmb(Lb.length);
        0 !== Vb && (new Uint8Array(Yb.buffer, Vb, Lb.length).set(Lb), Qb.command(bb, Lb.length))
      }))
    }

    function yS() {
      (0, gH.d)(this, ZH)[ZH]++, (0, gH.d)(this, XS)[XS]("SF"), (0, gH.d)(this, VS)[VS].stop(), this.deps.core.hfb(0), (0, gH.d)(this, NS)[NS](), (0, gH.d)(this, yH)[yH] || ((0, gH.d)(this, qH)[qH] = null, this.deps.unload())
    }

    function WS() {
      (0, gH.d)(this, gS)[gS]((bb => {
        bb.free()
      })), (0, gH.d)(this, uH)[uH] = null, (0, gH.d)(this, cH)[cH] = null, (0, gH.d)(this, YS)[YS] = null
    }

    function DS() {
      var bb;
      const Lb = this.deps.coreBuffer();
      return (null === (bb = (0, gH.d)(this, LS)[LS]) || void 0 === bb ? void 0 : bb.buffer) !== Lb && ((0, gH.d)(this, LS)[LS] = new Uint8Array(Lb)), (0, gH.d)(this, LS)[LS]
    }

    function US() {
      var bb;
      const Lb = this.deps.coreBuffer();
      return (null === (bb = (0, gH.d)(this, QS)[QS]) || void 0 === bb ? void 0 : bb.buffer) !== Lb && ((0, gH.d)(this, QS)[QS] = new Uint32Array(Lb, 0, Lb.byteLength >>> 2)), (0, gH.d)(this, QS)[QS]
    }

    function ZS(bb) {
      var Lb;
      const Qb = bb.buffer;
      return (null === (Lb = (0, gH.d)(this, YS)[YS]) || void 0 === Lb ? void 0 : Lb.buffer) !== Qb && ((0, gH.d)(this, YS)[YS] = new Uint8Array(Qb)), (0, gH.d)(this, YS)[YS]
    }
    async function nS(bb) {
      await this.deps.staleOr(bb, (() => {
        this.deps.failed(hH)
      }))
    }

    function vS(bb) {
      const Lb = (0, gH.d)(this, uH)[uH],
        Qb = (0, gH.d)(this, cH)[cH];
      if (Lb && Qb) return (0, gH.d)(this, JS)[JS]((() => bb(Lb, Qb)))
    }

    function RS(bb) {
      if (!(0, gH.d)(this, yH)[yH]) try {
        return bb()
      } catch (Lb) {
        if (!(0, gH.d)(this, eS)[eS](Lb)) throw Lb;
        return
      }
    }

    function dS(bb) {
      return bb instanceof WebAssembly.RuntimeError && ((0, gH.d)(this, yH)[yH] = !0, (0, gH.d)(this, uH)[uH] = null, (0, gH.d)(this, cH)[cH] = null, (0, gH.d)(this, YS)[YS] = null, (0, gH.d)(this, qH)[qH] = null, (0, gH.d)(this, dH)[dH] = null, (0, gH.d)(this, XS)[XS]("trapped"), this.deps.core.hfb(0), (0, gH.d)(this, VS)[VS].stop(), this.deps.crash(this.deps.markTrapped(bb)), this.deps.failed(tH), !0)
    }
    var br = Qb(42343);
    const Lr = new Map([
      ["skyblock", () => Qb.e(66).then((() => Qb(42339)))]
    ]);

    function Qr(bb) {
      const Lb = Lr.get(bb);
      return Lb ? Lb().then((() => {
        const Lb = (0, br.d)(bb);
        if (!Lb) throw new Error(`${bb}'s replay hook module registered no hook`);
        return Lb
      })) : null
    }
    class Yr {
      constructor(bb) {
        this.deps = bb, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(bb) {
        if (this.pending.clear(), bb === this.game && null !== this.hook) return void(this.all = !0);
        const Lb = ++this.generation;
        this.game = bb, this.hook = null, this.all = !1;
        const Qb = this.deps.loadHook(bb);
        null === Qb || void 0 === Qb || Qb.then((bb => {
          Lb === this.generation && (this.hook = bb, this.all = !0)
        }), (bb => {
          Lb === this.generation && this.deps.onError(bb)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(bb) {
        null === this.hook || this.all || this.pending.set(bb, !0)
      }
      entityInfoChanged(bb) {
        null === this.hook || this.all || this.pending.has(bb) || this.pending.set(bb, !1)
      }
      flush(bb) {
        const {
          hook: Lb
        } = this;
        if (null === Lb || !bb || !this.all && 0 === this.pending.size) return;
        const Qb = this.deps.cmd();
        if (null === Qb) return;
        const {
          api: Yb
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: bb,
            count: Lb
          } = VY(Yb, this.ids);
          this.ids = bb;
          for (let Qb = 0; Qb < Lb; Qb++) this.pending.set(bb[Qb], !0)
        }
        const Vb = this.ids = HY(this.ids, this.pending.size);
        let Hb = 0;
        for (const mb of this.pending.keys()) Vb[Hb++] = mb;
        const Sb = [],
          rb = SY(Yb, Vb, Hb, ((bb, Lb) => {
            null !== Lb && Sb.push({
              serverId: bb,
              info: Lb,
              spawned: !0 === this.pending.get(bb)
            })
          }));
        if (rb) {
          this.pending.clear();
          for (const {
              serverId: bb,
              info: Yb,
              spawned: Vb
            }
            of Sb) try {
            Lb(Yb, {
              setFacingTolerance: Lb => {
                null === Lb && Vb || JQ(Qb, bb, Lb) || this.pending.set(bb, Vb)
              }
            })
          } catch (fb) {
            this.deps.onError(fb)
          }
        }
      }
    }
    var Vr = (0, JH.b)("bindings"),
      Hr = (0, JH.b)("module"),
      Sr = (0, JH.b)("memory"),
      rr = (0, JH.b)("trapped"),
      fr = (0, JH.b)("generation"),
      mr = (0, JH.b)("loading"),
      Ar = (0, JH.b)("lend"),
      Fr = (0, JH.b)("givenUp"),
      wr = (0, JH.b)("afterSave"),
      Xr = (0, JH.b)("opens"),
      Gr = (0, JH.b)("saveAskedAt"),
      Tr = (0, JH.b)("unload"),
      kr = (0, JH.b)("dropModule"),
      ir = (0, JH.b)("loadFailed"),
      ar = (0, JH.b)("saveReadsBody"),
      lr = (0, JH.b)("command"),
      Nr = (0, JH.b)("call"),
      sr = (0, JH.b)("guard"),
      xr = (0, JH.b)("trapOn");
    class zr {
      constructor(bb) {
        this.deps = bb, Object.defineProperty(this, xr, {
          value: or
        }), Object.defineProperty(this, sr, {
          value: Mr
        }), Object.defineProperty(this, Nr, {
          value: pr
        }), Object.defineProperty(this, lr, {
          value: Kr
        }), Object.defineProperty(this, ar, {
          get: er,
          set: void 0
        }), Object.defineProperty(this, ir, {
          value: Jr
        }), Object.defineProperty(this, kr, {
          value: gr
        }), Object.defineProperty(this, Tr, {
          value: Pr
        }), Object.defineProperty(this, Vr, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hr, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Sr, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rr, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, fr, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, mr, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Ar, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fr, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wr, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xr, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Gr, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, gH.d)(this, Hr)[Hr] && null === (0, gH.d)(this, wr)[wr]
      }
      async open(bb, Lb) {
        if ((0, gH.d)(this, rr)[rr]) return wb.ld.ModuleTrap;
        let Qb = (0, gH.d)(this, Vr)[Vr];
        if (!Qb) {
          const bb = (0, gH.d)(this, fr)[fr];
          (0, gH.d)(this, mr)[mr]++;
          try {
            Qb = await this.deps.load()
          } catch (Vb) {
            return (0, gH.d)(this, mr)[mr]--, bb !== (0, gH.d)(this, fr)[fr] ? "stopped" : (0, gH.d)(this, ir)[ir](Vb, Lb)
          }
          if ((0, gH.d)(this, mr)[mr]--, bb !== (0, gH.d)(this, fr)[fr]) return (0, gH.d)(this, Vr)[Vr] || 0 !== (0, gH.d)(this, mr)[mr] || (0, gH.d)(this, rr)[rr] || this.deps.unload(), "stopped";
          if ((0, gH.d)(this, rr)[rr]) return wb.ld.ModuleTrap;
          const Yb = Qb.Dfb(),
            Hb = this.deps.core.Ufb();
          if (Yb !== Hb) return (0, gH.d)(this, ir)[ir](new Error(`replay port version ${Yb}, the core's ${Hb}`), Lb);
          (0, gH.d)(this, Vr)[Vr] = Qb
        }
        if (!(0, gH.d)(this, Hr)[Hr]) {
          const bb = Qb;
          if (!(0, gH.d)(this, sr)[sr]((() => {
              (0, gH.d)(this, Hr)[Hr] = new bb.VAb, (0, gH.d)(this, Sr)[Sr] = bb.HAb()
            }))) return wb.ld.ModuleTrap
        }
        let Yb = !1;
        return (0, gH.d)(this, Nr)[Nr](((Lb, Qb) => {
          null !== (0, gH.d)(this, wr)[wr] && Lb.step(0, 0);
          const Vb = Lb.stage(bb.length);
          0 !== Vb && (new Uint8Array(Qb.buffer, Vb, bb.length).set(bb), Lb.open(), (0, gH.d)(this, Fr)[Fr] = (0, gH.d)(this, Ar)[Ar], (0, gH.d)(this, wr)[wr] = null, (0, gH.d)(this, Xr)[Xr]++, Yb = !0)
        })) ? Yb ? "opening" : wb.ld.TooLarge : wb.ld.ModuleTrap
      }
      beforeFrame(bb) {
        const Lb = (0, gH.d)(this, Hr)[Hr],
          Qb = (0, gH.d)(this, Sr)[Sr];
        if (!Lb || !Qb || null !== (0, gH.d)(this, wr)[wr]) return;
        const {
          core: Yb
        } = this.deps, Vb = Yb.yfb(bb);
        if (Vb < 0) return;
        const Hb = Math.floor(Vb);
        let Sb, rb;
        try {
          Sb = Lb.step(Hb, Vb - Hb), rb = Lb.bAb()
        } catch (mb) {
          return void(0, gH.d)(this, xr)[xr](mb)
        }
        const fb = Yb.Bfb(1, Sb);
        if (0 === fb) {
          const bb = (0, gH.d)(this, Nr)[Nr]((bb => {
            bb.close()
          }));
          if (!bb) return;
          return (0, gH.d)(this, ar)[ar] ? (0, gH.d)(this, wr)[wr] = "drop" : (0, gH.d)(this, kr)[kr](), void Yb.cfb(wb.ld.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), fb, Sb).set(new Uint8Array(Qb.buffer, rb, Sb))
      }
      play() {
        (0, gH.d)(this, lr)[lr]((bb => {
          bb.play()
        }))
      }
      pause() {
        (0, gH.d)(this, lr)[lr]((bb => {
          bb.pause()
        }))
      }
      seek(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, gH.d)(this, lr)[lr]((Qb => {
          Qb.seek(bb, Lb)
        }))
      }
      setMark(bb, Lb) {
        return (0, gH.d)(this, lr)[lr]((Qb => {
          Qb.SAb(bb, Lb)
        }))
      }
      addKeyframe(bb, Lb) {
        return (0, gH.d)(this, lr)[lr]((Qb => {
          Qb.rAb(bb[0], bb[1], bb[2], Lb[0], Lb[1], Lb[2])
        }))
      }
      setKeyframe(bb, Lb) {
        return (0, gH.d)(this, lr)[lr]((Qb => {
          Qb.fAb(bb, Lb)
        }))
      }
      moveKeyframe(bb, Lb) {
        return (0, gH.d)(this, lr)[lr]((Qb => {
          Qb.mAb(bb, Lb)
        }))
      }
      deleteKeyframes(bb, Lb) {
        return (0, gH.d)(this, lr)[lr]((Qb => {
          Qb.AAb(bb, Lb)
        }))
      }
      crop(bb, Lb) {
        return null === (0, gH.d)(this, Ar)[Ar] && (0, gH.d)(this, lr)[lr]((Qb => {
          Qb.crop(bb, Lb)
        }))
      }
      beginSave() {
        const bb = (0, gH.d)(this, Gr)[Gr];
        if ((0, gH.d)(this, Gr)[Gr] = null, null !== bb && bb !== (0, gH.d)(this, Xr)[Xr]) return null;
        let Lb = 0,
          Qb = null;
        if ((0, gH.d)(this, Nr)[Nr](((bb, Yb) => {
            Lb = bb.save(), 0 !== Lb && (Qb = new Uint8Array(Yb.buffer, bb.FAb(), bb.XAb()).slice())
          })), 0 === Lb || !Qb) return null;
        const Yb = {
          headLen: Lb,
          editState: Qb,
          givenUp: () => (0, gH.d)(this, Fr)[Fr] === Yb,
          head: (bb, Lb) => {
            if ((0, gH.d)(this, Ar)[Ar] !== Yb || !(0, gH.d)(this, ar)[ar]) return null;
            let Qb = null;
            return (0, gH.d)(this, Nr)[Nr](((Yb, Vb) => {
              const Hb = Yb.GAb();
              0 !== Hb && bb >= 0 && Lb >= 0 && bb + Lb <= Hb && (Qb = new Uint8Array(Vb.buffer, Yb.TAb() + bb, Lb))
            })), Qb
          },
          end: () => {
            if ((0, gH.d)(this, Ar)[Ar] !== Yb) return;
            (0, gH.d)(this, Ar)[Ar] = null, (0, gH.d)(this, Fr)[Fr] = null, (0, gH.d)(this, Nr)[Nr]((bb => {
              bb.kAb()
            }));
            const bb = (0, gH.d)(this, wr)[wr];
            (0, gH.d)(this, wr)[wr] = null, "unload" === bb ? (0, gH.d)(this, Tr)[Tr]() : "drop" === bb && (0, gH.d)(this, kr)[kr]()
          }
        };
        return (0, gH.d)(this, Ar)[Ar] = Yb, Yb
      }
      askSave() {
        (0, gH.d)(this, Gr)[Gr] = (0, gH.d)(this, Xr)[Xr]
      }
      setSpeed(bb) {
        (0, gH.d)(this, lr)[lr]((Lb => {
          Lb.iAb(bb)
        }))
      }
      setCameraMode(bb) {
        (0, gH.d)(this, lr)[lr]((Lb => {
          Lb.aAb(bb)
        }))
      }
      close() {
        (0, gH.d)(this, lr)[lr]((bb => {
          bb.close()
        }))
      }
      stop() {
        (0, gH.d)(this, fr)[fr]++, (0, gH.d)(this, ar)[ar] && ((0, gH.d)(this, Nr)[Nr]((bb => {
          bb.close()
        })), (0, gH.d)(this, Hr)[Hr]) ? (0, gH.d)(this, wr)[wr] = "unload" : (0, gH.d)(this, Tr)[Tr]()
      }
    }

    function Pr() {
      (0, gH.d)(this, kr)[kr](), (0, gH.d)(this, rr)[rr] || ((0, gH.d)(this, Vr)[Vr] = null, this.deps.unload())
    }

    function gr() {
      (0, gH.d)(this, Nr)[Nr]((bb => {
        bb.free()
      })), (0, gH.d)(this, Hr)[Hr] = null, (0, gH.d)(this, Sr)[Sr] = null
    }
    async function Jr(bb, Lb) {
      return await this.deps.staleOr(bb, (() => {}), {
        beforeReload: Lb
      }) ? "reloading" : wb.ld.ModuleLoad
    }

    function er() {
      return null !== (0, gH.d)(this, Ar)[Ar] && (0, gH.d)(this, Fr)[Fr] !== (0, gH.d)(this, Ar)[Ar]
    }

    function Kr(bb) {
      return null === (0, gH.d)(this, wr)[wr] && (0, gH.d)(this, Nr)[Nr](bb)
    }

    function pr(bb) {
      const Lb = (0, gH.d)(this, Hr)[Hr],
        Qb = (0, gH.d)(this, Sr)[Sr];
      return !(!Lb || !Qb) && (0, gH.d)(this, sr)[sr]((() => {
        bb(Lb, Qb)
      }))
    }

    function Mr(bb) {
      if ((0, gH.d)(this, rr)[rr]) return !1;
      try {
        return bb(), !0
      } catch (Lb) {
        return (0, gH.d)(this, xr)[xr](Lb), !1
      }
    }

    function or(bb) {
      if (!(bb instanceof WebAssembly.RuntimeError)) throw bb;
      (0, gH.d)(this, rr)[rr] = !0, (0, gH.d)(this, Hr)[Hr] = null, (0, gH.d)(this, Sr)[Sr] = null, (0, gH.d)(this, Vr)[Vr] = null, this.deps.crash(this.deps.markTrapped(bb)), this.deps.core.cfb(wb.ld.ModuleTrap)
    }
    var jr = Qb(8467),
      Ir = Qb(45e3);
    const Er = "[bloxd-wasm-client]";
    const Or = String(LH);

    function Br(bb) {
      return null === bb || bb === Or ? void 0 : bb
    }

    function hr(bb) {
      var Lb, Qb, Yb, Vb, Hb, rb, fb;
      switch (bb.what) {
        case wb.qd.FlyingText: {
          let Lb;
          try {
            Lb = JSON.parse(bb.contentJson)
          } catch (mb) {
            return void console.warn(`${Er} a replay's flying text isn't JSON`, mb)
          }
          Sb.i.YF("forceFlyingMiddleMessage", {
            content: Lb,
            uY: bb.uY,
            angle: bb.angle,
            cY: bb.cY
          });
          break
        }
        case wb.qd.PlayerKilled:
          (0, Ir.e)({
            kind: "killed",
            body: {
              deadEId: null !== (Lb = Br(bb.dead)) && void 0 !== Lb ? Lb : "",
              killerEId: Br(bb.killer),
              withItem: null !== (Qb = bb.withItem) && void 0 !== Qb ? Qb : "",
              killstreak: bb.killstreak
            }
          });
          break;
        case wb.qd.Killfeed:
          (0, Ir.e)({
            kind: "custom",
            body: {
              killer: {
                eId: Br(bb.killerId),
                name: null !== (Yb = bb.killerName) && void 0 !== Yb ? Yb : void 0,
                colour: null !== (Vb = bb.killerColour) && void 0 !== Vb ? Vb : void 0
              },
              victim: {
                eId: Br(bb.victimId),
                name: null !== (Hb = bb.victimName) && void 0 !== Hb ? Hb : void 0,
                colour: null !== (rb = bb.victimColour) && void 0 !== rb ? rb : void 0
              },
              withItem: null !== (fb = bb.withItem) && void 0 !== fb ? fb : ""
            }
          })
      }
    }
    const tr = "[bloxd-wasm-client]";

    function Cr(bb) {
      if (void 0 === bb || null === bb || "" === bb) return null;
      const Lb = Number(bb);
      return Number.isInteger(Lb) && Lb > LH && Lb <= 2147483647 ? Lb : null
    }

    function qr(bb) {
      return {
        id: Cr(bb.eId),
        name: "string" === typeof bb.name ? bb.name : null,
        colour: "string" === typeof bb.colour ? bb.colour : null
      }
    }

    function ur(bb) {
      const Lb = (0, FH.l)(wY.$b.PlayerKilled, (Lb => {
          var Qb, Yb;
          const Vb = (0, AH.j)(Lb);
          if (!(0, AH.e)(Vb)) return;
          const {
            deadEId: Hb,
            killerEId: Sb,
            withItem: rb,
            killstreak: fb
          } = Vb;
          bb.recordPlayerKilled(null !== (Qb = Cr(Hb)) && void 0 !== Qb ? Qb : LH, null !== (Yb = Cr(Sb)) && void 0 !== Yb ? Yb : LH, "number" === typeof fb ? fb : 0, "string" === typeof rb ? rb : "")
        })),
        Qb = (0, FH.l)(wY.$b.CustomKillfeed, (Lb => {
          const Qb = (0, AH.j)(Lb);
          if (!(0, AH.e)(Qb) || !(0, AH.e)(Qb.killer) || !(0, AH.e)(Qb.victim)) return;
          const {
            killer: Yb,
            victim: Vb,
            withItem: Hb
          } = Qb;
          bb.recordKillfeed(qr(Yb), qr(Vb), "string" === typeof Hb ? Hb : null)
        }));
      return () => {
        Lb(), Qb()
      }
    }

    function cr(bb) {
      let Lb = null;
      const Qb = () => {
        const {
          enableClipping: Qb,
          clipDurationSeconds: Vb
        } = Yb.c.get("clientEscMenuOptions"), Hb = `${Qb}:${Vb}`;
        Hb !== Lb && (Lb = Hb, bb.recorder.setPrefs(Qb, Vb))
      };
      return Qb(), (0, Sb.j)("appManagerUpdated|clientEscMenuOptions", Qb)
    }
    const yr = "replayModule",
      Wr = "recorderModule",
      Dr = 64 << 20;

    function Ur(bb, Lb, Qb) {
      return function() {
        return bb.isStopped ? Qb : Lb(...arguments)
      }
    }
    const Zr = {
      open: () => Promise.reject(new Error(WV.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function nr() {
      return Qb.e(85).then((() => Qb(68051)))
    }

    function vr(bb) {
      (0, WV.h)({
        text: bb,
        type: "Error"
      })
    }
    class Rr {
      constructor(bb) {
        this.deps = bb, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Lb,
          api: Yb,
          core: Vb
        } = bb, Hb = () => bb.memory().buffer, Sb = () => Lb.isStopped ? null : Lb.rings.cmd, rb = Ur(Lb, ((bb, Lb) => Vb.Bfb(bb, Lb)), 0), fb = () => Vb.Ufb();
        let mb = null;
        this.replay = new zr({
          core: {
            yfb: Ur(Lb, (bb => Vb.yfb(bb)), -1),
            Bfb: rb,
            Ufb: fb,
            cfb: Ur(Lb, (bb => {
              Vb.cfb(bb)
            }), void 0)
          },
          coreBuffer: Hb,
          load: async () => (mb = await Qb.e(86).then((() => Qb(68059))), mb.loadReplayModule()),
          unload: () => {
            var bb;
            null === (bb = mb) || void 0 === bb || bb.unloadReplayModule()
          },
          markTrapped: bb => mb ? mb.markReplayTrapped(bb) : new Error(String(bb)),
          staleOr: (Lb, Qb, Yb) => bb.staleOr(yr, Lb, Qb, Yb),
          crash: Lb => {
            bb.reportFault(yr, Lb)
          }
        });
        let Ab = null;
        this.recorder = new KS({
          core: {
            hfb: Ur(Lb, (bb => Vb.hfb(bb)), 0),
            tfb: Ur(Lb, (bb => Vb.tfb(bb)), 0),
            Bfb: rb,
            Ufb: fb
          },
          coreCommand: (bb, Lb) => {
            var Qb, Yb;
            return null !== (Qb = null === (Yb = Sb()) || void 0 === Yb ? void 0 : Yb.writeCmd(bb, 0, Lb)) && void 0 !== Qb && Qb
          },
          coreBuffer: Hb,
          load: async () => (Ab = await nr(), Ab.loadRecorderModule()),
          prefetch: () => {
            nr().then((bb => bb.prefetchRecorderModule())).catch((bb => {
              console.warn(`${tr} the recorder module didn't prefetch, so a save loads it:`, bb)
            }))
          },
          unload: () => {
            var bb;
            null === (bb = Ab) || void 0 === bb || bb.unloadRecorderModule()
          },
          markTrapped: bb => Ab ? Ab.markRecorderTrapped(bb) : new Error(String(bb)),
          memoryBytes: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = Ab) || void 0 === Lb ? void 0 : Lb.recorderMemoryBytes()) && void 0 !== bb ? bb : 0
          },
          staleOr: (Lb, Qb) => bb.staleOr(Wr, Lb, Qb),
          crash: Lb => {
            bb.reportFault(Wr, Lb)
          },
          allowed: () => !0 === bb.options.get("canRecordReplays"),
          failed: bb => {
            this.runtime.recorder.stopped(), vr(bb)
          },
          events: (bb, Lb) => {
            this.runtime.recorderEvents(bb, Lb)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: vr,
          unixNow: () => Date.now()
        });
        const Fb = new bH({
          core: {
            mmb: Ur(Lb, (bb => Vb.mmb(bb)), 0),
            qfb: Ur(Lb, (() => {
              Vb.qfb()
            }), void 0),
            Si: Ur(Lb, (() => Vb.Si()), 0),
            Wfb: Ur(Lb, (() => Vb.Wfb()), 0)
          },
          buffer: Hb,
          apiView: () => Yb.apiView,
          cmd: Sb,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Yr({
          api: Yb,
          cmd: Sb,
          loadHook: Qr,
          onError: bb => {
            console.warn(`${tr} the recorded game's replay hooks:`, bb)
          }
        });
        const wb = new mH({
          client: Fb,
          buffer: Hb,
          setHoldDraws: bb => {
            Lb.setHoldDraws(bb)
          },
          notify: WV.h,
          onRecorderState: () => {
            var bb;
            null === (bb = (0, UV.d)()) || void 0 === bb || bb.recorderChanged()
          },
          onViewerChange: () => {
            var bb;
            null === (bb = (0, UV.d)()) || void 0 === bb || bb.viewerChanged()
          },
          onReplayOption: Lb => {
            ! function(bb, Lb) {
              var Qb, Yb;
              const Vb = wY.rb[Lb.key];
              if (void 0 === Vb) return;
              let Hb = null !== (Qb = Lb.value) && void 0 !== Qb ? Qb : JSON.parse(JSON.stringify(null !== (Yb = jr.e[Vb]) && void 0 !== Yb ? Yb : null));
              if (null !== Lb.value && Lb.key < wY.Mb.Environment && "string" === typeof Hb) try {
                Hb = JSON.parse(Hb)
              } catch (Sb) {
                return void console.warn(`${Er} a replay's ${Vb} isn't JSON`, Sb)
              }
              bb.applyNewClientOptions({
                [Vb]: Hb
              })
            }(bb.options, Lb)
          },
          onReplayUiEvent: hr,
          onReplayOpened: Lb => {
            this.entityHooks.opened((0, eb.dc)(Lb)), bb.replayShaderPack(Lb)
          },
          meshPending: () => {
            var bb, Qb;
            return null !== (bb = null === (Qb = Lb.lastHeader) || void 0 === Qb ? void 0 : Qb.renderPending) && void 0 !== bb ? bb : 0
          },
          viewerOpen: DV.e,
          download: bb => {
            (0, cV.j)(bb)
          },
          canDownload: cV.i
        });
        this.runtime = wb, Yb.replay = wb.sink, (0, UV.l)(wb);
        const Xb = new GH({
          live: () => {
            var bb;
            return !Lb.isStopped && !0 === (null === (bb = wb.currentViewer) || void 0 === bb ? void 0 : bb.inPlayback)
          },
          cmd: Sb,
          dragScale: zH
        });
        this.freecam = Xb, (0, UV.i)(Xb), this.recordedOptions = function(bb, Lb) {
          const Qb = wY.rb,
            Yb = Qb.map(((Qb, Yb) => Lb.subscribe(Qb, (Lb => {
              bb.setOption(Yb, Lb)
            }))));
          return {
            sendAll() {
              bb.setAllOptions(Qb.map((bb => Lb.get(bb))))
            },
            stop() {
              for (const bb of Yb) bb()
            }
          }
        }(wb.recorder, bb.options), this.stops = [(0, xY.k)((bb => {
          Xb.flush();
          try {
            this.replay.beforeFrame(bb)
          } catch (Lb) {
            this.deps.reportFault("replayFrame", Lb)
          }
        })), (0, xY.A)(((bb, Lb) => {
          try {
            this.recorder.afterFrame(), Lb && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Qb) {
            this.deps.reportFault("recorderFrame", Qb)
          }
          try {
            wb.afterFrame(bb)
          } catch (Qb) {
            this.deps.reportFault("replayRuntime", Qb)
          }
        })), cr(wb), () => {
          this.recordedOptions.stop()
        }, ur(wb.recorder), (0, wH.k)((bb => {
          let {
            action: Lb,
            down: Qb
          } = bb;
          var Yb;
          Qb && (null === (Yb = (0, UV.d)()) || void 0 === Yb || Yb.keyDown(Lb))
        }))];
        const Gb = () => {
          const bb = wb.currentViewer;
          return !0 === (null === bb || void 0 === bb ? void 0 : bb.isOpen) ? bb : null
        };
        (0, yV.e)({
          open: (bb, Lb) => this.open(bb, Lb),
          replayKey: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = Gb()) || void 0 === Lb ? void 0 : Lb.id) && void 0 !== bb ? bb : null
          },
          maxBytes: Dr,
          saveRefusal: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = Gb()) || void 0 === Lb ? void 0 : Lb.saveRefusal) && void 0 !== bb ? bb : null
          },
          encode: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = Gb()) || void 0 === Lb ? void 0 : Lb.save()) && void 0 !== bb ? bb : Promise.resolve(null)
          },
          fileHandle: () => {
            var bb, Lb;
            return null !== (bb = null === (Lb = wb.currentViewer) || void 0 === Lb ? void 0 : Lb.fileHandle) && void 0 !== bb ? bb : null
          },
          markSaved: (bb, Lb) => {
            var Qb;
            null === (Qb = wb.currentViewer) || void 0 === Qb || Qb.markSaved(bb, Lb)
          }
        })
      }
      netEvent(bb) {
        if ("connection" === bb.type)
          if (bb.phase === wb.A.Activated) {
            this.activeConn = bb.conn;
            const Lb = this.deps.sessionInfo(bb.conn);
            null !== Lb && (this.runtime.activated({
              lobbyType: (0, Kb.p)(Lb.lobbyName),
              gameNameWithVariation: Lb.gameNameWithVariation,
              lobbyName: Lb.lobbyName
            }), this.recordedOptions.sendAll())
          } else bb.phase !== wb.A.Left && bb.phase !== wb.A.Closed || bb.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const bb of this.stops) bb();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, UV.g)() === this.runtime && (0, UV.l)(null), (0, UV.e)() === this.freecam && (0, UV.i)(null), (0, yV.e)(Zr), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(bb, Lb) {
        const {
          running: Qb
        } = this.deps;
        if (Qb.isStopped) throw new Error(WV.e.coreStopped.text);
        if (bb.byteLength > Dr) throw new Error(WV.e.cantOpen.text);
        let Yb;
        try {
          Yb = await async function(bb) {
            const Lb = await bb.loadViewer();
            return Lb.inPlayback || (0, xY.K)().leaveGame(null), Lb
          }(this.runtime)
        } catch (Vb) {
          throw console.warn(`${tr} the replay viewer didn't load`, Vb), new Error(WV.e.viewerLoadFailed.text)
        }
        if (Qb.isStopped) throw new Error(WV.e.coreStopped.text);
        await Yb.open(bb, Lb)
      }
    }
    var dr = Qb(39195),
      bf = Qb(39291),
      Lf = Qb(44938),
      Qf = Qb(44965),
      Yf = Qb(2979);
    const Vf = [1e3, 3e3, 9e3];
    class Hf {
      constructor(bb) {
        this.host = bb, this.sets = new Map, this.table = [], this.generation = 0, this.lG = !1
      }
      onEvent(bb) {
        const Lb = function(bb) {
          if (bb.byteLength !== wb.xd) return null;
          const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
          return {
            want: Lb.getUint16(0, !0),
            release: Lb.getUint16(2, !0)
          }
        }(bb);
        Lb && !this.lG && (Lb.release !== wb.Bd && this.release(Lb.release), Lb.want !== wb.Bd && this.want(Lb.want))
      }
      reset(bb) {
        if (!this.lG) {
          for (const [bb, Lb] of this.sets) "ready" === Lb.state && this.releaseAll(Lb.distinct), this.sets.delete(bb);
          this.table = bb, this.generation++
        }
      }
      dispose() {
        if (this.lG) return;
        this.lG = !0, this.generation++, this.table = [];
        const bb = [...this.sets.values()];
        this.sets.clear();
        let Lb = null;
        for (const Yb of bb)
          for (const bb of "ready" === Yb.state ? Yb.distinct : []) try {
            this.host.Wrb(bb)
          } catch (Qb) {
            Lb ??= {
              error: Qb
            }
          }
        if (Lb) throw Lb.error
      }
      isReady(bb) {
        var Lb;
        return "ready" === (null === (Lb = this.sets.get(bb)) || void 0 === Lb ? void 0 : Lb.state)
      }
      want(bb) {
        const Lb = this.sets.get(bb);
        if ("loading" === (null === Lb || void 0 === Lb ? void 0 : Lb.state)) return Lb.wanted = !0, void this.capAnswer(bb, Lb);
        if ("ready" === (null === Lb || void 0 === Lb ? void 0 : Lb.state)) return void this.host.sendReady(rf(bb, Lb.images, Lb.size));
        const Qb = this.table[bb];
        if (!Qb || 1 !== Qb.urls.length && Qb.urls.length !== wY.Xb.CubeFaces) return this.host.sendReady(ff(bb)), void this.host.onLoadFailed(bb, "", new Error(`no image set ${bb}`));
        const Yb = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(bb, Yb), this.load(bb, Qb, Yb, this.generation, 0), this.capAnswer(bb, Yb)
      }
      capAnswer(bb, Lb) {
        this.host.wait(4e3, (() => {
          this.sets.get(bb) === Lb && Lb.wanted && this.host.sendReady(ff(bb))
        }))
      }
      load(bb, Lb, Qb, Yb, Vb) {
        const Hb = [...new Set(Lb.urls)];
        Promise.allSettled(Hb.map((bb => this.host.loadImage(bb, Lb.orientation)))).then((Sb => {
          const rb = Sb.flatMap((bb => "fulfilled" === bb.status ? [bb.value] : [])),
            fb = Yb === this.generation && this.sets.get(bb) === Qb,
            mb = Sb.findIndex((bb => "rejected" === bb.status));
          if (!fb || !Qb.wanted) return this.lG ? void this.releaseAfterDispose(rb.map(Sf)) : (this.releaseAll(rb.map(Sf)), void(fb && this.sets.delete(bb)));
          mb < 0 ? this.loaded(bb, Lb, Hb, rb) : (this.releaseAll(rb.map(Sf)), this.host.sendReady(ff(bb)), Vb < Vf.length ? this.host.wait(Vf[Vb], (() => {
            Yb === this.generation && this.sets.get(bb) === Qb && (Qb.wanted ? this.load(bb, Lb, Qb, Yb, Vb + 1) : this.sets.delete(bb))
          })) : (this.sets.delete(bb), this.host.onLoadFailed(bb, Hb[mb], Sb[mb].reason)))
        }))
      }
      loaded(bb, Lb, Qb, Yb) {
        const [Vb] = Yb, Hb = [Vb.width, Vb.height], Sb = Yb.every((bb => bb.width === Hb[0] && bb.height === Hb[1])), rb = Lb.urls.length === wY.Xb.CubeFaces;
        if (!Sb || Hb[0] <= 0 || Hb[1] <= 0 || Hb[0] > 65535 || Hb[1] > 65535 || rb && Hb[0] !== Hb[1]) {
          this.releaseAll(Yb.map(Sf)), this.sets.delete(bb), this.host.sendReady(ff(bb));
          const Qb = Yb.map((bb => `${bb.width}x${bb.height}`));
          return void this.host.onLoadFailed(bb, Lb.urls[0], new Error(`set ${bb}'s images can't make its texture: ${Qb.join(", ")}`))
        }
        const fb = Lb.urls.map((bb => Yb[Qb.indexOf(bb)].id)),
          mb = Yb.map(Sf);
        this.sets.set(bb, {
          state: "ready",
          images: fb,
          distinct: mb,
          size: Hb
        }), this.host.sendReady(rf(bb, fb, Hb))
      }
      release(bb) {
        const Lb = this.sets.get(bb);
        "loading" === (null === Lb || void 0 === Lb ? void 0 : Lb.state) ? Lb.wanted = !1: "ready" === (null === Lb || void 0 === Lb ? void 0 : Lb.state) && (this.releaseAll(Lb.distinct), this.sets.delete(bb))
      }
      releaseAll(bb) {
        for (const Lb of bb) this.host.Wrb(Lb)
      }
      releaseAfterDispose(bb) {
        for (const Lb of bb) try {
          this.host.Wrb(Lb)
        } catch {}
      }
    }

    function Sf(bb) {
      return bb.id
    }

    function rf(bb, Lb, Qb) {
      const Yb = new Uint8Array(wY.Xb.SkyImagesReadyBytes),
        Vb = new DataView(Yb.buffer);
      return Vb.setUint16(0, bb, !0), Vb.setUint16(2, Lb.length, !0), Vb.setUint16(4, Qb[0], !0), Vb.setUint16(6, Qb[1], !0), Lb.slice(0, wY.Xb.CubeFaces).forEach(((bb, Lb) => {
        Vb.setUint32(8 + 4 * Lb, bb, !0)
      })), Yb
    }

    function ff(bb) {
      const Lb = new Uint8Array(wY.Xb.SkyImagesReadyBytes),
        Qb = new DataView(Lb.buffer);
      return Qb.setUint16(0, bb, !0), Qb.setUint16(2, wY.Xb.Failed, !0), Lb
    }
    let mf = Promise.resolve();
    async function Af(bb, Lb) {
      let Qb;
      try {
        Qb = await (0, Yf.G)(bb)
      } catch (Hb) {
        throw new Lf.d("fetch", bb, {
          cause: Hb
        })
      }
      const Yb = mf.then((() => async function(bb, Lb) {
        const Qb = new Blob([bb.slice()]);
        let Yb = await createImageBitmap(Qb, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Lb
        });
        const Vb = 1024 / Math.max(Yb.width, Yb.height);
        if (Vb < 1) {
          const bb = Yb;
          try {
            Yb = await createImageBitmap(bb, {
              resizeWidth: Math.max(1, Math.round(bb.width * Vb)),
              resizeHeight: Math.max(1, Math.round(bb.height * Vb)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            bb.close()
          }
        }
        return Yb
      }(Qb, Lb)));
      let Vb;
      mf = Yb.catch((() => {}));
      try {
        Vb = await Yb
      } catch (Hb) {
        throw new Lf.d("decode", bb, {
          cause: Hb
        })
      }
      return {
        id: (0, Lf.k)(Vb),
        width: Vb.width,
        height: Vb.height
      }
    }
    var Ff = Qb(2737),
      wf = Qb(36525),
      Xf = Qb(42909);
    const Gf = Ff.e.length,
      Tf = new Set([...Ff.e, "earth"]);

    function kf(bb) {
      const Lb = [],
        Qb = [],
        Yb = (bb, Yb) => {
          if ("custom" === Yb.type) {
            Qb.push({
              id: bb,
              kind: wY.Xb.KindCustom,
              set: Lb.length,
              earth: null
            });
            const Vb = [Yb.px, Yb.py, Yb.pz, Yb.nx, Yb.ny, Yb.nz];
            Lb.push({
              urls: (0, Xf.f)(Vb),
              orientation: "none"
            })
          } else Qb.push({
            id: bb,
            kind: wY.Xb.KindEarth,
            set: 0,
            earth: Yb
          })
        };
      Ff.e.forEach(((Lb, Qb) => {
        var Vb;
        Yb(Qb, null !== (Vb = af(bb[Lb])) && void 0 !== Vb ? Vb : wf.n[Lb])
      }));
      const Vb = af(bb.earth);
      "earth" === (null === Vb || void 0 === Vb ? void 0 : Vb.type) && Yb(Gf, Vb);
      const Hb = new TextEncoder,
        Sb = [],
        rb = [];
      for (const [Xb, Gb] of Object.entries(bb)) {
        const bb = Tf.has(Xb) ? null : af(Gb);
        if (null === bb) continue;
        const Lb = Hb.encode(Xb);
        Lb.length > 255 ? rb.push(`Ignoring texture pack skybox ${Xb}, whose name is over 255 bytes`) : Sb.length === wY.Xb.MaxAdded ? rb.push(`Ignoring texture pack skybox ${Xb}, past the ${wY.Xb.MaxAdded} skies a pack can add`) : (Sb.push(Lb), Yb(wY.Xb.AddedId, bb))
      }
      const fb = Lb.length;
      Lb.push({
        urls: wf.g.map((bb => wf.h + bb)),
        orientation: "none"
      }), Lb.push({
        urls: [wf.j],
        orientation: "flipY"
      }), Lb.push({
        urls: [wf.d],
        orientation: "flipY"
      });
      const mb = wY.Xb.SkyTableHeaderBytes + Qb.length * wY.Xb.SkyTableEntryBytes,
        Ab = new Uint8Array(mb + Sb.reduce(((bb, Lb) => bb + 1 + Lb.length), 0)),
        Fb = new DataView(Ab.buffer);
      Fb.setUint16(0, fb, !0), Fb.setUint16(2, fb + 1, !0), Fb.setUint16(4, fb + 2, !0), Fb.setUint16(6, Qb.length, !0), Qb.forEach(((bb, Lb) => {
        const Qb = wY.Xb.SkyTableHeaderBytes + Lb * wY.Xb.SkyTableEntryBytes;
        Fb.setUint16(Qb, bb.id, !0), Fb.setUint8(Qb + 2, bb.kind);
        const Yb = Qb + 4;
        bb.earth ? function(bb, Lb, Qb) {
          const Yb = bb;
          let Vb = 0,
            Hb = 0;
          for (const [Sb, rb] of lf) {
            const bb = Yb[Sb];
            "number" === typeof bb && Number.isFinite(bb) && (Lb.setFloat32(Qb + 4 * rb, bb, !0), Vb |= 1 << rb)
          }
          for (const [Sb, rb, fb] of Nf) {
            const bb = Yb[Sb];
            Array.isArray(bb) && 3 === bb.length && bb.every((bb => "number" === typeof bb && Number.isFinite(bb))) && (bb.forEach(((bb, Yb) => {
              Lb.setFloat32(Qb + fb + 4 * Yb, bb, !0)
            })), Vb |= rb)
          }
          sf.forEach(((bb, Hb) => {
            let [Sb, rb] = bb;
            const fb = Yb[Sb];
            "number" === typeof fb && Number.isFinite(fb) && (Lb.setFloat32(Qb + wY.t.CameraOffsetAt + 4 * Hb, fb, !0), Vb |= rb)
          }));
          for (const [Sb, rb] of xf) {
            const bb = Yb[Sb];
            null !== bb && void 0 !== bb && (Vb |= rb, bb && (Hb |= rb >>> 14))
          }
          Lb.setUint32(Qb + wY.t.PresentAt, Vb, !0), Lb.setUint8(Qb + wY.t.FlagsAt, Hb)
        }(bb.earth, Fb, Yb) : Fb.setUint16(Yb, bb.set, !0)
      }));
      let wb = mb;
      for (const Xb of Sb) Ab[wb] = Xb.length, Ab.set(Xb, wb + 1), wb += 1 + Xb.length;
      return {
        payload: Ab,
        sets: Lb,
        leftOut: rb
      }
    }

    function af(bb) {
      if ("object" !== typeof bb || null === bb) return null;
      const Lb = bb;
      if ("earth" === Lb.type) return bb;
      return "custom" === Lb.type && ["px", "py", "pz", "nx", "ny", "nz"].every((bb => {
        const Qb = Lb[bb];
        return "string" === typeof Qb && Qb.length > 0
      })) ? bb : null
    }
    const lf = [
        ["inclination", wY.t.Inclination],
        ["turbidity", wY.t.Turbidity],
        ["luminance", wY.t.Luminance],
        ["rayleigh", wY.t.Rayleigh],
        ["mieCoefficient", wY.t.MieCoefficient],
        ["mieDirectionalG", wY.t.MieDirectionalG],
        ["distance", wY.t.Distance],
        ["azimuth", wY.t.Azimuth]
      ],
      Nf = [
        ["sunPosition", wY.t.SunPosition, wY.t.SunPositionAt],
        ["up", wY.t.Up, wY.t.UpAt],
        ["vertexTint", wY.t.VertexTint, wY.t.VertexTintAt]
      ],
      sf = [
        ["xCameraOffset", wY.t.CameraOffsetX],
        ["yCameraOffset", wY.t.CameraOffsetY],
        ["zCameraOffset", wY.t.CameraOffsetZ]
      ],
      xf = [
        ["useSunPosition", wY.t.UseSunPosition],
        ["dithering", wY.t.Dithering],
        ["infiniteDistance", wY.t.InfiniteDistance]
      ];

    function zf(bb, Lb, Qb) {
      const Yb = new gf({
        writeCmd: bb,
        warn: Lb,
        followPack: Pf(Qb, Lb)
      });
      return Yb.start(), Yb
    }

    function Pf(bb, Lb) {
      return Qb => {
        let Yb = () => {};
        const Vb = bb((bb => {
          Yb(), Yb = () => {}, null !== bb ? Yb = bb.subscribe((bb => {
            Qb(function(bb, Lb, Qb) {
              if ("object" !== typeof bb || null === bb) return null;
              const Yb = bb.skyBoxes;
              if ("object" !== typeof Yb || null === Yb) return null;
              if ("player" === Lb) return Yb;
              return Object.fromEntries(Object.entries(Yb).filter((bb => {
                let [Lb, Yb] = bb;
                return !! function(bb) {
                  if ("object" !== typeof bb || null === bb) return !1;
                  return "earth" === bb.type || Object.entries(bb).every((bb => {
                    let [Lb, Qb] = bb;
                    return "type" === Lb || ("" === (Yb = Qb) || null !== function(bb) {
                      var Lb, Qb, Yb;
                      return "string" !== typeof bb ? null : null !== (Lb = null === (Qb = Jf.exec(bb)) || void 0 === Qb || null === (Yb = Qb.groups) || void 0 === Yb ? void 0 : Yb.base64) && void 0 !== Lb ? Lb : null
                    }(Yb));
                    var Yb
                  }))
                }(Yb) || (Qb(`Ignoring texture pack skybox ${Lb}, whose faces are not all data URLs`, null), !1)
              })))
            }(bb.pack, null === bb.gameSource ? "player" : "customGame", Lb))
          })) : Qb(null)
        }));
        return () => {
          Vb(), Yb()
        }
      }
    }
    class gf {
      constructor(bb) {
        var Lb, Qb, Yb;
        this.host = bb, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.lG = !1, this.wait = null !== (Lb = bb.wait) && void 0 !== Lb ? Lb : (bb, Lb) => {
          setTimeout(Lb, bb)
        }, this.loader = new Hf({
          loadImage: null !== (Qb = bb.loadImage) && void 0 !== Qb ? Qb : Af,
          Wrb: null !== (Yb = bb.Wrb) && void 0 !== Yb ? Yb : Lf.r,
          sendReady: bb => {
            this.queue.push({
              kind: wY.Xb.SkyImagesReady,
              payload: bb
            })
          },
          onLoadFailed: (Lb, Qb, Yb) => {
            bb.warn(`sky image set ${Lb} (${Qb}) didn't load: the last sky stays`, Yb)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Qf.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((bb => {
          this.write(null !== bb && void 0 !== bb ? bb : {})
        }))
      }
      onEvent(bb) {
        this.loader.onEvent(bb)
      }
      drain() {
        if (0 === this.queue.length) return;
        let bb = 0;
        for (; bb < this.queue.length && this.host.writeCmd(this.queue[bb].kind, 0, this.queue[bb].payload);) bb++;
        bb > 0 && this.queue.splice(0, bb)
      }
      dispose() {
        this.lG = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(bb) {
        if (this.lG) return;
        const Lb = kf(bb);
        if (!(this.written && (Qb = this.written, Yb = Lb, Qb.payload.length === Yb.payload.length && Qb.payload.every(((bb, Lb) => bb === Yb.payload[Lb])) && Qb.sets.length === Yb.sets.length && Qb.sets.every(((bb, Lb) => {
            const Qb = Yb.sets[Lb];
            return bb.orientation === Qb.orientation && bb.urls.length === Qb.urls.length && bb.urls.every(((bb, Lb) => bb === Qb.urls[Lb]))
          }))))) {
          var Qb, Yb;
          for (const bb of Lb.leftOut) this.host.warn(bb, null);
          this.written = Lb, this.loader.reset(Lb.sets), this.queue = this.queue.filter((bb => bb.kind !== wY.Xb.SkyImagesReady)), this.queue.push({
            kind: wY.Xb.SkyTable,
            payload: Lb.payload
          })
        }
      }
    }
    const Jf = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var ef = Qb(3500),
      Kf = Qb(3493),
      pf = Qb(975),
      Mf = Qb(877),
      of = Qb(4904),
      jf = Qb(4914),
      If = Qb(950),
      Ef = Qb(954),
      Of = Qb(4983),
      Bf = Qb(5019),
      hf = Qb(5030),
      tf = Qb(5134),
      Cf = Qb(787),
      qf = Qb(5125),
      uf = Qb(5120),
      yf = Qb(1014),
      Wf = Qb(4848),
      Df = Qb(39573),
      Uf = Qb(1682);
    class Zf {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, FH.l)(hY.K, (bb => {
          this.onReply((0, AH.g)(hY.K, bb), performance.now())
        }))
      }
      onFrame(bb, Lb) {
        null === this.id ? this.id = bb : bb !== this.id && (this.id = bb, this.sentMs = document.hidden ? null : Lb)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(bb, Lb) {
        bb === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Lb - this.sentMs), (0, Uf.i)(this.roundTripMs, Lb), this.sentMs = null)
      }
      take() {
        const bb = this.roundTripMs;
        return this.roundTripMs = null, bb
      }
      stop() {
        this.stopReplies()
      }
    }
    class nf {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(bb, Lb, Qb, Yb) {
        const Vb = bb - this.sampled >>> 0,
          Hb = Lb - this.timed >>> 0,
          Sb = Qb - this.frameUs >>> 0,
          rb = this.primed;
        return this.sampled = bb, this.timed = Lb, this.frameUs = Qb, this.primed = !0, !(!rb || Vb > 64 || Hb > 64) && (Yb && Sb <= 1e6 * Hb && (this.windowTimed += Hb, this.windowUs += Sb), Yb && Vb > 0)
      }
      reset() {}
      snapshotAndReset() {
        const bb = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: bb,
          submitToDoneMs: null
        }
      }
    }
    const vf = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class Rf {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(bb, Lb) {
        const Qb = Math.min(4096, this.count + Lb);
        this.samples.fill(bb, this.count, Qb), this.count = Qb
      }
      clear() {
        this.count = 0
      }
      take() {
        const bb = this.count;
        if (this.count = 0, bb < 30) return vf;
        const Lb = this.samples.subarray(0, bb).sort(),
          Qb = Qb => Lb[Math.min(bb - 1, Math.floor(Qb * bb))];
        return {
          lagP50Ms: Qb(.5),
          lagP90Ms: Qb(.9)
        }
      }
    }
    class df {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Rf
      }
      onFrame(bb, Lb) {
        const Qb = bb.headerWord(wY.I.Pacing),
          Yb = bb.headerWord(wY.I.PacingLagUs),
          Vb = (Qb >>> wY.cb.LagsShift) - (this.word >>> wY.cb.LagsShift) & wY.cb.CountMask,
          Hb = Vb > 0 ? (Yb - this.lagUs >>> 0) / Vb / 1e3 : 0,
          Sb = this.primed && Vb <= 64 && Hb <= 6e4;
        this.word = Qb, this.lagUs = Yb, this.primed = !0, Sb && Lb && Vb > 0 && 0 !== (Qb & wY.cb.Defaulted) && this.lags.add(Hb, Vb)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(bb) {
        return bb ? this.lags.take() : (this.lags.clear(), vf)
      }
    }
    var bm = Qb(4971),
      Lm = Qb(36721),
      Qm = Qb(4991),
      Ym = Qb(44892),
      Vm = Qb(36714),
      Hm = Qb(4916),
      Sm = Qb(4994);
    const rm = {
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

    function fm(bb) {
      return new mm(bb)
    }
    class mm {
      constructor(bb) {
        this.shell = bb, this.tracker = new jf.e, this.gpu = new nf, this.pacing = new df, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Zf, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new bm.b(this.tracker, ((bb, Lb, Qb, Yb) => {
          this.shell.mainStalled(bb, Lb, Qb, Yb)
        }), (bb => this.shell.RD(bb))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Lm.e)(bb.backend, bb.canvas, bb.adapterVendor), this.tracker.start((() => !bb.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, Hm.e)("wasm", (() => {
          const {
            n: Lb,
            sampleCount: Qb
          } = (0, Ym.e)();
          return `${bb.backend}, quality steps aim at up to ${Sm.d.target.maxFps} fps, pixel n ${Lb}, msaa ${Qb}`
        }), (Lb => {
          Lb.setLoadCounts(bb.readLoadCounts), this.frameDebug = Lb
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(bb) {
        var Lb;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(bb), null === (Lb = this.frameDebug) || void 0 === Lb || Lb.animationFrame()
      }
      sendsWent(bb, Lb, Qb) {
        this.ping.onFrame(bb.headerWord(wY.I.PingSent), Lb), this.sendsStartMs = Lb, this.sendsEndMs = Qb
      }
      frameRan(bb, Lb, Qb, Yb) {
        var Vb;
        this.ping.onFrame(bb.headerWord(wY.I.PingSent), Qb);
        const Hb = this.tracker;
        this.pacing.onFrame(bb, Hb.isSampling());
        const Sb = bb.headerWord(wY.I.TickUs) / 1e3 + (0, xY.N)();
        var rb;
        (Hb.PJ(Sb), null === (Vb = this.frameDebug) || void 0 === Vb || Vb.wasmFrame(bb, Lb, Qb, Yb, Hb.isSampling(), Sb), null !== this.game) && (null === (rb = this.frameDebug) || void 0 === rb || rb.inGame());
        const fb = this.sendsStartMs >= Lb ? this.sendsEndMs - this.sendsStartMs : 0,
          mb = Math.max(0, Qb - Lb - Sb - fb);
        if ("drawn" !== Yb) return void("paced" === Yb ? (this.pacedCpuMs += mb, this.mainStall.paced()) : "skipped" === Yb && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Lb), Hb.onFrameStart(Lb);
        this.gpu.onFrame(bb.headerWord(wY.I.GpuSampled), bb.headerWord(wY.I.GpuTimed), bb.headerWord(wY.I.GpuFrameUs), Hb.isSampling()) && Hb.onGpuSampleStarted(), Hb.onFrameCpu(mb + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Lb)
      }
      framePaced() {
        var bb;
        this.mainStall.paced(), null === (bb = this.frameDebug) || void 0 === bb || bb.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const bb of this.timers) clearInterval(bb);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const bb = this.shell.joinedGame();
        if (bb !== this.game) {
          const Qb = null === this.game;
          var Lb;
          if (this.game = bb, null !== bb) null === (Lb = this.frameDebug) || void 0 === Lb || Lb.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Qb ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== bb
      }
      countFpsFrame(bb) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = bb
        }
        this.fpsFrames++;
        const Lb = bb - this.fpsSpanStartMs;
        if (!(Lb < hf.e)) {
          if (!document.hidden) {
            const Qb = 1e3 * this.fpsFrames / Lb;
            this.firstSpanFps ??= Qb, this.initialFps = this.firstSpanFps, this.fpsOverTime = Qb, (0, Uf.h)(Qb, bb)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = bb
        }
      }
      flush() {
        const bb = this.followGame(),
          {
            cpuFrameMs: Lb,
            refreshHz: Qb,
            cpuBottleneck: Vb,
            frameIntervalCv: Hb,
            ...Sb
          } = this.tracker.snapshotAndReset(),
          rb = this.shell.inGame(),
          fb = rb && this.inGameAtLastFlush,
          mb = fb ? Sb : (0, of.f)(Sb),
          Ab = this.pacing.snapshotAndReset(fb);
        if (this.inGameAtLastFlush = rb, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !bb || !this.shell.canSend()) return;
        const Fb = performance.now(),
          Xb = (0, Bf.w)((0, Bf.t)(Fb), this.unsentPage),
          Tb = function(bb, Lb, Qb, Vb, Hb, Sb, rb, fb) {
            var mb, Ab, Fb, wb, Xb;
            const Gb = {},
              {
                canvas: Tb
              } = bb,
              kb = (0, Of.h)({
                refreshHz: Lb.refreshHz,
                msaa: bb.msaa(),
                autoMsaaOff: (0, Vm.b)()
              });
            for (const ib of (0, Kf.d)()) {
              const ab = ib.name;
              let lb;
              if ((0, pf.fb)(ab)) lb = (0, Bf.c)(ab);
              else if ((0, Bf.h)(ab)) lb = fb[ab];
              else if ((0, Of.k)(ab)) lb = kb[ab];
              else switch (ab) {
                case "fps":
                  lb = Vb;
                  break;
                case "zr":
                  lb = Hb;
                  break;
                case "Kr":
                  lb = (0, Qm.z)((0, Ym.e)().n);
                  break;
                case "pr":
                  lb = Math.max(Tb.width, Tb.height);
                  break;
                case "Mr":
                  lb = Math.min(Tb.width, Tb.height);
                  break;
                case "jr":
                  lb = navigator.hardwareConcurrency || null;
                  break;
                case "Ir":
                  lb = (0, aH.getWebGpuSupported)();
                  break;
                case "Er":
                  lb = null === bb.fallbackReason ? null : rm[bb.fallbackReason];
                  break;
                case "Br":
                  lb = Lb.cpuFrameMs;
                  break;
                case "hr":
                  lb = Lb.refreshHz;
                  break;
                case "tr":
                  lb = Lb.cpuBottleneck;
                  break;
                case "Cr":
                  lb = Lb.frameIntervalCv;
                  break;
                case "qr":
                  lb = Lb.frameMs;
                  break;
                case "ur":
                  lb = Lb.tickMs;
                  break;
                case "Zr":
                  lb = Lb.mainBusyShare;
                  break;
                case "nr":
                  lb = Lb.mainProbeDelayMs;
                  break;
                case "cr":
                  lb = Lb.longAnimationFramesPerMin;
                  break;
                case "yr":
                  lb = Lb.longAnimationFrameTimeShare;
                  break;
                case "Wr":
                  lb = Lb.longAnimationFrameScriptShare;
                  break;
                case "Dr":
                  lb = Lb.framesOver50msPerMin;
                  break;
                case "Ur":
                  lb = Lb.framesOver100msPerMin;
                  break;
                case "vr":
                  lb = Lb.gpuPassMs;
                  break;
                case "Rr":
                  lb = Lb.gpuSubmitToDoneMs;
                  break;
                case "dr":
                  lb = Qb.lagP50Ms;
                  break;
                case "bf":
                  lb = Qb.lagP90Ms;
                  break;
                case "wf":
                  lb = (0, ef.k)(Sb);
                  break;
                case "er":
                  lb = rb;
                  break;
                case "Lf":
                case "Qf":
                case "Yf":
                case "Vf":
                case "Hf":
                case "Sf":
                case "rf":
                case "ff":
                case "mf":
                case "Af":
                case "Ff":
                case "Xf":
                case "Gf":
                case "Tf":
                case "kf":
                  lb = null;
                  break;
                case "Ef":
                  lb = (0, aH.getPlatformType)();
                  break;
                case "Of":
                  lb = (0, aH.getGpuVendor)();
                  break;
                case "Bf":
                  lb = Df.d[bb.backend];
                  break;
                case "hf":
                  lb = (0, Cf.b)();
                  break;
                case "tf":
                  lb = (0, aH.getOperatingSystem)();
                  break;
                case "Cf":
                  lb = (0, aH.getTrafficSource)();
                  break;
                case "qf":
                  lb = null !== (mb = Yb.c.get("gameEntrySource")) && void 0 !== mb ? mb : Mf.i;
                  break;
                case "uf":
                  lb = null !== (Ab = Lb.frameLimiter) && void 0 !== Ab ? Ab : Mf.i;
                  break;
                case "yf":
                  lb = (0, If.h)();
                  break;
                case "Wf":
                  lb = null !== (Fb = (0, Ef.h)()) && void 0 !== Fb ? Fb : Mf.i;
                  break;
                case "Df":
                  lb = (0, If.d)(Tb.width, Tb.height);
                  break;
                case "Uf":
                  lb = (0, Kf.e)(-(new Date).getTimezoneOffset());
                  break;
                case "Lm":
                  lb = null !== (wb = bb.fallbackReason) && void 0 !== wb ? wb : Mf.i;
                  break;
                case "Vm":
                  lb = "ready";
                  break;
                case "Hm":
                  lb = (0, aH.getSoftwareRenderer)();
                  break;
                case "nf":
                  lb = (0, qf.b)();
                  break;
                case "vf":
                  lb = (0, uf.e)().replayState;
                  break;
                case "Rf":
                  lb = (0, uf.e)().replaySelection;
                  break;
                case "df":
                  lb = null !== bb.shaderPackReach() ? "true" : "false";
                  break;
                case "bm":
                  lb = Wf.shaderPackPage.presetLabel(null !== bb.shaderPackReach());
                  break;
                case "Sm":
                  lb = null !== (Xb = bb.shaderPackReach()) && void 0 !== Xb && Xb.sceneDepth ? "true" : "false";
                  break;
                case "rm": {
                  const Lb = bb.shaderPackReach();
                  lb = null !== Lb && void 0 !== Lb && Lb.sunShadow ? "all" : null !== Lb && void 0 !== Lb && Lb.airShadow ? "air" : "none";
                  break
                }
                case "fm":
                  lb = yf.K;
                  break;
                case "km":
                  lb = (0, Bf.i)();
                  break;
                case "im":
                  lb = tf.e;
                  break;
                case "Zf": {
                  const Lb = bb.jT();
                  lb = null === Lb ? Mf.i : String(Lb);
                  break
                }
                case "Qm":
                case "Ym":
                  lb = Mf.i;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${ab}`)
              }
              if (void 0 === lb) throw new Error(`Metric ${ab} has no value`);
              Gb[ab] = lb
            }
            return Gb
          }(this.shell, {
            cpuFrameMs: Lb,
            refreshHz: Qb,
            cpuBottleneck: Vb,
            frameIntervalCv: Hb,
            ...mb
          }, Ab, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), Xb);
        if (kb = this.shell.writeCmd, ib = wb.ud, ab = function(bb) {
            const Lb = (0, Cb.e)((0, wQ.i)(bb)),
              Qb = new Uint8Array(Gb.$d.BYTES + Lb.length);
            return new DataView(Qb.buffer).setUint16(0, wQ.e.AnalyticsUpdate, !0), Qb.set(Lb, Gb.$d.BYTES), Qb
          }(Tb), (0, AQ.b)(), !kb(Gb.l.Send, ib, ab)) return this.unsentPage = Xb, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var kb, ib, ab;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, ef.i), (0, Bf.p)(Tb, "wasm", Fb)
      }
    }
    var Am = Qb(43513);

    function Fm(bb, Lb, Qb) {
      const Yb = new Map;
      return (0, Am.b)(((bb, Qb, Yb) => Lb.wA(bb, Qb, Yb)), ((Lb, Qb, Vb) => {
        const Hb = `${Lb},${Qb},${Vb}`;
        return Yb.has(Hb) || Yb.set(Hb, (0, bQ.b)(bb, Lb, Qb, Vb)), Yb.get(Hb)
      }), Qb)
    }
    var wm = Qb(43518),
      Xm = Qb(44890);

    function Gm(bb) {
      const Lb = null !== bb && 0 !== (Gb.s.playerFlags(bb.api.apiView, 0) & Gb.Kd.CursorAim);
      Lb !== (0, Xm.m)() && (0, Xm.F)(Lb, null !== bb)
    }

    function Tm(bb) {
      return (0, BY.b)(hY.E, bb)
    }
    var km = Qb(45008);
    const im = new Hb.h((bb => Qb(54647)(`./${bb}/${bb}Client`)));
    let am = null,
      lm = null;
    async function Nm(bb) {
      am ??= Qb.e(36).then((() => Qb(42834))).then((bb => {
        lm = bb.createDefaultClientPlugins
      }), (bb => {
        throw am = null, bb
      })), await Promise.all([im.load(bb), am])
    }

    function sm(bb) {
      bb.load(new vL(TV, new aV))
    }
    let xm = !1;
    const zm = new WeakMap;

    function Pm(bb) {
      try {
        bb()
      } catch (Lb) {
        console.error("[bloxd-wasm-client] a session-end step failed", Lb)
      }
    }

    function gm(bb, Lb) {
      ! function() {
        var bb, Lb;
        FV.Howler.volume();
        const Qb = FV.Howler;
        null === (bb = Qb._autoResume) || void 0 === bb || bb.call(Qb), null === (Lb = Qb._autoSuspend) || void 0 === Lb || Lb.call(Qb)
      }();
      const Qb = new Nb(Lb.core, Lb.memory, Lb.audio);
      let Hb;
      try {
        Hb = new CV(Qb, Lb.options)
      } catch (wb) {
        return bb.crash(uV.D, wb), null
      }(0, fb.f)(qV(Qb, Hb));
      const Ab = new Rr({
        running: bb,
        api: Qb,
        core: Lb.core,
        memory: Lb.memory,
        staleOr: Lb.staleOr,
        reportFault: Lb.reportReplayFault,
        options: Lb.options,
        sessionInfo: Lb.sessionInfo,
        replayShaderPack: Lb.replayShaderPack
      });
      (0, xY.B)();
      const Fb = new VV({
        api: Qb,
        tables: Hb,
        sessionInfo: Lb.sessionInfo,
        gameFactory: bb => im.loadedFactory(bb),
        defaultPlugins: (bb, Lb, Qb, Yb) => {
          if (null === lm) throw new Error("The default plugins started before they loaded");
          return lm(bb, Lb, Qb, Yb)
        },
        serverOptions: Lb.options,
        onNetEvent: bb => {
          Ab.netEvent(bb), Lb.onNetEvent(bb)
        },
        playSound: (bb, Qb, Yb, Vb, Hb, Sb, rb) => Lb.audio.playGame(bb, Qb, Yb, Vb, Hb, Sb, rb),
        preloadSounds: bb => {
          Lb.audio.preload(uL(bb))
        },
        onSessionEnd: () => {
          Pm(Vb.p), Pm(gV), Pm((() => {
            Yb.c.set({
              openInGameMenuName: null
            })
          })), Pm((() => {
            Lb.audio.endSession()
          }))
        },
        beforeWrite: Lb.beforeWrite,
        beforeOp: Lb.beforeOp,
        cameraScreen: PV,
        showCameraFacing: JV,
        reportCameraFault: Lb.reportCameraFault,
        onEventOverflow: Lb.onEventOverflow,
        screenBandY: rb.j,
        replayEntities: Ab.entityHooks,
        hasPackModel: Lb.hasPackModel,
        connectionSuspended: Lb.connectionSuspended
      });
      return Fb.attach(bb), zm.set(Fb, Ab), fV(Fb.items, Lb.audio), Lb.audio.preload(uL(mV.d)),
        function(bb) {
          bb.setClientFreeCameraGrant("isDev", !1);
          const Lb = Lb => {
            bb.setClientFreeCameraGrant("hasDeveloperRank", Lb.playerHasRank("developer"))
          };
          (0, Sb.j)("userContextUpdated", Lb)
        }(Fb), xm || (xm = !0, (0, Sb.j)("appManagerUpdated|openInGameMenuName", (bb => {
          !bb && (0, mb.v)().includes(mb.e) && (0, mb.y)(mb.e)
        }))), Fb
    }

    function Jm(bb) {
      try {
        bb.closeGame()
      } finally {
        var Lb;
        null === (Lb = zm.get(bb)) || void 0 === Lb || Lb.stop(), zm.delete(bb)
      }
    }
  },
  44892: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => xb,
      e: () => wb,
      f: () => lb,
      j: () => sb,
      m: () => Nb,
      p: () => zb
    });
    var Yb = Qb(872),
      Vb = Qb(23),
      Hb = Qb(30),
      Sb = Qb(4991),
      rb = Qb(1589),
      fb = Qb(36714),
      mb = Qb(983),
      Ab = Qb(111),
      Fb = Qb(863);

    function wb() {
      var bb;
      const Lb = (0, Sb.J)(),
        Qb = function(bb, Lb) {
          return {
            sampleCount: bb.antiAliasing ? 4 : 1,
            n: (0, Sb.w)(bb.pixelScale, Lb),
            pixelated: (0, Sb.u)(bb.pixelSmoothing)
          }
        }(Vb.c.get("clientEscMenuOptions"), Lb);
      return Qb.sampleCount > 1 && (0, fb.b)() && (Qb.sampleCount = 1), Qb.n = null !== (bb = (0, fb.o)()) && void 0 !== bb ? bb : Qb.n, Yb.f.includes((0, Ab.getSoftwareRenderer)()) && (Qb.sampleCount = 1, Qb.n = Math.max(Qb.n, (0, Sb.w)(Fb.t.pixelScale, Lb))), Qb
    }
    let Xb = null,
      Gb = null;
    const Tb = new Set;
    let kb = null;

    function ib() {
      for (const bb of Tb) bb()
    }

    function ab() {
      if (null === Xb) {
        const bb = document.createElement("div");
        bb.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", bb.setAttribute("aria-hidden", "true"), document.body.append(bb), Gb = bb, Xb = new Sb.b(bb, ib)
      }
      return Xb
    }

    function lb(bb) {
      const Lb = (0, Sb.l)(),
        [Qb, Yb] = ab().size(Lb);
      return (0, Sb.h)(Qb, Yb, Lb, bb.n)
    }

    function Nb(bb) {
      var Lb, Qb, Yb, Vb;
      const Hb = (0, Sb.l)(),
        [fb, mb] = ab().size(Hb);
      if (fb <= 0 || mb <= 0) return null;
      const Ab = (0, Sb.h)(fb, mb, Hb, wb().n);
      return (0, Sb.f)(bb, Ab), bb.style.left = `${null!==(Lb=null===(Qb=kb)||void 0===Qb?void 0:Qb.rect.left)&&void 0!==Lb?Lb:0}px`, bb.style.top = `${null!==(Yb=null===(Vb=kb)||void 0===Vb?void 0:Vb.rect.top)&&void 0!==Yb?Yb:0}px`, (0, rb.rb)(bb.style, kb), Ab
    }

    function sb(bb) {
      kb = bb, ab(), (0, rb.jb)(Gb.style, bb, ""), ib()
    }

    function xb(bb, Lb) {
      bb.style.imageRendering = (0, Sb.N)(Lb.pixelated)
    }

    function zb(bb, Lb) {
      const Qb = (0, Hb.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          xb(bb, wb()), Lb()
        })),
        Yb = (0, fb.x)(Lb),
        Vb = (0, mb.n)(Lb);
      return ab(), Tb.add(Lb), () => {
        Qb(), Yb(), Vb(), Tb.delete(Lb)
      }
    }
  },
  44938: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      f: () => ab,
      h: () => fb,
      i: () => zb,
      k: () => xb,
      n: () => gb,
      r: () => Jb
    });
    var Yb = Qb(2979);
    const Vb = 8388608,
      Hb = 1e3,
      Sb = 3e4;
    class rb extends Error {
      constructor(bb, Lb, Qb) {
        super(`${"fetch"===bb?"fetching":"decoding"} ${Lb} failed`, Qb), this.stage = bb, this.source = Lb, this.name = "ShellImageError"
      }
    }
    async function fb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.G,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Ab(await mb(bb, Lb), "string" === typeof bb ? bb : null, Qb)
    }
    async function mb(bb, Lb) {
      if ("string" !== typeof bb) return bb;
      try {
        return await Lb(bb)
      } catch (Qb) {
        throw new rb("fetch", bb, {
          cause: Qb
        })
      }
    }
    async function Ab(bb, Lb, Qb) {
      try {
        const Lb = new Blob([bb.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Lb, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Qb
        })
      } catch (Yb) {
        throw new rb("decode", null !== Lb && void 0 !== Lb ? Lb : `${bb.byteLength} bytes`, {
          cause: Yb
        })
      }
    }
    let Fb = null;
    const wb = new Map;
    let Xb = 1;
    const Gb = new Map,
      Tb = new Map,
      kb = new Map;
    let ib = null;

    function ab(bb) {
      var Lb;
      if (Fb = bb, null !== bb) {
        null === (Lb = bb.qrb) || void 0 === Lb || Lb.call(bb, sb);
        for (const [Lb, Qb] of wb) lb(bb, Lb, Qb);
        wb.clear()
      }
    }

    function lb(bb, Lb, Qb) {
      Gb.has(Lb) && void 0 !== bb.yrb ? bb.yrb(Lb, Qb) : bb.urb(Lb, Qb)
    }

    function Nb(bb, Lb) {
      Fb ? lb(Fb, bb, Lb) : wb.set(bb, Lb)
    }

    function sb(bb) {
      const Lb = Gb.get(bb);
      void 0 === Lb || Lb.decoding || (Lb.decoding = !0, Ab(Lb.bytes, Lb.url, Lb.orientation).then((Qb => {
        Lb.decoding = !1, Gb.get(bb) === Lb ? (Lb.failures = 0, Nb(bb, Qb)) : Qb.close()
      }), (Qb => {
        Lb.decoding = !1, Lb.failures++, 1 === Lb.failures && console.warn(`shellImages: decoding image ${bb} again failed; trying again until it decodes`, Qb), setTimeout((() => {
          sb(bb)
        }), Math.min(Hb * 2 ** (Lb.failures - 1), Sb))
      })))
    }

    function xb(bb) {
      const Lb = Xb++;
      return Nb(Lb, bb), Lb
    }
    async function zb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb.G,
        Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Hb && "string" === typeof Lb && function() {
          if (null === ib) {
            if ("undefined" === typeof window) return !1;
            let bb = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === bb) try {
              bb = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            ib = "off" !== bb
          }
          return ib
        }()) {
        const Yb = function(bb, Lb, Qb, Yb) {
          const Vb = `${Qb} ${bb}`,
            Hb = Tb.get(Vb);
          if (void 0 === Hb) {
            const Hb = {
              key: Vb,
              holders: new Set([Yb]),
              loaded: Pb(bb, Lb, Qb, !0)
            };
            return Tb.set(Vb, Hb), Hb.loaded.then((bb => {
              kb.set(bb.id, Hb)
            }), (() => {
              Tb.get(Vb) === Hb && Tb.delete(Vb)
            })), Hb.loaded
          }
          if (Hb.holders.has(Yb)) return null;
          return Hb.holders.add(Yb), Hb.loaded.catch((() => Pb(bb, Lb, Qb, !0)))
        }(Lb, Qb, Vb, bb);
        if (null !== Yb) return Yb
      }
      return Pb(Lb, Qb, Vb, Hb)
    }
    async function Pb(bb, Lb, Qb, Yb) {
      const Hb = "string" === typeof bb ? bb : null,
        Sb = await mb(bb, Lb),
        rb = await Ab(Sb, Hb, Qb),
        {
          width: fb,
          height: Fb
        } = rb,
        wb = Xb++;
      return Yb && fb * Fb * 4 >= Vb && Gb.set(wb, {
        bytes: Sb.slice(),
        url: Hb,
        orientation: Qb,
        decoding: !1,
        failures: 0
      }), Nb(wb, rb), {
        id: wb,
        width: fb,
        height: Fb
      }
    }

    function gb(bb, Lb) {
      const Qb = kb.get(Lb);
      void 0 !== Qb && (!Qb.holders.delete(bb) || Qb.holders.size > 0) || eb(Lb)
    }

    function Jb(bb) {
      const Lb = kb.get(bb);
      void 0 !== Lb && Lb.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${bb} is shared: releaseHeldImage releases it once its last holder does`) : eb(bb)
    }

    function eb(bb) {
      var Lb;
      const Qb = kb.get(bb);
      void 0 !== Qb && (kb.delete(bb), Tb.get(Qb.key) === Qb && Tb.delete(Qb.key)), Gb.delete(bb);
      const Yb = wb.get(bb);
      if (Yb) return Yb.close(), void wb.delete(bb);
      null === (Lb = Fb) || void 0 === Lb || Lb.Wrb(bb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);