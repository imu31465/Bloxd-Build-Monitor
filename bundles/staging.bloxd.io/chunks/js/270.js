export const id = 270;
export const ids = [270];
export const modules = {
  38046: (pp, op, gp) => {
    gp.d(op, {
      d: () => bo,
      h: () => Wo,
      i: () => No,
      l: () => Ko,
      n: () => og,
      p: () => ko,
      r: () => Xo,
      t: () => mo,
      v: () => Go,
      z: () => pg,
      C: () => co
    });
    var Zp = gp(976),
      Tp = gp(18),
      zp = gp(106),
      Op = gp(2147),
      Dp = gp(6613),
      ap = gp(5707),
      Bp = gp(5716),
      Ip = gp(5840),
      lp = gp(5832),
      bp = gp(33);
    const {
      windows: jp,
      target: qp,
      stepDown: Cp,
      stepUp: ip,
      noGain: Up,
      probe: rp
    } = Bp.d, dp = 1e3 / 60 * 1.08, Vp = 1e3 / 55, vp = 1e3 / 45, Sp = 1e3 / 30 * .92, Rp = 1e3 / 30 * 1.08;
    class Fp {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(pp, op) {
        const gp = pp - this.lastMs;
        this.lastMs = pp;
        const Zp = function(pp) {
          if (pp <= 0 || pp > 100) return -1;
          if (pp <= dp) return 0;
          if (pp >= Vp && pp <= vp) return 1;
          return pp >= Sp && pp <= Rp ? 2 : -1
        }(gp);
        0 === Zp && 2 === this.runBand && op && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Zp !== this.runBand && (this.runBand = Zp, this.runLength = 0), Zp < 0 || ++this.runLength < 3 || (0 === Zp ? this.votes60++ : 1 === Zp ? (this.votesMid++, this.sumMidMs += gp) : (this.votes30++, op && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Ap(pp, op, gp) {
      const {
        fast: Zp,
        masked: Tp,
        longFrame: zp,
        paced: Op
      } = pp;
      return !zp && (Zp && !Op || op) ? Tp && !gp ? "hold" : "rise" : Tp ? pp.dropping ? "break" : "hold" : (zp ? Zp || op : Zp && !gp) ? "hold" : "break"
    }
    const yp = jp.windowMs,
      sp = jp.settleMs,
      Jp = jp.graceMs,
      Lp = jp.minIntervals,
      kp = 1e3 * Lp / yp,
      Mp = Math.floor(1e4 / yp),
      np = Up.backoffMs,
      Xp = Up.maxMs;
    class mp {
      constructor(pp, op) {
        let {
          lowest: gp,
          startStep: Zp = 0,
          noGain: Tp = null,
          storesNoGain: zp = !0,
          upWait: Op = null,
          probeShare: Dp = 0,
          fpsCap: ap = null
        } = op;
        this.hooks = pp, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(rp.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Fp, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(qp.maxFps, null !== ap && void 0 !== ap ? ap : qp.maxFps), this.lastTargetFps = this.maxFps, this.lowest = gp, this.probeShare = Dp, this.step = Math.min(Zp, gp), this.storesNoGain = zp, this.noGain = zp ? Tp : null, this.climbing = this.step > 0;
        const Bp = gp + 1;
        this.downUntilMs = new Array(Bp).fill(0), this.downBackoffMs = new Array(Bp).fill(0), this.noGainFps = new Array(Bp).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(Bp).fill(0), this.lenientUpFps = new Array(Bp).fill(0), this.lenientUpAtMs = new Array(Bp).fill(0), this.upFailures = new Array(Bp).fill(0), this.upUntilMs = new Array(Bp).fill(0), this.probeFailures = new Array(Bp).fill(0), this.probeUntilMs = new Array(Bp).fill(0), null !== Op && Op.step >= 0 && Op.step < Bp && (this.upUntilMs[Op.step] = Op.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(pp, gp && !Zp), !gp) return void this.leave(pp);
        const Tp = pp - this.lastFrameMs,
          zp = this.resizeStall(pp);
        if (Tp > 2e3 && !zp && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = pp, this.quietUntilMs = Math.max(this.quietUntilMs, pp + Jp), this.graceUntilMs = pp + Jp, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Tp > 500 && (this.hitch(pp), zp && (this.slowStartMs = -1)), this.lastFrameMs = pp, pp >= this.quietUntilMs && this.countWindow(pp, op, Zp) || op && pp >= this.graceUntilMs && this.countSlow(pp, Zp)
      }
      countWindow(pp, op, gp) {
        if (this.windowStartMs < 0) return !!op && (this.windowStartMs = pp, this.lastDrawnMs = pp, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = gp, !1);
        if (this.windowMasked ||= gp, !op) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, pp - this.lastDrawnMs), this.lastDrawnMs = pp;
        const Zp = pp - this.windowStartMs;
        if (Zp < yp) return !1;
        const Tp = this.windowIntervals,
          zp = 1e3 * Tp / Zp,
          Op = this.windowHeld,
          Dp = this.windowMaxIntervalMs,
          ap = this.windowMasked;
        if (this.windowStartMs = -1, Tp < Lp) return !1;
        this.slowStartMs = -1;
        const Bp = this.targetFps();
        return this.decide(zp, 1, {
          fast: zp >= Bp * qp.cleanShare,
          dropping: zp < Bp * qp.dropShare,
          masked: ap,
          longFrame: Dp > qp.cleanMaxIntervalMs,
          paced: Op > qp.maxHeldFrames && zp < .999 * Bp
        }, pp), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(pp, op) {
        if (this.slowStartMs < 0) return this.slowStartMs = pp, this.slowIntervals = 0, void(this.slowMasked = op);
        this.slowMasked ||= op, this.slowIntervals++;
        const gp = pp - this.slowStartMs;
        if (gp < 1e4) return;
        const Zp = 1e3 * this.slowIntervals / gp,
          Tp = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(pp, op), Zp < kp && (this.windowStartMs = -1, this.decide(Zp, Mp, {
          fast: !1,
          dropping: !0,
          masked: Tp,
          longFrame: !1,
          paced: !1
        }, pp))
      }
      resizeStall(pp) {
        return this.lastFrameMs - this.resizedMs <= sp && pp - this.lastFrameMs <= 15e3
      }
      paused(pp) {
        this.refresh.frame(pp, !1), pp - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, pp + Jp), this.graceUntilMs = pp + Jp), this.lastFrameMs = pp, this.slowStartMs = -1, this.hitch(pp)
      }
      resized(pp) {
        this.resizedMs = pp, this.hitch(pp)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(pp) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(pp))
      }
      hitch(pp) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, pp + sp)
      }
      left(pp) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const op = this.phase;
        "watch" !== op.kind && (this.phase = {
          kind: "watch"
        }, "down" === op.kind && (this.downUntilMs[op.from] = pp + np, this.noGainFps[op.from] = 0, 0 === op.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, pp + np)
        })), this.setStep(op.from, 0, pp, "left"), "up" === op.kind && (this.climbed = op.fromClimbed))
      }
      decide(pp, op, gp, Zp) {
        const {
          dropping: Tp,
          masked: zp
        } = gp;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Zp,
          step: this.step,
          fps: Math.round(10 * pp) / 10,
          windows: op,
          masked: zp,
          dropping: Tp
        });
        const Op = this.phase;
        switch (Op.kind) {
          case "watch": {
            zp || 1 !== op || (this.baseFps[this.baseNext] = pp, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Op = !Tp && this.keptAfterDip(this.step) && pp >= this.keptFps[this.step] * ip.recoverGain;
            return void this.watch(pp, op, Ap(gp, Op, !1), Tp, zp, Zp)
          }
          case "down": {
            if (Op.judged += op, Op.fpsSum += pp * op, Op.minFps = Math.min(Op.minFps, pp), zp || (Op.clean += op, Op.cleanFpsSum += pp * op, Op.cleanMinFps = Math.min(Op.cleanMinFps, pp)), Op.judged < Cp.judgeWindows) return;
            const gp = Op.clean > 0 ? Op.cleanFpsSum / Op.clean : Op.fpsSum / Op.judged;
            if (gp >= Op.fromFps * Cp.keepGain) {
              const pp = Op.clean > 0 ? Op.cleanMinFps : Op.minFps;
              this.keepDown(Op.from, Op.fromFps, gp, Math.min(pp, Op.fromFps * Cp.keepGain), Zp)
            } else this.noGainFrom(Op, gp, Zp);
            return
          }
          case "up": {
            const op = this.keptAfterDip(Op.from),
              Dp = Ap(gp, op && !Tp, !0);
            if ("hold" === Dp && (Op.maskedHolds += zp ? 1 : 0, ++Op.holds <= ip.trialHoldWindows)) return;
            if ("rise" !== Dp) return zp || "hold" === Dp && Op.maskedHolds > 0 ? this.spoilTrial(Op, pp, Zp) : this.failTrialOf(Op, pp, Zp), void(this.climbed = Op.fromClimbed);
            if (Op.fpsSum += pp, zp || (Op.cleanJudged++, Op.cleanFpsSum += pp), ++Op.judged >= ip.trialWindows) {
              const gp = Op.cleanJudged > 0,
                Tp = gp ? Op.cleanFpsSum / Op.cleanJudged : Op.fpsSum / Op.judged;
              if (op && !this.probeBarMet(Tp, Op.baseFps)) return gp ? this.failTrialOf(Op, pp, Zp) : this.spoilTrial(Op, pp, Zp), void(this.climbed = Op.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Op.from,
                heldWindows: 0,
                below: Op.fromClimbed
              }, this.lenientUpFps[this.step] = op ? Op.fpsSum / Op.judged : 0, this.lenientUpAtMs[this.step] = Zp, this.record(Zp, pp, "up_kept")
            }
            return
          }
        }
      }
      watch(pp, op, gp, Zp, Tp, zp) {
        const Op = this.climbed;
        null !== Op && !Zp && !Tp && ++Op.heldWindows >= ip.heldWindows && (this.climbed = null, this.record(zp, pp, "held"), this.hooks.held(this.step)), Zp ? (this.dropRun += op, this.dropRunFpsSum += pp * op, this.dropRunMasked ||= Tp, Tp || (this.dropRunClean += op, this.dropRunCleanFpsSum += pp * op)) : this.resetDropRun(), "hold" !== gp && (this.cleanRun = "rise" === gp ? this.cleanRun + 1 : 0), Zp ? this.probeQuiet = 0 : Tp || this.probeQuiet++;
        const Dp = null !== this.climbed ? ip : Cp;
        if (this.dropRun >= (this.dropRunMasked ? Dp.maskedWindows : Dp.dropWindows)) {
          const op = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            gp = this.dropRunClean >= Cp.dropWindows && op < this.noGainFps[this.step] * Up.heavierShare;
          this.resetDropRun();
          const Zp = this.climbed;
          return void(null !== Zp ? (this.failUp(this.step, Zp.from, pp, zp), this.climbed = Zp.below) : this.step < this.lowest && (gp || this.waitOver(zp)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: op,
            early: !this.waitOver(zp),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, op, zp, "down")))
        }
        const ap = this.step - 1;
        ap < 0 || zp < this.upUntilMs[ap] || (this.cleanRun >= (this.climbing ? ip.climbWindows : ip.cleanWindows) ? this.tryUp(pp, zp, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= rp.windows && this.baseCount > 0 && zp >= this.probeUntilMs[ap] && this.tryUp(pp, zp, "probe"))
      }
      tryUp(pp, op, gp) {
        const Zp = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Zp,
          probe: "probe" === gp,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, pp, op, gp)
      }
      probeBarMet(pp, op) {
        return 0 === this.probeShare || 0 === op || pp >= Math.min(op, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const pp = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((pp, op) => pp - op)),
          op = pp.length >> 1;
        return 0 === pp.length ? 0 : pp.length % 2 === 1 ? pp[op] : (pp[op - 1] + pp[op]) / 2
      }
      waitOver(pp) {
        return !(0 === this.step && null !== this.noGain && pp < this.noGain.untilMs) && pp >= this.downUntilMs[this.step]
      }
      keptAfterDip(pp) {
        return this.keptFps[pp] > 0
      }
      keepDown(pp, op, gp, Zp, Tp) {
        this.watchAt(this.step), this.keptFps[this.step] = Zp;
        const zp = this.lenientUpFps[pp];
        zp > 0 && Tp - this.lenientUpAtMs[pp] < ip.lenientFailMs && op * ip.recoverGain >= zp && this.failTrial(pp, Tp), this.downBackoffMs[pp] = 0, this.noGainFps[pp] = 0, this.record(Tp, gp, "down_kept"), 0 === pp && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Ol(this.step)
      }
      noGainFrom(pp, op, gp) {
        var Zp, Tp;
        let {
          from: zp,
          fromFps: Op,
          early: Dp
        } = pp;
        const ap = 0 === zp && this.storesNoGain,
          Bp = ap ? null !== (Zp = null === (Tp = this.noGain) || void 0 === Tp ? void 0 : Tp.backoffMs) && void 0 !== Zp ? Zp : 0 : this.downBackoffMs[zp],
          Ip = 0 === Bp ? np : Dp ? Bp : Math.min(2 * Bp, Xp),
          lp = Math.max(Op, op);
        this.downBackoffMs[zp] = Ip, this.downUntilMs[zp] = gp + Ip, this.noGainFps[zp] = lp, ap && (this.noGain = {
          untilMs: gp + Ip,
          backoffMs: Ip,
          fps: lp
        }, this.hooks.noGain(this.noGain)), this.watchAt(zp), this.setStep(zp, op, gp, "no_gain")
      }
      spoilTrial(pp, op, gp) {
        pp.probe && (this.probeUntilMs[this.step] = gp + ip.failWaitsMs[0]), this.watchAt(pp.from), this.setStep(pp.from, op, gp, "spoiled")
      }
      failTrialOf(pp, op, gp) {
        if (!pp.probe) return void this.failUp(this.step, pp.from, op, gp);
        const Zp = ip.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = gp + Zp[Math.min(++this.probeFailures[this.step], Zp.length) - 1], this.watchAt(pp.from), this.setStep(pp.from, op, gp, "up_failed")
      }
      failUp(pp, op, gp, Zp) {
        this.failTrial(pp, Zp), this.watchAt(op), this.setStep(op, gp, Zp, "up_failed")
      }
      failTrial(pp, op) {
        this.climbing = !1, this.lenientUpFps[pp] = 0;
        const gp = ip.failWaitsMs;
        this.upUntilMs[pp] = op + gp[Math.min(++this.upFailures[pp], gp.length) - 1], this.hooks.upFailed(pp)
      }
      watchAt(pp) {
        this.phase = {
          kind: "watch"
        }, this.climbed = pp === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(pp, op, gp, Zp) {
        const Tp = pp !== this.step;
        Tp && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = pp, this.record(gp, op, Zp), Tp && (this.slowStartMs = -1, this.resized(gp), this.hooks.changed(pp, this.log[this.log.length - 1]))
      }
      record(pp, op, gp) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: pp,
          step: this.step,
          fps: Math.round(10 * op) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: gp
        })
      }
    }
    var Wp = gp(1017),
      cp = gp(878);
    const Gp = ["target", "chosen", "stopped"];
    const wp = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function Pp(pp) {
      var op;
      const gp = Math.floor(pp + 1e-6),
        Zp = null !== (op = wp[gp]) && void 0 !== op ? op : "many";
      return pp - gp < .001 ? Zp : `${Zp} plus`
    }

    function Hp(pp) {
      let {
        fps: op,
        targetFps: gp
      } = pp;
      if (null === op || null === gp || gp <= 0) return "fps unread";
      const {
        cleanShare: Zp,
        dropShare: Tp
      } = Bp.d.target;
      return op >= gp * Zp ? "fps at target" : op < gp * Tp ? "fps dropping" : "fps near target"
    }

    function Yp(pp) {
      let {
        dpr: op,
        displayScale: gp
      } = pp;
      return null === gp ? "display scale none" : Math.abs(op - gp) < .001 ? "display scale same" : "display scale zoomed"
    }

    function xp() {
      var pp, op;
      if ("undefined" === typeof document) return !1;
      const gp = document;
      return null !== (null !== (pp = null !== (op = gp.fullscreenElement) && void 0 !== op ? op : gp.webkitFullscreenElement) && void 0 !== pp ? pp : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const Qp = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(pp) {
        const op = !Gp.includes(pp);
        return !(this.sent.has(pp) || op && this.governorSent >= 3) && (this.sent.add(pp), op && this.governorSent++, !0)
      }
    };
    var Ep = gp(38054),
      hp = gp(3075),
      tp = gp(5904),
      ep = gp(6596);
    const fp = "autoGraphics",
      Kp = "autoGraphicsProbe",
      Np = 6048e5,
      po = "startScale";

    function oo() {
      return (0, ap.I)(Tp.b.get("clientEscMenuOptions").pixelScale) * (0, ap.F)()
    }

    function go() {
      const pp = oo(),
        op = (0, ap.n)(pp);
      return (0, lp.c)() ? function(pp, op) {
        const gp = vo(pp, op) + 1;
        return pp.slice(gp < pp.length ? gp : 0)
      }(op, pp) : null === (0, lp.f)() ? op : op.slice(vo(op, pp))
    }
    let Zo = null;

    function To() {
      if (null === Zo) {
        const pp = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: op,
            weakKeepShare: gp
          } = Bp.d.probe;
        if (null === pp) Zo = {
          share: (0, Ip.c)() ? gp : 0,
          byUrl: !1
        };
        else {
          const Zp = Number(pp),
            Tp = 1 === Zp ? (0, hp.f)() ? gp : op : Zp > .5 && Zp < 1 ? Zp : 0;
          0 !== Zp && 0 === Tp && console.warn(`?stepProbe=${pp} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Zo = {
            share: Tp,
            byUrl: Tp > 0
          }
        }
      }
      return Zo
    }

    function zo() {
      return To().share
    }

    function Oo() {
      return To().byUrl ? Kp : fp
    }

    function Do() {
      const pp = bp.j.getItem(Oo());
      return "object" !== typeof pp || null === pp || "string" !== typeof pp.gpu ? null : pp
    }

    function ao(pp) {
      return {
        untilEpochMs: Date.now() + (pp.untilMs - performance.now()),
        backoffMs: pp.backoffMs,
        fps: pp.fps
      }
    }

    function Bo(pp) {
      return void 0 === pp || "number" !== typeof pp.fps ? null : {
        untilMs: performance.now() + (pp.untilEpochMs - Date.now()),
        backoffMs: pp.backoffMs,
        fps: pp.fps
      }
    }
    let Io = null;

    function bo() {
      if (null === Io) {
        const pp = new URLSearchParams(window.location.search).get("msaa");
        Io = Tp.b.get("clientEscMenuOptions").antiAliasing && ("0" === pp || "1" !== pp && !(0, Dp.e)("antiAliasing") && (0, hp.f)())
      }
      return Io
    }

    function jo(pp) {
      const op = "number" === typeof pp ? Date.now() - pp : -1;
      return op >= 0 && op < Np
    }
    let qo = null;

    function Co() {
      return qo ??= (0, zp.getDeviceDefaultPixelScale)(), io(qo)
    }

    function io(pp) {
      const op = Tp.b.get("clientEscMenuOptions");
      return op.pixelSmoothing && !(0, Dp.e)("pixelScale") && op.pixelScale === pp
    }
    let Uo = null,
      ro = 0;

    function Vo() {
      if (null === Uo || ro !== oo()) {
        var pp;
        ro = oo();
        const op = Number(null !== (pp = new URLSearchParams(window.location.search).get(po)) && void 0 !== pp ? pp : ""),
          gp = go();
        if (op > 0 && op <= 1) Uo = (0, ap.y)(gp, gp[0] / op);
        else {
          const pp = Do(),
            op = vo(gp, oo()),
            Zp = !(0, hp.k)() && jo(null === pp || void 0 === pp ? void 0 : pp.heldAt) && (null === pp || void 0 === pp ? void 0 : pp.heldTarget) === oo() ? null === pp || void 0 === pp ? void 0 : pp.heldN : void 0;
          Uo = "number" === typeof Zp ? Math.min(op, (0, ap.y)(gp, Zp)) : op
        }
      }
      return Uo
    }

    function vo(pp, op) {
      return (0, ap.y)(pp, (0, ap.B)(op))
    }

    function So(pp, op, gp) {
      const Zp = pp.length - 1,
        Tp = vo(pp, op);
      if (!(0, zp.isMobile)()) {
        const op = pp[Tp] * Bp.d.pixels.desktopCeilingRatio - 1e-9;
        let zp = Tp;
        for (; zp < Zp && pp[zp + 1] < op;) zp++;
        return Math.max(gp, zp)
      }
      return zo() > 0 && ((0, hp.f)() || (0, Ip.c)()) ? Zp : Math.min(Zp, Math.max(gp, Tp + Bp.d.pixels.mobileRungsBelowStart))
    }

    function Ro(pp, op) {
      var gp;
      const Zp = op.indexOf(null !== (gp = pp.failedUpN) && void 0 !== gp ? gp : -1);
      return Zp >= 0 && jo(pp.failedUpAt) ? {
        step: Zp,
        untilMs: performance.now() + Bp.d.stepUp.failWaitsMs[0]
      } : null
    }
    let Fo = null,
      Ao = !1,
      yo = "";
    const so = new Set;

    function Jo() {
      for (const pp of so) pp()
    }

    function Lo() {
      return Ao ? null : (uo(), null === Fo ? (null !== qo || null !== (0, zp.peekGpuVendor)() ? Co() : io(1)) ? Vo() : null : Co() ? Fo.currentStep() : null)
    }

    function ko() {
      const pp = Lo();
      if (null === pp) return null;
      const op = go(),
        gp = op[Math.min(pp, op.length - 1)];
      return gp === Mo() ? null : gp
    }

    function Mo() {
      return (0, ap.s)(Tp.b.get("clientEscMenuOptions").pixelScale, (0, ap.F)())
    }

    function no() {
      if (!(0, lp.c)()) return Mo();
      const pp = go();
      return pp[vo(pp, oo())]
    }

    function Xo() {
      const pp = null === Fo ? null : ko();
      return null !== pp && pp !== no()
    }

    function mo() {
      const pp = null === Fo ? null : ko();
      return null !== pp && pp > no()
    }

    function Wo() {
      Jo(), Qo("chosen", xo())
    }

    function co(pp) {
      return so.add(pp), () => {
        so.delete(pp)
      }
    }

    function Go(pp, op, gp) {
      var Tp;
      if (null !== Fo || Ao || (0, hp.k)()) return;
      const zp = (0, Ep.c)(pp, op, gp);
      null !== zp && ((0, hp.o)(zp.vendor), "" !== zp.renderer && (0, Zp.B)(zp.vendor, zp.renderer)), yo = `${pp}:${(null===zp||void 0===zp?void 0:zp.renderer)||(null===zp||void 0===zp?void 0:zp.vendor)||""}`, (null === (Tp = Do()) || void 0 === Tp ? void 0 : Tp.gpu) !== yo && (bp.j.setItem(Oo(), {
        gpu: yo
      }), Uo = null), Ho(), Yo.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var pp;
          null === (pp = Fo) || void 0 === pp || pp.hidden()
        } catch (op) {
          pg(), console.error("The quality steps stopped", op)
        }
      }))
    }
    let wo = 0,
      Po = !0;

    function Ho() {
      var pp;
      const op = null !== (pp = Do()) && void 0 !== pp ? pp : {
          gpu: yo
        },
        gp = go();
      wo = oo();
      const Zp = Vo();
      Po = gp[0] === (0, ap.n)(wo)[0] && null === (0, lp.f)(), Fo = new mp({
          changed: (pp, op) => {
            Jo(), Qo(op.why, {
              fps: "left" === op.why ? null : op.fps,
              targetFps: op.targetFps
            })
          },
          Ol: () => {
            Eo({
              heldN: void 0
            })
          },
          held: pp => {
            var op;
            const gp = go()[pp],
              Zp = {
                heldN: gp,
                heldAt: Date.now(),
                heldTarget: oo()
              };
            (null === (op = Do()) || void 0 === op ? void 0 : op.failedUpN) === gp && (Zp.failedUpN = void 0), Eo(Zp)
          },
          upFailed: pp => {
            Eo({
              failedUpN: go()[pp],
              failedUpAt: Date.now()
            })
          },
          noGain: pp => {
            Eo({
              noGain: null === pp ? void 0 : ao(pp)
            })
          }
        }, {
          lowest: So(gp, wo, Zp),
          startStep: Zp,
          noGain: Po ? Bo(op.noGain) : null,
          storesNoGain: Po,
          upWait: Ro(op, gp),
          probeShare: zo(),
          fpsCap: (0, lp.f)()
        }),
        function(pp) {
          const op = {
            get step() {
              return pp.currentStep()
            },
            get n() {
              var pp;
              return null !== (pp = ko()) && void 0 !== pp ? pp : Mo()
            },
            get scale() {
              var pp;
              return (0, ap.n)(oo())[0] / (null !== (pp = ko()) && void 0 !== pp ? pp : Mo())
            },
            get msaaOff() {
              return bo()
            },
            get probeShare() {
              return zo()
            },
            log: pp.log,
            windows: pp.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: op,
            configurable: !0
          })
        }(Fo), Jo()
    }

    function uo() {
      if (null !== Fo && oo() !== wo) {
        const pp = xo();
        Uo = null, Ho(), Qo("target", pp)
      }
    }
    const Yo = new class {
      constructor(pp, op) {
        this.send = pp, this.read = op, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(pp, op) {
        const gp = this.last;
        null !== gp && this.guarded((() => {
          const Zp = this.read();
          if (Zp.n !== gp.n || Zp.target !== gp.target) {
            const Tp = "target" === pp && Zp.pixelScale !== gp.pixelScale ? "chosen" : pp;
            this.send({
              fromN: gp.n,
              toN: Zp.n,
              fromTarget: gp.target,
              toTarget: Zp.target,
              pixelScale: Zp.pixelScale,
              why: Tp,
              ...op
            })
          }
          this.last = Zp
        }))
      }
      guarded(pp) {
        try {
          pp()
        } catch (op) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", op)
        }
      }
    }((function(pp) {
      try {
        if (!Qp.take(pp.why)) return;
        const op = function(pp) {
            var op;
            return {
              ...pp,
              dpr: (0, ap.k)(),
              displayScale: null !== (op = (0, Wp.e)()) && void 0 !== op ? op : null,
              fullscreen: xp(),
              iframe: (0, cp.f)(),
              pageMs: performance.now()
            }
          }(pp),
          Zp = function(pp) {
            const {
              fromN: op,
              toN: gp,
              why: Zp,
              fullscreen: Tp,
              iframe: zp
            } = pp;
            return [`pixel n ${Pp(op)} to ${Pp(gp)}`, Zp, Hp(pp), Yp(pp), "fullscreen " + (Tp ? "yes" : "no"), "iframe " + (zp ? "yes" : "no")].join(", ")
          }(op),
          Tp = function(pp) {
            return {
              why: pp.why,
              fps: null === pp.fps ? "unread" : "read",
              displayScale: null === pp.displayScale ? "none" : "measured",
              fullscreen: String(pp.fullscreen),
              iframe: String(pp.iframe)
            }
          }(op),
          zp = function(pp) {
            const op = {
              fromN: pp.fromN,
              toN: pp.toN,
              fromTarget: pp.fromTarget,
              toTarget: pp.toTarget,
              pixelScale: pp.pixelScale,
              dpr: pp.dpr,
              pageMinutes: Math.round(pp.pageMs / 6e4 * 100) / 100
            };
            return null !== pp.fps && (op.fps = pp.fps), null !== pp.targetFps && (op.targetFps = pp.targetFps), null !== pp.displayScale && (op.displayScale = pp.displayScale), op
          }(op);
        Promise.all([gp.e(104), gp.e(119), gp.e(292), gp.e(158), gp.e(179)]).then((() => gp(40864))).then((pp => {
          let {
            reportPixelNChange: gp
          } = pp;
          gp(op.why, Zp, Tp, zp)
        })).catch((pp => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", pp)
        }))
      } catch (op) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", op)
      }
    }), (() => {
      var pp;
      const op = (0, ap.I)(Tp.b.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (pp = ko()) && void 0 !== pp ? pp : Mo(),
        target: oo(),
        pixelScale: op,
        auto: Co()
      }
    }));

    function xo() {
      var pp, op, gp, Zp, Tp;
      return {
        fps: null !== (pp = null === (op = Fo) || void 0 === op || null === (gp = op.windows.at(-1)) || void 0 === gp ? void 0 : gp.fps) && void 0 !== pp ? pp : null,
        targetFps: null !== (Zp = null === (Tp = Fo) || void 0 === Tp ? void 0 : Tp.lastTarget()) && void 0 !== Zp ? Zp : null
      }
    }

    function Qo(pp, op) {
      null !== Fo && oo() !== wo || Yo.note(pp, op)
    }

    function Eo(pp) {
      bp.j.setItem(Oo(), {
        ...Do(),
        ...pp,
        gpu: yo
      })
    }
    let ho = 0,
      to = 0,
      eo = 0,
      fo = !1;

    function Ko() {
      ho++
    }

    function No(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (uo(), null === Fo) return;
      pp - eo >= 1e3 && (fo = ho - to > Bp.d.sceneChange.meshesPerSecond, to = ho, eo = pp);
      const Tp = Co(),
        zp = Yo.lastAuto();
      null !== zp && Tp !== zp && Qo("chosen", xo()), ep.c.isHeld() || tp.b.isHeld() ? Fo.paused(pp) : Fo.frame(pp, op, gp && !document.hidden && Tp, fo || Zp > 0 || (0, Op.r)())
    }

    function pg() {
      if (Ao) return;
      Ao = !0;
      const pp = xo();
      null !== Fo && (Fo = null, Po && Eo({
        noGain: void 0
      }));
      try {
        Jo()
      } catch (op) {
        console.error("The quality steps' resize to the player's n failed", op)
      }
      Qo("stopped", pp)
    }

    function og() {
      var pp;
      null === (pp = Fo) || void 0 === pp || pp.resized(performance.now())
    }
  },
  38054: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(106),
      Tp = gp(843);

    function zp(pp, op, gp) {
      if ("webgpu" === pp) return gp ? ((0, Zp.seedGpuVendor)(gp), {
        vendor: gp,
        renderer: ""
      }) : null;
      try {
        const gp = function(pp, op) {
          if ("transferControlToOffscreen" in op) return "webgl" === pp ? op.getContext("webgl2") : op.getContext("webgl");
          return op.getContext("webgl2")
        }(pp, op);
        "webgl" === pp && gp && (0, Tp.G)(gp);
        const zp = null === gp || void 0 === gp ? void 0 : gp.getExtension("WEBGL_debug_renderer_info");
        if (gp && zp) {
          const pp = String(gp.getParameter(zp.UNMASKED_VENDOR_WEBGL)),
            op = String(gp.getParameter(zp.UNMASKED_RENDERER_WEBGL));
          return (0, Zp.seedGpuVendor)(pp), (0, Tp.J)(pp, op), {
            vendor: pp,
            renderer: op
          }
        }
        gp && (0, Tp.J)(String(gp.getParameter(gp.VENDOR)), String(gp.getParameter(gp.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);