export const id = 45;
export const ids = [45];
export const modules = {
  37654: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      h: () => VO,
      i: () => QO,
      m: () => dO,
      p: () => hO,
      s: () => nO
    });
    var kO = EO(2158);
    let LO = !1;
    const zO = [];

    function nO(OO) {
      if (OO !== LO) {
        LO = OO;
        for (const OO of zO) OO()
      }
    }

    function dO(OO) {
      zO.push(OO)
    }

    function BO() {
      return LO
    }
    const HO = [];

    function QO() {
      for (const OO of HO) OO()
    }

    function hO(OO) {
      HO.push(OO)
    }

    function VO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return LO || (0, kO.isTextEntry)(OO)
    }
  },
  11727: (OO, yO, EO) => {
    function kO(OO, yO) {
      return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(yO * OO.length))]
    }

    function LO(OO) {
      return OO.toFixed(1)
    }
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    })
  },
  37640: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      FIRST_SUMMARIES_FOR_MS: () => rO,
      FIRST_SUMMARY_MS: () => PO,
      FrameDebugLog: () => ky,
      OUTLIER_BURST: () => AO,
      OUTLIER_MS: () => WO,
      OUTLIER_REFILL_MS: () => eO,
      SUMMARY_MS: () => CO,
      startFrameDebug: () => zy
    });
    var kO = EO(7271),
      LO = EO(7262),
      zO = EO(11727),
      nO = EO(1527),
      dO = EO(7132),
      BO = EO(1245),
      HO = EO(1235),
      QO = EO(1541),
      hO = EO(24),
      VO = EO(37645);
    const tO = 9e4;

    function gO(OO) {
      requestAnimationFrame((() => {
        setTimeout(OO, 0)
      }))
    }

    function wO(OO) {
      return performance.getEntriesByName(OO, "mark").map((OO => OO.startTime))
    }

    function bO(OO) {
      return function(OO) {
        if (OO.length <= 70) return OO;
        const yO = Math.floor(33.5);
        return `${OO.slice(0,yO)}...${OO.slice(OO.length-(67-yO))}`
      }(OO.replace(/^https?:\/\//, ""))
    }

    function DO(OO) {
      return {
        source: (0, QO.u)(OO.sourceURL, 1 / 0),
        invoker: (0, QO.i)(OO.invoker, OO.invokerType, 1 / 0)
      }
    }

    function UO(OO) {
      const {
        source: yO,
        invoker: EO
      } = DO(OO), kO = [OO.invokerType || "-"];
      EO !== yO && kO.push(bO(EO)), kO.push(`src ${""===yO?"-":bO(yO)}`), OO.sourceCharPosition >= 0 && kO.push(`@${OO.sourceCharPosition}`);
      const LO = (0, QO.g)(OO.sourceFunctionName).slice(0, 70);
      return "" !== LO && kO.push(`fn ${LO}`), kO.join(" ")
    }

    function RO(OO) {
      const {
        source: yO,
        invoker: EO
      } = DO(OO);
      return [OO.invokerType, EO, yO, OO.sourceFunctionName, OO.sourceCharPosition].join("\n")
    }

    function KO(OO, yO) {
      const EO = yO.startTime + yO.duration;
      return EO > OO.joinMs && EO <= OO.untilMs && (null === OO.endedAtMs || yO.startTime <= OO.endedAtMs)
    }
    class cO {
      constructor(OO) {
        var yO, EO;
        this.deps = OO, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const OO = this.window;
          if (null === OO) return;
          OO.endedAtMs = performance.now();
          const yO = () => {
            this.window === OO && this.close()
          };
          OO.timer = setTimeout(yO, 15e3), this.afterNextFrame(yO)
        }, this.marks = null !== (yO = OO.marks) && void 0 !== yO ? yO : wO, this.afterNextFrame = null !== (EO = OO.afterNextFrame) && void 0 !== EO ? EO : gO
      }
      onEntry(OO) {
        const yO = OO.startTime + OO.duration,
          EO = this.window,
          kO = this.cutWindow,
          LO = this.loggedWindow;
        if (null !== kO && KO(kO, OO) ? this.addToWindow(kO, OO) : null !== EO && KO(EO, OO) ? this.addToWindow(EO, OO) : null !== LO && KO(LO, OO) && LO.lateFrames < 3 && (LO.lateFrames++, this.logLateFrame(LO, OO)), Math.max(OO.blockingDuration, (0, QO.q)(OO)) < 1e3) return;
        const zO = this.marks(VO.e)[0];
        void 0 === zO || yO <= zO || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(OO)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(OO) {
        var yO;
        const EO = null !== (yO = this.marks(VO.e).at(-1)) && void 0 !== yO ? yO : OO;
        if (EO === this.lastOpenedJoinMs) return;
        const kO = this.window;
        this.open(EO, OO, !1), null !== kO && (clearTimeout(kO.timer), kO.untilMs = EO, this.cutWindow = kO, this.deps.drain(), this.cutWindow = null, this.logWindow(kO, "cut by join"))
      }
      playable(OO) {
        const yO = this.window;
        if (null === yO || null !== yO.firstView || null !== yO.endedAtMs) return;
        const EO = this.marks(VO.c).at(-1);
        this.setFirstView(yO, void 0 !== EO && EO > yO.joinMs ? {
          atMs: EO,
          anchor: "mark"
        } : {
          atMs: OO,
          anchor: "playable event"
        }, OO)
      }
      lateStart(OO) {
        const yO = this.marks(VO.e).at(-1);
        if (void 0 === yO || yO === this.lastOpenedJoinMs || OO - yO >= tO) return;
        const EO = this.open(yO, OO, !0),
          kO = this.marks(VO.c).at(-1);
        void 0 !== kO && kO > yO && this.setFirstView(EO, {
          atMs: kO,
          anchor: "mark"
        }, OO)
      }
      hide() {
        const OO = this.window;
        null === OO || OO.hiddenLogged || (OO.hiddenLogged = !0, this.deps.drain(), this.logWindow(OO, "so far, tab hidden"))
      }
      open(OO, yO, EO) {
        this.lastOpenedJoinMs = OO;
        const kO = {
          joinMs: OO,
          lateStart: EO,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, OO + tO - yO)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = kO, kO
      }
      setFirstView(OO, yO, EO) {
        OO.firstView = yO, clearTimeout(OO.timer);
        const kO = Math.min(yO.atMs + 2e4, OO.joinMs + tO);
        OO.timer = setTimeout(this.timedOut, Math.max(0, kO - EO))
      }
      addToWindow(OO, yO) {
        OO.frames++, OO.durationMs += yO.duration, OO.blockingMs += yO.blockingDuration, OO.scriptMs += (0, QO.q)(yO);
        for (const EO of yO.scripts) {
          const yO = RO(EO),
            kO = OO.keys.get(yO);
          void 0 !== kO ? (kO.ms += EO.duration, kO.count++) : OO.keys.size < 64 ? OO.keys.set(yO, {
            ms: EO.duration,
            count: 1,
            names: UO(EO)
          }) : OO.otherMs += EO.duration
        }
      }
      close() {
        this.deps.drain();
        const OO = this.window;
        null !== OO && (this.window = null, clearTimeout(OO.timer), this.logWindow(OO, null), this.loggedWindow = OO)
      }
      logLateFrame(OO, yO) {
        this.deps.log(`join late frame (window from ${Math.round(OO.joinMs)} ms): ${Math.round(yO.duration)} ms at ${Math.round(yO.startTime)} ms, blocking ${Math.round(yO.blockingDuration)}, script ${Math.round((0,QO.q)(yO))}`);
        const EO = [...yO.scripts].sort(((OO, yO) => yO.duration - OO.duration))[0];
        void 0 !== EO && this.deps.log(`join late s1 ${Math.round(EO.duration)} ms ${UO(EO)}`)
      }
      logWindow(OO, yO) {
        var EO;
        const kO = null !== (EO = OO.endedAtMs) && void 0 !== EO ? EO : performance.now(),
          LO = [null === OO.firstView ? "no first view yet" : `first view +${((OO.firstView.atMs-OO.joinMs)/1e3).toFixed(1)} s (${OO.firstView.anchor})`, `window ${((kO-OO.joinMs)/1e3).toFixed(1)} s`, `${OO.frames} frames ${Math.round(OO.durationMs)} ms, blocking ${Math.round(OO.blockingMs)}, script ${Math.round(OO.scriptMs)}`, `keys ${OO.keys.size} (other ${Math.round(OO.otherMs)} ms)`];
        null !== yO && LO.push(yO), this.deps.log(`join loafs${OO.lateStart?" (late start)":""}: ${LO.join(", ")}`);
        [...OO.keys.values()].sort(((OO, yO) => yO.ms - OO.ms)).slice(0, 5).forEach(((OO, yO) => {
          this.deps.log(`join s${yO+1} ${Math.round(OO.ms)} ms x${OO.count} ${OO.names}`)
        }))
      }
      logLongFrame(OO) {
        const yO = OO.startTime + OO.duration,
          EO = OO.renderStart > 0 ? yO - OO.renderStart : 0,
          kO = OO.styleAndLayoutStart > 0 ? yO - OO.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(OO.duration)} ms at ${Math.round(OO.startTime)} ms: blocking ${Math.round(OO.blockingDuration)}, script ${Math.round((0,QO.q)(OO))}, render ${Math.round(EO)}, style/layout ${Math.round(kO)}, ${OO.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...OO.scripts].sort(((OO, yO) => yO.duration - OO.duration)).slice(0, 3).forEach(((OO, yO) => {
          this.deps.log(`loaf s${yO+1} ${Math.round(OO.duration)} ms forced ${Math.round(OO.forcedStyleAndLayoutDuration)} ${UO(OO)}`)
        }))
      }
    }
    var FO = EO(1546);
    class fO {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = OO => {
          var yO;
          const EO = OO;
          this.add(EO.startTime, EO.duration, EO.blockingDuration, (0, QO.q)(EO)), null === (yO = this.listener) || void 0 === yO || yO.call(this, EO)
        }, this.onLongTask = OO => {
          this.add(OO.startTime, OO.duration, 0, 0)
        }, this.loafObserver = (0, FO.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, FO.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(OO) {
        this.listener = OO
      }
      drain() {
        var OO;
        null === (OO = this.loafObserver) || void 0 === OO || OO.takeRecords().forEach(this.onLongFrame)
      }
      add(OO, yO, EO, kO) {
        this.entries.set([OO, yO, EO, kO], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(OO, yO) {
        if (null === this.kind) return "long tasks n/a";
        let EO = 0,
          kO = 0,
          LO = 0,
          zO = 0;
        for (let dO = 0; dO < this.size; dO++) {
          const nO = 4 * dO,
            BO = this.entries[nO] + this.entries[nO + 1];
          BO > OO && BO <= yO + 2 && (EO++, kO += this.entries[nO + 1], LO += this.entries[nO + 2], zO += this.entries[nO + 3])
        }
        const nO = "loaf" === this.kind && EO > 0 ? ` (blocking ${LO.toFixed(0)}, script ${zO.toFixed(0)})` : "";
        return `${EO} ${this.kind} ${kO.toFixed(0)} ms${nO}`
      }
    }
    var GO = EO(37650);
    const ZO = 1e4;

    function vO(OO) {
      return Math.round(OO).toString()
    }

    function JO(OO, yO) {
      return OO < 0 ? "not yet" : OO < yO ? "before the join" : `+${((OO-yO)/1e3).toFixed(1)} s`
    }
    let pO = !1,
      mO = null;

    function jO(OO, yO, EO) {
      (0, nO.j)("frame", function(OO, yO, EO, kO, LO) {
        const zO = EO.textureMs - yO.textureMs,
          nO = EO.rasterMs - yO.rasterMs,
          dO = EO.encodeMs - yO.encodeMs,
          BO = EO.modelMs - yO.modelMs,
          HO = EO.pageDraws - yO.pageDraws,
          QO = EO.modelPageDraws - yO.modelPageDraws;
        return `icons ${OO} (${JO(LO,kO)}): page ${HO+QO} drawn (models ${QO}), ${vO(zO+nO+dO+BO)} ms main thread (textures ${vO(zO)}, raster ${vO(nO)}, encode ${vO(dO)}, models ${vO(BO)}), longest piece ${vO(EO.maxMs)} ms; worker ${EO.workerDraws-yO.workerDraws} drawn, asked ${JO(EO.workerAskedMs,kO)}, started ${JO(EO.workerStartedMs,kO)}`
      }(OO, yO, (0, GO.b)(), EO, performance.now()))
    }
    var sO = EO(11718),
      oO = EO(37654);
    const iO = 250,
      lO = 40,
      TO = 240,
      uO = "ChatInput";
    let qO = !1;

    function xO(OO) {
      let yO = 0;
      return EO => {
        yO >= OO || (yO++, (0, nO.j)("frame", `${EO}${yO===OO?" (last of these lines)":""}`))
      }
    }

    function NO() {
      if (qO) return;
      qO = !0;
      const OO = xO(lO),
        yO = xO(lO),
        EO = xO(TO);
      let kO = 0,
        LO = !1,
        nO = 0,
        dO = 0,
        BO = 0,
        HO = 0,
        QO = null;

      function hO() {
        null !== QO && (clearTimeout(QO), QO = null), 0 !== BO && (EO(`chat keys ${BO} in ${(0,zO.d)(performance.now()-HO)} ms from ${(0,zO.d)(HO)} ms`), BO = 0, dO++)
      }

      function VO() {
        let yO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        kO = performance.now(), LO = !1, nO = 0, dO = 0, OO(`chat ${yO?"already open":"opened"} at ${(0,zO.d)(kO)} ms`)
      }(0, oO.m)((() => {
        (0, oO.e)() ? VO(): function() {
          hO();
          const OO = performance.now();
          yO(`chat closed (${LO?"sent":"not sent"}) at ${(0,zO.d)(OO)} ms: open ${(0,zO.d)(OO-kO)} ms, ${nO} keys in ${dO} batches`)
        }()
      })), (0, oO.p)((() => {
        (0, oO.e)() && (LO = !0)
      })), document.addEventListener("input", (OO => {
        (0, oO.e)() && OO.target instanceof HTMLElement && OO.target.classList.contains(uO) && (nO++, 0 === BO && (HO = performance.now(), QO = setTimeout(hO, iO)), BO++)
      }), {
        capture: !0,
        passive: !0
      }), (0, oO.e)() && VO(!0)
    }
    var IO = EO(37660);

    function YO(OO, yO) {
      return yO < 0 || OO < yO ? OO : OO - yO
    }
    class XO {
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
        }, this.lastMs = 0, this.hidden = new IO.c, this.hiddenBefore = {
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
        var yO;
        const EO = [];
        if (!0 === (null === (yO = this.source) || void 0 === yO ? void 0 : yO.call(this, this.now)) && (kO = this.now, LO = this.before, kO.chunksReceived !== LO.chunksReceived || kO.chunksCancelled !== LO.chunksCancelled || kO.chunksStored !== LO.chunksStored || kO.jobsSent !== LO.jobsSent || kO.jobsDone !== LO.jobsDone || kO.jobsInFlight !== LO.jobsInFlight || kO.workersLive !== LO.workersLive || kO.workersRetired !== LO.workersRetired)) {
          EO.push(function(OO, yO) {
            const EO = [`chunks +${YO(OO.chunksReceived,yO.chunksReceived)} got`, `+${YO(OO.chunksCancelled,yO.chunksCancelled)} cancelled`];
            OO.chunksStored >= 0 && EO.push(`${OO.chunksStored} stored`);
            const kO = `jobs +${YO(OO.jobsSent,yO.jobsSent)} sent, +${YO(OO.jobsDone,yO.jobsDone)} done, ${OO.jobsInFlight} in flight`;
            return `${EO.join(", ")}; ${kO}; workers ${OO.workersLive} live, ${OO.workersRetired} retired`
          }(this.now, this.before));
          const OO = this.before;
          this.before = this.now, this.now = OO
        }
        var kO, LO;
        const zO = this.hidden.totals(OO),
          nO = zO.changes - this.hiddenBefore.changes,
          dO = zO.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((nO > 0 || dO > 0) && (EO.push((0, IO.e)({
            changes: nO,
            hiddenMs: dO
          })), this.hiddenBefore = zO), 0 === EO.length) return null;
        const BO = `load ${Math.round((OO-this.lastMs)/1e3)}s: ${EO.join("; ")}`;
        return this.lastMs = OO, BO
      }
    }
    class aO {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(OO, yO, EO) {
        this.count++, "paced" === OO ? this.paced++ : "skipped" === OO && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = yO, this.longestAhead = EO)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const OO = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${OO} other, longest ${this.longest} in ${(0,zO.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const CO = 2e4,
      PO = 5e3,
      rO = 6e4,
      WO = 250,
      AO = 10,
      eO = 6e4,
      SO = 8192;

    function MO(OO) {
      return OO.mainMs = 0, OO.renderMs = 0, OO.ticks = 0, OO.tickMs = 0, OO.rafs = 0, OO.pendingBefore = -1, OO.pendingMax = -1, OO.pendingAfter = -1, OO
    }

    function Oy() {
      return MO({})
    }
    class yy {
      constructor() {
        this.intervals = new Float64Array(SO), this.totals = Oy(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new aO, this.shown = 0, this.dropped = 0
      }
      reset() {
        MO(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function Ey() {
      var OO, yO;
      const EO = HO.c.stack();
      return [null !== (OO = null === (yO = (0, dO.d)(EO)) || void 0 === yO ? void 0 : yO.toLowerCase()) && void 0 !== OO ? OO : null, (0, BO.r)(EO)].filter((OO => null !== OO)).join("+") || "none"
    }
    class ky {
      constructor() {
        this.longTasks = new fO, this.loafScripts = function(OO, yO) {
          const EO = new cO({
            openMenus: yO,
            log: OO => {
              (0, nO.j)("frame", OO)
            },
            drain: () => {
              OO.drain()
            }
          });
          return "loaf" !== OO.kind || (OO.listen((OO => {
            EO.onEntry(OO)
          })), hO.l.subscribe("gameJoined", (() => {
            EO.joined(performance.now())
          })), hO.l.subscribe("gamePlayable", (() => {
            EO.playable(performance.now())
          })), (0, nO.y)((() => {
            EO.hide()
          })), EO.lateStart(performance.now())), EO
        }(this.longTasks, Ey), this.summary = new yy, this.current = Oy(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = AO, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new XO, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (OO, yO, EO, LO, zO, nO) => {
          this.ahead = OO.headerWord(kO.I.Pacing) & kO.gb.AheadMask, this.frame(yO, EO, LO, zO, OO.headerWord(kO.I.RenderUs) / 1e3, OO.headerWord(kO.I.TicksRun), nO, OO.headerWord(kO.I.RenderPending))
        }, this.wasmPeekPaced = OO => {
          const yO = performance.now();
          this.frame(yO, yO, "paced", OO, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (OO, yO, EO) => {
          this.frame(OO, yO, "drawn", EO, yO - OO, 0, 0, -1)
        }, this.jsTick = OO => {
          this.current.mainMs += OO, this.current.ticks++, this.current.tickMs += OO
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const OO = performance.now();
          let yO = 0;
          for (const EO of this.waiting) {
            if (EO.dueMs > OO) {
              this.waiting[yO++] = EO;
              continue
            }
            const kO = [`long frame ${(0,zO.d)(EO.intervalMs)} ms ending at ${(0,zO.d)(EO.endMs)} ms: main ${(0,zO.d)(EO.mainMs)} (render ${(0,zO.d)(EO.renderMs)}, ${EO.ticks} ticks ${(0,zO.d)(EO.tickMs)}), outside ${(0,zO.d)(EO.intervalMs-EO.mainMs)}`, `${EO.rafs} rafs`];
            EO.pendingBefore >= 0 && kO.push(`pending ${EO.pendingBefore} -> ${EO.pendingAfter} (max ${EO.pendingMax})`), kO.push(this.longTasks.describe(EO.endMs - EO.intervalMs, EO.endMs)), (0, nO.j)("frame", kO.join("; "))
          }
          this.waiting.length = yO, yO > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - OO))
        }, this.flush = () => {
          this.flushTimer = null;
          const OO = performance.now(),
            yO = Math.round((OO - this.lastFlushMs) / 1e3);
          this.lastFlushMs = OO, this.scheduleFlush();
          if (this.logSummary(yO) || this.inGameSinceFlush) {
            const yO = this.loadLine.take(OO);
            null !== yO && (0, nO.j)("frame", yO)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(OO, yO) {
        var EO;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, nO.j)("frame", `start: ${OO} client, ${yO}, dpr ${window.devicePixelRatio}, long tasks ${null!==(EO=this.longTasks.kind)&&void 0!==EO?EO:"n/a"}; a summary each ${CO/1e3} s in game (${PO/1e3} s for the first ${rO/1e3} s), outliers over ${WO} ms`)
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
        const OO = performance.now() - this.startedMs < rO;
        this.flushTimer = setTimeout(this.flush, OO ? PO : CO)
      }
      frame(OO, yO, EO, kO, zO, nO, dO, BO) {
        if (!kO) return this.restart(), void(this.lastPending = BO);
        const HO = this.current;
        (0, LO.e)(EO) ? (this.lastDrawnStartMs >= 0 && (HO.pendingAfter = this.lastPending, this.closeInterval(OO - this.lastDrawnStartMs, OO)), this.lastDrawnStartMs = OO, MO(HO).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(EO, yO - this.lastDrawnStartMs, this.ahead), HO.mainMs += yO - OO, HO.renderMs += zO, HO.ticks += nO, HO.tickMs += dO, HO.pendingMax = Math.max(HO.pendingMax, BO), this.lastPending = BO, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, BO)
      }
      closeInterval(OO, yO) {
        const EO = this.summary,
          kO = this.current;
        EO.frames < SO && (EO.intervals[EO.frames] = OO), EO.frames++, EO.maxMs = Math.max(EO.maxMs, OO), (0, sO.r)(OO);
        const LO = EO.totals;
        LO.mainMs += kO.mainMs, LO.renderMs += kO.renderMs, LO.ticks += kO.ticks, LO.tickMs += kO.tickMs, LO.rafs += kO.rafs, OO > 50 && EO.slow++, OO > WO && this.outlier(OO, yO)
      }
      outlier(OO, yO) {
        const EO = Math.floor((yO - this.lastRefillMs) / eO);
        EO > 0 && (this.tokens = Math.min(AO, this.tokens + EO), this.lastRefillMs += EO * eO), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: yO,
          intervalMs: OO,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(OO) {
        const yO = this.summary,
          EO = yO.totals;
        if (0 === yO.frames) return yO.undrawn.count > 0 && (0, nO.j)("frame", `${OO}s: no frames drawn, ${yO.undrawn.describe()}; pending max ${EO.pendingMax}`), yO.undrawn.count > 0;
        const kO = yO.intervals.subarray(0, Math.min(yO.frames, SO)).sort(),
          LO = [`${yO.frames} frames, median ${(0,zO.d)((0,zO.f)(kO,.5))} p95 ${(0,zO.d)((0,zO.f)(kO,.95))} max ${(0,zO.d)(yO.maxMs)} ms, ${yO.slow} over 50, ${yO.shown+yO.dropped} over ${WO}`, `${EO.rafs} rafs, ${yO.undrawn.describe()}`, `main ${(0,zO.d)(EO.mainMs)} ms (render ${(0,zO.d)(EO.renderMs)}, ${EO.ticks} ticks ${(0,zO.d)(EO.tickMs)})`];
        return EO.pendingMax >= 0 && LO.push(`pending max ${EO.pendingMax}`), this.ahead >= 0 && LO.push(`${this.ahead} frames ahead`), LO.push(`outliers ${yO.shown} logged, ${yO.dropped} dropped`), this.loafScripts.dropped > 0 && LO.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, nO.j)("frame", `${OO}s: ${LO.join("; ")}`), !0
      }
    }
    let Ly = null;

    function zy(OO, yO) {
      return Ly ??= new ky, (0, sO.D)(yO.split(",", 1)[0]), pO || (pO = !0, hO.l.subscribe("gameJoined", (() => {
        null !== mO && (clearTimeout(mO), mO = null)
      })), hO.l.subscribe("gamePlayable", (() => {
        const OO = (0, GO.d)();
        null !== OO ? (jO("at playable", OO.atJoin, OO.joinedMs), mO = setTimeout((() => {
          mO = null, jO(ZO / 1e3 + " s after playable", OO.atJoin, OO.joinedMs)
        }), ZO)) : (0, nO.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, sO.E)(), NO(), Ly.start(OO, yO), Ly
    }
  },
  11718: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => gO,
      D: () => mO,
      E: () => tO,
      e: () => bO,
      f: () => wO,
      j: () => KO,
      k: () => lO,
      l: () => DO,
      m: () => sO,
      q: () => iO,
      r: () => GO,
      v: () => UO,
      z: () => RO
    });
    var kO = EO(24),
      LO = EO(11721),
      zO = EO(11727),
      nO = EO(1527);
    const dO = 40;
    let BO = !1,
      HO = null,
      QO = null,
      hO = 0;

    function VO() {
      let OO = 0;
      return yO => {
        OO >= dO || (OO++, (0, nO.j)("frame", `${yO} at ${(0,zO.d)(performance.now())} ms${OO===dO?" (last of these lines)":""}`))
      }
    }

    function tO() {
      if (hO = 0, BO) return;
      BO = !0, document.hidden && (HO = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (HO = performance.now(), QO = null) : QO = performance.now()
      }));
      const OO = VO();
      kO.l.subscribe("cameraZoomSet", (yO => {
        0 === hO && yO > 0 ? OO(`zoom left first person (to ${yO.toFixed(1)})`) : hO > 0 && 0 === yO && OO("zoom back to first person"), hO = yO
      }));
      const yO = VO(),
        EO = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [LO, zO] of Object.entries(EO)) kO.l.subscribe(LO, (() => {
        yO(`emote wheel asked for (${zO})`)
      }))
    }

    function gO(OO, yO, EO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `${OO} prewarm ${yO} after ${Math.round(EO)} ms, at ${(0,zO.d)(performance.now())} ms`)
    }

    function wO(OO, yO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `chat effect prewarm scope ${OO}, worn in the room: [${yO.join(", ")}], at ${(0,zO.d)(performance.now())} ms`)
    }

    function bO(OO, yO, EO) {
      if ((0, nO.n)("frame")) {
        const kO = "menu" === EO ? "for the menu's tiles" : "for a player present";
        (0, nO.j)("frame", `chat effect prewarm drew ${OO} ${kO} after ${Math.round(yO)} ms, at ${(0,zO.d)(performance.now())} ms`)
      }
    }

    function DO(OO, yO, EO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `emote wheel drawn closed (opacity ${EO}) ${OO} after ${Math.round(yO)} ms, at ${(0,zO.d)(performance.now())} ms`)
    }

    function UO(OO, yO, EO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `join wait prewarm ${OO} ${yO} after ${Math.round(EO)} ms, at ${(0,zO.d)(performance.now())} ms`)
    }

    function RO(OO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `join wait prewarm off (${OO}), at ${(0,zO.d)(performance.now())} ms`)
    }

    function KO() {
      (0, nO.n)("frame") && (0, nO.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,zO.d)(performance.now())} ms`)
    }
    const cO = 1e3,
      FO = 5e3,
      fO = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function GO(OO) {
      var yO;
      fO.watching && (fO.frames++, fO.longestMs = Math.max(fO.longestMs, OO), null !== (yO = JO) && void 0 !== yO && yO.tailOver && oO())
    }
    let ZO = "unknown",
      vO = null,
      JO = null,
      pO = 0;

    function mO(OO) {
      ZO = OO
    }

    function jO(OO) {
      return OO.join(",")
    }

    function sO(OO, yO) {
      vO = {
        atMs: performance.now(),
        by: OO,
        slots: jO(yO)
      }
    }

    function oO() {
      var OO;
      const yO = JO;
      if (null === yO) return;
      JO = null, null !== yO.timer && clearTimeout(yO.timer);
      const {
        longestMs: EO,
        frames: kO
      } = fO;
      fO.watching = !1;
      const LO = performance.now(),
        BO = null !== (OO = yO.closedMs) && void 0 !== OO ? OO : LO,
        HO = `to ${Math.round(LO-BO)} ms after its close ${Math.round(BO-yO.openedMs)} ms in`,
        QO = 0 === kO ? "no drawn frames counted" : `longest frame ${(0,zO.d)(EO)} ms of ${kO}`;
      pO++, (0, nO.j)("frame", `${yO.text}; ${QO} ${HO}${pO===dO?" (last of these lines)":""}`)
    }

    function iO(OO, yO, EO) {
      if (null !== JO && null === JO.closedMs) return;
      if (oO(), !(0, nO.n)("frame") || pO >= dO) return;
      const kO = performance.now(),
        BO = (0, LO.e)(),
        hO = [`emote wheel opened (${OO}) at ${(0,zO.d)(kO)} ms`];
      null === vO ? hO.push("never drawn before", null === BO ? "no render loss" : "a render loss before") : hO.push(`last drawn ${Math.round(kO-vO.atMs)} ms before (${vO.by})`, vO.slots === jO(yO) ? "slots same" : "slots changed", null !== BO && BO >= vO.atMs ? "a render loss since" : "no render loss since"), hO.push(EO ? "face drawn afresh" : "face same", function(OO) {
        return null === HO ? "page not hidden since the frame topic started" : null === QO ? `page hidden ${Math.round(OO-HO)} ms before, not shown since` : `page last hidden ${Math.round(OO-HO)} ms before (for ${Math.round(QO-HO)} ms)`
      }(kO), `backend ${ZO}`), JO = {
        openedMs: kO,
        closedMs: null,
        tailOver: !1,
        text: hO.join(", "),
        timer: null
      }, fO.longestMs = 0, fO.frames = 0, fO.watching = !0
    }

    function lO(OO) {
      sO("open", OO);
      const yO = JO;
      null !== yO && null === yO.closedMs && (yO.closedMs = performance.now(), yO.timer = setTimeout((() => {
        yO.tailOver = !0, yO.timer = setTimeout(oO, FO)
      }), cO))
    }
  },
  7132: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      d: () => HO,
      h: () => tO
    });
    var kO = EO(2167),
      LO = EO(1245);
    const zO = 300,
      nO = 2e3,
      dO = 500,
      BO = 40;

    function HO(OO) {
      const yO = OO.findLast((OO => "dialog" !== OO.kind));
      return void 0 === yO ? null : (0, LO.p)(yO)
    }

    function QO(OO) {
      const yO = (null !== OO && void 0 !== OO ? OO : "").trim().replace(/[\s=,:]+/g, ".").slice(0, BO);
      return "" === yO ? "-" : yO
    }

    function hO(OO) {
      return OO ? "1" : "0"
    }

    function VO(OO) {
      const yO = new Map;
      let EO = 0,
        kO = OO.everythingMenu(),
        LO = OO.inGameMenu(),
        BO = "inventory" === LO && OO.chestOpen(),
        HO = null,
        VO = !1;
      const tO = kO => {
        OO.defer((() => {
          (yO => {
            if (!VO) {
              if (EO === zO) return VO = !0, void OO.log(`menu line cap reached: ${zO} lines logged this page load`);
              EO++, OO.log(yO)
            }
          })(`${kO} ${function(OO,yO){const EO=[...OO].filter((OO=>{let[,EO]=OO;return yO-EO<=nO})).sort(((OO,yO)=>yO[1]-OO[1])).map((OO=>{let[EO,kO]=OO;return`
            $ {
              EO
            }: $ {
              Math.max(0, Math.round(yO - kO))
            }
            `}));return EO.length>0?`
            recent = $ {
              EO.join(",")
            }
            `:"via=programmatic"}(yO,OO.now())} ${(()=>{const yO=OO.page();return`locked=${hO(yO.locked)} hidden=${hO(yO.hidden)} focus=${hO(yO.focused)}`})()}`)
        }))
      };
      return {
        signal: EO => {
          yO.set(EO, OO.now())
        },
        everythingMenuChanged: OO => {
          const yO = kO;
          kO = OO, null === yO && null !== OO ? tO(`menu open name=${QO(OO)}`) : null !== yO && null === OO && tO(`menu close name=${QO(yO)}`)
        },
        inGameMenuChanged: yO => {
          const EO = LO;
          if (LO = yO, "inventory" === yO) return void(BO = OO.chestOpen() || null !== HO && OO.now() - HO <= dO);
          const kO = "inventory" === EO && (BO || OO.chestOpen());
          BO = !1, kO && tO(`chest close to=${QO(yO)} menu=${QO(OO.everythingMenu())} alive=${hO(OO.alive())}`)
        },
        chestToggled: EO => {
          if (!EO) return void yO.set("serverClose", OO.now());
          HO = OO.now();
          tO(`chest open again=${hO("inventory"===LO)}`)
        }
      }
    }

    function tO(OO) {
      return "Escape" === OO.key ? "escape" : (0, kO.f)(OO.target) ? null : "Tab" === OO.key ? "tab" : "key"
    }
  },
  37660: (OO, yO, EO) => {
    function kO(OO) {
      return `hidden ${OO.changes} changes, ${Math.round(OO.hiddenMs)} ms`
    }
    EO.d(yO, {
      c: () => LO,
      e: () => kO
    });
    class LO {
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
  37650: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO,
      d: () => tO,
      g: () => QO,
      i: () => hO,
      k: () => BO,
      o: () => HO,
      r: () => dO
    });
    var kO = EO(1527),
      LO = EO(24);
    const zO = {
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

    function nO() {
      return (0, kO.n)("frame")
    }

    function dO(OO, yO) {
      if (!nO()) return yO();
      const EO = performance.now();
      try {
        return yO()
      } finally {
        const yO = performance.now() - EO;
        zO[OO] += yO, zO.maxMs = Math.max(zO.maxMs, yO)
      }
    }

    function BO(OO) {
      nO() && (OO ? zO.modelPageDraws++ : zO.pageDraws++)
    }

    function HO() {
      nO() && zO.workerDraws++
    }

    function QO() {
      nO() && zO.workerAskedMs < 0 && (zO.workerAskedMs = performance.now())
    }

    function hO() {
      nO() && zO.workerStartedMs < 0 && (zO.workerStartedMs = performance.now())
    }
    let VO = null;

    function tO() {
      return VO
    }

    function gO() {
      return {
        ...zO
      }
    }
    LO.l.subscribe("gameJoined", (() => {
      nO() && (zO.maxMs = 0, VO = {
        atJoin: gO(),
        joinedMs: performance.now()
      })
    }))
  },
  11721: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      h: () => LO
    });
    let kO = null;

    function LO() {
      kO = performance.now()
    }

    function zO() {
      return kO
    }
  },
  37645: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      e: () => kO
    });
    const kO = "bloxd-wasm-joined",
      LO = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);