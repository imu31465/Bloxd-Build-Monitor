export const id = 76;
export const ids = [76];
export const modules = {
  39346: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      f: () => Os,
      g: () => hs,
      i: () => zs,
      k: () => Xs
    });
    var ks = ts(715),
      os = ts(2097),
      Es = ts(6665);
    class Ps {
      constructor(ss, Cs) {
        this.width = ss, this.capacity = Cs, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Cs)
      }
      push(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const ts = this.data,
          ks = this.next * this.width;
        for (let os = 0; os < this.width; os++) ts[ks + os] = ss[Cs + os];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const ts = [],
          ks = (this.next - this.size + this.capacity) % this.capacity;
        for (let os = 0; os < this.size; os++) {
          const Es = (ks + os) % this.capacity * this.width;
          this.data[Es + ss] >= Cs && ts.push(Array.from(this.data.subarray(Es, Es + this.width)))
        }
        return ts
      }
      lines() {
        return this.rows().map((ss => ss.join(",")))
      }
    }
    const Os = 16,
      zs = {
        idle: 0,
        Gx: 1,
        uY: 2,
        aY: 3,
        iT: 4
      },
      hs = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      ps = {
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
      xs = 12e3,
      Ds = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      qs = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      fs = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Hs = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ts = ["nowMs", "change", "count"];

    function Ms(ss) {
      return "js" === ss ? ps.jsClient : ps.wasmClient
    }
    class ws {
      constructor() {
        this.steps = new Ps(Os, xs), this.events = new Ps(qs.length, xs), this.frames = new Ps(fs.length, xs), this.cameraSets = new Ps(Es.e, 256), this.changes = new Ps(Ts.length, 256)
      }
    }
    const Xs = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(qs.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(ss, Cs) {
        this.startedClient = ss, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Ms(ss)) : Cs && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(ps.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new ws, null !== this.startedClient && this.changeAt(this.startedAtMs, Ms(this.startedClient), 1))
      }
      step(ss, Cs) {
        var ts;
        ss[Cs + 6] !== zs.iT && (null === (ts = this.rings) || void 0 === ts || ts.steps.push(ss, Cs))
      }
      cameraSet(ss, Cs) {
        var ts;
        null === (ts = this.rings) || void 0 === ts || ts.cameraSets.push(ss, Cs)
      }
      mouseMove(ss, Cs) {
        const ts = this.rings;
        if (null === ts) return;
        const ks = this.sample;
        ks[0] = ss.timeStamp, ks[1] = performance.now(), ks[2] = ss.movementX, ks[3] = ss.movementY, ks[4] = Cs ? 1 : 0, ts.events.push(ks)
      }
      frame(ss, Cs, ts, ks) {
        const os = this.rings;
        if (null === os || ks === hs.none) return;
        const Es = this.sample;
        Es[0] = performance.now(), Es[1] = ss, Es[2] = Cs, Es[3] = ts, Es[4] = ks, os.frames.push(Es)
      }
      change(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), ss, Cs)
      }
      changeAt(ss, Cs, ts) {
        const ks = this.rings;
        if (null === ks) return;
        const os = this.sample;
        os[0] = ss, os[1] = Cs, os[2] = ts, ks.changes.push(os)
      }
      dumpText() {
        var ss, Cs;
        const ts = this.rings;
        return [`look records (${this.startedClient}): ${Ds.join(",")}`, ...null !== (ss = null === ts || void 0 === ts ? void 0 : ts.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${qs.join(",")}`, ...null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.events.lines()) && void 0 !== Cs ? Cs : []].join("\n")
      }
      toJson(ss, Cs) {
        var ts;
        const os = ss - 6e4,
          Es = this.rings,
          Ps = function(ss, Cs) {
            var ts;
            let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Es = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.rows(ks, os)) && void 0 !== ts ? ts : [];
            return {
              columns: Cs,
              fromMs: 0 === Es.length ? null : Es[0][ks],
              rows: Es
            }
          };
        return {
          version: ks.e,
          client: null !== (ts = this.startedClient) && void 0 !== ts ? ts : "not started",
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
          bM: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Cs,
          outcomes: zs,
          frameKinds: hs,
          changes: ps,
          lookSteps: Ps(null === Es || void 0 === Es ? void 0 : Es.steps, Ds),
          mouseMoves: Ps(null === Es || void 0 === Es ? void 0 : Es.events, qs, 1),
          frames: Ps(null === Es || void 0 === Es ? void 0 : Es.frames, fs),
          cameraSets: Ps(null === Es || void 0 === Es ? void 0 : Es.cameraSets, Hs),
          pageChanges: Ps(null === Es || void 0 === Es ? void 0 : Es.changes, Ts)
        }
      }
      save(ss) {
        const Cs = JSON.stringify(this.toJson(performance.now(), ss));
        (0, os.c)(new Blob([Cs], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  11079: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      h: () => Ps,
      i: () => Os,
      l: () => zs
    });
    var ks = ts(14);
    const os = "touchSprintChanged";
    let Es = !0;

    function Ps() {
      return Es
    }

    function Os(ss) {
      ss !== Es && (Es = ss, ks.j.vx(os, ss))
    }

    function zs(ss, Cs) {
      return null !== ss && null !== Cs && ss > Cs
    }
  },
  53939: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      i: () => os
    });
    const ks = ["recording", "freecam", "keyframe"];

    function os() {
      const ss = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(ss[1]) << 32n | BigInt(ss[0])
    }
  },
  44158: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      f: () => zs,
      j: () => Os
    });
    var ks = ts(1478),
      os = ts(44137);
    const Es = new TextDecoder,
      Ps = new TextEncoder;

    function Os(ss, Cs) {
      const ts = ss.queries.entityName(Cs);
      if (ts === os.Fc) return;
      const Ps = ss.memoryData(ss.scratch(), 4 + ts, 4, "entity_name's answer");
      if (!Ps) return;
      const Os = Ps.getUint32(0, !0),
        zs = Es.decode(new Uint8Array(Ps.buffer, Ps.byteOffset + 4, ts));
      return (0, ks.d)(zs, !1, Os === os.Kd ? null : Os)
    }

    function zs(ss, Cs, ts) {
      const ks = Ps.encode(ts);
      if (ks.length > os.Db) return !1;
      const Es = ss.memoryView(Uint8Array, ss.scratch(), ks.length, "has_effect's name");
      return !!Es && (Es.set(ks), 1 === ss.queries.hasEffect(Cs, ks.length))
    }

    function hs(ss, Cs, ts, ks) {
      const Ps = ss.queries.blockData(Cs, ts, ks);
      if (Ps === os.Fc) return;
      const Os = ss.memoryView(Uint8Array, ss.scratch(), Ps, "block_data's answer");
      return Os ? JSON.parse(Es.decode(Os)) : void 0
    }
  },
  36436: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      e: () => zs
    });
    var ks = ts(12);
    const os = 24,
      Es = "farNametags",
      Ps = 1e5;

    function Os() {
      var ss;
      return null === (ss = ks.c.get("showDistantNametags")) || void 0 === ss || ss
    }

    function zs() {
      var ss;
      return null !== (ss = function() {
        const ss = new URLSearchParams(window.location.search).get(Es),
          Cs = null === ss || "" === ss ? NaN : Number(ss);
        return Number.isFinite(Cs) && Cs >= 0 ? Math.min(Cs, Ps) : null
      }()) && void 0 !== ss ? ss : Os() ? 0 : os
    }
  },
  45401: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      blockIdOf: () => qh.b,
      clearWasmCameraScreen: () => ao,
      creativeItemIds: () => vk.creativeItemIds,
      decodeMapSettings: () => Th,
      drainTextRerasters: () => oz.b,
      enchantmentPerksOf: () => vk.enchantmentPerksOf,
      endGameHost: () => Gh,
      followCursorAim: () => Hh,
      followMenuPrefs: () => aE,
      loadAudio: () => uh,
      loadClientGame: () => Sh,
      loadTextIcons: () => oz.f,
      rasterText: () => kz.b,
      readBoardToEdit: () => Dh,
      readDrawCensus: () => Mh.f,
      setTextHost: () => oz.o,
      setTextLocalPlayer: () => oz.r,
      showInCreativeInvenOf: () => vk.showInCreativeInvenOf,
      startGameHost: () => Vh,
      startShellAnalytics: () => hh,
      startSkyFeed: () => Vz,
      textChanged: () => oz.z,
      warmText: () => kz.i,
      wasmCameraScreen: () => Go
    });
    ts(39593);
    var ks = ts(12),
      os = ts(39877),
      Es = ts(42360),
      Ps = ts(14),
      Os = ts(5329),
      zs = ts(39872),
      hs = ts(1528),
      ps = ts(698),
      xs = ts(41318),
      Ds = ts(6656),
      qs = ts(39123),
      fs = ts(44137);
    const Hs = fs.Ib / 4,
      Ts = fs.s.PlaySound,
      Ms = fs.s.SoundReset,
      ws = Ds.fb.ReplayFailed,
      Xs = Ds.fb.RecorderEvent;
    class As {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = ss, this.memory = Cs, this.audio = ts, this.serverIds = new Int32Array(256).fill(fs.Qc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(fs.z.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new fs.Y(ss, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.Fzs(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(ss, Cs) {
        const ts = this.eventView();
        return new Uint8Array(ts.buffer, ts.byteOffset + ss, Cs)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return fs.z.localId(this.apiView, 0)
      }
      localDeaths() {
        return fs.z.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const ss = this.apiView,
          Cs = fs.z.entRenderPtr(ss, 0),
          ts = fs.z.entVisPtr(ss, 0),
          ks = fs.z.entCapacity(ss, 0);
        if (Cs !== this.renderPtr || ts !== this.visPtr || ks !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Cs, this.visPtr = ts, this.capacity = ks, this.renderBuffer = this.buffer;
          const ss = this.memoryView(Float32Array, Cs, ks * Hs, "the render array"),
            os = this.memoryView(Uint8Array, ts, ks, "the visibility array");
          this.renderCapacity = ss && os ? ks : 0, this.render = ss && os ? ss : new Float32Array(0), this.vis = ss && os ? os : new Uint8Array(0)
        }
      }
      memoryView(ss, Cs, ts, ks) {
        try {
          return (0, qs.o)(ss, this.memory().buffer, Cs, ts, ks)
        } catch (os) {
          return this.keepCorruption(os), null
        }
      }
      memoryData(ss, Cs, ts, ks) {
        try {
          return (0, qs.c)(this.memory().buffer, ss, Cs, ts, ks)
        } catch (os) {
          return this.keepCorruption(os), null
        }
      }
      scratchData(ss, Cs) {
        const ts = this.scratch(),
          ks = this.scratchView;
        return (null === ks || void 0 === ks ? void 0 : ks.buffer) === this.memory().buffer && ks.byteOffset === ts && ks.byteLength >= ss ? ks : (this.scratchView = this.memoryData(ts, ss, 8, Cs), this.scratchView)
      }
      reportCorruption(ss) {
        this.keepCorruption(new qs.b(ss))
      }
      keepCorruption(ss) {
        if (!(ss instanceof qs.b)) throw ss;
        this.corruption ??= ss
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(ss, Cs, ts) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: ks,
          len: os
        } = ss;
        this.eventsPtr = ks, this.eventsLen = os, this.eventsBuffer = null;
        const Es = this.eventView();
        for (let hs = 0; hs < os;) {
          const ss = Es.getUint32(hs, !0),
            ts = 65535 & ss,
            ks = ss >>> 16,
            os = hs + Ds.bb;
          if (ts === fs.s.EntitySpawned) {
            var Ps;
            if (ks !== fs.Pb.BYTES) throw ls(ts, hs, ks);
            const ss = fs.Pb.serverId(Es, os);
            this.spawned(ss, fs.Pb.index(Es, os), fs.Pb.kind(Es, os)), null === (Ps = Cs.entityAdded) || void 0 === Ps || Ps.call(Cs, ss)
          } else if ((ts === fs.s.ChunkSlot || ts === fs.s.EntityInfoChanged) && !(0, fs.de)(ts, Es, os, ks, Cs)) throw ls(ts, hs, ks);
          hs = os + (0, Ds.Ce)(ks)
        }
        try {
          var Os;
          null === (Os = Cs.afterPrescan) || void 0 === Os || Os.call(Cs), this.throwCorruption(), !ts() && this.dispatch(ss, Cs, ts) && (this.throwCorruption(), this.applyListener(), Cs.afterWalk(ss.kind)), this.throwCorruption()
        } catch (zs) {
          throw zs instanceof qs.b && (this.corruption ??= zs), zs
        } finally {
          ts() || null !== this.corruption || this.applyDespawns(os, Cs)
        }
      }
      applyDespawns(ss, Cs) {
        const ts = this.eventView();
        for (let os = 0; os < ss;) {
          const ss = ts.getUint32(os, !0),
            Es = os + Ds.bb;
          if ((65535 & ss) === fs.s.EntityDespawned && ss >>> 16 === fs.Pb.BYTES) {
            const ss = fs.Pb.serverId(ts, Es);
            var ks;
            if (this.despawned(ss, fs.Pb.index(ts, Es))) null === (ks = Cs.entityRemoved) || void 0 === ks || ks.call(Cs, ss)
          }
          os = Es + (0, Ds.Ce)(ss >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(ss, Cs, ts) {
        const {
          len: ks,
          net: os,
          netOffsets: Es
        } = ss;
        let Ps = this.eventView(),
          Os = 0;
        for (let ns = 0; ns < ks;) {
          const ss = Ps.getUint32(ns, !0),
            ks = 65535 & ss,
            Vs = ss >>> 16,
            Gs = ns + Ds.bb;
          let as = !1;
          if (Os < os.length && Es[Os] === ns) Cs.netEvent(os[Os]), Os++, as = !0;
          else if (ks === Ds.fb.LocalPlayerBound) {
            var zs;
            if (Vs !== Ds.Pb) throw ls(ks, ns, Vs);
            null === (zs = Cs.localPlayerBound) || void 0 === zs || zs.call(Cs, Ps.getInt32(Gs, !0)), as = !0
          } else if (ks === Ds.fb.LocalHurt) {
            var hs;
            if (Vs !== Ds.Ob) throw ls(ks, ns, Vs);
            null === (hs = Cs.localHurt) || void 0 === hs || hs.call(Cs, Ps.getInt32(Gs, !0), Ps.getFloat32(Gs + 4, !0), Ps.getUint32(Gs + 8, !0)), as = !0
          } else if (ks === Ds.fb.AttackHit) {
            var ps;
            if (Vs !== Ds.e) throw ls(ks, ns, Vs);
            const ss = Ps.getFloat32(Gs, !0),
              ts = Ps.getFloat32(Gs + 4, !0),
              os = Ps.getFloat32(Gs + 8, !0),
              Es = Ps.getUint32(Gs + 12, !0);
            null === (ps = Cs.attackHit) || void 0 === ps || ps.call(Cs, ss, ts, os, 0 !== (Es & Ds.n.Crit), 0 !== (Es & Ds.n.HitSelf))
          } else if (ks === Ds.fb.PhysicsType) {
            var xs;
            if (Vs !== Ds.tc) throw ls(ks, ns, Vs);
            null === (xs = Cs.physicsType) || void 0 === xs || xs.call(Cs, Ps.getUint32(Gs, !0), Ps.getInt32(Gs + 4, !0)), as = !0
          } else if (ks === Ds.fb.VehicleEffect) {
            var qs;
            const ss = vs(Ps, Gs, Vs);
            if (null === ss) throw ls(ks, ns, Vs);
            null === (qs = Cs.vehicleEffect) || void 0 === qs || qs.call(Cs, ss.op, ss.name, ss.icon, ss.level, ss.durationMs), as = !0
          } else if (ks === Ds.fb.ZoomChanged) {
            var Hs;
            if (Vs !== Ds.ie) throw ls(ks, ns, Vs);
            null === (Hs = Cs.zoomChanged) || void 0 === Hs || Hs.call(Cs, Ps.getFloat32(Gs, !0), Ps.getUint8(Gs + 4)), as = !0
          } else if (ks === Ds.fb.ZoomDisabled) {
            var As;
            if (0 !== Vs) throw ls(ks, ns, Vs);
            null === (As = Cs.zoomDisabled) || void 0 === As || As.call(Cs), as = !0
          } else if (ks === Ds.fb.BhopDisabled) {
            var Ss;
            if (0 !== Vs) throw ls(ks, ns, Vs);
            null === (Ss = Cs.bhopDisabled) || void 0 === Ss || Ss.call(Cs), as = !0
          } else if (ks === Ds.fb.GameCamera) {
            var us;
            null === (us = Cs.gameCamera) || void 0 === us || us.call(Cs, new Uint8Array(Ps.buffer, Ps.byteOffset + Gs, Vs).slice()), as = !0
          } else if (ks === fs.s.ChunkSlot || ks === fs.s.EntityInfoChanged);
          else if (ks >= Ts && ks <= Ms) {
            if (this.audio && !this.audio.onAudioEvent(ks, Ps, Gs, Vs)) throw ls(ks, ns, Vs)
          } else if (ks >= ws && ks <= Xs) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(ks, Ps, Gs, Vs)) throw ls(ks, ns, Vs);
              as = !0
            }
          } else if (ks >= fs.dd && ks <= fs.ed && ks !== Ds.fb.EnvLighting) {
            if (!(0, fs.de)(ks, Ps, Gs, Vs, Cs)) throw ls(ks, ns, Vs);
            as = !0
          }
          if (as) {
            if (ts()) return !1;
            Ps = this.eventView()
          }
          ns = Gs + (0, Ds.Ce)(Vs)
        }
        return !ts()
      }
      applyListener() {
        var ss;
        if (!this.audio) return;
        const Cs = fs.z.audioViewPtr(this.apiView, 0),
          ts = this.memory().buffer;
        let ks = this.audioView;
        (null === (ss = ks) || void 0 === ss ? void 0 : ss.buffer) === ts && ks.byteOffset === Cs || (ks = (0, qs.c)(ts, Cs, fs.A.BYTES, 8, "the audio view"), this.audioView = ks), ks && this.audio.applyListener(ks)
      }
      indexOf(ss) {
        return this.indexById.get("number" === typeof ss ? ss : +ss)
      }
      isLocal(ss) {
        return ss !== fs.Qc && ss === fs.z.localId(this.apiView, 0)
      }
      cV(ss) {
        const Cs = [0, 0, 0];
        return this.readPosition("number" === typeof ss ? ss : +ss, Cs) ? Cs : null
      }
      readPosition(ss, Cs) {
        const ts = this.apiView;
        if (void 0 !== this.indexById.get(ss) && this.isLocal(ss)) {
          for (let ss = 0; ss < 3; ss++) Cs[ss] = fs.z.localPos(ts, 0, ss);
          return !0
        }
        return this.readDrawnPosition(ss, Cs)
      }
      readDrawnPosition(ss, Cs) {
        const ts = this.apiView,
          ks = this.indexById.get(ss);
        if (void 0 === ks || ks >= this.renderCapacity) return Cs[0] = Cs[1] = Cs[2] = NaN, !1;
        const os = ks * Hs;
        for (let Es = 0; Es < 3; Es++) Cs[Es] = this.render[os + Es] + fs.z.origin(ts, 0, Es);
        return !0
      }
      checkValid(ss) {
        return void 0 !== this.indexOf(ss)
      }
      isAlive(ss) {
        const Cs = this.indexOf(ss);
        if (void 0 === Cs) return null;
        if (this.ensureViews(), Cs >= this.renderCapacity) return null;
        const ts = this.vis[Cs];
        return 0 === ts ? null : 0 !== (ts & fs.ae.Alive)
      }
      getEntityType(ss) {
        const Cs = this.indexOf(ss);
        return void 0 === Cs ? this.isLocal("number" === typeof ss ? ss : +ss) ? "Player" : null : us(this.kinds[Cs])
      }
      spawned(ss, Cs, ts) {
        if (Cs >= 1048576) throw new qs.b(`entity ${ss} spawned at index ${Cs}`);
        this.ensureIndex(Cs), this.serverIds[Cs] === ss && null !== this.idStr[Cs] || (this.idStr[Cs] = String(ss)), this.serverIds[Cs] = ss, this.kinds[Cs] = ts, this.indexById.set(ss, Cs)
      }
      despawned(ss, Cs) {
        let ts = !1;
        return this.indexById.get(ss) === Cs && (this.indexById.delete(ss), ts = !0), Cs < this.serverIds.length && this.serverIds[Cs] === ss && (this.serverIds[Cs] = fs.Qc, this.kinds[Cs] = 0, this.idStr[Cs] = null), ts
      }
      ensureIndex(ss) {
        const Cs = this.serverIds.length;
        if (ss < Cs) return;
        let ts = 2 * Cs;
        for (; ts <= ss;) ts *= 2;
        const ks = new Int32Array(ts).fill(fs.Qc);
        ks.set(this.serverIds), this.serverIds = ks;
        const os = new Uint16Array(ts);
        os.set(this.kinds), this.kinds = os;
        for (let Es = Cs; Es < ts; Es++) this.idStr.push(null)
      }
      eventView() {
        const ss = this.memory().buffer;
        return ss !== this.eventsBuffer && (this.eventsBuffer = ss, this.events = new DataView(ss, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const ss = this.memory().buffer;
        this.buffer = ss, this.viewPtr < 0 && (this.viewPtr = this.core.lOs()), this.view = new DataView(ss, this.viewPtr, fs.z.BYTES), this.rereadDirectory()
      }
    }

    function Ss(ss) {
      return ss >>> fs.e === fs.w.Item
    }

    function us(ss) {
      var Cs, ts;
      const ks = ss & fs.f;
      switch (ss >>> fs.e) {
        case fs.w.Lifeform:
          return null !== (Cs = ps.i[ks]) && void 0 !== Cs ? Cs : null;
        case fs.w.Throwable:
          return null !== (ts = xs.i[ks]) && void 0 !== ts ? ts : null;
        case fs.w.Mesh:
          return "Mesh";
        case fs.w.Audio:
          return "AudioEntity";
        case fs.w.Item:
          return "Item";
        default:
          return null
      }
    }
    const ns = new TextDecoder;

    function vs(ss, Cs, ts) {
      if (ts < Ds.Qd.HEAD_BYTES) return null;
      const ks = ss.getUint32(Cs, !0),
        os = ss.getUint32(Cs + 20, !0),
        Es = ss.getUint32(Cs + 24, !0),
        Ps = Ds.Qd.HEAD_BYTES + (0, Ds.Ce)(os);
      if (ks !== Ds.Qd.UPDATE && ks !== Ds.Qd.REMOVE || os > ts || Ps + Es > ts) return null;
      const Os = (ts, ks) => ns.decode(new Uint8Array(ss.buffer, ss.byteOffset + Cs + ts, ks)),
        zs = ss.getFloat64(Cs + 12, !0);
      return {
        op: ks,
        level: ss.getFloat64(Cs + 4, !0),
        durationMs: Number.isNaN(zs) ? null : zs,
        name: Os(Ds.Qd.HEAD_BYTES, os),
        icon: Os(Ps, Es)
      }
    }

    function ls(ss, Cs, ts) {
      return new qs.b(`event ${ss} at ${Cs} of ${ts} bytes`)
    }
    var Vs = ts(8381),
      Gs = ts(404),
      as = ts(380),
      Fs = ts(42355),
      Bs = ts(39904),
      bs = ts(2366),
      cs = ts(44410),
      Ks = ts(2291),
      Rs = ts(39778),
      Ls = ts(42403),
      gs = ts(42384),
      Us = ts(42369),
      ys = ts(44181),
      Ws = ts(3816),
      is = ts(42395);

    function rs(ss) {
      if (!(0, is.h)(ss)) return null;
      const Cs = Number(ss);
      return (0 | Cs) === Cs ? Cs : null
    }
    class Zs {
      constructor(ss) {
        this.api = ss, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, Us.k)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.ss = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = fs.Qc, this.localName = String(fs.Qc)
      }
      readView() {
        this.defaultPoseRead = !1, this.ss = null;
        const ss = this.api.queries.directorView() >= fs.xb.BYTES ? this.api.scratchData(fs.xb.BYTES, "the director's view") : null;
        null !== ss && (this.defaultFov = (0, Ks.C)(fs.xb.fov(ss, 0)), this.baseFov = (0, Ks.C)(fs.xb.baseFov(ss, 0)), this.aspect = fs.xb.aspect(ss, 0), this.bodyHeading = fs.xb.bodyHeading(ss, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(ss) {
        this.viewHeading = ss
      }
      get localPlayerId() {
        const ss = fs.z.localId(this.api.apiView, 0);
        return ss !== this.localId && (this.localId = ss, this.localName = String(ss)), this.localName
      }
      getEntityPosition(ss) {
        return this.readEntity(ss) ? this.entityFeet : null
      }
      getEntityAimPoint(ss) {
        return this.readEntity(ss) ? this.entityAim : null
      }
      getEntityHeading(ss) {
        const Cs = rs(ss);
        if (null === Cs) return null;
        const ts = fs.z.localId(this.api.apiView, 0);
        return Cs === ts && ts !== fs.Qc ? this.viewHeading : this.readEntity(ss) ? this.entityHeading : null
      }
      getEntityPitch(ss) {
        return this.readEntity(ss) ? this.entityPitch : null
      }
      getEntityLookHeading(ss) {
        return this.readEntity(ss) ? this.entityLookHeading : null
      }
      raycastTerrain(ss, Cs, ts) {
        const ks = this.api.queries.cameraSweep(ss[0], ss[1], ss[2], Cs[0], Cs[1], Cs[2], ts);
        return ks < ts - 1e-6 ? ks : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const ss = this.defaultPose;
        ss.fov = this.defaultFov;
        const Cs = this.api.queries.directorDefaultPose() >= fs.mb.BYTES ? this.api.scratchData(fs.mb.BYTES, "the director's default pose") : null;
        if (null === Cs) return ss;
        for (let ts = 0; ts < 3; ts++) ss.position[ts] = fs.mb.eye(Cs, 0, ts);
        return ss.heading = fs.mb.heading(Cs, 0), ss.pitch = fs.mb.pitch(Cs, 0), ss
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
        const Cs = rs(ss);
        if (null === Cs) return !1;
        if (Cs === this.ss) return this.entityLive;
        this.ss = Cs;
        const ts = this.api.queries.directorEntity(Cs) >= fs.qb.BYTES ? this.api.scratchData(fs.qb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== ts, null === ts) return !1;
        for (let Es = 0; Es < 3; Es++) this.entityFeet[Es] = fs.qb.feet(ts, 0, Es), this.entityAim[Es] = this.entityFeet[Es];
        this.entityAim[1] += fs.qb.eyeHeight(ts, 0), this.entityHeading = fs.qb.heading(ts, 0);
        const ks = fs.qb.pitch(ts, 0);
        this.entityPitch = Number.isNaN(ks) ? null : ks;
        const os = fs.qb.lookHeading(ts, 0);
        return this.entityLookHeading = Number.isNaN(os) ? null : os, !0
      }
    }
    const Qs = {
        mode: "default"
      },
      Is = {
        show: () => {},
        clear: () => {}
      };

    function Ys() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class ds {
      constructor(ss) {
        this.options = ss, this.OD = void 0, this.director = void 0, this.latest = Qs, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          gJ: 0,
          WJ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = fs.kb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.FT = new Int32Array(3 * fs.Gd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * fs.Gd), this.OD = new Zs(ss.api), this.director = new gs.d(this.OD)
      }
      settingsChanged(ss) {
        let Cs = Qs;
        if (ss.length > 0) try {
          Cs = (0, ys.b)(ss)
        } catch {}
        this.latest = Cs, this.pending = Cs
      }
      call(ss, Cs, ts, ks, os, Es) {
        var Ps, Os;
        this.holding = !1;
        const zs = this.answeredPose && 0 === (ks & fs.tb.Held);
        let hs;
        try {
          hs = this.answer(ss, Cs, ts, ks, os, Es), this.threw = !1
        } catch (ps) {
          this.options.reportError(ps);
          hs = !this.threw && this.answeredPose && !zs ? this.sendLastPose() : fs.kb.None, this.threw = !0
        }
        return this.answeredPose = hs !== fs.kb.None, this.holding = this.answeredPose && !zs, null === (Ps = (Os = this.options).showFacing) || void 0 === Ps || Ps.call(Os, this.holding ? this.facing : null), hs
      }
      holdsView() {
        return this.holding
      }
      answer(ss, Cs, ts, ks, os, Es) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          OD: Ps
        } = this;
        Ps.readView();
        if (0 !== (ks & fs.tb.Held) || Ps.setViewHeading((0, Rs.A)(Ps.bodyHeading)), void 0 !== this.pending) {
          const ss = this.pending;
          this.pending = void 0, this.director.setSettings(ss), this.syncShownSettings()
        }
        this.readLook((0, Ws.h)(Cs), (0, Ws.h)(ts), ks, (0, Ws.h)(os), (0, Ws.h)(Es));
        const Os = this.director.update(ss / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Os) return fs.kb.None;
        const zs = this.lastPose;
        return (0, Us.j)(Os.position, zs.position), zs.heading = (0, Rs.A)(Os.heading), zs.pitch = (0, Rs.h)(Os.pitch), zs.fovRadians = (0, Ks.k)(Os.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return fs.kb.Pose;
        switch (this.facing) {
          case "camera":
            return fs.kb.FaceCamera;
          case "cursor":
            return fs.kb.FaceCursor;
          default:
            return fs.kb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: ss,
          heading: Cs,
          pitch: ts,
          fovRadians: ks
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(ss[0], ss[1], ss[2], Cs, ts, ks) ? fs.kb.None : this.lastAnswer
      }
      afterFrame(ss) {
        ss ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = Qs, this.idle()
      }
      restart() {
        const ss = this.holding;
        this.idle(), this.holding = ss
      }
      idle() {
        var ss, Cs;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new gs.d(this.OD), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ss = (Cs = this.options).showFacing) || void 0 === ss || ss.call(Cs, null), this.setCentres(0)
      }
      syncShownSettings() {
        const ss = this.director.getSettings();
        if (ss === this.shownSettings) return;
        this.shownSettings = ss;
        const Cs = (0, Ls.g)(ss);
        this.facing = Cs.facing, this.mouseTurns = Cs.mouseTurns
      }
      readLook(ss, Cs, ts, ks, os) {
        const Es = this.look,
          Ps = 0 !== (ts & fs.tb.LookPointed);
        if (null === this.mouseTurns && !Ps) return Es.gJ = 0, Es.WJ = 0, void(Es.pointedAt = void 0);
        let Os;
        Ps && (this.pointedAt.heading = ks, this.pointedAt.pitch = os, Os = this.pointedAt);
        const {
          OD: zs
        } = this;
        zs.setViewHeading((0, Ls.c)(zs.getViewHeading(), ss, Cs, Os, "look" === this.mouseTurns, Es))
      }
      writeCentres(ss) {
        const Cs = this.next,
          ts = Math.min(ss.length, fs.Gd);
        for (let ks = 0; ks < ts; ks++)
          for (let ts = 0; ts < 3; ts++) Cs[3 * ks + ts] = Math.floor(ss[ks][ts] / fs.D);
        this.setCentres(ts)
      }
      setCentres(ss) {
        const {
          FT: Cs,
          next: ts
        } = this;
        let ks = ss === this.centresLen;
        for (let os = 0; ks && os < 3 * ss; os++) ks = Cs[os] === ts[os];
        ks || (Cs.fill(0), Cs.set(ts.subarray(0, 3 * ss)), this.centresLen = ss, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const ss = this.options.cmd();
        null !== ss && (0, fs.Hf)(ss, 0, this.FT, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var ss, Cs, ts;
        return null !== (ss = null === (Cs = (ts = this.options).screen) || void 0 === Cs ? void 0 : Cs.call(ts)) && void 0 !== ss ? ss : Is
      }
      hidden() {
        var ss;
        return (null !== (ss = this.options.isPageHidden) && void 0 !== ss ? ss : Ys)()
      }
      now() {
        var ss, Cs, ts;
        return null !== (ss = null === (Cs = (ts = this.options).now) || void 0 === Cs ? void 0 : Cs.call(ts)) && void 0 !== ss ? ss : performance.now()
      }
    }
    var es = ts(42286),
      Ns = ts(39132);
    const ms = fs.D * fs.D * fs.D,
      sC = Math.log2(fs.D),
      CC = fs.D - 1,
      tC = 65535,
      kC = fs.R.BYTES / 4,
      oC = new Uint16Array(ms);

    function EC(ss, Cs, ts) {
      return ss * fs.D * fs.D + Cs * fs.D + ts
    }
    class PC {
      constructor(ss) {
        this.chunk = ss
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(ss, Cs, ts) {
        return EC(ss, Cs, ts)
      }
    }
    class OC {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class zC {
      constructor(ss, Cs, ts, ks) {
        this.table = ss, this.slot = Cs, this.generation = ts, this.epoch = ks, this.Xq = new PC(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = oC, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get vH() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Tf() {
        const ss = this.gameVoxels(),
          Cs = this.layers ??= new Uint16Array(fs.D);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let ts = 0; 0 !== this.staleLayers; ts++) {
          const ks = 1 << ts;
          0 !== (this.staleLayers & ks) && (this.staleLayers &= ~ks, Cs[ts] = hC(ss, ts))
        }
        return Cs
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const ss = this.voxelData(),
          Cs = this.writes;
        if (null === Cs || 0 === Cs.ids.size) return ss;
        if (Cs.from !== ss) {
          const ts = Cs.patched ??= new Uint16Array(ms);
          ts.set(ss);
          for (const [ss, ks] of Cs.ids) ts[ss] = ks;
          Cs.from = ss
        }
        return Cs.patched
      }
      written(ss) {
        var Cs;
        return null === (Cs = this.writes) || void 0 === Cs ? void 0 : Cs.ids.get(ss)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(ss, Cs, ts) {
        const ks = this.writes ??= new OC;
        ks.ids.set(ss, Cs), ts && ks.cleared.add(ss), null !== ks.from && (ks.patched[ss] = Cs);
        const os = 1 << (ss >> sC & CC);
        ks.layers |= os, this.staleLayers |= os, this.writeCount++
      }
      clearWrites() {
        const ss = this.writes;
        null !== ss && (this.staleLayers |= ss.layers, ss.ids.clear(), ss.cleared.clear(), ss.layers = 0, ss.from = null)
      }
      dataCleared(ss) {
        var Cs;
        return !0 === (null === (Cs = this.writes) || void 0 === Cs ? void 0 : Cs.cleared.has(ss))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const ss = this.table.slotWords(),
          Cs = this.slot * kC;
        if (this.epoch !== this.table.epoch || Cs + kC > ss.length || 0 === ss[Cs + 3] || ss[Cs + 2] !== this.generation) return this.data = oC, this.dataPtr = 0, oC;
        this.version = ss[Cs + 1];
        const ts = ss[Cs + 0],
          ks = ss.buffer;
        return ts === this.dataPtr && ks === this.dataBuffer || (this.dataPtr = ts, this.dataBuffer = ks, this.data = this.table.voxelsAt(ks, ts)), this.data
      }
    }

    function hC(ss, Cs) {
      const ts = ss[Cs * fs.D];
      for (let ks = 0; ks < fs.D; ks++) {
        const os = EC(ks, Cs, 0);
        for (let Cs = 0; Cs < fs.D; Cs++)
          if (ss[os + Cs] !== ts) return tC
      }
      return ts
    }
    const pC = new Uint32Array(0);

    function xC(ss, Cs, ts) {
      return EC(ss & CC, Cs & CC, ts & CC)
    }
    class DC {
      constructor(ss, Cs) {
        this.memory = ss, this.apiView = Cs, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = pC, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = pC, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(ss, Cs, ts, ks, os, Es) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Es === fs.T.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Es !== fs.T.Stored && Es !== fs.T.Unloaded) throw new qs.b(`ChunkSlot flags ${Es}`);
        const Ps = (0, Ns.d)(ss, Cs, ts);
        if (Ps < 0) return;
        if (Es === fs.T.Unloaded) return void this.chunks.delete(Ps);
        const Os = this.chunks.get(Ps);
        (null === Os || void 0 === Os ? void 0 : Os.slot) === ks && Os.generation === os || this.chunks.set(Ps, new zC(this, ks, os, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const ss = this.apiView(),
          Cs = fs.z.chunkSlotsPtr(ss, 0),
          ts = fs.z.chunkSlotsLen(ss, 0);
        Cs === this.slotsPtr && ts === this.slotsLen || (this.slotsPtr = Cs, this.slotsLen = ts, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const ss = this.apiView(),
          Cs = fs.z.walkThroughPtr(ss, 0),
          ts = fs.z.walkThroughLen(ss, 0);
        Cs === this.walkPtr && ts === this.walkLen || (this.walkPtr = Cs, this.walkLen = ts, this.walkBuffer = null, this.walkWords())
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
        var Cs;
        ss !== this.slotsBuffer && (this.slotsBuffer = ss, this.slots = null !== (Cs = (0, qs.o)(Uint32Array, ss, this.slotsPtr, this.slotsLen * kC, "the chunk directory")) && void 0 !== Cs ? Cs : pC);
        return this.slots
      }
      voxelsAt(ss, Cs) {
        try {
          var ts;
          return null !== (ts = (0, qs.o)(Uint16Array, ss, Cs, ms, "a chunk's voxels")) && void 0 !== ts ? ts : oC
        } catch (ks) {
          if (!(ks instanceof qs.b)) throw ks;
          return this.corruption ??= ks, oC
        }
      }
      chunk(ss, Cs, ts) {
        var ks;
        return null !== (ks = this.chunks.get((0, Ns.d)(ss, Cs, ts))) && void 0 !== ks ? ks : null
      }
      isLoaded(ss, Cs, ts) {
        return void 0 !== this.chunkAt(Math.floor(ss), Math.floor(Cs), Math.floor(ts))
      }
      Yp(ss, Cs, ts) {
        var ks;
        const os = Math.floor(ss),
          Es = Math.floor(Cs),
          Ps = Math.floor(ts),
          Os = this.chunkAt(os, Es, Ps);
        if (!Os) return 0;
        const zs = xC(os, Es, Ps);
        return null !== (ks = Os.written(zs)) && void 0 !== ks ? ks : Os.voxelData()[zs]
      }
      setOverlay(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Es = this.chunkAt(ss, Cs, ts);
        return !!Es && (Es.hasWrites() || this.written.push(Es), Es.write(xC(ss, Cs, ts), ks, os), !0)
      }
      version(ss, Cs, ts) {
        var ks, os;
        return null !== (ks = null === (os = this.chunks.get((0, Ns.d)(ss, Cs, ts))) || void 0 === os ? void 0 : os.vH) && void 0 !== ks ? ks : null
      }
      scan(ss, Cs, ts, ks, os, Es, Ps, Os) {
        const zs = fs.D;
        let hs = 0;
        for (let ps = Math.floor(Cs / zs); ps * zs < os; ps++) {
          const xs = ps * zs,
            Ds = Math.min(os - xs, zs);
          for (let os = Math.floor(ss / zs); os * zs < ks; os++) {
            const qs = os * zs,
              fs = Math.min(ks - qs, zs);
            for (let ks = Math.floor(ts / zs); ks * zs < Es; ks++) {
              const Hs = this.chunks.get((0, Ns.d)(os, ps, ks));
              if (!Hs) continue;
              const Ts = ks * zs,
                Ms = Math.max(ts - Ts, 0),
                ws = Math.min(Es - Ts, zs),
                Xs = Hs.Tf,
                As = Hs.gameVoxels();
              for (let ts = Math.max(Cs - xs, 0); ts < Ds; ts++) {
                const Cs = Xs[ts];
                if (Cs === tC || 0 !== Ps[Cs]) {
                  hs++;
                  for (let Cs = Math.max(ss - qs, 0); Cs < fs; Cs++) {
                    const ss = EC(Cs, ts, 0);
                    for (let ks = Ms; ks < ws; ks++) {
                      const os = As[ss + ks];
                      0 !== Ps[os] && Os.push(qs + Cs, xs + ts, Ts + ks, os)
                    }
                  }
                }
              }
            }
          }
        }
        return hs
      }
      columnTops(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        (0, es.b)(((ss, Cs, ts) => {
          var ks;
          return null !== (ks = this.chunks.get((0, Ns.d)(ss, Cs, ts))) && void 0 !== ks ? ks : null
        }), tC, ss, Cs, ts, ks, os, Es, Ps, Os, zs)
      }
      dataCleared(ss, Cs, ts) {
        var ks;
        const os = Math.floor(ss),
          Es = Math.floor(Cs),
          Ps = Math.floor(ts);
        return !0 === (null === (ks = this.chunkAt(os, Es, Ps)) || void 0 === ks ? void 0 : ks.dataCleared(xC(os, Es, Ps)))
      }
      isWalkThrough(ss) {
        if (!Number.isInteger(ss) || ss < 0 || ss > 65535) return !1;
        const Cs = this.walkWords(),
          ts = ss >>> 5;
        return ts < Cs.length && 1 === (Cs[ts] >>> (31 & ss) & 1)
      }
      walkWords() {
        const ss = this.memory().buffer;
        var Cs;
        ss !== this.walkBuffer && (this.walkBuffer = ss, this.walk = null !== (Cs = (0, qs.o)(Uint32Array, ss, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Cs ? Cs : pC);
        return this.walk
      }
      chunkAt(ss, Cs, ts) {
        if ((0 | ss) !== ss || (0 | Cs) !== Cs || (0 | ts) !== ts) return;
        const ks = (0, Ns.d)(ss >> sC, Cs >> sC, ts >> sC);
        return ks !== this.lastKey && (this.lastKey = ks, this.lastChunk = this.chunks.get(ks)), this.lastChunk
      }
    }
    var qC = ts(41647),
      fC = ts(40887),
      HC = ts(41302),
      TC = ts(39467),
      MC = ts(39754),
      wC = ts(36448),
      XC = ts(42291),
      AC = ts(42299),
      SC = ts(39462),
      uC = ts(831);
    const nC = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      vC = [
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
      lC = vC.map((ss => {
        let [Cs] = ss;
        return Cs
      })),
      VC = Uint8Array.from(vC, (ss => {
        let [, Cs] = ss;
        return Cs
      })),
      GC = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      aC = 8,
      FC = [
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
    var BC = ts(39390),
      bC = ts(39421),
      cC = ts(4391),
      KC = ts(39456),
      RC = ts(42143),
      LC = ts(39414),
      gC = ts(857);
    class UC {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gC.d;
        this.sound = ss, this.onError = Cs, this.idle = ts, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = ss => {
          this.cancelIdle = null;
          try {
            if (ss.timeRemaining() >= 1) {
              let ss = this.queue.shift();
              for (; void 0 !== ss && !this.load(ss);) ss = this.queue.shift()
            }
          } catch (Cs) {
            this.onError(Cs)
          } finally {
            this.schedule()
          }
        }
      }
      preload(ss) {
        const Cs = [...ss].sort(((ss, Cs) => ss - Cs));
        for (const ts of Cs) this.asked.has(ts) || (this.asked.add(ts), this.queue.push(ts));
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
        const Cs = this.sound(ss, !1),
          ts = this.sound(ss, !0),
          [ks, os] = "unloaded" === Cs.state() && "unloaded" !== ts.state() ? [ts, Cs] : [Cs, ts],
          Es = this.gen,
          Ps = () => {
            try {
              Es === this.gen && "unloaded" === os.state() && os.load()
            } catch (ss) {
              this.onError(ss)
            }
          },
          Os = ks.state();
        return "unloaded" === Os ? (ks.once("load", Ps), ks.load(), !0) : "unloaded" === os.state() && ("loading" === Os ? (ks.once("load", Ps), !1) : (os.load(), !0))
      }
    }
    var yC = ts(44294);

    function WC(ss) {
      var Cs;
      const ts = function(ss) {
        let Cs = 0,
          ts = lC.length;
        for (; Cs < ts;) {
          const ks = Cs + ts >>> 1;
          lC[ks] < ss ? Cs = ks + 1 : ts = ks
        }
        return Cs
      }(ss);
      if ("" === ss || null === (Cs = lC[ts]) || void 0 === Cs || !Cs.startsWith(ss)) return null;
      if (lC[ts] === ss) return [ts, 1];
      let ks = ts + 1;
      for (; ks < lC.length && lC[ks].startsWith(ss);) ks++;
      return [ts, ks - ts]
    }

    function iC(ss) {
      let [Cs, ts] = ss, ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === ts ? Cs : Cs + Math.floor(ks() * ts)
    }

    function rC(ss) {
      for (const Cs of FC)
        if (Cs[0] <= ss && ss < Cs[0] + Cs[1]) return Cs;
      return null
    }

    function ZC(ss) {
      const Cs = [];
      for (const ts of ss) {
        const ss = WC(ts);
        if (null !== ss)
          for (let ts = ss[0]; ts < ss[0] + ss[1]; ts++) Cs.push(ts)
      }
      return Cs
    }

    function QC(ss) {
      const Cs = [];
      for (let ts = 0; ts < VC.length; ts++) VC[ts] === ss && Cs.push(ts);
      return Cs
    }
    const JC = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      IC = uC.f.yM * uC.f.playerEyeToHeightRatio,
      YC = [0, 0, -1, 0, 1, 0],
      dC = nC.indexOf("note");

    function eC(ss) {
      return ss >= 0 ? Math.min(1, ss) : 0
    }
    class NC {
      constructor(ss, Cs, ts, ks, os) {
        this.group = ss, this.loudness = Cs, this.startMs = ts, this.howl = ks, this.host = os, this.id = 0, this.direct = !1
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
    class mC {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          ks = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = ss, this.listener = Cs, this.now = ts, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new LC.c, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: ss => this.aliveVoice(ss),
          started: ss => this.started.has(ss),
          drop: ss => {
            var Cs;
            null === (Cs = this.live.get(ss)) || void 0 === Cs || Cs.howl.stop(ss), this.forget(ss)
          }
        }, this.handlers = {
          playSound: (ss, Cs, ts, ks, os, Es, Ps, Os, zs) => {
            if (ks >= lC.length) return;
            const hs = 0 !== (os & fs.Ud.Loop);
            (0, cC.p)("audio") && lC[ks].startsWith("water") && (0, cC.k)("audio", `water: play ${lC[ks]} volume ${Ps.toFixed(2)}${hs?" loop":""}${os&fs.Ud.TwoD?"":" spatial (not the local player's)"}`), os & fs.Ud.TwoD ? this.start(ks, !1, Ps, Es, Os, hs, rC(ks)) : this.startSpatial(ks, Ps, Es, Os, hs, ss, Cs, ts, zs, this.earDistSq(ss, Cs, ts), rC(ks))
          },
          soundPos: (ss, Cs, ts, ks) => {
            const os = this.core.get(ks);
            var Es;
            void 0 !== os && (null === (Es = this.live.get(os)) || void 0 === Es || Es.howl.pos(ts, Cs, ss, os))
          },
          soundSet: (ss, Cs, ts, ks) => {
            const os = this.core.get(ss),
              Es = void 0 === os ? void 0 : this.live.get(os);
            void 0 !== os && Es && (this.setRel(os, Cs), Es.rate = ts, Es.howl.rate(ts, os), Es.spatial && Es.howl.pannerAttr({
              refDistance: ks
            }, os))
          },
          soundFade: (ss, Cs, ts, ks) => {
            const os = this.core.get(ss);
            void 0 !== os && this.fade(os, Cs, ts, 0 !== (ks & fs.Sd.StopAfter))
          },
          soundStop: ss => {
            const Cs = this.core.get(ss);
            var ts;
            void 0 !== Cs && (null === (ts = this.live.get(Cs)) || void 0 === ts || ts.howl.stop(Cs), this.forget(Cs))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new UC(((ss, Cs) => this.howl(ss, Cs)), (ss => {
          this.errors++, console.error("Audio preload failed", ss)
        }), ks)
      }
      preload(ss) {
        this.loader.preload(ss)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let ss = 0; ss < lC.length; ss++) {
          if (bC.d.has(nC[VC[ss]])) continue;
          const Cs = [];
          for (const ts of [!1, !0]) {
            const ks = jC(ss, ts),
              os = this.howls.get(ks);
            void 0 !== os && "loading" !== os.state() && Cs.push({
              key: ks,
              howl: os
            })
          }
          if (Cs.some((ss => {
              let {
                howl: Cs
              } = ss;
              return "loaded" === Cs.state()
            })))
            for (const {
                key: ss,
                howl: ts
              }
              of Cs) this.howls.delete(ss), "loaded" === ts.state() ? (0, BC.e)(ts) : ts.unload()
        }
      }
      onAudioEvent(ss, Cs, ts, ks) {
        if (ss < fs.s.PlaySound || ss > fs.s.SoundReset) return !1;
        try {
          return (0, fs.de)(ss, Cs, ts, ks, this.handlers)
        } catch (os) {
          return this.errors++, console.error("Audio event failed", os), !0
        }
      }
      applyListener(ss) {
        const Cs = 0 !== fs.A.underwater(ss, 0);
        Cs !== this.underwater && (this.underwater = Cs, this.listener.muffle(Cs));
        const ts = 0 !== fs.A.waterNear(ss, 0);
        if (ts !== this.waterNear && (this.waterNear = ts, ts)) try {
          for (const ss of ZC(RC.b)) {
            const Cs = this.howl(ss, !1);
            "unloaded" === Cs.state() && Cs.load()
          }
        } catch (Es) {
          this.errors++, console.error("Audio preload failed", Es)
        }
        const ks = this.nextPose;
        for (let Ps = 0; Ps < 3; Ps++) ks[2 - Ps] = fs.A.listener(ss, 0, Ps), ks[5 - Ps] = fs.A.forward(ss, 0, Ps), ks[8 - Ps] = fs.A.up(ss, 0, Ps);
        0 === ks[3] && 0 === ks[4] && 0 === ks[5] && ks.set(this.posed ? this.pose.subarray(3) : YC, 3);
        for (let Ps = 0; Ps < 9; Ps++)
          if (!Number.isFinite(ks[Ps])) return;
        const os = this.pose;
        if (this.posed) {
          let ss = !0;
          for (let Cs = 0; Cs < 9 && ss; Cs++) ss = ks[Cs] === os[Cs];
          if (ss) return
        }
        this.listener.apply(ks) && (os.set(ks), this.posed = !0)
      }
      playGame(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = WC(ss);
        if (null === Os) return yC.c;
        const zs = iC(Os),
          hs = Os[1] > 1 ? Os : null;
        if (!ts) {
          const {
            howl: ss,
            id: ts
          } = this.start(zs, !1, Cs, 0, 1, Ps, hs);
          return this.gameSound(ss, ts, !1)
        }
        const ps = ts[0],
          xs = ts[1] + IC,
          Ds = ts[2];
        if (!Number.isFinite(ps) || !Number.isFinite(xs) || !Number.isFinite(Ds)) return yC.c;
        let qs;
        if (ks) {
          const ss = ps - ks[0],
            Cs = xs - ks[1],
            ts = Ds - ks[2];
          if (qs = ss * ss + Cs * Cs + ts * ts, qs > os * os) return yC.c
        } else qs = this.earDistSq(ps, xs, Ds);
        const fs = this.startSpatial(zs, Cs, 0, 1, Ps, ps, xs, Ds, Es, qs, hs);
        return fs ? this.gameSound(fs.howl, fs.id, !0) : yC.c
      }
      setMaster(ss, Cs) {
        this.level = eC(ss);
        const ts = Cs ? this.level : 0;
        if (ts !== this.master) {
          this.master = ts;
          for (const [ss, Cs] of this.live) Cs.fadeMs = 0, Cs.gain = Cs.rel * this.master, Cs.howl.volume(Cs.gain, ss)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Cs of [...this.core.values()]) {
          var ss;
          null === (ss = this.live.get(Cs)) || void 0 === ss || ss.howl.stop(Cs)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [ss, Cs] of [...this.live]) Cs.howl.stop(ss), this.forget(ss);
        this.core.clear()
      }
      gameSound(ss, Cs, ts) {
        const ks = {
          stop: () => (this.live.has(Cs) && ss.stop(Cs), ks),
          fade: (ss, ts, os) => {
            var Es, Ps;
            const Os = this.level > 0 ? ts / this.level : ts > 0 && null !== (Es = null === (Ps = this.live.get(Cs)) || void 0 === Ps ? void 0 : Ps.rel) && void 0 !== Es ? Es : 0;
            return this.fade(Cs, Os, os, !1), ks
          },
          rate: ts => {
            const os = this.live.get(Cs);
            return os && (os.rate = function(ss) {
              return ss > 0 && ss < 1 / 0 ? ss : 1
            }(ts), ss.rate(os.rate, Cs)), ks
          },
          getVolume: () => {
            var ss, ts;
            return (null !== (ss = null === (ts = this.live.get(Cs)) || void 0 === ts ? void 0 : ts.rel) && void 0 !== ss ? ss : 0) * this.level
          },
          getRelativeVolume: () => {
            var ss, ts;
            return null !== (ss = null === (ts = this.live.get(Cs)) || void 0 === ts ? void 0 : ts.rel) && void 0 !== ss ? ss : 0
          },
          setRelativeVolume: ss => (this.setRel(Cs, ss), ks),
          setPannerAttr: os => {
            if (ts && this.live.has(Cs)) {
              const ts = {
                ...JC,
                refDistance: TC.j
              };
              for (const [ss, Cs] of Object.entries(os)) "number" !== typeof Cs && "string" !== typeof Cs || (ts[ss] = Cs);
              ss.pannerAttr({
                coneOuterAngle: ts.coneOuterAngle
              }, Cs), ss.pannerAttr(ts, Cs)
            }
            return ks
          },
          setPosition: os => (ts && this.live.has(Cs) && Number.isFinite(os[0] + os[1] + os[2]) && ss.pos(os[2], os[1], os[0], Cs), ks),
          setMuffle: ts => (this.live.has(Cs) && this.listener.muffleSound(ss, Cs, ts), ks)
        };
        return ks
      }
      startSpatial(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
        const xs = this.howl(ss, !0);
        let Ds = null;
        if (!os) {
          if (this.failed.has(xs)) return null;
          const ts = VC[ss] === dC ? null : (0, LC.g)(lC[ss]),
            ks = (0, LC.f)(eC(Cs), Math.sqrt(hs), zs);
          if (Ds = new NC(ts, ks, this.now(), xs, this.voiceHost), !this.voices.admit(Ds)) return null
        }
        const qs = this.start(ss, !0, Cs, ts, ks, os, ps);
        return Ds && (Ds.id = qs.id, Ds.direct = "loaded" === xs.state() && !xs._playLock), xs.pannerAttr({
          coneOuterAngle: 360
        }, qs.id), xs.pannerAttr({
          ...JC,
          refDistance: zs
        }, qs.id), xs.pos(Os, Ps, Es, qs.id), !os && this.posed && (0, KC.h)() && (0, KC.f)(nC[VC[ss]], lC[ss], Es - this.pose[2], Os - this.pose[0]), qs
      }
      aliveVoice(ss) {
        const Cs = this.live.get(ss);
        if (!Cs) return;
        const ts = Cs.howl._soundById(ss);
        if (ts && !ts._ended) return Cs;
        this.forget(ss)
      }
      earDistSq(ss, Cs, ts) {
        if (!this.posed) return 0;
        const ks = ss - this.pose[2],
          os = Cs - this.pose[1],
          Es = ts - this.pose[0];
        return ks * ks + os * os + Es * Es
      }
      start(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = eC(ts),
          zs = this.howl(ss, Cs);
        "unloaded" === zs.state() && (zs.load(), null !== Ps && this.loadPick(Ps, Cs));
        const hs = zs.play(BC.b),
          ps = Os * this.master;
        return zs.volume(ps, hs), this.live.set(hs, {
          howl: zs,
          rel: Os,
          gain: ps,
          fadeFrom: ps,
          fadeAt: 0,
          fadeMs: 0,
          rate: os,
          handle: ks,
          spatial: Cs,
          stopTimer: void 0
        }), 0 !== ks && this.core.set(ks, hs), 1 !== os && zs.rate(os, hs), Es && zs.loop(!0, hs), {
          howl: zs,
          id: hs
        }
      }
      loadPick(ss, Cs) {
        let [ts, ks] = ss;
        for (let Es = ts; Es < ts + ks; Es++) {
          var os;
          const ss = this.howl(Es, Cs);
          "unloaded" === ss.state() && "loading" !== (null === (os = this.howls.get(jC(Es, !Cs))) || void 0 === os ? void 0 : os.state()) && ss.load()
        }
      }
      howl(ss, Cs) {
        const ts = jC(ss, Cs);
        let ks = this.howls.get(ts);
        if (!ks) {
          const os = this.createHowl(lC[ss], Cs);
          os.on("end", (ss => {
            os.loop(ss) || this.forget(ss)
          })), os.on("stop", (ss => {
            this.forget(ss)
          })), os.on("play", (ss => {
            this.live.has(ss) && this.started.add(ss)
          })), os.on("loaderror", (ss => {
            if ("loaded" !== os.state()) {
              this.failed.add(os);
              for (const [ss, Cs] of this.live) Cs.howl === os && this.forget(ss)
            } else "number" === typeof ss && this.forget(ss)
          })), this.howls.set(ts, os), ks = os
        }
        return ks
      }
      setRel(ss, Cs) {
        const ts = this.live.get(ss);
        ts && (st(ts), ts.fadeMs = 0, ts.rel = eC(Cs), ts.gain = ts.rel * this.master, ts.howl.volume(ts.gain, ss))
      }
      fade(ss, Cs, ts, ks) {
        const os = this.live.get(ss);
        if (!os) return;
        st(os);
        const {
          howl: Es
        } = os, Ps = this.gainNow(os);
        os.rel = eC(Cs), os.gain = os.rel * this.master;
        const Os = ts > 0 ? Math.min(ts, 65535) : 0,
          zs = "loaded" !== Es.state() || Es._playLock,
          hs = 0 === Os || Ps === os.gain || zs && Es._queue.some((ss => "fade" === ss.event));
        os.fadeMs = hs ? 0 : Os, hs ? Es.volume(os.gain, ss) : (os.fadeFrom = Ps, os.fadeAt = this.now(), Es.fade(Ps, os.gain, Os, ss)), ks && (hs ? Es.stop(ss) : os.stopTimer = setTimeout((() => {
          os.stopTimer = void 0, Es.stop(ss)
        }), Os))
      }
      gainNow(ss) {
        if (ss.fadeMs > 0) {
          const Cs = (this.now() - ss.fadeAt) / ss.fadeMs;
          if (Cs < 1) return ss.fadeFrom + (ss.gain - ss.fadeFrom) * Math.max(0, Cs);
          ss.fadeMs = 0
        }
        return ss.gain
      }
      forget(ss) {
        this.started.delete(ss);
        const Cs = this.live.get(ss);
        Cs && (st(Cs), this.live.delete(ss), 0 !== Cs.handle && this.core.get(Cs.handle) === ss && this.core.delete(Cs.handle))
      }
    }

    function jC(ss, Cs) {
      return 2 * ss + (Cs ? 1 : 0)
    }

    function st(ss) {
      void 0 !== ss.stopTimer && (clearTimeout(ss.stopTimer), ss.stopTimer = void 0)
    }
    var Ct = ts(44158),
      tt = ts(42304);
    class kt {
      constructor(ss, Cs, ts, ks) {
        this.key = ss, this.model = Cs, this.host = ks, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Shs = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.Nf = !1, this.capacity = Math.max(1, Math.ceil(ts)), this.records = new Float32Array(this.capacity * qC.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * fs.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(ks.cmd())
      }
      setOrigin(ss, Cs, ts) {
        this.origin[0] = ss, this.origin[1] = Cs, this.origin[2] = ts
      }
      markDirty(ss) {
        !this.Nf && ss >= 0 && ss < this.capacity && ss < fs.vc.Max && this.HH(ss, ss + 1)
      }
      commit(ss) {
        if (this.Nf) return;
        (ss = Math.min(Math.max(Math.floor(ss), 0), this.capacity, fs.vc.Max)) > this.count && this.HH(this.count, ss), this.count = ss;
        const {
          origin: Cs,
          sentOrigin: ts,
          dirtyList: ks
        } = this, os = this.Shs !== ss, Es = ts[0] !== Cs[0] || ts[1] !== Cs[1] || ts[2] !== Cs[2];
        if (0 === ks.length && !os && !Es) return;
        const Ps = this.host.cmd();
        if (!Ps || !this.make(Ps)) return;
        const Os = ks.length,
          {
            records: zs,
            tailView: hs
          } = this;
        for (let ps = 0; ps < Os; ps++) {
          const ss = ks[ps],
            Cs = ss * qC.b,
            ts = ps * fs.vc.Bytes,
            os = 0 !== zs[Cs + qC.d] ? fs.vc.Hidden : 0;
          hs.setUint32(ts, (ss | os) >>> 0, !0), hs.setFloat32(ts + 4, zs[Cs], !0), hs.setFloat32(ts + 8, zs[Cs + 1], !0), hs.setFloat32(ts + 12, zs[Cs + 2], !0)
        }
        if ((0, fs.Ke)(Ps, 0, this.key, ss, Cs, Os, this.tailOf(Os))) {
          for (let ss = 0; ss < Os; ss++) this.isDirty[ks[ss]] = 0;
          ks.length = 0, this.Shs = ss, ts[0] = Cs[0], ts[1] = Cs[1], ts[2] = Cs[2]
        }
      }
      grow(ss) {
        (ss = Math.ceil(ss)) <= this.capacity || this.Nf || (this.records = (0, tt.c)(this.records, new Float32Array(ss * qC.b)), this.isDirty = (0, tt.c)(this.isDirty, new Uint8Array(ss)), this.tail = new Uint8Array(ss * fs.vc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = ss)
      }
      dispose() {
        this.Nf || (this.Nf = !0, this.host.Nf(this, this.made ? this.key : null))
      }
      make(ss) {
        if (!this.made && ss) {
          const {
            item: Cs,
            scale: ts,
            yaw: ks
          } = this.model;
          this.made = (0, fs.Re)(ss, 0, this.key, Cs, ts, ks)
        }
        return this.made
      }
      tailOf(ss) {
        const Cs = ss * fs.vc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Cs || (this.tailCut = this.tail.subarray(0, Cs)), this.tailCut
      }
      HH(ss, Cs) {
        const {
          dirtyList: ts,
          isDirty: ks
        } = this;
        for (let os = ss; os < Cs; os++) 0 === ks[os] && (ks[os] = 1, ts.push(os))
      }
    }
    var ot = ts(702),
      Et = ts(45409);
    const Pt = new TextEncoder,
      Ot = new Uint8Array(0),
      zt = [0, 0, 0];
    class ht {
      constructor(ss, Cs) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: ss,
          serverId: Cs,
          owes: ss => {
            this.owing.add(ss)
          },
          settled: (ss, Cs) => {
            this.owing.delete(ss), Cs && this.live.delete(ss)
          }
        }
      }
      create(ss, Cs) {
        return ts = ss, ot.s.includes(ts) ? this.add({
          lifeform: ps.i.indexOf(ss)
        }, Cs) : null;
        var ts
      }
      createCosmetic(ss, Cs) {
        const ts = Et.COSMETIC_MODEL_KEYS.get(ss);
        return void 0 === ts ? null : this.add({
          attachment: ts
        }, Cs)
      }
      add(ss, Cs) {
        const ts = new pt(++this.keys, ss, Cs, this.host);
        return this.live.add(ts), ts
      }
      disposeAll() {
        for (const ss of [...this.live]) ss.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const ss = this.host.cmd();
        for (const Cs of this.owing)
          if (!Cs.sync(ss)) return
      }
    }
    class pt {
      constructor(ss, Cs, ts, ks) {
        this.key = ss, this.source = Cs, this.scale = ts, this.host = ks, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Ot, this.perch = null, this.owed = 1, this.Nf = !1, this.sync()
      }
      setPose(ss, Cs) {
        this.Nf || (this.feet[0] = ss[0], this.feet[1] = ss[1], this.feet[2] = ss[2], this.yaw = Cs, this.owed |= 2, this.sync())
      }
      setVisible(ss) {
        this.Nf || ss === this.visible || (this.visible = ss, this.owed |= 4, this.sync())
      }
      setClip(ss) {
        this.Nf || ss === this.clip || (this.clip = ss, this.clipBytes = null === ss ? Ot : Pt.encode(ss), this.owed |= 16, this.sync())
      }
      setPerch(ss) {
        this.Nf || (this.perch = ss, this.owed |= 32, this.sync())
      }
      dispose() {
        this.Nf || (this.Nf = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(ss) ? (this.host.settled(this, this.Nf), !0) : (this.host.owes(this), !1)
      }
      write(ss) {
        if (!ss) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, fs.Ze)(ss, 0, this.key, this.source.lifeform, this.scale) : (0, fs.pe)(ss, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Cs,
          perch: ts
        } = this, ks = (2 & Cs ? fs.Lc.Pose : 0) | (4 & Cs ? fs.Lc.Visible : 0) | (16 & Cs ? fs.Lc.Clip : 0) | (32 & Cs ? fs.Lc.Perch : 0);
        if (0 !== ks) {
          var os, Es;
          if (!(0, fs.We)(ss, 0, this.key, ks, this.visible ? 1 : 0, ts ? 1 : 0, this.feet, this.yaw, ts ? this.host.serverId(ts.ss) : 0, null !== (os = null === ts || void 0 === ts ? void 0 : ts.offset) && void 0 !== os ? os : zt, null !== (Es = null === ts || void 0 === ts ? void 0 : ts.yaw) && void 0 !== Es ? Es : 0, 16 & Cs ? this.clipBytes : Ot)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, fs.Te)(ss, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var xt = ts(44399);

    function Dt(ss, Cs, ts, ks) {
      return (0, xt.d)(), (0, fs.Lf)(ss, Cs, ts, ks)
    }
    var qt = ts(44149),
      ft = ts(44405);
    const Ht = [0, 0, 0],
      Tt = [0, 0, 0],
      Mt = [0, 0, 0],
      wt = [0, 0, 0],
      Xt = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      At = [0, 0, 0],
      St = [0, 0],
      ut = [1, 1, 1],
      nt = 1 / 3;
    const vt = fC.g;

    function lt(ss) {
      const Cs = fC.c[ss],
        ts = Cs && fC.g[Cs.mainMultiblock];
      return ts && {
        main: ts,
        x: Cs.compX,
        y: Cs.compY,
        z: Cs.compZ
      }
    }

    function Vt(ss) {
      if (null === ss || void 0 === ss) return fs.Qc;
      const Cs = +ss;
      return Number.isInteger(Cs) && Cs >= -2147483648 && Cs <= 2147483647 && String(Cs) === String(ss) ? Cs : fs.Qc
    }

    function Gt(ss, Cs, ts) {
      return (0, fs.Qf)(ss, 0, Cs, null !== ts && void 0 !== ts ? ts : Number.NaN)
    }
    class Ft {
      constructor(ss) {
        this.deps = ss, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new ht((() => this.deps.cmd()), Vt), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new XC.c((ss => {
          const Cs = this.deps.sendCmd();
          null !== Cs && Dt(Cs, 0, qt.e.GameCodeMessage, (0, ys.c)((0, qt.t)(ss)))
        }), (() => this.deps.connectionSuspended()), XC.f), this.poolHost = {
          cmd: () => this.deps.cmd(),
          Nf: (ss, Cs) => {
            this.livePools.delete(ss), null !== Cs && (this.owedFrees.push(Cs), this.flushOwed())
          }
        }, this.api = ss.api, this.live = ss.live, this.chunks = ss.chunks, this.items = ss.items, this.tables = ss.tables
      }
      isLocal(ss) {
        return null !== ss && void 0 !== ss && +ss === this.api.localId
      }
      assertLocal(ss, Cs) {
        if (!this.isLocal(ss)) throw new Error(`Attempted to ${Cs} for a player that is not the local player`)
      }
      cV(ss) {
        const Cs = this.api.cV(ss);
        if (!Cs) throw new Error(`Entity ${ss} has no replicated position`);
        return Cs
      }
      checkValid(ss) {
        return !!this.deps.isSessionLive() && (null === ss || void 0 === ss || this.api.checkValid(ss))
      }
      isAlive(ss) {
        return !1 !== this.api.isAlive(ss)
      }
      getItemStat(ss, Cs, ts) {
        return this.isLocal(ss) || null !== ss && "Player" === this.api.getEntityType(ss) ? this.tables.getItemStat(Cs, ts) : this.tables.getDefaultItemStat(Cs, ts)
      }
      getClientOption(ss, Cs) {
        return this.assertLocal(ss, "get a client option"), this.tables.getClientOption(Cs)
      }
      openShop(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(ss, "open shop"), Ps.j.vx("showShopFromServer", {
          toggle: Cs,
          lC: ts
        }, !0)
      }
      sendMessage(ss, Cs, ts) {
        this.assertLocal(ss, "send a message");
        const ks = "string" === typeof Cs ? [{
          str: Cs,
          style: ts
        }] : Cs;
        Ps.j.vx("chat", {
          content: ks
        }, !0)
      }
      getEntityType(ss) {
        return this.api.getEntityType(ss)
      }
      getEntityName(ss) {
        const Cs = Vt(ss);
        return Cs === fs.Qc ? void 0 : (0, Ct.j)(this.api, Cs)
      }
      hasEffect(ss, Cs) {
        const ts = Vt(ss);
        return ts !== fs.Qc && (0, Ct.f)(this.api, ts, Cs)
      }
      getMetaInfo(ss) {
        return this.tables.getMetaInfo(ss)
      }
      getPlayerDbId(ss) {
        return this.assertLocal(ss, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(ss, Cs, ts) {
        if (!this.chunks.dataCleared(ss, Cs, ts)) return (0, Ct.e)(this.api, ss, Cs, ts)
      }
      OM(ss, Cs, ts, ks) {
        this.setBlockId(ss, Cs, ts, this.tables.getItemId(ks))
      }
      setOtherEntitySetting(ss, Cs, ts, ks) {
        if (!this.isLocal(ss)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(fs.bd, ts)) throw new Error(`Unknown other-entity setting ${ts}`);
        const os = fs.bd[ts],
          Es = Vt(Cs);
        if (Es === fs.Qc || !this.deps.beforeWrite()) return;
        const Ps = (0, ys.c)(ks);
        if (Ps.length > 16384) throw new Error(`The other-entity setting ${ts}'s value is over 16384 bytes`);
        const Os = this.api.memoryView(Uint8Array, this.api.scratch(), Ps.length, "set_other_entity_setting's value");
        Os && (Os.set(Ps), this.api.queries.setOtherEntitySetting(Es, os, Ps.length))
      }
      getPositionView(ss) {
        return this.live.position(+ss)
      }
      readDrawnPosition(ss, Cs) {
        return this.api.readDrawnPosition(Vt(ss), Cs)
      }
      getDrawnHeading(ss) {
        const Cs = this.drawnEntity(ss);
        if (!Cs) return null;
        if (1 === fs.qb.headingIsDrawn(Cs, 0)) return fs.qb.heading(Cs, 0);
        const ts = this.api.apiView;
        return this.isLocal(ss) && 0 === (fs.z.playerFlags(ts, 0) & fs.zd.FreeCam) ? fs.z.heading(ts, 0) : null
      }
      getDrawnEyeHeight(ss) {
        const Cs = this.drawnEntity(ss),
          ts = Cs ? fs.qb.eyeHeight(Cs, 0) : 0;
        return ts > 0 ? ts : null
      }
      isArmourPartWorn(ss, Cs) {
        const ts = this.drawnEntity(ss);
        return null !== ts && 0 !== (fs.qb.armourWorn(ts, 0) & 1 << ps.b.indexOf(Cs))
      }
      drawnEntity(ss) {
        const Cs = Vt(ss);
        return Cs === fs.Qc || this.api.queries.directorEntity(Cs) < fs.qb.BYTES ? null : this.api.scratchData(fs.qb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(ss) {
        const Cs = Vt(ss);
        return Cs !== fs.Qc && 1 === this.api.queries.entityDrawn(Cs)
      }
      getPlayerIds() {
        return ft.f.ids()
      }
      getPlayerCosmetics(ss) {
        var Cs;
        return null !== (Cs = (0, ft.j)(ss)) && void 0 !== Cs ? Cs : null
      }
      getLocalPlayerMovement() {
        const ss = fs.z.playerFlags(this.api.apiView, 0);
        return 0 === (ss & fs.zd.Replay) && this.api.readDrawnPosition(this.api.localId, Mt) ? {
          onGround: 0 !== (ss & fs.zd.OnGround),
          jumpHeld: 0 !== (ss & fs.zd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, HC.z)(this.deps.localPhysicsType())
      }
      LEs(ss) {
        return this.isLocal(ss) ? this.items.hO() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var ss, Cs;
        return "Gun" === (null === (ss = this.aliveHeld()) || void 0 === ss || null === (Cs = ss.typeObj) || void 0 === Cs ? void 0 : Cs.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.hO()
      }
      isCrosshairShown() {
        var ss, Cs;
        const ts = (0, MC.c)(ks.c.get("crosshairGameView"), ks.c.get("crosshairShownOverride"));
        if (null !== ts) return ts;
        const os = null === (ss = this.aliveHeld()) || void 0 === ss ? void 0 : ss.typeObj,
          Es = "Gun" === (null === os || void 0 === os ? void 0 : os.type),
          Ps = Es || !0 === (null === os || void 0 === os ? void 0 : os.showsAimingUi),
          Os = 0 === (fs.z.playerFlags(this.api.apiView, 0) & fs.zd.ZoomFirstPerson),
          zs = null !== (Cs = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Cs ? Cs : null;
        return (0, MC.h)({
          gun: Es,
          aimable: Ps
        }, Os, (0, wC.c)(), zs)
      }
      setCrosshairShown(ss) {
        ks.c.set({
          crosshairShownOverride: ss
        })
      }
      getInventoryFreeSlotCount(ss) {
        return this.isLocal(ss) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(ss) {
        return this.isLocal(ss) ? this.items.selectedSlot : null
      }
      getItemSlot(ss, Cs) {
        return this.isLocal(ss) ? this.items.slot(Cs) : null
      }
      swapInventorySlots(ss, Cs) {
        return this.items.swap(ss, Cs)
      }
      isPlayerCrouching(ss) {
        if (this.isLocal(ss)) return 0 !== (fs.z.playerFlags(this.api.apiView, 0) & fs.zd.Crouching);
        const Cs = Vt(ss);
        return Cs !== fs.Qc && 1 === this.api.queries.entityCrouching(Cs)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (fs.z.playerFlags(this.api.apiView, 0) & fs.zd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.zos()
      }
      getActionRay() {
        const ss = this.api.apiView;
        for (let Cs = 0; Cs < 3; Cs++) Xt.origin[Cs] = fs.z.aos(ss, 0, Cs), Xt.direction[Cs] = fs.z.actionDir(ss, 0, Cs);
        return Xt
      }
      canModifyBlockAt(ss, Cs, ts) {
        return 1 === this.api.queries.canModify(ss, Cs, ts)
      }
      isSolidToPlayerBlockId(ss) {
        return this.tables.isSolidBlockId(ss) && !this.chunks.isWalkThrough(ss)
      }
      blockNameToBlockId(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(ss, Cs)
      }
      blockIdToBlockName(ss) {
        return this.tables.nameOfId(ss)
      }
      oEs(ss, Cs, ts, ks, os) {
        return 1 === this.api.queries.terrainBlocked(ks, ss, Cs, ts, Vt(null !== os && void 0 !== os ? os : null))
      }
      getChunkVersion(ss, Cs, ts) {
        return this.chunks.version(ss, Cs, ts)
      }
      scanBlocks(ss, Cs, ts, ks, os, Es, Ps, Os) {
        return this.chunks.scan(ss, Cs, ts, ks, os, Es, Ps, Os)
      }
      readColumnTops(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        this.chunks.columnTops(ss, Cs, ts, ks, os, Es, Ps, Os, zs)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(ss, Cs, ts) {
        return this.chunks.isLoaded(ss, Cs, ts)
      }
      getBlockId(ss, Cs, ts) {
        return this.chunks.Yp(ss, Cs, ts)
      }
      playSound(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(ss)) return null;
        const Ps = this.playSoundFrom(Cs, ts, os, Es);
        return 1 === ks ? Ps : Ps.rate(ks)
      }
      preloadSounds(ss) {
        var Cs, ts;
        null === (Cs = (ts = this.deps).preloadSounds) || void 0 === Cs || Cs.call(ts, ss)
      }
      prepareSoundMuffle(ss) {
        (0, SC.d)(ss)
      }
      playSoundFrom(ss, Cs, ts, ks) {
        var os, Es;
        const Ps = this.deps.playSound;
        if (!Ps) return yC.c;
        const Os = null === ts || void 0 === ts ? void 0 : ts.TP,
          zs = null !== (os = null === ts || void 0 === ts ? void 0 : ts.maxHearDist) && void 0 !== os ? os : TC.f,
          hs = null !== (Es = null === ts || void 0 === ts ? void 0 : ts.refDistance) && void 0 !== Es ? Es : TC.j;
        let ps = null;
        if (Array.isArray(Os)) Ht[0] = Os[0], Ht[1] = Os[1], Ht[2] = Os[2], ps = Ht;
        else if (void 0 !== Os && null !== Os) {
          const ss = Vt(Os);
          if (!this.api.isLocal(ss)) {
            if (!this.api.readPosition(ss, Ht)) return yC.c;
            ps = Ht
          }
        }
        return Ps(ss, Cs, ps, ps && this.ear(), zs, hs, ks)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Tt)) Tt[1] += IC;
        else {
          const ss = this.api.apiView;
          if (0 === fs.z.viewProj(ss, 0, 3) && 0 === fs.z.viewProj(ss, 0, 7) && 0 === fs.z.viewProj(ss, 0, 11)) return null;
          for (let Cs = 0; Cs < 3; Cs++) Tt[Cs] = fs.z.eye(ss, 0, Cs)
        }
        return Number.isFinite(Tt[0] + Tt[1] + Tt[2]) ? Tt : null
      }
      setBlockId(ss, Cs, ts, ks) {
        if (!Number.isInteger(ks) || ks < 0 || ks > 65535) throw new Error(`Invalid block id ${ks}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(ss, Cs, ts)) return;
        const os = Math.floor(ss),
          Es = Math.floor(Cs),
          Ps = Math.floor(ts),
          Os = this.predictedCells(os, Es, Ps, ks);
        if (1 === this.api.queries.OM(os, Es, Ps, ks)) {
          for (let ss = 0; ss < Os.length; ss += 5) this.chunks.setOverlay(Os[ss], Os[ss + 1], Os[ss + 2], Os[ss + 3], 1 === Os[ss + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(ss, Cs) {
        return this.deps.particles.create(ss, Cs)
      }
      playParticleEffect(ss) {
        this.deps.particles.playEffect(ss)
      }
      burstParticlePreset(ss, Cs, ts) {
        this.deps.particles.burstPreset(ss, Cs, ts)
      }
      createGameMesh(ss, Cs, ts) {
        const ks = ++this.meshKeys,
          os = this.deps.cmd();
        if (!os) return ks;
        const {
          look: Es,
          colour: Ps
        } = function(ss) {
          switch (ss.kind) {
            case void 0:
            case "flatEmissive":
              return ss.onTop ? {
                look: fs.ac.FlatOnTop,
                colour: [...ss.rgb, ss.alpha]
              } : ss.opaque ? {
                look: fs.ac.FlatOpaque,
                colour: [...ss.rgb, 1]
              } : {
                look: fs.ac.Flat,
                colour: [...ss.rgb, ss.alpha]
              };
            case "chevronPath":
              return {
                look: fs.ac.Chevrons, colour: [...(0, AC.e)(ss.colour), ss.alpha]
              };
            case "furnaceFire":
              return {
                look: fs.ac.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Cs), Os = Math.floor(ss.positions.length / 3), zs = function(ss, Cs) {
          const ts = Math.floor(ss.positions.length / 3),
            ks = ss.indices.length,
            os = ts * (Cs ? 5 : 3),
            Es = new Uint8Array(4 * (os + ks)),
            Ps = new DataView(Es.buffer);
          for (let hs = 0; hs < 3 * ts; hs++) Ps.setFloat32(4 * hs, ss.positions[hs], !0);
          if (Cs) {
            var Os;
            const Cs = null !== (Os = ss.uvs) && void 0 !== Os ? Os : [];
            for (let ss = 0; ss < 2 * ts; ss++) {
              var zs;
              Ps.setFloat32(4 * (3 * ts + ss), null !== (zs = Cs[ss]) && void 0 !== zs ? zs : 0, !0)
            }
          }
          for (let hs = 0; hs < ks; hs++) Ps.setUint32(4 * (os + hs), ss.indices[hs], !0);
          return Es
        }(ss, (0, qC.h)(Cs));
        return (0, fs.ze)(os, 0, ks, Es, Ps, ts, Os, ss.indices.length, zs) && this.liveMeshes.add(ks), ks
      }
      setGameMesh(ss, Cs) {
        var ts;
        const ks = this.deps.cmd();
        if (!ks) return;
        let os = 0;
        Cs.anchor && (os |= fs.ec.Anchor, At[0] = Cs.anchor[0], At[1] = Cs.anchor[1], At[2] = Cs.anchor[2]), void 0 !== Cs.visible && (os |= fs.ec.Visible), Cs.uvOffset && (os |= fs.ec.UvOffset, St[0] = Cs.uvOffset[0], St[1] = Cs.uvOffset[1]);
        const Es = null !== (ts = Cs.visibility) && void 0 !== ts ? ts : 1;
        void 0 !== Cs.visibility && (os |= fs.ec.Visibility), Cs.scale && (os |= fs.ec.Scale, ut[0] = Cs.scale[0], ut[1] = Cs.scale[1], ut[2] = Cs.scale[2]), 0 !== os && (0, fs.Fe)(ks, 0, ss, os, Cs.visible ? 1 : 0, At, St, Es, ut)
      }
      disposeGameMesh(ss) {
        const Cs = this.deps.cmd();
        Cs && !(0, fs.Be)(Cs, 0, ss) || this.liveMeshes.delete(ss)
      }
      hasPackModel(ss) {
        var Cs, ts, ks;
        return null !== (Cs = null === (ts = (ks = this.deps).hasPackModel) || void 0 === ts ? void 0 : ts.call(ks, ss)) && void 0 !== Cs && Cs
      }
      disposeGameOutput() {
        const ss = ss => {
          try {
            ss()
          } catch (Cs) {
            console.error("Error freeing client game output", Cs)
          }
        };
        for (const Cs of [...this.liveMeshes]) ss((() => {
          this.disposeGameMesh(Cs)
        }));
        for (const Cs of [...this.livePools]) ss((() => {
          Cs.dispose()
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
      createInstancePool(ss, Cs) {
        const ts = this.tables.idOf(ss.item);
        if (void 0 === ts) return null;
        const ks = new kt(++this.poolKeys, {
          item: ts,
          scale: ss.scale,
          yaw: ss.yaw
        }, Cs, this.poolHost);
        return this.livePools.add(ks), ks
      }
      createMobModel(ss, Cs) {
        return this.mobModels.create(ss, Cs)
      }
      createCosmeticModel(ss, Cs) {
        return this.mobModels.createCosmetic(ss, Cs)
      }
      setRouteChevrons(ss) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !ss || 0 === ss.cells.length) return;
        const Cs = `${ss.colour} ${ss.alpha}`;
        Cs !== this.routeLook && (this.routeLook = Cs, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(ss) {
          const [Cs, ts, ks] = ss[0].pos, os = [], Es = [], Ps = [];
          return ss.forEach(((ss, Os) => {
            let {
              pos: zs,
              way: [hs, ps]
            } = ss;
            const xs = zs[0] - Cs + .5,
              Ds = zs[1] - ts + .04,
              qs = zs[2] - ks + .5,
              [fs, Hs] = [.35 * -ps, .35 * hs],
              [Ts, Ms] = [Os * nt, (Os + 1) * nt],
              ws = os.length / 3;
            os.push(xs - .5 * hs + fs, Ds, qs - .5 * ps + Hs), os.push(xs - .5 * hs - fs, Ds, qs - .5 * ps - Hs), os.push(xs + .5 * hs + fs, Ds, qs + .5 * ps + Hs), os.push(xs + .5 * hs - fs, Ds, qs + .5 * ps - Hs), Es.push(0, Ts, 1, Ts, 0, Ms, 1, Ms), Ps.push(ws, ws + 1, ws + 2, ws + 1, ws + 3, ws + 2)
          })), {
            positions: os,
            uvs: Es,
            indices: Ps
          }
        }(ss.cells), {
          kind: "chevronPath",
          colour: ss.colour,
          alpha: ss.alpha
        }, ss.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(ss) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(ss, 250) / 1e3 * 1.2 * nt) % 1, this.setRouteSlide())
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
        const Cs = this.deps.cmd();
        if (!Cs) return ss.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let ts = 0;
        for (; ts < ss.length && (0, fs.Oe)(Cs, 0, ss[ts]);) ts++;
        ss.splice(0, ts);
        const ks = this.pendingStyle;
        if (void 0 !== ks) {
          (ks ? (0, fs.Uf)(Cs, 0, ks.width, ks.alpha, 1, ks.endAtSolidFace ? 1 : 0) : (0, fs.Uf)(Cs, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const os = this.pendingFar;
        void 0 !== os && (0, fs.Nf)(Cs, 0, null !== os && void 0 !== os ? os : 0, null === os ? 1 : 0) && (this.pendingFar = void 0);
        const Es = this.pendingTurn;
        void 0 !== Es && (0, fs.je)(Cs, 0, Es.direction, Es.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(ss, Cs) {
        const ts = this.deps.cmd(),
          ks = Vt(ss);
        ts && ks !== fs.Qc && (0, fs.bg)(ts, 0, ks, Cs)
      }
      setFacingTolerance(ss, Cs) {
        const ts = this.deps.cmd(),
          ks = Vt(ss);
        ts && ks !== fs.Qc && Gt(ts, ks, Cs)
      }
      forEachEntity(ss) {
        const {
          api: Cs
        } = this;
        for (let ts = 0; ts < Cs.idStr.length; ts++) {
          const ks = Cs.idStr[ts];
          null === ks || Ss(Cs.kinds[ts]) || ss(ks)
        }
      }
      getEntityInfo(ss) {
        return this.deps.entityInfo.get(ss)
      }
      isEntityInteractable(ss) {
        const Cs = Vt(ss);
        return Cs !== fs.Qc && 1 === this.api.queries.entityInteractable(Cs)
      }
      isLocalPlayer(ss) {
        return this.isLocal(ss)
      }
      getLineOwner(ss) {
        var Cs;
        const ts = null === (Cs = this.deps.entityInfo.get(ss)) || void 0 === Cs ? void 0 : Cs.meshOpts;
        if (!ts) return null;
        try {
          const {
            lineToEId: ss
          } = JSON.parse(ts);
          return null !== ss && void 0 !== ss ? ss : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const ss = this.api.apiView;
        return wt[0] = fs.z.eye(ss, 0, 0), wt[1] = fs.z.eye(ss, 0, 1), wt[2] = fs.z.eye(ss, 0, 2), wt
      }
      getCameraFar() {
        return fs.z.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(ss) {
        null !== ss && (this.farSet = !0), this.pendingFar = ss, this.flushOwed()
      }
      turnCamera(ss, Cs) {
        this.writeTurn({
          direction: [ss[0], ss[1], ss[2]],
          ms: Cs
        })
      }
      writeTurn(ss) {
        const Cs = this.deps.cmd();
        this.pendingTurn = Cs && !(0, fs.je)(Cs, 0, ss.direction, ss.ms) ? ss : void 0
      }
      clearPickupDelay(ss) {
        const Cs = this.deps.cmd(),
          ts = Vt(ss);
        Cs && ts !== fs.Qc && (0, fs.ke)(Cs, 0, ts)
      }
      sendChat(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const ts = this.deps.sendCmd();
        return null !== ts && Dt(ts, 0, qt.e.Chat, (0, ys.c)((0, qt.n)({
          zx: ss,
          hx: Cs
        })))
      }
      sendMessageToServer(ss, Cs) {
        this.gameMessages.push(ss, Cs)
      }
      predictedCells(ss, Cs, ts, ks) {
        const os = this.chunks,
          Es = [],
          Ps = (ss, Cs, ts, ks, os) => {
            Es.push(ss, Cs, ts, ks, this.tables.blockRootId(os) === this.tables.blockRootId(ks) ? 0 : 1)
          },
          Os = os.Yp(ss, Cs, ts),
          zs = lt(Os);
        if (zs) {
          const [ks, Es, hs] = [ss - zs.x, Cs - zs.y, ts - zs.z], ps = vt[os.Yp(ks, Es, hs)], xs = null === ps || void 0 === ps ? void 0 : ps.positions.some((ss => ss.id === Os && ss.x === zs.x && ss.y === zs.y && ss.z === zs.z));
          for (const ss of (xs && ps ? ps : zs.main).positions) os.Yp(ks + ss.x, Es + ss.y, hs + ss.z) === ss.id && Ps(ks + ss.x, Es + ss.y, hs + ss.z, 0, ss.id)
        }
        const hs = lt(ks);
        if (hs)
          for (const xs of hs.main.positions) {
            const [ks, Es, Os] = [ss + xs.x - hs.x, Cs + xs.y - hs.y, ts + xs.z - hs.z];
            Ps(ks, Es, Os, xs.id, os.Yp(ks, Es, Os))
          } else Ps(ss, Cs, ts, ks, Os);
        const ps = this.tables;
        if ((0 !== ps.attachedTopOf(Os) || 0 !== ps.attachedTopOf(ks)) && os.isLoaded(ss, Cs + 1, ts)) {
          let zs = os.Yp(ss, Cs + 1, ts);
          for (let ks = 0; ks < Es.length; ks += 5) Es[ks] === ss && Es[ks + 1] === Cs + 1 && Es[ks + 2] === ts && (zs = Es[ks + 3]);
          const hs = this.attachedTopWrite(Os, ks, zs);
          void 0 !== hs && Ps(ss, Cs + 1, ts, hs, zs)
        }
        return Es
      }
      attachedTopWrite(ss, Cs, ts) {
        const ks = this.tables,
          os = ks.attachedTopOf(ss),
          Es = ks.attachedTopOf(Cs),
          Ps = 0 !== os && 0 !== ts && ks.blockRootId(ts) === ks.blockRootId(os);
        return 0 !== os && 0 !== Es && ks.blockRootId(ss) === ks.blockRootId(Cs) ? Ps && ts !== Es ? Es : void 0 : 0 === Es || !Ps && 0 !== ts ? Ps ? 0 : void 0 : Es
      }
    }
    const Bt = fs.rc + fs.sc * fs.xc.BYTES,
      bt = 2147483647,
      ct = new TextDecoder,
      Kt = new TextEncoder,
      Rt = Object.freeze({
        kO: 0,
        Kz: null,
        amountAddedToSlot: 0
      }),
      Lt = new Proxy({}, {
        get: () => () => fs.ad
      });

    function gt(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 65535
    }

    function Ut(ss) {
      return Number.isInteger(ss) && ss >= 0 && ss <= 4294967295
    }
    class yt {
      constructor(ss) {
        this.deps = ss, this.UC = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(fs.sc), this.ids = new Uint16Array(fs.sc), this.amounts = new Uint16Array(fs.sc), this.attrRead = new Float64Array(fs.sc).fill(-1), this.stale = new Uint16Array(fs.sc), this.staleVersion = new Uint32Array(fs.sc), this.instances = new Uint32Array(fs.sc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
        var Cs;
        return Number.isInteger(ss) && ss >= 0 && ss < this.len && 0 !== this.ids[ss] && null !== (Cs = this.facades[ss]) && void 0 !== Cs ? Cs : null
      }
      hO() {
        return this.slot(this.selected)
      }
      playerItems() {
        const ss = [];
        for (let Cs = 0; Cs < Math.min(fs.hd, this.len); Cs++) ss.push(this.slot(Cs));
        return ss
      }
      freeSlots() {
        let ss = 0;
        for (let Cs = 0; Cs < Math.min(fs.hd - fs.j, this.len); Cs++) 0 === this.ids[Cs] && ss++;
        return ss
      }
      amountOf(ss) {
        let Cs = 0;
        for (let ks = 0; ks < Math.min(fs.hd, this.len); ks++) {
          const os = this.slot(ks);
          var ts;
          if ((null === os || void 0 === os ? void 0 : os.name) === ss) Cs += null !== (ts = os.amount) && void 0 !== ts ? ts : 1
        }
        return Cs
      }
      instance(ss) {
        var Cs;
        return null !== (Cs = this.instances[ss]) && void 0 !== Cs ? Cs : 0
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
          for (const ts of [...this.listeners]) try {
            ts()
          } catch (Cs) {
            ss(Cs)
          }
        }
      }
      chestOpened(ss, Cs, ts) {
        this.UC[0] = ss, this.UC[1] = Cs, this.UC[2] = ts, this.version++
      }
      refresh() {
        const ss = this.deps.api.apiView,
          Cs = fs.z.inventoryViewPtr(ss, 0),
          ts = fs.z.inventoryVersion(ss, 0),
          ks = fs.z.selectedSlot(ss, 0);
        ks !== this.selected && (this.selected = ks, this.version++);
        const os = fs.z.slotIcon(ss, 0);
        if (os !== this.slotIconId && (this.slotIconId = os, this.iconChanged = !0), Cs === this.viewPtr && ts === this.viewVersion) return;
        this.viewPtr = Cs, this.viewVersion = ts;
        const Es = this.deps.api.memoryData(Cs, Bt, 4, "the inventory view"),
          Ps = Es ? Math.min(Es.getUint32(0, !0), fs.sc) : 0;
        Ps !== this.len && (this.len = Ps, this.version++);
        let Os = 0;
        for (let zs = 0; zs < fs.sc; zs++) {
          const ss = fs.rc + zs * fs.xc.BYTES,
            Cs = null !== Es && zs < Ps ? fs.xc.item(Es, ss) : 0;
          if (0 === Cs || null === Es) {
            0 !== this.ids[zs] && (this.ids[zs] = 0, this.attrRead[zs] = -1, this.instances[zs]++, this.version++);
            continue
          }
          const ts = fs.xc.amount(Es, ss),
            ks = fs.xc.attrVersion(Es, ss);
          Cs === this.ids[zs] && ts === this.amounts[zs] || this.fill(zs, Cs, ts), ks !== this.attrRead[zs] && (this.stale[Os] = zs, this.staleVersion[Os] = ks, Os++)
        }
        Os > 0 && this.fetchAttributes(Os)
      }
      fill(ss, Cs, ts) {
        const {
          tables: ks
        } = this.deps, os = Cs !== this.ids[ss];
        let Es = this.facades[ss];
        Es || (Es = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[ss] = Es), os && (Es.name = ks.nameOfId(Cs), Es.typeObj = ks.itemType(Cs), Es.attributes = {
          customAttributes: {}
        }, this.attrRead[ss] = -1, this.instances[ss]++), Es.amount = 0 === ts ? null : ts, this.ids[ss] = Cs, this.amounts[ss] = ts, this.version++
      }
      fetchAttributes(ss) {
        const {
          api: Cs,
          onError: ts
        } = this.deps, ks = Cs.memoryView(Uint16Array, Cs.scratch(), ss, "item_attributes_batch's slots");
        if (!ks) return void this.markRead(ss);
        ks.set(this.stale.subarray(0, ss));
        const os = Cs.queries.itemAttributesBatch(ss),
          Es = 4294967295 === os ? null : Cs.memoryData(Cs.scratch(), os, 4, "item_attributes_batch's answer");
        if (!Es) return void this.markRead(ss);
        const Ps = new Uint8Array(Es.buffer, Es.byteOffset, os);
        for (let zs = 0; zs + 8 <= os;) {
          const ss = Es.getUint16(zs, !0),
            Cs = Es.getUint32(zs + 4, !0),
            ks = Ps.subarray(zs + 8, zs + 8 + Cs);
          zs += 8 + (0, Ds.Ce)(Cs);
          const os = this.facades[ss];
          if (os && 0 !== this.ids[ss] && 0 !== Cs) {
            try {
              os.attributes = JSON.parse(ct.decode(ks))
            } catch (Os) {
              ts(Os)
            }
            this.version++
          }
        }
        this.markRead(ss)
      }
      markRead(ss) {
        for (let Cs = 0; Cs < ss; Cs++) this.attrRead[this.stale[Cs]] = this.staleVersion[Cs]
      }
      swap(ss, Cs) {
        return gt(ss) && gt(Cs) && this.settle(this.queries().invSwap(ss, Cs))
      }
      move(ss, Cs, ts) {
        return gt(ss) && gt(Cs) && Ut(ts) && this.settle(this.queries().invMove(ss, Cs, ts))
      }
      quickMove(ss, Cs, ts, ks) {
        var os, Es;
        if (!gt(ss) || !gt(Cs) || !gt(ts) || null !== ks && !Ut(ks)) return null;
        const Ps = this.queries().invQuickMove(ss, Cs, ts, null === ks ? -1 : Math.min(ks, bt)),
          Os = Ps === fs.ad ? fs.Mb : null !== (os = null === (Es = this.extras()) || void 0 === Es ? void 0 : Es[1]) && void 0 !== os ? os : fs.Mb;
        return this.settle(Ps), Os === fs.Mb ? null : Os
      }
      remove(ss, Cs, ts) {
        return gt(ss) && Ut(Cs) && this.settle(this.queries().invRemove(ss, Cs, ts ? 1 : 0))
      }
      selectSlot(ss) {
        return gt(ss) && this.settle(this.queries().selectSlot(ss))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(ss, Cs, ts) {
        if (!gt(ss) || !Number.isInteger(Cs)) return !1;
        const [ks, os, Es] = ts;
        return this.settle(this.queries().invEnchant(ss, Cs, Math.floor(ks), Math.floor(os), Math.floor(Es)))
      }
      craft(ss, Cs, ts) {
        let ks;
        try {
          ks = this.deps.tables.getItemId(ss)
        } catch {
          return Rt
        }
        if (!gt(Cs) || null !== ts && (Number.isNaN(ts) || ts < 0)) return Rt;
        const os = null === ts || ts > bt ? -1 : Math.floor(ts),
          Es = this.queries().craft(ks, Cs, os);
        let Ps = Rt;
        const Os = Es === fs.ad ? null : this.extras();
        if (Os) {
          const [ss, Cs, ts] = Os;
          Ps = {
            kO: ss,
            Kz: Cs === fs.Mb ? null : Cs,
            amountAddedToSlot: ts
          }
        }
        return this.settle(Es), Ps
      }
      salvage(ss, Cs, ts) {
        let ks;
        try {
          ks = this.deps.tables.getItemId(Cs)
        } catch {
          return !1
        }
        return gt(ss) && Number.isInteger(ts) && this.settle(this.queries().salvage(ss, ks, Math.max(Math.min(ts, bt), -bt)))
      }
      craftingView(ss, Cs, ts) {
        var ks;
        if (this.stopped) return null;
        const {
          api: os,
          onError: Es
        } = this.deps, Ps = ss ? Kt.encode(ss) : null;
        if (null !== Ps) {
          if (Ps.length > 1024) return Es(new Error(`The crafting station ${ss}'s name is over 1024 bytes`)), null;
          const Cs = os.memoryView(Uint8Array, os.scratch(), Ps.length, "crafting_view's station");
          if (!Cs) return null;
          Cs.set(Ps)
        }
        const Os = gt(Cs) && gt(ts),
          zs = os.queries.craftingView(null !== (ks = null === Ps || void 0 === Ps ? void 0 : Ps.length) && void 0 !== ks ? ks : 0, Os ? Cs : 0, Os ? ts : 0);
        return zs < fs.jb.BYTES ? (os.reportCorruption(`crafting_view's answer of ${zs} bytes`), null) : os.memoryData(os.scratch(), zs, 1, "crafting_view's answer")
      }
      queries() {
        var ss, Cs;
        return !1 === (null === (ss = (Cs = this.deps).beforeOp) || void 0 === ss ? void 0 : ss.call(Cs)) ? (this.stopped = !0, Lt) : this.deps.api.queries
      }
      extras() {
        const {
          api: ss
        } = this.deps;
        return ss.memoryView(Uint32Array, ss.scratch(), 3, "a sync query's extra words")
      }
      settle(ss) {
        if (ss === fs.Yc)(0, xt.d)();
        else if (ss !== fs.ad) {
          const Cs = this.deps.cmd();
          Cs && function(ss, Cs, ts) {
            return (0, xt.d)(), (0, fs.mg)(ss, Cs, ts)
          }(Cs, 0, ss) || this.deps.onError(new Error(`Sync op ${ss}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), ss !== fs.ad
      }
    }
    const Wt = 1 / .6,
      it = [0, 1, 0],
      rt = [0, 0, 0],
      Zt = new Uint8Array(0),
      Qt = 1.2 * uC.f.gM,
      Jt = new TextEncoder,
      It = [0, 0, 0],
      Yt = [0, 0, 0],
      dt = new Map;

    function et(ss) {
      let Cs = dt.get(ss);
      return Cs || (dt.size >= 64 && dt.clear(), Cs = Jt.encode(`{"emitRate":${ss}}`), dt.set(ss, Cs)), Cs
    }

    function Nt(ss) {
      return Number.isFinite(ss) && ss > 0 ? ss : 0
    }

    function mt(ss, Cs) {
      for (let ts = 0; ts < 3; ts++) {
        const ks = Math.abs(Cs[ts]);
        It[ts] = ss[ts] - ks, Yt[ts] = 2 * ks
      }
      return Number.isFinite(It[0] + It[1] + It[2] + Yt[0] + Yt[1] + Yt[2])
    }

    function jt(ss, Cs) {
      return "pos1" === ss || "pos2" === ss ? void 0 : Cs
    }

    function sk(ss, Cs, ts) {
      return ss.length > fs.yd.MaxOpts ? (ts(new Error(`${Cs}'s particle opts are over ${fs.yd.MaxOpts} bytes of JSON`)), null) : ss
    }
    const Ck = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class tk {
      constructor(ss) {
        this.deps = ss, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(ss, Cs) {
        var ts;
        const ks = this.sink(),
          os = null !== (ts = Cs.half) && void 0 !== ts ? ts : rt;
        if (!ks || this.live >= fs.yd.MaxLiveKeys || this.nextKey > fs.yd.MaxKey || !mt(Cs.pos, os)) return Ck;
        const Es = this.nextKey,
          Ps = sk(function(ss) {
            var Cs, ts, ks;
            const os = JSON.stringify({
              texture: "string" === typeof ss.texture ? ss.texture : "smokePuff",
              capacity: ss.capacity,
              minLifeTime: ss.minLifeTime,
              maxLifeTime: ss.maxLifeTime,
              minSize: ss.minSize,
              maxSize: ss.maxSize,
              minEmitPower: ss.minEmitPower,
              maxEmitPower: ss.maxEmitPower,
              emitRate: Nt(ss.emitRate),
              gravity: null !== (Cs = ss.gravity) && void 0 !== Cs ? Cs : rt,
              dir1: null !== (ts = ss.dir1) && void 0 !== ts ? ts : it,
              dir2: null !== (ks = ss.dir2) && void 0 !== ks ? ks : it,
              colorGradients: ss.colorGradients,
              blendMode: ss.blendMode
            });
            return Jt.encode(os)
          }(ss), "createParticles", this.deps.onError);
        return Ps && (0, fs.lf)(ks, 0, Es, 0, fs.yd.PresetNone, 0, It, Yt, Ps) ? (this.nextKey++, this.live++, this.started = !0, new kk(this, this.session, Es, ss, os)) : Ck
      }
      playEffect(ss) {
        const Cs = this.sink(),
          {
            pos1: ts,
            pos2: ks
          } = ss;
        if (!Cs || !ts || !ks) return;
        for (let Es = 0; Es < 3; Es++) It[Es] = Math.min(ts[Es], ks[Es]), Yt[Es] = Math.abs(ks[Es] - ts[Es]);
        if (!Number.isFinite(It[0] + It[1] + It[2] + Yt[0] + Yt[1] + Yt[2])) return;
        const os = sk(Jt.encode(JSON.stringify(ss, jt)), "playParticleEffect", this.deps.onError);
        os && (0, fs.ef)(Cs, 0, 0, fs.yd.PresetNone, fs.yd.HasBox, 0, It, Yt, os)
      }
      burstPreset(ss, Cs, ts) {
        const ks = this.sink(),
          os = Math.min(Math.floor(ts), fs.yd.MaxBurst);
        if (!ks || !Object.hasOwn(fs.gc, ss) || !(os > 0)) return;
        const Es = Qt;
        for (let Ps = 0; Ps < 3; Ps++) It[Ps] = Cs[Ps] - Es / 2, Yt[Ps] = Es;
        Number.isFinite(It[0] + It[1] + It[2]) && (0, fs.ef)(ks, 0, 0, fs.gc[ss], fs.yd.HasBox, os, It, Yt, Zt)
      }
      sessionEnded() {
        this.session++;
        const ss = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !ss || (0, fs.mf)(ss, 0)
      }
      sinkFor(ss) {
        return ss === this.session ? this.deps.cmd() : null
      }
      stop(ss, Cs) {
        const ts = this.sinkFor(ss);
        ts && (0, fs.pf)(ts, 0, Cs) && this.live--
      }
    }
    class kk {
      constructor(ss, Cs, ts, ks, os) {
        this.owner = ss, this.session = Cs, this.key = ts, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(os[0]), Math.abs(os[1]), Math.abs(os[2])], this.rate = Nt(ks.emitRate), this.emitted = this.rate > 0;
        const Es = ks.maxLifeTime * Wt * 1e3 + 250;
        this.stopDelayMs = Es >= 0 ? Math.min(Es, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(ss, Cs) {
        const ts = this.sink();
        if (ts) {
          if (Cs)
            for (let ss = 0; ss < 3; ss++) this.half[ss] = Math.abs(Cs[ss]);
          mt(ss, this.half) && (0, fs.tf)(ts, 0, this.key, fs.yd.HasBox, It, Yt, Zt)
        }
      }
      setEmitRate(ss) {
        const Cs = this.sink(),
          ts = Nt(ss);
        Cs && ts !== this.rate && (0, fs.tf)(Cs, 0, this.key, 0, rt, rt, et(ts)) && (this.rate = ts, this.emitted ||= ts > 0)
      }
      emit(ss) {
        const Cs = this.sink(),
          ts = Math.min(Math.floor(ss), fs.yd.MaxBurst);
        Cs && ts > 0 && (0, fs.ef)(Cs, 0, this.key, fs.yd.PresetNone, 0, ts, rt, rt, Zt) && (this.emitted = !0)
      }
      emitPoints(ss, Cs, ts) {
        const ks = this.sink(),
          os = Math.min(Math.floor(ts), fs.yd.MaxPoints, Math.floor(Cs.length / 4));
        if (!ks || !(os > 0) || !Number.isFinite(ss[0] + ss[1] + ss[2])) return;
        const Es = new Uint8Array(Cs.buffer, Cs.byteOffset, os * fs.yd.PointBytes);
        (0, fs.if)(ks, 0, this.key, os, ss, Es) && (this.emitted = !0)
      }
      setDirections(ss, Cs) {
        const ts = this.sink();
        if (!ts || !Number.isFinite(ss[0] + ss[1] + ss[2] + Cs[0] + Cs[1] + Cs[2])) return;
        const ks = Jt.encode(JSON.stringify({
          dir1: [ss[0], ss[1], ss[2]],
          dir2: [Cs[0], Cs[1], Cs[2]]
        }));
        (0, fs.tf)(ts, 0, this.key, 0, rt, rt, ks)
      }
      stop() {
        const ss = this.sink();
        this.stopped = !0, ss && (this.emitted ? (this.rate > 0 && (0, fs.tf)(ss, 0, this.key, 0, rt, rt, et(0)), setTimeout((() => {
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
    const Ek = ot.t,
      Pk = new TextDecoder;

    function Ok(ss, Cs) {
      const {
        serverIds: ts,
        kinds: ks
      } = ss;
      let os = 0;
      for (let Es = 0; Es < ts.length; Es++) {
        const ss = ts[Es];
        if (ss !== fs.Qc && !Ss(ks[Es])) {
          if (os === Cs.length) {
            const ss = new Int32Array(Math.max(64, 2 * os));
            ss.set(Cs), Cs = ss
          }
          Cs[os++] = ss
        }
      }
      return {
        ids: Cs,
        count: os
      }
    }

    function zk(ss, Cs) {
      return ss.length >= Cs ? ss : new Int32Array(Math.max(Cs, 2 * ss.length))
    }

    function hk(ss, Cs, ts, ks) {
      for (let os = 0; os < ts; os += 4096) {
        const Es = Math.min(4096, ts - os),
          Ps = ss.memoryView(Int32Array, ss.scratch(), Es, "entity_info_batch's ids");
        if (!Ps) return !1;
        Ps.set(Cs.subarray(os, os + Es));
        const Os = ss.queries.entityInfoBatch(Es),
          zs = 4294967295 === Os ? null : ss.memoryData(ss.scratch(), Os, 4, "entity_info_batch's records");
        if (!zs) return !1;
        for (let ss = 0; ss + fs.Tb.BYTES <= Os;) {
          const Cs = fs.Tb.len(zs, ss);
          ks(fs.Tb.serverId(zs, ss), pk(zs, ss, Cs)), ss += fs.Tb.BYTES + (0, Ds.Ce)(Cs)
        }
      }
      return !0
    }

    function pk(ss, Cs, ts) {
      var ks, os, Es;
      const Ps = fs.Tb.kind(ss, Cs),
        Os = 0 === Ps ? null : us(Ps);
      if (null === Os) return null;
      const zs = fs.Tb.variation(ss, Cs),
        hs = fs.Tb.pose(ss, Cs),
        ps = fs.Tb.meta(ss, Cs),
        xs = fs.Tb.mesh(ss, Cs),
        Ds = 0 !== (fs.Tb.flags(ss, Cs) & fs.Rb.HasOpts),
        qs = Ek[Os];
      return Object.freeze({
        type: Os,
        variation: zs === fs.Xc ? void 0 : null !== (ks = null !== (os = null === qs || void 0 === qs ? void 0 : qs[zs]) && void 0 !== os ? os : null === qs || void 0 === qs ? void 0 : qs[0]) && void 0 !== ks ? ks : "default",
        pose: hs === fs.qc ? void 0 : null !== (Es = fs.Eb[hs]) && void 0 !== Es ? Es : fs.Eb[0],
        metaInfo: ps === fs.qc ? void 0 : fs.Ic[ps],
        meshKind: xs === fs.qc ? void 0 : fs.Hc[xs],
        meshOpts: Ds ? Pk.decode(new Uint8Array(ss.buffer, ss.byteOffset + Cs + fs.Tb.BYTES, ts)) : void 0
      })
    }
    const xk = 1,
      Dk = 2;
    class qk {
      constructor(ss) {
        this.deps = ss, this.wanted = 0, this.hO = !1, this.refused = !1
      }
      get on() {
        return this.hO
      }
      want(ss, Cs) {
        this.wanted = Cs ? this.wanted | ss : this.wanted & ~ss;
        const ts = 0 !== this.wanted;
        if (ts === this.hO) return;
        const ks = this.deps.cmd();
        null !== ks ? (0, fs.sg)(ks, 0, ts ? 1 : 0) ? (this.hO = ts, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.hO = !1
      }
    }
    class fk {
      constructor(ss) {
        this.deps = ss, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(ss) {
        var Cs;
        return this.complete || this.fill(), null !== (Cs = this.entries.get("string" === typeof ss ? ss : String(ss))) && void 0 !== Cs ? Cs : null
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
            api: Cs
          } = this.deps;
          let ts = 0;
          const ks = this.ids = zk(this.ids, ss);
          for (let os = 0; os < ss; os++) {
            const ss = this.pending[os],
              Es = Cs.indexById.get(ss);
            void 0 === Es || Ss(Cs.kinds[Es]) ? this.entries.delete(String(ss)) : ks[ts++] = ss
          }
          ts > 0 && !this.batch(ks, ts) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(xk, !1)
      }
      fill() {
        const {
          api: ss
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: ss
          } = this.deps, Cs = ss.on;
          ss.want(xk, !0), !Cs && ss.on && (this.refill = this.midFrame)
        }
        const {
          ids: Cs,
          count: ts
        } = Ok(ss, this.ids);
        this.ids = Cs, ts > 0 && !this.batch(Cs, ts) && (this.refill = !0)
      }
      batch(ss, Cs) {
        return hk(this.deps.api, ss, Cs, ((ss, Cs) => {
          null === Cs ? this.entries.delete(String(ss)) : this.entries.set(String(ss), Cs)
        }))
      }
    }
    var Hk = ts(6665);

    function Tk(ss) {
      if ("message" !== ss.type || ss.zx !== Hk.lc.NewClientOptions || ss.payloadKind !== Ds.wc.Msgpack) return null;
      const Cs = (0, ys.b)(ss.payload);
      if (null === Cs || "object" !== typeof Cs || Array.isArray(Cs)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Cs
    }
    var Mk = ts(727),
      wk = ts(39761);

    function Xk(ss, Cs, ts, ks, os, Es, Os) {
      var zs, hs, ps;
      switch (ss) {
        case fs.Xd.ToggleMenu: {
          const ss = fs.K[Cs];
          Ps.j.vx("toggleMenu", void 0 === ss ? "inventory" : `inventory|${ss}`);
          break
        }
        case fs.Xd.EditBoard:
          Ps.j.vx("EditBoard", {
            pos: 0 === Cs ? null : ts
          });
          break;
        case fs.Xd.EditCodeBlock:
        case fs.Xd.ViewCodeBlock:
          Ps.j.vx("EditCodeBlock", {
            pos: ts,
            canChangePos: ss === fs.Xd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case fs.Xd.EditCustomLobbyBlock:
          Ps.j.vx("EditCustomLobbyBlock", {
            pos: ts
          });
          break;
        case fs.Xd.OpenIronChest:
          Ps.j.vx("OpenIronChest", {
            pos: ts
          });
          break;
        case fs.Xd.EditNameTag:
          Ps.j.vx("EditNameTag", null !== (zs = null === (hs = os.hO()) || void 0 === hs || null === (ps = hs.attributes.customAttributes) || void 0 === ps ? void 0 : ps.text) && void 0 !== zs ? zs : "");
          break;
        case fs.Xd.EditBook: {
          var xs, Ds, Hs;
          const ss = null === (xs = os.hO()) || void 0 === xs ? void 0 : xs.attributes;
          Ps.j.vx("EditBook", {
            pages: (0, Mk.T)(null === ss || void 0 === ss || null === (Ds = ss.customAttributes) || void 0 === Ds ? void 0 : Ds.pages),
            title: null !== (Hs = null === ss || void 0 === ss ? void 0 : ss.customDisplayName) && void 0 !== Hs ? Hs : "Title",
            isPublished: !(null === ss || void 0 === ss || !ss.customDescription)
          });
          break
        }
        case fs.Xd.CantChangeBlock:
          ! function(ss, Cs) {
            const ts = Cs.getClientOption("cantChangeError"),
              ks = Cs.getClientOption(ss ? "cantBuildError" : "cantBreakError"),
              os = ss ? ts : ks;
            (Cs.getClientOption("canChange") || os || "You cannot modify this block" !== ts) && Ps.j.vx("showBottomMessage", {
              message: ks || ts,
              type: "Error"
            })
          }(1 === Cs, Es);
          break;
        case fs.Xd.MiddleBarStart:
          Ps.j.vx("middleScreenBarInitiate", {
            duration: ks,
            lE: 1 === ts[0],
            horizBarRemOffset: Cs
          });
          break;
        case fs.Xd.MiddleBarStop:
          Ps.j.vx("middleScreenBarRemove");
          break;
        case fs.Xd.Hitmarker:
          Ps.j.vx("localGunHitmarker", {
            Uo: 1 === Cs
          });
          break;
        case fs.Xd.ShotsLeft:
          Ps.j.vx("localPlayerNewShotsLeft", ks);
          break;
        case fs.Xd.AimingOverlay:
          Ps.j.vx("aimingOverlay", 3 === (3 & Cs) ? "sniper" : "none");
          break;
        case fs.Xd.BottomMessage:
          Ps.j.vx("showBottomMessage", JSON.parse(Os()));
          break;
        case fs.Xd.Crosshair:
          os.inaccuracy = (0, Ws.h)(ks), (0, wk.d)().crosshairAccuracy(os.inaccuracy);
          break;
        case fs.Xd.ChargeStage:
          break;
        case fs.Xd.EmoteWheelClose:
          Ps.j.vx("requestEmoteWheelClose");
          break;
        case fs.Xd.BlockMined:
          Ps.j.vx("localBlockMined");
          break;
        default:
          throw new qs.b(`UiEvent of no kind: what ${ss}`)
      }
    }
    var Ak = ts(41076),
      Sk = ts(36519),
      uk = ts(2398),
      nk = ts(39865),
      vk = ts(36541),
      lk = ts(6644);
    const Vk = 10,
      Gk = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      ak = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      Fk = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function Bk(ss, Cs) {
      let ts, ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Es = () => (ts = (0, uk.n)(ts, Cs()), ts);
      return {
        current: Es,
        watch(Cs) {
          const ts = () => {
              Cs(Es())
            },
            Ps = [ss.watch(ts)];
          return null !== ks && Ps.push((0, uk.o)((ss => {
            ss.some(ks) && ts()
          }))), null !== os && Ps.push(os(ts)), () => {
            for (const ss of Ps) ss()
          }
        }
      }
    }

    function bk(ss) {
      return ss && {
        name: ss.name,
        amount: ss.amount,
        attributes: ss.attributes
      }
    }
    const ck = new WeakMap;

    function Kk(ss) {
      let Cs = ck.get(ss);
      return void 0 === Cs && (Cs = (0, vk.creativeItemIds)().map((Cs => ({
        name: ss.nameOfId(Cs),
        amount: ss.isStackableId(Cs) ? 1 : null,
        attributes: (0, Ak.d)("Gun" === (0, vk.itemTypeOf)(Cs) ? {
          type: "Gun",
          clipSize: (0, vk.clipSizeOf)(Cs)
        } : void 0)
      }))), ck.set(ss, Cs)), Cs
    }

    function Rk(ss, Cs, ts, ks) {
      const os = Cs => (ss.flush(ks), Cs),
        Es = ts => {
          var ks, os, Es, Ps, Os, zs, hs;
          const ps = ss.slot(ts);
          if (!ps) return null;
          const {
            rootName: xs,
            metaStr: Ds
          } = Cs.getMetaInfo(ps.name);
          return {
            name: ps.name,
            amount: ps.amount,
            attributes: ps.attributes,
            instance: ss.instance(ts),
            displayName: null !== (ks = ps.attributes.customDisplayName) && void 0 !== ks ? ks : Cs.getDisplayName(xs),
            requiresAmmo: "RequiresAmmo" === Ds,
            clipSize: null !== (os = null !== (Es = null === (Ps = ps.attributes.customAttributes) || void 0 === Ps || null === (Os = Ps.gunStats) || void 0 === Os ? void 0 : Os.clipSize) && void 0 !== Es ? Es : null === (zs = Cs.getGunStats(xs)) || void 0 === zs ? void 0 : zs.clipSize) && void 0 !== os ? os : null === (hs = ps.typeObj) || void 0 === hs ? void 0 : hs.clipSize
          }
        },
        Os = function(ss, Cs) {
          let ts = null,
            ks = {
              focus: null,
              recipes: [],
              detail: null
            },
            os = -1;
          const Es = new Set;
          return {
            read() {
              var Es, Ps;
              if (null === ts) return null !== ks.focus && (ks = {
                ...ks,
                focus: null
              }), ks;
              if (ks.focus === ts && os === ss.changes) return ks;
              if (os = ss.changes, 0 === ss.length) return ks = {
                focus: ts,
                recipes: [],
                detail: null
              }, ks;
              let Os = 0;
              if (null !== ts.recipe) try {
                Os = Cs.getItemId(ts.recipe.name)
              } catch {}
              const zs = ss.craftingView(ts.station, Os, null !== (Es = null === (Ps = ts.recipe) || void 0 === Ps ? void 0 : Ps.tO) && void 0 !== Es ? Es : 0);
              return ks = null === zs ? {
                focus: ts,
                recipes: [],
                detail: null
              } : function(ss, Cs, ts) {
                let ks = fs.jb.BYTES;
                const os = [];
                for (let ps = fs.jb.recipes(ss, 0); ps > 0; ps--) {
                  const ts = fs.db.flags(ss, ks),
                    Es = {
                      name: Cs.nameOfId(fs.db.item(ss, ks)),
                      tO: fs.db.recipe(ss, ks),
                      requires: [],
                      produces: fs.db.produces(ss, ks),
                      haveIngredients: 0 !== (ts & fs.ab.HaveIngredients),
                      listed: 0 !== (ts & fs.ab.Listed)
                    };
                  let Ps = fs.db.requires(ss, ks);
                  for (ks += fs.db.BYTES; Ps > 0; Ps--) {
                    const ts = fs.gb.items(ss, ks);
                    Es.requires.push({
                      items: Uk(ss, ks + fs.gb.BYTES, ts, Cs),
                      amt: fs.gb.amount(ss, ks)
                    }), ks += fs.gb.BYTES + 2 * ts
                  }
                  os.push(Es)
                }
                const Es = fs.jb.flags(ss, 0);
                if (null === ts.recipe || 0 === (Es & fs.ib.Detail)) return {
                  focus: ts,
                  recipes: os,
                  detail: null
                };
                const Ps = {},
                  Os = {};
                for (let ps = fs.jb.ingredients(ss, 0); ps > 0; ps--) {
                  const ts = fs.Z.item(ss, ks),
                    os = fs.Z.from(ss, ks),
                    Es = fs.Z.amount(ss, ks);
                  ks += fs.Z.BYTES;
                  const zs = os === fs.H ? null : Uk(ss, ks, os, Cs);
                  if (null !== zs && (ks += 2 * os), 0 === ts) continue;
                  const hs = Cs.nameOfId(ts);
                  Ps[hs] = Es, null !== zs && (Os[hs] = zs)
                }
                const {
                  name: zs,
                  tO: hs
                } = ts.recipe;
                return {
                  focus: ts,
                  recipes: os,
                  detail: {
                    name: zs,
                    tO: hs,
                    craftAllTimes: fs.jb.craftAllTimes(ss, 0),
                    roomForOne: 0 !== (Es & fs.ib.RoomForOne),
                    resultStackable: Boolean(Cs.getItemStat(zs, "stackable")),
                    amounts: Ps,
                    ingredientsCraftedFrom: Os
                  }
                }
              }(zs, Cs, ts), ks
            },
            setFocus(ss) {
              ts = ss;
              for (const Cs of [...Es]) Cs()
            },
            watchFocus: ss => (Es.add(ss), () => {
              Es.delete(ss)
            })
          }
        }(ss, Cs);
      return {
        states: {
          inventory: Bk(ss, (() => {
            const ts = ss.length;
            if (0 === ts) return Gk;
            const ks = [];
            for (let Cs = 0; Cs < fs.hd; Cs++) ks.push(bk(ss.slot(Cs)));
            const os = ss.slotIcon,
              Es = ks[ss.selectedSlot];
            0 !== os && Es && (ks[ss.selectedSlot] = {
              ...Es,
              icon: Cs.nameOfId(os)
            });
            const Ps = !0 === Cs.getClientOption("creative");
            let Os = [],
              zs = null;
            if (ts > fs.hd) {
              for (let Cs = fs.hd; Cs < ts; Cs++) Os.push(bk(ss.slot(Cs)));
              zs = {
                type: null,
                pos: [...ss.UC],
                numSlots: ts - fs.hd,
                ironChest: null
              }
            } else Ps && (Os = Kk(Cs));
            return {
              player: ks,
              chestOrCreative: Os,
              chest: zs,
              creative: Ps,
              selectedSlot: ss.selectedSlot,
              freeSlots: ss.freeSlots()
            }
          }), (0, uk.i)("creative")),
          hotbar: Bk(ss, (() => {
            if (0 === ss.length) return ak;
            const Cs = [];
            for (let ss = 0; ss < Vk; ss++) Cs.push(Es(ss));
            return {
              items: Cs,
              ammo: ss.amountOf("Ammo"),
              selectedSlot: ss.selectedSlot
            }
          }), (0, uk.f)("DisplayName", "GunStats")),
          crafting: Bk(ss, Os.read, null, Os.watchFocus),
          heldItemAim: Bk(ss, (() => {
            var Cs;
            if (!ts()) return Fk;
            const ks = null === (Cs = ss.hO()) || void 0 === Cs ? void 0 : Cs.typeObj,
              os = "Gun" === (null === ks || void 0 === ks ? void 0 : ks.type);
            return {
              gun: os,
              aimable: os || !0 === (null === ks || void 0 === ks ? void 0 : ks.showsAimingUi),
              chargeName: "Chargeable" === (null === ks || void 0 === ks ? void 0 : ks.type) ? ks.name : null
            }
          }), null, (ss => function(ss, Cs) {
            let ts = ss();
            return (0, lk.z)((() => {
              const ks = ss();
              ks !== ts && (ts = ks, Cs(ks))
            }))
          }(ts, ss)))
        },
        events: {
          hotbarSlotRequested: (0, uk.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, uk.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, uk.c)("numkeyPressed"),
          inventoryDropRequested: (0, uk.c)("DropInvenItem"),
          chestToggled: (0, uk.c)("chestToggleFromServer"),
          chestRefreshed: (0, uk.c)("chestRefreshedFromServer", gk),
          inventorySynced: (0, uk.c)("syncedInvenFromServer", gk),
          enchantingTableOpened: (0, uk.c)("enchantingTable", (ss => {
            let {
              position: ts,
              Yp: ks
            } = ss;
            return {
              position: [...ts],
              blockName: Cs.getMetaInfo(ks).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Cs) {
            ss.selectSlot(Cs), ss.flush(ks)
          },
          removeInventoryItem(Cs) {
            let {
              slot: ts,
              amount: ks,
              drop: Es
            } = Cs;
            return os(ss.remove(ts, ks, Es))
          },
          swapInventorySlots(Cs) {
            let {
              a: ts,
              b: ks
            } = Cs;
            return os(ss.swap(ts, ks))
          },
          moveInventoryItem(Cs) {
            let {
              from: ts,
              to: ks,
              amount: Es
            } = Cs;
            return os(ss.move(ts, ks, Es))
          },
          quickMoveInventoryItem(Cs) {
            let {
              slot: ts,
              start: ks,
              end: Es,
              amount: Ps
            } = Cs;
            return os(ss.quickMove(ts, ks, Es, Ps))
          },
          closeChest() {
            ss.closeChest(), ss.flush(ks), Ps.j.vx("chestClosedByPlayer")
          },
          focusCrafting(ss) {
            Os.setFocus(ss)
          },
          craftRecipe(Cs) {
            let {
              name: ts,
              tO: ks,
              times: Es
            } = Cs;
            return os(ss.craft(ts, ks, Es))
          },
          salvageItem(Cs) {
            let {
              slot: ts,
              name: ks,
              amount: Es
            } = Cs;
            return os(ss.salvage(ts, ks, Es))
          },
          enchantItem(Cs) {
            let {
              slot: ts,
              level: ks,
              tablePos: os
            } = Cs;
            ss.enchant(ts, ks, os)
          }
        },
        queries: {
          enchantingOffer(ts) {
            let {
              slot: ks,
              blockName: os
            } = ts;
            return function(ss, Cs, ts, ks) {
              const os = ss.slot(ts);
              if (!os || !Cs.getClientOption("canCraft") || !(0, Sk.n)(ks) || (0, Sk.j)(os.attributes)) return Lk;
              const Es = (0, vk.enchantmentPerksOf)(Cs.getItemId(os.name));
              if (0 === Es.length) return Lk;
              const Ps = [];
              for (let Os = 0; Os < nk.e; Os++) {
                const {
                  commonProb: ss,
                  uncommonProb: Cs,
                  rareProb: ts,
                  epicProb: os,
                  legendaryProb: Es,
                  level: zs
                } = (0, Sk.e)(ks, Os);
                Ps.push({
                  level: zs,
                  odds: [ss, Cs, ts, os, Es].map((ss => 100 * ss))
                })
              }
              return {
                perks: [...Es],
                options: Ps
              }
            }(ss, Cs, ks, os)
          }
        }
      }
    }
    const Lk = Object.freeze({
      perks: [],
      options: []
    });

    function gk() {
      return null
    }

    function Uk(ss, Cs, ts, ks) {
      const os = [];
      for (let Es = 0; Es < ts; Es++) {
        const ts = ss.getUint16(Cs + 2 * Es, !0);
        0 !== ts && os.push(ks.nameOfId(ts))
      }
      return os
    }
    class yk {
      constructor(ss) {
        this.api = ss, this.positions = new Map, this.targeted = {
          JCs: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          RT: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(ss) {
        let Cs = this.positions.get(ss);
        return Cs || (this.api.checkValid(ss) || this.api.isLocal(ss) ? (Cs = [NaN, NaN, NaN], this.api.readPosition(ss, Cs), this.positions.set(ss, Cs), Cs) : null)
      }
      zos() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Cs, ts] of this.positions) this.api.readPosition(Cs, ts) || this.api.checkValid(Cs) || this.api.isLocal(Cs) || this.positions.delete(Cs);
        const ss = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (fs.z.playerFlags(ss, 0) & fs.zd.Breaking) && fs.z.breakingProgress(ss, 0) >= 0, this.isBreaking)
          for (let Cs = 0; Cs < 3; Cs++) this.breaking[Cs] = fs.z.breakingPos(ss, 0, Cs)
      }
      refreshTarget() {
        const ss = this.api.apiView,
          Cs = fs.z.targetBlockId(ss, 0);
        if (this.hasTarget = Cs !== fs.Uc, this.hasTarget) {
          const ts = this.targeted;
          ts.JCs = Cs;
          for (let Cs = 0; Cs < 3; Cs++) ts.position[Cs] = fs.z.targetBlock(ss, 0, Cs), ts.normal[Cs] = fs.z.targetNormal(ss, 0, Cs), ts.RT[Cs] = fs.z.targetAdjacent(ss, 0, Cs)
        }
      }
      despawned(ss) {
        const Cs = this.positions.get(ss);
        Cs && !this.api.isLocal(ss) && (Cs.fill(NaN), this.positions.delete(ss))
      }
    }
    var Wk = ts(44188),
      ik = ts(44166),
      rk = ts(39346),
      Zk = ts(39471);
    const Qk = 1,
      Jk = 2;
    class Ik {
      constructor() {
        this.game = new Zk.f, this.client = new Zk.f, this.hO = 0, this.movesFly = null
      }
      setGame(ss) {
        if (null === ss || "object" !== typeof ss) return !1;
        const {
          key: Cs,
          value: ts
        } = ss;
        return "string" === typeof Cs && (this.game.setBooleanType(Cs, Boolean(ts)), !0)
      }
      setClient(ss, Cs) {
        this.client.setBooleanType(ss, Cs)
      }
      clearGame() {
        this.game = new Zk.f, this.movesFly = null
      }
      setMovesFly(ss) {
        this.movesFly = ss
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Qk : 0) | (this.client._getTotalBooleanVal() ? Jk : 0)
      }
      write(ss) {
        const Cs = this.perms(),
          {
            movesFly: ts
          } = this;
        if (Cs === this.hO && null === ts) return !0;
        let ks = fs.Vb.Keep;
        return null !== ts && (ks = ts ? fs.Vb.On : fs.Vb.Off), !(!ss || !(0, fs.ue)(ss, 0, ks, Cs, ts ? 1 : 0)) && (this.hO = Cs, this.movesFly = null, !0)
      }
    }
    var Yk = ts(44314);
    class dk {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = ss, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Os.e,
          get y() {
            return Cs()
          }
        }
      }
      get hasView() {
        const ss = this.api.apiView,
          Cs = fs.z.viewProj;
        return 0 !== Cs(ss, 0, 3) || 0 !== Cs(ss, 0, 7) || 0 !== Cs(ss, 0, 11) || 0 !== Cs(ss, 0, 15)
      }
      get cameraPosition() {
        const ss = this.api.apiView,
          {
            eye: Cs
          } = this;
        for (let ts = 0; ts < 3; ts++) Cs[ts] = fs.z.eye(ss, 0, ts);
        return Cs
      }
      get cameraDirection() {
        const ss = this.api.apiView,
          Cs = fs.z.viewProj,
          ts = Cs(ss, 0, 3),
          ks = Cs(ss, 0, 7),
          os = Cs(ss, 0, 11),
          Es = Math.hypot(ts, ks, os),
          {
            forward: Ps
          } = this;
        return Es > 0 && (Ps[0] = ts / Es, Ps[1] = ks / Es, Ps[2] = os / Es), Ps
      }
      get cameraHeading() {
        return fs.z.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return fs.z.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return fs.z.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return fs.z.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(ss) {
        return this.screenPos(ss, !0)
      }
      screenPos(ss, Cs) {
        this.clip(ss, Cs);
        const {
          clipX: ts,
          clipY: ks,
          clipW: os
        } = this;
        if (os > 0) {
          const ss = ts / os * 50,
            Cs = -ks / os * 50;
          return Math.abs(ss) <= this.screenBandPct.x && Math.abs(Cs) <= this.screenBandPct.y ? {
            x: 50 + ss,
            y: 50 + Cs
          } : this.clampToBand(ss, Cs)
        }
        const Es = this.cameraPosition,
          Ps = Math.hypot(ss[0] - Es[0], ss[1] - Es[1], ss[2] - Es[2]),
          Os = this.api.apiView,
          zs = fs.z.viewProj,
          hs = Ps > 0 ? ts / Ps : 0,
          ps = Ps > 0 ? -ks / Ps : 0,
          xs = Math.hypot(zs(Os, 0, 1), zs(Os, 0, 5), zs(Os, 0, 9)),
          Ds = hs / Math.hypot(zs(Os, 0, 0), zs(Os, 0, 4), zs(Os, 0, 8)),
          qs = ps / xs,
          Hs = !(Math.abs(Ds) >= .001 || Math.abs(qs) >= .001);
        return this.clampToBand(hs, Hs ? -(xs || 1) : ps)
      }
      projectDirectionToScreenPos(ss) {
        if (!this.hasView) return;
        const Cs = this.cameraPosition,
          ts = this.along;
        for (let ks = 0; ks < 3; ks++) ts[ks] = Cs[ks] + 10 * ss[ks];
        return this.screenPos(ts, !1)
      }
      projectWorldPosToViewport(ss) {
        this.clip(ss, !0);
        const {
          clipX: Cs,
          clipY: ts,
          clipW: ks
        } = this;
        return ks > 0 ? {
          x: 50 + Cs / ks * 50,
          y: 50 - ts / ks * 50
        } : null
      }
      clip(ss, Cs) {
        Cs && (0, Yk.b)();
        const ts = this.api.apiView,
          ks = ss[0] - fs.z.origin(ts, 0, 0),
          os = ss[1] - fs.z.origin(ts, 0, 1),
          Es = ss[2] - fs.z.origin(ts, 0, 2),
          Ps = fs.z.viewProj;
        this.clipX = Ps(ts, 0, 0) * ks + Ps(ts, 0, 4) * os + Ps(ts, 0, 8) * Es + Ps(ts, 0, 12), this.clipY = Ps(ts, 0, 1) * ks + Ps(ts, 0, 5) * os + Ps(ts, 0, 9) * Es + Ps(ts, 0, 13), this.clipW = Ps(ts, 0, 3) * ks + Ps(ts, 0, 7) * os + Ps(ts, 0, 11) * Es + Ps(ts, 0, 15)
      }
      clampToBand(ss, Cs) {
        return (0, Os.i)(ss, Cs, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var ek = ts(6683);
    const Nk = new TextEncoder,
      mk = new Uint8Array(fs.P * fs.L);
    class jk {
      constructor() {
        this.buttons = [], this.hO = !0
      }
      set(ss) {
        this.buttons = ss, this.hO = !1
      }
      attached() {
        this.hO = 0 === this.buttons.length
      }
      write(ss) {
        if (this.hO) return;
        const Cs = new Uint8Array(fs.P),
          ts = new Uint8Array(fs.P);
        let ks = 0,
          os = 0;
        for (const {
            id: Es,
            keycode: Ps
          }
          of this.buttons) {
          if (ks === fs.P) break;
          const {
            read: ss,
            written: Os
          } = Nk.encodeInto(Es, mk.subarray(os, os + fs.L));
          if (ss < Es.length) continue;
          const zs = ek.l[Ps];
          Cs[ks] = "number" === typeof zs ? zs : 0, ts[ks] = Os, ks++, os += Os
        }
        this.hO = (0, fs.fe)(ss, 0, ks, Cs, ts, mk.subarray(0, os))
      }
    }

    function so(ss, Cs, ts) {
      const ks = Nk.encode(Cs);
      return ks.length <= fs.L && function(ss, Cs, ts, ks) {
        return (0, xt.d)(), (0, fs.uf)(ss, Cs, ts, ks)
      }(ss, 0, ts ? 1 : 0, ks)
    }
    var Co = ts(42421);
    const to = new TextDecoder,
      ko = new TextEncoder,
      oo = new Uint8Array(0),
      Eo = [0, 0, 0],
      Po = {
        off: fs.Bd.Off,
        key: fs.Bd.Key,
        touch: fs.Bd.Touch
      };
    class Oo {
      constructor(ss) {
        var Cs;
        this.options = ss, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new jk, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Vs.q.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Ik, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Rx = ss => {
          if ((0, qs.g)(ss)) throw ss;
          this.onError(ss)
        }, this.api = ss.api, this.tables = ss.tables, this.onError = null !== (Cs = ss.onError) && void 0 !== Cs ? Cs : ss => {
          console.error("Error in client game callback", ss)
        }, this.renderFrame = new dk(this.api, ss.screenBandY), this.live = new yk(this.api), this.chunks = new DC(this.api.memory, (() => this.api.apiView)), this.items = new yt({
          api: this.api,
          tables: ss.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: ss.beforeOp
        });
        const ts = () => this.stopped() ? null : this.cmd,
          ks = () => this.sessionLive;
        this.entityInfoWatch = new qk({
          cmd: ts,
          onError: this.onError
        }), this.entityInfo = new fk({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: ks
        }), this.particles = new tk({
          cmd: ts,
          isSessionLive: ks,
          onError: this.onError
        }), this.clientApi = new Ft({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: ss.tables,
          cmd: ts,
          sendCmd: () => this.sendCmd(),
          isSessionLive: ks,
          beforeWrite: () => {
            var Cs;
            if (this.stopped()) return !1;
            const ts = this.generation;
            return !1 !== (null === (Cs = ss.beforeWrite) || void 0 === Cs ? void 0 : Cs.call(ss)) && ts === this.generation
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
        }), this.scriptedCamera = new ds({
          api: this.api,
          reportError: Cs => {
            var ts;
            this.Rx(Cs), null === (ts = ss.reportCameraFault) || void 0 === ts || ts.call(ss, Cs)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: ss.cameraScreen,
          showFacing: ss.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Rk(this.items, this.tables, (() => this.localPlayerAlive()), this.Rx), this.itemSources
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
        const Cs = this.sessionLive ? this.sendCmd() : null;
        return null !== Cs && (ts = Cs, ks = 0, os = ss[0], Es = ss[1], Ps = ss[2], (0, xt.d)(), (0, fs.ne)(ts, ks, os, Es, Ps));
        var ts, ks, os, Es, Ps
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(ss) {
        const Cs = this.liveCmd();
        return null === Cs ? (this.pendingZoom = ss, !1) : (this.pendingZoom = null, (0, fs.jg)(Cs, 0, ss, 1))
      }
      HZ(ss) {
        const Cs = this.stopped() ? null : this.cmd;
        return null !== Cs && (0, fs.fg)(Cs, 0, ss ? 1 : 0)
      }
      respawn() {
        const ss = this.sessionLive ? this.sendCmd() : null;
        return null !== ss && (Cs = ss, ts = 0, (0, xt.d)(), (0, fs.Ef)(Cs, ts));
        var Cs, ts
      }
      bindCustomButtonKeys(ss) {
        this.customButtons.set(ss)
      }
      pressCustomButton(ss, Cs) {
        const ts = this.sessionLive ? this.sendCmd() : null;
        return null !== ts && so(ts, ss, Cs)
      }
      padMove(ss, Cs, ts, ks, os, Es) {
        const Ps = this.liveCmd();
        return null !== Ps && (0, fs.bf)(Ps, 0, ss, Cs, ts, ks, os, Es)
      }
      thirdPersonFor(ss) {
        const Cs = this.liveCmd();
        return null !== Cs && (0, fs.og)(Cs, 0, null !== ss && void 0 !== ss ? ss : 1 / 0)
      }
      send(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== ks && Dt(ks, ts ? Ds.Dd : 0, ss, (0, ys.c)(Cs))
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
        const Cs = () => ss.isStopped;
        this.stopped = Cs, this.cmd = ss.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const ts = this.api.apiView;
        this.overflowGen = fs.z.eventOverflowGen(ts, 0), this.resyncOwed = 0 !== fs.z.eventOverflowMask(ts, 0), ss.setGameHost(this), ss.setEventWalker((ss => {
          this.api.walk(ss, this, Cs)
        }))
      }
      watchPromptPick(ss) {
        this.promptWatch = ss, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : zo(fs.z.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? fs.wc.None : fs.z.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : fs.z.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === ss || ss >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, ss, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(ss) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(ss)
      }
      netEvent(ss) {
        "connection" === ss.type ? ss.phase === Ds.J.Activated && ss.conn !== this.activeConn && ss.conn > this.closedThrough ? (this.endSession(), this.activeConn = ss.conn, this.endGameGrants(), this.dropGameCamera()) : ss.phase !== Ds.J.Left && ss.phase !== Ds.J.Closed || ss.conn !== this.activeConn ? ss.phase === Ds.J.Resumed && 0 !== this.activeConn && ss.conn > this.closedThrough && (this.activeConn = ss.conn) : this.closeGame() : ss.conn === this.activeConn && 0 !== ss.conn && (ss.zx === ik.q ? this.gunHit(ss.payload) : ss.zx === Hk.lc.EditItemCraftingRecipes || ss.zx === ik.M ? this.items.touch() : (this.serverOptions(ss), this.gameMessage(ss)));
        const Cs = this.options.onNetEvent;
        Cs && this.guard((() => {
          Cs(ss)
        }))
      }
      serverOptions(ss) {
        const Cs = this.options.serverOptions,
          ts = Cs ? this.decoded(Tk, ss) : null;
        if (Cs && ts) {
          this.guard((() => {
            Cs.applyNewClientOptions(ts)
          }));
          const ss = ts.holdThirdPerson;
          void 0 !== ss && (this.thirdPersonWanted = ss, this.writeOwedThirdPerson())
        }
      }
      gameMessage(ss) {
        let Cs = null;
        try {
          Cs = function(ss) {
            if ("message" !== ss.type || ss.zx !== Hk.lc.GameCodeMessage || ss.payloadKind !== Ds.wc.Msgpack) return null;
            const Cs = (0, ys.b)(ss.payload);
            if (null === Cs || "object" !== typeof Cs || "string" !== typeof Cs.messageType) throw new Error("GameCodeMessage without a messageType");
            return Cs
          }(ss)
        } catch (ts) {
          this.sessionLive && this.onError(ts)
        }
        if (Cs) {
          const {
            messageType: ss,
            data: ts
          } = Cs;
          if ((0, Bs.e)(ss)) return void this.guard((() => {
            (0, Bs.c)(ss, ts)
          }));
          "freeCamPerms" === ss && this.freeCam.setGame(ts) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Cs => {
            Cs.onReceivedMessageFromServer(ss, ts)
          }))
        }
      }
      decoded(ss, Cs) {
        try {
          return ss(Cs)
        } catch (ts) {
          return this.onError(ts), null
        }
      }
      setClientFreeCameraGrant(ss, Cs) {
        this.freeCam.setClient(ss, Cs), this.writeFreeCam()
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
        const Cs = this.highlight;
        this.highlightOwed = null === Cs ? !(0, fs.He)(ss, 0, Eo, Eo, 0) : !(0, fs.He)(ss, 0, Cs.pos, Cs.normal, 1)
      }
      localPlayerBound(ss) {
        var Cs, ts;
        if (0 === this.activeConn || this.sessionLive && ss === this.boundId) return;
        const ks = this.sessionLive;
        let os, Es, Ps, Os;
        this.endSession(), ks && this.restartGameCamera();
        try {
          var zs;
          this.session = null;
          const ss = this.options.sessionInfo(this.activeConn);
          if (this.session = ss, !ss) return;
          os = ss.gameNameWithVariation, Es = null !== (zs = (0, Gs.ic)(os)) && void 0 !== zs ? zs : void 0, Ps = (0, as.p)(ss.lobbyName), Os = (0, as.z)(ss.lobbyName)
        } catch (ws) {
          return void this.onError(ws)
        }
        const hs = {
          localPlayerId: String(ss)
        };
        let ps = {},
          xs = [];
        try {
          var Ds, qs;
          ps = null !== (Ds = null === (qs = this.options.gameFactory((0, Gs.mc)(os))) || void 0 === qs ? void 0 : qs(Os, Ps, Es, hs)) && void 0 !== Ds ? Ds : {}
        } catch (ws) {
          this.Rx(ws)
        }
        try {
          var fs, Hs;
          xs = (0, Fs.c)(null === (fs = (Hs = this.options).defaultPlugins) || void 0 === fs ? void 0 : fs.call(Hs, Os, Ps, Es, hs), ps.plugins)
        } catch (ws) {
          this.Rx(ws)
        }
        const Ts = [ps, ...xs];
        this.owners = Ts, this.tickers = Ts.filter((ss => void 0 !== ss.kD)), this.renderers = Ts.filter((ss => void 0 !== ss.onAfterRender)), this.receivers = Ts.filter((ss => void 0 !== ss.onReceivedMessageFromServer)), this.writeAltVeto(Ts), this.writeHooks(Ts), this.writePublicLobby(Os), this.writeLocalDbId(null !== (Cs = null === (ts = this.session) || void 0 === ts ? void 0 : ts.playerDbId) && void 0 !== Cs ? Cs : null), this.boundId = ss, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Ts, (ss => {
          var Cs;
          null === (Cs = ss.onCreate) || void 0 === Cs || Cs.call(ss, this.clientApi)
        }));
        const Ms = this.generation;
        setTimeout((() => {
          Ms === this.generation && !0 === this.tables.getClientOption("creative") && Kk(this.tables)
        }), 0)
      }
      chunkSlot(ss, Cs, ts, ks, os, Es) {
        this.chunks.apply(ss, Cs, ts, ks, os, Es)
      }
      entityAdded(ss) {
        var Cs;
        this.entityInfo.stale(ss), null === (Cs = this.options.replayEntities) || void 0 === Cs || Cs.entityAdded(ss)
      }
      entityInfoChanged(ss) {
        var Cs;
        this.entityInfo.stale(ss), null === (Cs = this.options.replayEntities) || void 0 === Cs || Cs.entityInfoChanged(ss)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const ss = performance.now();
          this.round(this.tickers, ho), (0, lk.e)(performance.now() - ss)
        }
      }
      afterWalk(ss) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Cs = this.options.replayEntities;
        Cs && this.guard((() => {
          this.entityInfoWatch.want(Dk, Cs.wantsWatch), Cs.flush(this.entityInfoWatch.on)
        }));
        const ts = this.api.apiView,
          ks = fs.z.frameMs(ts, 0);
        rk.k.frame(ks, fs.z.heading(ts, 0), fs.z.pitch(ts, 0), rk.g[ss]);
        const os = (0, lk.n)(ss, ks);
        if (null !== os) {
          const ss = this.renderFrame;
          this.guard((() => {
            (0, wk.d)().turnDamageIndicators(ss.cameraHeading), (0, wk.d)().turnSoundCues(ss.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(os)
          })), this.round(this.renderers, (Cs => {
            Cs.onAfterRender(os, ss)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== os)
        } catch (Ps) {
          this.Rx(Ps)
        }
        this.showZoom(), this.items.flush(this.Rx), this.writePromptWatch(), this.writeCustomButtons();
        const Es = this.ticks;
        this.ticks = 0, (0, lk.l)(Es, ss, os, this.Rx)
      }
      entityRemoved(ss) {
        this.live.despawned(ss), this.entityInfo.removed(ss)
      }
      ackEventOverflow() {
        const ss = this.api.apiView,
          Cs = fs.z.eventOverflowGen(ss, 0),
          ts = Cs - this.overflowGen >>> 0;
        if (0 === ts && !this.resyncOwed) return;
        this.overflowGen = Cs;
        const ks = fs.z.eventOverflowMask(ss, 0),
          os = this.cmd;
        0 === ks || null === os || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, fs.qe)(os, 0, ks);
        const Es = this.options.onEventOverflow;
        0 !== ts && Es && this.guard((() => {
          Es(ks, ts)
        }))
      }
      gameCall(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
        if (ss === fs.mc.Director) try {
          return this.scriptedCamera.call(Cs, ts, ks, os, Es, Ps)
        } catch (hs) {
          return this.Rx(hs), fs.kb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return ss === fs.mc.AltVeto ? fs.m.Allow : 0;
        try {
          return this.callGames(ss, Cs, ts, ks, os, Es, Ps, Os)
        } catch (hs) {
          throw (0, qs.g)(hs) && (this.fault = hs), hs
        }
      }
      takeFault() {
        const ss = this.fault;
        return this.fault = void 0, ss
      }
      callGames(ss, Cs, ts, ks, os, Es, Ps, Os) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: zs
        } = this.options, hs = String(this.boundId);
        switch (ss) {
          case fs.mc.AltVeto:
          case fs.mc.AltAction: {
            const Os = 0 !== Ps,
              [ps, xs, Ds] = Os ? [Cs, ts, ks] : [void 0, void 0, void 0],
              qs = Os ? zs.nameOfId(os) : "Air",
              Hs = zo(Es);
            if (ss === fs.mc.AltAction) return this.first((ss => {
              var Cs;
              return null === (Cs = ss.onPlayerAltAction) || void 0 === Cs ? void 0 : Cs.call(ss, hs, ps, xs, Ds, qs, Hs)
            })), 0;
            const Ts = this.first((ss => {
              var Cs;
              return null === (Cs = ss.onPlayerAttemptAltAction) || void 0 === Cs ? void 0 : Cs.call(ss, hs, ps, xs, Ds, qs, Hs)
            }));
            return "preventAction" === Ts ? fs.m.Prevent : "preventPlacement" === Ts ? fs.m.PreventPlacement : fs.m.Allow
          }
          case fs.mc.Click: {
            const ss = Os,
              ps = 0 !== (ss & fs.W.Alt),
              xs = 0 !== (ss & fs.W.HasPos),
              Ds = xs ? zs.nameOfId(os) : "Air",
              [qs, Hs, Ts] = xs ? [Cs, ts, ks] : [null, null, null],
              Ms = zo(Es),
              ws = 0 !== (ss & fs.W.Up),
              Xs = zo(Ps);
            if (0 === (ss & fs.W.AttackOnly) && this.first((ss => {
                var Cs, ts;
                return ws ? null === (Cs = ss.onPlayerClickUp) || void 0 === Cs ? void 0 : Cs.call(ss, hs, ps, qs, Hs, Ts, Ds, Ms) : null === (ts = ss.onPlayerClick) || void 0 === ts ? void 0 : ts.call(ss, hs, ps, qs, Hs, Ts, Ds, Ms)
              })), !ws && !ps && null !== Xs) {
              const ss = this.clientApi.getPositionView(Xs),
                Cs = ss ? [ss[0], ss[1], ss[2]] : [0, 0, 0];
              this.first((ss => {
                var ts;
                return null === (ts = ss.onPlayerAttackEntity) || void 0 === ts ? void 0 : ts.call(ss, hs, Xs, Cs)
              }))
            }
            return 0
          }
          case fs.mc.ChangeBlock: {
            const ss = zs.nameOfId(os),
              Ps = zs.nameOfId(Es);
            return this.first((os => {
              var Es;
              return null === (Es = os.onPlayerChangeBlock) || void 0 === Es ? void 0 : Es.call(os, hs, Cs, ts, ks, ss, Ps)
            })), 0
          }
          case fs.mc.DropItem: {
            const ss = zs.nameOfId(Cs);
            return this.first((Cs => {
              var os;
              return null === (os = Cs.onPlayerDropItem) || void 0 === os ? void 0 : os.call(Cs, hs, ss, ts, ks)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${ss}`)), 0
        }
      }
      changeBlockFail(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = os === fs.Oc ? null : to.decode(this.api.eventBytes(Es, Math.min(os, Ps)));
        this.failures.push({
          zt: [ss, Cs, ts],
          ht: ks,
          xt: Os
        })
      }
      changeBlockFailEnd() {
        const ss = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Cs => {
          var ts;
          null === (ts = Cs.onChangeBlockFail) || void 0 === ts || ts.call(Cs, ss)
        })), this.vx("blockChangeRefused", null), this.vx("EditBoard", {
          pos: null
        }), this.vx("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(ss, Cs, ts, ks, os, Es) {
        ss === fs.yc.ChestOpened ? this.items.chestOpened(ts, ks, os) : ss !== fs.yc.Synced && ss !== fs.yc.ChestClosed && ss !== fs.yc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(ss, Cs, ts, ks) {
            switch (ss) {
              case fs.yc.Synced:
                Ps.j.vx("syncedInvenFromServer");
                break;
              case fs.yc.ChestOpened:
              case fs.yc.ChestClosed:
                Ps.j.vx("chestToggleFromServer", ss === fs.yc.ChestOpened, !0);
                break;
              case fs.yc.ChestRefreshed:
                Ps.j.vx("chestRefreshedFromServer");
                break;
              case fs.yc.EnchantingTable:
                Ps.j.vx("enchantingTable", {
                  Yp: ks,
                  position: ts
                });
                break;
              case fs.yc.HotbarRequest:
                Ps.j.vx("setSelectedInventorySlotI", Cs, !0);
                break;
              case fs.yc.Scrolled:
                Ps.j.vx("ScrollInventorySlot", Cs);
                break;
              case fs.yc.NumberKey:
                Ps.j.vx("numkeyPressed", Cs + 1);
                break;
              case fs.yc.DropRequested:
                Ps.j.vx("DropInvenItem", 0 !== Cs);
                break;
              default:
                throw new qs.b(`InventoryEvent of no kind: what ${ss}`)
            }
          }(ss, Cs, [ts, ks, os], Es)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(ss, Cs, ts, ks) {
        this.vx("shotPlayer", {
          playerId: String(ss),
          damage: Cs,
          wasCrit: 0 !== ks,
          distance: ts
        })
      }
      localHurt(ss, Cs) {
        this.vx("closeShopOnDamaged", null), this.guard((() => {
          Ps.j.vx("damagedByOtherPlayer", {
            ro: null,
            direction: Number.isNaN(Cs) ? null : Cs,
            SE: ss
          })
        }))
      }
      attackHit(ss, Cs, ts, ks, os) {
        this.guard((() => {
          Ps.j.vx("yourAttackHit", {
            Uo: ks,
            screenPos: this.renderFrame.projectDirectionToScreenPos([ss, Cs, ts]),
            hitSelf: os
          })
        }))
      }
      physicsType(ss) {
        this.localPhysicsType = ss, this.vx("PlayerPhysicsTypeUpdate", ss)
      }
      vehicleEffect(ss, Cs, ts, ks, os) {
        this.guard((() => {
          ss === Ds.Qd.UPDATE ? (0, cs.l)(Cs, {
            icon: ts,
            level: ks,
            displayName: null,
            durationMs: os
          }) : bs.b.remove(Cs)
        }))
      }
      zoomChanged(ss) {
        this.zoom = ss, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.vx("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.vx("showBottomMessage", Co.d)
      }
      showZoom() {
        const ss = this.scriptedCamera.holdsView();
        !this.zoomUnshown || ss && this.zoomHeld || (this.zoomUnshown = !1, this.vx("cameraZoomSet", this.zoom)), this.zoomHeld = ss
      }
      gunHit(ss) {
        this.guard((() => {
          const {
            ro: Cs,
            Zo: ts
          } = (0, Wk.c)(ik.q, ss);
          Ps.j.vx("damagedByOtherPlayer", {
            ro: Cs,
            direction: ts
          })
        }))
      }
      uiEvent(ss, Cs, ts, ks, os, Es, Ps, Os) {
        this.guard((() => {
          Xk(ss, Cs, [ts, ks, os], Es, this.items, this.options.tables, (() => to.decode(this.api.eventBytes(Ps, Os))))
        }))
      }
      writeAltVeto(ss) {
        const Cs = this.cmd;
        if (!Cs) return;
        let ts;
        try {
          ts = function(ss, Cs) {
            const ts = new Set;
            let ks = !1;
            for (const os of ss)
              if (os.onPlayerAttemptAltAction) {
                if (ks = !0, !os.altVetoBlocks) return {
                  mode: fs.Yd.All,
                  roots: []
                };
                for (const ss of os.altVetoBlocks) ts.add(Cs.getMetaInfo(ss).rootId)
              } return ks ? ts.size > fs.Gc ? {
              mode: fs.Yd.All,
              roots: []
            } : {
              mode: fs.Yd.Filter,
              roots: [...ts]
            } : {
              mode: fs.Yd.Off,
              roots: []
            }
          }(ss, this.options.tables)
        } catch (os) {
          this.onError(os), ts = {
            mode: fs.Yd.All,
            roots: []
          }
        }
        if (ts.mode === fs.Yd.Off && !this.vetoSet) return;
        const ks = new Uint8Array(new Uint32Array(ts.roots).buffer);
        (0, fs.Mf)(Cs, 0, ts.mode, ts.roots.length, ks) ? this.vetoSet = ts.mode !== fs.Yd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(ss) {
        const Cs = this.cmd;
        if (!Cs) return;
        const ts = function(ss) {
          let Cs = 0;
          for (const ts of ss) ts.onPlayerAltAction && (Cs |= 1 << fs.mc.AltAction), (ts.onPlayerClick || ts.onPlayerClickUp || ts.onPlayerAttackEntity) && (Cs |= 1 << fs.mc.Click), ts.onPlayerChangeBlock && (Cs |= 1 << fs.mc.ChangeBlock), ts.onPlayerDropItem && (Cs |= 1 << fs.mc.DropItem);
          return Cs
        }(ss);
        (0 !== ts || this.hooksSet) && ((0, fs.Wf)(Cs, 0, ts) ? this.hooksSet = 0 !== ts : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const ss = this.cmd;
        ss && !this.stopped() && this.customButtons.write(ss)
      }
      writePromptWatch() {
        const ss = this.cmd,
          Cs = this.promptWatch;
        Cs !== this.promptWatchSent && ss && !this.stopped() && (0, fs.tg)(ss, 0, Po[Cs]) && (this.promptWatchSent = Cs)
      }
      writePublicLobby(ss) {
        const Cs = this.cmd;
        Cs && ss !== this.writtenPublicLobby && ((0, fs.hg)(Cs, 0, ss ? 1 : 0) ? this.writtenPublicLobby = ss : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(ss) {
        const Cs = this.cmd;
        Cs && ((0, fs.Zf)(Cs, 0, null === ss ? 0 : 1, null === ss ? oo : ko.encode(ss)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(ss) {
        const Cs = this.generation;
        for (const ks of this.owners) {
          if (Cs !== this.generation) break;
          try {
            const Cs = ss(ks);
            if (void 0 !== Cs) return Cs
          } catch (ts) {
            this.Rx(ts)
          }
        }
      }
      vx(ss, Cs) {
        this.guard((() => {
          Ps.j.vx(ss, Cs)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (ss) {
          this.Rx(ss)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (ss) {
          this.Rx(ss)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Vs.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const ss = this.owners;
        let Cs;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (ks) {
          Cs = ks
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (ks) {
          Cs ??= ks
        }
        this.round(ss, po, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (ks) {
          Cs ??= ks
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (ks) {
          Cs ??= ks
        }
        const ts = this.options.onSessionEnd;
        if (ts) try {
          ts()
        } catch (ks) {
          this.onError(ks)
        }
        void 0 !== Cs && this.Rx(Cs)
      }
      round(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = this.generation;
        for (const Es of ss) {
          if (ks !== this.generation) break;
          try {
            Cs(Es)
          } catch (os) {
            ts ? this.onError(os) : this.Rx(os)
          }
        }
      }
      guard(ss) {
        try {
          ss()
        } catch (Cs) {
          this.Rx(Cs)
        }
      }
    }

    function zo(ss) {
      return ss === fs.Pc ? null : String(ss)
    }

    function ho(ss) {
      ss.kD(Ds.Id)
    }

    function po(ss) {
      var Cs;
      null === (Cs = ss.onClose) || void 0 === Cs || Cs.call(ss)
    }

    function xo(ss, Cs) {
      ss.watch((() => {
        const ts = function(ss) {
          const Cs = [],
            ts = Math.min(Vk, ss.length);
          for (let os = 0; os < ts; os++) {
            var ks;
            const ts = null === (ks = ss.slot(os)) || void 0 === ks ? void 0 : ks.typeObj,
              Es = ts ? (0, vk.gunTypeOf)(ts.id) : void 0;
            void 0 !== Es && Cs.push(GC[Es])
          }
          return Cs
        }(ss);
        ts.length > 0 && (Cs.preload(ts.flatMap((ss => QC(ss)))), Cs.preload(QC(aC)))
      }))
    }
    var Do = ts(39399),
      qo = ts(6727),
      fo = ts(39447),
      Ho = ts(39381),
      To = ts(39432);

    function Mo(ss) {
      const Cs = (0, Do.countDecodesAs)(new qo.Howl({
          src: [...(0, Ho.q)(ss).src],
          pool: 15,
          preload: !1
        }), "sound"),
        ts = Cs.load.bind(Cs);
      return Cs.load = () => (Cs._preload = !0, (0, To.d)(ss), ts()), Cs
    }

    function wo(ss, Cs, ts) {
      const ks = ss.listener;
      if (ks.positionX) Xo(ks.positionX, Cs, ts, 0), Xo(ks.positionY, Cs, ts, 1), Xo(ks.positionZ, Cs, ts, 2), Xo(ks.forwardX, Cs, ts, 3), Xo(ks.forwardY, Cs, ts, 4), Xo(ks.forwardZ, Cs, ts, 5), Xo(ks.upX, Cs, ts, 6), Xo(ks.upY, Cs, ts, 7), Xo(ks.upZ, Cs, ts, 8);
      else {
        let ss = !1;
        for (let ks = 0; ks < 9; ks++) ss ||= Cs[ks] !== ts[ks];
        ss && (ks.setPosition(Cs[0], Cs[1], Cs[2]), ks.setOrientation(Cs[3], Cs[4], Cs[5], Cs[6], Cs[7], Cs[8]), ts.set(Cs))
      }
    }

    function Xo(ss, Cs, ts, ks) {
      Cs[ks] !== ts[ks] && (ss.value = Cs[ks], ts[ks] = Cs[ks])
    }
    class Ao {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(ss) {
        this.pose.set(ss);
        const Cs = qo.Howler.ctx;
        return !!Cs && (Cs !== this.watchedCtx && (this.watchedCtx = Cs, this.written.fill(Number.NaN), Cs.addEventListener("statechange", (() => {
          "running" === Cs.state && wo(Cs, this.pose, this.written)
        }))), "running" === Cs.state && wo(Cs, ss, this.written), !0)
      }
      muffle(ss) {
        (0, fo.h)(ss)
      }
      muffleSound(ss, Cs, ts) {
        (0, SC.c)(ss, Cs, ts)
      }
    }
    var So = ts(39658),
      uo = ts(42405);
    let no = null,
      vo = null;

    function Vo() {
      return null === no && (no = document.createElement("div"), no.className = "WasmCameraLayer", no.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(no)), no
    }

    function Go() {
      return vo ??= new uo.b(new So.g(Vo)), vo
    }

    function ao() {
      var ss;
      null === (ss = vo) || void 0 === ss || ss.clear(), Fo(null)
    }

    function Fo(ss) {
      ks.c.get("scriptedCameraFacing") !== ss && ks.c.set({
        scriptedCameraFacing: ss
      })
    }
    var Bo = ts(11671),
      bo = ts(11597),
      co = ts(42436),
      Ko = ts(44438),
      Ro = ts(5215);
    const Lo = Object.entries(fs.jc).reduce(((ss, Cs) => {
      let [ts, ks] = Cs;
      return ss[ks] = ts, ss
    }), []);

    function go(ss, Cs) {
      var ts;
      return 0 !== ((null !== (ts = ss.itemFlags[Cs]) && void 0 !== ts ? ts : 0) & fs.zc.Stackable)
    }
    const Uo = /^(0|[1-9][0-9]*)$/,
      yo = {
        displayName: (ss, Cs) => (0, vk.displayNameOf)(Cs),
        description: (ss, Cs) => (0, vk.descriptionOf)(Cs),
        type: (ss, Cs) => (0, vk.itemTypeOf)(Cs),
        clipSize: (ss, Cs) => (0, vk.clipSizeOf)(Cs),
        armourReduction: (ss, Cs) => (0, vk.armourReductionOf)(Cs),
        scopeType: (ss, Cs) => (0, vk.scopeTypeOf)(Cs),
        stackable: go,
        harvestType: (ss, Cs) => Lo[ss.blockHarvestTypes[Cs]],
        harvestLevel: (ss, Cs) => {
          const ts = ss.blockHarvestLevels[Cs];
          return ts === fs.Bc ? void 0 : ts
        },
        harvests: (ss, Cs) => {
          var ts;
          const ks = null !== (ts = ss.itemHarvests[Cs]) && void 0 !== ts ? ts : 0;
          return 0 !== ks ? Lo[ks] : void 0 === (0, vk.harvestsNullLevelOf)(Cs) ? void 0 : null
        },
        level: (ss, Cs) => {
          var ts, ks;
          const os = null !== (ts = ss.itemLevels[Cs]) && void 0 !== ts ? ts : fs.Bc;
          return os !== fs.Bc ? os : null !== (ks = (0, vk.harvestsNullLevelOf)(Cs)) && void 0 !== ks ? ks : void 0
        }
      };

    function Wo(ss, Cs, ts) {
      return ro(new Uint8Array(Math.floor(ss.length / Cs)), ss, Cs, ts)
    }

    function io(ss, Cs, ts) {
      return ro(new Uint16Array(Math.floor(ss.length / Cs)), ss, Cs, ts)
    }

    function ro(ss, Cs, ts, ks) {
      const os = new DataView(Cs.buffer, Cs.byteOffset, Cs.byteLength);
      for (let Es = 0; Es < ss.length; Es++) ss[Es] = ks(os, Es * ts);
      return ss
    }
    class Zo {
      constructor(ss, Cs) {
        this.options = Cs, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = ss => {
          const Cs = this.idOf(ss);
          if (void 0 === Cs) throw new Error(`No item is named ${ss}, an item's root`);
          return Cs
        };
        const ts = Cs => {
            const ts = Cs();
            return new Uint8Array(ss.memory().buffer, ss.scratch(), ts).slice()
          },
          ks = (new TextDecoder).decode(ts((() => ss.queries.itemNames()))).split("\n"),
          os = ts((() => ss.queries.blockProps())),
          Es = ts((() => ss.queries.itemProps()));
        this.props = {
          blockFlags: Wo(os, fs.C.BYTES, fs.C.flags),
          blockHarvestTypes: Wo(os, fs.C.BYTES, fs.C.harvestType),
          blockHarvestLevels: Wo(os, fs.C.BYTES, fs.C.harvestLevel),
          blockAttachedTops: io(os, fs.C.BYTES, fs.C.attachedTop),
          itemFlags: Wo(Es, fs.Ac.BYTES, fs.Ac.flags),
          itemHarvests: Wo(Es, fs.Ac.BYTES, fs.Ac.harvests),
          itemLevels: Wo(Es, fs.Ac.BYTES, fs.Ac.level)
        }, (0, Ro.h)(Object.freeze(ks)), (0, Ko.f)()
      }
      idOf(ss) {
        if ("number" === typeof ss) return void 0 === (0, Ro.e)(ss) ? void 0 : ss;
        const Cs = (0, Ro.b)(ss);
        return void 0 === Cs && Uo.test(ss) ? void 0 === (0, Ro.e)(+ss) ? void 0 : +ss : Cs
      }
      getMetaInfo(ss) {
        if (!ss || ss === Bo.d) return Bo.e;
        const Cs = this.idOf(ss);
        if (void 0 === Cs) throw new Error(`Item ${ss} not found in registry`);
        return this.metaOf(Cs)
      }
      blockRootId(ss) {
        return 0 !== ss && void 0 !== (0, Ro.e)(ss) ? this.metaOf(ss).rootId : ss
      }
      metaOf(ss) {
        return this.metas[ss] ??= (0, bo.k)((0, Ro.e)(ss), ss, this.rootIdOf, (0, vk.rootMetaDescOf)(ss))
      }
      getItemId(ss) {
        if (!ss || ss === Bo.d) return 0;
        const Cs = this.idOf(ss);
        if (void 0 === Cs) throw new Error(`Invalid block name. You sent ${ss}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Cs
      }
      getItemName(ss) {
        if (!ss || ss === Bo.d) return Bo.d;
        const Cs = this.idOf(ss);
        if (void 0 === Cs) throw new Error(`Item ${ss} not found in registry`);
        return (0, Ro.e)(Cs)
      }
      blockNameToBlockId(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (ss === Bo.d) return 0;
        let ts = this.idOf(ss);
        if (void 0 === ts || !this.isBlockId(ts)) {
          const Cs = ss.indexOf("|"),
            ks = Cs > 0 ? (0, Ro.b)(ss.slice(0, Cs)) : void 0;
          ts = void 0 !== ks && this.isBlockId(ks) && (0, vk.rootMetaDescOf)(ks) === ss ? ks : void 0
        }
        if (void 0 !== ts) return ts;
        if (!Cs) throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(ss) {
        return ss > 0 && ss < this.props.blockFlags.length
      }
      nameOfId(ss) {
        return 0 !== ss && (0, Ro.e)(ss) || Bo.d
      }
      itemType(ss) {
        const Cs = ss ? this.idOf(ss) : void 0;
        if (!Cs) return null;
        let ts = this.types.get(Cs);
        return void 0 === ts && (ts = Object.freeze({
          id: Cs,
          name: (0, Ro.e)(Cs),
          meta: this.getMetaInfo(Cs),
          stackable: go(this.props, Cs),
          type: (0, vk.itemTypeNameOf)(Cs),
          clipSize: (0, vk.clipSizeOf)(Cs),
          scopeType: (0, vk.scopeTypeOf)(Cs),
          showsAimingUi: (0, vk.showsAimingUi)(Cs)
        }), this.types.set(Cs, ts)), ts
      }
      getItemStat(ss, Cs) {
        if (co.b.has(Cs)) {
          const ts = "minChargeStateToUse" === Cs ? this.getMetaInfo(ss).rootName : this.getItemName(ss),
            ks = this.options.get((0, co.f)(ts, Cs));
          if (null !== ks && void 0 !== ks) return ks
        }
        return this.defaultStat(ss, Cs, this.statOf(Cs))
      }
      getDisplayName(ss) {
        return this.getItemStat(ss, "displayName")
      }
      getDefaultItemStat(ss, Cs) {
        return this.defaultStat(ss, Cs, this.statOf(Cs))
      }
      statOf(ss) {
        const Cs = yo[ss];
        return void 0 === Cs && function(ss, Cs) {
          throw new Error(`ClientApi.${ss} is not available yet in the wasm client (${Cs})`)
        }(`getItemStat("${ss}")`, `a table of the stat: the wasm client answers ${Object.keys(yo).join(", ")}`), Cs
      }
      defaultStat(ss, Cs, ts) {
        const ks = this.idOf(ss),
          os = void 0 === ks ? void 0 : ts(this.props, ks);
        return null !== os && void 0 !== os || "displayName" !== Cs ? os : this.getItemName(ss)
      }
      getClientOption(ss) {
        return this.options.get(ss)
      }
      getGunStats(ss) {
        return this.getClientOption(`${ss}GunStats`)
      }
      watchClientOption(ss, Cs) {
        return this.options.subscribe(ss, Cs)
      }
      isSolidBlockId(ss) {
        var Cs;
        return 0 !== ((null !== (Cs = this.props.blockFlags[ss]) && void 0 !== Cs ? Cs : 0) & fs.B.Solid)
      }
      isStackableId(ss) {
        return go(this.props, ss)
      }
      isFluidBlockId(ss) {
        var Cs;
        return 0 !== ((null !== (Cs = this.props.blockFlags[ss]) && void 0 !== Cs ? Cs : 0) & fs.B.Fluid)
      }
      canPlaceOverBlockId(ss) {
        var Cs;
        return 0 !== ((null !== (Cs = this.props.blockFlags[ss]) && void 0 !== Cs ? Cs : 0) & fs.B.PlaceOver)
      }
      attachedTopOf(ss) {
        var Cs;
        return null !== (Cs = this.props.blockAttachedTops[ss]) && void 0 !== Cs ? Cs : 0
      }
      isDroplessBlockId(ss) {
        return (0, vk.dropsNothing)(ss)
      }
    }

    function Qo(ss, Cs) {
      const ts = new Map;
      return (ks, os) => {
        const Es = Cs.idOf(ks),
          Ps = void 0 === Es ? null : (ks => {
            let os = ts.get(ks);
            if (void 0 === os) {
              const Es = ss.queries.salvageRecipe(ks),
                Ps = new DataView(ss.memory().buffer, ss.scratch(), Es),
                Os = [];
              for (let ss = 0; ss + fs.Od.BYTES <= Es; ss += fs.Od.BYTES) Os.push(Object.freeze({
                item: Cs.nameOfId(fs.Od.item(Ps, ss)),
                amt: fs.Od.amount(Ps, ss)
              }));
              os = 0 === Os.length ? null : Object.freeze(Os), ts.set(ks, os)
            }
            return os
          })(Es);
        if (null === Ps || void 0 === os) return Ps;
        const Os = os <= 0 ? 1 : os;
        return Ps.map((ss => {
          let {
            item: Cs,
            amt: ts
          } = ss;
          return {
            item: Cs,
            amt: ts * Os
          }
        }))
      }
    }
    var Jo = ts(39117),
      Io = ts(36484),
      Yo = ts(36691),
      eo = ts(11169),
      No = ts(39584),
      mo = ts(44260),
      jo = ts(53939);
    const sE = -1,
      CE = new Uint8Array(0),
      tE = new TextEncoder;

    function kE(ss) {
      if (null === ss) return null;
      const Cs = tE.encode(ss);
      return Cs.byteLength < Ds.Uc ? Cs : Cs.subarray(0, Ds.Uc - 1)
    }
    class oE {
      constructor(ss) {
        this.deps = ss, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = sE, this.keyframesSettled = !1, this.reloadFrom = sE
      }
      reloadKeyframes() {
        var ss, Cs;
        this.keyframesVersion = sE, this.reloadFrom = null !== (ss = null === (Cs = this.view()) || void 0 === Cs ? void 0 : Cs.version) && void 0 !== ss ? ss : sE
      }
      setPlayback(ss) {
        const Cs = 1 === this.deps.core.yzs(ss);
        return Cs && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = sE, this.reloadFrom = sE), Cs
      }
      async open(ss, Cs) {
        const ts = await this.deps.replay.open(ss, Cs);
        return "opening" === ts && (this.reloadKeyframes(), this.deps.recorder.prefetch()), ts
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(ss)), Cs)
      }
      setSpeed(ss) {
        this.deps.replay.setSpeed(ss)
      }
      setCameraMode(ss) {
        this.deps.replay.setCameraMode(jo.e.indexOf(ss))
      }
      view() {
        var ss;
        const Cs = fs.z.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Cs) return this.lastView = null, null;
        const ts = new DataView(this.deps.buffer(), Cs, fs.Fd.BYTES),
          ks = fs.Fd.version(ts, 0),
          os = this.lastView;
        if (null !== os && os.version === ks) return os;
        const Es = fs.Fd.markIn(ts, 0),
          Ps = {
            version: ks,
            state: fs.Fd.state(ts, 0),
            cameraMode: null !== (ss = jo.e[fs.Fd.cameraMode(ts, 0)]) && void 0 !== ss ? ss : "recording",
            kD: fs.Fd.kD(ts, 0),
            totalTicks: fs.Fd.totalTicks(ts, 0),
            speed: fs.Fd.speed(ts, 0),
            mark: Es === fs.Dd ? null : {
              inTick: Es,
              outTick: fs.Fd.markOut(ts, 0)
            },
            editVersion: fs.Fd.editVersion(ts, 0)
          };
        return this.lastView = Ps, Ps
      }
      keyframes() {
        const ss = this.view();
        if (null === ss) return [];
        ss.version !== this.reloadFrom && (this.reloadFrom = sE);
        const Cs = this.reloadFrom === sE && ss.state !== Ds.zd.Cropping && ss.state !== Ds.zd.None,
          ts = Cs ? ss.editVersion : ss.version;
        if (ts === this.keyframesVersion && Cs === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: ks
        } = this.deps, os = ks.Azs(), Es = ks.VM(), Ps = [];
        if (0 !== Es && os > 0) {
          const ss = new DataView(this.deps.buffer(), Es, os * Ds.Ic);
          for (let Cs = 0; Cs < os; Cs++) {
            const ts = Cs * Ds.Ic,
              ks = Cs => ss.getFloat64(ts + Cs, !0);
            Ps.push({
              kD: ss.getUint32(ts + Ds.Sc, !0),
              position: [ks(Ds.Pc), ks(Ds.Pc + 8), ks(Ds.Pc + 16)],
              direction: [ks(Ds.Lc), ks(Ds.Lc + 8), ks(Ds.Lc + 16)],
              easing: [ks(Ds.Mc), ks(Ds.Mc + 8), ks(Ds.Mc + 16), ks(Ds.Mc + 24)]
            })
          }
        }
        return this.keyframesVersion = ts, this.keyframesSettled = Cs, this.lastKeyframes = Ps, Ps
      }
      addKeyframe() {
        const ss = this.deps.apiView(),
          Cs = [fs.z.eye(ss, 0, 0), fs.z.eye(ss, 0, 1), fs.z.eye(ss, 0, 2)];
        return this.deps.replay.addKeyframe(Cs, function(ss, Cs) {
          const ts = Math.cos(Cs);
          return [ts * Math.sin(ss), -Math.sin(Cs), ts * Math.cos(ss)]
        }(fs.z.heading(ss, 0), fs.z.pitch(ss, 0)))
      }
      setKeyframe(ss) {
        return this.deps.replay.setKeyframe(ss.kD, Float64Array.from([...ss.position, ...ss.direction, ...ss.easing]))
      }
      moveKeyframe(ss, Cs) {
        return this.deps.replay.moveKeyframe(ss, Cs)
      }
      deleteKeyframes(ss, Cs) {
        return this.deps.replay.deleteKeyframes(ss, Cs)
      }
      setMark(ss) {
        var Cs, ts;
        return this.deps.replay.setMark(null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.inTick) && void 0 !== Cs ? Cs : -1, null !== (ts = null === ss || void 0 === ss ? void 0 : ss.outTick) && void 0 !== ts ? ts : -1)
      }
      crop(ss, Cs) {
        const ts = this.deps.replay.crop(ss, Cs);
        return ts && this.reloadKeyframes(), ts
      }
      save(ss) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(ss)
      }
      recorderControl(ss) {
        this.deps.recorder.control(ss)
      }
      recorderPrefs(ss, Cs) {
        this.deps.recorder.prefs(ss, Cs)
      }
      recorderOption(ss, Cs) {
        const ts = this.deps.cmd();
        return null !== ts && (0, fs.Af)(ts, 0, ss, null === Cs ? CE : tE.encode(Cs))
      }
      recordFlyingText(ss, Cs, ts, ks) {
        const os = this.deps.cmd(),
          Es = Math.max(0, Math.min(4294967295, Math.round(ks)));
        return null !== os && (0, fs.wf)(os, 0, Cs, ts, Es, tE.encode(ss))
      }
      recordPlayerKilled(ss, Cs, ts, ks) {
        const os = this.deps.cmd();
        return null !== os && (0, fs.Df)(os, 0, ss, Cs, Math.max(0, ts), tE.encode(ks))
      }
      recordKillfeed(ss, Cs, ts) {
        var ks, os;
        const Es = this.deps.cmd(),
          Ps = function(ss) {
            const Cs = ss.reduce(((ss, Cs) => {
                var ts;
                return ss + Hk.sb + (null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.byteLength) && void 0 !== ts ? ts : 0)
              }), 0),
              ts = new Uint8Array(Cs),
              ks = new DataView(ts.buffer);
            let os = 0;
            for (const Ps of ss) {
              var Es;
              ks.setUint16(os, null !== (Es = null === Ps || void 0 === Ps ? void 0 : Ps.byteLength) && void 0 !== Es ? Es : Ds.Uc, !0), os += Hk.sb, null !== Ps && (ts.set(Ps, os), os += Ps.byteLength)
            }
            return ts
          }([kE(ss.name), kE(ss.colour), kE(Cs.name), kE(Cs.colour), kE(ts)]);
        return null !== Es && (0, fs.yf)(Es, 0, null !== (ks = ss.id) && void 0 !== ks ? ks : fs.Qc, null !== (os = Cs.id) && void 0 !== os ? os : fs.Qc, Ps)
      }
      recorderSession(ss, Cs) {
        this.deps.recorder.session({
          session: Cs,
          lobbyType: ss.lobbyType,
          game: ss.gameNameWithVariation,
          lobby: ss.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.Tzs()
      }
      filePartDone(ss, Cs) {
        this.deps.recorder.filePartDone(ss, Cs)
      }
      fileDone(ss) {
        this.deps.recorder.fileDone(ss)
      }
    }
    const EE = -2147483648;
    class PE {
      constructor(ss) {
        var Cs;
        this.deps = ss, this.state = nk.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Cs = ss.now) && void 0 !== Cs ? Cs : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var ss, Cs, ts;
        return null === (ss = null === (Cs = (ts = this.deps).live) || void 0 === Cs ? void 0 : Cs.call(ts)) || void 0 === ss || ss
      }
      activated(ss) {
        var Cs, ts;
        this.live && (this.viewerShown(!0 === (null === (Cs = (ts = this.deps).viewerOpen) || void 0 === Cs ? void 0 : Cs.call(ts))), this.deps.client.recorderSession(ss, (0, jo.i)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var ss, Cs;
        this.live && (this.state.recording || !0 !== (null === (ss = (Cs = this.deps).viewerOpen) || void 0 === ss ? void 0 : ss.call(Cs))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Ds.jd.ToggleRecording)) : this.deps.notify(eo.b.appCantSave) : this.deps.notify(eo.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Ds.jd.SaveClip) : this.deps.notify(eo.b.appCantSave) : this.deps.notify(eo.b.clippingNotOn)
      }
      viewerShown(ss) {
        this.live && this.deps.client.recorderControl(ss ? Ds.jd.ViewerOpened : Ds.jd.ViewerClosed)
      }
      setPrefs(ss, Cs) {
        if (this.live) {
          const ts = ss && this.deps.canDownload();
          ts && this.releaseOptions(), this.deps.client.recorderPrefs(ts, Cs)
        }
      }
      setAllOptions(ss) {
        var Cs;
        this.live && (null === (Cs = this.heldOptions) || void 0 === Cs || Cs.clear(), ss.forEach(((ss, Cs) => {
          this.sendOption(Cs, ss)
        })))
      }
      setOption(ss, Cs) {
        this.live && (this.heldOptions ? this.heldOptions.set(ss, Cs) : this.sendOption(ss, Cs))
      }
      releaseOptions() {
        const ss = this.heldOptions;
        if (ss) {
          this.heldOptions = null;
          for (const [Cs, ts] of ss) this.sendOption(Cs, ts)
        }
      }
      sendOption(ss, Cs) {
        var ts;
        this.deps.client.recorderOption(ss, void 0 === Cs || null === Cs ? null : null !== (ts = JSON.stringify(Cs)) && void 0 !== ts ? ts : null)
      }
      recordFlyingText(ss, Cs, ts, ks) {
        this.live && this.deps.client.recordFlyingText(ss, Cs, ts, ks)
      }
      recordPlayerKilled(ss, Cs, ts, ks) {
        this.live && this.deps.client.recordPlayerKilled(ss, Cs, ts, ks)
      }
      recordKillfeed(ss, Cs, ts) {
        this.live && this.deps.client.recordKillfeed(ss, Cs, ts)
      }
      kD() {
        let ss = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, ss = {
            ...ss,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Cs = Math.floor((this.now() - this.recordingSince) / 1e3);
          Cs !== ss.seconds && (ss = {
            ...ss,
            seconds: Cs
          })
        }
        this.set(ss)
      }
      onEvent(ss) {
        var Cs, ts;
        const {
          notify: ks
        } = this.deps, os = eo.b;
        switch (ss.what) {
          case Ds.hd.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), ks(os.recordingStarted);
            break;
          case Ds.hd.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && ks(os.recordingStopped), this.saveState(Ds.sd.Recording, "saving");
            break;
          case Ds.hd.RecordingDiscarded:
            this.stopRecording(), ks(os.recordingDiscarded);
            break;
          case Ds.hd.RecordingTurnedOff:
            this.stopRecording(), ks(os.recordingTurnedOff);
            break;
          case Ds.hd.LimitReached:
            this.deps.canDownload() && ks(os.limitReached);
            break;
          case Ds.hd.ClipSaved:
            this.saveState(Ds.sd.Clip, "saving");
            break;
          case Ds.hd.ClipEmpty:
            ks(os.clipEmpty);
            break;
          case Ds.hd.ClippingNotOn:
            ks(os.clippingNotOn);
            break;
          case Ds.hd.Disallowed:
            ks(os.disallowed);
            break;
          case Ds.hd.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Ds.hd.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Ds.hd.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Ds.hd.SaveBusy:
            null === (Cs = (ts = this.deps).onSaveState) || void 0 === Cs || Cs.call(ts, ss.kind, "busy"), ks(os.saveBusy);
            break;
          case Ds.hd.CloseViewerFirst:
            ks(os.closeViewerFirst)
        }
      }
      fileReady(ss, Cs) {
        if (!this.deps.canDownload()) return this.saveState(ss, "failed"), void this.deps.notify(eo.b.appCantSave);
        this.deps.download(Cs), this.saveState(ss, "done"), this.deps.notify(ss === Ds.sd.Clip ? eo.b.clipSaved : eo.b.recordingSaved)
      }
      failed(ss) {
        this.saveState(ss, "failed"), this.deps.notify(ss === Ds.sd.Clip ? eo.b.clipFailed : eo.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(nk.b)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(ss, Cs) {
        var ts, ks;
        null === (ts = (ks = this.deps).onSaveState) || void 0 === ts || ts.call(ks, ss, Cs)
      }
      set(ss) {
        ss !== this.state && (this.state = ss, this.deps.onState(ss))
      }
    }
    const OE = new TextDecoder;

    function zE(ss, Cs, ts, ks) {
      const os = [];
      for (let Es = 0; Es < ks; Es++) {
        if (Cs + Hk.sb > ts) return null;
        const ks = ss.getUint16(Cs, !0);
        if (Cs += Hk.sb, ks !== Ds.Uc) {
          if (Cs + ks > ts) return null;
          os.push(OE.decode(new Uint8Array(ss.buffer, ss.byteOffset + Cs, ks))), Cs += ks
        } else os.push(null)
      }
      return Cs === ts ? os : null
    }

    function hE(ss, Cs) {
      let ts = new DataView(new ArrayBuffer(0)),
        ks = !0;
      const os = {
        replayFailed: (Cs, ts, ks) => {
          ss.replayFailed({
            reason: Cs,
            code: ts,
            version: ks
          })
        },
        replayOption: (Cs, os, Es, Ps) => {
          const Os = function(ss, Cs, ts, ks) {
            switch (Cs) {
              case Ds.td.Cleared:
                return 0 === ks ? null : void 0;
              case Ds.td.Text:
                return OE.decode(new Uint8Array(ss.buffer, ss.byteOffset + ts, ks));
              case Ds.td.Int:
                return ks === Int32Array.BYTES_PER_ELEMENT ? ss.getInt32(ts, !0) : void 0;
              case Ds.td.Double:
                return ks === Float64Array.BYTES_PER_ELEMENT ? ss.getFloat64(ts, !0) : void 0;
              default:
                return
            }
          }(ts, os, Es, Ps);
          void 0 !== Os ? ss.replayOption({
            key: Cs,
            value: Os
          }) : ks = !1
        },
        replayUiEvent: (Cs, os, Es, Ps, Os, zs) => {
          const hs = function(ss, Cs, ts, ks, os, Es, Ps) {
            const Os = Es + Ps;
            switch (Cs) {
              case Ds.xd.FlyingText: {
                const Ps = zE(ss, Es, Os, 1);
                return null !== Ps && null !== Ps[0] ? {
                  what: Cs,
                  cs: ts,
                  bs: ks,
                  angle: os,
                  contentJson: Ps[0]
                } : null
              }
              case Ds.xd.PlayerKilled: {
                const ks = zE(ss, Es, Os, 3);
                return ks ? {
                  what: Cs,
                  killstreak: ts,
                  dead: ks[0],
                  killer: ks[1],
                  withItem: ks[2]
                } : null
              }
              case Ds.xd.Killfeed: {
                const ts = zE(ss, Es, Os, 7);
                return ts ? {
                  what: Cs,
                  killerId: ts[0],
                  killerName: ts[1],
                  killerColour: ts[2],
                  victimId: ts[3],
                  victimName: ts[4],
                  victimColour: ts[5],
                  withItem: ts[6]
                } : null
              }
              default:
                return null
            }
          }(ts, Cs, os, Es, Ps, Os, zs);
          null !== hs ? ss.replayUiEvent(hs) : ks = !1
        },
        replayFilePart: (ts, os, Es, Ps) => {
          const Os = Cs();
          Es + Ps > Os.byteLength ? ks = !1 : ss.filePart(ts, os, new Uint8Array(Os, Es, Ps).slice())
        },
        replayFileReady: (Cs, ts, ks, os) => {
          ss.fileReady({
            save: Cs,
            kind: ts,
            parts: ks,
            bytes: os
          })
        },
        recorderEvent: (Cs, ts, ks) => {
          ss.recorderEvent({
            what: Cs,
            kind: ts,
            save: ks
          })
        },
        replayOpened: (Cs, ks, os) => {
          ss.replayOpened(OE.decode(new Uint8Array(ts.buffer, ts.byteOffset + ks, os)))
        }
      };
      return (ss, Cs, Es, Ps) => !(ss < Ds.fb.ReplayFailed || ss > Ds.fb.RecorderEvent) && (ts = Cs, ks = !0, (0, fs.de)(ss, Cs, Es, Ps, os) && ks)
    }

    function pE(ss) {
      let Cs = null;
      const ts = hE(ss, (() => {
        if (null === Cs) throw new Error("a recorder event read outside recorderEventReader's call");
        return Cs.buffer
      }));
      return (ss, ks) => {
        Cs = ks;
        try {
          ! function(ss, Cs) {
            const ts = ss.slice(),
              ks = new DataView(ts.buffer);
            for (let os = 0; os < ts.byteLength;) {
              if (os + Ds.bb > ts.byteLength) throw new Error(`the recorder module's events end mid-head at ${os}`);
              const ss = ks.getUint32(os, !0),
                Es = 65535 & ss,
                Ps = ss >>> 16,
                Os = os + Ds.bb;
              if (Os + Ps > ts.byteLength || !Cs(Es, ks, Os, Ps)) throw new Error(`the recorder module wrote a malformed event ${Es} (${Ps} bytes) at ${os}`);
              os = Os + (0, Ds.Ce)(Ps)
            }
          }(ss, ts)
        } finally {
          Cs = null
        }
      }
    }
    class xE {
      constructor(ss, Cs) {
        this.acks = ss, this.handlers = Cs, this.parts = new Map
      }
      onPart(ss, Cs, ts) {
        let ks = this.parts.get(ss);
        ks || (ks = [], this.parts.set(ss, ks)), ks[Cs] = ts, this.acks.filePartDone(ss, Cs)
      }
      onReady(ss) {
        var Cs;
        const ts = null !== (Cs = this.parts.get(ss.save)) && void 0 !== Cs ? Cs : [];
        this.parts.delete(ss.save);
        const ks = function(ss, Cs, ts) {
          if (ss.length !== Cs) return null;
          let ks = 0;
          for (let Ps = 0; Ps < Cs; Ps++) {
            if (void 0 === ss[Ps]) return null;
            ks += ss[Ps].byteLength
          }
          if (ks !== ts) return null;
          if (1 === Cs) return ss[0];
          const os = new Uint8Array(ts);
          let Es = 0;
          for (const Ps of ss) os.set(Ps, Es), Es += Ps.byteLength;
          return os
        }(ts, ss.parts, ss.bytes);
        this.acks.fileDone(ss.save), null === ks ? this.handlers.fileIncomplete(ss.save, ss.kind) : this.handlers.fileReady(ss.save, ss.kind, ks)
      }
      onDiscarded(ss) {
        this.parts.delete(ss)
      }
    }

    function DE() {
      return ts.e(80).then((() => ts(67135)))
    }
    class qE {
      constructor(ss) {
        var Cs;
        this.deps = ss, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: ts
        } = ss;
        this.recorder = new PE({
          client: ts,
          live: () => {
            var ss;
            return !0 !== (null === (ss = this.viewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          viewerOpen: ss.viewerOpen,
          notify: ss.notify,
          download: Cs => {
            var ts;
            null === (ts = ss.download) || void 0 === ts || ts.call(ss, Cs)
          },
          canDownload: null !== (Cs = ss.canDownload) && void 0 !== Cs ? Cs : () => !0,
          onState: ss.onRecorderState,
          onSaveState: ss.onSaveState
        }), this.parts = new xE(ts, {
          fileReady: (ss, Cs, ts) => {
            var ks;
            Cs === Ds.sd.Edited ? null === (ks = this.viewer) || void 0 === ks || ks.saveDone(ts) : this.recorder.fileReady(Cs, ts)
          },
          fileIncomplete: (ss, Cs) => {
            this.saveFailed(Cs)
          }
        });
        const ks = {
          replayFailed: ss => {
            var Cs;
            null === (Cs = this.viewer) || void 0 === Cs || Cs.onFailed(ss)
          },
          replayOption: Cs => {
            var ts;
            null === (ts = ss.onReplayOption) || void 0 === ts || ts.call(ss, Cs)
          },
          replayUiEvent: Cs => {
            var ts;
            null === (ts = ss.onReplayUiEvent) || void 0 === ts || ts.call(ss, Cs)
          },
          filePart: (ss, Cs, ts) => {
            this.parts.onPart(ss, Cs, ts)
          },
          fileReady: ss => {
            this.parts.onReady(ss)
          },
          replayOpened: Cs => {
            var ts;
            null === (ts = ss.onReplayOpened) || void 0 === ts || ts.call(ss, Cs)
          },
          recorderEvent: ss => {
            var Cs;
            switch (ss.what) {
              case Ds.hd.FileDiscarded:
                this.parts.onDiscarded(ss.save);
                break;
              case Ds.hd.SaveFailed:
                this.saveFailed(ss.kind);
                break;
              case Ds.hd.SaveBusy:
                if (null !== (Cs = this.viewer) && void 0 !== Cs && Cs.savePending) {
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
        this.sink = function(ss, Cs) {
          return {
            onReplayEvent: hE(ss, Cs)
          }
        }(ks, ss.buffer), this.recorderEvents = pE(ks)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var ss;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ss = this.deps.loadViewer) && void 0 !== ss ? ss : DE)().catch((ss => {
          throw this.viewerChunk = null, ss
        })), this.viewerChunk.then((ss => (this.viewer ??= new ss.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var ss, Cs;
            null === (ss = (Cs = this.deps).onViewerChange) || void 0 === ss || ss.call(Cs)
          }
        }), this.viewer))))
      }
      activated(ss) {
        this.recorder.activated(ss)
      }
      afterFrame(ss) {
        try {
          ss > 0 && this.recorder.kD()
        } finally {
          var Cs;
          null === (Cs = this.viewer) || void 0 === Cs || Cs.afterFrame()
        }
      }
      end() {
        var ss;
        null === (ss = this.viewer) || void 0 === ss || ss.end()
      }
      saveFailed(ss) {
        var Cs;
        ss === Ds.sd.Edited ? null === (Cs = this.viewer) || void 0 === Cs || Cs.saveFailed(!1) : this.recorder.failed(ss)
      }
    }
    var fE = ts(44172),
      HE = ts(44191),
      TE = ts(6674),
      ME = ts(44319);
    class wE {
      constructor(ss) {
        this.deps = ss, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(ss, Cs) {
        if (!this.deps.live() || 0 === ss && 0 === Cs) return;
        const ts = (0, Ws.v)(0, performance.now()),
          ks = this.deps.dragScale();
        (0, ME.j)((() => {
          (0, Ws.A)(Ds.Db.MouseDown, 0, 0, 0, ts), (0, Ws.A)(Ds.Db.MouseMove, 0, ss * ks, Cs * ks, 0), (0, Ws.A)(Ds.Db.MouseUp, 0, 0, 0, ts)
        }))
      }
      move(ss) {
        var Cs, ts;
        this.analogue[0] = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.x) && void 0 !== Cs ? Cs : 0, this.analogue[1] = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.y) && void 0 !== ts ? ts : 0, this.send()
      }
      holdVertical(ss, Cs) {
        const ts = "freeCamUp" === ss ? fs.Zb.Up : fs.Zb.Down;
        this.keys = Cs ? this.keys | ts : this.keys & ~ts, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const ss = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== ss && !(0, fs.ye)(ss, 0, this.analogue, this.keys)
      }
    }
    var XE = ts(5500),
      AE = ts(1176),
      SE = ts(881),
      uE = ts(91),
      nE = ts(36436),
      vE = ts(1156),
      lE = ts(11079);

    function VE() {
      const ss = ks.c.get("clientEscMenuOptions"),
        Cs = (0, AE.I)(ss);
      return {
        mouse: (0, uE.isMobile)() ? Cs : ss.mouseSensitivity,
        touch: Cs,
        fovPercent: (0, AE.p)(ss)
      }
    }

    function GE() {
      const ss = ks.c.get("clientEscMenuOptions"),
        Cs = ks.c.get("isTouchScreen") ? (0, AE.I)(ss) : ss.mouseSensitivity,
        ts = VE().mouse;
      return ts > 0 ? Cs / ts : 1
    }

    function aE(ss) {
      const Cs = () => {
        ss.setSoundPrefs(ks.c.get("soundVolume"), ks.c.get("soundOnFromAd"))
      };
      let ts = null;
      const os = () => {
        const {
          showFog: Cs,
          enableLighting: os,
          fogChunkDistance: Es,
          chunkFadeIn: Ps
        } = ks.c.get("clientEscMenuOptions"), Os = {
          showFog: Cs,
          lighting: os,
          fogChunks: Es,
          chunkFade: Ps,
          cellLight: (0, XE.l)("cellLight") ? (0, XE.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        ts && (0, Ds.pe)(ts) === (0, Ds.pe)(Os) && ts.fogChunks === Es || (ts = Os, ss.setEnvPrefs(ts))
      };
      let Es = null;
      const Os = () => {
        const Cs = function() {
          const ss = ks.c.get("clientEscMenuOptions");
          return {
            nametagsHidden: ks.c.get("areNametagsHidden"),
            crouchToggle: ss.crouchIsToggle,
            bhopDisabled: ss.disableBunnyHopping,
            disableBobbing: ss.disableBobbing,
            hitFreezeOff: !ss.hitFreeze,
            hitFreezeFull: ss.hitFreezeFull,
            ezTowering: ss.ezTowering ? (0, SE.e)() : null,
            ezBridging: ss.ezBridging,
            showChunkBorders: ss.showChunkBorders,
            touchWalk: !(0, lE.h)(),
            edgeGuard: ss.touchEdgeGuard,
            edgeGuardLong: (0, vE.b)(),
            nametagCutDistance: (0, nE.e)()
          }
        }();
        (0, Gs.Ie)(Es, Cs) || (Es = Cs, ss.setUiPrefs(Cs))
      };
      let zs = null;
      const hs = () => {
        const Cs = VE();
        (0, Gs.Ie)(zs, Cs) || (zs = Cs, ss.setLookPrefs(Cs))
      };
      Cs(), os(), Os(), hs();
      const ps = [(0, Ps.l)("appManagerUpdated|soundVolume", Cs), (0, Ps.l)("appManagerUpdated|soundOnFromAd", Cs), (0, Ps.l)("appManagerUpdated|clientEscMenuOptions", (() => {
        os(), Os(), hs()
      })), (0, Ps.l)(lE.e, Os), (0, Ps.l)("appManagerUpdated|enabledDebugFeatures", os), (0, Ps.l)("appManagerUpdated|areNametagsHidden", Os), (0, Ps.l)("appManagerUpdated|showDistantNametags", Os), (0, AE.J)(hs)];
      return () => {
        for (const ss of ps) ss()
      }
    }
    var FE = ts(44297),
      BE = ts(44300);
    var bE = (0, BE.c)("lend"),
      cE = (0, BE.c)("starting"),
      KE = (0, BE.c)("generation"),
      RE = (0, BE.c)("end");
    class LE {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, RE, {
          value: gE
        }), Object.defineProperty(this, bE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, KE, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, FE.d)(this, bE)[bE] || (0, FE.d)(this, cE)[cE]
      }
      async start(ss) {
        if (this.active) return "busy";
        const Cs = (0, FE.d)(this, KE)[KE];
        (0, FE.d)(this, cE)[cE] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, FE.d)(this, cE)[cE] = !1
        }
        if (Cs !== (0, FE.d)(this, KE)[KE]) return "refused";
        const ts = this.deps.beginSave();
        if (!ts) return "refused";
        const ks = Number(BigInt.asUintN(32, ss)),
          os = Number(BigInt.asUintN(32, ss >> 32n));
        let Es = "refused";
        return this.deps.recorderCall(((ss, Cs) => {
          const Ps = ts.editState,
            Os = ss.stage(Ps.length);
          0 !== Os ? (new Uint8Array(Cs.buffer, Os, Ps.length).set(Ps), ss.nhs(ts.headLen, ks, os) && (Es = "sealing")) : Es = "tooLarge"
        }), !0), "sealing" !== Es ? (ts.end(), Es) : ((0, FE.d)(this, bE)[bE] = ts, "sealing")
      }
      beforeRecorderStep() {
        const ss = (0, FE.d)(this, bE)[bE];
        if (!ss) return null;
        let Cs = -1,
          ts = 0;
        if (!this.deps.recorderCall((ss => {
            Cs = ss.Vhs(), Cs > 0 && (ts = ss.Ghs())
          }))) return (0, FE.d)(this, RE)[RE](ss, "stopped");
        if (Cs < 0) return (0, FE.d)(this, RE)[RE](ss, "read");
        if (0 === Cs) return null;
        const ks = ss.head(ts, Cs);
        let os = !1;
        if (ks && this.deps.recorderCall(((ss, ts) => {
            const Es = ss.stage(Cs);
            0 !== Es && (new Uint8Array(ts.buffer, Es, Cs).set(ks), os = !0)
          }), !0), os) return null;
        const Es = ss.givenUp();
        this.deps.recorderCall((ss => {
          ss.ahs()
        }));
        const Ps = (0, FE.d)(this, RE)[RE](ss, Es ? "givenUp" : "stopped");
        return Es && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), Ps
      }
      stop() {
        (0, FE.d)(this, KE)[KE]++;
        const ss = (0, FE.d)(this, bE)[bE];
        ss && (this.deps.recorderCall((ss => {
          ss.ahs()
        })), (0, FE.d)(this, RE)[RE](ss, "stopped"))
      }
    }

    function gE(ss, Cs) {
      return (0, FE.d)(this, bE)[bE] = null, ss.end(), Cs
    }

    function UE(ss, Cs) {
      const ts = new Uint8Array(4),
        ks = new DataView(ts.buffer);
      return ks.setUint8(0, ss ? 1 : 0), ks.setUint16(2, Math.max(0, Math.min(65535, Math.round(Cs))), !0), ts
    }

    function yE(ss, Cs) {
      return ss > function(ss) {
        return 16777216 + 314572.8 * Math.max(0, ss)
      }(Cs) + 33554432
    }
    let WE = null;

    function iE(ss) {
      return WE ??= async function(ss) {
        const Cs = ss.loadInFlight();
        Cs && await Cs.catch((() => {}));
        if (ss.trapped()) return "trapped";
        if (ss.busy() || !yE(ss.memoryBytes(), ss.clipSeconds())) return "Gx";
        ss.unload();
        let ts = !1;
        try {
          ts = await ss.load()
        } catch {
          ts = !1
        }
        if (!ts) return ss.trapped() ? "trapped" : ss.Nf() ? "Nf" : "failed";
        return "recycled"
      }(ss).finally((() => {
        WE = null
      })), WE
    }
    const rE = "Replay recording couldn't load, so try again.",
      ZE = "Replay recording stopped working, so reload the page to record replays again.",
      QE = new Set([Ds.jd.ToggleRecording, Ds.jd.SaveClip]);
    var JE = (0, BE.c)("bindings"),
      IE = (0, BE.c)("module"),
      YE = (0, BE.c)("memory"),
      dE = (0, BE.c)("trapped"),
      eE = (0, BE.c)("Nf"),
      NE = (0, BE.c)("recycleDue"),
      mE = (0, BE.c)("loading"),
      jE = (0, BE.c)("generation"),
      sP = (0, BE.c)("viewDrawn"),
      CP = (0, BE.c)("clip"),
      tP = (0, BE.c)("session"),
      kP = (0, BE.c)("control"),
      oP = (0, BE.c)("deferred"),
      EP = (0, BE.c)("coreU8"),
      PP = (0, BE.c)("coreU32"),
      OP = (0, BE.c)("moduleU8"),
      zP = (0, BE.c)("edited"),
      hP = (0, BE.c)("sendSession"),
      pP = (0, BE.c)("checkNotInEvents"),
      xP = (0, BE.c)("clipping"),
      DP = (0, BE.c)("busy"),
      qP = (0, BE.c)("use"),
      fP = (0, BE.c)("ensureLoaded"),
      HP = (0, BE.c)("loadOnce"),
      TP = (0, BE.c)("recycleAfterStep"),
      MP = (0, BE.c)("settleRecycle"),
      wP = (0, BE.c)("load"),
      XP = (0, BE.c)("attach"),
      AP = (0, BE.c)("resendHeld"),
      SP = (0, BE.c)("recycle"),
      uP = (0, BE.c)("send"),
      nP = (0, BE.c)("unload"),
      vP = (0, BE.c)("dropModule"),
      lP = (0, BE.c)("coreBytes"),
      VP = (0, BE.c)("coreWords"),
      GP = (0, BE.c)("moduleBytes"),
      aP = (0, BE.c)("loadFailed"),
      FP = (0, BE.c)("call"),
      BP = (0, BE.c)("guard"),
      bP = (0, BE.c)("trapOn");
    class cP {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, bP, {
          value: kO
        }), Object.defineProperty(this, BP, {
          value: tO
        }), Object.defineProperty(this, FP, {
          value: CO
        }), Object.defineProperty(this, aP, {
          value: sO
        }), Object.defineProperty(this, GP, {
          value: jP
        }), Object.defineProperty(this, VP, {
          value: mP
        }), Object.defineProperty(this, lP, {
          value: NP
        }), Object.defineProperty(this, vP, {
          value: eP
        }), Object.defineProperty(this, nP, {
          value: dP
        }), Object.defineProperty(this, uP, {
          value: YP
        }), Object.defineProperty(this, SP, {
          value: IP
        }), Object.defineProperty(this, AP, {
          value: JP
        }), Object.defineProperty(this, XP, {
          value: QP
        }), Object.defineProperty(this, wP, {
          value: ZP
        }), Object.defineProperty(this, MP, {
          value: rP
        }), Object.defineProperty(this, TP, {
          value: iP
        }), Object.defineProperty(this, HP, {
          value: WP
        }), Object.defineProperty(this, fP, {
          value: yP
        }), Object.defineProperty(this, qP, {
          value: UP
        }), Object.defineProperty(this, DP, {
          value: gP
        }), Object.defineProperty(this, xP, {
          value: LP
        }), Object.defineProperty(this, pP, {
          value: RP
        }), Object.defineProperty(this, hP, {
          value: KP
        }), Object.defineProperty(this, JE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, IE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, dE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, eE, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, NE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mE, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, jE, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, sP, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, CP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, tP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zP, {
          writable: !0,
          value: void 0
        }), (0, FE.d)(this, zP)[zP] = new LE({
          ensureLoaded: () => (0, FE.d)(this, fP)[fP](),
          recorderCall: (ss, Cs) => {
            Cs && (0, FE.d)(this, pP)[pP]("an edited save's stage");
            const ts = (0, FE.d)(this, FP)[FP](((Cs, ts) => (ss(Cs, ts), !0)));
            return null !== ts && void 0 !== ts && ts
          },
          beginSave: ss.beginSave,
          givenUp: ss.givenUp
        })
      }
      get active() {
        return null !== (0, FE.d)(this, IE)[IE]
      }
      get trapped() {
        return (0, FE.d)(this, dE)[dE]
      }
      get loading() {
        return null !== (0, FE.d)(this, mE)[mE]
      }
      prefetch() {
        (0, FE.d)(this, eE)[eE] || (0, FE.d)(this, dE)[dE] || (0, FE.d)(this, IE)[IE] || (0, FE.d)(this, mE)[mE] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, FE.d)(this, sP)[sP] = !0, (0, FE.d)(this, xP)[xP]() && (0, FE.d)(this, qP)[qP]()
      }
      prefs(ss, Cs) {
        (0, FE.d)(this, CP)[CP] = {
          on: ss,
          seconds: Cs
        }, (0, FE.d)(this, uP)[uP](Ds.ed.Prefs, UE(ss, Cs)), ss && (0, FE.d)(this, sP)[sP] && (0, FE.d)(this, qP)[qP]()
      }
      control(ss) {
        const Cs = function(ss) {
          return new Uint8Array([ss, 0, 0, 0])
        }(ss);
        if (QE.has(ss)) {
          if (!(0, FE.d)(this, dE)[dE]) return (0, FE.d)(this, IE)[IE] ? void(0, FE.d)(this, uP)[uP](Ds.ed.Control, Cs) : ((0, FE.d)(this, kP)[kP] = Cs, void(0, FE.d)(this, qP)[qP]());
          this.deps.failed(ZE)
        } else(0, FE.d)(this, eE)[eE] || this.deps.coreCommand(Ds.ed.Control, Cs)
      }
      session(ss) {
        (0, FE.d)(this, tP)[tP] = ss, (0, FE.d)(this, hP)[hP](ss)
      }
      filePartDone(ss, Cs) {
        (0, FE.d)(this, uP)[uP](Ds.ed.FilePartDone, function(ss, Cs) {
          const ts = new Uint8Array(8),
            ks = new DataView(ts.buffer);
          return ks.setUint32(0, ss, !0), ks.setUint32(4, Cs, !0), ts
        }(ss, Cs))
      }
      fileDone(ss) {
        return (0, FE.d)(this, uP)[uP](Ds.ed.FileDone, function(ss) {
          const Cs = new Uint8Array(4);
          return new DataView(Cs.buffer).setUint32(0, ss, !0), Cs
        }(ss)), (0, FE.d)(this, TP)[TP]()
      }
      saveEdited(ss) {
        return (0, FE.d)(this, pP)[pP]("saveEdited"), (0, FE.d)(this, zP)[zP].start(ss)
      }
      afterFrame() {
        if (!(0, FE.d)(this, IE)[IE]) return;
        "read" === (0, FE.d)(this, zP)[zP].beforeRecorderStep() && (0, FE.d)(this, TP)[TP]();
        const ss = (0, FE.d)(this, NE)[NE];
        (0, FE.d)(this, NE)[NE] = null;
        const Cs = (0, FE.d)(this, IE)[IE],
          ts = (0, FE.d)(this, YE)[YE];
        if (!Cs || !ts) return void(null === ss || void 0 === ss || ss.resolve((0, FE.d)(this, dE)[dE] ? "trapped" : "Gx"));
        const {
          core: ks
        } = this.deps, os = ks.fzs(2);
        let Es, Ps, Os, zs, hs = 0,
          ps = 0;
        if (0 !== os) {
          var xs, Ds;
          const ss = (0, FE.d)(this, VP)[VP]();
          hs = null !== (xs = ss[os >>> 2]) && void 0 !== xs ? xs : 0, ps = null !== (Ds = ss[1 + (os >>> 2)]) && void 0 !== Ds ? Ds : 0
        }
        try {
          if (ps > 0) {
            const ss = Cs.feed(ps);
            0 !== ss && (0, FE.d)(this, GP)[GP](ts).set((0, FE.d)(this, lP)[lP]().subarray(hs, hs + ps), ss)
          }
          Es = Cs.step(), Ps = Cs.bhs(), Os = Cs.chs(), zs = Cs.Khs()
        } catch (qs) {
          if (!(0, FE.d)(this, bP)[bP](qs)) throw null === ss || void 0 === ss || ss.resolve("Gx"), qs;
          return void(null === ss || void 0 === ss || ss.resolve("trapped"))
        }
        if (Es > 0) {
          const ss = ks.Dzs(2, Es);
          0 !== ss && (0, FE.d)(this, lP)[lP]().set((0, FE.d)(this, GP)[GP](ts).subarray(Ps, Ps + Es), ss)
        }
        if (Os > 0) {
          (0, FE.d)(this, oP)[oP] = [];
          try {
            this.deps.events(new Uint8Array(ts.buffer, zs, Os), ts)
          } catch (qs) {
            throw null === ss || void 0 === ss || ss.resolve("Gx"), qs
          } finally {
            const ss = (0, FE.d)(this, oP)[oP];
            (0, FE.d)(this, oP)[oP] = null;
            for (const [Cs, ts] of ss)(0, FE.d)(this, uP)[uP](Cs, ts)
          }
        }
        if (!(0, FE.d)(this, xP)[xP]() && !(0, FE.d)(this, DP)[DP]()) return (0, FE.d)(this, nP)[nP](), void(null === ss || void 0 === ss || ss.resolve("Gx"));
        null === ss || void 0 === ss || ss.resolve((0, FE.d)(this, SP)[SP]())
      }
      dispose() {
        (0, FE.d)(this, eE)[eE] = !0, (0, FE.d)(this, nP)[nP]()
      }
    }

    function KP(ss) {
      (0, FE.d)(this, uP)[uP](Ds.ed.Session, function(ss) {
        const Cs = new TextEncoder,
          ts = Cs.encode(ss.game).subarray(0, 65535),
          ks = Cs.encode(ss.lobby).subarray(0, 65535),
          os = new Uint8Array(22 + ts.length + 2 + ks.length),
          Es = new DataView(os.buffer);
        Es.setFloat64(0, ss.unixMs, !0), Es.setBigUint64(8, BigInt.asUintN(64, ss.session), !0), Es.setUint8(16, ss.lobbyType);
        let Ps = 20;
        for (const Os of [ts, ks]) Es.setUint16(Ps, Os.length, !0), os.set(Os, Ps + 2), Ps += 2 + Os.length;
        return os
      }({
        ...ss,
        unixMs: this.deps.unixNow()
      }))
    }

    function RP(ss) {
      false
    }

    function LP() {
      var ss, Cs;
      return null !== (ss = null === (Cs = (0, FE.d)(this, CP)[CP]) || void 0 === Cs ? void 0 : Cs.on) && void 0 !== ss && ss
    }

    function gP() {
      const ss = (0, FE.d)(this, IE)[IE];
      let Cs = !0;
      if (ss) try {
        Cs = ss.busy()
      } catch (ts) {
        if (!(0, FE.d)(this, bP)[bP](ts)) throw ts
      }
      return Cs || (0, FE.d)(this, zP)[zP].active
    }
    async function UP() {
      !(0, FE.d)(this, eE)[eE] && this.deps.allowed() ? await (0, FE.d)(this, fP)[fP]() : (0, FE.d)(this, kP)[kP] = null
    }

    function yP() {
      return (0, FE.d)(this, dE)[dE] || (0, FE.d)(this, eE)[eE] ? Promise.resolve(!1) : (0, FE.d)(this, IE)[IE] ? Promise.resolve(!0) : ((0, FE.d)(this, mE)[mE] ??= (0, FE.d)(this, HP)[HP](), (0, FE.d)(this, mE)[mE])
    }
    async function WP() {
      let ss = !1;
      try {
        return ss = await (0, FE.d)(this, wP)[wP](), ss
      } finally {
        ss || ((0, FE.d)(this, kP)[kP] = null), (0, FE.d)(this, mE)[mE] = null
      }
    }

    function iP() {
      if (!(0, FE.d)(this, IE)[IE]) return Promise.resolve((0, FE.d)(this, dE)[dE] ? "trapped" : "Gx");
      if (!(0, FE.d)(this, NE)[NE]) {
        let ss = () => {};
        const Cs = new Promise((Cs => {
          ss = Cs
        }));
        (0, FE.d)(this, NE)[NE] = {
          promise: Cs,
          resolve: ss
        }
      }
      return (0, FE.d)(this, NE)[NE].promise
    }

    function rP(ss) {
      const Cs = (0, FE.d)(this, NE)[NE];
      (0, FE.d)(this, NE)[NE] = null, null === Cs || void 0 === Cs || Cs.resolve(ss)
    }
    async function ZP() {
      let ss = (0, FE.d)(this, JE)[JE];
      if (!ss) {
        const Cs = (0, FE.d)(this, jE)[jE];
        try {
          ss = await this.deps.load()
        } catch (ts) {
          return Cs === (0, FE.d)(this, jE)[jE] && await (0, FE.d)(this, aP)[aP](ts), !1
        }
        if (Cs !== (0, FE.d)(this, jE)[jE]) return this.deps.unload(), !1;
        const ks = ss,
          os = (0, FE.d)(this, BP)[BP]((() => ks.Szs()));
        if (void 0 === os) return !1;
        const Es = this.deps.core.nzs();
        if (os !== Es) return await (0, FE.d)(this, aP)[aP](new Error(`recorder port version ${os}, the core's ${Es}`)), !1;
        (0, FE.d)(this, JE)[JE] = ss
      }
      const Cs = ss;
      try {
        if (!(0, FE.d)(this, BP)[BP]((() => ((0, FE.d)(this, IE)[IE] = new Cs.Rhs, (0, FE.d)(this, YE)[YE] = Cs.Fhs(), !0)))) return !1;
        (0, FE.d)(this, AP)[AP]();
        const ss = (0, FE.d)(this, kP)[kP];
        return (0, FE.d)(this, kP)[kP] = null, ss && (0, FE.d)(this, uP)[uP](Ds.ed.Control, ss), (0, FE.d)(this, XP)[XP]()
      } catch (ts) {
        return (0, FE.d)(this, nP)[nP](), await (0, FE.d)(this, aP)[aP](ts), !1
      }
    }

    function QP() {
      return this.deps.core.qzs(0), 1 === this.deps.core.qzs(1) || ((0, FE.d)(this, nP)[nP](), this.deps.failed(rE), !1)
    }

    function JP() {
      (0, FE.d)(this, CP)[CP] && (0, FE.d)(this, uP)[uP](Ds.ed.Prefs, UE((0, FE.d)(this, CP)[CP].on, (0, FE.d)(this, CP)[CP].seconds)), (0, FE.d)(this, tP)[tP] && (0, FE.d)(this, hP)[hP]((0, FE.d)(this, tP)[tP])
    }

    function IP() {
      return iE({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var ss, Cs;
          return null !== (ss = null === (Cs = (0, FE.d)(this, CP)[CP]) || void 0 === Cs ? void 0 : Cs.seconds) && void 0 !== ss ? ss : 0
        },
        trapped: () => (0, FE.d)(this, dE)[dE],
        busy: () => (0, FE.d)(this, DP)[DP](),
        loadInFlight: () => (0, FE.d)(this, mE)[mE],
        Nf: () => (0, FE.d)(this, eE)[eE],
        unload: () => {
          (0, FE.d)(this, nP)[nP]()
        },
        load: () => (0, FE.d)(this, fP)[fP]()
      })
    }

    function YP(ss, Cs) {
      (0, FE.d)(this, oP)[oP] ? (0, FE.d)(this, oP)[oP].push([ss, Cs]): (0, FE.d)(this, FP)[FP](((ts, ks) => {
        const os = ts.Bhs(Cs.length);
        0 !== os && (new Uint8Array(ks.buffer, os, Cs.length).set(Cs), ts.command(ss, Cs.length))
      }))
    }

    function dP() {
      (0, FE.d)(this, jE)[jE]++, (0, FE.d)(this, MP)[MP]("Gx"), (0, FE.d)(this, zP)[zP].stop(), this.deps.core.qzs(0), (0, FE.d)(this, vP)[vP](), (0, FE.d)(this, dE)[dE] || ((0, FE.d)(this, JE)[JE] = null, this.deps.unload())
    }

    function eP() {
      (0, FE.d)(this, FP)[FP]((ss => {
        ss.free()
      })), (0, FE.d)(this, IE)[IE] = null, (0, FE.d)(this, YE)[YE] = null, (0, FE.d)(this, OP)[OP] = null
    }

    function NP() {
      var ss;
      const Cs = this.deps.coreBuffer();
      return (null === (ss = (0, FE.d)(this, EP)[EP]) || void 0 === ss ? void 0 : ss.buffer) !== Cs && ((0, FE.d)(this, EP)[EP] = new Uint8Array(Cs)), (0, FE.d)(this, EP)[EP]
    }

    function mP() {
      var ss;
      const Cs = this.deps.coreBuffer();
      return (null === (ss = (0, FE.d)(this, PP)[PP]) || void 0 === ss ? void 0 : ss.buffer) !== Cs && ((0, FE.d)(this, PP)[PP] = new Uint32Array(Cs, 0, Cs.byteLength >>> 2)), (0, FE.d)(this, PP)[PP]
    }

    function jP(ss) {
      var Cs;
      const ts = ss.buffer;
      return (null === (Cs = (0, FE.d)(this, OP)[OP]) || void 0 === Cs ? void 0 : Cs.buffer) !== ts && ((0, FE.d)(this, OP)[OP] = new Uint8Array(ts)), (0, FE.d)(this, OP)[OP]
    }
    async function sO(ss) {
      await this.deps.staleOr(ss, (() => {
        this.deps.failed(rE)
      }))
    }

    function CO(ss) {
      const Cs = (0, FE.d)(this, IE)[IE],
        ts = (0, FE.d)(this, YE)[YE];
      if (Cs && ts) return (0, FE.d)(this, BP)[BP]((() => ss(Cs, ts)))
    }

    function tO(ss) {
      if (!(0, FE.d)(this, dE)[dE]) try {
        return ss()
      } catch (Cs) {
        if (!(0, FE.d)(this, bP)[bP](Cs)) throw Cs;
        return
      }
    }

    function kO(ss) {
      return ss instanceof WebAssembly.RuntimeError && ((0, FE.d)(this, dE)[dE] = !0, (0, FE.d)(this, IE)[IE] = null, (0, FE.d)(this, YE)[YE] = null, (0, FE.d)(this, OP)[OP] = null, (0, FE.d)(this, JE)[JE] = null, (0, FE.d)(this, kP)[kP] = null, (0, FE.d)(this, MP)[MP]("trapped"), this.deps.core.qzs(0), (0, FE.d)(this, zP)[zP].stop(), this.deps.crash(this.deps.markTrapped(ss)), this.deps.failed(ZE), !0)
    }
    var oO = ts(41850);
    const EO = new Map([
      ["skyblock", () => ts.e(66).then((() => ts(41845)))]
    ]);

    function PO(ss) {
      const Cs = EO.get(ss);
      return Cs ? Cs().then((() => {
        const Cs = (0, oO.e)(ss);
        if (!Cs) throw new Error(`${ss}'s replay hook module registered no hook`);
        return Cs
      })) : null
    }
    class OO {
      constructor(ss) {
        this.deps = ss, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(ss) {
        if (this.pending.clear(), ss === this.game && null !== this.hook) return void(this.all = !0);
        const Cs = ++this.generation;
        this.game = ss, this.hook = null, this.all = !1;
        const ts = this.deps.loadHook(ss);
        null === ts || void 0 === ts || ts.then((ss => {
          Cs === this.generation && (this.hook = ss, this.all = !0)
        }), (ss => {
          Cs === this.generation && this.deps.onError(ss)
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
          hook: Cs
        } = this;
        if (null === Cs || !ss || !this.all && 0 === this.pending.size) return;
        const ts = this.deps.cmd();
        if (null === ts) return;
        const {
          api: ks
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: ss,
            count: Cs
          } = Ok(ks, this.ids);
          this.ids = ss;
          for (let ts = 0; ts < Cs; ts++) this.pending.set(ss[ts], !0)
        }
        const os = this.ids = zk(this.ids, this.pending.size);
        let Es = 0;
        for (const hs of this.pending.keys()) os[Es++] = hs;
        const Ps = [],
          Os = hk(ks, os, Es, ((ss, Cs) => {
            null !== Cs && Ps.push({
              serverId: ss,
              info: Cs,
              spawned: !0 === this.pending.get(ss)
            })
          }));
        if (Os) {
          this.pending.clear();
          for (const {
              serverId: ss,
              info: ks,
              spawned: os
            }
            of Ps) try {
            Cs(ks, {
              setFacingTolerance: Cs => {
                null === Cs && os || Gt(ts, ss, Cs) || this.pending.set(ss, os)
              }
            })
          } catch (zs) {
            this.deps.onError(zs)
          }
        }
      }
    }
    var zO = (0, BE.c)("bindings"),
      hO = (0, BE.c)("module"),
      pO = (0, BE.c)("memory"),
      xO = (0, BE.c)("trapped"),
      DO = (0, BE.c)("generation"),
      qO = (0, BE.c)("loading"),
      fO = (0, BE.c)("lend"),
      HO = (0, BE.c)("givenUp"),
      TO = (0, BE.c)("afterSave"),
      MO = (0, BE.c)("opens"),
      wO = (0, BE.c)("saveAskedAt"),
      XO = (0, BE.c)("unload"),
      AO = (0, BE.c)("dropModule"),
      SO = (0, BE.c)("loadFailed"),
      uO = (0, BE.c)("saveReadsBody"),
      nO = (0, BE.c)("command"),
      vO = (0, BE.c)("call"),
      lO = (0, BE.c)("guard"),
      VO = (0, BE.c)("trapOn");
    class GO {
      constructor(ss) {
        this.deps = ss, Object.defineProperty(this, VO, {
          value: LO
        }), Object.defineProperty(this, lO, {
          value: RO
        }), Object.defineProperty(this, vO, {
          value: KO
        }), Object.defineProperty(this, nO, {
          value: cO
        }), Object.defineProperty(this, uO, {
          get: bO,
          set: void 0
        }), Object.defineProperty(this, SO, {
          value: BO
        }), Object.defineProperty(this, AO, {
          value: FO
        }), Object.defineProperty(this, XO, {
          value: aO
        }), Object.defineProperty(this, zO, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, hO, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pO, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xO, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, DO, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, qO, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, fO, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, HO, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, TO, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MO, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, wO, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, FE.d)(this, hO)[hO] && null === (0, FE.d)(this, TO)[TO]
      }
      async open(ss, Cs) {
        if ((0, FE.d)(this, xO)[xO]) return Ds.pd.ModuleTrap;
        let ts = (0, FE.d)(this, zO)[zO];
        if (!ts) {
          const ss = (0, FE.d)(this, DO)[DO];
          (0, FE.d)(this, qO)[qO]++;
          try {
            ts = await this.deps.load()
          } catch (os) {
            return (0, FE.d)(this, qO)[qO]--, ss !== (0, FE.d)(this, DO)[DO] ? "stopped" : (0, FE.d)(this, SO)[SO](os, Cs)
          }
          if ((0, FE.d)(this, qO)[qO]--, ss !== (0, FE.d)(this, DO)[DO]) return (0, FE.d)(this, zO)[zO] || 0 !== (0, FE.d)(this, qO)[qO] || (0, FE.d)(this, xO)[xO] || this.deps.unload(), "stopped";
          if ((0, FE.d)(this, xO)[xO]) return Ds.pd.ModuleTrap;
          const ks = ts.Szs(),
            Es = this.deps.core.nzs();
          if (ks !== Es) return (0, FE.d)(this, SO)[SO](new Error(`replay port version ${ks}, the core's ${Es}`), Cs);
          (0, FE.d)(this, zO)[zO] = ts
        }
        if (!(0, FE.d)(this, hO)[hO]) {
          const ss = ts;
          if (!(0, FE.d)(this, lO)[lO]((() => {
              (0, FE.d)(this, hO)[hO] = new ss.Lhs, (0, FE.d)(this, pO)[pO] = ss.Uhs()
            }))) return Ds.pd.ModuleTrap
        }
        let ks = !1;
        return (0, FE.d)(this, vO)[vO](((Cs, ts) => {
          null !== (0, FE.d)(this, TO)[TO] && Cs.step(0, 0);
          const os = Cs.stage(ss.length);
          0 !== os && (new Uint8Array(ts.buffer, os, ss.length).set(ss), Cs.open(), (0, FE.d)(this, HO)[HO] = (0, FE.d)(this, fO)[fO], (0, FE.d)(this, TO)[TO] = null, (0, FE.d)(this, MO)[MO]++, ks = !0)
        })) ? ks ? "opening" : Ds.pd.TooLarge : Ds.pd.ModuleTrap
      }
      beforeFrame(ss) {
        const Cs = (0, FE.d)(this, hO)[hO],
          ts = (0, FE.d)(this, pO)[pO];
        if (!Cs || !ts || null !== (0, FE.d)(this, TO)[TO]) return;
        const {
          core: ks
        } = this.deps, os = ks.Xzs(ss);
        if (os < 0) return;
        const Es = Math.floor(os);
        let Ps, Os;
        try {
          Ps = Cs.step(Es, os - Es), Os = Cs.bhs()
        } catch (hs) {
          return void(0, FE.d)(this, VO)[VO](hs)
        }
        const zs = ks.Dzs(1, Ps);
        if (0 === zs) {
          const ss = (0, FE.d)(this, vO)[vO]((ss => {
            ss.close()
          }));
          if (!ss) return;
          return (0, FE.d)(this, uO)[uO] ? (0, FE.d)(this, TO)[TO] = "drop" : (0, FE.d)(this, AO)[AO](), void ks.wzs(Ds.pd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), zs, Ps).set(new Uint8Array(ts.buffer, Os, Ps))
      }
      play() {
        (0, FE.d)(this, nO)[nO]((ss => {
          ss.play()
        }))
      }
      pause() {
        (0, FE.d)(this, nO)[nO]((ss => {
          ss.pause()
        }))
      }
      seek(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, FE.d)(this, nO)[nO]((ts => {
          ts.seek(ss, Cs)
        }))
      }
      setMark(ss, Cs) {
        return (0, FE.d)(this, nO)[nO]((ts => {
          ts.yhs(ss, Cs)
        }))
      }
      addKeyframe(ss, Cs) {
        return (0, FE.d)(this, nO)[nO]((ts => {
          ts.Whs(ss[0], ss[1], ss[2], Cs[0], Cs[1], Cs[2])
        }))
      }
      setKeyframe(ss, Cs) {
        return (0, FE.d)(this, nO)[nO]((ts => {
          ts.ihs(ss, Cs)
        }))
      }
      moveKeyframe(ss, Cs) {
        return (0, FE.d)(this, nO)[nO]((ts => {
          ts.Zhs(ss, Cs)
        }))
      }
      deleteKeyframes(ss, Cs) {
        return (0, FE.d)(this, nO)[nO]((ts => {
          ts.Qhs(ss, Cs)
        }))
      }
      crop(ss, Cs) {
        return null === (0, FE.d)(this, fO)[fO] && (0, FE.d)(this, nO)[nO]((ts => {
          ts.crop(ss, Cs)
        }))
      }
      beginSave() {
        const ss = (0, FE.d)(this, wO)[wO];
        if ((0, FE.d)(this, wO)[wO] = null, null !== ss && ss !== (0, FE.d)(this, MO)[MO]) return null;
        let Cs = 0,
          ts = null;
        if ((0, FE.d)(this, vO)[vO](((ss, ks) => {
            Cs = ss.save(), 0 !== Cs && (ts = new Uint8Array(ks.buffer, ss.Jhs(), ss.Ihs()).slice())
          })), 0 === Cs || !ts) return null;
        const ks = {
          headLen: Cs,
          editState: ts,
          givenUp: () => (0, FE.d)(this, HO)[HO] === ks,
          head: (ss, Cs) => {
            if ((0, FE.d)(this, fO)[fO] !== ks || !(0, FE.d)(this, uO)[uO]) return null;
            let ts = null;
            return (0, FE.d)(this, vO)[vO](((ks, os) => {
              const Es = ks.Yhs();
              0 !== Es && ss >= 0 && Cs >= 0 && ss + Cs <= Es && (ts = new Uint8Array(os.buffer, ks.dhs() + ss, Cs))
            })), ts
          },
          end: () => {
            if ((0, FE.d)(this, fO)[fO] !== ks) return;
            (0, FE.d)(this, fO)[fO] = null, (0, FE.d)(this, HO)[HO] = null, (0, FE.d)(this, vO)[vO]((ss => {
              ss.ehs()
            }));
            const ss = (0, FE.d)(this, TO)[TO];
            (0, FE.d)(this, TO)[TO] = null, "unload" === ss ? (0, FE.d)(this, XO)[XO]() : "drop" === ss && (0, FE.d)(this, AO)[AO]()
          }
        };
        return (0, FE.d)(this, fO)[fO] = ks, ks
      }
      askSave() {
        (0, FE.d)(this, wO)[wO] = (0, FE.d)(this, MO)[MO]
      }
      setSpeed(ss) {
        (0, FE.d)(this, nO)[nO]((Cs => {
          Cs.Nhs(ss)
        }))
      }
      setCameraMode(ss) {
        (0, FE.d)(this, nO)[nO]((Cs => {
          Cs.mhs(ss)
        }))
      }
      close() {
        (0, FE.d)(this, nO)[nO]((ss => {
          ss.close()
        }))
      }
      stop() {
        (0, FE.d)(this, DO)[DO]++, (0, FE.d)(this, uO)[uO] && ((0, FE.d)(this, vO)[vO]((ss => {
          ss.close()
        })), (0, FE.d)(this, hO)[hO]) ? (0, FE.d)(this, TO)[TO] = "unload" : (0, FE.d)(this, XO)[XO]()
      }
    }

    function aO() {
      (0, FE.d)(this, AO)[AO](), (0, FE.d)(this, xO)[xO] || ((0, FE.d)(this, zO)[zO] = null, this.deps.unload())
    }

    function FO() {
      (0, FE.d)(this, vO)[vO]((ss => {
        ss.free()
      })), (0, FE.d)(this, hO)[hO] = null, (0, FE.d)(this, pO)[pO] = null
    }
    async function BO(ss, Cs) {
      return await this.deps.staleOr(ss, (() => {}), {
        beforeReload: Cs
      }) ? "reloading" : Ds.pd.ModuleLoad
    }

    function bO() {
      return null !== (0, FE.d)(this, fO)[fO] && (0, FE.d)(this, HO)[HO] !== (0, FE.d)(this, fO)[fO]
    }

    function cO(ss) {
      return null === (0, FE.d)(this, TO)[TO] && (0, FE.d)(this, vO)[vO](ss)
    }

    function KO(ss) {
      const Cs = (0, FE.d)(this, hO)[hO],
        ts = (0, FE.d)(this, pO)[pO];
      return !(!Cs || !ts) && (0, FE.d)(this, lO)[lO]((() => {
        ss(Cs, ts)
      }))
    }

    function RO(ss) {
      if ((0, FE.d)(this, xO)[xO]) return !1;
      try {
        return ss(), !0
      } catch (Cs) {
        return (0, FE.d)(this, VO)[VO](Cs), !1
      }
    }

    function LO(ss) {
      if (!(ss instanceof WebAssembly.RuntimeError)) throw ss;
      (0, FE.d)(this, xO)[xO] = !0, (0, FE.d)(this, hO)[hO] = null, (0, FE.d)(this, pO)[pO] = null, (0, FE.d)(this, zO)[zO] = null, this.deps.crash(this.deps.markTrapped(ss)), this.deps.core.wzs(Ds.pd.ModuleTrap)
    }
    var gO = ts(8384),
      UO = ts(44425);
    const yO = "[bloxd-wasm-client]";
    const WO = String(EE);

    function iO(ss) {
      return null === ss || ss === WO ? void 0 : ss
    }

    function rO(ss) {
      var Cs, ts, ks, os, Es, Os, zs;
      switch (ss.what) {
        case Ds.xd.FlyingText: {
          let Cs;
          try {
            Cs = JSON.parse(ss.contentJson)
          } catch (hs) {
            return void console.warn(`${yO} a replay's flying text isn't JSON`, hs)
          }
          Ps.j.vx("forceFlyingMiddleMessage", {
            content: Cs,
            bs: ss.bs,
            angle: ss.angle,
            cs: ss.cs
          });
          break
        }
        case Ds.xd.PlayerKilled:
          (0, UO.f)({
            kind: "killed",
            body: {
              deadEId: null !== (Cs = iO(ss.dead)) && void 0 !== Cs ? Cs : "",
              killerEId: iO(ss.killer),
              withItem: null !== (ts = ss.withItem) && void 0 !== ts ? ts : "",
              killstreak: ss.killstreak
            }
          });
          break;
        case Ds.xd.Killfeed:
          (0, UO.f)({
            kind: "custom",
            body: {
              killer: {
                eId: iO(ss.killerId),
                name: null !== (ks = ss.killerName) && void 0 !== ks ? ks : void 0,
                colour: null !== (os = ss.killerColour) && void 0 !== os ? os : void 0
              },
              victim: {
                eId: iO(ss.victimId),
                name: null !== (Es = ss.victimName) && void 0 !== Es ? Es : void 0,
                colour: null !== (Os = ss.victimColour) && void 0 !== Os ? Os : void 0
              },
              withItem: null !== (zs = ss.withItem) && void 0 !== zs ? zs : ""
            }
          })
      }
    }
    const ZO = "[bloxd-wasm-client]";

    function QO(ss) {
      if (void 0 === ss || null === ss || "" === ss) return null;
      const Cs = Number(ss);
      return Number.isInteger(Cs) && Cs > EE && Cs <= 2147483647 ? Cs : null
    }

    function JO(ss) {
      return {
        id: QO(ss.eId),
        name: "string" === typeof ss.name ? ss.name : null,
        colour: "string" === typeof ss.colour ? ss.colour : null
      }
    }

    function IO(ss) {
      const Cs = (0, HE.j)(Hk.lc.PlayerKilled, (Cs => {
          var ts, ks;
          const os = (0, fE.i)(Cs);
          if (!(0, fE.b)(os)) return;
          const {
            deadEId: Es,
            killerEId: Ps,
            withItem: Os,
            killstreak: zs
          } = os;
          ss.recordPlayerKilled(null !== (ts = QO(Es)) && void 0 !== ts ? ts : EE, null !== (ks = QO(Ps)) && void 0 !== ks ? ks : EE, "number" === typeof zs ? zs : 0, "string" === typeof Os ? Os : "")
        })),
        ts = (0, HE.j)(Hk.lc.CustomKillfeed, (Cs => {
          const ts = (0, fE.i)(Cs);
          if (!(0, fE.b)(ts) || !(0, fE.b)(ts.killer) || !(0, fE.b)(ts.victim)) return;
          const {
            killer: ks,
            victim: os,
            withItem: Es
          } = ts;
          ss.recordKillfeed(JO(ks), JO(os), "string" === typeof Es ? Es : null)
        }));
      return () => {
        Cs(), ts()
      }
    }

    function YO(ss) {
      let Cs = null;
      const ts = () => {
        const {
          enableClipping: ts,
          clipDurationSeconds: os
        } = ks.c.get("clientEscMenuOptions"), Es = `${ts}:${os}`;
        Es !== Cs && (Cs = Es, ss.recorder.setPrefs(ts, os))
      };
      return ts(), (0, Ps.l)("appManagerUpdated|clientEscMenuOptions", ts)
    }
    const dO = "replayModule",
      eO = "recorderModule",
      NO = 64 << 20;

    function mO(ss, Cs, ts) {
      return function() {
        return ss.isStopped ? ts : Cs(...arguments)
      }
    }
    const jO = {
      open: () => Promise.reject(new Error(eo.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function sz() {
      return ts.e(84).then((() => ts(67177)))
    }

    function Cz(ss) {
      (0, eo.g)({
        text: ss,
        type: "Error"
      })
    }
    class tz {
      constructor(ss) {
        this.deps = ss, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Cs,
          api: ks,
          core: os
        } = ss, Es = () => ss.memory().buffer, Ps = () => Cs.isStopped ? null : Cs.rings.cmd, Os = mO(Cs, ((ss, Cs) => os.Dzs(ss, Cs)), 0), zs = () => os.nzs();
        let hs = null;
        this.replay = new GO({
          core: {
            Xzs: mO(Cs, (ss => os.Xzs(ss)), -1),
            Dzs: Os,
            nzs: zs,
            wzs: mO(Cs, (ss => {
              os.wzs(ss)
            }), void 0)
          },
          coreBuffer: Es,
          load: async () => (hs = await ts.e(85).then((() => ts(67186))), hs.loadReplayModule()),
          unload: () => {
            var ss;
            null === (ss = hs) || void 0 === ss || ss.unloadReplayModule()
          },
          markTrapped: ss => hs ? hs.markReplayTrapped(ss) : new Error(String(ss)),
          staleOr: (Cs, ts, ks) => ss.staleOr(dO, Cs, ts, ks),
          crash: Cs => {
            ss.reportFault(dO, Cs)
          }
        });
        let ps = null;
        this.recorder = new cP({
          core: {
            qzs: mO(Cs, (ss => os.qzs(ss)), 0),
            fzs: mO(Cs, (ss => os.fzs(ss)), 0),
            Dzs: Os,
            nzs: zs
          },
          coreCommand: (ss, Cs) => {
            var ts, ks;
            return null !== (ts = null === (ks = Ps()) || void 0 === ks ? void 0 : ks.writeCmd(ss, 0, Cs)) && void 0 !== ts && ts
          },
          coreBuffer: Es,
          load: async () => (ps = await sz(), ps.loadRecorderModule()),
          prefetch: () => {
            sz().then((ss => ss.prefetchRecorderModule())).catch((ss => {
              console.warn(`${ZO} the recorder module didn't prefetch, so a save loads it:`, ss)
            }))
          },
          unload: () => {
            var ss;
            null === (ss = ps) || void 0 === ss || ss.unloadRecorderModule()
          },
          markTrapped: ss => ps ? ps.markRecorderTrapped(ss) : new Error(String(ss)),
          memoryBytes: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = ps) || void 0 === Cs ? void 0 : Cs.recorderMemoryBytes()) && void 0 !== ss ? ss : 0
          },
          staleOr: (Cs, ts) => ss.staleOr(eO, Cs, ts),
          crash: Cs => {
            ss.reportFault(eO, Cs)
          },
          allowed: () => !0 === ss.options.get("canRecordReplays"),
          failed: ss => {
            this.runtime.recorder.stopped(), Cz(ss)
          },
          events: (ss, Cs) => {
            this.runtime.recorderEvents(ss, Cs)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: Cz,
          unixNow: () => Date.now()
        });
        const xs = new oE({
          core: {
            yzs: mO(Cs, (ss => os.yzs(ss)), 0),
            Tzs: mO(Cs, (() => {
              os.Tzs()
            }), void 0),
            VM: mO(Cs, (() => os.VM()), 0),
            Azs: mO(Cs, (() => os.Azs()), 0)
          },
          buffer: Es,
          apiView: () => ks.apiView,
          cmd: Ps,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new OO({
          api: ks,
          cmd: Ps,
          loadHook: PO,
          onError: ss => {
            console.warn(`${ZO} the recorded game's replay hooks:`, ss)
          }
        });
        const Ds = new qE({
          client: xs,
          buffer: Es,
          setHoldDraws: ss => {
            Cs.setHoldDraws(ss)
          },
          notify: eo.g,
          onRecorderState: () => {
            var ss;
            null === (ss = (0, mo.c)()) || void 0 === ss || ss.recorderChanged()
          },
          onViewerChange: () => {
            var ss;
            null === (ss = (0, mo.c)()) || void 0 === ss || ss.viewerChanged()
          },
          onReplayOption: Cs => {
            ! function(ss, Cs) {
              var ts, ks;
              const os = Hk.pb[Cs.key];
              if (void 0 === os) return;
              let Es = null !== (ts = Cs.value) && void 0 !== ts ? ts : JSON.parse(JSON.stringify(null !== (ks = gO.e[os]) && void 0 !== ks ? ks : null));
              if (null !== Cs.value && Cs.key < Hk.Tb.Environment && "string" === typeof Es) try {
                Es = JSON.parse(Es)
              } catch (Ps) {
                return void console.warn(`${yO} a replay's ${os} isn't JSON`, Ps)
              }
              ss.applyNewClientOptions({
                [os]: Es
              })
            }(ss.options, Cs)
          },
          onReplayUiEvent: rO,
          onReplayOpened: Cs => {
            this.entityHooks.opened((0, Gs.mc)(Cs)), ss.replayShaderPack(Cs)
          },
          meshPending: () => {
            var ss, ts;
            return null !== (ss = null === (ts = Cs.lastHeader) || void 0 === ts ? void 0 : ts.renderPending) && void 0 !== ss ? ss : 0
          },
          viewerOpen: No.b,
          download: ss => {
            (0, Io.k)(ss)
          },
          canDownload: Io.g
        });
        this.runtime = Ds, ks.replay = Ds.sink, (0, mo.r)(Ds);
        const qs = new wE({
          live: () => {
            var ss;
            return !Cs.isStopped && !0 === (null === (ss = Ds.currentViewer) || void 0 === ss ? void 0 : ss.inPlayback)
          },
          cmd: Ps,
          dragScale: GE
        });
        this.freecam = qs, (0, mo.o)(qs), this.recordedOptions = function(ss, Cs) {
          const ts = Hk.pb,
            ks = ts.map(((ts, ks) => Cs.subscribe(ts, (Cs => {
              ss.setOption(ks, Cs)
            }))));
          return {
            sendAll() {
              ss.setAllOptions(ts.map((ss => Cs.get(ss))))
            },
            stop() {
              for (const ss of ks) ss()
            }
          }
        }(Ds.recorder, ss.options), this.stops = [(0, lk.p)((ss => {
          qs.flush();
          try {
            this.replay.beforeFrame(ss)
          } catch (Cs) {
            this.deps.reportFault("replayFrame", Cs)
          }
        })), (0, lk.D)(((ss, Cs) => {
          try {
            this.recorder.afterFrame(), Cs && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (ts) {
            this.deps.reportFault("recorderFrame", ts)
          }
          try {
            Ds.afterFrame(ss)
          } catch (ts) {
            this.deps.reportFault("replayRuntime", ts)
          }
        })), YO(Ds), () => {
          this.recordedOptions.stop()
        }, IO(Ds.recorder), (0, TE.h)((ss => {
          let {
            action: Cs,
            down: ts
          } = ss;
          var ks;
          ts && (null === (ks = (0, mo.c)()) || void 0 === ks || ks.keyDown(Cs))
        }))];
        const fs = () => {
          const ss = Ds.currentViewer;
          return !0 === (null === ss || void 0 === ss ? void 0 : ss.isOpen) ? ss : null
        };
        (0, Yo.h)({
          open: (ss, Cs) => this.open(ss, Cs),
          replayKey: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = fs()) || void 0 === Cs ? void 0 : Cs.id) && void 0 !== ss ? ss : null
          },
          maxBytes: NO,
          saveRefusal: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = fs()) || void 0 === Cs ? void 0 : Cs.saveRefusal) && void 0 !== ss ? ss : null
          },
          encode: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = fs()) || void 0 === Cs ? void 0 : Cs.save()) && void 0 !== ss ? ss : Promise.resolve(null)
          },
          fileHandle: () => {
            var ss, Cs;
            return null !== (ss = null === (Cs = Ds.currentViewer) || void 0 === Cs ? void 0 : Cs.fileHandle) && void 0 !== ss ? ss : null
          },
          markSaved: (ss, Cs) => {
            var ts;
            null === (ts = Ds.currentViewer) || void 0 === ts || ts.markSaved(ss, Cs)
          }
        })
      }
      netEvent(ss) {
        if ("connection" === ss.type)
          if (ss.phase === Ds.J.Activated) {
            this.activeConn = ss.conn;
            const Cs = this.deps.sessionInfo(ss.conn);
            null !== Cs && (this.runtime.activated({
              lobbyType: (0, as.p)(Cs.lobbyName),
              gameNameWithVariation: Cs.gameNameWithVariation,
              lobbyName: Cs.lobbyName
            }), this.recordedOptions.sendAll())
          } else ss.phase !== Ds.J.Left && ss.phase !== Ds.J.Closed || ss.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const ss of this.stops) ss();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, mo.j)() === this.runtime && (0, mo.r)(null), (0, mo.g)() === this.freecam && (0, mo.o)(null), (0, Yo.h)(jO), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(ss, Cs) {
        const {
          running: ts
        } = this.deps;
        if (ts.isStopped) throw new Error(eo.b.coreStopped.text);
        if (ss.byteLength > NO) throw new Error(eo.b.cantOpen.text);
        let ks;
        try {
          ks = await async function(ss) {
            const Cs = await ss.loadViewer();
            return Cs.inPlayback || (0, lk.L)().leaveGame(null), Cs
          }(this.runtime)
        } catch (os) {
          throw console.warn(`${ZO} the replay viewer didn't load`, os), new Error(eo.b.viewerLoadFailed.text)
        }
        if (ts.isStopped) throw new Error(eo.b.coreStopped.text);
        await ks.open(ss, Cs)
      }
    }
    var kz = ts(38896),
      oz = ts(38998),
      Ez = ts(44351),
      Pz = ts(44391),
      Oz = ts(2829);
    const zz = [1e3, 3e3, 9e3];
    class hz {
      constructor(ss) {
        this.host = ss, this.sets = new Map, this.table = [], this.generation = 0, this.Nf = !1
      }
      onEvent(ss) {
        const Cs = function(ss) {
          if (ss.byteLength !== Ds.Gd) return null;
          const Cs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          return {
            want: Cs.getUint16(0, !0),
            release: Cs.getUint16(2, !0)
          }
        }(ss);
        Cs && !this.Nf && (Cs.release !== Ds.Hd && this.release(Cs.release), Cs.want !== Ds.Hd && this.want(Cs.want))
      }
      reset(ss) {
        if (!this.Nf) {
          for (const [ss, Cs] of this.sets) "ready" === Cs.state && this.releaseAll(Cs.distinct), this.sets.delete(ss);
          this.table = ss, this.generation++
        }
      }
      dispose() {
        if (this.Nf) return;
        this.Nf = !0, this.generation++, this.table = [];
        const ss = [...this.sets.values()];
        this.sets.clear();
        let Cs = null;
        for (const ks of ss)
          for (const ss of "ready" === ks.state ? ks.distinct : []) try {
            this.host.XOs(ss)
          } catch (ts) {
            Cs ??= {
              error: ts
            }
          }
        if (Cs) throw Cs.error
      }
      isReady(ss) {
        var Cs;
        return "ready" === (null === (Cs = this.sets.get(ss)) || void 0 === Cs ? void 0 : Cs.state)
      }
      want(ss) {
        const Cs = this.sets.get(ss);
        if ("loading" === (null === Cs || void 0 === Cs ? void 0 : Cs.state)) return Cs.wanted = !0, void this.capAnswer(ss, Cs);
        if ("ready" === (null === Cs || void 0 === Cs ? void 0 : Cs.state)) return void this.host.sendReady(xz(ss, Cs.images, Cs.size));
        const ts = this.table[ss];
        if (!ts || 1 !== ts.urls.length && ts.urls.length !== Hk.gc.CubeFaces) return this.host.sendReady(Dz(ss)), void this.host.onLoadFailed(ss, "", new Error(`no image set ${ss}`));
        const ks = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(ss, ks), this.load(ss, ts, ks, this.generation, 0), this.capAnswer(ss, ks)
      }
      capAnswer(ss, Cs) {
        this.host.wait(4e3, (() => {
          this.sets.get(ss) === Cs && Cs.wanted && this.host.sendReady(Dz(ss))
        }))
      }
      load(ss, Cs, ts, ks, os) {
        const Es = [...new Set(Cs.urls)];
        Promise.allSettled(Es.map((ss => this.host.loadImage(ss, Cs.orientation)))).then((Ps => {
          const Os = Ps.flatMap((ss => "fulfilled" === ss.status ? [ss.value] : [])),
            zs = ks === this.generation && this.sets.get(ss) === ts,
            hs = Ps.findIndex((ss => "rejected" === ss.status));
          if (!zs || !ts.wanted) return this.Nf ? void this.releaseAfterDispose(Os.map(pz)) : (this.releaseAll(Os.map(pz)), void(zs && this.sets.delete(ss)));
          hs < 0 ? this.loaded(ss, Cs, Es, Os) : (this.releaseAll(Os.map(pz)), this.host.sendReady(Dz(ss)), os < zz.length ? this.host.wait(zz[os], (() => {
            ks === this.generation && this.sets.get(ss) === ts && (ts.wanted ? this.load(ss, Cs, ts, ks, os + 1) : this.sets.delete(ss))
          })) : (this.sets.delete(ss), this.host.onLoadFailed(ss, Es[hs], Ps[hs].reason)))
        }))
      }
      loaded(ss, Cs, ts, ks) {
        const [os] = ks, Es = [os.width, os.height], Ps = ks.every((ss => ss.width === Es[0] && ss.height === Es[1])), Os = Cs.urls.length === Hk.gc.CubeFaces;
        if (!Ps || Es[0] <= 0 || Es[1] <= 0 || Es[0] > 65535 || Es[1] > 65535 || Os && Es[0] !== Es[1]) {
          this.releaseAll(ks.map(pz)), this.sets.delete(ss), this.host.sendReady(Dz(ss));
          const ts = ks.map((ss => `${ss.width}x${ss.height}`));
          return void this.host.onLoadFailed(ss, Cs.urls[0], new Error(`set ${ss}'s images can't make its texture: ${ts.join(", ")}`))
        }
        const zs = Cs.urls.map((ss => ks[ts.indexOf(ss)].id)),
          hs = ks.map(pz);
        this.sets.set(ss, {
          state: "ready",
          images: zs,
          distinct: hs,
          size: Es
        }), this.host.sendReady(xz(ss, zs, Es))
      }
      release(ss) {
        const Cs = this.sets.get(ss);
        "loading" === (null === Cs || void 0 === Cs ? void 0 : Cs.state) ? Cs.wanted = !1: "ready" === (null === Cs || void 0 === Cs ? void 0 : Cs.state) && (this.releaseAll(Cs.distinct), this.sets.delete(ss))
      }
      releaseAll(ss) {
        for (const Cs of ss) this.host.XOs(Cs)
      }
      releaseAfterDispose(ss) {
        for (const Cs of ss) try {
          this.host.XOs(Cs)
        } catch {}
      }
    }

    function pz(ss) {
      return ss.id
    }

    function xz(ss, Cs, ts) {
      const ks = new Uint8Array(Hk.gc.SkyImagesReadyBytes),
        os = new DataView(ks.buffer);
      return os.setUint16(0, ss, !0), os.setUint16(2, Cs.length, !0), os.setUint16(4, ts[0], !0), os.setUint16(6, ts[1], !0), Cs.slice(0, Hk.gc.CubeFaces).forEach(((ss, Cs) => {
        os.setUint32(8 + 4 * Cs, ss, !0)
      })), ks
    }

    function Dz(ss) {
      const Cs = new Uint8Array(Hk.gc.SkyImagesReadyBytes),
        ts = new DataView(Cs.buffer);
      return ts.setUint16(0, ss, !0), ts.setUint16(2, Hk.gc.Failed, !0), Cs
    }
    let qz = Promise.resolve();
    async function fz(ss, Cs) {
      let ts;
      try {
        ts = await (0, Oz.J)(ss)
      } catch (Es) {
        throw new Ez.b("fetch", ss, {
          cause: Es
        })
      }
      const ks = qz.then((() => async function(ss, Cs) {
        const ts = new Blob([ss.slice()]);
        let ks = await createImageBitmap(ts, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Cs
        });
        const os = 1024 / Math.max(ks.width, ks.height);
        if (os < 1) {
          const ss = ks;
          try {
            ks = await createImageBitmap(ss, {
              resizeWidth: Math.max(1, Math.round(ss.width * os)),
              resizeHeight: Math.max(1, Math.round(ss.height * os)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            ss.close()
          }
        }
        return ks
      }(ts, Cs)));
      let os;
      qz = ks.catch((() => {}));
      try {
        os = await ks
      } catch (Es) {
        throw new Ez.b("decode", ss, {
          cause: Es
        })
      }
      return {
        id: (0, Ez.i)(os),
        width: os.width,
        height: os.height
      }
    }
    var Hz = ts(2730),
      Tz = ts(36253),
      Mz = ts(42416);
    const wz = Hz.g.length,
      Xz = new Set([...Hz.g, "earth"]);

    function Az(ss) {
      const Cs = [],
        ts = [],
        ks = (ss, ks) => {
          if ("custom" === ks.type) {
            ts.push({
              id: ss,
              kind: Hk.gc.KindCustom,
              set: Cs.length,
              earth: null
            });
            const os = [ks.px, ks.py, ks.pz, ks.nx, ks.ny, ks.nz];
            Cs.push({
              urls: (0, Mz.f)(os),
              orientation: "none"
            })
          } else ts.push({
            id: ss,
            kind: Hk.gc.KindEarth,
            set: 0,
            earth: ks
          })
        };
      Hz.g.forEach(((Cs, ts) => {
        var os;
        ks(ts, null !== (os = Sz(ss[Cs])) && void 0 !== os ? os : Tz.m[Cs])
      }));
      const os = Sz(ss.earth);
      "earth" === (null === os || void 0 === os ? void 0 : os.type) && ks(wz, os);
      const Es = new TextEncoder,
        Ps = [],
        Os = [];
      for (const [qs, fs] of Object.entries(ss)) {
        const ss = Xz.has(qs) ? null : Sz(fs);
        if (null === ss) continue;
        const Cs = Es.encode(qs);
        Cs.length > 255 ? Os.push(`Ignoring texture pack skybox ${qs}, whose name is over 255 bytes`) : Ps.length === Hk.gc.MaxAdded ? Os.push(`Ignoring texture pack skybox ${qs}, past the ${Hk.gc.MaxAdded} skies a pack can add`) : (Ps.push(Cs), ks(Hk.gc.AddedId, ss))
      }
      const zs = Cs.length;
      Cs.push({
        urls: Tz.f.map((ss => Tz.h + ss)),
        orientation: "none"
      }), Cs.push({
        urls: [Tz.i],
        orientation: "flipY"
      }), Cs.push({
        urls: [Tz.b],
        orientation: "flipY"
      });
      const hs = Hk.gc.SkyTableHeaderBytes + ts.length * Hk.gc.SkyTableEntryBytes,
        ps = new Uint8Array(hs + Ps.reduce(((ss, Cs) => ss + 1 + Cs.length), 0)),
        xs = new DataView(ps.buffer);
      xs.setUint16(0, zs, !0), xs.setUint16(2, zs + 1, !0), xs.setUint16(4, zs + 2, !0), xs.setUint16(6, ts.length, !0), ts.forEach(((ss, Cs) => {
        const ts = Hk.gc.SkyTableHeaderBytes + Cs * Hk.gc.SkyTableEntryBytes;
        xs.setUint16(ts, ss.id, !0), xs.setUint8(ts + 2, ss.kind);
        const ks = ts + 4;
        ss.earth ? function(ss, Cs, ts) {
          const ks = ss;
          let os = 0,
            Es = 0;
          for (const [Ps, Os] of uz) {
            const ss = ks[Ps];
            "number" === typeof ss && Number.isFinite(ss) && (Cs.setFloat32(ts + 4 * Os, ss, !0), os |= 1 << Os)
          }
          for (const [Ps, Os, zs] of nz) {
            const ss = ks[Ps];
            Array.isArray(ss) && 3 === ss.length && ss.every((ss => "number" === typeof ss && Number.isFinite(ss))) && (ss.forEach(((ss, ks) => {
              Cs.setFloat32(ts + zs + 4 * ks, ss, !0)
            })), os |= Os)
          }
          vz.forEach(((ss, Es) => {
            let [Ps, Os] = ss;
            const zs = ks[Ps];
            "number" === typeof zs && Number.isFinite(zs) && (Cs.setFloat32(ts + Hk.r.CameraOffsetAt + 4 * Es, zs, !0), os |= Os)
          }));
          for (const [Ps, Os] of lz) {
            const ss = ks[Ps];
            null !== ss && void 0 !== ss && (os |= Os, ss && (Es |= Os >>> 14))
          }
          Cs.setUint32(ts + Hk.r.PresentAt, os, !0), Cs.setUint8(ts + Hk.r.FlagsAt, Es)
        }(ss.earth, xs, ks) : xs.setUint16(ks, ss.set, !0)
      }));
      let Ds = hs;
      for (const qs of Ps) ps[Ds] = qs.length, ps.set(qs, Ds + 1), Ds += 1 + qs.length;
      return {
        payload: ps,
        sets: Cs,
        leftOut: Os
      }
    }

    function Sz(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Cs = ss;
      if ("earth" === Cs.type) return ss;
      return "custom" === Cs.type && ["px", "py", "pz", "nx", "ny", "nz"].every((ss => {
        const ts = Cs[ss];
        return "string" === typeof ts && ts.length > 0
      })) ? ss : null
    }
    const uz = [
        ["inclination", Hk.r.Inclination],
        ["turbidity", Hk.r.Turbidity],
        ["luminance", Hk.r.Luminance],
        ["rayleigh", Hk.r.Rayleigh],
        ["mieCoefficient", Hk.r.MieCoefficient],
        ["mieDirectionalG", Hk.r.MieDirectionalG],
        ["distance", Hk.r.Distance],
        ["azimuth", Hk.r.Azimuth]
      ],
      nz = [
        ["sunPosition", Hk.r.SunPosition, Hk.r.SunPositionAt],
        ["up", Hk.r.Up, Hk.r.UpAt],
        ["vertexTint", Hk.r.VertexTint, Hk.r.VertexTintAt]
      ],
      vz = [
        ["xCameraOffset", Hk.r.CameraOffsetX],
        ["yCameraOffset", Hk.r.CameraOffsetY],
        ["zCameraOffset", Hk.r.CameraOffsetZ]
      ],
      lz = [
        ["useSunPosition", Hk.r.UseSunPosition],
        ["dithering", Hk.r.Dithering],
        ["infiniteDistance", Hk.r.InfiniteDistance]
      ];

    function Vz(ss, Cs, ts) {
      const ks = new az({
        writeCmd: ss,
        warn: Cs,
        followPack: Gz(ts, Cs)
      });
      return ks.start(), ks
    }

    function Gz(ss, Cs) {
      return ts => {
        let ks = () => {};
        const os = ss((ss => {
          ks(), ks = () => {}, null !== ss ? ks = ss.subscribe((ss => {
            ts(function(ss, Cs, ts) {
              if ("object" !== typeof ss || null === ss) return null;
              const ks = ss.skyBoxes;
              if ("object" !== typeof ks || null === ks) return null;
              if ("player" === Cs) return ks;
              return Object.fromEntries(Object.entries(ks).filter((ss => {
                let [Cs, ks] = ss;
                return !! function(ss) {
                  if ("object" !== typeof ss || null === ss) return !1;
                  return "earth" === ss.type || Object.entries(ss).every((ss => {
                    let [Cs, ts] = ss;
                    return "type" === Cs || ("" === (ks = ts) || null !== function(ss) {
                      var Cs, ts, ks;
                      return "string" !== typeof ss ? null : null !== (Cs = null === (ts = Fz.exec(ss)) || void 0 === ts || null === (ks = ts.groups) || void 0 === ks ? void 0 : ks.base64) && void 0 !== Cs ? Cs : null
                    }(ks));
                    var ks
                  }))
                }(ks) || (ts(`Ignoring texture pack skybox ${Cs}, whose faces are not all data URLs`, null), !1)
              })))
            }(ss.pack, null === ss.gameSource ? "player" : "customGame", Cs))
          })) : ts(null)
        }));
        return () => {
          os(), ks()
        }
      }
    }
    class az {
      constructor(ss) {
        var Cs, ts, ks;
        this.host = ss, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Nf = !1, this.wait = null !== (Cs = ss.wait) && void 0 !== Cs ? Cs : (ss, Cs) => {
          setTimeout(Cs, ss)
        }, this.loader = new hz({
          loadImage: null !== (ts = ss.loadImage) && void 0 !== ts ? ts : fz,
          XOs: null !== (ks = ss.XOs) && void 0 !== ks ? ks : Ez.m,
          sendReady: ss => {
            this.queue.push({
              kind: Hk.gc.SkyImagesReady,
              payload: ss
            })
          },
          onLoadFailed: (Cs, ts, ks) => {
            ss.warn(`sky image set ${Cs} (${ts}) didn't load: the last sky stays`, ks)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Pz.b, (() => {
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
        this.Nf = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(ss) {
        if (this.Nf) return;
        const Cs = Az(ss);
        if (!(this.written && (ts = this.written, ks = Cs, ts.payload.length === ks.payload.length && ts.payload.every(((ss, Cs) => ss === ks.payload[Cs])) && ts.sets.length === ks.sets.length && ts.sets.every(((ss, Cs) => {
            const ts = ks.sets[Cs];
            return ss.orientation === ts.orientation && ss.urls.length === ts.urls.length && ss.urls.every(((ss, Cs) => ss === ts.urls[Cs]))
          }))))) {
          var ts, ks;
          for (const ss of Cs.leftOut) this.host.warn(ss, null);
          this.written = Cs, this.loader.reset(Cs.sets), this.queue = this.queue.filter((ss => ss.kind !== Hk.gc.SkyImagesReady)), this.queue.push({
            kind: Hk.gc.SkyTable,
            payload: Cs.payload
          })
        }
      }
    }
    const Fz = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Bz = ts(3372),
      bz = ts(3369),
      cz = ts(896),
      Kz = ts(816),
      Rz = ts(4582),
      Lz = ts(4594),
      gz = ts(866),
      Uz = ts(870),
      yz = ts(4669),
      Wz = ts(4700),
      iz = ts(4713),
      rz = ts(740),
      Zz = ts(4799),
      Qz = ts(4794),
      Jz = ts(955),
      Iz = ts(4537),
      Yz = ts(39231),
      dz = ts(1622);
    class ez {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, HE.j)(ik.H, (ss => {
          this.onReply((0, fE.e)(ik.H, ss), performance.now())
        }))
      }
      onFrame(ss, Cs) {
        null === this.id ? this.id = ss : ss !== this.id && (this.id = ss, this.sentMs = document.hidden ? null : Cs)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(ss, Cs) {
        ss === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Cs - this.sentMs), (0, dz.k)(this.roundTripMs, Cs), this.sentMs = null)
      }
      take() {
        const ss = this.roundTripMs;
        return this.roundTripMs = null, ss
      }
      stop() {
        this.stopReplies()
      }
    }
    class Nz {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(ss, Cs, ts, ks) {
        const os = ss - this.sampled >>> 0,
          Es = Cs - this.timed >>> 0,
          Ps = ts - this.frameUs >>> 0,
          Os = this.primed;
        return this.sampled = ss, this.timed = Cs, this.frameUs = ts, this.primed = !0, !(!Os || os > 64 || Es > 64) && (ks && Ps <= 1e6 * Es && (this.windowTimed += Es, this.windowUs += Ps), ks && os > 0)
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
    const mz = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class jz {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(ss, Cs) {
        const ts = Math.min(4096, this.count + Cs);
        this.samples.fill(ss, this.count, ts), this.count = ts
      }
      clear() {
        this.count = 0
      }
      take() {
        const ss = this.count;
        if (this.count = 0, ss < 30) return mz;
        const Cs = this.samples.subarray(0, ss).sort(),
          ts = ts => Cs[Math.min(ss - 1, Math.floor(ts * ss))];
        return {
          lagP50Ms: ts(.5),
          lagP90Ms: ts(.9)
        }
      }
    }
    class sh {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new jz
      }
      onFrame(ss, Cs) {
        const ts = ss.headerWord(Hk.F.Pacing),
          ks = ss.headerWord(Hk.F.PacingLagUs),
          os = (ts >>> Hk.Y.LagsShift) - (this.word >>> Hk.Y.LagsShift) & Hk.Y.CountMask,
          Es = os > 0 ? (ks - this.lagUs >>> 0) / os / 1e3 : 0,
          Ps = this.primed && os <= 64 && Es <= 6e4;
        this.word = ts, this.lagUs = ks, this.primed = !0, Ps && Cs && os > 0 && 0 !== (ts & Hk.Y.Defaulted) && this.lags.add(Es, os)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(ss) {
        return ss ? this.lags.take() : (this.lags.clear(), mz)
      }
    }
    var Ch = ts(4658),
      th = ts(36423),
      kh = ts(4671),
      oh = ts(44285),
      Eh = ts(36414),
      Ph = ts(4601),
      Oh = ts(4679);
    const zh = {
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

    function hh(ss) {
      return new ph(ss)
    }
    class ph {
      constructor(ss) {
        this.shell = ss, this.tracker = new Lz.c, this.gpu = new Nz, this.pacing = new sh, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new ez, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new Ch.e(this.tracker, ((ss, Cs, ts, ks) => {
          this.shell.mainStalled(ss, Cs, ts, ks)
        }), (ss => this.shell.dW(ss))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, th.b)(ss.backend, ss.canvas, ss.adapterVendor), this.tracker.start((() => !ss.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, Ph.c)("wasm", (() => {
          const {
            n: Cs,
            sampleCount: ts
          } = (0, oh.f)();
          return `${ss.backend}, quality steps aim at up to ${Oh.d.target.maxFps} fps, pixel n ${Cs}, msaa ${ts}`
        }), (Cs => {
          Cs.setLoadCounts(ss.readLoadCounts), this.frameDebug = Cs
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(ss) {
        var Cs;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(ss), null === (Cs = this.frameDebug) || void 0 === Cs || Cs.animationFrame()
      }
      sendsWent(ss, Cs, ts) {
        this.ping.onFrame(ss.headerWord(Hk.F.PingSent), Cs), this.sendsStartMs = Cs, this.sendsEndMs = ts
      }
      frameRan(ss, Cs, ts, ks) {
        var os;
        this.ping.onFrame(ss.headerWord(Hk.F.PingSent), ts);
        const Es = this.tracker;
        this.pacing.onFrame(ss, Es.isSampling());
        const Ps = ss.headerWord(Hk.F.TickUs) / 1e3 + (0, lk.N)();
        var Os;
        (Es.VV(Ps), null === (os = this.frameDebug) || void 0 === os || os.wasmFrame(ss, Cs, ts, ks, Es.isSampling(), Ps), null !== this.game) && (null === (Os = this.frameDebug) || void 0 === Os || Os.inGame());
        const zs = this.sendsStartMs >= Cs ? this.sendsEndMs - this.sendsStartMs : 0,
          hs = Math.max(0, ts - Cs - Ps - zs);
        if ("drawn" !== ks) return void("paced" === ks ? (this.pacedCpuMs += hs, this.mainStall.paced()) : "skipped" === ks && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Cs), Es.onFrameStart(Cs);
        this.gpu.onFrame(ss.headerWord(Hk.F.GpuSampled), ss.headerWord(Hk.F.GpuTimed), ss.headerWord(Hk.F.GpuFrameUs), Es.isSampling()) && Es.onGpuSampleStarted(), Es.onFrameCpu(hs + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Cs)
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
          var Cs;
          if (this.game = ss, null !== ss) null === (Cs = this.frameDebug) || void 0 === Cs || Cs.joined();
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
        const Cs = ss - this.fpsSpanStartMs;
        if (!(Cs < iz.d)) {
          if (!document.hidden) {
            const ts = 1e3 * this.fpsFrames / Cs;
            this.firstSpanFps ??= ts, this.initialFps = this.firstSpanFps, this.fpsOverTime = ts, (0, dz.g)(ts, ss)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = ss
        }
      }
      flush() {
        const ss = this.followGame(),
          {
            cpuFrameMs: Cs,
            refreshHz: ts,
            cpuBottleneck: os,
            frameIntervalCv: Es,
            ...Ps
          } = this.tracker.snapshotAndReset(),
          Os = this.shell.inGame(),
          zs = Os && this.inGameAtLastFlush,
          hs = zs ? Ps : (0, Rz.g)(Ps),
          ps = this.pacing.snapshotAndReset(zs);
        if (this.inGameAtLastFlush = Os, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !ss || !this.shell.canSend()) return;
        const xs = performance.now(),
          qs = (0, Wz.D)((0, Wz.z)(xs), this.unsentPage),
          Hs = function(ss, Cs, ts, os, Es, Ps, Os, zs) {
            var hs, ps, xs, Ds, qs;
            const fs = {},
              {
                canvas: Hs
              } = ss,
              Ts = (0, yz.j)({
                refreshHz: Cs.refreshHz,
                msaa: ss.msaa(),
                autoMsaaOff: (0, Eh.b)()
              });
            for (const Ms of (0, bz.d)()) {
              const ws = Ms.name;
              let Xs;
              if ((0, cz.S)(ws)) Xs = (0, Wz.e)(ws);
              else if ((0, Wz.m)(ws)) Xs = zs[ws];
              else if ((0, yz.n)(ws)) Xs = Ts[ws];
              else switch (ws) {
                case "fps":
                  Xs = os;
                  break;
                case "ez":
                  Xs = Es;
                  break;
                case "Ch":
                  Xs = (0, kh.x)((0, oh.f)().n);
                  break;
                case "kh":
                  Xs = Math.max(Hs.width, Hs.height);
                  break;
                case "Eh":
                  Xs = Math.min(Hs.width, Hs.height);
                  break;
                case "Ph":
                  Xs = navigator.hardwareConcurrency || null;
                  break;
                case "Oh":
                  Xs = (0, uE.getWebGpuSupported)();
                  break;
                case "zh":
                  Xs = null === ss.fallbackReason ? null : zh[ss.fallbackReason];
                  break;
                case "hh":
                  Xs = Cs.cpuFrameMs;
                  break;
                case "ph":
                  Xs = Cs.refreshHz;
                  break;
                case "xh":
                  Xs = Cs.cpuBottleneck;
                  break;
                case "Dh":
                  Xs = Cs.frameIntervalCv;
                  break;
                case "qh":
                  Xs = Cs.frameMs;
                  break;
                case "fh":
                  Xs = Cs.tickMs;
                  break;
                case "Ah":
                  Xs = Cs.mainBusyShare;
                  break;
                case "Sh":
                  Xs = Cs.mainProbeDelayMs;
                  break;
                case "Hh":
                  Xs = Cs.longAnimationFramesPerMin;
                  break;
                case "Th":
                  Xs = Cs.longAnimationFrameTimeShare;
                  break;
                case "Mh":
                  Xs = Cs.longAnimationFrameScriptShare;
                  break;
                case "wh":
                  Xs = Cs.framesOver50msPerMin;
                  break;
                case "Xh":
                  Xs = Cs.framesOver100msPerMin;
                  break;
                case "uh":
                  Xs = Cs.gpuPassMs;
                  break;
                case "nh":
                  Xs = Cs.gpuSubmitToDoneMs;
                  break;
                case "Vh":
                  Xs = ts.lagP50Ms;
                  break;
                case "Gh":
                  Xs = ts.lagP90Ms;
                  break;
                case "ih":
                  Xs = (0, Bz.l)(Ps);
                  break;
                case "sh":
                  Xs = Os;
                  break;
                case "ah":
                case "Fh":
                case "Bh":
                case "bh":
                case "Kh":
                case "Rh":
                case "Lh":
                case "gh":
                case "Uh":
                case "yh":
                case "Wh":
                case "rh":
                case "Zh":
                case "Qh":
                case "Jh":
                  Xs = null;
                  break;
                case "Op":
                  Xs = (0, uE.getPlatformType)();
                  break;
                case "zp":
                  Xs = (0, uE.getGpuVendor)();
                  break;
                case "hp":
                  Xs = Yz.b[ss.backend];
                  break;
                case "pp":
                  Xs = (0, rz.e)();
                  break;
                case "xp":
                  Xs = (0, uE.getOperatingSystem)();
                  break;
                case "Dp":
                  Xs = (0, uE.getTrafficSource)();
                  break;
                case "qp":
                  Xs = null !== (hs = ks.c.get("gameEntrySource")) && void 0 !== hs ? hs : Kz.e;
                  break;
                case "fp":
                  Xs = null !== (ps = Cs.frameLimiter) && void 0 !== ps ? ps : Kz.e;
                  break;
                case "Hp":
                  Xs = (0, gz.f)();
                  break;
                case "Tp":
                  Xs = null !== (xs = (0, Uz.c)()) && void 0 !== xs ? xs : Kz.e;
                  break;
                case "Mp":
                  Xs = (0, gz.c)(Hs.width, Hs.height);
                  break;
                case "wp":
                  Xs = (0, bz.f)(-(new Date).getTimezoneOffset());
                  break;
                case "Vp":
                  Xs = null !== (Ds = ss.fallbackReason) && void 0 !== Ds ? Ds : Kz.e;
                  break;
                case "Fp":
                  Xs = "ready";
                  break;
                case "Bp":
                  Xs = (0, uE.getSoftwareRenderer)();
                  break;
                case "Ap":
                  Xs = (0, Zz.e)();
                  break;
                case "Sp":
                  Xs = (0, Qz.h)().replayState;
                  break;
                case "np":
                  Xs = (0, Qz.h)().replaySelection;
                  break;
                case "vp":
                  Xs = null !== ss.shaderPackReach() ? "true" : "false";
                  break;
                case "lp":
                  Xs = Iz.shaderPackPage.presetLabel(null !== ss.shaderPackReach());
                  break;
                case "bp":
                  Xs = null !== (qs = ss.shaderPackReach()) && void 0 !== qs && qs.sceneDepth ? "true" : "false";
                  break;
                case "cp": {
                  const Cs = ss.shaderPackReach();
                  Xs = null !== Cs && void 0 !== Cs && Cs.sunShadow ? "all" : null !== Cs && void 0 !== Cs && Cs.airShadow ? "air" : "none";
                  break
                }
                case "Kp":
                  Xs = Jz.J;
                  break;
                case "rp":
                  Xs = (0, Wz.q)();
                  break;
                case "Xp": {
                  const Cs = ss.hT();
                  Xs = null === Cs ? Kz.e : String(Cs);
                  break
                }
                case "Gp":
                case "ap":
                  Xs = Kz.e;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${ws}`)
              }
              if (void 0 === Xs) throw new Error(`Metric ${ws} has no value`);
              fs[ws] = Xs
            }
            return fs
          }(this.shell, {
            cpuFrameMs: Cs,
            refreshHz: ts,
            cpuBottleneck: os,
            frameIntervalCv: Es,
            ...hs
          }, ps, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), qs);
        if (Ts = this.shell.writeCmd, Ms = Ds.Dd, ws = function(ss) {
            const Cs = (0, ys.c)((0, qt.h)(ss)),
              ts = new Uint8Array(fs.Qd.BYTES + Cs.length);
            return new DataView(ts.buffer).setUint16(0, qt.e.AnalyticsUpdate, !0), ts.set(Cs, fs.Qd.BYTES), ts
          }(Hs), (0, xt.d)(), !Ts(fs.p.Send, Ms, ws)) return this.unsentPage = qs, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Ts, Ms, ws;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Bz.h), (0, Wz.y)(Hs, "wasm", xs)
      }
    }
    var xh = ts(42983);

    function Dh(ss, Cs, ts) {
      const ks = new Map;
      return (0, xh.c)(((ss, ts, ks) => Cs.Yp(ss, ts, ks)), ((Cs, ts, os) => {
        const Es = `${Cs},${ts},${os}`;
        return ks.has(Es) || ks.set(Es, (0, Ct.e)(ss, Cs, ts, os)), ks.get(Es)
      }), ts)
    }
    var qh = ts(42992),
      fh = ts(44278);

    function Hh(ss) {
      const Cs = null !== ss && 0 !== (fs.z.playerFlags(ss.api.apiView, 0) & fs.zd.CursorAim);
      Cs !== (0, fh.r)() && (0, fh.O)(Cs, null !== ss)
    }

    function Th(ss) {
      return (0, Wk.c)(ik.A, ss)
    }
    var Mh = ts(44430);
    const wh = new Es.e((ss => ts(53942)(`./${ss}/${ss}Client`)));
    let Xh = null,
      Ah = null;
    async function Sh(ss) {
      Xh ??= ts.e(36).then((() => ts(42321))).then((ss => {
        Ah = ss.createDefaultClientPlugins
      }), (ss => {
        throw Xh = null, ss
      })), await Promise.all([wh.load(ss), Xh])
    }

    function uh(ss) {
      ss.load(new mC(Mo, new Ao))
    }
    let nh = !1;
    const vh = new WeakMap;

    function lh(ss) {
      try {
        ss()
      } catch (Cs) {
        console.error("[bloxd-wasm-client] a session-end step failed", Cs)
      }
    }

    function Vh(ss, Cs) {
      ! function() {
        var ss, Cs;
        qo.Howler.volume();
        const ts = qo.Howler;
        null === (ss = ts._autoResume) || void 0 === ss || ss.call(ts), null === (Cs = ts._autoSuspend) || void 0 === Cs || Cs.call(ts)
      }();
      const ts = new As(Cs.core, Cs.memory, Cs.audio);
      let Es;
      try {
        Es = new Zo(ts, Cs.options)
      } catch (Ds) {
        return ss.crash(Jo.v, Ds), null
      }(0, zs.g)(Qo(ts, Es));
      const ps = new tz({
        running: ss,
        api: ts,
        core: Cs.core,
        memory: Cs.memory,
        staleOr: Cs.staleOr,
        reportFault: Cs.reportReplayFault,
        options: Cs.options,
        sessionInfo: Cs.sessionInfo,
        replayShaderPack: Cs.replayShaderPack
      });
      (0, lk.H)();
      const xs = new Oo({
        api: ts,
        tables: Es,
        sessionInfo: Cs.sessionInfo,
        gameFactory: ss => wh.loadedFactory(ss),
        defaultPlugins: (ss, Cs, ts, ks) => {
          if (null === Ah) throw new Error("The default plugins started before they loaded");
          return Ah(ss, Cs, ts, ks)
        },
        serverOptions: Cs.options,
        onNetEvent: ss => {
          ps.netEvent(ss), Cs.onNetEvent(ss)
        },
        playSound: (ss, ts, ks, os, Es, Ps, Os) => Cs.audio.playGame(ss, ts, ks, os, Es, Ps, Os),
        preloadSounds: ss => {
          Cs.audio.preload(ZC(ss))
        },
        onSessionEnd: () => {
          lh(os.m), lh(ao), lh((() => {
            ks.c.set({
              openInGameMenuName: null
            })
          })), lh((() => {
            Cs.audio.endSession()
          }))
        },
        beforeWrite: Cs.beforeWrite,
        beforeOp: Cs.beforeOp,
        cameraScreen: Go,
        showCameraFacing: Fo,
        reportCameraFault: Cs.reportCameraFault,
        onEventOverflow: Cs.onEventOverflow,
        screenBandY: Os.p,
        replayEntities: ps.entityHooks,
        hasPackModel: Cs.hasPackModel,
        connectionSuspended: Cs.connectionSuspended
      });
      return xs.attach(ss), vh.set(xs, ps), xo(xs.items, Cs.audio), Cs.audio.preload(ZC(RC.d)),
        function(ss) {
          ss.setClientFreeCameraGrant("isDev", !1);
          const Cs = Cs => {
            ss.setClientFreeCameraGrant("hasDeveloperRank", Cs.playerHasRank("developer"))
          };
          (0, Ps.l)("userContextUpdated", Cs)
        }(xs), nh || (nh = !0, (0, Ps.l)("appManagerUpdated|openInGameMenuName", (ss => {
          !ss && (0, hs.l)().includes(hs.b) && (0, hs.p)(hs.b)
        }))), xs
    }

    function Gh(ss) {
      try {
        ss.closeGame()
      } finally {
        var Cs;
        null === (Cs = vh.get(ss)) || void 0 === Cs || Cs.stop(), vh.delete(ss)
      }
    }
  },
  44285: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => us,
      f: () => Ds,
      h: () => Xs,
      l: () => Ss,
      n: () => As,
      q: () => ns
    });
    var ks = ts(807),
      os = ts(12),
      Es = ts(14),
      Ps = ts(4671),
      Os = ts(1540),
      zs = ts(36414),
      hs = ts(912),
      ps = ts(91),
      xs = ts(800);

    function Ds() {
      var ss;
      const Cs = (0, Ps.G)(),
        ts = function(ss, Cs) {
          return {
            sampleCount: ss.antiAliasing ? 4 : 1,
            n: (0, Ps.w)(ss.pixelScale, Cs),
            pixelated: (0, Ps.s)(ss.pixelSmoothing)
          }
        }(os.c.get("clientEscMenuOptions"), Cs);
      return ts.sampleCount > 1 && (0, zs.b)() && (ts.sampleCount = 1), ts.n = null !== (ss = (0, zs.l)()) && void 0 !== ss ? ss : ts.n, ks.i.includes((0, ps.getSoftwareRenderer)()) && (ts.sampleCount = 1, ts.n = Math.max(ts.n, (0, Ps.w)(xs.j.pixelScale, Cs))), ts
    }
    let qs = null,
      fs = null;
    const Hs = new Set;
    let Ts = null;

    function Ms() {
      for (const ss of Hs) ss()
    }

    function ws() {
      if (null === qs) {
        const ss = document.createElement("div");
        ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), fs = ss, qs = new Ps.c(ss, Ms)
      }
      return qs
    }

    function Xs(ss) {
      const Cs = (0, Ps.k)(),
        [ts, ks] = ws().size(Cs);
      return (0, Ps.g)(ts, ks, Cs, ss.n)
    }

    function As(ss) {
      var Cs, ts, ks, os;
      const Es = (0, Ps.k)(),
        [zs, hs] = ws().size(Es);
      if (zs <= 0 || hs <= 0) return null;
      const ps = (0, Ps.g)(zs, hs, Es, Ds().n);
      return (0, Ps.d)(ss, ps), ss.style.left = `${null!==(Cs=null===(ts=Ts)||void 0===ts?void 0:ts.rect.left)&&void 0!==Cs?Cs:0}px`, ss.style.top = `${null!==(ks=null===(os=Ts)||void 0===os?void 0:os.rect.top)&&void 0!==ks?ks:0}px`, (0, Os.eb)(ss.style, Ts), ps
    }

    function Ss(ss) {
      Ts = ss, ws(), (0, Os.Z)(fs.style, ss, ""), Ms()
    }

    function us(ss, Cs) {
      ss.style.imageRendering = (0, Ps.H)(Cs.pixelated)
    }

    function ns(ss, Cs) {
      const ts = (0, Es.l)("appManagerUpdated|clientEscMenuOptions", (() => {
          us(ss, Ds()), Cs()
        })),
        ks = (0, zs.y)(Cs),
        os = (0, hs.n)(Cs);
      return ws(), Hs.add(Cs), () => {
        ts(), ks(), os(), Hs.delete(Cs)
      }
    }
  },
  44351: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      d: () => ws,
      f: () => zs,
      h: () => ns,
      i: () => us,
      l: () => ls,
      m: () => Vs
    });
    var ks = ts(2829);
    const os = 8388608,
      Es = 1e3,
      Ps = 3e4;
    class Os extends Error {
      constructor(ss, Cs, ts) {
        super(`${"fetch"===ss?"fetching":"decoding"} ${Cs} failed`, ts), this.stage = ss, this.source = Cs, this.name = "ShellImageError"
      }
    }
    async function zs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.J,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return ps(await hs(ss, Cs), "string" === typeof ss ? ss : null, ts)
    }
    async function hs(ss, Cs) {
      if ("string" !== typeof ss) return ss;
      try {
        return await Cs(ss)
      } catch (ts) {
        throw new Os("fetch", ss, {
          cause: ts
        })
      }
    }
    async function ps(ss, Cs, ts) {
      try {
        const Cs = new Blob([ss.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(Cs, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: ts
        })
      } catch (ks) {
        throw new Os("decode", null !== Cs && void 0 !== Cs ? Cs : `${ss.byteLength} bytes`, {
          cause: ks
        })
      }
    }
    let xs = null;
    const Ds = new Map;
    let qs = 1;
    const fs = new Map,
      Hs = new Map,
      Ts = new Map;
    let Ms = null;

    function ws(ss) {
      var Cs;
      if (xs = ss, null !== ss) {
        null === (Cs = ss.fOs) || void 0 === Cs || Cs.call(ss, Ss);
        for (const [Cs, ts] of Ds) Xs(ss, Cs, ts);
        Ds.clear()
      }
    }

    function Xs(ss, Cs, ts) {
      fs.has(Cs) && void 0 !== ss.MOs ? ss.MOs(Cs, ts) : ss.HOs(Cs, ts)
    }

    function As(ss, Cs) {
      xs ? Xs(xs, ss, Cs) : Ds.set(ss, Cs)
    }

    function Ss(ss) {
      const Cs = fs.get(ss);
      void 0 === Cs || Cs.decoding || (Cs.decoding = !0, ps(Cs.bytes, Cs.url, Cs.orientation).then((ts => {
        Cs.decoding = !1, fs.get(ss) === Cs ? (Cs.failures = 0, As(ss, ts)) : ts.close()
      }), (ts => {
        Cs.decoding = !1, Cs.failures++, 1 === Cs.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, ts), setTimeout((() => {
          Ss(ss)
        }), Math.min(Es * 2 ** (Cs.failures - 1), Ps))
      })))
    }

    function us(ss) {
      const Cs = qs++;
      return As(Cs, ss), Cs
    }
    async function ns(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks.J,
        os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Es && "string" === typeof Cs && function() {
          if (null === Ms) {
            let Cs = null;
            try {
              var ss;
              Cs = null !== (ss = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== ss ? ss : window.localStorage.getItem("labAtlasReuse")
            } catch {}
            Ms = "on" === Cs
          }
          return Ms
        }()) {
        const ks = function(ss, Cs, ts, ks) {
          const os = `${ts} ${ss}`,
            Es = Hs.get(os);
          if (void 0 === Es) {
            const Es = {
              key: os,
              holders: new Set([ks]),
              loaded: vs(ss, Cs, ts, !0)
            };
            return Hs.set(os, Es), Es.loaded.then((ss => {
              Ts.set(ss.id, Es)
            }), (() => {
              Hs.get(os) === Es && Hs.delete(os)
            })), Es.loaded
          }
          if (Es.holders.has(ks)) return null;
          return Es.holders.add(ks), Es.loaded.catch((() => vs(ss, Cs, ts, !0)))
        }(Cs, ts, os, ss);
        if (null !== ks) return ks
      }
      return vs(Cs, ts, os, Es)
    }
    async function vs(ss, Cs, ts, ks) {
      const Es = "string" === typeof ss ? ss : null,
        Ps = await hs(ss, Cs),
        Os = await ps(Ps, Es, ts),
        {
          width: zs,
          height: xs
        } = Os,
        Ds = qs++;
      return ks && zs * xs * 4 >= os && fs.set(Ds, {
        bytes: Ps.slice(),
        url: Es,
        orientation: ts,
        decoding: !1,
        failures: 0
      }), As(Ds, Os), {
        id: Ds,
        width: zs,
        height: xs
      }
    }

    function ls(ss, Cs) {
      const ts = Ts.get(Cs);
      void 0 !== ts && (!ts.holders.delete(ss) || ts.holders.size > 0) || Gs(Cs)
    }

    function Vs(ss) {
      const Cs = Ts.get(ss);
      void 0 !== Cs && Cs.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : Gs(ss)
    }

    function Gs(ss) {
      var Cs;
      const ts = Ts.get(ss);
      void 0 !== ts && (Ts.delete(ss), Hs.get(ts.key) === ts && Hs.delete(ts.key)), fs.delete(ss);
      const ks = Ds.get(ss);
      if (ks) return ks.close(), void Ds.delete(ss);
      null === (Cs = xs) || void 0 === Cs || Cs.XOs(ss)
    }
  },
  11671: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Es
    });
    var ks = ts(11597);
    const os = "Air",
      Es = Object.freeze(new ks.e(os, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  53942: (ss, Cs, ts) => {
    var ks = {
      "./bedwars/bedwarsClient": [42447, 190, 185, 10],
      "./bridgeBattle/bridgeBattleClient": [42540, 11],
      "./buildAFactory2/buildAFactory2Client": [41601, 96, 93, 97, 94, 300, 12],
      "./carDash/carDashClient": [42544, 97, 13],
      "./classic/classicClient": [42546, 14],
      "./classic/smp2/smp2Client": [42551, 15],
      "./clutch/clutchClient": [42573, 16],
      "./containmentBreach/containmentBreachClient": [42580, 243, 17],
      "./cooking/cookingClient": [42706, 18],
      "./defusal/defusalClient": [42711, 19],
      "./frontline/frontlineClient": [42719, 96, 93, 97, 94, 20],
      "./goalRush/goalRushClient": [42740, 21],
      "./greenville/greenvilleClient": [42744, 181, 244, 22],
      "./hideseek/hideseekClient": [42786, 23],
      "./luckyBedwars/luckyBedwarsClient": [42792, 24],
      "./murderMystery/murderMysteryClient": [42800, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [42806, 26],
      "./oneBlock/oneBlockClient": [42808, 27],
      "./plots/plotsClient": [42828, 28],
      "./pvpCiv/pvpCivClient": [42889, 29],
      "./secretSanta/secretSantaClient": [42894, 305, 30],
      "./shooting/shootingClient": [42901, 31],
      "./skyIslands/skyIslandsClient": [42907, 32],
      "./skyblock/skyblockClient": [41658, 96, 293, 181, 274, 33],
      "./snowballForts/snowballFortsClient": [42910, 307, 34],
      "./tsunami/tsunamiClient": [42918, 35]
    };

    function os(ss) {
      if (!ts.o(ks, ss)) return Promise.resolve().then((() => {
        var Cs = new Error("Cannot find module '" + ss + "'");
        throw Cs.code = "MODULE_NOT_FOUND", Cs
      }));
      var Cs = ks[ss],
        os = Cs[0];
      return Promise.all(Cs.slice(1).map(ts.e)).then((() => ts(os)))
    }
    os.keys = () => Object.keys(ks), os.id = 53942, ss.exports = os
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);