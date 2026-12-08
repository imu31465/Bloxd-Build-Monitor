export const id = 245;
export const ids = [245];
export const modules = {
  37009: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => JJ,
      d: () => TJ,
      g: () => FJ,
      k: () => cJ,
      m: () => qJ,
      p: () => LJ,
      r: () => nJ,
      s: () => DJ,
      t: () => aJ,
      x: () => kJ,
      z: () => hJ
    });
    var AP = RP(940),
      fP = RP(16),
      sP = RP(115),
      SP = RP(1993),
      GP = RP(6056),
      lP = RP(5123),
      wP = RP(5126),
      IP = RP(5210),
      gP = RP(5207),
      jP = RP(36);
    const {
      windows: vP,
      target: yP,
      stepDown: zP,
      stepUp: pP,
      noGain: xP,
      probe: LP
    } = wP.b, HP = 1e3 / 60 * 1.08, ZP = 1e3 / 55, nP = 1e3 / 45, DP = 1e3 / 30 * .92, TP = 1e3 / 30 * 1.08;
    class hP {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(PP, JP) {
        const RP = PP - this.lastMs;
        this.lastMs = PP;
        const AP = function(PP) {
          if (PP <= 0 || PP > 100) return -1;
          if (PP <= HP) return 0;
          if (PP >= ZP && PP <= nP) return 1;
          return PP >= DP && PP <= TP ? 2 : -1
        }(RP);
        0 === AP && 2 === this.runBand && JP && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), AP !== this.runBand && (this.runBand = AP, this.runLength = 0), AP < 0 || ++this.runLength < 3 || (0 === AP ? this.votes60++ : 1 === AP ? (this.votesMid++, this.sumMidMs += RP) : (this.votes30++, JP && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function aP(PP, JP, RP) {
      const {
        fast: AP,
        masked: fP,
        longFrame: sP,
        paced: SP
      } = PP;
      return !sP && (AP && !SP || JP) ? fP && !RP ? "hold" : "rise" : fP ? PP.dropping ? "break" : "hold" : (sP ? AP || JP : AP && !RP) ? "hold" : "break"
    }
    const YP = vP.windowMs,
      iP = vP.settleMs,
      WP = vP.graceMs,
      mP = vP.minIntervals,
      OP = 1e3 * mP / YP,
      rP = Math.floor(1e4 / YP),
      XP = xP.backoffMs,
      oP = xP.maxMs;
    class NP {
      constructor(PP, JP) {
        let {
          lowest: RP,
          startStep: AP = 0,
          noGain: fP = null,
          storesNoGain: sP = !0,
          upWait: SP = null,
          probeShare: GP = 0,
          fpsCap: lP = null
        } = JP;
        this.hooks = PP, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(LP.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new hP, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(yP.maxFps, null !== lP && void 0 !== lP ? lP : yP.maxFps), this.lastTargetFps = this.maxFps, this.lowest = RP, this.probeShare = GP, this.step = Math.min(AP, RP), this.storesNoGain = sP, this.noGain = sP ? fP : null, this.climbing = this.step > 0;
        const wP = RP + 1;
        this.downUntilMs = new Array(wP).fill(0), this.downBackoffMs = new Array(wP).fill(0), this.noGainFps = new Array(wP).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(wP).fill(0), this.lenientUpFps = new Array(wP).fill(0), this.lenientUpAtMs = new Array(wP).fill(0), this.upFailures = new Array(wP).fill(0), this.upUntilMs = new Array(wP).fill(0), this.probeFailures = new Array(wP).fill(0), this.probeUntilMs = new Array(wP).fill(0), null !== SP && SP.step >= 0 && SP.step < wP && (this.upUntilMs[SP.step] = SP.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(PP, RP && !AP), !RP) return void this.leave(PP);
        const fP = PP - this.lastFrameMs,
          sP = this.resizeStall(PP);
        if (fP > 2e3 && !sP && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = PP, this.quietUntilMs = Math.max(this.quietUntilMs, PP + WP), this.graceUntilMs = PP + WP, this.windowStartMs = -1, void(this.slowStartMs = -1);
        fP > 500 && (this.hitch(PP), sP && (this.slowStartMs = -1)), this.lastFrameMs = PP, PP >= this.quietUntilMs && this.countWindow(PP, JP, AP) || JP && PP >= this.graceUntilMs && this.countSlow(PP, AP)
      }
      countWindow(PP, JP, RP) {
        if (this.windowStartMs < 0) return !!JP && (this.windowStartMs = PP, this.lastDrawnMs = PP, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = RP, !1);
        if (this.windowMasked ||= RP, !JP) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, PP - this.lastDrawnMs), this.lastDrawnMs = PP;
        const AP = PP - this.windowStartMs;
        if (AP < YP) return !1;
        const fP = this.windowIntervals,
          sP = 1e3 * fP / AP,
          SP = this.windowHeld,
          GP = this.windowMaxIntervalMs,
          lP = this.windowMasked;
        if (this.windowStartMs = -1, fP < mP) return !1;
        this.slowStartMs = -1;
        const wP = this.targetFps();
        return this.decide(sP, 1, {
          fast: sP >= wP * yP.cleanShare,
          dropping: sP < wP * yP.dropShare,
          masked: lP,
          longFrame: GP > yP.cleanMaxIntervalMs,
          paced: SP > yP.maxHeldFrames && sP < .999 * wP
        }, PP), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(PP, JP) {
        if (this.slowStartMs < 0) return this.slowStartMs = PP, this.slowIntervals = 0, void(this.slowMasked = JP);
        this.slowMasked ||= JP, this.slowIntervals++;
        const RP = PP - this.slowStartMs;
        if (RP < 1e4) return;
        const AP = 1e3 * this.slowIntervals / RP,
          fP = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(PP, JP), AP < OP && (this.windowStartMs = -1, this.decide(AP, rP, {
          fast: !1,
          dropping: !0,
          masked: fP,
          longFrame: !1,
          paced: !1
        }, PP))
      }
      resizeStall(PP) {
        return this.lastFrameMs - this.resizedMs <= iP && PP - this.lastFrameMs <= 15e3
      }
      paused(PP) {
        this.refresh.frame(PP, !1), PP - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, PP + WP), this.graceUntilMs = PP + WP), this.lastFrameMs = PP, this.slowStartMs = -1, this.hitch(PP)
      }
      resized(PP) {
        this.resizedMs = PP, this.hitch(PP)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(PP) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(PP))
      }
      hitch(PP) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, PP + iP)
      }
      left(PP) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const JP = this.phase;
        "watch" !== JP.kind && (this.phase = {
          kind: "watch"
        }, "down" === JP.kind && (this.downUntilMs[JP.from] = PP + XP, this.noGainFps[JP.from] = 0, 0 === JP.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, PP + XP)
        })), this.setStep(JP.from, 0, PP, "left"), "up" === JP.kind && (this.climbed = JP.fromClimbed))
      }
      decide(PP, JP, RP, AP) {
        const {
          dropping: fP,
          masked: sP
        } = RP;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: AP,
          step: this.step,
          fps: Math.round(10 * PP) / 10,
          windows: JP,
          masked: sP,
          dropping: fP
        });
        const SP = this.phase;
        switch (SP.kind) {
          case "watch": {
            sP || 1 !== JP || (this.baseFps[this.baseNext] = PP, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const SP = !fP && this.keptAfterDip(this.step) && PP >= this.keptFps[this.step] * pP.recoverGain;
            return void this.watch(PP, JP, aP(RP, SP, !1), fP, sP, AP)
          }
          case "down": {
            if (SP.judged += JP, SP.fpsSum += PP * JP, SP.minFps = Math.min(SP.minFps, PP), sP || (SP.clean += JP, SP.cleanFpsSum += PP * JP, SP.cleanMinFps = Math.min(SP.cleanMinFps, PP)), SP.judged < zP.judgeWindows) return;
            const RP = SP.clean > 0 ? SP.cleanFpsSum / SP.clean : SP.fpsSum / SP.judged;
            if (RP >= SP.fromFps * zP.keepGain) {
              const PP = SP.clean > 0 ? SP.cleanMinFps : SP.minFps;
              this.keepDown(SP.from, SP.fromFps, RP, Math.min(PP, SP.fromFps * zP.keepGain), AP)
            } else this.noGainFrom(SP, RP, AP);
            return
          }
          case "up": {
            const JP = this.keptAfterDip(SP.from),
              GP = aP(RP, JP && !fP, !0);
            if ("hold" === GP && (SP.maskedHolds += sP ? 1 : 0, ++SP.holds <= pP.trialHoldWindows)) return;
            if ("rise" !== GP) return sP || "hold" === GP && SP.maskedHolds > 0 ? this.spoilTrial(SP, PP, AP) : this.failTrialOf(SP, PP, AP), void(this.climbed = SP.fromClimbed);
            if (SP.fpsSum += PP, sP || (SP.cleanJudged++, SP.cleanFpsSum += PP), ++SP.judged >= pP.trialWindows) {
              const RP = SP.cleanJudged > 0,
                fP = RP ? SP.cleanFpsSum / SP.cleanJudged : SP.fpsSum / SP.judged;
              if (JP && !this.probeBarMet(fP, SP.baseFps)) return RP ? this.failTrialOf(SP, PP, AP) : this.spoilTrial(SP, PP, AP), void(this.climbed = SP.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: SP.from,
                heldWindows: 0,
                below: SP.fromClimbed
              }, this.lenientUpFps[this.step] = JP ? SP.fpsSum / SP.judged : 0, this.lenientUpAtMs[this.step] = AP, this.record(AP, PP, "up_kept")
            }
            return
          }
        }
      }
      watch(PP, JP, RP, AP, fP, sP) {
        const SP = this.climbed;
        null !== SP && !AP && !fP && ++SP.heldWindows >= pP.heldWindows && (this.climbed = null, this.record(sP, PP, "held"), this.hooks.held(this.step)), AP ? (this.dropRun += JP, this.dropRunFpsSum += PP * JP, this.dropRunMasked ||= fP, fP || (this.dropRunClean += JP, this.dropRunCleanFpsSum += PP * JP)) : this.resetDropRun(), "hold" !== RP && (this.cleanRun = "rise" === RP ? this.cleanRun + 1 : 0), AP ? this.probeQuiet = 0 : fP || this.probeQuiet++;
        const GP = null !== this.climbed ? pP : zP;
        if (this.dropRun >= (this.dropRunMasked ? GP.maskedWindows : GP.dropWindows)) {
          const JP = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            RP = this.dropRunClean >= zP.dropWindows && JP < this.noGainFps[this.step] * xP.heavierShare;
          this.resetDropRun();
          const AP = this.climbed;
          return void(null !== AP ? (this.failUp(this.step, AP.from, PP, sP), this.climbed = AP.below) : this.step < this.lowest && (RP || this.waitOver(sP)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: JP,
            early: !this.waitOver(sP),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, JP, sP, "down")))
        }
        const lP = this.step - 1;
        lP < 0 || sP < this.upUntilMs[lP] || (this.cleanRun >= (this.climbing ? pP.climbWindows : pP.cleanWindows) ? this.tryUp(PP, sP, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= LP.windows && this.baseCount > 0 && sP >= this.probeUntilMs[lP] && this.tryUp(PP, sP, "probe"))
      }
      tryUp(PP, JP, RP) {
        const AP = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: AP,
          probe: "probe" === RP,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, PP, JP, RP)
      }
      probeBarMet(PP, JP) {
        return 0 === this.probeShare || 0 === JP || PP >= Math.min(JP, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const PP = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((PP, JP) => PP - JP)),
          JP = PP.length >> 1;
        return 0 === PP.length ? 0 : PP.length % 2 === 1 ? PP[JP] : (PP[JP - 1] + PP[JP]) / 2
      }
      waitOver(PP) {
        return !(0 === this.step && null !== this.noGain && PP < this.noGain.untilMs) && PP >= this.downUntilMs[this.step]
      }
      keptAfterDip(PP) {
        return this.keptFps[PP] > 0
      }
      keepDown(PP, JP, RP, AP, fP) {
        this.watchAt(this.step), this.keptFps[this.step] = AP;
        const sP = this.lenientUpFps[PP];
        sP > 0 && fP - this.lenientUpAtMs[PP] < pP.lenientFailMs && JP * pP.recoverGain >= sP && this.failTrial(PP, fP), this.downBackoffMs[PP] = 0, this.noGainFps[PP] = 0, this.record(fP, RP, "down_kept"), 0 === PP && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.jg(this.step)
      }
      noGainFrom(PP, JP, RP) {
        var AP, fP;
        let {
          from: sP,
          fromFps: SP,
          early: GP
        } = PP;
        const lP = 0 === sP && this.storesNoGain,
          wP = lP ? null !== (AP = null === (fP = this.noGain) || void 0 === fP ? void 0 : fP.backoffMs) && void 0 !== AP ? AP : 0 : this.downBackoffMs[sP],
          IP = 0 === wP ? XP : GP ? wP : Math.min(2 * wP, oP),
          gP = Math.max(SP, JP);
        this.downBackoffMs[sP] = IP, this.downUntilMs[sP] = RP + IP, this.noGainFps[sP] = gP, lP && (this.noGain = {
          untilMs: RP + IP,
          backoffMs: IP,
          fps: gP
        }, this.hooks.noGain(this.noGain)), this.watchAt(sP), this.setStep(sP, JP, RP, "no_gain")
      }
      spoilTrial(PP, JP, RP) {
        PP.probe && (this.probeUntilMs[this.step] = RP + pP.failWaitsMs[0]), this.watchAt(PP.from), this.setStep(PP.from, JP, RP, "spoiled")
      }
      failTrialOf(PP, JP, RP) {
        if (!PP.probe) return void this.failUp(this.step, PP.from, JP, RP);
        const AP = pP.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = RP + AP[Math.min(++this.probeFailures[this.step], AP.length) - 1], this.watchAt(PP.from), this.setStep(PP.from, JP, RP, "up_failed")
      }
      failUp(PP, JP, RP, AP) {
        this.failTrial(PP, AP), this.watchAt(JP), this.setStep(JP, RP, AP, "up_failed")
      }
      failTrial(PP, JP) {
        this.climbing = !1, this.lenientUpFps[PP] = 0;
        const RP = pP.failWaitsMs;
        this.upUntilMs[PP] = JP + RP[Math.min(++this.upFailures[PP], RP.length) - 1], this.hooks.upFailed(PP)
      }
      watchAt(PP) {
        this.phase = {
          kind: "watch"
        }, this.climbed = PP === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(PP, JP, RP, AP) {
        const fP = PP !== this.step;
        fP && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = PP, this.record(RP, JP, AP), fP && (this.slowStartMs = -1, this.resized(RP), this.hooks.changed(PP))
      }
      record(PP, JP, RP) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: PP,
          step: this.step,
          fps: Math.round(10 * JP) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: RP
        })
      }
    }
    var cP = RP(37015),
      FP = RP(4490),
      kP = RP(5295),
      qP = RP(37023);
    const eP = "autoGraphics",
      dP = "autoGraphicsProbe",
      KP = 6048e5,
      BP = "startScale";

    function QP() {
      return (0, lP.P)(fP.e.get("clientEscMenuOptions").pixelScale) * (0, lP.M)()
    }

    function CP() {
      const PP = QP(),
        JP = (0, lP.w)(PP);
      return (0, gP.e)() ? function(PP, JP) {
        const RP = wJ(PP, JP) + 1;
        return PP.slice(RP < PP.length ? RP : 0)
      }(JP, PP) : null === (0, gP.h)() ? JP : JP.slice(wJ(JP, PP))
    }
    let MP = null;

    function UP() {
      if (null === MP) {
        const PP = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: JP,
            weakKeepShare: RP
          } = wP.b.probe;
        if (null === PP) MP = {
          share: (0, IP.e)() ? RP : 0,
          byUrl: !1
        };
        else {
          const AP = Number(PP),
            fP = 1 === AP ? (0, FP.i)() ? RP : JP : AP > .5 && AP < 1 ? AP : 0;
          0 !== AP && 0 === fP && console.warn(`?stepProbe=${PP} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), MP = {
            share: fP,
            byUrl: fP > 0
          }
        }
      }
      return MP
    }

    function tP() {
      return UP().share
    }

    function bP() {
      return UP().byUrl ? dP : eP
    }

    function VP() {
      const PP = jP.h.getItem(bP());
      return "object" !== typeof PP || null === PP || "string" !== typeof PP.gpu ? null : PP
    }

    function EP(PP) {
      return {
        untilEpochMs: Date.now() + (PP.untilMs - performance.now()),
        backoffMs: PP.backoffMs,
        fps: PP.fps
      }
    }

    function uP(PP) {
      return void 0 === PP || "number" !== typeof PP.fps ? null : {
        untilMs: performance.now() + (PP.untilEpochMs - Date.now()),
        backoffMs: PP.backoffMs,
        fps: PP.fps
      }
    }
    let PJ = null;

    function JJ() {
      if (null === PJ) {
        const PP = new URLSearchParams(window.location.search).get("msaa");
        PJ = fP.e.get("clientEscMenuOptions").antiAliasing && ("0" === PP || "1" !== PP && !(0, GP.g)("antiAliasing") && (0, FP.i)())
      }
      return PJ
    }

    function RJ(PP) {
      const JP = "number" === typeof PP ? Date.now() - PP : -1;
      return JP >= 0 && JP < KP
    }
    let AJ = null;

    function fJ() {
      return AJ ??= (0, sP.getDeviceDefaultPixelScale)(), sJ(AJ)
    }

    function sJ(PP) {
      const JP = fP.e.get("clientEscMenuOptions");
      return JP.pixelSmoothing && !(0, GP.g)("pixelScale") && JP.pixelScale === PP
    }
    let SJ = null,
      GJ = 0;

    function lJ() {
      if (null === SJ || GJ !== QP()) {
        var PP;
        GJ = QP();
        const JP = Number(null !== (PP = new URLSearchParams(window.location.search).get(BP)) && void 0 !== PP ? PP : ""),
          RP = CP();
        if (JP > 0 && JP <= 1) SJ = (0, lP.G)(RP, RP[0] / JP);
        else {
          const PP = VP(),
            JP = wJ(RP, QP()),
            AP = !(0, FP.s)() && RJ(null === PP || void 0 === PP ? void 0 : PP.heldAt) && (null === PP || void 0 === PP ? void 0 : PP.heldTarget) === QP() ? null === PP || void 0 === PP ? void 0 : PP.heldN : void 0;
          SJ = "number" === typeof AP ? Math.min(JP, (0, lP.G)(RP, AP)) : JP
        }
      }
      return SJ
    }

    function wJ(PP, JP) {
      return (0, lP.G)(PP, (0, lP.I)(JP))
    }

    function IJ(PP, JP, RP) {
      const AP = PP.length - 1;
      return !(0, sP.isMobile)() || tP() > 0 && ((0, FP.i)() || (0, IP.e)()) ? AP : Math.min(AP, Math.max(RP, wJ(PP, JP) + wP.b.pixels.mobileRungsBelowStart))
    }

    function gJ(PP, JP) {
      var RP;
      const AP = JP.indexOf(null !== (RP = PP.failedUpN) && void 0 !== RP ? RP : -1);
      return AP >= 0 && RJ(PP.failedUpAt) ? {
        step: AP,
        untilMs: performance.now() + wP.b.stepUp.failWaitsMs[0]
      } : null
    }
    let jJ = null,
      vJ = !1,
      yJ = "";
    const zJ = new Set;

    function pJ() {
      for (const PP of zJ) PP()
    }

    function xJ() {
      return vJ ? null : (mJ(), null === jJ ? (null !== AJ || null !== (0, sP.peekGpuVendor)() ? fJ() : sJ(1)) ? lJ() : null : fJ() ? jJ.currentStep() : null)
    }

    function LJ() {
      const PP = xJ();
      if (null === PP) return null;
      const JP = CP(),
        RP = JP[Math.min(PP, JP.length - 1)];
      return RP === HJ() ? null : RP
    }

    function HJ() {
      return (0, lP.A)(fP.e.get("clientEscMenuOptions").pixelScale, (0, lP.M)())
    }

    function ZJ() {
      if (!(0, gP.e)()) return HJ();
      const PP = CP();
      return PP[wJ(PP, QP())]
    }

    function nJ() {
      const PP = null === jJ ? null : LJ();
      return null !== PP && PP !== ZJ()
    }

    function DJ() {
      const PP = null === jJ ? null : LJ();
      return null !== PP && PP > ZJ()
    }

    function TJ() {
      pJ()
    }

    function hJ(PP) {
      return zJ.add(PP), () => {
        zJ.delete(PP)
      }
    }

    function aJ(PP, JP, RP) {
      var fP;
      if (null !== jJ || vJ || (0, FP.s)()) return;
      const sP = (0, cP.c)(PP, JP, RP);
      null !== sP && ((0, FP.u)(sP.vendor), "" !== sP.renderer && (0, AP.s)(sP.vendor, sP.renderer)), yJ = `${PP}:${(null===sP||void 0===sP?void 0:sP.renderer)||(null===sP||void 0===sP?void 0:sP.vendor)||""}`, (null === (fP = VP()) || void 0 === fP ? void 0 : fP.gpu) !== yJ && (jP.h.setItem(bP(), {
        gpu: yJ
      }), SJ = null), WJ(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var PP;
          null === (PP = jJ) || void 0 === PP || PP.hidden()
        } catch (JP) {
          kJ(), console.error("The quality steps stopped", JP)
        }
      }))
    }
    let YJ = 0,
      iJ = !0;

    function WJ() {
      var PP;
      const JP = null !== (PP = VP()) && void 0 !== PP ? PP : {
          gpu: yJ
        },
        RP = CP();
      YJ = QP();
      const AP = lJ();
      iJ = RP[0] === (0, lP.w)(YJ)[0] && null === (0, gP.h)(), jJ = new NP({
          changed: pJ,
          jg: () => {
            OJ({
              heldN: void 0
            })
          },
          held: PP => {
            var JP;
            const RP = CP()[PP],
              AP = {
                heldN: RP,
                heldAt: Date.now(),
                heldTarget: QP()
              };
            (null === (JP = VP()) || void 0 === JP ? void 0 : JP.failedUpN) === RP && (AP.failedUpN = void 0), OJ(AP)
          },
          upFailed: PP => {
            OJ({
              failedUpN: CP()[PP],
              failedUpAt: Date.now()
            })
          },
          noGain: PP => {
            OJ({
              noGain: null === PP ? void 0 : EP(PP)
            })
          }
        }, {
          lowest: IJ(RP, YJ, AP),
          startStep: AP,
          noGain: iJ ? uP(JP.noGain) : null,
          storesNoGain: iJ,
          upWait: gJ(JP, RP),
          probeShare: tP(),
          fpsCap: (0, gP.h)()
        }),
        function(PP) {
          const JP = {
            get step() {
              return PP.currentStep()
            },
            get n() {
              var PP;
              return null !== (PP = LJ()) && void 0 !== PP ? PP : HJ()
            },
            get scale() {
              var PP;
              return (0, lP.w)(QP())[0] / (null !== (PP = LJ()) && void 0 !== PP ? PP : HJ())
            },
            get msaaOff() {
              return JJ()
            },
            get probeShare() {
              return tP()
            },
            log: PP.log,
            windows: PP.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: JP,
            configurable: !0
          })
        }(jJ), pJ()
    }

    function mJ() {
      null !== jJ && QP() !== YJ && (SJ = null, WJ())
    }

    function OJ(PP) {
      jP.h.setItem(bP(), {
        ...VP(),
        ...PP,
        gpu: yJ
      })
    }
    let rJ = 0,
      XJ = 0,
      oJ = 0,
      NJ = !1;

    function cJ() {
      rJ++
    }

    function FJ(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      mJ(), null !== jJ && (PP - oJ >= 1e3 && (NJ = rJ - XJ > wP.b.sceneChange.meshesPerSecond, XJ = rJ, oJ = PP), qP.d.isHeld() || kP.e.isHeld() ? jJ.paused(PP) : jJ.frame(PP, JP, RP && !document.hidden && fJ(), NJ || AP > 0 || (0, SP.n)()))
    }

    function kJ() {
      if (!vJ) {
        vJ = !0, null !== jJ && (jJ = null, iJ && OJ({
          noGain: void 0
        }));
        try {
          pJ()
        } catch (PP) {
          console.error("The quality steps' resize to the player's n failed", PP)
        }
      }
    }

    function qJ() {
      var PP;
      null === (PP = jJ) || void 0 === PP || PP.resized(performance.now())
    }
  },
  37015: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(115),
      fP = RP(825);

    function sP(PP, JP, RP) {
      if ("webgpu" === PP) return RP ? ((0, AP.seedGpuVendor)(RP), {
        vendor: RP,
        renderer: ""
      }) : null;
      try {
        const RP = function(PP, JP) {
          if ("transferControlToOffscreen" in JP) return "webgl" === PP ? JP.getContext("webgl2") : JP.getContext("webgl");
          return JP.getContext("webgl2")
        }(PP, JP);
        "webgl" === PP && RP && (0, fP.F)(RP);
        const sP = null === RP || void 0 === RP ? void 0 : RP.getExtension("WEBGL_debug_renderer_info");
        if (RP && sP) {
          const PP = String(RP.getParameter(sP.UNMASKED_VENDOR_WEBGL)),
            JP = String(RP.getParameter(sP.UNMASKED_RENDERER_WEBGL));
          return (0, AP.seedGpuVendor)(PP), (0, fP.L)(PP, JP), {
            vendor: PP,
            renderer: JP
          }
        }
        RP && (0, fP.L)(String(RP.getParameter(RP.VENDOR)), String(RP.getParameter(RP.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);