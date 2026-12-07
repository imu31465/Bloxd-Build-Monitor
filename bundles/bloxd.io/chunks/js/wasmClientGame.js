export const id = 77;
export const ids = [77];
export const modules = {
  39762: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx,
      g: () => Fx,
      h: () => zx,
      i: () => fx,
      j: () => dx
    });
    var Zx = gx(766),
      Px = gx(2176),
      Ux = gx(6830);
    class bx {
      constructor(xx, px) {
        this.width = xx, this.capacity = px, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * px)
      }
      push(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gx = this.data,
          Zx = this.next * this.width;
        for (let Px = 0; Px < this.width; Px++) gx[Zx + Px] = xx[px + Px];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const gx = [],
          Zx = (this.next - this.size + this.capacity) % this.capacity;
        for (let Px = 0; Px < this.size; Px++) {
          const Ux = (Zx + Px) % this.capacity * this.width;
          this.data[Ux + xx] >= px && gx.push(Array.from(this.data.subarray(Ux, Ux + this.width)))
        }
        return gx
      }
      lines() {
        return this.rows().map((xx => xx.join(",")))
      }
    }
    const Fx = 16,
      fx = {
        idle: 0,
        gs: 1,
        rV: 2,
        mV: 3,
        CI: 4
      },
      zx = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      kx = {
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
      sx = 12e3,
      ax = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      wx = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Nx = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      lx = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Ix = ["nowMs", "change", "count"];

    function cx(xx) {
      return "js" === xx ? kx.jsClient : kx.wasmClient
    }
    class vx {
      constructor() {
        this.steps = new bx(Fx, sx), this.events = new bx(wx.length, sx), this.frames = new bx(Nx.length, sx), this.cameraSets = new bx(Ux.f, 256), this.changes = new bx(Ix.length, 256)
      }
    }
    const dx = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(wx.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(xx, px) {
        this.startedClient = xx, this.startedAtMs = performance.now(), null !== this.rings ? this.change(cx(xx)) : px && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(kx.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new vx, null !== this.startedClient && this.changeAt(this.startedAtMs, cx(this.startedClient), 1))
      }
      step(xx, px) {
        var gx;
        xx[px + 6] !== fx.CI && (null === (gx = this.rings) || void 0 === gx || gx.steps.push(xx, px))
      }
      cameraSet(xx, px) {
        var gx;
        null === (gx = this.rings) || void 0 === gx || gx.cameraSets.push(xx, px)
      }
      mouseMove(xx, px) {
        const gx = this.rings;
        if (null === gx) return;
        const Zx = this.sample;
        Zx[0] = xx.timeStamp, Zx[1] = performance.now(), Zx[2] = xx.movementX, Zx[3] = xx.movementY, Zx[4] = px ? 1 : 0, gx.events.push(Zx)
      }
      frame(xx, px, gx, Zx) {
        const Px = this.rings;
        if (null === Px || Zx === zx.none) return;
        const Ux = this.sample;
        Ux[0] = performance.now(), Ux[1] = xx, Ux[2] = px, Ux[3] = gx, Ux[4] = Zx, Px.frames.push(Ux)
      }
      change(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), xx, px)
      }
      changeAt(xx, px, gx) {
        const Zx = this.rings;
        if (null === Zx) return;
        const Px = this.sample;
        Px[0] = xx, Px[1] = px, Px[2] = gx, Zx.changes.push(Px)
      }
      dumpText() {
        var xx, px;
        const gx = this.rings;
        return [`look records (${this.startedClient}): ${ax.join(",")}`, ...null !== (xx = null === gx || void 0 === gx ? void 0 : gx.steps.lines()) && void 0 !== xx ? xx : [], `mousemove events: ${wx.join(",")}`, ...null !== (px = null === gx || void 0 === gx ? void 0 : gx.events.lines()) && void 0 !== px ? px : []].join("\n")
      }
      toJson(xx, px) {
        var gx;
        const Px = xx - 6e4,
          Ux = this.rings,
          bx = function(xx, px) {
            var gx;
            let Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ux = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.rows(Zx, Px)) && void 0 !== gx ? gx : [];
            return {
              columns: px,
              fromMs: 0 === Ux.length ? null : Ux[0][Zx],
              rows: Ux
            }
          };
        return {
          version: Zx.e,
          client: null !== (gx = this.startedClient) && void 0 !== gx ? gx : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: xx,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          cc: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...px,
          outcomes: fx,
          frameKinds: zx,
          changes: kx,
          lookSteps: bx(null === Ux || void 0 === Ux ? void 0 : Ux.steps, ax),
          mouseMoves: bx(null === Ux || void 0 === Ux ? void 0 : Ux.events, wx, 1),
          frames: bx(null === Ux || void 0 === Ux ? void 0 : Ux.frames, Nx),
          cameraSets: bx(null === Ux || void 0 === Ux ? void 0 : Ux.cameraSets, lx),
          pageChanges: bx(null === Ux || void 0 === Ux ? void 0 : Ux.changes, Ix)
        }
      }
      save(xx) {
        const px = JSON.stringify(this.toJson(performance.now(), xx));
        (0, Px.d)(new Blob([px], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  11221: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => bx,
      g: () => Fx,
      j: () => fx
    });
    var Zx = gx(32);
    const Px = "touchSprintChanged";
    let Ux = !0;

    function bx() {
      return Ux
    }

    function Fx(xx) {
      xx !== Ux && (Ux = xx, Zx.m.Ak(Px, xx))
    }

    function fx(xx, px) {
      return null !== xx && null !== px && xx > px
    }
  },
  54508: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      d: () => Px
    });
    const Zx = ["recording", "freecam", "keyframe"];

    function Px() {
      const xx = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(xx[1]) << 32n | BigInt(xx[0])
    }
  },
  36863: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      g: () => fx
    });
    var Zx = gx(24);
    const Px = 24,
      Ux = "farNametags",
      bx = 1e5;

    function Fx() {
      var xx;
      return null === (xx = Zx.e.get("showDistantNametags")) || void 0 === xx || xx
    }

    function fx() {
      var xx;
      return null !== (xx = function() {
        const xx = new URLSearchParams(window.location.search).get(Ux),
          px = null === xx || "" === xx ? NaN : Number(xx);
        return Number.isFinite(px) && px >= 0 ? Math.min(px, bx) : null
      }()) && void 0 !== xx ? xx : Fx() ? 0 : Px
    }
  },
  45943: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      blockIdOf: () => wz.b,
      clearWasmCameraScreen: () => TP,
      creativeItemIds: () => hZ.creativeItemIds,
      decodeMapSettings: () => Iz,
      drainTextRerasters: () => pf.c,
      enchantmentPerksOf: () => hZ.enchantmentPerksOf,
      endGameHost: () => Cz,
      followCursorAim: () => lz,
      followMenuPrefs: () => LU,
      loadAudio: () => hz,
      loadClientGame: () => qz,
      loadTextIcons: () => pf.g,
      rasterText: () => xf.e,
      readBoardToEdit: () => az,
      readDrawCensus: () => cz.c,
      setTextHost: () => pf.n,
      setTextLocalPlayer: () => pf.q,
      showInCreativeInvenOf: () => hZ.showInCreativeInvenOf,
      startGameHost: () => Tz,
      startShellAnalytics: () => zz,
      startSkyFeed: () => of,
      textChanged: () => pf.s,
      warmText: () => xf.j,
      wasmCameraScreen: () => LP
    });
    gx(39969);
    var Zx = gx(24),
      Px = gx(40330),
      Ux = gx(42895),
      bx = gx(32),
      Fx = gx(5448),
      fx = gx(40328),
      zx = gx(1540),
      kx = gx(742),
      sx = gx(41861),
      ax = gx(6824),
      wx = gx(39519),
      Nx = gx(44670);
    const lx = Nx.yb / 4,
      Ix = Nx.p.PlaySound,
      cx = Nx.p.SoundReset,
      vx = ax.ab.ReplayFailed,
      dx = ax.ab.RecorderEvent;
    class Yx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = xx, this.memory = px, this.audio = gx, this.serverIds = new Int32Array(256).fill(Nx.Dc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Nx.s.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Nx.U(xx, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.yFx(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(xx, px) {
        const gx = this.eventView();
        return new Uint8Array(gx.buffer, gx.byteOffset + xx, px)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Nx.s.localId(this.apiView, 0)
      }
      localDeaths() {
        return Nx.s.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const xx = this.apiView,
          px = Nx.s.entRenderPtr(xx, 0),
          gx = Nx.s.entVisPtr(xx, 0),
          Zx = Nx.s.entCapacity(xx, 0);
        if (px !== this.renderPtr || gx !== this.visPtr || Zx !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = px, this.visPtr = gx, this.capacity = Zx, this.renderBuffer = this.buffer;
          const xx = this.memoryView(Float32Array, px, Zx * lx, "the render array"),
            Px = this.memoryView(Uint8Array, gx, Zx, "the visibility array");
          this.renderCapacity = xx && Px ? Zx : 0, this.render = xx && Px ? xx : new Float32Array(0), this.vis = xx && Px ? Px : new Uint8Array(0)
        }
      }
      memoryView(xx, px, gx, Zx) {
        try {
          return (0, wx.n)(xx, this.memory().buffer, px, gx, Zx)
        } catch (Px) {
          return this.keepCorruption(Px), null
        }
      }
      memoryData(xx, px, gx, Zx) {
        try {
          return (0, wx.d)(this.memory().buffer, xx, px, gx, Zx)
        } catch (Px) {
          return this.keepCorruption(Px), null
        }
      }
      scratchData(xx, px) {
        const gx = this.scratch(),
          Zx = this.scratchView;
        return (null === Zx || void 0 === Zx ? void 0 : Zx.buffer) === this.memory().buffer && Zx.byteOffset === gx && Zx.byteLength >= xx ? Zx : (this.scratchView = this.memoryData(gx, xx, 8, px), this.scratchView)
      }
      reportCorruption(xx) {
        this.keepCorruption(new wx.b(xx))
      }
      keepCorruption(xx) {
        if (!(xx instanceof wx.b)) throw xx;
        this.corruption ??= xx
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(xx, px, gx) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: Zx,
          len: Px
        } = xx;
        this.eventsPtr = Zx, this.eventsLen = Px, this.eventsBuffer = null;
        const Ux = this.eventView();
        for (let zx = 0; zx < Px;) {
          const xx = Ux.getUint32(zx, !0),
            gx = 65535 & xx,
            Zx = xx >>> 16,
            Px = zx + ax.Z;
          if (gx === Nx.p.EntitySpawned) {
            var bx;
            if (Zx !== Nx.Cb.BYTES) throw Lx(gx, zx, Zx);
            const xx = Nx.Cb.serverId(Ux, Px);
            this.spawned(xx, Nx.Cb.index(Ux, Px), Nx.Cb.kind(Ux, Px)), null === (bx = px.entityAdded) || void 0 === bx || bx.call(px, xx)
          } else if ((gx === Nx.p.ChunkSlot || gx === Nx.p.EntityInfoChanged) && !(0, Nx.Pd)(gx, Ux, Px, Zx, px)) throw Lx(gx, zx, Zx);
          zx = Px + (0, ax.Ee)(Zx)
        }
        try {
          var Fx;
          null === (Fx = px.afterPrescan) || void 0 === Fx || Fx.call(px), this.throwCorruption(), !gx() && this.dispatch(xx, px, gx) && (this.throwCorruption(), this.applyListener(), px.afterWalk(xx.kind)), this.throwCorruption()
        } catch (fx) {
          throw fx instanceof wx.b && (this.corruption ??= fx), fx
        } finally {
          gx() || null !== this.corruption || this.applyDespawns(Px, px)
        }
      }
      applyDespawns(xx, px) {
        const gx = this.eventView();
        for (let Px = 0; Px < xx;) {
          const xx = gx.getUint32(Px, !0),
            Ux = Px + ax.Z;
          if ((65535 & xx) === Nx.p.EntityDespawned && xx >>> 16 === Nx.Cb.BYTES) {
            const xx = Nx.Cb.serverId(gx, Ux);
            var Zx;
            if (this.despawned(xx, Nx.Cb.index(gx, Ux))) null === (Zx = px.entityRemoved) || void 0 === Zx || Zx.call(px, xx)
          }
          Px = Ux + (0, ax.Ee)(xx >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(xx, px, gx) {
        const {
          len: Zx,
          net: Px,
          netOffsets: Ux
        } = xx;
        let bx = this.eventView(),
          Fx = 0;
        for (let nx = 0; nx < Zx;) {
          const xx = bx.getUint32(nx, !0),
            Zx = 65535 & xx,
            Tx = xx >>> 16,
            Cx = nx + ax.Z;
          let Hx = !1;
          if (Fx < Px.length && Ux[Fx] === nx) px.netEvent(Px[Fx]), Fx++, Hx = !0;
          else if (Zx === ax.ab.LocalPlayerBound) {
            var fx;
            if (Tx !== ax.Tb) throw Lx(Zx, nx, Tx);
            null === (fx = px.localPlayerBound) || void 0 === fx || fx.call(px, bx.getInt32(Cx, !0)), Hx = !0
          } else if (Zx === ax.ab.LocalHurt) {
            var zx;
            if (Tx !== ax.Rb) throw Lx(Zx, nx, Tx);
            null === (zx = px.localHurt) || void 0 === zx || zx.call(px, bx.getInt32(Cx, !0), bx.getFloat32(Cx + 4, !0), bx.getUint32(Cx + 8, !0)), Hx = !0
          } else if (Zx === ax.ab.AttackHit) {
            var kx;
            if (Tx !== ax.c) throw Lx(Zx, nx, Tx);
            const xx = bx.getFloat32(Cx, !0),
              gx = bx.getFloat32(Cx + 4, !0),
              Px = bx.getFloat32(Cx + 8, !0),
              Ux = bx.getUint32(Cx + 12, !0);
            null === (kx = px.attackHit) || void 0 === kx || kx.call(px, xx, gx, Px, 0 !== (Ux & ax.j.Crit), 0 !== (Ux & ax.j.HitSelf))
          } else if (Zx === ax.ab.PhysicsType) {
            var sx;
            if (Tx !== ax.uc) throw Lx(Zx, nx, Tx);
            null === (sx = px.physicsType) || void 0 === sx || sx.call(px, bx.getUint32(Cx, !0), bx.getInt32(Cx + 4, !0)), Hx = !0
          } else if (Zx === ax.ab.VehicleEffect) {
            var wx;
            const xx = ox(bx, Cx, Tx);
            if (null === xx) throw Lx(Zx, nx, Tx);
            null === (wx = px.vehicleEffect) || void 0 === wx || wx.call(px, xx.op, xx.name, xx.icon, xx.level, xx.durationMs), Hx = !0
          } else if (Zx === ax.ab.ZoomChanged) {
            var lx;
            if (Tx !== ax.je) throw Lx(Zx, nx, Tx);
            null === (lx = px.zoomChanged) || void 0 === lx || lx.call(px, bx.getFloat32(Cx, !0), bx.getUint8(Cx + 4)), Hx = !0
          } else if (Zx === ax.ab.ZoomDisabled) {
            var Yx;
            if (0 !== Tx) throw Lx(Zx, nx, Tx);
            null === (Yx = px.zoomDisabled) || void 0 === Yx || Yx.call(px), Hx = !0
          } else if (Zx === ax.ab.BhopDisabled) {
            var qx;
            if (0 !== Tx) throw Lx(Zx, nx, Tx);
            null === (qx = px.bhopDisabled) || void 0 === qx || qx.call(px), Hx = !0
          } else if (Zx === ax.ab.GameCamera) {
            var hx;
            null === (hx = px.gameCamera) || void 0 === hx || hx.call(px, new Uint8Array(bx.buffer, bx.byteOffset + Cx, Tx).slice()), Hx = !0
          } else if (Zx === Nx.p.ChunkSlot || Zx === Nx.p.EntityInfoChanged);
          else if (Zx >= Ix && Zx <= cx) {
            if (this.audio && !this.audio.onAudioEvent(Zx, bx, Cx, Tx)) throw Lx(Zx, nx, Tx)
          } else if (Zx >= vx && Zx <= dx) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(Zx, bx, Cx, Tx)) throw Lx(Zx, nx, Tx);
              Hx = !0
            }
          } else if (Zx >= Nx.Uc && Zx <= Nx.Yc && Zx !== ax.ab.EnvLighting) {
            if (!(0, Nx.Pd)(Zx, bx, Cx, Tx, px)) throw Lx(Zx, nx, Tx);
            Hx = !0
          }
          if (Hx) {
            if (gx()) return !1;
            bx = this.eventView()
          }
          nx = Cx + (0, ax.Ee)(Tx)
        }
        return !gx()
      }
      applyListener() {
        var xx;
        if (!this.audio) return;
        const px = Nx.s.audioViewPtr(this.apiView, 0),
          gx = this.memory().buffer;
        let Zx = this.audioView;
        (null === (xx = Zx) || void 0 === xx ? void 0 : xx.buffer) === gx && Zx.byteOffset === px || (Zx = (0, wx.d)(gx, px, Nx.v.BYTES, 8, "the audio view"), this.audioView = Zx), Zx && this.audio.applyListener(Zx)
      }
      indexOf(xx) {
        return this.indexById.get("number" === typeof xx ? xx : +xx)
      }
      isLocal(xx) {
        return xx !== Nx.Dc && xx === Nx.s.localId(this.apiView, 0)
      }
      Qq(xx) {
        const px = [0, 0, 0];
        return this.readPosition("number" === typeof xx ? xx : +xx, px) ? px : null
      }
      readPosition(xx, px) {
        const gx = this.apiView;
        if (void 0 !== this.indexById.get(xx) && this.isLocal(xx)) {
          for (let xx = 0; xx < 3; xx++) px[xx] = Nx.s.localPos(gx, 0, xx);
          return !0
        }
        return this.readDrawnPosition(xx, px)
      }
      readDrawnPosition(xx, px) {
        const gx = this.apiView,
          Zx = this.indexById.get(xx);
        if (void 0 === Zx || Zx >= this.renderCapacity) return px[0] = px[1] = px[2] = NaN, !1;
        const Px = Zx * lx;
        for (let Ux = 0; Ux < 3; Ux++) px[Ux] = this.render[Px + Ux] + Nx.s.origin(gx, 0, Ux);
        return !0
      }
      checkValid(xx) {
        return void 0 !== this.indexOf(xx)
      }
      isAlive(xx) {
        const px = this.indexOf(xx);
        if (void 0 === px) return null;
        if (this.ensureViews(), px >= this.renderCapacity) return null;
        const gx = this.vis[px];
        return 0 === gx ? null : 0 !== (gx & Nx.Od.Alive)
      }
      getEntityType(xx) {
        const px = this.indexOf(xx);
        return void 0 === px ? this.isLocal("number" === typeof xx ? xx : +xx) ? "Player" : null : hx(this.kinds[px])
      }
      spawned(xx, px, gx) {
        if (px >= 1048576) throw new wx.b(`entity ${xx} spawned at index ${px}`);
        this.ensureIndex(px), this.serverIds[px] === xx && null !== this.idStr[px] || (this.idStr[px] = String(xx)), this.serverIds[px] = xx, this.kinds[px] = gx, this.indexById.set(xx, px)
      }
      despawned(xx, px) {
        let gx = !1;
        return this.indexById.get(xx) === px && (this.indexById.delete(xx), gx = !0), px < this.serverIds.length && this.serverIds[px] === xx && (this.serverIds[px] = Nx.Dc, this.kinds[px] = 0, this.idStr[px] = null), gx
      }
      ensureIndex(xx) {
        const px = this.serverIds.length;
        if (xx < px) return;
        let gx = 2 * px;
        for (; gx <= xx;) gx *= 2;
        const Zx = new Int32Array(gx).fill(Nx.Dc);
        Zx.set(this.serverIds), this.serverIds = Zx;
        const Px = new Uint16Array(gx);
        Px.set(this.kinds), this.kinds = Px;
        for (let Ux = px; Ux < gx; Ux++) this.idStr.push(null)
      }
      eventView() {
        const xx = this.memory().buffer;
        return xx !== this.eventsBuffer && (this.eventsBuffer = xx, this.events = new DataView(xx, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const xx = this.memory().buffer;
        this.buffer = xx, this.viewPtr < 0 && (this.viewPtr = this.core.Dbx()), this.view = new DataView(xx, this.viewPtr, Nx.s.BYTES), this.rereadDirectory()
      }
    }

    function qx(xx) {
      return xx >>> Nx.c === Nx.r.Item
    }

    function hx(xx) {
      var px, gx;
      const Zx = xx & Nx.e;
      switch (xx >>> Nx.c) {
        case Nx.r.Lifeform:
          return null !== (px = kx.h[Zx]) && void 0 !== px ? px : null;
        case Nx.r.Throwable:
          return null !== (gx = sx.i[Zx]) && void 0 !== gx ? gx : null;
        case Nx.r.Mesh:
          return "Mesh";
        case Nx.r.Audio:
          return "AudioEntity";
        case Nx.r.Item:
          return "Item";
        default:
          return null
      }
    }
    const nx = new TextDecoder;

    function ox(xx, px, gx) {
      if (gx < ax.Kd.HEAD_BYTES) return null;
      const Zx = xx.getUint32(px, !0),
        Px = xx.getUint32(px + 20, !0),
        Ux = xx.getUint32(px + 24, !0),
        bx = ax.Kd.HEAD_BYTES + (0, ax.Ee)(Px);
      if (Zx !== ax.Kd.UPDATE && Zx !== ax.Kd.REMOVE || Px > gx || bx + Ux > gx) return null;
      const Fx = (gx, Zx) => nx.decode(new Uint8Array(xx.buffer, xx.byteOffset + px + gx, Zx)),
        fx = xx.getFloat64(px + 12, !0);
      return {
        op: Zx,
        level: xx.getFloat64(px + 4, !0),
        durationMs: Number.isNaN(fx) ? null : fx,
        name: Fx(ax.Kd.HEAD_BYTES, Px),
        icon: Fx(bx, Ux)
      }
    }

    function Lx(xx, px, gx) {
      return new wx.b(`event ${xx} at ${px} of ${gx} bytes`)
    }
    var Tx = gx(8539),
      Cx = gx(488),
      Hx = gx(462),
      Bx = gx(42893),
      ex = gx(40366),
      Xx = gx(2420),
      yx = gx(44949),
      Dx = gx(2355),
      Jx = gx(40247),
      Qx = gx(42941),
      Kx = gx(42919),
      Wx = gx(40573),
      tx = gx(42905),
      Ox = gx(44701),
      Vx = gx(3851),
      Mx = gx(42934);

    function Gx(xx) {
      if (!(0, Mx.c)(xx)) return null;
      const px = Number(xx);
      return (0 | px) === px ? px : null
    }
    class Sx {
      constructor(xx) {
        this.api = xx, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, tx.k)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.FP = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Nx.Dc, this.localName = String(Nx.Dc)
      }
      readView() {
        this.defaultPoseRead = !1, this.FP = null;
        const xx = this.api.queries.directorView() >= Nx.ob.BYTES ? this.api.scratchData(Nx.ob.BYTES, "the director's view") : null;
        null !== xx && (this.defaultFov = (0, Dx.E)(Nx.ob.fov(xx, 0)), this.baseFov = (0, Dx.E)(Nx.ob.baseFov(xx, 0)), this.aspect = Nx.ob.aspect(xx, 0), this.bodyHeading = Nx.ob.bodyHeading(xx, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(xx) {
        this.viewHeading = xx
      }
      get localPlayerId() {
        const xx = Nx.s.localId(this.api.apiView, 0);
        return xx !== this.localId && (this.localId = xx, this.localName = String(xx)), this.localName
      }
      getEntityPosition(xx) {
        return this.readEntity(xx) ? this.entityFeet : null
      }
      getEntityAimPoint(xx) {
        return this.readEntity(xx) ? this.entityAim : null
      }
      getEntityHeading(xx) {
        const px = Gx(xx);
        if (null === px) return null;
        const gx = Nx.s.localId(this.api.apiView, 0);
        return px === gx && gx !== Nx.Dc ? this.viewHeading : this.readEntity(xx) ? this.entityHeading : null
      }
      getEntityPitch(xx) {
        return this.readEntity(xx) ? this.entityPitch : null
      }
      getEntityLookHeading(xx) {
        return this.readEntity(xx) ? this.entityLookHeading : null
      }
      raycastTerrain(xx, px, gx) {
        const Zx = this.api.queries.cameraSweep(xx[0], xx[1], xx[2], px[0], px[1], px[2], gx);
        return Zx < gx - 1e-6 ? Zx : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const xx = this.defaultPose;
        xx.fov = this.defaultFov;
        const px = this.api.queries.directorDefaultPose() >= Nx.ib.BYTES ? this.api.scratchData(Nx.ib.BYTES, "the director's default pose") : null;
        if (null === px) return xx;
        for (let gx = 0; gx < 3; gx++) xx.position[gx] = Nx.ib.eye(px, 0, gx);
        return xx.heading = Nx.ib.heading(px, 0), xx.pitch = Nx.ib.pitch(px, 0), xx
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
      readEntity(xx) {
        const px = Gx(xx);
        if (null === px) return !1;
        if (px === this.FP) return this.entityLive;
        this.FP = px;
        const gx = this.api.queries.directorEntity(px) >= Nx.jb.BYTES ? this.api.scratchData(Nx.jb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== gx, null === gx) return !1;
        for (let Ux = 0; Ux < 3; Ux++) this.entityFeet[Ux] = Nx.jb.feet(gx, 0, Ux), this.entityAim[Ux] = this.entityFeet[Ux];
        this.entityAim[1] += Nx.jb.eyeHeight(gx, 0), this.entityHeading = Nx.jb.heading(gx, 0);
        const Zx = Nx.jb.pitch(gx, 0);
        this.entityPitch = Number.isNaN(Zx) ? null : Zx;
        const Px = Nx.jb.lookHeading(gx, 0);
        return this.entityLookHeading = Number.isNaN(Px) ? null : Px, !0
      }
    }
    const ux = {
        mode: "default"
      },
      ix = {
        show: () => {},
        clear: () => {}
      };

    function rx() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class mx {
      constructor(xx) {
        this.options = xx, this.ys = void 0, this.director = void 0, this.latest = ux, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          dW: 0,
          DW: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Nx.hb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.NI = new Int32Array(3 * Nx.wd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Nx.wd), this.ys = new Sx(xx.api), this.director = new Kx.c(this.ys)
      }
      settingsChanged(xx) {
        let px = ux;
        if (xx.length > 0) try {
          px = (0, Ox.c)(xx)
        } catch {}
        this.latest = px, this.pending = px
      }
      call(xx, px, gx, Zx, Px, Ux) {
        var bx, Fx;
        this.holding = !1;
        const fx = this.answeredPose && 0 === (Zx & Nx.mb.Held);
        let zx;
        try {
          zx = this.answer(xx, px, gx, Zx, Px, Ux), this.threw = !1
        } catch (kx) {
          this.options.reportError(kx);
          zx = !this.threw && this.answeredPose && !fx ? this.sendLastPose() : Nx.hb.None, this.threw = !0
        }
        return this.answeredPose = zx !== Nx.hb.None, this.holding = this.answeredPose && !fx, null === (bx = (Fx = this.options).showFacing) || void 0 === bx || bx.call(Fx, this.holding ? this.facing : null), zx
      }
      holdsView() {
        return this.holding
      }
      answer(xx, px, gx, Zx, Px, Ux) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          ys: bx
        } = this;
        bx.readView();
        if (0 !== (Zx & Nx.mb.Held) || bx.setViewHeading((0, Jx.C)(bx.bodyHeading)), void 0 !== this.pending) {
          const xx = this.pending;
          this.pending = void 0, this.director.setSettings(xx), this.syncShownSettings()
        }
        this.readLook((0, Vx.h)(px), (0, Vx.h)(gx), Zx, (0, Vx.h)(Px), (0, Vx.h)(Ux));
        const Fx = this.director.update(xx / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Fx) return Nx.hb.None;
        const fx = this.lastPose;
        return (0, tx.g)(Fx.position, fx.position), fx.heading = (0, Jx.C)(Fx.heading), fx.pitch = (0, Jx.l)(Fx.pitch), fx.fovRadians = (0, Dx.k)(Fx.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Nx.hb.Pose;
        switch (this.facing) {
          case "camera":
            return Nx.hb.FaceCamera;
          case "cursor":
            return Nx.hb.FaceCursor;
          default:
            return Nx.hb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: xx,
          heading: px,
          pitch: gx,
          fovRadians: Zx
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(xx[0], xx[1], xx[2], px, gx, Zx) ? Nx.hb.None : this.lastAnswer
      }
      afterFrame(xx) {
        xx ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = ux, this.idle()
      }
      restart() {
        const xx = this.holding;
        this.idle(), this.holding = xx
      }
      idle() {
        var xx, px;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Kx.c(this.ys), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (xx = (px = this.options).showFacing) || void 0 === xx || xx.call(px, null), this.setCentres(0)
      }
      syncShownSettings() {
        const xx = this.director.getSettings();
        if (xx === this.shownSettings) return;
        this.shownSettings = xx;
        const px = (0, Qx.g)(xx);
        this.facing = px.facing, this.mouseTurns = px.mouseTurns
      }
      readLook(xx, px, gx, Zx, Px) {
        const Ux = this.look;
        (0, Wx.j)(Ux);
        const bx = 0 !== (gx & Nx.mb.LookPointed);
        if (null === this.mouseTurns && !bx) return Ux.dW = 0, Ux.DW = 0, void(Ux.pointedAt = void 0);
        let Fx;
        bx && (this.pointedAt.heading = Zx, this.pointedAt.pitch = Px, Fx = this.pointedAt);
        const {
          ys: fx
        } = this;
        fx.setViewHeading((0, Qx.d)(fx.getViewHeading(), xx, px, Fx, "look" === this.mouseTurns, Ux))
      }
      writeCentres(xx) {
        const px = this.next,
          gx = Math.min(xx.length, Nx.wd);
        for (let Zx = 0; Zx < gx; Zx++)
          for (let gx = 0; gx < 3; gx++) px[3 * Zx + gx] = Math.floor(xx[Zx][gx] / Nx.E);
        this.setCentres(gx)
      }
      setCentres(xx) {
        const {
          NI: px,
          next: gx
        } = this;
        let Zx = xx === this.centresLen;
        for (let Px = 0; Zx && Px < 3 * xx; Px++) Zx = px[Px] === gx[Px];
        Zx || (px.fill(0), px.set(gx.subarray(0, 3 * xx)), this.centresLen = xx, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const xx = this.options.cmd();
        null !== xx && (0, Nx.tf)(xx, 0, this.NI, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var xx, px, gx;
        return null !== (xx = null === (px = (gx = this.options).screen) || void 0 === px ? void 0 : px.call(gx)) && void 0 !== xx ? xx : ix
      }
      hidden() {
        var xx;
        return (null !== (xx = this.options.isPageHidden) && void 0 !== xx ? xx : rx)()
      }
      now() {
        var xx, px, gx;
        return null !== (xx = null === (px = (gx = this.options).now) || void 0 === px ? void 0 : px.call(gx)) && void 0 !== xx ? xx : performance.now()
      }
    }
    var Ex = gx(42840),
      jx = gx(39526);
    const Rx = Nx.E * Nx.E * Nx.E,
      Ax = Math.log2(Nx.E),
      xp = Nx.E - 1,
      pp = 65535,
      gp = Nx.M.BYTES / 4,
      Zp = new Uint16Array(Rx);

    function Pp(xx, px, gx) {
      return xx * Nx.E * Nx.E + px * Nx.E + gx
    }
    class Up {
      constructor(xx) {
        this.chunk = xx
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(xx, px, gx) {
        return Pp(xx, px, gx)
      }
    }
    class bp {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Fp {
      constructor(xx, px, gx, Zx) {
        this.table = xx, this.slot = px, this.generation = gx, this.epoch = Zx, this.fw = new Up(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Zp, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get fl() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get PN() {
        const xx = this.gameVoxels(),
          px = this.layers ??= new Uint16Array(Nx.E);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let gx = 0; 0 !== this.staleLayers; gx++) {
          const Zx = 1 << gx;
          0 !== (this.staleLayers & Zx) && (this.staleLayers &= ~Zx, px[gx] = fp(xx, gx))
        }
        return px
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const xx = this.voxelData(),
          px = this.writes;
        if (null === px || 0 === px.ids.size) return xx;
        if (px.from !== xx) {
          const gx = px.patched ??= new Uint16Array(Rx);
          gx.set(xx);
          for (const [xx, Zx] of px.ids) gx[xx] = Zx;
          px.from = xx
        }
        return px.patched
      }
      written(xx) {
        var px;
        return null === (px = this.writes) || void 0 === px ? void 0 : px.ids.get(xx)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(xx, px, gx) {
        const Zx = this.writes ??= new bp;
        Zx.ids.set(xx, px), gx && Zx.cleared.add(xx), null !== Zx.from && (Zx.patched[xx] = px);
        const Px = 1 << (xx >> Ax & xp);
        Zx.layers |= Px, this.staleLayers |= Px, this.writeCount++
      }
      clearWrites() {
        const xx = this.writes;
        null !== xx && (this.staleLayers |= xx.layers, xx.ids.clear(), xx.cleared.clear(), xx.layers = 0, xx.from = null)
      }
      dataCleared(xx) {
        var px;
        return !0 === (null === (px = this.writes) || void 0 === px ? void 0 : px.cleared.has(xx))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const xx = this.table.slotWords(),
          px = this.slot * gp;
        if (this.epoch !== this.table.epoch || px + gp > xx.length || 0 === xx[px + 3] || xx[px + 2] !== this.generation) return this.data = Zp, this.dataPtr = 0, Zp;
        this.version = xx[px + 1];
        const gx = xx[px + 0],
          Zx = xx.buffer;
        return gx === this.dataPtr && Zx === this.dataBuffer || (this.dataPtr = gx, this.dataBuffer = Zx, this.data = this.table.voxelsAt(Zx, gx)), this.data
      }
    }

    function fp(xx, px) {
      const gx = xx[px * Nx.E];
      for (let Zx = 0; Zx < Nx.E; Zx++) {
        const Px = Pp(Zx, px, 0);
        for (let px = 0; px < Nx.E; px++)
          if (xx[Px + px] !== gx) return pp
      }
      return gx
    }
    const zp = new Uint32Array(0);

    function kp(xx, px, gx) {
      return Pp(xx & xp, px & xp, gx & xp)
    }
    class sp {
      constructor(xx, px) {
        this.memory = xx, this.apiView = px, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = zp, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = zp, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(xx, px, gx, Zx, Px, Ux) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Ux === Nx.Q.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (Ux !== Nx.Q.Stored && Ux !== Nx.Q.Unloaded) throw new wx.b(`ChunkSlot flags ${Ux}`);
        const bx = (0, jx.b)(xx, px, gx);
        if (bx < 0) return;
        if (Ux === Nx.Q.Unloaded) return void this.chunks.delete(bx);
        const Fx = this.chunks.get(bx);
        (null === Fx || void 0 === Fx ? void 0 : Fx.slot) === Zx && Fx.generation === Px || this.chunks.set(bx, new Fp(this, Zx, Px, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const xx = this.apiView(),
          px = Nx.s.chunkSlotsPtr(xx, 0),
          gx = Nx.s.chunkSlotsLen(xx, 0);
        px === this.slotsPtr && gx === this.slotsLen || (this.slotsPtr = px, this.slotsLen = gx, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const xx = this.apiView(),
          px = Nx.s.walkThroughPtr(xx, 0),
          gx = Nx.s.walkThroughLen(xx, 0);
        px === this.walkPtr && gx === this.walkLen || (this.walkPtr = px, this.walkLen = gx, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const xx of this.written) xx.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const xx = this.memory().buffer;
        var px;
        xx !== this.slotsBuffer && (this.slotsBuffer = xx, this.slots = null !== (px = (0, wx.n)(Uint32Array, xx, this.slotsPtr, this.slotsLen * gp, "the chunk directory")) && void 0 !== px ? px : zp);
        return this.slots
      }
      voxelsAt(xx, px) {
        try {
          var gx;
          return null !== (gx = (0, wx.n)(Uint16Array, xx, px, Rx, "a chunk's voxels")) && void 0 !== gx ? gx : Zp
        } catch (Zx) {
          if (!(Zx instanceof wx.b)) throw Zx;
          return this.corruption ??= Zx, Zp
        }
      }
      chunk(xx, px, gx) {
        var Zx;
        return null !== (Zx = this.chunks.get((0, jx.b)(xx, px, gx))) && void 0 !== Zx ? Zx : null
      }
      isLoaded(xx, px, gx) {
        return void 0 !== this.chunkAt(Math.floor(xx), Math.floor(px), Math.floor(gx))
      }
      Fk(xx, px, gx) {
        var Zx;
        const Px = Math.floor(xx),
          Ux = Math.floor(px),
          bx = Math.floor(gx),
          Fx = this.chunkAt(Px, Ux, bx);
        if (!Fx) return 0;
        const fx = kp(Px, Ux, bx);
        return null !== (Zx = Fx.written(fx)) && void 0 !== Zx ? Zx : Fx.voxelData()[fx]
      }
      setOverlay(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ux = this.chunkAt(xx, px, gx);
        return !!Ux && (Ux.hasWrites() || this.written.push(Ux), Ux.write(kp(xx, px, gx), Zx, Px), !0)
      }
      version(xx, px, gx) {
        var Zx, Px;
        return null !== (Zx = null === (Px = this.chunks.get((0, jx.b)(xx, px, gx))) || void 0 === Px ? void 0 : Px.fl) && void 0 !== Zx ? Zx : null
      }
      scan(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        const fx = Nx.E;
        let zx = 0;
        for (let kx = Math.floor(px / fx); kx * fx < Px; kx++) {
          const sx = kx * fx,
            ax = Math.min(Px - sx, fx);
          for (let Px = Math.floor(xx / fx); Px * fx < Zx; Px++) {
            const wx = Px * fx,
              Nx = Math.min(Zx - wx, fx);
            for (let Zx = Math.floor(gx / fx); Zx * fx < Ux; Zx++) {
              const lx = this.chunks.get((0, jx.b)(Px, kx, Zx));
              if (!lx) continue;
              const Ix = Zx * fx,
                cx = Math.max(gx - Ix, 0),
                vx = Math.min(Ux - Ix, fx),
                dx = lx.PN,
                Yx = lx.gameVoxels();
              for (let gx = Math.max(px - sx, 0); gx < ax; gx++) {
                const px = dx[gx];
                if (px === pp || 0 !== bx[px]) {
                  zx++;
                  for (let px = Math.max(xx - wx, 0); px < Nx; px++) {
                    const xx = Pp(px, gx, 0);
                    for (let Zx = cx; Zx < vx; Zx++) {
                      const Px = Yx[xx + Zx];
                      0 !== bx[Px] && Fx.push(wx + px, sx + gx, Ix + Zx, Px)
                    }
                  }
                }
              }
            }
          }
        }
        return zx
      }
      columnTops(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        (0, Ex.c)(((xx, px, gx) => {
          var Zx;
          return null !== (Zx = this.chunks.get((0, jx.b)(xx, px, gx))) && void 0 !== Zx ? Zx : null
        }), pp, xx, px, gx, Zx, Px, Ux, bx, Fx, fx)
      }
      dataCleared(xx, px, gx) {
        var Zx;
        const Px = Math.floor(xx),
          Ux = Math.floor(px),
          bx = Math.floor(gx);
        return !0 === (null === (Zx = this.chunkAt(Px, Ux, bx)) || void 0 === Zx ? void 0 : Zx.dataCleared(kp(Px, Ux, bx)))
      }
      isWalkThrough(xx) {
        if (!Number.isInteger(xx) || xx < 0 || xx > 65535) return !1;
        const px = this.walkWords(),
          gx = xx >>> 5;
        return gx < px.length && 1 === (px[gx] >>> (31 & xx) & 1)
      }
      walkWords() {
        const xx = this.memory().buffer;
        var px;
        xx !== this.walkBuffer && (this.walkBuffer = xx, this.walk = null !== (px = (0, wx.n)(Uint32Array, xx, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== px ? px : zp);
        return this.walk
      }
      chunkAt(xx, px, gx) {
        if ((0 | xx) !== xx || (0 | px) !== px || (0 | gx) !== gx) return;
        const Zx = (0, jx.b)(xx >> Ax, px >> Ax, gx >> Ax);
        return Zx !== this.lastKey && (this.lastKey = Zx, this.lastChunk = this.chunks.get(Zx)), this.lastChunk
      }
    }
    var ap = gx(42167),
      wp = gx(41422),
      Np = gx(41842),
      lp = gx(39840),
      Ip = gx(40229),
      cp = gx(36876),
      vp = gx(42847),
      dp = gx(42853),
      Yp = gx(39836),
      qp = gx(909);
    const hp = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      np = [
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
      op = np.map((xx => {
        let [px] = xx;
        return px
      })),
      Lp = Uint8Array.from(np, (xx => {
        let [, px] = xx;
        return px
      })),
      Tp = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      Cp = 8,
      Hp = [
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
    var Bp = gx(39788),
      ep = gx(39815),
      Xp = gx(4468),
      yp = gx(39833),
      Dp = gx(42701),
      Jp = gx(39806),
      Qp = gx(943);
    class Kp {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qp.e;
        this.sound = xx, this.onError = px, this.idle = gx, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = xx => {
          this.cancelIdle = null;
          try {
            if (xx.timeRemaining() >= 1) {
              let xx = this.queue.shift();
              for (; void 0 !== xx && !this.load(xx);) xx = this.queue.shift()
            }
          } catch (px) {
            this.onError(px)
          } finally {
            this.schedule()
          }
        }
      }
      preload(xx) {
        const px = [...xx].sort(((xx, px) => xx - px));
        for (const gx of px) this.asked.has(gx) || (this.asked.add(gx), this.queue.push(gx));
        this.schedule()
      }
      cancel() {
        var xx;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (xx = this.cancelIdle) || void 0 === xx || xx.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(xx) {
        const px = this.sound(xx, !1),
          gx = this.sound(xx, !0),
          [Zx, Px] = "unloaded" === px.state() && "unloaded" !== gx.state() ? [gx, px] : [px, gx],
          Ux = this.gen,
          bx = () => {
            try {
              Ux === this.gen && "unloaded" === Px.state() && Px.load()
            } catch (xx) {
              this.onError(xx)
            }
          },
          Fx = Zx.state();
        return "unloaded" === Fx ? (Zx.once("load", bx), Zx.load(), !0) : "unloaded" === Px.state() && ("loading" === Fx ? (Zx.once("load", bx), !1) : (Px.load(), !0))
      }
    }
    var Wp = gx(44820);

    function tp(xx) {
      var px;
      const gx = function(xx) {
        let px = 0,
          gx = op.length;
        for (; px < gx;) {
          const Zx = px + gx >>> 1;
          op[Zx] < xx ? px = Zx + 1 : gx = Zx
        }
        return px
      }(xx);
      if ("" === xx || null === (px = op[gx]) || void 0 === px || !px.startsWith(xx)) return null;
      if (op[gx] === xx) return [gx, 1];
      let Zx = gx + 1;
      for (; Zx < op.length && op[Zx].startsWith(xx);) Zx++;
      return [gx, Zx - gx]
    }

    function Op(xx) {
      let [px, gx] = xx, Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === gx ? px : px + Math.floor(Zx() * gx)
    }

    function Vp(xx) {
      for (const px of Hp)
        if (px[0] <= xx && xx < px[0] + px[1]) return px;
      return null
    }

    function Mp(xx) {
      const px = [];
      for (const gx of xx) {
        const xx = tp(gx);
        if (null !== xx)
          for (let gx = xx[0]; gx < xx[0] + xx[1]; gx++) px.push(gx)
      }
      return px
    }

    function Gp(xx) {
      const px = [];
      for (let gx = 0; gx < Lp.length; gx++) Lp[gx] === xx && px.push(gx);
      return px
    }
    const Sp = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      ip = qp.f.hc * qp.f.playerEyeToHeightRatio,
      rp = [0, 0, -1, 0, 1, 0],
      mp = hp.indexOf("note");

    function Ep(xx) {
      return xx >= 0 ? Math.min(1, xx) : 0
    }
    class jp {
      constructor(xx, px, gx, Zx, Px) {
        this.group = xx, this.loudness = px, this.startMs = gx, this.howl = Zx, this.host = Px, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const xx = this.host.alive(this.id);
        return xx ? 1e3 * this.howl.duration(this.id) / xx.rate : 0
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
    class Rp {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = xx, this.listener = px, this.now = gx, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Jp.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: xx => this.aliveVoice(xx),
          started: xx => this.started.has(xx),
          drop: xx => {
            var px;
            null === (px = this.live.get(xx)) || void 0 === px || px.howl.stop(xx), this.forget(xx)
          }
        }, this.handlers = {
          playSound: (xx, px, gx, Zx, Px, Ux, bx, Fx, fx) => {
            if (Zx >= op.length) return;
            const zx = 0 !== (Px & Nx.Jd.Loop);
            (0, Xp.k)("audio") && op[Zx].startsWith("water") && (0, Xp.i)("audio", `water: play ${op[Zx]} volume ${bx.toFixed(2)}${zx?" loop":""}${Px&Nx.Jd.TwoD?"":" spatial (not the local player's)"}`), Px & Nx.Jd.TwoD ? this.start(Zx, !1, bx, Ux, Fx, zx, Vp(Zx)) : this.startSpatial(Zx, bx, Ux, Fx, zx, xx, px, gx, fx, this.earDistSq(xx, px, gx), Vp(Zx))
          },
          soundPos: (xx, px, gx, Zx) => {
            const Px = this.core.get(Zx);
            var Ux;
            void 0 !== Px && (null === (Ux = this.live.get(Px)) || void 0 === Ux || Ux.howl.pos(gx, px, xx, Px))
          },
          soundSet: (xx, px, gx, Zx) => {
            const Px = this.core.get(xx),
              Ux = void 0 === Px ? void 0 : this.live.get(Px);
            void 0 !== Px && Ux && (this.setRel(Px, px), Ux.rate = gx, Ux.howl.rate(gx, Px), Ux.spatial && Ux.howl.pannerAttr({
              refDistance: Zx
            }, Px))
          },
          soundFade: (xx, px, gx, Zx) => {
            const Px = this.core.get(xx);
            void 0 !== Px && this.fade(Px, px, gx, 0 !== (Zx & Nx.Fd.StopAfter))
          },
          soundStop: xx => {
            const px = this.core.get(xx);
            var gx;
            void 0 !== px && (null === (gx = this.live.get(px)) || void 0 === gx || gx.howl.stop(px), this.forget(px))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new Kp(((xx, px) => this.howl(xx, px)), (xx => {
          this.errors++, console.error("Audio preload failed", xx)
        }), Zx)
      }
      preload(xx) {
        this.loader.preload(xx)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let xx = 0; xx < op.length; xx++) {
          if (ep.d.has(hp[Lp[xx]])) continue;
          const px = [];
          for (const gx of [!1, !0]) {
            const Zx = Ap(xx, gx),
              Px = this.howls.get(Zx);
            void 0 !== Px && "loading" !== Px.state() && px.push({
              key: Zx,
              howl: Px
            })
          }
          if (px.some((xx => {
              let {
                howl: px
              } = xx;
              return "loaded" === px.state()
            })))
            for (const {
                key: xx,
                howl: gx
              }
              of px) this.howls.delete(xx), "loaded" === gx.state() ? (0, Bp.e)(gx) : gx.unload()
        }
      }
      onAudioEvent(xx, px, gx, Zx) {
        if (xx < Nx.p.PlaySound || xx > Nx.p.SoundReset) return !1;
        try {
          return (0, Nx.Pd)(xx, px, gx, Zx, this.handlers)
        } catch (Px) {
          return this.errors++, console.error("Audio event failed", Px), !0
        }
      }
      applyListener(xx) {
        const px = 0 !== Nx.v.underwater(xx, 0);
        px !== this.underwater && (this.underwater = px, this.listener.muffle(px));
        const gx = 0 !== Nx.v.waterNear(xx, 0);
        if (gx !== this.waterNear && (this.waterNear = gx, gx)) try {
          for (const xx of Mp(Dp.b)) {
            const px = this.howl(xx, !1);
            "unloaded" === px.state() && px.load()
          }
        } catch (Ux) {
          this.errors++, console.error("Audio preload failed", Ux)
        }
        const Zx = this.nextPose;
        for (let bx = 0; bx < 3; bx++) Zx[2 - bx] = Nx.v.listener(xx, 0, bx), Zx[5 - bx] = Nx.v.forward(xx, 0, bx), Zx[8 - bx] = Nx.v.up(xx, 0, bx);
        0 === Zx[3] && 0 === Zx[4] && 0 === Zx[5] && Zx.set(this.posed ? this.pose.subarray(3) : rp, 3);
        for (let bx = 0; bx < 9; bx++)
          if (!Number.isFinite(Zx[bx])) return;
        const Px = this.pose;
        if (this.posed) {
          let xx = !0;
          for (let px = 0; px < 9 && xx; px++) xx = Zx[px] === Px[px];
          if (xx) return
        }
        this.listener.apply(Zx) && (Px.set(Zx), this.posed = !0)
      }
      playGame(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = tp(xx);
        if (null === Fx) return Wp.c;
        const fx = Op(Fx),
          zx = Fx[1] > 1 ? Fx : null;
        if (!gx) {
          const {
            howl: xx,
            id: gx
          } = this.start(fx, !1, px, 0, 1, bx, zx);
          return this.gameSound(xx, gx, !1)
        }
        const kx = gx[0],
          sx = gx[1] + ip,
          ax = gx[2];
        if (!Number.isFinite(kx) || !Number.isFinite(sx) || !Number.isFinite(ax)) return Wp.c;
        let wx;
        if (Zx) {
          const xx = kx - Zx[0],
            px = sx - Zx[1],
            gx = ax - Zx[2];
          if (wx = xx * xx + px * px + gx * gx, wx > Px * Px) return Wp.c
        } else wx = this.earDistSq(kx, sx, ax);
        const Nx = this.startSpatial(fx, px, 0, 1, bx, kx, sx, ax, Ux, wx, zx);
        return Nx ? this.gameSound(Nx.howl, Nx.id, !0) : Wp.c
      }
      setMaster(xx, px) {
        this.level = Ep(xx);
        const gx = px ? this.level : 0;
        if (gx !== this.master) {
          this.master = gx;
          for (const [xx, px] of this.live) px.fadeMs = 0, px.gain = px.rel * this.master, px.howl.volume(px.gain, xx)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const px of [...this.core.values()]) {
          var xx;
          null === (xx = this.live.get(px)) || void 0 === xx || xx.howl.stop(px)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [xx, px] of [...this.live]) px.howl.stop(xx), this.forget(xx);
        this.core.clear()
      }
      gameSound(xx, px, gx) {
        const Zx = {
          stop: () => (this.live.has(px) && xx.stop(px), Zx),
          fade: (xx, gx, Px) => {
            var Ux, bx;
            const Fx = this.level > 0 ? gx / this.level : gx > 0 && null !== (Ux = null === (bx = this.live.get(px)) || void 0 === bx ? void 0 : bx.rel) && void 0 !== Ux ? Ux : 0;
            return this.fade(px, Fx, Px, !1), Zx
          },
          rate: gx => {
            const Px = this.live.get(px);
            return Px && (Px.rate = function(xx) {
              return xx > 0 && xx < 1 / 0 ? xx : 1
            }(gx), xx.rate(Px.rate, px)), Zx
          },
          getVolume: () => {
            var xx, gx;
            return (null !== (xx = null === (gx = this.live.get(px)) || void 0 === gx ? void 0 : gx.rel) && void 0 !== xx ? xx : 0) * this.level
          },
          getRelativeVolume: () => {
            var xx, gx;
            return null !== (xx = null === (gx = this.live.get(px)) || void 0 === gx ? void 0 : gx.rel) && void 0 !== xx ? xx : 0
          },
          setRelativeVolume: xx => (this.setRel(px, xx), Zx),
          setPannerAttr: Px => {
            if (gx && this.live.has(px)) {
              const gx = {
                ...Sp,
                refDistance: lp.h
              };
              for (const [xx, px] of Object.entries(Px)) "number" !== typeof px && "string" !== typeof px || (gx[xx] = px);
              xx.pannerAttr({
                coneOuterAngle: gx.coneOuterAngle
              }, px), xx.pannerAttr(gx, px)
            }
            return Zx
          },
          setPosition: Px => (gx && this.live.has(px) && Number.isFinite(Px[0] + Px[1] + Px[2]) && xx.pos(Px[2], Px[1], Px[0], px), Zx),
          setMuffle: gx => (this.live.has(px) && this.listener.muffleSound(xx, px, gx), Zx)
        };
        return Zx
      }
      startSpatial(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
        const sx = this.howl(xx, !0);
        let ax = null;
        if (!Px) {
          if (this.failed.has(sx)) return null;
          const gx = Lp[xx] === mp ? null : (0, Jp.h)(op[xx]),
            Zx = (0, Jp.d)(Ep(px), Math.sqrt(zx), fx);
          if (ax = new jp(gx, Zx, this.now(), sx, this.voiceHost), !this.voices.admit(ax)) return null
        }
        this.loadOnFirstPlay(sx, kx, !0);
        const wx = function(xx, px, gx, Zx, Px) {
          if ("loaded" !== xx.state() || 0 !== xx._queue.length || !Number.isFinite(px + gx + Zx)) return Px();
          xx._pos = [Zx, gx, px];
          try {
            return Px()
          } finally {
            xx._pos = null
          }
        }(sx, Ux, bx, Fx, (() => this.start(xx, !0, px, gx, Zx, Px, kx)));
        return ax && (ax.id = wx.id, ax.direct = "loaded" === sx.state() && !sx._playLock), sx.pannerAttr({
          coneOuterAngle: 360
        }, wx.id), sx.pannerAttr({
          ...Sp,
          refDistance: fx
        }, wx.id), sx.pos(Fx, bx, Ux, wx.id), !Px && this.posed && (0, yp.h)() && (0, yp.f)(hp[Lp[xx]], op[xx], Ux - this.pose[2], Fx - this.pose[0]), wx
      }
      aliveVoice(xx) {
        const px = this.live.get(xx);
        if (!px) return;
        const gx = px.howl._soundById(xx);
        if (gx && !gx._ended) return px;
        this.forget(xx)
      }
      earDistSq(xx, px, gx) {
        if (!this.posed) return 0;
        const Zx = xx - this.pose[2],
          Px = px - this.pose[1],
          Ux = gx - this.pose[0];
        return Zx * Zx + Px * Px + Ux * Ux
      }
      start(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = Ep(gx),
          fx = this.howl(xx, px);
        this.loadOnFirstPlay(fx, bx, px);
        const zx = fx.play(Bp.c),
          kx = Fx * this.master;
        return fx.volume(kx, zx), this.live.set(zx, {
          howl: fx,
          rel: Fx,
          gain: kx,
          fadeFrom: kx,
          fadeAt: 0,
          fadeMs: 0,
          rate: Px,
          handle: Zx,
          spatial: px,
          stopTimer: void 0
        }), 0 !== Zx && this.core.set(Zx, zx), 1 !== Px && fx.rate(Px, zx), Ux && fx.loop(!0, zx), {
          howl: fx,
          id: zx
        }
      }
      loadOnFirstPlay(xx, px, gx) {
        "unloaded" === xx.state() && (xx.load(), null !== px && this.loadPick(px, gx))
      }
      loadPick(xx, px) {
        let [gx, Zx] = xx;
        for (let Ux = gx; Ux < gx + Zx; Ux++) {
          var Px;
          const xx = this.howl(Ux, px);
          "unloaded" === xx.state() && "loading" !== (null === (Px = this.howls.get(Ap(Ux, !px))) || void 0 === Px ? void 0 : Px.state()) && xx.load()
        }
      }
      howl(xx, px) {
        const gx = Ap(xx, px);
        let Zx = this.howls.get(gx);
        if (!Zx) {
          const Px = this.createHowl(op[xx], px);
          Px.on("end", (xx => {
            Px.loop(xx) || this.forget(xx)
          })), Px.on("stop", (xx => {
            this.forget(xx)
          })), Px.on("play", (xx => {
            this.live.has(xx) && this.started.add(xx)
          })), Px.on("loaderror", (xx => {
            if ("loaded" !== Px.state()) {
              this.failed.add(Px);
              for (const [xx, px] of this.live) px.howl === Px && this.forget(xx)
            } else "number" === typeof xx && this.forget(xx)
          })), this.howls.set(gx, Px), Zx = Px
        }
        return Zx
      }
      setRel(xx, px) {
        const gx = this.live.get(xx);
        gx && (xg(gx), gx.fadeMs = 0, gx.rel = Ep(px), gx.gain = gx.rel * this.master, gx.howl.volume(gx.gain, xx))
      }
      fade(xx, px, gx, Zx) {
        const Px = this.live.get(xx);
        if (!Px) return;
        xg(Px);
        const {
          howl: Ux
        } = Px, bx = this.gainNow(Px);
        Px.rel = Ep(px), Px.gain = Px.rel * this.master;
        const Fx = gx > 0 ? Math.min(gx, 65535) : 0,
          fx = "loaded" !== Ux.state() || Ux._playLock,
          zx = 0 === Fx || bx === Px.gain || fx && Ux._queue.some((xx => "fade" === xx.event));
        Px.fadeMs = zx ? 0 : Fx, zx ? Ux.volume(Px.gain, xx) : (Px.fadeFrom = bx, Px.fadeAt = this.now(), Ux.fade(bx, Px.gain, Fx, xx)), Zx && (zx ? Ux.stop(xx) : Px.stopTimer = setTimeout((() => {
          Px.stopTimer = void 0, Ux.stop(xx)
        }), Fx))
      }
      gainNow(xx) {
        if (xx.fadeMs > 0) {
          const px = (this.now() - xx.fadeAt) / xx.fadeMs;
          if (px < 1) return xx.fadeFrom + (xx.gain - xx.fadeFrom) * Math.max(0, px);
          xx.fadeMs = 0
        }
        return xx.gain
      }
      forget(xx) {
        this.started.delete(xx);
        const px = this.live.get(xx);
        px && (xg(px), this.live.delete(xx), 0 !== px.handle && this.core.get(px.handle) === xx && this.core.delete(px.handle))
      }
    }

    function Ap(xx, px) {
      return 2 * xx + (px ? 1 : 0)
    }

    function xg(xx) {
      void 0 !== xx.stopTimer && (clearTimeout(xx.stopTimer), xx.stopTimer = void 0)
    }
    var pg = gx(44682),
      gg = gx(42862);
    class Zg {
      constructor(xx, px, gx, Zx) {
        this.key = xx, this.model = px, this.host = Zx, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.tV = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.DN = !1, this.capacity = Math.max(1, Math.ceil(gx)), this.records = new Float32Array(this.capacity * ap.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Nx.dc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(Zx.cmd())
      }
      setOrigin(xx, px, gx) {
        this.origin[0] = xx, this.origin[1] = px, this.origin[2] = gx
      }
      markDirty(xx) {
        !this.DN && xx >= 0 && xx < this.capacity && xx < Nx.dc.Max && this.AN(xx, xx + 1)
      }
      commit(xx) {
        if (this.DN) return;
        (xx = Math.min(Math.max(Math.floor(xx), 0), this.capacity, Nx.dc.Max)) > this.count && this.AN(this.count, xx), this.count = xx;
        const {
          origin: px,
          sentOrigin: gx,
          dirtyList: Zx
        } = this, Px = this.tV !== xx, Ux = gx[0] !== px[0] || gx[1] !== px[1] || gx[2] !== px[2];
        if (0 === Zx.length && !Px && !Ux) return;
        const bx = this.host.cmd();
        if (!bx || !this.make(bx)) return;
        const Fx = Zx.length,
          {
            records: fx,
            tailView: zx
          } = this;
        for (let kx = 0; kx < Fx; kx++) {
          const xx = Zx[kx],
            px = xx * ap.b,
            gx = kx * Nx.dc.Bytes,
            Px = 0 !== fx[px + ap.c] ? Nx.dc.Hidden : 0;
          zx.setUint32(gx, (xx | Px) >>> 0, !0), zx.setFloat32(gx + 4, fx[px], !0), zx.setFloat32(gx + 8, fx[px + 1], !0), zx.setFloat32(gx + 12, fx[px + 2], !0)
        }
        if ((0, Nx.Be)(bx, 0, this.key, xx, px, Fx, this.tailOf(Fx))) {
          for (let xx = 0; xx < Fx; xx++) this.isDirty[Zx[xx]] = 0;
          Zx.length = 0, this.tV = xx, gx[0] = px[0], gx[1] = px[1], gx[2] = px[2]
        }
      }
      grow(xx) {
        (xx = Math.ceil(xx)) <= this.capacity || this.DN || (this.records = (0, gg.d)(this.records, new Float32Array(xx * ap.b)), this.isDirty = (0, gg.d)(this.isDirty, new Uint8Array(xx)), this.tail = new Uint8Array(xx * Nx.dc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = xx)
      }
      dispose() {
        this.DN || (this.DN = !0, this.host.DN(this, this.made ? this.key : null))
      }
      make(xx) {
        if (!this.made && xx) {
          const {
            item: px,
            scale: gx,
            yaw: Zx
          } = this.model;
          this.made = (0, Nx.Ge)(xx, 0, this.key, px, gx, Zx)
        }
        return this.made
      }
      tailOf(xx) {
        const px = xx * Nx.dc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === px || (this.tailCut = this.tail.subarray(0, px)), this.tailCut
      }
      AN(xx, px) {
        const {
          dirtyList: gx,
          isDirty: Zx
        } = this;
        for (let Px = xx; Px < px; Px++) 0 === Zx[Px] && (Zx[Px] = 1, gx.push(Px))
      }
    }
    var Pg = gx(748),
      Ug = gx(45948);
    const bg = new TextEncoder,
      Fg = new Uint8Array(0),
      fg = [0, 0, 0];
    class zg {
      constructor(xx, px) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: xx,
          serverId: px,
          owes: xx => {
            this.owing.add(xx)
          },
          settled: (xx, px) => {
            this.owing.delete(xx), px && this.live.delete(xx)
          }
        }
      }
      create(xx, px) {
        return gx = xx, Pg.m.includes(gx) ? this.add({
          lifeform: kx.h.indexOf(xx)
        }, px) : null;
        var gx
      }
      createCosmetic(xx, px) {
        const gx = Ug.COSMETIC_MODEL_KEYS.get(xx);
        return void 0 === gx ? null : this.add({
          attachment: gx
        }, px)
      }
      add(xx, px) {
        const gx = new kg(++this.keys, xx, px, this.host);
        return this.live.add(gx), gx
      }
      disposeAll() {
        for (const xx of [...this.live]) xx.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const xx = this.host.cmd();
        for (const px of this.owing)
          if (!px.sync(xx)) return
      }
    }
    class kg {
      constructor(xx, px, gx, Zx) {
        this.key = xx, this.source = px, this.scale = gx, this.host = Zx, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Fg, this.perch = null, this.owed = 1, this.DN = !1, this.sync()
      }
      setPose(xx, px) {
        this.DN || (this.feet[0] = xx[0], this.feet[1] = xx[1], this.feet[2] = xx[2], this.yaw = px, this.owed |= 2, this.sync())
      }
      setVisible(xx) {
        this.DN || xx === this.visible || (this.visible = xx, this.owed |= 4, this.sync())
      }
      setClip(xx) {
        this.DN || xx === this.clip || (this.clip = xx, this.clipBytes = null === xx ? Fg : bg.encode(xx), this.owed |= 16, this.sync())
      }
      setPerch(xx) {
        this.DN || (this.perch = xx, this.owed |= 32, this.sync())
      }
      dispose() {
        this.DN || (this.DN = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(xx) ? (this.host.settled(this, this.DN), !0) : (this.host.owes(this), !1)
      }
      write(xx) {
        if (!xx) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Nx.Pe)(xx, 0, this.key, this.source.lifeform, this.scale) : (0, Nx.de)(xx, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: px,
          perch: gx
        } = this, Zx = (2 & px ? Nx.yc.Pose : 0) | (4 & px ? Nx.yc.Visible : 0) | (16 & px ? Nx.yc.Clip : 0) | (32 & px ? Nx.yc.Perch : 0);
        if (0 !== Zx) {
          var Px, Ux;
          if (!(0, Nx.Le)(xx, 0, this.key, Zx, this.visible ? 1 : 0, gx ? 1 : 0, this.feet, this.yaw, gx ? this.host.serverId(gx.FP) : 0, null !== (Px = null === gx || void 0 === gx ? void 0 : gx.offset) && void 0 !== Px ? Px : fg, null !== (Ux = null === gx || void 0 === gx ? void 0 : gx.yaw) && void 0 !== Ux ? Ux : 0, 16 & px ? this.clipBytes : Fg)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, Nx.He)(xx, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var sg = gx(44929);

    function ag(xx, px, gx, Zx) {
      return (0, sg.d)(), (0, Nx.vf)(xx, px, gx, Zx)
    }
    var wg = gx(44678),
      Ng = gx(44940);
    const lg = [0, 0, 0],
      Ig = [0, 0, 0],
      cg = [0, 0, 0],
      vg = [0, 0, 0],
      dg = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      Yg = [0, 0, 0],
      qg = [0, 0],
      hg = [1, 1, 1],
      ng = 1 / 3;
    const og = wp.i;

    function Lg(xx) {
      const px = wp.e[xx],
        gx = px && wp.i[px.mainMultiblock];
      return gx && {
        main: gx,
        x: px.compX,
        y: px.compY,
        z: px.compZ
      }
    }

    function Tg(xx) {
      if (null === xx || void 0 === xx) return Nx.Dc;
      const px = +xx;
      return Number.isInteger(px) && px >= -2147483648 && px <= 2147483647 && String(px) === String(xx) ? px : Nx.Dc
    }

    function Cg(xx, px, gx) {
      return (0, Nx.Ef)(xx, 0, px, null !== gx && void 0 !== gx ? gx : Number.NaN)
    }
    class Hg {
      constructor(xx) {
        this.deps = xx, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new zg((() => this.deps.cmd()), Tg), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new vp.c((xx => {
          const px = this.deps.sendCmd();
          null !== px && ag(px, 0, wg.e.GameCodeMessage, (0, Ox.f)((0, wg.x)(xx)))
        }), (() => this.deps.connectionSuspended()), vp.f), this.poolHost = {
          cmd: () => this.deps.cmd(),
          DN: (xx, px) => {
            this.livePools.delete(xx), null !== px && (this.owedFrees.push(px), this.flushOwed())
          }
        }, this.api = xx.api, this.live = xx.live, this.chunks = xx.chunks, this.items = xx.items, this.tables = xx.tables
      }
      isLocal(xx) {
        return null !== xx && void 0 !== xx && +xx === this.api.localId
      }
      assertLocal(xx, px) {
        if (!this.isLocal(xx)) throw new Error(`Attempted to ${px} for a player that is not the local player`)
      }
      Qq(xx) {
        const px = this.api.Qq(xx);
        if (!px) throw new Error(`Entity ${xx} has no replicated position`);
        return px
      }
      checkValid(xx) {
        return !!this.deps.isSessionLive() && (null === xx || void 0 === xx || this.api.checkValid(xx))
      }
      isAlive(xx) {
        return !1 !== this.api.isAlive(xx)
      }
      getItemStat(xx, px, gx) {
        return this.isLocal(xx) || null !== xx && "Player" === this.api.getEntityType(xx) ? this.tables.getItemStat(px, gx) : this.tables.getDefaultItemStat(px, gx)
      }
      getClientOption(xx, px) {
        return this.assertLocal(xx, "get a client option"), this.tables.getClientOption(px)
      }
      openShop(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(xx, "open shop"), bx.m.Ak("showShopFromServer", {
          toggle: px,
          SU: gx
        }, !0)
      }
      sendMessage(xx, px, gx) {
        this.assertLocal(xx, "send a message");
        const Zx = "string" === typeof px ? [{
          str: px,
          style: gx
        }] : px;
        bx.m.Ak("chat", {
          content: Zx
        }, !0)
      }
      getEntityType(xx) {
        return this.api.getEntityType(xx)
      }
      getEntityName(xx) {
        const px = Tg(xx);
        return px === Nx.Dc ? void 0 : (0, pg.g)(this.api, px)
      }
      hasEffect(xx, px) {
        const gx = Tg(xx);
        return gx !== Nx.Dc && (0, pg.d)(this.api, gx, px)
      }
      getMetaInfo(xx) {
        return this.tables.getMetaInfo(xx)
      }
      getPlayerDbId(xx) {
        return this.assertLocal(xx, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(xx, px, gx) {
        if (!this.chunks.dataCleared(xx, px, gx)) return (0, pg.c)(this.api, xx, px, gx)
      }
      Zc(xx, px, gx, Zx) {
        this.setBlockId(xx, px, gx, this.tables.getItemId(Zx))
      }
      setOtherEntitySetting(xx, px, gx, Zx) {
        if (!this.isLocal(xx)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Nx.Qc, gx)) throw new Error(`Unknown other-entity setting ${gx}`);
        const Px = Nx.Qc[gx],
          Ux = Tg(px);
        if (Ux === Nx.Dc || !this.deps.beforeWrite()) return;
        const bx = (0, Ox.f)(Zx);
        if (bx.length > 16384) throw new Error(`The other-entity setting ${gx}'s value is over 16384 bytes`);
        const Fx = this.api.memoryView(Uint8Array, this.api.scratch(), bx.length, "set_other_entity_setting's value");
        Fx && (Fx.set(bx), this.api.queries.setOtherEntitySetting(Ux, Px, bx.length))
      }
      getPositionView(xx) {
        return this.live.position(+xx)
      }
      readDrawnPosition(xx, px) {
        return this.api.readDrawnPosition(Tg(xx), px)
      }
      getDrawnHeading(xx) {
        const px = this.drawnEntity(xx);
        if (!px) return null;
        if (1 === Nx.jb.headingIsDrawn(px, 0)) return Nx.jb.heading(px, 0);
        const gx = this.api.apiView;
        return this.isLocal(xx) && 0 === (Nx.s.playerFlags(gx, 0) & Nx.kd.FreeCam) ? Nx.s.heading(gx, 0) : null
      }
      getDrawnEyeHeight(xx) {
        const px = this.drawnEntity(xx),
          gx = px ? Nx.jb.eyeHeight(px, 0) : 0;
        return gx > 0 ? gx : null
      }
      isArmourPartWorn(xx, px) {
        const gx = this.drawnEntity(xx);
        return null !== gx && 0 !== (Nx.jb.armourWorn(gx, 0) & 1 << kx.d.indexOf(px))
      }
      drawnEntity(xx) {
        const px = Tg(xx);
        return px === Nx.Dc || this.api.queries.directorEntity(px) < Nx.jb.BYTES ? null : this.api.scratchData(Nx.jb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(xx) {
        const px = Tg(xx);
        return px !== Nx.Dc && 1 === this.api.queries.entityDrawn(px)
      }
      getPlayerIds() {
        return Ng.h.ids()
      }
      getPlayerCosmetics(xx) {
        var px;
        return null !== (px = (0, Ng.i)(xx)) && void 0 !== px ? px : null
      }
      getLocalPlayerMovement() {
        const xx = Nx.s.playerFlags(this.api.apiView, 0);
        return 0 === (xx & Nx.kd.Replay) && this.api.readDrawnPosition(this.api.localId, cg) ? {
          onGround: 0 !== (xx & Nx.kd.OnGround),
          jumpHeld: 0 !== (xx & Nx.kd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, Np.A)(this.deps.localPhysicsType())
      }
      GPx(xx) {
        return this.isLocal(xx) ? this.items.vk() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var xx, px;
        return "Gun" === (null === (xx = this.aliveHeld()) || void 0 === xx || null === (px = xx.typeObj) || void 0 === px ? void 0 : px.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.vk()
      }
      isCrosshairShown() {
        var xx, px;
        const gx = (0, Ip.d)(Zx.e.get("crosshairGameView"), Zx.e.get("crosshairShownOverride"));
        if (null !== gx) return gx;
        const Px = null === (xx = this.aliveHeld()) || void 0 === xx ? void 0 : xx.typeObj,
          Ux = "Gun" === (null === Px || void 0 === Px ? void 0 : Px.type),
          bx = Ux || !0 === (null === Px || void 0 === Px ? void 0 : Px.showsAimingUi),
          Fx = 0 === (Nx.s.playerFlags(this.api.apiView, 0) & Nx.kd.ZoomFirstPerson),
          fx = null !== (px = this.tables.getClientOption("gunshotOrigin")) && void 0 !== px ? px : null;
        return (0, Ip.h)({
          gun: Ux,
          aimable: bx
        }, Fx, (0, cp.d)(), fx)
      }
      setCrosshairShown(xx) {
        Zx.e.set({
          crosshairShownOverride: xx
        })
      }
      getInventoryFreeSlotCount(xx) {
        return this.isLocal(xx) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(xx) {
        return this.isLocal(xx) ? this.items.selectedSlot : null
      }
      getItemSlot(xx, px) {
        return this.isLocal(xx) ? this.items.slot(px) : null
      }
      swapInventorySlots(xx, px) {
        return this.items.swap(xx, px)
      }
      isPlayerCrouching(xx) {
        if (this.isLocal(xx)) return 0 !== (Nx.s.playerFlags(this.api.apiView, 0) & Nx.kd.Crouching);
        const px = Tg(xx);
        return px !== Nx.Dc && 1 === this.api.queries.entityCrouching(px)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Nx.s.playerFlags(this.api.apiView, 0) & Nx.kd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.nZx()
      }
      getActionRay() {
        const xx = this.api.apiView;
        for (let px = 0; px < 3; px++) dg.origin[px] = Nx.s.tZx(xx, 0, px), dg.direction[px] = Nx.s.actionDir(xx, 0, px);
        return dg
      }
      canModifyBlockAt(xx, px, gx) {
        return 1 === this.api.queries.canModify(xx, px, gx)
      }
      isSolidToPlayerBlockId(xx) {
        return this.tables.isSolidBlockId(xx) && !this.chunks.isWalkThrough(xx)
      }
      blockNameToBlockId(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(xx, px)
      }
      blockIdToBlockName(xx) {
        return this.tables.nameOfId(xx)
      }
      sPx(xx, px, gx, Zx, Px) {
        return 1 === this.api.queries.terrainBlocked(Zx, xx, px, gx, Tg(null !== Px && void 0 !== Px ? Px : null))
      }
      getChunkVersion(xx, px, gx) {
        return this.chunks.version(xx, px, gx)
      }
      scanBlocks(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        return this.chunks.scan(xx, px, gx, Zx, Px, Ux, bx, Fx)
      }
      readColumnTops(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        this.chunks.columnTops(xx, px, gx, Zx, Px, Ux, bx, Fx, fx)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(xx, px, gx) {
        return this.chunks.isLoaded(xx, px, gx)
      }
      getBlockId(xx, px, gx) {
        return this.chunks.Fk(xx, px, gx)
      }
      playSound(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(xx)) return null;
        const bx = this.playSoundFrom(px, gx, Px, Ux);
        return 1 === Zx ? bx : bx.rate(Zx)
      }
      preloadSounds(xx) {
        var px, gx;
        null === (px = (gx = this.deps).preloadSounds) || void 0 === px || px.call(gx, xx)
      }
      prepareSoundMuffle(xx) {
        (0, Yp.f)(xx)
      }
      playSoundFrom(xx, px, gx, Zx) {
        var Px, Ux;
        const bx = this.deps.playSound;
        if (!bx) return Wp.c;
        const Fx = null === gx || void 0 === gx ? void 0 : gx.Jx,
          fx = null !== (Px = null === gx || void 0 === gx ? void 0 : gx.maxHearDist) && void 0 !== Px ? Px : lp.d,
          zx = null !== (Ux = null === gx || void 0 === gx ? void 0 : gx.refDistance) && void 0 !== Ux ? Ux : lp.h;
        let kx = null;
        if (Array.isArray(Fx)) lg[0] = Fx[0], lg[1] = Fx[1], lg[2] = Fx[2], kx = lg;
        else if (void 0 !== Fx && null !== Fx) {
          const xx = Tg(Fx);
          if (!this.api.isLocal(xx)) {
            if (!this.api.readPosition(xx, lg)) return Wp.c;
            kx = lg
          }
        }
        return bx(xx, px, kx, kx && this.ear(), fx, zx, Zx)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, Ig)) Ig[1] += ip;
        else {
          const xx = this.api.apiView;
          if (0 === Nx.s.viewProj(xx, 0, 3) && 0 === Nx.s.viewProj(xx, 0, 7) && 0 === Nx.s.viewProj(xx, 0, 11)) return null;
          for (let px = 0; px < 3; px++) Ig[px] = Nx.s.eye(xx, 0, px)
        }
        return Number.isFinite(Ig[0] + Ig[1] + Ig[2]) ? Ig : null
      }
      setBlockId(xx, px, gx, Zx) {
        if (!Number.isInteger(Zx) || Zx < 0 || Zx > 65535) throw new Error(`Invalid block id ${Zx}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(xx, px, gx)) return;
        const Px = Math.floor(xx),
          Ux = Math.floor(px),
          bx = Math.floor(gx),
          Fx = this.predictedCells(Px, Ux, bx, Zx);
        if (1 === this.api.queries.Zc(Px, Ux, bx, Zx)) {
          for (let xx = 0; xx < Fx.length; xx += 5) this.chunks.setOverlay(Fx[xx], Fx[xx + 1], Fx[xx + 2], Fx[xx + 3], 1 === Fx[xx + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(xx, px) {
        return this.deps.particles.create(xx, px)
      }
      playParticleEffect(xx) {
        this.deps.particles.playEffect(xx)
      }
      burstParticlePreset(xx, px, gx) {
        this.deps.particles.burstPreset(xx, px, gx)
      }
      createGameMesh(xx, px, gx) {
        const Zx = ++this.meshKeys,
          Px = this.deps.cmd();
        if (!Px) return Zx;
        const {
          look: Ux,
          colour: bx
        } = function(xx) {
          switch (xx.kind) {
            case void 0:
            case "flatEmissive":
              return xx.onTop ? {
                look: Nx.Ob.FlatOnTop,
                colour: [...xx.rgb, xx.alpha]
              } : xx.opaque ? {
                look: Nx.Ob.FlatOpaque,
                colour: [...xx.rgb, 1]
              } : {
                look: Nx.Ob.Flat,
                colour: [...xx.rgb, xx.alpha]
              };
            case "chevronPath":
              return {
                look: Nx.Ob.Chevrons, colour: [...(0, dp.b)(xx.colour), xx.alpha]
              };
            case "furnaceFire":
              return {
                look: Nx.Ob.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(px), Fx = Math.floor(xx.positions.length / 3), fx = function(xx, px) {
          const gx = Math.floor(xx.positions.length / 3),
            Zx = xx.indices.length,
            Px = gx * (px ? 5 : 3),
            Ux = new Uint8Array(4 * (Px + Zx)),
            bx = new DataView(Ux.buffer);
          for (let zx = 0; zx < 3 * gx; zx++) bx.setFloat32(4 * zx, xx.positions[zx], !0);
          if (px) {
            var Fx;
            const px = null !== (Fx = xx.uvs) && void 0 !== Fx ? Fx : [];
            for (let xx = 0; xx < 2 * gx; xx++) {
              var fx;
              bx.setFloat32(4 * (3 * gx + xx), null !== (fx = px[xx]) && void 0 !== fx ? fx : 0, !0)
            }
          }
          for (let zx = 0; zx < Zx; zx++) bx.setUint32(4 * (Px + zx), xx.indices[zx], !0);
          return Ux
        }(xx, (0, ap.g)(px));
        return (0, Nx.se)(Px, 0, Zx, Ux, bx, gx, Fx, xx.indices.length, fx) && this.liveMeshes.add(Zx), Zx
      }
      setGameMesh(xx, px) {
        var gx;
        const Zx = this.deps.cmd();
        if (!Zx) return;
        let Px = 0;
        px.anchor && (Px |= Nx.Qb.Anchor, Yg[0] = px.anchor[0], Yg[1] = px.anchor[1], Yg[2] = px.anchor[2]), void 0 !== px.visible && (Px |= Nx.Qb.Visible), px.uvOffset && (Px |= Nx.Qb.UvOffset, qg[0] = px.uvOffset[0], qg[1] = px.uvOffset[1]);
        const Ux = null !== (gx = px.visibility) && void 0 !== gx ? gx : 1;
        void 0 !== px.visibility && (Px |= Nx.Qb.Visibility), px.scale && (Px |= Nx.Qb.Scale, hg[0] = px.scale[0], hg[1] = px.scale[1], hg[2] = px.scale[2]), 0 !== Px && (0, Nx.we)(Zx, 0, xx, Px, px.visible ? 1 : 0, Yg, qg, Ux, hg)
      }
      disposeGameMesh(xx) {
        const px = this.deps.cmd();
        px && !(0, Nx.ve)(px, 0, xx) || this.liveMeshes.delete(xx)
      }
      hasPackModel(xx) {
        var px, gx, Zx;
        return null !== (px = null === (gx = (Zx = this.deps).hasPackModel) || void 0 === gx ? void 0 : gx.call(Zx, xx)) && void 0 !== px && px
      }
      disposeGameOutput() {
        const xx = xx => {
          try {
            xx()
          } catch (px) {
            console.error("Error freeing client game output", px)
          }
        };
        for (const px of [...this.liveMeshes]) xx((() => {
          this.disposeGameMesh(px)
        }));
        for (const px of [...this.livePools]) xx((() => {
          px.dispose()
        }));
        xx((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), xx((() => {
          this.setGroundArrowStyle(null)
        })), xx((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), xx((() => {
          this.setCrosshairShown(null)
        })), xx((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), xx((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(xx, px) {
        const gx = this.tables.idOf(xx.item);
        if (void 0 === gx) return null;
        const Zx = new Zg(++this.poolKeys, {
          item: gx,
          scale: xx.scale,
          yaw: xx.yaw
        }, px, this.poolHost);
        return this.livePools.add(Zx), Zx
      }
      createMobModel(xx, px) {
        return this.mobModels.create(xx, px)
      }
      createCosmeticModel(xx, px) {
        return this.mobModels.createCosmetic(xx, px)
      }
      setRouteChevrons(xx) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !xx || 0 === xx.cells.length) return;
        const px = `${xx.colour} ${xx.alpha}`;
        px !== this.routeLook && (this.routeLook = px, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(xx) {
          const [px, gx, Zx] = xx[0].pos, Px = [], Ux = [], bx = [];
          return xx.forEach(((xx, Fx) => {
            let {
              pos: fx,
              way: [zx, kx]
            } = xx;
            const sx = fx[0] - px + .5,
              ax = fx[1] - gx + .04,
              wx = fx[2] - Zx + .5,
              [Nx, lx] = [.35 * -kx, .35 * zx],
              [Ix, cx] = [Fx * ng, (Fx + 1) * ng],
              vx = Px.length / 3;
            Px.push(sx - .5 * zx + Nx, ax, wx - .5 * kx + lx), Px.push(sx - .5 * zx - Nx, ax, wx - .5 * kx - lx), Px.push(sx + .5 * zx + Nx, ax, wx + .5 * kx + lx), Px.push(sx + .5 * zx - Nx, ax, wx + .5 * kx - lx), Ux.push(0, Ix, 1, Ix, 0, cx, 1, cx), bx.push(vx, vx + 1, vx + 2, vx + 1, vx + 3, vx + 2)
          })), {
            positions: Px,
            uvs: Ux,
            indices: bx
          }
        }(xx.cells), {
          kind: "chevronPath",
          colour: xx.colour,
          alpha: xx.alpha
        }, xx.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(xx) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(xx, 250) / 1e3 * 1.2 * ng) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(xx) {
        this.pendingStyle = xx, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const xx = this.owedFrees;
        if (0 === xx.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const px = this.deps.cmd();
        if (!px) return xx.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let gx = 0;
        for (; gx < xx.length && (0, Nx.De)(px, 0, xx[gx]);) gx++;
        xx.splice(0, gx);
        const Zx = this.pendingStyle;
        if (void 0 !== Zx) {
          (Zx ? (0, Nx.Gf)(px, 0, Zx.width, Zx.alpha, 1, Zx.endAtSolidFace ? 1 : 0) : (0, Nx.Gf)(px, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Px = this.pendingFar;
        void 0 !== Px && (0, Nx.Af)(px, 0, null !== Px && void 0 !== Px ? Px : 0, null === Px ? 1 : 0) && (this.pendingFar = void 0);
        const Ux = this.pendingTurn;
        void 0 !== Ux && (0, Nx.Ud)(px, 0, Ux.direction, Ux.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(xx, px) {
        const gx = this.deps.cmd(),
          Zx = Tg(xx);
        gx && Zx !== Nx.Dc && (0, Nx.Mf)(gx, 0, Zx, px)
      }
      setFacingTolerance(xx, px) {
        const gx = this.deps.cmd(),
          Zx = Tg(xx);
        gx && Zx !== Nx.Dc && Cg(gx, Zx, px)
      }
      forEachEntity(xx) {
        const {
          api: px
        } = this;
        for (let gx = 0; gx < px.idStr.length; gx++) {
          const Zx = px.idStr[gx];
          null === Zx || qx(px.kinds[gx]) || xx(Zx)
        }
      }
      getEntityInfo(xx) {
        return this.deps.entityInfo.get(xx)
      }
      isEntityInteractable(xx) {
        const px = Tg(xx);
        return px !== Nx.Dc && 1 === this.api.queries.entityInteractable(px)
      }
      isLocalPlayer(xx) {
        return this.isLocal(xx)
      }
      getLineOwner(xx) {
        var px;
        const gx = null === (px = this.deps.entityInfo.get(xx)) || void 0 === px ? void 0 : px.meshOpts;
        if (!gx) return null;
        try {
          const {
            lineToEId: xx
          } = JSON.parse(gx);
          return null !== xx && void 0 !== xx ? xx : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const xx = this.api.apiView;
        return vg[0] = Nx.s.eye(xx, 0, 0), vg[1] = Nx.s.eye(xx, 0, 1), vg[2] = Nx.s.eye(xx, 0, 2), vg
      }
      getCameraFar() {
        return Nx.s.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(xx) {
        null !== xx && (this.farSet = !0), this.pendingFar = xx, this.flushOwed()
      }
      turnCamera(xx, px) {
        this.writeTurn({
          direction: [xx[0], xx[1], xx[2]],
          ms: px
        })
      }
      writeTurn(xx) {
        const px = this.deps.cmd();
        this.pendingTurn = px && !(0, Nx.Ud)(px, 0, xx.direction, xx.ms) ? xx : void 0
      }
      clearPickupDelay(xx) {
        const px = this.deps.cmd(),
          gx = Tg(xx);
        px && gx !== Nx.Dc && (0, Nx.Yd)(px, 0, gx)
      }
      sendChat(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const gx = this.deps.sendCmd();
        return null !== gx && ag(gx, 0, wg.e.Chat, (0, Ox.f)((0, wg.n)({
          vz: xx,
          dz: px
        })))
      }
      sendMessageToServer(xx, px) {
        this.gameMessages.push(xx, px)
      }
      predictedCells(xx, px, gx, Zx) {
        const Px = this.chunks,
          Ux = [],
          bx = (xx, px, gx, Zx, Px) => {
            Ux.push(xx, px, gx, Zx, this.tables.blockRootId(Px) === this.tables.blockRootId(Zx) ? 0 : 1)
          },
          Fx = Px.Fk(xx, px, gx),
          fx = Lg(Fx);
        if (fx) {
          const [Zx, Ux, zx] = [xx - fx.x, px - fx.y, gx - fx.z], kx = og[Px.Fk(Zx, Ux, zx)], sx = null === kx || void 0 === kx ? void 0 : kx.positions.some((xx => xx.id === Fx && xx.x === fx.x && xx.y === fx.y && xx.z === fx.z));
          for (const xx of (sx && kx ? kx : fx.main).positions) Px.Fk(Zx + xx.x, Ux + xx.y, zx + xx.z) === xx.id && bx(Zx + xx.x, Ux + xx.y, zx + xx.z, 0, xx.id)
        }
        const zx = Lg(Zx);
        if (zx)
          for (const sx of zx.main.positions) {
            const [Zx, Ux, Fx] = [xx + sx.x - zx.x, px + sx.y - zx.y, gx + sx.z - zx.z];
            bx(Zx, Ux, Fx, sx.id, Px.Fk(Zx, Ux, Fx))
          } else bx(xx, px, gx, Zx, Fx);
        const kx = this.tables;
        if ((0 !== kx.attachedTopOf(Fx) || 0 !== kx.attachedTopOf(Zx)) && Px.isLoaded(xx, px + 1, gx)) {
          let fx = Px.Fk(xx, px + 1, gx);
          for (let Zx = 0; Zx < Ux.length; Zx += 5) Ux[Zx] === xx && Ux[Zx + 1] === px + 1 && Ux[Zx + 2] === gx && (fx = Ux[Zx + 3]);
          const zx = this.attachedTopWrite(Fx, Zx, fx);
          void 0 !== zx && bx(xx, px + 1, gx, zx, fx)
        }
        return Ux
      }
      attachedTopWrite(xx, px, gx) {
        const Zx = this.tables,
          Px = Zx.attachedTopOf(xx),
          Ux = Zx.attachedTopOf(px),
          bx = 0 !== Px && 0 !== gx && Zx.blockRootId(gx) === Zx.blockRootId(Px);
        return 0 !== Px && 0 !== Ux && Zx.blockRootId(xx) === Zx.blockRootId(px) ? bx && gx !== Ux ? Ux : void 0 : 0 === Ux || !bx && 0 !== gx ? bx ? 0 : void 0 : Ux
      }
    }
    const Bg = Nx._b + Nx.bc * Nx.fc.BYTES,
      eg = 2147483647,
      Xg = new TextDecoder,
      yg = new TextEncoder,
      Dg = Object.freeze({
        kF: 0,
        sk: null,
        amountAddedToSlot: 0
      }),
      Jg = new Proxy({}, {
        get: () => () => Nx.Oc
      });

    function Qg(xx) {
      return Number.isInteger(xx) && xx >= 0 && xx <= 65535
    }

    function Kg(xx) {
      return Number.isInteger(xx) && xx >= 0 && xx <= 4294967295
    }
    class Wg {
      constructor(xx) {
        this.deps = xx, this.kp = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Nx.bc), this.ids = new Uint16Array(Nx.bc), this.amounts = new Uint16Array(Nx.bc), this.attrRead = new Float64Array(Nx.bc).fill(-1), this.stale = new Uint16Array(Nx.bc), this.staleVersion = new Uint32Array(Nx.bc), this.instances = new Uint32Array(Nx.bc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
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
      slot(xx) {
        var px;
        return Number.isInteger(xx) && xx >= 0 && xx < this.len && 0 !== this.ids[xx] && null !== (px = this.facades[xx]) && void 0 !== px ? px : null
      }
      vk() {
        return this.slot(this.selected)
      }
      playerItems() {
        const xx = [];
        for (let px = 0; px < Math.min(Nx.$c, this.len); px++) xx.push(this.slot(px));
        return xx
      }
      freeSlots() {
        let xx = 0;
        for (let px = 0; px < Math.min(Nx.$c - Nx.h, this.len); px++) 0 === this.ids[px] && xx++;
        return xx
      }
      amountOf(xx) {
        let px = 0;
        for (let Zx = 0; Zx < Math.min(Nx.$c, this.len); Zx++) {
          const Px = this.slot(Zx);
          var gx;
          if ((null === Px || void 0 === Px ? void 0 : Px.name) === xx) px += null !== (gx = Px.amount) && void 0 !== gx ? gx : 1
        }
        return px
      }
      instance(xx) {
        var px;
        return null !== (px = this.instances[xx]) && void 0 !== px ? px : 0
      }
      watch(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      touch() {
        this.version++
      }
      flush(xx) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const gx of [...this.listeners]) try {
            gx()
          } catch (px) {
            xx(px)
          }
        }
      }
      chestOpened(xx, px, gx) {
        this.kp[0] = xx, this.kp[1] = px, this.kp[2] = gx, this.version++
      }
      refresh() {
        const xx = this.deps.api.apiView,
          px = Nx.s.inventoryViewPtr(xx, 0),
          gx = Nx.s.inventoryVersion(xx, 0),
          Zx = Nx.s.selectedSlot(xx, 0);
        Zx !== this.selected && (this.selected = Zx, this.version++);
        const Px = Nx.s.slotIcon(xx, 0);
        if (Px !== this.slotIconId && (this.slotIconId = Px, this.iconChanged = !0), px === this.viewPtr && gx === this.viewVersion) return;
        this.viewPtr = px, this.viewVersion = gx;
        const Ux = this.deps.api.memoryData(px, Bg, 4, "the inventory view"),
          bx = Ux ? Math.min(Ux.getUint32(0, !0), Nx.bc) : 0;
        bx !== this.len && (this.len = bx, this.version++);
        let Fx = 0;
        for (let fx = 0; fx < Nx.bc; fx++) {
          const xx = Nx._b + fx * Nx.fc.BYTES,
            px = null !== Ux && fx < bx ? Nx.fc.item(Ux, xx) : 0;
          if (0 === px || null === Ux) {
            0 !== this.ids[fx] && (this.ids[fx] = 0, this.attrRead[fx] = -1, this.instances[fx]++, this.version++);
            continue
          }
          const gx = Nx.fc.amount(Ux, xx),
            Zx = Nx.fc.attrVersion(Ux, xx);
          px === this.ids[fx] && gx === this.amounts[fx] || this.fill(fx, px, gx), Zx !== this.attrRead[fx] && (this.stale[Fx] = fx, this.staleVersion[Fx] = Zx, Fx++)
        }
        Fx > 0 && this.fetchAttributes(Fx)
      }
      fill(xx, px, gx) {
        const {
          tables: Zx
        } = this.deps, Px = px !== this.ids[xx];
        let Ux = this.facades[xx];
        Ux || (Ux = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[xx] = Ux), Px && (Ux.name = Zx.nameOfId(px), Ux.typeObj = Zx.itemType(px), Ux.attributes = {
          customAttributes: {}
        }, this.attrRead[xx] = -1, this.instances[xx]++), Ux.amount = 0 === gx ? null : gx, this.ids[xx] = px, this.amounts[xx] = gx, this.version++
      }
      fetchAttributes(xx) {
        const {
          api: px,
          onError: gx
        } = this.deps, Zx = px.memoryView(Uint16Array, px.scratch(), xx, "item_attributes_batch's slots");
        if (!Zx) return void this.markRead(xx);
        Zx.set(this.stale.subarray(0, xx));
        const Px = px.queries.itemAttributesBatch(xx),
          Ux = 4294967295 === Px ? null : px.memoryData(px.scratch(), Px, 4, "item_attributes_batch's answer");
        if (!Ux) return void this.markRead(xx);
        const bx = new Uint8Array(Ux.buffer, Ux.byteOffset, Px);
        for (let fx = 0; fx + 8 <= Px;) {
          const xx = Ux.getUint16(fx, !0),
            px = Ux.getUint32(fx + 4, !0),
            Zx = bx.subarray(fx + 8, fx + 8 + px);
          fx += 8 + (0, ax.Ee)(px);
          const Px = this.facades[xx];
          if (Px && 0 !== this.ids[xx] && 0 !== px) {
            try {
              Px.attributes = JSON.parse(Xg.decode(Zx))
            } catch (Fx) {
              gx(Fx)
            }
            this.version++
          }
        }
        this.markRead(xx)
      }
      markRead(xx) {
        for (let px = 0; px < xx; px++) this.attrRead[this.stale[px]] = this.staleVersion[px]
      }
      swap(xx, px) {
        return Qg(xx) && Qg(px) && this.settle(this.queries().invSwap(xx, px))
      }
      move(xx, px, gx) {
        return Qg(xx) && Qg(px) && Kg(gx) && this.settle(this.queries().invMove(xx, px, gx))
      }
      quickMove(xx, px, gx, Zx) {
        var Px, Ux;
        if (!Qg(xx) || !Qg(px) || !Qg(gx) || null !== Zx && !Kg(Zx)) return null;
        const bx = this.queries().invQuickMove(xx, px, gx, null === Zx ? -1 : Math.min(Zx, eg)),
          Fx = bx === Nx.Oc ? Nx.zb : null !== (Px = null === (Ux = this.extras()) || void 0 === Ux ? void 0 : Ux[1]) && void 0 !== Px ? Px : Nx.zb;
        return this.settle(bx), Fx === Nx.zb ? null : Fx
      }
      remove(xx, px, gx) {
        return Qg(xx) && Kg(px) && this.settle(this.queries().invRemove(xx, px, gx ? 1 : 0))
      }
      selectSlot(xx) {
        return Qg(xx) && this.settle(this.queries().selectSlot(xx))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(xx, px, gx) {
        if (!Qg(xx) || !Number.isInteger(px)) return !1;
        const [Zx, Px, Ux] = gx;
        return this.settle(this.queries().invEnchant(xx, px, Math.floor(Zx), Math.floor(Px), Math.floor(Ux)))
      }
      craft(xx, px, gx) {
        let Zx;
        try {
          Zx = this.deps.tables.getItemId(xx)
        } catch {
          return Dg
        }
        if (!Qg(px) || null !== gx && (Number.isNaN(gx) || gx < 0)) return Dg;
        const Px = null === gx || gx > eg ? -1 : Math.floor(gx),
          Ux = this.queries().craft(Zx, px, Px);
        let bx = Dg;
        const Fx = Ux === Nx.Oc ? null : this.extras();
        if (Fx) {
          const [xx, px, gx] = Fx;
          bx = {
            kF: xx,
            sk: px === Nx.zb ? null : px,
            amountAddedToSlot: gx
          }
        }
        return this.settle(Ux), bx
      }
      salvage(xx, px, gx) {
        let Zx;
        try {
          Zx = this.deps.tables.getItemId(px)
        } catch {
          return !1
        }
        return Qg(xx) && Number.isInteger(gx) && this.settle(this.queries().salvage(xx, Zx, Math.max(Math.min(gx, eg), -eg)))
      }
      craftingView(xx, px, gx) {
        var Zx;
        if (this.stopped) return null;
        const {
          api: Px,
          onError: Ux
        } = this.deps, bx = xx ? yg.encode(xx) : null;
        if (null !== bx) {
          if (bx.length > 1024) return Ux(new Error(`The crafting station ${xx}'s name is over 1024 bytes`)), null;
          const px = Px.memoryView(Uint8Array, Px.scratch(), bx.length, "crafting_view's station");
          if (!px) return null;
          px.set(bx)
        }
        const Fx = Qg(px) && Qg(gx),
          fx = Px.queries.craftingView(null !== (Zx = null === bx || void 0 === bx ? void 0 : bx.length) && void 0 !== Zx ? Zx : 0, Fx ? px : 0, Fx ? gx : 0);
        return fx < Nx.gb.BYTES ? (Px.reportCorruption(`crafting_view's answer of ${fx} bytes`), null) : Px.memoryData(Px.scratch(), fx, 1, "crafting_view's answer")
      }
      queries() {
        var xx, px;
        return !1 === (null === (xx = (px = this.deps).beforeOp) || void 0 === xx ? void 0 : xx.call(px)) ? (this.stopped = !0, Jg) : this.deps.api.queries
      }
      extras() {
        const {
          api: xx
        } = this.deps;
        return xx.memoryView(Uint32Array, xx.scratch(), 3, "a sync query's extra words")
      }
      settle(xx) {
        if (xx === Nx.Lc)(0, sg.d)();
        else if (xx !== Nx.Oc) {
          const px = this.deps.cmd();
          px && function(xx, px, gx) {
            return (0, sg.d)(), (0, Nx._f)(xx, px, gx)
          }(px, 0, xx) || this.deps.onError(new Error(`Sync op ${xx}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), xx !== Nx.Oc
      }
    }
    const tg = 1 / .6,
      Og = [0, 1, 0],
      Vg = [0, 0, 0],
      Mg = new Uint8Array(0),
      Gg = 1.2 * qp.f.qc,
      Sg = new TextEncoder,
      ug = [0, 0, 0],
      ig = [0, 0, 0],
      rg = new Map;

    function mg(xx) {
      let px = rg.get(xx);
      return px || (rg.size >= 64 && rg.clear(), px = Sg.encode(`{"emitRate":${xx}}`), rg.set(xx, px)), px
    }

    function Eg(xx) {
      return Number.isFinite(xx) && xx > 0 ? xx : 0
    }

    function jg(xx, px) {
      for (let gx = 0; gx < 3; gx++) {
        const Zx = Math.abs(px[gx]);
        ug[gx] = xx[gx] - Zx, ig[gx] = 2 * Zx
      }
      return Number.isFinite(ug[0] + ug[1] + ug[2] + ig[0] + ig[1] + ig[2])
    }

    function Rg(xx, px) {
      return "pos1" === xx || "pos2" === xx ? void 0 : px
    }

    function Ag(xx, px, gx) {
      return xx.length > Nx.jd.MaxOpts ? (gx(new Error(`${px}'s particle opts are over ${Nx.jd.MaxOpts} bytes of JSON`)), null) : xx
    }
    const xZ = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class pZ {
      constructor(xx) {
        this.deps = xx, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(xx, px) {
        var gx;
        const Zx = this.sink(),
          Px = null !== (gx = px.half) && void 0 !== gx ? gx : Vg;
        if (!Zx || this.live >= Nx.jd.MaxLiveKeys || this.nextKey > Nx.jd.MaxKey || !jg(px.pos, Px)) return xZ;
        const Ux = this.nextKey,
          bx = Ag(function(xx) {
            var px, gx, Zx;
            const Px = JSON.stringify({
              texture: "string" === typeof xx.texture ? xx.texture : "smokePuff",
              capacity: xx.capacity,
              minLifeTime: xx.minLifeTime,
              maxLifeTime: xx.maxLifeTime,
              minSize: xx.minSize,
              maxSize: xx.maxSize,
              minEmitPower: xx.minEmitPower,
              maxEmitPower: xx.maxEmitPower,
              emitRate: Eg(xx.emitRate),
              gravity: null !== (px = xx.gravity) && void 0 !== px ? px : Vg,
              dir1: null !== (gx = xx.dir1) && void 0 !== gx ? gx : Og,
              dir2: null !== (Zx = xx.dir2) && void 0 !== Zx ? Zx : Og,
              colorGradients: xx.colorGradients,
              blendMode: xx.blendMode
            });
            return Sg.encode(Px)
          }(xx), "createParticles", this.deps.onError);
        return bx && (0, Nx.Ye)(Zx, 0, Ux, 0, Nx.jd.PresetNone, 0, ug, ig, bx) ? (this.nextKey++, this.live++, this.started = !0, new gZ(this, this.session, Ux, xx, Px)) : xZ
      }
      playEffect(xx) {
        const px = this.sink(),
          {
            pos1: gx,
            pos2: Zx
          } = xx;
        if (!px || !gx || !Zx) return;
        for (let Ux = 0; Ux < 3; Ux++) ug[Ux] = Math.min(gx[Ux], Zx[Ux]), ig[Ux] = Math.abs(Zx[Ux] - gx[Ux]);
        if (!Number.isFinite(ug[0] + ug[1] + ug[2] + ig[0] + ig[1] + ig[2])) return;
        const Px = Ag(Sg.encode(JSON.stringify(xx, Rg)), "playParticleEffect", this.deps.onError);
        Px && (0, Nx.Ve)(px, 0, 0, Nx.jd.PresetNone, Nx.jd.HasBox, 0, ug, ig, Px)
      }
      burstPreset(xx, px, gx) {
        const Zx = this.sink(),
          Px = Math.min(Math.floor(gx), Nx.jd.MaxBurst);
        if (!Zx || !Object.hasOwn(Nx.Sb, xx) || !(Px > 0)) return;
        const Ux = Gg;
        for (let bx = 0; bx < 3; bx++) ug[bx] = px[bx] - Ux / 2, ig[bx] = Ux;
        Number.isFinite(ug[0] + ug[1] + ug[2]) && (0, Nx.Ve)(Zx, 0, 0, Nx.Sb[xx], Nx.jd.HasBox, Px, ug, ig, Mg)
      }
      sessionEnded() {
        this.session++;
        const xx = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !xx || (0, Nx.$e)(xx, 0)
      }
      sinkFor(xx) {
        return xx === this.session ? this.deps.cmd() : null
      }
      stop(xx, px) {
        const gx = this.sinkFor(xx);
        gx && (0, Nx.cf)(gx, 0, px) && this.live--
      }
    }
    class gZ {
      constructor(xx, px, gx, Zx, Px) {
        this.owner = xx, this.session = px, this.key = gx, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Px[0]), Math.abs(Px[1]), Math.abs(Px[2])], this.rate = Eg(Zx.emitRate), this.emitted = this.rate > 0;
        const Ux = Zx.maxLifeTime * tg * 1e3 + 250;
        this.stopDelayMs = Ux >= 0 ? Math.min(Ux, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(xx, px) {
        const gx = this.sink();
        if (gx) {
          if (px)
            for (let xx = 0; xx < 3; xx++) this.half[xx] = Math.abs(px[xx]);
          jg(xx, this.half) && (0, Nx.ff)(gx, 0, this.key, Nx.jd.HasBox, ug, ig, Mg)
        }
      }
      setEmitRate(xx) {
        const px = this.sink(),
          gx = Eg(xx);
        px && gx !== this.rate && (0, Nx.ff)(px, 0, this.key, 0, Vg, Vg, mg(gx)) && (this.rate = gx, this.emitted ||= gx > 0)
      }
      emit(xx) {
        const px = this.sink(),
          gx = Math.min(Math.floor(xx), Nx.jd.MaxBurst);
        px && gx > 0 && (0, Nx.Ve)(px, 0, this.key, Nx.jd.PresetNone, 0, gx, Vg, Vg, Mg) && (this.emitted = !0)
      }
      emitPoints(xx, px, gx) {
        const Zx = this.sink(),
          Px = Math.min(Math.floor(gx), Nx.jd.MaxPoints, Math.floor(px.length / 4));
        if (!Zx || !(Px > 0) || !Number.isFinite(xx[0] + xx[1] + xx[2])) return;
        const Ux = new Uint8Array(px.buffer, px.byteOffset, Px * Nx.jd.PointBytes);
        (0, Nx.Xe)(Zx, 0, this.key, Px, xx, Ux) && (this.emitted = !0)
      }
      setDirections(xx, px) {
        const gx = this.sink();
        if (!gx || !Number.isFinite(xx[0] + xx[1] + xx[2] + px[0] + px[1] + px[2])) return;
        const Zx = Sg.encode(JSON.stringify({
          dir1: [xx[0], xx[1], xx[2]],
          dir2: [px[0], px[1], px[2]]
        }));
        (0, Nx.ff)(gx, 0, this.key, 0, Vg, Vg, Zx)
      }
      stop() {
        const xx = this.sink();
        this.stopped = !0, xx && (this.emitted ? (this.rate > 0 && (0, Nx.ff)(xx, 0, this.key, 0, Vg, Vg, mg(0)), setTimeout((() => {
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
    const ZZ = Pg.o,
      PZ = new TextDecoder;

    function UZ(xx, px) {
      const {
        serverIds: gx,
        kinds: Zx
      } = xx;
      let Px = 0;
      for (let Ux = 0; Ux < gx.length; Ux++) {
        const xx = gx[Ux];
        if (xx !== Nx.Dc && !qx(Zx[Ux])) {
          if (Px === px.length) {
            const xx = new Int32Array(Math.max(64, 2 * Px));
            xx.set(px), px = xx
          }
          px[Px++] = xx
        }
      }
      return {
        ids: px,
        count: Px
      }
    }

    function bZ(xx, px) {
      return xx.length >= px ? xx : new Int32Array(Math.max(px, 2 * xx.length))
    }

    function FZ(xx, px, gx, Zx) {
      for (let Px = 0; Px < gx; Px += 4096) {
        const Ux = Math.min(4096, gx - Px),
          bx = xx.memoryView(Int32Array, xx.scratch(), Ux, "entity_info_batch's ids");
        if (!bx) return !1;
        bx.set(px.subarray(Px, Px + Ux));
        const Fx = xx.queries.entityInfoBatch(Ux),
          fx = 4294967295 === Fx ? null : xx.memoryData(xx.scratch(), Fx, 4, "entity_info_batch's records");
        if (!fx) return !1;
        for (let xx = 0; xx + Nx.Gb.BYTES <= Fx;) {
          const px = Nx.Gb.len(fx, xx);
          Zx(Nx.Gb.serverId(fx, xx), fZ(fx, xx, px)), xx += Nx.Gb.BYTES + (0, ax.Ee)(px)
        }
      }
      return !0
    }

    function fZ(xx, px, gx) {
      var Zx, Px, Ux;
      const bx = Nx.Gb.kind(xx, px),
        Fx = 0 === bx ? null : hx(bx);
      if (null === Fx) return null;
      const fx = Nx.Gb.variation(xx, px),
        zx = Nx.Gb.pose(xx, px),
        kx = Nx.Gb.meta(xx, px),
        sx = Nx.Gb.mesh(xx, px),
        ax = 0 !== (Nx.Gb.flags(xx, px) & Nx.Fb.HasOpts),
        wx = ZZ[Fx];
      return Object.freeze({
        type: Fx,
        variation: fx === Nx.Ic ? void 0 : null !== (Zx = null !== (Px = null === wx || void 0 === wx ? void 0 : wx[fx]) && void 0 !== Px ? Px : null === wx || void 0 === wx ? void 0 : wx[0]) && void 0 !== Zx ? Zx : "default",
        pose: zx === Nx.Zb ? void 0 : null !== (Ux = Nx.vb[zx]) && void 0 !== Ux ? Ux : Nx.vb[0],
        metaInfo: kx === Nx.Zb ? void 0 : Nx.wc[kx],
        meshKind: sx === Nx.Zb ? void 0 : Nx.tc[sx],
        meshOpts: ax ? PZ.decode(new Uint8Array(xx.buffer, xx.byteOffset + px + Nx.Gb.BYTES, gx)) : void 0
      })
    }
    const zZ = 1,
      kZ = 2;
    class sZ {
      constructor(xx) {
        this.deps = xx, this.wanted = 0, this.vk = !1, this.refused = !1
      }
      get on() {
        return this.vk
      }
      want(xx, px) {
        this.wanted = px ? this.wanted | xx : this.wanted & ~xx;
        const gx = 0 !== this.wanted;
        if (gx === this.vk) return;
        const Zx = this.deps.cmd();
        null !== Zx ? (0, Nx.cg)(Zx, 0, gx ? 1 : 0) ? (this.vk = gx, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.vk = !1
      }
    }
    class aZ {
      constructor(xx) {
        this.deps = xx, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(xx) {
        var px;
        return this.complete || this.fill(), null !== (px = this.entries.get("string" === typeof xx ? xx : String(xx))) && void 0 !== px ? px : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(xx) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const xx = new Int32Array(2 * this.pending.length);
            xx.set(this.pending), this.pending = xx
          }
          this.pending[this.pendingCount++] = xx
        }
      }
      removed(xx) {
        this.entries.size > 0 && this.entries.delete(String(xx))
      }
      refresh() {
        const xx = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (xx > 0 && this.complete) {
          const {
            api: px
          } = this.deps;
          let gx = 0;
          const Zx = this.ids = bZ(this.ids, xx);
          for (let Px = 0; Px < xx; Px++) {
            const xx = this.pending[Px],
              Ux = px.indexById.get(xx);
            void 0 === Ux || qx(px.kinds[Ux]) ? this.entries.delete(String(xx)) : Zx[gx++] = xx
          }
          gx > 0 && !this.batch(Zx, gx) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(zZ, !1)
      }
      fill() {
        const {
          api: xx
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: xx
          } = this.deps, px = xx.on;
          xx.want(zZ, !0), !px && xx.on && (this.refill = this.midFrame)
        }
        const {
          ids: px,
          count: gx
        } = UZ(xx, this.ids);
        this.ids = px, gx > 0 && !this.batch(px, gx) && (this.refill = !0)
      }
      batch(xx, px) {
        return FZ(this.deps.api, xx, px, ((xx, px) => {
          null === px ? this.entries.delete(String(xx)) : this.entries.set(String(xx), px)
        }))
      }
    }
    var wZ = gx(6830);

    function NZ(xx) {
      if ("message" !== xx.type || xx.vz !== wZ.dc.NewClientOptions || xx.payloadKind !== ax.yc.Msgpack) return null;
      const px = (0, Ox.c)(xx.payload);
      if (null === px || "object" !== typeof px || Array.isArray(px)) throw new Error("NewClientOptions whose body isn't an object of options");
      return px
    }
    var lZ = gx(792),
      IZ = gx(40234);

    function cZ(xx, px, gx, Zx, Px, Ux, Fx) {
      var fx, zx, kx;
      switch (xx) {
        case Nx.Kd.ToggleMenu: {
          const xx = Nx.H[px];
          bx.m.Ak("toggleMenu", void 0 === xx ? "inventory" : `inventory|${xx}`);
          break
        }
        case Nx.Kd.EditBoard:
          bx.m.Ak("EditBoard", {
            pos: 0 === px ? null : gx
          });
          break;
        case Nx.Kd.EditCodeBlock:
        case Nx.Kd.ViewCodeBlock:
          bx.m.Ak("EditCodeBlock", {
            pos: gx,
            canChangePos: xx === Nx.Kd.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Nx.Kd.EditCustomLobbyBlock:
          bx.m.Ak("EditCustomLobbyBlock", {
            pos: gx
          });
          break;
        case Nx.Kd.OpenIronChest:
          bx.m.Ak("OpenIronChest", {
            pos: gx
          });
          break;
        case Nx.Kd.EditNameTag:
          bx.m.Ak("EditNameTag", null !== (fx = null === (zx = Px.vk()) || void 0 === zx || null === (kx = zx.attributes.customAttributes) || void 0 === kx ? void 0 : kx.text) && void 0 !== fx ? fx : "");
          break;
        case Nx.Kd.EditBook: {
          var sx, ax, lx;
          const xx = null === (sx = Px.vk()) || void 0 === sx ? void 0 : sx.attributes;
          bx.m.Ak("EditBook", {
            pages: (0, lZ.N)(null === xx || void 0 === xx || null === (ax = xx.customAttributes) || void 0 === ax ? void 0 : ax.pages),
            title: null !== (lx = null === xx || void 0 === xx ? void 0 : xx.customDisplayName) && void 0 !== lx ? lx : "Title",
            isPublished: !(null === xx || void 0 === xx || !xx.customDescription)
          });
          break
        }
        case Nx.Kd.CantChangeBlock:
          ! function(xx, px) {
            const gx = px.getClientOption("cantChangeError"),
              Zx = px.getClientOption(xx ? "cantBuildError" : "cantBreakError"),
              Px = xx ? gx : Zx;
            (px.getClientOption("canChange") || Px || "You cannot modify this block" !== gx) && bx.m.Ak("showBottomMessage", {
              message: Zx || gx,
              type: "Error"
            })
          }(1 === px, Ux);
          break;
        case Nx.Kd.MiddleBarStart:
          bx.m.Ak("middleScreenBarInitiate", {
            duration: Zx,
            yP: 1 === gx[0],
            horizBarRemOffset: px
          });
          break;
        case Nx.Kd.MiddleBarStop:
          bx.m.Ak("middleScreenBarRemove");
          break;
        case Nx.Kd.Hitmarker:
          bx.m.Ak("localGunHitmarker", {
            dp: 1 === px
          });
          break;
        case Nx.Kd.ShotsLeft:
          bx.m.Ak("localPlayerNewShotsLeft", Zx);
          break;
        case Nx.Kd.AimingOverlay:
          bx.m.Ak("aimingOverlay", 3 === (3 & px) ? "sniper" : "none");
          break;
        case Nx.Kd.BottomMessage:
          bx.m.Ak("showBottomMessage", JSON.parse(Fx()));
          break;
        case Nx.Kd.Crosshair:
          Px.inaccuracy = (0, Vx.h)(Zx), (0, IZ.d)().crosshairAccuracy(Px.inaccuracy);
          break;
        case Nx.Kd.ChargeStage:
          break;
        case Nx.Kd.EmoteWheelClose:
          bx.m.Ak("requestEmoteWheelClose");
          break;
        case Nx.Kd.BlockMined:
          bx.m.Ak("localBlockMined");
          break;
        default:
          throw new wx.b(`UiEvent of no kind: what ${xx}`)
      }
    }
    var vZ = gx(41626),
      dZ = gx(36930),
      YZ = gx(2448),
      qZ = gx(40323),
      hZ = gx(36951),
      nZ = gx(6814);
    const oZ = 10,
      LZ = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      TZ = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      CZ = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function HZ(xx, px) {
      let gx, Zx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Ux = () => (gx = (0, YZ.l)(gx, px()), gx);
      return {
        current: Ux,
        watch(px) {
          const gx = () => {
              px(Ux())
            },
            bx = [xx.watch(gx)];
          return null !== Zx && bx.push((0, YZ.m)((xx => {
            xx.some(Zx) && gx()
          }))), null !== Px && bx.push(Px(gx)), () => {
            for (const xx of bx) xx()
          }
        }
      }
    }

    function BZ(xx) {
      return xx && {
        name: xx.name,
        amount: xx.amount,
        attributes: xx.attributes
      }
    }
    const eZ = new WeakMap;

    function XZ(xx) {
      let px = eZ.get(xx);
      return void 0 === px && (px = (0, hZ.creativeItemIds)().map((px => ({
        name: xx.nameOfId(px),
        amount: xx.isStackableId(px) ? 1 : null,
        attributes: (0, vZ.d)("Gun" === (0, hZ.itemTypeOf)(px) ? {
          type: "Gun",
          clipSize: (0, hZ.clipSizeOf)(px)
        } : void 0)
      }))), eZ.set(xx, px)), px
    }

    function yZ(xx, px, gx, Zx) {
      const Px = px => (xx.flush(Zx), px),
        Ux = gx => {
          var Zx, Px, Ux, bx, Fx, fx, zx;
          const kx = xx.slot(gx);
          if (!kx) return null;
          const {
            rootName: sx,
            metaStr: ax
          } = px.getMetaInfo(kx.name);
          return {
            name: kx.name,
            amount: kx.amount,
            attributes: kx.attributes,
            instance: xx.instance(gx),
            displayName: null !== (Zx = kx.attributes.customDisplayName) && void 0 !== Zx ? Zx : px.getDisplayName(sx),
            requiresAmmo: "RequiresAmmo" === ax,
            clipSize: null !== (Px = null !== (Ux = null === (bx = kx.attributes.customAttributes) || void 0 === bx || null === (Fx = bx.gunStats) || void 0 === Fx ? void 0 : Fx.clipSize) && void 0 !== Ux ? Ux : null === (fx = px.getGunStats(sx)) || void 0 === fx ? void 0 : fx.clipSize) && void 0 !== Px ? Px : null === (zx = kx.typeObj) || void 0 === zx ? void 0 : zx.clipSize
          }
        },
        Fx = function(xx, px) {
          let gx = null,
            Zx = {
              focus: null,
              recipes: [],
              detail: null
            },
            Px = -1;
          const Ux = new Set;
          return {
            read() {
              var Ux, bx;
              if (null === gx) return null !== Zx.focus && (Zx = {
                ...Zx,
                focus: null
              }), Zx;
              if (Zx.focus === gx && Px === xx.changes) return Zx;
              if (Px = xx.changes, 0 === xx.length) return Zx = {
                focus: gx,
                recipes: [],
                detail: null
              }, Zx;
              let Fx = 0;
              if (null !== gx.recipe) try {
                Fx = px.getItemId(gx.recipe.name)
              } catch {}
              const fx = xx.craftingView(gx.station, Fx, null !== (Ux = null === (bx = gx.recipe) || void 0 === bx ? void 0 : bx.zF) && void 0 !== Ux ? Ux : 0);
              return Zx = null === fx ? {
                focus: gx,
                recipes: [],
                detail: null
              } : function(xx, px, gx) {
                let Zx = Nx.gb.BYTES;
                const Px = [];
                for (let kx = Nx.gb.recipes(xx, 0); kx > 0; kx--) {
                  const gx = Nx.bb.flags(xx, Zx),
                    Ux = {
                      name: px.nameOfId(Nx.bb.item(xx, Zx)),
                      zF: Nx.bb.recipe(xx, Zx),
                      requires: [],
                      produces: Nx.bb.produces(xx, Zx),
                      haveIngredients: 0 !== (gx & Nx.Z.HaveIngredients),
                      listed: 0 !== (gx & Nx.Z.Listed)
                    };
                  let bx = Nx.bb.requires(xx, Zx);
                  for (Zx += Nx.bb.BYTES; bx > 0; bx--) {
                    const gx = Nx.cb.items(xx, Zx);
                    Ux.requires.push({
                      items: QZ(xx, Zx + Nx.cb.BYTES, gx, px),
                      amt: Nx.cb.amount(xx, Zx)
                    }), Zx += Nx.cb.BYTES + 2 * gx
                  }
                  Px.push(Ux)
                }
                const Ux = Nx.gb.flags(xx, 0);
                if (null === gx.recipe || 0 === (Ux & Nx.eb.Detail)) return {
                  focus: gx,
                  recipes: Px,
                  detail: null
                };
                const bx = {},
                  Fx = {};
                for (let kx = Nx.gb.ingredients(xx, 0); kx > 0; kx--) {
                  const gx = Nx.W.item(xx, Zx),
                    Px = Nx.W.from(xx, Zx),
                    Ux = Nx.W.amount(xx, Zx);
                  Zx += Nx.W.BYTES;
                  const fx = Px === Nx.G ? null : QZ(xx, Zx, Px, px);
                  if (null !== fx && (Zx += 2 * Px), 0 === gx) continue;
                  const zx = px.nameOfId(gx);
                  bx[zx] = Ux, null !== fx && (Fx[zx] = fx)
                }
                const {
                  name: fx,
                  zF: zx
                } = gx.recipe;
                return {
                  focus: gx,
                  recipes: Px,
                  detail: {
                    name: fx,
                    zF: zx,
                    craftAllTimes: Nx.gb.craftAllTimes(xx, 0),
                    roomForOne: 0 !== (Ux & Nx.eb.RoomForOne),
                    resultStackable: Boolean(px.getItemStat(fx, "stackable")),
                    amounts: bx,
                    ingredientsCraftedFrom: Fx
                  }
                }
              }(fx, px, gx), Zx
            },
            setFocus(xx) {
              gx = xx;
              for (const px of [...Ux]) px()
            },
            watchFocus: xx => (Ux.add(xx), () => {
              Ux.delete(xx)
            })
          }
        }(xx, px);
      return {
        states: {
          inventory: HZ(xx, (() => {
            const gx = xx.length;
            if (0 === gx) return LZ;
            const Zx = [];
            for (let px = 0; px < Nx.$c; px++) Zx.push(BZ(xx.slot(px)));
            const Px = xx.slotIcon,
              Ux = Zx[xx.selectedSlot];
            0 !== Px && Ux && (Zx[xx.selectedSlot] = {
              ...Ux,
              icon: px.nameOfId(Px)
            });
            const bx = !0 === px.getClientOption("creative");
            let Fx = [],
              fx = null;
            if (gx > Nx.$c) {
              for (let px = Nx.$c; px < gx; px++) Fx.push(BZ(xx.slot(px)));
              fx = {
                type: null,
                pos: [...xx.kp],
                numSlots: gx - Nx.$c,
                ironChest: null
              }
            } else bx && (Fx = XZ(px));
            return {
              player: Zx,
              chestOrCreative: Fx,
              chest: fx,
              creative: bx,
              selectedSlot: xx.selectedSlot,
              freeSlots: xx.freeSlots()
            }
          }), (0, YZ.j)("creative")),
          hotbar: HZ(xx, (() => {
            if (0 === xx.length) return TZ;
            const px = [];
            for (let xx = 0; xx < oZ; xx++) px.push(Ux(xx));
            return {
              items: px,
              ammo: xx.amountOf("Ammo"),
              selectedSlot: xx.selectedSlot
            }
          }), (0, YZ.g)("DisplayName", "GunStats")),
          crafting: HZ(xx, Fx.read, null, Fx.watchFocus),
          heldItemAim: HZ(xx, (() => {
            var px;
            if (!gx()) return CZ;
            const Zx = null === (px = xx.vk()) || void 0 === px ? void 0 : px.typeObj,
              Px = "Gun" === (null === Zx || void 0 === Zx ? void 0 : Zx.type);
            return {
              gun: Px,
              aimable: Px || !0 === (null === Zx || void 0 === Zx ? void 0 : Zx.showsAimingUi),
              chargeName: "Chargeable" === (null === Zx || void 0 === Zx ? void 0 : Zx.type) ? Zx.name : null
            }
          }), null, (xx => function(xx, px) {
            let gx = xx();
            return (0, nZ.A)((() => {
              const Zx = xx();
              Zx !== gx && (gx = Zx, px(Zx))
            }))
          }(gx, xx)))
        },
        events: {
          hotbarSlotRequested: (0, YZ.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, YZ.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, YZ.b)("numkeyPressed"),
          inventoryDropRequested: (0, YZ.b)("DropInvenItem"),
          chestToggled: (0, YZ.b)("chestToggleFromServer"),
          chestRefreshed: (0, YZ.b)("chestRefreshedFromServer", JZ),
          inventorySynced: (0, YZ.b)("syncedInvenFromServer", JZ),
          enchantingTableOpened: (0, YZ.b)("enchantingTable", (xx => {
            let {
              position: gx,
              Fk: Zx
            } = xx;
            return {
              position: [...gx],
              blockName: px.getMetaInfo(Zx).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(px) {
            xx.selectSlot(px), xx.flush(Zx)
          },
          removeInventoryItem(px) {
            let {
              slot: gx,
              amount: Zx,
              drop: Ux
            } = px;
            return Px(xx.remove(gx, Zx, Ux))
          },
          swapInventorySlots(px) {
            let {
              a: gx,
              b: Zx
            } = px;
            return Px(xx.swap(gx, Zx))
          },
          moveInventoryItem(px) {
            let {
              from: gx,
              to: Zx,
              amount: Ux
            } = px;
            return Px(xx.move(gx, Zx, Ux))
          },
          quickMoveInventoryItem(px) {
            let {
              slot: gx,
              start: Zx,
              end: Ux,
              amount: bx
            } = px;
            return Px(xx.quickMove(gx, Zx, Ux, bx))
          },
          closeChest() {
            xx.closeChest(), xx.flush(Zx), bx.m.Ak("chestClosedByPlayer")
          },
          focusCrafting(xx) {
            Fx.setFocus(xx)
          },
          craftRecipe(px) {
            let {
              name: gx,
              zF: Zx,
              times: Ux
            } = px;
            return Px(xx.craft(gx, Zx, Ux))
          },
          salvageItem(px) {
            let {
              slot: gx,
              name: Zx,
              amount: Ux
            } = px;
            return Px(xx.salvage(gx, Zx, Ux))
          },
          enchantItem(px) {
            let {
              slot: gx,
              level: Zx,
              tablePos: Px
            } = px;
            xx.enchant(gx, Zx, Px)
          }
        },
        queries: {
          enchantingOffer(gx) {
            let {
              slot: Zx,
              blockName: Px
            } = gx;
            return function(xx, px, gx, Zx) {
              const Px = xx.slot(gx);
              if (!Px || !px.getClientOption("canCraft") || !(0, dZ.r)(Zx) || (0, dZ.p)(Px.attributes)) return DZ;
              const Ux = (0, hZ.enchantmentPerksOf)(px.getItemId(Px.name));
              if (0 === Ux.length) return DZ;
              const bx = [];
              for (let Fx = 0; Fx < qZ.e; Fx++) {
                const {
                  commonProb: xx,
                  uncommonProb: px,
                  rareProb: gx,
                  epicProb: Px,
                  legendaryProb: Ux,
                  level: fx
                } = (0, dZ.g)(Zx, Fx);
                bx.push({
                  level: fx,
                  odds: [xx, px, gx, Px, Ux].map((xx => 100 * xx))
                })
              }
              return {
                perks: [...Ux],
                options: bx
              }
            }(xx, px, Zx, Px)
          }
        }
      }
    }
    const DZ = Object.freeze({
      perks: [],
      options: []
    });

    function JZ() {
      return null
    }

    function QZ(xx, px, gx, Zx) {
      const Px = [];
      for (let Ux = 0; Ux < gx; Ux++) {
        const gx = xx.getUint16(px + 2 * Ux, !0);
        0 !== gx && Px.push(Zx.nameOfId(gx))
      }
      return Px
    }
    class KZ {
      constructor(xx) {
        this.api = xx, this.positions = new Map, this.targeted = {
          hpx: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          qI: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(xx) {
        let px = this.positions.get(xx);
        return px || (this.api.checkValid(xx) || this.api.isLocal(xx) ? (px = [NaN, NaN, NaN], this.api.readPosition(xx, px), this.positions.set(xx, px), px) : null)
      }
      nZx() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [px, gx] of this.positions) this.api.readPosition(px, gx) || this.api.checkValid(px) || this.api.isLocal(px) || this.positions.delete(px);
        const xx = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Nx.s.playerFlags(xx, 0) & Nx.kd.Breaking) && Nx.s.breakingProgress(xx, 0) >= 0, this.isBreaking)
          for (let px = 0; px < 3; px++) this.breaking[px] = Nx.s.breakingPos(xx, 0, px)
      }
      refreshTarget() {
        const xx = this.api.apiView,
          px = Nx.s.targetBlockId(xx, 0);
        if (this.hasTarget = px !== Nx.Gc, this.hasTarget) {
          const gx = this.targeted;
          gx.hpx = px;
          for (let px = 0; px < 3; px++) gx.position[px] = Nx.s.targetBlock(xx, 0, px), gx.normal[px] = Nx.s.targetNormal(xx, 0, px), gx.qI[px] = Nx.s.targetAdjacent(xx, 0, px)
        }
      }
      despawned(xx) {
        const px = this.positions.get(xx);
        px && !this.api.isLocal(xx) && (px.fill(NaN), this.positions.delete(xx))
      }
    }
    var WZ = gx(44706),
      tZ = gx(44691),
      OZ = gx(39762),
      VZ = gx(39846);
    const MZ = 1,
      GZ = 2;
    class SZ {
      constructor() {
        this.game = new VZ.i, this.client = new VZ.i, this.vk = 0, this.movesFly = null
      }
      setGame(xx) {
        if (null === xx || "object" !== typeof xx) return !1;
        const {
          key: px,
          value: gx
        } = xx;
        return "string" === typeof px && (this.game.setBooleanType(px, Boolean(gx)), !0)
      }
      setClient(xx, px) {
        this.client.setBooleanType(xx, px)
      }
      clearGame() {
        this.game = new VZ.i, this.movesFly = null
      }
      setMovesFly(xx) {
        this.movesFly = xx
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? MZ : 0) | (this.client._getTotalBooleanVal() ? GZ : 0)
      }
      write(xx) {
        const px = this.perms(),
          {
            movesFly: gx
          } = this;
        if (px === this.vk && null === gx) return !0;
        let Zx = Nx.Ib.Keep;
        return null !== gx && (Zx = gx ? Nx.Ib.On : Nx.Ib.Off), !(!xx || !(0, Nx.le)(xx, 0, Zx, px, gx ? 1 : 0)) && (this.vk = px, this.movesFly = null, !0)
      }
    }
    var uZ = gx(44853);
    class iZ {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = xx, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: Fx.b,
          get y() {
            return px()
          }
        }
      }
      get hasView() {
        const xx = this.api.apiView,
          px = Nx.s.viewProj;
        return 0 !== px(xx, 0, 3) || 0 !== px(xx, 0, 7) || 0 !== px(xx, 0, 11) || 0 !== px(xx, 0, 15)
      }
      get cameraPosition() {
        const xx = this.api.apiView,
          {
            eye: px
          } = this;
        for (let gx = 0; gx < 3; gx++) px[gx] = Nx.s.eye(xx, 0, gx);
        return px
      }
      get cameraDirection() {
        const xx = this.api.apiView,
          px = Nx.s.viewProj,
          gx = px(xx, 0, 3),
          Zx = px(xx, 0, 7),
          Px = px(xx, 0, 11),
          Ux = Math.hypot(gx, Zx, Px),
          {
            forward: bx
          } = this;
        return Ux > 0 && (bx[0] = gx / Ux, bx[1] = Zx / Ux, bx[2] = Px / Ux), bx
      }
      get cameraHeading() {
        return Nx.s.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Nx.s.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Nx.s.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Nx.s.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(xx) {
        return this.screenPos(xx, !0)
      }
      screenPos(xx, px) {
        this.clip(xx, px);
        const {
          clipX: gx,
          clipY: Zx,
          clipW: Px
        } = this;
        if (Px > 0) {
          const xx = gx / Px * 50,
            px = -Zx / Px * 50;
          return Math.abs(xx) <= this.screenBandPct.x && Math.abs(px) <= this.screenBandPct.y ? {
            x: 50 + xx,
            y: 50 + px
          } : this.clampToBand(xx, px)
        }
        const Ux = this.cameraPosition,
          bx = Math.hypot(xx[0] - Ux[0], xx[1] - Ux[1], xx[2] - Ux[2]),
          Fx = this.api.apiView,
          fx = Nx.s.viewProj,
          zx = bx > 0 ? gx / bx : 0,
          kx = bx > 0 ? -Zx / bx : 0,
          sx = Math.hypot(fx(Fx, 0, 1), fx(Fx, 0, 5), fx(Fx, 0, 9)),
          ax = zx / Math.hypot(fx(Fx, 0, 0), fx(Fx, 0, 4), fx(Fx, 0, 8)),
          wx = kx / sx,
          lx = !(Math.abs(ax) >= .001 || Math.abs(wx) >= .001);
        return this.clampToBand(zx, lx ? -(sx || 1) : kx)
      }
      projectDirectionToScreenPos(xx) {
        if (!this.hasView) return;
        const px = this.cameraPosition,
          gx = this.along;
        for (let Zx = 0; Zx < 3; Zx++) gx[Zx] = px[Zx] + 10 * xx[Zx];
        return this.screenPos(gx, !1)
      }
      projectWorldPosToViewport(xx) {
        this.clip(xx, !0);
        const {
          clipX: px,
          clipY: gx,
          clipW: Zx
        } = this;
        return Zx > 0 ? {
          x: 50 + px / Zx * 50,
          y: 50 - gx / Zx * 50
        } : null
      }
      clip(xx, px) {
        px && (0, uZ.e)();
        const gx = this.api.apiView,
          Zx = xx[0] - Nx.s.origin(gx, 0, 0),
          Px = xx[1] - Nx.s.origin(gx, 0, 1),
          Ux = xx[2] - Nx.s.origin(gx, 0, 2),
          bx = Nx.s.viewProj;
        this.clipX = bx(gx, 0, 0) * Zx + bx(gx, 0, 4) * Px + bx(gx, 0, 8) * Ux + bx(gx, 0, 12), this.clipY = bx(gx, 0, 1) * Zx + bx(gx, 0, 5) * Px + bx(gx, 0, 9) * Ux + bx(gx, 0, 13), this.clipW = bx(gx, 0, 3) * Zx + bx(gx, 0, 7) * Px + bx(gx, 0, 11) * Ux + bx(gx, 0, 15)
      }
      clampToBand(xx, px) {
        return (0, Fx.d)(xx, px, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var rZ = gx(6839);
    const mZ = new TextEncoder,
      EZ = new Uint8Array(Nx.J * Nx.I);
    class jZ {
      constructor() {
        this.buttons = [], this.vk = !0
      }
      set(xx) {
        this.buttons = xx, this.vk = !1
      }
      attached() {
        this.vk = 0 === this.buttons.length
      }
      write(xx) {
        if (this.vk) return;
        const px = new Uint8Array(Nx.J),
          gx = new Uint8Array(Nx.J);
        let Zx = 0,
          Px = 0;
        for (const {
            id: Ux,
            keycode: bx
          }
          of this.buttons) {
          if (Zx === Nx.J) break;
          const {
            read: xx,
            written: Fx
          } = mZ.encodeInto(Ux, EZ.subarray(Px, Px + Nx.I));
          if (xx < Ux.length) continue;
          const fx = rZ.k[bx];
          px[Zx] = "number" === typeof fx ? fx : 0, gx[Zx] = Fx, Zx++, Px += Fx
        }
        this.vk = (0, Nx.Sd)(xx, 0, Zx, px, gx, EZ.subarray(0, Px))
      }
    }

    function RZ(xx, px, gx) {
      const Zx = mZ.encode(px);
      return Zx.length <= Nx.I && function(xx, px, gx, Zx) {
        return (0, sg.d)(), (0, Nx.gf)(xx, px, gx, Zx)
      }(xx, 0, gx ? 1 : 0, Zx)
    }
    var AZ = gx(42966);
    const xP = new TextDecoder,
      pP = new TextEncoder,
      gP = new Uint8Array(0),
      ZP = [0, 0, 0],
      PP = {
        off: Nx.od.Off,
        key: Nx.od.Key,
        touch: Nx.od.Touch
      };
    class UP {
      constructor(xx) {
        var px;
        this.options = xx, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new jZ, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = Tx.s.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new SZ, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Fs = xx => {
          if ((0, wx.f)(xx)) throw xx;
          this.onError(xx)
        }, this.api = xx.api, this.tables = xx.tables, this.onError = null !== (px = xx.onError) && void 0 !== px ? px : xx => {
          console.error("Error in client game callback", xx)
        }, this.renderFrame = new iZ(this.api, xx.screenBandY), this.live = new KZ(this.api), this.chunks = new sp(this.api.memory, (() => this.api.apiView)), this.items = new Wg({
          api: this.api,
          tables: xx.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: xx.beforeOp
        });
        const gx = () => this.stopped() ? null : this.cmd,
          Zx = () => this.sessionLive;
        this.entityInfoWatch = new sZ({
          cmd: gx,
          onError: this.onError
        }), this.entityInfo = new aZ({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: Zx
        }), this.particles = new pZ({
          cmd: gx,
          isSessionLive: Zx,
          onError: this.onError
        }), this.clientApi = new Hg({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: xx.tables,
          cmd: gx,
          sendCmd: () => this.sendCmd(),
          isSessionLive: Zx,
          beforeWrite: () => {
            var px;
            if (this.stopped()) return !1;
            const gx = this.generation;
            return !1 !== (null === (px = xx.beforeWrite) || void 0 === px ? void 0 : px.call(xx)) && gx === this.generation
          },
          playerDbId: () => {
            const xx = this.session;
            if (null === xx) throw new Error("No game session has started, so the local player has no DB id");
            return xx.playerDbId
          },
          playSound: xx.playSound,
          preloadSounds: xx.preloadSounds,
          hasPackModel: xx.hasPackModel,
          connectionSuspended: xx.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new mx({
          api: this.api,
          reportError: px => {
            var gx;
            this.Fs(px), null === (gx = xx.reportCameraFault) || void 0 === gx || gx.call(xx, px)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: xx.cameraScreen,
          showFacing: xx.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= yZ(this.items, this.tables, (() => this.localPlayerAlive()), this.Fs), this.itemSources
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
      clickCodeBlock(xx) {
        const px = this.sessionLive ? this.sendCmd() : null;
        return null !== px && (gx = px, Zx = 0, Px = xx[0], Ux = xx[1], bx = xx[2], (0, sg.d)(), (0, Nx.ae)(gx, Zx, Px, Ux, bx));
        var gx, Zx, Px, Ux, bx
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(xx) {
        const px = this.liveCmd();
        return null === px ? (this.pendingZoom = xx, !1) : (this.pendingZoom = null, (0, Nx.Wf)(px, 0, xx, 1))
      }
      bK(xx) {
        const px = this.stopped() ? null : this.cmd;
        return null !== px && (0, Nx.Of)(px, 0, xx ? 1 : 0)
      }
      respawn() {
        const xx = this.sessionLive ? this.sendCmd() : null;
        return null !== xx && (px = xx, gx = 0, (0, sg.d)(), (0, Nx.sf)(px, gx));
        var px, gx
      }
      bindCustomButtonKeys(xx) {
        this.customButtons.set(xx)
      }
      pressCustomButton(xx, px) {
        const gx = this.sessionLive ? this.sendCmd() : null;
        return null !== gx && RZ(gx, xx, px)
      }
      padMove(xx, px, gx, Zx, Px, Ux) {
        const bx = this.liveCmd();
        return null !== bx && (0, Nx.Se)(bx, 0, xx, px, gx, Zx, Px, Ux)
      }
      thirdPersonFor(xx) {
        const px = this.liveCmd();
        return null !== px && (0, Nx.bg)(px, 0, null !== xx && void 0 !== xx ? xx : 1 / 0)
      }
      send(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== Zx && ag(Zx, gx ? ax.ud : 0, xx, (0, Ox.f)(px))
      }
      socketAttached(xx) {
        this.openSocket = xx, this.socketLeftSinceAttach = !1
      }
      socketDetached(xx) {
        this.openSocket === xx && (this.openSocket = 0)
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
      attach(xx) {
        const px = () => xx.isStopped;
        this.stopped = px, this.cmd = xx.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const gx = this.api.apiView;
        this.overflowGen = Nx.s.eventOverflowGen(gx, 0), this.resyncOwed = 0 !== Nx.s.eventOverflowMask(gx, 0), xx.setGameHost(this), xx.setEventWalker((xx => {
          this.api.walk(xx, this, px)
        }))
      }
      watchPromptPick(xx) {
        this.promptWatch = xx, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : bP(Nx.s.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Nx.ec.None : Nx.s.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Nx.s.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === xx || xx >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, xx, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(xx) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(xx)
      }
      netEvent(xx) {
        "connection" === xx.type ? xx.phase === ax.J.Activated && xx.conn !== this.activeConn && xx.conn > this.closedThrough ? (this.endSession(), this.activeConn = xx.conn, this.endGameGrants(), this.dropGameCamera()) : xx.phase !== ax.J.Left && xx.phase !== ax.J.Closed || xx.conn !== this.activeConn ? xx.phase === ax.J.Resumed && 0 !== this.activeConn && xx.conn > this.closedThrough && (this.activeConn = xx.conn) : this.closeGame() : xx.conn === this.activeConn && 0 !== xx.conn && (xx.vz === tZ.u ? this.gunHit(xx.payload) : xx.vz === wZ.dc.EditItemCraftingRecipes || xx.vz === tZ.T ? this.items.touch() : (this.serverOptions(xx), this.gameMessage(xx)));
        const px = this.options.onNetEvent;
        px && this.guard((() => {
          px(xx)
        }))
      }
      serverOptions(xx) {
        const px = this.options.serverOptions,
          gx = px ? this.decoded(NZ, xx) : null;
        if (px && gx) {
          this.guard((() => {
            px.applyNewClientOptions(gx)
          }));
          const xx = gx.holdThirdPerson;
          void 0 !== xx && (this.thirdPersonWanted = xx, this.writeOwedThirdPerson())
        }
      }
      gameMessage(xx) {
        let px = null;
        try {
          px = function(xx) {
            if ("message" !== xx.type || xx.vz !== wZ.dc.GameCodeMessage || xx.payloadKind !== ax.yc.Msgpack) return null;
            const px = (0, Ox.c)(xx.payload);
            if (null === px || "object" !== typeof px || "string" !== typeof px.messageType) throw new Error("GameCodeMessage without a messageType");
            return px
          }(xx)
        } catch (gx) {
          this.sessionLive && this.onError(gx)
        }
        if (px) {
          const {
            messageType: xx,
            data: gx
          } = px;
          if ((0, ex.g)(xx)) return void this.guard((() => {
            (0, ex.c)(xx, gx)
          }));
          "freeCamPerms" === xx && this.freeCam.setGame(gx) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (px => {
            px.onReceivedMessageFromServer(xx, gx)
          }))
        }
      }
      decoded(xx, px) {
        try {
          return xx(px)
        } catch (gx) {
          return this.onError(gx), null
        }
      }
      setClientFreeCameraGrant(xx, px) {
        this.freeCam.setClient(xx, px), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(xx) {
        this.freeCam.setMovesFly(xx), this.writeFreeCam()
      }
      setBlockHighlight(xx) {
        this.highlight = xx, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const xx = this.thirdPersonWanted;
        xx !== this.thirdPersonHeld && this.thirdPersonFor(xx ? void 0 : 0) && (this.thirdPersonHeld = xx)
      }
      writeOwedHighlight() {
        const xx = this.liveCmd();
        if (null === xx || !this.highlightOwed) return;
        const px = this.highlight;
        this.highlightOwed = null === px ? !(0, Nx.xe)(xx, 0, ZP, ZP, 0) : !(0, Nx.xe)(xx, 0, px.pos, px.normal, 1)
      }
      localPlayerBound(xx) {
        var px, gx;
        if (0 === this.activeConn || this.sessionLive && xx === this.boundId) return;
        const Zx = this.sessionLive;
        let Px, Ux, bx, Fx;
        this.endSession(), Zx && this.restartGameCamera();
        try {
          var fx;
          this.session = null;
          const xx = this.options.sessionInfo(this.activeConn);
          if (this.session = xx, !xx) return;
          Px = xx.gameNameWithVariation, Ux = null !== (fx = (0, Cx.Zb)(Px)) && void 0 !== fx ? fx : void 0, bx = (0, Hx.u)(xx.lobbyName), Fx = (0, Hx.L)(xx.lobbyName)
        } catch (vx) {
          return void this.onError(vx)
        }
        const zx = {
          localPlayerId: String(xx)
        };
        let kx = {},
          sx = [];
        try {
          var ax, wx;
          kx = null !== (ax = null === (wx = this.options.gameFactory((0, Cx.ac)(Px))) || void 0 === wx ? void 0 : wx(Fx, bx, Ux, zx)) && void 0 !== ax ? ax : {}
        } catch (vx) {
          this.Fs(vx)
        }
        try {
          var Nx, lx;
          sx = (0, Bx.e)(null === (Nx = (lx = this.options).defaultPlugins) || void 0 === Nx ? void 0 : Nx.call(lx, Fx, bx, Ux, zx), kx.plugins)
        } catch (vx) {
          this.Fs(vx)
        }
        const Ix = [kx, ...sx];
        this.owners = Ix, this.tickers = Ix.filter((xx => void 0 !== xx.Hs)), this.renderers = Ix.filter((xx => void 0 !== xx.onAfterRender)), this.receivers = Ix.filter((xx => void 0 !== xx.onReceivedMessageFromServer)), this.writeAltVeto(Ix), this.writeHooks(Ix), this.writePublicLobby(Fx), this.writeLocalDbId(null !== (px = null === (gx = this.session) || void 0 === gx ? void 0 : gx.playerDbId) && void 0 !== px ? px : null), this.boundId = xx, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(Ix, (xx => {
          var px;
          null === (px = xx.onCreate) || void 0 === px || px.call(xx, this.clientApi)
        }));
        const cx = this.generation;
        setTimeout((() => {
          cx === this.generation && !0 === this.tables.getClientOption("creative") && XZ(this.tables)
        }), 0)
      }
      chunkSlot(xx, px, gx, Zx, Px, Ux) {
        this.chunks.apply(xx, px, gx, Zx, Px, Ux)
      }
      entityAdded(xx) {
        var px;
        this.entityInfo.stale(xx), null === (px = this.options.replayEntities) || void 0 === px || px.entityAdded(xx)
      }
      entityInfoChanged(xx) {
        var px;
        this.entityInfo.stale(xx), null === (px = this.options.replayEntities) || void 0 === px || px.entityInfoChanged(xx)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const xx = performance.now();
          this.round(this.tickers, FP), (0, nZ.c)(performance.now() - xx)
        }
      }
      afterWalk(xx) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const px = this.options.replayEntities;
        px && this.guard((() => {
          this.entityInfoWatch.want(kZ, px.wantsWatch), px.flush(this.entityInfoWatch.on)
        }));
        const gx = this.api.apiView,
          Zx = Nx.s.frameMs(gx, 0);
        OZ.j.frame(Zx, Nx.s.heading(gx, 0), Nx.s.pitch(gx, 0), OZ.h[xx]);
        const Px = (0, nZ.l)(xx, Zx);
        if (null !== Px) {
          const xx = this.renderFrame;
          this.guard((() => {
            (0, IZ.d)().turnDamageIndicators(xx.cameraHeading), (0, IZ.d)().turnSoundCues(xx.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Px)
          })), this.round(this.renderers, (px => {
            px.onAfterRender(Px, xx)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Px)
        } catch (bx) {
          this.Fs(bx)
        }
        this.showZoom(), this.items.flush(this.Fs), this.writePromptWatch(), this.writeCustomButtons();
        const Ux = this.ticks;
        this.ticks = 0, (0, nZ.h)(Ux, xx, Px, this.Fs)
      }
      entityRemoved(xx) {
        this.live.despawned(xx), this.entityInfo.removed(xx)
      }
      ackEventOverflow() {
        const xx = this.api.apiView,
          px = Nx.s.eventOverflowGen(xx, 0),
          gx = px - this.overflowGen >>> 0;
        if (0 === gx && !this.resyncOwed) return;
        this.overflowGen = px;
        const Zx = Nx.s.eventOverflowMask(xx, 0),
          Px = this.cmd;
        0 === Zx || null === Px || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Nx.he)(Px, 0, Zx);
        const Ux = this.options.onEventOverflow;
        0 !== gx && Ux && this.guard((() => {
          Ux(Zx, gx)
        }))
      }
      gameCall(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
        if (xx === Nx.Vb.Director) try {
          return this.scriptedCamera.call(px, gx, Zx, Px, Ux, bx)
        } catch (zx) {
          return this.Fs(zx), Nx.hb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return xx === Nx.Vb.AltVeto ? Nx.k.Allow : 0;
        try {
          return this.callGames(xx, px, gx, Zx, Px, Ux, bx, Fx)
        } catch (zx) {
          throw (0, wx.f)(zx) && (this.fault = zx), zx
        }
      }
      takeFault() {
        const xx = this.fault;
        return this.fault = void 0, xx
      }
      callGames(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: fx
        } = this.options, zx = String(this.boundId);
        switch (xx) {
          case Nx.Vb.AltVeto:
          case Nx.Vb.AltAction: {
            const Fx = 0 !== bx,
              [kx, sx, ax] = Fx ? [px, gx, Zx] : [void 0, void 0, void 0],
              wx = Fx ? fx.nameOfId(Px) : "Air",
              lx = bP(Ux);
            if (xx === Nx.Vb.AltAction) return this.first((xx => {
              var px;
              return null === (px = xx.onPlayerAltAction) || void 0 === px ? void 0 : px.call(xx, zx, kx, sx, ax, wx, lx)
            })), 0;
            const Ix = this.first((xx => {
              var px;
              return null === (px = xx.onPlayerAttemptAltAction) || void 0 === px ? void 0 : px.call(xx, zx, kx, sx, ax, wx, lx)
            }));
            return "preventAction" === Ix ? Nx.k.Prevent : "preventPlacement" === Ix ? Nx.k.PreventPlacement : Nx.k.Allow
          }
          case Nx.Vb.Click: {
            const xx = Fx,
              kx = 0 !== (xx & Nx.T.Alt),
              sx = 0 !== (xx & Nx.T.HasPos),
              ax = sx ? fx.nameOfId(Px) : "Air",
              [wx, lx, Ix] = sx ? [px, gx, Zx] : [null, null, null],
              cx = bP(Ux),
              vx = 0 !== (xx & Nx.T.Up),
              dx = bP(bx);
            if (0 === (xx & Nx.T.AttackOnly) && this.first((xx => {
                var px, gx;
                return vx ? null === (px = xx.onPlayerClickUp) || void 0 === px ? void 0 : px.call(xx, zx, kx, wx, lx, Ix, ax, cx) : null === (gx = xx.onPlayerClick) || void 0 === gx ? void 0 : gx.call(xx, zx, kx, wx, lx, Ix, ax, cx)
              })), !vx && !kx && null !== dx) {
              const xx = this.clientApi.getPositionView(dx),
                px = xx ? [xx[0], xx[1], xx[2]] : [0, 0, 0];
              this.first((xx => {
                var gx;
                return null === (gx = xx.onPlayerAttackEntity) || void 0 === gx ? void 0 : gx.call(xx, zx, dx, px)
              }))
            }
            return 0
          }
          case Nx.Vb.ChangeBlock: {
            const xx = fx.nameOfId(Px),
              bx = fx.nameOfId(Ux);
            return this.first((Px => {
              var Ux;
              return null === (Ux = Px.onPlayerChangeBlock) || void 0 === Ux ? void 0 : Ux.call(Px, zx, px, gx, Zx, xx, bx)
            })), 0
          }
          case Nx.Vb.DropItem: {
            const xx = fx.nameOfId(px);
            return this.first((px => {
              var Px;
              return null === (Px = px.onPlayerDropItem) || void 0 === Px ? void 0 : Px.call(px, zx, xx, gx, Zx)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${xx}`)), 0
        }
      }
      changeBlockFail(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = Px === Nx.zc ? null : xP.decode(this.api.eventBytes(Ux, Math.min(Px, bx)));
        this.failures.push({
          Ip: [xx, px, gx],
          cp: Zx,
          vp: Fx
        })
      }
      changeBlockFailEnd() {
        const xx = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (px => {
          var gx;
          null === (gx = px.onChangeBlockFail) || void 0 === gx || gx.call(px, xx)
        })), this.Ak("blockChangeRefused", null), this.Ak("EditBoard", {
          pos: null
        }), this.Ak("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(xx, px, gx, Zx, Px, Ux) {
        xx === Nx.gc.ChestOpened ? this.items.chestOpened(gx, Zx, Px) : xx !== Nx.gc.Synced && xx !== Nx.gc.ChestClosed && xx !== Nx.gc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(xx, px, gx, Zx) {
            switch (xx) {
              case Nx.gc.Synced:
                bx.m.Ak("syncedInvenFromServer");
                break;
              case Nx.gc.ChestOpened:
              case Nx.gc.ChestClosed:
                bx.m.Ak("chestToggleFromServer", xx === Nx.gc.ChestOpened, !0);
                break;
              case Nx.gc.ChestRefreshed:
                bx.m.Ak("chestRefreshedFromServer");
                break;
              case Nx.gc.EnchantingTable:
                bx.m.Ak("enchantingTable", {
                  Fk: Zx,
                  position: gx
                });
                break;
              case Nx.gc.HotbarRequest:
                bx.m.Ak("setSelectedInventorySlotI", px, !0);
                break;
              case Nx.gc.Scrolled:
                bx.m.Ak("ScrollInventorySlot", px);
                break;
              case Nx.gc.NumberKey:
                bx.m.Ak("numkeyPressed", px + 1);
                break;
              case Nx.gc.DropRequested:
                bx.m.Ak("DropInvenItem", 0 !== px);
                break;
              default:
                throw new wx.b(`InventoryEvent of no kind: what ${xx}`)
            }
          }(xx, px, [gx, Zx, Px], Ux)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(xx, px, gx, Zx) {
        this.Ak("shotPlayer", {
          playerId: String(xx),
          damage: px,
          wasCrit: 0 !== Zx,
          distance: gx
        })
      }
      localHurt(xx, px) {
        this.Ak("closeShopOnDamaged", null), this.guard((() => {
          bx.m.Ak("damagedByOtherPlayer", {
            Og: null,
            direction: Number.isNaN(px) ? null : px,
            ux: xx
          })
        }))
      }
      attackHit(xx, px, gx, Zx, Px) {
        this.guard((() => {
          bx.m.Ak("yourAttackHit", {
            dp: Zx,
            screenPos: this.renderFrame.projectDirectionToScreenPos([xx, px, gx]),
            hitSelf: Px
          })
        }))
      }
      physicsType(xx) {
        this.localPhysicsType = xx, this.Ak("PlayerPhysicsTypeUpdate", xx)
      }
      vehicleEffect(xx, px, gx, Zx, Px) {
        this.guard((() => {
          xx === ax.Kd.UPDATE ? (0, yx.f)(px, {
            icon: gx,
            level: Zx,
            displayName: null,
            durationMs: Px
          }) : Xx.d.remove(px)
        }))
      }
      zoomChanged(xx) {
        this.zoom = xx, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.Ak("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.Ak("showBottomMessage", AZ.e)
      }
      showZoom() {
        const xx = this.scriptedCamera.holdsView();
        !this.zoomUnshown || xx && this.zoomHeld || (this.zoomUnshown = !1, this.Ak("cameraZoomSet", this.zoom)), this.zoomHeld = xx
      }
      gunHit(xx) {
        this.guard((() => {
          const {
            Og: px,
            Vg: gx
          } = (0, WZ.d)(tZ.u, xx);
          bx.m.Ak("damagedByOtherPlayer", {
            Og: px,
            direction: gx
          })
        }))
      }
      uiEvent(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        this.guard((() => {
          cZ(xx, px, [gx, Zx, Px], Ux, this.items, this.options.tables, (() => xP.decode(this.api.eventBytes(bx, Fx))))
        }))
      }
      writeAltVeto(xx) {
        const px = this.cmd;
        if (!px) return;
        let gx;
        try {
          gx = function(xx, px) {
            const gx = new Set;
            let Zx = !1;
            for (const Px of xx)
              if (Px.onPlayerAttemptAltAction) {
                if (Zx = !0, !Px.altVetoBlocks) return {
                  mode: Nx.Md.All,
                  roots: []
                };
                for (const xx of Px.altVetoBlocks) gx.add(px.getMetaInfo(xx).rootId)
              } return Zx ? gx.size > Nx.rc ? {
              mode: Nx.Md.All,
              roots: []
            } : {
              mode: Nx.Md.Filter,
              roots: [...gx]
            } : {
              mode: Nx.Md.Off,
              roots: []
            }
          }(xx, this.options.tables)
        } catch (Px) {
          this.onError(Px), gx = {
            mode: Nx.Md.All,
            roots: []
          }
        }
        if (gx.mode === Nx.Md.Off && !this.vetoSet) return;
        const Zx = new Uint8Array(new Uint32Array(gx.roots).buffer);
        (0, Nx.xf)(px, 0, gx.mode, gx.roots.length, Zx) ? this.vetoSet = gx.mode !== Nx.Md.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(xx) {
        const px = this.cmd;
        if (!px) return;
        const gx = function(xx) {
          let px = 0;
          for (const gx of xx) gx.onPlayerAltAction && (px |= 1 << Nx.Vb.AltAction), (gx.onPlayerClick || gx.onPlayerClickUp || gx.onPlayerAttackEntity) && (px |= 1 << Nx.Vb.Click), gx.onPlayerChangeBlock && (px |= 1 << Nx.Vb.ChangeBlock), gx.onPlayerDropItem && (px |= 1 << Nx.Vb.DropItem);
          return px
        }(xx);
        (0 !== gx || this.hooksSet) && ((0, Nx.If)(px, 0, gx) ? this.hooksSet = 0 !== gx : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const xx = this.cmd;
        xx && !this.stopped() && this.customButtons.write(xx)
      }
      writePromptWatch() {
        const xx = this.cmd,
          px = this.promptWatch;
        px !== this.promptWatchSent && xx && !this.stopped() && (0, Nx.eg)(xx, 0, PP[px]) && (this.promptWatchSent = px)
      }
      writePublicLobby(xx) {
        const px = this.cmd;
        px && xx !== this.writtenPublicLobby && ((0, Nx.Sf)(px, 0, xx ? 1 : 0) ? this.writtenPublicLobby = xx : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(xx) {
        const px = this.cmd;
        px && ((0, Nx.Lf)(px, 0, null === xx ? 0 : 1, null === xx ? gP : pP.encode(xx)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(xx) {
        const px = this.generation;
        for (const Zx of this.owners) {
          if (px !== this.generation) break;
          try {
            const px = xx(Zx);
            if (void 0 !== px) return px
          } catch (gx) {
            this.Fs(gx)
          }
        }
      }
      Ak(xx, px) {
        this.guard((() => {
          bx.m.Ak(xx, px)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (xx) {
          this.Fs(xx)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (xx) {
          this.Fs(xx)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = Tx.s.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const xx = this.owners;
        let px;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (Zx) {
          px = Zx
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (Zx) {
          px ??= Zx
        }
        this.round(xx, fP, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (Zx) {
          px ??= Zx
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (Zx) {
          px ??= Zx
        }
        const gx = this.options.onSessionEnd;
        if (gx) try {
          gx()
        } catch (Zx) {
          this.onError(Zx)
        }
        void 0 !== px && this.Fs(px)
      }
      round(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = this.generation;
        for (const Ux of xx) {
          if (Zx !== this.generation) break;
          try {
            px(Ux)
          } catch (Px) {
            gx ? this.onError(Px) : this.Fs(Px)
          }
        }
      }
      guard(xx) {
        try {
          xx()
        } catch (px) {
          this.Fs(px)
        }
      }
    }

    function bP(xx) {
      return xx === Nx.Ac ? null : String(xx)
    }

    function FP(xx) {
      xx.Hs(ax.Bd)
    }

    function fP(xx) {
      var px;
      null === (px = xx.onClose) || void 0 === px || px.call(xx)
    }

    function zP(xx, px) {
      xx.watch((() => {
        const gx = function(xx) {
          const px = [],
            gx = Math.min(oZ, xx.length);
          for (let Px = 0; Px < gx; Px++) {
            var Zx;
            const gx = null === (Zx = xx.slot(Px)) || void 0 === Zx ? void 0 : Zx.typeObj,
              Ux = gx ? (0, hZ.gunTypeOf)(gx.id) : void 0;
            void 0 !== Ux && px.push(Tp[Ux])
          }
          return px
        }(xx);
        gx.length > 0 && (px.preload(gx.flatMap((xx => Gp(xx)))), px.preload(Gp(Cp)))
      }))
    }
    var kP = gx(42697),
      sP = gx(39790),
      aP = gx(6900),
      wP = gx(39831),
      NP = gx(39782),
      lP = gx(39819);

    function IP(xx) {
      const px = (0, sP.countDecodesAs)(new aP.Howl({
          src: [...(0, NP.w)(xx).src],
          pool: 15,
          preload: !1
        }), "sound"),
        gx = px.load.bind(px);
      return px.load = () => (px._preload = !0, (0, lP.f)(xx), gx()), px
    }

    function cP(xx, px, gx) {
      const Zx = xx.listener;
      if (Zx.positionX) vP(Zx.positionX, px, gx, 0), vP(Zx.positionY, px, gx, 1), vP(Zx.positionZ, px, gx, 2), vP(Zx.forwardX, px, gx, 3), vP(Zx.forwardY, px, gx, 4), vP(Zx.forwardZ, px, gx, 5), vP(Zx.upX, px, gx, 6), vP(Zx.upY, px, gx, 7), vP(Zx.upZ, px, gx, 8);
      else {
        let xx = !1;
        for (let Zx = 0; Zx < 9; Zx++) xx ||= px[Zx] !== gx[Zx];
        xx && (Zx.setPosition(px[0], px[1], px[2]), Zx.setOrientation(px[3], px[4], px[5], px[6], px[7], px[8]), gx.set(px))
      }
    }

    function vP(xx, px, gx, Zx) {
      px[Zx] !== gx[Zx] && (xx.value = px[Zx], gx[Zx] = px[Zx])
    }
    class dP {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(xx) {
        this.pose.set(xx);
        const px = aP.Howler.ctx;
        return !!px && (px !== this.watchedCtx && (this.watchedCtx = px, this.written.fill(Number.NaN), px.addEventListener("statechange", (() => {
          "running" === px.state && cP(px, this.pose, this.written)
        }))), "running" === px.state && cP(px, xx, this.written), !0)
      }
      muffle(xx) {
        (0, wP.d)(xx)
      }
      muffleSound(xx, px, gx) {
        (0, Yp.b)(xx, px, gx)
      }
    }
    var YP = gx(40056),
      qP = gx(42949);
    let hP = null,
      nP = null;

    function oP() {
      return null === hP && (hP = document.createElement("div"), hP.className = "WasmCameraLayer", hP.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(hP)), hP
    }

    function LP() {
      return nP ??= new qP.d(new YP.g(oP)), nP
    }

    function TP() {
      var xx;
      null === (xx = nP) || void 0 === xx || xx.clear(), CP(null)
    }

    function CP(xx) {
      Zx.e.get("scriptedCameraFacing") !== xx && Zx.e.set({
        scriptedCameraFacing: xx
      })
    }
    var HP = gx(11772),
      BP = gx(11705),
      eP = gx(42986),
      XP = gx(44972),
      yP = gx(5328);
    const DP = Object.entries(Nx.Tb).reduce(((xx, px) => {
      let [gx, Zx] = px;
      return xx[Zx] = gx, xx
    }), []);

    function JP(xx, px) {
      var gx;
      return 0 !== ((null !== (gx = xx.itemFlags[px]) && void 0 !== gx ? gx : 0) & Nx.jc.Stackable)
    }
    const QP = /^(0|[1-9][0-9]*)$/,
      KP = {
        displayName: (xx, px) => (0, hZ.displayNameOf)(px),
        description: (xx, px) => (0, hZ.descriptionOf)(px),
        type: (xx, px) => (0, hZ.itemTypeOf)(px),
        clipSize: (xx, px) => (0, hZ.clipSizeOf)(px),
        armourReduction: (xx, px) => (0, hZ.armourReductionOf)(px),
        scopeType: (xx, px) => (0, hZ.scopeTypeOf)(px),
        stackable: JP,
        harvestType: (xx, px) => DP[xx.blockHarvestTypes[px]],
        harvestLevel: (xx, px) => {
          const gx = xx.blockHarvestLevels[px];
          return gx === Nx.nc ? void 0 : gx
        },
        harvests: (xx, px) => {
          var gx;
          const Zx = null !== (gx = xx.itemHarvests[px]) && void 0 !== gx ? gx : 0;
          return 0 !== Zx ? DP[Zx] : void 0 === (0, hZ.harvestsNullLevelOf)(px) ? void 0 : null
        },
        level: (xx, px) => {
          var gx, Zx;
          const Px = null !== (gx = xx.itemLevels[px]) && void 0 !== gx ? gx : Nx.nc;
          return Px !== Nx.nc ? Px : null !== (Zx = (0, hZ.harvestsNullLevelOf)(px)) && void 0 !== Zx ? Zx : void 0
        }
      };

    function WP(xx, px, gx) {
      return OP(new Uint8Array(Math.floor(xx.length / px)), xx, px, gx)
    }

    function tP(xx, px, gx) {
      return OP(new Uint16Array(Math.floor(xx.length / px)), xx, px, gx)
    }

    function OP(xx, px, gx, Zx) {
      const Px = new DataView(px.buffer, px.byteOffset, px.byteLength);
      for (let Ux = 0; Ux < xx.length; Ux++) xx[Ux] = Zx(Px, Ux * gx);
      return xx
    }
    class VP {
      constructor(xx, px) {
        this.options = px, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = xx => {
          const px = this.idOf(xx);
          if (void 0 === px) throw new Error(`No item is named ${xx}, an item's root`);
          return px
        };
        const gx = px => {
            const gx = px();
            return new Uint8Array(xx.memory().buffer, xx.scratch(), gx).slice()
          },
          Zx = (new TextDecoder).decode(gx((() => xx.queries.itemNames()))).split("\n"),
          Px = gx((() => xx.queries.blockProps())),
          Ux = gx((() => xx.queries.itemProps()));
        this.props = {
          blockFlags: WP(Px, Nx.A.BYTES, Nx.A.flags),
          blockHarvestTypes: WP(Px, Nx.A.BYTES, Nx.A.harvestType),
          blockHarvestLevels: WP(Px, Nx.A.BYTES, Nx.A.harvestLevel),
          blockAttachedTops: tP(Px, Nx.A.BYTES, Nx.A.attachedTop),
          itemFlags: WP(Ux, Nx.mc.BYTES, Nx.mc.flags),
          itemHarvests: WP(Ux, Nx.mc.BYTES, Nx.mc.harvests),
          itemLevels: WP(Ux, Nx.mc.BYTES, Nx.mc.level)
        }, (0, yP.n)(Object.freeze(Zx)), (0, XP.e)()
      }
      idOf(xx) {
        if ("number" === typeof xx) return void 0 === (0, yP.g)(xx) ? void 0 : xx;
        const px = (0, yP.d)(xx);
        return void 0 === px && QP.test(xx) ? void 0 === (0, yP.g)(+xx) ? void 0 : +xx : px
      }
      getMetaInfo(xx) {
        if (!xx || xx === HP.e) return HP.g;
        const px = this.idOf(xx);
        if (void 0 === px) throw new Error(`Item ${xx} not found in registry`);
        return this.metaOf(px)
      }
      blockRootId(xx) {
        return 0 !== xx && void 0 !== (0, yP.g)(xx) ? this.metaOf(xx).rootId : xx
      }
      metaOf(xx) {
        return this.metas[xx] ??= (0, BP.m)((0, yP.g)(xx), xx, this.rootIdOf, (0, hZ.rootMetaDescOf)(xx))
      }
      getItemId(xx) {
        if (!xx || xx === HP.e) return 0;
        const px = this.idOf(xx);
        if (void 0 === px) throw new Error(`Invalid block name. You sent ${xx}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return px
      }
      getItemName(xx) {
        if (!xx || xx === HP.e) return HP.e;
        const px = this.idOf(xx);
        if (void 0 === px) throw new Error(`Item ${xx} not found in registry`);
        return (0, yP.g)(px)
      }
      blockNameToBlockId(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (xx === HP.e) return 0;
        let gx = this.idOf(xx);
        if (void 0 === gx || !this.isBlockId(gx)) {
          const px = xx.indexOf("|"),
            Zx = px > 0 ? (0, yP.d)(xx.slice(0, px)) : void 0;
          gx = void 0 !== Zx && this.isBlockId(Zx) && (0, hZ.rootMetaDescOf)(Zx) === xx ? Zx : void 0
        }
        if (void 0 !== gx) return gx;
        if (!px) throw new Error(`Invalid block name. You sent ${xx}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(xx) {
        return xx > 0 && xx < this.props.blockFlags.length
      }
      nameOfId(xx) {
        return 0 !== xx && (0, yP.g)(xx) || HP.e
      }
      itemType(xx) {
        const px = xx ? this.idOf(xx) : void 0;
        if (!px) return null;
        let gx = this.types.get(px);
        return void 0 === gx && (gx = Object.freeze({
          id: px,
          name: (0, yP.g)(px),
          meta: this.getMetaInfo(px),
          stackable: JP(this.props, px),
          type: (0, hZ.itemTypeNameOf)(px),
          clipSize: (0, hZ.clipSizeOf)(px),
          scopeType: (0, hZ.scopeTypeOf)(px),
          showsAimingUi: (0, hZ.showsAimingUi)(px)
        }), this.types.set(px, gx)), gx
      }
      getItemStat(xx, px) {
        if (eP.c.has(px)) {
          const gx = "minChargeStateToUse" === px ? this.getMetaInfo(xx).rootName : this.getItemName(xx),
            Zx = this.options.get((0, eP.d)(gx, px));
          if (null !== Zx && void 0 !== Zx) return Zx
        }
        return this.defaultStat(xx, px, this.statOf(px))
      }
      getDisplayName(xx) {
        return this.getItemStat(xx, "displayName")
      }
      getDefaultItemStat(xx, px) {
        return this.defaultStat(xx, px, this.statOf(px))
      }
      statOf(xx) {
        const px = KP[xx];
        return void 0 === px && function(xx, px) {
          throw new Error(`ClientApi.${xx} is not available yet in the wasm client (${px})`)
        }(`getItemStat("${xx}")`, `a table of the stat: the wasm client answers ${Object.keys(KP).join(", ")}`), px
      }
      defaultStat(xx, px, gx) {
        const Zx = this.idOf(xx),
          Px = void 0 === Zx ? void 0 : gx(this.props, Zx);
        return null !== Px && void 0 !== Px || "displayName" !== px ? Px : this.getItemName(xx)
      }
      getClientOption(xx) {
        return this.options.get(xx)
      }
      getGunStats(xx) {
        return this.getClientOption(`${xx}GunStats`)
      }
      watchClientOption(xx, px) {
        return this.options.subscribe(xx, px)
      }
      isSolidBlockId(xx) {
        var px;
        return 0 !== ((null !== (px = this.props.blockFlags[xx]) && void 0 !== px ? px : 0) & Nx.y.Solid)
      }
      isStackableId(xx) {
        return JP(this.props, xx)
      }
      isFluidBlockId(xx) {
        var px;
        return 0 !== ((null !== (px = this.props.blockFlags[xx]) && void 0 !== px ? px : 0) & Nx.y.Fluid)
      }
      canPlaceOverBlockId(xx) {
        var px;
        return 0 !== ((null !== (px = this.props.blockFlags[xx]) && void 0 !== px ? px : 0) & Nx.y.PlaceOver)
      }
      attachedTopOf(xx) {
        var px;
        return null !== (px = this.props.blockAttachedTops[xx]) && void 0 !== px ? px : 0
      }
      isDroplessBlockId(xx) {
        return (0, hZ.dropsNothing)(xx)
      }
    }

    function MP(xx, px) {
      const gx = new Map;
      return (Zx, Px) => {
        const Ux = px.idOf(Zx),
          bx = void 0 === Ux ? null : (Zx => {
            let Px = gx.get(Zx);
            if (void 0 === Px) {
              const Ux = xx.queries.salvageRecipe(Zx),
                bx = new DataView(xx.memory().buffer, xx.scratch(), Ux),
                Fx = [];
              for (let xx = 0; xx + Nx.Cd.BYTES <= Ux; xx += Nx.Cd.BYTES) Fx.push(Object.freeze({
                item: px.nameOfId(Nx.Cd.item(bx, xx)),
                amt: Nx.Cd.amount(bx, xx)
              }));
              Px = 0 === Fx.length ? null : Object.freeze(Fx), gx.set(Zx, Px)
            }
            return Px
          })(Ux);
        if (null === bx || void 0 === Px) return bx;
        const Fx = Px <= 0 ? 1 : Px;
        return bx.map((xx => {
          let {
            item: px,
            amt: gx
          } = xx;
          return {
            item: px,
            amt: gx * Fx
          }
        }))
      }
    }
    var GP = gx(39516),
      SP = gx(36909),
      uP = gx(37087),
      iP = gx(11341),
      rP = gx(39961),
      mP = gx(43670),
      EP = gx(54508);
    const jP = -1,
      RP = new Uint8Array(0),
      AP = new TextEncoder;

    function xU(xx) {
      if (null === xx) return null;
      const px = AP.encode(xx);
      return px.byteLength < ax.Oc ? px : px.subarray(0, ax.Oc - 1)
    }
    class pU {
      constructor(xx) {
        this.deps = xx, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = jP, this.keyframesSettled = !1, this.reloadFrom = jP
      }
      reloadKeyframes() {
        var xx, px;
        this.keyframesVersion = jP, this.reloadFrom = null !== (xx = null === (px = this.view()) || void 0 === px ? void 0 : px.version) && void 0 !== xx ? xx : jP
      }
      setPlayback(xx) {
        const px = 1 === this.deps.core.MFx(xx);
        return px && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = jP, this.reloadFrom = jP), px
      }
      async open(xx, px) {
        const gx = await this.deps.replay.open(xx, px);
        return "opening" === gx && (this.reloadKeyframes(), this.deps.recorder.prefetch()), gx
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(xx)), px)
      }
      setSpeed(xx) {
        this.deps.replay.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.replay.setCameraMode(EP.c.indexOf(xx))
      }
      view() {
        var xx;
        const px = Nx.s.replayViewPtr(this.deps.apiView(), 0);
        if (0 === px) return this.lastView = null, null;
        const gx = new DataView(this.deps.buffer(), px, Nx.sd.BYTES),
          Zx = Nx.sd.version(gx, 0),
          Px = this.lastView;
        if (null !== Px && Px.version === Zx) return Px;
        const Ux = Nx.sd.markIn(gx, 0),
          bx = {
            version: Zx,
            state: Nx.sd.state(gx, 0),
            cameraMode: null !== (xx = EP.c[Nx.sd.cameraMode(gx, 0)]) && void 0 !== xx ? xx : "recording",
            Hs: Nx.sd.Hs(gx, 0),
            totalTicks: Nx.sd.totalTicks(gx, 0),
            speed: Nx.sd.speed(gx, 0),
            mark: Ux === Nx.pd ? null : {
              inTick: Ux,
              outTick: Nx.sd.markOut(gx, 0)
            },
            editVersion: Nx.sd.editVersion(gx, 0)
          };
        return this.lastView = bx, bx
      }
      keyframes() {
        const xx = this.view();
        if (null === xx) return [];
        xx.version !== this.reloadFrom && (this.reloadFrom = jP);
        const px = this.reloadFrom === jP && xx.state !== ax.nd.Cropping && xx.state !== ax.nd.None,
          gx = px ? xx.editVersion : xx.version;
        if (gx === this.keyframesVersion && px === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: Zx
        } = this.deps, Px = Zx.LFx(), Ux = Zx.lc(), bx = [];
        if (0 !== Ux && Px > 0) {
          const xx = new DataView(this.deps.buffer(), Ux, Px * ax.Hc);
          for (let px = 0; px < Px; px++) {
            const gx = px * ax.Hc,
              Zx = px => xx.getFloat64(gx + px, !0);
            bx.push({
              Hs: xx.getUint32(gx + ax.Lc, !0),
              position: [Zx(ax.Kc), Zx(ax.Kc + 8), Zx(ax.Kc + 16)],
              direction: [Zx(ax.Ic), Zx(ax.Ic + 8), Zx(ax.Ic + 16)],
              easing: [Zx(ax.Jc), Zx(ax.Jc + 8), Zx(ax.Jc + 16), Zx(ax.Jc + 24)]
            })
          }
        }
        return this.keyframesVersion = gx, this.keyframesSettled = px, this.lastKeyframes = bx, bx
      }
      addKeyframe() {
        const xx = this.deps.apiView(),
          px = [Nx.s.eye(xx, 0, 0), Nx.s.eye(xx, 0, 1), Nx.s.eye(xx, 0, 2)];
        return this.deps.replay.addKeyframe(px, function(xx, px) {
          const gx = Math.cos(px);
          return [gx * Math.sin(xx), -Math.sin(px), gx * Math.cos(xx)]
        }(Nx.s.heading(xx, 0), Nx.s.pitch(xx, 0)))
      }
      setKeyframe(xx) {
        return this.deps.replay.setKeyframe(xx.Hs, Float64Array.from([...xx.position, ...xx.direction, ...xx.easing]))
      }
      moveKeyframe(xx, px) {
        return this.deps.replay.moveKeyframe(xx, px)
      }
      deleteKeyframes(xx, px) {
        return this.deps.replay.deleteKeyframes(xx, px)
      }
      setMark(xx) {
        var px, gx;
        return this.deps.replay.setMark(null !== (px = null === xx || void 0 === xx ? void 0 : xx.inTick) && void 0 !== px ? px : -1, null !== (gx = null === xx || void 0 === xx ? void 0 : xx.outTick) && void 0 !== gx ? gx : -1)
      }
      crop(xx, px) {
        const gx = this.deps.replay.crop(xx, px);
        return gx && this.reloadKeyframes(), gx
      }
      save(xx) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(xx)
      }
      recorderControl(xx) {
        this.deps.recorder.control(xx)
      }
      recorderPrefs(xx, px) {
        this.deps.recorder.prefs(xx, px)
      }
      recorderOption(xx, px) {
        const gx = this.deps.cmd();
        return null !== gx && (0, Nx.qf)(gx, 0, xx, null === px ? RP : AP.encode(px))
      }
      recordFlyingText(xx, px, gx, Zx) {
        const Px = this.deps.cmd(),
          Ux = Math.max(0, Math.min(4294967295, Math.round(Zx)));
        return null !== Px && (0, Nx.kf)(Px, 0, px, gx, Ux, AP.encode(xx))
      }
      recordPlayerKilled(xx, px, gx, Zx) {
        const Px = this.deps.cmd();
        return null !== Px && (0, Nx.rf)(Px, 0, xx, px, Math.max(0, gx), AP.encode(Zx))
      }
      recordKillfeed(xx, px, gx) {
        var Zx, Px;
        const Ux = this.deps.cmd(),
          bx = function(xx) {
            const px = xx.reduce(((xx, px) => {
                var gx;
                return xx + wZ.zb + (null !== (gx = null === px || void 0 === px ? void 0 : px.byteLength) && void 0 !== gx ? gx : 0)
              }), 0),
              gx = new Uint8Array(px),
              Zx = new DataView(gx.buffer);
            let Px = 0;
            for (const bx of xx) {
              var Ux;
              Zx.setUint16(Px, null !== (Ux = null === bx || void 0 === bx ? void 0 : bx.byteLength) && void 0 !== Ux ? Ux : ax.Oc, !0), Px += wZ.zb, null !== bx && (gx.set(bx, Px), Px += bx.byteLength)
            }
            return gx
          }([xU(xx.name), xU(xx.colour), xU(px.name), xU(px.colour), xU(gx)]);
        return null !== Ux && (0, Nx.nf)(Ux, 0, null !== (Zx = xx.id) && void 0 !== Zx ? Zx : Nx.Dc, null !== (Px = px.id) && void 0 !== Px ? Px : Nx.Dc, bx)
      }
      recorderSession(xx, px) {
        this.deps.recorder.session({
          session: px,
          lobbyType: xx.lobbyType,
          game: xx.gameNameWithVariation,
          lobby: xx.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.qFx()
      }
      filePartDone(xx, px) {
        this.deps.recorder.filePartDone(xx, px)
      }
      fileDone(xx) {
        this.deps.recorder.fileDone(xx)
      }
    }
    const gU = -2147483648;
    class ZU {
      constructor(xx) {
        var px;
        this.deps = xx, this.state = qZ.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (px = xx.now) && void 0 !== px ? px : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var xx, px, gx;
        return null === (xx = null === (px = (gx = this.deps).live) || void 0 === px ? void 0 : px.call(gx)) || void 0 === xx || xx
      }
      activated(xx) {
        var px, gx;
        this.live && (this.viewerShown(!0 === (null === (px = (gx = this.deps).viewerOpen) || void 0 === px ? void 0 : px.call(gx))), this.deps.client.recorderSession(xx, (0, EP.d)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var xx, px;
        this.live && (this.state.recording || !0 !== (null === (xx = (px = this.deps).viewerOpen) || void 0 === xx ? void 0 : xx.call(px))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(ax._c.ToggleRecording)) : this.deps.notify(iP.c.appCantSave) : this.deps.notify(iP.c.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(ax._c.SaveClip) : this.deps.notify(iP.c.appCantSave) : this.deps.notify(iP.c.clippingNotOn)
      }
      viewerShown(xx) {
        this.live && this.deps.client.recorderControl(xx ? ax._c.ViewerOpened : ax._c.ViewerClosed)
      }
      setPrefs(xx, px) {
        if (this.live) {
          const gx = xx && this.deps.canDownload();
          gx && this.releaseOptions(), this.deps.client.recorderPrefs(gx, px)
        }
      }
      setAllOptions(xx) {
        var px;
        this.live && (null === (px = this.heldOptions) || void 0 === px || px.clear(), xx.forEach(((xx, px) => {
          this.sendOption(px, xx)
        })))
      }
      setOption(xx, px) {
        this.live && (this.heldOptions ? this.heldOptions.set(xx, px) : this.sendOption(xx, px))
      }
      releaseOptions() {
        const xx = this.heldOptions;
        if (xx) {
          this.heldOptions = null;
          for (const [px, gx] of xx) this.sendOption(px, gx)
        }
      }
      sendOption(xx, px) {
        var gx;
        this.deps.client.recorderOption(xx, void 0 === px || null === px ? null : null !== (gx = JSON.stringify(px)) && void 0 !== gx ? gx : null)
      }
      recordFlyingText(xx, px, gx, Zx) {
        this.live && this.deps.client.recordFlyingText(xx, px, gx, Zx)
      }
      recordPlayerKilled(xx, px, gx, Zx) {
        this.live && this.deps.client.recordPlayerKilled(xx, px, gx, Zx)
      }
      recordKillfeed(xx, px, gx) {
        this.live && this.deps.client.recordKillfeed(xx, px, gx)
      }
      Hs() {
        let xx = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, xx = {
            ...xx,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const px = Math.floor((this.now() - this.recordingSince) / 1e3);
          px !== xx.seconds && (xx = {
            ...xx,
            seconds: px
          })
        }
        this.set(xx)
      }
      onEvent(xx) {
        var px, gx;
        const {
          notify: Zx
        } = this.deps, Px = iP.c;
        switch (xx.what) {
          case ax.Zc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), Zx(Px.recordingStarted);
            break;
          case ax.Zc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && Zx(Px.recordingStopped), this.saveState(ax.id.Recording, "saving");
            break;
          case ax.Zc.RecordingDiscarded:
            this.stopRecording(), Zx(Px.recordingDiscarded);
            break;
          case ax.Zc.RecordingTurnedOff:
            this.stopRecording(), Zx(Px.recordingTurnedOff);
            break;
          case ax.Zc.LimitReached:
            this.deps.canDownload() && Zx(Px.limitReached);
            break;
          case ax.Zc.ClipSaved:
            this.saveState(ax.id.Clip, "saving");
            break;
          case ax.Zc.ClipEmpty:
            Zx(Px.clipEmpty);
            break;
          case ax.Zc.ClippingNotOn:
            Zx(Px.clippingNotOn);
            break;
          case ax.Zc.Disallowed:
            Zx(Px.disallowed);
            break;
          case ax.Zc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case ax.Zc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case ax.Zc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case ax.Zc.SaveBusy:
            null === (px = (gx = this.deps).onSaveState) || void 0 === px || px.call(gx, xx.kind, "busy"), Zx(Px.saveBusy);
            break;
          case ax.Zc.CloseViewerFirst:
            Zx(Px.closeViewerFirst)
        }
      }
      fileReady(xx, px) {
        if (!this.deps.canDownload()) return this.saveState(xx, "failed"), void this.deps.notify(iP.c.appCantSave);
        this.deps.download(px), this.saveState(xx, "done"), this.deps.notify(xx === ax.id.Clip ? iP.c.clipSaved : iP.c.recordingSaved)
      }
      failed(xx) {
        this.saveState(xx, "failed"), this.deps.notify(xx === ax.id.Clip ? iP.c.clipFailed : iP.c.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(qZ.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(xx, px) {
        var gx, Zx;
        null === (gx = (Zx = this.deps).onSaveState) || void 0 === gx || gx.call(Zx, xx, px)
      }
      set(xx) {
        xx !== this.state && (this.state = xx, this.deps.onState(xx))
      }
    }
    const PU = new TextDecoder;

    function UU(xx, px, gx, Zx) {
      const Px = [];
      for (let Ux = 0; Ux < Zx; Ux++) {
        if (px + wZ.zb > gx) return null;
        const Zx = xx.getUint16(px, !0);
        if (px += wZ.zb, Zx !== ax.Oc) {
          if (px + Zx > gx) return null;
          Px.push(PU.decode(new Uint8Array(xx.buffer, xx.byteOffset + px, Zx))), px += Zx
        } else Px.push(null)
      }
      return px === gx ? Px : null
    }

    function bU(xx, px) {
      let gx = new DataView(new ArrayBuffer(0)),
        Zx = !0;
      const Px = {
        replayFailed: (px, gx, Zx) => {
          xx.replayFailed({
            reason: px,
            code: gx,
            version: Zx
          })
        },
        replayOption: (px, Px, Ux, bx) => {
          const Fx = function(xx, px, gx, Zx) {
            switch (px) {
              case ax.jd.Cleared:
                return 0 === Zx ? null : void 0;
              case ax.jd.Text:
                return PU.decode(new Uint8Array(xx.buffer, xx.byteOffset + gx, Zx));
              case ax.jd.Int:
                return Zx === Int32Array.BYTES_PER_ELEMENT ? xx.getInt32(gx, !0) : void 0;
              case ax.jd.Double:
                return Zx === Float64Array.BYTES_PER_ELEMENT ? xx.getFloat64(gx, !0) : void 0;
              default:
                return
            }
          }(gx, Px, Ux, bx);
          void 0 !== Fx ? xx.replayOption({
            key: px,
            value: Fx
          }) : Zx = !1
        },
        replayUiEvent: (px, Px, Ux, bx, Fx, fx) => {
          const zx = function(xx, px, gx, Zx, Px, Ux, bx) {
            const Fx = Ux + bx;
            switch (px) {
              case ax.md.FlyingText: {
                const bx = UU(xx, Ux, Fx, 1);
                return null !== bx && null !== bx[0] ? {
                  what: px,
                  AZ: gx,
                  RZ: Zx,
                  angle: Px,
                  contentJson: bx[0]
                } : null
              }
              case ax.md.PlayerKilled: {
                const Zx = UU(xx, Ux, Fx, 3);
                return Zx ? {
                  what: px,
                  killstreak: gx,
                  dead: Zx[0],
                  killer: Zx[1],
                  withItem: Zx[2]
                } : null
              }
              case ax.md.Killfeed: {
                const gx = UU(xx, Ux, Fx, 7);
                return gx ? {
                  what: px,
                  killerId: gx[0],
                  killerName: gx[1],
                  killerColour: gx[2],
                  victimId: gx[3],
                  victimName: gx[4],
                  victimColour: gx[5],
                  withItem: gx[6]
                } : null
              }
              default:
                return null
            }
          }(gx, px, Px, Ux, bx, Fx, fx);
          null !== zx ? xx.replayUiEvent(zx) : Zx = !1
        },
        replayFilePart: (gx, Px, Ux, bx) => {
          const Fx = px();
          Ux + bx > Fx.byteLength ? Zx = !1 : xx.filePart(gx, Px, new Uint8Array(Fx, Ux, bx).slice())
        },
        replayFileReady: (px, gx, Zx, Px) => {
          xx.fileReady({
            save: px,
            kind: gx,
            parts: Zx,
            bytes: Px
          })
        },
        recorderEvent: (px, gx, Zx) => {
          xx.recorderEvent({
            what: px,
            kind: gx,
            save: Zx
          })
        },
        replayOpened: (px, Zx, Px) => {
          xx.replayOpened(PU.decode(new Uint8Array(gx.buffer, gx.byteOffset + Zx, Px)))
        }
      };
      return (xx, px, Ux, bx) => !(xx < ax.ab.ReplayFailed || xx > ax.ab.RecorderEvent) && (gx = px, Zx = !0, (0, Nx.Pd)(xx, px, Ux, bx, Px) && Zx)
    }

    function FU(xx) {
      let px = null;
      const gx = bU(xx, (() => {
        if (null === px) throw new Error("a recorder event read outside recorderEventReader's call");
        return px.buffer
      }));
      return (xx, Zx) => {
        px = Zx;
        try {
          ! function(xx, px) {
            const gx = xx.slice(),
              Zx = new DataView(gx.buffer);
            for (let Px = 0; Px < gx.byteLength;) {
              if (Px + ax.Z > gx.byteLength) throw new Error(`the recorder module's events end mid-head at ${Px}`);
              const xx = Zx.getUint32(Px, !0),
                Ux = 65535 & xx,
                bx = xx >>> 16,
                Fx = Px + ax.Z;
              if (Fx + bx > gx.byteLength || !px(Ux, Zx, Fx, bx)) throw new Error(`the recorder module wrote a malformed event ${Ux} (${bx} bytes) at ${Px}`);
              Px = Fx + (0, ax.Ee)(bx)
            }
          }(xx, gx)
        } finally {
          px = null
        }
      }
    }
    class fU {
      constructor(xx, px) {
        this.acks = xx, this.handlers = px, this.parts = new Map
      }
      onPart(xx, px, gx) {
        let Zx = this.parts.get(xx);
        Zx || (Zx = [], this.parts.set(xx, Zx)), Zx[px] = gx, this.acks.filePartDone(xx, px)
      }
      onReady(xx) {
        var px;
        const gx = null !== (px = this.parts.get(xx.save)) && void 0 !== px ? px : [];
        this.parts.delete(xx.save);
        const Zx = function(xx, px, gx) {
          if (xx.length !== px) return null;
          let Zx = 0;
          for (let bx = 0; bx < px; bx++) {
            if (void 0 === xx[bx]) return null;
            Zx += xx[bx].byteLength
          }
          if (Zx !== gx) return null;
          if (1 === px) return xx[0];
          const Px = new Uint8Array(gx);
          let Ux = 0;
          for (const bx of xx) Px.set(bx, Ux), Ux += bx.byteLength;
          return Px
        }(gx, xx.parts, xx.bytes);
        this.acks.fileDone(xx.save), null === Zx ? this.handlers.fileIncomplete(xx.save, xx.kind) : this.handlers.fileReady(xx.save, xx.kind, Zx)
      }
      onDiscarded(xx) {
        this.parts.delete(xx)
      }
    }

    function zU() {
      return gx.e(81).then((() => gx(67593)))
    }
    class kU {
      constructor(xx) {
        var px;
        this.deps = xx, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: gx
        } = xx;
        this.recorder = new ZU({
          client: gx,
          live: () => {
            var xx;
            return !0 !== (null === (xx = this.viewer) || void 0 === xx ? void 0 : xx.inPlayback)
          },
          viewerOpen: xx.viewerOpen,
          notify: xx.notify,
          download: px => {
            var gx;
            null === (gx = xx.download) || void 0 === gx || gx.call(xx, px)
          },
          canDownload: null !== (px = xx.canDownload) && void 0 !== px ? px : () => !0,
          onState: xx.onRecorderState,
          onSaveState: xx.onSaveState
        }), this.parts = new fU(gx, {
          fileReady: (xx, px, gx) => {
            var Zx;
            px === ax.id.Edited ? null === (Zx = this.viewer) || void 0 === Zx || Zx.saveDone(gx) : this.recorder.fileReady(px, gx)
          },
          fileIncomplete: (xx, px) => {
            this.saveFailed(px)
          }
        });
        const Zx = {
          replayFailed: xx => {
            var px;
            null === (px = this.viewer) || void 0 === px || px.onFailed(xx)
          },
          replayOption: px => {
            var gx;
            null === (gx = xx.onReplayOption) || void 0 === gx || gx.call(xx, px)
          },
          replayUiEvent: px => {
            var gx;
            null === (gx = xx.onReplayUiEvent) || void 0 === gx || gx.call(xx, px)
          },
          filePart: (xx, px, gx) => {
            this.parts.onPart(xx, px, gx)
          },
          fileReady: xx => {
            this.parts.onReady(xx)
          },
          replayOpened: px => {
            var gx;
            null === (gx = xx.onReplayOpened) || void 0 === gx || gx.call(xx, px)
          },
          recorderEvent: xx => {
            var px;
            switch (xx.what) {
              case ax.Zc.FileDiscarded:
                this.parts.onDiscarded(xx.save);
                break;
              case ax.Zc.SaveFailed:
                this.saveFailed(xx.kind);
                break;
              case ax.Zc.SaveBusy:
                if (null !== (px = this.viewer) && void 0 !== px && px.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(xx);
                break;
              default:
                this.recorder.onEvent(xx)
            }
          }
        };
        this.sink = function(xx, px) {
          return {
            onReplayEvent: bU(xx, px)
          }
        }(Zx, xx.buffer), this.recorderEvents = FU(Zx)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var xx;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (xx = this.deps.loadViewer) && void 0 !== xx ? xx : zU)().catch((xx => {
          throw this.viewerChunk = null, xx
        })), this.viewerChunk.then((xx => (this.viewer ??= new xx.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var xx, px;
            null === (xx = (px = this.deps).onViewerChange) || void 0 === xx || xx.call(px)
          }
        }), this.viewer))))
      }
      activated(xx) {
        this.recorder.activated(xx)
      }
      afterFrame(xx) {
        try {
          xx > 0 && this.recorder.Hs()
        } finally {
          var px;
          null === (px = this.viewer) || void 0 === px || px.afterFrame()
        }
      }
      end() {
        var xx;
        null === (xx = this.viewer) || void 0 === xx || xx.end()
      }
      saveFailed(xx) {
        var px;
        xx === ax.id.Edited ? null === (px = this.viewer) || void 0 === px || px.saveFailed(!1) : this.recorder.failed(xx)
      }
    }
    var sU = gx(44695),
      aU = gx(44714),
      wU = gx(6832),
      NU = gx(44862);
    class lU {
      constructor(xx) {
        this.deps = xx, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(xx, px) {
        if (!this.deps.live() || 0 === xx && 0 === px) return;
        const gx = (0, Vx.t)(0, performance.now()),
          Zx = this.deps.dragScale();
        (0, NU.i)((() => {
          (0, Vx.B)(ax.Cb.MouseDown, 0, 0, 0, gx), (0, Vx.B)(ax.Cb.MouseMove, 0, xx * Zx, px * Zx, 0), (0, Vx.B)(ax.Cb.MouseUp, 0, 0, 0, gx)
        }))
      }
      move(xx) {
        var px, gx;
        this.analogue[0] = null !== (px = null === xx || void 0 === xx ? void 0 : xx.x) && void 0 !== px ? px : 0, this.analogue[1] = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.y) && void 0 !== gx ? gx : 0, this.send()
      }
      holdVertical(xx, px) {
        const gx = "freeCamUp" === xx ? Nx.Mb.Up : Nx.Mb.Down;
        this.keys = px ? this.keys | gx : this.keys & ~gx, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const xx = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== xx && !(0, Nx.oe)(xx, 0, this.analogue, this.keys)
      }
    }
    var IU = gx(5646),
      cU = gx(1240),
      vU = gx(967),
      dU = gx(110),
      YU = gx(36863),
      qU = gx(1220),
      hU = gx(11221);

    function nU() {
      const xx = Zx.e.get("clientEscMenuOptions"),
        px = (0, cU.D)(xx);
      return {
        mouse: (0, dU.isMobile)() ? px : xx.mouseSensitivity,
        touch: px,
        fovPercent: (0, cU.n)(xx)
      }
    }

    function oU() {
      const xx = Zx.e.get("clientEscMenuOptions"),
        px = Zx.e.get("isTouchScreen") ? (0, cU.D)(xx) : xx.mouseSensitivity,
        gx = nU().mouse;
      return gx > 0 ? px / gx : 1
    }

    function LU(xx) {
      const px = () => {
        xx.setSoundPrefs(Zx.e.get("soundVolume"), Zx.e.get("soundOnFromAd"))
      };
      let gx = null;
      const Px = () => {
        const {
          showFog: px,
          enableLighting: Px,
          fogChunkDistance: Ux,
          chunkFadeIn: bx
        } = Zx.e.get("clientEscMenuOptions"), Fx = {
          showFog: px,
          lighting: Px,
          fogChunks: Ux,
          chunkFade: bx,
          cellLight: (0, IU.l)("cellLight") ? (0, IU.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        gx && (0, ax.oe)(gx) === (0, ax.oe)(Fx) && gx.fogChunks === Ux || (gx = Fx, xx.setEnvPrefs(gx))
      };
      let Ux = null;
      const Fx = () => {
        const px = function() {
          const xx = Zx.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: Zx.e.get("areNametagsHidden"),
            crouchToggle: xx.crouchIsToggle,
            bhopDisabled: xx.disableBunnyHopping,
            disableBobbing: xx.disableBobbing,
            hitFreezeOff: !xx.hitFreeze,
            hitFreezeFull: xx.hitFreezeFull,
            ezTowering: xx.ezTowering ? (0, vU.f)() : null,
            ezBridging: xx.ezBridging,
            showChunkBorders: xx.showChunkBorders,
            touchWalk: !(0, hU.d)(),
            edgeGuard: xx.touchEdgeGuard,
            edgeGuardLong: (0, qU.e)(),
            nametagCutDistance: (0, YU.g)()
          }
        }();
        (0, Cx.qe)(Ux, px) || (Ux = px, xx.setUiPrefs(px))
      };
      let fx = null;
      const zx = () => {
        const px = nU();
        (0, Cx.qe)(fx, px) || (fx = px, xx.setLookPrefs(px))
      };
      px(), Px(), Fx(), zx();
      const kx = [(0, bx.n)("appManagerUpdated|soundVolume", px), (0, bx.n)("appManagerUpdated|soundOnFromAd", px), (0, bx.n)("appManagerUpdated|clientEscMenuOptions", (() => {
        Px(), Fx(), zx()
      })), (0, bx.n)(hU.b, Fx), (0, bx.n)("appManagerUpdated|enabledDebugFeatures", Px), (0, bx.n)("appManagerUpdated|areNametagsHidden", Fx), (0, bx.n)("appManagerUpdated|showDistantNametags", Fx), (0, cU.G)(zx)];
      return () => {
        for (const xx of kx) xx()
      }
    }
    var TU = gx(44826),
      CU = gx(44828);
    var HU = (0, CU.e)("lend"),
      BU = (0, CU.e)("starting"),
      eU = (0, CU.e)("generation"),
      XU = (0, CU.e)("end");
    class yU {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, XU, {
          value: DU
        }), Object.defineProperty(this, HU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, BU, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, eU, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, TU.c)(this, HU)[HU] || (0, TU.c)(this, BU)[BU]
      }
      async start(xx) {
        if (this.active) return "busy";
        const px = (0, TU.c)(this, eU)[eU];
        (0, TU.c)(this, BU)[BU] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, TU.c)(this, BU)[BU] = !1
        }
        if (px !== (0, TU.c)(this, eU)[eU]) return "refused";
        const gx = this.deps.beginSave();
        if (!gx) return "refused";
        const Zx = Number(BigInt.asUintN(32, xx)),
          Px = Number(BigInt.asUintN(32, xx >> 32n));
        let Ux = "refused";
        return this.deps.recorderCall(((xx, px) => {
          const bx = gx.editState,
            Fx = xx.stage(bx.length);
          0 !== Fx ? (new Uint8Array(px.buffer, Fx, bx.length).set(bx), xx.Lfx(gx.headLen, Zx, Px) && (Ux = "sealing")) : Ux = "tooLarge"
        }), !0), "sealing" !== Ux ? (gx.end(), Ux) : ((0, TU.c)(this, HU)[HU] = gx, "sealing")
      }
      beforeRecorderStep() {
        const xx = (0, TU.c)(this, HU)[HU];
        if (!xx) return null;
        let px = -1,
          gx = 0;
        if (!this.deps.recorderCall((xx => {
            px = xx.Tfx(), px > 0 && (gx = xx.Cfx())
          }))) return (0, TU.c)(this, XU)[XU](xx, "stopped");
        if (px < 0) return (0, TU.c)(this, XU)[XU](xx, "read");
        if (0 === px) return null;
        const Zx = xx.head(gx, px);
        let Px = !1;
        if (Zx && this.deps.recorderCall(((xx, gx) => {
            const Ux = xx.stage(px);
            0 !== Ux && (new Uint8Array(gx.buffer, Ux, px).set(Zx), Px = !0)
          }), !0), Px) return null;
        const Ux = xx.givenUp();
        this.deps.recorderCall((xx => {
          xx.Hfx()
        }));
        const bx = (0, TU.c)(this, XU)[XU](xx, Ux ? "givenUp" : "stopped");
        return Ux && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), bx
      }
      stop() {
        (0, TU.c)(this, eU)[eU]++;
        const xx = (0, TU.c)(this, HU)[HU];
        xx && (this.deps.recorderCall((xx => {
          xx.Hfx()
        })), (0, TU.c)(this, XU)[XU](xx, "stopped"))
      }
    }

    function DU(xx, px) {
      return (0, TU.c)(this, HU)[HU] = null, xx.end(), px
    }

    function JU(xx, px) {
      const gx = new Uint8Array(4),
        Zx = new DataView(gx.buffer);
      return Zx.setUint8(0, xx ? 1 : 0), Zx.setUint16(2, Math.max(0, Math.min(65535, Math.round(px))), !0), gx
    }

    function QU(xx, px) {
      return xx > function(xx) {
        return 16777216 + 314572.8 * Math.max(0, xx)
      }(px) + 33554432
    }
    let KU = null;

    function WU(xx) {
      return KU ??= async function(xx) {
        const px = xx.loadInFlight();
        px && await px.catch((() => {}));
        if (xx.trapped()) return "trapped";
        if (xx.busy() || !QU(xx.memoryBytes(), xx.clipSeconds())) return "gs";
        xx.unload();
        let gx = !1;
        try {
          gx = await xx.load()
        } catch {
          gx = !1
        }
        if (!gx) return xx.trapped() ? "trapped" : xx.DN() ? "DN" : "failed";
        return "recycled"
      }(xx).finally((() => {
        KU = null
      })), KU
    }
    const tU = "Replay recording couldn't load, so try again.",
      OU = "Replay recording stopped working, so reload the page to record replays again.",
      VU = new Set([ax._c.ToggleRecording, ax._c.SaveClip]);
    var MU = (0, CU.e)("bindings"),
      GU = (0, CU.e)("module"),
      SU = (0, CU.e)("memory"),
      uU = (0, CU.e)("trapped"),
      iU = (0, CU.e)("DN"),
      rU = (0, CU.e)("recycleDue"),
      mU = (0, CU.e)("loading"),
      EU = (0, CU.e)("generation"),
      jU = (0, CU.e)("viewDrawn"),
      RU = (0, CU.e)("clip"),
      AU = (0, CU.e)("session"),
      xb = (0, CU.e)("control"),
      pb = (0, CU.e)("deferred"),
      gb = (0, CU.e)("coreU8"),
      Zb = (0, CU.e)("coreU32"),
      Pb = (0, CU.e)("moduleU8"),
      Ub = (0, CU.e)("edited"),
      bb = (0, CU.e)("sendSession"),
      Fb = (0, CU.e)("checkNotInEvents"),
      fb = (0, CU.e)("clipping"),
      zb = (0, CU.e)("busy"),
      kb = (0, CU.e)("use"),
      sb = (0, CU.e)("ensureLoaded"),
      ab = (0, CU.e)("loadOnce"),
      wb = (0, CU.e)("recycleAfterStep"),
      Nb = (0, CU.e)("settleRecycle"),
      lb = (0, CU.e)("load"),
      Ib = (0, CU.e)("attach"),
      cb = (0, CU.e)("resendHeld"),
      vb = (0, CU.e)("recycle"),
      db = (0, CU.e)("send"),
      Yb = (0, CU.e)("unload"),
      qb = (0, CU.e)("dropModule"),
      hb = (0, CU.e)("coreBytes"),
      nb = (0, CU.e)("coreWords"),
      ob = (0, CU.e)("moduleBytes"),
      Lb = (0, CU.e)("loadFailed"),
      Tb = (0, CU.e)("call"),
      Cb = (0, CU.e)("guard"),
      Hb = (0, CU.e)("trapOn");
    class Bb {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, Hb, {
          value: xF
        }), Object.defineProperty(this, Cb, {
          value: Ab
        }), Object.defineProperty(this, Tb, {
          value: Rb
        }), Object.defineProperty(this, Lb, {
          value: jb
        }), Object.defineProperty(this, ob, {
          value: Eb
        }), Object.defineProperty(this, nb, {
          value: mb
        }), Object.defineProperty(this, hb, {
          value: rb
        }), Object.defineProperty(this, qb, {
          value: ib
        }), Object.defineProperty(this, Yb, {
          value: ub
        }), Object.defineProperty(this, db, {
          value: Sb
        }), Object.defineProperty(this, vb, {
          value: Gb
        }), Object.defineProperty(this, cb, {
          value: Mb
        }), Object.defineProperty(this, Ib, {
          value: Vb
        }), Object.defineProperty(this, lb, {
          value: Ob
        }), Object.defineProperty(this, Nb, {
          value: tb
        }), Object.defineProperty(this, wb, {
          value: Wb
        }), Object.defineProperty(this, ab, {
          value: Kb
        }), Object.defineProperty(this, sb, {
          value: Qb
        }), Object.defineProperty(this, kb, {
          value: Jb
        }), Object.defineProperty(this, zb, {
          value: Db
        }), Object.defineProperty(this, fb, {
          value: yb
        }), Object.defineProperty(this, Fb, {
          value: Xb
        }), Object.defineProperty(this, bb, {
          value: eb
        }), Object.defineProperty(this, MU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, GU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, uU, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, iU, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, EU, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, jU, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, RU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, AU, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, gb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Zb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Pb, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ub, {
          writable: !0,
          value: void 0
        }), (0, TU.c)(this, Ub)[Ub] = new yU({
          ensureLoaded: () => (0, TU.c)(this, sb)[sb](),
          recorderCall: (xx, px) => {
            px && (0, TU.c)(this, Fb)[Fb]("an edited save's stage");
            const gx = (0, TU.c)(this, Tb)[Tb](((px, gx) => (xx(px, gx), !0)));
            return null !== gx && void 0 !== gx && gx
          },
          beginSave: xx.beginSave,
          givenUp: xx.givenUp
        })
      }
      get active() {
        return null !== (0, TU.c)(this, GU)[GU]
      }
      get trapped() {
        return (0, TU.c)(this, uU)[uU]
      }
      get loading() {
        return null !== (0, TU.c)(this, mU)[mU]
      }
      prefetch() {
        (0, TU.c)(this, iU)[iU] || (0, TU.c)(this, uU)[uU] || (0, TU.c)(this, GU)[GU] || (0, TU.c)(this, mU)[mU] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, TU.c)(this, jU)[jU] = !0, (0, TU.c)(this, fb)[fb]() && (0, TU.c)(this, kb)[kb]()
      }
      prefs(xx, px) {
        (0, TU.c)(this, RU)[RU] = {
          on: xx,
          seconds: px
        }, (0, TU.c)(this, db)[db](ax.Xc.Prefs, JU(xx, px)), xx && (0, TU.c)(this, jU)[jU] && (0, TU.c)(this, kb)[kb]()
      }
      control(xx) {
        const px = function(xx) {
          return new Uint8Array([xx, 0, 0, 0])
        }(xx);
        if (VU.has(xx)) {
          if (!(0, TU.c)(this, uU)[uU]) return (0, TU.c)(this, GU)[GU] ? void(0, TU.c)(this, db)[db](ax.Xc.Control, px) : ((0, TU.c)(this, xb)[xb] = px, void(0, TU.c)(this, kb)[kb]());
          this.deps.failed(OU)
        } else(0, TU.c)(this, iU)[iU] || this.deps.coreCommand(ax.Xc.Control, px)
      }
      session(xx) {
        (0, TU.c)(this, AU)[AU] = xx, (0, TU.c)(this, bb)[bb](xx)
      }
      filePartDone(xx, px) {
        (0, TU.c)(this, db)[db](ax.Xc.FilePartDone, function(xx, px) {
          const gx = new Uint8Array(8),
            Zx = new DataView(gx.buffer);
          return Zx.setUint32(0, xx, !0), Zx.setUint32(4, px, !0), gx
        }(xx, px))
      }
      fileDone(xx) {
        return (0, TU.c)(this, db)[db](ax.Xc.FileDone, function(xx) {
          const px = new Uint8Array(4);
          return new DataView(px.buffer).setUint32(0, xx, !0), px
        }(xx)), (0, TU.c)(this, wb)[wb]()
      }
      saveEdited(xx) {
        return (0, TU.c)(this, Fb)[Fb]("saveEdited"), (0, TU.c)(this, Ub)[Ub].start(xx)
      }
      afterFrame() {
        if (!(0, TU.c)(this, GU)[GU]) return;
        "read" === (0, TU.c)(this, Ub)[Ub].beforeRecorderStep() && (0, TU.c)(this, wb)[wb]();
        const xx = (0, TU.c)(this, rU)[rU];
        (0, TU.c)(this, rU)[rU] = null;
        const px = (0, TU.c)(this, GU)[GU],
          gx = (0, TU.c)(this, SU)[SU];
        if (!px || !gx) return void(null === xx || void 0 === xx || xx.resolve((0, TU.c)(this, uU)[uU] ? "trapped" : "gs"));
        const {
          core: Zx
        } = this.deps, Px = Zx.dFx(2);
        let Ux, bx, Fx, fx, zx = 0,
          kx = 0;
        if (0 !== Px) {
          var sx, ax;
          const xx = (0, TU.c)(this, nb)[nb]();
          zx = null !== (sx = xx[Px >>> 2]) && void 0 !== sx ? sx : 0, kx = null !== (ax = xx[1 + (Px >>> 2)]) && void 0 !== ax ? ax : 0
        }
        try {
          if (kx > 0) {
            const xx = px.feed(kx);
            0 !== xx && (0, TU.c)(this, ob)[ob](gx).set((0, TU.c)(this, hb)[hb]().subarray(zx, zx + kx), xx)
          }
          Ux = px.step(), bx = px.Xfx(), Fx = px.yfx(), fx = px.Dfx()
        } catch (wx) {
          if (!(0, TU.c)(this, Hb)[Hb](wx)) throw null === xx || void 0 === xx || xx.resolve("gs"), wx;
          return void(null === xx || void 0 === xx || xx.resolve("trapped"))
        }
        if (Ux > 0) {
          const xx = Zx.cFx(2, Ux);
          0 !== xx && (0, TU.c)(this, hb)[hb]().set((0, TU.c)(this, ob)[ob](gx).subarray(bx, bx + Ux), xx)
        }
        if (Fx > 0) {
          (0, TU.c)(this, pb)[pb] = [];
          try {
            this.deps.events(new Uint8Array(gx.buffer, fx, Fx), gx)
          } catch (wx) {
            throw null === xx || void 0 === xx || xx.resolve("gs"), wx
          } finally {
            const xx = (0, TU.c)(this, pb)[pb];
            (0, TU.c)(this, pb)[pb] = null;
            for (const [px, gx] of xx)(0, TU.c)(this, db)[db](px, gx)
          }
        }
        if (!(0, TU.c)(this, fb)[fb]() && !(0, TU.c)(this, zb)[zb]()) return (0, TU.c)(this, Yb)[Yb](), void(null === xx || void 0 === xx || xx.resolve("gs"));
        null === xx || void 0 === xx || xx.resolve((0, TU.c)(this, vb)[vb]())
      }
      dispose() {
        (0, TU.c)(this, iU)[iU] = !0, (0, TU.c)(this, Yb)[Yb]()
      }
    }

    function eb(xx) {
      (0, TU.c)(this, db)[db](ax.Xc.Session, function(xx) {
        const px = new TextEncoder,
          gx = px.encode(xx.game).subarray(0, 65535),
          Zx = px.encode(xx.lobby).subarray(0, 65535),
          Px = new Uint8Array(22 + gx.length + 2 + Zx.length),
          Ux = new DataView(Px.buffer);
        Ux.setFloat64(0, xx.unixMs, !0), Ux.setBigUint64(8, BigInt.asUintN(64, xx.session), !0), Ux.setUint8(16, xx.lobbyType);
        let bx = 20;
        for (const Fx of [gx, Zx]) Ux.setUint16(bx, Fx.length, !0), Px.set(Fx, bx + 2), bx += 2 + Fx.length;
        return Px
      }({
        ...xx,
        unixMs: this.deps.unixNow()
      }))
    }

    function Xb(xx) {
      false
    }

    function yb() {
      var xx, px;
      return null !== (xx = null === (px = (0, TU.c)(this, RU)[RU]) || void 0 === px ? void 0 : px.on) && void 0 !== xx && xx
    }

    function Db() {
      const xx = (0, TU.c)(this, GU)[GU];
      let px = !0;
      if (xx) try {
        px = xx.busy()
      } catch (gx) {
        if (!(0, TU.c)(this, Hb)[Hb](gx)) throw gx
      }
      return px || (0, TU.c)(this, Ub)[Ub].active
    }
    async function Jb() {
      !(0, TU.c)(this, iU)[iU] && this.deps.allowed() ? await (0, TU.c)(this, sb)[sb]() : (0, TU.c)(this, xb)[xb] = null
    }

    function Qb() {
      return (0, TU.c)(this, uU)[uU] || (0, TU.c)(this, iU)[iU] ? Promise.resolve(!1) : (0, TU.c)(this, GU)[GU] ? Promise.resolve(!0) : ((0, TU.c)(this, mU)[mU] ??= (0, TU.c)(this, ab)[ab](), (0, TU.c)(this, mU)[mU])
    }
    async function Kb() {
      let xx = !1;
      try {
        return xx = await (0, TU.c)(this, lb)[lb](), xx
      } finally {
        xx || ((0, TU.c)(this, xb)[xb] = null), (0, TU.c)(this, mU)[mU] = null
      }
    }

    function Wb() {
      if (!(0, TU.c)(this, GU)[GU]) return Promise.resolve((0, TU.c)(this, uU)[uU] ? "trapped" : "gs");
      if (!(0, TU.c)(this, rU)[rU]) {
        let xx = () => {};
        const px = new Promise((px => {
          xx = px
        }));
        (0, TU.c)(this, rU)[rU] = {
          promise: px,
          resolve: xx
        }
      }
      return (0, TU.c)(this, rU)[rU].promise
    }

    function tb(xx) {
      const px = (0, TU.c)(this, rU)[rU];
      (0, TU.c)(this, rU)[rU] = null, null === px || void 0 === px || px.resolve(xx)
    }
    async function Ob() {
      let xx = (0, TU.c)(this, MU)[MU];
      if (!xx) {
        const px = (0, TU.c)(this, EU)[EU];
        try {
          xx = await this.deps.load()
        } catch (gx) {
          return px === (0, TU.c)(this, EU)[EU] && await (0, TU.c)(this, Lb)[Lb](gx), !1
        }
        if (px !== (0, TU.c)(this, EU)[EU]) return this.deps.unload(), !1;
        const Zx = xx,
          Px = (0, TU.c)(this, Cb)[Cb]((() => Zx.TFx()));
        if (void 0 === Px) return !1;
        const Ux = this.deps.core.CFx();
        if (Px !== Ux) return await (0, TU.c)(this, Lb)[Lb](new Error(`recorder port version ${Px}, the core's ${Ux}`)), !1;
        (0, TU.c)(this, MU)[MU] = xx
      }
      const px = xx;
      try {
        if (!(0, TU.c)(this, Cb)[Cb]((() => ((0, TU.c)(this, GU)[GU] = new px.Jfx, (0, TU.c)(this, SU)[SU] = px.Bfx(), !0)))) return !1;
        (0, TU.c)(this, cb)[cb]();
        const xx = (0, TU.c)(this, xb)[xb];
        return (0, TU.c)(this, xb)[xb] = null, xx && (0, TU.c)(this, db)[db](ax.Xc.Control, xx), (0, TU.c)(this, Ib)[Ib]()
      } catch (gx) {
        return (0, TU.c)(this, Yb)[Yb](), await (0, TU.c)(this, Lb)[Lb](gx), !1
      }
    }

    function Vb() {
      return this.deps.core.vFx(0), 1 === this.deps.core.vFx(1) || ((0, TU.c)(this, Yb)[Yb](), this.deps.failed(tU), !1)
    }

    function Mb() {
      (0, TU.c)(this, RU)[RU] && (0, TU.c)(this, db)[db](ax.Xc.Prefs, JU((0, TU.c)(this, RU)[RU].on, (0, TU.c)(this, RU)[RU].seconds)), (0, TU.c)(this, AU)[AU] && (0, TU.c)(this, bb)[bb]((0, TU.c)(this, AU)[AU])
    }

    function Gb() {
      return WU({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var xx, px;
          return null !== (xx = null === (px = (0, TU.c)(this, RU)[RU]) || void 0 === px ? void 0 : px.seconds) && void 0 !== xx ? xx : 0
        },
        trapped: () => (0, TU.c)(this, uU)[uU],
        busy: () => (0, TU.c)(this, zb)[zb](),
        loadInFlight: () => (0, TU.c)(this, mU)[mU],
        DN: () => (0, TU.c)(this, iU)[iU],
        unload: () => {
          (0, TU.c)(this, Yb)[Yb]()
        },
        load: () => (0, TU.c)(this, sb)[sb]()
      })
    }

    function Sb(xx, px) {
      (0, TU.c)(this, pb)[pb] ? (0, TU.c)(this, pb)[pb].push([xx, px]): (0, TU.c)(this, Tb)[Tb](((gx, Zx) => {
        const Px = gx.efx(px.length);
        0 !== Px && (new Uint8Array(Zx.buffer, Px, px.length).set(px), gx.command(xx, px.length))
      }))
    }

    function ub() {
      (0, TU.c)(this, EU)[EU]++, (0, TU.c)(this, Nb)[Nb]("gs"), (0, TU.c)(this, Ub)[Ub].stop(), this.deps.core.vFx(0), (0, TU.c)(this, qb)[qb](), (0, TU.c)(this, uU)[uU] || ((0, TU.c)(this, MU)[MU] = null, this.deps.unload())
    }

    function ib() {
      (0, TU.c)(this, Tb)[Tb]((xx => {
        xx.free()
      })), (0, TU.c)(this, GU)[GU] = null, (0, TU.c)(this, SU)[SU] = null, (0, TU.c)(this, Pb)[Pb] = null
    }

    function rb() {
      var xx;
      const px = this.deps.coreBuffer();
      return (null === (xx = (0, TU.c)(this, gb)[gb]) || void 0 === xx ? void 0 : xx.buffer) !== px && ((0, TU.c)(this, gb)[gb] = new Uint8Array(px)), (0, TU.c)(this, gb)[gb]
    }

    function mb() {
      var xx;
      const px = this.deps.coreBuffer();
      return (null === (xx = (0, TU.c)(this, Zb)[Zb]) || void 0 === xx ? void 0 : xx.buffer) !== px && ((0, TU.c)(this, Zb)[Zb] = new Uint32Array(px, 0, px.byteLength >>> 2)), (0, TU.c)(this, Zb)[Zb]
    }

    function Eb(xx) {
      var px;
      const gx = xx.buffer;
      return (null === (px = (0, TU.c)(this, Pb)[Pb]) || void 0 === px ? void 0 : px.buffer) !== gx && ((0, TU.c)(this, Pb)[Pb] = new Uint8Array(gx)), (0, TU.c)(this, Pb)[Pb]
    }
    async function jb(xx) {
      await this.deps.staleOr(xx, (() => {
        this.deps.failed(tU)
      }))
    }

    function Rb(xx) {
      const px = (0, TU.c)(this, GU)[GU],
        gx = (0, TU.c)(this, SU)[SU];
      if (px && gx) return (0, TU.c)(this, Cb)[Cb]((() => xx(px, gx)))
    }

    function Ab(xx) {
      if (!(0, TU.c)(this, uU)[uU]) try {
        return xx()
      } catch (px) {
        if (!(0, TU.c)(this, Hb)[Hb](px)) throw px;
        return
      }
    }

    function xF(xx) {
      return xx instanceof WebAssembly.RuntimeError && ((0, TU.c)(this, uU)[uU] = !0, (0, TU.c)(this, GU)[GU] = null, (0, TU.c)(this, SU)[SU] = null, (0, TU.c)(this, Pb)[Pb] = null, (0, TU.c)(this, MU)[MU] = null, (0, TU.c)(this, xb)[xb] = null, (0, TU.c)(this, Nb)[Nb]("trapped"), this.deps.core.vFx(0), (0, TU.c)(this, Ub)[Ub].stop(), this.deps.crash(this.deps.markTrapped(xx)), this.deps.failed(OU), !0)
    }
    var pF = gx(42376);
    const gF = new Map([
      ["skyblock", () => gx.e(66).then((() => gx(42374)))]
    ]);

    function ZF(xx) {
      const px = gF.get(xx);
      return px ? px().then((() => {
        const px = (0, pF.d)(xx);
        if (!px) throw new Error(`${xx}'s replay hook module registered no hook`);
        return px
      })) : null
    }
    class PF {
      constructor(xx) {
        this.deps = xx, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(xx) {
        if (this.pending.clear(), xx === this.game && null !== this.hook) return void(this.all = !0);
        const px = ++this.generation;
        this.game = xx, this.hook = null, this.all = !1;
        const gx = this.deps.loadHook(xx);
        null === gx || void 0 === gx || gx.then((xx => {
          px === this.generation && (this.hook = xx, this.all = !0)
        }), (xx => {
          px === this.generation && this.deps.onError(xx)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(xx) {
        null === this.hook || this.all || this.pending.set(xx, !0)
      }
      entityInfoChanged(xx) {
        null === this.hook || this.all || this.pending.has(xx) || this.pending.set(xx, !1)
      }
      flush(xx) {
        const {
          hook: px
        } = this;
        if (null === px || !xx || !this.all && 0 === this.pending.size) return;
        const gx = this.deps.cmd();
        if (null === gx) return;
        const {
          api: Zx
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: xx,
            count: px
          } = UZ(Zx, this.ids);
          this.ids = xx;
          for (let gx = 0; gx < px; gx++) this.pending.set(xx[gx], !0)
        }
        const Px = this.ids = bZ(this.ids, this.pending.size);
        let Ux = 0;
        for (const zx of this.pending.keys()) Px[Ux++] = zx;
        const bx = [],
          Fx = FZ(Zx, Px, Ux, ((xx, px) => {
            null !== px && bx.push({
              serverId: xx,
              info: px,
              spawned: !0 === this.pending.get(xx)
            })
          }));
        if (Fx) {
          this.pending.clear();
          for (const {
              serverId: xx,
              info: Zx,
              spawned: Px
            }
            of bx) try {
            px(Zx, {
              setFacingTolerance: px => {
                null === px && Px || Cg(gx, xx, px) || this.pending.set(xx, Px)
              }
            })
          } catch (fx) {
            this.deps.onError(fx)
          }
        }
      }
    }
    var UF = (0, CU.e)("bindings"),
      bF = (0, CU.e)("module"),
      FF = (0, CU.e)("memory"),
      fF = (0, CU.e)("trapped"),
      zF = (0, CU.e)("generation"),
      kF = (0, CU.e)("loading"),
      sF = (0, CU.e)("lend"),
      aF = (0, CU.e)("givenUp"),
      wF = (0, CU.e)("afterSave"),
      NF = (0, CU.e)("opens"),
      lF = (0, CU.e)("saveAskedAt"),
      IF = (0, CU.e)("unload"),
      cF = (0, CU.e)("dropModule"),
      vF = (0, CU.e)("loadFailed"),
      dF = (0, CU.e)("saveReadsBody"),
      YF = (0, CU.e)("command"),
      qF = (0, CU.e)("call"),
      hF = (0, CU.e)("guard"),
      nF = (0, CU.e)("trapOn");
    class oF {
      constructor(xx) {
        this.deps = xx, Object.defineProperty(this, nF, {
          value: yF
        }), Object.defineProperty(this, hF, {
          value: XF
        }), Object.defineProperty(this, qF, {
          value: eF
        }), Object.defineProperty(this, YF, {
          value: BF
        }), Object.defineProperty(this, dF, {
          get: HF,
          set: void 0
        }), Object.defineProperty(this, vF, {
          value: CF
        }), Object.defineProperty(this, cF, {
          value: TF
        }), Object.defineProperty(this, IF, {
          value: LF
        }), Object.defineProperty(this, UF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, FF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fF, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, zF, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, kF, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, sF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, wF, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, NF, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, lF, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, TU.c)(this, bF)[bF] && null === (0, TU.c)(this, wF)[wF]
      }
      async open(xx, px) {
        if ((0, TU.c)(this, fF)[fF]) return ax.ed.ModuleTrap;
        let gx = (0, TU.c)(this, UF)[UF];
        if (!gx) {
          const xx = (0, TU.c)(this, zF)[zF];
          (0, TU.c)(this, kF)[kF]++;
          try {
            gx = await this.deps.load()
          } catch (Px) {
            return (0, TU.c)(this, kF)[kF]--, xx !== (0, TU.c)(this, zF)[zF] ? "stopped" : (0, TU.c)(this, vF)[vF](Px, px)
          }
          if ((0, TU.c)(this, kF)[kF]--, xx !== (0, TU.c)(this, zF)[zF]) return (0, TU.c)(this, UF)[UF] || 0 !== (0, TU.c)(this, kF)[kF] || (0, TU.c)(this, fF)[fF] || this.deps.unload(), "stopped";
          if ((0, TU.c)(this, fF)[fF]) return ax.ed.ModuleTrap;
          const Zx = gx.TFx(),
            Ux = this.deps.core.CFx();
          if (Zx !== Ux) return (0, TU.c)(this, vF)[vF](new Error(`replay port version ${Zx}, the core's ${Ux}`), px);
          (0, TU.c)(this, UF)[UF] = gx
        }
        if (!(0, TU.c)(this, bF)[bF]) {
          const xx = gx;
          if (!(0, TU.c)(this, hF)[hF]((() => {
              (0, TU.c)(this, bF)[bF] = new xx.Qfx, (0, TU.c)(this, FF)[FF] = xx.Kfx()
            }))) return ax.ed.ModuleTrap
        }
        let Zx = !1;
        return (0, TU.c)(this, qF)[qF](((px, gx) => {
          null !== (0, TU.c)(this, wF)[wF] && px.step(0, 0);
          const Px = px.stage(xx.length);
          0 !== Px && (new Uint8Array(gx.buffer, Px, xx.length).set(xx), px.open(), (0, TU.c)(this, aF)[aF] = (0, TU.c)(this, sF)[sF], (0, TU.c)(this, wF)[wF] = null, (0, TU.c)(this, NF)[NF]++, Zx = !0)
        })) ? Zx ? "opening" : ax.ed.TooLarge : ax.ed.ModuleTrap
      }
      beforeFrame(xx) {
        const px = (0, TU.c)(this, bF)[bF],
          gx = (0, TU.c)(this, FF)[FF];
        if (!px || !gx || null !== (0, TU.c)(this, wF)[wF]) return;
        const {
          core: Zx
        } = this.deps, Px = Zx.oFx(xx);
        if (Px < 0) return;
        const Ux = Math.floor(Px);
        let bx, Fx;
        try {
          bx = px.step(Ux, Px - Ux), Fx = px.Xfx()
        } catch (zx) {
          return void(0, TU.c)(this, nF)[nF](zx)
        }
        const fx = Zx.cFx(1, bx);
        if (0 === fx) {
          const xx = (0, TU.c)(this, qF)[qF]((xx => {
            xx.close()
          }));
          if (!xx) return;
          return (0, TU.c)(this, dF)[dF] ? (0, TU.c)(this, wF)[wF] = "drop" : (0, TU.c)(this, cF)[cF](), void Zx.nFx(ax.ed.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), fx, bx).set(new Uint8Array(gx.buffer, Fx, bx))
      }
      play() {
        (0, TU.c)(this, YF)[YF]((xx => {
          xx.play()
        }))
      }
      pause() {
        (0, TU.c)(this, YF)[YF]((xx => {
          xx.pause()
        }))
      }
      seek(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, TU.c)(this, YF)[YF]((gx => {
          gx.seek(xx, px)
        }))
      }
      setMark(xx, px) {
        return (0, TU.c)(this, YF)[YF]((gx => {
          gx.Wfx(xx, px)
        }))
      }
      addKeyframe(xx, px) {
        return (0, TU.c)(this, YF)[YF]((gx => {
          gx.tfx(xx[0], xx[1], xx[2], px[0], px[1], px[2])
        }))
      }
      setKeyframe(xx, px) {
        return (0, TU.c)(this, YF)[YF]((gx => {
          gx.Ofx(xx, px)
        }))
      }
      moveKeyframe(xx, px) {
        return (0, TU.c)(this, YF)[YF]((gx => {
          gx.Vfx(xx, px)
        }))
      }
      deleteKeyframes(xx, px) {
        return (0, TU.c)(this, YF)[YF]((gx => {
          gx.Mfx(xx, px)
        }))
      }
      crop(xx, px) {
        return null === (0, TU.c)(this, sF)[sF] && (0, TU.c)(this, YF)[YF]((gx => {
          gx.crop(xx, px)
        }))
      }
      beginSave() {
        const xx = (0, TU.c)(this, lF)[lF];
        if ((0, TU.c)(this, lF)[lF] = null, null !== xx && xx !== (0, TU.c)(this, NF)[NF]) return null;
        let px = 0,
          gx = null;
        if ((0, TU.c)(this, qF)[qF](((xx, Zx) => {
            px = xx.save(), 0 !== px && (gx = new Uint8Array(Zx.buffer, xx.Gfx(), xx.Sfx()).slice())
          })), 0 === px || !gx) return null;
        const Zx = {
          headLen: px,
          editState: gx,
          givenUp: () => (0, TU.c)(this, aF)[aF] === Zx,
          head: (xx, px) => {
            if ((0, TU.c)(this, sF)[sF] !== Zx || !(0, TU.c)(this, dF)[dF]) return null;
            let gx = null;
            return (0, TU.c)(this, qF)[qF](((Zx, Px) => {
              const Ux = Zx.ufx();
              0 !== Ux && xx >= 0 && px >= 0 && xx + px <= Ux && (gx = new Uint8Array(Px.buffer, Zx.ifx() + xx, px))
            })), gx
          },
          end: () => {
            if ((0, TU.c)(this, sF)[sF] !== Zx) return;
            (0, TU.c)(this, sF)[sF] = null, (0, TU.c)(this, aF)[aF] = null, (0, TU.c)(this, qF)[qF]((xx => {
              xx.mfx()
            }));
            const xx = (0, TU.c)(this, wF)[wF];
            (0, TU.c)(this, wF)[wF] = null, "unload" === xx ? (0, TU.c)(this, IF)[IF]() : "drop" === xx && (0, TU.c)(this, cF)[cF]()
          }
        };
        return (0, TU.c)(this, sF)[sF] = Zx, Zx
      }
      askSave() {
        (0, TU.c)(this, lF)[lF] = (0, TU.c)(this, NF)[NF]
      }
      setSpeed(xx) {
        (0, TU.c)(this, YF)[YF]((px => {
          px.Efx(xx)
        }))
      }
      setCameraMode(xx) {
        (0, TU.c)(this, YF)[YF]((px => {
          px.jfx(xx)
        }))
      }
      close() {
        (0, TU.c)(this, YF)[YF]((xx => {
          xx.close()
        }))
      }
      stop() {
        (0, TU.c)(this, zF)[zF]++, (0, TU.c)(this, dF)[dF] && ((0, TU.c)(this, qF)[qF]((xx => {
          xx.close()
        })), (0, TU.c)(this, bF)[bF]) ? (0, TU.c)(this, wF)[wF] = "unload" : (0, TU.c)(this, IF)[IF]()
      }
    }

    function LF() {
      (0, TU.c)(this, cF)[cF](), (0, TU.c)(this, fF)[fF] || ((0, TU.c)(this, UF)[UF] = null, this.deps.unload())
    }

    function TF() {
      (0, TU.c)(this, qF)[qF]((xx => {
        xx.free()
      })), (0, TU.c)(this, bF)[bF] = null, (0, TU.c)(this, FF)[FF] = null
    }
    async function CF(xx, px) {
      return await this.deps.staleOr(xx, (() => {}), {
        beforeReload: px
      }) ? "reloading" : ax.ed.ModuleLoad
    }

    function HF() {
      return null !== (0, TU.c)(this, sF)[sF] && (0, TU.c)(this, aF)[aF] !== (0, TU.c)(this, sF)[sF]
    }

    function BF(xx) {
      return null === (0, TU.c)(this, wF)[wF] && (0, TU.c)(this, qF)[qF](xx)
    }

    function eF(xx) {
      const px = (0, TU.c)(this, bF)[bF],
        gx = (0, TU.c)(this, FF)[FF];
      return !(!px || !gx) && (0, TU.c)(this, hF)[hF]((() => {
        xx(px, gx)
      }))
    }

    function XF(xx) {
      if ((0, TU.c)(this, fF)[fF]) return !1;
      try {
        return xx(), !0
      } catch (px) {
        return (0, TU.c)(this, nF)[nF](px), !1
      }
    }

    function yF(xx) {
      if (!(xx instanceof WebAssembly.RuntimeError)) throw xx;
      (0, TU.c)(this, fF)[fF] = !0, (0, TU.c)(this, bF)[bF] = null, (0, TU.c)(this, FF)[FF] = null, (0, TU.c)(this, UF)[UF] = null, this.deps.crash(this.deps.markTrapped(xx)), this.deps.core.nFx(ax.ed.ModuleTrap)
    }
    var DF = gx(8548),
      JF = gx(44955);
    const QF = "[bloxd-wasm-client]";
    const KF = String(gU);

    function WF(xx) {
      return null === xx || xx === KF ? void 0 : xx
    }

    function tF(xx) {
      var px, gx, Zx, Px, Ux, Fx, fx;
      switch (xx.what) {
        case ax.md.FlyingText: {
          let px;
          try {
            px = JSON.parse(xx.contentJson)
          } catch (zx) {
            return void console.warn(`${QF} a replay's flying text isn't JSON`, zx)
          }
          bx.m.Ak("forceFlyingMiddleMessage", {
            content: px,
            RZ: xx.RZ,
            angle: xx.angle,
            AZ: xx.AZ
          });
          break
        }
        case ax.md.PlayerKilled:
          (0, JF.f)({
            kind: "killed",
            body: {
              deadEId: null !== (px = WF(xx.dead)) && void 0 !== px ? px : "",
              killerEId: WF(xx.killer),
              withItem: null !== (gx = xx.withItem) && void 0 !== gx ? gx : "",
              killstreak: xx.killstreak
            }
          });
          break;
        case ax.md.Killfeed:
          (0, JF.f)({
            kind: "custom",
            body: {
              killer: {
                eId: WF(xx.killerId),
                name: null !== (Zx = xx.killerName) && void 0 !== Zx ? Zx : void 0,
                colour: null !== (Px = xx.killerColour) && void 0 !== Px ? Px : void 0
              },
              victim: {
                eId: WF(xx.victimId),
                name: null !== (Ux = xx.victimName) && void 0 !== Ux ? Ux : void 0,
                colour: null !== (Fx = xx.victimColour) && void 0 !== Fx ? Fx : void 0
              },
              withItem: null !== (fx = xx.withItem) && void 0 !== fx ? fx : ""
            }
          })
      }
    }
    const OF = "[bloxd-wasm-client]";

    function VF(xx) {
      if (void 0 === xx || null === xx || "" === xx) return null;
      const px = Number(xx);
      return Number.isInteger(px) && px > gU && px <= 2147483647 ? px : null
    }

    function MF(xx) {
      return {
        id: VF(xx.eId),
        name: "string" === typeof xx.name ? xx.name : null,
        colour: "string" === typeof xx.colour ? xx.colour : null
      }
    }

    function GF(xx) {
      const px = (0, aU.o)(wZ.dc.PlayerKilled, (px => {
          var gx, Zx;
          const Px = (0, sU.i)(px);
          if (!(0, sU.d)(Px)) return;
          const {
            deadEId: Ux,
            killerEId: bx,
            withItem: Fx,
            killstreak: fx
          } = Px;
          xx.recordPlayerKilled(null !== (gx = VF(Ux)) && void 0 !== gx ? gx : gU, null !== (Zx = VF(bx)) && void 0 !== Zx ? Zx : gU, "number" === typeof fx ? fx : 0, "string" === typeof Fx ? Fx : "")
        })),
        gx = (0, aU.o)(wZ.dc.CustomKillfeed, (px => {
          const gx = (0, sU.i)(px);
          if (!(0, sU.d)(gx) || !(0, sU.d)(gx.killer) || !(0, sU.d)(gx.victim)) return;
          const {
            killer: Zx,
            victim: Px,
            withItem: Ux
          } = gx;
          xx.recordKillfeed(MF(Zx), MF(Px), "string" === typeof Ux ? Ux : null)
        }));
      return () => {
        px(), gx()
      }
    }

    function SF(xx) {
      let px = null;
      const gx = () => {
        const {
          enableClipping: gx,
          clipDurationSeconds: Px
        } = Zx.e.get("clientEscMenuOptions"), Ux = `${gx}:${Px}`;
        Ux !== px && (px = Ux, xx.recorder.setPrefs(gx, Px))
      };
      return gx(), (0, bx.n)("appManagerUpdated|clientEscMenuOptions", gx)
    }
    const uF = "replayModule",
      iF = "recorderModule",
      rF = 64 << 20;

    function mF(xx, px, gx) {
      return function() {
        return xx.isStopped ? gx : px(...arguments)
      }
    }
    const EF = {
      open: () => Promise.reject(new Error(iP.c.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function jF() {
      return gx.e(85).then((() => gx(67635)))
    }

    function RF(xx) {
      (0, iP.j)({
        text: xx,
        type: "Error"
      })
    }
    class AF {
      constructor(xx) {
        this.deps = xx, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: px,
          api: Zx,
          core: Px
        } = xx, Ux = () => xx.memory().buffer, bx = () => px.isStopped ? null : px.rings.cmd, Fx = mF(px, ((xx, px) => Px.cFx(xx, px)), 0), fx = () => Px.CFx();
        let zx = null;
        this.replay = new oF({
          core: {
            oFx: mF(px, (xx => Px.oFx(xx)), -1),
            cFx: Fx,
            CFx: fx,
            nFx: mF(px, (xx => {
              Px.nFx(xx)
            }), void 0)
          },
          coreBuffer: Ux,
          load: async () => (zx = await gx.e(86).then((() => gx(67644))), zx.loadReplayModule()),
          unload: () => {
            var xx;
            null === (xx = zx) || void 0 === xx || xx.unloadReplayModule()
          },
          markTrapped: xx => zx ? zx.markReplayTrapped(xx) : new Error(String(xx)),
          staleOr: (px, gx, Zx) => xx.staleOr(uF, px, gx, Zx),
          crash: px => {
            xx.reportFault(uF, px)
          }
        });
        let kx = null;
        this.recorder = new Bb({
          core: {
            vFx: mF(px, (xx => Px.vFx(xx)), 0),
            dFx: mF(px, (xx => Px.dFx(xx)), 0),
            cFx: Fx,
            CFx: fx
          },
          coreCommand: (xx, px) => {
            var gx, Zx;
            return null !== (gx = null === (Zx = bx()) || void 0 === Zx ? void 0 : Zx.writeCmd(xx, 0, px)) && void 0 !== gx && gx
          },
          coreBuffer: Ux,
          load: async () => (kx = await jF(), kx.loadRecorderModule()),
          prefetch: () => {
            jF().then((xx => xx.prefetchRecorderModule())).catch((xx => {
              console.warn(`${OF} the recorder module didn't prefetch, so a save loads it:`, xx)
            }))
          },
          unload: () => {
            var xx;
            null === (xx = kx) || void 0 === xx || xx.unloadRecorderModule()
          },
          markTrapped: xx => kx ? kx.markRecorderTrapped(xx) : new Error(String(xx)),
          memoryBytes: () => {
            var xx, px;
            return null !== (xx = null === (px = kx) || void 0 === px ? void 0 : px.recorderMemoryBytes()) && void 0 !== xx ? xx : 0
          },
          staleOr: (px, gx) => xx.staleOr(iF, px, gx),
          crash: px => {
            xx.reportFault(iF, px)
          },
          allowed: () => !0 === xx.options.get("canRecordReplays"),
          failed: xx => {
            this.runtime.recorder.stopped(), RF(xx)
          },
          events: (xx, px) => {
            this.runtime.recorderEvents(xx, px)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: RF,
          unixNow: () => Date.now()
        });
        const sx = new pU({
          core: {
            MFx: mF(px, (xx => Px.MFx(xx)), 0),
            qFx: mF(px, (() => {
              Px.qFx()
            }), void 0),
            lc: mF(px, (() => Px.lc()), 0),
            LFx: mF(px, (() => Px.LFx()), 0)
          },
          buffer: Ux,
          apiView: () => Zx.apiView,
          cmd: bx,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new PF({
          api: Zx,
          cmd: bx,
          loadHook: ZF,
          onError: xx => {
            console.warn(`${OF} the recorded game's replay hooks:`, xx)
          }
        });
        const ax = new kU({
          client: sx,
          buffer: Ux,
          setHoldDraws: xx => {
            px.setHoldDraws(xx)
          },
          notify: iP.j,
          onRecorderState: () => {
            var xx;
            null === (xx = (0, mP.f)()) || void 0 === xx || xx.recorderChanged()
          },
          onViewerChange: () => {
            var xx;
            null === (xx = (0, mP.f)()) || void 0 === xx || xx.viewerChanged()
          },
          onReplayOption: px => {
            ! function(xx, px) {
              var gx, Zx;
              const Px = wZ.yb[px.key];
              if (void 0 === Px) return;
              let Ux = null !== (gx = px.value) && void 0 !== gx ? gx : JSON.parse(JSON.stringify(null !== (Zx = DF.b[Px]) && void 0 !== Zx ? Zx : null));
              if (null !== px.value && px.key < wZ.Qb.Environment && "string" === typeof Ux) try {
                Ux = JSON.parse(Ux)
              } catch (bx) {
                return void console.warn(`${QF} a replay's ${Px} isn't JSON`, bx)
              }
              xx.applyNewClientOptions({
                [Px]: Ux
              })
            }(xx.options, px)
          },
          onReplayUiEvent: tF,
          onReplayOpened: px => {
            this.entityHooks.opened((0, Cx.ac)(px)), xx.replayShaderPack(px)
          },
          meshPending: () => {
            var xx, gx;
            return null !== (xx = null === (gx = px.lastHeader) || void 0 === gx ? void 0 : gx.renderPending) && void 0 !== xx ? xx : 0
          },
          viewerOpen: rP.d,
          download: xx => {
            (0, SP.j)(xx)
          },
          canDownload: SP.g
        });
        this.runtime = ax, Zx.replay = ax.sink, (0, mP.r)(ax);
        const wx = new lU({
          live: () => {
            var xx;
            return !px.isStopped && !0 === (null === (xx = ax.currentViewer) || void 0 === xx ? void 0 : xx.inPlayback)
          },
          cmd: bx,
          dragScale: oU
        });
        this.freecam = wx, (0, mP.n)(wx), this.recordedOptions = function(xx, px) {
          const gx = wZ.yb,
            Zx = gx.map(((gx, Zx) => px.subscribe(gx, (px => {
              xx.setOption(Zx, px)
            }))));
          return {
            sendAll() {
              xx.setAllOptions(gx.map((xx => px.get(xx))))
            },
            stop() {
              for (const xx of Zx) xx()
            }
          }
        }(ax.recorder, xx.options), this.stops = [(0, nZ.p)((xx => {
          wx.flush();
          try {
            this.replay.beforeFrame(xx)
          } catch (px) {
            this.deps.reportFault("replayFrame", px)
          }
        })), (0, nZ.B)(((xx, px) => {
          try {
            this.recorder.afterFrame(), px && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (gx) {
            this.deps.reportFault("recorderFrame", gx)
          }
          try {
            ax.afterFrame(xx)
          } catch (gx) {
            this.deps.reportFault("replayRuntime", gx)
          }
        })), SF(ax), () => {
          this.recordedOptions.stop()
        }, GF(ax.recorder), (0, wU.j)((xx => {
          let {
            action: px,
            down: gx
          } = xx;
          var Zx;
          gx && (null === (Zx = (0, mP.f)()) || void 0 === Zx || Zx.keyDown(px))
        }))];
        const Nx = () => {
          const xx = ax.currentViewer;
          return !0 === (null === xx || void 0 === xx ? void 0 : xx.isOpen) ? xx : null
        };
        (0, uP.e)({
          open: (xx, px) => this.open(xx, px),
          replayKey: () => {
            var xx, px;
            return null !== (xx = null === (px = Nx()) || void 0 === px ? void 0 : px.id) && void 0 !== xx ? xx : null
          },
          maxBytes: rF,
          saveRefusal: () => {
            var xx, px;
            return null !== (xx = null === (px = Nx()) || void 0 === px ? void 0 : px.saveRefusal) && void 0 !== xx ? xx : null
          },
          encode: () => {
            var xx, px;
            return null !== (xx = null === (px = Nx()) || void 0 === px ? void 0 : px.save()) && void 0 !== xx ? xx : Promise.resolve(null)
          },
          fileHandle: () => {
            var xx, px;
            return null !== (xx = null === (px = ax.currentViewer) || void 0 === px ? void 0 : px.fileHandle) && void 0 !== xx ? xx : null
          },
          markSaved: (xx, px) => {
            var gx;
            null === (gx = ax.currentViewer) || void 0 === gx || gx.markSaved(xx, px)
          }
        })
      }
      netEvent(xx) {
        if ("connection" === xx.type)
          if (xx.phase === ax.J.Activated) {
            this.activeConn = xx.conn;
            const px = this.deps.sessionInfo(xx.conn);
            null !== px && (this.runtime.activated({
              lobbyType: (0, Hx.u)(px.lobbyName),
              gameNameWithVariation: px.gameNameWithVariation,
              lobbyName: px.lobbyName
            }), this.recordedOptions.sendAll())
          } else xx.phase !== ax.J.Left && xx.phase !== ax.J.Closed || xx.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const xx of this.stops) xx();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, mP.k)() === this.runtime && (0, mP.r)(null), (0, mP.j)() === this.freecam && (0, mP.n)(null), (0, uP.e)(EF), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(xx, px) {
        const {
          running: gx
        } = this.deps;
        if (gx.isStopped) throw new Error(iP.c.coreStopped.text);
        if (xx.byteLength > rF) throw new Error(iP.c.cantOpen.text);
        let Zx;
        try {
          Zx = await async function(xx) {
            const px = await xx.loadViewer();
            return px.inPlayback || (0, nZ.L)().leaveGame(null), px
          }(this.runtime)
        } catch (Px) {
          throw console.warn(`${OF} the replay viewer didn't load`, Px), new Error(iP.c.viewerLoadFailed.text)
        }
        if (gx.isStopped) throw new Error(iP.c.coreStopped.text);
        await Zx.open(xx, px)
      }
    }
    var xf = gx(39293),
      pf = gx(39391),
      gf = gx(44886),
      Zf = gx(44924),
      Pf = gx(3032);
    const Uf = [1e3, 3e3, 9e3];
    class bf {
      constructor(xx) {
        this.host = xx, this.sets = new Map, this.table = [], this.generation = 0, this.DN = !1
      }
      onEvent(xx) {
        const px = function(xx) {
          if (xx.byteLength !== ax.xd) return null;
          const px = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
          return {
            want: px.getUint16(0, !0),
            release: px.getUint16(2, !0)
          }
        }(xx);
        px && !this.DN && (px.release !== ax.Ad && this.release(px.release), px.want !== ax.Ad && this.want(px.want))
      }
      reset(xx) {
        if (!this.DN) {
          for (const [xx, px] of this.sets) "ready" === px.state && this.releaseAll(px.distinct), this.sets.delete(xx);
          this.table = xx, this.generation++
        }
      }
      dispose() {
        if (this.DN) return;
        this.DN = !0, this.generation++, this.table = [];
        const xx = [...this.sets.values()];
        this.sets.clear();
        let px = null;
        for (const Zx of xx)
          for (const xx of "ready" === Zx.state ? Zx.distinct : []) try {
            this.host.Cbx(xx)
          } catch (gx) {
            px ??= {
              error: gx
            }
          }
        if (px) throw px.error
      }
      isReady(xx) {
        var px;
        return "ready" === (null === (px = this.sets.get(xx)) || void 0 === px ? void 0 : px.state)
      }
      want(xx) {
        const px = this.sets.get(xx);
        if ("loading" === (null === px || void 0 === px ? void 0 : px.state)) return px.wanted = !0, void this.capAnswer(xx, px);
        if ("ready" === (null === px || void 0 === px ? void 0 : px.state)) return void this.host.sendReady(ff(xx, px.images, px.size));
        const gx = this.table[xx];
        if (!gx || 1 !== gx.urls.length && gx.urls.length !== wZ.Yb.CubeFaces) return this.host.sendReady(zf(xx)), void this.host.onLoadFailed(xx, "", new Error(`no image set ${xx}`));
        const Zx = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(xx, Zx), this.load(xx, gx, Zx, this.generation, 0), this.capAnswer(xx, Zx)
      }
      capAnswer(xx, px) {
        this.host.wait(4e3, (() => {
          this.sets.get(xx) === px && px.wanted && this.host.sendReady(zf(xx))
        }))
      }
      load(xx, px, gx, Zx, Px) {
        const Ux = [...new Set(px.urls)];
        Promise.allSettled(Ux.map((xx => this.host.loadImage(xx, px.orientation)))).then((bx => {
          const Fx = bx.flatMap((xx => "fulfilled" === xx.status ? [xx.value] : [])),
            fx = Zx === this.generation && this.sets.get(xx) === gx,
            zx = bx.findIndex((xx => "rejected" === xx.status));
          if (!fx || !gx.wanted) return this.DN ? void this.releaseAfterDispose(Fx.map(Ff)) : (this.releaseAll(Fx.map(Ff)), void(fx && this.sets.delete(xx)));
          zx < 0 ? this.loaded(xx, px, Ux, Fx) : (this.releaseAll(Fx.map(Ff)), this.host.sendReady(zf(xx)), Px < Uf.length ? this.host.wait(Uf[Px], (() => {
            Zx === this.generation && this.sets.get(xx) === gx && (gx.wanted ? this.load(xx, px, gx, Zx, Px + 1) : this.sets.delete(xx))
          })) : (this.sets.delete(xx), this.host.onLoadFailed(xx, Ux[zx], bx[zx].reason)))
        }))
      }
      loaded(xx, px, gx, Zx) {
        const [Px] = Zx, Ux = [Px.width, Px.height], bx = Zx.every((xx => xx.width === Ux[0] && xx.height === Ux[1])), Fx = px.urls.length === wZ.Yb.CubeFaces;
        if (!bx || Ux[0] <= 0 || Ux[1] <= 0 || Ux[0] > 65535 || Ux[1] > 65535 || Fx && Ux[0] !== Ux[1]) {
          this.releaseAll(Zx.map(Ff)), this.sets.delete(xx), this.host.sendReady(zf(xx));
          const gx = Zx.map((xx => `${xx.width}x${xx.height}`));
          return void this.host.onLoadFailed(xx, px.urls[0], new Error(`set ${xx}'s images can't make its texture: ${gx.join(", ")}`))
        }
        const fx = px.urls.map((xx => Zx[gx.indexOf(xx)].id)),
          zx = Zx.map(Ff);
        this.sets.set(xx, {
          state: "ready",
          images: fx,
          distinct: zx,
          size: Ux
        }), this.host.sendReady(ff(xx, fx, Ux))
      }
      release(xx) {
        const px = this.sets.get(xx);
        "loading" === (null === px || void 0 === px ? void 0 : px.state) ? px.wanted = !1: "ready" === (null === px || void 0 === px ? void 0 : px.state) && (this.releaseAll(px.distinct), this.sets.delete(xx))
      }
      releaseAll(xx) {
        for (const px of xx) this.host.Cbx(px)
      }
      releaseAfterDispose(xx) {
        for (const px of xx) try {
          this.host.Cbx(px)
        } catch {}
      }
    }

    function Ff(xx) {
      return xx.id
    }

    function ff(xx, px, gx) {
      const Zx = new Uint8Array(wZ.Yb.SkyImagesReadyBytes),
        Px = new DataView(Zx.buffer);
      return Px.setUint16(0, xx, !0), Px.setUint16(2, px.length, !0), Px.setUint16(4, gx[0], !0), Px.setUint16(6, gx[1], !0), px.slice(0, wZ.Yb.CubeFaces).forEach(((xx, px) => {
        Px.setUint32(8 + 4 * px, xx, !0)
      })), Zx
    }

    function zf(xx) {
      const px = new Uint8Array(wZ.Yb.SkyImagesReadyBytes),
        gx = new DataView(px.buffer);
      return gx.setUint16(0, xx, !0), gx.setUint16(2, wZ.Yb.Failed, !0), px
    }
    let kf = Promise.resolve();
    async function sf(xx, px) {
      let gx;
      try {
        gx = await (0, Pf.M)(xx)
      } catch (Ux) {
        throw new gf.e("fetch", xx, {
          cause: Ux
        })
      }
      const Zx = kf.then((() => async function(xx, px) {
        const gx = new Blob([xx.slice()]);
        let Zx = await createImageBitmap(gx, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: px
        });
        const Px = 1024 / Math.max(Zx.width, Zx.height);
        if (Px < 1) {
          const xx = Zx;
          try {
            Zx = await createImageBitmap(xx, {
              resizeWidth: Math.max(1, Math.round(xx.width * Px)),
              resizeHeight: Math.max(1, Math.round(xx.height * Px)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            xx.close()
          }
        }
        return Zx
      }(gx, px)));
      let Px;
      kf = Zx.catch((() => {}));
      try {
        Px = await Zx
      } catch (Ux) {
        throw new gf.e("decode", xx, {
          cause: Ux
        })
      }
      return {
        id: (0, gf.r)(Px),
        width: Px.width,
        height: Px.height
      }
    }
    var af = gx(2751),
      wf = gx(36674),
      Nf = gx(42961);
    const lf = af.f.length,
      If = new Set([...af.f, "earth"]);

    function vf(xx) {
      const px = [],
        gx = [],
        Zx = (xx, Zx) => {
          if ("custom" === Zx.type) {
            gx.push({
              id: xx,
              kind: wZ.Yb.KindCustom,
              set: px.length,
              earth: null
            });
            const Px = [Zx.px, Zx.py, Zx.pz, Zx.nx, Zx.ny, Zx.nz];
            px.push({
              urls: (0, Nf.h)(Px),
              orientation: "none"
            })
          } else gx.push({
            id: xx,
            kind: wZ.Yb.KindEarth,
            set: 0,
            earth: Zx
          })
        };
      af.f.forEach(((px, gx) => {
        var Px;
        Zx(gx, null !== (Px = df(xx[px])) && void 0 !== Px ? Px : wf.k[px])
      }));
      const Px = df(xx.earth);
      "earth" === (null === Px || void 0 === Px ? void 0 : Px.type) && Zx(lf, Px);
      const Ux = new TextEncoder,
        bx = [],
        Fx = [];
      for (const [wx, Nx] of Object.entries(xx)) {
        const xx = If.has(wx) ? null : df(Nx);
        if (null === xx) continue;
        const px = Ux.encode(wx);
        px.length > 255 ? Fx.push(`Ignoring texture pack skybox ${wx}, whose name is over 255 bytes`) : bx.length === wZ.Yb.MaxAdded ? Fx.push(`Ignoring texture pack skybox ${wx}, past the ${wZ.Yb.MaxAdded} skies a pack can add`) : (bx.push(px), Zx(wZ.Yb.AddedId, xx))
      }
      const fx = px.length;
      px.push({
        urls: wf.c.map((xx => wf.f + xx)),
        orientation: "none"
      }), px.push({
        urls: [wf.i],
        orientation: "flipY"
      }), px.push({
        urls: [wf.b],
        orientation: "flipY"
      });
      const zx = wZ.Yb.SkyTableHeaderBytes + gx.length * wZ.Yb.SkyTableEntryBytes,
        kx = new Uint8Array(zx + bx.reduce(((xx, px) => xx + 1 + px.length), 0)),
        sx = new DataView(kx.buffer);
      sx.setUint16(0, fx, !0), sx.setUint16(2, fx + 1, !0), sx.setUint16(4, fx + 2, !0), sx.setUint16(6, gx.length, !0), gx.forEach(((xx, px) => {
        const gx = wZ.Yb.SkyTableHeaderBytes + px * wZ.Yb.SkyTableEntryBytes;
        sx.setUint16(gx, xx.id, !0), sx.setUint8(gx + 2, xx.kind);
        const Zx = gx + 4;
        xx.earth ? function(xx, px, gx) {
          const Zx = xx;
          let Px = 0,
            Ux = 0;
          for (const [bx, Fx] of Yf) {
            const xx = Zx[bx];
            "number" === typeof xx && Number.isFinite(xx) && (px.setFloat32(gx + 4 * Fx, xx, !0), Px |= 1 << Fx)
          }
          for (const [bx, Fx, fx] of qf) {
            const xx = Zx[bx];
            Array.isArray(xx) && 3 === xx.length && xx.every((xx => "number" === typeof xx && Number.isFinite(xx))) && (xx.forEach(((xx, Zx) => {
              px.setFloat32(gx + fx + 4 * Zx, xx, !0)
            })), Px |= Fx)
          }
          hf.forEach(((xx, Ux) => {
            let [bx, Fx] = xx;
            const fx = Zx[bx];
            "number" === typeof fx && Number.isFinite(fx) && (px.setFloat32(gx + wZ.s.CameraOffsetAt + 4 * Ux, fx, !0), Px |= Fx)
          }));
          for (const [bx, Fx] of nf) {
            const xx = Zx[bx];
            null !== xx && void 0 !== xx && (Px |= Fx, xx && (Ux |= Fx >>> 14))
          }
          px.setUint32(gx + wZ.s.PresentAt, Px, !0), px.setUint8(gx + wZ.s.FlagsAt, Ux)
        }(xx.earth, sx, Zx) : sx.setUint16(Zx, xx.set, !0)
      }));
      let ax = zx;
      for (const wx of bx) kx[ax] = wx.length, kx.set(wx, ax + 1), ax += 1 + wx.length;
      return {
        payload: kx,
        sets: px,
        leftOut: Fx
      }
    }

    function df(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const px = xx;
      if ("earth" === px.type) return xx;
      return "custom" === px.type && ["px", "py", "pz", "nx", "ny", "nz"].every((xx => {
        const gx = px[xx];
        return "string" === typeof gx && gx.length > 0
      })) ? xx : null
    }
    const Yf = [
        ["inclination", wZ.s.Inclination],
        ["turbidity", wZ.s.Turbidity],
        ["luminance", wZ.s.Luminance],
        ["rayleigh", wZ.s.Rayleigh],
        ["mieCoefficient", wZ.s.MieCoefficient],
        ["mieDirectionalG", wZ.s.MieDirectionalG],
        ["distance", wZ.s.Distance],
        ["azimuth", wZ.s.Azimuth]
      ],
      qf = [
        ["sunPosition", wZ.s.SunPosition, wZ.s.SunPositionAt],
        ["up", wZ.s.Up, wZ.s.UpAt],
        ["vertexTint", wZ.s.VertexTint, wZ.s.VertexTintAt]
      ],
      hf = [
        ["xCameraOffset", wZ.s.CameraOffsetX],
        ["yCameraOffset", wZ.s.CameraOffsetY],
        ["zCameraOffset", wZ.s.CameraOffsetZ]
      ],
      nf = [
        ["useSunPosition", wZ.s.UseSunPosition],
        ["dithering", wZ.s.Dithering],
        ["infiniteDistance", wZ.s.InfiniteDistance]
      ];

    function of(xx, px, gx) {
      const Zx = new Tf({
        writeCmd: xx,
        warn: px,
        followPack: Lf(gx, px)
      });
      return Zx.start(), Zx
    }

    function Lf(xx, px) {
      return gx => {
        let Zx = () => {};
        const Px = xx((xx => {
          Zx(), Zx = () => {}, null !== xx ? Zx = xx.subscribe((xx => {
            gx(function(xx, px, gx) {
              if ("object" !== typeof xx || null === xx) return null;
              const Zx = xx.skyBoxes;
              if ("object" !== typeof Zx || null === Zx) return null;
              if ("player" === px) return Zx;
              return Object.fromEntries(Object.entries(Zx).filter((xx => {
                let [px, Zx] = xx;
                return !! function(xx) {
                  if ("object" !== typeof xx || null === xx) return !1;
                  return "earth" === xx.type || Object.entries(xx).every((xx => {
                    let [px, gx] = xx;
                    return "type" === px || ("" === (Zx = gx) || null !== function(xx) {
                      var px, gx, Zx;
                      return "string" !== typeof xx ? null : null !== (px = null === (gx = Cf.exec(xx)) || void 0 === gx || null === (Zx = gx.groups) || void 0 === Zx ? void 0 : Zx.base64) && void 0 !== px ? px : null
                    }(Zx));
                    var Zx
                  }))
                }(Zx) || (gx(`Ignoring texture pack skybox ${px}, whose faces are not all data URLs`, null), !1)
              })))
            }(xx.pack, null === xx.gameSource ? "player" : "customGame", px))
          })) : gx(null)
        }));
        return () => {
          Px(), Zx()
        }
      }
    }
    class Tf {
      constructor(xx) {
        var px, gx, Zx;
        this.host = xx, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.DN = !1, this.wait = null !== (px = xx.wait) && void 0 !== px ? px : (xx, px) => {
          setTimeout(px, xx)
        }, this.loader = new bf({
          loadImage: null !== (gx = xx.loadImage) && void 0 !== gx ? gx : sf,
          Cbx: null !== (Zx = xx.Cbx) && void 0 !== Zx ? Zx : gf.w,
          sendReady: xx => {
            this.queue.push({
              kind: wZ.Yb.SkyImagesReady,
              payload: xx
            })
          },
          onLoadFailed: (px, gx, Zx) => {
            xx.warn(`sky image set ${px} (${gx}) didn't load: the last sky stays`, Zx)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(Zf.d, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((xx => {
          this.write(null !== xx && void 0 !== xx ? xx : {})
        }))
      }
      onEvent(xx) {
        this.loader.onEvent(xx)
      }
      drain() {
        if (0 === this.queue.length) return;
        let xx = 0;
        for (; xx < this.queue.length && this.host.writeCmd(this.queue[xx].kind, 0, this.queue[xx].payload);) xx++;
        xx > 0 && this.queue.splice(0, xx)
      }
      dispose() {
        this.DN = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(xx) {
        if (this.DN) return;
        const px = vf(xx);
        if (!(this.written && (gx = this.written, Zx = px, gx.payload.length === Zx.payload.length && gx.payload.every(((xx, px) => xx === Zx.payload[px])) && gx.sets.length === Zx.sets.length && gx.sets.every(((xx, px) => {
            const gx = Zx.sets[px];
            return xx.orientation === gx.orientation && xx.urls.length === gx.urls.length && xx.urls.every(((xx, px) => xx === gx.urls[px]))
          }))))) {
          var gx, Zx;
          for (const xx of px.leftOut) this.host.warn(xx, null);
          this.written = px, this.loader.reset(px.sets), this.queue = this.queue.filter((xx => xx.kind !== wZ.Yb.SkyImagesReady)), this.queue.push({
            kind: wZ.Yb.SkyTable,
            payload: px.payload
          })
        }
      }
    }
    const Cf = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var Hf = gx(3570),
      Bf = gx(3565),
      ef = gx(979),
      Xf = gx(888),
      yf = gx(4925),
      Df = gx(4931),
      Jf = gx(954),
      Qf = gx(959),
      Kf = gx(4998),
      Wf = gx(5019),
      tf = gx(5032),
      Of = gx(5122),
      Vf = gx(806),
      Mf = gx(5115),
      Gf = gx(5113),
      Sf = gx(1018),
      uf = gx(4873),
      rf = gx(39633),
      mf = gx(1632);
    class Ef {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, aU.o)(tZ.N, (xx => {
          this.onReply((0, sU.e)(tZ.N, xx), performance.now())
        }))
      }
      onFrame(xx, px) {
        null === this.id ? this.id = xx : xx !== this.id && (this.id = xx, this.sentMs = document.hidden ? null : px)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(xx, px) {
        xx === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(px - this.sentMs), (0, mf.i)(this.roundTripMs, px), this.sentMs = null)
      }
      take() {
        const xx = this.roundTripMs;
        return this.roundTripMs = null, xx
      }
      stop() {
        this.stopReplies()
      }
    }
    class jf {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(xx, px, gx, Zx) {
        const Px = xx - this.sampled >>> 0,
          Ux = px - this.timed >>> 0,
          bx = gx - this.frameUs >>> 0,
          Fx = this.primed;
        return this.sampled = xx, this.timed = px, this.frameUs = gx, this.primed = !0, !(!Fx || Px > 64 || Ux > 64) && (Zx && bx <= 1e6 * Ux && (this.windowTimed += Ux, this.windowUs += bx), Zx && Px > 0)
      }
      reset() {}
      snapshotAndReset() {
        const xx = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: xx,
          submitToDoneMs: null
        }
      }
    }
    const Rf = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class Af {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(xx, px) {
        const gx = Math.min(4096, this.count + px);
        this.samples.fill(xx, this.count, gx), this.count = gx
      }
      clear() {
        this.count = 0
      }
      take() {
        const xx = this.count;
        if (this.count = 0, xx < 30) return Rf;
        const px = this.samples.subarray(0, xx).sort(),
          gx = gx => px[Math.min(xx - 1, Math.floor(gx * xx))];
        return {
          lagP50Ms: gx(.5),
          lagP90Ms: gx(.9)
        }
      }
    }
    class xz {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new Af
      }
      onFrame(xx, px) {
        const gx = xx.headerWord(wZ.F.Pacing),
          Zx = xx.headerWord(wZ.F.PacingLagUs),
          Px = (gx >>> wZ.cb.LagsShift) - (this.word >>> wZ.cb.LagsShift) & wZ.cb.CountMask,
          Ux = Px > 0 ? (Zx - this.lagUs >>> 0) / Px / 1e3 : 0,
          bx = this.primed && Px <= 64 && Ux <= 6e4;
        this.word = gx, this.lagUs = Zx, this.primed = !0, bx && px && Px > 0 && 0 !== (gx & wZ.cb.Defaulted) && this.lags.add(Ux, Px)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(xx) {
        return xx ? this.lags.take() : (this.lags.clear(), Rf)
      }
    }
    var pz = gx(4986),
      gz = gx(36848),
      Zz = gx(5004),
      Pz = gx(44811),
      Uz = gx(36846),
      bz = gx(4937),
      Fz = gx(5008);
    const fz = {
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

    function zz(xx) {
      return new kz(xx)
    }
    class kz {
      constructor(xx) {
        this.shell = xx, this.tracker = new Df.d, this.gpu = new jf, this.pacing = new xz, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new Ef, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new pz.e(this.tracker, ((xx, px, gx, Zx) => {
          this.shell.mainStalled(xx, px, gx, Zx)
        }), (xx => this.shell.RJ(xx))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, gz.c)(xx.backend, xx.canvas, xx.adapterVendor), this.tracker.start((() => !xx.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, bz.b)("wasm", (() => {
          const {
            n: px,
            sampleCount: gx
          } = (0, Pz.g)();
          return `${xx.backend}, quality steps aim at up to ${Fz.e.target.maxFps} fps, pixel n ${px}, msaa ${gx}`
        }), (px => {
          px.setLoadCounts(xx.readLoadCounts), this.frameDebug = px
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(xx) {
        var px;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(xx), null === (px = this.frameDebug) || void 0 === px || px.animationFrame()
      }
      sendsWent(xx, px, gx) {
        this.ping.onFrame(xx.headerWord(wZ.F.PingSent), px), this.sendsStartMs = px, this.sendsEndMs = gx
      }
      frameRan(xx, px, gx, Zx) {
        var Px;
        this.ping.onFrame(xx.headerWord(wZ.F.PingSent), gx);
        const Ux = this.tracker;
        this.pacing.onFrame(xx, Ux.isSampling());
        const bx = xx.headerWord(wZ.F.TickUs) / 1e3 + (0, nZ.N)();
        var Fx;
        (Ux.Iq(bx), null === (Px = this.frameDebug) || void 0 === Px || Px.wasmFrame(xx, px, gx, Zx, Ux.isSampling(), bx), null !== this.game) && (null === (Fx = this.frameDebug) || void 0 === Fx || Fx.inGame());
        const fx = this.sendsStartMs >= px ? this.sendsEndMs - this.sendsStartMs : 0,
          zx = Math.max(0, gx - px - bx - fx);
        if ("drawn" !== Zx) return void("paced" === Zx ? (this.pacedCpuMs += zx, this.mainStall.paced()) : "skipped" === Zx && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(px), Ux.onFrameStart(px);
        this.gpu.onFrame(xx.headerWord(wZ.F.GpuSampled), xx.headerWord(wZ.F.GpuTimed), xx.headerWord(wZ.F.GpuFrameUs), Ux.isSampling()) && Ux.onGpuSampleStarted(), Ux.onFrameCpu(zx + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(px)
      }
      framePaced() {
        var xx;
        this.mainStall.paced(), null === (xx = this.frameDebug) || void 0 === xx || xx.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const xx of this.timers) clearInterval(xx);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const xx = this.shell.joinedGame();
        if (xx !== this.game) {
          const gx = null === this.game;
          var px;
          if (this.game = xx, null !== xx) null === (px = this.frameDebug) || void 0 === px || px.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, gx ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== xx
      }
      countFpsFrame(xx) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = xx
        }
        this.fpsFrames++;
        const px = xx - this.fpsSpanStartMs;
        if (!(px < tf.e)) {
          if (!document.hidden) {
            const gx = 1e3 * this.fpsFrames / px;
            this.firstSpanFps ??= gx, this.initialFps = this.firstSpanFps, this.fpsOverTime = gx, (0, mf.g)(gx, xx)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = xx
        }
      }
      flush() {
        const xx = this.followGame(),
          {
            cpuFrameMs: px,
            refreshHz: gx,
            cpuBottleneck: Px,
            frameIntervalCv: Ux,
            ...bx
          } = this.tracker.snapshotAndReset(),
          Fx = this.shell.inGame(),
          fx = Fx && this.inGameAtLastFlush,
          zx = fx ? bx : (0, yf.c)(bx),
          kx = this.pacing.snapshotAndReset(fx);
        if (this.inGameAtLastFlush = Fx, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !xx || !this.shell.canSend()) return;
        const sx = performance.now(),
          wx = (0, Wf.x)((0, Wf.t)(sx), this.unsentPage),
          lx = function(xx, px, gx, Px, Ux, bx, Fx, fx) {
            var zx, kx, sx, ax, wx;
            const Nx = {},
              {
                canvas: lx
              } = xx,
              Ix = (0, Kf.l)({
                refreshHz: px.refreshHz,
                msaa: xx.msaa(),
                autoMsaaOff: (0, Uz.b)()
              });
            for (const cx of (0, Bf.e)()) {
              const vx = cx.name;
              let dx;
              if ((0, ef.$)(vx)) dx = (0, Wf.b)(vx);
              else if ((0, Wf.g)(vx)) dx = fx[vx];
              else if ((0, Kf.n)(vx)) dx = Ix[vx];
              else switch (vx) {
                case "fps":
                  dx = Px;
                  break;
                case "nF":
                  dx = Ux;
                  break;
                case "HF":
                  dx = (0, Zz.u)((0, Pz.g)().n);
                  break;
                case "BF":
                  dx = Math.max(lx.width, lx.height);
                  break;
                case "eF":
                  dx = Math.min(lx.width, lx.height);
                  break;
                case "XF":
                  dx = navigator.hardwareConcurrency || null;
                  break;
                case "yF":
                  dx = (0, dU.getWebGpuSupported)();
                  break;
                case "DF":
                  dx = null === xx.fallbackReason ? null : fz[xx.fallbackReason];
                  break;
                case "JF":
                  dx = px.cpuFrameMs;
                  break;
                case "QF":
                  dx = px.refreshHz;
                  break;
                case "KF":
                  dx = px.cpuBottleneck;
                  break;
                case "WF":
                  dx = px.frameIntervalCv;
                  break;
                case "tF":
                  dx = px.frameMs;
                  break;
                case "VF":
                  dx = px.tickMs;
                  break;
                case "rF":
                  dx = px.mainBusyShare;
                  break;
                case "mF":
                  dx = px.mainProbeDelayMs;
                  break;
                case "MF":
                  dx = px.longAnimationFramesPerMin;
                  break;
                case "GF":
                  dx = px.longAnimationFrameTimeShare;
                  break;
                case "SF":
                  dx = px.longAnimationFrameScriptShare;
                  break;
                case "uF":
                  dx = px.framesOver50msPerMin;
                  break;
                case "iF":
                  dx = px.framesOver100msPerMin;
                  break;
                case "EF":
                  dx = px.gpuPassMs;
                  break;
                case "jF":
                  dx = px.gpuSubmitToDoneMs;
                  break;
                case "RF":
                  dx = gx.lagP50Ms;
                  break;
                case "AF":
                  dx = gx.lagP90Ms;
                  break;
                case "af":
                  dx = (0, Hf.e)(bx);
                  break;
                case "CF":
                  dx = Fx;
                  break;
                case "pf":
                case "gf":
                case "Zf":
                case "Pf":
                case "Uf":
                case "bf":
                case "Ff":
                case "ff":
                case "zf":
                case "kf":
                case "sf":
                case "wf":
                case "Nf":
                case "lf":
                case "vf":
                  dx = null;
                  break;
                case "Df":
                  dx = (0, dU.getPlatformType)();
                  break;
                case "Jf":
                  dx = (0, dU.getGpuVendor)();
                  break;
                case "Qf":
                  dx = rf.c[xx.backend];
                  break;
                case "Kf":
                  dx = (0, Vf.d)();
                  break;
                case "Wf":
                  dx = (0, dU.getOperatingSystem)();
                  break;
                case "tf":
                  dx = (0, dU.getTrafficSource)();
                  break;
                case "Of":
                  dx = null !== (zx = Zx.e.get("gameEntrySource")) && void 0 !== zx ? zx : Xf.g;
                  break;
                case "Vf":
                  dx = null !== (kx = px.frameLimiter) && void 0 !== kx ? kx : Xf.g;
                  break;
                case "Mf":
                  dx = (0, Jf.i)();
                  break;
                case "Gf":
                  dx = null !== (sx = (0, Qf.h)()) && void 0 !== sx ? sx : Xf.g;
                  break;
                case "Sf":
                  dx = (0, Jf.e)(lx.width, lx.height);
                  break;
                case "uf":
                  dx = (0, Bf.i)(-(new Date).getTimezoneOffset());
                  break;
                case "xz":
                  dx = null !== (ax = xx.fallbackReason) && void 0 !== ax ? ax : Xf.g;
                  break;
                case "Zz":
                  dx = "ready";
                  break;
                case "Pz":
                  dx = (0, dU.getSoftwareRenderer)();
                  break;
                case "mf":
                  dx = (0, Mf.c)();
                  break;
                case "Ef":
                  dx = (0, Gf.d)().replayState;
                  break;
                case "jf":
                  dx = (0, Gf.d)().replaySelection;
                  break;
                case "Rf":
                  dx = null !== xx.shaderPackReach() ? "true" : "false";
                  break;
                case "Af":
                  dx = uf.shaderPackPage.presetLabel(null !== xx.shaderPackReach());
                  break;
                case "Uz":
                  dx = null !== (wx = xx.shaderPackReach()) && void 0 !== wx && wx.sceneDepth ? "true" : "false";
                  break;
                case "bz": {
                  const px = xx.shaderPackReach();
                  dx = null !== px && void 0 !== px && px.sunShadow ? "all" : null !== px && void 0 !== px && px.airShadow ? "air" : "none";
                  break
                }
                case "Fz":
                  dx = Sf.y;
                  break;
                case "Nz":
                  dx = (0, Wf.j)();
                  break;
                case "lz":
                  dx = Of.c;
                  break;
                case "rf": {
                  const px = xx.il();
                  dx = null === px ? Xf.g : String(px);
                  break
                }
                case "pz":
                case "gz":
                  dx = Xf.g;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${vx}`)
              }
              if (void 0 === dx) throw new Error(`Metric ${vx} has no value`);
              Nx[vx] = dx
            }
            return Nx
          }(this.shell, {
            cpuFrameMs: px,
            refreshHz: gx,
            cpuBottleneck: Px,
            frameIntervalCv: Ux,
            ...zx
          }, kx, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), wx);
        if (Ix = this.shell.writeCmd, cx = ax.ud, vx = function(xx) {
            const px = (0, Ox.f)((0, wg.j)(xx)),
              gx = new Uint8Array(Nx.Ed.BYTES + px.length);
            return new DataView(gx.buffer).setUint16(0, wg.e.AnalyticsUpdate, !0), gx.set(px, Nx.Ed.BYTES), gx
          }(lx), (0, sg.d)(), !Ix(Nx.m.Send, cx, vx)) return this.unsentPage = wx, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Ix, cx, vx;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Hf.c), (0, Wf.p)(lx, "wasm", sx)
      }
    }
    var sz = gx(43560);

    function az(xx, px, gx) {
      const Zx = new Map;
      return (0, sz.d)(((xx, gx, Zx) => px.Fk(xx, gx, Zx)), ((px, gx, Px) => {
        const Ux = `${px},${gx},${Px}`;
        return Zx.has(Ux) || Zx.set(Ux, (0, pg.c)(xx, px, gx, Px)), Zx.get(Ux)
      }), gx)
    }
    var wz = gx(43563),
      Nz = gx(44806);

    function lz(xx) {
      const px = null !== xx && 0 !== (Nx.s.playerFlags(xx.api.apiView, 0) & Nx.kd.CursorAim);
      px !== (0, Nz.p)() && (0, Nz.G)(px, null !== xx)
    }

    function Iz(xx) {
      return (0, WZ.d)(tZ.B, xx)
    }
    var cz = gx(44963);
    const vz = new Ux.e((xx => gx(54515)(`./${xx}/${xx}Client`)));
    let dz = null,
      Yz = null;
    async function qz(xx) {
      dz ??= gx.e(36).then((() => gx(42873))).then((xx => {
        Yz = xx.createDefaultClientPlugins
      }), (xx => {
        throw dz = null, xx
      })), await Promise.all([vz.load(xx), dz])
    }

    function hz(xx) {
      xx.load(new Rp(IP, new dP))
    }
    let nz = !1;
    const oz = new WeakMap;

    function Lz(xx) {
      try {
        xx()
      } catch (px) {
        console.error("[bloxd-wasm-client] a session-end step failed", px)
      }
    }

    function Tz(xx, px) {
      ! function() {
        var xx, px;
        aP.Howler.volume();
        const gx = aP.Howler;
        null === (xx = gx._autoResume) || void 0 === xx || xx.call(gx), null === (px = gx._autoSuspend) || void 0 === px || px.call(gx)
      }();
      const gx = new Yx(px.core, px.memory, px.audio);
      let Ux;
      try {
        Ux = new VP(gx, px.options)
      } catch (ax) {
        return xx.crash(GP.D, ax), null
      }(0, fx.f)(MP(gx, Ux));
      const kx = new AF({
        running: xx,
        api: gx,
        core: px.core,
        memory: px.memory,
        staleOr: px.staleOr,
        reportFault: px.reportReplayFault,
        options: px.options,
        sessionInfo: px.sessionInfo,
        replayShaderPack: px.replayShaderPack
      });
      (0, nZ.E)();
      const sx = new UP({
        api: gx,
        tables: Ux,
        sessionInfo: px.sessionInfo,
        gameFactory: xx => vz.loadedFactory(xx),
        defaultPlugins: (xx, px, gx, Zx) => {
          if (null === Yz) throw new Error("The default plugins started before they loaded");
          return Yz(xx, px, gx, Zx)
        },
        serverOptions: px.options,
        onNetEvent: xx => {
          kx.netEvent(xx), px.onNetEvent(xx)
        },
        playSound: (xx, gx, Zx, Px, Ux, bx, Fx) => px.audio.playGame(xx, gx, Zx, Px, Ux, bx, Fx),
        preloadSounds: xx => {
          px.audio.preload(Mp(xx))
        },
        onSessionEnd: () => {
          Lz(Px.l), Lz(TP), Lz((() => {
            Zx.e.set({
              openInGameMenuName: null
            })
          })), Lz((() => {
            px.audio.endSession()
          }))
        },
        beforeWrite: px.beforeWrite,
        beforeOp: px.beforeOp,
        cameraScreen: LP,
        showCameraFacing: CP,
        reportCameraFault: px.reportCameraFault,
        onEventOverflow: px.onEventOverflow,
        screenBandY: Fx.j,
        replayEntities: kx.entityHooks,
        hasPackModel: px.hasPackModel,
        connectionSuspended: px.connectionSuspended
      });
      return sx.attach(xx), oz.set(sx, kx), zP(sx.items, px.audio), px.audio.preload(Mp(kP.e)),
        function(xx) {
          xx.setClientFreeCameraGrant("isDev", !1);
          const px = px => {
            xx.setClientFreeCameraGrant("hasDeveloperRank", px.playerHasRank("developer"))
          };
          (0, bx.n)("userContextUpdated", px)
        }(sx), nz || (nz = !0, (0, bx.n)("appManagerUpdated|openInGameMenuName", (xx => {
          !xx && (0, zx.n)().includes(zx.b) && (0, zx.q)(zx.b)
        }))), sx
    }

    function Cz(xx) {
      try {
        xx.closeGame()
      } finally {
        var px;
        null === (px = oz.get(xx)) || void 0 === px || px.stop(), oz.delete(xx)
      }
    }
  },
  44811: (xx, px, gx) => {
    gx.d(px, {
      c: () => hx,
      g: () => ax,
      i: () => dx,
      j: () => qx,
      m: () => Yx,
      o: () => nx
    });
    var Zx = gx(884),
      Px = gx(24),
      Ux = gx(32),
      bx = gx(5004),
      Fx = gx(1547),
      fx = gx(36846),
      zx = gx(988),
      kx = gx(110),
      sx = gx(876);

    function ax() {
      var xx;
      const px = (0, bx.C)(),
        gx = function(xx, px) {
          return {
            sampleCount: xx.antiAliasing ? 4 : 1,
            n: (0, bx.t)(xx.pixelScale, px),
            pixelated: (0, bx.q)(xx.pixelSmoothing)
          }
        }(Px.e.get("clientEscMenuOptions"), px);
      return gx.sampleCount > 1 && (0, fx.b)() && (gx.sampleCount = 1), gx.n = null !== (xx = (0, fx.o)()) && void 0 !== xx ? xx : gx.n, Zx.k.includes((0, kx.getSoftwareRenderer)()) && (gx.sampleCount = 1, gx.n = Math.max(gx.n, (0, bx.t)(sx.m.pixelScale, px))), gx
    }
    let wx = null,
      Nx = null;
    const lx = new Set;
    let Ix = null;

    function cx() {
      for (const xx of lx) xx()
    }

    function vx() {
      if (null === wx) {
        const xx = document.createElement("div");
        xx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", xx.setAttribute("aria-hidden", "true"), document.body.append(xx), Nx = xx, wx = new bx.b(xx, cx)
      }
      return wx
    }

    function dx(xx) {
      const px = (0, bx.j)(),
        [gx, Zx] = vx().size(px);
      return (0, bx.g)(gx, Zx, px, xx.n)
    }

    function Yx(xx) {
      var px, gx, Zx, Px;
      const Ux = (0, bx.j)(),
        [fx, zx] = vx().size(Ux);
      if (fx <= 0 || zx <= 0) return null;
      const kx = (0, bx.g)(fx, zx, Ux, ax().n);
      return (0, bx.c)(xx, kx), xx.style.left = `${null!==(px=null===(gx=Ix)||void 0===gx?void 0:gx.rect.left)&&void 0!==px?px:0}px`, xx.style.top = `${null!==(Zx=null===(Px=Ix)||void 0===Px?void 0:Px.rect.top)&&void 0!==Zx?Zx:0}px`, (0, Fx.Z)(xx.style, Ix), kx
    }

    function qx(xx) {
      Ix = xx, vx(), (0, Fx.R)(Nx.style, xx, ""), cx()
    }

    function hx(xx, px) {
      xx.style.imageRendering = (0, bx.G)(px.pixelated)
    }

    function nx(xx, px) {
      const gx = (0, Ux.n)("appManagerUpdated|clientEscMenuOptions", (() => {
          hx(xx, ax()), px()
        })),
        Zx = (0, fx.v)(px),
        Px = (0, zx.m)(px);
      return vx(), lx.add(px), () => {
        gx(), Zx(), Px(), lx.delete(px)
      }
    }
  },
  44886: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      i: () => vx,
      m: () => fx,
      n: () => nx,
      r: () => hx,
      v: () => Lx,
      w: () => Tx
    });
    var Zx = gx(3032);
    const Px = 8388608,
      Ux = 1e3,
      bx = 3e4;
    class Fx extends Error {
      constructor(xx, px, gx) {
        super(`${"fetch"===xx?"fetching":"decoding"} ${px} failed`, gx), this.stage = xx, this.source = px, this.name = "ShellImageError"
      }
    }
    async function fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.M,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return kx(await zx(xx, px), "string" === typeof xx ? xx : null, gx)
    }
    async function zx(xx, px) {
      if ("string" !== typeof xx) return xx;
      try {
        return await px(xx)
      } catch (gx) {
        throw new Fx("fetch", xx, {
          cause: gx
        })
      }
    }
    async function kx(xx, px, gx) {
      try {
        const px = new Blob([xx.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(px, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: gx
        })
      } catch (Zx) {
        throw new Fx("decode", null !== px && void 0 !== px ? px : `${xx.byteLength} bytes`, {
          cause: Zx
        })
      }
    }
    let sx = null;
    const ax = new Map;
    let wx = 1;
    const Nx = new Map,
      lx = new Map,
      Ix = new Map;
    let cx = null;

    function vx(xx) {
      var px;
      if (sx = xx, null !== xx) {
        null === (px = xx.nbx) || void 0 === px || px.call(xx, qx);
        for (const [px, gx] of ax) dx(xx, px, gx);
        ax.clear()
      }
    }

    function dx(xx, px, gx) {
      Nx.has(px) && void 0 !== xx.Tbx ? xx.Tbx(px, gx) : xx.obx(px, gx)
    }

    function Yx(xx, px) {
      sx ? dx(sx, xx, px) : ax.set(xx, px)
    }

    function qx(xx) {
      const px = Nx.get(xx);
      void 0 === px || px.decoding || (px.decoding = !0, kx(px.bytes, px.url, px.orientation).then((gx => {
        px.decoding = !1, Nx.get(xx) === px ? (px.failures = 0, Yx(xx, gx)) : gx.close()
      }), (gx => {
        px.decoding = !1, px.failures++, 1 === px.failures && console.warn(`shellImages: decoding image ${xx} again failed; trying again until it decodes`, gx), setTimeout((() => {
          qx(xx)
        }), Math.min(Ux * 2 ** (px.failures - 1), bx))
      })))
    }

    function hx(xx) {
      const px = wx++;
      return Yx(px, xx), px
    }
    async function nx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx.M,
        Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
        Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      if (Ux && "string" === typeof px && function() {
          if (null === cx) {
            if ("undefined" === typeof window) return !1;
            let xx = new URLSearchParams(window.location.search).get("labAtlasReuse");
            if (null === xx) try {
              xx = window.localStorage.getItem("labAtlasReuse")
            } catch {}
            cx = "off" !== xx
          }
          return cx
        }()) {
        const Zx = function(xx, px, gx, Zx) {
          const Px = `${gx} ${xx}`,
            Ux = lx.get(Px);
          if (void 0 === Ux) {
            const Ux = {
              key: Px,
              holders: new Set([Zx]),
              loaded: ox(xx, px, gx, !0)
            };
            return lx.set(Px, Ux), Ux.loaded.then((xx => {
              Ix.set(xx.id, Ux)
            }), (() => {
              lx.get(Px) === Ux && lx.delete(Px)
            })), Ux.loaded
          }
          if (Ux.holders.has(Zx)) return null;
          return Ux.holders.add(Zx), Ux.loaded.catch((() => ox(xx, px, gx, !0)))
        }(px, gx, Px, xx);
        if (null !== Zx) return Zx
      }
      return ox(px, gx, Px, Ux)
    }
    async function ox(xx, px, gx, Zx) {
      const Ux = "string" === typeof xx ? xx : null,
        bx = await zx(xx, px),
        Fx = await kx(bx, Ux, gx),
        {
          width: fx,
          height: sx
        } = Fx,
        ax = wx++;
      return Zx && fx * sx * 4 >= Px && Nx.set(ax, {
        bytes: bx.slice(),
        url: Ux,
        orientation: gx,
        decoding: !1,
        failures: 0
      }), Yx(ax, Fx), {
        id: ax,
        width: fx,
        height: sx
      }
    }

    function Lx(xx, px) {
      const gx = Ix.get(px);
      void 0 !== gx && (!gx.holders.delete(xx) || gx.holders.size > 0) || Cx(px)
    }

    function Tx(xx) {
      const px = Ix.get(xx);
      void 0 !== px && px.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${xx} is shared: releaseHeldImage releases it once its last holder does`) : Cx(xx)
    }

    function Cx(xx) {
      var px;
      const gx = Ix.get(xx);
      void 0 !== gx && (Ix.delete(xx), lx.get(gx.key) === gx && lx.delete(gx.key)), Nx.delete(xx);
      const Zx = ax.get(xx);
      if (Zx) return Zx.close(), void ax.delete(xx);
      null === (px = sx) || void 0 === px || px.Cbx(xx)
    }
  },
  54515: (xx, px, gx) => {
    var Zx = {
      "./bedwars/bedwarsClient": [43e3, 195, 190, 10],
      "./bridgeBattle/bridgeBattleClient": [43103, 11],
      "./buildAFactory2/buildAFactory2Client": [42130, 97, 94, 98, 95, 308, 12],
      "./carDash/carDashClient": [43107, 98, 13],
      "./classic/classicClient": [43115, 14],
      "./classic/smp2/smp2Client": [43123, 15],
      "./clutch/clutchClient": [43144, 16],
      "./containmentBreach/containmentBreachClient": [43152, 246, 17],
      "./cooking/cookingClient": [43264, 18],
      "./defusal/defusalClient": [43268, 19],
      "./frontline/frontlineClient": [43277, 97, 94, 98, 95, 20],
      "./goalRush/goalRushClient": [43293, 21],
      "./greenville/greenvilleClient": [43301, 185, 247, 22],
      "./hideseek/hideseekClient": [43351, 23],
      "./luckyBedwars/luckyBedwarsClient": [43360, 24],
      "./murderMystery/murderMysteryClient": [43365, 25],
      "./ninetyNineNights/ninetyNineNightsClient": [43374, 26],
      "./oneBlock/oneBlockClient": [43376, 27],
      "./plots/plotsClient": [43400, 28],
      "./pvpCiv/pvpCivClient": [43471, 29],
      "./secretSanta/secretSantaClient": [43475, 313, 30],
      "./shooting/shootingClient": [43480, 31],
      "./skyIslands/skyIslandsClient": [43487, 32],
      "./skyblock/skyblockClient": [42178, 97, 300, 185, 280, 33],
      "./snowballForts/snowballFortsClient": [43489, 315, 34],
      "./tsunami/tsunamiClient": [43497, 35]
    };

    function Px(xx) {
      if (!gx.o(Zx, xx)) return Promise.resolve().then((() => {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }));
      var px = Zx[xx],
        Px = px[0];
      return Promise.all(px.slice(1).map(gx.e)).then((() => gx(Px)))
    }
    Px.keys = () => Object.keys(Zx), Px.id = 54515, xx.exports = Px
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);