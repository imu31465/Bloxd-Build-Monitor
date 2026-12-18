export const id = 294;
export const ids = [294];
export const modules = {
  38817: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => mP,
      g: () => wP,
      j: () => NN,
      l: () => PN,
      n: () => qN,
      o: () => vP,
      s: () => nP,
      u: () => UP,
      v: () => TP,
      w: () => MN,
      A: () => EP
    });
    var Me = Ne(961),
      qe = Ne(23),
      ye = Ne(99),
      Ye = Ne(2197),
      te = Ne(6973),
      le = Ne(5919),
      se = Ne(5924),
      Qe = Ne(6051),
      xe = Ne(6042),
      Re = Ne(6063),
      Le = Ne(6070),
      me = Ne(6073),
      he = Ne(37);
    const {
      windows: ue,
      target: He,
      stepDown: Xe,
      stepUp: de,
      noGain: Ve,
      probe: Fe
    } = se.d, Se = 1e3 / 60 * 1.08, Ze = 1e3 / 55, je = 1e3 / 45, Ke = 1e3 / 30 * .92, ze = 1e3 / 30 * 1.08;
    class We {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ee, Pe) {
        const Ne = ee - this.lastMs;
        this.lastMs = ee;
        const Me = function(ee) {
          if (ee <= 0 || ee > 100) return -1;
          if (ee <= Se) return 0;
          if (ee >= Ze && ee <= je) return 1;
          return ee >= Ke && ee <= ze ? 2 : -1
        }(Ne);
        0 === Me && 2 === this.runBand && Pe && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Me !== this.runBand && (this.runBand = Me, this.runLength = 0), Me < 0 || ++this.runLength < 3 || (0 === Me ? this.votes60++ : 1 === Me ? (this.votesMid++, this.sumMidMs += Ne) : (this.votes30++, Pe && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function ke(ee, Pe, Ne) {
      const {
        fast: Me,
        masked: qe,
        longFrame: ye,
        paced: Ye
      } = ee;
      return !ye && (Me && !Ye || Pe) ? qe && !Ne ? "hold" : "rise" : qe ? ee.dropping ? "break" : "hold" : (ye ? Me || Pe : Me && !Ne) ? "hold" : "break"
    }
    const De = ue.windowMs,
      Je = ue.settleMs,
      ve = ue.graceMs,
      pe = ue.minIntervals,
      Ae = 1e3 * pe / De,
      ne = Math.floor(1e4 / De),
      Ue = Ve.backoffMs,
      we = Ve.maxMs;
    class Ee {
      constructor(ee, Pe) {
        let {
          lowest: Ne,
          startStep: Me = 0,
          noGain: qe = null,
          storesNoGain: ye = !0,
          upWait: Ye = null,
          probeShare: te = 0,
          fpsCap: le = null
        } = Pe;
        this.hooks = ee, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Fe.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new We, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(He.maxFps, null !== le && void 0 !== le ? le : He.maxFps), this.lastTargetFps = this.maxFps, this.lowest = Ne, this.probeShare = te, this.step = Math.min(Me, Ne), this.storesNoGain = ye, this.noGain = ye ? qe : null, this.climbing = this.step > 0;
        const se = Ne + 1;
        this.downUntilMs = new Array(se).fill(0), this.downBackoffMs = new Array(se).fill(0), this.noGainFps = new Array(se).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(se).fill(0), this.lenientUpFps = new Array(se).fill(0), this.lenientUpAtMs = new Array(se).fill(0), this.upFailures = new Array(se).fill(0), this.upUntilMs = new Array(se).fill(0), this.probeFailures = new Array(se).fill(0), this.probeUntilMs = new Array(se).fill(0), null !== Ye && Ye.step >= 0 && Ye.step < se && (this.upUntilMs[Ye.step] = Ye.untilMs)
      }
      currentStep() {
        return this.step
      }
      lastTarget() {
        return this.lastTargetFps
      }
      frame(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ee, Ne && !Me), !Ne) return void this.leave(ee);
        const qe = ee - this.lastFrameMs,
          ye = this.resizeStall(ee);
        if (qe > 2e3 && !ye && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ee, this.quietUntilMs = Math.max(this.quietUntilMs, ee + ve), this.graceUntilMs = ee + ve, this.windowStartMs = -1, void(this.slowStartMs = -1);
        qe > 500 && (this.hitch(ee), ye && (this.slowStartMs = -1)), this.lastFrameMs = ee, ee >= this.quietUntilMs && this.countWindow(ee, Pe, Me) || Pe && ee >= this.graceUntilMs && this.countSlow(ee, Me)
      }
      countWindow(ee, Pe, Ne) {
        if (this.windowStartMs < 0) return !!Pe && (this.windowStartMs = ee, this.lastDrawnMs = ee, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Ne, !1);
        if (this.windowMasked ||= Ne, !Pe) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ee - this.lastDrawnMs), this.lastDrawnMs = ee;
        const Me = ee - this.windowStartMs;
        if (Me < De) return !1;
        const qe = this.windowIntervals,
          ye = 1e3 * qe / Me,
          Ye = this.windowHeld,
          te = this.windowMaxIntervalMs,
          le = this.windowMasked;
        if (this.windowStartMs = -1, qe < pe) return !1;
        this.slowStartMs = -1;
        const se = this.targetFps();
        return this.decide(ye, 1, {
          fast: ye >= se * He.cleanShare,
          dropping: ye < se * He.dropShare,
          masked: le,
          longFrame: te > He.cleanMaxIntervalMs,
          paced: Ye > He.maxHeldFrames && ye < .999 * se
        }, ee), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ee, Pe) {
        if (this.slowStartMs < 0) return this.slowStartMs = ee, this.slowIntervals = 0, void(this.slowMasked = Pe);
        this.slowMasked ||= Pe, this.slowIntervals++;
        const Ne = ee - this.slowStartMs;
        if (Ne < 1e4) return;
        const Me = 1e3 * this.slowIntervals / Ne,
          qe = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ee, Pe), Me < Ae && (this.windowStartMs = -1, this.decide(Me, ne, {
          fast: !1,
          dropping: !0,
          masked: qe,
          longFrame: !1,
          paced: !1
        }, ee))
      }
      resizeStall(ee) {
        return this.lastFrameMs - this.resizedMs <= Je && ee - this.lastFrameMs <= 15e3
      }
      paused(ee) {
        this.refresh.frame(ee, !1), ee - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ee + ve), this.graceUntilMs = ee + ve), this.lastFrameMs = ee, this.slowStartMs = -1, this.hitch(ee)
      }
      resized(ee) {
        this.resizedMs = ee, this.hitch(ee)
      }
      hidden() {
        this.leave(this.lastFrameMs)
      }
      leave(ee) {
        this.wasMeasuring && (this.wasMeasuring = !1, this.left(ee))
      }
      hitch(ee) {
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ee + Je)
      }
      left(ee) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Pe = this.phase;
        "watch" !== Pe.kind && (this.phase = {
          kind: "watch"
        }, "down" === Pe.kind && (this.downUntilMs[Pe.from] = ee + Ue, this.noGainFps[Pe.from] = 0, 0 === Pe.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ee + Ue)
        })), this.setStep(Pe.from, 0, ee, "left"), "up" === Pe.kind && (this.climbed = Pe.fromClimbed))
      }
      decide(ee, Pe, Ne, Me) {
        const {
          dropping: qe,
          masked: ye
        } = Ne;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Me,
          step: this.step,
          fps: Math.round(10 * ee) / 10,
          windows: Pe,
          masked: ye,
          dropping: qe
        });
        const Ye = this.phase;
        switch (Ye.kind) {
          case "watch": {
            ye || 1 !== Pe || (this.baseFps[this.baseNext] = ee, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Ye = !qe && this.keptAfterDip(this.step) && ee >= this.keptFps[this.step] * de.recoverGain;
            return void this.watch(ee, Pe, ke(Ne, Ye, !1), qe, ye, Me)
          }
          case "down": {
            if (Ye.judged += Pe, Ye.fpsSum += ee * Pe, Ye.minFps = Math.min(Ye.minFps, ee), ye || (Ye.clean += Pe, Ye.cleanFpsSum += ee * Pe, Ye.cleanMinFps = Math.min(Ye.cleanMinFps, ee)), Ye.judged < Xe.judgeWindows) return;
            const Ne = Ye.clean > 0 ? Ye.cleanFpsSum / Ye.clean : Ye.fpsSum / Ye.judged;
            if (Ne >= Ye.fromFps * Xe.keepGain) {
              const ee = Ye.clean > 0 ? Ye.cleanMinFps : Ye.minFps;
              this.keepDown(Ye.from, Ye.fromFps, Ne, Math.min(ee, Ye.fromFps * Xe.keepGain), Me)
            } else this.noGainFrom(Ye, Ne, Me);
            return
          }
          case "up": {
            const Pe = this.keptAfterDip(Ye.from),
              te = ke(Ne, Pe && !qe, !0);
            if ("hold" === te && (Ye.maskedHolds += ye ? 1 : 0, ++Ye.holds <= de.trialHoldWindows)) return;
            if ("rise" !== te) return ye || "hold" === te && Ye.maskedHolds > 0 ? this.spoilTrial(Ye, ee, Me) : this.failTrialOf(Ye, ee, Me), void(this.climbed = Ye.fromClimbed);
            if (Ye.fpsSum += ee, ye || (Ye.cleanJudged++, Ye.cleanFpsSum += ee), ++Ye.judged >= de.trialWindows) {
              const Ne = Ye.cleanJudged > 0,
                qe = Ne ? Ye.cleanFpsSum / Ye.cleanJudged : Ye.fpsSum / Ye.judged;
              if (Pe && !this.probeBarMet(qe, Ye.baseFps)) return Ne ? this.failTrialOf(Ye, ee, Me) : this.spoilTrial(Ye, ee, Me), void(this.climbed = Ye.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Ye.from,
                heldWindows: 0,
                below: Ye.fromClimbed
              }, this.lenientUpFps[this.step] = Pe ? Ye.fpsSum / Ye.judged : 0, this.lenientUpAtMs[this.step] = Me, this.record(Me, ee, "up_kept")
            }
            return
          }
        }
      }
      watch(ee, Pe, Ne, Me, qe, ye) {
        const Ye = this.climbed;
        null !== Ye && !Me && !qe && ++Ye.heldWindows >= de.heldWindows && (this.climbed = null, this.record(ye, ee, "held"), this.hooks.held(this.step)), Me ? (this.dropRun += Pe, this.dropRunFpsSum += ee * Pe, this.dropRunMasked ||= qe, qe || (this.dropRunClean += Pe, this.dropRunCleanFpsSum += ee * Pe)) : this.resetDropRun(), "hold" !== Ne && (this.cleanRun = "rise" === Ne ? this.cleanRun + 1 : 0), Me ? this.probeQuiet = 0 : qe || this.probeQuiet++;
        const te = null !== this.climbed ? de : Xe;
        if (this.dropRun >= (this.dropRunMasked ? te.maskedWindows : te.dropWindows)) {
          const Pe = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            Ne = this.dropRunClean >= Xe.dropWindows && Pe < this.noGainFps[this.step] * Ve.heavierShare;
          this.resetDropRun();
          const Me = this.climbed;
          return void(null !== Me ? (this.failUp(this.step, Me.from, ee, ye), this.climbed = Me.below) : this.step < this.lowest && (Ne || this.waitOver(ye)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Pe,
            early: !this.waitOver(ye),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Pe, ye, "down")))
        }
        const le = this.step - 1;
        le < 0 || ye < this.upUntilMs[le] || (this.cleanRun >= (this.climbing ? de.climbWindows : de.cleanWindows) ? this.tryUp(ee, ye, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Fe.windows && this.baseCount > 0 && ye >= this.probeUntilMs[le] && this.tryUp(ee, ye, "probe"))
      }
      tryUp(ee, Pe, Ne) {
        const Me = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Me,
          probe: "probe" === Ne,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ee, Pe, Ne)
      }
      probeBarMet(ee, Pe) {
        return 0 === this.probeShare || 0 === Pe || ee >= Math.min(Pe, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ee = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ee, Pe) => ee - Pe)),
          Pe = ee.length >> 1;
        return 0 === ee.length ? 0 : ee.length % 2 === 1 ? ee[Pe] : (ee[Pe - 1] + ee[Pe]) / 2
      }
      waitOver(ee) {
        return !(0 === this.step && null !== this.noGain && ee < this.noGain.untilMs) && ee >= this.downUntilMs[this.step]
      }
      keptAfterDip(ee) {
        return this.keptFps[ee] > 0
      }
      keepDown(ee, Pe, Ne, Me, qe) {
        this.watchAt(this.step), this.keptFps[this.step] = Me;
        const ye = this.lenientUpFps[ee];
        ye > 0 && qe - this.lenientUpAtMs[ee] < de.lenientFailMs && Pe * de.recoverGain >= ye && this.failTrial(ee, qe), this.downBackoffMs[ee] = 0, this.noGainFps[ee] = 0, this.record(qe, Ne, "down_kept"), 0 === ee && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.Ax(this.step)
      }
      noGainFrom(ee, Pe, Ne) {
        var Me, qe;
        let {
          from: ye,
          fromFps: Ye,
          early: te
        } = ee;
        const le = 0 === ye && this.storesNoGain,
          se = le ? null !== (Me = null === (qe = this.noGain) || void 0 === qe ? void 0 : qe.backoffMs) && void 0 !== Me ? Me : 0 : this.downBackoffMs[ye],
          Qe = 0 === se ? Ue : te ? se : Math.min(2 * se, we),
          xe = Math.max(Ye, Pe);
        this.downBackoffMs[ye] = Qe, this.downUntilMs[ye] = Ne + Qe, this.noGainFps[ye] = xe, le && (this.noGain = {
          untilMs: Ne + Qe,
          backoffMs: Qe,
          fps: xe
        }, this.hooks.noGain(this.noGain)), this.watchAt(ye), this.setStep(ye, Pe, Ne, "no_gain")
      }
      spoilTrial(ee, Pe, Ne) {
        ee.probe && (this.probeUntilMs[this.step] = Ne + de.failWaitsMs[0]), this.watchAt(ee.from), this.setStep(ee.from, Pe, Ne, "spoiled")
      }
      failTrialOf(ee, Pe, Ne) {
        if (!ee.probe) return void this.failUp(this.step, ee.from, Pe, Ne);
        const Me = de.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Ne + Me[Math.min(++this.probeFailures[this.step], Me.length) - 1], this.watchAt(ee.from), this.setStep(ee.from, Pe, Ne, "up_failed")
      }
      failUp(ee, Pe, Ne, Me) {
        this.failTrial(ee, Me), this.watchAt(Pe), this.setStep(Pe, Ne, Me, "up_failed")
      }
      failTrial(ee, Pe) {
        this.climbing = !1, this.lenientUpFps[ee] = 0;
        const Ne = de.failWaitsMs;
        this.upUntilMs[ee] = Pe + Ne[Math.min(++this.upFailures[ee], Ne.length) - 1], this.hooks.upFailed(ee)
      }
      watchAt(ee) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ee === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ee, Pe, Ne, Me) {
        const qe = ee !== this.step;
        qe && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ee, this.record(Ne, Pe, Me), qe && (this.slowStartMs = -1, this.resized(Ne), this.hooks.changed(ee, this.log[this.log.length - 1]))
      }
      record(ee, Pe, Ne) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ee,
          step: this.step,
          fps: Math.round(10 * Pe) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Ne
        })
      }
    }
    var Te = Ne(979),
      oe = Ne(876);
    const ge = ["target", "chosen", "stopped"];
    const Ge = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

    function re(ee) {
      var Pe;
      const Ne = Math.floor(ee + 1e-6),
        Me = null !== (Pe = Ge[Ne]) && void 0 !== Pe ? Pe : "many";
      return ee - Ne < .001 ? Me : `${Me} plus`
    }

    function Be(ee) {
      let {
        fps: Pe,
        targetFps: Ne
      } = ee;
      if (null === Pe || null === Ne || Ne <= 0) return "fps unread";
      const {
        cleanShare: Me,
        dropShare: qe
      } = se.d.target;
      return Pe >= Ne * Me ? "fps at target" : Pe < Ne * qe ? "fps dropping" : "fps near target"
    }

    function Ce(ee) {
      let {
        dpr: Pe,
        displayScale: Ne
      } = ee;
      return null === Ne ? "display scale none" : Math.abs(Pe - Ne) < .001 ? "display scale same" : "display scale zoomed"
    }

    function fe() {
      var ee, Pe;
      if ("undefined" === typeof document) return !1;
      const Ne = document;
      return null !== (null !== (ee = null !== (Pe = Ne.fullscreenElement) && void 0 !== Pe ? Pe : Ne.webkitFullscreenElement) && void 0 !== ee ? ee : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
    }
    const Ie = new class {
      constructor() {
        this.sent = new Set, this.governorSent = 0
      }
      take(ee) {
        const Pe = !ge.includes(ee);
        return !(this.sent.has(ee) || Pe && this.governorSent >= 3) && (this.sent.add(ee), Pe && this.governorSent++, !0)
      }
    };
    var ie = Ne(38822),
      Oe = Ne(3149),
      ce = Ne(6151),
      ae = Ne(6943);
    const be = "autoGraphics",
      eP = "autoGraphicsProbe",
      PP = 6048e5,
      NP = "startScale";

    function MP() {
      return (0, le.R)(qe.d.get("clientEscMenuOptions").pixelScale) * (0, le.K)()
    }

    function qP() {
      return (0, xe.d)() || (0, me.h)()
    }

    function yP() {
      const ee = MP(),
        Pe = (0, le.u)(ee);
      return qP() ? function(ee, Pe) {
        const Ne = SP(ee, Pe) + 1;
        return ee.slice(Ne < ee.length ? Ne : 0)
      }(Pe, ee) : (0, Re.i)() && !(0, Le.g)() ? (0, Re.g)(Pe, ee) : null === (0, xe.i)() ? Pe : Pe.slice(SP(Pe, ee))
    }
    let YP = null;

    function tP() {
      if (null === YP) {
        const ee = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Pe,
            weakKeepShare: Ne
          } = se.d.probe;
        if (null === ee) YP = {
          share: (0, Qe.g)() ? Ne : 0,
          byUrl: !1
        };
        else {
          const Me = Number(ee),
            qe = 1 === Me ? (0, Oe.g)() ? Ne : Pe : Me > .5 && Me < 1 ? Me : 0;
          0 !== Me && 0 === qe && console.warn(`?stepProbe=${ee} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), YP = {
            share: qe,
            byUrl: qe > 0
          }
        }
      }
      return YP
    }

    function lP() {
      return tP().share
    }

    function sP() {
      return tP().byUrl ? eP : be
    }

    function QP() {
      const ee = he.k.getItem(sP());
      return "object" !== typeof ee || null === ee || "string" !== typeof ee.gpu ? null : ee
    }

    function xP(ee) {
      return {
        untilEpochMs: Date.now() + (ee.untilMs - performance.now()),
        backoffMs: ee.backoffMs,
        fps: ee.fps
      }
    }

    function RP(ee) {
      return void 0 === ee || "number" !== typeof ee.fps ? null : {
        untilMs: performance.now() + (ee.untilEpochMs - Date.now()),
        backoffMs: ee.backoffMs,
        fps: ee.fps
      }
    }
    let LP = null;

    function mP() {
      if (null === LP) {
        const ee = new URLSearchParams(window.location.search).get("msaa");
        LP = qe.d.get("clientEscMenuOptions").antiAliasing && ("0" === ee || "1" !== ee && (!(0, te.h)("antiAliasing") && (0, Oe.g)() || !(0, te.h)("antiAliasing") && (0, me.h)()))
      }
      return LP
    }

    function hP(ee) {
      const Pe = "number" === typeof ee ? Date.now() - ee : -1;
      return Pe >= 0 && Pe < PP
    }
    let uP = null;

    function HP() {
      return uP ??= (0, ye.getDeviceDefaultPixelScale)(), XP(uP)
    }

    function XP(ee) {
      const Pe = qe.d.get("clientEscMenuOptions");
      return Pe.pixelSmoothing && !(0, te.h)("pixelScale") && Pe.pixelScale === ee
    }
    let dP = null,
      VP = 0;

    function FP() {
      if (null === dP || VP !== MP()) {
        var ee;
        VP = MP();
        const Pe = Number(null !== (ee = new URLSearchParams(window.location.search).get(NP)) && void 0 !== ee ? ee : ""),
          Ne = yP();
        if (Pe > 0 && Pe <= 1) dP = (0, le.F)(Ne, Ne[0] / Pe);
        else {
          const ee = QP(),
            Pe = SP(Ne, MP()),
            Me = !(0, Oe.o)() && hP(null === ee || void 0 === ee ? void 0 : ee.heldAt) && (null === ee || void 0 === ee ? void 0 : ee.heldTarget) === MP() ? null === ee || void 0 === ee ? void 0 : ee.heldN : void 0;
          dP = "number" === typeof Me ? Math.min(Pe, (0, le.F)(Ne, Me)) : Pe
        }
      }
      return dP
    }

    function SP(ee, Pe) {
      return (0, le.F)(ee, (0, le.I)(Pe))
    }

    function ZP(ee, Pe, Ne) {
      const Me = ee.length - 1;
      if (!(0, ye.isMobile)()) return (0, Le.g)() ? Me : Math.max(Ne, (0, le.o)(ee, Pe));
      const qe = (0, le.F)(ee, (0, le.I)(Pe));
      return lP() > 0 && ((0, Oe.g)() || (0, Qe.g)()) ? Me : Math.min(Me, Math.max(Ne, qe + se.d.pixels.mobileRungsBelowStart))
    }

    function jP(ee, Pe) {
      var Ne;
      const Me = Pe.indexOf(null !== (Ne = ee.failedUpN) && void 0 !== Ne ? Ne : -1);
      return Me >= 0 && hP(ee.failedUpAt) ? {
        step: Me,
        untilMs: performance.now() + se.d.stepUp.failWaitsMs[0]
      } : null
    }
    let KP = null,
      zP = !1,
      WP = "";
    const kP = new Set;

    function DP() {
      for (const ee of kP) ee()
    }

    function JP() {
      return zP ? null : (CP(), null === KP ? (null !== uP || null !== (0, ye.peekGpuVendor)() ? HP() : XP(1)) ? FP() : null : HP() ? KP.currentStep() : null)
    }

    function vP() {
      const ee = JP();
      if (null === ee) return null;
      const Pe = yP(),
        Ne = Pe[Math.min(ee, Pe.length - 1)];
      return Ne === pP() ? null : Ne
    }

    function pP() {
      return (0, le.B)(qe.d.get("clientEscMenuOptions").pixelScale, (0, le.K)())
    }

    function AP() {
      if (!qP()) return pP();
      const ee = yP();
      return ee[SP(ee, MP())]
    }

    function nP() {
      const ee = null === KP ? null : vP();
      return null !== ee && ee !== AP()
    }

    function UP() {
      const ee = null === KP ? null : vP();
      return null !== ee && ee > AP()
    }

    function wP() {
      DP(), iP("chosen", IP())
    }

    function EP(ee) {
      return kP.add(ee), () => {
        kP.delete(ee)
      }
    }

    function TP(ee, Pe, Ne) {
      var qe;
      if (null !== KP || zP || (0, Oe.o)()) return;
      const ye = (0, ie.c)(ee, Pe, Ne);
      null !== ye && ((0, Oe.s)(ye.vendor), (0, me.n)(), "" !== ye.renderer && (0, Me.D)(ye.vendor, ye.renderer)), WP = `${ee}:${(null===ye||void 0===ye?void 0:ye.renderer)||(null===ye||void 0===ye?void 0:ye.vendor)||""}`, (null === (qe = QP()) || void 0 === qe ? void 0 : qe.gpu) !== WP && (he.k.setItem(sP(), {
        gpu: WP
      }), dP = null), BP(), fP.start(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ee;
          null === (ee = KP) || void 0 === ee || ee.hidden()
        } catch (Pe) {
          MN(), console.error("The quality steps stopped", Pe)
        }
      }))
    }
    let oP = 0,
      gP = !0,
      GP = !0;

    function rP(ee) {
      GP && OP(ee)
    }

    function BP() {
      var ee;
      const Pe = null !== (ee = QP()) && void 0 !== ee ? ee : {
          gpu: WP
        },
        Ne = yP();
      oP = MP();
      const Me = FP();
      gP = Ne[0] === (0, le.u)(oP)[0] && null === (0, xe.i)(), GP = !(0, me.h)(), KP = new Ee({
          changed: (ee, Pe) => {
            DP(), iP(Pe.why, {
              fps: "left" === Pe.why ? null : Pe.fps,
              targetFps: Pe.targetFps
            })
          },
          Ax: () => {
            rP({
              heldN: void 0
            })
          },
          held: ee => {
            var Pe;
            const Ne = yP()[ee],
              Me = {
                heldN: Ne,
                heldAt: Date.now(),
                heldTarget: MP()
              };
            (null === (Pe = QP()) || void 0 === Pe ? void 0 : Pe.failedUpN) === Ne && (Me.failedUpN = void 0), rP(Me)
          },
          upFailed: ee => {
            rP({
              failedUpN: yP()[ee],
              failedUpAt: Date.now()
            })
          },
          noGain: ee => {
            OP({
              noGain: null === ee ? void 0 : xP(ee)
            })
          }
        }, {
          lowest: ZP(Ne, oP, Me),
          startStep: Me,
          noGain: gP ? RP(Pe.noGain) : null,
          storesNoGain: gP,
          upWait: jP(Pe, Ne),
          probeShare: lP(),
          fpsCap: (0, xe.i)()
        }),
        function(ee) {
          const Pe = {
            get step() {
              return ee.currentStep()
            },
            get n() {
              var ee;
              return null !== (ee = vP()) && void 0 !== ee ? ee : pP()
            },
            get scale() {
              var ee;
              return (0, le.u)(MP())[0] / (null !== (ee = vP()) && void 0 !== ee ? ee : pP())
            },
            get msaaOff() {
              return mP()
            },
            get probeShare() {
              return lP()
            },
            log: ee.log,
            windows: ee.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Pe,
            configurable: !0
          })
        }(KP), DP()
    }

    function CP() {
      if (null !== KP && MP() !== oP) {
        const ee = IP();
        dP = null, BP(), iP("target", ee)
      }
    }
    const fP = new class {
      constructor(ee, Pe) {
        this.send = ee, this.read = Pe, this.last = null
      }
      start() {
        this.guarded((() => {
          this.last = this.read()
        }))
      }
      lastAuto() {
        return null === this.last ? null : this.last.auto
      }
      note(ee, Pe) {
        const Ne = this.last;
        null !== Ne && this.guarded((() => {
          const Me = this.read();
          if (Me.n !== Ne.n || Me.target !== Ne.target) {
            const qe = "target" === ee && Me.pixelScale !== Ne.pixelScale ? "chosen" : ee;
            this.send({
              fromN: Ne.n,
              toN: Me.n,
              fromTarget: Ne.target,
              toTarget: Me.target,
              pixelScale: Me.pixelScale,
              why: qe,
              ...Pe
            })
          }
          this.last = Me
        }))
      }
      guarded(ee) {
        try {
          ee()
        } catch (Pe) {
          console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", Pe)
        }
      }
    }((function(ee) {
      try {
        if (!Ie.take(ee.why)) return;
        const Pe = function(ee) {
            var Pe;
            return {
              ...ee,
              dpr: (0, le.m)(),
              displayScale: null !== (Pe = (0, Te.c)()) && void 0 !== Pe ? Pe : null,
              fullscreen: fe(),
              iframe: (0, oe.c)(),
              pageMs: performance.now()
            }
          }(ee),
          Me = function(ee) {
            const {
              fromN: Pe,
              toN: Ne,
              why: Me,
              fullscreen: qe,
              iframe: ye
            } = ee;
            return [`pixel n ${re(Pe)} to ${re(Ne)}`, Me, Be(ee), Ce(ee), "fullscreen " + (qe ? "yes" : "no"), "iframe " + (ye ? "yes" : "no")].join(", ")
          }(Pe),
          qe = function(ee) {
            return {
              why: ee.why,
              fps: null === ee.fps ? "unread" : "read",
              displayScale: null === ee.displayScale ? "none" : "measured",
              fullscreen: String(ee.fullscreen),
              iframe: String(ee.iframe)
            }
          }(Pe),
          ye = function(ee) {
            const Pe = {
              fromN: ee.fromN,
              toN: ee.toN,
              fromTarget: ee.fromTarget,
              toTarget: ee.toTarget,
              pixelScale: ee.pixelScale,
              dpr: ee.dpr,
              pageMinutes: Math.round(ee.pageMs / 6e4 * 100) / 100
            };
            return null !== ee.fps && (Pe.fps = ee.fps), null !== ee.targetFps && (Pe.targetFps = ee.targetFps), null !== ee.displayScale && (Pe.displayScale = ee.displayScale), Pe
          }(Pe);
        Promise.all([Ne.e(110), Ne.e(125), Ne.e(315), Ne.e(200), Ne.e(172)]).then((() => Ne(41408))).then((ee => {
          let {
            reportPixelNChange: Ne
          } = ee;
          Ne(Pe.why, Me, qe, ye)
        })).catch((ee => {
          console.warn("[bloxd-wasm-client] CORE-pixelNChange not sent", ee)
        }))
      } catch (Pe) {
        console.warn("[bloxd-wasm-client] CORE-pixelNChange not built", Pe)
      }
    }), (() => {
      var ee;
      const Pe = (0, le.R)(qe.d.get("clientEscMenuOptions").pixelScale);
      return {
        n: null !== (ee = vP()) && void 0 !== ee ? ee : pP(),
        target: MP(),
        pixelScale: Pe,
        auto: HP()
      }
    }));

    function IP() {
      var ee, Pe, Ne, Me, qe;
      return {
        fps: null !== (ee = null === (Pe = KP) || void 0 === Pe || null === (Ne = Pe.windows.at(-1)) || void 0 === Ne ? void 0 : Ne.fps) && void 0 !== ee ? ee : null,
        targetFps: null !== (Me = null === (qe = KP) || void 0 === qe ? void 0 : qe.lastTarget()) && void 0 !== Me ? Me : null
      }
    }

    function iP(ee, Pe) {
      null !== KP && MP() !== oP || fP.note(ee, Pe)
    }

    function OP(ee) {
      he.k.setItem(sP(), {
        ...QP(),
        ...ee,
        gpu: WP
      })
    }
    let cP = 0,
      aP = 0,
      bP = 0,
      eN = !1;

    function PN() {
      cP++
    }

    function NN(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (CP(), null === KP) return;
      ee - bP >= 1e3 && (eN = cP - aP > se.d.sceneChange.meshesPerSecond, aP = cP, bP = ee);
      const qe = HP(),
        ye = fP.lastAuto();
      null !== ye && qe !== ye && iP("chosen", IP()), ae.b.isHeld() || ce.b.isHeld() ? KP.paused(ee) : KP.frame(ee, Pe, Ne && !document.hidden && qe, eN || Me > 0 || (0, Ye.r)())
    }

    function MN() {
      if (zP) return;
      zP = !0;
      const ee = IP();
      null !== KP && (KP = null, gP && OP({
        noGain: void 0
      }));
      try {
        DP()
      } catch (Pe) {
        console.error("The quality steps' resize to the player's n failed", Pe)
      }
      iP("stopped", ee)
    }

    function qN() {
      var ee;
      null === (ee = KP) || void 0 === ee || ee.resized(performance.now())
    }
  },
  38822: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye
    });
    var Me = Ne(99),
      qe = Ne(818);

    function ye(ee, Pe, Ne) {
      if ("webgpu" === ee) return Ne ? ((0, Me.seedGpuVendor)(Ne), {
        vendor: Ne,
        renderer: ""
      }) : null;
      try {
        const Ne = function(ee, Pe) {
          if ("transferControlToOffscreen" in Pe) return "webgl" === ee ? Pe.getContext("webgl2") : Pe.getContext("webgl");
          return Pe.getContext("webgl2")
        }(ee, Pe);
        "webgl" === ee && Ne && (0, qe.A)(Ne);
        const ye = null === Ne || void 0 === Ne ? void 0 : Ne.getExtension("WEBGL_debug_renderer_info");
        if (Ne && ye) {
          const ee = String(Ne.getParameter(ye.UNMASKED_VENDOR_WEBGL)),
            Pe = String(Ne.getParameter(ye.UNMASKED_RENDERER_WEBGL));
          return (0, Me.seedGpuVendor)(ee), (0, qe.H)(ee, Pe), {
            vendor: ee,
            renderer: Pe
          }
        }
        Ne && (0, qe.H)(String(Ne.getParameter(Ne.VENDOR)), String(Ne.getParameter(Ne.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);