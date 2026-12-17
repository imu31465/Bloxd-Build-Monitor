export const id = 294;
export const ids = [294];
export const modules = {
  38863: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zD,
      g: () => lD,
      i: () => DM,
      l: () => OM,
      m: () => TM,
      q: () => iD,
      r: () => fD,
      v: () => ND,
      z: () => qD,
      C: () => MM,
      F: () => dD
    });
    var TO = MO(901),
      SO = MO(13),
      HO = MO(96),
      IO = MO(2146),
      uO = MO(6925),
      kO = MO(5782),
      aO = MO(5788),
      QO = MO(5945),
      LO = MO(5928),
      gO = MO(5950),
      zO = MO(5955),
      EO = MO(27);
    const {
      windows: PO,
      target: xO,
      stepDown: XO,
      stepUp: pO,
      noGain: wO,
      probe: CO
    } = aO.c, ZO = 1e3 / 60 * 1.08, KO = 1e3 / 55, UO = 1e3 / 45, sO = 1e3 / 30 * .92, AO = 1e3 / 30 * 1.08;
    class RO {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(OO, DO) {
        const MO = OO - this.lastMs;
        this.lastMs = OO;
        const TO = function(OO) {
          if (OO <= 0 || OO > 100) return -1;
          if (OO <= ZO) return 0;
          if (OO >= KO && OO <= UO) return 1;
          return OO >= sO && OO <= AO ? 2 : -1
        }(MO);
        0 === TO && 2 === this.runBand && DO && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), TO !== this.runBand && (this.runBand = TO, this.runLength = 0), TO < 0 || ++this.runLength < 3 || (0 === TO ? this.votes60++ : 1 === TO ? (this.votesMid++, this.sumMidMs += MO) : (this.votes30++, DO && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function jO(OO, DO, MO) {
      const {
        fast: TO,
        masked: SO,
        longFrame: HO,
        paced: IO
      } = OO;
      return !HO && (TO && !IO || DO) ? SO && !MO ? "hold" : "rise" : SO ? OO.dropping ? "break" : "hold" : (HO ? TO || DO : TO && !MO) ? "hold" : "break"
    }
    const eO = PO.windowMs,
      yO = PO.settleMs,
      iO = PO.graceMs,
      YO = PO.minIntervals,
      WO = 1e3 * YO / eO,
      fO = Math.floor(1e4 / eO),
      NO = wO.backoffMs,
      lO = wO.maxMs;
    class dO {
      constructor(OO, DO) {
        let {
          lowest: MO,
          startStep: TO = 0,
          noGain: SO = null,
          storesNoGain: HO = !0,
          upWait: IO = null,
          probeShare: uO = 0,
          fpsCap: kO = null
        } = DO;
        this.hooks = OO, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(CO.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new RO, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(xO.maxFps, null !== kO && void 0 !== kO ? kO : xO.maxFps), this.lastTargetFps = this.maxFps, this.lowest = MO, this.probeShare = uO, this.step = Math.min(TO, MO), this.storesNoGain = HO, this.noGain = HO ? SO : null, this.climbing = this.step > 0;
        const aO = MO + 1;
        this.downUntilMs = new Array(aO).fill(0), this.downBackoffMs = new Array(aO).fill(0), this.noGainFps = new Array(aO).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(aO).fill(0), this.lenientUpFps = new Array(aO).fill(0), this.lenientUpAtMs = new Array(aO).fill(0), this.upFailures = new Array(aO).fill(0), this.upUntilMs = new Array(aO).fill(0), this.probeFailures = new Array(aO).fill(0), this.probeUntilMs = new Array(aO).fill(0), null !== IO && IO.step >= 0 && IO.step < aO && (this.upUntilMs[IO.step] = IO.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(OO, MO && !TO), !MO) return void this.leave(OO);
        const SO = OO - this.lastFrameMs,
          HO = this.resizeStall(OO);
        if (SO > 2e3 && !HO && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = OO, this.quietUntilMs = Math.max(this.quietUntilMs, OO + iO), this.graceUntilMs = OO + iO, this.windowStartMs = -1, void(this.slowStartMs = -1);
        SO > 500 && (this.hitch(OO), HO && (this.slowStartMs = -1)), this.lastFrameMs = OO, OO >= this.quietUntilMs && this.countWindow(OO, DO, TO) || DO && OO >= this.graceUntilMs && this.countSlow(OO, TO)
      }
      countWindow(OO, DO, MO) {
        if (this.windowStartMs < 0) return !!DO && (this.windowStartMs = OO, this.lastDrawnMs = OO, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = MO, !1);
        if (this.windowMasked ||= MO, !DO) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, OO - this.lastDrawnMs), this.lastDrawnMs = OO;
        const TO = OO - this.windowStartMs;
        if (TO < eO) return !1;
        const SO = this.windowIntervals,
          HO = 1e3 * SO / TO,
          IO = this.windowHeld,
          uO = this.windowMaxIntervalMs,
          kO = this.windowMasked;
        if (this.windowStartMs = -1, SO < YO) return !1;
        this.slowStartMs = -1;
        const aO = this.targetFps();
        return this.decide(HO, 1, {
          fast: HO >= aO * xO.cleanShare,
          dropping: HO < aO * xO.dropShare,
          masked: kO,
          longFrame: uO > xO.cleanMaxIntervalMs,
          paced: IO > xO.maxHeldFrames && HO < .999 * aO
        }, OO), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(OO, DO) {
        if (this.slowStartMs < 0) return this.slowStartMs = OO, this.slowIntervals = 0, void(this.slowMasked = DO);
        this.slowMasked ||= DO, this.slowIntervals++;
        const MO = OO - this.slowStartMs;
        if (MO < 1e4) return;
        const TO = 1e3 * this.slowIntervals / MO,
          SO = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(OO, DO), TO < WO && (this.windowStartMs = -1, this.decide(TO, fO, {
          fast: !1,
          dropping: !0,
          masked: SO,
          longFrame: !1,
          paced: !1
        }, OO))
      }
      resizeStall(OO) {
        return this.lastFrameMs - this.resizedMs <= yO && OO - this.lastFrameMs <= 15e3
      }
      paused(OO) {
        this.refresh.frame(OO, !1), OO - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, OO + iO), this.graceUntilMs = OO + iO), this.lastFrameMs = OO, this.slowStartMs = -1, this.hitch(OO)
      }
      resized(OO) {
        this.resizedMs = OO, this.hitch(OO)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(OO) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(OO))
      }
      hitch(OO) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, OO + yO)
      }
      left(OO) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const DO = this.phase;
        "watch" !== DO.kind && (this.phase = {
          kind: "watch"
        }, "down" === DO.kind && (this.downUntilMs[DO.from] = OO + NO, this.noGainFps[DO.from] = 0, 0 === DO.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, OO + NO)
        })), this.setStep(DO.from, 0, OO, "left"), "up" === DO.kind && (this.climbed = DO.fromClimbed))
      }
      decide(OO, DO, MO, TO) {
        const {
          dropping: SO,
          masked: HO
        } = MO;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: TO,
          step: this.step,
          fps: Math.round(10 * OO) / 10,
          windows: DO,
          masked: HO,
          dropping: SO
        });
        const IO = this.phase;
        switch (IO.kind) {
          case "watch": {
            HO || 1 !== DO || (this.baseFps[this.baseNext] = OO, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const IO = !SO && this.keptAfterDip(this.step) && OO >= this.keptFps[this.step] * pO.recoverGain;
            return void this.watch(OO, DO, jO(MO, IO, !1), SO, HO, TO)
          }
          case "down": {
            if (IO.judged += DO, IO.fpsSum += OO * DO, IO.minFps = Math.min(IO.minFps, OO), HO || (IO.clean += DO, IO.cleanFpsSum += OO * DO, IO.cleanMinFps = Math.min(IO.cleanMinFps, OO)), IO.judged < XO.judgeWindows) return;
            const MO = IO.clean > 0 ? IO.cleanFpsSum / IO.clean : IO.fpsSum / IO.judged;
            if (MO >= IO.fromFps * XO.keepGain) {
              const OO = IO.clean > 0 ? IO.cleanMinFps : IO.minFps;
              this.keepDown(IO.from, IO.fromFps, MO, Math.min(OO, IO.fromFps * XO.keepGain), TO)
            } else this.noGainFrom(IO, MO, TO);
            return
          }
          case "up": {
            const DO = this.keptAfterDip(IO.from),
              uO = jO(MO, DO && !SO, !0);
            if ("hold" === uO && (IO.maskedHolds += HO ? 1 : 0, ++IO.holds <= pO.trialHoldWindows)) return;
            if ("rise" !== uO) return HO || "hold" === uO && IO.maskedHolds > 0 ? this.spoilTrial(IO, OO, TO) : this.failTrialOf(IO, OO, TO), void(this.climbed = IO.fromClimbed);
            if (IO.fpsSum += OO, HO || (IO.cleanJudged++, IO.cleanFpsSum += OO), ++IO.judged >= pO.trialWindows) {
              const MO = IO.cleanJudged > 0,
                SO = MO ? IO.cleanFpsSum / IO.cleanJudged : IO.fpsSum / IO.judged;
              if (DO && !this.probeBarMet(SO, IO.baseFps)) return MO ? this.failTrialOf(IO, OO, TO) : this.spoilTrial(IO, OO, TO), void(this.climbed = IO.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: IO.from,
                heldWindows: 0,
                below: IO.fromClimbed
              }, this.lenientUpFps[this.step] = DO ? IO.fpsSum / IO.judged : 0, this.lenientUpAtMs[this.step] = TO, this.record(TO, OO, "up_kept")
            }
            return
          }
        }
      }
      watch(OO, DO, MO, TO, SO, HO) {
        const IO = this.climbed;
        null !== IO && !TO && !SO && ++IO.heldWindows >= pO.heldWindows && (this.climbed = null, this.record(HO, OO, "held"), this.hooks.held(this.step)), TO ? (this.dropRun += DO, this.dropRunFpsSum += OO * DO, this.dropRunMasked ||= SO, SO || (this.dropRunClean += DO, this.dropRunCleanFpsSum += OO * DO)) : this.resetDropRun(), "hold" !== MO && (this.cleanRun = "rise" === MO ? this.cleanRun + 1 : 0), TO ? this.probeQuiet = 0 : SO || this.probeQuiet++;
        const uO = null !== this.climbed ? pO : XO;
        if (this.dropRun >= (this.dropRunMasked ? uO.maskedWindows : uO.dropWindows)) {
          const DO = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            MO = this.dropRunClean >= XO.dropWindows && DO < this.noGainFps[this.step] * wO.heavierShare;
          this.resetDropRun();
          const TO = this.climbed;
          return void(null !== TO ? (this.failUp(this.step, TO.from, OO, HO), this.climbed = TO.below) : this.step < this.lowest && (MO || this.waitOver(HO)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: DO,
            early: !this.waitOver(HO),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, DO, HO, "down")))
        }
        const kO = this.step - 1;
        kO < 0 || HO < this.upUntilMs[kO] || (this.cleanRun >= (this.climbing ? pO.climbWindows : pO.cleanWindows) ? this.tryUp(OO, HO, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= CO.windows && this.baseCount > 0 && HO >= this.probeUntilMs[kO] && this.tryUp(OO, HO, "probe"))
      }
      tryUp(OO, DO, MO) {
        const TO = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: TO,
          probe: "probe" === MO,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, OO, DO, MO)
      }
      probeBarMet(OO, DO) {
        return 0 === this.probeShare || 0 === DO || OO >= Math.min(DO, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const OO = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((OO, DO) => OO - DO)),
          DO = OO.length >> 1;
        return 0 === OO.length ? 0 : OO.length % 2 === 1 ? OO[DO] : (OO[DO - 1] + OO[DO]) / 2
      }
      waitOver(OO) {
        return !(0 === this.step && null !== this.noGain && OO < this.noGain.untilMs) && OO >= this.downUntilMs[this.step]
      }
      keptAfterDip(OO) {
        return this.keptFps[OO] > 0
      }
      keepDown(OO, DO, MO, TO, SO) {
        this.watchAt(this.step), this.keptFps[this.step] = TO;
        const HO = this.lenientUpFps[OO];
        HO > 0 && SO - this.lenientUpAtMs[OO] < pO.lenientFailMs && DO * pO.recoverGain >= HO && this.failTrial(OO, SO), this.downBackoffMs[OO] = 0, this.noGainFps[OO] = 0, this.record(SO, MO, "down_kept"), 0 === OO && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.LL(this.step)
      }
      noGainFrom(OO, DO, MO) {
        var TO, SO;
        let {
          from: HO,
          fromFps: IO,
          early: uO
        } = OO;
        const kO = 0 === HO && this.storesNoGain,
          aO = kO ? null !== (TO = null === (SO = this.noGain) || void 0 === SO ? void 0 : SO.backoffMs) && void 0 !== TO ? TO : 0 : this.downBackoffMs[HO],
          QO = 0 === aO ? NO : uO ? aO : Math.min(2 * aO, lO),
          LO = Math.max(IO, DO);
        this.downBackoffMs[HO] = QO, this.downUntilMs[HO] = MO + QO, this.noGainFps[HO] = LO, kO && (this.noGain = {
          untilMs: MO + QO,
          backoffMs: QO,
          fps: LO
        }, this.hooks.noGain(this.noGain)), this.watchAt(HO), this.setStep(HO, DO, MO, "no_gain")
      }
      spoilTrial(OO, DO, MO) {
        OO.probe && (this.probeUntilMs[this.step] = MO + pO.failWaitsMs[0]), this.watchAt(OO.from), this.setStep(OO.from, DO, MO, "spoiled")
      }
      failTrialOf(OO, DO, MO) {
        if (!OO.probe) return void this.failUp(this.step, OO.from, DO, MO);
        const TO = pO.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = MO + TO[Math.min(++this.probeFailures[this.step], TO.length) - 1], this.watchAt(OO.from), this.setStep(OO.from, DO, MO, "up_failed")
      }
      failUp(OO, DO, MO, TO) {
        this.failTrial(OO, TO), this.watchAt(DO), this.setStep(DO, MO, TO, "up_failed")
      }
      failTrial(OO, DO) {
        this.climbing = !1, this.lenientUpFps[OO] = 0;
        const MO = pO.failWaitsMs;
        this.upUntilMs[OO] = DO + MO[Math.min(++this.upFailures[OO], MO.length) - 1], this.hooks.upFailed(OO)
      }
      watchAt(OO) {
        this.phase = {
          kind: "watch"
        }, this.climbed = OO === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(OO, DO, MO, TO) {
        const SO = OO !== this.step;
        SO && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = OO, this.record(MO, DO, TO), SO && (this.slowStartMs = -1, this.resized(MO), this.hooks.changed(OO, this.log[this.log.length - 1]))
      }
      record(OO, DO, MO) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: OO,
          step: this.step,
          fps: Math.round(10 * DO) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: MO
        })
      }
    }
    var qO = MO(919),
      hO = MO(809);
    const rO = ["target", "chosen", "stopped"];
    const cO = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function JO(OO) {
      var DO;
      const MO = Math.floor(OO + 1e-6),
        TO = null !== (DO = cO[MO]) && void 0 !== DO ? DO : "many";
      return OO - MO < .001 ? TO : `${TO} plus`
    }

    function BO(OO) {
      let {
        fps: DO,
        targetFps: MO
      } = OO;
      if (null === DO || null === MO || MO <= 0) return "fps unread";
      const {
        cleanShare: TO,
        dropShare: SO
      } = aO.c.target;
      return DO >= MO * TO ? "fps at target" : DO < MO * SO ? "fps dropping" : "fps near target"
    }

    function mO(OO) {
      let {
        dpr: DO,
        displayScale: MO
      } = OO;
      return null === MO ? "display scale none" : Math.abs(DO - MO) < .001 ? "display scale same" : "display scale zoomed"
    }

    function FO() {
      var OO, DO;
      if ("undefined" === typeof document) return !1;
      const MO = document;
      return null !== (null !== (OO = null !== (DO = MO.fullscreenElement) && void 0 !== DO ? DO : MO.webkitFullscreenElement) && void 0 !== OO ? OO : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const tO = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(OO) {
        const DO = !rO.includes(OO);
        return !(this.sent.has(OO) || DO && this.governorSent >= 3) && (this.sent.add(OO), DO && this.governorSent++, !0)
      }
    };
    var oO = MO(38872),
      vO = MO(3096),
      VO = MO(6037),
      bO = MO(6899);
    const GO = "autoGraphics",
      nO = "autoGraphicsProbe",
      OD = 6048e5,
      DD = "startScale";

    function MD() {
      return (0, kO.N)(SO.e.get("clientEscMenuOptions").pixelScale) * (0, kO.J)()
    }

    function TD() {
      return (0, LO.e)() || (0, zO.j)()
    }

    function SD() {
      const OO = MD(),
        DO = (0, kO.y)(OO);
      return TD() ? function(OO, DO) {
        const MO = ZD(OO, DO) + 1;
        return OO.slice(MO < OO.length ? MO : 0)
      }(DO, OO) : (0, gO.k)() ? (0, gO.g)(DO, OO) : null === (0, LO.i)() ? DO : DO.slice(ZD(DO, OO))
    }
    let HD = null;

    function ID() {
      if (null === HD) {
        const OO = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: DO,
            weakKeepShare: MO
          } = aO.c.probe;
        if (null === OO) HD = {
          share: (0, QO.d)() ? MO : 0,
          byUrl: !1
        };
        else {
          const TO = Number(OO),
            SO = 1 === TO ? (0, vO.f)() ? MO : DO : TO > .5 && TO < 1 ? TO : 0;
          0 !== TO && 0 === SO && console.warn(`?stepProbe=${OO} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), HD = {
            share: SO,
            byUrl: SO > 0
          }
        }
      }
      return HD
    }

    function uD() {
      return ID().share
    }

    function kD() {
      return ID().byUrl ? nO : GO
    }

    function aD() {
      const OO = EO.g.getItem(kD());
      return "object" !== typeof OO || null === OO || "string" !== typeof OO.gpu ? null : OO
    }

    function QD(OO) {
      return {
        untilEpochMs: Date.now() + (OO.untilMs - performance.now()),
        backoffMs: OO.backoffMs,
        fps: OO.fps
      }
    }

    function LD(OO) {
      return void 0 === OO || "number" !== typeof OO.fps ? null : {
        untilMs: performance.now() + (OO.untilEpochMs - Date.now()),
        backoffMs: OO.backoffMs,
        fps: OO.fps
      }
    }
    let gD = null;

    function zD() {
      if (null === gD) {
        const OO = new URLSearchParams(window.location.search).get("msaa");
        gD = SO.e.get("clientEscMenuOptions").antiAliasing && ("0" === OO || "1" !== OO && (!(0, uO.d)("antiAliasing") && (0, vO.f)() || !(0, uO.d)("antiAliasing") && (0, zO.j)()))
      }
      return gD
    }

    function ED(OO) {
      const DO = "number" === typeof OO ? Date.now() - OO : -1;
      return DO >= 0 && DO < OD
    }
    let PD = null;

    function xD() {
      return PD ??= (0, HO.getDeviceDefaultPixelScale)(), XD(PD)
    }

    function XD(OO) {
      const DO = SO.e.get("clientEscMenuOptions");
      return DO.pixelSmoothing && !(0, uO.d)("pixelScale") && DO.pixelScale === OO
    }
    let pD = null,
      wD = 0;

    function CD() {
      if (null === pD || wD !== MD()) {
        var OO;
        wD = MD();
        const DO = Number(null !== (OO = new URLSearchParams(window.location.search).get(DD)) && void 0 !== OO ? OO : ""),
          MO = SD();
        if (DO > 0 && DO <= 1) pD = (0, kO.F)(MO, MO[0] / DO);
        else {
          const OO = aD(),
            DO = ZD(MO, MD()),
            TO = !(0, vO.o)() && ED(null === OO || void 0 === OO ? void 0 : OO.heldAt) && (null === OO || void 0 === OO ? void 0 : OO.heldTarget) === MD() ? null === OO || void 0 === OO ? void 0 : OO.heldN : void 0;
          pD = "number" === typeof TO ? Math.min(DO, (0, kO.F)(MO, TO)) : DO
        }
      }
      return pD
    }

    function ZD(OO, DO) {
      return (0, kO.F)(OO, (0, kO.I)(DO))
    }

    function KD(OO, DO, MO) {
      const TO = OO.length - 1,
        SO = (0, kO.I)(DO),
        IO = (0, kO.F)(OO, SO);
      if (!(0, HO.isMobile)()) {
        const DO = (0, kO.s)(SO);
        let HO = IO;
        for (; HO < TO && OO[HO + 1] < DO;) HO++;
        return Math.max(MO, HO)
      }
      return uD() > 0 && ((0, vO.f)() || (0, QO.d)()) ? TO : Math.min(TO, Math.max(MO, IO + aO.c.pixels.mobileRungsBelowStart))
    }

    function UD(OO, DO) {
      var MO;
      const TO = DO.indexOf(null !== (MO = OO.failedUpN) && void 0 !== MO ? MO : -1);
      return TO >= 0 && ED(OO.failedUpAt) ? {
        step: TO,
        untilMs: performance.now() + aO.c.stepUp.failWaitsMs[0]
      } : null
    }
    let sD = null,
      AD = !1,
      RD = "";
    const jD = new Set;

    function eD() {
      for (const OO of jD) OO()
    }

    function yD() {
      return AD ? null : (mD(), null === sD ? (null !== PD || null !== (0, HO.peekGpuVendor)() ? xD() : XD(1)) ? CD() : null : xD() ? sD.currentStep() : null)
    }

    function iD() {
      const OO = yD();
      if (null === OO) return null;
      const DO = SD(),
        MO = DO[Math.min(OO, DO.length - 1)];
      return MO === YD() ? null : MO
    }

    function YD() {
      return (0, kO.A)(SO.e.get("clientEscMenuOptions").pixelScale, (0, kO.J)())
    }

    function WD() {
      if (!TD()) return YD();
      const OO = SD();
      return OO[ZD(OO, MD())]
    }

    function fD() {
      const OO = null === sD ? null : iD();
      return null !== OO && OO !== WD()
    }

    function ND() {
      const OO = null === sD ? null : iD();
      return null !== OO && OO > WD()
    }

    function lD() {
      eD(), oD("chosen", tD())
    }

    function dD(OO) {
      return jD.add(OO), () => {
        jD.delete(OO)
      }
    }

    function qD(OO, DO, MO) {
      var SO;
      if (null !== sD || AD || (0, vO.o)()) return;
      const HO = (0, oO.b)(OO, DO, MO);
      null !== HO && ((0, vO.q)(HO.vendor), (0, zO.n)(), "" !== HO.renderer && (0, TO.w)(HO.vendor, HO.renderer)), RD = `${OO}:${(null===HO||void 0===HO?void 0:HO.renderer)||(null===HO||void 0===HO?void 0:HO.vendor)||""}`, (null === (SO = aD()) || void 0 === SO ? void 0 : SO.gpu) !== RD && (EO.g.setItem(kD(), {
        gpu: RD
      }), pD = null), BD(), FD.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var OO;
          null === (OO = sD) || void 0 === OO || OO.hidden()
        } catch (DO) {
          MM(), console.error("The quality steps stopped", DO)
        }
      }))
    }
    let hD = 0,
      rD = !0,
      cD = !0;

    function JD(OO) {
      cD && vD(OO)
    }

    function BD() {
      var OO;
      const DO = null !== (OO = aD()) && void 0 !== OO ? OO : {
          gpu: RD
        },
        MO = SD();
      hD = MD();
      const TO = CD();
      rD = MO[0] === (0, kO.y)(hD)[0] && null === (0, LO.i)(), cD = !(0, zO.j)(), sD = new dO({
          changed: (OO, DO) => {
            eD(), oD(DO.why, {
              fps: "left" === DO.why ? null : DO.fps,
              targetFps: DO.targetFps
            })
          },
          LL: () => {
            JD({
              heldN: void 0
            })
          },
          held: OO => {
            var DO;
            const MO = SD()[OO],
              TO = {
                heldN: MO,
                heldAt: Date.now(),
                heldTarget: MD()
              };
            (null === (DO = aD()) || void 0 === DO ? void 0 : DO.failedUpN) === MO && (TO.failedUpN = void 0), JD(TO)
          },
          upFailed: OO => {
            JD({
              failedUpN: SD()[OO],
              failedUpAt: Date.now()
            })
          },
          noGain: OO => {
            vD({
              noGain: null === OO ? void 0 : QD(OO)
            })
          }
        }, {
          lowest: KD(MO, hD, TO),
          startStep: TO,
          noGain: rD ? LD(DO.noGain) : null,
          storesNoGain: rD,
          upWait: UD(DO, MO),
          probeShare: uD(),
          fpsCap: (0, LO.i)()
        }),
        function(OO) {
          const DO = {
            get step() {
              return OO.currentStep()
            },
            get n() {
              var OO;
              return null !== (OO = iD()) && void 0 !== OO ? OO : YD()
            },
            get scale() {
              var OO;
              return (0, kO.y)(MD())[0] / (null !== (OO = iD()) && void 0 !== OO ? OO : YD())
            },
            get msaaOff() {
              return zD()
            },
            get probeShare() {
              return uD()
            },
            log: OO.log,
            windows: OO.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: DO,
            configurable: !0
          })
        }(sD), eD()
    }

    function mD() {
      if (null !== sD && MD() !== hD) {
        const OO = tD();
        pD = null, BD(), oD("target", OO)
      }
    }
    const FD = new class {
      constructor(OO, DO) {
        this.send = OO, this.read = DO, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(OO, DO) {
        const MO = this.last;
        null !== MO && this.guarded((() => {
          const TO = this.read();
          if (TO.n !== MO.n || TO.target !== MO.target) {
            const SO = "target" === OO && TO.pixelScale !== MO.pixelScale ? "chosen" : OO;
            this.send({
              fromN: MO.n,
              toN: TO.n,
              fromTarget: MO.target,
              toTarget: TO.target,
              pixelScale: TO.pixelScale,
              why: SO,
              ...DO
            })
          }
          this.last = TO
        }))
      }
      guarded(OO) {
        try {
          OO()
        } catch (DO) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", DO)
        }
      }
    }((function(OO) {
      try {
        if (!tO.take(OO.why)) return;
        const DO = function(OO) {
            var DO;
            return {
              ...OO,
              dpr: (0, kO.q)(),
              displayScale: null !== (DO = (0, qO.d)()) && void 0 !== DO ? DO : null,
              fullscreen: FO(),
              iframe: (0, hO.f)(),
              pageMs: performance.now()
            }
          }(OO),
          TO = function(OO) {
            const {
              fromN: DO,
              toN: MO,
              why: TO,
              fullscreen: SO,
              iframe: HO
            } = OO;
            return [`pixel n ${JO(DO)} to ${JO(MO)}`, TO, BO(OO), mO(OO), "fullscreen " + (SO ? "yes" : "no"), "iframe " + (HO ? "yes" : "no")].join(", ")
          }(DO),
          SO = function(OO) {
            return {
              why: OO.why,
              fps: null === OO.fps ? "unread" : "read",
              displayScale: null === OO.displayScale ? "none" : "measured",
              fullscreen: String(OO.fullscreen),
              iframe: String(OO.iframe)
            }
          }(DO),
          HO = function(OO) {
            const DO = {
              fromN: OO.fromN,
              toN: OO.toN,
              fromTarget: OO.fromTarget,
              toTarget: OO.toTarget,
              pixelScale: OO.pixelScale,
              dpr: OO.dpr,
              pageMinutes: Math.round(OO.pageMs / 6e4 * 100) / 100
            };
            return null !== OO.fps && (DO.fps = OO.fps), null !== OO.targetFps && (DO.targetFps = OO.targetFps), null !== OO.displayScale && (DO.displayScale = OO.displayScale), DO
          }(DO);
        Promise.all([MO.e(110), MO.e(125), MO.e(315), MO.e(200), MO.e(172)]).then((() => MO(41468))).then((OO => {
          let {
            reportPixelNChange: MO
          } = OO;
          MO(DO.why, TO, SO, HO)
        })).catch((OO => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", OO)
        }))
      } catch (DO) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", DO)
      }
    }), (() => {
      var OO;
      const DO = (0, kO.N)(SO.e.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (OO = iD()) && void 0 !== OO ? OO : YD(),
        target: MD(),
        pixelScale: DO,
        auto: xD()
      }
    }));

    function tD() {
      var OO, DO, MO, TO, SO;
      return {
        fps: null !== (OO = null === (DO = sD) || void 0 === DO || null === (MO = DO.windows.at(-1)) || void 0 === MO ? void 0 : MO.fps) && void 0 !== OO ? OO : null,
        targetFps: null !== (TO = null === (SO = sD) || void 0 === SO ? void 0 : SO.lastTarget()) && void 0 !== TO ? TO : null
      }
    }

    function oD(OO, DO) {
      null !== sD && MD() !== hD || FD.note(OO, DO)
    }

    function vD(OO) {
      EO.g.setItem(kD(), {
        ...aD(),
        ...OO,
        gpu: RD
      })
    }
    let VD = 0,
      bD = 0,
      GD = 0,
      nD = !1;

    function OM() {
      VD++
    }

    function DM(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (mD(), null === sD) return;
      OO - GD >= 1e3 && (nD = VD - bD > aO.c.sceneChange.meshesPerSecond, bD = VD, GD = OO);
      const SO = xD(),
        HO = FD.lastAuto();
      null !== HO && SO !== HO && oD("chosen", tD()), bO.c.isHeld() || VO.b.isHeld() ? sD.paused(OO) : sD.frame(OO, DO, MO && !document.hidden && SO, nD || TO > 0 || (0, IO.v)())
    }

    function MM() {
      if (AD) return;
      AD = !0;
      const OO = tD();
      null !== sD && (sD = null, rD && vD({
        noGain: void 0
      }));
      try {
        eD()
      } catch (DO) {
        console.error("The quality steps' resize to the player's n failed", DO)
      }
      oD("stopped", OO)
    }

    function TM() {
      var OO;
      null === (OO = sD) || void 0 === OO || OO.resized(performance.now())
    }
  },
  38872: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(96),
      SO = MO(732);

    function HO(OO, DO, MO) {
      if ("webgpu" === OO) return MO ? ((0, TO.seedGpuVendor)(MO), {
        vendor: MO,
        renderer: ""
      }) : null;
      try {
        const MO = function(OO, DO) {
          if ("transferControlToOffscreen" in DO) return "webgl" === OO ? DO.getContext("webgl2") : DO.getContext("webgl");
          return DO.getContext("webgl2")
        }(OO, DO);
        "webgl" === OO && MO && (0, SO.z)(MO);
        const HO = null === MO || void 0 === MO ? void 0 : MO.getExtension("WEBGL_debug_renderer_info");
        if (MO && HO) {
          const OO = String(MO.getParameter(HO.UNMASKED_VENDOR_WEBGL)),
            DO = String(MO.getParameter(HO.UNMASKED_RENDERER_WEBGL));
          return (0, TO.seedGpuVendor)(OO), (0, SO.D)(OO, DO), {
            vendor: OO,
            renderer: DO
          }
        }
        MO && (0, SO.D)(String(MO.getParameter(MO.VENDOR)), String(MO.getParameter(MO.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);