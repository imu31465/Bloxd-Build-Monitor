export const id = 244;
export const ids = [244];
export const modules = {
  36846: (xx, px, gx) => {
    gx.d(px, {
      b: () => pp,
      c: () => np,
      g: () => Kp,
      i: () => Qp,
      k: () => tp,
      o: () => vp,
      p: () => qp,
      s: () => hp,
      t: () => Lp,
      u: () => Wp,
      v: () => op
    });
    var Zx = gx(959),
      Px = gx(24),
      Ux = gx(110),
      bx = gx(1980),
      Fx = gx(5990),
      fx = gx(5004),
      zx = gx(5008),
      kx = gx(5098),
      sx = gx(5091),
      ax = gx(47);
    const {
      windows: wx,
      target: Nx,
      stepDown: lx,
      stepUp: Ix,
      noGain: cx,
      probe: vx
    } = zx.e, dx = 1e3 / 60 * 1.08, Yx = 1e3 / 55, qx = 1e3 / 45, hx = 1e3 / 30 * .92, nx = 1e3 / 30 * 1.08;
    class ox {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(xx, px) {
        const gx = xx - this.lastMs;
        this.lastMs = xx;
        const Zx = function(xx) {
          if (xx <= 0 || xx > 100) return -1;
          if (xx <= dx) return 0;
          if (xx >= Yx && xx <= qx) return 1;
          return xx >= hx && xx <= nx ? 2 : -1
        }(gx);
        0 === Zx && 2 === this.runBand && px && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Zx !== this.runBand && (this.runBand = Zx, this.runLength = 0), Zx < 0 || ++this.runLength < 3 || (0 === Zx ? this.votes60++ : 1 === Zx ? (this.votesMid++, this.sumMidMs += gx) : (this.votes30++, px && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Lx(xx, px, gx) {
      const {
        fast: Zx,
        masked: Px,
        longFrame: Ux,
        paced: bx
      } = xx;
      return !Ux && (Zx && !bx || px) ? Px && !gx ? "hold" : "rise" : Px ? xx.dropping ? "break" : "hold" : (Ux ? Zx || px : Zx && !gx) ? "hold" : "break"
    }
    const Tx = wx.windowMs,
      Cx = wx.settleMs,
      Hx = wx.graceMs,
      Bx = wx.minIntervals,
      ex = 1e3 * Bx / Tx,
      Xx = Math.floor(1e4 / Tx),
      yx = cx.backoffMs,
      Dx = cx.maxMs;
    class Jx {
      constructor(xx, px) {
        let {
          lowest: gx,
          startStep: Zx = 0,
          noGain: Px = null,
          storesNoGain: Ux = !0,
          upWait: bx = null,
          probeShare: Fx = 0,
          fpsCap: fx = null
        } = px;
        this.hooks = xx, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(vx.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new ox, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(Nx.maxFps, null !== fx && void 0 !== fx ? fx : Nx.maxFps), this.lastTargetFps = this.maxFps, this.lowest = gx, this.probeShare = Fx, this.step = Math.min(Zx, gx), this.storesNoGain = Ux, this.noGain = Ux ? Px : null, this.climbing = this.step > 0;
        const zx = gx + 1;
        this.downUntilMs = new Array(zx).fill(0), this.downBackoffMs = new Array(zx).fill(0), this.noGainFps = new Array(zx).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(zx).fill(0), this.lenientUpFps = new Array(zx).fill(0), this.lenientUpAtMs = new Array(zx).fill(0), this.upFailures = new Array(zx).fill(0), this.upUntilMs = new Array(zx).fill(0), this.probeFailures = new Array(zx).fill(0), this.probeUntilMs = new Array(zx).fill(0), null !== bx && bx.step >= 0 && bx.step < zx && (this.upUntilMs[bx.step] = bx.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(xx, gx && !Zx), !gx) return void this.leave(xx);
        const Px = xx - this.lastFrameMs,
          Ux = this.resizeStall(xx);
        if (Px > 2e3 && !Ux && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = xx, this.quietUntilMs = Math.max(this.quietUntilMs, xx + Hx), this.graceUntilMs = xx + Hx, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Px > 500 && (this.hitch(xx), Ux && (this.slowStartMs = -1)), this.lastFrameMs = xx, xx >= this.quietUntilMs && this.countWindow(xx, px, Zx) || px && xx >= this.graceUntilMs && this.countSlow(xx, Zx)
      }
      countWindow(xx, px, gx) {
        if (this.windowStartMs < 0) return !!px && (this.windowStartMs = xx, this.lastDrawnMs = xx, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = gx, !1);
        if (this.windowMasked ||= gx, !px) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, xx - this.lastDrawnMs), this.lastDrawnMs = xx;
        const Zx = xx - this.windowStartMs;
        if (Zx < Tx) return !1;
        const Px = this.windowIntervals,
          Ux = 1e3 * Px / Zx,
          bx = this.windowHeld,
          Fx = this.windowMaxIntervalMs,
          fx = this.windowMasked;
        if (this.windowStartMs = -1, Px < Bx) return !1;
        this.slowStartMs = -1;
        const zx = this.targetFps();
        return this.decide(Ux, 1, {
          fast: Ux >= zx * Nx.cleanShare,
          dropping: Ux < zx * Nx.dropShare,
          masked: fx,
          longFrame: Fx > Nx.cleanMaxIntervalMs,
          paced: bx > Nx.maxHeldFrames && Ux < .999 * zx
        }, xx), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(xx, px) {
        if (this.slowStartMs < 0) return this.slowStartMs = xx, this.slowIntervals = 0, void(this.slowMasked = px);
        this.slowMasked ||= px, this.slowIntervals++;
        const gx = xx - this.slowStartMs;
        if (gx < 1e4) return;
        const Zx = 1e3 * this.slowIntervals / gx,
          Px = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(xx, px), Zx < ex && (this.windowStartMs = -1, this.decide(Zx, Xx, {
          fast: !1,
          dropping: !0,
          masked: Px,
          longFrame: !1,
          paced: !1
        }, xx))
      }
      resizeStall(xx) {
        return this.lastFrameMs - this.resizedMs <= Cx && xx - this.lastFrameMs <= 15e3
      }
      paused(xx) {
        this.refresh.frame(xx, !1), xx - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, xx + Hx), this.graceUntilMs = xx + Hx), this.lastFrameMs = xx, this.slowStartMs = -1, this.hitch(xx)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, xx + Cx)
      }
      left(xx) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const px = this.phase;
        "watch" !== px.kind && (this.phase = {
          kind: "watch"
        }, "down" === px.kind && (this.downUntilMs[px.from] = xx + yx, this.noGainFps[px.from] = 0, 0 === px.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, xx + yx)
        })), this.setStep(px.from, 0, xx, "left"), "up" === px.kind && (this.climbed = px.fromClimbed))
      }
      decide(xx, px, gx, Zx) {
        const {
          dropping: Px,
          masked: Ux
        } = gx;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Zx,
          step: this.step,
          fps: Math.round(10 * xx) / 10,
          windows: px,
          masked: Ux,
          dropping: Px
        });
        const bx = this.phase;
        switch (bx.kind) {
          case "watch": {
            Ux || 1 !== px || (this.baseFps[this.baseNext] = xx, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const bx = !Px && this.keptAfterDip(this.step) && xx >= this.keptFps[this.step] * Ix.recoverGain;
            return void this.watch(xx, px, Lx(gx, bx, !1), Px, Ux, Zx)
          }
          case "down": {
            if (bx.judged += px, bx.fpsSum += xx * px, bx.minFps = Math.min(bx.minFps, xx), Ux || (bx.clean += px, bx.cleanFpsSum += xx * px, bx.cleanMinFps = Math.min(bx.cleanMinFps, xx)), bx.judged < lx.judgeWindows) return;
            const gx = bx.clean > 0 ? bx.cleanFpsSum / bx.clean : bx.fpsSum / bx.judged;
            if (gx >= bx.fromFps * lx.keepGain) {
              const xx = bx.clean > 0 ? bx.cleanMinFps : bx.minFps;
              this.keepDown(bx.from, bx.fromFps, gx, Math.min(xx, bx.fromFps * lx.keepGain), Zx)
            } else this.noGainFrom(bx, gx, Zx);
            return
          }
          case "up": {
            const px = this.keptAfterDip(bx.from),
              Fx = Lx(gx, px && !Px, !0);
            if ("hold" === Fx && (bx.maskedHolds += Ux ? 1 : 0, ++bx.holds <= Ix.trialHoldWindows)) return;
            if ("rise" !== Fx) return Ux || "hold" === Fx && bx.maskedHolds > 0 ? this.spoilTrial(bx, xx, Zx) : this.failTrialOf(bx, xx, Zx), void(this.climbed = bx.fromClimbed);
            if (bx.fpsSum += xx, Ux || (bx.cleanJudged++, bx.cleanFpsSum += xx), ++bx.judged >= Ix.trialWindows) {
              const gx = bx.cleanJudged > 0,
                Px = gx ? bx.cleanFpsSum / bx.cleanJudged : bx.fpsSum / bx.judged;
              if (px && !this.probeBarMet(Px, bx.baseFps)) return gx ? this.failTrialOf(bx, xx, Zx) : this.spoilTrial(bx, xx, Zx), void(this.climbed = bx.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: bx.from,
                heldWindows: 0,
                below: bx.fromClimbed
              }, this.lenientUpFps[this.step] = px ? bx.fpsSum / bx.judged : 0, this.lenientUpAtMs[this.step] = Zx, this.record(Zx, xx, "up_kept")
            }
            return
          }
        }
      }
      watch(xx, px, gx, Zx, Px, Ux) {
        const bx = this.climbed;
        null !== bx && !Zx && !Px && ++bx.heldWindows >= Ix.heldWindows && (this.climbed = null, this.record(Ux, xx, "vk"), this.hooks.vk(this.step)), Zx ? (this.dropRun += px, this.dropRunFpsSum += xx * px, this.dropRunMasked ||= Px, Px || (this.dropRunClean += px, this.dropRunCleanFpsSum += xx * px)) : this.resetDropRun(), "hold" !== gx && (this.cleanRun = "rise" === gx ? this.cleanRun + 1 : 0), Zx ? this.probeQuiet = 0 : Px || this.probeQuiet++;
        const Fx = null !== this.climbed ? Ix : lx;
        if (this.dropRun >= (this.dropRunMasked ? Fx.maskedWindows : Fx.dropWindows)) {
          const px = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            gx = this.dropRunClean >= lx.dropWindows && px < this.noGainFps[this.step] * cx.heavierShare;
          this.resetDropRun();
          const Zx = this.climbed;
          return void(null !== Zx ? (this.failUp(this.step, Zx.from, xx, Ux), this.climbed = Zx.below) : this.step < this.lowest && (gx || this.waitOver(Ux)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: px,
            early: !this.waitOver(Ux),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, px, Ux, "down")))
        }
        const fx = this.step - 1;
        fx < 0 || Ux < this.upUntilMs[fx] || (this.cleanRun >= (this.climbing ? Ix.climbWindows : Ix.cleanWindows) ? this.tryUp(xx, Ux, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= vx.windows && this.baseCount > 0 && Ux >= this.probeUntilMs[fx] && this.tryUp(xx, Ux, "probe"))
      }
      tryUp(xx, px, gx) {
        const Zx = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Zx,
          probe: "probe" === gx,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, xx, px, gx)
      }
      probeBarMet(xx, px) {
        return 0 === this.probeShare || 0 === px || xx >= Math.min(px, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const xx = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((xx, px) => xx - px)),
          px = xx.length >> 1;
        return 0 === xx.length ? 0 : xx.length % 2 === 1 ? xx[px] : (xx[px - 1] + xx[px]) / 2
      }
      waitOver(xx) {
        return !(0 === this.step && null !== this.noGain && xx < this.noGain.untilMs) && xx >= this.downUntilMs[this.step]
      }
      keptAfterDip(xx) {
        return this.keptFps[xx] > 0
      }
      keepDown(xx, px, gx, Zx, Px) {
        this.watchAt(this.step), this.keptFps[this.step] = Zx;
        const Ux = this.lenientUpFps[xx];
        Ux > 0 && Px - this.lenientUpAtMs[xx] < Ix.lenientFailMs && px * Ix.recoverGain >= Ux && this.failTrial(xx, Px), this.downBackoffMs[xx] = 0, this.noGainFps[xx] = 0, this.record(Px, gx, "down_kept"), 0 === xx && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.gs(this.step)
      }
      noGainFrom(xx, px, gx) {
        var Zx, Px;
        let {
          from: Ux,
          fromFps: bx,
          early: Fx
        } = xx;
        const fx = 0 === Ux && this.storesNoGain,
          zx = fx ? null !== (Zx = null === (Px = this.noGain) || void 0 === Px ? void 0 : Px.backoffMs) && void 0 !== Zx ? Zx : 0 : this.downBackoffMs[Ux],
          kx = 0 === zx ? yx : Fx ? zx : Math.min(2 * zx, Dx),
          sx = Math.max(bx, px);
        this.downBackoffMs[Ux] = kx, this.downUntilMs[Ux] = gx + kx, this.noGainFps[Ux] = sx, fx && (this.noGain = {
          untilMs: gx + kx,
          backoffMs: kx,
          fps: sx
        }, this.hooks.noGain(this.noGain)), this.watchAt(Ux), this.setStep(Ux, px, gx, "no_gain")
      }
      spoilTrial(xx, px, gx) {
        xx.probe && (this.probeUntilMs[this.step] = gx + Ix.failWaitsMs[0]), this.watchAt(xx.from), this.setStep(xx.from, px, gx, "spoiled")
      }
      failTrialOf(xx, px, gx) {
        if (!xx.probe) return void this.failUp(this.step, xx.from, px, gx);
        const Zx = Ix.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = gx + Zx[Math.min(++this.probeFailures[this.step], Zx.length) - 1], this.watchAt(xx.from), this.setStep(xx.from, px, gx, "up_failed")
      }
      failUp(xx, px, gx, Zx) {
        this.failTrial(xx, Zx), this.watchAt(px), this.setStep(px, gx, Zx, "up_failed")
      }
      failTrial(xx, px) {
        this.climbing = !1, this.lenientUpFps[xx] = 0;
        const gx = Ix.failWaitsMs;
        this.upUntilMs[xx] = px + gx[Math.min(++this.upFailures[xx], gx.length) - 1], this.hooks.upFailed(xx)
      }
      watchAt(xx) {
        this.phase = {
          kind: "watch"
        }, this.climbed = xx === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(xx, px, gx, Zx) {
        const Px = xx !== this.step;
        Px && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = xx, this.record(gx, px, Zx), Px && (this.slowStartMs = -1, this.resized(gx), this.hooks.changed(xx))
      }
      record(xx, px, gx) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: xx,
          step: this.step,
          fps: Math.round(10 * px) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: gx
        })
      }
    }
    var Qx = gx(36848),
      Kx = gx(4465),
      Wx = gx(5174),
      tx = gx(36855);
    const Ox = "autoGraphics",
      Vx = "autoGraphicsProbe",
      Mx = 6048e5,
      Gx = "startScale";

    function Sx() {
      return (0, fx.J)(Px.e.get("clientEscMenuOptions").pixelScale) * (0, fx.C)()
    }

    function ux() {
      const xx = Sx(),
        px = (0, fx.o)(xx);
      return (0, sx.b)() ? function(xx, px) {
        const gx = zp(xx, px) + 1;
        return xx.slice(gx < xx.length ? gx : 0)
      }(px, xx) : null === (0, sx.d)() ? px : px.slice(zp(px, xx))
    }
    let ix = null;

    function rx() {
      if (null === ix) {
        const xx = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: px,
            weakKeepShare: gx
          } = zx.e.probe;
        if (null === xx) ix = {
          share: (0, kx.c)() ? gx : 0,
          byUrl: !1
        };
        else {
          const Zx = Number(xx),
            Px = 1 === Zx ? (0, Kx.g)() ? gx : px : Zx > .5 && Zx < 1 ? Zx : 0;
          0 !== Zx && 0 === Px && console.warn(`?stepProbe=${xx} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), ix = {
            share: Px,
            byUrl: Px > 0
          }
        }
      }
      return ix
    }

    function mx() {
      return rx().share
    }

    function Ex() {
      return rx().byUrl ? Vx : Ox
    }

    function jx() {
      const xx = ax.e.getItem(Ex());
      return "object" !== typeof xx || null === xx || "string" !== typeof xx.gpu ? null : xx
    }

    function Rx(xx) {
      return {
        untilEpochMs: Date.now() + (xx.untilMs - performance.now()),
        backoffMs: xx.backoffMs,
        fps: xx.fps
      }
    }

    function Ax(xx) {
      return void 0 === xx || "number" !== typeof xx.fps ? null : {
        untilMs: performance.now() + (xx.untilEpochMs - Date.now()),
        backoffMs: xx.backoffMs,
        fps: xx.fps
      }
    }
    let xp = null;

    function pp() {
      if (null === xp) {
        const xx = new URLSearchParams(window.location.search).get("msaa");
        xp = Px.e.get("clientEscMenuOptions").antiAliasing && ("0" === xx || "1" !== xx && !(0, Fx.d)("antiAliasing") && (0, Kx.g)())
      }
      return xp
    }

    function gp(xx) {
      const px = "number" === typeof xx ? Date.now() - xx : -1;
      return px >= 0 && px < Mx
    }
    let Zp = null;

    function Pp() {
      return Zp ??= (0, Ux.getDeviceDefaultPixelScale)(), Up(Zp)
    }

    function Up(xx) {
      const px = Px.e.get("clientEscMenuOptions");
      return px.pixelSmoothing && !(0, Fx.d)("pixelScale") && px.pixelScale === xx
    }
    let bp = null,
      Fp = 0;

    function fp() {
      if (null === bp || Fp !== Sx()) {
        var xx;
        Fp = Sx();
        const px = Number(null !== (xx = new URLSearchParams(window.location.search).get(Gx)) && void 0 !== xx ? xx : ""),
          gx = ux();
        if (px > 0 && px <= 1) bp = (0, fx.x)(gx, gx[0] / px);
        else {
          const xx = jx(),
            px = zp(gx, Sx()),
            Zx = !(0, Kx.p)() && gp(null === xx || void 0 === xx ? void 0 : xx.heldAt) && (null === xx || void 0 === xx ? void 0 : xx.heldTarget) === Sx() ? null === xx || void 0 === xx ? void 0 : xx.heldN : void 0;
          bp = "number" === typeof Zx ? Math.min(px, (0, fx.x)(gx, Zx)) : px
        }
      }
      return bp
    }

    function zp(xx, px) {
      return (0, fx.x)(xx, (0, fx.A)(px))
    }

    function kp(xx, px, gx) {
      const Zx = xx.length - 1;
      return !(0, Ux.isMobile)() || mx() > 0 && ((0, Kx.g)() || (0, kx.c)()) ? Zx : Math.min(Zx, Math.max(gx, zp(xx, px) + zx.e.pixels.mobileRungsBelowStart))
    }

    function sp(xx, px) {
      var gx;
      const Zx = px.indexOf(null !== (gx = xx.failedUpN) && void 0 !== gx ? gx : -1);
      return Zx >= 0 && gp(xx.failedUpAt) ? {
        step: Zx,
        untilMs: performance.now() + zx.e.stepUp.failWaitsMs[0]
      } : null
    }
    let ap = null,
      wp = !1,
      Np = "";
    const lp = new Set;

    function Ip() {
      for (const xx of lp) xx()
    }

    function cp() {
      return wp ? null : (Bp(), null === ap ? (null !== Zp || null !== (0, Ux.peekGpuVendor)() ? Pp() : Up(1)) ? fp() : null : Pp() ? ap.currentStep() : null)
    }

    function vp() {
      const xx = cp();
      if (null === xx) return null;
      const px = ux(),
        gx = px[Math.min(xx, px.length - 1)];
      return gx === dp() ? null : gx
    }

    function dp() {
      return (0, fx.t)(Px.e.get("clientEscMenuOptions").pixelScale, (0, fx.C)())
    }

    function Yp() {
      if (!(0, sx.b)()) return dp();
      const xx = ux();
      return xx[zp(xx, Sx())]
    }

    function qp() {
      const xx = null === ap ? null : vp();
      return null !== xx && xx !== Yp()
    }

    function hp() {
      const xx = null === ap ? null : vp();
      return null !== xx && xx > Yp()
    }

    function np() {
      Ip()
    }

    function op(xx) {
      return lp.add(xx), () => {
        lp.delete(xx)
      }
    }

    function Lp(xx, px, gx) {
      var Px;
      if (null !== ap || wp || (0, Kx.p)()) return;
      const Ux = (0, Qx.c)(xx, px, gx);
      null !== Ux && ((0, Kx.s)(Ux.vendor), "" !== Ux.renderer && (0, Zx.C)(Ux.vendor, Ux.renderer)), Np = `${xx}:${(null===Ux||void 0===Ux?void 0:Ux.renderer)||(null===Ux||void 0===Ux?void 0:Ux.vendor)||""}`, (null === (Px = jx()) || void 0 === Px ? void 0 : Px.gpu) !== Np && (ax.e.setItem(Ex(), {
        gpu: Np
      }), bp = null), Hp(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var xx;
          null === (xx = ap) || void 0 === xx || xx.hidden()
        } catch (px) {
          Wp(), console.error("The quality steps stopped", px)
        }
      }))
    }
    let Tp = 0,
      Cp = !0;

    function Hp() {
      var xx;
      const px = null !== (xx = jx()) && void 0 !== xx ? xx : {
          gpu: Np
        },
        gx = ux();
      Tp = Sx();
      const Zx = fp();
      Cp = gx[0] === (0, fx.o)(Tp)[0] && null === (0, sx.d)(), ap = new Jx({
          changed: Ip,
          gs: () => {
            ep({
              heldN: void 0
            })
          },
          vk: xx => {
            var px;
            const gx = ux()[xx],
              Zx = {
                heldN: gx,
                heldAt: Date.now(),
                heldTarget: Sx()
              };
            (null === (px = jx()) || void 0 === px ? void 0 : px.failedUpN) === gx && (Zx.failedUpN = void 0), ep(Zx)
          },
          upFailed: xx => {
            ep({
              failedUpN: ux()[xx],
              failedUpAt: Date.now()
            })
          },
          noGain: xx => {
            ep({
              noGain: null === xx ? void 0 : Rx(xx)
            })
          }
        }, {
          lowest: kp(gx, Tp, Zx),
          startStep: Zx,
          noGain: Cp ? Ax(px.noGain) : null,
          storesNoGain: Cp,
          upWait: sp(px, gx),
          probeShare: mx(),
          fpsCap: (0, sx.d)()
        }),
        function(xx) {
          const px = {
            get step() {
              return xx.currentStep()
            },
            get n() {
              var xx;
              return null !== (xx = vp()) && void 0 !== xx ? xx : dp()
            },
            get scale() {
              var xx;
              return (0, fx.o)(Sx())[0] / (null !== (xx = vp()) && void 0 !== xx ? xx : dp())
            },
            get msaaOff() {
              return pp()
            },
            get probeShare() {
              return mx()
            },
            log: xx.log,
            windows: xx.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: px,
            configurable: !0
          })
        }(ap), Ip()
    }

    function Bp() {
      null !== ap && Sx() !== Tp && (bp = null, Hp())
    }

    function ep(xx) {
      ax.e.setItem(Ex(), {
        ...jx(),
        ...xx,
        gpu: Np
      })
    }
    let Xp = 0,
      yp = 0,
      Dp = 0,
      Jp = !1;

    function Qp() {
      Xp++
    }

    function Kp(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Bp(), null !== ap && (xx - Dp >= 1e3 && (Jp = Xp - yp > zx.e.sceneChange.meshesPerSecond, yp = Xp, Dp = xx), tx.d.isHeld() || Wx.d.isHeld() ? ap.paused(xx) : ap.frame(xx, px, gx && !document.hidden && Pp(), Jp || Zx > 0 || (0, bx.r)()))
    }

    function Wp() {
      if (!wp) {
        wp = !0, null !== ap && (ap = null, Cp && ep({
          noGain: void 0
        }));
        try {
          Ip()
        } catch (xx) {
          console.error("The quality steps' resize to the player's n failed", xx)
        }
      }
    }

    function tp() {
      var xx;
      null === (xx = ap) || void 0 === xx || xx.resized(performance.now())
    }
  },
  36848: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux
    });
    var Zx = gx(110),
      Px = gx(819);

    function Ux(xx, px, gx) {
      if ("webgpu" === xx) return gx ? ((0, Zx.seedGpuVendor)(gx), {
        vendor: gx,
        renderer: ""
      }) : null;
      try {
        const gx = function(xx, px) {
          if ("transferControlToOffscreen" in px) return "webgl" === xx ? px.getContext("webgl2") : px.getContext("webgl");
          return px.getContext("webgl2")
        }(xx, px);
        "webgl" === xx && gx && (0, Px.J)(gx);
        const Ux = null === gx || void 0 === gx ? void 0 : gx.getExtension("WEBGL_debug_renderer_info");
        if (gx && Ux) {
          const xx = String(gx.getParameter(Ux.UNMASKED_VENDOR_WEBGL)),
            px = String(gx.getParameter(Ux.UNMASKED_RENDERER_WEBGL));
          return (0, Zx.seedGpuVendor)(xx), (0, Px.O)(xx, px), {
            vendor: xx,
            renderer: px
          }
        }
        gx && (0, Px.O)(String(gx.getParameter(gx.VENDOR)), String(gx.getParameter(gx.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);