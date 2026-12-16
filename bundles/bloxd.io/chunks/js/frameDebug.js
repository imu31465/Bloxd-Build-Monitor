export const id = 45;
export const ids = [45];
export const modules = {
  38212: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      i: () => ew,
      l: () => Kw,
      p: () => pw,
      q: () => tw,
      u: () => jw
    });
    var Fw = Uw(2360);
    let Dw = !1;
    const uw = [];

    function jw(ww) {
      if (ww !== Dw) {
        Dw = ww;
        for (const ww of uw) ww()
      }
    }

    function pw(ww) {
      uw.push(ww)
    }

    function ow() {
      return Dw
    }
    const Lw = [];

    function Kw() {
      for (const ww of Lw) ww()
    }

    function tw(ww) {
      Lw.push(ww)
    }

    function ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Dw || (0, Fw.isTextEntry)(ww)
    }
  },
  12205: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return 0 === ww.length ? 0 : ww[Math.min(ww.length - 1, Math.floor(Pw * ww.length))]
    }

    function Dw(ww) {
      return ww.toFixed(1)
    }
    Uw.d(Pw, {
      b: () => Dw,
      e: () => Fw
    })
  },
  38200: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      FIRST_SUMMARIES_FOR_MS: () => rw,
      FIRST_SUMMARY_MS: () => Vw,
      FrameDebugLog: () => DP,
      OUTLIER_BURST: () => Xw,
      OUTLIER_MS: () => Iw,
      OUTLIER_REFILL_MS: () => Nw,
      SUMMARY_MS: () => Jw,
      startFrameDebug: () => jP
    });
    var Fw = Uw(7782),
      Dw = Uw(7767),
      uw = Uw(12205),
      jw = Uw(1691),
      pw = Uw(7642),
      ow = Uw(1409),
      Lw = Uw(1392),
      Kw = Uw(1710),
      tw = Uw(25),
      ew = Uw(38204);
    const Qw = 9e4;

    function hw(ww) {
      requestAnimationFrame((() => {
        setTimeout(ww, 0)
      }))
    }

    function Ew(ww) {
      return performance.getEntriesByName(ww, "mark").map((ww => ww.startTime))
    }

    function Zw(ww) {
      return function(ww) {
        if (ww.length <= 70) return ww;
        const Pw = Math.floor(33.5);
        return `${ww.slice(0,Pw)}...${ww.slice(ww.length-(67-Pw))}`
      }(ww.replace(/^https?:\/\//, ""))
    }

    function gw(ww) {
      return {
        source: (0, Kw.s)(ww.sourceURL, 1 / 0),
        invoker: (0, Kw.k)(ww.invoker, ww.invokerType, 1 / 0)
      }
    }

    function Ww(ww) {
      const {
        source: Pw,
        invoker: Uw
      } = gw(ww), Fw = [ww.invokerType || "-"];
      Uw !== Pw && Fw.push(Zw(Uw)), Fw.push(`src ${""===Pw?"-":Zw(Pw)}`), ww.sourceCharPosition >= 0 && Fw.push(`@${ww.sourceCharPosition}`);
      const Dw = (0, Kw.g)(ww.sourceFunctionName).slice(0, 70);
      return "" !== Dw && Fw.push(`fn ${Dw}`), Fw.join(" ")
    }

    function nw(ww) {
      const {
        source: Pw,
        invoker: Uw
      } = gw(ww);
      return [ww.invokerType, Uw, Pw, ww.sourceFunctionName, ww.sourceCharPosition].join("\n")
    }

    function sw(ww, Pw) {
      const Uw = Pw.startTime + Pw.duration;
      return Uw > ww.joinMs && Uw <= ww.untilMs && (null === ww.endedAtMs || Pw.startTime <= ww.endedAtMs)
    }
    class aw {
      constructor(ww) {
        var Pw, Uw;
        this.deps = ww, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ww = this.window;
          if (null === ww) return;
          ww.endedAtMs = performance.now();
          const Pw = () => {
            this.window === ww && this.close()
          };
          ww.timer = setTimeout(Pw, 15e3), this.afterNextFrame(Pw)
        }, this.marks = null !== (Pw = ww.marks) && void 0 !== Pw ? Pw : Ew, this.afterNextFrame = null !== (Uw = ww.afterNextFrame) && void 0 !== Uw ? Uw : hw
      }
      onEntry(ww) {
        const Pw = ww.startTime + ww.duration,
          Uw = this.window,
          Fw = this.cutWindow,
          Dw = this.loggedWindow;
        if (null !== Fw && sw(Fw, ww) ? this.addToWindow(Fw, ww) : null !== Uw && sw(Uw, ww) ? this.addToWindow(Uw, ww) : null !== Dw && sw(Dw, ww) && Dw.lateFrames < 3 && (Dw.lateFrames++, this.logLateFrame(Dw, ww)), Math.max(ww.blockingDuration, (0, Kw.o)(ww)) < 1e3) return;
        const uw = this.marks(ew.e)[0];
        void 0 === uw || Pw <= uw || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ww)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ww) {
        var Pw;
        const Uw = null !== (Pw = this.marks(ew.e).at(-1)) && void 0 !== Pw ? Pw : ww;
        if (Uw === this.lastOpenedJoinMs) return;
        const Fw = this.window;
        this.open(Uw, ww, !1), null !== Fw && (clearTimeout(Fw.timer), Fw.untilMs = Uw, this.cutWindow = Fw, this.deps.drain(), this.cutWindow = null, this.logWindow(Fw, "cut by join"))
      }
      playable(ww) {
        const Pw = this.window;
        if (null === Pw || null !== Pw.firstView || null !== Pw.endedAtMs) return;
        const Uw = this.marks(ew.c).at(-1);
        this.setFirstView(Pw, void 0 !== Uw && Uw > Pw.joinMs ? {
          atMs: Uw,
          anchor: "mark"
        } : {
          atMs: ww,
          anchor: "playable event"
        }, ww)
      }
      lateStart(ww) {
        const Pw = this.marks(ew.e).at(-1);
        if (void 0 === Pw || Pw === this.lastOpenedJoinMs || ww - Pw >= Qw) return;
        const Uw = this.open(Pw, ww, !0),
          Fw = this.marks(ew.c).at(-1);
        void 0 !== Fw && Fw > Pw && this.setFirstView(Uw, {
          atMs: Fw,
          anchor: "mark"
        }, ww)
      }
      hide() {
        const ww = this.window;
        null === ww || ww.hiddenLogged || (ww.hiddenLogged = !0, this.deps.drain(), this.logWindow(ww, "so far, tab hidden"))
      }
      open(ww, Pw, Uw) {
        this.lastOpenedJoinMs = ww;
        const Fw = {
          joinMs: ww,
          lateStart: Uw,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ww + Qw - Pw)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = Fw, Fw
      }
      setFirstView(ww, Pw, Uw) {
        ww.firstView = Pw, clearTimeout(ww.timer);
        const Fw = Math.min(Pw.atMs + 2e4, ww.joinMs + Qw);
        ww.timer = setTimeout(this.timedOut, Math.max(0, Fw - Uw))
      }
      addToWindow(ww, Pw) {
        ww.frames++, ww.durationMs += Pw.duration, ww.blockingMs += Pw.blockingDuration, ww.scriptMs += (0, Kw.o)(Pw);
        for (const Uw of Pw.scripts) {
          const Pw = nw(Uw),
            Fw = ww.keys.get(Pw);
          void 0 !== Fw ? (Fw.ms += Uw.duration, Fw.count++) : ww.keys.size < 64 ? ww.keys.set(Pw, {
            ms: Uw.duration,
            count: 1,
            names: Ww(Uw)
          }) : ww.otherMs += Uw.duration
        }
      }
      close() {
        this.deps.drain();
        const ww = this.window;
        null !== ww && (this.window = null, clearTimeout(ww.timer), this.logWindow(ww, null), this.loggedWindow = ww)
      }
      logLateFrame(ww, Pw) {
        this.deps.log(`join late frame (window from ${Math.round(ww.joinMs)} ms): ${Math.round(Pw.duration)} ms at ${Math.round(Pw.startTime)} ms, blocking ${Math.round(Pw.blockingDuration)}, script ${Math.round((0,Kw.o)(Pw))}`);
        const Uw = [...Pw.scripts].sort(((ww, Pw) => Pw.duration - ww.duration))[0];
        void 0 !== Uw && this.deps.log(`join late s1 ${Math.round(Uw.duration)} ms ${Ww(Uw)}`)
      }
      logWindow(ww, Pw) {
        var Uw;
        const Fw = null !== (Uw = ww.endedAtMs) && void 0 !== Uw ? Uw : performance.now(),
          Dw = [null === ww.firstView ? "no first view yet" : `first view +${((ww.firstView.atMs-ww.joinMs)/1e3).toFixed(1)} s (${ww.firstView.anchor})`, `window ${((Fw-ww.joinMs)/1e3).toFixed(1)} s`, `${ww.frames} frames ${Math.round(ww.durationMs)} ms, blocking ${Math.round(ww.blockingMs)}, script ${Math.round(ww.scriptMs)}`, `keys ${ww.keys.size} (other ${Math.round(ww.otherMs)} ms)`];
        null !== Pw && Dw.push(Pw), this.deps.log(`join loafs${ww.lateStart?" (late start)":""}: ${Dw.join(", ")}`);
        [...ww.keys.values()].sort(((ww, Pw) => Pw.ms - ww.ms)).slice(0, 5).forEach(((ww, Pw) => {
          this.deps.log(`join s${Pw+1} ${Math.round(ww.ms)} ms x${ww.count} ${ww.names}`)
        }))
      }
      logLongFrame(ww) {
        const Pw = ww.startTime + ww.duration,
          Uw = ww.renderStart > 0 ? Pw - ww.renderStart : 0,
          Fw = ww.styleAndLayoutStart > 0 ? Pw - ww.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ww.duration)} ms at ${Math.round(ww.startTime)} ms: blocking ${Math.round(ww.blockingDuration)}, script ${Math.round((0,Kw.o)(ww))}, render ${Math.round(Uw)}, style/layout ${Math.round(Fw)}, ${ww.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ww.scripts].sort(((ww, Pw) => Pw.duration - ww.duration)).slice(0, 3).forEach(((ww, Pw) => {
          this.deps.log(`loaf s${Pw+1} ${Math.round(ww.duration)} ms forced ${Math.round(ww.forcedStyleAndLayoutDuration)} ${Ww(ww)}`)
        }))
      }
    }
    var Aw = Uw(1713);
    class lw {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ww => {
          var Pw;
          const Uw = ww;
          this.add(Uw.startTime, Uw.duration, Uw.blockingDuration, (0, Kw.o)(Uw)), null === (Pw = this.listener) || void 0 === Pw || Pw.call(this, Uw)
        }, this.onLongTask = ww => {
          this.add(ww.startTime, ww.duration, 0, 0)
        }, this.loafObserver = (0, Aw.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Aw.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ww) {
        this.listener = ww
      }
      drain() {
        var ww;
        null === (ww = this.loafObserver) || void 0 === ww || ww.takeRecords().forEach(this.onLongFrame)
      }
      add(ww, Pw, Uw, Fw) {
        this.entries.set([ww, Pw, Uw, Fw], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ww, Pw) {
        if (null === this.kind) return "long tasks n/a";
        let Uw = 0,
          Fw = 0,
          Dw = 0,
          uw = 0;
        for (let pw = 0; pw < this.size; pw++) {
          const jw = 4 * pw,
            ow = this.entries[jw] + this.entries[jw + 1];
          ow > ww && ow <= Pw + 2 && (Uw++, Fw += this.entries[jw + 1], Dw += this.entries[jw + 2], uw += this.entries[jw + 3])
        }
        const jw = "loaf" === this.kind && Uw > 0 ? ` (blocking ${Dw.toFixed(0)}, script ${uw.toFixed(0)})` : "";
        return `${Uw} ${this.kind} ${Fw.toFixed(0)} ms${jw}`
      }
    }
    var dw = Uw(38206);
    const Hw = 1e4;

    function qw(ww) {
      return Math.round(ww).toString()
    }

    function Mw(ww, Pw) {
      return ww < 0 ? "not yet" : ww < Pw ? "before the join" : `+${((ww-Pw)/1e3).toFixed(1)} s`
    }
    let mw = !1,
      fw = null;

    function Bw(ww, Pw, Uw) {
      (0, jw.i)("frame", function(ww, Pw, Uw, Fw, Dw) {
        const uw = Uw.textureMs - Pw.textureMs,
          jw = Uw.rasterMs - Pw.rasterMs,
          pw = Uw.encodeMs - Pw.encodeMs,
          ow = Uw.modelMs - Pw.modelMs,
          Lw = Uw.pageDraws - Pw.pageDraws,
          Kw = Uw.modelPageDraws - Pw.modelPageDraws;
        return `icons ${ww} (${Mw(Dw,Fw)}): page ${Lw+Kw} drawn (models ${Kw}), ${qw(uw+jw+pw+ow)} ms main thread (textures ${qw(uw)}, raster ${qw(jw)}, encode ${qw(pw)}, models ${qw(ow)}), longest piece ${qw(Uw.maxMs)} ms; worker ${Uw.workerDraws-Pw.workerDraws} drawn, asked ${Mw(Uw.workerAskedMs,Fw)}, started ${Mw(Uw.workerStartedMs,Fw)}`
      }(ww, Pw, (0, dw.b)(), Uw, performance.now()))
    }
    var zw = Uw(12195),
      Yw = Uw(38212);
    const Sw = 250,
      iw = 40,
      kw = 240,
      xw = "ChatInput";
    let Gw = !1;

    function vw(ww) {
      let Pw = 0;
      return Uw => {
        Pw >= ww || (Pw++, (0, jw.i)("frame", `${Uw}${Pw===ww?" (last of these lines)":""}`))
      }
    }

    function Cw() {
      if (Gw) return;
      Gw = !0;
      const ww = vw(iw),
        Pw = vw(iw),
        Uw = vw(kw);
      let Fw = 0,
        Dw = !1,
        jw = 0,
        pw = 0,
        ow = 0,
        Lw = 0,
        Kw = null;

      function tw() {
        null !== Kw && (clearTimeout(Kw), Kw = null), 0 !== ow && (Uw(`chat keys ${ow} in ${(0,uw.b)(performance.now()-Lw)} ms from ${(0,uw.b)(Lw)} ms`), ow = 0, pw++)
      }

      function ew() {
        let Pw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        Fw = performance.now(), Dw = !1, jw = 0, pw = 0, ww(`chat ${Pw?"already open":"opened"} at ${(0,uw.b)(Fw)} ms`)
      }(0, Yw.p)((() => {
        (0, Yw.e)() ? ew(): function() {
          tw();
          const ww = performance.now();
          Pw(`chat closed (${Dw?"sent":"not sent"}) at ${(0,uw.b)(ww)} ms: open ${(0,uw.b)(ww-Fw)} ms, ${jw} keys in ${pw} batches`)
        }()
      })), (0, Yw.q)((() => {
        (0, Yw.e)() && (Dw = !0)
      })), document.addEventListener("input", (ww => {
        (0, Yw.e)() && ww.target instanceof HTMLElement && ww.target.classList.contains(xw) && (jw++, 0 === ow && (Lw = performance.now(), Kw = setTimeout(tw, Sw)), ow++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Yw.e)() && ew(!0)
    }
    var yw = Uw(38221);

    function Rw(ww, Pw) {
      return Pw < 0 || ww < Pw ? ww : ww - Pw
    }
    class Ow {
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
        }, this.lastMs = 0, this.hidden = new yw.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(ww) {
        this.source = ww
      }
      start(ww) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = ww
      }
      take(ww) {
        var Pw;
        const Uw = [];
        if (!0 === (null === (Pw = this.source) || void 0 === Pw ? void 0 : Pw.call(this, this.now)) && (Fw = this.now, Dw = this.before, Fw.chunksReceived !== Dw.chunksReceived || Fw.chunksCancelled !== Dw.chunksCancelled || Fw.chunksStored !== Dw.chunksStored || Fw.jobsSent !== Dw.jobsSent || Fw.jobsDone !== Dw.jobsDone || Fw.jobsInFlight !== Dw.jobsInFlight || Fw.workersLive !== Dw.workersLive || Fw.workersRetired !== Dw.workersRetired)) {
          Uw.push(function(ww, Pw) {
            const Uw = [`chunks +${Rw(ww.chunksReceived,Pw.chunksReceived)} got`, `+${Rw(ww.chunksCancelled,Pw.chunksCancelled)} cancelled`];
            ww.chunksStored >= 0 && Uw.push(`${ww.chunksStored} stored`);
            const Fw = `jobs +${Rw(ww.jobsSent,Pw.jobsSent)} sent, +${Rw(ww.jobsDone,Pw.jobsDone)} done, ${ww.jobsInFlight} in flight`;
            return `${Uw.join(", ")}; ${Fw}; workers ${ww.workersLive} live, ${ww.workersRetired} retired`
          }(this.now, this.before));
          const ww = this.before;
          this.before = this.now, this.now = ww
        }
        var Fw, Dw;
        const uw = this.hidden.totals(ww),
          jw = uw.changes - this.hiddenBefore.changes,
          pw = uw.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((jw > 0 || pw > 0) && (Uw.push((0, yw.f)({
            changes: jw,
            hiddenMs: pw
          })), this.hiddenBefore = uw), 0 === Uw.length) return null;
        const ow = `load ${Math.round((ww-this.lastMs)/1e3)}s: ${Uw.join("; ")}`;
        return this.lastMs = ww, ow
      }
    }
    class Tw {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ww, Pw, Uw) {
        this.count++, "paced" === ww ? this.paced++ : "skipped" === ww && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Pw, this.longestAhead = Uw)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ww = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ww} other, longest ${this.longest} in ${(0,uw.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Jw = 2e4,
      Vw = 5e3,
      rw = 6e4,
      Iw = 250,
      Xw = 10,
      Nw = 6e4,
      bw = 8192;

    function wP(ww) {
      return ww.mainMs = 0, ww.renderMs = 0, ww.ticks = 0, ww.tickMs = 0, ww.rafs = 0, ww.pendingBefore = -1, ww.pendingMax = -1, ww.pendingAfter = -1, ww
    }

    function PP() {
      return wP({})
    }
    class UP {
      constructor() {
        this.intervals = new Float64Array(bw), this.totals = PP(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Tw, this.shown = 0, this.dropped = 0
      }
      reset() {
        wP(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function FP() {
      var ww, Pw;
      const Uw = Lw.b.stack();
      return [null !== (ww = null === (Pw = (0, pw.f)(Uw)) || void 0 === Pw ? void 0 : Pw.toLowerCase()) && void 0 !== ww ? ww : null, (0, ow.n)(Uw)].filter((ww => null !== ww)).join("+") || "none"
    }
    class DP {
      constructor() {
        this.longTasks = new lw, this.loafScripts = function(ww, Pw) {
          const Uw = new aw({
            openMenus: Pw,
            log: ww => {
              (0, jw.i)("frame", ww)
            },
            drain: () => {
              ww.drain()
            }
          });
          return "loaf" !== ww.kind || (ww.listen((ww => {
            Uw.onEntry(ww)
          })), tw.l.subscribe("gameJoined", (() => {
            Uw.joined(performance.now())
          })), tw.l.subscribe("gamePlayable", (() => {
            Uw.playable(performance.now())
          })), (0, jw.x)((() => {
            Uw.hide()
          })), Uw.lateStart(performance.now())), Uw
        }(this.longTasks, FP), this.summary = new UP, this.current = PP(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Xw, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Ow, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ww, Pw, Uw, Dw, uw, jw) => {
          this.ahead = ww.headerWord(Fw.J.Pacing) & Fw.hb.AheadMask, this.frame(Pw, Uw, Dw, uw, ww.headerWord(Fw.J.RenderUs) / 1e3, ww.headerWord(Fw.J.TicksRun), jw, ww.headerWord(Fw.J.RenderPending))
        }, this.wasmPeekPaced = ww => {
          const Pw = performance.now();
          this.frame(Pw, Pw, "paced", ww, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ww, Pw, Uw) => {
          this.frame(ww, Pw, "drawn", Uw, Pw - ww, 0, 0, -1)
        }, this.jsTick = ww => {
          this.current.mainMs += ww, this.current.ticks++, this.current.tickMs += ww
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ww = performance.now();
          let Pw = 0;
          for (const Uw of this.waiting) {
            if (Uw.dueMs > ww) {
              this.waiting[Pw++] = Uw;
              continue
            }
            const Fw = [`long frame ${(0,uw.b)(Uw.intervalMs)} ms ending at ${(0,uw.b)(Uw.endMs)} ms: main ${(0,uw.b)(Uw.mainMs)} (render ${(0,uw.b)(Uw.renderMs)}, ${Uw.ticks} ticks ${(0,uw.b)(Uw.tickMs)}), outside ${(0,uw.b)(Uw.intervalMs-Uw.mainMs)}`, `${Uw.rafs} rafs`];
            Uw.pendingBefore >= 0 && Fw.push(`pending ${Uw.pendingBefore} -> ${Uw.pendingAfter} (max ${Uw.pendingMax})`), Fw.push(this.longTasks.describe(Uw.endMs - Uw.intervalMs, Uw.endMs)), (0, jw.i)("frame", Fw.join("; "))
          }
          this.waiting.length = Pw, Pw > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ww))
        }, this.flush = () => {
          this.flushTimer = null;
          const ww = performance.now(),
            Pw = Math.round((ww - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ww, this.scheduleFlush();
          if (this.logSummary(Pw) || this.inGameSinceFlush) {
            const Pw = this.loadLine.take(ww);
            null !== Pw && (0, jw.i)("frame", Pw)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ww, Pw) {
        var Uw;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, jw.i)("frame", `start: ${ww} client, ${Pw}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Uw=this.longTasks.kind)&&void 0!==Uw?Uw:"n/a"}; a summary each ${Jw/1e3} s in game (${Vw/1e3} s for the first ${rw/1e3} s), outliers over ${Iw} ms`)
      }
      setLoadCounts(ww) {
        this.loadLine.setSource(ww)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const ww = performance.now() - this.startedMs < rw;
        this.flushTimer = setTimeout(this.flush, ww ? Vw : Jw)
      }
      frame(ww, Pw, Uw, Fw, uw, jw, pw, ow) {
        if (!Fw) return this.restart(), void(this.lastPending = ow);
        const Lw = this.current;
        (0, Dw.e)(Uw) ? (this.lastDrawnStartMs >= 0 && (Lw.pendingAfter = this.lastPending, this.closeInterval(ww - this.lastDrawnStartMs, ww)), this.lastDrawnStartMs = ww, wP(Lw).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(Uw, Pw - this.lastDrawnStartMs, this.ahead), Lw.mainMs += Pw - ww, Lw.renderMs += uw, Lw.ticks += jw, Lw.tickMs += pw, Lw.pendingMax = Math.max(Lw.pendingMax, ow), this.lastPending = ow, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, ow)
      }
      closeInterval(ww, Pw) {
        const Uw = this.summary,
          Fw = this.current;
        Uw.frames < bw && (Uw.intervals[Uw.frames] = ww), Uw.frames++, Uw.maxMs = Math.max(Uw.maxMs, ww), (0, zw.x)(ww);
        const Dw = Uw.totals;
        Dw.mainMs += Fw.mainMs, Dw.renderMs += Fw.renderMs, Dw.ticks += Fw.ticks, Dw.tickMs += Fw.tickMs, Dw.rafs += Fw.rafs, ww > 50 && Uw.slow++, ww > Iw && this.outlier(ww, Pw)
      }
      outlier(ww, Pw) {
        const Uw = Math.floor((Pw - this.lastRefillMs) / Nw);
        Uw > 0 && (this.tokens = Math.min(Xw, this.tokens + Uw), this.lastRefillMs += Uw * Nw), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Pw,
          intervalMs: ww,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ww) {
        const Pw = this.summary,
          Uw = Pw.totals;
        if (0 === Pw.frames) return Pw.undrawn.count > 0 && (0, jw.i)("frame", `${ww}s: no frames drawn, ${Pw.undrawn.describe()}; pending max ${Uw.pendingMax}`), Pw.undrawn.count > 0;
        const Fw = Pw.intervals.subarray(0, Math.min(Pw.frames, bw)).sort(),
          Dw = [`${Pw.frames} frames, median ${(0,uw.b)((0,uw.e)(Fw,.5))} p95 ${(0,uw.b)((0,uw.e)(Fw,.95))} max ${(0,uw.b)(Pw.maxMs)} ms, ${Pw.slow} over 50, ${Pw.shown+Pw.dropped} over ${Iw}`, `${Uw.rafs} rafs, ${Pw.undrawn.describe()}`, `main ${(0,uw.b)(Uw.mainMs)} ms (render ${(0,uw.b)(Uw.renderMs)}, ${Uw.ticks} ticks ${(0,uw.b)(Uw.tickMs)})`];
        return Uw.pendingMax >= 0 && Dw.push(`pending max ${Uw.pendingMax}`), this.ahead >= 0 && Dw.push(`${this.ahead} frames ahead`), Dw.push(`outliers ${Pw.shown} logged, ${Pw.dropped} dropped`), this.loafScripts.dropped > 0 && Dw.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, jw.i)("frame", `${ww}s: ${Dw.join("; ")}`), !0
      }
    }
    let uP = null;

    function jP(ww, Pw) {
      return uP ??= new DP, (0, zw.J)(Pw.split(",", 1)[0]), mw || (mw = !0, tw.l.subscribe("gameJoined", (() => {
        null !== fw && (clearTimeout(fw), fw = null)
      })), tw.l.subscribe("gamePlayable", (() => {
        const ww = (0, dw.d)();
        null !== ww ? (Bw("at playable", ww.atJoin, ww.joinedMs), fw = setTimeout((() => {
          fw = null, Bw(Hw / 1e3 + " s after playable", ww.atJoin, ww.joinedMs)
        }), Hw)) : (0, jw.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, zw.N)(), Cw(), uP.start(ww, Pw), uP
    }
  },
  12195: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Ww,
      D: () => nw,
      H: () => hw,
      J: () => fw,
      N: () => Qw,
      e: () => Zw,
      h: () => Ew,
      l: () => sw,
      o: () => iw,
      p: () => gw,
      r: () => zw,
      u: () => Sw,
      x: () => dw
    });
    var Fw = Uw(25),
      Dw = Uw(12199),
      uw = Uw(12205),
      jw = Uw(1691);
    const pw = 40;
    let ow = !1,
      Lw = null,
      Kw = null,
      tw = 0;

    function ew() {
      let ww = 0;
      return Pw => {
        ww >= pw || (ww++, (0, jw.i)("frame", `${Pw} at ${(0,uw.b)(performance.now())} ms${ww===pw?" (last of these lines)":""}`))
      }
    }

    function Qw() {
      if (tw = 0, ow) return;
      ow = !0, document.hidden && (Lw = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Lw = performance.now(), Kw = null) : Kw = performance.now()
      }));
      const ww = ew();
      Fw.l.subscribe("cameraZoomSet", (Pw => {
        0 === tw && Pw > 0 ? ww(`zoom left first person (to ${Pw.toFixed(1)})`) : tw > 0 && 0 === Pw && ww("zoom back to first person"), tw = Pw
      }));
      const Pw = ew(),
        Uw = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Dw, uw] of Object.entries(Uw)) Fw.l.subscribe(Dw, (() => {
        Pw(`emote wheel asked for (${uw})`)
      }))
    }

    function hw(ww, Pw, Uw) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `${ww} prewarm ${Pw} after ${Math.round(Uw)} ms, at ${(0,uw.b)(performance.now())} ms`)
    }

    function Ew(ww, Pw) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `chat effect prewarm scope ${ww}, worn in the room: [${Pw.join(", ")}], at ${(0,uw.b)(performance.now())} ms`)
    }

    function Zw(ww, Pw, Uw) {
      if ((0, jw.l)("frame")) {
        const Fw = "menu" === Uw ? "for the menu's tiles" : "for a player present";
        (0, jw.i)("frame", `chat effect prewarm drew ${ww} ${Fw} after ${Math.round(Pw)} ms, at ${(0,uw.b)(performance.now())} ms`)
      }
    }

    function gw(ww, Pw, Uw) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `emote wheel drawn closed (opacity ${Uw}) ${ww} after ${Math.round(Pw)} ms, at ${(0,uw.b)(performance.now())} ms`)
    }

    function Ww(ww, Pw, Uw) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `join wait prewarm ${ww} ${Pw} after ${Math.round(Uw)} ms, at ${(0,uw.b)(performance.now())} ms`)
    }

    function nw(ww) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `join wait prewarm off (${ww}), at ${(0,uw.b)(performance.now())} ms`)
    }

    function sw() {
      (0, jw.l)("frame") && (0, jw.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,uw.b)(performance.now())} ms`)
    }
    const aw = 1e3,
      Aw = 5e3,
      lw = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function dw(ww) {
      var Pw;
      lw.watching && (lw.frames++, lw.longestMs = Math.max(lw.longestMs, ww), null !== (Pw = Mw) && void 0 !== Pw && Pw.tailOver && Yw())
    }
    let Hw = "unknown",
      qw = null,
      Mw = null,
      mw = 0;

    function fw(ww) {
      Hw = ww
    }

    function Bw(ww) {
      return ww.join(",")
    }

    function zw(ww, Pw) {
      qw = {
        atMs: performance.now(),
        by: ww,
        slots: Bw(Pw)
      }
    }

    function Yw() {
      var ww;
      const Pw = Mw;
      if (null === Pw) return;
      Mw = null, null !== Pw.timer && clearTimeout(Pw.timer);
      const {
        longestMs: Uw,
        frames: Fw
      } = lw;
      lw.watching = !1;
      const Dw = performance.now(),
        ow = null !== (ww = Pw.closedMs) && void 0 !== ww ? ww : Dw,
        Lw = `to ${Math.round(Dw-ow)} ms after its close ${Math.round(ow-Pw.openedMs)} ms in`,
        Kw = 0 === Fw ? "no drawn frames counted" : `longest frame ${(0,uw.b)(Uw)} ms of ${Fw}`;
      mw++, (0, jw.i)("frame", `${Pw.text}; ${Kw} ${Lw}${mw===pw?" (last of these lines)":""}`)
    }

    function Sw(ww, Pw, Uw) {
      if (null !== Mw && null === Mw.closedMs) return;
      if (Yw(), !(0, jw.l)("frame") || mw >= pw) return;
      const Fw = performance.now(),
        ow = (0, Dw.c)(),
        tw = [`emote wheel opened (${ww}) at ${(0,uw.b)(Fw)} ms`];
      null === qw ? tw.push("never drawn before", null === ow ? "no render loss" : "a render loss before") : tw.push(`last drawn ${Math.round(Fw-qw.atMs)} ms before (${qw.by})`, qw.slots === Bw(Pw) ? "slots same" : "slots changed", null !== ow && ow >= qw.atMs ? "a render loss since" : "no render loss since"), tw.push(Uw ? "face drawn afresh" : "face same", function(ww) {
        return null === Lw ? "page not hidden since the frame topic started" : null === Kw ? `page hidden ${Math.round(ww-Lw)} ms before, not shown since` : `page last hidden ${Math.round(ww-Lw)} ms before (for ${Math.round(Kw-Lw)} ms)`
      }(Fw), `backend ${Hw}`), Mw = {
        openedMs: Fw,
        closedMs: null,
        tailOver: !1,
        text: tw.join(", "),
        timer: null
      }, lw.longestMs = 0, lw.frames = 0, lw.watching = !0
    }

    function iw(ww) {
      zw("open", ww);
      const Pw = Mw;
      null !== Pw && null === Pw.closedMs && (Pw.closedMs = performance.now(), Pw.timer = setTimeout((() => {
        Pw.tailOver = !0, Pw.timer = setTimeout(Yw, Aw)
      }), aw))
    }
  },
  7642: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      f: () => Lw,
      i: () => Qw
    });
    var Fw = Uw(2368),
      Dw = Uw(1409);
    const uw = 300,
      jw = 2e3,
      pw = 500,
      ow = 40;

    function Lw(ww) {
      const Pw = ww.findLast((ww => "dialog" !== ww.kind));
      return void 0 === Pw ? null : (0, Dw.l)(Pw)
    }

    function Kw(ww) {
      const Pw = (null !== ww && void 0 !== ww ? ww : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ow);
      return "" === Pw ? "-" : Pw
    }

    function tw(ww) {
      return ww ? "1" : "0"
    }

    function ew(ww) {
      const Pw = new Map;
      let Uw = 0,
        Fw = ww.everythingMenu(),
        Dw = ww.inGameMenu(),
        ow = "inventory" === Dw && ww.chestOpen(),
        Lw = null,
        ew = !1;
      const Qw = Fw => {
        ww.defer((() => {
          (Pw => {
            if (!ew) {
              if (Uw === uw) return ew = !0, void ww.log(`menu line cap reached: ${uw} lines logged this page load`);
              Uw++, ww.log(Pw)
            }
          })(`${Fw} ${function(ww,Pw){const Uw=[...ww].filter((ww=>{let[,Uw]=ww;return Pw-Uw<=jw})).sort(((ww,Pw)=>Pw[1]-ww[1])).map((ww=>{let[Uw,Fw]=ww;return`
            $ {
              Uw
            }: $ {
              Math.max(0, Math.round(Pw - Fw))
            }
            `}));return Uw.length>0?`
            recent = $ {
              Uw.join(",")
            }
            `:"via=programmatic"}(Pw,ww.now())} ${(()=>{const Pw=ww.page();return`locked=${tw(Pw.locked)} hidden=${tw(Pw.hidden)} focus=${tw(Pw.focused)}`})()}`)
        }))
      };
      return {
        signal: Uw => {
          Pw.set(Uw, ww.now())
        },
        everythingMenuChanged: ww => {
          const Pw = Fw;
          Fw = ww, null === Pw && null !== ww ? Qw(`menu open name=${Kw(ww)}`) : null !== Pw && null === ww && Qw(`menu close name=${Kw(Pw)}`)
        },
        inGameMenuChanged: Pw => {
          const Uw = Dw;
          if (Dw = Pw, "inventory" === Pw) return void(ow = ww.chestOpen() || null !== Lw && ww.now() - Lw <= pw);
          const Fw = "inventory" === Uw && (ow || ww.chestOpen());
          ow = !1, Fw && Qw(`chest close to=${Kw(Pw)} menu=${Kw(ww.everythingMenu())} alive=${tw(ww.alive())}`)
        },
        chestToggled: Uw => {
          if (!Uw) return void Pw.set("serverClose", ww.now());
          Lw = ww.now();
          Qw(`chest open again=${tw("inventory"===Dw)}`)
        }
      }
    }

    function Qw(ww) {
      return "Escape" === ww.key ? "escape" : (0, Fw.e)(ww.target) ? null : "Tab" === ww.key ? "tab" : "key"
    }
  },
  38221: (ww, Pw, Uw) => {
    function Fw(ww) {
      return `hidden ${ww.changes} changes, ${Math.round(ww.hiddenMs)} ms`
    }
    Uw.d(Pw, {
      e: () => Dw,
      f: () => Fw
    });
    class Dw {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ww) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ww : this.hiddenSinceMs >= 0 && (this.hiddenMs += ww - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ww) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ww - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  38206: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => hw,
      d: () => Qw,
      g: () => Kw,
      h: () => tw,
      j: () => ow,
      m: () => Lw,
      n: () => pw
    });
    var Fw = Uw(1691),
      Dw = Uw(25);
    const uw = {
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

    function jw() {
      return (0, Fw.l)("frame")
    }

    function pw(ww, Pw) {
      if (!jw()) return Pw();
      const Uw = performance.now();
      try {
        return Pw()
      } finally {
        const Pw = performance.now() - Uw;
        uw[ww] += Pw, uw.maxMs = Math.max(uw.maxMs, Pw)
      }
    }

    function ow(ww) {
      jw() && (ww ? uw.modelPageDraws++ : uw.pageDraws++)
    }

    function Lw() {
      jw() && uw.workerDraws++
    }

    function Kw() {
      jw() && uw.workerAskedMs < 0 && (uw.workerAskedMs = performance.now())
    }

    function tw() {
      jw() && uw.workerStartedMs < 0 && (uw.workerStartedMs = performance.now())
    }
    let ew = null;

    function Qw() {
      return ew
    }

    function hw() {
      return {
        ...uw
      }
    }
    Dw.l.subscribe("gameJoined", (() => {
      jw() && (uw.maxMs = 0, ew = {
        atJoin: hw(),
        joinedMs: performance.now()
      })
    }))
  },
  12199: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      f: () => Dw
    });
    let Fw = null;

    function Dw() {
      Fw = performance.now()
    }

    function uw() {
      return Fw
    }
  },
  38204: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      e: () => Fw
    });
    const Fw = "bloxd-wasm-joined",
      Dw = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);