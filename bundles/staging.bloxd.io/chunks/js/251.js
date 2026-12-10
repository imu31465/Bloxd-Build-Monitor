export const id = 251;
export const ids = [251];
export const modules = {
  37293: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => WW,
      d: () => QW,
      g: () => tW,
      i: () => GW,
      m: () => IW,
      q: () => DW,
      r: () => LW,
      t: () => lW,
      u: () => aW,
      y: () => eW,
      C: () => FW
    });
    var mr = or(899),
      xr = or(20),
      Vr = or(103),
      Zr = or(1920),
      dr = or(6249),
      Rr = or(5294),
      gr = or(5299),
      Xr = or(5402),
      nr = or(5393),
      Sr = or(37);
    const {
      windows: Er,
      target: Br,
      stepDown: Nr,
      stepUp: Ur,
      noGain: zr,
      probe: Dr
    } = gr.d, pr = 1e3 / 60 * 1.08, Kr = 1e3 / 55, Lr = 1e3 / 45, lr = 1e3 / 30 * .92, Qr = 1e3 / 30 * 1.08;
    class Fr {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(rr, Wr) {
        const or = rr - this.lastMs;
        this.lastMs = rr;
        const mr = function(rr) {
          if (rr <= 0 || rr > 100) return -1;
          if (rr <= pr) return 0;
          if (rr >= Kr && rr <= Lr) return 1;
          return rr >= lr && rr <= Qr ? 2 : -1
        }(or);
        0 === mr && 2 === this.runBand && Wr && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), mr !== this.runBand && (this.runBand = mr, this.runLength = 0), mr < 0 || ++this.runLength < 3 || (0 === mr ? this.votes60++ : 1 === mr ? (this.votesMid++, this.sumMidMs += or) : (this.votes30++, Wr && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function ar(rr, Wr, or) {
      const {
        fast: mr,
        masked: xr,
        longFrame: Vr,
        paced: Zr
      } = rr;
      return !Vr && (mr && !Zr || Wr) ? xr && !or ? "hold" : "rise" : xr ? rr.dropping ? "break" : "hold" : (Vr ? mr || Wr : mr && !or) ? "hold" : "break"
    }
    const Cr = Er.windowMs,
      Ar = Er.settleMs,
      fr = Er.graceMs,
      wr = Er.minIntervals,
      Or = 1e3 * wr / Cr,
      kr = Math.floor(1e4 / Cr),
      hr = zr.backoffMs,
      cr = zr.maxMs;
    class br {
      constructor(rr, Wr) {
        let {
          lowest: or,
          startStep: mr = 0,
          noGain: xr = null,
          storesNoGain: Vr = !0,
          upWait: Zr = null,
          probeShare: dr = 0,
          fpsCap: Rr = null
        } = Wr;
        this.hooks = rr, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Dr.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Fr, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(Br.maxFps, null !== Rr && void 0 !== Rr ? Rr : Br.maxFps), this.lastTargetFps = this.maxFps, this.lowest = or, this.probeShare = dr, this.step = Math.min(mr, or), this.storesNoGain = Vr, this.noGain = Vr ? xr : null, this.climbing = this.step > 0;
        const gr = or + 1;
        this.downUntilMs = new Array(gr).fill(0), this.downBackoffMs = new Array(gr).fill(0), this.noGainFps = new Array(gr).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(gr).fill(0), this.lenientUpFps = new Array(gr).fill(0), this.lenientUpAtMs = new Array(gr).fill(0), this.upFailures = new Array(gr).fill(0), this.upUntilMs = new Array(gr).fill(0), this.probeFailures = new Array(gr).fill(0), this.probeUntilMs = new Array(gr).fill(0), null !== Zr && Zr.step >= 0 && Zr.step < gr && (this.upUntilMs[Zr.step] = Zr.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(rr, or && !mr), !or) return void this.leave(rr);
        const xr = rr - this.lastFrameMs,
          Vr = this.resizeStall(rr);
        if (xr > 2e3 && !Vr && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = rr, this.quietUntilMs = Math.max(this.quietUntilMs, rr + fr), this.graceUntilMs = rr + fr, this.windowStartMs = -1, void(this.slowStartMs = -1);
        xr > 500 && (this.hitch(rr), Vr && (this.slowStartMs = -1)), this.lastFrameMs = rr, rr >= this.quietUntilMs && this.countWindow(rr, Wr, mr) || Wr && rr >= this.graceUntilMs && this.countSlow(rr, mr)
      }
      countWindow(rr, Wr, or) {
        if (this.windowStartMs < 0) return !!Wr && (this.windowStartMs = rr, this.lastDrawnMs = rr, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = or, !1);
        if (this.windowMasked ||= or, !Wr) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, rr - this.lastDrawnMs), this.lastDrawnMs = rr;
        const mr = rr - this.windowStartMs;
        if (mr < Cr) return !1;
        const xr = this.windowIntervals,
          Vr = 1e3 * xr / mr,
          Zr = this.windowHeld,
          dr = this.windowMaxIntervalMs,
          Rr = this.windowMasked;
        if (this.windowStartMs = -1, xr < wr) return !1;
        this.slowStartMs = -1;
        const gr = this.targetFps();
        return this.decide(Vr, 1, {
          fast: Vr >= gr * Br.cleanShare,
          dropping: Vr < gr * Br.dropShare,
          masked: Rr,
          longFrame: dr > Br.cleanMaxIntervalMs,
          paced: Zr > Br.maxHeldFrames && Vr < .999 * gr
        }, rr), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(rr, Wr) {
        if (this.slowStartMs < 0) return this.slowStartMs = rr, this.slowIntervals = 0, void(this.slowMasked = Wr);
        this.slowMasked ||= Wr, this.slowIntervals++;
        const or = rr - this.slowStartMs;
        if (or < 1e4) return;
        const mr = 1e3 * this.slowIntervals / or,
          xr = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(rr, Wr), mr < Or && (this.windowStartMs = -1, this.decide(mr, kr, {
          fast: !1,
          dropping: !0,
          masked: xr,
          longFrame: !1,
          paced: !1
        }, rr))
      }
      resizeStall(rr) {
        return this.lastFrameMs - this.resizedMs <= Ar && rr - this.lastFrameMs <= 15e3
      }
      paused(rr) {
        this.refresh.frame(rr, !1), rr - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, rr + fr), this.graceUntilMs = rr + fr), this.lastFrameMs = rr, this.slowStartMs = -1, this.hitch(rr)
      }
      resized(rr) {
        this.resizedMs = rr, this.hitch(rr)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(rr) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(rr))
      }
      hitch(rr) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, rr + Ar)
      }
      left(rr) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Wr = this.phase;
        "watch" !== Wr.kind && (this.phase = {
          kind: "watch"
        }, "down" === Wr.kind && (this.downUntilMs[Wr.from] = rr + hr, this.noGainFps[Wr.from] = 0, 0 === Wr.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, rr + hr)
        })), this.setStep(Wr.from, 0, rr, "left"), "up" === Wr.kind && (this.climbed = Wr.fromClimbed))
      }
      decide(rr, Wr, or, mr) {
        const {
          dropping: xr,
          masked: Vr
        } = or;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: mr,
          step: this.step,
          fps: Math.round(10 * rr) / 10,
          windows: Wr,
          masked: Vr,
          dropping: xr
        });
        const Zr = this.phase;
        switch (Zr.kind) {
          case "watch": {
            Vr || 1 !== Wr || (this.baseFps[this.baseNext] = rr, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Zr = !xr && this.keptAfterDip(this.step) && rr >= this.keptFps[this.step] * Ur.recoverGain;
            return void this.watch(rr, Wr, ar(or, Zr, !1), xr, Vr, mr)
          }
          case "down": {
            if (Zr.judged += Wr, Zr.fpsSum += rr * Wr, Zr.minFps = Math.min(Zr.minFps, rr), Vr || (Zr.clean += Wr, Zr.cleanFpsSum += rr * Wr, Zr.cleanMinFps = Math.min(Zr.cleanMinFps, rr)), Zr.judged < Nr.judgeWindows) return;
            const or = Zr.clean > 0 ? Zr.cleanFpsSum / Zr.clean : Zr.fpsSum / Zr.judged;
            if (or >= Zr.fromFps * Nr.keepGain) {
              const rr = Zr.clean > 0 ? Zr.cleanMinFps : Zr.minFps;
              this.keepDown(Zr.from, Zr.fromFps, or, Math.min(rr, Zr.fromFps * Nr.keepGain), mr)
            } else this.noGainFrom(Zr, or, mr);
            return
          }
          case "up": {
            const Wr = this.keptAfterDip(Zr.from),
              dr = ar(or, Wr && !xr, !0);
            if ("hold" === dr && (Zr.maskedHolds += Vr ? 1 : 0, ++Zr.holds <= Ur.trialHoldWindows)) return;
            if ("rise" !== dr) return Vr || "hold" === dr && Zr.maskedHolds > 0 ? this.spoilTrial(Zr, rr, mr) : this.failTrialOf(Zr, rr, mr), void(this.climbed = Zr.fromClimbed);
            if (Zr.fpsSum += rr, Vr || (Zr.cleanJudged++, Zr.cleanFpsSum += rr), ++Zr.judged >= Ur.trialWindows) {
              const or = Zr.cleanJudged > 0,
                xr = or ? Zr.cleanFpsSum / Zr.cleanJudged : Zr.fpsSum / Zr.judged;
              if (Wr && !this.probeBarMet(xr, Zr.baseFps)) return or ? this.failTrialOf(Zr, rr, mr) : this.spoilTrial(Zr, rr, mr), void(this.climbed = Zr.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Zr.from,
                heldWindows: 0,
                below: Zr.fromClimbed
              }, this.lenientUpFps[this.step] = Wr ? Zr.fpsSum / Zr.judged : 0, this.lenientUpAtMs[this.step] = mr, this.record(mr, rr, "up_kept")
            }
            return
          }
        }
      }
      watch(rr, Wr, or, mr, xr, Vr) {
        const Zr = this.climbed;
        null !== Zr && !mr && !xr && ++Zr.heldWindows >= Ur.heldWindows && (this.climbed = null, this.record(Vr, rr, "held"), this.hooks.held(this.step)), mr ? (this.dropRun += Wr, this.dropRunFpsSum += rr * Wr, this.dropRunMasked ||= xr, xr || (this.dropRunClean += Wr, this.dropRunCleanFpsSum += rr * Wr)) : this.resetDropRun(), "hold" !== or && (this.cleanRun = "rise" === or ? this.cleanRun + 1 : 0), mr ? this.probeQuiet = 0 : xr || this.probeQuiet++;
        const dr = null !== this.climbed ? Ur : Nr;
        if (this.dropRun >= (this.dropRunMasked ? dr.maskedWindows : dr.dropWindows)) {
          const Wr = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            or = this.dropRunClean >= Nr.dropWindows && Wr < this.noGainFps[this.step] * zr.heavierShare;
          this.resetDropRun();
          const mr = this.climbed;
          return void(null !== mr ? (this.failUp(this.step, mr.from, rr, Vr), this.climbed = mr.below) : this.step < this.lowest && (or || this.waitOver(Vr)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Wr,
            early: !this.waitOver(Vr),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Wr, Vr, "down")))
        }
        const Rr = this.step - 1;
        Rr < 0 || Vr < this.upUntilMs[Rr] || (this.cleanRun >= (this.climbing ? Ur.climbWindows : Ur.cleanWindows) ? this.tryUp(rr, Vr, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Dr.windows && this.baseCount > 0 && Vr >= this.probeUntilMs[Rr] && this.tryUp(rr, Vr, "probe"))
      }
      tryUp(rr, Wr, or) {
        const mr = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: mr,
          probe: "probe" === or,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, rr, Wr, or)
      }
      probeBarMet(rr, Wr) {
        return 0 === this.probeShare || 0 === Wr || rr >= Math.min(Wr, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const rr = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((rr, Wr) => rr - Wr)),
          Wr = rr.length >> 1;
        return 0 === rr.length ? 0 : rr.length % 2 === 1 ? rr[Wr] : (rr[Wr - 1] + rr[Wr]) / 2
      }
      waitOver(rr) {
        return !(0 === this.step && null !== this.noGain && rr < this.noGain.untilMs) && rr >= this.downUntilMs[this.step]
      }
      keptAfterDip(rr) {
        return this.keptFps[rr] > 0
      }
      keepDown(rr, Wr, or, mr, xr) {
        this.watchAt(this.step), this.keptFps[this.step] = mr;
        const Vr = this.lenientUpFps[rr];
        Vr > 0 && xr - this.lenientUpAtMs[rr] < Ur.lenientFailMs && Wr * Ur.recoverGain >= Vr && this.failTrial(rr, xr), this.downBackoffMs[rr] = 0, this.noGainFps[rr] = 0, this.record(xr, or, "down_kept"), 0 === rr && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.pn(this.step)
      }
      noGainFrom(rr, Wr, or) {
        var mr, xr;
        let {
          from: Vr,
          fromFps: Zr,
          early: dr
        } = rr;
        const Rr = 0 === Vr && this.storesNoGain,
          gr = Rr ? null !== (mr = null === (xr = this.noGain) || void 0 === xr ? void 0 : xr.backoffMs) && void 0 !== mr ? mr : 0 : this.downBackoffMs[Vr],
          Xr = 0 === gr ? hr : dr ? gr : Math.min(2 * gr, cr),
          nr = Math.max(Zr, Wr);
        this.downBackoffMs[Vr] = Xr, this.downUntilMs[Vr] = or + Xr, this.noGainFps[Vr] = nr, Rr && (this.noGain = {
          untilMs: or + Xr,
          backoffMs: Xr,
          fps: nr
        }, this.hooks.noGain(this.noGain)), this.watchAt(Vr), this.setStep(Vr, Wr, or, "no_gain")
      }
      spoilTrial(rr, Wr, or) {
        rr.probe && (this.probeUntilMs[this.step] = or + Ur.failWaitsMs[0]), this.watchAt(rr.from), this.setStep(rr.from, Wr, or, "spoiled")
      }
      failTrialOf(rr, Wr, or) {
        if (!rr.probe) return void this.failUp(this.step, rr.from, Wr, or);
        const mr = Ur.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = or + mr[Math.min(++this.probeFailures[this.step], mr.length) - 1], this.watchAt(rr.from), this.setStep(rr.from, Wr, or, "up_failed")
      }
      failUp(rr, Wr, or, mr) {
        this.failTrial(rr, mr), this.watchAt(Wr), this.setStep(Wr, or, mr, "up_failed")
      }
      failTrial(rr, Wr) {
        this.climbing = !1, this.lenientUpFps[rr] = 0;
        const or = Ur.failWaitsMs;
        this.upUntilMs[rr] = Wr + or[Math.min(++this.upFailures[rr], or.length) - 1], this.hooks.upFailed(rr)
      }
      watchAt(rr) {
        this.phase = {
          kind: "watch"
        }, this.climbed = rr === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(rr, Wr, or, mr) {
        const xr = rr !== this.step;
        xr && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = rr, this.record(or, Wr, mr), xr && (this.slowStartMs = -1, this.resized(or), this.hooks.changed(rr))
      }
      record(rr, Wr, or) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: rr,
          step: this.step,
          fps: Math.round(10 * Wr) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: or
        })
      }
    }
    var Gr = or(37302),
      tr = or(2755),
      er = or(5476),
      Ir = or(6223);
    const vr = "autoGraphics",
      Mr = "autoGraphicsProbe",
      Jr = 6048e5,
      qr = "startScale";

    function Hr() {
      return (0, Rr.H)(xr.d.get("clientEscMenuOptions").pixelScale) * (0, Rr.C)()
    }

    function ur() {
      const rr = Hr(),
        Wr = (0, Rr.o)(rr);
      return (0, nr.e)() ? function(rr, Wr) {
        const or = gW(rr, Wr) + 1;
        return rr.slice(or < rr.length ? or : 0)
      }(Wr, rr) : null === (0, nr.k)() ? Wr : Wr.slice(gW(Wr, rr))
    }
    let Tr = null;

    function Yr() {
      if (null === Tr) {
        const rr = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Wr,
            weakKeepShare: or
          } = gr.d.probe;
        if (null === rr) Tr = {
          share: (0, Xr.f)() ? or : 0,
          byUrl: !1
        };
        else {
          const mr = Number(rr),
            xr = 1 === mr ? (0, tr.h)() ? or : Wr : mr > .5 && mr < 1 ? mr : 0;
          0 !== mr && 0 === xr && console.warn(`?stepProbe=${rr} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Tr = {
            share: xr,
            byUrl: xr > 0
          }
        }
      }
      return Tr
    }

    function sr() {
      return Yr().share
    }

    function yr() {
      return Yr().byUrl ? Mr : vr
    }

    function ir() {
      const rr = Sr.g.getItem(yr());
      return "object" !== typeof rr || null === rr || "string" !== typeof rr.gpu ? null : rr
    }

    function Pr(rr) {
      return {
        untilEpochMs: Date.now() + (rr.untilMs - performance.now()),
        backoffMs: rr.backoffMs,
        fps: rr.fps
      }
    }

    function jr(rr) {
      return void 0 === rr || "number" !== typeof rr.fps ? null : {
        untilMs: performance.now() + (rr.untilEpochMs - Date.now()),
        backoffMs: rr.backoffMs,
        fps: rr.fps
      }
    }
    let rW = null;

    function WW() {
      if (null === rW) {
        const rr = new URLSearchParams(window.location.search).get("msaa");
        rW = xr.d.get("clientEscMenuOptions").antiAliasing && ("0" === rr || "1" !== rr && !(0, dr.d)("antiAliasing") && (0, tr.h)())
      }
      return rW
    }

    function oW(rr) {
      const Wr = "number" === typeof rr ? Date.now() - rr : -1;
      return Wr >= 0 && Wr < Jr
    }
    let mW = null;

    function xW() {
      return mW ??= (0, Vr.getDeviceDefaultPixelScale)(), VW(mW)
    }

    function VW(rr) {
      const Wr = xr.d.get("clientEscMenuOptions");
      return Wr.pixelSmoothing && !(0, dr.d)("pixelScale") && Wr.pixelScale === rr
    }
    let ZW = null,
      dW = 0;

    function RW() {
      if (null === ZW || dW !== Hr()) {
        var rr;
        dW = Hr();
        const Wr = Number(null !== (rr = new URLSearchParams(window.location.search).get(qr)) && void 0 !== rr ? rr : ""),
          or = ur();
        if (Wr > 0 && Wr <= 1) ZW = (0, Rr.y)(or, or[0] / Wr);
        else {
          const rr = ir(),
            Wr = gW(or, Hr()),
            mr = !(0, tr.m)() && oW(null === rr || void 0 === rr ? void 0 : rr.heldAt) && (null === rr || void 0 === rr ? void 0 : rr.heldTarget) === Hr() ? null === rr || void 0 === rr ? void 0 : rr.heldN : void 0;
          ZW = "number" === typeof mr ? Math.min(Wr, (0, Rr.y)(or, mr)) : Wr
        }
      }
      return ZW
    }

    function gW(rr, Wr) {
      return (0, Rr.y)(rr, (0, Rr.B)(Wr))
    }

    function XW(rr, Wr, or) {
      const mr = rr.length - 1;
      return !(0, Vr.isMobile)() || sr() > 0 && ((0, tr.h)() || (0, Xr.f)()) ? mr : Math.min(mr, Math.max(or, gW(rr, Wr) + gr.d.pixels.mobileRungsBelowStart))
    }

    function nW(rr, Wr) {
      var or;
      const mr = Wr.indexOf(null !== (or = rr.failedUpN) && void 0 !== or ? or : -1);
      return mr >= 0 && oW(rr.failedUpAt) ? {
        step: mr,
        untilMs: performance.now() + gr.d.stepUp.failWaitsMs[0]
      } : null
    }
    let SW = null,
      EW = !1,
      BW = "";
    const NW = new Set;

    function UW() {
      for (const rr of NW) rr()
    }

    function zW() {
      return EW ? null : (wW(), null === SW ? (null !== mW || null !== (0, Vr.peekGpuVendor)() ? xW() : VW(1)) ? RW() : null : xW() ? SW.currentStep() : null)
    }

    function DW() {
      const rr = zW();
      if (null === rr) return null;
      const Wr = ur(),
        or = Wr[Math.min(rr, Wr.length - 1)];
      return or === pW() ? null : or
    }

    function pW() {
      return (0, Rr.u)(xr.d.get("clientEscMenuOptions").pixelScale, (0, Rr.C)())
    }

    function KW() {
      if (!(0, nr.e)()) return pW();
      const rr = ur();
      return rr[gW(rr, Hr())]
    }

    function LW() {
      const rr = null === SW ? null : DW();
      return null !== rr && rr !== KW()
    }

    function lW() {
      const rr = null === SW ? null : DW();
      return null !== rr && rr > KW()
    }

    function QW() {
      UW()
    }

    function FW(rr) {
      return NW.add(rr), () => {
        NW.delete(rr)
      }
    }

    function aW(rr, Wr, or) {
      var xr;
      if (null !== SW || EW || (0, tr.m)()) return;
      const Vr = (0, Gr.c)(rr, Wr, or);
      null !== Vr && ((0, tr.o)(Vr.vendor), "" !== Vr.renderer && (0, mr.v)(Vr.vendor, Vr.renderer)), BW = `${rr}:${(null===Vr||void 0===Vr?void 0:Vr.renderer)||(null===Vr||void 0===Vr?void 0:Vr.vendor)||""}`, (null === (xr = ir()) || void 0 === xr ? void 0 : xr.gpu) !== BW && (Sr.g.setItem(yr(), {
        gpu: BW
      }), ZW = null), fW(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var rr;
          null === (rr = SW) || void 0 === rr || rr.hidden()
        } catch (Wr) {
          eW(), console.error("The quality steps stopped", Wr)
        }
      }))
    }
    let CW = 0,
      AW = !0;

    function fW() {
      var rr;
      const Wr = null !== (rr = ir()) && void 0 !== rr ? rr : {
          gpu: BW
        },
        or = ur();
      CW = Hr();
      const mr = RW();
      AW = or[0] === (0, Rr.o)(CW)[0] && null === (0, nr.k)(), SW = new br({
          changed: UW,
          pn: () => {
            OW({
              heldN: void 0
            })
          },
          held: rr => {
            var Wr;
            const or = ur()[rr],
              mr = {
                heldN: or,
                heldAt: Date.now(),
                heldTarget: Hr()
              };
            (null === (Wr = ir()) || void 0 === Wr ? void 0 : Wr.failedUpN) === or && (mr.failedUpN = void 0), OW(mr)
          },
          upFailed: rr => {
            OW({
              failedUpN: ur()[rr],
              failedUpAt: Date.now()
            })
          },
          noGain: rr => {
            OW({
              noGain: null === rr ? void 0 : Pr(rr)
            })
          }
        }, {
          lowest: XW(or, CW, mr),
          startStep: mr,
          noGain: AW ? jr(Wr.noGain) : null,
          storesNoGain: AW,
          upWait: nW(Wr, or),
          probeShare: sr(),
          fpsCap: (0, nr.k)()
        }),
        function(rr) {
          const Wr = {
            get step() {
              return rr.currentStep()
            },
            get n() {
              var rr;
              return null !== (rr = DW()) && void 0 !== rr ? rr : pW()
            },
            get scale() {
              var rr;
              return (0, Rr.o)(Hr())[0] / (null !== (rr = DW()) && void 0 !== rr ? rr : pW())
            },
            get msaaOff() {
              return WW()
            },
            get probeShare() {
              return sr()
            },
            log: rr.log,
            windows: rr.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Wr,
            configurable: !0
          })
        }(SW), UW()
    }

    function wW() {
      null !== SW && Hr() !== CW && (ZW = null, fW())
    }

    function OW(rr) {
      Sr.g.setItem(yr(), {
        ...ir(),
        ...rr,
        gpu: BW
      })
    }
    let kW = 0,
      hW = 0,
      cW = 0,
      bW = !1;

    function GW() {
      kW++
    }

    function tW(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      wW(), null !== SW && (rr - cW >= 1e3 && (bW = kW - hW > gr.d.sceneChange.meshesPerSecond, hW = kW, cW = rr), Ir.b.isHeld() || er.c.isHeld() ? SW.paused(rr) : SW.frame(rr, Wr, or && !document.hidden && xW(), bW || mr > 0 || (0, Zr.p)()))
    }

    function eW() {
      if (!EW) {
        EW = !0, null !== SW && (SW = null, AW && OW({
          noGain: void 0
        }));
        try {
          UW()
        } catch (rr) {
          console.error("The quality steps' resize to the player's n failed", rr)
        }
      }
    }

    function IW() {
      var rr;
      null === (rr = SW) || void 0 === rr || rr.resized(performance.now())
    }
  },
  37302: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    var mr = or(103),
      xr = or(765);

    function Vr(rr, Wr, or) {
      if ("webgpu" === rr) return or ? ((0, mr.seedGpuVendor)(or), {
        vendor: or,
        renderer: ""
      }) : null;
      try {
        const or = function(rr, Wr) {
          if ("transferControlToOffscreen" in Wr) return "webgl" === rr ? Wr.getContext("webgl2") : Wr.getContext("webgl");
          return Wr.getContext("webgl2")
        }(rr, Wr);
        "webgl" === rr && or && (0, xr.H)(or);
        const Vr = null === or || void 0 === or ? void 0 : or.getExtension("WEBGL_debug_renderer_info");
        if (or && Vr) {
          const rr = String(or.getParameter(Vr.UNMASKED_VENDOR_WEBGL)),
            Wr = String(or.getParameter(Vr.UNMASKED_RENDERER_WEBGL));
          return (0, mr.seedGpuVendor)(rr), (0, xr.N)(rr, Wr), {
            vendor: rr,
            renderer: Wr
          }
        }
        or && (0, xr.N)(String(or.getParameter(or.VENDOR)), String(or.getParameter(or.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);