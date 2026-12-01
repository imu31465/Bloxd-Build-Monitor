export const id = 235;
export const ids = [235];
export const modules = {
  35959: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => PF,
      c: () => Rj,
      e: () => Lj,
      i: () => Tj,
      k: () => fj,
      o: () => sj,
      p: () => yj,
      t: () => Jj,
      w: () => hj,
      z: () => xj,
      C: () => Dj
    });
    var HF = pF(264),
      oF = pF(20),
      vF = pF(84),
      WF = pF(1866),
      tF = pF(5575),
      KF = pF(4223),
      zF = pF(4225),
      CF = pF(29);
    const {
      windows: qF,
      target: gF,
      stepDown: iF,
      stepUp: lF,
      noGain: sF,
      probe: ZF
    } = zF.e, yF = 1e3 / 60 * 1.08, JF = 1e3 / 55, RF = 1e3 / 45, DF = 1e3 / 30 * .92, hF = 1e3 / 30 * 1.08;
    class bF {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(FF, jF) {
        const pF = FF - this.lastMs;
        this.lastMs = FF;
        const HF = function(FF) {
          if (FF <= 0 || FF > 100) return -1;
          if (FF <= yF) return 0;
          if (FF >= JF && FF <= RF) return 1;
          return FF >= DF && FF <= hF ? 2 : -1
        }(pF);
        0 === HF && 2 === this.runBand && jF && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), HF !== this.runBand && (this.runBand = HF, this.runLength = 0), HF < 0 || ++this.runLength < 3 || (0 === HF ? this.votes60++ : 1 === HF ? (this.votesMid++, this.sumMidMs += pF) : (this.votes30++, jF && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function OF(FF, jF, pF) {
      const {
        fast: HF,
        masked: oF,
        longFrame: vF,
        paced: WF
      } = FF;
      return !vF && (HF && !WF || jF) ? oF && !pF ? "hold" : "rise" : oF ? FF.dropping ? "break" : "hold" : (vF ? HF || jF : HF && !pF) ? "hold" : "break"
    }
    const YF = qF.windowMs,
      XF = qF.settleMs,
      QF = qF.graceMs,
      mF = qF.minIntervals,
      IF = 1e3 * mF / YF,
      MF = Math.floor(1e4 / YF),
      TF = sF.backoffMs,
      LF = sF.maxMs;
    class xF {
      constructor(FF, jF) {
        let {
          lowest: pF,
          startStep: HF = 0,
          noGain: oF = null,
          upWait: vF = null,
          probeShare: WF = 0
        } = jF;
        this.hooks = FF, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(ZF.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new bF, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = gF.maxFps, this.lowest = pF, this.probeShare = WF, this.step = Math.min(HF, pF), this.noGain = oF, this.climbing = this.step > 0;
        const tF = pF + 1;
        this.downUntilMs = new Array(tF).fill(0), this.downBackoffMs = new Array(tF).fill(0), this.noGainFps = new Array(tF).fill(0), this.noGainFps[0] = null === oF ? 0 : oF.fps, this.keptFps = new Array(tF).fill(0), this.lenientUpFps = new Array(tF).fill(0), this.lenientUpAtMs = new Array(tF).fill(0), this.upFailures = new Array(tF).fill(0), this.upUntilMs = new Array(tF).fill(0), this.probeFailures = new Array(tF).fill(0), this.probeUntilMs = new Array(tF).fill(0), null !== vF && vF.step >= 0 && vF.step < tF && (this.upUntilMs[vF.step] = vF.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(FF, pF && !HF), !pF) return void this.leave(FF);
        const oF = FF - this.lastFrameMs,
          vF = this.resizeStall(FF);
        if (oF > 2e3 && !vF && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = FF, this.quietUntilMs = Math.max(this.quietUntilMs, FF + QF), this.graceUntilMs = FF + QF, this.windowStartMs = -1, void(this.slowStartMs = -1);
        oF > 500 && (this.hitch(FF), vF && (this.slowStartMs = -1)), this.lastFrameMs = FF, FF >= this.quietUntilMs && this.countWindow(FF, jF, HF) || jF && FF >= this.graceUntilMs && this.countSlow(FF, HF)
      }
      countWindow(FF, jF, pF) {
        if (this.windowStartMs < 0) return !!jF && (this.windowStartMs = FF, this.lastDrawnMs = FF, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = pF, !1);
        if (this.windowMasked ||= pF, !jF) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, FF - this.lastDrawnMs), this.lastDrawnMs = FF;
        const HF = FF - this.windowStartMs;
        if (HF < YF) return !1;
        const oF = this.windowIntervals,
          vF = 1e3 * oF / HF,
          WF = this.windowHeld,
          tF = this.windowMaxIntervalMs,
          KF = this.windowMasked;
        if (this.windowStartMs = -1, oF < mF) return !1;
        this.slowStartMs = -1;
        const zF = this.targetFps();
        return this.decide(vF, 1, {
          fast: vF >= zF * gF.cleanShare,
          dropping: vF < zF * gF.dropShare,
          masked: KF,
          longFrame: tF > gF.cleanMaxIntervalMs,
          paced: WF > gF.maxHeldFrames && vF < .999 * zF
        }, FF), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(gF.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(FF, jF) {
        if (this.slowStartMs < 0) return this.slowStartMs = FF, this.slowIntervals = 0, void(this.slowMasked = jF);
        this.slowMasked ||= jF, this.slowIntervals++;
        const pF = FF - this.slowStartMs;
        if (pF < 1e4) return;
        const HF = 1e3 * this.slowIntervals / pF,
          oF = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(FF, jF), HF < IF && (this.windowStartMs = -1, this.decide(HF, MF, {
          fast: !1,
          dropping: !0,
          masked: oF,
          longFrame: !1,
          paced: !1
        }, FF))
      }
      resizeStall(FF) {
        return this.lastFrameMs - this.resizedMs <= XF && FF - this.lastFrameMs <= 15e3
      }
      paused(FF) {
        this.refresh.frame(FF, !1), FF - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, FF + QF), this.graceUntilMs = FF + QF), this.lastFrameMs = FF, this.slowStartMs = -1, this.hitch(FF)
      }
      resized(FF) {
        this.resizedMs = FF, this.hitch(FF)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(FF) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(FF))
      }
      hitch(FF) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, FF + XF)
      }
      left(FF) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const jF = this.phase;
        "watch" !== jF.kind && (this.phase = {
          kind: "watch"
        }, "down" === jF.kind && (this.downUntilMs[jF.from] = FF + TF, this.noGainFps[jF.from] = 0, 0 === jF.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, FF + TF)
        })), this.setStep(jF.from, 0, FF, "left"), "up" === jF.kind && (this.climbed = jF.fromClimbed))
      }
      decide(FF, jF, pF, HF) {
        const {
          dropping: oF,
          masked: vF
        } = pF;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: HF,
          step: this.step,
          fps: Math.round(10 * FF) / 10,
          windows: jF,
          masked: vF,
          dropping: oF
        });
        const WF = this.phase;
        switch (WF.kind) {
          case "watch": {
            vF || 1 !== jF || (this.baseFps[this.baseNext] = FF, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const WF = !oF && this.keptAfterDip(this.step) && FF >= this.keptFps[this.step] * lF.recoverGain;
            return void this.watch(FF, jF, OF(pF, WF, !1), oF, vF, HF)
          }
          case "down": {
            if (WF.judged += jF, WF.fpsSum += FF * jF, WF.minFps = Math.min(WF.minFps, FF), vF || (WF.clean += jF, WF.cleanFpsSum += FF * jF, WF.cleanMinFps = Math.min(WF.cleanMinFps, FF)), WF.judged < iF.judgeWindows) return;
            const pF = WF.clean > 0 ? WF.cleanFpsSum / WF.clean : WF.fpsSum / WF.judged;
            if (pF >= WF.fromFps * iF.keepGain) {
              const FF = WF.clean > 0 ? WF.cleanMinFps : WF.minFps;
              this.keepDown(WF.from, WF.fromFps, pF, Math.min(FF, WF.fromFps * iF.keepGain), HF)
            } else this.noGainFrom(WF, pF, HF);
            return
          }
          case "up": {
            const jF = this.keptAfterDip(WF.from),
              tF = OF(pF, jF && !oF, !0);
            if ("hold" === tF && (WF.maskedHolds += vF ? 1 : 0, ++WF.holds <= lF.trialHoldWindows)) return;
            if ("rise" !== tF) return vF || "hold" === tF && WF.maskedHolds > 0 ? this.spoilTrial(WF, FF, HF) : this.failTrialOf(WF, FF, HF), void(this.climbed = WF.fromClimbed);
            if (WF.fpsSum += FF, vF || (WF.cleanJudged++, WF.cleanFpsSum += FF), ++WF.judged >= lF.trialWindows) {
              const pF = WF.cleanJudged > 0,
                oF = pF ? WF.cleanFpsSum / WF.cleanJudged : WF.fpsSum / WF.judged;
              if (jF && !this.probeBarMet(oF, WF.baseFps)) return pF ? this.failTrialOf(WF, FF, HF) : this.spoilTrial(WF, FF, HF), void(this.climbed = WF.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: WF.from,
                heldWindows: 0,
                below: WF.fromClimbed
              }, this.lenientUpFps[this.step] = jF ? WF.fpsSum / WF.judged : 0, this.lenientUpAtMs[this.step] = HF, this.record(HF, FF, "up_kept")
            }
            return
          }
        }
      }
      watch(FF, jF, pF, HF, oF, vF) {
        const WF = this.climbed;
        null !== WF && !HF && !oF && ++WF.heldWindows >= lF.heldWindows && (this.climbed = null, this.record(vF, FF, "dz"), this.hooks.dz(this.step)), HF ? (this.dropRun += jF, this.dropRunFpsSum += FF * jF, this.dropRunMasked ||= oF, oF || (this.dropRunClean += jF, this.dropRunCleanFpsSum += FF * jF)) : this.resetDropRun(), "hold" !== pF && (this.cleanRun = "rise" === pF ? this.cleanRun + 1 : 0), HF ? this.probeQuiet = 0 : oF || this.probeQuiet++;
        const tF = null !== this.climbed ? lF : iF;
        if (this.dropRun >= (this.dropRunMasked ? tF.maskedWindows : tF.dropWindows)) {
          const jF = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            pF = this.dropRunClean >= iF.dropWindows && jF < this.noGainFps[this.step] * sF.heavierShare;
          this.resetDropRun();
          const HF = this.climbed;
          return void(null !== HF ? (this.failUp(this.step, HF.from, FF, vF), this.climbed = HF.below) : this.step < this.lowest && (pF || this.waitOver(vF)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: jF,
            early: !this.waitOver(vF),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, jF, vF, "down")))
        }
        const KF = this.step - 1;
        KF < 0 || vF < this.upUntilMs[KF] || (this.cleanRun >= (this.climbing ? lF.climbWindows : lF.cleanWindows) ? this.tryUp(FF, vF, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= ZF.windows && this.baseCount > 0 && vF >= this.probeUntilMs[KF] && this.tryUp(FF, vF, "probe"))
      }
      tryUp(FF, jF, pF) {
        const HF = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: HF,
          probe: "probe" === pF,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, FF, jF, pF)
      }
      probeBarMet(FF, jF) {
        return 0 === this.probeShare || 0 === jF || FF >= Math.min(jF, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const FF = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((FF, jF) => FF - jF)),
          jF = FF.length >> 1;
        return 0 === FF.length ? 0 : FF.length % 2 === 1 ? FF[jF] : (FF[jF - 1] + FF[jF]) / 2
      }
      waitOver(FF) {
        return !(0 === this.step && null !== this.noGain && FF < this.noGain.untilMs) && FF >= this.downUntilMs[this.step]
      }
      keptAfterDip(FF) {
        return this.keptFps[FF] > 0
      }
      keepDown(FF, jF, pF, HF, oF) {
        this.watchAt(this.step), this.keptFps[this.step] = HF;
        const vF = this.lenientUpFps[FF];
        vF > 0 && oF - this.lenientUpAtMs[FF] < lF.lenientFailMs && jF * lF.recoverGain >= vF && this.failTrial(FF, oF), this.downBackoffMs[FF] = 0, this.noGainFps[FF] = 0, this.record(oF, pF, "down_kept"), 0 === FF && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Wq(this.step)
      }
      noGainFrom(FF, jF, pF) {
        var HF, oF;
        let {
          from: vF,
          fromFps: WF,
          early: tF
        } = FF;
        const KF = 0 === vF ? null !== (HF = null === (oF = this.noGain) || void 0 === oF ? void 0 : oF.backoffMs) && void 0 !== HF ? HF : 0 : this.downBackoffMs[vF],
          zF = 0 === KF ? TF : tF ? KF : Math.min(2 * KF, LF),
          CF = Math.max(WF, jF);
        this.downBackoffMs[vF] = zF, this.downUntilMs[vF] = pF + zF, this.noGainFps[vF] = CF, 0 === vF && (this.noGain = {
          untilMs: pF + zF,
          backoffMs: zF,
          fps: CF
        }, this.hooks.noGain(this.noGain)), this.watchAt(vF), this.setStep(vF, jF, pF, "no_gain")
      }
      spoilTrial(FF, jF, pF) {
        FF.probe && (this.probeUntilMs[this.step] = pF + lF.failWaitsMs[0]), this.watchAt(FF.from), this.setStep(FF.from, jF, pF, "spoiled")
      }
      failTrialOf(FF, jF, pF) {
        if (!FF.probe) return void this.failUp(this.step, FF.from, jF, pF);
        const HF = lF.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = pF + HF[Math.min(++this.probeFailures[this.step], HF.length) - 1], this.watchAt(FF.from), this.setStep(FF.from, jF, pF, "up_failed")
      }
      failUp(FF, jF, pF, HF) {
        this.failTrial(FF, HF), this.watchAt(jF), this.setStep(jF, pF, HF, "up_failed")
      }
      failTrial(FF, jF) {
        this.climbing = !1, this.lenientUpFps[FF] = 0;
        const pF = lF.failWaitsMs;
        this.upUntilMs[FF] = jF + pF[Math.min(++this.upFailures[FF], pF.length) - 1], this.hooks.upFailed(FF)
      }
      watchAt(FF) {
        this.phase = {
          kind: "watch"
        }, this.climbed = FF === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(FF, jF, pF, HF) {
        const oF = FF !== this.step;
        oF && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = FF, this.record(pF, jF, HF), oF && (this.slowStartMs = -1, this.resized(pF), this.hooks.changed(FF))
      }
      record(FF, jF, pF) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: FF,
          step: this.step,
          fps: Math.round(10 * jF) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: pF
        })
      }
    }
    var fF = pF(35961),
      aF = pF(4231),
      VF = pF(4658),
      EF = pF(35964);
    const dF = "autoGraphics",
      nF = "autoGraphicsProbe",
      BF = 6048e5,
      AF = "startScale";

    function UF() {
      return (0, KF.Q)(oF.e.get("clientEscMenuOptions").pixelScale) * (0, KF.M)()
    }

    function eF() {
      return (0, KF.v)(UF())
    }
    let GF = null;

    function SF() {
      if (null === GF) {
        const FF = new URLSearchParams(window.location.search).get("stepProbe"),
          jF = Number(null !== FF && void 0 !== FF ? FF : ""),
          {
            keepShare: pF,
            weakKeepShare: HF
          } = zF.e.probe;
        GF = 1 === jF ? (0, aF.h)() ? HF : pF : jF > .5 && jF < 1 ? jF : 0, null !== FF && 0 !== jF && 0 === GF && console.warn(`?stepProbe=${FF} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return GF
    }

    function wF() {
      return SF() > 0 ? nF : dF
    }

    function cF() {
      const FF = CF.j.getItem(wF());
      return "object" !== typeof FF || null === FF || "string" !== typeof FF.gpu ? null : FF
    }

    function uF(FF) {
      return {
        untilEpochMs: Date.now() + (FF.untilMs - performance.now()),
        backoffMs: FF.backoffMs,
        fps: FF.fps
      }
    }

    function rF(FF) {
      return void 0 === FF || "number" !== typeof FF.fps ? null : {
        untilMs: performance.now() + (FF.untilEpochMs - Date.now()),
        backoffMs: FF.backoffMs,
        fps: FF.fps
      }
    }
    let kF = null;

    function PF() {
      if (null === kF) {
        const FF = new URLSearchParams(window.location.search).get("msaa");
        kF = oF.e.get("clientEscMenuOptions").antiAliasing && ("0" === FF || "1" !== FF && !(0, tF.e)("antiAliasing") && (0, aF.h)())
      }
      return kF
    }

    function NF(FF) {
      const jF = "number" === typeof FF ? Date.now() - FF : -1;
      return jF >= 0 && jF < BF
    }
    let Fj = null;

    function jj() {
      return Fj ??= (0, vF.getDeviceDefaultPixelScale)(), pj(Fj)
    }

    function pj(FF) {
      const jF = oF.e.get("clientEscMenuOptions");
      return jF.pixelSmoothing && !(0, tF.e)("pixelScale") && jF.pixelScale === FF
    }
    let Hj = null,
      oj = 0;

    function vj() {
      if (null === Hj || oj !== UF()) {
        var FF;
        oj = UF();
        const jF = Number(null !== (FF = new URLSearchParams(window.location.search).get(AF)) && void 0 !== FF ? FF : ""),
          pF = eF();
        if (jF > 0 && jF <= 1) Hj = (0, KF.H)(pF, pF[0] / jF);
        else {
          const FF = cF(),
            jF = Wj(pF, UF()),
            HF = !(0, aF.o)() && NF(null === FF || void 0 === FF ? void 0 : FF.heldAt) && (null === FF || void 0 === FF ? void 0 : FF.heldTarget) === UF() ? null === FF || void 0 === FF ? void 0 : FF.heldN : void 0;
          Hj = "number" === typeof HF ? Math.min(jF, (0, KF.H)(pF, HF)) : jF
        }
      }
      return Hj
    }

    function Wj(FF, jF) {
      return (0, KF.H)(FF, (0, KF.L)(jF))
    }

    function tj(FF, jF, pF) {
      const HF = FF.length - 1;
      return !(0, vF.isMobile)() || SF() > 0 && (0, aF.h)() ? HF : Math.min(HF, Math.max(pF, Wj(FF, jF) + zF.e.pixels.mobileRungsBelowStart))
    }

    function Kj(FF, jF) {
      var pF;
      const HF = jF.indexOf(null !== (pF = FF.failedUpN) && void 0 !== pF ? pF : -1);
      return HF >= 0 && NF(FF.failedUpAt) ? {
        step: HF,
        untilMs: performance.now() + zF.e.stepUp.failWaitsMs[0]
      } : null
    }
    let zj = null,
      Cj = !1,
      qj = "";
    const gj = new Set;

    function ij() {
      for (const FF of gj) FF()
    }

    function lj() {
      return Cj ? null : (Yj(), null === zj ? (null !== Fj || null !== (0, vF.peekGpuVendor)() ? jj() : pj(1)) ? vj() : null : jj() ? zj.currentStep() : null)
    }

    function sj() {
      const FF = lj();
      if (null === FF) return null;
      const jF = eF(),
        pF = jF[Math.min(FF, jF.length - 1)];
      return pF === Zj() ? null : pF
    }

    function Zj() {
      return (0, KF.C)(oF.e.get("clientEscMenuOptions").pixelScale, (0, KF.M)())
    }

    function yj() {
      return null !== zj && null !== sj()
    }

    function Jj() {
      if (null === zj) return !1;
      const FF = sj();
      return null !== FF && FF > Zj()
    }

    function Rj() {
      ij()
    }

    function Dj(FF) {
      return gj.add(FF), () => {
        gj.delete(FF)
      }
    }

    function hj(FF, jF, pF) {
      var oF;
      if (null !== zj || Cj || (0, aF.o)()) return;
      const vF = (0, fF.d)(FF, jF, pF);
      null !== vF && ((0, aF.q)(vF.vendor), "" !== vF.renderer && (0, HF.q)(vF.vendor, vF.renderer)), qj = `${FF}:${(null===vF||void 0===vF?void 0:vF.renderer)||(null===vF||void 0===vF?void 0:vF.vendor)||""}`, (null === (oF = cF()) || void 0 === oF ? void 0 : oF.gpu) !== qj && (CF.j.setItem(wF(), {
        gpu: qj
      }), Hj = null), Oj(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var FF;
          null === (FF = zj) || void 0 === FF || FF.hidden()
        } catch (jF) {
          xj(), console.error("The quality steps stopped", jF)
        }
      }))
    }
    let bj = 0;

    function Oj() {
      var FF;
      const jF = null !== (FF = cF()) && void 0 !== FF ? FF : {
          gpu: qj
        },
        pF = eF();
      bj = UF();
      const HF = vj();
      zj = new xF({
          changed: ij,
          Wq: () => {
            Xj({
              heldN: void 0
            })
          },
          dz: FF => {
            var jF;
            const pF = eF()[FF],
              HF = {
                heldN: pF,
                heldAt: Date.now(),
                heldTarget: UF()
              };
            (null === (jF = cF()) || void 0 === jF ? void 0 : jF.failedUpN) === pF && (HF.failedUpN = void 0), Xj(HF)
          },
          upFailed: FF => {
            Xj({
              failedUpN: eF()[FF],
              failedUpAt: Date.now()
            })
          },
          noGain: FF => {
            Xj({
              noGain: null === FF ? void 0 : uF(FF)
            })
          }
        }, {
          lowest: tj(pF, bj, HF),
          startStep: HF,
          noGain: rF(jF.noGain),
          upWait: Kj(jF, pF),
          probeShare: SF()
        }),
        function(FF) {
          const jF = {
            get step() {
              return FF.currentStep()
            },
            get n() {
              var FF;
              return null !== (FF = sj()) && void 0 !== FF ? FF : Zj()
            },
            get scale() {
              var FF;
              return eF()[0] / (null !== (FF = sj()) && void 0 !== FF ? FF : Zj())
            },
            get msaaOff() {
              return PF()
            },
            get probeShare() {
              return SF()
            },
            log: FF.log,
            windows: FF.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: jF,
            configurable: !0
          })
        }(zj), ij()
    }

    function Yj() {
      null !== zj && UF() !== bj && (Hj = null, Oj())
    }

    function Xj(FF) {
      CF.j.setItem(wF(), {
        ...cF(),
        ...FF,
        gpu: qj
      })
    }
    let Qj = 0,
      mj = 0,
      Ij = 0,
      Mj = !1;

    function Tj() {
      Qj++
    }

    function Lj(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Yj(), null !== zj && (FF - Ij >= 1e3 && (Mj = Qj - mj > zF.e.sceneChange.meshesPerSecond, mj = Qj, Ij = FF), EF.b.isHeld() || VF.d.isHeld() ? zj.paused(FF) : zj.frame(FF, jF, pF && !document.hidden && jj(), Mj || HF > 0 || (0, WF.i)()))
    }

    function xj() {
      if (!Cj) {
        Cj = !0, null !== zj && (zj = null, Xj({
          noGain: void 0
        }));
        try {
          ij()
        } catch (FF) {
          console.error("The quality steps' resize to the player's n failed", FF)
        }
      }
    }

    function fj() {
      var FF;
      null === (FF = zj) || void 0 === FF || FF.resized(performance.now())
    }
  },
  35961: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(84),
      oF = pF(117);

    function vF(FF, jF, pF) {
      if ("webgpu" === FF) return pF ? ((0, HF.seedGpuVendor)(pF), {
        vendor: pF,
        renderer: ""
      }) : null;
      try {
        const pF = function(FF, jF) {
          if ("transferControlToOffscreen" in jF) return "webgl" === FF ? jF.getContext("webgl2") : jF.getContext("webgl");
          return jF.getContext("webgl2")
        }(FF, jF);
        "webgl" === FF && pF && (0, oF.A)(pF);
        const vF = null === pF || void 0 === pF ? void 0 : pF.getExtension("WEBGL_debug_renderer_info");
        if (pF && vF) {
          const FF = String(pF.getParameter(vF.UNMASKED_VENDOR_WEBGL)),
            jF = String(pF.getParameter(vF.UNMASKED_RENDERER_WEBGL));
          return (0, HF.seedGpuVendor)(FF), (0, oF.D)(FF, jF), {
            vendor: FF,
            renderer: jF
          }
        }
        pF && (0, oF.D)(String(pF.getParameter(pF.VENDOR)), String(pF.getParameter(pF.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);