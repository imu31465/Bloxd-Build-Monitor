export const id = 223;
export const ids = [223];
export const modules = {
  35421: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => tX,
      f: () => MR,
      j: () => VR,
      l: () => FR,
      n: () => NR,
      p: () => bR,
      s: () => QR,
      w: () => uR,
      y: () => UR,
      C: () => TR
    });
    var fX = CX(289),
      aX = CX(23),
      nX = CX(104),
      AX = CX(1803),
      oX = CX(5102),
      iX = CX(4025),
      LX = CX(4027),
      cX = CX(34);
    const {
      windows: dX,
      target: hX,
      stepDown: PX,
      stepUp: GX,
      noGain: NX,
      probe: eX
    } = LX.d, bX = 1e3 / 60 * 1.08, QX = 1e3 / 55, TX = 1e3 / 45, uX = 1e3 / 30 * .92, jX = 1e3 / 30 * 1.08;
    class SX {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(XX, RX) {
        const CX = XX - this.lastMs;
        this.lastMs = XX;
        const fX = function(XX) {
          if (XX <= 0 || XX > 100) return -1;
          if (XX <= bX) return 0;
          if (XX >= QX && XX <= TX) return 1;
          return XX >= uX && XX <= jX ? 2 : -1
        }(CX);
        0 === fX && 2 === this.runBand && RX && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), fX !== this.runBand && (this.runBand = fX, this.runLength = 0), fX < 0 || ++this.runLength < 3 || (0 === fX ? this.votes60++ : 1 === fX ? (this.votesMid++, this.sumMidMs += CX) : (this.votes30++, RX && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function zX(XX, RX, CX) {
      const {
        fast: fX,
        masked: aX,
        longFrame: nX,
        paced: AX
      } = XX;
      return !nX && (fX && !AX || RX) ? aX && !CX ? "hold" : "rise" : aX ? XX.dropping ? "break" : "hold" : (nX ? fX || RX : fX && !CX) ? "hold" : "break"
    }
    const WX = dX.windowMs,
      ZX = dX.settleMs,
      JX = dX.graceMs,
      pX = dX.minIntervals,
      BX = 1e3 * pX / WX,
      VX = Math.floor(1e4 / WX),
      MX = NX.backoffMs,
      UX = NX.maxMs;
    class FX {
      constructor(XX, RX) {
        let {
          lowest: CX,
          startStep: fX = 0,
          noGain: aX = null,
          upWait: nX = null,
          probeShare: AX = 0
        } = RX;
        this.hooks = XX, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(eX.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new SX, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = hX.maxFps, this.lowest = CX, this.probeShare = AX, this.step = Math.min(fX, CX), this.noGain = aX, this.climbing = this.step > 0;
        const oX = CX + 1;
        this.downUntilMs = new Array(oX).fill(0), this.downBackoffMs = new Array(oX).fill(0), this.noGainFps = new Array(oX).fill(0), this.noGainFps[0] = null === aX ? 0 : aX.fps, this.keptFps = new Array(oX).fill(0), this.lenientUpFps = new Array(oX).fill(0), this.lenientUpAtMs = new Array(oX).fill(0), this.upFailures = new Array(oX).fill(0), this.upUntilMs = new Array(oX).fill(0), this.probeFailures = new Array(oX).fill(0), this.probeUntilMs = new Array(oX).fill(0), null !== nX && nX.step >= 0 && nX.step < oX && (this.upUntilMs[nX.step] = nX.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(XX, CX && !fX), !CX) return void this.leave(XX);
        const aX = XX - this.lastFrameMs,
          nX = this.resizeStall(XX);
        if (aX > 2e3 && !nX && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = XX, this.quietUntilMs = Math.max(this.quietUntilMs, XX + JX), this.graceUntilMs = XX + JX, this.windowStartMs = -1, void(this.slowStartMs = -1);
        aX > 500 && (this.hitch(XX), nX && (this.slowStartMs = -1)), this.lastFrameMs = XX, XX >= this.quietUntilMs && this.countWindow(XX, RX, fX) || RX && XX >= this.graceUntilMs && this.countSlow(XX, fX)
      }
      countWindow(XX, RX, CX) {
        if (this.windowStartMs < 0) return !!RX && (this.windowStartMs = XX, this.lastDrawnMs = XX, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = CX, !1);
        if (this.windowMasked ||= CX, !RX) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, XX - this.lastDrawnMs), this.lastDrawnMs = XX;
        const fX = XX - this.windowStartMs;
        if (fX < WX) return !1;
        const aX = this.windowIntervals,
          nX = 1e3 * aX / fX,
          AX = this.windowHeld,
          oX = this.windowMaxIntervalMs,
          iX = this.windowMasked;
        if (this.windowStartMs = -1, aX < pX) return !1;
        this.slowStartMs = -1;
        const LX = this.targetFps();
        return this.decide(nX, 1, {
          fast: nX >= LX * hX.cleanShare,
          dropping: nX < LX * hX.dropShare,
          masked: iX,
          longFrame: oX > hX.cleanMaxIntervalMs,
          paced: AX > hX.maxHeldFrames && nX < .999 * LX
        }, XX), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(hX.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(XX, RX) {
        if (this.slowStartMs < 0) return this.slowStartMs = XX, this.slowIntervals = 0, void(this.slowMasked = RX);
        this.slowMasked ||= RX, this.slowIntervals++;
        const CX = XX - this.slowStartMs;
        if (CX < 1e4) return;
        const fX = 1e3 * this.slowIntervals / CX,
          aX = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(XX, RX), fX < BX && (this.windowStartMs = -1, this.decide(fX, VX, {
          fast: !1,
          dropping: !0,
          masked: aX,
          longFrame: !1,
          paced: !1
        }, XX))
      }
      resizeStall(XX) {
        return this.lastFrameMs - this.resizedMs <= ZX && XX - this.lastFrameMs <= 15e3
      }
      paused(XX) {
        this.refresh.frame(XX, !1), XX - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, XX + JX), this.graceUntilMs = XX + JX), this.lastFrameMs = XX, this.slowStartMs = -1, this.hitch(XX)
      }
      resized(XX) {
        this.resizedMs = XX, this.hitch(XX)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(XX) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(XX))
      }
      hitch(XX) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, XX + ZX)
      }
      left(XX) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const RX = this.phase;
        "watch" !== RX.kind && (this.phase = {
          kind: "watch"
        }, "down" === RX.kind && (this.downUntilMs[RX.from] = XX + MX, this.noGainFps[RX.from] = 0, 0 === RX.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, XX + MX)
        })), this.setStep(RX.from, 0, XX, "left"), "up" === RX.kind && (this.climbed = RX.fromClimbed))
      }
      decide(XX, RX, CX, fX) {
        const {
          dropping: aX,
          masked: nX
        } = CX;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: fX,
          step: this.step,
          fps: Math.round(10 * XX) / 10,
          windows: RX,
          masked: nX,
          dropping: aX
        });
        const AX = this.phase;
        switch (AX.kind) {
          case "watch": {
            nX || 1 !== RX || (this.baseFps[this.baseNext] = XX, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const AX = !aX && this.keptAfterDip(this.step) && XX >= this.keptFps[this.step] * GX.recoverGain;
            return void this.watch(XX, RX, zX(CX, AX, !1), aX, nX, fX)
          }
          case "down": {
            if (AX.judged += RX, AX.fpsSum += XX * RX, AX.minFps = Math.min(AX.minFps, XX), nX || (AX.clean += RX, AX.cleanFpsSum += XX * RX, AX.cleanMinFps = Math.min(AX.cleanMinFps, XX)), AX.judged < PX.judgeWindows) return;
            const CX = AX.clean > 0 ? AX.cleanFpsSum / AX.clean : AX.fpsSum / AX.judged;
            if (CX >= AX.fromFps * PX.keepGain) {
              const XX = AX.clean > 0 ? AX.cleanMinFps : AX.minFps;
              this.keepDown(AX.from, AX.fromFps, CX, Math.min(XX, AX.fromFps * PX.keepGain), fX)
            } else this.noGainFrom(AX, CX, fX);
            return
          }
          case "up": {
            const RX = this.keptAfterDip(AX.from),
              oX = zX(CX, RX && !aX, !0);
            if ("hold" === oX && (AX.maskedHolds += nX ? 1 : 0, ++AX.holds <= GX.trialHoldWindows)) return;
            if ("rise" !== oX) return nX || "hold" === oX && AX.maskedHolds > 0 ? this.spoilTrial(AX, XX, fX) : this.failTrialOf(AX, XX, fX), void(this.climbed = AX.fromClimbed);
            if (AX.fpsSum += XX, nX || (AX.cleanJudged++, AX.cleanFpsSum += XX), ++AX.judged >= GX.trialWindows) {
              const CX = AX.cleanJudged > 0,
                aX = CX ? AX.cleanFpsSum / AX.cleanJudged : AX.fpsSum / AX.judged;
              if (RX && !this.probeBarMet(aX, AX.baseFps)) return CX ? this.failTrialOf(AX, XX, fX) : this.spoilTrial(AX, XX, fX), void(this.climbed = AX.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: AX.from,
                heldWindows: 0,
                below: AX.fromClimbed
              }, this.lenientUpFps[this.step] = RX ? AX.fpsSum / AX.judged : 0, this.lenientUpAtMs[this.step] = fX, this.record(fX, XX, "up_kept")
            }
            return
          }
        }
      }
      watch(XX, RX, CX, fX, aX, nX) {
        const AX = this.climbed;
        null !== AX && !fX && !aX && ++AX.heldWindows >= GX.heldWindows && (this.climbed = null, this.record(nX, XX, "ii"), this.hooks.ii(this.step)), fX ? (this.dropRun += RX, this.dropRunFpsSum += XX * RX, this.dropRunMasked ||= aX, aX || (this.dropRunClean += RX, this.dropRunCleanFpsSum += XX * RX)) : this.resetDropRun(), "hold" !== CX && (this.cleanRun = "rise" === CX ? this.cleanRun + 1 : 0), fX ? this.probeQuiet = 0 : aX || this.probeQuiet++;
        const oX = null !== this.climbed ? GX : PX;
        if (this.dropRun >= (this.dropRunMasked ? oX.maskedWindows : oX.dropWindows)) {
          const RX = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            CX = this.dropRunClean >= PX.dropWindows && RX < this.noGainFps[this.step] * NX.heavierShare;
          this.resetDropRun();
          const fX = this.climbed;
          return void(null !== fX ? (this.failUp(this.step, fX.from, XX, nX), this.climbed = fX.below) : this.step < this.lowest && (CX || this.waitOver(nX)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: RX,
            early: !this.waitOver(nX),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, RX, nX, "down")))
        }
        const iX = this.step - 1;
        iX < 0 || nX < this.upUntilMs[iX] || (this.cleanRun >= (this.climbing ? GX.climbWindows : GX.cleanWindows) ? this.tryUp(XX, nX, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= eX.windows && this.baseCount > 0 && nX >= this.probeUntilMs[iX] && this.tryUp(XX, nX, "probe"))
      }
      tryUp(XX, RX, CX) {
        const fX = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: fX,
          probe: "probe" === CX,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, XX, RX, CX)
      }
      probeBarMet(XX, RX) {
        return 0 === this.probeShare || 0 === RX || XX >= Math.min(RX, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const XX = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((XX, RX) => XX - RX)),
          RX = XX.length >> 1;
        return 0 === XX.length ? 0 : XX.length % 2 === 1 ? XX[RX] : (XX[RX - 1] + XX[RX]) / 2
      }
      waitOver(XX) {
        return !(0 === this.step && null !== this.noGain && XX < this.noGain.untilMs) && XX >= this.downUntilMs[this.step]
      }
      keptAfterDip(XX) {
        return this.keptFps[XX] > 0
      }
      keepDown(XX, RX, CX, fX, aX) {
        this.watchAt(this.step), this.keptFps[this.step] = fX;
        const nX = this.lenientUpFps[XX];
        nX > 0 && aX - this.lenientUpAtMs[XX] < GX.lenientFailMs && RX * GX.recoverGain >= nX && this.failTrial(XX, aX), this.downBackoffMs[XX] = 0, this.noGainFps[XX] = 0, this.record(aX, CX, "down_kept"), 0 === XX && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Td(this.step)
      }
      noGainFrom(XX, RX, CX) {
        var fX, aX;
        let {
          from: nX,
          fromFps: AX,
          early: oX
        } = XX;
        const iX = 0 === nX ? null !== (fX = null === (aX = this.noGain) || void 0 === aX ? void 0 : aX.backoffMs) && void 0 !== fX ? fX : 0 : this.downBackoffMs[nX],
          LX = 0 === iX ? MX : oX ? iX : Math.min(2 * iX, UX),
          cX = Math.max(AX, RX);
        this.downBackoffMs[nX] = LX, this.downUntilMs[nX] = CX + LX, this.noGainFps[nX] = cX, 0 === nX && (this.noGain = {
          untilMs: CX + LX,
          backoffMs: LX,
          fps: cX
        }, this.hooks.noGain(this.noGain)), this.watchAt(nX), this.setStep(nX, RX, CX, "no_gain")
      }
      spoilTrial(XX, RX, CX) {
        XX.probe && (this.probeUntilMs[this.step] = CX + GX.failWaitsMs[0]), this.watchAt(XX.from), this.setStep(XX.from, RX, CX, "spoiled")
      }
      failTrialOf(XX, RX, CX) {
        if (!XX.probe) return void this.failUp(this.step, XX.from, RX, CX);
        const fX = GX.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = CX + fX[Math.min(++this.probeFailures[this.step], fX.length) - 1], this.watchAt(XX.from), this.setStep(XX.from, RX, CX, "up_failed")
      }
      failUp(XX, RX, CX, fX) {
        this.failTrial(XX, fX), this.watchAt(RX), this.setStep(RX, CX, fX, "up_failed")
      }
      failTrial(XX, RX) {
        this.climbing = !1, this.lenientUpFps[XX] = 0;
        const CX = GX.failWaitsMs;
        this.upUntilMs[XX] = RX + CX[Math.min(++this.upFailures[XX], CX.length) - 1], this.hooks.upFailed(XX)
      }
      watchAt(XX) {
        this.phase = {
          kind: "watch"
        }, this.climbed = XX === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(XX, RX, CX, fX) {
        const aX = XX !== this.step;
        aX && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = XX, this.record(CX, RX, fX), aX && (this.slowStartMs = -1, this.resized(CX), this.hooks.changed(XX))
      }
      record(XX, RX, CX) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: XX,
          step: this.step,
          fps: Math.round(10 * RX) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: CX
        })
      }
    }
    var xX = CX(35429),
      yX = CX(4030),
      kX = CX(4381),
      mX = CX(35438);
    const vX = "autoGraphics",
      KX = "autoGraphicsProbe",
      qX = 6048e5,
      lX = "startScale";

    function YX() {
      return (0, iX.P)(aX.d.get("clientEscMenuOptions").pixelScale) * (0, iX.K)()
    }

    function DX() {
      return (0, iX.t)(YX())
    }
    let IX = null;

    function wX() {
      if (null === IX) {
        const XX = new URLSearchParams(window.location.search).get("stepProbe"),
          RX = Number(null !== XX && void 0 !== XX ? XX : ""),
          {
            keepShare: CX,
            weakKeepShare: fX
          } = LX.d.probe;
        IX = 1 === RX ? (0, yX.e)() ? fX : CX : RX > .5 && RX < 1 ? RX : 0, null !== XX && 0 !== RX && 0 === IX && console.warn(`?stepProbe=${XX} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return IX
    }

    function HX() {
      return wX() > 0 ? KX : vX
    }

    function sX() {
      const XX = cX.k.getItem(HX());
      return "object" !== typeof XX || null === XX || "string" !== typeof XX.gpu ? null : XX
    }

    function OX(XX) {
      return {
        untilEpochMs: Date.now() + (XX.untilMs - performance.now()),
        backoffMs: XX.backoffMs,
        fps: XX.fps
      }
    }

    function gX(XX) {
      return void 0 === XX || "number" !== typeof XX.fps ? null : {
        untilMs: performance.now() + (XX.untilEpochMs - Date.now()),
        backoffMs: XX.backoffMs,
        fps: XX.fps
      }
    }
    let EX = null;

    function tX() {
      if (null === EX) {
        const XX = new URLSearchParams(window.location.search).get("msaa");
        EX = aX.d.get("clientEscMenuOptions").antiAliasing && ("0" === XX || "1" !== XX && !(0, oX.b)("antiAliasing") && (0, yX.e)())
      }
      return EX
    }

    function rX(XX) {
      const RX = "number" === typeof XX ? Date.now() - XX : -1;
      return RX >= 0 && RX < qX
    }
    let XR = null;

    function RR() {
      return XR ??= (0, nX.getDeviceDefaultPixelScale)(), CR(XR)
    }

    function CR(XX) {
      const RX = aX.d.get("clientEscMenuOptions");
      return RX.pixelSmoothing && !(0, oX.b)("pixelScale") && RX.pixelScale === XX
    }
    let fR = null,
      aR = 0;

    function nR() {
      if (null === fR || aR !== YX()) {
        var XX;
        aR = YX();
        const RX = Number(null !== (XX = new URLSearchParams(window.location.search).get(lX)) && void 0 !== XX ? XX : ""),
          CX = DX();
        if (RX > 0 && RX <= 1) fR = (0, iX.E)(CX, CX[0] / RX);
        else {
          const XX = sX(),
            RX = AR(CX, YX()),
            fX = !(0, yX.h)() && rX(null === XX || void 0 === XX ? void 0 : XX.heldAt) && (null === XX || void 0 === XX ? void 0 : XX.heldTarget) === YX() ? null === XX || void 0 === XX ? void 0 : XX.heldN : void 0;
          fR = "number" === typeof fX ? Math.min(RX, (0, iX.E)(CX, fX)) : RX
        }
      }
      return fR
    }

    function AR(XX, RX) {
      return (0, iX.E)(XX, (0, iX.I)(RX))
    }

    function oR(XX, RX, CX) {
      const fX = XX.length - 1;
      return !(0, nX.isMobile)() || wX() > 0 && (0, yX.e)() ? fX : Math.min(fX, Math.max(CX, AR(XX, RX) + LX.d.pixels.mobileRungsBelowStart))
    }

    function iR(XX, RX) {
      var CX;
      const fX = RX.indexOf(null !== (CX = XX.failedUpN) && void 0 !== CX ? CX : -1);
      return fX >= 0 && rX(XX.failedUpAt) ? {
        step: fX,
        untilMs: performance.now() + LX.d.stepUp.failWaitsMs[0]
      } : null
    }
    let LR = null,
      cR = !1,
      dR = "";
    const hR = new Set;

    function PR() {
      for (const XX of hR) XX()
    }

    function GR() {
      return cR ? null : (zR(), null === LR ? (null !== XR || null !== (0, nX.peekGpuVendor)() ? RR() : CR(1)) ? nR() : null : RR() ? LR.currentStep() : null)
    }

    function NR() {
      const XX = GR();
      if (null === XX) return null;
      const RX = DX(),
        CX = RX[Math.min(XX, RX.length - 1)];
      return CX === eR() ? null : CX
    }

    function eR() {
      return (0, iX.y)(aX.d.get("clientEscMenuOptions").pixelScale, (0, iX.K)())
    }

    function bR() {
      return null !== LR && null !== NR()
    }

    function QR() {
      if (null === LR) return !1;
      const XX = NR();
      return null !== XX && XX > eR()
    }

    function TR(XX) {
      return hR.add(XX), () => {
        hR.delete(XX)
      }
    }

    function uR(XX, RX, CX) {
      var aX;
      if (null !== LR || cR || (0, yX.h)()) return;
      const nX = (0, xX.e)(XX, RX, CX);
      null !== nX && ((0, yX.k)(nX.vendor), "" !== nX.renderer && (0, fX.j)(nX.vendor, nX.renderer)), dR = `${XX}:${(null===nX||void 0===nX?void 0:nX.renderer)||(null===nX||void 0===nX?void 0:nX.vendor)||""}`, (null === (aX = sX()) || void 0 === aX ? void 0 : aX.gpu) !== dR && (cX.k.setItem(HX(), {
        gpu: dR
      }), fR = null), SR(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var XX;
          null === (XX = LR) || void 0 === XX || XX.hidden()
        } catch (RX) {
          UR(), console.error("The quality steps stopped", RX)
        }
      }))
    }
    let jR = 0;

    function SR() {
      var XX;
      const RX = null !== (XX = sX()) && void 0 !== XX ? XX : {
          gpu: dR
        },
        CX = DX();
      jR = YX();
      const fX = nR();
      LR = new FX({
          changed: PR,
          Td: () => {
            WR({
              heldN: void 0
            })
          },
          ii: XX => {
            var RX;
            const CX = DX()[XX],
              fX = {
                heldN: CX,
                heldAt: Date.now(),
                heldTarget: YX()
              };
            (null === (RX = sX()) || void 0 === RX ? void 0 : RX.failedUpN) === CX && (fX.failedUpN = void 0), WR(fX)
          },
          upFailed: XX => {
            WR({
              failedUpN: DX()[XX],
              failedUpAt: Date.now()
            })
          },
          noGain: XX => {
            WR({
              noGain: null === XX ? void 0 : OX(XX)
            })
          }
        }, {
          lowest: oR(CX, jR, fX),
          startStep: fX,
          noGain: gX(RX.noGain),
          upWait: iR(RX, CX),
          probeShare: wX()
        }),
        function(XX) {
          const RX = {
            get step() {
              return XX.currentStep()
            },
            get n() {
              var XX;
              return null !== (XX = NR()) && void 0 !== XX ? XX : eR()
            },
            get scale() {
              var XX;
              return DX()[0] / (null !== (XX = NR()) && void 0 !== XX ? XX : eR())
            },
            get msaaOff() {
              return tX()
            },
            get probeShare() {
              return wX()
            },
            log: XX.log,
            windows: XX.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: RX,
            configurable: !0
          })
        }(LR), PR()
    }

    function zR() {
      null !== LR && YX() !== jR && (fR = null, SR())
    }

    function WR(XX) {
      cX.k.setItem(HX(), {
        ...sX(),
        ...XX,
        gpu: dR
      })
    }
    let ZR = 0,
      JR = 0,
      pR = 0,
      BR = !1;

    function VR() {
      ZR++
    }

    function MR(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      zR(), null !== LR && (XX - pR >= 1e3 && (BR = ZR - JR > LX.d.sceneChange.meshesPerSecond, JR = ZR, pR = XX), mX.d.isHeld() || kX.e.isHeld() ? LR.paused(XX) : LR.frame(XX, RX, CX && !document.hidden && RR(), BR || fX > 0 || (0, AX.p)()))
    }

    function UR() {
      if (!cR) {
        cR = !0, null !== LR && (LR = null, WR({
          noGain: void 0
        }));
        try {
          PR()
        } catch (XX) {
          console.error("The quality steps' resize to the player's n failed", XX)
        }
      }
    }

    function FR() {
      var XX;
      null === (XX = LR) || void 0 === XX || XX.resized(performance.now())
    }
  },
  35429: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(104),
      aX = CX(139);

    function nX(XX, RX, CX) {
      if ("webgpu" === XX) return CX ? ((0, fX.seedGpuVendor)(CX), {
        vendor: CX,
        renderer: ""
      }) : null;
      try {
        const CX = "webgl" === XX ? RX.getContext("webgl2") : RX.getContext("webgl");
        "webgl" === XX && CX && (0, aX.G)(CX);
        const nX = null === CX || void 0 === CX ? void 0 : CX.getExtension("WEBGL_debug_renderer_info");
        if (CX && nX) {
          const XX = String(CX.getParameter(nX.UNMASKED_VENDOR_WEBGL)),
            RX = String(CX.getParameter(nX.UNMASKED_RENDERER_WEBGL));
          return (0, fX.seedGpuVendor)(XX), (0, aX.N)(XX, RX), {
            vendor: XX,
            renderer: RX
          }
        }
        CX && (0, aX.N)(String(CX.getParameter(CX.VENDOR)), String(CX.getParameter(CX.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);