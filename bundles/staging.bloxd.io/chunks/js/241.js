export const id = 241;
export const ids = [241];
export const modules = {
  36339: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => qM,
      c: () => QM,
      e: () => LM,
      f: () => xM,
      g: () => lM,
      h: () => tM,
      j: () => ZM,
      l: () => UM,
      n: () => EM,
      q: () => TM,
      s: () => WM
    });
    var Ps = qs(951),
      as = qs(25),
      Ys = qs(90),
      bs = qs(1985),
      gs = qs(5768),
      vs = qs(4592),
      Fs = qs(4596),
      zs = qs(4686),
      Xs = qs(36);
    const {
      windows: ds,
      target: os,
      stepDown: Bs,
      stepUp: Os,
      noGain: is,
      probe: Ds
    } = Fs.e, ts = 1e3 / 60 * 1.08, Gs = 1e3 / 55, Zs = 1e3 / 45, Us = 1e3 / 30 * .92, Qs = 1e3 / 30 * 1.08;
    class Ws {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ss, Ms) {
        const qs = ss - this.lastMs;
        this.lastMs = ss;
        const Ps = function(ss) {
          if (ss <= 0 || ss > 100) return -1;
          if (ss <= ts) return 0;
          if (ss >= Gs && ss <= Zs) return 1;
          return ss >= Us && ss <= Qs ? 2 : -1
        }(qs);
        0 === Ps && 2 === this.runBand && Ms && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Ps !== this.runBand && (this.runBand = Ps, this.runLength = 0), Ps < 0 || ++this.runLength < 3 || (0 === Ps ? this.votes60++ : 1 === Ps ? (this.votesMid++, this.sumMidMs += qs) : (this.votes30++, Ms && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Es(ss, Ms, qs) {
      const {
        fast: Ps,
        masked: as,
        longFrame: Ys,
        paced: bs
      } = ss;
      return !Ys && (Ps && !bs || Ms) ? as && !qs ? "hold" : "rise" : as ? ss.dropping ? "break" : "hold" : (Ys ? Ps || Ms : Ps && !qs) ? "hold" : "break"
    }
    const cs = ds.windowMs,
      Ss = ds.settleMs,
      ps = ds.graceMs,
      Hs = ds.minIntervals,
      Ks = 1e3 * Hs / cs,
      ns = Math.floor(1e4 / cs),
      Is = is.backoffMs,
      ks = is.maxMs;
    class xs {
      constructor(ss, Ms) {
        let {
          lowest: qs,
          startStep: Ps = 0,
          noGain: as = null,
          upWait: Ys = null,
          probeShare: bs = 0
        } = Ms;
        this.hooks = ss, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Ds.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Ws, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = os.maxFps, this.lowest = qs, this.probeShare = bs, this.step = Math.min(Ps, qs), this.noGain = as, this.climbing = this.step > 0;
        const gs = qs + 1;
        this.downUntilMs = new Array(gs).fill(0), this.downBackoffMs = new Array(gs).fill(0), this.noGainFps = new Array(gs).fill(0), this.noGainFps[0] = null === as ? 0 : as.fps, this.keptFps = new Array(gs).fill(0), this.lenientUpFps = new Array(gs).fill(0), this.lenientUpAtMs = new Array(gs).fill(0), this.upFailures = new Array(gs).fill(0), this.upUntilMs = new Array(gs).fill(0), this.probeFailures = new Array(gs).fill(0), this.probeUntilMs = new Array(gs).fill(0), null !== Ys && Ys.step >= 0 && Ys.step < gs && (this.upUntilMs[Ys.step] = Ys.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ss, qs && !Ps), !qs) return void this.leave(ss);
        const as = ss - this.lastFrameMs,
          Ys = this.resizeStall(ss);
        if (as > 2e3 && !Ys && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ss, this.quietUntilMs = Math.max(this.quietUntilMs, ss + ps), this.graceUntilMs = ss + ps, this.windowStartMs = -1, void(this.slowStartMs = -1);
        as > 500 && (this.hitch(ss), Ys && (this.slowStartMs = -1)), this.lastFrameMs = ss, ss >= this.quietUntilMs && this.countWindow(ss, Ms, Ps) || Ms && ss >= this.graceUntilMs && this.countSlow(ss, Ps)
      }
      countWindow(ss, Ms, qs) {
        if (this.windowStartMs < 0) return !!Ms && (this.windowStartMs = ss, this.lastDrawnMs = ss, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = qs, !1);
        if (this.windowMasked ||= qs, !Ms) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ss - this.lastDrawnMs), this.lastDrawnMs = ss;
        const Ps = ss - this.windowStartMs;
        if (Ps < cs) return !1;
        const as = this.windowIntervals,
          Ys = 1e3 * as / Ps,
          bs = this.windowHeld,
          gs = this.windowMaxIntervalMs,
          vs = this.windowMasked;
        if (this.windowStartMs = -1, as < Hs) return !1;
        this.slowStartMs = -1;
        const Fs = this.targetFps();
        return this.decide(Ys, 1, {
          fast: Ys >= Fs * os.cleanShare,
          dropping: Ys < Fs * os.dropShare,
          masked: vs,
          longFrame: gs > os.cleanMaxIntervalMs,
          paced: bs > os.maxHeldFrames && Ys < .999 * Fs
        }, ss), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(os.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ss, Ms) {
        if (this.slowStartMs < 0) return this.slowStartMs = ss, this.slowIntervals = 0, void(this.slowMasked = Ms);
        this.slowMasked ||= Ms, this.slowIntervals++;
        const qs = ss - this.slowStartMs;
        if (qs < 1e4) return;
        const Ps = 1e3 * this.slowIntervals / qs,
          as = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ss, Ms), Ps < Ks && (this.windowStartMs = -1, this.decide(Ps, ns, {
          fast: !1,
          dropping: !0,
          masked: as,
          longFrame: !1,
          paced: !1
        }, ss))
      }
      resizeStall(ss) {
        return this.lastFrameMs - this.resizedMs <= Ss && ss - this.lastFrameMs <= 15e3
      }
      paused(ss) {
        this.refresh.frame(ss, !1), ss - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ss + ps), this.graceUntilMs = ss + ps), this.lastFrameMs = ss, this.slowStartMs = -1, this.hitch(ss)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ss + Ss)
      }
      left(ss) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Ms = this.phase;
        "watch" !== Ms.kind && (this.phase = {
          kind: "watch"
        }, "down" === Ms.kind && (this.downUntilMs[Ms.from] = ss + Is, this.noGainFps[Ms.from] = 0, 0 === Ms.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ss + Is)
        })), this.setStep(Ms.from, 0, ss, "left"), "up" === Ms.kind && (this.climbed = Ms.fromClimbed))
      }
      decide(ss, Ms, qs, Ps) {
        const {
          dropping: as,
          masked: Ys
        } = qs;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Ps,
          step: this.step,
          fps: Math.round(10 * ss) / 10,
          windows: Ms,
          masked: Ys,
          dropping: as
        });
        const bs = this.phase;
        switch (bs.kind) {
          case "watch": {
            Ys || 1 !== Ms || (this.baseFps[this.baseNext] = ss, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const bs = !as && this.keptAfterDip(this.step) && ss >= this.keptFps[this.step] * Os.recoverGain;
            return void this.watch(ss, Ms, Es(qs, bs, !1), as, Ys, Ps)
          }
          case "down": {
            if (bs.judged += Ms, bs.fpsSum += ss * Ms, bs.minFps = Math.min(bs.minFps, ss), Ys || (bs.clean += Ms, bs.cleanFpsSum += ss * Ms, bs.cleanMinFps = Math.min(bs.cleanMinFps, ss)), bs.judged < Bs.judgeWindows) return;
            const qs = bs.clean > 0 ? bs.cleanFpsSum / bs.clean : bs.fpsSum / bs.judged;
            if (qs >= bs.fromFps * Bs.keepGain) {
              const ss = bs.clean > 0 ? bs.cleanMinFps : bs.minFps;
              this.keepDown(bs.from, bs.fromFps, qs, Math.min(ss, bs.fromFps * Bs.keepGain), Ps)
            } else this.noGainFrom(bs, qs, Ps);
            return
          }
          case "up": {
            const Ms = this.keptAfterDip(bs.from),
              gs = Es(qs, Ms && !as, !0);
            if ("hold" === gs && (bs.maskedHolds += Ys ? 1 : 0, ++bs.holds <= Os.trialHoldWindows)) return;
            if ("rise" !== gs) return Ys || "hold" === gs && bs.maskedHolds > 0 ? this.spoilTrial(bs, ss, Ps) : this.failTrialOf(bs, ss, Ps), void(this.climbed = bs.fromClimbed);
            if (bs.fpsSum += ss, Ys || (bs.cleanJudged++, bs.cleanFpsSum += ss), ++bs.judged >= Os.trialWindows) {
              const qs = bs.cleanJudged > 0,
                as = qs ? bs.cleanFpsSum / bs.cleanJudged : bs.fpsSum / bs.judged;
              if (Ms && !this.probeBarMet(as, bs.baseFps)) return qs ? this.failTrialOf(bs, ss, Ps) : this.spoilTrial(bs, ss, Ps), void(this.climbed = bs.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: bs.from,
                heldWindows: 0,
                below: bs.fromClimbed
              }, this.lenientUpFps[this.step] = Ms ? bs.fpsSum / bs.judged : 0, this.lenientUpAtMs[this.step] = Ps, this.record(Ps, ss, "up_kept")
            }
            return
          }
        }
      }
      watch(ss, Ms, qs, Ps, as, Ys) {
        const bs = this.climbed;
        null !== bs && !Ps && !as && ++bs.heldWindows >= Os.heldWindows && (this.climbed = null, this.record(Ys, ss, "fb"), this.hooks.fb(this.step)), Ps ? (this.dropRun += Ms, this.dropRunFpsSum += ss * Ms, this.dropRunMasked ||= as, as || (this.dropRunClean += Ms, this.dropRunCleanFpsSum += ss * Ms)) : this.resetDropRun(), "hold" !== qs && (this.cleanRun = "rise" === qs ? this.cleanRun + 1 : 0), Ps ? this.probeQuiet = 0 : as || this.probeQuiet++;
        const gs = null !== this.climbed ? Os : Bs;
        if (this.dropRun >= (this.dropRunMasked ? gs.maskedWindows : gs.dropWindows)) {
          const Ms = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            qs = this.dropRunClean >= Bs.dropWindows && Ms < this.noGainFps[this.step] * is.heavierShare;
          this.resetDropRun();
          const Ps = this.climbed;
          return void(null !== Ps ? (this.failUp(this.step, Ps.from, ss, Ys), this.climbed = Ps.below) : this.step < this.lowest && (qs || this.waitOver(Ys)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Ms,
            early: !this.waitOver(Ys),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Ms, Ys, "down")))
        }
        const vs = this.step - 1;
        vs < 0 || Ys < this.upUntilMs[vs] || (this.cleanRun >= (this.climbing ? Os.climbWindows : Os.cleanWindows) ? this.tryUp(ss, Ys, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Ds.windows && this.baseCount > 0 && Ys >= this.probeUntilMs[vs] && this.tryUp(ss, Ys, "probe"))
      }
      tryUp(ss, Ms, qs) {
        const Ps = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Ps,
          probe: "probe" === qs,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ss, Ms, qs)
      }
      probeBarMet(ss, Ms) {
        return 0 === this.probeShare || 0 === Ms || ss >= Math.min(Ms, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ss = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ss, Ms) => ss - Ms)),
          Ms = ss.length >> 1;
        return 0 === ss.length ? 0 : ss.length % 2 === 1 ? ss[Ms] : (ss[Ms - 1] + ss[Ms]) / 2
      }
      waitOver(ss) {
        return !(0 === this.step && null !== this.noGain && ss < this.noGain.untilMs) && ss >= this.downUntilMs[this.step]
      }
      keptAfterDip(ss) {
        return this.keptFps[ss] > 0
      }
      keepDown(ss, Ms, qs, Ps, as) {
        this.watchAt(this.step), this.keptFps[this.step] = Ps;
        const Ys = this.lenientUpFps[ss];
        Ys > 0 && as - this.lenientUpAtMs[ss] < Os.lenientFailMs && Ms * Os.recoverGain >= Ys && this.failTrial(ss, as), this.downBackoffMs[ss] = 0, this.noGainFps[ss] = 0, this.record(as, qs, "down_kept"), 0 === ss && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.uz(this.step)
      }
      noGainFrom(ss, Ms, qs) {
        var Ps, as;
        let {
          from: Ys,
          fromFps: bs,
          early: gs
        } = ss;
        const vs = 0 === Ys ? null !== (Ps = null === (as = this.noGain) || void 0 === as ? void 0 : as.backoffMs) && void 0 !== Ps ? Ps : 0 : this.downBackoffMs[Ys],
          Fs = 0 === vs ? Is : gs ? vs : Math.min(2 * vs, ks),
          zs = Math.max(bs, Ms);
        this.downBackoffMs[Ys] = Fs, this.downUntilMs[Ys] = qs + Fs, this.noGainFps[Ys] = zs, 0 === Ys && (this.noGain = {
          untilMs: qs + Fs,
          backoffMs: Fs,
          fps: zs
        }, this.hooks.noGain(this.noGain)), this.watchAt(Ys), this.setStep(Ys, Ms, qs, "no_gain")
      }
      spoilTrial(ss, Ms, qs) {
        ss.probe && (this.probeUntilMs[this.step] = qs + Os.failWaitsMs[0]), this.watchAt(ss.from), this.setStep(ss.from, Ms, qs, "spoiled")
      }
      failTrialOf(ss, Ms, qs) {
        if (!ss.probe) return void this.failUp(this.step, ss.from, Ms, qs);
        const Ps = Os.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = qs + Ps[Math.min(++this.probeFailures[this.step], Ps.length) - 1], this.watchAt(ss.from), this.setStep(ss.from, Ms, qs, "up_failed")
      }
      failUp(ss, Ms, qs, Ps) {
        this.failTrial(ss, Ps), this.watchAt(Ms), this.setStep(Ms, qs, Ps, "up_failed")
      }
      failTrial(ss, Ms) {
        this.climbing = !1, this.lenientUpFps[ss] = 0;
        const qs = Os.failWaitsMs;
        this.upUntilMs[ss] = Ms + qs[Math.min(++this.upFailures[ss], qs.length) - 1], this.hooks.upFailed(ss)
      }
      watchAt(ss) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ss === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ss, Ms, qs, Ps) {
        const as = ss !== this.step;
        as && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ss, this.record(qs, Ms, Ps), as && (this.slowStartMs = -1, this.resized(qs), this.hooks.changed(ss))
      }
      record(ss, Ms, qs) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ss,
          step: this.step,
          fps: Math.round(10 * Ms) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: qs
        })
      }
    }
    var Ls = qs(36344),
      Ts = qs(4312),
      ls = qs(4972),
      As = qs(36346);
    const fs = "autoGraphics",
      Rs = "autoGraphicsProbe",
      ys = 6048e5,
      Cs = "startScale";

    function es() {
      return (0, vs.O)(as.d.get("clientEscMenuOptions").pixelScale) * (0, vs.K)()
    }

    function hs() {
      return (0, vs.w)(es())
    }
    let Ns = null;

    function us() {
      if (null === Ns) {
        const ss = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Ms,
            weakKeepShare: qs
          } = Fs.e.probe;
        if (null === ss) Ns = {
          share: (0, zs.f)() ? qs : 0,
          byUrl: !1
        };
        else {
          const Ps = Number(ss),
            as = 1 === Ps ? (0, Ts.c)() ? qs : Ms : Ps > .5 && Ps < 1 ? Ps : 0;
          0 !== Ps && 0 === as && console.warn(`?stepProbe=${ss} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ns = {
            share: as,
            byUrl: as > 0
          }
        }
      }
      return Ns
    }

    function Vs() {
      return us().share
    }

    function ws() {
      return us().byUrl ? Rs : fs
    }

    function rs() {
      const ss = Xs.h.getItem(ws());
      return "object" !== typeof ss || null === ss || "string" !== typeof ss.gpu ? null : ss
    }

    function ms(ss) {
      return {
        untilEpochMs: Date.now() + (ss.untilMs - performance.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }

    function sM(ss) {
      return void 0 === ss || "number" !== typeof ss.fps ? null : {
        untilMs: performance.now() + (ss.untilEpochMs - Date.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }
    let MM = null;

    function qM() {
      if (null === MM) {
        const ss = new URLSearchParams(window.location.search).get("msaa");
        MM = as.d.get("clientEscMenuOptions").antiAliasing && ("0" === ss || "1" !== ss && !(0, gs.i)("antiAliasing") && (0, Ts.c)())
      }
      return MM
    }

    function PM(ss) {
      const Ms = "number" === typeof ss ? Date.now() - ss : -1;
      return Ms >= 0 && Ms < ys
    }
    let aM = null;

    function YM() {
      return aM ??= (0, Ys.getDeviceDefaultPixelScale)(), bM(aM)
    }

    function bM(ss) {
      const Ms = as.d.get("clientEscMenuOptions");
      return Ms.pixelSmoothing && !(0, gs.i)("pixelScale") && Ms.pixelScale === ss
    }
    let gM = null,
      vM = 0;

    function FM() {
      if (null === gM || vM !== es()) {
        var ss;
        vM = es();
        const Ms = Number(null !== (ss = new URLSearchParams(window.location.search).get(Cs)) && void 0 !== ss ? ss : ""),
          qs = hs();
        if (Ms > 0 && Ms <= 1) gM = (0, vs.H)(qs, qs[0] / Ms);
        else {
          const ss = rs(),
            Ms = zM(qs, es()),
            Ps = !(0, Ts.g)() && PM(null === ss || void 0 === ss ? void 0 : ss.heldAt) && (null === ss || void 0 === ss ? void 0 : ss.heldTarget) === es() ? null === ss || void 0 === ss ? void 0 : ss.heldN : void 0;
          gM = "number" === typeof Ps ? Math.min(Ms, (0, vs.H)(qs, Ps)) : Ms
        }
      }
      return gM
    }

    function zM(ss, Ms) {
      return (0, vs.H)(ss, (0, vs.J)(Ms))
    }

    function XM(ss, Ms, qs) {
      const Ps = ss.length - 1;
      return !(0, Ys.isMobile)() || Vs() > 0 && ((0, Ts.c)() || (0, zs.f)()) ? Ps : Math.min(Ps, Math.max(qs, zM(ss, Ms) + Fs.e.pixels.mobileRungsBelowStart))
    }

    function dM(ss, Ms) {
      var qs;
      const Ps = Ms.indexOf(null !== (qs = ss.failedUpN) && void 0 !== qs ? qs : -1);
      return Ps >= 0 && PM(ss.failedUpAt) ? {
        step: Ps,
        untilMs: performance.now() + Fs.e.stepUp.failWaitsMs[0]
      } : null
    }
    let oM = null,
      BM = !1,
      OM = "";
    const JM = new Set;

    function iM() {
      for (const ss of JM) ss()
    }

    function DM() {
      return BM ? null : (pM(), null === oM ? (null !== aM || null !== (0, Ys.peekGpuVendor)() ? YM() : bM(1)) ? FM() : null : YM() ? oM.currentStep() : null)
    }

    function tM() {
      const ss = DM();
      if (null === ss) return null;
      const Ms = hs(),
        qs = Ms[Math.min(ss, Ms.length - 1)];
      return qs === GM() ? null : qs
    }

    function GM() {
      return (0, vs.D)(as.d.get("clientEscMenuOptions").pixelScale, (0, vs.K)())
    }

    function ZM() {
      return null !== oM && null !== tM()
    }

    function UM() {
      if (null === oM) return !1;
      const ss = tM();
      return null !== ss && ss > GM()
    }

    function QM() {
      iM()
    }

    function WM(ss) {
      return JM.add(ss), () => {
        JM.delete(ss)
      }
    }

    function EM(ss, Ms, qs) {
      var as;
      if (null !== oM || BM || (0, Ts.g)()) return;
      const Ys = (0, Ls.e)(ss, Ms, qs);
      null !== Ys && ((0, Ts.h)(Ys.vendor), "" !== Ys.renderer && (0, Ps.r)(Ys.vendor, Ys.renderer)), OM = `${ss}:${(null===Ys||void 0===Ys?void 0:Ys.renderer)||(null===Ys||void 0===Ys?void 0:Ys.vendor)||""}`, (null === (as = rs()) || void 0 === as ? void 0 : as.gpu) !== OM && (Xs.h.setItem(ws(), {
        gpu: OM
      }), gM = null), SM(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ss;
          null === (ss = oM) || void 0 === ss || ss.hidden()
        } catch (Ms) {
          TM(), console.error("The quality steps stopped", Ms)
        }
      }))
    }
    let cM = 0;

    function SM() {
      var ss;
      const Ms = null !== (ss = rs()) && void 0 !== ss ? ss : {
          gpu: OM
        },
        qs = hs();
      cM = es();
      const Ps = FM();
      oM = new xs({
          changed: iM,
          uz: () => {
            HM({
              heldN: void 0
            })
          },
          fb: ss => {
            var Ms;
            const qs = hs()[ss],
              Ps = {
                heldN: qs,
                heldAt: Date.now(),
                heldTarget: es()
              };
            (null === (Ms = rs()) || void 0 === Ms ? void 0 : Ms.failedUpN) === qs && (Ps.failedUpN = void 0), HM(Ps)
          },
          upFailed: ss => {
            HM({
              failedUpN: hs()[ss],
              failedUpAt: Date.now()
            })
          },
          noGain: ss => {
            HM({
              noGain: null === ss ? void 0 : ms(ss)
            })
          }
        }, {
          lowest: XM(qs, cM, Ps),
          startStep: Ps,
          noGain: sM(Ms.noGain),
          upWait: dM(Ms, qs),
          probeShare: Vs()
        }),
        function(ss) {
          const Ms = {
            get step() {
              return ss.currentStep()
            },
            get n() {
              var ss;
              return null !== (ss = tM()) && void 0 !== ss ? ss : GM()
            },
            get scale() {
              var ss;
              return hs()[0] / (null !== (ss = tM()) && void 0 !== ss ? ss : GM())
            },
            get msaaOff() {
              return qM()
            },
            get probeShare() {
              return Vs()
            },
            log: ss.log,
            windows: ss.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Ms,
            configurable: !0
          })
        }(oM), iM()
    }

    function pM() {
      null !== oM && es() !== cM && (gM = null, SM())
    }

    function HM(ss) {
      Xs.h.setItem(ws(), {
        ...rs(),
        ...ss,
        gpu: OM
      })
    }
    let KM = 0,
      nM = 0,
      IM = 0,
      kM = !1;

    function xM() {
      KM++
    }

    function LM(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      pM(), null !== oM && (ss - IM >= 1e3 && (kM = KM - nM > Fs.e.sceneChange.meshesPerSecond, nM = KM, IM = ss), As.d.isHeld() || ls.c.isHeld() ? oM.paused(ss) : oM.frame(ss, Ms, qs && !document.hidden && YM(), kM || Ps > 0 || (0, bs.p)()))
    }

    function TM() {
      if (!BM) {
        BM = !0, null !== oM && (oM = null, HM({
          noGain: void 0
        }));
        try {
          iM()
        } catch (ss) {
          console.error("The quality steps' resize to the player's n failed", ss)
        }
      }
    }

    function lM() {
      var ss;
      null === (ss = oM) || void 0 === ss || ss.resized(performance.now())
    }
  },
  36344: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(90),
      as = qs(821);

    function Ys(ss, Ms, qs) {
      if ("webgpu" === ss) return qs ? ((0, Ps.seedGpuVendor)(qs), {
        vendor: qs,
        renderer: ""
      }) : null;
      try {
        const qs = function(ss, Ms) {
          if ("transferControlToOffscreen" in Ms) return "webgl" === ss ? Ms.getContext("webgl2") : Ms.getContext("webgl");
          return Ms.getContext("webgl2")
        }(ss, Ms);
        "webgl" === ss && qs && (0, as.C)(qs);
        const Ys = null === qs || void 0 === qs ? void 0 : qs.getExtension("WEBGL_debug_renderer_info");
        if (qs && Ys) {
          const ss = String(qs.getParameter(Ys.UNMASKED_VENDOR_WEBGL)),
            Ms = String(qs.getParameter(Ys.UNMASKED_RENDERER_WEBGL));
          return (0, Ps.seedGpuVendor)(ss), (0, as.J)(ss, Ms), {
            vendor: ss,
            renderer: Ms
          }
        }
        qs && (0, as.J)(String(qs.getParameter(qs.VENDOR)), String(qs.getParameter(qs.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);