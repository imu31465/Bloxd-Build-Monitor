export const id = 76;
export const ids = [76];
export const modules = {
  53953: (ss, ds, xs) => {
    var fs = {
      "./bedwars/bedwarsClient": [42591, 190, 185, 10],
      "./bridgeBattle/bridgeBattleClient": [42693, 11],
      "./buildAFactory2/buildAFactory2Client": [41744, 96, 93, 97, 94, 301, 12],
      "./carDash/carDashClient": [42702, 97, 13],
      "./classic/classicClient": [42709, 14],
      "./classic/smp2/smp2Client": [42716, 15],
      "./clutch/clutchClient": [42725, 16],
      "./containmentBreach/containmentBreachClient": [42732, 243, 17],
      "./cooking/cookingClient": [42848, 18],
      "./defusal/defusalClient": [42851, 19],
      "./frontline/frontlineClient": [42860, 96, 93, 97, 94, 20],
      "./goalRush/goalRushClient": [42882, 21],
      "./greenville/greenvilleClient": [42891, 181, 244, 22],
      "./hideseek/hideseekClient": [42931, 23],
      "./luckyBedwars/luckyBedwarsClient": [42934, 24],
      "./murderMystery/murderMysteryClient": [42942, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [42949, 26],
      "./oneBlock/oneBlockClient": [42954, 27],
      "./plots/plotsClient": [42975, 28],
      "./pvpCiv/pvpCivClient": [43046, 29],
      "./secretSanta/secretSantaClient": [43051, 306, 30],
      "./shooting/shootingClient": [43054, 31],
      "./skyIslands/skyIslandsClient": [43058, 32],
      "./skyblock/skyblockClient": [41801, 96, 294, 181, 274, 33],
      "./snowballForts/snowballFortsClient": [43066, 308, 34],
      "./tsunami/tsunamiClient": [43068, 35]
    };

    function Bs(ss) {
      if (!xs.o(fs, ss)) return Promise.resolve().then((() => {
        var ds = new Error("Cannot find module '" + ss + "'");
        throw ds.code = "MODULE_NOT_FOUND", ds
      }));
      var ds = fs[ss],
        Bs = ds[0];
      return Promise.all(ds.slice(1).map(xs.e)).then((() => xs(Bs)))
    }
    Bs.keys = () => Object.keys(fs), Bs.id = 53953, ss.exports = Bs
  },
  39452: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      g: () => Xs,
      i: () => Es,
      m: () => rs,
      o: () => ps
    });
    var fs = xs(750),
      Bs = xs(2116),
      Gs = xs(6612);
    class Ys {
      constructor(ss, ds) {
        this.width = ss, this.capacity = ds, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * ds)
      }
      push(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const xs = this.data,
          fs = this.next * this.width;
        for (let Bs = 0; Bs < this.width; Bs++) xs[fs + Bs] = ss[ds + Bs];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const xs = [],
          fs = (this.next - this.size + this.capacity) % this.capacity;
        for (let Bs = 0; Bs < this.size; Bs++) {
          const Gs = (fs + Bs) % this.capacity * this.width;
          this.data[Gs + ss] >= ds && xs.push(Array.from(this.data.subarray(Gs, Gs + this.width)))
        }
        return xs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const Xs = 16,
      rs = {
        idle: 0,
        KE: 1,
        B3: 2,
        K3: 3,
        SL: 4
      },
      Es = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      qs = {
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
      Ns = 12e3,
      Ks = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      ws = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Ls = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Vs = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Fs = ["nowMs", "change", "count"];

    function is(ss) {
      return "js" === ss ? qs.jsClient : qs.wasmClient
    }
    class Os {
      constructor() {
        this.steps = new Ys(Xs, Ns), this.events = new Ys(ws.length, Ns), this.frames = new Ys(Ls.length, Ns), this.cameraSets = new Ys(Gs.f, 256), this.changes = new Ys(Fs.length, 256)
      }
    }
    const ps = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(ws.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, ds) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(is(ss)) : ds && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(qs.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Os, null !== this.startedClient && this.changeAt(this.startedAtMs, is(this.startedClient), 1))
      }
      step(ss, ds) {
        var xs;
        ss[ds + 6] !== rs.SL && (null === (xs = this.rings) || void 0 === xs || xs.steps.push(ss, ds))
      }
      cameraSet(ss, ds) {
        var xs;
        null === (xs = this.rings) || void 0 === xs || xs.cameraSets.push(ss, ds)
      }
      mouseMove(ss, ds) {
        const xs = this.rings;
        if (null === xs) return;
        const fs = this.sample;
        fs[0] = ss.timeStamp, fs[1] = performance.now(), fs[2] = ss.movementX, fs[3] = ss.movementY, fs[4] = ds ? 1 : 0, xs.events.push(fs)
      }
      frame(ss, ds, xs, fs) {
        const Bs = this.rings;
        if (null === Bs || fs === Es.none) return;
        const Gs = this.sample;
        Gs[0] = performance.now(), Gs[1] = ss, Gs[2] = ds, Gs[3] = xs, Gs[4] = fs, Bs.frames.push(Gs)
      }
      change(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, ds)
      }
      changeAt(ss, ds, xs) {
        const fs = this.rings;
        if (null === fs) return;
        const Bs = this.sample;
        Bs[0] = ss, Bs[1] = ds, Bs[2] = xs, fs.changes.push(Bs)
      }
      dumpText() {
        var ss, ds;
        const xs = this.rings;
        return [`look records (${this.startedClient}): ${Ks.join(",")}`, ...null !== (ss = null === xs || void 0 === xs ? void 0 : xs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${ws.join(",")}`, ...null !== (ds = null === xs || void 0 === xs ? void 0 : xs.events.lines()) && void 0 !== ds ? ds : []].join("\n")
      }
      toJson(ss, ds) {
        var xs;
        const Bs = ss - 6e4,
          Gs = this.rings,
          Ys = function(ss, ds) {
            var xs;
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Gs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.rows(fs, Bs)) && void 0 !== xs ? xs : [];
            return {
              columns: ds,
              fromMs: 0 === Gs.length ? null : Gs[0][fs],
              rows: Gs
            }
          };
        return {
          version: fs.b,
          client: null !== (xs = this.startedClient) && void 0 !== xs ? xs : "not started",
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
          FV: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ds,
          outcomes: rs,
          frameKinds: Es,
          changes: qs,
          lookSteps: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.steps, Ks),
          mouseMoves: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.events, ws, 1),
          frames: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.frames, Ls),
          cameraSets: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.cameraSets, Vs),
          pageChanges: Ys(null === Gs || void 0 === Gs ? void 0 : Gs.changes, Fs)
        }
      }
      save(ss) {
        const ds = JSON.stringify(this.toJson(performance.now(), ss));
        (0, Bs.d)(new Blob([ds], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  10927: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      f: () => Ys,
      h: () => Xs,
      l: () => rs
    });
    var fs = xs(19);
    const Bs = "touchSprintChanged";
    let Gs = !0;

    function Ys() {
      return Gs
    }

    function Xs(ss) {
      ss !== Gs && (Gs = ss, fs.k.EE(Bs, ss))
    }

    function rs(ss, ds) {
      return null !== ss && null !== ds && ss > ds
    }
  },
  53946: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      g: () => Bs
    });
    const fs = ["recording", "freecam", "keyframe"];

    function Bs() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  44361: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es,
      f: () => rs,
      g: () => Xs
    });
    var fs = xs(1495),
      Bs = xs(44340);
    const Gs = new TextDecoder,
      Ys = new TextEncoder;

    function Xs(ss, ds) {
      const xs = ss.queries.entityName(ds);
      if (xs === Bs.Ec) return;
      const Ys = ss.memoryData(ss.scratch(), 4 + xs, 4, "entity_name's answer");
      if (!Ys) return;
      const Xs = Ys.getUint32(0, !0),
        rs = Gs.decode(new Uint8Array(Ys.buffer, Ys.byteOffset + 4, xs));
      return (0, fs.c)(rs, !1, Xs === Bs.Od ? null : Xs)
    }

    function rs(ss, ds, xs) {
      const fs = Ys.encode(xs);
      if (fs.length > Bs.Ab) return !1;
      const Gs = ss.memoryView(Uint8Array, ss.scratch(), fs.length, "has_effect's name");
      return !!Gs && (Gs.set(fs), 1 === ss.queries.hasEffect(ds, fs.length))
    }

    function Es(ss, ds, xs, fs) {
      const Ys = ss.queries.blockData(ds, xs, fs);
      if (Ys === Bs.Ec) return;
      const Xs = ss.memoryView(Uint8Array, ss.scratch(), Ys, "block_data's answer");
      return Xs ? JSON.parse(Gs.decode(Xs)) : void 0
    }
  },
  36580: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      f: () => rs
    });
    var fs = xs(16);
    const Bs = 24,
      Gs = "farNametags",
      Ys = 1e5;

    function Xs() {
      var ss;
      return null === (ss = fs.c.get("showDistantNametags")) || void 0 === ss || ss
    }

    function rs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(Gs),
          ds = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(ds) && ds >= 0 ? Math.min(ds, Ys) : null
      }()) && void 0 !== ss ? ss : Xs() ? 0 : Bs
    }
  },
  45591: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      blockIdOf: () => NX.c,
      clearWasmCameraScreen: () => Wf,
      creativeItemIds: () => ex.creativeItemIds,
      decodeMapSettings: () => LX,
      drainTextRerasters: () => fY.c,
      enchantmentPerksOf: () => ex.enchantmentPerksOf,
      endGameHost: () => bX,
      followCursorAim: () => wX,
      followMenuPrefs: () => WJ,
      loadAudio: () => uX,
      loadClientGame: () => pX,
      loadTextIcons: () => fY.e,
      rasterText: () => xY.b,
      readBoardToEdit: () => qX,
      readDrawCensus: () => VX.f,
      setTextHost: () => fY.k,
      setTextLocalPlayer: () => fY.m,
      showInCreativeInvenOf: () => ex.showInCreativeInvenOf,
      startGameHost: () => SX,
      startShellAnalytics: () => XX,
      startSkyFeed: () => SY,
      textChanged: () => fY.r,
      warmText: () => xY.g,
      wasmCameraScreen: () => bf
    });
    xs(39674);
    var fs = xs(16),
      Bs = xs(39965),
      Gs = xs(42502),
      Ys = xs(19),
      Xs = xs(5275),
      rs = xs(39958),
      Es = xs(1530),
      qs = xs(726),
      Ns = xs(41472),
      Ks = xs(6603),
      ws = xs(39200),
      Ls = xs(44340);
    const Vs = Ls.Fb / 4,
      Fs = Ls.m.PlaySound,
      is = Ls.m.SoundReset,
      Os = Ks.W.ReplayFailed,
      ps = Ks.W.RecorderEvent;
    class us {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ss, this.memory = ds, this.audio = xs, this.serverIds = new Int32Array(256).fill(Ls.Wc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Ls.s.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Ls.Y(ss, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.kYs(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ss, ds) {
        const xs = this.eventView();
        return new Uint8Array(xs.buffer, xs.byteOffset + ss, ds)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Ls.s.localId(this.apiView, 0)
      }
      localDeaths() {
        return Ls.s.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ss = this.apiView,
          ds = Ls.s.entRenderPtr(ss, 0),
          xs = Ls.s.entVisPtr(ss, 0),
          fs = Ls.s.entCapacity(ss, 0);
        if (ds !== this.renderPtr || xs !== this.visPtr || fs !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = ds, this.visPtr = xs, this.capacity = fs, this.renderBuffer = this.buffer;
          const ss = this.memoryView(Float32Array, ds, fs * Vs, "the render array"),
            Bs = this.memoryView(Uint8Array, xs, fs, "the visibility array");
          this.renderCapacity = ss && Bs ? fs : 0, this.render = ss && Bs ? ss : new Float32Array(0), this.vis = ss && Bs ? Bs : new Uint8Array(0)
        }
      }
      memoryView(ss, ds, xs, fs) {
        try {
          return (0, ws.n)(ss, this.memory().buffer, ds, xs, fs)
        } catch (Bs) {
          return this.keepCorruption(Bs), null
        }
      }
      memoryData(ss, ds, xs, fs) {
        try {
          return (0, ws.f)(this.memory().buffer, ss, ds, xs, fs)
        } catch (Bs) {
          return this.keepCorruption(Bs), null
        }
      }
      scratchData(ss, ds) {
        const xs = this.scratch(),
          fs = this.scratchView;
        return (null === fs || void 0 === fs ? void 0 : fs.buffer) === this.memory().buffer && fs.byteOffset === xs && fs.byteLength >= ss ? fs : (this.scratchView = this.memoryData(xs, ss, 8, ds), this.scratchView)
      }
      reportCorruption(ss) {
        this.keepCorruption(new ws.c(ss))
      }
      keepCorruption(ss) {
        if (!(ss instanceof ws.c)) throw ss;
        this.corruption ??= ss
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ss, ds, xs) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: fs,
          len: Bs
        } = ss;
        this.eventsPtr = fs, this.eventsLen = Bs, this.eventsBuffer = null;
        const Gs = this.eventView();
        for (let Es = 0; Es < Bs;) {
          const ss = Gs.getUint32(Es, !0),
            xs = 65535 & ss,
            fs = ss >>> 16,
            Bs = Es + Ks.V;
          if (xs === Ls.m.EntitySpawned) {
            var Ys;
            if (fs !== Ls.Kb.BYTES) throw bs(xs, Es, fs);
            const ss = Ls.Kb.serverId(Gs, Bs);
            this.spawned(ss, Ls.Kb.index(Gs, Bs), Ls.Kb.kind(Gs, Bs)), null === (Ys = ds.entityAdded) || void 0 === Ys || Ys.call(ds, ss)
          } else if ((xs === Ls.m.ChunkSlot || xs === Ls.m.EntityInfoChanged) && !(0, Ls.ee)(xs, Gs, Bs, fs, ds)) throw bs(xs, Es, fs);
          Es = Bs + (0, Ks.Fe)(fs)
        }
        try {
          var Xs;
          null === (Xs = ds.afterPrescan) || void 0 === Xs || Xs.call(ds), this.throwCorruption(), !xs() && this.dispatch(ss, ds, xs) && (this.throwCorruption(), this.applyListener(), ds.afterWalk(ss.kind)), this.throwCorruption()
        } catch (rs) {
          throw rs instanceof ws.c && (this.corruption ??= rs), rs
        } finally {
          xs() || null !== this.corruption || this.applyDespawns(Bs, ds)
        }
      }
      applyDespawns(ss, ds) {
        const xs = this.eventView();
        for (let Bs = 0; Bs < ss;) {
          const ss = xs.getUint32(Bs, !0),
            Gs = Bs + Ks.V;
          if ((65535 & ss) === Ls.m.EntityDespawned && ss >>> 16 === Ls.Kb.BYTES) {
            const ss = Ls.Kb.serverId(xs, Gs);
            var fs;
            if (this.despawned(ss, Ls.Kb.index(xs, Gs))) null === (fs = ds.entityRemoved) || void 0 === fs || fs.call(ds, ss)
          }
          Bs = Gs + (0, Ks.Fe)(ss >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ss, ds, xs) {
        const {
          len: fs,
          net: Bs,
          netOffsets: Gs
        } = ss;
        let Ys = this.eventView(),
          Xs = 0;
        for (let Rs = 0; Rs < fs;) {
          const ss = Ys.getUint32(Rs, !0),
            fs = 65535 & ss,
            Ws = ss >>> 16,
            cs = Rs + Ks.V;
          let Hs = !1;
          if (Xs < Bs.length && Gs[Xs] === Rs) ds.netEvent(Bs[Xs]), Xs++, Hs = !0;
          else if (fs === Ks.W.LocalPlayerBound) {
            var rs;
            if (Ws !== Ks.Mb) throw bs(fs, Rs, Ws);
            null === (rs = ds.localPlayerBound) || void 0 === rs || rs.call(ds, Ys.getInt32(cs, !0)), Hs = !0
          } else if (fs === Ks.W.LocalHurt) {
            var Es;
            if (Ws !== Ks.Kb) throw bs(fs, Rs, Ws);
            null === (Es = ds.localHurt) || void 0 === Es || Es.call(ds, Ys.getInt32(cs, !0), Ys.getFloat32(cs + 4, !0), Ys.getUint32(cs + 8, !0)), Hs = !0
          } else if (fs === Ks.W.AttackHit) {
            var qs;
            if (Ws !== Ks.e) throw bs(fs, Rs, Ws);
            const ss = Ys.getFloat32(cs, !0),
              xs = Ys.getFloat32(cs + 4, !0),
              Bs = Ys.getFloat32(cs + 8, !0),
              Gs = Ys.getUint32(cs + 12, !0);
            null === (qs = ds.attackHit) || void 0 === qs || qs.call(ds, ss, xs, Bs, 0 !== (Gs & Ks.k.Crit), 0 !== (Gs & Ks.k.HitSelf))
          } else if (fs === Ks.W.PhysicsType) {
            var Ns;
            if (Ws !== Ks.kc) throw bs(fs, Rs, Ws);
            null === (Ns = ds.physicsType) || void 0 === Ns || Ns.call(ds, Ys.getUint32(cs, !0), Ys.getInt32(cs + 4, !0)), Hs = !0
          } else if (fs === Ks.W.VehicleEffect) {
            var ws;
            const ss = Ss(Ys, cs, Ws);
            if (null === ss) throw bs(fs, Rs, Ws);
            null === (ws = ds.vehicleEffect) || void 0 === ws || ws.call(ds, ss.op, ss.name, ss.icon, ss.level, ss.durationMs), Hs = !0
          } else if (fs === Ks.W.ZoomChanged) {
            var Vs;
            if (Ws !== Ks.je) throw bs(fs, Rs, Ws);
            null === (Vs = ds.zoomChanged) || void 0 === Vs || Vs.call(ds, Ys.getFloat32(cs, !0), Ys.getUint8(cs + 4)), Hs = !0
          } else if (fs === Ks.W.ZoomDisabled) {
            var us;
            if (0 !== Ws) throw bs(fs, Rs, Ws);
            null === (us = ds.zoomDisabled) || void 0 === us || us.call(ds), Hs = !0
          } else if (fs === Ks.W.BhopDisabled) {
            var gs;
            if (0 !== Ws) throw bs(fs, Rs, Ws);
            null === (gs = ds.bhopDisabled) || void 0 === gs || gs.call(ds), Hs = !0
          } else if (fs === Ks.W.GameCamera) {
            var es;
            null === (es = ds.gameCamera) || void 0 === es || es.call(ds, new Uint8Array(Ys.buffer, Ys.byteOffset + cs, Ws).slice()), Hs = !0
          } else if (fs === Ls.m.ChunkSlot || fs === Ls.m.EntityInfoChanged);
          else if (fs >= Fs && fs <= is) {
            if (this.audio && !this.audio.onAudioEvent(fs, Ys, cs, Ws)) throw bs(fs, Rs, Ws)
          } else if (fs >= Os && fs <= ps) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(fs, Ys, cs, Ws)) throw bs(fs, Rs, Ws);
              Hs = !0
            }
          } else if (fs >= Ls.hd && fs <= Ls.ld && fs !== Ks.W.EnvLighting) {
            if (!(0, Ls.ee)(fs, Ys, cs, Ws, ds)) throw bs(fs, Rs, Ws);
            Hs = !0
          }
          if (Hs) {
            if (xs()) return !1;
            Ys = this.eventView()
          }
          Rs = cs + (0, Ks.Fe)(Ws)
        }
        return !xs()
      }
      applyListener() {
        var ss;
        if (!this.audio) return;
        const ds = Ls.s.audioViewPtr(this.apiView, 0),
          xs = this.memory().buffer;
        let fs = this.audioView;
        (null === (ss = fs) || void 0 === ss ? void 0 : ss.buffer) === xs && fs.byteOffset === ds || (fs = (0, ws.f)(xs, ds, Ls.u.BYTES, 8, "the audio view"), this.audioView = fs), fs && this.audio.applyListener(fs)
      }
      indexOf(ss) {
        return this.indexById.get("number" === typeof ss ? ss : +ss)
      }
      isLocal(ss) {
        return ss !== Ls.Wc && ss === Ls.s.localId(this.apiView, 0)
      }
      JR(ss) {
        const ds = [0, 0, 0];
        return this.readPosition("number" === typeof ss ? ss : +ss, ds) ? ds : null
      }
      readPosition(ss, ds) {
        const xs = this.apiView;
        if (void 0 !== this.indexById.get(ss) && this.isLocal(ss)) {
          for (let ss = 0; ss < 3; ss++) ds[ss] = Ls.s.localPos(xs, 0, ss);
          return !0
        }
        return this.readDrawnPosition(ss, ds)
      }
      readDrawnPosition(ss, ds) {
        const xs = this.apiView,
          fs = this.indexById.get(ss);
        if (void 0 === fs || fs >= this.renderCapacity) return ds[0] = ds[1] = ds[2] = NaN, !1;
        const Bs = fs * Vs;
        for (let Gs = 0; Gs < 3; Gs++) ds[Gs] = this.render[Bs + Gs] + Ls.s.origin(xs, 0, Gs);
        return !0
      }
      checkValid(ss) {
        return void 0 !== this.indexOf(ss)
      }
      isAlive(ss) {
        const ds = this.indexOf(ss);
        if (void 0 === ds) return null;
        if (this.ensureViews(), ds >= this.renderCapacity) return null;
        const xs = this.vis[ds];
        return 0 === xs ? null : 0 !== (xs & Ls.be.Alive)
      }
      getEntityType(ss) {
        const ds = this.indexOf(ss);
        return void 0 === ds ? this.isLocal("number" === typeof ss ? ss : +ss) ? "Player" : null : es(this.kinds[ds])
      }
      spawned(ss, ds, xs) {
        if (ds >= 1048576) throw new ws.c(`entity ${ss} spawned at index ${ds}`);
        this.ensureIndex(ds), this.serverIds[ds] === ss && null !== this.idStr[ds] || (this.idStr[ds] = String(ss)), this.serverIds[ds] = ss, this.kinds[ds] = xs, this.indexById.set(ss, ds)
      }
      despawned(ss, ds) {
        let xs = !1;
        return this.indexById.get(ss) === ds && (this.indexById.delete(ss), xs = !0), ds < this.serverIds.length && this.serverIds[ds] === ss && (this.serverIds[ds] = Ls.Wc, this.kinds[ds] = 0, this.idStr[ds] = null), xs
      }
      ensureIndex(ss) {
        const ds = this.serverIds.length;
        if (ss < ds) return;
        let xs = 2 * ds;
        for (; xs <= ss;) xs *= 2;
        const fs = new Int32Array(xs).fill(Ls.Wc);
        fs.set(this.serverIds), this.serverIds = fs;
        const Bs = new Uint16Array(xs);
        Bs.set(this.kinds), this.kinds = Bs;
        for (let Gs = ds; Gs < xs; Gs++) this.idStr.push(null)
      }
      eventView() {
        const ss = this.memory().buffer;
        return ss !== this.eventsBuffer && (this.eventsBuffer = ss, this.events = new DataView(ss, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ss = this.memory().buffer;
        this.buffer = ss, this.viewPtr < 0 && (this.viewPtr = this.core.IGs()), this.view = new DataView(ss, this.viewPtr, Ls.s.BYTES), this.rereadDirectory()
      }
    }

    function gs(ss) {
      return ss >>> Ls.c === Ls.o.Item
    }

    function es(ss) {
      var ds, xs;
      const fs = ss & Ls.d;
      switch (ss >>> Ls.c) {
        case Ls.o.Lifeform:
          return null !== (ds = qs.l[fs]) && void 0 !== ds ? ds : null;
        case Ls.o.Throwable:
          return null !== (xs = Ns.o[fs]) && void 0 !== xs ? xs : null;
        case Ls.o.Mesh:
          return "Mesh";
        case Ls.o.Audio:
          return "AudioEntity";
        case Ls.o.Item:
          return "Item";
        default:
          return null
      }
    }
    const Rs = new TextDecoder;

    function Ss(ss, ds, xs) {
      if (xs < Ks.Pd.HEAD_BYTES) return null;
      const fs = ss.getUint32(ds, !0),
        Bs = ss.getUint32(ds + 20, !0),
        Gs = ss.getUint32(ds + 24, !0),
        Ys = Ks.Pd.HEAD_BYTES + (0, Ks.Fe)(Bs);
      if (fs !== Ks.Pd.UPDATE && fs !== Ks.Pd.REMOVE || Bs > xs || Ys + Gs > xs) return null;
      const Xs = (xs, fs) => Rs.decode(new Uint8Array(ss.buffer, ss.byteOffset + ds + xs, fs)),
        rs = ss.getFloat64(ds + 12, !0);
      return {
        op: fs,
        level: ss.getFloat64(ds + 4, !0),
        durationMs: Number.isNaN(rs) ? null : rs,
        name: Xs(Ks.Pd.HEAD_BYTES, Bs),
        icon: Xs(Ys, Gs)
      }
    }

    function bs(ss, ds, xs) {
      return new ws.c(`event ${ss} at ${ds} of ${xs} bytes`)
    }
    var Ws = xs(8215),
      cs = xs(456),
      Hs = xs(439),
      vs = xs(42493),
      Us = xs(39996),
      Ts = xs(2381),
      ys = xs(44617),
      Zs = xs(2304),
      Cs = xs(39868),
      As = xs(42533),
      zs = xs(42521),
      as = xs(42507),
      ls = xs(44383),
      os = xs(3825),
      ms = xs(42531);

    function Is(ss) {
      if (!(0, ms.g)(ss)) return null;
      const ds = Number(ss);
      return (0 | ds) === ds ? ds : null
    }
    class Qs {
      constructor(ss) {
        this.api = ss, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, as.j)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.wJ = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Ls.Wc, this.localName = String(Ls.Wc)
      }
      readView() {
        this.defaultPoseRead = !1, this.wJ = null;
        const ss = this.api.queries.directorView() >= Ls.wb.BYTES ? this.api.scratchData(Ls.wb.BYTES, "the director's view") : null;
        null !== ss && (this.defaultFov = (0, Zs.I)(Ls.wb.fov(ss, 0)), this.baseFov = (0, Zs.I)(Ls.wb.baseFov(ss, 0)), this.aspect = Ls.wb.aspect(ss, 0), this.bodyHeading = Ls.wb.bodyHeading(ss, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ss) {
        this.viewHeading = ss
      }
      get localPlayerId() {
        const ss = Ls.s.localId(this.api.apiView, 0);
        return ss !== this.localId && (this.localId = ss, this.localName = String(ss)), this.localName
      }
      getEntityPosition(ss) {
        return this.readEntity(ss) ? this.entityFeet : null
      }
      getEntityAimPoint(ss) {
        return this.readEntity(ss) ? this.entityAim : null
      }
      getEntityHeading(ss) {
        const ds = Is(ss);
        if (null === ds) return null;
        const xs = Ls.s.localId(this.api.apiView, 0);
        return ds === xs && xs !== Ls.Wc ? this.viewHeading : this.readEntity(ss) ? this.entityHeading : null
      }
      getEntityPitch(ss) {
        return this.readEntity(ss) ? this.entityPitch : null
      }
      getEntityLookHeading(ss) {
        return this.readEntity(ss) ? this.entityLookHeading : null
      }
      raycastTerrain(ss, ds, xs) {
        const fs = this.api.queries.cameraSweep(ss[0], ss[1], ss[2], ds[0], ds[1], ds[2], xs);
        return fs < xs - 1e-6 ? fs : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ss = this.defaultPose;
        ss.fov = this.defaultFov;
        const ds = this.api.queries.directorDefaultPose() >= Ls.qb.BYTES ? this.api.scratchData(Ls.qb.BYTES, "the director's default pose") : null;
        if (null === ds) return ss;
        for (let xs = 0; xs < 3; xs++) ss.position[xs] = Ls.qb.eye(ds, 0, xs);
        return ss.heading = Ls.qb.heading(ds, 0), ss.pitch = Ls.qb.pitch(ds, 0), ss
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
        const ds = Is(ss);
        if (null === ds) return !1;
        if (ds === this.wJ) return this.entityLive;
        this.wJ = ds;
        const xs = this.api.queries.directorEntity(ds) >= Ls.tb.BYTES ? this.api.scratchData(Ls.tb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== xs, null === xs) return !1;
        for (let Gs = 0; Gs < 3; Gs++) this.entityFeet[Gs] = Ls.tb.feet(xs, 0, Gs), this.entityAim[Gs] = this.entityFeet[Gs];
        this.entityAim[1] += Ls.tb.eyeHeight(xs, 0), this.entityHeading = Ls.tb.heading(xs, 0);
        const fs = Ls.tb.pitch(xs, 0);
        this.entityPitch = Number.isNaN(fs) ? null : fs;
        const Bs = Ls.tb.lookHeading(xs, 0);
        return this.entityLookHeading = Number.isNaN(Bs) ? null : Bs, !0
      }
    }
    const ks = {
        mode: "default"
      },
      Ps = {
        show: () => {},
        clear: () => {}
      };

    function ns() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Ms {
      constructor(ss) {
        this.options = ss, this.mE = void 0, this.director = void 0, this.latest = ks, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          bD: 0,
          zD: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Ls.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.wL = new Int32Array(3 * Ls.Md), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Ls.Md), this.mE = new Qs(ss.api), this.director = new zs.b(this.mE)
      }
      settingsChanged(ss) {
        let ds = ks;
        if (ss.length > 0) try {
          ds = (0, ls.c)(ss)
        } catch {}
        this.latest = ds, this.pending = ds
      }
      call(ss, ds, xs, fs, Bs, Gs) {
        var Ys, Xs;
        this.holding = !1;
        const rs = this.answeredPose && 0 === (fs & Ls.ub.Held);
        let Es;
        try {
          Es = this.answer(ss, ds, xs, fs, Bs, Gs), this.threw = !1
        } catch (qs) {
          this.options.reportError(qs);
          Es = !this.threw && this.answeredPose && !rs ? this.sendLastPose() : Ls.ob.None, this.threw = !0
        }
        return this.answeredPose = Es !== Ls.ob.None, this.holding = this.answeredPose && !rs, null === (Ys = (Xs = this.options).showFacing) || void 0 === Ys || Ys.call(Xs, this.holding ? this.facing : null), Es
      }
      holdsView() {
        return this.holding
      }
      answer(ss, ds, xs, fs, Bs, Gs) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          mE: Ys
        } = this;
        Ys.readView();
        if (0 !== (fs & Ls.ub.Held) || Ys.setViewHeading((0, Cs.r)(Ys.bodyHeading)), void 0 !== this.pending) {
          const ss = this.pending;
          this.pending = void 0, this.director.setSettings(ss), this.syncShownSettings()
        }
        this.readLook((0, os.c)(ds), (0, os.c)(xs), fs, (0, os.c)(Bs), (0, os.c)(Gs));
        const Xs = this.director.update(ss / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Xs) return Ls.ob.None;
        const rs = this.lastPose;
        return (0, as.h)(Xs.position, rs.position), rs.heading = (0, Cs.r)(Xs.heading), rs.pitch = (0, Cs.f)(Xs.pitch), rs.fovRadians = (0, Zs.o)(Xs.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Ls.ob.Pose;
        switch (this.facing) {
          case "camera":
            return Ls.ob.FaceCamera;
          case "cursor":
            return Ls.ob.FaceCursor;
          default:
            return Ls.ob.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ss,
          heading: ds,
          pitch: xs,
          fovRadians: fs
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ss[0], ss[1], ss[2], ds, xs, fs) ? Ls.ob.None : this.lastAnswer
      }
      afterFrame(ss) {
        ss ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = ks, this.idle()
      }
      restart() {
        const ss = this.holding;
        this.idle(), this.holding = ss
      }
      idle() {
        var ss, ds;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new zs.b(this.mE), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ss = (ds = this.options).showFacing) || void 0 === ss || ss.call(ds, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ss = this.director.getSettings();
        if (ss === this.shownSettings) return;
        this.shownSettings = ss;
        const ds = (0, As.e)(ss);
        this.facing = ds.facing, this.mouseTurns = ds.mouseTurns
      }
      readLook(ss, ds, xs, fs, Bs) {
        const Gs = this.look,
          Ys = 0 !== (xs & Ls.ub.LookPointed);
        if (null === this.mouseTurns && !Ys) return Gs.bD = 0, Gs.zD = 0, void(Gs.pointedAt = void 0);
        let Xs;
        Ys && (this.pointedAt.heading = fs, this.pointedAt.pitch = Bs, Xs = this.pointedAt);
        const {
          mE: rs
        } = this;
        rs.setViewHeading((0, As.b)(rs.getViewHeading(), ss, ds, Xs, "look" === this.mouseTurns, Gs))
      }
      writeCentres(ss) {
        const ds = this.next,
          xs = Math.min(ss.length, Ls.Md);
        for (let fs = 0; fs < xs; fs++)
          for (let xs = 0; xs < 3; xs++) ds[3 * fs + xs] = Math.floor(ss[fs][xs] / Ls.E);
        this.setCentres(xs)
      }
      setCentres(ss) {
        const {
          wL: ds,
          next: xs
        } = this;
        let fs = ss === this.centresLen;
        for (let Bs = 0; fs && Bs < 3 * ss; Bs++) fs = ds[Bs] === xs[Bs];
        fs || (ds.fill(0), ds.set(xs.subarray(0, 3 * ss)), this.centresLen = ss, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ss = this.options.cmd();
        null !== ss && (0, Ls.Ff)(ss, 0, this.wL, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ss, ds, xs;
        return null !== (ss = null === (ds = (xs = this.options).screen) || void 0 === ds ? void 0 : ds.call(xs)) && void 0 !== ss ? ss : Ps
      }
      hidden() {
        var ss;
        return (null !== (ss = this.options.isPageHidden) && void 0 !== ss ? ss : ns)()
      }
      now() {
        var ss, ds, xs;
        return null !== (ss = null === (ds = (xs = this.options).now) || void 0 === ds ? void 0 : ds.call(xs)) && void 0 !== ss ? ss : performance.now()
      }
    }
    var ts = xs(42435),
      hs = xs(39207);
    const Ds = Ls.E * Ls.E * Ls.E,
      sj = Math.log2(Ls.E),
      jj = Ls.E - 1,
      dj = 65535,
      xj = Ls.S.BYTES / 4,
      fj = new Uint16Array(Ds);

    function Jj(ss, ds, xs) {
      return ss * Ls.E * Ls.E + ds * Ls.E + xs
    }
    class Bj {
      constructor(ss) {
        this.chunk = ss
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ss, ds, xs) {
        return Jj(ss, ds, xs)
      }
    }
    class Gj {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Yj {
      constructor(ss, ds, xs, fs) {
        this.table = ss, this.slot = ds, this.generation = xs, this.epoch = fs, this.YN = new Bj(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = fj, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Gw() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get dK() {
        const ss = this.gameVoxels(),
          ds = this.layers ??= new Uint16Array(Ls.E);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let xs = 0; 0 !== this.staleLayers; xs++) {
          const fs = 1 << xs;
          0 !== (this.staleLayers & fs) && (this.staleLayers &= ~fs, ds[xs] = Xj(ss, xs))
        }
        return ds
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ss = this.voxelData(),
          ds = this.writes;
        if (null === ds || 0 === ds.ids.size) return ss;
        if (ds.from !== ss) {
          const xs = ds.patched ??= new Uint16Array(Ds);
          xs.set(ss);
          for (const [ss, fs] of ds.ids) xs[ss] = fs;
          ds.from = ss
        }
        return ds.patched
      }
      written(ss) {
        var ds;
        return null === (ds = this.writes) || void 0 === ds ? void 0 : ds.ids.get(ss)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ss, ds, xs) {
        const fs = this.writes ??= new Gj;
        fs.ids.set(ss, ds), xs && fs.cleared.add(ss), null !== fs.from && (fs.patched[ss] = ds);
        const Bs = 1 << (ss >> sj & jj);
        fs.layers |= Bs, this.staleLayers |= Bs, this.writeCount++
      }
      clearWrites() {
        const ss = this.writes;
        null !== ss && (this.staleLayers |= ss.layers, ss.ids.clear(), ss.cleared.clear(), ss.layers = 0, ss.from = null)
      }
      dataCleared(ss) {
        var ds;
        return !0 === (null === (ds = this.writes) || void 0 === ds ? void 0 : ds.cleared.has(ss))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ss = this.table.slotWords(),
          ds = this.slot * xj;
        if (this.epoch !== this.table.epoch || ds + xj > ss.length || 0 === ss[ds + 3] || ss[ds + 2] !== this.generation) return this.data = fj, this.dataPtr = 0, fj;
        this.version = ss[ds + 1];
        const xs = ss[ds + 0],
          fs = ss.buffer;
        return xs === this.dataPtr && fs === this.dataBuffer || (this.dataPtr = xs, this.dataBuffer = fs, this.data = this.table.voxelsAt(fs, xs)), this.data
      }
    }

    function Xj(ss, ds) {
      const xs = ss[ds * Ls.E];
      for (let fs = 0; fs < Ls.E; fs++) {
        const Bs = Jj(fs, ds, 0);
        for (let ds = 0; ds < Ls.E; ds++)
          if (ss[Bs + ds] !== xs) return dj
      }
      return xs
    }
    const rj = new Uint32Array(0);

    function Ej(ss, ds, xs) {
      return Jj(ss & jj, ds & jj, xs & jj)
    }
    class qj {
      constructor(ss, ds) {
        this.memory = ss, this.apiView = ds, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = rj, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = rj, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ss, ds, xs, fs, Bs, Gs) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Gs === Ls.T.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Gs !== Ls.T.Stored && Gs !== Ls.T.Unloaded) throw new ws.c(`ChunkSlot flags ${Gs}`);
        const Ys = (0, hs.d)(ss, ds, xs);
        if (Ys < 0) return;
        if (Gs === Ls.T.Unloaded) return void this.chunks.delete(Ys);
        const Xs = this.chunks.get(Ys);
        (null === Xs || void 0 === Xs ? void 0 : Xs.slot) === fs && Xs.generation === Bs || this.chunks.set(Ys, new Yj(this, fs, Bs, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ss = this.apiView(),
          ds = Ls.s.chunkSlotsPtr(ss, 0),
          xs = Ls.s.chunkSlotsLen(ss, 0);
        ds === this.slotsPtr && xs === this.slotsLen || (this.slotsPtr = ds, this.slotsLen = xs, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ss = this.apiView(),
          ds = Ls.s.walkThroughPtr(ss, 0),
          xs = Ls.s.walkThroughLen(ss, 0);
        ds === this.walkPtr && xs === this.walkLen || (this.walkPtr = ds, this.walkLen = xs, this.walkBuffer = null, this.walkWords())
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
        var ds;
        ss !== this.slotsBuffer && (this.slotsBuffer = ss, this.slots = null !== (ds = (0, ws.n)(Uint32Array, ss, this.slotsPtr, this.slotsLen * xj, "the chunk directory")) && void 0 !== ds ? ds : rj);
        return this.slots
      }
      voxelsAt(ss, ds) {
        try {
          var xs;
          return null !== (xs = (0, ws.n)(Uint16Array, ss, ds, Ds, "a chunk's voxels")) && void 0 !== xs ? xs : fj
        } catch (fs) {
          if (!(fs instanceof ws.c)) throw fs;
          return this.corruption ??= fs, fj
        }
      }
      chunk(ss, ds, xs) {
        var fs;
        return null !== (fs = this.chunks.get((0, hs.d)(ss, ds, xs))) && void 0 !== fs ? fs : null
      }
      isLoaded(ss, ds, xs) {
        return void 0 !== this.chunkAt(Math.floor(ss), Math.floor(ds), Math.floor(xs))
      }
      Yr(ss, ds, xs) {
        var fs;
        const Bs = Math.floor(ss),
          Gs = Math.floor(ds),
          Ys = Math.floor(xs),
          Xs = this.chunkAt(Bs, Gs, Ys);
        if (!Xs) return 0;
        const rs = Ej(Bs, Gs, Ys);
        return null !== (fs = Xs.written(rs)) && void 0 !== fs ? fs : Xs.voxelData()[rs]
      }
      setOverlay(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Gs = this.chunkAt(ss, ds, xs);
        return !!Gs && (Gs.hasWrites() || this.written.push(Gs), Gs.write(Ej(ss, ds, xs), fs, Bs), !0)
      }
      version(ss, ds, xs) {
        var fs, Bs;
        return null !== (fs = null === (Bs = this.chunks.get((0, hs.d)(ss, ds, xs))) || void 0 === Bs ? void 0 : Bs.Gw) && void 0 !== fs ? fs : null
      }
      scan(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        const rs = Ls.E;
        let Es = 0;
        for (let qs = Math.floor(ds / rs); qs * rs < Bs; qs++) {
          const Ns = qs * rs,
            Ks = Math.min(Bs - Ns, rs);
          for (let Bs = Math.floor(ss / rs); Bs * rs < fs; Bs++) {
            const ws = Bs * rs,
              Ls = Math.min(fs - ws, rs);
            for (let fs = Math.floor(xs / rs); fs * rs < Gs; fs++) {
              const Vs = this.chunks.get((0, hs.d)(Bs, qs, fs));
              if (!Vs) continue;
              const Fs = fs * rs,
                is = Math.max(xs - Fs, 0),
                Os = Math.min(Gs - Fs, rs),
                ps = Vs.dK,
                us = Vs.gameVoxels();
              for (let xs = Math.max(ds - Ns, 0); xs < Ks; xs++) {
                const ds = ps[xs];
                if (ds === dj || 0 !== Ys[ds]) {
                  Es++;
                  for (let ds = Math.max(ss - ws, 0); ds < Ls; ds++) {
                    const ss = Jj(ds, xs, 0);
                    for (let fs = is; fs < Os; fs++) {
                      const Bs = us[ss + fs];
                      0 !== Ys[Bs] && Xs.push(ws + ds, Ns + xs, Fs + fs, Bs)
                    }
                  }
                }
              }
            }
          }
        }
        return Es
      }
      columnTops(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        (0, ts.b)(((ss, ds, xs) => {
          var fs;
          return null !== (fs = this.chunks.get((0, hs.d)(ss, ds, xs))) && void 0 !== fs ? fs : null
        }), dj, ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs)
      }
      dataCleared(ss, ds, xs) {
        var fs;
        const Bs = Math.floor(ss),
          Gs = Math.floor(ds),
          Ys = Math.floor(xs);
        return !0 === (null === (fs = this.chunkAt(Bs, Gs, Ys)) || void 0 === fs ? void 0 : fs.dataCleared(Ej(Bs, Gs, Ys)))
      }
      isWalkThrough(ss) {
        if (!Number.isInteger(ss) || ss < 0 || ss > 65535) return !1;
        const ds = this.walkWords(),
          xs = ss >>> 5;
        return xs < ds.length && 1 === (ds[xs] >>> (31 & ss) & 1)
      }
      walkWords() {
        const ss = this.memory().buffer;
        var ds;
        ss !== this.walkBuffer && (this.walkBuffer = ss, this.walk = null !== (ds = (0, ws.n)(Uint32Array, ss, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== ds ? ds : rj);
        return this.walk
      }
      chunkAt(ss, ds, xs) {
        if ((0 | ss) !== ss || (0 | ds) !== ds || (0 | xs) !== xs) return;
        const fs = (0, hs.d)(ss >> sj, ds >> sj, xs >> sj);
        return fs !== this.lastKey && (this.lastKey = fs, this.lastChunk = this.chunks.get(fs)), this.lastChunk
      }
    }
    var Nj = xs(41790),
      Kj = xs(41050),
      wj = xs(41462),
      Lj = xs(39542),
      Vj = xs(39850),
      Fj = xs(36595),
      ij = xs(42440),
      Oj = xs(42442),
      pj = xs(39540),
      uj = xs(856);
    const gj = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      ej = [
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
      Rj = ej.map((ss => {
        let [ds] = ss;
        return ds
      })),
      Sj = Uint8Array.from(ej, (ss => {
        let [, ds] = ss;
        return ds
      })),
      bj = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Wj = 8,
      cj = [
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
    var Hj = xs(39493),
      vj = xs(39512),
      Uj = xs(4348),
      Tj = xs(39538),
      yj = xs(42284),
      Zj = xs(39508),
      Cj = xs(883);
    class Aj {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cj.d;
        this.sound = ss, this.onError = ds, this.idle = xs, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ss => {
          this.cancelIdle = null;
          try {
            if (ss.timeRemaining() >= 1) {
              let ss = this.queue.shift();
              for (; void 0 !== ss && !this.load(ss);) ss = this.queue.shift()
            }
          } catch (ds) {
            this.onError(ds)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ss) {
        const ds = [...ss].sort(((ss, ds) => ss - ds));
        for (const xs of ds) this.asked.has(xs) || (this.asked.add(xs), this.queue.push(xs));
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
        const ds = this.sound(ss, !1),
          xs = this.sound(ss, !0),
          [fs, Bs] = "unloaded" === ds.state() && "unloaded" !== xs.state() ? [xs, ds] : [ds, xs],
          Gs = this.gen,
          Ys = () => {
            try {
              Gs === this.gen && "unloaded" === Bs.state() && Bs.load()
            } catch (ss) {
              this.onError(ss)
            }
          },
          Xs = fs.state();
        return "unloaded" === Xs ? (fs.once("load", Ys), fs.load(), !0) : "unloaded" === Bs.state() && ("loading" === Xs ? (fs.once("load", Ys), !1) : (Bs.load(), !0))
      }
    }
    var zj = xs(44507);

    function aj(ss) {
      var ds;
      const xs = function(ss) {
        let ds = 0,
          xs = Rj.length;
        for (; ds < xs;) {
          const fs = ds + xs >>> 1;
          Rj[fs] < ss ? ds = fs + 1 : xs = fs
        }
        return ds
      }(ss);
      if ("" === ss || null === (ds = Rj[xs]) || void 0 === ds || !ds.startsWith(ss)) return null;
      if (Rj[xs] === ss) return [xs, 1];
      let fs = xs + 1;
      for (; fs < Rj.length && Rj[fs].startsWith(ss);) fs++;
      return [xs, fs - xs]
    }

    function lj(ss) {
      let [ds, xs] = ss, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === xs ? ds : ds + Math.floor(fs() * xs)
    }

    function oj(ss) {
      for (const ds of cj)
        if (ds[0] <= ss && ss < ds[0] + ds[1]) return ds;
      return null
    }

    function mj(ss) {
      const ds = [];
      for (const xs of ss) {
        const ss = aj(xs);
        if (null !== ss)
          for (let xs = ss[0]; xs < ss[0] + ss[1]; xs++) ds.push(xs)
      }
      return ds
    }

    function Ij(ss) {
      const ds = [];
      for (let xs = 0; xs < Sj.length; xs++) Sj[xs] === ss && ds.push(xs);
      return ds
    }
    const Qj = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      kj = uj.e.gV * uj.e.playerEyeToHeightRatio,
      Pj = [0, 0, -1, 0, 1, 0],
      nj = gj.indexOf("note");

    function Mj(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }
    class tj {
      constructor(ss, ds, xs, fs, Bs) {
        this.group = ss, this.loudness = ds, this.startMs = xs, this.howl = fs, this.host = Bs, this.id = 0, this.direct = !1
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
    class hj {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          fs = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ss, this.listener = ds, this.now = xs, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Zj.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ss => this.aliveVoice(ss),
          started: ss => this.started.has(ss),
          drop: ss => {
            var ds;
            null === (ds = this.live.get(ss)) || void 0 === ds || ds.howl.stop(ss), this.forget(ss)
          }
        }, this.handlers = {
          playSound: (ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) => {
            if (fs >= Rj.length) return;
            const Es = 0 !== (Bs & Ls.Wd.Loop);
            (0, Uj.p)("audio") && Rj[fs].startsWith("water") && (0, Uj.k)("audio", `water: play ${Rj[fs]} volume ${Ys.toFixed(2)}${Es?" loop":""}${Bs&Ls.Wd.TwoD?"":" spatial (not the local player's)"}`), Bs & Ls.Wd.TwoD ? this.start(fs, !1, Ys, Gs, Xs, Es, oj(fs)) : this.startSpatial(fs, Ys, Gs, Xs, Es, ss, ds, xs, rs, this.earDistSq(ss, ds, xs), oj(fs))
          },
          soundPos: (ss, ds, xs, fs) => {
            const Bs = this.core.get(fs);
            var Gs;
            void 0 !== Bs && (null === (Gs = this.live.get(Bs)) || void 0 === Gs || Gs.howl.pos(xs, ds, ss, Bs))
          },
          soundSet: (ss, ds, xs, fs) => {
            const Bs = this.core.get(ss),
              Gs = void 0 === Bs ? void 0 : this.live.get(Bs);
            void 0 !== Bs && Gs && (this.setRel(Bs, ds), Gs.rate = xs, Gs.howl.rate(xs, Bs), Gs.spatial && Gs.howl.pannerAttr({
              refDistance: fs
            }, Bs))
          },
          soundFade: (ss, ds, xs, fs) => {
            const Bs = this.core.get(ss);
            void 0 !== Bs && this.fade(Bs, ds, xs, 0 !== (fs & Ls.Vd.StopAfter))
          },
          soundStop: ss => {
            const ds = this.core.get(ss);
            var xs;
            void 0 !== ds && (null === (xs = this.live.get(ds)) || void 0 === xs || xs.howl.stop(ds), this.forget(ds))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Aj(((ss, ds) => this.howl(ss, ds)), (ss => {
          this.errors++, console.error("Audio preload failed", ss)
        }), fs)
      }
      preload(ss) {
        this.loader.preload(ss)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ss = 0; ss < Rj.length; ss++) {
          if (vj.e.has(gj[Sj[ss]])) continue;
          const ds = [];
          for (const xs of [!1, !0]) {
            const fs = Dj(ss, xs),
              Bs = this.howls.get(fs);
            void 0 !== Bs && "loading" !== Bs.state() && ds.push({
              key: fs,
              howl: Bs
            })
          }
          if (ds.some((ss => {
              let {
                howl: ds
              } = ss;
              return "loaded" === ds.state()
            })))
            for (const {
                key: ss,
                howl: xs
              }
              of ds) this.howls.delete(ss), "loaded" === xs.state() ? (0, Hj.e)(xs) : xs.unload()
        }
      }
      onAudioEvent(ss, ds, xs, fs) {
        if (ss < Ls.m.PlaySound || ss > Ls.m.SoundReset) return !1;
        try {
          return (0, Ls.ee)(ss, ds, xs, fs, this.handlers)
        } catch (Bs) {
          return this.errors++, console.error("Audio event failed", Bs), !0
        }
      }
      applyListener(ss) {
        const ds = 0 !== Ls.u.underwater(ss, 0);
        ds !== this.underwater && (this.underwater = ds, this.listener.muffle(ds));
        const xs = 0 !== Ls.u.waterNear(ss, 0);
        if (xs !== this.waterNear && (this.waterNear = xs, xs)) try {
          for (const ss of mj(yj.d)) {
            const ds = this.howl(ss, !1);
            "unloaded" === ds.state() && ds.load()
          }
        } catch (Gs) {
          this.errors++, console.error("Audio preload failed", Gs)
        }
        const fs = this.nextPose;
        for (let Ys = 0; Ys < 3; Ys++) fs[2 - Ys] = Ls.u.listener(ss, 0, Ys), fs[5 - Ys] = Ls.u.forward(ss, 0, Ys), fs[8 - Ys] = Ls.u.up(ss, 0, Ys);
        0 === fs[3] && 0 === fs[4] && 0 === fs[5] && fs.set(this.posed ? this.pose.subarray(3) : Pj, 3);
        for (let Ys = 0; Ys < 9; Ys++)
          if (!Number.isFinite(fs[Ys])) return;
        const Bs = this.pose;
        if (this.posed) {
          let ss = !0;
          for (let ds = 0; ds < 9 && ss; ds++) ss = fs[ds] === Bs[ds];
          if (ss) return
        }
        this.listener.apply(fs) && (Bs.set(fs), this.posed = !0)
      }
      playGame(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = aj(ss);
        if (null === Xs) return zj.c;
        const rs = lj(Xs),
          Es = Xs[1] > 1 ? Xs : null;
        if (!xs) {
          const {
            howl: ss,
            id: xs
          } = this.start(rs, !1, ds, 0, 1, Ys, Es);
          return this.gameSound(ss, xs, !1)
        }
        const qs = xs[0],
          Ns = xs[1] + kj,
          Ks = xs[2];
        if (!Number.isFinite(qs) || !Number.isFinite(Ns) || !Number.isFinite(Ks)) return zj.c;
        let ws;
        if (fs) {
          const ss = qs - fs[0],
            ds = Ns - fs[1],
            xs = Ks - fs[2];
          if (ws = ss * ss + ds * ds + xs * xs, ws > Bs * Bs) return zj.c
        } else ws = this.earDistSq(qs, Ns, Ks);
        const Ls = this.startSpatial(rs, ds, 0, 1, Ys, qs, Ns, Ks, Gs, ws, Es);
        return Ls ? this.gameSound(Ls.howl, Ls.id, !0) : zj.c
      }
      setMaster(ss, ds) {
        this.level = Mj(ss);
        const xs = ds ? this.level : 0;
        if (xs !== this.master) {
          this.master = xs;
          for (const [ss, ds] of this.live) ds.fadeMs = 0, ds.gain = ds.rel * this.master, ds.howl.volume(ds.gain, ss)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const ds of [...this.core.values()]) {
          var ss;
          null === (ss = this.live.get(ds)) || void 0 === ss || ss.howl.stop(ds)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ss, ds] of [...this.live]) ds.howl.stop(ss), this.forget(ss);
        this.core.clear()
      }
      gameSound(ss, ds, xs) {
        const fs = {
          stop: () => (this.live.has(ds) && ss.stop(ds), fs),
          fade: (ss, xs, Bs) => {
            var Gs, Ys;
            const Xs = this.level > 0 ? xs / this.level : xs > 0 && null !== (Gs = null === (Ys = this.live.get(ds)) || void 0 === Ys ? void 0 : Ys.rel) && void 0 !== Gs ? Gs : 0;
            return this.fade(ds, Xs, Bs, !1), fs
          },
          rate: xs => {
            const Bs = this.live.get(ds);
            return Bs && (Bs.rate = function(ss) {
              return ss > 0 && ss < 1 / 0 ? ss : 1
            }(xs), ss.rate(Bs.rate, ds)), fs
          },
          getVolume: () => {
            var ss, xs;
            return (null !== (ss = null === (xs = this.live.get(ds)) || void 0 === xs ? void 0 : xs.rel) && void 0 !== ss ? ss : 0) * this.level
          },
          getRelativeVolume: () => {
            var ss, xs;
            return null !== (ss = null === (xs = this.live.get(ds)) || void 0 === xs ? void 0 : xs.rel) && void 0 !== ss ? ss : 0
          },
          setRelativeVolume: ss => (this.setRel(ds, ss), fs),
          setPannerAttr: Bs => {
            if (xs && this.live.has(ds)) {
              const xs = {
                ...Qj,
                refDistance: Lj.g
              };
              for (const [ss, ds] of Object.entries(Bs)) "number" !== typeof ds && "string" !== typeof ds || (xs[ss] = ds);
              ss.pannerAttr({
                coneOuterAngle: xs.coneOuterAngle
              }, ds), ss.pannerAttr(xs, ds)
            }
            return fs
          },
          setPosition: Bs => (xs && this.live.has(ds) && Number.isFinite(Bs[0] + Bs[1] + Bs[2]) && ss.pos(Bs[2], Bs[1], Bs[0], ds), fs),
          setMuffle: xs => (this.live.has(ds) && this.listener.muffleSound(ss, ds, xs), fs)
        };
        return fs
      }
      startSpatial(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
        const Ns = this.howl(ss, !0);
        let Ks = null;
        if (!Bs) {
          if (this.failed.has(Ns)) return null;
          const xs = Sj[ss] === nj ? null : (0, Zj.f)(Rj[ss]),
            fs = (0, Zj.e)(Mj(ds), Math.sqrt(Es), rs);
          if (Ks = new tj(xs, fs, this.now(), Ns, this.voiceHost), !this.voices.admit(Ks)) return null
        }
        const ws = this.start(ss, !0, ds, xs, fs, Bs, qs);
        return Ks && (Ks.id = ws.id, Ks.direct = "loaded" === Ns.state() && !Ns._playLock), Ns.pannerAttr({
          coneOuterAngle: 360
        }, ws.id), Ns.pannerAttr({
          ...Qj,
          refDistance: rs
        }, ws.id), Ns.pos(Xs, Ys, Gs, ws.id), !Bs && this.posed && (0, Tj.f)() && (0, Tj.e)(gj[Sj[ss]], Rj[ss], Gs - this.pose[2], Xs - this.pose[0]), ws
      }
      aliveVoice(ss) {
        const ds = this.live.get(ss);
        if (!ds) return;
        const xs = ds.howl._soundById(ss);
        if (xs && !xs._ended) return ds;
        this.forget(ss)
      }
      earDistSq(ss, ds, xs) {
        if (!this.posed) return 0;
        const fs = ss - this.pose[2],
          Bs = ds - this.pose[1],
          Gs = xs - this.pose[0];
        return fs * fs + Bs * Bs + Gs * Gs
      }
      start(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = Mj(xs),
          rs = this.howl(ss, ds);
        "unloaded" === rs.state() && (rs.load(), null !== Ys && this.loadPick(Ys, ds));
        const Es = rs.play(Hj.d),
          qs = Xs * this.master;
        return rs.volume(qs, Es), this.live.set(Es, {
          howl: rs,
          rel: Xs,
          gain: qs,
          fadeFrom: qs,
          fadeAt: 0,
          fadeMs: 0,
          rate: Bs,
          handle: fs,
          spatial: ds,
          stopTimer: void 0
        }), 0 !== fs && this.core.set(fs, Es), 1 !== Bs && rs.rate(Bs, Es), Gs && rs.loop(!0, Es), {
          howl: rs,
          id: Es
        }
      }
      loadPick(ss, ds) {
        let [xs, fs] = ss;
        for (let Gs = xs; Gs < xs + fs; Gs++) {
          var Bs;
          const ss = this.howl(Gs, ds);
          "unloaded" === ss.state() && "loading" !== (null === (Bs = this.howls.get(Dj(Gs, !ds))) || void 0 === Bs ? void 0 : Bs.state()) && ss.load()
        }
      }
      howl(ss, ds) {
        const xs = Dj(ss, ds);
        let fs = this.howls.get(xs);
        if (!fs) {
          const Bs = this.createHowl(Rj[ss], ds);
          Bs.on("end", (ss => {
            Bs.loop(ss) || this.forget(ss)
          })), Bs.on("stop", (ss => {
            this.forget(ss)
          })), Bs.on("play", (ss => {
            this.live.has(ss) && this.started.add(ss)
          })), Bs.on("loaderror", (ss => {
            if ("loaded" !== Bs.state()) {
              this.failed.add(Bs);
              for (const [ss, ds] of this.live) ds.howl === Bs && this.forget(ss)
            } else "number" === typeof ss && this.forget(ss)
          })), this.howls.set(xs, Bs), fs = Bs
        }
        return fs
      }
      setRel(ss, ds) {
        const xs = this.live.get(ss);
        xs && (sd(xs), xs.fadeMs = 0, xs.rel = Mj(ds), xs.gain = xs.rel * this.master, xs.howl.volume(xs.gain, ss))
      }
      fade(ss, ds, xs, fs) {
        const Bs = this.live.get(ss);
        if (!Bs) return;
        sd(Bs);
        const {
          howl: Gs
        } = Bs, Ys = this.gainNow(Bs);
        Bs.rel = Mj(ds), Bs.gain = Bs.rel * this.master;
        const Xs = xs > 0 ? Math.min(xs, 65535) : 0,
          rs = "loaded" !== Gs.state() || Gs._playLock,
          Es = 0 === Xs || Ys === Bs.gain || rs && Gs._queue.some((ss => "fade" === ss.event));
        Bs.fadeMs = Es ? 0 : Xs, Es ? Gs.volume(Bs.gain, ss) : (Bs.fadeFrom = Ys, Bs.fadeAt = this.now(), Gs.fade(Ys, Bs.gain, Xs, ss)), fs && (Es ? Gs.stop(ss) : Bs.stopTimer = setTimeout((() => {
          Bs.stopTimer = void 0, Gs.stop(ss)
        }), Xs))
      }
      gainNow(ss) {
        if (ss.fadeMs > 0) {
          const ds = (this.now() - ss.fadeAt) / ss.fadeMs;
          if (ds < 1) return ss.fadeFrom + (ss.gain - ss.fadeFrom) * Math.max(0, ds);
          ss.fadeMs = 0
        }
        return ss.gain
      }
      forget(ss) {
        this.started.delete(ss);
        const ds = this.live.get(ss);
        ds && (sd(ds), this.live.delete(ss), 0 !== ds.handle && this.core.get(ds.handle) === ss && this.core.delete(ds.handle))
      }
    }

    function Dj(ss, ds) {
      return 2 * ss + (ds ? 1 : 0)
    }

    function sd(ss) {
      void 0 !== ss.stopTimer && (clearTimeout(ss.stopTimer), ss.stopTimer = void 0)
    }
    var jd = xs(44361),
      dd = xs(42446);
    class xd {
      constructor(ss, ds, xs, fs) {
        this.key = ss, this.model = ds, this.host = fs, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.CXs = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.UK = !1, this.capacity = Math.max(1, Math.ceil(xs)), this.records = new Float32Array(this.capacity * Nj.c), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Ls.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(fs.cmd())
      }
      setOrigin(ss, ds, xs) {
        this.origin[0] = ss, this.origin[1] = ds, this.origin[2] = xs
      }
      markDirty(ss) {
        !this.UK && ss >= 0 && ss < this.capacity && ss < Ls.kc.Max && this.hK(ss, ss + 1)
      }
      commit(ss) {
        if (this.UK) return;
        (ss = Math.min(Math.max(Math.floor(ss), 0), this.capacity, Ls.kc.Max)) > this.count && this.hK(this.count, ss), this.count = ss;
        const {
          origin: ds,
          sentOrigin: xs,
          dirtyList: fs
        } = this, Bs = this.CXs !== ss, Gs = xs[0] !== ds[0] || xs[1] !== ds[1] || xs[2] !== ds[2];
        if (0 === fs.length && !Bs && !Gs) return;
        const Ys = this.host.cmd();
        if (!Ys || !this.make(Ys)) return;
        const Xs = fs.length,
          {
            records: rs,
            tailView: Es
          } = this;
        for (let qs = 0; qs < Xs; qs++) {
          const ss = fs[qs],
            ds = ss * Nj.c,
            xs = qs * Ls.kc.Bytes,
            Bs = 0 !== rs[ds + Nj.g] ? Ls.kc.Hidden : 0;
          Es.setUint32(xs, (ss | Bs) >>> 0, !0), Es.setFloat32(xs + 4, rs[ds], !0), Es.setFloat32(xs + 8, rs[ds + 1], !0), Es.setFloat32(xs + 12, rs[ds + 2], !0)
        }
        if ((0, Ls.Je)(Ys, 0, this.key, ss, ds, Xs, this.tailOf(Xs))) {
          for (let ss = 0; ss < Xs; ss++) this.isDirty[fs[ss]] = 0;
          fs.length = 0, this.CXs = ss, xs[0] = ds[0], xs[1] = ds[1], xs[2] = ds[2]
        }
      }
      grow(ss) {
        (ss = Math.ceil(ss)) <= this.capacity || this.UK || (this.records = (0, dd.e)(this.records, new Float32Array(ss * Nj.c)), this.isDirty = (0, dd.e)(this.isDirty, new Uint8Array(ss)), this.tail = new Uint8Array(ss * Ls.kc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ss)
      }
      dispose() {
        this.UK || (this.UK = !0, this.host.UK(this, this.made ? this.key : null))
      }
      make(ss) {
        if (!this.made && ss) {
          const {
            item: ds,
            scale: xs,
            yaw: fs
          } = this.model;
          this.made = (0, Ls.Oe)(ss, 0, this.key, ds, xs, fs)
        }
        return this.made
      }
      tailOf(ss) {
        const ds = ss * Ls.kc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === ds || (this.tailCut = this.tail.subarray(0, ds)), this.tailCut
      }
      hK(ss, ds) {
        const {
          dirtyList: xs,
          isDirty: fs
        } = this;
        for (let Bs = ss; Bs < ds; Bs++) 0 === fs[Bs] && (fs[Bs] = 1, xs.push(Bs))
      }
    }
    var fd = xs(735),
      Jd = xs(45600);
    const Bd = new TextEncoder,
      Gd = new Uint8Array(0),
      Yd = [0, 0, 0];
    class Xd {
      constructor(ss, ds) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ss,
          serverId: ds,
          owes: ss => {
            this.owing.add(ss)
          },
          settled: (ss, ds) => {
            this.owing.delete(ss), ds && this.live.delete(ss)
          }
        }
      }
      create(ss, ds) {
        return xs = ss, fd.n.includes(xs) ? this.add({
          lifeform: qs.l.indexOf(ss)
        }, ds) : null;
        var xs
      }
      createCosmetic(ss, ds) {
        const xs = Jd.COSMETIC_MODEL_KEYS.get(ss);
        return void 0 === xs ? null : this.add({
          attachment: xs
        }, ds)
      }
      add(ss, ds) {
        const xs = new rd(++this.keys, ss, ds, this.host);
        return this.live.add(xs), xs
      }
      disposeAll() {
        for (const ss of [...this.live]) ss.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ss = this.host.cmd();
        for (const ds of this.owing)
          if (!ds.sync(ss)) return
      }
    }
    class rd {
      constructor(ss, ds, xs, fs) {
        this.key = ss, this.source = ds, this.scale = xs, this.host = fs, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Gd, this.perch = null, this.owed = 1, this.UK = !1, this.sync()
      }
      setPose(ss, ds) {
        this.UK || (this.feet[0] = ss[0], this.feet[1] = ss[1], this.feet[2] = ss[2], this.yaw = ds, this.owed |= 2, this.sync())
      }
      setVisible(ss) {
        this.UK || ss === this.visible || (this.visible = ss, this.owed |= 4, this.sync())
      }
      setClip(ss) {
        this.UK || ss === this.clip || (this.clip = ss, this.clipBytes = null === ss ? Gd : Bd.encode(ss), this.owed |= 16, this.sync())
      }
      setPerch(ss) {
        this.UK || (this.perch = ss, this.owed |= 32, this.sync())
      }
      dispose() {
        this.UK || (this.UK = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ss) ? (this.host.settled(this, this.UK), !0) : (this.host.owes(this), !1)
      }
      write(ss) {
        if (!ss) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Ls.Ve)(ss, 0, this.key, this.source.lifeform, this.scale) : (0, Ls.ne)(ss, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: ds,
          perch: xs
        } = this, fs = (2 & ds ? Ls.Oc.Pose : 0) | (4 & ds ? Ls.Oc.Visible : 0) | (16 & ds ? Ls.Oc.Clip : 0) | (32 & ds ? Ls.Oc.Perch : 0);
        if (0 !== fs) {
          var Bs, Gs;
          if (!(0, Ls.Se)(ss, 0, this.key, fs, this.visible ? 1 : 0, xs ? 1 : 0, this.feet, this.yaw, xs ? this.host.serverId(xs.wJ) : 0, null !== (Bs = null === xs || void 0 === xs ? void 0 : xs.offset) && void 0 !== Bs ? Bs : Yd, null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.yaw) && void 0 !== Gs ? Gs : 0, 16 & ds ? this.clipBytes : Gd)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Ls.Pe)(ss, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Ed = xs(44602);

    function qd(ss, ds, xs, fs) {
      return (0, Ed.d)(), (0, Ls.If)(ss, ds, xs, fs)
    }
    var Nd = xs(44353),
      Kd = xs(44615);
    const wd = [0, 0, 0],
      Ld = [0, 0, 0],
      Vd = [0, 0, 0],
      Fd = [0, 0, 0],
      Od = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      pd = [0, 0, 0],
      ud = [0, 0],
      gd = [1, 1, 1],
      ed = 1 / 3;
    const Rd = Kj.c;

    function Sd(ss) {
      const ds = Kj.b[ss],
        xs = ds && Kj.c[ds.mainMultiblock];
      return xs && {
        main: xs,
        x: ds.compX,
        y: ds.compY,
        z: ds.compZ
      }
    }

    function bd(ss) {
      if (null === ss || void 0 === ss) return Ls.Wc;
      const ds = +ss;
      return Number.isInteger(ds) && ds >= -2147483648 && ds <= 2147483647 && String(ds) === String(ss) ? ds : Ls.Wc
    }

    function Wd(ss, ds, xs) {
      return (0, Ls.Pf)(ss, 0, ds, null !== xs && void 0 !== xs ? xs : Number.NaN)
    }
    class cd {
      constructor(ss) {
        this.deps = ss, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Xd((() => this.deps.cmd()), bd), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new ij.c((ss => {
          const ds = this.deps.sendCmd();
          null !== ds && qd(ds, 0, Nd.d.GameCodeMessage, (0, ls.g)((0, Nd.x)(ss)))
        }), (() => this.deps.connectionSuspended()), ij.e), this.poolHost = {
          cmd: () => this.deps.cmd(),
          UK: (ss, ds) => {
            this.livePools.delete(ss), null !== ds && (this.owedFrees.push(ds), this.flushOwed())
          }
        }, this.api = ss.api, this.live = ss.live, this.chunks = ss.chunks, this.items = ss.items, this.tables = ss.tables
      }
      isLocal(ss) {
        return null !== ss && void 0 !== ss && +ss === this.api.localId
      }
      assertLocal(ss, ds) {
        if (!this.isLocal(ss)) throw new Error(`Attempted to ${ds} for a player that is not the local player`)
      }
      JR(ss) {
        const ds = this.api.JR(ss);
        if (!ds) throw new Error(`Entity ${ss} has no replicated position`);
        return ds
      }
      checkValid(ss) {
        return !!this.deps.isSessionLive() && (null === ss || void 0 === ss || this.api.checkValid(ss))
      }
      isAlive(ss) {
        return !1 !== this.api.isAlive(ss)
      }
      getItemStat(ss, ds, xs) {
        return this.isLocal(ss) || null !== ss && "Player" === this.api.getEntityType(ss) ? this.tables.getItemStat(ds, xs) : this.tables.getDefaultItemStat(ds, xs)
      }
      getClientOption(ss, ds) {
        return this.assertLocal(ss, "get a client option"), this.tables.getClientOption(ds)
      }
      openShop(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ss, "open shop"), Ys.k.EE("showShopFromServer", {
          toggle: ds,
          Xf: xs
        }, !0)
      }
      sendMessage(ss, ds, xs) {
        this.assertLocal(ss, "send a message");
        const fs = "string" === typeof ds ? [{
          str: ds,
          style: xs
        }] : ds;
        Ys.k.EE("chat", {
          content: fs
        }, !0)
      }
      getEntityType(ss) {
        return this.api.getEntityType(ss)
      }
      getEntityName(ss) {
        const ds = bd(ss);
        return ds === Ls.Wc ? void 0 : (0, jd.g)(this.api, ds)
      }
      hasEffect(ss, ds) {
        const xs = bd(ss);
        return xs !== Ls.Wc && (0, jd.f)(this.api, xs, ds)
      }
      getMetaInfo(ss) {
        return this.tables.getMetaInfo(ss)
      }
      getPlayerDbId(ss) {
        return this.assertLocal(ss, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ss, ds, xs) {
        if (!this.chunks.dataCleared(ss, ds, xs)) return (0, jd.d)(this.api, ss, ds, xs)
      }
      jV(ss, ds, xs, fs) {
        this.setBlockId(ss, ds, xs, this.tables.getItemId(fs))
      }
      setOtherEntitySetting(ss, ds, xs, fs) {
        if (!this.isLocal(ss)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Ls.gd, xs)) throw new Error(`Unknown other-entity setting ${xs}`);
        const Bs = Ls.gd[xs],
          Gs = bd(ds);
        if (Gs === Ls.Wc || !this.deps.beforeWrite()) return;
        const Ys = (0, ls.g)(fs);
        if (Ys.length > 16384) throw new Error(`The other-entity setting ${xs}'s value is over 16384 bytes`);
        const Xs = this.api.memoryView(Uint8Array, this.api.scratch(), Ys.length, "set_other_entity_setting's value");
        Xs && (Xs.set(Ys), this.api.queries.setOtherEntitySetting(Gs, Bs, Ys.length))
      }
      getPositionView(ss) {
        return this.live.position(+ss)
      }
      readDrawnPosition(ss, ds) {
        return this.api.readDrawnPosition(bd(ss), ds)
      }
      getDrawnHeading(ss) {
        const ds = this.drawnEntity(ss);
        if (!ds) return null;
        if (1 === Ls.tb.headingIsDrawn(ds, 0)) return Ls.tb.heading(ds, 0);
        const xs = this.api.apiView;
        return this.isLocal(ss) && 0 === (Ls.s.playerFlags(xs, 0) & Ls.Cd.FreeCam) ? Ls.s.heading(xs, 0) : null
      }
      getDrawnEyeHeight(ss) {
        const ds = this.drawnEntity(ss),
          xs = ds ? Ls.tb.eyeHeight(ds, 0) : 0;
        return xs > 0 ? xs : null
      }
      isArmourPartWorn(ss, ds) {
        const xs = this.drawnEntity(ss);
        return null !== xs && 0 !== (Ls.tb.armourWorn(xs, 0) & 1 << qs.d.indexOf(ds))
      }
      drawnEntity(ss) {
        const ds = bd(ss);
        return ds === Ls.Wc || this.api.queries.directorEntity(ds) < Ls.tb.BYTES ? null : this.api.scratchData(Ls.tb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ss) {
        const ds = bd(ss);
        return ds !== Ls.Wc && 1 === this.api.queries.entityDrawn(ds)
      }
      getPlayerIds() {
        return Kd.d.ids()
      }
      getPlayerCosmetics(ss) {
        var ds;
        return null !== (ds = (0, Kd.h)(ss)) && void 0 !== ds ? ds : null
      }
      getLocalPlayerMovement() {
        const ss = Ls.s.playerFlags(this.api.apiView, 0);
        return 0 === (ss & Ls.Cd.Replay) && this.api.readDrawnPosition(this.api.localId, Vd) ? {
          onGround: 0 !== (ss & Ls.Cd.OnGround),
          jumpHeld: 0 !== (ss & Ls.Cd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, wj.D)(this.deps.localPhysicsType())
      }
      dBs(ss) {
        return this.isLocal(ss) ? this.items.er() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ss, ds;
        return "Gun" === (null === (ss = this.aliveHeld()) || void 0 === ss || null === (ds = ss.typeObj) || void 0 === ds ? void 0 : ds.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.er()
      }
      isCrosshairShown() {
        var ss, ds;
        const xs = (0, Vj.b)(fs.c.get("crosshairGameView"), fs.c.get("crosshairShownOverride"));
        if (null !== xs) return xs;
        const Bs = null === (ss = this.aliveHeld()) || void 0 === ss ? void 0 : ss.typeObj,
          Gs = "Gun" === (null === Bs || void 0 === Bs ? void 0 : Bs.type),
          Ys = Gs || !0 === (null === Bs || void 0 === Bs ? void 0 : Bs.showsAimingUi),
          Xs = 0 === (Ls.s.playerFlags(this.api.apiView, 0) & Ls.Cd.ZoomFirstPerson),
          rs = null !== (ds = this.tables.getClientOption("gunshotOrigin")) && void 0 !== ds ? ds : null;
        return (0, Vj.i)({
          gun: Gs,
          aimable: Ys
        }, Xs, (0, Fj.c)(), rs)
      }
      setCrosshairShown(ss) {
        fs.c.set({
          crosshairShownOverride: ss
        })
      }
      getInventoryFreeSlotCount(ss) {
        return this.isLocal(ss) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ss) {
        return this.isLocal(ss) ? this.items.selectedSlot : null
      }
      getItemSlot(ss, ds) {
        return this.isLocal(ss) ? this.items.slot(ds) : null
      }
      swapInventorySlots(ss, ds) {
        return this.items.swap(ss, ds)
      }
      isPlayerCrouching(ss) {
        if (this.isLocal(ss)) return 0 !== (Ls.s.playerFlags(this.api.apiView, 0) & Ls.Cd.Crouching);
        const ds = bd(ss);
        return ds !== Ls.Wc && 1 === this.api.queries.entityCrouching(ds)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Ls.s.playerFlags(this.api.apiView, 0) & Ls.Cd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Zfs()
      }
      getActionRay() {
        const ss = this.api.apiView;
        for (let ds = 0; ds < 3; ds++) Od.origin[ds] = Ls.s.Dfs(ss, 0, ds), Od.direction[ds] = Ls.s.actionDir(ss, 0, ds);
        return Od
      }
      canModifyBlockAt(ss, ds, xs) {
        return 1 === this.api.queries.canModify(ss, ds, xs)
      }
      isSolidToPlayerBlockId(ss) {
        return this.tables.isSolidBlockId(ss) && !this.chunks.isWalkThrough(ss)
      }
      blockNameToBlockId(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ss, ds)
      }
      blockIdToBlockName(ss) {
        return this.tables.nameOfId(ss)
      }
      uJs(ss, ds, xs, fs, Bs) {
        return 1 === this.api.queries.terrainBlocked(fs, ss, ds, xs, bd(null !== Bs && void 0 !== Bs ? Bs : null))
      }
      getChunkVersion(ss, ds, xs) {
        return this.chunks.version(ss, ds, xs)
      }
      scanBlocks(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        return this.chunks.scan(ss, ds, xs, fs, Bs, Gs, Ys, Xs)
      }
      readColumnTops(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        this.chunks.columnTops(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ss, ds, xs) {
        return this.chunks.isLoaded(ss, ds, xs)
      }
      getBlockId(ss, ds, xs) {
        return this.chunks.Yr(ss, ds, xs)
      }
      playSound(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ss)) return null;
        const Ys = this.playSoundFrom(ds, xs, Bs, Gs);
        return 1 === fs ? Ys : Ys.rate(fs)
      }
      preloadSounds(ss) {
        var ds, xs;
        null === (ds = (xs = this.deps).preloadSounds) || void 0 === ds || ds.call(xs, ss)
      }
      prepareSoundMuffle(ss) {
        (0, pj.c)(ss)
      }
      playSoundFrom(ss, ds, xs, fs) {
        var Bs, Gs;
        const Ys = this.deps.playSound;
        if (!Ys) return zj.c;
        const Xs = null === xs || void 0 === xs ? void 0 : xs.Us,
          rs = null !== (Bs = null === xs || void 0 === xs ? void 0 : xs.maxHearDist) && void 0 !== Bs ? Bs : Lj.f,
          Es = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.refDistance) && void 0 !== Gs ? Gs : Lj.g;
        let qs = null;
        if (Array.isArray(Xs)) wd[0] = Xs[0], wd[1] = Xs[1], wd[2] = Xs[2], qs = wd;
        else if (void 0 !== Xs && null !== Xs) {
          const ss = bd(Xs);
          if (!this.api.isLocal(ss)) {
            if (!this.api.readPosition(ss, wd)) return zj.c;
            qs = wd
          }
        }
        return Ys(ss, ds, qs, qs && this.ear(), rs, Es, fs)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Ld)) Ld[1] += kj;
        else {
          const ss = this.api.apiView;
          if (0 === Ls.s.viewProj(ss, 0, 3) && 0 === Ls.s.viewProj(ss, 0, 7) && 0 === Ls.s.viewProj(ss, 0, 11)) return null;
          for (let ds = 0; ds < 3; ds++) Ld[ds] = Ls.s.eye(ss, 0, ds)
        }
        return Number.isFinite(Ld[0] + Ld[1] + Ld[2]) ? Ld : null
      }
      setBlockId(ss, ds, xs, fs) {
        if (!Number.isInteger(fs) || fs < 0 || fs > 65535) throw new Error(`Invalid block id ${fs}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ss, ds, xs)) return;
        const Bs = Math.floor(ss),
          Gs = Math.floor(ds),
          Ys = Math.floor(xs),
          Xs = this.predictedCells(Bs, Gs, Ys, fs);
        if (1 === this.api.queries.jV(Bs, Gs, Ys, fs)) {
          for (let ss = 0; ss < Xs.length; ss += 5) this.chunks.setOverlay(Xs[ss], Xs[ss + 1], Xs[ss + 2], Xs[ss + 3], 1 === Xs[ss + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(ss, ds) {
        return this.deps.particles.create(ss, ds)
      }
      playParticleEffect(ss) {
        this.deps.particles.playEffect(ss)
      }
      burstParticlePreset(ss, ds, xs) {
        this.deps.particles.burstPreset(ss, ds, xs)
      }
      createGameMesh(ss, ds, xs) {
        const fs = ++this.meshKeys,
          Bs = this.deps.cmd();
        if (!Bs) return fs;
        const {
          look: Gs,
          colour: Ys
        } = function(ss) {
          switch (ss.kind) {
            case void 0:
            case "flatEmissive":
              return ss.onTop ? {
                look: Ls.Vb.FlatOnTop,
                colour: [...ss.rgb, ss.alpha]
              } : ss.opaque ? {
                look: Ls.Vb.FlatOpaque,
                colour: [...ss.rgb, 1]
              } : {
                look: Ls.Vb.Flat,
                colour: [...ss.rgb, ss.alpha]
              };
            case "chevronPath":
              return {
                look: Ls.Vb.Chevrons, colour: [...(0, Oj.d)(ss.colour), ss.alpha]
              };
            case "furnaceFire":
              return {
                look: Ls.Vb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(ds), Xs = Math.floor(ss.positions.length / 3), rs = function(ss, ds) {
          const xs = Math.floor(ss.positions.length / 3),
            fs = ss.indices.length,
            Bs = xs * (ds ? 5 : 3),
            Gs = new Uint8Array(4 * (Bs + fs)),
            Ys = new DataView(Gs.buffer);
          for (let Es = 0; Es < 3 * xs; Es++) Ys.setFloat32(4 * Es, ss.positions[Es], !0);
          if (ds) {
            var Xs;
            const ds = null !== (Xs = ss.uvs) && void 0 !== Xs ? Xs : [];
            for (let ss = 0; ss < 2 * xs; ss++) {
              var rs;
              Ys.setFloat32(4 * (3 * xs + ss), null !== (rs = ds[ss]) && void 0 !== rs ? rs : 0, !0)
            }
          }
          for (let Es = 0; Es < fs; Es++) Ys.setUint32(4 * (Bs + Es), ss.indices[Es], !0);
          return Gs
        }(ss, (0, Nj.h)(ds));
        return (0, Ls.ze)(Bs, 0, fs, Gs, Ys, xs, Xs, ss.indices.length, rs) && this.liveMeshes.add(fs), fs
      }
      setGameMesh(ss, ds) {
        var xs;
        const fs = this.deps.cmd();
        if (!fs) return;
        let Bs = 0;
        ds.anchor && (Bs |= Ls.Yb.Anchor, pd[0] = ds.anchor[0], pd[1] = ds.anchor[1], pd[2] = ds.anchor[2]), void 0 !== ds.visible && (Bs |= Ls.Yb.Visible), ds.uvOffset && (Bs |= Ls.Yb.UvOffset, ud[0] = ds.uvOffset[0], ud[1] = ds.uvOffset[1]);
        const Gs = null !== (xs = ds.visibility) && void 0 !== xs ? xs : 1;
        void 0 !== ds.visibility && (Bs |= Ls.Yb.Visibility), ds.scale && (Bs |= Ls.Yb.Scale, gd[0] = ds.scale[0], gd[1] = ds.scale[1], gd[2] = ds.scale[2]), 0 !== Bs && (0, Ls.De)(fs, 0, ss, Bs, ds.visible ? 1 : 0, pd, ud, Gs, gd)
      }
      disposeGameMesh(ss) {
        const ds = this.deps.cmd();
        ds && !(0, Ls.Ae)(ds, 0, ss) || this.liveMeshes.delete(ss)
      }
      hasPackModel(ss) {
        var ds, xs, fs;
        return null !== (ds = null === (xs = (fs = this.deps).hasPackModel) || void 0 === xs ? void 0 : xs.call(fs, ss)) && void 0 !== ds && ds
      }
      disposeGameOutput() {
        const ss = ss => {
          try {
            ss()
          } catch (ds) {
            console.error("Error freeing client game output", ds)
          }
        };
        for (const ds of [...this.liveMeshes]) ss((() => {
          this.disposeGameMesh(ds)
        }));
        for (const ds of [...this.livePools]) ss((() => {
          ds.dispose()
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
      createInstancePool(ss, ds) {
        const xs = this.tables.idOf(ss.item);
        if (void 0 === xs) return null;
        const fs = new xd(++this.poolKeys, {
          item: xs,
          scale: ss.scale,
          yaw: ss.yaw
        }, ds, this.poolHost);
        return this.livePools.add(fs), fs
      }
      createMobModel(ss, ds) {
        return this.mobModels.create(ss, ds)
      }
      createCosmeticModel(ss, ds) {
        return this.mobModels.createCosmetic(ss, ds)
      }
      setRouteChevrons(ss) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ss || 0 === ss.cells.length) return;
        const ds = `${ss.colour} ${ss.alpha}`;
        ds !== this.routeLook && (this.routeLook = ds, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ss) {
          const [ds, xs, fs] = ss[0].pos, Bs = [], Gs = [], Ys = [];
          return ss.forEach(((ss, Xs) => {
            let {
              pos: rs,
              way: [Es, qs]
            } = ss;
            const Ns = rs[0] - ds + .5,
              Ks = rs[1] - xs + .04,
              ws = rs[2] - fs + .5,
              [Ls, Vs] = [.35 * -qs, .35 * Es],
              [Fs, is] = [Xs * ed, (Xs + 1) * ed],
              Os = Bs.length / 3;
            Bs.push(Ns - .5 * Es + Ls, Ks, ws - .5 * qs + Vs), Bs.push(Ns - .5 * Es - Ls, Ks, ws - .5 * qs - Vs), Bs.push(Ns + .5 * Es + Ls, Ks, ws + .5 * qs + Vs), Bs.push(Ns + .5 * Es - Ls, Ks, ws + .5 * qs - Vs), Gs.push(0, Fs, 1, Fs, 0, is, 1, is), Ys.push(Os, Os + 1, Os + 2, Os + 1, Os + 3, Os + 2)
          })), {
            positions: Bs,
            uvs: Gs,
            indices: Ys
          }
        }(ss.cells), {
          kind: "chevronPath",
          colour: ss.colour,
          alpha: ss.alpha
        }, ss.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ss) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ss, 250) / 1e3 * 1.2 * ed) % 1, this.setRouteSlide())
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
        const ds = this.deps.cmd();
        if (!ds) return ss.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let xs = 0;
        for (; xs < ss.length && (0, Ls.Ke)(ds, 0, ss[xs]);) xs++;
        ss.splice(0, xs);
        const fs = this.pendingStyle;
        if (void 0 !== fs) {
          (fs ? (0, Ls.Qf)(ds, 0, fs.width, fs.alpha, 1, fs.endAtSolidFace ? 1 : 0) : (0, Ls.Qf)(ds, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Bs = this.pendingFar;
        void 0 !== Bs && (0, Ls.Of)(ds, 0, null !== Bs && void 0 !== Bs ? Bs : 0, null === Bs ? 1 : 0) && (this.pendingFar = void 0);
        const Gs = this.pendingTurn;
        void 0 !== Gs && (0, Ls.je)(ds, 0, Gs.direction, Gs.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(ss, ds) {
        const xs = this.deps.cmd(),
          fs = bd(ss);
        xs && fs !== Ls.Wc && (0, Ls.Wf)(xs, 0, fs, ds)
      }
      setFacingTolerance(ss, ds) {
        const xs = this.deps.cmd(),
          fs = bd(ss);
        xs && fs !== Ls.Wc && Wd(xs, fs, ds)
      }
      forEachEntity(ss) {
        const {
          api: ds
        } = this;
        for (let xs = 0; xs < ds.idStr.length; xs++) {
          const fs = ds.idStr[xs];
          null === fs || gs(ds.kinds[xs]) || ss(fs)
        }
      }
      getEntityInfo(ss) {
        return this.deps.entityInfo.get(ss)
      }
      isEntityInteractable(ss) {
        const ds = bd(ss);
        return ds !== Ls.Wc && 1 === this.api.queries.entityInteractable(ds)
      }
      isLocalPlayer(ss) {
        return this.isLocal(ss)
      }
      getLineOwner(ss) {
        var ds;
        const xs = null === (ds = this.deps.entityInfo.get(ss)) || void 0 === ds ? void 0 : ds.meshOpts;
        if (!xs) return null;
        try {
          const {
            lineToEId: ss
          } = JSON.parse(xs);
          return null !== ss && void 0 !== ss ? ss : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ss = this.api.apiView;
        return Fd[0] = Ls.s.eye(ss, 0, 0), Fd[1] = Ls.s.eye(ss, 0, 1), Fd[2] = Ls.s.eye(ss, 0, 2), Fd
      }
      getCameraFar() {
        return Ls.s.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ss) {
        null !== ss && (this.farSet = !0), this.pendingFar = ss, this.flushOwed()
      }
      turnCamera(ss, ds) {
        this.writeTurn({
          direction: [ss[0], ss[1], ss[2]],
          ms: ds
        })
      }
      writeTurn(ss) {
        const ds = this.deps.cmd();
        this.pendingTurn = ds && !(0, Ls.je)(ds, 0, ss.direction, ss.ms) ? ss : void 0
      }
      clearPickupDelay(ss) {
        const ds = this.deps.cmd(),
          xs = bd(ss);
        ds && xs !== Ls.Wc && (0, Ls.le)(ds, 0, xs)
      }
      sendChat(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const xs = this.deps.sendCmd();
        return null !== xs && qd(xs, 0, Nd.d.Chat, (0, ls.g)((0, Nd.n)({
          XX: ss,
          rX: ds
        })))
      }
      sendMessageToServer(ss, ds) {
        this.gameMessages.push(ss, ds)
      }
      predictedCells(ss, ds, xs, fs) {
        const Bs = this.chunks,
          Gs = [],
          Ys = (ss, ds, xs, fs, Bs) => {
            Gs.push(ss, ds, xs, fs, this.tables.blockRootId(Bs) === this.tables.blockRootId(fs) ? 0 : 1)
          },
          Xs = Bs.Yr(ss, ds, xs),
          rs = Sd(Xs);
        if (rs) {
          const [fs, Gs, Es] = [ss - rs.x, ds - rs.y, xs - rs.z], qs = Rd[Bs.Yr(fs, Gs, Es)], Ns = null === qs || void 0 === qs ? void 0 : qs.positions.some((ss => ss.id === Xs && ss.x === rs.x && ss.y === rs.y && ss.z === rs.z));
          for (const ss of (Ns && qs ? qs : rs.main).positions) Bs.Yr(fs + ss.x, Gs + ss.y, Es + ss.z) === ss.id && Ys(fs + ss.x, Gs + ss.y, Es + ss.z, 0, ss.id)
        }
        const Es = Sd(fs);
        if (Es)
          for (const Ns of Es.main.positions) {
            const [fs, Gs, Xs] = [ss + Ns.x - Es.x, ds + Ns.y - Es.y, xs + Ns.z - Es.z];
            Ys(fs, Gs, Xs, Ns.id, Bs.Yr(fs, Gs, Xs))
          } else Ys(ss, ds, xs, fs, Xs);
        const qs = this.tables;
        if ((0 !== qs.attachedTopOf(Xs) || 0 !== qs.attachedTopOf(fs)) && Bs.isLoaded(ss, ds + 1, xs)) {
          let rs = Bs.Yr(ss, ds + 1, xs);
          for (let fs = 0; fs < Gs.length; fs += 5) Gs[fs] === ss && Gs[fs + 1] === ds + 1 && Gs[fs + 2] === xs && (rs = Gs[fs + 3]);
          const Es = this.attachedTopWrite(Xs, fs, rs);
          void 0 !== Es && Ys(ss, ds + 1, xs, Es, rs)
        }
        return Gs
      }
      attachedTopWrite(ss, ds, xs) {
        const fs = this.tables,
          Bs = fs.attachedTopOf(ss),
          Gs = fs.attachedTopOf(ds),
          Ys = 0 !== Bs && 0 !== xs && fs.blockRootId(xs) === fs.blockRootId(Bs);
        return 0 !== Bs && 0 !== Gs && fs.blockRootId(ss) === fs.blockRootId(ds) ? Ys && xs !== Gs ? Gs : void 0 : 0 === Gs || !Ys && 0 !== xs ? Ys ? 0 : void 0 : Gs
      }
    }
    const Hd = Ls.fc + Ls.gc * Ls.nc.BYTES,
      vd = 2147483647,
      Ud = new TextDecoder,
      Td = new TextEncoder,
      yd = Object.freeze({
        cr: 0,
        Sr: null,
        amountAddedToSlot: 0
      }),
      Zd = new Proxy({}, {
        get: () => () => Ls.dd
      });

    function Cd(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 65535
    }

    function Ad(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }
    class zd {
      constructor(ss) {
        this.deps = ss, this.gf = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Ls.gc), this.ids = new Uint16Array(Ls.gc), this.amounts = new Uint16Array(Ls.gc), this.attrRead = new Float64Array(Ls.gc).fill(-1), this.stale = new Uint16Array(Ls.gc), this.staleVersion = new Uint32Array(Ls.gc), this.instances = new Uint32Array(Ls.gc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var ds;
        return Number.isInteger(ss) && ss >= 0 && ss < this.len && 0 !== this.ids[ss] && null !== (ds = this.facades[ss]) && void 0 !== ds ? ds : null
      }
      er() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ss = [];
        for (let ds = 0; ds < Math.min(Ls.od, this.len); ds++) ss.push(this.slot(ds));
        return ss
      }
      freeSlots() {
        let ss = 0;
        for (let ds = 0; ds < Math.min(Ls.od - Ls.f, this.len); ds++) 0 === this.ids[ds] && ss++;
        return ss
      }
      amountOf(ss) {
        let ds = 0;
        for (let fs = 0; fs < Math.min(Ls.od, this.len); fs++) {
          const Bs = this.slot(fs);
          var xs;
          if ((null === Bs || void 0 === Bs ? void 0 : Bs.name) === ss) ds += null !== (xs = Bs.amount) && void 0 !== xs ? xs : 1
        }
        return ds
      }
      instance(ss) {
        var ds;
        return null !== (ds = this.instances[ss]) && void 0 !== ds ? ds : 0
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
          for (const xs of [...this.listeners]) try {
            xs()
          } catch (ds) {
            ss(ds)
          }
        }
      }
      chestOpened(ss, ds, xs) {
        this.gf[0] = ss, this.gf[1] = ds, this.gf[2] = xs, this.version++
      }
      refresh() {
        const ss = this.deps.api.apiView,
          ds = Ls.s.inventoryViewPtr(ss, 0),
          xs = Ls.s.inventoryVersion(ss, 0),
          fs = Ls.s.selectedSlot(ss, 0);
        fs !== this.selected && (this.selected = fs, this.version++);
        const Bs = Ls.s.slotIcon(ss, 0);
        if (Bs !== this.slotIconId && (this.slotIconId = Bs, this.iconChanged = !0), ds === this.viewPtr && xs === this.viewVersion) return;
        this.viewPtr = ds, this.viewVersion = xs;
        const Gs = this.deps.api.memoryData(ds, Hd, 4, "the inventory view"),
          Ys = Gs ? Math.min(Gs.getUint32(0, !0), Ls.gc) : 0;
        Ys !== this.len && (this.len = Ys, this.version++);
        let Xs = 0;
        for (let rs = 0; rs < Ls.gc; rs++) {
          const ss = Ls.fc + rs * Ls.nc.BYTES,
            ds = null !== Gs && rs < Ys ? Ls.nc.item(Gs, ss) : 0;
          if (0 === ds || null === Gs) {
            0 !== this.ids[rs] && (this.ids[rs] = 0, this.attrRead[rs] = -1, this.instances[rs]++, this.version++);
            continue
          }
          const xs = Ls.nc.amount(Gs, ss),
            fs = Ls.nc.attrVersion(Gs, ss);
          ds === this.ids[rs] && xs === this.amounts[rs] || this.fill(rs, ds, xs), fs !== this.attrRead[rs] && (this.stale[Xs] = rs, this.staleVersion[Xs] = fs, Xs++)
        }
        Xs > 0 && this.fetchAttributes(Xs)
      }
      fill(ss, ds, xs) {
        const {
          tables: fs
        } = this.deps, Bs = ds !== this.ids[ss];
        let Gs = this.facades[ss];
        Gs || (Gs = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ss] = Gs), Bs && (Gs.name = fs.nameOfId(ds), Gs.typeObj = fs.itemType(ds), Gs.attributes = {
          customAttributes: {}
        }, this.attrRead[ss] = -1, this.instances[ss]++), Gs.amount = 0 === xs ? null : xs, this.ids[ss] = ds, this.amounts[ss] = xs, this.version++
      }
      fetchAttributes(ss) {
        const {
          api: ds,
          onError: xs
        } = this.deps, fs = ds.memoryView(Uint16Array, ds.scratch(), ss, "item_attributes_batch's slots");
        if (!fs) return void this.markRead(ss);
        fs.set(this.stale.subarray(0, ss));
        const Bs = ds.queries.itemAttributesBatch(ss),
          Gs = 4294967295 === Bs ? null : ds.memoryData(ds.scratch(), Bs, 4, "item_attributes_batch's answer");
        if (!Gs) return void this.markRead(ss);
        const Ys = new Uint8Array(Gs.buffer, Gs.byteOffset, Bs);
        for (let rs = 0; rs + 8 <= Bs;) {
          const ss = Gs.getUint16(rs, !0),
            ds = Gs.getUint32(rs + 4, !0),
            fs = Ys.subarray(rs + 8, rs + 8 + ds);
          rs += 8 + (0, Ks.Fe)(ds);
          const Bs = this.facades[ss];
          if (Bs && 0 !== this.ids[ss] && 0 !== ds) {
            try {
              Bs.attributes = JSON.parse(Ud.decode(fs))
            } catch (Xs) {
              xs(Xs)
            }
            this.version++
          }
        }
        this.markRead(ss)
      }
      markRead(ss) {
        for (let ds = 0; ds < ss; ds++) this.attrRead[this.stale[ds]] = this.staleVersion[ds]
      }
      swap(ss, ds) {
        return Cd(ss) && Cd(ds) && this.settle(this.queries().invSwap(ss, ds))
      }
      move(ss, ds, xs) {
        return Cd(ss) && Cd(ds) && Ad(xs) && this.settle(this.queries().invMove(ss, ds, xs))
      }
      quickMove(ss, ds, xs, fs) {
        var Bs, Gs;
        if (!Cd(ss) || !Cd(ds) || !Cd(xs) || null !== fs && !Ad(fs)) return null;
        const Ys = this.queries().invQuickMove(ss, ds, xs, null === fs ? -1 : Math.min(fs, vd)),
          Xs = Ys === Ls.dd ? Ls.Jb : null !== (Bs = null === (Gs = this.extras()) || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== Bs ? Bs : Ls.Jb;
        return this.settle(Ys), Xs === Ls.Jb ? null : Xs
      }
      remove(ss, ds, xs) {
        return Cd(ss) && Ad(ds) && this.settle(this.queries().invRemove(ss, ds, xs ? 1 : 0))
      }
      selectSlot(ss) {
        return Cd(ss) && this.settle(this.queries().selectSlot(ss))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ss, ds, xs) {
        if (!Cd(ss) || !Number.isInteger(ds)) return !1;
        const [fs, Bs, Gs] = xs;
        return this.settle(this.queries().invEnchant(ss, ds, Math.floor(fs), Math.floor(Bs), Math.floor(Gs)))
      }
      craft(ss, ds, xs) {
        let fs;
        try {
          fs = this.deps.tables.getItemId(ss)
        } catch {
          return yd
        }
        if (!Cd(ds) || null !== xs && (Number.isNaN(xs) || xs < 0)) return yd;
        const Bs = null === xs || xs > vd ? -1 : Math.floor(xs),
          Gs = this.queries().craft(fs, ds, Bs);
        let Ys = yd;
        const Xs = Gs === Ls.dd ? null : this.extras();
        if (Xs) {
          const [ss, ds, xs] = Xs;
          Ys = {
            cr: ss,
            Sr: ds === Ls.Jb ? null : ds,
            amountAddedToSlot: xs
          }
        }
        return this.settle(Gs), Ys
      }
      salvage(ss, ds, xs) {
        let fs;
        try {
          fs = this.deps.tables.getItemId(ds)
        } catch {
          return !1
        }
        return Cd(ss) && Number.isInteger(xs) && this.settle(this.queries().salvage(ss, fs, Math.max(Math.min(xs, vd), -vd)))
      }
      craftingView(ss, ds, xs) {
        var fs;
        if (this.stopped) return null;
        const {
          api: Bs,
          onError: Gs
        } = this.deps, Ys = ss ? Td.encode(ss) : null;
        if (null !== Ys) {
          if (Ys.length > 1024) return Gs(new Error(`The crafting station ${ss}'s name is over 1024 bytes`)), null;
          const ds = Bs.memoryView(Uint8Array, Bs.scratch(), Ys.length, "crafting_view's station");
          if (!ds) return null;
          ds.set(Ys)
        }
        const Xs = Cd(ds) && Cd(xs),
          rs = Bs.queries.craftingView(null !== (fs = null === Ys || void 0 === Ys ? void 0 : Ys.length) && void 0 !== fs ? fs : 0, Xs ? ds : 0, Xs ? xs : 0);
        return rs < Ls.kb.BYTES ? (Bs.reportCorruption(`crafting_view's answer of ${rs} bytes`), null) : Bs.memoryData(Bs.scratch(), rs, 1, "crafting_view's answer")
      }
      queries() {
        var ss, ds;
        return !1 === (null === (ss = (ds = this.deps).beforeOp) || void 0 === ss ? void 0 : ss.call(ds)) ? (this.stopped = !0, Zd) : this.deps.api.queries
      }
      extras() {
        const {
          api: ss
        } = this.deps;
        return ss.memoryView(Uint32Array, ss.scratch(), 3, "a sync query's extra words")
      }
      settle(ss) {
        if (ss === Ls.cd)(0, Ed.d)();
        else if (ss !== Ls.dd) {
          const ds = this.deps.cmd();
          ds && function(ss, ds, xs) {
            return (0, Ed.d)(), (0, Ls.cg)(ss, ds, xs)
          }(ds, 0, ss) || this.deps.onError(new Error(`Sync op ${ss}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ss !== Ls.dd
      }
    }
    const ld = 1 / .6,
      od = [0, 1, 0],
      md = [0, 0, 0],
      Id = new Uint8Array(0),
      Qd = 1.2 * uj.e.uV,
      kd = new TextEncoder,
      Pd = [0, 0, 0],
      nd = [0, 0, 0],
      Md = new Map;

    function td(ss) {
      let ds = Md.get(ss);
      return ds || (Md.size >= 64 && Md.clear(), ds = kd.encode(`{"emitRate":${ss}}`), Md.set(ss, ds)), ds
    }

    function hd(ss) {
      return Number.isFinite(ss) && ss > 0 ? ss : 0
    }

    function Dd(ss, ds) {
      for (let xs = 0; xs < 3; xs++) {
        const fs = Math.abs(ds[xs]);
        Pd[xs] = ss[xs] - fs, nd[xs] = 2 * fs
      }
      return Number.isFinite(Pd[0] + Pd[1] + Pd[2] + nd[0] + nd[1] + nd[2])
    }

    function sx(ss, ds) {
      return "pos1" === ss || "pos2" === ss ? void 0 : ds
    }

    function jx(ss, ds, xs) {
      return ss.length > Ls.yd.MaxOpts ? (xs(new Error(`${ds}'s particle opts are over ${Ls.yd.MaxOpts} bytes of JSON`)), null) : ss
    }
    const dx = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class xx {
      constructor(ss) {
        this.deps = ss, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ss, ds) {
        var xs;
        const fs = this.sink(),
          Bs = null !== (xs = ds.half) && void 0 !== xs ? xs : md;
        if (!fs || this.live >= Ls.yd.MaxLiveKeys || this.nextKey > Ls.yd.MaxKey || !Dd(ds.pos, Bs)) return dx;
        const Gs = this.nextKey,
          Ys = jx(function(ss) {
            var ds, xs, fs;
            const Bs = JSON.stringify({
              texture: "string" === typeof ss.texture ? ss.texture : "smokePuff",
              capacity: ss.capacity,
              minLifeTime: ss.minLifeTime,
              maxLifeTime: ss.maxLifeTime,
              minSize: ss.minSize,
              maxSize: ss.maxSize,
              minEmitPower: ss.minEmitPower,
              maxEmitPower: ss.maxEmitPower,
              emitRate: hd(ss.emitRate),
              gravity: null !== (ds = ss.gravity) && void 0 !== ds ? ds : md,
              dir1: null !== (xs = ss.dir1) && void 0 !== xs ? xs : od,
              dir2: null !== (fs = ss.dir2) && void 0 !== fs ? fs : od,
              colorGradients: ss.colorGradients,
              blendMode: ss.blendMode
            });
            return kd.encode(Bs)
          }(ss), "createParticles", this.deps.onError);
        return Ys && (0, Ls.gf)(fs, 0, Gs, 0, Ls.yd.PresetNone, 0, Pd, nd, Ys) ? (this.nextKey++, this.live++, this.started = !0, new fx(this, this.session, Gs, ss, Bs)) : dx
      }
      playEffect(ss) {
        const ds = this.sink(),
          {
            pos1: xs,
            pos2: fs
          } = ss;
        if (!ds || !xs || !fs) return;
        for (let Gs = 0; Gs < 3; Gs++) Pd[Gs] = Math.min(xs[Gs], fs[Gs]), nd[Gs] = Math.abs(fs[Gs] - xs[Gs]);
        if (!Number.isFinite(Pd[0] + Pd[1] + Pd[2] + nd[0] + nd[1] + nd[2])) return;
        const Bs = jx(kd.encode(JSON.stringify(ss, sx)), "playParticleEffect", this.deps.onError);
        Bs && (0, Ls.af)(ds, 0, 0, Ls.yd.PresetNone, Ls.yd.HasBox, 0, Pd, nd, Bs)
      }
      burstPreset(ss, ds, xs) {
        const fs = this.sink(),
          Bs = Math.min(Math.floor(xs), Ls.yd.MaxBurst);
        if (!fs || !Object.hasOwn(Ls.Zb, ss) || !(Bs > 0)) return;
        const Gs = Qd;
        for (let Ys = 0; Ys < 3; Ys++) Pd[Ys] = ds[Ys] - Gs / 2, nd[Ys] = Gs;
        Number.isFinite(Pd[0] + Pd[1] + Pd[2]) && (0, Ls.af)(fs, 0, 0, Ls.Zb[ss], Ls.yd.HasBox, Bs, Pd, nd, Id)
      }
      sessionEnded() {
        this.session++;
        const ss = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ss || (0, Ls.if)(ss, 0)
      }
      sinkFor(ss) {
        return ss === this.session ? this.deps.cmd() : null
      }
      stop(ss, ds) {
        const xs = this.sinkFor(ss);
        xs && (0, Ls.kf)(xs, 0, ds) && this.live--
      }
    }
    class fx {
      constructor(ss, ds, xs, fs, Bs) {
        this.owner = ss, this.session = ds, this.key = xs, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Bs[0]), Math.abs(Bs[1]), Math.abs(Bs[2])], this.rate = hd(fs.emitRate), this.emitted = this.rate > 0;
        const Gs = fs.maxLifeTime * ld * 1e3 + 250;
        this.stopDelayMs = Gs >= 0 ? Math.min(Gs, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ss, ds) {
        const xs = this.sink();
        if (xs) {
          if (ds)
            for (let ss = 0; ss < 3; ss++) this.half[ss] = Math.abs(ds[ss]);
          Dd(ss, this.half) && (0, Ls.mf)(xs, 0, this.key, Ls.yd.HasBox, Pd, nd, Id)
        }
      }
      setEmitRate(ss) {
        const ds = this.sink(),
          xs = hd(ss);
        ds && xs !== this.rate && (0, Ls.mf)(ds, 0, this.key, 0, md, md, td(xs)) && (this.rate = xs, this.emitted ||= xs > 0)
      }
      emit(ss) {
        const ds = this.sink(),
          xs = Math.min(Math.floor(ss), Ls.yd.MaxBurst);
        ds && xs > 0 && (0, Ls.af)(ds, 0, this.key, Ls.yd.PresetNone, 0, xs, md, md, Id) && (this.emitted = !0)
      }
      emitPoints(ss, ds, xs) {
        const fs = this.sink(),
          Bs = Math.min(Math.floor(xs), Ls.yd.MaxPoints, Math.floor(ds.length / 4));
        if (!fs || !(Bs > 0) || !Number.isFinite(ss[0] + ss[1] + ss[2])) return;
        const Gs = new Uint8Array(ds.buffer, ds.byteOffset, Bs * Ls.yd.PointBytes);
        (0, Ls.cf)(fs, 0, this.key, Bs, ss, Gs) && (this.emitted = !0)
      }
      setDirections(ss, ds) {
        const xs = this.sink();
        if (!xs || !Number.isFinite(ss[0] + ss[1] + ss[2] + ds[0] + ds[1] + ds[2])) return;
        const fs = kd.encode(JSON.stringify({
          dir1: [ss[0], ss[1], ss[2]],
          dir2: [ds[0], ds[1], ds[2]]
        }));
        (0, Ls.mf)(xs, 0, this.key, 0, md, md, fs)
      }
      stop() {
        const ss = this.sink();
        this.stopped = !0, ss && (this.emitted ? (this.rate > 0 && (0, Ls.mf)(ss, 0, this.key, 0, md, md, td(0)), setTimeout((() => {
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
    const Jx = fd.o,
      Bx = new TextDecoder;

    function Gx(ss, ds) {
      const {
        serverIds: xs,
        kinds: fs
      } = ss;
      let Bs = 0;
      for (let Gs = 0; Gs < xs.length; Gs++) {
        const ss = xs[Gs];
        if (ss !== Ls.Wc && !gs(fs[Gs])) {
          if (Bs === ds.length) {
            const ss = new Int32Array(Math.max(64, 2 * Bs));
            ss.set(ds), ds = ss
          }
          ds[Bs++] = ss
        }
      }
      return {
        ids: ds,
        count: Bs
      }
    }

    function Yx(ss, ds) {
      return ss.length >= ds ? ss : new Int32Array(Math.max(ds, 2 * ss.length))
    }

    function Xx(ss, ds, xs, fs) {
      for (let Bs = 0; Bs < xs; Bs += 4096) {
        const Gs = Math.min(4096, xs - Bs),
          Ys = ss.memoryView(Int32Array, ss.scratch(), Gs, "entity_info_batch's ids");
        if (!Ys) return !1;
        Ys.set(ds.subarray(Bs, Bs + Gs));
        const Xs = ss.queries.entityInfoBatch(Gs),
          rs = 4294967295 === Xs ? null : ss.memoryData(ss.scratch(), Xs, 4, "entity_info_batch's records");
        if (!rs) return !1;
        for (let ss = 0; ss + Ls.Pb.BYTES <= Xs;) {
          const ds = Ls.Pb.len(rs, ss);
          fs(Ls.Pb.serverId(rs, ss), rx(rs, ss, ds)), ss += Ls.Pb.BYTES + (0, Ks.Fe)(ds)
        }
      }
      return !0
    }

    function rx(ss, ds, xs) {
      var fs, Bs, Gs;
      const Ys = Ls.Pb.kind(ss, ds),
        Xs = 0 === Ys ? null : es(Ys);
      if (null === Xs) return null;
      const rs = Ls.Pb.variation(ss, ds),
        Es = Ls.Pb.pose(ss, ds),
        qs = Ls.Pb.meta(ss, ds),
        Ns = Ls.Pb.mesh(ss, ds),
        Ks = 0 !== (Ls.Pb.flags(ss, ds) & Ls.Lb.HasOpts),
        ws = Jx[Xs];
      return Object.freeze({
        type: Xs,
        variation: rs === Ls.$c ? void 0 : null !== (fs = null !== (Bs = null === ws || void 0 === ws ? void 0 : ws[rs]) && void 0 !== Bs ? Bs : null === ws || void 0 === ws ? void 0 : ws[0]) && void 0 !== fs ? fs : "default",
        pose: Es === Ls.ec ? void 0 : null !== (Gs = Ls.Cb[Es]) && void 0 !== Gs ? Gs : Ls.Cb[0],
        metaInfo: qs === Ls.ec ? void 0 : Ls.Mc[qs],
        meshKind: Ns === Ls.ec ? void 0 : Ls.Kc[Ns],
        meshOpts: Ks ? Bx.decode(new Uint8Array(ss.buffer, ss.byteOffset + ds + Ls.Pb.BYTES, xs)) : void 0
      })
    }
    const Ex = 1,
      qx = 2;
    class Nx {
      constructor(ss) {
        this.deps = ss, this.wanted = 0, this.er = !1, this.refused = !1
      }
      get on() {
        return this.er
      }
      want(ss, ds) {
        this.wanted = ds ? this.wanted | ss : this.wanted & ~ss;
        const xs = 0 !== this.wanted;
        if (xs === this.er) return;
        const fs = this.deps.cmd();
        null !== fs ? (0, Ls.fg)(fs, 0, xs ? 1 : 0) ? (this.er = xs, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.er = !1
      }
    }
    class Kx {
      constructor(ss) {
        this.deps = ss, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ss) {
        var ds;
        return this.complete || this.fill(), null !== (ds = this.entries.get("string" === typeof ss ? ss : String(ss))) && void 0 !== ds ? ds : null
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
            api: ds
          } = this.deps;
          let xs = 0;
          const fs = this.ids = Yx(this.ids, ss);
          for (let Bs = 0; Bs < ss; Bs++) {
            const ss = this.pending[Bs],
              Gs = ds.indexById.get(ss);
            void 0 === Gs || gs(ds.kinds[Gs]) ? this.entries.delete(String(ss)) : fs[xs++] = ss
          }
          xs > 0 && !this.batch(fs, xs) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Ex, !1)
      }
      fill() {
        const {
          api: ss
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ss
          } = this.deps, ds = ss.on;
          ss.want(Ex, !0), !ds && ss.on && (this.refill = this.midFrame)
        }
        const {
          ids: ds,
          count: xs
        } = Gx(ss, this.ids);
        this.ids = ds, xs > 0 && !this.batch(ds, xs) && (this.refill = !0)
      }
      batch(ss, ds) {
        return Xx(this.deps.api, ss, ds, ((ss, ds) => {
          null === ds ? this.entries.delete(String(ss)) : this.entries.set(String(ss), ds)
        }))
      }
    }
    var wx = xs(6612);

    function Lx(ss) {
      if ("message" !== ss.type || ss.XX !== wx.dc.NewClientOptions || ss.payloadKind !== Ks.pc.Msgpack) return null;
      const ds = (0, ls.c)(ss.payload);
      if (null === ds || "object" !== typeof ds || Array.isArray(ds)) throw new Error("NewClientOptions whose body isn't an object of options");
      return ds
    }
    var Vx = xs(776),
      Fx = xs(39857);

    function ix(ss, ds, xs, fs, Bs, Gs, Xs) {
      var rs, Es, qs;
      switch (ss) {
        case Ls.Yd.ToggleMenu: {
          const ss = Ls.K[ds];
          Ys.k.EE("toggleMenu", void 0 === ss ? "inventory" : `inventory|${ss}`);
          break
        }
        case Ls.Yd.EditBoard:
          Ys.k.EE("EditBoard", {
            pos: 0 === ds ? null : xs
          });
          break;
        case Ls.Yd.EditCodeBlock:
        case Ls.Yd.ViewCodeBlock:
          Ys.k.EE("EditCodeBlock", {
            pos: xs,
            canChangePos: ss === Ls.Yd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Ls.Yd.EditCustomLobbyBlock:
          Ys.k.EE("EditCustomLobbyBlock", {
            pos: xs
          });
          break;
        case Ls.Yd.OpenIronChest:
          Ys.k.EE("OpenIronChest", {
            pos: xs
          });
          break;
        case Ls.Yd.EditNameTag:
          Ys.k.EE("EditNameTag", null !== (rs = null === (Es = Bs.er()) || void 0 === Es || null === (qs = Es.attributes.customAttributes) || void 0 === qs ? void 0 : qs.text) && void 0 !== rs ? rs : "");
          break;
        case Ls.Yd.EditBook: {
          var Ns, Ks, Vs;
          const ss = null === (Ns = Bs.er()) || void 0 === Ns ? void 0 : Ns.attributes;
          Ys.k.EE("EditBook", {
            pages: (0, Vx.Q)(null === ss || void 0 === ss || null === (Ks = ss.customAttributes) || void 0 === Ks ? void 0 : Ks.pages),
            title: null !== (Vs = null === ss || void 0 === ss ? void 0 : ss.customDisplayName) && void 0 !== Vs ? Vs : "Title",
            isPublished: !(null === ss || void 0 === ss || !ss.customDescription)
          });
          break
        }
        case Ls.Yd.CantChangeBlock:
          ! function(ss, ds) {
            const xs = ds.getClientOption("cantChangeError"),
              fs = ds.getClientOption(ss ? "cantBuildError" : "cantBreakError"),
              Bs = ss ? xs : fs;
            (ds.getClientOption("canChange") || Bs || "You cannot modify this block" !== xs) && Ys.k.EE("showBottomMessage", {
              message: fs || xs,
              type: "Error"
            })
          }(1 === ds, Gs);
          break;
        case Ls.Yd.MiddleBarStart:
          Ys.k.EE("middleScreenBarInitiate", {
            duration: fs,
            hd: 1 === xs[0],
            horizBarRemOffset: ds
          });
          break;
        case Ls.Yd.MiddleBarStop:
          Ys.k.EE("middleScreenBarRemove");
          break;
        case Ls.Yd.Hitmarker:
          Ys.k.EE("localGunHitmarker", {
            ss: 1 === ds
          });
          break;
        case Ls.Yd.ShotsLeft:
          Ys.k.EE("localPlayerNewShotsLeft", fs);
          break;
        case Ls.Yd.AimingOverlay:
          Ys.k.EE("aimingOverlay", 3 === (3 & ds) ? "sniper" : "none");
          break;
        case Ls.Yd.BottomMessage:
          Ys.k.EE("showBottomMessage", JSON.parse(Xs()));
          break;
        case Ls.Yd.Crosshair:
          Bs.inaccuracy = (0, os.c)(fs), (0, Fx.c)().crosshairAccuracy(Bs.inaccuracy);
          break;
        case Ls.Yd.ChargeStage:
          break;
        case Ls.Yd.EmoteWheelClose:
          Ys.k.EE("requestEmoteWheelClose");
          break;
        case Ls.Yd.BlockMined:
          Ys.k.EE("localBlockMined");
          break;
        default:
          throw new ws.c(`UiEvent of no kind: what ${ss}`)
      }
    }
    var Ox = xs(41246),
      px = xs(36673),
      ux = xs(2407),
      gx = xs(39952),
      ex = xs(36692),
      Rx = xs(6592);
    const Sx = 10,
      bx = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      Wx = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      cx = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Hx(ss, ds) {
      let xs, fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Gs = () => (xs = (0, ux.v)(xs, ds()), xs);
      return {
        current: Gs,
        watch(ds) {
          const xs = () => {
              ds(Gs())
            },
            Ys = [ss.watch(xs)];
          return null !== fs && Ys.push((0, ux.x)((ss => {
            ss.some(fs) && xs()
          }))), null !== Bs && Ys.push(Bs(xs)), () => {
            for (const ss of Ys) ss()
          }
        }
      }
    }

    function vx(ss) {
      return ss && {
        name: ss.name,
        amount: ss.amount,
        attributes: ss.attributes
      }
    }
    const Ux = new WeakMap;

    function Tx(ss) {
      let ds = Ux.get(ss);
      return void 0 === ds && (ds = (0, ex.creativeItemIds)().map((ds => ({
        name: ss.nameOfId(ds),
        amount: ss.isStackableId(ds) ? 1 : null,
        attributes: (0, Ox.d)("Gun" === (0, ex.itemTypeOf)(ds) ? {
          type: "Gun",
          clipSize: (0, ex.clipSizeOf)(ds)
        } : void 0)
      }))), Ux.set(ss, ds)), ds
    }

    function yx(ss, ds, xs, fs) {
      const Bs = ds => (ss.flush(fs), ds),
        Gs = xs => {
          var fs, Bs, Gs, Ys, Xs, rs, Es;
          const qs = ss.slot(xs);
          if (!qs) return null;
          const {
            rootName: Ns,
            metaStr: Ks
          } = ds.getMetaInfo(qs.name);
          return {
            name: qs.name,
            amount: qs.amount,
            attributes: qs.attributes,
            instance: ss.instance(xs),
            displayName: null !== (fs = qs.attributes.customDisplayName) && void 0 !== fs ? fs : ds.getDisplayName(Ns),
            requiresAmmo: "RequiresAmmo" === Ks,
            clipSize: null !== (Bs = null !== (Gs = null === (Ys = qs.attributes.customAttributes) || void 0 === Ys || null === (Xs = Ys.gunStats) || void 0 === Xs ? void 0 : Xs.clipSize) && void 0 !== Gs ? Gs : null === (rs = ds.getGunStats(Ns)) || void 0 === rs ? void 0 : rs.clipSize) && void 0 !== Bs ? Bs : null === (Es = qs.typeObj) || void 0 === Es ? void 0 : Es.clipSize
          }
        },
        Xs = function(ss, ds) {
          let xs = null,
            fs = {
              focus: null,
              recipes: [],
              detail: null
            },
            Bs = -1;
          const Gs = new Set;
          return {
            read() {
              var Gs, Ys;
              if (null === xs) return null !== fs.focus && (fs = {
                ...fs,
                focus: null
              }), fs;
              if (fs.focus === xs && Bs === ss.changes) return fs;
              if (Bs = ss.changes, 0 === ss.length) return fs = {
                focus: xs,
                recipes: [],
                detail: null
              }, fs;
              let Xs = 0;
              if (null !== xs.recipe) try {
                Xs = ds.getItemId(xs.recipe.name)
              } catch {}
              const rs = ss.craftingView(xs.station, Xs, null !== (Gs = null === (Ys = xs.recipe) || void 0 === Ys ? void 0 : Ys.Wr) && void 0 !== Gs ? Gs : 0);
              return fs = null === rs ? {
                focus: xs,
                recipes: [],
                detail: null
              } : function(ss, ds, xs) {
                let fs = Ls.kb.BYTES;
                const Bs = [];
                for (let qs = Ls.kb.recipes(ss, 0); qs > 0; qs--) {
                  const xs = Ls.db.flags(ss, fs),
                    Gs = {
                      name: ds.nameOfId(Ls.db.item(ss, fs)),
                      Wr: Ls.db.recipe(ss, fs),
                      requires: [],
                      produces: Ls.db.produces(ss, fs),
                      haveIngredients: 0 !== (xs & Ls.ab.HaveIngredients),
                      listed: 0 !== (xs & Ls.ab.Listed)
                    };
                  let Ys = Ls.db.requires(ss, fs);
                  for (fs += Ls.db.BYTES; Ys > 0; Ys--) {
                    const xs = Ls.hb.items(ss, fs);
                    Gs.requires.push({
                      items: Ax(ss, fs + Ls.hb.BYTES, xs, ds),
                      amt: Ls.hb.amount(ss, fs)
                    }), fs += Ls.hb.BYTES + 2 * xs
                  }
                  Bs.push(Gs)
                }
                const Gs = Ls.kb.flags(ss, 0);
                if (null === xs.recipe || 0 === (Gs & Ls.jb.Detail)) return {
                  focus: xs,
                  recipes: Bs,
                  detail: null
                };
                const Ys = {},
                  Xs = {};
                for (let qs = Ls.kb.ingredients(ss, 0); qs > 0; qs--) {
                  const xs = Ls.$.item(ss, fs),
                    Bs = Ls.$.from(ss, fs),
                    Gs = Ls.$.amount(ss, fs);
                  fs += Ls.$.BYTES;
                  const rs = Bs === Ls.I ? null : Ax(ss, fs, Bs, ds);
                  if (null !== rs && (fs += 2 * Bs), 0 === xs) continue;
                  const Es = ds.nameOfId(xs);
                  Ys[Es] = Gs, null !== rs && (Xs[Es] = rs)
                }
                const {
                  name: rs,
                  Wr: Es
                } = xs.recipe;
                return {
                  focus: xs,
                  recipes: Bs,
                  detail: {
                    name: rs,
                    Wr: Es,
                    craftAllTimes: Ls.kb.craftAllTimes(ss, 0),
                    roomForOne: 0 !== (Gs & Ls.jb.RoomForOne),
                    resultStackable: Boolean(ds.getItemStat(rs, "stackable")),
                    amounts: Ys,
                    ingredientsCraftedFrom: Xs
                  }
                }
              }(rs, ds, xs), fs
            },
            setFocus(ss) {
              xs = ss;
              for (const ds of [...Gs]) ds()
            },
            watchFocus: ss => (Gs.add(ss), () => {
              Gs.delete(ss)
            })
          }
        }(ss, ds);
      return {
        states: {
          inventory: Hx(ss, (() => {
            const xs = ss.length;
            if (0 === xs) return bx;
            const fs = [];
            for (let ds = 0; ds < Ls.od; ds++) fs.push(vx(ss.slot(ds)));
            const Bs = ss.slotIcon,
              Gs = fs[ss.selectedSlot];
            0 !== Bs && Gs && (fs[ss.selectedSlot] = {
              ...Gs,
              icon: ds.nameOfId(Bs)
            });
            const Ys = !0 === ds.getClientOption("creative");
            let Xs = [],
              rs = null;
            if (xs > Ls.od) {
              for (let ds = Ls.od; ds < xs; ds++) Xs.push(vx(ss.slot(ds)));
              rs = {
                type: null,
                pos: [...ss.gf],
                numSlots: xs - Ls.od,
                ironChest: null
              }
            } else Ys && (Xs = Tx(ds));
            return {
              player: fs,
              chestOrCreative: Xs,
              chest: rs,
              creative: Ys,
              selectedSlot: ss.selectedSlot,
              freeSlots: ss.freeSlots()
            }
          }), (0, ux.n)("creative")),
          hotbar: Hx(ss, (() => {
            if (0 === ss.length) return Wx;
            const ds = [];
            for (let ss = 0; ss < Sx; ss++) ds.push(Gs(ss));
            return {
              items: ds,
              ammo: ss.amountOf("Ammo"),
              selectedSlot: ss.selectedSlot
            }
          }), (0, ux.j)("DisplayName", "GunStats")),
          crafting: Hx(ss, Xs.read, null, Xs.watchFocus),
          heldItemAim: Hx(ss, (() => {
            var ds;
            if (!xs()) return cx;
            const fs = null === (ds = ss.er()) || void 0 === ds ? void 0 : ds.typeObj,
              Bs = "Gun" === (null === fs || void 0 === fs ? void 0 : fs.type);
            return {
              gun: Bs,
              aimable: Bs || !0 === (null === fs || void 0 === fs ? void 0 : fs.showsAimingUi),
              chargeName: "Chargeable" === (null === fs || void 0 === fs ? void 0 : fs.type) ? fs.name : null
            }
          }), null, (ss => function(ss, ds) {
            let xs = ss();
            return (0, Rx.u)((() => {
              const fs = ss();
              fs !== xs && (xs = fs, ds(fs))
            }))
          }(xs, ss)))
        },
        events: {
          hotbarSlotRequested: (0, ux.d)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, ux.d)("ScrollInventorySlot"),
          numberKeyPressed: (0, ux.d)("numkeyPressed"),
          inventoryDropRequested: (0, ux.d)("DropInvenItem"),
          chestToggled: (0, ux.d)("chestToggleFromServer"),
          chestRefreshed: (0, ux.d)("chestRefreshedFromServer", Cx),
          inventorySynced: (0, ux.d)("syncedInvenFromServer", Cx),
          enchantingTableOpened: (0, ux.d)("enchantingTable", (ss => {
            let {
              position: xs,
              Yr: fs
            } = ss;
            return {
              position: [...xs],
              blockName: ds.getMetaInfo(fs).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(ds) {
            ss.selectSlot(ds), ss.flush(fs)
          },
          removeInventoryItem(ds) {
            let {
              slot: xs,
              amount: fs,
              drop: Gs
            } = ds;
            return Bs(ss.remove(xs, fs, Gs))
          },
          swapInventorySlots(ds) {
            let {
              a: xs,
              b: fs
            } = ds;
            return Bs(ss.swap(xs, fs))
          },
          moveInventoryItem(ds) {
            let {
              from: xs,
              to: fs,
              amount: Gs
            } = ds;
            return Bs(ss.move(xs, fs, Gs))
          },
          quickMoveInventoryItem(ds) {
            let {
              slot: xs,
              start: fs,
              end: Gs,
              amount: Ys
            } = ds;
            return Bs(ss.quickMove(xs, fs, Gs, Ys))
          },
          closeChest() {
            ss.closeChest(), ss.flush(fs), Ys.k.EE("chestClosedByPlayer")
          },
          focusCrafting(ss) {
            Xs.setFocus(ss)
          },
          craftRecipe(ds) {
            let {
              name: xs,
              Wr: fs,
              times: Gs
            } = ds;
            return Bs(ss.craft(xs, fs, Gs))
          },
          salvageItem(ds) {
            let {
              slot: xs,
              name: fs,
              amount: Gs
            } = ds;
            return Bs(ss.salvage(xs, fs, Gs))
          },
          enchantItem(ds) {
            let {
              slot: xs,
              level: fs,
              tablePos: Bs
            } = ds;
            ss.enchant(xs, fs, Bs)
          }
        },
        queries: {
          enchantingOffer(xs) {
            let {
              slot: fs,
              blockName: Bs
            } = xs;
            return function(ss, ds, xs, fs) {
              const Bs = ss.slot(xs);
              if (!Bs || !ds.getClientOption("canCraft") || !(0, px.r)(fs) || (0, px.n)(Bs.attributes)) return Zx;
              const Gs = (0, ex.enchantmentPerksOf)(ds.getItemId(Bs.name));
              if (0 === Gs.length) return Zx;
              const Ys = [];
              for (let Xs = 0; Xs < gx.g; Xs++) {
                const {
                  commonProb: ss,
                  uncommonProb: ds,
                  rareProb: xs,
                  epicProb: Bs,
                  legendaryProb: Gs,
                  level: rs
                } = (0, px.f)(fs, Xs);
                Ys.push({
                  level: rs,
                  odds: [ss, ds, xs, Bs, Gs].map((ss => 100 * ss))
                })
              }
              return {
                perks: [...Gs],
                options: Ys
              }
            }(ss, ds, fs, Bs)
          }
        }
      }
    }
    const Zx = Object.freeze({
      perks: [],
      options: []
    });

    function Cx() {
      return null
    }

    function Ax(ss, ds, xs, fs) {
      const Bs = [];
      for (let Gs = 0; Gs < xs; Gs++) {
        const xs = ss.getUint16(ds + 2 * Gs, !0);
        0 !== xs && Bs.push(fs.nameOfId(xs))
      }
      return Bs
    }
    class zx {
      constructor(ss) {
        this.api = ss, this.positions = new Map, this.targeted = {
          vds: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          OL: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ss) {
        let ds = this.positions.get(ss);
        return ds || (this.api.checkValid(ss) || this.api.isLocal(ss) ? (ds = [NaN, NaN, NaN], this.api.readPosition(ss, ds), this.positions.set(ss, ds), ds) : null)
      }
      Zfs() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [ds, xs] of this.positions) this.api.readPosition(ds, xs) || this.api.checkValid(ds) || this.api.isLocal(ds) || this.positions.delete(ds);
        const ss = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Ls.s.playerFlags(ss, 0) & Ls.Cd.Breaking) && Ls.s.breakingProgress(ss, 0) >= 0, this.isBreaking)
          for (let ds = 0; ds < 3; ds++) this.breaking[ds] = Ls.s.breakingPos(ss, 0, ds)
      }
      refreshTarget() {
        const ss = this.api.apiView,
          ds = Ls.s.targetBlockId(ss, 0);
        if (this.hasTarget = ds !== Ls._c, this.hasTarget) {
          const xs = this.targeted;
          xs.vds = ds;
          for (let ds = 0; ds < 3; ds++) xs.position[ds] = Ls.s.targetBlock(ss, 0, ds), xs.normal[ds] = Ls.s.targetNormal(ss, 0, ds), xs.OL[ds] = Ls.s.targetAdjacent(ss, 0, ds)
        }
      }
      despawned(ss) {
        const ds = this.positions.get(ss);
        ds && !this.api.isLocal(ss) && (ds.fill(NaN), this.positions.delete(ss))
      }
    }
    var ax = xs(44386),
      lx = xs(44367),
      ox = xs(39452),
      mx = xs(39551);
    const Ix = 1,
      Qx = 2;
    class kx {
      constructor() {
        this.game = new mx.i, this.client = new mx.i, this.er = 0, this.movesFly = null
      }
      setGame(ss) {
        if (null === ss || "object" !== typeof ss) return !1;
        const {
          key: ds,
          value: xs
        } = ss;
        return "string" === typeof ds && (this.game.setBooleanType(ds, Boolean(xs)), !0)
      }
      setClient(ss, ds) {
        this.client.setBooleanType(ss, ds)
      }
      clearGame() {
        this.game = new mx.i, this.movesFly = null
      }
      setMovesFly(ss) {
        this.movesFly = ss
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Ix : 0) | (this.client._getTotalBooleanVal() ? Qx : 0)
      }
      write(ss) {
        const ds = this.perms(),
          {
            movesFly: xs
          } = this;
        if (ds === this.er && null === xs) return !0;
        let fs = Ls.Qb.Keep;
        return null !== xs && (fs = xs ? Ls.Qb.On : Ls.Qb.Off), !(!ss || !(0, Ls.ue)(ss, 0, fs, ds, xs ? 1 : 0)) && (this.er = ds, this.movesFly = null, !0)
      }
    }
    var Px = xs(44535);
    class nx {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ss, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Xs.d,
          get y() {
            return ds()
          }
        }
      }
      get hasView() {
        const ss = this.api.apiView,
          ds = Ls.s.viewProj;
        return 0 !== ds(ss, 0, 3) || 0 !== ds(ss, 0, 7) || 0 !== ds(ss, 0, 11) || 0 !== ds(ss, 0, 15)
      }
      get cameraPosition() {
        const ss = this.api.apiView,
          {
            eye: ds
          } = this;
        for (let xs = 0; xs < 3; xs++) ds[xs] = Ls.s.eye(ss, 0, xs);
        return ds
      }
      get cameraDirection() {
        const ss = this.api.apiView,
          ds = Ls.s.viewProj,
          xs = ds(ss, 0, 3),
          fs = ds(ss, 0, 7),
          Bs = ds(ss, 0, 11),
          Gs = Math.hypot(xs, fs, Bs),
          {
            forward: Ys
          } = this;
        return Gs > 0 && (Ys[0] = xs / Gs, Ys[1] = fs / Gs, Ys[2] = Bs / Gs), Ys
      }
      get cameraHeading() {
        return Ls.s.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Ls.s.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Ls.s.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Ls.s.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ss) {
        return this.screenPos(ss, !0)
      }
      screenPos(ss, ds) {
        this.clip(ss, ds);
        const {
          clipX: xs,
          clipY: fs,
          clipW: Bs
        } = this;
        if (Bs > 0) {
          const ss = xs / Bs * 50,
            ds = -fs / Bs * 50;
          return Math.abs(ss) <= this.screenBandPct.x && Math.abs(ds) <= this.screenBandPct.y ? {
            x: 50 + ss,
            y: 50 + ds
          } : this.clampToBand(ss, ds)
        }
        const Gs = this.cameraPosition,
          Ys = Math.hypot(ss[0] - Gs[0], ss[1] - Gs[1], ss[2] - Gs[2]),
          Xs = this.api.apiView,
          rs = Ls.s.viewProj,
          Es = Ys > 0 ? xs / Ys : 0,
          qs = Ys > 0 ? -fs / Ys : 0,
          Ns = Math.hypot(rs(Xs, 0, 1), rs(Xs, 0, 5), rs(Xs, 0, 9)),
          Ks = Es / Math.hypot(rs(Xs, 0, 0), rs(Xs, 0, 4), rs(Xs, 0, 8)),
          ws = qs / Ns,
          Vs = !(Math.abs(Ks) >= .001 || Math.abs(ws) >= .001);
        return this.clampToBand(Es, Vs ? -(Ns || 1) : qs)
      }
      projectDirectionToScreenPos(ss) {
        if (!this.hasView) return;
        const ds = this.cameraPosition,
          xs = this.along;
        for (let fs = 0; fs < 3; fs++) xs[fs] = ds[fs] + 10 * ss[fs];
        return this.screenPos(xs, !1)
      }
      projectWorldPosToViewport(ss) {
        this.clip(ss, !0);
        const {
          clipX: ds,
          clipY: xs,
          clipW: fs
        } = this;
        return fs > 0 ? {
          x: 50 + ds / fs * 50,
          y: 50 - xs / fs * 50
        } : null
      }
      clip(ss, ds) {
        ds && (0, Px.e)();
        const xs = this.api.apiView,
          fs = ss[0] - Ls.s.origin(xs, 0, 0),
          Bs = ss[1] - Ls.s.origin(xs, 0, 1),
          Gs = ss[2] - Ls.s.origin(xs, 0, 2),
          Ys = Ls.s.viewProj;
        this.clipX = Ys(xs, 0, 0) * fs + Ys(xs, 0, 4) * Bs + Ys(xs, 0, 8) * Gs + Ys(xs, 0, 12), this.clipY = Ys(xs, 0, 1) * fs + Ys(xs, 0, 5) * Bs + Ys(xs, 0, 9) * Gs + Ys(xs, 0, 13), this.clipW = Ys(xs, 0, 3) * fs + Ys(xs, 0, 7) * Bs + Ys(xs, 0, 11) * Gs + Ys(xs, 0, 15)
      }
      clampToBand(ss, ds) {
        return (0, Xs.h)(ss, ds, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Mx = xs(6624);
    const tx = new TextEncoder,
      hx = new Uint8Array(Ls.P * Ls.L);
    class Dx {
      constructor() {
        this.buttons = [], this.er = !0
      }
      set(ss) {
        this.buttons = ss, this.er = !1
      }
      attached() {
        this.er = 0 === this.buttons.length
      }
      write(ss) {
        if (this.er) return;
        const ds = new Uint8Array(Ls.P),
          xs = new Uint8Array(Ls.P);
        let fs = 0,
          Bs = 0;
        for (const {
            id: Gs,
            keycode: Ys
          }
          of this.buttons) {
          if (fs === Ls.P) break;
          const {
            read: ss,
            written: Xs
          } = tx.encodeInto(Gs, hx.subarray(Bs, Bs + Ls.L));
          if (ss < Gs.length) continue;
          const rs = Mx.i[Ys];
          ds[fs] = "number" === typeof rs ? rs : 0, xs[fs] = Xs, fs++, Bs += Xs
        }
        this.er = (0, Ls.ie)(ss, 0, fs, ds, xs, hx.subarray(0, Bs))
      }
    }

    function sf(ss, ds, xs) {
      const fs = tx.encode(ds);
      return fs.length <= Ls.L && function(ss, ds, xs, fs) {
        return (0, Ed.d)(), (0, Ls.qf)(ss, ds, xs, fs)
      }(ss, 0, xs ? 1 : 0, fs)
    }
    var jf = xs(42557);
    const df = new TextDecoder,
      xf = new TextEncoder,
      ff = new Uint8Array(0),
      Jf = [0, 0, 0],
      Bf = {
        off: Ls.Dd.Off,
        key: Ls.Dd.Key,
        touch: Ls.Dd.Touch
      };
    class Gf {
      constructor(ss) {
        var ds;
        this.options = ss, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new Dx, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Ws.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new kx, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.iE = ss => {
          if ((0, ws.h)(ss)) throw ss;
          this.onError(ss)
        }, this.api = ss.api, this.tables = ss.tables, this.onError = null !== (ds = ss.onError) && void 0 !== ds ? ds : ss => {
          console.error("Error in client game callback", ss)
        }, this.renderFrame = new nx(this.api, ss.screenBandY), this.live = new zx(this.api), this.chunks = new qj(this.api.memory, (() => this.api.apiView)), this.items = new zd({
          api: this.api,
          tables: ss.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ss.beforeOp
        });
        const xs = () => this.stopped() ? null : this.cmd,
          fs = () => this.sessionLive;
        this.entityInfoWatch = new Nx({
          cmd: xs,
          onError: this.onError
        }), this.entityInfo = new Kx({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: fs
        }), this.particles = new xx({
          cmd: xs,
          isSessionLive: fs,
          onError: this.onError
        }), this.clientApi = new cd({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ss.tables,
          cmd: xs,
          sendCmd: () => this.sendCmd(),
          isSessionLive: fs,
          beforeWrite: () => {
            var ds;
            if (this.stopped()) return !1;
            const xs = this.generation;
            return !1 !== (null === (ds = ss.beforeWrite) || void 0 === ds ? void 0 : ds.call(ss)) && xs === this.generation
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
        }), this.scriptedCamera = new Ms({
          api: this.api,
          reportError: ds => {
            var xs;
            this.iE(ds), null === (xs = ss.reportCameraFault) || void 0 === xs || xs.call(ss, ds)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ss.cameraScreen,
          showFacing: ss.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= yx(this.items, this.tables, (() => this.localPlayerAlive()), this.iE), this.itemSources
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
        const ds = this.sessionLive ? this.sendCmd() : null;
        return null !== ds && (xs = ds, fs = 0, Bs = ss[0], Gs = ss[1], Ys = ss[2], (0, Ed.d)(), (0, Ls.me)(xs, fs, Bs, Gs, Ys));
        var xs, fs, Bs, Gs, Ys
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ss) {
        const ds = this.liveCmd();
        return null === ds ? (this.pendingZoom = ss, !1) : (this.pendingZoom = null, (0, Ls.bg)(ds, 0, ss, 1))
      }
      Rk(ss) {
        const ds = this.stopped() ? null : this.cmd;
        return null !== ds && (0, Ls.Zf)(ds, 0, ss ? 1 : 0)
      }
      respawn() {
        const ss = this.sessionLive ? this.sendCmd() : null;
        return null !== ss && (ds = ss, xs = 0, (0, Ed.d)(), (0, Ls.Df)(ds, xs));
        var ds, xs
      }
      bindCustomButtonKeys(ss) {
        this.customButtons.set(ss)
      }
      pressCustomButton(ss, ds) {
        const xs = this.sessionLive ? this.sendCmd() : null;
        return null !== xs && sf(xs, ss, ds)
      }
      padMove(ss, ds, xs, fs, Bs, Gs) {
        const Ys = this.liveCmd();
        return null !== Ys && (0, Ls.Ye)(Ys, 0, ss, ds, xs, fs, Bs, Gs)
      }
      thirdPersonFor(ss) {
        const ds = this.liveCmd();
        return null !== ds && (0, Ls.eg)(ds, 0, null !== ss && void 0 !== ss ? ss : 1 / 0)
      }
      send(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== fs && qd(fs, xs ? Ks.Cd : 0, ss, (0, ls.g)(ds))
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
        const ds = () => ss.isStopped;
        this.stopped = ds, this.cmd = ss.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const xs = this.api.apiView;
        this.overflowGen = Ls.s.eventOverflowGen(xs, 0), this.resyncOwed = 0 !== Ls.s.eventOverflowMask(xs, 0), ss.setGameHost(this), ss.setEventWalker((ss => {
          this.api.walk(ss, this, ds)
        }))
      }
      watchPromptPick(ss) {
        this.promptWatch = ss, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Yf(Ls.s.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Ls.mc.None : Ls.s.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Ls.s.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ss || ss >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ss, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ss) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ss)
      }
      netEvent(ss) {
        "connection" === ss.type ? ss.phase === Ks.I.Activated && ss.conn !== this.activeConn && ss.conn > this.closedThrough ? (this.endSession(), this.activeConn = ss.conn, this.endGameGrants(), this.dropGameCamera()) : ss.phase !== Ks.I.Left && ss.phase !== Ks.I.Closed || ss.conn !== this.activeConn ? ss.phase === Ks.I.Resumed && 0 !== this.activeConn && ss.conn > this.closedThrough && (this.activeConn = ss.conn) : this.closeGame() : ss.conn === this.activeConn && 0 !== ss.conn && (ss.XX === lx.q ? this.gunHit(ss.payload) : ss.XX === wx.dc.EditItemCraftingRecipes || ss.XX === lx.P ? this.items.touch() : (this.serverOptions(ss), this.gameMessage(ss)));
        const ds = this.options.onNetEvent;
        ds && this.guard((() => {
          ds(ss)
        }))
      }
      serverOptions(ss) {
        const ds = this.options.serverOptions,
          xs = ds ? this.decoded(Lx, ss) : null;
        if (ds && xs) {
          this.guard((() => {
            ds.applyNewClientOptions(xs)
          }));
          const ss = xs.holdThirdPerson;
          void 0 !== ss && (this.thirdPersonWanted = ss, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ss) {
        let ds = null;
        try {
          ds = function(ss) {
            if ("message" !== ss.type || ss.XX !== wx.dc.GameCodeMessage || ss.payloadKind !== Ks.pc.Msgpack) return null;
            const ds = (0, ls.c)(ss.payload);
            if (null === ds || "object" !== typeof ds || "string" !== typeof ds.messageType) throw new Error("GameCodeMessage without a messageType");
            return ds
          }(ss)
        } catch (xs) {
          this.sessionLive && this.onError(xs)
        }
        if (ds) {
          const {
            messageType: ss,
            data: xs
          } = ds;
          if ((0, Us.g)(ss)) return void this.guard((() => {
            (0, Us.d)(ss, xs)
          }));
          "freeCamPerms" === ss && this.freeCam.setGame(xs) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (ds => {
            ds.onReceivedMessageFromServer(ss, xs)
          }))
        }
      }
      decoded(ss, ds) {
        try {
          return ss(ds)
        } catch (xs) {
          return this.onError(xs), null
        }
      }
      setClientFreeCameraGrant(ss, ds) {
        this.freeCam.setClient(ss, ds), this.writeFreeCam()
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
        const ds = this.highlight;
        this.highlightOwed = null === ds ? !(0, Ls.He)(ss, 0, Jf, Jf, 0) : !(0, Ls.He)(ss, 0, ds.pos, ds.normal, 1)
      }
      localPlayerBound(ss) {
        var ds, xs;
        if (0 === this.activeConn || this.sessionLive && ss === this.boundId) return;
        const fs = this.sessionLive;
        let Bs, Gs, Ys, Xs;
        this.endSession(), fs && this.restartGameCamera();
        try {
          var rs;
          this.session = null;
          const ss = this.options.sessionInfo(this.activeConn);
          if (this.session = ss, !ss) return;
          Bs = ss.gameNameWithVariation, Gs = null !== (rs = (0, cs.mc)(Bs)) && void 0 !== rs ? rs : void 0, Ys = (0, Hs.q)(ss.lobbyName), Xs = (0, Hs.G)(ss.lobbyName)
        } catch (Os) {
          return void this.onError(Os)
        }
        const Es = {
          localPlayerId: String(ss)
        };
        let qs = {},
          Ns = [];
        try {
          var Ks, ws;
          qs = null !== (Ks = null === (ws = this.options.gameFactory((0, cs.rc)(Bs))) || void 0 === ws ? void 0 : ws(Xs, Ys, Gs, Es)) && void 0 !== Ks ? Ks : {}
        } catch (Os) {
          this.iE(Os)
        }
        try {
          var Ls, Vs;
          Ns = (0, vs.c)(null === (Ls = (Vs = this.options).defaultPlugins) || void 0 === Ls ? void 0 : Ls.call(Vs, Xs, Ys, Gs, Es), qs.plugins)
        } catch (Os) {
          this.iE(Os)
        }
        const Fs = [qs, ...Ns];
        this.owners = Fs, this.tickers = Fs.filter((ss => void 0 !== ss.zE)), this.renderers = Fs.filter((ss => void 0 !== ss.onAfterRender)), this.receivers = Fs.filter((ss => void 0 !== ss.onReceivedMessageFromServer)), this.writeAltVeto(Fs), this.writeHooks(Fs), this.writePublicLobby(Xs), this.writeLocalDbId(null !== (ds = null === (xs = this.session) || void 0 === xs ? void 0 : xs.playerDbId) && void 0 !== ds ? ds : null), this.boundId = ss, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Fs, (ss => {
          var ds;
          null === (ds = ss.onCreate) || void 0 === ds || ds.call(ss, this.clientApi)
        }));
        const is = this.generation;
        setTimeout((() => {
          is === this.generation && !0 === this.tables.getClientOption("creative") && Tx(this.tables)
        }), 0)
      }
      chunkSlot(ss, ds, xs, fs, Bs, Gs) {
        this.chunks.apply(ss, ds, xs, fs, Bs, Gs)
      }
      entityAdded(ss) {
        var ds;
        this.entityInfo.stale(ss), null === (ds = this.options.replayEntities) || void 0 === ds || ds.entityAdded(ss)
      }
      entityInfoChanged(ss) {
        var ds;
        this.entityInfo.stale(ss), null === (ds = this.options.replayEntities) || void 0 === ds || ds.entityInfoChanged(ss)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ss = performance.now();
          this.round(this.tickers, Xf), (0, Rx.d)(performance.now() - ss)
        }
      }
      afterWalk(ss) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const ds = this.options.replayEntities;
        ds && this.guard((() => {
          this.entityInfoWatch.want(qx, ds.wantsWatch), ds.flush(this.entityInfoWatch.on)
        }));
        const xs = this.api.apiView,
          fs = Ls.s.frameMs(xs, 0);
        ox.o.frame(fs, Ls.s.heading(xs, 0), Ls.s.pitch(xs, 0), ox.i[ss]);
        const Bs = (0, Rx.j)(ss, fs);
        if (null !== Bs) {
          const ss = this.renderFrame;
          this.guard((() => {
            (0, Fx.c)().turnDamageIndicators(ss.cameraHeading), (0, Fx.c)().turnSoundCues(ss.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Bs)
          })), this.round(this.renderers, (ds => {
            ds.onAfterRender(Bs, ss)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Bs)
        } catch (Ys) {
          this.iE(Ys)
        }
        this.showZoom(), this.items.flush(this.iE), this.writePromptWatch(), this.writeCustomButtons();
        const Gs = this.ticks;
        this.ticks = 0, (0, Rx.i)(Gs, ss, Bs, this.iE)
      }
      entityRemoved(ss) {
        this.live.despawned(ss), this.entityInfo.removed(ss)
      }
      ackEventOverflow() {
        const ss = this.api.apiView,
          ds = Ls.s.eventOverflowGen(ss, 0),
          xs = ds - this.overflowGen >>> 0;
        if (0 === xs && !this.resyncOwed) return;
        this.overflowGen = ds;
        const fs = Ls.s.eventOverflowMask(ss, 0),
          Bs = this.cmd;
        0 === fs || null === Bs || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Ls.re)(Bs, 0, fs);
        const Gs = this.options.onEventOverflow;
        0 !== xs && Gs && this.guard((() => {
          Gs(fs, xs)
        }))
      }
      gameCall(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
        if (ss === Ls.cc.Director) try {
          return this.scriptedCamera.call(ds, xs, fs, Bs, Gs, Ys)
        } catch (Es) {
          return this.iE(Es), Ls.ob.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ss === Ls.cc.AltVeto ? Ls.j.Allow : 0;
        try {
          return this.callGames(ss, ds, xs, fs, Bs, Gs, Ys, Xs)
        } catch (Es) {
          throw (0, ws.h)(Es) && (this.fault = Es), Es
        }
      }
      takeFault() {
        const ss = this.fault;
        return this.fault = void 0, ss
      }
      callGames(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: rs
        } = this.options, Es = String(this.boundId);
        switch (ss) {
          case Ls.cc.AltVeto:
          case Ls.cc.AltAction: {
            const Xs = 0 !== Ys,
              [qs, Ns, Ks] = Xs ? [ds, xs, fs] : [void 0, void 0, void 0],
              ws = Xs ? rs.nameOfId(Bs) : "Air",
              Vs = Yf(Gs);
            if (ss === Ls.cc.AltAction) return this.first((ss => {
              var ds;
              return null === (ds = ss.onPlayerAltAction) || void 0 === ds ? void 0 : ds.call(ss, Es, qs, Ns, Ks, ws, Vs)
            })), 0;
            const Fs = this.first((ss => {
              var ds;
              return null === (ds = ss.onPlayerAttemptAltAction) || void 0 === ds ? void 0 : ds.call(ss, Es, qs, Ns, Ks, ws, Vs)
            }));
            return "preventAction" === Fs ? Ls.j.Prevent : "preventPlacement" === Fs ? Ls.j.PreventPlacement : Ls.j.Allow
          }
          case Ls.cc.Click: {
            const ss = Xs,
              qs = 0 !== (ss & Ls.V.Alt),
              Ns = 0 !== (ss & Ls.V.HasPos),
              Ks = Ns ? rs.nameOfId(Bs) : "Air",
              [ws, Vs, Fs] = Ns ? [ds, xs, fs] : [null, null, null],
              is = Yf(Gs),
              Os = 0 !== (ss & Ls.V.Up),
              ps = Yf(Ys);
            if (0 === (ss & Ls.V.AttackOnly) && this.first((ss => {
                var ds, xs;
                return Os ? null === (ds = ss.onPlayerClickUp) || void 0 === ds ? void 0 : ds.call(ss, Es, qs, ws, Vs, Fs, Ks, is) : null === (xs = ss.onPlayerClick) || void 0 === xs ? void 0 : xs.call(ss, Es, qs, ws, Vs, Fs, Ks, is)
              })), !Os && !qs && null !== ps) {
              const ss = this.clientApi.getPositionView(ps),
                ds = ss ? [ss[0], ss[1], ss[2]] : [0, 0, 0];
              this.first((ss => {
                var xs;
                return null === (xs = ss.onPlayerAttackEntity) || void 0 === xs ? void 0 : xs.call(ss, Es, ps, ds)
              }))
            }
            return 0
          }
          case Ls.cc.ChangeBlock: {
            const ss = rs.nameOfId(Bs),
              Ys = rs.nameOfId(Gs);
            return this.first((Bs => {
              var Gs;
              return null === (Gs = Bs.onPlayerChangeBlock) || void 0 === Gs ? void 0 : Gs.call(Bs, Es, ds, xs, fs, ss, Ys)
            })), 0
          }
          case Ls.cc.DropItem: {
            const ss = rs.nameOfId(ds);
            return this.first((ds => {
              var Bs;
              return null === (Bs = ds.onPlayerDropItem) || void 0 === Bs ? void 0 : Bs.call(ds, Es, ss, xs, fs)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ss}`)), 0
        }
      }
      changeBlockFail(ss, ds, xs, fs, Bs, Gs, Ys) {
        const Xs = Bs === Ls.Sc ? null : df.decode(this.api.eventBytes(Gs, Math.min(Bs, Ys)));
        this.failures.push({
          nJ: [ss, ds, xs],
          MJ: fs,
          tJ: Xs
        })
      }
      changeBlockFailEnd() {
        const ss = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (ds => {
          var xs;
          null === (xs = ds.onChangeBlockFail) || void 0 === xs || xs.call(ds, ss)
        })), this.EE("blockChangeRefused", null), this.EE("EditBoard", {
          pos: null
        }), this.EE("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ss, ds, xs, fs, Bs, Gs) {
        ss === Ls.rc.ChestOpened ? this.items.chestOpened(xs, fs, Bs) : ss !== Ls.rc.Synced && ss !== Ls.rc.ChestClosed && ss !== Ls.rc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ss, ds, xs, fs) {
            switch (ss) {
              case Ls.rc.Synced:
                Ys.k.EE("syncedInvenFromServer");
                break;
              case Ls.rc.ChestOpened:
              case Ls.rc.ChestClosed:
                Ys.k.EE("chestToggleFromServer", ss === Ls.rc.ChestOpened, !0);
                break;
              case Ls.rc.ChestRefreshed:
                Ys.k.EE("chestRefreshedFromServer");
                break;
              case Ls.rc.EnchantingTable:
                Ys.k.EE("enchantingTable", {
                  Yr: fs,
                  position: xs
                });
                break;
              case Ls.rc.HotbarRequest:
                Ys.k.EE("setSelectedInventorySlotI", ds, !0);
                break;
              case Ls.rc.Scrolled:
                Ys.k.EE("ScrollInventorySlot", ds);
                break;
              case Ls.rc.NumberKey:
                Ys.k.EE("numkeyPressed", ds + 1);
                break;
              case Ls.rc.DropRequested:
                Ys.k.EE("DropInvenItem", 0 !== ds);
                break;
              default:
                throw new ws.c(`InventoryEvent of no kind: what ${ss}`)
            }
          }(ss, ds, [xs, fs, Bs], Gs)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ss, ds, xs, fs) {
        this.EE("shotPlayer", {
          playerId: String(ss),
          damage: ds,
          wasCrit: 0 !== fs,
          distance: xs
        })
      }
      localHurt(ss, ds) {
        this.EE("closeShopOnDamaged", null), this.guard((() => {
          Ys.k.EE("damagedByOtherPlayer", {
            Vf: null,
            direction: Number.isNaN(ds) ? null : ds,
            zJ: ss
          })
        }))
      }
      attackHit(ss, ds, xs, fs, Bs) {
        this.guard((() => {
          Ys.k.EE("yourAttackHit", {
            ss: fs,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ss, ds, xs]),
            hitSelf: Bs
          })
        }))
      }
      physicsType(ss) {
        this.localPhysicsType = ss, this.EE("PlayerPhysicsTypeUpdate", ss)
      }
      vehicleEffect(ss, ds, xs, fs, Bs) {
        this.guard((() => {
          ss === Ks.Pd.UPDATE ? (0, ys.g)(ds, {
            icon: xs,
            level: fs,
            displayName: null,
            durationMs: Bs
          }) : Ts.c.remove(ds)
        }))
      }
      zoomChanged(ss) {
        this.zoom = ss, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.EE("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.EE("showBottomMessage", jf.c)
      }
      showZoom() {
        const ss = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ss && this.zoomHeld || (this.zoomUnshown = !1, this.EE("cameraZoomSet", this.zoom)), this.zoomHeld = ss
      }
      gunHit(ss) {
        this.guard((() => {
          const {
            Vf: ds,
            Ff: xs
          } = (0, ax.b)(lx.q, ss);
          Ys.k.EE("damagedByOtherPlayer", {
            Vf: ds,
            direction: xs
          })
        }))
      }
      uiEvent(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
        this.guard((() => {
          ix(ss, ds, [xs, fs, Bs], Gs, this.items, this.options.tables, (() => df.decode(this.api.eventBytes(Ys, Xs))))
        }))
      }
      writeAltVeto(ss) {
        const ds = this.cmd;
        if (!ds) return;
        let xs;
        try {
          xs = function(ss, ds) {
            const xs = new Set;
            let fs = !1;
            for (const Bs of ss)
              if (Bs.onPlayerAttemptAltAction) {
                if (fs = !0, !Bs.altVetoBlocks) return {
                  mode: Ls.ae.All,
                  roots: []
                };
                for (const ss of Bs.altVetoBlocks) xs.add(ds.getMetaInfo(ss).rootId)
              } return fs ? xs.size > Ls.Gc ? {
              mode: Ls.ae.All,
              roots: []
            } : {
              mode: Ls.ae.Filter,
              roots: [...xs]
            } : {
              mode: Ls.ae.Off,
              roots: []
            }
          }(ss, this.options.tables)
        } catch (Bs) {
          this.onError(Bs), xs = {
            mode: Ls.ae.All,
            roots: []
          }
        }
        if (xs.mode === Ls.ae.Off && !this.vetoSet) return;
        const fs = new Uint8Array(new Uint32Array(xs.roots).buffer);
        (0, Ls.Lf)(ds, 0, xs.mode, xs.roots.length, fs) ? this.vetoSet = xs.mode !== Ls.ae.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ss) {
        const ds = this.cmd;
        if (!ds) return;
        const xs = function(ss) {
          let ds = 0;
          for (const xs of ss) xs.onPlayerAltAction && (ds |= 1 << Ls.cc.AltAction), (xs.onPlayerClick || xs.onPlayerClickUp || xs.onPlayerAttackEntity) && (ds |= 1 << Ls.cc.Click), xs.onPlayerChangeBlock && (ds |= 1 << Ls.cc.ChangeBlock), xs.onPlayerDropItem && (ds |= 1 << Ls.cc.DropItem);
          return ds
        }(ss);
        (0 !== xs || this.hooksSet) && ((0, Ls.Sf)(ds, 0, xs) ? this.hooksSet = 0 !== xs : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ss = this.cmd;
        ss && !this.stopped() && this.customButtons.write(ss)
      }
      writePromptWatch() {
        const ss = this.cmd,
          ds = this.promptWatch;
        ds !== this.promptWatchSent && ss && !this.stopped() && (0, Ls.hg)(ss, 0, Bf[ds]) && (this.promptWatchSent = ds)
      }
      writePublicLobby(ss) {
        const ds = this.cmd;
        ds && ss !== this.writtenPublicLobby && ((0, Ls.ag)(ds, 0, ss ? 1 : 0) ? this.writtenPublicLobby = ss : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ss) {
        const ds = this.cmd;
        ds && ((0, Ls.Tf)(ds, 0, null === ss ? 0 : 1, null === ss ? ff : xf.encode(ss)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ss) {
        const ds = this.generation;
        for (const fs of this.owners) {
          if (ds !== this.generation) break;
          try {
            const ds = ss(fs);
            if (void 0 !== ds) return ds
          } catch (xs) {
            this.iE(xs)
          }
        }
      }
      EE(ss, ds) {
        this.guard((() => {
          Ys.k.EE(ss, ds)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ss) {
          this.iE(ss)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ss) {
          this.iE(ss)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Ws.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ss = this.owners;
        let ds;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (fs) {
          ds = fs
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (fs) {
          ds ??= fs
        }
        this.round(ss, rf, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (fs) {
          ds ??= fs
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (fs) {
          ds ??= fs
        }
        const xs = this.options.onSessionEnd;
        if (xs) try {
          xs()
        } catch (fs) {
          this.onError(fs)
        }
        void 0 !== ds && this.iE(ds)
      }
      round(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = this.generation;
        for (const Gs of ss) {
          if (fs !== this.generation) break;
          try {
            ds(Gs)
          } catch (Bs) {
            xs ? this.onError(Bs) : this.iE(Bs)
          }
        }
      }
      guard(ss) {
        try {
          ss()
        } catch (ds) {
          this.iE(ds)
        }
      }
    }

    function Yf(ss) {
      return ss === Ls.Vc ? null : String(ss)
    }

    function Xf(ss) {
      ss.zE(Ks.Kd)
    }

    function rf(ss) {
      var ds;
      null === (ds = ss.onClose) || void 0 === ds || ds.call(ss)
    }

    function Ef(ss, ds) {
      ss.watch((() => {
        const xs = function(ss) {
          const ds = [],
            xs = Math.min(Sx, ss.length);
          for (let Bs = 0; Bs < xs; Bs++) {
            var fs;
            const xs = null === (fs = ss.slot(Bs)) || void 0 === fs ? void 0 : fs.typeObj,
              Gs = xs ? (0, ex.gunTypeOf)(xs.id) : void 0;
            void 0 !== Gs && ds.push(bj[Gs])
          }
          return ds
        }(ss);
        xs.length > 0 && (ds.preload(xs.flatMap((ss => Ij(ss)))), ds.preload(Ij(Wj)))
      }))
    }
    var qf = xs(39499),
      Nf = xs(6668),
      Kf = xs(39531),
      wf = xs(39488),
      Lf = xs(39523);

    function Vf(ss) {
      const ds = (0, qf.countDecodesAs)(new Nf.Howl({
          src: [...(0, wf.w)(ss).src],
          pool: 15,
          preload: !1
        }), "sound"),
        xs = ds.load.bind(ds);
      return ds.load = () => (ds._preload = !0, (0, Lf.e)(ss), xs()), ds
    }

    function Ff(ss, ds, xs) {
      const fs = ss.listener;
      if (fs.positionX) Of(fs.positionX, ds, xs, 0), Of(fs.positionY, ds, xs, 1), Of(fs.positionZ, ds, xs, 2), Of(fs.forwardX, ds, xs, 3), Of(fs.forwardY, ds, xs, 4), Of(fs.forwardZ, ds, xs, 5), Of(fs.upX, ds, xs, 6), Of(fs.upY, ds, xs, 7), Of(fs.upZ, ds, xs, 8);
      else {
        let ss = !1;
        for (let fs = 0; fs < 9; fs++) ss ||= ds[fs] !== xs[fs];
        ss && (fs.setPosition(ds[0], ds[1], ds[2]), fs.setOrientation(ds[3], ds[4], ds[5], ds[6], ds[7], ds[8]), xs.set(ds))
      }
    }

    function Of(ss, ds, xs, fs) {
      ds[fs] !== xs[fs] && (ss.value = ds[fs], xs[fs] = ds[fs])
    }
    class pf {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ss) {
        this.pose.set(ss);
        const ds = Nf.Howler.ctx;
        return !!ds && (ds !== this.watchedCtx && (this.watchedCtx = ds, this.written.fill(Number.NaN), ds.addEventListener("statechange", (() => {
          "running" === ds.state && Ff(ds, this.pose, this.written)
        }))), "running" === ds.state && Ff(ds, ss, this.written), !0)
      }
      muffle(ss) {
        (0, Kf.e)(ss)
      }
      muffleSound(ss, ds, xs) {
        (0, pj.b)(ss, ds, xs)
      }
    }
    var uf = xs(39763),
      gf = xs(42542);
    let ef = null,
      Rf = null;

    function Sf() {
      return null === ef && (ef = document.createElement("div"), ef.className = "WasmCameraLayer", ef.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(ef)), ef
    }

    function bf() {
      return Rf ??= new gf.e(new uf.g(Sf)), Rf
    }

    function Wf() {
      var ss;
      null === (ss = Rf) || void 0 === ss || ss.clear(), Hf(null)
    }

    function Hf(ss) {
      fs.c.get("scriptedCameraFacing") !== ss && fs.c.set({
        scriptedCameraFacing: ss
      })
    }
    var vf = xs(11457),
      Uf = xs(11392),
      Tf = xs(42579),
      yf = xs(44633),
      Zf = xs(5161);
    const Cf = Object.entries(Ls.ac).reduce(((ss, ds) => {
      let [xs, fs] = ds;
      return ss[fs] = xs, ss
    }), []);

    function Af(ss, ds) {
      var xs;
      return 0 !== ((null !== (xs = ss.itemFlags[ds]) && void 0 !== xs ? xs : 0) & Ls.vc.Stackable)
    }
    const zf = /^(0|[1-9][0-9]*)$/,
      af = {
        displayName: (ss, ds) => (0, ex.displayNameOf)(ds),
        description: (ss, ds) => (0, ex.descriptionOf)(ds),
        type: (ss, ds) => (0, ex.itemTypeOf)(ds),
        clipSize: (ss, ds) => (0, ex.clipSizeOf)(ds),
        armourReduction: (ss, ds) => (0, ex.armourReductionOf)(ds),
        scopeType: (ss, ds) => (0, ex.scopeTypeOf)(ds),
        stackable: Af,
        harvestType: (ss, ds) => Cf[ss.blockHarvestTypes[ds]],
        harvestLevel: (ss, ds) => {
          const xs = ss.blockHarvestLevels[ds];
          return xs === Ls.Ac ? void 0 : xs
        },
        harvests: (ss, ds) => {
          var xs;
          const fs = null !== (xs = ss.itemHarvests[ds]) && void 0 !== xs ? xs : 0;
          return 0 !== fs ? Cf[fs] : void 0 === (0, ex.harvestsNullLevelOf)(ds) ? void 0 : null
        },
        level: (ss, ds) => {
          var xs, fs;
          const Bs = null !== (xs = ss.itemLevels[ds]) && void 0 !== xs ? xs : Ls.Ac;
          return Bs !== Ls.Ac ? Bs : null !== (fs = (0, ex.harvestsNullLevelOf)(ds)) && void 0 !== fs ? fs : void 0
        }
      };

    function lf(ss, ds, xs) {
      return mf(new Uint8Array(Math.floor(ss.length / ds)), ss, ds, xs)
    }

    function of(ss, ds, xs) {
      return mf(new Uint16Array(Math.floor(ss.length / ds)), ss, ds, xs)
    }

    function mf(ss, ds, xs, fs) {
      const Bs = new DataView(ds.buffer, ds.byteOffset, ds.byteLength);
      for (let Gs = 0; Gs < ss.length; Gs++) ss[Gs] = fs(Bs, Gs * xs);
      return ss
    }
    class If {
      constructor(ss, ds) {
        this.options = ds, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ss => {
          const ds = this.idOf(ss);
          if (void 0 === ds) throw new Error(`No item is named ${ss}, an item's root`);
          return ds
        };
        const xs = ds => {
            const xs = ds();
            return new Uint8Array(ss.memory().buffer, ss.scratch(), xs).slice()
          },
          fs = (new TextDecoder).decode(xs((() => ss.queries.itemNames()))).split("\n"),
          Bs = xs((() => ss.queries.blockProps())),
          Gs = xs((() => ss.queries.itemProps()));
        this.props = {
          blockFlags: lf(Bs, Ls.C.BYTES, Ls.C.flags),
          blockHarvestTypes: lf(Bs, Ls.C.BYTES, Ls.C.harvestType),
          blockHarvestLevels: lf(Bs, Ls.C.BYTES, Ls.C.harvestLevel),
          blockAttachedTops: of(Bs, Ls.C.BYTES, Ls.C.attachedTop),
          itemFlags: lf(Gs, Ls.zc.BYTES, Ls.zc.flags),
          itemHarvests: lf(Gs, Ls.zc.BYTES, Ls.zc.harvests),
          itemLevels: lf(Gs, Ls.zc.BYTES, Ls.zc.level)
        }, (0, Zf.j)(Object.freeze(fs)), (0, yf.h)()
      }
      idOf(ss) {
        if ("number" === typeof ss) return void 0 === (0, Zf.e)(ss) ? void 0 : ss;
        const ds = (0, Zf.b)(ss);
        return void 0 === ds && zf.test(ss) ? void 0 === (0, Zf.e)(+ss) ? void 0 : +ss : ds
      }
      getMetaInfo(ss) {
        if (!ss || ss === vf.d) return vf.e;
        const ds = this.idOf(ss);
        if (void 0 === ds) throw new Error(`Item ${ss} not found in registry`);
        return this.metaOf(ds)
      }
      blockRootId(ss) {
        return 0 !== ss && void 0 !== (0, Zf.e)(ss) ? this.metaOf(ss).rootId : ss
      }
      metaOf(ss) {
        return this.metas[ss] ??= (0, Uf.j)((0, Zf.e)(ss), ss, this.rootIdOf, (0, ex.rootMetaDescOf)(ss))
      }
      getItemId(ss) {
        if (!ss || ss === vf.d) return 0;
        const ds = this.idOf(ss);
        if (void 0 === ds) throw new Error(`Invalid block name. You sent ${ss}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return ds
      }
      getItemName(ss) {
        if (!ss || ss === vf.d) return vf.d;
        const ds = this.idOf(ss);
        if (void 0 === ds) throw new Error(`Item ${ss} not found in registry`);
        return (0, Zf.e)(ds)
      }
      blockNameToBlockId(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ss === vf.d) return 0;
        let xs = this.idOf(ss);
        if (void 0 === xs || !this.isBlockId(xs)) {
          const ds = ss.indexOf("|"),
            fs = ds > 0 ? (0, Zf.b)(ss.slice(0, ds)) : void 0;
          xs = void 0 !== fs && this.isBlockId(fs) && (0, ex.rootMetaDescOf)(fs) === ss ? fs : void 0
        }
        if (void 0 !== xs) return xs;
        if (!ds) throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ss) {
        return ss > 0 && ss < this.props.blockFlags.length
      }
      nameOfId(ss) {
        return 0 !== ss && (0, Zf.e)(ss) || vf.d
      }
      itemType(ss) {
        const ds = ss ? this.idOf(ss) : void 0;
        if (!ds) return null;
        let xs = this.types.get(ds);
        return void 0 === xs && (xs = Object.freeze({
          id: ds,
          name: (0, Zf.e)(ds),
          meta: this.getMetaInfo(ds),
          stackable: Af(this.props, ds),
          type: (0, ex.itemTypeNameOf)(ds),
          clipSize: (0, ex.clipSizeOf)(ds),
          scopeType: (0, ex.scopeTypeOf)(ds),
          showsAimingUi: (0, ex.showsAimingUi)(ds)
        }), this.types.set(ds, xs)), xs
      }
      getItemStat(ss, ds) {
        if (Tf.e.has(ds)) {
          const xs = "minChargeStateToUse" === ds ? this.getMetaInfo(ss).rootName : this.getItemName(ss),
            fs = this.options.get((0, Tf.g)(xs, ds));
          if (null !== fs && void 0 !== fs) return fs
        }
        return this.defaultStat(ss, ds, this.statOf(ds))
      }
      getDisplayName(ss) {
        return this.getItemStat(ss, "displayName")
      }
      getDefaultItemStat(ss, ds) {
        return this.defaultStat(ss, ds, this.statOf(ds))
      }
      statOf(ss) {
        const ds = af[ss];
        return void 0 === ds && function(ss, ds) {
          throw new Error(`ClientApi.${ss} is not available yet in the wasm client (${ds})`)
        }(`getItemStat("${ss}")`, `a table of the stat: the wasm client answers ${Object.keys(af).join(", ")}`), ds
      }
      defaultStat(ss, ds, xs) {
        const fs = this.idOf(ss),
          Bs = void 0 === fs ? void 0 : xs(this.props, fs);
        return null !== Bs && void 0 !== Bs || "displayName" !== ds ? Bs : this.getItemName(ss)
      }
      getClientOption(ss) {
        return this.options.get(ss)
      }
      getGunStats(ss) {
        return this.getClientOption(`${ss}GunStats`)
      }
      watchClientOption(ss, ds) {
        return this.options.subscribe(ss, ds)
      }
      isSolidBlockId(ss) {
        var ds;
        return 0 !== ((null !== (ds = this.props.blockFlags[ss]) && void 0 !== ds ? ds : 0) & Ls.y.Solid)
      }
      isStackableId(ss) {
        return Af(this.props, ss)
      }
      isFluidBlockId(ss) {
        var ds;
        return 0 !== ((null !== (ds = this.props.blockFlags[ss]) && void 0 !== ds ? ds : 0) & Ls.y.Fluid)
      }
      canPlaceOverBlockId(ss) {
        var ds;
        return 0 !== ((null !== (ds = this.props.blockFlags[ss]) && void 0 !== ds ? ds : 0) & Ls.y.PlaceOver)
      }
      attachedTopOf(ss) {
        var ds;
        return null !== (ds = this.props.blockAttachedTops[ss]) && void 0 !== ds ? ds : 0
      }
      isDroplessBlockId(ss) {
        return (0, ex.dropsNothing)(ss)
      }
    }

    function Qf(ss, ds) {
      const xs = new Map;
      return (fs, Bs) => {
        const Gs = ds.idOf(fs),
          Ys = void 0 === Gs ? null : (fs => {
            let Bs = xs.get(fs);
            if (void 0 === Bs) {
              const Gs = ss.queries.salvageRecipe(fs),
                Ys = new DataView(ss.memory().buffer, ss.scratch(), Gs),
                Xs = [];
              for (let ss = 0; ss + Ls.Pd.BYTES <= Gs; ss += Ls.Pd.BYTES) Xs.push(Object.freeze({
                item: ds.nameOfId(Ls.Pd.item(Ys, ss)),
                amt: Ls.Pd.amount(Ys, ss)
              }));
              Bs = 0 === Xs.length ? null : Object.freeze(Xs), xs.set(fs, Bs)
            }
            return Bs
          })(Gs);
        if (null === Ys || void 0 === Bs) return Ys;
        const Xs = Bs <= 0 ? 1 : Bs;
        return Ys.map((ss => {
          let {
            item: ds,
            amt: xs
          } = ss;
          return {
            item: ds,
            amt: xs * Xs
          }
        }))
      }
    }
    var kf = xs(39193),
      Pf = xs(36638),
      nf = xs(36843),
      Mf = xs(10999),
      tf = xs(39662),
      hf = xs(44477),
      Df = xs(53946);
    const sJ = -1,
      jJ = new Uint8Array(0),
      dJ = new TextEncoder;

    function xJ(ss) {
      if (null === ss) return null;
      const ds = dJ.encode(ss);
      return ds.byteLength < Ks.Rc ? ds : ds.subarray(0, Ks.Rc - 1)
    }
    class fJ {
      constructor(ss) {
        this.deps = ss, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = sJ, this.keyframesSettled = !1, this.reloadFrom = sJ
      }
      reloadKeyframes() {
        var ss, ds;
        this.keyframesVersion = sJ, this.reloadFrom = null !== (ss = null === (ds = this.view()) || void 0 === ds ? void 0 : ds.version) && void 0 !== ss ? ss : sJ
      }
      setPlayback(ss) {
        const ds = 1 === this.deps.core.dXs(ss);
        return ds && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = sJ, this.reloadFrom = sJ), ds
      }
      async open(ss, ds) {
        const xs = await this.deps.replay.open(ss, ds);
        return "opening" === xs && (this.reloadKeyframes(), this.deps.recorder.prefetch()), xs
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ss)), ds)
      }
      setSpeed(ss) {
        this.deps.replay.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.replay.setCameraMode(Df.c.indexOf(ss))
      }
      view() {
        var ss;
        const ds = Ls.s.replayViewPtr(this.deps.apiView(), 0);
        if (0 === ds) return this.lastView = null, null;
        const xs = new DataView(this.deps.buffer(), ds, Ls.Kd.BYTES),
          fs = Ls.Kd.version(xs, 0),
          Bs = this.lastView;
        if (null !== Bs && Bs.version === fs) return Bs;
        const Gs = Ls.Kd.markIn(xs, 0),
          Ys = {
            version: fs,
            state: Ls.Kd.state(xs, 0),
            cameraMode: null !== (ss = Df.c[Ls.Kd.cameraMode(xs, 0)]) && void 0 !== ss ? ss : "recording",
            zE: Ls.Kd.zE(xs, 0),
            totalTicks: Ls.Kd.totalTicks(xs, 0),
            speed: Ls.Kd.speed(xs, 0),
            mark: Gs === Ls.Hd ? null : {
              inTick: Gs,
              outTick: Ls.Kd.markOut(xs, 0)
            },
            editVersion: Ls.Kd.editVersion(xs, 0)
          };
        return this.lastView = Ys, Ys
      }
      keyframes() {
        const ss = this.view();
        if (null === ss) return [];
        ss.version !== this.reloadFrom && (this.reloadFrom = sJ);
        const ds = this.reloadFrom === sJ && ss.state !== Ks.xd.Cropping && ss.state !== Ks.xd.None,
          xs = ds ? ss.editVersion : ss.version;
        if (xs === this.keyframesVersion && ds === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: fs
        } = this.deps, Bs = fs.zYs(), Gs = fs.wV(), Ys = [];
        if (0 !== Gs && Bs > 0) {
          const ss = new DataView(this.deps.buffer(), Gs, Bs * Ks.zc);
          for (let ds = 0; ds < Bs; ds++) {
            const xs = ds * Ks.zc,
              fs = ds => ss.getFloat64(xs + ds, !0);
            Ys.push({
              zE: ss.getUint32(xs + Ks.Nc, !0),
              position: [fs(Ks.Kc), fs(Ks.Kc + 8), fs(Ks.Kc + 16)],
              direction: [fs(Ks.Dc), fs(Ks.Dc + 8), fs(Ks.Dc + 16)],
              easing: [fs(Ks.Gc), fs(Ks.Gc + 8), fs(Ks.Gc + 16), fs(Ks.Gc + 24)]
            })
          }
        }
        return this.keyframesVersion = xs, this.keyframesSettled = ds, this.lastKeyframes = Ys, Ys
      }
      addKeyframe() {
        const ss = this.deps.apiView(),
          ds = [Ls.s.eye(ss, 0, 0), Ls.s.eye(ss, 0, 1), Ls.s.eye(ss, 0, 2)];
        return this.deps.replay.addKeyframe(ds, function(ss, ds) {
          const xs = Math.cos(ds);
          return [xs * Math.sin(ss), -Math.sin(ds), xs * Math.cos(ss)]
        }(Ls.s.heading(ss, 0), Ls.s.pitch(ss, 0)))
      }
      setKeyframe(ss) {
        return this.deps.replay.setKeyframe(ss.zE, Float64Array.from([...ss.position, ...ss.direction, ...ss.easing]))
      }
      moveKeyframe(ss, ds) {
        return this.deps.replay.moveKeyframe(ss, ds)
      }
      deleteKeyframes(ss, ds) {
        return this.deps.replay.deleteKeyframes(ss, ds)
      }
      setMark(ss) {
        var ds, xs;
        return this.deps.replay.setMark(null !== (ds = null === ss || void 0 === ss ? void 0 : ss.inTick) && void 0 !== ds ? ds : -1, null !== (xs = null === ss || void 0 === ss ? void 0 : ss.outTick) && void 0 !== xs ? xs : -1)
      }
      crop(ss, ds) {
        const xs = this.deps.replay.crop(ss, ds);
        return xs && this.reloadKeyframes(), xs
      }
      save(ss) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ss)
      }
      recorderControl(ss) {
        this.deps.recorder.control(ss)
      }
      recorderPrefs(ss, ds) {
        this.deps.recorder.prefs(ss, ds)
      }
      recorderOption(ss, ds) {
        const xs = this.deps.cmd();
        return null !== xs && (0, Ls.zf)(xs, 0, ss, null === ds ? jJ : dJ.encode(ds))
      }
      recordFlyingText(ss, ds, xs, fs) {
        const Bs = this.deps.cmd(),
          Gs = Math.max(0, Math.min(4294967295, Math.round(fs)));
        return null !== Bs && (0, Ls.uf)(Bs, 0, ds, xs, Gs, dJ.encode(ss))
      }
      recordPlayerKilled(ss, ds, xs, fs) {
        const Bs = this.deps.cmd();
        return null !== Bs && (0, Ls.Af)(Bs, 0, ss, ds, Math.max(0, xs), dJ.encode(fs))
      }
      recordKillfeed(ss, ds, xs) {
        var fs, Bs;
        const Gs = this.deps.cmd(),
          Ys = function(ss) {
            const ds = ss.reduce(((ss, ds) => {
                var xs;
                return ss + wx.Bb + (null !== (xs = null === ds || void 0 === ds ? void 0 : ds.byteLength) && void 0 !== xs ? xs : 0)
              }), 0),
              xs = new Uint8Array(ds),
              fs = new DataView(xs.buffer);
            let Bs = 0;
            for (const Ys of ss) {
              var Gs;
              fs.setUint16(Bs, null !== (Gs = null === Ys || void 0 === Ys ? void 0 : Ys.byteLength) && void 0 !== Gs ? Gs : Ks.Rc, !0), Bs += wx.Bb, null !== Ys && (xs.set(Ys, Bs), Bs += Ys.byteLength)
            }
            return xs
          }([xJ(ss.name), xJ(ss.colour), xJ(ds.name), xJ(ds.colour), xJ(xs)]);
        return null !== Gs && (0, Ls.yf)(Gs, 0, null !== (fs = ss.id) && void 0 !== fs ? fs : Ls.Wc, null !== (Bs = ds.id) && void 0 !== Bs ? Bs : Ls.Wc, Ys)
      }
      recorderSession(ss, ds) {
        this.deps.recorder.session({
          session: ds,
          lobbyType: ss.lobbyType,
          game: ss.gameNameWithVariation,
          lobby: ss.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.TYs()
      }
      filePartDone(ss, ds) {
        this.deps.recorder.filePartDone(ss, ds)
      }
      fileDone(ss) {
        this.deps.recorder.fileDone(ss)
      }
    }
    const JJ = -2147483648;
    class BJ {
      constructor(ss) {
        var ds;
        this.deps = ss, this.state = gx.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ds = ss.now) && void 0 !== ds ? ds : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ss, ds, xs;
        return null === (ss = null === (ds = (xs = this.deps).live) || void 0 === ds ? void 0 : ds.call(xs)) || void 0 === ss || ss
      }
      activated(ss) {
        var ds, xs;
        this.live && (this.viewerShown(!0 === (null === (ds = (xs = this.deps).viewerOpen) || void 0 === ds ? void 0 : ds.call(xs))), this.deps.client.recorderSession(ss, (0, Df.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ss, ds;
        this.live && (this.state.recording || !0 !== (null === (ss = (ds = this.deps).viewerOpen) || void 0 === ss ? void 0 : ss.call(ds))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Ks.ed.ToggleRecording)) : this.deps.notify(Mf.c.appCantSave) : this.deps.notify(Mf.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Ks.ed.SaveClip) : this.deps.notify(Mf.c.appCantSave) : this.deps.notify(Mf.c.clippingNotOn)
      }
      viewerShown(ss) {
        this.live && this.deps.client.recorderControl(ss ? Ks.ed.ViewerOpened : Ks.ed.ViewerClosed)
      }
      setPrefs(ss, ds) {
        if (this.live) {
          const xs = ss && this.deps.canDownload();
          xs && this.releaseOptions(), this.deps.client.recorderPrefs(xs, ds)
        }
      }
      setAllOptions(ss) {
        var ds;
        this.live && (null === (ds = this.heldOptions) || void 0 === ds || ds.clear(), ss.forEach(((ss, ds) => {
          this.sendOption(ds, ss)
        })))
      }
      setOption(ss, ds) {
        this.live && (this.heldOptions ? this.heldOptions.set(ss, ds) : this.sendOption(ss, ds))
      }
      releaseOptions() {
        const ss = this.heldOptions;
        if (ss) {
          this.heldOptions = null;
          for (const [ds, xs] of ss) this.sendOption(ds, xs)
        }
      }
      sendOption(ss, ds) {
        var xs;
        this.deps.client.recorderOption(ss, void 0 === ds || null === ds ? null : null !== (xs = JSON.stringify(ds)) && void 0 !== xs ? xs : null)
      }
      recordFlyingText(ss, ds, xs, fs) {
        this.live && this.deps.client.recordFlyingText(ss, ds, xs, fs)
      }
      recordPlayerKilled(ss, ds, xs, fs) {
        this.live && this.deps.client.recordPlayerKilled(ss, ds, xs, fs)
      }
      recordKillfeed(ss, ds, xs) {
        this.live && this.deps.client.recordKillfeed(ss, ds, xs)
      }
      zE() {
        let ss = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ss = {
            ...ss,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const ds = Math.floor((this.now() - this.recordingSince) / 1e3);
          ds !== ss.seconds && (ss = {
            ...ss,
            seconds: ds
          })
        }
        this.set(ss)
      }
      onEvent(ss) {
        var ds, xs;
        const {
          notify: fs
        } = this.deps, Bs = Mf.c;
        switch (ss.what) {
          case Ks.ad.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), fs(Bs.recordingStarted);
            break;
          case Ks.ad.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && fs(Bs.recordingStopped), this.saveState(Ks.pd.Recording, "saving");
            break;
          case Ks.ad.RecordingDiscarded:
            this.stopRecording(), fs(Bs.recordingDiscarded);
            break;
          case Ks.ad.RecordingTurnedOff:
            this.stopRecording(), fs(Bs.recordingTurnedOff);
            break;
          case Ks.ad.LimitReached:
            this.deps.canDownload() && fs(Bs.limitReached);
            break;
          case Ks.ad.ClipSaved:
            this.saveState(Ks.pd.Clip, "saving");
            break;
          case Ks.ad.ClipEmpty:
            fs(Bs.clipEmpty);
            break;
          case Ks.ad.ClippingNotOn:
            fs(Bs.clippingNotOn);
            break;
          case Ks.ad.Disallowed:
            fs(Bs.disallowed);
            break;
          case Ks.ad.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Ks.ad.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Ks.ad.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Ks.ad.SaveBusy:
            null === (ds = (xs = this.deps).onSaveState) || void 0 === ds || ds.call(xs, ss.kind, "busy"), fs(Bs.saveBusy);
            break;
          case Ks.ad.CloseViewerFirst:
            fs(Bs.closeViewerFirst)
        }
      }
      fileReady(ss, ds) {
        if (!this.deps.canDownload()) return this.saveState(ss, "failed"), void this.deps.notify(Mf.c.appCantSave);
        this.deps.download(ds), this.saveState(ss, "done"), this.deps.notify(ss === Ks.pd.Clip ? Mf.c.clipSaved : Mf.c.recordingSaved)
      }
      failed(ss) {
        this.saveState(ss, "failed"), this.deps.notify(ss === Ks.pd.Clip ? Mf.c.clipFailed : Mf.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(gx.d)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ss, ds) {
        var xs, fs;
        null === (xs = (fs = this.deps).onSaveState) || void 0 === xs || xs.call(fs, ss, ds)
      }
      set(ss) {
        ss !== this.state && (this.state = ss, this.deps.onState(ss))
      }
    }
    const GJ = new TextDecoder;

    function YJ(ss, ds, xs, fs) {
      const Bs = [];
      for (let Gs = 0; Gs < fs; Gs++) {
        if (ds + wx.Bb > xs) return null;
        const fs = ss.getUint16(ds, !0);
        if (ds += wx.Bb, fs !== Ks.Rc) {
          if (ds + fs > xs) return null;
          Bs.push(GJ.decode(new Uint8Array(ss.buffer, ss.byteOffset + ds, fs))), ds += fs
        } else Bs.push(null)
      }
      return ds === xs ? Bs : null
    }

    function XJ(ss, ds) {
      let xs = new DataView(new ArrayBuffer(0)),
        fs = !0;
      const Bs = {
        replayFailed: (ds, xs, fs) => {
          ss.replayFailed({
            reason: ds,
            code: xs,
            version: fs
          })
        },
        replayOption: (ds, Bs, Gs, Ys) => {
          const Xs = function(ss, ds, xs, fs) {
            switch (ds) {
              case Ks.sd.Cleared:
                return 0 === fs ? null : void 0;
              case Ks.sd.Text:
                return GJ.decode(new Uint8Array(ss.buffer, ss.byteOffset + xs, fs));
              case Ks.sd.Int:
                return fs === Int32Array.BYTES_PER_ELEMENT ? ss.getInt32(xs, !0) : void 0;
              case Ks.sd.Double:
                return fs === Float64Array.BYTES_PER_ELEMENT ? ss.getFloat64(xs, !0) : void 0;
              default:
                return
            }
          }(xs, Bs, Gs, Ys);
          void 0 !== Xs ? ss.replayOption({
            key: ds,
            value: Xs
          }) : fs = !1
        },
        replayUiEvent: (ds, Bs, Gs, Ys, Xs, rs) => {
          const Es = function(ss, ds, xs, fs, Bs, Gs, Ys) {
            const Xs = Gs + Ys;
            switch (ds) {
              case Ks.td.FlyingText: {
                const Ys = YJ(ss, Gs, Xs, 1);
                return null !== Ys && null !== Ys[0] ? {
                  what: ds,
                  fB: xs,
                  xB: fs,
                  angle: Bs,
                  contentJson: Ys[0]
                } : null
              }
              case Ks.td.PlayerKilled: {
                const fs = YJ(ss, Gs, Xs, 3);
                return fs ? {
                  what: ds,
                  killstreak: xs,
                  dead: fs[0],
                  killer: fs[1],
                  withItem: fs[2]
                } : null
              }
              case Ks.td.Killfeed: {
                const xs = YJ(ss, Gs, Xs, 7);
                return xs ? {
                  what: ds,
                  killerId: xs[0],
                  killerName: xs[1],
                  killerColour: xs[2],
                  victimId: xs[3],
                  victimName: xs[4],
                  victimColour: xs[5],
                  withItem: xs[6]
                } : null
              }
              default:
                return null
            }
          }(xs, ds, Bs, Gs, Ys, Xs, rs);
          null !== Es ? ss.replayUiEvent(Es) : fs = !1
        },
        replayFilePart: (xs, Bs, Gs, Ys) => {
          const Xs = ds();
          Gs + Ys > Xs.byteLength ? fs = !1 : ss.filePart(xs, Bs, new Uint8Array(Xs, Gs, Ys).slice())
        },
        replayFileReady: (ds, xs, fs, Bs) => {
          ss.fileReady({
            save: ds,
            kind: xs,
            parts: fs,
            bytes: Bs
          })
        },
        recorderEvent: (ds, xs, fs) => {
          ss.recorderEvent({
            what: ds,
            kind: xs,
            save: fs
          })
        },
        replayOpened: (ds, fs, Bs) => {
          ss.replayOpened(GJ.decode(new Uint8Array(xs.buffer, xs.byteOffset + fs, Bs)))
        }
      };
      return (ss, ds, Gs, Ys) => !(ss < Ks.W.ReplayFailed || ss > Ks.W.RecorderEvent) && (xs = ds, fs = !0, (0, Ls.ee)(ss, ds, Gs, Ys, Bs) && fs)
    }

    function rJ(ss) {
      let ds = null;
      const xs = XJ(ss, (() => {
        if (null === ds) throw new Error("a recorder event read outside recorderEventReader's call");
        return ds.buffer
      }));
      return (ss, fs) => {
        ds = fs;
        try {
          ! function(ss, ds) {
            const xs = ss.slice(),
              fs = new DataView(xs.buffer);
            for (let Bs = 0; Bs < xs.byteLength;) {
              if (Bs + Ks.V > xs.byteLength) throw new Error(`the recorder module's events end mid-head at ${Bs}`);
              const ss = fs.getUint32(Bs, !0),
                Gs = 65535 & ss,
                Ys = ss >>> 16,
                Xs = Bs + Ks.V;
              if (Xs + Ys > xs.byteLength || !ds(Gs, fs, Xs, Ys)) throw new Error(`the recorder module wrote a malformed event ${Gs} (${Ys} bytes) at ${Bs}`);
              Bs = Xs + (0, Ks.Fe)(Ys)
            }
          }(ss, xs)
        } finally {
          ds = null
        }
      }
    }
    class EJ {
      constructor(ss, ds) {
        this.acks = ss, this.handlers = ds, this.parts = new Map
      }
      onPart(ss, ds, xs) {
        let fs = this.parts.get(ss);
        fs || (fs = [], this.parts.set(ss, fs)), fs[ds] = xs, this.acks.filePartDone(ss, ds)
      }
      onReady(ss) {
        var ds;
        const xs = null !== (ds = this.parts.get(ss.save)) && void 0 !== ds ? ds : [];
        this.parts.delete(ss.save);
        const fs = function(ss, ds, xs) {
          if (ss.length !== ds) return null;
          let fs = 0;
          for (let Ys = 0; Ys < ds; Ys++) {
            if (void 0 === ss[Ys]) return null;
            fs += ss[Ys].byteLength
          }
          if (fs !== xs) return null;
          if (1 === ds) return ss[0];
          const Bs = new Uint8Array(xs);
          let Gs = 0;
          for (const Ys of ss) Bs.set(Ys, Gs), Gs += Ys.byteLength;
          return Bs
        }(xs, ss.parts, ss.bytes);
        this.acks.fileDone(ss.save), null === fs ? this.handlers.fileIncomplete(ss.save, ss.kind) : this.handlers.fileReady(ss.save, ss.kind, fs)
      }
      onDiscarded(ss) {
        this.parts.delete(ss)
      }
    }

    function qJ() {
      return xs.e(80).then((() => xs(67157)))
    }
    class NJ {
      constructor(ss) {
        var ds;
        this.deps = ss, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: xs
        } = ss;
        this.recorder = new BJ({
          client: xs,
          live: () => {
            var ss;
            return !0 !== (null === (ss = this.viewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          viewerOpen: ss.viewerOpen,
          notify: ss.notify,
          download: ds => {
            var xs;
            null === (xs = ss.download) || void 0 === xs || xs.call(ss, ds)
          },
          canDownload: null !== (ds = ss.canDownload) && void 0 !== ds ? ds : () => !0,
          onState: ss.onRecorderState,
          onSaveState: ss.onSaveState
        }), this.parts = new EJ(xs, {
          fileReady: (ss, ds, xs) => {
            var fs;
            ds === Ks.pd.Edited ? null === (fs = this.viewer) || void 0 === fs || fs.saveDone(xs) : this.recorder.fileReady(ds, xs)
          },
          fileIncomplete: (ss, ds) => {
            this.saveFailed(ds)
          }
        });
        const fs = {
          replayFailed: ss => {
            var ds;
            null === (ds = this.viewer) || void 0 === ds || ds.onFailed(ss)
          },
          replayOption: ds => {
            var xs;
            null === (xs = ss.onReplayOption) || void 0 === xs || xs.call(ss, ds)
          },
          replayUiEvent: ds => {
            var xs;
            null === (xs = ss.onReplayUiEvent) || void 0 === xs || xs.call(ss, ds)
          },
          filePart: (ss, ds, xs) => {
            this.parts.onPart(ss, ds, xs)
          },
          fileReady: ss => {
            this.parts.onReady(ss)
          },
          replayOpened: ds => {
            var xs;
            null === (xs = ss.onReplayOpened) || void 0 === xs || xs.call(ss, ds)
          },
          recorderEvent: ss => {
            var ds;
            switch (ss.what) {
              case Ks.ad.FileDiscarded:
                this.parts.onDiscarded(ss.save);
                break;
              case Ks.ad.SaveFailed:
                this.saveFailed(ss.kind);
                break;
              case Ks.ad.SaveBusy:
                if (null !== (ds = this.viewer) && void 0 !== ds && ds.savePending) {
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
        this.sink = function(ss, ds) {
          return {
            onReplayEvent: XJ(ss, ds)
          }
        }(fs, ss.buffer), this.recorderEvents = rJ(fs)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ss;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ss = this.deps.loadViewer) && void 0 !== ss ? ss : qJ)().catch((ss => {
          throw this.viewerChunk = null, ss
        })), this.viewerChunk.then((ss => (this.viewer ??= new ss.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ss, ds;
            null === (ss = (ds = this.deps).onViewerChange) || void 0 === ss || ss.call(ds)
          }
        }), this.viewer))))
      }
      activated(ss) {
        this.recorder.activated(ss)
      }
      afterFrame(ss) {
        try {
          ss > 0 && this.recorder.zE()
        } finally {
          var ds;
          null === (ds = this.viewer) || void 0 === ds || ds.afterFrame()
        }
      }
      end() {
        var ss;
        null === (ss = this.viewer) || void 0 === ss || ss.end()
      }
      saveFailed(ss) {
        var ds;
        ss === Ks.pd.Edited ? null === (ds = this.viewer) || void 0 === ds || ds.saveFailed(!1) : this.recorder.failed(ss)
      }
    }
    var KJ = xs(44376),
      wJ = xs(44394),
      LJ = xs(6620),
      VJ = xs(44539);
    class FJ {
      constructor(ss) {
        this.deps = ss, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ss, ds) {
        if (!this.deps.live() || 0 === ss && 0 === ds) return;
        const xs = (0, os.q)(0, performance.now()),
          fs = this.deps.dragScale();
        (0, VJ.e)((() => {
          (0, os.s)(Ks.wb.MouseDown, 0, 0, 0, xs), (0, os.s)(Ks.wb.MouseMove, 0, ss * fs, ds * fs, 0), (0, os.s)(Ks.wb.MouseUp, 0, 0, 0, xs)
        }))
      }
      move(ss) {
        var ds, xs;
        this.analogue[0] = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.x) && void 0 !== ds ? ds : 0, this.analogue[1] = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.y) && void 0 !== xs ? xs : 0, this.send()
      }
      holdVertical(ss, ds) {
        const xs = "freeCamUp" === ss ? Ls.Rb.Up : Ls.Rb.Down;
        this.keys = ds ? this.keys | xs : this.keys & ~xs, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ss = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ss && !(0, Ls.xe)(ss, 0, this.analogue, this.keys)
      }
    }
    var iJ = xs(5461),
      OJ = xs(1183),
      pJ = xs(910),
      uJ = xs(117),
      gJ = xs(36580),
      eJ = xs(1156),
      RJ = xs(10927);

    function SJ() {
      const ss = fs.c.get("clientEscMenuOptions"),
        ds = (0, OJ.H)(ss);
      return {
        mouse: (0, uJ.isMobile)() ? ds : ss.mouseSensitivity,
        touch: ds,
        fovPercent: (0, OJ.p)(ss)
      }
    }

    function bJ() {
      const ss = fs.c.get("clientEscMenuOptions"),
        ds = fs.c.get("isTouchScreen") ? (0, OJ.H)(ss) : ss.mouseSensitivity,
        xs = SJ().mouse;
      return xs > 0 ? ds / xs : 1
    }

    function WJ(ss) {
      const ds = () => {
        ss.setSoundPrefs(fs.c.get("soundVolume"), fs.c.get("soundOnFromAd"))
      };
      let xs = null;
      const Bs = () => {
        const {
          showFog: ds,
          enableLighting: Bs,
          fogChunkDistance: Gs,
          chunkFadeIn: Ys
        } = fs.c.get("clientEscMenuOptions"), Xs = {
          showFog: ds,
          lighting: Bs,
          fogChunks: Gs,
          chunkFade: Ys,
          cellLight: (0, iJ.o)("cellLight") ? (0, iJ.o)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        xs && (0, Ks.re)(xs) === (0, Ks.re)(Xs) && xs.fogChunks === Gs || (xs = Xs, ss.setEnvPrefs(xs))
      };
      let Gs = null;
      const Xs = () => {
        const ds = function() {
          const ss = fs.c.get("clientEscMenuOptions");
          return {
            nametagsHidden: fs.c.get("areNametagsHidden"),
            crouchToggle: ss.crouchIsToggle,
            bhopDisabled: ss.disableBunnyHopping,
            disableBobbing: ss.disableBobbing,
            hitFreezeOff: !ss.hitFreeze,
            hitFreezeFull: ss.hitFreezeFull,
            ezTowering: ss.ezTowering ? (0, pJ.f)() : null,
            ezBridging: ss.ezBridging,
            showChunkBorders: ss.showChunkBorders,
            touchWalk: !(0, RJ.f)(),
            edgeGuard: ss.touchEdgeGuard,
            edgeGuardLong: (0, eJ.e)(),
            nametagCutDistance: (0, gJ.f)()
          }
        }();
        (0, cs.ye)(Gs, ds) || (Gs = ds, ss.setUiPrefs(ds))
      };
      let rs = null;
      const Es = () => {
        const ds = SJ();
        (0, cs.ye)(rs, ds) || (rs = ds, ss.setLookPrefs(ds))
      };
      ds(), Bs(), Xs(), Es();
      const qs = [(0, Ys.m)("appManagerUpdated|soundVolume", ds), (0, Ys.m)("appManagerUpdated|soundOnFromAd", ds), (0, Ys.m)("appManagerUpdated|clientEscMenuOptions", (() => {
        Bs(), Xs(), Es()
      })), (0, Ys.m)(RJ.d, Xs), (0, Ys.m)("appManagerUpdated|enabledDebugFeatures", Bs), (0, Ys.m)("appManagerUpdated|areNametagsHidden", Xs), (0, Ys.m)("appManagerUpdated|showDistantNametags", Xs), (0, OJ.K)(Es)];
      return () => {
        for (const ss of qs) ss()
      }
    }
    var cJ = xs(44513),
      HJ = xs(44516);
    var vJ = (0, HJ.d)("lend"),
      UJ = (0, HJ.d)("starting"),
      TJ = (0, HJ.d)("generation"),
      yJ = (0, HJ.d)("end");
    class ZJ {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, yJ, {
          value: CJ
        }), Object.defineProperty(this, vJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, UJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, TJ, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, cJ.e)(this, vJ)[vJ] || (0, cJ.e)(this, UJ)[UJ]
      }
      async start(ss) {
        if (this.active) return "busy";
        const ds = (0, cJ.e)(this, TJ)[TJ];
        (0, cJ.e)(this, UJ)[UJ] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, cJ.e)(this, UJ)[UJ] = !1
        }
        if (ds !== (0, cJ.e)(this, TJ)[TJ]) return "refused";
        const xs = this.deps.beginSave();
        if (!xs) return "refused";
        const fs = Number(BigInt.asUintN(32, ss)),
          Bs = Number(BigInt.asUintN(32, ss >> 32n));
        let Gs = "refused";
        return this.deps.recorderCall(((ss, ds) => {
          const Ys = xs.editState,
            Xs = ss.stage(Ys.length);
          0 !== Xs ? (new Uint8Array(ds.buffer, Xs, Ys.length).set(Ys), ss.zXs(xs.headLen, fs, Bs) && (Gs = "sealing")) : Gs = "tooLarge"
        }), !0), "sealing" !== Gs ? (xs.end(), Gs) : ((0, cJ.e)(this, vJ)[vJ] = xs, "sealing")
      }
      beforeRecorderStep() {
        const ss = (0, cJ.e)(this, vJ)[vJ];
        if (!ss) return null;
        let ds = -1,
          xs = 0;
        if (!this.deps.recorderCall((ss => {
            ds = ss.aXs(), ds > 0 && (xs = ss.lXs())
          }))) return (0, cJ.e)(this, yJ)[yJ](ss, "stopped");
        if (ds < 0) return (0, cJ.e)(this, yJ)[yJ](ss, "read");
        if (0 === ds) return null;
        const fs = ss.head(xs, ds);
        let Bs = !1;
        if (fs && this.deps.recorderCall(((ss, xs) => {
            const Gs = ss.stage(ds);
            0 !== Gs && (new Uint8Array(xs.buffer, Gs, ds).set(fs), Bs = !0)
          }), !0), Bs) return null;
        const Gs = ss.givenUp();
        this.deps.recorderCall((ss => {
          ss.oXs()
        }));
        const Ys = (0, cJ.e)(this, yJ)[yJ](ss, Gs ? "givenUp" : "stopped");
        return Gs && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Ys
      }
      stop() {
        (0, cJ.e)(this, TJ)[TJ]++;
        const ss = (0, cJ.e)(this, vJ)[vJ];
        ss && (this.deps.recorderCall((ss => {
          ss.oXs()
        })), (0, cJ.e)(this, yJ)[yJ](ss, "stopped"))
      }
    }

    function CJ(ss, ds) {
      return (0, cJ.e)(this, vJ)[vJ] = null, ss.end(), ds
    }

    function AJ(ss, ds) {
      const xs = new Uint8Array(4),
        fs = new DataView(xs.buffer);
      return fs.setUint8(0, ss ? 1 : 0), fs.setUint16(2, Math.max(0, Math.min(65535, Math.round(ds))), !0), xs
    }

    function zJ(ss, ds) {
      return ss > function(ss) {
        return 16777216 + 314572.8 * Math.max(0, ss)
      }(ds) + 33554432
    }
    let aJ = null;

    function lJ(ss) {
      return aJ ??= async function(ss) {
        const ds = ss.loadInFlight();
        ds && await ds.catch((() => {}));
        if (ss.trapped()) return "trapped";
        if (ss.busy() || !zJ(ss.memoryBytes(), ss.clipSeconds())) return "KE";
        ss.unload();
        let xs = !1;
        try {
          xs = await ss.load()
        } catch {
          xs = !1
        }
        if (!xs) return ss.trapped() ? "trapped" : ss.UK() ? "UK" : "failed";
        return "recycled"
      }(ss).finally((() => {
        aJ = null
      })), aJ
    }
    const oJ = "Replay recording couldn't load, so try again.",
      mJ = "Replay recording stopped working, so reload the page to record replays again.",
      IJ = new Set([Ks.ed.ToggleRecording, Ks.ed.SaveClip]);
    var QJ = (0, HJ.d)("bindings"),
      kJ = (0, HJ.d)("module"),
      PJ = (0, HJ.d)("memory"),
      nJ = (0, HJ.d)("trapped"),
      MJ = (0, HJ.d)("UK"),
      tJ = (0, HJ.d)("recycleDue"),
      hJ = (0, HJ.d)("loading"),
      DJ = (0, HJ.d)("generation"),
      sB = (0, HJ.d)("viewDrawn"),
      jB = (0, HJ.d)("clip"),
      dB = (0, HJ.d)("session"),
      xB = (0, HJ.d)("control"),
      fB = (0, HJ.d)("deferred"),
      JB = (0, HJ.d)("coreU8"),
      BB = (0, HJ.d)("coreU32"),
      GB = (0, HJ.d)("moduleU8"),
      YB = (0, HJ.d)("edited"),
      XB = (0, HJ.d)("sendSession"),
      rB = (0, HJ.d)("checkNotInEvents"),
      EB = (0, HJ.d)("clipping"),
      qB = (0, HJ.d)("busy"),
      NB = (0, HJ.d)("use"),
      KB = (0, HJ.d)("ensureLoaded"),
      wB = (0, HJ.d)("loadOnce"),
      LB = (0, HJ.d)("recycleAfterStep"),
      VB = (0, HJ.d)("settleRecycle"),
      FB = (0, HJ.d)("load"),
      iB = (0, HJ.d)("attach"),
      OB = (0, HJ.d)("resendHeld"),
      pB = (0, HJ.d)("recycle"),
      uB = (0, HJ.d)("send"),
      gB = (0, HJ.d)("unload"),
      eB = (0, HJ.d)("dropModule"),
      RB = (0, HJ.d)("coreBytes"),
      SB = (0, HJ.d)("coreWords"),
      bB = (0, HJ.d)("moduleBytes"),
      WB = (0, HJ.d)("loadFailed"),
      cB = (0, HJ.d)("call"),
      HB = (0, HJ.d)("guard"),
      vB = (0, HJ.d)("trapOn");
    class UB {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, vB, {
          value: xG
        }), Object.defineProperty(this, HB, {
          value: dG
        }), Object.defineProperty(this, cB, {
          value: jG
        }), Object.defineProperty(this, WB, {
          value: sG
        }), Object.defineProperty(this, bB, {
          value: DB
        }), Object.defineProperty(this, SB, {
          value: hB
        }), Object.defineProperty(this, RB, {
          value: tB
        }), Object.defineProperty(this, eB, {
          value: MB
        }), Object.defineProperty(this, gB, {
          value: nB
        }), Object.defineProperty(this, uB, {
          value: PB
        }), Object.defineProperty(this, pB, {
          value: kB
        }), Object.defineProperty(this, OB, {
          value: QB
        }), Object.defineProperty(this, iB, {
          value: IB
        }), Object.defineProperty(this, FB, {
          value: mB
        }), Object.defineProperty(this, VB, {
          value: oB
        }), Object.defineProperty(this, LB, {
          value: lB
        }), Object.defineProperty(this, wB, {
          value: aB
        }), Object.defineProperty(this, KB, {
          value: zB
        }), Object.defineProperty(this, NB, {
          value: AB
        }), Object.defineProperty(this, qB, {
          value: CB
        }), Object.defineProperty(this, EB, {
          value: ZB
        }), Object.defineProperty(this, rB, {
          value: yB
        }), Object.defineProperty(this, XB, {
          value: TB
        }), Object.defineProperty(this, QJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, nJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, MJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, tJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DJ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, sB, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, jB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, BB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GB, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YB, {
          writable: !0,
          value: void 0
        }), (0, cJ.e)(this, YB)[YB] = new ZJ({
          ensureLoaded: () => (0, cJ.e)(this, KB)[KB](),
          recorderCall: (ss, ds) => {
            ds && (0, cJ.e)(this, rB)[rB]("an edited save's stage");
            const xs = (0, cJ.e)(this, cB)[cB](((ds, xs) => (ss(ds, xs), !0)));
            return null !== xs && void 0 !== xs && xs
          },
          beginSave: ss.beginSave,
          givenUp: ss.givenUp
        })
      }
      get active() {
        return null !== (0, cJ.e)(this, kJ)[kJ]
      }
      get trapped() {
        return (0, cJ.e)(this, nJ)[nJ]
      }
      get loading() {
        return null !== (0, cJ.e)(this, hJ)[hJ]
      }
      prefetch() {
        (0, cJ.e)(this, MJ)[MJ] || (0, cJ.e)(this, nJ)[nJ] || (0, cJ.e)(this, kJ)[kJ] || (0, cJ.e)(this, hJ)[hJ] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, cJ.e)(this, sB)[sB] = !0, (0, cJ.e)(this, EB)[EB]() && (0, cJ.e)(this, NB)[NB]()
      }
      prefs(ss, ds) {
        (0, cJ.e)(this, jB)[jB] = {
          on: ss,
          seconds: ds
        }, (0, cJ.e)(this, uB)[uB](Ks.$c.Prefs, AJ(ss, ds)), ss && (0, cJ.e)(this, sB)[sB] && (0, cJ.e)(this, NB)[NB]()
      }
      control(ss) {
        const ds = function(ss) {
          return new Uint8Array([ss, 0, 0, 0])
        }(ss);
        if (IJ.has(ss)) {
          if (!(0, cJ.e)(this, nJ)[nJ]) return (0, cJ.e)(this, kJ)[kJ] ? void(0, cJ.e)(this, uB)[uB](Ks.$c.Control, ds) : ((0, cJ.e)(this, xB)[xB] = ds, void(0, cJ.e)(this, NB)[NB]());
          this.deps.failed(mJ)
        } else(0, cJ.e)(this, MJ)[MJ] || this.deps.coreCommand(Ks.$c.Control, ds)
      }
      session(ss) {
        (0, cJ.e)(this, dB)[dB] = ss, (0, cJ.e)(this, XB)[XB](ss)
      }
      filePartDone(ss, ds) {
        (0, cJ.e)(this, uB)[uB](Ks.$c.FilePartDone, function(ss, ds) {
          const xs = new Uint8Array(8),
            fs = new DataView(xs.buffer);
          return fs.setUint32(0, ss, !0), fs.setUint32(4, ds, !0), xs
        }(ss, ds))
      }
      fileDone(ss) {
        return (0, cJ.e)(this, uB)[uB](Ks.$c.FileDone, function(ss) {
          const ds = new Uint8Array(4);
          return new DataView(ds.buffer).setUint32(0, ss, !0), ds
        }(ss)), (0, cJ.e)(this, LB)[LB]()
      }
      saveEdited(ss) {
        return (0, cJ.e)(this, rB)[rB]("saveEdited"), (0, cJ.e)(this, YB)[YB].start(ss)
      }
      afterFrame() {
        if (!(0, cJ.e)(this, kJ)[kJ]) return;
        "read" === (0, cJ.e)(this, YB)[YB].beforeRecorderStep() && (0, cJ.e)(this, LB)[LB]();
        const ss = (0, cJ.e)(this, tJ)[tJ];
        (0, cJ.e)(this, tJ)[tJ] = null;
        const ds = (0, cJ.e)(this, kJ)[kJ],
          xs = (0, cJ.e)(this, PJ)[PJ];
        if (!ds || !xs) return void(null === ss || void 0 === ss || ss.resolve((0, cJ.e)(this, nJ)[nJ] ? "trapped" : "KE"));
        const {
          core: fs
        } = this.deps, Bs = fs.vYs(2);
        let Gs, Ys, Xs, rs, Es = 0,
          qs = 0;
        if (0 !== Bs) {
          var Ns, Ks;
          const ss = (0, cJ.e)(this, SB)[SB]();
          Es = null !== (Ns = ss[Bs >>> 2]) && void 0 !== Ns ? Ns : 0, qs = null !== (Ks = ss[1 + (Bs >>> 2)]) && void 0 !== Ks ? Ks : 0
        }
        try {
          if (qs > 0) {
            const ss = ds.feed(qs);
            0 !== ss && (0, cJ.e)(this, bB)[bB](xs).set((0, cJ.e)(this, RB)[RB]().subarray(Es, Es + qs), ss)
          }
          Gs = ds.step(), Ys = ds.QXs(), Xs = ds.kXs(), rs = ds.PXs()
        } catch (ws) {
          if (!(0, cJ.e)(this, vB)[vB](ws)) throw null === ss || void 0 === ss || ss.resolve("KE"), ws;
          return void(null === ss || void 0 === ss || ss.resolve("trapped"))
        }
        if (Gs > 0) {
          const ss = fs.cYs(2, Gs);
          0 !== ss && (0, cJ.e)(this, RB)[RB]().set((0, cJ.e)(this, bB)[bB](xs).subarray(Ys, Ys + Gs), ss)
        }
        if (Xs > 0) {
          (0, cJ.e)(this, fB)[fB] = [];
          try {
            this.deps.events(new Uint8Array(xs.buffer, rs, Xs), xs)
          } catch (ws) {
            throw null === ss || void 0 === ss || ss.resolve("KE"), ws
          } finally {
            const ss = (0, cJ.e)(this, fB)[fB];
            (0, cJ.e)(this, fB)[fB] = null;
            for (const [ds, xs] of ss)(0, cJ.e)(this, uB)[uB](ds, xs)
          }
        }
        if (!(0, cJ.e)(this, EB)[EB]() && !(0, cJ.e)(this, qB)[qB]()) return (0, cJ.e)(this, gB)[gB](), void(null === ss || void 0 === ss || ss.resolve("KE"));
        null === ss || void 0 === ss || ss.resolve((0, cJ.e)(this, pB)[pB]())
      }
      dispose() {
        (0, cJ.e)(this, MJ)[MJ] = !0, (0, cJ.e)(this, gB)[gB]()
      }
    }

    function TB(ss) {
      (0, cJ.e)(this, uB)[uB](Ks.$c.Session, function(ss) {
        const ds = new TextEncoder,
          xs = ds.encode(ss.game).subarray(0, 65535),
          fs = ds.encode(ss.lobby).subarray(0, 65535),
          Bs = new Uint8Array(22 + xs.length + 2 + fs.length),
          Gs = new DataView(Bs.buffer);
        Gs.setFloat64(0, ss.unixMs, !0), Gs.setBigUint64(8, BigInt.asUintN(64, ss.session), !0), Gs.setUint8(16, ss.lobbyType);
        let Ys = 20;
        for (const Xs of [xs, fs]) Gs.setUint16(Ys, Xs.length, !0), Bs.set(Xs, Ys + 2), Ys += 2 + Xs.length;
        return Bs
      }({
        ...ss,
        unixMs: this.deps.unixNow()
      }))
    }

    function yB(ss) {
      false
    }

    function ZB() {
      var ss, ds;
      return null !== (ss = null === (ds = (0, cJ.e)(this, jB)[jB]) || void 0 === ds ? void 0 : ds.on) && void 0 !== ss && ss
    }

    function CB() {
      const ss = (0, cJ.e)(this, kJ)[kJ];
      let ds = !0;
      if (ss) try {
        ds = ss.busy()
      } catch (xs) {
        if (!(0, cJ.e)(this, vB)[vB](xs)) throw xs
      }
      return ds || (0, cJ.e)(this, YB)[YB].active
    }
    async function AB() {
      !(0, cJ.e)(this, MJ)[MJ] && this.deps.allowed() ? await (0, cJ.e)(this, KB)[KB]() : (0, cJ.e)(this, xB)[xB] = null
    }

    function zB() {
      return (0, cJ.e)(this, nJ)[nJ] || (0, cJ.e)(this, MJ)[MJ] ? Promise.resolve(!1) : (0, cJ.e)(this, kJ)[kJ] ? Promise.resolve(!0) : ((0, cJ.e)(this, hJ)[hJ] ??= (0, cJ.e)(this, wB)[wB](), (0, cJ.e)(this, hJ)[hJ])
    }
    async function aB() {
      let ss = !1;
      try {
        return ss = await (0, cJ.e)(this, FB)[FB](), ss
      } finally {
        ss || ((0, cJ.e)(this, xB)[xB] = null), (0, cJ.e)(this, hJ)[hJ] = null
      }
    }

    function lB() {
      if (!(0, cJ.e)(this, kJ)[kJ]) return Promise.resolve((0, cJ.e)(this, nJ)[nJ] ? "trapped" : "KE");
      if (!(0, cJ.e)(this, tJ)[tJ]) {
        let ss = () => {};
        const ds = new Promise((ds => {
          ss = ds
        }));
        (0, cJ.e)(this, tJ)[tJ] = {
          promise: ds,
          resolve: ss
        }
      }
      return (0, cJ.e)(this, tJ)[tJ].promise
    }

    function oB(ss) {
      const ds = (0, cJ.e)(this, tJ)[tJ];
      (0, cJ.e)(this, tJ)[tJ] = null, null === ds || void 0 === ds || ds.resolve(ss)
    }
    async function mB() {
      let ss = (0, cJ.e)(this, QJ)[QJ];
      if (!ss) {
        const ds = (0, cJ.e)(this, DJ)[DJ];
        try {
          ss = await this.deps.load()
        } catch (xs) {
          return ds === (0, cJ.e)(this, DJ)[DJ] && await (0, cJ.e)(this, WB)[WB](xs), !1
        }
        if (ds !== (0, cJ.e)(this, DJ)[DJ]) return this.deps.unload(), !1;
        const fs = ss,
          Bs = (0, cJ.e)(this, HB)[HB]((() => fs.aYs()));
        if (void 0 === Bs) return !1;
        const Gs = this.deps.core.lYs();
        if (Bs !== Gs) return await (0, cJ.e)(this, WB)[WB](new Error(`recorder port version ${Bs}, the core's ${Gs}`)), !1;
        (0, cJ.e)(this, QJ)[QJ] = ss
      }
      const ds = ss;
      try {
        if (!(0, cJ.e)(this, HB)[HB]((() => ((0, cJ.e)(this, kJ)[kJ] = new ds.nXs, (0, cJ.e)(this, PJ)[PJ] = ds.mXs(), !0)))) return !1;
        (0, cJ.e)(this, OB)[OB]();
        const ss = (0, cJ.e)(this, xB)[xB];
        return (0, cJ.e)(this, xB)[xB] = null, ss && (0, cJ.e)(this, uB)[uB](Ks.$c.Control, ss), (0, cJ.e)(this, iB)[iB]()
      } catch (xs) {
        return (0, cJ.e)(this, gB)[gB](), await (0, cJ.e)(this, WB)[WB](xs), !1
      }
    }

    function IB() {
      return this.deps.core.HYs(0), 1 === this.deps.core.HYs(1) || ((0, cJ.e)(this, gB)[gB](), this.deps.failed(oJ), !1)
    }

    function QB() {
      (0, cJ.e)(this, jB)[jB] && (0, cJ.e)(this, uB)[uB](Ks.$c.Prefs, AJ((0, cJ.e)(this, jB)[jB].on, (0, cJ.e)(this, jB)[jB].seconds)), (0, cJ.e)(this, dB)[dB] && (0, cJ.e)(this, XB)[XB]((0, cJ.e)(this, dB)[dB])
    }

    function kB() {
      return lJ({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ss, ds;
          return null !== (ss = null === (ds = (0, cJ.e)(this, jB)[jB]) || void 0 === ds ? void 0 : ds.seconds) && void 0 !== ss ? ss : 0
        },
        trapped: () => (0, cJ.e)(this, nJ)[nJ],
        busy: () => (0, cJ.e)(this, qB)[qB](),
        loadInFlight: () => (0, cJ.e)(this, hJ)[hJ],
        UK: () => (0, cJ.e)(this, MJ)[MJ],
        unload: () => {
          (0, cJ.e)(this, gB)[gB]()
        },
        load: () => (0, cJ.e)(this, KB)[KB]()
      })
    }

    function PB(ss, ds) {
      (0, cJ.e)(this, fB)[fB] ? (0, cJ.e)(this, fB)[fB].push([ss, ds]): (0, cJ.e)(this, cB)[cB](((xs, fs) => {
        const Bs = xs.IXs(ds.length);
        0 !== Bs && (new Uint8Array(fs.buffer, Bs, ds.length).set(ds), xs.command(ss, ds.length))
      }))
    }

    function nB() {
      (0, cJ.e)(this, DJ)[DJ]++, (0, cJ.e)(this, VB)[VB]("KE"), (0, cJ.e)(this, YB)[YB].stop(), this.deps.core.HYs(0), (0, cJ.e)(this, eB)[eB](), (0, cJ.e)(this, nJ)[nJ] || ((0, cJ.e)(this, QJ)[QJ] = null, this.deps.unload())
    }

    function MB() {
      (0, cJ.e)(this, cB)[cB]((ss => {
        ss.free()
      })), (0, cJ.e)(this, kJ)[kJ] = null, (0, cJ.e)(this, PJ)[PJ] = null, (0, cJ.e)(this, GB)[GB] = null
    }

    function tB() {
      var ss;
      const ds = this.deps.coreBuffer();
      return (null === (ss = (0, cJ.e)(this, JB)[JB]) || void 0 === ss ? void 0 : ss.buffer) !== ds && ((0, cJ.e)(this, JB)[JB] = new Uint8Array(ds)), (0, cJ.e)(this, JB)[JB]
    }

    function hB() {
      var ss;
      const ds = this.deps.coreBuffer();
      return (null === (ss = (0, cJ.e)(this, BB)[BB]) || void 0 === ss ? void 0 : ss.buffer) !== ds && ((0, cJ.e)(this, BB)[BB] = new Uint32Array(ds, 0, ds.byteLength >>> 2)), (0, cJ.e)(this, BB)[BB]
    }

    function DB(ss) {
      var ds;
      const xs = ss.buffer;
      return (null === (ds = (0, cJ.e)(this, GB)[GB]) || void 0 === ds ? void 0 : ds.buffer) !== xs && ((0, cJ.e)(this, GB)[GB] = new Uint8Array(xs)), (0, cJ.e)(this, GB)[GB]
    }
    async function sG(ss) {
      await this.deps.staleOr(ss, (() => {
        this.deps.failed(oJ)
      }))
    }

    function jG(ss) {
      const ds = (0, cJ.e)(this, kJ)[kJ],
        xs = (0, cJ.e)(this, PJ)[PJ];
      if (ds && xs) return (0, cJ.e)(this, HB)[HB]((() => ss(ds, xs)))
    }

    function dG(ss) {
      if (!(0, cJ.e)(this, nJ)[nJ]) try {
        return ss()
      } catch (ds) {
        if (!(0, cJ.e)(this, vB)[vB](ds)) throw ds;
        return
      }
    }

    function xG(ss) {
      return ss instanceof WebAssembly.RuntimeError && ((0, cJ.e)(this, nJ)[nJ] = !0, (0, cJ.e)(this, kJ)[kJ] = null, (0, cJ.e)(this, PJ)[PJ] = null, (0, cJ.e)(this, GB)[GB] = null, (0, cJ.e)(this, QJ)[QJ] = null, (0, cJ.e)(this, xB)[xB] = null, (0, cJ.e)(this, VB)[VB]("trapped"), this.deps.core.HYs(0), (0, cJ.e)(this, YB)[YB].stop(), this.deps.crash(this.deps.markTrapped(ss)), this.deps.failed(mJ), !0)
    }
    var fG = xs(41991);
    const JG = new Map([
      ["skyblock", () => xs.e(66).then((() => xs(41984)))]
    ]);

    function BG(ss) {
      const ds = JG.get(ss);
      return ds ? ds().then((() => {
        const ds = (0, fG.c)(ss);
        if (!ds) throw new Error(`${ss}'s replay hook module registered no hook`);
        return ds
      })) : null
    }
    class GG {
      constructor(ss) {
        this.deps = ss, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ss) {
        if (this.pending.clear(), ss === this.game && null !== this.hook) return void(this.all = !0);
        const ds = ++this.generation;
        this.game = ss, this.hook = null, this.all = !1;
        const xs = this.deps.loadHook(ss);
        null === xs || void 0 === xs || xs.then((ss => {
          ds === this.generation && (this.hook = ss, this.all = !0)
        }), (ss => {
          ds === this.generation && this.deps.onError(ss)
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
          hook: ds
        } = this;
        if (null === ds || !ss || !this.all && 0 === this.pending.size) return;
        const xs = this.deps.cmd();
        if (null === xs) return;
        const {
          api: fs
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ss,
            count: ds
          } = Gx(fs, this.ids);
          this.ids = ss;
          for (let xs = 0; xs < ds; xs++) this.pending.set(ss[xs], !0)
        }
        const Bs = this.ids = Yx(this.ids, this.pending.size);
        let Gs = 0;
        for (const Es of this.pending.keys()) Bs[Gs++] = Es;
        const Ys = [],
          Xs = Xx(fs, Bs, Gs, ((ss, ds) => {
            null !== ds && Ys.push({
              serverId: ss,
              info: ds,
              spawned: !0 === this.pending.get(ss)
            })
          }));
        if (Xs) {
          this.pending.clear();
          for (const {
              serverId: ss,
              info: fs,
              spawned: Bs
            }
            of Ys) try {
            ds(fs, {
              setFacingTolerance: ds => {
                null === ds && Bs || Wd(xs, ss, ds) || this.pending.set(ss, Bs)
              }
            })
          } catch (rs) {
            this.deps.onError(rs)
          }
        }
      }
    }
    var YG = (0, HJ.d)("bindings"),
      XG = (0, HJ.d)("module"),
      rG = (0, HJ.d)("memory"),
      EG = (0, HJ.d)("trapped"),
      qG = (0, HJ.d)("generation"),
      NG = (0, HJ.d)("loading"),
      KG = (0, HJ.d)("lend"),
      wG = (0, HJ.d)("givenUp"),
      LG = (0, HJ.d)("afterSave"),
      VG = (0, HJ.d)("opens"),
      FG = (0, HJ.d)("saveAskedAt"),
      iG = (0, HJ.d)("unload"),
      OG = (0, HJ.d)("dropModule"),
      pG = (0, HJ.d)("loadFailed"),
      uG = (0, HJ.d)("saveReadsBody"),
      gG = (0, HJ.d)("command"),
      eG = (0, HJ.d)("call"),
      RG = (0, HJ.d)("guard"),
      SG = (0, HJ.d)("trapOn");
    class bG {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, SG, {
          value: ZG
        }), Object.defineProperty(this, RG, {
          value: yG
        }), Object.defineProperty(this, eG, {
          value: TG
        }), Object.defineProperty(this, gG, {
          value: UG
        }), Object.defineProperty(this, uG, {
          get: vG,
          set: void 0
        }), Object.defineProperty(this, pG, {
          value: HG
        }), Object.defineProperty(this, OG, {
          value: cG
        }), Object.defineProperty(this, iG, {
          value: WG
        }), Object.defineProperty(this, YG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, XG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, rG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EG, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, qG, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, NG, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, KG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, LG, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VG, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, FG, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, cJ.e)(this, XG)[XG] && null === (0, cJ.e)(this, LG)[LG]
      }
      async open(ss, ds) {
        if ((0, cJ.e)(this, EG)[EG]) return Ks.md.ModuleTrap;
        let xs = (0, cJ.e)(this, YG)[YG];
        if (!xs) {
          const ss = (0, cJ.e)(this, qG)[qG];
          (0, cJ.e)(this, NG)[NG]++;
          try {
            xs = await this.deps.load()
          } catch (Bs) {
            return (0, cJ.e)(this, NG)[NG]--, ss !== (0, cJ.e)(this, qG)[qG] ? "stopped" : (0, cJ.e)(this, pG)[pG](Bs, ds)
          }
          if ((0, cJ.e)(this, NG)[NG]--, ss !== (0, cJ.e)(this, qG)[qG]) return (0, cJ.e)(this, YG)[YG] || 0 !== (0, cJ.e)(this, NG)[NG] || (0, cJ.e)(this, EG)[EG] || this.deps.unload(), "stopped";
          if ((0, cJ.e)(this, EG)[EG]) return Ks.md.ModuleTrap;
          const fs = xs.aYs(),
            Gs = this.deps.core.lYs();
          if (fs !== Gs) return (0, cJ.e)(this, pG)[pG](new Error(`replay port version ${fs}, the core's ${Gs}`), ds);
          (0, cJ.e)(this, YG)[YG] = xs
        }
        if (!(0, cJ.e)(this, XG)[XG]) {
          const ss = xs;
          if (!(0, cJ.e)(this, RG)[RG]((() => {
              (0, cJ.e)(this, XG)[XG] = new ss.MXs, (0, cJ.e)(this, rG)[rG] = ss.tXs()
            }))) return Ks.md.ModuleTrap
        }
        let fs = !1;
        return (0, cJ.e)(this, eG)[eG](((ds, xs) => {
          null !== (0, cJ.e)(this, LG)[LG] && ds.step(0, 0);
          const Bs = ds.stage(ss.length);
          0 !== Bs && (new Uint8Array(xs.buffer, Bs, ss.length).set(ss), ds.open(), (0, cJ.e)(this, wG)[wG] = (0, cJ.e)(this, KG)[KG], (0, cJ.e)(this, LG)[LG] = null, (0, cJ.e)(this, VG)[VG]++, fs = !0)
        })) ? fs ? "opening" : Ks.md.TooLarge : Ks.md.ModuleTrap
      }
      beforeFrame(ss) {
        const ds = (0, cJ.e)(this, XG)[XG],
          xs = (0, cJ.e)(this, rG)[rG];
        if (!ds || !xs || null !== (0, cJ.e)(this, LG)[LG]) return;
        const {
          core: fs
        } = this.deps, Bs = fs.CYs(ss);
        if (Bs < 0) return;
        const Gs = Math.floor(Bs);
        let Ys, Xs;
        try {
          Ys = ds.step(Gs, Bs - Gs), Xs = ds.QXs()
        } catch (Es) {
          return void(0, cJ.e)(this, SG)[SG](Es)
        }
        const rs = fs.cYs(1, Ys);
        if (0 === rs) {
          const ss = (0, cJ.e)(this, eG)[eG]((ss => {
            ss.close()
          }));
          if (!ss) return;
          return (0, cJ.e)(this, uG)[uG] ? (0, cJ.e)(this, LG)[LG] = "drop" : (0, cJ.e)(this, OG)[OG](), void fs.ZYs(Ks.md.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), rs, Ys).set(new Uint8Array(xs.buffer, Xs, Ys))
      }
      play() {
        (0, cJ.e)(this, gG)[gG]((ss => {
          ss.play()
        }))
      }
      pause() {
        (0, cJ.e)(this, gG)[gG]((ss => {
          ss.pause()
        }))
      }
      seek(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, cJ.e)(this, gG)[gG]((xs => {
          xs.seek(ss, ds)
        }))
      }
      setMark(ss, ds) {
        return (0, cJ.e)(this, gG)[gG]((xs => {
          xs.hXs(ss, ds)
        }))
      }
      addKeyframe(ss, ds) {
        return (0, cJ.e)(this, gG)[gG]((xs => {
          xs.DXs(ss[0], ss[1], ss[2], ds[0], ds[1], ds[2])
        }))
      }
      setKeyframe(ss, ds) {
        return (0, cJ.e)(this, gG)[gG]((xs => {
          xs.srs(ss, ds)
        }))
      }
      moveKeyframe(ss, ds) {
        return (0, cJ.e)(this, gG)[gG]((xs => {
          xs.jrs(ss, ds)
        }))
      }
      deleteKeyframes(ss, ds) {
        return (0, cJ.e)(this, gG)[gG]((xs => {
          xs.xrs(ss, ds)
        }))
      }
      crop(ss, ds) {
        return null === (0, cJ.e)(this, KG)[KG] && (0, cJ.e)(this, gG)[gG]((xs => {
          xs.crop(ss, ds)
        }))
      }
      beginSave() {
        const ss = (0, cJ.e)(this, FG)[FG];
        if ((0, cJ.e)(this, FG)[FG] = null, null !== ss && ss !== (0, cJ.e)(this, VG)[VG]) return null;
        let ds = 0,
          xs = null;
        if ((0, cJ.e)(this, eG)[eG](((ss, fs) => {
            ds = ss.save(), 0 !== ds && (xs = new Uint8Array(fs.buffer, ss.Jrs(), ss.Brs()).slice())
          })), 0 === ds || !xs) return null;
        const fs = {
          headLen: ds,
          editState: xs,
          givenUp: () => (0, cJ.e)(this, wG)[wG] === fs,
          head: (ss, ds) => {
            if ((0, cJ.e)(this, KG)[KG] !== fs || !(0, cJ.e)(this, uG)[uG]) return null;
            let xs = null;
            return (0, cJ.e)(this, eG)[eG](((fs, Bs) => {
              const Gs = fs.Grs();
              0 !== Gs && ss >= 0 && ds >= 0 && ss + ds <= Gs && (xs = new Uint8Array(Bs.buffer, fs.Yrs() + ss, ds))
            })), xs
          },
          end: () => {
            if ((0, cJ.e)(this, KG)[KG] !== fs) return;
            (0, cJ.e)(this, KG)[KG] = null, (0, cJ.e)(this, wG)[wG] = null, (0, cJ.e)(this, eG)[eG]((ss => {
              ss.Xrs()
            }));
            const ss = (0, cJ.e)(this, LG)[LG];
            (0, cJ.e)(this, LG)[LG] = null, "unload" === ss ? (0, cJ.e)(this, iG)[iG]() : "drop" === ss && (0, cJ.e)(this, OG)[OG]()
          }
        };
        return (0, cJ.e)(this, KG)[KG] = fs, fs
      }
      askSave() {
        (0, cJ.e)(this, FG)[FG] = (0, cJ.e)(this, VG)[VG]
      }
      setSpeed(ss) {
        (0, cJ.e)(this, gG)[gG]((ds => {
          ds.Ers(ss)
        }))
      }
      setCameraMode(ss) {
        (0, cJ.e)(this, gG)[gG]((ds => {
          ds.qrs(ss)
        }))
      }
      close() {
        (0, cJ.e)(this, gG)[gG]((ss => {
          ss.close()
        }))
      }
      stop() {
        (0, cJ.e)(this, qG)[qG]++, (0, cJ.e)(this, uG)[uG] && ((0, cJ.e)(this, eG)[eG]((ss => {
          ss.close()
        })), (0, cJ.e)(this, XG)[XG]) ? (0, cJ.e)(this, LG)[LG] = "unload" : (0, cJ.e)(this, iG)[iG]()
      }
    }

    function WG() {
      (0, cJ.e)(this, OG)[OG](), (0, cJ.e)(this, EG)[EG] || ((0, cJ.e)(this, YG)[YG] = null, this.deps.unload())
    }

    function cG() {
      (0, cJ.e)(this, eG)[eG]((ss => {
        ss.free()
      })), (0, cJ.e)(this, XG)[XG] = null, (0, cJ.e)(this, rG)[rG] = null
    }
    async function HG(ss, ds) {
      return await this.deps.staleOr(ss, (() => {}), {
        beforeReload: ds
      }) ? "reloading" : Ks.md.ModuleLoad
    }

    function vG() {
      return null !== (0, cJ.e)(this, KG)[KG] && (0, cJ.e)(this, wG)[wG] !== (0, cJ.e)(this, KG)[KG]
    }

    function UG(ss) {
      return null === (0, cJ.e)(this, LG)[LG] && (0, cJ.e)(this, eG)[eG](ss)
    }

    function TG(ss) {
      const ds = (0, cJ.e)(this, XG)[XG],
        xs = (0, cJ.e)(this, rG)[rG];
      return !(!ds || !xs) && (0, cJ.e)(this, RG)[RG]((() => {
        ss(ds, xs)
      }))
    }

    function yG(ss) {
      if ((0, cJ.e)(this, EG)[EG]) return !1;
      try {
        return ss(), !0
      } catch (ds) {
        return (0, cJ.e)(this, SG)[SG](ds), !1
      }
    }

    function ZG(ss) {
      if (!(ss instanceof WebAssembly.RuntimeError)) throw ss;
      (0, cJ.e)(this, EG)[EG] = !0, (0, cJ.e)(this, XG)[XG] = null, (0, cJ.e)(this, rG)[rG] = null, (0, cJ.e)(this, YG)[YG] = null, this.deps.crash(this.deps.markTrapped(ss)), this.deps.core.ZYs(Ks.md.ModuleTrap)
    }
    var CG = xs(8222),
      AG = xs(44625);
    const zG = "[bloxd-wasm-client]";
    const aG = String(JJ);

    function lG(ss) {
      return null === ss || ss === aG ? void 0 : ss
    }

    function oG(ss) {
      var ds, xs, fs, Bs, Gs, Xs, rs;
      switch (ss.what) {
        case Ks.td.FlyingText: {
          let ds;
          try {
            ds = JSON.parse(ss.contentJson)
          } catch (Es) {
            return void console.warn(`${zG} a replay's flying text isn't JSON`, Es)
          }
          Ys.k.EE("forceFlyingMiddleMessage", {
            content: ds,
            xB: ss.xB,
            angle: ss.angle,
            fB: ss.fB
          });
          break
        }
        case Ks.td.PlayerKilled:
          (0, AG.h)({
            kind: "killed",
            body: {
              deadEId: null !== (ds = lG(ss.dead)) && void 0 !== ds ? ds : "",
              killerEId: lG(ss.killer),
              withItem: null !== (xs = ss.withItem) && void 0 !== xs ? xs : "",
              killstreak: ss.killstreak
            }
          });
          break;
        case Ks.td.Killfeed:
          (0, AG.h)({
            kind: "custom",
            body: {
              killer: {
                eId: lG(ss.killerId),
                name: null !== (fs = ss.killerName) && void 0 !== fs ? fs : void 0,
                colour: null !== (Bs = ss.killerColour) && void 0 !== Bs ? Bs : void 0
              },
              victim: {
                eId: lG(ss.victimId),
                name: null !== (Gs = ss.victimName) && void 0 !== Gs ? Gs : void 0,
                colour: null !== (Xs = ss.victimColour) && void 0 !== Xs ? Xs : void 0
              },
              withItem: null !== (rs = ss.withItem) && void 0 !== rs ? rs : ""
            }
          })
      }
    }
    const mG = "[bloxd-wasm-client]";

    function IG(ss) {
      if (void 0 === ss || null === ss || "" === ss) return null;
      const ds = Number(ss);
      return Number.isInteger(ds) && ds > JJ && ds <= 2147483647 ? ds : null
    }

    function QG(ss) {
      return {
        id: IG(ss.eId),
        name: "string" === typeof ss.name ? ss.name : null,
        colour: "string" === typeof ss.colour ? ss.colour : null
      }
    }

    function kG(ss) {
      const ds = (0, wJ.m)(wx.dc.PlayerKilled, (ds => {
          var xs, fs;
          const Bs = (0, KJ.g)(ds);
          if (!(0, KJ.d)(Bs)) return;
          const {
            deadEId: Gs,
            killerEId: Ys,
            withItem: Xs,
            killstreak: rs
          } = Bs;
          ss.recordPlayerKilled(null !== (xs = IG(Gs)) && void 0 !== xs ? xs : JJ, null !== (fs = IG(Ys)) && void 0 !== fs ? fs : JJ, "number" === typeof rs ? rs : 0, "string" === typeof Xs ? Xs : "")
        })),
        xs = (0, wJ.m)(wx.dc.CustomKillfeed, (ds => {
          const xs = (0, KJ.g)(ds);
          if (!(0, KJ.d)(xs) || !(0, KJ.d)(xs.killer) || !(0, KJ.d)(xs.victim)) return;
          const {
            killer: fs,
            victim: Bs,
            withItem: Gs
          } = xs;
          ss.recordKillfeed(QG(fs), QG(Bs), "string" === typeof Gs ? Gs : null)
        }));
      return () => {
        ds(), xs()
      }
    }

    function PG(ss) {
      let ds = null;
      const xs = () => {
        const {
          enableClipping: xs,
          clipDurationSeconds: Bs
        } = fs.c.get("clientEscMenuOptions"), Gs = `${xs}:${Bs}`;
        Gs !== ds && (ds = Gs, ss.recorder.setPrefs(xs, Bs))
      };
      return xs(), (0, Ys.m)("appManagerUpdated|clientEscMenuOptions", xs)
    }
    const nG = "replayModule",
      MG = "recorderModule",
      tG = 64 << 20;

    function hG(ss, ds, xs) {
      return function() {
        return ss.isStopped ? xs : ds(...arguments)
      }
    }
    const DG = {
      open: () => Promise.reject(new Error(Mf.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function sY() {
      return xs.e(84).then((() => xs(67207)))
    }

    function jY(ss) {
      (0, Mf.h)({
        text: ss,
        type: "Error"
      })
    }
    class dY {
      constructor(ss) {
        this.deps = ss, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: ds,
          api: fs,
          core: Bs
        } = ss, Gs = () => ss.memory().buffer, Ys = () => ds.isStopped ? null : ds.rings.cmd, Xs = hG(ds, ((ss, ds) => Bs.cYs(ss, ds)), 0), rs = () => Bs.lYs();
        let Es = null;
        this.replay = new bG({
          core: {
            CYs: hG(ds, (ss => Bs.CYs(ss)), -1),
            cYs: Xs,
            lYs: rs,
            ZYs: hG(ds, (ss => {
              Bs.ZYs(ss)
            }), void 0)
          },
          coreBuffer: Gs,
          load: async () => (Es = await xs.e(85).then((() => xs(67214))), Es.loadReplayModule()),
          unload: () => {
            var ss;
            null === (ss = Es) || void 0 === ss || ss.unloadReplayModule()
          },
          markTrapped: ss => Es ? Es.markReplayTrapped(ss) : new Error(String(ss)),
          staleOr: (ds, xs, fs) => ss.staleOr(nG, ds, xs, fs),
          crash: ds => {
            ss.reportFault(nG, ds)
          }
        });
        let qs = null;
        this.recorder = new UB({
          core: {
            HYs: hG(ds, (ss => Bs.HYs(ss)), 0),
            vYs: hG(ds, (ss => Bs.vYs(ss)), 0),
            cYs: Xs,
            lYs: rs
          },
          coreCommand: (ss, ds) => {
            var xs, fs;
            return null !== (xs = null === (fs = Ys()) || void 0 === fs ? void 0 : fs.writeCmd(ss, 0, ds)) && void 0 !== xs && xs
          },
          coreBuffer: Gs,
          load: async () => (qs = await sY(), qs.loadRecorderModule()),
          prefetch: () => {
            sY().then((ss => ss.prefetchRecorderModule())).catch((ss => {
              console.warn(`${mG} the recorder module didn't prefetch, so a save loads it:`, ss)
            }))
          },
          unload: () => {
            var ss;
            null === (ss = qs) || void 0 === ss || ss.unloadRecorderModule()
          },
          markTrapped: ss => qs ? qs.markRecorderTrapped(ss) : new Error(String(ss)),
          memoryBytes: () => {
            var ss, ds;
            return null !== (ss = null === (ds = qs) || void 0 === ds ? void 0 : ds.recorderMemoryBytes()) && void 0 !== ss ? ss : 0
          },
          staleOr: (ds, xs) => ss.staleOr(MG, ds, xs),
          crash: ds => {
            ss.reportFault(MG, ds)
          },
          allowed: () => !0 === ss.options.get("canRecordReplays"),
          failed: ss => {
            this.runtime.recorder.stopped(), jY(ss)
          },
          events: (ss, ds) => {
            this.runtime.recorderEvents(ss, ds)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: jY,
          unixNow: () => Date.now()
        });
        const Ns = new fJ({
          core: {
            dXs: hG(ds, (ss => Bs.dXs(ss)), 0),
            TYs: hG(ds, (() => {
              Bs.TYs()
            }), void 0),
            wV: hG(ds, (() => Bs.wV()), 0),
            zYs: hG(ds, (() => Bs.zYs()), 0)
          },
          buffer: Gs,
          apiView: () => fs.apiView,
          cmd: Ys,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new GG({
          api: fs,
          cmd: Ys,
          loadHook: BG,
          onError: ss => {
            console.warn(`${mG} the recorded game's replay hooks:`, ss)
          }
        });
        const Ks = new NJ({
          client: Ns,
          buffer: Gs,
          setHoldDraws: ss => {
            ds.setHoldDraws(ss)
          },
          notify: Mf.h,
          onRecorderState: () => {
            var ss;
            null === (ss = (0, hf.f)()) || void 0 === ss || ss.recorderChanged()
          },
          onViewerChange: () => {
            var ss;
            null === (ss = (0, hf.f)()) || void 0 === ss || ss.viewerChanged()
          },
          onReplayOption: ds => {
            ! function(ss, ds) {
              var xs, fs;
              const Bs = wx.Ab[ds.key];
              if (void 0 === Bs) return;
              let Gs = null !== (xs = ds.value) && void 0 !== xs ? xs : JSON.parse(JSON.stringify(null !== (fs = CG.e[Bs]) && void 0 !== fs ? fs : null));
              if (null !== ds.value && ds.key < wx.Tb.Environment && "string" === typeof Gs) try {
                Gs = JSON.parse(Gs)
              } catch (Ys) {
                return void console.warn(`${zG} a replay's ${Bs} isn't JSON`, Ys)
              }
              ss.applyNewClientOptions({
                [Bs]: Gs
              })
            }(ss.options, ds)
          },
          onReplayUiEvent: oG,
          onReplayOpened: ds => {
            this.entityHooks.opened((0, cs.rc)(ds)), ss.replayShaderPack(ds)
          },
          meshPending: () => {
            var ss, xs;
            return null !== (ss = null === (xs = ds.lastHeader) || void 0 === xs ? void 0 : xs.renderPending) && void 0 !== ss ? ss : 0
          },
          viewerOpen: tf.b,
          download: ss => {
            (0, Pf.n)(ss)
          },
          canDownload: Pf.m
        });
        this.runtime = Ks, fs.replay = Ks.sink, (0, hf.o)(Ks);
        const ws = new FJ({
          live: () => {
            var ss;
            return !ds.isStopped && !0 === (null === (ss = Ks.currentViewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          cmd: Ys,
          dragScale: bJ
        });
        this.freecam = ws, (0, hf.k)(ws), this.recordedOptions = function(ss, ds) {
          const xs = wx.Ab,
            fs = xs.map(((xs, fs) => ds.subscribe(xs, (ds => {
              ss.setOption(fs, ds)
            }))));
          return {
            sendAll() {
              ss.setAllOptions(xs.map((ss => ds.get(ss))))
            },
            stop() {
              for (const ss of fs) ss()
            }
          }
        }(Ks.recorder, ss.options), this.stops = [(0, Rx.l)((ss => {
          ws.flush();
          try {
            this.replay.beforeFrame(ss)
          } catch (ds) {
            this.deps.reportFault("replayFrame", ds)
          }
        })), (0, Rx.w)(((ss, ds) => {
          try {
            this.recorder.afterFrame(), ds && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (xs) {
            this.deps.reportFault("recorderFrame", xs)
          }
          try {
            Ks.afterFrame(ss)
          } catch (xs) {
            this.deps.reportFault("replayRuntime", xs)
          }
        })), PG(Ks), () => {
          this.recordedOptions.stop()
        }, kG(Ks.recorder), (0, LJ.g)((ss => {
          let {
            action: ds,
            down: xs
          } = ss;
          var fs;
          xs && (null === (fs = (0, hf.f)()) || void 0 === fs || fs.keyDown(ds))
        }))];
        const Ls = () => {
          const ss = Ks.currentViewer;
          return !0 === (null === ss || void 0 === ss ? void 0 : ss.isOpen) ? ss : null
        };
        (0, nf.i)({
          open: (ss, ds) => this.open(ss, ds),
          replayKey: () => {
            var ss, ds;
            return null !== (ss = null === (ds = Ls()) || void 0 === ds ? void 0 : ds.id) && void 0 !== ss ? ss : null
          },
          maxBytes: tG,
          saveRefusal: () => {
            var ss, ds;
            return null !== (ss = null === (ds = Ls()) || void 0 === ds ? void 0 : ds.saveRefusal) && void 0 !== ss ? ss : null
          },
          encode: () => {
            var ss, ds;
            return null !== (ss = null === (ds = Ls()) || void 0 === ds ? void 0 : ds.save()) && void 0 !== ss ? ss : Promise.resolve(null)
          },
          fileHandle: () => {
            var ss, ds;
            return null !== (ss = null === (ds = Ks.currentViewer) || void 0 === ds ? void 0 : ds.fileHandle) && void 0 !== ss ? ss : null
          },
          markSaved: (ss, ds) => {
            var xs;
            null === (xs = Ks.currentViewer) || void 0 === xs || xs.markSaved(ss, ds)
          }
        })
      }
      netEvent(ss) {
        if ("connection" === ss.type)
          if (ss.phase === Ks.I.Activated) {
            this.activeConn = ss.conn;
            const ds = this.deps.sessionInfo(ss.conn);
            null !== ds && (this.runtime.activated({
              lobbyType: (0, Hs.q)(ds.lobbyName),
              gameNameWithVariation: ds.gameNameWithVariation,
              lobbyName: ds.lobbyName
            }), this.recordedOptions.sendAll())
          } else ss.phase !== Ks.I.Left && ss.phase !== Ks.I.Closed || ss.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ss of this.stops) ss();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, hf.h)() === this.runtime && (0, hf.o)(null), (0, hf.g)() === this.freecam && (0, hf.k)(null), (0, nf.i)(DG), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ss, ds) {
        const {
          running: xs
        } = this.deps;
        if (xs.isStopped) throw new Error(Mf.c.coreStopped.text);
        if (ss.byteLength > tG) throw new Error(Mf.c.cantOpen.text);
        let fs;
        try {
          fs = await async function(ss) {
            const ds = await ss.loadViewer();
            return ds.inPlayback || (0, Rx.G)().leaveGame(null), ds
          }(this.runtime)
        } catch (Bs) {
          throw console.warn(`${mG} the replay viewer didn't load`, Bs), new Error(Mf.c.viewerLoadFailed.text)
        }
        if (xs.isStopped) throw new Error(Mf.c.coreStopped.text);
        await fs.open(ss, ds)
      }
    }
    var xY = xs(38952),
      fY = xs(39059),
      JY = xs(44571),
      BY = xs(44597),
      GY = xs(2827);
    const YY = [1e3, 3e3, 9e3];
    class XY {
      constructor(ss) {
        this.host = ss, this.sets = new Map, this.table = [], this.generation = 0, this.UK = !1
      }
      onEvent(ss) {
        const ds = function(ss) {
          if (ss.byteLength !== Ks.Ed) return null;
          const ds = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          return {
            want: ds.getUint16(0, !0),
            release: ds.getUint16(2, !0)
          }
        }(ss);
        ds && !this.UK && (ds.release !== Ks.Id && this.release(ds.release), ds.want !== Ks.Id && this.want(ds.want))
      }
      reset(ss) {
        if (!this.UK) {
          for (const [ss, ds] of this.sets) "ready" === ds.state && this.releaseAll(ds.distinct), this.sets.delete(ss);
          this.table = ss, this.generation++
        }
      }
      dispose() {
        if (this.UK) return;
        this.UK = !0, this.generation++, this.table = [];
        const ss = [...this.sets.values()];
        this.sets.clear();
        let ds = null;
        for (const fs of ss)
          for (const ss of "ready" === fs.state ? fs.distinct : []) try {
            this.host.CGs(ss)
          } catch (xs) {
            ds ??= {
              error: xs
            }
          }
        if (ds) throw ds.error
      }
      isReady(ss) {
        var ds;
        return "ready" === (null === (ds = this.sets.get(ss)) || void 0 === ds ? void 0 : ds.state)
      }
      want(ss) {
        const ds = this.sets.get(ss);
        if ("loading" === (null === ds || void 0 === ds ? void 0 : ds.state)) return ds.wanted = !0, void this.capAnswer(ss, ds);
        if ("ready" === (null === ds || void 0 === ds ? void 0 : ds.state)) return void this.host.sendReady(EY(ss, ds.images, ds.size));
        const xs = this.table[ss];
        if (!xs || 1 !== xs.urls.length && xs.urls.length !== wx.bc.CubeFaces) return this.host.sendReady(qY(ss)), void this.host.onLoadFailed(ss, "", new Error(`no image set ${ss}`));
        const fs = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ss, fs), this.load(ss, xs, fs, this.generation, 0), this.capAnswer(ss, fs)
      }
      capAnswer(ss, ds) {
        this.host.wait(4e3, (() => {
          this.sets.get(ss) === ds && ds.wanted && this.host.sendReady(qY(ss))
        }))
      }
      load(ss, ds, xs, fs, Bs) {
        const Gs = [...new Set(ds.urls)];
        Promise.allSettled(Gs.map((ss => this.host.loadImage(ss, ds.orientation)))).then((Ys => {
          const Xs = Ys.flatMap((ss => "fulfilled" === ss.status ? [ss.value] : [])),
            rs = fs === this.generation && this.sets.get(ss) === xs,
            Es = Ys.findIndex((ss => "rejected" === ss.status));
          if (!rs || !xs.wanted) return this.UK ? void this.releaseAfterDispose(Xs.map(rY)) : (this.releaseAll(Xs.map(rY)), void(rs && this.sets.delete(ss)));
          Es < 0 ? this.loaded(ss, ds, Gs, Xs) : (this.releaseAll(Xs.map(rY)), this.host.sendReady(qY(ss)), Bs < YY.length ? this.host.wait(YY[Bs], (() => {
            fs === this.generation && this.sets.get(ss) === xs && (xs.wanted ? this.load(ss, ds, xs, fs, Bs + 1) : this.sets.delete(ss))
          })) : (this.sets.delete(ss), this.host.onLoadFailed(ss, Gs[Es], Ys[Es].reason)))
        }))
      }
      loaded(ss, ds, xs, fs) {
        const [Bs] = fs, Gs = [Bs.width, Bs.height], Ys = fs.every((ss => ss.width === Gs[0] && ss.height === Gs[1])), Xs = ds.urls.length === wx.bc.CubeFaces;
        if (!Ys || Gs[0] <= 0 || Gs[1] <= 0 || Gs[0] > 65535 || Gs[1] > 65535 || Xs && Gs[0] !== Gs[1]) {
          this.releaseAll(fs.map(rY)), this.sets.delete(ss), this.host.sendReady(qY(ss));
          const xs = fs.map((ss => `${ss.width}x${ss.height}`));
          return void this.host.onLoadFailed(ss, ds.urls[0], new Error(`set ${ss}'s images can't make its texture: ${xs.join(", ")}`))
        }
        const rs = ds.urls.map((ss => fs[xs.indexOf(ss)].id)),
          Es = fs.map(rY);
        this.sets.set(ss, {
          state: "ready",
          images: rs,
          distinct: Es,
          size: Gs
        }), this.host.sendReady(EY(ss, rs, Gs))
      }
      release(ss) {
        const ds = this.sets.get(ss);
        "loading" === (null === ds || void 0 === ds ? void 0 : ds.state) ? ds.wanted = !1: "ready" === (null === ds || void 0 === ds ? void 0 : ds.state) && (this.releaseAll(ds.distinct), this.sets.delete(ss))
      }
      releaseAll(ss) {
        for (const ds of ss) this.host.CGs(ds)
      }
      releaseAfterDispose(ss) {
        for (const ds of ss) try {
          this.host.CGs(ds)
        } catch {}
      }
    }

    function rY(ss) {
      return ss.id
    }

    function EY(ss, ds, xs) {
      const fs = new Uint8Array(wx.bc.SkyImagesReadyBytes),
        Bs = new DataView(fs.buffer);
      return Bs.setUint16(0, ss, !0), Bs.setUint16(2, ds.length, !0), Bs.setUint16(4, xs[0], !0), Bs.setUint16(6, xs[1], !0), ds.slice(0, wx.bc.CubeFaces).forEach(((ss, ds) => {
        Bs.setUint32(8 + 4 * ds, ss, !0)
      })), fs
    }

    function qY(ss) {
      const ds = new Uint8Array(wx.bc.SkyImagesReadyBytes),
        xs = new DataView(ds.buffer);
      return xs.setUint16(0, ss, !0), xs.setUint16(2, wx.bc.Failed, !0), ds
    }
    let NY = Promise.resolve();
    async function KY(ss, ds) {
      let xs;
      try {
        xs = await (0, GY.M)(ss)
      } catch (Gs) {
        throw new JY.e("fetch", ss, {
          cause: Gs
        })
      }
      const fs = NY.then((() => async function(ss, ds) {
        const xs = new Blob([ss.slice()]);
        let fs = await createImageBitmap(xs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: ds
        });
        const Bs = 1024 / Math.max(fs.width, fs.height);
        if (Bs < 1) {
          const ss = fs;
          try {
            fs = await createImageBitmap(ss, {
              resizeWidth: Math.max(1, Math.round(ss.width * Bs)),
              resizeHeight: Math.max(1, Math.round(ss.height * Bs)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ss.close()
          }
        }
        return fs
      }(xs, ds)));
      let Bs;
      NY = fs.catch((() => {}));
      try {
        Bs = await fs
      } catch (Gs) {
        throw new JY.e("decode", ss, {
          cause: Gs
        })
      }
      return {
        id: (0, JY.p)(Bs),
        width: Bs.width,
        height: Bs.height
      }
    }
    var wY = xs(2732),
      LY = xs(36399),
      VY = xs(42550);
    const FY = wY.h.length,
      iY = new Set([...wY.h, "earth"]);

    function OY(ss) {
      const ds = [],
        xs = [],
        fs = (ss, fs) => {
          if ("custom" === fs.type) {
            xs.push({
              id: ss,
              kind: wx.bc.KindCustom,
              set: ds.length,
              earth: null
            });
            const Bs = [fs.px, fs.py, fs.pz, fs.nx, fs.ny, fs.nz];
            ds.push({
              urls: (0, VY.h)(Bs),
              orientation: "none"
            })
          } else xs.push({
            id: ss,
            kind: wx.bc.KindEarth,
            set: 0,
            earth: fs
          })
        };
      wY.h.forEach(((ds, xs) => {
        var Bs;
        fs(xs, null !== (Bs = pY(ss[ds])) && void 0 !== Bs ? Bs : LY.p[ds])
      }));
      const Bs = pY(ss.earth);
      "earth" === (null === Bs || void 0 === Bs ? void 0 : Bs.type) && fs(FY, Bs);
      const Gs = new TextEncoder,
        Ys = [],
        Xs = [];
      for (const [ws, Ls] of Object.entries(ss)) {
        const ss = iY.has(ws) ? null : pY(Ls);
        if (null === ss) continue;
        const ds = Gs.encode(ws);
        ds.length > 255 ? Xs.push(`Ignoring texture pack skybox ${ws}, whose name is over 255 bytes`) : Ys.length === wx.bc.MaxAdded ? Xs.push(`Ignoring texture pack skybox ${ws}, past the ${wx.bc.MaxAdded} skies a pack can add`) : (Ys.push(ds), fs(wx.bc.AddedId, ss))
      }
      const rs = ds.length;
      ds.push({
        urls: LY.h.map((ss => LY.l + ss)),
        orientation: "none"
      }), ds.push({
        urls: [LY.n],
        orientation: "flipY"
      }), ds.push({
        urls: [LY.d],
        orientation: "flipY"
      });
      const Es = wx.bc.SkyTableHeaderBytes + xs.length * wx.bc.SkyTableEntryBytes,
        qs = new Uint8Array(Es + Ys.reduce(((ss, ds) => ss + 1 + ds.length), 0)),
        Ns = new DataView(qs.buffer);
      Ns.setUint16(0, rs, !0), Ns.setUint16(2, rs + 1, !0), Ns.setUint16(4, rs + 2, !0), Ns.setUint16(6, xs.length, !0), xs.forEach(((ss, ds) => {
        const xs = wx.bc.SkyTableHeaderBytes + ds * wx.bc.SkyTableEntryBytes;
        Ns.setUint16(xs, ss.id, !0), Ns.setUint8(xs + 2, ss.kind);
        const fs = xs + 4;
        ss.earth ? function(ss, ds, xs) {
          const fs = ss;
          let Bs = 0,
            Gs = 0;
          for (const [Ys, Xs] of uY) {
            const ss = fs[Ys];
            "number" === typeof ss && Number.isFinite(ss) && (ds.setFloat32(xs + 4 * Xs, ss, !0), Bs |= 1 << Xs)
          }
          for (const [Ys, Xs, rs] of gY) {
            const ss = fs[Ys];
            Array.isArray(ss) && 3 === ss.length && ss.every((ss => "number" === typeof ss && Number.isFinite(ss))) && (ss.forEach(((ss, fs) => {
              ds.setFloat32(xs + rs + 4 * fs, ss, !0)
            })), Bs |= Xs)
          }
          eY.forEach(((ss, Gs) => {
            let [Ys, Xs] = ss;
            const rs = fs[Ys];
            "number" === typeof rs && Number.isFinite(rs) && (ds.setFloat32(xs + wx.w.CameraOffsetAt + 4 * Gs, rs, !0), Bs |= Xs)
          }));
          for (const [Ys, Xs] of RY) {
            const ss = fs[Ys];
            null !== ss && void 0 !== ss && (Bs |= Xs, ss && (Gs |= Xs >>> 14))
          }
          ds.setUint32(xs + wx.w.PresentAt, Bs, !0), ds.setUint8(xs + wx.w.FlagsAt, Gs)
        }(ss.earth, Ns, fs) : Ns.setUint16(fs, ss.set, !0)
      }));
      let Ks = Es;
      for (const ws of Ys) qs[Ks] = ws.length, qs.set(ws, Ks + 1), Ks += 1 + ws.length;
      return {
        payload: qs,
        sets: ds,
        leftOut: Xs
      }
    }

    function pY(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const ds = ss;
      if ("earth" === ds.type) return ss;
      return "custom" === ds.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ss => {
        const xs = ds[ss];
        return "string" === typeof xs && xs.length > 0
      })) ? ss : null
    }
    const uY = [
        ["inclination", wx.w.Inclination],
        ["turbidity", wx.w.Turbidity],
        ["luminance", wx.w.Luminance],
        ["rayleigh", wx.w.Rayleigh],
        ["mieCoefficient", wx.w.MieCoefficient],
        ["mieDirectionalG", wx.w.MieDirectionalG],
        ["distance", wx.w.Distance],
        ["azimuth", wx.w.Azimuth]
      ],
      gY = [
        ["sunPosition", wx.w.SunPosition, wx.w.SunPositionAt],
        ["up", wx.w.Up, wx.w.UpAt],
        ["vertexTint", wx.w.VertexTint, wx.w.VertexTintAt]
      ],
      eY = [
        ["xCameraOffset", wx.w.CameraOffsetX],
        ["yCameraOffset", wx.w.CameraOffsetY],
        ["zCameraOffset", wx.w.CameraOffsetZ]
      ],
      RY = [
        ["useSunPosition", wx.w.UseSunPosition],
        ["dithering", wx.w.Dithering],
        ["infiniteDistance", wx.w.InfiniteDistance]
      ];

    function SY(ss, ds, xs) {
      const fs = new WY({
        writeCmd: ss,
        warn: ds,
        followPack: bY(xs, ds)
      });
      return fs.start(), fs
    }

    function bY(ss, ds) {
      return xs => {
        let fs = () => {};
        const Bs = ss((ss => {
          fs(), fs = () => {}, null !== ss ? fs = ss.subscribe((ss => {
            xs(function(ss, ds, xs) {
              if ("object" !== typeof ss || null === ss) return null;
              const fs = ss.skyBoxes;
              if ("object" !== typeof fs || null === fs) return null;
              if ("player" === ds) return fs;
              return Object.fromEntries(Object.entries(fs).filter((ss => {
                let [ds, fs] = ss;
                return !! function(ss) {
                  if ("object" !== typeof ss || null === ss) return !1;
                  return "earth" === ss.type || Object.entries(ss).every((ss => {
                    let [ds, xs] = ss;
                    return "type" === ds || ("" === (fs = xs) || null !== function(ss) {
                      var ds, xs, fs;
                      return "string" !== typeof ss ? null : null !== (ds = null === (xs = cY.exec(ss)) || void 0 === xs || null === (fs = xs.groups) || void 0 === fs ? void 0 : fs.base64) && void 0 !== ds ? ds : null
                    }(fs));
                    var fs
                  }))
                }(fs) || (xs(`Ignoring texture pack skybox ${ds}, whose faces are not all data URLs`, null), !1)
              })))
            }(ss.pack, null === ss.gameSource ? "player" : "customGame", ds))
          })) : xs(null)
        }));
        return () => {
          Bs(), fs()
        }
      }
    }
    class WY {
      constructor(ss) {
        var ds, xs, fs;
        this.host = ss, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.UK = !1, this.wait = null !== (ds = ss.wait) && void 0 !== ds ? ds : (ss, ds) => {
          setTimeout(ds, ss)
        }, this.loader = new XY({
          loadImage: null !== (xs = ss.loadImage) && void 0 !== xs ? xs : KY,
          CGs: null !== (fs = ss.CGs) && void 0 !== fs ? fs : JY.v,
          sendReady: ss => {
            this.queue.push({
              kind: wx.bc.SkyImagesReady,
              payload: ss
            })
          },
          onLoadFailed: (ds, xs, fs) => {
            ss.warn(`sky image set ${ds} (${xs}) didn't load: the last sky stays`, fs)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(BY.e, (() => {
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
        this.UK = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ss) {
        if (this.UK) return;
        const ds = OY(ss);
        if (!(this.written && (xs = this.written, fs = ds, xs.payload.length === fs.payload.length && xs.payload.every(((ss, ds) => ss === fs.payload[ds])) && xs.sets.length === fs.sets.length && xs.sets.every(((ss, ds) => {
            const xs = fs.sets[ds];
            return ss.orientation === xs.orientation && ss.urls.length === xs.urls.length && ss.urls.every(((ss, ds) => ss === xs.urls[ds]))
          }))))) {
          var xs, fs;
          for (const ss of ds.leftOut) this.host.warn(ss, null);
          this.written = ds, this.loader.reset(ds.sets), this.queue = this.queue.filter((ss => ss.kind !== wx.bc.SkyImagesReady)), this.queue.push({
            kind: wx.bc.SkyTable,
            payload: ds.payload
          })
        }
      }
    }
    const cY = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var HY = xs(3379),
      vY = xs(3376),
      UY = xs(919),
      TY = xs(846),
      yY = xs(4541),
      ZY = xs(4554),
      CY = xs(892),
      AY = xs(898),
      zY = xs(4622),
      aY = xs(4654),
      lY = xs(4658),
      oY = xs(788),
      mY = xs(4743),
      IY = xs(4738),
      QY = xs(976),
      kY = xs(4495),
      PY = xs(39303),
      nY = xs(1625);
    class MY {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, wJ.m)(lx.G, (ss => {
          this.onReply((0, KJ.f)(lx.G, ss), performance.now())
        }))
      }
      onFrame(ss, ds) {
        null === this.id ? this.id = ss : ss !== this.id && (this.id = ss, this.sentMs = document.hidden ? null : ds)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ss, ds) {
        ss === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ds - this.sentMs), (0, nY.e)(this.roundTripMs, ds), this.sentMs = null)
      }
      take() {
        const ss = this.roundTripMs;
        return this.roundTripMs = null, ss
      }
      stop() {
        this.stopReplies()
      }
    }
    class tY {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ss, ds, xs, fs) {
        const Bs = ss - this.sampled >>> 0,
          Gs = ds - this.timed >>> 0,
          Ys = xs - this.frameUs >>> 0,
          Xs = this.primed;
        return this.sampled = ss, this.timed = ds, this.frameUs = xs, this.primed = !0, !(!Xs || Bs > 64 || Gs > 64) && (fs && Ys <= 1e6 * Gs && (this.windowTimed += Gs, this.windowUs += Ys), fs && Bs > 0)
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
    const hY = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class DY {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ss, ds) {
        const xs = Math.min(4096, this.count + ds);
        this.samples.fill(ss, this.count, xs), this.count = xs
      }
      clear() {
        this.count = 0
      }
      take() {
        const ss = this.count;
        if (this.count = 0, ss < 30) return hY;
        const ds = this.samples.subarray(0, ss).sort(),
          xs = xs => ds[Math.min(ss - 1, Math.floor(xs * ss))];
        return {
          lagP50Ms: xs(.5),
          lagP90Ms: xs(.9)
        }
      }
    }
    class sX {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new DY
      }
      onFrame(ss, ds) {
        const xs = ss.headerWord(wx.O.Pacing),
          fs = ss.headerWord(wx.O.PacingLagUs),
          Bs = (xs >>> wx.kb.LagsShift) - (this.word >>> wx.kb.LagsShift) & wx.kb.CountMask,
          Gs = Bs > 0 ? (fs - this.lagUs >>> 0) / Bs / 1e3 : 0,
          Ys = this.primed && Bs <= 64 && Gs <= 6e4;
        this.word = xs, this.lagUs = fs, this.primed = !0, Ys && ds && Bs > 0 && 0 !== (xs & wx.kb.Defaulted) && this.lags.add(Gs, Bs)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(ss) {
        return ss ? this.lags.take() : (this.lags.clear(), hY)
      }
    }
    var jX = xs(4613),
      dX = xs(36563),
      xX = xs(4630),
      fX = xs(44503),
      JX = xs(36556),
      BX = xs(4559),
      GX = xs(4635);
    const YX = {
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

    function XX(ss) {
      return new rX(ss)
    }
    class rX {
      constructor(ss) {
        this.shell = ss, this.tracker = new ZY.d, this.gpu = new tY, this.pacing = new sX, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new MY, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new jX.e(this.tracker, ((ss, ds, xs, fs) => {
          this.shell.mainStalled(ss, ds, xs, fs)
        }), (ss => this.shell.Vk(ss))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, dX.c)(ss.backend, ss.canvas, ss.adapterVendor), this.tracker.start((() => !ss.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, BX.b)("wasm", (() => {
          const {
            n: ds,
            sampleCount: xs
          } = (0, fX.d)();
          return `${ss.backend}, quality steps aim at up to ${GX.e.target.maxFps} fps, pixel n ${ds}, msaa ${xs}`
        }), (ds => {
          ds.setLoadCounts(ss.readLoadCounts), this.frameDebug = ds
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(ss) {
        var ds;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(ss), null === (ds = this.frameDebug) || void 0 === ds || ds.animationFrame()
      }
      sendsWent(ss, ds, xs) {
        this.ping.onFrame(ss.headerWord(wx.O.PingSent), ds), this.sendsStartMs = ds, this.sendsEndMs = xs
      }
      frameRan(ss, ds, xs, fs) {
        var Bs;
        this.ping.onFrame(ss.headerWord(wx.O.PingSent), xs);
        const Gs = this.tracker;
        this.pacing.onFrame(ss, Gs.isSampling());
        const Ys = ss.headerWord(wx.O.TickUs) / 1e3 + (0, Rx.J)();
        var Xs;
        (Gs.jR(Ys), null === (Bs = this.frameDebug) || void 0 === Bs || Bs.wasmFrame(ss, ds, xs, fs, Gs.isSampling(), Ys), null !== this.game) && (null === (Xs = this.frameDebug) || void 0 === Xs || Xs.inGame());
        const rs = this.sendsStartMs >= ds ? this.sendsEndMs - this.sendsStartMs : 0,
          Es = Math.max(0, xs - ds - Ys - rs);
        if ("drawn" !== fs) return void("paced" === fs ? (this.pacedCpuMs += Es, this.mainStall.paced()) : "skipped" === fs && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(ds), Gs.onFrameStart(ds);
        this.gpu.onFrame(ss.headerWord(wx.O.GpuSampled), ss.headerWord(wx.O.GpuTimed), ss.headerWord(wx.O.GpuFrameUs), Gs.isSampling()) && Gs.onGpuSampleStarted(), Gs.onFrameCpu(Es + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(ds)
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
          var ds;
          if (this.game = ss, null !== ss) null === (ds = this.frameDebug) || void 0 === ds || ds.joined();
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
        const ds = ss - this.fpsSpanStartMs;
        if (!(ds < lY.d)) {
          if (!document.hidden) {
            const xs = 1e3 * this.fpsFrames / ds;
            this.firstSpanFps ??= xs, this.initialFps = this.firstSpanFps, this.fpsOverTime = xs, (0, nY.d)(xs, ss)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ss
        }
      }
      flush() {
        const ss = this.followGame(),
          {
            cpuFrameMs: ds,
            refreshHz: xs,
            cpuBottleneck: Bs,
            frameIntervalCv: Gs,
            ...Ys
          } = this.tracker.snapshotAndReset(),
          Xs = this.shell.inGame(),
          rs = Xs && this.inGameAtLastFlush,
          Es = rs ? Ys : (0, yY.d)(Ys),
          qs = this.pacing.snapshotAndReset(rs);
        if (this.inGameAtLastFlush = Xs, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !ss || !this.shell.canSend()) return;
        const Ns = performance.now(),
          ws = (0, aY.x)((0, aY.v)(Ns), this.unsentPage),
          Vs = function(ss, ds, xs, Bs, Gs, Ys, Xs, rs) {
            var Es, qs, Ns, Ks, ws;
            const Ls = {},
              {
                canvas: Vs
              } = ss,
              Fs = (0, zY.l)({
                refreshHz: ds.refreshHz,
                msaa: ss.msaa(),
                autoMsaaOff: (0, JX.c)()
              });
            for (const is of (0, vY.h)()) {
              const Os = is.name;
              let ps;
              if ((0, UY.db)(Os)) ps = (0, aY.e)(Os);
              else if ((0, aY.l)(Os)) ps = rs[Os];
              else if ((0, zY.m)(Os)) ps = Fs[Os];
              else switch (Os) {
                case "fps":
                  ps = Bs;
                  break;
                case "mB":
                  ps = Gs;
                  break;
                case "nB":
                  ps = (0, xX.w)((0, fX.d)().n);
                  break;
                case "tB":
                  ps = Math.max(Vs.width, Vs.height);
                  break;
                case "hB":
                  ps = Math.min(Vs.width, Vs.height);
                  break;
                case "DB":
                  ps = navigator.hardwareConcurrency || null;
                  break;
                case "sG":
                  ps = (0, uJ.getWebGpuSupported)();
                  break;
                case "jG":
                  ps = null === ss.fallbackReason ? null : YX[ss.fallbackReason];
                  break;
                case "dG":
                  ps = ds.cpuFrameMs;
                  break;
                case "xG":
                  ps = ds.refreshHz;
                  break;
                case "fG":
                  ps = ds.cpuBottleneck;
                  break;
                case "JG":
                  ps = ds.frameIntervalCv;
                  break;
                case "GG":
                  ps = ds.frameMs;
                  break;
                case "YG":
                  ps = ds.tickMs;
                  break;
                case "wG":
                  ps = ds.mainBusyShare;
                  break;
                case "LG":
                  ps = ds.mainProbeDelayMs;
                  break;
                case "XG":
                  ps = ds.longAnimationFramesPerMin;
                  break;
                case "rG":
                  ps = ds.longAnimationFrameTimeShare;
                  break;
                case "qG":
                  ps = ds.longAnimationFrameScriptShare;
                  break;
                case "NG":
                  ps = ds.framesOver50msPerMin;
                  break;
                case "KG":
                  ps = ds.framesOver100msPerMin;
                  break;
                case "VG":
                  ps = ds.gpuPassMs;
                  break;
                case "FG":
                  ps = ds.gpuSubmitToDoneMs;
                  break;
                case "iG":
                  ps = xs.lagP50Ms;
                  break;
                case "OG":
                  ps = xs.lagP90Ms;
                  break;
                case "TG":
                  ps = (0, HY.i)(Ys);
                  break;
                case "PB":
                  ps = Xs;
                  break;
                case "pG":
                case "uG":
                case "gG":
                case "eG":
                case "SG":
                case "bG":
                case "WG":
                case "cG":
                case "HG":
                case "vG":
                case "UG":
                case "yG":
                case "ZG":
                case "CG":
                case "AG":
                  ps = null;
                  break;
                case "DG":
                  ps = (0, uJ.getPlatformType)();
                  break;
                case "sY":
                  ps = (0, uJ.getGpuVendor)();
                  break;
                case "jY":
                  ps = PY.d[ss.backend];
                  break;
                case "dY":
                  ps = (0, oY.d)();
                  break;
                case "xY":
                  ps = (0, uJ.getOperatingSystem)();
                  break;
                case "fY":
                  ps = (0, uJ.getTrafficSource)();
                  break;
                case "JY":
                  ps = null !== (Es = fs.c.get("gameEntrySource")) && void 0 !== Es ? Es : TY.e;
                  break;
                case "BY":
                  ps = null !== (qs = ds.frameLimiter) && void 0 !== qs ? qs : TY.e;
                  break;
                case "GY":
                  ps = (0, CY.i)();
                  break;
                case "YY":
                  ps = null !== (Ns = (0, AY.d)()) && void 0 !== Ns ? Ns : TY.e;
                  break;
                case "XY":
                  ps = (0, CY.c)(Vs.width, Vs.height);
                  break;
                case "rY":
                  ps = (0, vY.k)(-(new Date).getTimezoneOffset());
                  break;
                case "VY":
                  ps = null !== (Ks = ss.fallbackReason) && void 0 !== Ks ? Ks : TY.e;
                  break;
                case "OY":
                  ps = "ready";
                  break;
                case "pY":
                  ps = (0, uJ.getSoftwareRenderer)();
                  break;
                case "qY":
                  ps = (0, mY.c)();
                  break;
                case "NY":
                  ps = (0, IY.h)().replayState;
                  break;
                case "KY":
                  ps = (0, IY.h)().replaySelection;
                  break;
                case "wY":
                  ps = null !== ss.shaderPackReach() ? "true" : "false";
                  break;
                case "LY":
                  ps = kY.shaderPackPage.presetLabel(null !== ss.shaderPackReach());
                  break;
                case "uY":
                  ps = null !== (ws = ss.shaderPackReach()) && void 0 !== ws && ws.sceneDepth ? "true" : "false";
                  break;
                case "gY": {
                  const ds = ss.shaderPackReach();
                  ps = null !== ds && void 0 !== ds && ds.sunShadow ? "all" : null !== ds && void 0 !== ds && ds.airShadow ? "air" : "none";
                  break
                }
                case "eY":
                  ps = QY.A;
                  break;
                case "vY":
                  ps = (0, aY.m)();
                  break;
                case "EY": {
                  const ds = ss.Pw();
                  ps = null === ds ? TY.e : String(ds);
                  break
                }
                case "FY":
                case "iY":
                  ps = TY.e;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${Os}`)
              }
              if (void 0 === ps) throw new Error(`Metric ${Os} has no value`);
              Ls[Os] = ps
            }
            return Ls
          }(this.shell, {
            cpuFrameMs: ds,
            refreshHz: xs,
            cpuBottleneck: Bs,
            frameIntervalCv: Gs,
            ...Es
          }, qs, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), ws);
        if (Fs = this.shell.writeCmd, is = Ks.Cd, Os = function(ss) {
            const ds = (0, ls.g)((0, Nd.h)(ss)),
              xs = new Uint8Array(Ls.Sd.BYTES + ds.length);
            return new DataView(xs.buffer).setUint16(0, Nd.d.AnalyticsUpdate, !0), xs.set(ds, Ls.Sd.BYTES), xs
          }(Vs), (0, Ed.d)(), !Fs(Ls.l.Send, is, Os)) return this.unsentPage = ws, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Fs, is, Os;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, HY.f), (0, aY.r)(Vs, "wasm", Ns)
      }
    }
    var EX = xs(43138);

    function qX(ss, ds, xs) {
      const fs = new Map;
      return (0, EX.b)(((ss, xs, fs) => ds.Yr(ss, xs, fs)), ((ds, xs, Bs) => {
        const Gs = `${ds},${xs},${Bs}`;
        return fs.has(Gs) || fs.set(Gs, (0, jd.d)(ss, ds, xs, Bs)), fs.get(Gs)
      }), xs)
    }
    var NX = xs(43143),
      KX = xs(44494);

    function wX(ss) {
      const ds = null !== ss && 0 !== (Ls.s.playerFlags(ss.api.apiView, 0) & Ls.Cd.CursorAim);
      ds !== (0, KX.m)() && (0, KX.G)(ds, null !== ss)
    }

    function LX(ss) {
      return (0, ax.b)(lx.z, ss)
    }
    var VX = xs(44629);
    const FX = new Gs.f((ss => xs(53953)(`./${ss}/${ss}Client`)));
    let iX = null,
      OX = null;
    async function pX(ss) {
      iX ??= xs.e(36).then((() => xs(42468))).then((ss => {
        OX = ss.createDefaultClientPlugins
      }), (ss => {
        throw iX = null, ss
      })), await Promise.all([FX.load(ss), iX])
    }

    function uX(ss) {
      ss.load(new hj(Vf, new pf))
    }
    let gX = !1;
    const eX = new WeakMap;

    function RX(ss) {
      try {
        ss()
      } catch (ds) {
        console.error("[bloxd-wasm-client] a session-end step failed", ds)
      }
    }

    function SX(ss, ds) {
      ! function() {
        var ss, ds;
        Nf.Howler.volume();
        const xs = Nf.Howler;
        null === (ss = xs._autoResume) || void 0 === ss || ss.call(xs), null === (ds = xs._autoSuspend) || void 0 === ds || ds.call(xs)
      }();
      const xs = new us(ds.core, ds.memory, ds.audio);
      let Gs;
      try {
        Gs = new If(xs, ds.options)
      } catch (Ks) {
        return ss.crash(kf.B, Ks), null
      }(0, rs.f)(Qf(xs, Gs));
      const qs = new dY({
        running: ss,
        api: xs,
        core: ds.core,
        memory: ds.memory,
        staleOr: ds.staleOr,
        reportFault: ds.reportReplayFault,
        options: ds.options,
        sessionInfo: ds.sessionInfo,
        replayShaderPack: ds.replayShaderPack
      });
      (0, Rx.x)();
      const Ns = new Gf({
        api: xs,
        tables: Gs,
        sessionInfo: ds.sessionInfo,
        gameFactory: ss => FX.loadedFactory(ss),
        defaultPlugins: (ss, ds, xs, fs) => {
          if (null === OX) throw new Error("The default plugins started before they loaded");
          return OX(ss, ds, xs, fs)
        },
        serverOptions: ds.options,
        onNetEvent: ss => {
          qs.netEvent(ss), ds.onNetEvent(ss)
        },
        playSound: (ss, xs, fs, Bs, Gs, Ys, Xs) => ds.audio.playGame(ss, xs, fs, Bs, Gs, Ys, Xs),
        preloadSounds: ss => {
          ds.audio.preload(mj(ss))
        },
        onSessionEnd: () => {
          RX(Bs.l), RX(Wf), RX((() => {
            fs.c.set({
              openInGameMenuName: null
            })
          })), RX((() => {
            ds.audio.endSession()
          }))
        },
        beforeWrite: ds.beforeWrite,
        beforeOp: ds.beforeOp,
        cameraScreen: bf,
        showCameraFacing: Hf,
        reportCameraFault: ds.reportCameraFault,
        onEventOverflow: ds.onEventOverflow,
        screenBandY: Xs.l,
        replayEntities: qs.entityHooks,
        hasPackModel: ds.hasPackModel,
        connectionSuspended: ds.connectionSuspended
      });
      return Ns.attach(ss), eX.set(Ns, qs), Ef(Ns.items, ds.audio), ds.audio.preload(mj(yj.e)),
        function(ss) {
          ss.setClientFreeCameraGrant("isDev", !1);
          const ds = ds => {
            ss.setClientFreeCameraGrant("hasDeveloperRank", ds.playerHasRank("developer"))
          };
          (0, Ys.m)("userContextUpdated", ds)
        }(Ns), gX || (gX = !0, (0, Ys.m)("appManagerUpdated|openInGameMenuName", (ss => {
          !ss && (0, Es.p)().includes(Es.b) && (0, Es.q)(Es.b)
        }))), Ns
    }

    function bX(ss) {
      try {
        ss.closeGame()
      } finally {
        var ds;
        null === (ds = eX.get(ss)) || void 0 === ds || ds.stop(), eX.delete(ss)
      }
    }
  },
  44503: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => es,
      d: () => Ks,
      e: () => ps,
      i: () => gs,
      k: () => us,
      m: () => Rs
    });
    var fs = xs(842),
      Bs = xs(16),
      Gs = xs(19),
      Ys = xs(4630),
      Xs = xs(1536),
      rs = xs(36556),
      Es = xs(930),
      qs = xs(117),
      Ns = xs(838);

    function Ks() {
      var ss;
      const ds = (0, Ys.C)(),
        xs = function(ss, ds) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, Ys.s)(ss.pixelScale, ds),
            pixelated: (0, Ys.q)(ss.pixelSmoothing)
          }
        }(Bs.c.get("clientEscMenuOptions"), ds);
      return xs.sampleCount > 1 && (0, rs.c)() && (xs.sampleCount = 1), xs.n = null !== (ss = (0, rs.o)()) && void 0 !== ss ? ss : xs.n, fs.f.includes((0, qs.getSoftwareRenderer)()) && (xs.sampleCount = 1, xs.n = Math.max(xs.n, (0, Ys.s)(Ns.v.pixelScale, ds))), xs
    }
    let ws = null,
      Ls = null;
    const Vs = new Set;
    let Fs = null;

    function is() {
      for (const ss of Vs) ss()
    }

    function Os() {
      if (null === ws) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), Ls = ss, ws = new Ys.c(ss, is)
      }
      return ws
    }

    function ps(ss) {
      const ds = (0, Ys.j)(),
        [xs, fs] = Os().size(ds);
      return (0, Ys.g)(xs, fs, ds, ss.n)
    }

    function us(ss) {
      var ds, xs, fs, Bs;
      const Gs = (0, Ys.j)(),
        [rs, Es] = Os().size(Gs);
      if (rs <= 0 || Es <= 0) return null;
      const qs = (0, Ys.g)(rs, Es, Gs, Ks().n);
      return (0, Ys.e)(ss, qs), ss.style.left = `${null!==(ds=null===(xs=Fs)||void 0===xs?void 0:xs.rect.left)&&void 0!==ds?ds:0}px`, ss.style.top = `${null!==(fs=null===(Bs=Fs)||void 0===Bs?void 0:Bs.rect.top)&&void 0!==fs?fs:0}px`, (0, Xs.nb)(ss.style, Fs), qs
    }

    function gs(ss) {
      Fs = ss, Os(), (0, Xs.eb)(Ls.style, ss, ""), is()
    }

    function es(ss, ds) {
      ss.style.imageRendering = (0, Ys.G)(ds.pixelated)
    }

    function Rs(ss, ds) {
      const xs = (0, Gs.m)("appManagerUpdated|clientEscMenuOptions", (() => {
          es(ss, Ks()), ds()
        })),
        fs = (0, rs.C)(ds),
        Bs = (0, Es.j)(ds);
      return Os(), Vs.add(ds), () => {
        xs(), fs(), Bs(), Vs.delete(ds)
      }
    }
  },
  44571: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      f: () => Os,
      h: () => rs,
      l: () => Rs,
      p: () => es,
      r: () => bs,
      v: () => Ws
    });
    var fs = xs(2827);
    const Bs = 8388608,
      Gs = 1e3,
      Ys = 3e4;
    class Xs extends Error {
      constructor(ss, ds, xs) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${ds} failed`, xs), this.stage = ss, this.source = ds, this.name = "ShellImageError"
      }
    }
    async function rs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.M,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return qs(await Es(ss, ds), "string" === typeof ss ? ss : null, xs)
    }
    async function Es(ss, ds) {
      if ("string" !== typeof ss) return ss;
      try {
        return await ds(ss)
      } catch (xs) {
        throw new Xs("fetch", ss, {
          cause: xs
        })
      }
    }
    async function qs(ss, ds, xs) {
      try {
        const ds = new Blob([ss.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(ds, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: xs
        })
      } catch (fs) {
        throw new Xs("decode", null !== ds && void 0 !== ds ? ds : `${ss.byteLength} bytes`, {
          cause: fs
        })
      }
    }
    let Ns = null;
    const Ks = new Map;
    let ws = 1;
    const Ls = new Map,
      Vs = new Map,
      Fs = new Map;
    let is = null;

    function Os(ss) {
      var ds;
      if (Ns = ss, null !== ss) {
        null === (ds = ss.UGs) || void 0 === ds || ds.call(ss, gs);
        for (const [ds, xs] of Ks) ps(ss, ds, xs);
        Ks.clear()
      }
    }

    function ps(ss, ds, xs) {
      Ls.has(ds) && void 0 !== ss.ZGs ? ss.ZGs(ds, xs) : ss.TGs(ds, xs)
    }

    function us(ss, ds) {
      Ns ? ps(Ns, ss, ds) : Ks.set(ss, ds)
    }

    function gs(ss) {
      const ds = Ls.get(ss);
      void 0 === ds || ds.decoding || (ds.decoding = !0, qs(ds.bytes, ds.url, ds.orientation).then((xs => {
        ds.decoding = !1, Ls.get(ss) === ds ? (ds.failures = 0, us(ss, xs)) : xs.close()
      }), (xs => {
        ds.decoding = !1, ds.failures++, 1 === ds.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, xs), setTimeout((() => {
          gs(ss)
        }), Math.min(Gs * 2 ** (ds.failures - 1), Ys))
      })))
    }

    function es(ss) {
      const ds = ws++;
      return us(ds, ss), ds
    }
    async function Rs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs.M,
        Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Gs && "string" === typeof ds && function() {
          if (null === is) {
            let ds = null;
            try {
              var ss;
              ds = null !== (ss = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== ss ? ss : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            is = "on" === ds
          }
          return is
        }()) {
        const fs = function(ss, ds, xs, fs) {
          const Bs = `${xs} ${ss}`,
            Gs = Vs.get(Bs);
          if (void 0 === Gs) {
            const Gs = {
              key: Bs,
              holders: new Set([fs]),
              loaded: Ss(ss, ds, xs, !0)
            };
            return Vs.set(Bs, Gs), Gs.loaded.then((ss => {
              Fs.set(ss.id, Gs)
            }), (() => {
              Vs.get(Bs) === Gs && Vs.delete(Bs)
            })), Gs.loaded
          }
          if (Gs.holders.has(fs)) return null;
          return Gs.holders.add(fs), Gs.loaded.catch((() => Ss(ss, ds, xs, !0)))
        }(ds, xs, Bs, ss);
        if (null !== fs) return fs
      }
      return Ss(ds, xs, Bs, Gs)
    }
    async function Ss(ss, ds, xs, fs) {
      const Gs = "string" === typeof ss ? ss : null,
        Ys = await Es(ss, ds),
        Xs = await qs(Ys, Gs, xs),
        {
          width: rs,
          height: Ns
        } = Xs,
        Ks = ws++;
      return fs && rs * Ns * 4 >= Bs && Ls.set(Ks, {
        bytes: Ys.slice(),
        url: Gs,
        orientation: xs,
        decoding: !1,
        failures: 0
      }), us(Ks, Xs), {
        id: Ks,
        width: rs,
        height: Ns
      }
    }

    function bs(ss, ds) {
      const xs = Fs.get(ds);
      void 0 !== xs && (!xs.holders.delete(ss) || xs.holders.size > 0) || cs(ds)
    }

    function Ws(ss) {
      const ds = Fs.get(ss);
      void 0 !== ds && ds.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : cs(ss)
    }

    function cs(ss) {
      var ds;
      const xs = Fs.get(ss);
      void 0 !== xs && (Fs.delete(ss), Vs.get(xs.key) === xs && Vs.delete(xs.key)), Ls.delete(ss);
      const fs = Ks.get(ss);
      if (fs) return fs.close(), void Ks.delete(ss);
      null === (ds = Ns) || void 0 === ds || ds.CGs(ss)
    }
  },
  11457: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => Gs
    });
    var fs = xs(11392);
    const Bs = "Air",
      Gs = Object.freeze(new fs.f(Bs, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);