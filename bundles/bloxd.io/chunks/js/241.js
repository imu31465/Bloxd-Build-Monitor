export const id = 241;
export const ids = [241];
export const modules = {
  36356: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => Fc,
      g: () => Rc,
      h: () => Tc,
      l: () => Pc,
      o: () => Xc,
      s: () => Jc,
      u: () => Vc,
      v: () => tc,
      x: () => fc,
      z: () => dc,
      A: () => pc
    });
    var KF = IF(922),
      sF = IF(26),
      AF = IF(120),
      uF = IF(1905),
      iF = IF(5753),
      bF = IF(4569),
      oF = IF(4578),
      rF = IF(4666),
      GF = IF(49);
    const {
      windows: kF,
      target: QF,
      stepDown: YF,
      stepUp: zF,
      noGain: BF,
      probe: JF
    } = oF.c, SF = 1e3 / 60 * 1.08, VF = 1e3 / 55, tF = 1e3 / 45, RF = 1e3 / 30 * .92, pF = 1e3 / 30 * 1.08;
    class fF {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(FF, cF) {
        const IF = FF - this.lastMs;
        this.lastMs = FF;
        const KF = function(FF) {
          if (FF <= 0 || FF > 100) return -1;
          if (FF <= SF) return 0;
          if (FF >= VF && FF <= tF) return 1;
          return FF >= RF && FF <= pF ? 2 : -1
        }(IF);
        0 === KF && 2 === this.runBand && cF && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), KF !== this.runBand && (this.runBand = KF, this.runLength = 0), KF < 0 || ++this.runLength < 3 || (0 === KF ? this.votes60++ : 1 === KF ? (this.votesMid++, this.sumMidMs += IF) : (this.votes30++, cF && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function MF(FF, cF, IF) {
      const {
        fast: KF,
        masked: sF,
        longFrame: AF,
        paced: uF
      } = FF;
      return !AF && (KF && !uF || cF) ? sF && !IF ? "hold" : "rise" : sF ? FF.dropping ? "break" : "hold" : (AF ? KF || cF : KF && !IF) ? "hold" : "break"
    }
    const eF = kF.windowMs,
      DF = kF.settleMs,
      LF = kF.graceMs,
      CF = kF.minIntervals,
      xF = 1e3 * CF / eF,
      aF = Math.floor(1e4 / eF),
      qF = BF.backoffMs,
      PF = BF.maxMs;
    class TF {
      constructor(FF, cF) {
        let {
          lowest: IF,
          startStep: KF = 0,
          noGain: sF = null,
          upWait: AF = null,
          probeShare: uF = 0
        } = cF;
        this.hooks = FF, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(JF.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new fF, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = QF.maxFps, this.lowest = IF, this.probeShare = uF, this.step = Math.min(KF, IF), this.noGain = sF, this.climbing = this.step > 0;
        const iF = IF + 1;
        this.downUntilMs = new Array(iF).fill(0), this.downBackoffMs = new Array(iF).fill(0), this.noGainFps = new Array(iF).fill(0), this.noGainFps[0] = null === sF ? 0 : sF.fps, this.keptFps = new Array(iF).fill(0), this.lenientUpFps = new Array(iF).fill(0), this.lenientUpAtMs = new Array(iF).fill(0), this.upFailures = new Array(iF).fill(0), this.upUntilMs = new Array(iF).fill(0), this.probeFailures = new Array(iF).fill(0), this.probeUntilMs = new Array(iF).fill(0), null !== AF && AF.step >= 0 && AF.step < iF && (this.upUntilMs[AF.step] = AF.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(FF, IF && !KF), !IF) return void this.leave(FF);
        const sF = FF - this.lastFrameMs,
          AF = this.resizeStall(FF);
        if (sF > 2e3 && !AF && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = FF, this.quietUntilMs = Math.max(this.quietUntilMs, FF + LF), this.graceUntilMs = FF + LF, this.windowStartMs = -1, void(this.slowStartMs = -1);
        sF > 500 && (this.hitch(FF), AF && (this.slowStartMs = -1)), this.lastFrameMs = FF, FF >= this.quietUntilMs && this.countWindow(FF, cF, KF) || cF && FF >= this.graceUntilMs && this.countSlow(FF, KF)
      }
      countWindow(FF, cF, IF) {
        if (this.windowStartMs < 0) return !!cF && (this.windowStartMs = FF, this.lastDrawnMs = FF, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = IF, !1);
        if (this.windowMasked ||= IF, !cF) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, FF - this.lastDrawnMs), this.lastDrawnMs = FF;
        const KF = FF - this.windowStartMs;
        if (KF < eF) return !1;
        const sF = this.windowIntervals,
          AF = 1e3 * sF / KF,
          uF = this.windowHeld,
          iF = this.windowMaxIntervalMs,
          bF = this.windowMasked;
        if (this.windowStartMs = -1, sF < CF) return !1;
        this.slowStartMs = -1;
        const oF = this.targetFps();
        return this.decide(AF, 1, {
          fast: AF >= oF * QF.cleanShare,
          dropping: AF < oF * QF.dropShare,
          masked: bF,
          longFrame: iF > QF.cleanMaxIntervalMs,
          paced: uF > QF.maxHeldFrames && AF < .999 * oF
        }, FF), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(QF.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(FF, cF) {
        if (this.slowStartMs < 0) return this.slowStartMs = FF, this.slowIntervals = 0, void(this.slowMasked = cF);
        this.slowMasked ||= cF, this.slowIntervals++;
        const IF = FF - this.slowStartMs;
        if (IF < 1e4) return;
        const KF = 1e3 * this.slowIntervals / IF,
          sF = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(FF, cF), KF < xF && (this.windowStartMs = -1, this.decide(KF, aF, {
          fast: !1,
          dropping: !0,
          masked: sF,
          longFrame: !1,
          paced: !1
        }, FF))
      }
      resizeStall(FF) {
        return this.lastFrameMs - this.resizedMs <= DF && FF - this.lastFrameMs <= 15e3
      }
      paused(FF) {
        this.refresh.frame(FF, !1), FF - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, FF + LF), this.graceUntilMs = FF + LF), this.lastFrameMs = FF, this.slowStartMs = -1, this.hitch(FF)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, FF + DF)
      }
      left(FF) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const cF = this.phase;
        "watch" !== cF.kind && (this.phase = {
          kind: "watch"
        }, "down" === cF.kind && (this.downUntilMs[cF.from] = FF + qF, this.noGainFps[cF.from] = 0, 0 === cF.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, FF + qF)
        })), this.setStep(cF.from, 0, FF, "left"), "up" === cF.kind && (this.climbed = cF.fromClimbed))
      }
      decide(FF, cF, IF, KF) {
        const {
          dropping: sF,
          masked: AF
        } = IF;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: KF,
          step: this.step,
          fps: Math.round(10 * FF) / 10,
          windows: cF,
          masked: AF,
          dropping: sF
        });
        const uF = this.phase;
        switch (uF.kind) {
          case "watch": {
            AF || 1 !== cF || (this.baseFps[this.baseNext] = FF, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const uF = !sF && this.keptAfterDip(this.step) && FF >= this.keptFps[this.step] * zF.recoverGain;
            return void this.watch(FF, cF, MF(IF, uF, !1), sF, AF, KF)
          }
          case "down": {
            if (uF.judged += cF, uF.fpsSum += FF * cF, uF.minFps = Math.min(uF.minFps, FF), AF || (uF.clean += cF, uF.cleanFpsSum += FF * cF, uF.cleanMinFps = Math.min(uF.cleanMinFps, FF)), uF.judged < YF.judgeWindows) return;
            const IF = uF.clean > 0 ? uF.cleanFpsSum / uF.clean : uF.fpsSum / uF.judged;
            if (IF >= uF.fromFps * YF.keepGain) {
              const FF = uF.clean > 0 ? uF.cleanMinFps : uF.minFps;
              this.keepDown(uF.from, uF.fromFps, IF, Math.min(FF, uF.fromFps * YF.keepGain), KF)
            } else this.noGainFrom(uF, IF, KF);
            return
          }
          case "up": {
            const cF = this.keptAfterDip(uF.from),
              iF = MF(IF, cF && !sF, !0);
            if ("hold" === iF && (uF.maskedHolds += AF ? 1 : 0, ++uF.holds <= zF.trialHoldWindows)) return;
            if ("rise" !== iF) return AF || "hold" === iF && uF.maskedHolds > 0 ? this.spoilTrial(uF, FF, KF) : this.failTrialOf(uF, FF, KF), void(this.climbed = uF.fromClimbed);
            if (uF.fpsSum += FF, AF || (uF.cleanJudged++, uF.cleanFpsSum += FF), ++uF.judged >= zF.trialWindows) {
              const IF = uF.cleanJudged > 0,
                sF = IF ? uF.cleanFpsSum / uF.cleanJudged : uF.fpsSum / uF.judged;
              if (cF && !this.probeBarMet(sF, uF.baseFps)) return IF ? this.failTrialOf(uF, FF, KF) : this.spoilTrial(uF, FF, KF), void(this.climbed = uF.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: uF.from,
                heldWindows: 0,
                below: uF.fromClimbed
              }, this.lenientUpFps[this.step] = cF ? uF.fpsSum / uF.judged : 0, this.lenientUpAtMs[this.step] = KF, this.record(KF, FF, "up_kept")
            }
            return
          }
        }
      }
      watch(FF, cF, IF, KF, sF, AF) {
        const uF = this.climbed;
        null !== uF && !KF && !sF && ++uF.heldWindows >= zF.heldWindows && (this.climbed = null, this.record(AF, FF, "nu"), this.hooks.nu(this.step)), KF ? (this.dropRun += cF, this.dropRunFpsSum += FF * cF, this.dropRunMasked ||= sF, sF || (this.dropRunClean += cF, this.dropRunCleanFpsSum += FF * cF)) : this.resetDropRun(), "hold" !== IF && (this.cleanRun = "rise" === IF ? this.cleanRun + 1 : 0), KF ? this.probeQuiet = 0 : sF || this.probeQuiet++;
        const iF = null !== this.climbed ? zF : YF;
        if (this.dropRun >= (this.dropRunMasked ? iF.maskedWindows : iF.dropWindows)) {
          const cF = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            IF = this.dropRunClean >= YF.dropWindows && cF < this.noGainFps[this.step] * BF.heavierShare;
          this.resetDropRun();
          const KF = this.climbed;
          return void(null !== KF ? (this.failUp(this.step, KF.from, FF, AF), this.climbed = KF.below) : this.step < this.lowest && (IF || this.waitOver(AF)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: cF,
            early: !this.waitOver(AF),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, cF, AF, "down")))
        }
        const bF = this.step - 1;
        bF < 0 || AF < this.upUntilMs[bF] || (this.cleanRun >= (this.climbing ? zF.climbWindows : zF.cleanWindows) ? this.tryUp(FF, AF, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= JF.windows && this.baseCount > 0 && AF >= this.probeUntilMs[bF] && this.tryUp(FF, AF, "probe"))
      }
      tryUp(FF, cF, IF) {
        const KF = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: KF,
          probe: "probe" === IF,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, FF, cF, IF)
      }
      probeBarMet(FF, cF) {
        return 0 === this.probeShare || 0 === cF || FF >= Math.min(cF, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const FF = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((FF, cF) => FF - cF)),
          cF = FF.length >> 1;
        return 0 === FF.length ? 0 : FF.length % 2 === 1 ? FF[cF] : (FF[cF - 1] + FF[cF]) / 2
      }
      waitOver(FF) {
        return !(0 === this.step && null !== this.noGain && FF < this.noGain.untilMs) && FF >= this.downUntilMs[this.step]
      }
      keptAfterDip(FF) {
        return this.keptFps[FF] > 0
      }
      keepDown(FF, cF, IF, KF, sF) {
        this.watchAt(this.step), this.keptFps[this.step] = KF;
        const AF = this.lenientUpFps[FF];
        AF > 0 && sF - this.lenientUpAtMs[FF] < zF.lenientFailMs && cF * zF.recoverGain >= AF && this.failTrial(FF, sF), this.downBackoffMs[FF] = 0, this.noGainFps[FF] = 0, this.record(sF, IF, "down_kept"), 0 === FF && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.SG(this.step)
      }
      noGainFrom(FF, cF, IF) {
        var KF, sF;
        let {
          from: AF,
          fromFps: uF,
          early: iF
        } = FF;
        const bF = 0 === AF ? null !== (KF = null === (sF = this.noGain) || void 0 === sF ? void 0 : sF.backoffMs) && void 0 !== KF ? KF : 0 : this.downBackoffMs[AF],
          oF = 0 === bF ? qF : iF ? bF : Math.min(2 * bF, PF),
          rF = Math.max(uF, cF);
        this.downBackoffMs[AF] = oF, this.downUntilMs[AF] = IF + oF, this.noGainFps[AF] = rF, 0 === AF && (this.noGain = {
          untilMs: IF + oF,
          backoffMs: oF,
          fps: rF
        }, this.hooks.noGain(this.noGain)), this.watchAt(AF), this.setStep(AF, cF, IF, "no_gain")
      }
      spoilTrial(FF, cF, IF) {
        FF.probe && (this.probeUntilMs[this.step] = IF + zF.failWaitsMs[0]), this.watchAt(FF.from), this.setStep(FF.from, cF, IF, "spoiled")
      }
      failTrialOf(FF, cF, IF) {
        if (!FF.probe) return void this.failUp(this.step, FF.from, cF, IF);
        const KF = zF.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = IF + KF[Math.min(++this.probeFailures[this.step], KF.length) - 1], this.watchAt(FF.from), this.setStep(FF.from, cF, IF, "up_failed")
      }
      failUp(FF, cF, IF, KF) {
        this.failTrial(FF, KF), this.watchAt(cF), this.setStep(cF, IF, KF, "up_failed")
      }
      failTrial(FF, cF) {
        this.climbing = !1, this.lenientUpFps[FF] = 0;
        const IF = zF.failWaitsMs;
        this.upUntilMs[FF] = cF + IF[Math.min(++this.upFailures[FF], IF.length) - 1], this.hooks.upFailed(FF)
      }
      watchAt(FF) {
        this.phase = {
          kind: "watch"
        }, this.climbed = FF === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(FF, cF, IF, KF) {
        const sF = FF !== this.step;
        sF && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = FF, this.record(IF, cF, KF), sF && (this.slowStartMs = -1, this.resized(IF), this.hooks.changed(FF))
      }
      record(FF, cF, IF) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: FF,
          step: this.step,
          fps: Math.round(10 * cF) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: IF
        })
      }
    }
    var dF = IF(36360),
      XF = IF(4285),
      yF = IF(4960),
      lF = IF(36367);
    const HF = "autoGraphics",
      OF = "autoGraphicsProbe",
      UF = 6048e5,
      hF = "startScale";

    function mF() {
      return (0, bF.U)(sF.c.get("clientEscMenuOptions").pixelScale) * (0, bF.Q)()
    }

    function nF() {
      return (0, bF.x)(mF())
    }
    let ZF = null;

    function jF() {
      if (null === ZF) {
        const FF = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: cF,
            weakKeepShare: IF
          } = oF.c.probe;
        if (null === FF) ZF = {
          share: (0, rF.f)() ? IF : 0,
          byUrl: !1
        };
        else {
          const KF = Number(FF),
            sF = 1 === KF ? (0, XF.i)() ? IF : cF : KF > .5 && KF < 1 ? KF : 0;
          0 !== KF && 0 === sF && console.warn(`?stepProbe=${FF} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), ZF = {
            share: sF,
            byUrl: sF > 0
          }
        }
      }
      return ZF
    }

    function NF() {
      return jF().share
    }

    function wF() {
      return jF().byUrl ? OF : HF
    }

    function EF() {
      const FF = GF.g.getItem(wF());
      return "object" !== typeof FF || null === FF || "string" !== typeof FF.gpu ? null : FF
    }

    function gF(FF) {
      return {
        untilEpochMs: Date.now() + (FF.untilMs - performance.now()),
        backoffMs: FF.backoffMs,
        fps: FF.fps
      }
    }

    function WF(FF) {
      return void 0 === FF || "number" !== typeof FF.fps ? null : {
        untilMs: performance.now() + (FF.untilEpochMs - Date.now()),
        backoffMs: FF.backoffMs,
        fps: FF.fps
      }
    }
    let vF = null;

    function Fc() {
      if (null === vF) {
        const FF = new URLSearchParams(window.location.search).get("msaa");
        vF = sF.c.get("clientEscMenuOptions").antiAliasing && ("0" === FF || "1" !== FF && !(0, iF.i)("antiAliasing") && (0, XF.i)())
      }
      return vF
    }

    function cc(FF) {
      const cF = "number" === typeof FF ? Date.now() - FF : -1;
      return cF >= 0 && cF < UF
    }
    let Ic = null;

    function Kc() {
      return Ic ??= (0, AF.getDeviceDefaultPixelScale)(), sc(Ic)
    }

    function sc(FF) {
      const cF = sF.c.get("clientEscMenuOptions");
      return cF.pixelSmoothing && !(0, iF.i)("pixelScale") && cF.pixelScale === FF
    }
    let Ac = null,
      uc = 0;

    function ic() {
      if (null === Ac || uc !== mF()) {
        var FF;
        uc = mF();
        const cF = Number(null !== (FF = new URLSearchParams(window.location.search).get(hF)) && void 0 !== FF ? FF : ""),
          IF = nF();
        if (cF > 0 && cF <= 1) Ac = (0, bF.I)(IF, IF[0] / cF);
        else {
          const FF = EF(),
            cF = bc(IF, mF()),
            KF = !(0, XF.o)() && cc(null === FF || void 0 === FF ? void 0 : FF.heldAt) && (null === FF || void 0 === FF ? void 0 : FF.heldTarget) === mF() ? null === FF || void 0 === FF ? void 0 : FF.heldN : void 0;
          Ac = "number" === typeof KF ? Math.min(cF, (0, bF.I)(IF, KF)) : cF
        }
      }
      return Ac
    }

    function bc(FF, cF) {
      return (0, bF.I)(FF, (0, bF.M)(cF))
    }

    function oc(FF, cF, IF) {
      const KF = FF.length - 1;
      return !(0, AF.isMobile)() || NF() > 0 && ((0, XF.i)() || (0, rF.f)()) ? KF : Math.min(KF, Math.max(IF, bc(FF, cF) + oF.c.pixels.mobileRungsBelowStart))
    }

    function rc(FF, cF) {
      var IF;
      const KF = cF.indexOf(null !== (IF = FF.failedUpN) && void 0 !== IF ? IF : -1);
      return KF >= 0 && cc(FF.failedUpAt) ? {
        step: KF,
        untilMs: performance.now() + oF.c.stepUp.failWaitsMs[0]
      } : null
    }
    let Gc = null,
      kc = !1,
      Qc = "";
    const Yc = new Set;

    function zc() {
      for (const FF of Yc) FF()
    }

    function Bc() {
      return kc ? null : (Dc(), null === Gc ? (null !== Ic || null !== (0, AF.peekGpuVendor)() ? Kc() : sc(1)) ? ic() : null : Kc() ? Gc.currentStep() : null)
    }

    function Jc() {
      const FF = Bc();
      if (null === FF) return null;
      const cF = nF(),
        IF = cF[Math.min(FF, cF.length - 1)];
      return IF === Sc() ? null : IF
    }

    function Sc() {
      return (0, bF.F)(sF.c.get("clientEscMenuOptions").pixelScale, (0, bF.Q)())
    }

    function Vc() {
      return null !== Gc && null !== Jc()
    }

    function tc() {
      if (null === Gc) return !1;
      const FF = Jc();
      return null !== FF && FF > Sc()
    }

    function Rc() {
      zc()
    }

    function pc(FF) {
      return Yc.add(FF), () => {
        Yc.delete(FF)
      }
    }

    function fc(FF, cF, IF) {
      var sF;
      if (null !== Gc || kc || (0, XF.o)()) return;
      const AF = (0, dF.c)(FF, cF, IF);
      null !== AF && ((0, XF.p)(AF.vendor), "" !== AF.renderer && (0, KF.u)(AF.vendor, AF.renderer)), Qc = `${FF}:${(null===AF||void 0===AF?void 0:AF.renderer)||(null===AF||void 0===AF?void 0:AF.vendor)||""}`, (null === (sF = EF()) || void 0 === sF ? void 0 : sF.gpu) !== Qc && (GF.g.setItem(wF(), {
        gpu: Qc
      }), Ac = null), ec(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var FF;
          null === (FF = Gc) || void 0 === FF || FF.hidden()
        } catch (cF) {
          dc(), console.error("The quality steps stopped", cF)
        }
      }))
    }
    let Mc = 0;

    function ec() {
      var FF;
      const cF = null !== (FF = EF()) && void 0 !== FF ? FF : {
          gpu: Qc
        },
        IF = nF();
      Mc = mF();
      const KF = ic();
      Gc = new TF({
          changed: zc,
          SG: () => {
            Lc({
              heldN: void 0
            })
          },
          nu: FF => {
            var cF;
            const IF = nF()[FF],
              KF = {
                heldN: IF,
                heldAt: Date.now(),
                heldTarget: mF()
              };
            (null === (cF = EF()) || void 0 === cF ? void 0 : cF.failedUpN) === IF && (KF.failedUpN = void 0), Lc(KF)
          },
          upFailed: FF => {
            Lc({
              failedUpN: nF()[FF],
              failedUpAt: Date.now()
            })
          },
          noGain: FF => {
            Lc({
              noGain: null === FF ? void 0 : gF(FF)
            })
          }
        }, {
          lowest: oc(IF, Mc, KF),
          startStep: KF,
          noGain: WF(cF.noGain),
          upWait: rc(cF, IF),
          probeShare: NF()
        }),
        function(FF) {
          const cF = {
            get step() {
              return FF.currentStep()
            },
            get n() {
              var FF;
              return null !== (FF = Jc()) && void 0 !== FF ? FF : Sc()
            },
            get scale() {
              var FF;
              return nF()[0] / (null !== (FF = Jc()) && void 0 !== FF ? FF : Sc())
            },
            get msaaOff() {
              return Fc()
            },
            get probeShare() {
              return NF()
            },
            log: FF.log,
            windows: FF.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: cF,
            configurable: !0
          })
        }(Gc), zc()
    }

    function Dc() {
      null !== Gc && mF() !== Mc && (Ac = null, ec())
    }

    function Lc(FF) {
      GF.g.setItem(wF(), {
        ...EF(),
        ...FF,
        gpu: Qc
      })
    }
    let Cc = 0,
      xc = 0,
      ac = 0,
      qc = !1;

    function Pc() {
      Cc++
    }

    function Tc(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Dc(), null !== Gc && (FF - ac >= 1e3 && (qc = Cc - xc > oF.c.sceneChange.meshesPerSecond, xc = Cc, ac = FF), lF.d.isHeld() || yF.b.isHeld() ? Gc.paused(FF) : Gc.frame(FF, cF, IF && !document.hidden && Kc(), qc || KF > 0 || (0, uF.n)()))
    }

    function dc() {
      if (!kc) {
        kc = !0, null !== Gc && (Gc = null, Lc({
          noGain: void 0
        }));
        try {
          zc()
        } catch (FF) {
          console.error("The quality steps' resize to the player's n failed", FF)
        }
      }
    }

    function Xc() {
      var FF;
      null === (FF = Gc) || void 0 === FF || FF.resized(performance.now())
    }
  },
  36360: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(120),
      sF = IF(804);

    function AF(FF, cF, IF) {
      if ("webgpu" === FF) return IF ? ((0, KF.seedGpuVendor)(IF), {
        vendor: IF,
        renderer: ""
      }) : null;
      try {
        const IF = function(FF, cF) {
          if ("transferControlToOffscreen" in cF) return "webgl" === FF ? cF.getContext("webgl2") : cF.getContext("webgl");
          return cF.getContext("webgl2")
        }(FF, cF);
        "webgl" === FF && IF && (0, sF.B)(IF);
        const AF = null === IF || void 0 === IF ? void 0 : IF.getExtension("WEBGL_debug_renderer_info");
        if (IF && AF) {
          const FF = String(IF.getParameter(AF.UNMASKED_VENDOR_WEBGL)),
            cF = String(IF.getParameter(AF.UNMASKED_RENDERER_WEBGL));
          return (0, KF.seedGpuVendor)(FF), (0, sF.F)(FF, cF), {
            vendor: FF,
            renderer: cF
          }
        }
        IF && (0, sF.F)(String(IF.getParameter(IF.VENDOR)), String(IF.getParameter(IF.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);