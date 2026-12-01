export const id = 226;
export const ids = [226];
export const modules = {
  35886: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => yx,
      d: () => TH,
      e: () => QH,
      i: () => MH,
      l: () => sH,
      p: () => jH,
      r: () => AH,
      t: () => fH,
      w: () => PH,
      z: () => mH,
      C: () => aH
    });
    var rx = Ox(295),
      Kx = Ox(17),
      hx = Ox(99),
      cx = Ox(1975),
      Jx = Ox(5514),
      tx = Ox(4249),
      Sx = Ox(4252),
      Dx = Ox(29);
    const {
      windows: ox,
      target: ix,
      stepDown: Xx,
      stepUp: Ix,
      noGain: jx,
      probe: Nx
    } = Sx.e, Ax = 1e3 / 60 * 1.08, fx = 1e3 / 55, Tx = 1e3 / 45, ax = 1e3 / 30 * .92, Px = 1e3 / 30 * 1.08;
    class zx {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(xx, Hx) {
        const Ox = xx - this.lastMs;
        this.lastMs = xx;
        const rx = function(xx) {
          if (xx <= 0 || xx > 100) return -1;
          if (xx <= Ax) return 0;
          if (xx >= fx && xx <= Tx) return 1;
          return xx >= ax && xx <= Px ? 2 : -1
        }(Ox);
        0 === rx && 2 === this.runBand && Hx && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), rx !== this.runBand && (this.runBand = rx, this.runLength = 0), rx < 0 || ++this.runLength < 3 || (0 === rx ? this.votes60++ : 1 === rx ? (this.votesMid++, this.sumMidMs += Ox) : (this.votes30++, Hx && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Wx(xx, Hx, Ox) {
      const {
        fast: rx,
        masked: Kx,
        longFrame: hx,
        paced: cx
      } = xx;
      return !hx && (rx && !cx || Hx) ? Kx && !Ox ? "hold" : "rise" : Kx ? xx.dropping ? "break" : "hold" : (hx ? rx || Hx : rx && !Ox) ? "hold" : "break"
    }
    const Yx = ox.windowMs,
      Fx = ox.settleMs,
      ux = ox.graceMs,
      dx = ox.minIntervals,
      Gx = 1e3 * dx / Yx,
      bx = Math.floor(1e4 / Yx),
      Mx = jx.backoffMs,
      Qx = jx.maxMs;
    class mx {
      constructor(xx, Hx) {
        let {
          lowest: Ox,
          startStep: rx = 0,
          noGain: Kx = null,
          upWait: hx = null,
          probeShare: cx = 0
        } = Hx;
        this.hooks = xx, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Nx.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new zx, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = ix.maxFps, this.lowest = Ox, this.probeShare = cx, this.step = Math.min(rx, Ox), this.noGain = Kx, this.climbing = this.step > 0;
        const Jx = Ox + 1;
        this.downUntilMs = new Array(Jx).fill(0), this.downBackoffMs = new Array(Jx).fill(0), this.noGainFps = new Array(Jx).fill(0), this.noGainFps[0] = null === Kx ? 0 : Kx.fps, this.keptFps = new Array(Jx).fill(0), this.lenientUpFps = new Array(Jx).fill(0), this.lenientUpAtMs = new Array(Jx).fill(0), this.upFailures = new Array(Jx).fill(0), this.upUntilMs = new Array(Jx).fill(0), this.probeFailures = new Array(Jx).fill(0), this.probeUntilMs = new Array(Jx).fill(0), null !== hx && hx.step >= 0 && hx.step < Jx && (this.upUntilMs[hx.step] = hx.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(xx, Ox && !rx), !Ox) return void this.leave(xx);
        const Kx = xx - this.lastFrameMs,
          hx = this.resizeStall(xx);
        if (Kx > 2e3 && !hx && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = xx, this.quietUntilMs = Math.max(this.quietUntilMs, xx + ux), this.graceUntilMs = xx + ux, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Kx > 500 && (this.hitch(xx), hx && (this.slowStartMs = -1)), this.lastFrameMs = xx, xx >= this.quietUntilMs && this.countWindow(xx, Hx, rx) || Hx && xx >= this.graceUntilMs && this.countSlow(xx, rx)
      }
      countWindow(xx, Hx, Ox) {
        if (this.windowStartMs < 0) return !!Hx && (this.windowStartMs = xx, this.lastDrawnMs = xx, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Ox, !1);
        if (this.windowMasked ||= Ox, !Hx) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, xx - this.lastDrawnMs), this.lastDrawnMs = xx;
        const rx = xx - this.windowStartMs;
        if (rx < Yx) return !1;
        const Kx = this.windowIntervals,
          hx = 1e3 * Kx / rx,
          cx = this.windowHeld,
          Jx = this.windowMaxIntervalMs,
          tx = this.windowMasked;
        if (this.windowStartMs = -1, Kx < dx) return !1;
        this.slowStartMs = -1;
        const Sx = this.targetFps();
        return this.decide(hx, 1, {
          fast: hx >= Sx * ix.cleanShare,
          dropping: hx < Sx * ix.dropShare,
          masked: tx,
          longFrame: Jx > ix.cleanMaxIntervalMs,
          paced: cx > ix.maxHeldFrames && hx < .999 * Sx
        }, xx), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(ix.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(xx, Hx) {
        if (this.slowStartMs < 0) return this.slowStartMs = xx, this.slowIntervals = 0, void(this.slowMasked = Hx);
        this.slowMasked ||= Hx, this.slowIntervals++;
        const Ox = xx - this.slowStartMs;
        if (Ox < 1e4) return;
        const rx = 1e3 * this.slowIntervals / Ox,
          Kx = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(xx, Hx), rx < Gx && (this.windowStartMs = -1, this.decide(rx, bx, {
          fast: !1,
          dropping: !0,
          masked: Kx,
          longFrame: !1,
          paced: !1
        }, xx))
      }
      resizeStall(xx) {
        return this.lastFrameMs - this.resizedMs <= Fx && xx - this.lastFrameMs <= 15e3
      }
      paused(xx) {
        this.refresh.frame(xx, !1), xx - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, xx + ux), this.graceUntilMs = xx + ux), this.lastFrameMs = xx, this.slowStartMs = -1, this.hitch(xx)
      }
      resized(xx) {
        this.resizedMs = xx, this.hitch(xx)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(xx) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(xx))
      }
      hitch(xx) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, xx + Fx)
      }
      left(xx) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Hx = this.phase;
        "watch" !== Hx.kind && (this.phase = {
          kind: "watch"
        }, "down" === Hx.kind && (this.downUntilMs[Hx.from] = xx + Mx, this.noGainFps[Hx.from] = 0, 0 === Hx.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, xx + Mx)
        })), this.setStep(Hx.from, 0, xx, "left"), "up" === Hx.kind && (this.climbed = Hx.fromClimbed))
      }
      decide(xx, Hx, Ox, rx) {
        const {
          dropping: Kx,
          masked: hx
        } = Ox;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: rx,
          step: this.step,
          fps: Math.round(10 * xx) / 10,
          windows: Hx,
          masked: hx,
          dropping: Kx
        });
        const cx = this.phase;
        switch (cx.kind) {
          case "watch": {
            hx || 1 !== Hx || (this.baseFps[this.baseNext] = xx, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const cx = !Kx && this.keptAfterDip(this.step) && xx >= this.keptFps[this.step] * Ix.recoverGain;
            return void this.watch(xx, Hx, Wx(Ox, cx, !1), Kx, hx, rx)
          }
          case "down": {
            if (cx.judged += Hx, cx.fpsSum += xx * Hx, cx.minFps = Math.min(cx.minFps, xx), hx || (cx.clean += Hx, cx.cleanFpsSum += xx * Hx, cx.cleanMinFps = Math.min(cx.cleanMinFps, xx)), cx.judged < Xx.judgeWindows) return;
            const Ox = cx.clean > 0 ? cx.cleanFpsSum / cx.clean : cx.fpsSum / cx.judged;
            if (Ox >= cx.fromFps * Xx.keepGain) {
              const xx = cx.clean > 0 ? cx.cleanMinFps : cx.minFps;
              this.keepDown(cx.from, cx.fromFps, Ox, Math.min(xx, cx.fromFps * Xx.keepGain), rx)
            } else this.noGainFrom(cx, Ox, rx);
            return
          }
          case "up": {
            const Hx = this.keptAfterDip(cx.from),
              Jx = Wx(Ox, Hx && !Kx, !0);
            if ("hold" === Jx && (cx.maskedHolds += hx ? 1 : 0, ++cx.holds <= Ix.trialHoldWindows)) return;
            if ("rise" !== Jx) return hx || "hold" === Jx && cx.maskedHolds > 0 ? this.spoilTrial(cx, xx, rx) : this.failTrialOf(cx, xx, rx), void(this.climbed = cx.fromClimbed);
            if (cx.fpsSum += xx, hx || (cx.cleanJudged++, cx.cleanFpsSum += xx), ++cx.judged >= Ix.trialWindows) {
              const Ox = cx.cleanJudged > 0,
                Kx = Ox ? cx.cleanFpsSum / cx.cleanJudged : cx.fpsSum / cx.judged;
              if (Hx && !this.probeBarMet(Kx, cx.baseFps)) return Ox ? this.failTrialOf(cx, xx, rx) : this.spoilTrial(cx, xx, rx), void(this.climbed = cx.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: cx.from,
                heldWindows: 0,
                below: cx.fromClimbed
              }, this.lenientUpFps[this.step] = Hx ? cx.fpsSum / cx.judged : 0, this.lenientUpAtMs[this.step] = rx, this.record(rx, xx, "up_kept")
            }
            return
          }
        }
      }
      watch(xx, Hx, Ox, rx, Kx, hx) {
        const cx = this.climbed;
        null !== cx && !rx && !Kx && ++cx.heldWindows >= Ix.heldWindows && (this.climbed = null, this.record(hx, xx, "UJ"), this.hooks.UJ(this.step)), rx ? (this.dropRun += Hx, this.dropRunFpsSum += xx * Hx, this.dropRunMasked ||= Kx, Kx || (this.dropRunClean += Hx, this.dropRunCleanFpsSum += xx * Hx)) : this.resetDropRun(), "hold" !== Ox && (this.cleanRun = "rise" === Ox ? this.cleanRun + 1 : 0), rx ? this.probeQuiet = 0 : Kx || this.probeQuiet++;
        const Jx = null !== this.climbed ? Ix : Xx;
        if (this.dropRun >= (this.dropRunMasked ? Jx.maskedWindows : Jx.dropWindows)) {
          const Hx = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            Ox = this.dropRunClean >= Xx.dropWindows && Hx < this.noGainFps[this.step] * jx.heavierShare;
          this.resetDropRun();
          const rx = this.climbed;
          return void(null !== rx ? (this.failUp(this.step, rx.from, xx, hx), this.climbed = rx.below) : this.step < this.lowest && (Ox || this.waitOver(hx)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Hx,
            early: !this.waitOver(hx),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Hx, hx, "down")))
        }
        const tx = this.step - 1;
        tx < 0 || hx < this.upUntilMs[tx] || (this.cleanRun >= (this.climbing ? Ix.climbWindows : Ix.cleanWindows) ? this.tryUp(xx, hx, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Nx.windows && this.baseCount > 0 && hx >= this.probeUntilMs[tx] && this.tryUp(xx, hx, "probe"))
      }
      tryUp(xx, Hx, Ox) {
        const rx = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: rx,
          probe: "probe" === Ox,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, xx, Hx, Ox)
      }
      probeBarMet(xx, Hx) {
        return 0 === this.probeShare || 0 === Hx || xx >= Math.min(Hx, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const xx = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((xx, Hx) => xx - Hx)),
          Hx = xx.length >> 1;
        return 0 === xx.length ? 0 : xx.length % 2 === 1 ? xx[Hx] : (xx[Hx - 1] + xx[Hx]) / 2
      }
      waitOver(xx) {
        return !(0 === this.step && null !== this.noGain && xx < this.noGain.untilMs) && xx >= this.downUntilMs[this.step]
      }
      keptAfterDip(xx) {
        return this.keptFps[xx] > 0
      }
      keepDown(xx, Hx, Ox, rx, Kx) {
        this.watchAt(this.step), this.keptFps[this.step] = rx;
        const hx = this.lenientUpFps[xx];
        hx > 0 && Kx - this.lenientUpAtMs[xx] < Ix.lenientFailMs && Hx * Ix.recoverGain >= hx && this.failTrial(xx, Kx), this.downBackoffMs[xx] = 0, this.noGainFps[xx] = 0, this.record(Kx, Ox, "down_kept"), 0 === xx && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Wo(this.step)
      }
      noGainFrom(xx, Hx, Ox) {
        var rx, Kx;
        let {
          from: hx,
          fromFps: cx,
          early: Jx
        } = xx;
        const tx = 0 === hx ? null !== (rx = null === (Kx = this.noGain) || void 0 === Kx ? void 0 : Kx.backoffMs) && void 0 !== rx ? rx : 0 : this.downBackoffMs[hx],
          Sx = 0 === tx ? Mx : Jx ? tx : Math.min(2 * tx, Qx),
          Dx = Math.max(cx, Hx);
        this.downBackoffMs[hx] = Sx, this.downUntilMs[hx] = Ox + Sx, this.noGainFps[hx] = Dx, 0 === hx && (this.noGain = {
          untilMs: Ox + Sx,
          backoffMs: Sx,
          fps: Dx
        }, this.hooks.noGain(this.noGain)), this.watchAt(hx), this.setStep(hx, Hx, Ox, "no_gain")
      }
      spoilTrial(xx, Hx, Ox) {
        xx.probe && (this.probeUntilMs[this.step] = Ox + Ix.failWaitsMs[0]), this.watchAt(xx.from), this.setStep(xx.from, Hx, Ox, "spoiled")
      }
      failTrialOf(xx, Hx, Ox) {
        if (!xx.probe) return void this.failUp(this.step, xx.from, Hx, Ox);
        const rx = Ix.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Ox + rx[Math.min(++this.probeFailures[this.step], rx.length) - 1], this.watchAt(xx.from), this.setStep(xx.from, Hx, Ox, "up_failed")
      }
      failUp(xx, Hx, Ox, rx) {
        this.failTrial(xx, rx), this.watchAt(Hx), this.setStep(Hx, Ox, rx, "up_failed")
      }
      failTrial(xx, Hx) {
        this.climbing = !1, this.lenientUpFps[xx] = 0;
        const Ox = Ix.failWaitsMs;
        this.upUntilMs[xx] = Hx + Ox[Math.min(++this.upFailures[xx], Ox.length) - 1], this.hooks.upFailed(xx)
      }
      watchAt(xx) {
        this.phase = {
          kind: "watch"
        }, this.climbed = xx === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(xx, Hx, Ox, rx) {
        const Kx = xx !== this.step;
        Kx && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = xx, this.record(Ox, Hx, rx), Kx && (this.slowStartMs = -1, this.resized(Ox), this.hooks.changed(xx))
      }
      record(xx, Hx, Ox) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: xx,
          step: this.step,
          fps: Math.round(10 * Hx) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Ox
        })
      }
    }
    var sx = Ox(35888),
      nx = Ox(4255),
      lx = Ox(4648),
      ex = Ox(35895);
    const px = "autoGraphics",
      Ex = "autoGraphicsProbe",
      Rx = 6048e5,
      Ux = "startScale";

    function qx() {
      return (0, tx.U)(Kx.b.get("clientEscMenuOptions").pixelScale) * (0, tx.O)()
    }

    function Lx() {
      return (0, tx.A)(qx())
    }
    let Vx = null;

    function wx() {
      if (null === Vx) {
        const xx = new URLSearchParams(window.location.search).get("stepProbe"),
          Hx = Number(null !== xx && void 0 !== xx ? xx : ""),
          {
            keepShare: Ox,
            weakKeepShare: rx
          } = Sx.e.probe;
        Vx = 1 === Hx ? (0, nx.h)() ? rx : Ox : Hx > .5 && Hx < 1 ? Hx : 0, null !== xx && 0 !== Hx && 0 === Vx && console.warn(`?stepProbe=${xx} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return Vx
    }

    function Bx() {
      return wx() > 0 ? Ex : px
    }

    function Zx() {
      const xx = Dx.g.getItem(Bx());
      return "object" !== typeof xx || null === xx || "string" !== typeof xx.gpu ? null : xx
    }

    function gx(xx) {
      return {
        untilEpochMs: Date.now() + (xx.untilMs - performance.now()),
        backoffMs: xx.backoffMs,
        fps: xx.fps
      }
    }

    function Cx(xx) {
      return void 0 === xx || "number" !== typeof xx.fps ? null : {
        untilMs: performance.now() + (xx.untilEpochMs - Date.now()),
        backoffMs: xx.backoffMs,
        fps: xx.fps
      }
    }
    let kx = null;

    function yx() {
      if (null === kx) {
        const xx = new URLSearchParams(window.location.search).get("msaa");
        kx = Kx.b.get("clientEscMenuOptions").antiAliasing && ("0" === xx || "1" !== xx && !(0, Jx.d)("antiAliasing") && (0, nx.h)())
      }
      return kx
    }

    function vx(xx) {
      const Hx = "number" === typeof xx ? Date.now() - xx : -1;
      return Hx >= 0 && Hx < Rx
    }
    let xH = null;

    function HH() {
      return xH ??= (0, hx.getDeviceDefaultPixelScale)(), OH(xH)
    }

    function OH(xx) {
      const Hx = Kx.b.get("clientEscMenuOptions");
      return Hx.pixelSmoothing && !(0, Jx.d)("pixelScale") && Hx.pixelScale === xx
    }
    let rH = null,
      KH = 0;

    function hH() {
      if (null === rH || KH !== qx()) {
        var xx;
        KH = qx();
        const Hx = Number(null !== (xx = new URLSearchParams(window.location.search).get(Ux)) && void 0 !== xx ? xx : ""),
          Ox = Lx();
        if (Hx > 0 && Hx <= 1) rH = (0, tx.L)(Ox, Ox[0] / Hx);
        else {
          const xx = Zx(),
            Hx = cH(Ox, qx()),
            rx = !(0, nx.m)() && vx(null === xx || void 0 === xx ? void 0 : xx.heldAt) && (null === xx || void 0 === xx ? void 0 : xx.heldTarget) === qx() ? null === xx || void 0 === xx ? void 0 : xx.heldN : void 0;
          rH = "number" === typeof rx ? Math.min(Hx, (0, tx.L)(Ox, rx)) : Hx
        }
      }
      return rH
    }

    function cH(xx, Hx) {
      return (0, tx.L)(xx, (0, tx.N)(Hx))
    }

    function JH(xx, Hx, Ox) {
      const rx = xx.length - 1;
      return !(0, hx.isMobile)() || wx() > 0 && (0, nx.h)() ? rx : Math.min(rx, Math.max(Ox, cH(xx, Hx) + Sx.e.pixels.mobileRungsBelowStart))
    }

    function tH(xx, Hx) {
      var Ox;
      const rx = Hx.indexOf(null !== (Ox = xx.failedUpN) && void 0 !== Ox ? Ox : -1);
      return rx >= 0 && vx(xx.failedUpAt) ? {
        step: rx,
        untilMs: performance.now() + Sx.e.stepUp.failWaitsMs[0]
      } : null
    }
    let SH = null,
      DH = !1,
      oH = "";
    const iH = new Set;

    function XH() {
      for (const xx of iH) xx()
    }

    function IH() {
      return DH ? null : (YH(), null === SH ? (null !== xH || null !== (0, hx.peekGpuVendor)() ? HH() : OH(1)) ? hH() : null : HH() ? SH.currentStep() : null)
    }

    function jH() {
      const xx = IH();
      if (null === xx) return null;
      const Hx = Lx(),
        Ox = Hx[Math.min(xx, Hx.length - 1)];
      return Ox === NH() ? null : Ox
    }

    function NH() {
      return (0, tx.F)(Kx.b.get("clientEscMenuOptions").pixelScale, (0, tx.O)())
    }

    function AH() {
      return null !== SH && null !== jH()
    }

    function fH() {
      if (null === SH) return !1;
      const xx = jH();
      return null !== xx && xx > NH()
    }

    function TH() {
      XH()
    }

    function aH(xx) {
      return iH.add(xx), () => {
        iH.delete(xx)
      }
    }

    function PH(xx, Hx, Ox) {
      var Kx;
      if (null !== SH || DH || (0, nx.m)()) return;
      const hx = (0, sx.b)(xx, Hx, Ox);
      null !== hx && ((0, nx.o)(hx.vendor), "" !== hx.renderer && (0, rx.o)(hx.vendor, hx.renderer)), oH = `${xx}:${(null===hx||void 0===hx?void 0:hx.renderer)||(null===hx||void 0===hx?void 0:hx.vendor)||""}`, (null === (Kx = Zx()) || void 0 === Kx ? void 0 : Kx.gpu) !== oH && (Dx.g.setItem(Bx(), {
        gpu: oH
      }), rH = null), WH(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var xx;
          null === (xx = SH) || void 0 === xx || xx.hidden()
        } catch (Hx) {
          mH(), console.error("The quality steps stopped", Hx)
        }
      }))
    }
    let zH = 0;

    function WH() {
      var xx;
      const Hx = null !== (xx = Zx()) && void 0 !== xx ? xx : {
          gpu: oH
        },
        Ox = Lx();
      zH = qx();
      const rx = hH();
      SH = new mx({
          changed: XH,
          Wo: () => {
            FH({
              heldN: void 0
            })
          },
          UJ: xx => {
            var Hx;
            const Ox = Lx()[xx],
              rx = {
                heldN: Ox,
                heldAt: Date.now(),
                heldTarget: qx()
              };
            (null === (Hx = Zx()) || void 0 === Hx ? void 0 : Hx.failedUpN) === Ox && (rx.failedUpN = void 0), FH(rx)
          },
          upFailed: xx => {
            FH({
              failedUpN: Lx()[xx],
              failedUpAt: Date.now()
            })
          },
          noGain: xx => {
            FH({
              noGain: null === xx ? void 0 : gx(xx)
            })
          }
        }, {
          lowest: JH(Ox, zH, rx),
          startStep: rx,
          noGain: Cx(Hx.noGain),
          upWait: tH(Hx, Ox),
          probeShare: wx()
        }),
        function(xx) {
          const Hx = {
            get step() {
              return xx.currentStep()
            },
            get n() {
              var xx;
              return null !== (xx = jH()) && void 0 !== xx ? xx : NH()
            },
            get scale() {
              var xx;
              return Lx()[0] / (null !== (xx = jH()) && void 0 !== xx ? xx : NH())
            },
            get msaaOff() {
              return yx()
            },
            get probeShare() {
              return wx()
            },
            log: xx.log,
            windows: xx.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Hx,
            configurable: !0
          })
        }(SH), XH()
    }

    function YH() {
      null !== SH && qx() !== zH && (rH = null, WH())
    }

    function FH(xx) {
      Dx.g.setItem(Bx(), {
        ...Zx(),
        ...xx,
        gpu: oH
      })
    }
    let uH = 0,
      dH = 0,
      GH = 0,
      bH = !1;

    function MH() {
      uH++
    }

    function QH(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      YH(), null !== SH && (xx - GH >= 1e3 && (bH = uH - dH > Sx.e.sceneChange.meshesPerSecond, dH = uH, GH = xx), ex.b.isHeld() || lx.d.isHeld() ? SH.paused(xx) : SH.frame(xx, Hx, Ox && !document.hidden && HH(), bH || rx > 0 || (0, cx.j)()))
    }

    function mH() {
      if (!DH) {
        DH = !0, null !== SH && (SH = null, FH({
          noGain: void 0
        }));
        try {
          XH()
        } catch (xx) {
          console.error("The quality steps' resize to the player's n failed", xx)
        }
      }
    }

    function sH() {
      var xx;
      null === (xx = SH) || void 0 === xx || xx.resized(performance.now())
    }
  },
  35888: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(99),
      Kx = Ox(136);

    function hx(xx, Hx, Ox) {
      if ("webgpu" === xx) return Ox ? ((0, rx.seedGpuVendor)(Ox), {
        vendor: Ox,
        renderer: ""
      }) : null;
      try {
        const Ox = function(xx, Hx) {
          if ("transferControlToOffscreen" in Hx) return "webgl" === xx ? Hx.getContext("webgl2") : Hx.getContext("webgl");
          return Hx.getContext("webgl2")
        }(xx, Hx);
        "webgl" === xx && Ox && (0, Kx.B)(Ox);
        const hx = null === Ox || void 0 === Ox ? void 0 : Ox.getExtension("WEBGL_debug_renderer_info");
        if (Ox && hx) {
          const xx = String(Ox.getParameter(hx.UNMASKED_VENDOR_WEBGL)),
            Hx = String(Ox.getParameter(hx.UNMASKED_RENDERER_WEBGL));
          return (0, rx.seedGpuVendor)(xx), (0, Kx.G)(xx, Hx), {
            vendor: xx,
            renderer: Hx
          }
        }
        Ox && (0, Kx.G)(String(Ox.getParameter(Ox.VENDOR)), String(Ox.getParameter(Ox.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);