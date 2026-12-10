export const id = 45;
export const ids = [45];
export const modules = {
  37198: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      f: () => zf,
      j: () => sf,
      n: () => Ef,
      o: () => Df,
      s: () => nf
    });
    var bf = If(2142);
    let ef = !1;
    const Lf = [];

    function nf(ff) {
      if (ff !== ef) {
        ef = ff;
        for (const ff of Lf) ff()
      }
    }

    function Ef(ff) {
      Lf.push(ff)
    }

    function af() {
      return ef
    }
    const df = [];

    function sf() {
      for (const ff of df) ff()
    }

    function Df(ff) {
      df.push(ff)
    }

    function zf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return ef || (0, bf.isTextEntry)(ff)
    }
  },
  11335: (ff, tf, If) => {
    function bf(ff, tf) {
      return 0 === ff.length ? 0 : ff[Math.min(ff.length - 1, Math.floor(tf * ff.length))]
    }

    function ef(ff) {
      return ff.toFixed(1)
    }
    If.d(tf, {
      b: () => ef,
      c: () => bf
    })
  },
  37182: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      FIRST_SUMMARIES_FOR_MS: () => qf,
      FIRST_SUMMARY_MS: () => Wf,
      FrameDebugLog: () => et,
      OUTLIER_BURST: () => pf,
      OUTLIER_MS: () => gf,
      OUTLIER_REFILL_MS: () => Ff,
      SUMMARY_MS: () => Mf,
      startFrameDebug: () => nt
    });
    var bf = If(6964),
      ef = If(6955),
      Lf = If(11335),
      nf = If(440),
      Ef = If(22),
      af = If(2847),
      df = If(1550),
      sf = If(28),
      Df = If(37188);
    const zf = 9e4;

    function uf(ff) {
      requestAnimationFrame((() => {
        setTimeout(ff, 0)
      }))
    }

    function Xf(ff) {
      return performance.getEntriesByName(ff, "mark").map((ff => ff.startTime))
    }

    function of(ff) {
      return function(ff) {
        if (ff.length <= 70) return ff;
        const tf = Math.floor(33.5);
        return `${ff.slice(0,tf)}...${ff.slice(ff.length-(67-tf))}`
      }(ff.replace(/^https?:\/\//, ""))
    }

    function Cf(ff) {
      return {
        source: (0, df.x)(ff.sourceURL, 1 / 0),
        invoker: (0, df.l)(ff.invoker, ff.invokerType, 1 / 0)
      }
    }

    function wf(ff) {
      const {
        source: tf,
        invoker: If
      } = Cf(ff), bf = [ff.invokerType || "-"];
      If !== tf && bf.push(of(If)), bf.push(`src ${""===tf?"-":of(tf)}`), ff.sourceCharPosition >= 0 && bf.push(`@${ff.sourceCharPosition}`);
      const ef = (0, df.h)(ff.sourceFunctionName).slice(0, 70);
      return "" !== ef && bf.push(`fn ${ef}`), bf.join(" ")
    }

    function Uf(ff) {
      const {
        source: tf,
        invoker: If
      } = Cf(ff);
      return [ff.invokerType, If, tf, ff.sourceFunctionName, ff.sourceCharPosition].join("\n")
    }

    function Jf(ff, tf) {
      const If = tf.startTime + tf.duration;
      return If > ff.joinMs && If <= ff.untilMs && (null === ff.endedAtMs || tf.startTime <= ff.endedAtMs)
    }
    class rf {
      constructor(ff) {
        var tf, If;
        this.deps = ff, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const ff = this.window;
          if (null === ff) return;
          ff.endedAtMs = performance.now();
          const tf = () => {
            this.window === ff && this.close()
          };
          ff.timer = setTimeout(tf, 15e3), this.afterNextFrame(tf)
        }, this.marks = null !== (tf = ff.marks) && void 0 !== tf ? tf : Xf, this.afterNextFrame = null !== (If = ff.afterNextFrame) && void 0 !== If ? If : uf
      }
      onEntry(ff) {
        const tf = ff.startTime + ff.duration,
          If = this.window,
          bf = this.cutWindow,
          ef = this.loggedWindow;
        if (null !== bf && Jf(bf, ff) ? this.addToWindow(bf, ff) : null !== If && Jf(If, ff) ? this.addToWindow(If, ff) : null !== ef && Jf(ef, ff) && ef.lateFrames < 3 && (ef.lateFrames++, this.logLateFrame(ef, ff)), Math.max(ff.blockingDuration, (0, df.t)(ff)) < 1e3) return;
        const Lf = this.marks(Df.d)[0];
        void 0 === Lf || tf <= Lf || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(ff)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(ff) {
        var tf;
        const If = null !== (tf = this.marks(Df.d).at(-1)) && void 0 !== tf ? tf : ff;
        if (If === this.lastOpenedJoinMs) return;
        const bf = this.window;
        this.open(If, ff, !1), null !== bf && (clearTimeout(bf.timer), bf.untilMs = If, this.cutWindow = bf, this.deps.drain(), this.cutWindow = null, this.logWindow(bf, "cut by join"))
      }
      playable(ff) {
        const tf = this.window;
        if (null === tf || null !== tf.firstView || null !== tf.endedAtMs) return;
        const If = this.marks(Df.c).at(-1);
        this.setFirstView(tf, void 0 !== If && If > tf.joinMs ? {
          atMs: If,
          anchor: "mark"
        } : {
          atMs: ff,
          anchor: "playable event"
        }, ff)
      }
      lateStart(ff) {
        const tf = this.marks(Df.d).at(-1);
        if (void 0 === tf || tf === this.lastOpenedJoinMs || ff - tf >= zf) return;
        const If = this.open(tf, ff, !0),
          bf = this.marks(Df.c).at(-1);
        void 0 !== bf && bf > tf && this.setFirstView(If, {
          atMs: bf,
          anchor: "mark"
        }, ff)
      }
      hide() {
        const ff = this.window;
        null === ff || ff.hiddenLogged || (ff.hiddenLogged = !0, this.deps.drain(), this.logWindow(ff, "so far, tab hidden"))
      }
      open(ff, tf, If) {
        this.lastOpenedJoinMs = ff;
        const bf = {
          joinMs: ff,
          lateStart: If,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, ff + zf - tf)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = bf, bf
      }
      setFirstView(ff, tf, If) {
        ff.firstView = tf, clearTimeout(ff.timer);
        const bf = Math.min(tf.atMs + 2e4, ff.joinMs + zf);
        ff.timer = setTimeout(this.timedOut, Math.max(0, bf - If))
      }
      addToWindow(ff, tf) {
        ff.frames++, ff.durationMs += tf.duration, ff.blockingMs += tf.blockingDuration, ff.scriptMs += (0, df.t)(tf);
        for (const If of tf.scripts) {
          const tf = Uf(If),
            bf = ff.keys.get(tf);
          void 0 !== bf ? (bf.ms += If.duration, bf.count++) : ff.keys.size < 64 ? ff.keys.set(tf, {
            ms: If.duration,
            count: 1,
            names: wf(If)
          }) : ff.otherMs += If.duration
        }
      }
      close() {
        this.deps.drain();
        const ff = this.window;
        null !== ff && (this.window = null, clearTimeout(ff.timer), this.logWindow(ff, null), this.loggedWindow = ff)
      }
      logLateFrame(ff, tf) {
        this.deps.log(`join late frame (window from ${Math.round(ff.joinMs)} ms): ${Math.round(tf.duration)} ms at ${Math.round(tf.startTime)} ms, blocking ${Math.round(tf.blockingDuration)}, script ${Math.round((0,df.t)(tf))}`);
        const If = [...tf.scripts].sort(((ff, tf) => tf.duration - ff.duration))[0];
        void 0 !== If && this.deps.log(`join late s1 ${Math.round(If.duration)} ms ${wf(If)}`)
      }
      logWindow(ff, tf) {
        var If;
        const bf = null !== (If = ff.endedAtMs) && void 0 !== If ? If : performance.now(),
          ef = [null === ff.firstView ? "no first view yet" : `first view +${((ff.firstView.atMs-ff.joinMs)/1e3).toFixed(1)} s (${ff.firstView.anchor})`, `window ${((bf-ff.joinMs)/1e3).toFixed(1)} s`, `${ff.frames} frames ${Math.round(ff.durationMs)} ms, blocking ${Math.round(ff.blockingMs)}, script ${Math.round(ff.scriptMs)}`, `keys ${ff.keys.size} (other ${Math.round(ff.otherMs)} ms)`];
        null !== tf && ef.push(tf), this.deps.log(`join loafs${ff.lateStart?" (late start)":""}: ${ef.join(", ")}`);
        [...ff.keys.values()].sort(((ff, tf) => tf.ms - ff.ms)).slice(0, 5).forEach(((ff, tf) => {
          this.deps.log(`join s${tf+1} ${Math.round(ff.ms)} ms x${ff.count} ${ff.names}`)
        }))
      }
      logLongFrame(ff) {
        const tf = ff.startTime + ff.duration,
          If = ff.renderStart > 0 ? tf - ff.renderStart : 0,
          bf = ff.styleAndLayoutStart > 0 ? tf - ff.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(ff.duration)} ms at ${Math.round(ff.startTime)} ms: blocking ${Math.round(ff.blockingDuration)}, script ${Math.round((0,df.t)(ff))}, render ${Math.round(If)}, style/layout ${Math.round(bf)}, ${ff.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...ff.scripts].sort(((ff, tf) => tf.duration - ff.duration)).slice(0, 3).forEach(((ff, tf) => {
          this.deps.log(`loaf s${tf+1} ${Math.round(ff.duration)} ms forced ${Math.round(ff.forcedStyleAndLayoutDuration)} ${wf(ff)}`)
        }))
      }
    }
    var Tf = If(1603);
    class Of {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = ff => {
          var tf;
          const If = ff;
          this.add(If.startTime, If.duration, If.blockingDuration, (0, df.t)(If)), null === (tf = this.listener) || void 0 === tf || tf.call(this, If)
        }, this.onLongTask = ff => {
          this.add(ff.startTime, ff.duration, 0, 0)
        }, this.loafObserver = (0, Tf.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Tf.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(ff) {
        this.listener = ff
      }
      drain() {
        var ff;
        null === (ff = this.loafObserver) || void 0 === ff || ff.takeRecords().forEach(this.onLongFrame)
      }
      add(ff, tf, If, bf) {
        this.entries.set([ff, tf, If, bf], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(ff, tf) {
        if (null === this.kind) return "long tasks n/a";
        let If = 0,
          bf = 0,
          ef = 0,
          Lf = 0;
        for (let Ef = 0; Ef < this.size; Ef++) {
          const nf = 4 * Ef,
            af = this.entries[nf] + this.entries[nf + 1];
          af > ff && af <= tf + 2 && (If++, bf += this.entries[nf + 1], ef += this.entries[nf + 2], Lf += this.entries[nf + 3])
        }
        const nf = "loaf" === this.kind && If > 0 ? ` (blocking ${ef.toFixed(0)}, script ${Lf.toFixed(0)})` : "";
        return `${If} ${this.kind} ${bf.toFixed(0)} ms${nf}`
      }
    }
    var kf = If(37194);
    const Kf = 1e4;

    function lf(ff) {
      return Math.round(ff).toString()
    }

    function Bf(ff, tf) {
      return ff < 0 ? "not yet" : ff < tf ? "before the join" : `+${((ff-tf)/1e3).toFixed(1)} s`
    }
    let Qf = !1,
      Yf = null;

    function Af(ff, tf, If) {
      (0, af.i)("frame", function(ff, tf, If, bf, ef) {
        const Lf = If.textureMs - tf.textureMs,
          nf = If.rasterMs - tf.rasterMs,
          Ef = If.encodeMs - tf.encodeMs,
          af = If.modelMs - tf.modelMs,
          df = If.pageDraws - tf.pageDraws,
          sf = If.modelPageDraws - tf.modelPageDraws;
        return `icons ${ff} (${Bf(ef,bf)}): page ${df+sf} drawn (models ${sf}), ${lf(Lf+nf+Ef+af)} ms main thread (textures ${lf(Lf)}, raster ${lf(nf)}, encode ${lf(Ef)}, models ${lf(af)}), longest piece ${lf(If.maxMs)} ms; worker ${If.workerDraws-tf.workerDraws} drawn, asked ${Bf(If.workerAskedMs,bf)}, started ${Bf(If.workerStartedMs,bf)}`
      }(ff, tf, (0, kf.e)(), If, performance.now()))
    }
    var Sf = If(11330),
      Vf = If(37198);
    const jf = 250,
      Rf = 40,
      Pf = 240,
      yf = "ChatInput";
    let mf = !1;

    function hf(ff) {
      let tf = 0;
      return If => {
        tf >= ff || (tf++, (0, af.i)("frame", `${If}${tf===ff?" (last of these lines)":""}`))
      }
    }

    function vf() {
      if (mf) return;
      mf = !0;
      const ff = hf(Rf),
        tf = hf(Rf),
        If = hf(Pf);
      let bf = 0,
        ef = !1,
        nf = 0,
        Ef = 0,
        af = 0,
        df = 0,
        sf = null;

      function Df() {
        null !== sf && (clearTimeout(sf), sf = null), 0 !== af && (If(`chat keys ${af} in ${(0,Lf.b)(performance.now()-df)} ms from ${(0,Lf.b)(df)} ms`), af = 0, Ef++)
      }

      function zf() {
        let tf = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        bf = performance.now(), ef = !1, nf = 0, Ef = 0, ff(`chat ${tf?"already open":"opened"} at ${(0,Lf.b)(bf)} ms`)
      }(0, Vf.n)((() => {
        (0, Vf.b)() ? zf(): function() {
          Df();
          const ff = performance.now();
          tf(`chat closed (${ef?"sent":"not sent"}) at ${(0,Lf.b)(ff)} ms: open ${(0,Lf.b)(ff-bf)} ms, ${nf} keys in ${Ef} batches`)
        }()
      })), (0, Vf.o)((() => {
        (0, Vf.b)() && (ef = !0)
      })), document.addEventListener("input", (ff => {
        (0, Vf.b)() && ff.target instanceof HTMLElement && ff.target.classList.contains(yf) && (nf++, 0 === af && (df = performance.now(), sf = setTimeout(Df, jf)), af++)
      }), {
        capture: !0,
        passive: !0
      }), (0, Vf.b)() && zf(!0)
    }
    var Nf = If(37203);

    function Gf(ff, tf) {
      return tf < 0 || ff < tf ? ff : ff - tf
    }
    class Zf {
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
        }, this.lastMs = 0, this.hidden = new Nf.d, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(ff) {
        this.source = ff
      }
      start(ff) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = ff
      }
      take(ff) {
        var tf;
        const If = [];
        if (!0 === (null === (tf = this.source) || void 0 === tf ? void 0 : tf.call(this, this.now)) && (bf = this.now, ef = this.before, bf.chunksReceived !== ef.chunksReceived || bf.chunksCancelled !== ef.chunksCancelled || bf.chunksStored !== ef.chunksStored || bf.jobsSent !== ef.jobsSent || bf.jobsDone !== ef.jobsDone || bf.jobsInFlight !== ef.jobsInFlight || bf.workersLive !== ef.workersLive || bf.workersRetired !== ef.workersRetired)) {
          If.push(function(ff, tf) {
            const If = [`chunks +${Gf(ff.chunksReceived,tf.chunksReceived)} got`, `+${Gf(ff.chunksCancelled,tf.chunksCancelled)} cancelled`];
            ff.chunksStored >= 0 && If.push(`${ff.chunksStored} stored`);
            const bf = `jobs +${Gf(ff.jobsSent,tf.jobsSent)} sent, +${Gf(ff.jobsDone,tf.jobsDone)} done, ${ff.jobsInFlight} in flight`;
            return `${If.join(", ")}; ${bf}; workers ${ff.workersLive} live, ${ff.workersRetired} retired`
          }(this.now, this.before));
          const ff = this.before;
          this.before = this.now, this.now = ff
        }
        var bf, ef;
        const Lf = this.hidden.totals(ff),
          nf = Lf.changes - this.hiddenBefore.changes,
          Ef = Lf.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((nf > 0 || Ef > 0) && (If.push((0, Nf.e)({
            changes: nf,
            hiddenMs: Ef
          })), this.hiddenBefore = Lf), 0 === If.length) return null;
        const af = `load ${Math.round((ff-this.lastMs)/1e3)}s: ${If.join("; ")}`;
        return this.lastMs = ff, af
      }
    }
    class xf {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(ff, tf, If) {
        this.count++, "paced" === ff ? this.paced++ : "skipped" === ff && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = tf, this.longestAhead = If)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const ff = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ff} other, longest ${this.longest} in ${(0,Lf.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const Mf = 2e4,
      Wf = 5e3,
      qf = 6e4,
      gf = 250,
      pf = 10,
      Ff = 6e4,
      Hf = 8192;

    function ft(ff) {
      return ff.mainMs = 0, ff.renderMs = 0, ff.ticks = 0, ff.tickMs = 0, ff.rafs = 0, ff.pendingBefore = -1, ff.pendingMax = -1, ff.pendingAfter = -1, ff
    }

    function tt() {
      return ft({})
    }
    class It {
      constructor() {
        this.intervals = new Float64Array(Hf), this.totals = tt(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new xf, this.shown = 0, this.dropped = 0
      }
      reset() {
        ft(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function bt() {
      const ff = Ef.c.get("openEverythingMenuName");
      return [null === ff ? null : nf.r[ff].toLowerCase(), Ef.c.get("openInGameMenuName")].filter((ff => null !== ff)).join("+") || "none"
    }
    class et {
      constructor() {
        this.longTasks = new Of, this.loafScripts = function(ff, tf) {
          const If = new rf({
            openMenus: tf,
            log: ff => {
              (0, af.i)("frame", ff)
            },
            drain: () => {
              ff.drain()
            }
          });
          return "loaf" !== ff.kind || (ff.listen((ff => {
            If.onEntry(ff)
          })), sf.f.subscribe("gameJoined", (() => {
            If.joined(performance.now())
          })), sf.f.subscribe("gamePlayable", (() => {
            If.playable(performance.now())
          })), (0, af.z)((() => {
            If.hide()
          })), If.lateStart(performance.now())), If
        }(this.longTasks, bt), this.summary = new It, this.current = tt(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = pf, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new Zf, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (ff, tf, If, ef, Lf, nf) => {
          this.ahead = ff.headerWord(bf.K.Pacing) & bf.ib.AheadMask, this.frame(tf, If, ef, Lf, ff.headerWord(bf.K.RenderUs) / 1e3, ff.headerWord(bf.K.TicksRun), nf, ff.headerWord(bf.K.RenderPending))
        }, this.wasmPeekPaced = ff => {
          const tf = performance.now();
          this.frame(tf, tf, "paced", ff, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (ff, tf, If) => {
          this.frame(ff, tf, "drawn", If, tf - ff, 0, 0, -1)
        }, this.jsTick = ff => {
          this.current.mainMs += ff, this.current.ticks++, this.current.tickMs += ff
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const ff = performance.now();
          let tf = 0;
          for (const If of this.waiting) {
            if (If.dueMs > ff) {
              this.waiting[tf++] = If;
              continue
            }
            const bf = [`long frame ${(0,Lf.b)(If.intervalMs)} ms ending at ${(0,Lf.b)(If.endMs)} ms: main ${(0,Lf.b)(If.mainMs)} (render ${(0,Lf.b)(If.renderMs)}, ${If.ticks} ticks ${(0,Lf.b)(If.tickMs)}), outside ${(0,Lf.b)(If.intervalMs-If.mainMs)}`, `${If.rafs} rafs`];
            If.pendingBefore >= 0 && bf.push(`pending ${If.pendingBefore} -> ${If.pendingAfter} (max ${If.pendingMax})`), bf.push(this.longTasks.describe(If.endMs - If.intervalMs, If.endMs)), (0, af.i)("frame", bf.join("; "))
          }
          this.waiting.length = tf, tf > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - ff))
        }, this.flush = () => {
          this.flushTimer = null;
          const ff = performance.now(),
            tf = Math.round((ff - this.lastFlushMs) / 1e3);
          this.lastFlushMs = ff, this.scheduleFlush();
          if (this.logSummary(tf) || this.inGameSinceFlush) {
            const tf = this.loadLine.take(ff);
            null !== tf && (0, af.i)("frame", tf)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(ff, tf) {
        var If;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, af.i)("frame", `start: ${ff} client, ${tf}, dpr ${window.devicePixelRatio}, long tasks ${null!==(If=this.longTasks.kind)&&void 0!==If?If:"n/a"}; a summary each ${Mf/1e3} s in game (${Wf/1e3} s for the first ${qf/1e3} s), outliers over ${gf} ms`)
      }
      setLoadCounts(ff) {
        this.loadLine.setSource(ff)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const ff = performance.now() - this.startedMs < qf;
        this.flushTimer = setTimeout(this.flush, ff ? Wf : Mf)
      }
      frame(ff, tf, If, bf, Lf, nf, Ef, af) {
        if (!bf) return this.restart(), void(this.lastPending = af);
        const df = this.current;
        (0, ef.d)(If) ? (this.lastDrawnStartMs >= 0 && (df.pendingAfter = this.lastPending, this.closeInterval(ff - this.lastDrawnStartMs, ff)), this.lastDrawnStartMs = ff, ft(df).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(If, tf - this.lastDrawnStartMs, this.ahead), df.mainMs += tf - ff, df.renderMs += Lf, df.ticks += nf, df.tickMs += Ef, df.pendingMax = Math.max(df.pendingMax, af), this.lastPending = af, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, af)
      }
      closeInterval(ff, tf) {
        const If = this.summary,
          bf = this.current;
        If.frames < Hf && (If.intervals[If.frames] = ff), If.frames++, If.maxMs = Math.max(If.maxMs, ff);
        const ef = If.totals;
        ef.mainMs += bf.mainMs, ef.renderMs += bf.renderMs, ef.ticks += bf.ticks, ef.tickMs += bf.tickMs, ef.rafs += bf.rafs, ff > 50 && If.slow++, ff > gf && this.outlier(ff, tf)
      }
      outlier(ff, tf) {
        const If = Math.floor((tf - this.lastRefillMs) / Ff);
        If > 0 && (this.tokens = Math.min(pf, this.tokens + If), this.lastRefillMs += If * Ff), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: tf,
          intervalMs: ff,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(ff) {
        const tf = this.summary,
          If = tf.totals;
        if (0 === tf.frames) return tf.undrawn.count > 0 && (0, af.i)("frame", `${ff}s: no frames drawn, ${tf.undrawn.describe()}; pending max ${If.pendingMax}`), tf.undrawn.count > 0;
        const bf = tf.intervals.subarray(0, Math.min(tf.frames, Hf)).sort(),
          ef = [`${tf.frames} frames, median ${(0,Lf.b)((0,Lf.c)(bf,.5))} p95 ${(0,Lf.b)((0,Lf.c)(bf,.95))} max ${(0,Lf.b)(tf.maxMs)} ms, ${tf.slow} over 50, ${tf.shown+tf.dropped} over ${gf}`, `${If.rafs} rafs, ${tf.undrawn.describe()}`, `main ${(0,Lf.b)(If.mainMs)} ms (render ${(0,Lf.b)(If.renderMs)}, ${If.ticks} ticks ${(0,Lf.b)(If.tickMs)})`];
        return If.pendingMax >= 0 && ef.push(`pending max ${If.pendingMax}`), this.ahead >= 0 && ef.push(`${this.ahead} frames ahead`), ef.push(`outliers ${tf.shown} logged, ${tf.dropped} dropped`), this.loafScripts.dropped > 0 && ef.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, af.i)("frame", `${ff}s: ${ef.join("; ")}`), !0
      }
    }
    let Lt = null;

    function nt(ff, tf) {
      return Lt ??= new et, Qf || (Qf = !0, sf.f.subscribe("gameJoined", (() => {
        null !== Yf && (clearTimeout(Yf), Yf = null)
      })), sf.f.subscribe("gamePlayable", (() => {
        const ff = (0, kf.h)();
        null !== ff ? (Af("at playable", ff.atJoin, ff.joinedMs), Yf = setTimeout((() => {
          Yf = null, Af(Kf / 1e3 + " s after playable", ff.atJoin, ff.joinedMs)
        }), Kf)) : (0, af.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Sf.m)(), vf(), Lt.start(ff, tf), Lt
    }
  },
  11330: (ff, tf, If) => {
    If.d(tf, {
      d: () => uf,
      h: () => zf,
      k: () => Df,
      m: () => sf
    });
    var bf = If(28),
      ef = If(11335),
      Lf = If(2847);
    const nf = 40;
    let Ef = !1,
      af = 0;

    function df() {
      let ff = 0;
      return tf => {
        ff >= nf || (ff++, (0, Lf.i)("frame", `${tf} at ${(0,ef.b)(performance.now())} ms${ff===nf?" (last of these lines)":""}`))
      }
    }

    function sf() {
      if (af = 0, Ef) return;
      Ef = !0;
      const ff = df();
      bf.f.subscribe("cameraZoomSet", (tf => {
        0 === af && tf > 0 ? ff(`zoom left first person (to ${tf.toFixed(1)})`) : af > 0 && 0 === tf && ff("zoom back to first person"), af = tf
      }));
      const tf = df(),
        If = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [ef, Lf] of Object.entries(If)) bf.f.subscribe(ef, (() => {
        tf(`emote wheel asked for (${Lf})`)
      }))
    }

    function Df(ff, tf, If) {
      (0, Lf.n)("frame") && (0, Lf.i)("frame", `${ff} prewarm ${tf} after ${Math.round(If)} ms, at ${(0,ef.b)(performance.now())} ms`)
    }

    function zf(ff, tf, If) {
      (0, Lf.n)("frame") && (0, Lf.i)("frame", `emote wheel drawn closed (opacity ${If}) ${ff} after ${Math.round(tf)} ms, at ${(0,ef.b)(performance.now())} ms`)
    }

    function uf() {
      (0, Lf.n)("frame") && (0, Lf.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ef.b)(performance.now())} ms`)
    }
  },
  37203: (ff, tf, If) => {
    function bf(ff) {
      return `hidden ${ff.changes} changes, ${Math.round(ff.hiddenMs)} ms`
    }
    If.d(tf, {
      d: () => ef,
      e: () => bf
    });
    class ef {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(ff) {
        this.changes++, document.hidden ? this.hiddenSinceMs = ff : this.hiddenSinceMs >= 0 && (this.hiddenMs += ff - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(ff) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? ff - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  37194: (ff, tf, If) => {
    If.d(tf, {
      e: () => Xf,
      h: () => uf,
      k: () => sf,
      m: () => Df,
      q: () => af,
      u: () => df,
      x: () => Ef
    });
    var bf = If(2847),
      ef = If(28);
    const Lf = {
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

    function nf() {
      return (0, bf.n)("frame")
    }

    function Ef(ff, tf) {
      if (!nf()) return tf();
      const If = performance.now();
      try {
        return tf()
      } finally {
        const tf = performance.now() - If;
        Lf[ff] += tf, Lf.maxMs = Math.max(Lf.maxMs, tf)
      }
    }

    function af(ff) {
      nf() && (ff ? Lf.modelPageDraws++ : Lf.pageDraws++)
    }

    function df() {
      nf() && Lf.workerDraws++
    }

    function sf() {
      nf() && Lf.workerAskedMs < 0 && (Lf.workerAskedMs = performance.now())
    }

    function Df() {
      nf() && Lf.workerStartedMs < 0 && (Lf.workerStartedMs = performance.now())
    }
    let zf = null;

    function uf() {
      return zf
    }

    function Xf() {
      return {
        ...Lf
      }
    }
    ef.f.subscribe("gameJoined", (() => {
      nf() && (Lf.maxMs = 0, zf = {
        atJoin: Xf(),
        joinedMs: performance.now()
      })
    }))
  },
  37188: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      d: () => bf
    });
    const bf = "bloxd-wasm-joined",
      ef = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);