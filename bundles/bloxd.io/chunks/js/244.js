export const id = 244;
export const ids = [244];
export const modules = {
  36714: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => LL,
      f: () => zL,
      h: () => BL,
      l: () => OL,
      m: () => tL,
      o: () => aL,
      p: () => sL,
      s: () => xL,
      v: () => gL,
      w: () => hL,
      x: () => PL
    });
    var Yb = Qb(954),
      Vb = Qb(23),
      Hb = Qb(111),
      Sb = Qb(2025),
      rb = Qb(5981),
      fb = Qb(4991),
      mb = Qb(4994),
      Ab = Qb(5109),
      Fb = Qb(5107),
      wb = Qb(40);
    const {
      windows: Xb,
      target: Gb,
      stepDown: Tb,
      stepUp: kb,
      noGain: ib,
      probe: ab
    } = mb.d, lb = 1e3 / 60 * 1.08, Nb = 1e3 / 55, sb = 1e3 / 45, xb = 1e3 / 30 * .92, zb = 1e3 / 30 * 1.08;
    class Pb {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(bb, Lb) {
        const Qb = bb - this.lastMs;
        this.lastMs = bb;
        const Yb = function(bb) {
          if (bb <= 0 || bb > 100) return -1;
          if (bb <= lb) return 0;
          if (bb >= Nb && bb <= sb) return 1;
          return bb >= xb && bb <= zb ? 2 : -1
        }(Qb);
        0 === Yb && 2 === this.runBand && Lb && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Yb !== this.runBand && (this.runBand = Yb, this.runLength = 0), Yb < 0 || ++this.runLength < 3 || (0 === Yb ? this.votes60++ : 1 === Yb ? (this.votesMid++, this.sumMidMs += Qb) : (this.votes30++, Lb && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function gb(bb, Lb, Qb) {
      const {
        fast: Yb,
        masked: Vb,
        longFrame: Hb,
        paced: Sb
      } = bb;
      return !Hb && (Yb && !Sb || Lb) ? Vb && !Qb ? "hold" : "rise" : Vb ? bb.dropping ? "break" : "hold" : (Hb ? Yb || Lb : Yb && !Qb) ? "hold" : "break"
    }
    const Jb = Xb.windowMs,
      eb = Xb.settleMs,
      Kb = Xb.graceMs,
      pb = Xb.minIntervals,
      Mb = 1e3 * pb / Jb,
      ob = Math.floor(1e4 / Jb),
      jb = ib.backoffMs,
      Ib = ib.maxMs;
    class Eb {
      constructor(bb, Lb) {
        let {
          lowest: Qb,
          startStep: Yb = 0,
          noGain: Vb = null,
          storesNoGain: Hb = !0,
          upWait: Sb = null,
          probeShare: rb = 0,
          fpsCap: fb = null
        } = Lb;
        this.hooks = bb, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(ab.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Pb, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(Gb.maxFps, null !== fb && void 0 !== fb ? fb : Gb.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Qb, this.probeShare = rb, this.step = Math.min(Yb, Qb), this.storesNoGain = Hb, this.noGain = Hb ? Vb : null, this.climbing = this.step > 0;
        const mb = Qb + 1;
        this.downUntilMs = new Array(mb).fill(0), this.downBackoffMs = new Array(mb).fill(0), this.noGainFps = new Array(mb).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(mb).fill(0), this.lenientUpFps = new Array(mb).fill(0), this.lenientUpAtMs = new Array(mb).fill(0), this.upFailures = new Array(mb).fill(0), this.upUntilMs = new Array(mb).fill(0), this.probeFailures = new Array(mb).fill(0), this.probeUntilMs = new Array(mb).fill(0), null !== Sb && Sb.step >= 0 && Sb.step < mb && (this.upUntilMs[Sb.step] = Sb.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(bb, Qb && !Yb), !Qb) return void this.leave(bb);
        const Vb = bb - this.lastFrameMs,
          Hb = this.resizeStall(bb);
        if (Vb > 2e3 && !Hb && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = bb, this.quietUntilMs = Math.max(this.quietUntilMs, bb + Kb), this.graceUntilMs = bb + Kb, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Vb > 500 && (this.hitch(bb), Hb && (this.slowStartMs = -1)), this.lastFrameMs = bb, bb >= this.quietUntilMs && this.countWindow(bb, Lb, Yb) || Lb && bb >= this.graceUntilMs && this.countSlow(bb, Yb)
      }
      countWindow(bb, Lb, Qb) {
        if (this.windowStartMs < 0) return !!Lb && (this.windowStartMs = bb, this.lastDrawnMs = bb, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Qb, !1);
        if (this.windowMasked ||= Qb, !Lb) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, bb - this.lastDrawnMs), this.lastDrawnMs = bb;
        const Yb = bb - this.windowStartMs;
        if (Yb < Jb) return !1;
        const Vb = this.windowIntervals,
          Hb = 1e3 * Vb / Yb,
          Sb = this.windowHeld,
          rb = this.windowMaxIntervalMs,
          fb = this.windowMasked;
        if (this.windowStartMs = -1, Vb < pb) return !1;
        this.slowStartMs = -1;
        const mb = this.targetFps();
        return this.decide(Hb, 1, {
          fast: Hb >= mb * Gb.cleanShare,
          dropping: Hb < mb * Gb.dropShare,
          masked: fb,
          longFrame: rb > Gb.cleanMaxIntervalMs,
          paced: Sb > Gb.maxHeldFrames && Hb < .999 * mb
        }, bb), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(bb, Lb) {
        if (this.slowStartMs < 0) return this.slowStartMs = bb, this.slowIntervals = 0, void(this.slowMasked = Lb);
        this.slowMasked ||= Lb, this.slowIntervals++;
        const Qb = bb - this.slowStartMs;
        if (Qb < 1e4) return;
        const Yb = 1e3 * this.slowIntervals / Qb,
          Vb = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(bb, Lb), Yb < Mb && (this.windowStartMs = -1, this.decide(Yb, ob, {
          fast: !1,
          dropping: !0,
          masked: Vb,
          longFrame: !1,
          paced: !1
        }, bb))
      }
      resizeStall(bb) {
        return this.lastFrameMs - this.resizedMs <= eb && bb - this.lastFrameMs <= 15e3
      }
      paused(bb) {
        this.refresh.frame(bb, !1), bb - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, bb + Kb), this.graceUntilMs = bb + Kb), this.lastFrameMs = bb, this.slowStartMs = -1, this.hitch(bb)
      }
      resized(bb) {
        this.resizedMs = bb, this.hitch(bb)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(bb) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(bb))
      }
      hitch(bb) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, bb + eb)
      }
      left(bb) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Lb = this.phase;
        "watch" !== Lb.kind && (this.phase = {
          kind: "watch"
        }, "down" === Lb.kind && (this.downUntilMs[Lb.from] = bb + jb, this.noGainFps[Lb.from] = 0, 0 === Lb.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, bb + jb)
        })), this.setStep(Lb.from, 0, bb, "left"), "up" === Lb.kind && (this.climbed = Lb.fromClimbed))
      }
      decide(bb, Lb, Qb, Yb) {
        const {
          dropping: Vb,
          masked: Hb
        } = Qb;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Yb,
          step: this.step,
          fps: Math.round(10 * bb) / 10,
          windows: Lb,
          masked: Hb,
          dropping: Vb
        });
        const Sb = this.phase;
        switch (Sb.kind) {
          case "watch": {
            Hb || 1 !== Lb || (this.baseFps[this.baseNext] = bb, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Sb = !Vb && this.keptAfterDip(this.step) && bb >= this.keptFps[this.step] * kb.recoverGain;
            return void this.watch(bb, Lb, gb(Qb, Sb, !1), Vb, Hb, Yb)
          }
          case "down": {
            if (Sb.judged += Lb, Sb.fpsSum += bb * Lb, Sb.minFps = Math.min(Sb.minFps, bb), Hb || (Sb.clean += Lb, Sb.cleanFpsSum += bb * Lb, Sb.cleanMinFps = Math.min(Sb.cleanMinFps, bb)), Sb.judged < Tb.judgeWindows) return;
            const Qb = Sb.clean > 0 ? Sb.cleanFpsSum / Sb.clean : Sb.fpsSum / Sb.judged;
            if (Qb >= Sb.fromFps * Tb.keepGain) {
              const bb = Sb.clean > 0 ? Sb.cleanMinFps : Sb.minFps;
              this.keepDown(Sb.from, Sb.fromFps, Qb, Math.min(bb, Sb.fromFps * Tb.keepGain), Yb)
            } else this.noGainFrom(Sb, Qb, Yb);
            return
          }
          case "up": {
            const Lb = this.keptAfterDip(Sb.from),
              rb = gb(Qb, Lb && !Vb, !0);
            if ("hold" === rb && (Sb.maskedHolds += Hb ? 1 : 0, ++Sb.holds <= kb.trialHoldWindows)) return;
            if ("rise" !== rb) return Hb || "hold" === rb && Sb.maskedHolds > 0 ? this.spoilTrial(Sb, bb, Yb) : this.failTrialOf(Sb, bb, Yb), void(this.climbed = Sb.fromClimbed);
            if (Sb.fpsSum += bb, Hb || (Sb.cleanJudged++, Sb.cleanFpsSum += bb), ++Sb.judged >= kb.trialWindows) {
              const Qb = Sb.cleanJudged > 0,
                Vb = Qb ? Sb.cleanFpsSum / Sb.cleanJudged : Sb.fpsSum / Sb.judged;
              if (Lb && !this.probeBarMet(Vb, Sb.baseFps)) return Qb ? this.failTrialOf(Sb, bb, Yb) : this.spoilTrial(Sb, bb, Yb), void(this.climbed = Sb.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Sb.from,
                heldWindows: 0,
                below: Sb.fromClimbed
              }, this.lenientUpFps[this.step] = Lb ? Sb.fpsSum / Sb.judged : 0, this.lenientUpAtMs[this.step] = Yb, this.record(Yb, bb, "up_kept")
            }
            return
          }
        }
      }
      watch(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = this.climbed;
        null !== Sb && !Yb && !Vb && ++Sb.heldWindows >= kb.heldWindows && (this.climbed = null, this.record(Hb, bb, "zA"), this.hooks.zA(this.step)), Yb ? (this.dropRun += Lb, this.dropRunFpsSum += bb * Lb, this.dropRunMasked ||= Vb, Vb || (this.dropRunClean += Lb, this.dropRunCleanFpsSum += bb * Lb)) : this.resetDropRun(), "hold" !== Qb && (this.cleanRun = "rise" === Qb ? this.cleanRun + 1 : 0), Yb ? this.probeQuiet = 0 : Vb || this.probeQuiet++;
        const rb = null !== this.climbed ? kb : Tb;
        if (this.dropRun >= (this.dropRunMasked ? rb.maskedWindows : rb.dropWindows)) {
          const Lb = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            Qb = this.dropRunClean >= Tb.dropWindows && Lb < this.noGainFps[this.step] * ib.heavierShare;
          this.resetDropRun();
          const Yb = this.climbed;
          return void(null !== Yb ? (this.failUp(this.step, Yb.from, bb, Hb), this.climbed = Yb.below) : this.step < this.lowest && (Qb || this.waitOver(Hb)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Lb,
            early: !this.waitOver(Hb),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Lb, Hb, "down")))
        }
        const fb = this.step - 1;
        fb < 0 || Hb < this.upUntilMs[fb] || (this.cleanRun >= (this.climbing ? kb.climbWindows : kb.cleanWindows) ? this.tryUp(bb, Hb, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= ab.windows && this.baseCount > 0 && Hb >= this.probeUntilMs[fb] && this.tryUp(bb, Hb, "probe"))
      }
      tryUp(bb, Lb, Qb) {
        const Yb = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Yb,
          probe: "probe" === Qb,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, bb, Lb, Qb)
      }
      probeBarMet(bb, Lb) {
        return 0 === this.probeShare || 0 === Lb || bb >= Math.min(Lb, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const bb = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((bb, Lb) => bb - Lb)),
          Lb = bb.length >> 1;
        return 0 === bb.length ? 0 : bb.length % 2 === 1 ? bb[Lb] : (bb[Lb - 1] + bb[Lb]) / 2
      }
      waitOver(bb) {
        return !(0 === this.step && null !== this.noGain && bb < this.noGain.untilMs) && bb >= this.downUntilMs[this.step]
      }
      keptAfterDip(bb) {
        return this.keptFps[bb] > 0
      }
      keepDown(bb, Lb, Qb, Yb, Vb) {
        this.watchAt(this.step), this.keptFps[this.step] = Yb;
        const Hb = this.lenientUpFps[bb];
        Hb > 0 && Vb - this.lenientUpAtMs[bb] < kb.lenientFailMs && Lb * kb.recoverGain >= Hb && this.failTrial(bb, Vb), this.downBackoffMs[bb] = 0, this.noGainFps[bb] = 0, this.record(Vb, Qb, "down_kept"), 0 === bb && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.SF(this.step)
      }
      noGainFrom(bb, Lb, Qb) {
        var Yb, Vb;
        let {
          from: Hb,
          fromFps: Sb,
          early: rb
        } = bb;
        const fb = 0 === Hb && this.storesNoGain,
          mb = fb ? null !== (Yb = null === (Vb = this.noGain) || void 0 === Vb ? void 0 : Vb.backoffMs) && void 0 !== Yb ? Yb : 0 : this.downBackoffMs[Hb],
          Ab = 0 === mb ? jb : rb ? mb : Math.min(2 * mb, Ib),
          Fb = Math.max(Sb, Lb);
        this.downBackoffMs[Hb] = Ab, this.downUntilMs[Hb] = Qb + Ab, this.noGainFps[Hb] = Fb, fb && (this.noGain = {
          untilMs: Qb + Ab,
          backoffMs: Ab,
          fps: Fb
        }, this.hooks.noGain(this.noGain)), this.watchAt(Hb), this.setStep(Hb, Lb, Qb, "no_gain")
      }
      spoilTrial(bb, Lb, Qb) {
        bb.probe && (this.probeUntilMs[this.step] = Qb + kb.failWaitsMs[0]), this.watchAt(bb.from), this.setStep(bb.from, Lb, Qb, "spoiled")
      }
      failTrialOf(bb, Lb, Qb) {
        if (!bb.probe) return void this.failUp(this.step, bb.from, Lb, Qb);
        const Yb = kb.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Qb + Yb[Math.min(++this.probeFailures[this.step], Yb.length) - 1], this.watchAt(bb.from), this.setStep(bb.from, Lb, Qb, "up_failed")
      }
      failUp(bb, Lb, Qb, Yb) {
        this.failTrial(bb, Yb), this.watchAt(Lb), this.setStep(Lb, Qb, Yb, "up_failed")
      }
      failTrial(bb, Lb) {
        this.climbing = !1, this.lenientUpFps[bb] = 0;
        const Qb = kb.failWaitsMs;
        this.upUntilMs[bb] = Lb + Qb[Math.min(++this.upFailures[bb], Qb.length) - 1], this.hooks.upFailed(bb)
      }
      watchAt(bb) {
        this.phase = {
          kind: "watch"
        }, this.climbed = bb === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(bb, Lb, Qb, Yb) {
        const Vb = bb !== this.step;
        Vb && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = bb, this.record(Qb, Lb, Yb), Vb && (this.slowStartMs = -1, this.resized(Qb), this.hooks.changed(bb))
      }
      record(bb, Lb, Qb) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: bb,
          step: this.step,
          fps: Math.round(10 * Lb) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Qb
        })
      }
    }
    var Ob = Qb(36721),
      Bb = Qb(4413),
      hb = Qb(5188),
      tb = Qb(36726);
    const Cb = "autoGraphics",
      qb = "autoGraphicsProbe",
      ub = 6048e5,
      cb = "startScale";

    function yb() {
      return (0, fb.O)(Vb.c.get("clientEscMenuOptions").pixelScale) * (0, fb.J)()
    }

    function Wb() {
      const bb = yb(),
        Lb = (0, fb.s)(bb);
      return (0, Fb.d)() ? function(bb, Lb) {
        const Qb = mL(bb, Lb) + 1;
        return bb.slice(Qb < bb.length ? Qb : 0)
      }(Lb, bb) : null === (0, Fb.j)() ? Lb : Lb.slice(mL(Lb, bb))
    }
    let Db = null;

    function Ub() {
      if (null === Db) {
        const bb = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Lb,
            weakKeepShare: Qb
          } = mb.d.probe;
        if (null === bb) Db = {
          share: (0, Ab.d)() ? Qb : 0,
          byUrl: !1
        };
        else {
          const Yb = Number(bb),
            Vb = 1 === Yb ? (0, Bb.g)() ? Qb : Lb : Yb > .5 && Yb < 1 ? Yb : 0;
          0 !== Yb && 0 === Vb && console.warn(`?stepProbe=${bb} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Db = {
            share: Vb,
            byUrl: Vb > 0
          }
        }
      }
      return Db
    }

    function Zb() {
      return Ub().share
    }

    function nb() {
      return Ub().byUrl ? qb : Cb
    }

    function vb() {
      const bb = wb.j.getItem(nb());
      return "object" !== typeof bb || null === bb || "string" !== typeof bb.gpu ? null : bb
    }

    function Rb(bb) {
      return {
        untilEpochMs: Date.now() + (bb.untilMs - performance.now()),
        backoffMs: bb.backoffMs,
        fps: bb.fps
      }
    }

    function db(bb) {
      return void 0 === bb || "number" !== typeof bb.fps ? null : {
        untilMs: performance.now() + (bb.untilEpochMs - Date.now()),
        backoffMs: bb.backoffMs,
        fps: bb.fps
      }
    }
    let bL = null;

    function LL() {
      if (null === bL) {
        const bb = new URLSearchParams(window.location.search).get("msaa");
        bL = Vb.c.get("clientEscMenuOptions").antiAliasing && ("0" === bb || "1" !== bb && !(0, rb.h)("antiAliasing") && (0, Bb.g)())
      }
      return bL
    }

    function QL(bb) {
      const Lb = "number" === typeof bb ? Date.now() - bb : -1;
      return Lb >= 0 && Lb < ub
    }
    let YL = null;

    function VL() {
      return YL ??= (0, Hb.getDeviceDefaultPixelScale)(), HL(YL)
    }

    function HL(bb) {
      const Lb = Vb.c.get("clientEscMenuOptions");
      return Lb.pixelSmoothing && !(0, rb.h)("pixelScale") && Lb.pixelScale === bb
    }
    let SL = null,
      rL = 0;

    function fL() {
      if (null === SL || rL !== yb()) {
        var bb;
        rL = yb();
        const Lb = Number(null !== (bb = new URLSearchParams(window.location.search).get(cb)) && void 0 !== bb ? bb : ""),
          Qb = Wb();
        if (Lb > 0 && Lb <= 1) SL = (0, fb.C)(Qb, Qb[0] / Lb);
        else {
          const bb = vb(),
            Lb = mL(Qb, yb()),
            Yb = !(0, Bb.s)() && QL(null === bb || void 0 === bb ? void 0 : bb.heldAt) && (null === bb || void 0 === bb ? void 0 : bb.heldTarget) === yb() ? null === bb || void 0 === bb ? void 0 : bb.heldN : void 0;
          SL = "number" === typeof Yb ? Math.min(Lb, (0, fb.C)(Qb, Yb)) : Lb
        }
      }
      return SL
    }

    function mL(bb, Lb) {
      return (0, fb.C)(bb, (0, fb.G)(Lb))
    }

    function AL(bb, Lb, Qb) {
      const Yb = bb.length - 1;
      return !(0, Hb.isMobile)() || Zb() > 0 && ((0, Bb.g)() || (0, Ab.d)()) ? Yb : Math.min(Yb, Math.max(Qb, mL(bb, Lb) + mb.d.pixels.mobileRungsBelowStart))
    }

    function FL(bb, Lb) {
      var Qb;
      const Yb = Lb.indexOf(null !== (Qb = bb.failedUpN) && void 0 !== Qb ? Qb : -1);
      return Yb >= 0 && QL(bb.failedUpAt) ? {
        step: Yb,
        untilMs: performance.now() + mb.d.stepUp.failWaitsMs[0]
      } : null
    }
    let wL = null,
      XL = !1,
      GL = "";
    const TL = new Set;

    function kL() {
      for (const bb of TL) bb()
    }

    function iL() {
      return XL ? null : (pL(), null === wL ? (null !== YL || null !== (0, Hb.peekGpuVendor)() ? VL() : HL(1)) ? fL() : null : VL() ? wL.currentStep() : null)
    }

    function aL() {
      const bb = iL();
      if (null === bb) return null;
      const Lb = Wb(),
        Qb = Lb[Math.min(bb, Lb.length - 1)];
      return Qb === lL() ? null : Qb
    }

    function lL() {
      return (0, fb.w)(Vb.c.get("clientEscMenuOptions").pixelScale, (0, fb.J)())
    }

    function NL() {
      if (!(0, Fb.d)()) return lL();
      const bb = Wb();
      return bb[mL(bb, yb())]
    }

    function sL() {
      const bb = null === wL ? null : aL();
      return null !== bb && bb !== NL()
    }

    function xL() {
      const bb = null === wL ? null : aL();
      return null !== bb && bb > NL()
    }

    function zL() {
      kL()
    }

    function PL(bb) {
      return TL.add(bb), () => {
        TL.delete(bb)
      }
    }

    function gL(bb, Lb, Qb) {
      var Vb;
      if (null !== wL || XL || (0, Bb.s)()) return;
      const Hb = (0, Ob.e)(bb, Lb, Qb);
      null !== Hb && ((0, Bb.w)(Hb.vendor), "" !== Hb.renderer && (0, Yb.t)(Hb.vendor, Hb.renderer)), GL = `${bb}:${(null===Hb||void 0===Hb?void 0:Hb.renderer)||(null===Hb||void 0===Hb?void 0:Hb.vendor)||""}`, (null === (Vb = vb()) || void 0 === Vb ? void 0 : Vb.gpu) !== GL && (wb.j.setItem(nb(), {
        gpu: GL
      }), SL = null), KL(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var bb;
          null === (bb = wL) || void 0 === bb || bb.hidden()
        } catch (Lb) {
          hL(), console.error("The quality steps stopped", Lb)
        }
      }))
    }
    let JL = 0,
      eL = !0;

    function KL() {
      var bb;
      const Lb = null !== (bb = vb()) && void 0 !== bb ? bb : {
          gpu: GL
        },
        Qb = Wb();
      JL = yb();
      const Yb = fL();
      eL = Qb[0] === (0, fb.s)(JL)[0] && null === (0, Fb.j)(), wL = new Eb({
          changed: kL,
          SF: () => {
            ML({
              heldN: void 0
            })
          },
          zA: bb => {
            var Lb;
            const Qb = Wb()[bb],
              Yb = {
                heldN: Qb,
                heldAt: Date.now(),
                heldTarget: yb()
              };
            (null === (Lb = vb()) || void 0 === Lb ? void 0 : Lb.failedUpN) === Qb && (Yb.failedUpN = void 0), ML(Yb)
          },
          upFailed: bb => {
            ML({
              failedUpN: Wb()[bb],
              failedUpAt: Date.now()
            })
          },
          noGain: bb => {
            ML({
              noGain: null === bb ? void 0 : Rb(bb)
            })
          }
        }, {
          lowest: AL(Qb, JL, Yb),
          startStep: Yb,
          noGain: eL ? db(Lb.noGain) : null,
          storesNoGain: eL,
          upWait: FL(Lb, Qb),
          probeShare: Zb(),
          fpsCap: (0, Fb.j)()
        }),
        function(bb) {
          const Lb = {
            get step() {
              return bb.currentStep()
            },
            get n() {
              var bb;
              return null !== (bb = aL()) && void 0 !== bb ? bb : lL()
            },
            get scale() {
              var bb;
              return (0, fb.s)(yb())[0] / (null !== (bb = aL()) && void 0 !== bb ? bb : lL())
            },
            get msaaOff() {
              return LL()
            },
            get probeShare() {
              return Zb()
            },
            log: bb.log,
            windows: bb.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Lb,
            configurable: !0
          })
        }(wL), kL()
    }

    function pL() {
      null !== wL && yb() !== JL && (SL = null, KL())
    }

    function ML(bb) {
      wb.j.setItem(nb(), {
        ...vb(),
        ...bb,
        gpu: GL
      })
    }
    let oL = 0,
      jL = 0,
      IL = 0,
      EL = !1;

    function OL() {
      oL++
    }

    function BL(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      pL(), null !== wL && (bb - IL >= 1e3 && (EL = oL - jL > mb.d.sceneChange.meshesPerSecond, jL = oL, IL = bb), tb.b.isHeld() || hb.b.isHeld() ? wL.paused(bb) : wL.frame(bb, Lb, Qb && !document.hidden && VL(), EL || Yb > 0 || (0, Sb.o)()))
    }

    function hL() {
      if (!XL) {
        XL = !0, null !== wL && (wL = null, eL && ML({
          noGain: void 0
        }));
        try {
          kL()
        } catch (bb) {
          console.error("The quality steps' resize to the player's n failed", bb)
        }
      }
    }

    function tL() {
      var bb;
      null === (bb = wL) || void 0 === bb || bb.resized(performance.now())
    }
  },
  36721: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(111),
      Vb = Qb(802);

    function Hb(bb, Lb, Qb) {
      if ("webgpu" === bb) return Qb ? ((0, Yb.seedGpuVendor)(Qb), {
        vendor: Qb,
        renderer: ""
      }) : null;
      try {
        const Qb = function(bb, Lb) {
          if ("transferControlToOffscreen" in Lb) return "webgl" === bb ? Lb.getContext("webgl2") : Lb.getContext("webgl");
          return Lb.getContext("webgl2")
        }(bb, Lb);
        "webgl" === bb && Qb && (0, Vb.E)(Qb);
        const Hb = null === Qb || void 0 === Qb ? void 0 : Qb.getExtension("WEBGL_debug_renderer_info");
        if (Qb && Hb) {
          const bb = String(Qb.getParameter(Hb.UNMASKED_VENDOR_WEBGL)),
            Lb = String(Qb.getParameter(Hb.UNMASKED_RENDERER_WEBGL));
          return (0, Yb.seedGpuVendor)(bb), (0, Vb.J)(bb, Lb), {
            vendor: bb,
            renderer: Lb
          }
        }
        Qb && (0, Vb.J)(String(Qb.getParameter(Qb.VENDOR)), String(Qb.getParameter(Qb.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);