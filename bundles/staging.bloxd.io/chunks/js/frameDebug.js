export const id = 43;
export const ids = [43];
export const modules = {
  35785: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return 0 === rr.length ? 0 : rr[Math.min(rr.length - 1, Math.floor(Lr * rr.length))]
    }

    function sr(rr) {
      return rr.toFixed(1)
    }
    tr.d(Lr, {
      b: () => sr,
      e: () => pr
    })
  },
  35780: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      FIRST_SUMMARIES_FOR_MS: () => Wr,
      FIRST_SUMMARY_MS: () => Jr,
      FrameDebugLog: () => hr,
      OUTLIER_BURST: () => or,
      OUTLIER_MS: () => Pr,
      OUTLIER_REFILL_MS: () => Or,
      SUMMARY_MS: () => Tr,
      startFrameDebug: () => Gr
    });
    var pr = tr(6082),
      sr = tr(6074),
      Kr = tr(35785),
      Cr = tr(375),
      br = tr(26),
      kr = tr(4217),
      Sr = tr(1466),
      Rr = tr(33),
      Nr = tr(35792);
    const yr = 9e4;

    function qr(rr) {
      requestAnimationFrame((() => {
        setTimeout(rr, 0)
      }))
    }

    function Br(rr) {
      return performance.getEntriesByName(rr, "mark").map((rr => rr.startTime))
    }

    function ar(rr) {
      return function(rr) {
        if (rr.length <= 70) return rr;
        const Lr = Math.floor(33.5);
        return `${rr.slice(0,Lr)}...${rr.slice(rr.length-(67-Lr))}`
      }(rr.replace(/^https?:\/\//, ""))
    }

    function er(rr) {
      return {
        source: (0, Sr.v)(rr.sourceURL, 1 / 0),
        invoker: (0, Sr.p)(rr.invoker, rr.invokerType, 1 / 0)
      }
    }

    function Zr(rr) {
      const {
        source: Lr,
        invoker: tr
      } = er(rr), pr = [rr.invokerType || "-"];
      tr !== Lr && pr.push(ar(tr)), pr.push(`src ${""===Lr?"-":ar(Lr)}`), rr.sourceCharPosition >= 0 && pr.push(`@${rr.sourceCharPosition}`);
      const sr = (0, Sr.l)(rr.sourceFunctionName).slice(0, 70);
      return "" !== sr && pr.push(`fn ${sr}`), pr.join(" ")
    }

    function vr(rr) {
      const {
        source: Lr,
        invoker: tr
      } = er(rr);
      return [rr.invokerType, tr, Lr, rr.sourceFunctionName, rr.sourceCharPosition].join("\n")
    }

    function wr(rr, Lr) {
      const tr = Lr.startTime + Lr.duration;
      return tr > rr.joinMs && tr <= rr.untilMs && (null === rr.endedAtMs || Lr.startTime <= rr.endedAtMs)
    }
    class xr {
      constructor(rr) {
        var Lr, tr;
        this.deps = rr, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const rr = this.window;
          if (null === rr) return;
          rr.endedAtMs = performance.now();
          const Lr = () => {
            this.window === rr && this.close()
          };
          rr.timer = setTimeout(Lr, 15e3), this.afterNextFrame(Lr)
        }, this.marks = null !== (Lr = rr.marks) && void 0 !== Lr ? Lr : Br, this.afterNextFrame = null !== (tr = rr.afterNextFrame) && void 0 !== tr ? tr : qr
      }
      onEntry(rr) {
        const Lr = rr.startTime + rr.duration,
          tr = this.window,
          pr = this.cutWindow,
          sr = this.loggedWindow;
        if (null !== pr && wr(pr, rr) ? this.addToWindow(pr, rr) : null !== tr && wr(tr, rr) ? this.addToWindow(tr, rr) : null !== sr && wr(sr, rr) && sr.lateFrames < 3 && (sr.lateFrames++, this.logLateFrame(sr, rr)), Math.max(rr.blockingDuration, (0, Sr.s)(rr)) < 1e3) return;
        const Kr = this.marks(Nr.g)[0];
        void 0 === Kr || Lr <= Kr || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(rr)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(rr) {
        var Lr;
        const tr = null !== (Lr = this.marks(Nr.g).at(-1)) && void 0 !== Lr ? Lr : rr;
        if (tr === this.lastOpenedJoinMs) return;
        const pr = this.window;
        this.open(tr, rr, !1), null !== pr && (clearTimeout(pr.timer), pr.untilMs = tr, this.cutWindow = pr, this.deps.drain(), this.cutWindow = null, this.logWindow(pr, "cut by join"))
      }
      playable(rr) {
        const Lr = this.window;
        if (null === Lr || null !== Lr.firstView || null !== Lr.endedAtMs) return;
        const tr = this.marks(Nr.e).at(-1);
        this.setFirstView(Lr, void 0 !== tr && tr > Lr.joinMs ? {
          atMs: tr,
          anchor: "mark"
        } : {
          atMs: rr,
          anchor: "playable event"
        }, rr)
      }
      lateStart(rr) {
        const Lr = this.marks(Nr.g).at(-1);
        if (void 0 === Lr || Lr === this.lastOpenedJoinMs || rr - Lr >= yr) return;
        const tr = this.open(Lr, rr, !0),
          pr = this.marks(Nr.e).at(-1);
        void 0 !== pr && pr > Lr && this.setFirstView(tr, {
          atMs: pr,
          anchor: "mark"
        }, rr)
      }
      hide() {
        const rr = this.window;
        null === rr || rr.hiddenLogged || (rr.hiddenLogged = !0, this.deps.drain(), this.logWindow(rr, "so far, tab hidden"))
      }
      open(rr, Lr, tr) {
        this.lastOpenedJoinMs = rr;
        const pr = {
          joinMs: rr,
          lateStart: tr,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, rr + yr - Lr)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = pr, pr
      }
      setFirstView(rr, Lr, tr) {
        rr.firstView = Lr, clearTimeout(rr.timer);
        const pr = Math.min(Lr.atMs + 2e4, rr.joinMs + yr);
        rr.timer = setTimeout(this.timedOut, Math.max(0, pr - tr))
      }
      addToWindow(rr, Lr) {
        rr.frames++, rr.durationMs += Lr.duration, rr.blockingMs += Lr.blockingDuration, rr.scriptMs += (0, Sr.s)(Lr);
        for (const tr of Lr.scripts) {
          const Lr = vr(tr),
            pr = rr.keys.get(Lr);
          void 0 !== pr ? (pr.ms += tr.duration, pr.count++) : rr.keys.size < 64 ? rr.keys.set(Lr, {
            ms: tr.duration,
            count: 1,
            names: Zr(tr)
          }) : rr.otherMs += tr.duration
        }
      }
      close() {
        this.deps.drain();
        const rr = this.window;
        null !== rr && (this.window = null, clearTimeout(rr.timer), this.logWindow(rr, null), this.loggedWindow = rr)
      }
      logLateFrame(rr, Lr) {
        this.deps.log(`join late frame (window from ${Math.round(rr.joinMs)} ms): ${Math.round(Lr.duration)} ms at ${Math.round(Lr.startTime)} ms, blocking ${Math.round(Lr.blockingDuration)}, script ${Math.round((0,Sr.s)(Lr))}`);
        const tr = [...Lr.scripts].sort(((rr, Lr) => Lr.duration - rr.duration))[0];
        void 0 !== tr && this.deps.log(`join late s1 ${Math.round(tr.duration)} ms ${Zr(tr)}`)
      }
      logWindow(rr, Lr) {
        var tr;
        const pr = null !== (tr = rr.endedAtMs) && void 0 !== tr ? tr : performance.now(),
          sr = [null === rr.firstView ? "no first view yet" : `first view +${((rr.firstView.atMs-rr.joinMs)/1e3).toFixed(1)} s (${rr.firstView.anchor})`, `window ${((pr-rr.joinMs)/1e3).toFixed(1)} s`, `${rr.frames} frames ${Math.round(rr.durationMs)} ms, blocking ${Math.round(rr.blockingMs)}, script ${Math.round(rr.scriptMs)}`, `keys ${rr.keys.size} (other ${Math.round(rr.otherMs)} ms)`];
        null !== Lr && sr.push(Lr), this.deps.log(`join loafs${rr.lateStart?" (late start)":""}: ${sr.join(", ")}`);
        [...rr.keys.values()].sort(((rr, Lr) => Lr.ms - rr.ms)).slice(0, 5).forEach(((rr, Lr) => {
          this.deps.log(`join s${Lr+1} ${Math.round(rr.ms)} ms x${rr.count} ${rr.names}`)
        }))
      }
      logLongFrame(rr) {
        const Lr = rr.startTime + rr.duration,
          tr = rr.renderStart > 0 ? Lr - rr.renderStart : 0,
          pr = rr.styleAndLayoutStart > 0 ? Lr - rr.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(rr.duration)} ms at ${Math.round(rr.startTime)} ms: blocking ${Math.round(rr.blockingDuration)}, script ${Math.round((0,Sr.s)(rr))}, render ${Math.round(tr)}, style/layout ${Math.round(pr)}, ${rr.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...rr.scripts].sort(((rr, Lr) => Lr.duration - rr.duration)).slice(0, 3).forEach(((rr, Lr) => {
          this.deps.log(`loaf s${Lr+1} ${Math.round(rr.duration)} ms forced ${Math.round(rr.forcedStyleAndLayoutDuration)} ${Zr(rr)}`)
        }))
      }
    }
    var jr = tr(1482);
    class gr {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = rr => {
          var Lr;
          const tr = rr;
          this.add(tr.startTime, tr.duration, tr.blockingDuration, (0, Sr.s)(tr)), null === (Lr = this.listener) || void 0 === Lr || Lr.call(this, tr)
        }, this.onLongTask = rr => {
          this.add(rr.startTime, rr.duration, 0, 0)
        }, this.loafObserver = (0, jr.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, jr.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(rr) {
        this.listener = rr
      }
      drain() {
        var rr;
        null === (rr = this.loafObserver) || void 0 === rr || rr.takeRecords().forEach(this.onLongFrame)
      }
      add(rr, Lr, tr, pr) {
        this.entries.set([rr, Lr, tr, pr], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(rr, Lr) {
        if (null === this.kind) return "long tasks n/a";
        let tr = 0,
          pr = 0,
          sr = 0,
          Kr = 0;
        for (let br = 0; br < this.size; br++) {
          const Cr = 4 * br,
            kr = this.entries[Cr] + this.entries[Cr + 1];
          kr > rr && kr <= Lr + 2 && (tr++, pr += this.entries[Cr + 1], sr += this.entries[Cr + 2], Kr += this.entries[Cr + 3])
        }
        const Cr = "loaf" === this.kind && tr > 0 ? ` (blocking ${sr.toFixed(0)}, script ${Kr.toFixed(0)})` : "";
        return `${tr} ${this.kind} ${pr.toFixed(0)} ms${Cr}`
      }
    }
    var cr = tr(35794);
    const lr = 1e4;

    function fr(rr) {
      return Math.round(rr).toString()
    }

    function ur(rr, Lr) {
      return rr < 0 ? "not yet" : rr < Lr ? "before the join" : `+${((rr-Lr)/1e3).toFixed(1)} s`
    }
    let Hr = !1,
      Er = null;

    function Yr(rr, Lr, tr) {
      (0, kr.o)("frame", function(rr, Lr, tr, pr, sr) {
        const Kr = tr.textureMs - Lr.textureMs,
          Cr = tr.rasterMs - Lr.rasterMs,
          br = tr.encodeMs - Lr.encodeMs,
          kr = tr.modelMs - Lr.modelMs,
          Sr = tr.pageDraws - Lr.pageDraws,
          Rr = tr.modelPageDraws - Lr.modelPageDraws;
        return `icons ${rr} (${ur(sr,pr)}): page ${Sr+Rr} drawn (models ${Rr}), ${fr(Kr+Cr+br+kr)} ms main thread (textures ${fr(Kr)}, raster ${fr(Cr)}, encode ${fr(br)}, models ${fr(kr)}), longest piece ${fr(tr.maxMs)} ms; worker ${tr.workerDraws-Lr.workerDraws} drawn, asked ${ur(tr.workerAskedMs,pr)}, started ${ur(tr.workerStartedMs,pr)}`
      }(rr, Lr, (0, cr.c)(), tr, performance.now()))
    }
    var Fr = tr(35798);

    function ir(rr, Lr) {
      return Lr < 0 || rr < Lr ? rr : rr - Lr
    }
    class nr {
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
        }, this.lastMs = 0, this.hidden = new Fr.d, this.hiddenBefore = {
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
        var Lr;
        const tr = [];
        if (!0 === (null === (Lr = this.source) || void 0 === Lr ? void 0 : Lr.call(this, this.now)) && (pr = this.now, sr = this.before, pr.chunksReceived !== sr.chunksReceived || pr.chunksCancelled !== sr.chunksCancelled || pr.chunksStored !== sr.chunksStored || pr.jobsSent !== sr.jobsSent || pr.jobsDone !== sr.jobsDone || pr.jobsInFlight !== sr.jobsInFlight || pr.workersLive !== sr.workersLive || pr.workersRetired !== sr.workersRetired)) {
          tr.push(function(rr, Lr) {
            const tr = [`chunks +${ir(rr.chunksReceived,Lr.chunksReceived)} got`, `+${ir(rr.chunksCancelled,Lr.chunksCancelled)} cancelled`];
            rr.chunksStored >= 0 && tr.push(`${rr.chunksStored} stored`);
            const pr = `jobs +${ir(rr.jobsSent,Lr.jobsSent)} sent, +${ir(rr.jobsDone,Lr.jobsDone)} done, ${rr.jobsInFlight} in flight`;
            return `${tr.join(", ")}; ${pr}; workers ${rr.workersLive} live, ${rr.workersRetired} retired`
          }(this.now, this.before));
          const rr = this.before;
          this.before = this.now, this.now = rr
        }
        var pr, sr;
        const Kr = this.hidden.totals(rr),
          Cr = Kr.changes - this.hiddenBefore.changes,
          br = Kr.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((Cr > 0 || br > 0) && (tr.push((0, Fr.g)({
            changes: Cr,
            hiddenMs: br
          })), this.hiddenBefore = Kr), 0 === tr.length) return null;
        const kr = `load ${Math.round((rr-this.lastMs)/1e3)}s: ${tr.join("; ")}`;
        return this.lastMs = rr, kr
      }
    }
    class Dr {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(rr, Lr, tr) {
        this.count++, "paced" === rr ? this.paced++ : "skipped" === rr && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Lr, this.longestAhead = tr)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const rr = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${rr} other, longest ${this.longest} in ${(0,Kr.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Tr = 2e4,
      Jr = 5e3,
      Wr = 6e4,
      Pr = 250,
      or = 10,
      Or = 6e4,
      Ar = 8192;

    function dr(rr) {
      return rr.mainMs = 0, rr.renderMs = 0, rr.ticks = 0, rr.tickMs = 0, rr.rafs = 0, rr.pendingBefore = -1, rr.pendingMax = -1, rr.pendingAfter = -1, rr
    }

    function Ir() {
      return dr({})
    }
    class Xr {
      constructor() {
        this.intervals = new Float64Array(Ar), this.totals = Ir(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Dr, this.shown = 0, this.dropped = 0
      }
      reset() {
        dr(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Mr() {
      const rr = br.d.get("openEverythingMenuName");
      return [null === rr ? null : Cr.o[rr].toLowerCase(), br.d.get("openInGameMenuName")].filter((rr => null !== rr)).join("+") || "none"
    }
    class hr {
      constructor() {
        this.longTasks = new gr, this.loafScripts = function(rr, Lr) {
          const tr = new xr({
            openMenus: Lr,
            log: rr => {
              (0, kr.o)("frame", rr)
            },
            drain: () => {
              rr.drain()
            }
          });
          return "loaf" !== rr.kind || (rr.listen((rr => {
            tr.onEntry(rr)
          })), Rr.l.subscribe("gameJoined", (() => {
            tr.joined(performance.now())
          })), Rr.l.subscribe("gamePlayable", (() => {
            tr.playable(performance.now())
          })), (0, kr.B)((() => {
            tr.hide()
          })), tr.lateStart(performance.now())), tr
        }(this.longTasks, Mr), this.summary = new Xr, this.current = Ir(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = or, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new nr, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (rr, Lr, tr, sr, Kr, Cr) => {
          this.ahead = rr.headerWord(pr.J.Pacing) & pr.db.AheadMask, this.frame(Lr, tr, sr, Kr, rr.headerWord(pr.J.RenderUs) / 1e3, rr.headerWord(pr.J.TicksRun), Cr, rr.headerWord(pr.J.RenderPending))
        }, this.wasmPeekPaced = rr => {
          const Lr = performance.now();
          this.frame(Lr, Lr, "paced", rr, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (rr, Lr, tr) => {
          this.frame(rr, Lr, "drawn", tr, Lr - rr, 0, 0, -1)
        }, this.jsTick = rr => {
          this.current.mainMs += rr, this.current.ticks++, this.current.tickMs += rr
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const rr = performance.now();
          let Lr = 0;
          for (const tr of this.waiting) {
            if (tr.dueMs > rr) {
              this.waiting[Lr++] = tr;
              continue
            }
            const pr = [`long frame ${(0,Kr.b)(tr.intervalMs)} ms ending at ${(0,Kr.b)(tr.endMs)} ms: main ${(0,Kr.b)(tr.mainMs)} (render ${(0,Kr.b)(tr.renderMs)}, ${tr.ticks} ticks ${(0,Kr.b)(tr.tickMs)}), outside ${(0,Kr.b)(tr.intervalMs-tr.mainMs)}`, `${tr.rafs} rafs`];
            tr.pendingBefore >= 0 && pr.push(`pending ${tr.pendingBefore} -> ${tr.pendingAfter} (max ${tr.pendingMax})`), pr.push(this.longTasks.describe(tr.endMs - tr.intervalMs, tr.endMs)), (0, kr.o)("frame", pr.join("; "))
          }
          this.waiting.length = Lr, Lr > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - rr))
        }, this.flush = () => {
          this.flushTimer = null;
          const rr = performance.now(),
            Lr = Math.round((rr - this.lastFlushMs) / 1e3);
          this.lastFlushMs = rr, this.scheduleFlush();
          if (this.logSummary(Lr) || this.inGameSinceFlush) {
            const Lr = this.loadLine.take(rr);
            null !== Lr && (0, kr.o)("frame", Lr)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(rr, Lr) {
        var tr;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, kr.o)("frame", `start: ${rr} client, ${Lr}, dpr ${window.devicePixelRatio}, long tasks ${null!==(tr=this.longTasks.kind)&&void 0!==tr?tr:"n/a"}; a summary each ${Tr/1e3} s in game (${Jr/1e3} s for the first ${Wr/1e3} s), outliers over ${Pr} ms`)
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
        const rr = performance.now() - this.startedMs < Wr;
        this.flushTimer = setTimeout(this.flush, rr ? Jr : Tr)
      }
      frame(rr, Lr, tr, pr, Kr, Cr, br, kr) {
        if (!pr) return this.restart(), void(this.lastPending = kr);
        const Sr = this.current;
        (0, sr.c)(tr) ? (this.lastDrawnStartMs >= 0 && (Sr.pendingAfter = this.lastPending, this.closeInterval(rr - this.lastDrawnStartMs, rr)), this.lastDrawnStartMs = rr, dr(Sr).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(tr, Lr - this.lastDrawnStartMs, this.ahead), Sr.mainMs += Lr - rr, Sr.renderMs += Kr, Sr.ticks += Cr, Sr.tickMs += br, Sr.pendingMax = Math.max(Sr.pendingMax, kr), this.lastPending = kr, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, kr)
      }
      closeInterval(rr, Lr) {
        const tr = this.summary,
          pr = this.current;
        tr.frames < Ar && (tr.intervals[tr.frames] = rr), tr.frames++, tr.maxMs = Math.max(tr.maxMs, rr);
        const sr = tr.totals;
        sr.mainMs += pr.mainMs, sr.renderMs += pr.renderMs, sr.ticks += pr.ticks, sr.tickMs += pr.tickMs, sr.rafs += pr.rafs, rr > 50 && tr.slow++, rr > Pr && this.outlier(rr, Lr)
      }
      outlier(rr, Lr) {
        const tr = Math.floor((Lr - this.lastRefillMs) / Or);
        tr > 0 && (this.tokens = Math.min(or, this.tokens + tr), this.lastRefillMs += tr * Or), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Lr,
          intervalMs: rr,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(rr) {
        const Lr = this.summary,
          tr = Lr.totals;
        if (0 === Lr.frames) return Lr.undrawn.count > 0 && (0, kr.o)("frame", `${rr}s: no frames drawn, ${Lr.undrawn.describe()}; pending max ${tr.pendingMax}`), Lr.undrawn.count > 0;
        const pr = Lr.intervals.subarray(0, Math.min(Lr.frames, Ar)).sort(),
          sr = [`${Lr.frames} frames, median ${(0,Kr.b)((0,Kr.e)(pr,.5))} p95 ${(0,Kr.b)((0,Kr.e)(pr,.95))} max ${(0,Kr.b)(Lr.maxMs)} ms, ${Lr.slow} over 50, ${Lr.shown+Lr.dropped} over ${Pr}`, `${tr.rafs} rafs, ${Lr.undrawn.describe()}`, `main ${(0,Kr.b)(tr.mainMs)} ms (render ${(0,Kr.b)(tr.renderMs)}, ${tr.ticks} ticks ${(0,Kr.b)(tr.tickMs)})`];
        return tr.pendingMax >= 0 && sr.push(`pending max ${tr.pendingMax}`), this.ahead >= 0 && sr.push(`${this.ahead} frames ahead`), sr.push(`outliers ${Lr.shown} logged, ${Lr.dropped} dropped`), this.loafScripts.dropped > 0 && sr.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, kr.o)("frame", `${rr}s: ${sr.join("; ")}`), !0
      }
    }
    let mr = null;

    function Gr(rr, Lr) {
      return mr ??= new hr, Hr || (Hr = !0, Rr.l.subscribe("gameJoined", (() => {
        null !== Er && (clearTimeout(Er), Er = null)
      })), Rr.l.subscribe("gamePlayable", (() => {
        const rr = (0, cr.d)();
        null !== rr ? (Yr("at playable", rr.atJoin, rr.joinedMs), Er = setTimeout((() => {
          Er = null, Yr(lr / 1e3 + " s after playable", rr.atJoin, rr.joinedMs)
        }), lr)) : (0, kr.o)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), mr.start(rr, Lr), mr
    }
  },
  35798: (rr, Lr, tr) => {
    function pr(rr) {
      return `hidden ${rr.changes} changes, ${Math.round(rr.hiddenMs)} ms`
    }
    tr.d(Lr, {
      d: () => sr,
      g: () => pr
    });
    class sr {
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
  35794: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br,
      d: () => qr,
      e: () => Rr,
      f: () => Nr,
      h: () => kr,
      i: () => Sr,
      m: () => br
    });
    var pr = tr(4217),
      sr = tr(33);
    const Kr = {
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

    function Cr() {
      return (0, pr.t)("frame")
    }

    function br(rr, Lr) {
      if (!Cr()) return Lr();
      const tr = performance.now();
      try {
        return Lr()
      } finally {
        const Lr = performance.now() - tr;
        Kr[rr] += Lr, Kr.maxMs = Math.max(Kr.maxMs, Lr)
      }
    }

    function kr(rr) {
      Cr() && (rr ? Kr.modelPageDraws++ : Kr.pageDraws++)
    }

    function Sr() {
      Cr() && Kr.workerDraws++
    }

    function Rr() {
      Cr() && Kr.workerAskedMs < 0 && (Kr.workerAskedMs = performance.now())
    }

    function Nr() {
      Cr() && Kr.workerStartedMs < 0 && (Kr.workerStartedMs = performance.now())
    }
    let yr = null;

    function qr() {
      return yr
    }

    function Br() {
      return {
        ...Kr
      }
    }
    sr.l.subscribe("gameJoined", (() => {
      Cr() && (Kr.maxMs = 0, yr = {
        atJoin: Br(),
        joinedMs: performance.now()
      })
    }))
  },
  35792: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => pr
    });
    const pr = "bloxd-wasm-joined",
      sr = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);