export const id = 226;
export const ids = [226];
export const modules = {
  35641: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => sQ,
      e: () => cQ,
      h: () => uQ,
      k: () => rQ,
      m: () => pQ,
      o: () => yQ,
      q: () => nQ,
      u: () => NQ,
      v: () => jQ,
      z: () => IQ,
      D: () => GQ
    });
    var Ts = fs(257),
      ws = fs(20),
      Ds = fs(101),
      Ks = fs(1794),
      ls = fs(5465),
      Fs = fs(4169),
      vs = fs(4178),
      Us = fs(34);
    const {
      windows: Hs,
      target: as,
      stepDown: Bs,
      stepUp: Os,
      noGain: As,
      probe: Ms
    } = vs.e, ys = 1e3 / 60 * 1.08, es = 1e3 / 55, ns = 1e3 / 45, Ns = 1e3 / 30 * .92, cs = 1e3 / 30 * 1.08;
    class Gs {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ss, Qs) {
        const fs = ss - this.lastMs;
        this.lastMs = ss;
        const Ts = function(ss) {
          if (ss <= 0 || ss > 100) return -1;
          if (ss <= ys) return 0;
          if (ss >= es && ss <= ns) return 1;
          return ss >= Ns && ss <= cs ? 2 : -1
        }(fs);
        0 === Ts && 2 === this.runBand && Qs && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Ts !== this.runBand && (this.runBand = Ts, this.runLength = 0), Ts < 0 || ++this.runLength < 3 || (0 === Ts ? this.votes60++ : 1 === Ts ? (this.votesMid++, this.sumMidMs += fs) : (this.votes30++, Qs && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Cs(ss, Qs, fs) {
      const {
        fast: Ts,
        masked: ws,
        longFrame: Ds,
        paced: Ks
      } = ss;
      return !Ds && (Ts && !Ks || Qs) ? ws && !fs ? "hold" : "rise" : ws ? ss.dropping ? "break" : "hold" : (Ds ? Ts || Qs : Ts && !fs) ? "hold" : "break"
    }
    const ks = Hs.windowMs,
      hs = Hs.settleMs,
      Zs = Hs.graceMs,
      Ls = Hs.minIntervals,
      ds = 1e3 * Ls / ks,
      ts = Math.floor(1e4 / ks),
      rs = As.backoffMs,
      us = As.maxMs;
    class Is {
      constructor(ss, Qs) {
        let {
          lowest: fs,
          startStep: Ts = 0,
          noGain: ws = null,
          upWait: Ds = null,
          probeShare: Ks = 0
        } = Qs;
        this.hooks = ss, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Ms.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Gs, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = as.maxFps, this.lowest = fs, this.probeShare = Ks, this.step = Math.min(Ts, fs), this.noGain = ws, this.climbing = this.step > 0;
        const ls = fs + 1;
        this.downUntilMs = new Array(ls).fill(0), this.downBackoffMs = new Array(ls).fill(0), this.noGainFps = new Array(ls).fill(0), this.noGainFps[0] = null === ws ? 0 : ws.fps, this.keptFps = new Array(ls).fill(0), this.lenientUpFps = new Array(ls).fill(0), this.lenientUpAtMs = new Array(ls).fill(0), this.upFailures = new Array(ls).fill(0), this.upUntilMs = new Array(ls).fill(0), this.probeFailures = new Array(ls).fill(0), this.probeUntilMs = new Array(ls).fill(0), null !== Ds && Ds.step >= 0 && Ds.step < ls && (this.upUntilMs[Ds.step] = Ds.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ss, fs && !Ts), !fs) return void this.leave(ss);
        const ws = ss - this.lastFrameMs,
          Ds = this.resizeStall(ss);
        if (ws > 2e3 && !Ds && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ss, this.quietUntilMs = Math.max(this.quietUntilMs, ss + Zs), this.graceUntilMs = ss + Zs, this.windowStartMs = -1, void(this.slowStartMs = -1);
        ws > 500 && (this.hitch(ss), Ds && (this.slowStartMs = -1)), this.lastFrameMs = ss, ss >= this.quietUntilMs && this.countWindow(ss, Qs, Ts) || Qs && ss >= this.graceUntilMs && this.countSlow(ss, Ts)
      }
      countWindow(ss, Qs, fs) {
        if (this.windowStartMs < 0) return !!Qs && (this.windowStartMs = ss, this.lastDrawnMs = ss, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = fs, !1);
        if (this.windowMasked ||= fs, !Qs) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ss - this.lastDrawnMs), this.lastDrawnMs = ss;
        const Ts = ss - this.windowStartMs;
        if (Ts < ks) return !1;
        const ws = this.windowIntervals,
          Ds = 1e3 * ws / Ts,
          Ks = this.windowHeld,
          ls = this.windowMaxIntervalMs,
          Fs = this.windowMasked;
        if (this.windowStartMs = -1, ws < Ls) return !1;
        this.slowStartMs = -1;
        const vs = this.targetFps();
        return this.decide(Ds, 1, {
          fast: Ds >= vs * as.cleanShare,
          dropping: Ds < vs * as.dropShare,
          masked: Fs,
          longFrame: ls > as.cleanMaxIntervalMs,
          paced: Ks > as.maxHeldFrames && Ds < .999 * vs
        }, ss), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(as.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ss, Qs) {
        if (this.slowStartMs < 0) return this.slowStartMs = ss, this.slowIntervals = 0, void(this.slowMasked = Qs);
        this.slowMasked ||= Qs, this.slowIntervals++;
        const fs = ss - this.slowStartMs;
        if (fs < 1e4) return;
        const Ts = 1e3 * this.slowIntervals / fs,
          ws = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ss, Qs), Ts < ds && (this.windowStartMs = -1, this.decide(Ts, ts, {
          fast: !1,
          dropping: !0,
          masked: ws,
          longFrame: !1,
          paced: !1
        }, ss))
      }
      resizeStall(ss) {
        return this.lastFrameMs - this.resizedMs <= hs && ss - this.lastFrameMs <= 15e3
      }
      paused(ss) {
        this.refresh.frame(ss, !1), ss - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ss + Zs), this.graceUntilMs = ss + Zs), this.lastFrameMs = ss, this.slowStartMs = -1, this.hitch(ss)
      }
      resized(ss) {
        this.resizedMs = ss, this.hitch(ss)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(ss) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(ss))
      }
      hitch(ss) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ss + hs)
      }
      left(ss) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Qs = this.phase;
        "watch" !== Qs.kind && (this.phase = {
          kind: "watch"
        }, "down" === Qs.kind && (this.downUntilMs[Qs.from] = ss + rs, this.noGainFps[Qs.from] = 0, 0 === Qs.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ss + rs)
        })), this.setStep(Qs.from, 0, ss, "left"), "up" === Qs.kind && (this.climbed = Qs.fromClimbed))
      }
      decide(ss, Qs, fs, Ts) {
        const {
          dropping: ws,
          masked: Ds
        } = fs;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Ts,
          step: this.step,
          fps: Math.round(10 * ss) / 10,
          windows: Qs,
          masked: Ds,
          dropping: ws
        });
        const Ks = this.phase;
        switch (Ks.kind) {
          case "watch": {
            Ds || 1 !== Qs || (this.baseFps[this.baseNext] = ss, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Ks = !ws && this.keptAfterDip(this.step) && ss >= this.keptFps[this.step] * Os.recoverGain;
            return void this.watch(ss, Qs, Cs(fs, Ks, !1), ws, Ds, Ts)
          }
          case "down": {
            if (Ks.judged += Qs, Ks.fpsSum += ss * Qs, Ks.minFps = Math.min(Ks.minFps, ss), Ds || (Ks.clean += Qs, Ks.cleanFpsSum += ss * Qs, Ks.cleanMinFps = Math.min(Ks.cleanMinFps, ss)), Ks.judged < Bs.judgeWindows) return;
            const fs = Ks.clean > 0 ? Ks.cleanFpsSum / Ks.clean : Ks.fpsSum / Ks.judged;
            if (fs >= Ks.fromFps * Bs.keepGain) {
              const ss = Ks.clean > 0 ? Ks.cleanMinFps : Ks.minFps;
              this.keepDown(Ks.from, Ks.fromFps, fs, Math.min(ss, Ks.fromFps * Bs.keepGain), Ts)
            } else this.noGainFrom(Ks, fs, Ts);
            return
          }
          case "up": {
            const Qs = this.keptAfterDip(Ks.from),
              ls = Cs(fs, Qs && !ws, !0);
            if ("hold" === ls && (Ks.maskedHolds += Ds ? 1 : 0, ++Ks.holds <= Os.trialHoldWindows)) return;
            if ("rise" !== ls) return Ds || "hold" === ls && Ks.maskedHolds > 0 ? this.spoilTrial(Ks, ss, Ts) : this.failTrialOf(Ks, ss, Ts), void(this.climbed = Ks.fromClimbed);
            if (Ks.fpsSum += ss, Ds || (Ks.cleanJudged++, Ks.cleanFpsSum += ss), ++Ks.judged >= Os.trialWindows) {
              const fs = Ks.cleanJudged > 0,
                ws = fs ? Ks.cleanFpsSum / Ks.cleanJudged : Ks.fpsSum / Ks.judged;
              if (Qs && !this.probeBarMet(ws, Ks.baseFps)) return fs ? this.failTrialOf(Ks, ss, Ts) : this.spoilTrial(Ks, ss, Ts), void(this.climbed = Ks.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Ks.from,
                heldWindows: 0,
                below: Ks.fromClimbed
              }, this.lenientUpFps[this.step] = Qs ? Ks.fpsSum / Ks.judged : 0, this.lenientUpAtMs[this.step] = Ts, this.record(Ts, ss, "up_kept")
            }
            return
          }
        }
      }
      watch(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = this.climbed;
        null !== Ks && !Ts && !ws && ++Ks.heldWindows >= Os.heldWindows && (this.climbed = null, this.record(Ds, ss, "Vl"), this.hooks.Vl(this.step)), Ts ? (this.dropRun += Qs, this.dropRunFpsSum += ss * Qs, this.dropRunMasked ||= ws, ws || (this.dropRunClean += Qs, this.dropRunCleanFpsSum += ss * Qs)) : this.resetDropRun(), "hold" !== fs && (this.cleanRun = "rise" === fs ? this.cleanRun + 1 : 0), Ts ? this.probeQuiet = 0 : ws || this.probeQuiet++;
        const ls = null !== this.climbed ? Os : Bs;
        if (this.dropRun >= (this.dropRunMasked ? ls.maskedWindows : ls.dropWindows)) {
          const Qs = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            fs = this.dropRunClean >= Bs.dropWindows && Qs < this.noGainFps[this.step] * As.heavierShare;
          this.resetDropRun();
          const Ts = this.climbed;
          return void(null !== Ts ? (this.failUp(this.step, Ts.from, ss, Ds), this.climbed = Ts.below) : this.step < this.lowest && (fs || this.waitOver(Ds)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Qs,
            early: !this.waitOver(Ds),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Qs, Ds, "down")))
        }
        const Fs = this.step - 1;
        Fs < 0 || Ds < this.upUntilMs[Fs] || (this.cleanRun >= (this.climbing ? Os.climbWindows : Os.cleanWindows) ? this.tryUp(ss, Ds, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Ms.windows && this.baseCount > 0 && Ds >= this.probeUntilMs[Fs] && this.tryUp(ss, Ds, "probe"))
      }
      tryUp(ss, Qs, fs) {
        const Ts = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Ts,
          probe: "probe" === fs,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ss, Qs, fs)
      }
      probeBarMet(ss, Qs) {
        return 0 === this.probeShare || 0 === Qs || ss >= Math.min(Qs, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ss = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ss, Qs) => ss - Qs)),
          Qs = ss.length >> 1;
        return 0 === ss.length ? 0 : ss.length % 2 === 1 ? ss[Qs] : (ss[Qs - 1] + ss[Qs]) / 2
      }
      waitOver(ss) {
        return !(0 === this.step && null !== this.noGain && ss < this.noGain.untilMs) && ss >= this.downUntilMs[this.step]
      }
      keptAfterDip(ss) {
        return this.keptFps[ss] > 0
      }
      keepDown(ss, Qs, fs, Ts, ws) {
        this.watchAt(this.step), this.keptFps[this.step] = Ts;
        const Ds = this.lenientUpFps[ss];
        Ds > 0 && ws - this.lenientUpAtMs[ss] < Os.lenientFailMs && Qs * Os.recoverGain >= Ds && this.failTrial(ss, ws), this.downBackoffMs[ss] = 0, this.noGainFps[ss] = 0, this.record(ws, fs, "down_kept"), 0 === ss && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.QH(this.step)
      }
      noGainFrom(ss, Qs, fs) {
        var Ts, ws;
        let {
          from: Ds,
          fromFps: Ks,
          early: ls
        } = ss;
        const Fs = 0 === Ds ? null !== (Ts = null === (ws = this.noGain) || void 0 === ws ? void 0 : ws.backoffMs) && void 0 !== Ts ? Ts : 0 : this.downBackoffMs[Ds],
          vs = 0 === Fs ? rs : ls ? Fs : Math.min(2 * Fs, us),
          Us = Math.max(Ks, Qs);
        this.downBackoffMs[Ds] = vs, this.downUntilMs[Ds] = fs + vs, this.noGainFps[Ds] = Us, 0 === Ds && (this.noGain = {
          untilMs: fs + vs,
          backoffMs: vs,
          fps: Us
        }, this.hooks.noGain(this.noGain)), this.watchAt(Ds), this.setStep(Ds, Qs, fs, "no_gain")
      }
      spoilTrial(ss, Qs, fs) {
        ss.probe && (this.probeUntilMs[this.step] = fs + Os.failWaitsMs[0]), this.watchAt(ss.from), this.setStep(ss.from, Qs, fs, "spoiled")
      }
      failTrialOf(ss, Qs, fs) {
        if (!ss.probe) return void this.failUp(this.step, ss.from, Qs, fs);
        const Ts = Os.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = fs + Ts[Math.min(++this.probeFailures[this.step], Ts.length) - 1], this.watchAt(ss.from), this.setStep(ss.from, Qs, fs, "up_failed")
      }
      failUp(ss, Qs, fs, Ts) {
        this.failTrial(ss, Ts), this.watchAt(Qs), this.setStep(Qs, fs, Ts, "up_failed")
      }
      failTrial(ss, Qs) {
        this.climbing = !1, this.lenientUpFps[ss] = 0;
        const fs = Os.failWaitsMs;
        this.upUntilMs[ss] = Qs + fs[Math.min(++this.upFailures[ss], fs.length) - 1], this.hooks.upFailed(ss)
      }
      watchAt(ss) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ss === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ss, Qs, fs, Ts) {
        const ws = ss !== this.step;
        ws && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ss, this.record(fs, Qs, Ts), ws && (this.slowStartMs = -1, this.resized(fs), this.hooks.changed(ss))
      }
      record(ss, Qs, fs) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ss,
          step: this.step,
          fps: Math.round(10 * Qs) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: fs
        })
      }
    }
    var ps = fs(35644),
      xs = fs(4180),
      qs = fs(4580),
      ms = fs(35648);
    const is = "autoGraphics",
      Vs = "autoGraphicsProbe",
      Es = 6048e5,
      zs = "startScale";

    function Ys() {
      return (0, Fs.R)(ws.d.get("clientEscMenuOptions").pixelScale) * (0, Fs.N)()
    }

    function gs() {
      return (0, Fs.v)(Ys())
    }
    let bs = null;

    function Ws() {
      if (null === bs) {
        const ss = new URLSearchParams(window.location.search).get("stepProbe"),
          Qs = Number(null !== ss && void 0 !== ss ? ss : ""),
          {
            keepShare: fs,
            weakKeepShare: Ts
          } = vs.e.probe;
        bs = 1 === Qs ? (0, xs.d)() ? Ts : fs : Qs > .5 && Qs < 1 ? Qs : 0, null !== ss && 0 !== Qs && 0 === bs && console.warn(`?stepProbe=${ss} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return bs
    }

    function Xs() {
      return Ws() > 0 ? Vs : is
    }

    function Rs() {
      const ss = Us.k.getItem(Xs());
      return "object" !== typeof ss || null === ss || "string" !== typeof ss.gpu ? null : ss
    }

    function Ps(ss) {
      return {
        untilEpochMs: Date.now() + (ss.untilMs - performance.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }

    function os(ss) {
      return void 0 === ss || "number" !== typeof ss.fps ? null : {
        untilMs: performance.now() + (ss.untilEpochMs - Date.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }
    let Ss = null;

    function sQ() {
      if (null === Ss) {
        const ss = new URLSearchParams(window.location.search).get("msaa");
        Ss = ws.d.get("clientEscMenuOptions").antiAliasing && ("0" === ss || "1" !== ss && !(0, ls.g)("antiAliasing") && (0, xs.d)())
      }
      return Ss
    }

    function QQ(ss) {
      const Qs = "number" === typeof ss ? Date.now() - ss : -1;
      return Qs >= 0 && Qs < Es
    }
    let fQ = null;

    function TQ() {
      return fQ ??= (0, Ds.getDeviceDefaultPixelScale)(), wQ(fQ)
    }

    function wQ(ss) {
      const Qs = ws.d.get("clientEscMenuOptions");
      return Qs.pixelSmoothing && !(0, ls.g)("pixelScale") && Qs.pixelScale === ss
    }
    let DQ = null,
      KQ = 0;

    function lQ() {
      if (null === DQ || KQ !== Ys()) {
        var ss;
        KQ = Ys();
        const Qs = Number(null !== (ss = new URLSearchParams(window.location.search).get(zs)) && void 0 !== ss ? ss : ""),
          fs = gs();
        if (Qs > 0 && Qs <= 1) DQ = (0, Fs.F)(fs, fs[0] / Qs);
        else {
          const ss = Rs(),
            Qs = FQ(fs, Ys()),
            Ts = !(0, xs.j)() && QQ(null === ss || void 0 === ss ? void 0 : ss.heldAt) && (null === ss || void 0 === ss ? void 0 : ss.heldTarget) === Ys() ? null === ss || void 0 === ss ? void 0 : ss.heldN : void 0;
          DQ = "number" === typeof Ts ? Math.min(Qs, (0, Fs.F)(fs, Ts)) : Qs
        }
      }
      return DQ
    }

    function FQ(ss, Qs) {
      return (0, Fs.F)(ss, (0, Fs.J)(Qs))
    }

    function vQ(ss, Qs, fs) {
      const Ts = ss.length - 1;
      return !(0, Ds.isMobile)() || Ws() > 0 && (0, xs.d)() ? Ts : Math.min(Ts, Math.max(fs, FQ(ss, Qs) + vs.e.pixels.mobileRungsBelowStart))
    }

    function UQ(ss, Qs) {
      var fs;
      const Ts = Qs.indexOf(null !== (fs = ss.failedUpN) && void 0 !== fs ? fs : -1);
      return Ts >= 0 && QQ(ss.failedUpAt) ? {
        step: Ts,
        untilMs: performance.now() + vs.e.stepUp.failWaitsMs[0]
      } : null
    }
    let HQ = null,
      aQ = !1,
      BQ = "";
    const OQ = new Set;

    function AQ() {
      for (const ss of OQ) ss()
    }

    function MQ() {
      return aQ ? null : (hQ(), null === HQ ? (null !== fQ || null !== (0, Ds.peekGpuVendor)() ? TQ() : wQ(1)) ? lQ() : null : TQ() ? HQ.currentStep() : null)
    }

    function yQ() {
      const ss = MQ();
      if (null === ss) return null;
      const Qs = gs(),
        fs = Qs[Math.min(ss, Qs.length - 1)];
      return fs === eQ() ? null : fs
    }

    function eQ() {
      return (0, Fs.A)(ws.d.get("clientEscMenuOptions").pixelScale, (0, Fs.N)())
    }

    function nQ() {
      return null !== HQ && null !== yQ()
    }

    function NQ() {
      if (null === HQ) return !1;
      const ss = yQ();
      return null !== ss && ss > eQ()
    }

    function cQ() {
      AQ()
    }

    function GQ(ss) {
      return OQ.add(ss), () => {
        OQ.delete(ss)
      }
    }

    function jQ(ss, Qs, fs) {
      var ws;
      if (null !== HQ || aQ || (0, xs.j)()) return;
      const Ds = (0, ps.b)(ss, Qs, fs);
      null !== Ds && ((0, xs.l)(Ds.vendor), "" !== Ds.renderer && (0, Ts.o)(Ds.vendor, Ds.renderer)), BQ = `${ss}:${(null===Ds||void 0===Ds?void 0:Ds.renderer)||(null===Ds||void 0===Ds?void 0:Ds.vendor)||""}`, (null === (ws = Rs()) || void 0 === ws ? void 0 : ws.gpu) !== BQ && (Us.k.setItem(Xs(), {
        gpu: BQ
      }), DQ = null), kQ(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ss;
          null === (ss = HQ) || void 0 === ss || ss.hidden()
        } catch (Qs) {
          IQ(), console.error("The quality steps stopped", Qs)
        }
      }))
    }
    let CQ = 0;

    function kQ() {
      var ss;
      const Qs = null !== (ss = Rs()) && void 0 !== ss ? ss : {
          gpu: BQ
        },
        fs = gs();
      CQ = Ys();
      const Ts = lQ();
      HQ = new Is({
          changed: AQ,
          QH: () => {
            ZQ({
              heldN: void 0
            })
          },
          Vl: ss => {
            var Qs;
            const fs = gs()[ss],
              Ts = {
                heldN: fs,
                heldAt: Date.now(),
                heldTarget: Ys()
              };
            (null === (Qs = Rs()) || void 0 === Qs ? void 0 : Qs.failedUpN) === fs && (Ts.failedUpN = void 0), ZQ(Ts)
          },
          upFailed: ss => {
            ZQ({
              failedUpN: gs()[ss],
              failedUpAt: Date.now()
            })
          },
          noGain: ss => {
            ZQ({
              noGain: null === ss ? void 0 : Ps(ss)
            })
          }
        }, {
          lowest: vQ(fs, CQ, Ts),
          startStep: Ts,
          noGain: os(Qs.noGain),
          upWait: UQ(Qs, fs),
          probeShare: Ws()
        }),
        function(ss) {
          const Qs = {
            get step() {
              return ss.currentStep()
            },
            get n() {
              var ss;
              return null !== (ss = yQ()) && void 0 !== ss ? ss : eQ()
            },
            get scale() {
              var ss;
              return gs()[0] / (null !== (ss = yQ()) && void 0 !== ss ? ss : eQ())
            },
            get msaaOff() {
              return sQ()
            },
            get probeShare() {
              return Ws()
            },
            log: ss.log,
            windows: ss.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Qs,
            configurable: !0
          })
        }(HQ), AQ()
    }

    function hQ() {
      null !== HQ && Ys() !== CQ && (DQ = null, kQ())
    }

    function ZQ(ss) {
      Us.k.setItem(Xs(), {
        ...Rs(),
        ...ss,
        gpu: BQ
      })
    }
    let LQ = 0,
      dQ = 0,
      tQ = 0,
      JQ = !1;

    function rQ() {
      LQ++
    }

    function uQ(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      hQ(), null !== HQ && (ss - tQ >= 1e3 && (JQ = LQ - dQ > vs.e.sceneChange.meshesPerSecond, dQ = LQ, tQ = ss), ms.e.isHeld() || qs.d.isHeld() ? HQ.paused(ss) : HQ.frame(ss, Qs, fs && !document.hidden && TQ(), JQ || Ts > 0 || (0, Ks.j)()))
    }

    function IQ() {
      if (!aQ) {
        aQ = !0, null !== HQ && (HQ = null, ZQ({
          noGain: void 0
        }));
        try {
          AQ()
        } catch (ss) {
          console.error("The quality steps' resize to the player's n failed", ss)
        }
      }
    }

    function pQ() {
      var ss;
      null === (ss = HQ) || void 0 === ss || ss.resized(performance.now())
    }
  },
  35644: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = fs(101),
      ws = fs(125);

    function Ds(ss, Qs, fs) {
      if ("webgpu" === ss) return fs ? ((0, Ts.seedGpuVendor)(fs), {
        vendor: fs,
        renderer: ""
      }) : null;
      try {
        const fs = function(ss, Qs) {
          if ("transferControlToOffscreen" in Qs) return "webgl" === ss ? Qs.getContext("webgl2") : Qs.getContext("webgl");
          return Qs.getContext("webgl2")
        }(ss, Qs);
        "webgl" === ss && fs && (0, ws.A)(fs);
        const Ds = null === fs || void 0 === fs ? void 0 : fs.getExtension("WEBGL_debug_renderer_info");
        if (fs && Ds) {
          const ss = String(fs.getParameter(Ds.UNMASKED_VENDOR_WEBGL)),
            Qs = String(fs.getParameter(Ds.UNMASKED_RENDERER_WEBGL));
          return (0, Ts.seedGpuVendor)(ss), (0, ws.E)(ss, Qs), {
            vendor: ss,
            renderer: Qs
          }
        }
        fs && (0, ws.E)(String(fs.getParameter(fs.VENDOR)), String(fs.getParameter(fs.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);