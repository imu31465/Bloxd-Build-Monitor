export const id = 193;
export const ids = [193];
export const modules = {
  42813: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      f: () => bx
    });
    var Zx = gx(32);
    let Px = !1;

    function Ux() {
      return Px
    }

    function bx(xx) {
      Px !== xx && (Px = xx, Zx.m.Ak("replayViewer|videoExportChanged"))
    }
  },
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
  42780: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(32),
      Px = gx(1540),
      Ux = gx(3085);
    const bx = "Reconnecting";
    class Fx {
      constructor(xx) {
        this.hooks = xx, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = xx => {
          xx.persisted || this.leave()
        }, this.controller = new Ux.e((px => xx.reconnect(px)), {
          isSessionLive: () => !this.ended && xx.isLive(),
          onPhaseChanged: xx => {
            this.onPhaseChanged(xx)
          },
          onReconnected: px => {
            xx.onReconnected(px)
          },
          onGaveUp: px => {
            !this.ended && xx.isLive() && xx.onGaveUp(this.sessionBased, px)
          }
        })
      }
      onInitialInfo(xx, px) {
        this.graceMs = xx, this.sessionBased = px
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(xx) {
        this.ended || this.controller.onConnectionLost(xx, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const xx = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          px = this.controller.heldToken;
        this.end(), xx && "" !== px && this.hooks.releaseSeat(px)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(xx) {
        const px = (0, Ux.y)(xx);
        px !== this.stopped && (this.stopped = px, this.hooks.freeze(px));
        const gx = "frozen" === xx || "resuming" === xx && this.frozen;
        gx && !this.frozen ? (0, Px.u)(bx, {
          overridesPause: !0
        }) : !gx && this.frozen && (0, Px.q)(bx), this.frozen = gx, this.setListening("connected" !== xx), Zx.m.Ak(Ux.x, gx ? "frozen" : xx)
      }
      setListening(xx) {
        xx !== this.listening && (this.listening = xx, xx ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  42787: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(41304);
    class Px {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = xx, this.now = px, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var xx;
          const px = this.now(),
            gx = px - this.lastCheckAt <= 2e3;
          this.lastCheckAt = px;
          const Px = "visible" === document.visibilityState;
          !Px || gx && this.wasVisible || (this.resumedAt = px), this.wasVisible = Px, Px && null !== (xx = Zx.c.serverSilenceExcused) && void 0 !== xx && xx.call(Zx.c) ? this.lastHeardAt = px : Px && px - this.lastHeardAt > 12e3 && px - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = px(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  42797: (xx, px, gx) => {
    gx.d(px, {
      c: () => ax,
      f: () => wx
    });
    var Zx = gx(2119),
      Px = gx(909),
      Ux = gx(2087),
      bx = gx(2258),
      Fx = gx(1444),
      fx = gx(825),
      zx = gx(1376);
    async function kx(xx, px) {
      const {
        "3PSIDMCPP": gx
      } = await (0, zx.postJsonWithMetricsCookiesAndJsonResponse)(`${Fx.clientSideServerUrls.indexUrl}/index/app-attestation`, px, {
        retries: 0
      }, xx.getMetricsCookies());
      xx.setAppAttestedAuthJwt(gx)
    }
    async function sx(xx) {
      if ("mobileAndroid" === fx.siteUsed && await async function(xx) {
          try {
            return await kx(xx, {
              trafficCode: await xx.getTrafficCode()
            }), !0
          } catch (px) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", px), !1
          }
        }(xx)) return !0;
      try {
        const {
          token: px
        } = await (0, bx.c)();
        return await kx(xx, {
          appCheckToken: px
        }), !0
      } catch (px) {
        return px instanceof Zx.d && "failed" === px.code ? (console.warn("The app couldn't get an App Check token:", px), xx.markAppAttestationTried()) : console.error("Failed to attest the app:", px), !1
      }
    }
    async function ax(xx, px) {
      return function(xx) {
        return "object" === typeof xx && null !== xx && xx.code === Px.d.VpnIp.code
      }(px) && function(xx) {
        return Ux.appBridge.supports("appCheck") && xx.isLoggedIn() && !xx.hasTriedAppAttestation()
      }(xx) && await sx(xx)
    }
    async function wx(xx, px) {
      try {
        return await px()
      } catch (gx) {
        if (!await ax(xx, gx)) throw gx
      }
      return px()
    }
  },
  42793: (xx, px, gx) => {
    gx.d(px, {
      c: () => ax,
      g: () => kx
    });
    var Zx = gx(909),
      Px = gx(2280),
      Ux = gx(1455),
      bx = gx(11321);
    const Fx = [250, 500, 1e3, 2e3, 1250],
      fx = 406;

    function zx(xx) {
      if ("object" !== typeof xx || null === xx) return !1;
      const {
        code: px,
        message: gx
      } = xx, Px = Zx.d.duplicateLobbyNameError;
      return (px === Px.code || px === fx) && (gx === Px.text || gx === Px.text + Zx.l)
    }
    async function kx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px.d;
      for (let Px = 0;; Px++) {
        let bx;
        (0, Ux.o)(px);
        try {
          return await xx()
        } catch (Zx) {
          if (bx = Fx[Px], void 0 === bx || !zx(Zx)) throw Zx
        }
        await gx(bx, px)
      }
    }
    const sx = new Set([Zx.d.duplicateLobbyNameError.code, Zx.d.lobbyCantBeCreated.code, Zx.d.roomDisposedEarlyError.code, Zx.d.roomDisposedLateError.code, Zx.d.serverRoomLimitReached.code]);

    function ax(xx) {
      if (zx(xx)) return !0;
      const px = (0, bx.h)(xx);
      return "number" === typeof px && sx.has(px)
    }
  },
  11312: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      i: () => fx
    });
    var Zx = gx(488);

    function Px(xx) {
      if (!xx.startsWith("{")) return xx;
      let px;
      try {
        px = JSON.parse(xx)
      } catch {
        return xx
      }
      return function(xx) {
        if (null === (0, Zx.Re)(xx)) return !1;
        const {
          params: px
        } = xx;
        return void 0 === px || "object" === typeof px && null !== px && Object.values(px).every((xx => "string" === typeof xx))
      }(px) ? px : xx
    }
    var Ux = gx(1429),
      bx = gx(1480);

    function Fx(xx) {
      return (0, Ux.z)(bx.g.get().getCurrentLanguageCode(), xx.translationKey, xx.params)
    }

    function fx(xx) {
      const px = Px(xx);
      return "string" === typeof px ? px : Fx(px)
    }

    function zx(xx) {
      const px = Px(xx);
      return "string" === typeof px ? px : Fx({
        translationKey: "moderation:kicked",
        params: {
          reason: Fx(px)
        }
      })
    }
  },
  39935: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      f: () => kx,
      i: () => wx,
      j: () => sx
    });
    var Zx = gx(488),
      Px = gx(1056),
      Ux = gx(1064),
      bx = gx(47);
    const Fx = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fx = "playSessionGameNameWithVariation",
      zx = "wasMatchmakePlayer";

    function kx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
      (0, Ux.h)(xx, Fx)
    }

    function sx() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).setItem(zx, !0)
    }

    function ax() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
      return (0, Ux.c)(xx, Fx)
    }

    function wx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bx.g;
      const gx = (0, Ux.c)(px, Fx),
        kx = function(xx) {
          const px = xx.getItem(fx);
          return "string" !== typeof px ? null : px
        }(px),
        sx = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).getItem(zx)
        }(px);
      let ax;
      return ax = null !== gx && null !== kx && (0, Ux.f)(px, Fx) && function(xx, px, gx) {
          const Px = (0, Zx.ac)(xx),
            Ux = (0, Zx.ac)(px),
            bx = (0, Zx.Zb)(xx),
            Fx = (0, Zx.Zb)(px);
          return !(Px !== Ux || !gx) || Px === Ux && bx === Fx
        }(kx, xx, sx) ? gx : (0, Px.e)(), (0, Ux.l)(px, Fx, ax), px.setItem(fx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).removeItem(zx)
        }(px), ax
    }
  },
  39933: (xx, px, gx) => {
    gx.d(px, {
      c: () => nx,
      f: () => ox
    });
    var Zx = gx(775),
      Px = gx(142),
      Ux = gx(1031),
      bx = gx(766),
      Fx = gx(3574),
      fx = gx(488),
      zx = gx(779),
      kx = gx(1046),
      sx = gx(1085),
      ax = gx(6084),
      wx = gx(110),
      Nx = gx(825),
      lx = gx(2157),
      Ix = gx(806),
      cx = gx(39935),
      vx = gx(47),
      dx = gx(1061),
      Yx = gx(1033),
      qx = gx(39475),
      hx = gx(1626);

    function nx() {
      var xx, px;
      return [...null !== (xx = navigator.languages) && void 0 !== xx ? xx : [null !== (px = navigator.language) && void 0 !== px ? px : "none"], "En-GB"]
    }

    function ox(xx, px, gx, ox, Lx) {
      const Tx = (0, Zx.l)(px) ? (0, Zx.r)(px) : null,
        Cx = xx.isLoggedIn() && void 0 !== (0, Px.d)(Ux.o, Nx.siteUsed) ? (0, Yx.f)() : null,
        {
          review: Hx
        } = (0, hx.c)(),
        Bx = {
          cookies: (0, lx.getAllCookiesForGameNameWithVariation)(px),
          isMobile: (0, wx.isMobile)(),
          isUsingCustomGameTexturePack: null !== Tx && Lx(Tx),
          generalCookies: {
            joinDiscord: !!vx.e.getItem("DiscordPressed"),
            newGo: ax.b,
            ...xx.getMetricsCookies(),
            trafficCode: ox,
            compliance: wx.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, wx.getBrowserName)(),
            version: (0, wx.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, wx.getPlatformType)(),
            deviceType: (0, Ix.d)()
          },
          isLoggedIn: xx.isLoggedIn(),
          lobbyName: gx,
          languages: nx(),
          version: bx.e,
          siteUsed: Nx.siteUsed,
          subsiteUsed: Nx.subsiteUsed,
          playSessionId: (0, cx.i)(px),
          visitSessionId: (0, dx.getVisitSessionId)(),
          clientReason: kx.s.reason,
          budgetBasis: (0, qx.j)(),
          utcOffsetMinutes: (0, Fx.h)(),
          ...null !== sx.o && {
            diagClaim: sx.o.claimId
          },
          ...null !== Cx && {
            webGpuLoss: Cx
          },
          ...null !== Hx && {
            review: Hx
          }
        };
      return null !== Tx && (0, fx.Wc)(Tx) ? (Bx.lobbyName = (0, Zx.j)(Tx, (0, Zx.n)(px), gx), {
        roomName: `classic_${zx.e}`,
        joinOptions: Bx
      }) : {
        roomName: px,
        joinOptions: Bx
      }
    }
  },
  42809: (xx, px, gx) => {
    gx.d(px, {
      c: () => wx,
      g: () => ax
    });
    const Zx = "ue:",
      Px = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Ux = "[A-Za-z0-9]{1,24}",
      bx = 15,
      Fx = new RegExp(`^${Ux}$`);
    new RegExp(`^${Zx}(${[...Px,"other"].join("|")}):(?:n|k(${Ux})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function fx(xx, px, gx, Ux, fx) {
      const zx = "string" === typeof xx && Px.includes(xx) ? xx : "other";
      let kx = "n";
      return "string" === typeof px ? kx = Fx.test(px) ? `k${px}` : "n" : "number" === typeof gx && Number.isInteger(gx) && gx >= 0 && gx <= bx && (kx = `b${gx}`), `${Zx}${zx}:${kx}:${Ux?1:0}${fx?1:0}`
    }
    var zx = gx(2064),
      kx = gx(2166);
    let sx = null;

    function ax(xx) {
      const px = xx instanceof Element && xx !== document.body && xx !== document.documentElement && !(0, zx.s)(xx) && !xx.closest("#root");
      return {
        editable: (0, kx.c)(xx),
        outsideView: px
      }
    }

    function wx(xx) {
      return sx ??= function(xx) {
        try {
          const {
            editable: px,
            outsideView: gx
          } = ax(xx.target), Zx = xx;
          return fx(xx.type, Zx.code, Zx.button, px, gx)
        } catch {
          return fx(null, null, null, !1, !1)
        }
      }(xx), sx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);