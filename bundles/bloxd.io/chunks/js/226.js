export const id = 226;
export const ids = [226];
export const modules = {
  35750: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => NC,
      d: () => RD,
      e: () => TD,
      f: () => UD,
      i: () => MD,
      k: () => rD,
      m: () => iD,
      q: () => XD,
      t: () => xD,
      v: () => dD,
      w: () => ED
    });
    var oC = lC(299),
      aC = lC(22),
      PC = lC(125),
      AC = lC(1885),
      KC = lC(5474),
      LC = lC(4159),
      vC = lC(4163),
      bC = lC(46);
    const {
      windows: cC,
      target: hC,
      stepDown: kC,
      stepUp: QC,
      noGain: rC,
      probe: yC
    } = vC.c, iC = 1e3 / 60 * 1.08, XC = 1e3 / 55, RC = 1e3 / 45, EC = 1e3 / 30 * .92, xC = 1e3 / 30 * 1.08;
    class nC {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(CC, DC) {
        const lC = CC - this.lastMs;
        this.lastMs = CC;
        const oC = function(CC) {
          if (CC <= 0 || CC > 100) return -1;
          if (CC <= iC) return 0;
          if (CC >= XC && CC <= RC) return 1;
          return CC >= EC && CC <= xC ? 2 : -1
        }(lC);
        0 === oC && 2 === this.runBand && DC && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), oC !== this.runBand && (this.runBand = oC, this.runLength = 0), oC < 0 || ++this.runLength < 3 || (0 === oC ? this.votes60++ : 1 === oC ? (this.votesMid++, this.sumMidMs += lC) : (this.votes30++, DC && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function wC(CC, DC, lC) {
      const {
        fast: oC,
        masked: aC,
        longFrame: PC,
        paced: AC
      } = CC;
      return !PC && (oC && !AC || DC) ? aC && !lC ? "hold" : "rise" : aC ? CC.dropping ? "break" : "hold" : (PC ? oC || DC : oC && !lC) ? "hold" : "break"
    }
    const uC = cC.windowMs,
      jC = cC.settleMs,
      SC = cC.graceMs,
      BC = cC.minIntervals,
      sC = 1e3 * BC / uC,
      ZC = Math.floor(1e4 / uC),
      UC = rC.backoffMs,
      TC = rC.maxMs;
    class dC {
      constructor(CC, DC) {
        let {
          lowest: lC,
          startStep: oC = 0,
          noGain: aC = null,
          upWait: PC = null,
          probeShare: AC = 0
        } = DC;
        this.hooks = CC, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(yC.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new nC, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = hC.maxFps, this.lowest = lC, this.probeShare = AC, this.step = Math.min(oC, lC), this.noGain = aC, this.climbing = this.step > 0;
        const KC = lC + 1;
        this.downUntilMs = new Array(KC).fill(0), this.downBackoffMs = new Array(KC).fill(0), this.noGainFps = new Array(KC).fill(0), this.noGainFps[0] = null === aC ? 0 : aC.fps, this.keptFps = new Array(KC).fill(0), this.lenientUpFps = new Array(KC).fill(0), this.lenientUpAtMs = new Array(KC).fill(0), this.upFailures = new Array(KC).fill(0), this.upUntilMs = new Array(KC).fill(0), this.probeFailures = new Array(KC).fill(0), this.probeUntilMs = new Array(KC).fill(0), null !== PC && PC.step >= 0 && PC.step < KC && (this.upUntilMs[PC.step] = PC.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(CC, lC && !oC), !lC) return void this.leave(CC);
        const aC = CC - this.lastFrameMs,
          PC = this.resizeStall(CC);
        if (aC > 2e3 && !PC && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = CC, this.quietUntilMs = Math.max(this.quietUntilMs, CC + SC), this.graceUntilMs = CC + SC, this.windowStartMs = -1, void(this.slowStartMs = -1);
        aC > 500 && (this.hitch(CC), PC && (this.slowStartMs = -1)), this.lastFrameMs = CC, CC >= this.quietUntilMs && this.countWindow(CC, DC, oC) || DC && CC >= this.graceUntilMs && this.countSlow(CC, oC)
      }
      countWindow(CC, DC, lC) {
        if (this.windowStartMs < 0) return !!DC && (this.windowStartMs = CC, this.lastDrawnMs = CC, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = lC, !1);
        if (this.windowMasked ||= lC, !DC) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, CC - this.lastDrawnMs), this.lastDrawnMs = CC;
        const oC = CC - this.windowStartMs;
        if (oC < uC) return !1;
        const aC = this.windowIntervals,
          PC = 1e3 * aC / oC,
          AC = this.windowHeld,
          KC = this.windowMaxIntervalMs,
          LC = this.windowMasked;
        if (this.windowStartMs = -1, aC < BC) return !1;
        this.slowStartMs = -1;
        const vC = this.targetFps();
        return this.decide(PC, 1, {
          fast: PC >= vC * hC.cleanShare,
          dropping: PC < vC * hC.dropShare,
          masked: LC,
          longFrame: KC > hC.cleanMaxIntervalMs,
          paced: AC > hC.maxHeldFrames && PC < .999 * vC
        }, CC), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(hC.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(CC, DC) {
        if (this.slowStartMs < 0) return this.slowStartMs = CC, this.slowIntervals = 0, void(this.slowMasked = DC);
        this.slowMasked ||= DC, this.slowIntervals++;
        const lC = CC - this.slowStartMs;
        if (lC < 1e4) return;
        const oC = 1e3 * this.slowIntervals / lC,
          aC = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(CC, DC), oC < sC && (this.windowStartMs = -1, this.decide(oC, ZC, {
          fast: !1,
          dropping: !0,
          masked: aC,
          longFrame: !1,
          paced: !1
        }, CC))
      }
      resizeStall(CC) {
        return this.lastFrameMs - this.resizedMs <= jC && CC - this.lastFrameMs <= 15e3
      }
      paused(CC) {
        this.refresh.frame(CC, !1), CC - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, CC + SC), this.graceUntilMs = CC + SC), this.lastFrameMs = CC, this.slowStartMs = -1, this.hitch(CC)
      }
      resized(CC) {
        this.resizedMs = CC, this.hitch(CC)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(CC) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(CC))
      }
      hitch(CC) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, CC + jC)
      }
      left(CC) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const DC = this.phase;
        "watch" !== DC.kind && (this.phase = {
          kind: "watch"
        }, "down" === DC.kind && (this.downUntilMs[DC.from] = CC + UC, this.noGainFps[DC.from] = 0, 0 === DC.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, CC + UC)
        })), this.setStep(DC.from, 0, CC, "left"), "up" === DC.kind && (this.climbed = DC.fromClimbed))
      }
      decide(CC, DC, lC, oC) {
        const {
          dropping: aC,
          masked: PC
        } = lC;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: oC,
          step: this.step,
          fps: Math.round(10 * CC) / 10,
          windows: DC,
          masked: PC,
          dropping: aC
        });
        const AC = this.phase;
        switch (AC.kind) {
          case "watch": {
            PC || 1 !== DC || (this.baseFps[this.baseNext] = CC, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const AC = !aC && this.keptAfterDip(this.step) && CC >= this.keptFps[this.step] * QC.recoverGain;
            return void this.watch(CC, DC, wC(lC, AC, !1), aC, PC, oC)
          }
          case "down": {
            if (AC.judged += DC, AC.fpsSum += CC * DC, AC.minFps = Math.min(AC.minFps, CC), PC || (AC.clean += DC, AC.cleanFpsSum += CC * DC, AC.cleanMinFps = Math.min(AC.cleanMinFps, CC)), AC.judged < kC.judgeWindows) return;
            const lC = AC.clean > 0 ? AC.cleanFpsSum / AC.clean : AC.fpsSum / AC.judged;
            if (lC >= AC.fromFps * kC.keepGain) {
              const CC = AC.clean > 0 ? AC.cleanMinFps : AC.minFps;
              this.keepDown(AC.from, AC.fromFps, lC, Math.min(CC, AC.fromFps * kC.keepGain), oC)
            } else this.noGainFrom(AC, lC, oC);
            return
          }
          case "up": {
            const DC = this.keptAfterDip(AC.from),
              KC = wC(lC, DC && !aC, !0);
            if ("hold" === KC && (AC.maskedHolds += PC ? 1 : 0, ++AC.holds <= QC.trialHoldWindows)) return;
            if ("rise" !== KC) return PC || "hold" === KC && AC.maskedHolds > 0 ? this.spoilTrial(AC, CC, oC) : this.failTrialOf(AC, CC, oC), void(this.climbed = AC.fromClimbed);
            if (AC.fpsSum += CC, PC || (AC.cleanJudged++, AC.cleanFpsSum += CC), ++AC.judged >= QC.trialWindows) {
              const lC = AC.cleanJudged > 0,
                aC = lC ? AC.cleanFpsSum / AC.cleanJudged : AC.fpsSum / AC.judged;
              if (DC && !this.probeBarMet(aC, AC.baseFps)) return lC ? this.failTrialOf(AC, CC, oC) : this.spoilTrial(AC, CC, oC), void(this.climbed = AC.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: AC.from,
                heldWindows: 0,
                below: AC.fromClimbed
              }, this.lenientUpFps[this.step] = DC ? AC.fpsSum / AC.judged : 0, this.lenientUpAtMs[this.step] = oC, this.record(oC, CC, "up_kept")
            }
            return
          }
        }
      }
      watch(CC, DC, lC, oC, aC, PC) {
        const AC = this.climbed;
        null !== AC && !oC && !aC && ++AC.heldWindows >= QC.heldWindows && (this.climbed = null, this.record(PC, CC, "eK"), this.hooks.eK(this.step)), oC ? (this.dropRun += DC, this.dropRunFpsSum += CC * DC, this.dropRunMasked ||= aC, aC || (this.dropRunClean += DC, this.dropRunCleanFpsSum += CC * DC)) : this.resetDropRun(), "hold" !== lC && (this.cleanRun = "rise" === lC ? this.cleanRun + 1 : 0), oC ? this.probeQuiet = 0 : aC || this.probeQuiet++;
        const KC = null !== this.climbed ? QC : kC;
        if (this.dropRun >= (this.dropRunMasked ? KC.maskedWindows : KC.dropWindows)) {
          const DC = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            lC = this.dropRunClean >= kC.dropWindows && DC < this.noGainFps[this.step] * rC.heavierShare;
          this.resetDropRun();
          const oC = this.climbed;
          return void(null !== oC ? (this.failUp(this.step, oC.from, CC, PC), this.climbed = oC.below) : this.step < this.lowest && (lC || this.waitOver(PC)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: DC,
            early: !this.waitOver(PC),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, DC, PC, "down")))
        }
        const LC = this.step - 1;
        LC < 0 || PC < this.upUntilMs[LC] || (this.cleanRun >= (this.climbing ? QC.climbWindows : QC.cleanWindows) ? this.tryUp(CC, PC, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= yC.windows && this.baseCount > 0 && PC >= this.probeUntilMs[LC] && this.tryUp(CC, PC, "probe"))
      }
      tryUp(CC, DC, lC) {
        const oC = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: oC,
          probe: "probe" === lC,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, CC, DC, lC)
      }
      probeBarMet(CC, DC) {
        return 0 === this.probeShare || 0 === DC || CC >= Math.min(DC, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const CC = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((CC, DC) => CC - DC)),
          DC = CC.length >> 1;
        return 0 === CC.length ? 0 : CC.length % 2 === 1 ? CC[DC] : (CC[DC - 1] + CC[DC]) / 2
      }
      waitOver(CC) {
        return !(0 === this.step && null !== this.noGain && CC < this.noGain.untilMs) && CC >= this.downUntilMs[this.step]
      }
      keptAfterDip(CC) {
        return this.keptFps[CC] > 0
      }
      keepDown(CC, DC, lC, oC, aC) {
        this.watchAt(this.step), this.keptFps[this.step] = oC;
        const PC = this.lenientUpFps[CC];
        PC > 0 && aC - this.lenientUpAtMs[CC] < QC.lenientFailMs && DC * QC.recoverGain >= PC && this.failTrial(CC, aC), this.downBackoffMs[CC] = 0, this.noGainFps[CC] = 0, this.record(aC, lC, "down_kept"), 0 === CC && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.pb(this.step)
      }
      noGainFrom(CC, DC, lC) {
        var oC, aC;
        let {
          from: PC,
          fromFps: AC,
          early: KC
        } = CC;
        const LC = 0 === PC ? null !== (oC = null === (aC = this.noGain) || void 0 === aC ? void 0 : aC.backoffMs) && void 0 !== oC ? oC : 0 : this.downBackoffMs[PC],
          vC = 0 === LC ? UC : KC ? LC : Math.min(2 * LC, TC),
          bC = Math.max(AC, DC);
        this.downBackoffMs[PC] = vC, this.downUntilMs[PC] = lC + vC, this.noGainFps[PC] = bC, 0 === PC && (this.noGain = {
          untilMs: lC + vC,
          backoffMs: vC,
          fps: bC
        }, this.hooks.noGain(this.noGain)), this.watchAt(PC), this.setStep(PC, DC, lC, "no_gain")
      }
      spoilTrial(CC, DC, lC) {
        CC.probe && (this.probeUntilMs[this.step] = lC + QC.failWaitsMs[0]), this.watchAt(CC.from), this.setStep(CC.from, DC, lC, "spoiled")
      }
      failTrialOf(CC, DC, lC) {
        if (!CC.probe) return void this.failUp(this.step, CC.from, DC, lC);
        const oC = QC.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = lC + oC[Math.min(++this.probeFailures[this.step], oC.length) - 1], this.watchAt(CC.from), this.setStep(CC.from, DC, lC, "up_failed")
      }
      failUp(CC, DC, lC, oC) {
        this.failTrial(CC, oC), this.watchAt(DC), this.setStep(DC, lC, oC, "up_failed")
      }
      failTrial(CC, DC) {
        this.climbing = !1, this.lenientUpFps[CC] = 0;
        const lC = QC.failWaitsMs;
        this.upUntilMs[CC] = DC + lC[Math.min(++this.upFailures[CC], lC.length) - 1], this.hooks.upFailed(CC)
      }
      watchAt(CC) {
        this.phase = {
          kind: "watch"
        }, this.climbed = CC === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(CC, DC, lC, oC) {
        const aC = CC !== this.step;
        aC && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = CC, this.record(lC, DC, oC), aC && (this.slowStartMs = -1, this.resized(lC), this.hooks.changed(CC))
      }
      record(CC, DC, lC) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: CC,
          step: this.step,
          fps: Math.round(10 * DC) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: lC
        })
      }
    }
    var MC = lC(35752),
      IC = lC(4172),
      eC = lC(4581),
      qC = lC(35755);
    const tC = "autoGraphics",
      FC = "autoGraphicsProbe",
      JC = 6048e5,
      OC = "startScale";

    function VC() {
      return (0, LC.M)(aC.e.get("clientEscMenuOptions").pixelScale) * (0, LC.G)()
    }

    function HC() {
      return (0, LC.s)(VC())
    }
    let WC = null;

    function mC() {
      if (null === WC) {
        const CC = new URLSearchParams(window.location.search).get("stepProbe"),
          DC = Number(null !== CC && void 0 !== CC ? CC : ""),
          {
            keepShare: lC,
            weakKeepShare: oC
          } = vC.c.probe;
        WC = 1 === DC ? (0, IC.g)() ? oC : lC : DC > .5 && DC < 1 ? DC : 0, null !== CC && 0 !== DC && 0 === WC && console.warn(`?stepProbe=${CC} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return WC
    }

    function fC() {
      return mC() > 0 ? FC : tC
    }

    function GC() {
      const CC = bC.i.getItem(fC());
      return "object" !== typeof CC || null === CC || "string" !== typeof CC.gpu ? null : CC
    }

    function gC(CC) {
      return {
        untilEpochMs: Date.now() + (CC.untilMs - performance.now()),
        backoffMs: CC.backoffMs,
        fps: CC.fps
      }
    }

    function zC(CC) {
      return void 0 === CC || "number" !== typeof CC.fps ? null : {
        untilMs: performance.now() + (CC.untilEpochMs - Date.now()),
        backoffMs: CC.backoffMs,
        fps: CC.fps
      }
    }
    let YC = null;

    function NC() {
      if (null === YC) {
        const CC = new URLSearchParams(window.location.search).get("msaa");
        YC = aC.e.get("clientEscMenuOptions").antiAliasing && ("0" === CC || "1" !== CC && !(0, KC.f)("antiAliasing") && (0, IC.g)())
      }
      return YC
    }

    function pC(CC) {
      const DC = "number" === typeof CC ? Date.now() - CC : -1;
      return DC >= 0 && DC < JC
    }
    let CD = null;

    function DD() {
      return CD ??= (0, PC.getDeviceDefaultPixelScale)(), lD(CD)
    }

    function lD(CC) {
      const DC = aC.e.get("clientEscMenuOptions");
      return DC.pixelSmoothing && !(0, KC.f)("pixelScale") && DC.pixelScale === CC
    }
    let oD = null,
      aD = 0;

    function PD() {
      if (null === oD || aD !== VC()) {
        var CC;
        aD = VC();
        const DC = Number(null !== (CC = new URLSearchParams(window.location.search).get(OC)) && void 0 !== CC ? CC : ""),
          lC = HC();
        if (DC > 0 && DC <= 1) oD = (0, LC.B)(lC, lC[0] / DC);
        else {
          const CC = GC(),
            DC = AD(lC, VC()),
            oC = !(0, IC.m)() && pC(null === CC || void 0 === CC ? void 0 : CC.heldAt) && (null === CC || void 0 === CC ? void 0 : CC.heldTarget) === VC() ? null === CC || void 0 === CC ? void 0 : CC.heldN : void 0;
          oD = "number" === typeof oC ? Math.min(DC, (0, LC.B)(lC, oC)) : DC
        }
      }
      return oD
    }

    function AD(CC, DC) {
      return (0, LC.B)(CC, (0, LC.F)(DC))
    }

    function KD(CC, DC, lC) {
      const oC = CC.length - 1;
      return !(0, PC.isMobile)() || mC() > 0 && (0, IC.g)() ? oC : Math.min(oC, Math.max(lC, AD(CC, DC) + vC.c.pixels.mobileRungsBelowStart))
    }

    function LD(CC, DC) {
      var lC;
      const oC = DC.indexOf(null !== (lC = CC.failedUpN) && void 0 !== lC ? lC : -1);
      return oC >= 0 && pC(CC.failedUpAt) ? {
        step: oC,
        untilMs: performance.now() + vC.c.stepUp.failWaitsMs[0]
      } : null
    }
    let vD = null,
      bD = !1,
      cD = "";
    const hD = new Set;

    function kD() {
      for (const CC of hD) CC()
    }

    function QD() {
      return bD ? null : (uD(), null === vD ? (null !== CD || null !== (0, PC.peekGpuVendor)() ? DD() : lD(1)) ? PD() : null : DD() ? vD.currentStep() : null)
    }

    function rD() {
      const CC = QD();
      if (null === CC) return null;
      const DC = HC(),
        lC = DC[Math.min(CC, DC.length - 1)];
      return lC === yD() ? null : lC
    }

    function yD() {
      return (0, LC.x)(aC.e.get("clientEscMenuOptions").pixelScale, (0, LC.G)())
    }

    function iD() {
      return null !== vD && null !== rD()
    }

    function XD() {
      if (null === vD) return !1;
      const CC = rD();
      return null !== CC && CC > yD()
    }

    function RD() {
      kD()
    }

    function ED(CC) {
      return hD.add(CC), () => {
        hD.delete(CC)
      }
    }

    function xD(CC, DC, lC) {
      var aC;
      if (null !== vD || bD || (0, IC.m)()) return;
      const PC = (0, MC.e)(CC, DC, lC);
      null !== PC && ((0, IC.o)(PC.vendor), "" !== PC.renderer && (0, oC.n)(PC.vendor, PC.renderer)), cD = `${CC}:${(null===PC||void 0===PC?void 0:PC.renderer)||(null===PC||void 0===PC?void 0:PC.vendor)||""}`, (null === (aC = GC()) || void 0 === aC ? void 0 : aC.gpu) !== cD && (bC.i.setItem(fC(), {
        gpu: cD
      }), oD = null), wD(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var CC;
          null === (CC = vD) || void 0 === CC || CC.hidden()
        } catch (DC) {
          dD(), console.error("The quality steps stopped", DC)
        }
      }))
    }
    let nD = 0;

    function wD() {
      var CC;
      const DC = null !== (CC = GC()) && void 0 !== CC ? CC : {
          gpu: cD
        },
        lC = HC();
      nD = VC();
      const oC = PD();
      vD = new dC({
          changed: kD,
          pb: () => {
            jD({
              heldN: void 0
            })
          },
          eK: CC => {
            var DC;
            const lC = HC()[CC],
              oC = {
                heldN: lC,
                heldAt: Date.now(),
                heldTarget: VC()
              };
            (null === (DC = GC()) || void 0 === DC ? void 0 : DC.failedUpN) === lC && (oC.failedUpN = void 0), jD(oC)
          },
          upFailed: CC => {
            jD({
              failedUpN: HC()[CC],
              failedUpAt: Date.now()
            })
          },
          noGain: CC => {
            jD({
              noGain: null === CC ? void 0 : gC(CC)
            })
          }
        }, {
          lowest: KD(lC, nD, oC),
          startStep: oC,
          noGain: zC(DC.noGain),
          upWait: LD(DC, lC),
          probeShare: mC()
        }),
        function(CC) {
          const DC = {
            get step() {
              return CC.currentStep()
            },
            get n() {
              var CC;
              return null !== (CC = rD()) && void 0 !== CC ? CC : yD()
            },
            get scale() {
              var CC;
              return HC()[0] / (null !== (CC = rD()) && void 0 !== CC ? CC : yD())
            },
            get msaaOff() {
              return NC()
            },
            get probeShare() {
              return mC()
            },
            log: CC.log,
            windows: CC.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: DC,
            configurable: !0
          })
        }(vD), kD()
    }

    function uD() {
      null !== vD && VC() !== nD && (oD = null, wD())
    }

    function jD(CC) {
      bC.i.setItem(fC(), {
        ...GC(),
        ...CC,
        gpu: cD
      })
    }
    let SD = 0,
      BD = 0,
      sD = 0,
      ZD = !1;

    function UD() {
      SD++
    }

    function TD(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      uD(), null !== vD && (CC - sD >= 1e3 && (ZD = SD - BD > vC.c.sceneChange.meshesPerSecond, BD = SD, sD = CC), qC.e.isHeld() || eC.e.isHeld() ? vD.paused(CC) : vD.frame(CC, DC, lC && !document.hidden && DD(), ZD || oC > 0 || (0, AC.p)()))
    }

    function dD() {
      if (!bD) {
        bD = !0, null !== vD && (vD = null, jD({
          noGain: void 0
        }));
        try {
          kD()
        } catch (CC) {
          console.error("The quality steps' resize to the player's n failed", CC)
        }
      }
    }

    function MD() {
      var CC;
      null === (CC = vD) || void 0 === CC || CC.resized(performance.now())
    }
  },
  35752: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(125),
      aC = lC(152);

    function PC(CC, DC, lC) {
      if ("webgpu" === CC) return lC ? ((0, oC.seedGpuVendor)(lC), {
        vendor: lC,
        renderer: ""
      }) : null;
      try {
        const lC = function(CC, DC) {
          if ("transferControlToOffscreen" in DC) return "webgl" === CC ? DC.getContext("webgl2") : DC.getContext("webgl");
          return DC.getContext("webgl2")
        }(CC, DC);
        "webgl" === CC && lC && (0, aC.D)(lC);
        const PC = null === lC || void 0 === lC ? void 0 : lC.getExtension("WEBGL_debug_renderer_info");
        if (lC && PC) {
          const CC = String(lC.getParameter(PC.UNMASKED_VENDOR_WEBGL)),
            DC = String(lC.getParameter(PC.UNMASKED_RENDERER_WEBGL));
          return (0, oC.seedGpuVendor)(CC), (0, aC.H)(CC, DC), {
            vendor: CC,
            renderer: DC
          }
        }
        lC && (0, aC.H)(String(lC.getParameter(lC.VENDOR)), String(lC.getParameter(lC.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);