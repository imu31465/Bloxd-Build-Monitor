export const id = 223;
export const ids = [223];
export const modules = {
  35386: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => At,
      f: () => cj,
      h: () => Hj,
      i: () => mj,
      l: () => nj,
      o: () => rj,
      p: () => ij,
      q: () => zj,
      u: () => sj,
      w: () => Rj
    });
    var dt = bt(261),
      qt = bt(16),
      Kt = bt(75),
      Wt = bt(1745),
      Dt = bt(5173),
      Qt = bt(4012),
      Ct = bt(4017),
      Jt = bt(27);
    const {
      windows: Vt,
      target: pt,
      stepDown: It,
      stepUp: Tt,
      noGain: nt,
      probe: ot
    } = Ct.b, rt = 1e3 / 60 * 1.08, it = 1e3 / 55, Rt = 1e3 / 45, zt = 1e3 / 30 * .92, lt = 1e3 / 30 * 1.08;
    class Bt {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(tt, jt) {
        const bt = tt - this.lastMs;
        this.lastMs = tt;
        const dt = function(tt) {
          if (tt <= 0 || tt > 100) return -1;
          if (tt <= rt) return 0;
          if (tt >= it && tt <= Rt) return 1;
          return tt >= zt && tt <= lt ? 2 : -1
        }(bt);
        0 === dt && 2 === this.runBand && jt && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), dt !== this.runBand && (this.runBand = dt, this.runLength = 0), dt < 0 || ++this.runLength < 3 || (0 === dt ? this.votes60++ : 1 === dt ? (this.votesMid++, this.sumMidMs += bt) : (this.votes30++, jt && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Yt(tt, jt, bt) {
      const {
        fast: dt,
        masked: qt,
        longFrame: Kt,
        paced: Wt
      } = tt;
      return !Kt && (dt && !Wt || jt) ? qt && !bt ? "hold" : "rise" : qt ? tt.dropping ? "break" : "hold" : (Kt ? dt || jt : dt && !bt) ? "hold" : "break"
    }
    const Nt = Vt.windowMs,
      vt = Vt.settleMs,
      Ot = Vt.graceMs,
      St = Vt.minIntervals,
      Mt = 1e3 * St / Nt,
      Ht = Math.floor(1e4 / Nt),
      ct = nt.backoffMs,
      st = nt.maxMs;
    class mt {
      constructor(tt, jt) {
        let {
          lowest: bt,
          startStep: dt = 0,
          noGain: qt = null,
          upWait: Kt = null,
          probeShare: Wt = 0
        } = jt;
        this.hooks = tt, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(ot.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Bt, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = pt.maxFps, this.lowest = bt, this.probeShare = Wt, this.step = Math.min(dt, bt), this.noGain = qt, this.climbing = this.step > 0;
        const Dt = bt + 1;
        this.downUntilMs = new Array(Dt).fill(0), this.downBackoffMs = new Array(Dt).fill(0), this.noGainFps = new Array(Dt).fill(0), this.noGainFps[0] = null === qt ? 0 : qt.fps, this.keptFps = new Array(Dt).fill(0), this.lenientUpFps = new Array(Dt).fill(0), this.lenientUpAtMs = new Array(Dt).fill(0), this.upFailures = new Array(Dt).fill(0), this.upUntilMs = new Array(Dt).fill(0), this.probeFailures = new Array(Dt).fill(0), this.probeUntilMs = new Array(Dt).fill(0), null !== Kt && Kt.step >= 0 && Kt.step < Dt && (this.upUntilMs[Kt.step] = Kt.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(tt, bt && !dt), !bt) return void this.leave(tt);
        const qt = tt - this.lastFrameMs,
          Kt = this.resizeStall(tt);
        if (qt > 2e3 && !Kt && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = tt, this.quietUntilMs = Math.max(this.quietUntilMs, tt + Ot), this.graceUntilMs = tt + Ot, this.windowStartMs = -1, void(this.slowStartMs = -1);
        qt > 500 && (this.hitch(tt), Kt && (this.slowStartMs = -1)), this.lastFrameMs = tt, tt >= this.quietUntilMs && this.countWindow(tt, jt, dt) || jt && tt >= this.graceUntilMs && this.countSlow(tt, dt)
      }
      countWindow(tt, jt, bt) {
        if (this.windowStartMs < 0) return !!jt && (this.windowStartMs = tt, this.lastDrawnMs = tt, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = bt, !1);
        if (this.windowMasked ||= bt, !jt) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, tt - this.lastDrawnMs), this.lastDrawnMs = tt;
        const dt = tt - this.windowStartMs;
        if (dt < Nt) return !1;
        const qt = this.windowIntervals,
          Kt = 1e3 * qt / dt,
          Wt = this.windowHeld,
          Dt = this.windowMaxIntervalMs,
          Qt = this.windowMasked;
        if (this.windowStartMs = -1, qt < St) return !1;
        this.slowStartMs = -1;
        const Ct = this.targetFps();
        return this.decide(Kt, 1, {
          fast: Kt >= Ct * pt.cleanShare,
          dropping: Kt < Ct * pt.dropShare,
          masked: Qt,
          longFrame: Dt > pt.cleanMaxIntervalMs,
          paced: Wt > pt.maxHeldFrames && Kt < .999 * Ct
        }, tt), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(pt.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(tt, jt) {
        if (this.slowStartMs < 0) return this.slowStartMs = tt, this.slowIntervals = 0, void(this.slowMasked = jt);
        this.slowMasked ||= jt, this.slowIntervals++;
        const bt = tt - this.slowStartMs;
        if (bt < 1e4) return;
        const dt = 1e3 * this.slowIntervals / bt,
          qt = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(tt, jt), dt < Mt && (this.windowStartMs = -1, this.decide(dt, Ht, {
          fast: !1,
          dropping: !0,
          masked: qt,
          longFrame: !1,
          paced: !1
        }, tt))
      }
      resizeStall(tt) {
        return this.lastFrameMs - this.resizedMs <= vt && tt - this.lastFrameMs <= 15e3
      }
      paused(tt) {
        this.refresh.frame(tt, !1), tt - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, tt + Ot), this.graceUntilMs = tt + Ot), this.lastFrameMs = tt, this.slowStartMs = -1, this.hitch(tt)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, tt + vt)
      }
      left(tt) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const jt = this.phase;
        "watch" !== jt.kind && (this.phase = {
          kind: "watch"
        }, "down" === jt.kind && (this.downUntilMs[jt.from] = tt + ct, this.noGainFps[jt.from] = 0, 0 === jt.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, tt + ct)
        })), this.setStep(jt.from, 0, tt, "left"), "up" === jt.kind && (this.climbed = jt.fromClimbed))
      }
      decide(tt, jt, bt, dt) {
        const {
          dropping: qt,
          masked: Kt
        } = bt;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: dt,
          step: this.step,
          fps: Math.round(10 * tt) / 10,
          windows: jt,
          masked: Kt,
          dropping: qt
        });
        const Wt = this.phase;
        switch (Wt.kind) {
          case "watch": {
            Kt || 1 !== jt || (this.baseFps[this.baseNext] = tt, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Wt = !qt && this.keptAfterDip(this.step) && tt >= this.keptFps[this.step] * Tt.recoverGain;
            return void this.watch(tt, jt, Yt(bt, Wt, !1), qt, Kt, dt)
          }
          case "down": {
            if (Wt.judged += jt, Wt.fpsSum += tt * jt, Wt.minFps = Math.min(Wt.minFps, tt), Kt || (Wt.clean += jt, Wt.cleanFpsSum += tt * jt, Wt.cleanMinFps = Math.min(Wt.cleanMinFps, tt)), Wt.judged < It.judgeWindows) return;
            const bt = Wt.clean > 0 ? Wt.cleanFpsSum / Wt.clean : Wt.fpsSum / Wt.judged;
            if (bt >= Wt.fromFps * It.keepGain) {
              const tt = Wt.clean > 0 ? Wt.cleanMinFps : Wt.minFps;
              this.keepDown(Wt.from, Wt.fromFps, bt, Math.min(tt, Wt.fromFps * It.keepGain), dt)
            } else this.noGainFrom(Wt, bt, dt);
            return
          }
          case "up": {
            const jt = this.keptAfterDip(Wt.from),
              Dt = Yt(bt, jt && !qt, !0);
            if ("hold" === Dt && (Wt.maskedHolds += Kt ? 1 : 0, ++Wt.holds <= Tt.trialHoldWindows)) return;
            if ("rise" !== Dt) return Kt || "hold" === Dt && Wt.maskedHolds > 0 ? this.spoilTrial(Wt, tt, dt) : this.failTrialOf(Wt, tt, dt), void(this.climbed = Wt.fromClimbed);
            if (Wt.fpsSum += tt, Kt || (Wt.cleanJudged++, Wt.cleanFpsSum += tt), ++Wt.judged >= Tt.trialWindows) {
              const bt = Wt.cleanJudged > 0,
                qt = bt ? Wt.cleanFpsSum / Wt.cleanJudged : Wt.fpsSum / Wt.judged;
              if (jt && !this.probeBarMet(qt, Wt.baseFps)) return bt ? this.failTrialOf(Wt, tt, dt) : this.spoilTrial(Wt, tt, dt), void(this.climbed = Wt.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Wt.from,
                heldWindows: 0,
                below: Wt.fromClimbed
              }, this.lenientUpFps[this.step] = jt ? Wt.fpsSum / Wt.judged : 0, this.lenientUpAtMs[this.step] = dt, this.record(dt, tt, "up_kept")
            }
            return
          }
        }
      }
      watch(tt, jt, bt, dt, qt, Kt) {
        const Wt = this.climbed;
        null !== Wt && !dt && !qt && ++Wt.heldWindows >= Tt.heldWindows && (this.climbed = null, this.record(Kt, tt, "ED"), this.hooks.ED(this.step)), dt ? (this.dropRun += jt, this.dropRunFpsSum += tt * jt, this.dropRunMasked ||= qt, qt || (this.dropRunClean += jt, this.dropRunCleanFpsSum += tt * jt)) : this.resetDropRun(), "hold" !== bt && (this.cleanRun = "rise" === bt ? this.cleanRun + 1 : 0), dt ? this.probeQuiet = 0 : qt || this.probeQuiet++;
        const Dt = null !== this.climbed ? Tt : It;
        if (this.dropRun >= (this.dropRunMasked ? Dt.maskedWindows : Dt.dropWindows)) {
          const jt = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            bt = this.dropRunClean >= It.dropWindows && jt < this.noGainFps[this.step] * nt.heavierShare;
          this.resetDropRun();
          const dt = this.climbed;
          return void(null !== dt ? (this.failUp(this.step, dt.from, tt, Kt), this.climbed = dt.below) : this.step < this.lowest && (bt || this.waitOver(Kt)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: jt,
            early: !this.waitOver(Kt),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, jt, Kt, "down")))
        }
        const Qt = this.step - 1;
        Qt < 0 || Kt < this.upUntilMs[Qt] || (this.cleanRun >= (this.climbing ? Tt.climbWindows : Tt.cleanWindows) ? this.tryUp(tt, Kt, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= ot.windows && this.baseCount > 0 && Kt >= this.probeUntilMs[Qt] && this.tryUp(tt, Kt, "probe"))
      }
      tryUp(tt, jt, bt) {
        const dt = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: dt,
          probe: "probe" === bt,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, tt, jt, bt)
      }
      probeBarMet(tt, jt) {
        return 0 === this.probeShare || 0 === jt || tt >= Math.min(jt, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const tt = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((tt, jt) => tt - jt)),
          jt = tt.length >> 1;
        return 0 === tt.length ? 0 : tt.length % 2 === 1 ? tt[jt] : (tt[jt - 1] + tt[jt]) / 2
      }
      waitOver(tt) {
        return !(0 === this.step && null !== this.noGain && tt < this.noGain.untilMs) && tt >= this.downUntilMs[this.step]
      }
      keptAfterDip(tt) {
        return this.keptFps[tt] > 0
      }
      keepDown(tt, jt, bt, dt, qt) {
        this.watchAt(this.step), this.keptFps[this.step] = dt;
        const Kt = this.lenientUpFps[tt];
        Kt > 0 && qt - this.lenientUpAtMs[tt] < Tt.lenientFailMs && jt * Tt.recoverGain >= Kt && this.failTrial(tt, qt), this.downBackoffMs[tt] = 0, this.noGainFps[tt] = 0, this.record(qt, bt, "down_kept"), 0 === tt && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.tJ(this.step)
      }
      noGainFrom(tt, jt, bt) {
        var dt, qt;
        let {
          from: Kt,
          fromFps: Wt,
          early: Dt
        } = tt;
        const Qt = 0 === Kt ? null !== (dt = null === (qt = this.noGain) || void 0 === qt ? void 0 : qt.backoffMs) && void 0 !== dt ? dt : 0 : this.downBackoffMs[Kt],
          Ct = 0 === Qt ? ct : Dt ? Qt : Math.min(2 * Qt, st),
          Jt = Math.max(Wt, jt);
        this.downBackoffMs[Kt] = Ct, this.downUntilMs[Kt] = bt + Ct, this.noGainFps[Kt] = Jt, 0 === Kt && (this.noGain = {
          untilMs: bt + Ct,
          backoffMs: Ct,
          fps: Jt
        }, this.hooks.noGain(this.noGain)), this.watchAt(Kt), this.setStep(Kt, jt, bt, "no_gain")
      }
      spoilTrial(tt, jt, bt) {
        tt.probe && (this.probeUntilMs[this.step] = bt + Tt.failWaitsMs[0]), this.watchAt(tt.from), this.setStep(tt.from, jt, bt, "spoiled")
      }
      failTrialOf(tt, jt, bt) {
        if (!tt.probe) return void this.failUp(this.step, tt.from, jt, bt);
        const dt = Tt.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = bt + dt[Math.min(++this.probeFailures[this.step], dt.length) - 1], this.watchAt(tt.from), this.setStep(tt.from, jt, bt, "up_failed")
      }
      failUp(tt, jt, bt, dt) {
        this.failTrial(tt, dt), this.watchAt(jt), this.setStep(jt, bt, dt, "up_failed")
      }
      failTrial(tt, jt) {
        this.climbing = !1, this.lenientUpFps[tt] = 0;
        const bt = Tt.failWaitsMs;
        this.upUntilMs[tt] = jt + bt[Math.min(++this.upFailures[tt], bt.length) - 1], this.hooks.upFailed(tt)
      }
      watchAt(tt) {
        this.phase = {
          kind: "watch"
        }, this.climbed = tt === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(tt, jt, bt, dt) {
        const qt = tt !== this.step;
        qt && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = tt, this.record(bt, jt, dt), qt && (this.slowStartMs = -1, this.resized(bt), this.hooks.changed(tt))
      }
      record(tt, jt, bt) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: tt,
          step: this.step,
          fps: Math.round(10 * jt) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: bt
        })
      }
    }
    var et = bt(35394),
      Ut = bt(4022),
      Gt = bt(4371),
      xt = bt(35396);
    const ht = "autoGraphics",
      Zt = "autoGraphicsProbe",
      Pt = 6048e5,
      ut = "startScale";

    function gt() {
      return (0, Qt.I)(qt.e.get("clientEscMenuOptions").pixelScale) * (0, Qt.E)()
    }

    function Xt() {
      return (0, Qt.p)(gt())
    }
    let Et = null;

    function Ft() {
      if (null === Et) {
        const tt = new URLSearchParams(window.location.search).get("stepProbe"),
          jt = Number(null !== tt && void 0 !== tt ? tt : ""),
          {
            keepShare: bt,
            weakKeepShare: dt
          } = Ct.b.probe;
        Et = 1 === jt ? (0, Ut.e)() ? dt : bt : jt > .5 && jt < 1 ? jt : 0, null !== tt && 0 !== jt && 0 === Et && console.warn(`?stepProbe=${tt} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return Et
    }

    function yt() {
      return Ft() > 0 ? Zt : ht
    }

    function Lt() {
      const tt = Jt.f.getItem(yt());
      return "object" !== typeof tt || null === tt || "string" !== typeof tt.gpu ? null : tt
    }

    function kt(tt) {
      return {
        untilEpochMs: Date.now() + (tt.untilMs - performance.now()),
        backoffMs: tt.backoffMs,
        fps: tt.fps
      }
    }

    function ft(tt) {
      return void 0 === tt || "number" !== typeof tt.fps ? null : {
        untilMs: performance.now() + (tt.untilEpochMs - Date.now()),
        backoffMs: tt.backoffMs,
        fps: tt.fps
      }
    }
    let wt = null;

    function At() {
      if (null === wt) {
        const tt = new URLSearchParams(window.location.search).get("msaa");
        wt = qt.e.get("clientEscMenuOptions").antiAliasing && ("0" === tt || "1" !== tt && !(0, Dt.c)("antiAliasing") && (0, Ut.e)())
      }
      return wt
    }

    function tj(tt) {
      const jt = "number" === typeof tt ? Date.now() - tt : -1;
      return jt >= 0 && jt < Pt
    }
    let jj = null;

    function bj() {
      return jj ??= (0, Kt.getDeviceDefaultPixelScale)(), dj(jj)
    }

    function dj(tt) {
      const jt = qt.e.get("clientEscMenuOptions");
      return jt.pixelSmoothing && !(0, Dt.c)("pixelScale") && jt.pixelScale === tt
    }
    let qj = null,
      Kj = 0;

    function Wj() {
      if (null === qj || Kj !== gt()) {
        var tt;
        Kj = gt();
        const jt = Number(null !== (tt = new URLSearchParams(window.location.search).get(ut)) && void 0 !== tt ? tt : ""),
          bt = Xt();
        if (jt > 0 && jt <= 1) qj = (0, Qt.y)(bt, bt[0] / jt);
        else {
          const tt = Lt(),
            jt = Dj(bt, gt()),
            dt = !(0, Ut.h)() && tj(null === tt || void 0 === tt ? void 0 : tt.heldAt) && (null === tt || void 0 === tt ? void 0 : tt.heldTarget) === gt() ? null === tt || void 0 === tt ? void 0 : tt.heldN : void 0;
          qj = "number" === typeof dt ? Math.min(jt, (0, Qt.y)(bt, dt)) : jt
        }
      }
      return qj
    }

    function Dj(tt, jt) {
      return (0, Qt.y)(tt, (0, Qt.B)(jt))
    }

    function aj(tt, jt, bt) {
      const dt = tt.length - 1;
      return !(0, Kt.isMobile)() || Ft() > 0 && (0, Ut.e)() ? dt : Math.min(dt, Math.max(bt, Dj(tt, jt) + Ct.b.pixels.mobileRungsBelowStart))
    }

    function Qj(tt, jt) {
      var bt;
      const dt = jt.indexOf(null !== (bt = tt.failedUpN) && void 0 !== bt ? bt : -1);
      return dt >= 0 && tj(tt.failedUpAt) ? {
        step: dt,
        untilMs: performance.now() + Ct.b.stepUp.failWaitsMs[0]
      } : null
    }
    let Cj = null,
      Jj = !1,
      Vj = "";
    const pj = new Set;

    function Ij() {
      for (const tt of pj) tt()
    }

    function Tj() {
      return Jj ? null : (Yj(), null === Cj ? (null !== jj || null !== (0, Kt.peekGpuVendor)() ? bj() : dj(1)) ? Wj() : null : bj() ? Cj.currentStep() : null)
    }

    function nj() {
      const tt = Tj();
      if (null === tt) return null;
      const jt = Xt(),
        bt = jt[Math.min(tt, jt.length - 1)];
      return bt === oj() ? null : bt
    }

    function oj() {
      return (0, Qt.u)(qt.e.get("clientEscMenuOptions").pixelScale, (0, Qt.E)())
    }

    function rj() {
      return null !== Cj && null !== nj()
    }

    function ij() {
      if (null === Cj) return !1;
      const tt = nj();
      return null !== tt && tt > oj()
    }

    function Rj(tt) {
      return pj.add(tt), () => {
        pj.delete(tt)
      }
    }

    function zj(tt, jt, bt) {
      var qt;
      if (null !== Cj || Jj || (0, Ut.h)()) return;
      const Kt = (0, et.b)(tt, jt, bt);
      null !== Kt && ((0, Ut.k)(Kt.vendor), "" !== Kt.renderer && (0, dt.o)(Kt.vendor, Kt.renderer)), Vj = `${tt}:${(null===Kt||void 0===Kt?void 0:Kt.renderer)||(null===Kt||void 0===Kt?void 0:Kt.vendor)||""}`, (null === (qt = Lt()) || void 0 === qt ? void 0 : qt.gpu) !== Vj && (Jt.f.setItem(yt(), {
        gpu: Vj
      }), qj = null), Bj(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var tt;
          null === (tt = Cj) || void 0 === tt || tt.hidden()
        } catch (jt) {
          sj(), console.error("The quality steps stopped", jt)
        }
      }))
    }
    let lj = 0;

    function Bj() {
      var tt;
      const jt = null !== (tt = Lt()) && void 0 !== tt ? tt : {
          gpu: Vj
        },
        bt = Xt();
      lj = gt();
      const dt = Wj();
      Cj = new mt({
          changed: Ij,
          tJ: () => {
            Nj({
              heldN: void 0
            })
          },
          ED: tt => {
            var jt;
            const bt = Xt()[tt],
              dt = {
                heldN: bt,
                heldAt: Date.now(),
                heldTarget: gt()
              };
            (null === (jt = Lt()) || void 0 === jt ? void 0 : jt.failedUpN) === bt && (dt.failedUpN = void 0), Nj(dt)
          },
          upFailed: tt => {
            Nj({
              failedUpN: Xt()[tt],
              failedUpAt: Date.now()
            })
          },
          noGain: tt => {
            Nj({
              noGain: null === tt ? void 0 : kt(tt)
            })
          }
        }, {
          lowest: aj(bt, lj, dt),
          startStep: dt,
          noGain: ft(jt.noGain),
          upWait: Qj(jt, bt),
          probeShare: Ft()
        }),
        function(tt) {
          const jt = {
            get step() {
              return tt.currentStep()
            },
            get n() {
              var tt;
              return null !== (tt = nj()) && void 0 !== tt ? tt : oj()
            },
            get scale() {
              var tt;
              return Xt()[0] / (null !== (tt = nj()) && void 0 !== tt ? tt : oj())
            },
            get msaaOff() {
              return At()
            },
            get probeShare() {
              return Ft()
            },
            log: tt.log,
            windows: tt.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: jt,
            configurable: !0
          })
        }(Cj), Ij()
    }

    function Yj() {
      null !== Cj && gt() !== lj && (qj = null, Bj())
    }

    function Nj(tt) {
      Jt.f.setItem(yt(), {
        ...Lt(),
        ...tt,
        gpu: Vj
      })
    }
    let vj = 0,
      Oj = 0,
      Sj = 0,
      Mj = !1;

    function Hj() {
      vj++
    }

    function cj(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Yj(), null !== Cj && (tt - Sj >= 1e3 && (Mj = vj - Oj > Ct.b.sceneChange.meshesPerSecond, Oj = vj, Sj = tt), xt.b.isHeld() || Gt.e.isHeld() ? Cj.paused(tt) : Cj.frame(tt, jt, bt && !document.hidden && bj(), Mj || dt > 0 || (0, Wt.u)()))
    }

    function sj() {
      if (!Jj) {
        Jj = !0, null !== Cj && (Cj = null, Nj({
          noGain: void 0
        }));
        try {
          Ij()
        } catch (tt) {
          console.error("The quality steps' resize to the player's n failed", tt)
        }
      }
    }

    function mj() {
      var tt;
      null === (tt = Cj) || void 0 === tt || tt.resized(performance.now())
    }
  },
  35394: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt
    });
    var dt = bt(75),
      qt = bt(108);

    function Kt(tt, jt, bt) {
      if ("webgpu" === tt) return bt ? ((0, dt.seedGpuVendor)(bt), {
        vendor: bt,
        renderer: ""
      }) : null;
      try {
        const bt = "webgl" === tt ? jt.getContext("webgl2") : jt.getContext("webgl");
        "webgl" === tt && bt && (0, qt.w)(bt);
        const Kt = null === bt || void 0 === bt ? void 0 : bt.getExtension("WEBGL_debug_renderer_info");
        if (bt && Kt) {
          const tt = String(bt.getParameter(Kt.UNMASKED_VENDOR_WEBGL)),
            jt = String(bt.getParameter(Kt.UNMASKED_RENDERER_WEBGL));
          return (0, dt.seedGpuVendor)(tt), (0, qt.B)(tt, jt), {
            vendor: tt,
            renderer: jt
          }
        }
        bt && (0, qt.B)(String(bt.getParameter(bt.VENDOR)), String(bt.getParameter(bt.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);