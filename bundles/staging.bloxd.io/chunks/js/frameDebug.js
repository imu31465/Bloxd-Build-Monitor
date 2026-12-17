export const id = 45;
export const ids = [45];
export const modules = {
  38667: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      d: () => gO,
      e: () => QO,
      h: () => uO,
      i: () => LO,
      j: () => IO
    });
    var TO = MO(2341);
    let SO = !1;
    const HO = [];

    function IO(OO) {
      if (OO !== SO) {
        SO = OO;
        for (const OO of HO) OO()
      }
    }

    function uO(OO) {
      HO.push(OO)
    }

    function kO() {
      return SO
    }
    const aO = [];

    function QO() {
      for (const OO of aO) OO()
    }

    function LO(OO) {
      aO.push(OO)
    }

    function gO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return SO || (0, TO.isTextEntry)(OO)
    }
  },
  12702: (OO, DO, MO) => {
    function TO(OO, DO) {
      return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(DO * OO.length))]
    }

    function SO(OO) {
      return OO.toFixed(1)
    }
    MO.d(DO, {
      d: () => SO,
      f: () => TO
    })
  },
  38645: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      FIRST_SUMMARIES_FOR_MS: () => oO,
      FIRST_SUMMARY_MS: () => tO,
      FrameDebugLog: () => TD,
      OUTLIER_BURST: () => VO,
      OUTLIER_MS: () => vO,
      OUTLIER_REFILL_MS: () => bO,
      SUMMARY_MS: () => FO,
      startFrameDebug: () => HD
    });
    var TO = MO(7740),
      SO = MO(7729),
      HO = MO(12702),
      IO = MO(1687),
      uO = MO(7604),
      kO = MO(1372),
      aO = MO(1357),
      QO = MO(1707),
      LO = MO(18),
      gO = MO(38651);
    const zO = 9e4;

    function EO(OO) {
      requestAnimationFrame((() => {
        setTimeout(OO, 0)
      }))
    }

    function PO(OO) {
      return performance.getEntriesByName(OO, "mark").map((OO => OO.startTime))
    }

    function xO(OO) {
      return function(OO) {
        if (OO.length <= 70) return OO;
        const DO = Math.floor(33.5);
        return `${OO.slice(0,DO)}...${OO.slice(OO.length-(67-DO))}`
      }(OO.replace(/^https?:\/\//, ""))
    }

    function XO(OO) {
      return {
        source: (0, QO.z)(OO.sourceURL, 1 / 0),
        invoker: (0, QO.p)(OO.invoker, OO.invokerType, 1 / 0)
      }
    }

    function pO(OO) {
      const {
        source: DO,
        invoker: MO
      } = XO(OO), TO = [OO.invokerType || "-"];
      MO !== DO && TO.push(xO(MO)), TO.push(`src ${""===DO?"-":xO(DO)}`), OO.sourceCharPosition >= 0 && TO.push(`@${OO.sourceCharPosition}`);
      const SO = (0, QO.l)(OO.sourceFunctionName).slice(0, 70);
      return "" !== SO && TO.push(`fn ${SO}`), TO.join(" ")
    }

    function wO(OO) {
      const {
        source: DO,
        invoker: MO
      } = XO(OO);
      return [OO.invokerType, MO, DO, OO.sourceFunctionName, OO.sourceCharPosition].join("\n")
    }

    function CO(OO, DO) {
      const MO = DO.startTime + DO.duration;
      return MO > OO.joinMs && MO <= OO.untilMs && (null === OO.endedAtMs || DO.startTime <= OO.endedAtMs)
    }
    class ZO {
      constructor(OO) {
        var DO, MO;
        this.deps = OO, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const OO = this.window;
          if (null === OO) return;
          OO.endedAtMs = performance.now();
          const DO = () => {
            this.window === OO && this.close()
          };
          OO.timer = setTimeout(DO, 15e3), this.afterNextFrame(DO)
        }, this.marks = null !== (DO = OO.marks) && void 0 !== DO ? DO : PO, this.afterNextFrame = null !== (MO = OO.afterNextFrame) && void 0 !== MO ? MO : EO
      }
      onEntry(OO) {
        const DO = OO.startTime + OO.duration,
          MO = this.window,
          TO = this.cutWindow,
          SO = this.loggedWindow;
        if (null !== TO && CO(TO, OO) ? this.addToWindow(TO, OO) : null !== MO && CO(MO, OO) ? this.addToWindow(MO, OO) : null !== SO && CO(SO, OO) && SO.lateFrames < 3 && (SO.lateFrames++, this.logLateFrame(SO, OO)), Math.max(OO.blockingDuration, (0, QO.w)(OO)) < 1e3) return;
        const HO = this.marks(gO.g)[0];
        void 0 === HO || DO <= HO || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(OO)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(OO) {
        var DO;
        const MO = null !== (DO = this.marks(gO.g).at(-1)) && void 0 !== DO ? DO : OO;
        if (MO === this.lastOpenedJoinMs) return;
        const TO = this.window;
        this.open(MO, OO, !1), null !== TO && (clearTimeout(TO.timer), TO.untilMs = MO, this.cutWindow = TO, this.deps.drain(), this.cutWindow = null, this.logWindow(TO, "cut by join"))
      }
      playable(OO) {
        const DO = this.window;
        if (null === DO || null !== DO.firstView || null !== DO.endedAtMs) return;
        const MO = this.marks(gO.c).at(-1);
        this.setFirstView(DO, void 0 !== MO && MO > DO.joinMs ? {
          atMs: MO,
          anchor: "mark"
        } : {
          atMs: OO,
          anchor: "playable event"
        }, OO)
      }
      lateStart(OO) {
        const DO = this.marks(gO.g).at(-1);
        if (void 0 === DO || DO === this.lastOpenedJoinMs || OO - DO >= zO) return;
        const MO = this.open(DO, OO, !0),
          TO = this.marks(gO.c).at(-1);
        void 0 !== TO && TO > DO && this.setFirstView(MO, {
          atMs: TO,
          anchor: "mark"
        }, OO)
      }
      hide() {
        const OO = this.window;
        null === OO || OO.hiddenLogged || (OO.hiddenLogged = !0, this.deps.drain(), this.logWindow(OO, "so far, tab hidden"))
      }
      open(OO, DO, MO) {
        this.lastOpenedJoinMs = OO;
        const TO = {
          joinMs: OO,
          lateStart: MO,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, OO + zO - DO)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = TO, TO
      }
      setFirstView(OO, DO, MO) {
        OO.firstView = DO, clearTimeout(OO.timer);
        const TO = Math.min(DO.atMs + 2e4, OO.joinMs + zO);
        OO.timer = setTimeout(this.timedOut, Math.max(0, TO - MO))
      }
      addToWindow(OO, DO) {
        OO.frames++, OO.durationMs += DO.duration, OO.blockingMs += DO.blockingDuration, OO.scriptMs += (0, QO.w)(DO);
        for (const MO of DO.scripts) {
          const DO = wO(MO),
            TO = OO.keys.get(DO);
          void 0 !== TO ? (TO.ms += MO.duration, TO.count++) : OO.keys.size < 64 ? OO.keys.set(DO, {
            ms: MO.duration,
            count: 1,
            names: pO(MO)
          }) : OO.otherMs += MO.duration
        }
      }
      close() {
        this.deps.drain();
        const OO = this.window;
        null !== OO && (this.window = null, clearTimeout(OO.timer), this.logWindow(OO, null), this.loggedWindow = OO)
      }
      logLateFrame(OO, DO) {
        this.deps.log(`join late frame (window from ${Math.round(OO.joinMs)} ms): ${Math.round(DO.duration)} ms at ${Math.round(DO.startTime)} ms, blocking ${Math.round(DO.blockingDuration)}, script ${Math.round((0,QO.w)(DO))}`);
        const MO = [...DO.scripts].sort(((OO, DO) => DO.duration - OO.duration))[0];
        void 0 !== MO && this.deps.log(`join late s1 ${Math.round(MO.duration)} ms ${pO(MO)}`)
      }
      logWindow(OO, DO) {
        var MO;
        const TO = null !== (MO = OO.endedAtMs) && void 0 !== MO ? MO : performance.now(),
          SO = [null === OO.firstView ? "no first view yet" : `first view +${((OO.firstView.atMs-OO.joinMs)/1e3).toFixed(1)} s (${OO.firstView.anchor})`, `window ${((TO-OO.joinMs)/1e3).toFixed(1)} s`, `${OO.frames} frames ${Math.round(OO.durationMs)} ms, blocking ${Math.round(OO.blockingMs)}, script ${Math.round(OO.scriptMs)}`, `keys ${OO.keys.size} (other ${Math.round(OO.otherMs)} ms)`];
        null !== DO && SO.push(DO), this.deps.log(`join loafs${OO.lateStart?" (late start)":""}: ${SO.join(", ")}`);
        [...OO.keys.values()].sort(((OO, DO) => DO.ms - OO.ms)).slice(0, 5).forEach(((OO, DO) => {
          this.deps.log(`join s${DO+1} ${Math.round(OO.ms)} ms x${OO.count} ${OO.names}`)
        }))
      }
      logLongFrame(OO) {
        const DO = OO.startTime + OO.duration,
          MO = OO.renderStart > 0 ? DO - OO.renderStart : 0,
          TO = OO.styleAndLayoutStart > 0 ? DO - OO.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(OO.duration)} ms at ${Math.round(OO.startTime)} ms: blocking ${Math.round(OO.blockingDuration)}, script ${Math.round((0,QO.w)(OO))}, render ${Math.round(MO)}, style/layout ${Math.round(TO)}, ${OO.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...OO.scripts].sort(((OO, DO) => DO.duration - OO.duration)).slice(0, 3).forEach(((OO, DO) => {
          this.deps.log(`loaf s${DO+1} ${Math.round(OO.duration)} ms forced ${Math.round(OO.forcedStyleAndLayoutDuration)} ${pO(OO)}`)
        }))
      }
    }
    var KO = MO(1709);
    class UO {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = OO => {
          var DO;
          const MO = OO;
          this.add(MO.startTime, MO.duration, MO.blockingDuration, (0, QO.w)(MO)), null === (DO = this.listener) || void 0 === DO || DO.call(this, MO)
        }, this.onLongTask = OO => {
          this.add(OO.startTime, OO.duration, 0, 0)
        }, this.loafObserver = (0, KO.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, KO.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(OO) {
        this.listener = OO
      }
      drain() {
        var OO;
        null === (OO = this.loafObserver) || void 0 === OO || OO.takeRecords().forEach(this.onLongFrame)
      }
      add(OO, DO, MO, TO) {
        this.entries.set([OO, DO, MO, TO], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(OO, DO) {
        if (null === this.kind) return "long tasks n/a";
        let MO = 0,
          TO = 0,
          SO = 0,
          HO = 0;
        for (let uO = 0; uO < this.size; uO++) {
          const IO = 4 * uO,
            kO = this.entries[IO] + this.entries[IO + 1];
          kO > OO && kO <= DO + 2 && (MO++, TO += this.entries[IO + 1], SO += this.entries[IO + 2], HO += this.entries[IO + 3])
        }
        const IO = "loaf" === this.kind && MO > 0 ? ` (blocking ${SO.toFixed(0)}, script ${HO.toFixed(0)})` : "";
        return `${MO} ${this.kind} ${TO.toFixed(0)} ms${IO}`
      }
    }
    var sO = MO(38658);
    const AO = 1e4;

    function RO(OO) {
      return Math.round(OO).toString()
    }

    function jO(OO, DO) {
      return OO < 0 ? "not yet" : OO < DO ? "before the join" : `+${((OO-DO)/1e3).toFixed(1)} s`
    }
    let eO = !1,
      yO = null;

    function iO(OO, DO, MO) {
      (0, IO.f)("frame", function(OO, DO, MO, TO, SO) {
        const HO = MO.textureMs - DO.textureMs,
          IO = MO.rasterMs - DO.rasterMs,
          uO = MO.encodeMs - DO.encodeMs,
          kO = MO.modelMs - DO.modelMs,
          aO = MO.pageDraws - DO.pageDraws,
          QO = MO.modelPageDraws - DO.modelPageDraws;
        return `icons ${OO} (${jO(SO,TO)}): page ${aO+QO} drawn (models ${QO}), ${RO(HO+IO+uO+kO)} ms main thread (textures ${RO(HO)}, raster ${RO(IO)}, encode ${RO(uO)}, models ${RO(kO)}), longest piece ${RO(MO.maxMs)} ms; worker ${MO.workerDraws-DO.workerDraws} drawn, asked ${jO(MO.workerAskedMs,TO)}, started ${jO(MO.workerStartedMs,TO)}`
      }(OO, DO, (0, sO.b)(), MO, performance.now()))
    }
    var YO = MO(12691),
      WO = MO(38667);
    const fO = 250,
      NO = 40,
      lO = 240,
      dO = "ChatInput";
    let qO = !1;

    function hO(OO) {
      let DO = 0;
      return MO => {
        DO >= OO || (DO++, (0, IO.f)("frame", `${MO}${DO===OO?" (last of these lines)":""}`))
      }
    }

    function rO() {
      if (qO) return;
      qO = !0;
      const OO = hO(NO),
        DO = hO(NO),
        MO = hO(lO);
      let TO = 0,
        SO = !1,
        IO = 0,
        uO = 0,
        kO = 0,
        aO = 0,
        QO = null;

      function LO() {
        null !== QO && (clearTimeout(QO), QO = null), 0 !== kO && (MO(`chat keys ${kO} in ${(0,HO.d)(performance.now()-aO)} ms from ${(0,HO.d)(aO)} ms`), kO = 0, uO++)
      }

      function gO() {
        let DO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        TO = performance.now(), SO = !1, IO = 0, uO = 0, OO(`chat ${DO?"already open":"opened"} at ${(0,HO.d)(TO)} ms`)
      }(0, WO.h)((() => {
        (0, WO.c)() ? gO(): function() {
          LO();
          const OO = performance.now();
          DO(`chat closed (${SO?"sent":"not sent"}) at ${(0,HO.d)(OO)} ms: open ${(0,HO.d)(OO-TO)} ms, ${IO} keys in ${uO} batches`)
        }()
      })), (0, WO.i)((() => {
        (0, WO.c)() && (SO = !0)
      })), document.addEventListener("input", (OO => {
        (0, WO.c)() && OO.target instanceof HTMLElement && OO.target.classList.contains(dO) && (IO++, 0 === kO && (aO = performance.now(), QO = setTimeout(LO, fO)), kO++)
      }), {
        capture: !0,
        passive: !0
      }), (0, WO.c)() && gO(!0)
    }
    var cO = MO(38675);

    function JO(OO, DO) {
      return DO < 0 || OO < DO ? OO : OO - DO
    }
    class BO {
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
        }, this.lastMs = 0, this.hidden = new cO.c, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(OO) {
        this.source = OO
      }
      start(OO) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = OO
      }
      take(OO) {
        var DO;
        const MO = [];
        if (!0 === (null === (DO = this.source) || void 0 === DO ? void 0 : DO.call(this, this.now)) && (TO = this.now, SO = this.before, TO.chunksReceived !== SO.chunksReceived || TO.chunksCancelled !== SO.chunksCancelled || TO.chunksStored !== SO.chunksStored || TO.jobsSent !== SO.jobsSent || TO.jobsDone !== SO.jobsDone || TO.jobsInFlight !== SO.jobsInFlight || TO.workersLive !== SO.workersLive || TO.workersRetired !== SO.workersRetired)) {
          MO.push(function(OO, DO) {
            const MO = [`chunks +${JO(OO.chunksReceived,DO.chunksReceived)} got`, `+${JO(OO.chunksCancelled,DO.chunksCancelled)} cancelled`];
            OO.chunksStored >= 0 && MO.push(`${OO.chunksStored} stored`);
            const TO = `jobs +${JO(OO.jobsSent,DO.jobsSent)} sent, +${JO(OO.jobsDone,DO.jobsDone)} done, ${OO.jobsInFlight} in flight`;
            return `${MO.join(", ")}; ${TO}; workers ${OO.workersLive} live, ${OO.workersRetired} retired`
          }(this.now, this.before));
          const OO = this.before;
          this.before = this.now, this.now = OO
        }
        var TO, SO;
        const HO = this.hidden.totals(OO),
          IO = HO.changes - this.hiddenBefore.changes,
          uO = HO.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((IO > 0 || uO > 0) && (MO.push((0, cO.g)({
            changes: IO,
            hiddenMs: uO
          })), this.hiddenBefore = HO), 0 === MO.length) return null;
        const kO = `load ${Math.round((OO-this.lastMs)/1e3)}s: ${MO.join("; ")}`;
        return this.lastMs = OO, kO
      }
    }
    class mO {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(OO, DO, MO) {
        this.count++, "paced" === OO ? this.paced++ : "skipped" === OO && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = DO, this.longestAhead = MO)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const OO = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${OO} other, longest ${this.longest} in ${(0,HO.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const FO = 2e4,
      tO = 5e3,
      oO = 6e4,
      vO = 250,
      VO = 10,
      bO = 6e4,
      GO = 8192;

    function nO(OO) {
      return OO.mainMs = 0, OO.renderMs = 0, OO.ticks = 0, OO.tickMs = 0, OO.rafs = 0, OO.pendingBefore = -1, OO.pendingMax = -1, OO.pendingAfter = -1, OO
    }

    function OD() {
      return nO({})
    }
    class DD {
      constructor() {
        this.intervals = new Float64Array(GO), this.totals = OD(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new mO, this.shown = 0, this.dropped = 0
      }
      reset() {
        nO(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function MD() {
      var OO, DO;
      const MO = aO.i.stack();
      return [null !== (OO = null === (DO = (0, uO.i)(MO)) || void 0 === DO ? void 0 : DO.toLowerCase()) && void 0 !== OO ? OO : null, (0, kO.p)(MO)].filter((OO => null !== OO)).join("+") || "none"
    }
    class TD {
      constructor() {
        this.longTasks = new UO, this.loafScripts = function(OO, DO) {
          const MO = new ZO({
            openMenus: DO,
            log: OO => {
              (0, IO.f)("frame", OO)
            },
            drain: () => {
              OO.drain()
            }
          });
          return "loaf" !== OO.kind || (OO.listen((OO => {
            MO.onEntry(OO)
          })), LO.k.subscribe("gameJoined", (() => {
            MO.joined(performance.now())
          })), LO.k.subscribe("gamePlayable", (() => {
            MO.playable(performance.now())
          })), (0, IO.s)((() => {
            MO.hide()
          })), MO.lateStart(performance.now())), MO
        }(this.longTasks, MD), this.summary = new DD, this.current = OD(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = VO, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new BO, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (OO, DO, MO, SO, HO, IO) => {
          this.ahead = OO.headerWord(TO.K.Pacing) & TO._.AheadMask, this.frame(DO, MO, SO, HO, OO.headerWord(TO.K.RenderUs) / 1e3, OO.headerWord(TO.K.TicksRun), IO, OO.headerWord(TO.K.RenderPending))
        }, this.wasmPeekPaced = OO => {
          const DO = performance.now();
          this.frame(DO, DO, "paced", OO, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (OO, DO, MO) => {
          this.frame(OO, DO, "drawn", MO, DO - OO, 0, 0, -1)
        }, this.jsTick = OO => {
          this.current.mainMs += OO, this.current.ticks++, this.current.tickMs += OO
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const OO = performance.now();
          let DO = 0;
          for (const MO of this.waiting) {
            if (MO.dueMs > OO) {
              this.waiting[DO++] = MO;
              continue
            }
            const TO = [`long frame ${(0,HO.d)(MO.intervalMs)} ms ending at ${(0,HO.d)(MO.endMs)} ms: main ${(0,HO.d)(MO.mainMs)} (render ${(0,HO.d)(MO.renderMs)}, ${MO.ticks} ticks ${(0,HO.d)(MO.tickMs)}), outside ${(0,HO.d)(MO.intervalMs-MO.mainMs)}`, `${MO.rafs} rafs`];
            MO.pendingBefore >= 0 && TO.push(`pending ${MO.pendingBefore} -> ${MO.pendingAfter} (max ${MO.pendingMax})`), TO.push(this.longTasks.describe(MO.endMs - MO.intervalMs, MO.endMs)), (0, IO.f)("frame", TO.join("; "))
          }
          this.waiting.length = DO, DO > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - OO))
        }, this.flush = () => {
          this.flushTimer = null;
          const OO = performance.now(),
            DO = Math.round((OO - this.lastFlushMs) / 1e3);
          this.lastFlushMs = OO, this.scheduleFlush();
          if (this.logSummary(DO) || this.inGameSinceFlush) {
            const DO = this.loadLine.take(OO);
            null !== DO && (0, IO.f)("frame", DO)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(OO, DO) {
        var MO;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, IO.f)("frame", `start: ${OO} client, ${DO}, dpr ${window.devicePixelRatio}, long tasks ${null!==(MO=this.longTasks.kind)&&void 0!==MO?MO:"n/a"}; a summary each ${FO/1e3} s in game (${tO/1e3} s for the first ${oO/1e3} s), outliers over ${vO} ms`)
      }
      setLoadCounts(OO) {
        this.loadLine.setSource(OO)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const OO = performance.now() - this.startedMs < oO;
        this.flushTimer = setTimeout(this.flush, OO ? tO : FO)
      }
      frame(OO, DO, MO, TO, HO, IO, uO, kO) {
        if (!TO) return this.restart(), void(this.lastPending = kO);
        const aO = this.current;
        (0, SO.d)(MO) ? (this.lastDrawnStartMs >= 0 && (aO.pendingAfter = this.lastPending, this.closeInterval(OO - this.lastDrawnStartMs, OO)), this.lastDrawnStartMs = OO, nO(aO).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(MO, DO - this.lastDrawnStartMs, this.ahead), aO.mainMs += DO - OO, aO.renderMs += HO, aO.ticks += IO, aO.tickMs += uO, aO.pendingMax = Math.max(aO.pendingMax, kO), this.lastPending = kO, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, kO)
      }
      closeInterval(OO, DO) {
        const MO = this.summary,
          TO = this.current;
        MO.frames < GO && (MO.intervals[MO.frames] = OO), MO.frames++, MO.maxMs = Math.max(MO.maxMs, OO), (0, YO.v)(OO);
        const SO = MO.totals;
        SO.mainMs += TO.mainMs, SO.renderMs += TO.renderMs, SO.ticks += TO.ticks, SO.tickMs += TO.tickMs, SO.rafs += TO.rafs, OO > 50 && MO.slow++, OO > vO && this.outlier(OO, DO)
      }
      outlier(OO, DO) {
        const MO = Math.floor((DO - this.lastRefillMs) / bO);
        MO > 0 && (this.tokens = Math.min(VO, this.tokens + MO), this.lastRefillMs += MO * bO), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: DO,
          intervalMs: OO,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(OO) {
        const DO = this.summary,
          MO = DO.totals;
        if (0 === DO.frames) return DO.undrawn.count > 0 && (0, IO.f)("frame", `${OO}s: no frames drawn, ${DO.undrawn.describe()}; pending max ${MO.pendingMax}`), DO.undrawn.count > 0;
        const TO = DO.intervals.subarray(0, Math.min(DO.frames, GO)).sort(),
          SO = [`${DO.frames} frames, median ${(0,HO.d)((0,HO.f)(TO,.5))} p95 ${(0,HO.d)((0,HO.f)(TO,.95))} max ${(0,HO.d)(DO.maxMs)} ms, ${DO.slow} over 50, ${DO.shown+DO.dropped} over ${vO}`, `${MO.rafs} rafs, ${DO.undrawn.describe()}`, `main ${(0,HO.d)(MO.mainMs)} ms (render ${(0,HO.d)(MO.renderMs)}, ${MO.ticks} ticks ${(0,HO.d)(MO.tickMs)})`];
        return MO.pendingMax >= 0 && SO.push(`pending max ${MO.pendingMax}`), this.ahead >= 0 && SO.push(`${this.ahead} frames ahead`), SO.push(`outliers ${DO.shown} logged, ${DO.dropped} dropped`), this.loafScripts.dropped > 0 && SO.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, IO.f)("frame", `${OO}s: ${SO.join("; ")}`), !0
      }
    }
    let SD = null;

    function HD(OO, DO) {
      return SD ??= new TD, (0, YO.F)(DO.split(",", 1)[0]), eO || (eO = !0, LO.k.subscribe("gameJoined", (() => {
        null !== yO && (clearTimeout(yO), yO = null)
      })), LO.k.subscribe("gamePlayable", (() => {
        const OO = (0, sO.f)();
        null !== OO ? (iO("at playable", OO.atJoin, OO.joinedMs), yO = setTimeout((() => {
          yO = null, iO(AO / 1e3 + " s after playable", OO.atJoin, OO.joinedMs)
        }), AO)) : (0, IO.f)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, YO.J)(), rO(), SD.start(OO, DO), SD
    }
  },
  12691: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => wO,
      E: () => EO,
      F: () => yO,
      J: () => zO,
      b: () => xO,
      c: () => PO,
      g: () => CO,
      k: () => NO,
      l: () => XO,
      p: () => YO,
      r: () => fO,
      v: () => sO,
      y: () => pO
    });
    var TO = MO(18),
      SO = MO(12694),
      HO = MO(12702),
      IO = MO(1687);
    const uO = 40;
    let kO = !1,
      aO = null,
      QO = null,
      LO = 0;

    function gO() {
      let OO = 0;
      return DO => {
        OO >= uO || (OO++, (0, IO.f)("frame", `${DO} at ${(0,HO.d)(performance.now())} ms${OO===uO?" (last of these lines)":""}`))
      }
    }

    function zO() {
      if (LO = 0, kO) return;
      kO = !0, document.hidden && (aO = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (aO = performance.now(), QO = null) : QO = performance.now()
      }));
      const OO = gO();
      TO.k.subscribe("cameraZoomSet", (DO => {
        0 === LO && DO > 0 ? OO(`zoom left first person (to ${DO.toFixed(1)})`) : LO > 0 && 0 === DO && OO("zoom back to first person"), LO = DO
      }));
      const DO = gO(),
        MO = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [SO, HO] of Object.entries(MO)) TO.k.subscribe(SO, (() => {
        DO(`emote wheel asked for (${HO})`)
      }))
    }

    function EO(OO, DO, MO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `${OO} prewarm ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
    }

    function PO(OO, DO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `chat effect prewarm scope ${OO}, worn in the room: [${DO.join(", ")}], at ${(0,HO.d)(performance.now())} ms`)
    }

    function xO(OO, DO, MO) {
      if ((0, IO.k)("frame")) {
        const TO = "menu" === MO ? "for the menu's tiles" : "for a player present";
        (0, IO.f)("frame", `chat effect prewarm drew ${OO} ${TO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
      }
    }

    function XO(OO, DO, MO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel drawn closed (opacity ${MO}) ${OO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
    }

    function pO(OO, DO, MO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm ${OO} ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
    }

    function wO(OO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm off (${OO}), at ${(0,HO.d)(performance.now())} ms`)
    }

    function CO() {
      (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,HO.d)(performance.now())} ms`)
    }
    const ZO = 1e3,
      KO = 5e3,
      UO = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function sO(OO) {
      var DO;
      UO.watching && (UO.frames++, UO.longestMs = Math.max(UO.longestMs, OO), null !== (DO = jO) && void 0 !== DO && DO.tailOver && WO())
    }
    let AO = "unknown",
      RO = null,
      jO = null,
      eO = 0;

    function yO(OO) {
      AO = OO
    }

    function iO(OO) {
      return OO.join(",")
    }

    function YO(OO, DO) {
      RO = {
        atMs: performance.now(),
        by: OO,
        slots: iO(DO)
      }
    }

    function WO() {
      var OO;
      const DO = jO;
      if (null === DO) return;
      jO = null, null !== DO.timer && clearTimeout(DO.timer);
      const {
        longestMs: MO,
        frames: TO
      } = UO;
      UO.watching = !1;
      const SO = performance.now(),
        kO = null !== (OO = DO.closedMs) && void 0 !== OO ? OO : SO,
        aO = `to ${Math.round(SO-kO)} ms after its close ${Math.round(kO-DO.openedMs)} ms in`,
        QO = 0 === TO ? "no drawn frames counted" : `longest frame ${(0,HO.d)(MO)} ms of ${TO}`;
      eO++, (0, IO.f)("frame", `${DO.text}; ${QO} ${aO}${eO===uO?" (last of these lines)":""}`)
    }

    function fO(OO, DO, MO) {
      if (null !== jO && null === jO.closedMs) return;
      if (WO(), !(0, IO.k)("frame") || eO >= uO) return;
      const TO = performance.now(),
        kO = (0, SO.c)(),
        LO = [`emote wheel opened (${OO}) at ${(0,HO.d)(TO)} ms`];
      null === RO ? LO.push("never drawn before", null === kO ? "no render loss" : "a render loss before") : LO.push(`last drawn ${Math.round(TO-RO.atMs)} ms before (${RO.by})`, RO.slots === iO(DO) ? "slots same" : "slots changed", null !== kO && kO >= RO.atMs ? "a render loss since" : "no render loss since"), LO.push(MO ? "face drawn afresh" : "face same", function(OO) {
        return null === aO ? "page not hidden since the frame topic started" : null === QO ? `page hidden ${Math.round(OO-aO)} ms before, not shown since` : `page last hidden ${Math.round(OO-aO)} ms before (for ${Math.round(QO-aO)} ms)`
      }(TO), `backend ${AO}`), jO = {
        openedMs: TO,
        closedMs: null,
        tailOver: !1,
        text: LO.join(", "),
        timer: null
      }, UO.longestMs = 0, UO.frames = 0, UO.watching = !0
    }

    function NO(OO) {
      YO("open", OO);
      const DO = jO;
      null !== DO && null === DO.closedMs && (DO.closedMs = performance.now(), DO.timer = setTimeout((() => {
        DO.tailOver = !0, DO.timer = setTimeout(WO, KO)
      }), ZO))
    }
  },
  7604: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO,
      i: () => aO,
      m: () => zO
    });
    var TO = MO(2345),
      SO = MO(1372);
    const HO = 300,
      IO = 2e3,
      uO = 500,
      kO = 40;

    function aO(OO) {
      const DO = OO.findLast((OO => "dialog" !== OO.kind));
      return void 0 === DO ? null : (0, SO.o)(DO)
    }

    function QO(OO) {
      const DO = (null !== OO && void 0 !== OO ? OO : "").trim().replace(/[\s=,:]+/g, ".").slice(0, kO);
      return "" === DO ? "-" : DO
    }

    function LO(OO) {
      return OO ? "1" : "0"
    }

    function gO(OO) {
      const DO = new Map;
      let MO = 0,
        TO = OO.everythingMenu(),
        SO = OO.inGameMenu(),
        kO = "inventory" === SO && OO.chestOpen(),
        aO = null,
        gO = !1;
      const zO = TO => {
        OO.defer((() => {
          (DO => {
            if (!gO) {
              if (MO === HO) return gO = !0, void OO.log(`menu line cap reached: ${HO} lines logged this page load`);
              MO++, OO.log(DO)
            }
          })(`${TO} ${function(OO,DO){const MO=[...OO].filter((OO=>{let[,MO]=OO;return DO-MO<=IO})).sort(((OO,DO)=>DO[1]-OO[1])).map((OO=>{let[MO,TO]=OO;return`
            $ {
              MO
            }: $ {
              Math.max(0, Math.round(DO - TO))
            }
            `}));return MO.length>0?`
            recent = $ {
              MO.join(",")
            }
            `:"via=programmatic"}(DO,OO.now())} ${(()=>{const DO=OO.page();return`locked=${LO(DO.locked)} hidden=${LO(DO.hidden)} focus=${LO(DO.focused)}`})()}`)
        }))
      };
      return {
        signal: MO => {
          DO.set(MO, OO.now())
        },
        everythingMenuChanged: OO => {
          const DO = TO;
          TO = OO, null === DO && null !== OO ? zO(`menu open name=${QO(OO)}`) : null !== DO && null === OO && zO(`menu close name=${QO(DO)}`)
        },
        inGameMenuChanged: DO => {
          const MO = SO;
          if (SO = DO, "inventory" === DO) return void(kO = OO.chestOpen() || null !== aO && OO.now() - aO <= uO);
          const TO = "inventory" === MO && (kO || OO.chestOpen());
          kO = !1, TO && zO(`chest close to=${QO(DO)} menu=${QO(OO.everythingMenu())} alive=${LO(OO.alive())}`)
        },
        chestToggled: MO => {
          if (!MO) return void DO.set("serverClose", OO.now());
          aO = OO.now();
          zO(`chest open again=${LO("inventory"===SO)}`)
        }
      }
    }

    function zO(OO) {
      return "Escape" === OO.key ? "escape" : (0, TO.d)(OO.target) ? null : "Tab" === OO.key ? "tab" : "key"
    }
  },
  38675: (OO, DO, MO) => {
    function TO(OO) {
      return `hidden ${OO.changes} changes, ${Math.round(OO.hiddenMs)} ms`
    }
    MO.d(DO, {
      c: () => SO,
      g: () => TO
    });
    class SO {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(OO) {
        this.changes++, document.hidden ? this.hiddenSinceMs = OO : this.hiddenSinceMs >= 0 && (this.hiddenMs += OO - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(OO) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? OO - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  38658: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => EO,
      f: () => zO,
      h: () => QO,
      i: () => LO,
      m: () => kO,
      o: () => aO,
      p: () => uO
    });
    var TO = MO(1687),
      SO = MO(18);
    const HO = {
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

    function IO() {
      return (0, TO.k)("frame")
    }

    function uO(OO, DO) {
      if (!IO()) return DO();
      const MO = performance.now();
      try {
        return DO()
      } finally {
        const DO = performance.now() - MO;
        HO[OO] += DO, HO.maxMs = Math.max(HO.maxMs, DO)
      }
    }

    function kO(OO) {
      IO() && (OO ? HO.modelPageDraws++ : HO.pageDraws++)
    }

    function aO() {
      IO() && HO.workerDraws++
    }

    function QO() {
      IO() && HO.workerAskedMs < 0 && (HO.workerAskedMs = performance.now())
    }

    function LO() {
      IO() && HO.workerStartedMs < 0 && (HO.workerStartedMs = performance.now())
    }
    let gO = null;

    function zO() {
      return gO
    }

    function EO() {
      return {
        ...HO
      }
    }
    SO.k.subscribe("gameJoined", (() => {
      IO() && (HO.maxMs = 0, gO = {
        atJoin: EO(),
        joinedMs: performance.now()
      })
    }))
  },
  12694: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = null;

    function SO() {
      TO = performance.now()
    }

    function HO() {
      return TO
    }
  },
  38651: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      g: () => TO
    });
    const TO = "bloxd-wasm-joined",
      SO = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);