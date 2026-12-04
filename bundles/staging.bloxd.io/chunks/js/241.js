export const id = 241;
export const ids = [241];
export const modules = {
  36556: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => dj,
      e: () => gj,
      h: () => Zj,
      l: () => yj,
      n: () => Aj,
      o: () => ij,
      q: () => pj,
      s: () => uj,
      v: () => Rj,
      z: () => Cj,
      C: () => ej
    });
    var fs = xs(898),
      Bs = xs(16),
      Gs = xs(117),
      Ys = xs(1956),
      Xs = xs(5819),
      rs = xs(4630),
      Es = xs(4635),
      qs = xs(4722),
      Ns = xs(31);
    const {
      windows: Ks,
      target: ws,
      stepDown: Ls,
      stepUp: Vs,
      noGain: Fs,
      probe: is
    } = Es.e, Os = 1e3 / 60 * 1.08, ps = 1e3 / 55, us = 1e3 / 45, gs = 1e3 / 30 * .92, es = 1e3 / 30 * 1.08;
    class Rs {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ss, ds) {
        const xs = ss - this.lastMs;
        this.lastMs = ss;
        const fs = function(ss) {
          if (ss <= 0 || ss > 100) return -1;
          if (ss <= Os) return 0;
          if (ss >= ps && ss <= us) return 1;
          return ss >= gs && ss <= es ? 2 : -1
        }(xs);
        0 === fs && 2 === this.runBand && ds && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), fs !== this.runBand && (this.runBand = fs, this.runLength = 0), fs < 0 || ++this.runLength < 3 || (0 === fs ? this.votes60++ : 1 === fs ? (this.votesMid++, this.sumMidMs += xs) : (this.votes30++, ds && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Ss(ss, ds, xs) {
      const {
        fast: fs,
        masked: Bs,
        longFrame: Gs,
        paced: Ys
      } = ss;
      return !Gs && (fs && !Ys || ds) ? Bs && !xs ? "hold" : "rise" : Bs ? ss.dropping ? "break" : "hold" : (Gs ? fs || ds : fs && !xs) ? "hold" : "break"
    }
    const bs = Ks.windowMs,
      Ws = Ks.settleMs,
      cs = Ks.graceMs,
      Hs = Ks.minIntervals,
      vs = 1e3 * Hs / bs,
      Us = Math.floor(1e4 / bs),
      Ts = Fs.backoffMs,
      ys = Fs.maxMs;
    class Zs {
      constructor(ss, ds) {
        let {
          lowest: xs,
          startStep: fs = 0,
          noGain: Bs = null,
          upWait: Gs = null,
          probeShare: Ys = 0
        } = ds;
        this.hooks = ss, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(is.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Rs, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = ws.maxFps, this.lowest = xs, this.probeShare = Ys, this.step = Math.min(fs, xs), this.noGain = Bs, this.climbing = this.step > 0;
        const Xs = xs + 1;
        this.downUntilMs = new Array(Xs).fill(0), this.downBackoffMs = new Array(Xs).fill(0), this.noGainFps = new Array(Xs).fill(0), this.noGainFps[0] = null === Bs ? 0 : Bs.fps, this.keptFps = new Array(Xs).fill(0), this.lenientUpFps = new Array(Xs).fill(0), this.lenientUpAtMs = new Array(Xs).fill(0), this.upFailures = new Array(Xs).fill(0), this.upUntilMs = new Array(Xs).fill(0), this.probeFailures = new Array(Xs).fill(0), this.probeUntilMs = new Array(Xs).fill(0), null !== Gs && Gs.step >= 0 && Gs.step < Xs && (this.upUntilMs[Gs.step] = Gs.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ss, xs && !fs), !xs) return void this.leave(ss);
        const Bs = ss - this.lastFrameMs,
          Gs = this.resizeStall(ss);
        if (Bs > 2e3 && !Gs && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ss, this.quietUntilMs = Math.max(this.quietUntilMs, ss + cs), this.graceUntilMs = ss + cs, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Bs > 500 && (this.hitch(ss), Gs && (this.slowStartMs = -1)), this.lastFrameMs = ss, ss >= this.quietUntilMs && this.countWindow(ss, ds, fs) || ds && ss >= this.graceUntilMs && this.countSlow(ss, fs)
      }
      countWindow(ss, ds, xs) {
        if (this.windowStartMs < 0) return !!ds && (this.windowStartMs = ss, this.lastDrawnMs = ss, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = xs, !1);
        if (this.windowMasked ||= xs, !ds) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ss - this.lastDrawnMs), this.lastDrawnMs = ss;
        const fs = ss - this.windowStartMs;
        if (fs < bs) return !1;
        const Bs = this.windowIntervals,
          Gs = 1e3 * Bs / fs,
          Ys = this.windowHeld,
          Xs = this.windowMaxIntervalMs,
          rs = this.windowMasked;
        if (this.windowStartMs = -1, Bs < Hs) return !1;
        this.slowStartMs = -1;
        const Es = this.targetFps();
        return this.decide(Gs, 1, {
          fast: Gs >= Es * ws.cleanShare,
          dropping: Gs < Es * ws.dropShare,
          masked: rs,
          longFrame: Xs > ws.cleanMaxIntervalMs,
          paced: Ys > ws.maxHeldFrames && Gs < .999 * Es
        }, ss), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(ws.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ss, ds) {
        if (this.slowStartMs < 0) return this.slowStartMs = ss, this.slowIntervals = 0, void(this.slowMasked = ds);
        this.slowMasked ||= ds, this.slowIntervals++;
        const xs = ss - this.slowStartMs;
        if (xs < 1e4) return;
        const fs = 1e3 * this.slowIntervals / xs,
          Bs = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ss, ds), fs < vs && (this.windowStartMs = -1, this.decide(fs, Us, {
          fast: !1,
          dropping: !0,
          masked: Bs,
          longFrame: !1,
          paced: !1
        }, ss))
      }
      resizeStall(ss) {
        return this.lastFrameMs - this.resizedMs <= Ws && ss - this.lastFrameMs <= 15e3
      }
      paused(ss) {
        this.refresh.frame(ss, !1), ss - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ss + cs), this.graceUntilMs = ss + cs), this.lastFrameMs = ss, this.slowStartMs = -1, this.hitch(ss)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ss + Ws)
      }
      left(ss) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const ds = this.phase;
        "watch" !== ds.kind && (this.phase = {
          kind: "watch"
        }, "down" === ds.kind && (this.downUntilMs[ds.from] = ss + Ts, this.noGainFps[ds.from] = 0, 0 === ds.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ss + Ts)
        })), this.setStep(ds.from, 0, ss, "left"), "up" === ds.kind && (this.climbed = ds.fromClimbed))
      }
      decide(ss, ds, xs, fs) {
        const {
          dropping: Bs,
          masked: Gs
        } = xs;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: fs,
          step: this.step,
          fps: Math.round(10 * ss) / 10,
          windows: ds,
          masked: Gs,
          dropping: Bs
        });
        const Ys = this.phase;
        switch (Ys.kind) {
          case "watch": {
            Gs || 1 !== ds || (this.baseFps[this.baseNext] = ss, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Ys = !Bs && this.keptAfterDip(this.step) && ss >= this.keptFps[this.step] * Vs.recoverGain;
            return void this.watch(ss, ds, Ss(xs, Ys, !1), Bs, Gs, fs)
          }
          case "down": {
            if (Ys.judged += ds, Ys.fpsSum += ss * ds, Ys.minFps = Math.min(Ys.minFps, ss), Gs || (Ys.clean += ds, Ys.cleanFpsSum += ss * ds, Ys.cleanMinFps = Math.min(Ys.cleanMinFps, ss)), Ys.judged < Ls.judgeWindows) return;
            const xs = Ys.clean > 0 ? Ys.cleanFpsSum / Ys.clean : Ys.fpsSum / Ys.judged;
            if (xs >= Ys.fromFps * Ls.keepGain) {
              const ss = Ys.clean > 0 ? Ys.cleanMinFps : Ys.minFps;
              this.keepDown(Ys.from, Ys.fromFps, xs, Math.min(ss, Ys.fromFps * Ls.keepGain), fs)
            } else this.noGainFrom(Ys, xs, fs);
            return
          }
          case "up": {
            const ds = this.keptAfterDip(Ys.from),
              Xs = Ss(xs, ds && !Bs, !0);
            if ("hold" === Xs && (Ys.maskedHolds += Gs ? 1 : 0, ++Ys.holds <= Vs.trialHoldWindows)) return;
            if ("rise" !== Xs) return Gs || "hold" === Xs && Ys.maskedHolds > 0 ? this.spoilTrial(Ys, ss, fs) : this.failTrialOf(Ys, ss, fs), void(this.climbed = Ys.fromClimbed);
            if (Ys.fpsSum += ss, Gs || (Ys.cleanJudged++, Ys.cleanFpsSum += ss), ++Ys.judged >= Vs.trialWindows) {
              const xs = Ys.cleanJudged > 0,
                Bs = xs ? Ys.cleanFpsSum / Ys.cleanJudged : Ys.fpsSum / Ys.judged;
              if (ds && !this.probeBarMet(Bs, Ys.baseFps)) return xs ? this.failTrialOf(Ys, ss, fs) : this.spoilTrial(Ys, ss, fs), void(this.climbed = Ys.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Ys.from,
                heldWindows: 0,
                below: Ys.fromClimbed
              }, this.lenientUpFps[this.step] = ds ? Ys.fpsSum / Ys.judged : 0, this.lenientUpAtMs[this.step] = fs, this.record(fs, ss, "up_kept")
            }
            return
          }
        }
      }
      watch(ss, ds, xs, fs, Bs, Gs) {
        const Ys = this.climbed;
        null !== Ys && !fs && !Bs && ++Ys.heldWindows >= Vs.heldWindows && (this.climbed = null, this.record(Gs, ss, "er"), this.hooks.er(this.step)), fs ? (this.dropRun += ds, this.dropRunFpsSum += ss * ds, this.dropRunMasked ||= Bs, Bs || (this.dropRunClean += ds, this.dropRunCleanFpsSum += ss * ds)) : this.resetDropRun(), "hold" !== xs && (this.cleanRun = "rise" === xs ? this.cleanRun + 1 : 0), fs ? this.probeQuiet = 0 : Bs || this.probeQuiet++;
        const Xs = null !== this.climbed ? Vs : Ls;
        if (this.dropRun >= (this.dropRunMasked ? Xs.maskedWindows : Xs.dropWindows)) {
          const ds = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            xs = this.dropRunClean >= Ls.dropWindows && ds < this.noGainFps[this.step] * Fs.heavierShare;
          this.resetDropRun();
          const fs = this.climbed;
          return void(null !== fs ? (this.failUp(this.step, fs.from, ss, Gs), this.climbed = fs.below) : this.step < this.lowest && (xs || this.waitOver(Gs)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: ds,
            early: !this.waitOver(Gs),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, ds, Gs, "down")))
        }
        const rs = this.step - 1;
        rs < 0 || Gs < this.upUntilMs[rs] || (this.cleanRun >= (this.climbing ? Vs.climbWindows : Vs.cleanWindows) ? this.tryUp(ss, Gs, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= is.windows && this.baseCount > 0 && Gs >= this.probeUntilMs[rs] && this.tryUp(ss, Gs, "probe"))
      }
      tryUp(ss, ds, xs) {
        const fs = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: fs,
          probe: "probe" === xs,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ss, ds, xs)
      }
      probeBarMet(ss, ds) {
        return 0 === this.probeShare || 0 === ds || ss >= Math.min(ds, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ss = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ss, ds) => ss - ds)),
          ds = ss.length >> 1;
        return 0 === ss.length ? 0 : ss.length % 2 === 1 ? ss[ds] : (ss[ds - 1] + ss[ds]) / 2
      }
      waitOver(ss) {
        return !(0 === this.step && null !== this.noGain && ss < this.noGain.untilMs) && ss >= this.downUntilMs[this.step]
      }
      keptAfterDip(ss) {
        return this.keptFps[ss] > 0
      }
      keepDown(ss, ds, xs, fs, Bs) {
        this.watchAt(this.step), this.keptFps[this.step] = fs;
        const Gs = this.lenientUpFps[ss];
        Gs > 0 && Bs - this.lenientUpAtMs[ss] < Vs.lenientFailMs && ds * Vs.recoverGain >= Gs && this.failTrial(ss, Bs), this.downBackoffMs[ss] = 0, this.noGainFps[ss] = 0, this.record(Bs, xs, "down_kept"), 0 === ss && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.KE(this.step)
      }
      noGainFrom(ss, ds, xs) {
        var fs, Bs;
        let {
          from: Gs,
          fromFps: Ys,
          early: Xs
        } = ss;
        const rs = 0 === Gs ? null !== (fs = null === (Bs = this.noGain) || void 0 === Bs ? void 0 : Bs.backoffMs) && void 0 !== fs ? fs : 0 : this.downBackoffMs[Gs],
          Es = 0 === rs ? Ts : Xs ? rs : Math.min(2 * rs, ys),
          qs = Math.max(Ys, ds);
        this.downBackoffMs[Gs] = Es, this.downUntilMs[Gs] = xs + Es, this.noGainFps[Gs] = qs, 0 === Gs && (this.noGain = {
          untilMs: xs + Es,
          backoffMs: Es,
          fps: qs
        }, this.hooks.noGain(this.noGain)), this.watchAt(Gs), this.setStep(Gs, ds, xs, "no_gain")
      }
      spoilTrial(ss, ds, xs) {
        ss.probe && (this.probeUntilMs[this.step] = xs + Vs.failWaitsMs[0]), this.watchAt(ss.from), this.setStep(ss.from, ds, xs, "spoiled")
      }
      failTrialOf(ss, ds, xs) {
        if (!ss.probe) return void this.failUp(this.step, ss.from, ds, xs);
        const fs = Vs.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = xs + fs[Math.min(++this.probeFailures[this.step], fs.length) - 1], this.watchAt(ss.from), this.setStep(ss.from, ds, xs, "up_failed")
      }
      failUp(ss, ds, xs, fs) {
        this.failTrial(ss, fs), this.watchAt(ds), this.setStep(ds, xs, fs, "up_failed")
      }
      failTrial(ss, ds) {
        this.climbing = !1, this.lenientUpFps[ss] = 0;
        const xs = Vs.failWaitsMs;
        this.upUntilMs[ss] = ds + xs[Math.min(++this.upFailures[ss], xs.length) - 1], this.hooks.upFailed(ss)
      }
      watchAt(ss) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ss === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ss, ds, xs, fs) {
        const Bs = ss !== this.step;
        Bs && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ss, this.record(xs, ds, fs), Bs && (this.slowStartMs = -1, this.resized(xs), this.hooks.changed(ss))
      }
      record(ss, ds, xs) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ss,
          step: this.step,
          fps: Math.round(10 * ds) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: xs
        })
      }
    }
    var Cs = xs(36563),
      As = xs(4343),
      zs = xs(5031),
      as = xs(36572);
    const ls = "autoGraphics",
      os = "autoGraphicsProbe",
      ms = 6048e5,
      Is = "startScale";

    function Qs() {
      return (0, rs.I)(Bs.c.get("clientEscMenuOptions").pixelScale) * (0, rs.C)()
    }

    function ks() {
      return (0, rs.p)(Qs())
    }
    let Ps = null;

    function ns() {
      if (null === Ps) {
        const ss = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: ds,
            weakKeepShare: xs
          } = Es.e.probe;
        if (null === ss) Ps = {
          share: (0, qs.i)() ? xs : 0,
          byUrl: !1
        };
        else {
          const fs = Number(ss),
            Bs = 1 === fs ? (0, As.i)() ? xs : ds : fs > .5 && fs < 1 ? fs : 0;
          0 !== fs && 0 === Bs && console.warn(`?stepProbe=${ss} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ps = {
            share: Bs,
            byUrl: Bs > 0
          }
        }
      }
      return Ps
    }

    function Ms() {
      return ns().share
    }

    function ts() {
      return ns().byUrl ? os : ls
    }

    function hs() {
      const ss = Ns.i.getItem(ts());
      return "object" !== typeof ss || null === ss || "string" !== typeof ss.gpu ? null : ss
    }

    function Ds(ss) {
      return {
        untilEpochMs: Date.now() + (ss.untilMs - performance.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }

    function sj(ss) {
      return void 0 === ss || "number" !== typeof ss.fps ? null : {
        untilMs: performance.now() + (ss.untilEpochMs - Date.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }
    let jj = null;

    function dj() {
      if (null === jj) {
        const ss = new URLSearchParams(window.location.search).get("msaa");
        jj = Bs.c.get("clientEscMenuOptions").antiAliasing && ("0" === ss || "1" !== ss && !(0, Xs.d)("antiAliasing") && (0, As.i)())
      }
      return jj
    }

    function xj(ss) {
      const ds = "number" === typeof ss ? Date.now() - ss : -1;
      return ds >= 0 && ds < ms
    }
    let fj = null;

    function Jj() {
      return fj ??= (0, Gs.getDeviceDefaultPixelScale)(), Bj(fj)
    }

    function Bj(ss) {
      const ds = Bs.c.get("clientEscMenuOptions");
      return ds.pixelSmoothing && !(0, Xs.d)("pixelScale") && ds.pixelScale === ss
    }
    let Gj = null,
      Yj = 0;

    function Xj() {
      if (null === Gj || Yj !== Qs()) {
        var ss;
        Yj = Qs();
        const ds = Number(null !== (ss = new URLSearchParams(window.location.search).get(Is)) && void 0 !== ss ? ss : ""),
          xs = ks();
        if (ds > 0 && ds <= 1) Gj = (0, rs.y)(xs, xs[0] / ds);
        else {
          const ss = hs(),
            ds = rj(xs, Qs()),
            fs = !(0, As.n)() && xj(null === ss || void 0 === ss ? void 0 : ss.heldAt) && (null === ss || void 0 === ss ? void 0 : ss.heldTarget) === Qs() ? null === ss || void 0 === ss ? void 0 : ss.heldN : void 0;
          Gj = "number" === typeof fs ? Math.min(ds, (0, rs.y)(xs, fs)) : ds
        }
      }
      return Gj
    }

    function rj(ss, ds) {
      return (0, rs.y)(ss, (0, rs.A)(ds))
    }

    function Ej(ss, ds, xs) {
      const fs = ss.length - 1;
      return !(0, Gs.isMobile)() || Ms() > 0 && ((0, As.i)() || (0, qs.i)()) ? fs : Math.min(fs, Math.max(xs, rj(ss, ds) + Es.e.pixels.mobileRungsBelowStart))
    }

    function qj(ss, ds) {
      var xs;
      const fs = ds.indexOf(null !== (xs = ss.failedUpN) && void 0 !== xs ? xs : -1);
      return fs >= 0 && xj(ss.failedUpAt) ? {
        step: fs,
        untilMs: performance.now() + Es.e.stepUp.failWaitsMs[0]
      } : null
    }
    let Nj = null,
      Kj = !1,
      wj = "";
    const Lj = new Set;

    function Vj() {
      for (const ss of Lj) ss()
    }

    function Fj() {
      return Kj ? null : (Wj(), null === Nj ? (null !== fj || null !== (0, Gs.peekGpuVendor)() ? Jj() : Bj(1)) ? Xj() : null : Jj() ? Nj.currentStep() : null)
    }

    function ij() {
      const ss = Fj();
      if (null === ss) return null;
      const ds = ks(),
        xs = ds[Math.min(ss, ds.length - 1)];
      return xs === Oj() ? null : xs
    }

    function Oj() {
      return (0, rs.s)(Bs.c.get("clientEscMenuOptions").pixelScale, (0, rs.C)())
    }

    function pj() {
      return null !== Nj && null !== ij()
    }

    function uj() {
      if (null === Nj) return !1;
      const ss = ij();
      return null !== ss && ss > Oj()
    }

    function gj() {
      Vj()
    }

    function ej(ss) {
      return Lj.add(ss), () => {
        Lj.delete(ss)
      }
    }

    function Rj(ss, ds, xs) {
      var Bs;
      if (null !== Nj || Kj || (0, As.n)()) return;
      const Gs = (0, Cs.c)(ss, ds, xs);
      null !== Gs && ((0, As.q)(Gs.vendor), "" !== Gs.renderer && (0, fs.t)(Gs.vendor, Gs.renderer)), wj = `${ss}:${(null===Gs||void 0===Gs?void 0:Gs.renderer)||(null===Gs||void 0===Gs?void 0:Gs.vendor)||""}`, (null === (Bs = hs()) || void 0 === Bs ? void 0 : Bs.gpu) !== wj && (Ns.i.setItem(ts(), {
        gpu: wj
      }), Gj = null), bj(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ss;
          null === (ss = Nj) || void 0 === ss || ss.hidden()
        } catch (ds) {
          Cj(), console.error("The quality steps stopped", ds)
        }
      }))
    }
    let Sj = 0;

    function bj() {
      var ss;
      const ds = null !== (ss = hs()) && void 0 !== ss ? ss : {
          gpu: wj
        },
        xs = ks();
      Sj = Qs();
      const fs = Xj();
      Nj = new Zs({
          changed: Vj,
          KE: () => {
            cj({
              heldN: void 0
            })
          },
          er: ss => {
            var ds;
            const xs = ks()[ss],
              fs = {
                heldN: xs,
                heldAt: Date.now(),
                heldTarget: Qs()
              };
            (null === (ds = hs()) || void 0 === ds ? void 0 : ds.failedUpN) === xs && (fs.failedUpN = void 0), cj(fs)
          },
          upFailed: ss => {
            cj({
              failedUpN: ks()[ss],
              failedUpAt: Date.now()
            })
          },
          noGain: ss => {
            cj({
              noGain: null === ss ? void 0 : Ds(ss)
            })
          }
        }, {
          lowest: Ej(xs, Sj, fs),
          startStep: fs,
          noGain: sj(ds.noGain),
          upWait: qj(ds, xs),
          probeShare: Ms()
        }),
        function(ss) {
          const ds = {
            get step() {
              return ss.currentStep()
            },
            get n() {
              var ss;
              return null !== (ss = ij()) && void 0 !== ss ? ss : Oj()
            },
            get scale() {
              var ss;
              return ks()[0] / (null !== (ss = ij()) && void 0 !== ss ? ss : Oj())
            },
            get msaaOff() {
              return dj()
            },
            get probeShare() {
              return Ms()
            },
            log: ss.log,
            windows: ss.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: ds,
            configurable: !0
          })
        }(Nj), Vj()
    }

    function Wj() {
      null !== Nj && Qs() !== Sj && (Gj = null, bj())
    }

    function cj(ss) {
      Ns.i.setItem(ts(), {
        ...hs(),
        ...ss,
        gpu: wj
      })
    }
    let Hj = 0,
      vj = 0,
      Uj = 0,
      Tj = !1;

    function yj() {
      Hj++
    }

    function Zj(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Wj(), null !== Nj && (ss - Uj >= 1e3 && (Tj = Hj - vj > Es.e.sceneChange.meshesPerSecond, vj = Hj, Uj = ss), as.d.isHeld() || zs.c.isHeld() ? Nj.paused(ss) : Nj.frame(ss, ds, xs && !document.hidden && Jj(), Tj || fs > 0 || (0, Ys.s)()))
    }

    function Cj() {
      if (!Kj) {
        Kj = !0, null !== Nj && (Nj = null, cj({
          noGain: void 0
        }));
        try {
          Vj()
        } catch (ss) {
          console.error("The quality steps' resize to the player's n failed", ss)
        }
      }
    }

    function Aj() {
      var ss;
      null === (ss = Nj) || void 0 === ss || ss.resized(performance.now())
    }
  },
  36563: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(117),
      Bs = xs(801);

    function Gs(ss, ds, xs) {
      if ("webgpu" === ss) return xs ? ((0, fs.seedGpuVendor)(xs), {
        vendor: xs,
        renderer: ""
      }) : null;
      try {
        const xs = function(ss, ds) {
          if ("transferControlToOffscreen" in ds) return "webgl" === ss ? ds.getContext("webgl2") : ds.getContext("webgl");
          return ds.getContext("webgl2")
        }(ss, ds);
        "webgl" === ss && xs && (0, Bs.C)(xs);
        const Gs = null === xs || void 0 === xs ? void 0 : xs.getExtension("WEBGL_debug_renderer_info");
        if (xs && Gs) {
          const ss = String(xs.getParameter(Gs.UNMASKED_VENDOR_WEBGL)),
            ds = String(xs.getParameter(Gs.UNMASKED_RENDERER_WEBGL));
          return (0, fs.seedGpuVendor)(ss), (0, Bs.G)(ss, ds), {
            vendor: ss,
            renderer: ds
          }
        }
        xs && (0, Bs.G)(String(xs.getParameter(xs.VENDOR)), String(xs.getParameter(xs.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);