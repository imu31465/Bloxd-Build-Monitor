export const id = 78;
export const ids = [78];
export const modules = {
  54996: (ss, ws, Gs) => {
    var us = {
      "./bedwars/bedwarsClient": [43312, 196, 192, 10],
      "./bridgeBattle/bridgeBattleClient": [43402, 11],
      "./buildAFactory2/buildAFactory2Client": [42447, 98, 95, 99, 96, 314, 12],
      "./carDash/carDashClient": [43411, 99, 13],
      "./classic/classicClient": [43416, 14],
      "./classic/smp2/smp2Client": [43425, 15],
      "./clutch/clutchClient": [43442, 16],
      "./containmentBreach/containmentBreachClient": [43445, 252, 17],
      "./cooking/cookingClient": [43587, 18],
      "./defusal/defusalClient": [43593, 19],
      "./frontline/frontlineClient": [43597, 98, 95, 99, 96, 20],
      "./goalRush/goalRushClient": [43621, 21],
      "./greenville/greenvilleClient": [43627, 186, 253, 22],
      "./hideseek/hideseekClient": [43677, 23],
      "./luckyBedwars/luckyBedwarsClient": [43683, 24],
      "./murderMystery/murderMysteryClient": [43688, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [43696, 26],
      "./oneBlock/oneBlockClient": [43700, 27],
      "./plots/plotsClient": [43716, 28],
      "./pvpCiv/pvpCivClient": [43797, 29],
      "./secretSanta/secretSantaClient": [43802, 318, 30],
      "./shooting/shootingClient": [43806, 31],
      "./skyIslands/skyIslandsClient": [43808, 32],
      "./skyblock/skyblockClient": [42510, 98, 292, 186, 284, 33],
      "./snowballForts/snowballFortsClient": [43817, 321, 34],
      "./tsunami/tsunamiClient": [43820, 35]
    };

    function ns(ss) {
      if (!Gs.o(us, ss)) return Promise.resolve().then((() => {
        var ws = new Error("Cannot find module '" + ss + "'");
        throw ws.code = "MODULE_NOT_FOUND", ws
      }));
      var ws = us[ss],
        ns = ws[0];
      return Promise.all(ws.slice(1).map(Gs.e)).then((() => Gs(ns)))
    }
    ns.keys = () => Object.keys(us), ns.id = 54996, ss.exports = ns
  },
  40160: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      f: () => Ks,
      i: () => os,
      k: () => bs,
      o: () => Cs
    });
    var us = Gs(710),
      ns = Gs(2110),
      cs = Gs(7080);
    class Es {
      constructor(ss, ws) {
        this.width = ss, this.capacity = ws, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * ws)
      }
      push(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = this.data,
          us = this.next * this.width;
        for (let ns = 0; ns < this.width; ns++) Gs[us + ns] = ss[ws + ns];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const Gs = [],
          us = (this.next - this.size + this.capacity) % this.capacity;
        for (let ns = 0; ns < this.size; ns++) {
          const cs = (us + ns) % this.capacity * this.width;
          this.data[cs + ss] >= ws && Gs.push(Array.from(this.data.subarray(cs, cs + this.width)))
        }
        return Gs
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const Ks = 16,
      bs = {
        idle: 0,
        Uo: 1,
        EY: 2,
        JY: 3,
        Lq: 4
      },
      os = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Zs = {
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
      Us = 12e3,
      Ps = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      xs = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      qs = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      ks = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Qs = ["nowMs", "change", "count"];

    function Ms(ss) {
      return "js" === ss ? Zs.jsClient : Zs.wasmClient
    }
    class ls {
      constructor() {
        this.steps = new Es(Ks, Us), this.events = new Es(xs.length, Us), this.frames = new Es(qs.length, Us), this.cameraSets = new Es(cs.h, 256), this.changes = new Es(Qs.length, 256)
      }
    }
    const Cs = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(xs.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, ws) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ms(ss)) : ws && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Zs.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ls, null !== this.startedClient && this.changeAt(this.startedAtMs, Ms(this.startedClient), 1))
      }
      step(ss, ws) {
        var Gs;
        ss[ws + 6] !== bs.Lq && (null === (Gs = this.rings) || void 0 === Gs || Gs.steps.push(ss, ws))
      }
      cameraSet(ss, ws) {
        var Gs;
        null === (Gs = this.rings) || void 0 === Gs || Gs.cameraSets.push(ss, ws)
      }
      mouseMove(ss, ws) {
        const Gs = this.rings;
        if (null === Gs) return;
        const us = this.sample;
        us[0] = ss.timeStamp, us[1] = performance.now(), us[2] = ss.movementX, us[3] = ss.movementY, us[4] = ws ? 1 : 0, Gs.events.push(us)
      }
      frame(ss, ws, Gs, us) {
        const ns = this.rings;
        if (null === ns || us === os.none) return;
        const cs = this.sample;
        cs[0] = performance.now(), cs[1] = ss, cs[2] = ws, cs[3] = Gs, cs[4] = us, ns.frames.push(cs)
      }
      change(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, ws)
      }
      changeAt(ss, ws, Gs) {
        const us = this.rings;
        if (null === us) return;
        const ns = this.sample;
        ns[0] = ss, ns[1] = ws, ns[2] = Gs, us.changes.push(ns)
      }
      dumpText() {
        var ss, ws;
        const Gs = this.rings;
        return [`look records (${this.startedClient}): ${Ps.join(",")}`, ...null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${xs.join(",")}`, ...null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.events.lines()) && void 0 !== ws ? ws : []].join("\n")
      }
      toJson(ss, ws) {
        var Gs;
        const ns = ss - 6e4,
          cs = this.rings,
          Es = function(ss, ws) {
            var Gs;
            let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const cs = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.rows(us, ns)) && void 0 !== Gs ? Gs : [];
            return {
              columns: ws,
              fromMs: 0 === cs.length ? null : cs[0][us],
              rows: cs
            }
          };
        return {
          version: us.e,
          client: null !== (Gs = this.startedClient) && void 0 !== Gs ? Gs : "not started",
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
          Dk: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...ws,
          outcomes: bs,
          frameKinds: os,
          changes: Zs,
          lookSteps: Es(null === cs || void 0 === cs ? void 0 : cs.steps, Ps),
          mouseMoves: Es(null === cs || void 0 === cs ? void 0 : cs.events, xs, 1),
          frames: Es(null === cs || void 0 === cs ? void 0 : cs.frames, qs),
          cameraSets: Es(null === cs || void 0 === cs ? void 0 : cs.cameraSets, ks),
          pageChanges: Es(null === cs || void 0 === cs ? void 0 : cs.changes, Qs)
        }
      }
      save(ss) {
        const ws = JSON.stringify(this.toJson(performance.now(), ss));
        (0, ns.b)(new Blob([ws], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  11571: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(22),
      ns = Gs(1155),
      cs = Gs(100);

    function Es() {
      const ss = us.e.get("clientEscMenuOptions");
      return us.e.get("isTouchScreen") || (0, cs.isMobile)() ? (0, ns.I)(ss) : ss.mouseSensitivity
    }
  },
  11426: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      g: () => Es,
      i: () => Ks,
      m: () => bs
    });
    var us = Gs(25);
    const ns = "touchSprintChanged";
    let cs = !0;

    function Es() {
      return cs
    }

    function Ks(ss) {
      ss !== cs && (cs = ss, us.j.bo(ns, ss))
    }

    function bs(ss, ws) {
      return null !== ss && null !== ws && ss > ws
    }
  },
  54988: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us,
      d: () => ns
    });
    const us = ["recording", "freecam", "keyframe"];

    function ns() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  37233: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      e: () => bs
    });
    var us = Gs(22);
    const ns = 24,
      cs = "farNametags",
      Es = 1e5;

    function Ks() {
      var ss;
      return null === (ss = us.e.get("showDistantNametags")) || void 0 === ss || ss
    }

    function bs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(cs),
          ws = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(ws) && ws >= 0 ? Math.min(ws, Es) : null
      }()) && void 0 !== ss ? ss : Ks() ? 0 : ns
    }
  },
  46319: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      blockIdOf: () => Qj.e,
      clearWasmCameraScreen: () => In,
      creativeItemIds: () => ru.creativeItemIds,
      decodeMapSettings: () => Cj,
      drainTextRerasters: () => JK.d,
      enchantmentPerksOf: () => ru.enchantmentPerksOf,
      endGameHost: () => Bj,
      followCursorAim: () => lj,
      followMenuPrefs: () => ec,
      loadAudio: () => Fj,
      loadClientGame: () => yj,
      loadTextIcons: () => JK.h,
      rasterText: () => EK.c,
      readBoardToEdit: () => kj,
      readDrawCensus: () => mj.f,
      setTextHost: () => JK.p,
      setTextLocalPlayer: () => JK.q,
      showInCreativeInvenOf: () => ru.showInCreativeInvenOf,
      startGameHost: () => ej,
      startShellAnalytics: () => Pj,
      startSkyFeed: () => OK,
      textChanged: () => JK.w,
      warmText: () => EK.f,
      wasmCameraScreen: () => On
    });
    Gs(40396);
    var us = Gs(22),
      ns = Gs(40784),
      cs = Gs(43230),
      Es = Gs(25),
      Ks = Gs(5731),
      bs = Gs(40777),
      os = Gs(1490),
      Zs = Gs(683),
      Us = Gs(42198),
      Ps = Gs(7073),
      xs = Gs(39913),
      qs = Gs(45087);
    const ks = qs.Kb / 4,
      Qs = qs.q.PlaySound,
      Ms = qs.q.SoundReset,
      ls = Ps.cb.ReplayFailed,
      Cs = Ps.cb.RecorderEvent;
    class ms {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ss, this.memory = ws, this.audio = Gs, this.serverIds = new Int32Array(256).fill(qs.Pc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(qs.v.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new qs.$(ss, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.HKs(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ss, ws) {
        const Gs = this.eventView();
        return new Uint8Array(Gs.buffer, Gs.byteOffset + ss, ws)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return qs.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return qs.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ss = this.apiView,
          ws = qs.v.entRenderPtr(ss, 0),
          Gs = qs.v.entVisPtr(ss, 0),
          us = qs.v.entCapacity(ss, 0);
        if (ws !== this.renderPtr || Gs !== this.visPtr || us !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = ws, this.visPtr = Gs, this.capacity = us, this.renderBuffer = this.buffer;
          const ss = this.memoryView(Float32Array, ws, us * ks, "the render array"),
            ns = this.memoryView(Uint8Array, Gs, us, "the visibility array");
          this.renderCapacity = ss && ns ? us : 0, this.render = ss && ns ? ss : new Float32Array(0), this.vis = ss && ns ? ns : new Uint8Array(0)
        }
      }
      memoryView(ss, ws, Gs, us) {
        try {
          return (0, xs.o)(ss, this.memory().buffer, ws, Gs, us)
        } catch (ns) {
          return this.keepCorruption(ns), null
        }
      }
      memoryData(ss, ws, Gs, us) {
        try {
          return (0, xs.f)(this.memory().buffer, ss, ws, Gs, us)
        } catch (ns) {
          return this.keepCorruption(ns), null
        }
      }
      scratchData(ss, ws) {
        const Gs = this.scratch(),
          us = this.scratchView;
        return (null === us || void 0 === us ? void 0 : us.buffer) === this.memory().buffer && us.byteOffset === Gs && us.byteLength >= ss ? us : (this.scratchView = this.memoryData(Gs, ss, 8, ws), this.scratchView)
      }
      reportCorruption(ss) {
        this.keepCorruption(new xs.d(ss))
      }
      keepCorruption(ss) {
        if (!(ss instanceof xs.d)) throw ss;
        this.corruption ??= ss
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ss, ws, Gs) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: us,
          len: ns
        } = ss;
        this.eventsPtr = us, this.eventsLen = ns, this.eventsBuffer = null;
        const cs = this.eventView();
        for (let os = 0; os < ns;) {
          const ss = cs.getUint32(os, !0),
            Gs = 65535 & ss,
            us = ss >>> 16,
            ns = os + Ps._;
          if (Gs === qs.q.EntitySpawned) {
            var Es;
            if (us !== qs.Mb.BYTES) throw Fs(Gs, os, us);
            const ss = qs.Mb.serverId(cs, ns);
            this.spawned(ss, qs.Mb.index(cs, ns), qs.Mb.kind(cs, ns)), null === (Es = ws.entityAdded) || void 0 === Es || Es.call(ws, ss)
          } else if ((Gs === qs.q.ChunkSlot || Gs === qs.q.EntityInfoChanged) && !(0, qs.ne)(Gs, cs, ns, us, ws)) throw Fs(Gs, os, us);
          os = ns + (0, Ps.Ge)(us)
        }
        try {
          var Ks;
          null === (Ks = ws.afterPrescan) || void 0 === Ks || Ks.call(ws), this.throwCorruption(), !Gs() && this.dispatch(ss, ws, Gs) && (this.throwCorruption(), this.applyListener(), ws.afterWalk(ss.kind)), this.throwCorruption()
        } catch (bs) {
          throw bs instanceof xs.d && (this.corruption ??= bs), bs
        } finally {
          Gs() || null !== this.corruption || this.applyDespawns(ns, ws)
        }
      }
      applyDespawns(ss, ws) {
        const Gs = this.eventView();
        for (let ns = 0; ns < ss;) {
          const ss = Gs.getUint32(ns, !0),
            cs = ns + Ps._;
          if ((65535 & ss) === qs.q.EntityDespawned && ss >>> 16 === qs.Mb.BYTES) {
            const ss = qs.Mb.serverId(Gs, cs);
            var us;
            if (this.despawned(ss, qs.Mb.index(Gs, cs))) null === (us = ws.entityRemoved) || void 0 === us || us.call(ws, ss)
          }
          ns = cs + (0, Ps.Ge)(ss >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ss, ws, Gs) {
        const {
          len: us,
          net: ns,
          netOffsets: cs
        } = ss;
        let Es = this.eventView(),
          Ks = 0;
        for (let Ds = 0; Ds < us;) {
          const ss = Es.getUint32(Ds, !0),
            us = 65535 & ss,
            zs = ss >>> 16,
            Os = Ds + Ps._;
          let Is = !1;
          if (Ks < ns.length && cs[Ks] === Ds) ws.netEvent(ns[Ks]), Ks++, Is = !0;
          else if (us === Ps.cb.LocalPlayerBound) {
            var bs;
            if (zs !== Ps.Ob) throw Fs(us, Ds, zs);
            null === (bs = ws.localPlayerBound) || void 0 === bs || bs.call(ws, Es.getInt32(Os, !0)), Is = !0
          } else if (us === Ps.cb.LocalHurt) {
            var os;
            if (zs !== Ps.Kb) throw Fs(us, Ds, zs);
            null === (os = ws.localHurt) || void 0 === os || os.call(ws, Es.getInt32(Os, !0), Es.getFloat32(Os + 4, !0), Es.getUint32(Os + 8, !0)), Is = !0
          } else if (us === Ps.cb.AttackHit) {
            var Zs;
            if (zs !== Ps.b) throw Fs(us, Ds, zs);
            const ss = Es.getFloat32(Os, !0),
              Gs = Es.getFloat32(Os + 4, !0),
              ns = Es.getFloat32(Os + 8, !0),
              cs = Es.getUint32(Os + 12, !0);
            null === (Zs = ws.attackHit) || void 0 === Zs || Zs.call(ws, ss, Gs, ns, 0 !== (cs & Ps.i.Crit), 0 !== (cs & Ps.i.HitSelf))
          } else if (us === Ps.cb.PhysicsType) {
            var Us;
            if (zs !== Ps.rc) throw Fs(us, Ds, zs);
            null === (Us = ws.physicsType) || void 0 === Us || Us.call(ws, Es.getUint32(Os, !0), Es.getInt32(Os + 4, !0)), Is = !0
          } else if (us === Ps.cb.VehicleEffect) {
            var xs;
            const ss = ys(Es, Os, zs);
            if (null === ss) throw Fs(us, Ds, zs);
            null === (xs = ws.vehicleEffect) || void 0 === xs || xs.call(ws, ss.op, ss.name, ss.icon, ss.level, ss.durationMs), Is = !0
          } else if (us === Ps.cb.ZoomChanged) {
            var ks;
            if (zs !== Ps.he) throw Fs(us, Ds, zs);
            null === (ks = ws.zoomChanged) || void 0 === ks || ks.call(ws, Es.getFloat32(Os, !0), Es.getUint8(Os + 4)), Is = !0
          } else if (us === Ps.cb.ZoomDisabled) {
            var ms;
            if (0 !== zs) throw Fs(us, Ds, zs);
            null === (ms = ws.zoomDisabled) || void 0 === ms || ms.call(ws), Is = !0
          } else if (us === Ps.cb.BhopDisabled) {
            var gs;
            if (0 !== zs) throw Fs(us, Ds, zs);
            null === (gs = ws.bhopDisabled) || void 0 === gs || gs.call(ws), Is = !0
          } else if (us === Ps.cb.GameCamera) {
            var rs;
            null === (rs = ws.gameCamera) || void 0 === rs || rs.call(ws, new Uint8Array(Es.buffer, Es.byteOffset + Os, zs).slice()), Is = !0
          } else if (us === qs.q.ChunkSlot || us === qs.q.EntityInfoChanged);
          else if (us >= Qs && us <= Ms) {
            if (this.audio && !this.audio.onAudioEvent(us, Es, Os, zs)) throw Fs(us, Ds, zs)
          } else if (us >= ls && us <= Cs) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(us, Es, Os, zs)) throw Fs(us, Ds, zs);
              Is = !0
            }
          } else if (us >= qs.fd && us <= qs.jd && us !== Ps.cb.EnvLighting) {
            if (!(0, qs.ne)(us, Es, Os, zs, ws)) throw Fs(us, Ds, zs);
            Is = !0
          }
          if (Is) {
            if (Gs()) return !1;
            Es = this.eventView()
          }
          Ds = Os + (0, Ps.Ge)(zs)
        }
        return !Gs()
      }
      applyListener() {
        var ss;
        if (!this.audio) return;
        const ws = qs.v.audioViewPtr(this.apiView, 0),
          Gs = this.memory().buffer;
        let us = this.audioView;
        (null === (ss = us) || void 0 === ss ? void 0 : ss.buffer) === Gs && us.byteOffset === ws || (us = (0, xs.f)(Gs, ws, qs.w.BYTES, 8, "the audio view"), this.audioView = us), us && this.audio.applyListener(us)
      }
      indexOf(ss) {
        return this.indexById.get("number" === typeof ss ? ss : +ss)
      }
      isLocal(ss) {
        return ss !== qs.Pc && ss === qs.v.localId(this.apiView, 0)
      }
      zC(ss) {
        const ws = [0, 0, 0];
        return this.readPosition("number" === typeof ss ? ss : +ss, ws) ? ws : null
      }
      readPosition(ss, ws) {
        const Gs = this.apiView;
        if (void 0 !== this.indexById.get(ss) && this.isLocal(ss)) {
          for (let ss = 0; ss < 3; ss++) ws[ss] = qs.v.localPos(Gs, 0, ss);
          return !0
        }
        return this.readDrawnPosition(ss, ws)
      }
      readDrawnPosition(ss, ws) {
        const Gs = this.apiView,
          us = this.indexById.get(ss);
        if (void 0 === us || us >= this.renderCapacity) return ws[0] = ws[1] = ws[2] = NaN, !1;
        const ns = us * ks;
        for (let cs = 0; cs < 3; cs++) ws[cs] = this.render[ns + cs] + qs.v.origin(Gs, 0, cs);
        return !0
      }
      checkValid(ss) {
        return void 0 !== this.indexOf(ss)
      }
      isAlive(ss) {
        const ws = this.indexOf(ss);
        if (void 0 === ws) return null;
        if (this.ensureViews(), ws >= this.renderCapacity) return null;
        const Gs = this.vis[ws];
        return 0 === Gs ? null : 0 !== (Gs & qs.ke.Alive)
      }
      getEntityType(ss) {
        const ws = this.indexOf(ss);
        return void 0 === ws ? this.isLocal("number" === typeof ss ? ss : +ss) ? "Player" : null : rs(this.kinds[ws])
      }
      spawned(ss, ws, Gs) {
        if (ws >= 1048576) throw new xs.d(`entity ${ss} spawned at index ${ws}`);
        this.ensureIndex(ws), this.serverIds[ws] === ss && null !== this.idStr[ws] || (this.idStr[ws] = String(ss)), this.serverIds[ws] = ss, this.kinds[ws] = Gs, this.indexById.set(ss, ws)
      }
      despawned(ss, ws) {
        let Gs = !1;
        return this.indexById.get(ss) === ws && (this.indexById.delete(ss), Gs = !0), ws < this.serverIds.length && this.serverIds[ws] === ss && (this.serverIds[ws] = qs.Pc, this.kinds[ws] = 0, this.idStr[ws] = null), Gs
      }
      ensureIndex(ss) {
        const ws = this.serverIds.length;
        if (ss < ws) return;
        let Gs = 2 * ws;
        for (; Gs <= ss;) Gs *= 2;
        const us = new Int32Array(Gs).fill(qs.Pc);
        us.set(this.serverIds), this.serverIds = us;
        const ns = new Uint16Array(Gs);
        ns.set(this.kinds), this.kinds = ns;
        for (let cs = ws; cs < Gs; cs++) this.idStr.push(null)
      }
      eventView() {
        const ss = this.memory().buffer;
        return ss !== this.eventsBuffer && (this.eventsBuffer = ss, this.events = new DataView(ss, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ss = this.memory().buffer;
        this.buffer = ss, this.viewPtr < 0 && (this.viewPtr = this.core.BJs()), this.view = new DataView(ss, this.viewPtr, qs.v.BYTES), this.rereadDirectory()
      }
    }

    function gs(ss) {
      return ss >>> qs.d === qs.r.Item
    }

    function rs(ss) {
      var ws, Gs;
      const us = ss & qs.h;
      switch (ss >>> qs.d) {
        case qs.r.Lifeform:
          return null !== (ws = Zs.h[us]) && void 0 !== ws ? ws : null;
        case qs.r.Throwable:
          return null !== (Gs = Us.l[us]) && void 0 !== Gs ? Gs : null;
        case qs.r.Mesh:
          return "Mesh";
        case qs.r.Audio:
          return "AudioEntity";
        case qs.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const Ds = new TextDecoder;

    function ys(ss, ws, Gs) {
      if (Gs < Ps.Kd.HEAD_BYTES) return null;
      const us = ss.getUint32(ws, !0),
        ns = ss.getUint32(ws + 20, !0),
        cs = ss.getUint32(ws + 24, !0),
        Es = Ps.Kd.HEAD_BYTES + (0, Ps.Ge)(ns);
      if (us !== Ps.Kd.UPDATE && us !== Ps.Kd.REMOVE || ns > Gs || Es + cs > Gs) return null;
      const Ks = (Gs, us) => Ds.decode(new Uint8Array(ss.buffer, ss.byteOffset + ws + Gs, us)),
        bs = ss.getFloat64(ws + 12, !0);
      return {
        op: us,
        level: ss.getFloat64(ws + 4, !0),
        durationMs: Number.isNaN(bs) ? null : bs,
        name: Ks(Ps.Kd.HEAD_BYTES, ns),
        icon: Ks(Es, cs)
      }
    }

    function Fs(ss, ws, Gs) {
      return new xs.d(`event ${ss} at ${ws} of ${Gs} bytes`)
    }
    var zs = Gs(8698),
      Os = Gs(418),
      Is = Gs(394),
      es = Gs(43227),
      Bs = Gs(40814),
      Hs = Gs(2323),
      Ts = Gs(45306),
      hs = Gs(2269),
      Ss = Gs(40691),
      ts = Gs(43261),
      Rs = Gs(43249),
      Ws = Gs(40996),
      Vs = Gs(43236),
      Ls = Gs(45114),
      ps = Gs(3858),
      vs = Gs(43255);

    function Ys(ss) {
      if (!(0, vs.e)(ss)) return null;
      const ws = Number(ss);
      return (0 | ws) === ws ? ws : null
    }
    class as {
      constructor(ss) {
        this.api = ss, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, Vs.i)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.YG = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = qs.Pc, this.localName = String(qs.Pc)
      }
      readView() {
        this.defaultPoseRead = !1, this.YG = null;
        const ss = this.api.queries.directorView() >= qs.Bb.BYTES ? this.api.scratchData(qs.Bb.BYTES, "the director's view") : null;
        null !== ss && (this.defaultFov = (0, hs.E)(qs.Bb.fov(ss, 0)), this.baseFov = (0, hs.E)(qs.Bb.baseFov(ss, 0)), this.aspect = qs.Bb.aspect(ss, 0), this.bodyHeading = qs.Bb.bodyHeading(ss, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ss) {
        this.viewHeading = ss
      }
      get localPlayerId() {
        const ss = qs.v.localId(this.api.apiView, 0);
        return ss !== this.localId && (this.localId = ss, this.localName = String(ss)), this.localName
      }
      getEntityPosition(ss) {
        return this.readEntity(ss) ? this.entityFeet : null
      }
      getEntityAimPoint(ss) {
        return this.readEntity(ss) ? this.entityAim : null
      }
      getEntityHeading(ss) {
        const ws = Ys(ss);
        if (null === ws) return null;
        const Gs = qs.v.localId(this.api.apiView, 0);
        return ws === Gs && Gs !== qs.Pc ? this.viewHeading : this.readEntity(ss) ? this.entityHeading : null
      }
      getEntityPitch(ss) {
        return this.readEntity(ss) ? this.entityPitch : null
      }
      getEntityLookHeading(ss) {
        return this.readEntity(ss) ? this.entityLookHeading : null
      }
      raycastTerrain(ss, ws, Gs) {
        const us = this.api.queries.cameraSweep(ss[0], ss[1], ss[2], ws[0], ws[1], ws[2], Gs);
        return us < Gs - 1e-6 ? us : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ss = this.defaultPose;
        ss.fov = this.defaultFov;
        const ws = this.api.queries.directorDefaultPose() >= qs.tb.BYTES ? this.api.scratchData(qs.tb.BYTES, "the director's default pose") : null;
        if (null === ws) return ss;
        for (let Gs = 0; Gs < 3; Gs++) ss.position[Gs] = qs.tb.eye(ws, 0, Gs);
        return ss.heading = qs.tb.heading(ws, 0), ss.pitch = qs.tb.pitch(ws, 0), ss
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
        const ws = Ys(ss);
        if (null === ws) return !1;
        if (ws === this.YG) return this.entityLive;
        this.YG = ws;
        const Gs = this.api.queries.directorEntity(ws) >= qs.wb.BYTES ? this.api.scratchData(qs.wb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== Gs, null === Gs) return !1;
        for (let cs = 0; cs < 3; cs++) this.entityFeet[cs] = qs.wb.feet(Gs, 0, cs), this.entityAim[cs] = this.entityFeet[cs];
        this.entityAim[1] += qs.wb.eyeHeight(Gs, 0), this.entityHeading = qs.wb.heading(Gs, 0);
        const us = qs.wb.pitch(Gs, 0);
        this.entityPitch = Number.isNaN(us) ? null : us;
        const ns = qs.wb.lookHeading(Gs, 0);
        return this.entityLookHeading = Number.isNaN(ns) ? null : ns, !0
      }
    }
    const fs = {
        mode: "default"
      },
      Ns = {
        show: () => {},
        clear: () => {}
      };

    function Xs() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class As {
      constructor(ss) {
        this.options = ss, this.Xo = void 0, this.director = void 0, this.latest = fs, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          qL: 0,
          lL: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = qs.pb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Oq = new Int32Array(3 * qs.Rd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * qs.Rd), this.Xo = new as(ss.api), this.director = new Rs.c(this.Xo)
      }
      settingsChanged(ss) {
        let ws = fs;
        if (ss.length > 0) try {
          ws = (0, Ls.c)(ss)
        } catch {}
        this.latest = ws, this.pending = ws
      }
      call(ss, ws, Gs, us, ns, cs) {
        var Es, Ks;
        this.holding = !1;
        const bs = this.answeredPose && 0 === (us & qs.xb.Held);
        let os;
        try {
          os = this.answer(ss, ws, Gs, us, ns, cs), this.threw = !1
        } catch (Zs) {
          this.options.reportError(Zs);
          os = !this.threw && this.answeredPose && !bs ? this.sendLastPose() : qs.pb.None, this.threw = !0
        }
        return this.answeredPose = os !== qs.pb.None, this.holding = this.answeredPose && !bs, null === (Es = (Ks = this.options).showFacing) || void 0 === Es || Es.call(Ks, this.holding ? this.facing : null), os
      }
      holdsView() {
        return this.holding
      }
      answer(ss, ws, Gs, us, ns, cs) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Xo: Es
        } = this;
        Es.readView();
        if (0 !== (us & qs.xb.Held) || Es.setViewHeading((0, Ss.D)(Es.bodyHeading)), void 0 !== this.pending) {
          const ss = this.pending;
          this.pending = void 0, this.director.setSettings(ss), this.syncShownSettings()
        }
        this.readLook((0, ps.h)(ws), (0, ps.h)(Gs), us, (0, ps.h)(ns), (0, ps.h)(cs));
        const Ks = this.director.update(ss / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Ks) return qs.pb.None;
        const bs = this.lastPose;
        return (0, Vs.g)(Ks.position, bs.position), bs.heading = (0, Ss.D)(Ks.heading), bs.pitch = (0, Ss.n)(Ks.pitch), bs.fovRadians = (0, hs.l)(Ks.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return qs.pb.Pose;
        switch (this.facing) {
          case "camera":
            return qs.pb.FaceCamera;
          case "cursor":
            return qs.pb.FaceCursor;
          default:
            return qs.pb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ss,
          heading: ws,
          pitch: Gs,
          fovRadians: us
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ss[0], ss[1], ss[2], ws, Gs, us) ? qs.pb.None : this.lastAnswer
      }
      afterFrame(ss) {
        ss ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = fs, this.idle()
      }
      restart() {
        const ss = this.holding;
        this.idle(), this.holding = ss
      }
      idle() {
        var ss, ws;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Rs.c(this.Xo), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ss = (ws = this.options).showFacing) || void 0 === ss || ss.call(ws, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ss = this.director.getSettings();
        if (ss === this.shownSettings) return;
        this.shownSettings = ss;
        const ws = (0, ts.e)(ss);
        this.facing = ws.facing, this.mouseTurns = ws.mouseTurns
      }
      readLook(ss, ws, Gs, us, ns) {
        const cs = this.look;
        (0, Ws.k)(cs);
        const Es = 0 !== (Gs & qs.xb.LookPointed);
        if (null === this.mouseTurns && !Es) return cs.qL = 0, cs.lL = 0, void(cs.pointedAt = void 0);
        let Ks;
        Es && (this.pointedAt.heading = us, this.pointedAt.pitch = ns, Ks = this.pointedAt);
        const {
          Xo: bs
        } = this;
        bs.setViewHeading((0, ts.d)(bs.getViewHeading(), ss, ws, Ks, "look" === this.mouseTurns, cs))
      }
      writeCentres(ss) {
        const ws = this.next,
          Gs = Math.min(ss.length, qs.Rd);
        for (let us = 0; us < Gs; us++)
          for (let Gs = 0; Gs < 3; Gs++) ws[3 * us + Gs] = Math.floor(ss[us][Gs] / qs.F);
        this.setCentres(Gs)
      }
      setCentres(ss) {
        const {
          Oq: ws,
          next: Gs
        } = this;
        let us = ss === this.centresLen;
        for (let ns = 0; us && ns < 3 * ss; ns++) us = ws[ns] === Gs[ns];
        us || (ws.fill(0), ws.set(Gs.subarray(0, 3 * ss)), this.centresLen = ss, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ss = this.options.cmd();
        null !== ss && (0, qs.Nf)(ss, 0, this.Oq, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ss, ws, Gs;
        return null !== (ss = null === (ws = (Gs = this.options).screen) || void 0 === ws ? void 0 : ws.call(Gs)) && void 0 !== ss ? ss : Ns
      }
      hidden() {
        var ss;
        return (null !== (ss = this.options.isPageHidden) && void 0 !== ss ? ss : Xs)()
      }
      now() {
        var ss, ws, Gs;
        return null !== (ss = null === (ws = (Gs = this.options).now) || void 0 === ws ? void 0 : ws.call(Gs)) && void 0 !== ss ? ss : performance.now()
      }
    }
    var ds = Gs(43164),
      is = Gs(39924);
    const sw = qs.F * qs.F * qs.F,
      ww = Math.log2(qs.F),
      Gw = qs.F - 1,
      uw = 65535,
      nw = qs.S.BYTES / 4,
      Ew = new Uint16Array(sw);

    function Jw(ss, ws, Gs) {
      return ss * qs.F * qs.F + ws * qs.F + Gs
    }
    class Kw {
      constructor(ss) {
        this.chunk = ss
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ss, ws, Gs) {
        return Jw(ss, ws, Gs)
      }
    }
    class jw {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class bw {
      constructor(ss, ws, Gs, us) {
        this.table = ss, this.slot = ws, this.generation = Gs, this.epoch = us, this.UU = new Kw(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Ew, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Px() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get JP() {
        const ss = this.gameVoxels(),
          ws = this.layers ??= new Uint16Array(qs.F);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let Gs = 0; 0 !== this.staleLayers; Gs++) {
          const us = 1 << Gs;
          0 !== (this.staleLayers & us) && (this.staleLayers &= ~us, ws[Gs] = ow(ss, Gs))
        }
        return ws
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ss = this.voxelData(),
          ws = this.writes;
        if (null === ws || 0 === ws.ids.size) return ss;
        if (ws.from !== ss) {
          const Gs = ws.patched ??= new Uint16Array(sw);
          Gs.set(ss);
          for (const [ss, us] of ws.ids) Gs[ss] = us;
          ws.from = ss
        }
        return ws.patched
      }
      written(ss) {
        var ws;
        return null === (ws = this.writes) || void 0 === ws ? void 0 : ws.ids.get(ss)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ss, ws, Gs) {
        const us = this.writes ??= new jw;
        us.ids.set(ss, ws), Gs && us.cleared.add(ss), null !== us.from && (us.patched[ss] = ws);
        const ns = 1 << (ss >> ww & Gw);
        us.layers |= ns, this.staleLayers |= ns, this.writeCount++
      }
      clearWrites() {
        const ss = this.writes;
        null !== ss && (this.staleLayers |= ss.layers, ss.ids.clear(), ss.cleared.clear(), ss.layers = 0, ss.from = null)
      }
      dataCleared(ss) {
        var ws;
        return !0 === (null === (ws = this.writes) || void 0 === ws ? void 0 : ws.cleared.has(ss))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ss = this.table.slotWords(),
          ws = this.slot * nw;
        if (this.epoch !== this.table.epoch || ws + nw > ss.length || 0 === ss[ws + 3] || ss[ws + 2] !== this.generation) return this.data = Ew, this.dataPtr = 0, Ew;
        this.version = ss[ws + 1];
        const Gs = ss[ws + 0],
          us = ss.buffer;
        return Gs === this.dataPtr && us === this.dataBuffer || (this.dataPtr = Gs, this.dataBuffer = us, this.data = this.table.voxelsAt(us, Gs)), this.data
      }
    }

    function ow(ss, ws) {
      const Gs = ss[ws * qs.F];
      for (let us = 0; us < qs.F; us++) {
        const ns = Jw(us, ws, 0);
        for (let ws = 0; ws < qs.F; ws++)
          if (ss[ns + ws] !== Gs) return uw
      }
      return Gs
    }
    const Zw = new Uint32Array(0);

    function Uw(ss, ws, Gs) {
      return Jw(ss & Gw, ws & Gw, Gs & Gw)
    }
    class Pw {
      constructor(ss, ws) {
        this.memory = ss, this.apiView = ws, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = Zw, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = Zw, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ss, ws, Gs, us, ns, cs) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, cs === qs.U.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (cs !== qs.U.Stored && cs !== qs.U.Unloaded) throw new xs.d(`ChunkSlot flags ${cs}`);
        const Es = (0, is.b)(ss, ws, Gs);
        if (Es < 0) return;
        if (cs === qs.U.Unloaded) return void this.chunks.delete(Es);
        const Ks = this.chunks.get(Es);
        (null === Ks || void 0 === Ks ? void 0 : Ks.slot) === us && Ks.generation === ns || this.chunks.set(Es, new bw(this, us, ns, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ss = this.apiView(),
          ws = qs.v.chunkSlotsPtr(ss, 0),
          Gs = qs.v.chunkSlotsLen(ss, 0);
        ws === this.slotsPtr && Gs === this.slotsLen || (this.slotsPtr = ws, this.slotsLen = Gs, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ss = this.apiView(),
          ws = qs.v.walkThroughPtr(ss, 0),
          Gs = qs.v.walkThroughLen(ss, 0);
        ws === this.walkPtr && Gs === this.walkLen || (this.walkPtr = ws, this.walkLen = Gs, this.walkBuffer = null, this.walkWords())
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
        var ws;
        ss !== this.slotsBuffer && (this.slotsBuffer = ss, this.slots = null !== (ws = (0, xs.o)(Uint32Array, ss, this.slotsPtr, this.slotsLen * nw, "the chunk directory")) && void 0 !== ws ? ws : Zw);
        return this.slots
      }
      voxelsAt(ss, ws) {
        try {
          var Gs;
          return null !== (Gs = (0, xs.o)(Uint16Array, ss, ws, sw, "a chunk's voxels")) && void 0 !== Gs ? Gs : Ew
        } catch (us) {
          if (!(us instanceof xs.d)) throw us;
          return this.corruption ??= us, Ew
        }
      }
      chunk(ss, ws, Gs) {
        var us;
        return null !== (us = this.chunks.get((0, is.b)(ss, ws, Gs))) && void 0 !== us ? us : null
      }
      isLoaded(ss, ws, Gs) {
        return void 0 !== this.chunkAt(Math.floor(ss), Math.floor(ws), Math.floor(Gs))
      }
      fb(ss, ws, Gs) {
        var us;
        const ns = Math.floor(ss),
          cs = Math.floor(ws),
          Es = Math.floor(Gs),
          Ks = this.chunkAt(ns, cs, Es);
        if (!Ks) return 0;
        const bs = Uw(ns, cs, Es);
        return null !== (us = Ks.written(bs)) && void 0 !== us ? us : Ks.voxelData()[bs]
      }
      setOverlay(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const cs = this.chunkAt(ss, ws, Gs);
        return !!cs && (cs.hasWrites() || this.written.push(cs), cs.write(Uw(ss, ws, Gs), us, ns), !0)
      }
      version(ss, ws, Gs) {
        var us, ns;
        return null !== (us = null === (ns = this.chunks.get((0, is.b)(ss, ws, Gs))) || void 0 === ns ? void 0 : ns.Px) && void 0 !== us ? us : null
      }
      scan(ss, ws, Gs, us, ns, cs, Es, Ks) {
        const bs = qs.F;
        let os = 0;
        for (let Zs = Math.floor(ws / bs); Zs * bs < ns; Zs++) {
          const Us = Zs * bs,
            Ps = Math.min(ns - Us, bs);
          for (let ns = Math.floor(ss / bs); ns * bs < us; ns++) {
            const xs = ns * bs,
              qs = Math.min(us - xs, bs);
            for (let us = Math.floor(Gs / bs); us * bs < cs; us++) {
              const ks = this.chunks.get((0, is.b)(ns, Zs, us));
              if (!ks) continue;
              const Qs = us * bs,
                Ms = Math.max(Gs - Qs, 0),
                ls = Math.min(cs - Qs, bs),
                Cs = ks.JP,
                ms = ks.gameVoxels();
              for (let Gs = Math.max(ws - Us, 0); Gs < Ps; Gs++) {
                const ws = Cs[Gs];
                if (ws === uw || 0 !== Es[ws]) {
                  os++;
                  for (let ws = Math.max(ss - xs, 0); ws < qs; ws++) {
                    const ss = Jw(ws, Gs, 0);
                    for (let us = Ms; us < ls; us++) {
                      const ns = ms[ss + us];
                      0 !== Es[ns] && Ks.push(xs + ws, Us + Gs, Qs + us, ns)
                    }
                  }
                }
              }
            }
          }
        }
        return os
      }
      columnTops(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        (0, ds.b)(((ss, ws, Gs) => {
          var us;
          return null !== (us = this.chunks.get((0, is.b)(ss, ws, Gs))) && void 0 !== us ? us : null
        }), uw, ss, ws, Gs, us, ns, cs, Es, Ks, bs)
      }
      dataCleared(ss, ws, Gs) {
        var us;
        const ns = Math.floor(ss),
          cs = Math.floor(ws),
          Es = Math.floor(Gs);
        return !0 === (null === (us = this.chunkAt(ns, cs, Es)) || void 0 === us ? void 0 : us.dataCleared(Uw(ns, cs, Es)))
      }
      isWalkThrough(ss) {
        if (!Number.isInteger(ss) || ss < 0 || ss > 65535) return !1;
        const ws = this.walkWords(),
          Gs = ss >>> 5;
        return Gs < ws.length && 1 === (ws[Gs] >>> (31 & ss) & 1)
      }
      walkWords() {
        const ss = this.memory().buffer;
        var ws;
        ss !== this.walkBuffer && (this.walkBuffer = ss, this.walk = null !== (ws = (0, xs.o)(Uint32Array, ss, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== ws ? ws : Zw);
        return this.walk
      }
      chunkAt(ss, ws, Gs) {
        if ((0 | ss) !== ss || (0 | ws) !== ws || (0 | Gs) !== Gs) return;
        const us = (0, is.b)(ss >> ww, ws >> ww, Gs >> ww);
        return us !== this.lastKey && (this.lastKey = us, this.lastChunk = this.chunks.get(us)), this.lastChunk
      }
    }
    var xw = Gs(42493),
      qw = Gs(41802),
      kw = Gs(42181),
      Qw = Gs(40245),
      Mw = Gs(40666),
      lw = Gs(37240),
      Cw = Gs(43172),
      mw = Gs(43181),
      gw = Gs(40242),
      rw = Gs(838);
    const Dw = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      yw = [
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
      Fw = yw.map((ss => {
        let [ws] = ss;
        return ws
      })),
      zw = Uint8Array.from(yw, (ss => {
        let [, ws] = ss;
        return ws
      })),
      Ow = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Iw = 8,
      ew = [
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
    var Bw = Gs(40181),
      Hw = Gs(40206),
      Tw = Gs(2745),
      hw = Gs(40238),
      Sw = Gs(43018),
      tw = Gs(40200),
      Rw = Gs(868);
    class Ww {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rw.e;
        this.sound = ss, this.onError = ws, this.idle = Gs, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ss => {
          this.cancelIdle = null;
          try {
            if (ss.timeRemaining() >= 1) {
              let ss = this.queue.shift();
              for (; void 0 !== ss && !this.load(ss);) ss = this.queue.shift()
            }
          } catch (ws) {
            this.onError(ws)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ss) {
        const ws = [...ss].sort(((ss, ws) => ss - ws));
        for (const Gs of ws) this.asked.has(Gs) || (this.asked.add(Gs), this.queue.push(Gs));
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
        const ws = this.sound(ss, !1),
          Gs = this.sound(ss, !0),
          [us, ns] = "unloaded" === ws.state() && "unloaded" !== Gs.state() ? [Gs, ws] : [ws, Gs],
          cs = this.gen,
          Es = () => {
            try {
              cs === this.gen && "unloaded" === ns.state() && ns.load()
            } catch (ss) {
              this.onError(ss)
            }
          },
          Ks = us.state();
        return "unloaded" === Ks ? (us.once("load", Es), us.load(), !0) : "unloaded" === ns.state() && ("loading" === Ks ? (us.once("load", Es), !1) : (ns.load(), !0))
      }
    }
    var Vw = Gs(45197);

    function Lw(ss) {
      var ws;
      const Gs = function(ss) {
        let ws = 0,
          Gs = Fw.length;
        for (; ws < Gs;) {
          const us = ws + Gs >>> 1;
          Fw[us] < ss ? ws = us + 1 : Gs = us
        }
        return ws
      }(ss);
      if ("" === ss || null === (ws = Fw[Gs]) || void 0 === ws || !ws.startsWith(ss)) return null;
      if (Fw[Gs] === ss) return [Gs, 1];
      let us = Gs + 1;
      for (; us < Fw.length && Fw[us].startsWith(ss);) us++;
      return [Gs, us - Gs]
    }

    function pw(ss) {
      let [ws, Gs] = ss, us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === Gs ? ws : ws + Math.floor(us() * Gs)
    }

    function vw(ss) {
      for (const ws of ew)
        if (ws[0] <= ss && ss < ws[0] + ws[1]) return ws;
      return null
    }

    function Yw(ss) {
      const ws = [];
      for (const Gs of ss) {
        const ss = Lw(Gs);
        if (null !== ss)
          for (let Gs = ss[0]; Gs < ss[0] + ss[1]; Gs++) ws.push(Gs)
      }
      return ws
    }

    function aw(ss) {
      const ws = [];
      for (let Gs = 0; Gs < zw.length; Gs++) zw[Gs] === ss && ws.push(Gs);
      return ws
    }
    const fw = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Nw = rw.i.ek * rw.i.playerEyeToHeightRatio,
      Xw = [0, 0, -1, 0, 1, 0],
      Aw = Dw.indexOf("note");

    function dw(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }
    class iw {
      constructor(ss, ws, Gs, us, ns) {
        this.group = ss, this.loudness = ws, this.startMs = Gs, this.howl = us, this.host = ns, this.id = 0, this.direct = !1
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
    class sG {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          us = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ss, this.listener = ws, this.now = Gs, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new tw.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ss => this.aliveVoice(ss),
          started: ss => this.started.has(ss),
          drop: ss => {
            var ws;
            null === (ws = this.live.get(ss)) || void 0 === ws || ws.howl.stop(ss), this.forget(ss)
          }
        }, this.handlers = {
          playSound: (ss, ws, Gs, us, ns, cs, Es, Ks, bs) => {
            if (us >= Fw.length) return;
            const os = 0 !== (ns & qs.ae.Loop);
            (0, Tw.p)("audio") && Fw[us].startsWith("water") && (0, Tw.l)("audio", `water: play ${Fw[us]} volume ${Es.toFixed(2)}${os?" loop":""}${ns&qs.ae.TwoD?"":" spatial (not the local player's)"}`), ns & qs.ae.TwoD ? this.start(us, !1, Es, cs, Ks, os, vw(us)) : this.startSpatial(us, Es, cs, Ks, os, ss, ws, Gs, bs, this.earDistSq(ss, ws, Gs), vw(us))
          },
          soundPos: (ss, ws, Gs, us) => {
            const ns = this.core.get(us);
            var cs;
            void 0 !== ns && (null === (cs = this.live.get(ns)) || void 0 === cs || cs.howl.pos(Gs, ws, ss, ns))
          },
          soundSet: (ss, ws, Gs, us) => {
            const ns = this.core.get(ss),
              cs = void 0 === ns ? void 0 : this.live.get(ns);
            void 0 !== ns && cs && (this.setRel(ns, ws), cs.rate = Gs, cs.howl.rate(Gs, ns), cs.spatial && cs.howl.pannerAttr({
              refDistance: us
            }, ns))
          },
          soundFade: (ss, ws, Gs, us) => {
            const ns = this.core.get(ss);
            void 0 !== ns && this.fade(ns, ws, Gs, 0 !== (us & qs.$d.StopAfter))
          },
          soundStop: ss => {
            const ws = this.core.get(ss);
            var Gs;
            void 0 !== ws && (null === (Gs = this.live.get(ws)) || void 0 === Gs || Gs.howl.stop(ws), this.forget(ws))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Ww(((ss, ws) => this.howl(ss, ws)), (ss => {
          this.errors++, console.error("Audio preload failed", ss)
        }), us)
      }
      preload(ss) {
        this.loader.preload(ss)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ss = 0; ss < Fw.length; ss++) {
          if (Hw.b.has(Dw[zw[ss]])) continue;
          const ws = [];
          for (const Gs of [!1, !0]) {
            const us = wG(ss, Gs),
              ns = this.howls.get(us);
            void 0 !== ns && "loading" !== ns.state() && ws.push({
              key: us,
              howl: ns
            })
          }
          if (ws.some((ss => {
              let {
                howl: ws
              } = ss;
              return "loaded" === ws.state()
            })))
            for (const {
                key: ss,
                howl: Gs
              }
              of ws) this.howls.delete(ss), "loaded" === Gs.state() ? (0, Bw.h)(Gs) : Gs.unload()
        }
      }
      onAudioEvent(ss, ws, Gs, us) {
        if (ss < qs.q.PlaySound || ss > qs.q.SoundReset) return !1;
        try {
          return (0, qs.ne)(ss, ws, Gs, us, this.handlers)
        } catch (ns) {
          return this.errors++, console.error("Audio event failed", ns), !0
        }
      }
      applyListener(ss) {
        const ws = 0 !== qs.w.underwater(ss, 0);
        ws !== this.underwater && (this.underwater = ws, this.listener.muffle(ws));
        const Gs = 0 !== qs.w.waterNear(ss, 0);
        if (Gs !== this.waterNear && (this.waterNear = Gs, Gs)) try {
          for (const ss of Yw(Sw.c)) {
            const ws = this.howl(ss, !1);
            "unloaded" === ws.state() && ws.load()
          }
        } catch (cs) {
          this.errors++, console.error("Audio preload failed", cs)
        }
        const us = this.nextPose;
        for (let Es = 0; Es < 3; Es++) us[2 - Es] = qs.w.listener(ss, 0, Es), us[5 - Es] = qs.w.forward(ss, 0, Es), us[8 - Es] = qs.w.up(ss, 0, Es);
        0 === us[3] && 0 === us[4] && 0 === us[5] && us.set(this.posed ? this.pose.subarray(3) : Xw, 3);
        for (let Es = 0; Es < 9; Es++)
          if (!Number.isFinite(us[Es])) return;
        const ns = this.pose;
        if (this.posed) {
          let ss = !0;
          for (let ws = 0; ws < 9 && ss; ws++) ss = us[ws] === ns[ws];
          if (ss) return
        }
        this.listener.apply(us) && (ns.set(us), this.posed = !0)
      }
      playGame(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = Lw(ss);
        if (null === Ks) return Vw.e;
        const bs = pw(Ks),
          os = Ks[1] > 1 ? Ks : null;
        if (!Gs) {
          const {
            howl: ss,
            id: Gs
          } = this.start(bs, !1, ws, 0, 1, Es, os);
          return this.gameSound(ss, Gs, !1)
        }
        const Zs = Gs[0],
          Us = Gs[1] + Nw,
          Ps = Gs[2];
        if (!Number.isFinite(Zs) || !Number.isFinite(Us) || !Number.isFinite(Ps)) return Vw.e;
        let xs;
        if (us) {
          const ss = Zs - us[0],
            ws = Us - us[1],
            Gs = Ps - us[2];
          if (xs = ss * ss + ws * ws + Gs * Gs, xs > ns * ns) return Vw.e
        } else xs = this.earDistSq(Zs, Us, Ps);
        const qs = this.startSpatial(bs, ws, 0, 1, Es, Zs, Us, Ps, cs, xs, os);
        return qs ? this.gameSound(qs.howl, qs.id, !0) : Vw.e
      }
      setMaster(ss, ws) {
        this.level = dw(ss);
        const Gs = ws ? this.level : 0;
        if (Gs !== this.master) {
          this.master = Gs;
          for (const [ss, ws] of this.live) ws.fadeMs = 0, ws.gain = ws.rel * this.master, ws.howl.volume(ws.gain, ss)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const ws of [...this.core.values()]) {
          var ss;
          null === (ss = this.live.get(ws)) || void 0 === ss || ss.howl.stop(ws)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ss, ws] of [...this.live]) ws.howl.stop(ss), this.forget(ss);
        this.core.clear()
      }
      gameSound(ss, ws, Gs) {
        const us = {
          stop: () => (this.live.has(ws) && ss.stop(ws), us),
          fade: (ss, Gs, ns) => {
            var cs, Es;
            const Ks = this.level > 0 ? Gs / this.level : Gs > 0 && null !== (cs = null === (Es = this.live.get(ws)) || void 0 === Es ? void 0 : Es.rel) && void 0 !== cs ? cs : 0;
            return this.fade(ws, Ks, ns, !1), us
          },
          rate: Gs => {
            const ns = this.live.get(ws);
            return ns && (ns.rate = function(ss) {
              return ss > 0 && ss < 1 / 0 ? ss : 1
            }(Gs), ss.rate(ns.rate, ws)), us
          },
          getVolume: () => {
            var ss, Gs;
            return (null !== (ss = null === (Gs = this.live.get(ws)) || void 0 === Gs ? void 0 : Gs.rel) && void 0 !== ss ? ss : 0) * this.level
          },
          getRelativeVolume: () => {
            var ss, Gs;
            return null !== (ss = null === (Gs = this.live.get(ws)) || void 0 === Gs ? void 0 : Gs.rel) && void 0 !== ss ? ss : 0
          },
          setRelativeVolume: ss => (this.setRel(ws, ss), us),
          setPannerAttr: ns => {
            if (Gs && this.live.has(ws)) {
              const Gs = {
                ...fw,
                refDistance: Qw.j
              };
              for (const [ss, ws] of Object.entries(ns)) "number" !== typeof ws && "string" !== typeof ws || (Gs[ss] = ws);
              ss.pannerAttr({
                coneOuterAngle: Gs.coneOuterAngle
              }, ws), ss.pannerAttr(Gs, ws)
            }
            return us
          },
          setPosition: ns => (Gs && this.live.has(ws) && Number.isFinite(ns[0] + ns[1] + ns[2]) && ss.pos(ns[2], ns[1], ns[0], ws), us),
          setMuffle: Gs => (this.live.has(ws) && this.listener.muffleSound(ss, ws, Gs), us)
        };
        return us
      }
      startSpatial(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
        const Us = this.howl(ss, !0);
        let Ps = null;
        if (!ns) {
          if (this.failed.has(Us)) return null;
          const Gs = zw[ss] === Aw ? null : (0, tw.h)(Fw[ss]),
            us = (0, tw.d)(dw(ws), Math.sqrt(os), bs);
          if (Ps = new iw(Gs, us, this.now(), Us, this.voiceHost), !this.voices.admit(Ps)) return null
        }
        this.loadOnFirstPlay(Us, Zs, !0);
        const xs = function(ss, ws, Gs, us, ns) {
          if ("loaded" !== ss.state() || 0 !== ss._queue.length || !Number.isFinite(ws + Gs + us)) return ns();
          ss._pos = [us, Gs, ws];
          try {
            return ns()
          } finally {
            ss._pos = null
          }
        }(Us, cs, Es, Ks, (() => this.start(ss, !0, ws, Gs, us, ns, Zs)));
        return Ps && (Ps.id = xs.id, Ps.direct = "loaded" === Us.state() && !Us._playLock), Us.pannerAttr({
          coneOuterAngle: 360
        }, xs.id), Us.pannerAttr({
          ...fw,
          refDistance: bs
        }, xs.id), Us.pos(Ks, Es, cs, xs.id), !ns && this.posed && (0, hw.f)() && (0, hw.c)(Dw[zw[ss]], Fw[ss], cs - this.pose[2], Ks - this.pose[0]), xs
      }
      aliveVoice(ss) {
        const ws = this.live.get(ss);
        if (!ws) return;
        const Gs = ws.howl._soundById(ss);
        if (Gs && !Gs._ended) return ws;
        this.forget(ss)
      }
      earDistSq(ss, ws, Gs) {
        if (!this.posed) return 0;
        const us = ss - this.pose[2],
          ns = ws - this.pose[1],
          cs = Gs - this.pose[0];
        return us * us + ns * ns + cs * cs
      }
      start(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = dw(Gs),
          bs = this.howl(ss, ws);
        this.loadOnFirstPlay(bs, Es, ws);
        const os = bs.play(Bw.e),
          Zs = Ks * this.master;
        return bs.volume(Zs, os), this.live.set(os, {
          howl: bs,
          rel: Ks,
          gain: Zs,
          fadeFrom: Zs,
          fadeAt: 0,
          fadeMs: 0,
          rate: ns,
          handle: us,
          spatial: ws,
          stopTimer: void 0
        }), 0 !== us && this.core.set(us, os), 1 !== ns && bs.rate(ns, os), cs && bs.loop(!0, os), {
          howl: bs,
          id: os
        }
      }
      loadOnFirstPlay(ss, ws, Gs) {
        "unloaded" === ss.state() && (ss.load(), null !== ws && this.loadPick(ws, Gs))
      }
      loadPick(ss, ws) {
        let [Gs, us] = ss;
        for (let cs = Gs; cs < Gs + us; cs++) {
          var ns;
          const ss = this.howl(cs, ws);
          "unloaded" === ss.state() && "loading" !== (null === (ns = this.howls.get(wG(cs, !ws))) || void 0 === ns ? void 0 : ns.state()) && ss.load()
        }
      }
      howl(ss, ws) {
        const Gs = wG(ss, ws);
        let us = this.howls.get(Gs);
        if (!us) {
          const ns = this.createHowl(Fw[ss], ws);
          ns.on("end", (ss => {
            ns.loop(ss) || this.forget(ss)
          })), ns.on("stop", (ss => {
            this.forget(ss)
          })), ns.on("play", (ss => {
            this.live.has(ss) && this.started.add(ss)
          })), ns.on("loaderror", (ss => {
            if ("loaded" !== ns.state()) {
              this.failed.add(ns);
              for (const [ss, ws] of this.live) ws.howl === ns && this.forget(ss)
            } else "number" === typeof ss && this.forget(ss)
          })), this.howls.set(Gs, ns), us = ns
        }
        return us
      }
      setRel(ss, ws) {
        const Gs = this.live.get(ss);
        Gs && (GG(Gs), Gs.fadeMs = 0, Gs.rel = dw(ws), Gs.gain = Gs.rel * this.master, Gs.howl.volume(Gs.gain, ss))
      }
      fade(ss, ws, Gs, us) {
        const ns = this.live.get(ss);
        if (!ns) return;
        GG(ns);
        const {
          howl: cs
        } = ns, Es = this.gainNow(ns);
        ns.rel = dw(ws), ns.gain = ns.rel * this.master;
        const Ks = Gs > 0 ? Math.min(Gs, 65535) : 0,
          bs = "loaded" !== cs.state() || cs._playLock,
          os = 0 === Ks || Es === ns.gain || bs && cs._queue.some((ss => "fade" === ss.event));
        ns.fadeMs = os ? 0 : Ks, os ? cs.volume(ns.gain, ss) : (ns.fadeFrom = Es, ns.fadeAt = this.now(), cs.fade(Es, ns.gain, Ks, ss)), us && (os ? cs.stop(ss) : ns.stopTimer = setTimeout((() => {
          ns.stopTimer = void 0, cs.stop(ss)
        }), Ks))
      }
      gainNow(ss) {
        if (ss.fadeMs > 0) {
          const ws = (this.now() - ss.fadeAt) / ss.fadeMs;
          if (ws < 1) return ss.fadeFrom + (ss.gain - ss.fadeFrom) * Math.max(0, ws);
          ss.fadeMs = 0
        }
        return ss.gain
      }
      forget(ss) {
        this.started.delete(ss);
        const ws = this.live.get(ss);
        ws && (GG(ws), this.live.delete(ss), 0 !== ws.handle && this.core.get(ws.handle) === ss && this.core.delete(ws.handle))
      }
    }

    function wG(ss, ws) {
      return 2 * ss + (ws ? 1 : 0)
    }

    function GG(ss) {
      void 0 !== ss.stopTimer && (clearTimeout(ss.stopTimer), ss.stopTimer = void 0)
    }
    var uG = Gs(45104),
      nG = Gs(43190);
    class cG {
      constructor(ss, ws, Gs, us) {
        this.key = ss, this.model = ws, this.host = us, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Rp = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.SP = !1, this.capacity = Math.max(1, Math.ceil(Gs)), this.records = new Float32Array(this.capacity * xw.e), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * qs.sc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(us.cmd())
      }
      setOrigin(ss, ws, Gs) {
        this.origin[0] = ss, this.origin[1] = ws, this.origin[2] = Gs
      }
      markDirty(ss) {
        !this.SP && ss >= 0 && ss < this.capacity && ss < qs.sc.Max && this.Gx(ss, ss + 1)
      }
      commit(ss) {
        if (this.SP) return;
        (ss = Math.min(Math.max(Math.floor(ss), 0), this.capacity, qs.sc.Max)) > this.count && this.Gx(this.count, ss), this.count = ss;
        const {
          origin: ws,
          sentOrigin: Gs,
          dirtyList: us
        } = this, ns = this.Rp !== ss, cs = Gs[0] !== ws[0] || Gs[1] !== ws[1] || Gs[2] !== ws[2];
        if (0 === us.length && !ns && !cs) return;
        const Es = this.host.cmd();
        if (!Es || !this.make(Es)) return;
        const Ks = us.length,
          {
            records: bs,
            tailView: os
          } = this;
        for (let Zs = 0; Zs < Ks; Zs++) {
          const ss = us[Zs],
            ws = ss * xw.e,
            Gs = Zs * qs.sc.Bytes,
            ns = 0 !== bs[ws + xw.g] ? qs.sc.Hidden : 0;
          os.setUint32(Gs, (ss | ns) >>> 0, !0), os.setFloat32(Gs + 4, bs[ws], !0), os.setFloat32(Gs + 8, bs[ws + 1], !0), os.setFloat32(Gs + 12, bs[ws + 2], !0)
        }
        if ((0, qs.Ve)(Es, 0, this.key, ss, ws, Ks, this.tailOf(Ks))) {
          for (let ss = 0; ss < Ks; ss++) this.isDirty[us[ss]] = 0;
          us.length = 0, this.Rp = ss, Gs[0] = ws[0], Gs[1] = ws[1], Gs[2] = ws[2]
        }
      }
      grow(ss) {
        (ss = Math.ceil(ss)) <= this.capacity || this.SP || (this.records = (0, nG.c)(this.records, new Float32Array(ss * xw.e)), this.isDirty = (0, nG.c)(this.isDirty, new Uint8Array(ss)), this.tail = new Uint8Array(ss * qs.sc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ss)
      }
      dispose() {
        this.SP || (this.SP = !0, this.host.SP(this, this.made ? this.key : null))
      }
      make(ss) {
        if (!this.made && ss) {
          const {
            item: ws,
            scale: Gs,
            yaw: us
          } = this.model;
          this.made = (0, qs._e)(ss, 0, this.key, ws, Gs, us)
        }
        return this.made
      }
      tailOf(ss) {
        const ws = ss * qs.sc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === ws || (this.tailCut = this.tail.subarray(0, ws)), this.tailCut
      }
      Gx(ss, ws) {
        const {
          dirtyList: Gs,
          isDirty: us
        } = this;
        for (let ns = ss; ns < ws; ns++) 0 === us[ns] && (us[ns] = 1, Gs.push(ns))
      }
    }
    var EG = Gs(692),
      JG = Gs(46322);
    const KG = new TextEncoder,
      jG = new Uint8Array(0),
      bG = [0, 0, 0];
    class oG {
      constructor(ss, ws) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ss,
          serverId: ws,
          owes: ss => {
            this.owing.add(ss)
          },
          settled: (ss, ws) => {
            this.owing.delete(ss), ws && this.live.delete(ss)
          }
        }
      }
      create(ss, ws) {
        return Gs = ss, EG.i.includes(Gs) ? this.add({
          lifeform: Zs.h.indexOf(ss)
        }, ws) : null;
        var Gs
      }
      createCosmetic(ss, ws) {
        const Gs = JG.COSMETIC_MODEL_KEYS.get(ss);
        return void 0 === Gs ? null : this.add({
          attachment: Gs
        }, ws)
      }
      add(ss, ws) {
        const Gs = new ZG(++this.keys, ss, ws, this.host);
        return this.live.add(Gs), Gs
      }
      disposeAll() {
        for (const ss of [...this.live]) ss.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ss = this.host.cmd();
        for (const ws of this.owing)
          if (!ws.sync(ss)) return
      }
    }
    class ZG {
      constructor(ss, ws, Gs, us) {
        this.key = ss, this.source = ws, this.scale = Gs, this.host = us, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = jG, this.perch = null, this.owed = 1, this.SP = !1, this.sync()
      }
      setPose(ss, ws) {
        this.SP || (this.feet[0] = ss[0], this.feet[1] = ss[1], this.feet[2] = ss[2], this.yaw = ws, this.owed |= 2, this.sync())
      }
      setVisible(ss) {
        this.SP || ss === this.visible || (this.visible = ss, this.owed |= 4, this.sync())
      }
      setClip(ss) {
        this.SP || ss === this.clip || (this.clip = ss, this.clipBytes = null === ss ? jG : KG.encode(ss), this.owed |= 16, this.sync())
      }
      setPerch(ss) {
        this.SP || (this.perch = ss, this.owed |= 32, this.sync())
      }
      dispose() {
        this.SP || (this.SP = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ss) ? (this.host.settled(this, this.SP), !0) : (this.host.owes(this), !1)
      }
      write(ss) {
        if (!ss) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, qs.cf)(ss, 0, this.key, this.source.lifeform, this.scale) : (0, qs.Ae)(ss, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: ws,
          perch: Gs
        } = this, us = (2 & ws ? qs.Mc.Pose : 0) | (4 & ws ? qs.Mc.Visible : 0) | (16 & ws ? qs.Mc.Clip : 0) | (32 & ws ? qs.Mc.Perch : 0);
        if (0 !== us) {
          var ns, cs;
          if (!(0, qs.bf)(ss, 0, this.key, us, this.visible ? 1 : 0, Gs ? 1 : 0, this.feet, this.yaw, Gs ? this.host.serverId(Gs.YG) : 0, null !== (ns = null === Gs || void 0 === Gs ? void 0 : Gs.offset) && void 0 !== ns ? ns : bG, null !== (cs = null === Gs || void 0 === Gs ? void 0 : Gs.yaw) && void 0 !== cs ? cs : 0, 16 & ws ? this.clipBytes : jG)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, qs.$e)(ss, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var UG = Gs(45286);

    function PG(ss, ws, Gs, us) {
      return (0, UG.d)(), (0, qs.Pf)(ss, ws, Gs, us)
    }
    var xG = Gs(45094),
      qG = Gs(45299);
    const kG = [0, 0, 0],
      QG = [0, 0, 0],
      MG = [0, 0, 0],
      lG = [0, 0, 0],
      CG = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      mG = [0, 0, 0],
      gG = [0, 0],
      rG = [1, 1, 1],
      DG = 1 / 3;
    const yG = qw.h;

    function FG(ss) {
      const ws = qw.d[ss],
        Gs = ws && qw.h[ws.mainMultiblock];
      return Gs && {
        main: Gs,
        x: ws.compX,
        y: ws.compY,
        z: ws.compZ
      }
    }

    function zG(ss) {
      if (null === ss || void 0 === ss) return qs.Pc;
      const ws = +ss;
      return Number.isInteger(ws) && ws >= -2147483648 && ws <= 2147483647 && String(ws) === String(ss) ? ws : qs.Pc
    }

    function OG(ss, ws, Gs) {
      return (0, qs.Vf)(ss, 0, ws, null !== Gs && void 0 !== Gs ? Gs : Number.NaN)
    }
    class IG {
      constructor(ss) {
        this.deps = ss, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new oG((() => this.deps.cmd()), zG), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Cw.d((ss => {
          const ws = this.deps.sendCmd();
          null !== ws && PG(ws, 0, xG.c.GameCodeMessage, (0, Ls.e)((0, xG.u)(ss)))
        }), (() => this.deps.connectionSuspended()), Cw.f), this.poolHost = {
          cmd: () => this.deps.cmd(),
          SP: (ss, ws) => {
            this.livePools.delete(ss), null !== ws && (this.owedFrees.push(ws), this.flushOwed())
          }
        }, this.api = ss.api, this.live = ss.live, this.chunks = ss.chunks, this.items = ss.items, this.tables = ss.tables
      }
      isLocal(ss) {
        return null !== ss && void 0 !== ss && +ss === this.api.localId
      }
      assertLocal(ss, ws) {
        if (!this.isLocal(ss)) throw new Error(`Attempted to ${ws} for a player that is not the local player`)
      }
      zC(ss) {
        const ws = this.api.zC(ss);
        if (!ws) throw new Error(`Entity ${ss} has no replicated position`);
        return ws
      }
      checkValid(ss) {
        return !!this.deps.isSessionLive() && (null === ss || void 0 === ss || this.api.checkValid(ss))
      }
      isAlive(ss) {
        return !1 !== this.api.isAlive(ss)
      }
      getItemStat(ss, ws, Gs) {
        return this.isLocal(ss) || null !== ss && "Player" === this.api.getEntityType(ss) ? this.tables.getItemStat(ws, Gs) : this.tables.getDefaultItemStat(ws, Gs)
      }
      getClientOption(ss, ws) {
        return this.assertLocal(ss, "get a client option"), this.tables.getClientOption(ws)
      }
      openShop(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ss, "open shop"), Es.j.bo("showShopFromServer", {
          toggle: ws,
          pG: Gs
        }, !0)
      }
      sendMessage(ss, ws, Gs) {
        this.assertLocal(ss, "send a message");
        const us = "string" === typeof ws ? [{
          str: ws,
          style: Gs
        }] : ws;
        Es.j.bo("chat", {
          content: us
        }, !0)
      }
      getEntityType(ss) {
        return this.api.getEntityType(ss)
      }
      getEntityName(ss) {
        const ws = zG(ss);
        return ws === qs.Pc ? void 0 : (0, uG.g)(this.api, ws)
      }
      hasEffect(ss, ws) {
        const Gs = zG(ss);
        return Gs !== qs.Pc && (0, uG.f)(this.api, Gs, ws)
      }
      getMetaInfo(ss) {
        return this.tables.getMetaInfo(ss)
      }
      getPlayerDbId(ss) {
        return this.assertLocal(ss, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ss, ws, Gs) {
        if (!this.chunks.dataCleared(ss, ws, Gs)) return (0, uG.e)(this.api, ss, ws, Gs)
      }
      jk(ss, ws, Gs, us) {
        this.setBlockId(ss, ws, Gs, this.tables.getItemId(us))
      }
      setOtherEntitySetting(ss, ws, Gs, us) {
        if (!this.isLocal(ss)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(qs.dd, Gs)) throw new Error(`Unknown other-entity setting ${Gs}`);
        const ns = qs.dd[Gs],
          cs = zG(ws);
        if (cs === qs.Pc || !this.deps.beforeWrite()) return;
        const Es = (0, Ls.e)(us);
        if (Es.length > 16384) throw new Error(`The other-entity setting ${Gs}'s value is over 16384 bytes`);
        const Ks = this.api.memoryView(Uint8Array, this.api.scratch(), Es.length, "set_other_entity_setting's value");
        Ks && (Ks.set(Es), this.api.queries.setOtherEntitySetting(cs, ns, Es.length))
      }
      getPositionView(ss) {
        return this.live.position(+ss)
      }
      readDrawnPosition(ss, ws) {
        return this.api.readDrawnPosition(zG(ss), ws)
      }
      getDrawnHeading(ss) {
        const ws = this.drawnEntity(ss);
        if (!ws) return null;
        if (1 === qs.wb.headingIsDrawn(ws, 0)) return qs.wb.heading(ws, 0);
        const Gs = this.api.apiView;
        return this.isLocal(ss) && 0 === (qs.v.playerFlags(Gs, 0) & qs.Dd.FreeCam) ? qs.v.heading(Gs, 0) : null
      }
      getDrawnEyeHeight(ss) {
        const ws = this.drawnEntity(ss),
          Gs = ws ? qs.wb.eyeHeight(ws, 0) : 0;
        return Gs > 0 ? Gs : null
      }
      isArmourPartWorn(ss, ws) {
        const Gs = this.drawnEntity(ss);
        return null !== Gs && 0 !== (qs.wb.armourWorn(Gs, 0) & 1 << Zs.b.indexOf(ws))
      }
      drawnEntity(ss) {
        const ws = zG(ss);
        return ws === qs.Pc || this.api.queries.directorEntity(ws) < qs.wb.BYTES ? null : this.api.scratchData(qs.wb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ss) {
        const ws = zG(ss);
        return ws !== qs.Pc && 1 === this.api.queries.entityDrawn(ws)
      }
      getPlayerIds() {
        return qG.d.ids()
      }
      getPlayerCosmetics(ss) {
        var ws;
        return null !== (ws = (0, qG.e)(ss)) && void 0 !== ws ? ws : null
      }
      getLocalPlayerMovement() {
        const ss = qs.v.playerFlags(this.api.apiView, 0);
        return 0 === (ss & qs.Dd.Replay) && this.api.readDrawnPosition(this.api.localId, MG) ? {
          onGround: 0 !== (ss & qs.Dd.OnGround),
          jumpHeld: 0 !== (ss & qs.Dd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, kw.D)(this.deps.localPhysicsType())
      }
      Lcs(ss) {
        return this.isLocal(ss) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ss, ws;
        return "Gun" === (null === (ss = this.aliveHeld()) || void 0 === ss || null === (ws = ss.typeObj) || void 0 === ws ? void 0 : ws.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var ss, ws;
        const Gs = (0, Mw.b)(us.e.get("crosshairGameView"), us.e.get("crosshairShownOverride"));
        if (null !== Gs) return Gs;
        const ns = null === (ss = this.aliveHeld()) || void 0 === ss ? void 0 : ss.typeObj,
          cs = "Gun" === (null === ns || void 0 === ns ? void 0 : ns.type),
          Es = cs || !0 === (null === ns || void 0 === ns ? void 0 : ns.showsAimingUi),
          Ks = 0 === (qs.v.playerFlags(this.api.apiView, 0) & qs.Dd.ZoomFirstPerson),
          bs = null !== (ws = this.tables.getClientOption("gunshotOrigin")) && void 0 !== ws ? ws : null;
        return (0, Mw.h)({
          gun: cs,
          aimable: Es
        }, Ks, (0, lw.e)(), bs)
      }
      setCrosshairShown(ss) {
        us.e.set({
          crosshairShownOverride: ss
        })
      }
      getInventoryFreeSlotCount(ss) {
        return this.isLocal(ss) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ss) {
        return this.isLocal(ss) ? this.items.selectedSlot : null
      }
      getItemSlot(ss, ws) {
        return this.isLocal(ss) ? this.items.slot(ws) : null
      }
      swapInventorySlots(ss, ws) {
        return this.items.swap(ss, ws)
      }
      isPlayerCrouching(ss) {
        if (this.isLocal(ss)) return 0 !== (qs.v.playerFlags(this.api.apiView, 0) & qs.Dd.Crouching);
        const ws = zG(ss);
        return ws !== qs.Pc && 1 === this.api.queries.entityCrouching(ws)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (qs.v.playerFlags(this.api.apiView, 0) & qs.Dd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.Kns()
      }
      getActionRay() {
        const ss = this.api.apiView;
        for (let ws = 0; ws < 3; ws++) CG.origin[ws] = qs.v.Dns(ss, 0, ws), CG.direction[ws] = qs.v.actionDir(ss, 0, ws);
        return CG
      }
      canModifyBlockAt(ss, ws, Gs) {
        return 1 === this.api.queries.canModify(ss, ws, Gs)
      }
      isSolidToPlayerBlockId(ss) {
        return this.tables.isSolidBlockId(ss) && !this.chunks.isWalkThrough(ss)
      }
      blockNameToBlockId(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ss, ws)
      }
      blockIdToBlockName(ss) {
        return this.tables.nameOfId(ss)
      }
      ncs(ss, ws, Gs, us, ns) {
        return 1 === this.api.queries.terrainBlocked(us, ss, ws, Gs, zG(null !== ns && void 0 !== ns ? ns : null))
      }
      getChunkVersion(ss, ws, Gs) {
        return this.chunks.version(ss, ws, Gs)
      }
      scanBlocks(ss, ws, Gs, us, ns, cs, Es, Ks) {
        return this.chunks.scan(ss, ws, Gs, us, ns, cs, Es, Ks)
      }
      readColumnTops(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        this.chunks.columnTops(ss, ws, Gs, us, ns, cs, Es, Ks, bs)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ss, ws, Gs) {
        return this.chunks.isLoaded(ss, ws, Gs)
      }
      getBlockId(ss, ws, Gs) {
        return this.chunks.fb(ss, ws, Gs)
      }
      playSound(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ss)) return null;
        const Es = this.playSoundFrom(ws, Gs, ns, cs);
        return 1 === us ? Es : Es.rate(us)
      }
      preloadSounds(ss) {
        var ws, Gs;
        null === (ws = (Gs = this.deps).preloadSounds) || void 0 === ws || ws.call(Gs, ss)
      }
      prepareSoundMuffle(ss) {
        (0, gw.d)(ss)
      }
      playSoundFrom(ss, ws, Gs, us) {
        var ns, cs;
        const Es = this.deps.playSound;
        if (!Es) return Vw.e;
        const Ks = null === Gs || void 0 === Gs ? void 0 : Gs.vc,
          bs = null !== (ns = null === Gs || void 0 === Gs ? void 0 : Gs.maxHearDist) && void 0 !== ns ? ns : Qw.f,
          os = null !== (cs = null === Gs || void 0 === Gs ? void 0 : Gs.refDistance) && void 0 !== cs ? cs : Qw.j;
        let Zs = null;
        if (Array.isArray(Ks)) kG[0] = Ks[0], kG[1] = Ks[1], kG[2] = Ks[2], Zs = kG;
        else if (void 0 !== Ks && null !== Ks) {
          const ss = zG(Ks);
          if (!this.api.isLocal(ss)) {
            if (!this.api.readPosition(ss, kG)) return Vw.e;
            Zs = kG
          }
        }
        return Es(ss, ws, Zs, Zs && this.ear(), bs, os, us)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, QG)) QG[1] += Nw;
        else {
          const ss = this.api.apiView;
          if (0 === qs.v.viewProj(ss, 0, 3) && 0 === qs.v.viewProj(ss, 0, 7) && 0 === qs.v.viewProj(ss, 0, 11)) return null;
          for (let ws = 0; ws < 3; ws++) QG[ws] = qs.v.eye(ss, 0, ws)
        }
        return Number.isFinite(QG[0] + QG[1] + QG[2]) ? QG : null
      }
      setBlockId(ss, ws, Gs, us) {
        if (!Number.isInteger(us) || us < 0 || us > 65535) throw new Error(`Invalid block id ${us}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ss, ws, Gs)) return;
        const ns = Math.floor(ss),
          cs = Math.floor(ws),
          Es = Math.floor(Gs),
          Ks = this.predictedCells(ns, cs, Es, us);
        if (1 === this.api.queries.jk(ns, cs, Es, us)) {
          for (let ss = 0; ss < Ks.length; ss += 5) this.chunks.setOverlay(Ks[ss], Ks[ss + 1], Ks[ss + 2], Ks[ss + 3], 1 === Ks[ss + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(ss, ws) {
        return this.deps.particles.create(ss, ws)
      }
      playParticleEffect(ss) {
        this.deps.particles.playEffect(ss)
      }
      burstParticlePreset(ss, ws, Gs) {
        this.deps.particles.burstPreset(ss, ws, Gs)
      }
      createGameMesh(ss, ws, Gs) {
        const us = ++this.meshKeys,
          ns = this.deps.cmd();
        if (!ns) return us;
        const {
          look: cs,
          colour: Es
        } = function(ss) {
          switch (ss.kind) {
            case void 0:
            case "flatEmissive":
              return ss.onTop ? {
                look: qs.ac.FlatOnTop,
                colour: [...ss.rgb, ss.alpha]
              } : ss.opaque ? {
                look: qs.ac.FlatOpaque,
                colour: [...ss.rgb, 1]
              } : {
                look: qs.ac.Flat,
                colour: [...ss.rgb, ss.alpha]
              };
            case "chevronPath":
              return {
                look: qs.ac.Chevrons, colour: [...(0, mw.c)(ss.colour), ss.alpha]
              };
            case "furnaceFire":
              return {
                look: qs.ac.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(ws), Ks = Math.floor(ss.positions.length / 3), bs = function(ss, ws) {
          const Gs = Math.floor(ss.positions.length / 3),
            us = ss.indices.length,
            ns = Gs * (ws ? 5 : 3),
            cs = new Uint8Array(4 * (ns + us)),
            Es = new DataView(cs.buffer);
          for (let os = 0; os < 3 * Gs; os++) Es.setFloat32(4 * os, ss.positions[os], !0);
          if (ws) {
            var Ks;
            const ws = null !== (Ks = ss.uvs) && void 0 !== Ks ? Ks : [];
            for (let ss = 0; ss < 2 * Gs; ss++) {
              var bs;
              Es.setFloat32(4 * (3 * Gs + ss), null !== (bs = ws[ss]) && void 0 !== bs ? bs : 0, !0)
            }
          }
          for (let os = 0; os < us; os++) Es.setUint32(4 * (ns + os), ss.indices[os], !0);
          return cs
        }(ss, (0, xw.k)(ws));
        return (0, qs.Ke)(ns, 0, us, cs, Es, Gs, Ks, ss.indices.length, bs) && this.liveMeshes.add(us), us
      }
      setGameMesh(ss, ws) {
        var Gs;
        const us = this.deps.cmd();
        if (!us) return;
        let ns = 0;
        ws.anchor && (ns |= qs.ec.Anchor, mG[0] = ws.anchor[0], mG[1] = ws.anchor[1], mG[2] = ws.anchor[2]), void 0 !== ws.visible && (ns |= qs.ec.Visible), ws.uvOffset && (ns |= qs.ec.UvOffset, gG[0] = ws.uvOffset[0], gG[1] = ws.uvOffset[1]);
        const cs = null !== (Gs = ws.visibility) && void 0 !== Gs ? Gs : 1;
        void 0 !== ws.visibility && (ns |= qs.ec.Visibility), ws.scale && (ns |= qs.ec.Scale, rG[0] = ws.scale[0], rG[1] = ws.scale[1], rG[2] = ws.scale[2]), 0 !== ns && (0, qs.Pe)(us, 0, ss, ns, ws.visible ? 1 : 0, mG, gG, cs, rG)
      }
      disposeGameMesh(ss) {
        const ws = this.deps.cmd();
        ws && !(0, qs.Oe)(ws, 0, ss) || this.liveMeshes.delete(ss)
      }
      hasPackModel(ss) {
        var ws, Gs, us;
        return null !== (ws = null === (Gs = (us = this.deps).hasPackModel) || void 0 === Gs ? void 0 : Gs.call(us, ss)) && void 0 !== ws && ws
      }
      disposeGameOutput() {
        const ss = ss => {
          try {
            ss()
          } catch (ws) {
            console.error("Error freeing client game output", ws)
          }
        };
        for (const ws of [...this.liveMeshes]) ss((() => {
          this.disposeGameMesh(ws)
        }));
        for (const ws of [...this.livePools]) ss((() => {
          ws.dispose()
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
      createInstancePool(ss, ws) {
        const Gs = this.tables.idOf(ss.item);
        if (void 0 === Gs) return null;
        const us = new cG(++this.poolKeys, {
          item: Gs,
          scale: ss.scale,
          yaw: ss.yaw
        }, ws, this.poolHost);
        return this.livePools.add(us), us
      }
      createMobModel(ss, ws) {
        return this.mobModels.create(ss, ws)
      }
      createCosmeticModel(ss, ws) {
        return this.mobModels.createCosmetic(ss, ws)
      }
      setRouteChevrons(ss) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ss || 0 === ss.cells.length) return;
        const ws = `${ss.colour} ${ss.alpha}`;
        ws !== this.routeLook && (this.routeLook = ws, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ss) {
          const [ws, Gs, us] = ss[0].pos, ns = [], cs = [], Es = [];
          return ss.forEach(((ss, Ks) => {
            let {
              pos: bs,
              way: [os, Zs]
            } = ss;
            const Us = bs[0] - ws + .5,
              Ps = bs[1] - Gs + .04,
              xs = bs[2] - us + .5,
              [qs, ks] = [.35 * -Zs, .35 * os],
              [Qs, Ms] = [Ks * DG, (Ks + 1) * DG],
              ls = ns.length / 3;
            ns.push(Us - .5 * os + qs, Ps, xs - .5 * Zs + ks), ns.push(Us - .5 * os - qs, Ps, xs - .5 * Zs - ks), ns.push(Us + .5 * os + qs, Ps, xs + .5 * Zs + ks), ns.push(Us + .5 * os - qs, Ps, xs + .5 * Zs - ks), cs.push(0, Qs, 1, Qs, 0, Ms, 1, Ms), Es.push(ls, ls + 1, ls + 2, ls + 1, ls + 3, ls + 2)
          })), {
            positions: ns,
            uvs: cs,
            indices: Es
          }
        }(ss.cells), {
          kind: "chevronPath",
          colour: ss.colour,
          alpha: ss.alpha
        }, ss.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ss) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ss, 250) / 1e3 * 1.2 * DG) % 1, this.setRouteSlide())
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
        const ws = this.deps.cmd();
        if (!ws) return ss.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let Gs = 0;
        for (; Gs < ss.length && (0, qs.We)(ws, 0, ss[Gs]);) Gs++;
        ss.splice(0, Gs);
        const us = this.pendingStyle;
        if (void 0 !== us) {
          (us ? (0, qs.Xf)(ws, 0, us.width, us.alpha, 1, us.endAtSolidFace ? 1 : 0) : (0, qs.Xf)(ws, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const ns = this.pendingFar;
        void 0 !== ns && (0, qs.Rf)(ws, 0, null !== ns && void 0 !== ns ? ns : 0, null === ns ? 1 : 0) && (this.pendingFar = void 0);
        const cs = this.pendingTurn;
        void 0 !== cs && (0, qs.se)(ws, 0, cs.direction, cs.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(ss, ws) {
        const Gs = this.deps.cmd(),
          us = zG(ss);
        Gs && us !== qs.Pc && (0, qs.cg)(Gs, 0, us, ws)
      }
      setFacingTolerance(ss, ws) {
        const Gs = this.deps.cmd(),
          us = zG(ss);
        Gs && us !== qs.Pc && OG(Gs, us, ws)
      }
      forEachEntity(ss) {
        const {
          api: ws
        } = this;
        for (let Gs = 0; Gs < ws.idStr.length; Gs++) {
          const us = ws.idStr[Gs];
          null === us || gs(ws.kinds[Gs]) || ss(us)
        }
      }
      getEntityInfo(ss) {
        return this.deps.entityInfo.get(ss)
      }
      isEntityInteractable(ss) {
        const ws = zG(ss);
        return ws !== qs.Pc && 1 === this.api.queries.entityInteractable(ws)
      }
      isLocalPlayer(ss) {
        return this.isLocal(ss)
      }
      getLineOwner(ss) {
        var ws;
        const Gs = null === (ws = this.deps.entityInfo.get(ss)) || void 0 === ws ? void 0 : ws.meshOpts;
        if (!Gs) return null;
        try {
          const {
            lineToEId: ss
          } = JSON.parse(Gs);
          return null !== ss && void 0 !== ss ? ss : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ss = this.api.apiView;
        return lG[0] = qs.v.eye(ss, 0, 0), lG[1] = qs.v.eye(ss, 0, 1), lG[2] = qs.v.eye(ss, 0, 2), lG
      }
      getCameraFar() {
        return qs.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ss) {
        null !== ss && (this.farSet = !0), this.pendingFar = ss, this.flushOwed()
      }
      turnCamera(ss, ws) {
        this.writeTurn({
          direction: [ss[0], ss[1], ss[2]],
          ms: ws
        })
      }
      writeTurn(ss) {
        const ws = this.deps.cmd();
        this.pendingTurn = ws && !(0, qs.se)(ws, 0, ss.direction, ss.ms) ? ss : void 0
      }
      clearPickupDelay(ss) {
        const ws = this.deps.cmd(),
          Gs = zG(ss);
        ws && Gs !== qs.Pc && (0, qs.ve)(ws, 0, Gs)
      }
      sendChat(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gs = this.deps.sendCmd();
        return null !== Gs && PG(Gs, 0, xG.c.Chat, (0, Ls.e)((0, xG.i)({
          Go: ss,
          uo: ws
        })))
      }
      sendMessageToServer(ss, ws) {
        this.gameMessages.push(ss, ws)
      }
      predictedCells(ss, ws, Gs, us) {
        const ns = this.chunks,
          cs = [],
          Es = (ss, ws, Gs, us, ns) => {
            cs.push(ss, ws, Gs, us, this.tables.blockRootId(ns) === this.tables.blockRootId(us) ? 0 : 1)
          },
          Ks = ns.fb(ss, ws, Gs),
          bs = FG(Ks);
        if (bs) {
          const [us, cs, os] = [ss - bs.x, ws - bs.y, Gs - bs.z], Zs = yG[ns.fb(us, cs, os)], Us = null === Zs || void 0 === Zs ? void 0 : Zs.positions.some((ss => ss.id === Ks && ss.x === bs.x && ss.y === bs.y && ss.z === bs.z));
          for (const ss of (Us && Zs ? Zs : bs.main).positions) ns.fb(us + ss.x, cs + ss.y, os + ss.z) === ss.id && Es(us + ss.x, cs + ss.y, os + ss.z, 0, ss.id)
        }
        const os = FG(us);
        if (os)
          for (const Us of os.main.positions) {
            const [us, cs, Ks] = [ss + Us.x - os.x, ws + Us.y - os.y, Gs + Us.z - os.z];
            Es(us, cs, Ks, Us.id, ns.fb(us, cs, Ks))
          } else Es(ss, ws, Gs, us, Ks);
        const Zs = this.tables;
        if ((0 !== Zs.attachedTopOf(Ks) || 0 !== Zs.attachedTopOf(us)) && ns.isLoaded(ss, ws + 1, Gs)) {
          let bs = ns.fb(ss, ws + 1, Gs);
          for (let us = 0; us < cs.length; us += 5) cs[us] === ss && cs[us + 1] === ws + 1 && cs[us + 2] === Gs && (bs = cs[us + 3]);
          const os = this.attachedTopWrite(Ks, us, bs);
          void 0 !== os && Es(ss, ws + 1, Gs, os, bs)
        }
        return cs
      }
      attachedTopWrite(ss, ws, Gs) {
        const us = this.tables,
          ns = us.attachedTopOf(ss),
          cs = us.attachedTopOf(ws),
          Es = 0 !== ns && 0 !== Gs && us.blockRootId(Gs) === us.blockRootId(ns);
        return 0 !== ns && 0 !== cs && us.blockRootId(ss) === us.blockRootId(ws) ? Es && Gs !== cs ? cs : void 0 : 0 === cs || !Es && 0 !== Gs ? Es ? 0 : void 0 : cs
      }
    }
    const eG = qs.nc + qs.rc * qs.uc.BYTES,
      BG = 2147483647,
      HG = new TextDecoder,
      TG = new TextEncoder,
      hG = Object.freeze({
        uj: 0,
        Yb: null,
        amountAddedToSlot: 0
      }),
      SG = new Proxy({}, {
        get: () => () => qs.$c
      });

    function tG(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 65535
    }

    function RG(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }
    class WG {
      constructor(ss) {
        this.deps = ss, this.un = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(qs.rc), this.ids = new Uint16Array(qs.rc), this.amounts = new Uint16Array(qs.rc), this.attrRead = new Float64Array(qs.rc).fill(-1), this.stale = new Uint16Array(qs.rc), this.staleVersion = new Uint32Array(qs.rc), this.instances = new Uint32Array(qs.rc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var ws;
        return Number.isInteger(ss) && ss >= 0 && ss < this.len && 0 !== this.ids[ss] && null !== (ws = this.facades[ss]) && void 0 !== ws ? ws : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ss = [];
        for (let ws = 0; ws < Math.min(qs.nd, this.len); ws++) ss.push(this.slot(ws));
        return ss
      }
      freeSlots() {
        let ss = 0;
        for (let ws = 0; ws < Math.min(qs.nd - qs.i, this.len); ws++) 0 === this.ids[ws] && ss++;
        return ss
      }
      amountOf(ss) {
        let ws = 0;
        for (let us = 0; us < Math.min(qs.nd, this.len); us++) {
          const ns = this.slot(us);
          var Gs;
          if ((null === ns || void 0 === ns ? void 0 : ns.name) === ss) ws += null !== (Gs = ns.amount) && void 0 !== Gs ? Gs : 1
        }
        return ws
      }
      instance(ss) {
        var ws;
        return null !== (ws = this.instances[ss]) && void 0 !== ws ? ws : 0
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
          for (const Gs of [...this.listeners]) try {
            Gs()
          } catch (ws) {
            ss(ws)
          }
        }
      }
      chestOpened(ss, ws, Gs) {
        this.un[0] = ss, this.un[1] = ws, this.un[2] = Gs, this.version++
      }
      refresh() {
        const ss = this.deps.api.apiView,
          ws = qs.v.inventoryViewPtr(ss, 0),
          Gs = qs.v.inventoryVersion(ss, 0),
          us = qs.v.selectedSlot(ss, 0);
        us !== this.selected && (this.selected = us, this.version++);
        const ns = qs.v.slotIcon(ss, 0);
        if (ns !== this.slotIconId && (this.slotIconId = ns, this.iconChanged = !0), ws === this.viewPtr && Gs === this.viewVersion) return;
        this.viewPtr = ws, this.viewVersion = Gs;
        const cs = this.deps.api.memoryData(ws, eG, 4, "the inventory view"),
          Es = cs ? Math.min(cs.getUint32(0, !0), qs.rc) : 0;
        Es !== this.len && (this.len = Es, this.version++);
        let Ks = 0;
        for (let bs = 0; bs < qs.rc; bs++) {
          const ss = qs.nc + bs * qs.uc.BYTES,
            ws = null !== cs && bs < Es ? qs.uc.item(cs, ss) : 0;
          if (0 === ws || null === cs) {
            0 !== this.ids[bs] && (this.ids[bs] = 0, this.attrRead[bs] = -1, this.instances[bs]++, this.version++);
            continue
          }
          const Gs = qs.uc.amount(cs, ss),
            us = qs.uc.attrVersion(cs, ss);
          ws === this.ids[bs] && Gs === this.amounts[bs] || this.fill(bs, ws, Gs), us !== this.attrRead[bs] && (this.stale[Ks] = bs, this.staleVersion[Ks] = us, Ks++)
        }
        Ks > 0 && this.fetchAttributes(Ks)
      }
      fill(ss, ws, Gs) {
        const {
          tables: us
        } = this.deps, ns = ws !== this.ids[ss];
        let cs = this.facades[ss];
        cs || (cs = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ss] = cs), ns && (cs.name = us.nameOfId(ws), cs.typeObj = us.itemType(ws), cs.attributes = {
          customAttributes: {}
        }, this.attrRead[ss] = -1, this.instances[ss]++), cs.amount = 0 === Gs ? null : Gs, this.ids[ss] = ws, this.amounts[ss] = Gs, this.version++
      }
      fetchAttributes(ss) {
        const {
          api: ws,
          onError: Gs
        } = this.deps, us = ws.memoryView(Uint16Array, ws.scratch(), ss, "item_attributes_batch's slots");
        if (!us) return void this.markRead(ss);
        us.set(this.stale.subarray(0, ss));
        const ns = ws.queries.itemAttributesBatch(ss),
          cs = 4294967295 === ns ? null : ws.memoryData(ws.scratch(), ns, 4, "item_attributes_batch's answer");
        if (!cs) return void this.markRead(ss);
        const Es = new Uint8Array(cs.buffer, cs.byteOffset, ns);
        for (let bs = 0; bs + 8 <= ns;) {
          const ss = cs.getUint16(bs, !0),
            ws = cs.getUint32(bs + 4, !0),
            us = Es.subarray(bs + 8, bs + 8 + ws);
          bs += 8 + (0, Ps.Ge)(ws);
          const ns = this.facades[ss];
          if (ns && 0 !== this.ids[ss] && 0 !== ws) {
            try {
              ns.attributes = JSON.parse(HG.decode(us))
            } catch (Ks) {
              Gs(Ks)
            }
            this.version++
          }
        }
        this.markRead(ss)
      }
      markRead(ss) {
        for (let ws = 0; ws < ss; ws++) this.attrRead[this.stale[ws]] = this.staleVersion[ws]
      }
      swap(ss, ws) {
        return tG(ss) && tG(ws) && this.settle(this.queries().invSwap(ss, ws))
      }
      move(ss, ws, Gs) {
        return tG(ss) && tG(ws) && RG(Gs) && this.settle(this.queries().invMove(ss, ws, Gs))
      }
      quickMove(ss, ws, Gs, us) {
        var ns, cs;
        if (!tG(ss) || !tG(ws) || !tG(Gs) || null !== us && !RG(us)) return null;
        const Es = this.queries().invQuickMove(ss, ws, Gs, null === us ? -1 : Math.min(us, BG)),
          Ks = Es === qs.$c ? qs.Lb : null !== (ns = null === (cs = this.extras()) || void 0 === cs ? void 0 : cs[1]) && void 0 !== ns ? ns : qs.Lb;
        return this.settle(Es), Ks === qs.Lb ? null : Ks
      }
      remove(ss, ws, Gs) {
        return tG(ss) && RG(ws) && this.settle(this.queries().invRemove(ss, ws, Gs ? 1 : 0))
      }
      selectSlot(ss) {
        return tG(ss) && this.settle(this.queries().selectSlot(ss))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ss, ws, Gs) {
        if (!tG(ss) || !Number.isInteger(ws)) return !1;
        const [us, ns, cs] = Gs;
        return this.settle(this.queries().invEnchant(ss, ws, Math.floor(us), Math.floor(ns), Math.floor(cs)))
      }
      craft(ss, ws, Gs) {
        let us;
        try {
          us = this.deps.tables.getItemId(ss)
        } catch {
          return hG
        }
        if (!tG(ws) || null !== Gs && (Number.isNaN(Gs) || Gs < 0)) return hG;
        const ns = null === Gs || Gs > BG ? -1 : Math.floor(Gs),
          cs = this.queries().craft(us, ws, ns);
        let Es = hG;
        const Ks = cs === qs.$c ? null : this.extras();
        if (Ks) {
          const [ss, ws, Gs] = Ks;
          Es = {
            uj: ss,
            Yb: ws === qs.Lb ? null : ws,
            amountAddedToSlot: Gs
          }
        }
        return this.settle(cs), Es
      }
      salvage(ss, ws, Gs) {
        let us;
        try {
          us = this.deps.tables.getItemId(ws)
        } catch {
          return !1
        }
        return tG(ss) && Number.isInteger(Gs) && this.settle(this.queries().salvage(ss, us, Math.max(Math.min(Gs, BG), -BG)))
      }
      craftingView(ss, ws, Gs) {
        var us;
        if (this.stopped) return null;
        const {
          api: ns,
          onError: cs
        } = this.deps, Es = ss ? TG.encode(ss) : null;
        if (null !== Es) {
          if (Es.length > 1024) return cs(new Error(`The crafting station ${ss}'s name is over 1024 bytes`)), null;
          const ws = ns.memoryView(Uint8Array, ns.scratch(), Es.length, "crafting_view's station");
          if (!ws) return null;
          ws.set(Es)
        }
        const Ks = tG(ws) && tG(Gs),
          bs = ns.queries.craftingView(null !== (us = null === Es || void 0 === Es ? void 0 : Es.length) && void 0 !== us ? us : 0, Ks ? ws : 0, Ks ? Gs : 0);
        return bs < qs.ob.BYTES ? (ns.reportCorruption(`crafting_view's answer of ${bs} bytes`), null) : ns.memoryData(ns.scratch(), bs, 1, "crafting_view's answer")
      }
      queries() {
        var ss, ws;
        return !1 === (null === (ss = (ws = this.deps).beforeOp) || void 0 === ss ? void 0 : ss.call(ws)) ? (this.stopped = !0, SG) : this.deps.api.queries
      }
      extras() {
        const {
          api: ss
        } = this.deps;
        return ss.memoryView(Uint32Array, ss.scratch(), 3, "a sync query's extra words")
      }
      settle(ss) {
        if (ss === qs._c)(0, UG.d)();
        else if (ss !== qs.$c) {
          const ws = this.deps.cmd();
          ws && function(ss, ws, Gs) {
            return (0, UG.d)(), (0, qs.lg)(ss, ws, Gs)
          }(ws, 0, ss) || this.deps.onError(new Error(`Sync op ${ss}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ss !== qs.$c
      }
    }
    const VG = 1 / .6,
      LG = [0, 1, 0],
      pG = [0, 0, 0],
      vG = new Uint8Array(0),
      YG = 1.2 * rw.i.Ik,
      aG = new TextEncoder,
      fG = [0, 0, 0],
      NG = [0, 0, 0],
      XG = new Map;

    function AG(ss) {
      let ws = XG.get(ss);
      return ws || (XG.size >= 64 && XG.clear(), ws = aG.encode(`{"emitRate":${ss}}`), XG.set(ss, ws)), ws
    }

    function dG(ss) {
      return Number.isFinite(ss) && ss > 0 ? ss : 0
    }

    function iG(ss, ws) {
      for (let Gs = 0; Gs < 3; Gs++) {
        const us = Math.abs(ws[Gs]);
        fG[Gs] = ss[Gs] - us, NG[Gs] = 2 * us
      }
      return Number.isFinite(fG[0] + fG[1] + fG[2] + NG[0] + NG[1] + NG[2])
    }

    function su(ss, ws) {
      return "pos1" === ss || "pos2" === ss ? void 0 : ws
    }

    function wu(ss, ws, Gs) {
      return ss.length > qs.Bd.MaxOpts ? (Gs(new Error(`${ws}'s particle opts are over ${qs.Bd.MaxOpts} bytes of JSON`)), null) : ss
    }
    const Gu = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class uu {
      constructor(ss) {
        this.deps = ss, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ss, ws) {
        var Gs;
        const us = this.sink(),
          ns = null !== (Gs = ws.half) && void 0 !== Gs ? Gs : pG;
        if (!us || this.live >= qs.Bd.MaxLiveKeys || this.nextKey > qs.Bd.MaxKey || !iG(ws.pos, ns)) return Gu;
        const cs = this.nextKey,
          Es = wu(function(ss) {
            var ws, Gs, us;
            const ns = JSON.stringify({
              texture: "string" === typeof ss.texture ? ss.texture : "smokePuff",
              capacity: ss.capacity,
              minLifeTime: ss.minLifeTime,
              maxLifeTime: ss.maxLifeTime,
              minSize: ss.minSize,
              maxSize: ss.maxSize,
              minEmitPower: ss.minEmitPower,
              maxEmitPower: ss.maxEmitPower,
              emitRate: dG(ss.emitRate),
              gravity: null !== (ws = ss.gravity) && void 0 !== ws ? ws : pG,
              dir1: null !== (Gs = ss.dir1) && void 0 !== Gs ? Gs : LG,
              dir2: null !== (us = ss.dir2) && void 0 !== us ? us : LG,
              colorGradients: ss.colorGradients,
              blendMode: ss.blendMode
            });
            return aG.encode(ns)
          }(ss), "createParticles", this.deps.onError),
          Ks = ss.isLocal ? qs.Bd.Local : 0;
        return Es && (0, qs.jf)(us, 0, cs, 0, qs.Bd.PresetNone, Ks, fG, NG, Es) ? (this.nextKey++, this.live++, this.started = !0, new nu(this, this.session, cs, ss, ns)) : Gu
      }
      playEffect(ss) {
        const ws = this.sink(),
          {
            pos1: Gs,
            pos2: us
          } = ss;
        if (!ws || !Gs || !us) return;
        for (let cs = 0; cs < 3; cs++) fG[cs] = Math.min(Gs[cs], us[cs]), NG[cs] = Math.abs(us[cs] - Gs[cs]);
        if (!Number.isFinite(fG[0] + fG[1] + fG[2] + NG[0] + NG[1] + NG[2])) return;
        const ns = wu(aG.encode(JSON.stringify(ss, su)), "playParticleEffect", this.deps.onError);
        ns && (0, qs.ef)(ws, 0, 0, qs.Bd.PresetNone, qs.Bd.HasBox, 0, fG, NG, ns)
      }
      burstPreset(ss, ws, Gs) {
        const us = this.sink(),
          ns = Math.min(Math.floor(Gs), qs.Bd.MaxBurst);
        if (!us || !Object.hasOwn(qs.fc, ss) || !(ns > 0)) return;
        const cs = YG;
        for (let Es = 0; Es < 3; Es++) fG[Es] = ws[Es] - cs / 2, NG[Es] = cs;
        Number.isFinite(fG[0] + fG[1] + fG[2]) && (0, qs.ef)(us, 0, 0, qs.fc[ss], qs.Bd.HasBox, ns, fG, NG, vG)
      }
      sessionEnded() {
        this.session++;
        const ss = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ss || (0, qs.kf)(ss, 0)
      }
      isSession(ss) {
        return ss === this.session
      }
      sinkFor(ss) {
        return this.isSession(ss) ? this.deps.cmd() : null
      }
      stop(ss, ws) {
        const Gs = this.sinkFor(ss);
        Gs && (0, qs.of)(Gs, 0, ws) && this.live--
      }
    }
    class nu {
      constructor(ss, ws, Gs, us, ns) {
        this.owner = ss, this.session = ws, this.key = Gs, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(ns[0]), Math.abs(ns[1]), Math.abs(ns[2])], this.rate = dG(us.emitRate), this.emitted = this.rate > 0;
        const cs = us.maxLifeTime * VG * 1e3 + 250;
        this.stopDelayMs = cs >= 0 ? Math.min(cs, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ss, ws) {
        const Gs = this.sink();
        if (Gs) {
          if (ws)
            for (let ss = 0; ss < 3; ss++) this.half[ss] = Math.abs(ws[ss]);
          iG(ss, this.half) && (0, qs.rf)(Gs, 0, this.key, qs.Bd.HasBox, fG, NG, vG)
        }
      }
      setEmitRate(ss) {
        const ws = this.sink(),
          Gs = dG(ss);
        ws && Gs !== this.rate && (0, qs.rf)(ws, 0, this.key, 0, pG, pG, AG(Gs)) && (this.rate = Gs, this.emitted ||= Gs > 0)
      }
      emit(ss) {
        const ws = this.sink(),
          Gs = Math.min(Math.floor(ss), qs.Bd.MaxBurst);
        ws && Gs > 0 && (0, qs.ef)(ws, 0, this.key, qs.Bd.PresetNone, 0, Gs, pG, pG, vG) && (this.emitted = !0)
      }
      emitPoints(ss, ws, Gs) {
        const us = this.sink(),
          ns = Math.min(Math.floor(Gs), qs.Bd.MaxPoints, Math.floor(ws.length / 4));
        if (!us || !(ns > 0) || !Number.isFinite(ss[0] + ss[1] + ss[2])) return;
        const cs = new Uint8Array(ws.buffer, ws.byteOffset, ns * qs.Bd.PointBytes);
        (0, qs.hf)(us, 0, this.key, ns, ss, cs) && (this.emitted = !0)
      }
      setDirections(ss, ws) {
        const Gs = this.sink();
        if (!Gs || !Number.isFinite(ss[0] + ss[1] + ss[2] + ws[0] + ws[1] + ws[2])) return;
        const us = aG.encode(JSON.stringify({
          dir1: [ss[0], ss[1], ss[2]],
          dir2: [ws[0], ws[1], ws[2]]
        }));
        (0, qs.rf)(Gs, 0, this.key, 0, pG, pG, us)
      }
      stop() {
        const ss = this.sink();
        this.stopped = !0, ss && (this.emitted ? (this.rate > 0 && (0, qs.rf)(ss, 0, this.key, 0, pG, pG, AG(0)), setTimeout((() => {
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
    const cu = EG.k,
      Eu = new TextDecoder;

    function Ju(ss, ws) {
      const {
        serverIds: Gs,
        kinds: us
      } = ss;
      let ns = 0;
      for (let cs = 0; cs < Gs.length; cs++) {
        const ss = Gs[cs];
        if (ss !== qs.Pc && !gs(us[cs])) {
          if (ns === ws.length) {
            const ss = new Int32Array(Math.max(64, 2 * ns));
            ss.set(ws), ws = ss
          }
          ws[ns++] = ss
        }
      }
      return {
        ids: ws,
        count: ns
      }
    }

    function Ku(ss, ws) {
      return ss.length >= ws ? ss : new Int32Array(Math.max(ws, 2 * ss.length))
    }

    function ju(ss, ws, Gs, us) {
      for (let ns = 0; ns < Gs; ns += 4096) {
        const cs = Math.min(4096, Gs - ns),
          Es = ss.memoryView(Int32Array, ss.scratch(), cs, "entity_info_batch's ids");
        if (!Es) return !1;
        Es.set(ws.subarray(ns, ns + cs));
        const Ks = ss.queries.entityInfoBatch(cs),
          bs = 4294967295 === Ks ? null : ss.memoryData(ss.scratch(), Ks, 4, "entity_info_batch's records");
        if (!bs) return !1;
        for (let ss = 0; ss + qs.Tb.BYTES <= Ks;) {
          const ws = qs.Tb.len(bs, ss);
          us(qs.Tb.serverId(bs, ss), bu(bs, ss, ws)), ss += qs.Tb.BYTES + (0, Ps.Ge)(ws)
        }
      }
      return !0
    }

    function bu(ss, ws, Gs) {
      var us, ns, cs;
      const Es = qs.Tb.kind(ss, ws),
        Ks = 0 === Es ? null : rs(Es);
      if (null === Ks) return null;
      const bs = qs.Tb.variation(ss, ws),
        os = qs.Tb.pose(ss, ws),
        Zs = qs.Tb.meta(ss, ws),
        Us = qs.Tb.mesh(ss, ws),
        Ps = 0 !== (qs.Tb.flags(ss, ws) & qs.Pb.HasOpts),
        xs = cu[Ks];
      return Object.freeze({
        type: Ks,
        variation: bs === qs.Wc ? void 0 : null !== (us = null !== (ns = null === xs || void 0 === xs ? void 0 : xs[bs]) && void 0 !== ns ? ns : null === xs || void 0 === xs ? void 0 : xs[0]) && void 0 !== us ? us : "default",
        pose: os === qs.mc ? void 0 : null !== (cs = qs.Hb[os]) && void 0 !== cs ? cs : qs.Hb[0],
        metaInfo: Zs === qs.mc ? void 0 : qs.Jc[Zs],
        meshKind: Us === qs.mc ? void 0 : qs.Gc[Us],
        meshOpts: Ps ? Eu.decode(new Uint8Array(ss.buffer, ss.byteOffset + ws + qs.Tb.BYTES, Gs)) : void 0
      })
    }
    const ou = 1,
      Zu = 2;
    class Uu {
      constructor(ss) {
        this.deps = ss, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(ss, ws) {
        this.wanted = ws ? this.wanted | ss : this.wanted & ~ss;
        const Gs = 0 !== this.wanted;
        if (Gs === this.held) return;
        const us = this.deps.cmd();
        null !== us ? (0, qs.og)(us, 0, Gs ? 1 : 0) ? (this.held = Gs, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class Pu {
      constructor(ss) {
        this.deps = ss, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ss) {
        var ws;
        return this.complete || this.fill(), null !== (ws = this.entries.get("string" === typeof ss ? ss : String(ss))) && void 0 !== ws ? ws : null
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
            api: ws
          } = this.deps;
          let Gs = 0;
          const us = this.ids = Ku(this.ids, ss);
          for (let ns = 0; ns < ss; ns++) {
            const ss = this.pending[ns],
              cs = ws.indexById.get(ss);
            void 0 === cs || gs(ws.kinds[cs]) ? this.entries.delete(String(ss)) : us[Gs++] = ss
          }
          Gs > 0 && !this.batch(us, Gs) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(ou, !1)
      }
      fill() {
        const {
          api: ss
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ss
          } = this.deps, ws = ss.on;
          ss.want(ou, !0), !ws && ss.on && (this.refill = this.midFrame)
        }
        const {
          ids: ws,
          count: Gs
        } = Ju(ss, this.ids);
        this.ids = ws, Gs > 0 && !this.batch(ws, Gs) && (this.refill = !0)
      }
      batch(ss, ws) {
        return ju(this.deps.api, ss, ws, ((ss, ws) => {
          null === ws ? this.entries.delete(String(ss)) : this.entries.set(String(ss), ws)
        }))
      }
    }
    var xu = Gs(7080);

    function qu(ss) {
      if ("message" !== ss.type || ss.Go !== xu.cc.NewClientOptions || ss.payloadKind !== Ps.yc.Msgpack) return null;
      const ws = (0, Ls.c)(ss.payload);
      if (null === ws || "object" !== typeof ws || Array.isArray(ws)) throw new Error("NewClientOptions whose body isn't an object of options");
      return ws
    }
    var ku = Gs(743),
      Qu = Gs(40673);

    function Mu(ss, ws, Gs, us, ns, cs, Ks) {
      var bs, os, Zs;
      switch (ss) {
        case qs.ee.ToggleMenu: {
          const ss = qs.M[ws];
          Es.j.bo("toggleMenu", void 0 === ss ? "inventory" : `inventory|${ss}`);
          break
        }
        case qs.ee.EditBoard:
          Es.j.bo("EditBoard", {
            pos: 0 === ws ? null : Gs
          });
          break;
        case qs.ee.EditCodeBlock:
        case qs.ee.ViewCodeBlock:
          Es.j.bo("EditCodeBlock", {
            pos: Gs,
            canChangePos: ss === qs.ee.EditCodeBlock,
            source: "code_block"
          });
          break;
        case qs.ee.EditCustomLobbyBlock:
          Es.j.bo("EditCustomLobbyBlock", {
            pos: Gs
          });
          break;
        case qs.ee.OpenIronChest:
          Es.j.bo("OpenIronChest", {
            pos: Gs
          });
          break;
        case qs.ee.EditNameTag:
          Es.j.bo("EditNameTag", null !== (bs = null === (os = ns.held()) || void 0 === os || null === (Zs = os.attributes.customAttributes) || void 0 === Zs ? void 0 : Zs.text) && void 0 !== bs ? bs : "");
          break;
        case qs.ee.EditBook: {
          var Us, Ps, ks;
          const ss = null === (Us = ns.held()) || void 0 === Us ? void 0 : Us.attributes;
          Es.j.bo("EditBook", {
            pages: (0, ku.K)(null === ss || void 0 === ss || null === (Ps = ss.customAttributes) || void 0 === Ps ? void 0 : Ps.pages),
            title: null !== (ks = null === ss || void 0 === ss ? void 0 : ss.customDisplayName) && void 0 !== ks ? ks : "Title",
            isPublished: !(null === ss || void 0 === ss || !ss.customDescription)
          });
          break
        }
        case qs.ee.CantChangeBlock:
          ! function(ss, ws) {
            const Gs = ws.getClientOption("cantChangeError"),
              us = ws.getClientOption(ss ? "cantBuildError" : "cantBreakError"),
              ns = ss ? Gs : us;
            (ws.getClientOption("canChange") || ns || "You cannot modify this block" !== Gs) && Es.j.bo("showBottomMessage", {
              message: us || Gs,
              type: "Error"
            })
          }(1 === ws, cs);
          break;
        case qs.ee.MiddleBarStart:
          Es.j.bo("middleScreenBarInitiate", {
            duration: us,
            ou: 1 === Gs[0],
            horizBarRemOffset: ws
          });
          break;
        case qs.ee.MiddleBarStop:
          Es.j.bo("middleScreenBarRemove");
          break;
        case qs.ee.Hitmarker:
          Es.j.bo("localGunHitmarker", {
            Cs: 1 === ws
          });
          break;
        case qs.ee.ShotsLeft:
          Es.j.bo("localPlayerNewShotsLeft", us);
          break;
        case qs.ee.AimingOverlay:
          Es.j.bo("aimingOverlay", 3 === (3 & ws) ? "sniper" : "none");
          break;
        case qs.ee.BottomMessage:
          Es.j.bo("showBottomMessage", JSON.parse(Ks()));
          break;
        case qs.ee.Crosshair:
          ns.inaccuracy = (0, ps.h)(us), (0, Qu.d)().crosshairAccuracy(ns.inaccuracy);
          break;
        case qs.ee.ChargeStage:
          break;
        case qs.ee.EmoteWheelClose:
          Es.j.bo("requestEmoteWheelClose");
          break;
        case qs.ee.BlockMined:
          Es.j.bo("localBlockMined");
          break;
        default:
          throw new xs.d(`UiEvent of no kind: what ${ss}`)
      }
    }
    var lu = Gs(41983),
      Cu = Gs(37319),
      mu = Gs(2349),
      gu = Gs(40772),
      ru = Gs(37345),
      Du = Gs(7058);
    const yu = 10,
      Fu = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      zu = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Ou = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Iu(ss, ws) {
      let Gs, us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const cs = () => (Gs = (0, mu.n)(Gs, ws()), Gs);
      return {
        current: cs,
        watch(ws) {
          const Gs = () => {
              ws(cs())
            },
            Es = [ss.watch(Gs)];
          return null !== us && Es.push((0, mu.r)((ss => {
            ss.some(us) && Gs()
          }))), null !== ns && Es.push(ns(Gs)), () => {
            for (const ss of Es) ss()
          }
        }
      }
    }

    function eu(ss) {
      return ss && {
        name: ss.name,
        amount: ss.amount,
        attributes: ss.attributes
      }
    }
    const Bu = new WeakMap;

    function Hu(ss) {
      let ws = Bu.get(ss);
      return void 0 === ws && (ws = (0, ru.creativeItemIds)().map((ws => ({
        name: ss.nameOfId(ws),
        amount: ss.isStackableId(ws) ? 1 : null,
        attributes: (0, lu.c)("Gun" === (0, ru.itemTypeOf)(ws) ? {
          type: "Gun",
          clipSize: (0, ru.clipSizeOf)(ws)
        } : void 0)
      }))), Bu.set(ss, ws)), ws
    }

    function Tu(ss, ws, Gs, us) {
      const ns = ws => (ss.flush(us), ws),
        cs = Gs => {
          var us, ns, cs, Es, Ks, bs, os;
          const Zs = ss.slot(Gs);
          if (!Zs) return null;
          const {
            rootName: Us,
            metaStr: Ps
          } = ws.getMetaInfo(Zs.name);
          return {
            name: Zs.name,
            amount: Zs.amount,
            attributes: Zs.attributes,
            instance: ss.instance(Gs),
            displayName: null !== (us = Zs.attributes.customDisplayName) && void 0 !== us ? us : ws.getDisplayName(Us),
            requiresAmmo: "RequiresAmmo" === Ps,
            clipSize: null !== (ns = null !== (cs = null === (Es = Zs.attributes.customAttributes) || void 0 === Es || null === (Ks = Es.gunStats) || void 0 === Ks ? void 0 : Ks.clipSize) && void 0 !== cs ? cs : null === (bs = ws.getGunStats(Us)) || void 0 === bs ? void 0 : bs.clipSize) && void 0 !== ns ? ns : null === (os = Zs.typeObj) || void 0 === os ? void 0 : os.clipSize
          }
        },
        Ks = function(ss, ws) {
          let Gs = null,
            us = {
              focus: null,
              recipes: [],
              detail: null
            },
            ns = -1;
          const cs = new Set;
          return {
            read() {
              var cs, Es;
              if (null === Gs) return null !== us.focus && (us = {
                ...us,
                focus: null
              }), us;
              if (us.focus === Gs && ns === ss.changes) return us;
              if (ns = ss.changes, 0 === ss.length) return us = {
                focus: Gs,
                recipes: [],
                detail: null
              }, us;
              let Ks = 0;
              if (null !== Gs.recipe) try {
                Ks = ws.getItemId(Gs.recipe.name)
              } catch {}
              const bs = ss.craftingView(Gs.station, Ks, null !== (cs = null === (Es = Gs.recipe) || void 0 === Es ? void 0 : Es.Gj) && void 0 !== cs ? cs : 0);
              return us = null === bs ? {
                focus: Gs,
                recipes: [],
                detail: null
              } : function(ss, ws, Gs) {
                let us = qs.ob.BYTES;
                const ns = [];
                for (let Zs = qs.ob.recipes(ss, 0); Zs > 0; Zs--) {
                  const Gs = qs.ib.flags(ss, us),
                    cs = {
                      name: ws.nameOfId(qs.ib.item(ss, us)),
                      Gj: qs.ib.recipe(ss, us),
                      requires: [],
                      produces: qs.ib.produces(ss, us),
                      haveIngredients: 0 !== (Gs & qs.eb.HaveIngredients),
                      listed: 0 !== (Gs & qs.eb.Listed)
                    };
                  let Es = qs.ib.requires(ss, us);
                  for (us += qs.ib.BYTES; Es > 0; Es--) {
                    const Gs = qs.jb.items(ss, us);
                    cs.requires.push({
                      items: tu(ss, us + qs.jb.BYTES, Gs, ws),
                      amt: qs.jb.amount(ss, us)
                    }), us += qs.jb.BYTES + 2 * Gs
                  }
                  ns.push(cs)
                }
                const cs = qs.ob.flags(ss, 0);
                if (null === Gs.recipe || 0 === (cs & qs.kb.Detail)) return {
                  focus: Gs,
                  recipes: ns,
                  detail: null
                };
                const Es = {},
                  Ks = {};
                for (let Zs = qs.ob.ingredients(ss, 0); Zs > 0; Zs--) {
                  const Gs = qs.ab.item(ss, us),
                    ns = qs.ab.from(ss, us),
                    cs = qs.ab.amount(ss, us);
                  us += qs.ab.BYTES;
                  const bs = ns === qs.I ? null : tu(ss, us, ns, ws);
                  if (null !== bs && (us += 2 * ns), 0 === Gs) continue;
                  const os = ws.nameOfId(Gs);
                  Es[os] = cs, null !== bs && (Ks[os] = bs)
                }
                const {
                  name: bs,
                  Gj: os
                } = Gs.recipe;
                return {
                  focus: Gs,
                  recipes: ns,
                  detail: {
                    name: bs,
                    Gj: os,
                    craftAllTimes: qs.ob.craftAllTimes(ss, 0),
                    roomForOne: 0 !== (cs & qs.kb.RoomForOne),
                    resultStackable: Boolean(ws.getItemStat(bs, "stackable")),
                    amounts: Es,
                    ingredientsCraftedFrom: Ks
                  }
                }
              }(bs, ws, Gs), us
            },
            setFocus(ss) {
              Gs = ss;
              for (const ws of [...cs]) ws()
            },
            watchFocus: ss => (cs.add(ss), () => {
              cs.delete(ss)
            })
          }
        }(ss, ws);
      return {
        states: {
          inventory: Iu(ss, (() => {
            const Gs = ss.length;
            if (0 === Gs) return Fu;
            const us = [];
            for (let ws = 0; ws < qs.nd; ws++) us.push(eu(ss.slot(ws)));
            const ns = ss.slotIcon,
              cs = us[ss.selectedSlot];
            0 !== ns && cs && (us[ss.selectedSlot] = {
              ...cs,
              icon: ws.nameOfId(ns)
            });
            const Es = !0 === ws.getClientOption("creative");
            let Ks = [],
              bs = null;
            if (Gs > qs.nd) {
              for (let ws = qs.nd; ws < Gs; ws++) Ks.push(eu(ss.slot(ws)));
              bs = {
                type: null,
                pos: [...ss.un],
                numSlots: Gs - qs.nd,
                ironChest: null
              }
            } else Es && (Ks = Hu(ws));
            return {
              player: us,
              chestOrCreative: Ks,
              chest: bs,
              creative: Es,
              selectedSlot: ss.selectedSlot,
              freeSlots: ss.freeSlots()
            }
          }), (0, mu.i)("creative")),
          hotbar: Iu(ss, (() => {
            if (0 === ss.length) return zu;
            const ws = [];
            for (let ss = 0; ss < yu; ss++) ws.push(cs(ss));
            return {
              items: ws,
              ammo: ss.amountOf("Ammo"),
              selectedSlot: ss.selectedSlot
            }
          }), (0, mu.h)("DisplayName", "GunStats")),
          crafting: Iu(ss, Ks.read, null, Ks.watchFocus),
          heldItemAim: Iu(ss, (() => {
            var ws;
            if (!Gs()) return Ou;
            const us = null === (ws = ss.held()) || void 0 === ws ? void 0 : ws.typeObj,
              ns = "Gun" === (null === us || void 0 === us ? void 0 : us.type);
            return {
              gun: ns,
              aimable: ns || !0 === (null === us || void 0 === us ? void 0 : us.showsAimingUi),
              chargeName: "Chargeable" === (null === us || void 0 === us ? void 0 : us.type) ? us.name : null
            }
          }), null, (ss => function(ss, ws) {
            let Gs = ss();
            return (0, Du.x)((() => {
              const us = ss();
              us !== Gs && (Gs = us, ws(us))
            }))
          }(Gs, ss)))
        },
        events: {
          hotbarSlotRequested: (0, mu.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, mu.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, mu.c)("numkeyPressed"),
          inventoryDropRequested: (0, mu.c)("DropInvenItem"),
          chestToggled: (0, mu.c)("chestToggleFromServer"),
          chestRefreshed: (0, mu.c)("chestRefreshedFromServer", Su),
          inventorySynced: (0, mu.c)("syncedInvenFromServer", Su),
          enchantingTableOpened: (0, mu.c)("enchantingTable", (ss => {
            let {
              position: Gs,
              fb: us
            } = ss;
            return {
              position: [...Gs],
              blockName: ws.getMetaInfo(us).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(ws) {
            ss.selectSlot(ws), ss.flush(us)
          },
          removeInventoryItem(ws) {
            let {
              slot: Gs,
              amount: us,
              drop: cs
            } = ws;
            return ns(ss.remove(Gs, us, cs))
          },
          swapInventorySlots(ws) {
            let {
              a: Gs,
              b: us
            } = ws;
            return ns(ss.swap(Gs, us))
          },
          moveInventoryItem(ws) {
            let {
              from: Gs,
              to: us,
              amount: cs
            } = ws;
            return ns(ss.move(Gs, us, cs))
          },
          quickMoveInventoryItem(ws) {
            let {
              slot: Gs,
              start: us,
              end: cs,
              amount: Es
            } = ws;
            return ns(ss.quickMove(Gs, us, cs, Es))
          },
          closeChest() {
            ss.closeChest(), ss.flush(us), Es.j.bo("chestClosedByPlayer")
          },
          focusCrafting(ss) {
            Ks.setFocus(ss)
          },
          craftRecipe(ws) {
            let {
              name: Gs,
              Gj: us,
              times: cs
            } = ws;
            return ns(ss.craft(Gs, us, cs))
          },
          salvageItem(ws) {
            let {
              slot: Gs,
              name: us,
              amount: cs
            } = ws;
            return ns(ss.salvage(Gs, us, cs))
          },
          enchantItem(ws) {
            let {
              slot: Gs,
              level: us,
              tablePos: ns
            } = ws;
            ss.enchant(Gs, us, ns)
          }
        },
        queries: {
          enchantingOffer(Gs) {
            let {
              slot: us,
              blockName: ns
            } = Gs;
            return function(ss, ws, Gs, us) {
              const ns = ss.slot(Gs);
              if (!ns || !ws.getClientOption("canCraft") || !(0, Cu.s)(us) || (0, Cu.q)(ns.attributes)) return hu;
              const cs = (0, ru.enchantmentPerksOf)(ws.getItemId(ns.name));
              if (0 === cs.length) return hu;
              const Es = [];
              for (let Ks = 0; Ks < gu.e; Ks++) {
                const {
                  commonProb: ss,
                  uncommonProb: ws,
                  rareProb: Gs,
                  epicProb: ns,
                  legendaryProb: cs,
                  level: bs
                } = (0, Cu.g)(us, Ks);
                Es.push({
                  level: bs,
                  odds: [ss, ws, Gs, ns, cs].map((ss => 100 * ss))
                })
              }
              return {
                perks: [...cs],
                options: Es
              }
            }(ss, ws, us, ns)
          }
        }
      }
    }
    const hu = Object.freeze({
      perks: [],
      options: []
    });

    function Su() {
      return null
    }

    function tu(ss, ws, Gs, us) {
      const ns = [];
      for (let cs = 0; cs < Gs; cs++) {
        const Gs = ss.getUint16(ws + 2 * cs, !0);
        0 !== Gs && ns.push(us.nameOfId(Gs))
      }
      return ns
    }
    class Ru {
      constructor(ss) {
        this.api = ss, this.positions = new Map, this.targeted = {
          nGs: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          hq: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ss) {
        let ws = this.positions.get(ss);
        return ws || (this.api.checkValid(ss) || this.api.isLocal(ss) ? (ws = [NaN, NaN, NaN], this.api.readPosition(ss, ws), this.positions.set(ss, ws), ws) : null)
      }
      Kns() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [ws, Gs] of this.positions) this.api.readPosition(ws, Gs) || this.api.checkValid(ws) || this.api.isLocal(ws) || this.positions.delete(ws);
        const ss = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (qs.v.playerFlags(ss, 0) & qs.Dd.Breaking) && qs.v.breakingProgress(ss, 0) >= 0, this.isBreaking)
          for (let ws = 0; ws < 3; ws++) this.breaking[ws] = qs.v.breakingPos(ss, 0, ws)
      }
      refreshTarget() {
        const ss = this.api.apiView,
          ws = qs.v.targetBlockId(ss, 0);
        if (this.hasTarget = ws !== qs.Sc, this.hasTarget) {
          const Gs = this.targeted;
          Gs.nGs = ws;
          for (let ws = 0; ws < 3; ws++) Gs.position[ws] = qs.v.targetBlock(ss, 0, ws), Gs.normal[ws] = qs.v.targetNormal(ss, 0, ws), Gs.hq[ws] = qs.v.targetAdjacent(ss, 0, ws)
        }
      }
      despawned(ss) {
        const ws = this.positions.get(ss);
        ws && !this.api.isLocal(ss) && (ws.fill(NaN), this.positions.delete(ss))
      }
    }
    var Wu = Gs(45120),
      Vu = Gs(45108),
      Lu = Gs(40160),
      pu = Gs(40251);
    const vu = 1,
      Yu = 2;
    class au {
      constructor() {
        this.game = new pu.f, this.client = new pu.f, this.held = 0, this.movesFly = null
      }
      setGame(ss) {
        if (null === ss || "object" !== typeof ss) return !1;
        const {
          key: ws,
          value: Gs
        } = ss;
        return "string" === typeof ws && (this.game.setBooleanType(ws, Boolean(Gs)), !0)
      }
      setClient(ss, ws) {
        this.client.setBooleanType(ss, ws)
      }
      clearGame() {
        this.game = new pu.f, this.movesFly = null
      }
      setMovesFly(ss) {
        this.movesFly = ss
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? vu : 0) | (this.client._getTotalBooleanVal() ? Yu : 0)
      }
      write(ss) {
        const ws = this.perms(),
          {
            movesFly: Gs
          } = this;
        if (ws === this.held && null === Gs) return !0;
        let us = qs.Vb.Keep;
        return null !== Gs && (us = Gs ? qs.Vb.On : qs.Vb.Off), !(!ss || !(0, qs.Fe)(ss, 0, us, ws, Gs ? 1 : 0)) && (this.held = ws, this.movesFly = null, !0)
      }
    }
    var fu = Gs(45225);
    class Nu {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ss, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Ks.e,
          get y() {
            return ws()
          }
        }
      }
      get hasView() {
        const ss = this.api.apiView,
          ws = qs.v.viewProj;
        return 0 !== ws(ss, 0, 3) || 0 !== ws(ss, 0, 7) || 0 !== ws(ss, 0, 11) || 0 !== ws(ss, 0, 15)
      }
      get cameraPosition() {
        const ss = this.api.apiView,
          {
            eye: ws
          } = this;
        for (let Gs = 0; Gs < 3; Gs++) ws[Gs] = qs.v.eye(ss, 0, Gs);
        return ws
      }
      get cameraDirection() {
        const ss = this.api.apiView,
          ws = qs.v.viewProj,
          Gs = ws(ss, 0, 3),
          us = ws(ss, 0, 7),
          ns = ws(ss, 0, 11),
          cs = Math.hypot(Gs, us, ns),
          {
            forward: Es
          } = this;
        return cs > 0 && (Es[0] = Gs / cs, Es[1] = us / cs, Es[2] = ns / cs), Es
      }
      get cameraHeading() {
        return qs.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return qs.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return qs.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return qs.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ss) {
        return this.screenPos(ss, !0)
      }
      screenPos(ss, ws) {
        this.clip(ss, ws);
        const {
          clipX: Gs,
          clipY: us,
          clipW: ns
        } = this;
        if (ns > 0) {
          const ss = Gs / ns * 50,
            ws = -us / ns * 50;
          return Math.abs(ss) <= this.screenBandPct.x && Math.abs(ws) <= this.screenBandPct.y ? {
            x: 50 + ss,
            y: 50 + ws
          } : this.clampToBand(ss, ws)
        }
        const cs = this.cameraPosition,
          Es = Math.hypot(ss[0] - cs[0], ss[1] - cs[1], ss[2] - cs[2]),
          Ks = this.api.apiView,
          bs = qs.v.viewProj,
          os = Es > 0 ? Gs / Es : 0,
          Zs = Es > 0 ? -us / Es : 0,
          Us = Math.hypot(bs(Ks, 0, 1), bs(Ks, 0, 5), bs(Ks, 0, 9)),
          Ps = os / Math.hypot(bs(Ks, 0, 0), bs(Ks, 0, 4), bs(Ks, 0, 8)),
          xs = Zs / Us,
          ks = !(Math.abs(Ps) >= .001 || Math.abs(xs) >= .001);
        return this.clampToBand(os, ks ? -(Us || 1) : Zs)
      }
      projectDirectionToScreenPos(ss) {
        if (!this.hasView) return;
        const ws = this.cameraPosition,
          Gs = this.along;
        for (let us = 0; us < 3; us++) Gs[us] = ws[us] + 10 * ss[us];
        return this.screenPos(Gs, !1)
      }
      projectWorldPosToViewport(ss) {
        this.clip(ss, !0);
        const {
          clipX: ws,
          clipY: Gs,
          clipW: us
        } = this;
        return us > 0 ? {
          x: 50 + ws / us * 50,
          y: 50 - Gs / us * 50
        } : null
      }
      clip(ss, ws) {
        ws && (0, fu.d)();
        const Gs = this.api.apiView,
          us = ss[0] - qs.v.origin(Gs, 0, 0),
          ns = ss[1] - qs.v.origin(Gs, 0, 1),
          cs = ss[2] - qs.v.origin(Gs, 0, 2),
          Es = qs.v.viewProj;
        this.clipX = Es(Gs, 0, 0) * us + Es(Gs, 0, 4) * ns + Es(Gs, 0, 8) * cs + Es(Gs, 0, 12), this.clipY = Es(Gs, 0, 1) * us + Es(Gs, 0, 5) * ns + Es(Gs, 0, 9) * cs + Es(Gs, 0, 13), this.clipW = Es(Gs, 0, 3) * us + Es(Gs, 0, 7) * ns + Es(Gs, 0, 11) * cs + Es(Gs, 0, 15)
      }
      clampToBand(ss, ws) {
        return (0, Ks.i)(ss, ws, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var Xu = Gs(7089);
    const Au = new TextEncoder,
      du = new Uint8Array(qs.O * qs.N);
    class iu {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(ss) {
        this.buttons = ss, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(ss) {
        if (this.held) return;
        const ws = new Uint8Array(qs.O),
          Gs = new Uint8Array(qs.O);
        let us = 0,
          ns = 0;
        for (const {
            id: cs,
            keycode: Es
          }
          of this.buttons) {
          if (us === qs.O) break;
          const {
            read: ss,
            written: Ks
          } = Au.encodeInto(cs, du.subarray(ns, ns + qs.N));
          if (ss < cs.length) continue;
          const bs = Xu.h[Es];
          ws[us] = "number" === typeof bs ? bs : 0, Gs[us] = Ks, us++, ns += Ks
        }
        this.held = (0, qs.qe)(ss, 0, us, ws, Gs, du.subarray(0, ns))
      }
    }

    function sn(ss, ws, Gs) {
      const us = Au.encode(ws);
      return us.length <= qs.N && function(ss, ws, Gs, us) {
        return (0, UG.d)(), (0, qs.vf)(ss, ws, Gs, us)
      }(ss, 0, Gs ? 1 : 0, us)
    }
    var wn = Gs(43282);
    const Gn = new TextDecoder,
      un = new TextEncoder,
      nn = new Uint8Array(0),
      cn = [0, 0, 0],
      En = {
        off: qs.Hd.Off,
        key: qs.Hd.Key,
        touch: qs.Hd.Touch
      };
    class Jn {
      constructor(ss) {
        var ws;
        this.options = ss, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new iu, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = zs.r.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new au, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Qo = ss => {
          if ((0, xs.i)(ss)) throw ss;
          this.onError(ss)
        }, this.api = ss.api, this.tables = ss.tables, this.onError = null !== (ws = ss.onError) && void 0 !== ws ? ws : ss => {
          console.error("Error in client game callback", ss)
        }, this.renderFrame = new Nu(this.api, ss.screenBandY), this.live = new Ru(this.api), this.chunks = new Pw(this.api.memory, (() => this.api.apiView)), this.items = new WG({
          api: this.api,
          tables: ss.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ss.beforeOp
        });
        const Gs = () => this.stopped() ? null : this.cmd,
          us = () => this.sessionLive;
        this.entityInfoWatch = new Uu({
          cmd: Gs,
          onError: this.onError
        }), this.entityInfo = new Pu({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: us
        }), this.particles = new uu({
          cmd: Gs,
          isSessionLive: us,
          onError: this.onError
        }), this.clientApi = new IG({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ss.tables,
          cmd: Gs,
          sendCmd: () => this.sendCmd(),
          isSessionLive: us,
          beforeWrite: () => {
            var ws;
            if (this.stopped()) return !1;
            const Gs = this.generation;
            return !1 !== (null === (ws = ss.beforeWrite) || void 0 === ws ? void 0 : ws.call(ss)) && Gs === this.generation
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
        }), this.scriptedCamera = new As({
          api: this.api,
          reportError: ws => {
            var Gs;
            this.Qo(ws), null === (Gs = ss.reportCameraFault) || void 0 === Gs || Gs.call(ss, ws)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ss.cameraScreen,
          showFacing: ss.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Tu(this.items, this.tables, (() => this.localPlayerAlive()), this.Qo), this.itemSources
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
        const ws = this.sessionLive ? this.sendCmd() : null;
        return null !== ws && (Gs = ws, us = 0, ns = ss[0], cs = ss[1], Es = ss[2], (0, UG.d)(), (0, qs.xe)(Gs, us, ns, cs, Es));
        var Gs, us, ns, cs, Es
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ss) {
        const ws = this.liveCmd();
        return null === ws ? (this.pendingZoom = ss, !1) : (this.pendingZoom = null, (0, qs.kg)(ws, 0, ss, 1))
      }
      KV(ss) {
        const ws = this.stopped() ? null : this.cmd;
        return null !== ws && (0, qs.fg)(ws, 0, ss ? 1 : 0)
      }
      respawn() {
        const ss = this.sessionLive ? this.sendCmd() : null;
        return null !== ss && (ws = ss, Gs = 0, (0, UG.d)(), (0, qs.Jf)(ws, Gs));
        var ws, Gs
      }
      bindCustomButtonKeys(ss) {
        this.customButtons.set(ss)
      }
      pressCustomButton(ss, ws) {
        const Gs = this.sessionLive ? this.sendCmd() : null;
        return null !== Gs && sn(Gs, ss, ws)
      }
      padMove(ss, ws, Gs, us, ns, cs) {
        const Es = this.liveCmd();
        return null !== Es && (0, qs.df)(Es, 0, ss, ws, Gs, us, ns, cs)
      }
      thirdPersonFor(ss) {
        const ws = this.liveCmd();
        return null !== ws && (0, qs.mg)(ws, 0, null !== ss && void 0 !== ss ? ss : 1 / 0)
      }
      send(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== us && PG(us, Gs ? Ps.yd : 0, ss, (0, Ls.e)(ws))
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
        const ws = () => ss.isStopped;
        this.stopped = ws, this.cmd = ss.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const Gs = this.api.apiView;
        this.overflowGen = qs.v.eventOverflowGen(Gs, 0), this.resyncOwed = 0 !== qs.v.eventOverflowMask(Gs, 0), ss.setGameHost(this), ss.setEventWalker((ss => {
          this.api.walk(ss, this, ws)
        }))
      }
      watchPromptPick(ss) {
        this.promptWatch = ss, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Kn(qs.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? qs.tc.None : qs.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : qs.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ss || ss >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ss, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ss) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ss)
      }
      netEvent(ss) {
        "connection" === ss.type ? ss.phase === Ps.G.Activated && ss.conn !== this.activeConn && ss.conn > this.closedThrough ? (this.endSession(), this.activeConn = ss.conn, this.endGameGrants(), this.dropGameCamera()) : ss.phase !== Ps.G.Left && ss.phase !== Ps.G.Closed || ss.conn !== this.activeConn ? ss.phase === Ps.G.Resumed && 0 !== this.activeConn && ss.conn > this.closedThrough && (this.activeConn = ss.conn) : this.closeGame() : ss.conn === this.activeConn && 0 !== ss.conn && (ss.Go === Vu.w ? this.gunHit(ss.payload) : ss.Go === xu.cc.EditItemCraftingRecipes || ss.Go === Vu.O ? this.items.touch() : (this.serverOptions(ss), this.gameMessage(ss)));
        const ws = this.options.onNetEvent;
        ws && this.guard((() => {
          ws(ss)
        }))
      }
      serverOptions(ss) {
        const ws = this.options.serverOptions,
          Gs = ws ? this.decoded(qu, ss) : null;
        if (ws && Gs) {
          this.guard((() => {
            ws.applyNewClientOptions(Gs)
          }));
          const ss = Gs.holdThirdPerson;
          void 0 !== ss && (this.thirdPersonWanted = ss, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ss) {
        let ws = null;
        try {
          ws = function(ss) {
            if ("message" !== ss.type || ss.Go !== xu.cc.GameCodeMessage || ss.payloadKind !== Ps.yc.Msgpack) return null;
            const ws = (0, Ls.c)(ss.payload);
            if (null === ws || "object" !== typeof ws || "string" !== typeof ws.messageType) throw new Error("GameCodeMessage without a messageType");
            return ws
          }(ss)
        } catch (Gs) {
          this.sessionLive && this.onError(Gs)
        }
        if (ws) {
          const {
            messageType: ss,
            data: Gs
          } = ws;
          if ((0, Bs.c)(ss)) return void this.guard((() => {
            (0, Bs.b)(ss, Gs)
          }));
          "freeCamPerms" === ss && this.freeCam.setGame(Gs) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (ws => {
            ws.onReceivedMessageFromServer(ss, Gs)
          }))
        }
      }
      decoded(ss, ws) {
        try {
          return ss(ws)
        } catch (Gs) {
          return this.onError(Gs), null
        }
      }
      setClientFreeCameraGrant(ss, ws) {
        this.freeCam.setClient(ss, ws), this.writeFreeCam()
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
        const ws = this.highlight;
        this.highlightOwed = null === ws ? !(0, qs.Te)(ss, 0, cn, cn, 0) : !(0, qs.Te)(ss, 0, ws.pos, ws.normal, 1)
      }
      localPlayerBound(ss) {
        var ws, Gs;
        if (0 === this.activeConn || this.sessionLive && ss === this.boundId) return;
        const us = this.sessionLive;
        let ns, cs, Es, Ks;
        this.endSession(), us && this.restartGameCamera();
        try {
          var bs;
          this.session = null;
          const ss = this.options.sessionInfo(this.activeConn);
          if (this.session = ss, !ss) return;
          ns = ss.gameNameWithVariation, cs = null !== (bs = (0, Os.Wb)(ns)) && void 0 !== bs ? bs : void 0, Es = (0, Is.p)(ss.lobbyName), Ks = (0, Is.C)(ss.lobbyName)
        } catch (ls) {
          return void this.onError(ls)
        }
        const os = {
          localPlayerId: String(ss)
        };
        let Zs = {},
          Us = [];
        try {
          var Ps, xs;
          Zs = null !== (Ps = null === (xs = this.options.gameFactory((0, Os.ac)(ns))) || void 0 === xs ? void 0 : xs(Ks, Es, cs, os)) && void 0 !== Ps ? Ps : {}
        } catch (ls) {
          this.Qo(ls)
        }
        try {
          var qs, ks;
          Us = (0, es.e)(null === (qs = (ks = this.options).defaultPlugins) || void 0 === qs ? void 0 : qs.call(ks, Ks, Es, cs, os), Zs.plugins)
        } catch (ls) {
          this.Qo(ls)
        }
        const Qs = [Zs, ...Us];
        this.owners = Qs, this.tickers = Qs.filter((ss => void 0 !== ss.vo)), this.renderers = Qs.filter((ss => void 0 !== ss.onAfterRender)), this.receivers = Qs.filter((ss => void 0 !== ss.onReceivedMessageFromServer)), this.writeAltVeto(Qs), this.writeHooks(Qs), this.writePublicLobby(Ks), this.writeLocalDbId(null !== (ws = null === (Gs = this.session) || void 0 === Gs ? void 0 : Gs.playerDbId) && void 0 !== ws ? ws : null), this.boundId = ss, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Qs, (ss => {
          var ws;
          null === (ws = ss.onCreate) || void 0 === ws || ws.call(ss, this.clientApi)
        }));
        const Ms = this.generation;
        setTimeout((() => {
          Ms === this.generation && !0 === this.tables.getClientOption("creative") && Hu(this.tables)
        }), 0)
      }
      chunkSlot(ss, ws, Gs, us, ns, cs) {
        this.chunks.apply(ss, ws, Gs, us, ns, cs)
      }
      entityAdded(ss) {
        var ws;
        this.entityInfo.stale(ss), null === (ws = this.options.replayEntities) || void 0 === ws || ws.entityAdded(ss)
      }
      entityInfoChanged(ss) {
        var ws;
        this.entityInfo.stale(ss), null === (ws = this.options.replayEntities) || void 0 === ws || ws.entityInfoChanged(ss)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ss = performance.now();
          this.round(this.tickers, jn), (0, Du.d)(performance.now() - ss)
        }
      }
      afterWalk(ss) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const ws = this.options.replayEntities;
        ws && this.guard((() => {
          this.entityInfoWatch.want(Zu, ws.wantsWatch), ws.flush(this.entityInfoWatch.on)
        }));
        const Gs = this.api.apiView,
          us = qs.v.frameMs(Gs, 0);
        Lu.o.frame(us, qs.v.heading(Gs, 0), qs.v.pitch(Gs, 0), Lu.i[ss]);
        const ns = (0, Du.k)(ss, us);
        if (null !== ns) {
          const ss = this.renderFrame;
          this.guard((() => {
            (0, Qu.d)().turnDamageIndicators(ss.cameraHeading), (0, Qu.d)().turnSoundCues(ss.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(ns)
          })), this.round(this.renderers, (ws => {
            ws.onAfterRender(ns, ss)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== ns)
        } catch (Es) {
          this.Qo(Es)
        }
        this.showZoom(), this.items.flush(this.Qo), this.writePromptWatch(), this.writeCustomButtons();
        const cs = this.ticks;
        this.ticks = 0, (0, Du.j)(cs, ss, ns, this.Qo)
      }
      entityRemoved(ss) {
        this.live.despawned(ss), this.entityInfo.removed(ss)
      }
      ackEventOverflow() {
        const ss = this.api.apiView,
          ws = qs.v.eventOverflowGen(ss, 0),
          Gs = ws - this.overflowGen >>> 0;
        if (0 === Gs && !this.resyncOwed) return;
        this.overflowGen = ws;
        const us = qs.v.eventOverflowMask(ss, 0),
          ns = this.cmd;
        0 === us || null === ns || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, qs.Ee)(ns, 0, us);
        const cs = this.options.onEventOverflow;
        0 !== Gs && cs && this.guard((() => {
          cs(us, Gs)
        }))
      }
      gameCall(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        if (ss === qs.jc.Director) try {
          return this.scriptedCamera.call(ws, Gs, us, ns, cs, Es)
        } catch (os) {
          return this.Qo(os), qs.pb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ss === qs.jc.AltVeto ? qs.m.Allow : 0;
        try {
          return this.callGames(ss, ws, Gs, us, ns, cs, Es, Ks)
        } catch (os) {
          throw (0, xs.i)(os) && (this.fault = os), os
        }
      }
      takeFault() {
        const ss = this.fault;
        return this.fault = void 0, ss
      }
      callGames(ss, ws, Gs, us, ns, cs, Es, Ks) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: bs
        } = this.options, os = String(this.boundId);
        switch (ss) {
          case qs.jc.AltVeto:
          case qs.jc.AltAction: {
            const Ks = 0 !== Es,
              [Zs, Us, Ps] = Ks ? [ws, Gs, us] : [void 0, void 0, void 0],
              xs = Ks ? bs.nameOfId(ns) : "Air",
              ks = Kn(cs);
            if (ss === qs.jc.AltAction) return this.first((ss => {
              var ws;
              return null === (ws = ss.onPlayerAltAction) || void 0 === ws ? void 0 : ws.call(ss, os, Zs, Us, Ps, xs, ks)
            })), 0;
            const Qs = this.first((ss => {
              var ws;
              return null === (ws = ss.onPlayerAttemptAltAction) || void 0 === ws ? void 0 : ws.call(ss, os, Zs, Us, Ps, xs, ks)
            }));
            return "preventAction" === Qs ? qs.m.Prevent : "preventPlacement" === Qs ? qs.m.PreventPlacement : qs.m.Allow
          }
          case qs.jc.Click: {
            const ss = Ks,
              Zs = 0 !== (ss & qs.Y.Alt),
              Us = 0 !== (ss & qs.Y.HasPos),
              Ps = Us ? bs.nameOfId(ns) : "Air",
              [xs, ks, Qs] = Us ? [ws, Gs, us] : [null, null, null],
              Ms = Kn(cs),
              ls = 0 !== (ss & qs.Y.Up),
              Cs = Kn(Es);
            if (0 === (ss & qs.Y.AttackOnly) && this.first((ss => {
                var ws, Gs;
                return ls ? null === (ws = ss.onPlayerClickUp) || void 0 === ws ? void 0 : ws.call(ss, os, Zs, xs, ks, Qs, Ps, Ms) : null === (Gs = ss.onPlayerClick) || void 0 === Gs ? void 0 : Gs.call(ss, os, Zs, xs, ks, Qs, Ps, Ms)
              })), !ls && !Zs && null !== Cs) {
              const ss = this.clientApi.getPositionView(Cs),
                ws = ss ? [ss[0], ss[1], ss[2]] : [0, 0, 0];
              this.first((ss => {
                var Gs;
                return null === (Gs = ss.onPlayerAttackEntity) || void 0 === Gs ? void 0 : Gs.call(ss, os, Cs, ws)
              }))
            }
            return 0
          }
          case qs.jc.ChangeBlock: {
            const ss = bs.nameOfId(ns),
              Es = bs.nameOfId(cs);
            return this.first((ns => {
              var cs;
              return null === (cs = ns.onPlayerChangeBlock) || void 0 === cs ? void 0 : cs.call(ns, os, ws, Gs, us, ss, Es)
            })), 0
          }
          case qs.jc.DropItem: {
            const ss = bs.nameOfId(ws);
            return this.first((ws => {
              var ns;
              return null === (ns = ws.onPlayerDropItem) || void 0 === ns ? void 0 : ns.call(ws, os, ss, Gs, us)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ss}`)), 0
        }
      }
      changeBlockFail(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = ns === qs.Nc ? null : Gn.decode(this.api.eventBytes(cs, Math.min(ns, Es)));
        this.failures.push({
          Zc: [ss, ws, Gs],
          Uc: us,
          Pc: Ks
        })
      }
      changeBlockFailEnd() {
        const ss = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (ws => {
          var Gs;
          null === (Gs = ws.onChangeBlockFail) || void 0 === Gs || Gs.call(ws, ss)
        })), this.bo("blockChangeRefused", null), this.bo("EditBoard", {
          pos: null
        }), this.bo("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ss, ws, Gs, us, ns, cs) {
        ss === qs.xc.ChestOpened ? this.items.chestOpened(Gs, us, ns) : ss !== qs.xc.Synced && ss !== qs.xc.ChestClosed && ss !== qs.xc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ss, ws, Gs, us) {
            switch (ss) {
              case qs.xc.Synced:
                Es.j.bo("syncedInvenFromServer");
                break;
              case qs.xc.ChestOpened:
              case qs.xc.ChestClosed:
                Es.j.bo("chestToggleFromServer", ss === qs.xc.ChestOpened, !0);
                break;
              case qs.xc.ChestRefreshed:
                Es.j.bo("chestRefreshedFromServer");
                break;
              case qs.xc.EnchantingTable:
                Es.j.bo("enchantingTable", {
                  fb: us,
                  position: Gs
                });
                break;
              case qs.xc.HotbarRequest:
                Es.j.bo("setSelectedInventorySlotI", ws, !0);
                break;
              case qs.xc.Scrolled:
                Es.j.bo("ScrollInventorySlot", ws);
                break;
              case qs.xc.NumberKey:
                Es.j.bo("numkeyPressed", ws + 1);
                break;
              case qs.xc.DropRequested:
                Es.j.bo("DropInvenItem", 0 !== ws);
                break;
              default:
                throw new xs.d(`InventoryEvent of no kind: what ${ss}`)
            }
          }(ss, ws, [Gs, us, ns], cs)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ss, ws, Gs, us) {
        this.bo("shotPlayer", {
          playerId: String(ss),
          damage: ws,
          wasCrit: 0 !== us,
          oU: Gs
        })
      }
      localHurt(ss, ws) {
        this.bo("closeShopOnDamaged", null), this.guard((() => {
          Es.j.bo("damagedByOtherPlayer", {
            Mc: null,
            direction: Number.isNaN(ws) ? null : ws,
            lG: ss
          })
        }))
      }
      attackHit(ss, ws, Gs, us, ns) {
        this.guard((() => {
          Es.j.bo("yourAttackHit", {
            Cs: us,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ss, ws, Gs]),
            hitSelf: ns
          })
        }))
      }
      physicsType(ss) {
        this.localPhysicsType = ss, this.bo("PlayerPhysicsTypeUpdate", ss)
      }
      vehicleEffect(ss, ws, Gs, us, ns) {
        this.guard((() => {
          ss === Ps.Kd.UPDATE ? (0, Ts.h)(ws, {
            icon: Gs,
            level: us,
            displayName: null,
            durationMs: ns
          }) : Hs.d.remove(ws)
        }))
      }
      zoomChanged(ss) {
        this.zoom = ss, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.bo("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.bo("showBottomMessage", wn.d)
      }
      showZoom() {
        const ss = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ss && this.zoomHeld || (this.zoomUnshown = !1, this.bo("cameraZoomSet", this.zoom)), this.zoomHeld = ss
      }
      gunHit(ss) {
        this.guard((() => {
          const {
            Mc: ws,
            lc: Gs
          } = (0, Wu.b)(Vu.w, ss);
          Es.j.bo("damagedByOtherPlayer", {
            Mc: ws,
            direction: Gs
          })
        }))
      }
      uiEvent(ss, ws, Gs, us, ns, cs, Es, Ks) {
        this.guard((() => {
          Mu(ss, ws, [Gs, us, ns], cs, this.items, this.options.tables, (() => Gn.decode(this.api.eventBytes(Es, Ks))))
        }))
      }
      writeAltVeto(ss) {
        const ws = this.cmd;
        if (!ws) return;
        let Gs;
        try {
          Gs = function(ss, ws) {
            const Gs = new Set;
            let us = !1;
            for (const ns of ss)
              if (ns.onPlayerAttemptAltAction) {
                if (us = !0, !ns.altVetoBlocks) return {
                  mode: qs.ie.All,
                  roots: []
                };
                for (const ss of ns.altVetoBlocks) Gs.add(ws.getMetaInfo(ss).rootId)
              } return us ? Gs.size > qs.Ec ? {
              mode: qs.ie.All,
              roots: []
            } : {
              mode: qs.ie.Filter,
              roots: [...Gs]
            } : {
              mode: qs.ie.Off,
              roots: []
            }
          }(ss, this.options.tables)
        } catch (ns) {
          this.onError(ns), Gs = {
            mode: qs.ie.All,
            roots: []
          }
        }
        if (Gs.mode === qs.ie.Off && !this.vetoSet) return;
        const us = new Uint8Array(new Uint32Array(Gs.roots).buffer);
        (0, qs.Qf)(ws, 0, Gs.mode, Gs.roots.length, us) ? this.vetoSet = Gs.mode !== qs.ie.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ss) {
        const ws = this.cmd;
        if (!ws) return;
        const Gs = function(ss) {
          let ws = 0;
          for (const Gs of ss) Gs.onPlayerAltAction && (ws |= 1 << qs.jc.AltAction), (Gs.onPlayerClick || Gs.onPlayerClickUp || Gs.onPlayerAttackEntity) && (ws |= 1 << qs.jc.Click), Gs.onPlayerChangeBlock && (ws |= 1 << qs.jc.ChangeBlock), Gs.onPlayerDropItem && (ws |= 1 << qs.jc.DropItem);
          return ws
        }(ss);
        (0 !== Gs || this.hooksSet) && ((0, qs._f)(ws, 0, Gs) ? this.hooksSet = 0 !== Gs : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ss = this.cmd;
        ss && !this.stopped() && this.customButtons.write(ss)
      }
      writePromptWatch() {
        const ss = this.cmd,
          ws = this.promptWatch;
        ws !== this.promptWatchSent && ss && !this.stopped() && (0, qs.pg)(ss, 0, En[ws]) && (this.promptWatchSent = ws)
      }
      writePublicLobby(ss) {
        const ws = this.cmd;
        ws && ss !== this.writtenPublicLobby && ((0, qs.ig)(ws, 0, ss ? 1 : 0) ? this.writtenPublicLobby = ss : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ss) {
        const ws = this.cmd;
        ws && ((0, qs.ag)(ws, 0, null === ss ? 0 : 1, null === ss ? nn : un.encode(ss)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ss) {
        const ws = this.generation;
        for (const us of this.owners) {
          if (ws !== this.generation) break;
          try {
            const ws = ss(us);
            if (void 0 !== ws) return ws
          } catch (Gs) {
            this.Qo(Gs)
          }
        }
      }
      bo(ss, ws) {
        this.guard((() => {
          Es.j.bo(ss, ws)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ss) {
          this.Qo(ss)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ss) {
          this.Qo(ss)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = zs.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ss = this.owners;
        let ws;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (us) {
          ws = us
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (us) {
          ws ??= us
        }
        this.round(ss, bn, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (us) {
          ws ??= us
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (us) {
          ws ??= us
        }
        const Gs = this.options.onSessionEnd;
        if (Gs) try {
          Gs()
        } catch (us) {
          this.onError(us)
        }
        void 0 !== ws && this.Qo(ws)
      }
      round(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = this.generation;
        for (const cs of ss) {
          if (us !== this.generation) break;
          try {
            ws(cs)
          } catch (ns) {
            Gs ? this.onError(ns) : this.Qo(ns)
          }
        }
      }
      guard(ss) {
        try {
          ss()
        } catch (ws) {
          this.Qo(ws)
        }
      }
    }

    function Kn(ss) {
      return ss === qs.Oc ? null : String(ss)
    }

    function jn(ss) {
      ss.vo(Ps.Ed)
    }

    function bn(ss) {
      var ws;
      null === (ws = ss.onClose) || void 0 === ws || ws.call(ss)
    }

    function Zn(ss, ws) {
      ss.watch((() => {
        const Gs = function(ss) {
          const ws = [],
            Gs = Math.min(yu, ss.length);
          for (let ns = 0; ns < Gs; ns++) {
            var us;
            const Gs = null === (us = ss.slot(ns)) || void 0 === us ? void 0 : us.typeObj,
              cs = Gs ? (0, ru.gunTypeOf)(Gs.id) : void 0;
            void 0 !== cs && ws.push(Ow[cs])
          }
          return ws
        }(ss);
        Gs.length > 0 && (ws.preload(Gs.flatMap((ss => aw(ss)))), ws.preload(aw(Iw)))
      }))
    }
    var Un = Gs(43016),
      Pn = Gs(40187),
      xn = Gs(7143),
      qn = Gs(40235),
      kn = Gs(40179),
      Qn = Gs(40221);

    function Mn(ss) {
      const ws = (0, Pn.countDecodesAs)(new xn.Howl({
          src: [...(0, kn.r)(ss).src],
          pool: 15,
          preload: !1
        }), "sound"),
        Gs = ws.load.bind(ws);
      return ws.load = () => (ws._preload = !0, (0, Qn.e)(ss), Gs()), ws
    }

    function Cn(ss, ws, Gs) {
      const us = ss.listener;
      if (us.positionX) mn(us.positionX, ws, Gs, 0), mn(us.positionY, ws, Gs, 1), mn(us.positionZ, ws, Gs, 2), mn(us.forwardX, ws, Gs, 3), mn(us.forwardY, ws, Gs, 4), mn(us.forwardZ, ws, Gs, 5), mn(us.upX, ws, Gs, 6), mn(us.upY, ws, Gs, 7), mn(us.upZ, ws, Gs, 8);
      else {
        let ss = !1;
        for (let us = 0; us < 9; us++) ss ||= ws[us] !== Gs[us];
        ss && (us.setPosition(ws[0], ws[1], ws[2]), us.setOrientation(ws[3], ws[4], ws[5], ws[6], ws[7], ws[8]), Gs.set(ws))
      }
    }

    function mn(ss, ws, Gs, us) {
      ws[us] !== Gs[us] && (ss.value = ws[us], Gs[us] = ws[us])
    }
    class gn {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ss) {
        this.pose.set(ss);
        const ws = xn.Howler.ctx;
        return !!ws && (ws !== this.watchedCtx && (this.watchedCtx = ws, this.written.fill(Number.NaN), ws.addEventListener("statechange", (() => {
          "running" === ws.state && Cn(ws, this.pose, this.written)
        }))), "running" === ws.state && Cn(ws, ss, this.written), !0)
      }
      muffle(ss) {
        (0, qn.g)(ss)
      }
      muffleSound(ss, ws, Gs) {
        (0, gw.b)(ss, ws, Gs)
      }
    }
    var rn = Gs(40508),
      Dn = Gs(43266);
    let yn = null,
      Fn = null;

    function zn() {
      return null === yn && (yn = document.createElement("div"), yn.className = "WasmCameraLayer", yn.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(yn)), yn
    }

    function On() {
      return Fn ??= new Dn.d(new rn.e(zn)), Fn
    }

    function In() {
      var ss;
      null === (ss = Fn) || void 0 === ss || ss.clear(), en(null)
    }

    function en(ss) {
      us.e.get("scriptedCameraFacing") !== ss && us.e.set({
        scriptedCameraFacing: ss
      })
    }
    var Bn = Gs(11990),
      Hn = Gs(11912),
      Tn = Gs(43301),
      hn = Gs(45326),
      Sn = Gs(5624);
    const tn = Object.entries(qs.hc).reduce(((ss, ws) => {
      let [Gs, us] = ws;
      return ss[us] = Gs, ss
    }), []);

    function Rn(ss, ws) {
      var Gs;
      return 0 !== ((null !== (Gs = ss.itemFlags[ws]) && void 0 !== Gs ? Gs : 0) & qs.yc.Stackable)
    }
    const Wn = /^(0|[1-9][0-9]*)$/,
      Vn = {
        displayName: (ss, ws) => (0, ru.displayNameOf)(ws),
        description: (ss, ws) => (0, ru.descriptionOf)(ws),
        type: (ss, ws) => (0, ru.itemTypeOf)(ws),
        clipSize: (ss, ws) => (0, ru.clipSizeOf)(ws),
        armourReduction: (ss, ws) => (0, ru.armourReductionOf)(ws),
        scopeType: (ss, ws) => (0, ru.scopeTypeOf)(ws),
        stackable: Rn,
        harvestType: (ss, ws) => tn[ss.blockHarvestTypes[ws]],
        harvestLevel: (ss, ws) => {
          const Gs = ss.blockHarvestLevels[ws];
          return Gs === qs.Cc ? void 0 : Gs
        },
        harvests: (ss, ws) => {
          var Gs;
          const us = null !== (Gs = ss.itemHarvests[ws]) && void 0 !== Gs ? Gs : 0;
          return 0 !== us ? tn[us] : void 0 === (0, ru.harvestsNullLevelOf)(ws) ? void 0 : null
        },
        level: (ss, ws) => {
          var Gs, us;
          const ns = null !== (Gs = ss.itemLevels[ws]) && void 0 !== Gs ? Gs : qs.Cc;
          return ns !== qs.Cc ? ns : null !== (us = (0, ru.harvestsNullLevelOf)(ws)) && void 0 !== us ? us : void 0
        }
      };

    function Ln(ss, ws, Gs) {
      return vn(new Uint8Array(Math.floor(ss.length / ws)), ss, ws, Gs)
    }

    function pn(ss, ws, Gs) {
      return vn(new Uint16Array(Math.floor(ss.length / ws)), ss, ws, Gs)
    }

    function vn(ss, ws, Gs, us) {
      const ns = new DataView(ws.buffer, ws.byteOffset, ws.byteLength);
      for (let cs = 0; cs < ss.length; cs++) ss[cs] = us(ns, cs * Gs);
      return ss
    }
    class Yn {
      constructor(ss, ws) {
        this.options = ws, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ss => {
          const ws = this.idOf(ss);
          if (void 0 === ws) throw new Error(`No item is named ${ss}, an item's root`);
          return ws
        };
        const Gs = ws => {
            const Gs = ws();
            return new Uint8Array(ss.memory().buffer, ss.scratch(), Gs).slice()
          },
          us = (new TextDecoder).decode(Gs((() => ss.queries.itemNames()))).split("\n"),
          ns = Gs((() => ss.queries.blockProps())),
          cs = Gs((() => ss.queries.itemProps()));
        this.props = {
          blockFlags: Ln(ns, qs.C.BYTES, qs.C.flags),
          blockHarvestTypes: Ln(ns, qs.C.BYTES, qs.C.harvestType),
          blockHarvestLevels: Ln(ns, qs.C.BYTES, qs.C.harvestLevel),
          blockAttachedTops: pn(ns, qs.C.BYTES, qs.C.attachedTop),
          itemFlags: Ln(cs, qs.zc.BYTES, qs.zc.flags),
          itemHarvests: Ln(cs, qs.zc.BYTES, qs.zc.harvests),
          itemLevels: Ln(cs, qs.zc.BYTES, qs.zc.level)
        }, (0, Sn.k)(Object.freeze(us)), (0, hn.g)()
      }
      idOf(ss) {
        if ("number" === typeof ss) return void 0 === (0, Sn.e)(ss) ? void 0 : ss;
        const ws = (0, Sn.c)(ss);
        return void 0 === ws && Wn.test(ss) ? void 0 === (0, Sn.e)(+ss) ? void 0 : +ss : ws
      }
      getMetaInfo(ss) {
        if (!ss || ss === Bn.e) return Bn.h;
        const ws = this.idOf(ss);
        if (void 0 === ws) throw new Error(`Item ${ss} not found in registry`);
        return this.metaOf(ws)
      }
      blockRootId(ss) {
        return 0 !== ss && void 0 !== (0, Sn.e)(ss) ? this.metaOf(ss).rootId : ss
      }
      metaOf(ss) {
        return this.metas[ss] ??= (0, Hn.i)((0, Sn.e)(ss), ss, this.rootIdOf, (0, ru.rootMetaDescOf)(ss))
      }
      getItemId(ss) {
        if (!ss || ss === Bn.e) return 0;
        const ws = this.idOf(ss);
        if (void 0 === ws) throw new Error(`Invalid block name. You sent ${ss}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return ws
      }
      getItemName(ss) {
        if (!ss || ss === Bn.e) return Bn.e;
        const ws = this.idOf(ss);
        if (void 0 === ws) throw new Error(`Item ${ss} not found in registry`);
        return (0, Sn.e)(ws)
      }
      blockNameToBlockId(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ss === Bn.e) return 0;
        let Gs = this.idOf(ss);
        if (void 0 === Gs || !this.isBlockId(Gs)) {
          const ws = ss.indexOf("|"),
            us = ws > 0 ? (0, Sn.c)(ss.slice(0, ws)) : void 0;
          Gs = void 0 !== us && this.isBlockId(us) && (0, ru.rootMetaDescOf)(us) === ss ? us : void 0
        }
        if (void 0 !== Gs) return Gs;
        if (!ws) throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ss) {
        return ss > 0 && ss < this.props.blockFlags.length
      }
      nameOfId(ss) {
        return 0 !== ss && (0, Sn.e)(ss) || Bn.e
      }
      itemType(ss) {
        const ws = ss ? this.idOf(ss) : void 0;
        if (!ws) return null;
        let Gs = this.types.get(ws);
        return void 0 === Gs && (Gs = Object.freeze({
          id: ws,
          name: (0, Sn.e)(ws),
          meta: this.getMetaInfo(ws),
          stackable: Rn(this.props, ws),
          type: (0, ru.itemTypeNameOf)(ws),
          clipSize: (0, ru.clipSizeOf)(ws),
          scopeType: (0, ru.scopeTypeOf)(ws),
          showsAimingUi: (0, ru.showsAimingUi)(ws)
        }), this.types.set(ws, Gs)), Gs
      }
      getItemStat(ss, ws) {
        if (Tn.e.has(ws)) {
          const Gs = "minChargeStateToUse" === ws ? this.getMetaInfo(ss).rootName : this.getItemName(ss),
            us = this.options.get((0, Tn.g)(Gs, ws));
          if (null !== us && void 0 !== us) return us
        }
        return this.defaultStat(ss, ws, this.statOf(ws))
      }
      getDisplayName(ss) {
        return this.getItemStat(ss, "displayName")
      }
      getDefaultItemStat(ss, ws) {
        return this.defaultStat(ss, ws, this.statOf(ws))
      }
      statOf(ss) {
        const ws = Vn[ss];
        return void 0 === ws && function(ss, ws) {
          throw new Error(`ClientApi.${ss} is not available yet in the wasm client (${ws})`)
        }(`getItemStat("${ss}")`, `a table of the stat: the wasm client answers ${Object.keys(Vn).join(", ")}`), ws
      }
      defaultStat(ss, ws, Gs) {
        const us = this.idOf(ss),
          ns = void 0 === us ? void 0 : Gs(this.props, us);
        return null !== ns && void 0 !== ns || "displayName" !== ws ? ns : this.getItemName(ss)
      }
      getClientOption(ss) {
        return this.options.get(ss)
      }
      getGunStats(ss) {
        return this.getClientOption(`${ss}GunStats`)
      }
      watchClientOption(ss, ws) {
        return this.options.subscribe(ss, ws)
      }
      isSolidBlockId(ss) {
        var ws;
        return 0 !== ((null !== (ws = this.props.blockFlags[ss]) && void 0 !== ws ? ws : 0) & qs.z.Solid)
      }
      isStackableId(ss) {
        return Rn(this.props, ss)
      }
      isFluidBlockId(ss) {
        var ws;
        return 0 !== ((null !== (ws = this.props.blockFlags[ss]) && void 0 !== ws ? ws : 0) & qs.z.Fluid)
      }
      canPlaceOverBlockId(ss) {
        var ws;
        return 0 !== ((null !== (ws = this.props.blockFlags[ss]) && void 0 !== ws ? ws : 0) & qs.z.PlaceOver)
      }
      attachedTopOf(ss) {
        var ws;
        return null !== (ws = this.props.blockAttachedTops[ss]) && void 0 !== ws ? ws : 0
      }
      isDroplessBlockId(ss) {
        return (0, ru.dropsNothing)(ss)
      }
    }

    function an(ss, ws) {
      const Gs = new Map;
      return (us, ns) => {
        const cs = ws.idOf(us),
          Es = void 0 === cs ? null : (us => {
            let ns = Gs.get(us);
            if (void 0 === ns) {
              const cs = ss.queries.salvageRecipe(us),
                Es = new DataView(ss.memory().buffer, ss.scratch(), cs),
                Ks = [];
              for (let ss = 0; ss + qs.Wd.BYTES <= cs; ss += qs.Wd.BYTES) Ks.push(Object.freeze({
                item: ws.nameOfId(qs.Wd.item(Es, ss)),
                amt: qs.Wd.amount(Es, ss)
              }));
              ns = 0 === Ks.length ? null : Object.freeze(Ks), Gs.set(us, ns)
            }
            return ns
          })(cs);
        if (null === Es || void 0 === ns) return Es;
        const Ks = ns <= 0 ? 1 : ns;
        return Es.map((ss => {
          let {
            item: ws,
            amt: Gs
          } = ss;
          return {
            item: ws,
            amt: Gs * Ks
          }
        }))
      }
    }
    var fn = Gs(39904),
      Nn = Gs(37283),
      Xn = Gs(37492),
      An = Gs(11531),
      dn = Gs(40385),
      sc = Gs(44022),
      wc = Gs(54988);
    const Gc = -1,
      uc = new Uint8Array(0),
      nc = new TextEncoder;

    function cc(ss) {
      if (null === ss) return null;
      const ws = nc.encode(ss);
      return ws.byteLength < Ps.Pc ? ws : ws.subarray(0, Ps.Pc - 1)
    }
    class Ec {
      constructor(ss) {
        this.deps = ss, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Gc, this.keyframesSettled = !1, this.reloadFrom = Gc
      }
      reloadKeyframes() {
        var ss, ws;
        this.keyframesVersion = Gc, this.reloadFrom = null !== (ss = null === (ws = this.view()) || void 0 === ws ? void 0 : ws.version) && void 0 !== ss ? ss : Gc
      }
      setPlayback(ss) {
        const ws = 1 === this.deps.core.pKs(ss);
        return ws && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Gc, this.reloadFrom = Gc), ws
      }
      async open(ss, ws) {
        const Gs = await this.deps.replay.open(ss, ws);
        return "opening" === Gs && (this.reloadKeyframes(), this.deps.recorder.prefetch()), Gs
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ss)), ws)
      }
      setSpeed(ss) {
        this.deps.replay.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.replay.setCameraMode(wc.c.indexOf(ss))
      }
      view() {
        var ss;
        const ws = qs.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === ws) return this.lastView = null, null;
        const Gs = new DataView(this.deps.buffer(), ws, qs.Pd.BYTES),
          us = qs.Pd.version(Gs, 0),
          ns = this.lastView;
        if (null !== ns && ns.version === us) return ns;
        const cs = qs.Pd.markIn(Gs, 0),
          Es = {
            version: us,
            state: qs.Pd.state(Gs, 0),
            cameraMode: null !== (ss = wc.c[qs.Pd.cameraMode(Gs, 0)]) && void 0 !== ss ? ss : "recording",
            vo: qs.Pd.vo(Gs, 0),
            totalTicks: qs.Pd.totalTicks(Gs, 0),
            speed: qs.Pd.speed(Gs, 0),
            mark: cs === qs.Ld ? null : {
              inTick: cs,
              outTick: qs.Pd.markOut(Gs, 0)
            },
            editVersion: qs.Pd.editVersion(Gs, 0)
          };
        return this.lastView = Es, Es
      }
      keyframes() {
        const ss = this.view();
        if (null === ss) return [];
        ss.version !== this.reloadFrom && (this.reloadFrom = Gc);
        const ws = this.reloadFrom === Gc && ss.state !== Ps.td.Cropping && ss.state !== Ps.td.None,
          Gs = ws ? ss.editVersion : ss.version;
        if (Gs === this.keyframesVersion && ws === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: us
        } = this.deps, ns = us.DKs(), cs = us.gk(), Es = [];
        if (0 !== cs && ns > 0) {
          const ss = new DataView(this.deps.buffer(), cs, ns * Ps.Fc);
          for (let ws = 0; ws < ns; ws++) {
            const Gs = ws * Ps.Fc,
              us = ws => ss.getFloat64(Gs + ws, !0);
            Es.push({
              vo: ss.getUint32(Gs + Ps.Oc, !0),
              position: [us(Ps.Lc), us(Ps.Lc + 8), us(Ps.Lc + 16)],
              direction: [us(Ps.Hc), us(Ps.Hc + 8), us(Ps.Hc + 16)],
              easing: [us(Ps.Jc), us(Ps.Jc + 8), us(Ps.Jc + 16), us(Ps.Jc + 24)]
            })
          }
        }
        return this.keyframesVersion = Gs, this.keyframesSettled = ws, this.lastKeyframes = Es, Es
      }
      addKeyframe() {
        const ss = this.deps.apiView(),
          ws = [qs.v.eye(ss, 0, 0), qs.v.eye(ss, 0, 1), qs.v.eye(ss, 0, 2)];
        return this.deps.replay.addKeyframe(ws, function(ss, ws) {
          const Gs = Math.cos(ws);
          return [Gs * Math.sin(ss), -Math.sin(ws), Gs * Math.cos(ss)]
        }(qs.v.heading(ss, 0), qs.v.pitch(ss, 0)))
      }
      setKeyframe(ss) {
        return this.deps.replay.setKeyframe(ss.vo, Float64Array.from([...ss.position, ...ss.direction, ...ss.easing]))
      }
      moveKeyframe(ss, ws) {
        return this.deps.replay.moveKeyframe(ss, ws)
      }
      deleteKeyframes(ss, ws) {
        return this.deps.replay.deleteKeyframes(ss, ws)
      }
      setMark(ss) {
        var ws, Gs;
        return this.deps.replay.setMark(null !== (ws = null === ss || void 0 === ss ? void 0 : ss.inTick) && void 0 !== ws ? ws : -1, null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.outTick) && void 0 !== Gs ? Gs : -1)
      }
      crop(ss, ws) {
        const Gs = this.deps.replay.crop(ss, ws);
        return Gs && this.reloadKeyframes(), Gs
      }
      save(ss) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ss)
      }
      recorderControl(ss) {
        this.deps.recorder.control(ss)
      }
      recorderPrefs(ss, ws) {
        this.deps.recorder.prefs(ss, ws)
      }
      recorderOption(ss, ws) {
        const Gs = this.deps.cmd();
        return null !== Gs && (0, qs.Df)(Gs, 0, ss, null === ws ? uc : nc.encode(ws))
      }
      recordFlyingText(ss, ws, Gs, us) {
        const ns = this.deps.cmd(),
          cs = Math.max(0, Math.min(4294967295, Math.round(us)));
        return null !== ns && (0, qs.xf)(ns, 0, ws, Gs, cs, nc.encode(ss))
      }
      recordPlayerKilled(ss, ws, Gs, us) {
        const ns = this.deps.cmd();
        return null !== ns && (0, qs.Gf)(ns, 0, ss, ws, Math.max(0, Gs), nc.encode(us))
      }
      recordKillfeed(ss, ws, Gs) {
        var us, ns;
        const cs = this.deps.cmd(),
          Es = function(ss) {
            const ws = ss.reduce(((ss, ws) => {
                var Gs;
                return ss + xu.xb + (null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.byteLength) && void 0 !== Gs ? Gs : 0)
              }), 0),
              Gs = new Uint8Array(ws),
              us = new DataView(Gs.buffer);
            let ns = 0;
            for (const Es of ss) {
              var cs;
              us.setUint16(ns, null !== (cs = null === Es || void 0 === Es ? void 0 : Es.byteLength) && void 0 !== cs ? cs : Ps.Pc, !0), ns += xu.xb, null !== Es && (Gs.set(Es, ns), ns += Es.byteLength)
            }
            return Gs
          }([cc(ss.name), cc(ss.colour), cc(ws.name), cc(ws.colour), cc(Gs)]);
        return null !== cs && (0, qs.Af)(cs, 0, null !== (us = ss.id) && void 0 !== us ? us : qs.Pc, null !== (ns = ws.id) && void 0 !== ns ? ns : qs.Pc, Es)
      }
      recorderSession(ss, ws) {
        this.deps.recorder.session({
          session: ws,
          lobbyType: ss.lobbyType,
          game: ss.gameNameWithVariation,
          lobby: ss.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.CKs()
      }
      filePartDone(ss, ws) {
        this.deps.recorder.filePartDone(ss, ws)
      }
      fileDone(ss) {
        this.deps.recorder.fileDone(ss)
      }
    }
    const Jc = -2147483648;
    class Kc {
      constructor(ss) {
        var ws;
        this.deps = ss, this.state = gu.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ws = ss.now) && void 0 !== ws ? ws : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ss, ws, Gs;
        return null === (ss = null === (ws = (Gs = this.deps).live) || void 0 === ws ? void 0 : ws.call(Gs)) || void 0 === ss || ss
      }
      activated(ss) {
        var ws, Gs;
        this.live && (this.viewerShown(!0 === (null === (ws = (Gs = this.deps).viewerOpen) || void 0 === ws ? void 0 : ws.call(Gs))), this.deps.client.recorderSession(ss, (0, wc.d)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ss, ws;
        this.live && (this.state.recording || !0 !== (null === (ss = (ws = this.deps).viewerOpen) || void 0 === ss ? void 0 : ss.call(ws))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Ps.bd.ToggleRecording)) : this.deps.notify(An.e.appCantSave) : this.deps.notify(An.e.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Ps.bd.SaveClip) : this.deps.notify(An.e.appCantSave) : this.deps.notify(An.e.clippingNotOn)
      }
      viewerShown(ss) {
        this.live && this.deps.client.recorderControl(ss ? Ps.bd.ViewerOpened : Ps.bd.ViewerClosed)
      }
      setPrefs(ss, ws) {
        if (this.live) {
          const Gs = ss && this.deps.canDownload();
          Gs && this.releaseOptions(), this.deps.client.recorderPrefs(Gs, ws)
        }
      }
      setAllOptions(ss) {
        var ws;
        this.live && (null === (ws = this.heldOptions) || void 0 === ws || ws.clear(), ss.forEach(((ss, ws) => {
          this.sendOption(ws, ss)
        })))
      }
      setOption(ss, ws) {
        this.live && (this.heldOptions ? this.heldOptions.set(ss, ws) : this.sendOption(ss, ws))
      }
      releaseOptions() {
        const ss = this.heldOptions;
        if (ss) {
          this.heldOptions = null;
          for (const [ws, Gs] of ss) this.sendOption(ws, Gs)
        }
      }
      sendOption(ss, ws) {
        var Gs;
        this.deps.client.recorderOption(ss, void 0 === ws || null === ws ? null : null !== (Gs = JSON.stringify(ws)) && void 0 !== Gs ? Gs : null)
      }
      recordFlyingText(ss, ws, Gs, us) {
        this.live && this.deps.client.recordFlyingText(ss, ws, Gs, us)
      }
      recordPlayerKilled(ss, ws, Gs, us) {
        this.live && this.deps.client.recordPlayerKilled(ss, ws, Gs, us)
      }
      recordKillfeed(ss, ws, Gs) {
        this.live && this.deps.client.recordKillfeed(ss, ws, Gs)
      }
      vo() {
        let ss = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ss = {
            ...ss,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const ws = Math.floor((this.now() - this.recordingSince) / 1e3);
          ws !== ss.seconds && (ss = {
            ...ss,
            seconds: ws
          })
        }
        this.set(ss)
      }
      onEvent(ss) {
        var ws, Gs;
        const {
          notify: us
        } = this.deps, ns = An.e;
        switch (ss.what) {
          case Ps.$c.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), us(ns.recordingStarted);
            break;
          case Ps.$c.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && us(ns.recordingStopped), this.saveState(Ps.ld.Recording, "saving");
            break;
          case Ps.$c.RecordingDiscarded:
            this.stopRecording(), us(ns.recordingDiscarded);
            break;
          case Ps.$c.RecordingTurnedOff:
            this.stopRecording(), us(ns.recordingTurnedOff);
            break;
          case Ps.$c.LimitReached:
            this.deps.canDownload() && us(ns.limitReached);
            break;
          case Ps.$c.ClipSaved:
            this.saveState(Ps.ld.Clip, "saving");
            break;
          case Ps.$c.ClipEmpty:
            us(ns.clipEmpty);
            break;
          case Ps.$c.ClippingNotOn:
            us(ns.clippingNotOn);
            break;
          case Ps.$c.Disallowed:
            us(ns.disallowed);
            break;
          case Ps.$c.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Ps.$c.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Ps.$c.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Ps.$c.SaveBusy:
            null === (ws = (Gs = this.deps).onSaveState) || void 0 === ws || ws.call(Gs, ss.kind, "busy"), us(ns.saveBusy);
            break;
          case Ps.$c.CloseViewerFirst:
            us(ns.closeViewerFirst)
        }
      }
      fileReady(ss, ws) {
        if (!this.deps.canDownload()) return this.saveState(ss, "failed"), void this.deps.notify(An.e.appCantSave);
        this.deps.download(ws), this.saveState(ss, "done"), this.deps.notify(ss === Ps.ld.Clip ? An.e.clipSaved : An.e.recordingSaved)
      }
      failed(ss) {
        this.saveState(ss, "failed"), this.deps.notify(ss === Ps.ld.Clip ? An.e.clipFailed : An.e.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(gu.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ss, ws) {
        var Gs, us;
        null === (Gs = (us = this.deps).onSaveState) || void 0 === Gs || Gs.call(us, ss, ws)
      }
      set(ss) {
        ss !== this.state && (this.state = ss, this.deps.onState(ss))
      }
    }
    const jc = new TextDecoder;

    function bc(ss, ws, Gs, us) {
      const ns = [];
      for (let cs = 0; cs < us; cs++) {
        if (ws + xu.xb > Gs) return null;
        const us = ss.getUint16(ws, !0);
        if (ws += xu.xb, us !== Ps.Pc) {
          if (ws + us > Gs) return null;
          ns.push(jc.decode(new Uint8Array(ss.buffer, ss.byteOffset + ws, us))), ws += us
        } else ns.push(null)
      }
      return ws === Gs ? ns : null
    }

    function oc(ss, ws) {
      let Gs = new DataView(new ArrayBuffer(0)),
        us = !0;
      const ns = {
        replayFailed: (ws, Gs, us) => {
          ss.replayFailed({
            reason: ws,
            code: Gs,
            version: us
          })
        },
        replayOption: (ws, ns, cs, Es) => {
          const Ks = function(ss, ws, Gs, us) {
            switch (ws) {
              case Ps.pd.Cleared:
                return 0 === us ? null : void 0;
              case Ps.pd.Text:
                return jc.decode(new Uint8Array(ss.buffer, ss.byteOffset + Gs, us));
              case Ps.pd.Int:
                return us === Int32Array.BYTES_PER_ELEMENT ? ss.getInt32(Gs, !0) : void 0;
              case Ps.pd.Double:
                return us === Float64Array.BYTES_PER_ELEMENT ? ss.getFloat64(Gs, !0) : void 0;
              default:
                return
            }
          }(Gs, ns, cs, Es);
          void 0 !== Ks ? ss.replayOption({
            key: ws,
            value: Ks
          }) : us = !1
        },
        replayUiEvent: (ws, ns, cs, Es, Ks, bs) => {
          const os = function(ss, ws, Gs, us, ns, cs, Es) {
            const Ks = cs + Es;
            switch (ws) {
              case Ps.sd.FlyingText: {
                const Es = bc(ss, cs, Ks, 1);
                return null !== Es && null !== Es[0] ? {
                  what: ws,
                  tc: Gs,
                  Sc: us,
                  angle: ns,
                  contentJson: Es[0]
                } : null
              }
              case Ps.sd.PlayerKilled: {
                const us = bc(ss, cs, Ks, 3);
                return us ? {
                  what: ws,
                  killstreak: Gs,
                  dead: us[0],
                  killer: us[1],
                  withItem: us[2]
                } : null
              }
              case Ps.sd.Killfeed: {
                const Gs = bc(ss, cs, Ks, 7);
                return Gs ? {
                  what: ws,
                  killerId: Gs[0],
                  killerName: Gs[1],
                  killerColour: Gs[2],
                  victimId: Gs[3],
                  victimName: Gs[4],
                  victimColour: Gs[5],
                  withItem: Gs[6]
                } : null
              }
              default:
                return null
            }
          }(Gs, ws, ns, cs, Es, Ks, bs);
          null !== os ? ss.replayUiEvent(os) : us = !1
        },
        replayFilePart: (Gs, ns, cs, Es) => {
          const Ks = ws();
          cs + Es > Ks.byteLength ? us = !1 : ss.filePart(Gs, ns, new Uint8Array(Ks, cs, Es).slice())
        },
        replayFileReady: (ws, Gs, us, ns) => {
          ss.fileReady({
            save: ws,
            kind: Gs,
            parts: us,
            bytes: ns
          })
        },
        recorderEvent: (ws, Gs, us) => {
          ss.recorderEvent({
            what: ws,
            kind: Gs,
            save: us
          })
        },
        replayOpened: (ws, us, ns) => {
          ss.replayOpened(jc.decode(new Uint8Array(Gs.buffer, Gs.byteOffset + us, ns)))
        }
      };
      return (ss, ws, cs, Es) => !(ss < Ps.cb.ReplayFailed || ss > Ps.cb.RecorderEvent) && (Gs = ws, us = !0, (0, qs.ne)(ss, ws, cs, Es, ns) && us)
    }

    function Zc(ss) {
      let ws = null;
      const Gs = oc(ss, (() => {
        if (null === ws) throw new Error("a recorder event read outside recorderEventReader's call");
        return ws.buffer
      }));
      return (ss, us) => {
        ws = us;
        try {
          ! function(ss, ws) {
            const Gs = ss.slice(),
              us = new DataView(Gs.buffer);
            for (let ns = 0; ns < Gs.byteLength;) {
              if (ns + Ps._ > Gs.byteLength) throw new Error(`the recorder module's events end mid-head at ${ns}`);
              const ss = us.getUint32(ns, !0),
                cs = 65535 & ss,
                Es = ss >>> 16,
                Ks = ns + Ps._;
              if (Ks + Es > Gs.byteLength || !ws(cs, us, Ks, Es)) throw new Error(`the recorder module wrote a malformed event ${cs} (${Es} bytes) at ${ns}`);
              ns = Ks + (0, Ps.Ge)(Es)
            }
          }(ss, Gs)
        } finally {
          ws = null
        }
      }
    }
    class Uc {
      constructor(ss, ws) {
        this.acks = ss, this.handlers = ws, this.parts = new Map
      }
      onPart(ss, ws, Gs) {
        let us = this.parts.get(ss);
        us || (us = [], this.parts.set(ss, us)), us[ws] = Gs, this.acks.filePartDone(ss, ws)
      }
      onReady(ss) {
        var ws;
        const Gs = null !== (ws = this.parts.get(ss.save)) && void 0 !== ws ? ws : [];
        this.parts.delete(ss.save);
        const us = function(ss, ws, Gs) {
          if (ss.length !== ws) return null;
          let us = 0;
          for (let Es = 0; Es < ws; Es++) {
            if (void 0 === ss[Es]) return null;
            us += ss[Es].byteLength
          }
          if (us !== Gs) return null;
          if (1 === ws) return ss[0];
          const ns = new Uint8Array(Gs);
          let cs = 0;
          for (const Es of ss) ns.set(Es, cs), cs += Es.byteLength;
          return ns
        }(Gs, ss.parts, ss.bytes);
        this.acks.fileDone(ss.save), null === us ? this.handlers.fileIncomplete(ss.save, ss.kind) : this.handlers.fileReady(ss.save, ss.kind, us)
      }
      onDiscarded(ss) {
        this.parts.delete(ss)
      }
    }

    function Pc() {
      return Gs.e(82).then((() => Gs(68191)))
    }
    class xc {
      constructor(ss) {
        var ws;
        this.deps = ss, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: Gs
        } = ss;
        this.recorder = new Kc({
          client: Gs,
          live: () => {
            var ss;
            return !0 !== (null === (ss = this.viewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          viewerOpen: ss.viewerOpen,
          notify: ss.notify,
          download: ws => {
            var Gs;
            null === (Gs = ss.download) || void 0 === Gs || Gs.call(ss, ws)
          },
          canDownload: null !== (ws = ss.canDownload) && void 0 !== ws ? ws : () => !0,
          onState: ss.onRecorderState,
          onSaveState: ss.onSaveState
        }), this.parts = new Uc(Gs, {
          fileReady: (ss, ws, Gs) => {
            var us;
            ws === Ps.ld.Edited ? null === (us = this.viewer) || void 0 === us || us.saveDone(Gs) : this.recorder.fileReady(ws, Gs)
          },
          fileIncomplete: (ss, ws) => {
            this.saveFailed(ws)
          }
        });
        const us = {
          replayFailed: ss => {
            var ws;
            null === (ws = this.viewer) || void 0 === ws || ws.onFailed(ss)
          },
          replayOption: ws => {
            var Gs;
            null === (Gs = ss.onReplayOption) || void 0 === Gs || Gs.call(ss, ws)
          },
          replayUiEvent: ws => {
            var Gs;
            null === (Gs = ss.onReplayUiEvent) || void 0 === Gs || Gs.call(ss, ws)
          },
          filePart: (ss, ws, Gs) => {
            this.parts.onPart(ss, ws, Gs)
          },
          fileReady: ss => {
            this.parts.onReady(ss)
          },
          replayOpened: ws => {
            var Gs;
            null === (Gs = ss.onReplayOpened) || void 0 === Gs || Gs.call(ss, ws)
          },
          recorderEvent: ss => {
            var ws;
            switch (ss.what) {
              case Ps.$c.FileDiscarded:
                this.parts.onDiscarded(ss.save);
                break;
              case Ps.$c.SaveFailed:
                this.saveFailed(ss.kind);
                break;
              case Ps.$c.SaveBusy:
                if (null !== (ws = this.viewer) && void 0 !== ws && ws.savePending) {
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
        this.sink = function(ss, ws) {
          return {
            onReplayEvent: oc(ss, ws)
          }
        }(us, ss.buffer), this.recorderEvents = Zc(us)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ss;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ss = this.deps.loadViewer) && void 0 !== ss ? ss : Pc)().catch((ss => {
          throw this.viewerChunk = null, ss
        })), this.viewerChunk.then((ss => (this.viewer ??= new ss.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ss, ws;
            null === (ss = (ws = this.deps).onViewerChange) || void 0 === ss || ss.call(ws)
          }
        }), this.viewer))))
      }
      activated(ss) {
        this.recorder.activated(ss)
      }
      afterFrame(ss) {
        try {
          ss > 0 && this.recorder.vo()
        } finally {
          var ws;
          null === (ws = this.viewer) || void 0 === ws || ws.afterFrame()
        }
      }
      end() {
        var ss;
        null === (ss = this.viewer) || void 0 === ss || ss.end()
      }
      saveFailed(ss) {
        var ws;
        ss === Ps.ld.Edited ? null === (ws = this.viewer) || void 0 === ws || ws.saveFailed(!1) : this.recorder.failed(ss)
      }
    }
    var qc = Gs(45112),
      kc = Gs(45123),
      Qc = Gs(7083),
      Mc = Gs(45227);
    class lc {
      constructor(ss) {
        this.deps = ss, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ss, ws) {
        if (!this.deps.live() || 0 === ss && 0 === ws) return;
        const Gs = (0, ps.v)(0, performance.now()),
          us = this.deps.dragScale();
        (0, Mc.j)((() => {
          (0, ps.A)(Ps.zb.MouseDown, 0, 0, 0, Gs), (0, ps.A)(Ps.zb.MouseMove, 0, ss * us, ws * us, 0), (0, ps.A)(Ps.zb.MouseUp, 0, 0, 0, Gs)
        }))
      }
      move(ss) {
        var ws, Gs;
        this.analogue[0] = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.x) && void 0 !== ws ? ws : 0, this.analogue[1] = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.y) && void 0 !== Gs ? Gs : 0, this.send()
      }
      holdVertical(ss, ws) {
        const Gs = "freeCamUp" === ss ? qs.Zb.Up : qs.Zb.Down;
        this.keys = ws ? this.keys | Gs : this.keys & ~Gs, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ss = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ss && !(0, qs.Je)(ss, 0, this.analogue, this.keys)
      }
    }
    var Cc = Gs(5909),
      mc = Gs(1155),
      gc = Gs(890),
      rc = Gs(100),
      Dc = Gs(11571),
      yc = Gs(37233),
      Fc = Gs(1124),
      zc = Gs(11426);

    function Oc() {
      const ss = us.e.get("clientEscMenuOptions"),
        ws = (0, mc.I)(ss);
      return {
        mouse: (0, rc.isMobile)() ? ws : ss.mouseSensitivity,
        touch: ws,
        fovPercent: (0, mc.p)(ss)
      }
    }

    function Ic() {
      const ss = (0, Dc.c)(),
        ws = Oc().mouse;
      return ws > 0 ? ss / ws : 1
    }

    function ec(ss) {
      const ws = () => {
        ss.setSoundPrefs(us.e.get("soundVolume"), us.e.get("soundOnFromAd"))
      };
      let Gs = null;
      const ns = () => {
        const {
          showFog: ws,
          enableLighting: ns,
          fogChunkDistance: cs,
          chunkFadeIn: Es
        } = us.e.get("clientEscMenuOptions"), Ks = {
          showFog: ws,
          lighting: ns,
          fogChunks: cs,
          chunkFade: Es,
          cellLight: (0, Cc.k)("cellLight") ? (0, Cc.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        Gs && (0, Ps.ke)(Gs) === (0, Ps.ke)(Ks) && Gs.fogChunks === cs || (Gs = Ks, ss.setEnvPrefs(Gs))
      };
      let cs = null;
      const Ks = () => {
        const ws = function() {
          const ss = us.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: us.e.get("areNametagsHidden"),
            crouchToggle: ss.crouchIsToggle,
            bhopDisabled: ss.disableBunnyHopping,
            disableBobbing: ss.disableBobbing,
            hitFreezeOff: !ss.hitFreeze,
            hitFreezeFull: ss.hitFreezeFull,
            ezTowering: ss.ezTowering ? (0, gc.c)() : null,
            ezBridging: ss.ezBridging,
            showChunkBorders: ss.showChunkBorders,
            touchWalk: !(0, zc.g)(),
            edgeGuard: ss.touchEdgeGuard,
            edgeGuardLong: (0, Fc.e)(),
            nametagCutDistance: (0, yc.e)()
          }
        }();
        (0, Os.te)(cs, ws) || (cs = ws, ss.setUiPrefs(ws))
      };
      let bs = null;
      const os = () => {
        const ws = Oc();
        (0, Os.te)(bs, ws) || (bs = ws, ss.setLookPrefs(ws))
      };
      ws(), ns(), Ks(), os();
      const Zs = [(0, Es.n)("appManagerUpdated|soundVolume", ws), (0, Es.n)("appManagerUpdated|soundOnFromAd", ws), (0, Es.n)("appManagerUpdated|clientEscMenuOptions", (() => {
        ns(), Ks(), os()
      })), (0, Es.n)(zc.d, Ks), (0, Es.n)("appManagerUpdated|enabledDebugFeatures", ns), (0, Es.n)("appManagerUpdated|areNametagsHidden", Ks), (0, Es.n)("appManagerUpdated|showDistantNametags", Ks), (0, mc.K)(os)];
      return () => {
        for (const ss of Zs) ss()
      }
    }
    var Bc = Gs(45201),
      Hc = Gs(45210);
    var Tc = (0, Hc.c)("lend"),
      hc = (0, Hc.c)("starting"),
      Sc = (0, Hc.c)("generation"),
      tc = (0, Hc.c)("end");
    class Rc {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, tc, {
          value: Wc
        }), Object.defineProperty(this, Tc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Sc, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, Bc.d)(this, Tc)[Tc] || (0, Bc.d)(this, hc)[hc]
      }
      async start(ss) {
        if (this.active) return "busy";
        const ws = (0, Bc.d)(this, Sc)[Sc];
        (0, Bc.d)(this, hc)[hc] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, Bc.d)(this, hc)[hc] = !1
        }
        if (ws !== (0, Bc.d)(this, Sc)[Sc]) return "refused";
        const Gs = this.deps.beginSave();
        if (!Gs) return "refused";
        const us = Number(BigInt.asUintN(32, ss)),
          ns = Number(BigInt.asUintN(32, ss >> 32n));
        let cs = "refused";
        return this.deps.recorderCall(((ss, ws) => {
          const Es = Gs.editState,
            Ks = ss.stage(Es.length);
          0 !== Ks ? (new Uint8Array(ws.buffer, Ks, Es.length).set(Es), ss.Ijs(Gs.headLen, us, ns) && (cs = "sealing")) : cs = "tooLarge"
        }), !0), "sealing" !== cs ? (Gs.end(), cs) : ((0, Bc.d)(this, Tc)[Tc] = Gs, "sealing")
      }
      beforeRecorderStep() {
        const ss = (0, Bc.d)(this, Tc)[Tc];
        if (!ss) return null;
        let ws = -1,
          Gs = 0;
        if (!this.deps.recorderCall((ss => {
            ws = ss.ejs(), ws > 0 && (Gs = ss.Bjs())
          }))) return (0, Bc.d)(this, tc)[tc](ss, "stopped");
        if (ws < 0) return (0, Bc.d)(this, tc)[tc](ss, "read");
        if (0 === ws) return null;
        const us = ss.head(Gs, ws);
        let ns = !1;
        if (us && this.deps.recorderCall(((ss, Gs) => {
            const cs = ss.stage(ws);
            0 !== cs && (new Uint8Array(Gs.buffer, cs, ws).set(us), ns = !0)
          }), !0), ns) return null;
        const cs = ss.givenUp();
        this.deps.recorderCall((ss => {
          ss.Hjs()
        }));
        const Es = (0, Bc.d)(this, tc)[tc](ss, cs ? "givenUp" : "stopped");
        return cs && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Es
      }
      stop() {
        (0, Bc.d)(this, Sc)[Sc]++;
        const ss = (0, Bc.d)(this, Tc)[Tc];
        ss && (this.deps.recorderCall((ss => {
          ss.Hjs()
        })), (0, Bc.d)(this, tc)[tc](ss, "stopped"))
      }
    }

    function Wc(ss, ws) {
      return (0, Bc.d)(this, Tc)[Tc] = null, ss.end(), ws
    }

    function Vc(ss, ws) {
      const Gs = new Uint8Array(4),
        us = new DataView(Gs.buffer);
      return us.setUint8(0, ss ? 1 : 0), us.setUint16(2, Math.max(0, Math.min(65535, Math.round(ws))), !0), Gs
    }

    function Lc(ss, ws) {
      return ss > function(ss) {
        return 16777216 + 314572.8 * Math.max(0, ss)
      }(ws) + 33554432
    }
    let pc = null;

    function vc(ss) {
      return pc ??= async function(ss) {
        const ws = ss.loadInFlight();
        ws && await ws.catch((() => {}));
        if (ss.trapped()) return "trapped";
        if (ss.busy() || !Lc(ss.memoryBytes(), ss.clipSeconds())) return "Uo";
        ss.unload();
        let Gs = !1;
        try {
          Gs = await ss.load()
        } catch {
          Gs = !1
        }
        if (!Gs) return ss.trapped() ? "trapped" : ss.SP() ? "SP" : "failed";
        return "recycled"
      }(ss).finally((() => {
        pc = null
      })), pc
    }
    const Yc = "Replay recording couldn't load, so try again.",
      ac = "Replay recording stopped working, so reload the page to record replays again.",
      fc = new Set([Ps.bd.ToggleRecording, Ps.bd.SaveClip]);
    var Nc = (0, Hc.c)("bindings"),
      Xc = (0, Hc.c)("module"),
      Ac = (0, Hc.c)("memory"),
      dc = (0, Hc.c)("trapped"),
      ic = (0, Hc.c)("SP"),
      sE = (0, Hc.c)("recycleDue"),
      wE = (0, Hc.c)("loading"),
      GE = (0, Hc.c)("generation"),
      uE = (0, Hc.c)("viewDrawn"),
      nE = (0, Hc.c)("clip"),
      cE = (0, Hc.c)("session"),
      EE = (0, Hc.c)("control"),
      JE = (0, Hc.c)("deferred"),
      KE = (0, Hc.c)("coreU8"),
      jE = (0, Hc.c)("coreU32"),
      bE = (0, Hc.c)("moduleU8"),
      oE = (0, Hc.c)("edited"),
      ZE = (0, Hc.c)("sendSession"),
      UE = (0, Hc.c)("checkNotInEvents"),
      PE = (0, Hc.c)("clipping"),
      xE = (0, Hc.c)("busy"),
      qE = (0, Hc.c)("use"),
      kE = (0, Hc.c)("ensureLoaded"),
      QE = (0, Hc.c)("loadOnce"),
      ME = (0, Hc.c)("recycleAfterStep"),
      lE = (0, Hc.c)("settleRecycle"),
      CE = (0, Hc.c)("load"),
      mE = (0, Hc.c)("attach"),
      gE = (0, Hc.c)("resendHeld"),
      rE = (0, Hc.c)("recycle"),
      DE = (0, Hc.c)("send"),
      yE = (0, Hc.c)("unload"),
      FE = (0, Hc.c)("dropModule"),
      zE = (0, Hc.c)("coreBytes"),
      OE = (0, Hc.c)("coreWords"),
      IE = (0, Hc.c)("moduleBytes"),
      eE = (0, Hc.c)("loadFailed"),
      BE = (0, Hc.c)("call"),
      HE = (0, Hc.c)("guard"),
      TE = (0, Hc.c)("trapOn");
    class hE {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, TE, {
          value: EJ
        }), Object.defineProperty(this, HE, {
          value: cJ
        }), Object.defineProperty(this, BE, {
          value: nJ
        }), Object.defineProperty(this, eE, {
          value: uJ
        }), Object.defineProperty(this, IE, {
          value: GJ
        }), Object.defineProperty(this, OE, {
          value: wJ
        }), Object.defineProperty(this, zE, {
          value: sJ
        }), Object.defineProperty(this, FE, {
          value: iE
        }), Object.defineProperty(this, yE, {
          value: dE
        }), Object.defineProperty(this, DE, {
          value: AE
        }), Object.defineProperty(this, rE, {
          value: XE
        }), Object.defineProperty(this, gE, {
          value: NE
        }), Object.defineProperty(this, mE, {
          value: fE
        }), Object.defineProperty(this, CE, {
          value: aE
        }), Object.defineProperty(this, lE, {
          value: YE
        }), Object.defineProperty(this, ME, {
          value: vE
        }), Object.defineProperty(this, QE, {
          value: pE
        }), Object.defineProperty(this, kE, {
          value: LE
        }), Object.defineProperty(this, qE, {
          value: VE
        }), Object.defineProperty(this, xE, {
          value: WE
        }), Object.defineProperty(this, PE, {
          value: RE
        }), Object.defineProperty(this, UE, {
          value: tE
        }), Object.defineProperty(this, ZE, {
          value: SE
        }), Object.defineProperty(this, Nc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Xc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ac, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, ic, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, sE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GE, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, uE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, nE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, KE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oE, {
          writable: !0,
          value: void 0
        }), (0, Bc.d)(this, oE)[oE] = new Rc({
          ensureLoaded: () => (0, Bc.d)(this, kE)[kE](),
          recorderCall: (ss, ws) => {
            ws && (0, Bc.d)(this, UE)[UE]("an edited save's stage");
            const Gs = (0, Bc.d)(this, BE)[BE](((ws, Gs) => (ss(ws, Gs), !0)));
            return null !== Gs && void 0 !== Gs && Gs
          },
          beginSave: ss.beginSave,
          givenUp: ss.givenUp
        })
      }
      get active() {
        return null !== (0, Bc.d)(this, Xc)[Xc]
      }
      get trapped() {
        return (0, Bc.d)(this, dc)[dc]
      }
      get loading() {
        return null !== (0, Bc.d)(this, wE)[wE]
      }
      prefetch() {
        (0, Bc.d)(this, ic)[ic] || (0, Bc.d)(this, dc)[dc] || (0, Bc.d)(this, Xc)[Xc] || (0, Bc.d)(this, wE)[wE] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, Bc.d)(this, uE)[uE] = !0, (0, Bc.d)(this, PE)[PE]() && (0, Bc.d)(this, qE)[qE]()
      }
      prefs(ss, ws) {
        (0, Bc.d)(this, nE)[nE] = {
          on: ss,
          seconds: ws
        }, (0, Bc.d)(this, DE)[DE](Ps.Zc.Prefs, Vc(ss, ws)), ss && (0, Bc.d)(this, uE)[uE] && (0, Bc.d)(this, qE)[qE]()
      }
      control(ss) {
        const ws = function(ss) {
          return new Uint8Array([ss, 0, 0, 0])
        }(ss);
        if (fc.has(ss)) {
          if (!(0, Bc.d)(this, dc)[dc]) return (0, Bc.d)(this, Xc)[Xc] ? void(0, Bc.d)(this, DE)[DE](Ps.Zc.Control, ws) : ((0, Bc.d)(this, EE)[EE] = ws, void(0, Bc.d)(this, qE)[qE]());
          this.deps.failed(ac)
        } else(0, Bc.d)(this, ic)[ic] || this.deps.coreCommand(Ps.Zc.Control, ws)
      }
      session(ss) {
        (0, Bc.d)(this, cE)[cE] = ss, (0, Bc.d)(this, ZE)[ZE](ss)
      }
      filePartDone(ss, ws) {
        (0, Bc.d)(this, DE)[DE](Ps.Zc.FilePartDone, function(ss, ws) {
          const Gs = new Uint8Array(8),
            us = new DataView(Gs.buffer);
          return us.setUint32(0, ss, !0), us.setUint32(4, ws, !0), Gs
        }(ss, ws))
      }
      fileDone(ss) {
        return (0, Bc.d)(this, DE)[DE](Ps.Zc.FileDone, function(ss) {
          const ws = new Uint8Array(4);
          return new DataView(ws.buffer).setUint32(0, ss, !0), ws
        }(ss)), (0, Bc.d)(this, ME)[ME]()
      }
      saveEdited(ss) {
        return (0, Bc.d)(this, UE)[UE]("saveEdited"), (0, Bc.d)(this, oE)[oE].start(ss)
      }
      afterFrame() {
        if (!(0, Bc.d)(this, Xc)[Xc]) return;
        "read" === (0, Bc.d)(this, oE)[oE].beforeRecorderStep() && (0, Bc.d)(this, ME)[ME]();
        const ss = (0, Bc.d)(this, sE)[sE];
        (0, Bc.d)(this, sE)[sE] = null;
        const ws = (0, Bc.d)(this, Xc)[Xc],
          Gs = (0, Bc.d)(this, Ac)[Ac];
        if (!ws || !Gs) return void(null === ss || void 0 === ss || ss.resolve((0, Bc.d)(this, dc)[dc] ? "trapped" : "Uo"));
        const {
          core: us
        } = this.deps, ns = us.MKs(2);
        let cs, Es, Ks, bs, os = 0,
          Zs = 0;
        if (0 !== ns) {
          var Us, Ps;
          const ss = (0, Bc.d)(this, OE)[OE]();
          os = null !== (Us = ss[ns >>> 2]) && void 0 !== Us ? Us : 0, Zs = null !== (Ps = ss[1 + (ns >>> 2)]) && void 0 !== Ps ? Ps : 0
        }
        try {
          if (Zs > 0) {
            const ss = ws.feed(Zs);
            0 !== ss && (0, Bc.d)(this, IE)[IE](Gs).set((0, Bc.d)(this, zE)[zE]().subarray(os, os + Zs), ss)
          }
          cs = ws.step(), Es = ws.Sjs(), Ks = ws.Rjs(), bs = ws.Wjs()
        } catch (xs) {
          if (!(0, Bc.d)(this, TE)[TE](xs)) throw null === ss || void 0 === ss || ss.resolve("Uo"), xs;
          return void(null === ss || void 0 === ss || ss.resolve("trapped"))
        }
        if (cs > 0) {
          const ss = us.kKs(2, cs);
          0 !== ss && (0, Bc.d)(this, zE)[zE]().set((0, Bc.d)(this, IE)[IE](Gs).subarray(Es, Es + cs), ss)
        }
        if (Ks > 0) {
          (0, Bc.d)(this, JE)[JE] = [];
          try {
            this.deps.events(new Uint8Array(Gs.buffer, bs, Ks), Gs)
          } catch (xs) {
            throw null === ss || void 0 === ss || ss.resolve("Uo"), xs
          } finally {
            const ss = (0, Bc.d)(this, JE)[JE];
            (0, Bc.d)(this, JE)[JE] = null;
            for (const [ws, Gs] of ss)(0, Bc.d)(this, DE)[DE](ws, Gs)
          }
        }
        if (!(0, Bc.d)(this, PE)[PE]() && !(0, Bc.d)(this, xE)[xE]()) return (0, Bc.d)(this, yE)[yE](), void(null === ss || void 0 === ss || ss.resolve("Uo"));
        null === ss || void 0 === ss || ss.resolve((0, Bc.d)(this, rE)[rE]())
      }
      dispose() {
        (0, Bc.d)(this, ic)[ic] = !0, (0, Bc.d)(this, yE)[yE]()
      }
    }

    function SE(ss) {
      (0, Bc.d)(this, DE)[DE](Ps.Zc.Session, function(ss) {
        const ws = new TextEncoder,
          Gs = ws.encode(ss.game).subarray(0, 65535),
          us = ws.encode(ss.lobby).subarray(0, 65535),
          ns = new Uint8Array(22 + Gs.length + 2 + us.length),
          cs = new DataView(ns.buffer);
        cs.setFloat64(0, ss.unixMs, !0), cs.setBigUint64(8, BigInt.asUintN(64, ss.session), !0), cs.setUint8(16, ss.lobbyType);
        let Es = 20;
        for (const Ks of [Gs, us]) cs.setUint16(Es, Ks.length, !0), ns.set(Ks, Es + 2), Es += 2 + Ks.length;
        return ns
      }({
        ...ss,
        unixMs: this.deps.unixNow()
      }))
    }

    function tE(ss) {
      false
    }

    function RE() {
      var ss, ws;
      return null !== (ss = null === (ws = (0, Bc.d)(this, nE)[nE]) || void 0 === ws ? void 0 : ws.on) && void 0 !== ss && ss
    }

    function WE() {
      const ss = (0, Bc.d)(this, Xc)[Xc];
      let ws = !0;
      if (ss) try {
        ws = ss.busy()
      } catch (Gs) {
        if (!(0, Bc.d)(this, TE)[TE](Gs)) throw Gs
      }
      return ws || (0, Bc.d)(this, oE)[oE].active
    }
    async function VE() {
      !(0, Bc.d)(this, ic)[ic] && this.deps.allowed() ? await (0, Bc.d)(this, kE)[kE]() : (0, Bc.d)(this, EE)[EE] = null
    }

    function LE() {
      return (0, Bc.d)(this, dc)[dc] || (0, Bc.d)(this, ic)[ic] ? Promise.resolve(!1) : (0, Bc.d)(this, Xc)[Xc] ? Promise.resolve(!0) : ((0, Bc.d)(this, wE)[wE] ??= (0, Bc.d)(this, QE)[QE](), (0, Bc.d)(this, wE)[wE])
    }
    async function pE() {
      let ss = !1;
      try {
        return ss = await (0, Bc.d)(this, CE)[CE](), ss
      } finally {
        ss || ((0, Bc.d)(this, EE)[EE] = null), (0, Bc.d)(this, wE)[wE] = null
      }
    }

    function vE() {
      if (!(0, Bc.d)(this, Xc)[Xc]) return Promise.resolve((0, Bc.d)(this, dc)[dc] ? "trapped" : "Uo");
      if (!(0, Bc.d)(this, sE)[sE]) {
        let ss = () => {};
        const ws = new Promise((ws => {
          ss = ws
        }));
        (0, Bc.d)(this, sE)[sE] = {
          promise: ws,
          resolve: ss
        }
      }
      return (0, Bc.d)(this, sE)[sE].promise
    }

    function YE(ss) {
      const ws = (0, Bc.d)(this, sE)[sE];
      (0, Bc.d)(this, sE)[sE] = null, null === ws || void 0 === ws || ws.resolve(ss)
    }
    async function aE() {
      let ss = (0, Bc.d)(this, Nc)[Nc];
      if (!ss) {
        const ws = (0, Bc.d)(this, GE)[GE];
        try {
          ss = await this.deps.load()
        } catch (Gs) {
          return ws === (0, Bc.d)(this, GE)[GE] && await (0, Bc.d)(this, eE)[eE](Gs), !1
        }
        if (ws !== (0, Bc.d)(this, GE)[GE]) return this.deps.unload(), !1;
        const us = ss,
          ns = (0, Bc.d)(this, HE)[HE]((() => us.yKs()));
        if (void 0 === ns) return !1;
        const cs = this.deps.core.FKs();
        if (ns !== cs) return await (0, Bc.d)(this, eE)[eE](new Error(`recorder port version ${ns}, the core's ${cs}`)), !1;
        (0, Bc.d)(this, Nc)[Nc] = ss
      }
      const ws = ss;
      try {
        if (!(0, Bc.d)(this, HE)[HE]((() => ((0, Bc.d)(this, Xc)[Xc] = new ws.Vjs, (0, Bc.d)(this, Ac)[Ac] = ws.Tjs(), !0)))) return !1;
        (0, Bc.d)(this, gE)[gE]();
        const ss = (0, Bc.d)(this, EE)[EE];
        return (0, Bc.d)(this, EE)[EE] = null, ss && (0, Bc.d)(this, DE)[DE](Ps.Zc.Control, ss), (0, Bc.d)(this, mE)[mE]()
      } catch (Gs) {
        return (0, Bc.d)(this, yE)[yE](), await (0, Bc.d)(this, eE)[eE](Gs), !1
      }
    }

    function fE() {
      return this.deps.core.QKs(0), 1 === this.deps.core.QKs(1) || ((0, Bc.d)(this, yE)[yE](), this.deps.failed(Yc), !1)
    }

    function NE() {
      (0, Bc.d)(this, nE)[nE] && (0, Bc.d)(this, DE)[DE](Ps.Zc.Prefs, Vc((0, Bc.d)(this, nE)[nE].on, (0, Bc.d)(this, nE)[nE].seconds)), (0, Bc.d)(this, cE)[cE] && (0, Bc.d)(this, ZE)[ZE]((0, Bc.d)(this, cE)[cE])
    }

    function XE() {
      return vc({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ss, ws;
          return null !== (ss = null === (ws = (0, Bc.d)(this, nE)[nE]) || void 0 === ws ? void 0 : ws.seconds) && void 0 !== ss ? ss : 0
        },
        trapped: () => (0, Bc.d)(this, dc)[dc],
        busy: () => (0, Bc.d)(this, xE)[xE](),
        loadInFlight: () => (0, Bc.d)(this, wE)[wE],
        SP: () => (0, Bc.d)(this, ic)[ic],
        unload: () => {
          (0, Bc.d)(this, yE)[yE]()
        },
        load: () => (0, Bc.d)(this, kE)[kE]()
      })
    }

    function AE(ss, ws) {
      (0, Bc.d)(this, JE)[JE] ? (0, Bc.d)(this, JE)[JE].push([ss, ws]): (0, Bc.d)(this, BE)[BE](((Gs, us) => {
        const ns = Gs.hjs(ws.length);
        0 !== ns && (new Uint8Array(us.buffer, ns, ws.length).set(ws), Gs.command(ss, ws.length))
      }))
    }

    function dE() {
      (0, Bc.d)(this, GE)[GE]++, (0, Bc.d)(this, lE)[lE]("Uo"), (0, Bc.d)(this, oE)[oE].stop(), this.deps.core.QKs(0), (0, Bc.d)(this, FE)[FE](), (0, Bc.d)(this, dc)[dc] || ((0, Bc.d)(this, Nc)[Nc] = null, this.deps.unload())
    }

    function iE() {
      (0, Bc.d)(this, BE)[BE]((ss => {
        ss.free()
      })), (0, Bc.d)(this, Xc)[Xc] = null, (0, Bc.d)(this, Ac)[Ac] = null, (0, Bc.d)(this, bE)[bE] = null
    }

    function sJ() {
      var ss;
      const ws = this.deps.coreBuffer();
      return (null === (ss = (0, Bc.d)(this, KE)[KE]) || void 0 === ss ? void 0 : ss.buffer) !== ws && ((0, Bc.d)(this, KE)[KE] = new Uint8Array(ws)), (0, Bc.d)(this, KE)[KE]
    }

    function wJ() {
      var ss;
      const ws = this.deps.coreBuffer();
      return (null === (ss = (0, Bc.d)(this, jE)[jE]) || void 0 === ss ? void 0 : ss.buffer) !== ws && ((0, Bc.d)(this, jE)[jE] = new Uint32Array(ws, 0, ws.byteLength >>> 2)), (0, Bc.d)(this, jE)[jE]
    }

    function GJ(ss) {
      var ws;
      const Gs = ss.buffer;
      return (null === (ws = (0, Bc.d)(this, bE)[bE]) || void 0 === ws ? void 0 : ws.buffer) !== Gs && ((0, Bc.d)(this, bE)[bE] = new Uint8Array(Gs)), (0, Bc.d)(this, bE)[bE]
    }
    async function uJ(ss) {
      await this.deps.staleOr(ss, (() => {
        this.deps.failed(Yc)
      }))
    }

    function nJ(ss) {
      const ws = (0, Bc.d)(this, Xc)[Xc],
        Gs = (0, Bc.d)(this, Ac)[Ac];
      if (ws && Gs) return (0, Bc.d)(this, HE)[HE]((() => ss(ws, Gs)))
    }

    function cJ(ss) {
      if (!(0, Bc.d)(this, dc)[dc]) try {
        return ss()
      } catch (ws) {
        if (!(0, Bc.d)(this, TE)[TE](ws)) throw ws;
        return
      }
    }

    function EJ(ss) {
      return ss instanceof WebAssembly.RuntimeError && ((0, Bc.d)(this, dc)[dc] = !0, (0, Bc.d)(this, Xc)[Xc] = null, (0, Bc.d)(this, Ac)[Ac] = null, (0, Bc.d)(this, bE)[bE] = null, (0, Bc.d)(this, Nc)[Nc] = null, (0, Bc.d)(this, EE)[EE] = null, (0, Bc.d)(this, lE)[lE]("trapped"), this.deps.core.QKs(0), (0, Bc.d)(this, oE)[oE].stop(), this.deps.crash(this.deps.markTrapped(ss)), this.deps.failed(ac), !0)
    }
    var JJ = Gs(42704);
    const KJ = new Map([
      ["skyblock", () => Gs.e(66).then((() => Gs(42695)))]
    ]);

    function jJ(ss) {
      const ws = KJ.get(ss);
      return ws ? ws().then((() => {
        const ws = (0, JJ.b)(ss);
        if (!ws) throw new Error(`${ss}'s replay hook module registered no hook`);
        return ws
      })) : null
    }
    class bJ {
      constructor(ss) {
        this.deps = ss, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ss) {
        if (this.pending.clear(), ss === this.game && null !== this.hook) return void(this.all = !0);
        const ws = ++this.generation;
        this.game = ss, this.hook = null, this.all = !1;
        const Gs = this.deps.loadHook(ss);
        null === Gs || void 0 === Gs || Gs.then((ss => {
          ws === this.generation && (this.hook = ss, this.all = !0)
        }), (ss => {
          ws === this.generation && this.deps.onError(ss)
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
          hook: ws
        } = this;
        if (null === ws || !ss || !this.all && 0 === this.pending.size) return;
        const Gs = this.deps.cmd();
        if (null === Gs) return;
        const {
          api: us
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ss,
            count: ws
          } = Ju(us, this.ids);
          this.ids = ss;
          for (let Gs = 0; Gs < ws; Gs++) this.pending.set(ss[Gs], !0)
        }
        const ns = this.ids = Ku(this.ids, this.pending.size);
        let cs = 0;
        for (const os of this.pending.keys()) ns[cs++] = os;
        const Es = [],
          Ks = ju(us, ns, cs, ((ss, ws) => {
            null !== ws && Es.push({
              serverId: ss,
              info: ws,
              spawned: !0 === this.pending.get(ss)
            })
          }));
        if (Ks) {
          this.pending.clear();
          for (const {
              serverId: ss,
              info: us,
              spawned: ns
            }
            of Es) try {
            ws(us, {
              setFacingTolerance: ws => {
                null === ws && ns || OG(Gs, ss, ws) || this.pending.set(ss, ns)
              }
            })
          } catch (bs) {
            this.deps.onError(bs)
          }
        }
      }
    }
    var oJ = (0, Hc.c)("bindings"),
      ZJ = (0, Hc.c)("module"),
      UJ = (0, Hc.c)("memory"),
      PJ = (0, Hc.c)("trapped"),
      xJ = (0, Hc.c)("generation"),
      qJ = (0, Hc.c)("loading"),
      kJ = (0, Hc.c)("lend"),
      QJ = (0, Hc.c)("givenUp"),
      MJ = (0, Hc.c)("afterSave"),
      lJ = (0, Hc.c)("opens"),
      CJ = (0, Hc.c)("saveAskedAt"),
      mJ = (0, Hc.c)("unload"),
      gJ = (0, Hc.c)("dropModule"),
      rJ = (0, Hc.c)("loadFailed"),
      DJ = (0, Hc.c)("saveReadsBody"),
      yJ = (0, Hc.c)("command"),
      FJ = (0, Hc.c)("call"),
      zJ = (0, Hc.c)("guard"),
      OJ = (0, Hc.c)("trapOn");
    class IJ {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, OJ, {
          value: RJ
        }), Object.defineProperty(this, zJ, {
          value: tJ
        }), Object.defineProperty(this, FJ, {
          value: SJ
        }), Object.defineProperty(this, yJ, {
          value: hJ
        }), Object.defineProperty(this, DJ, {
          get: TJ,
          set: void 0
        }), Object.defineProperty(this, rJ, {
          value: HJ
        }), Object.defineProperty(this, gJ, {
          value: BJ
        }), Object.defineProperty(this, mJ, {
          value: eJ
        }), Object.defineProperty(this, oJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, ZJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, UJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PJ, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, xJ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, qJ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, QJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MJ, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lJ, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, CJ, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, Bc.d)(this, ZJ)[ZJ] && null === (0, Bc.d)(this, MJ)[MJ]
      }
      async open(ss, ws) {
        if ((0, Bc.d)(this, PJ)[PJ]) return Ps.id.ModuleTrap;
        let Gs = (0, Bc.d)(this, oJ)[oJ];
        if (!Gs) {
          const ss = (0, Bc.d)(this, xJ)[xJ];
          (0, Bc.d)(this, qJ)[qJ]++;
          try {
            Gs = await this.deps.load()
          } catch (ns) {
            return (0, Bc.d)(this, qJ)[qJ]--, ss !== (0, Bc.d)(this, xJ)[xJ] ? "stopped" : (0, Bc.d)(this, rJ)[rJ](ns, ws)
          }
          if ((0, Bc.d)(this, qJ)[qJ]--, ss !== (0, Bc.d)(this, xJ)[xJ]) return (0, Bc.d)(this, oJ)[oJ] || 0 !== (0, Bc.d)(this, qJ)[qJ] || (0, Bc.d)(this, PJ)[PJ] || this.deps.unload(), "stopped";
          if ((0, Bc.d)(this, PJ)[PJ]) return Ps.id.ModuleTrap;
          const us = Gs.yKs(),
            cs = this.deps.core.FKs();
          if (us !== cs) return (0, Bc.d)(this, rJ)[rJ](new Error(`replay port version ${us}, the core's ${cs}`), ws);
          (0, Bc.d)(this, oJ)[oJ] = Gs
        }
        if (!(0, Bc.d)(this, ZJ)[ZJ]) {
          const ss = Gs;
          if (!(0, Bc.d)(this, zJ)[zJ]((() => {
              (0, Bc.d)(this, ZJ)[ZJ] = new ss.Ljs, (0, Bc.d)(this, UJ)[UJ] = ss.pjs()
            }))) return Ps.id.ModuleTrap
        }
        let us = !1;
        return (0, Bc.d)(this, FJ)[FJ](((ws, Gs) => {
          null !== (0, Bc.d)(this, MJ)[MJ] && ws.step(0, 0);
          const ns = ws.stage(ss.length);
          0 !== ns && (new Uint8Array(Gs.buffer, ns, ss.length).set(ss), ws.open(), (0, Bc.d)(this, QJ)[QJ] = (0, Bc.d)(this, kJ)[kJ], (0, Bc.d)(this, MJ)[MJ] = null, (0, Bc.d)(this, lJ)[lJ]++, us = !0)
        })) ? us ? "opening" : Ps.id.TooLarge : Ps.id.ModuleTrap
      }
      beforeFrame(ss) {
        const ws = (0, Bc.d)(this, ZJ)[ZJ],
          Gs = (0, Bc.d)(this, UJ)[UJ];
        if (!ws || !Gs || null !== (0, Bc.d)(this, MJ)[MJ]) return;
        const {
          core: us
        } = this.deps, ns = us.rKs(ss);
        if (ns < 0) return;
        const cs = Math.floor(ns);
        let Es, Ks;
        try {
          Es = ws.step(cs, ns - cs), Ks = ws.Sjs()
        } catch (os) {
          return void(0, Bc.d)(this, OJ)[OJ](os)
        }
        const bs = us.kKs(1, Es);
        if (0 === bs) {
          const ss = (0, Bc.d)(this, FJ)[FJ]((ss => {
            ss.close()
          }));
          if (!ss) return;
          return (0, Bc.d)(this, DJ)[DJ] ? (0, Bc.d)(this, MJ)[MJ] = "drop" : (0, Bc.d)(this, gJ)[gJ](), void us.gKs(Ps.id.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), bs, Es).set(new Uint8Array(Gs.buffer, Ks, Es))
      }
      play() {
        (0, Bc.d)(this, yJ)[yJ]((ss => {
          ss.play()
        }))
      }
      pause() {
        (0, Bc.d)(this, yJ)[yJ]((ss => {
          ss.pause()
        }))
      }
      seek(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, Bc.d)(this, yJ)[yJ]((Gs => {
          Gs.seek(ss, ws)
        }))
      }
      setMark(ss, ws) {
        return (0, Bc.d)(this, yJ)[yJ]((Gs => {
          Gs.vjs(ss, ws)
        }))
      }
      addKeyframe(ss, ws) {
        return (0, Bc.d)(this, yJ)[yJ]((Gs => {
          Gs.Yjs(ss[0], ss[1], ss[2], ws[0], ws[1], ws[2])
        }))
      }
      setKeyframe(ss, ws) {
        return (0, Bc.d)(this, yJ)[yJ]((Gs => {
          Gs.ajs(ss, ws)
        }))
      }
      moveKeyframe(ss, ws) {
        return (0, Bc.d)(this, yJ)[yJ]((Gs => {
          Gs.fjs(ss, ws)
        }))
      }
      deleteKeyframes(ss, ws) {
        return (0, Bc.d)(this, yJ)[yJ]((Gs => {
          Gs.Njs(ss, ws)
        }))
      }
      crop(ss, ws) {
        return null === (0, Bc.d)(this, kJ)[kJ] && (0, Bc.d)(this, yJ)[yJ]((Gs => {
          Gs.crop(ss, ws)
        }))
      }
      beginSave() {
        const ss = (0, Bc.d)(this, CJ)[CJ];
        if ((0, Bc.d)(this, CJ)[CJ] = null, null !== ss && ss !== (0, Bc.d)(this, lJ)[lJ]) return null;
        let ws = 0,
          Gs = null;
        if ((0, Bc.d)(this, FJ)[FJ](((ss, us) => {
            ws = ss.save(), 0 !== ws && (Gs = new Uint8Array(us.buffer, ss.Xjs(), ss.Ajs()).slice())
          })), 0 === ws || !Gs) return null;
        const us = {
          headLen: ws,
          editState: Gs,
          givenUp: () => (0, Bc.d)(this, QJ)[QJ] === us,
          head: (ss, ws) => {
            if ((0, Bc.d)(this, kJ)[kJ] !== us || !(0, Bc.d)(this, DJ)[DJ]) return null;
            let Gs = null;
            return (0, Bc.d)(this, FJ)[FJ](((us, ns) => {
              const cs = us.djs();
              0 !== cs && ss >= 0 && ws >= 0 && ss + ws <= cs && (Gs = new Uint8Array(ns.buffer, us.ijs() + ss, ws))
            })), Gs
          },
          end: () => {
            if ((0, Bc.d)(this, kJ)[kJ] !== us) return;
            (0, Bc.d)(this, kJ)[kJ] = null, (0, Bc.d)(this, QJ)[QJ] = null, (0, Bc.d)(this, FJ)[FJ]((ss => {
              ss.sbs()
            }));
            const ss = (0, Bc.d)(this, MJ)[MJ];
            (0, Bc.d)(this, MJ)[MJ] = null, "unload" === ss ? (0, Bc.d)(this, mJ)[mJ]() : "drop" === ss && (0, Bc.d)(this, gJ)[gJ]()
          }
        };
        return (0, Bc.d)(this, kJ)[kJ] = us, us
      }
      askSave() {
        (0, Bc.d)(this, CJ)[CJ] = (0, Bc.d)(this, lJ)[lJ]
      }
      setSpeed(ss) {
        (0, Bc.d)(this, yJ)[yJ]((ws => {
          ws.wbs(ss)
        }))
      }
      setCameraMode(ss) {
        (0, Bc.d)(this, yJ)[yJ]((ws => {
          ws.Gbs(ss)
        }))
      }
      close() {
        (0, Bc.d)(this, yJ)[yJ]((ss => {
          ss.close()
        }))
      }
      stop() {
        (0, Bc.d)(this, xJ)[xJ]++, (0, Bc.d)(this, DJ)[DJ] && ((0, Bc.d)(this, FJ)[FJ]((ss => {
          ss.close()
        })), (0, Bc.d)(this, ZJ)[ZJ]) ? (0, Bc.d)(this, MJ)[MJ] = "unload" : (0, Bc.d)(this, mJ)[mJ]()
      }
    }

    function eJ() {
      (0, Bc.d)(this, gJ)[gJ](), (0, Bc.d)(this, PJ)[PJ] || ((0, Bc.d)(this, oJ)[oJ] = null, this.deps.unload())
    }

    function BJ() {
      (0, Bc.d)(this, FJ)[FJ]((ss => {
        ss.free()
      })), (0, Bc.d)(this, ZJ)[ZJ] = null, (0, Bc.d)(this, UJ)[UJ] = null
    }
    async function HJ(ss, ws) {
      return await this.deps.staleOr(ss, (() => {}), {
        beforeReload: ws
      }) ? "reloading" : Ps.id.ModuleLoad
    }

    function TJ() {
      return null !== (0, Bc.d)(this, kJ)[kJ] && (0, Bc.d)(this, QJ)[QJ] !== (0, Bc.d)(this, kJ)[kJ]
    }

    function hJ(ss) {
      return null === (0, Bc.d)(this, MJ)[MJ] && (0, Bc.d)(this, FJ)[FJ](ss)
    }

    function SJ(ss) {
      const ws = (0, Bc.d)(this, ZJ)[ZJ],
        Gs = (0, Bc.d)(this, UJ)[UJ];
      return !(!ws || !Gs) && (0, Bc.d)(this, zJ)[zJ]((() => {
        ss(ws, Gs)
      }))
    }

    function tJ(ss) {
      if ((0, Bc.d)(this, PJ)[PJ]) return !1;
      try {
        return ss(), !0
      } catch (ws) {
        return (0, Bc.d)(this, OJ)[OJ](ws), !1
      }
    }

    function RJ(ss) {
      if (!(ss instanceof WebAssembly.RuntimeError)) throw ss;
      (0, Bc.d)(this, PJ)[PJ] = !0, (0, Bc.d)(this, ZJ)[ZJ] = null, (0, Bc.d)(this, UJ)[UJ] = null, (0, Bc.d)(this, oJ)[oJ] = null, this.deps.crash(this.deps.markTrapped(ss)), this.deps.core.gKs(Ps.id.ModuleTrap)
    }
    var WJ = Gs(8700),
      VJ = Gs(45316);
    const LJ = "[bloxd-wasm-client]";
    const pJ = String(Jc);

    function vJ(ss) {
      return null === ss || ss === pJ ? void 0 : ss
    }

    function YJ(ss) {
      var ws, Gs, us, ns, cs, Ks, bs;
      switch (ss.what) {
        case Ps.sd.FlyingText: {
          let ws;
          try {
            ws = JSON.parse(ss.contentJson)
          } catch (os) {
            return void console.warn(`${LJ} a replay's flying text isn't JSON`, os)
          }
          Es.j.bo("forceFlyingMiddleMessage", {
            content: ws,
            Sc: ss.Sc,
            angle: ss.angle,
            tc: ss.tc
          });
          break
        }
        case Ps.sd.PlayerKilled:
          (0, VJ.f)({
            kind: "killed",
            body: {
              deadEId: null !== (ws = vJ(ss.dead)) && void 0 !== ws ? ws : "",
              killerEId: vJ(ss.killer),
              withItem: null !== (Gs = ss.withItem) && void 0 !== Gs ? Gs : "",
              killstreak: ss.killstreak
            }
          });
          break;
        case Ps.sd.Killfeed:
          (0, VJ.f)({
            kind: "custom",
            body: {
              killer: {
                eId: vJ(ss.killerId),
                name: null !== (us = ss.killerName) && void 0 !== us ? us : void 0,
                colour: null !== (ns = ss.killerColour) && void 0 !== ns ? ns : void 0
              },
              victim: {
                eId: vJ(ss.victimId),
                name: null !== (cs = ss.victimName) && void 0 !== cs ? cs : void 0,
                colour: null !== (Ks = ss.victimColour) && void 0 !== Ks ? Ks : void 0
              },
              withItem: null !== (bs = ss.withItem) && void 0 !== bs ? bs : ""
            }
          })
      }
    }
    const aJ = "[bloxd-wasm-client]";

    function fJ(ss) {
      if (void 0 === ss || null === ss || "" === ss) return null;
      const ws = Number(ss);
      return Number.isInteger(ws) && ws > Jc && ws <= 2147483647 ? ws : null
    }

    function NJ(ss) {
      return {
        id: fJ(ss.eId),
        name: "string" === typeof ss.name ? ss.name : null,
        colour: "string" === typeof ss.colour ? ss.colour : null
      }
    }

    function XJ(ss) {
      const ws = (0, kc.o)(xu.cc.PlayerKilled, (ws => {
          var Gs, us;
          const ns = (0, qc.i)(ws);
          if (!(0, qc.c)(ns)) return;
          const {
            deadEId: cs,
            killerEId: Es,
            withItem: Ks,
            killstreak: bs
          } = ns;
          ss.recordPlayerKilled(null !== (Gs = fJ(cs)) && void 0 !== Gs ? Gs : Jc, null !== (us = fJ(Es)) && void 0 !== us ? us : Jc, "number" === typeof bs ? bs : 0, "string" === typeof Ks ? Ks : "")
        })),
        Gs = (0, kc.o)(xu.cc.CustomKillfeed, (ws => {
          const Gs = (0, qc.i)(ws);
          if (!(0, qc.c)(Gs) || !(0, qc.c)(Gs.killer) || !(0, qc.c)(Gs.victim)) return;
          const {
            killer: us,
            victim: ns,
            withItem: cs
          } = Gs;
          ss.recordKillfeed(NJ(us), NJ(ns), "string" === typeof cs ? cs : null)
        }));
      return () => {
        ws(), Gs()
      }
    }

    function AJ(ss) {
      let ws = null;
      const Gs = () => {
        const {
          enableClipping: Gs,
          clipDurationSeconds: ns
        } = us.e.get("clientEscMenuOptions"), cs = `${Gs}:${ns}`;
        cs !== ws && (ws = cs, ss.recorder.setPrefs(Gs, ns))
      };
      return Gs(), (0, Es.n)("appManagerUpdated|clientEscMenuOptions", Gs)
    }
    const dJ = "replayModule",
      iJ = "recorderModule",
      sK = 64 << 20;

    function wK(ss, ws, Gs) {
      return function() {
        return ss.isStopped ? Gs : ws(...arguments)
      }
    }
    const GK = {
      open: () => Promise.reject(new Error(An.e.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function uK() {
      return Gs.e(86).then((() => Gs(68240)))
    }

    function nK(ss) {
      (0, An.j)({
        text: ss,
        type: "Error"
      })
    }
    class cK {
      constructor(ss) {
        this.deps = ss, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: ws,
          api: us,
          core: ns
        } = ss, cs = () => ss.memory().buffer, Es = () => ws.isStopped ? null : ws.rings.cmd, Ks = wK(ws, ((ss, ws) => ns.kKs(ss, ws)), 0), bs = () => ns.FKs();
        let os = null;
        this.replay = new IJ({
          core: {
            rKs: wK(ws, (ss => ns.rKs(ss)), -1),
            kKs: Ks,
            FKs: bs,
            gKs: wK(ws, (ss => {
              ns.gKs(ss)
            }), void 0)
          },
          coreBuffer: cs,
          load: async () => (os = await Gs.e(87).then((() => Gs(68250))), os.loadReplayModule()),
          unload: () => {
            var ss;
            null === (ss = os) || void 0 === ss || ss.unloadReplayModule()
          },
          markTrapped: ss => os ? os.markReplayTrapped(ss) : new Error(String(ss)),
          staleOr: (ws, Gs, us) => ss.staleOr(dJ, ws, Gs, us),
          crash: ws => {
            ss.reportFault(dJ, ws)
          }
        });
        let Zs = null;
        this.recorder = new hE({
          core: {
            QKs: wK(ws, (ss => ns.QKs(ss)), 0),
            MKs: wK(ws, (ss => ns.MKs(ss)), 0),
            kKs: Ks,
            FKs: bs
          },
          coreCommand: (ss, ws) => {
            var Gs, us;
            return null !== (Gs = null === (us = Es()) || void 0 === us ? void 0 : us.writeCmd(ss, 0, ws)) && void 0 !== Gs && Gs
          },
          coreBuffer: cs,
          load: async () => (Zs = await uK(), Zs.loadRecorderModule()),
          prefetch: () => {
            uK().then((ss => ss.prefetchRecorderModule())).catch((ss => {
              console.warn(`${aJ} the recorder module didn't prefetch, so a save loads it:`, ss)
            }))
          },
          unload: () => {
            var ss;
            null === (ss = Zs) || void 0 === ss || ss.unloadRecorderModule()
          },
          markTrapped: ss => Zs ? Zs.markRecorderTrapped(ss) : new Error(String(ss)),
          memoryBytes: () => {
            var ss, ws;
            return null !== (ss = null === (ws = Zs) || void 0 === ws ? void 0 : ws.recorderMemoryBytes()) && void 0 !== ss ? ss : 0
          },
          staleOr: (ws, Gs) => ss.staleOr(iJ, ws, Gs),
          crash: ws => {
            ss.reportFault(iJ, ws)
          },
          allowed: () => !0 === ss.options.get("canRecordReplays"),
          failed: ss => {
            this.runtime.recorder.stopped(), nK(ss)
          },
          events: (ss, ws) => {
            this.runtime.recorderEvents(ss, ws)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: nK,
          unixNow: () => Date.now()
        });
        const Us = new Ec({
          core: {
            pKs: wK(ws, (ss => ns.pKs(ss)), 0),
            CKs: wK(ws, (() => {
              ns.CKs()
            }), void 0),
            gk: wK(ws, (() => ns.gk()), 0),
            DKs: wK(ws, (() => ns.DKs()), 0)
          },
          buffer: cs,
          apiView: () => us.apiView,
          cmd: Es,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new bJ({
          api: us,
          cmd: Es,
          loadHook: jJ,
          onError: ss => {
            console.warn(`${aJ} the recorded game's replay hooks:`, ss)
          }
        });
        const Ps = new xc({
          client: Us,
          buffer: cs,
          setHoldDraws: ss => {
            ws.setHoldDraws(ss)
          },
          notify: An.j,
          onRecorderState: () => {
            var ss;
            null === (ss = (0, sc.f)()) || void 0 === ss || ss.recorderChanged()
          },
          onViewerChange: () => {
            var ss;
            null === (ss = (0, sc.f)()) || void 0 === ss || ss.viewerChanged()
          },
          onReplayOption: ws => {
            ! function(ss, ws) {
              var Gs, us;
              const ns = xu.vb[ws.key];
              if (void 0 === ns) return;
              let cs = null !== (Gs = ws.value) && void 0 !== Gs ? Gs : JSON.parse(JSON.stringify(null !== (us = WJ.c[ns]) && void 0 !== us ? us : null));
              if (null !== ws.value && ws.key < xu.Qb.Environment && "string" === typeof cs) try {
                cs = JSON.parse(cs)
              } catch (Es) {
                return void console.warn(`${LJ} a replay's ${ns} isn't JSON`, Es)
              }
              ss.applyNewClientOptions({
                [ns]: cs
              })
            }(ss.options, ws)
          },
          onReplayUiEvent: YJ,
          onReplayOpened: ws => {
            this.entityHooks.opened((0, Os.ac)(ws)), ss.replayShaderPack(ws)
          },
          meshPending: () => {
            var ss, Gs;
            return null !== (ss = null === (Gs = ws.lastHeader) || void 0 === Gs ? void 0 : Gs.renderPending) && void 0 !== ss ? ss : 0
          },
          viewerOpen: dn.c,
          download: ss => {
            (0, Nn.j)(ss)
          },
          canDownload: Nn.i
        });
        this.runtime = Ps, us.replay = Ps.sink, (0, sc.r)(Ps);
        const xs = new lc({
          live: () => {
            var ss;
            return !ws.isStopped && !0 === (null === (ss = Ps.currentViewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          cmd: Es,
          dragScale: Ic
        });
        this.freecam = xs, (0, sc.n)(xs), this.recordedOptions = function(ss, ws) {
          const Gs = xu.vb,
            us = Gs.map(((Gs, us) => ws.subscribe(Gs, (ws => {
              ss.setOption(us, ws)
            }))));
          return {
            sendAll() {
              ss.setAllOptions(Gs.map((ss => ws.get(ss))))
            },
            stop() {
              for (const ss of us) ss()
            }
          }
        }(Ps.recorder, ss.options), this.stops = [(0, Du.m)((ss => {
          xs.flush();
          try {
            this.replay.beforeFrame(ss)
          } catch (ws) {
            this.deps.reportFault("replayFrame", ws)
          }
        })), (0, Du.B)(((ss, ws) => {
          try {
            this.recorder.afterFrame(), ws && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (Gs) {
            this.deps.reportFault("recorderFrame", Gs)
          }
          try {
            Ps.afterFrame(ss)
          } catch (Gs) {
            this.deps.reportFault("replayRuntime", Gs)
          }
        })), AJ(Ps), () => {
          this.recordedOptions.stop()
        }, XJ(Ps.recorder), (0, Qc.i)((ss => {
          let {
            action: ws,
            down: Gs
          } = ss;
          var us;
          Gs && (null === (us = (0, sc.f)()) || void 0 === us || us.keyDown(ws))
        }))];
        const qs = () => {
          const ss = Ps.currentViewer;
          return !0 === (null === ss || void 0 === ss ? void 0 : ss.isOpen) ? ss : null
        };
        (0, Xn.g)({
          open: (ss, ws) => this.open(ss, ws),
          replayKey: () => {
            var ss, ws;
            return null !== (ss = null === (ws = qs()) || void 0 === ws ? void 0 : ws.id) && void 0 !== ss ? ss : null
          },
          maxBytes: sK,
          saveRefusal: () => {
            var ss, ws;
            return null !== (ss = null === (ws = qs()) || void 0 === ws ? void 0 : ws.saveRefusal) && void 0 !== ss ? ss : null
          },
          encode: () => {
            var ss, ws;
            return null !== (ss = null === (ws = qs()) || void 0 === ws ? void 0 : ws.save()) && void 0 !== ss ? ss : Promise.resolve(null)
          },
          fileHandle: () => {
            var ss, ws;
            return null !== (ss = null === (ws = Ps.currentViewer) || void 0 === ws ? void 0 : ws.fileHandle) && void 0 !== ss ? ss : null
          },
          markSaved: (ss, ws) => {
            var Gs;
            null === (Gs = Ps.currentViewer) || void 0 === Gs || Gs.markSaved(ss, ws)
          }
        })
      }
      netEvent(ss) {
        if ("connection" === ss.type)
          if (ss.phase === Ps.G.Activated) {
            this.activeConn = ss.conn;
            const ws = this.deps.sessionInfo(ss.conn);
            null !== ws && (this.runtime.activated({
              lobbyType: (0, Is.p)(ws.lobbyName),
              gameNameWithVariation: ws.gameNameWithVariation,
              lobbyName: ws.lobbyName
            }), this.recordedOptions.sendAll())
          } else ss.phase !== Ps.G.Left && ss.phase !== Ps.G.Closed || ss.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ss of this.stops) ss();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, sc.k)() === this.runtime && (0, sc.r)(null), (0, sc.h)() === this.freecam && (0, sc.n)(null), (0, Xn.g)(GK), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ss, ws) {
        const {
          running: Gs
        } = this.deps;
        if (Gs.isStopped) throw new Error(An.e.coreStopped.text);
        if (ss.byteLength > sK) throw new Error(An.e.cantOpen.text);
        let us;
        try {
          us = await async function(ss) {
            const ws = await ss.loadViewer();
            return ws.inPlayback || (0, Du.N)().leaveGame(null), ws
          }(this.runtime)
        } catch (ns) {
          throw console.warn(`${aJ} the replay viewer didn't load`, ns), new Error(An.e.viewerLoadFailed.text)
        }
        if (Gs.isStopped) throw new Error(An.e.coreStopped.text);
        await us.open(ss, ws)
      }
    }
    var EK = Gs(39638),
      JK = Gs(39735),
      KK = Gs(45249),
      jK = Gs(45284),
      bK = Gs(3021);
    const oK = [1e3, 3e3, 9e3];
    class ZK {
      constructor(ss) {
        this.host = ss, this.sets = new Map, this.table = [], this.generation = 0, this.SP = !1
      }
      onEvent(ss) {
        const ws = function(ss) {
          if (ss.byteLength !== Ps.Ad) return null;
          const ws = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          return {
            want: ws.getUint16(0, !0),
            release: ws.getUint16(2, !0)
          }
        }(ss);
        ws && !this.SP && (ws.release !== Ps.Cd && this.release(ws.release), ws.want !== Ps.Cd && this.want(ws.want))
      }
      reset(ss) {
        if (!this.SP) {
          for (const [ss, ws] of this.sets) "ready" === ws.state && this.releaseAll(ws.distinct), this.sets.delete(ss);
          this.table = ss, this.generation++
        }
      }
      dispose() {
        if (this.SP) return;
        this.SP = !0, this.generation++, this.table = [];
        const ss = [...this.sets.values()];
        this.sets.clear();
        let ws = null;
        for (const us of ss)
          for (const ss of "ready" === us.state ? us.distinct : []) try {
            this.host.yJs(ss)
          } catch (Gs) {
            ws ??= {
              error: Gs
            }
          }
        if (ws) throw ws.error
      }
      isReady(ss) {
        var ws;
        return "ready" === (null === (ws = this.sets.get(ss)) || void 0 === ws ? void 0 : ws.state)
      }
      want(ss) {
        const ws = this.sets.get(ss);
        if ("loading" === (null === ws || void 0 === ws ? void 0 : ws.state)) return ws.wanted = !0, void this.capAnswer(ss, ws);
        if ("ready" === (null === ws || void 0 === ws ? void 0 : ws.state)) return void this.host.sendReady(PK(ss, ws.images, ws.size));
        const Gs = this.table[ss];
        if (!Gs || 1 !== Gs.urls.length && Gs.urls.length !== xu.Zb.CubeFaces) return this.host.sendReady(xK(ss)), void this.host.onLoadFailed(ss, "", new Error(`no image set ${ss}`));
        const us = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ss, us), this.load(ss, Gs, us, this.generation, 0), this.capAnswer(ss, us)
      }
      capAnswer(ss, ws) {
        this.host.wait(4e3, (() => {
          this.sets.get(ss) === ws && ws.wanted && this.host.sendReady(xK(ss))
        }))
      }
      load(ss, ws, Gs, us, ns) {
        const cs = [...new Set(ws.urls)];
        Promise.allSettled(cs.map((ss => this.host.loadImage(ss, ws.orientation)))).then((Es => {
          const Ks = Es.flatMap((ss => "fulfilled" === ss.status ? [ss.value] : [])),
            bs = us === this.generation && this.sets.get(ss) === Gs,
            os = Es.findIndex((ss => "rejected" === ss.status));
          if (!bs || !Gs.wanted) return this.SP ? void this.releaseAfterDispose(Ks.map(UK)) : (this.releaseAll(Ks.map(UK)), void(bs && this.sets.delete(ss)));
          os < 0 ? this.loaded(ss, ws, cs, Ks) : (this.releaseAll(Ks.map(UK)), this.host.sendReady(xK(ss)), ns < oK.length ? this.host.wait(oK[ns], (() => {
            us === this.generation && this.sets.get(ss) === Gs && (Gs.wanted ? this.load(ss, ws, Gs, us, ns + 1) : this.sets.delete(ss))
          })) : (this.sets.delete(ss), this.host.onLoadFailed(ss, cs[os], Es[os].reason)))
        }))
      }
      loaded(ss, ws, Gs, us) {
        const [ns] = us, cs = [ns.width, ns.height], Es = us.every((ss => ss.width === cs[0] && ss.height === cs[1])), Ks = ws.urls.length === xu.Zb.CubeFaces;
        if (!Es || cs[0] <= 0 || cs[1] <= 0 || cs[0] > 65535 || cs[1] > 65535 || Ks && cs[0] !== cs[1]) {
          this.releaseAll(us.map(UK)), this.sets.delete(ss), this.host.sendReady(xK(ss));
          const Gs = us.map((ss => `${ss.width}x${ss.height}`));
          return void this.host.onLoadFailed(ss, ws.urls[0], new Error(`set ${ss}'s images can't make its texture: ${Gs.join(", ")}`))
        }
        const bs = ws.urls.map((ss => us[Gs.indexOf(ss)].id)),
          os = us.map(UK);
        this.sets.set(ss, {
          state: "ready",
          images: bs,
          distinct: os,
          size: cs
        }), this.host.sendReady(PK(ss, bs, cs))
      }
      release(ss) {
        const ws = this.sets.get(ss);
        "loading" === (null === ws || void 0 === ws ? void 0 : ws.state) ? ws.wanted = !1: "ready" === (null === ws || void 0 === ws ? void 0 : ws.state) && (this.releaseAll(ws.distinct), this.sets.delete(ss))
      }
      releaseAll(ss) {
        for (const ws of ss) this.host.yJs(ws)
      }
      releaseAfterDispose(ss) {
        for (const ws of ss) try {
          this.host.yJs(ws)
        } catch {}
      }
    }

    function UK(ss) {
      return ss.id
    }

    function PK(ss, ws, Gs) {
      const us = new Uint8Array(xu.Zb.SkyImagesReadyBytes),
        ns = new DataView(us.buffer);
      return ns.setUint16(0, ss, !0), ns.setUint16(2, ws.length, !0), ns.setUint16(4, Gs[0], !0), ns.setUint16(6, Gs[1], !0), ws.slice(0, xu.Zb.CubeFaces).forEach(((ss, ws) => {
        ns.setUint32(8 + 4 * ws, ss, !0)
      })), us
    }

    function xK(ss) {
      const ws = new Uint8Array(xu.Zb.SkyImagesReadyBytes),
        Gs = new DataView(ws.buffer);
      return Gs.setUint16(0, ss, !0), Gs.setUint16(2, xu.Zb.Failed, !0), ws
    }
    let qK = Promise.resolve();
    async function kK(ss, ws) {
      let Gs;
      try {
        Gs = await (0, bK.D)(ss)
      } catch (cs) {
        throw new KK.d("fetch", ss, {
          cause: cs
        })
      }
      const us = qK.then((() => async function(ss, ws) {
        const Gs = new Blob([ss.slice()]);
        let us = await createImageBitmap(Gs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: ws
        });
        const ns = 1024 / Math.max(us.width, us.height);
        if (ns < 1) {
          const ss = us;
          try {
            us = await createImageBitmap(ss, {
              resizeWidth: Math.max(1, Math.round(ss.width * ns)),
              resizeHeight: Math.max(1, Math.round(ss.height * ns)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ss.close()
          }
        }
        return us
      }(Gs, ws)));
      let ns;
      qK = us.catch((() => {}));
      try {
        ns = await us
      } catch (cs) {
        throw new KK.d("decode", ss, {
          cause: cs
        })
      }
      return {
        id: (0, KK.r)(ns),
        width: ns.width,
        height: ns.height
      }
    }
    var QK = Gs(2667),
      MK = Gs(37001),
      lK = Gs(43278);
    const CK = QK.h.length,
      mK = new Set([...QK.h, "earth"]);

    function gK(ss) {
      const ws = [],
        Gs = [],
        us = (ss, us) => {
          if ("custom" === us.type) {
            Gs.push({
              id: ss,
              kind: xu.Zb.KindCustom,
              set: ws.length,
              earth: null
            });
            const ns = [us.px, us.py, us.pz, us.nx, us.ny, us.nz];
            ws.push({
              urls: (0, lK.i)(ns),
              orientation: "none"
            })
          } else Gs.push({
            id: ss,
            kind: xu.Zb.KindEarth,
            set: 0,
            earth: us
          })
        };
      QK.h.forEach(((ws, Gs) => {
        var ns;
        us(Gs, null !== (ns = rK(ss[ws])) && void 0 !== ns ? ns : MK.q[ws])
      }));
      const ns = rK(ss.earth);
      "earth" === (null === ns || void 0 === ns ? void 0 : ns.type) && us(CK, ns);
      const cs = new TextEncoder,
        Es = [],
        Ks = [];
      for (const [xs, qs] of Object.entries(ss)) {
        const ss = mK.has(xs) ? null : rK(qs);
        if (null === ss) continue;
        const ws = cs.encode(xs);
        ws.length > 255 ? Ks.push(`Ignoring texture pack skybox ${xs}, whose name is over 255 bytes`) : Es.length === xu.Zb.MaxAdded ? Ks.push(`Ignoring texture pack skybox ${xs}, past the ${xu.Zb.MaxAdded} skies a pack can add`) : (Es.push(ws), us(xu.Zb.AddedId, ss))
      }
      const bs = ws.length;
      ws.push({
        urls: MK.h.map((ss => MK.k + ss)),
        orientation: "none"
      }), ws.push({
        urls: [MK.n],
        orientation: "flipY"
      }), ws.push({
        urls: [MK.d],
        orientation: "flipY"
      });
      const os = xu.Zb.SkyTableHeaderBytes + Gs.length * xu.Zb.SkyTableEntryBytes,
        Zs = new Uint8Array(os + Es.reduce(((ss, ws) => ss + 1 + ws.length), 0)),
        Us = new DataView(Zs.buffer);
      Us.setUint16(0, bs, !0), Us.setUint16(2, bs + 1, !0), Us.setUint16(4, bs + 2, !0), Us.setUint16(6, Gs.length, !0), Gs.forEach(((ss, ws) => {
        const Gs = xu.Zb.SkyTableHeaderBytes + ws * xu.Zb.SkyTableEntryBytes;
        Us.setUint16(Gs, ss.id, !0), Us.setUint8(Gs + 2, ss.kind);
        const us = Gs + 4;
        ss.earth ? function(ss, ws, Gs) {
          const us = ss;
          let ns = 0,
            cs = 0;
          for (const [Es, Ks] of DK) {
            const ss = us[Es];
            "number" === typeof ss && Number.isFinite(ss) && (ws.setFloat32(Gs + 4 * Ks, ss, !0), ns |= 1 << Ks)
          }
          for (const [Es, Ks, bs] of yK) {
            const ss = us[Es];
            Array.isArray(ss) && 3 === ss.length && ss.every((ss => "number" === typeof ss && Number.isFinite(ss))) && (ss.forEach(((ss, us) => {
              ws.setFloat32(Gs + bs + 4 * us, ss, !0)
            })), ns |= Ks)
          }
          FK.forEach(((ss, cs) => {
            let [Es, Ks] = ss;
            const bs = us[Es];
            "number" === typeof bs && Number.isFinite(bs) && (ws.setFloat32(Gs + xu.v.CameraOffsetAt + 4 * cs, bs, !0), ns |= Ks)
          }));
          for (const [Es, Ks] of zK) {
            const ss = us[Es];
            null !== ss && void 0 !== ss && (ns |= Ks, ss && (cs |= Ks >>> 14))
          }
          ws.setUint32(Gs + xu.v.PresentAt, ns, !0), ws.setUint8(Gs + xu.v.FlagsAt, cs)
        }(ss.earth, Us, us) : Us.setUint16(us, ss.set, !0)
      }));
      let Ps = os;
      for (const xs of Es) Zs[Ps] = xs.length, Zs.set(xs, Ps + 1), Ps += 1 + xs.length;
      return {
        payload: Zs,
        sets: ws,
        leftOut: Ks
      }
    }

    function rK(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const ws = ss;
      if ("earth" === ws.type) return ss;
      return "custom" === ws.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ss => {
        const Gs = ws[ss];
        return "string" === typeof Gs && Gs.length > 0
      })) ? ss : null
    }
    const DK = [
        ["inclination", xu.v.Inclination],
        ["turbidity", xu.v.Turbidity],
        ["luminance", xu.v.Luminance],
        ["rayleigh", xu.v.Rayleigh],
        ["mieCoefficient", xu.v.MieCoefficient],
        ["mieDirectionalG", xu.v.MieDirectionalG],
        ["oU", xu.v.Distance],
        ["azimuth", xu.v.Azimuth]
      ],
      yK = [
        ["sunPosition", xu.v.SunPosition, xu.v.SunPositionAt],
        ["up", xu.v.Up, xu.v.UpAt],
        ["vertexTint", xu.v.VertexTint, xu.v.VertexTintAt]
      ],
      FK = [
        ["xCameraOffset", xu.v.CameraOffsetX],
        ["yCameraOffset", xu.v.CameraOffsetY],
        ["zCameraOffset", xu.v.CameraOffsetZ]
      ],
      zK = [
        ["useSunPosition", xu.v.UseSunPosition],
        ["dithering", xu.v.Dithering],
        ["infiniteDistance", xu.v.InfiniteDistance]
      ];

    function OK(ss, ws, Gs) {
      const us = new eK({
        writeCmd: ss,
        warn: ws,
        followPack: IK(Gs, ws)
      });
      return us.start(), us
    }

    function IK(ss, ws) {
      return Gs => {
        let us = () => {};
        const ns = ss((ss => {
          us(), us = () => {}, null !== ss ? us = ss.subscribe((ss => {
            Gs(function(ss, ws, Gs) {
              if ("object" !== typeof ss || null === ss) return null;
              const us = ss.skyBoxes;
              if ("object" !== typeof us || null === us) return null;
              if ("player" === ws) return us;
              return Object.fromEntries(Object.entries(us).filter((ss => {
                let [ws, us] = ss;
                return !! function(ss) {
                  if ("object" !== typeof ss || null === ss) return !1;
                  return "earth" === ss.type || Object.entries(ss).every((ss => {
                    let [ws, Gs] = ss;
                    return "type" === ws || ("" === (us = Gs) || null !== function(ss) {
                      var ws, Gs, us;
                      return "string" !== typeof ss ? null : null !== (ws = null === (Gs = BK.exec(ss)) || void 0 === Gs || null === (us = Gs.groups) || void 0 === us ? void 0 : us.base64) && void 0 !== ws ? ws : null
                    }(us));
                    var us
                  }))
                }(us) || (Gs(`Ignoring texture pack skybox ${ws}, whose faces are not all data URLs`, null), !1)
              })))
            }(ss.pack, null === ss.gameSource ? "player" : "customGame", ws))
          })) : Gs(null)
        }));
        return () => {
          ns(), us()
        }
      }
    }
    class eK {
      constructor(ss) {
        var ws, Gs, us;
        this.host = ss, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.SP = !1, this.wait = null !== (ws = ss.wait) && void 0 !== ws ? ws : (ss, ws) => {
          setTimeout(ws, ss)
        }, this.loader = new ZK({
          loadImage: null !== (Gs = ss.loadImage) && void 0 !== Gs ? Gs : kK,
          yJs: null !== (us = ss.yJs) && void 0 !== us ? us : KK.x,
          sendReady: ss => {
            this.queue.push({
              kind: xu.Zb.SkyImagesReady,
              payload: ss
            })
          },
          onLoadFailed: (ws, Gs, us) => {
            ss.warn(`sky image set ${ws} (${Gs}) didn't load: the last sky stays`, us)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(jK.e, (() => {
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
        this.SP = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ss) {
        if (this.SP) return;
        const ws = gK(ss);
        if (!(this.written && (Gs = this.written, us = ws, Gs.payload.length === us.payload.length && Gs.payload.every(((ss, ws) => ss === us.payload[ws])) && Gs.sets.length === us.sets.length && Gs.sets.every(((ss, ws) => {
            const Gs = us.sets[ws];
            return ss.orientation === Gs.orientation && ss.urls.length === Gs.urls.length && ss.urls.every(((ss, ws) => ss === Gs.urls[ws]))
          }))))) {
          var Gs, us;
          for (const ss of ws.leftOut) this.host.warn(ss, null);
          this.written = ws, this.loader.reset(ws.sets), this.queue = this.queue.filter((ss => ss.kind !== xu.Zb.SkyImagesReady)), this.queue.push({
            kind: xu.Zb.SkyTable,
            payload: ws.payload
          })
        }
      }
    }
    const BK = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var HK = Gs(3577),
      TK = Gs(3574),
      hK = Gs(903),
      SK = Gs(820),
      tK = Gs(5189),
      RK = Gs(5199),
      WK = Gs(879),
      VK = Gs(884),
      LK = Gs(5284),
      pK = Gs(5317),
      vK = Gs(5326),
      YK = Gs(5421),
      aK = Gs(750),
      fK = Gs(5418),
      NK = Gs(5413),
      XK = Gs(950),
      AK = Gs(5141),
      dK = Gs(40047),
      iK = Gs(1601);
    class sj {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, kc.o)(Vu.K, (ss => {
          this.onReply((0, qc.f)(Vu.K, ss), performance.now())
        }))
      }
      onFrame(ss, ws) {
        null === this.id ? this.id = ss : ss !== this.id && (this.id = ss, this.sentMs = document.hidden ? null : ws)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ss, ws) {
        ss === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ws - this.sentMs), (0, iK.f)(this.roundTripMs, ws), this.sentMs = null)
      }
      take() {
        const ss = this.roundTripMs;
        return this.roundTripMs = null, ss
      }
      stop() {
        this.stopReplies()
      }
    }
    class wj {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ss, ws, Gs, us) {
        const ns = ss - this.sampled >>> 0,
          cs = ws - this.timed >>> 0,
          Es = Gs - this.frameUs >>> 0,
          Ks = this.primed;
        return this.sampled = ss, this.timed = ws, this.frameUs = Gs, this.primed = !0, !(!Ks || ns > 64 || cs > 64) && (us && Es <= 1e6 * cs && (this.windowTimed += cs, this.windowUs += Es), us && ns > 0)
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
    const Gj = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class uj {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ss, ws) {
        const Gs = Math.min(4096, this.count + ws);
        this.samples.fill(ss, this.count, Gs), this.count = Gs
      }
      clear() {
        this.count = 0
      }
      take() {
        const ss = this.count;
        if (this.count = 0, ss < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const ws = this.samples.subarray(0, ss).sort(),
          Gs = Gs => ws[Math.min(ss - 1, Math.floor(Gs * ss))];
        return {
          lagP50Ms: Gs(.5),
          lagP90Ms: Gs(.9)
        }
      }
    }
    class nj {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(ss) {
        "held" === ss ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const ss = this.held + this.drawn,
          ws = ss >= 60 ? this.held / ss : null;
        return this.clear(), ws
      }
    }
    class cj {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new uj, this.frames = new nj
      }
      onFrame(ss, ws, Gs) {
        const us = ss.headerWord(xu.L.Pacing),
          ns = ss.headerWord(xu.L.PacingLagUs),
          cs = (us >>> xu.eb.LagsShift) - (this.word >>> xu.eb.LagsShift) & xu.eb.CountMask,
          Es = cs > 0 ? (ns - this.lagUs >>> 0) / cs / 1e3 : 0,
          Ks = this.primed && cs <= 64 && Es <= 6e4;
        this.word = us, this.lagUs = ns, this.primed = !0, ws && this.atDefault() && (Ks && cs > 0 && this.lags.add(Es, cs), "paced" === Gs ? this.frames.add("held") : "drawn" === Gs && this.frames.add("drawn"))
      }
      onPeekHeld(ss) {
        ss && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & xu.eb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(ss) {
        return ss ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), Gj)
      }
    }
    var Ej = Gs(5271),
      Jj = Gs(37220),
      Kj = Gs(5290),
      jj = Gs(45195),
      bj = Gs(37211),
      oj = Gs(5207),
      Zj = Gs(5299);
    const Uj = {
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

    function Pj(ss) {
      return new xj(ss)
    }
    class xj {
      constructor(ss) {
        this.shell = ss, this.tracker = new RK.e, this.gpu = new wj, this.pacing = new cj, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new sj, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Ej.c(this.tracker, ((ss, ws, Gs, us) => {
          this.shell.mainStalled(ss, ws, Gs, us)
        }), (ss => this.shell.cV(ss))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, Jj.b)(ss.backend, ss.canvas, ss.adapterVendor), this.tracker.start((() => !ss.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, oj.e)("wasm", (() => {
          const {
            n: ws,
            sampleCount: Gs
          } = (0, jj.g)();
          return `${ss.backend}, quality steps aim at up to ${Zj.d.target.maxFps} fps, pixel n ${ws}, msaa ${Gs}`
        }), (ws => {
          ws.setLoadCounts(ss.readLoadCounts), this.frameDebug = ws
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(ss) {
        var ws;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(ss), null === (ws = this.frameDebug) || void 0 === ws || ws.animationFrame()
      }
      sendsWent(ss, ws, Gs) {
        this.ping.onFrame(ss.headerWord(xu.L.PingSent), ws), this.sendsStartMs = ws, this.sendsEndMs = Gs
      }
      frameRan(ss, ws, Gs, us) {
        var ns;
        this.ping.onFrame(ss.headerWord(xu.L.PingSent), Gs);
        const cs = this.tracker;
        this.pacing.onFrame(ss, cs.isSampling(), us);
        const Es = ss.headerWord(xu.L.TickUs) / 1e3 + (0, Du.P)();
        var Ks;
        (cs.mC(Es), null === (ns = this.frameDebug) || void 0 === ns || ns.wasmFrame(ss, ws, Gs, us, cs.isSampling(), Es), null !== this.game) && (null === (Ks = this.frameDebug) || void 0 === Ks || Ks.inGame());
        const bs = this.sendsStartMs >= ws ? this.sendsEndMs - this.sendsStartMs : 0,
          os = Math.max(0, Gs - ws - Es - bs);
        if ("drawn" !== us) return void("paced" === us ? (this.pacedCpuMs += os, this.mainStall.paced()) : "skipped" === us && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(ws), cs.onFrameStart(ws);
        this.gpu.onFrame(ss.headerWord(xu.L.GpuSampled), ss.headerWord(xu.L.GpuTimed), ss.headerWord(xu.L.GpuFrameUs), cs.isSampling()) && cs.onGpuSampleStarted(), cs.onFrameCpu(os + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(ws)
      }
      framePaced() {
        var ss;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (ss = this.frameDebug) || void 0 === ss || ss.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const ss of this.timers) clearInterval(ss);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const ss = this.shell.joinedGame();
        if (ss !== this.game) {
          const Gs = null === this.game;
          var ws;
          if (this.game = ss, null !== ss) null === (ws = this.frameDebug) || void 0 === ws || ws.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, Gs ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== ss
      }
      countFpsFrame(ss) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = ss
        }
        this.fpsFrames++;
        const ws = ss - this.fpsSpanStartMs;
        if (!(ws < vK.e)) {
          if (!document.hidden) {
            const Gs = 1e3 * this.fpsFrames / ws;
            this.firstSpanFps ??= Gs, this.initialFps = this.firstSpanFps, this.fpsOverTime = Gs, (0, iK.e)(Gs, ss)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ss
        }
      }
      flush() {
        const ss = this.followGame(),
          {
            cpuFrameMs: ws,
            refreshHz: Gs,
            cpuBottleneck: ns,
            frameIntervalCv: cs,
            ...Es
          } = this.tracker.snapshotAndReset(),
          Ks = this.shell.inGame(),
          bs = Ks && this.inGameAtLastFlush,
          os = bs ? Es : (0, tK.i)(Es),
          Zs = this.pacing.snapshotAndReset(bs);
        if (this.inGameAtLastFlush = Ks, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !ss || !this.shell.canSend()) return;
        const Us = performance.now(),
          xs = (0, pK.q)((0, pK.o)(Us), this.unsentPage),
          ks = function(ss, ws, Gs, ns, cs, Es, Ks, bs) {
            var os, Zs, Us, Ps, xs;
            const qs = {},
              {
                canvas: ks
              } = ss,
              Qs = (0, LK.f)({
                refreshHz: ws.refreshHz,
                msaa: ss.msaa(),
                autoMsaaOff: (0, bj.e)()
              });
            for (const Ms of (0, TK.f)()) {
              const ls = Ms.name;
              let Cs;
              if ((0, hK.db)(ls)) Cs = (0, pK.b)(ls);
              else if ((0, pK.h)(ls)) Cs = bs[ls];
              else if ((0, LK.h)(ls)) Cs = Qs[ls];
              else switch (ls) {
                case "fps":
                  Cs = ns;
                  break;
                case "fE":
                  Cs = cs;
                  break;
                case "iE":
                  Cs = (0, Kj.E)((0, jj.g)().n);
                  break;
                case "sJ":
                  Cs = Math.max(ks.width, ks.height);
                  break;
                case "wJ":
                  Cs = Math.min(ks.width, ks.height);
                  break;
                case "GJ":
                  Cs = navigator.hardwareConcurrency || null;
                  break;
                case "uJ":
                  Cs = (0, rc.getWebGpuSupported)();
                  break;
                case "nJ":
                  Cs = null === ss.fallbackReason ? null : Uj[ss.fallbackReason];
                  break;
                case "cJ":
                  Cs = ws.cpuFrameMs;
                  break;
                case "EJ":
                  Cs = ws.refreshHz;
                  break;
                case "JJ":
                  Cs = ws.cpuBottleneck;
                  break;
                case "KJ":
                  Cs = ws.frameIntervalCv;
                  break;
                case "jJ":
                  Cs = ws.frameMs;
                  break;
                case "bJ":
                  Cs = ws.tickMs;
                  break;
                case "qJ":
                  Cs = ws.mainBusyShare;
                  break;
                case "kJ":
                  Cs = ws.mainProbeDelayMs;
                  break;
                case "oJ":
                  Cs = ws.longAnimationFramesPerMin;
                  break;
                case "ZJ":
                  Cs = ws.longAnimationFrameTimeShare;
                  break;
                case "UJ":
                  Cs = ws.longAnimationFrameScriptShare;
                  break;
                case "PJ":
                  Cs = ws.framesOver50msPerMin;
                  break;
                case "xJ":
                  Cs = ws.framesOver100msPerMin;
                  break;
                case "QJ":
                  Cs = ws.gpuPassMs;
                  break;
                case "MJ":
                  Cs = ws.gpuSubmitToDoneMs;
                  break;
                case "lJ":
                  Cs = Gs.lagP50Ms;
                  break;
                case "CJ":
                  Cs = Gs.lagP90Ms;
                  break;
                case "mJ":
                  Cs = Gs.heldShare;
                  break;
                case "TJ":
                  Cs = (0, HK.g)(Es);
                  break;
                case "dE":
                  Cs = Ks;
                  break;
                case "gJ":
                case "rJ":
                case "DJ":
                case "yJ":
                case "FJ":
                case "zJ":
                case "OJ":
                case "IJ":
                case "eJ":
                case "BJ":
                case "HJ":
                case "hJ":
                case "SJ":
                case "tJ":
                case "RJ":
                  Cs = null;
                  break;
                case "sK":
                  Cs = (0, rc.getPlatformType)();
                  break;
                case "wK":
                  Cs = (0, rc.getGpuVendor)();
                  break;
                case "GK":
                  Cs = dK.e[ss.backend];
                  break;
                case "uK":
                  Cs = (0, aK.b)();
                  break;
                case "nK":
                  Cs = (0, rc.getOperatingSystem)();
                  break;
                case "cK":
                  Cs = (0, rc.getTrafficSource)();
                  break;
                case "EK":
                  Cs = null !== (os = us.e.get("gameEntrySource")) && void 0 !== os ? os : SK.k;
                  break;
                case "JK":
                  Cs = null !== (Zs = ws.frameLimiter) && void 0 !== Zs ? Zs : SK.k;
                  break;
                case "KK":
                  Cs = (0, WK.h)();
                  break;
                case "jK":
                  Cs = null !== (Us = (0, VK.f)()) && void 0 !== Us ? Us : SK.k;
                  break;
                case "bK":
                  Cs = (0, WK.b)(ks.width, ks.height);
                  break;
                case "oK":
                  Cs = (0, TK.h)(-(new Date).getTimezoneOffset());
                  break;
                case "QK":
                  Cs = null !== (Ps = ss.fallbackReason) && void 0 !== Ps ? Ps : SK.k;
                  break;
                case "CK":
                  Cs = "ready";
                  break;
                case "mK":
                  Cs = (0, rc.getSoftwareRenderer)();
                  break;
                case "UK":
                  Cs = (0, fK.d)();
                  break;
                case "PK":
                  Cs = (0, NK.c)().replayState;
                  break;
                case "xK":
                  Cs = (0, NK.c)().replaySelection;
                  break;
                case "qK":
                  Cs = null !== ss.shaderPackReach() ? "true" : "false";
                  break;
                case "kK":
                  Cs = AK.shaderPackPage.presetLabel(null !== ss.shaderPackReach());
                  break;
                case "gK":
                  Cs = null !== (xs = ss.shaderPackReach()) && void 0 !== xs && xs.sceneDepth ? "true" : "false";
                  break;
                case "rK": {
                  const ws = ss.shaderPackReach();
                  Cs = null !== ws && void 0 !== ws && ws.sunShadow ? "all" : null !== ws && void 0 !== ws && ws.airShadow ? "air" : "none";
                  break
                }
                case "DK":
                  Cs = XK.B;
                  break;
                case "HK":
                  Cs = (0, pK.i)();
                  break;
                case "TK":
                  Cs = YK.d;
                  break;
                case "ZK": {
                  const ws = ss.Jq();
                  Cs = null === ws ? SK.k : String(ws);
                  break
                }
                case "MK":
                case "lK":
                  Cs = SK.k;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${ls}`)
              }
              if (void 0 === Cs) throw new Error(`Metric ${ls} has no value`);
              qs[ls] = Cs
            }
            return qs
          }(this.shell, {
            cpuFrameMs: ws,
            refreshHz: Gs,
            cpuBottleneck: ns,
            frameIntervalCv: cs,
            ...os
          }, Zs, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), xs);
        if (Qs = this.shell.writeCmd, Ms = Ps.yd, ls = function(ss) {
            const ws = (0, Ls.e)((0, xG.g)(ss)),
              Gs = new Uint8Array(qs.Yd.BYTES + ws.length);
            return new DataView(Gs.buffer).setUint16(0, xG.c.AnalyticsUpdate, !0), Gs.set(ws, qs.Yd.BYTES), Gs
          }(ks), (0, UG.d)(), !Qs(qs.n.Send, Ms, ls)) return this.unsentPage = xs, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Qs, Ms, ls;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, HK.e), (0, pK.m)(ks, "wasm", Us)
      }
    }
    var qj = Gs(43886);

    function kj(ss, ws, Gs) {
      const us = new Map;
      return (0, qj.d)(((ss, Gs, us) => ws.fb(ss, Gs, us)), ((ws, Gs, ns) => {
        const cs = `${ws},${Gs},${ns}`;
        return us.has(cs) || us.set(cs, (0, uG.e)(ss, ws, Gs, ns)), us.get(cs)
      }), Gs)
    }
    var Qj = Gs(43889),
      Mj = Gs(45193);

    function lj(ss) {
      const ws = null !== ss && 0 !== (qs.v.playerFlags(ss.api.apiView, 0) & qs.Dd.CursorAim);
      ws !== (0, Mj.o)() && (0, Mj.L)(ws, null !== ss)
    }

    function Cj(ss) {
      return (0, Wu.b)(Vu.E, ss)
    }
    var mj = Gs(45324);
    const gj = new cs.e((ss => Gs(54996)(`./${ss}/${ss}Client`)));
    let rj = null,
      Dj = null;
    async function yj(ss) {
      rj ??= Gs.e(36).then((() => Gs(43211))).then((ss => {
        Dj = ss.createDefaultClientPlugins
      }), (ss => {
        throw rj = null, ss
      })), await Promise.all([gj.load(ss), rj])
    }

    function Fj(ss) {
      ss.load(new sG(Mn, new gn))
    }
    let zj = !1;
    const Oj = new WeakMap;

    function Ij(ss) {
      try {
        ss()
      } catch (ws) {
        console.error("[bloxd-wasm-client] a session-end step failed", ws)
      }
    }

    function ej(ss, ws) {
      ! function() {
        var ss, ws;
        xn.Howler.volume();
        const Gs = xn.Howler;
        null === (ss = Gs._autoResume) || void 0 === ss || ss.call(Gs), null === (ws = Gs._autoSuspend) || void 0 === ws || ws.call(Gs)
      }();
      const Gs = new ms(ws.core, ws.memory, ws.audio);
      let cs;
      try {
        cs = new Yn(Gs, ws.options)
      } catch (Ps) {
        return ss.crash(fn.B, Ps), null
      }(0, bs.i)(an(Gs, cs));
      const Zs = new cK({
        running: ss,
        api: Gs,
        core: ws.core,
        memory: ws.memory,
        staleOr: ws.staleOr,
        reportFault: ws.reportReplayFault,
        options: ws.options,
        sessionInfo: ws.sessionInfo,
        replayShaderPack: ws.replayShaderPack
      });
      (0, Du.C)();
      const Us = new Jn({
        api: Gs,
        tables: cs,
        sessionInfo: ws.sessionInfo,
        gameFactory: ss => gj.loadedFactory(ss),
        defaultPlugins: (ss, ws, Gs, us) => {
          if (null === Dj) throw new Error("The default plugins started before they loaded");
          return Dj(ss, ws, Gs, us)
        },
        serverOptions: ws.options,
        onNetEvent: ss => {
          Zs.netEvent(ss), ws.onNetEvent(ss)
        },
        playSound: (ss, Gs, us, ns, cs, Es, Ks) => ws.audio.playGame(ss, Gs, us, ns, cs, Es, Ks),
        preloadSounds: ss => {
          ws.audio.preload(Yw(ss))
        },
        onSessionEnd: () => {
          Ij(ns.p), Ij(In), Ij((() => {
            us.e.set({
              openInGameMenuName: null
            })
          })), Ij((() => {
            ws.audio.endSession()
          }))
        },
        beforeWrite: ws.beforeWrite,
        beforeOp: ws.beforeOp,
        cameraScreen: On,
        showCameraFacing: en,
        reportCameraFault: ws.reportCameraFault,
        onEventOverflow: ws.onEventOverflow,
        screenBandY: Ks.l,
        replayEntities: Zs.entityHooks,
        hasPackModel: ws.hasPackModel,
        connectionSuspended: ws.connectionSuspended
      });
      return Us.attach(ss), Oj.set(Us, Zs), Zn(Us.items, ws.audio), ws.audio.preload(Yw(Un.d)),
        function(ss) {
          ss.setClientFreeCameraGrant("isDev", !1);
          const ws = ws => {
            ss.setClientFreeCameraGrant("hasDeveloperRank", ws.playerHasRank("developer"))
          };
          (0, Es.n)("userContextUpdated", ws)
        }(Us), zj || (zj = !0, (0, Es.n)("appManagerUpdated|openInGameMenuName", (ss => {
          !ss && (0, os.p)().includes(os.e) && (0, os.t)(os.e)
        }))), Us
    }

    function Bj(ss) {
      try {
        ss.closeGame()
      } finally {
        var ws;
        null === (ws = Oj.get(ss)) || void 0 === ws || ws.stop(), Oj.delete(ss)
      }
    }
  },
  45195: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => rs,
      g: () => Ps,
      h: () => Cs,
      j: () => gs,
      m: () => ms,
      n: () => Ds
    });
    var us = Gs(806),
      ns = Gs(22),
      cs = Gs(25),
      Es = Gs(5290),
      Ks = Gs(1505),
      bs = Gs(37211),
      os = Gs(908),
      Zs = Gs(100),
      Us = Gs(802);

    function Ps() {
      var ss;
      const ws = (0, Es.O)(),
        Gs = function(ss, ws) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, Es.B)(ss.pixelScale, ws),
            pixelated: (0, Es.x)(ss.pixelSmoothing)
          }
        }(ns.e.get("clientEscMenuOptions"), ws);
      return Gs.sampleCount > 1 && (0, bs.e)() && (Gs.sampleCount = 1), Gs.n = null !== (ss = (0, bs.t)()) && void 0 !== ss ? ss : Gs.n, us.i.includes((0, Zs.getSoftwareRenderer)()) && (Gs.sampleCount = 1, Gs.n = Math.max(Gs.n, (0, Es.B)(Us.u.pixelScale, ws))), Gs
    }
    let xs = null,
      qs = null;
    const ks = new Set;
    let Qs = null;

    function Ms() {
      for (const ss of ks) ss()
    }

    function ls() {
      if (null === xs) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), qs = ss, xs = new Es.e(ss, Ms)
      }
      return xs
    }

    function Cs(ss) {
      const ws = (0, Es.l)(),
        [Gs, us] = ls().size(ws);
      return (0, Es.i)(Gs, us, ws, ss.n)
    }

    function ms(ss) {
      var ws, Gs, us, ns;
      const cs = (0, Es.l)(),
        [bs, os] = ls().size(cs);
      if (bs <= 0 || os <= 0) return null;
      const Zs = (0, Es.i)(bs, os, cs, Ps().n);
      return (0, Es.f)(ss, Zs), ss.style.left = `${null!==(ws=null===(Gs=Qs)||void 0===Gs?void 0:Gs.rect.left)&&void 0!==ws?ws:0}px`, ss.style.top = `${null!==(us=null===(ns=Qs)||void 0===ns?void 0:ns.rect.top)&&void 0!==us?us:0}px`, (0, Ks.pb)(ss.style, Qs), Zs
    }

    function gs(ss) {
      Qs = ss, ls(), (0, Ks.fb)(qs.style, ss, ""), Ms()
    }

    function rs(ss, ws) {
      ss.style.imageRendering = (0, Es.R)(ws.pixelated)
    }

    function Ds(ss, ws) {
      const Gs = (0, cs.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          rs(ss, Ps()), ws()
        })),
        us = (0, bs.I)(ws),
        ns = (0, os.m)(ws);
      return ls(), ks.add(ws), () => {
        Gs(), us(), ns(), ks.delete(ws)
      }
    }
  },
  45249: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      g: () => ms,
      k: () => bs,
      o: () => Fs,
      q: () => Us,
      r: () => ys,
      t: () => Os,
      x: () => Is
    });
    var us = Gs(3021);
    const ns = 8388608,
      cs = 1e3,
      Es = 3e4;
    class Ks extends Error {
      constructor(ss, ws, Gs) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${ws} failed`, Gs), this.stage = ss, this.source = ws, this.name = "ShellImageError"
      }
    }
    async function bs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.D,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return Ps(await os(ss, ws), "string" === typeof ss ? ss : null, Gs)
    }
    async function os(ss, ws) {
      if ("string" !== typeof ss) return ss;
      try {
        return await ws(ss)
      } catch (Gs) {
        throw new Ks("fetch", ss, {
          cause: Gs
        })
      }
    }
    let Zs = null;

    function Us(ss) {
      Zs = ss
    }
    async function Ps(ss, ws, Gs) {
      const us = Zs,
        ns = null === us ? 0 : performance.now();
      let cs, Es = 0;
      try {
        const ws = new Blob([ss.slice()], {
            type: "image/png"
          }),
          ns = createImageBitmap(ws, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            imageOrientation: Gs
          });
        Es = null === us ? 0 : performance.now(), cs = await ns
      } catch (bs) {
        throw new Ks("decode", null !== ws && void 0 !== ws ? ws : `${ss.byteLength} bytes`, {
          cause: bs
        })
      }
      if (null !== us) try {
        us({
          url: ws,
          bytes: ss.byteLength,
          width: cs.width,
          height: cs.height,
          startMs: ns,
          returnedMs: Es,
          resolvedMs: performance.now()
        })
      } catch (os) {
        console.warn("an image decode listener threw", os)
      }
      return cs
    }
    let xs = null;
    const qs = new Map;
    let ks = 1;
    const Qs = new Map,
      Ms = new Map,
      ls = new Map;
    let Cs = null;

    function ms(ss) {
      var ws;
      if (xs = ss, null !== ss) {
        null === (ws = ss.mJs) || void 0 === ws || ws.call(ss, Ds);
        for (const [ws, Gs] of qs) gs(ss, ws, Gs);
        qs.clear()
      }
    }

    function gs(ss, ws, Gs) {
      Qs.has(ws) && void 0 !== ss.DJs ? ss.DJs(ws, Gs) : ss.gJs(ws, Gs)
    }

    function rs(ss, ws) {
      xs ? gs(xs, ss, ws) : qs.set(ss, ws)
    }

    function Ds(ss) {
      const ws = Qs.get(ss);
      void 0 === ws || ws.decoding || (ws.decoding = !0, Ps(ws.bytes, ws.url, ws.orientation).then((Gs => {
        ws.decoding = !1, Qs.get(ss) === ws ? (ws.failures = 0, rs(ss, Gs)) : Gs.close()
      }), (Gs => {
        ws.decoding = !1, ws.failures++, 1 === ws.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, Gs), setTimeout((() => {
          Ds(ss)
        }), Math.min(cs * 2 ** (ws.failures - 1), Es))
      })))
    }

    function ys(ss) {
      const ws = ks++;
      return rs(ws, ss), ws
    }
    async function Fs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us.D,
        ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (cs && "string" === typeof ws && function() {
          if (null === Cs) {
            if ("undefined" === typeof window) return !1;
            let ss = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === ss) try {
              ss = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Cs = "off" !== ss
          }
          return Cs
        }()) {
        const us = function(ss, ws, Gs, us) {
          const ns = `${Gs} ${ss}`,
            cs = Ms.get(ns);
          if (void 0 === cs) {
            const cs = {
              key: ns,
              holders: new Set([us]),
              loaded: zs(ss, ws, Gs, !0)
            };
            return Ms.set(ns, cs), cs.loaded.then((ss => {
              ls.set(ss.id, cs)
            }), (() => {
              Ms.get(ns) === cs && Ms.delete(ns)
            })), cs.loaded
          }
          if (cs.holders.has(us)) return null;
          return cs.holders.add(us), cs.loaded.catch((() => zs(ss, ws, Gs, !0)))
        }(ws, Gs, ns, ss);
        if (null !== us) return us
      }
      return zs(ws, Gs, ns, cs)
    }
    async function zs(ss, ws, Gs, us) {
      const cs = "string" === typeof ss ? ss : null,
        Es = await os(ss, ws),
        Ks = await Ps(Es, cs, Gs),
        {
          width: bs,
          height: Zs
        } = Ks,
        Us = ks++;
      return us && bs * Zs * 4 >= ns && Qs.set(Us, {
        bytes: Es.slice(),
        url: cs,
        orientation: Gs,
        decoding: !1,
        failures: 0
      }), rs(Us, Ks), {
        id: Us,
        width: bs,
        height: Zs
      }
    }

    function Os(ss, ws) {
      const Gs = ls.get(ws);
      void 0 !== Gs && (!Gs.holders.delete(ss) || Gs.holders.size > 0) || es(ws)
    }

    function Is(ss) {
      const ws = ls.get(ss);
      void 0 !== ws && ws.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : es(ss)
    }

    function es(ss) {
      var ws;
      const Gs = ls.get(ss);
      void 0 !== Gs && (ls.delete(ss), Ms.get(Gs.key) === Gs && Ms.delete(Gs.key)), Qs.delete(ss);
      const us = qs.get(ss);
      if (us) return us.close(), void qs.delete(ss);
      null === (ws = xs) || void 0 === ws || ws.yJs(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);