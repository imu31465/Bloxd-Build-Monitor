export const id = 45;
export const ids = [45];
export const modules = {
  37167: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      g: () => mT,
      k: () => VT,
      l: () => YT,
      o: () => hT,
      r: () => xT
    });
    var dT = NT(2230);
    let yT = !1;
    const rT = [];

    function xT(TT) {
      if (TT !== yT) {
        yT = TT;
        for (const TT of rT) TT()
      }
    }

    function YT(TT) {
      rT.push(TT)
    }

    function GT() {
      return yT
    }
    const oT = [];

    function VT() {
      for (const TT of oT) TT()
    }

    function hT(TT) {
      oT.push(TT)
    }

    function mT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return yT || (0, dT.isTextEntry)(TT)
    }
  },
  11539: (TT, wT, NT) => {
    function dT(TT, wT) {
      return 0 === TT.length ? 0 : TT[Math.min(TT.length - 1, Math.floor(wT * TT.length))]
    }

    function yT(TT) {
      return TT.toFixed(1)
    }
    NT.d(wT, {
      d: () => yT,
      e: () => dT
    })
  },
  37149: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      FIRST_SUMMARIES_FOR_MS: () => OT,
      FIRST_SUMMARY_MS: () => JT,
      FrameDebugLog: () => Nw,
      OUTLIER_BURST: () => ZT,
      OUTLIER_MS: () => CT,
      OUTLIER_REFILL_MS: () => IT,
      SUMMARY_MS: () => vT,
      startFrameDebug: () => yw
    });
    var dT = NT(7252),
      yT = NT(7241),
      rT = NT(11539),
      xT = NT(425),
      YT = NT(26),
      GT = NT(1608),
      oT = NT(1627),
      VT = NT(32),
      hT = NT(37157);
    const mT = 9e4;

    function WT(TT) {
      requestAnimationFrame((() => {
        setTimeout(TT, 0)
      }))
    }

    function BT(TT) {
      return performance.getEntriesByName(TT, "mark").map((TT => TT.startTime))
    }

    function FT(TT) {
      return function(TT) {
        if (TT.length <= 70) return TT;
        const wT = Math.floor(33.5);
        return `${TT.slice(0,wT)}...${TT.slice(TT.length-(67-wT))}`
      }(TT.replace(/^https?:\/\//, ""))
    }

    function RT(TT) {
      return {
        source: (0, oT.t)(TT.sourceURL, 1 / 0),
        invoker: (0, oT.k)(TT.invoker, TT.invokerType, 1 / 0)
      }
    }

    function ST(TT) {
      const {
        source: wT,
        invoker: NT
      } = RT(TT), dT = [TT.invokerType || "-"];
      NT !== wT && dT.push(FT(NT)), dT.push(`src ${""===wT?"-":FT(wT)}`), TT.sourceCharPosition >= 0 && dT.push(`@${TT.sourceCharPosition}`);
      const yT = (0, oT.h)(TT.sourceFunctionName).slice(0, 70);
      return "" !== yT && dT.push(`fn ${yT}`), dT.join(" ")
    }

    function AT(TT) {
      const {
        source: wT,
        invoker: NT
      } = RT(TT);
      return [TT.invokerType, NT, wT, TT.sourceFunctionName, TT.sourceCharPosition].join("\n")
    }

    function DT(TT, wT) {
      const NT = wT.startTime + wT.duration;
      return NT > TT.joinMs && NT <= TT.untilMs && (null === TT.endedAtMs || wT.startTime <= TT.endedAtMs)
    }
    class MT {
      constructor(TT) {
        var wT, NT;
        this.deps = TT, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const TT = this.window;
          if (null === TT) return;
          TT.endedAtMs = performance.now();
          const wT = () => {
            this.window === TT && this.close()
          };
          TT.timer = setTimeout(wT, 15e3), this.afterNextFrame(wT)
        }, this.marks = null !== (wT = TT.marks) && void 0 !== wT ? wT : BT, this.afterNextFrame = null !== (NT = TT.afterNextFrame) && void 0 !== NT ? NT : WT
      }
      onEntry(TT) {
        const wT = TT.startTime + TT.duration,
          NT = this.window,
          dT = this.cutWindow,
          yT = this.loggedWindow;
        if (null !== dT && DT(dT, TT) ? this.addToWindow(dT, TT) : null !== NT && DT(NT, TT) ? this.addToWindow(NT, TT) : null !== yT && DT(yT, TT) && yT.lateFrames < 3 && (yT.lateFrames++, this.logLateFrame(yT, TT)), Math.max(TT.blockingDuration, (0, oT.q)(TT)) < 1e3) return;
        const rT = this.marks(hT.c)[0];
        void 0 === rT || wT <= rT || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(TT)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(TT) {
        var wT;
        const NT = null !== (wT = this.marks(hT.c).at(-1)) && void 0 !== wT ? wT : TT;
        if (NT === this.lastOpenedJoinMs) return;
        const dT = this.window;
        this.open(NT, TT, !1), null !== dT && (clearTimeout(dT.timer), dT.untilMs = NT, this.cutWindow = dT, this.deps.drain(), this.cutWindow = null, this.logWindow(dT, "cut by join"))
      }
      playable(TT) {
        const wT = this.window;
        if (null === wT || null !== wT.firstView || null !== wT.endedAtMs) return;
        const NT = this.marks(hT.b).at(-1);
        this.setFirstView(wT, void 0 !== NT && NT > wT.joinMs ? {
          atMs: NT,
          anchor: "mark"
        } : {
          atMs: TT,
          anchor: "playable event"
        }, TT)
      }
      lateStart(TT) {
        const wT = this.marks(hT.c).at(-1);
        if (void 0 === wT || wT === this.lastOpenedJoinMs || TT - wT >= mT) return;
        const NT = this.open(wT, TT, !0),
          dT = this.marks(hT.b).at(-1);
        void 0 !== dT && dT > wT && this.setFirstView(NT, {
          atMs: dT,
          anchor: "mark"
        }, TT)
      }
      hide() {
        const TT = this.window;
        null === TT || TT.hiddenLogged || (TT.hiddenLogged = !0, this.deps.drain(), this.logWindow(TT, "so far, tab hidden"))
      }
      open(TT, wT, NT) {
        this.lastOpenedJoinMs = TT;
        const dT = {
          joinMs: TT,
          lateStart: NT,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, TT + mT - wT)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = dT, dT
      }
      setFirstView(TT, wT, NT) {
        TT.firstView = wT, clearTimeout(TT.timer);
        const dT = Math.min(wT.atMs + 2e4, TT.joinMs + mT);
        TT.timer = setTimeout(this.timedOut, Math.max(0, dT - NT))
      }
      addToWindow(TT, wT) {
        TT.frames++, TT.durationMs += wT.duration, TT.blockingMs += wT.blockingDuration, TT.scriptMs += (0, oT.q)(wT);
        for (const NT of wT.scripts) {
          const wT = AT(NT),
            dT = TT.keys.get(wT);
          void 0 !== dT ? (dT.ms += NT.duration, dT.count++) : TT.keys.size < 64 ? TT.keys.set(wT, {
            ms: NT.duration,
            count: 1,
            names: ST(NT)
          }) : TT.otherMs += NT.duration
        }
      }
      close() {
        this.deps.drain();
        const TT = this.window;
        null !== TT && (this.window = null, clearTimeout(TT.timer), this.logWindow(TT, null), this.loggedWindow = TT)
      }
      logLateFrame(TT, wT) {
        this.deps.log(`join late frame (window from ${Math.round(TT.joinMs)} ms): ${Math.round(wT.duration)} ms at ${Math.round(wT.startTime)} ms, blocking ${Math.round(wT.blockingDuration)}, script ${Math.round((0,oT.q)(wT))}`);
        const NT = [...wT.scripts].sort(((TT, wT) => wT.duration - TT.duration))[0];
        void 0 !== NT && this.deps.log(`join late s1 ${Math.round(NT.duration)} ms ${ST(NT)}`)
      }
      logWindow(TT, wT) {
        var NT;
        const dT = null !== (NT = TT.endedAtMs) && void 0 !== NT ? NT : performance.now(),
          yT = [null === TT.firstView ? "no first view yet" : `first view +${((TT.firstView.atMs-TT.joinMs)/1e3).toFixed(1)} s (${TT.firstView.anchor})`, `window ${((dT-TT.joinMs)/1e3).toFixed(1)} s`, `${TT.frames} frames ${Math.round(TT.durationMs)} ms, blocking ${Math.round(TT.blockingMs)}, script ${Math.round(TT.scriptMs)}`, `keys ${TT.keys.size} (other ${Math.round(TT.otherMs)} ms)`];
        null !== wT && yT.push(wT), this.deps.log(`join loafs${TT.lateStart?" (late start)":""}: ${yT.join(", ")}`);
        [...TT.keys.values()].sort(((TT, wT) => wT.ms - TT.ms)).slice(0, 5).forEach(((TT, wT) => {
          this.deps.log(`join s${wT+1} ${Math.round(TT.ms)} ms x${TT.count} ${TT.names}`)
        }))
      }
      logLongFrame(TT) {
        const wT = TT.startTime + TT.duration,
          NT = TT.renderStart > 0 ? wT - TT.renderStart : 0,
          dT = TT.styleAndLayoutStart > 0 ? wT - TT.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(TT.duration)} ms at ${Math.round(TT.startTime)} ms: blocking ${Math.round(TT.blockingDuration)}, script ${Math.round((0,oT.q)(TT))}, render ${Math.round(NT)}, style/layout ${Math.round(dT)}, ${TT.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...TT.scripts].sort(((TT, wT) => wT.duration - TT.duration)).slice(0, 3).forEach(((TT, wT) => {
          this.deps.log(`loaf s${wT+1} ${Math.round(TT.duration)} ms forced ${Math.round(TT.forcedStyleAndLayoutDuration)} ${ST(TT)}`)
        }))
      }
    }
    var uT = NT(1633);
    class fT {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = TT => {
          var wT;
          const NT = TT;
          this.add(NT.startTime, NT.duration, NT.blockingDuration, (0, oT.q)(NT)), null === (wT = this.listener) || void 0 === wT || wT.call(this, NT)
        }, this.onLongTask = TT => {
          this.add(TT.startTime, TT.duration, 0, 0)
        }, this.loafObserver = (0, uT.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, uT.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(TT) {
        this.listener = TT
      }
      drain() {
        var TT;
        null === (TT = this.loafObserver) || void 0 === TT || TT.takeRecords().forEach(this.onLongFrame)
      }
      add(TT, wT, NT, dT) {
        this.entries.set([TT, wT, NT, dT], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(TT, wT) {
        if (null === this.kind) return "long tasks n/a";
        let NT = 0,
          dT = 0,
          yT = 0,
          rT = 0;
        for (let YT = 0; YT < this.size; YT++) {
          const xT = 4 * YT,
            GT = this.entries[xT] + this.entries[xT + 1];
          GT > TT && GT <= wT + 2 && (NT++, dT += this.entries[xT + 1], yT += this.entries[xT + 2], rT += this.entries[xT + 3])
        }
        const xT = "loaf" === this.kind && NT > 0 ? ` (blocking ${yT.toFixed(0)}, script ${rT.toFixed(0)})` : "";
        return `${NT} ${this.kind} ${dT.toFixed(0)} ms${xT}`
      }
    }
    var kT = NT(37159);
    const XT = 1e4;

    function UT(TT) {
      return Math.round(TT).toString()
    }

    function lT(TT, wT) {
      return TT < 0 ? "not yet" : TT < wT ? "before the join" : `+${((TT-wT)/1e3).toFixed(1)} s`
    }
    let bT = !1,
      gT = null;

    function eT(TT, wT, NT) {
      (0, GT.h)("frame", function(TT, wT, NT, dT, yT) {
        const rT = NT.textureMs - wT.textureMs,
          xT = NT.rasterMs - wT.rasterMs,
          YT = NT.encodeMs - wT.encodeMs,
          GT = NT.modelMs - wT.modelMs,
          oT = NT.pageDraws - wT.pageDraws,
          VT = NT.modelPageDraws - wT.modelPageDraws;
        return `icons ${TT} (${lT(yT,dT)}): page ${oT+VT} drawn (models ${VT}), ${UT(rT+xT+YT+GT)} ms main thread (textures ${UT(rT)}, raster ${UT(xT)}, encode ${UT(YT)}, models ${UT(GT)}), longest piece ${UT(NT.maxMs)} ms; worker ${NT.workerDraws-wT.workerDraws} drawn, asked ${lT(NT.workerAskedMs,dT)}, started ${lT(NT.workerStartedMs,dT)}`
      }(TT, wT, (0, kT.b)(), NT, performance.now()))
    }
    var LT = NT(11528),
      ET = NT(37167);
    const iT = 250,
      cT = 40,
      KT = 240,
      jT = "ChatInput";
    let PT = !1;

    function qT(TT) {
      let wT = 0;
      return NT => {
        wT >= TT || (wT++, (0, GT.h)("frame", `${NT}${wT===TT?" (last of these lines)":""}`))
      }
    }

    function zT() {
      if (PT) return;
      PT = !0;
      const TT = qT(cT),
        wT = qT(cT),
        NT = qT(KT);
      let dT = 0,
        yT = !1,
        xT = 0,
        YT = 0,
        GT = 0,
        oT = 0,
        VT = null;

      function hT() {
        null !== VT && (clearTimeout(VT), VT = null), 0 !== GT && (NT(`chat keys ${GT} in ${(0,rT.d)(performance.now()-oT)} ms from ${(0,rT.d)(oT)} ms`), GT = 0, YT++)
      }

      function mT() {
        let wT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        dT = performance.now(), yT = !1, xT = 0, YT = 0, TT(`chat ${wT?"already open":"opened"} at ${(0,rT.d)(dT)} ms`)
      }(0, ET.l)((() => {
        (0, ET.c)() ? mT(): function() {
          hT();
          const TT = performance.now();
          wT(`chat closed (${yT?"sent":"not sent"}) at ${(0,rT.d)(TT)} ms: open ${(0,rT.d)(TT-dT)} ms, ${xT} keys in ${YT} batches`)
        }()
      })), (0, ET.o)((() => {
        (0, ET.c)() && (yT = !0)
      })), document.addEventListener("input", (TT => {
        (0, ET.c)() && TT.target instanceof HTMLElement && TT.target.classList.contains(jT) && (xT++, 0 === GT && (oT = performance.now(), VT = setTimeout(hT, iT)), GT++)
      }), {
        capture: !0,
        passive: !0
      }), (0, ET.c)() && mT(!0)
    }
    var sT = NT(37169);

    function aT(TT, wT) {
      return wT < 0 || TT < wT ? TT : TT - wT
    }
    class pT {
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
        }, this.lastMs = 0, this.hidden = new sT.c, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(TT) {
        this.source = TT
      }
      start(TT) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = TT
      }
      take(TT) {
        var wT;
        const NT = [];
        if (!0 === (null === (wT = this.source) || void 0 === wT ? void 0 : wT.call(this, this.now)) && (dT = this.now, yT = this.before, dT.chunksReceived !== yT.chunksReceived || dT.chunksCancelled !== yT.chunksCancelled || dT.chunksStored !== yT.chunksStored || dT.jobsSent !== yT.jobsSent || dT.jobsDone !== yT.jobsDone || dT.jobsInFlight !== yT.jobsInFlight || dT.workersLive !== yT.workersLive || dT.workersRetired !== yT.workersRetired)) {
          NT.push(function(TT, wT) {
            const NT = [`chunks +${aT(TT.chunksReceived,wT.chunksReceived)} got`, `+${aT(TT.chunksCancelled,wT.chunksCancelled)} cancelled`];
            TT.chunksStored >= 0 && NT.push(`${TT.chunksStored} stored`);
            const dT = `jobs +${aT(TT.jobsSent,wT.jobsSent)} sent, +${aT(TT.jobsDone,wT.jobsDone)} done, ${TT.jobsInFlight} in flight`;
            return `${NT.join(", ")}; ${dT}; workers ${TT.workersLive} live, ${TT.workersRetired} retired`
          }(this.now, this.before));
          const TT = this.before;
          this.before = this.now, this.now = TT
        }
        var dT, yT;
        const rT = this.hidden.totals(TT),
          xT = rT.changes - this.hiddenBefore.changes,
          YT = rT.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((xT > 0 || YT > 0) && (NT.push((0, sT.e)({
            changes: xT,
            hiddenMs: YT
          })), this.hiddenBefore = rT), 0 === NT.length) return null;
        const GT = `load ${Math.round((TT-this.lastMs)/1e3)}s: ${NT.join("; ")}`;
        return this.lastMs = TT, GT
      }
    }
    class nT {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(TT, wT, NT) {
        this.count++, "paced" === TT ? this.paced++ : "skipped" === TT && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = wT, this.longestAhead = NT)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const TT = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${TT} other, longest ${this.longest} in ${(0,rT.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const vT = 2e4,
      JT = 5e3,
      OT = 6e4,
      CT = 250,
      ZT = 10,
      IT = 6e4,
      tT = 8192;

    function QT(TT) {
      return TT.mainMs = 0, TT.renderMs = 0, TT.ticks = 0, TT.tickMs = 0, TT.rafs = 0, TT.pendingBefore = -1, TT.pendingMax = -1, TT.pendingAfter = -1, TT
    }

    function HT() {
      return QT({})
    }
    class Tw {
      constructor() {
        this.intervals = new Float64Array(tT), this.totals = HT(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new nT, this.shown = 0, this.dropped = 0
      }
      reset() {
        QT(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function ww() {
      const TT = YT.b.get("openEverythingMenuName");
      return [null === TT ? null : xT.i[TT].toLowerCase(), YT.b.get("openInGameMenuName")].filter((TT => null !== TT)).join("+") || "none"
    }
    class Nw {
      constructor() {
        this.longTasks = new fT, this.loafScripts = function(TT, wT) {
          const NT = new MT({
            openMenus: wT,
            log: TT => {
              (0, GT.h)("frame", TT)
            },
            drain: () => {
              TT.drain()
            }
          });
          return "loaf" !== TT.kind || (TT.listen((TT => {
            NT.onEntry(TT)
          })), VT.h.subscribe("gameJoined", (() => {
            NT.joined(performance.now())
          })), VT.h.subscribe("gamePlayable", (() => {
            NT.playable(performance.now())
          })), (0, GT.B)((() => {
            NT.hide()
          })), NT.lateStart(performance.now())), NT
        }(this.longTasks, ww), this.summary = new Tw, this.current = HT(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = ZT, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new pT, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (TT, wT, NT, yT, rT, xT) => {
          this.ahead = TT.headerWord(dT.O.Pacing) & dT.gb.AheadMask, this.frame(wT, NT, yT, rT, TT.headerWord(dT.O.RenderUs) / 1e3, TT.headerWord(dT.O.TicksRun), xT, TT.headerWord(dT.O.RenderPending))
        }, this.wasmPeekPaced = TT => {
          const wT = performance.now();
          this.frame(wT, wT, "paced", TT, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (TT, wT, NT) => {
          this.frame(TT, wT, "drawn", NT, wT - TT, 0, 0, -1)
        }, this.jsTick = TT => {
          this.current.mainMs += TT, this.current.ticks++, this.current.tickMs += TT
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const TT = performance.now();
          let wT = 0;
          for (const NT of this.waiting) {
            if (NT.dueMs > TT) {
              this.waiting[wT++] = NT;
              continue
            }
            const dT = [`long frame ${(0,rT.d)(NT.intervalMs)} ms ending at ${(0,rT.d)(NT.endMs)} ms: main ${(0,rT.d)(NT.mainMs)} (render ${(0,rT.d)(NT.renderMs)}, ${NT.ticks} ticks ${(0,rT.d)(NT.tickMs)}), outside ${(0,rT.d)(NT.intervalMs-NT.mainMs)}`, `${NT.rafs} rafs`];
            NT.pendingBefore >= 0 && dT.push(`pending ${NT.pendingBefore} -> ${NT.pendingAfter} (max ${NT.pendingMax})`), dT.push(this.longTasks.describe(NT.endMs - NT.intervalMs, NT.endMs)), (0, GT.h)("frame", dT.join("; "))
          }
          this.waiting.length = wT, wT > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - TT))
        }, this.flush = () => {
          this.flushTimer = null;
          const TT = performance.now(),
            wT = Math.round((TT - this.lastFlushMs) / 1e3);
          this.lastFlushMs = TT, this.scheduleFlush();
          if (this.logSummary(wT) || this.inGameSinceFlush) {
            const wT = this.loadLine.take(TT);
            null !== wT && (0, GT.h)("frame", wT)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(TT, wT) {
        var NT;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, GT.h)("frame", `start: ${TT} client, ${wT}, dpr ${window.devicePixelRatio}, long tasks ${null!==(NT=this.longTasks.kind)&&void 0!==NT?NT:"n/a"}; a summary each ${vT/1e3} s in game (${JT/1e3} s for the first ${OT/1e3} s), outliers over ${CT} ms`)
      }
      setLoadCounts(TT) {
        this.loadLine.setSource(TT)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const TT = performance.now() - this.startedMs < OT;
        this.flushTimer = setTimeout(this.flush, TT ? JT : vT)
      }
      frame(TT, wT, NT, dT, rT, xT, YT, GT) {
        if (!dT) return this.restart(), void(this.lastPending = GT);
        const oT = this.current;
        (0, yT.c)(NT) ? (this.lastDrawnStartMs >= 0 && (oT.pendingAfter = this.lastPending, this.closeInterval(TT - this.lastDrawnStartMs, TT)), this.lastDrawnStartMs = TT, QT(oT).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(NT, wT - this.lastDrawnStartMs, this.ahead), oT.mainMs += wT - TT, oT.renderMs += rT, oT.ticks += xT, oT.tickMs += YT, oT.pendingMax = Math.max(oT.pendingMax, GT), this.lastPending = GT, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, GT)
      }
      closeInterval(TT, wT) {
        const NT = this.summary,
          dT = this.current;
        NT.frames < tT && (NT.intervals[NT.frames] = TT), NT.frames++, NT.maxMs = Math.max(NT.maxMs, TT), (0, LT.q)(TT);
        const yT = NT.totals;
        yT.mainMs += dT.mainMs, yT.renderMs += dT.renderMs, yT.ticks += dT.ticks, yT.tickMs += dT.tickMs, yT.rafs += dT.rafs, TT > 50 && NT.slow++, TT > CT && this.outlier(TT, wT)
      }
      outlier(TT, wT) {
        const NT = Math.floor((wT - this.lastRefillMs) / IT);
        NT > 0 && (this.tokens = Math.min(ZT, this.tokens + NT), this.lastRefillMs += NT * IT), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: wT,
          intervalMs: TT,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(TT) {
        const wT = this.summary,
          NT = wT.totals;
        if (0 === wT.frames) return wT.undrawn.count > 0 && (0, GT.h)("frame", `${TT}s: no frames drawn, ${wT.undrawn.describe()}; pending max ${NT.pendingMax}`), wT.undrawn.count > 0;
        const dT = wT.intervals.subarray(0, Math.min(wT.frames, tT)).sort(),
          yT = [`${wT.frames} frames, median ${(0,rT.d)((0,rT.e)(dT,.5))} p95 ${(0,rT.d)((0,rT.e)(dT,.95))} max ${(0,rT.d)(wT.maxMs)} ms, ${wT.slow} over 50, ${wT.shown+wT.dropped} over ${CT}`, `${NT.rafs} rafs, ${wT.undrawn.describe()}`, `main ${(0,rT.d)(NT.mainMs)} ms (render ${(0,rT.d)(NT.renderMs)}, ${NT.ticks} ticks ${(0,rT.d)(NT.tickMs)})`];
        return NT.pendingMax >= 0 && yT.push(`pending max ${NT.pendingMax}`), this.ahead >= 0 && yT.push(`${this.ahead} frames ahead`), yT.push(`outliers ${wT.shown} logged, ${wT.dropped} dropped`), this.loafScripts.dropped > 0 && yT.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, GT.h)("frame", `${TT}s: ${yT.join("; ")}`), !0
      }
    }
    let dw = null;

    function yw(TT, wT) {
      return dw ??= new Nw, (0, LT.z)(wT.split(",", 1)[0]), bT || (bT = !0, VT.h.subscribe("gameJoined", (() => {
        null !== gT && (clearTimeout(gT), gT = null)
      })), VT.h.subscribe("gamePlayable", (() => {
        const TT = (0, kT.c)();
        null !== TT ? (eT("at playable", TT.atJoin, TT.joinedMs), gT = setTimeout((() => {
          gT = null, eT(XT / 1e3 + " s after playable", TT.atJoin, TT.joinedMs)
        }), XT)) : (0, GT.h)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, LT.D)(), zT(), dw.start(TT, wT), dw
    }
  },
  11528: (TT, wT, NT) => {
    NT.d(wT, {
      D: () => WT,
      c: () => RT,
      e: () => FT,
      g: () => MT,
      h: () => KT,
      k: () => ST,
      l: () => ET,
      m: () => cT,
      q: () => XT,
      t: () => AT,
      v: () => DT,
      w: () => BT,
      z: () => eT
    });
    var dT = NT(32),
      yT = NT(11534),
      rT = NT(11539),
      xT = NT(1608);
    const YT = 40;
    let GT = !1,
      oT = null,
      VT = null,
      hT = 0;

    function mT() {
      let TT = 0;
      return wT => {
        TT >= YT || (TT++, (0, xT.h)("frame", `${wT} at ${(0,rT.d)(performance.now())} ms${TT===YT?" (last of these lines)":""}`))
      }
    }

    function WT() {
      if (hT = 0, GT) return;
      GT = !0, document.hidden && (oT = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (oT = performance.now(), VT = null) : VT = performance.now()
      }));
      const TT = mT();
      dT.h.subscribe("cameraZoomSet", (wT => {
        0 === hT && wT > 0 ? TT(`zoom left first person (to ${wT.toFixed(1)})`) : hT > 0 && 0 === wT && TT("zoom back to first person"), hT = wT
      }));
      const wT = mT(),
        NT = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [yT, rT] of Object.entries(NT)) dT.h.subscribe(yT, (() => {
        wT(`emote wheel asked for (${rT})`)
      }))
    }

    function BT(TT, wT, NT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `${TT} prewarm ${wT} after ${Math.round(NT)} ms, at ${(0,rT.d)(performance.now())} ms`)
    }

    function FT(TT, wT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `chat effect prewarm scope ${TT}, worn in the room: [${wT.join(", ")}], at ${(0,rT.d)(performance.now())} ms`)
    }

    function RT(TT, wT, NT) {
      if ((0, xT.o)("frame")) {
        const dT = "menu" === NT ? "for the menu's tiles" : "for a player present";
        (0, xT.h)("frame", `chat effect prewarm drew ${TT} ${dT} after ${Math.round(wT)} ms, at ${(0,rT.d)(performance.now())} ms`)
      }
    }

    function ST(TT, wT, NT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `emote wheel drawn closed (opacity ${NT}) ${TT} after ${Math.round(wT)} ms, at ${(0,rT.d)(performance.now())} ms`)
    }

    function AT(TT, wT, NT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `join wait prewarm ${TT} ${wT} after ${Math.round(NT)} ms, at ${(0,rT.d)(performance.now())} ms`)
    }

    function DT(TT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `join wait prewarm off (${TT}), at ${(0,rT.d)(performance.now())} ms`)
    }

    function MT() {
      (0, xT.o)("frame") && (0, xT.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,rT.d)(performance.now())} ms`)
    }
    const uT = 1e3,
      fT = 5e3,
      kT = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function XT(TT) {
      var wT;
      kT.watching && (kT.frames++, kT.longestMs = Math.max(kT.longestMs, TT), null !== (wT = bT) && void 0 !== wT && wT.tailOver && iT())
    }
    let UT = "unknown",
      lT = null,
      bT = null,
      gT = 0;

    function eT(TT) {
      UT = TT
    }

    function LT(TT) {
      return TT.join(",")
    }

    function ET(TT, wT) {
      lT = {
        atMs: performance.now(),
        by: TT,
        slots: LT(wT)
      }
    }

    function iT() {
      var TT;
      const wT = bT;
      if (null === wT) return;
      bT = null, null !== wT.timer && clearTimeout(wT.timer);
      const {
        longestMs: NT,
        frames: dT
      } = kT;
      kT.watching = !1;
      const yT = performance.now(),
        GT = null !== (TT = wT.closedMs) && void 0 !== TT ? TT : yT,
        oT = `to ${Math.round(yT-GT)} ms after its close ${Math.round(GT-wT.openedMs)} ms in`,
        VT = 0 === dT ? "no drawn frames counted" : `longest frame ${(0,rT.d)(NT)} ms of ${dT}`;
      gT++, (0, xT.h)("frame", `${wT.text}; ${VT} ${oT}${gT===YT?" (last of these lines)":""}`)
    }

    function cT(TT, wT, NT) {
      if (null !== bT && null === bT.closedMs) return;
      if (iT(), !(0, xT.o)("frame") || gT >= YT) return;
      const dT = performance.now(),
        GT = (0, yT.e)(),
        hT = [`emote wheel opened (${TT}) at ${(0,rT.d)(dT)} ms`];
      null === lT ? hT.push("never drawn before", null === GT ? "no render loss" : "a render loss before") : hT.push(`last drawn ${Math.round(dT-lT.atMs)} ms before (${lT.by})`, lT.slots === LT(wT) ? "slots same" : "slots changed", null !== GT && GT >= lT.atMs ? "a render loss since" : "no render loss since"), hT.push(NT ? "face drawn afresh" : "face same", function(TT) {
        return null === oT ? "page not hidden since the frame topic started" : null === VT ? `page hidden ${Math.round(TT-oT)} ms before, not shown since` : `page last hidden ${Math.round(TT-oT)} ms before (for ${Math.round(VT-oT)} ms)`
      }(dT), `backend ${UT}`), bT = {
        openedMs: dT,
        closedMs: null,
        tailOver: !1,
        text: hT.join(", "),
        timer: null
      }, kT.longestMs = 0, kT.frames = 0, kT.watching = !0
    }

    function KT(TT) {
      ET("open", TT);
      const wT = bT;
      null !== wT && null === wT.closedMs && (wT.closedMs = performance.now(), wT.timer = setTimeout((() => {
        wT.tailOver = !0, wT.timer = setTimeout(iT, fT)
      }), uT))
    }
  },
  37169: (TT, wT, NT) => {
    function dT(TT) {
      return `hidden ${TT.changes} changes, ${Math.round(TT.hiddenMs)} ms`
    }
    NT.d(wT, {
      c: () => yT,
      e: () => dT
    });
    class yT {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(TT) {
        this.changes++, document.hidden ? this.hiddenSinceMs = TT : this.hiddenSinceMs >= 0 && (this.hiddenMs += TT - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(TT) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? TT - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  37159: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => BT,
      c: () => WT,
      f: () => VT,
      j: () => hT,
      m: () => GT,
      q: () => oT,
      r: () => YT
    });
    var dT = NT(1608),
      yT = NT(32);
    const rT = {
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

    function xT() {
      return (0, dT.o)("frame")
    }

    function YT(TT, wT) {
      if (!xT()) return wT();
      const NT = performance.now();
      try {
        return wT()
      } finally {
        const wT = performance.now() - NT;
        rT[TT] += wT, rT.maxMs = Math.max(rT.maxMs, wT)
      }
    }

    function GT(TT) {
      xT() && (TT ? rT.modelPageDraws++ : rT.pageDraws++)
    }

    function oT() {
      xT() && rT.workerDraws++
    }

    function VT() {
      xT() && rT.workerAskedMs < 0 && (rT.workerAskedMs = performance.now())
    }

    function hT() {
      xT() && rT.workerStartedMs < 0 && (rT.workerStartedMs = performance.now())
    }
    let mT = null;

    function WT() {
      return mT
    }

    function BT() {
      return {
        ...rT
      }
    }
    yT.h.subscribe("gameJoined", (() => {
      xT() && (rT.maxMs = 0, mT = {
        atJoin: BT(),
        joinedMs: performance.now()
      })
    }))
  },
  11534: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      g: () => yT
    });
    let dT = null;

    function yT() {
      dT = performance.now()
    }

    function rT() {
      return dT
    }
  },
  37157: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      c: () => dT
    });
    const dT = "bloxd-wasm-joined",
      yT = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);