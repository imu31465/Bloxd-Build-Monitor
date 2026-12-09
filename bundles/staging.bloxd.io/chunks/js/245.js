export const id = 245;
export const ids = [245];
export const modules = {
  37012: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => QQ,
      f: () => hQ,
      g: () => CQ,
      k: () => WQ,
      m: () => IQ,
      o: () => mQ,
      q: () => vQ,
      s: () => SQ,
      v: () => FQ,
      x: () => yQ,
      B: () => GQ
    });
    var le = je(909),
      Me = je(20),
      ae = je(117),
      Re = je(1974),
      ne = je(6028),
      Ye = je(5110),
      re = je(5116),
      oe = je(5204),
      Ke = je(5201),
      ie = je(42);
    const {
      windows: Ae,
      target: we,
      stepDown: fe,
      stepUp: Ne,
      noGain: Pe,
      probe: me
    } = re.c, pe = 1e3 / 60 * 1.08, ce = 1e3 / 55, ve = 1e3 / 45, Se = 1e3 / 30 * .92, he = 1e3 / 30 * 1.08;
    class Ge {
      constructor() {
        this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
      }
      frame(ee, Qe) {
        const je = ee - this.lastMs;
        this.lastMs = ee;
        const le = function(ee) {
          if (ee <= 0 || ee > 100) return -1;
          if (ee <= pe) return 0;
          if (ee >= ce && ee <= ve) return 1;
          return ee >= Se && ee <= he ? 2 : -1
        }(je);
        0 === le && 2 === this.runBand && Qe && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), le !== this.runBand && (this.runBand = le, this.runLength = 0), le < 0 || ++this.runLength < 3 || (0 === le ? this.votes60++ : 1 === le ? (this.votesMid++, this.sumMidMs += je) : (this.votes30++, Qe && this.steadyVotes30++))
      }
      hz() {
        return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
      }
    }

    function Fe(ee, Qe, je) {
      const {
        fast: le,
        masked: Me,
        longFrame: ae,
        paced: Re
      } = ee;
      return !ae && (le && !Re || Qe) ? Me && !je ? "hold" : "rise" : Me ? ee.dropping ? "break" : "hold" : (ae ? le || Qe : le && !je) ? "hold" : "break"
    }
    const ge = Ae.windowMs,
      te = Ae.settleMs,
      Be = Ae.graceMs,
      ze = Ae.minIntervals,
      Le = 1e3 * ze / ge,
      Te = Math.floor(1e4 / ge),
      Ue = Pe.backoffMs,
      qe = Pe.maxMs;
    class Je {
      constructor(ee, Qe) {
        let {
          lowest: je,
          startStep: le = 0,
          noGain: Me = null,
          storesNoGain: ae = !0,
          upWait: Re = null,
          probeShare: ne = 0,
          fpsCap: Ye = null
        } = Qe;
        this.hooks = ee, this.step = void 0, this.lowest = void 0, this.phase = {
          kind: "watch"
        }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.probeUntilMs = void 0, this.climbing = void 0, this.climbed = null, this.cleanRun = 0, this.dropRun = 0, this.dropRunMasked = !1, this.dropRunFpsSum = 0, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0, this.probeShare = void 0, this.probeQuiet = 0, this.baseFps = new Float64Array(me.baseWindows), this.baseCount = 0, this.baseNext = 0, this.refresh = new Ge, this.wasMeasuring = !1, this.lastFrameMs = -1, this.resizedMs = Number.NEGATIVE_INFINITY, this.quietUntilMs = 0, this.graceUntilMs = 0, this.windowStartMs = -1, this.lastDrawnMs = 0, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = !1, this.slowStartMs = -1, this.slowIntervals = 0, this.slowMasked = !1, this.log = [], this.windows = [], this.maxFps = void 0, this.lastTargetFps = void 0, this.maxFps = Math.min(we.maxFps, null !== Ye && void 0 !== Ye ? Ye : we.maxFps), this.lastTargetFps = this.maxFps, this.lowest = je, this.probeShare = ne, this.step = Math.min(le, je), this.storesNoGain = ae, this.noGain = ae ? Me : null, this.climbing = this.step > 0;
        const re = je + 1;
        this.downUntilMs = new Array(re).fill(0), this.downBackoffMs = new Array(re).fill(0), this.noGainFps = new Array(re).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(re).fill(0), this.lenientUpFps = new Array(re).fill(0), this.lenientUpAtMs = new Array(re).fill(0), this.upFailures = new Array(re).fill(0), this.upUntilMs = new Array(re).fill(0), this.probeFailures = new Array(re).fill(0), this.probeUntilMs = new Array(re).fill(0), null !== Re && Re.step >= 0 && Re.step < re && (this.upUntilMs[Re.step] = Re.untilMs)
      }
      currentStep() {
        return this.step
      }
      frame(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.refresh.frame(ee, je && !le), !je) return void this.leave(ee);
        const Me = ee - this.lastFrameMs,
          ae = this.resizeStall(ee);
        if (Me > 2e3 && !ae && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = ee, this.quietUntilMs = Math.max(this.quietUntilMs, ee + Be), this.graceUntilMs = ee + Be, this.windowStartMs = -1, void(this.slowStartMs = -1);
        Me > 500 && (this.hitch(ee), ae && (this.slowStartMs = -1)), this.lastFrameMs = ee, ee >= this.quietUntilMs && this.countWindow(ee, Qe, le) || Qe && ee >= this.graceUntilMs && this.countSlow(ee, le)
      }
      countWindow(ee, Qe, je) {
        if (this.windowStartMs < 0) return !!Qe && (this.windowStartMs = ee, this.lastDrawnMs = ee, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = je, !1);
        if (this.windowMasked ||= je, !Qe) return this.windowHeld++, !1;
        this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, ee - this.lastDrawnMs), this.lastDrawnMs = ee;
        const le = ee - this.windowStartMs;
        if (le < ge) return !1;
        const Me = this.windowIntervals,
          ae = 1e3 * Me / le,
          Re = this.windowHeld,
          ne = this.windowMaxIntervalMs,
          Ye = this.windowMasked;
        if (this.windowStartMs = -1, Me < ze) return !1;
        this.slowStartMs = -1;
        const re = this.targetFps();
        return this.decide(ae, 1, {
          fast: ae >= re * we.cleanShare,
          dropping: ae < re * we.dropShare,
          masked: Ye,
          longFrame: ne > we.cleanMaxIntervalMs,
          paced: Re > we.maxHeldFrames && ae < .999 * re
        }, ee), !0
      }
      targetFps() {
        return this.lastTargetFps = Math.min(this.maxFps, this.refresh.hz()), this.lastTargetFps
      }
      countSlow(ee, Qe) {
        if (this.slowStartMs < 0) return this.slowStartMs = ee, this.slowIntervals = 0, void(this.slowMasked = Qe);
        this.slowMasked ||= Qe, this.slowIntervals++;
        const je = ee - this.slowStartMs;
        if (je < 1e4) return;
        const le = 1e3 * this.slowIntervals / je,
          Me = this.slowMasked;
        this.slowStartMs = -1, this.countSlow(ee, Qe), le < Le && (this.windowStartMs = -1, this.decide(le, Te, {
          fast: !1,
          dropping: !0,
          masked: Me,
          longFrame: !1,
          paced: !1
        }, ee))
      }
      resizeStall(ee) {
        return this.lastFrameMs - this.resizedMs <= te && ee - this.lastFrameMs <= 15e3
      }
      paused(ee) {
        this.refresh.frame(ee, !1), ee - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, ee + Be), this.graceUntilMs = ee + Be), this.lastFrameMs = ee, this.slowStartMs = -1, this.hitch(ee)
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
        this.windowStartMs = -1, this.quietUntilMs = Math.max(this.quietUntilMs, ee + te)
      }
      left(ee) {
        this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
        const Qe = this.phase;
        "watch" !== Qe.kind && (this.phase = {
          kind: "watch"
        }, "down" === Qe.kind && (this.downUntilMs[Qe.from] = ee + Ue, this.noGainFps[Qe.from] = 0, 0 === Qe.from && null !== this.noGain && (this.noGain = {
          ...this.noGain,
          untilMs: Math.min(this.noGain.untilMs, ee + Ue)
        })), this.setStep(Qe.from, 0, ee, "left"), "up" === Qe.kind && (this.climbed = Qe.fromClimbed))
      }
      decide(ee, Qe, je, le) {
        const {
          dropping: Me,
          masked: ae
        } = je;
        128 === this.windows.length && this.windows.shift(), this.windows.push({
          atMs: le,
          step: this.step,
          fps: Math.round(10 * ee) / 10,
          windows: Qe,
          masked: ae,
          dropping: Me
        });
        const Re = this.phase;
        switch (Re.kind) {
          case "watch": {
            ae || 1 !== Qe || (this.baseFps[this.baseNext] = ee, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
            const Re = !Me && this.keptAfterDip(this.step) && ee >= this.keptFps[this.step] * Ne.recoverGain;
            return void this.watch(ee, Qe, Fe(je, Re, !1), Me, ae, le)
          }
          case "down": {
            if (Re.judged += Qe, Re.fpsSum += ee * Qe, Re.minFps = Math.min(Re.minFps, ee), ae || (Re.clean += Qe, Re.cleanFpsSum += ee * Qe, Re.cleanMinFps = Math.min(Re.cleanMinFps, ee)), Re.judged < fe.judgeWindows) return;
            const je = Re.clean > 0 ? Re.cleanFpsSum / Re.clean : Re.fpsSum / Re.judged;
            if (je >= Re.fromFps * fe.keepGain) {
              const ee = Re.clean > 0 ? Re.cleanMinFps : Re.minFps;
              this.keepDown(Re.from, Re.fromFps, je, Math.min(ee, Re.fromFps * fe.keepGain), le)
            } else this.noGainFrom(Re, je, le);
            return
          }
          case "up": {
            const Qe = this.keptAfterDip(Re.from),
              ne = Fe(je, Qe && !Me, !0);
            if ("hold" === ne && (Re.maskedHolds += ae ? 1 : 0, ++Re.holds <= Ne.trialHoldWindows)) return;
            if ("rise" !== ne) return ae || "hold" === ne && Re.maskedHolds > 0 ? this.spoilTrial(Re, ee, le) : this.failTrialOf(Re, ee, le), void(this.climbed = Re.fromClimbed);
            if (Re.fpsSum += ee, ae || (Re.cleanJudged++, Re.cleanFpsSum += ee), ++Re.judged >= Ne.trialWindows) {
              const je = Re.cleanJudged > 0,
                Me = je ? Re.cleanFpsSum / Re.cleanJudged : Re.fpsSum / Re.judged;
              if (Qe && !this.probeBarMet(Me, Re.baseFps)) return je ? this.failTrialOf(Re, ee, le) : this.spoilTrial(Re, ee, le), void(this.climbed = Re.fromClimbed);
              this.watchAt(this.step), this.climbed = {
                from: Re.from,
                heldWindows: 0,
                below: Re.fromClimbed
              }, this.lenientUpFps[this.step] = Qe ? Re.fpsSum / Re.judged : 0, this.lenientUpAtMs[this.step] = le, this.record(le, ee, "up_kept")
            }
            return
          }
        }
      }
      watch(ee, Qe, je, le, Me, ae) {
        const Re = this.climbed;
        null !== Re && !le && !Me && ++Re.heldWindows >= Ne.heldWindows && (this.climbed = null, this.record(ae, ee, "held"), this.hooks.held(this.step)), le ? (this.dropRun += Qe, this.dropRunFpsSum += ee * Qe, this.dropRunMasked ||= Me, Me || (this.dropRunClean += Qe, this.dropRunCleanFpsSum += ee * Qe)) : this.resetDropRun(), "hold" !== je && (this.cleanRun = "rise" === je ? this.cleanRun + 1 : 0), le ? this.probeQuiet = 0 : Me || this.probeQuiet++;
        const ne = null !== this.climbed ? Ne : fe;
        if (this.dropRun >= (this.dropRunMasked ? ne.maskedWindows : ne.dropWindows)) {
          const Qe = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
            je = this.dropRunClean >= fe.dropWindows && Qe < this.noGainFps[this.step] * Pe.heavierShare;
          this.resetDropRun();
          const le = this.climbed;
          return void(null !== le ? (this.failUp(this.step, le.from, ee, ae), this.climbed = le.below) : this.step < this.lowest && (je || this.waitOver(ae)) && (this.climbing = !1, this.phase = {
            kind: "down",
            from: this.step,
            fromFps: Qe,
            early: !this.waitOver(ae),
            judged: 0,
            fpsSum: 0,
            minFps: 1 / 0,
            clean: 0,
            cleanFpsSum: 0,
            cleanMinFps: 1 / 0
          }, this.setStep(this.step + 1, Qe, ae, "down")))
        }
        const Ye = this.step - 1;
        Ye < 0 || ae < this.upUntilMs[Ye] || (this.cleanRun >= (this.climbing ? Ne.climbWindows : Ne.cleanWindows) ? this.tryUp(ee, ae, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= me.windows && this.baseCount > 0 && ae >= this.probeUntilMs[Ye] && this.tryUp(ee, ae, "probe"))
      }
      tryUp(ee, Qe, je) {
        const le = this.probeShare > 0 ? this.baseMedian() : 0;
        this.phase = {
          kind: "up",
          from: this.step,
          judged: 0,
          fpsSum: 0,
          holds: 0,
          maskedHolds: 0,
          fromClimbed: this.climbed,
          baseFps: le,
          probe: "probe" === je,
          cleanJudged: 0,
          cleanFpsSum: 0
        }, this.setStep(this.step - 1, ee, Qe, je)
      }
      probeBarMet(ee, Qe) {
        return 0 === this.probeShare || 0 === Qe || ee >= Math.min(Qe, this.lastTargetFps) * this.probeShare
      }
      baseMedian() {
        const ee = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((ee, Qe) => ee - Qe)),
          Qe = ee.length >> 1;
        return 0 === ee.length ? 0 : ee.length % 2 === 1 ? ee[Qe] : (ee[Qe - 1] + ee[Qe]) / 2
      }
      waitOver(ee) {
        return !(0 === this.step && null !== this.noGain && ee < this.noGain.untilMs) && ee >= this.downUntilMs[this.step]
      }
      keptAfterDip(ee) {
        return this.keptFps[ee] > 0
      }
      keepDown(ee, Qe, je, le, Me) {
        this.watchAt(this.step), this.keptFps[this.step] = le;
        const ae = this.lenientUpFps[ee];
        ae > 0 && Me - this.lenientUpAtMs[ee] < Ne.lenientFailMs && Qe * Ne.recoverGain >= ae && this.failTrial(ee, Me), this.downBackoffMs[ee] = 0, this.noGainFps[ee] = 0, this.record(Me, je, "down_kept"), 0 === ee && null !== this.noGain && (this.noGain = null, this.hooks.noGain(null)), this.hooks.fK(this.step)
      }
      noGainFrom(ee, Qe, je) {
        var le, Me;
        let {
          from: ae,
          fromFps: Re,
          early: ne
        } = ee;
        const Ye = 0 === ae && this.storesNoGain,
          re = Ye ? null !== (le = null === (Me = this.noGain) || void 0 === Me ? void 0 : Me.backoffMs) && void 0 !== le ? le : 0 : this.downBackoffMs[ae],
          oe = 0 === re ? Ue : ne ? re : Math.min(2 * re, qe),
          Ke = Math.max(Re, Qe);
        this.downBackoffMs[ae] = oe, this.downUntilMs[ae] = je + oe, this.noGainFps[ae] = Ke, Ye && (this.noGain = {
          untilMs: je + oe,
          backoffMs: oe,
          fps: Ke
        }, this.hooks.noGain(this.noGain)), this.watchAt(ae), this.setStep(ae, Qe, je, "no_gain")
      }
      spoilTrial(ee, Qe, je) {
        ee.probe && (this.probeUntilMs[this.step] = je + Ne.failWaitsMs[0]), this.watchAt(ee.from), this.setStep(ee.from, Qe, je, "spoiled")
      }
      failTrialOf(ee, Qe, je) {
        if (!ee.probe) return void this.failUp(this.step, ee.from, Qe, je);
        const le = Ne.failWaitsMs;
        this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = je + le[Math.min(++this.probeFailures[this.step], le.length) - 1], this.watchAt(ee.from), this.setStep(ee.from, Qe, je, "up_failed")
      }
      failUp(ee, Qe, je, le) {
        this.failTrial(ee, le), this.watchAt(Qe), this.setStep(Qe, je, le, "up_failed")
      }
      failTrial(ee, Qe) {
        this.climbing = !1, this.lenientUpFps[ee] = 0;
        const je = Ne.failWaitsMs;
        this.upUntilMs[ee] = Qe + je[Math.min(++this.upFailures[ee], je.length) - 1], this.hooks.upFailed(ee)
      }
      watchAt(ee) {
        this.phase = {
          kind: "watch"
        }, this.climbed = ee === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
      }
      resetDropRun() {
        this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
      }
      setStep(ee, Qe, je, le) {
        const Me = ee !== this.step;
        Me && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = ee, this.record(je, Qe, le), Me && (this.slowStartMs = -1, this.resized(je), this.hooks.changed(ee))
      }
      record(ee, Qe, je) {
        64 === this.log.length && this.log.shift(), this.log.push({
          atMs: ee,
          step: this.step,
          fps: Math.round(10 * Qe) / 10,
          targetFps: Math.round(10 * this.lastTargetFps) / 10,
          why: je
        })
      }
    }
    var We = je(37017),
      Ce = je(4458),
      ye = je(5283),
      Ie = je(37024);
    const He = "autoGraphics",
      se = "autoGraphicsProbe",
      be = 6048e5,
      de = "startScale";

    function ke() {
      return (0, Ye.N)(Me.d.get("clientEscMenuOptions").pixelScale) * (0, Ye.J)()
    }

    function Oe() {
      const ee = ke(),
        Qe = (0, Ye.u)(ee);
      return (0, Ke.b)() ? function(ee, Qe) {
        const je = rQ(ee, Qe) + 1;
        return ee.slice(je < ee.length ? je : 0)
      }(Qe, ee) : null === (0, Ke.g)() ? Qe : Qe.slice(rQ(Qe, ee))
    }
    let Xe = null;

    function xe() {
      if (null === Xe) {
        const ee = new URLSearchParams(window.location.search).get("stepProbe"),
          {
            keepShare: Qe,
            weakKeepShare: je
          } = re.c.probe;
        if (null === ee) Xe = {
          share: (0, oe.e)() ? je : 0,
          byUrl: !1
        };
        else {
          const le = Number(ee),
            Me = 1 === le ? (0, Ce.f)() ? je : Qe : le > .5 && le < 1 ? le : 0;
          0 !== le && 0 === Me && console.warn(`?stepProbe=${ee} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Xe = {
            share: Me,
            byUrl: Me > 0
          }
        }
      }
      return Xe
    }

    function Ee() {
      return xe().share
    }

    function Ve() {
      return xe().byUrl ? se : He
    }

    function ue() {
      const ee = ie.i.getItem(Ve());
      return "object" !== typeof ee || null === ee || "string" !== typeof ee.gpu ? null : ee
    }

    function Ze(ee) {
      return {
        untilEpochMs: Date.now() + (ee.untilMs - performance.now()),
        backoffMs: ee.backoffMs,
        fps: ee.fps
      }
    }

    function De(ee) {
      return void 0 === ee || "number" !== typeof ee.fps ? null : {
        untilMs: performance.now() + (ee.untilEpochMs - Date.now()),
        backoffMs: ee.backoffMs,
        fps: ee.fps
      }
    }
    let eQ = null;

    function QQ() {
      if (null === eQ) {
        const ee = new URLSearchParams(window.location.search).get("msaa");
        eQ = Me.d.get("clientEscMenuOptions").antiAliasing && ("0" === ee || "1" !== ee && !(0, ne.c)("antiAliasing") && (0, Ce.f)())
      }
      return eQ
    }

    function jQ(ee) {
      const Qe = "number" === typeof ee ? Date.now() - ee : -1;
      return Qe >= 0 && Qe < be
    }
    let lQ = null;

    function MQ() {
      return lQ ??= (0, ae.getDeviceDefaultPixelScale)(), aQ(lQ)
    }

    function aQ(ee) {
      const Qe = Me.d.get("clientEscMenuOptions");
      return Qe.pixelSmoothing && !(0, ne.c)("pixelScale") && Qe.pixelScale === ee
    }
    let RQ = null,
      nQ = 0;

    function YQ() {
      if (null === RQ || nQ !== ke()) {
        var ee;
        nQ = ke();
        const Qe = Number(null !== (ee = new URLSearchParams(window.location.search).get(de)) && void 0 !== ee ? ee : ""),
          je = Oe();
        if (Qe > 0 && Qe <= 1) RQ = (0, Ye.H)(je, je[0] / Qe);
        else {
          const ee = ue(),
            Qe = rQ(je, ke()),
            le = !(0, Ce.i)() && jQ(null === ee || void 0 === ee ? void 0 : ee.heldAt) && (null === ee || void 0 === ee ? void 0 : ee.heldTarget) === ke() ? null === ee || void 0 === ee ? void 0 : ee.heldN : void 0;
          RQ = "number" === typeof le ? Math.min(Qe, (0, Ye.H)(je, le)) : Qe
        }
      }
      return RQ
    }

    function rQ(ee, Qe) {
      return (0, Ye.H)(ee, (0, Ye.I)(Qe))
    }

    function oQ(ee, Qe, je) {
      const le = ee.length - 1;
      return !(0, ae.isMobile)() || Ee() > 0 && ((0, Ce.f)() || (0, oe.e)()) ? le : Math.min(le, Math.max(je, rQ(ee, Qe) + re.c.pixels.mobileRungsBelowStart))
    }

    function KQ(ee, Qe) {
      var je;
      const le = Qe.indexOf(null !== (je = ee.failedUpN) && void 0 !== je ? je : -1);
      return le >= 0 && jQ(ee.failedUpAt) ? {
        step: le,
        untilMs: performance.now() + re.c.stepUp.failWaitsMs[0]
      } : null
    }
    let iQ = null,
      AQ = !1,
      wQ = "";
    const fQ = new Set;

    function NQ() {
      for (const ee of fQ) ee()
    }

    function PQ() {
      return AQ ? null : (zQ(), null === iQ ? (null !== lQ || null !== (0, ae.peekGpuVendor)() ? MQ() : aQ(1)) ? YQ() : null : MQ() ? iQ.currentStep() : null)
    }

    function mQ() {
      const ee = PQ();
      if (null === ee) return null;
      const Qe = Oe(),
        je = Qe[Math.min(ee, Qe.length - 1)];
      return je === pQ() ? null : je
    }

    function pQ() {
      return (0, Ye.C)(Me.d.get("clientEscMenuOptions").pixelScale, (0, Ye.J)())
    }

    function cQ() {
      if (!(0, Ke.b)()) return pQ();
      const ee = Oe();
      return ee[rQ(ee, ke())]
    }

    function vQ() {
      const ee = null === iQ ? null : mQ();
      return null !== ee && ee !== cQ()
    }

    function SQ() {
      const ee = null === iQ ? null : mQ();
      return null !== ee && ee > cQ()
    }

    function hQ() {
      NQ()
    }

    function GQ(ee) {
      return fQ.add(ee), () => {
        fQ.delete(ee)
      }
    }

    function FQ(ee, Qe, je) {
      var Me;
      if (null !== iQ || AQ || (0, Ce.i)()) return;
      const ae = (0, We.c)(ee, Qe, je);
      null !== ae && ((0, Ce.m)(ae.vendor), "" !== ae.renderer && (0, le.s)(ae.vendor, ae.renderer)), wQ = `${ee}:${(null===ae||void 0===ae?void 0:ae.renderer)||(null===ae||void 0===ae?void 0:ae.vendor)||""}`, (null === (Me = ue()) || void 0 === Me ? void 0 : Me.gpu) !== wQ && (ie.i.setItem(Ve(), {
        gpu: wQ
      }), RQ = null), BQ(), document.addEventListener("visibilitychange", (() => {
        if (document.hidden) try {
          var ee;
          null === (ee = iQ) || void 0 === ee || ee.hidden()
        } catch (Qe) {
          yQ(), console.error("The quality steps stopped", Qe)
        }
      }))
    }
    let gQ = 0,
      tQ = !0;

    function BQ() {
      var ee;
      const Qe = null !== (ee = ue()) && void 0 !== ee ? ee : {
          gpu: wQ
        },
        je = Oe();
      gQ = ke();
      const le = YQ();
      tQ = je[0] === (0, Ye.u)(gQ)[0] && null === (0, Ke.g)(), iQ = new Je({
          changed: NQ,
          fK: () => {
            LQ({
              heldN: void 0
            })
          },
          held: ee => {
            var Qe;
            const je = Oe()[ee],
              le = {
                heldN: je,
                heldAt: Date.now(),
                heldTarget: ke()
              };
            (null === (Qe = ue()) || void 0 === Qe ? void 0 : Qe.failedUpN) === je && (le.failedUpN = void 0), LQ(le)
          },
          upFailed: ee => {
            LQ({
              failedUpN: Oe()[ee],
              failedUpAt: Date.now()
            })
          },
          noGain: ee => {
            LQ({
              noGain: null === ee ? void 0 : Ze(ee)
            })
          }
        }, {
          lowest: oQ(je, gQ, le),
          startStep: le,
          noGain: tQ ? De(Qe.noGain) : null,
          storesNoGain: tQ,
          upWait: KQ(Qe, je),
          probeShare: Ee(),
          fpsCap: (0, Ke.g)()
        }),
        function(ee) {
          const Qe = {
            get step() {
              return ee.currentStep()
            },
            get n() {
              var ee;
              return null !== (ee = mQ()) && void 0 !== ee ? ee : pQ()
            },
            get scale() {
              var ee;
              return (0, Ye.u)(ke())[0] / (null !== (ee = mQ()) && void 0 !== ee ? ee : pQ())
            },
            get msaaOff() {
              return QQ()
            },
            get probeShare() {
              return Ee()
            },
            log: ee.log,
            windows: ee.windows
          };
          Object.defineProperty(window, "__qualitySteps", {
            value: Qe,
            configurable: !0
          })
        }(iQ), NQ()
    }

    function zQ() {
      null !== iQ && ke() !== gQ && (RQ = null, BQ())
    }

    function LQ(ee) {
      ie.i.setItem(Ve(), {
        ...ue(),
        ...ee,
        gpu: wQ
      })
    }
    let TQ = 0,
      UQ = 0,
      qQ = 0,
      JQ = !1;

    function WQ() {
      TQ++
    }

    function CQ(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      zQ(), null !== iQ && (ee - qQ >= 1e3 && (JQ = TQ - UQ > re.c.sceneChange.meshesPerSecond, UQ = TQ, qQ = ee), Ie.e.isHeld() || ye.d.isHeld() ? iQ.paused(ee) : iQ.frame(ee, Qe, je && !document.hidden && MQ(), JQ || le > 0 || (0, Re.q)()))
    }

    function yQ() {
      if (!AQ) {
        AQ = !0, null !== iQ && (iQ = null, tQ && LQ({
          noGain: void 0
        }));
        try {
          NQ()
        } catch (ee) {
          console.error("The quality steps' resize to the player's n failed", ee)
        }
      }
    }

    function IQ() {
      var ee;
      null === (ee = iQ) || void 0 === ee || ee.resized(performance.now())
    }
  },
  37017: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(117),
      Me = je(795);

    function ae(ee, Qe, je) {
      if ("webgpu" === ee) return je ? ((0, le.seedGpuVendor)(je), {
        vendor: je,
        renderer: ""
      }) : null;
      try {
        const je = function(ee, Qe) {
          if ("transferControlToOffscreen" in Qe) return "webgl" === ee ? Qe.getContext("webgl2") : Qe.getContext("webgl");
          return Qe.getContext("webgl2")
        }(ee, Qe);
        "webgl" === ee && je && (0, Me.s)(je);
        const ae = null === je || void 0 === je ? void 0 : je.getExtension("WEBGL_debug_renderer_info");
        if (je && ae) {
          const ee = String(je.getParameter(ae.UNMASKED_VENDOR_WEBGL)),
            Qe = String(je.getParameter(ae.UNMASKED_RENDERER_WEBGL));
          return (0, le.seedGpuVendor)(ee), (0, Me.w)(ee, Qe), {
            vendor: ee,
            renderer: Qe
          }
        }
        je && (0, Me.w)(String(je.getParameter(je.VENDOR)), String(je.getParameter(je.RENDERER)))
      } catch {}
      return null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);