export const id = 250;
export const ids = [250];
export const modules = {
  37345: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => hp,
      e: () => Dp,
      i: () => vp,
      m: () => np,
      p: () => yp,
      t: () => op,
      x: () => Yp,
      A: () => Bp,
      C: () => Cp,
      D: () => Zp,
      G: () => Mp
    });
    var Lt = ht(900),
      Rt = ht(22),
      At = ht(97),
      bt = ht(1982),
      Ut = ht(6304),
      Gt = ht(5336),
      et = ht(5341),
      kt = ht(5438),
      mt = ht(5435),
      Tt = ht(39);
    const {
      windows: Ot,
      target: rt,
      stepDown: ft,
      stepUp: Kt,
      noGain: it,
      probe: qt
    } = et.b, ot = 1e3 / 60 * 1.08, It = 1e3 / 55, Qt = 1e3 / 45, Yt = 1e3 / 30 * .92, Bt = 1e3 / 30 * 1.08;
    class Dt {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(tt, pt) {
        const ht = tt - this.lastMs;
        this.lastMs = tt;
        const Lt = function(tt) {
          if (tt <= 0 || tt > 100) return -1;
          if (tt <= ot) return 0;
          if (tt >= It && tt <= Qt) return 1;
          return tt >= Yt && tt <= Bt ? 2 : -1
        }(ht);
        0 === Lt && 2 === this.runBand && pt && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Lt !== this.runBand && (this.runBand = Lt, this.runLength = 0), Lt < 0 || ++this.runLength < 3 || (0 === Lt ? this.votes60++ : 1 === Lt ? (this.votesMid++, this.sumMidMs += ht) : (this.votes30++, pt && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Mt(tt, pt, ht) {
      const {
        fast: Lt,
        masked: Rt,
        longFrame: At,
        paced: bt
      } = tt;
      return !At && (Lt && !bt || pt) ? Rt && !ht ? "hold" : "rise" : Rt ? tt.dropping ? "break" : "hold" : (At ? Lt || pt : Lt && !ht) ? "hold" : "break"
    }
    const Ct = Ot.windowMs,
      jt = Ot.settleMs,
      lt = Ot.graceMs,
      Xt = Ot.minIntervals,
      st = 1e3 * Xt / Ct,
      dt = Math.floor(1e4 / Ct),
      Wt = it.backoffMs,
      ut = it.maxMs;
    class Pt {
      constructor(tt, pt) {
        let {
          lowest: ht,
          startStep: Lt = 0,
          noGain: Rt = null,
          storesNoGain: At = !0,
          upWait: bt = null,
          probeShare: Ut = 0,
          fpsCap: Gt = null
        } = pt;
        this.hooks = tt, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(qt.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Dt, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(rt.maxFps, null !== Gt && void 0 !== Gt ? Gt : rt.maxFps), this.lastTargetFps = this.maxFps, this.lowest = ht, this.probeShare = Ut, this.step = Math.min(Lt, ht), this.storesNoGain = At, this.noGain = At ? Rt : null, this.climbing = this.step > 0;
        const et = ht + 1;
        this.downUntilMs = new Array(et).fill(0), this.downBackoffMs = new Array(et).fill(0), this.noGainFps = new Array(et).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(et).fill(0), this.lenientUpFps = new Array(et).fill(0), this.lenientUpAtMs = new Array(et).fill(0), this.upFailures = new Array(et).fill(0), this.upUntilMs = new Array(et).fill(0), this.probeFailures = new Array(et).fill(0), this.probeUntilMs = new Array(et).fill(0), null !== bt && bt.step >= 0 && bt.step < et && (this.upUntilMs[bt.step] = bt.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(tt, ht && !Lt), !ht) return void this.leave(tt);
        const Rt = tt - this.lastFrameMs,
          At = this.resizeStall(tt);
        if (Rt > 2e3 && !At && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = tt, this.quietUntilMs = Math.max(this.quietUntilMs, tt + lt), this.graceUntilMs = tt + lt, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Rt > 500 && (this.hitch(tt), At && (this.slowStartMs = -1)), this.lastFrameMs = tt, tt >= this.quietUntilMs && this.countWindow(tt, pt, Lt) || pt && tt >= this.graceUntilMs && this.countSlow(tt, Lt)
      }
      countWindow(tt, pt, ht) {
        if (this.windowStartMs < 0) return !!pt && (this.windowStartMs = tt, this.lastDrawnMs = tt, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = ht, !1);
        if (this.windowMasked ||= ht, !pt) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, tt - this.lastDrawnMs), this.lastDrawnMs = tt;
        const Lt = tt - this.windowStartMs;
        if (Lt < Ct) return !1;
        const Rt = this.windowIntervals,
          At = 1e3 * Rt / Lt,
          bt = this.windowHeld,
          Ut = this.windowMaxIntervalMs,
          Gt = this.windowMasked;
        if (this.windowStartMs = -1, Rt < Xt) return !1;
        this.slowStartMs = -1;
        const et = this.targetFps();
        return this.decide(At, 1, {
          fast: At >= et * rt.cleanShare,
          dropping: At < et * rt.dropShare,
          masked: Gt,
          longFrame: Ut > rt.cleanMaxIntervalMs,
          paced: bt > rt.maxHeldFrames && At < .999 * et
        }, tt), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(tt, pt) {
        if (this.slowStartMs < 0) return this.slowStartMs = tt, this.slowIntervals = 0, void(this.slowMasked = pt);
        this.slowMasked ||= pt, this.slowIntervals++;
        const ht = tt - this.slowStartMs;
        if (ht < 1e4) return;
        const Lt = 1e3 * this.slowIntervals / ht,
          Rt = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(tt, pt), Lt < st && (this.windowStartMs = -1, this.decide(Lt, dt, {
          fast: !1,
          dropping: !0,
          masked: Rt,
          longFrame: !1,
          paced: !1
        }, tt))
      }
      resizeStall(tt) {
        return this.lastFrameMs - this.resizedMs <= jt && tt - this.lastFrameMs <= 15e3
      }
      paused(tt) {
        this.refresh.frame(tt, !1), tt - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, tt + lt), this.graceUntilMs = tt + lt), this.lastFrameMs = tt, this.slowStartMs = -1, this.hitch(tt)
      }
      resized(tt) {
        this.resizedMs = tt, this.hitch(tt)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(tt) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(tt))
      }
      hitch(tt) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, tt + jt)
      }
      left(tt) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const pt = this.phase;
        "watch" !== pt.kind && (this.phase = {
          kind: "watch"
        }, "down" === pt.kind && (this.downUntilMs[pt.from] = tt + Wt, this.noGainFps[pt.from] = 0, 0 === pt.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, tt + Wt)
        })), this.setStep(pt.from, 0, tt, "left"), "up" === pt.kind && (this.climbed = pt.fromClimbed))
      }
      decide(tt, pt, ht, Lt) {
        const {
          dropping: Rt,
          masked: At
        } = ht;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Lt,
          step: this.step,
          fps: Math.round(10 * tt) / 10,
          windows: pt,
          masked: At,
          dropping: Rt
        });
        const bt = this.phase;
        switch (bt.kind) {
          case "watch": {
            At || 1 !== pt || (this.baseFps[this.baseNext] = tt, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const bt = !Rt && this.keptAfterDip(this.step) && tt >= this.keptFps[this.step] * Kt.recoverGain;
            return void this.watch(tt, pt, Mt(ht, bt, !1), Rt, At, Lt)
          }
          case "down": {
            if (bt.judged += pt, bt.fpsSum += tt * pt, bt.minFps = Math.min(bt.minFps, tt), At || (bt.clean += pt, bt.cleanFpsSum += tt * pt, bt.cleanMinFps = Math.min(bt.cleanMinFps, tt)), bt.judged < ft.judgeWindows) return;
            const ht = bt.clean > 0 ? bt.cleanFpsSum / bt.clean : bt.fpsSum / bt.judged;
            if (ht >= bt.fromFps * ft.keepGain) {
              const tt = bt.clean > 0 ? bt.cleanMinFps : bt.minFps;
              this.keepDown(bt.from, bt.fromFps, ht, Math.min(tt, bt.fromFps * ft.keepGain), Lt)
            } else this.noGainFrom(bt, ht, Lt);
            return
          }
          case "up": {
            const pt = this.keptAfterDip(bt.from),
              Ut = Mt(ht, pt && !Rt, !0);
            if ("hold" === Ut && (bt.maskedHolds += At ? 1 : 0, ++bt.holds <= Kt.trialHoldWindows)) return;
            if ("rise" !== Ut) return At || "hold" === Ut && bt.maskedHolds > 0 ? this.spoilTrial(bt, tt, Lt) : this.failTrialOf(bt, tt, Lt), void(this.climbed = bt.fromClimbed);
            if (bt.fpsSum += tt, At || (bt.cleanJudged++, bt.cleanFpsSum += tt), ++bt.judged >= Kt.trialWindows) {
              const ht = bt.cleanJudged > 0,
                Rt = ht ? bt.cleanFpsSum / bt.cleanJudged : bt.fpsSum / bt.judged;
              if (pt && !this.probeBarMet(Rt, bt.baseFps)) return ht ? this.failTrialOf(bt, tt, Lt) : this.spoilTrial(bt, tt, Lt), void(this.climbed = bt.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: bt.from,
                heldWindows: 0,
                below: bt.fromClimbed
              }, this.lenientUpFps[this.step] = pt ? bt.fpsSum / bt.judged : 0, this.lenientUpAtMs[this.step] = Lt, this.record(Lt, tt, "up_kept")
            }
            return
          }
        }
      }
      watch(tt, pt, ht, Lt, Rt, At) {
        const bt = this.climbed;
        null !== bt && !Lt && !Rt && ++bt.heldWindows >= Kt.heldWindows && (this.climbed = null, this.record(At, tt, "held"), this.hooks.held(this.step)), Lt ? (this.dropRun += pt, this.dropRunFpsSum += tt * pt, this.dropRunMasked ||= Rt, Rt || (this.dropRunClean += pt, this.dropRunCleanFpsSum += tt * pt)) : this.resetDropRun(), "hold" !== ht && (this.cleanRun = "rise" === ht ? this.cleanRun + 1 : 0), Lt ? this.probeQuiet = 0 : Rt || this.probeQuiet++;
        const Ut = null !== this.climbed ? Kt : ft;
        if (this.dropRun >= (this.dropRunMasked ? Ut.maskedWindows : Ut.dropWindows)) {
          const pt = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            ht = this.dropRunClean >= ft.dropWindows && pt < this.noGainFps[this.step] * it.heavierShare;
          this.resetDropRun();
          const Lt = this.climbed;
          return void(null !== Lt ? (this.failUp(this.step, Lt.from, tt, At), this.climbed = Lt.below) : this.step < this.lowest && (ht || this.waitOver(At)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: pt,
            early: !this.waitOver(At),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, pt, At, "down")))
        }
        const Gt = this.step - 1;
        Gt < 0 || At < this.upUntilMs[Gt] || (this.cleanRun >= (this.climbing ? Kt.climbWindows : Kt.cleanWindows) ? this.tryUp(tt, At, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= qt.windows && this.baseCount > 0 && At >= this.probeUntilMs[Gt] && this.tryUp(tt, At, "probe"))
      }
      tryUp(tt, pt, ht) {
        const Lt = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Lt,
          probe: "probe" === ht,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, tt, pt, ht)
      }
      probeBarMet(tt, pt) {
        return 0 === this.probeShare || 0 === pt || tt >= Math.min(pt, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const tt = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((tt, pt) => tt - pt)),
          pt = tt.length >> 1;
        return 0 === tt.length ? 0 : tt.length % 2 === 1 ? tt[pt] : (tt[pt - 1] + tt[pt]) / 2
      }
      waitOver(tt) {
        return !(0 === this.step && null !== this.noGain && tt < this.noGain.untilMs) && tt >= this.downUntilMs[this.step]
      }
      keptAfterDip(tt) {
        return this.keptFps[tt] > 0
      }
      keepDown(tt, pt, ht, Lt, Rt) {
        this.watchAt(this.step), this.keptFps[this.step] = Lt;
        const At = this.lenientUpFps[tt];
        At > 0 && Rt - this.lenientUpAtMs[tt] < Kt.lenientFailMs && pt * Kt.recoverGain >= At && this.failTrial(tt, Rt), this.downBackoffMs[tt] = 0, this.noGainFps[tt] = 0, this.record(Rt, ht, "down_kept"), 0 === tt && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.km(this.step)
      }
      noGainFrom(tt, pt, ht) {
        var Lt, Rt;
        let {
          from: At,
          fromFps: bt,
          early: Ut
        } = tt;
        const Gt = 0 === At && this.storesNoGain,
          et = Gt ? null !== (Lt = null === (Rt = this.noGain) || void 0 === Rt ? void 0 : Rt.backoffMs) && void 0 !== Lt ? Lt : 0 : this.downBackoffMs[At],
          kt = 0 === et ? Wt : Ut ? et : Math.min(2 * et, ut),
          mt = Math.max(bt, pt);
        this.downBackoffMs[At] = kt, this.downUntilMs[At] = ht + kt, this.noGainFps[At] = mt, Gt && (this.noGain = {
          untilMs: ht + kt,
          backoffMs: kt,
          fps: mt
        }, this.hooks.noGain(this.noGain)), this.watchAt(At), this.setStep(At, pt, ht, "no_gain")
      }
      spoilTrial(tt, pt, ht) {
        tt.probe && (this.probeUntilMs[this.step] = ht + Kt.failWaitsMs[0]), this.watchAt(tt.from), this.setStep(tt.from, pt, ht, "spoiled")
      }
      failTrialOf(tt, pt, ht) {
        if (!tt.probe) return void this.failUp(this.step, tt.from, pt, ht);
        const Lt = Kt.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = ht + Lt[Math.min(++this.probeFailures[this.step], Lt.length) - 1], this.watchAt(tt.from), this.setStep(tt.from, pt, ht, "up_failed")
      }
      failUp(tt, pt, ht, Lt) {
        this.failTrial(tt, Lt), this.watchAt(pt), this.setStep(pt, ht, Lt, "up_failed")
      }
      failTrial(tt, pt) {
        this.climbing = !1, this.lenientUpFps[tt] = 0;
        const ht = Kt.failWaitsMs;
        this.upUntilMs[tt] = pt + ht[Math.min(++this.upFailures[tt], ht.length) - 1], this.hooks.upFailed(tt)
      }
      watchAt(tt) {
        this.phase = {
          kind: "watch"
        }, this.climbed = tt === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(tt, pt, ht, Lt) {
        const Rt = tt !== this.step;
        Rt && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = tt, this.record(ht, pt, Lt), Rt && (this.slowStartMs = -1, this.resized(ht), this.hooks.changed(tt))
      }
      record(tt, pt, ht) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: tt,
          step: this.step,
          fps: Math.round(10 * pt) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: ht
        })
      }
    }
    var gt = ht(37353),
      Ft = ht(2784),
      nt = ht(5509),
      vt = ht(37357);
    const Zt = "autoGraphics",
      yt = "autoGraphicsProbe",
      Nt = 6048e5,
      wt = "startScale";

    function xt() {
      return (0, Gt.S)(Rt.b.get("clientEscMenuOptions").pixelScale) * (0, Gt.N)()
    }

    function Ht() {
      const tt = xt(),
        pt = (0, Gt.x)(tt);
      return (0, mt.b)() ? function(tt, pt) {
        const ht = kp(tt, pt) + 1;
        return tt.slice(ht < tt.length ? ht : 0)
      }(pt, tt) : null === (0, mt.i)() ? pt : pt.slice(kp(pt, tt))
    }
    let Vt = null;

    function ct() {
      if (null === Vt) {
        const tt = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: pt,
            weakKeepShare: ht
          } = et.b.probe;
        if (null === tt) Vt = {
          share: (0, kt.d)() ? ht : 0,
          byUrl: !1
        };
        else {
          const Lt = Number(tt),
            Rt = 1 === Lt ? (0, Ft.i)() ? ht : pt : Lt > .5 && Lt < 1 ? Lt : 0;
          0 !== Lt && 0 === Rt && console.warn(`?stepProbe=${tt} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Vt = {
            share: Rt,
            byUrl: Rt > 0
          }
        }
      }
      return Vt
    }

    function zt() {
      return ct().share
    }

    function Et() {
      return ct().byUrl ? yt : Zt
    }

    function St() {
      const tt = Tt.g.getItem(Et());
      return "object" !== typeof tt || null === tt || "string" !== typeof tt.gpu ? null : tt
    }

    function Jt(tt) {
      return {
        untilEpochMs: Date.now() + (tt.untilMs - performance.now()),
        backoffMs: tt.backoffMs,
        fps: tt.fps
      }
    }

    function tp(tt) {
      return void 0 === tt || "number" !== typeof tt.fps ? null : {
        untilMs: performance.now() + (tt.untilEpochMs - Date.now()),
        backoffMs: tt.backoffMs,
        fps: tt.fps
      }
    }
    let pp = null;

    function hp() {
      if (null === pp) {
        const tt = new URLSearchParams(window.location.search).get("msaa");
        pp = Rt.b.get("clientEscMenuOptions").antiAliasing && ("0" === tt || "1" !== tt && !(0, Ut.d)("antiAliasing") && (0, Ft.i)())
      }
      return pp
    }

    function Lp(tt) {
      const pt = "number" === typeof tt ? Date.now() - tt : -1;
      return pt >= 0 && pt < Nt
    }
    let Rp = null;

    function Ap() {
      return Rp ??= (0, At.getDeviceDefaultPixelScale)(), bp(Rp)
    }

    function bp(tt) {
      const pt = Rt.b.get("clientEscMenuOptions");
      return pt.pixelSmoothing && !(0, Ut.d)("pixelScale") && pt.pixelScale === tt
    }
    let Up = null,
      Gp = 0;

    function ep() {
      if (null === Up || Gp !== xt()) {
        var tt;
        Gp = xt();
        const pt = Number(null !== (tt = new URLSearchParams(window.location.search).get(wt)) && void 0 !== tt ? tt : ""),
          ht = Ht();
        if (pt > 0 && pt <= 1) Up = (0, Gt.K)(ht, ht[0] / pt);
        else {
          const tt = St(),
            pt = kp(ht, xt()),
            Lt = !(0, Ft.n)() && Lp(null === tt || void 0 === tt ? void 0 : tt.heldAt) && (null === tt || void 0 === tt ? void 0 : tt.heldTarget) === xt() ? null === tt || void 0 === tt ? void 0 : tt.heldN : void 0;
          Up = "number" === typeof Lt ? Math.min(pt, (0, Gt.K)(ht, Lt)) : pt
        }
      }
      return Up
    }

    function kp(tt, pt) {
      return (0, Gt.K)(tt, (0, Gt.M)(pt))
    }

    function mp(tt, pt, ht) {
      const Lt = tt.length - 1;
      return !(0, At.isMobile)() || zt() > 0 && ((0, Ft.i)() || (0, kt.d)()) ? Lt : Math.min(Lt, Math.max(ht, kp(tt, pt) + et.b.pixels.mobileRungsBelowStart))
    }

    function Tp(tt, pt) {
      var ht;
      const Lt = pt.indexOf(null !== (ht = tt.failedUpN) && void 0 !== ht ? ht : -1);
      return Lt >= 0 && Lp(tt.failedUpAt) ? {
        step: Lt,
        untilMs: performance.now() + et.b.stepUp.failWaitsMs[0]
      } : null
    }
    let Op = null,
      rp = !1,
      fp = "";
    const Kp = new Set;

    function ip() {
      for (const tt of Kp) tt()
    }

    function qp() {
      return rp ? null : (sp(), null === Op ? (null !== Rp || null !== (0, At.peekGpuVendor)() ? Ap() : bp(1)) ? ep() : null : Ap() ? Op.currentStep() : null)
    }

    function op() {
      const tt = qp();
      if (null === tt) return null;
      const pt = Ht(),
        ht = pt[Math.min(tt, pt.length - 1)];
      return ht === Ip() ? null : ht
    }

    function Ip() {
      return (0, Gt.D)(Rt.b.get("clientEscMenuOptions").pixelScale, (0, Gt.N)())
    }

    function Qp() {
      if (!(0, mt.b)()) return Ip();
      const tt = Ht();
      return tt[kp(tt, xt())]
    }

    function Yp() {
      const tt = null === Op ? null : op();
      return null !== tt && tt !== Qp()
    }

    function Bp() {
      const tt = null === Op ? null : op();
      return null !== tt && tt > Qp()
    }

    function Dp() {
      ip()
    }

    function Mp(tt) {
      return Kp.add(tt), () => {
        Kp.delete(tt)
      }
    }

    function Cp(tt, pt, ht) {
      var Rt;
      if (null !== Op || rp || (0, Ft.n)()) return;
      const At = (0, gt.b)(tt, pt, ht);
      null !== At && ((0, Ft.o)(At.vendor), "" !== At.renderer && (0, Lt.t)(At.vendor, At.renderer)), fp = `${tt}:${(null===At||void 0===At?void 0:At.renderer)||(null===At||void 0===At?void 0:At.vendor)||""}`, (null === (Rt = St()) || void 0 === Rt ? void 0 : Rt.gpu) !== fp && (Tt.g.setItem(Et(), {
        gpu: fp
      }), Up = null), Xp(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var tt;
          null === (tt = Op) || void 0 === tt || tt.hidden()
        } catch (pt) {
          Zp(), console.error("The quality steps stopped", pt)
        }
      }))
    }
    let jp = 0,
      lp = !0;

    function Xp() {
      var tt;
      const pt = null !== (tt = St()) && void 0 !== tt ? tt : {
          gpu: fp
        },
        ht = Ht();
      jp = xt();
      const Lt = ep();
      lp = ht[0] === (0, Gt.x)(jp)[0] && null === (0, mt.i)(), Op = new Pt({
          changed: ip,
          km: () => {
            dp({
              heldN: void 0
            })
          },
          held: tt => {
            var pt;
            const ht = Ht()[tt],
              Lt = {
                heldN: ht,
                heldAt: Date.now(),
                heldTarget: xt()
              };
            (null === (pt = St()) || void 0 === pt ? void 0 : pt.failedUpN) === ht && (Lt.failedUpN = void 0), dp(Lt)
          },
          upFailed: tt => {
            dp({
              failedUpN: Ht()[tt],
              failedUpAt: Date.now()
            })
          },
          noGain: tt => {
            dp({
              noGain: null === tt ? void 0 : Jt(tt)
            })
          }
        }, {
          lowest: mp(ht, jp, Lt),
          startStep: Lt,
          noGain: lp ? tp(pt.noGain) : null,
          storesNoGain: lp,
          upWait: Tp(pt, ht),
          probeShare: zt(),
          fpsCap: (0, mt.i)()
        }),
        function(tt) {
          const pt = {
            get step() {
              return tt.currentStep()
            },
            get n() {
              var tt;
              return null !== (tt = op()) && void 0 !== tt ? tt : Ip()
            },
            get scale() {
              var tt;
              return (0, Gt.x)(xt())[0] / (null !== (tt = op()) && void 0 !== tt ? tt : Ip())
            },
            get msaaOff() {
              return hp()
            },
            get probeShare() {
              return zt()
            },
            log: tt.log,
            windows: tt.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: pt,
            configurable: !0
          })
        }(Op), ip()
    }

    function sp() {
      null !== Op && xt() !== jp && (Up = null, Xp())
    }

    function dp(tt) {
      Tt.g.setItem(Et(), {
        ...St(),
        ...tt,
        gpu: fp
      })
    }
    let Wp = 0,
      Pp = 0,
      gp = 0,
      Fp = !1;

    function np() {
      Wp++
    }

    function vp(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      sp(), null !== Op && (tt - gp >= 1e3 && (Fp = Wp - Pp > et.b.sceneChange.meshesPerSecond, Pp = Wp, gp = tt), vt.b.isHeld() || nt.c.isHeld() ? Op.paused(tt) : Op.frame(tt, pt, ht && !document.hidden && Ap(), Fp || Lt > 0 || (0, bt.q)()))
    }

    function Zp() {
      if (!rp) {
        rp = !0, null !== Op && (Op = null, lp && dp({
          noGain: void 0
        }));
        try {
          ip()
        } catch (tt) {
          console.error("The quality steps' resize to the player's n failed", tt)
        }
      }
    }

    function yp() {
      var tt;
      null === (tt = Op) || void 0 === tt || tt.resized(performance.now())
    }
  },
  37353: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(97),
      Rt = ht(776);

    function At(tt, pt, ht) {
      if ("webgpu" === tt) return ht ? ((0, Lt.seedGpuVendor)(ht), {
        vendor: ht,
        renderer: ""
      }) : null;
      try {
        const ht = function(tt, pt) {
          if ("transferControlToOffscreen" in pt) return "webgl" === tt ? pt.getContext("webgl2") : pt.getContext("webgl");
          return pt.getContext("webgl2")
        }(tt, pt);
        "webgl" === tt && ht && (0, Rt.D)(ht);
        const At = null === ht || void 0 === ht ? void 0 : ht.getExtension("WEBGL_debug_renderer_info");
        if (ht && At) {
          const tt = String(ht.getParameter(At.UNMASKED_VENDOR_WEBGL)),
            pt = String(ht.getParameter(At.UNMASKED_RENDERER_WEBGL));
          return (0, Lt.seedGpuVendor)(tt), (0, Rt.H)(tt, pt), {
            vendor: tt,
            renderer: pt
          }
        }
        ht && (0, Rt.H)(String(ht.getParameter(ht.VENDOR)), String(ht.getParameter(ht.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);