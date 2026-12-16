export const id = 290;
export const ids = [290];
export const modules = {
  38882: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uJ,
      e: () => WJ,
      i: () => lJ,
      k: () => UJ,
      n: () => zJ,
      r: () => FJ,
      s: () => VJ,
      v: () => bJ,
      z: () => jJ,
      C: () => vJ,
      D: () => GJ
    });
    var pI = iI(991),
      rI = iI(12),
      mI = iI(114),
      EI = iI(2228),
      gI = iI(6994),
      wI = iI(5931),
      MI = iI(5939),
      uI = iI(6087),
      xI = iI(6085),
      kI = iI(32);
    const {
      windows: eI,
      target: PI,
      stepDown: DI,
      stepUp: LI,
      noGain: XI,
      probe: HI
    } = MI.c, qI = 1e3 / 60 * 1.08, hI = 1e3 / 55, ZI = 1e3 / 45, KI = 1e3 / 30 * .92, yI = 1e3 / 30 * 1.08;
    class cI {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(II, JI) {
        const iI = II - this.lastMs;
        this.lastMs = II;
        const pI = function(II) {
          if (II <= 0 || II > 100) return -1;
          if (II <= qI) return 0;
          if (II >= hI && II <= ZI) return 1;
          return II >= KI && II <= yI ? 2 : -1
        }(iI);
        0 === pI && 2 === this.runBand && JI && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), pI !== this.runBand && (this.runBand = pI, this.runLength = 0), pI < 0 || ++this.runLength < 3 || (0 === pI ? this.votes60++ : 1 === pI ? (this.votesMid++, this.sumMidMs += iI) : (this.votes30++, JI && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function nI(II, JI, iI) {
      const {
        fast: pI,
        masked: rI,
        longFrame: mI,
        paced: EI
      } = II;
      return !mI && (pI && !EI || JI) ? rI && !iI ? "hold" : "rise" : rI ? II.dropping ? "break" : "hold" : (mI ? pI || JI : pI && !iI) ? "hold" : "break"
    }
    const CI = eI.windowMs,
      FI = eI.settleMs,
      NI = eI.graceMs,
      AI = eI.minIntervals,
      VI = 1e3 * AI / CI,
      bI = Math.floor(1e4 / CI),
      WI = XI.backoffMs,
      GI = XI.maxMs;
    class jI {
      constructor(II, JI) {
        let {
          lowest: iI,
          startStep: pI = 0,
          noGain: rI = null,
          storesNoGain: mI = !0,
          upWait: EI = null,
          probeShare: gI = 0,
          fpsCap: wI = null
        } = JI;
        this.hooks = II, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(HI.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new cI, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(PI.maxFps, null !== wI && void 0 !== wI ? wI : PI.maxFps), this.lastTargetFps = this.maxFps, this.lowest = iI, this.probeShare = gI, this.step = Math.min(pI, iI), this.storesNoGain = mI, this.noGain = mI ? rI : null, this.climbing = this.step > 0;
        const MI = iI + 1;
        this.downUntilMs = new Array(MI).fill(0), this.downBackoffMs = new Array(MI).fill(0), this.noGainFps = new Array(MI).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(MI).fill(0), this.lenientUpFps = new Array(MI).fill(0), this.lenientUpAtMs = new Array(MI).fill(0), this.upFailures = new Array(MI).fill(0), this.upUntilMs = new Array(MI).fill(0), this.probeFailures = new Array(MI).fill(0), this.probeUntilMs = new Array(MI).fill(0), null !== EI && EI.step >= 0 && EI.step < MI && (this.upUntilMs[EI.step] = EI.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(II, iI && !pI), !iI) return void this.leave(II);
        const rI = II - this.lastFrameMs,
          mI = this.resizeStall(II);
        if (rI > 2e3 && !mI && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = II, this.quietUntilMs = Math.max(this.quietUntilMs, II + NI), this.graceUntilMs = II + NI, this.windowStartMs = -1, void(this.slowStartMs = -1);
        rI > 500 && (this.hitch(II), mI && (this.slowStartMs = -1)), this.lastFrameMs = II, II >= this.quietUntilMs && this.countWindow(II, JI, pI) || JI && II >= this.graceUntilMs && this.countSlow(II, pI)
      }
      countWindow(II, JI, iI) {
        if (this.windowStartMs < 0) return !!JI && (this.windowStartMs = II, this.lastDrawnMs = II, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = iI, !1);
        if (this.windowMasked ||= iI, !JI) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, II - this.lastDrawnMs), this.lastDrawnMs = II;
        const pI = II - this.windowStartMs;
        if (pI < CI) return !1;
        const rI = this.windowIntervals,
          mI = 1e3 * rI / pI,
          EI = this.windowHeld,
          gI = this.windowMaxIntervalMs,
          wI = this.windowMasked;
        if (this.windowStartMs = -1, rI < AI) return !1;
        this.slowStartMs = -1;
        const MI = this.targetFps();
        return this.decide(mI, 1, {
          fast: mI >= MI * PI.cleanShare,
          dropping: mI < MI * PI.dropShare,
          masked: wI,
          longFrame: gI > PI.cleanMaxIntervalMs,
          paced: EI > PI.maxHeldFrames && mI < .999 * MI
        }, II), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(II, JI) {
        if (this.slowStartMs < 0) return this.slowStartMs = II, this.slowIntervals = 0, void(this.slowMasked = JI);
        this.slowMasked ||= JI, this.slowIntervals++;
        const iI = II - this.slowStartMs;
        if (iI < 1e4) return;
        const pI = 1e3 * this.slowIntervals / iI,
          rI = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(II, JI), pI < VI && (this.windowStartMs = -1, this.decide(pI, bI, {
          fast: !1,
          dropping: !0,
          masked: rI,
          longFrame: !1,
          paced: !1
        }, II))
      }
      resizeStall(II) {
        return this.lastFrameMs - this.resizedMs <= FI && II - this.lastFrameMs <= 15e3
      }
      paused(II) {
        this.refresh.frame(II, !1), II - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, II + NI), this.graceUntilMs = II + NI), this.lastFrameMs = II, this.slowStartMs = -1, this.hitch(II)
      }
      resized(II) {
        this.resizedMs = II, this.hitch(II)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(II) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(II))
      }
      hitch(II) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, II + FI)
      }
      left(II) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const JI = this.phase;
        "watch" !== JI.kind && (this.phase = {
          kind: "watch"
        }, "down" === JI.kind && (this.downUntilMs[JI.from] = II + WI, this.noGainFps[JI.from] = 0, 0 === JI.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, II + WI)
        })), this.setStep(JI.from, 0, II, "left"), "up" === JI.kind && (this.climbed = JI.fromClimbed))
      }
      decide(II, JI, iI, pI) {
        const {
          dropping: rI,
          masked: mI
        } = iI;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: pI,
          step: this.step,
          fps: Math.round(10 * II) / 10,
          windows: JI,
          masked: mI,
          dropping: rI
        });
        const EI = this.phase;
        switch (EI.kind) {
          case "watch": {
            mI || 1 !== JI || (this.baseFps[this.baseNext] = II, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const EI = !rI && this.keptAfterDip(this.step) && II >= this.keptFps[this.step] * LI.recoverGain;
            return void this.watch(II, JI, nI(iI, EI, !1), rI, mI, pI)
          }
          case "down": {
            if (EI.judged += JI, EI.fpsSum += II * JI, EI.minFps = Math.min(EI.minFps, II), mI || (EI.clean += JI, EI.cleanFpsSum += II * JI, EI.cleanMinFps = Math.min(EI.cleanMinFps, II)), EI.judged < DI.judgeWindows) return;
            const iI = EI.clean > 0 ? EI.cleanFpsSum / EI.clean : EI.fpsSum / EI.judged;
            if (iI >= EI.fromFps * DI.keepGain) {
              const II = EI.clean > 0 ? EI.cleanMinFps : EI.minFps;
              this.keepDown(EI.from, EI.fromFps, iI, Math.min(II, EI.fromFps * DI.keepGain), pI)
            } else this.noGainFrom(EI, iI, pI);
            return
          }
          case "up": {
            const JI = this.keptAfterDip(EI.from),
              gI = nI(iI, JI && !rI, !0);
            if ("hold" === gI && (EI.maskedHolds += mI ? 1 : 0, ++EI.holds <= LI.trialHoldWindows)) return;
            if ("rise" !== gI) return mI || "hold" === gI && EI.maskedHolds > 0 ? this.spoilTrial(EI, II, pI) : this.failTrialOf(EI, II, pI), void(this.climbed = EI.fromClimbed);
            if (EI.fpsSum += II, mI || (EI.cleanJudged++, EI.cleanFpsSum += II), ++EI.judged >= LI.trialWindows) {
              const iI = EI.cleanJudged > 0,
                rI = iI ? EI.cleanFpsSum / EI.cleanJudged : EI.fpsSum / EI.judged;
              if (JI && !this.probeBarMet(rI, EI.baseFps)) return iI ? this.failTrialOf(EI, II, pI) : this.spoilTrial(EI, II, pI), void(this.climbed = EI.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: EI.from,
                heldWindows: 0,
                below: EI.fromClimbed
              }, this.lenientUpFps[this.step] = JI ? EI.fpsSum / EI.judged : 0, this.lenientUpAtMs[this.step] = pI, this.record(pI, II, "up_kept")
            }
            return
          }
        }
      }
      watch(II, JI, iI, pI, rI, mI) {
        const EI = this.climbed;
        null !== EI && !pI && !rI && ++EI.heldWindows >= LI.heldWindows && (this.climbed = null, this.record(mI, II, "held"), this.hooks.held(this.step)), pI ? (this.dropRun += JI, this.dropRunFpsSum += II * JI, this.dropRunMasked ||= rI, rI || (this.dropRunClean += JI, this.dropRunCleanFpsSum += II * JI)) : this.resetDropRun(), "hold" !== iI && (this.cleanRun = "rise" === iI ? this.cleanRun + 1 : 0), pI ? this.probeQuiet = 0 : rI || this.probeQuiet++;
        const gI = null !== this.climbed ? LI : DI;
        if (this.dropRun >= (this.dropRunMasked ? gI.maskedWindows : gI.dropWindows)) {
          const JI = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            iI = this.dropRunClean >= DI.dropWindows && JI < this.noGainFps[this.step] * XI.heavierShare;
          this.resetDropRun();
          const pI = this.climbed;
          return void(null !== pI ? (this.failUp(this.step, pI.from, II, mI), this.climbed = pI.below) : this.step < this.lowest && (iI || this.waitOver(mI)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: JI,
            early: !this.waitOver(mI),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, JI, mI, "down")))
        }
        const wI = this.step - 1;
        wI < 0 || mI < this.upUntilMs[wI] || (this.cleanRun >= (this.climbing ? LI.climbWindows : LI.cleanWindows) ? this.tryUp(II, mI, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= HI.windows && this.baseCount > 0 && mI >= this.probeUntilMs[wI] && this.tryUp(II, mI, "probe"))
      }
      tryUp(II, JI, iI) {
        const pI = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: pI,
          probe: "probe" === iI,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, II, JI, iI)
      }
      probeBarMet(II, JI) {
        return 0 === this.probeShare || 0 === JI || II >= Math.min(JI, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const II = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((II, JI) => II - JI)),
          JI = II.length >> 1;
        return 0 === II.length ? 0 : II.length % 2 === 1 ? II[JI] : (II[JI - 1] + II[JI]) / 2
      }
      waitOver(II) {
        return !(0 === this.step && null !== this.noGain && II < this.noGain.untilMs) && II >= this.downUntilMs[this.step]
      }
      keptAfterDip(II) {
        return this.keptFps[II] > 0
      }
      keepDown(II, JI, iI, pI, rI) {
        this.watchAt(this.step), this.keptFps[this.step] = pI;
        const mI = this.lenientUpFps[II];
        mI > 0 && rI - this.lenientUpAtMs[II] < LI.lenientFailMs && JI * LI.recoverGain >= mI && this.failTrial(II, rI), this.downBackoffMs[II] = 0, this.noGainFps[II] = 0, this.record(rI, iI, "down_kept"), 0 === II && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Px(this.step)
      }
      noGainFrom(II, JI, iI) {
        var pI, rI;
        let {
          from: mI,
          fromFps: EI,
          early: gI
        } = II;
        const wI = 0 === mI && this.storesNoGain,
          MI = wI ? null !== (pI = null === (rI = this.noGain) || void 0 === rI ? void 0 : rI.backoffMs) && void 0 !== pI ? pI : 0 : this.downBackoffMs[mI],
          uI = 0 === MI ? WI : gI ? MI : Math.min(2 * MI, GI),
          xI = Math.max(EI, JI);
        this.downBackoffMs[mI] = uI, this.downUntilMs[mI] = iI + uI, this.noGainFps[mI] = xI, wI && (this.noGain = {
          untilMs: iI + uI,
          backoffMs: uI,
          fps: xI
        }, this.hooks.noGain(this.noGain)), this.watchAt(mI), this.setStep(mI, JI, iI, "no_gain")
      }
      spoilTrial(II, JI, iI) {
        II.probe && (this.probeUntilMs[this.step] = iI + LI.failWaitsMs[0]), this.watchAt(II.from), this.setStep(II.from, JI, iI, "spoiled")
      }
      failTrialOf(II, JI, iI) {
        if (!II.probe) return void this.failUp(this.step, II.from, JI, iI);
        const pI = LI.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = iI + pI[Math.min(++this.probeFailures[this.step], pI.length) - 1], this.watchAt(II.from), this.setStep(II.from, JI, iI, "up_failed")
      }
      failUp(II, JI, iI, pI) {
        this.failTrial(II, pI), this.watchAt(JI), this.setStep(JI, iI, pI, "up_failed")
      }
      failTrial(II, JI) {
        this.climbing = !1, this.lenientUpFps[II] = 0;
        const iI = LI.failWaitsMs;
        this.upUntilMs[II] = JI + iI[Math.min(++this.upFailures[II], iI.length) - 1], this.hooks.upFailed(II)
      }
      watchAt(II) {
        this.phase = {
          kind: "watch"
        }, this.climbed = II === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(II, JI, iI, pI) {
        const rI = II !== this.step;
        rI && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = II, this.record(iI, JI, pI), rI && (this.slowStartMs = -1, this.resized(iI), this.hooks.changed(II, this.log[this.log.length - 1]))
      }
      record(II, JI, iI) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: II,
          step: this.step,
          fps: Math.round(10 * JI) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: iI
        })
      }
    }
    var oI = iI(1005),
      fI = iI(904);
    const sI = ["target", "chosen", "stopped"];
    const tI = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function SI(II) {
      var JI;
      const iI = Math.floor(II + 1e-6),
        pI = null !== (JI = tI[iI]) && void 0 !== JI ? JI : "many";
      return II - iI < .001 ? pI : `${pI} plus`
    }

    function TI(II) {
      let {
        fps: JI,
        targetFps: iI
      } = II;
      if (null === JI || null === iI || iI <= 0) return "fps unread";
      const {
        cleanShare: pI,
        dropShare: rI
      } = MI.c.target;
      return JI >= iI * pI ? "fps at target" : JI < iI * rI ? "fps dropping" : "fps near target"
    }

    function dI(II) {
      let {
        dpr: JI,
        displayScale: iI
      } = II;
      return null === iI ? "display scale none" : Math.abs(JI - iI) < .001 ? "display scale same" : "display scale zoomed"
    }

    function aI() {
      var II, JI;
      if ("undefined" === typeof document) return !1;
      const iI = document;
      return null !== (null !== (II = null !== (JI = iI.fullscreenElement) && void 0 !== JI ? JI : iI.webkitFullscreenElement) && void 0 !== II ? II : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const OI = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(II) {
        const JI = !sI.includes(II);
        return !(this.sent.has(II) || JI && this.governorSent >= 3) && (this.sent.add(II), JI && this.governorSent++, !0)
      }
    };
    var YI = iI(38888),
      RI = iI(3174),
      QI = iI(6145),
      UI = iI(6964);
    const lI = "autoGraphics",
      vI = "autoGraphicsProbe",
      zI = 6048e5,
      BI = "startScale";

    function IJ() {
      return (0, wI.H)(rI.d.get("clientEscMenuOptions").pixelScale) * (0, wI.C)()
    }

    function JJ() {
      const II = IJ(),
        JI = (0, wI.p)(II);
      return (0, xI.b)() ? function(II, JI) {
        const iI = HJ(II, JI) + 1;
        return II.slice(iI < II.length ? iI : 0)
      }(JI, II) : null === (0, xI.f)() ? JI : JI.slice(HJ(JI, II))
    }
    let iJ = null;

    function pJ() {
      if (null === iJ) {
        const II = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: JI,
            weakKeepShare: iI
          } = MI.c.probe;
        if (null === II) iJ = {
          share: (0, uI.e)() ? iI : 0,
          byUrl: !1
        };
        else {
          const pI = Number(II),
            rI = 1 === pI ? (0, RI.f)() ? iI : JI : pI > .5 && pI < 1 ? pI : 0;
          0 !== pI && 0 === rI && console.warn(`?stepProbe=${II} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), iJ = {
            share: rI,
            byUrl: rI > 0
          }
        }
      }
      return iJ
    }

    function rJ() {
      return pJ().share
    }

    function mJ() {
      return pJ().byUrl ? vI : lI
    }

    function EJ() {
      const II = kI.g.getItem(mJ());
      return "object" !== typeof II || null === II || "string" !== typeof II.gpu ? null : II
    }

    function gJ(II) {
      return {
        untilEpochMs: Date.now() + (II.untilMs - performance.now()),
        backoffMs: II.backoffMs,
        fps: II.fps
      }
    }

    function wJ(II) {
      return void 0 === II || "number" !== typeof II.fps ? null : {
        untilMs: performance.now() + (II.untilEpochMs - Date.now()),
        backoffMs: II.backoffMs,
        fps: II.fps
      }
    }
    let MJ = null;

    function uJ() {
      if (null === MJ) {
        const II = new URLSearchParams(window.location.search).get("msaa");
        MJ = rI.d.get("clientEscMenuOptions").antiAliasing && ("0" === II || "1" !== II && !(0, gI.g)("antiAliasing") && (0, RI.f)())
      }
      return MJ
    }

    function xJ(II) {
      const JI = "number" === typeof II ? Date.now() - II : -1;
      return JI >= 0 && JI < zI
    }
    let kJ = null;

    function eJ() {
      return kJ ??= (0, mI.getDeviceDefaultPixelScale)(), PJ(kJ)
    }

    function PJ(II) {
      const JI = rI.d.get("clientEscMenuOptions");
      return JI.pixelSmoothing && !(0, gI.g)("pixelScale") && JI.pixelScale === II
    }
    let DJ = null,
      LJ = 0;

    function XJ() {
      if (null === DJ || LJ !== IJ()) {
        var II;
        LJ = IJ();
        const JI = Number(null !== (II = new URLSearchParams(window.location.search).get(BI)) && void 0 !== II ? II : ""),
          iI = JJ();
        if (JI > 0 && JI <= 1) DJ = (0, wI.z)(iI, iI[0] / JI);
        else {
          const II = EJ(),
            JI = HJ(iI, IJ()),
            pI = !(0, RI.n)() && xJ(null === II || void 0 === II ? void 0 : II.heldAt) && (null === II || void 0 === II ? void 0 : II.heldTarget) === IJ() ? null === II || void 0 === II ? void 0 : II.heldN : void 0;
          DJ = "number" === typeof pI ? Math.min(JI, (0, wI.z)(iI, pI)) : JI
        }
      }
      return DJ
    }

    function HJ(II, JI) {
      return (0, wI.z)(II, (0, wI.A)(JI))
    }

    function qJ(II, JI, iI) {
      const pI = II.length - 1,
        rI = HJ(II, JI);
      if (!(0, mI.isMobile)()) {
        const JI = II[rI] * MI.c.pixels.desktopCeilingRatio - 1e-9;
        let mI = rI;
        for (; mI < pI && II[mI + 1] < JI;) mI++;
        return Math.max(iI, mI)
      }
      return rJ() > 0 && ((0, RI.f)() || (0, uI.e)()) ? pI : Math.min(pI, Math.max(iI, rI + MI.c.pixels.mobileRungsBelowStart))
    }

    function hJ(II, JI) {
      var iI;
      const pI = JI.indexOf(null !== (iI = II.failedUpN) && void 0 !== iI ? iI : -1);
      return pI >= 0 && xJ(II.failedUpAt) ? {
        step: pI,
        untilMs: performance.now() + MI.c.stepUp.failWaitsMs[0]
      } : null
    }
    let ZJ = null,
      KJ = !1,
      yJ = "";
    const cJ = new Set;

    function nJ() {
      for (const II of cJ) II()
    }

    function CJ() {
      return KJ ? null : (tJ(), null === ZJ ? (null !== kJ || null !== (0, mI.peekGpuVendor)() ? eJ() : PJ(1)) ? XJ() : null : eJ() ? ZJ.currentStep() : null)
    }

    function FJ() {
      const II = CJ();
      if (null === II) return null;
      const JI = JJ(),
        iI = JI[Math.min(II, JI.length - 1)];
      return iI === NJ() ? null : iI
    }

    function NJ() {
      return (0, wI.w)(rI.d.get("clientEscMenuOptions").pixelScale, (0, wI.C)())
    }

    function AJ() {
      if (!(0, xI.b)()) return NJ();
      const II = JJ();
      return II[HJ(II, IJ())]
    }

    function VJ() {
      const II = null === ZJ ? null : FJ();
      return null !== II && II !== AJ()
    }

    function bJ() {
      const II = null === ZJ ? null : FJ();
      return null !== II && II > AJ()
    }

    function WJ() {
      nJ(), dJ("chosen", TJ())
    }

    function GJ(II) {
      return cJ.add(II), () => {
        cJ.delete(II)
      }
    }

    function jJ(II, JI, iI) {
      var rI;
      if (null !== ZJ || KJ || (0, RI.n)()) return;
      const mI = (0, YI.b)(II, JI, iI);
      null !== mI && ((0, RI.r)(mI.vendor), "" !== mI.renderer && (0, pI.v)(mI.vendor, mI.renderer)), yJ = `${II}:${(null===mI||void 0===mI?void 0:mI.renderer)||(null===mI||void 0===mI?void 0:mI.vendor)||""}`, (null === (rI = EJ()) || void 0 === rI ? void 0 : rI.gpu) !== yJ && (kI.g.setItem(mJ(), {
        gpu: yJ
      }), DJ = null), sJ(), SJ.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var II;
          null === (II = ZJ) || void 0 === II || II.hidden()
        } catch (JI) {
          vJ(), console.error("The quality steps stopped", JI)
        }
      }))
    }
    let oJ = 0,
      fJ = !0;

    function sJ() {
      var II;
      const JI = null !== (II = EJ()) && void 0 !== II ? II : {
          gpu: yJ
        },
        iI = JJ();
      oJ = IJ();
      const pI = XJ();
      fJ = iI[0] === (0, wI.p)(oJ)[0] && null === (0, xI.f)(), ZJ = new jI({
          changed: (II, JI) => {
            nJ(), dJ(JI.why, {
              fps: "left" === JI.why ? null : JI.fps,
              targetFps: JI.targetFps
            })
          },
          Px: () => {
            aJ({
              heldN: void 0
            })
          },
          held: II => {
            var JI;
            const iI = JJ()[II],
              pI = {
                heldN: iI,
                heldAt: Date.now(),
                heldTarget: IJ()
              };
            (null === (JI = EJ()) || void 0 === JI ? void 0 : JI.failedUpN) === iI && (pI.failedUpN = void 0), aJ(pI)
          },
          upFailed: II => {
            aJ({
              failedUpN: JJ()[II],
              failedUpAt: Date.now()
            })
          },
          noGain: II => {
            aJ({
              noGain: null === II ? void 0 : gJ(II)
            })
          }
        }, {
          lowest: qJ(iI, oJ, pI),
          startStep: pI,
          noGain: fJ ? wJ(JI.noGain) : null,
          storesNoGain: fJ,
          upWait: hJ(JI, iI),
          probeShare: rJ(),
          fpsCap: (0, xI.f)()
        }),
        function(II) {
          const JI = {
            get step() {
              return II.currentStep()
            },
            get n() {
              var II;
              return null !== (II = FJ()) && void 0 !== II ? II : NJ()
            },
            get scale() {
              var II;
              return (0, wI.p)(IJ())[0] / (null !== (II = FJ()) && void 0 !== II ? II : NJ())
            },
            get msaaOff() {
              return uJ()
            },
            get probeShare() {
              return rJ()
            },
            log: II.log,
            windows: II.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: JI,
            configurable: !0
          })
        }(ZJ), nJ()
    }

    function tJ() {
      if (null !== ZJ && IJ() !== oJ) {
        const II = TJ();
        DJ = null, sJ(), dJ("target", II)
      }
    }
    const SJ = new class {
      constructor(II, JI) {
        this.send = II, this.read = JI, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(II, JI) {
        const iI = this.last;
        null !== iI && this.guarded((() => {
          const pI = this.read();
          if (pI.n !== iI.n || pI.target !== iI.target) {
            const rI = "target" === II && pI.pixelScale !== iI.pixelScale ? "chosen" : II;
            this.send({
              fromN: iI.n,
              toN: pI.n,
              fromTarget: iI.target,
              toTarget: pI.target,
              pixelScale: pI.pixelScale,
              why: rI,
              ...JI
            })
          }
          this.last = pI
        }))
      }
      guarded(II) {
        try {
          II()
        } catch (JI) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", JI)
        }
      }
    }((function(II) {
      try {
        if (!OI.take(II.why)) return;
        const JI = function(II) {
            var JI;
            return {
              ...II,
              dpr: (0, wI.m)(),
              displayScale: null !== (JI = (0, oI.c)()) && void 0 !== JI ? JI : null,
              fullscreen: aI(),
              iframe: (0, fI.g)(),
              pageMs: performance.now()
            }
          }(II),
          pI = function(II) {
            const {
              fromN: JI,
              toN: iI,
              why: pI,
              fullscreen: rI,
              iframe: mI
            } = II;
            return [`pixel n ${SI(JI)} to ${SI(iI)}`, pI, TI(II), dI(II), "fullscreen " + (rI ? "yes" : "no"), "iframe " + (mI ? "yes" : "no")].join(", ")
          }(JI),
          rI = function(II) {
            return {
              why: II.why,
              fps: null === II.fps ? "unread" : "read",
              displayScale: null === II.displayScale ? "none" : "measured",
              fullscreen: String(II.fullscreen),
              iframe: String(II.iframe)
            }
          }(JI),
          mI = function(II) {
            const JI = {
              fromN: II.fromN,
              toN: II.toN,
              fromTarget: II.fromTarget,
              toTarget: II.toTarget,
              pixelScale: II.pixelScale,
              dpr: II.dpr,
              pageMinutes: Math.round(II.pageMs / 6e4 * 100) / 100
            };
            return null !== II.fps && (JI.fps = II.fps), null !== II.targetFps && (JI.targetFps = II.targetFps), null !== II.displayScale && (JI.displayScale = II.displayScale), JI
          }(JI);
        Promise.all([iI.e(110), iI.e(125), iI.e(310), iI.e(170), iI.e(190)]).then((() => iI(41864))).then((II => {
          let {
            reportPixelNChange: iI
          } = II;
          iI(JI.why, pI, rI, mI)
        })).catch((II => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", II)
        }))
      } catch (JI) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", JI)
      }
    }), (() => {
      var II;
      const JI = (0, wI.H)(rI.d.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (II = FJ()) && void 0 !== II ? II : NJ(),
        target: IJ(),
        pixelScale: JI,
        auto: eJ()
      }
    }));

    function TJ() {
      var II, JI, iI, pI, rI;
      return {
        fps: null !== (II = null === (JI = ZJ) || void 0 === JI || null === (iI = JI.windows.at(-1)) || void 0 === iI ? void 0 : iI.fps) && void 0 !== II ? II : null,
        targetFps: null !== (pI = null === (rI = ZJ) || void 0 === rI ? void 0 : rI.lastTarget()) && void 0 !== pI ? pI : null
      }
    }

    function dJ(II, JI) {
      null !== ZJ && IJ() !== oJ || SJ.note(II, JI)
    }

    function aJ(II) {
      kI.g.setItem(mJ(), {
        ...EJ(),
        ...II,
        gpu: yJ
      })
    }
    let OJ = 0,
      YJ = 0,
      RJ = 0,
      QJ = !1;

    function UJ() {
      OJ++
    }

    function lJ(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (tJ(), null === ZJ) return;
      II - RJ >= 1e3 && (QJ = OJ - YJ > MI.c.sceneChange.meshesPerSecond, YJ = OJ, RJ = II);
      const rI = eJ(),
        mI = SJ.lastAuto();
      null !== mI && rI !== mI && dJ("chosen", TJ()), UI.e.isHeld() || QI.d.isHeld() ? ZJ.paused(II) : ZJ.frame(II, JI, iI && !document.hidden && rI, QJ || pI > 0 || (0, EI.v)())
    }

    function vJ() {
      if (KJ) return;
      KJ = !0;
      const II = TJ();
      null !== ZJ && (ZJ = null, fJ && aJ({
        noGain: void 0
      }));
      try {
        nJ()
      } catch (JI) {
        console.error("The quality steps' resize to the player's n failed", JI)
      }
      dJ("stopped", II)
    }

    function zJ() {
      var II;
      null === (II = ZJ) || void 0 === II || II.resized(performance.now())
    }
  },
  38888: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    var pI = iI(114),
      rI = iI(841);

    function mI(II, JI, iI) {
      if ("webgpu" === II) return iI ? ((0, pI.seedGpuVendor)(iI), {
        vendor: iI,
        renderer: ""
      }) : null;
      try {
        const iI = function(II, JI) {
          if ("transferControlToOffscreen" in JI) return "webgl" === II ? JI.getContext("webgl2") : JI.getContext("webgl");
          return JI.getContext("webgl2")
        }(II, JI);
        "webgl" === II && iI && (0, rI.z)(iI);
        const mI = null === iI || void 0 === iI ? void 0 : iI.getExtension("WEBGL_debug_renderer_info");
        if (iI && mI) {
          const II = String(iI.getParameter(mI.UNMASKED_VENDOR_WEBGL)),
            JI = String(iI.getParameter(mI.UNMASKED_RENDERER_WEBGL));
          return (0, pI.seedGpuVendor)(II), (0, rI.C)(II, JI), {
            vendor: II,
            renderer: JI
          }
        }
        iI && (0, rI.C)(String(iI.getParameter(iI.VENDOR)), String(iI.getParameter(iI.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);