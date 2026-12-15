export const id = 270;
export const ids = [270];
export const modules = {
  37905: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => Qy,
      f: () => oy,
      g: () => Ay,
      j: () => Wy,
      m: () => Sy,
      n: () => Jy,
      q: () => jy,
      u: () => sy,
      y: () => ly,
      C: () => ey,
      E: () => iy
    });
    var kO = EO(849),
      LO = EO(21),
      zO = EO(92),
      nO = EO(1962),
      dO = EO(6444),
      BO = EO(5498),
      HO = EO(5504),
      QO = EO(5611),
      hO = EO(5605),
      VO = EO(32);
    const {
      windows: tO,
      target: gO,
      stepDown: wO,
      stepUp: bO,
      noGain: DO,
      probe: UO
    } = HO.d, RO = 1e3 / 60 * 1.08, KO = 1e3 / 55, cO = 1e3 / 45, FO = 1e3 / 30 * .92, fO = 1e3 / 30 * 1.08;
    class GO {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(OO, yO) {
        const EO = OO - this.lastMs;
        this.lastMs = OO;
        const kO = function(OO) {
          if (OO <= 0 || OO > 100) return -1;
          if (OO <= RO) return 0;
          if (OO >= KO && OO <= cO) return 1;
          return OO >= FO && OO <= fO ? 2 : -1
        }(EO);
        0 === kO && 2 === this.runBand && yO && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), kO !== this.runBand && (this.runBand = kO, this.runLength = 0), kO < 0 || ++this.runLength < 3 || (0 === kO ? this.votes60++ : 1 === kO ? (this.votesMid++, this.sumMidMs += EO) : (this.votes30++, yO && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function ZO(OO, yO, EO) {
      const {
        fast: kO,
        masked: LO,
        longFrame: zO,
        paced: nO
      } = OO;
      return !zO && (kO && !nO || yO) ? LO && !EO ? "hold" : "rise" : LO ? OO.dropping ? "break" : "hold" : (zO ? kO || yO : kO && !EO) ? "hold" : "break"
    }
    const vO = tO.windowMs,
      JO = tO.settleMs,
      pO = tO.graceMs,
      mO = tO.minIntervals,
      jO = 1e3 * mO / vO,
      sO = Math.floor(1e4 / vO),
      oO = DO.backoffMs,
      iO = DO.maxMs;
    class lO {
      constructor(OO, yO) {
        let {
          lowest: EO,
          startStep: kO = 0,
          noGain: LO = null,
          storesNoGain: zO = !0,
          upWait: nO = null,
          probeShare: dO = 0,
          fpsCap: BO = null
        } = yO;
        this.hooks = OO, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(UO.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new GO, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(gO.maxFps, null !== BO && void 0 !== BO ? BO : gO.maxFps), this.lastTargetFps = this.maxFps, this.lowest = EO, this.probeShare = dO, this.step = Math.min(kO, EO), this.storesNoGain = zO, this.noGain = zO ? LO : null, this.climbing = this.step > 0;
        const HO = EO + 1;
        this.downUntilMs = new Array(HO).fill(0), this.downBackoffMs = new Array(HO).fill(0), this.noGainFps = new Array(HO).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(HO).fill(0), this.lenientUpFps = new Array(HO).fill(0), this.lenientUpAtMs = new Array(HO).fill(0), this.upFailures = new Array(HO).fill(0), this.upUntilMs = new Array(HO).fill(0), this.probeFailures = new Array(HO).fill(0), this.probeUntilMs = new Array(HO).fill(0), null !== nO && nO.step >= 0 && nO.step < HO && (this.upUntilMs[nO.step] = nO.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(OO, EO && !kO), !EO) return void this.leave(OO);
        const LO = OO - this.lastFrameMs,
          zO = this.resizeStall(OO);
        if (LO > 2e3 && !zO && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = OO, this.quietUntilMs = Math.max(this.quietUntilMs, OO + pO), this.graceUntilMs = OO + pO, this.windowStartMs = -1, void(this.slowStartMs = -1);
        LO > 500 && (this.hitch(OO), zO && (this.slowStartMs = -1)), this.lastFrameMs = OO, OO >= this.quietUntilMs && this.countWindow(OO, yO, kO) || yO && OO >= this.graceUntilMs && this.countSlow(OO, kO)
      }
      countWindow(OO, yO, EO) {
        if (this.windowStartMs < 0) return !!yO && (this.windowStartMs = OO, this.lastDrawnMs = OO, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = EO, !1);
        if (this.windowMasked ||= EO, !yO) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, OO - this.lastDrawnMs), this.lastDrawnMs = OO;
        const kO = OO - this.windowStartMs;
        if (kO < vO) return !1;
        const LO = this.windowIntervals,
          zO = 1e3 * LO / kO,
          nO = this.windowHeld,
          dO = this.windowMaxIntervalMs,
          BO = this.windowMasked;
        if (this.windowStartMs = -1, LO < mO) return !1;
        this.slowStartMs = -1;
        const HO = this.targetFps();
        return this.decide(zO, 1, {
          fast: zO >= HO * gO.cleanShare,
          dropping: zO < HO * gO.dropShare,
          masked: BO,
          longFrame: dO > gO.cleanMaxIntervalMs,
          paced: nO > gO.maxHeldFrames && zO < .999 * HO
        }, OO), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(OO, yO) {
        if (this.slowStartMs < 0) return this.slowStartMs = OO, this.slowIntervals = 0, void(this.slowMasked = yO);
        this.slowMasked ||= yO, this.slowIntervals++;
        const EO = OO - this.slowStartMs;
        if (EO < 1e4) return;
        const kO = 1e3 * this.slowIntervals / EO,
          LO = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(OO, yO), kO < jO && (this.windowStartMs = -1, this.decide(kO, sO, {
          fast: !1,
          dropping: !0,
          masked: LO,
          longFrame: !1,
          paced: !1
        }, OO))
      }
      resizeStall(OO) {
        return this.lastFrameMs - this.resizedMs <= JO && OO - this.lastFrameMs <= 15e3
      }
      paused(OO) {
        this.refresh.frame(OO, !1), OO - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, OO + pO), this.graceUntilMs = OO + pO), this.lastFrameMs = OO, this.slowStartMs = -1, this.hitch(OO)
      }
      resized(OO) {
        this.resizedMs = OO, this.hitch(OO)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(OO) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(OO))
      }
      hitch(OO) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, OO + JO)
      }
      left(OO) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const yO = this.phase;
        "watch" !== yO.kind && (this.phase = {
          kind: "watch"
        }, "down" === yO.kind && (this.downUntilMs[yO.from] = OO + oO, this.noGainFps[yO.from] = 0, 0 === yO.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, OO + oO)
        })), this.setStep(yO.from, 0, OO, "left"), "up" === yO.kind && (this.climbed = yO.fromClimbed))
      }
      decide(OO, yO, EO, kO) {
        const {
          dropping: LO,
          masked: zO
        } = EO;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: kO,
          step: this.step,
          fps: Math.round(10 * OO) / 10,
          windows: yO,
          masked: zO,
          dropping: LO
        });
        const nO = this.phase;
        switch (nO.kind) {
          case "watch": {
            zO || 1 !== yO || (this.baseFps[this.baseNext] = OO, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const nO = !LO && this.keptAfterDip(this.step) && OO >= this.keptFps[this.step] * bO.recoverGain;
            return void this.watch(OO, yO, ZO(EO, nO, !1), LO, zO, kO)
          }
          case "down": {
            if (nO.judged += yO, nO.fpsSum += OO * yO, nO.minFps = Math.min(nO.minFps, OO), zO || (nO.clean += yO, nO.cleanFpsSum += OO * yO, nO.cleanMinFps = Math.min(nO.cleanMinFps, OO)), nO.judged < wO.judgeWindows) return;
            const EO = nO.clean > 0 ? nO.cleanFpsSum / nO.clean : nO.fpsSum / nO.judged;
            if (EO >= nO.fromFps * wO.keepGain) {
              const OO = nO.clean > 0 ? nO.cleanMinFps : nO.minFps;
              this.keepDown(nO.from, nO.fromFps, EO, Math.min(OO, nO.fromFps * wO.keepGain), kO)
            } else this.noGainFrom(nO, EO, kO);
            return
          }
          case "up": {
            const yO = this.keptAfterDip(nO.from),
              dO = ZO(EO, yO && !LO, !0);
            if ("hold" === dO && (nO.maskedHolds += zO ? 1 : 0, ++nO.holds <= bO.trialHoldWindows)) return;
            if ("rise" !== dO) return zO || "hold" === dO && nO.maskedHolds > 0 ? this.spoilTrial(nO, OO, kO) : this.failTrialOf(nO, OO, kO), void(this.climbed = nO.fromClimbed);
            if (nO.fpsSum += OO, zO || (nO.cleanJudged++, nO.cleanFpsSum += OO), ++nO.judged >= bO.trialWindows) {
              const EO = nO.cleanJudged > 0,
                LO = EO ? nO.cleanFpsSum / nO.cleanJudged : nO.fpsSum / nO.judged;
              if (yO && !this.probeBarMet(LO, nO.baseFps)) return EO ? this.failTrialOf(nO, OO, kO) : this.spoilTrial(nO, OO, kO), void(this.climbed = nO.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: nO.from,
                heldWindows: 0,
                below: nO.fromClimbed
              }, this.lenientUpFps[this.step] = yO ? nO.fpsSum / nO.judged : 0, this.lenientUpAtMs[this.step] = kO, this.record(kO, OO, "up_kept")
            }
            return
          }
        }
      }
      watch(OO, yO, EO, kO, LO, zO) {
        const nO = this.climbed;
        null !== nO && !kO && !LO && ++nO.heldWindows >= bO.heldWindows && (this.climbed = null, this.record(zO, OO, "held"), this.hooks.held(this.step)), kO ? (this.dropRun += yO, this.dropRunFpsSum += OO * yO, this.dropRunMasked ||= LO, LO || (this.dropRunClean += yO, this.dropRunCleanFpsSum += OO * yO)) : this.resetDropRun(), "hold" !== EO && (this.cleanRun = "rise" === EO ? this.cleanRun + 1 : 0), kO ? this.probeQuiet = 0 : LO || this.probeQuiet++;
        const dO = null !== this.climbed ? bO : wO;
        if (this.dropRun >= (this.dropRunMasked ? dO.maskedWindows : dO.dropWindows)) {
          const yO = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            EO = this.dropRunClean >= wO.dropWindows && yO < this.noGainFps[this.step] * DO.heavierShare;
          this.resetDropRun();
          const kO = this.climbed;
          return void(null !== kO ? (this.failUp(this.step, kO.from, OO, zO), this.climbed = kO.below) : this.step < this.lowest && (EO || this.waitOver(zO)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: yO,
            early: !this.waitOver(zO),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, yO, zO, "down")))
        }
        const BO = this.step - 1;
        BO < 0 || zO < this.upUntilMs[BO] || (this.cleanRun >= (this.climbing ? bO.climbWindows : bO.cleanWindows) ? this.tryUp(OO, zO, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= UO.windows && this.baseCount > 0 && zO >= this.probeUntilMs[BO] && this.tryUp(OO, zO, "probe"))
      }
      tryUp(OO, yO, EO) {
        const kO = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: kO,
          probe: "probe" === EO,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, OO, yO, EO)
      }
      probeBarMet(OO, yO) {
        return 0 === this.probeShare || 0 === yO || OO >= Math.min(yO, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const OO = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((OO, yO) => OO - yO)),
          yO = OO.length >> 1;
        return 0 === OO.length ? 0 : OO.length % 2 === 1 ? OO[yO] : (OO[yO - 1] + OO[yO]) / 2
      }
      waitOver(OO) {
        return !(0 === this.step && null !== this.noGain && OO < this.noGain.untilMs) && OO >= this.downUntilMs[this.step]
      }
      keptAfterDip(OO) {
        return this.keptFps[OO] > 0
      }
      keepDown(OO, yO, EO, kO, LO) {
        this.watchAt(this.step), this.keptFps[this.step] = kO;
        const zO = this.lenientUpFps[OO];
        zO > 0 && LO - this.lenientUpAtMs[OO] < bO.lenientFailMs && yO * bO.recoverGain >= zO && this.failTrial(OO, LO), this.downBackoffMs[OO] = 0, this.noGainFps[OO] = 0, this.record(LO, EO, "down_kept"), 0 === OO && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.hh(this.step)
      }
      noGainFrom(OO, yO, EO) {
        var kO, LO;
        let {
          from: zO,
          fromFps: nO,
          early: dO
        } = OO;
        const BO = 0 === zO && this.storesNoGain,
          HO = BO ? null !== (kO = null === (LO = this.noGain) || void 0 === LO ? void 0 : LO.backoffMs) && void 0 !== kO ? kO : 0 : this.downBackoffMs[zO],
          QO = 0 === HO ? oO : dO ? HO : Math.min(2 * HO, iO),
          hO = Math.max(nO, yO);
        this.downBackoffMs[zO] = QO, this.downUntilMs[zO] = EO + QO, this.noGainFps[zO] = hO, BO && (this.noGain = {
          untilMs: EO + QO,
          backoffMs: QO,
          fps: hO
        }, this.hooks.noGain(this.noGain)), this.watchAt(zO), this.setStep(zO, yO, EO, "no_gain")
      }
      spoilTrial(OO, yO, EO) {
        OO.probe && (this.probeUntilMs[this.step] = EO + bO.failWaitsMs[0]), this.watchAt(OO.from), this.setStep(OO.from, yO, EO, "spoiled")
      }
      failTrialOf(OO, yO, EO) {
        if (!OO.probe) return void this.failUp(this.step, OO.from, yO, EO);
        const kO = bO.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = EO + kO[Math.min(++this.probeFailures[this.step], kO.length) - 1], this.watchAt(OO.from), this.setStep(OO.from, yO, EO, "up_failed")
      }
      failUp(OO, yO, EO, kO) {
        this.failTrial(OO, kO), this.watchAt(yO), this.setStep(yO, EO, kO, "up_failed")
      }
      failTrial(OO, yO) {
        this.climbing = !1, this.lenientUpFps[OO] = 0;
        const EO = bO.failWaitsMs;
        this.upUntilMs[OO] = yO + EO[Math.min(++this.upFailures[OO], EO.length) - 1], this.hooks.upFailed(OO)
      }
      watchAt(OO) {
        this.phase = {
          kind: "watch"
        }, this.climbed = OO === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(OO, yO, EO, kO) {
        const LO = OO !== this.step;
        LO && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = OO, this.record(EO, yO, kO), LO && (this.slowStartMs = -1, this.resized(EO), this.hooks.changed(OO, this.log[this.log.length - 1]))
      }
      record(OO, yO, EO) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: OO,
          step: this.step,
          fps: Math.round(10 * yO) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: EO
        })
      }
    }
    var TO = EO(877),
      uO = EO(774);
    const qO = ["target", "chosen", "stopped"];
    const xO = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function NO(OO) {
      var yO;
      const EO = Math.floor(OO + 1e-6),
        kO = null !== (yO = xO[EO]) && void 0 !== yO ? yO : "many";
      return OO - EO < .001 ? kO : `${kO} plus`
    }

    function IO(OO) {
      let {
        fps: yO,
        targetFps: EO
      } = OO;
      if (null === yO || null === EO || EO <= 0) return "fps unread";
      const {
        cleanShare: kO,
        dropShare: LO
      } = HO.d.target;
      return yO >= EO * kO ? "fps at target" : yO < EO * LO ? "fps dropping" : "fps near target"
    }

    function YO(OO) {
      let {
        dpr: yO,
        displayScale: EO
      } = OO;
      return null === EO ? "display scale none" : Math.abs(yO - EO) < .001 ? "display scale same" : "display scale zoomed"
    }

    function XO() {
      var OO, yO;
      if ("undefined" === typeof document) return !1;
      const EO = document;
      return null !== (null !== (OO = null !== (yO = EO.fullscreenElement) && void 0 !== yO ? yO : EO.webkitFullscreenElement) && void 0 !== OO ? OO : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const aO = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(OO) {
        const yO = !qO.includes(OO);
        return !(this.sent.has(OO) || yO && this.governorSent >= 3) && (this.sent.add(OO), yO && this.governorSent++, !0)
      }
    };
    var CO = EO(37913),
      PO = EO(2900),
      rO = EO(5660),
      WO = EO(6416);
    const AO = "autoGraphics",
      eO = "autoGraphicsProbe",
      SO = 6048e5,
      MO = "startScale";

    function Oy() {
      return (0, BO.I)(LO.e.get("clientEscMenuOptions").pixelScale) * (0, BO.D)()
    }

    function yy() {
      const OO = Oy(),
        yO = (0, BO.n)(OO);
      return (0, hO.c)() ? function(OO, yO) {
        const EO = Uy(OO, yO) + 1;
        return OO.slice(EO < OO.length ? EO : 0)
      }(yO, OO) : null === (0, hO.j)() ? yO : yO.slice(Uy(yO, OO))
    }
    let Ey = null;

    function ky() {
      if (null === Ey) {
        const OO = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: yO,
            weakKeepShare: EO
          } = HO.d.probe;
        if (null === OO) Ey = {
          share: (0, QO.f)() ? EO : 0,
          byUrl: !1
        };
        else {
          const kO = Number(OO),
            LO = 1 === kO ? (0, PO.f)() ? EO : yO : kO > .5 && kO < 1 ? kO : 0;
          0 !== kO && 0 === LO && console.warn(`?stepProbe=${OO} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ey = {
            share: LO,
            byUrl: LO > 0
          }
        }
      }
      return Ey
    }

    function Ly() {
      return ky().share
    }

    function zy() {
      return ky().byUrl ? eO : AO
    }

    function ny() {
      const OO = VO.i.getItem(zy());
      return "object" !== typeof OO || null === OO || "string" !== typeof OO.gpu ? null : OO
    }

    function dy(OO) {
      return {
        untilEpochMs: Date.now() + (OO.untilMs - performance.now()),
        backoffMs: OO.backoffMs,
        fps: OO.fps
      }
    }

    function By(OO) {
      return void 0 === OO || "number" !== typeof OO.fps ? null : {
        untilMs: performance.now() + (OO.untilEpochMs - Date.now()),
        backoffMs: OO.backoffMs,
        fps: OO.fps
      }
    }
    let Hy = null;

    function Qy() {
      if (null === Hy) {
        const OO = new URLSearchParams(window.location.search).get("msaa");
        Hy = LO.e.get("clientEscMenuOptions").antiAliasing && ("0" === OO || "1" !== OO && !(0, dO.e)("antiAliasing") && (0, PO.f)())
      }
      return Hy
    }

    function hy(OO) {
      const yO = "number" === typeof OO ? Date.now() - OO : -1;
      return yO >= 0 && yO < SO
    }
    let Vy = null;

    function ty() {
      return Vy ??= (0, zO.getDeviceDefaultPixelScale)(), gy(Vy)
    }

    function gy(OO) {
      const yO = LO.e.get("clientEscMenuOptions");
      return yO.pixelSmoothing && !(0, dO.e)("pixelScale") && yO.pixelScale === OO
    }
    let wy = null,
      by = 0;

    function Dy() {
      if (null === wy || by !== Oy()) {
        var OO;
        by = Oy();
        const yO = Number(null !== (OO = new URLSearchParams(window.location.search).get(MO)) && void 0 !== OO ? OO : ""),
          EO = yy();
        if (yO > 0 && yO <= 1) wy = (0, BO.y)(EO, EO[0] / yO);
        else {
          const OO = ny(),
            yO = Uy(EO, Oy()),
            kO = !(0, PO.o)() && hy(null === OO || void 0 === OO ? void 0 : OO.heldAt) && (null === OO || void 0 === OO ? void 0 : OO.heldTarget) === Oy() ? null === OO || void 0 === OO ? void 0 : OO.heldN : void 0;
          wy = "number" === typeof kO ? Math.min(yO, (0, BO.y)(EO, kO)) : yO
        }
      }
      return wy
    }

    function Uy(OO, yO) {
      return (0, BO.y)(OO, (0, BO.B)(yO))
    }

    function Ry(OO, yO, EO) {
      const kO = OO.length - 1,
        LO = Uy(OO, yO);
      if (!(0, zO.isMobile)()) {
        const yO = OO[LO] * HO.d.pixels.desktopCeilingRatio - 1e-9;
        let zO = LO;
        for (; zO < kO && OO[zO + 1] < yO;) zO++;
        return Math.max(EO, zO)
      }
      return Ly() > 0 && ((0, PO.f)() || (0, QO.f)()) ? kO : Math.min(kO, Math.max(EO, LO + HO.d.pixels.mobileRungsBelowStart))
    }

    function Ky(OO, yO) {
      var EO;
      const kO = yO.indexOf(null !== (EO = OO.failedUpN) && void 0 !== EO ? EO : -1);
      return kO >= 0 && hy(OO.failedUpAt) ? {
        step: kO,
        untilMs: performance.now() + HO.d.stepUp.failWaitsMs[0]
      } : null
    }
    let cy = null,
      Fy = !1,
      fy = "";
    const Gy = new Set;

    function Zy() {
      for (const OO of Gy) OO()
    }

    function vy() {
      return Fy ? null : (xy(), null === cy ? (null !== Vy || null !== (0, zO.peekGpuVendor)() ? ty() : gy(1)) ? Dy() : null : ty() ? cy.currentStep() : null)
    }

    function Jy() {
      const OO = vy();
      if (null === OO) return null;
      const yO = yy(),
        EO = yO[Math.min(OO, yO.length - 1)];
      return EO === py() ? null : EO
    }

    function py() {
      return (0, BO.r)(LO.e.get("clientEscMenuOptions").pixelScale, (0, BO.D)())
    }

    function my() {
      if (!(0, hO.c)()) return py();
      const OO = yy();
      return OO[Uy(OO, Oy())]
    }

    function jy() {
      const OO = null === cy ? null : Jy();
      return null !== OO && OO !== my()
    }

    function sy() {
      const OO = null === cy ? null : Jy();
      return null !== OO && OO > my()
    }

    function oy() {
      Zy(), Yy("chosen", Iy())
    }

    function iy(OO) {
      return Gy.add(OO), () => {
        Gy.delete(OO)
      }
    }

    function ly(OO, yO, EO) {
      var LO;
      if (null !== cy || Fy || (0, PO.o)()) return;
      const zO = (0, CO.c)(OO, yO, EO);
      null !== zO && ((0, PO.p)(zO.vendor), "" !== zO.renderer && (0, kO.v)(zO.vendor, zO.renderer)), fy = `${OO}:${(null===zO||void 0===zO?void 0:zO.renderer)||(null===zO||void 0===zO?void 0:zO.vendor)||""}`, (null === (LO = ny()) || void 0 === LO ? void 0 : LO.gpu) !== fy && (VO.i.setItem(zy(), {
        gpu: fy
      }), wy = null), qy(), Ny.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var OO;
          null === (OO = cy) || void 0 === OO || OO.hidden()
        } catch (yO) {
          ey(), console.error("The quality steps stopped", yO)
        }
      }))
    }
    let Ty = 0,
      uy = !0;

    function qy() {
      var OO;
      const yO = null !== (OO = ny()) && void 0 !== OO ? OO : {
          gpu: fy
        },
        EO = yy();
      Ty = Oy();
      const kO = Dy();
      uy = EO[0] === (0, BO.n)(Ty)[0] && null === (0, hO.j)(), cy = new lO({
          changed: (OO, yO) => {
            Zy(), Yy(yO.why, {
              fps: "left" === yO.why ? null : yO.fps,
              targetFps: yO.targetFps
            })
          },
          hh: () => {
            Xy({
              heldN: void 0
            })
          },
          held: OO => {
            var yO;
            const EO = yy()[OO],
              kO = {
                heldN: EO,
                heldAt: Date.now(),
                heldTarget: Oy()
              };
            (null === (yO = ny()) || void 0 === yO ? void 0 : yO.failedUpN) === EO && (kO.failedUpN = void 0), Xy(kO)
          },
          upFailed: OO => {
            Xy({
              failedUpN: yy()[OO],
              failedUpAt: Date.now()
            })
          },
          noGain: OO => {
            Xy({
              noGain: null === OO ? void 0 : dy(OO)
            })
          }
        }, {
          lowest: Ry(EO, Ty, kO),
          startStep: kO,
          noGain: uy ? By(yO.noGain) : null,
          storesNoGain: uy,
          upWait: Ky(yO, EO),
          probeShare: Ly(),
          fpsCap: (0, hO.j)()
        }),
        function(OO) {
          const yO = {
            get step() {
              return OO.currentStep()
            },
            get n() {
              var OO;
              return null !== (OO = Jy()) && void 0 !== OO ? OO : py()
            },
            get scale() {
              var OO;
              return (0, BO.n)(Oy())[0] / (null !== (OO = Jy()) && void 0 !== OO ? OO : py())
            },
            get msaaOff() {
              return Qy()
            },
            get probeShare() {
              return Ly()
            },
            log: OO.log,
            windows: OO.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: yO,
            configurable: !0
          })
        }(cy), Zy()
    }

    function xy() {
      if (null !== cy && Oy() !== Ty) {
        const OO = Iy();
        wy = null, qy(), Yy("target", OO)
      }
    }
    const Ny = new class {
      constructor(OO, yO) {
        this.send = OO, this.read = yO, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(OO, yO) {
        const EO = this.last;
        null !== EO && this.guarded((() => {
          const kO = this.read();
          if (kO.n !== EO.n || kO.target !== EO.target) {
            const LO = "target" === OO && kO.pixelScale !== EO.pixelScale ? "chosen" : OO;
            this.send({
              fromN: EO.n,
              toN: kO.n,
              fromTarget: EO.target,
              toTarget: kO.target,
              pixelScale: kO.pixelScale,
              why: LO,
              ...yO
            })
          }
          this.last = kO
        }))
      }
      guarded(OO) {
        try {
          OO()
        } catch (yO) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", yO)
        }
      }
    }((function(OO) {
      try {
        if (!aO.take(OO.why)) return;
        const yO = function(OO) {
            var yO;
            return {
              ...OO,
              dpr: (0, BO.j)(),
              displayScale: null !== (yO = (0, TO.d)()) && void 0 !== yO ? yO : null,
              fullscreen: XO(),
              iframe: (0, uO.f)(),
              pageMs: performance.now()
            }
          }(OO),
          kO = function(OO) {
            const {
              fromN: yO,
              toN: EO,
              why: kO,
              fullscreen: LO,
              iframe: zO
            } = OO;
            return [`pixel n ${NO(yO)} to ${NO(EO)}`, kO, IO(OO), YO(OO), "fullscreen " + (LO ? "yes" : "no"), "iframe " + (zO ? "yes" : "no")].join(", ")
          }(yO),
          LO = function(OO) {
            return {
              why: OO.why,
              fps: null === OO.fps ? "unread" : "read",
              displayScale: null === OO.displayScale ? "none" : "measured",
              fullscreen: String(OO.fullscreen),
              iframe: String(OO.iframe)
            }
          }(yO),
          zO = function(OO) {
            const yO = {
              fromN: OO.fromN,
              toN: OO.toN,
              fromTarget: OO.fromTarget,
              toTarget: OO.toTarget,
              pixelScale: OO.pixelScale,
              dpr: OO.dpr,
              pageMinutes: Math.round(OO.pageMs / 6e4 * 100) / 100
            };
            return null !== OO.fps && (yO.fps = OO.fps), null !== OO.targetFps && (yO.targetFps = OO.targetFps), null !== OO.displayScale && (yO.displayScale = OO.displayScale), yO
          }(yO);
        Promise.all([EO.e(104), EO.e(119), EO.e(292), EO.e(158), EO.e(179)]).then((() => EO(40734))).then((OO => {
          let {
            reportPixelNChange: EO
          } = OO;
          EO(yO.why, kO, LO, zO)
        })).catch((OO => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", OO)
        }))
      } catch (yO) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", yO)
      }
    }), (() => {
      var OO;
      const yO = (0, BO.I)(LO.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (OO = Jy()) && void 0 !== OO ? OO : py(),
        target: Oy(),
        pixelScale: yO,
        auto: ty()
      }
    }));

    function Iy() {
      var OO, yO, EO, kO, LO;
      return {
        fps: null !== (OO = null === (yO = cy) || void 0 === yO || null === (EO = yO.windows.at(-1)) || void 0 === EO ? void 0 : EO.fps) && void 0 !== OO ? OO : null,
        targetFps: null !== (kO = null === (LO = cy) || void 0 === LO ? void 0 : LO.lastTarget()) && void 0 !== kO ? kO : null
      }
    }

    function Yy(OO, yO) {
      null !== cy && Oy() !== Ty || Ny.note(OO, yO)
    }

    function Xy(OO) {
      VO.i.setItem(zy(), {
        ...ny(),
        ...OO,
        gpu: fy
      })
    }
    let ay = 0,
      Cy = 0,
      Py = 0,
      ry = !1;

    function Wy() {
      ay++
    }

    function Ay(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (xy(), null === cy) return;
      OO - Py >= 1e3 && (ry = ay - Cy > HO.d.sceneChange.meshesPerSecond, Cy = ay, Py = OO);
      const LO = ty(),
        zO = Ny.lastAuto();
      null !== zO && LO !== zO && Yy("chosen", Iy()), WO.b.isHeld() || rO.b.isHeld() ? cy.paused(OO) : cy.frame(OO, yO, EO && !document.hidden && LO, ry || kO > 0 || (0, nO.o)())
    }

    function ey() {
      if (Fy) return;
      Fy = !0;
      const OO = Iy();
      null !== cy && (cy = null, uy && Xy({
        noGain: void 0
      }));
      try {
        Zy()
      } catch (yO) {
        console.error("The quality steps' resize to the player's n failed", yO)
      }
      Yy("stopped", OO)
    }

    function Sy() {
      var OO;
      null === (OO = cy) || void 0 === OO || OO.resized(performance.now())
    }
  },
  37913: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(92),
      LO = EO(733);

    function zO(OO, yO, EO) {
      if ("webgpu" === OO) return EO ? ((0, kO.seedGpuVendor)(EO), {
        vendor: EO,
        renderer: ""
      }) : null;
      try {
        const EO = function(OO, yO) {
          if ("transferControlToOffscreen" in yO) return "webgl" === OO ? yO.getContext("webgl2") : yO.getContext("webgl");
          return yO.getContext("webgl2")
        }(OO, yO);
        "webgl" === OO && EO && (0, LO.F)(EO);
        const zO = null === EO || void 0 === EO ? void 0 : EO.getExtension("WEBGL_debug_renderer_info");
        if (EO && zO) {
          const OO = String(EO.getParameter(zO.UNMASKED_VENDOR_WEBGL)),
            yO = String(EO.getParameter(zO.UNMASKED_RENDERER_WEBGL));
          return (0, kO.seedGpuVendor)(OO), (0, LO.L)(OO, yO), {
            vendor: OO,
            renderer: yO
          }
        }
        EO && (0, LO.L)(String(EO.getParameter(EO.VENDOR)), String(EO.getParameter(EO.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);