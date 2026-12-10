export const id = 251;
export const ids = [251];
export const modules = {
  37291: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    var bf = If(1494);

    function ef() {
      var ff, tf;
      return null !== (ff = null === (tf = screen.orientation) || void 0 === tf ? void 0 : tf.type) && void 0 !== ff ? ff : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Lf = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && ef() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = ef(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, bf.mw)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ff of this.resizers) ff()
          }
        }), 1e3)
      }
      heldSizer(ff) {
        let tf = !1;
        return () => {
          if (tf && this.isHeld()) return null;
          const If = ff();
          return tf ||= null !== If, If
        }
      }
      onRelease(ff) {
        return this.resizers.add(ff), () => {
          this.resizers.delete(ff)
        }
      }
    }
  },
  37282: (ff, tf, If) => {
    If.d(tf, {
      d: () => bt,
      e: () => lt,
      g: () => vt,
      j: () => ht,
      l: () => Gt,
      p: () => rt,
      q: () => kt,
      t: () => Kt,
      v: () => Qt,
      y: () => Nt,
      z: () => Bt
    });
    var bf = If(929),
      ef = If(22),
      Lf = If(99),
      nf = If(1975),
      Ef = If(6233),
      af = If(5262),
      df = If(5270),
      sf = If(5360),
      Df = If(5356),
      zf = If(36);
    const {
      windows: uf,
      target: Xf,
      stepDown: of,
      stepUp: Cf,
      noGain: wf,
      probe: Uf
    } = df.e, Jf = 1e3 / 60 * 1.08, rf = 1e3 / 55, Tf = 1e3 / 45, Of = 1e3 / 30 * .92, kf = 1e3 / 30 * 1.08;
    class Kf {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ff, tf) {
        const If = ff - this.lastMs;
        this.lastMs = ff;
        const bf = function(ff) {
          if (ff <= 0 || ff > 100) return -1;
          if (ff <= Jf) return 0;
          if (ff >= rf && ff <= Tf) return 1;
          return ff >= Of && ff <= kf ? 2 : -1
        }(If);
        0 === bf && 2 === this.runBand && tf && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), bf !== this.runBand && (this.runBand = bf, this.runLength = 0), bf < 0 || ++this.runLength < 3 || (0 === bf ? this.votes60++ : 1 === bf ? (this.votesMid++, this.sumMidMs += If) : (this.votes30++, tf && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function lf(ff, tf, If) {
      const {
        fast: bf,
        masked: ef,
        longFrame: Lf,
        paced: nf
      } = ff;
      return !Lf && (bf && !nf || tf) ? ef && !If ? "hold" : "rise" : ef ? ff.dropping ? "break" : "hold" : (Lf ? bf || tf : bf && !If) ? "hold" : "break"
    }
    const Bf = uf.windowMs,
      Qf = uf.settleMs,
      Yf = uf.graceMs,
      Af = uf.minIntervals,
      Sf = 1e3 * Af / Bf,
      Vf = Math.floor(1e4 / Bf),
      jf = wf.backoffMs,
      Rf = wf.maxMs;
    class Pf {
      constructor(ff, tf) {
        let {
          lowest: If,
          startStep: bf = 0,
          noGain: ef = null,
          storesNoGain: Lf = !0,
          upWait: nf = null,
          probeShare: Ef = 0,
          fpsCap: af = null
        } = tf;
        this.hooks = ff, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Uf.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Kf, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(Xf.maxFps, null !== af && void 0 !== af ? af : Xf.maxFps), this.lastTargetFps = this.maxFps, this.lowest = If, this.probeShare = Ef, this.step = Math.min(bf, If), this.storesNoGain = Lf, this.noGain = Lf ? ef : null, this.climbing = this.step > 0;
        const df = If + 1;
        this.downUntilMs = new Array(df).fill(0), this.downBackoffMs = new Array(df).fill(0), this.noGainFps = new Array(df).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(df).fill(0), this.lenientUpFps = new Array(df).fill(0), this.lenientUpAtMs = new Array(df).fill(0), this.upFailures = new Array(df).fill(0), this.upUntilMs = new Array(df).fill(0), this.probeFailures = new Array(df).fill(0), this.probeUntilMs = new Array(df).fill(0), null !== nf && nf.step >= 0 && nf.step < df && (this.upUntilMs[nf.step] = nf.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ff, If && !bf), !If) return void this.leave(ff);
        const ef = ff - this.lastFrameMs,
          Lf = this.resizeStall(ff);
        if (ef > 2e3 && !Lf && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ff, this.quietUntilMs = Math.max(this.quietUntilMs, ff + Yf), this.graceUntilMs = ff + Yf, this.windowStartMs = -1, void(this.slowStartMs = -1);
        ef > 500 && (this.hitch(ff), Lf && (this.slowStartMs = -1)), this.lastFrameMs = ff, ff >= this.quietUntilMs && this.countWindow(ff, tf, bf) || tf && ff >= this.graceUntilMs && this.countSlow(ff, bf)
      }
      countWindow(ff, tf, If) {
        if (this.windowStartMs < 0) return !!tf && (this.windowStartMs = ff, this.lastDrawnMs = ff, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = If, !1);
        if (this.windowMasked ||= If, !tf) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ff - this.lastDrawnMs), this.lastDrawnMs = ff;
        const bf = ff - this.windowStartMs;
        if (bf < Bf) return !1;
        const ef = this.windowIntervals,
          Lf = 1e3 * ef / bf,
          nf = this.windowHeld,
          Ef = this.windowMaxIntervalMs,
          af = this.windowMasked;
        if (this.windowStartMs = -1, ef < Af) return !1;
        this.slowStartMs = -1;
        const df = this.targetFps();
        return this.decide(Lf, 1, {
          fast: Lf >= df * Xf.cleanShare,
          dropping: Lf < df * Xf.dropShare,
          masked: af,
          longFrame: Ef > Xf.cleanMaxIntervalMs,
          paced: nf > Xf.maxHeldFrames && Lf < .999 * df
        }, ff), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ff, tf) {
        if (this.slowStartMs < 0) return this.slowStartMs = ff, this.slowIntervals = 0, void(this.slowMasked = tf);
        this.slowMasked ||= tf, this.slowIntervals++;
        const If = ff - this.slowStartMs;
        if (If < 1e4) return;
        const bf = 1e3 * this.slowIntervals / If,
          ef = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ff, tf), bf < Sf && (this.windowStartMs = -1, this.decide(bf, Vf, {
          fast: !1,
          dropping: !0,
          masked: ef,
          longFrame: !1,
          paced: !1
        }, ff))
      }
      resizeStall(ff) {
        return this.lastFrameMs - this.resizedMs <= Qf && ff - this.lastFrameMs <= 15e3
      }
      paused(ff) {
        this.refresh.frame(ff, !1), ff - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ff + Yf), this.graceUntilMs = ff + Yf), this.lastFrameMs = ff, this.slowStartMs = -1, this.hitch(ff)
      }
      resized(ff) {
        this.resizedMs = ff, this.hitch(ff)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(ff) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(ff))
      }
      hitch(ff) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ff + Qf)
      }
      left(ff) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const tf = this.phase;
        "watch" !== tf.kind && (this.phase = {
          kind: "watch"
        }, "down" === tf.kind && (this.downUntilMs[tf.from] = ff + jf, this.noGainFps[tf.from] = 0, 0 === tf.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ff + jf)
        })), this.setStep(tf.from, 0, ff, "left"), "up" === tf.kind && (this.climbed = tf.fromClimbed))
      }
      decide(ff, tf, If, bf) {
        const {
          dropping: ef,
          masked: Lf
        } = If;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: bf,
          step: this.step,
          fps: Math.round(10 * ff) / 10,
          windows: tf,
          masked: Lf,
          dropping: ef
        });
        const nf = this.phase;
        switch (nf.kind) {
          case "watch": {
            Lf || 1 !== tf || (this.baseFps[this.baseNext] = ff, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const nf = !ef && this.keptAfterDip(this.step) && ff >= this.keptFps[this.step] * Cf.recoverGain;
            return void this.watch(ff, tf, lf(If, nf, !1), ef, Lf, bf)
          }
          case "down": {
            if (nf.judged += tf, nf.fpsSum += ff * tf, nf.minFps = Math.min(nf.minFps, ff), Lf || (nf.clean += tf, nf.cleanFpsSum += ff * tf, nf.cleanMinFps = Math.min(nf.cleanMinFps, ff)), nf.judged < of.judgeWindows) return;
            const If = nf.clean > 0 ? nf.cleanFpsSum / nf.clean : nf.fpsSum / nf.judged;
            if (If >= nf.fromFps * of.keepGain) {
              const ff = nf.clean > 0 ? nf.cleanMinFps : nf.minFps;
              this.keepDown(nf.from, nf.fromFps, If, Math.min(ff, nf.fromFps * of.keepGain), bf)
            } else this.noGainFrom(nf, If, bf);
            return
          }
          case "up": {
            const tf = this.keptAfterDip(nf.from),
              Ef = lf(If, tf && !ef, !0);
            if ("hold" === Ef && (nf.maskedHolds += Lf ? 1 : 0, ++nf.holds <= Cf.trialHoldWindows)) return;
            if ("rise" !== Ef) return Lf || "hold" === Ef && nf.maskedHolds > 0 ? this.spoilTrial(nf, ff, bf) : this.failTrialOf(nf, ff, bf), void(this.climbed = nf.fromClimbed);
            if (nf.fpsSum += ff, Lf || (nf.cleanJudged++, nf.cleanFpsSum += ff), ++nf.judged >= Cf.trialWindows) {
              const If = nf.cleanJudged > 0,
                ef = If ? nf.cleanFpsSum / nf.cleanJudged : nf.fpsSum / nf.judged;
              if (tf && !this.probeBarMet(ef, nf.baseFps)) return If ? this.failTrialOf(nf, ff, bf) : this.spoilTrial(nf, ff, bf), void(this.climbed = nf.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: nf.from,
                heldWindows: 0,
                below: nf.fromClimbed
              }, this.lenientUpFps[this.step] = tf ? nf.fpsSum / nf.judged : 0, this.lenientUpAtMs[this.step] = bf, this.record(bf, ff, "up_kept")
            }
            return
          }
        }
      }
      watch(ff, tf, If, bf, ef, Lf) {
        const nf = this.climbed;
        null !== nf && !bf && !ef && ++nf.heldWindows >= Cf.heldWindows && (this.climbed = null, this.record(Lf, ff, "held"), this.hooks.held(this.step)), bf ? (this.dropRun += tf, this.dropRunFpsSum += ff * tf, this.dropRunMasked ||= ef, ef || (this.dropRunClean += tf, this.dropRunCleanFpsSum += ff * tf)) : this.resetDropRun(), "hold" !== If && (this.cleanRun = "rise" === If ? this.cleanRun + 1 : 0), bf ? this.probeQuiet = 0 : ef || this.probeQuiet++;
        const Ef = null !== this.climbed ? Cf : of;
        if (this.dropRun >= (this.dropRunMasked ? Ef.maskedWindows : Ef.dropWindows)) {
          const tf = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            If = this.dropRunClean >= of.dropWindows && tf < this.noGainFps[this.step] * wf.heavierShare;
          this.resetDropRun();
          const bf = this.climbed;
          return void(null !== bf ? (this.failUp(this.step, bf.from, ff, Lf), this.climbed = bf.below) : this.step < this.lowest && (If || this.waitOver(Lf)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: tf,
            early: !this.waitOver(Lf),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, tf, Lf, "down")))
        }
        const af = this.step - 1;
        af < 0 || Lf < this.upUntilMs[af] || (this.cleanRun >= (this.climbing ? Cf.climbWindows : Cf.cleanWindows) ? this.tryUp(ff, Lf, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Uf.windows && this.baseCount > 0 && Lf >= this.probeUntilMs[af] && this.tryUp(ff, Lf, "probe"))
      }
      tryUp(ff, tf, If) {
        const bf = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: bf,
          probe: "probe" === If,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ff, tf, If)
      }
      probeBarMet(ff, tf) {
        return 0 === this.probeShare || 0 === tf || ff >= Math.min(tf, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ff = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ff, tf) => ff - tf)),
          tf = ff.length >> 1;
        return 0 === ff.length ? 0 : ff.length % 2 === 1 ? ff[tf] : (ff[tf - 1] + ff[tf]) / 2
      }
      waitOver(ff) {
        return !(0 === this.step && null !== this.noGain && ff < this.noGain.untilMs) && ff >= this.downUntilMs[this.step]
      }
      keptAfterDip(ff) {
        return this.keptFps[ff] > 0
      }
      keepDown(ff, tf, If, bf, ef) {
        this.watchAt(this.step), this.keptFps[this.step] = bf;
        const Lf = this.lenientUpFps[ff];
        Lf > 0 && ef - this.lenientUpAtMs[ff] < Cf.lenientFailMs && tf * Cf.recoverGain >= Lf && this.failTrial(ff, ef), this.downBackoffMs[ff] = 0, this.noGainFps[ff] = 0, this.record(ef, If, "down_kept"), 0 === ff && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.ls(this.step)
      }
      noGainFrom(ff, tf, If) {
        var bf, ef;
        let {
          from: Lf,
          fromFps: nf,
          early: Ef
        } = ff;
        const af = 0 === Lf && this.storesNoGain,
          df = af ? null !== (bf = null === (ef = this.noGain) || void 0 === ef ? void 0 : ef.backoffMs) && void 0 !== bf ? bf : 0 : this.downBackoffMs[Lf],
          sf = 0 === df ? jf : Ef ? df : Math.min(2 * df, Rf),
          Df = Math.max(nf, tf);
        this.downBackoffMs[Lf] = sf, this.downUntilMs[Lf] = If + sf, this.noGainFps[Lf] = Df, af && (this.noGain = {
          untilMs: If + sf,
          backoffMs: sf,
          fps: Df
        }, this.hooks.noGain(this.noGain)), this.watchAt(Lf), this.setStep(Lf, tf, If, "no_gain")
      }
      spoilTrial(ff, tf, If) {
        ff.probe && (this.probeUntilMs[this.step] = If + Cf.failWaitsMs[0]), this.watchAt(ff.from), this.setStep(ff.from, tf, If, "spoiled")
      }
      failTrialOf(ff, tf, If) {
        if (!ff.probe) return void this.failUp(this.step, ff.from, tf, If);
        const bf = Cf.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = If + bf[Math.min(++this.probeFailures[this.step], bf.length) - 1], this.watchAt(ff.from), this.setStep(ff.from, tf, If, "up_failed")
      }
      failUp(ff, tf, If, bf) {
        this.failTrial(ff, bf), this.watchAt(tf), this.setStep(tf, If, bf, "up_failed")
      }
      failTrial(ff, tf) {
        this.climbing = !1, this.lenientUpFps[ff] = 0;
        const If = Cf.failWaitsMs;
        this.upUntilMs[ff] = tf + If[Math.min(++this.upFailures[ff], If.length) - 1], this.hooks.upFailed(ff)
      }
      watchAt(ff) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ff === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ff, tf, If, bf) {
        const ef = ff !== this.step;
        ef && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ff, this.record(If, tf, bf), ef && (this.slowStartMs = -1, this.resized(If), this.hooks.changed(ff))
      }
      record(ff, tf, If) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ff,
          step: this.step,
          fps: Math.round(10 * tf) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: If
        })
      }
    }
    var yf = If(37288),
      mf = If(2838),
      hf = If(5437),
      vf = If(37291);
    const Nf = "autoGraphics",
      Gf = "autoGraphicsProbe",
      Zf = 6048e5,
      xf = "startScale";

    function Mf() {
      return (0, af.P)(ef.c.get("clientEscMenuOptions").pixelScale) * (0, af.I)()
    }

    function Wf() {
      const ff = Mf(),
        tf = (0, af.p)(ff);
      return (0, Df.b)() ? function(ff, tf) {
        const If = Dt(ff, tf) + 1;
        return ff.slice(If < ff.length ? If : 0)
      }(tf, ff) : null === (0, Df.e)() ? tf : tf.slice(Dt(tf, ff))
    }
    let qf = null;

    function gf() {
      if (null === qf) {
        const ff = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: tf,
            weakKeepShare: If
          } = df.e.probe;
        if (null === ff) qf = {
          share: (0, sf.f)() ? If : 0,
          byUrl: !1
        };
        else {
          const bf = Number(ff),
            ef = 1 === bf ? (0, mf.d)() ? If : tf : bf > .5 && bf < 1 ? bf : 0;
          0 !== bf && 0 === ef && console.warn(`?stepProbe=${ff} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), qf = {
            share: ef,
            byUrl: ef > 0
          }
        }
      }
      return qf
    }

    function pf() {
      return gf().share
    }

    function Ff() {
      return gf().byUrl ? Gf : Nf
    }

    function Hf() {
      const ff = zf.l.getItem(Ff());
      return "object" !== typeof ff || null === ff || "string" !== typeof ff.gpu ? null : ff
    }

    function ft(ff) {
      return {
        untilEpochMs: Date.now() + (ff.untilMs - performance.now()),
        backoffMs: ff.backoffMs,
        fps: ff.fps
      }
    }

    function tt(ff) {
      return void 0 === ff || "number" !== typeof ff.fps ? null : {
        untilMs: performance.now() + (ff.untilEpochMs - Date.now()),
        backoffMs: ff.backoffMs,
        fps: ff.fps
      }
    }
    let It = null;

    function bt() {
      if (null === It) {
        const ff = new URLSearchParams(window.location.search).get("msaa");
        It = ef.c.get("clientEscMenuOptions").antiAliasing && ("0" === ff || "1" !== ff && !(0, Ef.e)("antiAliasing") && (0, mf.d)())
      }
      return It
    }

    function et(ff) {
      const tf = "number" === typeof ff ? Date.now() - ff : -1;
      return tf >= 0 && tf < Zf
    }
    let Lt = null;

    function nt() {
      return Lt ??= (0, Lf.getDeviceDefaultPixelScale)(), Et(Lt)
    }

    function Et(ff) {
      const tf = ef.c.get("clientEscMenuOptions");
      return tf.pixelSmoothing && !(0, Ef.e)("pixelScale") && tf.pixelScale === ff
    }
    let dt = null,
      ct = 0;

    function st() {
      if (null === dt || ct !== Mf()) {
        var ff;
        ct = Mf();
        const tf = Number(null !== (ff = new URLSearchParams(window.location.search).get(xf)) && void 0 !== ff ? ff : ""),
          If = Wf();
        if (tf > 0 && tf <= 1) dt = (0, af.C)(If, If[0] / tf);
        else {
          const ff = Hf(),
            tf = Dt(If, Mf()),
            bf = !(0, mf.h)() && et(null === ff || void 0 === ff ? void 0 : ff.heldAt) && (null === ff || void 0 === ff ? void 0 : ff.heldTarget) === Mf() ? null === ff || void 0 === ff ? void 0 : ff.heldN : void 0;
          dt = "number" === typeof bf ? Math.min(tf, (0, af.C)(If, bf)) : tf
        }
      }
      return dt
    }

    function Dt(ff, tf) {
      return (0, af.C)(ff, (0, af.G)(tf))
    }

    function zt(ff, tf, If) {
      const bf = ff.length - 1;
      return !(0, Lf.isMobile)() || pf() > 0 && ((0, mf.d)() || (0, sf.f)()) ? bf : Math.min(bf, Math.max(If, Dt(ff, tf) + df.e.pixels.mobileRungsBelowStart))
    }

    function ut(ff, tf) {
      var If;
      const bf = tf.indexOf(null !== (If = ff.failedUpN) && void 0 !== If ? If : -1);
      return bf >= 0 && et(ff.failedUpAt) ? {
        step: bf,
        untilMs: performance.now() + df.e.stepUp.failWaitsMs[0]
      } : null
    }
    let Xt = null,
      ot = !1,
      Ct = "";
    const wt = new Set;

    function Ut() {
      for (const ff of wt) ff()
    }

    function Jt() {
      return ot ? null : (Vt(), null === Xt ? (null !== Lt || null !== (0, Lf.peekGpuVendor)() ? nt() : Et(1)) ? st() : null : nt() ? Xt.currentStep() : null)
    }

    function rt() {
      const ff = Jt();
      if (null === ff) return null;
      const tf = Wf(),
        If = tf[Math.min(ff, tf.length - 1)];
      return If === Tt() ? null : If
    }

    function Tt() {
      return (0, af.v)(ef.c.get("clientEscMenuOptions").pixelScale, (0, af.I)())
    }

    function Ot() {
      if (!(0, Df.b)()) return Tt();
      const ff = Wf();
      return ff[Dt(ff, Mf())]
    }

    function kt() {
      const ff = null === Xt ? null : rt();
      return null !== ff && ff !== Ot()
    }

    function Kt() {
      const ff = null === Xt ? null : rt();
      return null !== ff && ff > Ot()
    }

    function lt() {
      Ut()
    }

    function Bt(ff) {
      return wt.add(ff), () => {
        wt.delete(ff)
      }
    }

    function Qt(ff, tf, If) {
      var ef;
      if (null !== Xt || ot || (0, mf.h)()) return;
      const Lf = (0, yf.e)(ff, tf, If);
      null !== Lf && ((0, mf.l)(Lf.vendor), "" !== Lf.renderer && (0, bf.s)(Lf.vendor, Lf.renderer)), Ct = `${ff}:${(null===Lf||void 0===Lf?void 0:Lf.renderer)||(null===Lf||void 0===Lf?void 0:Lf.vendor)||""}`, (null === (ef = Hf()) || void 0 === ef ? void 0 : ef.gpu) !== Ct && (zf.l.setItem(Ff(), {
        gpu: Ct
      }), dt = null), St(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ff;
          null === (ff = Xt) || void 0 === ff || ff.hidden()
        } catch (tf) {
          Nt(), console.error("The quality steps stopped", tf)
        }
      }))
    }
    let Yt = 0,
      At = !0;

    function St() {
      var ff;
      const tf = null !== (ff = Hf()) && void 0 !== ff ? ff : {
          gpu: Ct
        },
        If = Wf();
      Yt = Mf();
      const bf = st();
      At = If[0] === (0, af.p)(Yt)[0] && null === (0, Df.e)(), Xt = new Pf({
          changed: Ut,
          ls: () => {
            jt({
              heldN: void 0
            })
          },
          held: ff => {
            var tf;
            const If = Wf()[ff],
              bf = {
                heldN: If,
                heldAt: Date.now(),
                heldTarget: Mf()
              };
            (null === (tf = Hf()) || void 0 === tf ? void 0 : tf.failedUpN) === If && (bf.failedUpN = void 0), jt(bf)
          },
          upFailed: ff => {
            jt({
              failedUpN: Wf()[ff],
              failedUpAt: Date.now()
            })
          },
          noGain: ff => {
            jt({
              noGain: null === ff ? void 0 : ft(ff)
            })
          }
        }, {
          lowest: zt(If, Yt, bf),
          startStep: bf,
          noGain: At ? tt(tf.noGain) : null,
          storesNoGain: At,
          upWait: ut(tf, If),
          probeShare: pf(),
          fpsCap: (0, Df.e)()
        }),
        function(ff) {
          const tf = {
            get step() {
              return ff.currentStep()
            },
            get n() {
              var ff;
              return null !== (ff = rt()) && void 0 !== ff ? ff : Tt()
            },
            get scale() {
              var ff;
              return (0, af.p)(Mf())[0] / (null !== (ff = rt()) && void 0 !== ff ? ff : Tt())
            },
            get msaaOff() {
              return bt()
            },
            get probeShare() {
              return pf()
            },
            log: ff.log,
            windows: ff.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: tf,
            configurable: !0
          })
        }(Xt), Ut()
    }

    function Vt() {
      null !== Xt && Mf() !== Yt && (dt = null, St())
    }

    function jt(ff) {
      zf.l.setItem(Ff(), {
        ...Hf(),
        ...ff,
        gpu: Ct
      })
    }
    let Rt = 0,
      Pt = 0,
      yt = 0,
      mt = !1;

    function ht() {
      Rt++
    }

    function vt(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Vt(), null !== Xt && (ff - yt >= 1e3 && (mt = Rt - Pt > df.e.sceneChange.meshesPerSecond, Pt = Rt, yt = ff), vf.e.isHeld() || hf.d.isHeld() ? Xt.paused(ff) : Xt.frame(ff, tf, If && !document.hidden && nt(), mt || bf > 0 || (0, nf.l)()))
    }

    function Nt() {
      if (!ot) {
        ot = !0, null !== Xt && (Xt = null, At && jt({
          noGain: void 0
        }));
        try {
          Ut()
        } catch (ff) {
          console.error("The quality steps' resize to the player's n failed", ff)
        }
      }
    }

    function Gt() {
      var ff;
      null === (ff = Xt) || void 0 === ff || ff.resized(performance.now())
    }
  },
  37288: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    var bf = If(99),
      ef = If(791);

    function Lf(ff, tf, If) {
      if ("webgpu" === ff) return If ? ((0, bf.seedGpuVendor)(If), {
        vendor: If,
        renderer: ""
      }) : null;
      try {
        const If = function(ff, tf) {
          if ("transferControlToOffscreen" in tf) return "webgl" === ff ? tf.getContext("webgl2") : tf.getContext("webgl");
          return tf.getContext("webgl2")
        }(ff, tf);
        "webgl" === ff && If && (0, ef.D)(If);
        const Lf = null === If || void 0 === If ? void 0 : If.getExtension("WEBGL_debug_renderer_info");
        if (If && Lf) {
          const ff = String(If.getParameter(Lf.UNMASKED_VENDOR_WEBGL)),
            tf = String(If.getParameter(Lf.UNMASKED_RENDERER_WEBGL));
          return (0, bf.seedGpuVendor)(ff), (0, ef.L)(ff, tf), {
            vendor: ff,
            renderer: tf
          }
        }
        If && (0, ef.L)(String(If.getParameter(If.VENDOR)), String(If.getParameter(If.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);