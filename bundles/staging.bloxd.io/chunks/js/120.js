export const id = 120;
export const ids = [120];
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
  39758: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      LOOK_DEBUG_HEADER: () => kx,
      endLookDebugTake: () => cx,
      noteLookDroppedCopy: () => vx,
      saveLookCapture: () => dx,
      startLookDebug: () => Ix
    });
    var Zx = gx(6830),
      Px = gx(4468),
      Ux = gx(2355);
    const bx = new Map(Object.entries(Zx.l).map((xx => {
      let [px, gx] = xx;
      return [gx, px]
    })));

    function Fx(xx) {
      return (0, Ux.E)(xx).toFixed(1)
    }

    function fx(xx, px) {
      return `camera set by ${bx.get(xx[px+1])}: heading ${`${Fx(xx[px+2])} -> ${Fx(xx[px+4])}`} deg, pitch ${`${Fx(xx[px+3])} -> ${Fx(xx[px+5])}`} deg, at ${xx[px].toFixed(1)} ms`
    }
    var zx = gx(39762);
    const kx = 2;

    function sx(xx) {
      return Number.isFinite(xx) ? String(Math.round(10 * xx) / 10) : String(xx)
    }

    function ax(xx) {
      return Number.isFinite(xx) ? xx.toFixed(1) : String(xx)
    }
    class wx {
      constructor() {
        this.frames = 0, this.looked = 0, this.idle = 0, this.rV = 0, this.pastLimit = 0, this.lockSkips = 0, this.CI = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned = [0, 0], this.peakRate = 0, this.events = 0, this.eventMax = 0, this.bigEvents = 0, this.cameraSets = 0, this.cameraSetsLost = 0, this.menuFrames = 0, this.frozenFrames = 0, this.locklessFrames = 0, this.unpointedDrops = 0, this.menuDrops = 0, this.frozenDrops = 0, this.pointers = new Map, this.pointerMoves = 0, this.outliers = 0, this.eventLines = 0, this.suppressed = 0
      }
      moved() {
        return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.rV > 0 || this.dropped > 0 || this.cameraSets > 0
      }
      unlooked() {
        return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
      }
      inputWorthLogging() {
        return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
      }
      hasEvent() {
        return this.rV > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
      }
    }
    class Nx {
      constructor() {
        var xx = this;
        this.topicOn = (0, Px.k)("look"), this.remote = (0, Px.l)(), this.tally = new wx, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (zx.j.step(px, gx), !xx.topicOn) return;
          const Zx = px[gx],
            Px = px[gx + 1],
            Ux = px[gx + 2],
            bx = px[gx + 3],
            Fx = px[gx + 4],
            fx = px[gx + 5],
            kx = px[gx + 6],
            wx = px[gx + 7],
            Nx = px[gx + 8],
            lx = px[gx + 9],
            Ix = xx.tally;
          switch (Ix.frames++, Ix.menuFrames += px[gx + 10], Ix.frozenFrames += px[gx + 11], Ix.locklessFrames += px[gx + 12], Ix.unpointedDrops += px[gx + 13], Ix.menuDrops += px[gx + 14], Ix.frozenDrops += px[gx + 15], kx) {
            case zx.i.idle:
              return void Ix.idle++;
            case zx.i.CI:
              return void Ix.CI++;
            case zx.i.mV:
              return Ix.lockSkips++, void(0 === Ux && 0 === bx || xx.outlier(`lock skip dropped raw (${sx(Ux)}, ${sx(bx)}) at ${ax(Zx)} ms`))
          }
          Ix.looked++, Number.isFinite(Px) && (Ix.dtMin = Math.min(Ix.dtMin, Px), Ix.dtMax = Math.max(Ix.dtMax, Px), Ix.dtSum += Px, Px > 0 && (Ix.peakRate = Math.max(Ix.peakRate, Math.hypot(Fx, fx) / Px))), Ix.raw[0] += Ux, Ix.raw[1] += bx, 0 === Ux && 0 === bx || Ix.rawFrames++, Ix.turned[0] += Fx, Ix.turned[1] += fx;
          const cx = Math.abs(Ux) > lx || Math.abs(bx) > lx,
            vx = `raw (${sx(Ux)}, ${sx(bx)}) over ${ax(Px)} ms, limit ${sx(lx)}, filter v (${wx.toFixed(3)}, ${Nx.toFixed(3)}) px/ms, at ${ax(Zx)} ms`;
          kx === zx.i.rV ? (Ix.rV++, xx.outlier(`spike put right: ${vx} -> turned (${sx(Fx)}, ${sx(fx)})`)) : cx ? (Ix.pastLimit++, xx.outlier(`kept past limit: ${vx}`)) : Px > 50 && (Ix.longFrames++, xx.remote || xx.outlier(`long frame: ${vx}, turned in full`))
        }, this.pointerType = "none", this.pointerMoved = !1, this.onPointer = xx => {
          this.pointerType = xx.pointerType, this.pointerMoved = "pointermove" === xx.type
        }, this.onMouseMove = xx => {
          var px;
          const gx = null !== document.pointerLockElement;
          if (zx.j.mouseMove(xx, gx), !this.topicOn) return;
          const Zx = this.tally,
            {
              movementX: Px,
              movementY: Ux
            } = xx;
          Zx.events++, Zx.pointers.set(this.pointerType, (null !== (px = Zx.pointers.get(this.pointerType)) && void 0 !== px ? px : 0) + 1);
          const bx = Math.max(Math.abs(Px), Math.abs(Ux));
          Zx.eventMax = Math.max(Zx.eventMax, bx), bx > 0 && ("touch" !== this.pointerType || this.pointerMoved) && Zx.pointerMoves++, bx >= 200 && (Zx.bigEvents++, this.eventOutlier(`big mousemove (${Px}, ${Ux}) at ${ax(xx.timeStamp)} ms, lock ${gx?"vk":"free"}`))
        }, this.onLockChange = () => {
          const xx = document.pointerLockElement;
          xx ? zx.j.lockGained() : zx.j.change(zx.c.lockLost), this.topicOn && (0, Px.i)("look", `pointer lock ${xx?`gained (${xx.tagName.toLowerCase()})`:"lost"} at ${ax(performance.now())} ms`)
        }, this.onLockError = () => {
          zx.j.change(zx.c.lockError), this.topicOn && (0, Px.i)("look", `pointer lock request failed at ${ax(performance.now())} ms`)
        }, this.onVisibility = () => {
          zx.j.change("hidden" === document.visibilityState ? zx.c.hidden : zx.c.visible), this.topicOn && (0, Px.i)("look", `page ${document.visibilityState} at ${ax(performance.now())} ms`)
        }, this.onFocus = () => {
          zx.j.change(zx.c.focus)
        }, this.onBlur = () => {
          zx.j.change(zx.c.blur)
        }, this.flush = () => {
          if (this.takeRecords(), !this.topicOn) return;
          const xx = this.tally;
          if (this.tally = new wx, !xx.moved()) return;
          if (this.remote && !xx.hasEvent()) {
            const px = performance.now();
            if (!xx.unlooked() || px - this.unlookedAtMs < 1e4) return;
            this.unlookedAtMs = px
          }
          const px = xx.looked > 0 ? xx.dtSum / xx.looked : NaN,
            gx = [`${xx.frames} frames (${xx.looked} looked, ${xx.idle} idle${"wasm"===zx.j.client?`, ${xx.CI} carried`:""})`, `dt avg ${ax(px)} min ${ax(xx.dtMin)} max ${ax(xx.dtMax)}, ${xx.longFrames} long`, `${xx.events} mousemoves (max ${sx(xx.eventMax)} px, ${xx.bigEvents} big)`, `raw (${sx(xx.raw[0])}, ${sx(xx.raw[1])}) turned (${sx(xx.turned[0])}, ${sx(xx.turned[1])})`, `peak ${xx.peakRate.toFixed(2)} px/ms`, `put right ${xx.rV}, past limit ${xx.pastLimit}, lock skips ${xx.lockSkips}`, "lock " + (document.pointerLockElement ? "vk" : "free")];
          xx.dropped > 0 && gx.push(`${xx.dropped} doubled spike copies dropped`), xx.cameraSets > 0 && gx.push(`${xx.cameraSets} camera sets`), xx.cameraSetsLost > 0 && gx.push(`${xx.cameraSetsLost} camera set records lost`), xx.lost > 0 && gx.push(`${xx.lost} records lost`), xx.suppressed > 0 && gx.push(`${xx.suppressed} outlier lines not shown`), (0, Px.i)("look", `1s: ${gx.join("; ")}`);
          const Zx = [];
          xx.events > 0 && Zx.push(`moves by pointer: ${Array.from(xx.pointers,(xx=>{let[px,gx]=xx;return`${px} ${gx}`})).join(", ")}`), "wasm" === zx.j.client && Zx.push(`menu ${xx.menuFrames}, frozen ${xx.frozenFrames}, lockless ${xx.locklessFrames} frames`, `moves dropped: unpointed ${xx.unpointedDrops}, menu ${xx.menuDrops}, frozen ${xx.frozenDrops}`), Zx.length > 0 && (!this.remote || xx.inputWorthLogging()) && (0, Px.i)("look", `1s input: ${Zx.join("; ")}`)
        }
      }
      start(xx, px) {
        if (zx.j.start(xx, null !== document.pointerLockElement), this.takes = px, this.topicOn) {
          const {
            screen: px
          } = window;
          (0, Px.i)("look", `start: ${xx} client, dpr ${window.devicePixelRatio}, screen ${px.width}x${px.height}, pointer lock ${document.pointerLockElement?"vk":"free"}`)
        }
        if (!this.started) {
          if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
              capture: !0,
              passive: !0
            }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychange", this.onVisibility), setInterval(this.flush, 1e3), this.topicOn)
            for (const xx of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(xx, this.onPointer, {
              capture: !0,
              passive: !0
            });
          this.topicOn && !this.remote && (0, Px.h)("look", (() => zx.j.dumpText()))
        }
      }
      outlier(xx) {
        const px = this.tally;
        px.outliers >= 20 ? px.suppressed++ : (px.outliers++, (0, Px.i)("look", xx))
      }
      eventOutlier(xx) {
        const px = this.tally;
        px.eventLines >= 10 ? px.suppressed++ : (px.eventLines++, (0, Px.i)("look", xx))
      }
      takeRecords() {
        if (null === this.takes) return;
        const xx = this.takes.look();
        if (xx.length >= kx) {
          this.counted(zx.c.stepsLost, xx[0]), this.counted(zx.c.droppedCopies, xx[1]);
          for (let px = kx; px + zx.g <= xx.length; px += zx.g) this.record(xx, px)
        }
        const px = this.takes.cameraSets();
        if (px.length >= Zx.c) {
          this.counted(zx.c.cameraSetsLost, px[0]);
          for (let xx = Zx.c; xx + Zx.f <= px.length; xx += Zx.f) zx.j.cameraSet(px, xx), this.topicOn && (this.tally.cameraSets++, this.outlier(fx(px, xx)))
        }
      }
      droppedCopy() {
        this.counted(zx.c.droppedCopies, 1)
      }
      counted(xx, px) {
        if (0 === px) return;
        if (zx.j.change(xx, px), !this.topicOn) return;
        const gx = this.tally;
        xx === zx.c.droppedCopies ? gx.dropped += px : xx === zx.c.stepsLost ? gx.lost += px : gx.cameraSetsLost += px
      }
      endTake() {
        this.takeRecords(), this.takes = null
      }
    }
    let lx = null;

    function Ix(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return lx ??= new Nx, lx.start(xx, px), lx.record
    }

    function cx() {
      var xx;
      null === (xx = lx) || void 0 === xx || xx.endTake()
    }

    function vx() {
      var xx;
      null === (xx = lx) || void 0 === xx || xx.droppedCopy()
    }
    async function dx(xx) {
      var px;
      null === (px = lx) || void 0 === px || px.takeRecords();
      const {
        clientHintsRead: Zx,
        debugDeviceLines: Px
      } = await gx.e(38).then((() => gx(36694)));
      await Zx, zx.j.save({
        ...xx,
        device: Px()
      })
    }
  },
  6830: (xx, px, gx) => {
    gx.d(px, {
      $: () => hx,
      $b: () => Px,
      A: () => Fx,
      B: () => Zx,
      Bb: () => Vx,
      Cb: () => Qx,
      F: () => Ux,
      Fb: () => tx,
      Gb: () => Kx,
      Hb: () => cx,
      J: () => qx,
      Kb: () => Bx,
      M: () => Ax,
      Nb: () => Hx,
      Ob: () => Wx,
      Q: () => ax,
      Qb: () => ux,
      Rb: () => Ox,
      S: () => wx,
      Sb: () => Mx,
      Tb: () => Gx,
      U: () => sx,
      Ub: () => Tx,
      W: () => kx,
      Xb: () => Cx,
      Yb: () => rx,
      Z: () => fx,
      c: () => dx,
      cb: () => zx,
      dc: () => Rx,
      eb: () => Ix,
      f: () => vx,
      gb: () => lx,
      hb: () => ex,
      i: () => jx,
      jb: () => yx,
      l: () => Yx,
      nb: () => Dx,
      p: () => Ex,
      q: () => Nx,
      r: () => Lx,
      rb: () => Xx,
      s: () => mx,
      v: () => ox,
      vb: () => Jx,
      x: () => nx,
      y: () => bx,
      yb: () => ix,
      zb: () => Sx
    });
    const Zx = 32,
      Px = 33.333333333333336,
      Ux = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      bx = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Fx = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      fx = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      zx = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      kx = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      sx = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ax = 14,
      wx = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      Nx = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      lx = 8,
      Ix = 1,
      cx = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      vx = 6,
      dx = 1,
      Yx = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      qx = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      hx = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      nx = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      ox = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Lx = 4,
      Tx = 4,
      Cx = 65535,
      Hx = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      Bx = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ex = 88,
      Xx = 0,
      yx = 24,
      Dx = 48,
      Jx = 80,
      Qx = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      Kx = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Wx = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      tx = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Ox = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Vx = 65535,
      Mx = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Gx = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Sx = 2,
      ux = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      ix = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      rx = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      mx = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Ex = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      jx = 8,
      Rx = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      Ax = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);