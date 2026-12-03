export const id = 241;
export const ids = [241];
export const modules = {
  36652: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => Uu,
      g: () => iu,
      k: () => ju,
      o: () => Zu,
      r: () => ru,
      v: () => bu,
      y: () => Cu,
      A: () => vu,
      E: () => Gu,
      F: () => Qu,
      H: () => su
    });
    var tU = FU(292),
      aU = FU(22),
      gU = FU(101),
      pU = FU(1999),
      nU = FU(5949),
      NU = FU(4742),
      dU = FU(4745),
      AU = FU(4836),
      oU = FU(34);
    const {
      windows: WU,
      target: KU,
      stepDown: xU,
      stepUp: LU,
      noGain: eU,
      probe: bU
    } = dU.e, qU = 1e3 / 60 * 1.08, CU = 1e3 / 55, vU = 1e3 / 45, iU = 1e3 / 30 * .92, sU = 1e3 / 30 * 1.08;
    class GU {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(UU, uU) {
        const FU = UU - this.lastMs;
        this.lastMs = UU;
        const tU = function(UU) {
          if (UU <= 0 || UU > 100) return -1;
          if (UU <= qU) return 0;
          if (UU >= CU && UU <= vU) return 1;
          return UU >= iU && UU <= sU ? 2 : -1
        }(FU);
        0 === tU && 2 === this.runBand && uU && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), tU !== this.runBand && (this.runBand = tU, this.runLength = 0), tU < 0 || ++this.runLength < 3 || (0 === tU ? this.votes60++ : 1 === tU ? (this.votesMid++, this.sumMidMs += FU) : (this.votes30++, uU && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function PU(UU, uU, FU) {
      const {
        fast: tU,
        masked: aU,
        longFrame: gU,
        paced: pU
      } = UU;
      return !gU && (tU && !pU || uU) ? aU && !FU ? "hold" : "rise" : aU ? UU.dropping ? "break" : "hold" : (gU ? tU || uU : tU && !FU) ? "hold" : "break"
    }
    const hU = WU.windowMs,
      EU = WU.settleMs,
      yU = WU.graceMs,
      cU = WU.minIntervals,
      zU = 1e3 * cU / hU,
      JU = Math.floor(1e4 / hU),
      SU = eU.backoffMs,
      ZU = eU.maxMs;
    class jU {
      constructor(UU, uU) {
        let {
          lowest: FU,
          startStep: tU = 0,
          noGain: aU = null,
          upWait: gU = null,
          probeShare: pU = 0
        } = uU;
        this.hooks = UU, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(bU.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new GU, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = KU.maxFps, this.lowest = FU, this.probeShare = pU, this.step = Math.min(tU, FU), this.noGain = aU, this.climbing = this.step > 0;
        const nU = FU + 1;
        this.downUntilMs = new Array(nU).fill(0), this.downBackoffMs = new Array(nU).fill(0), this.noGainFps = new Array(nU).fill(0), this.noGainFps[0] = null === aU ? 0 : aU.fps, this.keptFps = new Array(nU).fill(0), this.lenientUpFps = new Array(nU).fill(0), this.lenientUpAtMs = new Array(nU).fill(0), this.upFailures = new Array(nU).fill(0), this.upUntilMs = new Array(nU).fill(0), this.probeFailures = new Array(nU).fill(0), this.probeUntilMs = new Array(nU).fill(0), null !== gU && gU.step >= 0 && gU.step < nU && (this.upUntilMs[gU.step] = gU.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(UU, FU && !tU), !FU) return void this.leave(UU);
        const aU = UU - this.lastFrameMs,
          gU = this.resizeStall(UU);
        if (aU > 2e3 && !gU && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = UU, this.quietUntilMs = Math.max(this.quietUntilMs, UU + yU), this.graceUntilMs = UU + yU, this.windowStartMs = -1, void(this.slowStartMs = -1);
        aU > 500 && (this.hitch(UU), gU && (this.slowStartMs = -1)), this.lastFrameMs = UU, UU >= this.quietUntilMs && this.countWindow(UU, uU, tU) || uU && UU >= this.graceUntilMs && this.countSlow(UU, tU)
      }
      countWindow(UU, uU, FU) {
        if (this.windowStartMs < 0) return !!uU && (this.windowStartMs = UU, this.lastDrawnMs = UU, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = FU, !1);
        if (this.windowMasked ||= FU, !uU) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, UU - this.lastDrawnMs), this.lastDrawnMs = UU;
        const tU = UU - this.windowStartMs;
        if (tU < hU) return !1;
        const aU = this.windowIntervals,
          gU = 1e3 * aU / tU,
          pU = this.windowHeld,
          nU = this.windowMaxIntervalMs,
          NU = this.windowMasked;
        if (this.windowStartMs = -1, aU < cU) return !1;
        this.slowStartMs = -1;
        const dU = this.targetFps();
        return this.decide(gU, 1, {
          fast: gU >= dU * KU.cleanShare,
          dropping: gU < dU * KU.dropShare,
          masked: NU,
          longFrame: nU > KU.cleanMaxIntervalMs,
          paced: pU > KU.maxHeldFrames && gU < .999 * dU
        }, UU), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(KU.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(UU, uU) {
        if (this.slowStartMs < 0) return this.slowStartMs = UU, this.slowIntervals = 0, void(this.slowMasked = uU);
        this.slowMasked ||= uU, this.slowIntervals++;
        const FU = UU - this.slowStartMs;
        if (FU < 1e4) return;
        const tU = 1e3 * this.slowIntervals / FU,
          aU = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(UU, uU), tU < zU && (this.windowStartMs = -1, this.decide(tU, JU, {
          fast: !1,
          dropping: !0,
          masked: aU,
          longFrame: !1,
          paced: !1
        }, UU))
      }
      resizeStall(UU) {
        return this.lastFrameMs - this.resizedMs <= EU && UU - this.lastFrameMs <= 15e3
      }
      paused(UU) {
        this.refresh.frame(UU, !1), UU - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, UU + yU), this.graceUntilMs = UU + yU), this.lastFrameMs = UU, this.slowStartMs = -1, this.hitch(UU)
      }
      resized(UU) {
        this.resizedMs = UU, this.hitch(UU)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(UU) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(UU))
      }
      hitch(UU) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, UU + EU)
      }
      left(UU) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const uU = this.phase;
        "watch" !== uU.kind && (this.phase = {
          kind: "watch"
        }, "down" === uU.kind && (this.downUntilMs[uU.from] = UU + SU, this.noGainFps[uU.from] = 0, 0 === uU.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, UU + SU)
        })), this.setStep(uU.from, 0, UU, "left"), "up" === uU.kind && (this.climbed = uU.fromClimbed))
      }
      decide(UU, uU, FU, tU) {
        const {
          dropping: aU,
          masked: gU
        } = FU;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: tU,
          step: this.step,
          fps: Math.round(10 * UU) / 10,
          windows: uU,
          masked: gU,
          dropping: aU
        });
        const pU = this.phase;
        switch (pU.kind) {
          case "watch": {
            gU || 1 !== uU || (this.baseFps[this.baseNext] = UU, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const pU = !aU && this.keptAfterDip(this.step) && UU >= this.keptFps[this.step] * LU.recoverGain;
            return void this.watch(UU, uU, PU(FU, pU, !1), aU, gU, tU)
          }
          case "down": {
            if (pU.judged += uU, pU.fpsSum += UU * uU, pU.minFps = Math.min(pU.minFps, UU), gU || (pU.clean += uU, pU.cleanFpsSum += UU * uU, pU.cleanMinFps = Math.min(pU.cleanMinFps, UU)), pU.judged < xU.judgeWindows) return;
            const FU = pU.clean > 0 ? pU.cleanFpsSum / pU.clean : pU.fpsSum / pU.judged;
            if (FU >= pU.fromFps * xU.keepGain) {
              const UU = pU.clean > 0 ? pU.cleanMinFps : pU.minFps;
              this.keepDown(pU.from, pU.fromFps, FU, Math.min(UU, pU.fromFps * xU.keepGain), tU)
            } else this.noGainFrom(pU, FU, tU);
            return
          }
          case "up": {
            const uU = this.keptAfterDip(pU.from),
              nU = PU(FU, uU && !aU, !0);
            if ("hold" === nU && (pU.maskedHolds += gU ? 1 : 0, ++pU.holds <= LU.trialHoldWindows)) return;
            if ("rise" !== nU) return gU || "hold" === nU && pU.maskedHolds > 0 ? this.spoilTrial(pU, UU, tU) : this.failTrialOf(pU, UU, tU), void(this.climbed = pU.fromClimbed);
            if (pU.fpsSum += UU, gU || (pU.cleanJudged++, pU.cleanFpsSum += UU), ++pU.judged >= LU.trialWindows) {
              const FU = pU.cleanJudged > 0,
                aU = FU ? pU.cleanFpsSum / pU.cleanJudged : pU.fpsSum / pU.judged;
              if (uU && !this.probeBarMet(aU, pU.baseFps)) return FU ? this.failTrialOf(pU, UU, tU) : this.spoilTrial(pU, UU, tU), void(this.climbed = pU.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: pU.from,
                heldWindows: 0,
                below: pU.fromClimbed
              }, this.lenientUpFps[this.step] = uU ? pU.fpsSum / pU.judged : 0, this.lenientUpAtMs[this.step] = tU, this.record(tU, UU, "up_kept")
            }
            return
          }
        }
      }
      watch(UU, uU, FU, tU, aU, gU) {
        const pU = this.climbed;
        null !== pU && !tU && !aU && ++pU.heldWindows >= LU.heldWindows && (this.climbed = null, this.record(gU, UU, "ld"), this.hooks.ld(this.step)), tU ? (this.dropRun += uU, this.dropRunFpsSum += UU * uU, this.dropRunMasked ||= aU, aU || (this.dropRunClean += uU, this.dropRunCleanFpsSum += UU * uU)) : this.resetDropRun(), "hold" !== FU && (this.cleanRun = "rise" === FU ? this.cleanRun + 1 : 0), tU ? this.probeQuiet = 0 : aU || this.probeQuiet++;
        const nU = null !== this.climbed ? LU : xU;
        if (this.dropRun >= (this.dropRunMasked ? nU.maskedWindows : nU.dropWindows)) {
          const uU = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            FU = this.dropRunClean >= xU.dropWindows && uU < this.noGainFps[this.step] * eU.heavierShare;
          this.resetDropRun();
          const tU = this.climbed;
          return void(null !== tU ? (this.failUp(this.step, tU.from, UU, gU), this.climbed = tU.below) : this.step < this.lowest && (FU || this.waitOver(gU)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: uU,
            early: !this.waitOver(gU),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, uU, gU, "down")))
        }
        const NU = this.step - 1;
        NU < 0 || gU < this.upUntilMs[NU] || (this.cleanRun >= (this.climbing ? LU.climbWindows : LU.cleanWindows) ? this.tryUp(UU, gU, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= bU.windows && this.baseCount > 0 && gU >= this.probeUntilMs[NU] && this.tryUp(UU, gU, "probe"))
      }
      tryUp(UU, uU, FU) {
        const tU = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: tU,
          probe: "probe" === FU,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, UU, uU, FU)
      }
      probeBarMet(UU, uU) {
        return 0 === this.probeShare || 0 === uU || UU >= Math.min(uU, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const UU = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((UU, uU) => UU - uU)),
          uU = UU.length >> 1;
        return 0 === UU.length ? 0 : UU.length % 2 === 1 ? UU[uU] : (UU[uU - 1] + UU[uU]) / 2
      }
      waitOver(UU) {
        return !(0 === this.step && null !== this.noGain && UU < this.noGain.untilMs) && UU >= this.downUntilMs[this.step]
      }
      keptAfterDip(UU) {
        return this.keptFps[UU] > 0
      }
      keepDown(UU, uU, FU, tU, aU) {
        this.watchAt(this.step), this.keptFps[this.step] = tU;
        const gU = this.lenientUpFps[UU];
        gU > 0 && aU - this.lenientUpAtMs[UU] < LU.lenientFailMs && uU * LU.recoverGain >= gU && this.failTrial(UU, aU), this.downBackoffMs[UU] = 0, this.noGainFps[UU] = 0, this.record(aU, FU, "down_kept"), 0 === UU && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.oo(this.step)
      }
      noGainFrom(UU, uU, FU) {
        var tU, aU;
        let {
          from: gU,
          fromFps: pU,
          early: nU
        } = UU;
        const NU = 0 === gU ? null !== (tU = null === (aU = this.noGain) || void 0 === aU ? void 0 : aU.backoffMs) && void 0 !== tU ? tU : 0 : this.downBackoffMs[gU],
          dU = 0 === NU ? SU : nU ? NU : Math.min(2 * NU, ZU),
          AU = Math.max(pU, uU);
        this.downBackoffMs[gU] = dU, this.downUntilMs[gU] = FU + dU, this.noGainFps[gU] = AU, 0 === gU && (this.noGain = {
          untilMs: FU + dU,
          backoffMs: dU,
          fps: AU
        }, this.hooks.noGain(this.noGain)), this.watchAt(gU), this.setStep(gU, uU, FU, "no_gain")
      }
      spoilTrial(UU, uU, FU) {
        UU.probe && (this.probeUntilMs[this.step] = FU + LU.failWaitsMs[0]), this.watchAt(UU.from), this.setStep(UU.from, uU, FU, "spoiled")
      }
      failTrialOf(UU, uU, FU) {
        if (!UU.probe) return void this.failUp(this.step, UU.from, uU, FU);
        const tU = LU.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = FU + tU[Math.min(++this.probeFailures[this.step], tU.length) - 1], this.watchAt(UU.from), this.setStep(UU.from, uU, FU, "up_failed")
      }
      failUp(UU, uU, FU, tU) {
        this.failTrial(UU, tU), this.watchAt(uU), this.setStep(uU, FU, tU, "up_failed")
      }
      failTrial(UU, uU) {
        this.climbing = !1, this.lenientUpFps[UU] = 0;
        const FU = LU.failWaitsMs;
        this.upUntilMs[UU] = uU + FU[Math.min(++this.upFailures[UU], FU.length) - 1], this.hooks.upFailed(UU)
      }
      watchAt(UU) {
        this.phase = {
          kind: "watch"
        }, this.climbed = UU === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(UU, uU, FU, tU) {
        const aU = UU !== this.step;
        aU && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = UU, this.record(FU, uU, tU), aU && (this.slowStartMs = -1, this.resized(FU), this.hooks.changed(UU))
      }
      record(UU, uU, FU) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: UU,
          step: this.step,
          fps: Math.round(10 * uU) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: FU
        })
      }
    }
    var QU = FU(36657),
      rU = FU(4435),
      IU = FU(5128),
      kU = FU(36663);
    const BU = "autoGraphics",
      MU = "autoGraphicsProbe",
      XU = 6048e5,
      RU = "startScale";

    function fU() {
      return (0, NU.R)(aU.d.get("clientEscMenuOptions").pixelScale) * (0, NU.K)()
    }

    function lU() {
      return (0, NU.z)(fU())
    }
    let OU = null;

    function TU() {
      if (null === OU) {
        const UU = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: uU,
            weakKeepShare: FU
          } = dU.e.probe;
        if (null === UU) OU = {
          share: (0, AU.e)() ? FU : 0,
          byUrl: !1
        };
        else {
          const tU = Number(UU),
            aU = 1 === tU ? (0, rU.e)() ? FU : uU : tU > .5 && tU < 1 ? tU : 0;
          0 !== tU && 0 === aU && console.warn(`?stepProbe=${UU} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), OU = {
            share: aU,
            byUrl: aU > 0
          }
        }
      }
      return OU
    }

    function HU() {
      return TU().share
    }

    function mU() {
      return TU().byUrl ? MU : BU
    }

    function wU() {
      const UU = oU.g.getItem(mU());
      return "object" !== typeof UU || null === UU || "string" !== typeof UU.gpu ? null : UU
    }

    function YU(UU) {
      return {
        untilEpochMs: Date.now() + (UU.untilMs - performance.now()),
        backoffMs: UU.backoffMs,
        fps: UU.fps
      }
    }

    function VU(UU) {
      return void 0 === UU || "number" !== typeof UU.fps ? null : {
        untilMs: performance.now() + (UU.untilEpochMs - Date.now()),
        backoffMs: UU.backoffMs,
        fps: UU.fps
      }
    }
    let DU = null;

    function Uu() {
      if (null === DU) {
        const UU = new URLSearchParams(window.location.search).get("msaa");
        DU = aU.d.get("clientEscMenuOptions").antiAliasing && ("0" === UU || "1" !== UU && !(0, nU.g)("antiAliasing") && (0, rU.e)())
      }
      return DU
    }

    function uu(UU) {
      const uU = "number" === typeof UU ? Date.now() - UU : -1;
      return uU >= 0 && uU < XU
    }
    let Fu = null;

    function tu() {
      return Fu ??= (0, gU.getDeviceDefaultPixelScale)(), au(Fu)
    }

    function au(UU) {
      const uU = aU.d.get("clientEscMenuOptions");
      return uU.pixelSmoothing && !(0, nU.g)("pixelScale") && uU.pixelScale === UU
    }
    let gu = null,
      pu = 0;

    function nu() {
      if (null === gu || pu !== fU()) {
        var UU;
        pu = fU();
        const uU = Number(null !== (UU = new URLSearchParams(window.location.search).get(RU)) && void 0 !== UU ? UU : ""),
          FU = lU();
        if (uU > 0 && uU <= 1) gu = (0, NU.H)(FU, FU[0] / uU);
        else {
          const UU = wU(),
            uU = Nu(FU, fU()),
            tU = !(0, rU.l)() && uu(null === UU || void 0 === UU ? void 0 : UU.heldAt) && (null === UU || void 0 === UU ? void 0 : UU.heldTarget) === fU() ? null === UU || void 0 === UU ? void 0 : UU.heldN : void 0;
          gu = "number" === typeof tU ? Math.min(uU, (0, NU.H)(FU, tU)) : uU
        }
      }
      return gu
    }

    function Nu(UU, uU) {
      return (0, NU.H)(UU, (0, NU.I)(uU))
    }

    function du(UU, uU, FU) {
      const tU = UU.length - 1;
      return !(0, gU.isMobile)() || HU() > 0 && ((0, rU.e)() || (0, AU.e)()) ? tU : Math.min(tU, Math.max(FU, Nu(UU, uU) + dU.e.pixels.mobileRungsBelowStart))
    }

    function Au(UU, uU) {
      var FU;
      const tU = uU.indexOf(null !== (FU = UU.failedUpN) && void 0 !== FU ? FU : -1);
      return tU >= 0 && uu(UU.failedUpAt) ? {
        step: tU,
        untilMs: performance.now() + dU.e.stepUp.failWaitsMs[0]
      } : null
    }
    let ou = null,
      Wu = !1,
      Ku = "";
    const xu = new Set;

    function Lu() {
      for (const UU of xu) UU()
    }

    function eu() {
      return Wu ? null : (Eu(), null === ou ? (null !== Fu || null !== (0, gU.peekGpuVendor)() ? tu() : au(1)) ? nu() : null : tu() ? ou.currentStep() : null)
    }

    function bu() {
      const UU = eu();
      if (null === UU) return null;
      const uU = lU(),
        FU = uU[Math.min(UU, uU.length - 1)];
      return FU === qu() ? null : FU
    }

    function qu() {
      return (0, NU.D)(aU.d.get("clientEscMenuOptions").pixelScale, (0, NU.K)())
    }

    function Cu() {
      return null !== ou && null !== bu()
    }

    function vu() {
      if (null === ou) return !1;
      const UU = bu();
      return null !== UU && UU > qu()
    }

    function iu() {
      Lu()
    }

    function su(UU) {
      return xu.add(UU), () => {
        xu.delete(UU)
      }
    }

    function Gu(UU, uU, FU) {
      var aU;
      if (null !== ou || Wu || (0, rU.l)()) return;
      const gU = (0, QU.e)(UU, uU, FU);
      null !== gU && ((0, rU.o)(gU.vendor), "" !== gU.renderer && (0, tU.m)(gU.vendor, gU.renderer)), Ku = `${UU}:${(null===gU||void 0===gU?void 0:gU.renderer)||(null===gU||void 0===gU?void 0:gU.vendor)||""}`, (null === (aU = wU()) || void 0 === aU ? void 0 : aU.gpu) !== Ku && (oU.g.setItem(mU(), {
        gpu: Ku
      }), gu = null), hu(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var UU;
          null === (UU = ou) || void 0 === UU || UU.hidden()
        } catch (uU) {
          Qu(), console.error("The quality steps stopped", uU)
        }
      }))
    }
    let Pu = 0;

    function hu() {
      var UU;
      const uU = null !== (UU = wU()) && void 0 !== UU ? UU : {
          gpu: Ku
        },
        FU = lU();
      Pu = fU();
      const tU = nu();
      ou = new jU({
          changed: Lu,
          oo: () => {
            yu({
              heldN: void 0
            })
          },
          ld: UU => {
            var uU;
            const FU = lU()[UU],
              tU = {
                heldN: FU,
                heldAt: Date.now(),
                heldTarget: fU()
              };
            (null === (uU = wU()) || void 0 === uU ? void 0 : uU.failedUpN) === FU && (tU.failedUpN = void 0), yu(tU)
          },
          upFailed: UU => {
            yu({
              failedUpN: lU()[UU],
              failedUpAt: Date.now()
            })
          },
          noGain: UU => {
            yu({
              noGain: null === UU ? void 0 : YU(UU)
            })
          }
        }, {
          lowest: du(FU, Pu, tU),
          startStep: tU,
          noGain: VU(uU.noGain),
          upWait: Au(uU, FU),
          probeShare: HU()
        }),
        function(UU) {
          const uU = {
            get step() {
              return UU.currentStep()
            },
            get n() {
              var UU;
              return null !== (UU = bu()) && void 0 !== UU ? UU : qu()
            },
            get scale() {
              var UU;
              return lU()[0] / (null !== (UU = bu()) && void 0 !== UU ? UU : qu())
            },
            get msaaOff() {
              return Uu()
            },
            get probeShare() {
              return HU()
            },
            log: UU.log,
            windows: UU.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: uU,
            configurable: !0
          })
        }(ou), Lu()
    }

    function Eu() {
      null !== ou && fU() !== Pu && (gu = null, hu())
    }

    function yu(UU) {
      oU.g.setItem(mU(), {
        ...wU(),
        ...UU,
        gpu: Ku
      })
    }
    let cu = 0,
      zu = 0,
      Ju = 0,
      Su = !1;

    function Zu() {
      cu++
    }

    function ju(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Eu(), null !== ou && (UU - Ju >= 1e3 && (Su = cu - zu > dU.e.sceneChange.meshesPerSecond, zu = cu, Ju = UU), kU.d.isHeld() || IU.c.isHeld() ? ou.paused(UU) : ou.frame(UU, uU, FU && !document.hidden && tu(), Su || tU > 0 || (0, pU.n)()))
    }

    function Qu() {
      if (!Wu) {
        Wu = !0, null !== ou && (ou = null, yu({
          noGain: void 0
        }));
        try {
          Lu()
        } catch (UU) {
          console.error("The quality steps' resize to the player's n failed", UU)
        }
      }
    }

    function ru() {
      var UU;
      null === (UU = ou) || void 0 === UU || UU.resized(performance.now())
    }
  },
  36657: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(101),
      aU = FU(139);

    function gU(UU, uU, FU) {
      if ("webgpu" === UU) return FU ? ((0, tU.seedGpuVendor)(FU), {
        vendor: FU,
        renderer: ""
      }) : null;
      try {
        const FU = function(UU, uU) {
          if ("transferControlToOffscreen" in uU) return "webgl" === UU ? uU.getContext("webgl2") : uU.getContext("webgl");
          return uU.getContext("webgl2")
        }(UU, uU);
        "webgl" === UU && FU && (0, aU.y)(FU);
        const gU = null === FU || void 0 === FU ? void 0 : FU.getExtension("WEBGL_debug_renderer_info");
        if (FU && gU) {
          const UU = String(FU.getParameter(gU.UNMASKED_VENDOR_WEBGL)),
            uU = String(FU.getParameter(gU.UNMASKED_RENDERER_WEBGL));
          return (0, tU.seedGpuVendor)(UU), (0, aU.D)(UU, uU), {
            vendor: UU,
            renderer: uU
          }
        }
        FU && (0, aU.D)(String(FU.getParameter(FU.VENDOR)), String(FU.getParameter(FU.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);