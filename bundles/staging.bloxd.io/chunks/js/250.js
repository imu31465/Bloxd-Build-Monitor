export const id = 250;
export const ids = [250];
export const modules = {
  37328: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => nn,
      f: () => wn,
      i: () => Sn,
      j: () => In,
      m: () => Un,
      q: () => Rn,
      t: () => gn,
      v: () => Jn,
      x: () => bn,
      B: () => kn,
      E: () => Zn
    });
    var tN = eN(921),
      ON = eN(21),
      VN = eN(125),
      uN = eN(2004),
      KN = eN(6382),
      HN = eN(5421),
      FN = eN(5425),
      fN = eN(5521),
      rN = eN(5516),
      dN = eN(40);
    const {
      windows: LN,
      target: BN,
      stepDown: jN,
      stepUp: TN,
      noGain: hN,
      probe: RN
    } = FN.b, XN = 1e3 / 60 * 1.08, YN = 1e3 / 55, gN = 1e3 / 45, JN = 1e3 / 30 * .92, iN = 1e3 / 30 * 1.08;
    class wN {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(NN, nN) {
        const eN = NN - this.lastMs;
        this.lastMs = NN;
        const tN = function(NN) {
          if (NN <= 0 || NN > 100) return -1;
          if (NN <= XN) return 0;
          if (NN >= YN && NN <= gN) return 1;
          return NN >= JN && NN <= iN ? 2 : -1
        }(eN);
        0 === tN && 2 === this.runBand && nN && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), tN !== this.runBand && (this.runBand = tN, this.runLength = 0), tN < 0 || ++this.runLength < 3 || (0 === tN ? this.votes60++ : 1 === tN ? (this.votesMid++, this.sumMidMs += eN) : (this.votes30++, nN && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function ZN(NN, nN, eN) {
      const {
        fast: tN,
        masked: ON,
        longFrame: VN,
        paced: uN
      } = NN;
      return !VN && (tN && !uN || nN) ? ON && !eN ? "hold" : "rise" : ON ? NN.dropping ? "break" : "hold" : (VN ? tN || nN : tN && !eN) ? "hold" : "break"
    }
    const bN = LN.windowMs,
      GN = LN.settleMs,
      sN = LN.graceMs,
      cN = LN.minIntervals,
      oN = 1e3 * cN / bN,
      yN = Math.floor(1e4 / bN),
      CN = hN.backoffMs,
      MN = hN.maxMs;
    class DN {
      constructor(NN, nN) {
        let {
          lowest: eN,
          startStep: tN = 0,
          noGain: ON = null,
          storesNoGain: VN = !0,
          upWait: uN = null,
          probeShare: KN = 0,
          fpsCap: HN = null
        } = nN;
        this.hooks = NN, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(RN.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new wN, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(BN.maxFps, null !== HN && void 0 !== HN ? HN : BN.maxFps), this.lastTargetFps = this.maxFps, this.lowest = eN, this.probeShare = KN, this.step = Math.min(tN, eN), this.storesNoGain = VN, this.noGain = VN ? ON : null, this.climbing = this.step > 0;
        const FN = eN + 1;
        this.downUntilMs = new Array(FN).fill(0), this.downBackoffMs = new Array(FN).fill(0), this.noGainFps = new Array(FN).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(FN).fill(0), this.lenientUpFps = new Array(FN).fill(0), this.lenientUpAtMs = new Array(FN).fill(0), this.upFailures = new Array(FN).fill(0), this.upUntilMs = new Array(FN).fill(0), this.probeFailures = new Array(FN).fill(0), this.probeUntilMs = new Array(FN).fill(0), null !== uN && uN.step >= 0 && uN.step < FN && (this.upUntilMs[uN.step] = uN.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(NN, eN && !tN), !eN) return void this.leave(NN);
        const ON = NN - this.lastFrameMs,
          VN = this.resizeStall(NN);
        if (ON > 2e3 && !VN && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = NN, this.quietUntilMs = Math.max(this.quietUntilMs, NN + sN), this.graceUntilMs = NN + sN, this.windowStartMs = -1, void(this.slowStartMs = -1);
        ON > 500 && (this.hitch(NN), VN && (this.slowStartMs = -1)), this.lastFrameMs = NN, NN >= this.quietUntilMs && this.countWindow(NN, nN, tN) || nN && NN >= this.graceUntilMs && this.countSlow(NN, tN)
      }
      countWindow(NN, nN, eN) {
        if (this.windowStartMs < 0) return !!nN && (this.windowStartMs = NN, this.lastDrawnMs = NN, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = eN, !1);
        if (this.windowMasked ||= eN, !nN) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, NN - this.lastDrawnMs), this.lastDrawnMs = NN;
        const tN = NN - this.windowStartMs;
        if (tN < bN) return !1;
        const ON = this.windowIntervals,
          VN = 1e3 * ON / tN,
          uN = this.windowHeld,
          KN = this.windowMaxIntervalMs,
          HN = this.windowMasked;
        if (this.windowStartMs = -1, ON < cN) return !1;
        this.slowStartMs = -1;
        const FN = this.targetFps();
        return this.decide(VN, 1, {
          fast: VN >= FN * BN.cleanShare,
          dropping: VN < FN * BN.dropShare,
          masked: HN,
          longFrame: KN > BN.cleanMaxIntervalMs,
          paced: uN > BN.maxHeldFrames && VN < .999 * FN
        }, NN), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(NN, nN) {
        if (this.slowStartMs < 0) return this.slowStartMs = NN, this.slowIntervals = 0, void(this.slowMasked = nN);
        this.slowMasked ||= nN, this.slowIntervals++;
        const eN = NN - this.slowStartMs;
        if (eN < 1e4) return;
        const tN = 1e3 * this.slowIntervals / eN,
          ON = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(NN, nN), tN < oN && (this.windowStartMs = -1, this.decide(tN, yN, {
          fast: !1,
          dropping: !0,
          masked: ON,
          longFrame: !1,
          paced: !1
        }, NN))
      }
      resizeStall(NN) {
        return this.lastFrameMs - this.resizedMs <= GN && NN - this.lastFrameMs <= 15e3
      }
      paused(NN) {
        this.refresh.frame(NN, !1), NN - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, NN + sN), this.graceUntilMs = NN + sN), this.lastFrameMs = NN, this.slowStartMs = -1, this.hitch(NN)
      }
      resized(NN) {
        this.resizedMs = NN, this.hitch(NN)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(NN) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(NN))
      }
      hitch(NN) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, NN + GN)
      }
      left(NN) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const nN = this.phase;
        "watch" !== nN.kind && (this.phase = {
          kind: "watch"
        }, "down" === nN.kind && (this.downUntilMs[nN.from] = NN + CN, this.noGainFps[nN.from] = 0, 0 === nN.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, NN + CN)
        })), this.setStep(nN.from, 0, NN, "left"), "up" === nN.kind && (this.climbed = nN.fromClimbed))
      }
      decide(NN, nN, eN, tN) {
        const {
          dropping: ON,
          masked: VN
        } = eN;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: tN,
          step: this.step,
          fps: Math.round(10 * NN) / 10,
          windows: nN,
          masked: VN,
          dropping: ON
        });
        const uN = this.phase;
        switch (uN.kind) {
          case "watch": {
            VN || 1 !== nN || (this.baseFps[this.baseNext] = NN, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const uN = !ON && this.keptAfterDip(this.step) && NN >= this.keptFps[this.step] * TN.recoverGain;
            return void this.watch(NN, nN, ZN(eN, uN, !1), ON, VN, tN)
          }
          case "down": {
            if (uN.judged += nN, uN.fpsSum += NN * nN, uN.minFps = Math.min(uN.minFps, NN), VN || (uN.clean += nN, uN.cleanFpsSum += NN * nN, uN.cleanMinFps = Math.min(uN.cleanMinFps, NN)), uN.judged < jN.judgeWindows) return;
            const eN = uN.clean > 0 ? uN.cleanFpsSum / uN.clean : uN.fpsSum / uN.judged;
            if (eN >= uN.fromFps * jN.keepGain) {
              const NN = uN.clean > 0 ? uN.cleanMinFps : uN.minFps;
              this.keepDown(uN.from, uN.fromFps, eN, Math.min(NN, uN.fromFps * jN.keepGain), tN)
            } else this.noGainFrom(uN, eN, tN);
            return
          }
          case "up": {
            const nN = this.keptAfterDip(uN.from),
              KN = ZN(eN, nN && !ON, !0);
            if ("hold" === KN && (uN.maskedHolds += VN ? 1 : 0, ++uN.holds <= TN.trialHoldWindows)) return;
            if ("rise" !== KN) return VN || "hold" === KN && uN.maskedHolds > 0 ? this.spoilTrial(uN, NN, tN) : this.failTrialOf(uN, NN, tN), void(this.climbed = uN.fromClimbed);
            if (uN.fpsSum += NN, VN || (uN.cleanJudged++, uN.cleanFpsSum += NN), ++uN.judged >= TN.trialWindows) {
              const eN = uN.cleanJudged > 0,
                ON = eN ? uN.cleanFpsSum / uN.cleanJudged : uN.fpsSum / uN.judged;
              if (nN && !this.probeBarMet(ON, uN.baseFps)) return eN ? this.failTrialOf(uN, NN, tN) : this.spoilTrial(uN, NN, tN), void(this.climbed = uN.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: uN.from,
                heldWindows: 0,
                below: uN.fromClimbed
              }, this.lenientUpFps[this.step] = nN ? uN.fpsSum / uN.judged : 0, this.lenientUpAtMs[this.step] = tN, this.record(tN, NN, "up_kept")
            }
            return
          }
        }
      }
      watch(NN, nN, eN, tN, ON, VN) {
        const uN = this.climbed;
        null !== uN && !tN && !ON && ++uN.heldWindows >= TN.heldWindows && (this.climbed = null, this.record(VN, NN, "held"), this.hooks.held(this.step)), tN ? (this.dropRun += nN, this.dropRunFpsSum += NN * nN, this.dropRunMasked ||= ON, ON || (this.dropRunClean += nN, this.dropRunCleanFpsSum += NN * nN)) : this.resetDropRun(), "hold" !== eN && (this.cleanRun = "rise" === eN ? this.cleanRun + 1 : 0), tN ? this.probeQuiet = 0 : ON || this.probeQuiet++;
        const KN = null !== this.climbed ? TN : jN;
        if (this.dropRun >= (this.dropRunMasked ? KN.maskedWindows : KN.dropWindows)) {
          const nN = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            eN = this.dropRunClean >= jN.dropWindows && nN < this.noGainFps[this.step] * hN.heavierShare;
          this.resetDropRun();
          const tN = this.climbed;
          return void(null !== tN ? (this.failUp(this.step, tN.from, NN, VN), this.climbed = tN.below) : this.step < this.lowest && (eN || this.waitOver(VN)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: nN,
            early: !this.waitOver(VN),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, nN, VN, "down")))
        }
        const HN = this.step - 1;
        HN < 0 || VN < this.upUntilMs[HN] || (this.cleanRun >= (this.climbing ? TN.climbWindows : TN.cleanWindows) ? this.tryUp(NN, VN, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= RN.windows && this.baseCount > 0 && VN >= this.probeUntilMs[HN] && this.tryUp(NN, VN, "probe"))
      }
      tryUp(NN, nN, eN) {
        const tN = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: tN,
          probe: "probe" === eN,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, NN, nN, eN)
      }
      probeBarMet(NN, nN) {
        return 0 === this.probeShare || 0 === nN || NN >= Math.min(nN, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const NN = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((NN, nN) => NN - nN)),
          nN = NN.length >> 1;
        return 0 === NN.length ? 0 : NN.length % 2 === 1 ? NN[nN] : (NN[nN - 1] + NN[nN]) / 2
      }
      waitOver(NN) {
        return !(0 === this.step && null !== this.noGain && NN < this.noGain.untilMs) && NN >= this.downUntilMs[this.step]
      }
      keptAfterDip(NN) {
        return this.keptFps[NN] > 0
      }
      keepDown(NN, nN, eN, tN, ON) {
        this.watchAt(this.step), this.keptFps[this.step] = tN;
        const VN = this.lenientUpFps[NN];
        VN > 0 && ON - this.lenientUpAtMs[NN] < TN.lenientFailMs && nN * TN.recoverGain >= VN && this.failTrial(NN, ON), this.downBackoffMs[NN] = 0, this.noGainFps[NN] = 0, this.record(ON, eN, "down_kept"), 0 === NN && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.jr(this.step)
      }
      noGainFrom(NN, nN, eN) {
        var tN, ON;
        let {
          from: VN,
          fromFps: uN,
          early: KN
        } = NN;
        const HN = 0 === VN && this.storesNoGain,
          FN = HN ? null !== (tN = null === (ON = this.noGain) || void 0 === ON ? void 0 : ON.backoffMs) && void 0 !== tN ? tN : 0 : this.downBackoffMs[VN],
          fN = 0 === FN ? CN : KN ? FN : Math.min(2 * FN, MN),
          rN = Math.max(uN, nN);
        this.downBackoffMs[VN] = fN, this.downUntilMs[VN] = eN + fN, this.noGainFps[VN] = rN, HN && (this.noGain = {
          untilMs: eN + fN,
          backoffMs: fN,
          fps: rN
        }, this.hooks.noGain(this.noGain)), this.watchAt(VN), this.setStep(VN, nN, eN, "no_gain")
      }
      spoilTrial(NN, nN, eN) {
        NN.probe && (this.probeUntilMs[this.step] = eN + TN.failWaitsMs[0]), this.watchAt(NN.from), this.setStep(NN.from, nN, eN, "spoiled")
      }
      failTrialOf(NN, nN, eN) {
        if (!NN.probe) return void this.failUp(this.step, NN.from, nN, eN);
        const tN = TN.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = eN + tN[Math.min(++this.probeFailures[this.step], tN.length) - 1], this.watchAt(NN.from), this.setStep(NN.from, nN, eN, "up_failed")
      }
      failUp(NN, nN, eN, tN) {
        this.failTrial(NN, tN), this.watchAt(nN), this.setStep(nN, eN, tN, "up_failed")
      }
      failTrial(NN, nN) {
        this.climbing = !1, this.lenientUpFps[NN] = 0;
        const eN = TN.failWaitsMs;
        this.upUntilMs[NN] = nN + eN[Math.min(++this.upFailures[NN], eN.length) - 1], this.hooks.upFailed(NN)
      }
      watchAt(NN) {
        this.phase = {
          kind: "watch"
        }, this.climbed = NN === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(NN, nN, eN, tN) {
        const ON = NN !== this.step;
        ON && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = NN, this.record(eN, nN, tN), ON && (this.slowStartMs = -1, this.resized(eN), this.hooks.changed(NN))
      }
      record(NN, nN, eN) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: NN,
          step: this.step,
          fps: Math.round(10 * nN) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: eN
        })
      }
    }
    var pN = eN(37330),
      vN = eN(2883),
      IN = eN(5600),
      SN = eN(37335);
    const kN = "autoGraphics",
      UN = "autoGraphicsProbe",
      QN = 6048e5,
      lN = "startScale";

    function xN() {
      return (0, HN.K)(ON.d.get("clientEscMenuOptions").pixelScale) * (0, HN.F)()
    }

    function aN() {
      const NN = xN(),
        nN = (0, HN.s)(NN);
      return (0, rN.c)() ? function(NN, nN) {
        const eN = Fn(NN, nN) + 1;
        return NN.slice(eN < NN.length ? eN : 0)
      }(nN, NN) : null === (0, rN.k)() ? nN : nN.slice(Fn(nN, NN))
    }
    let PN = null;

    function EN() {
      if (null === PN) {
        const NN = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: nN,
            weakKeepShare: eN
          } = FN.b.probe;
        if (null === NN) PN = {
          share: (0, fN.g)() ? eN : 0,
          byUrl: !1
        };
        else {
          const tN = Number(NN),
            ON = 1 === tN ? (0, vN.i)() ? eN : nN : tN > .5 && tN < 1 ? tN : 0;
          0 !== tN && 0 === ON && console.warn(`?stepProbe=${NN} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), PN = {
            share: ON,
            byUrl: ON > 0
          }
        }
      }
      return PN
    }

    function mN() {
      return EN().share
    }

    function WN() {
      return EN().byUrl ? UN : kN
    }

    function zN() {
      const NN = dN.h.getItem(WN());
      return "object" !== typeof NN || null === NN || "string" !== typeof NN.gpu ? null : NN
    }

    function qN(NN) {
      return {
        untilEpochMs: Date.now() + (NN.untilMs - performance.now()),
        backoffMs: NN.backoffMs,
        fps: NN.fps
      }
    }

    function AN(NN) {
      return void 0 === NN || "number" !== typeof NN.fps ? null : {
        untilMs: performance.now() + (NN.untilEpochMs - Date.now()),
        backoffMs: NN.backoffMs,
        fps: NN.fps
      }
    }
    let Nn = null;

    function nn() {
      if (null === Nn) {
        const NN = new URLSearchParams(window.location.search).get("msaa");
        Nn = ON.d.get("clientEscMenuOptions").antiAliasing && ("0" === NN || "1" !== NN && !(0, KN.i)("antiAliasing") && (0, vN.i)())
      }
      return Nn
    }

    function en(NN) {
      const nN = "number" === typeof NN ? Date.now() - NN : -1;
      return nN >= 0 && nN < QN
    }
    let tn = null;

    function On() {
      return tn ??= (0, VN.getDeviceDefaultPixelScale)(), Vn(tn)
    }

    function Vn(NN) {
      const nN = ON.d.get("clientEscMenuOptions");
      return nN.pixelSmoothing && !(0, KN.i)("pixelScale") && nN.pixelScale === NN
    }
    let un = null,
      Kn = 0;

    function Hn() {
      if (null === un || Kn !== xN()) {
        var NN;
        Kn = xN();
        const nN = Number(null !== (NN = new URLSearchParams(window.location.search).get(lN)) && void 0 !== NN ? NN : ""),
          eN = aN();
        if (nN > 0 && nN <= 1) un = (0, HN.A)(eN, eN[0] / nN);
        else {
          const NN = zN(),
            nN = Fn(eN, xN()),
            tN = !(0, vN.q)() && en(null === NN || void 0 === NN ? void 0 : NN.heldAt) && (null === NN || void 0 === NN ? void 0 : NN.heldTarget) === xN() ? null === NN || void 0 === NN ? void 0 : NN.heldN : void 0;
          un = "number" === typeof tN ? Math.min(nN, (0, HN.A)(eN, tN)) : nN
        }
      }
      return un
    }

    function Fn(NN, nN) {
      return (0, HN.A)(NN, (0, HN.B)(nN))
    }

    function fn(NN, nN, eN) {
      const tN = NN.length - 1;
      return !(0, VN.isMobile)() || mN() > 0 && ((0, vN.i)() || (0, fN.g)()) ? tN : Math.min(tN, Math.max(eN, Fn(NN, nN) + FN.b.pixels.mobileRungsBelowStart))
    }

    function rn(NN, nN) {
      var eN;
      const tN = nN.indexOf(null !== (eN = NN.failedUpN) && void 0 !== eN ? eN : -1);
      return tN >= 0 && en(NN.failedUpAt) ? {
        step: tN,
        untilMs: performance.now() + FN.b.stepUp.failWaitsMs[0]
      } : null
    }
    let dn = null,
      Ln = !1,
      Bn = "";
    const jn = new Set;

    function Tn() {
      for (const NN of jn) NN()
    }

    function hn() {
      return Ln ? null : (yn(), null === dn ? (null !== tn || null !== (0, VN.peekGpuVendor)() ? On() : Vn(1)) ? Hn() : null : On() ? dn.currentStep() : null)
    }

    function Rn() {
      const NN = hn();
      if (null === NN) return null;
      const nN = aN(),
        eN = nN[Math.min(NN, nN.length - 1)];
      return eN === Xn() ? null : eN
    }

    function Xn() {
      return (0, HN.v)(ON.d.get("clientEscMenuOptions").pixelScale, (0, HN.F)())
    }

    function Yn() {
      if (!(0, rN.c)()) return Xn();
      const NN = aN();
      return NN[Fn(NN, xN())]
    }

    function gn() {
      const NN = null === dn ? null : Rn();
      return null !== NN && NN !== Yn()
    }

    function Jn() {
      const NN = null === dn ? null : Rn();
      return null !== NN && NN > Yn()
    }

    function wn() {
      Tn()
    }

    function Zn(NN) {
      return jn.add(NN), () => {
        jn.delete(NN)
      }
    }

    function bn(NN, nN, eN) {
      var ON;
      if (null !== dn || Ln || (0, vN.q)()) return;
      const VN = (0, pN.e)(NN, nN, eN);
      null !== VN && ((0, vN.s)(VN.vendor), "" !== VN.renderer && (0, tN.v)(VN.vendor, VN.renderer)), Bn = `${NN}:${(null===VN||void 0===VN?void 0:VN.renderer)||(null===VN||void 0===VN?void 0:VN.vendor)||""}`, (null === (ON = zN()) || void 0 === ON ? void 0 : ON.gpu) !== Bn && (dN.h.setItem(WN(), {
        gpu: Bn
      }), un = null), cn(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var NN;
          null === (NN = dn) || void 0 === NN || NN.hidden()
        } catch (nN) {
          kn(), console.error("The quality steps stopped", nN)
        }
      }))
    }
    let Gn = 0,
      sn = !0;

    function cn() {
      var NN;
      const nN = null !== (NN = zN()) && void 0 !== NN ? NN : {
          gpu: Bn
        },
        eN = aN();
      Gn = xN();
      const tN = Hn();
      sn = eN[0] === (0, HN.s)(Gn)[0] && null === (0, rN.k)(), dn = new DN({
          changed: Tn,
          jr: () => {
            Cn({
              heldN: void 0
            })
          },
          held: NN => {
            var nN;
            const eN = aN()[NN],
              tN = {
                heldN: eN,
                heldAt: Date.now(),
                heldTarget: xN()
              };
            (null === (nN = zN()) || void 0 === nN ? void 0 : nN.failedUpN) === eN && (tN.failedUpN = void 0), Cn(tN)
          },
          upFailed: NN => {
            Cn({
              failedUpN: aN()[NN],
              failedUpAt: Date.now()
            })
          },
          noGain: NN => {
            Cn({
              noGain: null === NN ? void 0 : qN(NN)
            })
          }
        }, {
          lowest: fn(eN, Gn, tN),
          startStep: tN,
          noGain: sn ? AN(nN.noGain) : null,
          storesNoGain: sn,
          upWait: rn(nN, eN),
          probeShare: mN(),
          fpsCap: (0, rN.k)()
        }),
        function(NN) {
          const nN = {
            get step() {
              return NN.currentStep()
            },
            get n() {
              var NN;
              return null !== (NN = Rn()) && void 0 !== NN ? NN : Xn()
            },
            get scale() {
              var NN;
              return (0, HN.s)(xN())[0] / (null !== (NN = Rn()) && void 0 !== NN ? NN : Xn())
            },
            get msaaOff() {
              return nn()
            },
            get probeShare() {
              return mN()
            },
            log: NN.log,
            windows: NN.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: nN,
            configurable: !0
          })
        }(dn), Tn()
    }

    function yn() {
      null !== dn && xN() !== Gn && (un = null, cn())
    }

    function Cn(NN) {
      dN.h.setItem(WN(), {
        ...zN(),
        ...NN,
        gpu: Bn
      })
    }
    let Mn = 0,
      Dn = 0,
      pn = 0,
      vn = !1;

    function In() {
      Mn++
    }

    function Sn(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      yn(), null !== dn && (NN - pn >= 1e3 && (vn = Mn - Dn > FN.b.sceneChange.meshesPerSecond, Dn = Mn, pn = NN), SN.d.isHeld() || IN.e.isHeld() ? dn.paused(NN) : dn.frame(NN, nN, eN && !document.hidden && On(), vn || tN > 0 || (0, uN.s)()))
    }

    function kn() {
      if (!Ln) {
        Ln = !0, null !== dn && (dn = null, sn && Cn({
          noGain: void 0
        }));
        try {
          Tn()
        } catch (NN) {
          console.error("The quality steps' resize to the player's n failed", NN)
        }
      }
    }

    function Un() {
      var NN;
      null === (NN = dn) || void 0 === NN || NN.resized(performance.now())
    }
  },
  37330: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(125),
      ON = eN(812);

    function VN(NN, nN, eN) {
      if ("webgpu" === NN) return eN ? ((0, tN.seedGpuVendor)(eN), {
        vendor: eN,
        renderer: ""
      }) : null;
      try {
        const eN = function(NN, nN) {
          if ("transferControlToOffscreen" in nN) return "webgl" === NN ? nN.getContext("webgl2") : nN.getContext("webgl");
          return nN.getContext("webgl2")
        }(NN, nN);
        "webgl" === NN && eN && (0, ON.x)(eN);
        const VN = null === eN || void 0 === eN ? void 0 : eN.getExtension("WEBGL_debug_renderer_info");
        if (eN && VN) {
          const NN = String(eN.getParameter(VN.UNMASKED_VENDOR_WEBGL)),
            nN = String(eN.getParameter(VN.UNMASKED_RENDERER_WEBGL));
          return (0, tN.seedGpuVendor)(NN), (0, ON.B)(NN, nN), {
            vendor: NN,
            renderer: nN
          }
        }
        eN && (0, ON.B)(String(eN.getParameter(eN.VENDOR)), String(eN.getParameter(eN.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);