export const id = 241;
export const ids = [241];
export const modules = {
  36414: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => tC,
      e: () => nC,
      g: () => LC,
      j: () => RC,
      k: () => UC,
      l: () => XC,
      p: () => SC,
      r: () => uC,
      u: () => lC,
      x: () => gC,
      y: () => vC
    });
    var ks = ts(870),
      os = ts(12),
      Es = ts(91),
      Ps = ts(1974),
      Os = ts(5863),
      zs = ts(4671),
      hs = ts(4679),
      ps = ts(4772),
      xs = ts(21);
    const {
      windows: Ds,
      target: qs,
      stepDown: fs,
      stepUp: Hs,
      noGain: Ts,
      probe: Ms
    } = hs.d, ws = 1e3 / 60 * 1.08, Xs = 1e3 / 55, As = 1e3 / 45, Ss = 1e3 / 30 * .92, us = 1e3 / 30 * 1.08;
    class ns {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ss, Cs) {
        const ts = ss - this.lastMs;
        this.lastMs = ss;
        const ks = function(ss) {
          if (ss <= 0 || ss > 100) return -1;
          if (ss <= ws) return 0;
          if (ss >= Xs && ss <= As) return 1;
          return ss >= Ss && ss <= us ? 2 : -1
        }(ts);
        0 === ks && 2 === this.runBand && Cs && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), ks !== this.runBand && (this.runBand = ks, this.runLength = 0), ks < 0 || ++this.runLength < 3 || (0 === ks ? this.votes60++ : 1 === ks ? (this.votesMid++, this.sumMidMs += ts) : (this.votes30++, Cs && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function vs(ss, Cs, ts) {
      const {
        fast: ks,
        masked: os,
        longFrame: Es,
        paced: Ps
      } = ss;
      return !Es && (ks && !Ps || Cs) ? os && !ts ? "hold" : "rise" : os ? ss.dropping ? "break" : "hold" : (Es ? ks || Cs : ks && !ts) ? "hold" : "break"
    }
    const ls = Ds.windowMs,
      Vs = Ds.settleMs,
      Gs = Ds.graceMs,
      as = Ds.minIntervals,
      Fs = 1e3 * as / ls,
      Bs = Math.floor(1e4 / ls),
      bs = Ts.backoffMs,
      cs = Ts.maxMs;
    class Ks {
      constructor(ss, Cs) {
        let {
          lowest: ts,
          startStep: ks = 0,
          noGain: os = null,
          upWait: Es = null,
          probeShare: Ps = 0
        } = Cs;
        this.hooks = ss, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Ms.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new ns, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = qs.maxFps, this.lowest = ts, this.probeShare = Ps, this.step = Math.min(ks, ts), this.noGain = os, this.climbing = this.step > 0;
        const Os = ts + 1;
        this.downUntilMs = new Array(Os).fill(0), this.downBackoffMs = new Array(Os).fill(0), this.noGainFps = new Array(Os).fill(0), this.noGainFps[0] = null === os ? 0 : os.fps, this.keptFps = new Array(Os).fill(0), this.lenientUpFps = new Array(Os).fill(0), this.lenientUpAtMs = new Array(Os).fill(0), this.upFailures = new Array(Os).fill(0), this.upUntilMs = new Array(Os).fill(0), this.probeFailures = new Array(Os).fill(0), this.probeUntilMs = new Array(Os).fill(0), null !== Es && Es.step >= 0 && Es.step < Os && (this.upUntilMs[Es.step] = Es.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ss, ts && !ks), !ts) return void this.leave(ss);
        const os = ss - this.lastFrameMs,
          Es = this.resizeStall(ss);
        if (os > 2e3 && !Es && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ss, this.quietUntilMs = Math.max(this.quietUntilMs, ss + Gs), this.graceUntilMs = ss + Gs, this.windowStartMs = -1, void(this.slowStartMs = -1);
        os > 500 && (this.hitch(ss), Es && (this.slowStartMs = -1)), this.lastFrameMs = ss, ss >= this.quietUntilMs && this.countWindow(ss, Cs, ks) || Cs && ss >= this.graceUntilMs && this.countSlow(ss, ks)
      }
      countWindow(ss, Cs, ts) {
        if (this.windowStartMs < 0) return !!Cs && (this.windowStartMs = ss, this.lastDrawnMs = ss, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = ts, !1);
        if (this.windowMasked ||= ts, !Cs) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ss - this.lastDrawnMs), this.lastDrawnMs = ss;
        const ks = ss - this.windowStartMs;
        if (ks < ls) return !1;
        const os = this.windowIntervals,
          Es = 1e3 * os / ks,
          Ps = this.windowHeld,
          Os = this.windowMaxIntervalMs,
          zs = this.windowMasked;
        if (this.windowStartMs = -1, os < as) return !1;
        this.slowStartMs = -1;
        const hs = this.targetFps();
        return this.decide(Es, 1, {
          fast: Es >= hs * qs.cleanShare,
          dropping: Es < hs * qs.dropShare,
          masked: zs,
          longFrame: Os > qs.cleanMaxIntervalMs,
          paced: Ps > qs.maxHeldFrames && Es < .999 * hs
        }, ss), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(qs.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ss, Cs) {
        if (this.slowStartMs < 0) return this.slowStartMs = ss, this.slowIntervals = 0, void(this.slowMasked = Cs);
        this.slowMasked ||= Cs, this.slowIntervals++;
        const ts = ss - this.slowStartMs;
        if (ts < 1e4) return;
        const ks = 1e3 * this.slowIntervals / ts,
          os = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ss, Cs), ks < Fs && (this.windowStartMs = -1, this.decide(ks, Bs, {
          fast: !1,
          dropping: !0,
          masked: os,
          longFrame: !1,
          paced: !1
        }, ss))
      }
      resizeStall(ss) {
        return this.lastFrameMs - this.resizedMs <= Vs && ss - this.lastFrameMs <= 15e3
      }
      paused(ss) {
        this.refresh.frame(ss, !1), ss - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ss + Gs), this.graceUntilMs = ss + Gs), this.lastFrameMs = ss, this.slowStartMs = -1, this.hitch(ss)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ss + Vs)
      }
      left(ss) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Cs = this.phase;
        "watch" !== Cs.kind && (this.phase = {
          kind: "watch"
        }, "down" === Cs.kind && (this.downUntilMs[Cs.from] = ss + bs, this.noGainFps[Cs.from] = 0, 0 === Cs.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ss + bs)
        })), this.setStep(Cs.from, 0, ss, "left"), "up" === Cs.kind && (this.climbed = Cs.fromClimbed))
      }
      decide(ss, Cs, ts, ks) {
        const {
          dropping: os,
          masked: Es
        } = ts;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: ks,
          step: this.step,
          fps: Math.round(10 * ss) / 10,
          windows: Cs,
          masked: Es,
          dropping: os
        });
        const Ps = this.phase;
        switch (Ps.kind) {
          case "watch": {
            Es || 1 !== Cs || (this.baseFps[this.baseNext] = ss, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Ps = !os && this.keptAfterDip(this.step) && ss >= this.keptFps[this.step] * Hs.recoverGain;
            return void this.watch(ss, Cs, vs(ts, Ps, !1), os, Es, ks)
          }
          case "down": {
            if (Ps.judged += Cs, Ps.fpsSum += ss * Cs, Ps.minFps = Math.min(Ps.minFps, ss), Es || (Ps.clean += Cs, Ps.cleanFpsSum += ss * Cs, Ps.cleanMinFps = Math.min(Ps.cleanMinFps, ss)), Ps.judged < fs.judgeWindows) return;
            const ts = Ps.clean > 0 ? Ps.cleanFpsSum / Ps.clean : Ps.fpsSum / Ps.judged;
            if (ts >= Ps.fromFps * fs.keepGain) {
              const ss = Ps.clean > 0 ? Ps.cleanMinFps : Ps.minFps;
              this.keepDown(Ps.from, Ps.fromFps, ts, Math.min(ss, Ps.fromFps * fs.keepGain), ks)
            } else this.noGainFrom(Ps, ts, ks);
            return
          }
          case "up": {
            const Cs = this.keptAfterDip(Ps.from),
              Os = vs(ts, Cs && !os, !0);
            if ("hold" === Os && (Ps.maskedHolds += Es ? 1 : 0, ++Ps.holds <= Hs.trialHoldWindows)) return;
            if ("rise" !== Os) return Es || "hold" === Os && Ps.maskedHolds > 0 ? this.spoilTrial(Ps, ss, ks) : this.failTrialOf(Ps, ss, ks), void(this.climbed = Ps.fromClimbed);
            if (Ps.fpsSum += ss, Es || (Ps.cleanJudged++, Ps.cleanFpsSum += ss), ++Ps.judged >= Hs.trialWindows) {
              const ts = Ps.cleanJudged > 0,
                os = ts ? Ps.cleanFpsSum / Ps.cleanJudged : Ps.fpsSum / Ps.judged;
              if (Cs && !this.probeBarMet(os, Ps.baseFps)) return ts ? this.failTrialOf(Ps, ss, ks) : this.spoilTrial(Ps, ss, ks), void(this.climbed = Ps.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Ps.from,
                heldWindows: 0,
                below: Ps.fromClimbed
              }, this.lenientUpFps[this.step] = Cs ? Ps.fpsSum / Ps.judged : 0, this.lenientUpAtMs[this.step] = ks, this.record(ks, ss, "up_kept")
            }
            return
          }
        }
      }
      watch(ss, Cs, ts, ks, os, Es) {
        const Ps = this.climbed;
        null !== Ps && !ks && !os && ++Ps.heldWindows >= Hs.heldWindows && (this.climbed = null, this.record(Es, ss, "hO"), this.hooks.hO(this.step)), ks ? (this.dropRun += Cs, this.dropRunFpsSum += ss * Cs, this.dropRunMasked ||= os, os || (this.dropRunClean += Cs, this.dropRunCleanFpsSum += ss * Cs)) : this.resetDropRun(), "hold" !== ts && (this.cleanRun = "rise" === ts ? this.cleanRun + 1 : 0), ks ? this.probeQuiet = 0 : os || this.probeQuiet++;
        const Os = null !== this.climbed ? Hs : fs;
        if (this.dropRun >= (this.dropRunMasked ? Os.maskedWindows : Os.dropWindows)) {
          const Cs = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            ts = this.dropRunClean >= fs.dropWindows && Cs < this.noGainFps[this.step] * Ts.heavierShare;
          this.resetDropRun();
          const ks = this.climbed;
          return void(null !== ks ? (this.failUp(this.step, ks.from, ss, Es), this.climbed = ks.below) : this.step < this.lowest && (ts || this.waitOver(Es)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Cs,
            early: !this.waitOver(Es),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Cs, Es, "down")))
        }
        const zs = this.step - 1;
        zs < 0 || Es < this.upUntilMs[zs] || (this.cleanRun >= (this.climbing ? Hs.climbWindows : Hs.cleanWindows) ? this.tryUp(ss, Es, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Ms.windows && this.baseCount > 0 && Es >= this.probeUntilMs[zs] && this.tryUp(ss, Es, "probe"))
      }
      tryUp(ss, Cs, ts) {
        const ks = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: ks,
          probe: "probe" === ts,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ss, Cs, ts)
      }
      probeBarMet(ss, Cs) {
        return 0 === this.probeShare || 0 === Cs || ss >= Math.min(Cs, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ss = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ss, Cs) => ss - Cs)),
          Cs = ss.length >> 1;
        return 0 === ss.length ? 0 : ss.length % 2 === 1 ? ss[Cs] : (ss[Cs - 1] + ss[Cs]) / 2
      }
      waitOver(ss) {
        return !(0 === this.step && null !== this.noGain && ss < this.noGain.untilMs) && ss >= this.downUntilMs[this.step]
      }
      keptAfterDip(ss) {
        return this.keptFps[ss] > 0
      }
      keepDown(ss, Cs, ts, ks, os) {
        this.watchAt(this.step), this.keptFps[this.step] = ks;
        const Es = this.lenientUpFps[ss];
        Es > 0 && os - this.lenientUpAtMs[ss] < Hs.lenientFailMs && Cs * Hs.recoverGain >= Es && this.failTrial(ss, os), this.downBackoffMs[ss] = 0, this.noGainFps[ss] = 0, this.record(os, ts, "down_kept"), 0 === ss && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Gx(this.step)
      }
      noGainFrom(ss, Cs, ts) {
        var ks, os;
        let {
          from: Es,
          fromFps: Ps,
          early: Os
        } = ss;
        const zs = 0 === Es ? null !== (ks = null === (os = this.noGain) || void 0 === os ? void 0 : os.backoffMs) && void 0 !== ks ? ks : 0 : this.downBackoffMs[Es],
          hs = 0 === zs ? bs : Os ? zs : Math.min(2 * zs, cs),
          ps = Math.max(Ps, Cs);
        this.downBackoffMs[Es] = hs, this.downUntilMs[Es] = ts + hs, this.noGainFps[Es] = ps, 0 === Es && (this.noGain = {
          untilMs: ts + hs,
          backoffMs: hs,
          fps: ps
        }, this.hooks.noGain(this.noGain)), this.watchAt(Es), this.setStep(Es, Cs, ts, "no_gain")
      }
      spoilTrial(ss, Cs, ts) {
        ss.probe && (this.probeUntilMs[this.step] = ts + Hs.failWaitsMs[0]), this.watchAt(ss.from), this.setStep(ss.from, Cs, ts, "spoiled")
      }
      failTrialOf(ss, Cs, ts) {
        if (!ss.probe) return void this.failUp(this.step, ss.from, Cs, ts);
        const ks = Hs.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = ts + ks[Math.min(++this.probeFailures[this.step], ks.length) - 1], this.watchAt(ss.from), this.setStep(ss.from, Cs, ts, "up_failed")
      }
      failUp(ss, Cs, ts, ks) {
        this.failTrial(ss, ks), this.watchAt(Cs), this.setStep(Cs, ts, ks, "up_failed")
      }
      failTrial(ss, Cs) {
        this.climbing = !1, this.lenientUpFps[ss] = 0;
        const ts = Hs.failWaitsMs;
        this.upUntilMs[ss] = Cs + ts[Math.min(++this.upFailures[ss], ts.length) - 1], this.hooks.upFailed(ss)
      }
      watchAt(ss) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ss === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ss, Cs, ts, ks) {
        const os = ss !== this.step;
        os && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ss, this.record(ts, Cs, ks), os && (this.slowStartMs = -1, this.resized(ts), this.hooks.changed(ss))
      }
      record(ss, Cs, ts) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ss,
          step: this.step,
          fps: Math.round(10 * Cs) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: ts
        })
      }
    }
    var Rs = ts(36423),
      Ls = ts(4388),
      gs = ts(5083),
      Us = ts(36431);
    const ys = "autoGraphics",
      Ws = "autoGraphicsProbe",
      is = 6048e5,
      rs = "startScale";

    function Zs() {
      return (0, zs.L)(os.c.get("clientEscMenuOptions").pixelScale) * (0, zs.G)()
    }

    function Qs() {
      return (0, zs.o)(Zs())
    }
    let Is = null;

    function Ys() {
      if (null === Is) {
        const ss = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Cs,
            weakKeepShare: ts
          } = hs.d.probe;
        if (null === ss) Is = {
          share: (0, ps.c)() ? ts : 0,
          byUrl: !1
        };
        else {
          const ks = Number(ss),
            os = 1 === ks ? (0, Ls.g)() ? ts : Cs : ks > .5 && ks < 1 ? ks : 0;
          0 !== ks && 0 === os && console.warn(`?stepProbe=${ss} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Is = {
            share: os,
            byUrl: os > 0
          }
        }
      }
      return Is
    }

    function ds() {
      return Ys().share
    }

    function es() {
      return Ys().byUrl ? Ws : ys
    }

    function Ns() {
      const ss = xs.i.getItem(es());
      return "object" !== typeof ss || null === ss || "string" !== typeof ss.gpu ? null : ss
    }

    function ms(ss) {
      return {
        untilEpochMs: Date.now() + (ss.untilMs - performance.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }

    function sC(ss) {
      return void 0 === ss || "number" !== typeof ss.fps ? null : {
        untilMs: performance.now() + (ss.untilEpochMs - Date.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }
    let CC = null;

    function tC() {
      if (null === CC) {
        const ss = new URLSearchParams(window.location.search).get("msaa");
        CC = os.c.get("clientEscMenuOptions").antiAliasing && ("0" === ss || "1" !== ss && !(0, Os.d)("antiAliasing") && (0, Ls.g)())
      }
      return CC
    }

    function kC(ss) {
      const Cs = "number" === typeof ss ? Date.now() - ss : -1;
      return Cs >= 0 && Cs < is
    }
    let oC = null;

    function EC() {
      return oC ??= (0, Es.getDeviceDefaultPixelScale)(), PC(oC)
    }

    function PC(ss) {
      const Cs = os.c.get("clientEscMenuOptions");
      return Cs.pixelSmoothing && !(0, Os.d)("pixelScale") && Cs.pixelScale === ss
    }
    let OC = null,
      zC = 0;

    function hC() {
      if (null === OC || zC !== Zs()) {
        var ss;
        zC = Zs();
        const Cs = Number(null !== (ss = new URLSearchParams(window.location.search).get(rs)) && void 0 !== ss ? ss : ""),
          ts = Qs();
        if (Cs > 0 && Cs <= 1) OC = (0, zs.A)(ts, ts[0] / Cs);
        else {
          const ss = Ns(),
            Cs = pC(ts, Zs()),
            ks = !(0, Ls.k)() && kC(null === ss || void 0 === ss ? void 0 : ss.heldAt) && (null === ss || void 0 === ss ? void 0 : ss.heldTarget) === Zs() ? null === ss || void 0 === ss ? void 0 : ss.heldN : void 0;
          OC = "number" === typeof ks ? Math.min(Cs, (0, zs.A)(ts, ks)) : Cs
        }
      }
      return OC
    }

    function pC(ss, Cs) {
      return (0, zs.A)(ss, (0, zs.D)(Cs))
    }

    function xC(ss, Cs, ts) {
      const ks = ss.length - 1;
      return !(0, Es.isMobile)() || ds() > 0 && ((0, Ls.g)() || (0, ps.c)()) ? ks : Math.min(ks, Math.max(ts, pC(ss, Cs) + hs.d.pixels.mobileRungsBelowStart))
    }

    function DC(ss, Cs) {
      var ts;
      const ks = Cs.indexOf(null !== (ts = ss.failedUpN) && void 0 !== ts ? ts : -1);
      return ks >= 0 && kC(ss.failedUpAt) ? {
        step: ks,
        untilMs: performance.now() + hs.d.stepUp.failWaitsMs[0]
      } : null
    }
    let qC = null,
      fC = !1,
      HC = "";
    const TC = new Set;

    function MC() {
      for (const ss of TC) ss()
    }

    function wC() {
      return fC ? null : (aC(), null === qC ? (null !== oC || null !== (0, Es.peekGpuVendor)() ? EC() : PC(1)) ? hC() : null : EC() ? qC.currentStep() : null)
    }

    function XC() {
      const ss = wC();
      if (null === ss) return null;
      const Cs = Qs(),
        ts = Cs[Math.min(ss, Cs.length - 1)];
      return ts === AC() ? null : ts
    }

    function AC() {
      return (0, zs.w)(os.c.get("clientEscMenuOptions").pixelScale, (0, zs.G)())
    }

    function SC() {
      return null !== qC && null !== XC()
    }

    function uC() {
      if (null === qC) return !1;
      const ss = XC();
      return null !== ss && ss > AC()
    }

    function nC() {
      MC()
    }

    function vC(ss) {
      return TC.add(ss), () => {
        TC.delete(ss)
      }
    }

    function lC(ss, Cs, ts) {
      var os;
      if (null !== qC || fC || (0, Ls.k)()) return;
      const Es = (0, Rs.b)(ss, Cs, ts);
      null !== Es && ((0, Ls.m)(Es.vendor), "" !== Es.renderer && (0, ks.r)(Es.vendor, Es.renderer)), HC = `${ss}:${(null===Es||void 0===Es?void 0:Es.renderer)||(null===Es||void 0===Es?void 0:Es.vendor)||""}`, (null === (os = Ns()) || void 0 === os ? void 0 : os.gpu) !== HC && (xs.i.setItem(es(), {
        gpu: HC
      }), OC = null), GC(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ss;
          null === (ss = qC) || void 0 === ss || ss.hidden()
        } catch (Cs) {
          gC(), console.error("The quality steps stopped", Cs)
        }
      }))
    }
    let VC = 0;

    function GC() {
      var ss;
      const Cs = null !== (ss = Ns()) && void 0 !== ss ? ss : {
          gpu: HC
        },
        ts = Qs();
      VC = Zs();
      const ks = hC();
      qC = new Ks({
          changed: MC,
          Gx: () => {
            FC({
              heldN: void 0
            })
          },
          hO: ss => {
            var Cs;
            const ts = Qs()[ss],
              ks = {
                heldN: ts,
                heldAt: Date.now(),
                heldTarget: Zs()
              };
            (null === (Cs = Ns()) || void 0 === Cs ? void 0 : Cs.failedUpN) === ts && (ks.failedUpN = void 0), FC(ks)
          },
          upFailed: ss => {
            FC({
              failedUpN: Qs()[ss],
              failedUpAt: Date.now()
            })
          },
          noGain: ss => {
            FC({
              noGain: null === ss ? void 0 : ms(ss)
            })
          }
        }, {
          lowest: xC(ts, VC, ks),
          startStep: ks,
          noGain: sC(Cs.noGain),
          upWait: DC(Cs, ts),
          probeShare: ds()
        }),
        function(ss) {
          const Cs = {
            get step() {
              return ss.currentStep()
            },
            get n() {
              var ss;
              return null !== (ss = XC()) && void 0 !== ss ? ss : AC()
            },
            get scale() {
              var ss;
              return Qs()[0] / (null !== (ss = XC()) && void 0 !== ss ? ss : AC())
            },
            get msaaOff() {
              return tC()
            },
            get probeShare() {
              return ds()
            },
            log: ss.log,
            windows: ss.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Cs,
            configurable: !0
          })
        }(qC), MC()
    }

    function aC() {
      null !== qC && Zs() !== VC && (OC = null, GC())
    }

    function FC(ss) {
      xs.i.setItem(es(), {
        ...Ns(),
        ...ss,
        gpu: HC
      })
    }
    let BC = 0,
      bC = 0,
      cC = 0,
      KC = !1;

    function RC() {
      BC++
    }

    function LC(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      aC(), null !== qC && (ss - cC >= 1e3 && (KC = BC - bC > hs.d.sceneChange.meshesPerSecond, bC = BC, cC = ss), Us.c.isHeld() || gs.b.isHeld() ? qC.paused(ss) : qC.frame(ss, Cs, ts && !document.hidden && EC(), KC || ks > 0 || (0, Ps.p)()))
    }

    function gC() {
      if (!fC) {
        fC = !0, null !== qC && (qC = null, FC({
          noGain: void 0
        }));
        try {
          MC()
        } catch (ss) {
          console.error("The quality steps' resize to the player's n failed", ss)
        }
      }
    }

    function UC() {
      var ss;
      null === (ss = qC) || void 0 === ss || ss.resized(performance.now())
    }
  },
  36423: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(91),
      os = ts(758);

    function Es(ss, Cs, ts) {
      if ("webgpu" === ss) return ts ? ((0, ks.seedGpuVendor)(ts), {
        vendor: ts,
        renderer: ""
      }) : null;
      try {
        const ts = function(ss, Cs) {
          if ("transferControlToOffscreen" in Cs) return "webgl" === ss ? Cs.getContext("webgl2") : Cs.getContext("webgl");
          return Cs.getContext("webgl2")
        }(ss, Cs);
        "webgl" === ss && ts && (0, os.C)(ts);
        const Es = null === ts || void 0 === ts ? void 0 : ts.getExtension("WEBGL_debug_renderer_info");
        if (ts && Es) {
          const ss = String(ts.getParameter(Es.UNMASKED_VENDOR_WEBGL)),
            Cs = String(ts.getParameter(Es.UNMASKED_RENDERER_WEBGL));
          return (0, ks.seedGpuVendor)(ss), (0, os.H)(ss, Cs), {
            vendor: ss,
            renderer: Cs
          }
        }
        ts && (0, os.H)(String(ts.getParameter(ts.VENDOR)), String(ts.getParameter(ts.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);