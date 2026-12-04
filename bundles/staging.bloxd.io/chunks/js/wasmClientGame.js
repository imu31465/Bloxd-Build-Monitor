export const id = 76;
export const ids = [76];
export const modules = {
  53983: (ss, Ms, qs) => {
    var Ps = {
      "./bedwars/bedwarsClient": [42378, 190, 185, 10],
      "./bridgeBattle/bridgeBattleClient": [42467, 11],
      "./buildAFactory2/buildAFactory2Client": [41533, 96, 93, 97, 94, 300, 12],
      "./carDash/carDashClient": [42474, 97, 13],
      "./classic/classicClient": [42479, 14],
      "./classic/smp2/smp2Client": [42481, 15],
      "./clutch/clutchClient": [42500, 16],
      "./containmentBreach/containmentBreachClient": [42504, 243, 17],
      "./cooking/cookingClient": [42619, 18],
      "./defusal/defusalClient": [42622, 19],
      "./frontline/frontlineClient": [42628, 96, 93, 97, 94, 20],
      "./goalRush/goalRushClient": [42657, 21],
      "./greenville/greenvilleClient": [42664, 181, 244, 22],
      "./hideseek/hideseekClient": [42710, 23],
      "./luckyBedwars/luckyBedwarsClient": [42714, 24],
      "./murderMystery/murderMysteryClient": [42722, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [42731, 26],
      "./oneBlock/oneBlockClient": [42740, 27],
      "./plots/plotsClient": [42755, 28],
      "./pvpCiv/pvpCivClient": [42816, 29],
      "./secretSanta/secretSantaClient": [42821, 305, 30],
      "./shooting/shootingClient": [42824, 31],
      "./skyIslands/skyIslandsClient": [42832, 32],
      "./skyblock/skyblockClient": [41573, 96, 293, 181, 274, 33],
      "./snowballForts/snowballFortsClient": [42840, 307, 34],
      "./tsunami/tsunamiClient": [42845, 35]
    };

    function as(ss) {
      if (!qs.o(Ps, ss)) return Promise.resolve().then((() => {
        var Ms = new Error("Cannot find module '" + ss + "'");
        throw Ms.code = "MODULE_NOT_FOUND", Ms
      }));
      var Ms = Ps[ss],
        as = Ms[0];
      return Promise.all(Ms.slice(1).map(qs.e)).then((() => qs(as)))
    }
    as.keys = () => Object.keys(Ps), as.id = 53983, ss.exports = as
  },
  39214: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      g: () => gs,
      i: () => Fs,
      l: () => vs,
      p: () => Gs
    });
    var Ps = qs(774),
      as = qs(2126),
      Ys = qs(6512);
    class bs {
      constructor(ss, Ms) {
        this.width = ss, this.capacity = Ms, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Ms)
      }
      push(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const qs = this.data,
          Ps = this.next * this.width;
        for (let as = 0; as < this.width; as++) qs[Ps + as] = ss[Ms + as];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const qs = [],
          Ps = (this.next - this.size + this.capacity) % this.capacity;
        for (let as = 0; as < this.size; as++) {
          const Ys = (Ps + as) % this.capacity * this.width;
          this.data[Ys + ss] >= Ms && qs.push(Array.from(this.data.subarray(Ys, Ys + this.width)))
        }
        return qs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const gs = 16,
      vs = {
        idle: 0,
        uz: 1,
        mC: 2,
        vN: 3,
        EJ: 4
      },
      Fs = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      zs = {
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
      Xs = 12e3,
      ds = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      os = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Bs = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Os = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      is = ["nowMs", "change", "count"];

    function Ds(ss) {
      return "js" === ss ? zs.jsClient : zs.wasmClient
    }
    class ts {
      constructor() {
        this.steps = new bs(gs, Xs), this.events = new bs(os.length, Xs), this.frames = new bs(Bs.length, Xs), this.cameraSets = new bs(Ys.f, 256), this.changes = new bs(is.length, 256)
      }
    }
    const Gs = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(os.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, Ms) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ds(ss)) : Ms && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(zs.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ts, null !== this.startedClient && this.changeAt(this.startedAtMs, Ds(this.startedClient), 1))
      }
      step(ss, Ms) {
        var qs;
        ss[Ms + 6] !== vs.EJ && (null === (qs = this.rings) || void 0 === qs || qs.steps.push(ss, Ms))
      }
      cameraSet(ss, Ms) {
        var qs;
        null === (qs = this.rings) || void 0 === qs || qs.cameraSets.push(ss, Ms)
      }
      mouseMove(ss, Ms) {
        const qs = this.rings;
        if (null === qs) return;
        const Ps = this.sample;
        Ps[0] = ss.timeStamp, Ps[1] = performance.now(), Ps[2] = ss.movementX, Ps[3] = ss.movementY, Ps[4] = Ms ? 1 : 0, qs.events.push(Ps)
      }
      frame(ss, Ms, qs, Ps) {
        const as = this.rings;
        if (null === as || Ps === Fs.none) return;
        const Ys = this.sample;
        Ys[0] = performance.now(), Ys[1] = ss, Ys[2] = Ms, Ys[3] = qs, Ys[4] = Ps, as.frames.push(Ys)
      }
      change(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, Ms)
      }
      changeAt(ss, Ms, qs) {
        const Ps = this.rings;
        if (null === Ps) return;
        const as = this.sample;
        as[0] = ss, as[1] = Ms, as[2] = qs, Ps.changes.push(as)
      }
      dumpText() {
        var ss, Ms;
        const qs = this.rings;
        return [`look records (${this.startedClient}): ${ds.join(",")}`, ...null !== (ss = null === qs || void 0 === qs ? void 0 : qs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${os.join(",")}`, ...null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.events.lines()) && void 0 !== Ms ? Ms : []].join("\n")
      }
      toJson(ss, Ms) {
        var qs;
        const as = ss - 6e4,
          Ys = this.rings,
          bs = function(ss, Ms) {
            var qs;
            let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ys = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.rows(Ps, as)) && void 0 !== qs ? qs : [];
            return {
              columns: Ms,
              fromMs: 0 === Ys.length ? null : Ys[0][Ps],
              rows: Ys
            }
          };
        return {
          version: Ps.b,
          client: null !== (qs = this.startedClient) && void 0 !== qs ? qs : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: ss,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          Fi: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Ms,
          outcomes: vs,
          frameKinds: Fs,
          changes: zs,
          lookSteps: bs(null === Ys || void 0 === Ys ? void 0 : Ys.steps, ds),
          mouseMoves: bs(null === Ys || void 0 === Ys ? void 0 : Ys.events, os, 1),
          frames: bs(null === Ys || void 0 === Ys ? void 0 : Ys.frames, Bs),
          cameraSets: bs(null === Ys || void 0 === Ys ? void 0 : Ys.cameraSets, Os),
          pageChanges: bs(null === Ys || void 0 === Ys ? void 0 : Ys.changes, is)
        }
      }
      save(ss) {
        const Ms = JSON.stringify(this.toJson(performance.now(), ss));
        (0, as.d)(new Blob([Ms], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10833: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => bs,
      h: () => gs,
      j: () => vs
    });
    var Ps = qs(28);
    const as = "touchSprintChanged";
    let Ys = !0;

    function bs() {
      return Ys
    }

    function gs(ss) {
      ss !== Ys && (Ys = ss, Ps.l.ez(as, ss))
    }

    function vs(ss, Ms) {
      return null !== ss && null !== Ms && ss > Ms
    }
  },
  53980: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps,
      f: () => as
    });
    const Ps = ["recording", "freecam", "keyframe"];

    function as() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  44144: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      e: () => vs,
      f: () => gs
    });
    var Ps = qs(1528),
      as = qs(44116);
    const Ys = new TextDecoder,
      bs = new TextEncoder;

    function gs(ss, Ms) {
      const qs = ss.queries.entityName(Ms);
      if (qs === as.vc) return;
      const bs = ss.memoryData(ss.scratch(), 4 + qs, 4, "entity_name's answer");
      if (!bs) return;
      const gs = bs.getUint32(0, !0),
        vs = Ys.decode(new Uint8Array(bs.buffer, bs.byteOffset + 4, qs));
      return (0, Ps.e)(vs, !1, gs === as.Kd ? null : gs)
    }

    function vs(ss, Ms, qs) {
      const Ps = bs.encode(qs);
      if (Ps.length > as.zb) return !1;
      const Ys = ss.memoryView(Uint8Array, ss.scratch(), Ps.length, "has_effect's name");
      return !!Ys && (Ys.set(Ps), 1 === ss.queries.hasEffect(Ms, Ps.length))
    }

    function Fs(ss, Ms, qs, Ps) {
      const bs = ss.queries.blockData(Ms, qs, Ps);
      if (bs === as.vc) return;
      const gs = ss.memoryView(Uint8Array, ss.scratch(), bs, "block_data's answer");
      return gs ? JSON.parse(Ys.decode(gs)) : void 0
    }
  },
  36355: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs
    });
    var Ps = qs(25);
    const as = 24,
      Ys = "farNametags",
      bs = 1e5;

    function gs() {
      var ss;
      return null === (ss = Ps.d.get("showDistantNametags")) || void 0 === ss || ss
    }

    function vs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(Ys),
          Ms = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(Ms) && Ms >= 0 ? Math.min(Ms, bs) : null
      }()) && void 0 !== ss ? ss : gs() ? 0 : as
    }
  },
  45343: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      blockIdOf: () => FF.d,
      clearWasmCameraScreen: () => Ea,
      creativeItemIds: () => UP.creativeItemIds,
      decodeMapSettings: () => dF,
      drainTextRerasters: () => sv.b,
      enchantmentPerksOf: () => UP.enchantmentPerksOf,
      endGameHost: () => QF,
      followCursorAim: () => XF,
      followMenuPrefs: () => WY,
      loadAudio: () => DF,
      loadClientGame: () => iF,
      loadTextIcons: () => sv.d,
      rasterText: () => mg.d,
      readBoardToEdit: () => vF,
      readDrawCensus: () => oF.g,
      setTextHost: () => sv.m,
      setTextLocalPlayer: () => sv.q,
      showInCreativeInvenOf: () => UP.showInCreativeInvenOf,
      startGameHost: () => UF,
      startShellAnalytics: () => YF,
      startSkyFeed: () => Uv,
      textChanged: () => sv.t,
      warmText: () => mg.k,
      wasmCameraScreen: () => Wa
    });
    qs(39486);
    var Ps = qs(25),
      as = qs(39760),
      Ys = qs(42290),
      bs = qs(28),
      gs = qs(5222),
      vs = qs(39752),
      Fs = qs(1567),
      zs = qs(758),
      Xs = qs(41278),
      ds = qs(6510),
      os = qs(38966),
      Bs = qs(44116);
    const Os = Bs.Cb / 4,
      is = Bs.m.PlaySound,
      Ds = Bs.m.SoundReset,
      ts = ds.ib.ReplayFailed,
      Gs = ds.ib.RecorderEvent;
    class Zs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ss, this.memory = Ms, this.audio = qs, this.serverIds = new Int32Array(256).fill(Bs.Oc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Bs.u.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Bs.V(ss, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.Dvs(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ss, Ms) {
        const qs = this.eventView();
        return new Uint8Array(qs.buffer, qs.byteOffset + ss, Ms)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Bs.u.localId(this.apiView, 0)
      }
      localDeaths() {
        return Bs.u.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ss = this.apiView,
          Ms = Bs.u.entRenderPtr(ss, 0),
          qs = Bs.u.entVisPtr(ss, 0),
          Ps = Bs.u.entCapacity(ss, 0);
        if (Ms !== this.renderPtr || qs !== this.visPtr || Ps !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Ms, this.visPtr = qs, this.capacity = Ps, this.renderBuffer = this.buffer;
          const ss = this.memoryView(Float32Array, Ms, Ps * Os, "the render array"),
            as = this.memoryView(Uint8Array, qs, Ps, "the visibility array");
          this.renderCapacity = ss && as ? Ps : 0, this.render = ss && as ? ss : new Float32Array(0), this.vis = ss && as ? as : new Uint8Array(0)
        }
      }
      memoryView(ss, Ms, qs, Ps) {
        try {
          return (0, os.m)(ss, this.memory().buffer, Ms, qs, Ps)
        } catch (as) {
          return this.keepCorruption(as), null
        }
      }
      memoryData(ss, Ms, qs, Ps) {
        try {
          return (0, os.c)(this.memory().buffer, ss, Ms, qs, Ps)
        } catch (as) {
          return this.keepCorruption(as), null
        }
      }
      scratchData(ss, Ms) {
        const qs = this.scratch(),
          Ps = this.scratchView;
        return (null === Ps || void 0 === Ps ? void 0 : Ps.buffer) === this.memory().buffer && Ps.byteOffset === qs && Ps.byteLength >= ss ? Ps : (this.scratchView = this.memoryData(qs, ss, 8, Ms), this.scratchView)
      }
      reportCorruption(ss) {
        this.keepCorruption(new os.b(ss))
      }
      keepCorruption(ss) {
        if (!(ss instanceof os.b)) throw ss;
        this.corruption ??= ss
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ss, Ms, qs) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Ps,
          len: as
        } = ss;
        this.eventsPtr = Ps, this.eventsLen = as, this.eventsBuffer = null;
        const Ys = this.eventView();
        for (let Fs = 0; Fs < as;) {
          const ss = Ys.getUint32(Fs, !0),
            qs = 65535 & ss,
            Ps = ss >>> 16,
            as = Fs + ds.eb;
          if (qs === Bs.m.EntitySpawned) {
            var bs;
            if (Ps !== Bs.Fb.BYTES) throw cs(qs, Fs, Ps);
            const ss = Bs.Fb.serverId(Ys, as);
            this.spawned(ss, Bs.Fb.index(Ys, as), Bs.Fb.kind(Ys, as)), null === (bs = Ms.entityAdded) || void 0 === bs || bs.call(Ms, ss)
          } else if ((qs === Bs.m.ChunkSlot || qs === Bs.m.EntityInfoChanged) && !(0, Bs.$d)(qs, Ys, as, Ps, Ms)) throw cs(qs, Fs, Ps);
          Fs = as + (0, ds.Ne)(Ps)
        }
        try {
          var gs;
          null === (gs = Ms.afterPrescan) || void 0 === gs || gs.call(Ms), this.throwCorruption(), !qs() && this.dispatch(ss, Ms, qs) && (this.throwCorruption(), this.applyListener(), Ms.afterWalk(ss.kind)), this.throwCorruption()
        } catch (vs) {
          throw vs instanceof os.b && (this.corruption ??= vs), vs
        } finally {
          qs() || null !== this.corruption || this.applyDespawns(as, Ms)
        }
      }
      applyDespawns(ss, Ms) {
        const qs = this.eventView();
        for (let as = 0; as < ss;) {
          const ss = qs.getUint32(as, !0),
            Ys = as + ds.eb;
          if ((65535 & ss) === Bs.m.EntityDespawned && ss >>> 16 === Bs.Fb.BYTES) {
            const ss = Bs.Fb.serverId(qs, Ys);
            var Ps;
            if (this.despawned(ss, Bs.Fb.index(qs, Ys))) null === (Ps = Ms.entityRemoved) || void 0 === Ps || Ps.call(Ms, ss)
          }
          as = Ys + (0, ds.Ne)(ss >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ss, Ms, qs) {
        const {
          len: Ps,
          net: as,
          netOffsets: Ys
        } = ss;
        let bs = this.eventView(),
          gs = 0;
        for (let Ws = 0; Ws < Ps;) {
          const ss = bs.getUint32(Ws, !0),
            Ps = 65535 & ss,
            Ss = ss >>> 16,
            ps = Ws + ds.eb;
          let Hs = !1;
          if (gs < as.length && Ys[gs] === Ws) Ms.netEvent(as[gs]), gs++, Hs = !0;
          else if (Ps === ds.ib.LocalPlayerBound) {
            var vs;
            if (Ss !== ds.Qb) throw cs(Ps, Ws, Ss);
            null === (vs = Ms.localPlayerBound) || void 0 === vs || vs.call(Ms, bs.getInt32(ps, !0)), Hs = !0
          } else if (Ps === ds.ib.LocalHurt) {
            var Fs;
            if (Ss !== ds.Ob) throw cs(Ps, Ws, Ss);
            null === (Fs = Ms.localHurt) || void 0 === Fs || Fs.call(Ms, bs.getInt32(ps, !0), bs.getFloat32(ps + 4, !0), bs.getUint32(ps + 8, !0)), Hs = !0
          } else if (Ps === ds.ib.AttackHit) {
            var zs;
            if (Ss !== ds.e) throw cs(Ps, Ws, Ss);
            const ss = bs.getFloat32(ps, !0),
              qs = bs.getFloat32(ps + 4, !0),
              as = bs.getFloat32(ps + 8, !0),
              Ys = bs.getUint32(ps + 12, !0);
            null === (zs = Ms.attackHit) || void 0 === zs || zs.call(Ms, ss, qs, as, 0 !== (Ys & ds.l.Crit), 0 !== (Ys & ds.l.HitSelf))
          } else if (Ps === ds.ib.PhysicsType) {
            var Xs;
            if (Ss !== ds.wc) throw cs(Ps, Ws, Ss);
            null === (Xs = Ms.physicsType) || void 0 === Xs || Xs.call(Ms, bs.getUint32(ps, !0), bs.getInt32(ps + 4, !0)), Hs = !0
          } else if (Ps === ds.ib.VehicleEffect) {
            var os;
            const ss = Es(bs, ps, Ss);
            if (null === ss) throw cs(Ps, Ws, Ss);
            null === (os = Ms.vehicleEffect) || void 0 === os || os.call(Ms, ss.op, ss.name, ss.icon, ss.level, ss.durationMs), Hs = !0
          } else if (Ps === ds.ib.ZoomChanged) {
            var Os;
            if (Ss !== ds.we) throw cs(Ps, Ws, Ss);
            null === (Os = Ms.zoomChanged) || void 0 === Os || Os.call(Ms, bs.getFloat32(ps, !0), bs.getUint8(ps + 4)), Hs = !0
          } else if (Ps === ds.ib.ZoomDisabled) {
            var Zs;
            if (0 !== Ss) throw cs(Ps, Ws, Ss);
            null === (Zs = Ms.zoomDisabled) || void 0 === Zs || Zs.call(Ms), Hs = !0
          } else if (Ps === ds.ib.BhopDisabled) {
            var Us;
            if (0 !== Ss) throw cs(Ps, Ws, Ss);
            null === (Us = Ms.bhopDisabled) || void 0 === Us || Us.call(Ms), Hs = !0
          } else if (Ps === ds.ib.GameCamera) {
            var Qs;
            null === (Qs = Ms.gameCamera) || void 0 === Qs || Qs.call(Ms, new Uint8Array(bs.buffer, bs.byteOffset + ps, Ss).slice()), Hs = !0
          } else if (Ps === Bs.m.ChunkSlot || Ps === Bs.m.EntityInfoChanged);
          else if (Ps >= is && Ps <= Ds) {
            if (this.audio && !this.audio.onAudioEvent(Ps, bs, ps, Ss)) throw cs(Ps, Ws, Ss)
          } else if (Ps >= ts && Ps <= Gs) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Ps, bs, ps, Ss)) throw cs(Ps, Ws, Ss);
              Hs = !0
            }
          } else if (Ps >= Bs.dd && Ps <= Bs.gd && Ps !== ds.ib.EnvLighting) {
            if (!(0, Bs.$d)(Ps, bs, ps, Ss, Ms)) throw cs(Ps, Ws, Ss);
            Hs = !0
          }
          if (Hs) {
            if (qs()) return !1;
            bs = this.eventView()
          }
          Ws = ps + (0, ds.Ne)(Ss)
        }
        return !qs()
      }
      applyListener() {
        var ss;
        if (!this.audio) return;
        const Ms = Bs.u.audioViewPtr(this.apiView, 0),
          qs = this.memory().buffer;
        let Ps = this.audioView;
        (null === (ss = Ps) || void 0 === ss ? void 0 : ss.buffer) === qs && Ps.byteOffset === Ms || (Ps = (0, os.c)(qs, Ms, Bs.v.BYTES, 8, "the audio view"), this.audioView = Ps), Ps && this.audio.applyListener(Ps)
      }
      indexOf(ss) {
        return this.indexById.get("number" === typeof ss ? ss : +ss)
      }
      isLocal(ss) {
        return ss !== Bs.Oc && ss === Bs.u.localId(this.apiView, 0)
      }
      wG(ss) {
        const Ms = [0, 0, 0];
        return this.readPosition("number" === typeof ss ? ss : +ss, Ms) ? Ms : null
      }
      readPosition(ss, Ms) {
        const qs = this.apiView;
        if (void 0 !== this.indexById.get(ss) && this.isLocal(ss)) {
          for (let ss = 0; ss < 3; ss++) Ms[ss] = Bs.u.localPos(qs, 0, ss);
          return !0
        }
        return this.readDrawnPosition(ss, Ms)
      }
      readDrawnPosition(ss, Ms) {
        const qs = this.apiView,
          Ps = this.indexById.get(ss);
        if (void 0 === Ps || Ps >= this.renderCapacity) return Ms[0] = Ms[1] = Ms[2] = NaN, !1;
        const as = Ps * Os;
        for (let Ys = 0; Ys < 3; Ys++) Ms[Ys] = this.render[as + Ys] + Bs.u.origin(qs, 0, Ys);
        return !0
      }
      checkValid(ss) {
        return void 0 !== this.indexOf(ss)
      }
      isAlive(ss) {
        const Ms = this.indexOf(ss);
        if (void 0 === Ms) return null;
        if (this.ensureViews(), Ms >= this.renderCapacity) return null;
        const qs = this.vis[Ms];
        return 0 === qs ? null : 0 !== (qs & Bs.Yd.Alive)
      }
      getEntityType(ss) {
        const Ms = this.indexOf(ss);
        return void 0 === Ms ? this.isLocal("number" === typeof ss ? ss : +ss) ? "Player" : null : Qs(this.kinds[Ms])
      }
      spawned(ss, Ms, qs) {
        if (Ms >= 1048576) throw new os.b(`entity ${ss} spawned at index ${Ms}`);
        this.ensureIndex(Ms), this.serverIds[Ms] === ss && null !== this.idStr[Ms] || (this.idStr[Ms] = String(ss)), this.serverIds[Ms] = ss, this.kinds[Ms] = qs, this.indexById.set(ss, Ms)
      }
      despawned(ss, Ms) {
        let qs = !1;
        return this.indexById.get(ss) === Ms && (this.indexById.delete(ss), qs = !0), Ms < this.serverIds.length && this.serverIds[Ms] === ss && (this.serverIds[Ms] = Bs.Oc, this.kinds[Ms] = 0, this.idStr[Ms] = null), qs
      }
      ensureIndex(ss) {
        const Ms = this.serverIds.length;
        if (ss < Ms) return;
        let qs = 2 * Ms;
        for (; qs <= ss;) qs *= 2;
        const Ps = new Int32Array(qs).fill(Bs.Oc);
        Ps.set(this.serverIds), this.serverIds = Ps;
        const as = new Uint16Array(qs);
        as.set(this.kinds), this.kinds = as;
        for (let Ys = Ms; Ys < qs; Ys++) this.idStr.push(null)
      }
      eventView() {
        const ss = this.memory().buffer;
        return ss !== this.eventsBuffer && (this.eventsBuffer = ss, this.events = new DataView(ss, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ss = this.memory().buffer;
        this.buffer = ss, this.viewPtr < 0 && (this.viewPtr = this.core.ogs()), this.view = new DataView(ss, this.viewPtr, Bs.u.BYTES), this.rereadDirectory()
      }
    }

    function Us(ss) {
      return ss >>> Bs.d === Bs.q.Item
    }

    function Qs(ss) {
      var Ms, qs;
      const Ps = ss & Bs.h;
      switch (ss >>> Bs.d) {
        case Bs.q.Lifeform:
          return null !== (Ms = zs.o[Ps]) && void 0 !== Ms ? Ms : null;
        case Bs.q.Throwable:
          return null !== (qs = Xs.m[Ps]) && void 0 !== qs ? qs : null;
        case Bs.q.Mesh:
          return "Mesh";
        case Bs.q.Audio:
          return "AudioEntity";
        case Bs.q.Item:
          return "Item";
        default:
          return null
      }
    }
    const Ws = new TextDecoder;

    function Es(ss, Ms, qs) {
      if (qs < ds.Zd.HEAD_BYTES) return null;
      const Ps = ss.getUint32(Ms, !0),
        as = ss.getUint32(Ms + 20, !0),
        Ys = ss.getUint32(Ms + 24, !0),
        bs = ds.Zd.HEAD_BYTES + (0, ds.Ne)(as);
      if (Ps !== ds.Zd.UPDATE && Ps !== ds.Zd.REMOVE || as > qs || bs + Ys > qs) return null;
      const gs = (qs, Ps) => Ws.decode(new Uint8Array(ss.buffer, ss.byteOffset + Ms + qs, Ps)),
        vs = ss.getFloat64(Ms + 12, !0);
      return {
        op: Ps,
        level: ss.getFloat64(Ms + 4, !0),
        durationMs: Number.isNaN(vs) ? null : vs,
        name: gs(ds.Zd.HEAD_BYTES, as),
        icon: gs(bs, Ys)
      }
    }

    function cs(ss, Ms, qs) {
      return new os.b(`event ${ss} at ${Ms} of ${qs} bytes`)
    }
    var Ss = qs(8162),
      ps = qs(450),
      Hs = qs(422),
      Ks = qs(42283),
      ns = qs(39789),
      Is = qs(2395),
      ks = qs(44363),
      xs = qs(2326),
      Ls = qs(39661),
      Ts = qs(42335),
      ls = qs(42314),
      As = qs(42298),
      fs = qs(44160),
      Rs = qs(3793),
      ys = qs(42330);

    function Cs(ss) {
      if (!(0, ys.f)(ss)) return null;
      const Ms = Number(ss);
      return (0 | Ms) === Ms ? Ms : null
    }
    class es {
      constructor(ss) {
        this.api = ss, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, As.j)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.ss = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Bs.Oc, this.localName = String(Bs.Oc)
      }
      readView() {
        this.defaultPoseRead = !1, this.ss = null;
        const ss = this.api.queries.directorView() >= Bs.sb.BYTES ? this.api.scratchData(Bs.sb.BYTES, "the director's view") : null;
        null !== ss && (this.defaultFov = (0, xs.C)(Bs.sb.fov(ss, 0)), this.baseFov = (0, xs.C)(Bs.sb.baseFov(ss, 0)), this.aspect = Bs.sb.aspect(ss, 0), this.bodyHeading = Bs.sb.bodyHeading(ss, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ss) {
        this.viewHeading = ss
      }
      get localPlayerId() {
        const ss = Bs.u.localId(this.api.apiView, 0);
        return ss !== this.localId && (this.localId = ss, this.localName = String(ss)), this.localName
      }
      getEntityPosition(ss) {
        return this.readEntity(ss) ? this.entityFeet : null
      }
      getEntityAimPoint(ss) {
        return this.readEntity(ss) ? this.entityAim : null
      }
      getEntityHeading(ss) {
        const Ms = Cs(ss);
        if (null === Ms) return null;
        const qs = Bs.u.localId(this.api.apiView, 0);
        return Ms === qs && qs !== Bs.Oc ? this.viewHeading : this.readEntity(ss) ? this.entityHeading : null
      }
      getEntityPitch(ss) {
        return this.readEntity(ss) ? this.entityPitch : null
      }
      getEntityLookHeading(ss) {
        return this.readEntity(ss) ? this.entityLookHeading : null
      }
      raycastTerrain(ss, Ms, qs) {
        const Ps = this.api.queries.cameraSweep(ss[0], ss[1], ss[2], Ms[0], Ms[1], Ms[2], qs);
        return Ps < qs - 1e-6 ? Ps : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ss = this.defaultPose;
        ss.fov = this.defaultFov;
        const Ms = this.api.queries.directorDefaultPose() >= Bs.mb.BYTES ? this.api.scratchData(Bs.mb.BYTES, "the director's default pose") : null;
        if (null === Ms) return ss;
        for (let qs = 0; qs < 3; qs++) ss.position[qs] = Bs.mb.eye(Ms, 0, qs);
        return ss.heading = Bs.mb.heading(Ms, 0), ss.pitch = Bs.mb.pitch(Ms, 0), ss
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
      readEntity(ss) {
        const Ms = Cs(ss);
        if (null === Ms) return !1;
        if (Ms === this.ss) return this.entityLive;
        this.ss = Ms;
        const qs = this.api.queries.directorEntity(Ms) >= Bs.ob.BYTES ? this.api.scratchData(Bs.ob.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== qs, null === qs) return !1;
        for (let Ys = 0; Ys < 3; Ys++) this.entityFeet[Ys] = Bs.ob.feet(qs, 0, Ys), this.entityAim[Ys] = this.entityFeet[Ys];
        this.entityAim[1] += Bs.ob.eyeHeight(qs, 0), this.entityHeading = Bs.ob.heading(qs, 0);
        const Ps = Bs.ob.pitch(qs, 0);
        this.entityPitch = Number.isNaN(Ps) ? null : Ps;
        const as = Bs.ob.lookHeading(qs, 0);
        return this.entityLookHeading = Number.isNaN(as) ? null : as, !0
      }
    }
    const hs = {
        mode: "default"
      },
      Ns = {
        show: () => {},
        clear: () => {}
      };

    function us() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Vs {
      constructor(ss) {
        this.options = ss, this.ZX = void 0, this.director = void 0, this.latest = hs, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          Sy: 0,
          Iy: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Bs.kb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.BJ = new Int32Array(3 * Bs.Jd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Bs.Jd), this.ZX = new es(ss.api), this.director = new ls.e(this.ZX)
      }
      settingsChanged(ss) {
        let Ms = hs;
        if (ss.length > 0) try {
          Ms = (0, fs.e)(ss)
        } catch {}
        this.latest = Ms, this.pending = Ms
      }
      call(ss, Ms, qs, Ps, as, Ys) {
        var bs, gs;
        this.holding = !1;
        const vs = this.answeredPose && 0 === (Ps & Bs.pb.Held);
        let Fs;
        try {
          Fs = this.answer(ss, Ms, qs, Ps, as, Ys), this.threw = !1
        } catch (zs) {
          this.options.reportError(zs);
          Fs = !this.threw && this.answeredPose && !vs ? this.sendLastPose() : Bs.kb.None, this.threw = !0
        }
        return this.answeredPose = Fs !== Bs.kb.None, this.holding = this.answeredPose && !vs, null === (bs = (gs = this.options).showFacing) || void 0 === bs || bs.call(gs, this.holding ? this.facing : null), Fs
      }
      holdsView() {
        return this.holding
      }
      answer(ss, Ms, qs, Ps, as, Ys) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          ZX: bs
        } = this;
        bs.readView();
        if (0 !== (Ps & Bs.pb.Held) || bs.setViewHeading((0, Ls.z)(bs.bodyHeading)), void 0 !== this.pending) {
          const ss = this.pending;
          this.pending = void 0, this.director.setSettings(ss), this.syncShownSettings()
        }
        this.readLook((0, Rs.f)(Ms), (0, Rs.f)(qs), Ps, (0, Rs.f)(as), (0, Rs.f)(Ys));
        const gs = this.director.update(ss / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !gs) return Bs.kb.None;
        const vs = this.lastPose;
        return (0, As.i)(gs.position, vs.position), vs.heading = (0, Ls.z)(gs.heading), vs.pitch = (0, Ls.i)(gs.pitch), vs.fovRadians = (0, xs.j)(gs.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Bs.kb.Pose;
        switch (this.facing) {
          case "camera":
            return Bs.kb.FaceCamera;
          case "cursor":
            return Bs.kb.FaceCursor;
          default:
            return Bs.kb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ss,
          heading: Ms,
          pitch: qs,
          fovRadians: Ps
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ss[0], ss[1], ss[2], Ms, qs, Ps) ? Bs.kb.None : this.lastAnswer
      }
      afterFrame(ss) {
        ss ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = hs, this.idle()
      }
      restart() {
        const ss = this.holding;
        this.idle(), this.holding = ss
      }
      idle() {
        var ss, Ms;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new ls.e(this.ZX), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ss = (Ms = this.options).showFacing) || void 0 === ss || ss.call(Ms, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ss = this.director.getSettings();
        if (ss === this.shownSettings) return;
        this.shownSettings = ss;
        const Ms = (0, Ts.d)(ss);
        this.facing = Ms.facing, this.mouseTurns = Ms.mouseTurns
      }
      readLook(ss, Ms, qs, Ps, as) {
        const Ys = this.look,
          bs = 0 !== (qs & Bs.pb.LookPointed);
        if (null === this.mouseTurns && !bs) return Ys.Sy = 0, Ys.Iy = 0, void(Ys.pointedAt = void 0);
        let gs;
        bs && (this.pointedAt.heading = Ps, this.pointedAt.pitch = as, gs = this.pointedAt);
        const {
          ZX: vs
        } = this;
        vs.setViewHeading((0, Ts.c)(vs.getViewHeading(), ss, Ms, gs, "look" === this.mouseTurns, Ys))
      }
      writeCentres(ss) {
        const Ms = this.next,
          qs = Math.min(ss.length, Bs.Jd);
        for (let Ps = 0; Ps < qs; Ps++)
          for (let qs = 0; qs < 3; qs++) Ms[3 * Ps + qs] = Math.floor(ss[Ps][qs] / Bs.C);
        this.setCentres(qs)
      }
      setCentres(ss) {
        const {
          BJ: Ms,
          next: qs
        } = this;
        let Ps = ss === this.centresLen;
        for (let as = 0; Ps && as < 3 * ss; as++) Ps = Ms[as] === qs[as];
        Ps || (Ms.fill(0), Ms.set(qs.subarray(0, 3 * ss)), this.centresLen = ss, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ss = this.options.cmd();
        null !== ss && (0, Bs.Bf)(ss, 0, this.BJ, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ss, Ms, qs;
        return null !== (ss = null === (Ms = (qs = this.options).screen) || void 0 === Ms ? void 0 : Ms.call(qs)) && void 0 !== ss ? ss : Ns
      }
      hidden() {
        var ss;
        return (null !== (ss = this.options.isPageHidden) && void 0 !== ss ? ss : us)()
      }
      now() {
        var ss, Ms, qs;
        return null !== (ss = null === (Ms = (qs = this.options).now) || void 0 === Ms ? void 0 : Ms.call(qs)) && void 0 !== ss ? ss : performance.now()
      }
    }
    var ws = qs(42222),
      rs = qs(38983);
    const ms = Bs.C * Bs.C * Bs.C,
      sM = Math.log2(Bs.C),
      MM = Bs.C - 1,
      qM = 65535,
      PM = Bs.Q.BYTES / 4,
      aM = new Uint16Array(ms);

    function YM(ss, Ms, qs) {
      return ss * Bs.C * Bs.C + Ms * Bs.C + qs
    }
    class bM {
      constructor(ss) {
        this.chunk = ss
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ss, Ms, qs) {
        return YM(ss, Ms, qs)
      }
    }
    class gM {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class vM {
      constructor(ss, Ms, qs, Ps) {
        this.table = ss, this.slot = Ms, this.generation = qs, this.epoch = Ps, this.Vd = new bM(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = aM, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get vO() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get PB() {
        const ss = this.gameVoxels(),
          Ms = this.layers ??= new Uint16Array(Bs.C);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let qs = 0; 0 !== this.staleLayers; qs++) {
          const Ps = 1 << qs;
          0 !== (this.staleLayers & Ps) && (this.staleLayers &= ~Ps, Ms[qs] = FM(ss, qs))
        }
        return Ms
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ss = this.voxelData(),
          Ms = this.writes;
        if (null === Ms || 0 === Ms.ids.size) return ss;
        if (Ms.from !== ss) {
          const qs = Ms.patched ??= new Uint16Array(ms);
          qs.set(ss);
          for (const [ss, Ps] of Ms.ids) qs[ss] = Ps;
          Ms.from = ss
        }
        return Ms.patched
      }
      written(ss) {
        var Ms;
        return null === (Ms = this.writes) || void 0 === Ms ? void 0 : Ms.ids.get(ss)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ss, Ms, qs) {
        const Ps = this.writes ??= new gM;
        Ps.ids.set(ss, Ms), qs && Ps.cleared.add(ss), null !== Ps.from && (Ps.patched[ss] = Ms);
        const as = 1 << (ss >> sM & MM);
        Ps.layers |= as, this.staleLayers |= as, this.writeCount++
      }
      clearWrites() {
        const ss = this.writes;
        null !== ss && (this.staleLayers |= ss.layers, ss.ids.clear(), ss.cleared.clear(), ss.layers = 0, ss.from = null)
      }
      dataCleared(ss) {
        var Ms;
        return !0 === (null === (Ms = this.writes) || void 0 === Ms ? void 0 : Ms.cleared.has(ss))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ss = this.table.slotWords(),
          Ms = this.slot * PM;
        if (this.epoch !== this.table.epoch || Ms + PM > ss.length || 0 === ss[Ms + 3] || ss[Ms + 2] !== this.generation) return this.data = aM, this.dataPtr = 0, aM;
        this.version = ss[Ms + 1];
        const qs = ss[Ms + 0],
          Ps = ss.buffer;
        return qs === this.dataPtr && Ps === this.dataBuffer || (this.dataPtr = qs, this.dataBuffer = Ps, this.data = this.table.voxelsAt(Ps, qs)), this.data
      }
    }

    function FM(ss, Ms) {
      const qs = ss[Ms * Bs.C];
      for (let Ps = 0; Ps < Bs.C; Ps++) {
        const as = YM(Ps, Ms, 0);
        for (let Ms = 0; Ms < Bs.C; Ms++)
          if (ss[as + Ms] !== qs) return qM
      }
      return qs
    }
    const zM = new Uint32Array(0);

    function XM(ss, Ms, qs) {
      return YM(ss & MM, Ms & MM, qs & MM)
    }
    class dM {
      constructor(ss, Ms) {
        this.memory = ss, this.apiView = Ms, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = zM, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = zM, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ss, Ms, qs, Ps, as, Ys) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Ys === Bs.R.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Ys !== Bs.R.Stored && Ys !== Bs.R.Unloaded) throw new os.b(`ChunkSlot flags ${Ys}`);
        const bs = (0, rs.e)(ss, Ms, qs);
        if (bs < 0) return;
        if (Ys === Bs.R.Unloaded) return void this.chunks.delete(bs);
        const gs = this.chunks.get(bs);
        (null === gs || void 0 === gs ? void 0 : gs.slot) === Ps && gs.generation === as || this.chunks.set(bs, new vM(this, Ps, as, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ss = this.apiView(),
          Ms = Bs.u.chunkSlotsPtr(ss, 0),
          qs = Bs.u.chunkSlotsLen(ss, 0);
        Ms === this.slotsPtr && qs === this.slotsLen || (this.slotsPtr = Ms, this.slotsLen = qs, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ss = this.apiView(),
          Ms = Bs.u.walkThroughPtr(ss, 0),
          qs = Bs.u.walkThroughLen(ss, 0);
        Ms === this.walkPtr && qs === this.walkLen || (this.walkPtr = Ms, this.walkLen = qs, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const ss of this.written) ss.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const ss = this.memory().buffer;
        var Ms;
        ss !== this.slotsBuffer && (this.slotsBuffer = ss, this.slots = null !== (Ms = (0, os.m)(Uint32Array, ss, this.slotsPtr, this.slotsLen * PM, "the chunk directory")) && void 0 !== Ms ? Ms : zM);
        return this.slots
      }
      voxelsAt(ss, Ms) {
        try {
          var qs;
          return null !== (qs = (0, os.m)(Uint16Array, ss, Ms, ms, "a chunk's voxels")) && void 0 !== qs ? qs : aM
        } catch (Ps) {
          if (!(Ps instanceof os.b)) throw Ps;
          return this.corruption ??= Ps, aM
        }
      }
      chunk(ss, Ms, qs) {
        var Ps;
        return null !== (Ps = this.chunks.get((0, rs.e)(ss, Ms, qs))) && void 0 !== Ps ? Ps : null
      }
      isLoaded(ss, Ms, qs) {
        return void 0 !== this.chunkAt(Math.floor(ss), Math.floor(Ms), Math.floor(qs))
      }
      Jz(ss, Ms, qs) {
        var Ps;
        const as = Math.floor(ss),
          Ys = Math.floor(Ms),
          bs = Math.floor(qs),
          gs = this.chunkAt(as, Ys, bs);
        if (!gs) return 0;
        const vs = XM(as, Ys, bs);
        return null !== (Ps = gs.written(vs)) && void 0 !== Ps ? Ps : gs.voxelData()[vs]
      }
      setOverlay(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ys = this.chunkAt(ss, Ms, qs);
        return !!Ys && (Ys.hasWrites() || this.written.push(Ys), Ys.write(XM(ss, Ms, qs), Ps, as), !0)
      }
      version(ss, Ms, qs) {
        var Ps, as;
        return null !== (Ps = null === (as = this.chunks.get((0, rs.e)(ss, Ms, qs))) || void 0 === as ? void 0 : as.vO) && void 0 !== Ps ? Ps : null
      }
      scan(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        const vs = Bs.C;
        let Fs = 0;
        for (let zs = Math.floor(Ms / vs); zs * vs < as; zs++) {
          const Xs = zs * vs,
            ds = Math.min(as - Xs, vs);
          for (let as = Math.floor(ss / vs); as * vs < Ps; as++) {
            const os = as * vs,
              Bs = Math.min(Ps - os, vs);
            for (let Ps = Math.floor(qs / vs); Ps * vs < Ys; Ps++) {
              const Os = this.chunks.get((0, rs.e)(as, zs, Ps));
              if (!Os) continue;
              const is = Ps * vs,
                Ds = Math.max(qs - is, 0),
                ts = Math.min(Ys - is, vs),
                Gs = Os.PB,
                Zs = Os.gameVoxels();
              for (let qs = Math.max(Ms - Xs, 0); qs < ds; qs++) {
                const Ms = Gs[qs];
                if (Ms === qM || 0 !== bs[Ms]) {
                  Fs++;
                  for (let Ms = Math.max(ss - os, 0); Ms < Bs; Ms++) {
                    const ss = YM(Ms, qs, 0);
                    for (let Ps = Ds; Ps < ts; Ps++) {
                      const as = Zs[ss + Ps];
                      0 !== bs[as] && gs.push(os + Ms, Xs + qs, is + Ps, as)
                    }
                  }
                }
              }
            }
          }
        }
        return Fs
      }
      columnTops(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        (0, ws.c)(((ss, Ms, qs) => {
          var Ps;
          return null !== (Ps = this.chunks.get((0, rs.e)(ss, Ms, qs))) && void 0 !== Ps ? Ps : null
        }), qM, ss, Ms, qs, Ps, as, Ys, bs, gs, vs)
      }
      dataCleared(ss, Ms, qs) {
        var Ps;
        const as = Math.floor(ss),
          Ys = Math.floor(Ms),
          bs = Math.floor(qs);
        return !0 === (null === (Ps = this.chunkAt(as, Ys, bs)) || void 0 === Ps ? void 0 : Ps.dataCleared(XM(as, Ys, bs)))
      }
      isWalkThrough(ss) {
        if (!Number.isInteger(ss) || ss < 0 || ss > 65535) return !1;
        const Ms = this.walkWords(),
          qs = ss >>> 5;
        return qs < Ms.length && 1 === (Ms[qs] >>> (31 & ss) & 1)
      }
      walkWords() {
        const ss = this.memory().buffer;
        var Ms;
        ss !== this.walkBuffer && (this.walkBuffer = ss, this.walk = null !== (Ms = (0, os.m)(Uint32Array, ss, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Ms ? Ms : zM);
        return this.walk
      }
      chunkAt(ss, Ms, qs) {
        if ((0 | ss) !== ss || (0 | Ms) !== Ms || (0 | qs) !== qs) return;
        const Ps = (0, rs.e)(ss >> sM, Ms >> sM, qs >> sM);
        return Ps !== this.lastKey && (this.lastKey = Ps, this.lastChunk = this.chunks.get(Ps)), this.lastChunk
      }
    }
    var oM = qs(41565),
      BM = qs(40851),
      OM = qs(41262),
      JM = qs(39329),
      iM = qs(39636),
      DM = qs(36368),
      tM = qs(42229),
      GM = qs(42232),
      ZM = qs(39320),
      UM = qs(902);
    const QM = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      WM = [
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
      EM = WM.map((ss => {
        let [Ms] = ss;
        return Ms
      })),
      cM = Uint8Array.from(WM, (ss => {
        let [, Ms] = ss;
        return Ms
      })),
      SM = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      pM = 8,
      HM = [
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
    var KM = qs(39255),
      nM = qs(39278),
      IM = qs(4321),
      kM = qs(39311),
      xM = qs(42061),
      LM = qs(39273),
      TM = qs(933);
    class lM {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TM.c;
        this.sound = ss, this.onError = Ms, this.idle = qs, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ss => {
          this.cancelIdle = null;
          try {
            if (ss.timeRemaining() >= 1) {
              let ss = this.queue.shift();
              for (; void 0 !== ss && !this.load(ss);) ss = this.queue.shift()
            }
          } catch (Ms) {
            this.onError(Ms)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ss) {
        const Ms = [...ss].sort(((ss, Ms) => ss - Ms));
        for (const qs of Ms) this.asked.has(qs) || (this.asked.add(qs), this.queue.push(qs));
        this.schedule()
      }
      cancel() {
        var ss;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(ss) {
        const Ms = this.sound(ss, !1),
          qs = this.sound(ss, !0),
          [Ps, as] = "unloaded" === Ms.state() && "unloaded" !== qs.state() ? [qs, Ms] : [Ms, qs],
          Ys = this.gen,
          bs = () => {
            try {
              Ys === this.gen && "unloaded" === as.state() && as.load()
            } catch (ss) {
              this.onError(ss)
            }
          },
          gs = Ps.state();
        return "unloaded" === gs ? (Ps.once("load", bs), Ps.load(), !0) : "unloaded" === as.state() && ("loading" === gs ? (Ps.once("load", bs), !1) : (as.load(), !0))
      }
    }
    var AM = qs(44247);

    function fM(ss) {
      var Ms;
      const qs = function(ss) {
        let Ms = 0,
          qs = EM.length;
        for (; Ms < qs;) {
          const Ps = Ms + qs >>> 1;
          EM[Ps] < ss ? Ms = Ps + 1 : qs = Ps
        }
        return Ms
      }(ss);
      if ("" === ss || null === (Ms = EM[qs]) || void 0 === Ms || !Ms.startsWith(ss)) return null;
      if (EM[qs] === ss) return [qs, 1];
      let Ps = qs + 1;
      for (; Ps < EM.length && EM[Ps].startsWith(ss);) Ps++;
      return [qs, Ps - qs]
    }

    function RM(ss) {
      let [Ms, qs] = ss, Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === qs ? Ms : Ms + Math.floor(Ps() * qs)
    }

    function yM(ss) {
      for (const Ms of HM)
        if (Ms[0] <= ss && ss < Ms[0] + Ms[1]) return Ms;
      return null
    }

    function CM(ss) {
      const Ms = [];
      for (const qs of ss) {
        const ss = fM(qs);
        if (null !== ss)
          for (let qs = ss[0]; qs < ss[0] + ss[1]; qs++) Ms.push(qs)
      }
      return Ms
    }

    function eM(ss) {
      const Ms = [];
      for (let qs = 0; qs < cM.length; qs++) cM[qs] === ss && Ms.push(qs);
      return Ms
    }
    const hM = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      NM = UM.f.Bi * UM.f.playerEyeToHeightRatio,
      uM = [0, 0, -1, 0, 1, 0],
      VM = QM.indexOf("note");

    function wM(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }
    class rM {
      constructor(ss, Ms, qs, Ps, as) {
        this.group = ss, this.loudness = Ms, this.startMs = qs, this.howl = Ps, this.host = as, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const ss = this.host.alive(this.id);
        return ss ? 1e3 * this.howl.duration(this.id) / ss.rate : 0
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
    class jM {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ss, this.listener = Ms, this.now = qs, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new LM.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ss => this.aliveVoice(ss),
          started: ss => this.started.has(ss),
          drop: ss => {
            var Ms;
            null === (Ms = this.live.get(ss)) || void 0 === Ms || Ms.howl.stop(ss), this.forget(ss)
          }
        }, this.handlers = {
          playSound: (ss, Ms, qs, Ps, as, Ys, bs, gs, vs) => {
            if (Ps >= EM.length) return;
            const Fs = 0 !== (as & Bs.Td.Loop);
            (0, IM.r)("audio") && EM[Ps].startsWith("water") && (0, IM.k)("audio", `water: play ${EM[Ps]} volume ${bs.toFixed(2)}${Fs?" loop":""}${as&Bs.Td.TwoD?"":" spatial (not the local player's)"}`), as & Bs.Td.TwoD ? this.start(Ps, !1, bs, Ys, gs, Fs, yM(Ps)) : this.startSpatial(Ps, bs, Ys, gs, Fs, ss, Ms, qs, vs, this.earDistSq(ss, Ms, qs), yM(Ps))
          },
          soundPos: (ss, Ms, qs, Ps) => {
            const as = this.core.get(Ps);
            var Ys;
            void 0 !== as && (null === (Ys = this.live.get(as)) || void 0 === Ys || Ys.howl.pos(qs, Ms, ss, as))
          },
          soundSet: (ss, Ms, qs, Ps) => {
            const as = this.core.get(ss),
              Ys = void 0 === as ? void 0 : this.live.get(as);
            void 0 !== as && Ys && (this.setRel(as, Ms), Ys.rate = qs, Ys.howl.rate(qs, as), Ys.spatial && Ys.howl.pannerAttr({
              refDistance: Ps
            }, as))
          },
          soundFade: (ss, Ms, qs, Ps) => {
            const as = this.core.get(ss);
            void 0 !== as && this.fade(as, Ms, qs, 0 !== (Ps & Bs.Pd.StopAfter))
          },
          soundStop: ss => {
            const Ms = this.core.get(ss);
            var qs;
            void 0 !== Ms && (null === (qs = this.live.get(Ms)) || void 0 === qs || qs.howl.stop(Ms), this.forget(Ms))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new lM(((ss, Ms) => this.howl(ss, Ms)), (ss => {
          this.errors++, console.error("Audio preload failed", ss)
        }), Ps)
      }
      preload(ss) {
        this.loader.preload(ss)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ss = 0; ss < EM.length; ss++) {
          if (nM.c.has(QM[cM[ss]])) continue;
          const Ms = [];
          for (const qs of [!1, !0]) {
            const Ps = mM(ss, qs),
              as = this.howls.get(Ps);
            void 0 !== as && "loading" !== as.state() && Ms.push({
              key: Ps,
              howl: as
            })
          }
          if (Ms.some((ss => {
              let {
                howl: Ms
              } = ss;
              return "loaded" === Ms.state()
            })))
            for (const {
                key: ss,
                howl: qs
              }
              of Ms) this.howls.delete(ss), "loaded" === qs.state() ? (0, KM.f)(qs) : qs.unload()
        }
      }
      onAudioEvent(ss, Ms, qs, Ps) {
        if (ss < Bs.m.PlaySound || ss > Bs.m.SoundReset) return !1;
        try {
          return (0, Bs.$d)(ss, Ms, qs, Ps, this.handlers)
        } catch (as) {
          return this.errors++, console.error("Audio event failed", as), !0
        }
      }
      applyListener(ss) {
        const Ms = 0 !== Bs.v.underwater(ss, 0);
        Ms !== this.underwater && (this.underwater = Ms, this.listener.muffle(Ms));
        const qs = 0 !== Bs.v.waterNear(ss, 0);
        if (qs !== this.waterNear && (this.waterNear = qs, qs)) try {
          for (const ss of CM(xM.d)) {
            const Ms = this.howl(ss, !1);
            "unloaded" === Ms.state() && Ms.load()
          }
        } catch (Ys) {
          this.errors++, console.error("Audio preload failed", Ys)
        }
        const Ps = this.nextPose;
        for (let bs = 0; bs < 3; bs++) Ps[2 - bs] = Bs.v.listener(ss, 0, bs), Ps[5 - bs] = Bs.v.forward(ss, 0, bs), Ps[8 - bs] = Bs.v.up(ss, 0, bs);
        0 === Ps[3] && 0 === Ps[4] && 0 === Ps[5] && Ps.set(this.posed ? this.pose.subarray(3) : uM, 3);
        for (let bs = 0; bs < 9; bs++)
          if (!Number.isFinite(Ps[bs])) return;
        const as = this.pose;
        if (this.posed) {
          let ss = !0;
          for (let Ms = 0; Ms < 9 && ss; Ms++) ss = Ps[Ms] === as[Ms];
          if (ss) return
        }
        this.listener.apply(Ps) && (as.set(Ps), this.posed = !0)
      }
      playGame(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = fM(ss);
        if (null === gs) return AM.b;
        const vs = RM(gs),
          Fs = gs[1] > 1 ? gs : null;
        if (!qs) {
          const {
            howl: ss,
            id: qs
          } = this.start(vs, !1, Ms, 0, 1, bs, Fs);
          return this.gameSound(ss, qs, !1)
        }
        const zs = qs[0],
          Xs = qs[1] + NM,
          ds = qs[2];
        if (!Number.isFinite(zs) || !Number.isFinite(Xs) || !Number.isFinite(ds)) return AM.b;
        let os;
        if (Ps) {
          const ss = zs - Ps[0],
            Ms = Xs - Ps[1],
            qs = ds - Ps[2];
          if (os = ss * ss + Ms * Ms + qs * qs, os > as * as) return AM.b
        } else os = this.earDistSq(zs, Xs, ds);
        const Bs = this.startSpatial(vs, Ms, 0, 1, bs, zs, Xs, ds, Ys, os, Fs);
        return Bs ? this.gameSound(Bs.howl, Bs.id, !0) : AM.b
      }
      setMaster(ss, Ms) {
        this.level = wM(ss);
        const qs = Ms ? this.level : 0;
        if (qs !== this.master) {
          this.master = qs;
          for (const [ss, Ms] of this.live) Ms.fadeMs = 0, Ms.gain = Ms.rel * this.master, Ms.howl.volume(Ms.gain, ss)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Ms of [...this.core.values()]) {
          var ss;
          null === (ss = this.live.get(Ms)) || void 0 === ss || ss.howl.stop(Ms)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ss, Ms] of [...this.live]) Ms.howl.stop(ss), this.forget(ss);
        this.core.clear()
      }
      gameSound(ss, Ms, qs) {
        const Ps = {
          stop: () => (this.live.has(Ms) && ss.stop(Ms), Ps),
          fade: (ss, qs, as) => {
            var Ys, bs;
            const gs = this.level > 0 ? qs / this.level : qs > 0 && null !== (Ys = null === (bs = this.live.get(Ms)) || void 0 === bs ? void 0 : bs.rel) && void 0 !== Ys ? Ys : 0;
            return this.fade(Ms, gs, as, !1), Ps
          },
          rate: qs => {
            const as = this.live.get(Ms);
            return as && (as.rate = function(ss) {
              return ss > 0 && ss < 1 / 0 ? ss : 1
            }(qs), ss.rate(as.rate, Ms)), Ps
          },
          getVolume: () => {
            var ss, qs;
            return (null !== (ss = null === (qs = this.live.get(Ms)) || void 0 === qs ? void 0 : qs.rel) && void 0 !== ss ? ss : 0) * this.level
          },
          getRelativeVolume: () => {
            var ss, qs;
            return null !== (ss = null === (qs = this.live.get(Ms)) || void 0 === qs ? void 0 : qs.rel) && void 0 !== ss ? ss : 0
          },
          setRelativeVolume: ss => (this.setRel(Ms, ss), Ps),
          setPannerAttr: as => {
            if (qs && this.live.has(Ms)) {
              const qs = {
                ...hM,
                refDistance: JM.i
              };
              for (const [ss, Ms] of Object.entries(as)) "number" !== typeof Ms && "string" !== typeof Ms || (qs[ss] = Ms);
              ss.pannerAttr({
                coneOuterAngle: qs.coneOuterAngle
              }, Ms), ss.pannerAttr(qs, Ms)
            }
            return Ps
          },
          setPosition: as => (qs && this.live.has(Ms) && Number.isFinite(as[0] + as[1] + as[2]) && ss.pos(as[2], as[1], as[0], Ms), Ps),
          setMuffle: qs => (this.live.has(Ms) && this.listener.muffleSound(ss, Ms, qs), Ps)
        };
        return Ps
      }
      startSpatial(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
        const Xs = this.howl(ss, !0);
        let ds = null;
        if (!as) {
          if (this.failed.has(Xs)) return null;
          const qs = cM[ss] === VM ? null : (0, LM.g)(EM[ss]),
            Ps = (0, LM.f)(wM(Ms), Math.sqrt(Fs), vs);
          if (ds = new rM(qs, Ps, this.now(), Xs, this.voiceHost), !this.voices.admit(ds)) return null
        }
        const os = this.start(ss, !0, Ms, qs, Ps, as, zs);
        return ds && (ds.id = os.id, ds.direct = "loaded" === Xs.state() && !Xs._playLock), Xs.pannerAttr({
          coneOuterAngle: 360
        }, os.id), Xs.pannerAttr({
          ...hM,
          refDistance: vs
        }, os.id), Xs.pos(gs, bs, Ys, os.id), !as && this.posed && (0, kM.g)() && (0, kM.f)(QM[cM[ss]], EM[ss], Ys - this.pose[2], gs - this.pose[0]), os
      }
      aliveVoice(ss) {
        const Ms = this.live.get(ss);
        if (!Ms) return;
        const qs = Ms.howl._soundById(ss);
        if (qs && !qs._ended) return Ms;
        this.forget(ss)
      }
      earDistSq(ss, Ms, qs) {
        if (!this.posed) return 0;
        const Ps = ss - this.pose[2],
          as = Ms - this.pose[1],
          Ys = qs - this.pose[0];
        return Ps * Ps + as * as + Ys * Ys
      }
      start(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = wM(qs),
          vs = this.howl(ss, Ms);
        "unloaded" === vs.state() && (vs.load(), null !== bs && this.loadPick(bs, Ms));
        const Fs = vs.play(KM.e),
          zs = gs * this.master;
        return vs.volume(zs, Fs), this.live.set(Fs, {
          howl: vs,
          rel: gs,
          gain: zs,
          fadeFrom: zs,
          fadeAt: 0,
          fadeMs: 0,
          rate: as,
          handle: Ps,
          spatial: Ms,
          stopTimer: void 0
        }), 0 !== Ps && this.core.set(Ps, Fs), 1 !== as && vs.rate(as, Fs), Ys && vs.loop(!0, Fs), {
          howl: vs,
          id: Fs
        }
      }
      loadPick(ss, Ms) {
        let [qs, Ps] = ss;
        for (let Ys = qs; Ys < qs + Ps; Ys++) {
          var as;
          const ss = this.howl(Ys, Ms);
          "unloaded" === ss.state() && "loading" !== (null === (as = this.howls.get(mM(Ys, !Ms))) || void 0 === as ? void 0 : as.state()) && ss.load()
        }
      }
      howl(ss, Ms) {
        const qs = mM(ss, Ms);
        let Ps = this.howls.get(qs);
        if (!Ps) {
          const as = this.createHowl(EM[ss], Ms);
          as.on("end", (ss => {
            as.loop(ss) || this.forget(ss)
          })), as.on("stop", (ss => {
            this.forget(ss)
          })), as.on("play", (ss => {
            this.live.has(ss) && this.started.add(ss)
          })), as.on("loaderror", (ss => {
            if ("loaded" !== as.state()) {
              this.failed.add(as);
              for (const [ss, Ms] of this.live) Ms.howl === as && this.forget(ss)
            } else "number" === typeof ss && this.forget(ss)
          })), this.howls.set(qs, as), Ps = as
        }
        return Ps
      }
      setRel(ss, Ms) {
        const qs = this.live.get(ss);
        qs && (sq(qs), qs.fadeMs = 0, qs.rel = wM(Ms), qs.gain = qs.rel * this.master, qs.howl.volume(qs.gain, ss))
      }
      fade(ss, Ms, qs, Ps) {
        const as = this.live.get(ss);
        if (!as) return;
        sq(as);
        const {
          howl: Ys
        } = as, bs = this.gainNow(as);
        as.rel = wM(Ms), as.gain = as.rel * this.master;
        const gs = qs > 0 ? Math.min(qs, 65535) : 0,
          vs = "loaded" !== Ys.state() || Ys._playLock,
          Fs = 0 === gs || bs === as.gain || vs && Ys._queue.some((ss => "fade" === ss.event));
        as.fadeMs = Fs ? 0 : gs, Fs ? Ys.volume(as.gain, ss) : (as.fadeFrom = bs, as.fadeAt = this.now(), Ys.fade(bs, as.gain, gs, ss)), Ps && (Fs ? Ys.stop(ss) : as.stopTimer = setTimeout((() => {
          as.stopTimer = void 0, Ys.stop(ss)
        }), gs))
      }
      gainNow(ss) {
        if (ss.fadeMs > 0) {
          const Ms = (this.now() - ss.fadeAt) / ss.fadeMs;
          if (Ms < 1) return ss.fadeFrom + (ss.gain - ss.fadeFrom) * Math.max(0, Ms);
          ss.fadeMs = 0
        }
        return ss.gain
      }
      forget(ss) {
        this.started.delete(ss);
        const Ms = this.live.get(ss);
        Ms && (sq(Ms), this.live.delete(ss), 0 !== Ms.handle && this.core.get(Ms.handle) === ss && this.core.delete(Ms.handle))
      }
    }

    function mM(ss, Ms) {
      return 2 * ss + (Ms ? 1 : 0)
    }

    function sq(ss) {
      void 0 !== ss.stopTimer && (clearTimeout(ss.stopTimer), ss.stopTimer = void 0)
    }
    var Mq = qs(44144),
      qq = qs(42234);
    class Pq {
      constructor(ss, Ms, qs, Ps) {
        this.key = ss, this.model = Ms, this.host = Ps, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.dFs = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.kB = !1, this.capacity = Math.max(1, Math.ceil(qs)), this.records = new Float32Array(this.capacity * oM.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Bs.ic.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Ps.cmd())
      }
      setOrigin(ss, Ms, qs) {
        this.origin[0] = ss, this.origin[1] = Ms, this.origin[2] = qs
      }
      markDirty(ss) {
        !this.kB && ss >= 0 && ss < this.capacity && ss < Bs.ic.Max && this.mB(ss, ss + 1)
      }
      commit(ss) {
        if (this.kB) return;
        (ss = Math.min(Math.max(Math.floor(ss), 0), this.capacity, Bs.ic.Max)) > this.count && this.mB(this.count, ss), this.count = ss;
        const {
          origin: Ms,
          sentOrigin: qs,
          dirtyList: Ps
        } = this, as = this.dFs !== ss, Ys = qs[0] !== Ms[0] || qs[1] !== Ms[1] || qs[2] !== Ms[2];
        if (0 === Ps.length && !as && !Ys) return;
        const bs = this.host.cmd();
        if (!bs || !this.make(bs)) return;
        const gs = Ps.length,
          {
            records: vs,
            tailView: Fs
          } = this;
        for (let zs = 0; zs < gs; zs++) {
          const ss = Ps[zs],
            Ms = ss * oM.e,
            qs = zs * Bs.ic.Bytes,
            as = 0 !== vs[Ms + oM.f] ? Bs.ic.Hidden : 0;
          Fs.setUint32(qs, (ss | as) >>> 0, !0), Fs.setFloat32(qs + 4, vs[Ms], !0), Fs.setFloat32(qs + 8, vs[Ms + 1], !0), Fs.setFloat32(qs + 12, vs[Ms + 2], !0)
        }
        if ((0, Bs.He)(bs, 0, this.key, ss, Ms, gs, this.tailOf(gs))) {
          for (let ss = 0; ss < gs; ss++) this.isDirty[Ps[ss]] = 0;
          Ps.length = 0, this.dFs = ss, qs[0] = Ms[0], qs[1] = Ms[1], qs[2] = Ms[2]
        }
      }
      grow(ss) {
        (ss = Math.ceil(ss)) <= this.capacity || this.kB || (this.records = (0, qq.c)(this.records, new Float32Array(ss * oM.e)), this.isDirty = (0, qq.c)(this.isDirty, new Uint8Array(ss)), this.tail = new Uint8Array(ss * Bs.ic.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ss)
      }
      dispose() {
        this.kB || (this.kB = !0, this.host.kB(this, this.made ? this.key : null))
      }
      make(ss) {
        if (!this.made && ss) {
          const {
            item: Ms,
            scale: qs,
            yaw: Ps
          } = this.model;
          this.made = (0, Bs.Ne)(ss, 0, this.key, Ms, qs, Ps)
        }
        return this.made
      }
      tailOf(ss) {
        const Ms = ss * Bs.ic.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Ms || (this.tailCut = this.tail.subarray(0, Ms)), this.tailCut
      }
      mB(ss, Ms) {
        const {
          dirtyList: qs,
          isDirty: Ps
        } = this;
        for (let as = ss; as < Ms; as++) 0 === Ps[as] && (Ps[as] = 1, qs.push(as))
      }
    }
    var aq = qs(763),
      Yq = qs(45351);
    const bq = new TextEncoder,
      gq = new Uint8Array(0),
      vq = [0, 0, 0];
    class Fq {
      constructor(ss, Ms) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ss,
          serverId: Ms,
          owes: ss => {
            this.owing.add(ss)
          },
          settled: (ss, Ms) => {
            this.owing.delete(ss), Ms && this.live.delete(ss)
          }
        }
      }
      create(ss, Ms) {
        return qs = ss, aq.p.includes(qs) ? this.add({
          lifeform: zs.o.indexOf(ss)
        }, Ms) : null;
        var qs
      }
      createCosmetic(ss, Ms) {
        const qs = Yq.COSMETIC_MODEL_KEYS.get(ss);
        return void 0 === qs ? null : this.add({
          attachment: qs
        }, Ms)
      }
      add(ss, Ms) {
        const qs = new zq(++this.keys, ss, Ms, this.host);
        return this.live.add(qs), qs
      }
      disposeAll() {
        for (const ss of [...this.live]) ss.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ss = this.host.cmd();
        for (const Ms of this.owing)
          if (!Ms.sync(ss)) return
      }
    }
    class zq {
      constructor(ss, Ms, qs, Ps) {
        this.key = ss, this.source = Ms, this.scale = qs, this.host = Ps, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = gq, this.perch = null, this.owed = 1, this.kB = !1, this.sync()
      }
      setPose(ss, Ms) {
        this.kB || (this.feet[0] = ss[0], this.feet[1] = ss[1], this.feet[2] = ss[2], this.yaw = Ms, this.owed |= 2, this.sync())
      }
      setVisible(ss) {
        this.kB || ss === this.visible || (this.visible = ss, this.owed |= 4, this.sync())
      }
      setClip(ss) {
        this.kB || ss === this.clip || (this.clip = ss, this.clipBytes = null === ss ? gq : bq.encode(ss), this.owed |= 16, this.sync())
      }
      setPerch(ss) {
        this.kB || (this.perch = ss, this.owed |= 32, this.sync())
      }
      dispose() {
        this.kB || (this.kB = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ss) ? (this.host.settled(this, this.kB), !0) : (this.host.owes(this), !1)
      }
      write(ss) {
        if (!ss) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Bs.Te)(ss, 0, this.key, this.source.lifeform, this.scale) : (0, Bs.ne)(ss, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Ms,
          perch: qs
        } = this, Ps = (2 & Ms ? Bs.Hc.Pose : 0) | (4 & Ms ? Bs.Hc.Visible : 0) | (16 & Ms ? Bs.Hc.Clip : 0) | (32 & Ms ? Bs.Hc.Perch : 0);
        if (0 !== Ps) {
          var as, Ys;
          if (!(0, Bs.Qe)(ss, 0, this.key, Ps, this.visible ? 1 : 0, qs ? 1 : 0, this.feet, this.yaw, qs ? this.host.serverId(qs.ss) : 0, null !== (as = null === qs || void 0 === qs ? void 0 : qs.offset) && void 0 !== as ? as : vq, null !== (Ys = null === qs || void 0 === qs ? void 0 : qs.yaw) && void 0 !== Ys ? Ys : 0, 16 & Ms ? this.clipBytes : gq)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Bs.Oe)(ss, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Xq = qs(44341);

    function dq(ss, Ms, qs, Ps) {
      return (0, Xq.d)(), (0, Bs.Ff)(ss, Ms, qs, Ps)
    }
    var oq = qs(44132),
      Bq = qs(44354);
    const Oq = [0, 0, 0],
      Jq = [0, 0, 0],
      iq = [0, 0, 0],
      Dq = [0, 0, 0],
      tq = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Gq = [0, 0, 0],
      Zq = [0, 0],
      Uq = [1, 1, 1],
      Qq = 1 / 3;
    const Wq = BM.g;

    function Eq(ss) {
      const Ms = BM.c[ss],
        qs = Ms && BM.g[Ms.mainMultiblock];
      return qs && {
        main: qs,
        x: Ms.compX,
        y: Ms.compY,
        z: Ms.compZ
      }
    }

    function cq(ss) {
      if (null === ss || void 0 === ss) return Bs.Oc;
      const Ms = +ss;
      return Number.isInteger(Ms) && Ms >= -2147483648 && Ms <= 2147483647 && String(Ms) === String(ss) ? Ms : Bs.Oc
    }

    function Sq(ss, Ms, qs) {
      return (0, Bs.Mf)(ss, 0, Ms, null !== qs && void 0 !== qs ? qs : Number.NaN)
    }
    class pq {
      constructor(ss) {
        this.deps = ss, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Fq((() => this.deps.cmd()), cq), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new tM.e((ss => {
          const Ms = this.deps.sendCmd();
          null !== Ms && dq(Ms, 0, oq.b.GameCodeMessage, (0, fs.f)((0, oq.x)(ss)))
        }), (() => this.deps.connectionSuspended()), tM.h), this.poolHost = {
          cmd: () => this.deps.cmd(),
          kB: (ss, Ms) => {
            this.livePools.delete(ss), null !== Ms && (this.owedFrees.push(Ms), this.flushOwed())
          }
        }, this.api = ss.api, this.live = ss.live, this.chunks = ss.chunks, this.items = ss.items, this.tables = ss.tables
      }
      isLocal(ss) {
        return null !== ss && void 0 !== ss && +ss === this.api.localId
      }
      assertLocal(ss, Ms) {
        if (!this.isLocal(ss)) throw new Error(`Attempted to ${Ms} for a player that is not the local player`)
      }
      wG(ss) {
        const Ms = this.api.wG(ss);
        if (!Ms) throw new Error(`Entity ${ss} has no replicated position`);
        return Ms
      }
      checkValid(ss) {
        return !!this.deps.isSessionLive() && (null === ss || void 0 === ss || this.api.checkValid(ss))
      }
      isAlive(ss) {
        return !1 !== this.api.isAlive(ss)
      }
      getItemStat(ss, Ms, qs) {
        return this.isLocal(ss) || null !== ss && "Player" === this.api.getEntityType(ss) ? this.tables.getItemStat(Ms, qs) : this.tables.getDefaultItemStat(Ms, qs)
      }
      getClientOption(ss, Ms) {
        return this.assertLocal(ss, "get a client option"), this.tables.getClientOption(Ms)
      }
      openShop(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ss, "open shop"), bs.l.ez("showShopFromServer", {
          toggle: Ms,
          QM: qs
        }, !0)
      }
      sendMessage(ss, Ms, qs) {
        this.assertLocal(ss, "send a message");
        const Ps = "string" === typeof Ms ? [{
          str: Ms,
          style: qs
        }] : Ms;
        bs.l.ez("chat", {
          content: Ps
        }, !0)
      }
      getEntityType(ss) {
        return this.api.getEntityType(ss)
      }
      getEntityName(ss) {
        const Ms = cq(ss);
        return Ms === Bs.Oc ? void 0 : (0, Mq.f)(this.api, Ms)
      }
      hasEffect(ss, Ms) {
        const qs = cq(ss);
        return qs !== Bs.Oc && (0, Mq.e)(this.api, qs, Ms)
      }
      getMetaInfo(ss) {
        return this.tables.getMetaInfo(ss)
      }
      getPlayerDbId(ss) {
        return this.assertLocal(ss, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ss, Ms, qs) {
        if (!this.chunks.dataCleared(ss, Ms, qs)) return (0, Mq.d)(this.api, ss, Ms, qs)
      }
      NJ(ss, Ms, qs, Ps) {
        this.setBlockId(ss, Ms, qs, this.tables.getItemId(Ps))
      }
      setOtherEntitySetting(ss, Ms, qs, Ps) {
        if (!this.isLocal(ss)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Bs.bd, qs)) throw new Error(`Unknown other-entity setting ${qs}`);
        const as = Bs.bd[qs],
          Ys = cq(Ms);
        if (Ys === Bs.Oc || !this.deps.beforeWrite()) return;
        const bs = (0, fs.f)(Ps);
        if (bs.length > 16384) throw new Error(`The other-entity setting ${qs}'s value is over 16384 bytes`);
        const gs = this.api.memoryView(Uint8Array, this.api.scratch(), bs.length, "set_other_entity_setting's value");
        gs && (gs.set(bs), this.api.queries.setOtherEntitySetting(Ys, as, bs.length))
      }
      getPositionView(ss) {
        return this.live.position(+ss)
      }
      readDrawnPosition(ss, Ms) {
        return this.api.readDrawnPosition(cq(ss), Ms)
      }
      getDrawnHeading(ss) {
        const Ms = this.drawnEntity(ss);
        if (!Ms) return null;
        if (1 === Bs.ob.headingIsDrawn(Ms, 0)) return Bs.ob.heading(Ms, 0);
        const qs = this.api.apiView;
        return this.isLocal(ss) && 0 === (Bs.u.playerFlags(qs, 0) & Bs.zd.FreeCam) ? Bs.u.heading(qs, 0) : null
      }
      getDrawnEyeHeight(ss) {
        const Ms = this.drawnEntity(ss),
          qs = Ms ? Bs.ob.eyeHeight(Ms, 0) : 0;
        return qs > 0 ? qs : null
      }
      isArmourPartWorn(ss, Ms) {
        const qs = this.drawnEntity(ss);
        return null !== qs && 0 !== (Bs.ob.armourWorn(qs, 0) & 1 << zs.e.indexOf(Ms))
      }
      drawnEntity(ss) {
        const Ms = cq(ss);
        return Ms === Bs.Oc || this.api.queries.directorEntity(Ms) < Bs.ob.BYTES ? null : this.api.scratchData(Bs.ob.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ss) {
        const Ms = cq(ss);
        return Ms !== Bs.Oc && 1 === this.api.queries.entityDrawn(Ms)
      }
      getPlayerIds() {
        return Bq.g.ids()
      }
      getPlayerCosmetics(ss) {
        var Ms;
        return null !== (Ms = (0, Bq.i)(ss)) && void 0 !== Ms ? Ms : null
      }
      getLocalPlayerMovement() {
        const ss = Bs.u.playerFlags(this.api.apiView, 0);
        return 0 === (ss & Bs.zd.Replay) && this.api.readDrawnPosition(this.api.localId, iq) ? {
          onGround: 0 !== (ss & Bs.zd.OnGround),
          jumpHeld: 0 !== (ss & Bs.zd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, OM.y)(this.deps.localPhysicsType())
      }
      DYs(ss) {
        return this.isLocal(ss) ? this.items.fb() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ss, Ms;
        return "Gun" === (null === (ss = this.aliveHeld()) || void 0 === ss || null === (Ms = ss.typeObj) || void 0 === Ms ? void 0 : Ms.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.fb()
      }
      isCrosshairShown() {
        var ss, Ms;
        const qs = (0, iM.c)(Ps.d.get("crosshairGameView"), Ps.d.get("crosshairShownOverride"));
        if (null !== qs) return qs;
        const as = null === (ss = this.aliveHeld()) || void 0 === ss ? void 0 : ss.typeObj,
          Ys = "Gun" === (null === as || void 0 === as ? void 0 : as.type),
          bs = Ys || !0 === (null === as || void 0 === as ? void 0 : as.showsAimingUi),
          gs = 0 === (Bs.u.playerFlags(this.api.apiView, 0) & Bs.zd.ZoomFirstPerson),
          vs = null !== (Ms = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Ms ? Ms : null;
        return (0, iM.h)({
          gun: Ys,
          aimable: bs
        }, gs, (0, DM.b)(), vs)
      }
      setCrosshairShown(ss) {
        Ps.d.set({
          crosshairShownOverride: ss
        })
      }
      getInventoryFreeSlotCount(ss) {
        return this.isLocal(ss) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ss) {
        return this.isLocal(ss) ? this.items.selectedSlot : null
      }
      getItemSlot(ss, Ms) {
        return this.isLocal(ss) ? this.items.slot(Ms) : null
      }
      swapInventorySlots(ss, Ms) {
        return this.items.swap(ss, Ms)
      }
      isPlayerCrouching(ss) {
        if (this.isLocal(ss)) return 0 !== (Bs.u.playerFlags(this.api.apiView, 0) & Bs.zd.Crouching);
        const Ms = cq(ss);
        return Ms !== Bs.Oc && 1 === this.api.queries.entityCrouching(Ms)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Bs.u.playerFlags(this.api.apiView, 0) & Bs.zd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.yPs()
      }
      getActionRay() {
        const ss = this.api.apiView;
        for (let Ms = 0; Ms < 3; Ms++) tq.origin[Ms] = Bs.u.Yas(ss, 0, Ms), tq.direction[Ms] = Bs.u.actionDir(ss, 0, Ms);
        return tq
      }
      canModifyBlockAt(ss, Ms, qs) {
        return 1 === this.api.queries.canModify(ss, Ms, qs)
      }
      isSolidToPlayerBlockId(ss) {
        return this.tables.isSolidBlockId(ss) && !this.chunks.isWalkThrough(ss)
      }
      blockNameToBlockId(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ss, Ms)
      }
      blockIdToBlockName(ss) {
        return this.tables.nameOfId(ss)
      }
      Las(ss, Ms, qs, Ps, as) {
        return 1 === this.api.queries.terrainBlocked(Ps, ss, Ms, qs, cq(null !== as && void 0 !== as ? as : null))
      }
      getChunkVersion(ss, Ms, qs) {
        return this.chunks.version(ss, Ms, qs)
      }
      scanBlocks(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        return this.chunks.scan(ss, Ms, qs, Ps, as, Ys, bs, gs)
      }
      readColumnTops(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        this.chunks.columnTops(ss, Ms, qs, Ps, as, Ys, bs, gs, vs)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ss, Ms, qs) {
        return this.chunks.isLoaded(ss, Ms, qs)
      }
      getBlockId(ss, Ms, qs) {
        return this.chunks.Jz(ss, Ms, qs)
      }
      playSound(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ss)) return null;
        const bs = this.playSoundFrom(Ms, qs, as, Ys);
        return 1 === Ps ? bs : bs.rate(Ps)
      }
      preloadSounds(ss) {
        var Ms, qs;
        null === (Ms = (qs = this.deps).preloadSounds) || void 0 === Ms || Ms.call(qs, ss)
      }
      prepareSoundMuffle(ss) {
        (0, ZM.g)(ss)
      }
      playSoundFrom(ss, Ms, qs, Ps) {
        var as, Ys;
        const bs = this.deps.playSound;
        if (!bs) return AM.b;
        const gs = null === qs || void 0 === qs ? void 0 : qs.NY,
          vs = null !== (as = null === qs || void 0 === qs ? void 0 : qs.maxHearDist) && void 0 !== as ? as : JM.h,
          Fs = null !== (Ys = null === qs || void 0 === qs ? void 0 : qs.refDistance) && void 0 !== Ys ? Ys : JM.i;
        let zs = null;
        if (Array.isArray(gs)) Oq[0] = gs[0], Oq[1] = gs[1], Oq[2] = gs[2], zs = Oq;
        else if (void 0 !== gs && null !== gs) {
          const ss = cq(gs);
          if (!this.api.isLocal(ss)) {
            if (!this.api.readPosition(ss, Oq)) return AM.b;
            zs = Oq
          }
        }
        return bs(ss, Ms, zs, zs && this.ear(), vs, Fs, Ps)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Jq)) Jq[1] += NM;
        else {
          const ss = this.api.apiView;
          if (0 === Bs.u.viewProj(ss, 0, 3) && 0 === Bs.u.viewProj(ss, 0, 7) && 0 === Bs.u.viewProj(ss, 0, 11)) return null;
          for (let Ms = 0; Ms < 3; Ms++) Jq[Ms] = Bs.u.eye(ss, 0, Ms)
        }
        return Number.isFinite(Jq[0] + Jq[1] + Jq[2]) ? Jq : null
      }
      setBlockId(ss, Ms, qs, Ps) {
        if (!Number.isInteger(Ps) || Ps < 0 || Ps > 65535) throw new Error(`Invalid block id ${Ps}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ss, Ms, qs)) return;
        const as = Math.floor(ss),
          Ys = Math.floor(Ms),
          bs = Math.floor(qs),
          gs = this.predictedCells(as, Ys, bs, Ps);
        if (1 === this.api.queries.NJ(as, Ys, bs, Ps)) {
          for (let ss = 0; ss < gs.length; ss += 5) this.chunks.setOverlay(gs[ss], gs[ss + 1], gs[ss + 2], gs[ss + 3], 1 === gs[ss + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(ss, Ms) {
        return this.deps.particles.create(ss, Ms)
      }
      playParticleEffect(ss) {
        this.deps.particles.playEffect(ss)
      }
      burstParticlePreset(ss, Ms, qs) {
        this.deps.particles.burstPreset(ss, Ms, qs)
      }
      createGameMesh(ss, Ms, qs) {
        const Ps = ++this.meshKeys,
          as = this.deps.cmd();
        if (!as) return Ps;
        const {
          look: Ys,
          colour: bs
        } = function(ss) {
          switch (ss.kind) {
            case void 0:
            case "flatEmissive":
              return ss.onTop ? {
                look: Bs.Sb.FlatOnTop,
                colour: [...ss.rgb, ss.alpha]
              } : ss.opaque ? {
                look: Bs.Sb.FlatOpaque,
                colour: [...ss.rgb, 1]
              } : {
                look: Bs.Sb.Flat,
                colour: [...ss.rgb, ss.alpha]
              };
            case "chevronPath":
              return {
                look: Bs.Sb.Chevrons, colour: [...(0, GM.b)(ss.colour), ss.alpha]
              };
            case "furnaceFire":
              return {
                look: Bs.Sb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Ms), gs = Math.floor(ss.positions.length / 3), vs = function(ss, Ms) {
          const qs = Math.floor(ss.positions.length / 3),
            Ps = ss.indices.length,
            as = qs * (Ms ? 5 : 3),
            Ys = new Uint8Array(4 * (as + Ps)),
            bs = new DataView(Ys.buffer);
          for (let Fs = 0; Fs < 3 * qs; Fs++) bs.setFloat32(4 * Fs, ss.positions[Fs], !0);
          if (Ms) {
            var gs;
            const Ms = null !== (gs = ss.uvs) && void 0 !== gs ? gs : [];
            for (let ss = 0; ss < 2 * qs; ss++) {
              var vs;
              bs.setFloat32(4 * (3 * qs + ss), null !== (vs = Ms[ss]) && void 0 !== vs ? vs : 0, !0)
            }
          }
          for (let Fs = 0; Fs < Ps; Fs++) bs.setUint32(4 * (as + Fs), ss.indices[Fs], !0);
          return Ys
        }(ss, (0, oM.j)(Ms));
        return (0, Bs.ve)(as, 0, Ps, Ys, bs, qs, gs, ss.indices.length, vs) && this.liveMeshes.add(Ps), Ps
      }
      setGameMesh(ss, Ms) {
        var qs;
        const Ps = this.deps.cmd();
        if (!Ps) return;
        let as = 0;
        Ms.anchor && (as |= Bs.Tb.Anchor, Gq[0] = Ms.anchor[0], Gq[1] = Ms.anchor[1], Gq[2] = Ms.anchor[2]), void 0 !== Ms.visible && (as |= Bs.Tb.Visible), Ms.uvOffset && (as |= Bs.Tb.UvOffset, Zq[0] = Ms.uvOffset[0], Zq[1] = Ms.uvOffset[1]);
        const Ys = null !== (qs = Ms.visibility) && void 0 !== qs ? qs : 1;
        void 0 !== Ms.visibility && (as |= Bs.Tb.Visibility), Ms.scale && (as |= Bs.Tb.Scale, Uq[0] = Ms.scale[0], Uq[1] = Ms.scale[1], Uq[2] = Ms.scale[2]), 0 !== as && (0, Bs.Be)(Ps, 0, ss, as, Ms.visible ? 1 : 0, Gq, Zq, Ys, Uq)
      }
      disposeGameMesh(ss) {
        const Ms = this.deps.cmd();
        Ms && !(0, Bs.ze)(Ms, 0, ss) || this.liveMeshes.delete(ss)
      }
      hasPackModel(ss) {
        var Ms, qs, Ps;
        return null !== (Ms = null === (qs = (Ps = this.deps).hasPackModel) || void 0 === qs ? void 0 : qs.call(Ps, ss)) && void 0 !== Ms && Ms
      }
      disposeGameOutput() {
        const ss = ss => {
          try {
            ss()
          } catch (Ms) {
            console.error("Error freeing client game output", Ms)
          }
        };
        for (const Ms of [...this.liveMeshes]) ss((() => {
          this.disposeGameMesh(Ms)
        }));
        for (const Ms of [...this.livePools]) ss((() => {
          Ms.dispose()
        }));
        ss((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), ss((() => {
          this.setGroundArrowStyle(null)
        })), ss((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), ss((() => {
          this.setCrosshairShown(null)
        })), ss((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), ss((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(ss, Ms) {
        const qs = this.tables.idOf(ss.item);
        if (void 0 === qs) return null;
        const Ps = new Pq(++this.poolKeys, {
          item: qs,
          scale: ss.scale,
          yaw: ss.yaw
        }, Ms, this.poolHost);
        return this.livePools.add(Ps), Ps
      }
      createMobModel(ss, Ms) {
        return this.mobModels.create(ss, Ms)
      }
      createCosmeticModel(ss, Ms) {
        return this.mobModels.createCosmetic(ss, Ms)
      }
      setRouteChevrons(ss) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ss || 0 === ss.cells.length) return;
        const Ms = `${ss.colour} ${ss.alpha}`;
        Ms !== this.routeLook && (this.routeLook = Ms, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ss) {
          const [Ms, qs, Ps] = ss[0].pos, as = [], Ys = [], bs = [];
          return ss.forEach(((ss, gs) => {
            let {
              pos: vs,
              way: [Fs, zs]
            } = ss;
            const Xs = vs[0] - Ms + .5,
              ds = vs[1] - qs + .04,
              os = vs[2] - Ps + .5,
              [Bs, Os] = [.35 * -zs, .35 * Fs],
              [is, Ds] = [gs * Qq, (gs + 1) * Qq],
              ts = as.length / 3;
            as.push(Xs - .5 * Fs + Bs, ds, os - .5 * zs + Os), as.push(Xs - .5 * Fs - Bs, ds, os - .5 * zs - Os), as.push(Xs + .5 * Fs + Bs, ds, os + .5 * zs + Os), as.push(Xs + .5 * Fs - Bs, ds, os + .5 * zs - Os), Ys.push(0, is, 1, is, 0, Ds, 1, Ds), bs.push(ts, ts + 1, ts + 2, ts + 1, ts + 3, ts + 2)
          })), {
            positions: as,
            uvs: Ys,
            indices: bs
          }
        }(ss.cells), {
          kind: "chevronPath",
          colour: ss.colour,
          alpha: ss.alpha
        }, ss.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ss) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ss, 250) / 1e3 * 1.2 * Qq) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(ss) {
        this.pendingStyle = ss, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const ss = this.owedFrees;
        if (0 === ss.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const Ms = this.deps.cmd();
        if (!Ms) return ss.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let qs = 0;
        for (; qs < ss.length && (0, Bs.Je)(Ms, 0, ss[qs]);) qs++;
        ss.splice(0, qs);
        const Ps = this.pendingStyle;
        if (void 0 !== Ps) {
          (Ps ? (0, Bs.Of)(Ms, 0, Ps.width, Ps.alpha, 1, Ps.endAtSolidFace ? 1 : 0) : (0, Bs.Of)(Ms, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const as = this.pendingFar;
        void 0 !== as && (0, Bs.Jf)(Ms, 0, null !== as && void 0 !== as ? as : 0, null === as ? 1 : 0) && (this.pendingFar = void 0);
        const Ys = this.pendingTurn;
        void 0 !== Ys && (0, Bs.he)(Ms, 0, Ys.direction, Ys.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(ss, Ms) {
        const qs = this.deps.cmd(),
          Ps = cq(ss);
        qs && Ps !== Bs.Oc && (0, Bs.Vf)(qs, 0, Ps, Ms)
      }
      setFacingTolerance(ss, Ms) {
        const qs = this.deps.cmd(),
          Ps = cq(ss);
        qs && Ps !== Bs.Oc && Sq(qs, Ps, Ms)
      }
      forEachEntity(ss) {
        const {
          api: Ms
        } = this;
        for (let qs = 0; qs < Ms.idStr.length; qs++) {
          const Ps = Ms.idStr[qs];
          null === Ps || Us(Ms.kinds[qs]) || ss(Ps)
        }
      }
      getEntityInfo(ss) {
        return this.deps.entityInfo.get(ss)
      }
      isEntityInteractable(ss) {
        const Ms = cq(ss);
        return Ms !== Bs.Oc && 1 === this.api.queries.entityInteractable(Ms)
      }
      isLocalPlayer(ss) {
        return this.isLocal(ss)
      }
      getLineOwner(ss) {
        var Ms;
        const qs = null === (Ms = this.deps.entityInfo.get(ss)) || void 0 === Ms ? void 0 : Ms.meshOpts;
        if (!qs) return null;
        try {
          const {
            lineToEId: ss
          } = JSON.parse(qs);
          return null !== ss && void 0 !== ss ? ss : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ss = this.api.apiView;
        return Dq[0] = Bs.u.eye(ss, 0, 0), Dq[1] = Bs.u.eye(ss, 0, 1), Dq[2] = Bs.u.eye(ss, 0, 2), Dq
      }
      getCameraFar() {
        return Bs.u.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ss) {
        null !== ss && (this.farSet = !0), this.pendingFar = ss, this.flushOwed()
      }
      turnCamera(ss, Ms) {
        this.writeTurn({
          direction: [ss[0], ss[1], ss[2]],
          ms: Ms
        })
      }
      writeTurn(ss) {
        const Ms = this.deps.cmd();
        this.pendingTurn = Ms && !(0, Bs.he)(Ms, 0, ss.direction, ss.ms) ? ss : void 0
      }
      clearPickupDelay(ss) {
        const Ms = this.deps.cmd(),
          qs = cq(ss);
        Ms && qs !== Bs.Oc && (0, Bs.je)(Ms, 0, qs)
      }
      sendChat(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const qs = this.deps.sendCmd();
        return null !== qs && dq(qs, 0, oq.b.Chat, (0, fs.f)((0, oq.n)({
          pz: ss,
          Kz: Ms
        })))
      }
      sendMessageToServer(ss, Ms) {
        this.gameMessages.push(ss, Ms)
      }
      predictedCells(ss, Ms, qs, Ps) {
        const as = this.chunks,
          Ys = [],
          bs = (ss, Ms, qs, Ps, as) => {
            Ys.push(ss, Ms, qs, Ps, this.tables.blockRootId(as) === this.tables.blockRootId(Ps) ? 0 : 1)
          },
          gs = as.Jz(ss, Ms, qs),
          vs = Eq(gs);
        if (vs) {
          const [Ps, Ys, Fs] = [ss - vs.x, Ms - vs.y, qs - vs.z], zs = Wq[as.Jz(Ps, Ys, Fs)], Xs = null === zs || void 0 === zs ? void 0 : zs.positions.some((ss => ss.id === gs && ss.x === vs.x && ss.y === vs.y && ss.z === vs.z));
          for (const ss of (Xs && zs ? zs : vs.main).positions) as.Jz(Ps + ss.x, Ys + ss.y, Fs + ss.z) === ss.id && bs(Ps + ss.x, Ys + ss.y, Fs + ss.z, 0, ss.id)
        }
        const Fs = Eq(Ps);
        if (Fs)
          for (const Xs of Fs.main.positions) {
            const [Ps, Ys, gs] = [ss + Xs.x - Fs.x, Ms + Xs.y - Fs.y, qs + Xs.z - Fs.z];
            bs(Ps, Ys, gs, Xs.id, as.Jz(Ps, Ys, gs))
          } else bs(ss, Ms, qs, Ps, gs);
        const zs = this.tables;
        if ((0 !== zs.attachedTopOf(gs) || 0 !== zs.attachedTopOf(Ps)) && as.isLoaded(ss, Ms + 1, qs)) {
          let vs = as.Jz(ss, Ms + 1, qs);
          for (let Ps = 0; Ps < Ys.length; Ps += 5) Ys[Ps] === ss && Ys[Ps + 1] === Ms + 1 && Ys[Ps + 2] === qs && (vs = Ys[Ps + 3]);
          const Fs = this.attachedTopWrite(gs, Ps, vs);
          void 0 !== Fs && bs(ss, Ms + 1, qs, Fs, vs)
        }
        return Ys
      }
      attachedTopWrite(ss, Ms, qs) {
        const Ps = this.tables,
          as = Ps.attachedTopOf(ss),
          Ys = Ps.attachedTopOf(Ms),
          bs = 0 !== as && 0 !== qs && Ps.blockRootId(qs) === Ps.blockRootId(as);
        return 0 !== as && 0 !== Ys && Ps.blockRootId(ss) === Ps.blockRootId(Ms) ? bs && qs !== Ys ? Ys : void 0 : 0 === Ys || !bs && 0 !== qs ? bs ? 0 : void 0 : Ys
      }
    }
    const Hq = Bs.cc + Bs.gc * Bs.oc.BYTES,
      Kq = 2147483647,
      nq = new TextDecoder,
      Iq = new TextEncoder,
      kq = Object.freeze({
        kb: 0,
        zv: null,
        amountAddedToSlot: 0
      }),
      xq = new Proxy({}, {
        get: () => () => Bs.Zc
      });

    function Lq(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 65535
    }

    function Tq(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }
    class lq {
      constructor(ss) {
        this.deps = ss, this.kM = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Bs.gc), this.ids = new Uint16Array(Bs.gc), this.amounts = new Uint16Array(Bs.gc), this.attrRead = new Float64Array(Bs.gc).fill(-1), this.stale = new Uint16Array(Bs.gc), this.staleVersion = new Uint32Array(Bs.gc), this.instances = new Uint32Array(Bs.gc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(ss) {
        var Ms;
        return Number.isInteger(ss) && ss >= 0 && ss < this.len && 0 !== this.ids[ss] && null !== (Ms = this.facades[ss]) && void 0 !== Ms ? Ms : null
      }
      fb() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ss = [];
        for (let Ms = 0; Ms < Math.min(Bs.kd, this.len); Ms++) ss.push(this.slot(Ms));
        return ss
      }
      freeSlots() {
        let ss = 0;
        for (let Ms = 0; Ms < Math.min(Bs.kd - Bs.j, this.len); Ms++) 0 === this.ids[Ms] && ss++;
        return ss
      }
      amountOf(ss) {
        let Ms = 0;
        for (let Ps = 0; Ps < Math.min(Bs.kd, this.len); Ps++) {
          const as = this.slot(Ps);
          var qs;
          if ((null === as || void 0 === as ? void 0 : as.name) === ss) Ms += null !== (qs = as.amount) && void 0 !== qs ? qs : 1
        }
        return Ms
      }
      instance(ss) {
        var Ms;
        return null !== (Ms = this.instances[ss]) && void 0 !== Ms ? Ms : 0
      }
      watch(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      touch() {
        this.version++
      }
      flush(ss) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const qs of [...this.listeners]) try {
            qs()
          } catch (Ms) {
            ss(Ms)
          }
        }
      }
      chestOpened(ss, Ms, qs) {
        this.kM[0] = ss, this.kM[1] = Ms, this.kM[2] = qs, this.version++
      }
      refresh() {
        const ss = this.deps.api.apiView,
          Ms = Bs.u.inventoryViewPtr(ss, 0),
          qs = Bs.u.inventoryVersion(ss, 0),
          Ps = Bs.u.selectedSlot(ss, 0);
        Ps !== this.selected && (this.selected = Ps, this.version++);
        const as = Bs.u.slotIcon(ss, 0);
        if (as !== this.slotIconId && (this.slotIconId = as, this.iconChanged = !0), Ms === this.viewPtr && qs === this.viewVersion) return;
        this.viewPtr = Ms, this.viewVersion = qs;
        const Ys = this.deps.api.memoryData(Ms, Hq, 4, "the inventory view"),
          bs = Ys ? Math.min(Ys.getUint32(0, !0), Bs.gc) : 0;
        bs !== this.len && (this.len = bs, this.version++);
        let gs = 0;
        for (let vs = 0; vs < Bs.gc; vs++) {
          const ss = Bs.cc + vs * Bs.oc.BYTES,
            Ms = null !== Ys && vs < bs ? Bs.oc.item(Ys, ss) : 0;
          if (0 === Ms || null === Ys) {
            0 !== this.ids[vs] && (this.ids[vs] = 0, this.attrRead[vs] = -1, this.instances[vs]++, this.version++);
            continue
          }
          const qs = Bs.oc.amount(Ys, ss),
            Ps = Bs.oc.attrVersion(Ys, ss);
          Ms === this.ids[vs] && qs === this.amounts[vs] || this.fill(vs, Ms, qs), Ps !== this.attrRead[vs] && (this.stale[gs] = vs, this.staleVersion[gs] = Ps, gs++)
        }
        gs > 0 && this.fetchAttributes(gs)
      }
      fill(ss, Ms, qs) {
        const {
          tables: Ps
        } = this.deps, as = Ms !== this.ids[ss];
        let Ys = this.facades[ss];
        Ys || (Ys = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ss] = Ys), as && (Ys.name = Ps.nameOfId(Ms), Ys.typeObj = Ps.itemType(Ms), Ys.attributes = {
          customAttributes: {}
        }, this.attrRead[ss] = -1, this.instances[ss]++), Ys.amount = 0 === qs ? null : qs, this.ids[ss] = Ms, this.amounts[ss] = qs, this.version++
      }
      fetchAttributes(ss) {
        const {
          api: Ms,
          onError: qs
        } = this.deps, Ps = Ms.memoryView(Uint16Array, Ms.scratch(), ss, "item_attributes_batch's slots");
        if (!Ps) return void this.markRead(ss);
        Ps.set(this.stale.subarray(0, ss));
        const as = Ms.queries.itemAttributesBatch(ss),
          Ys = 4294967295 === as ? null : Ms.memoryData(Ms.scratch(), as, 4, "item_attributes_batch's answer");
        if (!Ys) return void this.markRead(ss);
        const bs = new Uint8Array(Ys.buffer, Ys.byteOffset, as);
        for (let vs = 0; vs + 8 <= as;) {
          const ss = Ys.getUint16(vs, !0),
            Ms = Ys.getUint32(vs + 4, !0),
            Ps = bs.subarray(vs + 8, vs + 8 + Ms);
          vs += 8 + (0, ds.Ne)(Ms);
          const as = this.facades[ss];
          if (as && 0 !== this.ids[ss] && 0 !== Ms) {
            try {
              as.attributes = JSON.parse(nq.decode(Ps))
            } catch (gs) {
              qs(gs)
            }
            this.version++
          }
        }
        this.markRead(ss)
      }
      markRead(ss) {
        for (let Ms = 0; Ms < ss; Ms++) this.attrRead[this.stale[Ms]] = this.staleVersion[Ms]
      }
      swap(ss, Ms) {
        return Lq(ss) && Lq(Ms) && this.settle(this.queries().invSwap(ss, Ms))
      }
      move(ss, Ms, qs) {
        return Lq(ss) && Lq(Ms) && Tq(qs) && this.settle(this.queries().invMove(ss, Ms, qs))
      }
      quickMove(ss, Ms, qs, Ps) {
        var as, Ys;
        if (!Lq(ss) || !Lq(Ms) || !Lq(qs) || null !== Ps && !Tq(Ps)) return null;
        const bs = this.queries().invQuickMove(ss, Ms, qs, null === Ps ? -1 : Math.min(Ps, Kq)),
          gs = bs === Bs.Zc ? Bs.Eb : null !== (as = null === (Ys = this.extras()) || void 0 === Ys ? void 0 : Ys[1]) && void 0 !== as ? as : Bs.Eb;
        return this.settle(bs), gs === Bs.Eb ? null : gs
      }
      remove(ss, Ms, qs) {
        return Lq(ss) && Tq(Ms) && this.settle(this.queries().invRemove(ss, Ms, qs ? 1 : 0))
      }
      selectSlot(ss) {
        return Lq(ss) && this.settle(this.queries().selectSlot(ss))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ss, Ms, qs) {
        if (!Lq(ss) || !Number.isInteger(Ms)) return !1;
        const [Ps, as, Ys] = qs;
        return this.settle(this.queries().invEnchant(ss, Ms, Math.floor(Ps), Math.floor(as), Math.floor(Ys)))
      }
      craft(ss, Ms, qs) {
        let Ps;
        try {
          Ps = this.deps.tables.getItemId(ss)
        } catch {
          return kq
        }
        if (!Lq(Ms) || null !== qs && (Number.isNaN(qs) || qs < 0)) return kq;
        const as = null === qs || qs > Kq ? -1 : Math.floor(qs),
          Ys = this.queries().craft(Ps, Ms, as);
        let bs = kq;
        const gs = Ys === Bs.Zc ? null : this.extras();
        if (gs) {
          const [ss, Ms, qs] = gs;
          bs = {
            kb: ss,
            zv: Ms === Bs.Eb ? null : Ms,
            amountAddedToSlot: qs
          }
        }
        return this.settle(Ys), bs
      }
      salvage(ss, Ms, qs) {
        let Ps;
        try {
          Ps = this.deps.tables.getItemId(Ms)
        } catch {
          return !1
        }
        return Lq(ss) && Number.isInteger(qs) && this.settle(this.queries().salvage(ss, Ps, Math.max(Math.min(qs, Kq), -Kq)))
      }
      craftingView(ss, Ms, qs) {
        var Ps;
        if (this.stopped) return null;
        const {
          api: as,
          onError: Ys
        } = this.deps, bs = ss ? Iq.encode(ss) : null;
        if (null !== bs) {
          if (bs.length > 1024) return Ys(new Error(`The crafting station ${ss}'s name is over 1024 bytes`)), null;
          const Ms = as.memoryView(Uint8Array, as.scratch(), bs.length, "crafting_view's station");
          if (!Ms) return null;
          Ms.set(bs)
        }
        const gs = Lq(Ms) && Lq(qs),
          vs = as.queries.craftingView(null !== (Ps = null === bs || void 0 === bs ? void 0 : bs.length) && void 0 !== Ps ? Ps : 0, gs ? Ms : 0, gs ? qs : 0);
        return vs < Bs.jb.BYTES ? (as.reportCorruption(`crafting_view's answer of ${vs} bytes`), null) : as.memoryData(as.scratch(), vs, 1, "crafting_view's answer")
      }
      queries() {
        var ss, Ms;
        return !1 === (null === (ss = (Ms = this.deps).beforeOp) || void 0 === ss ? void 0 : ss.call(Ms)) ? (this.stopped = !0, xq) : this.deps.api.queries
      }
      extras() {
        const {
          api: ss
        } = this.deps;
        return ss.memoryView(Uint32Array, ss.scratch(), 3, "a sync query's extra words")
      }
      settle(ss) {
        if (ss === Bs.Vc)(0, Xq.d)();
        else if (ss !== Bs.Zc) {
          const Ms = this.deps.cmd();
          Ms && function(ss, Ms, qs) {
            return (0, Xq.d)(), (0, Bs.dg)(ss, Ms, qs)
          }(Ms, 0, ss) || this.deps.onError(new Error(`Sync op ${ss}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ss !== Bs.Zc
      }
    }
    const Aq = 1 / .6,
      fq = [0, 1, 0],
      Rq = [0, 0, 0],
      yq = new Uint8Array(0),
      Cq = 1.2 * UM.f.oi,
      eq = new TextEncoder,
      hq = [0, 0, 0],
      Nq = [0, 0, 0],
      uq = new Map;

    function Vq(ss) {
      let Ms = uq.get(ss);
      return Ms || (uq.size >= 64 && uq.clear(), Ms = eq.encode(`{"emitRate":${ss}}`), uq.set(ss, Ms)), Ms
    }

    function wq(ss) {
      return Number.isFinite(ss) && ss > 0 ? ss : 0
    }

    function rq(ss, Ms) {
      for (let qs = 0; qs < 3; qs++) {
        const Ps = Math.abs(Ms[qs]);
        hq[qs] = ss[qs] - Ps, Nq[qs] = 2 * Ps
      }
      return Number.isFinite(hq[0] + hq[1] + hq[2] + Nq[0] + Nq[1] + Nq[2])
    }

    function jq(ss, Ms) {
      return "pos1" === ss || "pos2" === ss ? void 0 : Ms
    }

    function mq(ss, Ms, qs) {
      return ss.length > Bs.yd.MaxOpts ? (qs(new Error(`${Ms}'s particle opts are over ${Bs.yd.MaxOpts} bytes of JSON`)), null) : ss
    }
    const sP = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class MP {
      constructor(ss) {
        this.deps = ss, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ss, Ms) {
        var qs;
        const Ps = this.sink(),
          as = null !== (qs = Ms.half) && void 0 !== qs ? qs : Rq;
        if (!Ps || this.live >= Bs.yd.MaxLiveKeys || this.nextKey > Bs.yd.MaxKey || !rq(Ms.pos, as)) return sP;
        const Ys = this.nextKey,
          bs = mq(function(ss) {
            var Ms, qs, Ps;
            const as = JSON.stringify({
              texture: "string" === typeof ss.texture ? ss.texture : "smokePuff",
              capacity: ss.capacity,
              minLifeTime: ss.minLifeTime,
              maxLifeTime: ss.maxLifeTime,
              minSize: ss.minSize,
              maxSize: ss.maxSize,
              minEmitPower: ss.minEmitPower,
              maxEmitPower: ss.maxEmitPower,
              emitRate: wq(ss.emitRate),
              gravity: null !== (Ms = ss.gravity) && void 0 !== Ms ? Ms : Rq,
              dir1: null !== (qs = ss.dir1) && void 0 !== qs ? qs : fq,
              dir2: null !== (Ps = ss.dir2) && void 0 !== Ps ? Ps : fq,
              colorGradients: ss.colorGradients,
              blendMode: ss.blendMode
            });
            return eq.encode(as)
          }(ss), "createParticles", this.deps.onError);
        return bs && (0, Bs.bf)(Ps, 0, Ys, 0, Bs.yd.PresetNone, 0, hq, Nq, bs) ? (this.nextKey++, this.live++, this.started = !0, new qP(this, this.session, Ys, ss, as)) : sP
      }
      playEffect(ss) {
        const Ms = this.sink(),
          {
            pos1: qs,
            pos2: Ps
          } = ss;
        if (!Ms || !qs || !Ps) return;
        for (let Ys = 0; Ys < 3; Ys++) hq[Ys] = Math.min(qs[Ys], Ps[Ys]), Nq[Ys] = Math.abs(Ps[Ys] - qs[Ys]);
        if (!Number.isFinite(hq[0] + hq[1] + hq[2] + Nq[0] + Nq[1] + Nq[2])) return;
        const as = mq(eq.encode(JSON.stringify(ss, jq)), "playParticleEffect", this.deps.onError);
        as && (0, Bs.Ze)(Ms, 0, 0, Bs.yd.PresetNone, Bs.yd.HasBox, 0, hq, Nq, as)
      }
      burstPreset(ss, Ms, qs) {
        const Ps = this.sink(),
          as = Math.min(Math.floor(qs), Bs.yd.MaxBurst);
        if (!Ps || !Object.hasOwn(Bs.Vb, ss) || !(as > 0)) return;
        const Ys = Cq;
        for (let bs = 0; bs < 3; bs++) hq[bs] = Ms[bs] - Ys / 2, Nq[bs] = Ys;
        Number.isFinite(hq[0] + hq[1] + hq[2]) && (0, Bs.Ze)(Ps, 0, 0, Bs.Vb[ss], Bs.yd.HasBox, as, hq, Nq, yq)
      }
      sessionEnded() {
        this.session++;
        const ss = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ss || (0, Bs.df)(ss, 0)
      }
      sinkFor(ss) {
        return ss === this.session ? this.deps.cmd() : null
      }
      stop(ss, Ms) {
        const qs = this.sinkFor(ss);
        qs && (0, Bs.gf)(qs, 0, Ms) && this.live--
      }
    }
    class qP {
      constructor(ss, Ms, qs, Ps, as) {
        this.owner = ss, this.session = Ms, this.key = qs, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(as[0]), Math.abs(as[1]), Math.abs(as[2])], this.rate = wq(Ps.emitRate), this.emitted = this.rate > 0;
        const Ys = Ps.maxLifeTime * Aq * 1e3 + 250;
        this.stopDelayMs = Ys >= 0 ? Math.min(Ys, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ss, Ms) {
        const qs = this.sink();
        if (qs) {
          if (Ms)
            for (let ss = 0; ss < 3; ss++) this.half[ss] = Math.abs(Ms[ss]);
          rq(ss, this.half) && (0, Bs.jf)(qs, 0, this.key, Bs.yd.HasBox, hq, Nq, yq)
        }
      }
      setEmitRate(ss) {
        const Ms = this.sink(),
          qs = wq(ss);
        Ms && qs !== this.rate && (0, Bs.jf)(Ms, 0, this.key, 0, Rq, Rq, Vq(qs)) && (this.rate = qs, this.emitted ||= qs > 0)
      }
      emit(ss) {
        const Ms = this.sink(),
          qs = Math.min(Math.floor(ss), Bs.yd.MaxBurst);
        Ms && qs > 0 && (0, Bs.Ze)(Ms, 0, this.key, Bs.yd.PresetNone, 0, qs, Rq, Rq, yq) && (this.emitted = !0)
      }
      emitPoints(ss, Ms, qs) {
        const Ps = this.sink(),
          as = Math.min(Math.floor(qs), Bs.yd.MaxPoints, Math.floor(Ms.length / 4));
        if (!Ps || !(as > 0) || !Number.isFinite(ss[0] + ss[1] + ss[2])) return;
        const Ys = new Uint8Array(Ms.buffer, Ms.byteOffset, as * Bs.yd.PointBytes);
        (0, Bs.$e)(Ps, 0, this.key, as, ss, Ys) && (this.emitted = !0)
      }
      setDirections(ss, Ms) {
        const qs = this.sink();
        if (!qs || !Number.isFinite(ss[0] + ss[1] + ss[2] + Ms[0] + Ms[1] + Ms[2])) return;
        const Ps = eq.encode(JSON.stringify({
          dir1: [ss[0], ss[1], ss[2]],
          dir2: [Ms[0], Ms[1], Ms[2]]
        }));
        (0, Bs.jf)(qs, 0, this.key, 0, Rq, Rq, Ps)
      }
      stop() {
        const ss = this.sink();
        this.stopped = !0, ss && (this.emitted ? (this.rate > 0 && (0, Bs.jf)(ss, 0, this.key, 0, Rq, Rq, Vq(0)), setTimeout((() => {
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
    const PP = aq.s,
      aP = new TextDecoder;

    function YP(ss, Ms) {
      const {
        serverIds: qs,
        kinds: Ps
      } = ss;
      let as = 0;
      for (let Ys = 0; Ys < qs.length; Ys++) {
        const ss = qs[Ys];
        if (ss !== Bs.Oc && !Us(Ps[Ys])) {
          if (as === Ms.length) {
            const ss = new Int32Array(Math.max(64, 2 * as));
            ss.set(Ms), Ms = ss
          }
          Ms[as++] = ss
        }
      }
      return {
        ids: Ms,
        count: as
      }
    }

    function bP(ss, Ms) {
      return ss.length >= Ms ? ss : new Int32Array(Math.max(Ms, 2 * ss.length))
    }

    function gP(ss, Ms, qs, Ps) {
      for (let as = 0; as < qs; as += 4096) {
        const Ys = Math.min(4096, qs - as),
          bs = ss.memoryView(Int32Array, ss.scratch(), Ys, "entity_info_batch's ids");
        if (!bs) return !1;
        bs.set(Ms.subarray(as, as + Ys));
        const gs = ss.queries.entityInfoBatch(Ys),
          vs = 4294967295 === gs ? null : ss.memoryData(ss.scratch(), gs, 4, "entity_info_batch's records");
        if (!vs) return !1;
        for (let ss = 0; ss + Bs.Nb.BYTES <= gs;) {
          const Ms = Bs.Nb.len(vs, ss);
          Ps(Bs.Nb.serverId(vs, ss), vP(vs, ss, Ms)), ss += Bs.Nb.BYTES + (0, ds.Ne)(Ms)
        }
      }
      return !0
    }

    function vP(ss, Ms, qs) {
      var Ps, as, Ys;
      const bs = Bs.Nb.kind(ss, Ms),
        gs = 0 === bs ? null : Qs(bs);
      if (null === gs) return null;
      const vs = Bs.Nb.variation(ss, Ms),
        Fs = Bs.Nb.pose(ss, Ms),
        zs = Bs.Nb.meta(ss, Ms),
        Xs = Bs.Nb.mesh(ss, Ms),
        ds = 0 !== (Bs.Nb.flags(ss, Ms) & Bs.Jb.HasOpts),
        os = PP[gs];
      return Object.freeze({
        type: gs,
        variation: vs === Bs.Sc ? void 0 : null !== (Ps = null !== (as = null === os || void 0 === os ? void 0 : os[vs]) && void 0 !== as ? as : null === os || void 0 === os ? void 0 : os[0]) && void 0 !== Ps ? Ps : "default",
        pose: Fs === Bs.$b ? void 0 : null !== (Ys = Bs.Bb[Fs]) && void 0 !== Ys ? Ys : Bs.Bb[0],
        metaInfo: zs === Bs.$b ? void 0 : Bs.Ec[zs],
        meshKind: Xs === Bs.$b ? void 0 : Bs.Ac[Xs],
        meshOpts: ds ? aP.decode(new Uint8Array(ss.buffer, ss.byteOffset + Ms + Bs.Nb.BYTES, qs)) : void 0
      })
    }
    const FP = 1,
      zP = 2;
    class XP {
      constructor(ss) {
        this.deps = ss, this.wanted = 0, this.fb = !1, this.refused = !1
      }
      get on() {
        return this.fb
      }
      want(ss, Ms) {
        this.wanted = Ms ? this.wanted | ss : this.wanted & ~ss;
        const qs = 0 !== this.wanted;
        if (qs === this.fb) return;
        const Ps = this.deps.cmd();
        null !== Ps ? (0, Bs.gg)(Ps, 0, qs ? 1 : 0) ? (this.fb = qs, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.fb = !1
      }
    }
    class dP {
      constructor(ss) {
        this.deps = ss, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ss) {
        var Ms;
        return this.complete || this.fill(), null !== (Ms = this.entries.get("string" === typeof ss ? ss : String(ss))) && void 0 !== Ms ? Ms : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(ss) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const ss = new Int32Array(2 * this.pending.length);
            ss.set(this.pending), this.pending = ss
          }
          this.pending[this.pendingCount++] = ss
        }
      }
      removed(ss) {
        this.entries.size > 0 && this.entries.delete(String(ss))
      }
      refresh() {
        const ss = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (ss > 0 && this.complete) {
          const {
            api: Ms
          } = this.deps;
          let qs = 0;
          const Ps = this.ids = bP(this.ids, ss);
          for (let as = 0; as < ss; as++) {
            const ss = this.pending[as],
              Ys = Ms.indexById.get(ss);
            void 0 === Ys || Us(Ms.kinds[Ys]) ? this.entries.delete(String(ss)) : Ps[qs++] = ss
          }
          qs > 0 && !this.batch(Ps, qs) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(FP, !1)
      }
      fill() {
        const {
          api: ss
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ss
          } = this.deps, Ms = ss.on;
          ss.want(FP, !0), !Ms && ss.on && (this.refill = this.midFrame)
        }
        const {
          ids: Ms,
          count: qs
        } = YP(ss, this.ids);
        this.ids = Ms, qs > 0 && !this.batch(Ms, qs) && (this.refill = !0)
      }
      batch(ss, Ms) {
        return gP(this.deps.api, ss, Ms, ((ss, Ms) => {
          null === Ms ? this.entries.delete(String(ss)) : this.entries.set(String(ss), Ms)
        }))
      }
    }
    var oP = qs(6512);

    function BP(ss) {
      if ("message" !== ss.type || ss.pz !== oP.$b.NewClientOptions || ss.payloadKind !== ds.Bc.Msgpack) return null;
      const Ms = (0, fs.e)(ss.payload);
      if (null === Ms || "object" !== typeof Ms || Array.isArray(Ms)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Ms
    }
    var OP = qs(789),
      JP = qs(39645);

    function iP(ss, Ms, qs, Ps, as, Ys, gs) {
      var vs, Fs, zs;
      switch (ss) {
        case Bs.Ud.ToggleMenu: {
          const ss = Bs.F[Ms];
          bs.l.ez("toggleMenu", void 0 === ss ? "inventory" : `inventory|${ss}`);
          break
        }
        case Bs.Ud.EditBoard:
          bs.l.ez("EditBoard", {
            pos: 0 === Ms ? null : qs
          });
          break;
        case Bs.Ud.EditCodeBlock:
        case Bs.Ud.ViewCodeBlock:
          bs.l.ez("EditCodeBlock", {
            pos: qs,
            canChangePos: ss === Bs.Ud.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Bs.Ud.EditCustomLobbyBlock:
          bs.l.ez("EditCustomLobbyBlock", {
            pos: qs
          });
          break;
        case Bs.Ud.OpenIronChest:
          bs.l.ez("OpenIronChest", {
            pos: qs
          });
          break;
        case Bs.Ud.EditNameTag:
          bs.l.ez("EditNameTag", null !== (vs = null === (Fs = as.fb()) || void 0 === Fs || null === (zs = Fs.attributes.customAttributes) || void 0 === zs ? void 0 : zs.text) && void 0 !== vs ? vs : "");
          break;
        case Bs.Ud.EditBook: {
          var Xs, ds, Os;
          const ss = null === (Xs = as.fb()) || void 0 === Xs ? void 0 : Xs.attributes;
          bs.l.ez("EditBook", {
            pages: (0, OP.P)(null === ss || void 0 === ss || null === (ds = ss.customAttributes) || void 0 === ds ? void 0 : ds.pages),
            title: null !== (Os = null === ss || void 0 === ss ? void 0 : ss.customDisplayName) && void 0 !== Os ? Os : "Title",
            isPublished: !(null === ss || void 0 === ss || !ss.customDescription)
          });
          break
        }
        case Bs.Ud.CantChangeBlock:
          ! function(ss, Ms) {
            const qs = Ms.getClientOption("cantChangeError"),
              Ps = Ms.getClientOption(ss ? "cantBuildError" : "cantBreakError"),
              as = ss ? qs : Ps;
            (Ms.getClientOption("canChange") || as || "You cannot modify this block" !== qs) && bs.l.ez("showBottomMessage", {
              message: Ps || qs,
              type: "Error"
            })
          }(1 === Ms, Ys);
          break;
        case Bs.Ud.MiddleBarStart:
          bs.l.ez("middleScreenBarInitiate", {
            duration: Ps,
            PY: 1 === qs[0],
            horizBarRemOffset: Ms
          });
          break;
        case Bs.Ud.MiddleBarStop:
          bs.l.ez("middleScreenBarRemove");
          break;
        case Bs.Ud.Hitmarker:
          bs.l.ez("localGunHitmarker", {
            Da: 1 === Ms
          });
          break;
        case Bs.Ud.ShotsLeft:
          bs.l.ez("localPlayerNewShotsLeft", Ps);
          break;
        case Bs.Ud.AimingOverlay:
          bs.l.ez("aimingOverlay", 3 === (3 & Ms) ? "sniper" : "none");
          break;
        case Bs.Ud.BottomMessage:
          bs.l.ez("showBottomMessage", JSON.parse(gs()));
          break;
        case Bs.Ud.Crosshair:
          as.inaccuracy = (0, Rs.f)(Ps), (0, JP.e)().crosshairAccuracy(as.inaccuracy);
          break;
        case Bs.Ud.ChargeStage:
          break;
        case Bs.Ud.EmoteWheelClose:
          bs.l.ez("requestEmoteWheelClose");
          break;
        case Bs.Ud.BlockMined:
          bs.l.ez("localBlockMined");
          break;
        default:
          throw new os.b(`UiEvent of no kind: what ${ss}`)
      }
    }
    var DP = qs(41030),
      tP = qs(36423),
      GP = qs(2412),
      ZP = qs(39747),
      UP = qs(36453),
      QP = qs(6501);
    const WP = 10,
      EP = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      cP = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      SP = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function pP(ss, Ms) {
      let qs, Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Ys = () => (qs = (0, GP.q)(qs, Ms()), qs);
      return {
        current: Ys,
        watch(Ms) {
          const qs = () => {
              Ms(Ys())
            },
            bs = [ss.watch(qs)];
          return null !== Ps && bs.push((0, GP.t)((ss => {
            ss.some(Ps) && qs()
          }))), null !== as && bs.push(as(qs)), () => {
            for (const ss of bs) ss()
          }
        }
      }
    }

    function HP(ss) {
      return ss && {
        name: ss.name,
        amount: ss.amount,
        attributes: ss.attributes
      }
    }
    const KP = new WeakMap;

    function nP(ss) {
      let Ms = KP.get(ss);
      return void 0 === Ms && (Ms = (0, UP.creativeItemIds)().map((Ms => ({
        name: ss.nameOfId(Ms),
        amount: ss.isStackableId(Ms) ? 1 : null,
        attributes: (0, DP.e)("Gun" === (0, UP.itemTypeOf)(Ms) ? {
          type: "Gun",
          clipSize: (0, UP.clipSizeOf)(Ms)
        } : void 0)
      }))), KP.set(ss, Ms)), Ms
    }

    function IP(ss, Ms, qs, Ps) {
      const as = Ms => (ss.flush(Ps), Ms),
        Ys = qs => {
          var Ps, as, Ys, bs, gs, vs, Fs;
          const zs = ss.slot(qs);
          if (!zs) return null;
          const {
            rootName: Xs,
            metaStr: ds
          } = Ms.getMetaInfo(zs.name);
          return {
            name: zs.name,
            amount: zs.amount,
            attributes: zs.attributes,
            instance: ss.instance(qs),
            displayName: null !== (Ps = zs.attributes.customDisplayName) && void 0 !== Ps ? Ps : Ms.getDisplayName(Xs),
            requiresAmmo: "RequiresAmmo" === ds,
            clipSize: null !== (as = null !== (Ys = null === (bs = zs.attributes.customAttributes) || void 0 === bs || null === (gs = bs.gunStats) || void 0 === gs ? void 0 : gs.clipSize) && void 0 !== Ys ? Ys : null === (vs = Ms.getGunStats(Xs)) || void 0 === vs ? void 0 : vs.clipSize) && void 0 !== as ? as : null === (Fs = zs.typeObj) || void 0 === Fs ? void 0 : Fs.clipSize
          }
        },
        gs = function(ss, Ms) {
          let qs = null,
            Ps = {
              focus: null,
              recipes: [],
              detail: null
            },
            as = -1;
          const Ys = new Set;
          return {
            read() {
              var Ys, bs;
              if (null === qs) return null !== Ps.focus && (Ps = {
                ...Ps,
                focus: null
              }), Ps;
              if (Ps.focus === qs && as === ss.changes) return Ps;
              if (as = ss.changes, 0 === ss.length) return Ps = {
                focus: qs,
                recipes: [],
                detail: null
              }, Ps;
              let gs = 0;
              if (null !== qs.recipe) try {
                gs = Ms.getItemId(qs.recipe.name)
              } catch {}
              const vs = ss.craftingView(qs.station, gs, null !== (Ys = null === (bs = qs.recipe) || void 0 === bs ? void 0 : bs.Ib) && void 0 !== Ys ? Ys : 0);
              return Ps = null === vs ? {
                focus: qs,
                recipes: [],
                detail: null
              } : function(ss, Ms, qs) {
                let Ps = Bs.jb.BYTES;
                const as = [];
                for (let zs = Bs.jb.recipes(ss, 0); zs > 0; zs--) {
                  const qs = Bs.bb.flags(ss, Ps),
                    Ys = {
                      name: Ms.nameOfId(Bs.bb.item(ss, Ps)),
                      Ib: Bs.bb.recipe(ss, Ps),
                      requires: [],
                      produces: Bs.bb.produces(ss, Ps),
                      haveIngredients: 0 !== (qs & Bs.ab.HaveIngredients),
                      listed: 0 !== (qs & Bs.ab.Listed)
                    };
                  let bs = Bs.bb.requires(ss, Ps);
                  for (Ps += Bs.bb.BYTES; bs > 0; bs--) {
                    const qs = Bs.fb.items(ss, Ps);
                    Ys.requires.push({
                      items: LP(ss, Ps + Bs.fb.BYTES, qs, Ms),
                      amt: Bs.fb.amount(ss, Ps)
                    }), Ps += Bs.fb.BYTES + 2 * qs
                  }
                  as.push(Ys)
                }
                const Ys = Bs.jb.flags(ss, 0);
                if (null === qs.recipe || 0 === (Ys & Bs.gb.Detail)) return {
                  focus: qs,
                  recipes: as,
                  detail: null
                };
                const bs = {},
                  gs = {};
                for (let zs = Bs.jb.ingredients(ss, 0); zs > 0; zs--) {
                  const qs = Bs.Y.item(ss, Ps),
                    as = Bs.Y.from(ss, Ps),
                    Ys = Bs.Y.amount(ss, Ps);
                  Ps += Bs.Y.BYTES;
                  const vs = as === Bs.E ? null : LP(ss, Ps, as, Ms);
                  if (null !== vs && (Ps += 2 * as), 0 === qs) continue;
                  const Fs = Ms.nameOfId(qs);
                  bs[Fs] = Ys, null !== vs && (gs[Fs] = vs)
                }
                const {
                  name: vs,
                  Ib: Fs
                } = qs.recipe;
                return {
                  focus: qs,
                  recipes: as,
                  detail: {
                    name: vs,
                    Ib: Fs,
                    craftAllTimes: Bs.jb.craftAllTimes(ss, 0),
                    roomForOne: 0 !== (Ys & Bs.gb.RoomForOne),
                    resultStackable: Boolean(Ms.getItemStat(vs, "stackable")),
                    amounts: bs,
                    ingredientsCraftedFrom: gs
                  }
                }
              }(vs, Ms, qs), Ps
            },
            setFocus(ss) {
              qs = ss;
              for (const Ms of [...Ys]) Ms()
            },
            watchFocus: ss => (Ys.add(ss), () => {
              Ys.delete(ss)
            })
          }
        }(ss, Ms);
      return {
        states: {
          inventory: pP(ss, (() => {
            const qs = ss.length;
            if (0 === qs) return EP;
            const Ps = [];
            for (let Ms = 0; Ms < Bs.kd; Ms++) Ps.push(HP(ss.slot(Ms)));
            const as = ss.slotIcon,
              Ys = Ps[ss.selectedSlot];
            0 !== as && Ys && (Ps[ss.selectedSlot] = {
              ...Ys,
              icon: Ms.nameOfId(as)
            });
            const bs = !0 === Ms.getClientOption("creative");
            let gs = [],
              vs = null;
            if (qs > Bs.kd) {
              for (let Ms = Bs.kd; Ms < qs; Ms++) gs.push(HP(ss.slot(Ms)));
              vs = {
                type: null,
                pos: [...ss.kM],
                numSlots: qs - Bs.kd,
                ironChest: null
              }
            } else bs && (gs = nP(Ms));
            return {
              player: Ps,
              chestOrCreative: gs,
              chest: vs,
              creative: bs,
              selectedSlot: ss.selectedSlot,
              freeSlots: ss.freeSlots()
            }
          }), (0, GP.l)("creative")),
          hotbar: pP(ss, (() => {
            if (0 === ss.length) return cP;
            const Ms = [];
            for (let ss = 0; ss < WP; ss++) Ms.push(Ys(ss));
            return {
              items: Ms,
              ammo: ss.amountOf("Ammo"),
              selectedSlot: ss.selectedSlot
            }
          }), (0, GP.i)("DisplayName", "GunStats")),
          crafting: pP(ss, gs.read, null, gs.watchFocus),
          heldItemAim: pP(ss, (() => {
            var Ms;
            if (!qs()) return SP;
            const Ps = null === (Ms = ss.fb()) || void 0 === Ms ? void 0 : Ms.typeObj,
              as = "Gun" === (null === Ps || void 0 === Ps ? void 0 : Ps.type);
            return {
              gun: as,
              aimable: as || !0 === (null === Ps || void 0 === Ps ? void 0 : Ps.showsAimingUi),
              chargeName: "Chargeable" === (null === Ps || void 0 === Ps ? void 0 : Ps.type) ? Ps.name : null
            }
          }), null, (ss => function(ss, Ms) {
            let qs = ss();
            return (0, QP.D)((() => {
              const Ps = ss();
              Ps !== qs && (qs = Ps, Ms(Ps))
            }))
          }(qs, ss)))
        },
        events: {
          hotbarSlotRequested: (0, GP.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, GP.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, GP.d)("numkeyPressed"),
          inventoryDropRequested: (0, GP.d)("DropInvenItem"),
          chestToggled: (0, GP.d)("chestToggleFromServer"),
          chestRefreshed: (0, GP.d)("chestRefreshedFromServer", xP),
          inventorySynced: (0, GP.d)("syncedInvenFromServer", xP),
          enchantingTableOpened: (0, GP.d)("enchantingTable", (ss => {
            let {
              position: qs,
              Jz: Ps
            } = ss;
            return {
              position: [...qs],
              blockName: Ms.getMetaInfo(Ps).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Ms) {
            ss.selectSlot(Ms), ss.flush(Ps)
          },
          removeInventoryItem(Ms) {
            let {
              slot: qs,
              amount: Ps,
              drop: Ys
            } = Ms;
            return as(ss.remove(qs, Ps, Ys))
          },
          swapInventorySlots(Ms) {
            let {
              a: qs,
              b: Ps
            } = Ms;
            return as(ss.swap(qs, Ps))
          },
          moveInventoryItem(Ms) {
            let {
              from: qs,
              to: Ps,
              amount: Ys
            } = Ms;
            return as(ss.move(qs, Ps, Ys))
          },
          quickMoveInventoryItem(Ms) {
            let {
              slot: qs,
              start: Ps,
              end: Ys,
              amount: bs
            } = Ms;
            return as(ss.quickMove(qs, Ps, Ys, bs))
          },
          closeChest() {
            ss.closeChest(), ss.flush(Ps), bs.l.ez("chestClosedByPlayer")
          },
          focusCrafting(ss) {
            gs.setFocus(ss)
          },
          craftRecipe(Ms) {
            let {
              name: qs,
              Ib: Ps,
              times: Ys
            } = Ms;
            return as(ss.craft(qs, Ps, Ys))
          },
          salvageItem(Ms) {
            let {
              slot: qs,
              name: Ps,
              amount: Ys
            } = Ms;
            return as(ss.salvage(qs, Ps, Ys))
          },
          enchantItem(Ms) {
            let {
              slot: qs,
              level: Ps,
              tablePos: as
            } = Ms;
            ss.enchant(qs, Ps, as)
          }
        },
        queries: {
          enchantingOffer(qs) {
            let {
              slot: Ps,
              blockName: as
            } = qs;
            return function(ss, Ms, qs, Ps) {
              const as = ss.slot(qs);
              if (!as || !Ms.getClientOption("canCraft") || !(0, tP.s)(Ps) || (0, tP.o)(as.attributes)) return kP;
              const Ys = (0, UP.enchantmentPerksOf)(Ms.getItemId(as.name));
              if (0 === Ys.length) return kP;
              const bs = [];
              for (let gs = 0; gs < ZP.e; gs++) {
                const {
                  commonProb: ss,
                  uncommonProb: Ms,
                  rareProb: qs,
                  epicProb: as,
                  legendaryProb: Ys,
                  level: vs
                } = (0, tP.g)(Ps, gs);
                bs.push({
                  level: vs,
                  odds: [ss, Ms, qs, as, Ys].map((ss => 100 * ss))
                })
              }
              return {
                perks: [...Ys],
                options: bs
              }
            }(ss, Ms, Ps, as)
          }
        }
      }
    }
    const kP = Object.freeze({
      perks: [],
      options: []
    });

    function xP() {
      return null
    }

    function LP(ss, Ms, qs, Ps) {
      const as = [];
      for (let Ys = 0; Ys < qs; Ys++) {
        const qs = ss.getUint16(Ms + 2 * Ys, !0);
        0 !== qs && as.push(Ps.nameOfId(qs))
      }
      return as
    }
    class TP {
      constructor(ss) {
        this.api = ss, this.positions = new Map, this.targeted = {
          RMs: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          tJ: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ss) {
        let Ms = this.positions.get(ss);
        return Ms || (this.api.checkValid(ss) || this.api.isLocal(ss) ? (Ms = [NaN, NaN, NaN], this.api.readPosition(ss, Ms), this.positions.set(ss, Ms), Ms) : null)
      }
      yPs() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Ms, qs] of this.positions) this.api.readPosition(Ms, qs) || this.api.checkValid(Ms) || this.api.isLocal(Ms) || this.positions.delete(Ms);
        const ss = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Bs.u.playerFlags(ss, 0) & Bs.zd.Breaking) && Bs.u.breakingProgress(ss, 0) >= 0, this.isBreaking)
          for (let Ms = 0; Ms < 3; Ms++) this.breaking[Ms] = Bs.u.breakingPos(ss, 0, Ms)
      }
      refreshTarget() {
        const ss = this.api.apiView,
          Ms = Bs.u.targetBlockId(ss, 0);
        if (this.hasTarget = Ms !== Bs.Qc, this.hasTarget) {
          const qs = this.targeted;
          qs.RMs = Ms;
          for (let Ms = 0; Ms < 3; Ms++) qs.position[Ms] = Bs.u.targetBlock(ss, 0, Ms), qs.normal[Ms] = Bs.u.targetNormal(ss, 0, Ms), qs.tJ[Ms] = Bs.u.targetAdjacent(ss, 0, Ms)
        }
      }
      despawned(ss) {
        const Ms = this.positions.get(ss);
        Ms && !this.api.isLocal(ss) && (Ms.fill(NaN), this.positions.delete(ss))
      }
    }
    var lP = qs(44162),
      AP = qs(44153),
      fP = qs(39214),
      RP = qs(39336);
    const yP = 1,
      CP = 2;
    class eP {
      constructor() {
        this.game = new RP.h, this.client = new RP.h, this.fb = 0, this.movesFly = null
      }
      setGame(ss) {
        if (null === ss || "object" !== typeof ss) return !1;
        const {
          key: Ms,
          value: qs
        } = ss;
        return "string" === typeof Ms && (this.game.setBooleanType(Ms, Boolean(qs)), !0)
      }
      setClient(ss, Ms) {
        this.client.setBooleanType(ss, Ms)
      }
      clearGame() {
        this.game = new RP.h, this.movesFly = null
      }
      setMovesFly(ss) {
        this.movesFly = ss
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? yP : 0) | (this.client._getTotalBooleanVal() ? CP : 0)
      }
      write(ss) {
        const Ms = this.perms(),
          {
            movesFly: qs
          } = this;
        if (Ms === this.fb && null === qs) return !0;
        let Ps = Bs.Ob.Keep;
        return null !== qs && (Ps = qs ? Bs.Ob.On : Bs.Ob.Off), !(!ss || !(0, Bs.re)(ss, 0, Ps, Ms, qs ? 1 : 0)) && (this.fb = Ms, this.movesFly = null, !0)
      }
    }
    var hP = qs(44276);
    class NP {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ss, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: gs.b,
          get y() {
            return Ms()
          }
        }
      }
      get hasView() {
        const ss = this.api.apiView,
          Ms = Bs.u.viewProj;
        return 0 !== Ms(ss, 0, 3) || 0 !== Ms(ss, 0, 7) || 0 !== Ms(ss, 0, 11) || 0 !== Ms(ss, 0, 15)
      }
      get cameraPosition() {
        const ss = this.api.apiView,
          {
            eye: Ms
          } = this;
        for (let qs = 0; qs < 3; qs++) Ms[qs] = Bs.u.eye(ss, 0, qs);
        return Ms
      }
      get cameraDirection() {
        const ss = this.api.apiView,
          Ms = Bs.u.viewProj,
          qs = Ms(ss, 0, 3),
          Ps = Ms(ss, 0, 7),
          as = Ms(ss, 0, 11),
          Ys = Math.hypot(qs, Ps, as),
          {
            forward: bs
          } = this;
        return Ys > 0 && (bs[0] = qs / Ys, bs[1] = Ps / Ys, bs[2] = as / Ys), bs
      }
      get cameraHeading() {
        return Bs.u.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Bs.u.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Bs.u.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Bs.u.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ss) {
        return this.screenPos(ss, !0)
      }
      screenPos(ss, Ms) {
        this.clip(ss, Ms);
        const {
          clipX: qs,
          clipY: Ps,
          clipW: as
        } = this;
        if (as > 0) {
          const ss = qs / as * 50,
            Ms = -Ps / as * 50;
          return Math.abs(ss) <= this.screenBandPct.x && Math.abs(Ms) <= this.screenBandPct.y ? {
            x: 50 + ss,
            y: 50 + Ms
          } : this.clampToBand(ss, Ms)
        }
        const Ys = this.cameraPosition,
          bs = Math.hypot(ss[0] - Ys[0], ss[1] - Ys[1], ss[2] - Ys[2]),
          gs = this.api.apiView,
          vs = Bs.u.viewProj,
          Fs = bs > 0 ? qs / bs : 0,
          zs = bs > 0 ? -Ps / bs : 0,
          Xs = Math.hypot(vs(gs, 0, 1), vs(gs, 0, 5), vs(gs, 0, 9)),
          ds = Fs / Math.hypot(vs(gs, 0, 0), vs(gs, 0, 4), vs(gs, 0, 8)),
          os = zs / Xs,
          Os = !(Math.abs(ds) >= .001 || Math.abs(os) >= .001);
        return this.clampToBand(Fs, Os ? -(Xs || 1) : zs)
      }
      projectDirectionToScreenPos(ss) {
        if (!this.hasView) return;
        const Ms = this.cameraPosition,
          qs = this.along;
        for (let Ps = 0; Ps < 3; Ps++) qs[Ps] = Ms[Ps] + 10 * ss[Ps];
        return this.screenPos(qs, !1)
      }
      projectWorldPosToViewport(ss) {
        this.clip(ss, !0);
        const {
          clipX: Ms,
          clipY: qs,
          clipW: Ps
        } = this;
        return Ps > 0 ? {
          x: 50 + Ms / Ps * 50,
          y: 50 - qs / Ps * 50
        } : null
      }
      clip(ss, Ms) {
        Ms && (0, hP.c)();
        const qs = this.api.apiView,
          Ps = ss[0] - Bs.u.origin(qs, 0, 0),
          as = ss[1] - Bs.u.origin(qs, 0, 1),
          Ys = ss[2] - Bs.u.origin(qs, 0, 2),
          bs = Bs.u.viewProj;
        this.clipX = bs(qs, 0, 0) * Ps + bs(qs, 0, 4) * as + bs(qs, 0, 8) * Ys + bs(qs, 0, 12), this.clipY = bs(qs, 0, 1) * Ps + bs(qs, 0, 5) * as + bs(qs, 0, 9) * Ys + bs(qs, 0, 13), this.clipW = bs(qs, 0, 3) * Ps + bs(qs, 0, 7) * as + bs(qs, 0, 11) * Ys + bs(qs, 0, 15)
      }
      clampToBand(ss, Ms) {
        return (0, gs.d)(ss, Ms, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var uP = qs(6529);
    const VP = new TextEncoder,
      wP = new Uint8Array(Bs.M * Bs.I);
    class rP {
      constructor() {
        this.buttons = [], this.fb = !0
      }
      set(ss) {
        this.buttons = ss, this.fb = !1
      }
      attached() {
        this.fb = 0 === this.buttons.length
      }
      write(ss) {
        if (this.fb) return;
        const Ms = new Uint8Array(Bs.M),
          qs = new Uint8Array(Bs.M);
        let Ps = 0,
          as = 0;
        for (const {
            id: Ys,
            keycode: bs
          }
          of this.buttons) {
          if (Ps === Bs.M) break;
          const {
            read: ss,
            written: gs
          } = VP.encodeInto(Ys, wP.subarray(as, as + Bs.I));
          if (ss < Ys.length) continue;
          const vs = uP.k[bs];
          Ms[Ps] = "number" === typeof vs ? vs : 0, qs[Ps] = gs, Ps++, as += gs
        }
        this.fb = (0, Bs.de)(ss, 0, Ps, Ms, qs, wP.subarray(0, as))
      }
    }

    function jP(ss, Ms, qs) {
      const Ps = VP.encode(Ms);
      return Ps.length <= Bs.I && function(ss, Ms, qs, Ps) {
        return (0, Xq.d)(), (0, Bs.nf)(ss, Ms, qs, Ps)
      }(ss, 0, qs ? 1 : 0, Ps)
    }
    var mP = qs(42352);
    const sa = new TextDecoder,
      Ma = new TextEncoder,
      qa = new Uint8Array(0),
      Pa = [0, 0, 0],
      aa = {
        off: Bs.Ad.Off,
        key: Bs.Ad.Key,
        touch: Bs.Ad.Touch
      };
    class Ya {
      constructor(ss) {
        var Ms;
        this.options = ss, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new rP, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Ss.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new eP, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.mz = ss => {
          if ((0, os.g)(ss)) throw ss;
          this.onError(ss)
        }, this.api = ss.api, this.tables = ss.tables, this.onError = null !== (Ms = ss.onError) && void 0 !== Ms ? Ms : ss => {
          console.error("Error in client game callback", ss)
        }, this.renderFrame = new NP(this.api, ss.screenBandY), this.live = new TP(this.api), this.chunks = new dM(this.api.memory, (() => this.api.apiView)), this.items = new lq({
          api: this.api,
          tables: ss.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ss.beforeOp
        });
        const qs = () => this.stopped() ? null : this.cmd,
          Ps = () => this.sessionLive;
        this.entityInfoWatch = new XP({
          cmd: qs,
          onError: this.onError
        }), this.entityInfo = new dP({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Ps
        }), this.particles = new MP({
          cmd: qs,
          isSessionLive: Ps,
          onError: this.onError
        }), this.clientApi = new pq({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ss.tables,
          cmd: qs,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Ps,
          beforeWrite: () => {
            var Ms;
            if (this.stopped()) return !1;
            const qs = this.generation;
            return !1 !== (null === (Ms = ss.beforeWrite) || void 0 === Ms ? void 0 : Ms.call(ss)) && qs === this.generation
          },
          playerDbId: () => {
            const ss = this.session;
            if (null === ss) throw new Error("No game session has started, so the local player has no DB id");
            return ss.playerDbId
          },
          playSound: ss.playSound,
          preloadSounds: ss.preloadSounds,
          hasPackModel: ss.hasPackModel,
          connectionSuspended: ss.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Vs({
          api: this.api,
          reportError: Ms => {
            var qs;
            this.mz(Ms), null === (qs = ss.reportCameraFault) || void 0 === qs || qs.call(ss, Ms)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ss.cameraScreen,
          showFacing: ss.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= IP(this.items, this.tables, (() => this.localPlayerAlive()), this.mz), this.itemSources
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
      clickCodeBlock(ss) {
        const Ms = this.sessionLive ? this.sendCmd() : null;
        return null !== Ms && (qs = Ms, Ps = 0, as = ss[0], Ys = ss[1], bs = ss[2], (0, Xq.d)(), (0, Bs.ke)(qs, Ps, as, Ys, bs));
        var qs, Ps, as, Ys, bs
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ss) {
        const Ms = this.liveCmd();
        return null === Ms ? (this.pendingZoom = ss, !1) : (this.pendingZoom = null, (0, Bs.ag)(Ms, 0, ss, 1))
      }
      eT(ss) {
        const Ms = this.stopped() ? null : this.cmd;
        return null !== Ms && (0, Bs.Xf)(Ms, 0, ss ? 1 : 0)
      }
      respawn() {
        const ss = this.sessionLive ? this.sendCmd() : null;
        return null !== ss && (Ms = ss, qs = 0, (0, Xq.d)(), (0, Bs.yf)(Ms, qs));
        var Ms, qs
      }
      bindCustomButtonKeys(ss) {
        this.customButtons.set(ss)
      }
      pressCustomButton(ss, Ms) {
        const qs = this.sessionLive ? this.sendCmd() : null;
        return null !== qs && jP(qs, ss, Ms)
      }
      padMove(ss, Ms, qs, Ps, as, Ys) {
        const bs = this.liveCmd();
        return null !== bs && (0, Bs.Xe)(bs, 0, ss, Ms, qs, Ps, as, Ys)
      }
      thirdPersonFor(ss) {
        const Ms = this.liveCmd();
        return null !== Ms && (0, Bs.fg)(Ms, 0, null !== ss && void 0 !== ss ? ss : 1 / 0)
      }
      send(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Ps && dq(Ps, qs ? ds.Id : 0, ss, (0, fs.f)(Ms))
      }
      socketAttached(ss) {
        this.openSocket = ss, this.socketLeftSinceAttach = !1
      }
      socketDetached(ss) {
        this.openSocket === ss && (this.openSocket = 0)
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
      attach(ss) {
        const Ms = () => ss.isStopped;
        this.stopped = Ms, this.cmd = ss.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const qs = this.api.apiView;
        this.overflowGen = Bs.u.eventOverflowGen(qs, 0), this.resyncOwed = 0 !== Bs.u.eventOverflowMask(qs, 0), ss.setGameHost(this), ss.setEventWalker((ss => {
          this.api.walk(ss, this, Ms)
        }))
      }
      watchPromptPick(ss) {
        this.promptWatch = ss, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : ba(Bs.u.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Bs.lc.None : Bs.u.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Bs.u.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ss || ss >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ss, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ss) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ss)
      }
      netEvent(ss) {
        "connection" === ss.type ? ss.phase === ds.G.Activated && ss.conn !== this.activeConn && ss.conn > this.closedThrough ? (this.endSession(), this.activeConn = ss.conn, this.endGameGrants(), this.dropGameCamera()) : ss.phase !== ds.G.Left && ss.phase !== ds.G.Closed || ss.conn !== this.activeConn ? ss.phase === ds.G.Resumed && 0 !== this.activeConn && ss.conn > this.closedThrough && (this.activeConn = ss.conn) : this.closeGame() : ss.conn === this.activeConn && 0 !== ss.conn && (ss.pz === AP.x ? this.gunHit(ss.payload) : ss.pz === oP.$b.EditItemCraftingRecipes || ss.pz === AP.U ? this.items.touch() : (this.serverOptions(ss), this.gameMessage(ss)));
        const Ms = this.options.onNetEvent;
        Ms && this.guard((() => {
          Ms(ss)
        }))
      }
      serverOptions(ss) {
        const Ms = this.options.serverOptions,
          qs = Ms ? this.decoded(BP, ss) : null;
        if (Ms && qs) {
          this.guard((() => {
            Ms.applyNewClientOptions(qs)
          }));
          const ss = qs.holdThirdPerson;
          void 0 !== ss && (this.thirdPersonWanted = ss, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ss) {
        let Ms = null;
        try {
          Ms = function(ss) {
            if ("message" !== ss.type || ss.pz !== oP.$b.GameCodeMessage || ss.payloadKind !== ds.Bc.Msgpack) return null;
            const Ms = (0, fs.e)(ss.payload);
            if (null === Ms || "object" !== typeof Ms || "string" !== typeof Ms.messageType) throw new Error("GameCodeMessage without a messageType");
            return Ms
          }(ss)
        } catch (qs) {
          this.sessionLive && this.onError(qs)
        }
        if (Ms) {
          const {
            messageType: ss,
            data: qs
          } = Ms;
          if ((0, ns.g)(ss)) return void this.guard((() => {
            (0, ns.d)(ss, qs)
          }));
          "freeCamPerms" === ss && this.freeCam.setGame(qs) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Ms => {
            Ms.onReceivedMessageFromServer(ss, qs)
          }))
        }
      }
      decoded(ss, Ms) {
        try {
          return ss(Ms)
        } catch (qs) {
          return this.onError(qs), null
        }
      }
      setClientFreeCameraGrant(ss, Ms) {
        this.freeCam.setClient(ss, Ms), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(ss) {
        this.freeCam.setMovesFly(ss), this.writeFreeCam()
      }
      setBlockHighlight(ss) {
        this.highlight = ss, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const ss = this.thirdPersonWanted;
        ss !== this.thirdPersonHeld && this.thirdPersonFor(ss ? void 0 : 0) && (this.thirdPersonHeld = ss)
      }
      writeOwedHighlight() {
        const ss = this.liveCmd();
        if (null === ss || !this.highlightOwed) return;
        const Ms = this.highlight;
        this.highlightOwed = null === Ms ? !(0, Bs.Ee)(ss, 0, Pa, Pa, 0) : !(0, Bs.Ee)(ss, 0, Ms.pos, Ms.normal, 1)
      }
      localPlayerBound(ss) {
        var Ms, qs;
        if (0 === this.activeConn || this.sessionLive && ss === this.boundId) return;
        const Ps = this.sessionLive;
        let as, Ys, bs, gs;
        this.endSession(), Ps && this.restartGameCamera();
        try {
          var vs;
          this.session = null;
          const ss = this.options.sessionInfo(this.activeConn);
          if (this.session = ss, !ss) return;
          as = ss.gameNameWithVariation, Ys = null !== (vs = (0, ps.hc)(as)) && void 0 !== vs ? vs : void 0, bs = (0, Hs.s)(ss.lobbyName), gs = (0, Hs.I)(ss.lobbyName)
        } catch (ts) {
          return void this.onError(ts)
        }
        const Fs = {
          localPlayerId: String(ss)
        };
        let zs = {},
          Xs = [];
        try {
          var ds, os;
          zs = null !== (ds = null === (os = this.options.gameFactory((0, ps.mc)(as))) || void 0 === os ? void 0 : os(gs, bs, Ys, Fs)) && void 0 !== ds ? ds : {}
        } catch (ts) {
          this.mz(ts)
        }
        try {
          var Bs, Os;
          Xs = (0, Ks.d)(null === (Bs = (Os = this.options).defaultPlugins) || void 0 === Bs ? void 0 : Bs.call(Os, gs, bs, Ys, Fs), zs.plugins)
        } catch (ts) {
          this.mz(ts)
        }
        const is = [zs, ...Xs];
        this.owners = is, this.tickers = is.filter((ss => void 0 !== ss.iX)), this.renderers = is.filter((ss => void 0 !== ss.onAfterRender)), this.receivers = is.filter((ss => void 0 !== ss.onReceivedMessageFromServer)), this.writeAltVeto(is), this.writeHooks(is), this.writePublicLobby(gs), this.writeLocalDbId(null !== (Ms = null === (qs = this.session) || void 0 === qs ? void 0 : qs.playerDbId) && void 0 !== Ms ? Ms : null), this.boundId = ss, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(is, (ss => {
          var Ms;
          null === (Ms = ss.onCreate) || void 0 === Ms || Ms.call(ss, this.clientApi)
        }));
        const Ds = this.generation;
        setTimeout((() => {
          Ds === this.generation && !0 === this.tables.getClientOption("creative") && nP(this.tables)
        }), 0)
      }
      chunkSlot(ss, Ms, qs, Ps, as, Ys) {
        this.chunks.apply(ss, Ms, qs, Ps, as, Ys)
      }
      entityAdded(ss) {
        var Ms;
        this.entityInfo.stale(ss), null === (Ms = this.options.replayEntities) || void 0 === Ms || Ms.entityAdded(ss)
      }
      entityInfoChanged(ss) {
        var Ms;
        this.entityInfo.stale(ss), null === (Ms = this.options.replayEntities) || void 0 === Ms || Ms.entityInfoChanged(ss)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ss = performance.now();
          this.round(this.tickers, ga), (0, QP.c)(performance.now() - ss)
        }
      }
      afterWalk(ss) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Ms = this.options.replayEntities;
        Ms && this.guard((() => {
          this.entityInfoWatch.want(zP, Ms.wantsWatch), Ms.flush(this.entityInfoWatch.on)
        }));
        const qs = this.api.apiView,
          Ps = Bs.u.frameMs(qs, 0);
        fP.p.frame(Ps, Bs.u.heading(qs, 0), Bs.u.pitch(qs, 0), fP.i[ss]);
        const as = (0, QP.l)(ss, Ps);
        if (null !== as) {
          const ss = this.renderFrame;
          this.guard((() => {
            (0, JP.e)().turnDamageIndicators(ss.cameraHeading), (0, JP.e)().turnSoundCues(ss.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(as)
          })), this.round(this.renderers, (Ms => {
            Ms.onAfterRender(as, ss)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== as)
        } catch (bs) {
          this.mz(bs)
        }
        this.showZoom(), this.items.flush(this.mz), this.writePromptWatch(), this.writeCustomButtons();
        const Ys = this.ticks;
        this.ticks = 0, (0, QP.i)(Ys, ss, as, this.mz)
      }
      entityRemoved(ss) {
        this.live.despawned(ss), this.entityInfo.removed(ss)
      }
      ackEventOverflow() {
        const ss = this.api.apiView,
          Ms = Bs.u.eventOverflowGen(ss, 0),
          qs = Ms - this.overflowGen >>> 0;
        if (0 === qs && !this.resyncOwed) return;
        this.overflowGen = Ms;
        const Ps = Bs.u.eventOverflowMask(ss, 0),
          as = this.cmd;
        0 === Ps || null === as || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Bs.qe)(as, 0, Ps);
        const Ys = this.options.onEventOverflow;
        0 !== qs && Ys && this.guard((() => {
          Ys(Ps, qs)
        }))
      }
      gameCall(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
        if (ss === Bs.Yb.Director) try {
          return this.scriptedCamera.call(Ms, qs, Ps, as, Ys, bs)
        } catch (Fs) {
          return this.mz(Fs), Bs.kb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ss === Bs.Yb.AltVeto ? Bs.k.Allow : 0;
        try {
          return this.callGames(ss, Ms, qs, Ps, as, Ys, bs, gs)
        } catch (Fs) {
          throw (0, os.g)(Fs) && (this.fault = Fs), Fs
        }
      }
      takeFault() {
        const ss = this.fault;
        return this.fault = void 0, ss
      }
      callGames(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: vs
        } = this.options, Fs = String(this.boundId);
        switch (ss) {
          case Bs.Yb.AltVeto:
          case Bs.Yb.AltAction: {
            const gs = 0 !== bs,
              [zs, Xs, ds] = gs ? [Ms, qs, Ps] : [void 0, void 0, void 0],
              os = gs ? vs.nameOfId(as) : "Air",
              Os = ba(Ys);
            if (ss === Bs.Yb.AltAction) return this.first((ss => {
              var Ms;
              return null === (Ms = ss.onPlayerAltAction) || void 0 === Ms ? void 0 : Ms.call(ss, Fs, zs, Xs, ds, os, Os)
            })), 0;
            const is = this.first((ss => {
              var Ms;
              return null === (Ms = ss.onPlayerAttemptAltAction) || void 0 === Ms ? void 0 : Ms.call(ss, Fs, zs, Xs, ds, os, Os)
            }));
            return "preventAction" === is ? Bs.k.Prevent : "preventPlacement" === is ? Bs.k.PreventPlacement : Bs.k.Allow
          }
          case Bs.Yb.Click: {
            const ss = gs,
              zs = 0 !== (ss & Bs.U.Alt),
              Xs = 0 !== (ss & Bs.U.HasPos),
              ds = Xs ? vs.nameOfId(as) : "Air",
              [os, Os, is] = Xs ? [Ms, qs, Ps] : [null, null, null],
              Ds = ba(Ys),
              ts = 0 !== (ss & Bs.U.Up),
              Gs = ba(bs);
            if (0 === (ss & Bs.U.AttackOnly) && this.first((ss => {
                var Ms, qs;
                return ts ? null === (Ms = ss.onPlayerClickUp) || void 0 === Ms ? void 0 : Ms.call(ss, Fs, zs, os, Os, is, ds, Ds) : null === (qs = ss.onPlayerClick) || void 0 === qs ? void 0 : qs.call(ss, Fs, zs, os, Os, is, ds, Ds)
              })), !ts && !zs && null !== Gs) {
              const ss = this.clientApi.getPositionView(Gs),
                Ms = ss ? [ss[0], ss[1], ss[2]] : [0, 0, 0];
              this.first((ss => {
                var qs;
                return null === (qs = ss.onPlayerAttackEntity) || void 0 === qs ? void 0 : qs.call(ss, Fs, Gs, Ms)
              }))
            }
            return 0
          }
          case Bs.Yb.ChangeBlock: {
            const ss = vs.nameOfId(as),
              bs = vs.nameOfId(Ys);
            return this.first((as => {
              var Ys;
              return null === (Ys = as.onPlayerChangeBlock) || void 0 === Ys ? void 0 : Ys.call(as, Fs, Ms, qs, Ps, ss, bs)
            })), 0
          }
          case Bs.Yb.DropItem: {
            const ss = vs.nameOfId(Ms);
            return this.first((Ms => {
              var as;
              return null === (as = Ms.onPlayerDropItem) || void 0 === as ? void 0 : as.call(Ms, Fs, ss, qs, Ps)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ss}`)), 0
        }
      }
      changeBlockFail(ss, Ms, qs, Ps, as, Ys, bs) {
        const gs = as === Bs.Lc ? null : sa.decode(this.api.eventBytes(Ys, Math.min(as, bs)));
        this.failures.push({
          aq: [ss, Ms, qs],
          Yq: Ps,
          bq: gs
        })
      }
      changeBlockFailEnd() {
        const ss = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Ms => {
          var qs;
          null === (qs = Ms.onChangeBlockFail) || void 0 === qs || qs.call(Ms, ss)
        })), this.ez("blockChangeRefused", null), this.ez("EditBoard", {
          pos: null
        }), this.ez("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ss, Ms, qs, Ps, as, Ys) {
        ss === Bs.pc.ChestOpened ? this.items.chestOpened(qs, Ps, as) : ss !== Bs.pc.Synced && ss !== Bs.pc.ChestClosed && ss !== Bs.pc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ss, Ms, qs, Ps) {
            switch (ss) {
              case Bs.pc.Synced:
                bs.l.ez("syncedInvenFromServer");
                break;
              case Bs.pc.ChestOpened:
              case Bs.pc.ChestClosed:
                bs.l.ez("chestToggleFromServer", ss === Bs.pc.ChestOpened, !0);
                break;
              case Bs.pc.ChestRefreshed:
                bs.l.ez("chestRefreshedFromServer");
                break;
              case Bs.pc.EnchantingTable:
                bs.l.ez("enchantingTable", {
                  Jz: Ps,
                  position: qs
                });
                break;
              case Bs.pc.HotbarRequest:
                bs.l.ez("setSelectedInventorySlotI", Ms, !0);
                break;
              case Bs.pc.Scrolled:
                bs.l.ez("ScrollInventorySlot", Ms);
                break;
              case Bs.pc.NumberKey:
                bs.l.ez("numkeyPressed", Ms + 1);
                break;
              case Bs.pc.DropRequested:
                bs.l.ez("DropInvenItem", 0 !== Ms);
                break;
              default:
                throw new os.b(`InventoryEvent of no kind: what ${ss}`)
            }
          }(ss, Ms, [qs, Ps, as], Ys)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ss, Ms, qs, Ps) {
        this.ez("shotPlayer", {
          playerId: String(ss),
          damage: Ms,
          wasCrit: 0 !== Ps,
          distance: qs
        })
      }
      localHurt(ss, Ms) {
        this.ez("closeShopOnDamaged", null), this.guard((() => {
          bs.l.ez("damagedByOtherPlayer", {
            Ua: null,
            direction: Number.isNaN(Ms) ? null : Ms,
            ma: ss
          })
        }))
      }
      attackHit(ss, Ms, qs, Ps, as) {
        this.guard((() => {
          bs.l.ez("yourAttackHit", {
            Da: Ps,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ss, Ms, qs]),
            hitSelf: as
          })
        }))
      }
      physicsType(ss) {
        this.localPhysicsType = ss, this.ez("PlayerPhysicsTypeUpdate", ss)
      }
      vehicleEffect(ss, Ms, qs, Ps, as) {
        this.guard((() => {
          ss === ds.Zd.UPDATE ? (0, ks.h)(Ms, {
            icon: qs,
            level: Ps,
            displayName: null,
            durationMs: as
          }) : Is.e.remove(Ms)
        }))
      }
      zoomChanged(ss) {
        this.zoom = ss, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.ez("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.ez("showBottomMessage", mP.e)
      }
      showZoom() {
        const ss = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ss && this.zoomHeld || (this.zoomUnshown = !1, this.ez("cameraZoomSet", this.zoom)), this.zoomHeld = ss
      }
      gunHit(ss) {
        this.guard((() => {
          const {
            Ua: Ms,
            Qa: qs
          } = (0, lP.e)(AP.x, ss);
          bs.l.ez("damagedByOtherPlayer", {
            Ua: Ms,
            direction: qs
          })
        }))
      }
      uiEvent(ss, Ms, qs, Ps, as, Ys, bs, gs) {
        this.guard((() => {
          iP(ss, Ms, [qs, Ps, as], Ys, this.items, this.options.tables, (() => sa.decode(this.api.eventBytes(bs, gs))))
        }))
      }
      writeAltVeto(ss) {
        const Ms = this.cmd;
        if (!Ms) return;
        let qs;
        try {
          qs = function(ss, Ms) {
            const qs = new Set;
            let Ps = !1;
            for (const as of ss)
              if (as.onPlayerAttemptAltAction) {
                if (Ps = !0, !as.altVetoBlocks) return {
                  mode: Bs.Xd.All,
                  roots: []
                };
                for (const ss of as.altVetoBlocks) qs.add(Ms.getMetaInfo(ss).rootId)
              } return Ps ? qs.size > Bs.xc ? {
              mode: Bs.Xd.All,
              roots: []
            } : {
              mode: Bs.Xd.Filter,
              roots: [...qs]
            } : {
              mode: Bs.Xd.Off,
              roots: []
            }
          }(ss, this.options.tables)
        } catch (as) {
          this.onError(as), qs = {
            mode: Bs.Xd.All,
            roots: []
          }
        }
        if (qs.mode === Bs.Xd.Off && !this.vetoSet) return;
        const Ps = new Uint8Array(new Uint32Array(qs.roots).buffer);
        (0, Bs.Hf)(Ms, 0, qs.mode, qs.roots.length, Ps) ? this.vetoSet = qs.mode !== Bs.Xd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ss) {
        const Ms = this.cmd;
        if (!Ms) return;
        const qs = function(ss) {
          let Ms = 0;
          for (const qs of ss) qs.onPlayerAltAction && (Ms |= 1 << Bs.Yb.AltAction), (qs.onPlayerClick || qs.onPlayerClickUp || qs.onPlayerAttackEntity) && (Ms |= 1 << Bs.Yb.Click), qs.onPlayerChangeBlock && (Ms |= 1 << Bs.Yb.ChangeBlock), qs.onPlayerDropItem && (Ms |= 1 << Bs.Yb.DropItem);
          return Ms
        }(ss);
        (0 !== qs || this.hooksSet) && ((0, Bs.Pf)(Ms, 0, qs) ? this.hooksSet = 0 !== qs : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ss = this.cmd;
        ss && !this.stopped() && this.customButtons.write(ss)
      }
      writePromptWatch() {
        const ss = this.cmd,
          Ms = this.promptWatch;
        Ms !== this.promptWatchSent && ss && !this.stopped() && (0, Bs.jg)(ss, 0, aa[Ms]) && (this.promptWatchSent = Ms)
      }
      writePublicLobby(ss) {
        const Ms = this.cmd;
        Ms && ss !== this.writtenPublicLobby && ((0, Bs.Yf)(Ms, 0, ss ? 1 : 0) ? this.writtenPublicLobby = ss : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ss) {
        const Ms = this.cmd;
        Ms && ((0, Bs.Tf)(Ms, 0, null === ss ? 0 : 1, null === ss ? qa : Ma.encode(ss)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ss) {
        const Ms = this.generation;
        for (const Ps of this.owners) {
          if (Ms !== this.generation) break;
          try {
            const Ms = ss(Ps);
            if (void 0 !== Ms) return Ms
          } catch (qs) {
            this.mz(qs)
          }
        }
      }
      ez(ss, Ms) {
        this.guard((() => {
          bs.l.ez(ss, Ms)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ss) {
          this.mz(ss)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ss) {
          this.mz(ss)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Ss.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ss = this.owners;
        let Ms;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Ps) {
          Ms = Ps
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Ps) {
          Ms ??= Ps
        }
        this.round(ss, va, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Ps) {
          Ms ??= Ps
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Ps) {
          Ms ??= Ps
        }
        const qs = this.options.onSessionEnd;
        if (qs) try {
          qs()
        } catch (Ps) {
          this.onError(Ps)
        }
        void 0 !== Ms && this.mz(Ms)
      }
      round(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ps = this.generation;
        for (const Ys of ss) {
          if (Ps !== this.generation) break;
          try {
            Ms(Ys)
          } catch (as) {
            qs ? this.onError(as) : this.mz(as)
          }
        }
      }
      guard(ss) {
        try {
          ss()
        } catch (Ms) {
          this.mz(Ms)
        }
      }
    }

    function ba(ss) {
      return ss === Bs.Nc ? null : String(ss)
    }

    function ga(ss) {
      ss.iX(ds.Qd)
    }

    function va(ss) {
      var Ms;
      null === (Ms = ss.onClose) || void 0 === Ms || Ms.call(ss)
    }

    function Fa(ss, Ms) {
      ss.watch((() => {
        const qs = function(ss) {
          const Ms = [],
            qs = Math.min(WP, ss.length);
          for (let as = 0; as < qs; as++) {
            var Ps;
            const qs = null === (Ps = ss.slot(as)) || void 0 === Ps ? void 0 : Ps.typeObj,
              Ys = qs ? (0, UP.gunTypeOf)(qs.id) : void 0;
            void 0 !== Ys && Ms.push(SM[Ys])
          }
          return Ms
        }(ss);
        qs.length > 0 && (Ms.preload(qs.flatMap((ss => eM(ss)))), Ms.preload(eM(pM)))
      }))
    }
    var za = qs(39263),
      Xa = qs(6575),
      da = qs(39303),
      oa = qs(39251),
      Ba = qs(39292);

    function Oa(ss) {
      const Ms = (0, za.countDecodesAs)(new Xa.Howl({
          src: [...(0, oa.r)(ss).src],
          pool: 15,
          preload: !1
        }), "sound"),
        qs = Ms.load.bind(Ms);
      return Ms.load = () => (Ms._preload = !0, (0, Ba.g)(ss), qs()), Ms
    }

    function Ja(ss, Ms, qs) {
      const Ps = ss.listener;
      if (Ps.positionX) ia(Ps.positionX, Ms, qs, 0), ia(Ps.positionY, Ms, qs, 1), ia(Ps.positionZ, Ms, qs, 2), ia(Ps.forwardX, Ms, qs, 3), ia(Ps.forwardY, Ms, qs, 4), ia(Ps.forwardZ, Ms, qs, 5), ia(Ps.upX, Ms, qs, 6), ia(Ps.upY, Ms, qs, 7), ia(Ps.upZ, Ms, qs, 8);
      else {
        let ss = !1;
        for (let Ps = 0; Ps < 9; Ps++) ss ||= Ms[Ps] !== qs[Ps];
        ss && (Ps.setPosition(Ms[0], Ms[1], Ms[2]), Ps.setOrientation(Ms[3], Ms[4], Ms[5], Ms[6], Ms[7], Ms[8]), qs.set(Ms))
      }
    }

    function ia(ss, Ms, qs, Ps) {
      Ms[Ps] !== qs[Ps] && (ss.value = Ms[Ps], qs[Ps] = Ms[Ps])
    }
    class Da {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ss) {
        this.pose.set(ss);
        const Ms = Xa.Howler.ctx;
        return !!Ms && (Ms !== this.watchedCtx && (this.watchedCtx = Ms, this.written.fill(Number.NaN), Ms.addEventListener("statechange", (() => {
          "running" === Ms.state && Ja(Ms, this.pose, this.written)
        }))), "running" === Ms.state && Ja(Ms, ss, this.written), !0)
      }
      muffle(ss) {
        (0, da.e)(ss)
      }
      muffleSound(ss, Ms, qs) {
        (0, ZM.c)(ss, Ms, qs)
      }
    }
    var ta = qs(39539),
      Ga = qs(42339);
    let Za = null,
      Ua = null;

    function Qa() {
      return null === Za && (Za = document.createElement("div"), Za.className = "WasmCameraLayer", Za.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Za)), Za
    }

    function Wa() {
      return Ua ??= new Ga.d(new ta.g(Qa)), Ua
    }

    function Ea() {
      var ss;
      null === (ss = Ua) || void 0 === ss || ss.clear(), ca(null)
    }

    function ca(ss) {
      Ps.d.get("scriptedCameraFacing") !== ss && Ps.d.set({
        scriptedCameraFacing: ss
      })
    }
    var Sa = qs(11390),
      pa = qs(11331),
      Ha = qs(42365),
      Ka = qs(44390),
      na = qs(5124);
    const Ia = Object.entries(Bs.Wb).reduce(((ss, Ms) => {
      let [qs, Ps] = Ms;
      return ss[Ps] = qs, ss
    }), []);

    function ka(ss, Ms) {
      var qs;
      return 0 !== ((null !== (qs = ss.itemFlags[Ms]) && void 0 !== qs ? qs : 0) & Bs.sc.Stackable)
    }
    const xa = /^(0|[1-9][0-9]*)$/,
      La = {
        displayName: (ss, Ms) => (0, UP.displayNameOf)(Ms),
        description: (ss, Ms) => (0, UP.descriptionOf)(Ms),
        type: (ss, Ms) => (0, UP.itemTypeOf)(Ms),
        clipSize: (ss, Ms) => (0, UP.clipSizeOf)(Ms),
        armourReduction: (ss, Ms) => (0, UP.armourReductionOf)(Ms),
        scopeType: (ss, Ms) => (0, UP.scopeTypeOf)(Ms),
        stackable: ka,
        harvestType: (ss, Ms) => Ia[ss.blockHarvestTypes[Ms]],
        harvestLevel: (ss, Ms) => {
          const qs = ss.blockHarvestLevels[Ms];
          return qs === Bs.uc ? void 0 : qs
        },
        harvests: (ss, Ms) => {
          var qs;
          const Ps = null !== (qs = ss.itemHarvests[Ms]) && void 0 !== qs ? qs : 0;
          return 0 !== Ps ? Ia[Ps] : void 0 === (0, UP.harvestsNullLevelOf)(Ms) ? void 0 : null
        },
        level: (ss, Ms) => {
          var qs, Ps;
          const as = null !== (qs = ss.itemLevels[Ms]) && void 0 !== qs ? qs : Bs.uc;
          return as !== Bs.uc ? as : null !== (Ps = (0, UP.harvestsNullLevelOf)(Ms)) && void 0 !== Ps ? Ps : void 0
        }
      };

    function Ta(ss, Ms, qs) {
      return Aa(new Uint8Array(Math.floor(ss.length / Ms)), ss, Ms, qs)
    }

    function la(ss, Ms, qs) {
      return Aa(new Uint16Array(Math.floor(ss.length / Ms)), ss, Ms, qs)
    }

    function Aa(ss, Ms, qs, Ps) {
      const as = new DataView(Ms.buffer, Ms.byteOffset, Ms.byteLength);
      for (let Ys = 0; Ys < ss.length; Ys++) ss[Ys] = Ps(as, Ys * qs);
      return ss
    }
    class fa {
      constructor(ss, Ms) {
        this.options = Ms, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ss => {
          const Ms = this.idOf(ss);
          if (void 0 === Ms) throw new Error(`No item is named ${ss}, an item's root`);
          return Ms
        };
        const qs = Ms => {
            const qs = Ms();
            return new Uint8Array(ss.memory().buffer, ss.scratch(), qs).slice()
          },
          Ps = (new TextDecoder).decode(qs((() => ss.queries.itemNames()))).split("\n"),
          as = qs((() => ss.queries.blockProps())),
          Ys = qs((() => ss.queries.itemProps()));
        this.props = {
          blockFlags: Ta(as, Bs.y.BYTES, Bs.y.flags),
          blockHarvestTypes: Ta(as, Bs.y.BYTES, Bs.y.harvestType),
          blockHarvestLevels: Ta(as, Bs.y.BYTES, Bs.y.harvestLevel),
          blockAttachedTops: la(as, Bs.y.BYTES, Bs.y.attachedTop),
          itemFlags: Ta(Ys, Bs.tc.BYTES, Bs.tc.flags),
          itemHarvests: Ta(Ys, Bs.tc.BYTES, Bs.tc.harvests),
          itemLevels: Ta(Ys, Bs.tc.BYTES, Bs.tc.level)
        }, (0, na.k)(Object.freeze(Ps)), (0, Ka.f)()
      }
      idOf(ss) {
        if ("number" === typeof ss) return void 0 === (0, na.g)(ss) ? void 0 : ss;
        const Ms = (0, na.e)(ss);
        return void 0 === Ms && xa.test(ss) ? void 0 === (0, na.g)(+ss) ? void 0 : +ss : Ms
      }
      getMetaInfo(ss) {
        if (!ss || ss === Sa.c) return Sa.g;
        const Ms = this.idOf(ss);
        if (void 0 === Ms) throw new Error(`Item ${ss} not found in registry`);
        return this.metaOf(Ms)
      }
      blockRootId(ss) {
        return 0 !== ss && void 0 !== (0, na.g)(ss) ? this.metaOf(ss).rootId : ss
      }
      metaOf(ss) {
        return this.metas[ss] ??= (0, pa.k)((0, na.g)(ss), ss, this.rootIdOf, (0, UP.rootMetaDescOf)(ss))
      }
      getItemId(ss) {
        if (!ss || ss === Sa.c) return 0;
        const Ms = this.idOf(ss);
        if (void 0 === Ms) throw new Error(`Invalid block name. You sent ${ss}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Ms
      }
      getItemName(ss) {
        if (!ss || ss === Sa.c) return Sa.c;
        const Ms = this.idOf(ss);
        if (void 0 === Ms) throw new Error(`Item ${ss} not found in registry`);
        return (0, na.g)(Ms)
      }
      blockNameToBlockId(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ss === Sa.c) return 0;
        let qs = this.idOf(ss);
        if (void 0 === qs || !this.isBlockId(qs)) {
          const Ms = ss.indexOf("|"),
            Ps = Ms > 0 ? (0, na.e)(ss.slice(0, Ms)) : void 0;
          qs = void 0 !== Ps && this.isBlockId(Ps) && (0, UP.rootMetaDescOf)(Ps) === ss ? Ps : void 0
        }
        if (void 0 !== qs) return qs;
        if (!Ms) throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ss) {
        return ss > 0 && ss < this.props.blockFlags.length
      }
      nameOfId(ss) {
        return 0 !== ss && (0, na.g)(ss) || Sa.c
      }
      itemType(ss) {
        const Ms = ss ? this.idOf(ss) : void 0;
        if (!Ms) return null;
        let qs = this.types.get(Ms);
        return void 0 === qs && (qs = Object.freeze({
          id: Ms,
          name: (0, na.g)(Ms),
          meta: this.getMetaInfo(Ms),
          stackable: ka(this.props, Ms),
          type: (0, UP.itemTypeNameOf)(Ms),
          clipSize: (0, UP.clipSizeOf)(Ms),
          scopeType: (0, UP.scopeTypeOf)(Ms),
          showsAimingUi: (0, UP.showsAimingUi)(Ms)
        }), this.types.set(Ms, qs)), qs
      }
      getItemStat(ss, Ms) {
        if (Ha.c.has(Ms)) {
          const qs = "minChargeStateToUse" === Ms ? this.getMetaInfo(ss).rootName : this.getItemName(ss),
            Ps = this.options.get((0, Ha.d)(qs, Ms));
          if (null !== Ps && void 0 !== Ps) return Ps
        }
        return this.defaultStat(ss, Ms, this.statOf(Ms))
      }
      getDisplayName(ss) {
        return this.getItemStat(ss, "displayName")
      }
      getDefaultItemStat(ss, Ms) {
        return this.defaultStat(ss, Ms, this.statOf(Ms))
      }
      statOf(ss) {
        const Ms = La[ss];
        return void 0 === Ms && function(ss, Ms) {
          throw new Error(`ClientApi.${ss} is not available yet in the wasm client (${Ms})`)
        }(`getItemStat("${ss}")`, `a table of the stat: the wasm client answers ${Object.keys(La).join(", ")}`), Ms
      }
      defaultStat(ss, Ms, qs) {
        const Ps = this.idOf(ss),
          as = void 0 === Ps ? void 0 : qs(this.props, Ps);
        return null !== as && void 0 !== as || "displayName" !== Ms ? as : this.getItemName(ss)
      }
      getClientOption(ss) {
        return this.options.get(ss)
      }
      getGunStats(ss) {
        return this.getClientOption(`${ss}GunStats`)
      }
      watchClientOption(ss, Ms) {
        return this.options.subscribe(ss, Ms)
      }
      isSolidBlockId(ss) {
        var Ms;
        return 0 !== ((null !== (Ms = this.props.blockFlags[ss]) && void 0 !== Ms ? Ms : 0) & Bs.w.Solid)
      }
      isStackableId(ss) {
        return ka(this.props, ss)
      }
      isFluidBlockId(ss) {
        var Ms;
        return 0 !== ((null !== (Ms = this.props.blockFlags[ss]) && void 0 !== Ms ? Ms : 0) & Bs.w.Fluid)
      }
      canPlaceOverBlockId(ss) {
        var Ms;
        return 0 !== ((null !== (Ms = this.props.blockFlags[ss]) && void 0 !== Ms ? Ms : 0) & Bs.w.PlaceOver)
      }
      attachedTopOf(ss) {
        var Ms;
        return null !== (Ms = this.props.blockAttachedTops[ss]) && void 0 !== Ms ? Ms : 0
      }
      isDroplessBlockId(ss) {
        return (0, UP.dropsNothing)(ss)
      }
    }

    function Ra(ss, Ms) {
      const qs = new Map;
      return (Ps, as) => {
        const Ys = Ms.idOf(Ps),
          bs = void 0 === Ys ? null : (Ps => {
            let as = qs.get(Ps);
            if (void 0 === as) {
              const Ys = ss.queries.salvageRecipe(Ps),
                bs = new DataView(ss.memory().buffer, ss.scratch(), Ys),
                gs = [];
              for (let ss = 0; ss + Bs.Nd.BYTES <= Ys; ss += Bs.Nd.BYTES) gs.push(Object.freeze({
                item: Ms.nameOfId(Bs.Nd.item(bs, ss)),
                amt: Bs.Nd.amount(bs, ss)
              }));
              as = 0 === gs.length ? null : Object.freeze(gs), qs.set(Ps, as)
            }
            return as
          })(Ys);
        if (null === bs || void 0 === as) return bs;
        const gs = as <= 0 ? 1 : as;
        return bs.map((ss => {
          let {
            item: Ms,
            amt: qs
          } = ss;
          return {
            item: Ms,
            amt: qs * gs
          }
        }))
      }
    }
    var ya = qs(38959),
      Ca = qs(36407),
      ea = qs(36582),
      ha = qs(10933),
      Na = qs(39474),
      ua = qs(44221),
      Va = qs(53980);
    const wa = -1,
      ra = new Uint8Array(0),
      ja = new TextEncoder;

    function ma(ss) {
      if (null === ss) return null;
      const Ms = ja.encode(ss);
      return Ms.byteLength < ds.Wc ? Ms : Ms.subarray(0, ds.Wc - 1)
    }
    class sY {
      constructor(ss) {
        this.deps = ss, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = wa, this.keyframesSettled = !1, this.reloadFrom = wa
      }
      reloadKeyframes() {
        var ss, Ms;
        this.keyframesVersion = wa, this.reloadFrom = null !== (ss = null === (Ms = this.view()) || void 0 === Ms ? void 0 : Ms.version) && void 0 !== ss ? ss : wa
      }
      setPlayback(ss) {
        const Ms = 1 === this.deps.core.Svs(ss);
        return Ms && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = wa, this.reloadFrom = wa), Ms
      }
      async open(ss, Ms) {
        const qs = await this.deps.replay.open(ss, Ms);
        return "opening" === qs && (this.reloadKeyframes(), this.deps.recorder.prefetch()), qs
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ss)), Ms)
      }
      setSpeed(ss) {
        this.deps.replay.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.replay.setCameraMode(Va.e.indexOf(ss))
      }
      view() {
        var ss;
        const Ms = Bs.u.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Ms) return this.lastView = null, null;
        const qs = new DataView(this.deps.buffer(), Ms, Bs.Hd.BYTES),
          Ps = Bs.Hd.version(qs, 0),
          as = this.lastView;
        if (null !== as && as.version === Ps) return as;
        const Ys = Bs.Hd.markIn(qs, 0),
          bs = {
            version: Ps,
            state: Bs.Hd.state(qs, 0),
            cameraMode: null !== (ss = Va.e[Bs.Hd.cameraMode(qs, 0)]) && void 0 !== ss ? ss : "recording",
            iX: Bs.Hd.iX(qs, 0),
            totalTicks: Bs.Hd.totalTicks(qs, 0),
            speed: Bs.Hd.speed(qs, 0),
            mark: Ys === Bs.Ed ? null : {
              inTick: Ys,
              outTick: Bs.Hd.markOut(qs, 0)
            },
            editVersion: Bs.Hd.editVersion(qs, 0)
          };
        return this.lastView = bs, bs
      }
      keyframes() {
        const ss = this.view();
        if (null === ss) return [];
        ss.version !== this.reloadFrom && (this.reloadFrom = wa);
        const Ms = this.reloadFrom === wa && ss.state !== ds.Ed.Cropping && ss.state !== ds.Ed.None,
          qs = Ms ? ss.editVersion : ss.version;
        if (qs === this.keyframesVersion && Ms === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Ps
        } = this.deps, as = Ps.Xvs(), Ys = Ps.bi(), bs = [];
        if (0 !== Ys && as > 0) {
          const ss = new DataView(this.deps.buffer(), Ys, as * ds.Mc);
          for (let Ms = 0; Ms < as; Ms++) {
            const qs = Ms * ds.Mc,
              Ps = Ms => ss.getFloat64(qs + Ms, !0);
            bs.push({
              iX: ss.getUint32(qs + ds.Vc, !0),
              position: [Ps(ds.Rc), Ps(ds.Rc + 8), Ps(ds.Rc + 16)],
              direction: [Ps(ds.Nc), Ps(ds.Nc + 8), Ps(ds.Nc + 16)],
              easing: [Ps(ds.Pc), Ps(ds.Pc + 8), Ps(ds.Pc + 16), Ps(ds.Pc + 24)]
            })
          }
        }
        return this.keyframesVersion = qs, this.keyframesSettled = Ms, this.lastKeyframes = bs, bs
      }
      addKeyframe() {
        const ss = this.deps.apiView(),
          Ms = [Bs.u.eye(ss, 0, 0), Bs.u.eye(ss, 0, 1), Bs.u.eye(ss, 0, 2)];
        return this.deps.replay.addKeyframe(Ms, function(ss, Ms) {
          const qs = Math.cos(Ms);
          return [qs * Math.sin(ss), -Math.sin(Ms), qs * Math.cos(ss)]
        }(Bs.u.heading(ss, 0), Bs.u.pitch(ss, 0)))
      }
      setKeyframe(ss) {
        return this.deps.replay.setKeyframe(ss.iX, Float64Array.from([...ss.position, ...ss.direction, ...ss.easing]))
      }
      moveKeyframe(ss, Ms) {
        return this.deps.replay.moveKeyframe(ss, Ms)
      }
      deleteKeyframes(ss, Ms) {
        return this.deps.replay.deleteKeyframes(ss, Ms)
      }
      setMark(ss) {
        var Ms, qs;
        return this.deps.replay.setMark(null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.inTick) && void 0 !== Ms ? Ms : -1, null !== (qs = null === ss || void 0 === ss ? void 0 : ss.outTick) && void 0 !== qs ? qs : -1)
      }
      crop(ss, Ms) {
        const qs = this.deps.replay.crop(ss, Ms);
        return qs && this.reloadKeyframes(), qs
      }
      save(ss) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ss)
      }
      recorderControl(ss) {
        this.deps.recorder.control(ss)
      }
      recorderPrefs(ss, Ms) {
        this.deps.recorder.prefs(ss, Ms)
      }
      recorderOption(ss, Ms) {
        const qs = this.deps.cmd();
        return null !== qs && (0, Bs.uf)(qs, 0, ss, null === Ms ? ra : ja.encode(Ms))
      }
      recordFlyingText(ss, Ms, qs, Ps) {
        const as = this.deps.cmd(),
          Ys = Math.max(0, Math.min(4294967295, Math.round(Ps)));
        return null !== as && (0, Bs.of)(as, 0, Ms, qs, Ys, ja.encode(ss))
      }
      recordPlayerKilled(ss, Ms, qs, Ps) {
        const as = this.deps.cmd();
        return null !== as && (0, Bs.wf)(as, 0, ss, Ms, Math.max(0, qs), ja.encode(Ps))
      }
      recordKillfeed(ss, Ms, qs) {
        var Ps, as;
        const Ys = this.deps.cmd(),
          bs = function(ss) {
            const Ms = ss.reduce(((ss, Ms) => {
                var qs;
                return ss + oP.wb + (null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.byteLength) && void 0 !== qs ? qs : 0)
              }), 0),
              qs = new Uint8Array(Ms),
              Ps = new DataView(qs.buffer);
            let as = 0;
            for (const bs of ss) {
              var Ys;
              Ps.setUint16(as, null !== (Ys = null === bs || void 0 === bs ? void 0 : bs.byteLength) && void 0 !== Ys ? Ys : ds.Wc, !0), as += oP.wb, null !== bs && (qs.set(bs, as), as += bs.byteLength)
            }
            return qs
          }([ma(ss.name), ma(ss.colour), ma(Ms.name), ma(Ms.colour), ma(qs)]);
        return null !== Ys && (0, Bs.sf)(Ys, 0, null !== (Ps = ss.id) && void 0 !== Ps ? Ps : Bs.Oc, null !== (as = Ms.id) && void 0 !== as ? as : Bs.Oc, bs)
      }
      recorderSession(ss, Ms) {
        this.deps.recorder.session({
          session: Ms,
          lobbyType: ss.lobbyType,
          game: ss.gameNameWithVariation,
          lobby: ss.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.gvs()
      }
      filePartDone(ss, Ms) {
        this.deps.recorder.filePartDone(ss, Ms)
      }
      fileDone(ss) {
        this.deps.recorder.fileDone(ss)
      }
    }
    const MY = -2147483648;
    class qY {
      constructor(ss) {
        var Ms;
        this.deps = ss, this.state = ZP.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Ms = ss.now) && void 0 !== Ms ? Ms : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ss, Ms, qs;
        return null === (ss = null === (Ms = (qs = this.deps).live) || void 0 === Ms ? void 0 : Ms.call(qs)) || void 0 === ss || ss
      }
      activated(ss) {
        var Ms, qs;
        this.live && (this.viewerShown(!0 === (null === (Ms = (qs = this.deps).viewerOpen) || void 0 === Ms ? void 0 : Ms.call(qs))), this.deps.client.recorderSession(ss, (0, Va.f)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ss, Ms;
        this.live && (this.state.recording || !0 !== (null === (ss = (Ms = this.deps).viewerOpen) || void 0 === ss ? void 0 : ss.call(Ms))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(ds.kd.ToggleRecording)) : this.deps.notify(ha.b.appCantSave) : this.deps.notify(ha.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(ds.kd.SaveClip) : this.deps.notify(ha.b.appCantSave) : this.deps.notify(ha.b.clippingNotOn)
      }
      viewerShown(ss) {
        this.live && this.deps.client.recorderControl(ss ? ds.kd.ViewerOpened : ds.kd.ViewerClosed)
      }
      setPrefs(ss, Ms) {
        if (this.live) {
          const qs = ss && this.deps.canDownload();
          qs && this.releaseOptions(), this.deps.client.recorderPrefs(qs, Ms)
        }
      }
      setAllOptions(ss) {
        var Ms;
        this.live && (null === (Ms = this.heldOptions) || void 0 === Ms || Ms.clear(), ss.forEach(((ss, Ms) => {
          this.sendOption(Ms, ss)
        })))
      }
      setOption(ss, Ms) {
        this.live && (this.heldOptions ? this.heldOptions.set(ss, Ms) : this.sendOption(ss, Ms))
      }
      releaseOptions() {
        const ss = this.heldOptions;
        if (ss) {
          this.heldOptions = null;
          for (const [Ms, qs] of ss) this.sendOption(Ms, qs)
        }
      }
      sendOption(ss, Ms) {
        var qs;
        this.deps.client.recorderOption(ss, void 0 === Ms || null === Ms ? null : null !== (qs = JSON.stringify(Ms)) && void 0 !== qs ? qs : null)
      }
      recordFlyingText(ss, Ms, qs, Ps) {
        this.live && this.deps.client.recordFlyingText(ss, Ms, qs, Ps)
      }
      recordPlayerKilled(ss, Ms, qs, Ps) {
        this.live && this.deps.client.recordPlayerKilled(ss, Ms, qs, Ps)
      }
      recordKillfeed(ss, Ms, qs) {
        this.live && this.deps.client.recordKillfeed(ss, Ms, qs)
      }
      iX() {
        let ss = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ss = {
            ...ss,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Ms = Math.floor((this.now() - this.recordingSince) / 1e3);
          Ms !== ss.seconds && (ss = {
            ...ss,
            seconds: Ms
          })
        }
        this.set(ss)
      }
      onEvent(ss) {
        var Ms, qs;
        const {
          notify: Ps
        } = this.deps, as = ha.b;
        switch (ss.what) {
          case ds.id.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Ps(as.recordingStarted);
            break;
          case ds.id.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Ps(as.recordingStopped), this.saveState(ds.yd.Recording, "saving");
            break;
          case ds.id.RecordingDiscarded:
            this.stopRecording(), Ps(as.recordingDiscarded);
            break;
          case ds.id.RecordingTurnedOff:
            this.stopRecording(), Ps(as.recordingTurnedOff);
            break;
          case ds.id.LimitReached:
            this.deps.canDownload() && Ps(as.limitReached);
            break;
          case ds.id.ClipSaved:
            this.saveState(ds.yd.Clip, "saving");
            break;
          case ds.id.ClipEmpty:
            Ps(as.clipEmpty);
            break;
          case ds.id.ClippingNotOn:
            Ps(as.clippingNotOn);
            break;
          case ds.id.Disallowed:
            Ps(as.disallowed);
            break;
          case ds.id.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case ds.id.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case ds.id.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case ds.id.SaveBusy:
            null === (Ms = (qs = this.deps).onSaveState) || void 0 === Ms || Ms.call(qs, ss.kind, "busy"), Ps(as.saveBusy);
            break;
          case ds.id.CloseViewerFirst:
            Ps(as.closeViewerFirst)
        }
      }
      fileReady(ss, Ms) {
        if (!this.deps.canDownload()) return this.saveState(ss, "failed"), void this.deps.notify(ha.b.appCantSave);
        this.deps.download(Ms), this.saveState(ss, "done"), this.deps.notify(ss === ds.yd.Clip ? ha.b.clipSaved : ha.b.recordingSaved)
      }
      failed(ss) {
        this.saveState(ss, "failed"), this.deps.notify(ss === ds.yd.Clip ? ha.b.clipFailed : ha.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(ZP.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ss, Ms) {
        var qs, Ps;
        null === (qs = (Ps = this.deps).onSaveState) || void 0 === qs || qs.call(Ps, ss, Ms)
      }
      set(ss) {
        ss !== this.state && (this.state = ss, this.deps.onState(ss))
      }
    }
    const PY = new TextDecoder;

    function aY(ss, Ms, qs, Ps) {
      const as = [];
      for (let Ys = 0; Ys < Ps; Ys++) {
        if (Ms + oP.wb > qs) return null;
        const Ps = ss.getUint16(Ms, !0);
        if (Ms += oP.wb, Ps !== ds.Wc) {
          if (Ms + Ps > qs) return null;
          as.push(PY.decode(new Uint8Array(ss.buffer, ss.byteOffset + Ms, Ps))), Ms += Ps
        } else as.push(null)
      }
      return Ms === qs ? as : null
    }

    function YY(ss, Ms) {
      let qs = new DataView(new ArrayBuffer(0)),
        Ps = !0;
      const as = {
        replayFailed: (Ms, qs, Ps) => {
          ss.replayFailed({
            reason: Ms,
            code: qs,
            version: Ps
          })
        },
        replayOption: (Ms, as, Ys, bs) => {
          const gs = function(ss, Ms, qs, Ps) {
            switch (Ms) {
              case ds.Bd.Cleared:
                return 0 === Ps ? null : void 0;
              case ds.Bd.Text:
                return PY.decode(new Uint8Array(ss.buffer, ss.byteOffset + qs, Ps));
              case ds.Bd.Int:
                return Ps === Int32Array.BYTES_PER_ELEMENT ? ss.getInt32(qs, !0) : void 0;
              case ds.Bd.Double:
                return Ps === Float64Array.BYTES_PER_ELEMENT ? ss.getFloat64(qs, !0) : void 0;
              default:
                return
            }
          }(qs, as, Ys, bs);
          void 0 !== gs ? ss.replayOption({
            key: Ms,
            value: gs
          }) : Ps = !1
        },
        replayUiEvent: (Ms, as, Ys, bs, gs, vs) => {
          const Fs = function(ss, Ms, qs, Ps, as, Ys, bs) {
            const gs = Ys + bs;
            switch (Ms) {
              case ds.Cd.FlyingText: {
                const bs = aY(ss, Ys, gs, 1);
                return null !== bs && null !== bs[0] ? {
                  what: Ms,
                  Ks: qs,
                  Hs: Ps,
                  angle: as,
                  contentJson: bs[0]
                } : null
              }
              case ds.Cd.PlayerKilled: {
                const Ps = aY(ss, Ys, gs, 3);
                return Ps ? {
                  what: Ms,
                  killstreak: qs,
                  dead: Ps[0],
                  killer: Ps[1],
                  withItem: Ps[2]
                } : null
              }
              case ds.Cd.Killfeed: {
                const qs = aY(ss, Ys, gs, 7);
                return qs ? {
                  what: Ms,
                  killerId: qs[0],
                  killerName: qs[1],
                  killerColour: qs[2],
                  victimId: qs[3],
                  victimName: qs[4],
                  victimColour: qs[5],
                  withItem: qs[6]
                } : null
              }
              default:
                return null
            }
          }(qs, Ms, as, Ys, bs, gs, vs);
          null !== Fs ? ss.replayUiEvent(Fs) : Ps = !1
        },
        replayFilePart: (qs, as, Ys, bs) => {
          const gs = Ms();
          Ys + bs > gs.byteLength ? Ps = !1 : ss.filePart(qs, as, new Uint8Array(gs, Ys, bs).slice())
        },
        replayFileReady: (Ms, qs, Ps, as) => {
          ss.fileReady({
            save: Ms,
            kind: qs,
            parts: Ps,
            bytes: as
          })
        },
        recorderEvent: (Ms, qs, Ps) => {
          ss.recorderEvent({
            what: Ms,
            kind: qs,
            save: Ps
          })
        },
        replayOpened: (Ms, Ps, as) => {
          ss.replayOpened(PY.decode(new Uint8Array(qs.buffer, qs.byteOffset + Ps, as)))
        }
      };
      return (ss, Ms, Ys, bs) => !(ss < ds.ib.ReplayFailed || ss > ds.ib.RecorderEvent) && (qs = Ms, Ps = !0, (0, Bs.$d)(ss, Ms, Ys, bs, as) && Ps)
    }

    function bY(ss) {
      let Ms = null;
      const qs = YY(ss, (() => {
        if (null === Ms) throw new Error("a recorder event read outside recorderEventReader's call");
        return Ms.buffer
      }));
      return (ss, Ps) => {
        Ms = Ps;
        try {
          ! function(ss, Ms) {
            const qs = ss.slice(),
              Ps = new DataView(qs.buffer);
            for (let as = 0; as < qs.byteLength;) {
              if (as + ds.eb > qs.byteLength) throw new Error(`the recorder module's events end mid-head at ${as}`);
              const ss = Ps.getUint32(as, !0),
                Ys = 65535 & ss,
                bs = ss >>> 16,
                gs = as + ds.eb;
              if (gs + bs > qs.byteLength || !Ms(Ys, Ps, gs, bs)) throw new Error(`the recorder module wrote a malformed event ${Ys} (${bs} bytes) at ${as}`);
              as = gs + (0, ds.Ne)(bs)
            }
          }(ss, qs)
        } finally {
          Ms = null
        }
      }
    }
    class gY {
      constructor(ss, Ms) {
        this.acks = ss, this.handlers = Ms, this.parts = new Map
      }
      onPart(ss, Ms, qs) {
        let Ps = this.parts.get(ss);
        Ps || (Ps = [], this.parts.set(ss, Ps)), Ps[Ms] = qs, this.acks.filePartDone(ss, Ms)
      }
      onReady(ss) {
        var Ms;
        const qs = null !== (Ms = this.parts.get(ss.save)) && void 0 !== Ms ? Ms : [];
        this.parts.delete(ss.save);
        const Ps = function(ss, Ms, qs) {
          if (ss.length !== Ms) return null;
          let Ps = 0;
          for (let bs = 0; bs < Ms; bs++) {
            if (void 0 === ss[bs]) return null;
            Ps += ss[bs].byteLength
          }
          if (Ps !== qs) return null;
          if (1 === Ms) return ss[0];
          const as = new Uint8Array(qs);
          let Ys = 0;
          for (const bs of ss) as.set(bs, Ys), Ys += bs.byteLength;
          return as
        }(qs, ss.parts, ss.bytes);
        this.acks.fileDone(ss.save), null === Ps ? this.handlers.fileIncomplete(ss.save, ss.kind) : this.handlers.fileReady(ss.save, ss.kind, Ps)
      }
      onDiscarded(ss) {
        this.parts.delete(ss)
      }
    }

    function vY() {
      return qs.e(80).then((() => qs(67250)))
    }
    class FY {
      constructor(ss) {
        var Ms;
        this.deps = ss, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: qs
        } = ss;
        this.recorder = new qY({
          client: qs,
          live: () => {
            var ss;
            return !0 !== (null === (ss = this.viewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          viewerOpen: ss.viewerOpen,
          notify: ss.notify,
          download: Ms => {
            var qs;
            null === (qs = ss.download) || void 0 === qs || qs.call(ss, Ms)
          },
          canDownload: null !== (Ms = ss.canDownload) && void 0 !== Ms ? Ms : () => !0,
          onState: ss.onRecorderState,
          onSaveState: ss.onSaveState
        }), this.parts = new gY(qs, {
          fileReady: (ss, Ms, qs) => {
            var Ps;
            Ms === ds.yd.Edited ? null === (Ps = this.viewer) || void 0 === Ps || Ps.saveDone(qs) : this.recorder.fileReady(Ms, qs)
          },
          fileIncomplete: (ss, Ms) => {
            this.saveFailed(Ms)
          }
        });
        const Ps = {
          replayFailed: ss => {
            var Ms;
            null === (Ms = this.viewer) || void 0 === Ms || Ms.onFailed(ss)
          },
          replayOption: Ms => {
            var qs;
            null === (qs = ss.onReplayOption) || void 0 === qs || qs.call(ss, Ms)
          },
          replayUiEvent: Ms => {
            var qs;
            null === (qs = ss.onReplayUiEvent) || void 0 === qs || qs.call(ss, Ms)
          },
          filePart: (ss, Ms, qs) => {
            this.parts.onPart(ss, Ms, qs)
          },
          fileReady: ss => {
            this.parts.onReady(ss)
          },
          replayOpened: Ms => {
            var qs;
            null === (qs = ss.onReplayOpened) || void 0 === qs || qs.call(ss, Ms)
          },
          recorderEvent: ss => {
            var Ms;
            switch (ss.what) {
              case ds.id.FileDiscarded:
                this.parts.onDiscarded(ss.save);
                break;
              case ds.id.SaveFailed:
                this.saveFailed(ss.kind);
                break;
              case ds.id.SaveBusy:
                if (null !== (Ms = this.viewer) && void 0 !== Ms && Ms.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(ss);
                break;
              default:
                this.recorder.onEvent(ss)
            }
          }
        };
        this.sink = function(ss, Ms) {
          return {
            onReplayEvent: YY(ss, Ms)
          }
        }(Ps, ss.buffer), this.recorderEvents = bY(Ps)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ss;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ss = this.deps.loadViewer) && void 0 !== ss ? ss : vY)().catch((ss => {
          throw this.viewerChunk = null, ss
        })), this.viewerChunk.then((ss => (this.viewer ??= new ss.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ss, Ms;
            null === (ss = (Ms = this.deps).onViewerChange) || void 0 === ss || ss.call(Ms)
          }
        }), this.viewer))))
      }
      activated(ss) {
        this.recorder.activated(ss)
      }
      afterFrame(ss) {
        try {
          ss > 0 && this.recorder.iX()
        } finally {
          var Ms;
          null === (Ms = this.viewer) || void 0 === Ms || Ms.afterFrame()
        }
      }
      end() {
        var ss;
        null === (ss = this.viewer) || void 0 === ss || ss.end()
      }
      saveFailed(ss) {
        var Ms;
        ss === ds.yd.Edited ? null === (Ms = this.viewer) || void 0 === Ms || Ms.saveFailed(!1) : this.recorder.failed(ss)
      }
    }
    var zY = qs(44156),
      XY = qs(44171),
      dY = qs(6520),
      oY = qs(44278);
    class BY {
      constructor(ss) {
        this.deps = ss, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ss, Ms) {
        if (!this.deps.live() || 0 === ss && 0 === Ms) return;
        const qs = (0, Rs.t)(0, performance.now()),
          Ps = this.deps.dragScale();
        (0, oY.i)((() => {
          (0, Rs.z)(ds.Eb.MouseDown, 0, 0, 0, qs), (0, Rs.z)(ds.Eb.MouseMove, 0, ss * Ps, Ms * Ps, 0), (0, Rs.z)(ds.Eb.MouseUp, 0, 0, 0, qs)
        }))
      }
      move(ss) {
        var Ms, qs;
        this.analogue[0] = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.x) && void 0 !== Ms ? Ms : 0, this.analogue[1] = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.y) && void 0 !== qs ? qs : 0, this.send()
      }
      holdVertical(ss, Ms) {
        const qs = "freeCamUp" === ss ? Bs.Pb.Up : Bs.Pb.Down;
        this.keys = Ms ? this.keys | qs : this.keys & ~qs, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ss = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ss && !(0, Bs.te)(ss, 0, this.analogue, this.keys)
      }
    }
    var OY = qs(5413),
      JY = qs(1200),
      iY = qs(964),
      DY = qs(90),
      tY = qs(36355),
      GY = qs(1176),
      ZY = qs(10833);

    function UY() {
      const ss = Ps.d.get("clientEscMenuOptions"),
        Ms = (0, JY.G)(ss);
      return {
        mouse: (0, DY.isMobile)() ? Ms : ss.mouseSensitivity,
        touch: Ms,
        fovPercent: (0, JY.p)(ss)
      }
    }

    function QY() {
      const ss = Ps.d.get("clientEscMenuOptions"),
        Ms = Ps.d.get("isTouchScreen") ? (0, JY.G)(ss) : ss.mouseSensitivity,
        qs = UY().mouse;
      return qs > 0 ? Ms / qs : 1
    }

    function WY(ss) {
      const Ms = () => {
        ss.setSoundPrefs(Ps.d.get("soundVolume"), Ps.d.get("soundOnFromAd"))
      };
      let qs = null;
      const as = () => {
        const {
          showFog: Ms,
          enableLighting: as,
          fogChunkDistance: Ys,
          chunkFadeIn: bs
        } = Ps.d.get("clientEscMenuOptions"), gs = {
          showFog: Ms,
          lighting: as,
          fogChunks: Ys,
          chunkFade: bs,
          cellLight: (0, OY.k)("cellLight") ? (0, OY.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        qs && (0, ds.Be)(qs) === (0, ds.Be)(gs) && qs.fogChunks === Ys || (qs = gs, ss.setEnvPrefs(qs))
      };
      let Ys = null;
      const gs = () => {
        const Ms = function() {
          const ss = Ps.d.get("clientEscMenuOptions");
          return {
            nametagsHidden: Ps.d.get("areNametagsHidden"),
            crouchToggle: ss.crouchIsToggle,
            bhopDisabled: ss.disableBunnyHopping,
            disableBobbing: ss.disableBobbing,
            hitFreezeOff: !ss.hitFreeze,
            hitFreezeFull: ss.hitFreezeFull,
            ezTowering: ss.ezTowering ? (0, iY.i)() : null,
            ezBridging: ss.ezBridging,
            showChunkBorders: ss.showChunkBorders,
            touchWalk: !(0, ZY.f)(),
            edgeGuard: ss.touchEdgeGuard,
            edgeGuardLong: (0, GY.b)(),
            nametagCutDistance: (0, tY.e)()
          }
        }();
        (0, ps.Be)(Ys, Ms) || (Ys = Ms, ss.setUiPrefs(Ms))
      };
      let vs = null;
      const Fs = () => {
        const Ms = UY();
        (0, ps.Be)(vs, Ms) || (vs = Ms, ss.setLookPrefs(Ms))
      };
      Ms(), as(), gs(), Fs();
      const zs = [(0, bs.o)("appManagerUpdated|soundVolume", Ms), (0, bs.o)("appManagerUpdated|soundOnFromAd", Ms), (0, bs.o)("appManagerUpdated|clientEscMenuOptions", (() => {
        as(), gs(), Fs()
      })), (0, bs.o)(ZY.e, gs), (0, bs.o)("appManagerUpdated|enabledDebugFeatures", as), (0, bs.o)("appManagerUpdated|areNametagsHidden", gs), (0, bs.o)("appManagerUpdated|showDistantNametags", gs), (0, JY.K)(Fs)];
      return () => {
        for (const ss of zs) ss()
      }
    }
    var EY = qs(44251),
      cY = qs(44257);
    var SY = (0, cY.c)("lend"),
      pY = (0, cY.c)("starting"),
      HY = (0, cY.c)("generation"),
      KY = (0, cY.c)("end");
    class nY {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, KY, {
          value: IY
        }), Object.defineProperty(this, SY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, HY, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, EY.b)(this, SY)[SY] || (0, EY.b)(this, pY)[pY]
      }
      async start(ss) {
        if (this.active) return "busy";
        const Ms = (0, EY.b)(this, HY)[HY];
        (0, EY.b)(this, pY)[pY] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, EY.b)(this, pY)[pY] = !1
        }
        if (Ms !== (0, EY.b)(this, HY)[HY]) return "refused";
        const qs = this.deps.beginSave();
        if (!qs) return "refused";
        const Ps = Number(BigInt.asUintN(32, ss)),
          as = Number(BigInt.asUintN(32, ss >> 32n));
        let Ys = "refused";
        return this.deps.recorderCall(((ss, Ms) => {
          const bs = qs.editState,
            gs = ss.stage(bs.length);
          0 !== gs ? (new Uint8Array(Ms.buffer, gs, bs.length).set(bs), ss.BFs(qs.headLen, Ps, as) && (Ys = "sealing")) : Ys = "tooLarge"
        }), !0), "sealing" !== Ys ? (qs.end(), Ys) : ((0, EY.b)(this, SY)[SY] = qs, "sealing")
      }
      beforeRecorderStep() {
        const ss = (0, EY.b)(this, SY)[SY];
        if (!ss) return null;
        let Ms = -1,
          qs = 0;
        if (!this.deps.recorderCall((ss => {
            Ms = ss.OFs(), Ms > 0 && (qs = ss.JFs())
          }))) return (0, EY.b)(this, KY)[KY](ss, "stopped");
        if (Ms < 0) return (0, EY.b)(this, KY)[KY](ss, "read");
        if (0 === Ms) return null;
        const Ps = ss.head(qs, Ms);
        let as = !1;
        if (Ps && this.deps.recorderCall(((ss, qs) => {
            const Ys = ss.stage(Ms);
            0 !== Ys && (new Uint8Array(qs.buffer, Ys, Ms).set(Ps), as = !0)
          }), !0), as) return null;
        const Ys = ss.givenUp();
        this.deps.recorderCall((ss => {
          ss.iFs()
        }));
        const bs = (0, EY.b)(this, KY)[KY](ss, Ys ? "givenUp" : "stopped");
        return Ys && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), bs
      }
      stop() {
        (0, EY.b)(this, HY)[HY]++;
        const ss = (0, EY.b)(this, SY)[SY];
        ss && (this.deps.recorderCall((ss => {
          ss.iFs()
        })), (0, EY.b)(this, KY)[KY](ss, "stopped"))
      }
    }

    function IY(ss, Ms) {
      return (0, EY.b)(this, SY)[SY] = null, ss.end(), Ms
    }

    function kY(ss, Ms) {
      const qs = new Uint8Array(4),
        Ps = new DataView(qs.buffer);
      return Ps.setUint8(0, ss ? 1 : 0), Ps.setUint16(2, Math.max(0, Math.min(65535, Math.round(Ms))), !0), qs
    }

    function xY(ss, Ms) {
      return ss > function(ss) {
        return 16777216 + 314572.8 * Math.max(0, ss)
      }(Ms) + 33554432
    }
    let LY = null;

    function TY(ss) {
      return LY ??= async function(ss) {
        const Ms = ss.loadInFlight();
        Ms && await Ms.catch((() => {}));
        if (ss.trapped()) return "trapped";
        if (ss.busy() || !xY(ss.memoryBytes(), ss.clipSeconds())) return "uz";
        ss.unload();
        let qs = !1;
        try {
          qs = await ss.load()
        } catch {
          qs = !1
        }
        if (!qs) return ss.trapped() ? "trapped" : ss.kB() ? "kB" : "failed";
        return "recycled"
      }(ss).finally((() => {
        LY = null
      })), LY
    }
    const lY = "Replay recording couldn't load, so try again.",
      AY = "Replay recording stopped working, so reload the page to record replays again.",
      fY = new Set([ds.kd.ToggleRecording, ds.kd.SaveClip]);
    var RY = (0, cY.c)("bindings"),
      yY = (0, cY.c)("module"),
      CY = (0, cY.c)("memory"),
      eY = (0, cY.c)("trapped"),
      hY = (0, cY.c)("kB"),
      NY = (0, cY.c)("recycleDue"),
      uY = (0, cY.c)("loading"),
      VY = (0, cY.c)("generation"),
      wY = (0, cY.c)("viewDrawn"),
      rY = (0, cY.c)("clip"),
      jY = (0, cY.c)("session"),
      mY = (0, cY.c)("control"),
      sb = (0, cY.c)("deferred"),
      Mb = (0, cY.c)("coreU8"),
      qb = (0, cY.c)("coreU32"),
      Pb = (0, cY.c)("moduleU8"),
      ab = (0, cY.c)("edited"),
      Yb = (0, cY.c)("sendSession"),
      bb = (0, cY.c)("checkNotInEvents"),
      gb = (0, cY.c)("clipping"),
      vb = (0, cY.c)("busy"),
      Fb = (0, cY.c)("use"),
      zb = (0, cY.c)("ensureLoaded"),
      Xb = (0, cY.c)("loadOnce"),
      db = (0, cY.c)("recycleAfterStep"),
      ob = (0, cY.c)("settleRecycle"),
      Bb = (0, cY.c)("load"),
      Ob = (0, cY.c)("attach"),
      Jb = (0, cY.c)("resendHeld"),
      ib = (0, cY.c)("recycle"),
      Db = (0, cY.c)("send"),
      tb = (0, cY.c)("unload"),
      Gb = (0, cY.c)("dropModule"),
      Zb = (0, cY.c)("coreBytes"),
      Ub = (0, cY.c)("coreWords"),
      Qb = (0, cY.c)("moduleBytes"),
      Wb = (0, cY.c)("loadFailed"),
      Eb = (0, cY.c)("call"),
      cb = (0, cY.c)("guard"),
      Sb = (0, cY.c)("trapOn");
    class pb {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, Sb, {
          value: mb
        }), Object.defineProperty(this, cb, {
          value: jb
        }), Object.defineProperty(this, Eb, {
          value: rb
        }), Object.defineProperty(this, Wb, {
          value: wb
        }), Object.defineProperty(this, Qb, {
          value: Vb
        }), Object.defineProperty(this, Ub, {
          value: ub
        }), Object.defineProperty(this, Zb, {
          value: Nb
        }), Object.defineProperty(this, Gb, {
          value: hb
        }), Object.defineProperty(this, tb, {
          value: eb
        }), Object.defineProperty(this, Db, {
          value: Cb
        }), Object.defineProperty(this, ib, {
          value: yb
        }), Object.defineProperty(this, Jb, {
          value: Rb
        }), Object.defineProperty(this, Ob, {
          value: fb
        }), Object.defineProperty(this, Bb, {
          value: Ab
        }), Object.defineProperty(this, ob, {
          value: lb
        }), Object.defineProperty(this, db, {
          value: Tb
        }), Object.defineProperty(this, Xb, {
          value: Lb
        }), Object.defineProperty(this, zb, {
          value: xb
        }), Object.defineProperty(this, Fb, {
          value: kb
        }), Object.defineProperty(this, vb, {
          value: Ib
        }), Object.defineProperty(this, gb, {
          value: nb
        }), Object.defineProperty(this, bb, {
          value: Kb
        }), Object.defineProperty(this, Yb, {
          value: Hb
        }), Object.defineProperty(this, RY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, yY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, CY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, eY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, hY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, NY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VY, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, wY, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mY, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, sb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Mb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, qb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ab, {
          writable: !0,
          value: void 0
        }), (0, EY.b)(this, ab)[ab] = new nY({
          ensureLoaded: () => (0, EY.b)(this, zb)[zb](),
          recorderCall: (ss, Ms) => {
            Ms && (0, EY.b)(this, bb)[bb]("an edited save's stage");
            const qs = (0, EY.b)(this, Eb)[Eb](((Ms, qs) => (ss(Ms, qs), !0)));
            return null !== qs && void 0 !== qs && qs
          },
          beginSave: ss.beginSave,
          givenUp: ss.givenUp
        })
      }
      get active() {
        return null !== (0, EY.b)(this, yY)[yY]
      }
      get trapped() {
        return (0, EY.b)(this, eY)[eY]
      }
      get loading() {
        return null !== (0, EY.b)(this, uY)[uY]
      }
      prefetch() {
        (0, EY.b)(this, hY)[hY] || (0, EY.b)(this, eY)[eY] || (0, EY.b)(this, yY)[yY] || (0, EY.b)(this, uY)[uY] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, EY.b)(this, wY)[wY] = !0, (0, EY.b)(this, gb)[gb]() && (0, EY.b)(this, Fb)[Fb]()
      }
      prefs(ss, Ms) {
        (0, EY.b)(this, rY)[rY] = {
          on: ss,
          seconds: Ms
        }, (0, EY.b)(this, Db)[Db](ds.ed.Prefs, kY(ss, Ms)), ss && (0, EY.b)(this, wY)[wY] && (0, EY.b)(this, Fb)[Fb]()
      }
      control(ss) {
        const Ms = function(ss) {
          return new Uint8Array([ss, 0, 0, 0])
        }(ss);
        if (fY.has(ss)) {
          if (!(0, EY.b)(this, eY)[eY]) return (0, EY.b)(this, yY)[yY] ? void(0, EY.b)(this, Db)[Db](ds.ed.Control, Ms) : ((0, EY.b)(this, mY)[mY] = Ms, void(0, EY.b)(this, Fb)[Fb]());
          this.deps.failed(AY)
        } else(0, EY.b)(this, hY)[hY] || this.deps.coreCommand(ds.ed.Control, Ms)
      }
      session(ss) {
        (0, EY.b)(this, jY)[jY] = ss, (0, EY.b)(this, Yb)[Yb](ss)
      }
      filePartDone(ss, Ms) {
        (0, EY.b)(this, Db)[Db](ds.ed.FilePartDone, function(ss, Ms) {
          const qs = new Uint8Array(8),
            Ps = new DataView(qs.buffer);
          return Ps.setUint32(0, ss, !0), Ps.setUint32(4, Ms, !0), qs
        }(ss, Ms))
      }
      fileDone(ss) {
        return (0, EY.b)(this, Db)[Db](ds.ed.FileDone, function(ss) {
          const Ms = new Uint8Array(4);
          return new DataView(Ms.buffer).setUint32(0, ss, !0), Ms
        }(ss)), (0, EY.b)(this, db)[db]()
      }
      saveEdited(ss) {
        return (0, EY.b)(this, bb)[bb]("saveEdited"), (0, EY.b)(this, ab)[ab].start(ss)
      }
      afterFrame() {
        if (!(0, EY.b)(this, yY)[yY]) return;
        "read" === (0, EY.b)(this, ab)[ab].beforeRecorderStep() && (0, EY.b)(this, db)[db]();
        const ss = (0, EY.b)(this, NY)[NY];
        (0, EY.b)(this, NY)[NY] = null;
        const Ms = (0, EY.b)(this, yY)[yY],
          qs = (0, EY.b)(this, CY)[CY];
        if (!Ms || !qs) return void(null === ss || void 0 === ss || ss.resolve((0, EY.b)(this, eY)[eY] ? "trapped" : "uz"));
        const {
          core: Ps
        } = this.deps, as = Ps.Yvs(2);
        let Ys, bs, gs, vs, Fs = 0,
          zs = 0;
        if (0 !== as) {
          var Xs, ds;
          const ss = (0, EY.b)(this, Ub)[Ub]();
          Fs = null !== (Xs = ss[as >>> 2]) && void 0 !== Xs ? Xs : 0, zs = null !== (ds = ss[1 + (as >>> 2)]) && void 0 !== ds ? ds : 0
        }
        try {
          if (zs > 0) {
            const ss = Ms.feed(zs);
            0 !== ss && (0, EY.b)(this, Qb)[Qb](qs).set((0, EY.b)(this, Zb)[Zb]().subarray(Fs, Fs + zs), ss)
          }
          Ys = Ms.step(), bs = Ms.GFs(), gs = Ms.ZFs(), vs = Ms.UFs()
        } catch (os) {
          if (!(0, EY.b)(this, Sb)[Sb](os)) throw null === ss || void 0 === ss || ss.resolve("uz"), os;
          return void(null === ss || void 0 === ss || ss.resolve("trapped"))
        }
        if (Ys > 0) {
          const ss = Ps.Pvs(2, Ys);
          0 !== ss && (0, EY.b)(this, Zb)[Zb]().set((0, EY.b)(this, Qb)[Qb](qs).subarray(bs, bs + Ys), ss)
        }
        if (gs > 0) {
          (0, EY.b)(this, sb)[sb] = [];
          try {
            this.deps.events(new Uint8Array(qs.buffer, vs, gs), qs)
          } catch (os) {
            throw null === ss || void 0 === ss || ss.resolve("uz"), os
          } finally {
            const ss = (0, EY.b)(this, sb)[sb];
            (0, EY.b)(this, sb)[sb] = null;
            for (const [Ms, qs] of ss)(0, EY.b)(this, Db)[Db](Ms, qs)
          }
        }
        if (!(0, EY.b)(this, gb)[gb]() && !(0, EY.b)(this, vb)[vb]()) return (0, EY.b)(this, tb)[tb](), void(null === ss || void 0 === ss || ss.resolve("uz"));
        null === ss || void 0 === ss || ss.resolve((0, EY.b)(this, ib)[ib]())
      }
      dispose() {
        (0, EY.b)(this, hY)[hY] = !0, (0, EY.b)(this, tb)[tb]()
      }
    }

    function Hb(ss) {
      (0, EY.b)(this, Db)[Db](ds.ed.Session, function(ss) {
        const Ms = new TextEncoder,
          qs = Ms.encode(ss.game).subarray(0, 65535),
          Ps = Ms.encode(ss.lobby).subarray(0, 65535),
          as = new Uint8Array(22 + qs.length + 2 + Ps.length),
          Ys = new DataView(as.buffer);
        Ys.setFloat64(0, ss.unixMs, !0), Ys.setBigUint64(8, BigInt.asUintN(64, ss.session), !0), Ys.setUint8(16, ss.lobbyType);
        let bs = 20;
        for (const gs of [qs, Ps]) Ys.setUint16(bs, gs.length, !0), as.set(gs, bs + 2), bs += 2 + gs.length;
        return as
      }({
        ...ss,
        unixMs: this.deps.unixNow()
      }))
    }

    function Kb(ss) {
      false
    }

    function nb() {
      var ss, Ms;
      return null !== (ss = null === (Ms = (0, EY.b)(this, rY)[rY]) || void 0 === Ms ? void 0 : Ms.on) && void 0 !== ss && ss
    }

    function Ib() {
      const ss = (0, EY.b)(this, yY)[yY];
      let Ms = !0;
      if (ss) try {
        Ms = ss.busy()
      } catch (qs) {
        if (!(0, EY.b)(this, Sb)[Sb](qs)) throw qs
      }
      return Ms || (0, EY.b)(this, ab)[ab].active
    }
    async function kb() {
      !(0, EY.b)(this, hY)[hY] && this.deps.allowed() ? await (0, EY.b)(this, zb)[zb]() : (0, EY.b)(this, mY)[mY] = null
    }

    function xb() {
      return (0, EY.b)(this, eY)[eY] || (0, EY.b)(this, hY)[hY] ? Promise.resolve(!1) : (0, EY.b)(this, yY)[yY] ? Promise.resolve(!0) : ((0, EY.b)(this, uY)[uY] ??= (0, EY.b)(this, Xb)[Xb](), (0, EY.b)(this, uY)[uY])
    }
    async function Lb() {
      let ss = !1;
      try {
        return ss = await (0, EY.b)(this, Bb)[Bb](), ss
      } finally {
        ss || ((0, EY.b)(this, mY)[mY] = null), (0, EY.b)(this, uY)[uY] = null
      }
    }

    function Tb() {
      if (!(0, EY.b)(this, yY)[yY]) return Promise.resolve((0, EY.b)(this, eY)[eY] ? "trapped" : "uz");
      if (!(0, EY.b)(this, NY)[NY]) {
        let ss = () => {};
        const Ms = new Promise((Ms => {
          ss = Ms
        }));
        (0, EY.b)(this, NY)[NY] = {
          promise: Ms,
          resolve: ss
        }
      }
      return (0, EY.b)(this, NY)[NY].promise
    }

    function lb(ss) {
      const Ms = (0, EY.b)(this, NY)[NY];
      (0, EY.b)(this, NY)[NY] = null, null === Ms || void 0 === Ms || Ms.resolve(ss)
    }
    async function Ab() {
      let ss = (0, EY.b)(this, RY)[RY];
      if (!ss) {
        const Ms = (0, EY.b)(this, VY)[VY];
        try {
          ss = await this.deps.load()
        } catch (qs) {
          return Ms === (0, EY.b)(this, VY)[VY] && await (0, EY.b)(this, Wb)[Wb](qs), !1
        }
        if (Ms !== (0, EY.b)(this, VY)[VY]) return this.deps.unload(), !1;
        const Ps = ss,
          as = (0, EY.b)(this, cb)[cb]((() => Ps.dvs()));
        if (void 0 === as) return !1;
        const Ys = this.deps.core.ovs();
        if (as !== Ys) return await (0, EY.b)(this, Wb)[Wb](new Error(`recorder port version ${as}, the core's ${Ys}`)), !1;
        (0, EY.b)(this, RY)[RY] = ss
      }
      const Ms = ss;
      try {
        if (!(0, EY.b)(this, cb)[cb]((() => ((0, EY.b)(this, yY)[yY] = new Ms.QFs, (0, EY.b)(this, CY)[CY] = Ms.DFs(), !0)))) return !1;
        (0, EY.b)(this, Jb)[Jb]();
        const ss = (0, EY.b)(this, mY)[mY];
        return (0, EY.b)(this, mY)[mY] = null, ss && (0, EY.b)(this, Db)[Db](ds.ed.Control, ss), (0, EY.b)(this, Ob)[Ob]()
      } catch (qs) {
        return (0, EY.b)(this, tb)[tb](), await (0, EY.b)(this, Wb)[Wb](qs), !1
      }
    }

    function fb() {
      return this.deps.core.avs(0), 1 === this.deps.core.avs(1) || ((0, EY.b)(this, tb)[tb](), this.deps.failed(lY), !1)
    }

    function Rb() {
      (0, EY.b)(this, rY)[rY] && (0, EY.b)(this, Db)[Db](ds.ed.Prefs, kY((0, EY.b)(this, rY)[rY].on, (0, EY.b)(this, rY)[rY].seconds)), (0, EY.b)(this, jY)[jY] && (0, EY.b)(this, Yb)[Yb]((0, EY.b)(this, jY)[jY])
    }

    function yb() {
      return TY({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ss, Ms;
          return null !== (ss = null === (Ms = (0, EY.b)(this, rY)[rY]) || void 0 === Ms ? void 0 : Ms.seconds) && void 0 !== ss ? ss : 0
        },
        trapped: () => (0, EY.b)(this, eY)[eY],
        busy: () => (0, EY.b)(this, vb)[vb](),
        loadInFlight: () => (0, EY.b)(this, uY)[uY],
        kB: () => (0, EY.b)(this, hY)[hY],
        unload: () => {
          (0, EY.b)(this, tb)[tb]()
        },
        load: () => (0, EY.b)(this, zb)[zb]()
      })
    }

    function Cb(ss, Ms) {
      (0, EY.b)(this, sb)[sb] ? (0, EY.b)(this, sb)[sb].push([ss, Ms]): (0, EY.b)(this, Eb)[Eb](((qs, Ps) => {
        const as = qs.tFs(Ms.length);
        0 !== as && (new Uint8Array(Ps.buffer, as, Ms.length).set(Ms), qs.command(ss, Ms.length))
      }))
    }

    function eb() {
      (0, EY.b)(this, VY)[VY]++, (0, EY.b)(this, ob)[ob]("uz"), (0, EY.b)(this, ab)[ab].stop(), this.deps.core.avs(0), (0, EY.b)(this, Gb)[Gb](), (0, EY.b)(this, eY)[eY] || ((0, EY.b)(this, RY)[RY] = null, this.deps.unload())
    }

    function hb() {
      (0, EY.b)(this, Eb)[Eb]((ss => {
        ss.free()
      })), (0, EY.b)(this, yY)[yY] = null, (0, EY.b)(this, CY)[CY] = null, (0, EY.b)(this, Pb)[Pb] = null
    }

    function Nb() {
      var ss;
      const Ms = this.deps.coreBuffer();
      return (null === (ss = (0, EY.b)(this, Mb)[Mb]) || void 0 === ss ? void 0 : ss.buffer) !== Ms && ((0, EY.b)(this, Mb)[Mb] = new Uint8Array(Ms)), (0, EY.b)(this, Mb)[Mb]
    }

    function ub() {
      var ss;
      const Ms = this.deps.coreBuffer();
      return (null === (ss = (0, EY.b)(this, qb)[qb]) || void 0 === ss ? void 0 : ss.buffer) !== Ms && ((0, EY.b)(this, qb)[qb] = new Uint32Array(Ms, 0, Ms.byteLength >>> 2)), (0, EY.b)(this, qb)[qb]
    }

    function Vb(ss) {
      var Ms;
      const qs = ss.buffer;
      return (null === (Ms = (0, EY.b)(this, Pb)[Pb]) || void 0 === Ms ? void 0 : Ms.buffer) !== qs && ((0, EY.b)(this, Pb)[Pb] = new Uint8Array(qs)), (0, EY.b)(this, Pb)[Pb]
    }
    async function wb(ss) {
      await this.deps.staleOr(ss, (() => {
        this.deps.failed(lY)
      }))
    }

    function rb(ss) {
      const Ms = (0, EY.b)(this, yY)[yY],
        qs = (0, EY.b)(this, CY)[CY];
      if (Ms && qs) return (0, EY.b)(this, cb)[cb]((() => ss(Ms, qs)))
    }

    function jb(ss) {
      if (!(0, EY.b)(this, eY)[eY]) try {
        return ss()
      } catch (Ms) {
        if (!(0, EY.b)(this, Sb)[Sb](Ms)) throw Ms;
        return
      }
    }

    function mb(ss) {
      return ss instanceof WebAssembly.RuntimeError && ((0, EY.b)(this, eY)[eY] = !0, (0, EY.b)(this, yY)[yY] = null, (0, EY.b)(this, CY)[CY] = null, (0, EY.b)(this, Pb)[Pb] = null, (0, EY.b)(this, RY)[RY] = null, (0, EY.b)(this, mY)[mY] = null, (0, EY.b)(this, ob)[ob]("trapped"), this.deps.core.avs(0), (0, EY.b)(this, ab)[ab].stop(), this.deps.crash(this.deps.markTrapped(ss)), this.deps.failed(AY), !0)
    }
    var sg = qs(41770);
    const Mg = new Map([
      ["skyblock", () => qs.e(66).then((() => qs(41765)))]
    ]);

    function qg(ss) {
      const Ms = Mg.get(ss);
      return Ms ? Ms().then((() => {
        const Ms = (0, sg.d)(ss);
        if (!Ms) throw new Error(`${ss}'s replay hook module registered no hook`);
        return Ms
      })) : null
    }
    class Pg {
      constructor(ss) {
        this.deps = ss, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ss) {
        if (this.pending.clear(), ss === this.game && null !== this.hook) return void(this.all = !0);
        const Ms = ++this.generation;
        this.game = ss, this.hook = null, this.all = !1;
        const qs = this.deps.loadHook(ss);
        null === qs || void 0 === qs || qs.then((ss => {
          Ms === this.generation && (this.hook = ss, this.all = !0)
        }), (ss => {
          Ms === this.generation && this.deps.onError(ss)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(ss) {
        null === this.hook || this.all || this.pending.set(ss, !0)
      }
      entityInfoChanged(ss) {
        null === this.hook || this.all || this.pending.has(ss) || this.pending.set(ss, !1)
      }
      flush(ss) {
        const {
          hook: Ms
        } = this;
        if (null === Ms || !ss || !this.all && 0 === this.pending.size) return;
        const qs = this.deps.cmd();
        if (null === qs) return;
        const {
          api: Ps
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ss,
            count: Ms
          } = YP(Ps, this.ids);
          this.ids = ss;
          for (let qs = 0; qs < Ms; qs++) this.pending.set(ss[qs], !0)
        }
        const as = this.ids = bP(this.ids, this.pending.size);
        let Ys = 0;
        for (const Fs of this.pending.keys()) as[Ys++] = Fs;
        const bs = [],
          gs = gP(Ps, as, Ys, ((ss, Ms) => {
            null !== Ms && bs.push({
              serverId: ss,
              info: Ms,
              spawned: !0 === this.pending.get(ss)
            })
          }));
        if (gs) {
          this.pending.clear();
          for (const {
              serverId: ss,
              info: Ps,
              spawned: as
            }
            of bs) try {
            Ms(Ps, {
              setFacingTolerance: Ms => {
                null === Ms && as || Sq(qs, ss, Ms) || this.pending.set(ss, as)
              }
            })
          } catch (vs) {
            this.deps.onError(vs)
          }
        }
      }
    }
    var ag = (0, cY.c)("bindings"),
      Yg = (0, cY.c)("module"),
      bg = (0, cY.c)("memory"),
      gg = (0, cY.c)("trapped"),
      vg = (0, cY.c)("generation"),
      Fg = (0, cY.c)("loading"),
      zg = (0, cY.c)("lend"),
      Xg = (0, cY.c)("givenUp"),
      dg = (0, cY.c)("afterSave"),
      og = (0, cY.c)("opens"),
      Bg = (0, cY.c)("saveAskedAt"),
      Og = (0, cY.c)("unload"),
      Jg = (0, cY.c)("dropModule"),
      ig = (0, cY.c)("loadFailed"),
      Dg = (0, cY.c)("saveReadsBody"),
      tg = (0, cY.c)("command"),
      Gg = (0, cY.c)("call"),
      Zg = (0, cY.c)("guard"),
      Ug = (0, cY.c)("trapOn");
    class Qg {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, Ug, {
          value: ng
        }), Object.defineProperty(this, Zg, {
          value: Kg
        }), Object.defineProperty(this, Gg, {
          value: Hg
        }), Object.defineProperty(this, tg, {
          value: pg
        }), Object.defineProperty(this, Dg, {
          get: Sg,
          set: void 0
        }), Object.defineProperty(this, ig, {
          value: cg
        }), Object.defineProperty(this, Jg, {
          value: Eg
        }), Object.defineProperty(this, Og, {
          value: Wg
        }), Object.defineProperty(this, ag, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gg, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, vg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Fg, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, zg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dg, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, og, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Bg, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, EY.b)(this, Yg)[Yg] && null === (0, EY.b)(this, dg)[dg]
      }
      async open(ss, Ms) {
        if ((0, EY.b)(this, gg)[gg]) return ds.vd.ModuleTrap;
        let qs = (0, EY.b)(this, ag)[ag];
        if (!qs) {
          const ss = (0, EY.b)(this, vg)[vg];
          (0, EY.b)(this, Fg)[Fg]++;
          try {
            qs = await this.deps.load()
          } catch (as) {
            return (0, EY.b)(this, Fg)[Fg]--, ss !== (0, EY.b)(this, vg)[vg] ? "stopped" : (0, EY.b)(this, ig)[ig](as, Ms)
          }
          if ((0, EY.b)(this, Fg)[Fg]--, ss !== (0, EY.b)(this, vg)[vg]) return (0, EY.b)(this, ag)[ag] || 0 !== (0, EY.b)(this, Fg)[Fg] || (0, EY.b)(this, gg)[gg] || this.deps.unload(), "stopped";
          if ((0, EY.b)(this, gg)[gg]) return ds.vd.ModuleTrap;
          const Ps = qs.dvs(),
            Ys = this.deps.core.ovs();
          if (Ps !== Ys) return (0, EY.b)(this, ig)[ig](new Error(`replay port version ${Ps}, the core's ${Ys}`), Ms);
          (0, EY.b)(this, ag)[ag] = qs
        }
        if (!(0, EY.b)(this, Yg)[Yg]) {
          const ss = qs;
          if (!(0, EY.b)(this, Zg)[Zg]((() => {
              (0, EY.b)(this, Yg)[Yg] = new ss.WFs, (0, EY.b)(this, bg)[bg] = ss.EFs()
            }))) return ds.vd.ModuleTrap
        }
        let Ps = !1;
        return (0, EY.b)(this, Gg)[Gg](((Ms, qs) => {
          null !== (0, EY.b)(this, dg)[dg] && Ms.step(0, 0);
          const as = Ms.stage(ss.length);
          0 !== as && (new Uint8Array(qs.buffer, as, ss.length).set(ss), Ms.open(), (0, EY.b)(this, Xg)[Xg] = (0, EY.b)(this, zg)[zg], (0, EY.b)(this, dg)[dg] = null, (0, EY.b)(this, og)[og]++, Ps = !0)
        })) ? Ps ? "opening" : ds.vd.TooLarge : ds.vd.ModuleTrap
      }
      beforeFrame(ss) {
        const Ms = (0, EY.b)(this, Yg)[Yg],
          qs = (0, EY.b)(this, bg)[bg];
        if (!Ms || !qs || null !== (0, EY.b)(this, dg)[dg]) return;
        const {
          core: Ps
        } = this.deps, as = Ps.zvs(ss);
        if (as < 0) return;
        const Ys = Math.floor(as);
        let bs, gs;
        try {
          bs = Ms.step(Ys, as - Ys), gs = Ms.GFs()
        } catch (Fs) {
          return void(0, EY.b)(this, Ug)[Ug](Fs)
        }
        const vs = Ps.Pvs(1, bs);
        if (0 === vs) {
          const ss = (0, EY.b)(this, Gg)[Gg]((ss => {
            ss.close()
          }));
          if (!ss) return;
          return (0, EY.b)(this, Dg)[Dg] ? (0, EY.b)(this, dg)[dg] = "drop" : (0, EY.b)(this, Jg)[Jg](), void Ps.Fvs(ds.vd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), vs, bs).set(new Uint8Array(qs.buffer, gs, bs))
      }
      play() {
        (0, EY.b)(this, tg)[tg]((ss => {
          ss.play()
        }))
      }
      pause() {
        (0, EY.b)(this, tg)[tg]((ss => {
          ss.pause()
        }))
      }
      seek(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, EY.b)(this, tg)[tg]((qs => {
          qs.seek(ss, Ms)
        }))
      }
      setMark(ss, Ms) {
        return (0, EY.b)(this, tg)[tg]((qs => {
          qs.cFs(ss, Ms)
        }))
      }
      addKeyframe(ss, Ms) {
        return (0, EY.b)(this, tg)[tg]((qs => {
          qs.SFs(ss[0], ss[1], ss[2], Ms[0], Ms[1], Ms[2])
        }))
      }
      setKeyframe(ss, Ms) {
        return (0, EY.b)(this, tg)[tg]((qs => {
          qs.pFs(ss, Ms)
        }))
      }
      moveKeyframe(ss, Ms) {
        return (0, EY.b)(this, tg)[tg]((qs => {
          qs.HFs(ss, Ms)
        }))
      }
      deleteKeyframes(ss, Ms) {
        return (0, EY.b)(this, tg)[tg]((qs => {
          qs.KFs(ss, Ms)
        }))
      }
      crop(ss, Ms) {
        return null === (0, EY.b)(this, zg)[zg] && (0, EY.b)(this, tg)[tg]((qs => {
          qs.crop(ss, Ms)
        }))
      }
      beginSave() {
        const ss = (0, EY.b)(this, Bg)[Bg];
        if ((0, EY.b)(this, Bg)[Bg] = null, null !== ss && ss !== (0, EY.b)(this, og)[og]) return null;
        let Ms = 0,
          qs = null;
        if ((0, EY.b)(this, Gg)[Gg](((ss, Ps) => {
            Ms = ss.save(), 0 !== Ms && (qs = new Uint8Array(Ps.buffer, ss.nFs(), ss.IFs()).slice())
          })), 0 === Ms || !qs) return null;
        const Ps = {
          headLen: Ms,
          editState: qs,
          givenUp: () => (0, EY.b)(this, Xg)[Xg] === Ps,
          head: (ss, Ms) => {
            if ((0, EY.b)(this, zg)[zg] !== Ps || !(0, EY.b)(this, Dg)[Dg]) return null;
            let qs = null;
            return (0, EY.b)(this, Gg)[Gg](((Ps, as) => {
              const Ys = Ps.kFs();
              0 !== Ys && ss >= 0 && Ms >= 0 && ss + Ms <= Ys && (qs = new Uint8Array(as.buffer, Ps.xFs() + ss, Ms))
            })), qs
          },
          end: () => {
            if ((0, EY.b)(this, zg)[zg] !== Ps) return;
            (0, EY.b)(this, zg)[zg] = null, (0, EY.b)(this, Xg)[Xg] = null, (0, EY.b)(this, Gg)[Gg]((ss => {
              ss.LFs()
            }));
            const ss = (0, EY.b)(this, dg)[dg];
            (0, EY.b)(this, dg)[dg] = null, "unload" === ss ? (0, EY.b)(this, Og)[Og]() : "drop" === ss && (0, EY.b)(this, Jg)[Jg]()
          }
        };
        return (0, EY.b)(this, zg)[zg] = Ps, Ps
      }
      askSave() {
        (0, EY.b)(this, Bg)[Bg] = (0, EY.b)(this, og)[og]
      }
      setSpeed(ss) {
        (0, EY.b)(this, tg)[tg]((Ms => {
          Ms.TFs(ss)
        }))
      }
      setCameraMode(ss) {
        (0, EY.b)(this, tg)[tg]((Ms => {
          Ms.lFs(ss)
        }))
      }
      close() {
        (0, EY.b)(this, tg)[tg]((ss => {
          ss.close()
        }))
      }
      stop() {
        (0, EY.b)(this, vg)[vg]++, (0, EY.b)(this, Dg)[Dg] && ((0, EY.b)(this, Gg)[Gg]((ss => {
          ss.close()
        })), (0, EY.b)(this, Yg)[Yg]) ? (0, EY.b)(this, dg)[dg] = "unload" : (0, EY.b)(this, Og)[Og]()
      }
    }

    function Wg() {
      (0, EY.b)(this, Jg)[Jg](), (0, EY.b)(this, gg)[gg] || ((0, EY.b)(this, ag)[ag] = null, this.deps.unload())
    }

    function Eg() {
      (0, EY.b)(this, Gg)[Gg]((ss => {
        ss.free()
      })), (0, EY.b)(this, Yg)[Yg] = null, (0, EY.b)(this, bg)[bg] = null
    }
    async function cg(ss, Ms) {
      return await this.deps.staleOr(ss, (() => {}), {
        beforeReload: Ms
      }) ? "reloading" : ds.vd.ModuleLoad
    }

    function Sg() {
      return null !== (0, EY.b)(this, zg)[zg] && (0, EY.b)(this, Xg)[Xg] !== (0, EY.b)(this, zg)[zg]
    }

    function pg(ss) {
      return null === (0, EY.b)(this, dg)[dg] && (0, EY.b)(this, Gg)[Gg](ss)
    }

    function Hg(ss) {
      const Ms = (0, EY.b)(this, Yg)[Yg],
        qs = (0, EY.b)(this, bg)[bg];
      return !(!Ms || !qs) && (0, EY.b)(this, Zg)[Zg]((() => {
        ss(Ms, qs)
      }))
    }

    function Kg(ss) {
      if ((0, EY.b)(this, gg)[gg]) return !1;
      try {
        return ss(), !0
      } catch (Ms) {
        return (0, EY.b)(this, Ug)[Ug](Ms), !1
      }
    }

    function ng(ss) {
      if (!(ss instanceof WebAssembly.RuntimeError)) throw ss;
      (0, EY.b)(this, gg)[gg] = !0, (0, EY.b)(this, Yg)[Yg] = null, (0, EY.b)(this, bg)[bg] = null, (0, EY.b)(this, ag)[ag] = null, this.deps.crash(this.deps.markTrapped(ss)), this.deps.core.Fvs(ds.vd.ModuleTrap)
    }
    var Ig = qs(8169),
      kg = qs(44374);
    const xg = "[bloxd-wasm-client]";
    const Lg = String(MY);

    function Tg(ss) {
      return null === ss || ss === Lg ? void 0 : ss
    }

    function lg(ss) {
      var Ms, qs, Ps, as, Ys, gs, vs;
      switch (ss.what) {
        case ds.Cd.FlyingText: {
          let Ms;
          try {
            Ms = JSON.parse(ss.contentJson)
          } catch (Fs) {
            return void console.warn(`${xg} a replay's flying text isn't JSON`, Fs)
          }
          bs.l.ez("forceFlyingMiddleMessage", {
            content: Ms,
            Hs: ss.Hs,
            angle: ss.angle,
            Ks: ss.Ks
          });
          break
        }
        case ds.Cd.PlayerKilled:
          (0, kg.h)({
            kind: "killed",
            body: {
              deadEId: null !== (Ms = Tg(ss.dead)) && void 0 !== Ms ? Ms : "",
              killerEId: Tg(ss.killer),
              withItem: null !== (qs = ss.withItem) && void 0 !== qs ? qs : "",
              killstreak: ss.killstreak
            }
          });
          break;
        case ds.Cd.Killfeed:
          (0, kg.h)({
            kind: "custom",
            body: {
              killer: {
                eId: Tg(ss.killerId),
                name: null !== (Ps = ss.killerName) && void 0 !== Ps ? Ps : void 0,
                colour: null !== (as = ss.killerColour) && void 0 !== as ? as : void 0
              },
              victim: {
                eId: Tg(ss.victimId),
                name: null !== (Ys = ss.victimName) && void 0 !== Ys ? Ys : void 0,
                colour: null !== (gs = ss.victimColour) && void 0 !== gs ? gs : void 0
              },
              withItem: null !== (vs = ss.withItem) && void 0 !== vs ? vs : ""
            }
          })
      }
    }
    const Ag = "[bloxd-wasm-client]";

    function fg(ss) {
      if (void 0 === ss || null === ss || "" === ss) return null;
      const Ms = Number(ss);
      return Number.isInteger(Ms) && Ms > MY && Ms <= 2147483647 ? Ms : null
    }

    function Rg(ss) {
      return {
        id: fg(ss.eId),
        name: "string" === typeof ss.name ? ss.name : null,
        colour: "string" === typeof ss.colour ? ss.colour : null
      }
    }

    function yg(ss) {
      const Ms = (0, XY.j)(oP.$b.PlayerKilled, (Ms => {
          var qs, Ps;
          const as = (0, zY.g)(Ms);
          if (!(0, zY.d)(as)) return;
          const {
            deadEId: Ys,
            killerEId: bs,
            withItem: gs,
            killstreak: vs
          } = as;
          ss.recordPlayerKilled(null !== (qs = fg(Ys)) && void 0 !== qs ? qs : MY, null !== (Ps = fg(bs)) && void 0 !== Ps ? Ps : MY, "number" === typeof vs ? vs : 0, "string" === typeof gs ? gs : "")
        })),
        qs = (0, XY.j)(oP.$b.CustomKillfeed, (Ms => {
          const qs = (0, zY.g)(Ms);
          if (!(0, zY.d)(qs) || !(0, zY.d)(qs.killer) || !(0, zY.d)(qs.victim)) return;
          const {
            killer: Ps,
            victim: as,
            withItem: Ys
          } = qs;
          ss.recordKillfeed(Rg(Ps), Rg(as), "string" === typeof Ys ? Ys : null)
        }));
      return () => {
        Ms(), qs()
      }
    }

    function Cg(ss) {
      let Ms = null;
      const qs = () => {
        const {
          enableClipping: qs,
          clipDurationSeconds: as
        } = Ps.d.get("clientEscMenuOptions"), Ys = `${qs}:${as}`;
        Ys !== Ms && (Ms = Ys, ss.recorder.setPrefs(qs, as))
      };
      return qs(), (0, bs.o)("appManagerUpdated|clientEscMenuOptions", qs)
    }
    const eg = "replayModule",
      hg = "recorderModule",
      Ng = 64 << 20;

    function ug(ss, Ms, qs) {
      return function() {
        return ss.isStopped ? qs : Ms(...arguments)
      }
    }
    const Vg = {
      open: () => Promise.reject(new Error(ha.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function wg() {
      return qs.e(84).then((() => qs(67300)))
    }

    function rg(ss) {
      (0, ha.i)({
        text: ss,
        type: "Error"
      })
    }
    class jg {
      constructor(ss) {
        this.deps = ss, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Ms,
          api: Ps,
          core: as
        } = ss, Ys = () => ss.memory().buffer, bs = () => Ms.isStopped ? null : Ms.rings.cmd, gs = ug(Ms, ((ss, Ms) => as.Pvs(ss, Ms)), 0), vs = () => as.ovs();
        let Fs = null;
        this.replay = new Qg({
          core: {
            zvs: ug(Ms, (ss => as.zvs(ss)), -1),
            Pvs: gs,
            ovs: vs,
            Fvs: ug(Ms, (ss => {
              as.Fvs(ss)
            }), void 0)
          },
          coreBuffer: Ys,
          load: async () => (Fs = await qs.e(85).then((() => qs(67312))), Fs.loadReplayModule()),
          unload: () => {
            var ss;
            null === (ss = Fs) || void 0 === ss || ss.unloadReplayModule()
          },
          markTrapped: ss => Fs ? Fs.markReplayTrapped(ss) : new Error(String(ss)),
          staleOr: (Ms, qs, Ps) => ss.staleOr(eg, Ms, qs, Ps),
          crash: Ms => {
            ss.reportFault(eg, Ms)
          }
        });
        let zs = null;
        this.recorder = new pb({
          core: {
            avs: ug(Ms, (ss => as.avs(ss)), 0),
            Yvs: ug(Ms, (ss => as.Yvs(ss)), 0),
            Pvs: gs,
            ovs: vs
          },
          coreCommand: (ss, Ms) => {
            var qs, Ps;
            return null !== (qs = null === (Ps = bs()) || void 0 === Ps ? void 0 : Ps.writeCmd(ss, 0, Ms)) && void 0 !== qs && qs
          },
          coreBuffer: Ys,
          load: async () => (zs = await wg(), zs.loadRecorderModule()),
          prefetch: () => {
            wg().then((ss => ss.prefetchRecorderModule())).catch((ss => {
              console.warn(`${Ag} the recorder module didn't prefetch, so a save loads it:`, ss)
            }))
          },
          unload: () => {
            var ss;
            null === (ss = zs) || void 0 === ss || ss.unloadRecorderModule()
          },
          markTrapped: ss => zs ? zs.markRecorderTrapped(ss) : new Error(String(ss)),
          memoryBytes: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = zs) || void 0 === Ms ? void 0 : Ms.recorderMemoryBytes()) && void 0 !== ss ? ss : 0
          },
          staleOr: (Ms, qs) => ss.staleOr(hg, Ms, qs),
          crash: Ms => {
            ss.reportFault(hg, Ms)
          },
          allowed: () => !0 === ss.options.get("canRecordReplays"),
          failed: ss => {
            this.runtime.recorder.stopped(), rg(ss)
          },
          events: (ss, Ms) => {
            this.runtime.recorderEvents(ss, Ms)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: rg,
          unixNow: () => Date.now()
        });
        const Xs = new sY({
          core: {
            Svs: ug(Ms, (ss => as.Svs(ss)), 0),
            gvs: ug(Ms, (() => {
              as.gvs()
            }), void 0),
            bi: ug(Ms, (() => as.bi()), 0),
            Xvs: ug(Ms, (() => as.Xvs()), 0)
          },
          buffer: Ys,
          apiView: () => Ps.apiView,
          cmd: bs,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new Pg({
          api: Ps,
          cmd: bs,
          loadHook: qg,
          onError: ss => {
            console.warn(`${Ag} the recorded game's replay hooks:`, ss)
          }
        });
        const ds = new FY({
          client: Xs,
          buffer: Ys,
          setHoldDraws: ss => {
            Ms.setHoldDraws(ss)
          },
          notify: ha.i,
          onRecorderState: () => {
            var ss;
            null === (ss = (0, ua.g)()) || void 0 === ss || ss.recorderChanged()
          },
          onViewerChange: () => {
            var ss;
            null === (ss = (0, ua.g)()) || void 0 === ss || ss.viewerChanged()
          },
          onReplayOption: Ms => {
            ! function(ss, Ms) {
              var qs, Ps;
              const as = oP.ub[Ms.key];
              if (void 0 === as) return;
              let Ys = null !== (qs = Ms.value) && void 0 !== qs ? qs : JSON.parse(JSON.stringify(null !== (Ps = Ig.b[as]) && void 0 !== Ps ? Ps : null));
              if (null !== Ms.value && Ms.key < oP.Kb.Environment && "string" === typeof Ys) try {
                Ys = JSON.parse(Ys)
              } catch (bs) {
                return void console.warn(`${xg} a replay's ${as} isn't JSON`, bs)
              }
              ss.applyNewClientOptions({
                [as]: Ys
              })
            }(ss.options, Ms)
          },
          onReplayUiEvent: lg,
          onReplayOpened: Ms => {
            this.entityHooks.opened((0, ps.mc)(Ms)), ss.replayShaderPack(Ms)
          },
          meshPending: () => {
            var ss, qs;
            return null !== (ss = null === (qs = Ms.lastHeader) || void 0 === qs ? void 0 : qs.renderPending) && void 0 !== ss ? ss : 0
          },
          viewerOpen: Na.e,
          download: ss => {
            (0, Ca.n)(ss)
          },
          canDownload: Ca.j
        });
        this.runtime = ds, Ps.replay = ds.sink, (0, ua.s)(ds);
        const os = new BY({
          live: () => {
            var ss;
            return !Ms.isStopped && !0 === (null === (ss = ds.currentViewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          cmd: bs,
          dragScale: QY
        });
        this.freecam = os, (0, ua.r)(os), this.recordedOptions = function(ss, Ms) {
          const qs = oP.ub,
            Ps = qs.map(((qs, Ps) => Ms.subscribe(qs, (Ms => {
              ss.setOption(Ps, Ms)
            }))));
          return {
            sendAll() {
              ss.setAllOptions(qs.map((ss => Ms.get(ss))))
            },
            stop() {
              for (const ss of Ps) ss()
            }
          }
        }(ds.recorder, ss.options), this.stops = [(0, QP.p)((ss => {
          os.flush();
          try {
            this.replay.beforeFrame(ss)
          } catch (Ms) {
            this.deps.reportFault("replayFrame", Ms)
          }
        })), (0, QP.G)(((ss, Ms) => {
          try {
            this.recorder.afterFrame(), Ms && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (qs) {
            this.deps.reportFault("recorderFrame", qs)
          }
          try {
            ds.afterFrame(ss)
          } catch (qs) {
            this.deps.reportFault("replayRuntime", qs)
          }
        })), Cg(ds), () => {
          this.recordedOptions.stop()
        }, yg(ds.recorder), (0, dY.j)((ss => {
          let {
            action: Ms,
            down: qs
          } = ss;
          var Ps;
          qs && (null === (Ps = (0, ua.g)()) || void 0 === Ps || Ps.keyDown(Ms))
        }))];
        const Bs = () => {
          const ss = ds.currentViewer;
          return !0 === (null === ss || void 0 === ss ? void 0 : ss.isOpen) ? ss : null
        };
        (0, ea.e)({
          open: (ss, Ms) => this.open(ss, Ms),
          replayKey: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = Bs()) || void 0 === Ms ? void 0 : Ms.id) && void 0 !== ss ? ss : null
          },
          maxBytes: Ng,
          saveRefusal: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = Bs()) || void 0 === Ms ? void 0 : Ms.saveRefusal) && void 0 !== ss ? ss : null
          },
          encode: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = Bs()) || void 0 === Ms ? void 0 : Ms.save()) && void 0 !== ss ? ss : Promise.resolve(null)
          },
          fileHandle: () => {
            var ss, Ms;
            return null !== (ss = null === (Ms = ds.currentViewer) || void 0 === Ms ? void 0 : Ms.fileHandle) && void 0 !== ss ? ss : null
          },
          markSaved: (ss, Ms) => {
            var qs;
            null === (qs = ds.currentViewer) || void 0 === qs || qs.markSaved(ss, Ms)
          }
        })
      }
      netEvent(ss) {
        if ("connection" === ss.type)
          if (ss.phase === ds.G.Activated) {
            this.activeConn = ss.conn;
            const Ms = this.deps.sessionInfo(ss.conn);
            null !== Ms && (this.runtime.activated({
              lobbyType: (0, Hs.s)(Ms.lobbyName),
              gameNameWithVariation: Ms.gameNameWithVariation,
              lobbyName: Ms.lobbyName
            }), this.recordedOptions.sendAll())
          } else ss.phase !== ds.G.Left && ss.phase !== ds.G.Closed || ss.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ss of this.stops) ss();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, ua.m)() === this.runtime && (0, ua.s)(null), (0, ua.k)() === this.freecam && (0, ua.r)(null), (0, ea.e)(Vg), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ss, Ms) {
        const {
          running: qs
        } = this.deps;
        if (qs.isStopped) throw new Error(ha.b.coreStopped.text);
        if (ss.byteLength > Ng) throw new Error(ha.b.cantOpen.text);
        let Ps;
        try {
          Ps = await async function(ss) {
            const Ms = await ss.loadViewer();
            return Ms.inPlayback || (0, QP.Q)().leaveGame(null), Ms
          }(this.runtime)
        } catch (as) {
          throw console.warn(`${Ag} the replay viewer didn't load`, as), new Error(ha.b.viewerLoadFailed.text)
        }
        if (qs.isStopped) throw new Error(ha.b.coreStopped.text);
        await Ps.open(ss, Ms)
      }
    }
    var mg = qs(38740),
      sv = qs(38841),
      Mv = qs(44307),
      qv = qs(44335),
      Pv = qs(2797);
    const av = [1e3, 3e3, 9e3];
    class Yv {
      constructor(ss) {
        this.host = ss, this.sets = new Map, this.table = [], this.generation = 0, this.kB = !1
      }
      onEvent(ss) {
        const Ms = function(ss) {
          if (ss.byteLength !== ds.Ld) return null;
          const Ms = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          return {
            want: Ms.getUint16(0, !0),
            release: Ms.getUint16(2, !0)
          }
        }(ss);
        Ms && !this.kB && (Ms.release !== ds.Md && this.release(Ms.release), Ms.want !== ds.Md && this.want(Ms.want))
      }
      reset(ss) {
        if (!this.kB) {
          for (const [ss, Ms] of this.sets) "ready" === Ms.state && this.releaseAll(Ms.distinct), this.sets.delete(ss);
          this.table = ss, this.generation++
        }
      }
      dispose() {
        if (this.kB) return;
        this.kB = !0, this.generation++, this.table = [];
        const ss = [...this.sets.values()];
        this.sets.clear();
        let Ms = null;
        for (const Ps of ss)
          for (const ss of "ready" === Ps.state ? Ps.distinct : []) try {
            this.host.ggs(ss)
          } catch (qs) {
            Ms ??= {
              error: qs
            }
          }
        if (Ms) throw Ms.error
      }
      isReady(ss) {
        var Ms;
        return "ready" === (null === (Ms = this.sets.get(ss)) || void 0 === Ms ? void 0 : Ms.state)
      }
      want(ss) {
        const Ms = this.sets.get(ss);
        if ("loading" === (null === Ms || void 0 === Ms ? void 0 : Ms.state)) return Ms.wanted = !0, void this.capAnswer(ss, Ms);
        if ("ready" === (null === Ms || void 0 === Ms ? void 0 : Ms.state)) return void this.host.sendReady(gv(ss, Ms.images, Ms.size));
        const qs = this.table[ss];
        if (!qs || 1 !== qs.urls.length && qs.urls.length !== oP.Vb.CubeFaces) return this.host.sendReady(vv(ss)), void this.host.onLoadFailed(ss, "", new Error(`no image set ${ss}`));
        const Ps = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ss, Ps), this.load(ss, qs, Ps, this.generation, 0), this.capAnswer(ss, Ps)
      }
      capAnswer(ss, Ms) {
        this.host.wait(4e3, (() => {
          this.sets.get(ss) === Ms && Ms.wanted && this.host.sendReady(vv(ss))
        }))
      }
      load(ss, Ms, qs, Ps, as) {
        const Ys = [...new Set(Ms.urls)];
        Promise.allSettled(Ys.map((ss => this.host.loadImage(ss, Ms.orientation)))).then((bs => {
          const gs = bs.flatMap((ss => "fulfilled" === ss.status ? [ss.value] : [])),
            vs = Ps === this.generation && this.sets.get(ss) === qs,
            Fs = bs.findIndex((ss => "rejected" === ss.status));
          if (!vs || !qs.wanted) return this.kB ? void this.releaseAfterDispose(gs.map(bv)) : (this.releaseAll(gs.map(bv)), void(vs && this.sets.delete(ss)));
          Fs < 0 ? this.loaded(ss, Ms, Ys, gs) : (this.releaseAll(gs.map(bv)), this.host.sendReady(vv(ss)), as < av.length ? this.host.wait(av[as], (() => {
            Ps === this.generation && this.sets.get(ss) === qs && (qs.wanted ? this.load(ss, Ms, qs, Ps, as + 1) : this.sets.delete(ss))
          })) : (this.sets.delete(ss), this.host.onLoadFailed(ss, Ys[Fs], bs[Fs].reason)))
        }))
      }
      loaded(ss, Ms, qs, Ps) {
        const [as] = Ps, Ys = [as.width, as.height], bs = Ps.every((ss => ss.width === Ys[0] && ss.height === Ys[1])), gs = Ms.urls.length === oP.Vb.CubeFaces;
        if (!bs || Ys[0] <= 0 || Ys[1] <= 0 || Ys[0] > 65535 || Ys[1] > 65535 || gs && Ys[0] !== Ys[1]) {
          this.releaseAll(Ps.map(bv)), this.sets.delete(ss), this.host.sendReady(vv(ss));
          const qs = Ps.map((ss => `${ss.width}x${ss.height}`));
          return void this.host.onLoadFailed(ss, Ms.urls[0], new Error(`set ${ss}'s images can't make its texture: ${qs.join(", ")}`))
        }
        const vs = Ms.urls.map((ss => Ps[qs.indexOf(ss)].id)),
          Fs = Ps.map(bv);
        this.sets.set(ss, {
          state: "ready",
          images: vs,
          distinct: Fs,
          size: Ys
        }), this.host.sendReady(gv(ss, vs, Ys))
      }
      release(ss) {
        const Ms = this.sets.get(ss);
        "loading" === (null === Ms || void 0 === Ms ? void 0 : Ms.state) ? Ms.wanted = !1: "ready" === (null === Ms || void 0 === Ms ? void 0 : Ms.state) && (this.releaseAll(Ms.distinct), this.sets.delete(ss))
      }
      releaseAll(ss) {
        for (const Ms of ss) this.host.ggs(Ms)
      }
      releaseAfterDispose(ss) {
        for (const Ms of ss) try {
          this.host.ggs(Ms)
        } catch {}
      }
    }

    function bv(ss) {
      return ss.id
    }

    function gv(ss, Ms, qs) {
      const Ps = new Uint8Array(oP.Vb.SkyImagesReadyBytes),
        as = new DataView(Ps.buffer);
      return as.setUint16(0, ss, !0), as.setUint16(2, Ms.length, !0), as.setUint16(4, qs[0], !0), as.setUint16(6, qs[1], !0), Ms.slice(0, oP.Vb.CubeFaces).forEach(((ss, Ms) => {
        as.setUint32(8 + 4 * Ms, ss, !0)
      })), Ps
    }

    function vv(ss) {
      const Ms = new Uint8Array(oP.Vb.SkyImagesReadyBytes),
        qs = new DataView(Ms.buffer);
      return qs.setUint16(0, ss, !0), qs.setUint16(2, oP.Vb.Failed, !0), Ms
    }
    let Fv = Promise.resolve();
    async function zv(ss, Ms) {
      let qs;
      try {
        qs = await (0, Pv.G)(ss)
      } catch (Ys) {
        throw new Mv.d("fetch", ss, {
          cause: Ys
        })
      }
      const Ps = Fv.then((() => async function(ss, Ms) {
        const qs = new Blob([ss.slice()]);
        let Ps = await createImageBitmap(qs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Ms
        });
        const as = 1024 / Math.max(Ps.width, Ps.height);
        if (as < 1) {
          const ss = Ps;
          try {
            Ps = await createImageBitmap(ss, {
              resizeWidth: Math.max(1, Math.round(ss.width * as)),
              resizeHeight: Math.max(1, Math.round(ss.height * as)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ss.close()
          }
        }
        return Ps
      }(qs, Ms)));
      let as;
      Fv = Ps.catch((() => {}));
      try {
        as = await Ps
      } catch (Ys) {
        throw new Mv.d("decode", ss, {
          cause: Ys
        })
      }
      return {
        id: (0, Mv.p)(as),
        width: as.width,
        height: as.height
      }
    }
    var Xv = qs(2713),
      dv = qs(36179),
      ov = qs(42348);
    const Bv = Xv.c.length,
      Ov = new Set([...Xv.c, "earth"]);

    function Jv(ss) {
      const Ms = [],
        qs = [],
        Ps = (ss, Ps) => {
          if ("custom" === Ps.type) {
            qs.push({
              id: ss,
              kind: oP.Vb.KindCustom,
              set: Ms.length,
              earth: null
            });
            const as = [Ps.px, Ps.py, Ps.pz, Ps.nx, Ps.ny, Ps.nz];
            Ms.push({
              urls: (0, ov.f)(as),
              orientation: "none"
            })
          } else qs.push({
            id: ss,
            kind: oP.Vb.KindEarth,
            set: 0,
            earth: Ps
          })
        };
      Xv.c.forEach(((Ms, qs) => {
        var as;
        Ps(qs, null !== (as = iv(ss[Ms])) && void 0 !== as ? as : dv.o[Ms])
      }));
      const as = iv(ss.earth);
      "earth" === (null === as || void 0 === as ? void 0 : as.type) && Ps(Bv, as);
      const Ys = new TextEncoder,
        bs = [],
        gs = [];
      for (const [os, Bs] of Object.entries(ss)) {
        const ss = Ov.has(os) ? null : iv(Bs);
        if (null === ss) continue;
        const Ms = Ys.encode(os);
        Ms.length > 255 ? gs.push(`Ignoring texture pack skybox ${os}, whose name is over 255 bytes`) : bs.length === oP.Vb.MaxAdded ? gs.push(`Ignoring texture pack skybox ${os}, past the ${oP.Vb.MaxAdded} skies a pack can add`) : (bs.push(Ms), Ps(oP.Vb.AddedId, ss))
      }
      const vs = Ms.length;
      Ms.push({
        urls: dv.g.map((ss => dv.j + ss)),
        orientation: "none"
      }), Ms.push({
        urls: [dv.k],
        orientation: "flipY"
      }), Ms.push({
        urls: [dv.c],
        orientation: "flipY"
      });
      const Fs = oP.Vb.SkyTableHeaderBytes + qs.length * oP.Vb.SkyTableEntryBytes,
        zs = new Uint8Array(Fs + bs.reduce(((ss, Ms) => ss + 1 + Ms.length), 0)),
        Xs = new DataView(zs.buffer);
      Xs.setUint16(0, vs, !0), Xs.setUint16(2, vs + 1, !0), Xs.setUint16(4, vs + 2, !0), Xs.setUint16(6, qs.length, !0), qs.forEach(((ss, Ms) => {
        const qs = oP.Vb.SkyTableHeaderBytes + Ms * oP.Vb.SkyTableEntryBytes;
        Xs.setUint16(qs, ss.id, !0), Xs.setUint8(qs + 2, ss.kind);
        const Ps = qs + 4;
        ss.earth ? function(ss, Ms, qs) {
          const Ps = ss;
          let as = 0,
            Ys = 0;
          for (const [bs, gs] of Dv) {
            const ss = Ps[bs];
            "number" === typeof ss && Number.isFinite(ss) && (Ms.setFloat32(qs + 4 * gs, ss, !0), as |= 1 << gs)
          }
          for (const [bs, gs, vs] of tv) {
            const ss = Ps[bs];
            Array.isArray(ss) && 3 === ss.length && ss.every((ss => "number" === typeof ss && Number.isFinite(ss))) && (ss.forEach(((ss, Ps) => {
              Ms.setFloat32(qs + vs + 4 * Ps, ss, !0)
            })), as |= gs)
          }
          Gv.forEach(((ss, Ys) => {
            let [bs, gs] = ss;
            const vs = Ps[bs];
            "number" === typeof vs && Number.isFinite(vs) && (Ms.setFloat32(qs + oP.r.CameraOffsetAt + 4 * Ys, vs, !0), as |= gs)
          }));
          for (const [bs, gs] of Zv) {
            const ss = Ps[bs];
            null !== ss && void 0 !== ss && (as |= gs, ss && (Ys |= gs >>> 14))
          }
          Ms.setUint32(qs + oP.r.PresentAt, as, !0), Ms.setUint8(qs + oP.r.FlagsAt, Ys)
        }(ss.earth, Xs, Ps) : Xs.setUint16(Ps, ss.set, !0)
      }));
      let ds = Fs;
      for (const os of bs) zs[ds] = os.length, zs.set(os, ds + 1), ds += 1 + os.length;
      return {
        payload: zs,
        sets: Ms,
        leftOut: gs
      }
    }

    function iv(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Ms = ss;
      if ("earth" === Ms.type) return ss;
      return "custom" === Ms.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ss => {
        const qs = Ms[ss];
        return "string" === typeof qs && qs.length > 0
      })) ? ss : null
    }
    const Dv = [
        ["inclination", oP.r.Inclination],
        ["turbidity", oP.r.Turbidity],
        ["luminance", oP.r.Luminance],
        ["rayleigh", oP.r.Rayleigh],
        ["mieCoefficient", oP.r.MieCoefficient],
        ["mieDirectionalG", oP.r.MieDirectionalG],
        ["distance", oP.r.Distance],
        ["azimuth", oP.r.Azimuth]
      ],
      tv = [
        ["sunPosition", oP.r.SunPosition, oP.r.SunPositionAt],
        ["up", oP.r.Up, oP.r.UpAt],
        ["vertexTint", oP.r.VertexTint, oP.r.VertexTintAt]
      ],
      Gv = [
        ["xCameraOffset", oP.r.CameraOffsetX],
        ["yCameraOffset", oP.r.CameraOffsetY],
        ["zCameraOffset", oP.r.CameraOffsetZ]
      ],
      Zv = [
        ["useSunPosition", oP.r.UseSunPosition],
        ["dithering", oP.r.Dithering],
        ["infiniteDistance", oP.r.InfiniteDistance]
      ];

    function Uv(ss, Ms, qs) {
      const Ps = new Wv({
        writeCmd: ss,
        warn: Ms,
        followPack: Qv(qs, Ms)
      });
      return Ps.start(), Ps
    }

    function Qv(ss, Ms) {
      return qs => {
        let Ps = () => {};
        const as = ss((ss => {
          Ps(), Ps = () => {}, null !== ss ? Ps = ss.subscribe((ss => {
            qs(function(ss, Ms, qs) {
              if ("object" !== typeof ss || null === ss) return null;
              const Ps = ss.skyBoxes;
              if ("object" !== typeof Ps || null === Ps) return null;
              if ("player" === Ms) return Ps;
              return Object.fromEntries(Object.entries(Ps).filter((ss => {
                let [Ms, Ps] = ss;
                return !! function(ss) {
                  if ("object" !== typeof ss || null === ss) return !1;
                  return "earth" === ss.type || Object.entries(ss).every((ss => {
                    let [Ms, qs] = ss;
                    return "type" === Ms || ("" === (Ps = qs) || null !== function(ss) {
                      var Ms, qs, Ps;
                      return "string" !== typeof ss ? null : null !== (Ms = null === (qs = Ev.exec(ss)) || void 0 === qs || null === (Ps = qs.groups) || void 0 === Ps ? void 0 : Ps.base64) && void 0 !== Ms ? Ms : null
                    }(Ps));
                    var Ps
                  }))
                }(Ps) || (qs(`Ignoring texture pack skybox ${Ms}, whose faces are not all data URLs`, null), !1)
              })))
            }(ss.pack, null === ss.gameSource ? "player" : "customGame", Ms))
          })) : qs(null)
        }));
        return () => {
          as(), Ps()
        }
      }
    }
    class Wv {
      constructor(ss) {
        var Ms, qs, Ps;
        this.host = ss, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.kB = !1, this.wait = null !== (Ms = ss.wait) && void 0 !== Ms ? Ms : (ss, Ms) => {
          setTimeout(Ms, ss)
        }, this.loader = new Yv({
          loadImage: null !== (qs = ss.loadImage) && void 0 !== qs ? qs : zv,
          ggs: null !== (Ps = ss.ggs) && void 0 !== Ps ? Ps : Mv.u,
          sendReady: ss => {
            this.queue.push({
              kind: oP.Vb.SkyImagesReady,
              payload: ss
            })
          },
          onLoadFailed: (Ms, qs, Ps) => {
            ss.warn(`sky image set ${Ms} (${qs}) didn't load: the last sky stays`, Ps)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(qv.e, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((ss => {
          this.write(null !== ss && void 0 !== ss ? ss : {})
        }))
      }
      onEvent(ss) {
        this.loader.onEvent(ss)
      }
      drain() {
        if (0 === this.queue.length) return;
        let ss = 0;
        for (; ss < this.queue.length && this.host.writeCmd(this.queue[ss].kind, 0, this.queue[ss].payload);) ss++;
        ss > 0 && this.queue.splice(0, ss)
      }
      dispose() {
        this.kB = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ss) {
        if (this.kB) return;
        const Ms = Jv(ss);
        if (!(this.written && (qs = this.written, Ps = Ms, qs.payload.length === Ps.payload.length && qs.payload.every(((ss, Ms) => ss === Ps.payload[Ms])) && qs.sets.length === Ps.sets.length && qs.sets.every(((ss, Ms) => {
            const qs = Ps.sets[Ms];
            return ss.orientation === qs.orientation && ss.urls.length === qs.urls.length && ss.urls.every(((ss, Ms) => ss === qs.urls[Ms]))
          }))))) {
          var qs, Ps;
          for (const ss of Ms.leftOut) this.host.warn(ss, null);
          this.written = Ms, this.loader.reset(Ms.sets), this.queue = this.queue.filter((ss => ss.kind !== oP.Vb.SkyImagesReady)), this.queue.push({
            kind: oP.Vb.SkyTable,
            payload: Ms.payload
          })
        }
      }
    }
    const Ev = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var cv = qs(3345),
      Sv = qs(3342),
      pv = qs(973),
      Hv = qs(888),
      Kv = qs(4504),
      nv = qs(4514),
      Iv = qs(948),
      kv = qs(951),
      xv = qs(4587),
      Lv = qs(4608),
      Tv = qs(4625),
      lv = qs(800),
      Av = qs(4700),
      fv = qs(4697),
      Rv = qs(1011),
      yv = qs(4441),
      Cv = qs(39064),
      ev = qs(1660);
    class hv {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, XY.j)(AP.K, (ss => {
          this.onReply((0, zY.f)(AP.K, ss), performance.now())
        }))
      }
      onFrame(ss, Ms) {
        null === this.id ? this.id = ss : ss !== this.id && (this.id = ss, this.sentMs = document.hidden ? null : Ms)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ss, Ms) {
        ss === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Ms - this.sentMs), (0, ev.e)(this.roundTripMs, Ms), this.sentMs = null)
      }
      take() {
        const ss = this.roundTripMs;
        return this.roundTripMs = null, ss
      }
      stop() {
        this.stopReplies()
      }
    }
    class Nv {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ss, Ms, qs, Ps) {
        const as = ss - this.sampled >>> 0,
          Ys = Ms - this.timed >>> 0,
          bs = qs - this.frameUs >>> 0,
          gs = this.primed;
        return this.sampled = ss, this.timed = Ms, this.frameUs = qs, this.primed = !0, !(!gs || as > 64 || Ys > 64) && (Ps && bs <= 1e6 * Ys && (this.windowTimed += Ys, this.windowUs += bs), Ps && as > 0)
      }
      reset() {}
      snapshotAndReset() {
        const ss = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: ss,
          submitToDoneMs: null
        }
      }
    }
    const uv = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class Vv {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ss, Ms) {
        const qs = Math.min(4096, this.count + Ms);
        this.samples.fill(ss, this.count, qs), this.count = qs
      }
      clear() {
        this.count = 0
      }
      take() {
        const ss = this.count;
        if (this.count = 0, ss < 30) return uv;
        const Ms = this.samples.subarray(0, ss).sort(),
          qs = qs => Ms[Math.min(ss - 1, Math.floor(qs * ss))];
        return {
          lagP50Ms: qs(.5),
          lagP90Ms: qs(.9)
        }
      }
    }
    class wv {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Vv
      }
      onFrame(ss, Ms) {
        const qs = ss.headerWord(oP.E.Pacing),
          Ps = ss.headerWord(oP.E.PacingLagUs),
          as = (qs >>> oP.db.LagsShift) - (this.word >>> oP.db.LagsShift) & oP.db.CountMask,
          Ys = as > 0 ? (Ps - this.lagUs >>> 0) / as / 1e3 : 0,
          bs = this.primed && as <= 64 && Ys <= 6e4;
        this.word = qs, this.lagUs = Ps, this.primed = !0, bs && Ms && as > 0 && 0 !== (qs & oP.db.Defaulted) && this.lags.add(Ys, as)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(ss) {
        return ss ? this.lags.take() : (this.lags.clear(), uv)
      }
    }
    var rv = qs(4580),
      jv = qs(36344),
      mv = qs(4592),
      sF = qs(44240),
      MF = qs(36339),
      qF = qs(4522),
      PF = qs(4596);
    const aF = {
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

    function YF(ss) {
      return new bF(ss)
    }
    class bF {
      constructor(ss) {
        this.shell = ss, this.tracker = new nv.b, this.gpu = new Nv, this.pacing = new wv, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new hv, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new rv.e(this.tracker, ((ss, Ms, qs, Ps) => {
          this.shell.mainStalled(ss, Ms, qs, Ps)
        }), (ss => this.shell.pT(ss))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, jv.e)(ss.backend, ss.canvas, ss.adapterVendor), this.tracker.start((() => !ss.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, qF.c)("wasm", (() => {
          const {
            n: Ms,
            sampleCount: qs
          } = (0, sF.e)();
          return `${ss.backend}, quality steps aim at up to ${PF.e.target.maxFps} fps, pixel n ${Ms}, msaa ${qs}`
        }), (Ms => {
          Ms.setLoadCounts(ss.readLoadCounts), this.frameDebug = Ms
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(ss) {
        var Ms;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(ss), null === (Ms = this.frameDebug) || void 0 === Ms || Ms.animationFrame()
      }
      sendsWent(ss, Ms, qs) {
        this.ping.onFrame(ss.headerWord(oP.E.PingSent), Ms), this.sendsStartMs = Ms, this.sendsEndMs = qs
      }
      frameRan(ss, Ms, qs, Ps) {
        var as;
        this.ping.onFrame(ss.headerWord(oP.E.PingSent), qs);
        const Ys = this.tracker;
        this.pacing.onFrame(ss, Ys.isSampling());
        const bs = ss.headerWord(oP.E.TickUs) / 1e3 + (0, QP.T)();
        var gs;
        (Ys.nG(bs), null === (as = this.frameDebug) || void 0 === as || as.wasmFrame(ss, Ms, qs, Ps, Ys.isSampling(), bs), null !== this.game) && (null === (gs = this.frameDebug) || void 0 === gs || gs.inGame());
        const vs = this.sendsStartMs >= Ms ? this.sendsEndMs - this.sendsStartMs : 0,
          Fs = Math.max(0, qs - Ms - bs - vs);
        if ("drawn" !== Ps) return void("paced" === Ps ? (this.pacedCpuMs += Fs, this.mainStall.paced()) : "skipped" === Ps && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Ms), Ys.onFrameStart(Ms);
        this.gpu.onFrame(ss.headerWord(oP.E.GpuSampled), ss.headerWord(oP.E.GpuTimed), ss.headerWord(oP.E.GpuFrameUs), Ys.isSampling()) && Ys.onGpuSampleStarted(), Ys.onFrameCpu(Fs + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Ms)
      }
      framePaced() {
        var ss;
        this.mainStall.paced(), null === (ss = this.frameDebug) || void 0 === ss || ss.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const ss of this.timers) clearInterval(ss);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ss = this.shell.joinedGame();
        if (ss !== this.game) {
          var Ms;
          if (this.game = ss, null !== ss) null === (Ms = this.frameDebug) || void 0 === Ms || Ms.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== ss
      }
      countFpsFrame(ss) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ss
        }
        this.fpsFrames++;
        const Ms = ss - this.fpsSpanStartMs;
        if (!(Ms < Tv.d)) {
          if (!document.hidden) {
            const qs = 1e3 * this.fpsFrames / Ms;
            this.firstSpanFps ??= qs, this.initialFps = this.firstSpanFps, this.fpsOverTime = qs, (0, ev.d)(qs, ss)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ss
        }
      }
      flush() {
        const ss = this.followGame(),
          {
            cpuFrameMs: Ms,
            refreshHz: qs,
            cpuBottleneck: as,
            frameIntervalCv: Ys,
            ...bs
          } = this.tracker.snapshotAndReset(),
          gs = this.shell.inGame(),
          vs = gs && this.inGameAtLastFlush,
          Fs = vs ? bs : (0, Kv.h)(bs),
          zs = this.pacing.snapshotAndReset(vs);
        if (this.inGameAtLastFlush = gs, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !ss || !this.shell.canSend()) return;
        const Xs = performance.now(),
          os = (0, Lv.u)((0, Lv.t)(Xs), this.unsentPage),
          Os = function(ss, Ms, qs, as, Ys, bs, gs, vs) {
            var Fs, zs, Xs, ds, os;
            const Bs = {},
              {
                canvas: Os
              } = ss,
              is = (0, xv.i)({
                refreshHz: Ms.refreshHz,
                msaa: ss.msaa(),
                autoMsaaOff: (0, MF.b)()
              });
            for (const Ds of (0, Sv.e)()) {
              const ts = Ds.name;
              let Gs;
              if ((0, pv.gb)(ts)) Gs = (0, Lv.d)(ts);
              else if ((0, Lv.l)(ts)) Gs = vs[ts];
              else if ((0, xv.l)(ts)) Gs = is[ts];
              else switch (ts) {
                case "fps":
                  Gs = as;
                  break;
                case "Ev":
                  Gs = Ys;
                  break;
                case "Kv":
                  Gs = (0, mv.E)((0, sF.e)().n);
                  break;
                case "nv":
                  Gs = Math.max(Os.width, Os.height);
                  break;
                case "Iv":
                  Gs = Math.min(Os.width, Os.height);
                  break;
                case "kv":
                  Gs = navigator.hardwareConcurrency || null;
                  break;
                case "xv":
                  Gs = (0, DY.getWebGpuSupported)();
                  break;
                case "Lv":
                  Gs = null === ss.fallbackReason ? null : aF[ss.fallbackReason];
                  break;
                case "Tv":
                  Gs = Ms.cpuFrameMs;
                  break;
                case "lv":
                  Gs = Ms.refreshHz;
                  break;
                case "Av":
                  Gs = Ms.cpuBottleneck;
                  break;
                case "fv":
                  Gs = Ms.frameIntervalCv;
                  break;
                case "Rv":
                  Gs = Ms.frameMs;
                  break;
                case "yv":
                  Gs = Ms.tickMs;
                  break;
                case "Vv":
                  Gs = Ms.mainBusyShare;
                  break;
                case "wv":
                  Gs = Ms.mainProbeDelayMs;
                  break;
                case "Cv":
                  Gs = Ms.longAnimationFramesPerMin;
                  break;
                case "ev":
                  Gs = Ms.longAnimationFrameTimeShare;
                  break;
                case "hv":
                  Gs = Ms.longAnimationFrameScriptShare;
                  break;
                case "Nv":
                  Gs = Ms.framesOver50msPerMin;
                  break;
                case "uv":
                  Gs = Ms.framesOver100msPerMin;
                  break;
                case "rv":
                  Gs = Ms.gpuPassMs;
                  break;
                case "jv":
                  Gs = Ms.gpuSubmitToDoneMs;
                  break;
                case "mv":
                  Gs = qs.lagP50Ms;
                  break;
                case "sF":
                  Gs = qs.lagP90Ms;
                  break;
                case "dF":
                  Gs = (0, cv.j)(bs);
                  break;
                case "Hv":
                  Gs = gs;
                  break;
                case "MF":
                case "qF":
                case "PF":
                case "aF":
                case "YF":
                case "bF":
                case "gF":
                case "vF":
                case "FF":
                case "zF":
                case "XF":
                case "oF":
                case "BF":
                case "JF":
                case "iF":
                  Gs = null;
                  break;
                case "nF":
                  Gs = (0, DY.getPlatformType)();
                  break;
                case "IF":
                  Gs = (0, DY.getGpuVendor)();
                  break;
                case "kF":
                  Gs = Cv.c[ss.backend];
                  break;
                case "xF":
                  Gs = (0, lv.c)();
                  break;
                case "LF":
                  Gs = (0, DY.getOperatingSystem)();
                  break;
                case "TF":
                  Gs = (0, DY.getTrafficSource)();
                  break;
                case "lF":
                  Gs = null !== (Fs = Ps.d.get("gameEntrySource")) && void 0 !== Fs ? Fs : Hv.e;
                  break;
                case "AF":
                  Gs = null !== (zs = Ms.frameLimiter) && void 0 !== zs ? zs : Hv.e;
                  break;
                case "fF":
                  Gs = (0, Iv.i)();
                  break;
                case "RF":
                  Gs = null !== (Xs = (0, kv.e)()) && void 0 !== Xs ? Xs : Hv.e;
                  break;
                case "yF":
                  Gs = (0, Iv.c)(Os.width, Os.height);
                  break;
                case "CF":
                  Gs = (0, Sv.f)(-(new Date).getTimezoneOffset());
                  break;
                case "rF":
                  Gs = null !== (ds = ss.fallbackReason) && void 0 !== ds ? ds : Hv.e;
                  break;
                case "sz":
                  Gs = "ready";
                  break;
                case "Mz":
                  Gs = (0, DY.getSoftwareRenderer)();
                  break;
                case "hF":
                  Gs = (0, Av.b)();
                  break;
                case "NF":
                  Gs = (0, fv.f)().replayState;
                  break;
                case "uF":
                  Gs = (0, fv.f)().replaySelection;
                  break;
                case "VF":
                  Gs = null !== ss.shaderPackReach() ? "true" : "false";
                  break;
                case "wF":
                  Gs = yv.shaderPackPage.presetLabel(null !== ss.shaderPackReach());
                  break;
                case "qz":
                  Gs = null !== (os = ss.shaderPackReach()) && void 0 !== os && os.sceneDepth ? "true" : "false";
                  break;
                case "Pz": {
                  const Ms = ss.shaderPackReach();
                  Gs = null !== Ms && void 0 !== Ms && Ms.sunShadow ? "all" : null !== Ms && void 0 !== Ms && Ms.airShadow ? "air" : "none";
                  break
                }
                case "az":
                  Gs = Rv.x;
                  break;
                case "Xz":
                  Gs = (0, Lv.o)();
                  break;
                case "eF": {
                  const Ms = ss.uO();
                  Gs = null === Ms ? Hv.e : String(Ms);
                  break
                }
                case "jF":
                case "mF":
                  Gs = Hv.e;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${ts}`)
              }
              if (void 0 === Gs) throw new Error(`Metric ${ts} has no value`);
              Bs[ts] = Gs
            }
            return Bs
          }(this.shell, {
            cpuFrameMs: Ms,
            refreshHz: qs,
            cpuBottleneck: as,
            frameIntervalCv: Ys,
            ...Fs
          }, zs, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), os);
        if (is = this.shell.writeCmd, Ds = ds.Id, ts = function(ss) {
            const Ms = (0, fs.f)((0, oq.g)(ss)),
              qs = new Uint8Array(Bs.Od.BYTES + Ms.length);
            return new DataView(qs.buffer).setUint16(0, oq.b.AnalyticsUpdate, !0), qs.set(Ms, Bs.Od.BYTES), qs
          }(Os), (0, Xq.d)(), !is(Bs.l.Send, Ds, ts)) return this.unsentPage = os, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var is, Ds, ts;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, cv.g), (0, Lv.r)(Os, "wasm", Xs)
      }
    }
    var gF = qs(42906);

    function vF(ss, Ms, qs) {
      const Ps = new Map;
      return (0, gF.d)(((ss, qs, Ps) => Ms.Jz(ss, qs, Ps)), ((Ms, qs, as) => {
        const Ys = `${Ms},${qs},${as}`;
        return Ps.has(Ys) || Ps.set(Ys, (0, Mq.d)(ss, Ms, qs, as)), Ps.get(Ys)
      }), qs)
    }
    var FF = qs(42913),
      zF = qs(44238);

    function XF(ss) {
      const Ms = null !== ss && 0 !== (Bs.u.playerFlags(ss.api.apiView, 0) & Bs.zd.CursorAim);
      Ms !== (0, zF.o)() && (0, zF.P)(Ms, null !== ss)
    }

    function dF(ss) {
      return (0, lP.e)(AP.G, ss)
    }
    var oF = qs(44381);
    const BF = new Ys.f((ss => qs(53983)(`./${ss}/${ss}Client`)));
    let OF = null,
      JF = null;
    async function iF(ss) {
      OF ??= qs.e(36).then((() => qs(42257))).then((ss => {
        JF = ss.createDefaultClientPlugins
      }), (ss => {
        throw OF = null, ss
      })), await Promise.all([BF.load(ss), OF])
    }

    function DF(ss) {
      ss.load(new jM(Oa, new Da))
    }
    let tF = !1;
    const GF = new WeakMap;

    function ZF(ss) {
      try {
        ss()
      } catch (Ms) {
        console.error("[bloxd-wasm-client] a session-end step failed", Ms)
      }
    }

    function UF(ss, Ms) {
      ! function() {
        var ss, Ms;
        Xa.Howler.volume();
        const qs = Xa.Howler;
        null === (ss = qs._autoResume) || void 0 === ss || ss.call(qs), null === (Ms = qs._autoSuspend) || void 0 === Ms || Ms.call(qs)
      }();
      const qs = new Zs(Ms.core, Ms.memory, Ms.audio);
      let Ys;
      try {
        Ys = new fa(qs, Ms.options)
      } catch (ds) {
        return ss.crash(ya.x, ds), null
      }(0, vs.f)(Ra(qs, Ys));
      const zs = new jg({
        running: ss,
        api: qs,
        core: Ms.core,
        memory: Ms.memory,
        staleOr: Ms.staleOr,
        reportFault: Ms.reportReplayFault,
        options: Ms.options,
        sessionInfo: Ms.sessionInfo,
        replayShaderPack: Ms.replayShaderPack
      });
      (0, QP.I)();
      const Xs = new Ya({
        api: qs,
        tables: Ys,
        sessionInfo: Ms.sessionInfo,
        gameFactory: ss => BF.loadedFactory(ss),
        defaultPlugins: (ss, Ms, qs, Ps) => {
          if (null === JF) throw new Error("The default plugins started before they loaded");
          return JF(ss, Ms, qs, Ps)
        },
        serverOptions: Ms.options,
        onNetEvent: ss => {
          zs.netEvent(ss), Ms.onNetEvent(ss)
        },
        playSound: (ss, qs, Ps, as, Ys, bs, gs) => Ms.audio.playGame(ss, qs, Ps, as, Ys, bs, gs),
        preloadSounds: ss => {
          Ms.audio.preload(CM(ss))
        },
        onSessionEnd: () => {
          ZF(as.m), ZF(Ea), ZF((() => {
            Ps.d.set({
              openInGameMenuName: null
            })
          })), ZF((() => {
            Ms.audio.endSession()
          }))
        },
        beforeWrite: Ms.beforeWrite,
        beforeOp: Ms.beforeOp,
        cameraScreen: Wa,
        showCameraFacing: ca,
        reportCameraFault: Ms.reportCameraFault,
        onEventOverflow: Ms.onEventOverflow,
        screenBandY: gs.i,
        replayEntities: zs.entityHooks,
        hasPackModel: Ms.hasPackModel,
        connectionSuspended: Ms.connectionSuspended
      });
      return Xs.attach(ss), GF.set(Xs, zs), Fa(Xs.items, Ms.audio), Ms.audio.preload(CM(xM.g)),
        function(ss) {
          ss.setClientFreeCameraGrant("isDev", !1);
          const Ms = Ms => {
            ss.setClientFreeCameraGrant("hasDeveloperRank", Ms.playerHasRank("developer"))
          };
          (0, bs.o)("userContextUpdated", Ms)
        }(Xs), tF || (tF = !0, (0, bs.o)("appManagerUpdated|openInGameMenuName", (ss => {
          !ss && (0, Fs.q)().includes(Fs.d) && (0, Fs.u)(Fs.d)
        }))), Xs
    }

    function QF(ss) {
      try {
        ss.closeGame()
      } finally {
        var Ms;
        null === (Ms = GF.get(ss)) || void 0 === Ms || Ms.stop(), GF.delete(ss)
      }
    }
  },
  44240: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Qs,
      e: () => ds,
      i: () => Gs,
      l: () => Us,
      o: () => Zs,
      r: () => Ws
    });
    var Ps = qs(884),
      as = qs(25),
      Ys = qs(28),
      bs = qs(4592),
      gs = qs(1576),
      vs = qs(36339),
      Fs = qs(982),
      zs = qs(90),
      Xs = qs(875);

    function ds() {
      var ss;
      const Ms = (0, bs.K)(),
        qs = function(ss, Ms) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, bs.D)(ss.pixelScale, Ms),
            pixelated: (0, bs.z)(ss.pixelSmoothing)
          }
        }(as.d.get("clientEscMenuOptions"), Ms);
      return qs.sampleCount > 1 && (0, vs.b)() && (qs.sampleCount = 1), qs.n = null !== (ss = (0, vs.h)()) && void 0 !== ss ? ss : qs.n, Ps.e.includes((0, zs.getSoftwareRenderer)()) && (qs.sampleCount = 1, qs.n = Math.max(qs.n, (0, bs.D)(Xs.s.pixelScale, Ms))), qs
    }
    let os = null,
      Bs = null;
    const Os = new Set;
    let is = null;

    function Ds() {
      for (const ss of Os) ss()
    }

    function ts() {
      if (null === os) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), Bs = ss, os = new bs.e(ss, Ds)
      }
      return os
    }

    function Gs(ss) {
      const Ms = (0, bs.o)(),
        [qs, Ps] = ts().size(Ms);
      return (0, bs.l)(qs, Ps, Ms, ss.n)
    }

    function Zs(ss) {
      var Ms, qs, Ps, as;
      const Ys = (0, bs.o)(),
        [vs, Fs] = ts().size(Ys);
      if (vs <= 0 || Fs <= 0) return null;
      const zs = (0, bs.l)(vs, Fs, Ys, ds().n);
      return (0, bs.h)(ss, zs), ss.style.left = `${null!==(Ms=null===(qs=is)||void 0===qs?void 0:qs.rect.left)&&void 0!==Ms?Ms:0}px`, ss.style.top = `${null!==(Ps=null===(as=is)||void 0===as?void 0:as.rect.top)&&void 0!==Ps?Ps:0}px`, (0, gs.fb)(ss.style, is), zs
    }

    function Us(ss) {
      is = ss, ts(), (0, gs.$)(Bs.style, ss, ""), Ds()
    }

    function Qs(ss, Ms) {
      ss.style.imageRendering = (0, bs.N)(Ms.pixelated)
    }

    function Ws(ss, Ms) {
      const qs = (0, Ys.o)("appManagerUpdated|clientEscMenuOptions", (() => {
          Qs(ss, ds()), Ms()
        })),
        Ps = (0, vs.s)(Ms),
        as = (0, Fs.n)(Ms);
      return ts(), Os.add(Ms), () => {
        qs(), Ps(), as(), Os.delete(Ms)
      }
    }
  },
  44307: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      g: () => ts,
      k: () => vs,
      o: () => Ws,
      p: () => Qs,
      q: () => cs,
      u: () => Ss
    });
    var Ps = qs(2797);
    const as = 8388608,
      Ys = 1e3,
      bs = 3e4;
    class gs extends Error {
      constructor(ss, Ms, qs) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${Ms} failed`, qs), this.stage = ss, this.source = Ms, this.name = "ShellImageError"
      }
    }
    async function vs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.G,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return zs(await Fs(ss, Ms), "string" === typeof ss ? ss : null, qs)
    }
    async function Fs(ss, Ms) {
      if ("string" !== typeof ss) return ss;
      try {
        return await Ms(ss)
      } catch (qs) {
        throw new gs("fetch", ss, {
          cause: qs
        })
      }
    }
    async function zs(ss, Ms, qs) {
      try {
        const Ms = new Blob([ss.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Ms, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: qs
        })
      } catch (Ps) {
        throw new gs("decode", null !== Ms && void 0 !== Ms ? Ms : `${ss.byteLength} bytes`, {
          cause: Ps
        })
      }
    }
    let Xs = null;
    const ds = new Map;
    let os = 1;
    const Bs = new Map,
      Os = new Map,
      is = new Map;
    let Ds = null;

    function ts(ss) {
      var Ms;
      if (Xs = ss, null !== ss) {
        null === (Ms = ss.Pgs) || void 0 === Ms || Ms.call(ss, Us);
        for (const [Ms, qs] of ds) Gs(ss, Ms, qs);
        ds.clear()
      }
    }

    function Gs(ss, Ms, qs) {
      Bs.has(Ms) && void 0 !== ss.bgs ? ss.bgs(Ms, qs) : ss.ags(Ms, qs)
    }

    function Zs(ss, Ms) {
      Xs ? Gs(Xs, ss, Ms) : ds.set(ss, Ms)
    }

    function Us(ss) {
      const Ms = Bs.get(ss);
      void 0 === Ms || Ms.decoding || (Ms.decoding = !0, zs(Ms.bytes, Ms.url, Ms.orientation).then((qs => {
        Ms.decoding = !1, Bs.get(ss) === Ms ? (Ms.failures = 0, Zs(ss, qs)) : qs.close()
      }), (qs => {
        Ms.decoding = !1, Ms.failures++, 1 === Ms.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, qs), setTimeout((() => {
          Us(ss)
        }), Math.min(Ys * 2 ** (Ms.failures - 1), bs))
      })))
    }

    function Qs(ss) {
      const Ms = os++;
      return Zs(Ms, ss), Ms
    }
    async function Ws(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps.G,
        as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Ys && "string" === typeof Ms && function() {
          if (null === Ds) {
            let Ms = null;
            try {
              var ss;
              Ms = null !== (ss = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== ss ? ss : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Ds = "on" === Ms
          }
          return Ds
        }()) {
        const Ps = function(ss, Ms, qs, Ps) {
          const as = `${qs} ${ss}`,
            Ys = Os.get(as);
          if (void 0 === Ys) {
            const Ys = {
              key: as,
              holders: new Set([Ps]),
              loaded: Es(ss, Ms, qs, !0)
            };
            return Os.set(as, Ys), Ys.loaded.then((ss => {
              is.set(ss.id, Ys)
            }), (() => {
              Os.get(as) === Ys && Os.delete(as)
            })), Ys.loaded
          }
          if (Ys.holders.has(Ps)) return null;
          return Ys.holders.add(Ps), Ys.loaded.catch((() => Es(ss, Ms, qs, !0)))
        }(Ms, qs, as, ss);
        if (null !== Ps) return Ps
      }
      return Es(Ms, qs, as, Ys)
    }
    async function Es(ss, Ms, qs, Ps) {
      const Ys = "string" === typeof ss ? ss : null,
        bs = await Fs(ss, Ms),
        gs = await zs(bs, Ys, qs),
        {
          width: vs,
          height: Xs
        } = gs,
        ds = os++;
      return Ps && vs * Xs * 4 >= as && Bs.set(ds, {
        bytes: bs.slice(),
        url: Ys,
        orientation: qs,
        decoding: !1,
        failures: 0
      }), Zs(ds, gs), {
        id: ds,
        width: vs,
        height: Xs
      }
    }

    function cs(ss, Ms) {
      const qs = is.get(Ms);
      void 0 !== qs && (!qs.holders.delete(ss) || qs.holders.size > 0) || ps(Ms)
    }

    function Ss(ss) {
      const Ms = is.get(ss);
      void 0 !== Ms && Ms.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : ps(ss)
    }

    function ps(ss) {
      var Ms;
      const qs = is.get(ss);
      void 0 !== qs && (is.delete(ss), Os.get(qs.key) === qs && Os.delete(qs.key)), Bs.delete(ss);
      const Ps = ds.get(ss);
      if (Ps) return Ps.close(), void ds.delete(ss);
      null === (Ms = Xs) || void 0 === Ms || Ms.ggs(ss)
    }
  },
  11390: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => Ys
    });
    var Ps = qs(11331);
    const as = "Air",
      Ys = Object.freeze(new Ps.d(as, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);