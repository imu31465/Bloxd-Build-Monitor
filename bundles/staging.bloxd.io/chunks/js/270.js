export const id = 270;
export const ids = [270];
export const modules = {
  38210: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => pQ,
      f: () => zQ,
      i: () => RQ,
      m: () => TQ,
      q: () => JQ,
      s: () => cQ,
      t: () => dQ,
      u: () => gQ,
      v: () => uQ,
      x: () => SQ,
      A: () => iQ
    });
    var lY = bY(962),
      HY = bY(16),
      vY = bY(105),
      qY = bY(2092),
      BY = bY(6621),
      VY = bY(5615),
      yY = bY(5619),
      pY = bY(5726),
      ZY = bY(5722),
      fY = bY(29);
    const {
      windows: CY,
      target: oY,
      stepDown: FY,
      stepUp: xY,
      noGain: KY,
      probe: eY
    } = yY.e, DY = 1e3 / 60 * 1.08, GY = 1e3 / 55, AY = 1e3 / 45, LY = 1e3 / 30 * .92, mY = 1e3 / 30 * 1.08;
    class PY {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(YY, QY) {
        const bY = YY - this.lastMs;
        this.lastMs = YY;
        const lY = function(YY) {
          if (YY <= 0 || YY > 100) return -1;
          if (YY <= DY) return 0;
          if (YY >= GY && YY <= AY) return 1;
          return YY >= LY && YY <= mY ? 2 : -1
        }(bY);
        0 === lY && 2 === this.runBand && QY && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), lY !== this.runBand && (this.runBand = lY, this.runLength = 0), lY < 0 || ++this.runLength < 3 || (0 === lY ? this.votes60++ : 1 === lY ? (this.votesMid++, this.sumMidMs += bY) : (this.votes30++, QY && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function rY(YY, QY, bY) {
      const {
        fast: lY,
        masked: HY,
        longFrame: vY,
        paced: qY
      } = YY;
      return !vY && (lY && !qY || QY) ? HY && !bY ? "hold" : "rise" : HY ? YY.dropping ? "break" : "hold" : (vY ? lY || QY : lY && !bY) ? "hold" : "break"
    }
    const jY = CY.windowMs,
      cY = CY.settleMs,
      hY = CY.graceMs,
      wY = CY.minIntervals,
      dY = 1e3 * wY / jY,
      gY = Math.floor(1e4 / jY),
      zY = KY.backoffMs,
      iY = KY.maxMs;
    class uY {
      constructor(YY, QY) {
        let {
          lowest: bY,
          startStep: lY = 0,
          noGain: HY = null,
          storesNoGain: vY = !0,
          upWait: qY = null,
          probeShare: BY = 0,
          fpsCap: VY = null
        } = QY;
        this.hooks = YY, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(eY.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new PY, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(oY.maxFps, null !== VY && void 0 !== VY ? VY : oY.maxFps), this.lastTargetFps = this.maxFps, this.lowest = bY, this.probeShare = BY, this.step = Math.min(lY, bY), this.storesNoGain = vY, this.noGain = vY ? HY : null, this.climbing = this.step > 0;
        const yY = bY + 1;
        this.downUntilMs = new Array(yY).fill(0), this.downBackoffMs = new Array(yY).fill(0), this.noGainFps = new Array(yY).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(yY).fill(0), this.lenientUpFps = new Array(yY).fill(0), this.lenientUpAtMs = new Array(yY).fill(0), this.upFailures = new Array(yY).fill(0), this.upUntilMs = new Array(yY).fill(0), this.probeFailures = new Array(yY).fill(0), this.probeUntilMs = new Array(yY).fill(0), null !== qY && qY.step >= 0 && qY.step < yY && (this.upUntilMs[qY.step] = qY.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(YY, bY && !lY), !bY) return void this.leave(YY);
        const HY = YY - this.lastFrameMs,
          vY = this.resizeStall(YY);
        if (HY > 2e3 && !vY && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = YY, this.quietUntilMs = Math.max(this.quietUntilMs, YY + hY), this.graceUntilMs = YY + hY, this.windowStartMs = -1, void(this.slowStartMs = -1);
        HY > 500 && (this.hitch(YY), vY && (this.slowStartMs = -1)), this.lastFrameMs = YY, YY >= this.quietUntilMs && this.countWindow(YY, QY, lY) || QY && YY >= this.graceUntilMs && this.countSlow(YY, lY)
      }
      countWindow(YY, QY, bY) {
        if (this.windowStartMs < 0) return !!QY && (this.windowStartMs = YY, this.lastDrawnMs = YY, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = bY, !1);
        if (this.windowMasked ||= bY, !QY) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, YY - this.lastDrawnMs), this.lastDrawnMs = YY;
        const lY = YY - this.windowStartMs;
        if (lY < jY) return !1;
        const HY = this.windowIntervals,
          vY = 1e3 * HY / lY,
          qY = this.windowHeld,
          BY = this.windowMaxIntervalMs,
          VY = this.windowMasked;
        if (this.windowStartMs = -1, HY < wY) return !1;
        this.slowStartMs = -1;
        const yY = this.targetFps();
        return this.decide(vY, 1, {
          fast: vY >= yY * oY.cleanShare,
          dropping: vY < yY * oY.dropShare,
          masked: VY,
          longFrame: BY > oY.cleanMaxIntervalMs,
          paced: qY > oY.maxHeldFrames && vY < .999 * yY
        }, YY), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(YY, QY) {
        if (this.slowStartMs < 0) return this.slowStartMs = YY, this.slowIntervals = 0, void(this.slowMasked = QY);
        this.slowMasked ||= QY, this.slowIntervals++;
        const bY = YY - this.slowStartMs;
        if (bY < 1e4) return;
        const lY = 1e3 * this.slowIntervals / bY,
          HY = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(YY, QY), lY < dY && (this.windowStartMs = -1, this.decide(lY, gY, {
          fast: !1,
          dropping: !0,
          masked: HY,
          longFrame: !1,
          paced: !1
        }, YY))
      }
      resizeStall(YY) {
        return this.lastFrameMs - this.resizedMs <= cY && YY - this.lastFrameMs <= 15e3
      }
      paused(YY) {
        this.refresh.frame(YY, !1), YY - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, YY + hY), this.graceUntilMs = YY + hY), this.lastFrameMs = YY, this.slowStartMs = -1, this.hitch(YY)
      }
      resized(YY) {
        this.resizedMs = YY, this.hitch(YY)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(YY) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(YY))
      }
      hitch(YY) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, YY + cY)
      }
      left(YY) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const QY = this.phase;
        "watch" !== QY.kind && (this.phase = {
          kind: "watch"
        }, "down" === QY.kind && (this.downUntilMs[QY.from] = YY + zY, this.noGainFps[QY.from] = 0, 0 === QY.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, YY + zY)
        })), this.setStep(QY.from, 0, YY, "left"), "up" === QY.kind && (this.climbed = QY.fromClimbed))
      }
      decide(YY, QY, bY, lY) {
        const {
          dropping: HY,
          masked: vY
        } = bY;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: lY,
          step: this.step,
          fps: Math.round(10 * YY) / 10,
          windows: QY,
          masked: vY,
          dropping: HY
        });
        const qY = this.phase;
        switch (qY.kind) {
          case "watch": {
            vY || 1 !== QY || (this.baseFps[this.baseNext] = YY, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const qY = !HY && this.keptAfterDip(this.step) && YY >= this.keptFps[this.step] * xY.recoverGain;
            return void this.watch(YY, QY, rY(bY, qY, !1), HY, vY, lY)
          }
          case "down": {
            if (qY.judged += QY, qY.fpsSum += YY * QY, qY.minFps = Math.min(qY.minFps, YY), vY || (qY.clean += QY, qY.cleanFpsSum += YY * QY, qY.cleanMinFps = Math.min(qY.cleanMinFps, YY)), qY.judged < FY.judgeWindows) return;
            const bY = qY.clean > 0 ? qY.cleanFpsSum / qY.clean : qY.fpsSum / qY.judged;
            if (bY >= qY.fromFps * FY.keepGain) {
              const YY = qY.clean > 0 ? qY.cleanMinFps : qY.minFps;
              this.keepDown(qY.from, qY.fromFps, bY, Math.min(YY, qY.fromFps * FY.keepGain), lY)
            } else this.noGainFrom(qY, bY, lY);
            return
          }
          case "up": {
            const QY = this.keptAfterDip(qY.from),
              BY = rY(bY, QY && !HY, !0);
            if ("hold" === BY && (qY.maskedHolds += vY ? 1 : 0, ++qY.holds <= xY.trialHoldWindows)) return;
            if ("rise" !== BY) return vY || "hold" === BY && qY.maskedHolds > 0 ? this.spoilTrial(qY, YY, lY) : this.failTrialOf(qY, YY, lY), void(this.climbed = qY.fromClimbed);
            if (qY.fpsSum += YY, vY || (qY.cleanJudged++, qY.cleanFpsSum += YY), ++qY.judged >= xY.trialWindows) {
              const bY = qY.cleanJudged > 0,
                HY = bY ? qY.cleanFpsSum / qY.cleanJudged : qY.fpsSum / qY.judged;
              if (QY && !this.probeBarMet(HY, qY.baseFps)) return bY ? this.failTrialOf(qY, YY, lY) : this.spoilTrial(qY, YY, lY), void(this.climbed = qY.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: qY.from,
                heldWindows: 0,
                below: qY.fromClimbed
              }, this.lenientUpFps[this.step] = QY ? qY.fpsSum / qY.judged : 0, this.lenientUpAtMs[this.step] = lY, this.record(lY, YY, "up_kept")
            }
            return
          }
        }
      }
      watch(YY, QY, bY, lY, HY, vY) {
        const qY = this.climbed;
        null !== qY && !lY && !HY && ++qY.heldWindows >= xY.heldWindows && (this.climbed = null, this.record(vY, YY, "held"), this.hooks.held(this.step)), lY ? (this.dropRun += QY, this.dropRunFpsSum += YY * QY, this.dropRunMasked ||= HY, HY || (this.dropRunClean += QY, this.dropRunCleanFpsSum += YY * QY)) : this.resetDropRun(), "hold" !== bY && (this.cleanRun = "rise" === bY ? this.cleanRun + 1 : 0), lY ? this.probeQuiet = 0 : HY || this.probeQuiet++;
        const BY = null !== this.climbed ? xY : FY;
        if (this.dropRun >= (this.dropRunMasked ? BY.maskedWindows : BY.dropWindows)) {
          const QY = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            bY = this.dropRunClean >= FY.dropWindows && QY < this.noGainFps[this.step] * KY.heavierShare;
          this.resetDropRun();
          const lY = this.climbed;
          return void(null !== lY ? (this.failUp(this.step, lY.from, YY, vY), this.climbed = lY.below) : this.step < this.lowest && (bY || this.waitOver(vY)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: QY,
            early: !this.waitOver(vY),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, QY, vY, "down")))
        }
        const VY = this.step - 1;
        VY < 0 || vY < this.upUntilMs[VY] || (this.cleanRun >= (this.climbing ? xY.climbWindows : xY.cleanWindows) ? this.tryUp(YY, vY, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= eY.windows && this.baseCount > 0 && vY >= this.probeUntilMs[VY] && this.tryUp(YY, vY, "probe"))
      }
      tryUp(YY, QY, bY) {
        const lY = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: lY,
          probe: "probe" === bY,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, YY, QY, bY)
      }
      probeBarMet(YY, QY) {
        return 0 === this.probeShare || 0 === QY || YY >= Math.min(QY, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const YY = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((YY, QY) => YY - QY)),
          QY = YY.length >> 1;
        return 0 === YY.length ? 0 : YY.length % 2 === 1 ? YY[QY] : (YY[QY - 1] + YY[QY]) / 2
      }
      waitOver(YY) {
        return !(0 === this.step && null !== this.noGain && YY < this.noGain.untilMs) && YY >= this.downUntilMs[this.step]
      }
      keptAfterDip(YY) {
        return this.keptFps[YY] > 0
      }
      keepDown(YY, QY, bY, lY, HY) {
        this.watchAt(this.step), this.keptFps[this.step] = lY;
        const vY = this.lenientUpFps[YY];
        vY > 0 && HY - this.lenientUpAtMs[YY] < xY.lenientFailMs && QY * xY.recoverGain >= vY && this.failTrial(YY, HY), this.downBackoffMs[YY] = 0, this.noGainFps[YY] = 0, this.record(HY, bY, "down_kept"), 0 === YY && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.kp(this.step)
      }
      noGainFrom(YY, QY, bY) {
        var lY, HY;
        let {
          from: vY,
          fromFps: qY,
          early: BY
        } = YY;
        const VY = 0 === vY && this.storesNoGain,
          yY = VY ? null !== (lY = null === (HY = this.noGain) || void 0 === HY ? void 0 : HY.backoffMs) && void 0 !== lY ? lY : 0 : this.downBackoffMs[vY],
          pY = 0 === yY ? zY : BY ? yY : Math.min(2 * yY, iY),
          ZY = Math.max(qY, QY);
        this.downBackoffMs[vY] = pY, this.downUntilMs[vY] = bY + pY, this.noGainFps[vY] = ZY, VY && (this.noGain = {
          untilMs: bY + pY,
          backoffMs: pY,
          fps: ZY
        }, this.hooks.noGain(this.noGain)), this.watchAt(vY), this.setStep(vY, QY, bY, "no_gain")
      }
      spoilTrial(YY, QY, bY) {
        YY.probe && (this.probeUntilMs[this.step] = bY + xY.failWaitsMs[0]), this.watchAt(YY.from), this.setStep(YY.from, QY, bY, "spoiled")
      }
      failTrialOf(YY, QY, bY) {
        if (!YY.probe) return void this.failUp(this.step, YY.from, QY, bY);
        const lY = xY.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = bY + lY[Math.min(++this.probeFailures[this.step], lY.length) - 1], this.watchAt(YY.from), this.setStep(YY.from, QY, bY, "up_failed")
      }
      failUp(YY, QY, bY, lY) {
        this.failTrial(YY, lY), this.watchAt(QY), this.setStep(QY, bY, lY, "up_failed")
      }
      failTrial(YY, QY) {
        this.climbing = !1, this.lenientUpFps[YY] = 0;
        const bY = xY.failWaitsMs;
        this.upUntilMs[YY] = QY + bY[Math.min(++this.upFailures[YY], bY.length) - 1], this.hooks.upFailed(YY)
      }
      watchAt(YY) {
        this.phase = {
          kind: "watch"
        }, this.climbed = YY === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(YY, QY, bY, lY) {
        const HY = YY !== this.step;
        HY && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = YY, this.record(bY, QY, lY), HY && (this.slowStartMs = -1, this.resized(bY), this.hooks.changed(YY, this.log[this.log.length - 1]))
      }
      record(YY, QY, bY) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: YY,
          step: this.step,
          fps: Math.round(10 * QY) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: bY
        })
      }
    }
    var OY = bY(997),
      WY = bY(845);
    const tY = ["target", "chosen", "stopped"];
    const EY = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function UY(YY) {
      var QY;
      const bY = Math.floor(YY + 1e-6),
        lY = null !== (QY = EY[bY]) && void 0 !== QY ? QY : "many";
      return YY - bY < .001 ? lY : `${lY} plus`
    }

    function NY(YY) {
      let {
        fps: QY,
        targetFps: bY
      } = YY;
      if (null === QY || null === bY || bY <= 0) return "fps unread";
      const {
        cleanShare: lY,
        dropShare: HY
      } = yY.e.target;
      return QY >= bY * lY ? "fps at target" : QY < bY * HY ? "fps dropping" : "fps near target"
    }

    function IY(YY) {
      let {
        dpr: QY,
        displayScale: bY
      } = YY;
      return null === bY ? "display scale none" : Math.abs(QY - bY) < .001 ? "display scale same" : "display scale zoomed"
    }

    function sY() {
      var YY, QY;
      if ("undefined" === typeof document) return !1;
      const bY = document;
      return null !== (null !== (YY = null !== (QY = bY.fullscreenElement) && void 0 !== QY ? QY : bY.webkitFullscreenElement) && void 0 !== YY ? YY : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const nY = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(YY) {
        const QY = !tY.includes(YY);
        return !(this.sent.has(YY) || QY && this.governorSent >= 3) && (this.sent.add(YY), QY && this.governorSent++, !0)
      }
    };
    var MY = bY(38217),
      aY = bY(2989),
      XY = bY(5777),
      TY = bY(6599);
    const RY = "autoGraphics",
      SY = "autoGraphicsProbe",
      JY = 6048e5,
      kY = "startScale";

    function YQ() {
      return (0, VY.D)(HY.d.get("clientEscMenuOptions").pixelScale) * (0, VY.z)()
    }

    function QQ() {
      const YY = YQ(),
        QY = (0, VY.l)(YY);
      return (0, ZY.d)() ? function(YY, QY) {
        const bY = eQ(YY, QY) + 1;
        return YY.slice(bY < YY.length ? bY : 0)
      }(QY, YY) : null === (0, ZY.i)() ? QY : QY.slice(eQ(QY, YY))
    }
    let bQ = null;

    function lQ() {
      if (null === bQ) {
        const YY = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: QY,
            weakKeepShare: bY
          } = yY.e.probe;
        if (null === YY) bQ = {
          share: (0, pY.f)() ? bY : 0,
          byUrl: !1
        };
        else {
          const lY = Number(YY),
            HY = 1 === lY ? (0, aY.g)() ? bY : QY : lY > .5 && lY < 1 ? lY : 0;
          0 !== lY && 0 === HY && console.warn(`?stepProbe=${YY} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), bQ = {
            share: HY,
            byUrl: HY > 0
          }
        }
      }
      return bQ
    }

    function HQ() {
      return lQ().share
    }

    function vQ() {
      return lQ().byUrl ? SY : RY
    }

    function qQ() {
      const YY = fY.k.getItem(vQ());
      return "object" !== typeof YY || null === YY || "string" !== typeof YY.gpu ? null : YY
    }

    function BQ(YY) {
      return {
        untilEpochMs: Date.now() + (YY.untilMs - performance.now()),
        backoffMs: YY.backoffMs,
        fps: YY.fps
      }
    }

    function VQ(YY) {
      return void 0 === YY || "number" !== typeof YY.fps ? null : {
        untilMs: performance.now() + (YY.untilEpochMs - Date.now()),
        backoffMs: YY.backoffMs,
        fps: YY.fps
      }
    }
    let yQ = null;

    function pQ() {
      if (null === yQ) {
        const YY = new URLSearchParams(window.location.search).get("msaa");
        yQ = HY.d.get("clientEscMenuOptions").antiAliasing && ("0" === YY || "1" !== YY && !(0, BY.i)("antiAliasing") && (0, aY.g)())
      }
      return yQ
    }

    function ZQ(YY) {
      const QY = "number" === typeof YY ? Date.now() - YY : -1;
      return QY >= 0 && QY < JY
    }
    let fQ = null;

    function CQ() {
      return fQ ??= (0, vY.getDeviceDefaultPixelScale)(), oQ(fQ)
    }

    function oQ(YY) {
      const QY = HY.d.get("clientEscMenuOptions");
      return QY.pixelSmoothing && !(0, BY.i)("pixelScale") && QY.pixelScale === YY
    }
    let FQ = null,
      xQ = 0;

    function KQ() {
      if (null === FQ || xQ !== YQ()) {
        var YY;
        xQ = YQ();
        const QY = Number(null !== (YY = new URLSearchParams(window.location.search).get(kY)) && void 0 !== YY ? YY : ""),
          bY = QQ();
        if (QY > 0 && QY <= 1) FQ = (0, VY.u)(bY, bY[0] / QY);
        else {
          const YY = qQ(),
            QY = eQ(bY, YQ()),
            lY = !(0, aY.l)() && ZQ(null === YY || void 0 === YY ? void 0 : YY.heldAt) && (null === YY || void 0 === YY ? void 0 : YY.heldTarget) === YQ() ? null === YY || void 0 === YY ? void 0 : YY.heldN : void 0;
          FQ = "number" === typeof lY ? Math.min(QY, (0, VY.u)(bY, lY)) : QY
        }
      }
      return FQ
    }

    function eQ(YY, QY) {
      return (0, VY.u)(YY, (0, VY.w)(QY))
    }

    function DQ(YY, QY, bY) {
      const lY = YY.length - 1,
        HY = eQ(YY, QY);
      if (!(0, vY.isMobile)()) {
        const QY = YY[HY] * yY.e.pixels.desktopCeilingRatio - 1e-9;
        let vY = HY;
        for (; vY < lY && YY[vY + 1] < QY;) vY++;
        return Math.max(bY, vY)
      }
      return HQ() > 0 && ((0, aY.g)() || (0, pY.f)()) ? lY : Math.min(lY, Math.max(bY, HY + yY.e.pixels.mobileRungsBelowStart))
    }

    function GQ(YY, QY) {
      var bY;
      const lY = QY.indexOf(null !== (bY = YY.failedUpN) && void 0 !== bY ? bY : -1);
      return lY >= 0 && ZQ(YY.failedUpAt) ? {
        step: lY,
        untilMs: performance.now() + yY.e.stepUp.failWaitsMs[0]
      } : null
    }
    let AQ = null,
      LQ = !1,
      mQ = "";
    const PQ = new Set;

    function rQ() {
      for (const YY of PQ) YY()
    }

    function jQ() {
      return LQ ? null : (EQ(), null === AQ ? (null !== fQ || null !== (0, vY.peekGpuVendor)() ? CQ() : oQ(1)) ? KQ() : null : CQ() ? AQ.currentStep() : null)
    }

    function cQ() {
      const YY = jQ();
      if (null === YY) return null;
      const QY = QQ(),
        bY = QY[Math.min(YY, QY.length - 1)];
      return bY === hQ() ? null : bY
    }

    function hQ() {
      return (0, VY.q)(HY.d.get("clientEscMenuOptions").pixelScale, (0, VY.z)())
    }

    function wQ() {
      if (!(0, ZY.d)()) return hQ();
      const YY = QQ();
      return YY[eQ(YY, YQ())]
    }

    function dQ() {
      const YY = null === AQ ? null : cQ();
      return null !== YY && YY !== wQ()
    }

    function gQ() {
      const YY = null === AQ ? null : cQ();
      return null !== YY && YY > wQ()
    }

    function zQ() {
      rQ(), IQ("chosen", NQ())
    }

    function iQ(YY) {
      return PQ.add(YY), () => {
        PQ.delete(YY)
      }
    }

    function uQ(YY, QY, bY) {
      var HY;
      if (null !== AQ || LQ || (0, aY.l)()) return;
      const vY = (0, MY.d)(YY, QY, bY);
      null !== vY && ((0, aY.n)(vY.vendor), "" !== vY.renderer && (0, lY.B)(vY.vendor, vY.renderer)), mQ = `${YY}:${(null===vY||void 0===vY?void 0:vY.renderer)||(null===vY||void 0===vY?void 0:vY.vendor)||""}`, (null === (HY = qQ()) || void 0 === HY ? void 0 : HY.gpu) !== mQ && (fY.k.setItem(vQ(), {
        gpu: mQ
      }), FQ = null), tQ(), UQ.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var YY;
          null === (YY = AQ) || void 0 === YY || YY.hidden()
        } catch (QY) {
          SQ(), console.error("The quality steps stopped", QY)
        }
      }))
    }
    let OQ = 0,
      WQ = !0;

    function tQ() {
      var YY;
      const QY = null !== (YY = qQ()) && void 0 !== YY ? YY : {
          gpu: mQ
        },
        bY = QQ();
      OQ = YQ();
      const lY = KQ();
      WQ = bY[0] === (0, VY.l)(OQ)[0] && null === (0, ZY.i)(), AQ = new uY({
          changed: (YY, QY) => {
            rQ(), IQ(QY.why, {
              fps: "left" === QY.why ? null : QY.fps,
              targetFps: QY.targetFps
            })
          },
          kp: () => {
            sQ({
              heldN: void 0
            })
          },
          held: YY => {
            var QY;
            const bY = QQ()[YY],
              lY = {
                heldN: bY,
                heldAt: Date.now(),
                heldTarget: YQ()
              };
            (null === (QY = qQ()) || void 0 === QY ? void 0 : QY.failedUpN) === bY && (lY.failedUpN = void 0), sQ(lY)
          },
          upFailed: YY => {
            sQ({
              failedUpN: QQ()[YY],
              failedUpAt: Date.now()
            })
          },
          noGain: YY => {
            sQ({
              noGain: null === YY ? void 0 : BQ(YY)
            })
          }
        }, {
          lowest: DQ(bY, OQ, lY),
          startStep: lY,
          noGain: WQ ? VQ(QY.noGain) : null,
          storesNoGain: WQ,
          upWait: GQ(QY, bY),
          probeShare: HQ(),
          fpsCap: (0, ZY.i)()
        }),
        function(YY) {
          const QY = {
            get step() {
              return YY.currentStep()
            },
            get n() {
              var YY;
              return null !== (YY = cQ()) && void 0 !== YY ? YY : hQ()
            },
            get scale() {
              var YY;
              return (0, VY.l)(YQ())[0] / (null !== (YY = cQ()) && void 0 !== YY ? YY : hQ())
            },
            get msaaOff() {
              return pQ()
            },
            get probeShare() {
              return HQ()
            },
            log: YY.log,
            windows: YY.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: QY,
            configurable: !0
          })
        }(AQ), rQ()
    }

    function EQ() {
      if (null !== AQ && YQ() !== OQ) {
        const YY = NQ();
        FQ = null, tQ(), IQ("target", YY)
      }
    }
    const UQ = new class {
      constructor(YY, QY) {
        this.send = YY, this.read = QY, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(YY, QY) {
        const bY = this.last;
        null !== bY && this.guarded((() => {
          const lY = this.read();
          if (lY.n !== bY.n || lY.target !== bY.target) {
            const HY = "target" === YY && lY.pixelScale !== bY.pixelScale ? "chosen" : YY;
            this.send({
              fromN: bY.n,
              toN: lY.n,
              fromTarget: bY.target,
              toTarget: lY.target,
              pixelScale: lY.pixelScale,
              why: HY,
              ...QY
            })
          }
          this.last = lY
        }))
      }
      guarded(YY) {
        try {
          YY()
        } catch (QY) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", QY)
        }
      }
    }((function(YY) {
      try {
        if (!nY.take(YY.why)) return;
        const QY = function(YY) {
            var QY;
            return {
              ...YY,
              dpr: (0, VY.k)(),
              displayScale: null !== (QY = (0, OY.d)()) && void 0 !== QY ? QY : null,
              fullscreen: sY(),
              iframe: (0, WY.f)(),
              pageMs: performance.now()
            }
          }(YY),
          lY = function(YY) {
            const {
              fromN: QY,
              toN: bY,
              why: lY,
              fullscreen: HY,
              iframe: vY
            } = YY;
            return [`pixel n ${UY(QY)} to ${UY(bY)}`, lY, NY(YY), IY(YY), "fullscreen " + (HY ? "yes" : "no"), "iframe " + (vY ? "yes" : "no")].join(", ")
          }(QY),
          HY = function(YY) {
            return {
              why: YY.why,
              fps: null === YY.fps ? "unread" : "read",
              displayScale: null === YY.displayScale ? "none" : "measured",
              fullscreen: String(YY.fullscreen),
              iframe: String(YY.iframe)
            }
          }(QY),
          vY = function(YY) {
            const QY = {
              fromN: YY.fromN,
              toN: YY.toN,
              fromTarget: YY.fromTarget,
              toTarget: YY.toTarget,
              pixelScale: YY.pixelScale,
              dpr: YY.dpr,
              pageMinutes: Math.round(YY.pageMs / 6e4 * 100) / 100
            };
            return null !== YY.fps && (QY.fps = YY.fps), null !== YY.targetFps && (QY.targetFps = YY.targetFps), null !== YY.displayScale && (QY.displayScale = YY.displayScale), QY
          }(QY);
        Promise.all([bY.e(104), bY.e(119), bY.e(292), bY.e(158), bY.e(179)]).then((() => bY(41063))).then((YY => {
          let {
            reportPixelNChange: bY
          } = YY;
          bY(QY.why, lY, HY, vY)
        })).catch((YY => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", YY)
        }))
      } catch (QY) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", QY)
      }
    }), (() => {
      var YY;
      const QY = (0, VY.D)(HY.d.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (YY = cQ()) && void 0 !== YY ? YY : hQ(),
        target: YQ(),
        pixelScale: QY,
        auto: CQ()
      }
    }));

    function NQ() {
      var YY, QY, bY, lY, HY;
      return {
        fps: null !== (YY = null === (QY = AQ) || void 0 === QY || null === (bY = QY.windows.at(-1)) || void 0 === bY ? void 0 : bY.fps) && void 0 !== YY ? YY : null,
        targetFps: null !== (lY = null === (HY = AQ) || void 0 === HY ? void 0 : HY.lastTarget()) && void 0 !== lY ? lY : null
      }
    }

    function IQ(YY, QY) {
      null !== AQ && YQ() !== OQ || UQ.note(YY, QY)
    }

    function sQ(YY) {
      fY.k.setItem(vQ(), {
        ...qQ(),
        ...YY,
        gpu: mQ
      })
    }
    let nQ = 0,
      MQ = 0,
      aQ = 0,
      XQ = !1;

    function TQ() {
      nQ++
    }

    function RQ(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (EQ(), null === AQ) return;
      YY - aQ >= 1e3 && (XQ = nQ - MQ > yY.e.sceneChange.meshesPerSecond, MQ = nQ, aQ = YY);
      const HY = CQ(),
        vY = UQ.lastAuto();
      null !== vY && HY !== vY && IQ("chosen", NQ()), TY.d.isHeld() || XY.e.isHeld() ? AQ.paused(YY) : AQ.frame(YY, QY, bY && !document.hidden && HY, XQ || lY > 0 || (0, qY.w)())
    }

    function SQ() {
      if (LQ) return;
      LQ = !0;
      const YY = NQ();
      null !== AQ && (AQ = null, WQ && sQ({
        noGain: void 0
      }));
      try {
        rQ()
      } catch (QY) {
        console.error("The quality steps' resize to the player's n failed", QY)
      }
      IQ("stopped", YY)
    }

    function JQ() {
      var YY;
      null === (YY = AQ) || void 0 === YY || YY.resized(performance.now())
    }
  },
  38217: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY
    });
    var lY = bY(105),
      HY = bY(799);

    function vY(YY, QY, bY) {
      if ("webgpu" === YY) return bY ? ((0, lY.seedGpuVendor)(bY), {
        vendor: bY,
        renderer: ""
      }) : null;
      try {
        const bY = function(YY, QY) {
          if ("transferControlToOffscreen" in QY) return "webgl" === YY ? QY.getContext("webgl2") : QY.getContext("webgl");
          return QY.getContext("webgl2")
        }(YY, QY);
        "webgl" === YY && bY && (0, HY.H)(bY);
        const vY = null === bY || void 0 === bY ? void 0 : bY.getExtension("WEBGL_debug_renderer_info");
        if (bY && vY) {
          const YY = String(bY.getParameter(vY.UNMASKED_VENDOR_WEBGL)),
            QY = String(bY.getParameter(vY.UNMASKED_RENDERER_WEBGL));
          return (0, lY.seedGpuVendor)(YY), (0, HY.J)(YY, QY), {
            vendor: YY,
            renderer: QY
          }
        }
        bY && (0, HY.J)(String(bY.getParameter(bY.VENDOR)), String(bY.getParameter(bY.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);