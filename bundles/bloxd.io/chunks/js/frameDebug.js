export const id = 45;
export const ids = [45];
export const modules = {
  37971: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      e: () => fY,
      f: () => pY,
      i: () => BY,
      j: () => ZY,
      l: () => qY
    });
    var lY = bY(2297);
    let HY = !1;
    const vY = [];

    function qY(YY) {
      if (YY !== HY) {
        HY = YY;
        for (const YY of vY) YY()
      }
    }

    function BY(YY) {
      vY.push(YY)
    }

    function VY() {
      return HY
    }
    const yY = [];

    function pY() {
      for (const YY of yY) YY()
    }

    function ZY(YY) {
      yY.push(YY)
    }

    function fY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return HY || (0, lY.isTextEntry)(YY)
    }
  },
  11968: (YY, QY, bY) => {
    function lY(YY, QY) {
      return 0 === YY.length ? 0 : YY[Math.min(YY.length - 1, Math.floor(QY * YY.length))]
    }

    function HY(YY) {
      return YY.toFixed(1)
    }
    bY.d(QY, {
      d: () => HY,
      e: () => lY
    })
  },
  37958: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      FIRST_SUMMARIES_FOR_MS: () => XY,
      FIRST_SUMMARY_MS: () => aY,
      FrameDebugLog: () => lQ,
      OUTLIER_BURST: () => RY,
      OUTLIER_MS: () => TY,
      OUTLIER_REFILL_MS: () => SY,
      SUMMARY_MS: () => MY,
      startFrameDebug: () => vQ
    });
    var lY = bY(7463),
      HY = bY(7450),
      vY = bY(11968),
      qY = bY(1688),
      BY = bY(7351),
      VY = bY(1406),
      yY = bY(1393),
      pY = bY(1707),
      ZY = bY(18),
      fY = bY(37962);
    const CY = 9e4;

    function oY(YY) {
      requestAnimationFrame((() => {
        setTimeout(YY, 0)
      }))
    }

    function FY(YY) {
      return performance.getEntriesByName(YY, "mark").map((YY => YY.startTime))
    }

    function xY(YY) {
      return function(YY) {
        if (YY.length <= 70) return YY;
        const QY = Math.floor(33.5);
        return `${YY.slice(0,QY)}...${YY.slice(YY.length-(67-QY))}`
      }(YY.replace(/^https?:\/\//, ""))
    }

    function KY(YY) {
      return {
        source: (0, pY.s)(YY.sourceURL, 1 / 0),
        invoker: (0, pY.j)(YY.invoker, YY.invokerType, 1 / 0)
      }
    }

    function eY(YY) {
      const {
        source: QY,
        invoker: bY
      } = KY(YY), lY = [YY.invokerType || "-"];
      bY !== QY && lY.push(xY(bY)), lY.push(`src ${""===QY?"-":xY(QY)}`), YY.sourceCharPosition >= 0 && lY.push(`@${YY.sourceCharPosition}`);
      const HY = (0, pY.f)(YY.sourceFunctionName).slice(0, 70);
      return "" !== HY && lY.push(`fn ${HY}`), lY.join(" ")
    }

    function DY(YY) {
      const {
        source: QY,
        invoker: bY
      } = KY(YY);
      return [YY.invokerType, bY, QY, YY.sourceFunctionName, YY.sourceCharPosition].join("\n")
    }

    function GY(YY, QY) {
      const bY = QY.startTime + QY.duration;
      return bY > YY.joinMs && bY <= YY.untilMs && (null === YY.endedAtMs || QY.startTime <= YY.endedAtMs)
    }
    class AY {
      constructor(YY) {
        var QY, bY;
        this.deps = YY, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const YY = this.window;
          if (null === YY) return;
          YY.endedAtMs = performance.now();
          const QY = () => {
            this.window === YY && this.close()
          };
          YY.timer = setTimeout(QY, 15e3), this.afterNextFrame(QY)
        }, this.marks = null !== (QY = YY.marks) && void 0 !== QY ? QY : FY, this.afterNextFrame = null !== (bY = YY.afterNextFrame) && void 0 !== bY ? bY : oY
      }
      onEntry(YY) {
        const QY = YY.startTime + YY.duration,
          bY = this.window,
          lY = this.cutWindow,
          HY = this.loggedWindow;
        if (null !== lY && GY(lY, YY) ? this.addToWindow(lY, YY) : null !== bY && GY(bY, YY) ? this.addToWindow(bY, YY) : null !== HY && GY(HY, YY) && HY.lateFrames < 3 && (HY.lateFrames++, this.logLateFrame(HY, YY)), Math.max(YY.blockingDuration, (0, pY.o)(YY)) < 1e3) return;
        const vY = this.marks(fY.h)[0];
        void 0 === vY || QY <= vY || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(YY)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(YY) {
        var QY;
        const bY = null !== (QY = this.marks(fY.h).at(-1)) && void 0 !== QY ? QY : YY;
        if (bY === this.lastOpenedJoinMs) return;
        const lY = this.window;
        this.open(bY, YY, !1), null !== lY && (clearTimeout(lY.timer), lY.untilMs = bY, this.cutWindow = lY, this.deps.drain(), this.cutWindow = null, this.logWindow(lY, "cut by join"))
      }
      playable(YY) {
        const QY = this.window;
        if (null === QY || null !== QY.firstView || null !== QY.endedAtMs) return;
        const bY = this.marks(fY.d).at(-1);
        this.setFirstView(QY, void 0 !== bY && bY > QY.joinMs ? {
          atMs: bY,
          anchor: "mark"
        } : {
          atMs: YY,
          anchor: "playable event"
        }, YY)
      }
      lateStart(YY) {
        const QY = this.marks(fY.h).at(-1);
        if (void 0 === QY || QY === this.lastOpenedJoinMs || YY - QY >= CY) return;
        const bY = this.open(QY, YY, !0),
          lY = this.marks(fY.d).at(-1);
        void 0 !== lY && lY > QY && this.setFirstView(bY, {
          atMs: lY,
          anchor: "mark"
        }, YY)
      }
      hide() {
        const YY = this.window;
        null === YY || YY.hiddenLogged || (YY.hiddenLogged = !0, this.deps.drain(), this.logWindow(YY, "so far, tab hidden"))
      }
      open(YY, QY, bY) {
        this.lastOpenedJoinMs = YY;
        const lY = {
          joinMs: YY,
          lateStart: bY,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, YY + CY - QY)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = lY, lY
      }
      setFirstView(YY, QY, bY) {
        YY.firstView = QY, clearTimeout(YY.timer);
        const lY = Math.min(QY.atMs + 2e4, YY.joinMs + CY);
        YY.timer = setTimeout(this.timedOut, Math.max(0, lY - bY))
      }
      addToWindow(YY, QY) {
        YY.frames++, YY.durationMs += QY.duration, YY.blockingMs += QY.blockingDuration, YY.scriptMs += (0, pY.o)(QY);
        for (const bY of QY.scripts) {
          const QY = DY(bY),
            lY = YY.keys.get(QY);
          void 0 !== lY ? (lY.ms += bY.duration, lY.count++) : YY.keys.size < 64 ? YY.keys.set(QY, {
            ms: bY.duration,
            count: 1,
            names: eY(bY)
          }) : YY.otherMs += bY.duration
        }
      }
      close() {
        this.deps.drain();
        const YY = this.window;
        null !== YY && (this.window = null, clearTimeout(YY.timer), this.logWindow(YY, null), this.loggedWindow = YY)
      }
      logLateFrame(YY, QY) {
        this.deps.log(`join late frame (window from ${Math.round(YY.joinMs)} ms): ${Math.round(QY.duration)} ms at ${Math.round(QY.startTime)} ms, blocking ${Math.round(QY.blockingDuration)}, script ${Math.round((0,pY.o)(QY))}`);
        const bY = [...QY.scripts].sort(((YY, QY) => QY.duration - YY.duration))[0];
        void 0 !== bY && this.deps.log(`join late s1 ${Math.round(bY.duration)} ms ${eY(bY)}`)
      }
      logWindow(YY, QY) {
        var bY;
        const lY = null !== (bY = YY.endedAtMs) && void 0 !== bY ? bY : performance.now(),
          HY = [null === YY.firstView ? "no first view yet" : `first view +${((YY.firstView.atMs-YY.joinMs)/1e3).toFixed(1)} s (${YY.firstView.anchor})`, `window ${((lY-YY.joinMs)/1e3).toFixed(1)} s`, `${YY.frames} frames ${Math.round(YY.durationMs)} ms, blocking ${Math.round(YY.blockingMs)}, script ${Math.round(YY.scriptMs)}`, `keys ${YY.keys.size} (other ${Math.round(YY.otherMs)} ms)`];
        null !== QY && HY.push(QY), this.deps.log(`join loafs${YY.lateStart?" (late start)":""}: ${HY.join(", ")}`);
        [...YY.keys.values()].sort(((YY, QY) => QY.ms - YY.ms)).slice(0, 5).forEach(((YY, QY) => {
          this.deps.log(`join s${QY+1} ${Math.round(YY.ms)} ms x${YY.count} ${YY.names}`)
        }))
      }
      logLongFrame(YY) {
        const QY = YY.startTime + YY.duration,
          bY = YY.renderStart > 0 ? QY - YY.renderStart : 0,
          lY = YY.styleAndLayoutStart > 0 ? QY - YY.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(YY.duration)} ms at ${Math.round(YY.startTime)} ms: blocking ${Math.round(YY.blockingDuration)}, script ${Math.round((0,pY.o)(YY))}, render ${Math.round(bY)}, style/layout ${Math.round(lY)}, ${YY.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...YY.scripts].sort(((YY, QY) => QY.duration - YY.duration)).slice(0, 3).forEach(((YY, QY) => {
          this.deps.log(`loaf s${QY+1} ${Math.round(YY.duration)} ms forced ${Math.round(YY.forcedStyleAndLayoutDuration)} ${eY(YY)}`)
        }))
      }
    }
    var LY = bY(1711);
    class mY {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = YY => {
          var QY;
          const bY = YY;
          this.add(bY.startTime, bY.duration, bY.blockingDuration, (0, pY.o)(bY)), null === (QY = this.listener) || void 0 === QY || QY.call(this, bY)
        }, this.onLongTask = YY => {
          this.add(YY.startTime, YY.duration, 0, 0)
        }, this.loafObserver = (0, LY.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, LY.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(YY) {
        this.listener = YY
      }
      drain() {
        var YY;
        null === (YY = this.loafObserver) || void 0 === YY || YY.takeRecords().forEach(this.onLongFrame)
      }
      add(YY, QY, bY, lY) {
        this.entries.set([YY, QY, bY, lY], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(YY, QY) {
        if (null === this.kind) return "long tasks n/a";
        let bY = 0,
          lY = 0,
          HY = 0,
          vY = 0;
        for (let BY = 0; BY < this.size; BY++) {
          const qY = 4 * BY,
            VY = this.entries[qY] + this.entries[qY + 1];
          VY > YY && VY <= QY + 2 && (bY++, lY += this.entries[qY + 1], HY += this.entries[qY + 2], vY += this.entries[qY + 3])
        }
        const qY = "loaf" === this.kind && bY > 0 ? ` (blocking ${HY.toFixed(0)}, script ${vY.toFixed(0)})` : "";
        return `${bY} ${this.kind} ${lY.toFixed(0)} ms${qY}`
      }
    }
    var PY = bY(37969);
    const rY = 1e4;

    function jY(YY) {
      return Math.round(YY).toString()
    }

    function cY(YY, QY) {
      return YY < 0 ? "not yet" : YY < QY ? "before the join" : `+${((YY-QY)/1e3).toFixed(1)} s`
    }
    let hY = !1,
      wY = null;

    function dY(YY, QY, bY) {
      (0, qY.j)("frame", function(YY, QY, bY, lY, HY) {
        const vY = bY.textureMs - QY.textureMs,
          qY = bY.rasterMs - QY.rasterMs,
          BY = bY.encodeMs - QY.encodeMs,
          VY = bY.modelMs - QY.modelMs,
          yY = bY.pageDraws - QY.pageDraws,
          pY = bY.modelPageDraws - QY.modelPageDraws;
        return `icons ${YY} (${cY(HY,lY)}): page ${yY+pY} drawn (models ${pY}), ${jY(vY+qY+BY+VY)} ms main thread (textures ${jY(vY)}, raster ${jY(qY)}, encode ${jY(BY)}, models ${jY(VY)}), longest piece ${jY(bY.maxMs)} ms; worker ${bY.workerDraws-QY.workerDraws} drawn, asked ${cY(bY.workerAskedMs,lY)}, started ${cY(bY.workerStartedMs,lY)}`
      }(YY, QY, (0, PY.b)(), bY, performance.now()))
    }
    var gY = bY(11960),
      zY = bY(37971);
    const iY = 250,
      uY = 40,
      OY = 240,
      WY = "ChatInput";
    let tY = !1;

    function EY(YY) {
      let QY = 0;
      return bY => {
        QY >= YY || (QY++, (0, qY.j)("frame", `${bY}${QY===YY?" (last of these lines)":""}`))
      }
    }

    function UY() {
      if (tY) return;
      tY = !0;
      const YY = EY(uY),
        QY = EY(uY),
        bY = EY(OY);
      let lY = 0,
        HY = !1,
        qY = 0,
        BY = 0,
        VY = 0,
        yY = 0,
        pY = null;

      function ZY() {
        null !== pY && (clearTimeout(pY), pY = null), 0 !== VY && (bY(`chat keys ${VY} in ${(0,vY.d)(performance.now()-yY)} ms from ${(0,vY.d)(yY)} ms`), VY = 0, BY++)
      }

      function fY() {
        let QY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        lY = performance.now(), HY = !1, qY = 0, BY = 0, YY(`chat ${QY?"already open":"opened"} at ${(0,vY.d)(lY)} ms`)
      }(0, zY.i)((() => {
        (0, zY.b)() ? fY(): function() {
          ZY();
          const YY = performance.now();
          QY(`chat closed (${HY?"sent":"not sent"}) at ${(0,vY.d)(YY)} ms: open ${(0,vY.d)(YY-lY)} ms, ${qY} keys in ${BY} batches`)
        }()
      })), (0, zY.j)((() => {
        (0, zY.b)() && (HY = !0)
      })), document.addEventListener("input", (YY => {
        (0, zY.b)() && YY.target instanceof HTMLElement && YY.target.classList.contains(WY) && (qY++, 0 === VY && (yY = performance.now(), pY = setTimeout(ZY, iY)), VY++)
      }), {
        capture: !0,
        passive: !0
      }), (0, zY.b)() && fY(!0)
    }
    var NY = bY(37976);

    function IY(YY, QY) {
      return QY < 0 || YY < QY ? YY : YY - QY
    }
    class sY {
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
        }, this.lastMs = 0, this.hidden = new NY.c, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(YY) {
        this.source = YY
      }
      start(YY) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = YY
      }
      take(YY) {
        var QY;
        const bY = [];
        if (!0 === (null === (QY = this.source) || void 0 === QY ? void 0 : QY.call(this, this.now)) && (lY = this.now, HY = this.before, lY.chunksReceived !== HY.chunksReceived || lY.chunksCancelled !== HY.chunksCancelled || lY.chunksStored !== HY.chunksStored || lY.jobsSent !== HY.jobsSent || lY.jobsDone !== HY.jobsDone || lY.jobsInFlight !== HY.jobsInFlight || lY.workersLive !== HY.workersLive || lY.workersRetired !== HY.workersRetired)) {
          bY.push(function(YY, QY) {
            const bY = [`chunks +${IY(YY.chunksReceived,QY.chunksReceived)} got`, `+${IY(YY.chunksCancelled,QY.chunksCancelled)} cancelled`];
            YY.chunksStored >= 0 && bY.push(`${YY.chunksStored} stored`);
            const lY = `jobs +${IY(YY.jobsSent,QY.jobsSent)} sent, +${IY(YY.jobsDone,QY.jobsDone)} done, ${YY.jobsInFlight} in flight`;
            return `${bY.join(", ")}; ${lY}; workers ${YY.workersLive} live, ${YY.workersRetired} retired`
          }(this.now, this.before));
          const YY = this.before;
          this.before = this.now, this.now = YY
        }
        var lY, HY;
        const vY = this.hidden.totals(YY),
          qY = vY.changes - this.hiddenBefore.changes,
          BY = vY.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((qY > 0 || BY > 0) && (bY.push((0, NY.f)({
            changes: qY,
            hiddenMs: BY
          })), this.hiddenBefore = vY), 0 === bY.length) return null;
        const VY = `load ${Math.round((YY-this.lastMs)/1e3)}s: ${bY.join("; ")}`;
        return this.lastMs = YY, VY
      }
    }
    class nY {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(YY, QY, bY) {
        this.count++, "paced" === YY ? this.paced++ : "skipped" === YY && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = QY, this.longestAhead = bY)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const YY = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${YY} other, longest ${this.longest} in ${(0,vY.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const MY = 2e4,
      aY = 5e3,
      XY = 6e4,
      TY = 250,
      RY = 10,
      SY = 6e4,
      JY = 8192;

    function kY(YY) {
      return YY.mainMs = 0, YY.renderMs = 0, YY.ticks = 0, YY.tickMs = 0, YY.rafs = 0, YY.pendingBefore = -1, YY.pendingMax = -1, YY.pendingAfter = -1, YY
    }

    function YQ() {
      return kY({})
    }
    class QQ {
      constructor() {
        this.intervals = new Float64Array(JY), this.totals = YQ(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new nY, this.shown = 0, this.dropped = 0
      }
      reset() {
        kY(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function bQ() {
      var YY, QY;
      const bY = yY.c.stack();
      return [null !== (YY = null === (QY = (0, BY.e)(bY)) || void 0 === QY ? void 0 : QY.toLowerCase()) && void 0 !== YY ? YY : null, (0, VY.s)(bY)].filter((YY => null !== YY)).join("+") || "none"
    }
    class lQ {
      constructor() {
        this.longTasks = new mY, this.loafScripts = function(YY, QY) {
          const bY = new AY({
            openMenus: QY,
            log: YY => {
              (0, qY.j)("frame", YY)
            },
            drain: () => {
              YY.drain()
            }
          });
          return "loaf" !== YY.kind || (YY.listen((YY => {
            bY.onEntry(YY)
          })), ZY.n.subscribe("gameJoined", (() => {
            bY.joined(performance.now())
          })), ZY.n.subscribe("gamePlayable", (() => {
            bY.playable(performance.now())
          })), (0, qY.y)((() => {
            bY.hide()
          })), bY.lateStart(performance.now())), bY
        }(this.longTasks, bQ), this.summary = new QQ, this.current = YQ(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = RY, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new sY, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (YY, QY, bY, HY, vY, qY) => {
          this.ahead = YY.headerWord(lY.H.Pacing) & lY.cb.AheadMask, this.frame(QY, bY, HY, vY, YY.headerWord(lY.H.RenderUs) / 1e3, YY.headerWord(lY.H.TicksRun), qY, YY.headerWord(lY.H.RenderPending))
        }, this.wasmPeekPaced = YY => {
          const QY = performance.now();
          this.frame(QY, QY, "paced", YY, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (YY, QY, bY) => {
          this.frame(YY, QY, "drawn", bY, QY - YY, 0, 0, -1)
        }, this.jsTick = YY => {
          this.current.mainMs += YY, this.current.ticks++, this.current.tickMs += YY
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const YY = performance.now();
          let QY = 0;
          for (const bY of this.waiting) {
            if (bY.dueMs > YY) {
              this.waiting[QY++] = bY;
              continue
            }
            const lY = [`long frame ${(0,vY.d)(bY.intervalMs)} ms ending at ${(0,vY.d)(bY.endMs)} ms: main ${(0,vY.d)(bY.mainMs)} (render ${(0,vY.d)(bY.renderMs)}, ${bY.ticks} ticks ${(0,vY.d)(bY.tickMs)}), outside ${(0,vY.d)(bY.intervalMs-bY.mainMs)}`, `${bY.rafs} rafs`];
            bY.pendingBefore >= 0 && lY.push(`pending ${bY.pendingBefore} -> ${bY.pendingAfter} (max ${bY.pendingMax})`), lY.push(this.longTasks.describe(bY.endMs - bY.intervalMs, bY.endMs)), (0, qY.j)("frame", lY.join("; "))
          }
          this.waiting.length = QY, QY > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - YY))
        }, this.flush = () => {
          this.flushTimer = null;
          const YY = performance.now(),
            QY = Math.round((YY - this.lastFlushMs) / 1e3);
          this.lastFlushMs = YY, this.scheduleFlush();
          if (this.logSummary(QY) || this.inGameSinceFlush) {
            const QY = this.loadLine.take(YY);
            null !== QY && (0, qY.j)("frame", QY)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(YY, QY) {
        var bY;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, qY.j)("frame", `start: ${YY} client, ${QY}, dpr ${window.devicePixelRatio}, long tasks ${null!==(bY=this.longTasks.kind)&&void 0!==bY?bY:"n/a"}; a summary each ${MY/1e3} s in game (${aY/1e3} s for the first ${XY/1e3} s), outliers over ${TY} ms`)
      }
      setLoadCounts(YY) {
        this.loadLine.setSource(YY)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const YY = performance.now() - this.startedMs < XY;
        this.flushTimer = setTimeout(this.flush, YY ? aY : MY)
      }
      frame(YY, QY, bY, lY, vY, qY, BY, VY) {
        if (!lY) return this.restart(), void(this.lastPending = VY);
        const yY = this.current;
        (0, HY.d)(bY) ? (this.lastDrawnStartMs >= 0 && (yY.pendingAfter = this.lastPending, this.closeInterval(YY - this.lastDrawnStartMs, YY)), this.lastDrawnStartMs = YY, kY(yY).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(bY, QY - this.lastDrawnStartMs, this.ahead), yY.mainMs += QY - YY, yY.renderMs += vY, yY.ticks += qY, yY.tickMs += BY, yY.pendingMax = Math.max(yY.pendingMax, VY), this.lastPending = VY, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, VY)
      }
      closeInterval(YY, QY) {
        const bY = this.summary,
          lY = this.current;
        bY.frames < JY && (bY.intervals[bY.frames] = YY), bY.frames++, bY.maxMs = Math.max(bY.maxMs, YY), (0, gY.t)(YY);
        const HY = bY.totals;
        HY.mainMs += lY.mainMs, HY.renderMs += lY.renderMs, HY.ticks += lY.ticks, HY.tickMs += lY.tickMs, HY.rafs += lY.rafs, YY > 50 && bY.slow++, YY > TY && this.outlier(YY, QY)
      }
      outlier(YY, QY) {
        const bY = Math.floor((QY - this.lastRefillMs) / SY);
        bY > 0 && (this.tokens = Math.min(RY, this.tokens + bY), this.lastRefillMs += bY * SY), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: QY,
          intervalMs: YY,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(YY) {
        const QY = this.summary,
          bY = QY.totals;
        if (0 === QY.frames) return QY.undrawn.count > 0 && (0, qY.j)("frame", `${YY}s: no frames drawn, ${QY.undrawn.describe()}; pending max ${bY.pendingMax}`), QY.undrawn.count > 0;
        const lY = QY.intervals.subarray(0, Math.min(QY.frames, JY)).sort(),
          HY = [`${QY.frames} frames, median ${(0,vY.d)((0,vY.e)(lY,.5))} p95 ${(0,vY.d)((0,vY.e)(lY,.95))} max ${(0,vY.d)(QY.maxMs)} ms, ${QY.slow} over 50, ${QY.shown+QY.dropped} over ${TY}`, `${bY.rafs} rafs, ${QY.undrawn.describe()}`, `main ${(0,vY.d)(bY.mainMs)} ms (render ${(0,vY.d)(bY.renderMs)}, ${bY.ticks} ticks ${(0,vY.d)(bY.tickMs)})`];
        return bY.pendingMax >= 0 && HY.push(`pending max ${bY.pendingMax}`), this.ahead >= 0 && HY.push(`${this.ahead} frames ahead`), HY.push(`outliers ${QY.shown} logged, ${QY.dropped} dropped`), this.loafScripts.dropped > 0 && HY.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, qY.j)("frame", `${YY}s: ${HY.join("; ")}`), !0
      }
    }
    let HQ = null;

    function vQ(YY, QY) {
      return HQ ??= new lQ, (0, gY.C)(QY.split(",", 1)[0]), hY || (hY = !0, ZY.n.subscribe("gameJoined", (() => {
        null !== wY && (clearTimeout(wY), wY = null)
      })), ZY.n.subscribe("gamePlayable", (() => {
        const YY = (0, PY.f)();
        null !== YY ? (dY("at playable", YY.atJoin, YY.joinedMs), wY = setTimeout((() => {
          wY = null, dY(rY / 1e3 + " s after playable", YY.atJoin, YY.joinedMs)
        }), rY)) : (0, qY.j)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, gY.F)(), UY(), HQ.start(YY, QY), HQ
    }
  },
  11960: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => oY,
      C: () => wY,
      F: () => CY,
      c: () => xY,
      f: () => FY,
      i: () => GY,
      j: () => uY,
      l: () => KY,
      o: () => gY,
      p: () => iY,
      t: () => PY,
      w: () => eY,
      x: () => DY
    });
    var lY = bY(18),
      HY = bY(11963),
      vY = bY(11968),
      qY = bY(1688);
    const BY = 40;
    let VY = !1,
      yY = null,
      pY = null,
      ZY = 0;

    function fY() {
      let YY = 0;
      return QY => {
        YY >= BY || (YY++, (0, qY.j)("frame", `${QY} at ${(0,vY.d)(performance.now())} ms${YY===BY?" (last of these lines)":""}`))
      }
    }

    function CY() {
      if (ZY = 0, VY) return;
      VY = !0, document.hidden && (yY = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (yY = performance.now(), pY = null) : pY = performance.now()
      }));
      const YY = fY();
      lY.n.subscribe("cameraZoomSet", (QY => {
        0 === ZY && QY > 0 ? YY(`zoom left first person (to ${QY.toFixed(1)})`) : ZY > 0 && 0 === QY && YY("zoom back to first person"), ZY = QY
      }));
      const QY = fY(),
        bY = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [HY, vY] of Object.entries(bY)) lY.n.subscribe(HY, (() => {
        QY(`emote wheel asked for (${vY})`)
      }))
    }

    function oY(YY, QY, bY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `${YY} prewarm ${QY} after ${Math.round(bY)} ms, at ${(0,vY.d)(performance.now())} ms`)
    }

    function FY(YY, QY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `chat effect prewarm scope ${YY}, worn in the room: [${QY.join(", ")}], at ${(0,vY.d)(performance.now())} ms`)
    }

    function xY(YY, QY, bY) {
      if ((0, qY.p)("frame")) {
        const lY = "menu" === bY ? "for the menu's tiles" : "for a player present";
        (0, qY.j)("frame", `chat effect prewarm drew ${YY} ${lY} after ${Math.round(QY)} ms, at ${(0,vY.d)(performance.now())} ms`)
      }
    }

    function KY(YY, QY, bY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `emote wheel drawn closed (opacity ${bY}) ${YY} after ${Math.round(QY)} ms, at ${(0,vY.d)(performance.now())} ms`)
    }

    function eY(YY, QY, bY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `join wait prewarm ${YY} ${QY} after ${Math.round(bY)} ms, at ${(0,vY.d)(performance.now())} ms`)
    }

    function DY(YY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `join wait prewarm off (${YY}), at ${(0,vY.d)(performance.now())} ms`)
    }

    function GY() {
      (0, qY.p)("frame") && (0, qY.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,vY.d)(performance.now())} ms`)
    }
    const AY = 1e3,
      LY = 5e3,
      mY = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function PY(YY) {
      var QY;
      mY.watching && (mY.frames++, mY.longestMs = Math.max(mY.longestMs, YY), null !== (QY = cY) && void 0 !== QY && QY.tailOver && zY())
    }
    let rY = "unknown",
      jY = null,
      cY = null,
      hY = 0;

    function wY(YY) {
      rY = YY
    }

    function dY(YY) {
      return YY.join(",")
    }

    function gY(YY, QY) {
      jY = {
        atMs: performance.now(),
        by: YY,
        slots: dY(QY)
      }
    }

    function zY() {
      var YY;
      const QY = cY;
      if (null === QY) return;
      cY = null, null !== QY.timer && clearTimeout(QY.timer);
      const {
        longestMs: bY,
        frames: lY
      } = mY;
      mY.watching = !1;
      const HY = performance.now(),
        VY = null !== (YY = QY.closedMs) && void 0 !== YY ? YY : HY,
        yY = `to ${Math.round(HY-VY)} ms after its close ${Math.round(VY-QY.openedMs)} ms in`,
        pY = 0 === lY ? "no drawn frames counted" : `longest frame ${(0,vY.d)(bY)} ms of ${lY}`;
      hY++, (0, qY.j)("frame", `${QY.text}; ${pY} ${yY}${hY===BY?" (last of these lines)":""}`)
    }

    function iY(YY, QY, bY) {
      if (null !== cY && null === cY.closedMs) return;
      if (zY(), !(0, qY.p)("frame") || hY >= BY) return;
      const lY = performance.now(),
        VY = (0, HY.e)(),
        ZY = [`emote wheel opened (${YY}) at ${(0,vY.d)(lY)} ms`];
      null === jY ? ZY.push("never drawn before", null === VY ? "no render loss" : "a render loss before") : ZY.push(`last drawn ${Math.round(lY-jY.atMs)} ms before (${jY.by})`, jY.slots === dY(QY) ? "slots same" : "slots changed", null !== VY && VY >= jY.atMs ? "a render loss since" : "no render loss since"), ZY.push(bY ? "face drawn afresh" : "face same", function(YY) {
        return null === yY ? "page not hidden since the frame topic started" : null === pY ? `page hidden ${Math.round(YY-yY)} ms before, not shown since` : `page last hidden ${Math.round(YY-yY)} ms before (for ${Math.round(pY-yY)} ms)`
      }(lY), `backend ${rY}`), cY = {
        openedMs: lY,
        closedMs: null,
        tailOver: !1,
        text: ZY.join(", "),
        timer: null
      }, mY.longestMs = 0, mY.frames = 0, mY.watching = !0
    }

    function uY(YY) {
      gY("open", YY);
      const QY = cY;
      null !== QY && null === QY.closedMs && (QY.closedMs = performance.now(), QY.timer = setTimeout((() => {
        QY.tailOver = !0, QY.timer = setTimeout(zY, LY)
      }), AY))
    }
  },
  7351: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY,
      e: () => yY,
      h: () => CY
    });
    var lY = bY(2305),
      HY = bY(1406);
    const vY = 300,
      qY = 2e3,
      BY = 500,
      VY = 40;

    function yY(YY) {
      const QY = YY.findLast((YY => "dialog" !== YY.kind));
      return void 0 === QY ? null : (0, HY.p)(QY)
    }

    function pY(YY) {
      const QY = (null !== YY && void 0 !== YY ? YY : "").trim().replace(/[\s=,:]+/g, ".").slice(0, VY);
      return "" === QY ? "-" : QY
    }

    function ZY(YY) {
      return YY ? "1" : "0"
    }

    function fY(YY) {
      const QY = new Map;
      let bY = 0,
        lY = YY.everythingMenu(),
        HY = YY.inGameMenu(),
        VY = "inventory" === HY && YY.chestOpen(),
        yY = null,
        fY = !1;
      const CY = lY => {
        YY.defer((() => {
          (QY => {
            if (!fY) {
              if (bY === vY) return fY = !0, void YY.log(`menu line cap reached: ${vY} lines logged this page load`);
              bY++, YY.log(QY)
            }
          })(`${lY} ${function(YY,QY){const bY=[...YY].filter((YY=>{let[,bY]=YY;return QY-bY<=qY})).sort(((YY,QY)=>QY[1]-YY[1])).map((YY=>{let[bY,lY]=YY;return`
            $ {
              bY
            }: $ {
              Math.max(0, Math.round(QY - lY))
            }
            `}));return bY.length>0?`
            recent = $ {
              bY.join(",")
            }
            `:"via=programmatic"}(QY,YY.now())} ${(()=>{const QY=YY.page();return`locked=${ZY(QY.locked)} hidden=${ZY(QY.hidden)} focus=${ZY(QY.focused)}`})()}`)
        }))
      };
      return {
        signal: bY => {
          QY.set(bY, YY.now())
        },
        everythingMenuChanged: YY => {
          const QY = lY;
          lY = YY, null === QY && null !== YY ? CY(`menu open name=${pY(YY)}`) : null !== QY && null === YY && CY(`menu close name=${pY(QY)}`)
        },
        inGameMenuChanged: QY => {
          const bY = HY;
          if (HY = QY, "inventory" === QY) return void(VY = YY.chestOpen() || null !== yY && YY.now() - yY <= BY);
          const lY = "inventory" === bY && (VY || YY.chestOpen());
          VY = !1, lY && CY(`chest close to=${pY(QY)} menu=${pY(YY.everythingMenu())} alive=${ZY(YY.alive())}`)
        },
        chestToggled: bY => {
          if (!bY) return void QY.set("serverClose", YY.now());
          yY = YY.now();
          CY(`chest open again=${ZY("inventory"===HY)}`)
        }
      }
    }

    function CY(YY) {
      return "Escape" === YY.key ? "escape" : (0, lY.i)(YY.target) ? null : "Tab" === YY.key ? "tab" : "key"
    }
  },
  37976: (YY, QY, bY) => {
    function lY(YY) {
      return `hidden ${YY.changes} changes, ${Math.round(YY.hiddenMs)} ms`
    }
    bY.d(QY, {
      c: () => HY,
      f: () => lY
    });
    class HY {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(YY) {
        this.changes++, document.hidden ? this.hiddenSinceMs = YY : this.hiddenSinceMs >= 0 && (this.hiddenMs += YY - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(YY) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? YY - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  37969: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => oY,
      f: () => CY,
      h: () => pY,
      j: () => ZY,
      l: () => VY,
      m: () => yY,
      q: () => BY
    });
    var lY = bY(1688),
      HY = bY(18);
    const vY = {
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

    function qY() {
      return (0, lY.p)("frame")
    }

    function BY(YY, QY) {
      if (!qY()) return QY();
      const bY = performance.now();
      try {
        return QY()
      } finally {
        const QY = performance.now() - bY;
        vY[YY] += QY, vY.maxMs = Math.max(vY.maxMs, QY)
      }
    }

    function VY(YY) {
      qY() && (YY ? vY.modelPageDraws++ : vY.pageDraws++)
    }

    function yY() {
      qY() && vY.workerDraws++
    }

    function pY() {
      qY() && vY.workerAskedMs < 0 && (vY.workerAskedMs = performance.now())
    }

    function ZY() {
      qY() && vY.workerStartedMs < 0 && (vY.workerStartedMs = performance.now())
    }
    let fY = null;

    function CY() {
      return fY
    }

    function oY() {
      return {
        ...vY
      }
    }
    HY.n.subscribe("gameJoined", (() => {
      qY() && (vY.maxMs = 0, fY = {
        atJoin: oY(),
        joinedMs: performance.now()
      })
    }))
  },
  11963: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      f: () => HY
    });
    let lY = null;

    function HY() {
      lY = performance.now()
    }

    function vY() {
      return lY
    }
  },
  37962: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      h: () => lY
    });
    const lY = "bloxd-wasm-joined",
      HY = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);