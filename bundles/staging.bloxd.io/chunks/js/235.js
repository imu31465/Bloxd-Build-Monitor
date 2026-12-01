export const id = 235;
export const ids = [235];
export const modules = {
  35855: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => zr,
      g: () => wL,
      j: () => iL,
      n: () => FL,
      p: () => DL,
      r: () => aL,
      s: () => ZL,
      v: () => vL,
      w: () => jL,
      z: () => nL,
      A: () => xL
    });
    var pr = tr(278),
      sr = tr(26),
      Kr = tr(107),
      Cr = tr(1864),
      br = tr(5550),
      kr = tr(4295),
      Sr = tr(4297),
      Rr = tr(50);
    const {
      windows: Nr,
      target: yr,
      stepDown: qr,
      stepUp: Br,
      noGain: ar,
      probe: er
    } = Sr.d, Zr = 1e3 / 60 * 1.08, vr = 1e3 / 55, wr = 1e3 / 45, xr = 1e3 / 30 * .92, jr = 1e3 / 30 * 1.08;
    class gr {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(rr, Lr) {
        const tr = rr - this.lastMs;
        this.lastMs = rr;
        const pr = function(rr) {
          if (rr <= 0 || rr > 100) return -1;
          if (rr <= Zr) return 0;
          if (rr >= vr && rr <= wr) return 1;
          return rr >= xr && rr <= jr ? 2 : -1
        }(tr);
        0 === pr && 2 === this.runBand && Lr && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), pr !== this.runBand && (this.runBand = pr, this.runLength = 0), pr < 0 || ++this.runLength < 3 || (0 === pr ? this.votes60++ : 1 === pr ? (this.votesMid++, this.sumMidMs += tr) : (this.votes30++, Lr && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function cr(rr, Lr, tr) {
      const {
        fast: pr,
        masked: sr,
        longFrame: Kr,
        paced: Cr
      } = rr;
      return !Kr && (pr && !Cr || Lr) ? sr && !tr ? "hold" : "rise" : sr ? rr.dropping ? "break" : "hold" : (Kr ? pr || Lr : pr && !tr) ? "hold" : "break"
    }
    const lr = Nr.windowMs,
      fr = Nr.settleMs,
      ur = Nr.graceMs,
      Hr = Nr.minIntervals,
      Er = 1e3 * Hr / lr,
      Yr = Math.floor(1e4 / lr),
      Fr = ar.backoffMs,
      ir = ar.maxMs;
    class nr {
      constructor(rr, Lr) {
        let {
          lowest: tr,
          startStep: pr = 0,
          noGain: sr = null,
          upWait: Kr = null,
          probeShare: Cr = 0
        } = Lr;
        this.hooks = rr, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(er.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new gr, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = yr.maxFps, this.lowest = tr, this.probeShare = Cr, this.step = Math.min(pr, tr), this.noGain = sr, this.climbing = this.step > 0;
        const br = tr + 1;
        this.downUntilMs = new Array(br).fill(0), this.downBackoffMs = new Array(br).fill(0), this.noGainFps = new Array(br).fill(0), this.noGainFps[0] = null === sr ? 0 : sr.fps, this.keptFps = new Array(br).fill(0), this.lenientUpFps = new Array(br).fill(0), this.lenientUpAtMs = new Array(br).fill(0), this.upFailures = new Array(br).fill(0), this.upUntilMs = new Array(br).fill(0), this.probeFailures = new Array(br).fill(0), this.probeUntilMs = new Array(br).fill(0), null !== Kr && Kr.step >= 0 && Kr.step < br && (this.upUntilMs[Kr.step] = Kr.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(rr, tr && !pr), !tr) return void this.leave(rr);
        const sr = rr - this.lastFrameMs,
          Kr = this.resizeStall(rr);
        if (sr > 2e3 && !Kr && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = rr, this.quietUntilMs = Math.max(this.quietUntilMs, rr + ur), this.graceUntilMs = rr + ur, this.windowStartMs = -1, void(this.slowStartMs = -1);
        sr > 500 && (this.hitch(rr), Kr && (this.slowStartMs = -1)), this.lastFrameMs = rr, rr >= this.quietUntilMs && this.countWindow(rr, Lr, pr) || Lr && rr >= this.graceUntilMs && this.countSlow(rr, pr)
      }
      countWindow(rr, Lr, tr) {
        if (this.windowStartMs < 0) return !!Lr && (this.windowStartMs = rr, this.lastDrawnMs = rr, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = tr, !1);
        if (this.windowMasked ||= tr, !Lr) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, rr - this.lastDrawnMs), this.lastDrawnMs = rr;
        const pr = rr - this.windowStartMs;
        if (pr < lr) return !1;
        const sr = this.windowIntervals,
          Kr = 1e3 * sr / pr,
          Cr = this.windowHeld,
          br = this.windowMaxIntervalMs,
          kr = this.windowMasked;
        if (this.windowStartMs = -1, sr < Hr) return !1;
        this.slowStartMs = -1;
        const Sr = this.targetFps();
        return this.decide(Kr, 1, {
          fast: Kr >= Sr * yr.cleanShare,
          dropping: Kr < Sr * yr.dropShare,
          masked: kr,
          longFrame: br > yr.cleanMaxIntervalMs,
          paced: Cr > yr.maxHeldFrames && Kr < .999 * Sr
        }, rr), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(yr.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(rr, Lr) {
        if (this.slowStartMs < 0) return this.slowStartMs = rr, this.slowIntervals = 0, void(this.slowMasked = Lr);
        this.slowMasked ||= Lr, this.slowIntervals++;
        const tr = rr - this.slowStartMs;
        if (tr < 1e4) return;
        const pr = 1e3 * this.slowIntervals / tr,
          sr = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(rr, Lr), pr < Er && (this.windowStartMs = -1, this.decide(pr, Yr, {
          fast: !1,
          dropping: !0,
          masked: sr,
          longFrame: !1,
          paced: !1
        }, rr))
      }
      resizeStall(rr) {
        return this.lastFrameMs - this.resizedMs <= fr && rr - this.lastFrameMs <= 15e3
      }
      paused(rr) {
        this.refresh.frame(rr, !1), rr - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, rr + ur), this.graceUntilMs = rr + ur), this.lastFrameMs = rr, this.slowStartMs = -1, this.hitch(rr)
      }
      resized(rr) {
        this.resizedMs = rr, this.hitch(rr)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(rr) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(rr))
      }
      hitch(rr) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, rr + fr)
      }
      left(rr) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Lr = this.phase;
        "watch" !== Lr.kind && (this.phase = {
          kind: "watch"
        }, "down" === Lr.kind && (this.downUntilMs[Lr.from] = rr + Fr, this.noGainFps[Lr.from] = 0, 0 === Lr.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, rr + Fr)
        })), this.setStep(Lr.from, 0, rr, "left"), "up" === Lr.kind && (this.climbed = Lr.fromClimbed))
      }
      decide(rr, Lr, tr, pr) {
        const {
          dropping: sr,
          masked: Kr
        } = tr;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: pr,
          step: this.step,
          fps: Math.round(10 * rr) / 10,
          windows: Lr,
          masked: Kr,
          dropping: sr
        });
        const Cr = this.phase;
        switch (Cr.kind) {
          case "watch": {
            Kr || 1 !== Lr || (this.baseFps[this.baseNext] = rr, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Cr = !sr && this.keptAfterDip(this.step) && rr >= this.keptFps[this.step] * Br.recoverGain;
            return void this.watch(rr, Lr, cr(tr, Cr, !1), sr, Kr, pr)
          }
          case "down": {
            if (Cr.judged += Lr, Cr.fpsSum += rr * Lr, Cr.minFps = Math.min(Cr.minFps, rr), Kr || (Cr.clean += Lr, Cr.cleanFpsSum += rr * Lr, Cr.cleanMinFps = Math.min(Cr.cleanMinFps, rr)), Cr.judged < qr.judgeWindows) return;
            const tr = Cr.clean > 0 ? Cr.cleanFpsSum / Cr.clean : Cr.fpsSum / Cr.judged;
            if (tr >= Cr.fromFps * qr.keepGain) {
              const rr = Cr.clean > 0 ? Cr.cleanMinFps : Cr.minFps;
              this.keepDown(Cr.from, Cr.fromFps, tr, Math.min(rr, Cr.fromFps * qr.keepGain), pr)
            } else this.noGainFrom(Cr, tr, pr);
            return
          }
          case "up": {
            const Lr = this.keptAfterDip(Cr.from),
              br = cr(tr, Lr && !sr, !0);
            if ("hold" === br && (Cr.maskedHolds += Kr ? 1 : 0, ++Cr.holds <= Br.trialHoldWindows)) return;
            if ("rise" !== br) return Kr || "hold" === br && Cr.maskedHolds > 0 ? this.spoilTrial(Cr, rr, pr) : this.failTrialOf(Cr, rr, pr), void(this.climbed = Cr.fromClimbed);
            if (Cr.fpsSum += rr, Kr || (Cr.cleanJudged++, Cr.cleanFpsSum += rr), ++Cr.judged >= Br.trialWindows) {
              const tr = Cr.cleanJudged > 0,
                sr = tr ? Cr.cleanFpsSum / Cr.cleanJudged : Cr.fpsSum / Cr.judged;
              if (Lr && !this.probeBarMet(sr, Cr.baseFps)) return tr ? this.failTrialOf(Cr, rr, pr) : this.spoilTrial(Cr, rr, pr), void(this.climbed = Cr.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Cr.from,
                heldWindows: 0,
                below: Cr.fromClimbed
              }, this.lenientUpFps[this.step] = Lr ? Cr.fpsSum / Cr.judged : 0, this.lenientUpAtMs[this.step] = pr, this.record(pr, rr, "up_kept")
            }
            return
          }
        }
      }
      watch(rr, Lr, tr, pr, sr, Kr) {
        const Cr = this.climbed;
        null !== Cr && !pr && !sr && ++Cr.heldWindows >= Br.heldWindows && (this.climbed = null, this.record(Kr, rr, "QS"), this.hooks.QS(this.step)), pr ? (this.dropRun += Lr, this.dropRunFpsSum += rr * Lr, this.dropRunMasked ||= sr, sr || (this.dropRunClean += Lr, this.dropRunCleanFpsSum += rr * Lr)) : this.resetDropRun(), "hold" !== tr && (this.cleanRun = "rise" === tr ? this.cleanRun + 1 : 0), pr ? this.probeQuiet = 0 : sr || this.probeQuiet++;
        const br = null !== this.climbed ? Br : qr;
        if (this.dropRun >= (this.dropRunMasked ? br.maskedWindows : br.dropWindows)) {
          const Lr = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            tr = this.dropRunClean >= qr.dropWindows && Lr < this.noGainFps[this.step] * ar.heavierShare;
          this.resetDropRun();
          const pr = this.climbed;
          return void(null !== pr ? (this.failUp(this.step, pr.from, rr, Kr), this.climbed = pr.below) : this.step < this.lowest && (tr || this.waitOver(Kr)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Lr,
            early: !this.waitOver(Kr),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Lr, Kr, "down")))
        }
        const kr = this.step - 1;
        kr < 0 || Kr < this.upUntilMs[kr] || (this.cleanRun >= (this.climbing ? Br.climbWindows : Br.cleanWindows) ? this.tryUp(rr, Kr, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= er.windows && this.baseCount > 0 && Kr >= this.probeUntilMs[kr] && this.tryUp(rr, Kr, "probe"))
      }
      tryUp(rr, Lr, tr) {
        const pr = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: pr,
          probe: "probe" === tr,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, rr, Lr, tr)
      }
      probeBarMet(rr, Lr) {
        return 0 === this.probeShare || 0 === Lr || rr >= Math.min(Lr, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const rr = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((rr, Lr) => rr - Lr)),
          Lr = rr.length >> 1;
        return 0 === rr.length ? 0 : rr.length % 2 === 1 ? rr[Lr] : (rr[Lr - 1] + rr[Lr]) / 2
      }
      waitOver(rr) {
        return !(0 === this.step && null !== this.noGain && rr < this.noGain.untilMs) && rr >= this.downUntilMs[this.step]
      }
      keptAfterDip(rr) {
        return this.keptFps[rr] > 0
      }
      keepDown(rr, Lr, tr, pr, sr) {
        this.watchAt(this.step), this.keptFps[this.step] = pr;
        const Kr = this.lenientUpFps[rr];
        Kr > 0 && sr - this.lenientUpAtMs[rr] < Br.lenientFailMs && Lr * Br.recoverGain >= Kr && this.failTrial(rr, sr), this.downBackoffMs[rr] = 0, this.noGainFps[rr] = 0, this.record(sr, tr, "down_kept"), 0 === rr && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.eN(this.step)
      }
      noGainFrom(rr, Lr, tr) {
        var pr, sr;
        let {
          from: Kr,
          fromFps: Cr,
          early: br
        } = rr;
        const kr = 0 === Kr ? null !== (pr = null === (sr = this.noGain) || void 0 === sr ? void 0 : sr.backoffMs) && void 0 !== pr ? pr : 0 : this.downBackoffMs[Kr],
          Sr = 0 === kr ? Fr : br ? kr : Math.min(2 * kr, ir),
          Rr = Math.max(Cr, Lr);
        this.downBackoffMs[Kr] = Sr, this.downUntilMs[Kr] = tr + Sr, this.noGainFps[Kr] = Rr, 0 === Kr && (this.noGain = {
          untilMs: tr + Sr,
          backoffMs: Sr,
          fps: Rr
        }, this.hooks.noGain(this.noGain)), this.watchAt(Kr), this.setStep(Kr, Lr, tr, "no_gain")
      }
      spoilTrial(rr, Lr, tr) {
        rr.probe && (this.probeUntilMs[this.step] = tr + Br.failWaitsMs[0]), this.watchAt(rr.from), this.setStep(rr.from, Lr, tr, "spoiled")
      }
      failTrialOf(rr, Lr, tr) {
        if (!rr.probe) return void this.failUp(this.step, rr.from, Lr, tr);
        const pr = Br.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = tr + pr[Math.min(++this.probeFailures[this.step], pr.length) - 1], this.watchAt(rr.from), this.setStep(rr.from, Lr, tr, "up_failed")
      }
      failUp(rr, Lr, tr, pr) {
        this.failTrial(rr, pr), this.watchAt(Lr), this.setStep(Lr, tr, pr, "up_failed")
      }
      failTrial(rr, Lr) {
        this.climbing = !1, this.lenientUpFps[rr] = 0;
        const tr = Br.failWaitsMs;
        this.upUntilMs[rr] = Lr + tr[Math.min(++this.upFailures[rr], tr.length) - 1], this.hooks.upFailed(rr)
      }
      watchAt(rr) {
        this.phase = {
          kind: "watch"
        }, this.climbed = rr === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(rr, Lr, tr, pr) {
        const sr = rr !== this.step;
        sr && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = rr, this.record(tr, Lr, pr), sr && (this.slowStartMs = -1, this.resized(tr), this.hooks.changed(rr))
      }
      record(rr, Lr, tr) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: rr,
          step: this.step,
          fps: Math.round(10 * Lr) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: tr
        })
      }
    }
    var Dr = tr(35864),
      Tr = tr(4306),
      Jr = tr(4697),
      Wr = tr(35871);
    const Pr = "autoGraphics",
      or = "autoGraphicsProbe",
      Or = 6048e5,
      Ar = "startScale";

    function dr() {
      return (0, kr.N)(sr.d.get("clientEscMenuOptions").pixelScale) * (0, kr.I)()
    }

    function Ir() {
      return (0, kr.t)(dr())
    }
    let Xr = null;

    function Mr() {
      if (null === Xr) {
        const rr = new URLSearchParams(window.location.search).get("stepProbe"),
          Lr = Number(null !== rr && void 0 !== rr ? rr : ""),
          {
            keepShare: tr,
            weakKeepShare: pr
          } = Sr.d.probe;
        Xr = 1 === Lr ? (0, Tr.g)() ? pr : tr : Lr > .5 && Lr < 1 ? Lr : 0, null !== rr && 0 !== Lr && 0 === Xr && console.warn(`?stepProbe=${rr} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return Xr
    }

    function hr() {
      return Mr() > 0 ? or : Pr
    }

    function mr() {
      const rr = Rr.h.getItem(hr());
      return "object" !== typeof rr || null === rr || "string" !== typeof rr.gpu ? null : rr
    }

    function Gr(rr) {
      return {
        untilEpochMs: Date.now() + (rr.untilMs - performance.now()),
        backoffMs: rr.backoffMs,
        fps: rr.fps
      }
    }

    function Qr(rr) {
      return void 0 === rr || "number" !== typeof rr.fps ? null : {
        untilMs: performance.now() + (rr.untilEpochMs - Date.now()),
        backoffMs: rr.backoffMs,
        fps: rr.fps
      }
    }
    let Vr = null;

    function zr() {
      if (null === Vr) {
        const rr = new URLSearchParams(window.location.search).get("msaa");
        Vr = sr.d.get("clientEscMenuOptions").antiAliasing && ("0" === rr || "1" !== rr && !(0, br.f)("antiAliasing") && (0, Tr.g)())
      }
      return Vr
    }

    function Ur(rr) {
      const Lr = "number" === typeof rr ? Date.now() - rr : -1;
      return Lr >= 0 && Lr < Or
    }
    let rL = null;

    function LL() {
      return rL ??= (0, Kr.getDeviceDefaultPixelScale)(), tL(rL)
    }

    function tL(rr) {
      const Lr = sr.d.get("clientEscMenuOptions");
      return Lr.pixelSmoothing && !(0, br.f)("pixelScale") && Lr.pixelScale === rr
    }
    let pL = null,
      sL = 0;

    function KL() {
      if (null === pL || sL !== dr()) {
        var rr;
        sL = dr();
        const Lr = Number(null !== (rr = new URLSearchParams(window.location.search).get(Ar)) && void 0 !== rr ? rr : ""),
          tr = Ir();
        if (Lr > 0 && Lr <= 1) pL = (0, kr.E)(tr, tr[0] / Lr);
        else {
          const rr = mr(),
            Lr = CL(tr, dr()),
            pr = !(0, Tr.i)() && Ur(null === rr || void 0 === rr ? void 0 : rr.heldAt) && (null === rr || void 0 === rr ? void 0 : rr.heldTarget) === dr() ? null === rr || void 0 === rr ? void 0 : rr.heldN : void 0;
          pL = "number" === typeof pr ? Math.min(Lr, (0, kr.E)(tr, pr)) : Lr
        }
      }
      return pL
    }

    function CL(rr, Lr) {
      return (0, kr.E)(rr, (0, kr.F)(Lr))
    }

    function bL(rr, Lr, tr) {
      const pr = rr.length - 1;
      return !(0, Kr.isMobile)() || Mr() > 0 && (0, Tr.g)() ? pr : Math.min(pr, Math.max(tr, CL(rr, Lr) + Sr.d.pixels.mobileRungsBelowStart))
    }

    function kL(rr, Lr) {
      var tr;
      const pr = Lr.indexOf(null !== (tr = rr.failedUpN) && void 0 !== tr ? tr : -1);
      return pr >= 0 && Ur(rr.failedUpAt) ? {
        step: pr,
        untilMs: performance.now() + Sr.d.stepUp.failWaitsMs[0]
      } : null
    }
    let SL = null,
      RL = !1,
      NL = "";
    const yL = new Set;

    function qL() {
      for (const rr of yL) rr()
    }

    function BL() {
      return RL ? null : (lL(), null === SL ? (null !== rL || null !== (0, Kr.peekGpuVendor)() ? LL() : tL(1)) ? KL() : null : LL() ? SL.currentStep() : null)
    }

    function aL() {
      const rr = BL();
      if (null === rr) return null;
      const Lr = Ir(),
        tr = Lr[Math.min(rr, Lr.length - 1)];
      return tr === eL() ? null : tr
    }

    function eL() {
      return (0, kr.x)(sr.d.get("clientEscMenuOptions").pixelScale, (0, kr.I)())
    }

    function ZL() {
      return null !== SL && null !== aL()
    }

    function vL() {
      if (null === SL) return !1;
      const rr = aL();
      return null !== rr && rr > eL()
    }

    function wL() {
      qL()
    }

    function xL(rr) {
      return yL.add(rr), () => {
        yL.delete(rr)
      }
    }

    function jL(rr, Lr, tr) {
      var sr;
      if (null !== SL || RL || (0, Tr.i)()) return;
      const Kr = (0, Dr.d)(rr, Lr, tr);
      null !== Kr && ((0, Tr.m)(Kr.vendor), "" !== Kr.renderer && (0, pr.k)(Kr.vendor, Kr.renderer)), NL = `${rr}:${(null===Kr||void 0===Kr?void 0:Kr.renderer)||(null===Kr||void 0===Kr?void 0:Kr.vendor)||""}`, (null === (sr = mr()) || void 0 === sr ? void 0 : sr.gpu) !== NL && (Rr.h.setItem(hr(), {
        gpu: NL
      }), pL = null), cL(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var rr;
          null === (rr = SL) || void 0 === rr || rr.hidden()
        } catch (Lr) {
          nL(), console.error("The quality steps stopped", Lr)
        }
      }))
    }
    let gL = 0;

    function cL() {
      var rr;
      const Lr = null !== (rr = mr()) && void 0 !== rr ? rr : {
          gpu: NL
        },
        tr = Ir();
      gL = dr();
      const pr = KL();
      SL = new nr({
          changed: qL,
          eN: () => {
            fL({
              heldN: void 0
            })
          },
          QS: rr => {
            var Lr;
            const tr = Ir()[rr],
              pr = {
                heldN: tr,
                heldAt: Date.now(),
                heldTarget: dr()
              };
            (null === (Lr = mr()) || void 0 === Lr ? void 0 : Lr.failedUpN) === tr && (pr.failedUpN = void 0), fL(pr)
          },
          upFailed: rr => {
            fL({
              failedUpN: Ir()[rr],
              failedUpAt: Date.now()
            })
          },
          noGain: rr => {
            fL({
              noGain: null === rr ? void 0 : Gr(rr)
            })
          }
        }, {
          lowest: bL(tr, gL, pr),
          startStep: pr,
          noGain: Qr(Lr.noGain),
          upWait: kL(Lr, tr),
          probeShare: Mr()
        }),
        function(rr) {
          const Lr = {
            get step() {
              return rr.currentStep()
            },
            get n() {
              var rr;
              return null !== (rr = aL()) && void 0 !== rr ? rr : eL()
            },
            get scale() {
              var rr;
              return Ir()[0] / (null !== (rr = aL()) && void 0 !== rr ? rr : eL())
            },
            get msaaOff() {
              return zr()
            },
            get probeShare() {
              return Mr()
            },
            log: rr.log,
            windows: rr.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Lr,
            configurable: !0
          })
        }(SL), qL()
    }

    function lL() {
      null !== SL && dr() !== gL && (pL = null, cL())
    }

    function fL(rr) {
      Rr.h.setItem(hr(), {
        ...mr(),
        ...rr,
        gpu: NL
      })
    }
    let uL = 0,
      HL = 0,
      EL = 0,
      YL = !1;

    function FL() {
      uL++
    }

    function iL(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      lL(), null !== SL && (rr - EL >= 1e3 && (YL = uL - HL > Sr.d.sceneChange.meshesPerSecond, HL = uL, EL = rr), Wr.b.isHeld() || Jr.c.isHeld() ? SL.paused(rr) : SL.frame(rr, Lr, tr && !document.hidden && LL(), YL || pr > 0 || (0, Cr.s)()))
    }

    function nL() {
      if (!RL) {
        RL = !0, null !== SL && (SL = null, fL({
          noGain: void 0
        }));
        try {
          qL()
        } catch (rr) {
          console.error("The quality steps' resize to the player's n failed", rr)
        }
      }
    }

    function DL() {
      var rr;
      null === (rr = SL) || void 0 === rr || rr.resized(performance.now())
    }
  },
  35864: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(107),
      sr = tr(142);

    function Kr(rr, Lr, tr) {
      if ("webgpu" === rr) return tr ? ((0, pr.seedGpuVendor)(tr), {
        vendor: tr,
        renderer: ""
      }) : null;
      try {
        const tr = function(rr, Lr) {
          if ("transferControlToOffscreen" in Lr) return "webgl" === rr ? Lr.getContext("webgl2") : Lr.getContext("webgl");
          return Lr.getContext("webgl2")
        }(rr, Lr);
        "webgl" === rr && tr && (0, sr.G)(tr);
        const Kr = null === tr || void 0 === tr ? void 0 : tr.getExtension("WEBGL_debug_renderer_info");
        if (tr && Kr) {
          const rr = String(tr.getParameter(Kr.UNMASKED_VENDOR_WEBGL)),
            Lr = String(tr.getParameter(Kr.UNMASKED_RENDERER_WEBGL));
          return (0, pr.seedGpuVendor)(rr), (0, sr.L)(rr, Lr), {
            vendor: rr,
            renderer: Lr
          }
        }
        tr && (0, sr.L)(String(tr.getParameter(tr.VENDOR)), String(tr.getParameter(tr.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);