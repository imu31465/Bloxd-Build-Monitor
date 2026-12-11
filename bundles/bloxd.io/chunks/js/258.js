export const id = 258;
export const ids = [258];
export const modules = {
  37380: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => EE,
      d: () => tE,
      h: () => lE,
      l: () => IE,
      m: () => UE,
      n: () => dE,
      o: () => aE,
      q: () => RE,
      s: () => bE,
      v: () => yE,
      w: () => AE
    });
    var Kx = Hx(911),
      rx = Hx(25),
      vx = Hx(113),
      Bx = Hx(1987),
      ox = Hx(6368),
      fx = Hx(5400),
      cx = Hx(5408),
      Tx = Hx(5526),
      px = Hx(5517),
      hx = Hx(42);
    const {
      windows: Px,
      target: Zx,
      stepDown: jx,
      stepUp: Yx,
      noGain: Sx,
      probe: dx
    } = cx.c, Gx = 1e3 / 60 * 1.08, ux = 1e3 / 55, ax = 1e3 / 45, Rx = 1e3 / 30 * .92, tx = 1e3 / 30 * 1.08;
    class Ax {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(xx, Ex) {
        const Hx = xx - this.lastMs;
        this.lastMs = xx;
        const Kx = function(xx) {
          if (xx <= 0 || xx > 100) return -1;
          if (xx <= Gx) return 0;
          if (xx >= ux && xx <= ax) return 1;
          return xx >= Rx && xx <= tx ? 2 : -1
        }(Hx);
        0 === Kx && 2 === this.runBand && Ex && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Kx !== this.runBand && (this.runBand = Kx, this.runLength = 0), Kx < 0 || ++this.runLength < 3 || (0 === Kx ? this.votes60++ : 1 === Kx ? (this.votesMid++, this.sumMidMs += Hx) : (this.votes30++, Ex && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function bx(xx, Ex, Hx) {
      const {
        fast: Kx,
        masked: rx,
        longFrame: vx,
        paced: Bx
      } = xx;
      return !vx && (Kx && !Bx || Ex) ? rx && !Hx ? "hold" : "rise" : rx ? xx.dropping ? "break" : "hold" : (vx ? Kx || Ex : Kx && !Hx) ? "hold" : "break"
    }
    const Qx = Px.windowMs,
      nx = Px.settleMs,
      wx = Px.graceMs,
      Dx = Px.minIntervals,
      Fx = 1e3 * Dx / Qx,
      Xx = Math.floor(1e4 / Qx),
      qx = Sx.backoffMs,
      gx = Sx.maxMs;
    class Vx {
      constructor(xx, Ex) {
        let {
          lowest: Hx,
          startStep: Kx = 0,
          noGain: rx = null,
          storesNoGain: vx = !0,
          upWait: Bx = null,
          probeShare: ox = 0,
          fpsCap: fx = null
        } = Ex;
        this.hooks = xx, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(dx.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Ax, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(Zx.maxFps, null !== fx && void 0 !== fx ? fx : Zx.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Hx, this.probeShare = ox, this.step = Math.min(Kx, Hx), this.storesNoGain = vx, this.noGain = vx ? rx : null, this.climbing = this.step > 0;
        const cx = Hx + 1;
        this.downUntilMs = new Array(cx).fill(0), this.downBackoffMs = new Array(cx).fill(0), this.noGainFps = new Array(cx).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(cx).fill(0), this.lenientUpFps = new Array(cx).fill(0), this.lenientUpAtMs = new Array(cx).fill(0), this.upFailures = new Array(cx).fill(0), this.upUntilMs = new Array(cx).fill(0), this.probeFailures = new Array(cx).fill(0), this.probeUntilMs = new Array(cx).fill(0), null !== Bx && Bx.step >= 0 && Bx.step < cx && (this.upUntilMs[Bx.step] = Bx.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(xx, Hx && !Kx), !Hx) return void this.leave(xx);
        const rx = xx - this.lastFrameMs,
          vx = this.resizeStall(xx);
        if (rx > 2e3 && !vx && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = xx, this.quietUntilMs = Math.max(this.quietUntilMs, xx + wx), this.graceUntilMs = xx + wx, this.windowStartMs = -1, void(this.slowStartMs = -1);
        rx > 500 && (this.hitch(xx), vx && (this.slowStartMs = -1)), this.lastFrameMs = xx, xx >= this.quietUntilMs && this.countWindow(xx, Ex, Kx) || Ex && xx >= this.graceUntilMs && this.countSlow(xx, Kx)
      }
      countWindow(xx, Ex, Hx) {
        if (this.windowStartMs < 0) return !!Ex && (this.windowStartMs = xx, this.lastDrawnMs = xx, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Hx, !1);
        if (this.windowMasked ||= Hx, !Ex) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, xx - this.lastDrawnMs), this.lastDrawnMs = xx;
        const Kx = xx - this.windowStartMs;
        if (Kx < Qx) return !1;
        const rx = this.windowIntervals,
          vx = 1e3 * rx / Kx,
          Bx = this.windowHeld,
          ox = this.windowMaxIntervalMs,
          fx = this.windowMasked;
        if (this.windowStartMs = -1, rx < Dx) return !1;
        this.slowStartMs = -1;
        const cx = this.targetFps();
        return this.decide(vx, 1, {
          fast: vx >= cx * Zx.cleanShare,
          dropping: vx < cx * Zx.dropShare,
          masked: fx,
          longFrame: ox > Zx.cleanMaxIntervalMs,
          paced: Bx > Zx.maxHeldFrames && vx < .999 * cx
        }, xx), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(xx, Ex) {
        if (this.slowStartMs < 0) return this.slowStartMs = xx, this.slowIntervals = 0, void(this.slowMasked = Ex);
        this.slowMasked ||= Ex, this.slowIntervals++;
        const Hx = xx - this.slowStartMs;
        if (Hx < 1e4) return;
        const Kx = 1e3 * this.slowIntervals / Hx,
          rx = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(xx, Ex), Kx < Fx && (this.windowStartMs = -1, this.decide(Kx, Xx, {
          fast: !1,
          dropping: !0,
          masked: rx,
          longFrame: !1,
          paced: !1
        }, xx))
      }
      resizeStall(xx) {
        return this.lastFrameMs - this.resizedMs <= nx && xx - this.lastFrameMs <= 15e3
      }
      paused(xx) {
        this.refresh.frame(xx, !1), xx - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, xx + wx), this.graceUntilMs = xx + wx), this.lastFrameMs = xx, this.slowStartMs = -1, this.hitch(xx)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, xx + nx)
      }
      left(xx) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Ex = this.phase;
        "watch" !== Ex.kind && (this.phase = {
          kind: "watch"
        }, "down" === Ex.kind && (this.downUntilMs[Ex.from] = xx + qx, this.noGainFps[Ex.from] = 0, 0 === Ex.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, xx + qx)
        })), this.setStep(Ex.from, 0, xx, "left"), "up" === Ex.kind && (this.climbed = Ex.fromClimbed))
      }
      decide(xx, Ex, Hx, Kx) {
        const {
          dropping: rx,
          masked: vx
        } = Hx;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Kx,
          step: this.step,
          fps: Math.round(10 * xx) / 10,
          windows: Ex,
          masked: vx,
          dropping: rx
        });
        const Bx = this.phase;
        switch (Bx.kind) {
          case "watch": {
            vx || 1 !== Ex || (this.baseFps[this.baseNext] = xx, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Bx = !rx && this.keptAfterDip(this.step) && xx >= this.keptFps[this.step] * Yx.recoverGain;
            return void this.watch(xx, Ex, bx(Hx, Bx, !1), rx, vx, Kx)
          }
          case "down": {
            if (Bx.judged += Ex, Bx.fpsSum += xx * Ex, Bx.minFps = Math.min(Bx.minFps, xx), vx || (Bx.clean += Ex, Bx.cleanFpsSum += xx * Ex, Bx.cleanMinFps = Math.min(Bx.cleanMinFps, xx)), Bx.judged < jx.judgeWindows) return;
            const Hx = Bx.clean > 0 ? Bx.cleanFpsSum / Bx.clean : Bx.fpsSum / Bx.judged;
            if (Hx >= Bx.fromFps * jx.keepGain) {
              const xx = Bx.clean > 0 ? Bx.cleanMinFps : Bx.minFps;
              this.keepDown(Bx.from, Bx.fromFps, Hx, Math.min(xx, Bx.fromFps * jx.keepGain), Kx)
            } else this.noGainFrom(Bx, Hx, Kx);
            return
          }
          case "up": {
            const Ex = this.keptAfterDip(Bx.from),
              ox = bx(Hx, Ex && !rx, !0);
            if ("hold" === ox && (Bx.maskedHolds += vx ? 1 : 0, ++Bx.holds <= Yx.trialHoldWindows)) return;
            if ("rise" !== ox) return vx || "hold" === ox && Bx.maskedHolds > 0 ? this.spoilTrial(Bx, xx, Kx) : this.failTrialOf(Bx, xx, Kx), void(this.climbed = Bx.fromClimbed);
            if (Bx.fpsSum += xx, vx || (Bx.cleanJudged++, Bx.cleanFpsSum += xx), ++Bx.judged >= Yx.trialWindows) {
              const Hx = Bx.cleanJudged > 0,
                rx = Hx ? Bx.cleanFpsSum / Bx.cleanJudged : Bx.fpsSum / Bx.judged;
              if (Ex && !this.probeBarMet(rx, Bx.baseFps)) return Hx ? this.failTrialOf(Bx, xx, Kx) : this.spoilTrial(Bx, xx, Kx), void(this.climbed = Bx.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Bx.from,
                heldWindows: 0,
                below: Bx.fromClimbed
              }, this.lenientUpFps[this.step] = Ex ? Bx.fpsSum / Bx.judged : 0, this.lenientUpAtMs[this.step] = Kx, this.record(Kx, xx, "up_kept")
            }
            return
          }
        }
      }
      watch(xx, Ex, Hx, Kx, rx, vx) {
        const Bx = this.climbed;
        null !== Bx && !Kx && !rx && ++Bx.heldWindows >= Yx.heldWindows && (this.climbed = null, this.record(vx, xx, "held"), this.hooks.held(this.step)), Kx ? (this.dropRun += Ex, this.dropRunFpsSum += xx * Ex, this.dropRunMasked ||= rx, rx || (this.dropRunClean += Ex, this.dropRunCleanFpsSum += xx * Ex)) : this.resetDropRun(), "hold" !== Hx && (this.cleanRun = "rise" === Hx ? this.cleanRun + 1 : 0), Kx ? this.probeQuiet = 0 : rx || this.probeQuiet++;
        const ox = null !== this.climbed ? Yx : jx;
        if (this.dropRun >= (this.dropRunMasked ? ox.maskedWindows : ox.dropWindows)) {
          const Ex = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            Hx = this.dropRunClean >= jx.dropWindows && Ex < this.noGainFps[this.step] * Sx.heavierShare;
          this.resetDropRun();
          const Kx = this.climbed;
          return void(null !== Kx ? (this.failUp(this.step, Kx.from, xx, vx), this.climbed = Kx.below) : this.step < this.lowest && (Hx || this.waitOver(vx)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Ex,
            early: !this.waitOver(vx),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Ex, vx, "down")))
        }
        const fx = this.step - 1;
        fx < 0 || vx < this.upUntilMs[fx] || (this.cleanRun >= (this.climbing ? Yx.climbWindows : Yx.cleanWindows) ? this.tryUp(xx, vx, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= dx.windows && this.baseCount > 0 && vx >= this.probeUntilMs[fx] && this.tryUp(xx, vx, "probe"))
      }
      tryUp(xx, Ex, Hx) {
        const Kx = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Kx,
          probe: "probe" === Hx,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, xx, Ex, Hx)
      }
      probeBarMet(xx, Ex) {
        return 0 === this.probeShare || 0 === Ex || xx >= Math.min(Ex, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const xx = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((xx, Ex) => xx - Ex)),
          Ex = xx.length >> 1;
        return 0 === xx.length ? 0 : xx.length % 2 === 1 ? xx[Ex] : (xx[Ex - 1] + xx[Ex]) / 2
      }
      waitOver(xx) {
        return !(0 === this.step && null !== this.noGain && xx < this.noGain.untilMs) && xx >= this.downUntilMs[this.step]
      }
      keptAfterDip(xx) {
        return this.keptFps[xx] > 0
      }
      keepDown(xx, Ex, Hx, Kx, rx) {
        this.watchAt(this.step), this.keptFps[this.step] = Kx;
        const vx = this.lenientUpFps[xx];
        vx > 0 && rx - this.lenientUpAtMs[xx] < Yx.lenientFailMs && Ex * Yx.recoverGain >= vx && this.failTrial(xx, rx), this.downBackoffMs[xx] = 0, this.noGainFps[xx] = 0, this.record(rx, Hx, "down_kept"), 0 === xx && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Ap(this.step)
      }
      noGainFrom(xx, Ex, Hx) {
        var Kx, rx;
        let {
          from: vx,
          fromFps: Bx,
          early: ox
        } = xx;
        const fx = 0 === vx && this.storesNoGain,
          cx = fx ? null !== (Kx = null === (rx = this.noGain) || void 0 === rx ? void 0 : rx.backoffMs) && void 0 !== Kx ? Kx : 0 : this.downBackoffMs[vx],
          Tx = 0 === cx ? qx : ox ? cx : Math.min(2 * cx, gx),
          px = Math.max(Bx, Ex);
        this.downBackoffMs[vx] = Tx, this.downUntilMs[vx] = Hx + Tx, this.noGainFps[vx] = px, fx && (this.noGain = {
          untilMs: Hx + Tx,
          backoffMs: Tx,
          fps: px
        }, this.hooks.noGain(this.noGain)), this.watchAt(vx), this.setStep(vx, Ex, Hx, "no_gain")
      }
      spoilTrial(xx, Ex, Hx) {
        xx.probe && (this.probeUntilMs[this.step] = Hx + Yx.failWaitsMs[0]), this.watchAt(xx.from), this.setStep(xx.from, Ex, Hx, "spoiled")
      }
      failTrialOf(xx, Ex, Hx) {
        if (!xx.probe) return void this.failUp(this.step, xx.from, Ex, Hx);
        const Kx = Yx.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Hx + Kx[Math.min(++this.probeFailures[this.step], Kx.length) - 1], this.watchAt(xx.from), this.setStep(xx.from, Ex, Hx, "up_failed")
      }
      failUp(xx, Ex, Hx, Kx) {
        this.failTrial(xx, Kx), this.watchAt(Ex), this.setStep(Ex, Hx, Kx, "up_failed")
      }
      failTrial(xx, Ex) {
        this.climbing = !1, this.lenientUpFps[xx] = 0;
        const Hx = Yx.failWaitsMs;
        this.upUntilMs[xx] = Ex + Hx[Math.min(++this.upFailures[xx], Hx.length) - 1], this.hooks.upFailed(xx)
      }
      watchAt(xx) {
        this.phase = {
          kind: "watch"
        }, this.climbed = xx === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(xx, Ex, Hx, Kx) {
        const rx = xx !== this.step;
        rx && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = xx, this.record(Hx, Ex, Kx), rx && (this.slowStartMs = -1, this.resized(Hx), this.hooks.changed(xx))
      }
      record(xx, Ex, Hx) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: xx,
          step: this.step,
          fps: Math.round(10 * Ex) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Hx
        })
      }
    }
    var Ix = Hx(37388),
      lx = Hx(2879),
      yx = Hx(5577),
      Ux = Hx(6353);
    const kx = "autoGraphics",
      Mx = "autoGraphicsProbe",
      Jx = 6048e5,
      ex = "startScale";

    function mx() {
      return (0, fx.F)(rx.d.get("clientEscMenuOptions").pixelScale) * (0, fx.A)()
    }

    function Lx() {
      const xx = mx(),
        Ex = (0, fx.o)(xx);
      return (0, px.d)() ? function(xx, Ex) {
        const Hx = cE(xx, Ex) + 1;
        return xx.slice(Hx < xx.length ? Hx : 0)
      }(Ex, xx) : null === (0, px.i)() ? Ex : Ex.slice(cE(Ex, xx))
    }
    let Ox = null;

    function Wx() {
      if (null === Ox) {
        const xx = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Ex,
            weakKeepShare: Hx
          } = cx.c.probe;
        if (null === xx) Ox = {
          share: (0, Tx.i)() ? Hx : 0,
          byUrl: !1
        };
        else {
          const Kx = Number(xx),
            rx = 1 === Kx ? (0, lx.f)() ? Hx : Ex : Kx > .5 && Kx < 1 ? Kx : 0;
          0 !== Kx && 0 === rx && console.warn(`?stepProbe=${xx} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ox = {
            share: rx,
            byUrl: rx > 0
          }
        }
      }
      return Ox
    }

    function ix() {
      return Wx().share
    }

    function zx() {
      return Wx().byUrl ? Mx : kx
    }

    function Nx() {
      const xx = hx.j.getItem(zx());
      return "object" !== typeof xx || null === xx || "string" !== typeof xx.gpu ? null : xx
    }

    function Cx(xx) {
      return {
        untilEpochMs: Date.now() + (xx.untilMs - performance.now()),
        backoffMs: xx.backoffMs,
        fps: xx.fps
      }
    }

    function sx(xx) {
      return void 0 === xx || "number" !== typeof xx.fps ? null : {
        untilMs: performance.now() + (xx.untilEpochMs - Date.now()),
        backoffMs: xx.backoffMs,
        fps: xx.fps
      }
    }
    let xE = null;

    function EE() {
      if (null === xE) {
        const xx = new URLSearchParams(window.location.search).get("msaa");
        xE = rx.d.get("clientEscMenuOptions").antiAliasing && ("0" === xx || "1" !== xx && !(0, ox.e)("antiAliasing") && (0, lx.f)())
      }
      return xE
    }

    function HE(xx) {
      const Ex = "number" === typeof xx ? Date.now() - xx : -1;
      return Ex >= 0 && Ex < Jx
    }
    let KE = null;

    function rE() {
      return KE ??= (0, vx.getDeviceDefaultPixelScale)(), vE(KE)
    }

    function vE(xx) {
      const Ex = rx.d.get("clientEscMenuOptions");
      return Ex.pixelSmoothing && !(0, ox.e)("pixelScale") && Ex.pixelScale === xx
    }
    let BE = null,
      oE = 0;

    function fE() {
      if (null === BE || oE !== mx()) {
        var xx;
        oE = mx();
        const Ex = Number(null !== (xx = new URLSearchParams(window.location.search).get(ex)) && void 0 !== xx ? xx : ""),
          Hx = Lx();
        if (Ex > 0 && Ex <= 1) BE = (0, fx.w)(Hx, Hx[0] / Ex);
        else {
          const xx = Nx(),
            Ex = cE(Hx, mx()),
            Kx = !(0, lx.l)() && HE(null === xx || void 0 === xx ? void 0 : xx.heldAt) && (null === xx || void 0 === xx ? void 0 : xx.heldTarget) === mx() ? null === xx || void 0 === xx ? void 0 : xx.heldN : void 0;
          BE = "number" === typeof Kx ? Math.min(Ex, (0, fx.w)(Hx, Kx)) : Ex
        }
      }
      return BE
    }

    function cE(xx, Ex) {
      return (0, fx.w)(xx, (0, fx.y)(Ex))
    }

    function TE(xx, Ex, Hx) {
      const Kx = xx.length - 1;
      return !(0, vx.isMobile)() || ix() > 0 && ((0, lx.f)() || (0, Tx.i)()) ? Kx : Math.min(Kx, Math.max(Hx, cE(xx, Ex) + cx.c.pixels.mobileRungsBelowStart))
    }

    function pE(xx, Ex) {
      var Hx;
      const Kx = Ex.indexOf(null !== (Hx = xx.failedUpN) && void 0 !== Hx ? Hx : -1);
      return Kx >= 0 && HE(xx.failedUpAt) ? {
        step: Kx,
        untilMs: performance.now() + cx.c.stepUp.failWaitsMs[0]
      } : null
    }
    let hE = null,
      PE = !1,
      ZE = "";
    const jE = new Set;

    function YE() {
      for (const xx of jE) xx()
    }

    function SE() {
      return PE ? null : (DE(), null === hE ? (null !== KE || null !== (0, vx.peekGpuVendor)() ? rE() : vE(1)) ? fE() : null : rE() ? hE.currentStep() : null)
    }

    function dE() {
      const xx = SE();
      if (null === xx) return null;
      const Ex = Lx(),
        Hx = Ex[Math.min(xx, Ex.length - 1)];
      return Hx === GE() ? null : Hx
    }

    function GE() {
      return (0, fx.s)(rx.d.get("clientEscMenuOptions").pixelScale, (0, fx.A)())
    }

    function uE() {
      if (!(0, px.d)()) return GE();
      const xx = Lx();
      return xx[cE(xx, mx())]
    }

    function aE() {
      const xx = null === hE ? null : dE();
      return null !== xx && xx !== uE()
    }

    function RE() {
      const xx = null === hE ? null : dE();
      return null !== xx && xx > uE()
    }

    function tE() {
      YE()
    }

    function AE(xx) {
      return jE.add(xx), () => {
        jE.delete(xx)
      }
    }

    function bE(xx, Ex, Hx) {
      var rx;
      if (null !== hE || PE || (0, lx.l)()) return;
      const vx = (0, Ix.d)(xx, Ex, Hx);
      null !== vx && ((0, lx.o)(vx.vendor), "" !== vx.renderer && (0, Kx.y)(vx.vendor, vx.renderer)), ZE = `${xx}:${(null===vx||void 0===vx?void 0:vx.renderer)||(null===vx||void 0===vx?void 0:vx.vendor)||""}`, (null === (rx = Nx()) || void 0 === rx ? void 0 : rx.gpu) !== ZE && (hx.j.setItem(zx(), {
        gpu: ZE
      }), BE = null), wE(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var xx;
          null === (xx = hE) || void 0 === xx || xx.hidden()
        } catch (Ex) {
          yE(), console.error("The quality steps stopped", Ex)
        }
      }))
    }
    let QE = 0,
      nE = !0;

    function wE() {
      var xx;
      const Ex = null !== (xx = Nx()) && void 0 !== xx ? xx : {
          gpu: ZE
        },
        Hx = Lx();
      QE = mx();
      const Kx = fE();
      nE = Hx[0] === (0, fx.o)(QE)[0] && null === (0, px.i)(), hE = new Vx({
          changed: YE,
          Ap: () => {
            FE({
              heldN: void 0
            })
          },
          held: xx => {
            var Ex;
            const Hx = Lx()[xx],
              Kx = {
                heldN: Hx,
                heldAt: Date.now(),
                heldTarget: mx()
              };
            (null === (Ex = Nx()) || void 0 === Ex ? void 0 : Ex.failedUpN) === Hx && (Kx.failedUpN = void 0), FE(Kx)
          },
          upFailed: xx => {
            FE({
              failedUpN: Lx()[xx],
              failedUpAt: Date.now()
            })
          },
          noGain: xx => {
            FE({
              noGain: null === xx ? void 0 : Cx(xx)
            })
          }
        }, {
          lowest: TE(Hx, QE, Kx),
          startStep: Kx,
          noGain: nE ? sx(Ex.noGain) : null,
          storesNoGain: nE,
          upWait: pE(Ex, Hx),
          probeShare: ix(),
          fpsCap: (0, px.i)()
        }),
        function(xx) {
          const Ex = {
            get step() {
              return xx.currentStep()
            },
            get n() {
              var xx;
              return null !== (xx = dE()) && void 0 !== xx ? xx : GE()
            },
            get scale() {
              var xx;
              return (0, fx.o)(mx())[0] / (null !== (xx = dE()) && void 0 !== xx ? xx : GE())
            },
            get msaaOff() {
              return EE()
            },
            get probeShare() {
              return ix()
            },
            log: xx.log,
            windows: xx.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Ex,
            configurable: !0
          })
        }(hE), YE()
    }

    function DE() {
      null !== hE && mx() !== QE && (BE = null, wE())
    }

    function FE(xx) {
      hx.j.setItem(zx(), {
        ...Nx(),
        ...xx,
        gpu: ZE
      })
    }
    let XE = 0,
      qE = 0,
      gE = 0,
      VE = !1;

    function IE() {
      XE++
    }

    function lE(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      DE(), null !== hE && (xx - gE >= 1e3 && (VE = XE - qE > cx.c.sceneChange.meshesPerSecond, qE = XE, gE = xx), Ux.c.isHeld() || yx.e.isHeld() ? hE.paused(xx) : hE.frame(xx, Ex, Hx && !document.hidden && rE(), VE || Kx > 0 || (0, Bx.r)()))
    }

    function yE() {
      if (!PE) {
        PE = !0, null !== hE && (hE = null, nE && FE({
          noGain: void 0
        }));
        try {
          YE()
        } catch (xx) {
          console.error("The quality steps' resize to the player's n failed", xx)
        }
      }
    }

    function UE() {
      var xx;
      null === (xx = hE) || void 0 === xx || xx.resized(performance.now())
    }
  },
  37388: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx
    });
    var Kx = Hx(113),
      rx = Hx(792);

    function vx(xx, Ex, Hx) {
      if ("webgpu" === xx) return Hx ? ((0, Kx.seedGpuVendor)(Hx), {
        vendor: Hx,
        renderer: ""
      }) : null;
      try {
        const Hx = function(xx, Ex) {
          if ("transferControlToOffscreen" in Ex) return "webgl" === xx ? Ex.getContext("webgl2") : Ex.getContext("webgl");
          return Ex.getContext("webgl2")
        }(xx, Ex);
        "webgl" === xx && Hx && (0, rx.x)(Hx);
        const vx = null === Hx || void 0 === Hx ? void 0 : Hx.getExtension("WEBGL_debug_renderer_info");
        if (Hx && vx) {
          const xx = String(Hx.getParameter(vx.UNMASKED_VENDOR_WEBGL)),
            Ex = String(Hx.getParameter(vx.UNMASKED_RENDERER_WEBGL));
          return (0, Kx.seedGpuVendor)(xx), (0, rx.D)(xx, Ex), {
            vendor: xx,
            renderer: Ex
          }
        }
        Hx && (0, rx.D)(String(Hx.getParameter(Hx.VENDOR)), String(Hx.getParameter(Hx.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);