export const id = 294;
export const ids = [294];
export const modules = {
  39010: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => LR,
      f: () => NR,
      g: () => rj,
      k: () => jj,
      n: () => Qj,
      p: () => oR,
      r: () => xR,
      u: () => JR,
      v: () => fR,
      x: () => Yj,
      z: () => vR
    });
    var rk = jk(975),
      Yk = jk(21),
      Qk = jk(117),
      wk = jk(2194),
      Tk = jk(6933),
      ck = jk(5876),
      yk = jk(5884),
      Uk = jk(6031),
      Ak = jk(6018),
      Ck = jk(6045),
      Ek = jk(6049),
      Gk = jk(6052),
      Lk = jk(39);
    const {
      windows: Dk,
      target: bk,
      stepDown: Bk,
      stepUp: Ik,
      noGain: dk,
      probe: lk
    } = yk.b, Sk = 1e3 / 60 * 1.08, qk = 1e3 / 55, nk = 1e3 / 45, Kk = 1e3 / 30 * .92, ak = 1e3 / 30 * 1.08;
    class pk {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(kk, Rk) {
        const jk = kk - this.lastMs;
        this.lastMs = kk;
        const rk = function(kk) {
          if (kk <= 0 || kk > 100) return -1;
          if (kk <= Sk) return 0;
          if (kk >= qk && kk <= nk) return 1;
          return kk >= Kk && kk <= ak ? 2 : -1
        }(jk);
        0 === rk && 2 === this.runBand && Rk && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), rk !== this.runBand && (this.runBand = rk, this.runLength = 0), rk < 0 || ++this.runLength < 3 || (0 === rk ? this.votes60++ : 1 === rk ? (this.votesMid++, this.sumMidMs += jk) : (this.votes30++, Rk && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function zk(kk, Rk, jk) {
      const {
        fast: rk,
        masked: Yk,
        longFrame: Qk,
        paced: wk
      } = kk;
      return !Qk && (rk && !wk || Rk) ? Yk && !jk ? "hold" : "rise" : Yk ? kk.dropping ? "break" : "hold" : (Qk ? rk || Rk : rk && !jk) ? "hold" : "break"
    }
    const Fk = Dk.windowMs,
      Hk = Dk.settleMs,
      Zk = Dk.graceMs,
      tk = Dk.minIntervals,
      Xk = 1e3 * tk / Fk,
      xk = Math.floor(1e4 / Fk),
      Jk = dk.backoffMs,
      Nk = dk.maxMs;
    class vk {
      constructor(kk, Rk) {
        let {
          lowest: jk,
          startStep: rk = 0,
          noGain: Yk = null,
          storesNoGain: Qk = !0,
          upWait: wk = null,
          probeShare: Tk = 0,
          fpsCap: ck = null
        } = Rk;
        this.hooks = kk, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(lk.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new pk, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(bk.maxFps, null !== ck && void 0 !== ck ? ck : bk.maxFps), this.lastTargetFps = this.maxFps, this.lowest = jk, this.probeShare = Tk, this.step = Math.min(rk, jk), this.storesNoGain = Qk, this.noGain = Qk ? Yk : null, this.climbing = this.step > 0;
        const yk = jk + 1;
        this.downUntilMs = new Array(yk).fill(0), this.downBackoffMs = new Array(yk).fill(0), this.noGainFps = new Array(yk).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(yk).fill(0), this.lenientUpFps = new Array(yk).fill(0), this.lenientUpAtMs = new Array(yk).fill(0), this.upFailures = new Array(yk).fill(0), this.upUntilMs = new Array(yk).fill(0), this.probeFailures = new Array(yk).fill(0), this.probeUntilMs = new Array(yk).fill(0), null !== wk && wk.step >= 0 && wk.step < yk && (this.upUntilMs[wk.step] = wk.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(kk, jk && !rk), !jk) return void this.leave(kk);
        const Yk = kk - this.lastFrameMs,
          Qk = this.resizeStall(kk);
        if (Yk > 2e3 && !Qk && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = kk, this.quietUntilMs = Math.max(this.quietUntilMs, kk + Zk), this.graceUntilMs = kk + Zk, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Yk > 500 && (this.hitch(kk), Qk && (this.slowStartMs = -1)), this.lastFrameMs = kk, kk >= this.quietUntilMs && this.countWindow(kk, Rk, rk) || Rk && kk >= this.graceUntilMs && this.countSlow(kk, rk)
      }
      countWindow(kk, Rk, jk) {
        if (this.windowStartMs < 0) return !!Rk && (this.windowStartMs = kk, this.lastDrawnMs = kk, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = jk, !1);
        if (this.windowMasked ||= jk, !Rk) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, kk - this.lastDrawnMs), this.lastDrawnMs = kk;
        const rk = kk - this.windowStartMs;
        if (rk < Fk) return !1;
        const Yk = this.windowIntervals,
          Qk = 1e3 * Yk / rk,
          wk = this.windowHeld,
          Tk = this.windowMaxIntervalMs,
          ck = this.windowMasked;
        if (this.windowStartMs = -1, Yk < tk) return !1;
        this.slowStartMs = -1;
        const yk = this.targetFps();
        return this.decide(Qk, 1, {
          fast: Qk >= yk * bk.cleanShare,
          dropping: Qk < yk * bk.dropShare,
          masked: ck,
          longFrame: Tk > bk.cleanMaxIntervalMs,
          paced: wk > bk.maxHeldFrames && Qk < .999 * yk
        }, kk), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(kk, Rk) {
        if (this.slowStartMs < 0) return this.slowStartMs = kk, this.slowIntervals = 0, void(this.slowMasked = Rk);
        this.slowMasked ||= Rk, this.slowIntervals++;
        const jk = kk - this.slowStartMs;
        if (jk < 1e4) return;
        const rk = 1e3 * this.slowIntervals / jk,
          Yk = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(kk, Rk), rk < Xk && (this.windowStartMs = -1, this.decide(rk, xk, {
          fast: !1,
          dropping: !0,
          masked: Yk,
          longFrame: !1,
          paced: !1
        }, kk))
      }
      resizeStall(kk) {
        return this.lastFrameMs - this.resizedMs <= Hk && kk - this.lastFrameMs <= 15e3
      }
      paused(kk) {
        this.refresh.frame(kk, !1), kk - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, kk + Zk), this.graceUntilMs = kk + Zk), this.lastFrameMs = kk, this.slowStartMs = -1, this.hitch(kk)
      }
      resized(kk) {
        this.resizedMs = kk, this.hitch(kk)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(kk) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(kk))
      }
      hitch(kk) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, kk + Hk)
      }
      left(kk) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Rk = this.phase;
        "watch" !== Rk.kind && (this.phase = {
          kind: "watch"
        }, "down" === Rk.kind && (this.downUntilMs[Rk.from] = kk + Jk, this.noGainFps[Rk.from] = 0, 0 === Rk.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, kk + Jk)
        })), this.setStep(Rk.from, 0, kk, "left"), "up" === Rk.kind && (this.climbed = Rk.fromClimbed))
      }
      decide(kk, Rk, jk, rk) {
        const {
          dropping: Yk,
          masked: Qk
        } = jk;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: rk,
          step: this.step,
          fps: Math.round(10 * kk) / 10,
          windows: Rk,
          masked: Qk,
          dropping: Yk
        });
        const wk = this.phase;
        switch (wk.kind) {
          case "watch": {
            Qk || 1 !== Rk || (this.baseFps[this.baseNext] = kk, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const wk = !Yk && this.keptAfterDip(this.step) && kk >= this.keptFps[this.step] * Ik.recoverGain;
            return void this.watch(kk, Rk, zk(jk, wk, !1), Yk, Qk, rk)
          }
          case "down": {
            if (wk.judged += Rk, wk.fpsSum += kk * Rk, wk.minFps = Math.min(wk.minFps, kk), Qk || (wk.clean += Rk, wk.cleanFpsSum += kk * Rk, wk.cleanMinFps = Math.min(wk.cleanMinFps, kk)), wk.judged < Bk.judgeWindows) return;
            const jk = wk.clean > 0 ? wk.cleanFpsSum / wk.clean : wk.fpsSum / wk.judged;
            if (jk >= wk.fromFps * Bk.keepGain) {
              const kk = wk.clean > 0 ? wk.cleanMinFps : wk.minFps;
              this.keepDown(wk.from, wk.fromFps, jk, Math.min(kk, wk.fromFps * Bk.keepGain), rk)
            } else this.noGainFrom(wk, jk, rk);
            return
          }
          case "up": {
            const Rk = this.keptAfterDip(wk.from),
              Tk = zk(jk, Rk && !Yk, !0);
            if ("hold" === Tk && (wk.maskedHolds += Qk ? 1 : 0, ++wk.holds <= Ik.trialHoldWindows)) return;
            if ("rise" !== Tk) return Qk || "hold" === Tk && wk.maskedHolds > 0 ? this.spoilTrial(wk, kk, rk) : this.failTrialOf(wk, kk, rk), void(this.climbed = wk.fromClimbed);
            if (wk.fpsSum += kk, Qk || (wk.cleanJudged++, wk.cleanFpsSum += kk), ++wk.judged >= Ik.trialWindows) {
              const jk = wk.cleanJudged > 0,
                Yk = jk ? wk.cleanFpsSum / wk.cleanJudged : wk.fpsSum / wk.judged;
              if (Rk && !this.probeBarMet(Yk, wk.baseFps)) return jk ? this.failTrialOf(wk, kk, rk) : this.spoilTrial(wk, kk, rk), void(this.climbed = wk.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: wk.from,
                heldWindows: 0,
                below: wk.fromClimbed
              }, this.lenientUpFps[this.step] = Rk ? wk.fpsSum / wk.judged : 0, this.lenientUpAtMs[this.step] = rk, this.record(rk, kk, "up_kept")
            }
            return
          }
        }
      }
      watch(kk, Rk, jk, rk, Yk, Qk) {
        const wk = this.climbed;
        null !== wk && !rk && !Yk && ++wk.heldWindows >= Ik.heldWindows && (this.climbed = null, this.record(Qk, kk, "held"), this.hooks.held(this.step)), rk ? (this.dropRun += Rk, this.dropRunFpsSum += kk * Rk, this.dropRunMasked ||= Yk, Yk || (this.dropRunClean += Rk, this.dropRunCleanFpsSum += kk * Rk)) : this.resetDropRun(), "hold" !== jk && (this.cleanRun = "rise" === jk ? this.cleanRun + 1 : 0), rk ? this.probeQuiet = 0 : Yk || this.probeQuiet++;
        const Tk = null !== this.climbed ? Ik : Bk;
        if (this.dropRun >= (this.dropRunMasked ? Tk.maskedWindows : Tk.dropWindows)) {
          const Rk = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            jk = this.dropRunClean >= Bk.dropWindows && Rk < this.noGainFps[this.step] * dk.heavierShare;
          this.resetDropRun();
          const rk = this.climbed;
          return void(null !== rk ? (this.failUp(this.step, rk.from, kk, Qk), this.climbed = rk.below) : this.step < this.lowest && (jk || this.waitOver(Qk)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Rk,
            early: !this.waitOver(Qk),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Rk, Qk, "down")))
        }
        const ck = this.step - 1;
        ck < 0 || Qk < this.upUntilMs[ck] || (this.cleanRun >= (this.climbing ? Ik.climbWindows : Ik.cleanWindows) ? this.tryUp(kk, Qk, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= lk.windows && this.baseCount > 0 && Qk >= this.probeUntilMs[ck] && this.tryUp(kk, Qk, "probe"))
      }
      tryUp(kk, Rk, jk) {
        const rk = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: rk,
          probe: "probe" === jk,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, kk, Rk, jk)
      }
      probeBarMet(kk, Rk) {
        return 0 === this.probeShare || 0 === Rk || kk >= Math.min(Rk, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const kk = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((kk, Rk) => kk - Rk)),
          Rk = kk.length >> 1;
        return 0 === kk.length ? 0 : kk.length % 2 === 1 ? kk[Rk] : (kk[Rk - 1] + kk[Rk]) / 2
      }
      waitOver(kk) {
        return !(0 === this.step && null !== this.noGain && kk < this.noGain.untilMs) && kk >= this.downUntilMs[this.step]
      }
      keptAfterDip(kk) {
        return this.keptFps[kk] > 0
      }
      keepDown(kk, Rk, jk, rk, Yk) {
        this.watchAt(this.step), this.keptFps[this.step] = rk;
        const Qk = this.lenientUpFps[kk];
        Qk > 0 && Yk - this.lenientUpAtMs[kk] < Ik.lenientFailMs && Rk * Ik.recoverGain >= Qk && this.failTrial(kk, Yk), this.downBackoffMs[kk] = 0, this.noGainFps[kk] = 0, this.record(Yk, jk, "down_kept"), 0 === kk && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.DA(this.step)
      }
      noGainFrom(kk, Rk, jk) {
        var rk, Yk;
        let {
          from: Qk,
          fromFps: wk,
          early: Tk
        } = kk;
        const ck = 0 === Qk && this.storesNoGain,
          yk = ck ? null !== (rk = null === (Yk = this.noGain) || void 0 === Yk ? void 0 : Yk.backoffMs) && void 0 !== rk ? rk : 0 : this.downBackoffMs[Qk],
          Uk = 0 === yk ? Jk : Tk ? yk : Math.min(2 * yk, Nk),
          Ak = Math.max(wk, Rk);
        this.downBackoffMs[Qk] = Uk, this.downUntilMs[Qk] = jk + Uk, this.noGainFps[Qk] = Ak, ck && (this.noGain = {
          untilMs: jk + Uk,
          backoffMs: Uk,
          fps: Ak
        }, this.hooks.noGain(this.noGain)), this.watchAt(Qk), this.setStep(Qk, Rk, jk, "no_gain")
      }
      spoilTrial(kk, Rk, jk) {
        kk.probe && (this.probeUntilMs[this.step] = jk + Ik.failWaitsMs[0]), this.watchAt(kk.from), this.setStep(kk.from, Rk, jk, "spoiled")
      }
      failTrialOf(kk, Rk, jk) {
        if (!kk.probe) return void this.failUp(this.step, kk.from, Rk, jk);
        const rk = Ik.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = jk + rk[Math.min(++this.probeFailures[this.step], rk.length) - 1], this.watchAt(kk.from), this.setStep(kk.from, Rk, jk, "up_failed")
      }
      failUp(kk, Rk, jk, rk) {
        this.failTrial(kk, rk), this.watchAt(Rk), this.setStep(Rk, jk, rk, "up_failed")
      }
      failTrial(kk, Rk) {
        this.climbing = !1, this.lenientUpFps[kk] = 0;
        const jk = Ik.failWaitsMs;
        this.upUntilMs[kk] = Rk + jk[Math.min(++this.upFailures[kk], jk.length) - 1], this.hooks.upFailed(kk)
      }
      watchAt(kk) {
        this.phase = {
          kind: "watch"
        }, this.climbed = kk === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(kk, Rk, jk, rk) {
        const Yk = kk !== this.step;
        Yk && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = kk, this.record(jk, Rk, rk), Yk && (this.slowStartMs = -1, this.resized(jk), this.hooks.changed(kk, this.log[this.log.length - 1]))
      }
      record(kk, Rk, jk) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: kk,
          step: this.step,
          fps: Math.round(10 * Rk) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: jk
        })
      }
    }
    var fk = jk(993),
      ik = jk(871);
    const Vk = ["target", "chosen", "stopped"];
    const sk = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function uk(kk) {
      var Rk;
      const jk = Math.floor(kk + 1e-6),
        rk = null !== (Rk = sk[jk]) && void 0 !== Rk ? Rk : "many";
      return kk - jk < .001 ? rk : `${rk} plus`
    }

    function Pk(kk) {
      let {
        fps: Rk,
        targetFps: jk
      } = kk;
      if (null === Rk || null === jk || jk <= 0) return "fps unread";
      const {
        cleanShare: rk,
        dropShare: Yk
      } = yk.b.target;
      return Rk >= jk * rk ? "fps at target" : Rk < jk * Yk ? "fps dropping" : "fps near target"
    }

    function mk(kk) {
      let {
        dpr: Rk,
        displayScale: jk
      } = kk;
      return null === jk ? "display scale none" : Math.abs(Rk - jk) < .001 ? "display scale same" : "display scale zoomed"
    }

    function hk() {
      var kk, Rk;
      if ("undefined" === typeof document) return !1;
      const jk = document;
      return null !== (null !== (kk = null !== (Rk = jk.fullscreenElement) && void 0 !== Rk ? Rk : jk.webkitFullscreenElement) && void 0 !== kk ? kk : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const gk = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(kk) {
        const Rk = !Vk.includes(kk);
        return !(this.sent.has(kk) || Rk && this.governorSent >= 3) && (this.sent.add(kk), Rk && this.governorSent++, !0)
      }
    };
    var ek = jk(39016),
      Wk = jk(3125),
      Ok = jk(6119),
      Mk = jk(6913);
    const kR = "autoGraphics",
      RR = "autoGraphicsProbe",
      jR = 6048e5,
      rR = "startScale";

    function YR() {
      return (0, ck.I)(Yk.c.get("clientEscMenuOptions").pixelScale) * (0, ck.E)()
    }

    function QR() {
      return (0, Ak.e)() || (0, Gk.f)()
    }

    function wR() {
      const kk = YR(),
        Rk = (0, ck.o)(kk);
      return QR() ? function(kk, Rk) {
        const jk = qR(kk, Rk) + 1;
        return kk.slice(jk < kk.length ? jk : 0)
      }(Rk, kk) : (0, Ck.g)() && !(0, Ek.f)() ? (0, Ck.d)(Rk, kk) : null === (0, Ak.k)() ? Rk : Rk.slice(qR(Rk, kk))
    }
    let TR = null;

    function cR() {
      if (null === TR) {
        const kk = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Rk,
            weakKeepShare: jk
          } = yk.b.probe;
        if (null === kk) TR = {
          share: (0, Uk.g)() ? jk : 0,
          byUrl: !1
        };
        else {
          const rk = Number(kk),
            Yk = 1 === rk ? (0, Wk.f)() ? jk : Rk : rk > .5 && rk < 1 ? rk : 0;
          0 !== rk && 0 === Yk && console.warn(`?stepProbe=${kk} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), TR = {
            share: Yk,
            byUrl: Yk > 0
          }
        }
      }
      return TR
    }

    function yR() {
      return cR().share
    }

    function UR() {
      return cR().byUrl ? RR : kR
    }

    function AR() {
      const kk = Lk.k.getItem(UR());
      return "object" !== typeof kk || null === kk || "string" !== typeof kk.gpu ? null : kk
    }

    function CR(kk) {
      return {
        untilEpochMs: Date.now() + (kk.untilMs - performance.now()),
        backoffMs: kk.backoffMs,
        fps: kk.fps
      }
    }

    function ER(kk) {
      return void 0 === kk || "number" !== typeof kk.fps ? null : {
        untilMs: performance.now() + (kk.untilEpochMs - Date.now()),
        backoffMs: kk.backoffMs,
        fps: kk.fps
      }
    }
    let GR = null;

    function LR() {
      if (null === GR) {
        const kk = new URLSearchParams(window.location.search).get("msaa");
        GR = Yk.c.get("clientEscMenuOptions").antiAliasing && ("0" === kk || "1" !== kk && (!(0, Tk.g)("antiAliasing") && (0, Wk.f)() || !(0, Tk.g)("antiAliasing") && (0, Gk.f)()))
      }
      return GR
    }

    function DR(kk) {
      const Rk = "number" === typeof kk ? Date.now() - kk : -1;
      return Rk >= 0 && Rk < jR
    }
    let bR = null;

    function BR() {
      return bR ??= (0, Qk.getDeviceDefaultPixelScale)(), IR(bR)
    }

    function IR(kk) {
      const Rk = Yk.c.get("clientEscMenuOptions");
      return Rk.pixelSmoothing && !(0, Tk.g)("pixelScale") && Rk.pixelScale === kk
    }
    let dR = null,
      lR = 0;

    function SR() {
      if (null === dR || lR !== YR()) {
        var kk;
        lR = YR();
        const Rk = Number(null !== (kk = new URLSearchParams(window.location.search).get(rR)) && void 0 !== kk ? kk : ""),
          jk = wR();
        if (Rk > 0 && Rk <= 1) dR = (0, ck.A)(jk, jk[0] / Rk);
        else {
          const kk = AR(),
            Rk = qR(jk, YR()),
            rk = !(0, Wk.l)() && DR(null === kk || void 0 === kk ? void 0 : kk.heldAt) && (null === kk || void 0 === kk ? void 0 : kk.heldTarget) === YR() ? null === kk || void 0 === kk ? void 0 : kk.heldN : void 0;
          dR = "number" === typeof rk ? Math.min(Rk, (0, ck.A)(jk, rk)) : Rk
        }
      }
      return dR
    }

    function qR(kk, Rk) {
      return (0, ck.A)(kk, (0, ck.C)(Rk))
    }

    function nR(kk, Rk, jk) {
      const rk = kk.length - 1;
      if (!(0, Qk.isMobile)()) return (0, Ek.f)() ? rk : Math.max(jk, (0, ck.l)(kk, Rk));
      const Yk = (0, ck.A)(kk, (0, ck.C)(Rk));
      return yR() > 0 && ((0, Wk.f)() || (0, Uk.g)()) ? rk : Math.min(rk, Math.max(jk, Yk + yk.b.pixels.mobileRungsBelowStart))
    }

    function KR(kk, Rk) {
      var jk;
      const rk = Rk.indexOf(null !== (jk = kk.failedUpN) && void 0 !== jk ? jk : -1);
      return rk >= 0 && DR(kk.failedUpAt) ? {
        step: rk,
        untilMs: performance.now() + yk.b.stepUp.failWaitsMs[0]
      } : null
    }
    let aR = null,
      pR = !1,
      zR = "";
    const FR = new Set;

    function HR() {
      for (const kk of FR) kk()
    }

    function ZR() {
      return pR ? null : (mR(), null === aR ? (null !== bR || null !== (0, Qk.peekGpuVendor)() ? BR() : IR(1)) ? SR() : null : BR() ? aR.currentStep() : null)
    }

    function oR() {
      const kk = ZR();
      if (null === kk) return null;
      const Rk = wR(),
        jk = Rk[Math.min(kk, Rk.length - 1)];
      return jk === tR() ? null : jk
    }

    function tR() {
      return (0, ck.t)(Yk.c.get("clientEscMenuOptions").pixelScale, (0, ck.E)())
    }

    function XR() {
      if (!QR()) return tR();
      const kk = wR();
      return kk[qR(kk, YR())]
    }

    function xR() {
      const kk = null === aR ? null : oR();
      return null !== kk && kk !== XR()
    }

    function JR() {
      const kk = null === aR ? null : oR();
      return null !== kk && kk > XR()
    }

    function NR() {
      HR(), eR("chosen", gR())
    }

    function vR(kk) {
      return FR.add(kk), () => {
        FR.delete(kk)
      }
    }

    function fR(kk, Rk, jk) {
      var Yk;
      if (null !== aR || pR || (0, Wk.l)()) return;
      const Qk = (0, ek.c)(kk, Rk, jk);
      null !== Qk && ((0, Wk.n)(Qk.vendor), (0, Gk.k)(), "" !== Qk.renderer && (0, rk.A)(Qk.vendor, Qk.renderer)), zR = `${kk}:${(null===Qk||void 0===Qk?void 0:Qk.renderer)||(null===Qk||void 0===Qk?void 0:Qk.vendor)||""}`, (null === (Yk = AR()) || void 0 === Yk ? void 0 : Yk.gpu) !== zR && (Lk.k.setItem(UR(), {
        gpu: zR
      }), dR = null), PR(), hR.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var kk;
          null === (kk = aR) || void 0 === kk || kk.hidden()
        } catch (Rk) {
          Yj(), console.error("The quality steps stopped", Rk)
        }
      }))
    }
    let iR = 0,
      VR = !0,
      sR = !0;

    function uR(kk) {
      sR && WR(kk)
    }

    function PR() {
      var kk;
      const Rk = null !== (kk = AR()) && void 0 !== kk ? kk : {
          gpu: zR
        },
        jk = wR();
      iR = YR();
      const rk = SR();
      VR = jk[0] === (0, ck.o)(iR)[0] && null === (0, Ak.k)(), sR = !(0, Gk.f)(), aR = new vk({
          changed: (kk, Rk) => {
            HR(), eR(Rk.why, {
              fps: "left" === Rk.why ? null : Rk.fps,
              targetFps: Rk.targetFps
            })
          },
          DA: () => {
            uR({
              heldN: void 0
            })
          },
          held: kk => {
            var Rk;
            const jk = wR()[kk],
              rk = {
                heldN: jk,
                heldAt: Date.now(),
                heldTarget: YR()
              };
            (null === (Rk = AR()) || void 0 === Rk ? void 0 : Rk.failedUpN) === jk && (rk.failedUpN = void 0), uR(rk)
          },
          upFailed: kk => {
            uR({
              failedUpN: wR()[kk],
              failedUpAt: Date.now()
            })
          },
          noGain: kk => {
            WR({
              noGain: null === kk ? void 0 : CR(kk)
            })
          }
        }, {
          lowest: nR(jk, iR, rk),
          startStep: rk,
          noGain: VR ? ER(Rk.noGain) : null,
          storesNoGain: VR,
          upWait: KR(Rk, jk),
          probeShare: yR(),
          fpsCap: (0, Ak.k)()
        }),
        function(kk) {
          const Rk = {
            get step() {
              return kk.currentStep()
            },
            get n() {
              var kk;
              return null !== (kk = oR()) && void 0 !== kk ? kk : tR()
            },
            get scale() {
              var kk;
              return (0, ck.o)(YR())[0] / (null !== (kk = oR()) && void 0 !== kk ? kk : tR())
            },
            get msaaOff() {
              return LR()
            },
            get probeShare() {
              return yR()
            },
            log: kk.log,
            windows: kk.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Rk,
            configurable: !0
          })
        }(aR), HR()
    }

    function mR() {
      if (null !== aR && YR() !== iR) {
        const kk = gR();
        dR = null, PR(), eR("target", kk)
      }
    }
    const hR = new class {
      constructor(kk, Rk) {
        this.send = kk, this.read = Rk, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(kk, Rk) {
        const jk = this.last;
        null !== jk && this.guarded((() => {
          const rk = this.read();
          if (rk.n !== jk.n || rk.target !== jk.target) {
            const Yk = "target" === kk && rk.pixelScale !== jk.pixelScale ? "chosen" : kk;
            this.send({
              fromN: jk.n,
              toN: rk.n,
              fromTarget: jk.target,
              toTarget: rk.target,
              pixelScale: rk.pixelScale,
              why: Yk,
              ...Rk
            })
          }
          this.last = rk
        }))
      }
      guarded(kk) {
        try {
          kk()
        } catch (Rk) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", Rk)
        }
      }
    }((function(kk) {
      try {
        if (!gk.take(kk.why)) return;
        const Rk = function(kk) {
            var Rk;
            return {
              ...kk,
              dpr: (0, ck.j)(),
              displayScale: null !== (Rk = (0, fk.b)()) && void 0 !== Rk ? Rk : null,
              fullscreen: hk(),
              iframe: (0, ik.f)(),
              pageMs: performance.now()
            }
          }(kk),
          rk = function(kk) {
            const {
              fromN: Rk,
              toN: jk,
              why: rk,
              fullscreen: Yk,
              iframe: Qk
            } = kk;
            return [`pixel n ${uk(Rk)} to ${uk(jk)}`, rk, Pk(kk), mk(kk), "fullscreen " + (Yk ? "yes" : "no"), "iframe " + (Qk ? "yes" : "no")].join(", ")
          }(Rk),
          Yk = function(kk) {
            return {
              why: kk.why,
              fps: null === kk.fps ? "unread" : "read",
              displayScale: null === kk.displayScale ? "none" : "measured",
              fullscreen: String(kk.fullscreen),
              iframe: String(kk.iframe)
            }
          }(Rk),
          Qk = function(kk) {
            const Rk = {
              fromN: kk.fromN,
              toN: kk.toN,
              fromTarget: kk.fromTarget,
              toTarget: kk.toTarget,
              pixelScale: kk.pixelScale,
              dpr: kk.dpr,
              pageMinutes: Math.round(kk.pageMs / 6e4 * 100) / 100
            };
            return null !== kk.fps && (Rk.fps = kk.fps), null !== kk.targetFps && (Rk.targetFps = kk.targetFps), null !== kk.displayScale && (Rk.displayScale = kk.displayScale), Rk
          }(Rk);
        Promise.all([jk.e(110), jk.e(125), jk.e(315), jk.e(200), jk.e(172)]).then((() => jk(41650))).then((kk => {
          let {
            reportPixelNChange: jk
          } = kk;
          jk(Rk.why, rk, Yk, Qk)
        })).catch((kk => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", kk)
        }))
      } catch (Rk) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", Rk)
      }
    }), (() => {
      var kk;
      const Rk = (0, ck.I)(Yk.c.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (kk = oR()) && void 0 !== kk ? kk : tR(),
        target: YR(),
        pixelScale: Rk,
        auto: BR()
      }
    }));

    function gR() {
      var kk, Rk, jk, rk, Yk;
      return {
        fps: null !== (kk = null === (Rk = aR) || void 0 === Rk || null === (jk = Rk.windows.at(-1)) || void 0 === jk ? void 0 : jk.fps) && void 0 !== kk ? kk : null,
        targetFps: null !== (rk = null === (Yk = aR) || void 0 === Yk ? void 0 : Yk.lastTarget()) && void 0 !== rk ? rk : null
      }
    }

    function eR(kk, Rk) {
      null !== aR && YR() !== iR || hR.note(kk, Rk)
    }

    function WR(kk) {
      Lk.k.setItem(UR(), {
        ...AR(),
        ...kk,
        gpu: zR
      })
    }
    let OR = 0,
      MR = 0,
      kj = 0,
      Rj = !1;

    function jj() {
      OR++
    }

    function rj(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (mR(), null === aR) return;
      kk - kj >= 1e3 && (Rj = OR - MR > yk.b.sceneChange.meshesPerSecond, MR = OR, kj = kk);
      const Yk = BR(),
        Qk = hR.lastAuto();
      null !== Qk && Yk !== Qk && eR("chosen", gR()), Mk.d.isHeld() || Ok.c.isHeld() ? aR.paused(kk) : aR.frame(kk, Rk, jk && !document.hidden && Yk, Rj || rk > 0 || (0, wk.w)())
    }

    function Yj() {
      if (pR) return;
      pR = !0;
      const kk = gR();
      null !== aR && (aR = null, VR && WR({
        noGain: void 0
      }));
      try {
        HR()
      } catch (Rk) {
        console.error("The quality steps' resize to the player's n failed", Rk)
      }
      eR("stopped", kk)
    }

    function Qj() {
      var kk;
      null === (kk = aR) || void 0 === kk || kk.resized(performance.now())
    }
  },
  39016: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk
    });
    var rk = jk(117),
      Yk = jk(803);

    function Qk(kk, Rk, jk) {
      if ("webgpu" === kk) return jk ? ((0, rk.seedGpuVendor)(jk), {
        vendor: jk,
        renderer: ""
      }) : null;
      try {
        const jk = function(kk, Rk) {
          if ("transferControlToOffscreen" in Rk) return "webgl" === kk ? Rk.getContext("webgl2") : Rk.getContext("webgl");
          return Rk.getContext("webgl2")
        }(kk, Rk);
        "webgl" === kk && jk && (0, Yk.E)(jk);
        const Qk = null === jk || void 0 === jk ? void 0 : jk.getExtension("WEBGL_debug_renderer_info");
        if (jk && Qk) {
          const kk = String(jk.getParameter(Qk.UNMASKED_VENDOR_WEBGL)),
            Rk = String(jk.getParameter(Qk.UNMASKED_RENDERER_WEBGL));
          return (0, rk.seedGpuVendor)(kk), (0, Yk.J)(kk, Rk), {
            vendor: kk,
            renderer: Rk
          }
        }
        jk && (0, Yk.J)(String(jk.getParameter(jk.VENDOR)), String(jk.getParameter(jk.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);