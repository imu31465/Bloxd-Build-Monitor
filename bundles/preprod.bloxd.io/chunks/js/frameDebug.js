export const id = 45;
export const ids = [45];
export const modules = {
  37193: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      e: () => Sr,
      g: () => Xr,
      j: () => dr,
      l: () => nr,
      n: () => Zr
    });
    var mr = or(2083);
    let xr = !1;
    const Vr = [];

    function Zr(rr) {
      if (rr !== xr) {
        xr = rr;
        for (const rr of Vr) rr()
      }
    }

    function dr(rr) {
      Vr.push(rr)
    }

    function Rr() {
      return xr
    }
    const gr = [];

    function Xr() {
      for (const rr of gr) rr()
    }

    function nr(rr) {
      gr.push(rr)
    }

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return xr || (0, mr.isTextEntry)(rr)
    }
  },
  11352: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return 0 === rr.length ? 0 : rr[Math.min(rr.length - 1, Math.floor(Wr * rr.length))]
    }

    function xr(rr) {
      return rr.toFixed(1)
    }
    or.d(Wr, {
      d: () => xr,
      f: () => mr
    })
  },
  37176: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      FIRST_SUMMARIES_FOR_MS: () => Tr,
      FIRST_SUMMARY_MS: () => ur,
      FrameDebugLog: () => oW,
      OUTLIER_BURST: () => sr,
      OUTLIER_MS: () => Yr,
      OUTLIER_REFILL_MS: () => yr,
      SUMMARY_MS: () => Hr,
      startFrameDebug: () => xW
    });
    var mr = or(7003),
      xr = or(6992),
      Vr = or(11352),
      Zr = or(412),
      dr = or(20),
      Rr = or(2763),
      gr = or(1505),
      Xr = or(25),
      nr = or(37181);
    const Sr = 9e4;

    function Er(rr) {
      requestAnimationFrame((() => {
        setTimeout(rr, 0)
      }))
    }

    function Br(rr) {
      return performance.getEntriesByName(rr, "mark").map((rr => rr.startTime))
    }

    function Nr(rr) {
      return function(rr) {
        if (rr.length <= 70) return rr;
        const Wr = Math.floor(33.5);
        return `${rr.slice(0,Wr)}...${rr.slice(rr.length-(67-Wr))}`
      }(rr.replace(/^https?:\/\//, ""))
    }

    function Ur(rr) {
      return {
        source: (0, gr.s)(rr.sourceURL, 1 / 0),
        invoker: (0, gr.l)(rr.invoker, rr.invokerType, 1 / 0)
      }
    }

    function zr(rr) {
      const {
        source: Wr,
        invoker: or
      } = Ur(rr), mr = [rr.invokerType || "-"];
      or !== Wr && mr.push(Nr(or)), mr.push(`src ${""===Wr?"-":Nr(Wr)}`), rr.sourceCharPosition >= 0 && mr.push(`@${rr.sourceCharPosition}`);
      const xr = (0, gr.i)(rr.sourceFunctionName).slice(0, 70);
      return "" !== xr && mr.push(`fn ${xr}`), mr.join(" ")
    }

    function Dr(rr) {
      const {
        source: Wr,
        invoker: or
      } = Ur(rr);
      return [rr.invokerType, or, Wr, rr.sourceFunctionName, rr.sourceCharPosition].join("\n")
    }

    function pr(rr, Wr) {
      const or = Wr.startTime + Wr.duration;
      return or > rr.joinMs && or <= rr.untilMs && (null === rr.endedAtMs || Wr.startTime <= rr.endedAtMs)
    }
    class Kr {
      constructor(rr) {
        var Wr, or;
        this.deps = rr, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const rr = this.window;
          if (null === rr) return;
          rr.endedAtMs = performance.now();
          const Wr = () => {
            this.window === rr && this.close()
          };
          rr.timer = setTimeout(Wr, 15e3), this.afterNextFrame(Wr)
        }, this.marks = null !== (Wr = rr.marks) && void 0 !== Wr ? Wr : Br, this.afterNextFrame = null !== (or = rr.afterNextFrame) && void 0 !== or ? or : Er
      }
      onEntry(rr) {
        const Wr = rr.startTime + rr.duration,
          or = this.window,
          mr = this.cutWindow,
          xr = this.loggedWindow;
        if (null !== mr && pr(mr, rr) ? this.addToWindow(mr, rr) : null !== or && pr(or, rr) ? this.addToWindow(or, rr) : null !== xr && pr(xr, rr) && xr.lateFrames < 3 && (xr.lateFrames++, this.logLateFrame(xr, rr)), Math.max(rr.blockingDuration, (0, gr.o)(rr)) < 1e3) return;
        const Vr = this.marks(nr.f)[0];
        void 0 === Vr || Wr <= Vr || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(rr)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(rr) {
        var Wr;
        const or = null !== (Wr = this.marks(nr.f).at(-1)) && void 0 !== Wr ? Wr : rr;
        if (or === this.lastOpenedJoinMs) return;
        const mr = this.window;
        this.open(or, rr, !1), null !== mr && (clearTimeout(mr.timer), mr.untilMs = or, this.cutWindow = mr, this.deps.drain(), this.cutWindow = null, this.logWindow(mr, "cut by join"))
      }
      playable(rr) {
        const Wr = this.window;
        if (null === Wr || null !== Wr.firstView || null !== Wr.endedAtMs) return;
        const or = this.marks(nr.b).at(-1);
        this.setFirstView(Wr, void 0 !== or && or > Wr.joinMs ? {
          atMs: or,
          anchor: "mark"
        } : {
          atMs: rr,
          anchor: "playable event"
        }, rr)
      }
      lateStart(rr) {
        const Wr = this.marks(nr.f).at(-1);
        if (void 0 === Wr || Wr === this.lastOpenedJoinMs || rr - Wr >= Sr) return;
        const or = this.open(Wr, rr, !0),
          mr = this.marks(nr.b).at(-1);
        void 0 !== mr && mr > Wr && this.setFirstView(or, {
          atMs: mr,
          anchor: "mark"
        }, rr)
      }
      hide() {
        const rr = this.window;
        null === rr || rr.hiddenLogged || (rr.hiddenLogged = !0, this.deps.drain(), this.logWindow(rr, "so far, tab hidden"))
      }
      open(rr, Wr, or) {
        this.lastOpenedJoinMs = rr;
        const mr = {
          joinMs: rr,
          lateStart: or,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, rr + Sr - Wr)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = mr, mr
      }
      setFirstView(rr, Wr, or) {
        rr.firstView = Wr, clearTimeout(rr.timer);
        const mr = Math.min(Wr.atMs + 2e4, rr.joinMs + Sr);
        rr.timer = setTimeout(this.timedOut, Math.max(0, mr - or))
      }
      addToWindow(rr, Wr) {
        rr.frames++, rr.durationMs += Wr.duration, rr.blockingMs += Wr.blockingDuration, rr.scriptMs += (0, gr.o)(Wr);
        for (const or of Wr.scripts) {
          const Wr = Dr(or),
            mr = rr.keys.get(Wr);
          void 0 !== mr ? (mr.ms += or.duration, mr.count++) : rr.keys.size < 64 ? rr.keys.set(Wr, {
            ms: or.duration,
            count: 1,
            names: zr(or)
          }) : rr.otherMs += or.duration
        }
      }
      close() {
        this.deps.drain();
        const rr = this.window;
        null !== rr && (this.window = null, clearTimeout(rr.timer), this.logWindow(rr, null), this.loggedWindow = rr)
      }
      logLateFrame(rr, Wr) {
        this.deps.log(`join late frame (window from ${Math.round(rr.joinMs)} ms): ${Math.round(Wr.duration)} ms at ${Math.round(Wr.startTime)} ms, blocking ${Math.round(Wr.blockingDuration)}, script ${Math.round((0,gr.o)(Wr))}`);
        const or = [...Wr.scripts].sort(((rr, Wr) => Wr.duration - rr.duration))[0];
        void 0 !== or && this.deps.log(`join late s1 ${Math.round(or.duration)} ms ${zr(or)}`)
      }
      logWindow(rr, Wr) {
        var or;
        const mr = null !== (or = rr.endedAtMs) && void 0 !== or ? or : performance.now(),
          xr = [null === rr.firstView ? "no first view yet" : `first view +${((rr.firstView.atMs-rr.joinMs)/1e3).toFixed(1)} s (${rr.firstView.anchor})`, `window ${((mr-rr.joinMs)/1e3).toFixed(1)} s`, `${rr.frames} frames ${Math.round(rr.durationMs)} ms, blocking ${Math.round(rr.blockingMs)}, script ${Math.round(rr.scriptMs)}`, `keys ${rr.keys.size} (other ${Math.round(rr.otherMs)} ms)`];
        null !== Wr && xr.push(Wr), this.deps.log(`join loafs${rr.lateStart?" (late start)":""}: ${xr.join(", ")}`);
        [...rr.keys.values()].sort(((rr, Wr) => Wr.ms - rr.ms)).slice(0, 5).forEach(((rr, Wr) => {
          this.deps.log(`join s${Wr+1} ${Math.round(rr.ms)} ms x${rr.count} ${rr.names}`)
        }))
      }
      logLongFrame(rr) {
        const Wr = rr.startTime + rr.duration,
          or = rr.renderStart > 0 ? Wr - rr.renderStart : 0,
          mr = rr.styleAndLayoutStart > 0 ? Wr - rr.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(rr.duration)} ms at ${Math.round(rr.startTime)} ms: blocking ${Math.round(rr.blockingDuration)}, script ${Math.round((0,gr.o)(rr))}, render ${Math.round(or)}, style/layout ${Math.round(mr)}, ${rr.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...rr.scripts].sort(((rr, Wr) => Wr.duration - rr.duration)).slice(0, 3).forEach(((rr, Wr) => {
          this.deps.log(`loaf s${Wr+1} ${Math.round(rr.duration)} ms forced ${Math.round(rr.forcedStyleAndLayoutDuration)} ${zr(rr)}`)
        }))
      }
    }
    var Lr = or(1552);
    class lr {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = rr => {
          var Wr;
          const or = rr;
          this.add(or.startTime, or.duration, or.blockingDuration, (0, gr.o)(or)), null === (Wr = this.listener) || void 0 === Wr || Wr.call(this, or)
        }, this.onLongTask = rr => {
          this.add(rr.startTime, rr.duration, 0, 0)
        }, this.loafObserver = (0, Lr.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Lr.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(rr) {
        this.listener = rr
      }
      drain() {
        var rr;
        null === (rr = this.loafObserver) || void 0 === rr || rr.takeRecords().forEach(this.onLongFrame)
      }
      add(rr, Wr, or, mr) {
        this.entries.set([rr, Wr, or, mr], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(rr, Wr) {
        if (null === this.kind) return "long tasks n/a";
        let or = 0,
          mr = 0,
          xr = 0,
          Vr = 0;
        for (let dr = 0; dr < this.size; dr++) {
          const Zr = 4 * dr,
            Rr = this.entries[Zr] + this.entries[Zr + 1];
          Rr > rr && Rr <= Wr + 2 && (or++, mr += this.entries[Zr + 1], xr += this.entries[Zr + 2], Vr += this.entries[Zr + 3])
        }
        const Zr = "loaf" === this.kind && or > 0 ? ` (blocking ${xr.toFixed(0)}, script ${Vr.toFixed(0)})` : "";
        return `${or} ${this.kind} ${mr.toFixed(0)} ms${Zr}`
      }
    }
    var Qr = or(37190);
    const Fr = 1e4;

    function ar(rr) {
      return Math.round(rr).toString()
    }

    function Cr(rr, Wr) {
      return rr < 0 ? "not yet" : rr < Wr ? "before the join" : `+${((rr-Wr)/1e3).toFixed(1)} s`
    }
    let Ar = !1,
      fr = null;

    function wr(rr, Wr, or) {
      (0, Rr.k)("frame", function(rr, Wr, or, mr, xr) {
        const Vr = or.textureMs - Wr.textureMs,
          Zr = or.rasterMs - Wr.rasterMs,
          dr = or.encodeMs - Wr.encodeMs,
          Rr = or.modelMs - Wr.modelMs,
          gr = or.pageDraws - Wr.pageDraws,
          Xr = or.modelPageDraws - Wr.modelPageDraws;
        return `icons ${rr} (${Cr(xr,mr)}): page ${gr+Xr} drawn (models ${Xr}), ${ar(Vr+Zr+dr+Rr)} ms main thread (textures ${ar(Vr)}, raster ${ar(Zr)}, encode ${ar(dr)}, models ${ar(Rr)}), longest piece ${ar(or.maxMs)} ms; worker ${or.workerDraws-Wr.workerDraws} drawn, asked ${Cr(or.workerAskedMs,mr)}, started ${Cr(or.workerStartedMs,mr)}`
      }(rr, Wr, (0, Qr.e)(), or, performance.now()))
    }
    var Or = or(11345),
      kr = or(37193);
    const hr = 250,
      cr = 40,
      br = 240,
      Gr = "ChatInput";
    let tr = !1;

    function er(rr) {
      let Wr = 0;
      return or => {
        Wr >= rr || (Wr++, (0, Rr.k)("frame", `${or}${Wr===rr?" (last of these lines)":""}`))
      }
    }

    function Ir() {
      if (tr) return;
      tr = !0;
      const rr = er(cr),
        Wr = er(cr),
        or = er(br);
      let mr = 0,
        xr = !1,
        Zr = 0,
        dr = 0,
        Rr = 0,
        gr = 0,
        Xr = null;

      function nr() {
        null !== Xr && (clearTimeout(Xr), Xr = null), 0 !== Rr && (or(`chat keys ${Rr} in ${(0,Vr.d)(performance.now()-gr)} ms from ${(0,Vr.d)(gr)} ms`), Rr = 0, dr++)
      }

      function Sr() {
        let Wr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        mr = performance.now(), xr = !1, Zr = 0, dr = 0, rr(`chat ${Wr?"already open":"opened"} at ${(0,Vr.d)(mr)} ms`)
      }(0, kr.j)((() => {
        (0, kr.d)() ? Sr(): function() {
          nr();
          const rr = performance.now();
          Wr(`chat closed (${xr?"sent":"not sent"}) at ${(0,Vr.d)(rr)} ms: open ${(0,Vr.d)(rr-mr)} ms, ${Zr} keys in ${dr} batches`)
        }()
      })), (0, kr.l)((() => {
        (0, kr.d)() && (xr = !0)
      })), document.addEventListener("input", (rr => {
        (0, kr.d)() && rr.target instanceof HTMLElement && rr.target.classList.contains(Gr) && (Zr++, 0 === Rr && (gr = performance.now(), Xr = setTimeout(nr, hr)), Rr++)
      }), {
        capture: !0,
        passive: !0
      }), (0, kr.d)() && Sr(!0)
    }
    var vr = or(37199);

    function Mr(rr, Wr) {
      return Wr < 0 || rr < Wr ? rr : rr - Wr
    }
    class Jr {
      constructor() {
        this.source = null, this.now = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = 0, this.hidden = new vr.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(rr) {
        this.source = rr
      }
      start(rr) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = rr
      }
      take(rr) {
        var Wr;
        const or = [];
        if (!0 === (null === (Wr = this.source) || void 0 === Wr ? void 0 : Wr.call(this, this.now)) && (mr = this.now, xr = this.before, mr.chunksReceived !== xr.chunksReceived || mr.chunksCancelled !== xr.chunksCancelled || mr.chunksStored !== xr.chunksStored || mr.jobsSent !== xr.jobsSent || mr.jobsDone !== xr.jobsDone || mr.jobsInFlight !== xr.jobsInFlight || mr.workersLive !== xr.workersLive || mr.workersRetired !== xr.workersRetired)) {
          or.push(function(rr, Wr) {
            const or = [`chunks +${Mr(rr.chunksReceived,Wr.chunksReceived)} got`, `+${Mr(rr.chunksCancelled,Wr.chunksCancelled)} cancelled`];
            rr.chunksStored >= 0 && or.push(`${rr.chunksStored} stored`);
            const mr = `jobs +${Mr(rr.jobsSent,Wr.jobsSent)} sent, +${Mr(rr.jobsDone,Wr.jobsDone)} done, ${rr.jobsInFlight} in flight`;
            return `${or.join(", ")}; ${mr}; workers ${rr.workersLive} live, ${rr.workersRetired} retired`
          }(this.now, this.before));
          const rr = this.before;
          this.before = this.now, this.now = rr
        }
        var mr, xr;
        const Vr = this.hidden.totals(rr),
          Zr = Vr.changes - this.hiddenBefore.changes,
          dr = Vr.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Zr > 0 || dr > 0) && (or.push((0, vr.h)({
            changes: Zr,
            hiddenMs: dr
          })), this.hiddenBefore = Vr), 0 === or.length) return null;
        const Rr = `load ${Math.round((rr-this.lastMs)/1e3)}s: ${or.join("; ")}`;
        return this.lastMs = rr, Rr
      }
    }
    class qr {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(rr, Wr, or) {
        this.count++, "paced" === rr ? this.paced++ : "skipped" === rr && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Wr, this.longestAhead = or)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const rr = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${rr} other, longest ${this.longest} in ${(0,Vr.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Hr = 2e4,
      ur = 5e3,
      Tr = 6e4,
      Yr = 250,
      sr = 10,
      yr = 6e4,
      ir = 8192;

    function Pr(rr) {
      return rr.mainMs = 0, rr.renderMs = 0, rr.ticks = 0, rr.tickMs = 0, rr.rafs = 0, rr.pendingBefore = -1, rr.pendingMax = -1, rr.pendingAfter = -1, rr
    }

    function jr() {
      return Pr({})
    }
    class rW {
      constructor() {
        this.intervals = new Float64Array(ir), this.totals = jr(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new qr, this.shown = 0, this.dropped = 0
      }
      reset() {
        Pr(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function WW() {
      const rr = dr.d.get("openEverythingMenuName");
      return [null === rr ? null : Zr.o[rr].toLowerCase(), dr.d.get("openInGameMenuName")].filter((rr => null !== rr)).join("+") || "none"
    }
    class oW {
      constructor() {
        this.longTasks = new lr, this.loafScripts = function(rr, Wr) {
          const or = new Kr({
            openMenus: Wr,
            log: rr => {
              (0, Rr.k)("frame", rr)
            },
            drain: () => {
              rr.drain()
            }
          });
          return "loaf" !== rr.kind || (rr.listen((rr => {
            or.onEntry(rr)
          })), Xr.l.subscribe("gameJoined", (() => {
            or.joined(performance.now())
          })), Xr.l.subscribe("gamePlayable", (() => {
            or.playable(performance.now())
          })), (0, Rr.B)((() => {
            or.hide()
          })), or.lateStart(performance.now())), or
        }(this.longTasks, WW), this.summary = new rW, this.current = jr(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = sr, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Jr, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (rr, Wr, or, xr, Vr, Zr) => {
          this.ahead = rr.headerWord(mr.H.Pacing) & mr.ab.AheadMask, this.frame(Wr, or, xr, Vr, rr.headerWord(mr.H.RenderUs) / 1e3, rr.headerWord(mr.H.TicksRun), Zr, rr.headerWord(mr.H.RenderPending))
        }, this.wasmPeekPaced = rr => {
          const Wr = performance.now();
          this.frame(Wr, Wr, "paced", rr, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (rr, Wr, or) => {
          this.frame(rr, Wr, "drawn", or, Wr - rr, 0, 0, -1)
        }, this.jsTick = rr => {
          this.current.mainMs += rr, this.current.ticks++, this.current.tickMs += rr
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const rr = performance.now();
          let Wr = 0;
          for (const or of this.waiting) {
            if (or.dueMs > rr) {
              this.waiting[Wr++] = or;
              continue
            }
            const mr = [`long frame ${(0,Vr.d)(or.intervalMs)} ms ending at ${(0,Vr.d)(or.endMs)} ms: main ${(0,Vr.d)(or.mainMs)} (render ${(0,Vr.d)(or.renderMs)}, ${or.ticks} ticks ${(0,Vr.d)(or.tickMs)}), outside ${(0,Vr.d)(or.intervalMs-or.mainMs)}`, `${or.rafs} rafs`];
            or.pendingBefore >= 0 && mr.push(`pending ${or.pendingBefore} -> ${or.pendingAfter} (max ${or.pendingMax})`), mr.push(this.longTasks.describe(or.endMs - or.intervalMs, or.endMs)), (0, Rr.k)("frame", mr.join("; "))
          }
          this.waiting.length = Wr, Wr > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - rr))
        }, this.flush = () => {
          this.flushTimer = null;
          const rr = performance.now(),
            Wr = Math.round((rr - this.lastFlushMs) / 1e3);
          this.lastFlushMs = rr, this.scheduleFlush();
          if (this.logSummary(Wr) || this.inGameSinceFlush) {
            const Wr = this.loadLine.take(rr);
            null !== Wr && (0, Rr.k)("frame", Wr)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(rr, Wr) {
        var or;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, Rr.k)("frame", `start: ${rr} client, ${Wr}, dpr ${window.devicePixelRatio}, long tasks ${null!==(or=this.longTasks.kind)&&void 0!==or?or:"n/a"}; a summary each ${Hr/1e3} s in game (${ur/1e3} s for the first ${Tr/1e3} s), outliers over ${Yr} ms`)
      }
      setLoadCounts(rr) {
        this.loadLine.setSource(rr)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const rr = performance.now() - this.startedMs < Tr;
        this.flushTimer = setTimeout(this.flush, rr ? ur : Hr)
      }
      frame(rr, Wr, or, mr, Vr, Zr, dr, Rr) {
        if (!mr) return this.restart(), void(this.lastPending = Rr);
        const gr = this.current;
        (0, xr.e)(or) ? (this.lastDrawnStartMs >= 0 && (gr.pendingAfter = this.lastPending, this.closeInterval(rr - this.lastDrawnStartMs, rr)), this.lastDrawnStartMs = rr, Pr(gr).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(or, Wr - this.lastDrawnStartMs, this.ahead), gr.mainMs += Wr - rr, gr.renderMs += Vr, gr.ticks += Zr, gr.tickMs += dr, gr.pendingMax = Math.max(gr.pendingMax, Rr), this.lastPending = Rr, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, Rr)
      }
      closeInterval(rr, Wr) {
        const or = this.summary,
          mr = this.current;
        or.frames < ir && (or.intervals[or.frames] = rr), or.frames++, or.maxMs = Math.max(or.maxMs, rr);
        const xr = or.totals;
        xr.mainMs += mr.mainMs, xr.renderMs += mr.renderMs, xr.ticks += mr.ticks, xr.tickMs += mr.tickMs, xr.rafs += mr.rafs, rr > 50 && or.slow++, rr > Yr && this.outlier(rr, Wr)
      }
      outlier(rr, Wr) {
        const or = Math.floor((Wr - this.lastRefillMs) / yr);
        or > 0 && (this.tokens = Math.min(sr, this.tokens + or), this.lastRefillMs += or * yr), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Wr,
          intervalMs: rr,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(rr) {
        const Wr = this.summary,
          or = Wr.totals;
        if (0 === Wr.frames) return Wr.undrawn.count > 0 && (0, Rr.k)("frame", `${rr}s: no frames drawn, ${Wr.undrawn.describe()}; pending max ${or.pendingMax}`), Wr.undrawn.count > 0;
        const mr = Wr.intervals.subarray(0, Math.min(Wr.frames, ir)).sort(),
          xr = [`${Wr.frames} frames, median ${(0,Vr.d)((0,Vr.f)(mr,.5))} p95 ${(0,Vr.d)((0,Vr.f)(mr,.95))} max ${(0,Vr.d)(Wr.maxMs)} ms, ${Wr.slow} over 50, ${Wr.shown+Wr.dropped} over ${Yr}`, `${or.rafs} rafs, ${Wr.undrawn.describe()}`, `main ${(0,Vr.d)(or.mainMs)} ms (render ${(0,Vr.d)(or.renderMs)}, ${or.ticks} ticks ${(0,Vr.d)(or.tickMs)})`];
        return or.pendingMax >= 0 && xr.push(`pending max ${or.pendingMax}`), this.ahead >= 0 && xr.push(`${this.ahead} frames ahead`), xr.push(`outliers ${Wr.shown} logged, ${Wr.dropped} dropped`), this.loafScripts.dropped > 0 && xr.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, Rr.k)("frame", `${rr}s: ${xr.join("; ")}`), !0
      }
    }
    let mW = null;

    function xW(rr, Wr) {
      return mW ??= new oW, Ar || (Ar = !0, Xr.l.subscribe("gameJoined", (() => {
        null !== fr && (clearTimeout(fr), fr = null)
      })), Xr.l.subscribe("gamePlayable", (() => {
        const rr = (0, Qr.h)();
        null !== rr ? (wr("at playable", rr.atJoin, rr.joinedMs), fr = setTimeout((() => {
          fr = null, wr(Fr / 1e3 + " s after playable", rr.atJoin, rr.joinedMs)
        }), Fr)) : (0, Rr.k)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Or.o)(), Ir(), mW.start(rr, Wr), mW
    }
  },
  11345: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Er,
      g: () => Sr,
      k: () => nr,
      o: () => Xr
    });
    var mr = or(25),
      xr = or(11352),
      Vr = or(2763);
    const Zr = 40;
    let dr = !1,
      Rr = 0;

    function gr() {
      let rr = 0;
      return Wr => {
        rr >= Zr || (rr++, (0, Vr.k)("frame", `${Wr} at ${(0,xr.d)(performance.now())} ms${rr===Zr?" (last of these lines)":""}`))
      }
    }

    function Xr() {
      if (Rr = 0, dr) return;
      dr = !0;
      const rr = gr();
      mr.l.subscribe("cameraZoomSet", (Wr => {
        0 === Rr && Wr > 0 ? rr(`zoom left first person (to ${Wr.toFixed(1)})`) : Rr > 0 && 0 === Wr && rr("zoom back to first person"), Rr = Wr
      }));
      const Wr = gr(),
        or = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [xr, Vr] of Object.entries(or)) mr.l.subscribe(xr, (() => {
        Wr(`emote wheel asked for (${Vr})`)
      }))
    }

    function nr(rr, Wr, or) {
      (0, Vr.q)("frame") && (0, Vr.k)("frame", `${rr} prewarm ${Wr} after ${Math.round(or)} ms, at ${(0,xr.d)(performance.now())} ms`)
    }

    function Sr(rr, Wr, or) {
      (0, Vr.q)("frame") && (0, Vr.k)("frame", `emote wheel drawn closed (opacity ${or}) ${rr} after ${Math.round(Wr)} ms, at ${(0,xr.d)(performance.now())} ms`)
    }

    function Er() {
      (0, Vr.q)("frame") && (0, Vr.k)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,xr.d)(performance.now())} ms`)
    }
  },
  37199: (rr, Wr, or) => {
    function mr(rr) {
      return `hidden ${rr.changes} changes, ${Math.round(rr.hiddenMs)} ms`
    }
    or.d(Wr, {
      e: () => xr,
      h: () => mr
    });
    class xr {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(rr) {
        this.changes++, document.hidden ? this.hiddenSinceMs = rr : this.hiddenSinceMs >= 0 && (this.hiddenMs += rr - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(rr) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? rr - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  37190: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Br,
      h: () => Er,
      k: () => Xr,
      n: () => nr,
      q: () => Rr,
      t: () => gr,
      x: () => dr
    });
    var mr = or(2763),
      xr = or(25);
    const Vr = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function Zr() {
      return (0, mr.q)("frame")
    }

    function dr(rr, Wr) {
      if (!Zr()) return Wr();
      const or = performance.now();
      try {
        return Wr()
      } finally {
        const Wr = performance.now() - or;
        Vr[rr] += Wr, Vr.maxMs = Math.max(Vr.maxMs, Wr)
      }
    }

    function Rr(rr) {
      Zr() && (rr ? Vr.modelPageDraws++ : Vr.pageDraws++)
    }

    function gr() {
      Zr() && Vr.workerDraws++
    }

    function Xr() {
      Zr() && Vr.workerAskedMs < 0 && (Vr.workerAskedMs = performance.now())
    }

    function nr() {
      Zr() && Vr.workerStartedMs < 0 && (Vr.workerStartedMs = performance.now())
    }
    let Sr = null;

    function Er() {
      return Sr
    }

    function Br() {
      return {
        ...Vr
      }
    }
    xr.l.subscribe("gameJoined", (() => {
      Zr() && (Vr.maxMs = 0, Sr = {
        atJoin: Br(),
        joinedMs: performance.now()
      })
    }))
  },
  37181: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      f: () => mr
    });
    const mr = "bloxd-wasm-joined",
      xr = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);