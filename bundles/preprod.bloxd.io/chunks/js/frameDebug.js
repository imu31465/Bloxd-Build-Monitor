export const id = 45;
export const ids = [45];
export const modules = {
  38193: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      e: () => tD,
      i: () => zD,
      l: () => dD,
      o: () => jD,
      r: () => xD
    });
    var kD = FD(2481);
    let sD = !1;
    const UD = [];

    function xD(DD) {
      if (DD !== sD) {
        sD = DD;
        for (const DD of UD) DD()
      }
    }

    function dD(DD) {
      UD.push(DD)
    }

    function uD() {
      return sD
    }
    const pD = [];

    function zD() {
      for (const DD of pD) DD()
    }

    function jD(DD) {
      pD.push(DD)
    }

    function tD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return sD || (0, kD.isTextEntry)(DD)
    }
  },
  12071: (DD, JD, FD) => {
    function kD(DD, JD) {
      return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(JD * DD.length))]
    }

    function sD(DD) {
      return DD.toFixed(1)
    }
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    })
  },
  38175: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      FIRST_SUMMARIES_FOR_MS: () => OD,
      FIRST_SUMMARY_MS: () => lD,
      FrameDebugLog: () => kJ,
      OUTLIER_BURST: () => XD,
      OUTLIER_MS: () => QD,
      OUTLIER_REFILL_MS: () => wD,
      SUMMARY_MS: () => PD,
      startFrameDebug: () => UJ
    });
    var kD = FD(7546),
      sD = FD(7537),
      UD = FD(12071),
      xD = FD(1633),
      dD = FD(7405),
      uD = FD(1334),
      pD = FD(1324),
      zD = FD(1647),
      jD = FD(22),
      tD = FD(38179);
    const eD = 9e4;

    function yD(DD) {
      requestAnimationFrame((() => {
        setTimeout(DD, 0)
      }))
    }

    function hD(DD) {
      return performance.getEntriesByName(DD, "mark").map((DD => DD.startTime))
    }

    function rD(DD) {
      return function(DD) {
        if (DD.length <= 70) return DD;
        const JD = Math.floor(33.5);
        return `${DD.slice(0,JD)}...${DD.slice(DD.length-(67-JD))}`
      }(DD.replace(/^https?:\/\//, ""))
    }

    function GD(DD) {
      return {
        source: (0, zD.p)(DD.sourceURL, 1 / 0),
        invoker: (0, zD.l)(DD.invoker, DD.invokerType, 1 / 0)
      }
    }

    function BD(DD) {
      const {
        source: JD,
        invoker: FD
      } = GD(DD), kD = [DD.invokerType || "-"];
      FD !== JD && kD.push(rD(FD)), kD.push(`src ${""===JD?"-":rD(JD)}`), DD.sourceCharPosition >= 0 && kD.push(`@${DD.sourceCharPosition}`);
      const sD = (0, zD.h)(DD.sourceFunctionName).slice(0, 70);
      return "" !== sD && kD.push(`fn ${sD}`), kD.join(" ")
    }

    function LD(DD) {
      const {
        source: JD,
        invoker: FD
      } = GD(DD);
      return [DD.invokerType, FD, JD, DD.sourceFunctionName, DD.sourceCharPosition].join("\n")
    }

    function SD(DD, JD) {
      const FD = JD.startTime + JD.duration;
      return FD > DD.joinMs && FD <= DD.untilMs && (null === DD.endedAtMs || JD.startTime <= DD.endedAtMs)
    }
    class fD {
      constructor(DD) {
        var JD, FD;
        this.deps = DD, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const DD = this.window;
          if (null === DD) return;
          DD.endedAtMs = performance.now();
          const JD = () => {
            this.window === DD && this.close()
          };
          DD.timer = setTimeout(JD, 15e3), this.afterNextFrame(JD)
        }, this.marks = null !== (JD = DD.marks) && void 0 !== JD ? JD : hD, this.afterNextFrame = null !== (FD = DD.afterNextFrame) && void 0 !== FD ? FD : yD
      }
      onEntry(DD) {
        const JD = DD.startTime + DD.duration,
          FD = this.window,
          kD = this.cutWindow,
          sD = this.loggedWindow;
        if (null !== kD && SD(kD, DD) ? this.addToWindow(kD, DD) : null !== FD && SD(FD, DD) ? this.addToWindow(FD, DD) : null !== sD && SD(sD, DD) && sD.lateFrames < 3 && (sD.lateFrames++, this.logLateFrame(sD, DD)), Math.max(DD.blockingDuration, (0, zD.o)(DD)) < 1e3) return;
        const UD = this.marks(tD.h)[0];
        void 0 === UD || JD <= UD || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(DD)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(DD) {
        var JD;
        const FD = null !== (JD = this.marks(tD.h).at(-1)) && void 0 !== JD ? JD : DD;
        if (FD === this.lastOpenedJoinMs) return;
        const kD = this.window;
        this.open(FD, DD, !1), null !== kD && (clearTimeout(kD.timer), kD.untilMs = FD, this.cutWindow = kD, this.deps.drain(), this.cutWindow = null, this.logWindow(kD, "cut by join"))
      }
      playable(DD) {
        const JD = this.window;
        if (null === JD || null !== JD.firstView || null !== JD.endedAtMs) return;
        const FD = this.marks(tD.d).at(-1);
        this.setFirstView(JD, void 0 !== FD && FD > JD.joinMs ? {
          atMs: FD,
          anchor: "mark"
        } : {
          atMs: DD,
          anchor: "playable event"
        }, DD)
      }
      lateStart(DD) {
        const JD = this.marks(tD.h).at(-1);
        if (void 0 === JD || JD === this.lastOpenedJoinMs || DD - JD >= eD) return;
        const FD = this.open(JD, DD, !0),
          kD = this.marks(tD.d).at(-1);
        void 0 !== kD && kD > JD && this.setFirstView(FD, {
          atMs: kD,
          anchor: "mark"
        }, DD)
      }
      hide() {
        const DD = this.window;
        null === DD || DD.hiddenLogged || (DD.hiddenLogged = !0, this.deps.drain(), this.logWindow(DD, "so far, tab hidden"))
      }
      open(DD, JD, FD) {
        this.lastOpenedJoinMs = DD;
        const kD = {
          joinMs: DD,
          lateStart: FD,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, DD + eD - JD)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = kD, kD
      }
      setFirstView(DD, JD, FD) {
        DD.firstView = JD, clearTimeout(DD.timer);
        const kD = Math.min(JD.atMs + 2e4, DD.joinMs + eD);
        DD.timer = setTimeout(this.timedOut, Math.max(0, kD - FD))
      }
      addToWindow(DD, JD) {
        DD.frames++, DD.durationMs += JD.duration, DD.blockingMs += JD.blockingDuration, DD.scriptMs += (0, zD.o)(JD);
        for (const FD of JD.scripts) {
          const JD = LD(FD),
            kD = DD.keys.get(JD);
          void 0 !== kD ? (kD.ms += FD.duration, kD.count++) : DD.keys.size < 64 ? DD.keys.set(JD, {
            ms: FD.duration,
            count: 1,
            names: BD(FD)
          }) : DD.otherMs += FD.duration
        }
      }
      close() {
        this.deps.drain();
        const DD = this.window;
        null !== DD && (this.window = null, clearTimeout(DD.timer), this.logWindow(DD, null), this.loggedWindow = DD)
      }
      logLateFrame(DD, JD) {
        this.deps.log(`join late frame (window from ${Math.round(DD.joinMs)} ms): ${Math.round(JD.duration)} ms at ${Math.round(JD.startTime)} ms, blocking ${Math.round(JD.blockingDuration)}, script ${Math.round((0,zD.o)(JD))}`);
        const FD = [...JD.scripts].sort(((DD, JD) => JD.duration - DD.duration))[0];
        void 0 !== FD && this.deps.log(`join late s1 ${Math.round(FD.duration)} ms ${BD(FD)}`)
      }
      logWindow(DD, JD) {
        var FD;
        const kD = null !== (FD = DD.endedAtMs) && void 0 !== FD ? FD : performance.now(),
          sD = [null === DD.firstView ? "no first view yet" : `first view +${((DD.firstView.atMs-DD.joinMs)/1e3).toFixed(1)} s (${DD.firstView.anchor})`, `window ${((kD-DD.joinMs)/1e3).toFixed(1)} s`, `${DD.frames} frames ${Math.round(DD.durationMs)} ms, blocking ${Math.round(DD.blockingMs)}, script ${Math.round(DD.scriptMs)}`, `keys ${DD.keys.size} (other ${Math.round(DD.otherMs)} ms)`];
        null !== JD && sD.push(JD), this.deps.log(`join loafs${DD.lateStart?" (late start)":""}: ${sD.join(", ")}`);
        [...DD.keys.values()].sort(((DD, JD) => JD.ms - DD.ms)).slice(0, 5).forEach(((DD, JD) => {
          this.deps.log(`join s${JD+1} ${Math.round(DD.ms)} ms x${DD.count} ${DD.names}`)
        }))
      }
      logLongFrame(DD) {
        const JD = DD.startTime + DD.duration,
          FD = DD.renderStart > 0 ? JD - DD.renderStart : 0,
          kD = DD.styleAndLayoutStart > 0 ? JD - DD.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(DD.duration)} ms at ${Math.round(DD.startTime)} ms: blocking ${Math.round(DD.blockingDuration)}, script ${Math.round((0,zD.o)(DD))}, render ${Math.round(FD)}, style/layout ${Math.round(kD)}, ${DD.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...DD.scripts].sort(((DD, JD) => JD.duration - DD.duration)).slice(0, 3).forEach(((DD, JD) => {
          this.deps.log(`loaf s${JD+1} ${Math.round(DD.duration)} ms forced ${Math.round(DD.forcedStyleAndLayoutDuration)} ${BD(DD)}`)
        }))
      }
    }
    var nD = FD(1654);
    class qD {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = DD => {
          var JD;
          const FD = DD;
          this.add(FD.startTime, FD.duration, FD.blockingDuration, (0, zD.o)(FD)), null === (JD = this.listener) || void 0 === JD || JD.call(this, FD)
        }, this.onLongTask = DD => {
          this.add(DD.startTime, DD.duration, 0, 0)
        }, this.loafObserver = (0, nD.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, nD.e)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(DD) {
        this.listener = DD
      }
      drain() {
        var DD;
        null === (DD = this.loafObserver) || void 0 === DD || DD.takeRecords().forEach(this.onLongFrame)
      }
      add(DD, JD, FD, kD) {
        this.entries.set([DD, JD, FD, kD], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(DD, JD) {
        if (null === this.kind) return "long tasks n/a";
        let FD = 0,
          kD = 0,
          sD = 0,
          UD = 0;
        for (let dD = 0; dD < this.size; dD++) {
          const xD = 4 * dD,
            uD = this.entries[xD] + this.entries[xD + 1];
          uD > DD && uD <= JD + 2 && (FD++, kD += this.entries[xD + 1], sD += this.entries[xD + 2], UD += this.entries[xD + 3])
        }
        const xD = "loaf" === this.kind && FD > 0 ? ` (blocking ${sD.toFixed(0)}, script ${UD.toFixed(0)})` : "";
        return `${FD} ${this.kind} ${kD.toFixed(0)} ms${xD}`
      }
    }
    var ID = FD(38188);
    const cD = 1e4;

    function CD(DD) {
      return Math.round(DD).toString()
    }

    function ZD(DD, JD) {
      return DD < 0 ? "not yet" : DD < JD ? "before the join" : `+${((DD-JD)/1e3).toFixed(1)} s`
    }
    let VD = !1,
      bD = null;

    function TD(DD, JD, FD) {
      (0, xD.h)("frame", function(DD, JD, FD, kD, sD) {
        const UD = FD.textureMs - JD.textureMs,
          xD = FD.rasterMs - JD.rasterMs,
          dD = FD.encodeMs - JD.encodeMs,
          uD = FD.modelMs - JD.modelMs,
          pD = FD.pageDraws - JD.pageDraws,
          zD = FD.modelPageDraws - JD.modelPageDraws;
        return `icons ${DD} (${ZD(sD,kD)}): page ${pD+zD} drawn (models ${zD}), ${CD(UD+xD+dD+uD)} ms main thread (textures ${CD(UD)}, raster ${CD(xD)}, encode ${CD(dD)}, models ${CD(uD)}), longest piece ${CD(FD.maxMs)} ms; worker ${FD.workerDraws-JD.workerDraws} drawn, asked ${ZD(FD.workerAskedMs,kD)}, started ${ZD(FD.workerStartedMs,kD)}`
      }(DD, JD, (0, ID.b)(), FD, performance.now()))
    }
    var iD = FD(12062),
      mD = FD(38193);
    const KD = 250,
      ED = 40,
      YD = 240,
      MD = "ChatInput";
    let ND = !1;

    function aD(DD) {
      let JD = 0;
      return FD => {
        JD >= DD || (JD++, (0, xD.h)("frame", `${FD}${JD===DD?" (last of these lines)":""}`))
      }
    }

    function RD() {
      if (ND) return;
      ND = !0;
      const DD = aD(ED),
        JD = aD(ED),
        FD = aD(YD);
      let kD = 0,
        sD = !1,
        xD = 0,
        dD = 0,
        uD = 0,
        pD = 0,
        zD = null;

      function jD() {
        null !== zD && (clearTimeout(zD), zD = null), 0 !== uD && (FD(`chat keys ${uD} in ${(0,UD.d)(performance.now()-pD)} ms from ${(0,UD.d)(pD)} ms`), uD = 0, dD++)
      }

      function tD() {
        let JD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        kD = performance.now(), sD = !1, xD = 0, dD = 0, DD(`chat ${JD?"already open":"opened"} at ${(0,UD.d)(kD)} ms`)
      }(0, mD.l)((() => {
        (0, mD.c)() ? tD(): function() {
          jD();
          const DD = performance.now();
          JD(`chat closed (${sD?"sent":"not sent"}) at ${(0,UD.d)(DD)} ms: open ${(0,UD.d)(DD-kD)} ms, ${xD} keys in ${dD} batches`)
        }()
      })), (0, mD.o)((() => {
        (0, mD.c)() && (sD = !0)
      })), document.addEventListener("input", (DD => {
        (0, mD.c)() && DD.target instanceof HTMLElement && DD.target.classList.contains(MD) && (xD++, 0 === uD && (pD = performance.now(), zD = setTimeout(jD, KD)), uD++)
      }), {
        capture: !0,
        passive: !0
      }), (0, mD.c)() && tD(!0)
    }
    var HD = FD(38198);

    function oD(DD, JD) {
      return JD < 0 || DD < JD ? DD : DD - JD
    }
    class gD {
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
        }, this.lastMs = 0, this.hidden = new HD.d, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(DD) {
        this.source = DD
      }
      start(DD) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = DD
      }
      take(DD) {
        var JD;
        const FD = [];
        if (!0 === (null === (JD = this.source) || void 0 === JD ? void 0 : JD.call(this, this.now)) && (kD = this.now, sD = this.before, kD.chunksReceived !== sD.chunksReceived || kD.chunksCancelled !== sD.chunksCancelled || kD.chunksStored !== sD.chunksStored || kD.jobsSent !== sD.jobsSent || kD.jobsDone !== sD.jobsDone || kD.jobsInFlight !== sD.jobsInFlight || kD.workersLive !== sD.workersLive || kD.workersRetired !== sD.workersRetired)) {
          FD.push(function(DD, JD) {
            const FD = [`chunks +${oD(DD.chunksReceived,JD.chunksReceived)} got`, `+${oD(DD.chunksCancelled,JD.chunksCancelled)} cancelled`];
            DD.chunksStored >= 0 && FD.push(`${DD.chunksStored} stored`);
            const kD = `jobs +${oD(DD.jobsSent,JD.jobsSent)} sent, +${oD(DD.jobsDone,JD.jobsDone)} done, ${DD.jobsInFlight} in flight`;
            return `${FD.join(", ")}; ${kD}; workers ${DD.workersLive} live, ${DD.workersRetired} retired`
          }(this.now, this.before));
          const DD = this.before;
          this.before = this.now, this.now = DD
        }
        var kD, sD;
        const UD = this.hidden.totals(DD),
          xD = UD.changes - this.hiddenBefore.changes,
          dD = UD.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((xD > 0 || dD > 0) && (FD.push((0, HD.h)({
            changes: xD,
            hiddenMs: dD
          })), this.hiddenBefore = UD), 0 === FD.length) return null;
        const uD = `load ${Math.round((DD-this.lastMs)/1e3)}s: ${FD.join("; ")}`;
        return this.lastMs = DD, uD
      }
    }
    class vD {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(DD, JD, FD) {
        this.count++, "paced" === DD ? this.paced++ : "skipped" === DD && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = JD, this.longestAhead = FD)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const DD = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${DD} other, longest ${this.longest} in ${(0,UD.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const PD = 2e4,
      lD = 5e3,
      OD = 6e4,
      QD = 250,
      XD = 10,
      wD = 6e4,
      WD = 8192;

    function AD(DD) {
      return DD.mainMs = 0, DD.renderMs = 0, DD.ticks = 0, DD.tickMs = 0, DD.rafs = 0, DD.pendingBefore = -1, DD.pendingMax = -1, DD.pendingAfter = -1, DD
    }

    function DJ() {
      return AD({})
    }
    class JJ {
      constructor() {
        this.intervals = new Float64Array(WD), this.totals = DJ(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new vD, this.shown = 0, this.dropped = 0
      }
      reset() {
        AD(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function FJ() {
      var DD, JD;
      const FD = pD.d.stack();
      return [null !== (DD = null === (JD = (0, dD.d)(FD)) || void 0 === JD ? void 0 : JD.toLowerCase()) && void 0 !== DD ? DD : null, (0, uD.v)(FD)].filter((DD => null !== DD)).join("+") || "none"
    }
    class kJ {
      constructor() {
        this.longTasks = new qD, this.loafScripts = function(DD, JD) {
          const FD = new fD({
            openMenus: JD,
            log: DD => {
              (0, xD.h)("frame", DD)
            },
            drain: () => {
              DD.drain()
            }
          });
          return "loaf" !== DD.kind || (DD.listen((DD => {
            FD.onEntry(DD)
          })), jD.h.subscribe("gameJoined", (() => {
            FD.joined(performance.now())
          })), jD.h.subscribe("gamePlayable", (() => {
            FD.playable(performance.now())
          })), (0, xD.v)((() => {
            FD.hide()
          })), FD.lateStart(performance.now())), FD
        }(this.longTasks, FJ), this.summary = new JJ, this.current = DJ(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = XD, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new gD, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (DD, JD, FD, sD, UD, xD) => {
          this.ahead = DD.headerWord(kD.M.Pacing) & kD.hb.AheadMask, this.frame(JD, FD, sD, UD, DD.headerWord(kD.M.RenderUs) / 1e3, DD.headerWord(kD.M.TicksRun), xD, DD.headerWord(kD.M.RenderPending))
        }, this.wasmPeekPaced = DD => {
          const JD = performance.now();
          this.frame(JD, JD, "paced", DD, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (DD, JD, FD) => {
          this.frame(DD, JD, "drawn", FD, JD - DD, 0, 0, -1)
        }, this.jsTick = DD => {
          this.current.mainMs += DD, this.current.ticks++, this.current.tickMs += DD
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const DD = performance.now();
          let JD = 0;
          for (const FD of this.waiting) {
            if (FD.dueMs > DD) {
              this.waiting[JD++] = FD;
              continue
            }
            const kD = [`long frame ${(0,UD.d)(FD.intervalMs)} ms ending at ${(0,UD.d)(FD.endMs)} ms: main ${(0,UD.d)(FD.mainMs)} (render ${(0,UD.d)(FD.renderMs)}, ${FD.ticks} ticks ${(0,UD.d)(FD.tickMs)}), outside ${(0,UD.d)(FD.intervalMs-FD.mainMs)}`, `${FD.rafs} rafs`];
            FD.pendingBefore >= 0 && kD.push(`pending ${FD.pendingBefore} -> ${FD.pendingAfter} (max ${FD.pendingMax})`), kD.push(this.longTasks.describe(FD.endMs - FD.intervalMs, FD.endMs)), (0, xD.h)("frame", kD.join("; "))
          }
          this.waiting.length = JD, JD > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - DD))
        }, this.flush = () => {
          this.flushTimer = null;
          const DD = performance.now(),
            JD = Math.round((DD - this.lastFlushMs) / 1e3);
          this.lastFlushMs = DD, this.scheduleFlush();
          if (this.logSummary(JD) || this.inGameSinceFlush) {
            const JD = this.loadLine.take(DD);
            null !== JD && (0, xD.h)("frame", JD)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(DD, JD) {
        var FD;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, xD.h)("frame", `start: ${DD} client, ${JD}, dpr ${window.devicePixelRatio}, long tasks ${null!==(FD=this.longTasks.kind)&&void 0!==FD?FD:"n/a"}; a summary each ${PD/1e3} s in game (${lD/1e3} s for the first ${OD/1e3} s), outliers over ${QD} ms`)
      }
      setLoadCounts(DD) {
        this.loadLine.setSource(DD)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const DD = performance.now() - this.startedMs < OD;
        this.flushTimer = setTimeout(this.flush, DD ? lD : PD)
      }
      frame(DD, JD, FD, kD, UD, xD, dD, uD) {
        if (!kD) return this.restart(), void(this.lastPending = uD);
        const pD = this.current;
        (0, sD.d)(FD) ? (this.lastDrawnStartMs >= 0 && (pD.pendingAfter = this.lastPending, this.closeInterval(DD - this.lastDrawnStartMs, DD)), this.lastDrawnStartMs = DD, AD(pD).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(FD, JD - this.lastDrawnStartMs, this.ahead), pD.mainMs += JD - DD, pD.renderMs += UD, pD.ticks += xD, pD.tickMs += dD, pD.pendingMax = Math.max(pD.pendingMax, uD), this.lastPending = uD, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, uD)
      }
      closeInterval(DD, JD) {
        const FD = this.summary,
          kD = this.current;
        FD.frames < WD && (FD.intervals[FD.frames] = DD), FD.frames++, FD.maxMs = Math.max(FD.maxMs, DD), (0, iD.s)(DD);
        const sD = FD.totals;
        sD.mainMs += kD.mainMs, sD.renderMs += kD.renderMs, sD.ticks += kD.ticks, sD.tickMs += kD.tickMs, sD.rafs += kD.rafs, DD > 50 && FD.slow++, DD > QD && this.outlier(DD, JD)
      }
      outlier(DD, JD) {
        const FD = Math.floor((JD - this.lastRefillMs) / wD);
        FD > 0 && (this.tokens = Math.min(XD, this.tokens + FD), this.lastRefillMs += FD * wD), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: JD,
          intervalMs: DD,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(DD) {
        const JD = this.summary,
          FD = JD.totals;
        if (0 === JD.frames) return JD.undrawn.count > 0 && (0, xD.h)("frame", `${DD}s: no frames drawn, ${JD.undrawn.describe()}; pending max ${FD.pendingMax}`), JD.undrawn.count > 0;
        const kD = JD.intervals.subarray(0, Math.min(JD.frames, WD)).sort(),
          sD = [`${JD.frames} frames, median ${(0,UD.d)((0,UD.h)(kD,.5))} p95 ${(0,UD.d)((0,UD.h)(kD,.95))} max ${(0,UD.d)(JD.maxMs)} ms, ${JD.slow} over 50, ${JD.shown+JD.dropped} over ${QD}`, `${FD.rafs} rafs, ${JD.undrawn.describe()}`, `main ${(0,UD.d)(FD.mainMs)} ms (render ${(0,UD.d)(FD.renderMs)}, ${FD.ticks} ticks ${(0,UD.d)(FD.tickMs)})`];
        return FD.pendingMax >= 0 && sD.push(`pending max ${FD.pendingMax}`), this.ahead >= 0 && sD.push(`${this.ahead} frames ahead`), sD.push(`outliers ${JD.shown} logged, ${JD.dropped} dropped`), this.loafScripts.dropped > 0 && sD.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, xD.h)("frame", `${DD}s: ${sD.join("; ")}`), !0
      }
    }
    let sJ = null;

    function UJ(DD, JD) {
      return sJ ??= new kJ, (0, iD.G)(JD.split(",", 1)[0]), VD || (VD = !0, jD.h.subscribe("gameJoined", (() => {
        null !== bD && (clearTimeout(bD), bD = null)
      })), jD.h.subscribe("gamePlayable", (() => {
        const DD = (0, ID.c)();
        null !== DD ? (TD("at playable", DD.atJoin, DD.joinedMs), bD = setTimeout((() => {
          bD = null, TD(cD / 1e3 + " s after playable", DD.atJoin, DD.joinedMs)
        }), cD)) : (0, xD.h)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, iD.H)(), RD(), sJ.start(DD, JD), sJ
    }
  },
  12062: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => yD,
      G: () => bD,
      H: () => eD,
      c: () => rD,
      e: () => hD,
      f: () => SD,
      j: () => ED,
      l: () => GD,
      m: () => iD,
      p: () => KD,
      s: () => ID,
      v: () => BD,
      z: () => LD
    });
    var kD = FD(22),
      sD = FD(12067),
      UD = FD(12071),
      xD = FD(1633);
    const dD = 40;
    let uD = !1,
      pD = null,
      zD = null,
      jD = 0;

    function tD() {
      let DD = 0;
      return JD => {
        DD >= dD || (DD++, (0, xD.h)("frame", `${JD} at ${(0,UD.d)(performance.now())} ms${DD===dD?" (last of these lines)":""}`))
      }
    }

    function eD() {
      if (jD = 0, uD) return;
      uD = !0, document.hidden && (pD = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (pD = performance.now(), zD = null) : zD = performance.now()
      }));
      const DD = tD();
      kD.h.subscribe("cameraZoomSet", (JD => {
        0 === jD && JD > 0 ? DD(`zoom left first person (to ${JD.toFixed(1)})`) : jD > 0 && 0 === JD && DD("zoom back to first person"), jD = JD
      }));
      const JD = tD(),
        FD = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [sD, UD] of Object.entries(FD)) kD.h.subscribe(sD, (() => {
        JD(`emote wheel asked for (${UD})`)
      }))
    }

    function yD(DD, JD, FD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `${DD} prewarm ${JD} after ${Math.round(FD)} ms, at ${(0,UD.d)(performance.now())} ms`)
    }

    function hD(DD, JD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `chat effect prewarm scope ${DD}, worn in the room: [${JD.join(", ")}], at ${(0,UD.d)(performance.now())} ms`)
    }

    function rD(DD, JD, FD) {
      if ((0, xD.n)("frame")) {
        const kD = "menu" === FD ? "for the menu's tiles" : "for a player present";
        (0, xD.h)("frame", `chat effect prewarm drew ${DD} ${kD} after ${Math.round(JD)} ms, at ${(0,UD.d)(performance.now())} ms`)
      }
    }

    function GD(DD, JD, FD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `emote wheel drawn closed (opacity ${FD}) ${DD} after ${Math.round(JD)} ms, at ${(0,UD.d)(performance.now())} ms`)
    }

    function BD(DD, JD, FD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `join wait prewarm ${DD} ${JD} after ${Math.round(FD)} ms, at ${(0,UD.d)(performance.now())} ms`)
    }

    function LD(DD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `join wait prewarm off (${DD}), at ${(0,UD.d)(performance.now())} ms`)
    }

    function SD() {
      (0, xD.n)("frame") && (0, xD.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,UD.d)(performance.now())} ms`)
    }
    const fD = 1e3,
      nD = 5e3,
      qD = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function ID(DD) {
      var JD;
      qD.watching && (qD.frames++, qD.longestMs = Math.max(qD.longestMs, DD), null !== (JD = ZD) && void 0 !== JD && JD.tailOver && mD())
    }
    let cD = "unknown",
      CD = null,
      ZD = null,
      VD = 0;

    function bD(DD) {
      cD = DD
    }

    function TD(DD) {
      return DD.join(",")
    }

    function iD(DD, JD) {
      CD = {
        atMs: performance.now(),
        by: DD,
        slots: TD(JD)
      }
    }

    function mD() {
      var DD;
      const JD = ZD;
      if (null === JD) return;
      ZD = null, null !== JD.timer && clearTimeout(JD.timer);
      const {
        longestMs: FD,
        frames: kD
      } = qD;
      qD.watching = !1;
      const sD = performance.now(),
        uD = null !== (DD = JD.closedMs) && void 0 !== DD ? DD : sD,
        pD = `to ${Math.round(sD-uD)} ms after its close ${Math.round(uD-JD.openedMs)} ms in`,
        zD = 0 === kD ? "no drawn frames counted" : `longest frame ${(0,UD.d)(FD)} ms of ${kD}`;
      VD++, (0, xD.h)("frame", `${JD.text}; ${zD} ${pD}${VD===dD?" (last of these lines)":""}`)
    }

    function KD(DD, JD, FD) {
      if (null !== ZD && null === ZD.closedMs) return;
      if (mD(), !(0, xD.n)("frame") || VD >= dD) return;
      const kD = performance.now(),
        uD = (0, sD.c)(),
        jD = [`emote wheel opened (${DD}) at ${(0,UD.d)(kD)} ms`];
      null === CD ? jD.push("never drawn before", null === uD ? "no render loss" : "a render loss before") : jD.push(`last drawn ${Math.round(kD-CD.atMs)} ms before (${CD.by})`, CD.slots === TD(JD) ? "slots same" : "slots changed", null !== uD && uD >= CD.atMs ? "a render loss since" : "no render loss since"), jD.push(FD ? "face drawn afresh" : "face same", function(DD) {
        return null === pD ? "page not hidden since the frame topic started" : null === zD ? `page hidden ${Math.round(DD-pD)} ms before, not shown since` : `page last hidden ${Math.round(DD-pD)} ms before (for ${Math.round(zD-pD)} ms)`
      }(kD), `backend ${cD}`), ZD = {
        openedMs: kD,
        closedMs: null,
        tailOver: !1,
        text: jD.join(", "),
        timer: null
      }, qD.longestMs = 0, qD.frames = 0, qD.watching = !0
    }

    function ED(DD) {
      iD("open", DD);
      const JD = ZD;
      null !== JD && null === JD.closedMs && (JD.closedMs = performance.now(), JD.timer = setTimeout((() => {
        JD.tailOver = !0, JD.timer = setTimeout(mD, nD)
      }), fD))
    }
  },
  7405: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD,
      d: () => pD,
      h: () => eD
    });
    var kD = FD(2484),
      sD = FD(1334);
    const UD = 300,
      xD = 2e3,
      dD = 500,
      uD = 40;

    function pD(DD) {
      const JD = DD.findLast((DD => "dialog" !== DD.kind));
      return void 0 === JD ? null : (0, sD.r)(JD)
    }

    function zD(DD) {
      const JD = (null !== DD && void 0 !== DD ? DD : "").trim().replace(/[\s=,:]+/g, ".").slice(0, uD);
      return "" === JD ? "-" : JD
    }

    function jD(DD) {
      return DD ? "1" : "0"
    }

    function tD(DD) {
      const JD = new Map;
      let FD = 0,
        kD = DD.everythingMenu(),
        sD = DD.inGameMenu(),
        uD = "inventory" === sD && DD.chestOpen(),
        pD = null,
        tD = !1;
      const eD = kD => {
        DD.defer((() => {
          (JD => {
            if (!tD) {
              if (FD === UD) return tD = !0, void DD.log(`menu line cap reached: ${UD} lines logged this page load`);
              FD++, DD.log(JD)
            }
          })(`${kD} ${function(DD,JD){const FD=[...DD].filter((DD=>{let[,FD]=DD;return JD-FD<=xD})).sort(((DD,JD)=>JD[1]-DD[1])).map((DD=>{let[FD,kD]=DD;return`
            $ {
              FD
            }: $ {
              Math.max(0, Math.round(JD - kD))
            }
            `}));return FD.length>0?`
            recent = $ {
              FD.join(",")
            }
            `:"via=programmatic"}(JD,DD.now())} ${(()=>{const JD=DD.page();return`locked=${jD(JD.locked)} hidden=${jD(JD.hidden)} focus=${jD(JD.focused)}`})()}`)
        }))
      };
      return {
        signal: FD => {
          JD.set(FD, DD.now())
        },
        everythingMenuChanged: DD => {
          const JD = kD;
          kD = DD, null === JD && null !== DD ? eD(`menu open name=${zD(DD)}`) : null !== JD && null === DD && eD(`menu close name=${zD(JD)}`)
        },
        inGameMenuChanged: JD => {
          const FD = sD;
          if (sD = JD, "inventory" === JD) return void(uD = DD.chestOpen() || null !== pD && DD.now() - pD <= dD);
          const kD = "inventory" === FD && (uD || DD.chestOpen());
          uD = !1, kD && eD(`chest close to=${zD(JD)} menu=${zD(DD.everythingMenu())} alive=${jD(DD.alive())}`)
        },
        chestToggled: FD => {
          if (!FD) return void JD.set("serverClose", DD.now());
          pD = DD.now();
          eD(`chest open again=${jD("inventory"===sD)}`)
        }
      }
    }

    function eD(DD) {
      return "Escape" === DD.key ? "escape" : (0, kD.g)(DD.target) ? null : "Tab" === DD.key ? "tab" : "key"
    }
  },
  38198: (DD, JD, FD) => {
    function kD(DD) {
      return `hidden ${DD.changes} changes, ${Math.round(DD.hiddenMs)} ms`
    }
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    });
    class sD {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(DD) {
        this.changes++, document.hidden ? this.hiddenSinceMs = DD : this.hiddenSinceMs >= 0 && (this.hiddenMs += DD - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(DD) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? DD - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  38188: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => yD,
      c: () => eD,
      g: () => zD,
      j: () => jD,
      n: () => uD,
      p: () => pD,
      s: () => dD
    });
    var kD = FD(1633),
      sD = FD(22);
    const UD = {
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

    function xD() {
      return (0, kD.n)("frame")
    }

    function dD(DD, JD) {
      if (!xD()) return JD();
      const FD = performance.now();
      try {
        return JD()
      } finally {
        const JD = performance.now() - FD;
        UD[DD] += JD, UD.maxMs = Math.max(UD.maxMs, JD)
      }
    }

    function uD(DD) {
      xD() && (DD ? UD.modelPageDraws++ : UD.pageDraws++)
    }

    function pD() {
      xD() && UD.workerDraws++
    }

    function zD() {
      xD() && UD.workerAskedMs < 0 && (UD.workerAskedMs = performance.now())
    }

    function jD() {
      xD() && UD.workerStartedMs < 0 && (UD.workerStartedMs = performance.now())
    }
    let tD = null;

    function eD() {
      return tD
    }

    function yD() {
      return {
        ...UD
      }
    }
    sD.h.subscribe("gameJoined", (() => {
      xD() && (UD.maxMs = 0, tD = {
        atJoin: yD(),
        joinedMs: performance.now()
      })
    }))
  },
  12067: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      e: () => sD
    });
    let kD = null;

    function sD() {
      kD = performance.now()
    }

    function UD() {
      return kD
    }
  },
  38179: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    });
    const kD = "bloxd-wasm-joined",
      sD = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);