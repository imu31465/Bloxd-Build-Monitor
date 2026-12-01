export const id = 235;
export const ids = [235];
export const modules = {
  36029: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => he,
      c: () => ZM,
      d: () => JM,
      h: () => wM,
      k: () => lM,
      o: () => mM,
      r: () => RM,
      v: () => uM,
      z: () => rM,
      D: () => XM,
      F: () => SM
    });
    var Be = Pe(270),
      fe = Pe(24),
      Ee = Pe(105),
      Ne = Pe(1901),
      Qe = Pe(5406),
      Fe = Pe(4166),
      ge = Pe(4169),
      Ue = Pe(36);
    const {
      windows: Ke,
      target: ke,
      stepDown: ie,
      stepUp: de,
      noGain: me,
      probe: Oe
    } = ge.c, Re = 1e3 / 60 * 1.08, ue = 1e3 / 55, Ze = 1e3 / 45, Se = 1e3 / 30 * .92, re = 1e3 / 30 * 1.08;
    class Ie {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ee, Me) {
        const Pe = ee - this.lastMs;
        this.lastMs = ee;
        const Be = function(ee) {
          if (ee <= 0 || ee > 100) return -1;
          if (ee <= Re) return 0;
          if (ee >= ue && ee <= Ze) return 1;
          return ee >= Se && ee <= re ? 2 : -1
        }(Pe);
        0 === Be && 2 === this.runBand && Me && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Be !== this.runBand && (this.runBand = Be, this.runLength = 0), Be < 0 || ++this.runLength < 3 || (0 === Be ? this.votes60++ : 1 === Be ? (this.votesMid++, this.sumMidMs += Pe) : (this.votes30++, Me && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function De(ee, Me, Pe) {
      const {
        fast: Be,
        masked: fe,
        longFrame: Ee,
        paced: Ne
      } = ee;
      return !Ee && (Be && !Ne || Me) ? fe && !Pe ? "hold" : "rise" : fe ? ee.dropping ? "break" : "hold" : (Ee ? Be || Me : Be && !Pe) ? "hold" : "break"
    }
    const be = Ke.windowMs,
      ve = Ke.settleMs,
      ne = Ke.graceMs,
      Ae = Ke.minIntervals,
      ae = 1e3 * Ae / be,
      oe = Math.floor(1e4 / be),
      we = me.backoffMs,
      Je = me.maxMs;
    class Xe {
      constructor(ee, Me) {
        let {
          lowest: Pe,
          startStep: Be = 0,
          noGain: fe = null,
          upWait: Ee = null,
          probeShare: Ne = 0
        } = Me;
        this.hooks = ee, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(Oe.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Ie, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.lastTargetFps = ke.maxFps, this.lowest = Pe, this.probeShare = Ne, this.step = Math.min(Be, Pe), this.noGain = fe, this.climbing = this.step > 0;
        const Qe = Pe + 1;
        this.downUntilMs = new Array(Qe).fill(0), this.downBackoffMs = new Array(Qe).fill(0), this.noGainFps = new Array(Qe).fill(0), this.noGainFps[0] = null === fe ? 0 : fe.fps, this.keptFps = new Array(Qe).fill(0), this.lenientUpFps = new Array(Qe).fill(0), this.lenientUpAtMs = new Array(Qe).fill(0), this.upFailures = new Array(Qe).fill(0), this.upUntilMs = new Array(Qe).fill(0), this.probeFailures = new Array(Qe).fill(0), this.probeUntilMs = new Array(Qe).fill(0), null !== Ee && Ee.step >= 0 && Ee.step < Qe && (this.upUntilMs[Ee.step] = Ee.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ee, Pe && !Be), !Pe) return void this.leave(ee);
        const fe = ee - this.lastFrameMs,
          Ee = this.resizeStall(ee);
        if (fe > 2e3 && !Ee && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ee, this.quietUntilMs = Math.max(this.quietUntilMs, ee + ne), this.graceUntilMs = ee + ne, this.windowStartMs = -1, void(this.slowStartMs = -1);
        fe > 500 && (this.hitch(ee), Ee && (this.slowStartMs = -1)), this.lastFrameMs = ee, ee >= this.quietUntilMs && this.countWindow(ee, Me, Be) || Me && ee >= this.graceUntilMs && this.countSlow(ee, Be)
      }
      countWindow(ee, Me, Pe) {
        if (this.windowStartMs < 0) return !!Me && (this.windowStartMs = ee, this.lastDrawnMs = ee, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Pe, !1);
        if (this.windowMasked ||= Pe, !Me) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ee - this.lastDrawnMs), this.lastDrawnMs = ee;
        const Be = ee - this.windowStartMs;
        if (Be < be) return !1;
        const fe = this.windowIntervals,
          Ee = 1e3 * fe / Be,
          Ne = this.windowHeld,
          Qe = this.windowMaxIntervalMs,
          Fe = this.windowMasked;
        if (this.windowStartMs = -1, fe < Ae) return !1;
        this.slowStartMs = -1;
        const ge = this.targetFps();
        return this.decide(Ee, 1, {
          fast: Ee >= ge * ke.cleanShare,
          dropping: Ee < ge * ke.dropShare,
          masked: Fe,
          longFrame: Qe > ke.cleanMaxIntervalMs,
          paced: Ne > ke.maxHeldFrames && Ee < .999 * ge
        }, ee), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(ke.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ee, Me) {
        if (this.slowStartMs < 0) return this.slowStartMs = ee, this.slowIntervals = 0, void(this.slowMasked = Me);
        this.slowMasked ||= Me, this.slowIntervals++;
        const Pe = ee - this.slowStartMs;
        if (Pe < 1e4) return;
        const Be = 1e3 * this.slowIntervals / Pe,
          fe = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ee, Me), Be < ae && (this.windowStartMs = -1, this.decide(Be, oe, {
          fast: !1,
          dropping: !0,
          masked: fe,
          longFrame: !1,
          paced: !1
        }, ee))
      }
      resizeStall(ee) {
        return this.lastFrameMs - this.resizedMs <= ve && ee - this.lastFrameMs <= 15e3
      }
      paused(ee) {
        this.refresh.frame(ee, !1), ee - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ee + ne), this.graceUntilMs = ee + ne), this.lastFrameMs = ee, this.slowStartMs = -1, this.hitch(ee)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ee + ve)
      }
      left(ee) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Me = this.phase;
        "watch" !== Me.kind && (this.phase = {
          kind: "watch"
        }, "down" === Me.kind && (this.downUntilMs[Me.from] = ee + we, this.noGainFps[Me.from] = 0, 0 === Me.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ee + we)
        })), this.setStep(Me.from, 0, ee, "left"), "up" === Me.kind && (this.climbed = Me.fromClimbed))
      }
      decide(ee, Me, Pe, Be) {
        const {
          dropping: fe,
          masked: Ee
        } = Pe;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: Be,
          step: this.step,
          fps: Math.round(10 * ee) / 10,
          windows: Me,
          masked: Ee,
          dropping: fe
        });
        const Ne = this.phase;
        switch (Ne.kind) {
          case "watch": {
            Ee || 1 !== Me || (this.baseFps[this.baseNext] = ee, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Ne = !fe && this.keptAfterDip(this.step) && ee >= this.keptFps[this.step] * de.recoverGain;
            return void this.watch(ee, Me, De(Pe, Ne, !1), fe, Ee, Be)
          }
          case "down": {
            if (Ne.judged += Me, Ne.fpsSum += ee * Me, Ne.minFps = Math.min(Ne.minFps, ee), Ee || (Ne.clean += Me, Ne.cleanFpsSum += ee * Me, Ne.cleanMinFps = Math.min(Ne.cleanMinFps, ee)), Ne.judged < ie.judgeWindows) return;
            const Pe = Ne.clean > 0 ? Ne.cleanFpsSum / Ne.clean : Ne.fpsSum / Ne.judged;
            if (Pe >= Ne.fromFps * ie.keepGain) {
              const ee = Ne.clean > 0 ? Ne.cleanMinFps : Ne.minFps;
              this.keepDown(Ne.from, Ne.fromFps, Pe, Math.min(ee, Ne.fromFps * ie.keepGain), Be)
            } else this.noGainFrom(Ne, Pe, Be);
            return
          }
          case "up": {
            const Me = this.keptAfterDip(Ne.from),
              Qe = De(Pe, Me && !fe, !0);
            if ("hold" === Qe && (Ne.maskedHolds += Ee ? 1 : 0, ++Ne.holds <= de.trialHoldWindows)) return;
            if ("rise" !== Qe) return Ee || "hold" === Qe && Ne.maskedHolds > 0 ? this.spoilTrial(Ne, ee, Be) : this.failTrialOf(Ne, ee, Be), void(this.climbed = Ne.fromClimbed);
            if (Ne.fpsSum += ee, Ee || (Ne.cleanJudged++, Ne.cleanFpsSum += ee), ++Ne.judged >= de.trialWindows) {
              const Pe = Ne.cleanJudged > 0,
                fe = Pe ? Ne.cleanFpsSum / Ne.cleanJudged : Ne.fpsSum / Ne.judged;
              if (Me && !this.probeBarMet(fe, Ne.baseFps)) return Pe ? this.failTrialOf(Ne, ee, Be) : this.spoilTrial(Ne, ee, Be), void(this.climbed = Ne.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Ne.from,
                heldWindows: 0,
                below: Ne.fromClimbed
              }, this.lenientUpFps[this.step] = Me ? Ne.fpsSum / Ne.judged : 0, this.lenientUpAtMs[this.step] = Be, this.record(Be, ee, "up_kept")
            }
            return
          }
        }
      }
      watch(ee, Me, Pe, Be, fe, Ee) {
        const Ne = this.climbed;
        null !== Ne && !Be && !fe && ++Ne.heldWindows >= de.heldWindows && (this.climbed = null, this.record(Ee, ee, "Gg"), this.hooks.Gg(this.step)), Be ? (this.dropRun += Me, this.dropRunFpsSum += ee * Me, this.dropRunMasked ||= fe, fe || (this.dropRunClean += Me, this.dropRunCleanFpsSum += ee * Me)) : this.resetDropRun(), "hold" !== Pe && (this.cleanRun = "rise" === Pe ? this.cleanRun + 1 : 0), Be ? this.probeQuiet = 0 : fe || this.probeQuiet++;
        const Qe = null !== this.climbed ? de : ie;
        if (this.dropRun >= (this.dropRunMasked ? Qe.maskedWindows : Qe.dropWindows)) {
          const Me = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            Pe = this.dropRunClean >= ie.dropWindows && Me < this.noGainFps[this.step] * me.heavierShare;
          this.resetDropRun();
          const Be = this.climbed;
          return void(null !== Be ? (this.failUp(this.step, Be.from, ee, Ee), this.climbed = Be.below) : this.step < this.lowest && (Pe || this.waitOver(Ee)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Me,
            early: !this.waitOver(Ee),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Me, Ee, "down")))
        }
        const Fe = this.step - 1;
        Fe < 0 || Ee < this.upUntilMs[Fe] || (this.cleanRun >= (this.climbing ? de.climbWindows : de.cleanWindows) ? this.tryUp(ee, Ee, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= Oe.windows && this.baseCount > 0 && Ee >= this.probeUntilMs[Fe] && this.tryUp(ee, Ee, "probe"))
      }
      tryUp(ee, Me, Pe) {
        const Be = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: Be,
          probe: "probe" === Pe,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ee, Me, Pe)
      }
      probeBarMet(ee, Me) {
        return 0 === this.probeShare || 0 === Me || ee >= Math.min(Me, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ee = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ee, Me) => ee - Me)),
          Me = ee.length >> 1;
        return 0 === ee.length ? 0 : ee.length % 2 === 1 ? ee[Me] : (ee[Me - 1] + ee[Me]) / 2
      }
      waitOver(ee) {
        return !(0 === this.step && null !== this.noGain && ee < this.noGain.untilMs) && ee >= this.downUntilMs[this.step]
      }
      keptAfterDip(ee) {
        return this.keptFps[ee] > 0
      }
      keepDown(ee, Me, Pe, Be, fe) {
        this.watchAt(this.step), this.keptFps[this.step] = Be;
        const Ee = this.lenientUpFps[ee];
        Ee > 0 && fe - this.lenientUpAtMs[ee] < de.lenientFailMs && Me * de.recoverGain >= Ee && this.failTrial(ee, fe), this.downBackoffMs[ee] = 0, this.noGainFps[ee] = 0, this.record(fe, Pe, "down_kept"), 0 === ee && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.hU(this.step)
      }
      noGainFrom(ee, Me, Pe) {
        var Be, fe;
        let {
          from: Ee,
          fromFps: Ne,
          early: Qe
        } = ee;
        const Fe = 0 === Ee ? null !== (Be = null === (fe = this.noGain) || void 0 === fe ? void 0 : fe.backoffMs) && void 0 !== Be ? Be : 0 : this.downBackoffMs[Ee],
          ge = 0 === Fe ? we : Qe ? Fe : Math.min(2 * Fe, Je),
          Ue = Math.max(Ne, Me);
        this.downBackoffMs[Ee] = ge, this.downUntilMs[Ee] = Pe + ge, this.noGainFps[Ee] = Ue, 0 === Ee && (this.noGain = {
          untilMs: Pe + ge,
          backoffMs: ge,
          fps: Ue
        }, this.hooks.noGain(this.noGain)), this.watchAt(Ee), this.setStep(Ee, Me, Pe, "no_gain")
      }
      spoilTrial(ee, Me, Pe) {
        ee.probe && (this.probeUntilMs[this.step] = Pe + de.failWaitsMs[0]), this.watchAt(ee.from), this.setStep(ee.from, Me, Pe, "spoiled")
      }
      failTrialOf(ee, Me, Pe) {
        if (!ee.probe) return void this.failUp(this.step, ee.from, Me, Pe);
        const Be = de.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Pe + Be[Math.min(++this.probeFailures[this.step], Be.length) - 1], this.watchAt(ee.from), this.setStep(ee.from, Me, Pe, "up_failed")
      }
      failUp(ee, Me, Pe, Be) {
        this.failTrial(ee, Be), this.watchAt(Me), this.setStep(Me, Pe, Be, "up_failed")
      }
      failTrial(ee, Me) {
        this.climbing = !1, this.lenientUpFps[ee] = 0;
        const Pe = de.failWaitsMs;
        this.upUntilMs[ee] = Me + Pe[Math.min(++this.upFailures[ee], Pe.length) - 1], this.hooks.upFailed(ee)
      }
      watchAt(ee) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ee === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ee, Me, Pe, Be) {
        const fe = ee !== this.step;
        fe && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ee, this.record(Pe, Me, Be), fe && (this.slowStartMs = -1, this.resized(Pe), this.hooks.changed(ee))
      }
      record(ee, Me, Pe) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ee,
          step: this.step,
          fps: Math.round(10 * Me) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: Pe
        })
      }
    }
    var le = Pe(36032),
      Ge = Pe(4171),
      Ve = Pe(4582),
      ye = Pe(36035);
    const Le = "autoGraphics",
      Ce = "autoGraphicsProbe",
      We = 6048e5,
      Ye = "startScale";

    function Te() {
      return (0, Fe.M)(fe.d.get("clientEscMenuOptions").pixelScale) * (0, Fe.J)()
    }

    function xe() {
      return (0, Fe.r)(Te())
    }
    let He = null;

    function qe() {
      if (null === He) {
        const ee = new URLSearchParams(window.location.search).get("stepProbe"),
          Me = Number(null !== ee && void 0 !== ee ? ee : ""),
          {
            keepShare: Pe,
            weakKeepShare: Be
          } = ge.c.probe;
        He = 1 === Me ? (0, Ge.c)() ? Be : Pe : Me > .5 && Me < 1 ? Me : 0, null !== ee && 0 !== Me && 0 === He && console.warn(`?stepProbe=${ee} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
      }
      return He
    }

    function ze() {
      return qe() > 0 ? Ce : Le
    }

    function pe() {
      const ee = Ue.k.getItem(ze());
      return "object" !== typeof ee || null === ee || "string" !== typeof ee.gpu ? null : ee
    }

    function ce(ee) {
      return {
        untilEpochMs: Date.now() + (ee.untilMs - performance.now()),
        backoffMs: ee.backoffMs,
        fps: ee.fps
      }
    }

    function je(ee) {
      return void 0 === ee || "number" !== typeof ee.fps ? null : {
        untilMs: performance.now() + (ee.untilEpochMs - Date.now()),
        backoffMs: ee.backoffMs,
        fps: ee.fps
      }
    }
    let se = null;

    function he() {
      if (null === se) {
        const ee = new URLSearchParams(window.location.search).get("msaa");
        se = fe.d.get("clientEscMenuOptions").antiAliasing && ("0" === ee || "1" !== ee && !(0, Qe.d)("antiAliasing") && (0, Ge.c)())
      }
      return se
    }

    function te(ee) {
      const Me = "number" === typeof ee ? Date.now() - ee : -1;
      return Me >= 0 && Me < We
    }
    let eM = null;

    function MM() {
      return eM ??= (0, Ee.getDeviceDefaultPixelScale)(), PM(eM)
    }

    function PM(ee) {
      const Me = fe.d.get("clientEscMenuOptions");
      return Me.pixelSmoothing && !(0, Qe.d)("pixelScale") && Me.pixelScale === ee
    }
    let BM = null,
      fM = 0;

    function EM() {
      if (null === BM || fM !== Te()) {
        var ee;
        fM = Te();
        const Me = Number(null !== (ee = new URLSearchParams(window.location.search).get(Ye)) && void 0 !== ee ? ee : ""),
          Pe = xe();
        if (Me > 0 && Me <= 1) BM = (0, Fe.D)(Pe, Pe[0] / Me);
        else {
          const ee = pe(),
            Me = NM(Pe, Te()),
            Be = !(0, Ge.g)() && te(null === ee || void 0 === ee ? void 0 : ee.heldAt) && (null === ee || void 0 === ee ? void 0 : ee.heldTarget) === Te() ? null === ee || void 0 === ee ? void 0 : ee.heldN : void 0;
          BM = "number" === typeof Be ? Math.min(Me, (0, Fe.D)(Pe, Be)) : Me
        }
      }
      return BM
    }

    function NM(ee, Me) {
      return (0, Fe.D)(ee, (0, Fe.F)(Me))
    }

    function QM(ee, Me, Pe) {
      const Be = ee.length - 1;
      return !(0, Ee.isMobile)() || qe() > 0 && (0, Ge.c)() ? Be : Math.min(Be, Math.max(Pe, NM(ee, Me) + ge.c.pixels.mobileRungsBelowStart))
    }

    function FM(ee, Me) {
      var Pe;
      const Be = Me.indexOf(null !== (Pe = ee.failedUpN) && void 0 !== Pe ? Pe : -1);
      return Be >= 0 && te(ee.failedUpAt) ? {
        step: Be,
        untilMs: performance.now() + ge.c.stepUp.failWaitsMs[0]
      } : null
    }
    let gM = null,
      UM = !1,
      KM = "";
    const kM = new Set;

    function iM() {
      for (const ee of kM) ee()
    }

    function dM() {
      return UM ? null : (bM(), null === gM ? (null !== eM || null !== (0, Ee.peekGpuVendor)() ? MM() : PM(1)) ? EM() : null : MM() ? gM.currentStep() : null)
    }

    function mM() {
      const ee = dM();
      if (null === ee) return null;
      const Me = xe(),
        Pe = Me[Math.min(ee, Me.length - 1)];
      return Pe === OM() ? null : Pe
    }

    function OM() {
      return (0, Fe.y)(fe.d.get("clientEscMenuOptions").pixelScale, (0, Fe.J)())
    }

    function RM() {
      return null !== gM && null !== mM()
    }

    function uM() {
      if (null === gM) return !1;
      const ee = mM();
      return null !== ee && ee > OM()
    }

    function ZM() {
      iM()
    }

    function SM(ee) {
      return kM.add(ee), () => {
        kM.delete(ee)
      }
    }

    function rM(ee, Me, Pe) {
      var fe;
      if (null !== gM || UM || (0, Ge.g)()) return;
      const Ee = (0, le.c)(ee, Me, Pe);
      null !== Ee && ((0, Ge.h)(Ee.vendor), "" !== Ee.renderer && (0, Be.l)(Ee.vendor, Ee.renderer)), KM = `${ee}:${(null===Ee||void 0===Ee?void 0:Ee.renderer)||(null===Ee||void 0===Ee?void 0:Ee.vendor)||""}`, (null === (fe = pe()) || void 0 === fe ? void 0 : fe.gpu) !== KM && (Ue.k.setItem(ze(), {
        gpu: KM
      }), BM = null), DM(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ee;
          null === (ee = gM) || void 0 === ee || ee.hidden()
        } catch (Me) {
          XM(), console.error("The quality steps stopped", Me)
        }
      }))
    }
    let IM = 0;

    function DM() {
      var ee;
      const Me = null !== (ee = pe()) && void 0 !== ee ? ee : {
          gpu: KM
        },
        Pe = xe();
      IM = Te();
      const Be = EM();
      gM = new Xe({
          changed: iM,
          hU: () => {
            vM({
              heldN: void 0
            })
          },
          Gg: ee => {
            var Me;
            const Pe = xe()[ee],
              Be = {
                heldN: Pe,
                heldAt: Date.now(),
                heldTarget: Te()
              };
            (null === (Me = pe()) || void 0 === Me ? void 0 : Me.failedUpN) === Pe && (Be.failedUpN = void 0), vM(Be)
          },
          upFailed: ee => {
            vM({
              failedUpN: xe()[ee],
              failedUpAt: Date.now()
            })
          },
          noGain: ee => {
            vM({
              noGain: null === ee ? void 0 : ce(ee)
            })
          }
        }, {
          lowest: QM(Pe, IM, Be),
          startStep: Be,
          noGain: je(Me.noGain),
          upWait: FM(Me, Pe),
          probeShare: qe()
        }),
        function(ee) {
          const Me = {
            get step() {
              return ee.currentStep()
            },
            get n() {
              var ee;
              return null !== (ee = mM()) && void 0 !== ee ? ee : OM()
            },
            get scale() {
              var ee;
              return xe()[0] / (null !== (ee = mM()) && void 0 !== ee ? ee : OM())
            },
            get msaaOff() {
              return he()
            },
            get probeShare() {
              return qe()
            },
            log: ee.log,
            windows: ee.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Me,
            configurable: !0
          })
        }(gM), iM()
    }

    function bM() {
      null !== gM && Te() !== IM && (BM = null, DM())
    }

    function vM(ee) {
      Ue.k.setItem(ze(), {
        ...pe(),
        ...ee,
        gpu: KM
      })
    }
    let nM = 0,
      AM = 0,
      aM = 0,
      oM = !1;

    function wM() {
      nM++
    }

    function JM(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      bM(), null !== gM && (ee - aM >= 1e3 && (oM = nM - AM > ge.c.sceneChange.meshesPerSecond, AM = nM, aM = ee), ye.e.isHeld() || Ve.c.isHeld() ? gM.paused(ee) : gM.frame(ee, Me, Pe && !document.hidden && MM(), oM || Be > 0 || (0, Ne.s)()))
    }

    function XM() {
      if (!UM) {
        UM = !0, null !== gM && (gM = null, vM({
          noGain: void 0
        }));
        try {
          iM()
        } catch (ee) {
          console.error("The quality steps' resize to the player's n failed", ee)
        }
      }
    }

    function lM() {
      var ee;
      null === (ee = gM) || void 0 === ee || ee.resized(performance.now())
    }
  },
  36032: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(105),
      fe = Pe(143);

    function Ee(ee, Me, Pe) {
      if ("webgpu" === ee) return Pe ? ((0, Be.seedGpuVendor)(Pe), {
        vendor: Pe,
        renderer: ""
      }) : null;
      try {
        const Pe = function(ee, Me) {
          if ("transferControlToOffscreen" in Me) return "webgl" === ee ? Me.getContext("webgl2") : Me.getContext("webgl");
          return Me.getContext("webgl2")
        }(ee, Me);
        "webgl" === ee && Pe && (0, fe.J)(Pe);
        const Ee = null === Pe || void 0 === Pe ? void 0 : Pe.getExtension("WEBGL_debug_renderer_info");
        if (Pe && Ee) {
          const ee = String(Pe.getParameter(Ee.UNMASKED_VENDOR_WEBGL)),
            Me = String(Pe.getParameter(Ee.UNMASKED_RENDERER_WEBGL));
          return (0, Be.seedGpuVendor)(ee), (0, fe.O)(ee, Me), {
            vendor: ee,
            renderer: Me
          }
        }
        Pe && (0, fe.O)(String(Pe.getParameter(Pe.VENDOR)), String(Pe.getParameter(Pe.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);