export const id = 294;
export const ids = [294];
export const modules = {
  39287: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => lj,
      c: () => Gj,
      e: () => je,
      f: () => Ue,
      g: () => ne,
      k: () => Bj,
      l: () => Yj,
      m: () => Ij,
      p: () => Vj,
      r: () => ee,
      s: () => hj
    });
    var nU = eU(977),
      FU = eU(15),
      OU = eU(113),
      pU = eU(2228),
      KU = eU(7089),
      TU = eU(5974),
      wU = eU(5976),
      qU = eU(6131),
      uU = eU(6125),
      AU = eU(6135),
      lU = eU(6141),
      JU = eU(32);
    const {
      windows: WU,
      target: aU,
      stepDown: zU,
      stepUp: fU,
      noGain: tU,
      probe: HU
    } = wU.d, DU = 1e3 / 60 * 1.08, RU = 1e3 / 55, LU = 1e3 / 45, SU = 1e3 / 30 * .92, cU = 1e3 / 30 * 1.08;
    class NU {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(UU, jU) {
        const eU = UU - this.lastMs;
        this.lastMs = UU;
        const nU = function(UU) {
          if (UU <= 0 || UU > 100) return -1;
          if (UU <= DU) return 0;
          if (UU >= RU && UU <= LU) return 1;
          return UU >= SU && UU <= cU ? 2 : -1
        }(eU);
        0 === nU && 2 === this.runBand && jU && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), nU !== this.runBand && (this.runBand = nU, this.runLength = 0), nU < 0 || ++this.runLength < 3 || (0 === nU ? this.votes60++ : 1 === nU ? (this.votesMid++, this.sumMidMs += eU) : (this.votes30++, jU && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function XU(UU, jU, eU) {
      const {
        fast: nU,
        masked: FU,
        longFrame: OU,
        paced: pU
      } = UU;
      return !OU && (nU && !pU || jU) ? FU && !eU ? "hold" : "rise" : FU ? UU.dropping ? "break" : "hold" : (OU ? nU || jU : nU && !eU) ? "hold" : "break"
    }
    const oU = WU.windowMs,
      EU = WU.settleMs,
      BU = WU.graceMs,
      ZU = WU.minIntervals,
      rU = 1e3 * ZU / oU,
      YU = Math.floor(1e4 / oU),
      IU = tU.backoffMs,
      GU = tU.maxMs;
    class hU {
      constructor(UU, jU) {
        let {
          lowest: eU,
          startStep: nU = 0,
          noGain: FU = null,
          storesNoGain: OU = !0,
          upWait: pU = null,
          probeShare: KU = 0,
          fpsCap: TU = null
        } = jU;
        this.hooks = UU, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(HU.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new NU, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(aU.maxFps, null !== TU && void 0 !== TU ? TU : aU.maxFps), this.lastTargetFps = this.maxFps, this.lowest = eU, this.probeShare = KU, this.step = Math.min(nU, eU), this.storesNoGain = OU, this.noGain = OU ? FU : null, this.climbing = this.step > 0;
        const wU = eU + 1;
        this.downUntilMs = new Array(wU).fill(0), this.downBackoffMs = new Array(wU).fill(0), this.noGainFps = new Array(wU).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(wU).fill(0), this.lenientUpFps = new Array(wU).fill(0), this.lenientUpAtMs = new Array(wU).fill(0), this.upFailures = new Array(wU).fill(0), this.upUntilMs = new Array(wU).fill(0), this.probeFailures = new Array(wU).fill(0), this.probeUntilMs = new Array(wU).fill(0), null !== pU && pU.step >= 0 && pU.step < wU && (this.upUntilMs[pU.step] = pU.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(UU, eU && !nU), !eU) return void this.leave(UU);
        const FU = UU - this.lastFrameMs,
          OU = this.resizeStall(UU);
        if (FU > 2e3 && !OU && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = UU, this.quietUntilMs = Math.max(this.quietUntilMs, UU + BU), this.graceUntilMs = UU + BU, this.windowStartMs = -1, void(this.slowStartMs = -1);
        FU > 500 && (this.hitch(UU), OU && (this.slowStartMs = -1)), this.lastFrameMs = UU, UU >= this.quietUntilMs && this.countWindow(UU, jU, nU) || jU && UU >= this.graceUntilMs && this.countSlow(UU, nU)
      }
      countWindow(UU, jU, eU) {
        if (this.windowStartMs < 0) return !!jU && (this.windowStartMs = UU, this.lastDrawnMs = UU, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = eU, !1);
        if (this.windowMasked ||= eU, !jU) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, UU - this.lastDrawnMs), this.lastDrawnMs = UU;
        const nU = UU - this.windowStartMs;
        if (nU < oU) return !1;
        const FU = this.windowIntervals,
          OU = 1e3 * FU / nU,
          pU = this.windowHeld,
          KU = this.windowMaxIntervalMs,
          TU = this.windowMasked;
        if (this.windowStartMs = -1, FU < ZU) return !1;
        this.slowStartMs = -1;
        const wU = this.targetFps();
        return this.decide(OU, 1, {
          fast: OU >= wU * aU.cleanShare,
          dropping: OU < wU * aU.dropShare,
          masked: TU,
          longFrame: KU > aU.cleanMaxIntervalMs,
          paced: pU > aU.maxHeldFrames && OU < .999 * wU
        }, UU), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(UU, jU) {
        if (this.slowStartMs < 0) return this.slowStartMs = UU, this.slowIntervals = 0, void(this.slowMasked = jU);
        this.slowMasked ||= jU, this.slowIntervals++;
        const eU = UU - this.slowStartMs;
        if (eU < 1e4) return;
        const nU = 1e3 * this.slowIntervals / eU,
          FU = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(UU, jU), nU < rU && (this.windowStartMs = -1, this.decide(nU, YU, {
          fast: !1,
          dropping: !0,
          masked: FU,
          longFrame: !1,
          paced: !1
        }, UU))
      }
      resizeStall(UU) {
        return this.lastFrameMs - this.resizedMs <= EU && UU - this.lastFrameMs <= 15e3
      }
      paused(UU) {
        this.refresh.frame(UU, !1), UU - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, UU + BU), this.graceUntilMs = UU + BU), this.lastFrameMs = UU, this.slowStartMs = -1, this.hitch(UU)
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
        const jU = this.phase;
        "watch" !== jU.kind && (this.phase = {
          kind: "watch"
        }, "down" === jU.kind && (this.downUntilMs[jU.from] = UU + IU, this.noGainFps[jU.from] = 0, 0 === jU.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, UU + IU)
        })), this.setStep(jU.from, 0, UU, "left"), "up" === jU.kind && (this.climbed = jU.fromClimbed))
      }
      decide(UU, jU, eU, nU) {
        const {
          dropping: FU,
          masked: OU
        } = eU;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: nU,
          step: this.step,
          fps: Math.round(10 * UU) / 10,
          windows: jU,
          masked: OU,
          dropping: FU
        });
        const pU = this.phase;
        switch (pU.kind) {
          case "watch": {
            OU || 1 !== jU || (this.baseFps[this.baseNext] = UU, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const pU = !FU && this.keptAfterDip(this.step) && UU >= this.keptFps[this.step] * fU.recoverGain;
            return void this.watch(UU, jU, XU(eU, pU, !1), FU, OU, nU)
          }
          case "down": {
            if (pU.judged += jU, pU.fpsSum += UU * jU, pU.minFps = Math.min(pU.minFps, UU), OU || (pU.clean += jU, pU.cleanFpsSum += UU * jU, pU.cleanMinFps = Math.min(pU.cleanMinFps, UU)), pU.judged < zU.judgeWindows) return;
            const eU = pU.clean > 0 ? pU.cleanFpsSum / pU.clean : pU.fpsSum / pU.judged;
            if (eU >= pU.fromFps * zU.keepGain) {
              const UU = pU.clean > 0 ? pU.cleanMinFps : pU.minFps;
              this.keepDown(pU.from, pU.fromFps, eU, Math.min(UU, pU.fromFps * zU.keepGain), nU)
            } else this.noGainFrom(pU, eU, nU);
            return
          }
          case "up": {
            const jU = this.keptAfterDip(pU.from),
              KU = XU(eU, jU && !FU, !0);
            if ("hold" === KU && (pU.maskedHolds += OU ? 1 : 0, ++pU.holds <= fU.trialHoldWindows)) return;
            if ("rise" !== KU) return OU || "hold" === KU && pU.maskedHolds > 0 ? this.spoilTrial(pU, UU, nU) : this.failTrialOf(pU, UU, nU), void(this.climbed = pU.fromClimbed);
            if (pU.fpsSum += UU, OU || (pU.cleanJudged++, pU.cleanFpsSum += UU), ++pU.judged >= fU.trialWindows) {
              const eU = pU.cleanJudged > 0,
                FU = eU ? pU.cleanFpsSum / pU.cleanJudged : pU.fpsSum / pU.judged;
              if (jU && !this.probeBarMet(FU, pU.baseFps)) return eU ? this.failTrialOf(pU, UU, nU) : this.spoilTrial(pU, UU, nU), void(this.climbed = pU.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: pU.from,
                heldWindows: 0,
                below: pU.fromClimbed
              }, this.lenientUpFps[this.step] = jU ? pU.fpsSum / pU.judged : 0, this.lenientUpAtMs[this.step] = nU, this.record(nU, UU, "up_kept")
            }
            return
          }
        }
      }
      watch(UU, jU, eU, nU, FU, OU) {
        const pU = this.climbed;
        null !== pU && !nU && !FU && ++pU.heldWindows >= fU.heldWindows && (this.climbed = null, this.record(OU, UU, "held"), this.hooks.held(this.step)), nU ? (this.dropRun += jU, this.dropRunFpsSum += UU * jU, this.dropRunMasked ||= FU, FU || (this.dropRunClean += jU, this.dropRunCleanFpsSum += UU * jU)) : this.resetDropRun(), "hold" !== eU && (this.cleanRun = "rise" === eU ? this.cleanRun + 1 : 0), nU ? this.probeQuiet = 0 : FU || this.probeQuiet++;
        const KU = null !== this.climbed ? fU : zU;
        if (this.dropRun >= (this.dropRunMasked ? KU.maskedWindows : KU.dropWindows)) {
          const jU = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            eU = this.dropRunClean >= zU.dropWindows && jU < this.noGainFps[this.step] * tU.heavierShare;
          this.resetDropRun();
          const nU = this.climbed;
          return void(null !== nU ? (this.failUp(this.step, nU.from, UU, OU), this.climbed = nU.below) : this.step < this.lowest && (eU || this.waitOver(OU)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: jU,
            early: !this.waitOver(OU),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, jU, OU, "down")))
        }
        const TU = this.step - 1;
        TU < 0 || OU < this.upUntilMs[TU] || (this.cleanRun >= (this.climbing ? fU.climbWindows : fU.cleanWindows) ? this.tryUp(UU, OU, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= HU.windows && this.baseCount > 0 && OU >= this.probeUntilMs[TU] && this.tryUp(UU, OU, "probe"))
      }
      tryUp(UU, jU, eU) {
        const nU = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: nU,
          probe: "probe" === eU,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, UU, jU, eU)
      }
      probeBarMet(UU, jU) {
        return 0 === this.probeShare || 0 === jU || UU >= Math.min(jU, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const UU = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((UU, jU) => UU - jU)),
          jU = UU.length >> 1;
        return 0 === UU.length ? 0 : UU.length % 2 === 1 ? UU[jU] : (UU[jU - 1] + UU[jU]) / 2
      }
      waitOver(UU) {
        return !(0 === this.step && null !== this.noGain && UU < this.noGain.untilMs) && UU >= this.downUntilMs[this.step]
      }
      keptAfterDip(UU) {
        return this.keptFps[UU] > 0
      }
      keepDown(UU, jU, eU, nU, FU) {
        this.watchAt(this.step), this.keptFps[this.step] = nU;
        const OU = this.lenientUpFps[UU];
        OU > 0 && FU - this.lenientUpAtMs[UU] < fU.lenientFailMs && jU * fU.recoverGain >= OU && this.failTrial(UU, FU), this.downBackoffMs[UU] = 0, this.noGainFps[UU] = 0, this.record(FU, eU, "down_kept"), 0 === UU && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Wu(this.step)
      }
      noGainFrom(UU, jU, eU) {
        var nU, FU;
        let {
          from: OU,
          fromFps: pU,
          early: KU
        } = UU;
        const TU = 0 === OU && this.storesNoGain,
          wU = TU ? null !== (nU = null === (FU = this.noGain) || void 0 === FU ? void 0 : FU.backoffMs) && void 0 !== nU ? nU : 0 : this.downBackoffMs[OU],
          qU = 0 === wU ? IU : KU ? wU : Math.min(2 * wU, GU),
          uU = Math.max(pU, jU);
        this.downBackoffMs[OU] = qU, this.downUntilMs[OU] = eU + qU, this.noGainFps[OU] = uU, TU && (this.noGain = {
          untilMs: eU + qU,
          backoffMs: qU,
          fps: uU
        }, this.hooks.noGain(this.noGain)), this.watchAt(OU), this.setStep(OU, jU, eU, "no_gain")
      }
      spoilTrial(UU, jU, eU) {
        UU.probe && (this.probeUntilMs[this.step] = eU + fU.failWaitsMs[0]), this.watchAt(UU.from), this.setStep(UU.from, jU, eU, "spoiled")
      }
      failTrialOf(UU, jU, eU) {
        if (!UU.probe) return void this.failUp(this.step, UU.from, jU, eU);
        const nU = fU.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = eU + nU[Math.min(++this.probeFailures[this.step], nU.length) - 1], this.watchAt(UU.from), this.setStep(UU.from, jU, eU, "up_failed")
      }
      failUp(UU, jU, eU, nU) {
        this.failTrial(UU, nU), this.watchAt(jU), this.setStep(jU, eU, nU, "up_failed")
      }
      failTrial(UU, jU) {
        this.climbing = !1, this.lenientUpFps[UU] = 0;
        const eU = fU.failWaitsMs;
        this.upUntilMs[UU] = jU + eU[Math.min(++this.upFailures[UU], eU.length) - 1], this.hooks.upFailed(UU)
      }
      watchAt(UU) {
        this.phase = {
          kind: "watch"
        }, this.climbed = UU === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(UU, jU, eU, nU) {
        const FU = UU !== this.step;
        FU && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = UU, this.record(eU, jU, nU), FU && (this.slowStartMs = -1, this.resized(eU), this.hooks.changed(UU, this.log[this.log.length - 1]))
      }
      record(UU, jU, eU) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: UU,
          step: this.step,
          fps: Math.round(10 * jU) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: eU
        })
      }
    }
    var VU = eU(991),
      yU = eU(889);
    const iU = ["target", "chosen", "stopped"];
    const gU = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function QU(UU) {
      var jU;
      const eU = Math.floor(UU + 1e-6),
        nU = null !== (jU = gU[eU]) && void 0 !== jU ? jU : "many";
      return UU - eU < .001 ? nU : `${nU} plus`
    }

    function CU(UU) {
      let {
        fps: jU,
        targetFps: eU
      } = UU;
      if (null === jU || null === eU || eU <= 0) return "fps unread";
      const {
        cleanShare: nU,
        dropShare: FU
      } = wU.d.target;
      return jU >= eU * nU ? "fps at target" : jU < eU * FU ? "fps dropping" : "fps near target"
    }

    function mU(UU) {
      let {
        dpr: jU,
        displayScale: eU
      } = UU;
      return null === eU ? "display scale none" : Math.abs(jU - eU) < .001 ? "display scale same" : "display scale zoomed"
    }

    function kU() {
      var UU, jU;
      if ("undefined" === typeof document) return !1;
      const eU = document;
      return null !== (null !== (UU = null !== (jU = eU.fullscreenElement) && void 0 !== jU ? jU : eU.webkitFullscreenElement) && void 0 !== UU ? UU : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const sU = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(UU) {
        const jU = !iU.includes(UU);
        return !(this.sent.has(UU) || jU && this.governorSent >= 3) && (this.sent.add(UU), jU && this.governorSent++, !0)
      }
    };
    var bU = eU(39291),
      MU = eU(3214),
      xU = eU(6213),
      vU = eU(7073);
    const PU = "autoGraphics",
      dU = "autoGraphicsProbe",
      Uj = 6048e5,
      jj = "startScale";

    function ej() {
      return (0, TU.M)(FU.e.get("clientEscMenuOptions").pixelScale) * (0, TU.I)()
    }

    function nj() {
      return (0, uU.c)() || (0, lU.i)()
    }

    function Fj() {
      const UU = ej(),
        jU = (0, TU.r)(UU);
      return nj() ? function(UU, jU) {
        const eU = Dj(UU, jU) + 1;
        return UU.slice(eU < UU.length ? eU : 0)
      }(jU, UU) : (0, AU.i)() ? (0, AU.h)(jU, UU) : null === (0, uU.h)() ? jU : jU.slice(Dj(jU, UU))
    }
    let Oj = null;

    function pj() {
      if (null === Oj) {
        const UU = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: jU,
            weakKeepShare: eU
          } = wU.d.probe;
        if (null === UU) Oj = {
          share: (0, qU.g)() ? eU : 0,
          byUrl: !1
        };
        else {
          const nU = Number(UU),
            FU = 1 === nU ? (0, MU.f)() ? eU : jU : nU > .5 && nU < 1 ? nU : 0;
          0 !== nU && 0 === FU && console.warn(`?stepProbe=${UU} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Oj = {
            share: FU,
            byUrl: FU > 0
          }
        }
      }
      return Oj
    }

    function Kj() {
      return pj().share
    }

    function Tj() {
      return pj().byUrl ? dU : PU
    }

    function wj() {
      const UU = JU.g.getItem(Tj());
      return "object" !== typeof UU || null === UU || "string" !== typeof UU.gpu ? null : UU
    }

    function qj(UU) {
      return {
        untilEpochMs: Date.now() + (UU.untilMs - performance.now()),
        backoffMs: UU.backoffMs,
        fps: UU.fps
      }
    }

    function uj(UU) {
      return void 0 === UU || "number" !== typeof UU.fps ? null : {
        untilMs: performance.now() + (UU.untilEpochMs - Date.now()),
        backoffMs: UU.backoffMs,
        fps: UU.fps
      }
    }
    let Aj = null;

    function lj() {
      if (null === Aj) {
        const UU = new URLSearchParams(window.location.search).get("msaa");
        Aj = FU.e.get("clientEscMenuOptions").antiAliasing && ("0" === UU || "1" !== UU && (!(0, KU.f)("antiAliasing") && (0, MU.f)() || !(0, KU.f)("antiAliasing") && (0, lU.i)()))
      }
      return Aj
    }

    function Jj(UU) {
      const jU = "number" === typeof UU ? Date.now() - UU : -1;
      return jU >= 0 && jU < Uj
    }
    let Wj = null;

    function aj() {
      return Wj ??= (0, OU.getDeviceDefaultPixelScale)(), zj(Wj)
    }

    function zj(UU) {
      const jU = FU.e.get("clientEscMenuOptions");
      return jU.pixelSmoothing && !(0, KU.f)("pixelScale") && jU.pixelScale === UU
    }
    let fj = null,
      tj = 0;

    function Hj() {
      if (null === fj || tj !== ej()) {
        var UU;
        tj = ej();
        const jU = Number(null !== (UU = new URLSearchParams(window.location.search).get(jj)) && void 0 !== UU ? UU : ""),
          eU = Fj();
        if (jU > 0 && jU <= 1) fj = (0, TU.D)(eU, eU[0] / jU);
        else {
          const UU = wj(),
            jU = Dj(eU, ej()),
            nU = !(0, MU.n)() && Jj(null === UU || void 0 === UU ? void 0 : UU.heldAt) && (null === UU || void 0 === UU ? void 0 : UU.heldTarget) === ej() ? null === UU || void 0 === UU ? void 0 : UU.heldN : void 0;
          fj = "number" === typeof nU ? Math.min(jU, (0, TU.D)(eU, nU)) : jU
        }
      }
      return fj
    }

    function Dj(UU, jU) {
      return (0, TU.D)(UU, (0, TU.G)(jU))
    }

    function Rj(UU, jU, eU) {
      const nU = UU.length - 1,
        FU = (0, TU.G)(jU),
        pU = (0, TU.D)(UU, FU);
      if (!(0, OU.isMobile)()) {
        const jU = (0, TU.m)(FU);
        let OU = pU;
        for (; OU < nU && UU[OU + 1] < jU;) OU++;
        return Math.max(eU, OU)
      }
      return Kj() > 0 && ((0, MU.f)() || (0, qU.g)()) ? nU : Math.min(nU, Math.max(eU, pU + wU.d.pixels.mobileRungsBelowStart))
    }

    function Lj(UU, jU) {
      var eU;
      const nU = jU.indexOf(null !== (eU = UU.failedUpN) && void 0 !== eU ? eU : -1);
      return nU >= 0 && Jj(UU.failedUpAt) ? {
        step: nU,
        untilMs: performance.now() + wU.d.stepUp.failWaitsMs[0]
      } : null
    }
    let Sj = null,
      cj = !1,
      Nj = "";
    const Xj = new Set;

    function oj() {
      for (const UU of Xj) UU()
    }

    function Ej() {
      return cj ? null : (mj(), null === Sj ? (null !== Wj || null !== (0, OU.peekGpuVendor)() ? aj() : zj(1)) ? Hj() : null : aj() ? Sj.currentStep() : null)
    }

    function Bj() {
      const UU = Ej();
      if (null === UU) return null;
      const jU = Fj(),
        eU = jU[Math.min(UU, jU.length - 1)];
      return eU === Zj() ? null : eU
    }

    function Zj() {
      return (0, TU.x)(FU.e.get("clientEscMenuOptions").pixelScale, (0, TU.I)())
    }

    function rj() {
      if (!nj()) return Zj();
      const UU = Fj();
      return UU[Dj(UU, ej())]
    }

    function Yj() {
      const UU = null === Sj ? null : Bj();
      return null !== UU && UU !== rj()
    }

    function Ij() {
      const UU = null === Sj ? null : Bj();
      return null !== UU && UU > rj()
    }

    function Gj() {
      oj(), bj("chosen", sj())
    }

    function hj(UU) {
      return Xj.add(UU), () => {
        Xj.delete(UU)
      }
    }

    function Vj(UU, jU, eU) {
      var FU;
      if (null !== Sj || cj || (0, MU.n)()) return;
      const OU = (0, bU.b)(UU, jU, eU);
      null !== OU && ((0, MU.o)(OU.vendor), (0, lU.m)(), "" !== OU.renderer && (0, nU.C)(OU.vendor, OU.renderer)), Nj = `${UU}:${(null===OU||void 0===OU?void 0:OU.renderer)||(null===OU||void 0===OU?void 0:OU.vendor)||""}`, (null === (FU = wj()) || void 0 === FU ? void 0 : FU.gpu) !== Nj && (JU.g.setItem(Tj(), {
        gpu: Nj
      }), fj = null), Cj(), kj.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var UU;
          null === (UU = Sj) || void 0 === UU || UU.hidden()
        } catch (jU) {
          ee(), console.error("The quality steps stopped", jU)
        }
      }))
    }
    let yj = 0,
      ij = !0,
      gj = !0;

    function Qj(UU) {
      gj && Mj(UU)
    }

    function Cj() {
      var UU;
      const jU = null !== (UU = wj()) && void 0 !== UU ? UU : {
          gpu: Nj
        },
        eU = Fj();
      yj = ej();
      const nU = Hj();
      ij = eU[0] === (0, TU.r)(yj)[0] && null === (0, uU.h)(), gj = !(0, lU.i)(), Sj = new hU({
          changed: (UU, jU) => {
            oj(), bj(jU.why, {
              fps: "left" === jU.why ? null : jU.fps,
              targetFps: jU.targetFps
            })
          },
          Wu: () => {
            Qj({
              heldN: void 0
            })
          },
          held: UU => {
            var jU;
            const eU = Fj()[UU],
              nU = {
                heldN: eU,
                heldAt: Date.now(),
                heldTarget: ej()
              };
            (null === (jU = wj()) || void 0 === jU ? void 0 : jU.failedUpN) === eU && (nU.failedUpN = void 0), Qj(nU)
          },
          upFailed: UU => {
            Qj({
              failedUpN: Fj()[UU],
              failedUpAt: Date.now()
            })
          },
          noGain: UU => {
            Mj({
              noGain: null === UU ? void 0 : qj(UU)
            })
          }
        }, {
          lowest: Rj(eU, yj, nU),
          startStep: nU,
          noGain: ij ? uj(jU.noGain) : null,
          storesNoGain: ij,
          upWait: Lj(jU, eU),
          probeShare: Kj(),
          fpsCap: (0, uU.h)()
        }),
        function(UU) {
          const jU = {
            get step() {
              return UU.currentStep()
            },
            get n() {
              var UU;
              return null !== (UU = Bj()) && void 0 !== UU ? UU : Zj()
            },
            get scale() {
              var UU;
              return (0, TU.r)(ej())[0] / (null !== (UU = Bj()) && void 0 !== UU ? UU : Zj())
            },
            get msaaOff() {
              return lj()
            },
            get probeShare() {
              return Kj()
            },
            log: UU.log,
            windows: UU.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: jU,
            configurable: !0
          })
        }(Sj), oj()
    }

    function mj() {
      if (null !== Sj && ej() !== yj) {
        const UU = sj();
        fj = null, Cj(), bj("target", UU)
      }
    }
    const kj = new class {
      constructor(UU, jU) {
        this.send = UU, this.read = jU, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(UU, jU) {
        const eU = this.last;
        null !== eU && this.guarded((() => {
          const nU = this.read();
          if (nU.n !== eU.n || nU.target !== eU.target) {
            const FU = "target" === UU && nU.pixelScale !== eU.pixelScale ? "chosen" : UU;
            this.send({
              fromN: eU.n,
              toN: nU.n,
              fromTarget: eU.target,
              toTarget: nU.target,
              pixelScale: nU.pixelScale,
              why: FU,
              ...jU
            })
          }
          this.last = nU
        }))
      }
      guarded(UU) {
        try {
          UU()
        } catch (jU) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", jU)
        }
      }
    }((function(UU) {
      try {
        if (!sU.take(UU.why)) return;
        const jU = function(UU) {
            var jU;
            return {
              ...UU,
              dpr: (0, TU.j)(),
              displayScale: null !== (jU = (0, VU.b)()) && void 0 !== jU ? jU : null,
              fullscreen: kU(),
              iframe: (0, yU.h)(),
              pageMs: performance.now()
            }
          }(UU),
          nU = function(UU) {
            const {
              fromN: jU,
              toN: eU,
              why: nU,
              fullscreen: FU,
              iframe: OU
            } = UU;
            return [`pixel n ${QU(jU)} to ${QU(eU)}`, nU, CU(UU), mU(UU), "fullscreen " + (FU ? "yes" : "no"), "iframe " + (OU ? "yes" : "no")].join(", ")
          }(jU),
          FU = function(UU) {
            return {
              why: UU.why,
              fps: null === UU.fps ? "unread" : "read",
              displayScale: null === UU.displayScale ? "none" : "measured",
              fullscreen: String(UU.fullscreen),
              iframe: String(UU.iframe)
            }
          }(jU),
          OU = function(UU) {
            const jU = {
              fromN: UU.fromN,
              toN: UU.toN,
              fromTarget: UU.fromTarget,
              toTarget: UU.toTarget,
              pixelScale: UU.pixelScale,
              dpr: UU.dpr,
              pageMinutes: Math.round(UU.pageMs / 6e4 * 100) / 100
            };
            return null !== UU.fps && (jU.fps = UU.fps), null !== UU.targetFps && (jU.targetFps = UU.targetFps), null !== UU.displayScale && (jU.displayScale = UU.displayScale), jU
          }(jU);
        Promise.all([eU.e(110), eU.e(125), eU.e(315), eU.e(200), eU.e(172)]).then((() => eU(41900))).then((UU => {
          let {
            reportPixelNChange: eU
          } = UU;
          eU(jU.why, nU, FU, OU)
        })).catch((UU => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", UU)
        }))
      } catch (jU) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", jU)
      }
    }), (() => {
      var UU;
      const jU = (0, TU.M)(FU.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (UU = Bj()) && void 0 !== UU ? UU : Zj(),
        target: ej(),
        pixelScale: jU,
        auto: aj()
      }
    }));

    function sj() {
      var UU, jU, eU, nU, FU;
      return {
        fps: null !== (UU = null === (jU = Sj) || void 0 === jU || null === (eU = jU.windows.at(-1)) || void 0 === eU ? void 0 : eU.fps) && void 0 !== UU ? UU : null,
        targetFps: null !== (nU = null === (FU = Sj) || void 0 === FU ? void 0 : FU.lastTarget()) && void 0 !== nU ? nU : null
      }
    }

    function bj(UU, jU) {
      null !== Sj && ej() !== yj || kj.note(UU, jU)
    }

    function Mj(UU) {
      JU.g.setItem(Tj(), {
        ...wj(),
        ...UU,
        gpu: Nj
      })
    }
    let xj = 0,
      vj = 0,
      Pj = 0,
      dj = !1;

    function Ue() {
      xj++
    }

    function je(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (mj(), null === Sj) return;
      UU - Pj >= 1e3 && (dj = xj - vj > wU.d.sceneChange.meshesPerSecond, vj = xj, Pj = UU);
      const FU = aj(),
        OU = kj.lastAuto();
      null !== OU && FU !== OU && bj("chosen", sj()), vU.b.isHeld() || xU.e.isHeld() ? Sj.paused(UU) : Sj.frame(UU, jU, eU && !document.hidden && FU, dj || nU > 0 || (0, pU.s)())
    }

    function ee() {
      if (cj) return;
      cj = !0;
      const UU = sj();
      null !== Sj && (Sj = null, ij && Mj({
        noGain: void 0
      }));
      try {
        oj()
      } catch (jU) {
        console.error("The quality steps' resize to the player's n failed", jU)
      }
      bj("stopped", UU)
    }

    function ne() {
      var UU;
      null === (UU = Sj) || void 0 === UU || UU.resized(performance.now())
    }
  },
  39291: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    var nU = eU(113),
      FU = eU(837);

    function OU(UU, jU, eU) {
      if ("webgpu" === UU) return eU ? ((0, nU.seedGpuVendor)(eU), {
        vendor: eU,
        renderer: ""
      }) : null;
      try {
        const eU = function(UU, jU) {
          if ("transferControlToOffscreen" in jU) return "webgl" === UU ? jU.getContext("webgl2") : jU.getContext("webgl");
          return jU.getContext("webgl2")
        }(UU, jU);
        "webgl" === UU && eU && (0, FU.z)(eU);
        const OU = null === eU || void 0 === eU ? void 0 : eU.getExtension("WEBGL_debug_renderer_info");
        if (eU && OU) {
          const UU = String(eU.getParameter(OU.UNMASKED_VENDOR_WEBGL)),
            jU = String(eU.getParameter(OU.UNMASKED_RENDERER_WEBGL));
          return (0, nU.seedGpuVendor)(UU), (0, FU.D)(UU, jU), {
            vendor: UU,
            renderer: jU
          }
        }
        eU && (0, FU.D)(String(eU.getParameter(eU.VENDOR)), String(eU.getParameter(eU.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);