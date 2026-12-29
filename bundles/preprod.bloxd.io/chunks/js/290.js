export const id = 290;
export const ids = [290];
export const modules = {
  40018: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      h: () => Sk,
      l: () => Xk
    });
    const Xk = 64,
      Sk = 1e6;
    class Tk {
      constructor() {
        this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
      }
      read(kk, ek) {
        const Ck = kk - this.timedTotal >>> 0,
          Tk = ek - this.usTotal >>> 0,
          wk = this.primed;
        return this.timedTotal = kk, this.usTotal = ek, this.primed = !0, !(!wk || Ck > Xk || Tk > Ck * Sk) && (this.timed = Ck, this.us = Tk, !0)
      }
      reset() {
        this.primed = !1
      }
    }
  },
  40011: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Ee,
      f: () => YC,
      g: () => LC,
      k: () => jC,
      l: () => AC,
      m: () => hC,
      o: () => zC,
      r: () => MC,
      s: () => EC,
      u: () => TC,
      y: () => GC,
      z: () => VC,
      A: () => uC,
      B: () => DC,
      E: () => dC
    });
    var Xk = Ck(946),
      Sk = Ck(21),
      Tk = Ck(116),
      wk = Ck(2251),
      ik = Ck(6906),
      Gk = Ck(6623),
      Vk = Ck(6627),
      Yk = Ck(6607),
      dk = Ck(6619);
    Ck(3429), Ck(3438);
    let uk = null;

    function Kk() {
      return null !== uk && !(0, Tk.isMobile)()
    }
    var Qk = Ck(6631),
      Jk = Ck(6644),
      Pk = Ck(34);
    class xk {
      constructor() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
      add(kk, ek, Ck) {
        this.windows += ek, this.fpsSum += kk * ek, this.minFps = Math.min(this.minFps, kk), this.masked ||= Ck.masked, Ck.masked || (this.clean += ek, this.cleanFpsSum += kk * ek, this.cleanMinFps = Math.min(this.cleanMinFps, kk)), this.held += Ck.held, this.mainMs += Ck.mainMs, this.mainSpanMs += Ck.mainSpanMs, Ck.masked || (this.gpuTimed += Ck.gpuTimed, this.gpuUs += Ck.gpuUs, this.cleanMainMs += Ck.mainMs, this.cleanMainSpanMs += Ck.mainSpanMs)
      }
      fps() {
        return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
      }
      slowestFps() {
        return this.clean > 0 ? this.cleanMinFps : this.minFps
      }
      gpuBusy(kk) {
        return this.gpuTimed >= Vk.c.gpuBoundStep.minGpuFrames ? Math.floor(this.gpuUs / this.gpuTimed / 1e6 * kk * 100) / 100 : null
      }
      cause(kk) {
        const [ek, Ck] = this.cleanMainSpanMs > 0 ? [this.cleanMainMs, this.cleanMainSpanMs] : [this.mainMs, this.mainSpanMs];
        return {
          gpuBusy: this.gpuBusy(kk),
          gpuTimed: this.gpuTimed,
          mainShare: Ck > 0 ? Math.round(100 * Math.min(1, ek / Ck)) / 100 : null,
          heldFrames: this.held
        }
      }
      reset() {
        this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
      }
    }
    const {
      windows: ck,
      target: Ak,
      stepDown: yk,
      stepUp: Uk,
      noGain: Rk,
      probe: lk,
      gpuBoundStep: pk
    } = Vk.c, nk = 1e3 / 60 * 1.08, fk = 1e3 / 55, Zk = 1e3 / 45, ak = 1e3 / 30 * .92, qk = 1e3 / 30 * 1.08;
    class bk {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(kk, ek) {
        const Ck = kk - this.lastMs;
        this.lastMs = kk;
        const Xk = function(kk) {
          if (kk <= 0 || kk > 100) return -1;
          if (kk <= nk) return 0;
          if (kk >= fk && kk <= Zk) return 1;
          return kk >= ak && kk <= qk ? 2 : -1
        }(Ck);
        0 === Xk && 2 === this.runBand && ek && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Xk !== this.runBand && (this.runBand = Xk, this.runLength = 0), Xk < 0 || ++this.runLength < 3 || (0 === Xk ? this.votes60++ : 1 === Xk ? (this.votesMid++, this.sumMidMs += Ck) : (this.votes30++, ek && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function rk(kk, ek, Ck) {
      const {
        fast: Xk,
        masked: Sk,
        longFrame: Tk,
        paced: wk
      } = kk;
      return !Tk && (Xk && !wk || ek) ? Sk && !Ck ? "hold" : "rise" : Sk ? kk.dropping ? "break" : "hold" : (Tk ? Xk || ek : Xk && !Ck) ? "hold" : "break"
    }
    const Mk = ck.windowMs,
      jk = ck.settleMs,
      Lk = ck.graceMs,
      zk = ck.minIntervals,
      hk = 1e3 * zk / Mk,
      Dk = Math.floor(1e4 / Mk),
      Ek = Rk.backoffMs,
      sk = Rk.maxMs;

    function Ik(kk, ek) {
      return ek > 0 ? Math.round(kk / ek * 1e3) / 1e3 : 0
    }
    class tk {
      constructor(kk, ek) {
        let {
          lowest: Ck,
          startStep: Xk = 0,
          noGain: Sk = null,
          storesNoGain: Tk = !0,
          upWait: wk = null,
          probeShare: ik = 0,
          fpsCap: Gk = null,
          gpuBoundRung: Vk = null,
          gpuBoundOnly: Yk = !1,
          causeStep: dk = null,
          refresh: uk = new bk
        } = ek;
        this.hooks = kk, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = new xk, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(lk.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = void 0, this.gpuBoundRung = void 0, this.gpuBoundOnly = void 0, this.causeStep = void 0, this.slowReported = !1, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, this.rungSlow = new xk, this.recheckUntilMs = 0, this.recheckBackoffMs = 0, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.slowMainMs = 0, this.pendingMainMs = 0, this.ownMainMs = 0, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.refresh = uk, this.gpuBoundRung = null !== Vk && void 0 !== Vk ? Vk : -1, this.gpuBoundOnly = Yk, this.causeStep = null !== dk && void 0 !== dk ? dk : -1, this.maxFps = Math.min(Ak.maxFps, null !== Gk && void 0 !== Gk ? Gk : Ak.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Ck, this.probeShare = ik, this.step = Math.min(Xk, Ck), this.storesNoGain = Tk, this.noGain = Tk ? Sk : null, this.climbing = this.step > 0;
        const Kk = Ck + 1;
        this.downUntilMs = new Array(Kk).fill(0), this.downBackoffMs = new Array(Kk).fill(0), this.noGainFps = new Array(Kk).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(Kk).fill(0), this.lenientUpFps = new Array(Kk).fill(0), this.lenientUpAtMs = new Array(Kk).fill(0), this.upFailures = new Array(Kk).fill(0), this.upUntilMs = new Array(Kk).fill(0), this.probeFailures = new Array(Kk).fill(0), this.probeUntilMs = new Array(Kk).fill(0), null !== wk && wk.step >= 0 && wk.step < Kk && (this.upUntilMs[wk.step] = wk.untilMs)
      }
      currentStep() {
        return this.step
      }
      hold() {
        this.held = !0
      }
      lastTarget() {
        return this.lastTargetFps
      }
      wantsCause() {
        return this.causeStep >= 0 || this.gpuBoundRung >= 0
      }
      gpuFrames(kk, ek) {
        this.windowGpuTimed += kk, this.windowGpuUs += ek
      }
      mainWork(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.wantsCause() && (ek ? this.ownMainMs += kk : this.pendingMainMs += kk)
      }
      frame(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(kk, Ck && !Xk), !Ck) return void this.leave(kk);
        const Sk = kk - this.lastFrameMs,
          Tk = this.resizeStall(kk);
        if (Sk > 2e3 && !Tk && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = kk, this.quietUntilMs = Math.max(this.quietUntilMs, kk + Lk), this.graceUntilMs = kk + Lk, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Sk > 500 && (this.hitch(kk), Tk && (this.slowStartMs = -1)), this.lastFrameMs = kk, kk >= this.quietUntilMs && this.countWindow(kk, ek, Xk) || ek && kk >= this.graceUntilMs && this.countSlow(kk, Xk)
      }
      countWindow(kk, ek, Ck) {
        if (this.windowStartMs < 0) return !!ek && (this.windowStartMs = kk, this.lastDrawnMs = kk, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Ck, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
        if (this.windowMasked ||= Ck, !ek) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, kk - this.lastDrawnMs), this.lastDrawnMs = kk;
        const Xk = kk - this.windowStartMs;
        if (Xk < Mk) return !1;
        const Sk = this.windowIntervals,
          Tk = 1e3 * Sk / Xk,
          wk = this.windowHeld,
          ik = this.windowMaxIntervalMs,
          Gk = this.windowMasked;
        if (this.windowStartMs = -1, Sk < zk) return !1;
        this.slowStartMs = -1;
        const Vk = this.targetFps();
        return this.decide(Tk, 1, {
          fast: Tk >= Vk * Ak.cleanShare,
          dropping: Tk < Vk * Ak.dropShare,
          masked: Gk,
          longFrame: ik > Ak.cleanMaxIntervalMs,
          paced: wk > Ak.maxHeldFrames && Tk < .999 * Vk,
          gpuTimed: this.windowGpuTimed,
          gpuUs: this.windowGpuUs,
          held: wk,
          mainMs: this.windowMainMs,
          mainSpanMs: this.wantsCause() ? Xk : 0
        }, kk), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(kk, ek) {
        if (this.slowStartMs < 0) return this.slowStartMs = kk, this.slowIntervals = 0, this.slowMasked = ek, void(this.slowMainMs = 0);
        this.slowMasked ||= ek, this.slowIntervals++;
        const Ck = kk - this.slowStartMs;
        if (Ck < 1e4) return;
        const Xk = 1e3 * this.slowIntervals / Ck,
          Sk = this.slowMasked,
          Tk = this.slowMainMs;
        this.slowStartMs = -1, this.countSlow(kk, ek), Xk < hk && (this.windowStartMs = -1, this.decide(Xk, Dk, {
          fast: !1,
          dropping: !0,
          masked: Sk,
          longFrame: !1,
          paced: !1,
          gpuTimed: 0,
          gpuUs: 0,
          held: 0,
          mainMs: Tk,
          mainSpanMs: this.wantsCause() ? Ck : 0
        }, kk))
      }
      resizeStall(kk) {
        return this.lastFrameMs - this.resizedMs <= jk && kk - this.lastFrameMs <= 15e3
      }
      paused(kk) {
        this.refresh.frame(kk, !1), kk - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, kk + Lk), this.graceUntilMs = kk + Lk), this.lastFrameMs = kk, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(kk)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, kk + jk)
      }
      left(kk) {
        var ek, Ck;
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
        const Xk = this.phase;
        "watch" !== Xk.kind && (this.phase = {
          kind: "watch"
        }, "recheck" === Xk.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, kk + Ek)), "down" !== Xk.kind && "confirm" !== Xk.kind || this.unjudgedDown(Xk.from, kk), this.setStep(Xk.from, 0, kk, "left"), "up" === Xk.kind && (this.climbed = Xk.fromClimbed)), null === (ek = (Ck = this.hooks).stopped) || void 0 === ek || ek.call(Ck)
      }
      unjudgedDown(kk, ek) {
        this.downUntilMs[kk] = ek + Ek, this.noGainFps[kk] = 0, 0 === kk && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ek + Ek)
        })
      }
      decide(kk, ek, Ck, Xk) {
        var Sk, Tk, wk, ik;
        const {
          dropping: Gk,
          masked: Vk
        } = Ck;
        128 === this.windows.length && this.windows.shift();
        const Yk = {
          atMs: Xk,
          step: this.step,
          fps: Math.round(10 * kk) / 10,
          windows: ek,
          masked: Vk,
          dropping: Gk
        };
        this.windows.push(Yk), null === (Sk = (Tk = this.hooks).window) || void 0 === Sk || Sk.call(Tk, Yk), this.decideFrom(kk, ek, Ck, Xk), null === (wk = (ik = this.hooks).decided) || void 0 === wk || wk.call(ik)
      }
      decideFrom(kk, ek, Ck, Xk) {
        const {
          dropping: Sk,
          masked: Tk
        } = Ck, wk = this.phase;
        switch (wk.kind) {
          case "watch": {
            if (this.held) return;
            Tk || 1 !== ek || (this.baseFps[this.baseNext] = kk, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const wk = !Sk && this.keptAfterDip(this.step) && kk >= this.keptFps[this.step] * Uk.recoverGain;
            return void this.watch(kk, ek, rk(Ck, wk, !1), Ck, Xk)
          }
          case "down": {
            const Sk = wk.judged;
            if (Sk.add(kk, ek, Ck), Sk.windows < yk.judgeWindows) return;
            const Tk = Sk.fps(),
              ik = Math.min(Sk.slowestFps(), wk.fromFps * yk.keepGain);
            return void(wk.gpuBound ? this.judgeRung(wk, Tk, ik, Xk) : Tk >= wk.fromFps * yk.keepGain ? this.keepDown(wk.from, wk.fromFps, Tk, ik, Xk) : this.noGainFrom(wk, Tk, Xk))
          }
          case "confirm": {
            if (!this.judgingRungTrial(wk, kk, ek, Ck, pk.confirmWindows, Xk)) return;
            const Sk = wk.judged.fps(),
              Tk = {
                ...wk.evidence,
                afterGain: Ik(wk.rungFps, Sk)
              };
            return void(this.gpuBoundBarMet(wk.rungFps, Sk) ? (this.setStep(wk.from + 1, wk.rungFps, Xk, "down_kept", Tk), this.keepDown(wk.from, wk.fromFps, wk.rungFps, wk.markFps, Xk, !1)) : this.noGainFrom(wk, this.rungNoGainFps(wk.rungFps, wk.fromFps), Xk, Tk, "unconfirmed"))
          }
          case "recheck": {
            if (!this.judgingRungTrial(wk, kk, ek, Ck, pk.releaseTrialWindows, Xk)) return;
            const Sk = wk.judged.fps(),
              Tk = {
                gain: Ik(Sk, wk.rungFps),
                afterGain: null,
                ...wk.cause
              };
            if (Sk >= wk.rungFps * pk.releaseShare) this.keptFps[wk.from] = 0, this.noGainFrom({
              from: wk.from - 1,
              fromFps: Sk,
              early: !1
            }, wk.rungFps, Xk, Tk, "released");
            else {
              const kk = this.recheckBackoffMs;
              this.recheckBackoffMs = 0 === kk ? Ek : Math.min(2 * kk, sk), this.recheckUntilMs = Xk + this.recheckBackoffMs, this.watchAt(wk.from), this.setStep(wk.from, Sk, Xk, "recheck_kept", Tk)
            }
            return
          }
          case "up": {
            const ek = this.keptAfterDip(wk.from),
              ik = rk(Ck, ek && !Sk, !0);
            if ("hold" === ik && (wk.maskedHolds += Tk ? 1 : 0, ++wk.holds <= Uk.trialHoldWindows)) return;
            if ("rise" !== ik) return Tk || "hold" === ik && wk.maskedHolds > 0 ? this.spoilTrial(wk, kk, Xk) : this.failTrialOf(wk, kk, Xk), void(this.climbed = wk.fromClimbed);
            if (wk.fpsSum += kk, Tk || (wk.cleanJudged++, wk.cleanFpsSum += kk), ++wk.judged >= Uk.trialWindows) {
              const Ck = wk.cleanJudged > 0,
                Sk = Ck ? wk.cleanFpsSum / wk.cleanJudged : wk.fpsSum / wk.judged;
              if (ek && !this.probeBarMet(Sk, wk.baseFps)) return Ck ? this.failTrialOf(wk, kk, Xk) : this.spoilTrial(wk, kk, Xk), void(this.climbed = wk.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: wk.from,
                heldWindows: 0,
                below: wk.fromClimbed
              }, this.lenientUpFps[this.step] = ek ? wk.fpsSum / wk.judged : 0, this.lenientUpAtMs[this.step] = Xk, this.record(Xk, kk, "up_kept")
            }
            return
          }
        }
      }
      watch(kk, ek, Ck, Xk, Sk) {
        const {
          dropping: Tk,
          masked: wk
        } = Xk, ik = this.climbed;
        if (null !== ik && !Tk && !wk && ++ik.heldWindows >= Uk.heldWindows && (this.climbed = null, this.record(Sk, kk, "held"), this.hooks.held(this.step)), Tk ? this.dropRun.add(kk, ek, Xk) : this.dropRun.reset(), "hold" !== Ck && (this.cleanRun = "rise" === Ck ? this.cleanRun + 1 : 0), Tk ? this.probeQuiet = 0 : wk || this.probeQuiet++, this.step === this.gpuBoundRung && this.step > 0 && this.keptAfterDip(this.step) && this.recheckWhenSlow(kk, ek, Xk, Sk)) return;
        const Gk = null !== this.climbed ? Uk : yk,
          Vk = this.dropRun;
        if (Vk.windows >= (Vk.masked ? Gk.maskedWindows : Gk.dropWindows)) {
          const ek = Vk.fps(),
            Ck = Vk.clean >= yk.dropWindows && ek < this.noGainFps[this.step] * Rk.heavierShare,
            Xk = Vk.cause(ek);
          this.dropRun.reset();
          const Tk = this.climbed;
          if (this.step !== this.causeStep || null !== Tk || this.slowReported || (this.slowReported = !0, this.hooks.slow(Xk)), null !== Tk) this.failUp(this.step, Tk.from, kk, Sk), this.climbed = Tk.below;
          else if (this.step < this.lowest && (Ck || this.waitOver(Sk))) {
            const kk = this.step + 1 === this.gpuBoundRung,
              Ck = kk ? this.rungBlock(Xk) : null;
            var Yk;
            if (null !== Ck) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], Sk + pk.cpuBoundWaitMs), void((null === (Yk = this.log.at(-1)) || void 0 === Yk ? void 0 : Yk.why) !== Ck && this.setStep(this.step, ek, Sk, Ck, {
              gain: null,
              afterGain: null,
              ...Xk
            }));
            this.climbing = !1, this.phase = {
              kind: "down",
              from: this.step,
              fromFps: ek,
              early: !this.waitOver(Sk),
              judged: new xk,
              gpuBound: kk,
              cause: Xk
            }, this.setStep(this.step + 1, ek, Sk, "down")
          }
          return
        }
        const dk = this.step - 1;
        dk < 0 || Sk < this.upUntilMs[dk] || (this.cleanRun >= (this.climbing ? Uk.climbWindows : Uk.cleanWindows) ? this.tryUp(kk, Sk, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= lk.windows && this.baseCount > 0 && Sk >= this.probeUntilMs[dk] && this.tryUp(kk, Sk, "probe"))
      }
      rungBlock(kk) {
        let {
          mainShare: ek,
          gpuBusy: Ck
        } = kk;
        return null !== ek && ek >= pk.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Ck ? "gpu_unread" : Ck < pk.gpuBusyShare ? "gpu_light" : null : null
      }
      tryUp(kk, ek, Ck) {
        const Xk = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Xk,
          probe: "probe" === Ck,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, kk, ek, Ck)
      }
      judgeRung(kk, ek, Ck, Xk) {
        const Sk = {
          gain: Ik(ek, kk.fromFps),
          afterGain: null,
          ...kk.cause
        };
        if (!this.gpuBoundBarMet(ek, kk.fromFps)) return void this.noGainFrom(kk, this.rungNoGainFps(ek, kk.fromFps), Xk, Sk);
        const {
          from: Tk,
          fromFps: wk,
          early: ik
        } = kk;
        this.watchAt(this.step), this.phase = {
          kind: "confirm",
          from: Tk,
          fromFps: wk,
          early: ik,
          rungFps: ek,
          markFps: Ck,
          evidence: Sk,
          judged: new xk
        }, this.setStep(Tk, ek, Xk, "confirm", Sk)
      }
      rungNoGainFps(kk, ek) {
        return Math.min(kk, ek * yk.keepGain)
      }
      judgingRungTrial(kk, ek, Ck, Xk, Sk, Tk) {
        return Ck === Dk ? (this.spoilRungTrial(kk, ek, Tk), !1) : (kk.judged.add(ek, Ck, Xk), !(kk.judged.windows < Sk) && (0 !== kk.judged.clean || (this.spoilRungTrial(kk, ek, Tk), !1)))
      }
      spoilRungTrial(kk, ek, Ck) {
        "confirm" === kk.kind ? this.unjudgedDown(kk.from, Ck) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Ck + Ek), this.watchAt(kk.from), this.setStep(kk.from, ek, Ck, "spoiled")
      }
      gpuBoundBarMet(kk, ek) {
        const {
          keepGain: Ck,
          cleanShare: Xk,
          cleanKeepGain: Sk
        } = pk;
        return kk >= ek * Ck || kk >= this.lastTargetFps * Xk && kk >= ek * Sk
      }
      recheckWhenSlow(kk, ek, Ck, Xk) {
        const Sk = this.rungSlow;
        if (!Ck.dropping) return Sk.reset(), !1;
        if (Sk.add(kk, ek, Ck), Sk.windows < pk.releaseDropWindows || Xk < this.recheckUntilMs) return !1;
        const Tk = Sk.fps(),
          wk = this.step;
        return this.watchAt(wk), this.phase = {
          kind: "recheck",
          from: wk,
          rungFps: Tk,
          cause: Sk.cause(Tk),
          judged: new xk
        }, this.setStep(wk - 1, Tk, Xk, "recheck"), !0
      }
      probeBarMet(kk, ek) {
        return 0 === this.probeShare || 0 === ek || kk >= Math.min(ek, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const kk = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((kk, ek) => kk - ek)),
          ek = kk.length >> 1;
        return 0 === kk.length ? 0 : kk.length % 2 === 1 ? kk[ek] : (kk[ek - 1] + kk[ek]) / 2
      }
      waitOver(kk) {
        return !(0 === this.step && null !== this.noGain && kk < this.noGain.untilMs) && kk >= this.downUntilMs[this.step]
      }
      keptAfterDip(kk) {
        return this.keptFps[kk] > 0
      }
      keepDown(kk, ek, Ck, Xk, Sk) {
        let Tk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        this.watchAt(this.step), this.keptFps[this.step] = Xk;
        const wk = this.lenientUpFps[kk];
        wk > 0 && Sk - this.lenientUpAtMs[kk] < Uk.lenientFailMs && ek * Uk.recoverGain >= wk && this.failTrial(kk, Sk), this.downBackoffMs[kk] = 0, this.noGainFps[kk] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), Tk && this.record(Sk, Ck, "down_kept"), 0 === kk && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.od(this.step)
      }
      noGainFrom(kk, ek, Ck, Xk) {
        var Sk, Tk;
        let {
          from: wk,
          fromFps: ik,
          early: Gk
        } = kk, Vk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
        const Yk = 0 === wk && this.storesNoGain,
          dk = Yk ? null !== (Sk = null === (Tk = this.noGain) || void 0 === Tk ? void 0 : Tk.backoffMs) && void 0 !== Sk ? Sk : 0 : this.downBackoffMs[wk],
          uk = 0 === dk ? Ek : Gk ? dk : Math.min(2 * dk, sk),
          Kk = Math.max(ik, ek);
        this.downBackoffMs[wk] = uk, this.downUntilMs[wk] = Ck + uk, this.noGainFps[wk] = Kk, Yk && (this.noGain = {
          untilMs: Ck + uk,
          backoffMs: uk,
          fps: Kk
        }, this.hooks.noGain(this.noGain)), this.watchAt(wk), this.setStep(wk, ek, Ck, Vk, Xk)
      }
      spoilTrial(kk, ek, Ck) {
        kk.probe && (this.probeUntilMs[this.step] = Ck + Uk.failWaitsMs[0]), this.watchAt(kk.from), this.setStep(kk.from, ek, Ck, "spoiled")
      }
      failTrialOf(kk, ek, Ck) {
        if (!kk.probe) return void this.failUp(this.step, kk.from, ek, Ck);
        const Xk = Uk.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Ck + Xk[Math.min(++this.probeFailures[this.step], Xk.length) - 1], this.watchAt(kk.from), this.setStep(kk.from, ek, Ck, "up_failed")
      }
      failUp(kk, ek, Ck, Xk) {
        this.failTrial(kk, Xk), this.watchAt(ek), this.setStep(ek, Ck, Xk, "up_failed")
      }
      failTrial(kk, ek) {
        this.climbing = !1, this.lenientUpFps[kk] = 0;
        const Ck = Uk.failWaitsMs;
        this.upUntilMs[kk] = ek + Ck[Math.min(++this.upFailures[kk], Ck.length) - 1], this.hooks.upFailed(kk)
      }
      watchAt(kk) {
        this.phase = {
          kind: "watch"
        }, this.climbed = kk === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
      }
      setStep(kk, ek, Ck, Xk, Sk) {
        const Tk = kk !== this.step;
        Tk && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = kk, this.record(Ck, ek, Xk, Sk), Tk ? (this.slowStartMs = -1, this.resized(Ck), this.hooks.changed(kk, this.log[this.log.length - 1])) : void 0 !== Sk && this.hooks.judged(this.log[this.log.length - 1])
      }
      record(kk, ek, Ck, Xk) {
        64 === this.log.length && this.log.shift();
        const Sk = {
          atMs: kk,
          step: this.step,
          fps: Math.round(10 * ek) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Ck
        };
        void 0 !== Xk && (Sk.evidence = Xk), this.log.push(Sk)
      }
    }
    var Wk = Ck(40018),
      Hk = Ck(963),
      vk = Ck(852);
    const mk = ["target", "chosen", "stopped", "next_game"],
      Ok = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
    const gk = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Nk(kk) {
      var ek;
      const Ck = Math.floor(kk + 1e-6),
        Xk = null !== (ek = gk[Ck]) && void 0 !== ek ? ek : "many";
      return kk - Ck < .001 ? Xk : `${Xk} plus`
    }

    function Bk(kk) {
      let {
        fps: ek,
        targetFps: Ck
      } = kk;
      if (null === ek || null === Ck || Ck <= 0) return "fps unread";
      const {
        cleanShare: Xk,
        dropShare: Sk
      } = Vk.c.target;
      return ek >= Ck * Xk ? "fps at target" : ek < Ck * Sk ? "fps dropping" : "fps near target"
    }

    function Fk(kk) {
      let {
        dpr: ek,
        displayScale: Ck
      } = kk;
      return null === Ck ? "display scale none" : Math.abs(ek - Ck) < .001 ? "display scale same" : "display scale zoomed"
    }

    function ke() {
      var kk, ek;
      if ("undefined" === typeof document) return !1;
      const Ck = document;
      return null !== (null !== (kk = null !== (ek = Ck.fullscreenElement) && void 0 !== ek ? ek : Ck.webkitFullscreenElement) && void 0 !== kk ? kk : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const ee = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(kk) {
        const ek = !mk.includes(kk) && !Ok.includes(kk);
        return !(this.sent.has(kk) || ek && this.governorSent >= 3) && (this.sent.add(kk), ek && this.governorSent++, !0)
      }
    };
    var Ce = Ck(40024);
    const Xe = 0,
      Se = 1;
    class oe {
      constructor(kk, ek, Ck, Xk) {
        this.od = kk, this.target = ek, this.now = Ck, this.hooks = Xk, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
      }
      start(kk, ek) {
        var Ck, Xk;
        const Sk = null !== (Ck = null === (Xk = this.od) || void 0 === Xk ? void 0 : Xk.sharpness) && void 0 !== Ck ? Ck : "coarse_once";
        !kk && ek && this.hooks.mark("coarse_once" === Sk ? "steady_open_unpicked" : "coarse" === Sk ? "steady_open_coarse" : "steady_open_sharp"), (kk || "coarse_once" !== Sk) && this.hold(!0)
      }
      window(kk) {
        let {
          windows: ek,
          masked: Ck,
          dropping: Xk
        } = kk;
        const Sk = Ck ? 0 : ek;
        this.held ? this.watchPick(Sk, Xk) : (this.all += ek, this.clean += Sk, null === this.trial ? (this.run = Xk ? this.run + ek : 0, this.runClean = Xk ? this.runClean + Sk : 0) : this.trial.clean += Sk)
      }
      settle() {
        this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
      }
      changed(kk) {
        if (this.held) return;
        if ("down" === kk) return void(this.trial = {
          clean: 0,
          runRead: this.runClean >= 2
        });
        const ek = this.trialRead();
        this.trial = null, "no_gain" === kk && ek ? this.pickSharp(!0) : this.unread()
      }
      keptCoarse() {
        var kk;
        if (this.held) return;
        const ek = this.trialRead();
        if (this.trial = null, !ek) return void this.unread();
        const Ck = "coarse_once" === (null === (kk = this.od) || void 0 === kk ? void 0 : kk.sharpness);
        this.store(Ck ? "coarse" : "coarse_once"), this.hooks.mark(Ck ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Ck)
      }
      stopped() {
        this.run = 0, this.runClean = 0
      }
      disturbed() {
        this.stopped(), this.clean = 0, this.all = 0, this.bad = 0
      }
      reopens() {
        return !this.settled
      }
      trialRead() {
        return null !== this.trial && this.trial.runRead && this.trial.clean >= 2
      }
      pickSharp(kk) {
        this.store(kk ? "sharp_no_gain" : "sharp"), this.hooks.mark(kk ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
      }
      unread() {
        this.hooks.mark("steady_unread"), this.hold(!1)
      }
      hold(kk) {
        this.held = !0, this.settled = kk, this.hooks.hold()
      }
      store(kk) {
        this.od = {
          target: this.target,
          at: this.now(),
          sharpness: kk
        }, this.hooks.store(this.od)
      }
      watchPick(kk, ek) {
        var Ck;
        const Xk = null === (Ck = this.od) || void 0 === Ck ? void 0 : Ck.sharpness;
        if (!this.settled || "sharp" !== Xk && "sharp_no_gain" !== Xk) return;
        if (this.bad = Math.max(0, this.bad + (ek ? kk : -3 * kk)), this.bad < 60) return;
        const Sk = "sharp_no_gain" === Xk;
        this.store(Sk ? "coarse_once" : "coarse"), this.settled = !1, this.hooks.mark(Sk ? "steady_coarse_once" : "steady_lowered")
      }
    }
    var Te = Ck(6897),
      we = Ck(3288),
      ie = Ck(6717),
      Ge = Ck(7630),
      Ve = Ck(7635);
    const Ye = Vk.c.windows.windowMs,
      de = Vk.c.target.maxFps * Vk.c.target.dropShare;
    class ue {
      constructor() {
        this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
      }
      frame(kk, ek, Ck) {
        const Xk = kk - this.lastMs;
        if (this.lastMs = kk, this.startMs < 0 || Xk > 15e3) return this.startMs = ek ? kk : -1, this.drawn = 0, void(this.lowMs = 0);
        if (Ck && (this.lowMs += Xk), !ek) return;
        this.drawn++;
        const Sk = kk - this.startMs;
        Sk < Ye || ((0, Ve.c)(Sk, 1e3 * this.drawn / Sk < de, this.lowMs), this.startMs = kk, this.drawn = 0, this.lowMs = 0)
      }
      stop() {
        this.startMs = -1
      }
    }
    var Ke = Ck(1635),
      Qe = Ck(891);
    const Je = "autoGraphics",
      Pe = "autoGraphicsProbe",
      xe = 6048e5,
      ce = "startScale";

    function Ae() {
      return (0, Gk.U)(Sk.b.get("clientEscMenuOptions").pixelScale) * (0, Gk.M)()
    }

    function ye() {
      return (0, Yk.b)() || (0, Jk.i)()
    }

    function Ue() {
      return (0, Yk.l)() && !(0, Jk.i)()
    }

    function Re() {
      const kk = Ae(),
        ek = (0, Gk.A)(kk);
      if (ye()) return function(kk, ek) {
        const Ck = Ne(kk, ek) + 1;
        return kk.slice(Ck < kk.length ? Ck : 0)
      }(ek, kk);
      if (Ue()) {
        const Ck = Ne(ek, kk);
        return ek.slice(Ck, Ck + 2)
      }
      return pe() ? (0, dk.o)(ek, kk) : null === (0, Yk.h)() ? ek : ek.slice(Ne(ek, kk))
    }

    function le() {
      return ye() || Ue() || (0, Qk.i)()
    }

    function pe() {
      return (0, dk.s)() && !le()
    }

    function ne(kk) {
      return null === (0, dk.k)() || le() ? null : (0, dk.e)((0, Gk.A)(kk), kk)
    }
    let fe = null,
      Ze = -1;
    const ae = new Set;

    function qe(kk, ek) {
      ae.has(kk) || (ae.add(kk), (0, Ke.o)(ek))
    }
    let be = null;

    function re() {
      if (null === be) {
        const kk = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: ek,
            weakKeepShare: Ck
          } = Vk.c.probe;
        if (null === kk) be = 0;
        else {
          const Xk = Number(kk),
            Sk = 1 === Xk ? (0, we.i)() ? Ck : ek : Xk > .5 && Xk < 1 ? Xk : 0;
          0 !== Xk && 0 === Sk && console.warn(`?stepProbe=${kk} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), be = Sk
        }
      }
      return be
    }

    function Me() {
      return re() > 0 ? Pe : Je
    }

    function je() {
      const kk = Pk.f.getItem(Me());
      return "object" !== typeof kk || null === kk || "string" !== typeof kk.gpu ? null : kk
    }

    function Le(kk) {
      return {
        untilEpochMs: Date.now() + (kk.untilMs - performance.now()),
        backoffMs: kk.backoffMs,
        fps: kk.fps
      }
    }

    function ze(kk) {
      return void 0 === kk || "number" !== typeof kk.fps ? null : {
        untilMs: performance.now() + (kk.untilEpochMs - Date.now()),
        backoffMs: kk.backoffMs,
        fps: kk.fps
      }
    }
    let he = null;

    function De() {
      if (null === he) {
        const kk = new URLSearchParams(window.location.search).get("msaa");
        he = Sk.b.get("clientEscMenuOptions").antiAliasing && ("0" === kk || "1" !== kk && (!(0, ik.h)("antiAliasing") && (0, we.i)() || !(0, ik.h)("antiAliasing") && (0, Jk.i)()))
      }
      return he
    }

    function Ee() {
      return De() || (0, Te.k)()
    }

    function se(kk) {
      const ek = "number" === typeof kk ? Date.now() - kk : -1;
      return ek >= 0 && ek < xe
    }
    let Ie = null;

    function te() {
      return Ie ??= (0, Tk.getDeviceDefaultPixelScale)(), We(Ie)
    }

    function We(kk) {
      const ek = Sk.b.get("clientEscMenuOptions");
      return ek.pixelSmoothing && !(0, ik.h)("pixelScale") && ek.pixelScale === kk
    }

    function He() {
      var kk;
      const ek = null === (kk = je()) || void 0 === kk ? void 0 : kk.steady;
      return (null === ek || void 0 === ek ? void 0 : ek.target) === Ae() && se(ek.at) ? ek : null
    }

    function ve() {
      return Ge.c.isHeld() || ie.c.isHeld()
    }
    let me = null,
      Oe = 0;

    function ge() {
      if (null === me || Oe !== Ae()) {
        var kk;
        Oe = Ae();
        const Ck = Number(null !== (kk = new URLSearchParams(window.location.search).get(ce)) && void 0 !== kk ? kk : ""),
          Xk = Re();
        if (Ck > 0 && Ck <= 1) me = (0, Gk.I)(Xk, Xk[0] / Ck);
        else if (Ue()) me = Math.min("coarse" === (null === (ek = He()) || void 0 === ek ? void 0 : ek.sharpness) ? Se : Xe, Xk.length - 1);
        else {
          const kk = je(),
            ek = Ne(Xk, Ae()),
            Ck = !(0, we.m)() && se(null === kk || void 0 === kk ? void 0 : kk.heldAt) && (null === kk || void 0 === kk ? void 0 : kk.heldTarget) === Ae() ? null === kk || void 0 === kk ? void 0 : kk.heldN : void 0;
          me = "number" === typeof Ck ? Math.min(ek, (0, Gk.I)(Xk, Ck)) : ek
        }
      }
      var ek;
      return me
    }

    function Ne(kk, ek) {
      return (0, Gk.I)(kk, (0, Gk.L)(ek))
    }

    function Be(kk, ek) {
      var Ck;
      const Xk = ek.indexOf(null !== (Ck = kk.failedUpN) && void 0 !== Ck ? Ck : -1);
      return Xk >= 0 && se(kk.failedUpAt) ? {
        step: Xk,
        untilMs: performance.now() + Vk.c.stepUp.failWaitsMs[0]
      } : null
    }
    let Fe = null;
    const kC = new Wk.e;
    let eC = !1,
      CC = "";
    const XC = new Set;

    function SC() {
      for (const kk of XC) kk()
    }

    function oC() {
      return eC ? null : (RC(), null === Fe ? (null !== Ie || null !== (0, Tk.peekGpuVendor)() ? te() : We(1)) ? ge() : null : te() ? Fe.currentStep() : null)
    }

    function TC() {
      const kk = function(kk) {
        return Kk() ? uk ? (0, dk.p)(kk) : (0, Gk.L)(kk) : null
      }(Ae());
      if (null !== kk) return kk === wC() ? null : kk;
      const ek = oC();
      if (null === ek) return null;
      const Ck = Re(),
        Xk = Ck[Math.min(ek, Ck.length - 1)];
      return Xk === wC() ? null : Xk
    }

    function wC() {
      return (0, Gk.E)(Sk.b.get("clientEscMenuOptions").pixelScale, (0, Gk.M)())
    }

    function iC() {
      if (Ue()) return Re()[ge()];
      if (!ye()) return wC();
      const kk = Re();
      return kk[Ne(kk, Ae())]
    }

    function GC() {
      const kk = null === Fe || Kk() ? null : TC();
      return null !== kk && kk !== iC()
    }

    function VC() {
      const kk = null === Fe || Kk() ? null : TC();
      return null !== kk && kk > iC()
    }

    function YC() {
      SC(), fC("chosen", pC())
    }

    function dC(kk) {
      return XC.add(kk), () => {
        XC.delete(kk)
      }
    }

    function uC(kk, ek, Ck) {
      var Sk;
      if (null !== Fe || eC || (0, we.m)()) return;
      const Tk = (0, Ce.f)(kk, ek, Ck);
      null !== Tk && ((0, we.n)(Tk.vendor), (0, Jk.q)(), "" !== Tk.renderer && (0, Xk.F)(Tk.vendor, Tk.renderer)), CC = `${kk}:${(null===Tk||void 0===Tk?void 0:Tk.renderer)||(null===Tk||void 0===Tk?void 0:Tk.vendor)||""}`, (null === (Sk = je()) || void 0 === Sk ? void 0 : Sk.gpu) !== CC && (Pk.f.setItem(Me(), {
        gpu: CC
      }), me = null), UC(), lC.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var kk, ek;
          null === (kk = fe) || void 0 === kk || kk.stop(), null === (ek = Fe) || void 0 === ek || ek.hidden()
        } catch (Ck) {
          DC("hidden", Ck), console.error("The quality steps stopped", Ck)
        }
      }))
    }
    let KC = 0,
      QC = !0,
      JC = !0,
      PC = null,
      xC = "";

    function cC() {
      return `${window.innerWidth}x${window.innerHeight}`
    }

    function AC() {
      null !== PC && null !== Fe && (me = null, PC.reopens() && (UC(Fe.refresh), fC("next_game", {
        fps: null,
        targetFps: null
      })))
    }

    function yC(kk) {
      JC && ZC(kk)
    }

    function UC(kk) {
      var ek;
      const Ck = null !== (ek = je()) && void 0 !== ek ? ek : {
          gpu: CC
        },
        Xk = Re();
      KC = Ae();
      const Sk = ge(),
        wk = Ue();
      QC = !wk && Xk[0] === (0, Gk.A)(KC)[0] && null === (0, Yk.h)(), JC = !wk && !(0, Jk.i)();
      const ik = function(kk, ek, Ck) {
          const Xk = kk.length - 1;
          if (!(0, Tk.isMobile)()) return (0, Qk.i)() ? Xk : Math.max(Ck, (0, Gk.s)(kk, ek));
          const Sk = (0, Gk.I)(kk, (0, Gk.L)(ek));
          return re() > 0 && (0, we.i)() ? Xk : Math.min(Xk, Math.max(Ck, Sk + Vk.c.pixels.mobileRungsBelowStart))
        }(Xk, KC, Sk),
        uk = function(kk, ek) {
          return pe() && (0, dk.i)((0, Gk.A)(ek), ek) ? kk.length - 1 : null
        }(Xk, KC);
      Ze = null !== uk && void 0 !== uk ? uk : -1, fe ??= null === (0, dk.k)() ? null : new ue;
      const Kk = kk => {
        const ek = function(kk, ek) {
          let {
            why: Ck,
            step: Xk,
            evidence: Sk
          } = kk;
          if (null === ek) return null;
          if ("down" === Ck) return Xk === ek ? "floor_tried" : null;
          if (void 0 === Sk) return null;
          switch (Ck) {
            case "down_kept":
              return "floor_kept";
            case "no_gain":
            case "unconfirmed":
              return "floor_given_back";
            case "released":
              return "floor_released";
            case "cpu_bound":
              return "floor_blocked_cpu";
            case "gpu_unread":
              return "floor_blocked_gpu_unread";
            case "gpu_light":
              return "floor_blocked_gpu_light";
            default:
              return null
          }
        }(kk, uk);
        null !== ek && qe(ek, {
          milestone: "desktop_floor_step",
          value: ek,
          atMs: performance.now()
        })
      };
      Fe = new tk({
          changed: (kk, ek) => {
            var Ck;
            null === (Ck = PC) || void 0 === Ck || Ck.changed(ek.why), SC(), fC(ek.why, nC(ek)), Kk(ek)
          },
          judged: kk => {
            fC(kk.why, nC(kk), !0), Kk(kk)
          },
          slow: kk => {
            let {
              gpuBusy: ek,
              gpuTimed: Ck,
              mainShare: Xk
            } = kk;
            qe("slow", {
              milestone: "desktop_floor_slow",
              value: (0, Qe.zc)(ek, Ck, Xk),
              atMs: performance.now()
            })
          },
          od: () => {
            var kk;
            null === (kk = PC) || void 0 === kk || kk.keptCoarse(), yC({
              heldN: void 0
            })
          },
          held: kk => {
            var ek;
            const Ck = Re()[kk],
              Xk = {
                heldN: Ck,
                heldAt: Date.now(),
                heldTarget: Ae()
              };
            (null === (ek = je()) || void 0 === ek ? void 0 : ek.failedUpN) === Ck && (Xk.failedUpN = void 0), yC(Xk)
          },
          upFailed: kk => {
            yC({
              failedUpN: Re()[kk],
              failedUpAt: Date.now()
            })
          },
          noGain: kk => {
            ZC({
              noGain: null === kk ? void 0 : Le(kk)
            })
          },
          window: kk => {
            var ek;
            null === (ek = PC) || void 0 === ek || ek.window(kk)
          },
          decided: () => {
            var kk;
            null === (kk = PC) || void 0 === kk || kk.settle()
          },
          stopped: () => {
            var kk;
            null === (kk = PC) || void 0 === kk || kk.stopped()
          }
        }, {
          lowest: ik,
          startStep: Sk,
          noGain: QC ? ze(Ck.noGain) : null,
          storesNoGain: QC,
          upWait: wk ? null : Be(Ck, Xk),
          probeShare: re(),
          fpsCap: (0, Yk.h)(),
          gpuBoundRung: uk,
          gpuBoundOnly: "floor075_gpu" === (0, dk.k)(),
          causeStep: ne(KC),
          refresh: kk
        }), kC.reset(), PC = null, wk && function(kk, ek) {
          PC = new oe(He(), Ae(), Date.now, {
            store: kk => {
              ZC({
                steady: kk
              })
            },
            mark: kk => {
              qe(kk.startsWith("steady_open_") ? "steady_open" : kk, {
                milestone: "steady_picture",
                value: kk,
                atMs: performance.now()
              })
            },
            hold: () => {
              kk.hold()
            }
          }), xC = cC(), PC.start(ek === Xe, te())
        }(Fe, ik),
        function(kk) {
          const ek = {
            get step() {
              return kk.currentStep()
            },
            get n() {
              var kk;
              return null !== (kk = TC()) && void 0 !== kk ? kk : wC()
            },
            get scale() {
              var kk;
              return (0, Gk.A)(Ae())[0] / (null !== (kk = TC()) && void 0 !== kk ? kk : wC())
            },
            get msaaOff() {
              return Ee()
            },
            get probeShare() {
              return re()
            },
            log: kk.log,
            windows: kk.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: ek,
            configurable: !0
          })
        }(Fe), SC()
    }

    function RC() {
      if (null !== Fe && Ae() !== KC) {
        const kk = pC();
        me = null, UC(), fC("target", kk)
      }
    }
    const lC = new class {
      constructor(kk, ek) {
        this.send = kk, this.read = ek, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Xk = this.last;
        null !== Xk && this.guarded((() => {
          const Sk = this.read();
          if (Ck || Sk.n !== Xk.n || Sk.target !== Xk.target) {
            const Ck = "target" === kk && Sk.pixelScale !== Xk.pixelScale ? "chosen" : kk;
            this.send({
              fromN: Xk.n,
              toN: Sk.n,
              fromTarget: Xk.target,
              toTarget: Sk.target,
              pixelScale: Sk.pixelScale,
              why: Ck,
              ...ek
            })
          }
          this.last = Sk
        }))
      }
      guarded(kk) {
        try {
          kk()
        } catch (ek) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", ek)
        }
      }
    }((function(kk) {
      try {
        if (!ee.take(kk.why)) return;
        const ek = function(kk) {
            var ek;
            return {
              ...kk,
              dpr: (0, Gk.o)(),
              displayScale: null !== (ek = (0, Hk.b)()) && void 0 !== ek ? ek : null,
              fullscreen: ke(),
              iframe: (0, vk.f)(),
              pageMs: performance.now()
            }
          }(kk),
          Xk = function(kk) {
            const {
              fromN: ek,
              toN: Ck,
              why: Xk,
              fullscreen: Sk,
              iframe: Tk
            } = kk;
            return [`pixel n ${Nk(ek)} to ${Nk(Ck)}`, Xk, Bk(kk), Fk(kk), "fullscreen " + (Sk ? "yes" : "no"), "iframe " + (Tk ? "yes" : "no")].join(", ")
          }(ek),
          Sk = function(kk) {
            return {
              why: kk.why,
              fps: null === kk.fps ? "unread" : "read",
              displayScale: null === kk.displayScale ? "none" : "measured",
              fullscreen: String(kk.fullscreen),
              iframe: String(kk.iframe)
            }
          }(ek),
          Tk = function(kk) {
            const ek = {
              fromN: kk.fromN,
              toN: kk.toN,
              fromTarget: kk.fromTarget,
              toTarget: kk.toTarget,
              pixelScale: kk.pixelScale,
              dpr: kk.dpr,
              pageMinutes: Math.round(kk.pageMs / 6e4 * 100) / 100
            };
            null !== kk.fps && (ek.fps = kk.fps), null !== kk.targetFps && (ek.targetFps = kk.targetFps), null !== kk.displayScale && (ek.displayScale = kk.displayScale);
            const Ck = kk.evidence;
            return void 0 !== Ck && (null !== Ck.gain && (ek.trialGain = Ck.gain), ek.heldFrames = Ck.heldFrames, ek.gpuTimed = Ck.gpuTimed, null !== Ck.mainShare && (ek.mainShare = Ck.mainShare), null !== Ck.afterGain && (ek.afterGain = Ck.afterGain), null !== Ck.gpuBusy && (ek.gpuBusy = Ck.gpuBusy)), ek
          }(ek);
        Promise.all([Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(152), Ck.e(172), Ck.e(306)]).then((() => Ck(42520))).then((kk => {
          let {
            reportPixelNChange: Ck
          } = kk;
          Ck(ek.why, Xk, Sk, Tk)
        })).catch((kk => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", kk)
        }))
      } catch (ek) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", ek)
      }
    }), (() => {
      var kk;
      const ek = (0, Gk.U)(Sk.b.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (kk = TC()) && void 0 !== kk ? kk : wC(),
        target: Ae(),
        pixelScale: ek,
        auto: te()
      }
    }));

    function pC() {
      var kk, ek, Ck, Xk, Sk;
      return {
        fps: null !== (kk = null === (ek = Fe) || void 0 === ek || null === (Ck = ek.windows.at(-1)) || void 0 === Ck ? void 0 : Ck.fps) && void 0 !== kk ? kk : null,
        targetFps: null !== (Xk = null === (Sk = Fe) || void 0 === Sk ? void 0 : Sk.lastTarget()) && void 0 !== Xk ? Xk : null
      }
    }

    function nC(kk) {
      const ek = {
        fps: "left" === kk.why ? null : kk.fps,
        targetFps: kk.targetFps
      };
      return void 0 !== kk.evidence && (ek.evidence = kk.evidence), ek
    }

    function fC(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      null !== Fe && Ae() !== KC || lC.note(kk, ek, Ck)
    }

    function ZC(kk) {
      Pk.f.setItem(Me(), {
        ...je(),
        ...kk,
        gpu: CC
      })
    }
    let aC = 0,
      qC = 0,
      bC = 0,
      rC = !1;

    function MC() {
      aC++
    }

    function jC(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (RC(), null === Fe) return;
      kk - bC >= 1e3 && (rC = aC - qC > Vk.c.sceneChange.meshesPerSecond, qC = aC, bC = kk);
      const Sk = te(),
        Tk = lC.lastAuto();
      var ik;
      if (null !== Tk && Sk !== Tk && fC("chosen", pC()), ve() || Kk()) return null === (ik = fe) || void 0 === ik || ik.stop(), void Fe.paused(kk);
      const Gk = Ck && !document.hidden;
      null !== fe && (Gk ? fe.frame(kk, ek, Sk && Fe.currentStep() === Ze) : fe.stop()), Fe.frame(kk, ek, Gk && Sk, rC || Xk > 0 || (0, wk.t)())
    }

    function LC() {
      var kk, ek;
      return null !== (kk = null === (ek = Fe) || void 0 === ek ? void 0 : ek.wantsCause()) && void 0 !== kk && kk
    }

    function zC(kk, ek) {
      var Ck;
      kk >= 0 && (null === (Ck = Fe) || void 0 === Ck || Ck.mainWork(kk, ek))
    }

    function hC(kk, ek) {
      kC.read(kk, ek) && null !== Fe && Fe.gpuFrames(kC.timed, kC.us)
    }

    function DC(kk, ek) {
      if (eC) return;
      eC = !0;
      const Xk = pC();
      null !== Fe && (Fe = null, PC = null, QC && ZC({
        noGain: void 0
      }));
      try {
        SC()
      } catch (Sk) {
        console.error("The quality steps' resize to the player's n failed", Sk)
      }
      fC("stopped", Xk), Promise.all([Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(152), Ck.e(172), Ck.e(306)]).then((() => Ck(42520))).then((Ck => {
        let {
          reportQualityStepsThrew: Xk
        } = Ck;
        Xk(kk, ek)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] CORE-qualityStepsThrew not sent", kk)
      }))
    }

    function EC() {
      var kk;
      null === (kk = Fe) || void 0 === kk || kk.resized(performance.now()), null === PC || null === Fe || ve() || cC() === xC || (xC = cC(), Fe.hidden(), PC.disturbed())
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);