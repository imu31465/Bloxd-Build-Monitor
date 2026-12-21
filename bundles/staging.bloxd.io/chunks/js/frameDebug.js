export const id = 45;
export const ids = [45];
export const modules = {
  38847: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      d: () => Ck,
      h: () => Uk,
      j: () => Tk,
      n: () => Ak,
      o: () => wk
    });
    var rk = jk(2375);
    let Yk = !1;
    const Qk = [];

    function wk(kk) {
      if (kk !== Yk) {
        Yk = kk;
        for (const kk of Qk) kk()
      }
    }

    function Tk(kk) {
      Qk.push(kk)
    }

    function ck() {
      return Yk
    }
    const yk = [];

    function Uk() {
      for (const kk of yk) kk()
    }

    function Ak(kk) {
      yk.push(kk)
    }

    function Ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Yk || (0, rk.isTextEntry)(kk)
    }
  },
  12726: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(Rk * kk.length))]
    }

    function Yk(kk) {
      return kk.toFixed(1)
    }
    jk.d(Rk, {
      c: () => Yk,
      d: () => rk
    })
  },
  38838: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      FIRST_SUMMARIES_FOR_MS: () => gk,
      FIRST_SUMMARY_MS: () => hk,
      FrameDebugLog: () => YR,
      OUTLIER_BURST: () => Wk,
      OUTLIER_MS: () => ek,
      OUTLIER_REFILL_MS: () => Ok,
      SUMMARY_MS: () => mk,
      startFrameDebug: () => wR
    });
    var rk = jk(7802),
      Yk = jk(7795),
      Qk = jk(12726),
      wk = jk(1720),
      Tk = jk(7669),
      ck = jk(1397),
      yk = jk(1386),
      Uk = jk(1737),
      Ak = jk(29),
      Ck = jk(38841);
    const Ek = 9e4;

    function Gk(kk) {
      requestAnimationFrame((() => {
        setTimeout(kk, 0)
      }))
    }

    function Lk(kk) {
      return performance.getEntriesByName(kk, "mark").map((kk => kk.startTime))
    }

    function Dk(kk) {
      return function(kk) {
        if (kk.length <= 70) return kk;
        const Rk = Math.floor(33.5);
        return `${kk.slice(0,Rk)}...${kk.slice(kk.length-(67-Rk))}`
      }(kk.replace(/^https?:\/\//, ""))
    }

    function bk(kk) {
      return {
        source: (0, Uk.t)(kk.sourceURL, 1 / 0),
        invoker: (0, Uk.m)(kk.invoker, kk.invokerType, 1 / 0)
      }
    }

    function Bk(kk) {
      const {
        source: Rk,
        invoker: jk
      } = bk(kk), rk = [kk.invokerType || "-"];
      jk !== Rk && rk.push(Dk(jk)), rk.push(`src ${""===Rk?"-":Dk(Rk)}`), kk.sourceCharPosition >= 0 && rk.push(`@${kk.sourceCharPosition}`);
      const Yk = (0, Uk.l)(kk.sourceFunctionName).slice(0, 70);
      return "" !== Yk && rk.push(`fn ${Yk}`), rk.join(" ")
    }

    function Ik(kk) {
      const {
        source: Rk,
        invoker: jk
      } = bk(kk);
      return [kk.invokerType, jk, Rk, kk.sourceFunctionName, kk.sourceCharPosition].join("\n")
    }

    function dk(kk, Rk) {
      const jk = Rk.startTime + Rk.duration;
      return jk > kk.joinMs && jk <= kk.untilMs && (null === kk.endedAtMs || Rk.startTime <= kk.endedAtMs)
    }
    class lk {
      constructor(kk) {
        var Rk, jk;
        this.deps = kk, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const kk = this.window;
          if (null === kk) return;
          kk.endedAtMs = performance.now();
          const Rk = () => {
            this.window === kk && this.close()
          };
          kk.timer = setTimeout(Rk, 15e3), this.afterNextFrame(Rk)
        }, this.marks = null !== (Rk = kk.marks) && void 0 !== Rk ? Rk : Lk, this.afterNextFrame = null !== (jk = kk.afterNextFrame) && void 0 !== jk ? jk : Gk
      }
      onEntry(kk) {
        const Rk = kk.startTime + kk.duration,
          jk = this.window,
          rk = this.cutWindow,
          Yk = this.loggedWindow;
        if (null !== rk && dk(rk, kk) ? this.addToWindow(rk, kk) : null !== jk && dk(jk, kk) ? this.addToWindow(jk, kk) : null !== Yk && dk(Yk, kk) && Yk.lateFrames < 3 && (Yk.lateFrames++, this.logLateFrame(Yk, kk)), Math.max(kk.blockingDuration, (0, Uk.s)(kk)) < 1e3) return;
        const Qk = this.marks(Ck.c)[0];
        void 0 === Qk || Rk <= Qk || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(kk)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(kk) {
        var Rk;
        const jk = null !== (Rk = this.marks(Ck.c).at(-1)) && void 0 !== Rk ? Rk : kk;
        if (jk === this.lastOpenedJoinMs) return;
        const rk = this.window;
        this.open(jk, kk, !1), null !== rk && (clearTimeout(rk.timer), rk.untilMs = jk, this.cutWindow = rk, this.deps.drain(), this.cutWindow = null, this.logWindow(rk, "cut by join"))
      }
      playable(kk) {
        const Rk = this.window;
        if (null === Rk || null !== Rk.firstView || null !== Rk.endedAtMs) return;
        const jk = this.marks(Ck.b).at(-1);
        this.setFirstView(Rk, void 0 !== jk && jk > Rk.joinMs ? {
          atMs: jk,
          anchor: "mark"
        } : {
          atMs: kk,
          anchor: "playable event"
        }, kk)
      }
      lateStart(kk) {
        const Rk = this.marks(Ck.c).at(-1);
        if (void 0 === Rk || Rk === this.lastOpenedJoinMs || kk - Rk >= Ek) return;
        const jk = this.open(Rk, kk, !0),
          rk = this.marks(Ck.b).at(-1);
        void 0 !== rk && rk > Rk && this.setFirstView(jk, {
          atMs: rk,
          anchor: "mark"
        }, kk)
      }
      hide() {
        const kk = this.window;
        null === kk || kk.hiddenLogged || (kk.hiddenLogged = !0, this.deps.drain(), this.logWindow(kk, "so far, tab hidden"))
      }
      open(kk, Rk, jk) {
        this.lastOpenedJoinMs = kk;
        const rk = {
          joinMs: kk,
          lateStart: jk,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, kk + Ek - Rk)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = rk, rk
      }
      setFirstView(kk, Rk, jk) {
        kk.firstView = Rk, clearTimeout(kk.timer);
        const rk = Math.min(Rk.atMs + 2e4, kk.joinMs + Ek);
        kk.timer = setTimeout(this.timedOut, Math.max(0, rk - jk))
      }
      addToWindow(kk, Rk) {
        kk.frames++, kk.durationMs += Rk.duration, kk.blockingMs += Rk.blockingDuration, kk.scriptMs += (0, Uk.s)(Rk);
        for (const jk of Rk.scripts) {
          const Rk = Ik(jk),
            rk = kk.keys.get(Rk);
          void 0 !== rk ? (rk.ms += jk.duration, rk.count++) : kk.keys.size < 64 ? kk.keys.set(Rk, {
            ms: jk.duration,
            count: 1,
            names: Bk(jk)
          }) : kk.otherMs += jk.duration
        }
      }
      close() {
        this.deps.drain();
        const kk = this.window;
        null !== kk && (this.window = null, clearTimeout(kk.timer), this.logWindow(kk, null), this.loggedWindow = kk)
      }
      logLateFrame(kk, Rk) {
        this.deps.log(`join late frame (window from ${Math.round(kk.joinMs)} ms): ${Math.round(Rk.duration)} ms at ${Math.round(Rk.startTime)} ms, blocking ${Math.round(Rk.blockingDuration)}, script ${Math.round((0,Uk.s)(Rk))}`);
        const jk = [...Rk.scripts].sort(((kk, Rk) => Rk.duration - kk.duration))[0];
        void 0 !== jk && this.deps.log(`join late s1 ${Math.round(jk.duration)} ms ${Bk(jk)}`)
      }
      logWindow(kk, Rk) {
        var jk;
        const rk = null !== (jk = kk.endedAtMs) && void 0 !== jk ? jk : performance.now(),
          Yk = [null === kk.firstView ? "no first view yet" : `first view +${((kk.firstView.atMs-kk.joinMs)/1e3).toFixed(1)} s (${kk.firstView.anchor})`, `window ${((rk-kk.joinMs)/1e3).toFixed(1)} s`, `${kk.frames} frames ${Math.round(kk.durationMs)} ms, blocking ${Math.round(kk.blockingMs)}, script ${Math.round(kk.scriptMs)}`, `keys ${kk.keys.size} (other ${Math.round(kk.otherMs)} ms)`];
        null !== Rk && Yk.push(Rk), this.deps.log(`join loafs${kk.lateStart?" (late start)":""}: ${Yk.join(", ")}`);
        [...kk.keys.values()].sort(((kk, Rk) => Rk.ms - kk.ms)).slice(0, 5).forEach(((kk, Rk) => {
          this.deps.log(`join s${Rk+1} ${Math.round(kk.ms)} ms x${kk.count} ${kk.names}`)
        }))
      }
      logLongFrame(kk) {
        const Rk = kk.startTime + kk.duration,
          jk = kk.renderStart > 0 ? Rk - kk.renderStart : 0,
          rk = kk.styleAndLayoutStart > 0 ? Rk - kk.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(kk.duration)} ms at ${Math.round(kk.startTime)} ms: blocking ${Math.round(kk.blockingDuration)}, script ${Math.round((0,Uk.s)(kk))}, render ${Math.round(jk)}, style/layout ${Math.round(rk)}, ${kk.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...kk.scripts].sort(((kk, Rk) => Rk.duration - kk.duration)).slice(0, 3).forEach(((kk, Rk) => {
          this.deps.log(`loaf s${Rk+1} ${Math.round(kk.duration)} ms forced ${Math.round(kk.forcedStyleAndLayoutDuration)} ${Bk(kk)}`)
        }))
      }
    }
    var Sk = jk(1739);
    class qk {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = kk => {
          var Rk;
          const jk = kk;
          this.add(jk.startTime, jk.duration, jk.blockingDuration, (0, Uk.s)(jk)), null === (Rk = this.listener) || void 0 === Rk || Rk.call(this, jk)
        }, this.onLongTask = kk => {
          this.add(kk.startTime, kk.duration, 0, 0)
        }, this.loafObserver = (0, Sk.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Sk.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(kk) {
        this.listener = kk
      }
      drain() {
        var kk;
        null === (kk = this.loafObserver) || void 0 === kk || kk.takeRecords().forEach(this.onLongFrame)
      }
      add(kk, Rk, jk, rk) {
        this.entries.set([kk, Rk, jk, rk], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(kk, Rk) {
        if (null === this.kind) return "long tasks n/a";
        let jk = 0,
          rk = 0,
          Yk = 0,
          Qk = 0;
        for (let Tk = 0; Tk < this.size; Tk++) {
          const wk = 4 * Tk,
            ck = this.entries[wk] + this.entries[wk + 1];
          ck > kk && ck <= Rk + 2 && (jk++, rk += this.entries[wk + 1], Yk += this.entries[wk + 2], Qk += this.entries[wk + 3])
        }
        const wk = "loaf" === this.kind && jk > 0 ? ` (blocking ${Yk.toFixed(0)}, script ${Qk.toFixed(0)})` : "";
        return `${jk} ${this.kind} ${rk.toFixed(0)} ms${wk}`
      }
    }
    var nk = jk(38844);
    const Kk = 1e4;

    function ak(kk) {
      return Math.round(kk).toString()
    }

    function pk(kk, Rk) {
      return kk < 0 ? "not yet" : kk < Rk ? "before the join" : `+${((kk-Rk)/1e3).toFixed(1)} s`
    }
    let zk = !1,
      Fk = null;

    function Hk(kk, Rk, jk) {
      (0, wk.k)("frame", function(kk, Rk, jk, rk, Yk) {
        const Qk = jk.textureMs - Rk.textureMs,
          wk = jk.rasterMs - Rk.rasterMs,
          Tk = jk.encodeMs - Rk.encodeMs,
          ck = jk.modelMs - Rk.modelMs,
          yk = jk.pageDraws - Rk.pageDraws,
          Uk = jk.modelPageDraws - Rk.modelPageDraws;
        return `icons ${kk} (${pk(Yk,rk)}): page ${yk+Uk} drawn (models ${Uk}), ${ak(Qk+wk+Tk+ck)} ms main thread (textures ${ak(Qk)}, raster ${ak(wk)}, encode ${ak(Tk)}, models ${ak(ck)}), longest piece ${ak(jk.maxMs)} ms; worker ${jk.workerDraws-Rk.workerDraws} drawn, asked ${pk(jk.workerAskedMs,rk)}, started ${pk(jk.workerStartedMs,rk)}`
      }(kk, Rk, (0, nk.c)(), jk, performance.now()))
    }
    var Zk = jk(12717),
      tk = jk(38847);
    const Xk = 250,
      xk = 40,
      Jk = 240,
      Nk = "ChatInput";
    let vk = !1;

    function fk(kk) {
      let Rk = 0;
      return jk => {
        Rk >= kk || (Rk++, (0, wk.k)("frame", `${jk}${Rk===kk?" (last of these lines)":""}`))
      }
    }

    function ik() {
      if (vk) return;
      vk = !0;
      const kk = fk(xk),
        Rk = fk(xk),
        jk = fk(Jk);
      let rk = 0,
        Yk = !1,
        wk = 0,
        Tk = 0,
        ck = 0,
        yk = 0,
        Uk = null;

      function Ak() {
        null !== Uk && (clearTimeout(Uk), Uk = null), 0 !== ck && (jk(`chat keys ${ck} in ${(0,Qk.c)(performance.now()-yk)} ms from ${(0,Qk.c)(yk)} ms`), ck = 0, Tk++)
      }

      function Ck() {
        let Rk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        rk = performance.now(), Yk = !1, wk = 0, Tk = 0, kk(`chat ${Rk?"already open":"opened"} at ${(0,Qk.c)(rk)} ms`)
      }(0, tk.j)((() => {
        (0, tk.c)() ? Ck(): function() {
          Ak();
          const kk = performance.now();
          Rk(`chat closed (${Yk?"sent":"not sent"}) at ${(0,Qk.c)(kk)} ms: open ${(0,Qk.c)(kk-rk)} ms, ${wk} keys in ${Tk} batches`)
        }()
      })), (0, tk.n)((() => {
        (0, tk.c)() && (Yk = !0)
      })), document.addEventListener("input", (kk => {
        (0, tk.c)() && kk.target instanceof HTMLElement && kk.target.classList.contains(Nk) && (wk++, 0 === ck && (yk = performance.now(), Uk = setTimeout(Ak, Xk)), ck++)
      }), {
        capture: !0,
        passive: !0
      }), (0, tk.c)() && Ck(!0)
    }
    var Vk = jk(38849);

    function sk(kk, Rk) {
      return Rk < 0 || kk < Rk ? kk : kk - Rk
    }
    class uk {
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
        }, this.lastMs = 0, this.hidden = new Vk.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(kk) {
        this.source = kk
      }
      start(kk) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = kk
      }
      take(kk) {
        var Rk;
        const jk = [];
        if (!0 === (null === (Rk = this.source) || void 0 === Rk ? void 0 : Rk.call(this, this.now)) && (rk = this.now, Yk = this.before, rk.chunksReceived !== Yk.chunksReceived || rk.chunksCancelled !== Yk.chunksCancelled || rk.chunksStored !== Yk.chunksStored || rk.jobsSent !== Yk.jobsSent || rk.jobsDone !== Yk.jobsDone || rk.jobsInFlight !== Yk.jobsInFlight || rk.workersLive !== Yk.workersLive || rk.workersRetired !== Yk.workersRetired)) {
          jk.push(function(kk, Rk) {
            const jk = [`chunks +${sk(kk.chunksReceived,Rk.chunksReceived)} got`, `+${sk(kk.chunksCancelled,Rk.chunksCancelled)} cancelled`];
            kk.chunksStored >= 0 && jk.push(`${kk.chunksStored} stored`);
            const rk = `jobs +${sk(kk.jobsSent,Rk.jobsSent)} sent, +${sk(kk.jobsDone,Rk.jobsDone)} done, ${kk.jobsInFlight} in flight`;
            return `${jk.join(", ")}; ${rk}; workers ${kk.workersLive} live, ${kk.workersRetired} retired`
          }(this.now, this.before));
          const kk = this.before;
          this.before = this.now, this.now = kk
        }
        var rk, Yk;
        const Qk = this.hidden.totals(kk),
          wk = Qk.changes - this.hiddenBefore.changes,
          Tk = Qk.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((wk > 0 || Tk > 0) && (jk.push((0, Vk.e)({
            changes: wk,
            hiddenMs: Tk
          })), this.hiddenBefore = Qk), 0 === jk.length) return null;
        const ck = `load ${Math.round((kk-this.lastMs)/1e3)}s: ${jk.join("; ")}`;
        return this.lastMs = kk, ck
      }
    }
    class Pk {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(kk, Rk, jk) {
        this.count++, "paced" === kk ? this.paced++ : "skipped" === kk && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = Rk, this.longestAhead = jk)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const kk = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${kk} other, longest ${this.longest} in ${(0,Qk.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const mk = 2e4,
      hk = 5e3,
      gk = 6e4,
      ek = 250,
      Wk = 10,
      Ok = 6e4,
      Mk = 8192;

    function kR(kk) {
      return kk.mainMs = 0, kk.renderMs = 0, kk.ticks = 0, kk.tickMs = 0, kk.rafs = 0, kk.pendingBefore = -1, kk.pendingMax = -1, kk.pendingAfter = -1, kk
    }

    function RR() {
      return kR({})
    }
    class jR {
      constructor() {
        this.intervals = new Float64Array(Mk), this.totals = RR(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new Pk, this.shown = 0, this.dropped = 0
      }
      reset() {
        kR(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function rR() {
      var kk, Rk;
      const jk = yk.g.stack();
      return [null !== (kk = null === (Rk = (0, Tk.i)(jk)) || void 0 === Rk ? void 0 : Rk.toLowerCase()) && void 0 !== kk ? kk : null, (0, ck.o)(jk)].filter((kk => null !== kk)).join("+") || "none"
    }
    class YR {
      constructor() {
        this.longTasks = new qk, this.loafScripts = function(kk, Rk) {
          const jk = new lk({
            openMenus: Rk,
            log: kk => {
              (0, wk.k)("frame", kk)
            },
            drain: () => {
              kk.drain()
            }
          });
          return "loaf" !== kk.kind || (kk.listen((kk => {
            jk.onEntry(kk)
          })), Ak.l.subscribe("gameJoined", (() => {
            jk.joined(performance.now())
          })), Ak.l.subscribe("gamePlayable", (() => {
            jk.playable(performance.now())
          })), (0, wk.C)((() => {
            jk.hide()
          })), jk.lateStart(performance.now())), jk
        }(this.longTasks, rR), this.summary = new jR, this.current = RR(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = Wk, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new uk, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (kk, Rk, jk, Yk, Qk, wk) => {
          this.ahead = kk.headerWord(rk.K.Pacing) & rk.eb.AheadMask, this.frame(Rk, jk, Yk, Qk, kk.headerWord(rk.K.RenderUs) / 1e3, kk.headerWord(rk.K.TicksRun), wk, kk.headerWord(rk.K.RenderPending))
        }, this.wasmPeekPaced = kk => {
          const Rk = performance.now();
          this.frame(Rk, Rk, "paced", kk, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (kk, Rk, jk) => {
          this.frame(kk, Rk, "drawn", jk, Rk - kk, 0, 0, -1)
        }, this.jsTick = kk => {
          this.current.mainMs += kk, this.current.ticks++, this.current.tickMs += kk
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const kk = performance.now();
          let Rk = 0;
          for (const jk of this.waiting) {
            if (jk.dueMs > kk) {
              this.waiting[Rk++] = jk;
              continue
            }
            const rk = [`long frame ${(0,Qk.c)(jk.intervalMs)} ms ending at ${(0,Qk.c)(jk.endMs)} ms: main ${(0,Qk.c)(jk.mainMs)} (render ${(0,Qk.c)(jk.renderMs)}, ${jk.ticks} ticks ${(0,Qk.c)(jk.tickMs)}), outside ${(0,Qk.c)(jk.intervalMs-jk.mainMs)}`, `${jk.rafs} rafs`];
            jk.pendingBefore >= 0 && rk.push(`pending ${jk.pendingBefore} -> ${jk.pendingAfter} (max ${jk.pendingMax})`), rk.push(this.longTasks.describe(jk.endMs - jk.intervalMs, jk.endMs)), (0, wk.k)("frame", rk.join("; "))
          }
          this.waiting.length = Rk, Rk > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - kk))
        }, this.flush = () => {
          this.flushTimer = null;
          const kk = performance.now(),
            Rk = Math.round((kk - this.lastFlushMs) / 1e3);
          this.lastFlushMs = kk, this.scheduleFlush();
          if (this.logSummary(Rk) || this.inGameSinceFlush) {
            const Rk = this.loadLine.take(kk);
            null !== Rk && (0, wk.k)("frame", Rk)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(kk, Rk) {
        var jk;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, wk.k)("frame", `start: ${kk} client, ${Rk}, dpr ${window.devicePixelRatio}, long tasks ${null!==(jk=this.longTasks.kind)&&void 0!==jk?jk:"n/a"}; a summary each ${mk/1e3} s in game (${hk/1e3} s for the first ${gk/1e3} s), outliers over ${ek} ms`)
      }
      setLoadCounts(kk) {
        this.loadLine.setSource(kk)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const kk = performance.now() - this.startedMs < gk;
        this.flushTimer = setTimeout(this.flush, kk ? hk : mk)
      }
      frame(kk, Rk, jk, rk, Qk, wk, Tk, ck) {
        if (!rk) return this.restart(), void(this.lastPending = ck);
        const yk = this.current;
        (0, Yk.b)(jk) ? (this.lastDrawnStartMs >= 0 && (yk.pendingAfter = this.lastPending, this.closeInterval(kk - this.lastDrawnStartMs, kk)), this.lastDrawnStartMs = kk, kR(yk).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(jk, Rk - this.lastDrawnStartMs, this.ahead), yk.mainMs += Rk - kk, yk.renderMs += Qk, yk.ticks += wk, yk.tickMs += Tk, yk.pendingMax = Math.max(yk.pendingMax, ck), this.lastPending = ck, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, ck)
      }
      closeInterval(kk, Rk) {
        const jk = this.summary,
          rk = this.current;
        jk.frames < Mk && (jk.intervals[jk.frames] = kk), jk.frames++, jk.maxMs = Math.max(jk.maxMs, kk), (0, Zk.u)(kk);
        const Yk = jk.totals;
        Yk.mainMs += rk.mainMs, Yk.renderMs += rk.renderMs, Yk.ticks += rk.ticks, Yk.tickMs += rk.tickMs, Yk.rafs += rk.rafs, kk > 50 && jk.slow++, kk > ek && this.outlier(kk, Rk)
      }
      outlier(kk, Rk) {
        const jk = Math.floor((Rk - this.lastRefillMs) / Ok);
        jk > 0 && (this.tokens = Math.min(Wk, this.tokens + jk), this.lastRefillMs += jk * Ok), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: Rk,
          intervalMs: kk,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(kk) {
        const Rk = this.summary,
          jk = Rk.totals;
        if (0 === Rk.frames) return Rk.undrawn.count > 0 && (0, wk.k)("frame", `${kk}s: no frames drawn, ${Rk.undrawn.describe()}; pending max ${jk.pendingMax}`), Rk.undrawn.count > 0;
        const rk = Rk.intervals.subarray(0, Math.min(Rk.frames, Mk)).sort(),
          Yk = [`${Rk.frames} frames, median ${(0,Qk.c)((0,Qk.d)(rk,.5))} p95 ${(0,Qk.c)((0,Qk.d)(rk,.95))} max ${(0,Qk.c)(Rk.maxMs)} ms, ${Rk.slow} over 50, ${Rk.shown+Rk.dropped} over ${ek}`, `${jk.rafs} rafs, ${Rk.undrawn.describe()}`, `main ${(0,Qk.c)(jk.mainMs)} ms (render ${(0,Qk.c)(jk.renderMs)}, ${jk.ticks} ticks ${(0,Qk.c)(jk.tickMs)})`];
        return jk.pendingMax >= 0 && Yk.push(`pending max ${jk.pendingMax}`), this.ahead >= 0 && Yk.push(`${this.ahead} frames ahead`), Yk.push(`outliers ${Rk.shown} logged, ${Rk.dropped} dropped`), this.loafScripts.dropped > 0 && Yk.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, wk.k)("frame", `${kk}s: ${Yk.join("; ")}`), !0
      }
    }
    let QR = null;

    function wR(kk, Rk) {
      return QR ??= new YR, (0, Zk.E)(Rk.split(",", 1)[0]), zk || (zk = !0, Ak.l.subscribe("gameJoined", (() => {
        null !== Fk && (clearTimeout(Fk), Fk = null)
      })), Ak.l.subscribe("gamePlayable", (() => {
        const kk = (0, nk.g)();
        null !== kk ? (Hk("at playable", kk.atJoin, kk.joinedMs), Fk = setTimeout((() => {
          Fk = null, Hk(Kk / 1e3 + " s after playable", kk.atJoin, kk.joinedMs)
        }), Kk)) : (0, wk.k)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, Zk.I)(), ik(), QR.start(kk, Rk), QR
    }
  },
  12717: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => Ik,
      D: () => Gk,
      E: () => Fk,
      I: () => Ek,
      e: () => Dk,
      h: () => Lk,
      i: () => dk,
      k: () => xk,
      o: () => bk,
      p: () => Zk,
      t: () => Xk,
      u: () => nk,
      w: () => Bk
    });
    var rk = jk(29),
      Yk = jk(12719),
      Qk = jk(12726),
      wk = jk(1720);
    const Tk = 40;
    let ck = !1,
      yk = null,
      Uk = null,
      Ak = 0;

    function Ck() {
      let kk = 0;
      return Rk => {
        kk >= Tk || (kk++, (0, wk.k)("frame", `${Rk} at ${(0,Qk.c)(performance.now())} ms${kk===Tk?" (last of these lines)":""}`))
      }
    }

    function Ek() {
      if (Ak = 0, ck) return;
      ck = !0, document.hidden && (yk = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (yk = performance.now(), Uk = null) : Uk = performance.now()
      }));
      const kk = Ck();
      rk.l.subscribe("cameraZoomSet", (Rk => {
        0 === Ak && Rk > 0 ? kk(`zoom left first person (to ${Rk.toFixed(1)})`) : Ak > 0 && 0 === Rk && kk("zoom back to first person"), Ak = Rk
      }));
      const Rk = Ck(),
        jk = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Yk, Qk] of Object.entries(jk)) rk.l.subscribe(Yk, (() => {
        Rk(`emote wheel asked for (${Qk})`)
      }))
    }

    function Gk(kk, Rk, jk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `${kk} prewarm ${Rk} after ${Math.round(jk)} ms, at ${(0,Qk.c)(performance.now())} ms`)
    }

    function Lk(kk, Rk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `chat effect prewarm scope ${kk}, worn in the room: [${Rk.join(", ")}], at ${(0,Qk.c)(performance.now())} ms`)
    }

    function Dk(kk, Rk, jk) {
      if ((0, wk.s)("frame")) {
        const rk = "menu" === jk ? "for the menu's tiles" : "for a player present";
        (0, wk.k)("frame", `chat effect prewarm drew ${kk} ${rk} after ${Math.round(Rk)} ms, at ${(0,Qk.c)(performance.now())} ms`)
      }
    }

    function bk(kk, Rk, jk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `emote wheel drawn closed (opacity ${jk}) ${kk} after ${Math.round(Rk)} ms, at ${(0,Qk.c)(performance.now())} ms`)
    }

    function Bk(kk, Rk, jk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `join wait prewarm ${kk} ${Rk} after ${Math.round(jk)} ms, at ${(0,Qk.c)(performance.now())} ms`)
    }

    function Ik(kk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `join wait prewarm off (${kk}), at ${(0,Qk.c)(performance.now())} ms`)
    }

    function dk() {
      (0, wk.s)("frame") && (0, wk.k)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Qk.c)(performance.now())} ms`)
    }
    const lk = 1e3,
      Sk = 5e3,
      qk = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function nk(kk) {
      var Rk;
      qk.watching && (qk.frames++, qk.longestMs = Math.max(qk.longestMs, kk), null !== (Rk = pk) && void 0 !== Rk && Rk.tailOver && tk())
    }
    let Kk = "unknown",
      ak = null,
      pk = null,
      zk = 0;

    function Fk(kk) {
      Kk = kk
    }

    function Hk(kk) {
      return kk.join(",")
    }

    function Zk(kk, Rk) {
      ak = {
        atMs: performance.now(),
        by: kk,
        slots: Hk(Rk)
      }
    }

    function tk() {
      var kk;
      const Rk = pk;
      if (null === Rk) return;
      pk = null, null !== Rk.timer && clearTimeout(Rk.timer);
      const {
        longestMs: jk,
        frames: rk
      } = qk;
      qk.watching = !1;
      const Yk = performance.now(),
        ck = null !== (kk = Rk.closedMs) && void 0 !== kk ? kk : Yk,
        yk = `to ${Math.round(Yk-ck)} ms after its close ${Math.round(ck-Rk.openedMs)} ms in`,
        Uk = 0 === rk ? "no drawn frames counted" : `longest frame ${(0,Qk.c)(jk)} ms of ${rk}`;
      zk++, (0, wk.k)("frame", `${Rk.text}; ${Uk} ${yk}${zk===Tk?" (last of these lines)":""}`)
    }

    function Xk(kk, Rk, jk) {
      if (null !== pk && null === pk.closedMs) return;
      if (tk(), !(0, wk.s)("frame") || zk >= Tk) return;
      const rk = performance.now(),
        ck = (0, Yk.b)(),
        Ak = [`emote wheel opened (${kk}) at ${(0,Qk.c)(rk)} ms`];
      null === ak ? Ak.push("never drawn before", null === ck ? "no render loss" : "a render loss before") : Ak.push(`last drawn ${Math.round(rk-ak.atMs)} ms before (${ak.by})`, ak.slots === Hk(Rk) ? "slots same" : "slots changed", null !== ck && ck >= ak.atMs ? "a render loss since" : "no render loss since"), Ak.push(jk ? "face drawn afresh" : "face same", function(kk) {
        return null === yk ? "page not hidden since the frame topic started" : null === Uk ? `page hidden ${Math.round(kk-yk)} ms before, not shown since` : `page last hidden ${Math.round(kk-yk)} ms before (for ${Math.round(Uk-yk)} ms)`
      }(rk), `backend ${Kk}`), pk = {
        openedMs: rk,
        closedMs: null,
        tailOver: !1,
        text: Ak.join(", "),
        timer: null
      }, qk.longestMs = 0, qk.frames = 0, qk.watching = !0
    }

    function xk(kk) {
      Zk("open", kk);
      const Rk = pk;
      null !== Rk && null === Rk.closedMs && (Rk.closedMs = performance.now(), Rk.timer = setTimeout((() => {
        Rk.tailOver = !0, Rk.timer = setTimeout(tk, Sk)
      }), lk))
    }
  },
  7669: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ck,
      i: () => yk,
      j: () => Ek
    });
    var rk = jk(2378),
      Yk = jk(1397);
    const Qk = 300,
      wk = 2e3,
      Tk = 500,
      ck = 40;

    function yk(kk) {
      const Rk = kk.findLast((kk => "dialog" !== kk.kind));
      return void 0 === Rk ? null : (0, Yk.n)(Rk)
    }

    function Uk(kk) {
      const Rk = (null !== kk && void 0 !== kk ? kk : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ck);
      return "" === Rk ? "-" : Rk
    }

    function Ak(kk) {
      return kk ? "1" : "0"
    }

    function Ck(kk) {
      const Rk = new Map;
      let jk = 0,
        rk = kk.everythingMenu(),
        Yk = kk.inGameMenu(),
        ck = "inventory" === Yk && kk.chestOpen(),
        yk = null,
        Ck = !1;
      const Ek = rk => {
        kk.defer((() => {
          (Rk => {
            if (!Ck) {
              if (jk === Qk) return Ck = !0, void kk.log(`menu line cap reached: ${Qk} lines logged this page load`);
              jk++, kk.log(Rk)
            }
          })(`${rk} ${function(kk,Rk){const jk=[...kk].filter((kk=>{let[,jk]=kk;return Rk-jk<=wk})).sort(((kk,Rk)=>Rk[1]-kk[1])).map((kk=>{let[jk,rk]=kk;return`
            $ {
              jk
            }: $ {
              Math.max(0, Math.round(Rk - rk))
            }
            `}));return jk.length>0?`
            recent = $ {
              jk.join(",")
            }
            `:"via=programmatic"}(Rk,kk.now())} ${(()=>{const Rk=kk.page();return`locked=${Ak(Rk.locked)} hidden=${Ak(Rk.hidden)} focus=${Ak(Rk.focused)}`})()}`)
        }))
      };
      return {
        signal: jk => {
          Rk.set(jk, kk.now())
        },
        everythingMenuChanged: kk => {
          const Rk = rk;
          rk = kk, null === Rk && null !== kk ? Ek(`menu open name=${Uk(kk)}`) : null !== Rk && null === kk && Ek(`menu close name=${Uk(Rk)}`)
        },
        inGameMenuChanged: Rk => {
          const jk = Yk;
          if (Yk = Rk, "inventory" === Rk) return void(ck = kk.chestOpen() || null !== yk && kk.now() - yk <= Tk);
          const rk = "inventory" === jk && (ck || kk.chestOpen());
          ck = !1, rk && Ek(`chest close to=${Uk(Rk)} menu=${Uk(kk.everythingMenu())} alive=${Ak(kk.alive())}`)
        },
        chestToggled: jk => {
          if (!jk) return void Rk.set("serverClose", kk.now());
          yk = kk.now();
          Ek(`chest open again=${Ak("inventory"===Yk)}`)
        }
      }
    }

    function Ek(kk) {
      return "Escape" === kk.key ? "escape" : (0, rk.f)(kk.target) ? null : "Tab" === kk.key ? "tab" : "key"
    }
  },
  38849: (kk, Rk, jk) => {
    function rk(kk) {
      return `hidden ${kk.changes} changes, ${Math.round(kk.hiddenMs)} ms`
    }
    jk.d(Rk, {
      b: () => Yk,
      e: () => rk
    });
    class Yk {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(kk) {
        this.changes++, document.hidden ? this.hiddenSinceMs = kk : this.hiddenSinceMs >= 0 && (this.hiddenMs += kk - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(kk) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? kk - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  38844: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Gk,
      g: () => Ek,
      k: () => Uk,
      l: () => Ak,
      m: () => ck,
      n: () => yk,
      p: () => Tk
    });
    var rk = jk(1720),
      Yk = jk(29);
    const Qk = {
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

    function wk() {
      return (0, rk.s)("frame")
    }

    function Tk(kk, Rk) {
      if (!wk()) return Rk();
      const jk = performance.now();
      try {
        return Rk()
      } finally {
        const Rk = performance.now() - jk;
        Qk[kk] += Rk, Qk.maxMs = Math.max(Qk.maxMs, Rk)
      }
    }

    function ck(kk) {
      wk() && (kk ? Qk.modelPageDraws++ : Qk.pageDraws++)
    }

    function yk() {
      wk() && Qk.workerDraws++
    }

    function Uk() {
      wk() && Qk.workerAskedMs < 0 && (Qk.workerAskedMs = performance.now())
    }

    function Ak() {
      wk() && Qk.workerStartedMs < 0 && (Qk.workerStartedMs = performance.now())
    }
    let Ck = null;

    function Ek() {
      return Ck
    }

    function Gk() {
      return {
        ...Qk
      }
    }
    Yk.l.subscribe("gameJoined", (() => {
      wk() && (Qk.maxMs = 0, Ck = {
        atJoin: Gk(),
        joinedMs: performance.now()
      })
    }))
  },
  12719: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => Yk
    });
    let rk = null;

    function Yk() {
      rk = performance.now()
    }

    function Qk() {
      return rk
    }
  },
  38841: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      c: () => rk
    });
    const rk = "bloxd-wasm-joined",
      Yk = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);