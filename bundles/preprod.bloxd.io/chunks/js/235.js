export const id = 235;
export const ids = [235];
export const modules = {
  36353: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => HV,
      c: () => sX,
      g: () => aX,
      h: () => dX,
      l: () => zX,
      m: () => TX,
      p: () => nX,
      q: () => eX,
      t: () => UX,
      v: () => iX,
      z: () => YX
    });
    var tV = PV(298),
      pV = PV(24),
      fV = PV(112),
      IV = PV(1949),
      SV = PV(5724),
      gV = PV(4535),
      jV = PV(4540),
      ZV = PV(42);
    const {
      windows: cV,
      target: bV,
      stepDown: kV,
      stepUp: LV,
      noGain: TV,
      probe: wV
    } = jV.c, nV = 1e3 / 60 * 1.08, eV = 1e3 / 55, sV = 1e3 / 45, YV = 1e3 / 30 * .92, UV = 1e3 / 30 * 1.08;
    class CV {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(VV, XV) {
        const PV = VV - this.lastMs;
        this.lastMs = VV;
        const tV = function(VV) {
          if (VV <= 0 || VV > 100) return -1;
          if (VV <= nV) return 0;
          if (VV >= eV && VV <= sV) return 1;
          return VV >= YV && VV <= UV ? 2 : -1
        }(PV);
        0 === tV && 2 === this.runBand && XV && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), tV !== this.runBand && (this.runBand = tV, this.runLength = 0), tV < 0 || ++this.runLength < 3 || (0 === tV ? this.votes60++ : 1 === tV ? (this.votesMid++, this.sumMidMs += PV) : (this.votes30++, XV && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function lV(VV, XV, PV) {
      const {
        fast: tV,
        masked: pV,
        longFrame: fV,
        paced: IV
      } = VV;
      return !fV && (tV && !IV || XV) ? pV && !PV ? "hold" : "rise" : pV ? VV.dropping ? "break" : "hold" : (fV ? tV || XV : tV && !PV) ? "hold" : "break"
    }
    const EV = cV.windowMs,
      OV = cV.settleMs,
      FV = cV.graceMs,
      KV = cV.minIntervals,
      rV = 1e3 * KV / EV,
      WV = Math.floor(1e4 / EV),
      dV = TV.backoffMs,
      aV = TV.maxMs;
    class iV {
      constructor(VV, XV) {
        let {
          lowest: PV,
          startStep: tV = 0,
          noGain: pV = null,
          upWait: fV = null,
          probeShare: IV = 0
        } = XV;
        this.hooks = VV, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(wV.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new CV, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = bV.maxFps, this.lowest = PV, this.probeShare = IV, this.step = Math.min(tV, PV), this.noGain = pV, this.climbing = this.step > 0;
        const SV = PV + 1;
        this.downUntilMs = new Array(SV).fill(0), this.downBackoffMs = new Array(SV).fill(0), this.noGainFps = new Array(SV).fill(0), this.noGainFps[0] = null === pV ? 0 : pV.fps, this.keptFps = new Array(SV).fill(0), this.lenientUpFps = new Array(SV).fill(0), this.lenientUpAtMs = new Array(SV).fill(0), this.upFailures = new Array(SV).fill(0), this.upUntilMs = new Array(SV).fill(0), this.probeFailures = new Array(SV).fill(0), this.probeUntilMs = new Array(SV).fill(0), null !== fV && fV.step >= 0 && fV.step < SV && (this.upUntilMs[fV.step] = fV.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(VV, PV && !tV), !PV) return void this.leave(VV);
        const pV = VV - this.lastFrameMs,
          fV = this.resizeStall(VV);
        if (pV > 2e3 && !fV && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = VV, this.quietUntilMs = Math.max(this.quietUntilMs, VV + FV), this.graceUntilMs = VV + FV, this.windowStartMs = -1, void(this.slowStartMs = -1);
        pV > 500 && (this.hitch(VV), fV && (this.slowStartMs = -1)), this.lastFrameMs = VV, VV >= this.quietUntilMs && this.countWindow(VV, XV, tV) || XV && VV >= this.graceUntilMs && this.countSlow(VV, tV)
      }
      countWindow(VV, XV, PV) {
        if (this.windowStartMs < 0) return !!XV && (this.windowStartMs = VV, this.lastDrawnMs = VV, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = PV, !1);
        if (this.windowMasked ||= PV, !XV) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, VV - this.lastDrawnMs), this.lastDrawnMs = VV;
        const tV = VV - this.windowStartMs;
        if (tV < EV) return !1;
        const pV = this.windowIntervals,
          fV = 1e3 * pV / tV,
          IV = this.windowHeld,
          SV = this.windowMaxIntervalMs,
          gV = this.windowMasked;
        if (this.windowStartMs = -1, pV < KV) return !1;
        this.slowStartMs = -1;
        const jV = this.targetFps();
        return this.decide(fV, 1, {
          fast: fV >= jV * bV.cleanShare,
          dropping: fV < jV * bV.dropShare,
          masked: gV,
          longFrame: SV > bV.cleanMaxIntervalMs,
          paced: IV > bV.maxHeldFrames && fV < .999 * jV
        }, VV), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(bV.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(VV, XV) {
        if (this.slowStartMs < 0) return this.slowStartMs = VV, this.slowIntervals = 0, void(this.slowMasked = XV);
        this.slowMasked ||= XV, this.slowIntervals++;
        const PV = VV - this.slowStartMs;
        if (PV < 1e4) return;
        const tV = 1e3 * this.slowIntervals / PV,
          pV = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(VV, XV), tV < rV && (this.windowStartMs = -1, this.decide(tV, WV, {
          fast: !1,
          dropping: !0,
          masked: pV,
          longFrame: !1,
          paced: !1
        }, VV))
      }
      resizeStall(VV) {
        return this.lastFrameMs - this.resizedMs <= OV && VV - this.lastFrameMs <= 15e3
      }
      paused(VV) {
        this.refresh.frame(VV, !1), VV - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, VV + FV), this.graceUntilMs = VV + FV), this.lastFrameMs = VV, this.slowStartMs = -1, this.hitch(VV)
      }
      resized(VV) {
        this.resizedMs = VV, this.hitch(VV)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(VV) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(VV))
      }
      hitch(VV) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, VV + OV)
      }
      left(VV) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const XV = this.phase;
        "watch" !== XV.kind && (this.phase = {
          kind: "watch"
        }, "down" === XV.kind && (this.downUntilMs[XV.from] = VV + dV, this.noGainFps[XV.from] = 0, 0 === XV.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, VV + dV)
        })), this.setStep(XV.from, 0, VV, "left"), "up" === XV.kind && (this.climbed = XV.fromClimbed))
      }
      decide(VV, XV, PV, tV) {
        const {
          dropping: pV,
          masked: fV
        } = PV;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: tV,
          step: this.step,
          fps: Math.round(10 * VV) / 10,
          windows: XV,
          masked: fV,
          dropping: pV
        });
        const IV = this.phase;
        switch (IV.kind) {
          case "watch": {
            fV || 1 !== XV || (this.baseFps[this.baseNext] = VV, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const IV = !pV && this.keptAfterDip(this.step) && VV >= this.keptFps[this.step] * LV.recoverGain;
            return void this.watch(VV, XV, lV(PV, IV, !1), pV, fV, tV)
          }
          case "down": {
            if (IV.judged += XV, IV.fpsSum += VV * XV, IV.minFps = Math.min(IV.minFps, VV), fV || (IV.clean += XV, IV.cleanFpsSum += VV * XV, IV.cleanMinFps = Math.min(IV.cleanMinFps, VV)), IV.judged < kV.judgeWindows) return;
            const PV = IV.clean > 0 ? IV.cleanFpsSum / IV.clean : IV.fpsSum / IV.judged;
            if (PV >= IV.fromFps * kV.keepGain) {
              const VV = IV.clean > 0 ? IV.cleanMinFps : IV.minFps;
              this.keepDown(IV.from, IV.fromFps, PV, Math.min(VV, IV.fromFps * kV.keepGain), tV)
            } else this.noGainFrom(IV, PV, tV);
            return
          }
          case "up": {
            const XV = this.keptAfterDip(IV.from),
              SV = lV(PV, XV && !pV, !0);
            if ("hold" === SV && (IV.maskedHolds += fV ? 1 : 0, ++IV.holds <= LV.trialHoldWindows)) return;
            if ("rise" !== SV) return fV || "hold" === SV && IV.maskedHolds > 0 ? this.spoilTrial(IV, VV, tV) : this.failTrialOf(IV, VV, tV), void(this.climbed = IV.fromClimbed);
            if (IV.fpsSum += VV, fV || (IV.cleanJudged++, IV.cleanFpsSum += VV), ++IV.judged >= LV.trialWindows) {
              const PV = IV.cleanJudged > 0,
                pV = PV ? IV.cleanFpsSum / IV.cleanJudged : IV.fpsSum / IV.judged;
              if (XV && !this.probeBarMet(pV, IV.baseFps)) return PV ? this.failTrialOf(IV, VV, tV) : this.spoilTrial(IV, VV, tV), void(this.climbed = IV.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: IV.from,
                heldWindows: 0,
                below: IV.fromClimbed
              }, this.lenientUpFps[this.step] = XV ? IV.fpsSum / IV.judged : 0, this.lenientUpAtMs[this.step] = tV, this.record(tV, VV, "up_kept")
            }
            return
          }
        }
      }
      watch(VV, XV, PV, tV, pV, fV) {
        const IV = this.climbed;
        null !== IV && !tV && !pV && ++IV.heldWindows >= LV.heldWindows && (this.climbed = null, this.record(fV, VV, "Zg"), this.hooks.Zg(this.step)), tV ? (this.dropRun += XV, this.dropRunFpsSum += VV * XV, this.dropRunMasked ||= pV, pV || (this.dropRunClean += XV, this.dropRunCleanFpsSum += VV * XV)) : this.resetDropRun(), "hold" !== PV && (this.cleanRun = "rise" === PV ? this.cleanRun + 1 : 0), tV ? this.probeQuiet = 0 : pV || this.probeQuiet++;
        const SV = null !== this.climbed ? LV : kV;
        if (this.dropRun >= (this.dropRunMasked ? SV.maskedWindows : SV.dropWindows)) {
          const XV = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            PV = this.dropRunClean >= kV.dropWindows && XV < this.noGainFps[this.step] * TV.heavierShare;
          this.resetDropRun();
          const tV = this.climbed;
          return void(null !== tV ? (this.failUp(this.step, tV.from, VV, fV), this.climbed = tV.below) : this.step < this.lowest && (PV || this.waitOver(fV)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: XV,
            early: !this.waitOver(fV),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, XV, fV, "down")))
        }
        const gV = this.step - 1;
        gV < 0 || fV < this.upUntilMs[gV] || (this.cleanRun >= (this.climbing ? LV.climbWindows : LV.cleanWindows) ? this.tryUp(VV, fV, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= wV.windows && this.baseCount > 0 && fV >= this.probeUntilMs[gV] && this.tryUp(VV, fV, "probe"))
      }
      tryUp(VV, XV, PV) {
        const tV = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: tV,
          probe: "probe" === PV,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, VV, XV, PV)
      }
      probeBarMet(VV, XV) {
        return 0 === this.probeShare || 0 === XV || VV >= Math.min(XV, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const VV = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((VV, XV) => VV - XV)),
          XV = VV.length >> 1;
        return 0 === VV.length ? 0 : VV.length % 2 === 1 ? VV[XV] : (VV[XV - 1] + VV[XV]) / 2
      }
      waitOver(VV) {
        return !(0 === this.step && null !== this.noGain && VV < this.noGain.untilMs) && VV >= this.downUntilMs[this.step]
      }
      keptAfterDip(VV) {
        return this.keptFps[VV] > 0
      }
      keepDown(VV, XV, PV, tV, pV) {
        this.watchAt(this.step), this.keptFps[this.step] = tV;
        const fV = this.lenientUpFps[VV];
        fV > 0 && pV - this.lenientUpAtMs[VV] < LV.lenientFailMs && XV * LV.recoverGain >= fV && this.failTrial(VV, pV), this.downBackoffMs[VV] = 0, this.noGainFps[VV] = 0, this.record(pV, PV, "down_kept"), 0 === VV && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Pc(this.step)
      }
      noGainFrom(VV, XV, PV) {
        var tV, pV;
        let {
          from: fV,
          fromFps: IV,
          early: SV
        } = VV;
        const gV = 0 === fV ? null !== (tV = null === (pV = this.noGain) || void 0 === pV ? void 0 : pV.backoffMs) && void 0 !== tV ? tV : 0 : this.downBackoffMs[fV],
          jV = 0 === gV ? dV : SV ? gV : Math.min(2 * gV, aV),
          ZV = Math.max(IV, XV);
        this.downBackoffMs[fV] = jV, this.downUntilMs[fV] = PV + jV, this.noGainFps[fV] = ZV, 0 === fV && (this.noGain = {
          untilMs: PV + jV,
          backoffMs: jV,
          fps: ZV
        }, this.hooks.noGain(this.noGain)), this.watchAt(fV), this.setStep(fV, XV, PV, "no_gain")
      }
      spoilTrial(VV, XV, PV) {
        VV.probe && (this.probeUntilMs[this.step] = PV + LV.failWaitsMs[0]), this.watchAt(VV.from), this.setStep(VV.from, XV, PV, "spoiled")
      }
      failTrialOf(VV, XV, PV) {
        if (!VV.probe) return void this.failUp(this.step, VV.from, XV, PV);
        const tV = LV.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = PV + tV[Math.min(++this.probeFailures[this.step], tV.length) - 1], this.watchAt(VV.from), this.setStep(VV.from, XV, PV, "up_failed")
      }
      failUp(VV, XV, PV, tV) {
        this.failTrial(VV, tV), this.watchAt(XV), this.setStep(XV, PV, tV, "up_failed")
      }
      failTrial(VV, XV) {
        this.climbing = !1, this.lenientUpFps[VV] = 0;
        const PV = LV.failWaitsMs;
        this.upUntilMs[VV] = XV + PV[Math.min(++this.upFailures[VV], PV.length) - 1], this.hooks.upFailed(VV)
      }
      watchAt(VV) {
        this.phase = {
          kind: "watch"
        }, this.climbed = VV === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(VV, XV, PV, tV) {
        const pV = VV !== this.step;
        pV && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = VV, this.record(PV, XV, tV), pV && (this.slowStartMs = -1, this.resized(PV), this.hooks.changed(VV))
      }
      record(VV, XV, PV) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: VV,
          step: this.step,
          fps: Math.round(10 * XV) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: PV
        })
      }
    }
    var zV = PV(36361),
      uV = PV(4261),
      vV = PV(4962),
      DV = PV(36363);
    const BV = "autoGraphics",
      QV = "autoGraphicsProbe",
      oV = 6048e5,
      hV = "startScale";

    function qV() {
      return (0, gV.S)(pV.b.get("clientEscMenuOptions").pixelScale) * (0, gV.L)()
    }

    function GV() {
      return (0, gV.v)(qV())
    }
    let JV = null;

    function NV() {
      if (null === JV) {
        const VV = new URLSearchParams(window.location.search).get("stepProbe"),
          XV = Number(null !== VV && void 0 !== VV ? VV : ""),
          {
            keepShare: PV,
            weakKeepShare: tV
          } = jV.c.probe;
        JV = 1 === XV ? (0, uV.h)() ? tV : PV : XV > .5 && XV < 1 ? XV : 0, null !== VV && 0 !== XV && 0 === JV && console.warn(`?stepProbe=${VV} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return JV
    }

    function RV() {
      return NV() > 0 ? QV : BV
    }

    function MV() {
      const VV = ZV.l.getItem(RV());
      return "object" !== typeof VV || null === VV || "string" !== typeof VV.gpu ? null : VV
    }

    function AV(VV) {
      return {
        untilEpochMs: Date.now() + (VV.untilMs - performance.now()),
        backoffMs: VV.backoffMs,
        fps: VV.fps
      }
    }

    function yV(VV) {
      return void 0 === VV || "number" !== typeof VV.fps ? null : {
        untilMs: performance.now() + (VV.untilEpochMs - Date.now()),
        backoffMs: VV.backoffMs,
        fps: VV.fps
      }
    }
    let xV = null;

    function HV() {
      if (null === xV) {
        const VV = new URLSearchParams(window.location.search).get("msaa");
        xV = pV.b.get("clientEscMenuOptions").antiAliasing && ("0" === VV || "1" !== VV && !(0, SV.d)("antiAliasing") && (0, uV.h)())
      }
      return xV
    }

    function mV(VV) {
      const XV = "number" === typeof VV ? Date.now() - VV : -1;
      return XV >= 0 && XV < oV
    }
    let VX = null;

    function XX() {
      return VX ??= (0, fV.getDeviceDefaultPixelScale)(), PX(VX)
    }

    function PX(VV) {
      const XV = pV.b.get("clientEscMenuOptions");
      return XV.pixelSmoothing && !(0, SV.d)("pixelScale") && XV.pixelScale === VV
    }
    let tX = null,
      pX = 0;

    function fX() {
      if (null === tX || pX !== qV()) {
        var VV;
        pX = qV();
        const XV = Number(null !== (VV = new URLSearchParams(window.location.search).get(hV)) && void 0 !== VV ? VV : ""),
          PV = GV();
        if (XV > 0 && XV <= 1) tX = (0, gV.E)(PV, PV[0] / XV);
        else {
          const VV = MV(),
            XV = IX(PV, qV()),
            tV = !(0, uV.m)() && mV(null === VV || void 0 === VV ? void 0 : VV.heldAt) && (null === VV || void 0 === VV ? void 0 : VV.heldTarget) === qV() ? null === VV || void 0 === VV ? void 0 : VV.heldN : void 0;
          tX = "number" === typeof tV ? Math.min(XV, (0, gV.E)(PV, tV)) : XV
        }
      }
      return tX
    }

    function IX(VV, XV) {
      return (0, gV.E)(VV, (0, gV.H)(XV))
    }

    function SX(VV, XV, PV) {
      const tV = VV.length - 1;
      return !(0, fV.isMobile)() || NV() > 0 && (0, uV.h)() ? tV : Math.min(tV, Math.max(PV, IX(VV, XV) + jV.c.pixels.mobileRungsBelowStart))
    }

    function gX(VV, XV) {
      var PV;
      const tV = XV.indexOf(null !== (PV = VV.failedUpN) && void 0 !== PV ? PV : -1);
      return tV >= 0 && mV(VV.failedUpAt) ? {
        step: tV,
        untilMs: performance.now() + jV.c.stepUp.failWaitsMs[0]
      } : null
    }
    let jX = null,
      ZX = !1,
      cX = "";
    const bX = new Set;

    function kX() {
      for (const VV of bX) VV()
    }

    function LX() {
      return ZX ? null : (EX(), null === jX ? (null !== VX || null !== (0, fV.peekGpuVendor)() ? XX() : PX(1)) ? fX() : null : XX() ? jX.currentStep() : null)
    }

    function TX() {
      const VV = LX();
      if (null === VV) return null;
      const XV = GV(),
        PV = XV[Math.min(VV, XV.length - 1)];
      return PV === wX() ? null : PV
    }

    function wX() {
      return (0, gV.B)(pV.b.get("clientEscMenuOptions").pixelScale, (0, gV.L)())
    }

    function nX() {
      return null !== jX && null !== TX()
    }

    function eX() {
      if (null === jX) return !1;
      const VV = TX();
      return null !== VV && VV > wX()
    }

    function sX() {
      kX()
    }

    function YX(VV) {
      return bX.add(VV), () => {
        bX.delete(VV)
      }
    }

    function UX(VV, XV, PV) {
      var pV;
      if (null !== jX || ZX || (0, uV.m)()) return;
      const fV = (0, zV.d)(VV, XV, PV);
      null !== fV && ((0, uV.p)(fV.vendor), "" !== fV.renderer && (0, tV.n)(fV.vendor, fV.renderer)), cX = `${VV}:${(null===fV||void 0===fV?void 0:fV.renderer)||(null===fV||void 0===fV?void 0:fV.vendor)||""}`, (null === (pV = MV()) || void 0 === pV ? void 0 : pV.gpu) !== cX && (ZV.l.setItem(RV(), {
        gpu: cX
      }), tX = null), lX(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var VV;
          null === (VV = jX) || void 0 === VV || VV.hidden()
        } catch (XV) {
          iX(), console.error("The quality steps stopped", XV)
        }
      }))
    }
    let CX = 0;

    function lX() {
      var VV;
      const XV = null !== (VV = MV()) && void 0 !== VV ? VV : {
          gpu: cX
        },
        PV = GV();
      CX = qV();
      const tV = fX();
      jX = new iV({
          changed: kX,
          Pc: () => {
            OX({
              heldN: void 0
            })
          },
          Zg: VV => {
            var XV;
            const PV = GV()[VV],
              tV = {
                heldN: PV,
                heldAt: Date.now(),
                heldTarget: qV()
              };
            (null === (XV = MV()) || void 0 === XV ? void 0 : XV.failedUpN) === PV && (tV.failedUpN = void 0), OX(tV)
          },
          upFailed: VV => {
            OX({
              failedUpN: GV()[VV],
              failedUpAt: Date.now()
            })
          },
          noGain: VV => {
            OX({
              noGain: null === VV ? void 0 : AV(VV)
            })
          }
        }, {
          lowest: SX(PV, CX, tV),
          startStep: tV,
          noGain: yV(XV.noGain),
          upWait: gX(XV, PV),
          probeShare: NV()
        }),
        function(VV) {
          const XV = {
            get step() {
              return VV.currentStep()
            },
            get n() {
              var VV;
              return null !== (VV = TX()) && void 0 !== VV ? VV : wX()
            },
            get scale() {
              var VV;
              return GV()[0] / (null !== (VV = TX()) && void 0 !== VV ? VV : wX())
            },
            get msaaOff() {
              return HV()
            },
            get probeShare() {
              return NV()
            },
            log: VV.log,
            windows: VV.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: XV,
            configurable: !0
          })
        }(jX), kX()
    }

    function EX() {
      null !== jX && qV() !== CX && (tX = null, lX())
    }

    function OX(VV) {
      ZV.l.setItem(RV(), {
        ...MV(),
        ...VV,
        gpu: cX
      })
    }
    let FX = 0,
      KX = 0,
      rX = 0,
      WX = !1;

    function dX() {
      FX++
    }

    function aX(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      EX(), null !== jX && (VV - rX >= 1e3 && (WX = FX - KX > jV.c.sceneChange.meshesPerSecond, KX = FX, rX = VV), DV.c.isHeld() || vV.d.isHeld() ? jX.paused(VV) : jX.frame(VV, XV, PV && !document.hidden && XX(), WX || tV > 0 || (0, IV.l)()))
    }

    function iX() {
      if (!ZX) {
        ZX = !0, null !== jX && (jX = null, OX({
          noGain: void 0
        }));
        try {
          kX()
        } catch (VV) {
          console.error("The quality steps' resize to the player's n failed", VV)
        }
      }
    }

    function zX() {
      var VV;
      null === (VV = jX) || void 0 === VV || VV.resized(performance.now())
    }
  },
  36361: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(112),
      pV = PV(143);

    function fV(VV, XV, PV) {
      if ("webgpu" === VV) return PV ? ((0, tV.seedGpuVendor)(PV), {
        vendor: PV,
        renderer: ""
      }) : null;
      try {
        const PV = function(VV, XV) {
          if ("transferControlToOffscreen" in XV) return "webgl" === VV ? XV.getContext("webgl2") : XV.getContext("webgl");
          return XV.getContext("webgl2")
        }(VV, XV);
        "webgl" === VV && PV && (0, pV.y)(PV);
        const fV = null === PV || void 0 === PV ? void 0 : PV.getExtension("WEBGL_debug_renderer_info");
        if (PV && fV) {
          const VV = String(PV.getParameter(fV.UNMASKED_VENDOR_WEBGL)),
            XV = String(PV.getParameter(fV.UNMASKED_RENDERER_WEBGL));
          return (0, tV.seedGpuVendor)(VV), (0, pV.E)(VV, XV), {
            vendor: VV,
            renderer: XV
          }
        }
        PV && (0, pV.E)(String(PV.getParameter(PV.VENDOR)), String(PV.getParameter(PV.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);