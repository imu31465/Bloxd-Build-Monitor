export const id = 263;
export const ids = [263];
export const modules = {
  37266: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => Vw,
      e: () => iw,
      h: () => tw,
      l: () => Iw,
      m: () => Hw,
      p: () => bw,
      s: () => Lw,
      t: () => Ew,
      w: () => jw,
      y: () => Qw,
      B: () => Kw
    });
    var dT = NT(918),
      yT = NT(26),
      rT = NT(120),
      xT = NT(2026),
      YT = NT(6450),
      GT = NT(5499),
      oT = NT(5504),
      VT = NT(5613),
      hT = NT(5606),
      mT = NT(46);
    const {
      windows: WT,
      target: BT,
      stepDown: FT,
      stepUp: RT,
      noGain: ST,
      probe: AT
    } = oT.e, DT = 1e3 / 60 * 1.08, MT = 1e3 / 55, uT = 1e3 / 45, fT = 1e3 / 30 * .92, kT = 1e3 / 30 * 1.08;
    class XT {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(TT, wT) {
        const NT = TT - this.lastMs;
        this.lastMs = TT;
        const dT = function(TT) {
          if (TT <= 0 || TT > 100) return -1;
          if (TT <= DT) return 0;
          if (TT >= MT && TT <= uT) return 1;
          return TT >= fT && TT <= kT ? 2 : -1
        }(NT);
        0 === dT && 2 === this.runBand && wT && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), dT !== this.runBand && (this.runBand = dT, this.runLength = 0), dT < 0 || ++this.runLength < 3 || (0 === dT ? this.votes60++ : 1 === dT ? (this.votesMid++, this.sumMidMs += NT) : (this.votes30++, wT && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function UT(TT, wT, NT) {
      const {
        fast: dT,
        masked: yT,
        longFrame: rT,
        paced: xT
      } = TT;
      return !rT && (dT && !xT || wT) ? yT && !NT ? "hold" : "rise" : yT ? TT.dropping ? "break" : "hold" : (rT ? dT || wT : dT && !NT) ? "hold" : "break"
    }
    const lT = WT.windowMs,
      bT = WT.settleMs,
      gT = WT.graceMs,
      eT = WT.minIntervals,
      LT = 1e3 * eT / lT,
      ET = Math.floor(1e4 / lT),
      iT = ST.backoffMs,
      cT = ST.maxMs;
    class KT {
      constructor(TT, wT) {
        let {
          lowest: NT,
          startStep: dT = 0,
          noGain: yT = null,
          storesNoGain: rT = !0,
          upWait: xT = null,
          probeShare: YT = 0,
          fpsCap: GT = null
        } = wT;
        this.hooks = TT, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(AT.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new XT, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(BT.maxFps, null !== GT && void 0 !== GT ? GT : BT.maxFps), this.lastTargetFps = this.maxFps, this.lowest = NT, this.probeShare = YT, this.step = Math.min(dT, NT), this.storesNoGain = rT, this.noGain = rT ? yT : null, this.climbing = this.step > 0;
        const oT = NT + 1;
        this.downUntilMs = new Array(oT).fill(0), this.downBackoffMs = new Array(oT).fill(0), this.noGainFps = new Array(oT).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(oT).fill(0), this.lenientUpFps = new Array(oT).fill(0), this.lenientUpAtMs = new Array(oT).fill(0), this.upFailures = new Array(oT).fill(0), this.upUntilMs = new Array(oT).fill(0), this.probeFailures = new Array(oT).fill(0), this.probeUntilMs = new Array(oT).fill(0), null !== xT && xT.step >= 0 && xT.step < oT && (this.upUntilMs[xT.step] = xT.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(TT, NT && !dT), !NT) return void this.leave(TT);
        const yT = TT - this.lastFrameMs,
          rT = this.resizeStall(TT);
        if (yT > 2e3 && !rT && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = TT, this.quietUntilMs = Math.max(this.quietUntilMs, TT + gT), this.graceUntilMs = TT + gT, this.windowStartMs = -1, void(this.slowStartMs = -1);
        yT > 500 && (this.hitch(TT), rT && (this.slowStartMs = -1)), this.lastFrameMs = TT, TT >= this.quietUntilMs && this.countWindow(TT, wT, dT) || wT && TT >= this.graceUntilMs && this.countSlow(TT, dT)
      }
      countWindow(TT, wT, NT) {
        if (this.windowStartMs < 0) return !!wT && (this.windowStartMs = TT, this.lastDrawnMs = TT, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = NT, !1);
        if (this.windowMasked ||= NT, !wT) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, TT - this.lastDrawnMs), this.lastDrawnMs = TT;
        const dT = TT - this.windowStartMs;
        if (dT < lT) return !1;
        const yT = this.windowIntervals,
          rT = 1e3 * yT / dT,
          xT = this.windowHeld,
          YT = this.windowMaxIntervalMs,
          GT = this.windowMasked;
        if (this.windowStartMs = -1, yT < eT) return !1;
        this.slowStartMs = -1;
        const oT = this.targetFps();
        return this.decide(rT, 1, {
          fast: rT >= oT * BT.cleanShare,
          dropping: rT < oT * BT.dropShare,
          masked: GT,
          longFrame: YT > BT.cleanMaxIntervalMs,
          paced: xT > BT.maxHeldFrames && rT < .999 * oT
        }, TT), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(TT, wT) {
        if (this.slowStartMs < 0) return this.slowStartMs = TT, this.slowIntervals = 0, void(this.slowMasked = wT);
        this.slowMasked ||= wT, this.slowIntervals++;
        const NT = TT - this.slowStartMs;
        if (NT < 1e4) return;
        const dT = 1e3 * this.slowIntervals / NT,
          yT = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(TT, wT), dT < LT && (this.windowStartMs = -1, this.decide(dT, ET, {
          fast: !1,
          dropping: !0,
          masked: yT,
          longFrame: !1,
          paced: !1
        }, TT))
      }
      resizeStall(TT) {
        return this.lastFrameMs - this.resizedMs <= bT && TT - this.lastFrameMs <= 15e3
      }
      paused(TT) {
        this.refresh.frame(TT, !1), TT - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, TT + gT), this.graceUntilMs = TT + gT), this.lastFrameMs = TT, this.slowStartMs = -1, this.hitch(TT)
      }
      resized(TT) {
        this.resizedMs = TT, this.hitch(TT)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(TT) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(TT))
      }
      hitch(TT) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, TT + bT)
      }
      left(TT) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const wT = this.phase;
        "watch" !== wT.kind && (this.phase = {
          kind: "watch"
        }, "down" === wT.kind && (this.downUntilMs[wT.from] = TT + iT, this.noGainFps[wT.from] = 0, 0 === wT.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, TT + iT)
        })), this.setStep(wT.from, 0, TT, "left"), "up" === wT.kind && (this.climbed = wT.fromClimbed))
      }
      decide(TT, wT, NT, dT) {
        const {
          dropping: yT,
          masked: rT
        } = NT;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: dT,
          step: this.step,
          fps: Math.round(10 * TT) / 10,
          windows: wT,
          masked: rT,
          dropping: yT
        });
        const xT = this.phase;
        switch (xT.kind) {
          case "watch": {
            rT || 1 !== wT || (this.baseFps[this.baseNext] = TT, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const xT = !yT && this.keptAfterDip(this.step) && TT >= this.keptFps[this.step] * RT.recoverGain;
            return void this.watch(TT, wT, UT(NT, xT, !1), yT, rT, dT)
          }
          case "down": {
            if (xT.judged += wT, xT.fpsSum += TT * wT, xT.minFps = Math.min(xT.minFps, TT), rT || (xT.clean += wT, xT.cleanFpsSum += TT * wT, xT.cleanMinFps = Math.min(xT.cleanMinFps, TT)), xT.judged < FT.judgeWindows) return;
            const NT = xT.clean > 0 ? xT.cleanFpsSum / xT.clean : xT.fpsSum / xT.judged;
            if (NT >= xT.fromFps * FT.keepGain) {
              const TT = xT.clean > 0 ? xT.cleanMinFps : xT.minFps;
              this.keepDown(xT.from, xT.fromFps, NT, Math.min(TT, xT.fromFps * FT.keepGain), dT)
            } else this.noGainFrom(xT, NT, dT);
            return
          }
          case "up": {
            const wT = this.keptAfterDip(xT.from),
              YT = UT(NT, wT && !yT, !0);
            if ("hold" === YT && (xT.maskedHolds += rT ? 1 : 0, ++xT.holds <= RT.trialHoldWindows)) return;
            if ("rise" !== YT) return rT || "hold" === YT && xT.maskedHolds > 0 ? this.spoilTrial(xT, TT, dT) : this.failTrialOf(xT, TT, dT), void(this.climbed = xT.fromClimbed);
            if (xT.fpsSum += TT, rT || (xT.cleanJudged++, xT.cleanFpsSum += TT), ++xT.judged >= RT.trialWindows) {
              const NT = xT.cleanJudged > 0,
                yT = NT ? xT.cleanFpsSum / xT.cleanJudged : xT.fpsSum / xT.judged;
              if (wT && !this.probeBarMet(yT, xT.baseFps)) return NT ? this.failTrialOf(xT, TT, dT) : this.spoilTrial(xT, TT, dT), void(this.climbed = xT.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: xT.from,
                heldWindows: 0,
                below: xT.fromClimbed
              }, this.lenientUpFps[this.step] = wT ? xT.fpsSum / xT.judged : 0, this.lenientUpAtMs[this.step] = dT, this.record(dT, TT, "up_kept")
            }
            return
          }
        }
      }
      watch(TT, wT, NT, dT, yT, rT) {
        const xT = this.climbed;
        null !== xT && !dT && !yT && ++xT.heldWindows >= RT.heldWindows && (this.climbed = null, this.record(rT, TT, "held"), this.hooks.held(this.step)), dT ? (this.dropRun += wT, this.dropRunFpsSum += TT * wT, this.dropRunMasked ||= yT, yT || (this.dropRunClean += wT, this.dropRunCleanFpsSum += TT * wT)) : this.resetDropRun(), "hold" !== NT && (this.cleanRun = "rise" === NT ? this.cleanRun + 1 : 0), dT ? this.probeQuiet = 0 : yT || this.probeQuiet++;
        const YT = null !== this.climbed ? RT : FT;
        if (this.dropRun >= (this.dropRunMasked ? YT.maskedWindows : YT.dropWindows)) {
          const wT = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            NT = this.dropRunClean >= FT.dropWindows && wT < this.noGainFps[this.step] * ST.heavierShare;
          this.resetDropRun();
          const dT = this.climbed;
          return void(null !== dT ? (this.failUp(this.step, dT.from, TT, rT), this.climbed = dT.below) : this.step < this.lowest && (NT || this.waitOver(rT)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: wT,
            early: !this.waitOver(rT),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, wT, rT, "down")))
        }
        const GT = this.step - 1;
        GT < 0 || rT < this.upUntilMs[GT] || (this.cleanRun >= (this.climbing ? RT.climbWindows : RT.cleanWindows) ? this.tryUp(TT, rT, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= AT.windows && this.baseCount > 0 && rT >= this.probeUntilMs[GT] && this.tryUp(TT, rT, "probe"))
      }
      tryUp(TT, wT, NT) {
        const dT = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: dT,
          probe: "probe" === NT,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, TT, wT, NT)
      }
      probeBarMet(TT, wT) {
        return 0 === this.probeShare || 0 === wT || TT >= Math.min(wT, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const TT = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((TT, wT) => TT - wT)),
          wT = TT.length >> 1;
        return 0 === TT.length ? 0 : TT.length % 2 === 1 ? TT[wT] : (TT[wT - 1] + TT[wT]) / 2
      }
      waitOver(TT) {
        return !(0 === this.step && null !== this.noGain && TT < this.noGain.untilMs) && TT >= this.downUntilMs[this.step]
      }
      keptAfterDip(TT) {
        return this.keptFps[TT] > 0
      }
      keepDown(TT, wT, NT, dT, yT) {
        this.watchAt(this.step), this.keptFps[this.step] = dT;
        const rT = this.lenientUpFps[TT];
        rT > 0 && yT - this.lenientUpAtMs[TT] < RT.lenientFailMs && wT * RT.recoverGain >= rT && this.failTrial(TT, yT), this.downBackoffMs[TT] = 0, this.noGainFps[TT] = 0, this.record(yT, NT, "down_kept"), 0 === TT && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.gh(this.step)
      }
      noGainFrom(TT, wT, NT) {
        var dT, yT;
        let {
          from: rT,
          fromFps: xT,
          early: YT
        } = TT;
        const GT = 0 === rT && this.storesNoGain,
          oT = GT ? null !== (dT = null === (yT = this.noGain) || void 0 === yT ? void 0 : yT.backoffMs) && void 0 !== dT ? dT : 0 : this.downBackoffMs[rT],
          VT = 0 === oT ? iT : YT ? oT : Math.min(2 * oT, cT),
          hT = Math.max(xT, wT);
        this.downBackoffMs[rT] = VT, this.downUntilMs[rT] = NT + VT, this.noGainFps[rT] = hT, GT && (this.noGain = {
          untilMs: NT + VT,
          backoffMs: VT,
          fps: hT
        }, this.hooks.noGain(this.noGain)), this.watchAt(rT), this.setStep(rT, wT, NT, "no_gain")
      }
      spoilTrial(TT, wT, NT) {
        TT.probe && (this.probeUntilMs[this.step] = NT + RT.failWaitsMs[0]), this.watchAt(TT.from), this.setStep(TT.from, wT, NT, "spoiled")
      }
      failTrialOf(TT, wT, NT) {
        if (!TT.probe) return void this.failUp(this.step, TT.from, wT, NT);
        const dT = RT.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = NT + dT[Math.min(++this.probeFailures[this.step], dT.length) - 1], this.watchAt(TT.from), this.setStep(TT.from, wT, NT, "up_failed")
      }
      failUp(TT, wT, NT, dT) {
        this.failTrial(TT, dT), this.watchAt(wT), this.setStep(wT, NT, dT, "up_failed")
      }
      failTrial(TT, wT) {
        this.climbing = !1, this.lenientUpFps[TT] = 0;
        const NT = RT.failWaitsMs;
        this.upUntilMs[TT] = wT + NT[Math.min(++this.upFailures[TT], NT.length) - 1], this.hooks.upFailed(TT)
      }
      watchAt(TT) {
        this.phase = {
          kind: "watch"
        }, this.climbed = TT === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(TT, wT, NT, dT) {
        const yT = TT !== this.step;
        yT && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = TT, this.record(NT, wT, dT), yT && (this.slowStartMs = -1, this.resized(NT), this.hooks.changed(TT, this.log[this.log.length - 1]))
      }
      record(TT, wT, NT) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: TT,
          step: this.step,
          fps: Math.round(10 * wT) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: NT
        })
      }
    }
    var jT = NT(955),
      PT = NT(826);
    const qT = ["target", "chosen", "stopped"];
    const zT = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function sT(TT) {
      var wT;
      const NT = Math.floor(TT + 1e-6),
        dT = null !== (wT = zT[NT]) && void 0 !== wT ? wT : "many";
      return TT - NT < .001 ? dT : `${dT} plus`
    }

    function aT(TT) {
      let {
        fps: wT,
        targetFps: NT
      } = TT;
      if (null === wT || null === NT || NT <= 0) return "fps unread";
      const {
        cleanShare: dT,
        dropShare: yT
      } = oT.e.target;
      return wT >= NT * dT ? "fps at target" : wT < NT * yT ? "fps dropping" : "fps near target"
    }

    function pT(TT) {
      let {
        dpr: wT,
        displayScale: NT
      } = TT;
      return null === NT ? "display scale none" : Math.abs(wT - NT) < .001 ? "display scale same" : "display scale zoomed"
    }

    function nT() {
      var TT, wT;
      if ("undefined" === typeof document) return !1;
      const NT = document;
      return null !== (null !== (TT = null !== (wT = NT.fullscreenElement) && void 0 !== wT ? wT : NT.webkitFullscreenElement) && void 0 !== TT ? TT : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const vT = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(TT) {
        const wT = !qT.includes(TT);
        return !(this.sent.has(TT) || wT && this.governorSent >= 3) && (this.sent.add(TT), wT && this.governorSent++, !0)
      }
    };
    var JT = NT(37268),
      OT = NT(2957),
      CT = NT(5668),
      ZT = NT(6432);
    const IT = "autoGraphics",
      tT = "autoGraphicsProbe",
      QT = 6048e5,
      HT = "startScale";

    function Tw() {
      return (0, GT.I)(yT.b.get("clientEscMenuOptions").pixelScale) * (0, GT.E)()
    }

    function ww() {
      const TT = Tw(),
        wT = (0, GT.o)(TT);
      return (0, hT.b)() ? function(TT, wT) {
        const NT = Aw(TT, wT) + 1;
        return TT.slice(NT < TT.length ? NT : 0)
      }(wT, TT) : null === (0, hT.h)() ? wT : wT.slice(Aw(wT, TT))
    }
    let Nw = null;

    function dw() {
      if (null === Nw) {
        const TT = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: wT,
            weakKeepShare: NT
          } = oT.e.probe;
        if (null === TT) Nw = {
          share: (0, VT.g)() ? NT : 0,
          byUrl: !1
        };
        else {
          const dT = Number(TT),
            yT = 1 === dT ? (0, OT.f)() ? NT : wT : dT > .5 && dT < 1 ? dT : 0;
          0 !== dT && 0 === yT && console.warn(`?stepProbe=${TT} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Nw = {
            share: yT,
            byUrl: yT > 0
          }
        }
      }
      return Nw
    }

    function yw() {
      return dw().share
    }

    function rw() {
      return dw().byUrl ? tT : IT
    }

    function xw() {
      const TT = mT.i.getItem(rw());
      return "object" !== typeof TT || null === TT || "string" !== typeof TT.gpu ? null : TT
    }

    function Yw(TT) {
      return {
        untilEpochMs: Date.now() + (TT.untilMs - performance.now()),
        backoffMs: TT.backoffMs,
        fps: TT.fps
      }
    }

    function Gw(TT) {
      return void 0 === TT || "number" !== typeof TT.fps ? null : {
        untilMs: performance.now() + (TT.untilEpochMs - Date.now()),
        backoffMs: TT.backoffMs,
        fps: TT.fps
      }
    }
    let ow = null;

    function Vw() {
      if (null === ow) {
        const TT = new URLSearchParams(window.location.search).get("msaa");
        ow = yT.b.get("clientEscMenuOptions").antiAliasing && ("0" === TT || "1" !== TT && !(0, YT.f)("antiAliasing") && (0, OT.f)())
      }
      return ow
    }

    function hw(TT) {
      const wT = "number" === typeof TT ? Date.now() - TT : -1;
      return wT >= 0 && wT < QT
    }
    let mw = null;

    function Ww() {
      return mw ??= (0, rT.getDeviceDefaultPixelScale)(), Bw(mw)
    }

    function Bw(TT) {
      const wT = yT.b.get("clientEscMenuOptions");
      return wT.pixelSmoothing && !(0, YT.f)("pixelScale") && wT.pixelScale === TT
    }
    let Fw = null,
      Rw = 0;

    function Sw() {
      if (null === Fw || Rw !== Tw()) {
        var TT;
        Rw = Tw();
        const wT = Number(null !== (TT = new URLSearchParams(window.location.search).get(HT)) && void 0 !== TT ? TT : ""),
          NT = ww();
        if (wT > 0 && wT <= 1) Fw = (0, GT.A)(NT, NT[0] / wT);
        else {
          const TT = xw(),
            wT = Aw(NT, Tw()),
            dT = !(0, OT.m)() && hw(null === TT || void 0 === TT ? void 0 : TT.heldAt) && (null === TT || void 0 === TT ? void 0 : TT.heldTarget) === Tw() ? null === TT || void 0 === TT ? void 0 : TT.heldN : void 0;
          Fw = "number" === typeof dT ? Math.min(wT, (0, GT.A)(NT, dT)) : wT
        }
      }
      return Fw
    }

    function Aw(TT, wT) {
      return (0, GT.A)(TT, (0, GT.B)(wT))
    }

    function Dw(TT, wT, NT) {
      const dT = TT.length - 1,
        yT = Aw(TT, wT);
      if (!(0, rT.isMobile)()) {
        const wT = TT[yT] * oT.e.pixels.desktopCeilingRatio - 1e-9;
        let rT = yT;
        for (; rT < dT && TT[rT + 1] < wT;) rT++;
        return Math.max(NT, rT)
      }
      return yw() > 0 && ((0, OT.f)() || (0, VT.g)()) ? dT : Math.min(dT, Math.max(NT, yT + oT.e.pixels.mobileRungsBelowStart))
    }

    function Mw(TT, wT) {
      var NT;
      const dT = wT.indexOf(null !== (NT = TT.failedUpN) && void 0 !== NT ? NT : -1);
      return dT >= 0 && hw(TT.failedUpAt) ? {
        step: dT,
        untilMs: performance.now() + oT.e.stepUp.failWaitsMs[0]
      } : null
    }
    let uw = null,
      fw = !1,
      kw = "";
    const Xw = new Set;

    function Uw() {
      for (const TT of Xw) TT()
    }

    function lw() {
      return fw ? null : (sw(), null === uw ? (null !== mw || null !== (0, rT.peekGpuVendor)() ? Ww() : Bw(1)) ? Sw() : null : Ww() ? uw.currentStep() : null)
    }

    function bw() {
      const TT = lw();
      if (null === TT) return null;
      const wT = ww(),
        NT = wT[Math.min(TT, wT.length - 1)];
      return NT === gw() ? null : NT
    }

    function gw() {
      return (0, GT.t)(yT.b.get("clientEscMenuOptions").pixelScale, (0, GT.E)())
    }

    function ew() {
      if (!(0, hT.b)()) return gw();
      const TT = ww();
      return TT[Aw(TT, Tw())]
    }

    function Lw() {
      const TT = null === uw ? null : bw();
      return null !== TT && TT !== ew()
    }

    function Ew() {
      const TT = null === uw ? null : bw();
      return null !== TT && TT > ew()
    }

    function iw() {
      Uw(), nw("chosen", pw())
    }

    function Kw(TT) {
      return Xw.add(TT), () => {
        Xw.delete(TT)
      }
    }

    function jw(TT, wT, NT) {
      var yT;
      if (null !== uw || fw || (0, OT.m)()) return;
      const rT = (0, JT.e)(TT, wT, NT);
      null !== rT && ((0, OT.o)(rT.vendor), "" !== rT.renderer && (0, dT.y)(rT.vendor, rT.renderer)), kw = `${TT}:${(null===rT||void 0===rT?void 0:rT.renderer)||(null===rT||void 0===rT?void 0:rT.vendor)||""}`, (null === (yT = xw()) || void 0 === yT ? void 0 : yT.gpu) !== kw && (mT.i.setItem(rw(), {
        gpu: kw
      }), Fw = null), zw(), aw.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var TT;
          null === (TT = uw) || void 0 === TT || TT.hidden()
        } catch (wT) {
          Qw(), console.error("The quality steps stopped", wT)
        }
      }))
    }
    let Pw = 0,
      qw = !0;

    function zw() {
      var TT;
      const wT = null !== (TT = xw()) && void 0 !== TT ? TT : {
          gpu: kw
        },
        NT = ww();
      Pw = Tw();
      const dT = Sw();
      qw = NT[0] === (0, GT.o)(Pw)[0] && null === (0, hT.h)(), uw = new KT({
          changed: (TT, wT) => {
            Uw(), nw(wT.why, {
              fps: "left" === wT.why ? null : wT.fps,
              targetFps: wT.targetFps
            })
          },
          gh: () => {
            vw({
              heldN: void 0
            })
          },
          held: TT => {
            var wT;
            const NT = ww()[TT],
              dT = {
                heldN: NT,
                heldAt: Date.now(),
                heldTarget: Tw()
              };
            (null === (wT = xw()) || void 0 === wT ? void 0 : wT.failedUpN) === NT && (dT.failedUpN = void 0), vw(dT)
          },
          upFailed: TT => {
            vw({
              failedUpN: ww()[TT],
              failedUpAt: Date.now()
            })
          },
          noGain: TT => {
            vw({
              noGain: null === TT ? void 0 : Yw(TT)
            })
          }
        }, {
          lowest: Dw(NT, Pw, dT),
          startStep: dT,
          noGain: qw ? Gw(wT.noGain) : null,
          storesNoGain: qw,
          upWait: Mw(wT, NT),
          probeShare: yw(),
          fpsCap: (0, hT.h)()
        }),
        function(TT) {
          const wT = {
            get step() {
              return TT.currentStep()
            },
            get n() {
              var TT;
              return null !== (TT = bw()) && void 0 !== TT ? TT : gw()
            },
            get scale() {
              var TT;
              return (0, GT.o)(Tw())[0] / (null !== (TT = bw()) && void 0 !== TT ? TT : gw())
            },
            get msaaOff() {
              return Vw()
            },
            get probeShare() {
              return yw()
            },
            log: TT.log,
            windows: TT.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: wT,
            configurable: !0
          })
        }(uw), Uw()
    }

    function sw() {
      if (null !== uw && Tw() !== Pw) {
        const TT = pw();
        Fw = null, zw(), nw("target", TT)
      }
    }
    const aw = new class {
      constructor(TT, wT) {
        this.send = TT, this.read = wT, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(TT, wT) {
        const NT = this.last;
        null !== NT && this.guarded((() => {
          const dT = this.read();
          if (dT.n !== NT.n || dT.target !== NT.target) {
            const yT = "target" === TT && dT.pixelScale !== NT.pixelScale ? "chosen" : TT;
            this.send({
              fromN: NT.n,
              toN: dT.n,
              fromTarget: NT.target,
              toTarget: dT.target,
              pixelScale: dT.pixelScale,
              why: yT,
              ...wT
            })
          }
          this.last = dT
        }))
      }
      guarded(TT) {
        try {
          TT()
        } catch (wT) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", wT)
        }
      }
    }((function(TT) {
      try {
        if (!vT.take(TT.why)) return;
        const wT = function(TT) {
            var wT;
            return {
              ...TT,
              dpr: (0, GT.k)(),
              displayScale: null !== (wT = (0, jT.e)()) && void 0 !== wT ? wT : null,
              fullscreen: nT(),
              iframe: (0, PT.g)(),
              pageMs: performance.now()
            }
          }(TT),
          dT = function(TT) {
            const {
              fromN: wT,
              toN: NT,
              why: dT,
              fullscreen: yT,
              iframe: rT
            } = TT;
            return [`pixel n ${sT(wT)} to ${sT(NT)}`, dT, aT(TT), pT(TT), "fullscreen " + (yT ? "yes" : "no"), "iframe " + (rT ? "yes" : "no")].join(", ")
          }(wT),
          yT = function(TT) {
            return {
              why: TT.why,
              fps: null === TT.fps ? "unread" : "read",
              displayScale: null === TT.displayScale ? "none" : "measured",
              fullscreen: String(TT.fullscreen),
              iframe: String(TT.iframe)
            }
          }(wT),
          rT = function(TT) {
            const wT = {
              fromN: TT.fromN,
              toN: TT.toN,
              fromTarget: TT.fromTarget,
              toTarget: TT.toTarget,
              pixelScale: TT.pixelScale,
              dpr: TT.dpr,
              pageMinutes: Math.round(TT.pageMs / 6e4 * 100) / 100
            };
            return null !== TT.fps && (wT.fps = TT.fps), null !== TT.targetFps && (wT.targetFps = TT.targetFps), null !== TT.displayScale && (wT.displayScale = TT.displayScale), wT
          }(wT);
        Promise.all([NT.e(104), NT.e(119), NT.e(285), NT.e(157), NT.e(178)]).then((() => NT(39829))).then((TT => {
          let {
            reportPixelNChange: NT
          } = TT;
          NT(wT.why, dT, yT, rT)
        })).catch((TT => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", TT)
        }))
      } catch (wT) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", wT)
      }
    }), (() => {
      var TT;
      const wT = (0, GT.I)(yT.b.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (TT = bw()) && void 0 !== TT ? TT : gw(),
        target: Tw(),
        pixelScale: wT,
        auto: Ww()
      }
    }));

    function pw() {
      var TT, wT, NT, dT, yT;
      return {
        fps: null !== (TT = null === (wT = uw) || void 0 === wT || null === (NT = wT.windows.at(-1)) || void 0 === NT ? void 0 : NT.fps) && void 0 !== TT ? TT : null,
        targetFps: null !== (dT = null === (yT = uw) || void 0 === yT ? void 0 : yT.lastTarget()) && void 0 !== dT ? dT : null
      }
    }

    function nw(TT, wT) {
      null !== uw && Tw() !== Pw || aw.note(TT, wT)
    }

    function vw(TT) {
      mT.i.setItem(rw(), {
        ...xw(),
        ...TT,
        gpu: kw
      })
    }
    let Jw = 0,
      Ow = 0,
      Cw = 0,
      Zw = !1;

    function Iw() {
      Jw++
    }

    function tw(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (sw(), null === uw) return;
      TT - Cw >= 1e3 && (Zw = Jw - Ow > oT.e.sceneChange.meshesPerSecond, Ow = Jw, Cw = TT);
      const yT = Ww(),
        rT = aw.lastAuto();
      null !== rT && yT !== rT && nw("chosen", pw()), ZT.e.isHeld() || CT.b.isHeld() ? uw.paused(TT) : uw.frame(TT, wT, NT && !document.hidden && yT, Zw || dT > 0 || (0, xT.u)())
    }

    function Qw() {
      if (fw) return;
      fw = !0;
      const TT = pw();
      null !== uw && (uw = null, qw && vw({
        noGain: void 0
      }));
      try {
        Uw()
      } catch (wT) {
        console.error("The quality steps' resize to the player's n failed", wT)
      }
      nw("stopped", TT)
    }

    function Hw() {
      var TT;
      null === (TT = uw) || void 0 === TT || TT.resized(performance.now())
    }
  },
  37268: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(120),
      yT = NT(786);

    function rT(TT, wT, NT) {
      if ("webgpu" === TT) return NT ? ((0, dT.seedGpuVendor)(NT), {
        vendor: NT,
        renderer: ""
      }) : null;
      try {
        const NT = function(TT, wT) {
          if ("transferControlToOffscreen" in wT) return "webgl" === TT ? wT.getContext("webgl2") : wT.getContext("webgl");
          return wT.getContext("webgl2")
        }(TT, wT);
        "webgl" === TT && NT && (0, yT.G)(NT);
        const rT = null === NT || void 0 === NT ? void 0 : NT.getExtension("WEBGL_debug_renderer_info");
        if (NT && rT) {
          const TT = String(NT.getParameter(rT.UNMASKED_VENDOR_WEBGL)),
            wT = String(NT.getParameter(rT.UNMASKED_RENDERER_WEBGL));
          return (0, dT.seedGpuVendor)(TT), (0, yT.L)(TT, wT), {
            vendor: TT,
            renderer: wT
          }
        }
        NT && (0, yT.L)(String(NT.getParameter(NT.VENDOR)), String(NT.getParameter(NT.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);