export const id = 223;
export const ids = [223];
export const modules = {
  35402: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => TJ,
      g: () => QZ,
      j: () => zZ,
      l: () => GZ,
      n: () => tZ,
      o: () => pZ,
      q: () => qZ,
      t: () => IZ,
      x: () => VZ,
      B: () => jZ
    });
    var eJ = cJ(280),
      sJ = cJ(16),
      nJ = cJ(80),
      WJ = cJ(1748),
      PJ = cJ(5213),
      xJ = cJ(4084),
      FJ = cJ(4093),
      iJ = cJ(31);
    const {
      windows: hJ,
      target: SJ,
      stepDown: RJ,
      stepUp: CJ,
      noGain: tJ,
      probe: gJ
    } = FJ.b, pJ = 1e3 / 60 * 1.08, qJ = 1e3 / 55, jJ = 1e3 / 45, IJ = 1e3 / 30 * .92, wJ = 1e3 / 30 * 1.08;
    class LJ {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(JJ, ZJ) {
        const cJ = JJ - this.lastMs;
        this.lastMs = JJ;
        const eJ = function(JJ) {
          if (JJ <= 0 || JJ > 100) return -1;
          if (JJ <= pJ) return 0;
          if (JJ >= qJ && JJ <= jJ) return 1;
          return JJ >= IJ && JJ <= wJ ? 2 : -1
        }(cJ);
        0 === eJ && 2 === this.runBand && ZJ && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), eJ !== this.runBand && (this.runBand = eJ, this.runLength = 0), eJ < 0 || ++this.runLength < 3 || (0 === eJ ? this.votes60++ : 1 === eJ ? (this.votesMid++, this.sumMidMs += cJ) : (this.votes30++, ZJ && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function AJ(JJ, ZJ, cJ) {
      const {
        fast: eJ,
        masked: sJ,
        longFrame: nJ,
        paced: WJ
      } = JJ;
      return !nJ && (eJ && !WJ || ZJ) ? sJ && !cJ ? "hold" : "rise" : sJ ? JJ.dropping ? "break" : "hold" : (nJ ? eJ || ZJ : eJ && !cJ) ? "hold" : "break"
    }
    const bJ = hJ.windowMs,
      EJ = hJ.settleMs,
      HJ = hJ.graceMs,
      aJ = hJ.minIntervals,
      vJ = 1e3 * aJ / bJ,
      zJ = Math.floor(1e4 / bJ),
      QJ = tJ.backoffMs,
      VJ = tJ.maxMs;
    class GJ {
      constructor(JJ, ZJ) {
        let {
          lowest: cJ,
          startStep: eJ = 0,
          noGain: sJ = null,
          upWait: nJ = null,
          probeShare: WJ = 0
        } = ZJ;
        this.hooks = JJ, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(gJ.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new LJ, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = SJ.maxFps, this.lowest = cJ, this.probeShare = WJ, this.step = Math.min(eJ, cJ), this.noGain = sJ, this.climbing = this.step > 0;
        const PJ = cJ + 1;
        this.downUntilMs = new Array(PJ).fill(0), this.downBackoffMs = new Array(PJ).fill(0), this.noGainFps = new Array(PJ).fill(0), this.noGainFps[0] = null === sJ ? 0 : sJ.fps, this.keptFps = new Array(PJ).fill(0), this.lenientUpFps = new Array(PJ).fill(0), this.lenientUpAtMs = new Array(PJ).fill(0), this.upFailures = new Array(PJ).fill(0), this.upUntilMs = new Array(PJ).fill(0), this.probeFailures = new Array(PJ).fill(0), this.probeUntilMs = new Array(PJ).fill(0), null !== nJ && nJ.step >= 0 && nJ.step < PJ && (this.upUntilMs[nJ.step] = nJ.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(JJ, cJ && !eJ), !cJ) return void this.leave(JJ);
        const sJ = JJ - this.lastFrameMs,
          nJ = this.resizeStall(JJ);
        if (sJ > 2e3 && !nJ && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = JJ, this.quietUntilMs = Math.max(this.quietUntilMs, JJ + HJ), this.graceUntilMs = JJ + HJ, this.windowStartMs = -1, void(this.slowStartMs = -1);
        sJ > 500 && (this.hitch(JJ), nJ && (this.slowStartMs = -1)), this.lastFrameMs = JJ, JJ >= this.quietUntilMs && this.countWindow(JJ, ZJ, eJ) || ZJ && JJ >= this.graceUntilMs && this.countSlow(JJ, eJ)
      }
      countWindow(JJ, ZJ, cJ) {
        if (this.windowStartMs < 0) return !!ZJ && (this.windowStartMs = JJ, this.lastDrawnMs = JJ, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = cJ, !1);
        if (this.windowMasked ||= cJ, !ZJ) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, JJ - this.lastDrawnMs), this.lastDrawnMs = JJ;
        const eJ = JJ - this.windowStartMs;
        if (eJ < bJ) return !1;
        const sJ = this.windowIntervals,
          nJ = 1e3 * sJ / eJ,
          WJ = this.windowHeld,
          PJ = this.windowMaxIntervalMs,
          xJ = this.windowMasked;
        if (this.windowStartMs = -1, sJ < aJ) return !1;
        this.slowStartMs = -1;
        const FJ = this.targetFps();
        return this.decide(nJ, 1, {
          fast: nJ >= FJ * SJ.cleanShare,
          dropping: nJ < FJ * SJ.dropShare,
          masked: xJ,
          longFrame: PJ > SJ.cleanMaxIntervalMs,
          paced: WJ > SJ.maxHeldFrames && nJ < .999 * FJ
        }, JJ), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(SJ.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(JJ, ZJ) {
        if (this.slowStartMs < 0) return this.slowStartMs = JJ, this.slowIntervals = 0, void(this.slowMasked = ZJ);
        this.slowMasked ||= ZJ, this.slowIntervals++;
        const cJ = JJ - this.slowStartMs;
        if (cJ < 1e4) return;
        const eJ = 1e3 * this.slowIntervals / cJ,
          sJ = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(JJ, ZJ), eJ < vJ && (this.windowStartMs = -1, this.decide(eJ, zJ, {
          fast: !1,
          dropping: !0,
          masked: sJ,
          longFrame: !1,
          paced: !1
        }, JJ))
      }
      resizeStall(JJ) {
        return this.lastFrameMs - this.resizedMs <= EJ && JJ - this.lastFrameMs <= 15e3
      }
      paused(JJ) {
        this.refresh.frame(JJ, !1), JJ - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, JJ + HJ), this.graceUntilMs = JJ + HJ), this.lastFrameMs = JJ, this.slowStartMs = -1, this.hitch(JJ)
      }
      resized(JJ) {
        this.resizedMs = JJ, this.hitch(JJ)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(JJ) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(JJ))
      }
      hitch(JJ) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, JJ + EJ)
      }
      left(JJ) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const ZJ = this.phase;
        "watch" !== ZJ.kind && (this.phase = {
          kind: "watch"
        }, "down" === ZJ.kind && (this.downUntilMs[ZJ.from] = JJ + QJ, this.noGainFps[ZJ.from] = 0, 0 === ZJ.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, JJ + QJ)
        })), this.setStep(ZJ.from, 0, JJ, "left"), "up" === ZJ.kind && (this.climbed = ZJ.fromClimbed))
      }
      decide(JJ, ZJ, cJ, eJ) {
        const {
          dropping: sJ,
          masked: nJ
        } = cJ;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: eJ,
          step: this.step,
          fps: Math.round(10 * JJ) / 10,
          windows: ZJ,
          masked: nJ,
          dropping: sJ
        });
        const WJ = this.phase;
        switch (WJ.kind) {
          case "watch": {
            nJ || 1 !== ZJ || (this.baseFps[this.baseNext] = JJ, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const WJ = !sJ && this.keptAfterDip(this.step) && JJ >= this.keptFps[this.step] * CJ.recoverGain;
            return void this.watch(JJ, ZJ, AJ(cJ, WJ, !1), sJ, nJ, eJ)
          }
          case "down": {
            if (WJ.judged += ZJ, WJ.fpsSum += JJ * ZJ, WJ.minFps = Math.min(WJ.minFps, JJ), nJ || (WJ.clean += ZJ, WJ.cleanFpsSum += JJ * ZJ, WJ.cleanMinFps = Math.min(WJ.cleanMinFps, JJ)), WJ.judged < RJ.judgeWindows) return;
            const cJ = WJ.clean > 0 ? WJ.cleanFpsSum / WJ.clean : WJ.fpsSum / WJ.judged;
            if (cJ >= WJ.fromFps * RJ.keepGain) {
              const JJ = WJ.clean > 0 ? WJ.cleanMinFps : WJ.minFps;
              this.keepDown(WJ.from, WJ.fromFps, cJ, Math.min(JJ, WJ.fromFps * RJ.keepGain), eJ)
            } else this.noGainFrom(WJ, cJ, eJ);
            return
          }
          case "up": {
            const ZJ = this.keptAfterDip(WJ.from),
              PJ = AJ(cJ, ZJ && !sJ, !0);
            if ("hold" === PJ && (WJ.maskedHolds += nJ ? 1 : 0, ++WJ.holds <= CJ.trialHoldWindows)) return;
            if ("rise" !== PJ) return nJ || "hold" === PJ && WJ.maskedHolds > 0 ? this.spoilTrial(WJ, JJ, eJ) : this.failTrialOf(WJ, JJ, eJ), void(this.climbed = WJ.fromClimbed);
            if (WJ.fpsSum += JJ, nJ || (WJ.cleanJudged++, WJ.cleanFpsSum += JJ), ++WJ.judged >= CJ.trialWindows) {
              const cJ = WJ.cleanJudged > 0,
                sJ = cJ ? WJ.cleanFpsSum / WJ.cleanJudged : WJ.fpsSum / WJ.judged;
              if (ZJ && !this.probeBarMet(sJ, WJ.baseFps)) return cJ ? this.failTrialOf(WJ, JJ, eJ) : this.spoilTrial(WJ, JJ, eJ), void(this.climbed = WJ.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: WJ.from,
                heldWindows: 0,
                below: WJ.fromClimbed
              }, this.lenientUpFps[this.step] = ZJ ? WJ.fpsSum / WJ.judged : 0, this.lenientUpAtMs[this.step] = eJ, this.record(eJ, JJ, "up_kept")
            }
            return
          }
        }
      }
      watch(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = this.climbed;
        null !== WJ && !eJ && !sJ && ++WJ.heldWindows >= CJ.heldWindows && (this.climbed = null, this.record(nJ, JJ, "xx"), this.hooks.xx(this.step)), eJ ? (this.dropRun += ZJ, this.dropRunFpsSum += JJ * ZJ, this.dropRunMasked ||= sJ, sJ || (this.dropRunClean += ZJ, this.dropRunCleanFpsSum += JJ * ZJ)) : this.resetDropRun(), "hold" !== cJ && (this.cleanRun = "rise" === cJ ? this.cleanRun + 1 : 0), eJ ? this.probeQuiet = 0 : sJ || this.probeQuiet++;
        const PJ = null !== this.climbed ? CJ : RJ;
        if (this.dropRun >= (this.dropRunMasked ? PJ.maskedWindows : PJ.dropWindows)) {
          const ZJ = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            cJ = this.dropRunClean >= RJ.dropWindows && ZJ < this.noGainFps[this.step] * tJ.heavierShare;
          this.resetDropRun();
          const eJ = this.climbed;
          return void(null !== eJ ? (this.failUp(this.step, eJ.from, JJ, nJ), this.climbed = eJ.below) : this.step < this.lowest && (cJ || this.waitOver(nJ)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: ZJ,
            early: !this.waitOver(nJ),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, ZJ, nJ, "down")))
        }
        const xJ = this.step - 1;
        xJ < 0 || nJ < this.upUntilMs[xJ] || (this.cleanRun >= (this.climbing ? CJ.climbWindows : CJ.cleanWindows) ? this.tryUp(JJ, nJ, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= gJ.windows && this.baseCount > 0 && nJ >= this.probeUntilMs[xJ] && this.tryUp(JJ, nJ, "probe"))
      }
      tryUp(JJ, ZJ, cJ) {
        const eJ = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: eJ,
          probe: "probe" === cJ,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, JJ, ZJ, cJ)
      }
      probeBarMet(JJ, ZJ) {
        return 0 === this.probeShare || 0 === ZJ || JJ >= Math.min(ZJ, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const JJ = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((JJ, ZJ) => JJ - ZJ)),
          ZJ = JJ.length >> 1;
        return 0 === JJ.length ? 0 : JJ.length % 2 === 1 ? JJ[ZJ] : (JJ[ZJ - 1] + JJ[ZJ]) / 2
      }
      waitOver(JJ) {
        return !(0 === this.step && null !== this.noGain && JJ < this.noGain.untilMs) && JJ >= this.downUntilMs[this.step]
      }
      keptAfterDip(JJ) {
        return this.keptFps[JJ] > 0
      }
      keepDown(JJ, ZJ, cJ, eJ, sJ) {
        this.watchAt(this.step), this.keptFps[this.step] = eJ;
        const nJ = this.lenientUpFps[JJ];
        nJ > 0 && sJ - this.lenientUpAtMs[JJ] < CJ.lenientFailMs && ZJ * CJ.recoverGain >= nJ && this.failTrial(JJ, sJ), this.downBackoffMs[JJ] = 0, this.noGainFps[JJ] = 0, this.record(sJ, cJ, "down_kept"), 0 === JJ && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Ih(this.step)
      }
      noGainFrom(JJ, ZJ, cJ) {
        var eJ, sJ;
        let {
          from: nJ,
          fromFps: WJ,
          early: PJ
        } = JJ;
        const xJ = 0 === nJ ? null !== (eJ = null === (sJ = this.noGain) || void 0 === sJ ? void 0 : sJ.backoffMs) && void 0 !== eJ ? eJ : 0 : this.downBackoffMs[nJ],
          FJ = 0 === xJ ? QJ : PJ ? xJ : Math.min(2 * xJ, VJ),
          iJ = Math.max(WJ, ZJ);
        this.downBackoffMs[nJ] = FJ, this.downUntilMs[nJ] = cJ + FJ, this.noGainFps[nJ] = iJ, 0 === nJ && (this.noGain = {
          untilMs: cJ + FJ,
          backoffMs: FJ,
          fps: iJ
        }, this.hooks.noGain(this.noGain)), this.watchAt(nJ), this.setStep(nJ, ZJ, cJ, "no_gain")
      }
      spoilTrial(JJ, ZJ, cJ) {
        JJ.probe && (this.probeUntilMs[this.step] = cJ + CJ.failWaitsMs[0]), this.watchAt(JJ.from), this.setStep(JJ.from, ZJ, cJ, "spoiled")
      }
      failTrialOf(JJ, ZJ, cJ) {
        if (!JJ.probe) return void this.failUp(this.step, JJ.from, ZJ, cJ);
        const eJ = CJ.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = cJ + eJ[Math.min(++this.probeFailures[this.step], eJ.length) - 1], this.watchAt(JJ.from), this.setStep(JJ.from, ZJ, cJ, "up_failed")
      }
      failUp(JJ, ZJ, cJ, eJ) {
        this.failTrial(JJ, eJ), this.watchAt(ZJ), this.setStep(ZJ, cJ, eJ, "up_failed")
      }
      failTrial(JJ, ZJ) {
        this.climbing = !1, this.lenientUpFps[JJ] = 0;
        const cJ = CJ.failWaitsMs;
        this.upUntilMs[JJ] = ZJ + cJ[Math.min(++this.upFailures[JJ], cJ.length) - 1], this.hooks.upFailed(JJ)
      }
      watchAt(JJ) {
        this.phase = {
          kind: "watch"
        }, this.climbed = JJ === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(JJ, ZJ, cJ, eJ) {
        const sJ = JJ !== this.step;
        sJ && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = JJ, this.record(cJ, ZJ, eJ), sJ && (this.slowStartMs = -1, this.resized(cJ), this.hooks.changed(JJ))
      }
      record(JJ, ZJ, cJ) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: JJ,
          step: this.step,
          fps: Math.round(10 * ZJ) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: cJ
        })
      }
    }
    var kJ = cJ(35404),
      dJ = cJ(4095),
      MJ = cJ(4453),
      YJ = cJ(35413);
    const uJ = "autoGraphics",
      OJ = "autoGraphicsProbe",
      KJ = 6048e5,
      lJ = "startScale";

    function NJ() {
      return (0, xJ.U)(sJ.d.get("clientEscMenuOptions").pixelScale) * (0, xJ.Q)()
    }

    function yJ() {
      return (0, xJ.y)(NJ())
    }
    let DJ = null;

    function BJ() {
      if (null === DJ) {
        const JJ = new URLSearchParams(window.location.search).get("stepProbe"),
          ZJ = Number(null !== JJ && void 0 !== JJ ? JJ : ""),
          {
            keepShare: cJ,
            weakKeepShare: eJ
          } = FJ.b.probe;
        DJ = 1 === ZJ ? (0, dJ.e)() ? eJ : cJ : ZJ > .5 && ZJ < 1 ? ZJ : 0, null !== JJ && 0 !== ZJ && 0 === DJ && console.warn(`?stepProbe=${JJ} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return DJ
    }

    function rJ() {
      return BJ() > 0 ? OJ : uJ
    }

    function mJ() {
      const JJ = iJ.k.getItem(rJ());
      return "object" !== typeof JJ || null === JJ || "string" !== typeof JJ.gpu ? null : JJ
    }

    function fJ(JJ) {
      return {
        untilEpochMs: Date.now() + (JJ.untilMs - performance.now()),
        backoffMs: JJ.backoffMs,
        fps: JJ.fps
      }
    }

    function XJ(JJ) {
      return void 0 === JJ || "number" !== typeof JJ.fps ? null : {
        untilMs: performance.now() + (JJ.untilEpochMs - Date.now()),
        backoffMs: JJ.backoffMs,
        fps: JJ.fps
      }
    }
    let UJ = null;

    function TJ() {
      if (null === UJ) {
        const JJ = new URLSearchParams(window.location.search).get("msaa");
        UJ = sJ.d.get("clientEscMenuOptions").antiAliasing && ("0" === JJ || "1" !== JJ && !(0, PJ.d)("antiAliasing") && (0, dJ.e)())
      }
      return UJ
    }

    function oJ(JJ) {
      const ZJ = "number" === typeof JJ ? Date.now() - JJ : -1;
      return ZJ >= 0 && ZJ < KJ
    }
    let JZ = null;

    function ZZ() {
      return JZ ??= (0, nJ.getDeviceDefaultPixelScale)(), cZ(JZ)
    }

    function cZ(JJ) {
      const ZJ = sJ.d.get("clientEscMenuOptions");
      return ZJ.pixelSmoothing && !(0, PJ.d)("pixelScale") && ZJ.pixelScale === JJ
    }
    let eZ = null,
      sZ = 0;

    function nZ() {
      if (null === eZ || sZ !== NJ()) {
        var JJ;
        sZ = NJ();
        const ZJ = Number(null !== (JJ = new URLSearchParams(window.location.search).get(lJ)) && void 0 !== JJ ? JJ : ""),
          cJ = yJ();
        if (ZJ > 0 && ZJ <= 1) eZ = (0, xJ.J)(cJ, cJ[0] / ZJ);
        else {
          const JJ = mJ(),
            ZJ = WZ(cJ, NJ()),
            eJ = !(0, dJ.j)() && oJ(null === JJ || void 0 === JJ ? void 0 : JJ.heldAt) && (null === JJ || void 0 === JJ ? void 0 : JJ.heldTarget) === NJ() ? null === JJ || void 0 === JJ ? void 0 : JJ.heldN : void 0;
          eZ = "number" === typeof eJ ? Math.min(ZJ, (0, xJ.J)(cJ, eJ)) : ZJ
        }
      }
      return eZ
    }

    function WZ(JJ, ZJ) {
      return (0, xJ.J)(JJ, (0, xJ.M)(ZJ))
    }

    function PZ(JJ, ZJ, cJ) {
      const eJ = JJ.length - 1;
      return !(0, nJ.isMobile)() || BJ() > 0 && (0, dJ.e)() ? eJ : Math.min(eJ, Math.max(cJ, WZ(JJ, ZJ) + FJ.b.pixels.mobileRungsBelowStart))
    }

    function xZ(JJ, ZJ) {
      var cJ;
      const eJ = ZJ.indexOf(null !== (cJ = JJ.failedUpN) && void 0 !== cJ ? cJ : -1);
      return eJ >= 0 && oJ(JJ.failedUpAt) ? {
        step: eJ,
        untilMs: performance.now() + FJ.b.stepUp.failWaitsMs[0]
      } : null
    }
    let FZ = null,
      iZ = !1,
      hZ = "";
    const SZ = new Set;

    function RZ() {
      for (const JJ of SZ) JJ()
    }

    function CZ() {
      return iZ ? null : (AZ(), null === FZ ? (null !== JZ || null !== (0, nJ.peekGpuVendor)() ? ZZ() : cZ(1)) ? nZ() : null : ZZ() ? FZ.currentStep() : null)
    }

    function tZ() {
      const JJ = CZ();
      if (null === JJ) return null;
      const ZJ = yJ(),
        cJ = ZJ[Math.min(JJ, ZJ.length - 1)];
      return cJ === gZ() ? null : cJ
    }

    function gZ() {
      return (0, xJ.E)(sJ.d.get("clientEscMenuOptions").pixelScale, (0, xJ.Q)())
    }

    function pZ() {
      return null !== FZ && null !== tZ()
    }

    function qZ() {
      if (null === FZ) return !1;
      const JJ = tZ();
      return null !== JJ && JJ > gZ()
    }

    function jZ(JJ) {
      return SZ.add(JJ), () => {
        SZ.delete(JJ)
      }
    }

    function IZ(JJ, ZJ, cJ) {
      var sJ;
      if (null !== FZ || iZ || (0, dJ.j)()) return;
      const nJ = (0, kJ.b)(JJ, ZJ, cJ);
      null !== nJ && ((0, dJ.l)(nJ.vendor), "" !== nJ.renderer && (0, eJ.r)(nJ.vendor, nJ.renderer)), hZ = `${JJ}:${(null===nJ||void 0===nJ?void 0:nJ.renderer)||(null===nJ||void 0===nJ?void 0:nJ.vendor)||""}`, (null === (sJ = mJ()) || void 0 === sJ ? void 0 : sJ.gpu) !== hZ && (iJ.k.setItem(rJ(), {
        gpu: hZ
      }), eZ = null), LZ(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var JJ;
          null === (JJ = FZ) || void 0 === JJ || JJ.hidden()
        } catch (ZJ) {
          VZ(), console.error("The quality steps stopped", ZJ)
        }
      }))
    }
    let wZ = 0;

    function LZ() {
      var JJ;
      const ZJ = null !== (JJ = mJ()) && void 0 !== JJ ? JJ : {
          gpu: hZ
        },
        cJ = yJ();
      wZ = NJ();
      const eJ = nZ();
      FZ = new GJ({
          changed: RZ,
          Ih: () => {
            bZ({
              heldN: void 0
            })
          },
          xx: JJ => {
            var ZJ;
            const cJ = yJ()[JJ],
              eJ = {
                heldN: cJ,
                heldAt: Date.now(),
                heldTarget: NJ()
              };
            (null === (ZJ = mJ()) || void 0 === ZJ ? void 0 : ZJ.failedUpN) === cJ && (eJ.failedUpN = void 0), bZ(eJ)
          },
          upFailed: JJ => {
            bZ({
              failedUpN: yJ()[JJ],
              failedUpAt: Date.now()
            })
          },
          noGain: JJ => {
            bZ({
              noGain: null === JJ ? void 0 : fJ(JJ)
            })
          }
        }, {
          lowest: PZ(cJ, wZ, eJ),
          startStep: eJ,
          noGain: XJ(ZJ.noGain),
          upWait: xZ(ZJ, cJ),
          probeShare: BJ()
        }),
        function(JJ) {
          const ZJ = {
            get step() {
              return JJ.currentStep()
            },
            get n() {
              var JJ;
              return null !== (JJ = tZ()) && void 0 !== JJ ? JJ : gZ()
            },
            get scale() {
              var JJ;
              return yJ()[0] / (null !== (JJ = tZ()) && void 0 !== JJ ? JJ : gZ())
            },
            get msaaOff() {
              return TJ()
            },
            get probeShare() {
              return BJ()
            },
            log: JJ.log,
            windows: JJ.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: ZJ,
            configurable: !0
          })
        }(FZ), RZ()
    }

    function AZ() {
      null !== FZ && NJ() !== wZ && (eZ = null, LZ())
    }

    function bZ(JJ) {
      iJ.k.setItem(rJ(), {
        ...mJ(),
        ...JJ,
        gpu: hZ
      })
    }
    let EZ = 0,
      HZ = 0,
      aZ = 0,
      vZ = !1;

    function zZ() {
      EZ++
    }

    function QZ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      AZ(), null !== FZ && (JJ - aZ >= 1e3 && (vZ = EZ - HZ > FJ.b.sceneChange.meshesPerSecond, HZ = EZ, aZ = JJ), YJ.c.isHeld() || MJ.e.isHeld() ? FZ.paused(JJ) : FZ.frame(JJ, ZJ, cJ && !document.hidden && ZZ(), vZ || eJ > 0 || (0, WJ.l)()))
    }

    function VZ() {
      if (!iZ) {
        iZ = !0, null !== FZ && (FZ = null, bZ({
          noGain: void 0
        }));
        try {
          RZ()
        } catch (JJ) {
          console.error("The quality steps' resize to the player's n failed", JJ)
        }
      }
    }

    function GZ() {
      var JJ;
      null === (JJ = FZ) || void 0 === JJ || JJ.resized(performance.now())
    }
  },
  35404: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(80),
      sJ = cJ(110);

    function nJ(JJ, ZJ, cJ) {
      if ("webgpu" === JJ) return cJ ? ((0, eJ.seedGpuVendor)(cJ), {
        vendor: cJ,
        renderer: ""
      }) : null;
      try {
        const cJ = "webgl" === JJ ? ZJ.getContext("webgl2") : ZJ.getContext("webgl");
        "webgl" === JJ && cJ && (0, sJ.E)(cJ);
        const nJ = null === cJ || void 0 === cJ ? void 0 : cJ.getExtension("WEBGL_debug_renderer_info");
        if (cJ && nJ) {
          const JJ = String(cJ.getParameter(nJ.UNMASKED_VENDOR_WEBGL)),
            ZJ = String(cJ.getParameter(nJ.UNMASKED_RENDERER_WEBGL));
          return (0, eJ.seedGpuVendor)(JJ), (0, sJ.K)(JJ, ZJ), {
            vendor: JJ,
            renderer: ZJ
          }
        }
        cJ && (0, sJ.K)(String(cJ.getParameter(cJ.VENDOR)), String(cJ.getParameter(cJ.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);