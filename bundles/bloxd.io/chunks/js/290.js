export const id = 290;
export const ids = [290];
export const modules = {
  38512: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tP,
      f: () => SP,
      h: () => XP,
      i: () => IP,
      m: () => bP,
      o: () => mP,
      p: () => zP,
      t: () => YP,
      x: () => kP,
      A: () => NP,
      E: () => iP
    });
    var Fw = Uw(997),
      Dw = Uw(18),
      uw = Uw(127),
      jw = Uw(2162),
      pw = Uw(6915),
      ow = Uw(5836),
      Lw = Uw(5841),
      Kw = Uw(5966),
      tw = Uw(5964),
      ew = Uw(36);
    const {
      windows: Qw,
      target: hw,
      stepDown: Ew,
      stepUp: Zw,
      noGain: gw,
      probe: Ww
    } = Lw.b, nw = 1e3 / 60 * 1.08, sw = 1e3 / 55, aw = 1e3 / 45, Aw = 1e3 / 30 * .92, lw = 1e3 / 30 * 1.08;
    class dw {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ww, Pw) {
        const Uw = ww - this.lastMs;
        this.lastMs = ww;
        const Fw = function(ww) {
          if (ww <= 0 || ww > 100) return -1;
          if (ww <= nw) return 0;
          if (ww >= sw && ww <= aw) return 1;
          return ww >= Aw && ww <= lw ? 2 : -1
        }(Uw);
        0 === Fw && 2 === this.runBand && Pw && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Fw !== this.runBand && (this.runBand = Fw, this.runLength = 0), Fw < 0 || ++this.runLength < 3 || (0 === Fw ? this.votes60++ : 1 === Fw ? (this.votesMid++, this.sumMidMs += Uw) : (this.votes30++, Pw && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Hw(ww, Pw, Uw) {
      const {
        fast: Fw,
        masked: Dw,
        longFrame: uw,
        paced: jw
      } = ww;
      return !uw && (Fw && !jw || Pw) ? Dw && !Uw ? "hold" : "rise" : Dw ? ww.dropping ? "break" : "hold" : (uw ? Fw || Pw : Fw && !Uw) ? "hold" : "break"
    }
    const qw = Qw.windowMs,
      Mw = Qw.settleMs,
      mw = Qw.graceMs,
      fw = Qw.minIntervals,
      Bw = 1e3 * fw / qw,
      zw = Math.floor(1e4 / qw),
      Yw = gw.backoffMs,
      Sw = gw.maxMs;
    class iw {
      constructor(ww, Pw) {
        let {
          lowest: Uw,
          startStep: Fw = 0,
          noGain: Dw = null,
          storesNoGain: uw = !0,
          upWait: jw = null,
          probeShare: pw = 0,
          fpsCap: ow = null
        } = Pw;
        this.hooks = ww, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Ww.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new dw, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(hw.maxFps, null !== ow && void 0 !== ow ? ow : hw.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Uw, this.probeShare = pw, this.step = Math.min(Fw, Uw), this.storesNoGain = uw, this.noGain = uw ? Dw : null, this.climbing = this.step > 0;
        const Lw = Uw + 1;
        this.downUntilMs = new Array(Lw).fill(0), this.downBackoffMs = new Array(Lw).fill(0), this.noGainFps = new Array(Lw).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(Lw).fill(0), this.lenientUpFps = new Array(Lw).fill(0), this.lenientUpAtMs = new Array(Lw).fill(0), this.upFailures = new Array(Lw).fill(0), this.upUntilMs = new Array(Lw).fill(0), this.probeFailures = new Array(Lw).fill(0), this.probeUntilMs = new Array(Lw).fill(0), null !== jw && jw.step >= 0 && jw.step < Lw && (this.upUntilMs[jw.step] = jw.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ww, Uw && !Fw), !Uw) return void this.leave(ww);
        const Dw = ww - this.lastFrameMs,
          uw = this.resizeStall(ww);
        if (Dw > 2e3 && !uw && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ww, this.quietUntilMs = Math.max(this.quietUntilMs, ww + mw), this.graceUntilMs = ww + mw, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Dw > 500 && (this.hitch(ww), uw && (this.slowStartMs = -1)), this.lastFrameMs = ww, ww >= this.quietUntilMs && this.countWindow(ww, Pw, Fw) || Pw && ww >= this.graceUntilMs && this.countSlow(ww, Fw)
      }
      countWindow(ww, Pw, Uw) {
        if (this.windowStartMs < 0) return !!Pw && (this.windowStartMs = ww, this.lastDrawnMs = ww, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Uw, !1);
        if (this.windowMasked ||= Uw, !Pw) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ww - this.lastDrawnMs), this.lastDrawnMs = ww;
        const Fw = ww - this.windowStartMs;
        if (Fw < qw) return !1;
        const Dw = this.windowIntervals,
          uw = 1e3 * Dw / Fw,
          jw = this.windowHeld,
          pw = this.windowMaxIntervalMs,
          ow = this.windowMasked;
        if (this.windowStartMs = -1, Dw < fw) return !1;
        this.slowStartMs = -1;
        const Lw = this.targetFps();
        return this.decide(uw, 1, {
          fast: uw >= Lw * hw.cleanShare,
          dropping: uw < Lw * hw.dropShare,
          masked: ow,
          longFrame: pw > hw.cleanMaxIntervalMs,
          paced: jw > hw.maxHeldFrames && uw < .999 * Lw
        }, ww), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ww, Pw) {
        if (this.slowStartMs < 0) return this.slowStartMs = ww, this.slowIntervals = 0, void(this.slowMasked = Pw);
        this.slowMasked ||= Pw, this.slowIntervals++;
        const Uw = ww - this.slowStartMs;
        if (Uw < 1e4) return;
        const Fw = 1e3 * this.slowIntervals / Uw,
          Dw = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ww, Pw), Fw < Bw && (this.windowStartMs = -1, this.decide(Fw, zw, {
          fast: !1,
          dropping: !0,
          masked: Dw,
          longFrame: !1,
          paced: !1
        }, ww))
      }
      resizeStall(ww) {
        return this.lastFrameMs - this.resizedMs <= Mw && ww - this.lastFrameMs <= 15e3
      }
      paused(ww) {
        this.refresh.frame(ww, !1), ww - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ww + mw), this.graceUntilMs = ww + mw), this.lastFrameMs = ww, this.slowStartMs = -1, this.hitch(ww)
      }
      resized(ww) {
        this.resizedMs = ww, this.hitch(ww)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(ww) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(ww))
      }
      hitch(ww) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ww + Mw)
      }
      left(ww) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Pw = this.phase;
        "watch" !== Pw.kind && (this.phase = {
          kind: "watch"
        }, "down" === Pw.kind && (this.downUntilMs[Pw.from] = ww + Yw, this.noGainFps[Pw.from] = 0, 0 === Pw.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ww + Yw)
        })), this.setStep(Pw.from, 0, ww, "left"), "up" === Pw.kind && (this.climbed = Pw.fromClimbed))
      }
      decide(ww, Pw, Uw, Fw) {
        const {
          dropping: Dw,
          masked: uw
        } = Uw;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Fw,
          step: this.step,
          fps: Math.round(10 * ww) / 10,
          windows: Pw,
          masked: uw,
          dropping: Dw
        });
        const jw = this.phase;
        switch (jw.kind) {
          case "watch": {
            uw || 1 !== Pw || (this.baseFps[this.baseNext] = ww, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const jw = !Dw && this.keptAfterDip(this.step) && ww >= this.keptFps[this.step] * Zw.recoverGain;
            return void this.watch(ww, Pw, Hw(Uw, jw, !1), Dw, uw, Fw)
          }
          case "down": {
            if (jw.judged += Pw, jw.fpsSum += ww * Pw, jw.minFps = Math.min(jw.minFps, ww), uw || (jw.clean += Pw, jw.cleanFpsSum += ww * Pw, jw.cleanMinFps = Math.min(jw.cleanMinFps, ww)), jw.judged < Ew.judgeWindows) return;
            const Uw = jw.clean > 0 ? jw.cleanFpsSum / jw.clean : jw.fpsSum / jw.judged;
            if (Uw >= jw.fromFps * Ew.keepGain) {
              const ww = jw.clean > 0 ? jw.cleanMinFps : jw.minFps;
              this.keepDown(jw.from, jw.fromFps, Uw, Math.min(ww, jw.fromFps * Ew.keepGain), Fw)
            } else this.noGainFrom(jw, Uw, Fw);
            return
          }
          case "up": {
            const Pw = this.keptAfterDip(jw.from),
              pw = Hw(Uw, Pw && !Dw, !0);
            if ("hold" === pw && (jw.maskedHolds += uw ? 1 : 0, ++jw.holds <= Zw.trialHoldWindows)) return;
            if ("rise" !== pw) return uw || "hold" === pw && jw.maskedHolds > 0 ? this.spoilTrial(jw, ww, Fw) : this.failTrialOf(jw, ww, Fw), void(this.climbed = jw.fromClimbed);
            if (jw.fpsSum += ww, uw || (jw.cleanJudged++, jw.cleanFpsSum += ww), ++jw.judged >= Zw.trialWindows) {
              const Uw = jw.cleanJudged > 0,
                Dw = Uw ? jw.cleanFpsSum / jw.cleanJudged : jw.fpsSum / jw.judged;
              if (Pw && !this.probeBarMet(Dw, jw.baseFps)) return Uw ? this.failTrialOf(jw, ww, Fw) : this.spoilTrial(jw, ww, Fw), void(this.climbed = jw.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: jw.from,
                heldWindows: 0,
                below: jw.fromClimbed
              }, this.lenientUpFps[this.step] = Pw ? jw.fpsSum / jw.judged : 0, this.lenientUpAtMs[this.step] = Fw, this.record(Fw, ww, "up_kept")
            }
            return
          }
        }
      }
      watch(ww, Pw, Uw, Fw, Dw, uw) {
        const jw = this.climbed;
        null !== jw && !Fw && !Dw && ++jw.heldWindows >= Zw.heldWindows && (this.climbed = null, this.record(uw, ww, "held"), this.hooks.held(this.step)), Fw ? (this.dropRun += Pw, this.dropRunFpsSum += ww * Pw, this.dropRunMasked ||= Dw, Dw || (this.dropRunClean += Pw, this.dropRunCleanFpsSum += ww * Pw)) : this.resetDropRun(), "hold" !== Uw && (this.cleanRun = "rise" === Uw ? this.cleanRun + 1 : 0), Fw ? this.probeQuiet = 0 : Dw || this.probeQuiet++;
        const pw = null !== this.climbed ? Zw : Ew;
        if (this.dropRun >= (this.dropRunMasked ? pw.maskedWindows : pw.dropWindows)) {
          const Pw = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            Uw = this.dropRunClean >= Ew.dropWindows && Pw < this.noGainFps[this.step] * gw.heavierShare;
          this.resetDropRun();
          const Fw = this.climbed;
          return void(null !== Fw ? (this.failUp(this.step, Fw.from, ww, uw), this.climbed = Fw.below) : this.step < this.lowest && (Uw || this.waitOver(uw)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Pw,
            early: !this.waitOver(uw),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Pw, uw, "down")))
        }
        const ow = this.step - 1;
        ow < 0 || uw < this.upUntilMs[ow] || (this.cleanRun >= (this.climbing ? Zw.climbWindows : Zw.cleanWindows) ? this.tryUp(ww, uw, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Ww.windows && this.baseCount > 0 && uw >= this.probeUntilMs[ow] && this.tryUp(ww, uw, "probe"))
      }
      tryUp(ww, Pw, Uw) {
        const Fw = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Fw,
          probe: "probe" === Uw,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ww, Pw, Uw)
      }
      probeBarMet(ww, Pw) {
        return 0 === this.probeShare || 0 === Pw || ww >= Math.min(Pw, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ww = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ww, Pw) => ww - Pw)),
          Pw = ww.length >> 1;
        return 0 === ww.length ? 0 : ww.length % 2 === 1 ? ww[Pw] : (ww[Pw - 1] + ww[Pw]) / 2
      }
      waitOver(ww) {
        return !(0 === this.step && null !== this.noGain && ww < this.noGain.untilMs) && ww >= this.downUntilMs[this.step]
      }
      keptAfterDip(ww) {
        return this.keptFps[ww] > 0
      }
      keepDown(ww, Pw, Uw, Fw, Dw) {
        this.watchAt(this.step), this.keptFps[this.step] = Fw;
        const uw = this.lenientUpFps[ww];
        uw > 0 && Dw - this.lenientUpAtMs[ww] < Zw.lenientFailMs && Pw * Zw.recoverGain >= uw && this.failTrial(ww, Dw), this.downBackoffMs[ww] = 0, this.noGainFps[ww] = 0, this.record(Dw, Uw, "down_kept"), 0 === ww && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Qt(this.step)
      }
      noGainFrom(ww, Pw, Uw) {
        var Fw, Dw;
        let {
          from: uw,
          fromFps: jw,
          early: pw
        } = ww;
        const ow = 0 === uw && this.storesNoGain,
          Lw = ow ? null !== (Fw = null === (Dw = this.noGain) || void 0 === Dw ? void 0 : Dw.backoffMs) && void 0 !== Fw ? Fw : 0 : this.downBackoffMs[uw],
          Kw = 0 === Lw ? Yw : pw ? Lw : Math.min(2 * Lw, Sw),
          tw = Math.max(jw, Pw);
        this.downBackoffMs[uw] = Kw, this.downUntilMs[uw] = Uw + Kw, this.noGainFps[uw] = tw, ow && (this.noGain = {
          untilMs: Uw + Kw,
          backoffMs: Kw,
          fps: tw
        }, this.hooks.noGain(this.noGain)), this.watchAt(uw), this.setStep(uw, Pw, Uw, "no_gain")
      }
      spoilTrial(ww, Pw, Uw) {
        ww.probe && (this.probeUntilMs[this.step] = Uw + Zw.failWaitsMs[0]), this.watchAt(ww.from), this.setStep(ww.from, Pw, Uw, "spoiled")
      }
      failTrialOf(ww, Pw, Uw) {
        if (!ww.probe) return void this.failUp(this.step, ww.from, Pw, Uw);
        const Fw = Zw.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Uw + Fw[Math.min(++this.probeFailures[this.step], Fw.length) - 1], this.watchAt(ww.from), this.setStep(ww.from, Pw, Uw, "up_failed")
      }
      failUp(ww, Pw, Uw, Fw) {
        this.failTrial(ww, Fw), this.watchAt(Pw), this.setStep(Pw, Uw, Fw, "up_failed")
      }
      failTrial(ww, Pw) {
        this.climbing = !1, this.lenientUpFps[ww] = 0;
        const Uw = Zw.failWaitsMs;
        this.upUntilMs[ww] = Pw + Uw[Math.min(++this.upFailures[ww], Uw.length) - 1], this.hooks.upFailed(ww)
      }
      watchAt(ww) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ww === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ww, Pw, Uw, Fw) {
        const Dw = ww !== this.step;
        Dw && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ww, this.record(Uw, Pw, Fw), Dw && (this.slowStartMs = -1, this.resized(Uw), this.hooks.changed(ww, this.log[this.log.length - 1]))
      }
      record(ww, Pw, Uw) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ww,
          step: this.step,
          fps: Math.round(10 * Pw) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Uw
        })
      }
    }
    var kw = Uw(1004),
      xw = Uw(897);
    const Gw = ["target", "chosen", "stopped"];
    const vw = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Cw(ww) {
      var Pw;
      const Uw = Math.floor(ww + 1e-6),
        Fw = null !== (Pw = vw[Uw]) && void 0 !== Pw ? Pw : "many";
      return ww - Uw < .001 ? Fw : `${Fw} plus`
    }

    function yw(ww) {
      let {
        fps: Pw,
        targetFps: Uw
      } = ww;
      if (null === Pw || null === Uw || Uw <= 0) return "fps unread";
      const {
        cleanShare: Fw,
        dropShare: Dw
      } = Lw.b.target;
      return Pw >= Uw * Fw ? "fps at target" : Pw < Uw * Dw ? "fps dropping" : "fps near target"
    }

    function Rw(ww) {
      let {
        dpr: Pw,
        displayScale: Uw
      } = ww;
      return null === Uw ? "display scale none" : Math.abs(Pw - Uw) < .001 ? "display scale same" : "display scale zoomed"
    }

    function Ow() {
      var ww, Pw;
      if ("undefined" === typeof document) return !1;
      const Uw = document;
      return null !== (null !== (ww = null !== (Pw = Uw.fullscreenElement) && void 0 !== Pw ? Pw : Uw.webkitFullscreenElement) && void 0 !== ww ? ww : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const Tw = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(ww) {
        const Pw = !Gw.includes(ww);
        return !(this.sent.has(ww) || Pw && this.governorSent >= 3) && (this.sent.add(ww), Pw && this.governorSent++, !0)
      }
    };
    var Jw = Uw(38517),
      Vw = Uw(3135),
      rw = Uw(6031),
      Iw = Uw(6890);
    const Xw = "autoGraphics",
      Nw = "autoGraphicsProbe",
      bw = 6048e5,
      wP = "startScale";

    function PP() {
      return (0, ow.H)(Dw.d.get("clientEscMenuOptions").pixelScale) * (0, ow.B)()
    }

    function UP() {
      const ww = PP(),
        Pw = (0, ow.m)(ww);
      return (0, tw.b)() ? function(ww, Pw) {
        const Uw = nP(ww, Pw) + 1;
        return ww.slice(Uw < ww.length ? Uw : 0)
      }(Pw, ww) : null === (0, tw.g)() ? Pw : Pw.slice(nP(Pw, ww))
    }
    let FP = null;

    function DP() {
      if (null === FP) {
        const ww = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Pw,
            weakKeepShare: Uw
          } = Lw.b.probe;
        if (null === ww) FP = {
          share: (0, Kw.g)() ? Uw : 0,
          byUrl: !1
        };
        else {
          const Fw = Number(ww),
            Dw = 1 === Fw ? (0, Vw.f)() ? Uw : Pw : Fw > .5 && Fw < 1 ? Fw : 0;
          0 !== Fw && 0 === Dw && console.warn(`?stepProbe=${ww} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), FP = {
            share: Dw,
            byUrl: Dw > 0
          }
        }
      }
      return FP
    }

    function uP() {
      return DP().share
    }

    function jP() {
      return DP().byUrl ? Nw : Xw
    }

    function pP() {
      const ww = ew.h.getItem(jP());
      return "object" !== typeof ww || null === ww || "string" !== typeof ww.gpu ? null : ww
    }

    function oP(ww) {
      return {
        untilEpochMs: Date.now() + (ww.untilMs - performance.now()),
        backoffMs: ww.backoffMs,
        fps: ww.fps
      }
    }

    function LP(ww) {
      return void 0 === ww || "number" !== typeof ww.fps ? null : {
        untilMs: performance.now() + (ww.untilEpochMs - Date.now()),
        backoffMs: ww.backoffMs,
        fps: ww.fps
      }
    }
    let KP = null;

    function tP() {
      if (null === KP) {
        const ww = new URLSearchParams(window.location.search).get("msaa");
        KP = Dw.d.get("clientEscMenuOptions").antiAliasing && ("0" === ww || "1" !== ww && !(0, pw.f)("antiAliasing") && (0, Vw.f)())
      }
      return KP
    }

    function eP(ww) {
      const Pw = "number" === typeof ww ? Date.now() - ww : -1;
      return Pw >= 0 && Pw < bw
    }
    let QP = null;

    function hP() {
      return QP ??= (0, uw.getDeviceDefaultPixelScale)(), EP(QP)
    }

    function EP(ww) {
      const Pw = Dw.d.get("clientEscMenuOptions");
      return Pw.pixelSmoothing && !(0, pw.f)("pixelScale") && Pw.pixelScale === ww
    }
    let ZP = null,
      gP = 0;

    function WP() {
      if (null === ZP || gP !== PP()) {
        var ww;
        gP = PP();
        const Pw = Number(null !== (ww = new URLSearchParams(window.location.search).get(wP)) && void 0 !== ww ? ww : ""),
          Uw = UP();
        if (Pw > 0 && Pw <= 1) ZP = (0, ow.w)(Uw, Uw[0] / Pw);
        else {
          const ww = pP(),
            Pw = nP(Uw, PP()),
            Fw = !(0, Vw.m)() && eP(null === ww || void 0 === ww ? void 0 : ww.heldAt) && (null === ww || void 0 === ww ? void 0 : ww.heldTarget) === PP() ? null === ww || void 0 === ww ? void 0 : ww.heldN : void 0;
          ZP = "number" === typeof Fw ? Math.min(Pw, (0, ow.w)(Uw, Fw)) : Pw
        }
      }
      return ZP
    }

    function nP(ww, Pw) {
      return (0, ow.w)(ww, (0, ow.A)(Pw))
    }

    function sP(ww, Pw, Uw) {
      const Fw = ww.length - 1,
        Dw = nP(ww, Pw);
      if (!(0, uw.isMobile)()) {
        const Pw = ww[Dw] * Lw.b.pixels.desktopCeilingRatio - 1e-9;
        let uw = Dw;
        for (; uw < Fw && ww[uw + 1] < Pw;) uw++;
        return Math.max(Uw, uw)
      }
      return uP() > 0 && ((0, Vw.f)() || (0, Kw.g)()) ? Fw : Math.min(Fw, Math.max(Uw, Dw + Lw.b.pixels.mobileRungsBelowStart))
    }

    function aP(ww, Pw) {
      var Uw;
      const Fw = Pw.indexOf(null !== (Uw = ww.failedUpN) && void 0 !== Uw ? Uw : -1);
      return Fw >= 0 && eP(ww.failedUpAt) ? {
        step: Fw,
        untilMs: performance.now() + Lw.b.stepUp.failWaitsMs[0]
      } : null
    }
    let AP = null,
      lP = !1,
      dP = "";
    const HP = new Set;

    function qP() {
      for (const ww of HP) ww()
    }

    function MP() {
      return lP ? null : (CP(), null === AP ? (null !== QP || null !== (0, uw.peekGpuVendor)() ? hP() : EP(1)) ? WP() : null : hP() ? AP.currentStep() : null)
    }

    function mP() {
      const ww = MP();
      if (null === ww) return null;
      const Pw = UP(),
        Uw = Pw[Math.min(ww, Pw.length - 1)];
      return Uw === fP() ? null : Uw
    }

    function fP() {
      return (0, ow.r)(Dw.d.get("clientEscMenuOptions").pixelScale, (0, ow.B)())
    }

    function BP() {
      if (!(0, tw.b)()) return fP();
      const ww = UP();
      return ww[nP(ww, PP())]
    }

    function zP() {
      const ww = null === AP ? null : mP();
      return null !== ww && ww !== BP()
    }

    function YP() {
      const ww = null === AP ? null : mP();
      return null !== ww && ww > BP()
    }

    function SP() {
      qP(), OP("chosen", RP())
    }

    function iP(ww) {
      return HP.add(ww), () => {
        HP.delete(ww)
      }
    }

    function kP(ww, Pw, Uw) {
      var Dw;
      if (null !== AP || lP || (0, Vw.m)()) return;
      const uw = (0, Jw.d)(ww, Pw, Uw);
      null !== uw && ((0, Vw.n)(uw.vendor), "" !== uw.renderer && (0, Fw.w)(uw.vendor, uw.renderer)), dP = `${ww}:${(null===uw||void 0===uw?void 0:uw.renderer)||(null===uw||void 0===uw?void 0:uw.vendor)||""}`, (null === (Dw = pP()) || void 0 === Dw ? void 0 : Dw.gpu) !== dP && (ew.h.setItem(jP(), {
        gpu: dP
      }), ZP = null), vP(), yP.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ww;
          null === (ww = AP) || void 0 === ww || ww.hidden()
        } catch (Pw) {
          NP(), console.error("The quality steps stopped", Pw)
        }
      }))
    }
    let xP = 0,
      GP = !0;

    function vP() {
      var ww;
      const Pw = null !== (ww = pP()) && void 0 !== ww ? ww : {
          gpu: dP
        },
        Uw = UP();
      xP = PP();
      const Fw = WP();
      GP = Uw[0] === (0, ow.m)(xP)[0] && null === (0, tw.g)(), AP = new iw({
          changed: (ww, Pw) => {
            qP(), OP(Pw.why, {
              fps: "left" === Pw.why ? null : Pw.fps,
              targetFps: Pw.targetFps
            })
          },
          Qt: () => {
            cP({
              heldN: void 0
            })
          },
          held: ww => {
            var Pw;
            const Uw = UP()[ww],
              Fw = {
                heldN: Uw,
                heldAt: Date.now(),
                heldTarget: PP()
              };
            (null === (Pw = pP()) || void 0 === Pw ? void 0 : Pw.failedUpN) === Uw && (Fw.failedUpN = void 0), cP(Fw)
          },
          upFailed: ww => {
            cP({
              failedUpN: UP()[ww],
              failedUpAt: Date.now()
            })
          },
          noGain: ww => {
            cP({
              noGain: null === ww ? void 0 : oP(ww)
            })
          }
        }, {
          lowest: sP(Uw, xP, Fw),
          startStep: Fw,
          noGain: GP ? LP(Pw.noGain) : null,
          storesNoGain: GP,
          upWait: aP(Pw, Uw),
          probeShare: uP(),
          fpsCap: (0, tw.g)()
        }),
        function(ww) {
          const Pw = {
            get step() {
              return ww.currentStep()
            },
            get n() {
              var ww;
              return null !== (ww = mP()) && void 0 !== ww ? ww : fP()
            },
            get scale() {
              var ww;
              return (0, ow.m)(PP())[0] / (null !== (ww = mP()) && void 0 !== ww ? ww : fP())
            },
            get msaaOff() {
              return tP()
            },
            get probeShare() {
              return uP()
            },
            log: ww.log,
            windows: ww.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Pw,
            configurable: !0
          })
        }(AP), qP()
    }

    function CP() {
      if (null !== AP && PP() !== xP) {
        const ww = RP();
        ZP = null, vP(), OP("target", ww)
      }
    }
    const yP = new class {
      constructor(ww, Pw) {
        this.send = ww, this.read = Pw, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(ww, Pw) {
        const Uw = this.last;
        null !== Uw && this.guarded((() => {
          const Fw = this.read();
          if (Fw.n !== Uw.n || Fw.target !== Uw.target) {
            const Dw = "target" === ww && Fw.pixelScale !== Uw.pixelScale ? "chosen" : ww;
            this.send({
              fromN: Uw.n,
              toN: Fw.n,
              fromTarget: Uw.target,
              toTarget: Fw.target,
              pixelScale: Fw.pixelScale,
              why: Dw,
              ...Pw
            })
          }
          this.last = Fw
        }))
      }
      guarded(ww) {
        try {
          ww()
        } catch (Pw) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", Pw)
        }
      }
    }((function(ww) {
      try {
        if (!Tw.take(ww.why)) return;
        const Pw = function(ww) {
            var Pw;
            return {
              ...ww,
              dpr: (0, ow.k)(),
              displayScale: null !== (Pw = (0, kw.d)()) && void 0 !== Pw ? Pw : null,
              fullscreen: Ow(),
              iframe: (0, xw.e)(),
              pageMs: performance.now()
            }
          }(ww),
          Fw = function(ww) {
            const {
              fromN: Pw,
              toN: Uw,
              why: Fw,
              fullscreen: Dw,
              iframe: uw
            } = ww;
            return [`pixel n ${Cw(Pw)} to ${Cw(Uw)}`, Fw, yw(ww), Rw(ww), "fullscreen " + (Dw ? "yes" : "no"), "iframe " + (uw ? "yes" : "no")].join(", ")
          }(Pw),
          Dw = function(ww) {
            return {
              why: ww.why,
              fps: null === ww.fps ? "unread" : "read",
              displayScale: null === ww.displayScale ? "none" : "measured",
              fullscreen: String(ww.fullscreen),
              iframe: String(ww.iframe)
            }
          }(Pw),
          uw = function(ww) {
            const Pw = {
              fromN: ww.fromN,
              toN: ww.toN,
              fromTarget: ww.fromTarget,
              toTarget: ww.toTarget,
              pixelScale: ww.pixelScale,
              dpr: ww.dpr,
              pageMinutes: Math.round(ww.pageMs / 6e4 * 100) / 100
            };
            return null !== ww.fps && (Pw.fps = ww.fps), null !== ww.targetFps && (Pw.targetFps = ww.targetFps), null !== ww.displayScale && (Pw.displayScale = ww.displayScale), Pw
          }(Pw);
        Promise.all([Uw.e(110), Uw.e(125), Uw.e(310), Uw.e(170), Uw.e(190)]).then((() => Uw(41390))).then((ww => {
          let {
            reportPixelNChange: Uw
          } = ww;
          Uw(Pw.why, Fw, Dw, uw)
        })).catch((ww => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", ww)
        }))
      } catch (Pw) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", Pw)
      }
    }), (() => {
      var ww;
      const Pw = (0, ow.H)(Dw.d.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (ww = mP()) && void 0 !== ww ? ww : fP(),
        target: PP(),
        pixelScale: Pw,
        auto: hP()
      }
    }));

    function RP() {
      var ww, Pw, Uw, Fw, Dw;
      return {
        fps: null !== (ww = null === (Pw = AP) || void 0 === Pw || null === (Uw = Pw.windows.at(-1)) || void 0 === Uw ? void 0 : Uw.fps) && void 0 !== ww ? ww : null,
        targetFps: null !== (Fw = null === (Dw = AP) || void 0 === Dw ? void 0 : Dw.lastTarget()) && void 0 !== Fw ? Fw : null
      }
    }

    function OP(ww, Pw) {
      null !== AP && PP() !== xP || yP.note(ww, Pw)
    }

    function cP(ww) {
      ew.h.setItem(jP(), {
        ...pP(),
        ...ww,
        gpu: dP
      })
    }
    let TP = 0,
      JP = 0,
      VP = 0,
      rP = !1;

    function IP() {
      TP++
    }

    function XP(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (CP(), null === AP) return;
      ww - VP >= 1e3 && (rP = TP - JP > Lw.b.sceneChange.meshesPerSecond, JP = TP, VP = ww);
      const Dw = hP(),
        uw = yP.lastAuto();
      null !== uw && Dw !== uw && OP("chosen", RP()), Iw.e.isHeld() || rw.b.isHeld() ? AP.paused(ww) : AP.frame(ww, Pw, Uw && !document.hidden && Dw, rP || Fw > 0 || (0, jw.q)())
    }

    function NP() {
      if (lP) return;
      lP = !0;
      const ww = RP();
      null !== AP && (AP = null, GP && cP({
        noGain: void 0
      }));
      try {
        qP()
      } catch (Pw) {
        console.error("The quality steps' resize to the player's n failed", Pw)
      }
      OP("stopped", ww)
    }

    function bP() {
      var ww;
      null === (ww = AP) || void 0 === ww || ww.resized(performance.now())
    }
  },
  38517: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(127),
      Dw = Uw(840);

    function uw(ww, Pw, Uw) {
      if ("webgpu" === ww) return Uw ? ((0, Fw.seedGpuVendor)(Uw), {
        vendor: Uw,
        renderer: ""
      }) : null;
      try {
        const Uw = function(ww, Pw) {
          if ("transferControlToOffscreen" in Pw) return "webgl" === ww ? Pw.getContext("webgl2") : Pw.getContext("webgl");
          return Pw.getContext("webgl2")
        }(ww, Pw);
        "webgl" === ww && Uw && (0, Dw.L)(Uw);
        const uw = null === Uw || void 0 === Uw ? void 0 : Uw.getExtension("WEBGL_debug_renderer_info");
        if (Uw && uw) {
          const ww = String(Uw.getParameter(uw.UNMASKED_VENDOR_WEBGL)),
            Pw = String(Uw.getParameter(uw.UNMASKED_RENDERER_WEBGL));
          return (0, Fw.seedGpuVendor)(ww), (0, Dw.P)(ww, Pw), {
            vendor: ww,
            renderer: Pw
          }
        }
        Uw && (0, Dw.P)(String(Uw.getParameter(Uw.VENDOR)), String(Uw.getParameter(Uw.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);