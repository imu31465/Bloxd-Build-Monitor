export const id = 284;
export const ids = [284];
export const modules = {
  38553: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zJ,
      e: () => mJ,
      g: () => XJ,
      k: () => QJ,
      l: () => WJ,
      m: () => ZJ,
      p: () => TJ,
      q: () => iJ,
      t: () => EJ,
      x: () => wJ,
      B: () => KJ
    });
    var kD = FD(905),
      sD = FD(18),
      UD = FD(105),
      xD = FD(2088),
      dD = FD(6695),
      uD = FD(5689),
      pD = FD(5692),
      zD = FD(5823),
      jD = FD(5819),
      tD = FD(27);
    const {
      windows: eD,
      target: yD,
      stepDown: hD,
      stepUp: rD,
      noGain: GD,
      probe: BD
    } = pD.b, LD = 1e3 / 60 * 1.08, SD = 1e3 / 55, fD = 1e3 / 45, nD = 1e3 / 30 * .92, qD = 1e3 / 30 * 1.08;
    class ID {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(DD, JD) {
        const FD = DD - this.lastMs;
        this.lastMs = DD;
        const kD = function(DD) {
          if (DD <= 0 || DD > 100) return -1;
          if (DD <= LD) return 0;
          if (DD >= SD && DD <= fD) return 1;
          return DD >= nD && DD <= qD ? 2 : -1
        }(FD);
        0 === kD && 2 === this.runBand && JD && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), kD !== this.runBand && (this.runBand = kD, this.runLength = 0), kD < 0 || ++this.runLength < 3 || (0 === kD ? this.votes60++ : 1 === kD ? (this.votesMid++, this.sumMidMs += FD) : (this.votes30++, JD && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function cD(DD, JD, FD) {
      const {
        fast: kD,
        masked: sD,
        longFrame: UD,
        paced: xD
      } = DD;
      return !UD && (kD && !xD || JD) ? sD && !FD ? "hold" : "rise" : sD ? DD.dropping ? "break" : "hold" : (UD ? kD || JD : kD && !FD) ? "hold" : "break"
    }
    const CD = eD.windowMs,
      ZD = eD.settleMs,
      VD = eD.graceMs,
      bD = eD.minIntervals,
      TD = 1e3 * bD / CD,
      iD = Math.floor(1e4 / CD),
      mD = GD.backoffMs,
      KD = GD.maxMs;
    class ED {
      constructor(DD, JD) {
        let {
          lowest: FD,
          startStep: kD = 0,
          noGain: sD = null,
          storesNoGain: UD = !0,
          upWait: xD = null,
          probeShare: dD = 0,
          fpsCap: uD = null
        } = JD;
        this.hooks = DD, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(BD.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new ID, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(yD.maxFps, null !== uD && void 0 !== uD ? uD : yD.maxFps), this.lastTargetFps = this.maxFps, this.lowest = FD, this.probeShare = dD, this.step = Math.min(kD, FD), this.storesNoGain = UD, this.noGain = UD ? sD : null, this.climbing = this.step > 0;
        const pD = FD + 1;
        this.downUntilMs = new Array(pD).fill(0), this.downBackoffMs = new Array(pD).fill(0), this.noGainFps = new Array(pD).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(pD).fill(0), this.lenientUpFps = new Array(pD).fill(0), this.lenientUpAtMs = new Array(pD).fill(0), this.upFailures = new Array(pD).fill(0), this.upUntilMs = new Array(pD).fill(0), this.probeFailures = new Array(pD).fill(0), this.probeUntilMs = new Array(pD).fill(0), null !== xD && xD.step >= 0 && xD.step < pD && (this.upUntilMs[xD.step] = xD.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(DD, FD && !kD), !FD) return void this.leave(DD);
        const sD = DD - this.lastFrameMs,
          UD = this.resizeStall(DD);
        if (sD > 2e3 && !UD && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = DD, this.quietUntilMs = Math.max(this.quietUntilMs, DD + VD), this.graceUntilMs = DD + VD, this.windowStartMs = -1, void(this.slowStartMs = -1);
        sD > 500 && (this.hitch(DD), UD && (this.slowStartMs = -1)), this.lastFrameMs = DD, DD >= this.quietUntilMs && this.countWindow(DD, JD, kD) || JD && DD >= this.graceUntilMs && this.countSlow(DD, kD)
      }
      countWindow(DD, JD, FD) {
        if (this.windowStartMs < 0) return !!JD && (this.windowStartMs = DD, this.lastDrawnMs = DD, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = FD, !1);
        if (this.windowMasked ||= FD, !JD) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, DD - this.lastDrawnMs), this.lastDrawnMs = DD;
        const kD = DD - this.windowStartMs;
        if (kD < CD) return !1;
        const sD = this.windowIntervals,
          UD = 1e3 * sD / kD,
          xD = this.windowHeld,
          dD = this.windowMaxIntervalMs,
          uD = this.windowMasked;
        if (this.windowStartMs = -1, sD < bD) return !1;
        this.slowStartMs = -1;
        const pD = this.targetFps();
        return this.decide(UD, 1, {
          fast: UD >= pD * yD.cleanShare,
          dropping: UD < pD * yD.dropShare,
          masked: uD,
          longFrame: dD > yD.cleanMaxIntervalMs,
          paced: xD > yD.maxHeldFrames && UD < .999 * pD
        }, DD), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(DD, JD) {
        if (this.slowStartMs < 0) return this.slowStartMs = DD, this.slowIntervals = 0, void(this.slowMasked = JD);
        this.slowMasked ||= JD, this.slowIntervals++;
        const FD = DD - this.slowStartMs;
        if (FD < 1e4) return;
        const kD = 1e3 * this.slowIntervals / FD,
          sD = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(DD, JD), kD < TD && (this.windowStartMs = -1, this.decide(kD, iD, {
          fast: !1,
          dropping: !0,
          masked: sD,
          longFrame: !1,
          paced: !1
        }, DD))
      }
      resizeStall(DD) {
        return this.lastFrameMs - this.resizedMs <= ZD && DD - this.lastFrameMs <= 15e3
      }
      paused(DD) {
        this.refresh.frame(DD, !1), DD - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, DD + VD), this.graceUntilMs = DD + VD), this.lastFrameMs = DD, this.slowStartMs = -1, this.hitch(DD)
      }
      resized(DD) {
        this.resizedMs = DD, this.hitch(DD)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(DD) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(DD))
      }
      hitch(DD) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, DD + ZD)
      }
      left(DD) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const JD = this.phase;
        "watch" !== JD.kind && (this.phase = {
          kind: "watch"
        }, "down" === JD.kind && (this.downUntilMs[JD.from] = DD + mD, this.noGainFps[JD.from] = 0, 0 === JD.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, DD + mD)
        })), this.setStep(JD.from, 0, DD, "left"), "up" === JD.kind && (this.climbed = JD.fromClimbed))
      }
      decide(DD, JD, FD, kD) {
        const {
          dropping: sD,
          masked: UD
        } = FD;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: kD,
          step: this.step,
          fps: Math.round(10 * DD) / 10,
          windows: JD,
          masked: UD,
          dropping: sD
        });
        const xD = this.phase;
        switch (xD.kind) {
          case "watch": {
            UD || 1 !== JD || (this.baseFps[this.baseNext] = DD, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const xD = !sD && this.keptAfterDip(this.step) && DD >= this.keptFps[this.step] * rD.recoverGain;
            return void this.watch(DD, JD, cD(FD, xD, !1), sD, UD, kD)
          }
          case "down": {
            if (xD.judged += JD, xD.fpsSum += DD * JD, xD.minFps = Math.min(xD.minFps, DD), UD || (xD.clean += JD, xD.cleanFpsSum += DD * JD, xD.cleanMinFps = Math.min(xD.cleanMinFps, DD)), xD.judged < hD.judgeWindows) return;
            const FD = xD.clean > 0 ? xD.cleanFpsSum / xD.clean : xD.fpsSum / xD.judged;
            if (FD >= xD.fromFps * hD.keepGain) {
              const DD = xD.clean > 0 ? xD.cleanMinFps : xD.minFps;
              this.keepDown(xD.from, xD.fromFps, FD, Math.min(DD, xD.fromFps * hD.keepGain), kD)
            } else this.noGainFrom(xD, FD, kD);
            return
          }
          case "up": {
            const JD = this.keptAfterDip(xD.from),
              dD = cD(FD, JD && !sD, !0);
            if ("hold" === dD && (xD.maskedHolds += UD ? 1 : 0, ++xD.holds <= rD.trialHoldWindows)) return;
            if ("rise" !== dD) return UD || "hold" === dD && xD.maskedHolds > 0 ? this.spoilTrial(xD, DD, kD) : this.failTrialOf(xD, DD, kD), void(this.climbed = xD.fromClimbed);
            if (xD.fpsSum += DD, UD || (xD.cleanJudged++, xD.cleanFpsSum += DD), ++xD.judged >= rD.trialWindows) {
              const FD = xD.cleanJudged > 0,
                sD = FD ? xD.cleanFpsSum / xD.cleanJudged : xD.fpsSum / xD.judged;
              if (JD && !this.probeBarMet(sD, xD.baseFps)) return FD ? this.failTrialOf(xD, DD, kD) : this.spoilTrial(xD, DD, kD), void(this.climbed = xD.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: xD.from,
                heldWindows: 0,
                below: xD.fromClimbed
              }, this.lenientUpFps[this.step] = JD ? xD.fpsSum / xD.judged : 0, this.lenientUpAtMs[this.step] = kD, this.record(kD, DD, "up_kept")
            }
            return
          }
        }
      }
      watch(DD, JD, FD, kD, sD, UD) {
        const xD = this.climbed;
        null !== xD && !kD && !sD && ++xD.heldWindows >= rD.heldWindows && (this.climbed = null, this.record(UD, DD, "held"), this.hooks.held(this.step)), kD ? (this.dropRun += JD, this.dropRunFpsSum += DD * JD, this.dropRunMasked ||= sD, sD || (this.dropRunClean += JD, this.dropRunCleanFpsSum += DD * JD)) : this.resetDropRun(), "hold" !== FD && (this.cleanRun = "rise" === FD ? this.cleanRun + 1 : 0), kD ? this.probeQuiet = 0 : sD || this.probeQuiet++;
        const dD = null !== this.climbed ? rD : hD;
        if (this.dropRun >= (this.dropRunMasked ? dD.maskedWindows : dD.dropWindows)) {
          const JD = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            FD = this.dropRunClean >= hD.dropWindows && JD < this.noGainFps[this.step] * GD.heavierShare;
          this.resetDropRun();
          const kD = this.climbed;
          return void(null !== kD ? (this.failUp(this.step, kD.from, DD, UD), this.climbed = kD.below) : this.step < this.lowest && (FD || this.waitOver(UD)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: JD,
            early: !this.waitOver(UD),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, JD, UD, "down")))
        }
        const uD = this.step - 1;
        uD < 0 || UD < this.upUntilMs[uD] || (this.cleanRun >= (this.climbing ? rD.climbWindows : rD.cleanWindows) ? this.tryUp(DD, UD, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= BD.windows && this.baseCount > 0 && UD >= this.probeUntilMs[uD] && this.tryUp(DD, UD, "probe"))
      }
      tryUp(DD, JD, FD) {
        const kD = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: kD,
          probe: "probe" === FD,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, DD, JD, FD)
      }
      probeBarMet(DD, JD) {
        return 0 === this.probeShare || 0 === JD || DD >= Math.min(JD, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const DD = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((DD, JD) => DD - JD)),
          JD = DD.length >> 1;
        return 0 === DD.length ? 0 : DD.length % 2 === 1 ? DD[JD] : (DD[JD - 1] + DD[JD]) / 2
      }
      waitOver(DD) {
        return !(0 === this.step && null !== this.noGain && DD < this.noGain.untilMs) && DD >= this.downUntilMs[this.step]
      }
      keptAfterDip(DD) {
        return this.keptFps[DD] > 0
      }
      keepDown(DD, JD, FD, kD, sD) {
        this.watchAt(this.step), this.keptFps[this.step] = kD;
        const UD = this.lenientUpFps[DD];
        UD > 0 && sD - this.lenientUpAtMs[DD] < rD.lenientFailMs && JD * rD.recoverGain >= UD && this.failTrial(DD, sD), this.downBackoffMs[DD] = 0, this.noGainFps[DD] = 0, this.record(sD, FD, "down_kept"), 0 === DD && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.ej(this.step)
      }
      noGainFrom(DD, JD, FD) {
        var kD, sD;
        let {
          from: UD,
          fromFps: xD,
          early: dD
        } = DD;
        const uD = 0 === UD && this.storesNoGain,
          pD = uD ? null !== (kD = null === (sD = this.noGain) || void 0 === sD ? void 0 : sD.backoffMs) && void 0 !== kD ? kD : 0 : this.downBackoffMs[UD],
          zD = 0 === pD ? mD : dD ? pD : Math.min(2 * pD, KD),
          jD = Math.max(xD, JD);
        this.downBackoffMs[UD] = zD, this.downUntilMs[UD] = FD + zD, this.noGainFps[UD] = jD, uD && (this.noGain = {
          untilMs: FD + zD,
          backoffMs: zD,
          fps: jD
        }, this.hooks.noGain(this.noGain)), this.watchAt(UD), this.setStep(UD, JD, FD, "no_gain")
      }
      spoilTrial(DD, JD, FD) {
        DD.probe && (this.probeUntilMs[this.step] = FD + rD.failWaitsMs[0]), this.watchAt(DD.from), this.setStep(DD.from, JD, FD, "spoiled")
      }
      failTrialOf(DD, JD, FD) {
        if (!DD.probe) return void this.failUp(this.step, DD.from, JD, FD);
        const kD = rD.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = FD + kD[Math.min(++this.probeFailures[this.step], kD.length) - 1], this.watchAt(DD.from), this.setStep(DD.from, JD, FD, "up_failed")
      }
      failUp(DD, JD, FD, kD) {
        this.failTrial(DD, kD), this.watchAt(JD), this.setStep(JD, FD, kD, "up_failed")
      }
      failTrial(DD, JD) {
        this.climbing = !1, this.lenientUpFps[DD] = 0;
        const FD = rD.failWaitsMs;
        this.upUntilMs[DD] = JD + FD[Math.min(++this.upFailures[DD], FD.length) - 1], this.hooks.upFailed(DD)
      }
      watchAt(DD) {
        this.phase = {
          kind: "watch"
        }, this.climbed = DD === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(DD, JD, FD, kD) {
        const sD = DD !== this.step;
        sD && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = DD, this.record(FD, JD, kD), sD && (this.slowStartMs = -1, this.resized(FD), this.hooks.changed(DD, this.log[this.log.length - 1]))
      }
      record(DD, JD, FD) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: DD,
          step: this.step,
          fps: Math.round(10 * JD) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: FD
        })
      }
    }
    var YD = FD(944),
      MD = FD(828);
    const ND = ["target", "chosen", "stopped"];
    const aD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function RD(DD) {
      var JD;
      const FD = Math.floor(DD + 1e-6),
        kD = null !== (JD = aD[FD]) && void 0 !== JD ? JD : "many";
      return DD - FD < .001 ? kD : `${kD} plus`
    }

    function HD(DD) {
      let {
        fps: JD,
        targetFps: FD
      } = DD;
      if (null === JD || null === FD || FD <= 0) return "fps unread";
      const {
        cleanShare: kD,
        dropShare: sD
      } = pD.b.target;
      return JD >= FD * kD ? "fps at target" : JD < FD * sD ? "fps dropping" : "fps near target"
    }

    function oD(DD) {
      let {
        dpr: JD,
        displayScale: FD
      } = DD;
      return null === FD ? "display scale none" : Math.abs(JD - FD) < .001 ? "display scale same" : "display scale zoomed"
    }

    function gD() {
      var DD, JD;
      if ("undefined" === typeof document) return !1;
      const FD = document;
      return null !== (null !== (DD = null !== (JD = FD.fullscreenElement) && void 0 !== JD ? JD : FD.webkitFullscreenElement) && void 0 !== DD ? DD : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const vD = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(DD) {
        const JD = !ND.includes(DD);
        return !(this.sent.has(DD) || JD && this.governorSent >= 3) && (this.sent.add(DD), JD && this.governorSent++, !0)
      }
    };
    var PD = FD(38557),
      lD = FD(3132),
      OD = FD(5873),
      QD = FD(6674);
    const XD = "autoGraphics",
      wD = "autoGraphicsProbe",
      WD = 6048e5,
      AD = "startScale";

    function DJ() {
      return (0, uD.F)(sD.e.get("clientEscMenuOptions").pixelScale) * (0, uD.C)()
    }

    function JJ() {
      const DD = DJ(),
        JD = (0, uD.m)(DD);
      return (0, jD.c)() ? function(DD, JD) {
        const FD = BJ(DD, JD) + 1;
        return DD.slice(FD < DD.length ? FD : 0)
      }(JD, DD) : null === (0, jD.g)() ? JD : JD.slice(BJ(JD, DD))
    }
    let FJ = null;

    function kJ() {
      if (null === FJ) {
        const DD = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: JD,
            weakKeepShare: FD
          } = pD.b.probe;
        if (null === DD) FJ = {
          share: (0, zD.g)() ? FD : 0,
          byUrl: !1
        };
        else {
          const kD = Number(DD),
            sD = 1 === kD ? (0, lD.h)() ? FD : JD : kD > .5 && kD < 1 ? kD : 0;
          0 !== kD && 0 === sD && console.warn(`?stepProbe=${DD} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), FJ = {
            share: sD,
            byUrl: sD > 0
          }
        }
      }
      return FJ
    }

    function sJ() {
      return kJ().share
    }

    function UJ() {
      return kJ().byUrl ? wD : XD
    }

    function xJ() {
      const DD = tD.h.getItem(UJ());
      return "object" !== typeof DD || null === DD || "string" !== typeof DD.gpu ? null : DD
    }

    function dJ(DD) {
      return {
        untilEpochMs: Date.now() + (DD.untilMs - performance.now()),
        backoffMs: DD.backoffMs,
        fps: DD.fps
      }
    }

    function uJ(DD) {
      return void 0 === DD || "number" !== typeof DD.fps ? null : {
        untilMs: performance.now() + (DD.untilEpochMs - Date.now()),
        backoffMs: DD.backoffMs,
        fps: DD.fps
      }
    }
    let pJ = null;

    function zJ() {
      if (null === pJ) {
        const DD = new URLSearchParams(window.location.search).get("msaa");
        pJ = sD.e.get("clientEscMenuOptions").antiAliasing && ("0" === DD || "1" !== DD && !(0, dD.e)("antiAliasing") && (0, lD.h)())
      }
      return pJ
    }

    function jJ(DD) {
      const JD = "number" === typeof DD ? Date.now() - DD : -1;
      return JD >= 0 && JD < WD
    }
    let tJ = null;

    function eJ() {
      return tJ ??= (0, UD.getDeviceDefaultPixelScale)(), yJ(tJ)
    }

    function yJ(DD) {
      const JD = sD.e.get("clientEscMenuOptions");
      return JD.pixelSmoothing && !(0, dD.e)("pixelScale") && JD.pixelScale === DD
    }
    let hJ = null,
      rJ = 0;

    function GJ() {
      if (null === hJ || rJ !== DJ()) {
        var DD;
        rJ = DJ();
        const JD = Number(null !== (DD = new URLSearchParams(window.location.search).get(AD)) && void 0 !== DD ? DD : ""),
          FD = JJ();
        if (JD > 0 && JD <= 1) hJ = (0, uD.z)(FD, FD[0] / JD);
        else {
          const DD = xJ(),
            JD = BJ(FD, DJ()),
            kD = !(0, lD.q)() && jJ(null === DD || void 0 === DD ? void 0 : DD.heldAt) && (null === DD || void 0 === DD ? void 0 : DD.heldTarget) === DJ() ? null === DD || void 0 === DD ? void 0 : DD.heldN : void 0;
          hJ = "number" === typeof kD ? Math.min(JD, (0, uD.z)(FD, kD)) : JD
        }
      }
      return hJ
    }

    function BJ(DD, JD) {
      return (0, uD.z)(DD, (0, uD.A)(JD))
    }

    function LJ(DD, JD, FD) {
      const kD = DD.length - 1,
        sD = BJ(DD, JD);
      if (!(0, UD.isMobile)()) {
        const JD = DD[sD] * pD.b.pixels.desktopCeilingRatio - 1e-9;
        let UD = sD;
        for (; UD < kD && DD[UD + 1] < JD;) UD++;
        return Math.max(FD, UD)
      }
      return sJ() > 0 && ((0, lD.h)() || (0, zD.g)()) ? kD : Math.min(kD, Math.max(FD, sD + pD.b.pixels.mobileRungsBelowStart))
    }

    function SJ(DD, JD) {
      var FD;
      const kD = JD.indexOf(null !== (FD = DD.failedUpN) && void 0 !== FD ? FD : -1);
      return kD >= 0 && jJ(DD.failedUpAt) ? {
        step: kD,
        untilMs: performance.now() + pD.b.stepUp.failWaitsMs[0]
      } : null
    }
    let fJ = null,
      nJ = !1,
      qJ = "";
    const IJ = new Set;

    function cJ() {
      for (const DD of IJ) DD()
    }

    function CJ() {
      return nJ ? null : (aJ(), null === fJ ? (null !== tJ || null !== (0, UD.peekGpuVendor)() ? eJ() : yJ(1)) ? GJ() : null : eJ() ? fJ.currentStep() : null)
    }

    function ZJ() {
      const DD = CJ();
      if (null === DD) return null;
      const JD = JJ(),
        FD = JD[Math.min(DD, JD.length - 1)];
      return FD === VJ() ? null : FD
    }

    function VJ() {
      return (0, uD.s)(sD.e.get("clientEscMenuOptions").pixelScale, (0, uD.C)())
    }

    function bJ() {
      if (!(0, jD.c)()) return VJ();
      const DD = JJ();
      return DD[BJ(DD, DJ())]
    }

    function TJ() {
      const DD = null === fJ ? null : ZJ();
      return null !== DD && DD !== bJ()
    }

    function iJ() {
      const DD = null === fJ ? null : ZJ();
      return null !== DD && DD > bJ()
    }

    function mJ() {
      cJ(), oJ("chosen", HJ())
    }

    function KJ(DD) {
      return IJ.add(DD), () => {
        IJ.delete(DD)
      }
    }

    function EJ(DD, JD, FD) {
      var sD;
      if (null !== fJ || nJ || (0, lD.q)()) return;
      const UD = (0, PD.e)(DD, JD, FD);
      null !== UD && ((0, lD.u)(UD.vendor), "" !== UD.renderer && (0, kD.y)(UD.vendor, UD.renderer)), qJ = `${DD}:${(null===UD||void 0===UD?void 0:UD.renderer)||(null===UD||void 0===UD?void 0:UD.vendor)||""}`, (null === (sD = xJ()) || void 0 === sD ? void 0 : sD.gpu) !== qJ && (tD.h.setItem(UJ(), {
        gpu: qJ
      }), hJ = null), NJ(), RJ.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var DD;
          null === (DD = fJ) || void 0 === DD || DD.hidden()
        } catch (JD) {
          wJ(), console.error("The quality steps stopped", JD)
        }
      }))
    }
    let YJ = 0,
      MJ = !0;

    function NJ() {
      var DD;
      const JD = null !== (DD = xJ()) && void 0 !== DD ? DD : {
          gpu: qJ
        },
        FD = JJ();
      YJ = DJ();
      const kD = GJ();
      MJ = FD[0] === (0, uD.m)(YJ)[0] && null === (0, jD.g)(), fJ = new ED({
          changed: (DD, JD) => {
            cJ(), oJ(JD.why, {
              fps: "left" === JD.why ? null : JD.fps,
              targetFps: JD.targetFps
            })
          },
          ej: () => {
            gJ({
              heldN: void 0
            })
          },
          held: DD => {
            var JD;
            const FD = JJ()[DD],
              kD = {
                heldN: FD,
                heldAt: Date.now(),
                heldTarget: DJ()
              };
            (null === (JD = xJ()) || void 0 === JD ? void 0 : JD.failedUpN) === FD && (kD.failedUpN = void 0), gJ(kD)
          },
          upFailed: DD => {
            gJ({
              failedUpN: JJ()[DD],
              failedUpAt: Date.now()
            })
          },
          noGain: DD => {
            gJ({
              noGain: null === DD ? void 0 : dJ(DD)
            })
          }
        }, {
          lowest: LJ(FD, YJ, kD),
          startStep: kD,
          noGain: MJ ? uJ(JD.noGain) : null,
          storesNoGain: MJ,
          upWait: SJ(JD, FD),
          probeShare: sJ(),
          fpsCap: (0, jD.g)()
        }),
        function(DD) {
          const JD = {
            get step() {
              return DD.currentStep()
            },
            get n() {
              var DD;
              return null !== (DD = ZJ()) && void 0 !== DD ? DD : VJ()
            },
            get scale() {
              var DD;
              return (0, uD.m)(DJ())[0] / (null !== (DD = ZJ()) && void 0 !== DD ? DD : VJ())
            },
            get msaaOff() {
              return zJ()
            },
            get probeShare() {
              return sJ()
            },
            log: DD.log,
            windows: DD.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: JD,
            configurable: !0
          })
        }(fJ), cJ()
    }

    function aJ() {
      if (null !== fJ && DJ() !== YJ) {
        const DD = HJ();
        hJ = null, NJ(), oJ("target", DD)
      }
    }
    const RJ = new class {
      constructor(DD, JD) {
        this.send = DD, this.read = JD, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(DD, JD) {
        const FD = this.last;
        null !== FD && this.guarded((() => {
          const kD = this.read();
          if (kD.n !== FD.n || kD.target !== FD.target) {
            const sD = "target" === DD && kD.pixelScale !== FD.pixelScale ? "chosen" : DD;
            this.send({
              fromN: FD.n,
              toN: kD.n,
              fromTarget: FD.target,
              toTarget: kD.target,
              pixelScale: kD.pixelScale,
              why: sD,
              ...JD
            })
          }
          this.last = kD
        }))
      }
      guarded(DD) {
        try {
          DD()
        } catch (JD) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", JD)
        }
      }
    }((function(DD) {
      try {
        if (!vD.take(DD.why)) return;
        const JD = function(DD) {
            var JD;
            return {
              ...DD,
              dpr: (0, uD.l)(),
              displayScale: null !== (JD = (0, YD.d)()) && void 0 !== JD ? JD : null,
              fullscreen: gD(),
              iframe: (0, MD.e)(),
              pageMs: performance.now()
            }
          }(DD),
          kD = function(DD) {
            const {
              fromN: JD,
              toN: FD,
              why: kD,
              fullscreen: sD,
              iframe: UD
            } = DD;
            return [`pixel n ${RD(JD)} to ${RD(FD)}`, kD, HD(DD), oD(DD), "fullscreen " + (sD ? "yes" : "no"), "iframe " + (UD ? "yes" : "no")].join(", ")
          }(JD),
          sD = function(DD) {
            return {
              why: DD.why,
              fps: null === DD.fps ? "unread" : "read",
              displayScale: null === DD.displayScale ? "none" : "measured",
              fullscreen: String(DD.fullscreen),
              iframe: String(DD.iframe)
            }
          }(JD),
          UD = function(DD) {
            const JD = {
              fromN: DD.fromN,
              toN: DD.toN,
              fromTarget: DD.fromTarget,
              toTarget: DD.toTarget,
              pixelScale: DD.pixelScale,
              dpr: DD.dpr,
              pageMinutes: Math.round(DD.pageMs / 6e4 * 100) / 100
            };
            return null !== DD.fps && (JD.fps = DD.fps), null !== DD.targetFps && (JD.targetFps = DD.targetFps), null !== DD.displayScale && (JD.displayScale = DD.displayScale), JD
          }(JD);
        Promise.all([FD.e(107), FD.e(122), FD.e(305), FD.e(167), FD.e(185)]).then((() => FD(41482))).then((DD => {
          let {
            reportPixelNChange: FD
          } = DD;
          FD(JD.why, kD, sD, UD)
        })).catch((DD => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", DD)
        }))
      } catch (JD) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", JD)
      }
    }), (() => {
      var DD;
      const JD = (0, uD.F)(sD.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (DD = ZJ()) && void 0 !== DD ? DD : VJ(),
        target: DJ(),
        pixelScale: JD,
        auto: eJ()
      }
    }));

    function HJ() {
      var DD, JD, FD, kD, sD;
      return {
        fps: null !== (DD = null === (JD = fJ) || void 0 === JD || null === (FD = JD.windows.at(-1)) || void 0 === FD ? void 0 : FD.fps) && void 0 !== DD ? DD : null,
        targetFps: null !== (kD = null === (sD = fJ) || void 0 === sD ? void 0 : sD.lastTarget()) && void 0 !== kD ? kD : null
      }
    }

    function oJ(DD, JD) {
      null !== fJ && DJ() !== YJ || RJ.note(DD, JD)
    }

    function gJ(DD) {
      tD.h.setItem(UJ(), {
        ...xJ(),
        ...DD,
        gpu: qJ
      })
    }
    let vJ = 0,
      PJ = 0,
      lJ = 0,
      OJ = !1;

    function QJ() {
      vJ++
    }

    function XJ(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (aJ(), null === fJ) return;
      DD - lJ >= 1e3 && (OJ = vJ - PJ > pD.b.sceneChange.meshesPerSecond, PJ = vJ, lJ = DD);
      const sD = eJ(),
        UD = RJ.lastAuto();
      null !== UD && sD !== UD && oJ("chosen", HJ()), QD.e.isHeld() || OD.c.isHeld() ? fJ.paused(DD) : fJ.frame(DD, JD, FD && !document.hidden && sD, OJ || kD > 0 || (0, xD.t)())
    }

    function wJ() {
      if (nJ) return;
      nJ = !0;
      const DD = HJ();
      null !== fJ && (fJ = null, MJ && gJ({
        noGain: void 0
      }));
      try {
        cJ()
      } catch (JD) {
        console.error("The quality steps' resize to the player's n failed", JD)
      }
      oJ("stopped", DD)
    }

    function WJ() {
      var DD;
      null === (DD = fJ) || void 0 === DD || DD.resized(performance.now())
    }
  },
  38557: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD
    });
    var kD = FD(105),
      sD = FD(786);

    function UD(DD, JD, FD) {
      if ("webgpu" === DD) return FD ? ((0, kD.seedGpuVendor)(FD), {
        vendor: FD,
        renderer: ""
      }) : null;
      try {
        const FD = function(DD, JD) {
          if ("transferControlToOffscreen" in JD) return "webgl" === DD ? JD.getContext("webgl2") : JD.getContext("webgl");
          return JD.getContext("webgl2")
        }(DD, JD);
        "webgl" === DD && FD && (0, sD.F)(FD);
        const UD = null === FD || void 0 === FD ? void 0 : FD.getExtension("WEBGL_debug_renderer_info");
        if (FD && UD) {
          const DD = String(FD.getParameter(UD.UNMASKED_VENDOR_WEBGL)),
            JD = String(FD.getParameter(UD.UNMASKED_RENDERER_WEBGL));
          return (0, kD.seedGpuVendor)(DD), (0, sD.M)(DD, JD), {
            vendor: DD,
            renderer: JD
          }
        }
        FD && (0, sD.M)(String(FD.getParameter(FD.VENDOR)), String(FD.getParameter(FD.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);