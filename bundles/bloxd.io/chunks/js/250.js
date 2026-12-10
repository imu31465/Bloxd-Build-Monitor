export const id = 250;
export const ids = [250];
export const modules = {
  37211: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => uw,
      h: () => yw,
      j: () => Ww,
      n: () => Rw,
      r: () => Lw,
      t: () => Cw,
      x: () => rw,
      z: () => Dw,
      D: () => zw,
      F: () => Vw,
      I: () => Fw
    });
    var us = Gs(884),
      ns = Gs(22),
      cs = Gs(100),
      Es = Gs(1935),
      Ks = Gs(6220),
      bs = Gs(5290),
      os = Gs(5299),
      Zs = Gs(5391),
      Us = Gs(5386),
      Ps = Gs(41);
    const {
      windows: xs,
      target: qs,
      stepDown: ks,
      stepUp: Qs,
      noGain: Ms,
      probe: ls
    } = os.d, Cs = 1e3 / 60 * 1.08, ms = 1e3 / 55, gs = 1e3 / 45, rs = 1e3 / 30 * .92, Ds = 1e3 / 30 * 1.08;
    class ys {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ss, ws) {
        const Gs = ss - this.lastMs;
        this.lastMs = ss;
        const us = function(ss) {
          if (ss <= 0 || ss > 100) return -1;
          if (ss <= Cs) return 0;
          if (ss >= ms && ss <= gs) return 1;
          return ss >= rs && ss <= Ds ? 2 : -1
        }(Gs);
        0 === us && 2 === this.runBand && ws && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), us !== this.runBand && (this.runBand = us, this.runLength = 0), us < 0 || ++this.runLength < 3 || (0 === us ? this.votes60++ : 1 === us ? (this.votesMid++, this.sumMidMs += Gs) : (this.votes30++, ws && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Fs(ss, ws, Gs) {
      const {
        fast: us,
        masked: ns,
        longFrame: cs,
        paced: Es
      } = ss;
      return !cs && (us && !Es || ws) ? ns && !Gs ? "hold" : "rise" : ns ? ss.dropping ? "break" : "hold" : (cs ? us || ws : us && !Gs) ? "hold" : "break"
    }
    const zs = xs.windowMs,
      Os = xs.settleMs,
      Is = xs.graceMs,
      es = xs.minIntervals,
      Bs = 1e3 * es / zs,
      Hs = Math.floor(1e4 / zs),
      Ts = Ms.backoffMs,
      hs = Ms.maxMs;
    class Ss {
      constructor(ss, ws) {
        let {
          lowest: Gs,
          startStep: us = 0,
          noGain: ns = null,
          storesNoGain: cs = !0,
          upWait: Es = null,
          probeShare: Ks = 0,
          fpsCap: bs = null
        } = ws;
        this.hooks = ss, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(ls.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new ys, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(qs.maxFps, null !== bs && void 0 !== bs ? bs : qs.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Gs, this.probeShare = Ks, this.step = Math.min(us, Gs), this.storesNoGain = cs, this.noGain = cs ? ns : null, this.climbing = this.step > 0;
        const os = Gs + 1;
        this.downUntilMs = new Array(os).fill(0), this.downBackoffMs = new Array(os).fill(0), this.noGainFps = new Array(os).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(os).fill(0), this.lenientUpFps = new Array(os).fill(0), this.lenientUpAtMs = new Array(os).fill(0), this.upFailures = new Array(os).fill(0), this.upUntilMs = new Array(os).fill(0), this.probeFailures = new Array(os).fill(0), this.probeUntilMs = new Array(os).fill(0), null !== Es && Es.step >= 0 && Es.step < os && (this.upUntilMs[Es.step] = Es.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ss, Gs && !us), !Gs) return void this.leave(ss);
        const ns = ss - this.lastFrameMs,
          cs = this.resizeStall(ss);
        if (ns > 2e3 && !cs && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ss, this.quietUntilMs = Math.max(this.quietUntilMs, ss + Is), this.graceUntilMs = ss + Is, this.windowStartMs = -1, void(this.slowStartMs = -1);
        ns > 500 && (this.hitch(ss), cs && (this.slowStartMs = -1)), this.lastFrameMs = ss, ss >= this.quietUntilMs && this.countWindow(ss, ws, us) || ws && ss >= this.graceUntilMs && this.countSlow(ss, us)
      }
      countWindow(ss, ws, Gs) {
        if (this.windowStartMs < 0) return !!ws && (this.windowStartMs = ss, this.lastDrawnMs = ss, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Gs, !1);
        if (this.windowMasked ||= Gs, !ws) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ss - this.lastDrawnMs), this.lastDrawnMs = ss;
        const us = ss - this.windowStartMs;
        if (us < zs) return !1;
        const ns = this.windowIntervals,
          cs = 1e3 * ns / us,
          Es = this.windowHeld,
          Ks = this.windowMaxIntervalMs,
          bs = this.windowMasked;
        if (this.windowStartMs = -1, ns < es) return !1;
        this.slowStartMs = -1;
        const os = this.targetFps();
        return this.decide(cs, 1, {
          fast: cs >= os * qs.cleanShare,
          dropping: cs < os * qs.dropShare,
          masked: bs,
          longFrame: Ks > qs.cleanMaxIntervalMs,
          paced: Es > qs.maxHeldFrames && cs < .999 * os
        }, ss), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ss, ws) {
        if (this.slowStartMs < 0) return this.slowStartMs = ss, this.slowIntervals = 0, void(this.slowMasked = ws);
        this.slowMasked ||= ws, this.slowIntervals++;
        const Gs = ss - this.slowStartMs;
        if (Gs < 1e4) return;
        const us = 1e3 * this.slowIntervals / Gs,
          ns = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ss, ws), us < Bs && (this.windowStartMs = -1, this.decide(us, Hs, {
          fast: !1,
          dropping: !0,
          masked: ns,
          longFrame: !1,
          paced: !1
        }, ss))
      }
      resizeStall(ss) {
        return this.lastFrameMs - this.resizedMs <= Os && ss - this.lastFrameMs <= 15e3
      }
      paused(ss) {
        this.refresh.frame(ss, !1), ss - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ss + Is), this.graceUntilMs = ss + Is), this.lastFrameMs = ss, this.slowStartMs = -1, this.hitch(ss)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ss + Os)
      }
      left(ss) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const ws = this.phase;
        "watch" !== ws.kind && (this.phase = {
          kind: "watch"
        }, "down" === ws.kind && (this.downUntilMs[ws.from] = ss + Ts, this.noGainFps[ws.from] = 0, 0 === ws.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ss + Ts)
        })), this.setStep(ws.from, 0, ss, "left"), "up" === ws.kind && (this.climbed = ws.fromClimbed))
      }
      decide(ss, ws, Gs, us) {
        const {
          dropping: ns,
          masked: cs
        } = Gs;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: us,
          step: this.step,
          fps: Math.round(10 * ss) / 10,
          windows: ws,
          masked: cs,
          dropping: ns
        });
        const Es = this.phase;
        switch (Es.kind) {
          case "watch": {
            cs || 1 !== ws || (this.baseFps[this.baseNext] = ss, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Es = !ns && this.keptAfterDip(this.step) && ss >= this.keptFps[this.step] * Qs.recoverGain;
            return void this.watch(ss, ws, Fs(Gs, Es, !1), ns, cs, us)
          }
          case "down": {
            if (Es.judged += ws, Es.fpsSum += ss * ws, Es.minFps = Math.min(Es.minFps, ss), cs || (Es.clean += ws, Es.cleanFpsSum += ss * ws, Es.cleanMinFps = Math.min(Es.cleanMinFps, ss)), Es.judged < ks.judgeWindows) return;
            const Gs = Es.clean > 0 ? Es.cleanFpsSum / Es.clean : Es.fpsSum / Es.judged;
            if (Gs >= Es.fromFps * ks.keepGain) {
              const ss = Es.clean > 0 ? Es.cleanMinFps : Es.minFps;
              this.keepDown(Es.from, Es.fromFps, Gs, Math.min(ss, Es.fromFps * ks.keepGain), us)
            } else this.noGainFrom(Es, Gs, us);
            return
          }
          case "up": {
            const ws = this.keptAfterDip(Es.from),
              Ks = Fs(Gs, ws && !ns, !0);
            if ("hold" === Ks && (Es.maskedHolds += cs ? 1 : 0, ++Es.holds <= Qs.trialHoldWindows)) return;
            if ("rise" !== Ks) return cs || "hold" === Ks && Es.maskedHolds > 0 ? this.spoilTrial(Es, ss, us) : this.failTrialOf(Es, ss, us), void(this.climbed = Es.fromClimbed);
            if (Es.fpsSum += ss, cs || (Es.cleanJudged++, Es.cleanFpsSum += ss), ++Es.judged >= Qs.trialWindows) {
              const Gs = Es.cleanJudged > 0,
                ns = Gs ? Es.cleanFpsSum / Es.cleanJudged : Es.fpsSum / Es.judged;
              if (ws && !this.probeBarMet(ns, Es.baseFps)) return Gs ? this.failTrialOf(Es, ss, us) : this.spoilTrial(Es, ss, us), void(this.climbed = Es.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Es.from,
                heldWindows: 0,
                below: Es.fromClimbed
              }, this.lenientUpFps[this.step] = ws ? Es.fpsSum / Es.judged : 0, this.lenientUpAtMs[this.step] = us, this.record(us, ss, "up_kept")
            }
            return
          }
        }
      }
      watch(ss, ws, Gs, us, ns, cs) {
        const Es = this.climbed;
        null !== Es && !us && !ns && ++Es.heldWindows >= Qs.heldWindows && (this.climbed = null, this.record(cs, ss, "held"), this.hooks.held(this.step)), us ? (this.dropRun += ws, this.dropRunFpsSum += ss * ws, this.dropRunMasked ||= ns, ns || (this.dropRunClean += ws, this.dropRunCleanFpsSum += ss * ws)) : this.resetDropRun(), "hold" !== Gs && (this.cleanRun = "rise" === Gs ? this.cleanRun + 1 : 0), us ? this.probeQuiet = 0 : ns || this.probeQuiet++;
        const Ks = null !== this.climbed ? Qs : ks;
        if (this.dropRun >= (this.dropRunMasked ? Ks.maskedWindows : Ks.dropWindows)) {
          const ws = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            Gs = this.dropRunClean >= ks.dropWindows && ws < this.noGainFps[this.step] * Ms.heavierShare;
          this.resetDropRun();
          const us = this.climbed;
          return void(null !== us ? (this.failUp(this.step, us.from, ss, cs), this.climbed = us.below) : this.step < this.lowest && (Gs || this.waitOver(cs)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: ws,
            early: !this.waitOver(cs),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, ws, cs, "down")))
        }
        const bs = this.step - 1;
        bs < 0 || cs < this.upUntilMs[bs] || (this.cleanRun >= (this.climbing ? Qs.climbWindows : Qs.cleanWindows) ? this.tryUp(ss, cs, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= ls.windows && this.baseCount > 0 && cs >= this.probeUntilMs[bs] && this.tryUp(ss, cs, "probe"))
      }
      tryUp(ss, ws, Gs) {
        const us = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: us,
          probe: "probe" === Gs,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ss, ws, Gs)
      }
      probeBarMet(ss, ws) {
        return 0 === this.probeShare || 0 === ws || ss >= Math.min(ws, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ss = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ss, ws) => ss - ws)),
          ws = ss.length >> 1;
        return 0 === ss.length ? 0 : ss.length % 2 === 1 ? ss[ws] : (ss[ws - 1] + ss[ws]) / 2
      }
      waitOver(ss) {
        return !(0 === this.step && null !== this.noGain && ss < this.noGain.untilMs) && ss >= this.downUntilMs[this.step]
      }
      keptAfterDip(ss) {
        return this.keptFps[ss] > 0
      }
      keepDown(ss, ws, Gs, us, ns) {
        this.watchAt(this.step), this.keptFps[this.step] = us;
        const cs = this.lenientUpFps[ss];
        cs > 0 && ns - this.lenientUpAtMs[ss] < Qs.lenientFailMs && ws * Qs.recoverGain >= cs && this.failTrial(ss, ns), this.downBackoffMs[ss] = 0, this.noGainFps[ss] = 0, this.record(ns, Gs, "down_kept"), 0 === ss && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Uo(this.step)
      }
      noGainFrom(ss, ws, Gs) {
        var us, ns;
        let {
          from: cs,
          fromFps: Es,
          early: Ks
        } = ss;
        const bs = 0 === cs && this.storesNoGain,
          os = bs ? null !== (us = null === (ns = this.noGain) || void 0 === ns ? void 0 : ns.backoffMs) && void 0 !== us ? us : 0 : this.downBackoffMs[cs],
          Zs = 0 === os ? Ts : Ks ? os : Math.min(2 * os, hs),
          Us = Math.max(Es, ws);
        this.downBackoffMs[cs] = Zs, this.downUntilMs[cs] = Gs + Zs, this.noGainFps[cs] = Us, bs && (this.noGain = {
          untilMs: Gs + Zs,
          backoffMs: Zs,
          fps: Us
        }, this.hooks.noGain(this.noGain)), this.watchAt(cs), this.setStep(cs, ws, Gs, "no_gain")
      }
      spoilTrial(ss, ws, Gs) {
        ss.probe && (this.probeUntilMs[this.step] = Gs + Qs.failWaitsMs[0]), this.watchAt(ss.from), this.setStep(ss.from, ws, Gs, "spoiled")
      }
      failTrialOf(ss, ws, Gs) {
        if (!ss.probe) return void this.failUp(this.step, ss.from, ws, Gs);
        const us = Qs.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Gs + us[Math.min(++this.probeFailures[this.step], us.length) - 1], this.watchAt(ss.from), this.setStep(ss.from, ws, Gs, "up_failed")
      }
      failUp(ss, ws, Gs, us) {
        this.failTrial(ss, us), this.watchAt(ws), this.setStep(ws, Gs, us, "up_failed")
      }
      failTrial(ss, ws) {
        this.climbing = !1, this.lenientUpFps[ss] = 0;
        const Gs = Qs.failWaitsMs;
        this.upUntilMs[ss] = ws + Gs[Math.min(++this.upFailures[ss], Gs.length) - 1], this.hooks.upFailed(ss)
      }
      watchAt(ss) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ss === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ss, ws, Gs, us) {
        const ns = ss !== this.step;
        ns && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ss, this.record(Gs, ws, us), ns && (this.slowStartMs = -1, this.resized(Gs), this.hooks.changed(ss))
      }
      record(ss, ws, Gs) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ss,
          step: this.step,
          fps: Math.round(10 * ws) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Gs
        })
      }
    }
    var ts = Gs(37220),
      Rs = Gs(2743),
      Ws = Gs(5468),
      Vs = Gs(37224);
    const Ls = "autoGraphics",
      ps = "autoGraphicsProbe",
      vs = 6048e5,
      Ys = "startScale";

    function as() {
      return (0, bs.S)(ns.e.get("clientEscMenuOptions").pixelScale) * (0, bs.O)()
    }

    function fs() {
      const ss = as(),
        ws = (0, bs.t)(ss);
      return (0, Us.c)() ? function(ss, ws) {
        const Gs = Zw(ss, ws) + 1;
        return ss.slice(Gs < ss.length ? Gs : 0)
      }(ws, ss) : null === (0, Us.j)() ? ws : ws.slice(Zw(ws, ss))
    }
    let Ns = null;

    function Xs() {
      if (null === Ns) {
        const ss = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: ws,
            weakKeepShare: Gs
          } = os.d.probe;
        if (null === ss) Ns = {
          share: (0, Zs.g)() ? Gs : 0,
          byUrl: !1
        };
        else {
          const us = Number(ss),
            ns = 1 === us ? (0, Rs.c)() ? Gs : ws : us > .5 && us < 1 ? us : 0;
          0 !== us && 0 === ns && console.warn(`?stepProbe=${ss} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ns = {
            share: ns,
            byUrl: ns > 0
          }
        }
      }
      return Ns
    }

    function As() {
      return Xs().share
    }

    function ds() {
      return Xs().byUrl ? ps : Ls
    }

    function is() {
      const ss = Ps.f.getItem(ds());
      return "object" !== typeof ss || null === ss || "string" !== typeof ss.gpu ? null : ss
    }

    function sw(ss) {
      return {
        untilEpochMs: Date.now() + (ss.untilMs - performance.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }

    function ww(ss) {
      return void 0 === ss || "number" !== typeof ss.fps ? null : {
        untilMs: performance.now() + (ss.untilEpochMs - Date.now()),
        backoffMs: ss.backoffMs,
        fps: ss.fps
      }
    }
    let Gw = null;

    function uw() {
      if (null === Gw) {
        const ss = new URLSearchParams(window.location.search).get("msaa");
        Gw = ns.e.get("clientEscMenuOptions").antiAliasing && ("0" === ss || "1" !== ss && !(0, Ks.h)("antiAliasing") && (0, Rs.c)())
      }
      return Gw
    }

    function nw(ss) {
      const ws = "number" === typeof ss ? Date.now() - ss : -1;
      return ws >= 0 && ws < vs
    }
    let Ew = null;

    function Jw() {
      return Ew ??= (0, cs.getDeviceDefaultPixelScale)(), Kw(Ew)
    }

    function Kw(ss) {
      const ws = ns.e.get("clientEscMenuOptions");
      return ws.pixelSmoothing && !(0, Ks.h)("pixelScale") && ws.pixelScale === ss
    }
    let jw = null,
      bw = 0;

    function ow() {
      if (null === jw || bw !== as()) {
        var ss;
        bw = as();
        const ws = Number(null !== (ss = new URLSearchParams(window.location.search).get(Ys)) && void 0 !== ss ? ss : ""),
          Gs = fs();
        if (ws > 0 && ws <= 1) jw = (0, bs.G)(Gs, Gs[0] / ws);
        else {
          const ss = is(),
            ws = Zw(Gs, as()),
            us = !(0, Rs.k)() && nw(null === ss || void 0 === ss ? void 0 : ss.heldAt) && (null === ss || void 0 === ss ? void 0 : ss.heldTarget) === as() ? null === ss || void 0 === ss ? void 0 : ss.heldN : void 0;
          jw = "number" === typeof us ? Math.min(ws, (0, bs.G)(Gs, us)) : ws
        }
      }
      return jw
    }

    function Zw(ss, ws) {
      return (0, bs.G)(ss, (0, bs.K)(ws))
    }

    function Uw(ss, ws, Gs) {
      const us = ss.length - 1;
      return !(0, cs.isMobile)() || As() > 0 && ((0, Rs.c)() || (0, Zs.g)()) ? us : Math.min(us, Math.max(Gs, Zw(ss, ws) + os.d.pixels.mobileRungsBelowStart))
    }

    function Pw(ss, ws) {
      var Gs;
      const us = ws.indexOf(null !== (Gs = ss.failedUpN) && void 0 !== Gs ? Gs : -1);
      return us >= 0 && nw(ss.failedUpAt) ? {
        step: us,
        untilMs: performance.now() + os.d.stepUp.failWaitsMs[0]
      } : null
    }
    let xw = null,
      qw = !1,
      kw = "";
    const Qw = new Set;

    function Mw() {
      for (const ss of Qw) ss()
    }

    function lw() {
      return qw ? null : (Bw(), null === xw ? (null !== Ew || null !== (0, cs.peekGpuVendor)() ? Jw() : Kw(1)) ? ow() : null : Jw() ? xw.currentStep() : null)
    }

    function Cw() {
      const ss = lw();
      if (null === ss) return null;
      const ws = fs(),
        Gs = ws[Math.min(ss, ws.length - 1)];
      return Gs === mw() ? null : Gs
    }

    function mw() {
      return (0, bs.B)(ns.e.get("clientEscMenuOptions").pixelScale, (0, bs.O)())
    }

    function gw() {
      if (!(0, Us.c)()) return mw();
      const ss = fs();
      return ss[Zw(ss, as())]
    }

    function rw() {
      const ss = null === xw ? null : Cw();
      return null !== ss && ss !== gw()
    }

    function Dw() {
      const ss = null === xw ? null : Cw();
      return null !== ss && ss > gw()
    }

    function yw() {
      Mw()
    }

    function Fw(ss) {
      return Qw.add(ss), () => {
        Qw.delete(ss)
      }
    }

    function zw(ss, ws, Gs) {
      var ns;
      if (null !== xw || qw || (0, Rs.k)()) return;
      const cs = (0, ts.b)(ss, ws, Gs);
      null !== cs && ((0, Rs.n)(cs.vendor), "" !== cs.renderer && (0, us.w)(cs.vendor, cs.renderer)), kw = `${ss}:${(null===cs||void 0===cs?void 0:cs.renderer)||(null===cs||void 0===cs?void 0:cs.vendor)||""}`, (null === (ns = is()) || void 0 === ns ? void 0 : ns.gpu) !== kw && (Ps.f.setItem(ds(), {
        gpu: kw
      }), jw = null), ew(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ss;
          null === (ss = xw) || void 0 === ss || ss.hidden()
        } catch (ws) {
          Vw(), console.error("The quality steps stopped", ws)
        }
      }))
    }
    let Ow = 0,
      Iw = !0;

    function ew() {
      var ss;
      const ws = null !== (ss = is()) && void 0 !== ss ? ss : {
          gpu: kw
        },
        Gs = fs();
      Ow = as();
      const us = ow();
      Iw = Gs[0] === (0, bs.t)(Ow)[0] && null === (0, Us.j)(), xw = new Ss({
          changed: Mw,
          Uo: () => {
            Hw({
              heldN: void 0
            })
          },
          held: ss => {
            var ws;
            const Gs = fs()[ss],
              us = {
                heldN: Gs,
                heldAt: Date.now(),
                heldTarget: as()
              };
            (null === (ws = is()) || void 0 === ws ? void 0 : ws.failedUpN) === Gs && (us.failedUpN = void 0), Hw(us)
          },
          upFailed: ss => {
            Hw({
              failedUpN: fs()[ss],
              failedUpAt: Date.now()
            })
          },
          noGain: ss => {
            Hw({
              noGain: null === ss ? void 0 : sw(ss)
            })
          }
        }, {
          lowest: Uw(Gs, Ow, us),
          startStep: us,
          noGain: Iw ? ww(ws.noGain) : null,
          storesNoGain: Iw,
          upWait: Pw(ws, Gs),
          probeShare: As(),
          fpsCap: (0, Us.j)()
        }),
        function(ss) {
          const ws = {
            get step() {
              return ss.currentStep()
            },
            get n() {
              var ss;
              return null !== (ss = Cw()) && void 0 !== ss ? ss : mw()
            },
            get scale() {
              var ss;
              return (0, bs.t)(as())[0] / (null !== (ss = Cw()) && void 0 !== ss ? ss : mw())
            },
            get msaaOff() {
              return uw()
            },
            get probeShare() {
              return As()
            },
            log: ss.log,
            windows: ss.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: ws,
            configurable: !0
          })
        }(xw), Mw()
    }

    function Bw() {
      null !== xw && as() !== Ow && (jw = null, ew())
    }

    function Hw(ss) {
      Ps.f.setItem(ds(), {
        ...is(),
        ...ss,
        gpu: kw
      })
    }
    let Tw = 0,
      hw = 0,
      Sw = 0,
      tw = !1;

    function Rw() {
      Tw++
    }

    function Ww(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Bw(), null !== xw && (ss - Sw >= 1e3 && (tw = Tw - hw > os.d.sceneChange.meshesPerSecond, hw = Tw, Sw = ss), Vs.d.isHeld() || Ws.e.isHeld() ? xw.paused(ss) : xw.frame(ss, ws, Gs && !document.hidden && Jw(), tw || us > 0 || (0, Es.j)()))
    }

    function Vw() {
      if (!qw) {
        qw = !0, null !== xw && (xw = null, Iw && Hw({
          noGain: void 0
        }));
        try {
          Mw()
        } catch (ss) {
          console.error("The quality steps' resize to the player's n failed", ss)
        }
      }
    }

    function Lw() {
      var ss;
      null === (ss = xw) || void 0 === ss || ss.resized(performance.now())
    }
  },
  37220: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(100),
      ns = Gs(761);

    function cs(ss, ws, Gs) {
      if ("webgpu" === ss) return Gs ? ((0, us.seedGpuVendor)(Gs), {
        vendor: Gs,
        renderer: ""
      }) : null;
      try {
        const Gs = function(ss, ws) {
          if ("transferControlToOffscreen" in ws) return "webgl" === ss ? ws.getContext("webgl2") : ws.getContext("webgl");
          return ws.getContext("webgl2")
        }(ss, ws);
        "webgl" === ss && Gs && (0, ns.B)(Gs);
        const cs = null === Gs || void 0 === Gs ? void 0 : Gs.getExtension("WEBGL_debug_renderer_info");
        if (Gs && cs) {
          const ss = String(Gs.getParameter(cs.UNMASKED_VENDOR_WEBGL)),
            ws = String(Gs.getParameter(cs.UNMASKED_RENDERER_WEBGL));
          return (0, us.seedGpuVendor)(ss), (0, ns.F)(ss, ws), {
            vendor: ss,
            renderer: ws
          }
        }
        Gs && (0, ns.F)(String(Gs.getParameter(Gs.VENDOR)), String(Gs.getParameter(Gs.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);